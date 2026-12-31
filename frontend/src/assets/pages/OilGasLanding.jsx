import React from 'react';
import { ShieldCheck, CheckCircle2, ChevronRight, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import TrustBar from '../components/common/TrustBar.jsx';
import { useQuotePopup } from '../context/QuotePopupContext';
import usePageSchema, { faqSchema } from '../components/common/usePageSchema.js';
import { QuoteCard } from '../components/common/QuoteSection.jsx';

const serviceTable = [
  { service: 'Wellhead, flowlines and manifolds', parts: 'Weld neck and blind flanges Class 900–2500, RTJ facing; 3000# / 6000# / 9000# forged fittings', material: 'A105N, A350 LF2 (low temp), A182 F51 / F53 duplex for sour or CO2 service', url: '/products/flanges/high-pressure-flange-manufacturer/' },
  { service: 'Sour gas (H2S) lines', parts: 'Flanges and fittings supplied to NACE MR0175 / ISO 15156 hardness limits (A105 forgings 187 HBW max, 22 HRC general limit for carbon steel)', material: 'A105N (HIC-tested on request), A182 F316L, duplex F51', url: '/products/flanges/sour-service-nace-flange/' },
  { service: 'Cross-country pipelines', parts: 'High-yield butt weld elbows, tees and reducers; matching weld neck flanges', material: 'MSS SP-75 WPHY 42 / 52 / 60 / 65, A234 WPB', url: '/products/buttweld-fittings/' },
  { service: 'Refinery and petrochemical units', parts: 'Flanges, butt weld fittings and seamless pipe for high-temperature hydrogen and steam service', material: 'A182 F11 / F22 / F91, A234 WP11 / WP22 / WP91, A335 P11 / P22 / P91', url: '/products/pipes/alloy-steel-pipes/' },
  { service: 'Offshore platforms and FPSO', parts: 'Spectacle blinds, spades and spacers, weld neck flanges, socket weld fittings for utility lines', material: 'A350 LF2, A182 F316L, duplex and super duplex', url: '/products/flanges/spectacle-blind-flange/' },
];

// Refinery units. Checked against web search extracts of the pages below, not the full standards.
// Sources:
// Sulfidation onset ~260°C (500°F): https://inspectioneering.com/feature/mipi/dm/6
// Low-silicon carbon steel (<0.10 wt% Si) and the CSB call for a 0.10% Si minimum:
//   https://www.csb.gov/assets/1/17/Chevron_Final_Investigation_Report_2015-01-28.pdf
//   https://www.csb.gov/assets/recommendation/Status_Change_Summary__API_(Chevron_R26)__C-AAA.pdf
// A105 silicon 0.10-0.35%: https://www.wermac.org/flanges/astm_a105.html
// API RP 941 (C-½Mo assessed on the carbon steel curve) and J-factor: see materialsData.js, alloy-steel-f11-f22-flanges
// API RP 945, Avoiding Environmental Cracking in Amine Units: https://standards.globalspec.com/std/14563443/rp-945
// MR0103 / ISO 17945 vs MR0175 / ISO 15156: https://www.valvemagazine.com/articles/nace-mr0103-material-compliance
//   https://fluidhandlingpro.com/news/difference-between-nace-mr0175-and-mr0103/
// 5Cr / 9Cr sulfidation resistance: training deck based on API 571,
//   https://www.slideshare.net/ssuser86189f/1698429352190pdf
// HF residuals (Cu + Ni + Cr, usual target 0.15-0.20%) are refiners' practice, not confirmed as an API RP 751 limit:
//   https://afpm.org/data-reports/technical-papers/qa-search/question-11-what-changes-have-refiners-made-metallurgy
//   A105 flanges above 0.20%: https://www.ogj.com/home/article/17229926/inspection-program-evaluates-hf-alkylation-carbon-steel-piping
//   200 HB weld limit: https://afpm.org/data-reports/technical-papers/qa-search/question-78-hf-alkylation-units-have-you-changed-your
// Monel 400: see materialsData.js, monel-400-flanges
const refineryRows = [
  { unit: 'Crude and vacuum units (hot sections)', attack: 'Sulfidation by the sulfur in the crude, from about 260°C (500°F) upward.', spec: '5Cr-½Mo (A182 F5 / A234 WP5) or 9Cr-1Mo (F9 / WP9) where carbon steel would thin too fast. Where carbon steel stays, ask for silicon-killed material with the silicon shown on the MTC: the 2012 Richmond refinery fire started in a crude unit pipe with 0.01% silicon, and A105 forgings are specified at 0.10-0.35% Si.', url: '/materials/alloy-steel-f11-f22-flanges/', link: 'Cr-Mo flanges' },
  { unit: 'Hydrotreaters and hydrocrackers', attack: 'High-temperature hydrogen attack (HTHA) in hot, high-pressure hydrogen.', spec: 'A Cr-Mo grade chosen from the API RP 941 Nelson curves for the hydrogen partial pressure and temperature: 1¼Cr-½Mo (F11 / WP11) or 2¼Cr-1Mo (F22 / WP22). C-½Mo is now assessed on the carbon steel curve. Some F22 specifications also cap the J-factor, a screen for temper embrittlement.', url: '/materials/alloy-steel-f11-f22-flanges/', link: 'F11 and F22 flanges' },
  { unit: 'Amine treating and sour water', attack: 'Amine stress corrosion cracking and wet H2S cracking, mostly next to welds.', spec: 'Carbon steel (A105, A234 WPB) with post-weld heat treatment per API RP 945, and hardness limits per NACE MR0103 / ISO 17945, the refinery sour service standard.', url: '/products/flanges/sour-service-nace-flange/', link: 'Sour service flanges' },
  { unit: 'HF alkylation', attack: 'Hydrofluoric acid corrosion.', spec: 'Carbon steel with a cap on residual copper, nickel and chromium and a weld hardness limit, both from your specification. A forging can pass ASTM A105 and still carry more residuals than HF units usually accept, so write the cap on the RFQ. Monel 400 (ASTM B564, UNS N04400) flanges where the licensor specification calls for alloy 400.', url: '/materials/monel-400-flanges/', link: 'Monel 400 flanges' },
  { unit: 'Isolation points in every unit', attack: 'Positive isolation needed for vessel entry and turnaround work.', spec: 'Spectacle blinds, spades and spacers to ASME B16.48, in the same material and pressure class as the line.', url: '/products/flanges/spectacle-blind-flange/', link: 'Spectacle blinds' },
];

// Product ranges: only what the product pages already state (content-plan/FACTS.md)
const productRows = [
  { type: 'Butt weld fittings', items: 'Elbows 45°, 90° and 180°, straight and reducing tees, concentric and eccentric reducers, caps, bends', std: 'ASME B16.9, MSS SP-75 for pipelines', grades: 'A234 WPB, WP11, WP22, WP91; A403 WP304L, WP316L; A815 duplex', range: '1/2" to 48", Schedule 10 to XXS', url: '/products/buttweld-fittings/' },
  { type: 'Socket weld and threaded fittings', items: 'Elbows, tees, crosses, couplings, unions, plugs, caps, nipples, reducer inserts', std: 'ASME B16.11, MSS SP-83 for unions', grades: 'A105N, A350 LF2, A182 F11, F22, F304L, F316L, F51', range: '1/8" to 4", Class 2000 to 9000', url: '/products/socket-weld-fittings/' },
  { type: 'Flanges', items: 'Weld neck, slip-on, blind, socket weld, threaded, lap joint, long weld neck', std: 'ASME B16.5, ASME B16.47 Series A and B', grades: 'A105N, A350 LF2, A182 F5 to F91, F304L, F316L, F51, F53', range: '1/2" to 48", Class 150 to 2500, RF or RTJ', url: '/products/flanges/' },
  { type: 'Line blinds', items: 'Spectacle blinds, spades and ring spacers', std: 'ASME B16.48', grades: 'Same grade as the line flanges', range: 'Class 150 to 2500', url: '/products/flanges/spectacle-blind-flange/' },
  { type: 'Alloy steel pipe', items: 'Seamless chrome-moly pipe for hot refinery lines', std: 'ASTM A335, ASME B36.10M', grades: 'P5, P9, P11, P22, P91', range: 'By line list', url: '/products/pipes/alloy-steel-pipes/' },
];

// Which grade goes with which: pipe, butt weld fitting, forged fitting and flange of one line
const gradeRows = [
  ['General hydrocarbon, up to 425 °C', 'A106 Gr. B', 'A234 WPB', 'A105N'],
  ['Low temperature, to −46 °C', 'A333 Gr. 6', 'A420 WPL6', 'A350 LF2 Class 1'],
  ['Hot refinery lines, 1¼Cr-½Mo', 'A335 P11', 'A234 WP11', 'A182 F11'],
  ['Hydrogen and hot high-pressure lines, 2¼Cr-1Mo', 'A335 P22', 'A234 WP22', 'A182 F22'],
  ['Steam and high-temperature creep service, 9Cr-1Mo-V', 'A335 P91', 'A234 WP91', 'A182 F91'],
  ['Corrosive or clean service', 'A312 TP316L', 'A403 WP316L', 'A182 F316L'],
  ['Chlorides with CO2 or H2S', 'A790 S31803', 'A815 S31803', 'A182 F51'],
];

const rfqList = [
  'Line class or piping spec sheet (or the P&ID line number)',
  'Size, schedule and pressure class per line, with quantities',
  'Material grade and any supplementary requirements: NACE, HIC, impact test temperature, PWHT',
  'Inspection level: 3.1 MTC only, or 3.2 with a named TPI agency',
  'Delivery point and required-on-site date',
];

// NACE compliant forged flanges. Sources:
// https://twi-global.com/technical-knowledge/job-knowledge/complying-with-nace-hardness-requirements-119
// https://blog.projectmaterials.com/quick-answers/materials/what-is-nace-mr0175/
// https://www.valvemagazine.com/articles/nace-mr0103-material-compliance
const naceRows = [
  { item: 'When it applies', value: 'NACE MR0175 / ISO 15156 applies to oil and gas production equipment in H2S service; sour service starts when the H2S partial pressure exceeds 0.3 kPa (0.05 psia). Refinery sour service is covered by NACE MR0103.' },
  { item: 'Carbon steel fittings and flanges', value: 'ASTM A105 forgings: 187 HBW maximum. General carbon steel limit: 22 HRC. Welds and heat-affected zones: 22 HRC maximum, confirmed by hardness survey when specified.' },
  { item: 'Low temperature', value: 'A350 LF2 for sour lines that also need Charpy impact testing at -46°C.' },
  { item: 'Stainless and duplex', value: 'A182 F316/F316L and duplex F51 supplied in the solution annealed condition, within the hardness limits for each grade.' },
  { item: 'What the certificate shows', value: 'EN 10204 3.1 MTC with heat number, chemistry, mechanical properties and the measured hardness, so compliance can be checked line by line.' },
];

const faqs = [
  { q: 'What standards govern oil & gas pipe fittings and flanges?', a: 'ASME B16.5 for flanges up to 24", ASME B16.47 for flanges from 26" to 60", ASME B16.9 for butt weld fittings, ASME B16.11 for forged socket weld and threaded fittings, and MSS SP-75 for high-yield pipeline fittings.' },
  { q: 'What does NACE MR0175 sour service compliance mean?', a: 'NACE MR0175 / ISO 15156 restricts hardness levels and chemistry in metallic materials to prevent sulfide stress cracking (SSC) and hydrogen-induced cracking (HIC) in environments containing hydrogen sulfide (H2S).' },
  { q: 'Do you provide third-party inspection (TPI) like SGS or Bureau Veritas?', a: 'Yes, we regularly host TPI agencies (SGS, TUV, Bureau Veritas, DNV) for EN 10204 3.2 inspection witnessing on international oil & gas export orders.' },
  { q: 'What is the lead time for sour-service flanges and fittings?', a: 'The dispatch date for each line is stated on the written quote. Lots that need NACE hardness testing, HIC testing or impact testing at low temperature take longer, because the tests are done on the actual heat supplied; the lead time is stated on the written quote.' },
  { q: 'Can one order combine flanges, fittings and pipe in the same grade?', a: 'Yes. Flanges, butt weld fittings, forged fittings and alloy pipe are supplied from the same Mumbai works, so a complete line class can be shipped together with one set of test certificates and one packing list.' },
  { q: 'Which pressure classes and sizes do you cover?', a: 'Flanges from 1/2" to 48" in Class 150 to 2500 (ASME B16.5 and B16.47), butt weld fittings from 1/2" to 48" in schedules 10 to XXS, and forged socket weld or threaded fittings from 1/8" to 4" in 2000#, 3000#, 6000# and 9000#.' },
];

const OilGasLanding = () => {
  usePageSchema([faqSchema(faqs)]);
  const { openQuotePopup } = useQuotePopup();
  return (
    <div className="min-h-screen bg-white text-slate-900 pt-24 font-sans">
      
      {/* Hero Banner */}
      <section className="bg-[#0F172A] text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center md:text-left grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block bg-[#D71920] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
              Sour Service to NACE MR0175 / ISO 15156 on Request
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Oil & Gas and Refinery Pipe Fittings Manufacturer
            </h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
              Butt weld, socket weld and threaded pipe fittings, with the matching flanges and line blinds, for wells, pipelines, gas plants and refineries. Made to your line class, to NACE MR0175 or MR0103 where the line is sour, and sent from Mumbai with an EN 10204 3.1 certificate for every heat.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button
                onClick={openQuotePopup}
                className="bg-[#D71920] hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg text-sm uppercase tracking-wider"
              >
                Get Quote
              </button>
              <Link
                to="/brochure/"
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-xl transition-all text-sm uppercase tracking-wider flex items-center gap-2 border border-slate-700"
              >
                <FileText className="w-4 h-4" /> Download Catalogue (PDF)
              </Link>
            </div>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 shadow-xl">
            <h3 className="text-xl font-bold mb-3 text-white">Made to Your Line Class</h3>
            <p className="text-xs text-slate-300 mb-4">
              Send the owner's or EPC contractor's piping specification and line class. Every item is quoted and made to that document, with full heat traceability.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-slate-200">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 text-center">ASME B16.5 / B16.47 flanges</div>
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 text-center">ASME B16.9 / B16.11 fittings</div>
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 text-center">NACE MR0175 or MR0103</div>
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 text-center">EN 10204 3.1 / 3.2 MTC</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <TrustBar className="mb-12" />

        {/* Product types */}
        <div className="mb-16" id="products">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3 text-center">
            Oil & Gas and Refinery Pipe Fittings We Make
          </h2>
          <p className="text-slate-600 text-sm md:text-base text-center max-w-3xl mx-auto mb-8">
            One line list usually needs all five groups. Send it as it is: fittings, flanges, blinds and pipe are quoted together, line by line, so the grades and schedules match.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200" tabIndex={0} role="region" aria-label="Pipe fittings for oil, gas and refineries: types, standards, grades and sizes">
            <table className="w-full text-xs md:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A] text-white">
                  {['Product', 'Types', 'Standard', 'Usual grades', 'Range'].map((h) => <th key={h} className="px-4 py-4 font-bold uppercase tracking-wider">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {productRows.map((r, i) => (
                  <tr key={r.type} className={`border-b border-slate-200 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                    <td className="px-4 py-4 font-bold align-top"><Link to={r.url} className="text-[#B3141A] underline underline-offset-2 hover:text-[#0F172A]">{r.type}</Link></td>
                    <td className="px-4 py-4 text-slate-700 align-top leading-relaxed">{r.items}</td>
                    <td className="px-4 py-4 text-slate-700 align-top leading-relaxed">{r.std}</td>
                    <td className="px-4 py-4 text-slate-700 align-top leading-relaxed">{r.grades}</td>
                    <td className="px-4 py-4 text-slate-700 align-top leading-relaxed">{r.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Industry Sectors */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 text-center">
            Piping Solutions Across Oil & Gas Value Chain
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">1. Upstream Offshore & Drilling</h3>
              <p className="text-xs text-slate-600 mb-4">
                High-pressure Class 1500 to 2500 Weld Neck flanges, Spectacle Blinds, and Duplex/Super Duplex fittings resistant to sour gas (H2S) stress corrosion cracking.
              </p>
              <Link to="/products/flanges/weld-neck-flange/" className="text-xs font-bold text-[#D71920] flex items-center gap-1 hover:underline">
                Explore Weld Neck Flanges <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">2. Midstream Pipeline Transmission</h3>
              <p className="text-xs text-slate-600 mb-4">
                MSS SP-75 high-yield butt weld elbows, tees and reducers for cross-country oil and natural gas pipelines, in WPHY 42 to 65.
              </p>
              <Link to="/products/buttweld-fittings/" className="text-xs font-bold text-[#D71920] flex items-center gap-1 hover:underline">
                Explore Butt Weld Fittings <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">3. Downstream Refinery & Petrochemical</h3>
              <p className="text-xs text-slate-600 mb-4">
                Chrome Moly ASTM A335 P11/P22/P91 alloy steel pipes and ASTM A234 WP91 fittings for high-temperature hydrocracker and fluid catalytic cracking units.
              </p>
              <Link to="/products/pipes/alloy-steel-pipes/" className="text-xs font-bold text-[#D71920] flex items-center gap-1 hover:underline">
                Explore Alloy Steel Pipes <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>

        {/* What to buy for which service */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3 text-center">
            What to Specify for Each Service
          </h2>
          <p className="text-slate-600 text-sm md:text-base text-center max-w-3xl mx-auto mb-8">
            The combinations below are what oil & gas buyers most often order from us. Each row links to the product page with full dimensions and grades.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-xs md:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A] text-white">
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Service</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Typical Parts</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Materials</th>
                </tr>
              </thead>
              <tbody>
                {serviceTable.map((r, i) => (
                  <tr key={r.service} className={`border-b border-slate-200 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                    <td className="px-5 py-4 font-bold text-[#0F172A] align-top"><Link to={r.url} className="hover:text-[#D71920] hover:underline underline-offset-2">{r.service}</Link></td>
                    <td className="px-5 py-4 text-slate-600 align-top leading-relaxed">{r.parts}</td>
                    <td className="px-5 py-4 text-slate-600 align-top leading-relaxed">{r.material}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Refinery units */}
        <div className="mb-16" id="refinery">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3 text-center">
            Oil Refinery Fittings: What Each Unit Needs
          </h2>
          <p className="text-slate-600 text-sm md:text-base text-center max-w-3xl mx-auto mb-8">
            Refinery piping fails in a few well-known ways, and each one changes what goes on the flange and fitting order. Use this as a checklist for the RFQ; the refinery's own line class always governs.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-xs md:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A] text-white">
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Unit</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">What attacks the steel</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">What to put on the order</th>
                </tr>
              </thead>
              <tbody>
                {refineryRows.map((r, i) => (
                  <tr key={r.unit} className={`border-b border-slate-200 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                    <td className="px-5 py-4 font-bold text-[#0F172A] align-top">{r.unit}</td>
                    <td className="px-5 py-4 text-slate-600 align-top leading-relaxed">{r.attack}</td>
                    <td className="px-5 py-4 text-slate-600 align-top leading-relaxed">{r.spec} <Link to={r.url} className="text-[#D71920] font-semibold hover:underline whitespace-nowrap">{r.link} <ChevronRight className="inline w-3 h-3" /></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-xl">
            <h3 className="font-bold text-slate-900 mb-1">Refinery sour service is NACE MR0103, not MR0175</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              NACE MR0175 / ISO 15156 covers oil and gas production equipment. NACE MR0103 / ISO 17945 covers refinery equipment and piping, puts more weight on welding, and decides whether a stream is sour by different rules. A flange certified to MR0175 is not automatically compliant with MR0103, so name the standard your line class uses on the RFQ; the hardness results are then reported against it on the 3.1 certificate.
            </p>
          </div>
          <div className="mt-6 text-center">
            <button onClick={() => openQuotePopup('Refinery Pipe Fittings & Flanges')} className="bg-[#D71920] hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider">
              Quote for Refinery Fittings & Flanges
            </button>
          </div>
        </div>

        {/* Matching grades */}
        <div className="mb-16" id="materials">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3 text-center">
            Matching Grades for Pipe, Fittings and Flanges
          </h2>
          <p className="text-slate-600 text-sm md:text-base text-center max-w-3xl mx-auto mb-8">
            Each product form has its own ASTM number, although the steel is the same. If your list gives only the pipe grade, use this table to complete the other columns.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200" tabIndex={0} role="region" aria-label="Matching ASTM grades for pipe, butt weld fittings, forged fittings and flanges">
            <table className="w-full text-xs md:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A] text-white">
                  {['Service', 'Seamless pipe', 'Butt weld fittings', 'Forged fittings and flanges'].map((h) => <th key={h} className="px-4 py-4 font-bold uppercase tracking-wider">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {gradeRows.map((r, i) => (
                  <tr key={r[0]} className={`border-b border-slate-200 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                    {r.map((c, j) => <td key={j} className={`px-4 py-3 align-top ${j ? 'text-slate-700' : 'font-bold text-[#0F172A]'}`}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 mt-4 max-w-3xl mx-auto text-center">
            Chemistry for each grade is in the <Link to="/tech-info/chemical-composition/" className="text-[#B3141A] font-semibold underline underline-offset-2">chemical composition chart</Link>. Pipe sizes and schedules are in the <Link to="/tech-info/dimensions/" className="text-[#B3141A] font-semibold underline underline-offset-2">dimension charts</Link>.
          </p>
        </div>

        {/* RFQ checklist + commercial terms */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-4">What to Send With Your RFQ</h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {rfqList.map((x) => (
                <li key={x} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" /> {x}</li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 mt-4">A complete MTO is quoted line by line in writing.</p>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-4">Lead Time, Pricing and Delivery</h2>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" /> A written quote within 30 minutes of your RFQ, with the dispatch date for each line; alloy, duplex and NACE-tested lots carry a lead time per lot.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" /> Prices quoted ex-works Mumbai, delivered to site in India, or FOB Nhava Sheva / CIF for export.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" /> Every lot ships with EN 10204 3.1 MTC; 3.2 certificates with SGS, BV, TUV or DNV witness when specified.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" /> Works audit in person or by video call before you place a first order.</li>
            </ul>
            <button onClick={openQuotePopup} className="mt-6 w-full bg-[#D71920] hover:bg-red-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider">
              Request a Quote
            </button>
          </div>
        </div>

        {/* RFQ form */}
        <div className="mb-16 grid gap-8 rounded-3xl bg-slate-100 p-4 sm:p-8 lg:grid-cols-5" id="rfq">
          <div className="lg:col-span-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4">Request a Quote for Oil & Gas Fittings</h2>
            <p className="text-slate-700 leading-relaxed mb-4">Attach the MTO, line list or drawing, or type the sizes. Tell us the line class, the NACE standard if the line is sour, and the port or site.</p>
            <p className="text-slate-700 leading-relaxed">The quotation comes back in writing with a price and a dispatch date for each line.</p>
          </div>
          <QuoteCard id="oil_gas_quote_form" className="lg:col-span-3" />
        </div>

        {/* Material Capabilities & Quality Assurance */}
        <div className="bg-[#0F172A] text-white p-8 md:p-12 rounded-3xl mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
                Strict Quality & Material Traceability
              </h2>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-6">
                Every shipment carries an EN 10204 3.1 mill test certificate, or 3.2 when your specification names a third-party inspector. NACE MR0175 or MR0103 hardness compliance, PMI on alloy and stainless lots, and hydrostatic or UT reports are supplied when the order calls for them.
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-200"><CheckCircle2 className="w-4 h-4 text-[#D71920]" /> ASTM A105 / A105N</div>
                <div className="flex items-center gap-2 text-slate-200"><CheckCircle2 className="w-4 h-4 text-[#D71920]" /> ASTM A182 F304L / F316L</div>
                <div className="flex items-center gap-2 text-slate-200"><CheckCircle2 className="w-4 h-4 text-[#D71920]" /> ASTM A182 F51 / F53 Duplex</div>
                <div className="flex items-center gap-2 text-slate-200"><CheckCircle2 className="w-4 h-4 text-[#D71920]" /> ASTM A350 LF2 Class 1</div>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 text-center">
              <h3 className="text-xl font-bold mb-2 text-white">Need Sour-Service RFQ Quote?</h3>
              <p className="text-xs text-slate-300 mb-6">
                Send us your project spec sheet or MTO list. We reply with a written, itemised quotation.
              </p>
              <button
                onClick={openQuotePopup}
                className="w-full bg-[#D71920] hover:bg-red-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-lg"
              >
                Submit Project Requirement
              </button>
            </div>
          </div>
        </div>

        {/* NACE compliant forged flanges */}
        <div className="mb-16" id="sour-service">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">NACE MR0175 Fittings and Flanges for Sour Service</h2>
          <p className="text-sm text-slate-600 mb-6">Write NACE MR0175 / ISO 15156 on the RFQ, and every fitting and flange in the lot is made, tested and certified to the hardness limits below. State the sour service conditions or the line class so the right grade and tests are quoted.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <tbody>
                {naceRows.map((r) => (
                  <tr key={r.item} className="align-top">
                    <th scope="row" className="text-left p-3 border-b border-slate-200 bg-slate-50 font-semibold text-slate-800 w-1/4">{r.item}</th>
                    <td className="p-3 border-b border-slate-200 text-slate-600">{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 mt-4">Related: <Link to="/blogs/oil-and-gas-pipe-fittings-guide/" className="text-[#D71920] font-semibold hover:underline">how to read a sour service certificate</Link>, <Link to="/blogs/pipe-flanges-guide/" className="text-[#D71920] font-semibold hover:underline">pipe flange materials</Link>, <Link to="/blogs/a105-vs-a350-lf2/" className="text-[#D71920] font-semibold hover:underline">A105 vs A350 LF2</Link>, <Link to="/standards/asme-b16-5/" className="text-[#D71920] font-semibold hover:underline">ASME B16.5 flanges</Link>.</p>
          <button onClick={() => openQuotePopup('NACE MR0175 Fittings and Flanges')} className="mt-6 bg-[#D71920] hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider">
            Get Quote for NACE Fittings
          </button>
        </div>

        {/* Frequently Asked Questions */}
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Frequently Asked Questions (Oil & Gas Piping)</h2>
          <div className="space-y-4 text-sm">
            {faqs.map((f) => (
              <div key={f.q} className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-1">{f.q}</h3>
                <p className="text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
};

export default OilGasLanding;
