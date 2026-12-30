// Writes the files that AI assistants read. Part of `npm run build`, after sitemap_dates.js.
//
//   index.md next to every index.html   the page as Markdown (agents/markdown.js)
//   llms.txt                            what the site holds and how to ask for a quote (agents/llms.js)
//   agent/server.json                   name, instructions and tools of the MCP server (agents/mcp.js)
//   agent/pages.json                    its list of pages to search (agents/search.js)
//   agent/flanges.json                  its flange sizes (agents/flanges.js)
//   .well-known/mcp/server-card.json    the card by which AI tools find that server
//
// The MCP server itself is public/mcp.php. It only looks things up in these files.
//
// The build stops if a page has no copy, or if a file links to a page that does not exist.
// check_contact_gate.js runs after this step and also reads these files.
import fs from 'fs';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';
import { toMarkdown } from './agents/markdown.js';
import { llmsTxt } from './agents/llms.js';
import { serverFile, serverCard } from './agents/mcp.js';
import { pageIndex } from './agents/search.js';
import { flangeTable, DN_NPS } from './agents/flanges.js';

const SITE = 'https://remaxforge.com';
const DIST = fileURLToPath(new URL('./dist', import.meta.url));
const fail = (text) => { console.error(`❌ agent files: ${text}`); process.exit(1); };
const write = (file, text) => {
  fs.mkdirSync(path.dirname(path.join(DIST, file)), { recursive: true });
  fs.writeFileSync(path.join(DIST, file), text);
};
const unescape = (text) => text.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"' }[n] ?? "'"));

// Address and date of every page, from the sitemap
const entries = [...fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, url]) => ({
  path: url.match(/<loc>https:\/\/remaxforge\.com(\/[^<]*)<\/loc>/)[1],
  updated: url.match(/<lastmod>(\d{4}-\d{2}-\d{2})/)[1],
}));

const footer = (page) => `---

Prices are not published. For a written quote from Remax Forge & Fittings, Mumbai, a person fills in the form on [this page](${SITE}${page}) or on the [contact page](${SITE}/contact/): product, size, class, material grade, quantity and delivery place. All main pages: ${SITE}/llms.txt`;

const pages = entries.map(({ path: page, updated }) => {
  const html = fs.readFileSync(path.join(DIST, page, 'index.html'), 'utf8');
  const title = unescape(html.match(/<title>([^<]*)</)[1]);
  const description = unescape(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  const text = toMarkdown(html, { site: SITE, page });
  const h1 = text.match(/^# (.+)$/m)?.[1];
  if (!h1 || text.length < 1000) fail(`the Markdown copy of ${page} is not complete`);
  // JSON strings are valid YAML
  const head = { title, description, url: SITE + page, updated };
  write(`${page}index.md`, `---\n${Object.entries(head).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n')}\n---\n\n${text}\n\n${footer(page)}\n`);
  return { page, title, description, h1, text };
});

write('llms.txt', llmsTxt({ site: SITE, pages: pages.map((p) => p.page) }));

const standards = flangeTable();
if (/undefined|NaN|null/.test(JSON.stringify(standards))) fail('a flange size is missing in agents/flanges.js');
write('agent/server.json', JSON.stringify(serverFile()));
write('agent/pages.json', JSON.stringify(pageIndex(pages)));
write('agent/flanges.json', JSON.stringify({ dn: DN_NPS, standards }));
write('.well-known/mcp/server-card.json', `${JSON.stringify(serverCard(), null, 2)}\n`);

console.log(`🤖 agent files: ${pages.length} Markdown copies, llms.txt and the files of the MCP server`);
