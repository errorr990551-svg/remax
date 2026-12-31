import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, Clock, User, ArrowLeft } from 'lucide-react';
import MetaTags from '../../components/common/MetaTags.jsx';
import HeroQuote from '../../components/common/HeroQuote.jsx';
import { A, QuoteButton, Tbl } from '../../components/common/BuyerGuide.jsx';
import { BW } from '../../data/buttWeldSizes.js';

const BASE = '/products/buttweld-fittings/';

const ButtWeldFittingsGuide = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-20 font-sans">
      <MetaTags 
        title="Butt Weld Fittings Guide: Types, Sizes, Grades | Remax"
        description="Butt weld elbows, tees, reducers and caps explained: ASME B16.9 sizes, A234 WPB or A403 grades, schedules and bevels. Then send your list for a quote."
        keywords="Butt-Weld Fittings Specifications, ASTM A234 WPB fittings, Post-Weld Heat Treatment (PWHT), ASME B31.3 welding standards, NDE for pipe fittings, Remax quality verification"
      />
      
      {/* Breadcrumb Header */}
      <div className="bg-[#0F172A] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
            <Link to="/" aria-label="Home" className="hover:text-[#D71920] transition-colors"><Home size={14} aria-hidden="true" /></Link>
            <ChevronRight size={14} />
            <Link to="/blogs/" className="hover:text-[#D71920] transition-colors">Blogs</Link>
            <ChevronRight size={14} />
            <span className="text-[#f87171] font-medium truncate">Butt-Weld Fittings Guide</span>
          </div>
          <div className="inline-block bg-[#D71920] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Piping Engineering Reference
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6">
            Butt Weld Fittings Guide: Types, ASME B16.9 Sizes, Grades and Welding
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
            <span className="flex items-center gap-2"><User size={16} className="text-[#D71920]" /> Remax Forge & Fittings</span>
            <span className="flex items-center gap-2"><Clock size={16} className="text-[#D71920]" /> Engineering Reference</span>
          </div>
          <HeroQuote className="mt-6 hidden lg:flex" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-12">
          
          {/* Image 1: Industrial butt-weld piping system */}
          <div className="mb-10 rounded-xl overflow-hidden shadow-md max-w-2xl mx-auto">
            <img 
              src="/images/b5-1.jpeg" 
              alt="industrial butt-weld piping system with steel elbows valves and high-pressure pipe connections" 
              width="1024"
              height="1024"
              fetchPriority="high"
              className="w-full h-auto"
            />
          </div>

          <div className="prose prose-slate max-w-none text-slate-600">
            
            <div className="mb-10 rounded-xl border-l-4 border-[#D71920] bg-slate-50 p-5 sm:p-6">
              <p className="text-lg font-bold text-[#0F172A] mb-2">Buying butt weld fittings?</p>
              <p className="text-slate-700 leading-relaxed mb-4">
                Butt weld fittings are elbows, tees, reducers and caps that are welded straight onto the pipe. They are made to ASME B16.9 and ordered by size, schedule and grade. Our <A to={BASE}>butt weld pipe fittings</A> page has all 12 types with dimensions, matching pipe and flange grades and a list of what to put on the order.
              </p>
              <QuoteButton product="Butt Weld Fittings" message="Butt weld fittings to ASME B16.9: type __, NPS __, schedule __, grade __, seamless / welded, qty __" label="Get a quote for butt weld fittings" />
            </div>

            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 italic">Why the Joint Matters</h2>
            <p className="leading-relaxed mb-4">
              In any piping system, every joint is a potential point of failure. The choice of how to make pipe-to-fitting connections — through welding, threading, or mechanical coupling — has profound implications for the system's integrity, maintainability, and cost of ownership.
            </p>
            <p className="leading-relaxed mb-4">
              Butt-weld fittings, joined to the pipe by full-penetration groove welds, are the usual choice for permanent piping that carries pressure. When properly welded and inspected, a butt-welded joint is at least as strong as the adjacent pipe, with no reduction in bore area and no crevice or mechanical stress concentration at the connection.
            </p>
            <p className="leading-relaxed mb-10">
              This guide covers the engineering fundamentals, dimensional standards, material options, welding considerations, and quality requirements for butt-weld fittings across the full spectrum of industrial applications.
            </p>

            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">Why Pipe Is Butt Welded</h2>
            <p className="leading-relaxed mb-6">
              Most process piping in plants is butt welded. These are the reasons.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Full Bore Continuity</h3>
            <p className="leading-relaxed mb-4">
              Butt-weld elbows, tees, and reducers maintain the full internal bore of the connected pipe (or transition smoothly between bores in the case of reducers). There are no internal ledges, steps, pockets, or constrictions that could:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-[#D71920]">
              <li>Trap solid particles, scale, or wax deposits</li>
              <li>Create turbulence that accelerates erosion</li>
              <li>Reduce flow capacity below design intent</li>
              <li>Prevent pigging (mechanical cleaning tools passing through the line)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Radiographic Inspection Capability</h3>
            <p className="leading-relaxed mb-4">
              Full-penetration butt welds can be examined by radiography (X-ray or gamma ray), providing a permanent photographic record of the weld's internal integrity. This capability is mandatory in many piping codes for high-consequence services. A seamless butt-weld elbow joined to pipe with a complete penetration weld, radiographically examined, can be proved sound along its whole length, which a threaded or socket weld joint cannot.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">No Leak Path at the Joint</h3>
            <p className="leading-relaxed mb-4">
              A properly made full-penetration butt weld, with the root fully fused, eliminates the inherent leak paths associated with threaded joints (thread form imperfections, thread engagement gaps) and socket welds (the gap between pipe OD and socket ID). For services where even a pinhole leak represents a safety, environmental, or product loss concern, most piping specifications ask for butt welds.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Fatigue Performance</h3>
            <p className="leading-relaxed mb-4">
              The smooth transition from pipe to butt-weld fitting (particularly with weld neck flanges, which incorporate a tapered hub) distributes stress away from the weld toe. Properly designed and executed butt-weld connections show superior fatigue performance compared to socket welds and particularly compared to threaded connections in cyclic service.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-10">No Wall Thinning at the Joint</h3>
            <p className="leading-relaxed">
              Threaded connections require the pipe end to be threaded, which removes wall material. In thinner-wall pipe, this can reduce the remaining wall at the root of the thread below the minimum required by code. Butt-weld joints add no additional stress concentration from wall thinning.
            </p>

            {/* Image 2: Butt-weld fittings types chart */}
            <div className="mb-10 rounded-xl overflow-hidden shadow-sm">
              <img loading="lazy" decoding="async" 
                src="/images/b5-2.jpeg" 
                alt="types of stainless steel butt-weld fittings including elbows tees reducers caps and stub ends" 
                className="w-full h-auto"
              />
            </div>

            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">Types of Butt Weld Fittings</h2>
            
            <h3 className="text-xl font-bold text-[#D71920] mb-3">Elbows</h3>
            <p className="leading-relaxed mb-4">
              <A to={`${BASE}butt-weld-elbow-fittings/`}>Butt weld elbows</A> change the direction of the line. They are characterized by their bend radius (expressed as a multiple of the pipe nominal diameter), deflection angle, and end dimensions.
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-[#D71920]">
              <li><strong>Long Radius (LR) Elbow:</strong> The standard elbow for most applications. The centerline radius equals 1.5× the pipe nominal diameter (e.g., a 6-inch LR elbow has a 9-inch centerline radius). Long radius elbows minimize pressure drop and erosion by providing a gradual direction change. They are the default specification in virtually all process piping.</li>
              <li><strong>Short Radius (SR) Elbow:</strong> Centerline radius equals 1× the pipe nominal diameter. Short radius elbows fit in tighter spaces but create higher pressure drop and are more susceptible to erosion on the outer wall of the bend at high velocities or with particulate-laden fluids. They are specified only when space constraints make LR elbows impractical.</li>
              <li><strong>Standard angles:</strong> <A to={`${BASE}90-elbow/`}>90° elbows</A> and <A to={`${BASE}45-elbow/`}>45° elbows</A> cover most lines. <A to={`${BASE}180-elbow/`}>180° returns</A> are also in ASME B16.9. Other angles, such as 30° and 60°, are cut or made to order.</li>
            </ul>

            <h3 className="text-xl font-bold text-[#D71920] mb-3">Tees</h3>
            <p className="leading-relaxed mb-4">
              <A to={`${BASE}butt-weld-tee-fittings/`}>Butt weld tees</A> make a branch at 90° to the run pipe. They are characterized as "equal tees" (all three openings of the same nominal diameter) or "reducing tees" (branch smaller than the run diameter).
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-[#D71920]">
              <li><strong>Equal tee:</strong> All three ends are the same size. See <A to={`${BASE}straight-tee/`}>equal tee sizes</A>.</li>
              <li><strong>Reducing tee:</strong> The branch outlet is a smaller nominal size than the run. Rather than stocking every combination, many suppliers offer equal tees and install reducing pipe-to-pipe reducers in the branch, though this adds a weld. A one-piece <A to={`${BASE}reducing-tee/`}>reducing tee</A> avoids that extra weld.</li>
            </ul>

            <h3 className="text-xl font-bold text-[#D71920] mb-3">Reducers</h3>
            <p className="leading-relaxed mb-4">
              <A to={`${BASE}butt-weld-reducers-fittings/`}>Butt weld reducers</A> join two pipe sizes. There are two shapes:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-[#D71920]">
              <li><strong>Concentric reducers:</strong> The centerlines of both ends are coaxial. Used mostly in vertical lines, and wherever the centreline has to stay the same. See <A to={`${BASE}concentric-reducer/`}>concentric reducer sizes</A>.</li>
              <li><strong>Eccentric reducers:</strong> One side is flat, and the other tapers. Used where the pipe bottom (or top) must remain level — critical in pump suction piping to prevent air pockets (flat side up) or liquid pockets (flat side down). See <A to={`${BASE}eccentric-reducer/`}>eccentric reducer sizes and offsets</A>.</li>
            </ul>

            <h3 className="text-xl font-bold text-[#D71920] mb-3">Caps</h3>
            <p className="leading-relaxed mb-6">
              <A to={`${BASE}oval-caps/`}>Butt weld caps</A> close the end of a pipe for good. They are used on header ends, unused branches and test spools. If the end has to be opened later, use a <A to="/products/flanges/blind-flange/">blind flange</A>.
            </p>

            <h3 className="text-xl font-bold text-[#D71920] mb-3">Stub Ends (Lap Joint Stub Ends)</h3>
            <p className="leading-relaxed mb-6">
              Stub ends are used with <A to="/products/flanges/lap-joint-flange/">lap joint flanges</A>. The stub end is butt-welded to the pipe, and the lap joint flange backing ring (loose) slides over the pipe before welding. The stub end face provides the sealing surface against the gasket. This arrangement is advantageous when the flange must rotate for bolt-hole alignment, the flange material is different from (and potentially less expensive than) the piping material, or the joint requires frequent dismantling.
            </p>

            <h3 className="text-xl font-bold text-[#D71920] mb-10">Returns (180° Elbows)</h3>
            <p className="leading-relaxed">
              Returns join two parallel pipes in heat exchangers, heater coils and expansion loops. For a larger radius, 3D or 5D, order a <A to={`${BASE}butt-weld-bends-fittings/`}>pipe bend</A> instead.
            </p>

            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">Standards and Material Grades</h2>
            
            <h3 className="text-xl font-bold text-[#0F172A] mb-3">ASME B16.9 — Factory-Made Wrought Butt-Welding Fittings</h3>
            <p className="leading-relaxed mb-6">
              ASME B16.9 is the primary dimensional standard for butt-weld fittings in North American and international process piping. It covers NPS 1/2 through NPS 48 (DN 15 through DN 1200), all standard fitting types (elbows, tees, reducers, caps, stub ends, returns), dimensional requirements including end-to-end dimensions, bevel angles, and tolerances. Pressure ratings are referenced to pipe ratings under applicable design code. Small-bore lines usually use socket weld or threaded fittings instead: see <Link to="/blogs/forged-vs-wrought-fittings/" className="text-[#D71920] font-semibold underline underline-offset-2">forged vs wrought fittings</Link>.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Other Standards</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-[#D71920]">
              <li><strong>ASME B16.28:</strong> The old standard for short radius elbows and returns. It has been withdrawn, and these fittings are now in ASME B16.9.</li>
              <li><strong>MSS SP-43:</strong> Wrought Stainless Steel Butt-Welding Fittings for lightweight schedule 5S and 10S walls.</li>
              <li><strong>EN 10253:</strong> For steel butt-welding pipe fittings in metric dimensions (European Standard).</li>
            </ul>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Material Specifications for Butt-Weld Fittings</h3>
            <div className="overflow-x-auto mb-10">
              <table className="min-w-full bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 text-left text-sm font-bold text-[#0F172A]">Material</th>
                    <th className="py-3 px-4 text-left text-sm font-bold text-[#0F172A]">Specification</th>
                    <th className="py-3 px-4 text-left text-sm font-bold text-[#0F172A]">Common Grades</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-medium">Carbon and alloy steel</td><td className="py-3 px-4">ASTM A234</td><td className="py-3 px-4">WPB (standard), WPC, WP1, WP11, WP22, WP91</td></tr>
                  <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-medium">Stainless steel</td><td className="py-3 px-4">ASTM A403</td><td className="py-3 px-4">WP304/304L, WP316/316L, WP321, WP347</td></tr>
                  <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-medium">Low-temp CS</td><td className="py-3 px-4">ASTM A420</td><td className="py-3 px-4">WPL6 (to -50°F), WPL3 (to -150°F)</td></tr>
                  <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-medium">High-yield (Pipeline)</td><td className="py-3 px-4">ASTM A860</td><td className="py-3 px-4">WPHY 42, 52, 60, 65, 70</td></tr>
                  <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-medium">Duplex stainless</td><td className="py-3 px-4">ASTM A815</td><td className="py-3 px-4">WPS31803, WPS32750</td></tr>
                  <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-medium">Nickel alloys</td><td className="py-3 px-4">ASTM B366</td><td className="py-3 px-4">UNS N06625, N10276, N04400</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Seamless vs. Welded Fittings</h3>
            <p className="leading-relaxed mb-10">
              B16.9 fittings can be manufactured from seamless or welded product. The letter after the grade shows which: S for seamless (for example WP316L-S) and W for welded (for example WPB-W), which has a weld seam along its length. Many high-pressure and oil and gas specifications ask for seamless, so state it on the order.
            </p>

            {/* Image 3: Hot induction bending machine */}
            <div className="mb-10 rounded-xl overflow-hidden shadow-sm">
              <img loading="lazy" decoding="async" 
                src="/images/b5-3.jpeg" 
                alt="Elbow being formed by pushing heated pipe over a mandrel" 
                className="w-full h-auto"
              />
            </div>

            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">How Butt Weld Fittings Are Made</h2>
            
            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Hot Forming Over a Mandrel (for Elbows)</h3>
            <p className="leading-relaxed mb-6">
              A common method for seamless butt weld elbows. A cut length of pipe is heated, often by an induction coil, and pushed over a shaped mandrel that bends and expands it at the same time. This keeps the wall close to even around the bend. Heat treatment follows where the grade needs it.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Other Processes</h3>
            <ul className="list-disc pl-6 mb-6 space-y-4 marker:text-[#D71920]">
              <li><strong>Hot Press Forming:</strong> For larger-diameter elbows (typically 8" and above), segments of pipe or plate are pressed into elbow halves and welded.</li>
              <li><strong>Extrusion (for Tees):</strong> Forged or seamless pipe stubs are heated and extruded through a die that forms the branch outlet.</li>
              <li><strong>Forged Butt-Weld Fittings:</strong> For small sizes (typically 2" and below), fittings can be manufactured by forging, offering metallurgical advantages like refined grain structure.</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2 mt-12">Welding Butt Weld Fittings</h2>
            
            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Bevel Preparation & Alignment</h3>
            <p className="leading-relaxed mb-4">
              Butt-weld fittings are supplied with beveled ends conforming to ASME B16.25. Proper fit-up before welding is critical. Misalignment (high-low) at the joint creates stress concentrations and weld defects. Internal alignment clamps or external fit-up devices should be used on critical welds.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Preheat and Post-Weld Heat Treatment (PWHT)</h3>
            <p className="leading-relaxed mb-4">
              Preheat is normally needed on alloy steel, and on thicker or higher-carbon carbon steel, to prevent hydrogen cracking. PWHT is required for carbon and alloy steel above certain wall thicknesses or for specific alloy grades to relieve residual stresses and soften the HAZ.
            </p>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Weld Examination & Non-Destructive Testing (ASME B31.3)</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-[#D71920]">
              <li><strong>Normal fluid service:</strong> 5% random radiography (RT) or ultrasonic testing (UT)</li>
              <li><strong>Category D fluid service:</strong> visual examination (VT)</li>
              <li><strong>Severe cyclic service:</strong> 100% radiography / volumetric examination</li>
              <li><strong>High-pressure service:</strong> 100% RT/UT plus surface examination (MT/PT)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Visual Inspection Standards for Butt-Welded Joint Penetration</h3>
            <p className="leading-relaxed mb-4">
              ASME B31.3 Table 341.3.2 gives the acceptance limits for process piping. These are the points an inspector looks at. The exact limits depend on the fluid service, the code edition and your project specification:
            </p>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-6">
              <h4 className="font-bold text-[#0F172A] text-sm mb-3 uppercase tracking-wide">Key Acceptance Criteria for Joint Penetration & Fusion:</h4>
              <ul className="list-disc pl-5 text-sm space-y-2 text-slate-700">
                <li><strong>Complete Joint Penetration:</strong> Full penetration of the root pass with an even root bead. The height of the bead is limited by the wall thickness. Severe cyclic service allows no lack of penetration, and many project specifications apply that to every weld.</li>
                <li><strong>Zero Lack of Fusion (LOF):</strong> Complete coalescence between weld metal and base metal fitting/pipe bevels throughout all passes.</li>
                <li><strong>Root Concavity (Suck-back):</strong> Total joint thickness including root concavity must not fall below the nominal pipe wall thickness (t).</li>
                <li><strong>Undercut Limits:</strong> Undercutting adjacent to the weld cap must not exceed 1.0 mm or 1/4 nominal wall thickness (whichever is smaller).</li>
                <li><strong>Internal Hi-Lo Misalignment:</strong> The offset between the fitting bevel and the pipe bore is commonly limited to 1.6 mm (1/16").</li>
              </ul>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">ASME B16.9 Fitting Sizes</h3>
            <div className="mb-10 text-slate-700">
              <p className="mb-3">The size of a fitting depends on the pipe size, not on the schedule or the grade. These are common sizes in mm:</p>
              <Tbl
                label="Common ASME B16.9 butt weld fitting sizes in mm"
                head={['Size', '90° long radius', '45° long radius', 'Equal tee', 'Reducer', 'Cap']}
                rows={['2', '3', '4', '6', '8', '10', '12', '16', '24'].map((n) => { const [lr, , b, c, h, e] = BW[n]; return [`NPS ${n}`, lr, b, c, h, e]; })}
                note="Elbows and tees: centre to end. Reducer (by large end) and cap: full length."
              />
              <p className="mt-3">All 20 sizes from NPS 1/2 to 24 are in the <A to={`${BASE}#dimensions`}>butt weld fitting dimension chart</A>.</p>
            </div>
            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Schedules and Bevels by Size</h3>
            <p className="leading-relaxed mb-4">
              Butt-weld pipe fittings are dimensioned to ASME B16.9 (NPS ½" to 48") and manufactured to match pipe wall thicknesses across ASME B36.10M (carbon/alloy) and ASME B36.19M (stainless steel):
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-xs text-left border-collapse border border-slate-300">
                <thead className="bg-[#0F172A] text-white">
                  <tr>
                    <th className="p-2.5 border">Fitting Size (NPS)</th>
                    <th className="p-2.5 border">Common Schedules</th>
                    <th className="p-2.5 border">Standard Bevel Specs</th>
                    <th className="p-2.5 border">Primary Applicable Standards</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="bg-white"><td className="p-2 border font-semibold">½" to 1½" (Small Bore)</td><td className="p-2 border">Sch 40, 80, 160, XXS</td><td className="p-2 border">Plain bevel (37.5° ± 2.5°)</td><td className="p-2 border">ASME B16.9 / ASTM A234 WPB / A403 WP316L</td></tr>
                  <tr className="bg-slate-50"><td className="p-2 border font-semibold">2" to 12" (Standard Process)</td><td className="p-2 border">Sch 10, 20, STD, 40, XS, 80, 160</td><td className="p-2 border">37.5° bevel per ASME B16.25</td><td className="p-2 border">ASME B16.9 / ASTM A234 / A420 WPL6</td></tr>
                  <tr className="bg-white"><td className="p-2 border font-semibold">14" to 24" (Large Bore)</td><td className="p-2 border">STD, XS, Sch 40 to 120</td><td className="p-2 border">Compound bevel (t &gt; 22mm)</td><td className="p-2 border">MSS SP-75 / ASME B16.9</td></tr>
                  <tr className="bg-slate-50"><td className="p-2 border font-semibold">26" to 48" (Pipelines & Headers)</td><td className="p-2 border">Custom specified wall (t)</td><td className="p-2 border">Compound J/V-bevel per welding WPS</td><td className="p-2 border">MSS SP-75 / ASME B16.9</td></tr>
                </tbody>
              </table>
            </div>

            {/* Image 4: Butt-weld pipe inspection / NDT testing */}
            <div className="mb-10 rounded-xl overflow-hidden shadow-sm">
              <img loading="lazy" decoding="async" 
                src="/images/b5-4.jpeg" 
                alt="non-destructive testing and inspection of butt-weld pipe joint in industrial piping system" 
                className="w-full h-auto"
              />
            </div>

            <h2 className="text-2xl font-bold text-[#0F172A] mb-4 border-b pb-2">Ordering, Marking, and Quality Verification</h2>
            
            <h3 className="text-xl font-bold text-[#0F172A] mb-3">How to Specify Butt-Weld Fittings</h3>
            <p className="leading-relaxed mb-4">A complete fitting specification includes:</p>
            <ul className="list-disc pl-6 mb-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 marker:text-[#D71920]">
              <li>Type and angle (LR Elbow 90°)</li>
              <li>Nominal pipe size (6 inch)</li>
              <li>Schedule/wall thickness (Sch 40)</li>
              <li>Material spec (ASTM A234 WPB)</li>
              <li>Dimensional standard (ASME B16.9)</li>
              <li>Special requirements (PMI, NDE)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#0F172A] mb-3">Inspection Before Installation</h3>
            <p className="leading-relaxed mb-8">
              Before accepting fittings, verify markings (Manufacturer, Grade, Size, Sch, Heat No), ensure MTCs are available and match, and check that bevels are clean and free from damage. For alloy fittings, PMI verification is essential.
            </p>

            {/* Section: Conclusion */}
            <div className="bg-[#0F172A] text-white p-8 md:p-10 rounded-2xl relative overflow-hidden shadow-xl mt-12">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D71920] opacity-20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              
              <h2 className="text-2xl font-bold text-white mb-4 relative z-10">Before You Order</h2>
              <p className="text-slate-300 leading-relaxed mb-4 relative z-10">
                A butt-welded piping system, built with quality fittings and proper welds, is designed for a service life of 20, 30, or 40 years with minimal maintenance. A wrong grade or schedule costs far more after the line is welded than before, so check the certificate and the marking on arrival.
              </p>
              <p className="text-slate-300 leading-relaxed mb-8 relative z-10">
                Remax Forge & Fittings makes <Link to="/products/buttweld-fittings/" className="text-white underline underline-offset-2">butt weld fittings</Link> in carbon, alloy, stainless, duplex and nickel alloy grades to ASME B16.9. For export orders, see our <Link to="/buttweld-fittings-exporter-india/" className="text-white underline hover:text-[#fbe8e9]">butt weld fittings exporter page</Link>.
              </p>
              
              <Link 
                to="/contact/" 
                className="inline-flex items-center gap-2 bg-[#D71920] text-white font-bold px-6 py-3 rounded-lg hover:bg-white hover:text-[#D71920] transition-colors relative z-10 shadow-lg"
              >
                Request Product Data <ChevronRight size={18} />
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

export default ButtWeldFittingsGuide;
