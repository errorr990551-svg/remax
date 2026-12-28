// Gives every page in the sitemap its real "last changed" date. Part of `npm run build`,
// after prerender.js.
//
// Google only uses <lastmod> when it matches what really happened on the page. So a page gets
// a new date only when its own content changes: title, description, structured data, text or
// links. The menu, footer, mobile bar and every quote button or form (data-sitewide) are ignored,
// because a change there is not a change to 764 pages.
//
// sitemap_dates.json remembers, for each page, the date of its last change and a fingerprint of
// its content. Commit it together with the content. If someone forgets, the deploy still works:
// the changed pages get the date of the commit being deployed and all others keep theirs.
// If the file conflicts in a merge, keep either side and run `npm run build`.
//
// Going live on a later day than the changes were made? First take the file from the version
// that is live (git checkout <live commit> -- sitemap_dates.json), then build: every page that
// differs from the live site gets that day's date.
import fs from 'fs';
import path from 'path';
import process from 'process';
import crypto from 'crypto';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const STORE = fileURLToPath(new URL('./sitemap_dates.json', import.meta.url));
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

/** { '/page/': ['YYYY-MM-DD', fingerprint] } */
export const readDates = () => (fs.existsSync(STORE) ? JSON.parse(fs.readFileSync(STORE, 'utf8')) : {});

/** Date for pages that changed now: today, or on a deploy the date of the commit being deployed. */
export function changeDate() {
  if (process.env.CI) {
    try {
      const committed = execSync('git log -1 --format=%cI', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
      return new Date(committed).toISOString().slice(0, 10);
    } catch {
      // no git history available: use today
    }
  }
  return new Date().toISOString().slice(0, 10);
}

/** The parts of a built page that count as its own content. */
export function pageContent(html) {
  const head = html.slice(0, html.indexOf('</head>'));
  const title = head.match(/<title>([^<]*)/)?.[1] ?? '';
  const description = head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const schemas = [...head.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1].trim()).sort();

  const body = html
    .slice(html.indexOf('<div id="root"'))
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, '');

  // Level 1 is #root, level 2 the app frame, level 3 its blocks: menu, page, quote button,
  // mobile bar, footer. Only the page itself is kept, without the shared blocks in it.
  const tags = /<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  const links = [];
  let text = '';
  let level = 0;
  let keep = false;
  let shared = 0; // the level of the data-sitewide block that we are in
  let last = 0;
  for (let m = tags.exec(body); m; m = tags.exec(body)) {
    if (keep && !shared) text += `${body.slice(last, m.index)} `;
    last = tags.lastIndex;
    const [, closing, name, attrs] = m;
    if (VOID_TAGS.has(name)) continue;
    if (closing) {
      if (level === shared) shared = 0;
      level -= 1;
      if (level === 0) break;
      if (level === 2) keep = false;
    } else {
      level += 1;
      if (level === 3) keep = name !== 'nav' && name !== 'footer' && !/class="(?:[^"]*\s)?fixed[\s"]/.test(attrs);
      if (!shared && /\sdata-sitewide/.test(attrs)) shared = level;
      // #rfq: the quote buttons' link to the form at the end of every page, not content of the page
      if (keep && !shared && name === 'a' && !/href="#rfq"/.test(attrs)) links.push(attrs.match(/href="([^"]*)"/)?.[1] ?? '');
    }
  }
  return { title, description, schemas, text: text.replace(/\s+/g, ' ').trim(), links };
}

export const fingerprint = (html) =>
  crypto.createHash('sha256').update(JSON.stringify(pageContent(html))).digest('hex').slice(0, 12);

function run() {
  const sitemap = path.resolve('public/sitemap.xml');
  let xml = fs.readFileSync(sitemap, 'utf8');
  const stored = readDates();
  const now = changeDate();
  const notRendered = process.env.SKIP_PRERENDER === 'true';
  const dates = {};
  const changed = [];

  for (const [, url] of xml.matchAll(/<loc>https:\/\/remaxforge\.com([^<]*)<\/loc>/g)) {
    const file = path.join('dist', url, 'index.html');
    const before = stored[url];
    const print = notRendered || !fs.existsSync(file) ? before?.[1] : fingerprint(fs.readFileSync(file, 'utf8'));
    if (before && before[1] === print) {
      dates[url] = before;
    } else {
      dates[url] = [now, print ?? ''];
      changed.push(url);
    }
  }

  xml = xml.replace(
    /(<loc>https:\/\/remaxforge\.com([^<]*)<\/loc>\s*<lastmod>)[^<]*/g,
    (_, start, url) => start + dates[url][0]
  );
  fs.writeFileSync(sitemap, xml);
  fs.writeFileSync(path.resolve('dist/sitemap.xml'), xml);
  fs.writeFileSync(STORE, `{\n${Object.entries(dates).map(([url, d]) => `  ${JSON.stringify(url)}: ${JSON.stringify(d)}`).join(',\n')}\n}\n`);

  console.log(`✓ Sitemap dates: ${changed.length} page(s) changed (${now}), ${Object.keys(dates).length - changed.length} keep their date.`);
  changed.slice(0, 40).forEach((url) => console.log(`   ${url}`));
  if (changed.length > 40) console.log(`   ...and ${changed.length - 40} more`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run();
