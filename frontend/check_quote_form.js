// Quote popup guard - part of `npm run build`, so it runs on every deploy.
//
// SITE RULE: the Get Quote popup is the website's only lead source. It must open and
// submit on every page, on desktop and on mobile. This script fails the build (so the
// deploy stops) if:
//   1. any built page is missing the floating "Get Quote" button, the mobile sticky bar or the quote form
//      on the page itself, or
//   2. on a sample of every page template, in a real browser, the popup or the form on the page does not open,
//      does not send the visitor's details or an attached file, or shows no success message, or
//   3. a form shows success although the enquiry did not arrive, loses what the visitor typed, or does not take the
//      other way when one is blocked or silent.
// The enquiry has two ways to POST /contact: through our own domain (/enquiry.php passes it on) and, when that fails
// or stays silent, directly to the server. Both are intercepted here, so no real enquiry is sent.
//
// Do not weaken or remove this check. See CLAUDE.md -> "Quote popup".
import http from 'http';
import { Buffer } from 'buffer';
import fs from 'fs';
import os from 'os';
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
// enquiry.php must be there and lead to the same POST /contact as the form's direct way
const contactUrl = fs.existsSync(path.join(dist, 'enquiry.php')) && fs.readFileSync(path.join(dist, 'enquiry.php'), 'utf8').match(/^\$server = '(https:\/\/[^']+)\/contact';$/m)?.[1];
if (!contactUrl) fail('dist/enquiry.php is missing or does not pass the enquiry on to POST /contact');
const scripts = path.join(dist, 'assets');
if (!fs.readdirSync(scripts).some((f) => f.endsWith('.js') && fs.readFileSync(path.join(scripts, f), 'utf8').includes(contactUrl))) fail(`enquiry.php and the form use different servers (${contactUrl})`);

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
const OK = { status: 200, headers: CORS, contentType: 'application/json', body: '{"success":true,"attachment":true,"message":"Quote request received!"}' };
// Long names without a space are common on phones. They must not push the form wider than the screen.
const FILE = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'quote-form-')), 'scan_of_the_flange_list_for_unit_2_revision_03_signed_and_stamped_20261225.pdf');
fs.writeFileSync(FILE, 'build check');
process.on('exit', () => fs.rmSync(path.dirname(FILE), { recursive: true, force: true }));

