import React from 'react';
import { ButtWeldChart } from '../../../components/products/ButtWeldSizes.jsx';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, ClipboardList, Home } from 'lucide-react';
import { useQuotePopup } from '../../../context/QuotePopupContext';
import { PageSchema, faqSchema } from '../../../components/common/usePageSchema.js';
import { WhyChooseRemax, HowToOrder } from '../../../components/products/flanges/FlangeCommonContent.jsx';
import HeroQuote from '../../../components/common/HeroQuote.jsx';

// Category hub for /products/buttweld-fittings/.
// Product facts come from the 12 butt weld product pages (data/fittingGuides.js).
// Standards facts checked against:
//   ASTM A403 classes (WP-S, WP-W, WP-WX, WP-WU, CR): https://store.astm.org/a0403_a0403m-12.html
//   MSS SP-43 scope (Sch 5S/10S, B16.9 centre-to-end): https://webstore.ansi.org/standards/mss/msssp432026
//   ASME B16.25 weld bevels (separate detail over 22 mm wall): https://webstore.ansi.org/preview-pages/ASME/preview_ASME+B16.25-2007.pdf
// No prices, stock, MOQ or availability claims (CLAUDE.md, content-plan/FACTS.md).

const BASE = '/products/buttweld-fittings/';

const fittingTypes = [
  { slug: 'butt-weld-elbow-fittings', name: 'Butt Weld Elbows', img: '/images/butt-weld-elbow-fittings.webp', text: 'The full elbow range: 45°, 90° and 180°, long radius (1.5 × NPS) and short radius (1.0 × NPS), seamless or welded.' },
  { slug: '90-elbow', name: '90° Elbows', img: '/images/elbow-90-deg.webp', text: 'The most used butt weld fitting: a right-angle turn for pipe racks, risers and pump piping, checked for wall at the intrados and extrados.' },
  { slug: '45-elbow', name: '45° Elbows', img: '/images/45degelbow.webp', text: 'A gentler turn with lower pressure drop and erosion; two 45° elbows make a compact offset around steelwork.' },
  { slug: '180-elbow', name: '180° Return Elbows', img: '/images/180-degree-elbow.webp', text: 'Reverses the flow between two parallel pipes in heater and exchanger coils. From NPS 1 up, the centre-to-centre is 3 × NPS in long radius and 2 × NPS in short radius.' },
  { slug: 'butt-weld-bends-fittings', name: 'Pipe Bends (3D / 5D)', img: '/images/butt-weld-bend-500x500.webp', text: 'Larger-radius bends with tangent ends, including hot induction bends to ASME B16.49 for pipelines that must be pigged.' },
  { slug: 'butt-weld-tee-fittings', name: 'Butt Weld Tees', img: '/images/buttweldtee.webp', text: 'A 90° branch off the run, as equal or reducing tees to ASME B16.9, and high-yield pipeline tees to MSS SP-75.' },
  { slug: 'straight-tee', name: 'Equal (Straight) Tees', img: '/images/straight-tee.webp', text: 'All three ends the same size, the default for headers, ring mains and control valve bypasses.' },
  { slug: 'reducing-tee', name: 'Reducing Tees', img: '/images/reducing-tee.webp', text: 'A smaller branch without a separate reducer, written run × run × branch, for example 8 × 8 × 4.' },
  { slug: 'butt-weld-reducers-fittings', name: 'Butt Weld Reducers', img: '/images/ButtweldReducerFitting.webp', text: 'Joins two pipe sizes, written large end × small end, with a different schedule on each end where the pipes differ.' },
  { slug: 'concentric-reducer', name: 'Concentric Reducers', img: '/images/concentric-reducers.webp', text: 'A symmetrical cone on one centre line, used on vertical runs and pump discharge.' },
  { slug: 'eccentric-reducer', name: 'Eccentric Reducers', img: '/images/eccentricreducer.webp', text: 'One flat side: flat on top for horizontal pump suction, flat on the bottom to keep a constant bottom of pipe on racks.' },
  { slug: 'oval-caps', name: 'Butt Weld Caps', img: '/images/buttweld-oval-cap.webp', text: 'An elliptical head that closes a pipe end permanently, for header ends, dead legs and test spools.' },
];

