import React, { useEffect, useRef, useState } from 'react';
import { Download, FileCheck, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import TrustBar from '../components/common/TrustBar.jsx';
import MetaTags from '../components/common/MetaTags.jsx';
import PageGuide from '../components/common/PageGuide.jsx';
import QuoteForm from '../components/common/QuoteForm.jsx';
import { useQuotePopup } from '../context/QuotePopupContext.jsx';
import { getContactDetails } from '../data/contactDetails.js';
import { useQuoteDraft } from '../services/quoteDraft.js';

const PDF = '/remax-forge-fittings-brochure.pdf';

const BrochureGating = () => {
  const { openQuotePopup, isUnlocked } = useQuotePopup();
  // Unlocked by the form that was just sent (services/api.js)
  const contact = isUnlocked ? getContactDetails() : null;
  const draft = useQuoteDraft(); // the name the visitor just sent, for the WhatsApp message
  const [downloadStarted, setDownloadStarted] = useState(false);
  const thanks = useRef(null);

  // The form was longer than this panel: bring the panel into view
  useEffect(() => {
    thanks.current?.focus({ preventScroll: true });
    thanks.current?.scrollIntoView({ block: 'center' });
  }, [downloadStarted]);

  const download = () => {
    const link = document.createElement('a');
    link.href = PDF;
    link.download = PDF.slice(1);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDownloadStarted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-4 font-sans md:pt-28">
      <MetaTags 
        title="Download Technical Product Catalog (PDF) | Remax Forge"
        description="Download the Remax Forge & Fittings catalogue (PDF): product range, ASME B16.5 flange dimensions for Class 150 and 300, and BS 10 Tables D, E, F and H."
        keywords="Remax Forge Brochure, Flange Catalogue PDF, Flange Dimensions PDF, ASME B16.5 Dimensions Chart, BS 10 Flange Table"
      />
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 grid md:grid-cols-5">
          
          {/* Left Column: Product Catalog Info */}
          <div className="md:col-span-2 bg-[#0F172A] text-white p-5 flex flex-col justify-between relative overflow-hidden md:p-8">
            <div className="relative z-10">
              <span className="text-[#D71920] font-bold text-xs uppercase tracking-widest block mb-2">
                Official Catalog 2026
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold leading-tight mb-2 md:mb-4">
                Remax Technical Product Brochure
              </h1>
              <p className="text-slate-300 text-sm leading-relaxed mb-4 md:mb-6">
                Our product range and flange dimension tables on 8 pages, to share with your engineers or your purchase team.
              </p>

              <div className="space-y-2 text-sm text-slate-300 md:space-y-3 md:border-t md:border-slate-800 md:pt-4">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 shrink-0 text-[#D71920]" />
                  <span>ASME B16.5 flange dimensions, Class 150 and 300</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 shrink-0 text-[#D71920]" />
                  <span>BS 10 flange dimensions, Tables D, E, F and H</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 hidden pt-8 text-[11px] text-slate-400 md:block">
              ISO 9001:2015 Certified Manufacturer • Mumbai, India
            </div>
          </div>

          {/* Right Column: Gated Form */}
          <div className="md:col-span-3 p-4 sm:p-6 md:p-10 flex flex-col justify-center">
            {downloadStarted ? (
              <div ref={thanks} tabIndex={-1} role="status" data-thanks="brochure_form" className="text-center py-8 outline-none">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Your Download Has Started!</h2>
                <p className="text-sm text-slate-600 mb-6">
                  If the download did not start automatically, click the button below:
                </p>
                <a
                  href={PDF}
                  download
                  className="inline-flex items-center gap-2 bg-[#D71920] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider shadow-lg hover:bg-red-700 transition-colors"
                >
                  <Download className="w-4 h-4" /> Download PDF Directly
                </a>
                {contact && (
                  <p className="mt-6 text-[15px] text-slate-700">
                    Questions about the catalogue? WhatsApp or call us:
                    {/* The site's only WhatsApp link: after a sent form (CLAUDE.md) */}
                    <a href={`${contact.whatsappHref}?text=${encodeURIComponent(`Hello Remax Forge, I have just downloaded your catalogue on remaxforge.com. My name is ${draft.name.trim()}.`)}`} target="_blank" rel="noopener noreferrer" className="mx-auto mt-2 flex w-fit items-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 font-bold text-white hover:bg-emerald-800">
                      <MessageCircle size={18} aria-hidden="true" className="shrink-0" />Continue on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <a href={contact.phoneHref} className="mx-auto mt-2 flex w-fit items-center gap-3 rounded-lg border border-slate-300 px-4 py-3 font-semibold text-slate-900 hover:border-[#D71920]">
                      <Phone size={18} aria-hidden="true" className="shrink-0 text-[#D71920]" />{contact.phoneDisplay}
                    </a>
                  </p>
                )}
                <p className="mt-8 border-t border-slate-200 pt-6 text-[15px] text-slate-700">
                  Need a price? Your name, phone and email are already filled in. Just add what you need.
                </p>
                <button type="button" onClick={() => openQuotePopup()} className="mt-3 rounded-lg bg-slate-900 px-6 py-3 font-bold text-white hover:bg-slate-700">
                  Get a written quote
                </button>
              </div>
            ) : (
              <>
                <QuoteForm id="brochure_form" mode="brochure" onSent={download} />
                <TrustBar className="mt-4 mb-0" />
              </>
            )}
          </div>
        </div>
        <PageGuide path="/brochure/" />
      </div>
    </div>
  );
};

export default BrochureGating;
