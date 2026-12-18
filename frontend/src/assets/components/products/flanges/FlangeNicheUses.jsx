import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList } from 'lucide-react';
import { useQuotePopup } from '../../../context/QuotePopupContext';
import { flangeNicheUses } from '../../../data/flangeNicheUses.js';

// Niche application cards for a flange product page (data: flangeNicheUses.js).
// Each card's button opens the Get Quote popup with that application's spec template prefilled.
const FlangeNicheUses = ({ slug }) => {
  const { openQuotePopup } = useQuotePopup();
  const data = flangeNicheUses[slug];
  if (!data) return null;
  return (
    <section id="niche-applications" className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 shadow-sm mb-12 scroll-mt-24" aria-labelledby={`${slug}-niche-h2`}>
      <h2 id={`${slug}-niche-h2`} className="text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-4">{data.h2}</h2>
      <p className="text-slate-600 mb-8 max-w-4xl leading-relaxed">{data.intro}</p>
      <div className="grid md:grid-cols-2 gap-6">
        {data.uses.map((use) => (
          <article key={use.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col">
            <h3 className="font-extrabold text-lg text-slate-900 mb-3">{use.title}</h3>
            <p className="text-slate-700 text-sm leading-relaxed mb-4">{use.text}</p>
            <div className="bg-white border border-slate-200 rounded-xl p-4 mb-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C] mb-1 flex items-center gap-1">
                <ClipboardList size={14} aria-hidden="true" /> Put on your RFQ
              </p>
              <p className="text-slate-700 text-sm leading-relaxed">{use.rfq}</p>
            </div>
            {use.links && (
              <p className="text-sm text-slate-600 mb-4">
                Related:{' '}
                {use.links.map(([to, label], i) => (
                  <React.Fragment key={to}>
                    {i > 0 && ' · '}
                    <Link to={to} className="text-[#B91C1C] font-bold hover:underline">{label}</Link>
                  </React.Fragment>
                ))}
              </p>
            )}
            <button
              type="button"
              onClick={() => openQuotePopup(data.productName, use.prefill)}
              className="mt-auto self-start inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-[#D71920] text-white text-sm font-bold transition-colors"
            >
              Quote for this application <ArrowRight size={14} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FlangeNicheUses;
