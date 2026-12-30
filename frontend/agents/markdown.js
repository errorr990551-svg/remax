// Turns a finished page (dist/**/index.html) into Markdown for AI assistants. Used by agent_files.js.
//
// Left out: the menu, the footer, buttons, the quote forms (data-sitewide), and what only works on the screen, such as
// calculators and logo strips (data-screen-only). Everything else that a visitor can read stays, also the answers that
// are folded away until someone opens them.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const INLINE = new Set(['a', 'abbr', 'b', 'br', 'cite', 'code', 'em', 'i', 'kbd', 'mark', 's', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'wbr']);
const SKIP = new Set(['button', 'canvas', 'iframe', 'input', 'label', 'nav', 'noscript', 'select', 'textarea', 'video', 'audio']);
const TAG = /<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' };
// The browser that wrote the page only uses these five
const decode = (text) => text.replace(/&(amp|lt|gt|quot|nbsp);/g, (_, name) => ENTITIES[name]);

// The page as a tree of { tag, attrs, children, parent }; texts are strings
function parse(html) {
  const body = html
    .slice(html.indexOf('<div id="root"'))
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, '');
  const top = { tag: '', attrs: {}, children: [] };
  let node = top;
  let last = 0;
  for (const m of body.matchAll(TAG)) {
    if (m.index > last) node.children.push(decode(body.slice(last, m.index)));
    last = m.index + m[0].length;
    const [, closing, tag, raw] = m;
    if (closing) {
      if (node.tag !== tag) throw new Error(`</${tag}> closes <${node.tag}>`);
      node = node.parent;
      if (node === top) break;
    } else {
      const attrs = {};
      for (const [, name, value] of raw.matchAll(/([^\s=]+)(?:="([^"]*)")?/g)) attrs[name] = decode(value ?? '');
      const child = { tag, attrs, children: [], parent: node };
      node.children.push(child);
      if (!VOID.has(tag)) node = child;
    }
  }
  return top.children[0];
}

const isText = (node) => typeof node === 'string';
const words = (node) => (node.attrs.class || '').split(/\s+/);
const plain = (node) => (isText(node) ? node : node.children.map(plain).join(' '));
const tidy = (text) => text.replace(/[ \t\r\n]+/g, ' ').trim();
const find = (node, test, out = []) => {
  for (const child of node.children) {
    if (isText(child)) continue;
    if (test(child)) out.push(child);
    else find(child, test, out);
  }
  return out;
};

// The questions of the FAQ are buttons that open their answer
const isQuestion = (node) => node.tag === 'button' && /\?\)?$/.test(tidy(plain(node)));
// "Show Phone Details", "Show Email Details": see "Contact gate" in CLAUDE.md
const isGate = (node) => node.tag === 'button' && /^show (phone|email)/i.test(tidy(plain(node)));
const skipped = (node) => 'data-sitewide' in node.attrs || 'data-screen-only' in node.attrs || node.attrs['aria-hidden'] === 'true'
  || (SKIP.has(node.tag) && !isQuestion(node) && !isGate(node));
// Next to each other on the screen, but not one sentence: cells of a flex or grid box
const isBox = (node) => words(node).some((w) => /^(\w+:)*(inline-)?(flex|grid)$/.test(w));
const isBlock = (node) => !isText(node) && ((!INLINE.has(node.tag) && !isGate(node)) || (node.tag !== 'br' && words(node).includes('block')) || node.children.some((c) => !isText(c) && !skipped(c) && isBlock(c)));

