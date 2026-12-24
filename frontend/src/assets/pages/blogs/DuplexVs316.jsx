import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { PT } from '../../data/flangeTools.js';

// Ratings are read from the B16.5 tables in data/flangeTools.js (material groups 2.3 and 2.8), so this
// page and the pressure-temperature tool can never disagree.

const at = (group, temp, cls) => PT[group].bar.find((r) => r[0] === temp)[{ 150: 1, 300: 2, 600: 4 }[cls]];
const TEMPS = [[-29, '38 °C and below'], [100, '100 °C'], [200, '200 °C'], [300, '300 °C']];

const QUOTE = {
  product: 'Duplex 2205 or 316L flanges and fittings',
  message: 'Please quote both materials: ASTM A182 F316L and F51 / F60 (duplex 2205). Item: __, NPS __, Class or schedule __, facing __, quantity __. Fluid: __, chlorides: __ ppm, temperature: __ °C, pressure: __ bar. Delivery place: __.',
  label: 'Get both materials quoted',
};

const ORDER = `Option A: Weld neck flange, NPS 6, Class 600, RF, Sch 40S, ASTM A182 F316L: 20 pcs
Option B: Weld neck flange, NPS 6, Class 300, RF, Sch 40S, ASTM A182 F51 / F60: 20 pcs

For duplex, please include:
- solution annealed and water quenched
- ferrite content measured, 40 to 60%
- ASTM A923 test for harmful phases
- PMI on every piece

Service: 45 bar at 100 °C, chlorides present
Certificate: EN 10204 3.1
Delivery place:`;

