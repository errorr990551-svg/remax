// Buyer notes for the pages about a pressure class, a facing or a service (Class 150, high pressure, hot and cold,
// RTJ, sour service, offshore, made to drawing).
export default {
  '/products/flanges/class-150-flange-supplier/': {
    h1: 'Class 150 Flanges to ASME B16.5',
    facts: [
      ['Also written as', '150#, 150 lb, CL150 and ANSI 150. All mean the same flange.'],
      ['Sizes', 'NPS ½ to 24 to ASME B16.5, NPS 26 to 60 to ASME B16.47'],
      ['Rating in A105', '19.6 bar at 38 °C, 13.8 bar at 200 °C, 10.2 bar at 300 °C'],
      ['Raised face', '1.6 mm high'],
      ['Bolting', 'Four bolts up to NPS 3, eight from NPS 3½ to 8'],
      ['Mates with', 'ASME B16.1 Class 125 cast iron, using a flat face'],
    ],
    table: { types: ['W', 'S', 'L', 'B'], cls: ['150'], nps: ['½', '1', '2', '3', '4', '6', '8', '10', '12', '16', '20', '24'], cols: ['kg'] },
    after: 'Read across a row to see what the type costs in steel. In NPS 12 a weld neck weighs half as much again as a slip-on, and a blind is the heaviest of all.',
    bulk: ['Class 150 is where wrong drillings hide', [
      'Every country has its own low-pressure flange, and most of them look like Class 150. A site in India can hold ASME Class 150, PN 10, PN 16, IS 6392 and BS 10 Table E side by side. Before a large order, measure one flange already on site: outside diameter, bolt circle, number of holes.',
      'Class 150 lists are long and cheap per piece, so mistakes are found late. Ask for each size in its own box with a packing slip, and count on the day it arrives.',
      'If a hot water or steam line is close to the limit, compare Class 300 early. Changing the class after the valves are ordered means buying the valves twice.',
    ]],
    order: `1. Weld neck flange, NPS 4, Class 150, RF, Sch 40, ASTM A105N, ASME B16.5: 100 pcs
2. Slip-on flange, NPS 2, Class 150, RF, ASTM A105N, ASME B16.5: 250 pcs
3. Blind flange, NPS 6, Class 150, FF, ASTM A105N, ASME B16.5: 40 pcs
Bolted to cast iron anywhere? yes / no
Certificate: EN 10204 3.1
Delivery place and date:`,
    check: [
      'The stamp shows 150 and B16.5, not PN 16.',
      'Flat face and raised face pieces are packed apart.',
      'Bolt circle on one piece of each size, with a tape: NPS 4 is 190.5 mm, NPS 6 is 241.3 mm, NPS 8 is 298.5 mm.',
    ],
    src: ['b165', 'a105', 'en1092'],
  },
  '/products/flanges/high-pressure-flange-manufacturer/': {
    h1: 'High-Pressure Flanges: Class 900, 1500 and 2500',
    facts: [
      ['Sizes', 'NPS ½ to 24 in Class 900 and 1500, NPS ½ to 12 in Class 2500'],
      ['Types', 'Weld neck and blind in every size. Socket weld in small sizes, up to Class 1500.'],
      ['Facing', 'RTJ on most specifications, or raised face 6.4 mm high'],
      ['Studs', 'ASTM A193 B7, A320 L7 for cold lines, B16 for hot ones'],
      ['Pipe wall', 'Sch 160, XXS or a calculated wall. State it in mm.'],
      ['Tests to add', 'Ultrasonic test, impact test, hardness of the groove'],
    ],
    table: { type: 'W', cls: ['900', '1500', '2500'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg', 'bolts'], sch: '160' },
    after: 'Weights are worked out for a Sch 160 bore. A thicker pipe wall makes the flange a little heavier.',
    bulk: ['The heaviest line on the list decides the delivery date', [
      'A Class 1500 weld neck in NPS 12 starts as a forging of well over 300 kg. It needs a large press, a long heat treatment and an ultrasonic test before anyone machines it. Mark the two or three heaviest items in your list and ask for their date first.',
      'Tell the forge how the bolts will be tightened. Hydraulic tensioners need about one stud diameter of extra thread above the nut. Standard-length studs then have to be bought again.',
      'Keep the test pressure in mind. Flanges are proof-tested with the line, not alone. If the line test is above 1.5 times the flange rating at 38 °C, change the class or the test.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 1500, RTJ, bore to suit 168.3 mm OD x 18.26 mm wall (Sch 160), ASTM A105N, ASME B16.5: 12 pcs
2. Blind flange, NPS 4, Class 2500, RTJ, ASTM A182 F22 Class 3, ASME B16.5: 6 pcs
Design pressure and temperature:
Bolts tightened by: torque wrench / hydraulic tensioner
Tests: UT on every forging, hardness at the groove
Certificate: 3.1 / 3.2`,
    check: [
      'Ultrasonic report for every heavy forging, listed by heat and piece number.',
      'Ring number on the rim, and a clean groove under the cover.',
      'Bore against your pipe: at these walls a few millimetres change the weld preparation.',
      'Lifting plan ready before the truck comes. As a guide, nothing over 25 kg is a hand lift.',
    ],
    src: ['b165', 'tension', 'sp44'],
  },
  '/products/flanges/high-temperature-cryogenic-flange/': {
    h1: 'Flanges for High Temperature and Cryogenic Service',
    facts: [
      ['Down to −196 °C', 'ASTM A182 F304L and F316L'],
      ['Down to −46 °C', 'ASTM A350 LF2 Class 1, impact tested'],
      ['Up to about 425 °C', 'A105 for long service'],
      ['Up to about 590 °C', 'F11 and F22, and F91 for modern steam lines'],
      ['Above that', 'F304H, F316H, F321H and F347H'],
      ['Type', 'Weld neck, because the joint heats and cools'],
    ],
    ratings: { cls: '300', temps: [38, 200, 300, 400, 450, 500, 538], groups: [['1.1', 'A105, LF2'], ['1.9', 'F11 Cl. 2'], ['1.10', 'F22 Cl. 3'], ['1.15', 'F91'], ['2.1', 'F304H']] },
    after: 'By 500 °C a Class 300 flange in A105 has lost about three quarters of its rating, while F91 keeps more than half. That is why a hot line often moves to a better steel and not to a higher class.',
    bulk: ['Hot jobs and cold jobs need different papers', [
      'For a hot line, the certificate must show the heat treatment: temperature, time and cooling. For a cold line it must show the impact test: temperature, three energy values and the size of the test bar. A certificate that says only "conforms" is not enough for either.',
      'Air separation, LNG and liquid nitrogen plants often need the flanges cleaned for oxygen: free of oil, checked, and sealed in bags. That is a separate operation with its own rules, so put it on the order. An oiled flange cannot go into an oxygen line.',
      'Check the studs with the flanges. B7 studs weaken on hot lines, where B16 is used, and become brittle on very cold ones, where L7 or stainless B8 is used.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 300, RF, Sch 40S, ASTM A182 F304L, ASME B16.5, impact tested at -196 °C: 30 pcs
2. Weld neck flange, NPS 8, Class 600, RF, Sch 80, ASTM A182 F91, ASME B16.5: 16 pcs
Design temperature, highest and lowest:
Oxygen cleaning and bagging: yes / no
Certificate: EN 10204 3.1 with heat treatment / impact results`,
    check: [
      'Impact results: the test temperature is at or below your design temperature.',
      'Oxygen-clean flanges: the bag is sealed and labelled. Do not open it in the store.',
      'F91: hardness between 190 and 248 HBW.',
      'H grades: carbon is on the certificate at 0.04% or more.',
    ],
    src: ['b165', 'a182', 'oxygen'],
  },
  '/products/flanges/rtj-face-flange-manufacturer/': {
    h1: 'RTJ Flanges: Ring Type Joint Face',
    facts: [
      ['Standard', 'Grooves to ASME B16.5 and B16.47, rings to ASME B16.20'],
      ['Classes', '150 to 2500. Most use starts at Class 600 or 900.'],
      ['Ring types', 'R (oval or octagonal) and RX, which seals tighter as the pressure rises'],
      ['Groove finish', '1.6 µm Ra or smoother on the side walls'],
      ['Rule', 'The ring is softer than the groove, and a new ring goes in each time'],
      ['Marking', 'The ring number, such as R45, on the rim'],
    ],
    rings: { cls: ['300', '600', '900', '1500', '2500'], nps: ['1', '1½', '2', '3', '4', '6', '8', '10', '12'] },
    after: 'Two flanges with the same ring number do not always bolt together. NPS 6 takes R45 in Class 300, 600 and 900, but each class has its own bolt circle.',
    bulk: ['Order the rings with the flanges', [
      'A flange delivery without rings stops the site on the first joint. Plan one ring per joint for the first assembly, one for the hydrotest if the joint is opened after it, and a few spares of each number.',
      'Oval rings seat in a line and forgive a little. Octagonal rings touch over a wider band and are the usual choice for new flanges. An old groove with a round bottom takes only an oval ring. Pick one for the whole project so the store does not mix them.',
      'The groove is the part that gets hurt. A dent from a chain or a lifting hook across the side wall is a leak. Ask for a plastic or plywood cover on every RTJ face, and leave it on until the joint is made up.',
    ]],
    order: `1. Weld neck flange, NPS 4, Class 900, RTJ (R37), Sch 80, ASTM A105N, ASME B16.5: 40 pcs
2. Rings for item 1: R37, octagonal, soft iron, 90 HB max, ASME B16.20: 30 pcs (quote if you can supply)
Groove hardness to be reported: yes / no
Face covers: yes
Certificate: EN 10204 3.1`,
    check: [
      'Drop a new ring into the groove. It should sit on the side walls and not on the bottom.',
      'Run a fingernail across the side walls. It should not catch.',
      'R number on the rim, on the ring and on the order: all three the same.',
    ],
    src: ['b165', 'b1620', 'twi_rtj'],
  },
  '/products/flanges/rtj-flange-ring-type-joint-for-petrochemical/': {
    h1: 'RTJ Flanges for Refineries and Petrochemical Plants',
    facts: [
      ['Used on', 'Hydrogen, reactor feed and effluent, high-pressure ethylene, hot cyclic lines'],
      ['Classes', '300 to 2500'],
      ['Flange grades', 'F11, F22, F91, F321, F347 and A105'],
      ['Ring grades', 'F5 for chrome-moly, soft iron for carbon steel, 304, 316 or 347 for stainless'],
      ['Extra checks', 'PMI, groove hardness, dye penetrant test of the groove'],
      ['Alternative', 'Raised face with a spiral wound or kammprofile gasket, if the specification allows it'],
    ],
    table: { type: 'W', cls: ['600', '1500'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg', 'ring'], sch: '80', density: 7.85 },
    after: 'The ring number changes with the class in most sizes. Put it on the order next to the size, and a wrong class shows up on paper and not on the scaffold.',
    bulk: ['Cracks in old grooves: buying flanges for a revamp', [
      'Stainless and alloy grooves on hot hydrogen lines can crack at the bottom corner after years of heating and cooling. Plants find this at a shutdown, when there is no time to forge a replacement. Look at the last inspection report and order spare flanges for the joints that were ground or welded.',
      'Reactor nozzles are often not B16.5 flanges, even if they look close. Measure the bolt circle and the groove, or send the vessel drawing, before you order the mating flange.',
      'Agree the ring hardness and the groove hardness on the same page. A stainless ring at 160 HB in a stainless groove at 170 HB leaves almost no margin.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 1500, RTJ (R46), Sch 160, ASTM A182 F22 Class 3, ASME B16.5: 10 pcs
2. Weld neck flange, NPS 3, Class 600, RTJ (R31), Sch 80S, ASTM A182 F347, ASME B16.5: 24 pcs
Rings: F5 for item 1, 347 for item 2, 2 spares per joint (quote if you can supply)
Groove: hardness and dye penetrant test, reported
Unit and shutdown date:`,
    check: [
      'PMI on the flange and on the ring. F5 and soft iron rings look alike once they are plated.',
      'Dye penetrant report for each groove, if ordered.',
      'Hardness of ring and groove side by side: the ring is the lower number.',
    ],
    src: ['b165', 'b1620', 'a182'],
  },
  '/products/flanges/rtj-flange-ring-type-joint-for-oil-and-gas/': {
    h1: 'RTJ Flanges for Oil and Gas Lines',
    facts: [
      ['Used on', 'Flowlines, manifolds, gas compression, gas injection and pig traps'],
      ['Classes', '600 to 2500'],
      ['Flange grades', 'A105N, A350 LF2 Class 1, F316L, F51 and F53'],
      ['Rings', 'Soft iron, low-carbon steel, 316 or alloy 625, R or RX'],
      ['Wellhead side', 'API 6A flanges are another standard. Ask for the API flange type before you order the mating one.'],
      ['Studs', 'B7 or L7. B7M or L7M where the line is sour.'],
    ],
    table: { type: 'W', cls: ['900', '2500'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg', 'ring', 'bolts'], sch: '160' },
    after: 'In NPS 3 a Class 900 flange takes ring R31 and a Class 1500 flange takes R35. If a drawing shows the size without the class, the ring number tells you which one it is.',
    bulk: ['ASME class or API pressure rating?', [
      'Well pads mix two systems. ASME says Class 1500, API says 5,000 psi. Some sizes share a bolt pattern and a ring, but the steel, the bore and the rating are not the same. Write the full standard on each line, and let your engineer approve any joint between the two.',
      'Gas lines get cold when they are blown down. One LF2 item for the whole list is often simpler than A105 on some lines and LF2 on others, and the store then keeps one spare, not two.',
      'Remote sites work from a kit for each joint: flange pair, ring, studs and nuts, all in one box with the line number. Decide at the enquiry stage who makes up the kits, because packing by joint takes time.',
    ]],
    order: `1. Weld neck flange, NPS 3, Class 1500, RTJ (R35), Sch 160, ASTM A350 LF2 Class 1, ASME B16.5: 30 pcs
2. Blind flange, NPS 6, Class 900, RTJ (R45), ASTM A350 LF2 Class 1, ASME B16.5: 8 pcs
Service: sweet / sour. If sour: hardness to NACE MR0175
Pack by joint: yes / no. Line numbers:
Certificate: EN 10204 3.1 with impact test at -46 °C`,
    check: [
      'Trial fit: put one pair and its ring together on the floor before the boxes go to site.',
      'Impact values for each LF2 heat.',
      'Grooves are oiled, not rusty, and still covered.',
    ],
    src: ['b165', 'b1620', 'nace'],
  },
  '/products/flanges/sour-service-nace-flange/': {
    h1: 'NACE Flanges for Sour (H2S) Service',
    facts: [
      ['Oil and gas production', 'NACE MR0175 / ISO 15156'],
      ['Refineries', 'NACE MR0103 / ISO 17945'],
      ['A105 forgings', '187 HBW maximum under ISO 15156-2'],
      ['Other carbon and low-alloy steel', '22 HRC maximum and less than 1% nickel'],
      ['Usual grades', 'A105N, A350 LF2, A694 F52 to F65, F316L, F51'],
      ['Studs and nuts', 'A193 B7M or A320 L7M with 2HM or 7M nuts'],
      ['Certificate', 'EN 10204 3.1 that names the NACE standard and prints the hardness'],
    ],
    table: { type: 'W', cls: ['300', '600', '900'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg'], sch: '80' },
    after: 'Sour service does not change the size or the weight. It changes the heat treatment, the hardness test and the certificate.',
    bulk: ['Buying sour service flanges in quantity', [
      'Do not order "A105 / NACE" by the box and "A105" by the box to the same store. The two look identical and get mixed. Some buyers order the whole project to NACE, because the extra hardness tests cost less than one wrong flange in the line.',
      'Say how many flanges have to be hardness tested. One test per heat is common. Critical lines ask for every piece. The difference shows in the price and in the days, so it belongs in the enquiry and not in the purchase order.',
      'Ask for the hardness as a number in HBW with the limit beside it. "NACE compliant" without a value cannot be checked by your inspector.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 600, RF, Sch 80, ASTM A105N, 187 HBW max, NACE MR0175 / ISO 15156, ASME B16.5: 40 pcs
2. Blind flange, NPS 4, Class 600, RF, ASTM A350 LF2 Class 1, NACE MR0175 / ISO 15156, ASME B16.5: 16 pcs
Hardness test: one per heat / every piece, values in HBW on the certificate
Studs, A193 B7M with A194 2HM nuts: quote if you can supply
Service: H2S __ ppm at __ bar, __ °C, chlorides __ mg/l`,
    check: [
      'Hardness: 187 HBW or less for A105, printed for each heat.',
      'Nickel: below 1% on the certificate for carbon and low-alloy steel.',
      'Heat treatment: normalised, or normalised and tempered, in words.',
      'Edition: the certificate names MR0175 / ISO 15156 or MR0103, not just "NACE".',
      'Spot-check two or three flanges with a portable hardness tester. Grind off the paint and the scale first.',
    ],
    src: ['nace', 'emerson', 'a105hb', 'a350', 'iso15156_3', 'b7m'],
  },
  '/products/flanges/subsea-offshore-flange-manufacturer/': {
    h1: 'Flanges for Offshore Platforms, FPSOs and Subsea Piping',
    facts: [
      ['Topsides piping', 'ASME B16.5 and B16.47, the same sizes as on land'],
      ['Compact flanges', 'ISO 27509, a different and lighter design. State it if your drawing shows one.'],
      ['Seawater grades', 'F53, F55 and F51 or F60'],
      ['Hydrocarbon grades', 'LF2, F51, F316L and alloy 625'],
      ['Certificate', '3.1 for most items, 3.2 for critical ones'],
      ['Extra tests', 'Ferrite, corrosion test, impact test, UT, hardness'],
    ],
    table: { type: 'W', cls: ['150', '300', '600'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg'], density: 7.8, what: 'duplex steel' },
    after: 'Every kilogram on a platform has to be lifted there and then carried for its whole life. Ask your designer if the class can come down before you ask us for a price.',
    bulk: ['Offshore orders are won or lost on paperwork', [
      'Send the material data sheet with its revision number, not only the grade. The sheet sets the test piece, the ferrite range, the corrosion test temperature and the impact energy. A quote made from "F53" alone will be wrong.',
      'Some operators only accept steel mills and forges they have approved. Check that list before you plan any supplier into the job, us included.',
      'Packages for the west and east coast fields pass through a fabrication yard first. Name the yard, its receiving inspection and the storage time. Super duplex is best kept indoors, wrapped, and away from grinding work.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 150, RF, Sch 10S, ASTM A182 F53 (S32750), ASME B16.5, to material data sheet no. __ rev. __: 40 pcs
2. Weld neck flange, NPS 4, Class 600, RTJ, Sch 80S, ASTM A182 F51/F60, ASME B16.5, same data sheet: 24 pcs
Certificate: 3.2 by __
Hold points for inspection:
Fabrication yard and date needed:`,
    check: [
      'Data sheet revision on the certificate is the one you sent.',
      'Corrosion test: temperature, hours, weight loss and a photo of the test piece.',
      'Traceability: heat, heat treatment batch and piece number lead back to one furnace chart.',
      'Packing: wrapped, on wood, with no carbon steel touching.',
    ],
    src: ['iso27509', 'b165', 'twi', 'a182'],
  },
  '/products/flanges/custom-special-flange-manufacturer/': {
    h1: 'Custom and Special Flanges Made to Your Drawing',
    facts: [
      ['Basis', 'Your drawing, a sample flange or a sketch with dimensions'],
      ['Usual reasons', 'Old or imported equipment, vessel nozzles, spacers, two standards on one flange'],
      ['Materials', 'Carbon, stainless, chrome-moly, duplex and nickel alloy'],
      ['Rating', 'Set by your designer. A flange outside B16.5 has no class of its own.'],
      ['Approval', 'Drawing signed before machining, and a first piece check on repeat parts'],
      ['Certificate', 'EN 10204 3.1, or 3.2 if you ask'],
    ],
    custom: {
      title: 'Quick weight of a round flange or blank',
      head: ['Step', 'Example: 400 mm OD, 200 mm bore, 40 mm thick, carbon steel'],
      rows: [
        ['Solid disc', '0.785 × 40 cm × 40 cm × 4 cm × 7.85 g = 39,440 g, or about 39 kg'],
        ['Take off the bore', '0.785 × 20 cm × 20 cm × 4 cm × 7.85 g = 9,860 g, or about 10 kg'],
        ['Finished weight', 'About 29.6 kg, before bolt holes'],
        ['Other metals', 'Use 8.0 for stainless, 7.8 for duplex, 8.44 for alloy 625'],
      ],
    },
    after: 'The forging is heavier than the finished piece, because steel is left on every side for machining. On a small flange that can add a quarter or more.',
    bulk: ['From one old flange to a repeat order', [
      'No drawing? Measure the flange like this. Outside diameter. Bore. Thickness at the rim. Distance across two opposite bolt holes, from centre to centre. Hole diameter and count. Height and diameter of the raised face. Photograph it with a ruler in the picture.',
      'For repeat parts, pay for one good first piece. It is made, measured against the drawing and approved. The rest of the lot follows the same set-up, and later orders can quote the drawing number alone.',
      'Tolerances cost money. Put tight ones only where a gasket or a bearing sits, and leave the rest to the general tolerance on the drawing. A drawing with ±0.05 mm on every dimension can double the machining and gain nothing.',
    ]],
    order: `1. Special flange to drawing no. __ rev. __, material ASTM __, quantity __ pcs
If there is no drawing: OD __, bore __, thickness __, __ holes of __ mm on __ mm PCD, face type __
Mates with: make and model of the machine or valve
Design pressure and temperature:
First piece approval before the lot: yes / no`,
    check: [
      'Inspection report: every dimension on the drawing has a measured value beside it.',
      'Trial fit on the machine before the old flange is scrapped.',
      'Drawing number and revision are stamped or tagged on each piece.',
    ],
    src: ['b165', 'en1092'],
  },
};
