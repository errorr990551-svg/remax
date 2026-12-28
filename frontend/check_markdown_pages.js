// Build check for the pages written in markdown (src/assets/content, rendered by pages/MarkdownPage.jsx).
// Fails the build if a page's text would render wrong or its SEO data is missing: one H1, the same H1 as
// sheet4MetaData.js, a title / description / breadcrumb name there, even table rows, FAQs for the FAQPage
// schema, no markdown left over in the text, links only to pages in the sitemap, and a route for every page.
import fs from 'fs';
import process from 'process';
import assert from 'assert/strict';
import { parse, inline, plain, faqs, links } from './src/assets/content/markdown.js';
import { sheet4MetaData } from './src/assets/data/sheet4MetaData.js';

// The parser itself, on the forms the pages use
assert.deepEqual(parse('# T\n\nA\nb.\n\n| a | b \\| c |\n|---|---|\n| 1 | 2 |\n\n- x\n- y\n\n2. z\n\n> q\n\n---'), [
  { type: 'h1', text: 'T' }, { type: 'p', text: 'A b.' }, { type: 'table', head: ['a', 'b | c'], rows: [['1', '2']] },
  { type: 'ul', items: ['x', 'y'] }, { type: 'ol', start: 2, items: ['z'] }, { type: 'quote', text: 'q' }, { type: 'hr' },
]);
assert.deepEqual(inline('a **[b](/c/)** *d* `e`'), ['a ', { b: [{ to: '/c/', label: ['b'] }] }, ' ', { i: ['d'] }, ' ', { code: 'e' }]);
assert.deepEqual(links('**[b](/c/)** and [d](/e/)'), ['/c/', '/e/']);
assert.deepEqual(faqs(parse('## FAQ\n\n### 1. Q?\n\nA.\n\n## Next\n\n### Not a question\n\nNo.')), [{ q: 'Q?', a: 'A.' }]);
assert.throws(() => parse('| a |\n| b |'));

const DIR = 'src/assets/content';
const sitemap = new Set([...fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/remaxforge\.com(\/[^<]*)<\/loc>/g)].map((m) => m[1]));
const routes = fs.readFileSync('src/routes.jsx', 'utf8');
const files = fs.readdirSync(DIR, { recursive: true }).filter((f) => f.endsWith('.md'));
const errors = [];
const check = (ok, page, what) => ok || errors.push(`${page}: ${what}`);

for (const file of files) {
  const page = `/${file.replace(/\\/g, '/').slice(0, -3)}/`;
  const blocks = parse(fs.readFileSync(`${DIR}/${file}`, 'utf8'));
  const meta = sheet4MetaData[page] || {};
  const h1s = blocks.filter((b) => b.type === 'h1');
  check(blocks[0]?.type === 'h1' && h1s.length === 1, page, 'the text must start with its one # H1');
  check(meta.h1 === plain(h1s[0]?.text || ''), page, `the H1 differs from sheet4MetaData.js ("${meta.h1}")`);
  for (const key of ['title', 'description', 'crumb']) check(meta[key], page, `no "${key}" in sheet4MetaData.js`);
  check(faqs(blocks).length > 0, page, 'no FAQ (### questions under a "## ... FAQ" heading) for the FAQPage schema');
  const texts = blocks.flatMap((b) => [b.text, ...(b.items || []), ...(b.head || []), ...(b.rows || []).flat()]).filter(Boolean);
  for (const b of blocks.filter((x) => x.type === 'table')) check(b.rows.every((r) => r.length === b.head.length), page, `a row of the table "${b.head.join(' | ')}" has the wrong number of cells`);
  for (const t of texts) check(!/\*|`|\]\(/.test(plain(t)), page, `markdown left in the text (only internal /links/ work): ${t.slice(0, 80)}`);
  for (const to of texts.flatMap(links)) check(sitemap.has(to.split('#')[0]), page, `the link ${to} is not a page in public/sitemap.xml`);
  for (const p of [page.slice(0, -1), page]) check(new RegExp(`path=['"]${p}['"]`).test(routes), page, `no <Route path="${p}"> in routes.jsx`);
}
for (const [, page] of routes.matchAll(/mdPage\('([^']+)'\)/g)) check(fs.existsSync(`${DIR}${page.slice(0, -1)}.md`), page, 'routes.jsx loads it but there is no .md file');

if (errors.length) {
  console.error(`check_markdown_pages: ${errors.length} problem(s)\n${errors.join('\n')}`);
  process.exit(1);
}
console.log(`check_markdown_pages: ${files.length} markdown pages OK`);