const sections = [
  {
    id: 'compare',
    title: 'Duplex 2205, 316L and 304L side by side',
    body: (
      <>
        <Tbl
          label="Duplex 2205 compared with 316L and 304L stainless steel"
          head={['', 'Duplex 2205', '316L', '304L']}
          rows={[
            ['Flange grade (ASTM A182)', 'F51 or F60', 'F316L', 'F304L'],
            ['Minimum yield strength', '450 MPa (65 ksi)', '170 MPa (25 ksi)', '170 MPa (25 ksi)'],
            ['Minimum tensile strength', '620 MPa (90 ksi)', '485 MPa (70 ksi)', '485 MPa (70 ksi)'],
            ['Pitting resistance (PREN)', 'About 35', 'About 25', 'About 19'],
            ['Chloride stress cracking', 'High resistance', 'Risk above about 60 °C', 'Risk above about 60 °C'],
            ['Highest usual temperature', '315 °C', 'Higher: B16.5 lists it to 450 °C', 'Higher: B16.5 lists it to 425 °C'],
            ['Cryogenic service', 'No. Limit is about -50 °C.', 'Yes', 'Yes'],
            ['Magnetic?', 'Yes', 'Practically not', 'Practically not'],
            ['Nickel content', '4.5 to 6.5%', '10% or more', '8% or more'],
            ['Welding', 'Needs a controlled procedure', 'Simple', 'Simple'],
          ]}
          note="PREN is a score worked out from chromium, molybdenum and nitrogen. Higher means better resistance to pitting by chlorides."
        />
      </>
    ),
  },
  {
    id: 'strength',
    title: 'How much pressure can each one hold?',
    body: (
      <>
        <P>Flanges in both materials have the same dimensions. The difference is the pressure they are allowed to carry.</P>
        <Fig
          src="/images/guides/duplex-f51-vs-316l-flange-pressure-rating.webp"
          alt="Line chart of Class 300 flange pressure ratings from 38 to 300 °C. Duplex F51 falls from 51.7 to 38.9 bar. F316L falls from 41.4 to 26.1 bar."
          caption="Class 300 flange ratings from ASME B16.5."
        />
        <Tbl
          label="Flange pressure ratings in bar, F51 duplex and F316L, from ASME B16.5"
          head={['Temperature', 'Class 150 F316L', 'Class 150 F51', 'Class 300 F316L', 'Class 300 F51', 'Class 600 F316L', 'Class 600 F51']}
          rows={TEMPS.map(([t, name]) => [name, ...[150, 300, 600].flatMap((c) => ['2.3', '2.8'].map((g) => `${at(g, t, c).toFixed(1)} bar`))])}
          note="Maximum working pressure by ASME B16.5. Around 300 °C the Class 150 figures are almost equal, because B16.5 puts the same ceiling on that class for every material."
        />
        <P><A to="/tech-info/flange-pressure-temperature-rating/">Look up any grade, class and temperature</A></P>
      </>
    ),
  },
  {
    id: 'saving',
    title: 'When does duplex cost less overall?',
    body: (
      <>
        <P>
          Duplex is harder to forge, machine and weld, so each kg costs more to turn into a finished part. A duplex flange in the <em>same</em> class and size weighs about the same as a 316L one, so a straight swap costs more. It pays only when the extra strength lets you buy less metal. Two cases where it does:
        </P>
        <H3>1. You can drop a pressure class</H3>
        <P>
          Take a line at 45 bar and 100 °C. In 316L, Class 300 is good for only {at('2.3', 100, 300).toFixed(1)} bar. Class 400 is rarely stocked, so that usually means Class 600. In F51, Class 300 is good for {at('2.8', 100, 300).toFixed(1)} bar, so it is enough. An NPS 6 weld neck in Class 300 weighs a little over half as much as one in Class 600, and the bolts, gaskets and valves get smaller too.
        </P>
        <H3>2. You can use thinner pipe</H3>
        <P>
          ASME B31.3 allows a stress of 30.0 ksi for duplex S31803 pipe and 16.7 ksi for 316L at normal temperature. For the same pressure, that is a wall about 44% thinner, before you add corrosion and tolerance allowances. On a long line that is a lot less steel to buy, ship and weld.
        </P>
        <Callout title="Watch the nickel price">
          <p>Duplex has much less nickel than 316L, so its price moves less when nickel moves. If a project will buy over many months, ask for both materials and compare how long each quote stays valid.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'corrosion',
    title: 'Chlorides: where 316L starts to fail',
    body: (
      <>
        <P>Chlorides are in seawater, brine, many cooling waters and some process fluids. They attack stainless steel in two ways.</P>
        <Ticks
          items={[
            <><strong>Pitting:</strong> small, deep holes. The PREN score ranks resistance: 304L about 19, 316L about 25, 2205 about 35.</>,
            <><strong>Stress corrosion cracking:</strong> sudden cracks in metal under tension. 304L and 316L are at risk above about 60 °C when chlorides are present. Duplex resists it far better.</>,
          ]}
        />
        <P>
          Duplex 2205 is not the last word. For warm or stagnant seawater, buyers often move up to super duplex 2507, with a PREN of about 43. <A to="/blogs/duplex-vs-super-duplex/">Compare duplex with super duplex</A>.
        </P>
      </>
    ),
  },
  {
    id: 'choose',
    title: 'Which one to order',
    body: (
      <Choose
        cards={[
          ['Choose duplex 2205 when', [
            'The fluid has chlorides and runs warm.',
            'Pressure is high enough to drop a class or thin the pipe.',
            'Weight matters, as on platforms and ships.',
            'The metal stays between about -50 °C and 315 °C.',
          ]],
          ['316L is enough when', [
            'Chlorides are low, or the line runs cool.',
            'The line runs at cryogenic temperature, or above 315 °C.',
            'It is low-pressure Class 150 piping.',
            'It has many small welds made on site.',
          ]],
          ['304L is enough when', [
            'The fluid is clean water, food, air or a mild chemical.',
            'The line is indoors and away from the coast.',
            'There is no chloride to speak of.',
          ]],
        ]}
      />
    ),
  },
  {
    id: 'order',
    title: 'How to order duplex so you get good duplex',
    body: (
      <>
        <P>
          Duplex gets its strength from an even mix of two structures, ferrite and austenite. Poor heat treatment spoils that mix, and you cannot see it. So the order has to ask for proof.
        </P>
        <OrderText product={QUOTE.product} text={ORDER} label="Ask for both options" />
        <P>Asking for the two options on one enquiry is the quickest way to see which is cheaper for your pressure and size.</P>
      </>
    ),
  },
];

const faqs = [
  { q: 'Is duplex stainless steel stronger than 316?', a: 'Yes. Duplex 2205 forgings have a minimum yield strength of 450 MPa, against 170 MPa for F316L and 205 MPa for F316. That is more than double.' },
  { q: 'Is duplex better than 316L in seawater?', a: 'It resists pitting and stress cracking better. For warm or stagnant seawater, 2205 may still not be enough, and super duplex is often used. Send the temperature and chloride level so the grade can be checked.' },
  { q: 'Can duplex be welded to 316L?', a: 'Yes, with a filler chosen for the joint and a written welding procedure. Remember that the joint is only as strong and as corrosion resistant as the 316L side.' },
  { q: 'Is F51 the same as 2205?', a: 'F51 is the ASTM A182 forging grade for duplex S31803, and F60 is the grade for S32205. Both are sold as 2205. S32205 has tighter limits with more nitrogen, so much of today’s material is certified to both.' },
  { q: 'Why is duplex limited to 315 °C?', a: 'Held for a long time above that, duplex slowly turns brittle. The effect is strongest around 475 °C. 316L doesn’t have this problem and is the better choice for hot lines.' },
];

const related = [
  ['/materials/duplex-2205-flanges/', 'Duplex 2205 flanges', 'F51 and F60 flanges, tests and sizes.'],
  ['/materials/stainless-steel-316-flanges/', '316 and 316L flanges', 'F316 and F316L flanges.'],
  ['/materials/stainless-steel-304-flanges/', '304 and 304L flanges', 'For clean, low-chloride service.'],
  ['/blogs/duplex-vs-super-duplex/', 'Duplex vs super duplex', 'When 2205 is not enough.'],
  ['/tech-info/flange-material-selector/', 'Flange material selector', 'Pick a material from the fluid and temperature.'],
  ['/tech-info/flange-pressure-temperature-rating/', 'Pressure and temperature ratings', 'Any grade and class.'],
];

const sources = [
  ['https://www.twi-global.com/technical-knowledge/job-knowledge/duplex-stainless-steel-part-1-105', 'TWI, Duplex stainless steel', 'Upper temperature limit and why it exists.'],
  ['https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-31803/', 'Alleima, SAF 31803 data sheet', 'Stress corrosion cracking compared with 304L and 316L, and allowable stress for duplex pipe.'],
  ['https://www.edelstahl-rostfrei.de/fileadmin/user_upload/ISER/downloads/Guidelines_Fabrication_Duplex_EN.pdf', 'IMOA, Fabrication of duplex stainless steels', 'Heat treatment, ferrite range and welding.'],
  ['https://nickelinstitute.org/media/8dab1e8a1825480/nickelpub10044_apracticalguidetousingduplex.pdf', 'Nickel Institute, A practical guide to using duplex', 'Lower nickel content and what it means for price swings.'],
  ['https://engineeringtoolbox.com/stainless-steel-pipes-pressure-ratings-d_346.html', 'Engineering ToolBox, Stainless pipe pressure ratings', 'Allowable stress for 316L pipe.'],
  ['https://link.springer.com/10.1007/s40194-022-01326-0', 'Welding in the World (2022)', 'Low-temperature limit for duplex in ASME B31.3.'],
];

const DuplexVs316 = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Duplex 2205 vs 316L"
    h1="Duplex 2205 vs 316L Stainless Steel: Which to Buy"
    answer="Duplex 2205 has more than twice the yield strength of 316L (450 MPa against 170 MPa for forged flanges) and resists chloride pitting and cracking far better. 316L is easier to weld, works at higher temperatures and suits cryogenic lines. Choose duplex for warm chlorides, high pressure or low weight. Otherwise 316L is usually enough."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Not sure which material you need?', text: 'Send the fluid, chloride level, pressure and temperature with your list. Ask for both materials and compare the two on one quotation.' }}
  />
);

export default DuplexVs316;
