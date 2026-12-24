// Buyer notes for the slip-on, socket weld and threaded flange pages.
export default {
  '/products/flanges/carbon-slip-on-flange-manufacturer/': {
    h1: 'Carbon Steel A105 Slip-On Flanges',
    facts: [
      ['Material', 'ASTM A105, or A105N when you want it normalised'],
      ['Dimensions', 'ASME B16.5, NPS ½ to 24. Class 1500 slip-ons stop at NPS 2½.'],
      ['Facing', 'Raised face, or flat face for cast iron valves and pumps'],
      ['Welds', 'Two fillet welds, one at the hub and one inside the bore'],
      ['Protection', 'Rust-preventive oil, paint, zinc plating or hot-dip galvanising'],
      ['Certificate', 'EN 10204 3.1'],
    ],
    table: { type: 'S', cls: ['150', '300'], nps: ['1', '2', '3', '4', '6', '8', '10', '12', '16', '20', '24'], cols: ['kg', 'pcs'] },
    after: 'Use the last column to plan the load. A thousand kilograms is about 180 flanges in NPS 4 Class 150, but only 11 in NPS 24.',
    bulk: ['A105 or A105N: one letter that matters in a bulk order', [
      'Among standard flanges, ASTM A105 only makes heat treatment compulsory above Class 300. A plain "A105" Class 150 or 300 flange can therefore be supplied as forged. If your line starts up cold, stands outdoors in the north in winter, or carries gas, write A105N and ask for the normalising temperature on the certificate.',
      'The risk is real. Belgium\'s labour ministry ran a research project on A105 flanges after a large weld neck flange cracked in the cold at a polyethylene plant. Its advice is to check A105 flanges that hold dangerous fluids below 0 °C.',
      'Plate flanges cut from IS 2062 or A36 plate look like slip-ons and cost less. They are fine where the tender allows them, such as low-pressure water. They are not A105, because A105 is a forging standard. Ask for the forging line on the certificate if the drawing says A105.',
    ]],
    order: `1. Slip-on flange, NPS 4, Class 150, RF, ASTM A105N, ASME B16.5: 300 pcs
2. Slip-on flange, NPS 8, Class 150, FF, ASTM A105N, ASME B16.5: 60 pcs
Finish: oiled / painted / hot-dip galvanised
Certificate: EN 10204 3.1, heat treatment stated
Delivery place:`,
    check: [
      'Hub: a forged slip-on has a raised hub on the back. A flat back means a plate flange.',
      'Bore: it slides over the pipe with a small gap, about 2 mm on the diameter up to NPS 4.',
      'Stamp: maker, A105, size, 150 or 300, B16.5 and the heat number.',
      'Galvanised lots: no zinc lumps on the face or in the bolt holes.',
    ],
    src: ['a105', 'belgium', 'b165'],
  },
  '/products/flanges/ss304-slip-on-flange-manufacturer/': {
    h1: 'SS 304 and 304L Slip-On Flanges',
    facts: [
      ['Material', 'ASTM A182 F304, F304L, or both on one certificate'],
      ['Dimensions', 'ASME B16.5, Class 150 and 300 most often'],
      ['Facing', 'Raised face, flat face, serrated or smooth'],
      ['Used on', 'Food and dairy utilities, clean water, air, mild chemicals'],
      ['Not for', 'Seawater, brine and bleach. Go to 316L or duplex.'],
      ['Finish', 'Machined, or pickled and passivated'],
    ],
    table: { type: 'S', cls: ['150'], nps: ['½', '¾', '1', '1½', '2', '3', '4', '6', '8', '10', '12'], cols: ['od', 'bolts', 'kg', 'pcs'], density: 8, what: 'stainless steel' },
    after: 'Every size up to NPS 3 in Class 150 takes four bolts. NPS 4 takes eight, so the bolt count jumps with the first larger line.',
    bulk: ['Avoiding the wrong stainless in a large lot', [
      'Magnet tests do not settle an argument about 304. Forging and machining can make good 304 slightly magnetic, and grade 201 can pass as non-magnetic. Ask for PMI, and check nickel: 304 has at least 8%, grade 201 has about half of that.',
      'Many low-priced "SS flanges" in the market are plate-cut from 304 sheet (ASTM A240), not forged to A182. For a drain or a duct that may be enough. For a pressure line, say "forged, ASTM A182" on the order.',
      'If your shop welds thicker sections or cannot clean the inside of the weld, choose 304L. For hot service above about 500 °C choose 304H. For anything between, dual-certified 304/304L covers it.',
    ]],
    order: `1. Slip-on flange, NPS 2, Class 150, RF, forged, ASTM A182 F304/F304L, ASME B16.5: 400 pcs
2. Slip-on flange, NPS 6, Class 150, RF, forged, ASTM A182 F304/F304L, ASME B16.5: 100 pcs
PMI: yes, nickel and chromium on the report
Finish: pickled and passivated
Certificate: EN 10204 3.1`,
    check: [
      'PMI: chromium near 18% and nickel at 8% or more.',
      'Certificate: it names ASTM A182, not A240, if you ordered forged flanges.',
      'Edges and bolt holes: no burrs that can cut a PTFE gasket or a glove.',
      'Packing: stainless pieces do not touch steel straps or nails.',
    ],
    src: ['a182', 'b165'],
  },
  '/products/flanges/slip-on-flange-for-oil-and-gas/': {
    h1: 'Slip-On Flanges for Oil and Gas Utilities',
    facts: [
      ['Where they fit', 'Water, air, drains, firewater and low-pressure fuel lines'],
      ['Where they do not', 'Main hydrocarbon lines, vibrating lines and cyclic service, where specifications ask for weld necks'],
      ['Standard', 'ASME B16.5'],
      ['Classes', '150 and 300'],
      ['Grades', 'A105N, A350 LF2, F316L, F51 for firewater offshore'],
      ['Weld', 'Double fillet weld. Ask your inspector if a vent hole is needed between the two.'],
    ],
    table: { type: 'S', cls: ['150', '300'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg', 'bolts'] },
    after: 'The bolting is shown because a site store is asked for studs and flanges together. The sizes are the ones ASME B16.5 lists for a raised face joint.',
    bulk: ['Buying utility flanges for several sites at once', [
      'A frame order works well for slip-ons. The same ten sizes come up on every tank farm and compressor station. Fix the sizes, the grade and the inspection once, then call off quantities.',
      'Check the owner\'s specification before you choose slip-ons to save money. Many operators limit them to Class 150 utilities, and some do not allow them at all in hydrocarbon areas.',
      'A fillet weld cannot be X-rayed in a useful way, as a butt weld can. They are checked with dye penetrant or magnetic particles, so plan that test in the site budget, not in the flange order.',
    ]],
    order: `1. Slip-on flange, NPS 4, Class 150, RF, ASTM A105N, ASME B16.5: 150 pcs
2. Slip-on flange, NPS 6, Class 150, RF, ASTM A182 F51, ASME B16.5: 40 pcs
Line service: firewater / air / drain
Certificate: EN 10204 3.1
Call-off: all at once / in __ lots`,
    check: [
      'Sizes are bagged or crated by site if you asked for a split.',
      'Duplex flanges are not mixed with stainless ones. Read the stamp: F51 is not F316L.',
      'The gasket face has the serrated finish your gasket needs.',
    ],
    src: ['b165', 'a105'],
  },
  '/products/flanges/slip-on-flange-for-power-generation/': {
    h1: 'Slip-On Flanges for Power Plant Water and Air Lines',
    facts: [
      ['Used on', 'Cooling water, service water, ash water, compressed air, low-pressure condensate'],
      ['Not used on', 'Main steam, reheat and high-pressure feedwater'],
      ['Standards', 'ASME B16.5 to NPS 24. Larger lines to ASME B16.47, AWWA C207, IS 6392 or a drawing.'],
      ['Grades', 'A105, F304L for demineralised water, F316L for seawater auxiliaries only if the design allows'],
      ['Facing', 'Flat face against cast iron pumps and rubber-lined valves'],
    ],
    table: { type: 'S', cls: ['150'], nps: ['6', '8', '10', '12', '14', '16', '18', '20', '24'], cols: ['od', 'tf', 'bolts', 'kg'] },
    after: 'Thickness is the flange without its raised face. For a flat face flange, order the same thickness and say FF.',
    bulk: ['Large cooling water lines: forged or cut from plate?', [
      'Above NPS 24 a cooling water flange is usually a ring cut from plate or rolled and welded, because the pressure is low and the ring is big. Ask for a price both ways. Say which material you accept, IS 2062 or ASTM A516, and the drilling.',
      'Ash water wears the pipe bends first. Leave the flange in A105 and put the money into the bends and the lining.',
      'Order gaskets by the flange face. A full-face gasket for a flat face flange has bolt holes. A ring gasket does not, and on a cast iron pump it can crack the pump flange when the bolts are tightened.',
    ]],
    order: `1. Slip-on flange, NPS 20, Class 150, FF, ASTM A105, ASME B16.5: 24 pcs
2. Ring flange to drawing, bore __ mm, OD __ mm, thickness __ mm, __ holes of __ mm on __ mm PCD, IS 2062 E250: 10 pcs
Line: cooling water, design pressure __ bar
Coating: shop primer / bare
Certificate: 3.1`,
    check: [
      'PCD and hole size: try a gasket or the valve template on one flange of each size before unloading the rest.',
      'Flatness: large rings can bend in transport. Lay one on a flat floor and look for gaps.',
      'Plate rings: the plate heat number is on the ring and on the certificate.',
    ],
    src: ['b165', 'is6392'],
  },
  '/products/flanges/slip-on-flange-for-water-infrastructure/': {
    h1: 'Slip-On Flanges for Water Supply and Treatment',
    facts: [
      ['Usual drilling in India', 'IS 6392, BS 10 Table D, E or F, EN 1092-1 PN 10 or PN 16, or ASME Class 150. The tender names one.'],
      ['Facing', 'Flat face against cast iron and ductile iron, raised face between steel flanges'],
      ['Material', 'A105 forged, or IS 2062 plate where the tender allows'],
      ['Stainless and duplex', 'F304L, F316L, F51 and F53 for treatment and seawater plants'],
      ['Coating', 'Hot-dip galvanising, food-grade epoxy or primer, as the project says'],
      ['Certificate', 'EN 10204 3.1'],
    ],
    table: { type: 'S', cls: ['150'], nps: ['3', '4', '6', '8', '10', '12', '14', '16', '18', '20', '24'], cols: ['od', 'bc', 'bolts', 'kg'] },
    after: 'Compare the bolt circle in this table with the one on the valve drawing. If they differ by more than a millimetre or two, the valve is drilled to another standard.',
    bulk: ['Reading a water tender before you ask for a price', [
      'IS 6392 was revised in 2020 and replaced the 1971 edition. If the tender still quotes the 1971 edition, ask the department which one applies. The answer belongs in the bid file.',
      'Look for four things in the tender: the drilling, plate or forged, the coating, and who inspects. A price without these four is a guess, and the difference between a plate flange and a forged one is large.',
      'Water boards often want the flanges with the pipe and the specials at one site store. Give the store address and the unloading help available. From NPS 12 up, each flange weighs more than 25 kg, so plan a crane or a chain pulley.',
    ]],
    order: `1. Slip-on flange, NPS 12, flat face, drilled to IS 6392 PN __ / BS 10 Table E / Class 150, ASTM A105: 80 pcs
2. Slip-on flange, NPS 8, flat face, same drilling, ASTM A105: 120 pcs
Tender clause for flanges: (paste it)
Coating:
Inspection by: department / agency
Site store and town:`,
    check: [
      'Drilling: bolt circle, number of holes and hole size match the valves already on site.',
      'Coating: thickness is even, and the gasket face is free of runs.',
      'Certificate: it shows the material the tender asked for, forged or plate.',
    ],
    src: ['is6392', 'en1092', 'b165'],
  },
  '/products/flanges/socket-weld-flange-for-power-generation/': {
    h1: 'Socket Weld Flanges for Power Plants',
    facts: [
      ['Sizes', 'NPS ½ to 3 in Class 150, 300 and 600. NPS ½ to 2½ in Class 1500.'],
      ['Used on', 'Drains, vents, sampling, instrument and chemical-dosing lines'],
      ['Piping code', 'ASME B31.1, and the boiler regulations on steam and feed lines'],
      ['Grades', 'A105, A182 F11, F22, F91, F304L, F316L'],
      ['Socket', 'Bored for the pipe outside diameter, with the bore to your schedule'],
    ],
    table: { type: 'K', cls: ['600', '1500'], nps: ['½', '¾', '1', '1¼', '1½', '2', '2½'], cols: ['kg', 'pcs'], sch: '80' },
    after: 'ASME B16.5 uses the Class 600 sizes for Class 400, and the Class 1500 sizes for Class 900, in these small bores. Two stock items cover four classes.',
    bulk: ['Small flanges, large counts', [
      'A thermal unit uses hundreds of small socket weld flanges, and they get lost and mixed more than any other type. Ask for bags or boxes by size, class, schedule and grade, with a tag on each box.',
      'Schedule 80 and Schedule 160 sockets look identical from the pipe side. The difference is the through bore. Ask for the schedule to be marked on the rim or the tag.',
      'For a yearly overhaul, count the drain and vent valves on the isometrics and order the flanges with a margin for rework. A missing NPS 1 flange stops a line just as well as a missing NPS 12.',
    ]],
    order: `1. Socket weld flange, NPS 1, Class 1500, RF, Sch 160, ASTM A105, ASME B16.5: 200 pcs
2. Socket weld flange, NPS 1½, Class 600, RF, Sch 80, ASTM A182 F22 Class 3, ASME B16.5: 60 pcs
Marking: schedule on the rim
Packing: one size and grade per box, tagged
Boiler certificate needed: yes / no`,
    check: [
      'Push a piece of the pipe into the socket. It should enter freely and stop square.',
      'Bore: look through the flange with the pipe in place. The two bores should line up.',
      'Alloy boxes: PMI one piece from every box.',
    ],
    src: ['b165', 'a182', 'ibr'],
  },
  '/products/flanges/socket-weld-flange-for-chemical-processing/': {
    h1: 'Socket Weld Flanges for Chemical Plants',
    facts: [
      ['Sizes', 'NPS ½ to 3'],
      ['Grades', 'A182 F304L, F316L, F51, Alloy 20 and nickel alloys'],
      ['Good for', 'Clean fluids that do not attack crevices: steam tracing, nitrogen, air, solvents, thermic fluid'],
      ['Avoid for', 'Chlorides, acids that attack crevices, slurries and fluids that set'],
      ['Alternative', 'Weld neck flange, NPS ½ upwards, where the crevice is a problem'],
      ['Piping code', 'ASME B31.3'],
    ],
    table: { type: 'K', cls: ['150', '300'], nps: ['½', '¾', '1', '1½', '2', '3'], cols: ['od', 'kg', 'pcs'], density: 8, what: 'stainless steel' },
    after: 'Even at NPS 1, more than a thousand Class 150 flanges go into one tonne. For small bores the freight is minor. The machining and the certificates are the cost.',
    bulk: ['Socket weld or weld neck for a new unit?', [
      'Price the whole joint, not the flange. A socket weld needs no pipe bevel and no radiography, so it is quicker to weld. A weld neck has no gap for acid to sit in. On a corrosive line one leak costs more than the difference on the whole small-bore list.',
      'Batch plants change products. A line that carries solvent this year may carry a chloride salt next year. If you cannot say what the line will carry in five years, order weld necks for the process lines and keep socket welds for utilities.',
      'Hot thermic fluid finds every weak gasket. Plants often use raised face Class 300 flanges on these lines even though the pressure is low, because the thicker flange keeps the bolt load. Check what your fluid maker advises.',
    ]],
    order: `1. Socket weld flange, NPS 1, Class 300, RF, Sch 40S, ASTM A182 F316L, ASME B16.5: 250 pcs
2. Socket weld flange, NPS 2, Class 150, RF, Sch 10S, ASTM A182 F304L, ASME B16.5: 80 pcs
Fluid and temperature:
PMI: yes
Certificate: EN 10204 3.1`,
    check: [
      'Socket depth and diameter: test with a cut piece of your own pipe.',
      'Grade: F304L and F316L boxes are separate, and one piece from each has a PMI reading.',
      'Gasket face: clean, with no tool chatter.',
    ],
    src: ['b165', 'a182'],
  },
  '/products/flanges/socket-weld-flange-for-oil-and-gas/': {
    h1: 'Socket Weld Flanges for Oil and Gas',
    facts: [
      ['Sizes', 'NPS ½ to 3 up to Class 600, NPS ½ to 2½ in Class 1500'],
      ['Used on', 'Instrument, drain, vent, fuel gas and chemical injection lines'],
      ['Grades', 'A105N, A350 LF2, F316L, F51'],
      ['Facing', 'RF, or RTJ for high classes'],
      ['Weak point', 'Fatigue at the fillet weld on lines that shake'],
    ],
    table: { type: 'K', cls: ['300', '600', '1500'], nps: ['½', '¾', '1', '1½', '2', '2½'], cols: ['kg'], sch: '80' },
    after: 'Class 1500 is more than twice the weight of Class 600 at NPS 1. On an unsupported vent near a compressor, that extra mass at the end of a small pipe makes the vibration worse.',
    bulk: ['Keep small-bore joints from cracking', [
      'Most small-bore failures come from shaking, not from pressure. A brace back to the main pipe costs little. Plan the supports with the flange list for lines near compressors and reciprocating pumps.',
      'Ask your designer if a one-piece flanged branch fitting can replace the short pipe, the branch and the flange. It removes two welds. We quote the socket weld flanges for the rest.',
      'Compressor stations and CNG sites use the same few sizes again and again. Order for all the sites in one lot, boxed by site.',
    ]],
    order: `1. Socket weld flange, NPS 1, Class 600, RF, Sch 80, ASTM A350 LF2 Class 1, ASME B16.5: 150 pcs
2. Socket weld flange, NPS 2, Class 1500, RTJ, Sch 160, ASTM A105N, ASME B16.5: 40 pcs
Service: sweet / sour
Box by site: list the sites and quantities
Certificate: EN 10204 3.1, impact test for LF2`,
    check: [
      'LF2 boxes: impact results are on the certificate, and the stamp says LF2, not A105.',
      'RTJ pieces: the groove is protected and free of rust.',
      'Schedule: the bore matches your pipe, Sch 80 or Sch 160.',
    ],
    src: ['b165', 'a105'],
  },
  '/products/flanges/threaded-flange-for-general-industrial/': {
    h1: 'Threaded Flanges for Plant Utilities and Machinery',
    facts: [
      ['Thread', 'NPT to ASME B1.20.1 as standard. BSP to ISO 7-1 or IS 554 if you ask.'],
      ['Sizes', 'NPS ½ to 24 in the standard. Most use is NPS ½ to 4.'],
      ['Classes', '150 and 300'],
      ['Grades', 'A105, galvanised A105, F304, F316'],
      ['Used on', 'Air, water, oil, vacuum and gas lines where welding is not allowed'],
      ['Limit', 'Not for lines that shake, or that heat and cool every day'],
    ],
    table: { type: 'T', cls: ['150'], nps: ['½', '¾', '1', '1¼', '1½', '2', '2½', '3', '4'], cols: ['od', 'bolts', 'kg', 'pcs'] },
    after: 'These are light. A hand-carried carton of 20 kg holds about 25 flanges in NPS 1, which suits courier or part-load transport.',
    bulk: ['NPT and BSP: the mistake that sends a lot back', [
      'Most GI pipe and fittings in India are BSP threaded, to IS 554. ASME threaded flanges are NPT. The two almost fit: NPS ½ and ¾ have the same 14 threads per inch, so they start by hand and then leak. Write the thread on every line.',
      'Machine builders should fix the thread, the bolt holes and the finish on one drawing and repeat it. The flange then arrives ready to fit, with the same tapping every time.',
      'For galvanised lines ask for the thread to be cut or cleaned after galvanising. Zinc in the thread stops the pipe from going home.',
    ]],
    order: `1. Threaded flange, NPS 1, Class 150, RF, thread NPT / BSPT, ASTM A105, galvanised, ASME B16.5: 500 pcs
2. Threaded flange, NPS 2, Class 150, RF, thread NPT / BSPT, ASTM A105, ASME B16.5: 200 pcs
Thread to be clean after coating: yes
Packing: cartons by size`,
    check: [
      'Try a threaded pipe end or a plug gauge in a few pieces from each box.',
      'Hand-tight fit: the pipe turns in a few threads by hand, then needs a wrench.',
      'No zinc or paint sits in the threads.',
    ],
    src: ['b165', 'npt', 'is554'],
  },
  '/products/flanges/threaded-flange-for-marine/': {
    h1: 'Threaded Flanges for Ships and Boats',
    facts: [
      ['Thread', 'NPT or BSPT. The yard decides. Ships built outside North America often have BSP.'],
      ['Used on', 'Air, fresh water, sounding pipes, deck drains and small instrument lines'],
      ['Often not allowed on', 'Fuel, seawater and high-pressure lines. The class rules set the limits.'],
      ['Grades', 'Galvanised A105, F316L'],
      ['Drilling', 'ASME, PN or JIS (5K, 10K), as the vessel is built'],
    ],
    table: { type: 'T', cls: ['150', '300'], nps: ['½', '¾', '1', '1½', '2', '3'], cols: ['od', 'kg'] },
    after: 'JIS 10K and PN 16 flanges of the same pipe size usually have different outside diameters. Measure the old flange before you order a replacement.',
    bulk: ['Spares for a vessel: order by measurement, not by name', [
      'Repair lists often say "2 inch flange" and no more. Four facts make it usable: outside diameter, bolt circle, holes, and thread. A photo with a tape measure across the flange answers most of them.',
      'A dry dock lasts a few weeks. Send the list before the vessel arrives, with the items you are sure of. Add the rest after the survey, on the same order.',
      'Hot work needs a permit on board and a gas-free tank. That is why threaded spares still have a place on ships, even where a new design would weld.',
    ]],
    order: `1. Threaded flange, 1 inch, thread BSPT / NPT, drilled to Class 150 / PN 16 / JIS 10K, ASTM A105 galvanised: 60 pcs
2. Threaded flange, 2 inch, same drilling, ASTM A182 F316L: 20 pcs
Vessel and system:
Port or yard:
Needed before (date):`,
    check: [
      'Compare one flange with the old one: put them back to back and look through the bolt holes.',
      'Run a pipe nipple into the thread by hand.',
      'Galvanising covers the edges and the bolt holes.',
    ],
    src: ['b165', 'npt'],
  },
  '/products/flanges/threaded-flange-for-water-infrastructure/': {
    h1: 'Threaded Flanges for Water and Fire Lines',
    facts: [
      ['Thread', 'BSPT for most GI pipe in India, NPT for imported equipment'],
      ['Sizes', 'NPS ½ to 4'],
      ['Material', 'A105, usually galvanised, or F304 and F316 for clean water'],
      ['Facing', 'Flat face for cast iron valves and hydrants'],
      ['Drilling', 'IS 6392, BS 10 Table E, PN 16 or Class 150'],
      ['Used on', 'Hydrant risers, pump rooms, meters and small branches'],
    ],
    table: { type: 'T', cls: ['150'], nps: ['1', '1½', '2', '2½', '3', '4'], cols: ['od', 'bc', 'bolts', 'kg'] },
    after: 'The table is ASME drilling. For BS 10 Table E or PN 16, send the valve make and model, and the holes are matched to it.',
    bulk: ['Buildings, pump rooms and hydrant lines', [
      'Count joints and not flanges: every valve has two. A hydrant riser with 20 landing valves needs 40 flanges, 40 gaskets and 40 sets of bolts.',
      'GI pipe loses its zinc where it is threaded. Ask for galvanised flanges, and paint the exposed thread after tightening.',
      'The consultant\'s drawing may say "Table E" because the fire valve maker drills to it. Check the valve catalogue before you order Class 150. The two differ in bolt circle in most sizes.',
    ]],
    order: `1. Threaded flange, NPS 3, flat face, thread BSPT, drilled to BS 10 Table E / IS 6392 / Class 150, ASTM A105, hot-dip galvanised: 100 pcs
2. Threaded flange, NPS 4, same thread, drilling and finish: 60 pcs
Valve make and model:
Site and town:`,
    check: [
      'Drilling: bolt one flange to a valve before you accept the lot.',
      'Thread: clean, with no zinc lumps.',
      'Flat face: no raised ring, if the valve is cast iron.',
    ],
    src: ['is6392', 'is554', 'b165'],
  },
};
