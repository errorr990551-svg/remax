import React from 'react';
import { FileText } from 'lucide-react';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';

// Get Quote button on computers. Phones have StickyMobileBar instead.
const FloatingQuoteButton = () => {
  const { openQuotePopup } = useQuotePopup();
  return (
    <button
      type="button"
      onClick={() => openQuotePopup()}
      className="floating-quote fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#D71920] px-6 py-3.5 text-base font-bold text-white shadow-2xl transition-all hover:scale-105 hover:bg-red-700 lg:flex"
      aria-label="Get Instant Quote"
    >
      <FileText className="h-5 w-5" aria-hidden="true" />
      <span>Get Quote</span>
    </button>
  );
};

export default FloatingQuoteButton;
