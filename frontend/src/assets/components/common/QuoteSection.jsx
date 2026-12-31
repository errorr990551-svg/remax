import React from 'react';
import { useLocation } from 'react-router-dom';
import QuoteForm from './QuoteForm.jsx';

// White card with the quote form, for use inside a page. Buttons can scroll to it by its anchor. min-w-0: the long name
// of an attached file must not push the page wider than a phone.
export const QuoteCard = ({ anchor, className = '', ...form }) => (
  <div id={anchor} data-sitewide data-nosnippet className={`min-w-0 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xl sm:p-7 ${className}`}>
    <QuoteForm {...form} />
  </div>
);

const STEPS = [
  'Write what you need, or attach your list, a drawing or a photo of it.',
  'You get a written quote with a price for each line and the delivery date.',
  'Our phone number and email appear as soon as you send the form, so you can talk to us directly.',
];

// The form on the page itself, so nobody has to find a button first
const QuoteSection = () => {
  // Hardox orders depend on the mill's plate sizes: no 30-minute promise here on those pages (content-plan/FACTS.md)
  const badges = !/hardox/.test(useLocation().pathname);
  return (
    <section data-sitewide data-nosnippet className="border-t border-slate-200 bg-slate-100 py-10 font-sans sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:gap-14 lg:px-8">
        <QuoteCard id="page_quote_form" badges={badges} className="lg:order-2 lg:col-span-3" />
        <div className="lg:col-span-2 lg:pt-7">
          <p className="text-2xl font-extrabold leading-tight text-[#0F172A] sm:text-3xl">Send your list. We answer in writing.</p>
          <ol className="mt-6 space-y-5">
            {STEPS.map((step, i) => (
              <li key={step} className="flex gap-4 text-base leading-relaxed text-slate-700">
                <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-sm font-bold text-white">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

// Pages that already show the form higher up, or where nobody asks for a quote. check_quote_form.js knows this list too.
const OWN_FORM = /^\/($|contact\/|brochure\/|career\/|visakhapatnam\/|vijayawada\/|guntur\/|kurnool\/|nellore\/|itanagar\/|oil-gas-pipe-fittings\/|market-area\/($|andhra-pradesh\/|arunachal-pradesh\/))/;

// At the end of every other page (App.jsx)
export const SitewideQuoteSection = () => {
  const { pathname } = useLocation();
  return OWN_FORM.test(pathname) ? null : <QuoteSection />;
};

export default QuoteSection;