const jobRows = [
  { job: 'Turn a line through 90°', fitting: '90° long radius elbow', note: 'Short radius only where a long radius will not fit: it costs more pressure drop.', slug: '90-elbow' },
  { job: 'Move a line sideways around an obstacle', fitting: 'Two 45° elbows', note: 'Lower pressure drop and erosion than two 90° turns; suits slurry and ash lines.', slug: '45-elbow' },
  { job: 'Join parallel runs in a coil', fitting: '180° return elbow', note: 'From NPS 1 up, centre-to-centre is 3 × NPS in long radius and 2 × NPS in short radius. NPS ½ and ¾ long radius returns are 76 mm, the same as NPS 1.', slug: '180-elbow' },
  { job: 'Change direction on a pigged pipeline', fitting: '3D or 5D bend', note: 'Some inspection pigs will not pass a standard 1.5D elbow. Give the bend radius your pig supplier needs, the tangent length and the minimum wall after bending.', slug: 'butt-weld-bends-fittings' },
  { job: 'Branch at full size', fitting: 'Equal (straight) tee', note: 'Same size on run and branch.', slug: 'straight-tee' },
  { job: 'Take a smaller branch off a header', fitting: 'Reducing tee', note: 'Very small branches on large runs are usually a weldolet or other branch outlet instead.', slug: 'reducing-tee' },
  { job: 'Change size on a vertical line or pump discharge', fitting: 'Concentric reducer', note: 'Symmetrical, so it can trap air or liquid if used on a horizontal line.', slug: 'concentric-reducer' },
  { job: 'Change size on horizontal pump suction', fitting: 'Eccentric reducer, flat side on top', note: 'Stops an air pocket forming ahead of the pump.', slug: 'eccentric-reducer' },
  { job: 'Close a line that will not be opened again', fitting: 'Butt weld cap', note: 'If the end must be opened later, use a blind flange instead.', slug: 'oval-caps' },
];

const gradeRows = [
  { service: 'General carbon steel lines', pipe: 'A106 Gr B / A53 Gr B', fitting: 'ASTM A234 WPB', flange: 'A105', url: '/materials/carbon-steel-flanges/' },
  { service: 'Low-temperature (impact-tested) lines', pipe: 'A333 Gr 6', fitting: 'ASTM A420 WPL6', flange: 'A350 LF2', url: '/materials/carbon-steel-flanges/' },
  { service: 'High-temperature 1¼Cr and 2¼Cr lines', pipe: 'A335 P11 / P22', fitting: 'ASTM A234 WP11 / WP22', flange: 'A182 F11 / F22', url: '/materials/alloy-steel-f11-f22-flanges/' },
  { service: 'Main steam and hot reheat', pipe: 'A335 P91', fitting: 'ASTM A234 WP91', flange: 'A182 F91', url: '/materials/alloy-steel-f91-flanges/' },
  { service: 'Stainless 304 / 304L', pipe: 'A312 TP304 / 304L', fitting: 'ASTM A403 WP304 / WP304L', flange: 'A182 F304 / F304L', url: '/materials/stainless-steel-304-flanges/' },
  { service: 'Stainless 316 / 316L', pipe: 'A312 TP316 / 316L', fitting: 'ASTM A403 WP316 / WP316L', flange: 'A182 F316 / F316L', url: '/materials/stainless-steel-316-flanges/' },
  { service: 'Duplex 2205', pipe: 'A790 S31803 / S32205', fitting: 'ASTM A815 (S31803 / S32205)', flange: 'A182 F51 / F60', url: '/materials/duplex-2205-flanges/' },
  { service: 'Super duplex 2507', pipe: 'A790 S32750', fitting: 'ASTM A815 (S32750)', flange: 'A182 F53', url: '/materials/super-duplex-2507-flanges/' },
  { service: 'High-yield pipelines', pipe: 'API 5L X42 to X70', fitting: 'MSS SP-75 WPHY 42 to 70', flange: 'Quoted to your flange specification', url: '/oil-gas-pipe-fittings/' },
];

