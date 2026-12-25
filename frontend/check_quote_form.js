// Quote popup guard - part of `npm run build`, so it runs on every deploy.
//
// SITE RULE: the Get Quote popup is the website's only lead source. It must open and
// submit on every page, on desktop and on mobile. This script fails the build (so the
// deploy stops) if:
//   1. any built page is missing the floating "Get Quote" button, the mobile sticky bar or the quote form
//      on the page itself, or
//   2. on a sample of every page template, in a real browser, the popup or the form on the page does not open,
//      does not POST /contact with the visitor's details, or shows no success message, or
//   3. a form shows success although the enquiry did not arrive, loses what the visitor typed, or does not try
//      the second way (/enquiry.php) when the server's address is blocked.
// The POST is intercepted here, so no real enquiry is sent.
//
// Do not weaken or remove this check. See CLAUDE.md -> "Quote popup".
import http from 'http';
import fs from 'fs';
import path from 'path';
import process from 'process';
import puppeteer from 'puppeteer-core';

const dist = path.resolve('dist');
const fail = (msg) => { console.error(`\n✗ Quote popup check FAILED: ${msg}\n  See CLAUDE.md -> "Quote popup".`); process.exit(1); };

// 1. Static: every real page (not a redirect stub) ships both quote entry points
const pages = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (e.name === 'index.html') pages.push(full);
  }
};
walk(dist);
const routes = [];
const missing = [];
const formless = [];
const NO_FORM = ['/career/']; // people who look for a job, not for flanges
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  if (/http-equiv="refresh"/i.test(html)) continue;
  const route = '/' + path.relative(dist, path.dirname(file)).split(path.sep).join('/') + '/';
  routes.push(route.replace(/^\/\/$/, '/'));
  if (!html.includes('aria-label="Get Instant Quote"') || !html.includes('aria-label="Get Quote"')) missing.push(route);
  if (!html.includes('data-quote-form="') && !NO_FORM.includes(route)) formless.push(route);
}
if (!routes.length) fail('no built pages found in dist/');
if (missing.length) fail(`${missing.length} page(s) have no Get Quote button: ${missing.slice(0, 10).join(', ')}`);
if (formless.length) fail(`${formless.length} page(s) have no quote form on the page: ${formless.slice(0, 10).join(', ')}`);

// 2. Browser: one page per template (first path segment + depth), plus key pages
const sample = new Map([['/', '/'], ['/contact/', '/contact/'], ['/about-us/', '/about-us/'], ['/brochure/', '/brochure/']]);
for (const r of routes.sort()) {
  const seg = r.split('/').filter(Boolean);
  const key = seg.length > 1 ? `${seg[0]}:${seg.length}` : 'top-level';
  if (!sample.has(key)) sample.set(key, r);
}
const testRoutes = [...new Set(sample.values())].filter((r) => routes.includes(r));

