import React from 'react';
import { Phone, FileText } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';
import { getContactDetails } from '../../data/contactDetails.js';

const StickyMobileBar = () => {
  const { pathname } = useLocation();
  const quoteContext = useQuotePopup();
  const openQuotePopup = quoteContext?.openQuotePopup;
  const openContactPopup = quoteContext?.openContactPopup;
  // Site rule: phone only works after the visitor has submitted the quote form
  const contact = quoteContext?.isUnlocked ? getContactDetails() : null;

  const handleGetQuote = () => {
    if (openQuotePopup) {
      openQuotePopup();
    } else {
      const btn = document.querySelector('button[aria-label="Get Instant Quote"]');
      if (btn) btn.click();
    }
  };

  return (
    <>
      {/* Fixed Sticky Mobile Bar */}
      <div className="floating-quote transition-all lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900 border-t border-slate-800 p-2 shadow-2xl flex items-center gap-2">
        {contact ? (
          <a href={contact.phoneHref} className="bg-slate-800 active:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 text-sm border border-slate-700 cursor-pointer" aria-label="Call Remax Forge">
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>Call</span>
          </a>
        ) : (
          <button type="button" onClick={openContactPopup} className="bg-slate-800 active:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 text-sm border border-slate-700 cursor-pointer" aria-label="Call: see our phone number">
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>Call</span>
          </button>
        )}

        <button
          onClick={handleGetQuote}
          className="flex-1 bg-[#D71920] active:bg-red-700 text-white font-bold py-3 px-3 rounded-xl flex items-center justify-center gap-2 text-base shadow-lg cursor-pointer"
          aria-label="Get Quote"
        >
          <FileText className="w-4 h-4" />
          <span>Get Quote</span>
        </button>
      </div>
    </>
  );
};

export default StickyMobileBar;