const specsRows = [
  { label: 'Standards', value: 'ASME B16.9; MSS SP-43 (Sch 5S / 10S stainless); MSS SP-75 (high-yield); DIN 2605; JIS B2311 / B2312 / B2313' },
  { label: 'Sizes', value: 'NPS ½" to 48"; induction bends to ASME B16.49' },
  { label: 'Wall thickness', value: 'Sch 5S, 10S, 20, 40, STD, 80, XS, 160, XXS, or a stated wall; a different schedule on each end on request' },
  { label: 'Construction', value: 'Seamless (hot formed from pipe) or welded (pressed from plate for the larger sizes)' },
  { label: 'Ends', value: 'Bevelled for full-penetration welding to ASME B16.25' },
  { label: 'Certificates', value: 'EN 10204 3.1 per heat; 3.2 with your third-party inspector; PMI and UT on request' },
];

const rfqList = [
  'Fitting type, and for elbows the angle and radius (LR or SR)',
  'Nominal size (NPS or DN); for tees and reducers, every end size',
  'Wall schedule or thickness of each end',
  'Material grade, plus NACE MR0175 / MR0103, impact testing or other supplementary requirements',
  'Seamless or welded, and the standard (ASME B16.9, MSS SP-43 or MSS SP-75)',
  'Quantity per size, and the certificate type (EN 10204 3.1 or 3.2, with the inspection agency)',
  'Delivery destination or port',
];

const faqs = [
  { q: 'What are butt weld fittings?', a: 'Pipe fittings with bevelled ends that are joined to the pipe by a full-penetration butt weld, so the fitting becomes part of the pipe wall. The common types are 45°, 90° and 180° elbows, equal and reducing tees, concentric and eccentric reducers and caps, made to ASME B16.9 in NPS ½" to 48".' },
  { q: 'What is the difference between ASME B16.9 and MSS SP-43 fittings?', a: 'MSS SP-43 covers fittings for Schedule 5S and 10S pipe in low-pressure, corrosion-resistant service, mostly stainless steel. Its centre-to-end dimensions are the same as ASME B16.9, so the piping layout does not change; the difference is the wall thickness and the duty. ASTM A403 Class CR fittings are made to MSS SP-43 without nondestructive examination.' },
  { q: 'Which butt weld fitting goes with A106 Grade B pipe?', a: 'ASTM A234 WPB, with an A105 flange. A333 Grade 6 low-temperature pipe takes A420 WPL6 fittings and A350 LF2 flanges; A335 P11, P22 and P91 pipe takes A234 WP11, WP22 and WP91 fittings with F11, F22 and F91 flanges.' },
  { q: 'What do WP-S, WP-W, WP-WX and WP-WU mean on stainless fittings?', a: 'They are ASTM A403 classes. WP-S is seamless. WP-W contains welds; WP-WX contains welds that have all been radiographed, and WP-WU welds that have all been ultrasonically tested. Write the class on the RFQ when your piping specification names one.' },
  { q: 'Can the two ends of a reducer or tee have different wall thicknesses?', a: 'Yes. State the schedule of each end. Reducers and tees can be made with a different wall on each end, and elbows can be machined or bored to suit mismatched schedules.' },
  { q: 'Do you supply butt weld fittings for pipelines?', a: 'Yes: MSS SP-75 high-yield fittings in WPHY 42 to 70 to match the line pipe grade, and 3D and 5D bends, including hot induction bends to ASME B16.49 for lines that must be pigged.' },
  { q: 'What certificates come with butt weld fittings?', a: 'An EN 10204 3.1 certificate traceable to the heat number marked on each fitting. EN 10204 3.2 is issued with the third-party inspector named on your order, and PMI on stainless and alloy lots and UT are available on request. Export orders also get a certificate of origin, packing list and bill of lading.' },
  { q: 'How quickly do I get a quote?', a: 'Send the line list or MTO. A written, itemised quote comes back within 30 minutes, with a delivery date for each line.' },
];

