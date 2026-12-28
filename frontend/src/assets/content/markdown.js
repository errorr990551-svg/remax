// Parser for the page texts in this folder (no React, so check_markdown_pages.js can run it in node).
// shortcut: only the markdown these files use (# to ### headings, ---, | tables |, - and 1. lists, > quotes,
// paragraphs; **bold**, *italic*, `code`, [label](/internal/path/)); extend it before using anything else.

const BLOCK_START = /^(#{1,3} |---\s*$|\||- |\d+\. |> )/;

// A table row: cells split on | (an escaped \| stays in the cell).
const cells = (row) => row.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));

// Markdown text to blocks: { type: 'h1' | 'h2' | 'h3' | 'p' | 'quote', text }, { type: 'hr' },
// { type: 'ul' | 'ol', items, start }, { type: 'table', head, rows }.
export function parse(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  const blocks = [];
  let i = 0;
  const run = (re) => {
    const out = [];
    while (i < lines.length && re.test(lines[i])) out.push(lines[i++]);
    return out;
  };
  while (i < lines.length) {
    const line = lines[i];
    let m;
    if (!line.trim()) i++;
    else if ((m = line.match(/^(#{1,3}) (.*)$/))) { blocks.push({ type: `h${m[1].length}`, text: m[2].trim() }); i++; }
    else if (/^---\s*$/.test(line)) { blocks.push({ type: 'hr' }); i++; }
    else if (line.startsWith('|')) {
      const [head, sep, ...rows] = run(/^\|/).map(cells);
      if (!sep?.every((c) => /^:?-+:?$/.test(c))) throw new Error(`table without a |---| line under its head: ${line}`);
      blocks.push({ type: 'table', head, rows });
    } else if (line.startsWith('- ')) blocks.push({ type: 'ul', items: run(/^- /).map((l) => l.slice(2).trim()) });
    else if ((m = line.match(/^(\d+)\. /))) blocks.push({ type: 'ol', start: Number(m[1]), items: run(/^\d+\. /).map((l) => l.replace(/^\d+\. /, '').trim()) });
    else if (line.startsWith('> ')) blocks.push({ type: 'quote', text: run(/^> /).map((l) => l.slice(2).trim()).join(' ') });
    else {
      const para = [];
      while (i < lines.length && lines[i].trim() && !BLOCK_START.test(lines[i])) para.push(lines[i++].trim());
      blocks.push({ type: 'p', text: para.join(' ') });
    }
  }
  return blocks;
}

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\((\/[^)\s]*)\)|`([^`]+)`|\*([^*\s][^*]*?)\*/g;

// Inline text to nodes: strings, { b: nodes }, { i: nodes }, { code: string }, { to: path, label: nodes }.
export function inline(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push({ b: inline(m[1]) });
    else if (m[2] !== undefined) out.push({ to: m[3], label: inline(m[2]) });
    else if (m[4] !== undefined) out.push({ code: m[4] });
    else out.push({ i: inline(m[5]) });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const flat = (nodes) => nodes.map((n) => (typeof n === 'string' ? n : n.code ?? flat(n.b || n.i || n.label))).join('');

// The text without its markdown, for the FAQ schema.
export const plain = (text) => flat(inline(text));

const targets = (nodes) => nodes.flatMap((n) => (typeof n === 'string' || n.code !== undefined ? [] : [...(n.to ? [n.to] : []), ...targets(n.b || n.i || n.label)]));

// Every link target in the text, also links inside **bold** or *italic*.
export const links = (text) => targets(inline(text));

// The questions (### under the "FAQ" / "Frequently Asked" heading) with their answers, up to the next ## or ---.
export function faqs(blocks) {
  const start = blocks.findIndex((b) => b.type === 'h2' && /FAQ|Frequently Asked/i.test(b.text));
  const out = [];
  if (start < 0) return out;
  for (const b of blocks.slice(start + 1)) {
    if (b.type === 'h2' || b.type === 'hr') break;
    if (b.type === 'h3') out.push({ q: plain(b.text).replace(/^\d+\.\s+/, ''), a: [] });
    else if (out.length && b.text) out.at(-1).a.push(plain(b.text));
    else if (out.length && b.items) out.at(-1).a.push(b.items.map(plain).join(' '));
  }
  return out.filter((f) => f.a.length).map((f) => ({ q: f.q, a: f.a.join(' ') }));
}
