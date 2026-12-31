// What a buyer needs on each material page, besides the notes and questions in materialsData.js:
// specification, pressure ratings, equivalent grades and an order text. One entry per page, written for that grade.
// Strengths are the minimums of ASTM A182, A105, A350 and B564 (checked 31 December 2026).
// No prices, stock, delivery times or minimum orders here (see CLAUDE.md).
// TODO (owner): largest size and class made in each nickel alloy, and any minimum order, are not confirmed.

const SIZES = 'NPS 1/2 to 24 (ASME B16.5). NPS 26 to 60 (ASME B16.47)';
const SIZES_NI = 'NPS 1/2 to 24 (ASME B16.5). For larger sizes, name the design code: ASME B16.47 is a steel flange standard';
const CERT = 'EN 10204 3.1 with the heat number. 3.2 if your order asks for it';

export const MATERIAL_BUY = {
  'carbon-steel-flanges': {
    name: 'Carbon steel', product: 'Carbon steel flanges (A105 / A350 LF2)',
    answer: 'We make forged carbon steel flanges in ASTM A105 and A350 LF2, Class 150 to 2500. Choose A105 for most lines from -29 °C upwards. Choose LF2 when the line can get colder, down to -46 °C. Below you find the pressure ratings, equivalent grades and an order text.',
    specs: [
      ['Grades', 'ASTM A105 (UNS K03504), A350 LF2 Class 1 (UNS K03011)'],
      ['Lowest temperature', 'A105: -29 °C. LF2 Class 1: -46 °C, with an impact test on every heat'],
      ['Heat treatment', 'A105 must be heat treated above Class 300. A105N means normalised. LF2 is always heat treated'],
      ['Sizes', SIZES], ['Classes', '150 to 2500 in ASME B16.5. 75 to 900 in ASME B16.47'],
      ['Matching pipe', 'A106 Gr. B or API 5L Gr. B with A105. A333 Gr. 6 with LF2'],
      ['Matching fittings', 'A234 WPB with A105. A420 WPL6 with LF2'],
      ['Usual bolts', 'A193 B7 with A194 2H nuts. A320 L7 with A194 Gr. 7 nuts for cold lines'],
      ['Certificate', CERT],
    ],
    strengthHead: ['A105', 'A350 LF2 Cl. 1'],
    strength: [['Tensile strength', '485 MPa min', '485 to 655 MPa'], ['Yield strength', '250 MPa min', '250 MPa min'], ['Elongation', '22% min', '22% min'], ['Hardness', '187 HBW max', '197 HBW max'], ['Impact test', 'Not required', '20 J average at -46 °C']],
    ratings: [{ group: '1.1', title: 'A105 and A350 LF2', temps: [-29, 100, 150, 200, 250, 300, 350, 400, 425] }],
    ratingNote: 'ASME does not recommend these grades for long use above 425 °C, because the carbon in the steel can turn to graphite.',
    ratingText: 'A105 and LF2 share one table. A Class 300 flange holds 51.1 bar when cold, but only 34.7 bar at 400 °C. Steam and hot oil lines often need the next class up for that reason.',
    equivalents: { head: ['ASTM', 'EN', 'Older German', 'JIS'], rows: [['A105', '1.0460, P250GH', 'C22.8', 'SFVC 2A'], ['A350 LF2', '1.0566, P355NL1 (nearest)', 'TStE355', 'No single match']] },
    order: `Weld neck flange, RF, ASTM A105N, ASME B16.5
NPS 6, Class 300, bore Sch 40: 24 pieces
NPS 4, Class 150, bore Sch 40: 60 pieces

Blind flange, RF, ASTM A350 LF2 Class 1, ASME B16.5
NPS 6, Class 300: 6 pieces

Impact test for LF2: -46 °C
Coating: black / anti-rust oil / galvanised
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'b1647', 'zick', 'applus'],
  },
  'stainless-steel-304-flanges': {
    name: 'SS 304 and 304L', product: 'SS 304/304L flanges (ASTM A182 F304/F304L)',
    answer: 'We make forged 304 and 304L stainless steel flanges to ASTM A182 F304 and F304L, Class 150 to 2500. They suit clean water, food, nitric acid and very cold lines, but not seawater. For welded lines, order 304L or a flange certified to both grades.',
    specs: [
      ['Grades', 'ASTM A182 F304 (UNS S30400), F304L (UNS S30403), or one flange certified to both'],
      ['Heat treatment', 'Solution annealed at 1040 °C or more, then cooled quickly in water'],
      ['Sizes', SIZES], ['Classes', '150 to 2500'],
      ['Matching pipe', 'A312 TP304 or TP304L'], ['Matching fittings', 'A403 WP304 or WP304L'],
      ['Usual bolts', 'A193 B8 with A194 Gr. 8 nuts, or B7 where the line class allows'],
      ['Weight', 'About 2% more than the same flange in carbon steel'],
      ['Certificate', CERT],
    ],
    strengthHead: ['F304', 'F304L'],
    strength: [['Tensile strength', '515 MPa min', '485 MPa min'], ['Yield strength', '205 MPa min', '170 MPa min'], ['Elongation', '30% min', '30% min']],
    ratings: [{ group: '2.1', title: 'F304', temps: [-29, 100, 150, 200, 300, 400, 500] }, { group: '2.3', title: 'F304L', temps: [-29, 100, 150, 200, 300, 400] }],
    ratingNote: 'A flange certified to both grades may use the higher F304 figures if its certificate shows F304 strength.',
    ratingText: 'The L grade holds less pressure. In Class 150 at 100 °C, F304 is rated 15.7 bar and F304L 13.3 bar. If the line runs near its limit, ask for a flange certified to both.',
    equivalents: { head: ['ASTM', 'EN', 'JIS'], rows: [['F304', '1.4301, X5CrNi18-10', 'SUS F304'], ['F304L', '1.4307, X2CrNi18-9 (older orders: 1.4306)', 'SUS F304L']] },
    order: `Slip on flange, RF, ASTM A182 F304/F304L (both grades on the certificate)
ASME B16.5, Class 150
NPS 2: 80 pieces. NPS 3: 40 pieces. NPS 4: 40 pieces

Face finish: 125 to 250 microinch (3.2 to 6.3 micrometre) / smoother for food lines: __
PMI: yes, every piece
Packing: no contact with carbon steel
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'zick', 'outo'],
  },
  'stainless-steel-316-flanges': {
    name: 'SS 316 and 316L', product: 'SS 316/316L flanges (ASTM A182 F316/F316L)',
    answer: 'We make forged SS 316 and 316L flanges to ASTM A182, Class 150 to 2500, as weld neck, slip on, blind, socket weld, threaded and lap joint. Most buyers order F316/F316L with both grades on the certificate: it welds like 316L and has the pressure rating of 316.',
    specs: [
      ['Grades', 'ASTM A182 F316 (UNS S31600), F316L (UNS S31603), or one flange certified to both. F316H for hot lines'],
      ['Made different by', '2 to 3% molybdenum, which 304 does not have'],
      ['Heat treatment', 'Solution annealed at 1040 °C or more, then cooled quickly in water'],
      ['Sizes', SIZES], ['Classes', '150 to 2500'],
      ['Matching pipe', 'A312 TP316 or TP316L'], ['Matching fittings', 'A403 WP316 or WP316L'],
      ['Usual bolts', 'A193 B8M with A194 Gr. 8M nuts, or coated B7'],
      ['Weight', 'About 2% more than the same flange in carbon steel'],
      ['Certificate', CERT],
    ],
    strengthHead: ['F316', 'F316L'],
    strength: [['Tensile strength', '515 MPa min', '485 MPa min'], ['Yield strength', '205 MPa min', '170 MPa min'], ['Elongation', '30% min', '30% min']],
    ratings: [{ group: '2.2', title: 'F316', temps: [-29, 100, 150, 200, 300, 400, 500] }, { group: '2.3', title: 'F316L', temps: [-29, 100, 150, 200, 300, 400, 450] }],
    ratingNote: 'A flange certified to both grades may use the higher F316 figures if its certificate shows F316 strength.',
    ratingText: 'A Class 150 flange in F316 is rated 19.0 bar when cold. The same flange in plain F316L is rated 15.9 bar. That is the reason to ask for both grades on one certificate.',
    equivalents: { head: ['ASTM', 'EN', 'JIS'], rows: [['F316', '1.4401, X5CrNiMo17-12-2', 'SUS F316'], ['F316L', '1.4404, X2CrNiMo17-12-2', 'SUS F316L'], ['F316L with more molybdenum', '1.4435, X2CrNiMo18-14-3', 'No single match']], after: 'German drawings often say 1.4571. That is 316Ti: 316 with titanium instead of low carbon. It is not the same as 316L, so ask before you replace it.' },
    order: `Weld neck flange, RF, ASTM A182 F316/F316L (both grades on the certificate)
ASME B16.5
NPS 3, Class 150, bore Sch 10S: 30 pieces
NPS 6, Class 300, bore Sch 40S: 12 pieces

PMI: yes, molybdenum 2% or more on every piece
Corrosion test: ASTM A262 Practice E, if needed
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'zick', 'outo'],
  },
  'stainless-steel-321-347-flanges': {
    name: 'SS 321 and 347', product: 'SS 321/347 flanges (ASTM A182 F321/F347)',
    answer: 'We make forged SS 321 and 347 flanges to ASTM A182 F321 and F347 for welded lines that run hot, from about 425 to 815 °C. Titanium (321) or niobium (347) protects the grain boundaries next to the weld from corrosion. 347 is the usual pick when there is a lot of welding.',
    specs: [
      ['Grades', 'ASTM A182 F321 (UNS S32100), F347 (UNS S34700). F321H and F347H for strength above 538 °C'],
      ['Made different by', 'Titanium in 321. Niobium in 347'],
      ['Heat treatment', 'Solution annealed. A second, stabilising heat treatment if your specification asks for it'],
      ['Sizes', SIZES], ['Classes', '150 to 2500'],
      ['Matching pipe', 'A312 TP321 or TP347'], ['Matching fittings', 'A403 WP321 or WP347'],
      ['Usual bolts', 'A193 B16, or B8T and B8C, as your line class says'],
      ['Certificate', CERT],
    ],
    strengthHead: ['F321', 'F347'],
    strength: [['Tensile strength', '515 MPa min', '515 MPa min'], ['Yield strength', '205 MPa min', '205 MPa min'], ['Elongation', '30% min', '30% min']],
    ratings: [{ group: '2.4', title: 'F321', temps: [-29, 100, 200, 300, 400, 500, 538] }, { group: '2.5', title: 'F347', temps: [-29, 100, 200, 300, 400, 500, 538] }],
    ratingNote: 'Above 538 °C, ASME B16.5 rates only the H grades, F321H and F347H.',
    ratingText: 'These grades stay strong when hot. At 400 °C a Class 300 flange in F347 is rated 33.9 bar, against 24.3 bar in F316L.',
    equivalents: { head: ['ASTM', 'EN', 'JIS'], rows: [['F321', '1.4541, X6CrNiTi18-10', 'SUS F321'], ['F347', '1.4550, X6CrNiNb18-10', 'SUS F347']] },
    order: `Weld neck flange, RTJ, ASTM A182 F347, ASME B16.5
NPS 8, Class 900, bore Sch 100: 8 pieces

Service: heater outlet, __ °C
Stabilising heat treatment: yes / no, __ °C for __ hours
Corrosion test: ASTM A262 Practice __
Hardness of the ring groove: __ max
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'zick', 'outo'],
  },
  'duplex-2205-flanges': {
    name: 'Duplex 2205', product: 'Duplex 2205 flanges (ASTM A182 F51/F60)',
    answer: 'We make forged duplex 2205 flanges to ASTM A182 F51 and F60, Class 150 to 2500. The steel is about twice as strong as 316L and far safer against cracking in warm salt water. Do not use it above 315 °C.',
    specs: [
      ['Grades', 'ASTM A182 F51 (UNS S31803), F60 (UNS S32205)'],
      ['Temperature limit', '315 °C in ASME B16.5. For cold lines, ask for an impact test at your lowest temperature'],
      ['Heat treatment', 'Solution annealed, then quenched in water'],
      ['Sizes', SIZES], ['Classes', '150 to 2500'],
      ['Matching pipe', 'A790 S31803 or S32205'], ['Matching fittings', 'A815 WPS31803 or WPS32205'],
      ['Common extra tests', 'Ferrite count (ASTM E562), ASTM A923, ASTM G48, impact test at -46 °C'],
      ['Weight', 'The same as carbon steel, to within 1%'],
      ['Certificate', CERT],
    ],
    strengthHead: ['F51', 'F60'],
    strength: [['Tensile strength', '620 MPa min', '655 MPa min'], ['Yield strength', '450 MPa min', '450 MPa min'], ['Elongation', '25% min', '25% min'], ['PREN', 'Often 31 to 35. State a minimum if you need one', '34 or more']],
    ratings: [{ group: '2.8', title: 'F51 duplex', temps: [-29, 50, 100, 150, 200, 250, 300] }],
    ratingNote: 'Not to be used above 315 °C. Between two temperatures, take a straight line. This table is for F51.',
    ratingText: 'At 100 °C a Class 300 duplex flange is rated 50.7 bar and the same flange in F316L only 34.8 bar. On some lines duplex lets you stay in Class 300 where 316L would need Class 600.',
    equivalents: { head: ['ASTM', 'UNS', 'EN', 'JIS'], rows: [['F51', 'S31803', '1.4462, X2CrNiMoN22-5-3', 'SUS329J3L'], ['F60', 'S32205', '1.4462, X2CrNiMoN22-5-3', 'SUS329J3L']], after: 'One EN number covers both UNS numbers. If your drawing says only 1.4462, tell us which UNS number the pipe has.' },
    order: `Weld neck flange, RF, ASTM A182 F51/F60 (S31803/S32205), ASME B16.5
NPS 4, Class 300, bore Sch 40S: 20 pieces
NPS 8, Class 150, bore Sch 10S: 16 pieces

Ferrite: 35 to 55% / as our specification __
Impact test: -46 °C / __
ASTM A923 or G48 test: __
PMI: every piece
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'zick', 'outo', 'nickel'],
  },
  'super-duplex-2507-flanges': {
    name: 'Super duplex 2507 (F53)', product: 'F53 super duplex 2507 flanges (UNS S32750)',
    answer: 'We make forged F53 super duplex flanges (2507, UNS S32750) to ASTM A182, Class 150 to 2500. They are for warm seawater, brine, firewater and sour gas, where 2205 is close to its limit. Send the tests in your specification with the first enquiry, because they decide the price and the delivery date.',
    specs: [
      ['Grade', 'ASTM A182 F53 (UNS S32750)'],
      ['Resistance to pitting', 'PREN 40 or more in most specifications. Typically about 42'],
      ['Temperature limit', '315 °C in ASME B16.5. Many specifications stop at 250 °C'],
      ['Heat treatment', 'Solution annealed, then quenched in water straight away'],
      ['Sizes', SIZES], ['Classes', '150 to 2500'],
      ['Matching pipe', 'A790 S32750'], ['Matching fittings', 'A815 WPS32750'],
      ['Common extra tests', 'ASTM G48 at a stated temperature, ferrite count, ASTM A923, impact test at -46 °C, hardness for sour gas'],
      ['Certificate', CERT],
    ],
    strengthHead: ['F53'],
    strength: [['Tensile strength', '800 MPa min'], ['Yield strength', '550 MPa min'], ['Elongation', '15% min'], ['Hardness', '310 HBW max']],
    ratings: [{ group: '2.8', title: 'F53 super duplex', temps: [-29, 50, 100, 150, 200, 250, 300] }],
    ratingNote: 'Not to be used above 315 °C.',
    ratingText: 'F53 is stronger than 2205, but ASME B16.5 gives both the same rating: 51.7 bar in Class 300 when cold. You pay for F53 to stop pitting, not to save a pressure class.',
    equivalents: { head: ['ASTM', 'UNS', 'EN', 'Also written as'], rows: [['F53', 'S32750', '1.4410, X2CrNiMoN25-7-4', '2507, SAF 2507, alloy 2507'], ['F55 (not the same)', 'S32760', '1.4501, X2CrNiMoCuWN25-7-4', 'Zeron 100']] },
    order: `Weld neck flange, RTJ, ASTM A182 F53 (UNS S32750), ASME B16.5
NPS 6, Class 600, ring groove R45, bore Sch 80S: 10 pieces
Blind flange, same size and class: 2 pieces

PREN: 40 min
ASTM G48 Method A: 50 °C for 24 hours / as our specification __
Ferrite: 35 to 55%. Impact test: -46 °C
Sour service (NACE MR0175): yes / no
Certificate: EN 10204 3.1 / 3.2 by __
Delivery place and date:`,
    sources: ['b165', 'outo', 'nickel'],
  },
  'super-duplex-zeron-100-flanges': {
    name: 'Zeron 100 (F55)', product: 'Zeron 100 / F55 super duplex flanges (UNS S32760)',
    answer: 'Zeron 100 is a trade name for super duplex steel UNS S32760. We make forged flanges in this alloy to ASTM A182 F55, Class 150 to 2500, for seawater, brine and scrubber lines. If your specification asks for the brand name on the certificate, say so in the enquiry.',
    specs: [
      ['Grade', 'ASTM A182 F55 (UNS S32760)'],
      ['Made different by', '0.5 to 1.0% copper and 0.5 to 1.0% tungsten, which F53 does not need'],
      ['Resistance to pitting', 'PREN 40 min, written into the grade'],
      ['Temperature limit', '315 °C in ASME B16.5'],
      ['Sizes', SIZES], ['Classes', '150 to 2500'],
      ['Matching pipe', 'A790 S32760'], ['Matching fittings', 'A815 WPS32760'],
      ['Welding wire', 'Often a super duplex filler with a little more nickel, set by your weld procedure'],
      ['Certificate', CERT],
    ],
    strengthHead: ['F55'],
    strength: [['Tensile strength', '750 to 895 MPa'], ['Yield strength', '550 MPa min'], ['Elongation', '25% min'], ['PREN', '40 min']],
    ratings: [{ group: '2.8', title: 'F55 super duplex', temps: [-29, 100, 200, 250, 300] }],
    ratingNote: 'Not to be used above 315 °C.',
    ratingText: 'F55 is in the same ASME group as F53 and F51, so a change between these grades does not change the pressure class. It changes the corrosion resistance and the paperwork.',
    equivalents: { head: ['Name', 'UNS', 'EN', 'ASTM forging'], rows: [['Zeron 100', 'S32760', '1.4501, X2CrNiMoCuWN25-7-4', 'A182 F55'], ['Super duplex 2507 (not the same)', 'S32750', '1.4410, X2CrNiMoN25-7-4', 'A182 F53']] },
    order: `Weld neck flange, RF, ASTM A182 F55 (UNS S32760), ASME B16.5
NPS 10, Class 150, bore Sch 10S: 12 pieces

Name on the certificate: S32760 / Zeron 100
Is F53 (S32750) allowed instead: yes / no
ASTM G48 Method A: __ °C. Ferrite: __ to __%
Service: seawater / brine / scrubber, __ °C
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'zeron', 'nickel'],
  },
  'alloy-steel-f11-f22-flanges': {
    name: 'Alloy steel F11 and F22', product: 'Alloy steel F11/F22 flanges (ASTM A182)',
    answer: 'We make forged F11 and F22 alloy steel flanges to ASTM A182, Class 150 to 2500, for steam lines, boilers and refinery heaters. Use them above about 425 °C, where carbon steel is no longer a good choice. Name the class with the grade: F11 Class 2 and F22 Class 3 are the usual ones for piping.',
    specs: [
      ['Grades', 'ASTM A182 F11 Class 2 (1.25% chromium, 0.5% molybdenum), F22 Class 3 (2.25% chromium, 1% molybdenum)'],
      ['Temperature', 'Long use up to about 590 °C'],
      ['Heat treatment', 'Normalised and tempered, or annealed. Ask for normalised and tempered if you need the ASME B16.5 rating of Class 2 or 3'],
      ['Sizes', SIZES], ['Classes', '150 to 2500. Steam lines are mostly 600 and above'],
      ['Matching pipe', 'A335 P11 with F11. A335 P22 with F22'], ['Matching fittings', 'A234 WP11 or WP22'],
      ['Usual bolts', 'A193 B16 for the hottest joints'],
      ['For boilers in India', 'IBR papers, if the line is under the boiler regulations. State it in the enquiry'],
      ['Certificate', CERT],
    ],
    strengthHead: ['F11 Class 2', 'F22 Class 3'],
    strength: [['Tensile strength', '485 MPa min', '515 MPa min'], ['Yield strength', '275 MPa min', '310 MPa min'], ['Elongation', '20% min', '20% min'], ['Hardness', '143 to 207 HBW', '156 to 207 HBW']],
    ratings: [{ group: '1.9', title: 'F11 Class 2', temps: [-29, 200, 300, 400, 450, 500, 538, 575] }, { group: '1.10', title: 'F22 Class 3', temps: [-29, 200, 300, 400, 450, 500, 538, 575] }],
    ratingNote: 'ASME B16.5 permits both grades above 590 °C but does not recommend them for long use there.',
    ratingText: 'Up to 475 °C the two grades have nearly the same rating. At 538 °C F22 pulls ahead: 55.3 bar in Class 900, against 44.7 bar for F11. That is the point where F22 earns its higher price.',
    equivalents: { head: ['ASTM', 'EN', 'What to watch'], rows: [['F11', '1.7335, 13CrMo4-5 (nearest)', 'It has a little less chromium than F11, so it is not accepted automatically'], ['F22', '1.7380, 10CrMo9-10 (nearest)', 'Check the strength class: F22 Class 3 is stronger than Class 1']] },
    order: `Weld neck flange, RTJ, ASTM A182 F22 Class 3, ASME B16.5
NPS 8, Class 1500, ring groove R50, bore Sch 160: 6 pieces
Weld neck flange, RF, ASTM A182 F11 Class 2, ASME B16.5
NPS 4, Class 600, bore Sch 80: 20 pieces

Service: steam, __ bar, __ °C
IBR papers: yes / no
Heat treatment: normalised and tempered
Hardness after heat treatment: __ HBW max
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'a182', 'zick'],
  },
  'alloy-steel-f91-flanges': {
    name: 'Alloy steel F91', product: 'Alloy steel F91 flanges (ASTM A182)',
    answer: 'We make forged F91 flanges to ASTM A182 for main steam and hot reheat lines, the job where F22 gets too thick. F91 is only as good as its heat treatment, so ask for the furnace chart and hardness results with the certificate.',
    specs: [
      ['Grade', 'ASTM A182 F91 (UNS K90901), Type 1 or Type 2'],
      ['Temperature', 'Rated in ASME B16.5 up to 650 °C'],
      ['Heat treatment', 'Normalised at 1040 to 1080 °C, tempered at 730 to 800 °C'],
      ['Sizes', SIZES], ['Classes', '600 to 2500 for most steam lines'],
      ['Matching pipe', 'A335 P91'], ['Matching fittings', 'A234 WP91'],
      ['Welding', 'Preheat and heat treatment after welding are a must. An F91 weld left without it can crack'],
      ['Certificate', `${CERT}. Ask for the hardness of each piece`],
    ],
    strengthHead: ['F91'],
    strength: [['Tensile strength', '620 MPa min'], ['Yield strength', '415 MPa min'], ['Elongation', '20% min'], ['Hardness', '190 to 248 HBW']],
    ratings: [{ group: '1.15', title: 'F91', temps: [-29, 300, 400, 500, 538, 550, 575, 600, 625] }],
    ratingNote: 'Values from group 1.15 of ASME B16.5.',
    ratingText: 'The gain is all at the hot end. At 575 °C a Class 1500 flange in F91 is rated 119.7 bar, and the same flange in F22 only 52.6 bar.',
    equivalents: { head: ['ASTM', 'EN', 'Pipe'], rows: [['F91', '1.4903, X10CrMoVNb9-1', 'P91, T91'], ['F92 (not the same)', '1.4901, X10CrWMoVNb9-2', 'P92, T92']] },
    order: `Weld neck flange, RTJ, ASTM A182 F91 Type 1 / Type 2, ASME B16.5
NPS 10, Class 2500, ring groove R55, bore to suit P91 pipe __ × __ mm: 4 pieces

Line: main steam, __ bar, __ °C
Hardness: 190 to 248 HBW, each piece / our range __
Send with the certificate: heat treatment chart, hardness, PMI
IBR papers: yes / no
Certificate: EN 10204 3.1 / 3.2 by __
Delivery place and date:`,
    sources: ['b165', 'a182', 'zick'],
  },
  'inconel-625-flanges': {
    name: 'Inconel 625', product: 'Inconel 625 flanges (ASTM B564 UNS N06625)',
    answer: 'We make forged alloy 625 flanges to ASTM B564, UNS N06625, for sour gas, seawater, scrubbers and hot acid lines. Alloy 625 costs far more than stainless, so first check two things with us: whether a solid flange is needed, and which exact size and class.',
    specs: [
      ['Grade', 'ASTM B564 / ASME SB-564, UNS N06625, Grade 1 (annealed)'],
      ['Temperature', 'ASME B16.5 stops at 645 °C. After long use at 538 to 760 °C the alloy gets brittle when cold'],
      ['Heat treatment', 'Annealed. It needs no hardening treatment'],
      ['Sizes', SIZES_NI], ['Classes', '150 to 2500'],
      ['Matching pipe', 'B444 seamless, B705 welded'], ['Matching fittings', 'B366 WPNCMC'],
      ['Weight', 'About 8% more than the same flange in carbon steel'],
      ['Common extra tests', 'PMI, ultrasonic test, ASTM G28 Method A'],
      ['Certificate', CERT],
    ],
    strengthHead: ['UNS N06625, annealed'],
    strength: [['Tensile strength', '827 MPa min (758 MPa above 4 in thick)'], ['Yield strength', '414 MPa min (345 MPa above 4 in thick)'], ['Elongation', '30% min (25% above 4 in thick)']],
    ratings: [{ nickel: '3.8', title: 'UNS N06625' }],
    ratingNote: 'Group 3.8 of ASME B16.5. Use annealed material.',
    ratingText: 'Alloy 625 is far stronger than carbon steel, but its flange rating is only a little higher: 20.0 bar against 19.6 bar in Class 150 when cold. Do not drop a class because the metal is strong.',
    equivalents: { head: ['UNS', 'EN', 'JIS', 'Also written as'], rows: [['N06625', '2.4856, NiCr22Mo9Nb', 'NCF 625', 'Alloy 625, Inconel 625, BS NA 21']], after: 'Inconel is a trade name. Write the UNS number on the order, so that every supplier quotes the same alloy.' },
    order: `Weld neck flange, RTJ, ASTM B564 UNS N06625 Grade 1, ASME B16.5
NPS 3, Class 1500, ring groove R35, bore Sch 160: 4 pieces

Solid alloy needed: yes / no (weld overlay allowed)
Service: sour gas / seawater / acid, __ °C
Tests: PMI on every piece, ultrasonic test, ASTM G28 Method A: __
Certificate: EN 10204 3.1 / 3.2 by __
Delivery place and date:`,
    sources: ['b165', 'b564', 'mp38', 'virga'],
  },
  'hastelloy-c276-flanges': {
    name: 'Hastelloy C-276', product: 'Hastelloy C-276 flanges (ASTM B564 UNS N10276)',
    answer: 'We make forged alloy C-276 flanges to ASTM B564, UNS N10276, for wet chlorine, bleach, mixed acids and scrubbers. On large lines, only the part that touches the acid may need the alloy: a C-276 stub end with a steel lap joint flange behind it can do the job for much less metal.',
    specs: [
      ['Grade', 'ASTM B564 / ASME SB-564, UNS N10276'],
      ['Temperature', 'ASME B16.5 stops at 675 °C. Most acid lines run far below that'],
      ['Heat treatment', 'Solution annealed and quenched'],
      ['Sizes', SIZES_NI], ['Classes', '150 to 2500. Chemical plants mostly use 150 and 300'],
      ['Matching pipe', 'B622 seamless, B619 welded'], ['Matching fittings', 'B366 WPHC276'],
      ['Weight', 'About 13% more than the same flange in carbon steel'],
      ['Common extra tests', 'PMI, ASTM G28 Method A or B'],
      ['Certificate', CERT],
    ],
    strengthHead: ['UNS N10276'],
    strength: [['Tensile strength', '690 MPa min'], ['Yield strength', '283 MPa min'], ['Elongation', '40% min']],
    ratings: [{ nickel: '3.8', title: 'UNS N10276' }],
    ratingNote: 'Group 3.8 of ASME B16.5. Use solution annealed material.',
    ratingText: 'C-276 has the same rating as alloy 625, although 625 is much stronger. If the only question is pressure, there is no reason to pay for the stronger alloy. Choose by the acid.',
    equivalents: { head: ['UNS', 'EN', 'JIS', 'Also written as'], rows: [['N10276', '2.4819, NiMo16Cr15W', 'NW 0276', 'Alloy C-276, Hastelloy C-276']], after: 'C-22 (N06022) and C-276 are not the same alloy. If the drawing says only “Hastelloy C”, ask for the UNS number.' },
    order: `Weld neck flange, RF, ASTM B564 UNS N10276, ASME B16.5
NPS 2, Class 150, bore Sch 40S: 16 pieces
NPS 4, Class 150, bore Sch 10S: 10 pieces

Fluid: __, strength __%, __ °C
Could a stub end with a lap joint flange be used instead: yes / no
Tests: PMI on every piece, ASTM G28 Method A: __
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'b564', 'mp38', 'jn276'],
  },
  'monel-400-flanges': {
    name: 'Monel 400', product: 'Monel 400 flanges (ASTM B564 UNS N04400)',
    answer: 'We make forged Monel 400 flanges to ASTM B564, UNS N04400, for hydrofluoric acid, fast-moving seawater, brine and caustic lines. Check the pressure class again when you change from steel to Monel: a Class 150 Monel flange is rated 15.9 bar, not 19.6 bar.',
    specs: [
      ['Grade', 'ASTM B564 / ASME SB-564, UNS N04400, annealed'],
      ['Made of', 'About two parts nickel and one part copper'],
      ['Temperature', 'Rated in ASME B16.5 up to about 480 °C'],
      ['Sizes', SIZES_NI], ['Classes', '150 to 2500. HF units mostly use 150 and 300'],
      ['Matching pipe', 'B165 seamless, B725 welded'], ['Matching fittings', 'B366 WPNC'],
      ['Matching bolts', 'F468 N04400 or N05500, with F467 nuts, where the line class asks for alloy bolts'],
      ['Weight', 'About 12% more than the same flange in carbon steel'],
      ['Certificate', CERT],
    ],
    strengthHead: ['UNS N04400, annealed'],
    strength: [['Tensile strength', '483 MPa min'], ['Yield strength', '172 MPa min'], ['Elongation', '35% min']],
    ratings: [{ nickel: '3.4', title: 'UNS N04400' }],
    ratingNote: 'Group 3.4 of ASME B16.5, for annealed material. The standard gives these in psi by °F. We changed them to bar.',
    ratingText: 'Annealed Monel 400 is a soft metal, and the table shows it. When cold it has the same rating as 316L: 41.4 bar in Class 300, where carbon steel has 51.1 bar.',
    equivalents: { head: ['UNS', 'EN', 'JIS', 'Also written as'], rows: [['N04400', '2.4360, NiCu30Fe', 'NW 4400', 'Alloy 400, BS NA 13'], ['N05500 (not the same)', '2.4375, NiCu30Al', 'NW 5500', 'K-500, for bolts and shafts']] },
    order: `Weld neck flange, RF, ASTM B564 UNS N04400 annealed, ASME B16.5
NPS 2, Class 300, bore Sch 80: 12 pieces
Blind flange, RF, same material
NPS 2, Class 300: 4 pieces

Service: hydrofluoric acid / seawater / caustic, __ °C
Licensor specification for HF: __, hardness limit __
PMI: every piece
Certificate: EN 10204 3.1
Delivery place and date:`,
    sources: ['b165', 'b564', 'mp34', 'torq'],
  },
};

