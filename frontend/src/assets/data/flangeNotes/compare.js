// Buyer notes for the comparison articles and the ISO 9001 page, which share the flange page layout.
export default {
  '/blogs/rtj-vs-raised-face-flange/': {
    h1: 'RTJ or Raised Face Flange: Which One Do You Need?',
    facts: [
      ['Class 150 and 300', 'Raised face on almost every line'],
      ['Class 600', 'Raised face for most, RTJ on gas and hydrogen if the specification says so'],
      ['Class 900 and above', 'RTJ first, raised face with a spiral wound gasket as the alternative'],
      ['Cheaper to buy', 'Raised face: no groove to machine or protect'],
      ['Easier to open', 'Raised face: the pipes need less spreading'],
      ['Do they mate?', 'No. Both flanges need the same face.'],
    ],
    rings: { cls: ['600', '900', '1500'], nps: ['2', '3', '4', '6', '8', '10', '12'], rf: true },
    after: 'The table shows what goes between the flanges. For a raised face it is a flat gasket of the raised face size. For RTJ it is a ring with this number.',
    bulk: ['What the choice changes in a large order', [
      'RTJ adds machining, a groove check and a cover for each flange, and rings cost more than spiral wound gaskets in alloy grades. On a list of several hundred joints the face moves the total, so ask for both prices if the specification leaves you the choice.',
      'RTJ studs are longer, because the ring keeps the flanges apart. If the class stays and the face changes, order new studs.',
      'Think about the maintenance crew. To lift a ring out, the pipes must be spread by more than the depth of the groove. On short, stiff pipework near a compressor that can be the reason to stay with raised face.',
    ]],
    order: `1. Weld neck flange, NPS 6, Class 900, RTJ (R45) / RF, Sch 80, ASTM A105N, ASME B16.5: 30 pcs
2. Same item in the other face, for comparison
Gaskets, rings and studs for the chosen face: quote if you can supply
Certificate: EN 10204 3.1`,
    check: [
      'Face type on the first flange out of each box. RF and RTJ from one project look alike with their covers on.',
      'Studs: the RTJ length is longer than the RF length for the same class.',
    ],
    src: ['b165', 'b1620', 'rf'],
  },
  '/blogs/blind-flange-vs-spectacle-blind/': {
    h1: 'Blind Flange or Spectacle Blind?',
    facts: [
      ['Close a pipe end for good', 'Blind flange'],
      ['Isolate a line now and then', 'Spectacle blind'],
      ['Isolate once, for one job', 'Paddle blank between the flanges'],
      ['Standards', 'ASME B16.5 for blinds, ASME B16.48 for spectacle blinds'],
      ['Studs', 'A spectacle blind needs longer ones'],
      ['Gaskets', 'One for a blind flange, two for a spectacle blind'],
    ],
    bulk: ['Counting the cost of each over ten years', [
      'A blind flange looks cheaper until the line has to be opened. Each isolation with a blind means taking out a spool, lifting it away and putting it back. A spectacle blind costs more on day one and saves that work every time.',
      'For a tank farm, list the lines and write beside each one how often it is isolated in a year. Twice a year or more is a good case for a spectacle blind. Once in five years is not.',
      'Order the spectacle blinds with the first set of flanges. Adding one later means spreading a line that was not built for it, and new studs for a joint that already has a full set.',
    ]],
    order: `1. Blind flange, NPS 6, Class 150, RF, ASTM A105N, ASME B16.5: 20 pcs
2. Spectacle blind, NPS 6, Class 150, RF, ASTM A516 Gr 70, ASME B16.48: 12 pcs
Longer studs and 2 gaskets for each spectacle blind: quote if you can supply
Lines to isolate and how often:
Certificate: EN 10204 3.1`,
    check: [
      'Blind flange: holes all the way round. Spectacle blind: one hole in the web, none in the discs.',
      'Longer studs are in your store before the spectacle blinds go to the line.',
    ],
    src: ['b1648', 'b165'],
  },
  '/blogs/class-150-vs-class-300-flange/': {
    h1: 'Class 150 or Class 300 Flange?',
    facts: [
      ['Pressure in A105 at 38 °C', '19.6 bar for Class 150, 51.1 bar for Class 300'],
      ['Pressure in A105 at 300 °C', '10.2 bar for Class 150, 39.8 bar for Class 300'],
      ['Do they bolt together?', 'No. The bolt circle is different in every size.'],
      ['Raised face', '1.6 mm on both'],
      ['Usual step up', 'When the pressure at the working temperature is above the Class 150 rating'],
    ],
    table: { type: 'W', cls: ['150', '300'], nps: ['1', '2', '3', '4', '6', '8', '10', '12', '16', '20', '24'], cols: ['kg', 'bolts'] },
    after: 'Class 300 uses about a third more steel at NPS 2 and about four fifths more at NPS 6. Studs, gaskets, valves and supports grow with it.',
    bulk: ['The step to Class 300 is a decision about the whole line', [
      'Changing one flange changes everything it bolts to: the valve, the strainer, the instrument, the blind. Price the line and not the flange before you decide.',
      'A few plants use Class 300 on all hot oil and steam lines for one reason: thicker flanges bend less, so the gasket keeps its load. If leaks at Class 150 joints cost you more than the steel, that can be a fair choice.',
      'On mixed projects, colour-code the two classes on the boxes and in the store. The sizes look close enough to be taken for each other at night, and the error is found when the bolts do not go in.',
    ]],
    order: `1. Weld neck flange, NPS 4, Class 150, RF, Sch 40, ASTM A105N, ASME B16.5: 80 pcs
2. Weld neck flange, NPS 4, Class 300, RF, Sch 40, ASTM A105N, ASME B16.5: 40 pcs
Design pressure and temperature of the line:
Mating valves: make, class
Certificate: EN 10204 3.1`,
    check: [
      'Read the class on the rim before you look at anything else.',
      'Count the holes: NPS 2 has four in Class 150 and eight in Class 300.',
      'NPS 4 has eight in both, so measure the bolt circle: 190.5 mm for Class 150 and 200 mm for Class 300.',
    ],
    src: ['b165', 'a105'],
  },
  '/blogs/socket-weld-vs-threaded-flange/': {
    h1: 'Socket Weld or Threaded Flange?',
    facts: [
      ['Can you weld there?', 'Yes: socket weld. No: threaded.'],
      ['Line that shakes', 'Neither if you can avoid it. Use a weld neck.'],
      ['Galvanised pipe', 'Threaded, so the zinc is not burnt off'],
      ['Acids and chlorides', 'Neither: both leave a crevice. Use a weld neck.'],
      ['Sizes', 'Socket weld to NPS 3. Threaded mostly to NPS 4.'],
    ],
    table: { types: ['K', 'T'], cls: ['300'], nps: ['½', '¾', '1', '1¼', '1½', '2', '3'], cols: ['kg'] },
    after: 'The two weigh almost the same, so the choice comes down to labour and risk and not to steel.',
    bulk: ['Two hundred small joints: which is cheaper to install?', [
      'A threaded joint needs a die, sealant and a wrench. A socket weld needs a welder, a permit and a dye penetrant check. In a running plant the permit is often the longest part, and that is when threads win.',
      'In a new skid built on a shop floor the welder is already there. Socket welds are then as quick as threads and do not need to be retightened later.',
      'Do not mix the two on one line. The store ends up with four kinds of NPS 1 flange, and the wrong one goes in. Fix one type per service in the piping specification.',
    ]],
    order: `1. Socket weld flange, NPS 1, Class 300, RF, Sch 80, ASTM A105N, ASME B16.5: 120 pcs
2. Threaded flange, NPS 1, Class 150, RF, thread NPT / BSPT, ASTM A105 galvanised, ASME B16.5: 80 pcs
Hot work allowed on site: yes / no
Certificate: EN 10204 3.1`,
    check: [
      'Socket weld: a step inside the bore where the pipe stops.',
      'Threaded: the thread is clean, and the type (NPT or BSPT) is on the tag.',
    ],
    src: ['b165', 'npt'],
  },
  '/blogs/lap-joint-vs-weld-neck-flange/': {
    h1: 'Lap Joint or Weld Neck Flange?',
    facts: [
      ['Carbon steel line', 'Weld neck. A lap joint has nothing to save.'],
      ['Stainless or duplex, low pressure', 'Lap joint from about NPS 4 up'],
      ['High pressure, heat cycles, vibration', 'Weld neck'],
      ['Line opened often for cleaning', 'Lap joint: the holes turn to line up'],
      ['Parts per joint side', 'One for a weld neck, two for a lap joint'],
    ],
    alloySaving: { cls: '150', nps: ['2', '3', '4', '6', '8', '10', '12', '16'] },
    after: 'The stub end adds back some stainless, and its weight depends on the schedule and the length. In thin schedules it is a small part of the weld neck\'s weight.',
    bulk: ['Work out the saving on your own list', [
      'Take the large stainless sizes first. For each one ask for two prices: a weld neck in the pipe grade, and a carbon steel lap joint flange with a stub end. The small sizes rarely change the answer.',
      'Add one more thing to the lap joint side: the coating of the carbon steel ring. Bare steel next to stainless rusts and stains the pipe, and food and pharma plants may not accept it. Where fire is a risk, ask if zinc is allowed, because molten zinc can crack stainless steel.',
      'If the project has a fixed piping specification, ask for the change in writing. A lap joint is a change of design and not only of price.',
    ]],
    order: `1. Weld neck flange, NPS 8, Class 150, RF, Sch 10S, ASTM A182 F316L, ASME B16.5: 40 pcs
Alternative:
2. Lap joint flange, NPS 8, Class 150, ASTM A105, finish: painted / galvanised, ASME B16.5: 40 pcs
3. Stub end, NPS 8, Sch 10S, ASTM A403 WP316L, ASME B16.9: 40 pcs (quote if you can supply)
Certificate: EN 10204 3.1 for all`,
    check: [
      'Lap joint: the flange turns freely behind the stub.',
      'Weld neck: bore equals the pipe bore.',
    ],
    src: ['b165', 'b169', 'lme'],
  },
  '/blogs/blind-flange-vs-blank-flange/': {
    h1: 'Blind Flange or Blank Flange: Is It the Same Part?',
    facts: [
      ['Blind flange', 'A thick disc with bolt holes. It closes a pipe end.'],
      ['Blank, as many plants use the word', 'A plate with a handle that goes between two flanges'],
      ['Blank flange in British use', 'The same as a blind flange'],
      ['Blank, as forge shops use it', 'A rough or undrilled disc for you to machine'],
      ['Safe way to order', 'Give the standard number: B16.5 or B16.48'],
    ],
    table: { type: 'B', cls: ['150', '300'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['tf', 'kg', 'bolts'] },
    after: 'These are blind flanges to ASME B16.5. If the part in your drawing is much thinner and has no bolt holes, you need a line blank to B16.48.',
    bulk: ['One word, three parts: how to stop a wrong delivery', [
      'Purchase departments copy the word from the site request. The site says "blank" and means a spade. The office orders a blind. Ask one question before the order goes out: are there bolt holes in it?',
      'Undrilled blanks are useful stock for a workshop. One disc, cut a little oversize, can become a Class 150 blind, a PN 16 blind or a tapped one when the need comes. Ask for them faced on both sides and with the heat number stamped on the edge.',
      'For a hydrotest, both parts can close the line, but the thin one needs checking. Ask your engineer before a spade is used as a test end.',
    ]],
    order: `1. Blind flange, NPS 6, Class 150, RF, drilled, ASTM A105N, ASME B16.5: 30 pcs
2. Paddle blank, NPS 6, Class 150, RF, ASTM A516 Gr 70, ASME B16.48: 10 pcs
3. Undrilled disc, OD __ mm, thickness __ mm, ASTM A105, faced both sides: 20 pcs
Certificate: EN 10204 3.1`,
    check: [
      'Bolt holes or no bolt holes: match the part to the picture in the request.',
      'Undrilled discs carry the heat number, or the certificate is of no use later.',
    ],
    src: ['b165', 'b1648'],
  },
  '/about/iso-9001-certified-flange-manufacturer/': {
    h1: 'ISO 9001 Certified Flange Manufacturer in Mumbai',
    facts: [
      ['Our system', 'ISO 9001:2015 for flange manufacturing in Mumbai'],
      ['What it proves', 'The way of working is written down, checked and corrected'],
      ['What it does not prove', 'That a certain flange meets its standard. The 3.1 certificate does that.'],
      ['Where to check any certificate', 'The certification body\'s register, or IAF CertSearch'],
      ['Other papers', 'GST, MSME Udyam, EN 10204 3.1, and 3.2 on request'],
      ['Bulk lists', 'Quoted line by line, in writing'],
    ],
    bulk: ['Adding a flange maker to your vendor list', [
      'A purchase department normally asks for the same set: ISO 9001 certificate, GST registration, Udyam certificate, a sample test certificate, a sample quality plan and the list of measuring equipment. Ask for them in one go and keep them in one file.',
      'Government companies have a reason to ask for the Udyam papers. The public procurement policy asks central ministries and public sector companies to buy at least 25% of their yearly purchases from micro and small enterprises, so buyers record the registration of each supplier.',
      'Before a large order, start with a small one. Ten flanges with full papers show more than any certificate on a wall: how the marking looks, how fast questions are answered and whether the numbers agree.',
      'For lots of several hundred pieces, agree the inspection plan with the order: how many are measured, how many are tested and what happens if one fails. ISO 2859-1 gives ready sampling tables that both sides can use.',
    ]],
    order: `Flange list: type, NPS, class, face, schedule, grade, quantity for each line
Vendor papers needed: ISO 9001, GST, Udyam, sample 3.1 certificate, quality plan
Trial lot: __ pcs of line __
Inspection plan: sampling to ISO 2859-1 / 100% / your procedure
Certificate: EN 10204 3.1, or 3.2 on request by __
Delivery place and dates:`,
    check: [
      'The scope on the ISO certificate names the manufacture of flanges, and the address is the works.',
      'The expiry date is after your last delivery date.',
      'The sample test certificate looks like the ones that come with the goods.',
    ],
    src: ['iaf', 'msme', 'iso2859'],
  },
};
