import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import SizeTable from '../../components/standards/SizeTable.jsx';
import { BS10, BS10_HOLE, inchMm } from '../../data/standardSizes.js';

// BS 10 sizes: data/standardSizes.js, in inches as in BS 10:1962. The millimetres are worked out from them.

const QUOTE = {
  product: 'BS 10 / BS 4504 flanges',
  message: 'BS 10 or BS 4504 flanges\nTable (D, E, F, H) or PN: \nSize: \nType (plate slip-on, weld neck, blind, threaded): \nFace (flat or raised): \nSteel: \nPipe outside diameter: \nHoles and bolt circle, if measured: \nQuantity: \nDelivery place: ',
  label: 'Get a quote for BS flanges',
};

const ORDER = `1. BS 10 Table E, 4 inch, plate slip-on, flat face, carbon steel
   8 holes for 5/8 in bolts on a 7 in circle
   Pipe 114.3 mm outside diameter, 20 pcs

2. BS 10 Table D, 24 inch, blind, flat face, 316L, 2 pcs

3. BS 4504 PN 16, DN 100, weld neck, raised face, P250GH
   Supply as BS EN 1092-1 Type 11 / B1, 10 pcs

Certificate: EN 10204 3.1
Delivery place:`;

const nw = (text) => <span className="whitespace-nowrap">{text}</span>;
const NB = { '1/2': 15, '3/4': 20, 1: 25, '1-1/4': 32, '1-1/2': 40, 2: 50, '2-1/2': 65, 3: 80, 4: 100, 5: 125, 6: 150, 7: 175, 8: 200, 10: 250, 12: 300, 14: 350, 16: 400, 18: 450, 20: 500, 24: 600 };
const chart = (t, note) => (
  <SizeTable
    label={`BS 10 Table ${t} flange dimensions in mm and inches: outside diameter, bolt circle, holes, bolts and thickness`}
    head={['Size', 'Outside dia., mm', 'Bolt circle, mm', 'Holes, mm', 'Bolts', 'Thick, mm']}
    rows={BS10[t].map(([s, D, K, n, b, th]) => [
      [`${s} in`, `${NB[s]} NB`], [inchMm(D), `${D} in`], [inchMm(K), `${K} in`],
      [`${n} × ${inchMm(BS10_HOLE[b], 1)}`, `${BS10_HOLE[b]} in`], `${b} in`, [inchMm(th, 1), `${th} in`],
    ])}
    ask={([[s]]) => ({
      name: `${s}, BS 10 Table ${t}`,
      product: `BS 10 Table ${t} flange ${s}`,
      message: `Flange BS 10 Table ${t}, ${s}\nType (plate slip-on, weld neck, blind, threaded): \nFace (flat or raised): \nSteel: \nPipe outside diameter: \nQuantity: \nDelivery place: `,
    })}
    note={note}
    swipe="the bolts and the thickness"
  />
);