const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const indexHtml = fs.readFileSync(path.join(dist, 'index.html'));
const server = http.createServer((req, res) => {
  let p = path.join(dist, decodeURIComponent(req.url.split('?')[0]));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end(indexHtml); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await puppeteer.launch({
  // Same browser lookup as prerender.js
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
  ].find((p) => fs.existsSync(p)) || 'google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };

const VALUES = { name: 'Build Check', company: 'Build Check', phone: '9999999999', email: 'check@example.com', location: 'Mumbai', message: 'build check' };
const SUCCESS = /Quote Request Received|success|download has started/i;
const OK = { status: 200, headers: CORS, contentType: 'application/json', body: '{"success":true,"message":"Quote request received!"}' };

// Fills in and sends one form, and checks the POST and the success message.
// open:   opens a popup; left out for the form on the page itself
// server: how the server behaves: 'ok', 'down' (error 500 every time) or 'blocked' (its address cannot be reached)
const testForm = async (route, viewport, label, { open, server: behaviour = 'ok' } = {}) => {
  const visitor = await browser.createBrowserContext(); // each test is a new visitor
  const page = await visitor.newPage();
  await page.setViewport(viewport);
  // Several pages are open at once: without this only the front one receives what is typed
  await (await page.createCDPSession()).send('Emulation.setFocusEmulationEnabled', { enabled: true });
  // Stop the auto-popup from racing the click; the auto-popup itself is checked separately
  await page.evaluateOnNewDocument(() => localStorage.setItem('remax_rfq_popup_dismissed', 'true'));
  await page.setRequestInterception(true);
  let state = behaviour;
  let posted = null;
  let relayed = null;
  page.on('request', (req) => {
    const url = req.url();
    if (url.endsWith('/contact') && state === 'blocked') return req.abort();
    if (url.endsWith('/contact') && req.method() === 'OPTIONS') return req.respond({ status: 204, headers: CORS });
    if ((url.endsWith('/contact') || url.endsWith('/enquiry.php')) && req.method() === 'POST') {
      if (state === 'down') return req.respond({ status: 500, headers: CORS, contentType: 'application/json', body: '{"success":false,"message":"Failed to send email"}' });
      if (url.endsWith('/enquiry.php')) relayed = req.postData();
      else posted = req.postData();
      return req.respond(OK);
    }
    // Keep the check offline and fast: only the local site loads
    return url.startsWith(origin) || url.startsWith('data:') ? req.continue() : req.abort();
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  try {
    await page.goto(origin + route, { waitUntil: 'networkidle0', timeout: 45000 });
    // Retry until hydrated: a click on prerendered HTML before React attaches does nothing
    let form = null;
    for (let i = 0; i < 20 && !form; i++) {
      if (open) await open(page);
      await new Promise((r) => setTimeout(r, 250));
      form = await page.evaluateHandle((inPopup) => [...document.querySelectorAll('form[data-quote-form] input[name="name"]')]
        .find((el) => el.offsetParent !== null && !!el.closest('.fixed') === inPopup)?.closest('form') || null, !!open);
      if (!(await form.evaluate((f) => !!f))) form = null;
    }
    if (!form) throw new Error(open ? 'popup did not open' : 'no form on the page');
    for (const [name, value] of Object.entries(VALUES)) {
      const input = await form.$(`[name="${name}"]`);
      if (input) await input.type(value);
    }
    const box = await form.evaluateHandle((f) => f.closest('.fixed') || f.parentElement.parentElement);
    const send = async () => (await form.$('button[type="submit"]')).evaluate((b) => b.click());
    const sent = () => box.evaluate((el) => el.querySelector('[role="status"]')?.innerText || '');
    await send();

    if (behaviour === 'down') {
      await page.waitForFunction((el) => /did not go through/.test(el.querySelector('[role="alert"]')?.innerText || ''), { timeout: 15000 }, box)
        .catch(() => { throw new Error('the server failed, but the visitor was not told'); });
      if (await sent()) throw new Error('shows success although the enquiry did not arrive');
      const kept = await form.evaluate((f) => [f.elements.name.value, f.elements.phone.value, f.elements.email.value].join('|'));
      if (kept !== [VALUES.name, VALUES.phone, VALUES.email].join('|')) throw new Error(`a failed send lost what was typed: ${kept}`);
      if (await page.evaluate(() => localStorage.getItem('remax_contact_unlocked'))) throw new Error('a failed send unlocked the contact details');
      state = 'ok';
      await send();
    }

    await page.waitForFunction((el) => !!el.querySelector('[role="status"]'), { timeout: 15000 }, box)
      .catch(() => { throw new Error('no success message after submit'); });
    if (!SUCCESS.test(await sent())) throw new Error(`unexpected text after submit: ${(await sent()).slice(0, 100)}`);
    const arrived = behaviour === 'blocked' ? relayed : posted;
    if (!arrived) throw new Error(behaviour === 'blocked' ? 'server address blocked, but the form did not try /enquiry.php' : 'form did not POST /contact');
    const body = JSON.parse(arrived);
    if (body.name !== VALUES.name || body.phone !== VALUES.phone || body.email !== VALUES.email) throw new Error(`POST body missing visitor details: ${arrived.slice(0, 200)}`);
    if (errors.length) throw new Error(`page error: ${errors[0]}`);
  } catch (e) {
    throw new Error(`${label} on ${route}: ${e.message}`);
  } finally {
    await visitor.close();
  }
};

const DESKTOP = { width: 1366, height: 800 };
const MOBILE = { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 };
const click = (selector) => (page) => page.evaluate((s) => document.querySelector(s)?.click(), selector);

try {
  const getQuote = click('button[aria-label="Get Instant Quote"]');
  const tests = testRoutes.flatMap((route) => [
    () => testForm(route, DESKTOP, 'desktop Get Quote', { open: getQuote }),
    () => testForm(route, MOBILE, 'mobile Get Quote', { open: click('button[aria-label="Get Quote"]') }),
    ...(NO_FORM.includes(route) ? [] : [() => testForm(route, MOBILE, 'form on the page')]),
  ]);
  tests.push(
    () => testForm('/', DESKTOP, 'Request Callback popup', { open: (page) => page.evaluate(() => window.openCallbackPopup?.()) }),
    () => testForm('/', MOBILE, 'mobile Call', { open: click('button[aria-label^="Call"]') }),
    () => testForm('/', DESKTOP, 'popup with a failing server', { open: getQuote, server: 'down' }),
    () => testForm('/contact/', MOBILE, 'contact page with a failing server', { server: 'down' }),
    () => testForm('/', DESKTOP, 'popup with a blocked server', { open: getQuote, server: 'blocked' }),
    () => testForm('/contact/', MOBILE, 'contact page with a blocked server', { server: 'blocked' }),
  );
  // A few at a time
  await Promise.all(Array.from({ length: 4 }, async () => { while (tests.length) await tests.shift()(); }));

  // Desktop auto-popup for first-time visitors (opens after 1 s); fresh profile so no "dismissed" flag
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport(DESKTOP);
  await page.setRequestInterception(true);
  page.on('request', (req) => (req.url().startsWith(origin) ? req.continue() : req.abort()));
  await page.goto(origin + '/', { waitUntil: 'networkidle0', timeout: 30000 });
  await page.waitForFunction(() => [...document.querySelectorAll('.fixed input[name="name"]')].some((el) => el.offsetParent !== null), { timeout: 8000 })
    .catch(() => { throw new Error('desktop auto-popup did not open on the home page within 8 s'); });
  await ctx.close();
} catch (e) {
  await browser.close();
  server.close();
  fail(e.message);
}

await browser.close();
server.close();
console.log(`✓ Quote popup: ${routes.length} pages have Get Quote; popup opened and submitted on ${testRoutes.length} page templates (desktop + mobile), form on the page sent on every one of them; Call, callback and auto-popup OK; failed and blocked sends handled`);
