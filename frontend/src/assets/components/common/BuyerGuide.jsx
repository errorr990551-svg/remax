import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, CheckCircle2, Copy, Check } from 'lucide-react';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';
import usePageSchema, { faqSchema } from './usePageSchema.js';
import { unit } from './richText.js';
import HeroQuote from './HeroQuote.jsx';

// Shared layout for the buyer guides: the answer first, then the tables, what to write on the
// order, common questions and the sources. Titles and dates live in data/sheet4MetaData.js.
// Prices, stock and contact details never go in here (see CLAUDE.md).

export const A = ({ to, children }) => (
  <Link to={to} className="font-semibold text-[#B3141A] underline underline-offset-2 hover:text-[#0F172A]">{children}</Link>
);

export const P = ({ children }) => <p className="max-w-3xl">{React.Children.map(children, unit)}</p>;

export const H3 = ({ children }) => <h3 className="text-xl font-bold text-[#0F172A] pt-4">{children}</h3>;

// Side padding of table cells: tighter on phones when up to three columns have to fit without scrolling.
const cellPad = (cols) => (cols > 3 ? 'px-2.5 sm:px-3' : 'px-1.5 first:pl-2.5 sm:px-3 sm:first:pl-3');

// head: column titles. rows: arrays of cells; the first cell of each row is its heading.
export const Tbl = ({ label, head, rows, note }) => (
  <div className="py-2">
    {head.length > 3 && <p className="mb-2 text-sm text-slate-600 sm:hidden">Swipe sideways to see every column.</p>}
    <div className="overflow-x-auto rounded-lg border border-slate-300" tabIndex={0} role="region" aria-label={label}>
      <table className="w-full text-left text-[15px] leading-snug">
        <caption className="sr-only">{label}</caption>
        <thead className="bg-[#0F172A] text-white">
          {/* Up to three columns must fit a 360 px phone; wider tables scroll, and the hint above says so. */}
          <tr>{head.map((h, i) => <th key={i} scope="col" className={`${cellPad(head.length)} py-3 font-semibold align-bottom ${head.length > 3 ? 'min-w-[7.5rem]' : 'min-w-[5.5rem] sm:min-w-[7.5rem]'}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-t border-slate-200 align-top ${i % 2 ? 'bg-slate-50' : 'bg-white'}`}>
              {r.map((c, j) => (j === 0
                ? <th key={j} scope="row" className={`${cellPad(head.length)} py-2.5 font-semibold text-[#0F172A]`}>{unit(c)}</th>
                : <td key={j} className={`${cellPad(head.length)} py-2.5 text-slate-700`}>{unit(c)}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {note && <p className="mt-2 text-sm text-slate-600 max-w-3xl">{unit(note)}</p>}
  </div>
);

export const Ticks = ({ items }) => (
  <ul className="space-y-2.5 max-w-3xl">
    {items.map((t, i) => (
      <li key={i} className="flex items-start gap-3">
        <CheckCircle2 size={19} aria-hidden="true" className="mt-1 shrink-0 text-[#D71920]" />
        <span>{unit(t)}</span>
      </li>
    ))}
  </ul>
);

export const Steps = ({ items }) => (
  <ol className="space-y-2.5 max-w-3xl list-decimal pl-6 marker:font-bold marker:text-[#B3141A]">
    {items.map((t, i) => <li key={i} className="pl-1">{unit(t)}</li>)}
  </ol>
);

// cards: [title, [points]]
export const Choose = ({ cards }) => (
  <div className={`grid gap-4 py-2 ${cards.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
    {cards.map(([title, points]) => (
      <div key={title} className="rounded-lg border border-slate-300 p-5">
        <h3 className="text-lg font-bold text-[#0F172A] mb-3">{title}</h3>
        <ul className="space-y-2 list-disc pl-5 text-[15px] marker:text-[#D71920]">
          {points.map((p, i) => <li key={i}>{unit(p)}</li>)}
        </ul>
      </div>
    ))}
  </div>
);

export const Callout = ({ title, children }) => (
  <div className="max-w-3xl rounded-lg border border-amber-300 bg-amber-50 p-5 text-slate-800">
    {title && <p className="font-bold text-[#0F172A] mb-1">{title}</p>}
    {children}
  </div>
);

export const Fig = ({ src, alt, caption, width = 1200, height = 900 }) => (
  <figure className="max-w-3xl py-2">
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="w-full h-auto rounded-lg border border-slate-200 bg-white" />
    {caption && <figcaption className="mt-2 text-sm text-slate-600 max-w-3xl">{caption}</figcaption>}
  </figure>
);

// A link to the form at the end of the page (#rfq, QuoteSection), so it also works before the script has loaded
export const QuoteButton = ({ product, message, label = 'Get a written quote' }) => {
  const openQuotePopup = useQuotePopup()?.openQuotePopup;
  return (
    <a href="#rfq" onClick={(e) => { if (openQuotePopup) { e.preventDefault(); openQuotePopup(product, message); } }} className="inline-block rounded-lg bg-[#D71920] px-6 py-3.5 text-center font-bold text-white shadow-md hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D71920]">
      {label}
    </a>
  );
};

// Order text the buyer can copy into an email, or send straight to the quote form.
export const OrderText = ({ product, text, label = 'Put this in the quote form' }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: the text is on screen and can be selected by hand */ }
  };
  return (
    <div className="rounded-lg border border-slate-300 bg-slate-50 max-w-3xl">
      <pre className="whitespace-pre-wrap break-words p-5 font-mono text-[14px] leading-relaxed text-slate-800">{text}</pre>
      <div className="flex flex-col gap-3 border-t border-slate-300 p-5 sm:flex-row sm:items-center">
        <QuoteButton product={product} message={text} label={label} />
        <button type="button" onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-400 bg-white px-5 py-3.5 font-semibold text-[#0F172A] hover:border-[#0F172A]">
          {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy text'}</span>
        </button>
      </div>
    </div>
  );
};

/**
 * crumbs: [[path, name]] between Home and this page
 * answer: the short answer shown under the heading
 * quote: { product, message, label, note }
 * sections: [{ id, title, body }]
 * faqs: [{ q, a, more?: [path, label] }]   related: [[path, name, note?]]
 * sources: [[url, name, what it was used for]]   checked: ['2026-12-23', '23 December 2026']
 * notice: optional small print under the sources, such as a trademark line
 * schemas: optional extra JSON-LD for this page (the FAQPage block is added here)
 * intro: optional node under the heading; more: optional node after the questions;
 * schemaFaqs: the FAQPage questions when they are more than faqs (questions shown in more)
 */
const BuyerGuide = ({ crumbs, crumb, h1, answer, quote, sections, faqs, related, sources, checked, closing, notice, schemas = [], intro, more, schemaFaqs = faqs }) => {
  usePageSchema([...schemas, faqSchema(schemaFaqs)]);
  // Other pages link to a section (such as #check). ScrollToTop has just moved the page to the top, so go there again.
  useEffect(() => { document.getElementById(window.location.hash.slice(1))?.scrollIntoView(); }, []);
  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      <header className="bg-[#0F172A] text-white">
        {/* Phones: the quote button straight under the heading (order), so it is in the first screen however long the answer */}
        <div className="max-w-5xl mx-auto flex flex-col px-4 sm:block sm:px-6 lg:px-8 pt-10 pb-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-300 mb-6">
            <Link to="/" aria-label="Home" className="hover:text-white"><Home size={14} aria-hidden="true" /></Link>
            {crumbs.map(([to, name]) => (
              <React.Fragment key={to}>
                <ChevronRight size={14} aria-hidden="true" />
                <Link to={to} className="hover:text-white">{name}</Link>
              </React.Fragment>
            ))}
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-white">{crumb}</span>
          </nav>
          <h1 className="max-w-4xl text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">{h1}</h1>
          {intro}
          <p className="order-1 mt-6 max-w-3xl text-lg md:text-xl leading-relaxed text-slate-100">{unit(answer)}</p>
          {/* The short quote form on product and town pages, this button on the others (HeroQuote) */}
          <HeroQuote title={quote.label} note={quote.note || 'You get a written quote within 30 minutes of sending the form.'}>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <QuoteButton product={quote.product} message={quote.message} label={quote.label} />
              <p className="text-sm text-slate-300">{quote.note || 'You get a written quote within 30 minutes of sending the form.'}</p>
            </div>
          </HeroQuote>
          <p className="order-1 mt-8 text-sm text-slate-300">
            By Remax Forge &amp; Fittings, Mumbai. Facts checked <time dateTime={checked[0]}>{checked[1]}</time>, with <a href="#sources" className="underline hover:text-white">sources listed below</a>.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto sm:px-6 lg:px-8 sm:py-10">
        <article className="bg-white px-4 py-8 text-[17px] leading-relaxed text-slate-700 sm:rounded-2xl sm:border sm:border-slate-200 sm:p-10 sm:shadow-sm">
          <nav aria-label="On this page" className="rounded-lg bg-slate-100 p-5">
            <p className="mb-3 font-bold text-[#0F172A]">On this page</p>
            <ul className="grid gap-x-8 gap-y-2 text-[15px] sm:grid-cols-2">
              {[...sections.map((s) => [s.id, s.title]), ['questions', 'Common questions']].map(([id, title]) => (
                <li key={id}><a href={`#${id}`} className="text-[#B3141A] hover:underline">{title}</a></li>
              ))}
            </ul>
          </nav>

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 pt-12 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0F172A]">{s.title}</h2>
              {s.body}
            </section>
          ))}

          <section id="questions" className="scroll-mt-28 pt-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0F172A] mb-2">Common questions</h2>
            <div className="max-w-3xl divide-y divide-slate-200">
              {faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="text-lg font-bold text-[#0F172A]">{unit(f.q)}</h3>
                  <p className="mt-1.5">{unit(f.a)}</p>
                  {f.more && <p className="mt-1.5"><A to={f.more[0]}>{f.more[1]}</A></p>}
                </div>
              ))}
            </div>
          </section>
          {more}

          <section className="mt-10 rounded-xl bg-[#0F172A] p-6 text-white sm:p-8">
            <h2 className="text-2xl font-bold">{closing.title}</h2>
            <p className="mt-3 max-w-3xl text-slate-200">{closing.text}</p>
            <div className="mt-6"><QuoteButton product={quote.product} message={quote.message} label={quote.label} /></div>
          </section>

          <section className="pt-12">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-4">Related pages</h2>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {related.map(([to, name, note]) => (
                <li key={to}>
                  <A to={to}>{name}</A>
                  {note && <p className="text-[15px] text-slate-600">{note}</p>}
                </li>
              ))}
            </ul>
          </section>

          <section id="sources" className="scroll-mt-28 pt-12">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-4">Sources</h2>
            <ul className="space-y-3 text-[15px]">
              {sources.map(([url, name, what]) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#B3141A] underline underline-offset-2 break-words">{name}</a>
                  <span className="block text-slate-600">{what}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-3xl text-sm text-slate-600">
              Standards are revised and mills update their data sheets. Check the edition your project names before you design or order from the figures here.
            </p>
            {notice && <p className="mt-2 max-w-3xl text-sm text-slate-600">{notice}</p>}
          </section>
        </article>
      </div>
    </div>
  );
};

export default BuyerGuide;