export function toMarkdown(html, { site, page }) {
  const address = (href) => (href.startsWith('/') ? site + href : href);

  const inline = (node) => {
    // ↕ marks the columns that can be sorted on the page
    if (isText(node)) return node.replace(/↕/g, '').replace(/([*`[\]])/g, '\\$1');
    if (skipped(node) || node.tag === 'br' || node.tag === 'img') return ' ';
    if (isGate(node)) return ' Shown on this page after its form is sent. ';
    const gap = isBox(node) || isBlock(node) ? ' ' : '';
    const text = node.children.map(inline).join(gap);
    const trimmed = tidy(text);
    if (!trimmed) return text ? ' ' : '';
    const around = (left, right = left) => `${/^\s/.test(text) ? ' ' : ''}${left}${trimmed}${right}${/\s$/.test(text) ? ' ' : ''}`;
    if (node.tag === 'a') {
      const href = node.attrs.href || '';
      return /^(https?:|\/)/.test(href) ? around('[', `](${address(href)})`) : text;
    }
    if ((node.tag === 'strong' || node.tag === 'b') && !/^\*\*/.test(trimmed)) return around('**');
    if (node.tag === 'em' && !/\*/.test(trimmed)) return around('*');
    if (node.tag === 'code') return around('`');
    // A second, smaller line below a figure, such as the inch size under the millimetres
    if (node.tag === 'small' && isBlock(node)) return ` (${trimmed}) `;
    return isBlock(node) || isBox(node) ? ` ${text} ` : text;
  };
  const clean = (text) => tidy(text).replace(/ ([,;)])/g, '$1').replace(/ \|$/, '');
  const line = (node) => clean(isText(node) ? inline(node) : node.children.map(inline).join(isBox(node) ? ' ' : ''));

  const table = (node) => {
    const rows = find(node, (n) => n.tag === 'tr');
    const grid = [];
    const heads = [];
    rows.forEach((row, y) => {
      grid[y] ??= [];
      const cells = row.children.filter((c) => !isText(c));
      heads[y] = row.parent.tag === 'thead' || cells.every((c) => c.tag === 'th');
      let x = 0;
      for (const cell of cells) {
        while (grid[y][x] !== undefined) x += 1;
        const text = line(cell).replace(/\|/g, '\\|');
        const across = Number(cell.attrs.colspan || 1);
        for (let dy = 0; dy < Number(cell.attrs.rowspan || 1); dy += 1) {
          grid[y + dy] ??= [];
          for (let dx = 0; dx < across; dx += 1) grid[y + dy][x + dx] = text;
        }
        x += across;
      }
    });
    let top = 0;
    while (heads[top] && top < rows.length - 1) top += 1;
    const width = Math.max(...grid.map((r) => r.length));
    const body = grid.slice(top);
    // Columns of buttons ("Ask for a quote") are empty here
    const keep = [...Array(width).keys()].filter((x) => body.some((r) => r[x]));
    const head = keep.map((x) => [...new Set(grid.slice(0, top).map((r) => r[x]).filter(Boolean))].join(': '));
    const row = (cells) => `| ${cells.join(' | ')} |`;
    const caption = find(node, (n) => n.tag === 'caption')[0];
    return [
      caption && `**${line(caption)}**`,
      [row(head), row(keep.map(() => '---')), ...body.map((r) => row(keep.map((x) => r[x] ?? '')))].join('\n'),
    ].filter(Boolean);
  };

  const list = (node) => {
    let n = Number(node.attrs.start || 1) - 1;
    const items = node.children.filter((c) => !isText(c) && !skipped(c)).map((item) => {
      const inner = blocks(item).filter(Boolean);
      if (!inner.length) return '';
      n += 1;
      const mark = node.tag === 'ol' ? `${n}. ` : '- ';
      return mark + inner.join('\n').replace(/\n/g, `\n${' '.repeat(mark.length)}`);
    });
    return [items.filter(Boolean).join('\n')];
  };

  const definitions = (node) => {
    const out = [];
    for (const n of find(node, (c) => c.tag === 'dt' || c.tag === 'dd')) {
      if (n.tag === 'dt') out.push(`- **${line(n).replace(/^\*\*|\*\*$/g, '').replace(/:$/, '')}:**`);
      else if (out.length) out[out.length - 1] += ` ${line(n)}`;
    }
    return [out.join('\n')];
  };

  // A whole card that is a link: the link goes on its first line
  const card = (node) => {
    const href = node.attrs.href || '';
    const inner = blocks({ ...node, tag: 'div' }).filter((text) => !text.startsWith('!['));
    if (!inner.length || !/^(https?:|\/)/.test(href)) return inner;
    const [, marks, title] = inner[0].match(/^(#+ |)([\s\S]*)$/);
    return [`${marks}[${title.replace(/\*\*/g, '')}](${address(href)})`, ...inner.slice(1)];
  };

  const image = (node) => {
    const alt = tidy(node.attrs.alt || '');
    const drawing = /^\/images\/guides\//.test(node.attrs.src || '') || inside(node, 'figure');
    return drawing && alt.split(' ').length > 3 ? [`![${alt.replace(/[[\]]/g, '')}](${address(node.attrs.src)})`] : [];
  };
  const inside = (node, tag) => {
    for (let n = node.parent; n; n = n.parent) if (n.tag === tag) return true;
    return false;
  };

  // The blocks of a node: headings, paragraphs, lists, tables
  const blocks = (node) => {
    const out = [];
    let run = [];
    const flush = () => {
      const parts = run.map(inline);
      const links = run.filter((c) => c.tag === 'a').length;
      const text = clean(isBox(node) ? parts.filter((part) => part.trim()).join(links > 2 ? ' · ' : ' ') : parts.join(''));
      if (/[\p{L}\p{N}]/u.test(text)) out.push(text);
      run = [];
    };
    for (const child of node.children) {
      if (isText(child) || (!skipped(child) && !isBlock(child))) { run.push(child); continue; }
      flush();
      if (skipped(child)) continue;
      const { tag } = child;
      if (isGate(child)) out.push(clean(inline(child)));
      else if (/^h[1-6]$/.test(tag)) out.push(`${'#'.repeat(Number(tag[1]))} ${line(child)}`);
      else if (tag === 'button' || tag === 'summary') out.push(`### ${line(child).replace(/^#+ /, '')}`);
      else if (tag === 'a') out.push(...card(child));
      else if (tag === 'img') out.push(...image(child));
      else if (tag === 'table') out.push(...table(child));
      else if (tag === 'ul' || tag === 'ol') out.push(...list(child));
      else if (tag === 'dl') out.push(...definitions(child));
      else if (tag === 'pre') out.push(`\`\`\`\n${plain(child).trim()}\n\`\`\``);
      else if (tag === 'blockquote') out.push(blocks(child).join('\n\n').replace(/^/gm, '> '));
      else out.push(...labelled(child, blocks(child)));
    }
    flush();
    return out.filter(Boolean);
  };

  // A box with a short title and one text, such as "BLRF" and "Blind Raised Face", becomes one line
  const labelled = (node, texts) => {
    const [title, text] = texts;
    const isPlain = (s) => !/^(#|\||- |\d+\. |!\[|```|>|\*\*)/.test(s);
    if (texts.length !== 2 || !isPlain(title) || !isPlain(text) || title.length > 60 || /[.!?:\])]$/.test(title)) return texts;
    return [`**${title}:** ${text}`];
  };

  // A title whose content was left out goes too, but a list of titles (h3, h4) is a list
  const withoutEmptyTitles = (texts) => texts.flatMap((text, i) => {
    const level = (s) => /^(#+) /.exec(s ?? '')?.[1].length ?? 0;
    const below = level(texts[i + 1]);
    if (!level(text) || (i + 1 < texts.length && (!below || below > level(text)))) return [text];
    return level(text) > 2 ? [text.replace(/^#+/, '-')] : [];
  });

  // #root > app frame > menu, page, quote buttons, footer: only the page itself
  const frame = parse(html).children.find((c) => !isText(c));
  const own = frame.children.filter((c) => !isText(c) && c.tag !== 'nav' && c.tag !== 'footer' && !words(c).includes('fixed') && !skipped(c));
  if (!own.length) throw new Error(`no content found on ${page}`);
  return withoutEmptyTitles(own.flatMap((part) => blocks({ tag: 'div', attrs: {}, children: [part] }))).join('\n\n');
}
