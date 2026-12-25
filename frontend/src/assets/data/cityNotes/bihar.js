// Notes for city pages in Bihar and Nagaland. Fields are explained in index.js.

export default {
  muzaffarpur: {
    answer: 'North Bihar’s new flange buyers are its grain ethanol plants. One plant uses steam, mash, alcohol and spent wash side by side, and each needs a different flange. We make them all in Mumbai, about 1,800 km away by road, and send one mixed lot with papers for every piece.',
    buyers: {
      title: 'Who uses flanges around Muzaffarpur',
      rows: [
        ['Ethanol plants across north Bihar', 'Most of Bihar’s 19 ethanol plants use grain', 'Medium for each line: mash, alcohol, steam, spent wash'],
        ['Bela industrial area', 'Food, packaging and engineering units', 'SS 304 for food lines, A105 for steam and air'],
        ['Kanti', 'The coal power station outside the city', 'Tag number and shutdown date. See [flanges for power plants](/products/flanges/weld-neck-flange-for-power-generation/)'],
        ['Barauni', 'Indian Oil’s refinery, growing from 6 to 9 million tonnes a year', 'The refinery’s own line class. [Weld neck flanges for refineries](/products/flanges/weld-neck-flange-for-petrochemical/)'],
      ],
    },
    sections: [
      {
        title: 'The flanges in a grain ethanol plant, area by area',
        table: {
          head: ['Area', 'What flows', 'Flange that usually suits'],
          rows: [
            ['Grain slurry and mash', 'Thick, warm, slightly acid, with grit from the grain', 'SS 304 slip-on or [lap joint](/blogs/lap-joint-vs-weld-neck-flange/), Class 150. The loose ring helps where lines are opened for cleaning'],
            ['Fermentation', 'Beer, yeast, carbon dioxide, cleaning fluid', 'SS 304. Ask about SS 316L where the cleaning fluid holds chlorine'],
            ['Distillation and drying', 'Alcohol vapour and liquid. It burns easily', 'SS 304 or A105 as your designer states, forged, raised face. Few joints, no plate flanges'],
            ['Boiler and turbine', 'Steam at the boiler’s full pressure', 'A105 or alloy steel by temperature, with the boiler form'],
            ['Process steam', 'About 3.5 kg/cm²', 'A105 slip-on, Class 150'],
            ['Spent wash and evaporator', 'Hot, sour and full of salts', 'SS 316L. Ask your evaporator supplier before you use SS 304'],
          ],
          note: 'A starting list. The plant designer’s line list decides.',
        },
        after: 'On alcohol lines the gasket matters as much as the flange. Ask the plant designer which gasket is allowed, because some rubbers swell in ethanol.',
      },
      {
        title: 'When the plant has stood still for a season',
        paras: ['Several plants in Bihar cut production or stopped after their purchase quota was reduced. A flange that carried steam or acid mash and then stood wet for months needs a look before the restart.'],
        list: [
          'Open the lowest joints first. Water collects there, and the faces rust from the inside.',
          'Look at the raised face in side light. A scratch that crosses the fine grooves from the bore towards the edge is a path for a leak.',
          'Fit new gaskets everywhere you opened. An old gasket has taken the shape of the old joint.',
          'Count the flanges to replace by size and class, and order them as one lot before the boiler inspector’s date.',
        ],
      },
    ],
    lot: {
      title: 'What the flanges for a small ethanol plant weigh',
      lines: [
        { pcs: 80, type: 'S', cls: '150', nps: '4', grade: 'SS 304' },
        { pcs: 60, type: 'S', cls: '150', nps: '3', grade: 'SS 304' },
        { pcs: 24, type: 'S', cls: '150', nps: '6', grade: 'SS 316L' },
        { pcs: 40, type: 'S', cls: '150', nps: '6', grade: 'A105' },
        { pcs: 12, type: 'W', cls: '600', nps: '4', sch: '80', grade: 'A105' },
      ],
      text: 'In total about {total}. More than half of the pieces are SS 304, so its two sizes set the date. Ask for the stainless steel in boxes of its own, because rust dust from carbon steel stains it.',
    },
    road: { km: 1800, via: 'through Madhya Pradesh and Uttar Pradesh', time: 'About five days', note: 'In the monsoon parts of north Bihar flood, and lorries take longer. For a restart in July or August, order so that the goods stand in your store by the end of June.' },
    order: `1. A182 F304 slip-on, ASME B16.5, NPS 4, Class 150, RF: 80 pcs (mash, cleaning)
2. A182 F304 slip-on, NPS 3, Class 150, RF: 60 pcs
3. A182 F316L slip-on, NPS 6, Class 150, RF: 24 pcs (spent wash)
4. A105 slip-on, NPS 6, Class 150, RF: 40 pcs (process steam)
5. A105 weld neck, NPS 4, Class __, Sch __: 12 pcs (boiler outlet, __ kg/cm², __ °C)
Boiler form (IBR): needed for lines __
Certificate: EN 10204 3.1
Delivery: plant at __, district __, PIN __
Needed by: __`,
    faqs: [
      { q: 'Which flange material is used in an ethanol plant?', a: 'Mostly SS 304 for mash, beer and alcohol, SS 316L for spent wash, and A105 or alloy steel for steam. The plant designer’s line list decides. If you have no list, write the medium beside each line.' },
      { q: 'Can alcohol lines use plate flanges?', a: 'We advise against it. Alcohol burns easily, and specifications for such lines normally ask for forged flanges with a certificate. Plate flanges are for cool water at low pressure.', more: ['/blogs/forged-flange-vs-plate-flange/', 'Forged flange or plate flange'] },
      { q: 'Which plant steam lines need a boiler form?', a: 'Steam lines above 3.5 kg/cm² normally fall under the Indian Boiler Regulations. The flanges on them need the maker’s form, which is Form IV Part D since the rules of October 2026. Ask your boiler inspector where the limit runs in your plant.', more: ['/blogs/ibr-approved-fittings-guide/', 'What the boiler rules ask for'] },
      { q: 'Can one lorry carry stainless and carbon steel flanges?', a: 'Yes, in separate boxes. Rust dust from carbon steel sticks to stainless steel and makes brown stains. Ask for this packing on the enquiry, and open the stainless boxes away from grinding work.' },
      { q: 'How long does a lot take from Mumbai to Muzaffarpur?', a: 'About five days for roughly 1,800 km, and longer during floods. The quote gives the day the goods leave the works.' },
    ],
    near: ['patna', 'gaya', 'bhagalpur', ['/materials/stainless-steel-304-flanges/', 'SS 304 flanges'], ['/blogs/ibr-approved-fittings-guide/', 'Boiler rules for flanges']],
    sources: [
      ['https://india.mongabay.com/2026/02/policy-shifts-test-bihars-ethanol-led-industrial-revival/', 'Mongabay India, Bihar’s ethanol plants (February 2026)', 'Number of plants, their raw material and the smaller quota.'],
      ['https://www.scribd.com/document/626319374/60-Klpd-File', 'Project report of a 60 KLPD grain ethanol plant (copy)', 'Process steam at 3.5 kg/cm².'],
      ['https://egov.eletsonline.com/2024/12/ioc-to-invest-over-21000-crore-in-bihar-refinery-expansion-and-gas-projects/', 'Elets eGov, Barauni refinery', 'The expansion from 6 to 9 million tonnes.'],
      'ibr',
    ],
    closing: 'Write the medium beside every line. That one word decides the steel, and it saves a round of questions.',
  },

  bhagalpur: {
    answer: 'A 2,400 MW power station is planned at Pirpainti near Bhagalpur, and the Kahalgaon station is already running. A power station uses a great many flanges, but not where most people expect. We make them in Mumbai and send them about 2,000 km by road.',
    buyers: {
      title: 'Flange buyers in the Bhagalpur region',
      rows: [
        ['Pirpainti', 'Adani Power’s planned station of three 800 MW units. In late 2026 the ground was being prepared', 'Which package you work in, and the main contractor’s pipe specification'],
        ['Kahalgaon', 'NTPC’s 2,340 MW station', 'Unit, tag number and shutdown date'],
        ['Barari industrial estate', 'Fabrication and repair shops', 'A drawing, or the four main sizes of the old flange'],
        ['Silk and textile units', 'Small boilers, dyeing and washing', 'A105 for steam, SS 304 or 316L for dye baths. See the page for [Surat](/surat/), where dye houses are explained in detail'],
      ],
    },
    sections: [
      {
        title: 'Where a power station really uses flanges',
        paras: ['The hottest and strongest pipes are mostly welded from end to end, because fewer joints mean fewer places to leak. Flanges are needed where something has to be opened: at pumps, tanks, valves, filters and instruments.'],
        table: {
          head: ['System', 'Typical flange', 'Number'],
          rows: [
            ['Cooling water mains', 'Large slip-on, plate or B16.47 weld neck, often in the valve maker’s drilling', 'Few, but very heavy'],
            ['Service, drinking and fire water', 'Slip-on, Class 150 or PN 16, often galvanised', 'Very many'],
            ['Ash water', 'Slip-on, Class 150', 'Many, all of one size'],
            ['Water treatment', 'Rubber-lined pipe with flanged ends, or stainless steel', 'Many, in small sizes'],
            ['Fuel oil and turbine oil', 'Forged A105 or stainless, Class 150 to 300', 'Some'],
            ['Steam and feed water', 'Weld neck in A105, F11, F22 or F91 at equipment and flow nozzles', 'Few, with the most papers'],
          ],
          note: 'The numbers show the usual pattern. Your drawings give the real count.',
        },
        after: 'So a contractor for the water package may buy more flanges than the one for the boiler. If you bid for a small package, look at the low-pressure lines first.',
      },
      {
        title: 'Galvanised pipe: weld first, dip after',
        paras: [
          'BHEL’s specification for low-pressure pipes at another project asks for the flange to be welded to the pipe in the workshop, and for the whole piece to be galvanised afterwards. Welding on zinc burns the coating off and gives poisonous fumes.',
        ],
        list: [
          'Order the flanges black, not galvanised, if you weld them yourself.',
          'Tell us the zinc comes later. The faces then stay free of paint and thick oil.',
          'Check the bolt holes after dipping. Runs of zinc can narrow a hole and have to be cleaned out.',
          'Clean the zinc drops off the face before the gasket goes on.',
        ],
      },
    ],
    lot: {
      title: 'What a first lot for a water package weighs',
      lines: [
        { pcs: 100, type: 'S', cls: '150', nps: '4', grade: 'A105' },
        { pcs: 80, type: 'S', cls: '150', nps: '6', grade: 'A105' },
        { pcs: 40, type: 'S', cls: '150', nps: '10', grade: 'A105' },
        { pcs: 20, type: 'B', cls: '150', nps: '6', grade: 'A105' },
        { pcs: 6, type: 'S', cls: '150', nps: '24', grade: 'A105' },
      ],
      text: 'These {pieces} pieces weigh about {total}. Six NPS 24 flanges make up a fifth of that. Put sizes above NPS 12 on a pallet of their own, so that a crane is needed only once.',
    },
    road: { km: 2000, via: 'through Madhya Pradesh and Uttar Pradesh, or through Nagpur and Ranchi', time: 'About five days', note: 'For a new site, ask the main contractor how goods are received before the store is built. The first lots may go to a rented yard, and then the e-way bill needs the PIN of that yard.' },
    order: `Package: __, main contractor __, pipe specification no. __ rev __
1. A105 slip-on, ASME B16.5, NPS 4, Class 150, RF: 100 pcs
2. A105 slip-on, NPS 6, Class 150, RF: 80 pcs
3. A105 slip-on, NPS 10, Class 150, RF: 40 pcs
4. A105 blind, NPS 6, Class 150, RF: 20 pcs
5. A105 slip-on, NPS 24, Class 150, or valve drilling __: 6 pcs
Surface: black, oiled / for galvanising after welding
Certificate: EN 10204 3.1. Inspection: __
Delivery: Pirpainti / Kahalgaon / Barari, PIN __
First lot by: __, rest by: __`,
    faqs: [
      { q: 'Which flanges does a new power station need first?', a: 'Those for water: service water, fire water and the pipes for construction itself. They are mostly Class 150 slip-on flanges and are bought long before the steam lines. The alloy flanges have to be ordered early too, because they take longest to make.' },
      { q: 'Should flanges be galvanised before or after welding?', a: 'After. Weld the flange to the pipe in the workshop, then have the whole piece dipped. Order the flanges black. Zinc burns off at the weld, and the fumes are harmful.' },
      { q: 'Can you deliver in lots over a project of several years?', a: 'Yes. Give the total and a date for each part. Ask for the same drawing and the same marking in every lot, so that a flange from the third delivery fits the pipe from the first.', more: ['/products/flanges/bulk-flange-orders/', 'How to plan a bulk order in lots'] },
      { q: 'What do small textile units need?', a: 'Usually Class 150 flanges in small sizes: A105 for steam, SS 304 or SS 316L for dye baths and washing. Give the steam pressure and say if the bath contains salt, because salt decides between the two stainless grades.' },
      { q: 'How long does the lorry take to Bhagalpur?', a: 'About five days for roughly 2,000 km. For the first delivery to a new site, add time for the gate pass and the entry check.' },
    ],
    near: ['patna', 'dhanbad', 'muzaffarpur', ['/products/flanges/slip-on-flange-for-power-generation/', 'Slip-on flanges for power plants'], ['/blogs/asme-b16-5-vs-b16-47/', 'Flanges above NPS 24']],
    sources: [
      ['https://www.adani.com/newsroom/media-releases/adani-power-signs-psa-with-bihar-government-for-supply-of-2400-mw-of-power', 'Adani Power, supply agreement with Bihar', 'Three units of 800 MW and the time allowed to build them.'],
      ['https://www.newslaundry.com/2026/10/28/today-i-only-see-denuded-land-mango-orchards-give-way-to-adanis-power-plant', 'Newslaundry, report from Pirpainti (October 2026)', 'The state of the site.'],
      ['https://tenders.bhel.com/sites/default/files/patratu-stp-specspart7-1558613103.pdf', 'BHEL, low-pressure piping specification for Patratu (PDF)', 'Welding flanges in the shop and galvanising afterwards.'],
    ],
    closing: 'Name your package and the pipe specification. If you only have a list of sizes, that is enough for a first rate.',
  },

  dimapur: {
    answer: 'Dimapur is the supply town for Nagaland, and it lies about 110 km from the Numaligarh refinery in Assam. The road from our works in Mumbai is about 3,000 km long. So the aim here is to order in a way that nothing has to come twice.',
    buyers: {
      title: 'Who needs flanges in and around Dimapur',
      rows: [
        ['Numaligarh refinery, Assam', 'Growing from 3 to 9 million tonnes a year, with start-up planned by March 2027', 'The contractor’s line class, tag numbers and inspection agency'],
        ['Industrial Growth Centre, Ganeshnagar', '445 acres with the export park, opened in 2005. Food and farm products', 'The cleaning fluid of food lines, and the pressure of the steam'],
        ['NIDC Old and New estates', 'Workshops, food and packaging units', 'Small lists: type, size, class, quantity'],
        ['Water and power contractors', 'Pump houses, water mains, the Doyang hydro station at Wokha', 'Valve drilling, PN or Class'],
      ],
    },
    sections: [
      {
        title: 'Check the lot before it leaves Mumbai',
        paras: ['If a wrong flange is found in Dimapur, the right one needs a week or more on the road. Every check below takes minutes while the goods are still at the works.'],
        steps: [
          'Ask for the packing list and the size report by email one day before dispatch.',
          'Compare three figures on each line: number of holes, bolt circle and bore.',
          'Ask for a photo of the marking on one piece of each line. The heat number has to match the certificate.',
          'Ask for the certificates as PDF before the lorry leaves, and one paper set inside box number 1.',
          'Only then confirm the dispatch in writing.',
        ],
      },
      {
        title: 'How many spares to order for a far-away site',
        table: {
          head: ['Order for one size', 'Spare flanges', 'Reason'],
          rows: [
            ['Up to 20 pieces', '1', 'One face damaged on the site is enough to stop a line'],
            ['20 to 100 pieces', '2 to 3', 'Changes in the field: one more branch, one more drain'],
            ['Above 100 pieces', '2 to 3%', 'Losses in handling and storage'],
            ['Alloy, duplex or ring joint', 'At least 1 for each size', 'These cannot be bought nearby'],
          ],
          note: 'Our suggestion, not a rule of a standard. Take twice as many gaskets as joints.',
        },
        after: 'Add one blind flange for each size as well. With a blind, a line can be tested or closed while a missing valve is still on its way.',
      },
    ],
    lot: {
      title: 'What a mixed lot for the North-East weighs',
      lines: [
        { pcs: 30, type: 'W', cls: '300', nps: '4', grade: 'A105' },
        { pcs: 20, type: 'W', cls: '300', nps: '6', grade: 'A105' },
        { pcs: 60, type: 'S', cls: '150', nps: '4', grade: 'A105' },
        { pcs: 30, type: 'S', cls: '150', nps: '2', grade: 'SS 304' },
        { pcs: 10, type: 'B', cls: '150', nps: '4', grade: 'A105' },
      ],
      text: 'That is about {total}, far less than a full lorry. Part loads change vehicles at hubs such as Guwahati, so ask for strong closed boxes with your name and phone number on two sides.',
    },
    road: { km: 3000, via: 'through Nagpur, Siliguri and Guwahati', time: 'On the quote, because part loads wait at the hubs', extra: [['Entry from Assam', 'The road passes several States. Carry the invoice, the e-way bill and the lorry receipt in one folder']], note: 'The e-way bill runs out during long stops. Whoever carries the goods can extend it from eight hours before to eight hours after it ends, so agree who watches the date.' },
    order: `1. A105 weld neck, ASME B16.5, NPS 4, Class 300, RF, Sch 40: 30 pcs + 2 spare
2. A105 weld neck, NPS 6, Class 300, RF, Sch 40: 20 pcs + 1 spare
3. A105 slip-on, NPS 4, Class 150, RF: 60 pcs + 2 spare
4. A182 F304 slip-on, NPS 2, Class 150, RF: 30 pcs + 2 spare
5. A105 blind, NPS 4, Class 150, RF: 10 pcs
Before dispatch: size report, photo of marking, certificates as PDF
Packing: closed boxes, two labels each
Delivery: Dimapur / Ganeshnagar / Numaligarh site gate __, PIN __
Contact person at the gate: __`,
    faqs: [
      { q: 'Do you supply flanges to Dimapur from Mumbai?', a: 'Yes, by road over about 3,000 km. Part loads change vehicles on the way, so the quote states the transit time for your lot. Everything leaves from our works in Mumbai.' },
      { q: 'Can the flanges go straight to the Numaligarh refinery?', a: 'Yes. It lies in Assam, about 110 km from Dimapur. Give the site’s PIN, the contractor’s name and a contact person at the gate. Check with your contractor which inspection has to happen before dispatch.' },
      { q: 'How many spare flanges should we order?', a: 'One spare for each size in small orders, and 2 to 3% in large ones. For alloy, duplex and ring joint flanges take at least one of each size, because a replacement needs a long road and often new production.' },
      { q: 'How long is the e-way bill valid for this distance?', a: 'One day for each 200 km, so about 15 days for 3,000 km. If the lorry is delayed, the validity can be extended around the time it ends. The transporter can do this.' },
      { q: 'What do food units in Ganeshnagar need?', a: 'SS 304 slip-on flanges in Class 150 for water and process lines, and A105 for steam and air. Pipes that touch the food itself often have clamp unions instead of flanges. Say if a line is cleaned with chlorine products, because SS 316L is then the safer choice.', more: ['/materials/stainless-steel-304-flanges/', 'SS 304 flanges'] },
    ],
    near: ['kohima', 'jorhat', 'guwahati', ['/products/flanges/weld-neck-flange-for-petrochemical/', 'Weld neck flanges for refineries'], ['/blogs/mtc-en10204-explained/', 'What a 3.1 certificate shows']],
    sources: [
      ['https://www.nrl.co.in/NRL-Current_Initiatives', 'Numaligarh Refinery, current projects', 'The expansion from 3 to 9 million tonnes and its date.'],
      ['https://en.wikipedia.org/wiki/National_Highway_129_(India)', 'Wikipedia, National Highway 129', 'The road between Dimapur and Numaligarh.'],
      ['https://www.gem.wiki/Doyang_hydroelectric_plant', 'Global Energy Monitor, Doyang hydro station', 'The station in Wokha district.'],
    ],
    closing: 'Put the spares on the first list. A second delivery would have to come the same 3,000 km.',
  },
};
