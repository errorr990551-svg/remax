// Buyer notes for the two pages about where the flanges are made and sent.
export default {
  '/products/flanges/flanges-manufacturer-mumbai/': {
    h1: 'Flange Manufacturer in Mumbai',
    facts: [
      ['Company', 'Remax Forge & Fittings, founded by Revaram Purohit, led by Vikas Purohit'],
      ['Works and dispatch', 'Mumbai'],
      ['Quality system', 'ISO 9001:2015'],
      ['Registrations', 'GST and MSME Udyam'],
      ['Sizes', 'NPS ½ to 24 to ASME B16.5, NPS 26 to 60 to ASME B16.47'],
      ['Certificate', 'EN 10204 3.1, and 3.2 when you name an inspection agency'],
    ],
    table: { types: ['W', 'S', 'B'], cls: ['150'], nps: ['1', '2', '3', '4', '6', '8', '10', '12', '16', '20', '24'], cols: ['pcs'] },
    after: 'Use it to plan a truck. Ten tonnes is about 1,280 slip-on flanges in NPS 6, but only about 54 blinds in NPS 24. Weight fills the truck long before space does.',
    bulk: ['Five things to look at in any flange works, ours included', [
      'Raw material: bars on the rack carry a heat number in paint or on a tag. Ask for one certificate and find its bar.',
      'Heat treatment: ask to see a furnace chart for a recent batch, with the date and the temperature on it. A works without its own furnace should show you the report of the one it uses.',
      'Gauges: calipers, gauges and hardness testers have a calibration sticker with a date that has not passed.',
      'Rejected parts: there is a marked place for them, and there are parts in it. A shop with no rejects is not checking.',
      'Finished flanges: pick any one from a box and ask for its certificate. The heat number on the steel, the paper and the packing list should be the same.',
    ]],
    order: `Flange list attached: type, NPS, class, face, schedule, grade, quantity for each line
Standard: ASME B16.5 / B16.47 Series A or B
Certificate: EN 10204 3.1 / 3.2 by __
Inspection at Mumbai works: material / machining / final
Delivery place, state and GSTIN state:
First lot needed by, last lot needed by:`,
    check: [
      'Boxes against the packing list before you sign the transport receipt.',
      'One flange from each box against the certificate.',
      'Damage in transport goes on the receipt the same day, with photographs.',
    ],
    src: ['b165', 'b1647', 'iso2859'],
  },
  '/products/flanges/flanges-manufacturer-rajkot/': {
    h1: 'Flanges for Rajkot and Saurashtra, Made in Mumbai',
    facts: [
      ['Made in', 'Mumbai. We do not have a works in Rajkot.'],
      ['By road', 'About 700 km from Mumbai'],
      ['E-way bill', 'One day for each 200 km, so about four days for a normal truck'],
      ['Tax', 'IGST, because the goods cross from Maharashtra to Gujarat'],
      ['Usual buyers', 'Pump, valve and machine makers, skid builders, plant maintenance teams'],
      ['Certificate', 'EN 10204 3.1 for each heat'],
    ],
    table: { types: ['S', 'T', 'B'], cls: ['150'], nps: ['1', '1½', '2', '2½', '3', '4', '6', '8'], cols: ['kg', 'pcs'] },
    after: 'These are common sizes on pumps and valves. The type changes the weight very little below NPS 3, so choose it for the joint and not for the freight.',
    bulk: ['Counter flange sets for pump and valve makers', [
      'Pump and valve makers often supply the counter flange, the gasket and the bolts with the machine. If you want them as sets, packed with your machine\'s part number, say so on the enquiry. The quote will say which parts of the set we can supply.',
      'A cast iron pump flange is drilled to IS 1538, BS 10 or Class 125, and often has a flat face. A steel counter flange with a raised face can crack it when the bolts are tightened. Send the pump drawing, and the counter flange is made flat to match.',
      'Buy rough or finished? Some workshops prefer a flange with extra material, so they can machine the bore and the face in one setting with their own part. Tell us the allowance in millimetres for each face.',
      'For batches, freeze the drawing. One drawing number, one grade and one marking for the whole year keeps every lot the same and makes each repeat order one line long.',
    ]],
    order: `1. Counter flange, NPS 3, Class 150 / BS 10 Table E / IS 1538, flat face, ASTM A105, part no. __: 400 pcs
   Gasket, bolts and nuts to match: quote if you can supply
2. Slip-on flange, NPS 2, Class 150, ASTM A182 F316L, bore left 3 mm undersize for your own machining: 100 pcs
Drawing no. and revision:
Lots: __ pcs every month
Delivery: Rajkot / Morbi / Jamnagar / Gandhidham`,
    check: [
      'Fit one flange to the machine before the lot goes into the store.',
      'Machining allowance: measure it on three pieces from different boxes.',
      'Face: flat, if the machine it bolts to is cast iron.',
      'Part number on the box label and on the invoice agree.',
    ],
    src: ['eway', 'b165', 'en1092'],
  },
};