const sections = [
  {
    id: 'tables',
    title: 'What the BS 10 tables mean',
    body: (
      <>
        <P>
          BS 10 (or BS10) is in inches. Instead of a Class or a PN, it gives each flange a <strong>table letter</strong>. The letter is the pressure class: A is the lightest, then D, E, F and H, and on through J, K, R, S and T. Old valves, pumps and water lines often have Table D or E.
        </P>
        <Tbl
          label="BS 10 flange tables and the pressure of each"
          head={['Table', 'Pressure up to 200 °C', 'How it differs']}
          rows={[
            ['Table D', '100 psi (7 bar)', 'The lightest in common use'],
            ['Table E', '200 psi (14 bar)', 'Same circle as D, with more or larger bolts in some sizes'],
            ['Table F', '300 psi (21 bar)', 'Larger circle than E from 1 inch'],
            ['Table H', '500 psi (34 bar)', 'Same holes as F from 1 inch, but thicker'],
          ]}
          note="Pressures as given in a UK supplier’s data sheet. Some older copies of the tables give lower figures for steam, so go by the edition your drawing names."
        />
      </>
    ),
  },
  { id: 'table-d', title: 'BS 10 Table D flange dimensions', body: chart('D') },
  { id: 'table-e', title: 'BS 10 Table E flange dimensions', body: chart('E') },
  { id: 'table-f', title: 'BS 10 Table F flange dimensions', body: chart('F') },
  {
    id: 'table-h',
    title: 'BS 10 Table H flange dimensions',
    body: chart('H', 'All four charts give the size of the flange in inches from BS 10:1962 and the millimetres worked out from it. The thickness is for steel flanges. Table H steel flanges have a 1/16 inch raised face.'),
  },
  {
    id: 'd-vs-e',
    title: 'Table D vs Table E: same circle, different bolts',
    body: (
      <>
        <Fig
          src="/images/guides/bs-10-table-d-vs-table-e-4-inch-flange.webp"
          alt="Two 4 inch BS 10 flanges with the same 8-1/2 inch outside diameter and 7 inch bolt circle. Table D has 4 holes and Table E has 8."
          caption="4 inch Table D and Table E: same diameter and circle, but 4 holes against 8. In the usual position none of them line up."
        />
        <P>
          Tables D and E have the same outside diameter and bolt circle in every size. That makes them easy to mix up, because the tape measure gives the same answer. Look at the bolts instead:
        </P>
        <Tbl
          label="Sizes where BS 10 Table D and Table E have different bolts"
          head={['Size', 'Table D bolts', 'Table E bolts']}
          rows={[
            ['4 inch', '4 of 5/8 inch', '8 of 5/8 inch'],
            ['6, 7 and 8 inch', '8 of 5/8 inch', '8 of 3/4 inch'],
            ['10 inch', '8 of 3/4 inch', '12 of 3/4 inch'],
            ['12 inch', '12 of 3/4 inch', '12 of 7/8 inch'],
            ['18 inch', '12 of 7/8 inch', '16 of 7/8 inch'],
            ['24 inch', '16 of 1 inch', '16 of 1-1/8 inch'],
            ['All other sizes', 'The same', 'The same'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'pso',
    title: 'What FF and PSO mean on a BS 10 order',
    body: (
      <>
        <Ticks
          items={[
            <><strong>FF</strong> is flat face: the whole face is one level, with no raised ring.</>,
            <><strong>PSO</strong> is plate slip-on: a flat ring that slides over the pipe and is welded inside and outside.</>,
            <><strong>WN</strong> is weld neck, and <strong>BL</strong> is blind.</>,
          ]}
        />
        <P>
          So “24 inch BS 10 Table D FF PSO” is a 24 inch plate slip-on flange with a flat face and Table D holes: 826 mm outside, 756 mm bolt circle and 16 holes for 1 inch bolts.
        </P>
        <P>
          BS 10 covered the whole flange, not only the holes: the types, steels, thickness and bolts. Today it is mainly used for the <strong>holes</strong>, so that a new flange fits an old valve. Say in the order if the thickness has to follow BS 10 too.
        </P>
      </>
    ),
  },
  {
    id: 'pn16',
    title: 'Does BS 10 Table D or E fit PN 16?',
    body: (
      <>
        <P>
          <strong>Not in most sizes.</strong> The bolt circle (PCD) or the number of holes is different. Two sizes do line up: 5 inch in Tables D and E, and 10 inch in Table E. A 4 inch Table E flange is about 2 mm out.
        </P>
        <SizeTable
          label="Bolt circle and holes of BS 10 Table D, Table E and PN 16 flanges"
          head={['Size', 'Table D', 'Table E', 'PN 16']}
          rows={[
            [['2 in', 'DN 50'], ['114 mm', '4 holes'], ['114 mm', '4 holes'], ['125 mm', '4 holes']],
            [['3 in', 'DN 80'], ['146 mm', '4 holes'], ['146 mm', '4 holes'], ['160 mm', '8 holes']],
            [['4 in', 'DN 100'], ['178 mm', '4 holes'], ['178 mm', '8 holes'], ['180 mm', '8 holes']],
            [['5 in', 'DN 125'], ['210 mm', '8 holes'], ['210 mm', '8 holes'], ['210 mm', '8 holes']],
            [['6 in', 'DN 150'], ['235 mm', '8 holes'], ['235 mm', '8 holes'], ['240 mm', '8 holes']],
            [['8 in', 'DN 200'], ['292 mm', '8 holes'], ['292 mm', '8 holes'], ['295 mm', '12 holes']],
            [['10 in', 'DN 250'], ['356 mm', '8 holes'], ['356 mm', '12 holes'], ['355 mm', '12 holes']],
            [['12 in', 'DN 300'], ['406 mm', '12 holes'], ['406 mm', '12 holes'], ['410 mm', '12 holes']],
          ]}
        />
        <P>
          Even where the holes meet, the bolts and the thickness are different, so ask your engineer before you join the two.
        </P>
        <H3>Does BS 10 fit ASME Class 150 or 300?</H3>
        <P>Only in a few sizes. In these the bolt circle, the number of holes and the bolt size are the same:</P>
        <Tbl
          label="BS 10 flanges with the same bolt circle, holes and bolts as an ASME B16.5 flange"
          head={['BS 10', 'ASME B16.5', 'Bolts and circle']}
          rows={[
            ['1/2 inch, Table D, E or F', 'NPS 1/2, Class 300', '4 of 1/2 inch, 2-5/8 inch'],
            ['3/4 inch, Table H', 'NPS 3/4, Class 300', '4 of 5/8 inch, 3-1/4 inch'],
            ['1-1/4 inch, Table F or H', 'NPS 1-1/4, Class 300', '4 of 5/8 inch, 3-7/8 inch'],
            ['1-1/2 inch, Table D or E', 'NPS 1-1/2, Class 150', '4 of 1/2 inch, 3-7/8 inch'],
            ['4 inch, Table F or H', 'NPS 4, Class 150', '8 of 5/8 inch, 7-1/2 inch'],
            ['5 inch, Table F or H', 'NPS 5, Class 300', '8 of 3/4 inch, 9-1/4 inch'],
          ]}
          note="Worked out from the BS 10 charts above and ASME B16.5, up to 24 inch. The thickness and the pressure rating still differ."
        />
        <P>For other pairs, use the <A to="/tech-info/flange-compatibility-checker/">flange compatibility checker</A>.</P>
      </>
    ),
  },
  {
    id: 'bs4504',
    title: 'BS 4504 flanges and BS EN 1092-1',
    body: (
      <>
        <P>
          BS 4504 (or BS4504) brought metric flanges with PN ratings to Britain. It is withdrawn, and BS EN 1092 has replaced it part by part.
        </P>
        <Tbl
          label="Parts of BS 4504 and the BS EN 1092 parts that replaced them"
          head={['Old standard', 'For', 'Replaced by']}
          rows={[
            [nw('BS 4504-3.1'), 'Steel flanges', nw('BS EN 1092-1')],
            [nw('BS 4504-3.2'), 'Cast iron flanges', nw('BS EN 1092-2')],
            [<>{nw('BS 4504-3.3')}, before it {nw('BS 4504-2')}</>, 'Copper alloy flanges', nw('BS EN 1092-3')],
          ]}
        />
        <H3>Do BS 4504 PN 16 and EN 1092-1 PN 16 holes match?</H3>
        <P>
          Yes in every size we compared, from DN 15 to DN 600, except DN 65. There the 1969 edition of BS 4504 has 4 holes in PN 10 and PN 16, and EN 1092-1 has 8. Count the holes on that size. For the sizes themselves, use our <A to="/standards/din-2501/">PN 6 to PN 40 bolt pattern charts</A> or the <A to="/standards/en-1092-1/">EN 1092-1 chart with weights</A>.
        </P>
        <H3>What do codes like 16/21 and 111 mean?</H3>
        <Tbl
          label="BS 4504 codes and what they mean"
          head={['Code', 'Meaning', 'Today']}
          rows={[
            ['16/21', 'PN 16, copper alloy', 'BS EN 1092-3, PN 16'],
            ['16/11', 'PN 16, grey cast iron', 'BS EN 1092-2, PN 16'],
            ['40/1', 'PN 40, steel', 'BS EN 1092-1, PN 40'],
            ['101', 'Plate flange', 'Type 01'],
            ['105', 'Blank (blind) flange', 'Type 05'],
            ['111', 'Weld neck flange', 'Type 11'],
            ['112', 'Slip-on flange with a hub', 'Type 12'],
            ['113', 'Threaded flange with a hub', 'Type 13'],
          ]}
          note="In a pair such as 16/21, the first number is the pressure in bar and the second is the material. So 16/21 has PN 16 holes, which do not match BS 10 Table D in most sizes."
        />
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to order a flange for old British equipment',
    body: (
      <>
        <Steps
          items={[
            'Look for a table letter or PN on the rim of the old flange.',
            'Measure the outside diameter and the bolt circle, and count the holes.',
            'Measure a bolt. 5/8 inch is 15.9 mm and M16 is 16 mm, so check the thread too.',
            'Find the size in the charts. If D and E both fit the tape, the bolts decide.',
            'Send the measurements with the order. Old equipment does not always follow the table.',
          ]}
        />
        <OrderText product={QUOTE.product} text={ORDER} />
        <P>
          We make BS 10 and BS 4504 flanges to order in carbon and stainless steel, with an EN 10204 3.1 certificate. The quotation confirms the sizes against your measurements before we make them.
        </P>
      </>
    ),
  },
];

const faqs = [
  { q: 'What do the BS 10 tables mean?', a: 'Each table letter is a pressure class. Table D is for 100 psi, E for 200 psi, F for 300 psi and H for 500 psi up to 200 °C. In most sizes, a higher table has a thicker flange and stronger bolting.' },
  { q: 'What is the difference between BS 10 Table D and Table E?', a: 'They have the same outside diameter and bolt circle in every size. The bolts differ at 4 inch, 6 to 12 inch, 18 inch and 24 inch. At 4 inch, Table D has 4 holes and Table E has 8.' },
  { q: 'What does 24 inch BS 10 Table D FF PSO mean?', a: 'A 24 inch plate slip-on flange (PSO) with a flat face (FF) and Table D holes. It is 826 mm outside, with 16 holes for 1 inch bolts on a 756 mm circle.' },
  { q: 'Is BS 10 a drilling standard or a manufacturing standard?', a: 'It is a full flange standard, with types, materials, sizes and bolts. Today it is mostly quoted for the drilling, to match old equipment.' },
  { q: 'Is BS 10 still valid?', a: 'The 1962 edition is withdrawn. BSI published BS 10 again in 2009, with the tables kept for guidance. Lists differ on its present status, so check with BSI if your contract depends on it.' },
  { q: 'Is BS 4504 the same as BS EN 1092-1?', a: 'BS EN 1092-1 replaced BS 4504 for steel flanges and kept its PN sizes. The holes match, except at DN 65 in PN 10 and PN 16.' },
  { q: 'Which edition of BS 4504 should I use?', a: 'For a repair, the one on the drawing or on the old flange. For new work, order to BS EN 1092-1 and note the old BS 4504 reference.' },
  { q: 'Does a BS 10 Table D or E flange fit an ASME Class 150 flange?', a: 'Only at 1-1/2 inch, where both have four 1/2 inch bolts on a 3-7/8 inch circle. In every other size up to 24 inch the bolt circle is different.' },
  { q: 'Is BS 10 Table E the same as AS 2129 Table E?', a: 'The Australian standard took over the table letters and uses metric bolts. At 24 inch, for example, both have a 756 mm circle with 16 bolts. Compare your own size before you order.' },
  { q: 'Can BS 10 flanges be made in stainless steel?', a: 'Yes. Name the table for the holes and the grade for the steel, for example BS 10 Table E in 316L.' },
];

const related = [
  ['/standards/en-1092-1/', 'EN 1092-1 flanges', 'The standard that replaced BS 4504: types, sizes and weights.'],
  ['/standards/din-2501/', 'DIN 2501 flange sizes', 'PN 6, 10, 16, 25 and 40 bolt patterns.'],
  ['/standards/jis-b2220/', 'JIS B2220 flange sizes', 'Japanese 5K, 10K, 16K and 20K flanges.'],
  ['/industries/water-infrastructure/', 'Flanges for water projects', 'Mains, pumps, valves and hydrotest closures.'],
  ['/blogs/raised-face-vs-flat-face-flange/', 'Raised face vs flat face', 'Why flat faces go with cast iron valves.'],
  ['/tech-info/flange-compatibility-checker/', 'Flange compatibility checker', 'See if two flanges bolt together.'],
];

const sources = [
  ['https://s3-eu-west-1.amazonaws.com/yandc/Documents/Catalogue+Flange+Tables.pdf', 'Young & Cunningham, Flange tables', 'BS 10:1962 Tables A, D, E, F and H, and BS 4504:1969, reprinted with BSI’s permission.'],
  ['https://steammain.com/resources/steel-flange-tables/', 'Steam Main, Steel flange tables', 'Second check of Tables F and H.'],
  ['https://www.valvesonline.com.au/references/flange-tables/', 'Valves Online, Flange tables', 'AS 2129 Table E at DN 600.'],
  ['https://punchout.flowtech.co.uk/storage/app/media/TECHSHEETS/TS1500.pdf', 'Flowtech, BS 10 data sheet', 'Pressure of Tables D, E, F and H.'],
  ['https://knowledge.bsigroup.com/products/specification-for-flanges-and-bolting-for-pipes-valves-and-fittings-1', 'BSI, BS 10', 'The 2009 edition.'],
  ['https://www.intertekinform.com/en-us/standards/bs-4504-3-1-1989-304236_saig_bsi_bsi_704189/', 'Intertek, BS 4504-3.1:1989', 'Withdrawn, and replaced by BS EN 1092-1.'],
];

const Bs10Bs4504Standard = () => (
  <BuyerGuide
    crumbs={[]}
    crumb="BS 10 and BS 4504"
    h1="BS 10 Flange Tables D, E, F and H, and BS 4504"
    answer="BS 10 is the old British flange standard in inches. Its table letters are pressure classes: Table D is the lightest of the four below, then E, F and H. Tables D and E have the same bolt circle in every size, but not always the same bolts. BS 4504 is the later metric standard with PN ratings, and BS EN 1092-1 has replaced it. Press Quote next to a size to ask for it."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-29', '29 December 2026']}
    closing={{ title: 'Need a flange for old British equipment?', text: 'Send the table or PN, the size, type, face, steel and quantity. If you are not sure of the table, send the outside diameter, bolt circle and number of holes.' }}
  />
);

export default Bs10Bs4504Standard;