// Fills in and sends one form, and checks the POST and the success message.
// open:        opens a popup; left out for the form on the page itself
// own, direct: what happens on the two ways. 'ok', 'down' (error 500), 'blocked' (no connection), 'silent' (no answer
//              and no error) or 'foreign' (a page that is not from our server, such as a network's login page)
// file:        attach a file with a long name as well
const testForm = async (route, viewport, label, { open, own = 'ok', direct = 'ok', file } = {}) => {
  const visitor = await browser.createBrowserContext(); // each test is a new visitor
  const page = await visitor.newPage();
  await page.setViewport(viewport);
  // Several pages are open at once: without this only the front one receives what is typed
  await (await page.createCDPSession()).send('Emulation.setFocusEmulationEnabled', { enabled: true });
  // Stop the auto-popup from racing the click; the auto-popup itself is checked separately
  await page.evaluateOnNewDocument(() => sessionStorage.setItem('remax_popup_closed_visit', 'true'));
  await page.setRequestInterception(true);
  let state = { own, direct };
  const got = { own: null, direct: null };
  page.on('request', (req) => {
    const url = req.url();
    const way = url.endsWith('/enquiry.php') ? 'own' : url.endsWith('/contact') ? 'direct' : '';
    if (way && req.method() === 'OPTIONS') return req.respond({ status: 204, headers: CORS });
    if (way && req.method() === 'POST') {
      if (state[way] === 'silent') return undefined;
      if (state[way] === 'blocked') return req.abort();
      if (state[way] === 'foreign') return req.respond({ status: 200, headers: CORS, contentType: 'text/html', body: '<html>Please log in to this network</html>' });
      if (state[way] === 'down') return req.respond({ status: 500, headers: CORS, contentType: 'application/json', body: '{"success":false,"message":"Failed to send email"}' });
      got[way] = req.postData();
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
    if (file) {
      await (await form.$('input[type="file"]')).uploadFile(FILE);
      await page.waitForFunction((f, name) => f.innerText.includes(name), { timeout: 5000 }, form, path.basename(FILE))
        .catch(() => { throw new Error('the attached file does not show'); });
      const button = await form.$eval('button[type="submit"]', (b) => b.getBoundingClientRect().toJSON());
      if (button.left < 0 || button.right > viewport.width) throw new Error(`a long file name pushes the send button off the screen (${Math.round(button.left)} to ${Math.round(button.right)} px of ${viewport.width})`);
    }
    const box = await form.evaluateHandle((f) => f.closest('.fixed') || f.parentElement.parentElement);
    const send = async () => (await form.$('button[type="submit"]')).evaluate((b) => b.click());
    const sent = () => box.evaluate((el) => el.querySelector('[role="status"]')?.innerText || '');
    await send();

    if (own !== 'ok' && direct !== 'ok') {
      await page.waitForFunction((el) => /did not go through/.test(el.querySelector('[role="alert"]')?.innerText || ''), { timeout: 15000 }, box)
        .catch(() => { throw new Error('the server failed, but the visitor was not told'); });
      if (await sent()) throw new Error('shows success although the enquiry did not arrive');
      const kept = await form.evaluate((f) => [f.elements.name.value, f.elements.phone.value, f.elements.email.value].join('|'));
      if (kept !== [VALUES.name, VALUES.phone, VALUES.email].join('|')) throw new Error(`a failed send lost what was typed: ${kept}`);
      if (await page.evaluate(() => localStorage.getItem('remax_contact_unlocked'))) throw new Error('a failed send unlocked the contact details');
      state = { own: 'ok', direct: 'ok' };
      await send();
    }

    await page.waitForFunction((el) => !!el.querySelector('[role="status"]'), { timeout: 15000 }, box)
      .catch(() => { throw new Error('no success message after submit'); });
    if (!SUCCESS.test(await sent())) throw new Error(`unexpected text after submit: ${(await sent()).slice(0, 100)}`);
    const arrived = own === 'ok' || direct !== 'ok' ? got.own : got.direct;
    if (!arrived) throw new Error(own === 'ok' ? 'the form did not send the enquiry to /enquiry.php' : `/enquiry.php ${own}, but the form did not POST /contact directly`);
    if (own === 'ok' && got.direct) throw new Error('sent on both ways although the first one worked');
    const body = JSON.parse(arrived);
    if (body.name !== VALUES.name || body.phone !== VALUES.phone || body.email !== VALUES.email) throw new Error(`POST body missing visitor details: ${arrived.slice(0, 200)}`);
    if (file && Buffer.from(body.attachment?.content || '', 'base64').toString() !== 'build check') throw new Error('the attached file was not sent');
    if (!body.enquiry_id) throw new Error('no enquiry_id: an enquiry that takes both ways would become two mails');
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
    ...(NO_FORM.includes(route) ? [] : [() => testForm(route, MOBILE, 'form on the page', { file: route !== '/brochure/' })]),
  ]);
  tests.push(
    () => testForm('/products/flanges/weld-neck-flange/', MOBILE, 'mobile Get Quote with a file', { open: click('button[aria-label="Get Quote"]'), file: true }),
    () => testForm('/', DESKTOP, 'Request Callback popup', { open: (page) => page.evaluate(() => window.openCallbackPopup?.()) }),
    () => testForm('/', MOBILE, 'mobile Call', { open: click('button[aria-label^="Call"]') }),
    () => testForm('/', DESKTOP, 'popup with a failing server', { open: getQuote, own: 'down', direct: 'down' }),
    () => testForm('/contact/', MOBILE, 'contact page with a failing server', { own: 'down', direct: 'down' }),
    () => testForm('/', DESKTOP, 'popup without internet', { open: getQuote, own: 'blocked', direct: 'blocked' }),
    () => testForm('/', DESKTOP, "popup with the server's address blocked", { open: getQuote, direct: 'blocked' }),
    () => testForm('/contact/', MOBILE, "contact page with the server's address silent", { direct: 'silent' }),
    () => testForm('/', DESKTOP, 'popup with enquiry.php failing', { open: getQuote, own: 'down' }),
    () => testForm('/contact/', MOBILE, 'contact page with enquiry.php blocked', { own: 'blocked' }),
    () => testForm('/', MOBILE, 'form on the page with enquiry.php silent', { own: 'silent' }),
    () => testForm('/contact/', DESKTOP, 'contact page behind a login page', { own: 'foreign' }),
  );
  // A few at a time
  await Promise.all(Array.from({ length: 4 }, async () => { while (tests.length) await tests.shift()(); }));

  // Auto-popup: opens by itself at once on every visit, computer and phone, also for a visitor who
  // closed it on an earlier visit (the owner's rule); fresh profile so nothing was closed this visit
  for (const [label, viewport, route] of [['desktop', DESKTOP, '/'], ['mobile', MOBILE, '/'], ['mobile', MOBILE, testRoutes.find((r) => r.startsWith('/products/')) || '/about-us/']]) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport(viewport);
    await page.evaluateOnNewDocument(() => localStorage.setItem('remax_rfq_popup_dismissed', 'true')); // closed on a visit before 2027
    await page.setRequestInterception(true);
    page.on('request', (req) => (req.url().startsWith(origin) ? req.continue() : req.abort()));
    await page.goto(origin + route, { waitUntil: 'networkidle0', timeout: 30000 });
    await page.waitForFunction(() => [...document.querySelectorAll('.fixed input[name="name"]')].some((el) => el.offsetParent !== null), { timeout: 8000 })
      .catch(() => { throw new Error(`${label} auto-popup did not open on ${route} within 8 s`); });
    await ctx.close();
  }
} catch (e) {
  await browser.close();
  server.close();
  fail(e.message);
}

await browser.close();
server.close();
console.log(`✓ Quote popup: ${routes.length} pages have Get Quote; popup opened and submitted on ${testRoutes.length} page templates (desktop + mobile), form on the page sent on every one of them; Call, callback and auto-popup OK; failed, blocked and silent ways handled`);
