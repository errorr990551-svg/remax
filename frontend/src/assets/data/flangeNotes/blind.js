// Buyer notes for the blind flange pages.
export default {
  '/products/flanges/blind-flange-for-marine/': {
    h1: 'Blind Flanges for Ships and Marine Piping',
    facts: [
      ['Used on', 'Ballast, bilge, fire main, cargo and fuel lines, tank tops and overboard spools'],
      ['Grades', 'A105 galvanised, F316L, F51 and F53'],
      ['Drilling', 'ASME Class 150 and 300, EN 1092-1 PN 10 and PN 16, JIS 5K and 10K'],
      ['Facing', 'Raised or flat, to match the valve or spool'],
      ['Certificate', 'EN 10204 3.1, or 3.2 with the class surveyor'],
      ['Extras', 'Tapped hole for a vent, drain or gauge'],
    ],
    table: { type: 'B', cls: ['150'], nps: ['2', '3', '4', '6', '8', '10', '12', '14', '16'], cols: ['od', 'tf', 'bolts', 'kg'] },
    after: 'One person can lift a blind up to about NPS 8 in Class 150. From NPS 10 plan a chain block, which matters inside a pump room with no crane.',
    bulk: ['Blanking lists for dry dock', [
      'Before a vessel docks, the superintendent lists every overboard opening to be blanked. Order those blinds as one lot, tagged with the frame number or valve number, not only with the size.',
      'Temporary test blinds and permanent blinds are different orders. A test blind can be plain steel. A blind that stays on a seawater line should be the same alloy as the pipe, or galvanic corrosion eats the cheaper side.',
      'Say if the blind must carry a class certificate. Permanent blinds on main systems usually need one. Test blanks usually do not, and paying for a survey on them is a waste.',
    ]],
    order: `1. Blind flange, NPS 8, Class 150, FF, ASTM A105, hot-dip galvanised, ASME B16.5: 12 pcs
2. Blind flange, DN 150, PN 16, Type 05, 316L (1.4404), EN 1092-1, tapped G ½ at centre: 6 pcs
Tag each piece with: valve or frame number
Certificate: 3.1 / 3.2 by class society
Port and docking date:`,
    check: [
      'Lay the blind on the old one, or on the gasket, before the vessel sails. Holes must line up.',
      'Tapped holes: thread type stamped or tagged, and clean.',
      'Galvanised blinds: the face is smooth where the gasket sits.',
    ],
    src: ['b165', 'en1092'],
  },
  '/products/flanges/blind-flange-for-mining/': {
    h1: 'Blind Flanges for Mines and Slurry Lines',
    facts: [
      ['Used on', 'Slurry and tailings lines, dewatering mains, pump manifolds, thickener and tank nozzles'],
      ['Classes', '150 and 300 in the plant, 600 and 900 near long-distance slurry pumps'],
      ['Grades', 'A105 for water and slurry, F316L for leach circuits, F51 where chlorides are high'],
      ['Facing', 'Flat face against rubber-lined pipe and HDPE stub ends'],
      ['Drilling', 'ASME, PN, or Table D and E on older sites'],
      ['Extras', 'Tapped or flanged flushing connection in the centre'],
    ],
    table: { type: 'B', cls: ['150', '600'], nps: ['4', '6', '8', '10', '12', '16', '20', '24'], cols: ['tf', 'kg'] },
    after: 'Weight decides how fast a blocked line is opened. A Class 600 blind in NPS 12 weighs about 124 kg, so a hinge or davit saves time every time it is opened.',
    bulk: ['Stocking blinds for a remote site', [
      'Look at which lines block. Those need a spare blind and a set of studs on the shelf. The rest can wait for the next lot.',
      'Standardise the drilling. A mine can have Table D water pipe, ASME pumps and PN valves on one site. A list of what each area uses saves more time than any stock of blinds.',
      'Paint the back of each blind with its size and class before it goes to the yard. After one monsoon the stamp is hard to read.',
    ]],
    order: `1. Blind flange, NPS 10, Class 150, FF, ASTM A105, ASME B16.5, tapped NPS 2 NPT at centre: 10 pcs
2. Blind flange, NPS 12, Class 600, RF, ASTM A105N, ASME B16.5: 4 pcs
Finish: primer and paint, colour __
Mine and nearest town:
Lifting eye tapped on the rim: yes / no`,
    check: [
      'Drilling against a pump or valve from the same area of the site.',
      'Tapped centre hole: try the flushing valve in it.',
      'Studs: long enough for the blind, the gasket and any backing ring.',
    ],
    src: ['b165', 'a105'],
  },
  '/products/flanges/blind-flange-for-oil-and-gas/': {
    h1: 'Blind Flanges for Oil and Gas',
    facts: [
      ['Standards', 'ASME B16.5 to NPS 24, B16.47 or MSS SP-44 above'],
      ['Classes', '150 to 2500'],
      ['Facing', 'RF to Class 600, RTJ usually from Class 900'],
      ['Grades', 'A105N, A350 LF2 Class 1, A694 F52 to F65, F316L, F51'],
      ['Tests to add', 'UT on thick blinds, impact test, hardness for sour service'],
      ['Extras', 'Drilled and tapped for a gauge or a vent'],
    ],
    table: { type: 'B', cls: ['600', '900', '1500'], nps: ['2', '4', '6', '8', '10', '12', '16'], cols: ['kg', 'tf'] },
    after: 'A blind is solid steel, so it is the heaviest flange of its size. Thickness here is without the raised face or the RTJ ring height.',
    bulk: ['Hydrotest blinds and permanent blinds', [
      'A pipeline project needs two sets: a few heavy blinds that are used again for every test section, and permanent ones for future tie-ins. Order them on separate lines. The test set does not need the same coating or marking.',
      'For a hydrotest, the blind must take the test pressure, which is higher than the design pressure. State the test pressure and let the designer confirm the class or the thickness.',
      'Thick blinds are made from large forgings. Ask for ultrasonic testing on Class 900 and above, and on anything over about 100 mm thick. It finds a flaw in the middle that no surface check will show.',
    ]],
    order: `1. Blind flange, NPS 12, Class 600, RF, ASTM A694 F60, ASME B16.5: 8 pcs
2. Blind flange, NPS 6, Class 1500, RTJ, ASTM A350 LF2 Class 1, ASME B16.5, tapped ½ NPT at centre: 6 pcs
Use: permanent / hydrotest at __ bar
Tests: UT, impact, hardness (sour service: yes / no)
Coating:`,
    check: [
      'UT report: it names the blind by heat and serial number.',
      'RTJ ring number on the rim agrees with the line flange.',
      'Lifting: tapped holes for eyebolts are on the rim if you asked for them.',
    ],
    src: ['b165', 'sp44', 'b1647'],
  },
  '/products/flanges/blind-flange-for-pharmaceutical/': {
    h1: 'Blind Flanges for Pharmaceutical Plants',
    facts: [
      ['Used on', 'Utility and solvent lines, reactor nozzles, steam and chilled water'],
      ['Not used on', 'Sterile product and WFI lines, which use hygienic clamp fittings'],
      ['Grades', 'A182 F304L and F316L'],
      ['Finish', 'Machined, or a fine face finish with a value in µm Ra'],
      ['Condition', 'Pickled and passivated, packed clean'],
      ['Papers', 'EN 10204 3.1 certificate that matches the stamp, and a PMI report'],
    ],
    table: { type: 'B', cls: ['150'], nps: ['½', '1', '1½', '2', '3', '4', '6', '8', '10'], cols: ['od', 'tf', 'kg', 'pcs'], density: 8, what: 'stainless steel' },
    after: 'Reactor nozzles often need a blind with a sight glass or a dip-pipe hole. Send the drawing, and the blind is machined from the same forging.',
    bulk: ['Papers that survive an audit', [
      'A qualification file needs the flange, the heat number and the certificate to agree, years after the line was built. Ask for the certificate by email before dispatch and check it against your tag list then, not at the audit.',
      'Order 316L for the whole small-bore list if the plant uses both 304L and 316L. The extra material cost on small blinds is minor, and one grade removes the chance of a mix-up on a product line.',
      'Clean packing has to be written down: each piece in a sealed bag, no oil, no marker ink on the wetted face.',
    ]],
    order: `1. Blind flange, NPS 2, Class 150, RF, ASTM A182 F316L, ASME B16.5, face finish __ µm Ra: 60 pcs
2. Blind flange, NPS 6, Class 150, RF, ASTM A182 F316L, with hole to drawing: 4 pcs
Condition: pickled, passivated, bagged singly
PMI: every piece
Certificate: EN 10204 3.1, sent before dispatch`,
    check: [
      'Stamp and certificate: same heat number, same grade, for each tag.',
      'Face finish: ask for the reading, or check one piece with a comparator.',
      'No carbon steel contact marks. A wipe with clean water and a day in the open shows rust quickly.',
    ],
    src: ['a182', 'b165'],
  },
  '/products/flanges/blind-flange-for-water-infrastructure/': {
    h1: 'Blind Flanges for Water Mains and Pump Houses',
    facts: [
      ['Used on', 'Dead ends, branches for later, washout chambers, pump headers and hydrotests'],
      ['Drilling in India', 'IS 6392, BS 10 Table D, E or F, PN 10, PN 16 or ASME Class 150'],
      ['Material', 'A105 forged, or plate to IS 2062 for large, low-pressure blanks'],
      ['Facing', 'Flat, for cast and ductile iron'],
      ['Coating', 'Hot-dip galvanising or epoxy'],
      ['Extras', 'Tapped hole for an air valve or a gauge'],
    ],
    table: { type: 'B', cls: ['150'], nps: ['4', '6', '8', '10', '12', '14', '16', '18', '20', '24'], cols: ['od', 'tf', 'kg'] },
    after: 'A Class 150 blind in NPS 24 weighs about 185 kg. Many water lines run at 6 to 10 bar, where a thinner plate blank to IS 6392 can be enough. The tender or the engineer decides.',
    bulk: ['Dead ends and hydrotests on long mains', [
      'Every test section of a main needs two ends closed. Reuse the same pair of heavy blinds along the line, and order light permanent ones for the branches.',
      'The push on a closed end is large: at 10 bar, a DN 600 blind carries about 29 tonnes. The thrust block or the anchor has to be ready before the water goes in.',
      'Ask for a tapped hole with a plug on every permanent blind. It lets the crew bleed air and check for pressure before anyone loosens a bolt.',
    ]],
    order: `1. Blind flange, NPS 16, flat face, drilled to IS 6392 PN __ / BS 10 Table E / PN 10, ASTM A105 or IS 2062 plate: 12 pcs
2. Blind flange, NPS 8, same drilling, tapped 1 inch BSP with plug: 30 pcs
Design pressure and test pressure:
Coating:
District and site store:`,
    check: [
      'Bolt circle and hole count against the pipe flange.',
      'Tapped hole: the plug is fitted and the thread is right for your gauge.',
      'Coating covers the edges and the back.',
    ],
    src: ['is6392', 'b165'],
  },
  '/products/flanges/blind-flange-manufacturer-mumbai/': {
    h1: 'Blind Flange Manufacturer in Mumbai',
    facts: [
      ['Works', 'Mumbai, ISO 9001:2015'],
      ['Sizes', 'NPS ½ to 24 to ASME B16.5, larger to ASME B16.47 or your drawing'],
      ['Classes', '150 to 2500'],
      ['Materials', 'Carbon, stainless, chrome-moly, duplex and nickel alloy'],
      ['Machining', 'Drilling, tapping, RTJ grooves and centre holes to drawing'],
      ['Papers', 'EN 10204 3.1, and 3.2 with an agency you name'],
    ],
    table: { type: 'B', cls: ['150', '300', '600'], nps: ['2', '4', '6', '8', '12', '16', '20', '24'], cols: ['kg'] },
    after: 'Use the weights to choose the vehicle. A single Class 600 blind in NPS 24 weighs more than half a tonne.',
    bulk: ['What to bring when you visit', [
      'For a blind that is not in a table, bring the old flange, a rubbing of the holes on paper, or a drawing. Any of the three is enough to quote from.',
      'Shutdown buyers usually need blinds in days, not weeks. Say the date first. The quote will say which lines can meet it and which cannot, so you can plan around the rest.',
      'Tank farms and terminals often need many blinds of one size with a vent hole. Machining one set-up for fifty pieces costs much less per piece than for five, so join the lists of several tanks.',
    ]],
    order: `1. Blind flange, NPS 6, Class 300, RF, ASTM A105N, ASME B16.5, tapped ½ NPT at centre: 50 pcs
2. Blind flange, OD __ mm, thickness __ mm, __ holes of __ mm on __ mm PCD, ASTM A182 F316L, to drawing: 6 pcs
Collect from Mumbai works / deliver to:
Needed by:`,
    check: [
      'Drilled and tapped holes agree with the drawing.',
      'Blinds from plate and blinds from forgings are not mixed. The certificate says which.',
      'Each blind is tagged with its size and class before the truck leaves, because stamps are hard to read on a stack.',
    ],
    src: ['b165', 'b1647'],
  },
  '/products/flanges/duplex-blind-flange-manufacturer/': {
    h1: 'Duplex and Super Duplex Blind Flanges',
    facts: [
      ['Material', 'ASTM A182 F51 or F60 (duplex 2205), F53 (super duplex 2507), F55 (Zeron 100 type)'],
      ['Dimensions', 'ASME B16.5 and B16.47, or to drawing'],
      ['Temperature limit', 'About 315 °C at the top, because duplex turns brittle with long heating'],
      ['Tests to add', 'Ferrite count, ASTM A923 or G48 corrosion test, impact test, PMI'],
      ['Condition', 'Solution annealed and water quenched'],
      ['Certificate', 'EN 10204 3.1, or 3.2 with your agency'],
    ],
    table: { type: 'B', cls: ['150', '300', '600'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['tf', 'kg'], density: 7.8, what: 'duplex steel' },
    after: 'Thickness matters more in duplex than in any other flange steel. The thicker the blind, the slower its centre cools in the quench, and slow cooling is what damages duplex.',
    bulk: ['Questions that separate a good duplex blind from a risky one', [
      'Where were the test pieces taken? A sample from the edge of a thick forging proves little about the middle. For Class 600 and above ask for a test piece with the same thickness, heat treated with the lot.',
      'Order F60 or dual-marked F51/F60 rather than plain F51. F60 has the tighter chemistry, with nitrogen at 0.14% or more, which gives better pitting resistance and safer welds.',
      'Duplex is bought by the heat. If you need blinds, weld necks and fittings for one seawater system, send them as one enquiry so they can be planned from the same steel.',
    ]],
    order: `1. Blind flange, NPS 6, Class 300, RF, ASTM A182 F51/F60 (S31803/S32205), ASME B16.5: 20 pcs
2. Blind flange, NPS 4, Class 600, RTJ, ASTM A182 F53 (S32750), ASME B16.5: 10 pcs
Tests: ferrite, ASTM A923 / G48 at __ °C, impact at -46 °C, PMI
Certificate: 3.1 / 3.2 by`,
    check: [
      'Ferrite: 35 to 55% is what most specifications ask for. Check yours.',
      'Corrosion test: the report gives the temperature, the time and the result, not only "OK".',
      'Heat tint: no blue or brown colour on the machined faces.',
      'Store duplex away from carbon steel, like any stainless.',
    ],
    src: ['a182', 'b165', 'twi'],
  },
  '/products/flanges/nickel-blind-flange-manufacturer/': {
    h1: 'Nickel Alloy Blind Flanges: 625, C276 and Monel 400',
    facts: [
      ['Forging standard', 'ASTM B564'],
      ['Alloys', 'Inconel 625 (N06625), Hastelloy C276 (N10276), Monel 400 (N04400), Incoloy 825 (N08825)'],
      ['Dimensions', 'ASME B16.5, or to drawing'],
      ['Other ways to build it', 'Steel blind with an alloy overlay, or a loose alloy liner'],
      ['Test to add', 'PMI on every piece'],
      ['Certificate', 'EN 10204 3.1 or 3.2'],
    ],
    table: { type: 'B', cls: ['150', '300'], nps: ['1', '2', '3', '4', '6', '8'], cols: ['tf', 'kg'], density: 8.44, what: 'alloy 625' },
    after: 'These weights are for alloy 625. Monel 400 and C276 are about 5% heavier, and since nickel alloy is priced by weight, that shows in the quote.',
    bulk: ['Solid, overlaid or lined: compare before you buy', [
      'A solid nickel alloy blind above NPS 8 is a heavy piece of an expensive metal. A carbon steel blind with a 3 mm alloy weld overlay does the same job in many acid lines. Compare both before you order.',
      'Small blinds are the other way round. Below about NPS 4 the machining costs more than the metal, so solid alloy is simpler and has no bond to fail.',
      'Nickel moves on the metal exchange every day. Expect short validity on these quotes, and have your approval ready before you ask for the final price.',
    ]],
    order: `1. Blind flange, NPS 3, Class 300, RF, ASTM B564 UNS N10276, ASME B16.5: 10 pcs
2. Blind flange, NPS 10, Class 150, RF, ASTM A105 with alloy 625 overlay, 3 mm finished: 4 pcs (quote if you can supply)
Fluid, concentration, temperature:
PMI: every piece
Certificate: 3.1 / 3.2`,
    check: [
      'PMI: 625 shows about 9% molybdenum and 3.5% niobium. C276 shows about 16% molybdenum and 4% tungsten.',
      'Overlay: the finished thickness is measured after machining, and the face has a dye penetrant test.',
      'UNS number on the stamp agrees with the certificate.',
    ],
    src: ['b165', 'b564'],
  },
  '/products/flanges/non-porous-lined-blind-flange/': {
    h1: 'Non-Porous and Lined Blind Flanges for Corrosive Lines',
    facts: [
      ['Forged blinds', 'Solid, with no casting pores, in carbon, stainless, duplex or nickel alloy'],
      ['Lined blinds', 'Steel body with rubber, PTFE, PFA, glass or alloy facing'],
      ['Dimensions', 'ASME B16.5, with extra depth for the lining if you ask'],
      ['Tests', 'UT for the forging, spark test for the lining, dye penetrant for an overlay'],
      ['Used on', 'Acid, caustic, chlorine, brine and wet gas lines'],
    ],
    table: { type: 'B', cls: ['150'], nps: ['1', '2', '3', '4', '6', '8', '10', '12'], cols: ['od', 'rf', 'tf', 'kg'] },
    after: 'The raised face size sets the size of the lining. A PTFE face must reach the edge of the raised face and no further, or it folds under the bolts.',
    bulk: ['Who does what in a lined blind', [
      'Settle one question first: do you want the bare steel body, or the finished lined flange? Many plants use their own lining contractor. We then supply the body machined and ready to line.',
      'Tell the machinist the lining thickness. The body needs rounded edges for rubber and glass, a recess for a loose liner, and a blasted face for bonding.',
      'Lined blinds do not store well. Rubber hardens, and glass chips at the first knock. Order bodies for stock, and line them when they are needed.',
    ]],
    order: `1. Blind flange body, NPS 6, Class 150, ASTM A105, ASME B16.5, edges R 3 mm, ready for __ mm rubber lining: 20 pcs
2. Blind flange, NPS 2, Class 150, forged ASTM A182 F316L, solid: 40 pcs
Fluid, concentration, temperature:
Lining: by our own contractor / quote if you can supply
Tests: UT on forgings, spark test on lining`,
    check: [
      'Forged body: a UT or a dye penetrant report if the line is dangerous.',
      'Lining: no pinholes in the spark test, no lifted edge.',
      'Bolt length: the lining and the gasket add thickness, so standard studs may be short.',
    ],
    src: ['b165', 'a105'],
  },
};
