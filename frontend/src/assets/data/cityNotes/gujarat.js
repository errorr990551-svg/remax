// Notes for the Gujarat city pages. Fields are explained in index.js.

const IOCL = ['https://deshgujarat.com/2026/10/01/indian-oils-vadodara-refinery-expansion-targeted-for-completion-by-fy27-end/', 'DeshGujarat, Vadodara refinery expansion (October 2026)', 'The new capacity and the date it is planned for.'];
const F1545 = ['https://store.astm.org/f1545-15ar21.html', 'ASTM F1545, Plastic-lined ferrous metal pipe, fittings and flanges', 'The rounded edge under the liner and the vent holes.'];

export default {
  vadodara: {
    answer: 'Vadodara’s refinery, fertiliser and caustic soda plants buy flanges against written line classes, so one enquiry can hold A105, F11 and SS 316L together. We make them in Mumbai and send them up NH48, about 430 km. Send the list line by line, and the written quote answers it line by line.',
    buyers: {
      title: 'What Vadodara’s plants put on a flange enquiry',
      rows: [
        ['Koyali', 'Indian Oil’s Gujarat Refinery, being enlarged from 13.7 to 18 million tonnes a year', 'The line class. Weld neck in Class 300 to 1500, [ring joint](/products/flanges/rtj-flange-ring-type-joint-for-petrochemical/) where the class says so, F11 or F22 on hot lines, [NACE](/products/flanges/sour-service-nace-flange/) on sour lines'],
        ['Fertilizer\u00adnagar', 'GSFC: ammonia, sulphuric acid, caprolactam', 'Lowest temperature for ammonia lines. Acid strength and temperature for acid lines, because the grade depends on both'],
        ['Ranoli', 'GACL: caustic soda, chloro\u00admethanes', 'Caustic strength in per cent, highest temperature, and dry or wet for chlorine'],
        ['Nandesari, Savli, Manjusar', 'Chemical, dye and pharma units', 'SS 316L in Class 150, a PMI check on each heat, pickled finish'],
        ['Makarpura, Waghodia', 'Equipment, skid and machine builders', 'Flanges listed by assembly, marked with your own part number'],
      ],
    },
    sections: [
      {
        title: 'The last months of a project: what runs short',
        paras: [
          'Indian Oil plans to run the larger refinery by the end of March 2027. The flanges for the main lines of a project like that were ordered long ago. In the last months contractors buy something else: small lots in many sizes, needed within days.',
        ],
        list: [
          'Blinds for the hydrotest packs, in the class of the line and not one class lower.',
          '[Spectacle blinds](/products/flanges/spectacle-blind-flange-for-petrochemical/) that a late safety review added.',
          'Socket weld flanges for drains, vents and instrument points, NPS ½ to 1½.',
          'One or two weld necks to replace pieces with a scratched face.',
        ],
        after: 'Write the test pack or line number beside each item and ask for it on the box label. Check the pipe schedule too: a weld neck that is ready today only helps if its bore matches your pipe.',
      },
      {
        title: 'Five services, five different steels',
        table: {
          head: ['Line', 'Flange steel', 'What decides it'],
          rows: [
            ['Crude oil and products', '[A105](/materials/carbon-steel-flanges/), or A350 LF2 where the line can run cold', 'Class, facing, sour or not'],
            ['Hot oil and steam', '[A182 F11 or F22](/materials/alloy-steel-f11-f22-flanges/)', 'Design temperature. For steam, also the [boiler form](/blogs/ibr-approved-fittings-guide/)'],
            ['Liquid ammonia', '[A350 LF2](/blogs/a105-vs-a350-lf2/)', 'It boils at −33 °C, and ASME B16.5 rates A105 only down to −29 °C'],
            ['Caustic soda', 'Carbon steel when cool, stainless or a nickel alloy as it gets hotter', 'Strength and highest temperature, steaming-out included'],
            ['Cooling water with salt', '[Duplex 2205](/materials/duplex-2205-flanges/)', 'Chloride in ppm and water temperature'],
          ],
        },
      },
    ],
    lot: {
      title: 'What a shutdown list weighs',
      lines: [
        { pcs: 24, type: 'W', cls: '300', nps: '8', grade: 'A105' },
        { pcs: 16, type: 'W', cls: '300', nps: '6', grade: 'A105' },
        { pcs: 12, type: 'B', cls: '300', nps: '8', grade: 'A105' },
        { pcs: 60, type: 'K', cls: '300', nps: '1', sch: '80', grade: 'A105' },
        { pcs: 8, type: 'W', cls: '600', nps: '10', sch: '80', grade: 'F11' },
        { pcs: 20, type: 'S', cls: '150', nps: '4', grade: 'SS 316L' },
      ],
      text: 'That is about {total} in {pieces} pieces, so it fills only part of a truck. Ask for the F11 and the 316L in boxes of their own, with the grade written on the outside. Your store can then check them without opening everything.',
    },
    road: {
      km: 430,
      via: 'on NH48',
      time: 'About a day',
      note: 'For a job inside a refinery or fertiliser complex, write the gate and the contractor’s yard as well as the PIN. The stores gate and the project gate are often far apart.',
    },
    order: `1. A105 weld neck flange, ASME B16.5, NPS 8, Class 300, RF, Sch 40: 24 pcs
2. A182 F11 Class 2 weld neck, NPS 10, Class 600, RF, Sch 80: 8 pcs
3. A105 socket weld flange, NPS 1, Class 300, RF, Sch 80: 60 pcs
4. A182 F316L slip-on, NPS 4, Class 150, RF: 20 pcs, PMI on each heat
Sour lines (NACE MR0175): none / line numbers __
Certificate: EN 10204 3.1. Inspection agency, if any: __
Mark the boxes with: test pack / line number / tag
Delivery: Koyali / Fertilizernagar / Ranoli / Nandesari / Makarpura, PIN __
Needed by: __. Lines needed first: __`,
    faqs: [
      { q: 'Do you have a works in Vadodara?', a: 'No. We make flanges in Mumbai and send them to Vadodara by road, about 430 km. They usually arrive the day after they leave. The quote gives the dispatch date for each line.' },
      { q: 'Which flange suits a liquid ammonia line?', a: 'A350 LF2 is the usual forging. Liquid ammonia boils at about −33 °C, and ASME B16.5 rates A105 only down to −29 °C. LF2 is impact tested at −46 °C. Give the lowest temperature on the enquiry and ask for the test temperature on the certificate.' },
      { q: 'Can I use a Class 150 blind to pressure test a Class 300 line?', a: 'No. It does not fit, because the bolt circle is different in every size. It is also not rated for the test pressure of a Class 300 line. Order test blinds in the class of the line.' },
      { q: 'Can one order mix A105, F11 and SS 316L?', a: 'Yes. Put each grade on its own line with its own quantity. Each heat gets its own EN 10204 3.1 certificate, and alloy and stainless lots can be checked by PMI before they leave.', more: ['/products/flanges/bulk-flange-orders/', 'Build a flange list with weights'] },
      { q: 'What helps you quote a shutdown list fast?', a: 'Size, class, facing, schedule, grade and quantity for each line, the shutdown date, and which lines you need first. Mark the lines where a second schedule or facing would also do. That often decides what can leave first.' },
    ],
    near: ['surat', 'ahmedabad', ['/products/flanges/weld-neck-flange-for-petrochemical/', 'Weld neck flanges for petrochemical plants'], ['/market-area/gujarat/', 'Flange supplier in Gujarat']],
    sources: [
      IOCL,
      ['https://gsfclimited.com/vadodara-unit', 'GSFC, Vadodara unit', 'Ammonia, sulphuric acid and caprolactam at Fertilizernagar.'],
      ['https://en.wikipedia.org/wiki/Gujarat_Alkalies_and_Chemicals_Limited', 'Wikipedia, Gujarat Alkalies and Chemicals', 'The Ranoli works and its products.'],
      'a350',
      'ibr',
    ],
    closing: 'Send the list as it stands, even if some lines are not final. The quote gives a date for each line and says which ones hold up the rest.',
  },

  surat: {
    answer: 'Hazira takes most of the flange weight that goes to Surat: steel, gas processing, petrochemicals, fertiliser and heavy vessels stand side by side there. The dye houses in the city buy smaller stainless and steam flanges. We send both from Mumbai, about 280 km by road.',
    buyers: {
      title: 'Who buys flanges in Surat and Hazira',
      rows: [
        ['Hazira: steel', 'AM/NS India, 9 million tonnes a year now, with work under way for about 15 million', 'Large flanges for water and gas mains. Name the drilling: [B16.47 Series A or B](/blogs/asme-b16-47-series-a-vs-series-b/), IS 6392 or your drawing'],
        ['Hazira: gas', 'ONGC’s gas plant, fed with sour gas from offshore, and Shell’s LNG terminal', '[NACE MR0175](/products/flanges/sour-service-nace-flange/) and a hardness limit on sour lines. The lowest temperature on cold lines'],
        ['Hazira: chemicals', 'Reliance (PVC and polyethylene), KRIBHCO (fertiliser)', 'Line class and grade, PMI on alloy and stainless'],
        ['Hazira: heavy engineering', 'Makers of vessels and process equipment, L&T among them', 'Nozzle flanges to the vessel drawing, see below'],
        ['Pandesara, Sachin, Palsana', 'Dyeing, printing and processing of textiles', 'SS 316L for dye liquor, A105 for steam, Class 300 for hot oil'],
      ],
    },
    sections: [
      {
        title: 'Nozzle flanges for vessel makers: five points for the first enquiry',
        paras: [
          'A pipe flange is bought by size and class. A nozzle flange for a pressure vessel is bought by drawing, and its test papers matter as much as the steel. A quote goes back and forth when one of these points is missing.',
        ],
        list: [
          'Bore: give the nozzle bore in millimetres. A [long weld neck](/products/flanges/long-weld-neck-flange/) has one straight bore from end to end, so a pipe schedule says nothing about it.',
          'SA or A: ASME vessels use the SA numbers, such as SA-105 and SA-182 F22. Say if the certificate has to show the SA number.',
          'Heat treatment after welding: if the drawing wants test results after a simulated post-weld heat treatment, give the temperature and the hours. A standard flange is not tested that way unless the order says so.',
          'Ultrasonic test: name the method and the limit you accept, for example ASTM A388 with the reference hole on the drawing.',
          'Hardness and impact: write the limit and the test temperature, not only “NACE” or “low temperature”.',
        ],
        after: 'Everything else that is not in the standard goes on the drawing too. Our page on [custom flanges](/products/flanges/custom-special-flange-manufacturer/) lists the dimensions a drawing needs.',
      },
      {
        title: 'Dye house lines: steam, hot oil and coloured water',
        table: {
          head: ['Line', 'Usual conditions', 'Flange that suits'],
          rows: [
            ['Steam', '10 bar is 184 °C', 'Class 150 A105. It holds 13.8 bar at 200 °C'],
            ['Hot oil (thermic fluid)', '250 to 300 °C, low pressure', 'Class 300 weld neck, with a graphite-filled spiral wound gasket'],
            ['Dye liquor', 'Up to about 130 °C for polyester, with salt for cotton', 'SS 316L. Salt pits 304L sooner'],
            ['Effluent', 'Cool, with changing acidity', 'Plastic or lined pipe with a loose steel flange'],
          ],
          note: 'Ratings from the ASME B16.5 tables.',
        },
        paras: [
          'Hot oil needs more care than its pressure suggests. At 300 °C a Class 150 A105 flange still holds 10.2 bar, which is enough on paper. But the line heats and cools every day, and thin flanges lose their grip on the gasket. An NPS 4 flange is 22 mm thick in Class 150 and 30 mm in Class 300, with bigger bolts.',
          'Hot oil also creeps through threads. If a threaded flange has leaked once, change the joint and not only the gasket.',
        ],
      },
    ],
    lot: {
      title: 'What a mixed lot for Hazira weighs',
      lines: [
        { pcs: 8, series: 'A', cls: '150', nps: '30', wall: 0.375, grade: 'A105' },
        { pcs: 24, type: 'S', cls: '150', nps: '12', grade: 'A105' },
        { pcs: 6, type: 'B', cls: '150', nps: '16', grade: 'A105' },
        { pcs: 24, type: 'W', cls: '300', nps: '4', grade: 'A105' },
        { pcs: 30, type: 'S', cls: '150', nps: '3', grade: 'SS 316L' },
      ],
      text: 'The lot is about {total}, and the eight large weld necks are half of it. One of them is too heavy to lift by hand, so say what you have for unloading. They can be packed one to a pallet for a forklift, or flat in a crate for a crane.',
    },
    road: { km: 280, via: 'on NH48', time: 'Less than a day' },
    order: `1. A105 weld neck, ASME B16.47 Series A, NPS 30, Class 150, RF, bore __ mm: 8 pcs
2. A105 slip-on, ASME B16.5, NPS 12, Class 150, RF: 24 pcs
3. A182 F316L slip-on, NPS 3, Class 150, RF: 30 pcs
4. SA-182 F22 nozzle flange to drawing no. __ rev __: __ pcs
   Tests on the drawing: UT / impact at __ °C / simulated PWHT __ °C, __ hours
Certificate: EN 10204 3.1 / 3.2
Unloading: crane / forklift / by hand
Delivery: Hazira / Sachin / Pandesara, PIN __
Needed by: __`,
    faqs: [
      { q: 'Class 150 or Class 300 for a thermic fluid line at 300 °C?', a: 'Class 300 is the safer choice. In A105 a Class 150 flange holds 10.2 bar at 300 °C and a Class 300 flange holds 39.8 bar. The bigger gain is stiffness: a line that heats and cools every day loosens thin flanges. Use a weld neck and a graphite-filled gasket.', more: ['/tech-info/flange-pressure-temperature-rating/', 'Check a rating at your own temperature'] },
      { q: 'Can you make nozzle flanges to a vessel drawing?', a: 'Send the drawing number and revision, the grade, the bore and the tests it asks for. The quote will say which of them we can supply and when.' },
      { q: 'Is SS 304 good enough for a dye house?', a: 'For water and steam condensate it often is. For dye liquor with salt, 316L is safer, because chloride pits 304L sooner. Give the salt content and the temperature.' },
      { q: 'We have to match a large flange on an old water main. What do you need?', a: 'Four measurements: outside diameter, bolt circle, number of holes and hole diameter. B16.47 Series A, Series B and IS 6392 flanges of the same size do not bolt to each other, so the pipe size alone is not enough.', more: ['/tech-info/flange-compatibility-checker/', 'Check if two flanges fit'] },
      { q: 'How soon can flanges be in Surat?', a: 'The road trip from Mumbai is about 280 km and takes less than a day. What counts is the date the goods are ready. The quote gives it for each line, so you can take the ready sizes first and the forged ones later.' },
    ],
    near: ['vadodara', 'ahmedabad', ['/products/flanges/custom-special-flange-manufacturer/', 'Custom flanges made to your drawing'], ['/market-area/gujarat/', 'Flange supplier in Gujarat']],
    sources: [
      ['https://www.businesstoday.in/industry/story/arcelormittal-nippon-steel-india-targets-zero-imports-of-specialised-auto-steel-with-1-2-billion-hazira-investment-568140-2026-11-18', 'Business Today, AM/NS India at Hazira (November 2026)', 'Present and planned steel capacity.'],
      ['https://en.wikipedia.org/wiki/Hazira_Gas_Processing_Complex', 'Wikipedia, Hazira gas processing complex', 'ONGC’s gas plant.'],
      ['https://www.ril.com/sites/default/files/2025-06/HMD.pdf', 'Reliance Industries, Hazira (PDF)', 'What the Hazira site makes.'],
      ['https://www.business-standard.com/article/economy-policy/hazira-becomes-state-s-industrial-hub-104050701043_1.html', 'Business Standard, Hazira as an industrial hub', 'The companies at Hazira.'],
      ['https://www.heat-inc.com/hot-oil-systems-safe-by-design/', 'HEAT, Hot oil systems safe by design', 'Welded pipe, raised face flanges and spiral wound gaskets for hot oil.'],
      ['https://www.scribd.com/document/448336553/UCS-85-Interpretation', 'ASME interpretation VIII-1-01-73 (copy)', 'Test pieces that get the same heat treatment as the vessel.'],
      'b1647',
    ],
    closing: 'For steel plant lines send the drilling, for vessels the drawing number, for dye houses the temperature. The quote names what we can supply for each.',
  },

  ahmedabad: {
    answer: 'Around Ahmedabad the buyers are many small and medium plants: dyes, intermediates and pharma in Vatva, Naroda and Odhav, and formulation and engineering units towards Sanand and Changodar. Their flange lists are short and change often. We send them from Mumbai, about 530 km.',
    buyers: {
      title: 'Flange buyers around Ahmedabad',
      rows: [
        ['Naroda', '377 industries on the estate. Of the 172 that share one effluent plant, 139 are chemical units', 'SS 316L in Class 150, and flanges for lined pipe on acid lines'],
        ['Vatva and Odhav', 'Chemicals, dyes and dye intermediates, engineering shops', 'The acid, its strength and its temperature. Ask for each grade in its own box'],
        ['Narol', 'Textile processing', 'A105 for steam and hot water, backing rings for plastic effluent lines'],
        ['Sanand, Changodar, Bavla', 'Pharma, food, auto and engineering plants', 'Skid and utility flanges marked with the part number'],
        ['Sabarmati and the city networks', 'Power station, water and gas lines', '[Slip-on](/products/flanges/slip-on-flange-for-water-infrastructure/) and blind flanges, with the drilling of the valves already in the line'],
      ],
    },
    sections: [
      {
        title: 'Acid in a steel pipe: flanges for PTFE-lined spools',
        paras: [
          'Hydrochloric acid and mixed spent acid eat stainless steel. Many dye and intermediate plants therefore run them in carbon steel pipe with a PTFE or PP liner. The flange looks like any Class 150 flange, but the liner asks three things of it.',
        ],
        list: [
          'A rounded edge. Where the bore meets the face, ASTM F1545 asks for a radius or chamfer of at least ⅛ inch (3 mm). A sharp edge cuts the liner when it is folded over the face.',
          'One flange that turns. With a [lap joint flange](/products/flanges/lap-joint-flange/) at one end of each spool, the bolt holes can be lined up without forcing the liner.',
          'Vent holes in the pipe. They let gas out from behind the liner, and they also warn you when it fails. Never weld them shut.',
        ],
        after: 'Write “for PTFE lining” on the flange line. The edge is then machined before the flange leaves, and not on site with a grinder.',
      },
      {
        title: 'Where plastic pipe meets steel: the backing ring',
        paras: [
          'Effluent lines are often HDPE or PP. The plastic stub end is held by a loose steel ring behind it. Buyers order a lap joint flange for this, and then it does not go over the stub.',
        ],
        table: {
          head: ['Point', 'Lap joint flange, NPS 4, Class 150', 'Backing ring, DN 100, for 125 mm plastic pipe'],
          rows: [
            ['Outside diameter', '230 mm', '220 mm'],
            ['Bolt circle', '190.5 mm', '180 mm'],
            ['Holes', '8 of 19 mm', '8 of 18 mm'],
            ['Bore', 'About 117 mm', '135 mm'],
          ],
          note: 'The backing ring is one maker’s size, drilled to PN 10/16. Other makers differ by a few millimetres.',
        },
        after: 'Give the outside diameter of the plastic pipe, its pressure rating and the drilling of the valve on the other side. The ring never touches the liquid, so carbon steel is enough. Outdoors, ask for it galvanised.',
      },
    ],
    lot: {
      title: 'What twelve weeks of small orders weigh when you put them on one list',
      lines: [
        { pcs: 40, type: 'S', cls: '150', nps: '2', grade: 'SS 316L' },
        { pcs: 30, type: 'S', cls: '150', nps: '3', grade: 'SS 316L' },
        { pcs: 24, type: 'S', cls: '150', nps: '4', grade: 'SS 316L' },
        { pcs: 24, type: 'L', cls: '150', nps: '3', grade: 'A105' },
        { pcs: 24, type: 'L', cls: '150', nps: '4', grade: 'A105' },
        { pcs: 12, type: 'B', cls: '150', nps: '4', grade: 'A105' },
      ],
      text: 'A whole quarter of maintenance flanges for a mid-size plant is only about {total}. Ordered one job at a time, that is a dozen quotes and a dozen small parcels. One list for the quarter needs one quote, one set of certificates and one trip.',
    },
    road: { km: 530, via: 'on NH48 and the Vadodara to Ahmedabad expressway', time: 'One to two days', note: 'Ask for stainless and carbon steel in separate boxes. Iron dust that rubs off on 316L turns to rust in the first monsoon and looks like a bad flange.' },
    order: `1. A182 F316L slip-on, ASME B16.5, NPS 2, Class 150, RF: 40 pcs
2. A182 F316L slip-on, NPS 4, Class 150, RF: 24 pcs
3. A105 lap joint flange, NPS 4, Class 150, for PTFE lining: 24 pcs
4. Backing ring for __ mm HDPE stub end, drilled PN 10/16 / Class 150, galvanised: __ pcs
PMI: on each stainless heat
Certificate: EN 10204 3.1
Pack stainless and carbon steel in separate boxes
Delivery: Vatva / Naroda / Odhav / Sanand / Changodar, PIN __
One lot, or a part every month: __`,
    faqs: [
      { q: 'Which flange goes on PTFE-lined pipe?', a: 'A carbon steel flange to ASME B16.5, usually Class 150, with a rounded edge where the bore meets the face. ASTM F1545 asks for at least ⅛ inch (3 mm). A lap joint flange on one end of each spool makes the bolt holes easy to line up.' },
      { q: 'Can I use a lap joint flange behind an HDPE stub end?', a: 'Usually not, because the bore is too small. The NPS 4 lap joint flange has a bore of about 117 mm, and a DN 100 backing ring for 125 mm plastic pipe has about 135 mm. Give us the outside diameter of the pipe and the drilling you have to match.' },
      { q: 'Does SS 316L resist spent acid?', a: 'It depends on the acid. 316L copes with many organic acids and with weak, cool sulphuric acid. It does not last in hydrochloric acid. There, plants use lined pipe, or a nickel alloy such as C-276 for the metal parts.', more: ['/materials/hastelloy-c276-flanges/', 'Hastelloy C-276 flanges'] },
      { q: 'We need only a few pieces of each size. Will you quote?', a: 'Yes, send the whole list. Sizes that are ready can go in small numbers. If a line has to be forged for you and has a minimum quantity, the quote says so before you order.' },
      { q: 'Our old line has bolt holes that match no chart. Can you still supply?', a: 'Send four measurements: outside diameter, bolt circle, number of holes and hole diameter. Old mill lines were often drilled to the BS 10 tables D, E or F. The new flange is then drilled to match the old one.' },
    ],
    near: ['vadodara', 'gandhinagar', 'rajkot', ['/products/flanges/non-porous-lined-blind-flange/', 'Lined blind flanges for corrosive lines'], ['/products/flanges/blind-flange-for-pharmaceutical/', 'Blind flanges for pharma plants'], ['/industries/pharmaceutical/', 'Flanges and fittings for the pharma industry'], ['/market-area/gujarat/', 'Flange supplier in Gujarat']],
    sources: [
      ['https://www.greentribunal.gov.in/sites/default/files/news_updates/Committee%20Report%20in%20O.A.No_.%2007-2020%20(page%20nos.%20541-608).pdf', 'National Green Tribunal, committee report on Naroda (August 2020, PDF)', 'How many industries there are at Naroda, and what they are.'],
      ['https://ebrary.net/338194/engineering/cetps_ahmedabad', 'CETPs in Ahmedabad', 'The members of the effluent plants at Vatva and Odhav.'],
      F1545,
      ['https://acc.bosta.com/en-ie/backing-ring-pp-steel-pp-125-mm-sdr11-16bar-dn100-black-pn10-16-0101937?fs=1', 'Bosta, Backing ring DN 100 for 125 mm pipe', 'The dimensions of a backing ring.'],
    ],
    closing: 'One list for the quarter is enough, however short the lines are. Say which sizes you want first.',
  },

  rajkot: {
    answer: 'Rajkot buys flanges for the pumps, engines and machines it builds. Morbi needs them on the gas and propane lines of its tile kilns, and Jamnagar for refinery work. We make them in Mumbai and send them about 700 km by road.',
    buyers: {
      title: 'Who orders flanges in Rajkot, Morbi and Jamnagar',
      rows: [
        ['Rajkot, Metoda, Shapar-Veraval', 'Foundries, pump, engine, bearing and machine tool makers', 'Repeat lots by drawing number, [flat face](/blogs/raised-face-vs-flat-face-flange/) where the machine is cast iron'],
        ['Morbi', 'Ceramic tile kilns on piped gas or propane', 'Class 150 A105 for piped gas. A350 LF2 for liquid propane'],
        ['Jamnagar and Vadinar', 'The Reliance and Nayara refineries', 'Line class, facing, NACE, and whether the site is in the special economic zone'],
        ['Kandla, Mundra, Pipavav', 'Port and tank terminals', 'Class 150 and 300 in A105, duplex where sea water is inside'],
      ],
      after: 'We have a separate page for pump and valve makers who need [counter flange sets in Rajkot](/products/flanges/flanges-manufacturer-rajkot/).',
    },
    sections: [
      {
        title: 'Propane yards in Morbi: the steel has to take the cold',
        paras: [
          'Morbi’s kilns move between piped natural gas and propane as prices change. In November 2026 propane carried about five times as much of the load as piped gas. On the yard side the two fuels need different flanges.',
          'Piped gas arrives as a gas at everyday temperature, and A105 is fine for it. Propane is stored as a liquid that boils at −42 °C. When a line is vented or emptied fast, the steel can get almost that cold. ASME B16.5 rates A105 only down to −29 °C.',
        ],
        list: [
          'From the tank to the vaporiser, ask for [A350 LF2](/blogs/a105-vs-a350-lf2/) flanges with the impact test at −46 °C, and low-temperature studs to go with them.',
          'After the vaporiser the propane is a warm gas again, and A105 will do.',
          'Where the piped gas and the propane line meet, a [spectacle blind](/products/flanges/spectacle-blind-flange/) shows from a distance which fuel is shut off. A closed valve does not.',
          'Give the tank maker’s nozzle list with the enquiry, so the first flange fits the tank.',
        ],
      },
      {
        title: 'Buying for the Jamnagar special economic zone',
        paras: [
          'Part of the Jamnagar refinery complex is a special economic zone. For tax, a sale into the zone is treated like an export: it is zero-rated under section 16 of the IGST Act. The supplier either sends the goods without IGST under a letter of undertaking, or charges IGST and claims it back.',
        ],
        steps: [
          'Say on the enquiry that the goods are for a zone unit, and give its name and GSTIN. The invoice cannot be changed easily later.',
          'Send the wording the zone office wants on the invoice.',
          'After delivery, return the invoice copy that the zone officer has endorsed. The supplier needs it for the tax record.',
        ],
      },
    ],
    lot: {
      title: 'What a quarter’s flanges for a pump maker weigh',
      lines: [
        { pcs: 200, type: 'S', cls: '150', nps: '3', face: 'FF', grade: 'A105' },
        { pcs: 120, type: 'S', cls: '150', nps: '4', face: 'FF', grade: 'A105' },
        { pcs: 60, type: 'S', cls: '150', nps: '6', face: 'FF', grade: 'A105' },
        { pcs: 60, type: 'T', cls: '150', nps: '2', face: 'FF', grade: 'A105' },
      ],
      text: 'Together that is about {total} in {pieces} pieces. For repeat lots, fix three things once: the drawing number, the marking and the number of pieces in a box. Your receiving check then becomes a count and a few measurements.',
    },
    road: { km: 700, via: 'through Vadodara and Ahmedabad', time: 'About two days', note: 'Morbi is roughly 65 km beyond Rajkot, and Jamnagar about 90 km. Give the PIN of the plant, because the e-way bill distance is worked out from PIN to PIN.' },
    order: `1. A105 slip-on flange, ASME B16.5, NPS 3, Class 150, flat face, part no. __: 200 pcs
2. A105 slip-on flange, NPS 4, Class 150, flat face, part no. __: 120 pcs
3. A350 LF2 weld neck, NPS 2, Class 300, RF, Sch 80, impact test at −46 °C: __ pcs (propane)
4. A105 spectacle blind, ASME B16.48, NPS __, Class 150: __ pcs
Repeat: every month / quarter, __ pcs
Certificate: EN 10204 3.1
Special economic zone unit: no / yes, name and GSTIN __
Delivery: Rajkot / Morbi / Jamnagar, PIN __`,
    faqs: [
      { q: 'Which flange is right for the propane line of a tile kiln?', a: 'On the liquid side, A350 LF2 with an impact test at −46 °C. Liquid propane boils at −42 °C, and ASME B16.5 rates A105 only down to −29 °C. After the vaporiser, where the propane is a warm gas, A105 is enough.' },
      { q: 'What changes when the flanges are for a unit in the Jamnagar SEZ?', a: 'The tax line. A sale into a special economic zone is zero-rated under section 16 of the IGST Act, so the invoice is written differently. Give the unit’s name and GSTIN with the enquiry, before the invoice is made.' },
      { q: 'Are pumps made in Rajkot drilled to ASME or to Indian tables?', a: 'You will meet both. Cast iron pumps are often drilled to IS 1538 or the BS 10 tables, and export pumps to Class 125 or Class 150. Send the pump drawing, or the outside diameter, bolt circle, number of holes and hole size.' },
      { q: 'Will a repeat order carry the same marking?', a: 'Yes, if you give the part number and the marking text once. We keep them with the order, and each lot still has its own heat number and EN 10204 3.1 certificate.' },
      { q: 'How do flanges get from Mumbai to Morbi?', a: 'By road, about 700 km to Rajkot and roughly 65 km more. Allow two to three days on the road. If you buy for kilns at several plants, one order with several PINs is easier to plan than separate ones.' },
    ],
    near: ['ahmedabad', 'surat', ['/products/flanges/flanges-manufacturer-rajkot/', 'Counter flanges for Rajkot pump and valve makers'], ['/products/flanges/high-temperature-cryogenic-flange/', 'Flanges for very hot and very cold lines'], ['/market-area/gujarat/', 'Flange supplier in Gujarat']],
    sources: [
      ['https://www.dcmsme.gov.in/dips/DIPS%2C%20RAJKOT-guj.pdf', 'Ministry of MSME, Rajkot district profile (PDF)', 'The foundry, pump, bearing and machine tool clusters.'],
      ['https://deshgujarat.com/2026/11/10/morbi-ceramic-industry-cuts-png-consumption-as-propane-availability-improves/', 'DeshGujarat, Morbi’s gas and propane use (November 2026)', 'How much of the load each fuel carries.'],
      ['https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chaptervii/section16_v1.00.html', 'IGST Act, section 16', 'Zero-rated supply to a special economic zone.'],
      ['https://en.wikipedia.org/wiki/List_of_oil_refineries_in_India', 'Wikipedia, Oil refineries in India', 'The refineries at Jamnagar and Vadinar.'],
      'a350',
    ],
    closing: 'Makers can send a drawing and a yearly quantity. Kiln and refinery buyers can send the line list. Each gets a written quote.',
  },
};
