import React from 'react';
import { ctrCopy } from '../../data/ctrCopy.js';
import { parse, plain } from '../../content/markdown.js';
import { Block, Text, LINK, HERO_LINK } from './MdText.jsx';
import { PageSchema, faqSchema } from './usePageSchema.js';

// The Phase 3 copy of 25 existing pages (data/ctrCopy.js): an intro under the H1, buyer questions and an RFQ line.
const get = (path) => ctrCopy[path.replace(/\/?$/, '/')];

// The new questions for the FAQPage schema: the ### headings that end in "?", with their text (a table as "cell: cell, cell." rows).
const text = (b) => (b.text !== undefined ? plain(b.text) : b.items ? b.items.map(plain).join(' ')
  : b.rows ? b.rows.map((r) => `${plain(r[0])}: ${r.slice(1).map(plain).join(', ')}.`).join(' ') : '');
export const ctrFaqs = (path) => {
  const c = get(path);
  const out = [];
  for (const b of c ? parse(c.questions) : []) {
    if (b.type === 'h3') out.push({ q: plain(b.text), a: [] });
    else if (out.length) out.at(-1).a.push(text(b));
  }
  return out.filter((f) => f.q.endsWith('?')).map((f) => ({ q: f.q, a: f.a.filter(Boolean).join(' ') }));
};

// One FAQPage for the page: its existing questions first, then the new ones (a question already there is kept once).
export const mergeFaqs = (existing, path) => {
  const seen = new Set(existing.map((f) => plain(f.q || f.question).toLowerCase()));
  return [...existing, ...ctrFaqs(path).filter((f) => !seen.has(f.q.toLowerCase()))];
};

// Under the H1. dark: the page header is dark (white text).
export const CtrIntro = ({ path, dark = true, className = 'mt-6' }) => {
  const c = get(path);
  if (!c) return null;
  return parse(c.intro).map((b, i) => (
    <p key={i} className={`${className} max-w-3xl text-lg leading-relaxed ${dark ? 'text-slate-100' : 'text-slate-700'}`}>
      <Text text={b.text} linkClass={dark ? HERO_LINK : LINK} />
    </p>
  ));
};

// The buyer questions and the RFQ line. existing: the page's own FAQs, so the page has one FAQPage;
// schema={false} where the page's own FAQPage already takes mergeFaqs().
// card: in a white card like PageGuide's, for pages laid out as cards.
export const CtrQuestions = ({ path, existing = [], schema = true, card = false, className = card ? 'my-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10' : 'my-12' }) => {
  const c = get(path);
  if (!c) return null;
  let label = 'Buyer questions'; // tables are named after the heading above them
  return (
    <section className={`not-prose space-y-4 text-[17px] leading-relaxed text-slate-700 ${className}`}>
      {schema && (existing.length > 0 || ctrFaqs(path).length > 0) && <PageSchema schemas={[faqSchema(mergeFaqs(existing, path))]} />}
      {c.questions && <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0F172A]">Buyer questions</h2>}
      {parse(c.questions).map((block, i) => {
        if (block.type === 'h3') label = plain(block.text);
        return <Block key={i} block={block} label={label} />;
      })}
      <p className="max-w-3xl rounded-lg border-l-4 border-[#D71920] bg-slate-50 p-5 font-medium text-slate-800"><Text text={c.rfq} /></p>
    </section>
  );
};
