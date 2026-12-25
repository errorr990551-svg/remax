import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';

// There is one catalogue, not one per product (public/remax-forge-fittings-brochure.pdf). Say only what is in it.
const CatalogueCta = () => {
  const { openQuotePopup } = useQuotePopup();
  return (
    <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#0F172A] to-slate-800 p-8 shadow-xl md:flex-row md:items-center md:p-10">
      <div>
        <h2 className="mb-2 text-2xl font-extrabold text-white">Download our catalogue (PDF)</h2>
        <p className="max-w-lg text-base leading-relaxed text-slate-300">
          8 pages with our product range and flange dimension tables: ASME B16.5 Class 150 and 300, and BS 10 Tables D, E, F and H.
        </p>
      </div>
      <div className="flex shrink-0 flex-col gap-4 sm:flex-row md:flex-col lg:flex-row">
        <Link to="/brochure/" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#D71920] px-7 py-3.5 font-bold text-white shadow-lg transition-all hover:bg-red-600">
          <Download size={18} aria-hidden="true" /> Download Catalogue
        </Link>
        <button type="button" onClick={() => openQuotePopup()} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 font-bold text-white transition-all hover:bg-white/20">
          Get a written quote <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default CatalogueCta;
