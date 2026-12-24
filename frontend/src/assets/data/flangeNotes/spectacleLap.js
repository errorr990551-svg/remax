// Buyer notes for the spectacle blind and lap joint pages.
export default {
  '/products/flanges/spectacle-blind-flange-for-power-generation/': {
    h1: 'Spectacle Blinds for Power Plants',
    facts: [
      ['Standard', 'ASME B16.48 for line blinds'],
      ['Used on', 'Fuel oil, gas, steam bypass, condensate and chemical-dosing lines'],
      ['Grades', 'ASTM A516 Gr 70 or A105, F11, F22 and F91 to match the pipe'],
      ['Facing', 'Raised face, or RTJ from high-pressure flanges'],
      ['Thickness', 'By size and class, from the B16.48 tables'],
      ['Large sizes', 'Paddle blank and ring spacer, because the figure-8 is too heavy to swing'],
    ],
    bulk: ['Work out the list before the outage', [
      'Take the isolation list from the permit office, not from the piping drawing. It shows which valves are actually locked and blinded for each job. Those are the places that need a blind.',
      'Every spectacle blind needs longer studs than the flanges had before, plus two gaskets instead of one. Plan all three together, or the blind waits in the store.',
      'Steam lines grow when they heat up. Fit the blind where the pipe can be spread by a few millimetres when it is cold. If the line is rigid, ask your designer for a pair of jack screws in the flanges.',
    ]],
    order: `1. Spectacle blind, NPS 6, Class 300, RF, ASTM A516 Gr 70, ASME B16.48: 8 pcs
2. Paddle blank and ring spacer, NPS 14, Class 300, RF, ASTM A182 F22: 2 sets
Longer studs and 2 gaskets for each: quote if you can supply
Outage start date:
Certificate: EN 10204 3.1`,
    check: [
      'Both ends have the same thickness and the right face.',
      'The web hole passes the stud with room to turn.',
      'Class and size are stamped on the web, where they can be read when the blind is in the line.',
    ],
    src: ['b1648', 'b165'],
  },
  '/products/flanges/spectacle-blind-flange-for-petrochemical/': {
    h1: 'Spectacle Blinds for Petrochemical Plants',
    facts: [
      ['Standard', 'ASME B16.48'],
      ['Used on', 'Reactor, furnace, compressor and battery-limit isolation'],
      ['Grades', 'A516 Gr 70, LF2, F11, F22, F304L, F316L, F321'],
      ['Facing', 'RF with a serrated finish, or RTJ (a groove in both faces, or a raised ring on both faces)'],
      ['Class', 'The same class as the flanges on each side'],
      ['Marking', 'Size, class, grade and heat number on the web'],
    ],
    bulk: ['Blinds for a whole unit', [
      'A shutdown blind list can run to hundreds of lines. Sort it by size, class, face and grade, then count. Many tags turn out to be the same item, and the order gets shorter and cheaper.',
      'Ask for the tag number to be punched on each web or on a wired steel tag. The fitter then finds the right blind without a list.',
      'Temporary turnaround blinds and permanent line blinds should be painted in different colours and stored apart. Leaving a temporary blind in a live line is a known cause of accidents.',
    ]],
    order: `1. Spectacle blind, NPS 8, Class 300, RF, ASTM A182 F11 Class 2, ASME B16.48: 6 pcs
2. Spectacle blind, NPS 3, Class 600, RTJ female both sides, ASTM A182 F321, ASME B16.48: 10 pcs
Tag numbers: punched on the web. Tag list:
Paint: colour for permanent __, for temporary __
Certificate: EN 10204 3.1, PMI on alloy`,
    check: [
      'Tag list against the pieces, one by one. A missing blind is found on the first night of the shutdown.',
      'RTJ: groove or ring side as ordered, with the R number.',
      'PMI on every alloy piece. A carbon steel blind looks the same as an F11 one.',
    ],
    src: ['b1648', 'b165'],
  },
  '/products/flanges/spectacle-blind-flange-for-oil-and-gas/': {
    h1: 'Spectacle Blinds for Oil and Gas',
    facts: [
      ['Standard', 'ASME B16.48, NPS ½ to 24, Class 150 to 2500'],
      ['Used on', 'Separators, headers, pig traps, tank lines and flare isolation'],
      ['Grades', 'A516 Gr 70, A105N, A350 LF2, F316L, F51'],
      ['Facing', 'RF or RTJ'],
      ['Split type', 'Spade and spacer from about NPS 14, or where the class makes a figure-8 too heavy'],
      ['Sour service', 'Hardness limit and certificate wording to NACE MR0175 when you ask'],
    ],
    bulk: ['Choosing the size where a figure-8 stops being practical', [
      'A spectacle blind has to be turned by hand or with a small chain block while the joint is open. When it weighs more than two people can hold, order the spade and the spacer as two pieces and give each a lifting hole.',
      'Swinging needs space. A figure-8 in NPS 10, Class 150, is about 700 mm long, and more than half of it stands out to one side of the pipe. Check for a cable tray, a handrail or the next pipe before you order.',
      'Pig trap and separator skids leave the shop with blinds fitted. Send the blind order with the skid flanges, so the studs and the gaskets come out right the first time.',
    ]],
    order: `1. Spectacle blind, NPS 4, Class 600, RF, ASTM A350 LF2 Class 1, ASME B16.48: 20 pcs
2. Spade and ring spacer, NPS 16, Class 300, RF, ASTM A516 Gr 70, lifting hole in each: 4 sets
Service: sweet / sour
Tests: hardness, impact
Certificate: EN 10204 3.1`,
    check: [
      'Open end: the bore matches the pipe, so the flow is not choked.',
      'The two centres are the bolt circle distance apart, so the blind swings on one stud.',
      'Hardness on the certificate if the line is sour.',
    ],
    src: ['b1648', 'b165', 'nace'],
  },
  '/products/flanges/lap-joint-flange-for-petrochemical/': {
    h1: 'Lap Joint Flanges for Petrochemical Plants',
    facts: [
      ['Standard', 'ASME B16.5 for the flange, ASME B16.9 for the stub end'],
      ['Classes', '150 and 300 in most plants'],
      ['Flange material', 'A105, because it does not touch the fluid'],
      ['Stub end material', 'ASTM A403 WP304L, WP316L, WP321, or duplex to A815'],
      ['Face', 'The gasket seals on the stub end, not on the flange'],
      ['Used on', 'Lines opened for cleaning, and alloy lines with many flanges'],
    ],
    table: { type: 'L', cls: ['150', '300'], nps: ['1', '2', '3', '4', '6', '8', '10', '12'], cols: ['kg', 'pcs'] },
    after: 'This is the carbon steel part of the joint. On an NPS 8 line in 316L, that is about 12 kg of steel per flange that does not have to be stainless.',
    bulk: ['When does a lap joint save money?', [
      'Compare the price of one stainless weld neck with one carbon steel lap joint flange plus one stainless stub end. The saving grows with the size and with the alloy. At NPS 1 it is often nothing. At NPS 8 in 316L or duplex it is worth asking.',
      'Ask before you order galvanised rings. In a fire, melted zinc can crack stainless steel, so check that the plant specification allows galvanised parts next to it.',
      'A stub end adds a weld and has a lead time of its own. Put both parts on the enquiry, and line up their dates, or the site gets flanges with nothing to fit them to.',
      'The backing flange can be used again. On lines that corrode, a plant can keep the flanges and buy only new stub ends at the next shutdown.',
    ]],
    order: `1. Lap joint flange, NPS 6, Class 150, ASTM A105, finish: painted / galvanised / bare, ASME B16.5: 60 pcs
2. Stub end, long / short pattern, NPS 6, Sch 10S, ASTM A403 WP316L, ASME B16.9: 60 pcs (quote if you can supply)
Lap finish: serrated / smooth
PMI on stub ends: yes
Certificate: EN 10204 3.1 for both`,
    check: [
      'Fit one stub end into one flange. The radius of the flange bore must clear the radius of the stub.',
      'Stub end schedule matches the pipe.',
      'Galvanised flange: the bore still slides over the stub.',
    ],
    src: ['b165', 'b169', 'lme'],
  },
  '/products/flanges/lap-joint-flange-for-water-infrastructure/': {
    h1: 'Lap Joint Flanges for Water and Desalination Plants',
    facts: [
      ['Used on', 'Stainless header pipes, RO skids, HDPE and GRP connections'],
      ['Flange', 'A105 or plate, galvanised or coated, or F316L outdoors near the sea'],
      ['Stub end', '304L, 316L, duplex or super duplex. HDPE uses a plastic stub.'],
      ['Drilling', 'IS 6392, PN 10, PN 16 or Class 150'],
      ['Main benefit', 'The bolt holes turn to line up with the valve'],
    ],
    table: { type: 'L', cls: ['150'], nps: ['2', '3', '4', '6', '8', '10', '12', '16', '20', '24'], cols: ['od', 'bolts', 'kg'] },
    after: 'For HDPE pipe the inside of the ring is larger than for steel pipe, because the plastic stub is thicker. Give the HDPE outside diameter and pressure class, not only the pipe size.',
    bulk: ['Skids, headers and long plastic mains', [
      'Skid builders like lap joints because the last flange does not have to be turned to the exact angle before welding. On a header with twenty branches, that saves more hours than the flange costs.',
      'For HDPE outfall and intake lines, backing rings sit in wet soil or seawater. Plain galvanised steel does not last there. Compare coated ductile iron, 316L and duplex over the life of the line.',
      'Keep flange and stub from becoming a battery. Carbon steel rings on stainless stubs need a coating, because damp and salt between them eat the ring first.',
    ]],
    order: `1. Lap joint flange, NPS 8, Class 150 / PN 16 / IS 6392, ASTM A105, hot-dip galvanised: 40 pcs
2. Backing ring for HDPE stub, pipe OD __ mm, SDR __, drilled PN 16, 316L / galvanised: 24 pcs
Water: raw / treated / seawater / brine
Site and district:`,
    check: [
      'Ring over stub: it slides and turns freely.',
      'Inside edge of the ring is rounded, so it does not cut an HDPE stub.',
      'Coating is unbroken on the inside bore.',
    ],
    src: ['b165', 'is6392', 'en1092'],
  },
  '/products/flanges/lap-joint-flange-for-oil-and-gas/': {
    h1: 'Lap Joint Flanges for Oil and Gas',
    facts: [
      ['Used on', 'Corrosion-resistant utility and process lines at low and medium class'],
      ['Avoid on', 'Vibrating, cyclic or high-pressure hydrocarbon lines'],
      ['Flange', 'A105N or LF2'],
      ['Stub end', 'WP316L, duplex S31803 or super duplex, to ASME B16.9 or MSS SP-43'],
      ['Class', '150 and 300, sometimes 600'],
      ['Offshore', 'Coated ring, or a ring in the same alloy as the stub end'],
    ],
    table: { type: 'L', cls: ['150', '300', '600'], nps: ['2', '3', '4', '6', '8', '10', '12'], cols: ['kg'] },
    after: 'The lap joint flange weighs about the same as a slip-on. The money is in the stub end, so compare the two parts together.',
    bulk: ['Check these before you choose lap joints offshore', [
      'Ask the owner first. Several operators allow lap joints only on listed services, and a waiver can take longer than the flanges.',
      'Weight on a platform costs money for its whole life. A lap joint adds a stub end and a ring where one weld neck would do, so compare total weight as well as price.',
      'Settle the coating of the ring with the project engineer. Molten zinc from a fire can crack stainless steel, so a galvanised or zinc-primed ring next to a 316L stub end needs approval first.',
      'Stub ends come in long and short patterns. The long one gives the welder room. The short one saves space on a skid, but the weld sits close to the ring and has to be ground flush.',
    ]],
    order: `1. Lap joint flange, NPS 4, Class 300, ASTM A105N, coating system __, ASME B16.5: 50 pcs
2. Stub end, long pattern, NPS 4, Sch 40S, ASTM A815 S31803, ASME B16.9: 50 pcs (quote if you can supply)
Service and location: onshore / offshore
Tests: ferrite and corrosion test on duplex
Certificate: EN 10204 3.1`,
    check: [
      'Stub and flange are the same size and class pattern, with the bore radius clear.',
      'Duplex stubs: PMI reading and ferrite result.',
      'Lap face: flat, with the finish you ordered.',
    ],
    src: ['b165', 'b169', 'lme'],
  },
};
