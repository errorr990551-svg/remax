// Buyer notes for the weld neck flange pages: facts, weights, buying in quantity, an order line and arrival checks.
// Engineering statements follow the cited standards; company statements follow content-plan/FACTS.md.
export default {
  '/products/flanges/weld-neck-flange-for-petrochemical/': {
    h1: 'Weld Neck Flanges for Petrochemical Plants',
    facts: [
      ['Standard', 'ASME B16.5 up to NPS 24, ASME B16.47 Series A or B from NPS 26 to 60'],
      ['Piping code', 'ASME B31.3, process piping'],
      ['Classes', '150 to 2500. The line list fixes the class, not the operating pressure.'],
      ['Facing', 'Raised face up to Class 600 on most lines. RTJ on hydrogen and high-pressure lines.'],
      ['Grades', 'A105N, A350 LF2, A182 F11, F22, F321, F347, F304L, F316L and F51'],
      ['Bore', 'Machined to the schedule of your pipe'],
    ],
    table: { type: 'W', cls: ['150', '300', '600'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg'] },
    after: 'Going from Class 300 to Class 600 nearly doubles the weight at NPS 6. Check the class on the biggest sizes first, because that is where a wrong class costs most in steel and freight.',
    bulk: ['Ordering for a project or a shutdown', [
      'Split the list by material before you split it by size. Each alloy is its own set of heats, tests and certificates, and the alloy forgings decide the delivery date. Carbon steel can leave first while F22 or F321 is still being forged.',
      'Ask for one heat per size and grade where the quantity allows it. Fewer heats mean fewer certificates to review and fewer PMI readings to match on site.',
      'Flanges for coastal plants such as Dahej, Hazira, Jamnagar and Paradip can lie in the open for months before the spools are made. Ask for rust-preventive oil on carbon steel, covers on the faces and bevels, and crates that keep the flanges off the ground.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 300, RF, Sch 40, ASTM A105N, ASME B16.5: 60 pcs
2. Weld neck flange, NPS 4, Class 600, RTJ, Sch 80, ASTM A182 F22 Class 3, ASME B16.5: 24 pcs
Certificate: EN 10204 3.1, heat number on every flange
PMI: every alloy flange
Plant and town:
Needed on site by:`,
    check: [
      'Bore: measure it and compare it with the inside diameter of your pipe, not with the outside.',
      'Bevel: the weld end has no dents, and the 37½° bevel is clean all the way round.',
      'Alloy grades: take a PMI reading on F11, F22, F321 and F347 before they go into the same store as carbon steel. They look alike.',
      'Face: no scratch runs across the gasket area from the bore to the edge.',
    ],
    src: ['b165', 'b1647', 'a182'],
  },
  '/products/flanges/weld-neck-flange-for-power-generation/': {
    h1: 'Weld Neck Flanges for Power Plants',
    facts: [
      ['Standard', 'ASME B16.5 up to NPS 24, B16.47 above'],
      ['Piping code', 'ASME B31.1. Steam and feed lines in India also fall under the boiler regulations.'],
      ['Classes', '150 and 300 on auxiliary lines, 600 to 2500 on main steam and feedwater'],
      ['Grades', 'A105, A182 F11 Class 2, F22 Class 3 and F91'],
      ['Bore', 'Often to an exact inside diameter, because high-pressure steam pipe is heavier than the standard schedules'],
      ['Heat treatment', 'F91: normalised and tempered, with the temperatures on the certificate'],
    ],
    table: { type: 'W', cls: ['600', '900', '1500'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg', 'bolts'] },
    after: 'NPS 2 flanges are identical in Class 900 and Class 1500. ASME B16.5 uses the Class 1500 sizes for both, so one item can cover both classes in your store.',
    bulk: ['F91 and boiler certificates: settle both before the order', [
      'ASTM A182 gives F91 a hardness window of 190 to 248 HBW. A flange below it was probably not heat treated properly, and its life in hot steam is shorter. Ask for a hardness reading on every F91 flange, not one per heat.',
      'A flange on a steam line covered by the Indian boiler regulations needs a certificate of manufacture and test, signed by the maker and by an inspecting authority while the flanges are being made. Since the 2026 regulations it is Form IV (Part D). Older specifications call it Form III-C. Because it is signed during manufacture, it has to be agreed before the work starts. Write it on the enquiry, and the quote will say if we can supply with it.',
      'For an overhaul, order the flanges with the pipe. If the flange bore and the pipe bore do not match, the welder has to taper one of them on site, and on F91 that means another heat treatment to plan.',
    ]],
    order: `1. Weld neck flange, NPS 8, Class 1500, RTJ, bore __ mm to suit pipe __ mm OD x __ mm wall, ASTM A182 F91, ASME B16.5: 12 pcs
2. Weld neck flange, NPS 6, Class 600, RF, Sch 80, ASTM A182 F22 Class 3, ASME B16.5: 30 pcs
Certificate: EN 10204 3.1 with heat treatment and hardness of each F91 flange
Boiler certificate, Form IV (Part D), formerly III-C: yes / no
Unit and outage date:`,
    check: [
      'Hardness: spot-check F91 with a portable tester and compare it with the certificate.',
      'Grade stamp: F11, F22 and F91 flanges look the same. Keep them on separate racks and mark them with paint.',
      'Bore: measure the inside diameter at two places at right angles.',
      'Certificate: the heat treatment temperatures are printed, not just the word "normalised".',
    ],
    src: ['b165', 'a182', 'ibr', 'act'],
  },
  '/products/flanges/alloy-weld-neck-flange-manufacturer/': {
    h1: 'Alloy Steel Weld Neck Flanges: F5, F9, F11, F22 and F91',
    facts: [
      ['Material standard', 'ASTM A182. The class matters: F11 Class 2 and F22 Class 3 are the usual pipe flange classes.'],
      ['Dimensions', 'ASME B16.5 up to NPS 24, B16.47 above'],
      ['Pipe that goes with it', 'ASTM A335 P5, P9, P11, P22 and P91'],
      ['Facing', 'Raised face, or RTJ with a ring softer than the groove'],
      ['Heat treatment', 'Annealed, or normalised and tempered, as A182 allows for the grade'],
      ['Test to add', 'PMI on every flange'],
    ],
    table: { type: 'W', cls: ['300', '600', '900'], nps: ['1', '2', '3', '4', '6', '8', '10'], cols: ['kg'], what: 'chrome-moly steel' },
    after: 'Steel makers and forge shops work in heats. Two sizes in F22 are easier to supply than one size in F22 and one in F9, because they can come from the same steel.',
    bulk: ['What moves the price and the date of an alloy order', [
      'The grade sets the wait. F11 and F22 bar is easier to find. F5, F9 and F91 are usually bought for the order, so a small quantity can take as long as a large one. If your line list has three F9 flanges, ask early.',
      'Write the class of the grade. A182 lists F11 in Classes 1, 2 and 3 with different strengths, and F22 in Classes 1 and 3. A quote for "F11" alone can come back for the wrong one.',
      'Add spare flanges to the first order. One extra F91 flange later means a new heat, a new certificate and the same machine set-up for one piece.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 600, RF, Sch 80, ASTM A182 F22 Class 3, ASME B16.5: 20 pcs
2. Weld neck flange, NPS 4, Class 300, RF, Sch 40, ASTM A182 F11 Class 2, ASME B16.5: 40 pcs
PMI: 100%, readings on the report
Certificate: EN 10204 3.1 with heat treatment and hardness
Spares: 1 extra per size`,
    check: [
      'PMI report: chromium and molybdenum are listed for each piece or each heat you asked for.',
      'Stamp: the grade and its class, such as F22 CL.3, are readable and match the certificate.',
      'Hardness: on the certificate for every heat.',
      'Weld end: no colour or scale left on the bevel from the heat treatment.',
    ],
    src: ['a182', 'b165'],
  },
  '/products/flanges/ss316-weld-neck-flange-manufacturer/': {
    h1: 'SS 316 and 316L Weld Neck Flanges',
    facts: [
      ['Material standard', 'ASTM A182 F316, F316L, or both on one certificate (F316/F316L)'],
      ['Dimensions', 'ASME B16.5 up to NPS 24, B16.47 above'],
      ['Schedules', '5S, 10S, 40S and 80S are the stainless pipe schedules'],
      ['Facing', 'Raised face with the serrated finish, or a smooth finish if you ask'],
      ['Condition', 'Solution annealed, then pickled and passivated or machined all over'],
      ['Test to add', 'PMI, to prove the molybdenum that separates 316 from 304'],
    ],
    table: { type: 'W', cls: ['150', '300'], nps: ['1', '2', '3', '4', '6', '8', '10', '12'], cols: ['kg', 'pcs'], density: 8, what: 'stainless steel' },
    after: 'Stainless is about 2% heavier than carbon steel for the same flange, so a carbon steel weight chart gives a small error on freight.',
    bulk: ['Why dual-certified 316/316L is worth asking for', [
      'F316 has the higher pressure rating. F316L has the low carbon that keeps welds safe from corrosion. Many mills melt steel that meets both, and the certificate can then say F316/F316L. You can use the 316 rating and still weld it like 316L, and your store holds one item in place of two.',
      'Nickel and molybdenum prices move every month, and stainless quotes follow them. That is why a stainless quote is often valid for a shorter time than a carbon steel one. Send the full quantity at once if you can.',
      'Keep stainless apart from carbon steel from the first day. Steel slings, grinding dust from the next bay and unpainted racks all leave rust marks. Ask for plastic face covers and wooden crates with no loose steel strapping on the flanges.',
    ]],
    order: `1. Weld neck flange, NPS 4, Class 150, RF, Sch 10S, ASTM A182 F316/F316L dual certified, ASME B16.5: 80 pcs
2. Weld neck flange, NPS 2, Class 300, RF, Sch 40S, ASTM A182 F316/F316L dual certified, ASME B16.5: 120 pcs
Certificate: EN 10204 3.1
PMI: yes, one reading per heat / every piece`,
    check: [
      'Molybdenum: a PMI gun should read at least 2%. A reading near zero means the flange is 304.',
      'Certificate: carbon 0.030% or lower if you ordered 316L.',
      'Bore: Sch 10S and Sch 40S flanges of one size have the same outside. Only the bore tells them apart.',
      'Surface: no rust spots or strap marks.',
    ],
    src: ['a182', 'b165'],
  },
  '/products/flanges/weld-neck-flange-manufacturer-mumbai/': {
    h1: 'Weld Neck Flange Manufacturer in Mumbai',
    facts: [
      ['Works', 'Mumbai, under ISO 9001:2015'],
      ['Range', 'NPS ½ to 24 to ASME B16.5, NPS 26 to 60 to ASME B16.47'],
      ['Classes', '150 to 2500'],
      ['Materials', 'Carbon, low-temperature, chrome-moly, stainless, duplex and nickel alloy'],
      ['Papers', 'GST invoice, EN 10204 3.1 certificate, inspection reports you asked for'],
      ['Inspection', 'At the Mumbai works, by you or by an agency you name'],
    ],
    table: { type: 'W', cls: ['150', '300'], nps: ['2', '4', '6', '8', '10', '12', '16', '20', '24'], cols: ['kg', 'pcs'] },
    after: 'A small pickup truck carries roughly a tonne, so the last column shows about how many flanges make one trip across the city.',
    bulk: ['What a local supplier changes for a Maharashtra buyer', [
      'Your inspector can see the flanges before they are packed. For a plant in Chembur, Taloja, Patalganga or Tarapur that is a day trip, not a flight. Fix the stage you want to see: material, machining or final.',
      'Goods sold within Maharashtra carry CGST and SGST. Goods for another state carry IGST. The total rate is the same, but put the right delivery address on the enquiry so the invoice is raised correctly.',
      'For a shutdown list, agree the split in writing: which lines go first, and which can wait for the next lot. A weld neck in A105 and one in F22 will not be ready on the same day.',
    ]],
    order: `1. Weld neck flange, NPS 8, Class 150, RF, Sch 40, ASTM A105N, ASME B16.5: 50 pcs
2. Weld neck flange, NPS 26, Class 150, RF, bore __ mm, ASTM A105N, ASME B16.47 Series A: 6 pcs
Inspection: at your Mumbai works, final stage
Delivery address and GSTIN state:
First lot needed by:`,
    check: [
      'Count by size and schedule before the vehicle leaves. Sch 40 and Sch 80 flanges of one size look the same from outside.',
      'Each crate has its own packing slip.',
      'The heat numbers on the flanges are the ones on the certificate you were sent.',
    ],
    src: ['b165', 'b1647'],
  },
  '/products/flanges/weld-neck-flange-for-marine/': {
    h1: 'Weld Neck Flanges for Ships and Marine Piping',
    facts: [
      ['Standards', 'ASME B16.5, or EN 1092-1 Type 11 where the yard works in PN'],
      ['Rules above the standard', 'The class society and the ship\'s piping specification'],
      ['Grades', 'A105 and LF2, F316L for cargo lines, F51 and F53 for seawater, copper nickel where the design uses it'],
      ['Facing', 'Raised face steel to steel, flat face against bronze or cast iron valves'],
      ['Certificate', 'EN 10204 3.1, or 3.2 signed by the class society\'s surveyor'],
      ['Protection', 'Paint, galvanising or bare, stated on the order'],
    ],
    table: { type: 'W', cls: ['150', '300'], nps: ['2', '3', '4', '6', '8', '10', '12', '14'], cols: ['od', 'kg'] },
    after: 'On a ship the outside diameter matters as much as the class. Two flanges side by side in a pipe tunnel need room for both rims and a spanner.',
    bulk: ['Ordering for a yard or a refit', [
      'Name the class society at the enquiry stage. A 3.2 certificate means the surveyor sees the material or the tests while the flanges are being made. After dispatch it is too late.',
      'Say PN or Class for every line. A vessel can have PN or JIS flanges on its own piping and Class 150 on a cargo or process skid, and these patterns do not match in most sizes.',
      'For a refit, measure the old flange before you order: outside diameter, bolt circle, number of holes and hole size. Send the four numbers. They identify the standard even when the drawing is lost.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 150, RF, Sch 40S, ASTM A182 F316L, ASME B16.5: 24 pcs
2. Weld neck flange, DN 100, PN 16, Type 11, facing B1, wall __ mm, P250GH, EN 1092-1: 40 pcs
Class society and certificate: 3.1 / 3.2 by
Vessel or hull number:
Yard or port of delivery:`,
    check: [
      'The surveyor\'s stamp is on the flanges and on the 3.2 certificate, and the numbers match.',
      'PN and Class flanges are packed apart and labelled.',
      'Galvanised flanges: the bolt holes still take the bolt, because zinc makes the hole smaller.',
    ],
    src: ['b165', 'en1092'],
  },
  '/products/flanges/weld-neck-flange-for-oil-and-gas/': {
    h1: 'Weld Neck Flanges for Oil and Gas',
    facts: [
      ['Standards', 'ASME B16.5, B16.47, and MSS SP-44 for pipelines'],
      ['Pipeline grades', 'ASTM A694 F42 to F70, matched to API 5L pipe'],
      ['Plant grades', 'A105N, A350 LF2 Class 1, A182 F316L, F51'],
      ['Facing', 'RF to Class 600, RTJ from Class 900 on most specifications'],
      ['Wall match', 'High-strength pipe is thin. Give the pipe wall in mm, not only the schedule.'],
      ['Extra tests', 'UT, impact test, hardness for sour service'],
    ],
    table: { type: 'W', cls: ['600', '900'], nps: ['4', '6', '8', '10', '12', '16', '20', '24'], cols: ['kg', 'bolts'] },
    after: 'At NPS 24 a Class 900 weld neck weighs about three quarters of a tonne. Flanges this size need lifting lugs or slings at both ends, so tell the receiving yard before the truck arrives.',
    bulk: ['High-strength pipe: the detail that holds up pipeline orders', [
      'A pipeline in X60 or X70 is often thinner than Sch 40, above all in the large sizes. If the flange is a lower-strength steel, its hub has to be thicker than the pipe at the weld, and the bore is then taper-machined to meet it. Send the pipe outside diameter, wall and grade with the flange size.',
      'Order the flanges, the blinds and the monolithic or insulating joints to one flange standard. B16.47 Series A and Series B do not bolt together, and large valves are usually Series A.',
      'For ONGC, GAIL and city gas projects the tender names the specification and the inspection agency. Attach those pages. They decide the tests, and the tests decide the date.',
    ]],
    order: `1. Weld neck flange, NPS 12, Class 600, RF, to suit pipe 323.9 mm OD x 9.5 mm wall, API 5L X60, flange ASTM A694 F60, ASME B16.5: 16 pcs
2. Weld neck flange, NPS 4, Class 900, RTJ, Sch 80, ASTM A350 LF2 Class 1, ASME B16.5: 40 pcs
Service: sweet / sour (NACE MR0175)
Tests: UT, impact at -46 °C, hardness
Third-party agency:`,
    check: [
      'Bore and taper: measure the weld end, not only the bore at the face.',
      'Impact test results: temperature and three energy values for each LF2 or A694 heat.',
      'RTJ grooves: the R number is stamped on the rim, and the groove has no rust.',
      'Hardness readings are on the certificate if the order said NACE.',
    ],
    src: ['b165', 'sp44', 'b1647'],
  },
};
