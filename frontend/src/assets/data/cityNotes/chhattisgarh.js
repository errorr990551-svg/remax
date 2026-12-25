// Notes for the Chhattisgarh city pages. Fields are explained in index.js.

export default {
  raipur: {
    answer: 'Raipur’s flange orders come from sponge iron kilns, the power plants that run on their waste heat, and the rolling mills at Siltara and Urla. Steam lines there need high-class alloy flanges, and water lines need large, simple ones. We make flanges in Mumbai and send them about 1,100 km by road.',
    buyers: {
      title: 'Who buys flanges in and around Raipur',
      rows: [
        ['Siltara', 'Sponge iron, pellet and steel plants with their own power stations, such as Godawari Power and Jayaswal Neco', 'Steam pressure and temperature for every hot line. [F11 or F22](/materials/alloy-steel-f11-f22-flanges/) weld necks near the boiler'],
        ['Urla and Bhanpuri', 'Rolling mills, ferro alloy and engineering units', 'Cooling water and air: A105 slip-on and blind flanges in Class 150, or the drilling your mill already has'],
        ['Bhilai, about 30 km away', 'SAIL’s Bhilai Steel Plant and the workshops that serve it', 'Drawing number and medium. See [flanges for Bhilai](/bhilai/)'],
        ['Contractors in the city', 'Mechanical erection and shutdown work across the State', 'Quantity for each site, not only the total'],
      ],
    },
    sections: [
      {
        title: 'Steam from a sponge iron kiln: why Class 600 is not enough',
        paras: [
          'The waste heat boiler behind a kiln usually makes steam at about 66 kg/cm² and 490 °C. That is about 65 bar. The pressure is modest, so Class 600 looks like the right choice. But a flange loses strength as it gets hot, and at 490 °C Class 600 no longer covers 65 bar in any of the usual steels.',
        ],
        table: {
          head: ['Flange steel', 'Class 600 holds at 490 °C', 'Class 900 holds at 490 °C'],
          rows: [
            ['A182 F11 Class 2', '56.3 bar', '84.4 bar'],
            ['A182 F22 Class 3', '59.3 bar', '88.9 bar'],
            ['A105, only to compare', '28.1 bar', '42.1 bar'],
          ],
          note: 'Read between the 475 °C and 500 °C lines of the ASME B16.5 tables. A105 should not run at this temperature for long.',
        },
        after: 'So the main steam flanges of such a plant belong in Class 900, in F11 or F22. Lines after the turbine are cooler and carry less pressure, and A105 in Class 150 or 300 often does the job. Order by line, not one class for the whole plant.',
      },
      {
        title: 'Feed water: the flange everyone forgets to check',
        paras: [
          'The feed pump pushes water into the boiler, so its pressure is higher than the steam pressure. Look at the pressure the pump gives with the valve shut. At 150 °C an A105 flange holds 90 bar in Class 600 and 135 bar in Class 900. If the pump curve ends above 90 bar, the feed line is Class 900 as well.',
        ],
        list: [
          'Give the pump’s shut-off pressure and the water temperature with the enquiry.',
          'Order drain and vent flanges in the same class as the line they sit on.',
          'Steam and feed lines may need the boiler inspector’s form. The [boiler rules guide](/blogs/ibr-approved-fittings-guide/) shows which form it is now.',
        ],
      },
    ],
    lot: {
      title: 'What the flanges for a small captive power plant weigh',
      lines: [
        { pcs: 8, type: 'W', cls: '900', nps: '6', sch: '80', grade: 'F22' },
        { pcs: 12, type: 'W', cls: '900', nps: '4', sch: '80', grade: 'A105' },
        { pcs: 24, type: 'K', cls: '1500', nps: '1', sch: '160', grade: 'A105' },
        { pcs: 40, type: 'S', cls: '150', nps: '6', grade: 'A105' },
        { pcs: 24, type: 'S', cls: '150', nps: '10', grade: 'A105' },
        { pcs: 8, type: 'B', cls: '150', nps: '10', grade: 'A105' },
      ],
      text: 'Together that is about {total}. Order the eight F22 flanges first: alloy forgings need heat treatment and more tests. The Class 150 water flanges can follow later without holding up the job.',
    },
    road: { km: 1100, via: 'through Nagpur', time: 'About three days', note: 'If one order serves plants at Siltara, Urla and Bhilai, list the pieces for each gate. The packing can then follow the sites, and nobody has to sort a mixed crate in the yard.' },
    order: `1. A182 F22 Class 3 weld neck, ASME B16.5, NPS 6, Class 900, RF, Sch 80: 8 pcs
2. A105 weld neck, NPS 4, Class 900, RF, Sch 80 (feed water): 12 pcs
3. A105 slip-on, NPS 10, Class 150, RF: 24 pcs
4. A105 blind, NPS 10, Class 150, RF: 8 pcs
Main steam: __ kg/cm², __ °C. Feed pump shut-off pressure: __ kg/cm²
Boiler form (IBR): needed for lines __
Certificate: EN 10204 3.1
Delivery: Siltara / Urla / Bhanpuri / Bhilai, PIN __
Needed by: __`,
    faqs: [
      { q: 'Which flange suits steam at 66 kg/cm² and 490 °C?', a: 'Class 900 weld neck in A182 F11 Class 2 or F22 Class 3. At 490 °C these hold 84.4 and 88.9 bar, and 66 kg/cm² is 65 bar. In Class 600 they hold only 56.3 and 59.3 bar, so Class 600 is too low.', more: ['/tech-info/flange-pressure-temperature-rating/', 'Check a class at your temperature'] },
      { q: 'Is F11 enough, or do I need F22?', a: 'Up to about 475 °C the two have almost the same rating in ASME B16.5. Above that F22 holds a little more. Plants usually follow the steel of the pipe: P11 pipe takes F11 flanges and P22 pipe takes F22.' },
      { q: 'Can cooling water flanges in a rolling mill be cut from plate?', a: 'Often yes, for cool water at low pressure and in the larger sizes, if your specification allows plate. Ask for forged and plate as two separate lines and compare the weight, the drilling and the certificate.', more: ['/blogs/forged-flange-vs-plate-flange/', 'Forged flange or plate flange'] },
      { q: 'How long does a load take from Mumbai to Raipur?', a: 'About three days on the road, for roughly 1,100 km through Nagpur. The date that matters more is when the goods are ready, and the quote gives that for each line.' },
      { q: 'What should an erection contractor put on the list?', a: 'The site, the line number, and for each line the type, size, class, facing, schedule and grade. Add the date when the first joint will be welded. The earliest lines can then be made first.' },
    ],
    near: ['bhilai', 'bilaspur', 'korba', ['/products/flanges/weld-neck-flange-for-power-generation/', 'Weld neck flanges for power plants'], ['/blogs/class-150-vs-class-300-flange/', 'Class 150 or Class 300']],
    sources: [
      ['https://insights.dsij.in/dsijarticledetail/godawari-power-ispat-reports-record-fy26-output-receives-consent-for-691-mw-power-plant-id003-56307', 'DSIJ, Godawari Power and Ispat (2026)', 'The waste heat power plants at Siltara.'],
      ['https://www.gem.wiki/Jayaswal_Neco_Industries_Raipur_steel_plant', 'Global Energy Monitor, Jayaswal Neco steel plant', 'The Siltara works and its captive power.'],
      ['https://cdm.unfccc.int/Projects/DB/DNV-CUK1179810034.49/ReviewInitialComments/J5NJ5DX3SPP4U4VDV5KCAJX6YJ0B37', 'UNFCCC, waste heat power project at a sponge iron plant', 'Typical steam pressure and temperature behind a kiln.'],
      'a182',
    ],
    closing: 'Send the steam pressure, the steam temperature and the feed pump’s highest pressure with the list. With those three figures the class of each line can be checked before the rate is worked out.',
  },

  bilaspur: {
    answer: 'Bilaspur buys flanges for two kinds of work: water lines in the coal mines and pipe systems at the Sipat power station. Mine lines need many equal pieces that bolt up fast. Power station lines need papers as much as steel. We make both in Mumbai, about 1,220 km away by road.',
    buyers: {
      title: 'What Bilaspur’s buyers ask for',
      rows: [
        ['South Eastern Coalfields and its contractors', 'Pumping out open-cast and underground mines', 'The drilling table, the pipe’s outside diameter, and the working pressure at the pump'],
        ['Sipat', 'NTPC’s 2,980 MW station, with an 800 MW unit under construction by BHEL', 'Package name, quality plan number and tag for each item'],
        ['Sirgitti and Tifra', 'Fabrication and engineering units', 'Flanges to a drawing, with your part number stamped on'],
        ['Contractors across the division', 'Water supply and industrial piping', 'PN or Class, and the valves the line will meet'],
      ],
    },
    sections: [
      {
        title: 'Mine water mains: order the line, not single flanges',
        paras: [
          'A pumping main in a mine moves with the work. Crews unbolt it, carry the pipes to a new place and bolt them up again. The flange is handled more often than any other part, so small things matter.',
        ],
        list: [
          'One drilling for the whole mine. Tenders for pumping mains often name IS 6392 with a PN 16 table. Old ranges may follow [BS 10](/standards/bs-10-bs-4504/). The two do not bolt together, so check a real pipe first.',
          'Weld inside and outside. A slip-on flange with only one weld can crack when the pipe is dragged.',
          'Flat face for a soft rubber gasket. A raised face brings nothing here, and its edge gets damaged.',
          'Two spare blinds for each size. When a line is cut, someone has to close it in the same shift.',
        ],
      },
      {
        title: 'How many flanges does one kilometre take?',
        table: {
          head: ['For 1 km of 6 m pipes', 'Quantity'],
          rows: [
            ['Pipes', '167'],
            ['Flanges, two on each pipe', '334'],
            ['Gaskets', '167'],
            ['Bolts for an 8-hole flange', '1,336'],
          ],
          note: 'With 12 m pipes, about half of each.',
        },
        after: 'Order in full kilometres where you can. Several hundred equal pieces run on one machine setting, and that usually lowers the rate per piece.',
      },
      {
        title: 'Sipat orders: the quality plan decides the date',
        paras: [
          'For a power station package the contractor’s quality plan lists the moments when an inspector has to be present: raw material, after heat treatment, final size check. Each of them adds waiting time. Name the plan on the first enquiry, and ask the quote to give two dates: goods ready for inspection, and goods ready to leave.',
        ],
      },
    ],
    lot: {
      title: 'What the flanges for one kilometre of 6-inch main weigh',
      lines: [
        { pcs: 334, type: 'S', cls: '150', nps: '6', face: 'FF', grade: 'A105' },
        { pcs: 6, type: 'B', cls: '150', nps: '6', face: 'FF', grade: 'A105' },
        { pcs: 12, type: 'S', cls: '150', nps: '4', face: 'FF', grade: 'A105' },
      ],
      text: 'That comes to about {total}. Ask for the pieces bundled in tens or packed in crates of one size, so that the store can count them without a scale.',
    },
    road: { km: 1220, via: 'through Nagpur and Raipur', time: 'About four days', note: 'For a mine, give the project name and the regional store’s PIN. A lorry sent to the head office address can lose a day.' },
    order: `1. A105 slip-on flange, NPS 6, Class 150, flat face, bore for 168.3 mm pipe: 334 pcs
   or: IS 6392, PN 16, DN 150, bore for __ mm pipe: 334 pcs
2. Blind flange, same drilling: 6 pcs
3. For Sipat: tag __, spec __, quality plan no. __ rev __
   Inspection by: contractor / BHEL / NTPC / agency __
Certificate: EN 10204 3.1
Packing: crates of one size, count marked outside
Delivery: mine / regional store / Sipat gate __, PIN __
Needed by: __`,
    faqs: [
      { q: 'Which flange standard do coal mine water lines use?', a: 'Many tenders name IS 6392 with a PN 16 table. Older pipes in the same mine may be drilled to BS 10. Measure the outside diameter, bolt circle and holes of one pipe before you order, because the two do not bolt together.' },
      { q: 'How many flanges do I need for 1 km of 6-inch pipe?', a: 'With 6 m pipes, 334 flanges: two for each of the 167 pipes. You also need 167 gaskets and 1,336 bolts, because an NPS 6 Class 150 flange has 8 holes.' },
      { q: 'Can the flange weight be cut for pipes that are carried by hand?', a: 'Yes, by choosing the drilling and thickness for the real pressure and not a higher class “to be safe”. An NPS 6 slip-on with a flat face weighs about 7.3 kg in Class 150 and about 16 kg in Class 300. Your mine’s specification has the last word.' },
      { q: 'What does a flange order for the Sipat project need?', a: 'The package, the technical specification, the tag numbers and the quality plan with its revision. If an inspector has to be present, say from which agency. The quote then gives a date for inspection and a date for dispatch.' },
      { q: 'How far is Bilaspur from your works?', a: 'About 1,220 km by road through Nagpur and Raipur, which takes about four days. A full lorry can go straight to the mine or the site.' },
    ],
    near: ['korba', 'raipur', ['/products/flanges/blind-flange-for-mining/', 'Blind flanges for mining'], ['/products/flanges/slip-on-flange/', 'Slip-on flanges'], ['/blogs/forged-flange-vs-plate-flange/', 'Forged flange or plate flange']],
    sources: [
      ['https://www.gem.wiki/Sipat-II_power_station', 'Global Energy Monitor, Sipat power station', 'Running units and the new 800 MW unit.'],
      ['https://udma.wb.gov.in/public/uploads/tender_pdf/1757592329_eniq10ma2526.pdf', 'A pumping main tender (PDF)', 'Flanges to IS 6392 PN 16, welded inside and outside.'],
      'is6392',
    ],
    closing: 'Tell us the drilling and the number of pipes. Ask for two rates, one for a full kilometre and one for the first part of it.',
  },

  korba: {
    answer: 'Korba lives on coal power. NTPC, the State’s generating company and Balco all run power units there, and the State is adding two units of 660 MW. Steam lines need alloy flanges with papers. Ash lines need many plain ones that let you turn the pipe. We send both from Mumbai, about 1,300 km by road.',
    buyers: {
      title: 'Where Korba’s flanges go',
      rows: [
        ['NTPC Korba, Jamnipali', '2,600 MW in seven units', 'Line and tag number, and the shutdown date of the unit'],
        ['Hasdeo station, Korba West', 'The State’s plant. Work on two new 660 MW units had begun by June 2026', 'The main contractor’s flange standard. Ask for it before the first order'],
        ['Balco', 'Aluminium smelter with its own power plants', 'Compressed air, cooling water and gas: Class 150, [flat face](/blogs/raised-face-vs-flat-face-flange/) where the pump or valve is cast iron'],
        ['Gevra, Dipka, Kusmunda', 'Large open-cast coal mines', 'Pumping mains by the kilometre. See [flanges for Bilaspur](/bilaspur/)'],
      ],
    },
    sections: [
      {
        title: 'Ash lines: pick a flange that lets you turn the pipe',
        paras: [
          'Ash water grinds away the bottom of a pipe first. Power stations therefore turn each length after a while, so that thicker steel faces the flow. NTPC’s tender for the ash line at Talcher lists turning, replacing and thickness checks as regular work. A flanged pipe can turn only in steps that match its bolt holes.',
        ],
        table: {
          head: ['Class 150 size', 'Holes', 'Smallest step', 'Turn of 90°', 'Turn near 120°'],
          rows: [
            ['NPS 6 and 8', '8', '45°', 'Yes', '135°'],
            ['NPS 10 and 12', '12', '30°', 'Yes', '120°'],
            ['NPS 16', '16', '22.5°', 'Yes', '112.5°'],
            ['NPS 20 and 24', '20', '18°', 'Yes', '126°'],
          ],
          note: 'The holes of ASME flanges always come in fours, so a quarter turn fits every size.',
        },
        after: 'Weld the two flanges of a pipe with their holes in line. A pipe with a slight twist can still be turned in its place, but it cannot change places with another pipe.',
      },
      {
        title: 'Counting joints before a unit overhaul',
        paras: ['Overhauls lose time on flanges nobody counted. Walk the systems one by one, and write down the joints that will be opened and the ones that need a blind.'],
        table: {
          head: ['System', 'Usual flange', 'Order as'],
          rows: [
            ['Ash water, service water', 'A105 slip-on, Class 150', 'Many pieces, one size'],
            ['Condensate, low-pressure drains', 'A105 weld neck or slip-on, Class 150 to 300', 'By line number'],
            ['Auxiliary steam above 425 °C', '[F11 or F22](/blogs/alloy-steel-power-gen-guide/) weld neck, Class 600 and up', 'First, because it takes longest'],
            ['Fuel oil', 'A105, Class 150 to 300, raised face', 'With spare blinds for the tank side'],
            ['Isolation during the job', '[Spectacle or spade blinds](/products/flanges/spectacle-blind-flange-for-power-generation/)', 'In the class of the line'],
          ],
        },
      },
    ],
    lot: {
      title: 'What 360 metres of 16-inch ash line need',
      lines: [
        { pcs: 120, type: 'S', cls: '150', nps: '16', grade: 'A105' },
        { pcs: 4, type: 'B', cls: '150', nps: '16', grade: 'A105' },
        { pcs: 16, type: 'S', cls: '150', nps: '12', grade: 'A105' },
      ],
      text: 'Sixty pipes of 6 m need 120 flanges. With four blinds and a few smaller ones the lot is about {total}. One NPS 16 slip-on weighs about 47 kg, so say if your site has a crane or only a chain block.',
    },
    road: { km: 1300, via: 'through Nagpur, Raipur and Bilaspur', time: 'About four days', note: 'Write which plant and which gate. Each power station, and Balco, has a store of its own.' },
    order: `1. A105 slip-on flange, ASME B16.5, NPS 16, Class 150, bore for __ mm pipe: 120 pcs
2. A105 blind flange, NPS 16, Class 150: 4 pcs
3. A182 F22 Class 3 weld neck, NPS __, Class __, RF, Sch __: __ pcs
Ash bends lined with basalt: drilling of their own flanges __
Unit and shutdown dates: __
Boiler form (IBR): needed for lines __
Certificate: EN 10204 3.1
Unloading: crane / chain block
Delivery: Jamnipali / Korba West / Balco, PIN __`,
    faqs: [
      { q: 'Can a flanged ash pipe be turned by 120 degrees?', a: 'Only if the number of bolt holes divides by three. An NPS 10 or 12 Class 150 flange has 12 holes, so it can. An NPS 16 flange has 16 holes and can turn by 112.5 or 135 degrees. A quarter turn fits every ASME flange.' },
      { q: 'Why does an ash line leak after the pipe was turned?', a: 'Usually because the old gasket was used again, or grit stayed on the face. Clean both faces, fit a new gasket, and tighten the bolts crosswise in three rounds. If the face is cut deeper than the gasket can fill, change the flange.' },
      { q: 'Do basalt-lined bends fit normal flanges?', a: 'They usually come with their own companion flanges, because the bend has a larger steel casing around the lining. Ask the bend maker for the drilling, then order the pipe flanges to match it.' },
      { q: 'Are plate flanges good enough for ash water?', a: 'They are common there, because the pressure is low and the pipe wears out before the flange does. Steam, fuel oil and feed water need forged flanges.', more: ['/blogs/forged-flange-vs-plate-flange/', 'How forged and plate flanges differ'] },
      { q: 'When should we order for an annual overhaul?', a: 'Alloy flanges first, as soon as the overhaul date is known, because they need forging, heat treatment and tests. Plain Class 150 flanges can follow. The quote gives a date for each line, so you can see what sets the pace.' },
    ],
    near: ['bilaspur', 'raipur', ['/products/flanges/slip-on-flange-for-power-generation/', 'Slip-on flanges for power plants'], ['/materials/alloy-steel-f91-flanges/', 'A182 F91 flanges'], ['/tech-info/weight-chart/', 'Flange weight chart']],
    sources: [
      ['https://www.gem.wiki/Korba_West', 'Global Energy Monitor, Korba West', 'The two new 660 MW units.'],
      ['https://www.ntpc.co.in/sites/default/files/inline-files/Korba%20STPS%20Stage-III_2024-29_Tariff%20Petition.pdf', 'NTPC, Korba tariff petition (PDF)', 'The size of the NTPC station.'],
      ['https://ntpctender.ntpc.co.in/uploads/tech_job_17026.html', 'NTPC, tender for the Talcher ash line', 'Turning, replacing and measuring ash pipes.'],
      ['https://tenders.bhel.com/sites/default/files/tech-spec-cast-basal-lined-bend-fittings-1581321964.pdf', 'BHEL, specification for basalt-lined bends (PDF)', 'Companion flanges that come with the bends.'],
    ],
    closing: 'Send the count for each system and the shutdown date. The quote gives a date for each line, so you can release the slow ones first.',
  },
};
