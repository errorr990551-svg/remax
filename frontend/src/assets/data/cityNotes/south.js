// Notes for city pages in Karnataka, Telangana and Tamil Nadu. Fields are explained in index.js.

export default {
  bengaluru: {
    answer: 'Bengaluru buys much of its equipment from abroad: chillers, pumps, compressors and whole skids. Many of them come with European PN flanges, while the pipes around them follow American sizes. We make both kinds of flange in Mumbai, about 980 km away by road, so the two sides can meet.',
    buyers: {
      title: 'Where Bengaluru’s flange enquiries come from',
      rows: [
        ['Peenya', 'Over 13,000 units, mostly machine and metal work. A Special Investment Region since June 2025', 'Small lots that repeat: size, class, grade and your part number'],
        ['Bommasandra and Jigani', 'Medicine and biotech plants', 'SS 316L, a 3.1 certificate, and the surface finish'],
        ['Electronic City and Whitefield', 'Offices, laboratories and data centres with large chilled water plants', 'The chiller’s flange drawing, PN 10 or PN 16'],
        ['Aerospace and defence suppliers', 'Test benches and high-pressure gas lines', 'Drawing, test medium and the inspection agency'],
      ],
    },
    sections: [
      {
        title: 'PN 16 or Class 150? Measure the bolt circle',
        paras: ['The two look alike from a distance. A ruler tells them apart in a minute, and the table shows why one does not bolt to the other.'],
        table: {
          head: ['Pipe', 'Class 150', 'PN 16', 'Do they bolt together?'],
          rows: [
            ['NPS 2 / DN 50', '4 holes on 120.6 mm', '4 holes on 125 mm', 'No'],
            ['NPS 3 / DN 80', '4 holes on 152.4 mm', '8 holes on 160 mm', 'No'],
            ['NPS 4 / DN 100', '8 holes on 190.5 mm', '8 holes on 180 mm', 'No'],
            ['NPS 6 / DN 150', '8 holes on 241.3 mm', '8 holes on 240 mm', 'The bolts may go in. Ask your engineer before you use it'],
            ['NPS 8 / DN 200', '8 holes on 298.4 mm', '12 holes on 295 mm', 'No'],
            ['NPS 10 / DN 250', '12 holes on 361.9 mm', '12 holes on 355 mm', 'No'],
            ['NPS 12 / DN 300', '12 holes on 431.8 mm', '12 holes on 410 mm', 'No'],
          ],
          note: 'PN 10 is the same as PN 16 up to DN 150. In DN 200 it has 8 holes instead of 12.',
        },
        after: 'The good news is that the pipe fits both. DN 100 and NPS 4 pipe both measure 114.3 mm outside, and DN 200 and NPS 8 pipe measure 219.1 mm. So you keep your pipe and weld on a flange in the standard of the equipment. Measure the pipe in DN 150, because some Indian water pipe is a few millimetres thinner than NPS 6 pipe.',
      },
      {
        title: 'Six questions to the skid maker before it is shipped',
        steps: [
          'Which flange standard and pressure does each connection have: EN 1092-1, ASME B16.5 or JIS?',
          'Is the face raised or flat? A cast iron pump usually wants a flat one on both sides.',
          'What steel or alloy is the flange made of?',
          'Do the bolt holes sit evenly on both sides of the centre line?',
          'Are counter-flanges, bolts and gaskets in the box? Many skids bring them, and then you would buy them twice.',
          'What is the highest pressure and temperature at each connection?',
        ],
        after: 'With these answers the flanges for the pipe side can be ready when the skid arrives. Without them the fitter finds out on the day.',
      },
    ],
    lot: {
      title: 'What the pipe side of a chilled water plant weighs',
      lines: [
        { pcs: 12, type: 'W', cls: '150', nps: '12', grade: 'A105' },
        { pcs: 24, type: 'W', cls: '150', nps: '8', grade: 'A105' },
        { pcs: 30, type: 'S', cls: '150', nps: '6', grade: 'A105' },
        { pcs: 40, type: 'S', cls: '150', nps: '4', grade: 'SS 304' },
        { pcs: 20, type: 'S', cls: '150', nps: '2', grade: 'SS 316L' },
      ],
      text: 'That is about {total} for the ASME side. The PN flanges for the equipment can go in the same lot. Ask for a separate box and a clear label, because a PN 16 flange without a label is easily taken for Class 150.',
    },
    road: { km: 980, via: 'through Pune and Hubballi', time: 'About three days', note: 'Heavy lorries are kept off many city roads at peak hours. Give the hours in which your gate in Peenya, Bommasandra or Electronic City can unload.' },
    order: `1. A105 weld neck, EN 1092-1, PN 16, DN 200, for pipe 219.1 x __ mm: __ pcs (chiller side)
2. A105 weld neck, ASME B16.5, NPS 8, Class 150, RF, Sch 40: 24 pcs (pipe side)
3. A182 F304 slip-on, ASME B16.5, NPS 4, Class 150, RF: 40 pcs
4. A182 F316L slip-on, NPS 2, Class 150, RF: 20 pcs
Chiller or skid: maker __, model __, drawing no. __
Certificate: EN 10204 3.1. PMI: yes / no
Packing: PN and Class flanges in separate boxes
Delivery: Peenya / Bommasandra / Electronic City, PIN __, gate hours __`,
    faqs: [
      { q: 'Does a PN 16 flange fit a Class 150 flange?', a: 'No. In DN 100 the 8 bolts of PN 16 sit on a circle of 180 mm, and those of Class 150 on 190.5 mm. DN 150 comes close, with only 1.3 mm between the circles, but the two are still different standards.', more: ['/tech-info/flange-compatibility-checker/', 'Check if two flanges fit'] },
      { q: 'Can a PN flange be welded to an NPS pipe?', a: 'Yes, in the common sizes, because the outside diameter is the same: 114.3 mm for DN 100 and NPS 4, 219.1 mm for DN 200 and NPS 8. For a weld neck flange give the wall of your pipe as well.' },
      { q: 'Do you make EN 1092-1 and JIS flanges too?', a: 'Yes. Write the standard, the pressure and the size in its own terms, for example EN 1092-1, PN 16, DN 200, or JIS B2220, 10K, 200A. If you only have the old flange, send its outside diameter, bolt circle and holes.', more: ['/standards/en-1092-1/', 'EN 1092-1 flanges'] },
      { q: 'What papers does a biotech plant want with SS 316L flanges?', a: 'Usually an EN 10204 3.1 certificate for each heat and the heat number on each piece. Many also want the alloy checked with a handheld analyser, called PMI. Ask for it on the enquiry, because a test added later costs days.' },
      { q: 'How long does delivery to Peenya take?', a: 'About three days by road from Mumbai, over about 980 km. Common sizes leave the works in 24 to 48 hours. PN flanges and special grades may have to be made first, and the quote gives their date.' },
    ],
    near: ['mysuru', 'chennai', ['/tech-info/flange-dimension-finder/', 'Flange dimension finder'], ['/standards/jis-b2220/', 'JIS B2220 flanges'], ['/market-area/karnataka/', 'Flange supplier in Karnataka']],
    sources: [
      ['https://www.india-briefing.com/news/karnataka-notifies-peenya-as-special-investment-region-38147.html/', 'India Briefing, Peenya (2025)', 'The number of units and the new status.'],
      ['https://pharmchoices.com/api-manufacturers-in-bengaluru-karnataka/', 'PharmChoices, medicine makers in Bengaluru', 'Plants in Bommasandra and Jigani.'],
      'en1092',
    ],
    closing: 'Send the maker’s flange data for each connection. If you do not have it, four measurements of the flange are enough.',
  },

  warangal: {
    answer: 'Around Warangal, water is lifted from the Godavari, coal is mined and burnt at Bhupalpally, and a large textile park is growing. The region needs big flanges for water and small ones for steam. We make both in Mumbai and send them about 860 km by road.',
    buyers: {
      title: 'Who needs flanges around Warangal',
      rows: [
        ['Devadula lift irrigation', 'Pump houses and rising mains. The scheme is to work in full by 2027', 'The drilling on both sides of every joint'],
        ['Kakatiya Mega Textile Park', 'About 1,350 acres, with plants of Youngone and Kitex', 'Steam pressure, and salt in the dye bath. See [Surat](/surat/) for dye house lines'],
        ['Bhupalpally', 'The State’s 1,100 MW Kakatiya power station, and coal mines', 'Tag number for the power station. For mine water see [Bilaspur](/bilaspur/)'],
        ['Madikonda and the city’s workshops', 'Pump repair, food and engineering units', 'Small lists in Class 150, or a sample flange to match'],
      ],
    },
    sections: [
      {
        title: 'Pump house joints: every joint has two owners',
        paras: ['In a pump house the pump, the valve and the pipe come from three makers, and each brings the flange of its own standard. The mistake is made on paper, months before anyone holds a spanner. So write a joint list first: one line for each joint, with both sides.'],
        table: {
          head: ['Joint', 'One side', 'Other side', 'What to order'],
          rows: [
            ['Pump to valve', 'The pump maker’s own drilling', 'The valve: PN 10 or PN 16, often to IS 6392 or EN 1092-1', 'If they differ, a short pipe with a different flange at each end'],
            ['Valve to pipe', 'The valve', 'Steel pipe with nothing on it yet', 'A flange in the valve’s drilling, bored for the pipe'],
            ['Pipe to flow meter', 'The meter maker’s standard', 'Steel pipe', 'Two flanges in the meter’s standard'],
            ['Manholes, ends, air valves', 'Free choice', 'Free choice', 'One drilling for the whole job'],
          ],
        },
        after: 'The list for one pump house fits on a page. Ask each maker to sign the line that concerns them, and the bolts will go in.',
      },
      {
        title: 'Large water flanges: four points that change the offer',
        list: [
          'The highest pressure comes when the pumps stop suddenly, not when they run. Use the surge pressure of the design, not the reading on the gauge.',
          'For cool water above DN 600 a plate flange is often allowed. The specification has to say so.',
          'A large ring may be cut from one plate or welded from segments. Say if you accept segments, and which test the welds need.',
          'State the thickness on every item. A bid without it cannot be compared.',
        ],
        after: 'The guide on [forged and plate flanges](/blogs/forged-flange-vs-plate-flange/) shows both ways of making a large flange, with their limits.',
      },
    ],
    lot: {
      title: 'What the flanges for one pump house can weigh',
      lines: [
        { pcs: 6, ring: [1455, 1224, 40, 32, 39], name: 'Plate flange to drawing, 1,455 mm outside, 40 mm thick, 32 holes' },
        { pcs: 10, type: 'S', cls: '150', nps: '24', grade: 'A105' },
        { pcs: 20, type: 'S', cls: '150', nps: '12', grade: 'A105' },
        { pcs: 4, type: 'B', cls: '150', nps: '24', grade: 'A105' },
        { pcs: 40, type: 'S', cls: '150', nps: '4', grade: 'A105' },
      ],
      text: 'The lot is about {total}. The first line is an example of a flange made to a drawing. Its thickness has to come from your designer, because the pressure of a lift scheme changes along the line.',
    },
    road: { km: 860, via: 'through Solapur and Hyderabad', time: 'About three days', note: 'Many pump houses stand at the end of a village road. Say if a long lorry can turn there, or if the goods should change to a smaller one in Warangal.' },
    order: `Joint list no. __, pump house __
1. Plate flange to drawing __: outside __ mm, bore __ mm, bolt circle __ mm, __ holes of __ mm, thickness __ mm: 6 pcs
   One plate / segments allowed. Weld test: __
2. A105 slip-on, NPS 24, Class 150, or valve drilling PN __: 10 pcs
3. A105 slip-on, NPS 12, Class 150: 20 pcs
4. A105 blind, NPS 24, Class 150: 4 pcs
Design pressure with surge: __ bar. Test pressure: __ bar
Certificate: EN 10204 3.1. Inspection: __
Delivery: pump house at __, PIN __, longest lorry __ m`,
    faqs: [
      { q: 'Which flange drilling do lift irrigation schemes use?', a: 'Often PN 10 or PN 16 to IS 6392 or EN 1092-1 on valves and pipes, while pumps follow their maker’s drawing. The specification of the scheme decides. Check both sides of each joint before you order.' },
      { q: 'How do I join two flanges with different drilling?', a: 'With a short pipe that carries a different flange at each end. Your fabricator can weld it from two of our flanges. Give both drillings, the pipe size and the pressure. Never open up bolt holes to force a fit.' },
      { q: 'Can a large flange be welded from segments?', a: 'Only if the specification allows it. Ask each bidder how the ring is made, how the welds are tested, and if the ring is machined after welding. A ring cut from one plate or a forged ring avoids the question.' },
      { q: 'What do the textile units in the Kakatiya park need?', a: 'A105 flanges in Class 150 or 300 for steam, and stainless ones for process water. SS 304 is enough for clean water. Salt dye baths need SS 316L. Give the steam pressure and the salt content.' },
      { q: 'How long is the road from Mumbai to Warangal?', a: 'About 860 km through Solapur and Hyderabad, or about three days. Large plate flanges may need a lorry of their own, and the quote says so.' },
    ],
    near: ['hyderabad', 'khammam', 'ramagundam', ['/products/flanges/slip-on-flange-for-water-infrastructure/', 'Slip-on flanges for water projects'], ['/products/flanges/blind-flange-for-water-infrastructure/', 'Blind flanges for water projects']],
    sources: [
      ['https://thesouthfirst.com/telangana/devadula-lift-irrigation-project-in-telangana-to-become-fully-operational-by-2027/', 'South First, Devadula lift irrigation', 'The state of the scheme and its date.'],
      ['https://apparelresources.com/business-news/manufacturing/youngones-first-unit-goes-live-telanganas-kakatiya-mega-textile-park/', 'Apparel Resources, Kakatiya Mega Textile Park', 'The size of the park and its plants.'],
      ['https://www.gem.wiki/Kakatiya_Thermal_Power_Project', 'Global Energy Monitor, Kakatiya power station', 'The station near Bhupalpally.'],
      'is6392',
    ],
    closing: 'Start with the joint list. When both sides of each joint are written down, the flange list follows from it.',
  },

  chennai: {
    answer: 'Chennai has two very different flange buyers. The refinery and chemical plants at Manali need pressure class and papers. The desalination plants on the coast need steel that resists sea water. We make flanges for both in Mumbai and send them about 1,330 km by road.',
    buyers: {
      title: 'Where flanges are needed in Chennai',
      rows: [
        ['Manali', 'The CPCL refinery with 10.5 million tonnes a year, and the chemical plants around it', 'Line class, facing, and any NACE clause'],
        ['Nemmeli, Perur and Minjur', 'Desalination plants. Perur, for 400 million litres a day, is due in 2027', 'Which water: sea water, high pressure, brine or product water'],
        ['Ennore and Kattupalli', 'Ports, power stations and a liquefied gas terminal', 'Lowest temperature on gas lines. Coating against salt air'],
        ['Ambattur and Guindy', 'Machine shops, pumps and valves', 'Repeat lots with your part number'],
        ['Oragadam and Sriperumbudur', 'Vehicle and electronics plants', 'Air and cooling water: A105 or SS 304, Class 150'],
      ],
    },
    sections: [
      {
        title: 'A desalination plant has four waters, and each needs its own flange',
        table: {
          head: ['Water', 'Pressure', 'Flange that is often used'],
          rows: [
            ['Sea water, from intake to filters', 'Low', 'Fibreglass or rubber-lined steel. [Super duplex](/materials/super-duplex-2507-flanges/) at the pumps'],
            ['Feed to the membranes', '60 to 82 bar', 'Super duplex F53 weld neck, Class 600'],
            ['Brine back to energy recovery', 'Almost the same, with nearly twice the salt', 'Super duplex F53 weld neck, Class 600'],
            ['Product water', 'Low, hardly any salt', 'SS 316L, Class 150, or plastic pipe'],
          ],
          note: 'At 50 °C an F53 flange holds 103.4 bar in Class 600, but only 51.7 bar in Class 300.',
        },
        after: 'Strength is not the main reason for super duplex. SS 316L in Class 600 holds 80 bar at 50 °C, which would do for most of that range. But a review of such plants calls 316L highly prone to pitting and crevice corrosion in sea water.',
      },
      {
        title: 'Even super duplex can corrode under the gasket',
        paras: ['The same review reports crevice corrosion on super duplex flanges. It starts in the narrow gap between the gasket and the face, where the water stands still. The flange maker can do part of the work, and the site does the rest.'],
        list: [
          'Ask for a PREN of 40 or more on the certificate. This number shows how well the steel resists chloride.',
          'Ask for smooth faces with covers that stay on until the gasket is fitted.',
          'Choose a gasket whose inside edge ends level with the bore. A gap there is a pocket for salt.',
          'Keep grinders used on carbon steel away. Iron dust on the face starts rust.',
          'Some designers want the face overlaid with a nickel alloy. If yours does, write it on the enquiry, and the quote will say if we can supply it.',
        ],
      },
    ],
    lot: {
      title: 'What a mixed lot for the coast and Manali weighs',
      lines: [
        { pcs: 24, type: 'W', cls: '600', nps: '8', grade: 'Super duplex F53' },
        { pcs: 16, type: 'W', cls: '600', nps: '4', grade: 'Super duplex F53' },
        { pcs: 40, type: 'S', cls: '150', nps: '6', grade: 'SS 316L' },
        { pcs: 20, type: 'W', cls: '300', nps: '4', grade: 'A105' },
        { pcs: 10, type: 'W', cls: '300', nps: '6', grade: 'A105' },
      ],
      text: 'In total about {total}. The 24 large super duplex flanges are more than half of the weight and set the date, because the steel has to be forged, quenched and tested. Order them first and let the rest follow.',
    },
    road: { km: 1330, via: 'through Pune, Hubballi and Bengaluru', time: 'About four days', note: 'From October to December the north-east monsoon brings heavy rain to Chennai. Ask for closed boxes with film inside, and store carbon steel under a roof from the first day.' },
    order: `1. A182 F53 (super duplex 2507) weld neck, ASME B16.5, NPS 8, Class 600, facing __, Sch __: 24 pcs
2. A182 F53 weld neck, NPS 4, Class 600, facing __, Sch __: 16 pcs
   PREN 40 or more. Ferritic content and hardness on the certificate. Corrosion test: __
3. A182 F316L slip-on, NPS 6, Class 150, RF: 40 pcs (product water)
4. A105 weld neck, NPS 4, Class 300, RF, Sch 40: 20 pcs (Manali, line class __)
Certificate: EN 10204 3.1 / 3.2 by __
Delivery: Nemmeli / Perur / Manali / Ambattur, PIN __
Needed by: __`,
    faqs: [
      { q: 'Which flange goes on the high-pressure side of a desalination plant?', a: 'Mostly a super duplex weld neck in Class 600, such as A182 F53. The feed reaches 60 to 82 bar. At 50 °C this flange holds 103.4 bar, while the same steel in Class 300 holds only 51.7 bar.' },
      { q: 'Can SS 316L be used with sea water?', a: 'Not for long. It pits, and it corrodes under gaskets where the water stands still. Use it for the product water. For sea water and brine, designers choose super duplex, or fibreglass and lined pipe where the pressure is low.' },
      { q: 'What should a certificate for super duplex flanges show?', a: 'The composition with the PREN value, the heat treatment with quenching, the ferrite content, and the results for strength and hardness. Some projects add an impact test and a corrosion test. Name them on the enquiry, because they need test pieces from the same heat.', more: ['/blogs/duplex-vs-super-duplex/', 'Duplex and super duplex compared'] },
      { q: 'Do lines at the Manali refinery need ring joint flanges?', a: 'Some do. Refinery specifications often ask for ring joint faces in the higher classes and on hydrogen lines. Your line class states it. If you replace a single flange, look at the old face: a groove means ring joint.' },
      { q: 'How do you protect flanges from Chennai’s salt air?', a: 'Carbon steel flanges travel oiled, in closed boxes. Stainless and duplex flanges go in boxes of their own. On the site, keep the boxes shut, off the ground and under a roof until the week of assembly.' },
    ],
    near: ['tiruchirappalli', 'coimbatore', 'bengaluru', ['/blogs/rtj-vs-raised-face-flange/', 'Ring joint or raised face'], ['/market-area/tamil-nadu/', 'Flange supplier in Tamil Nadu']],
    sources: [
      ['https://www.dtnext.in/news/chennai/perur-desalination-plant-to-add-400-mld-to-chennais-water-supply-by-2027', 'DT Next, Perur desalination plant', 'Its size and date.'],
      ['https://www.psuconnect.in/psu-news/ioc-subsidiary-cpcl-plans-manali-refinery-expansion-to-2-8-lakh-bpd/62878', 'PSU Connect, CPCL refinery at Manali', 'The refinery’s present capacity.'],
      ['https://www.waterworld.com/home/article/16200493/fitting-the-pieces-selecting-materials-for-membrane-plants', 'WaterWorld, Materials for membrane plants', 'Which materials suit which part of the plant.'],
      ['https://www.deswater.com/DWT_articles/TDWT_I_31_01-03_tfja/TDWT_A_10514232/TDWT_A_10514232_O.pdf', 'Desalination and Water Treatment, review of corrosion (2011, PDF)', 'Crevice corrosion of 316L and of super duplex flanges.'],
    ],
    closing: 'Write the kind of water beside each line. For Manali, add the line class. Those words decide the steel.',
  },

  tiruchirappalli: {
    answer: 'The workshops around Tiruchirappalli build boiler parts, for BHEL and for others. For them a flange is only as good as its papers: the right SA number, the boiler form, and a heat number that can be followed to the end. We make flanges in Mumbai and send them about 1,330 km by road.',
    buyers: {
      title: 'Who works with flanges in the Trichy region',
      rows: [
        ['Thuvakudi and the ancillary estates', 'Fabricators of boiler parts. BHEL gives out over 240,000 tonnes of such work a year', 'SA number, drawing, boiler form, quality plan'],
        ['Ariyalur', 'Seven cement factories around the town', 'Air, water and waste heat steam lines, each with its temperature'],
        ['Golden Rock', 'The railway workshop and its suppliers', 'Drawing and part number'],
        ['Water supply contractors', 'Mains and pump houses along the Cauvery', 'Drilling of pump and valve. The joint list for [Warangal](/warangal/) works here too'],
      ],
    },
    sections: [
      {
        title: 'The papers a boiler fabricator needs with each flange lot',
        table: {
          head: ['Paper', 'What it proves', 'Ask for it'],
          rows: [
            ['EN 10204 3.1 certificate', 'Composition and strength of each heat', 'On the enquiry'],
            ['The SA number, such as SA-105 or SA-182 F22', 'That the forging meets the ASME boiler code, not only the ASTM standard', 'On the enquiry. An A105 certificate alone may be refused'],
            ['Form IV Part D', 'That the flange was made and tested under the Indian Boiler Regulations', 'Before production starts, because the inspector has a part in it'],
            ['Heat treatment chart', 'Temperature and time in the furnace', 'For F11, F22 and [F91](/materials/alloy-steel-f91-flanges/)'],
            ['Hardness report', 'That the heat treatment worked', 'For F22 and F91, on each piece or by sample as your plan says'],
          ],
          note: 'Ask whether the boiler form can be given for your item. The quote will answer it in writing.',
        },
        after: 'Send the quality plan with its revision number. A plan that arrives after production cannot be followed any more.',
      },
      {
        title: 'Your heat treatment after welding: compare two numbers',
        paras: [
          'A joint in F11, F22 or F91 is normally heated again after welding. If that heat goes above the temperature at which the flange was tempered, the flange gets softer and can fall below its required strength.',
          'So read the tempering temperature on the flange certificate and set it beside the temperature in your welding procedure. Yours has to stay below it. If the two are close, settle it before the order. The flange can then be tempered with your joint in mind.',
        ],
      },
      {
        title: 'Move the heat number before you machine',
        paras: ['Fabricators often shorten, bore or drill a flange. If the cut removes the stamp, the piece loses its papers, and the inspector may reject it.'],
        steps: [
          'Mark the new place on the drawing, on a surface that stays.',
          'Copy the heat number there, in front of your inspector if the plan asks for it.',
          'Note old and new place in the register.',
          'Only then put the flange on the machine.',
        ],
      },
    ],
    lot: {
      title: 'What the flanges for a set of boiler parts weigh',
      lines: [
        { pcs: 24, type: 'W', cls: '600', nps: '4', sch: '80', grade: 'F22' },
        { pcs: 12, type: 'W', cls: '900', nps: '6', sch: '80', grade: 'F91' },
        { pcs: 16, type: 'W', cls: '1500', nps: '2', sch: '160', grade: 'F22' },
        { pcs: 30, type: 'W', cls: '300', nps: '4', grade: 'A105' },
        { pcs: 40, type: 'K', cls: '600', nps: '1', sch: '80', grade: 'A105' },
      ],
      text: 'That is about {total} in three steels. Ask for each steel in its own box with its own set of certificates. Your store can then release one part without searching through the papers of the others.',
    },
    road: { km: 1330, via: 'through Pune, Bengaluru and Salem', time: 'About four days', note: 'If the lot has to pass an inspection at your gate, send the certificates ahead by email. The goods can then be checked against them on the day they arrive.' },
    order: `Drawing __ rev __, quality plan __ rev __
1. SA-182 F22 Class 3 weld neck, ASME B16.5, NPS 4, Class 600, RF, Sch 80: 24 pcs
2. SA-182 F91 weld neck, NPS 6, Class 900, RF, Sch 80: 12 pcs
3. SA-182 F22 Class 3 weld neck, NPS 2, Class 1500, RF, Sch 160: 16 pcs
4. SA-105 weld neck, NPS 4, Class 300, RF, Sch 40: 30 pcs
Boiler form IV Part D: yes / no. Inspection by: __
Our heat treatment after welding: __ °C for __ hours
Certificate: EN 10204 3.1 with SA number, heat treatment chart, hardness
Delivery: Thuvakudi / Ariyalur / __, PIN __`,
    faqs: [
      { q: 'Is A105 the same as SA-105?', a: 'It is the same steel. SA-105 is the number under which the ASME boiler code lists it. Boiler inspectors and fabricators often ask for the SA number on the certificate and on the flange, so write it on the enquiry.' },
      { q: 'Form III-C or Form IV Part D: which one is right now?', a: 'Form IV Part D. The boiler regulations of October 2026 gave the forms new numbers, and the flange form is one of them. For flanges certified before the change, ask your boiler inspector which papers are accepted.', more: ['/blogs/ibr-approved-fittings-guide/', 'What the boiler rules ask for'] },
      { q: 'Does the flange maker have to be on an approved list?', a: 'That depends on your contract. Some drawings and quality plans name the makers that may be used. Read the plan first, and copy such a condition into your enquiry. The answer in the quote is then clear.' },
      { q: 'Can we machine the flanges after delivery?', a: 'Yes, but move the heat number first. If machining removes the stamp, the flange has no papers any more. Leave enough thickness, too: the flange must not end up thinner than its standard or your drawing allows.' },
      { q: 'What should we tell you if the joint is heated after welding?', a: 'The temperature and the time of your heat treatment, and how often it is repeated. We need them before the forging is tempered. The tempering temperature should lie above yours, so that the flange keeps its strength.' },
    ],
    near: ['salem', 'madurai', 'coimbatore', ['/materials/alloy-steel-f11-f22-flanges/', 'F11 and F22 flanges'], ['/market-area/tamil-nadu/', 'Flange supplier in Tamil Nadu']],
    sources: [
      ['https://knnindia.co.in/news/newsdetails/msme/bhel-trichy-to-upskill-vendor-msme-workforce-to-meet-higher-standards', 'KNN India, BHEL Tiruchirappalli and its suppliers', 'The amount of work given to outside shops.'],
      ['https://www.dtnext.in/news/tamilnadu/auxiliary-units-future-bright-as-orders-surge-in-bhel-828705', 'DT Next, ancillary units of Tiruchirappalli', 'Orders for the workshops around BHEL.'],
      ['https://en.wikipedia.org/wiki/Ariyalur', 'Wikipedia, Ariyalur', 'The cement factories.'],
      'ibr',
      'a182',
    ],
    closing: 'Send the drawing and the quality plan numbers with the list. The papers are part of the product here, so they belong in the first enquiry.',
  },
};
