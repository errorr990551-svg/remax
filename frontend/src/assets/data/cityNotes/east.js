// Notes for city pages in Odisha, Jharkhand and West Bengal. Fields are explained in index.js.

export default {
  rourkela: {
    answer: 'Rourkela’s steel plant is due to grow from about 4.5 to 9.8 million tonnes a year by 2030. Its flanges range from very large ones on gas and water mains to small, very clean ones on oxygen lines. We make flanges in Mumbai and send them about 1,500 km by road.',
    buyers: {
      title: 'Where flanges are used in and around Rourkela',
      rows: [
        ['SAIL Rourkela Steel Plant', 'A new coke oven battery and pellet plant are being built as part of the expansion', 'The shop, the medium and the drawing number. Old and new shops may use different drilling'],
        ['The power units that serve the plant', 'Steam, cooling water and ash lines', 'Class and temperature for steam. For ash water see [flanges for Korba](/korba/)'],
        ['Kalunga and Mandiakudar', 'Sponge iron, castings and engineering units', 'A105 slip-on and blind flanges in Class 150, in repeat sizes'],
        ['Rajgangpur', 'Cement and refractory works', 'Compressed air and cooling water, line by line'],
      ],
    },
    sections: [
      {
        title: 'Oxygen lines: say so before the flange is made',
        paras: [
          'A steel plant moves oxygen by pipe from the air separation plant to the converters and furnaces. Oil, grease or loose rust inside such a line can catch fire. So the flange has to be prepared for oxygen from the start.',
        ],
        list: [
          'Write “for oxygen service, degreased” on the line, and name the cleaning standard your plant follows. The gas industry’s own guide is AIGA 012.',
          'No rust oil. An oiled flange from the shelf is not clean enough after a wipe with a cloth.',
          'Ask for each piece to be sealed in a plastic bag, with the faces covered. Keep the bag closed until the joint is made.',
          'Many plants use stainless steel at valves and pressure reducing stations, because fast gas hits the wall there. Follow your plant’s standard.',
          'Gaskets and studs have to be just as clean.',
        ],
        after: 'Cleaning for oxygen is a separate job with its own record. Ask for it on the enquiry, and the quote will say if we can supply the lot cleaned.',
      },
      {
        title: 'Which shop is the flange for?',
        table: {
          head: ['Shop', 'What flows', 'Flange to ask about'],
          rows: [
            ['Coke ovens and blast furnace', 'Gas at low pressure, in very wide pipes', 'Large flanges and blinds to a drawing, [forged or plate](/blogs/forged-flange-vs-plate-flange/)'],
            ['Steel melting', 'Oxygen, argon, nitrogen', 'Class 150 or 300, cleaned and bagged'],
            ['Plate and strip mills', 'Descaling water at very high pressure', '[Class 1500](/products/flanges/high-pressure-flange-manufacturer/) weld neck, ring joint or raised face as drawn'],
            ['Water treatment, all shops', 'Cooling water in large mains', '[B16.47 Series A or B](/blogs/asme-b16-47-series-a-vs-series-b/), or slip-on up to NPS 24'],
          ],
          note: 'At 50 °C an A105 flange holds 150 bar in Class 900 and 250 bar in Class 1500. Compare that with the pump of your descaling system.',
        },
      },
    ],
    lot: {
      title: 'What a mixed list from a steel plant weighs',
      lines: [
        { pcs: 6, series: 'B', cls: '150', nps: '36', wall: 0.375, grade: 'A105' },
        { pcs: 12, type: 'S', cls: '150', nps: '24', grade: 'A105' },
        { pcs: 24, type: 'W', cls: '150', nps: '4', grade: 'SS 304L' },
        { pcs: 8, type: 'W', cls: '1500', nps: '4', sch: '160', grade: 'A105' },
        { pcs: 40, type: 'S', cls: '150', nps: '8', grade: 'A105' },
      ],
      text: 'The list is about {total}. Keep the stainless oxygen flanges in their own sealed box and out of the crate with the carbon steel. Oil from the other pieces is enough to spoil them.',
    },
    road: { km: 1500, via: 'through Nagpur, Raipur and Sambalpur', time: 'About four days', note: 'Heavy pieces for the steel plant need a gate pass and a crane slot. Give the name of the stores officer with the PIN, so that the driver can call before arriving.' },
    order: `1. A105 weld neck, ASME B16.47 Series B, NPS 36, Class 150, bore __ mm: 6 pcs
2. A182 F304L weld neck, NPS 4, Class 150, Sch 40, for oxygen, degreased to __: 24 pcs
3. A105 weld neck, NPS 4, Class 1500, Sch 160, facing __ (descaling water): 8 pcs
4. A105 slip-on, NPS 8, Class 150: 40 pcs
Shop: coke ovens / blast furnace / steel melting / mills
Old line: outside diameter __, bolt circle __, holes __ x __ mm
Certificate: EN 10204 3.1
Delivery: steel plant gate __ / Kalunga / Rajgangpur, PIN __`,
    faqs: [
      { q: 'Which flanges can be used on an oxygen line?', a: 'Flanges that are free of oil, grease and loose scale, and sealed after cleaning. Many plants use stainless steel at valves and pressure reducing stations and carbon steel elsewhere. The plant’s oxygen standard decides. Say “for oxygen service” on the enquiry.' },
      { q: 'What class does descaling water need?', a: 'It depends on the pump. At 50 °C an A105 flange holds 150 bar in Class 900, 250 bar in Class 1500 and 417 bar in Class 2500. Take the highest pressure the pump can give, not the usual one.' },
      { q: 'Do Series A and Series B flanges fit each other?', a: 'No. In NPS 36, Class 150, Series A has 32 holes on a bolt circle of 1,086 mm. Series B has 44 smaller holes on a circle of 1,009 mm. Check which one the old main has before you order.' },
      { q: 'Can small units in Kalunga order a few pieces?', a: 'Send the list as it is. The quote says for each line if we can make it in that quantity. It helps to put all sizes for the next months on one list, because one lot with one set of certificates is easier to receive and check.' },
      { q: 'How long is the trip from Mumbai to Rourkela?', a: 'About 1,500 km through Nagpur, Raipur and Sambalpur, or about four days for a lorry. The quote gives the date each line is ready to leave.' },
    ],
    near: ['sambalpur', 'jamshedpur', ['/products/flanges/high-temperature-cryogenic-flange/', 'Flanges for very hot and very cold lines'], ['/materials/stainless-steel-304-flanges/', 'SS 304L flanges'], ['/market-area/odisha/', 'Flange supplier in Odisha']],
    sources: [
      ['https://www.argusmedia.com/en/news-and-insights/latest-market-news/2756322-india-s-sail-to-double-rourkela-steel-plant-capacity', 'Argus Media, Rourkela Steel Plant (November 2025)', 'Present capacity and the plan for 2030.'],
      ['https://www.constructionworld.in/steel-news/rourkela-steel-plant-to-double-capacity-to-9.8-mt/82079', 'Construction World, Rourkela expansion', 'The coke oven battery and pellet plant under construction.'],
      'oxygen',
      ['https://asiaiga.org/uploaded_docs/en_AIGA_21_20_Oxygen_Pipeline_and_Piping_Systems.pdf', 'Asia Industrial Gases Association, Oxygen pipelines (PDF)', 'Materials for oxygen piping.'],
      'b1647',
    ],
    closing: 'Name the shop and the medium for each line, and mark the oxygen lines clearly. They follow a different path through the works.',
  },

  bhubaneswar: {
    answer: 'Flange orders placed in Bhubaneswar often go somewhere else: to the refinery and fertiliser plants at Paradip, or to the steel belt at Kalinganagar and Angul. We make the flanges in Mumbai, bill your office and send the goods to the site, about 1,650 km by road.',
    buyers: {
      title: 'Where flanges ordered in Bhubaneswar are used',
      rows: [
        ['Paradip: refinery', 'Indian Oil’s refinery. A PX-PTA unit was 95% ready in mid-2026, and a large petrochemical complex is planned', 'The line class, the facing and any NACE clause'],
        ['Paradip: fertiliser', 'Paradeep Phosphates can make about 2 million tonnes of sulphuric acid a year', 'Acid strength in per cent and the highest temperature'],
        ['Paradip: port', 'Coal, ore and oil berths', 'Sea water inside the pipe, or only salt air outside? Inside, many projects choose [super duplex](/materials/super-duplex-2507-flanges/) or lined steel. Outside, coated A105 often does'],
        ['Mancheswar, Chandaka, Khurda', 'Engineering, food and packaging units', 'Small lots in A105 and SS 304, Class 150'],
        ['City water contractors', 'Pump houses and mains', 'The drilling of the valves, PN 10 or PN 16'],
      ],
    },
    sections: [
      {
        title: 'Sulphuric acid: strong is easier than weak',
        paras: ['It sounds wrong, but steel copes better with strong sulphuric acid than with diluted acid. This is why the strength in per cent belongs on every enquiry from a fertiliser plant.'],
        table: {
          head: ['Acid', 'Flange that is often used', 'What to watch'],
          rows: [
            ['93 to 98%, cool and slow', 'Carbon steel', 'Flow speed. Fast acid strips the protective layer from the steel'],
            ['93 to 98%, faster flow or valves', 'SS 316L', 'Rain or wash water in a dead end. It thins the acid'],
            ['Between these, or warm', 'Alloy 20', 'Chloride in the acid'],
            ['Weak acid', 'Lined pipe or a nickel alloy', 'The liner has to cover the flange face too'],
          ],
          note: 'A starting point only. Your process engineer or the licensor decides the grade.',
        },
        after: 'Phosphoric acid made from rock carries chloride and fluoride, and ordinary 316L may not last in it. Ask the acid plant’s designer for the grade, and send us that grade. If we cannot supply it, the quote will say so.',
      },
      {
        title: 'Billed in Bhubaneswar, delivered at Paradip',
        steps: [
          'Give the billing address with its GSTIN, and the site address with its PIN. The invoice and the e-way bill carry both.',
          'Name a person at the site. The driver needs a gate pass, and an office in the city cannot arrange it in an hour.',
          'Say where the original certificates go. The site needs a copy with the goods, or the store may not accept the lot.',
          'Ask the site to sign for the number of boxes and report damage the same day.',
        ],
      },
    ],
    lot: {
      title: 'What a mixed lot for Paradip weighs',
      lines: [
        { pcs: 20, type: 'W', cls: '300', nps: '6', grade: 'A105' },
        { pcs: 24, type: 'S', cls: '150', nps: '4', grade: 'SS 316L' },
        { pcs: 10, type: 'W', cls: '150', nps: '6', grade: 'Super duplex F53' },
        { pcs: 30, type: 'S', cls: '150', nps: '10', grade: 'A105' },
        { pcs: 10, type: 'B', cls: '150', nps: '10', grade: 'A105' },
      ],
      text: 'The lot is about {total} in three steels. Near the sea, bare carbon steel rusts within days. Ask for oiled faces and closed boxes, and open them under a roof.',
    },
    road: { km: 1650, via: 'through Nagpur, Raipur and Sambalpur', time: 'About five days', note: 'Paradip is another 100 km or a little more from Bhubaneswar. If the goods go straight to the site, give that PIN and not the one of your office.' },
    order: `1. A105 weld neck, ASME B16.5, NPS 6, Class 300, RF, Sch 40: 20 pcs
2. A182 F316L slip-on, NPS 4, Class 150, RF: 24 pcs. Medium: sulphuric acid __%, __ °C
3. A182 F53 (super duplex 2507) weld neck, NPS 6, Class 150, Sch 40, for sea water: 10 pcs
4. A105 slip-on, NPS 10, Class 150, RF: 30 pcs
Certificate: EN 10204 3.1, one copy with the goods
Bill to: __, GSTIN __
Deliver to: Paradip / Kalinganagar / Angul / Mancheswar, PIN __, contact person __
Needed by: __`,
    faqs: [
      { q: 'Which flange is used for 98% sulphuric acid?', a: 'For cool, slow acid of 93 to 98%, carbon steel is common. Where the acid moves faster, plants use SS 316L. The danger is water: where acid is diluted, both are attacked. Give the strength, the temperature and the flow speed.' },
      { q: 'Can the invoice go to Bhubaneswar and the flanges to Paradip?', a: 'Yes. Give the billing address with the GSTIN and the site address with its PIN. The e-way bill has a field for each. Add a contact person at the site, so that the lorry gets through the gate.' },
      { q: 'How should flanges be packed for a port town?', a: 'In closed boxes, with oil on the machined faces and stainless steel in a box of its own. Salt air rusts bare carbon steel quickly. Store the boxes off the ground and under a roof.' },
      { q: 'Do you supply flanges for city water projects?', a: 'Yes. Check the valve first: water valves in India are often drilled to PN 10 or PN 16, and an ASME Class 150 flange does not fit most of them. Send the drilling or the valve drawing.', more: ['/products/flanges/slip-on-flange-for-water-infrastructure/', 'Slip-on flanges for water projects'] },
      { q: 'How long does it take to reach Bhubaneswar?', a: 'About five days for roughly 1,650 km. A lorry that goes straight to Paradip or Kalinganagar takes about the same time. The quote gives the date the goods leave Mumbai.' },
    ],
    near: ['cuttack', 'berhampur', 'rourkela', ['/materials/hastelloy-c276-flanges/', 'Hastelloy C-276 flanges'], ['/market-area/odisha/', 'Flange supplier in Odisha']],
    sources: [
      ['https://www.ogj.com/refining-processing/news/55395162/indian-oil-to-commission-refinery-expansions-by-yearend', 'Oil and Gas Journal, Indian Oil’s projects (2026)', 'Progress of the PX-PTA unit at Paradip.'],
      ['https://www.outlookbusiness.com/corporate/paradeep-phosphates-q4-net-profit-dips-96-on-higher-cost-fy26-profit-surges-52', 'Outlook Business, Paradeep Phosphates (2026)', 'Acid capacity at Paradip.'],
      ['https://www.rolledalloys.ca/environments/sulfuric-acid/', 'Rolled Alloys, Sulphuric acid', 'Which steels and alloys suit which strength.'],
      ['https://www.scribd.com/document/339379061/acid-faq-pdf', 'Sulphuric acid FAQ (copy)', 'Carbon steel for strong acid, and the limits on flow speed.'],
    ],
    closing: 'Write the medium beside each line and the site’s PIN at the bottom. The quote covers the goods up to that gate.',
  },

  ranchi: {
    answer: 'Many flanges used in India’s steel plants and mines are first described on paper in Ranchi, by MECON and other design offices. We supply what those documents ask for. The works is in Mumbai, about 1,700 km away by road. This page also shows how to word a flange item so that all bids compare.',
    buyers: {
      title: 'Who asks for flanges in Ranchi',
      rows: [
        ['Design offices such as MECON', 'Specifications and tenders for steel plants, for example the new coke oven battery at Burnpur', 'Item and clause number, so that our quote can follow the same order'],
        ['Heavy Engineering Corporation, Dhurwa', 'Heavy equipment for steel and mining', 'Drawing number, revision and quantity for each machine'],
        ['Tupudana and Namkum', 'Fabrication, pump and engineering units', 'Class 150 and 300 in A105, with your part number'],
        ['Water and mine contractors', 'Mains, pump houses, dewatering', 'The table the tender names, and the valve’s drilling'],
      ],
    },
    sections: [
      {
        title: 'How to write a flange item so that every bidder prices the same thing',
        paras: ['A vague item brings bids that cannot be compared, and the lowest one is often for a different flange. Five small changes fix most of it.'],
        table: {
          head: ['Instead of', 'Write'],
          rows: [
            ['MS flange, 200 mm, heavy duty', 'Slip-on flange, ASME B16.5, NPS 8, Class 150, raised face, forged to ASTM A105'],
            ['IS flange, 300 dia', 'Plate flange, IS 6392, PN 10, DN 300, flat face, for pipe of 323.9 mm outside diameter'],
            ['SS flange with TC', 'Flange in ASTM A182 F316L, with an EN 10204 3.1 certificate for each heat number'],
            ['Rate per kg', 'Rate per piece, with the weight of one piece stated'],
            ['As per approved make', 'Name of the forging maker in the bid, and inspection before dispatch'],
          ],
        },
        after: 'If you add only one word, add “forged” or “plate”. When the item says nothing, some bidders price a forging and others a piece cut from plate. Our guide on [forged and plate flanges](/blogs/forged-flange-vs-plate-flange/) shows where each is right.',
      },
      {
        title: 'Three gaps that come back as queries',
        list: [
          'Weld neck without a pipe schedule. The bore cannot be machined until it is known.',
          'An Indian size with an American class, such as “DN 200, Class 150, PN 16”. A DN 200 flange in PN 16 has 12 holes, and an NPS 8 flange in Class 150 has 8. Name one standard.',
          'A list of tests without a limit. “Hardness test” is not enough. “Maximum 187 HBW” is.',
        ],
        after: 'Copy the order text below as a pattern for your own schedule.',
      },
    ],
    lot: {
      title: 'What a typical tender schedule weighs',
      lines: [
        { pcs: 60, type: 'S', cls: '150', nps: '8', grade: 'A105' },
        { pcs: 40, type: 'S', cls: '150', nps: '12', grade: 'A105' },
        { pcs: 24, type: 'W', cls: '300', nps: '6', grade: 'A105' },
        { pcs: 20, type: 'B', cls: '150', nps: '8', grade: 'A105' },
        { pcs: 30, type: 'S', cls: '150', nps: '3', grade: 'SS 316L' },
      ],
      text: 'Five items, {pieces} pieces and about {total}. Put the weight of one piece in your estimate. If the weight in a bid is much lower than the table, ask why before you compare rates.',
    },
    road: { km: 1700, via: 'through Nagpur and Raipur', time: 'About four days', note: 'For goods that go to a plant in another State, such as Burnpur or Bhilai, give that address in the bid. Freight and the e-way bill follow the real destination.' },
    order: `Item 1. Slip-on flange, ASME B16.5, NPS 8, Class 150, raised face, forged, ASTM A105: 60 pcs
Item 2. Slip-on flange, ASME B16.5, NPS 12, Class 150, raised face, forged, ASTM A105: 40 pcs
Item 3. Weld neck flange, ASME B16.5, NPS 6, Class 300, raised face, Sch 40, ASTM A105: 24 pcs
Item 4. Slip-on flange, ASTM A182 F316L, NPS 3, Class 150, raised face: 30 pcs
Certificate: EN 10204 3.1, heat number on each piece
Inspection before dispatch: yes / no, by __
Tender no. __, due date __. Deviations, if any, to be listed
Delivery: __, PIN __`,
    faqs: [
      { q: 'Can you quote against a tender schedule?', a: 'Yes. Send the item numbers, the text of each item, the quantity and the due date. Ask for a quote with your numbering and with a list of every point that differs from the text. Your technical check is then short.' },
      { q: 'DN 200 or NPS 8: which should a tender use?', a: 'Either, but with one standard. DN 200 in PN 16 has 12 bolt holes on a 295 mm circle. NPS 8 in Class 150 has 8 holes on a 298.4 mm circle. The pipe is the same size, but the flanges do not bolt together.' },
      { q: 'Is a plate flange in IS 2062 the same as an A105 flange?', a: 'No. IS 2062 is a standard for steel plate, and A105 is one for forgings. A plate flange can be right for cool water. For steam, gas and oil, specifications normally ask for a forging.' },
      { q: 'What proof should the tender ask for?', a: 'An EN 10204 3.1 certificate for each heat, the heat number stamped on every piece, and a size report for one piece of each item. For large lots add an inspection at the maker’s works before dispatch.', more: ['/blogs/mtc-en10204-explained/', 'What a 3.1 certificate shows'] },
      { q: 'Can flanges go from Mumbai straight to the project site?', a: 'Yes. The office in Ranchi can order, and the lorry goes to the site. A full load takes about four days to Ranchi. Give the site’s PIN and a contact person there.' },
    ],
    near: ['jamshedpur', 'bokaro', 'dhanbad', ['/products/flanges/bulk-flange-orders/', 'Build a flange list with weights'], ['/market-area/jharkhand/', 'Flange supplier in Jharkhand']],
    sources: [
      ['https://steel.gov.in/sites/default/files/Overview%20of%20MECON%20Limited.pdf', 'Ministry of Steel, Overview of MECON (PDF)', 'What MECON does, and its office in Ranchi.'],
      ['https://news.metal.com/newscontent/104152659-sail-iisco-advances-coke-oven-expansion-with-fresh-equipment-tenders', 'SMM, tenders for the coke oven battery at Burnpur (2026)', 'MECON as the consultant for a steel plant project.'],
      'is6392',
      ['https://www.trukky.com/blog/mumbai-to-ranchi-transport-service/', 'Trukky, Mumbai to Ranchi', 'Distance and days on the road.'],
    ],
    closing: 'Send the schedule as it is, and mark the items you are not sure about. It is quicker to settle them before the rate than after the order.',
  },

  durgapur: {
    answer: 'Durgapur has a steel plant, an alloy steel plant and power stations within a few kilometres, and all of them are being renewed. Old mains with odd drilling meet new equipment with standard flanges. We make both kinds in Mumbai and send them about 1,900 km by road.',
    buyers: {
      title: 'Durgapur’s flange buyers',
      rows: [
        ['Durgapur Steel Plant', '2.2 million tonnes a year', 'Medium and measured drilling for old mains. Plate or forged'],
        ['Alloy Steels Plant', '234,000 tonnes a year. SAIL has cleared the first stage of a large upgrade', 'The equipment maker’s flange standard for each new package'],
        ['Damodar Valley Corporation', 'A new 800 MW unit. BHEL got the first go-ahead in June 2026', 'Alloy flanges by line number, with the quality plan'],
        ['Fabrication and engineering shops', 'Structures, ducts, vessels and spares for the plants', 'Your drawing, or a sample with its four main sizes'],
      ],
    },
    sections: [
      {
        title: 'How to measure an old flange that is still on the line',
        paras: ['The steel plant dates from the late 1950s, and a flange on an old gas or water main may match no chart of today. Measure it before the shutdown, not during it.'],
        steps: [
          'Count the bolt holes, and measure one hole that is not worn.',
          'For the bolt circle, measure from the outer edge of one hole to the inner edge of the hole straight opposite. That distance is the bolt circle.',
          'If you cannot reach the opposite side, measure from centre to centre of two neighbouring holes and multiply by the number in the table.',
          'Measure the outside diameter in two directions. Old large flanges are not always round.',
          'Note the thickness, the facing and the outside diameter of the pipe.',
        ],
        table: {
          head: ['Holes in the flange', 'Multiply the distance between two holes by'],
          rows: [
            ['8', '2.613'],
            ['12', '3.864'],
            ['16', '5.126'],
            ['20', '6.392'],
            ['24', '7.661'],
            ['28', '8.931'],
            ['32', '10.202'],
          ],
          note: 'Example: 16 holes, 105.3 mm apart, give a bolt circle of 540 mm. That is an NPS 16 flange in Class 150.',
        },
        after: 'Then compare the figures with the [flange dimension finder](/tech-info/flange-dimension-finder/). If nothing matches, send the measurements, and the flange is made to them.',
      },
      {
        title: 'Blinds for coke oven and blast furnace gas',
        paras: [
          'ASME B16.48 lists spectacle blinds only up to NPS 24. Gas mains are often wider. A blind for them is made to a drawing, and its thickness has to be worked out from the size and the test pressure.',
          'Coke oven gas also carries tar and hydrogen sulphide. Ask your safety department whether they set a hardness limit for flanges and bolts on that line, and write it on the order.',
        ],
      },
    ],
    lot: {
      title: 'What a repair list for old mains weighs',
      lines: [
        { pcs: 10, type: 'S', cls: '150', nps: '24', grade: 'A105' },
        { pcs: 4, type: 'B', cls: '150', nps: '24', grade: 'A105' },
        { pcs: 4, series: 'B', cls: '150', nps: '42', wall: 0.375, grade: 'A105' },
        { pcs: 16, type: 'S', cls: '150', nps: '16', grade: 'A105' },
      ],
      text: 'Only {pieces} pieces, but about {total}. An NPS 24 blind alone weighs about 185 kg. Say how the pieces come off the lorry and up to the pipe, and ask for threaded lifting holes if your drawing allows them.',
    },
    road: { km: 1900, via: 'through Nagpur, Raipur and Ranchi', time: 'About five days', note: 'For a shutdown, fix the last day on which the goods must stand in your store, and count back. Five days on the road and one for unloading are part of the plan.' },
    order: `1. Slip-on flange to match an old main:
   outside diameter __ mm, bolt circle __ mm, __ holes of __ mm, thickness __ mm, pipe __ mm
2. A105 slip-on, ASME B16.5, NPS 24, Class 150: 10 pcs
3. A105 blind, NPS 24, Class 150: 4 pcs
4. A105 weld neck, ASME B16.47 Series B, NPS 42, Class 150, bore __ mm: 4 pcs
Medium: blast furnace gas / coke oven gas / water, __ bar
Hardness limit, if any: __ HBW
Certificate: EN 10204 3.1
In our store by: __
Delivery: Durgapur, gate __, PIN __`,
    faqs: [
      { q: 'How do I measure the bolt circle when I cannot reach across the flange?', a: 'Measure from the centre of one hole to the centre of the next, then multiply. For 12 holes multiply by 3.864, for 16 by 5.126, for 20 by 6.392 and for 24 by 7.661. The result is the bolt circle.' },
      { q: 'Can a flange be made to old drilling that no standard lists?', a: 'Yes, to your measurements or drawing. Give the outside diameter, bolt circle, number and size of holes, thickness, facing and bore. Ask for one piece to be checked against a paper template before the rest are drilled.', more: ['/products/flanges/custom-special-flange-manufacturer/', 'Flanges made to your drawing'] },
      { q: 'Is there a standard for spectacle blinds above NPS 24?', a: 'Not in ASME B16.48, which ends at NPS 24. Larger ones are made to a drawing, with a thickness calculated for the pressure they must hold. Give the pipe size, the flange drilling and the test pressure.' },
      { q: 'Series A or Series B for a new flange on a 42-inch main?', a: 'Whatever the other half of the joint has. If both halves are new, Series B is lighter and uses more, smaller bolts. Series A is heavier, and some equipment makers ask for it.' },
      { q: 'How early should we order for a shutdown in Durgapur?', a: 'Count back from the day the goods must be in your store: about five days on the road, plus the working days for each line in our quote. Large and odd sizes are forged or cut for you, so they come first.' },
    ],
    near: ['asansol', 'bokaro', 'kolkata', ['/products/flanges/spectacle-blind-flange/', 'Spectacle blinds'], ['/market-area/west-bengal/', 'Flange supplier in West Bengal']],
    sources: [
      ['https://www.maritimegateway.com/sail-clears-%E2%82%B91714-crore-upgrade-for-durgapur-alloy-steel-plant/', 'Maritime Gateway, upgrade of the Alloy Steels Plant (2026)', 'Capacity of both steel plants.'],
      ['https://powerpeakdigest.com/bhel-lntp-dvc-durgapur-800mw-project/', 'Power Peak Digest, 800 MW unit at Durgapur (June 2026)', 'The first go-ahead for BHEL.'],
      ['https://archive.pib.gov.in/release02/lyr2002/rjul2002/09072002/r090720023.html', 'Press Information Bureau, Durgapur Steel Plant', 'The history of the plant.'],
      'b1648',
      'b1647',
    ],
    closing: 'Four measurements of the old joint are a good start: outside diameter, bolt circle, holes and thickness. Add the pipe size, and the list is ready to send.',
  },
};
