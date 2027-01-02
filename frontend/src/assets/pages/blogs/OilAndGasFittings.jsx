import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, Clock, User, ArrowLeft } from 'lucide-react';
import MetaTags from '../../components/common/MetaTags.jsx';
import { CtrIntro, CtrQuestions } from '../../components/common/CtrCopy.jsx';
import { useQuotePopup } from '../../context/QuotePopupContext';
import HeroQuote from '../../components/common/HeroQuote.jsx';

const OilAndGasFittings = () => {
  const { openQuotePopup } = useQuotePopup();
  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      <MetaTags 
        title="Oil Refinery Pipe Fittings Guide: Forged & Butt Weld Types"
        description="Oil refinery pipe fittings guide: choosing forged socket weld fittings, butt weld elbows and tees to ASME B16.11 and B16.9, with grades by unit."
        keywords="Oil and Gas Pipe Fittings, High-pressure forged components, ASME B16.11 standards, material test certificates (MTC), upstream and downstream piping, Remax Forge & Fittings"
      />
      
      {/* Breadcrumb Header */}
      <div className="bg-[#0F172A] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
            <Link to="/" aria-label="Home" className="hover:text-[#D71920] transition-colors"><Home size={14} aria-hidden="true" /></Link>
            <ChevronRight size={14} />
            <Link to="/blogs/" className="hover:text-[#D71920] transition-colors">Blogs</Link>
            <ChevronRight size={14} />
            <span className="text-[#f87171] font-medium truncate">Oil & Gas Pipe Fittings</span>
          </div>
          <div className="inline-block bg-[#D71920] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Oil & Gas Sector Technical Reference
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6">
            The Complete Guide to Oil Refinery Fittings and Pipe Components
          </h1>
          <CtrIntro path="/blogs/oil-and-gas-pipe-fittings-guide/" className="mb-6" />
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
            <span className="flex items-center gap-2"><User size={16} className="text-[#D71920]" /> Remax Forge & Fittings</span>
            <span className="flex items-center gap-2"><Clock size={16} className="text-[#D71920]" /> Oil & Gas Sector Technical Reference</span>
          </div>
          <HeroQuote className="mt-6 hidden lg:flex" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-12">
          
          {/* Primary Image: High-pressure refinery piping system */}
          <div className="mb-10 rounded-xl overflow-hidden shadow-md max-w-2xl mx-auto">
            <img 
              src="/images/b4-1.jpeg" 
              alt="high-pressure oil and gas refinery piping system with industrial valves and forged pipe fittings" 
              className="w-full h-auto"
            />
          </div>

          <div className="prose prose-slate max-w-none">
            
            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">Essential Oil Refinery Fittings and Applications</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              In oil refineries, specialized pipe fittings must withstand high temperatures, corrosive hydrocarbons, hydrogen attack, and extreme operating pressures. Downstream processing units—such as crude distillation units (CDU), vacuum distillation (VDU), fluid catalytic cracking (FCCU), hydrotreaters, and delayed cokers—demand uncompromising pipe fittings designed to strict ASME B16.9 and ASME B16.11 specifications.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              Key oil refinery fittings manufactured and supplied by Remax Forge include:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li><strong>Alloy Steel WP11, WP22 & WP91 Fittings:</strong> Engineered for high-temperature catalytic cracking and steam reformer units where high-temperature creep strength is mandatory.</li>
              <li><strong>ASTM A105 / A234 WPB Carbon Steel Fittings:</strong> Standard workhorses for atmospheric transfer lines, cooling loops, and high-pressure steam utility piping.</li>
              <li><strong>Sour Service Fittings, on request (NACE MR0175 / ISO 15156 in production, MR0103 / ISO 17945 in refineries):</strong> Forged and butt weld fittings with controlled hardness to resist sulfide stress cracking (SSC) in sour crude, sour water and amine units.</li>
              <li><strong>ASME B16.48 Spectacle Blinds & Spades:</strong> Positive mechanical isolation devices code-mandated during unit turnarounds and maintenance operations.</li>
            </ul>

            <div className="my-10 rounded-xl border border-slate-200 border-l-4 border-l-[#D71920] bg-slate-50 p-5 md:p-6">
              <p className="font-bold text-[#0F172A] text-lg mb-1">Buying fittings or flanges for an oil &amp; gas or refinery job?</p>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Our <Link to="/oil-gas-pipe-fittings/" className="text-[#D71920] font-semibold hover:underline">oil &amp; gas and refinery pipe fittings and flanges</Link> page lists what to order for each service: wellheads, sour gas lines, pipelines, and refinery units from the crude unit to HF alkylation, with grades, NACE MR0175 or MR0103 requirements and an RFQ checklist.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/oil-gas-pipe-fittings/" className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800">
                  What to order per service <ChevronRight size={14} />
                </Link>
                <button onClick={() => openQuotePopup('Oil & Gas Pipe Fittings & Flanges')} className="rounded-lg bg-[#D71920] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-700">
                  Get a written quote in 30 minutes
                </button>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-[#0F172A] mb-4">Where the Stakes Are Highest</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              The oil and gas industry operates at the intersection of extreme conditions and extreme consequences. Wellheads generating pressures exceeding 15,000 psi. Subsea equipment at water depths where ambient pressure is crushing. Process trains handling hydrocarbons that ignite at room temperature. Sour gas streams where a single stressed component can fracture without warning.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              In this environment, pipe fittings are not commodity items. Every socket-weld elbow on a high-pressure Christmas tree, every threaded coupling on an HP flare system, every forged tee on a gas compression train is a critical component whose failure could initiate a fire, explosion, or environmental incident.
            </p>
            <p className="text-slate-600 leading-relaxed mb-10">
              Remax Forge & Fittings has supplied high-pressure pipe fittings to oil & gas clients across India, the Middle East, Southeast Asia, and Africa. This article draws on that experience to explain what makes a fitting genuinely suitable for oil & gas service — not just nominally compliant, but engineered for reliability.
            </p>


            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">The Pressure Rating Challenge in Oil & Gas</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Oil and gas pressure systems span an enormous range. Understanding where your application falls is the first step in correct fitting selection.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Surface Production Pressure Classifications</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              Wellhead and Christmas tree equipment is governed primarily by <strong>API 6A</strong>, which defines working pressure ratings up to 20,000 psi. These ratings far exceed the ranges covered by ASME B16.11, meaning that fittings for wellhead service require specialized engineering and additional testing.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">ASME B16.11 Pressure Classes in Oil & Gas Context</h3>
            <div className="mb-8 rounded-xl overflow-hidden shadow-sm">
              <img loading="lazy" decoding="async" 
                src="/images/b4-2.jpeg" 
                alt="ASME B16.11 forged pipe fitting dimensions and pressure class technical specification chart" 
                className="w-full h-auto"
              />
            </div>
            <p className="text-slate-600 leading-relaxed mb-4">
              Standard forged pipe fittings per ASME B16.11 are available in Classes 2000#, 3000#, and 6000#. For high-pressure oil and gas service, 3000# and 6000# are the most commonly specified classes. The actual pressure capability depends on the pipe schedule it is mated with and the allowable stresses of the material at the operating temperature.
            </p>


            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">Sour Service — The H₂S Challenge</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Perhaps no service condition is more demanding than sour service: the presence of hydrogen sulfide (H₂S) in quantities sufficient to cause hydrogen embrittlement or sulfide stress cracking (SSC).
            </p>

            <div className="mb-8 rounded-xl overflow-hidden shadow-sm">
              <img loading="lazy" decoding="async" 
                src="/images/b4-3.jpeg" 
                alt="severe corrosion damage in oil and gas pipeline caused by hydrogen sulfide sour service exposure" 
                className="w-full h-auto"
              />
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">NACE MR0175 / ISO 15156 — The Governing Standard</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              For carbon and low-alloy steel fittings in sour service, NACE MR0175 imposes strict requirements:
            </p>
            <ul className="list-disc pl-6 mb-10 space-y-2 text-slate-600 marker:text-[#D71920]">
              <li><strong>Maximum Hardness:</strong> Generally 22 HRC (about 237 HBW), and 187 HBW for A105 forgings, to prevent SSC.</li>
              <li><strong>Heat Treatment:</strong> Specific cycles like Quench and Temper are often required.</li>
              <li><strong>Chemistry:</strong> Restrictions on Carbon Equivalent (CE), sulfur, and phosphorus.</li>
            </ul>
            <p className="text-slate-600 leading-relaxed -mt-6 mb-10">
              Inside a refinery the governing document is usually <strong>NACE MR0103 / ISO 17945</strong>, not MR0175. It covers refinery equipment and piping, puts more weight on welding, and decides whether a stream is sour by different rules, so a fitting certified to MR0175 is not automatically compliant with MR0103. See <Link to="/oil-gas-pipe-fittings/" className="text-[#D71920] font-semibold hover:underline">what each refinery unit needs</Link>.
            </p>


            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">Specification Requirements for Oil & Gas Fittings</h2>
            <h3 className="text-xl font-bold text-[#D71920] mb-3">Positive Material Identification (PMI)</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              For alloy-containing fittings, PMI is typically mandatory. It verifies that each fitting is made from the specified alloy, catching any alloy mix-up before installation.
            </p>

            <h3 className="text-xl font-bold text-[#D71920] mb-3">Material Test Certificates (MTCs)</h3>
            <p className="text-slate-600 leading-relaxed mb-10">
              The heat treatment condition and compliance with NACE MR0175 must be documented on the MTC. On request, Remax Forge & Fittings performs Brinell hardness testing on all sour-service fittings, documenting results for full traceability.
            </p>


            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">Third-Party Inspection and Certification — What Oil & Gas Buyers Demand</h2>
            <div className="mb-8 rounded-xl overflow-hidden shadow-sm">
              <img loading="lazy" decoding="async" 
                src="/images/b4-4.jpeg" 
                alt="quality inspection of high-pressure oil and gas pipeline fitting by industrial safety engineer" 
                className="w-full h-auto"
              />
            </div>
            <p className="text-slate-600 leading-relaxed mb-4">
              Major oil and gas operators often designate third-party inspection (TPI) agencies like Bureau Veritas, Lloyd's Register, or SGS to witness manufacturing. Standard witness points include:
            </p>
            <ul className="list-disc pl-6 mb-10 space-y-2 text-slate-600 marker:text-[#D71920]">
              <li>Chemical and Mechanical analysis witness</li>
              <li>Dimensional and Surface inspection</li>
              <li>Final documentation and MTC review</li>
            </ul>


            <CtrQuestions path="/blogs/oil-and-gas-pipe-fittings-guide/" />

            <div className="bg-[#0F172A] text-white p-8 md:p-10 rounded-2xl relative overflow-hidden shadow-xl mt-12">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D71920] opacity-20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              
              <h2 className="text-2xl font-bold text-white mb-4 relative z-10">Conclusion: Fittings You Can Stake Your Facility's Safety On</h2>
              <p className="text-slate-300 leading-relaxed mb-6 relative z-10">
                High-pressure oil and gas service makes no allowances for substandard components. The fittings that connect your production system must be manufactured, tested, and documented to standards that match the severity of the service.
              </p>
              <p className="text-slate-300 leading-relaxed mb-8 relative z-10 font-medium">
                Remax Forge & Fittings delivers forged pipe fittings and flanges engineered for the most demanding oil and gas applications — from onshore production to offshore installations worldwide. See our <Link to="/oil-gas-pipe-fittings/" className="text-white underline">oil and gas flanges and fittings range</Link>.
              </p>
              
              <Link 
                to="/contact/" 
                className="inline-flex items-center gap-2 bg-[#D71920] text-white font-bold px-6 py-3 rounded-lg hover:bg-white hover:text-[#D71920] transition-colors relative z-10 shadow-lg"
              >
                Contact Remax Forge & Fittings <ChevronRight size={18} />
              </Link>
            </div>

          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
             <Link to="/blogs/" className="flex items-center gap-2 text-slate-500 hover:text-[#D71920] font-medium transition-colors">
               <ArrowLeft size={16} /> Back to Blogs
             </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OilAndGasFittings;
