import React from 'react';
import { Link } from 'react-router-dom';
import { Tbl } from './BuyerGuide.jsx';
import { unit } from './richText.js';
import { inline } from '../../content/markdown.js';

// Renders the blocks of content/markdown.js parse(): used by MarkdownPage and CtrCopy.
export const LINK = 'font-semibold text-[#B3141A] underline underline-offset-2 hover:text-[#0F172A]';
export const HERO_LINK = 'font-semibold text-white underline underline-offset-2 hover:text-slate-200';

const render = (nodes, linkClass) => nodes.map((n, k) => {
  if (typeof n === 'string') return unit(n);
  if (n.b) return <strong key={k}>{render(n.b, linkClass)}</strong>;
  if (n.i) return <em key={k}>{render(n.i, linkClass)}</em>;
  if (n.code !== undefined) return <code key={k} className="break-words rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] text-slate-800">{n.code}</code>;
  return <Link key={k} to={n.to} className={linkClass}>{render(n.label, linkClass)}</Link>;
});

export const Text = ({ text, linkClass = LINK }) => render(inline(text), linkClass);

const H2 = 'pt-8 first:pt-0 text-2xl md:text-3xl font-bold tracking-tight text-[#0F172A]';

export const Block = ({ block, label }) => {
  switch (block.type) {
    case 'h2': return <h2 className={H2}><Text text={block.text} /></h2>;
    case 'h3': return <h3 className="pt-4 text-xl font-bold text-[#0F172A]"><Text text={block.text} /></h3>;
    case 'hr': return <hr className="!my-8 border-slate-200" />;
    case 'ul': return <ul className="max-w-3xl list-disc space-y-2 pl-6 marker:text-[#D71920]">{block.items.map((t, i) => <li key={i}><Text text={t} /></li>)}</ul>;
    case 'ol': return <ol start={block.start} className="max-w-3xl list-decimal space-y-2 pl-6 marker:font-bold marker:text-[#B3141A]">{block.items.map((t, i) => <li key={i} className="pl-1"><Text text={t} /></li>)}</ol>;
    case 'quote': return <blockquote className="max-w-3xl rounded-lg border-l-4 border-[#D71920] bg-slate-50 p-5 text-slate-800"><Text text={block.text} /></blockquote>;
    case 'table': return <Tbl label={label} head={block.head.map((c, i) => <Text key={i} text={c} />)} rows={block.rows.map((r) => r.map((c, i) => <Text key={i} text={c} />))} />;
    default: return <p className="max-w-3xl"><Text text={block.text} /></p>;
  }
};
