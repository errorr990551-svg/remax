import React from 'react';
import { useLocation } from 'react-router-dom';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';
import { pageType } from '../../services/pageSubject.js';
import QuoteForm from './QuoteForm.jsx';

// The pages that get the short RFQ form in the header instead of a button
const RFQ_PAGES = ['product', 'material', 'standard', 'export_country', 'export_city', 'region', 'city'];

// Quote form or button for the header of a page. Put it right after the h1: on phones the form then comes straight
// under the heading, on wide screens index.css (.rfq-card) moves it to the right of the header text.
// Other pages get the template's own button (children), or a link to the form at the end of the page (#rfq,
// QuoteSection), so it also works before the script has loaded; then it opens the popup.
const HeroQuote = ({ className = 'mt-6 flex', product, title, note, children }) => {
  const { pathname } = useLocation();
  const { openQuotePopup } = useQuotePopup();
  if (RFQ_PAGES.includes(pageType(pathname))) {
    return (
      <div data-sitewide data-nosnippet className="rfq-card mt-6 rounded-xl bg-white p-4 text-left text-slate-900 shadow-xl sm:p-5">
        <QuoteForm key={pathname} id="hero_rfq_form" mode="rfq" product={product} title={title} intro={note} badges={false} />
      </div>
    );
  }
  return children || (
    <div data-sitewide data-nosnippet className={`flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4 ${className}`}>
      <a href="#rfq" onClick={(e) => { e.preventDefault(); openQuotePopup(); }} className="rounded-lg bg-[#D71920] px-6 py-3.5 text-center text-base font-bold text-white shadow-md hover:bg-red-700">
        Get a written quote
      </a>
      <p className="text-sm opacity-80">Write what you need or attach your list.</p>
    </div>
  );
};

export default HeroQuote;