const ButtWeldFittingsCategory = () => {
  const { openQuotePopup } = useQuotePopup();

  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      <PageSchema schemas={[faqSchema(faqs)]} />

      {/* Breadcrumb Header */}
      <div className="bg-[#0F172A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-400 mb-4">
            <a href="/" aria-label="Home" className="hover:text-[#D71920] transition-colors"><Home size={14} aria-hidden="true" /></a>
            <ChevronRight size={14} />
            <span className="text-slate-400">Products</span>
            <ChevronRight size={14} />
            <span className="text-[#f87171] font-medium" aria-current="page">Butt Weld Fittings</span>
          </nav>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Butt Weld Pipe Fittings: ASME B16.9 Elbows, Tees, Reducers &amp; Caps
          </h1>
          <p className="text-slate-300 mt-3 max-w-3xl">
            Seamless and welded butt welding fittings in NPS ½" to 48", Sch 5S to XXS, made at our ISO 9001:2015 works in Mumbai with an EN 10204 3.1 certificate for every heat.
          </p>
          <HeroQuote />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Intro, image and key specs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 items-start">
          <div>
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white h-[340px] flex items-center justify-center">
              <img
                src="/images/but-weld-fittings.jpeg"
                alt="Butt weld pipe fittings: elbows, tees, reducers and caps to ASME B16.9"
                className="w-full h-full object-contain p-6"
              />
            </div>
            <div className="mt-8 space-y-4 text-slate-700 leading-relaxed">
              <p>
                Butt weld fittings, also called butt welding pipe fittings, are joined to the pipe by a full-penetration weld. The ends of the fitting and the pipe are bevelled, lined up and welded right through, so the fitting becomes part of the pipe wall with no gasket or thread to leak. Welded process piping in refineries, power plants, chemical units and pipelines is built from them, while small-bore lines, typically NPS 2 and below, often use <Link to="/products/socket-weld-fittings/" className="text-[#D71920] font-semibold hover:underline">socket weld fittings</Link> instead.
              </p>
              <p>
                Remax Forge &amp; Fittings makes them to ASME B16.9, with the wall matched to your pipe schedule so the bore stays continuous across the weld. Lightweight stainless fittings for Schedule 5S and 10S pipe are made to MSS SP-43, and high-yield pipeline fittings to MSS SP-75. Every fitting is checked for its centre-to-end or end-to-end dimension, wall thickness and bevel before it is marked with grade, size, schedule and heat number.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-6">
              Butt Weld Fittings at a Glance
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-xs md:text-sm text-left border-collapse">
                <tbody>
                  {specsRows.map((row, idx) => (
                    <tr key={row.label} className={`border-b border-slate-200 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                      <th scope="row" className="px-5 py-4 font-bold text-[#0F172A] align-top border-r border-slate-200 w-1/3">{row.label}</th>
                      <td className="px-5 py-4 text-slate-600 align-top leading-relaxed">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => openQuotePopup('Butt Weld Fittings')}
                className="px-8 py-4 rounded font-bold text-white bg-[#D71920] hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                Request Quote <ArrowRight size={18} />
              </button>
              <a href="#types" className="px-8 py-4 rounded font-bold text-[#0F172A] border border-slate-300 hover:border-[#D71920] hover:text-[#D71920] transition-colors">
                See all 12 fitting types
              </a>
            </div>
          </div>
        </div>

        {/* Fitting types */}
        <section id="types" className="mb-12 scroll-mt-24">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-6">
            Butt Weld Fitting Types
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {fittingTypes.map((t) => (
              <Link
                key={t.slug}
                to={`${BASE}${t.slug}/`}
                className="group bg-white rounded-xl border border-slate-200 p-6 hover:border-[#D71920] hover:shadow-md transition-all flex flex-col"
              >
                {t.img && (
                  <div className="h-28 mb-4 flex items-center justify-center bg-slate-50 rounded-lg overflow-hidden">
                    <img loading="lazy" decoding="async" src={t.img} alt={`${t.name} to ASME B16.9`} className="h-full object-contain p-2" />
                  </div>
                )}
                <h3 className="font-bold text-lg text-[#0F172A] group-hover:text-[#D71920] transition-colors">{t.name}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">{t.text}</p>
                <span className="mt-4 text-xs font-bold text-[#D71920] inline-flex items-center gap-1">
                  Sizes, grades and RFQ details <ChevronRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Sizes */}
        <section id="dimensions" className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm mb-12 scroll-mt-24">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-3">
            Butt Weld Fitting Dimensions (ASME B16.9)
          </h2>
          <p className="text-slate-600 mb-4 max-w-3xl leading-relaxed">
            The sizes are the same for every schedule and grade. In NPS 6, a 90° long radius elbow is 229 mm from centre to end, an equal tee 143 mm, a reducer 140 mm long and a cap 89 mm. Weights, reducing sizes and offsets are on each fitting’s own page.
          </p>
          <ButtWeldChart />
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {[['reducing-tee', 'Reducing tee sizes'], ['butt-weld-reducers-fittings', 'Reducer sizes'], ['eccentric-reducer', 'Eccentric reducer offsets'], ['45-elbow', '45° elbow offsets'], ['oval-caps', 'Cap length by schedule'], ['butt-weld-bends-fittings', '3D and 5D bend sizes']].map(([slug, label]) => (
              <Link key={slug} to={`${BASE}${slug}/`} className="text-[#B3141A] underline underline-offset-2">{label}</Link>
            ))}
            <Link to="/tech-info/dimensions/#pipes" className="text-[#B3141A] underline underline-offset-2">Pipe sizes and schedules</Link>
          </div>
        </section>

        {/* Which fitting for which job */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-3">
            Which Butt Weld Fitting for Which Job
          </h2>
          <p className="text-slate-600 mb-6">The piping specification always governs; this is how the usual choices are made.</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-xs md:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A] text-white">
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">You need to</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Fitting</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Why</th>
                </tr>
              </thead>
              <tbody>
                {jobRows.map((r, i) => (
                  <tr key={r.job} className={`border-b border-slate-200 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                    <td className="px-5 py-4 text-slate-700 align-top">{r.job}</td>
                    <td className="px-5 py-4 align-top font-semibold"><Link to={`${BASE}${r.slug}/`} className="text-[#D71920] hover:underline">{r.fitting}</Link></td>
                    <td className="px-5 py-4 text-slate-600 align-top leading-relaxed">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Grades: pipe, fitting and flange */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-3">
            Butt Weld Fitting Grades: Matched to the Pipe and Flange
          </h2>
          <p className="text-slate-600 mb-6">
            Lines are bought as a package, so the pipe, fittings and flanges share one grade family. Send the full line list on one enquiry and every item is quoted in the matching grade.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-xs md:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A] text-white">
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Service</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Pipe</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Butt weld fitting</th>
                  <th className="px-5 py-4 font-bold uppercase tracking-wider">Matching flange</th>
                </tr>
              </thead>
              <tbody>
                {gradeRows.map((r, i) => (
                  <tr key={r.service} className={`border-b border-slate-200 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                    <td className="px-5 py-4 font-bold text-[#0F172A] align-top">{r.service}</td>
                    <td className="px-5 py-4 text-slate-600 align-top">{r.pipe}</td>
                    <td className="px-5 py-4 text-slate-700 align-top font-semibold">{r.fitting}</td>
                    <td className="px-5 py-4 align-top"><Link to={r.url} className="text-[#D71920] hover:underline">{r.flange}</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 text-sm mt-4">
            Nickel alloy fittings are also made to order. Refinery and sour service lines add hardness limits to NACE MR0103 or MR0175: see <Link to="/oil-gas-pipe-fittings/" className="text-[#D71920] font-semibold hover:underline">oil &amp; gas and refinery pipe fittings</Link>.
          </p>
        </section>

        {/* Seamless or welded; ends and inspection */}
        <section className="grid lg:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-4">Seamless or Welded Butt Weld Fittings</h2>
            <div className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
              <p>Seamless fittings are hot formed from seamless pipe, and tees are hot extruded from it. The larger diameters are pressed from plate and welded.</p>
              <p>Stainless fittings to ASTM A403 carry a class that says how they were made and examined. WP-S is seamless. WP-W contains welds; WP-WX has every weld radiographed and WP-WU every weld ultrasonically tested. If your piping specification names a class, put it on the RFQ.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-4">Ends, Schedules and Inspection</h2>
            <div className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
              <p>Ends are bevelled to ASME B16.25: a 37.5° bevel with a 1.6 mm root face for most walls, and a separate bevel detail for walls over 22 mm. The wall at the bevel matches the pipe, and where the connected pipes differ, each end can carry its own schedule.</p>
              <p>Each lot ships with an EN 10204 3.1 certificate traceable to the heat number on every fitting. Your inspector can witness dimensional checks, PMI on stainless and alloy grades, and UT, and an EN 10204 3.2 certificate is issued when the order names the agency.</p>
            </div>
          </div>
        </section>

        {/* RFQ checklist */}
        <section className="grid lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-2 flex items-center gap-2"><ClipboardList className="text-[#D71920]" /> What to Put on a Butt Weld Fittings RFQ</h2>
            <p className="text-slate-600 mb-5">A complete line gets a written, itemised quote within 30 minutes.</p>
            <ol className="list-decimal pl-5 space-y-2 text-slate-700">
              {rfqList.map((r) => <li key={r}>{r}</li>)}
            </ol>
          </div>
          <div className="bg-slate-900 text-white rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold mb-3">Buying for export?</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Export orders ship with a commercial invoice, packing list, certificate of origin, mill test certificates and bill of lading. See <Link to="/buttweld-fittings-exporter-india/" className="text-white underline">butt weld fittings export from India</Link>.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                <li><Link to="/blogs/butt-weld-fittings-guide/" className="text-slate-200 hover:text-white inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-[#D71920]" /> Butt weld fittings guide</Link></li>
                <li><Link to="/blogs/forged-vs-wrought-fittings/" className="text-slate-200 hover:text-white inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-[#D71920]" /> Forged vs wrought fittings: which one to order</Link></li>
                <li><Link to="/products/flanges/weld-neck-flange/" className="text-slate-200 hover:text-white inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-[#D71920]" /> Weld neck flanges for the same lines</Link></li>
                <li><Link to="/products/flanges/" className="text-slate-200 hover:text-white inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-[#D71920]" /> All flange types</Link></li>
              </ul>
            </div>
            <button
              onClick={() => openQuotePopup('Butt Weld Fittings')}
              className="mt-6 px-6 py-3 rounded font-bold text-white bg-[#D71920] hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              Send Your Line List <ArrowRight size={18} />
            </button>
          </div>
        </section>

        <WhyChooseRemax />

        <HowToOrder item="fitting" />

        {/* FAQs */}
        <section id="faq" className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 shadow-sm mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-8">
            Butt Weld Fittings FAQs
          </h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold text-slate-900 mb-1">{f.q}</h3>
                <p className="text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ButtWeldFittingsCategory;
