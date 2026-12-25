// Notes for city pages in Madhya Pradesh and Punjab. Fields are explained in index.js.

export default {
  indore: {
    answer: 'Indore’s flange orders come from soybean oil plants, from the medicine and food factories of Pithampur, and from the workshops that build machines for them. The pressures are low, but hexane and clean product lines leave no room for a leak. Our works in Mumbai is about 590 km away by road.',
    buyers: {
      title: 'Who buys flanges in the Indore region',
      rows: [
        ['Pithampur', 'Medicine, vehicle and machine factories. The first industrial area alone has over 400 running units', 'Product or utility? SS 316L for the first, A105 for steam and air'],
        ['Edible oil plants across Malwa', 'Soybean crushing and solvent extraction', 'The word “hexane” beside the line. Forged flanges only'],
        ['Sanwer Road and Palda', 'Food, plastics and engineering units', 'Short mixed lists in A105 and SS 304, Class 150'],
        ['Machine builders', 'Heat exchangers, dryers, tanks and skids for the plants above', 'Your drawing number, and which side of the joint your customer supplies'],
      ],
    },
    sections: [
      {
        title: 'Hexane lines: hardly any pressure, but no leak allowed',
        paras: ['A solvent extraction plant washes the oil out of soybean flakes with hexane. Class 150 is strong enough for these lines by a wide margin. The danger is the liquid itself: hexane gives off vapour at room temperature, and that vapour burns or explodes when it meets a spark.'],
        list: [
          'Use forged A105 flanges, weld neck or slip-on, with a raised face. Leave plate flanges to the water lines.',
          'Weld the pipe where it never has to be opened. A joint that is not there cannot leak.',
          'Choose the gasket with the plant designer. Natural rubber and EPDM swell in hexane.',
          'Ask your safety officer if each joint needs an earthing strap. Paint under the bolt heads can break the contact between the two flanges.',
          'Order a blind for every line that is opened in the yearly repair. A closed valve is not a safe end for a hexane line.',
        ],
        after: 'Write “hexane” on the enquiry even if your list only says A105. It tells everyone who handles the order why forged steel and clean faces matter.',
      },
      {
        title: 'Medicine and food plants: five lines, four kinds of flange',
        table: {
          head: ['Line', 'Flange', 'Say on the order'],
          rows: [
            ['Product and purified water', 'SS 316L at tanks and pumps. The rest is mostly clamped or welded', 'Surface finish as a number (Ra), and the certificate you need'],
            ['Acids and solvents', '[Lap joint](/products/flanges/lap-joint-flange/) behind plastic-lined pipe', 'The pipe maker’s drawing. More on the page for [Ahmedabad](/ahmedabad/)'],
            ['Steam and condensate', 'A105, Class 150 or 300', 'Pressure, temperature and whether the boiler rules apply'],
            ['Chilled water', 'The drilling of the chiller, often PN 10 or PN 16', 'The chiller’s flange drawing. See [Bengaluru](/bengaluru/)'],
            ['Compressed air', 'A105 or SS 304, Class 150', 'Painted, oiled or bare'],
          ],
        },
      },
    ],
    lot: {
      title: 'What the yearly repair list of an oil plant weighs',
      lines: [
        { pcs: 60, type: 'S', cls: '150', nps: '4', grade: 'A105' },
        { pcs: 40, type: 'S', cls: '150', nps: '6', grade: 'A105' },
        { pcs: 30, type: 'W', cls: '150', nps: '3', grade: 'A105' },
        { pcs: 24, type: 'S', cls: '150', nps: '3', grade: 'SS 304' },
        { pcs: 16, type: 'B', cls: '150', nps: '4', grade: 'A105' },
      ],
      text: 'That is {pieces} pieces and only about {total}, so it travels as a part load. The harvest of soybean starts in late September. Send the list before the monsoon ends, and the flanges are there before the crushing season.',
    },
    road: { km: 590, via: 'through Nashik', time: 'About two days', note: 'A lorry from Mumbai reaches Pithampur before it reaches the city. If the goods are for a plant there, give that PIN and save a day of handling.' },
    order: `1. A105 slip-on, ASME B16.5, NPS 4, Class 150, RF: 60 pcs, for hexane, forged only
2. A105 slip-on, NPS 6, Class 150, RF: 40 pcs
3. A105 weld neck, NPS 3, Class 150, RF, Sch 40: 30 pcs, for hexane
4. A182 F304 slip-on, NPS 3, Class 150, RF: 24 pcs
5. A105 blind, NPS 4, Class 150, RF: 16 pcs
Certificate: EN 10204 3.1
Delivery: Pithampur sector __ / Sanwer Road / Palda / Dewas, PIN __
Needed by: __ (first day of the season: __)`,
    faqs: [
      { q: 'Which flange is used on a hexane line?', a: 'Class 150 in forged A105, weld neck or slip-on, with a raised face. Hexane does not attack carbon steel, and the pressure is low. What matters is that the joint stays tight, so use new gaskets that hexane does not swell, and no plate flanges.' },
      { q: 'How do I close a hexane line for repair work?', a: 'With a blind flange or a spade in the line, after it has been drained and purged as your safety officer says. A closed valve alone can pass vapour. Order the blinds in the class of the line and keep them for the next year.', more: ['/products/flanges/blind-flange/', 'Blind flange sizes and weights'] },
      { q: 'SS 304 or SS 316L for a medicine factory in Pithampur?', a: 'Lines that touch the product or purified water are normally SS 316L. SS 304 is common for food lines, clean air and outside pipework. If your auditor wants papers, ask for an EN 10204 3.1 certificate with the heat number stamped on each flange.' },
      { q: 'Can you deliver to a plant in Pithampur or Dewas directly?', a: 'Yes. Put the plant’s PIN and the hours of its goods gate on the enquiry. The road from Mumbai takes about two days, and part loads may stop once at the transporter’s hub.' },
      { q: 'When should an oil plant order for the next season?', a: 'Right after the last crush, when the worn joints are still fresh in mind. Repairs then fall into the monsoon, and the flanges can be there well before the new crop comes in.' },
    ],
    near: ['ujjain', 'bhopal', ['/products/flanges/blind-flange-for-pharmaceutical/', 'Blind flanges for medicine plants'], ['/industries/pharmaceutical/', 'Flanges and fittings for the medicine industry'], ['/materials/stainless-steel-316-flanges/', 'SS 316L flanges'], ['/products/flanges/slip-on-flange/', 'Slip-on flanges']],
    sources: [
      ['https://www.niir.org/blog/major-industrial-cities-in-madhya-pradesh-for-manufacturing/', 'NIIR, industrial cities of Madhya Pradesh', 'The number of running units in Pithampur.'],
      ['https://eparlib.nic.in/bitstream/123456789/533954/1/34247.pdf', 'Parliament library, answer on solvent extraction plants (PDF)', 'Solvent extraction plants in Madhya Pradesh.'],
      ['https://www.scribd.com/document/383667580/fediol-06SAF293-2158', 'FEDIOL, code of practice for hexane plants (copy)', 'Why hexane vapour is dangerous at room temperature.'],
    ],
    closing: 'Mark the hexane lines and the product lines on your list. Everything else can be ordered by size and class.',
  },

  ludhiana: {
    answer: 'Ludhiana’s flange buyers are forging shops, press shops and dye houses. Hammers and presses need small flanges that hold very high oil pressure. Dye houses need stainless ones for salty water. We make both in Mumbai and send them about 1,700 km by road.',
    buyers: {
      title: 'What Ludhiana’s workshops need',
      rows: [
        ['Focal Points I to VIII', 'Hand tools, fasteners, forgings and machine parts', 'Highest oil pressure, oil temperature and pipe wall'],
        ['Tajpur Road, Bahadurke Road, Focal Point', 'Dye houses that share common treatment plants', 'Salt in the water, and its temperature'],
        ['Dhandari Kalan and the older industrial areas', 'Castings, bicycle parts, steel processing', 'Short lists that repeat each month: size, class, grade'],
        ['Builders of presses and furnaces', 'Power packs, cooling water, gas and air', 'Your drawing, with the pipe size and the welding end'],
      ],
    },
    sections: [
      {
        title: 'Oil lines for hammers and presses: take the class from the relief valve',
        paras: ['Ask the press maker for the setting of the relief valve, not for the usual working pressure. Then compare it with what an A105 flange holds at the oil’s highest temperature.'],
        table: {
          head: ['Class', 'A105 at 50 °C', 'A105 at 60 °C', 'Socket weld flange in ASME B16.5'],
          rows: [
            ['600', '100.2 bar', '98.8 bar', 'Yes, up to NPS 3'],
            ['1500', '250.6 bar', '247.1 bar', 'Yes, up to NPS 2½'],
            ['2500', '417.7 bar', '411.8 bar', 'No. Use a weld neck'],
          ],
          note: 'The figures at 60 °C are worked out between the 50 °C and 100 °C lines of the rating table.',
        },
        after: 'A socket weld flange in Class 2500 is not in the standard. If an old drawing asks for one, talk to the press maker about a weld neck.',
      },
      {
        title: 'First check that the press has ASME flanges at all',
        paras: [
          'Many power packs use another system: four bolts in a rectangle around a round port. These are SAE flanges, also known as ISO 6162. They do not bolt to an ASME flange, whose holes sit on a circle.',
          'So look at the port before you order. Buy the SAE part from a hydraulics dealer, and the ASME flange for the pipe side.',
        ],
      },
      {
        title: 'Dye houses: the water gets saltier at each step',
        paras: ['Common plants for about 105 million litres a day treat the waste water of Ludhiana’s dye houses. The pollution board says about 54 units are not connected. Such units may be asked to use the treated water for irrigation, to recover it, or to move. If you recover it, each step needs its own steel.'],
        table: {
          head: ['Step', 'Water', 'Flange to start from'],
          rows: [
            ['Before the membranes', 'Cool, some salt', 'SS 316L, Class 150'],
            ['Rejected by the membranes', 'Cool, much more salt', '[Duplex 2205](/materials/duplex-2205-flanges/) or SS 316L, as the chloride value allows'],
            ['Evaporator', 'Hot brine', 'Duplex 2205 or higher. The evaporator maker decides'],
            ['Recovered water', 'Nearly pure', 'SS 304'],
            ['Steam to the evaporator', 'No salt', 'A105, Class 150 or 300'],
          ],
        },
      },
    ],
    lot: {
      title: 'What a mixed list for a press shop and a dye house weighs',
      lines: [
        { pcs: 40, type: 'K', cls: '1500', nps: '1-1/2', sch: '160', grade: 'A105' },
        { pcs: 24, type: 'W', cls: '2500', nps: '2', sch: '160', grade: 'A105' },
        { pcs: 20, type: 'W', cls: '1500', nps: '2', sch: '160', grade: 'A105' },
        { pcs: 40, type: 'S', cls: '150', nps: '4', grade: 'SS 316L' },
        { pcs: 16, type: 'S', cls: '150', nps: '3', grade: 'SS 304' },
      ],
      text: 'The list comes to about {total}. A Class 2500 weld neck in NPS 2 weighs about 17 kg, as much as an NPS 10 slip-on in Class 150. Small boxes get heavy, so ask for the gross weight on each box.',
    },
    road: { km: 1700, via: 'through Gujarat, Rajasthan and Haryana', time: 'About four days', note: 'In December and January fog slows the roads of Punjab and Haryana. Add a day or two to the plan if a press is standing still.' },
    order: `1. A105 socket weld, ASME B16.5, NPS 1½, Class 1500, RF, Sch 160: 40 pcs
2. A105 weld neck, NPS 2, Class 2500, RF or RTJ, Sch 160: 24 pcs
3. A105 weld neck, NPS 2, Class 1500, RF, Sch 160: 20 pcs
4. A182 F316L slip-on, NPS 4, Class 150, RF: 40 pcs
Relief valve setting: __ bar, oil temperature: __ °C
Chloride in the water: __ mg per litre
Certificate: EN 10204 3.1
Delivery: Focal Point phase __ / Dhandari Kalan / Tajpur Road, PIN __`,
    faqs: [
      { q: 'Which flange class suits 250 bar of hydraulic oil?', a: 'Class 2500, to be safe. An A105 flange in Class 1500 holds 250.6 bar at 50 °C, but only 247.1 bar at 60 °C. At 250 bar it is at its limit, with nothing left for warm oil.' },
      { q: 'Is there a socket weld flange in Class 2500?', a: 'Not in ASME B16.5. The standard lists socket weld flanges up to Class 1500, and there only up to NPS 2½. For Class 2500 an oil line normally gets a weld neck flange with a thick-walled pipe such as Schedule 160 or XXS.', more: ['/products/flanges/socket-weld-flange/', 'Socket weld flange sizes'] },
      { q: 'Does an ASME flange fit an SAE hydraulic port?', a: 'No. An SAE flange has four bolts in a rectangle, and an ASME flange has its bolts on a circle. Look at the port first. The SAE side comes from a hydraulics dealer, and the pipe side can be ASME.' },
      { q: 'What does a water recovery plant for a dye house need?', a: 'SS 316L where the water is cool and only slightly salty, duplex 2205 for strong or warm brine, and SS 304 for the recovered water. Ask the plant maker for the chloride value at each step and put it on the enquiry.' },
      { q: 'How are small heavy flanges packed for Ludhiana?', a: 'In wooden boxes, with a limit on the weight of each box. Forty socket weld flanges of NPS 1½ in Class 1500 weigh about 230 kg. The road takes about four days, so ask for steel straps and a second label inside.' },
    ],
    near: ['jalandhar', 'amritsar', ['/products/flanges/high-pressure-flange-manufacturer/', 'High-pressure flanges'], ['/products/flanges/socket-weld-flange/', 'Socket weld flanges'], ['/blogs/socket-weld-vs-threaded-flange/', 'Socket weld or threaded flange?'], ['/tech-info/flange-pressure-temperature-rating/', 'Pressure and temperature checker']],
    sources: [
      ['https://www.industrialenergyaccelerator.org/wp-content/uploads/Technology-compendium-Ludhiana_Hand-tool-cluster_resized.pdf', 'Industrial Energy Accelerator, Ludhiana hand tools (PDF)', 'The forging and hand tool cluster.'],
      ['https://www.greentribunal.gov.in/sites/default/files/news_updates/CONSOLIDATED%20REPLY%20BY%20STATE%20OF%20PUNJAB%20IN%20OA%20NO.%20225%20of%202022%20(NITIN%20DHIMAN%20VS%20STATE%20OF%20PUNJAB).pdf', 'State of Punjab, reply to the National Green Tribunal (PDF)', 'The common treatment plants of the dye houses.'],
      ['https://www.greentribunal.gov.in/sites/default/files/news_updates/Status%20Report%20on%20behalf%20of%20PPCB%20in%20OA%20No.%20546%20of%202024%20(In%20re%20News%20item%20titled%20Ludhiana%20PPCB%20report%20flags%2054%20dyeing%20units%20in%20Buddha%20Nullah%E2%80%99s%20catchment.pdf', 'Punjab Pollution Control Board, status report (PDF)', 'The dye houses that are not connected.'],
      ['https://www.greentribunal.gov.in/sites/default/files/news_updates/REPLY%20CUM%20STATUS%20REPORT%20BY%20PPCB%20IN%20APPEAL%20NO.%2045%20of%202026%20B.K.%20WOOLS%20HUF%20VS%20PPCB%20and%20ORS.pdf', 'Punjab Pollution Control Board, reply of 2026 (PDF)', 'What a unit without a connection may be asked to do.'],
      ['https://webstore.ansi.org/standards/sae/sae5182023', 'SAE J518-1:2023', 'Four-screw hydraulic flanges, the same as ISO 6162-1.'],
    ],
    closing: 'Two figures settle most of the list: the relief valve setting for the oil lines, and the chloride value for the water lines.',
  },
};
