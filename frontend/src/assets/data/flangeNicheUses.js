// Niche application blocks for the core flange product pages, rendered by
// components/products/flanges/FlangeNicheUses.jsx. Each use names the job, why that flange
// type is chosen for it, and what the buyer must put on the RFQ. `prefill` is the spec
// template dropped into the quote form; `sources` are kept for checking and not rendered.
// Facts checked 2026-12-15. Rules: no prices, stock, lead times, vendor approvals or
// contact details (CLAUDE.md, content-plan/FACTS.md); capabilities are phrased as RFQ items.

export const flangeNicheUses = {
  'spectacle-blind-flange': {
    productName: 'Spectacle Blind Flange',
    h2: 'Niche Isolation Jobs for Spectacle Blinds',
    intro: 'Turnarounds and vessel entry are covered above. The six jobs below each add a requirement that a standard figure-8 blind may not meet, so check them before you send the blind list.',
    uses: [
      {
        title: 'Steam-out, nitrogen and flushing hook-ups',
        text: 'Utility hook-ups (steam-out, nitrogen purge, plant air, flushing oil) are piped straight onto vessels and process lines, and process fluid flowing back into the utility header through them is a recognised failure in process safety reviews. A spectacle blind beside the block and check valves gives a visible, positive break while the utility is not in use. It is swung to open only for the purge or steam-out.',
        rfq: 'Mostly small bore (NPS ¾ to 2). Rate the blind for the higher of the two piping classes it sits between, and pick a material that suits both fluids; the process side usually governs.',
        prefill: 'Spectacle blind for utility hook-up (steam-out / nitrogen): NPS __, Class __, RF, material __, qty __',
      },
      {
        title: 'Tie-ins to a running plant',
        text: 'Brownfield piping is tied into units that keep running. A spectacle blind in the tie-in flange lets the new section be flushed, pressure tested and dried while the live side stays isolated, then swung to open at commissioning without cutting or re-welding. The same blind keeps pumps, compressors, relief valves and instruments out of a test that would over-pressure them.',
        rfq: 'Send the test pressure and test medium with the design conditions, so the blind thickness is checked for the test as well as for operation. In congested racks, leave room for a flange spreader to open the joint.',
        prefill: 'Spectacle blind for tie-in / test boundary: NPS __, Class __, facing __, test pressure __, material __, qty __',
      },
      {
        title: 'Fired-heater fuel and pilot gas',
        text: 'A heater firebox is a confined space. Before entry, the fuel, pilot gas and steam lines to the burners are blinded, disconnected or double-blocked and bled; California Title 8 §3312 sets this out for fired apparatus. A spectacle blind on each fuel and pilot header turns that step into a swing instead of a spool removal, and the tie bar shows the permit issuer the position from outside the heater.',
        rfq: 'Fuel gas headers are usually carbon steel, Class 150 or 300, raised face. If the fuel gas contains H2S, add NACE MR0175 / ISO 15156 to the order so hardness is controlled.',
        links: [['/products/flanges/sour-service-nace-flange/', 'Sour service (NACE) flanges']],
        prefill: 'Spectacle blind for fired heater fuel / pilot gas: NPS __, Class __, RF, A105 or A516 Gr.70, NACE yes/no, qty __',
      },
      {
        title: 'Product segregation at terminal manifolds',
        text: 'Terminals and blending plants route several products through shared manifolds. Where two products must never mix, such as aviation fuel and other grades or a base oil and its additive pack, a closed valve is not a positive break. Aviation fuel supply chains work to the segregation and positive-segregation requirements of EI/JIG 1530, and a spectacle blind at the interconnection is one way to make that break physical and easy to audit.',
        rfq: 'Terminal manifolds are often Class 150 and large bore. Above about NPS 12 to 16 a paddle blank and spacer set is lighter to handle than a one-piece figure-8, so say which you need.',
        prefill: 'Spectacle blind / paddle set for manifold segregation: NPS __, Class 150, RF, material __, qty __',
      },
      {
        title: 'Cryogenic and low-temperature lines',
        text: 'In cold service a blind is only as safe as its impact toughness. The figure-8 must come from a grade qualified at the minimum design metal temperature: ASTM A350 LF2 Class 1 forgings are impact tested at −46 °C and LF3 at −101 °C, while LNG at about −162 °C moves to austenitic stainless such as F304L or F316L. A plate-cut blind needs plate impact tested to the same temperature.',
        rfq: 'Give the minimum design metal temperature and the impact test temperature and energy from your line class. Refrigerated ammonia (about −33 °C) is within LF2 Class 1; colder ethylene and LNG lines need stainless or nickel steel.',
        links: [['/products/flanges/high-temperature-cryogenic-flange/', 'High-temperature and cryogenic flanges'], ['/blogs/a105-vs-a350-lf2/', 'A105 vs A350 LF2']],
        prefill: 'Spectacle blind for low-temperature service: NPS __, Class __, MDMT __ °C, material A350 LF2 / LF3 / F316L, impact test __, qty __',
      },
      {
        title: 'HF alkylation units',
        text: 'Hydrofluoric acid units open their isolation points often, and every break is treated as hazardous. Carbon steel for HF service is commonly bought with a cap on residual copper, nickel and chromium, because steels with higher residuals corrode faster, and Monel 400 is used where the acid is hotter or wetter. API RP 751 is the industry reference for these units.',
        rfq: 'Send the unit\'s material requisition: residual-element limit, hardness limit, heat treatment and PMI. An HF blind is made to the line\'s own material specification, not from general plate.',
        links: [['/materials/monel-400-flanges/', 'Monel 400 flanges']],
        prefill: 'Spectacle blind for HF alkylation service: NPS __, Class __, material __ (Cu+Ni+Cr max __%), hardness __, qty __',
      },
    ],
    sources: [
      'https://aiche.org/academy/conferences/aiche-spring-meeting-and-global-congress-on-process-safety/2022/proceeding/paper/142c-importance-backflow-prevention-hazardous-chemicals-process-vessels-utility-pipelines',
      'https://dir.ca.gov/title8/3312.html',
      'https://www.jig.org/standards-publications/ei-jig-1530-standard/',
      'https://www.wermac.org/flanges/astm_a350.html',
      'https://www.thermofisher.com/blog/metals/?p=12619',
      'https://www.ogj.com/home/article/17216594/survey-reveals-nature-of-corrosion-in-hf-alky-units',
    ],
  },

  'blind-flange': {
    productName: 'Blind Flange',
    h2: 'Special-Purpose Blind Flanges: Vented, Test, Lined and Manway Covers',
    intro: 'Most blind flanges simply close a pipe end. These four variants each do one specific job, and each needs something on the drawing that a plain blind does not have.',
    uses: [
      {
        title: 'Vented blind flange (vent or drain tapping)',
        text: 'A blind drilled and tapped through the centre, or at the low point for a drain, carries a vent valve, a drain valve or a pressure gauge. It is used to bleed trapped pressure before the blind is unbolted, to prove the line behind it is empty, and as the fill and vent point on a hydrotest end.',
        rfq: 'Give the tapping size and thread (NPT or BSPT), or ask for a socket weld boss, and mark the position on a sketch. A hole is an opening in a pressure-retaining plate, so the designer confirms the thickness still works with it; a large tapping can call for a thicker blind or a boss.',
        prefill: 'Vented blind flange: NPS __, Class __, facing __, tapping __ (NPT/BSPT) at centre/low point, material __, qty __',
      },
      {
        title: 'Hydrotest blinds and test ends',
        text: 'Temporary blinds close the ends of a test section and come off once the test is accepted. Because they move from job to job, each one is numbered and logged on the blind register so that none is left in the line at start-up. Each must be good for the test pressure, which is higher than the design pressure of the line.',
        rfq: 'Give the test pressure and test medium. A vent or fill tapping (above) saves a separate connection on the test spool. State any extra marking your blind register needs.',
        prefill: 'Hydrotest blind flanges: NPS __, Class __, test pressure __, tapping __, qty __',
      },
      {
        title: 'Lined and non-porous blinds for acids',
        text: 'Where a blind faces a strong acid or a chlorinated stream, either the whole blind is a corrosion-resistant grade or a forged steel body carries a PTFE, PFA or rubber lining that wraps over the gasket face. Reactor, tank and column nozzles in chemical and pharmaceutical plants are the usual places.',
        rfq: 'For a lined blind, send the lining supplier\'s drawing. For a solid alloy blind, give the fluid, concentration and temperature so the grade can be checked.',
        links: [['/products/flanges/non-porous-lined-blind-flange/', 'Non-porous and lined blind flanges'], ['/products/flanges/blind-flange-for-pharmaceutical/', 'Blind flanges for pharmaceutical plants']],
        prefill: 'Lined / solid alloy blind flange: NPS __, Class __, fluid __, lining or alloy __, qty __',
      },
      {
        title: 'Manway and inspection-nozzle covers',
        text: 'On vessels and tanks a large blind flange often serves as the manway or inspection cover. Weight rises quickly: in the tables above a Class 150 NPS 20 blind is about 122 kg and a Class 300 NPS 24 blind about 340 kg, so covers are handled with a davit, a hinge or lifting points.',
        rfq: 'Ask for tapped holes for eye bolts on the outer face if the cover will be lifted that way, and send the nozzle drawing if a davit or hinge is fitted by the vessel fabricator.',
        prefill: 'Blind flange as manway / inspection cover: NPS __, Class __, facing __, tapped lifting holes __, qty __',
      },
    ],
    sources: [],
  },

  'weld-neck-flange': {
    productName: 'Weld Neck Flange',
    h2: 'Niche Applications Where a Weld Neck Is the Right Call',
    intro: 'A weld neck costs more to buy and to fit than a slip-on. These are the services where that cost is not optional, and what each one adds to the order.',
    uses: [
      {
        title: 'Piggable pipelines and inline inspection',
        text: 'A weld neck is butt welded to the pipe, so its bore can be machined to the pipe bore and a cleaning pig or inspection tool passes without catching on a step. A slip-on leaves the pipe end set back from the flange face, so piggable lines are built with weld necks.',
        rfq: 'Give the pipe OD, wall thickness and grade so the bore matches the pipe ID. For high-yield line pipe (API 5L X52 to X70) the flange is normally the matching ASTM A694 grade, F52 to F70, where the number is the minimum yield strength in ksi.',
        links: [['/products/flanges/weld-neck-flange-for-oil-and-gas/', 'Weld neck flanges for oil and gas']],
        prefill: 'Weld neck flanges for piggable pipeline: NPS __, Class __, bore for __ mm wall, pipe API 5L __, flange A694 F__, qty __',
      },
      {
        title: 'Reciprocating compressor and pump piping',
        text: 'Pulsation and vibration bend a flanged joint millions of times. The tapered hub of a weld neck carries that bending into the pipe wall gradually, and its butt weld has no fillet weld root for a fatigue crack to start from, which is why compressor and reciprocating pump piping is normally specified with weld necks.',
        rfq: 'Give the class, the pipe schedule and any extra NDE your vibration specification calls for, such as UT of the forging. The hub and bevel should match the pipe wall exactly, because a step at the weld is a stress raiser.',
        prefill: 'Weld neck flanges for compressor / pump piping: NPS __, Class __, schedule __, UT yes/no, qty __',
      },
      {
        title: 'Lines where every weld is radiographed',
        text: 'Toxic, high-pressure and severe-cyclic line classes often require radiography of every weld. A butt weld can be radiographed; the fillet welds of slip-on and socket weld flanges cannot be examined that way. Those line classes are built with weld necks for that reason.',
        rfq: 'Give the schedule so the weld bevel matches (ASME B16.25 weld end preparation) and the line class, which sets any NDE required on the forging itself.',
        prefill: 'Weld neck flanges for 100% RT line class: NPS __, Class __, schedule __, material __, qty __',
      },
      {
        title: 'Hot hydrogen: hydrotreaters and hydrocrackers',
        text: 'Above about 200 °C hydrogen can attack carbon steel from the inside (high-temperature hydrogen attack). Steel choice follows the Nelson curves of API RP 941, so these units move from carbon steel to Cr-Mo grades such as F11 and F22, or to stabilised stainless F321 and F347, often with ring type joint faces (WNRTJ) at Class 900 and above.',
        rfq: 'Give the hydrogen partial pressure and temperature with the line class, plus any hardness, PWHT or impact requirement.',
        links: [['/materials/alloy-steel-f11-f22-flanges/', 'F11 and F22 flanges'], ['/materials/stainless-steel-321-347-flanges/', 'SS 321 and 347 flanges']],
        prefill: 'Weld neck RTJ flanges for hydrogen service: NPS __, Class __, F11/F22/F321/F347, H2 partial pressure __, temperature __, qty __',
      },
    ],
    sources: [
      'https://gptindustries.com/wp-content/uploads/2022/07/Matching-to-the-pipe-bore-GPT-Industries.pdf',
      'https://texasflange.com/blog/mss-sp-44-flanges-what-they-are-when-youll-see-them-and-how-they-differ-from-asme-b16-47/',
      'https://aiche.org/resources/publications/cep/2021/april/mitigate-subtle-cause-high-temperature-hydrogen-attack',
      'https://link.springer.com/article/10.1007/s11665-021-06045-z',
    ],
  },

  'slip-on-flange': {
    productName: 'Slip On Flange',
    h2: 'Where Slip-On Flanges Earn Their Place (and Where to Avoid Them)',
    intro: 'A slip-on is cheaper and more forgiving to fit than a weld neck. These are the jobs where that matters, plus the one service where the piping code warns against it.',
    uses: [
      {
        title: 'Site-measured spools and retrofits',
        text: 'Because the pipe slides into the flange, the fitter can cut the pipe to length on site and set the flange square before welding, so small length and alignment errors are absorbed at the joint. That makes the slip-on the usual choice for replacement spools and low-pressure modifications measured in the field.',
        rfq: 'Give the pipe OD so the bore is sized to slide over it, and plan for two fillet welds: one outside at the hub and one inside at the face, as ASME B31.3 shows for slip-on flanges.',
        prefill: 'Slip-on flanges for site-fit spools: NPS __, Class __, pipe OD __, facing __, material __, qty __',
      },
      {
        title: 'Lines that heat and cool often: avoid',
        text: 'ASME B31.3 warns against slip-on flanges where many large temperature cycles are expected, particularly if the flanges are not insulated, because the two fillet welds take the differential expansion on every cycle. Lines that heat and cool with each batch, regeneration or steam-out are better served by weld necks.',
        rfq: 'If the line cycles, ask for a weld neck in the same size and class and compare the two on one quotation.',
        links: [['/blogs/weld-neck-vs-slip-on-flange/', 'Weld neck vs slip-on flange']],
        prefill: 'Slip-on vs weld neck comparison: NPS __, Class __, service temperature cycle __, material __, qty __',
      },
      {
        title: 'Hubbed or plate: export orders',
        text: 'ASME B16.5 slip-ons always have a short hub. EN 1092-1 offers both: Type 01, a flat plate flange for welding, and Type 12, a hubbed slip-on. Catalogues from Asian mills often call the plate type a "flat welding flange". Thickness, hub and weld detail differ, so the two are not interchangeable on a drawing.',
        rfq: 'Write the standard and type on the RFQ, for example "B16.5 SO RF Class 150" or "EN 1092-1 Type 01 PN 16", not just "slip-on".',
        links: [['/standards/en-1092-1/', 'EN 1092-1 flange types']],
        prefill: 'Slip-on flanges: standard B16.5 SO / EN 1092-1 Type 01 / Type 12, NPS or DN __, Class or PN __, material __, qty __',
      },
    ],
    sources: [
      'https://www.littlepeng.com/amp/2017/08/21/asme-b313-limitations-on-flanges',
    ],
  },

  'socket-weld-flange': {
    productName: 'Socket Weld Flange',
    h2: 'Small-Bore Niche Uses for Socket Weld Flanges',
    intro: 'Socket weld flanges live in the small-bore corners of a plant. These are the jobs they suit best, and the services where the piping code steers you away from them.',
    uses: [
      {
        title: 'Chemical injection skids',
        text: 'Corrosion inhibitor, scale inhibitor and methanol injection lines carry small flows at high pressure from a skid to an injection quill. A socket weld flange gives a break for removing the quill or the pump without the fit-up of a very small butt weld, and holds up under pump vibration better than a threaded joint.',
        rfq: 'Give the pipe schedule (the bore under the socket is matched to it) and the material; injection chemicals often call for 316L, duplex or super duplex. For duplex grades, say whether ferrite and hardness checks are required.',
        links: [['/products/flanges/socket-weld-flange-for-oil-and-gas/', 'Socket weld flanges for oil and gas']],
        prefill: 'Socket weld flanges for chemical injection: NPS __, Class __, schedule __, material __, qty __',
      },
      {
        title: 'Steam drains, vents and trap stations',
        text: 'Drains, vents and trap stations on steam headers are small bore and often socket welded in carbon or Cr-Mo steel to match the header. A socket weld flange at a trap or drain valve lets it be taken out for service while the rest of the drain line stays welded.',
        rfq: 'Give the header material (A105, F11 or F22) and the steam pressure and temperature. In India, say whether the line falls under IBR so the documentation is quoted with the flanges.',
        links: [['/products/flanges/socket-weld-flange-for-power-generation/', 'Socket weld flanges for power plants'], ['/blogs/ibr-approved-fittings-guide/', 'IBR fittings guide']],
        prefill: 'Socket weld flanges for steam drains / traps: NPS __, Class __, schedule __, material A105 / F11 / F22, IBR yes/no, qty __',
      },
      {
        title: 'Where to avoid socket welds',
        text: 'ASME B31.3 cautions against socket welds wherever crevice corrosion or severe erosion may occur, because of the crevice between pipe and socket and the gap left at the pipe end. That rules them out of many seawater, chloride and slurry services, of hygienic product lines where a crevice traps product, and of line classes that radiograph every weld.',
        rfq: 'If your line is one of these, ask for a weld neck in the same size and class, whose bore is continuous with the pipe.',
        links: [['/products/flanges/weld-neck-flange/', 'Weld neck flanges']],
        prefill: 'Weld neck instead of socket weld: NPS __, Class __, schedule __, service __, material __, qty __',
      },
    ],
    sources: [
      'https://www.littlepeng.com/single-post/2017/09/12/ASME-B313-Limitations-on-Welded-Joints',
    ],
  },

  'threaded-flange': {
    productName: 'Threaded Flange',
    h2: 'Two Details That Decide Whether a Threaded Flange Seals',
    intro: 'Threaded flanges solve the "no welding here" problem on galvanised pipe, live plants and utility lines. These two details decide whether the joint actually stays tight.',
    uses: [
      {
        title: 'NPT, BSPT or BSPP: matching the thread',
        text: 'NPT (ASME B1.20.1, 60° thread) and BSPT (ISO 7-1 / EN 10226-1, 55° thread, marked R or Rc) are both tapered and seal on the threads with a suitable sealant. BSPP (ISO 228-1, marked G) is parallel and does not seal on the threads; it needs a gasket or O-ring. NPT and BSP threads have different angles and pitches and do not interchange.',
        rfq: 'Write the thread on the RFQ, for example "2 in NPT" or "Rc 2 (BSPT)", with the pipe schedule. If the pipe and the flanges come from different countries, check that both are threaded to the same standard.',
        prefill: 'Threaded flanges: NPS __, Class __, thread NPT / BSPT, pipe schedule __, material __, qty __',
      },
      {
        title: 'Seal-welded threaded joints',
        text: 'Some line classes allow threaded flanges in hydrocarbon or toxic service only if the joint is seal welded. The seal weld must cover all exposed threads and is not counted toward the joint\'s strength, and a joint that will be seal welded is made up without thread compound, which would contaminate the weld.',
        rfq: 'Say on the RFQ that the joints will be seal welded; the threads then need to reach site clean and dry, without oil or rust preventive on them.',
        links: [['/products/flanges/threaded-flange-for-general-industrial/', 'Threaded flanges for general industrial piping']],
        prefill: 'Threaded flanges for seal welding: NPS __, Class __, thread __, material __, qty __',
      },
    ],
    sources: [
      'https://en.wikipedia.org/wiki/British_Standard_Pipe',
      'https://www.littlepeng.com/single-post/2017/09/18/ASME-B313-Limitations-on-Threaded-Joints',
    ],
  },

  'lap-joint-flange': {
    productName: 'Lap Joint Flange',
    h2: 'Niche Applications for Lap Joint (Van Stone) Flanges',
    intro: 'The usual reason for a lap joint is cost on an alloy line. These three jobs are less obvious, and each one changes what goes on the order.',
    uses: [
      {
        title: 'Seawater lines in copper-nickel, super duplex or titanium',
        text: 'In a lap joint only the stub end touches the fluid. On seawater cooling, firewater and ballast lines in copper-nickel, super duplex or titanium, the backing flange can therefore be carbon steel protected against the outside atmosphere, instead of the expensive line alloy.',
        rfq: 'Give the stub end material and schedule, the backing flange class and the external protection your specification calls for, and say whether the stub ends should be quoted too.',
        prefill: 'Lap joint backing flanges for seawater line: NPS __, Class __, backing flange A105, stub end material __ schedule __, qty __',
      },
      {
        title: 'Using a slip-on as the backing flange',
        text: 'ASME B31.3 Table 308.2.1 allows a slip-on flange to serve as a lapped (backing) flange only up to NPS 12 in Class 150 and NPS 8 in Class 300, unless the design is qualified to ASME Section VIII Division 1, because a slip-on hub can be undersized for that duty. Its square bore edge must also clear the stub end\'s lap radius.',
        rfq: 'Above those sizes, or in higher classes, order true lap joint flanges. If slip-ons will be used as backing flanges, give the stub end size so the bore corner can be checked.',
        links: [['/products/flanges/slip-on-flange/', 'Slip-on flanges']],
        prefill: 'Backing flanges for stub ends: NPS __, Class __, lap joint or slip-on, stub end size __, qty __',
      },
      {
        title: 'Stub end length behind thick backing flanges',
        text: 'A thick backing flange can cover the butt weld of a short stub end. The notes to the stub end tables warn that short-pattern (MSS SP-43) stub ends with larger Class 300 and 600 flanges and most Class 900 and higher flanges, and long-pattern (ASME B16.9) stub ends with Class 1500 and 2500 flanges, may need extra length.',
        rfq: 'Order the stub ends and backing flanges together and state the class, so the stub end length is checked against the flange thickness before anything is cut.',
        prefill: 'Lap joint flanges with stub ends: NPS __, Class __, stub end long / short pattern, material __, qty __',
      },
    ],
    sources: [
      'https://www.littlepeng.com/amp/2017/08/21/asme-b313-limitations-on-flanges',
      'https://texasflange.com/butt-weld-fittings/lap-joint-stub-end/',
      'https://texasflange.com/lap-joint-flanges/',
    ],
  },
};