export const MATERIAL_SOURCES = {
  b165: ['https://asme.org/getmedia/5cc627a0-d379-4186-89b4-4f552381a98f/b16-5_pipe-flanges-and-flanged-fittings-2020.pdf', 'ASME B16.5, Pipe Flanges and Flanged Fittings (contents and scope)', 'Sizes, classes and material groups for the pressure ratings.'],
  b1647: ['https://www.asme.org/getmedia/1456a845-b687-4918-88ee-3063cf93652d/B16-47-Large-Diameter-Steel-Flanges_2020.pdf', 'ASME B16.47, Large Diameter Steel Flanges (contents and scope)', 'NPS 26 to 60, Series A and B.'],
  zick: ['https://www.zickwolff.de/wissen/en/standards/asme-astm/astm-a182/', 'Zickwolff, ASTM A182 and its European grades', 'Which EN grade is nearest to each ASTM grade.'],
  applus: ['https://www.appluslaboratories.com/materials-portal/datasheet/p250gh-1-0460/-1579575589', 'Applus, P250GH (1.0460) data sheet', 'The match between P250GH, C22.8 and A105.'],
  outo: ['https://www.outokumpu.com/en/products/product-ranges/-/media/files/products/forta/outokumpu-forta-range-datasheet.pdf', 'Outokumpu, Forta duplex range (PDF)', 'EN, UNS and JIS names of the duplex grades.'],
  nickel: ['https://nickelinstitute.org/media/8dab1e8a1825480/nickelpub10044_apracticalguidetousingduplex.pdf', 'Nickel Institute, A practical guide to using duplex', 'Temperature limits, heat treatment and pitting.'],
  zeron: ['https://en.wikipedia.org/wiki/Zeron_100', 'Wikipedia, Zeron 100', 'UNS and EN numbers of the alloy.'],
  a182: ['https://ssmalloys.com/astm-a182-a182m-2023-specification/', 'SSM Alloys, ASTM A182 / A182M tables', 'Strength and hardness by grade and class.'],
  b564: ['https://store.astm.org/b0564-26.html', 'ASTM B564-26, Nickel Alloy Forgings', 'The forging standard.'],
  mp38: ['http://www.metalspiping.com/pressure-temperature-ratings-for-hastelloy-c-276-flanges.html', 'Metals Piping, ratings for group 3.8 flanges', 'Pressure by class and temperature.'],
  mp34: ['https://www.extreme-bolt.com/materials/monel/400-flanges', 'Extreme Bolt, Monel 400 flanges', 'Pressure by class and temperature for group 3.4.'],
  virga: ['https://virgamet.com/offer/nickel-alloy-inconel-625-n06625-2-4856-bs3075-na21', 'Virgamet, alloy 625', 'EN, BS and JIS names.'],
  jn276: ['https://www.jnalloy.com/equivalent-grades-of-hastelloy-c276.html', 'JN Alloy, equivalent grades of C-276', 'EN and JIS names.'],
  torq: ['https://torqbolt.com/monel-400-forgings-astm-b564-uns-n04400', 'Torqbolt, Monel 400 forgings', 'Strength of annealed forgings.'],
};
