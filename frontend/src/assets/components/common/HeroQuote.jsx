import React from 'react';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';

// Quote button for the header of a page, so it is in the first screen on phones and computers
const HeroQuote = ({ className = 'mt-6 flex' }) => {
  const { openQuotePopup } = useQuotePopup();
  return (
    <div data-sitewide data-nosnippet className={`flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4 ${className}`}>
      <button type="button" onClick={() => openQuotePopup()} className="rounded-lg bg-[#D71920] px-6 py-3.5 text-base font-bold text-white shadow-md hover:bg-red-700">
        Get a written quote
      </button>
      <p className="text-sm opacity-80">Write what you need or attach your list.</p>
    </div>
  );
};

export default HeroQuote;
