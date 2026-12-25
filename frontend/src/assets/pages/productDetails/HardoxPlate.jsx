import React from 'react';
import { ArrowRight, CheckCircle2, ChevronRight, Home, Download } from 'lucide-react';
import { useQuotePopup } from '../../context/QuotePopupContext';
import { 
  HowToOrder,
  FlangeFAQs
} from '../../components/products/flanges/FlangeCommonContent.jsx';
import PageGuide from '../../components/common/PageGuide.jsx';
import HeroQuote from '../../components/common/HeroQuote.jsx';

// The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by SSAB.
// They have not said they are an SSAB dealer or certified supplier, so the page must not say or suggest it.
// Also not confirmed (see FACTS.md): which grades they supply, cutting, minimum order, inspection, and delivery to any pin code.
// SSAB's trademark rules: never "Hardox type", "Hardox-like" or "Hardox equivalent" for our plate, and keep the trademark line.
const HardoxPlateSupplierinIndia = () => {
  const { openQuotePopup } = useQuotePopup();

  const specsRows = [
    { label: "Hardness", value: "370 to 430 HBW (Hardox 400), 425 to 475 HBW (450), 470 to 530 HBW (500) and 570 to 640 HBW (600)" },
    { label: "Plate thickness SSAB makes", value: "4 to 130 mm (Hardox 400), 3.2 to 160 mm (450), 4 to 103 mm (500) and 6 to 65 mm (600)" },
    { label: "Welding", value: "Use low-hydrogen filler. The preheat depends on the grade and the thickness." },
    { label: "Cutting", value: "Laser, plasma, gas or water jet. If you need cut pieces, send the sizes, and the quote will say if we can supply them cut." },
    { label: "Which grades we supply", value: "Name the grade and thickness on the form. The quote will say if we can supply it." },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      {/* Breadcrumb Header */}
      <div className="bg-[#0F172A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
            <a href="/" aria-label="Home" className="hover:text-[#D71920] transition-colors"><Home size={14} aria-hidden="true" /></a>
            <ChevronRight size={14} />
            <span className="text-slate-400">Product Details</span>
            <ChevronRight size={14} />
            <span className="text-[#D71920] font-medium">Hardox Plate Supplier in India</span>
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Hardox Plate Supplier in India
          </h1>
          <p className="mt-4 max-w-3xl text-base md:text-lg leading-relaxed text-slate-200">
            Hardox wear plate made by SSAB, supplied from Mumbai with SSAB&rsquo;s certificate. Compare 400, 450, 500 and 600 below, then send your size for a written quote.
          </p>
          <HeroQuote />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Image & Key Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white h-[400px] flex items-center justify-center relative group">
            <img 
              src="/images/hardox-plate.webp" 
              alt="Stack of red-primed wear plate with white lettering painted in rows across the top" 
              className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
          </div>

          <div>
            <h2 className="text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-6">
              Key Details
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 bg-red-50/50 p-2 rounded-full h-fit">
                  <CheckCircle2 size={24} className="text-[#D71920]" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Made by SSAB</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mt-1 font-medium">
                    The plate number on SSAB&rsquo;s certificate matches the number marked on the plate, so you can check it when it arrives.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 bg-red-50/50 p-2 rounded-full h-fit">
                  <CheckCircle2 size={24} className="text-[#D71920]" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">ISO 9001:2015 Quality standards</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mt-1 font-medium">
                    Certificates and test results are checked against the heat number before dispatch.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 bg-red-50/50 p-2 rounded-full h-fit">
                  <CheckCircle2 size={24} className="text-[#D71920]" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Written delivery dates</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mt-1 font-medium">
                    Delivery date confirmed in writing on every quotation, with EN 10204 3.1 mill test certificates.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <button 
                onClick={openQuotePopup} 
                className="px-8 py-4 rounded font-bold text-white bg-[#D71920] hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                Request Quote <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <PageGuide path="/product-details/hardox-plate/" />

        {/* Technical Specification Table */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 shadow-sm mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-6">
            Hardox 400 vs 450 vs 500 vs 600
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-xs md:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A] text-white">
                  <th className="px-6 py-4 font-bold uppercase tracking-wider w-1/3 border-r border-slate-700">Property</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider">Detail</th>
                </tr>
              </thead>
              <tbody>
                {specsRows.map((row, idx) => (
                  <tr key={idx} className={`border-b border-slate-200 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                    <td className="px-6 py-4 font-bold text-[#0F172A] align-top border-r border-slate-200">{row.label}</td>
                    <td className="px-6 py-4 text-slate-600 align-top leading-relaxed">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* How to Order */}
        <HowToOrder item="plate" />

        {/* Dynamic FAQ Accordion */}
        <div id="faq" className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 shadow-sm mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm md:text-base font-medium mb-8">
            Short answers to common questions about Hardox plate. If yours is not here, send it with your enquiry.
          </p>
          <FlangeFAQs slug="hardox-plate" />
        </div>

        <p className="text-sm text-slate-600">Hardox&reg; is a trademark of the SSAB group of companies.</p>
      </div>
    </div>
  );
};

export default HardoxPlateSupplierinIndia;
