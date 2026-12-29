import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import SizeTable from '../../components/standards/SizeTable.jsx';
import { PN, INCH } from '../../data/standardSizes.js';

// Bolt patterns: data/standardSizes.js. DIN numbers and their EN successors: Zickwolff's successor tables.

const QUOTE = {
  product: 'DIN 2501 / EN 1092-1 flanges',
  message: 'DIN 2501 / EN 1092-1 flanges\nSize and PN: DN __ PN __\nType (weld neck, plate, blind, threaded): \nOld DIN number, if you have it: \nFacing: \nSteel: \nPipe outside diameter and wall: \nQuantity: \nDelivery place: ',
  label: 'Get a quote for DIN flanges',
};

const ORDER = `Flanges with DIN 2501 bolt pattern, made to EN 1092-1

1. Weld neck, Type 11 / B1 / DN 100 / PN 16 / P250GH
   Old number: DIN 2633. Pipe: 114.3 × 3.6 mm. Quantity: 20 pcs

2. Plate, Type 01 / DN 65 / PN 10 / 1.4404, with 4 holes
   Old number: DIN 2576. Pipe: 76.1 mm outside. Quantity: 10 pcs

3. Blind, Type 05 / DN 200 / PN 16 / P250GH
   Old number: DIN 2527. Quantity: 4 pcs

Certificate: EN 10204 3.1
Delivery place:`;

// The old DIN has 4 holes at DN 65 in PN 10 and PN 16, where EN 1092-1 has 8
const chart = (pn, note) => (
  <SizeTable
    label={`DIN 2501 PN ${pn} flange dimensions: outside diameter, bolt circle, holes and bolts for DN 10 to DN 600`}
    head={['DN (NB)', 'Outside dia., mm', 'Bolt circle, mm', 'Holes, mm', 'Bolts']}
    rows={PN[pn].map(([dn, D, K, n, L, b]) => {
      const holes = dn === '65' && (pn === '10' || pn === '16') ? 4 : n;
      return [[dn, `${INCH[dn]} in`], D, K, `${holes} × ${L}`, b];
    })}
    ask={([[dn]]) => ({
      name: `DN ${dn}, DIN 2501 PN ${pn}`,
      product: `DIN 2501 flange DN ${dn} PN ${pn}`,
      message: `Flange DN ${dn} PN ${pn}, DIN 2501 / EN 1092-1${dn === '65' && (pn === '10' || pn === '16') ? '\nHoles (4 as in old DIN, or 8 as in EN): ' : ''}\nType (weld neck, plate, blind, threaded): \nFacing: \nSteel: \nPipe outside diameter: \nQuantity: \nDelivery place: `,
    })}
    note={note}
  />
);

const sections = [
  {
    id: 'read',
    title: 'How to read the DIN 2501 charts',
    body: (
      <>
        <Fig
          src="/images/guides/din-2501-flange-bolt-circle-dn100-pn16.webp"
          alt="Front view of a DN 100 PN 16 flange with DIN 2501 sizes: 220 mm outside diameter, 180 mm bolt circle and 8 holes of 18 mm for M16 bolts."
          caption="The four sizes that decide whether two flanges bolt together, shown on a DN 100 PN 16 flange."
        />
        <P>
          DIN 2501 gives the sizes that two flanges must share to bolt together: the <strong>outside diameter</strong> (OD), the <strong>bolt circle</strong> through the middle of the holes (also called PCD), the <strong>number and size of the holes</strong>, and the <strong>bolt</strong>. It does not say if the flange is a weld neck, a plate or a blind. Those had their own DIN numbers.
        </P>
        <P>
          You meet the number on old drawings, and on the data sheets of valves, pumps and expansion bellows: “flanged to DIN 2501 PN 16”. It tells you which companion flange the pipe needs.
        </P>
        <P>
          DN is the nominal size in millimetres, the same number as NB. A DN 100 flange is 100 NB, or 4 inch. The sizes below are the EN 1092-1 ones, which kept the DIN pattern. Only DN 65 in PN 10 and PN 16 changed, and there the charts show the old DIN with 4 holes.
        </P>
      </>
    ),
  },
  {
    id: 'pn6',
    title: 'DIN 2501 PN 6 flange dimensions',
    body: (
      <>
        <P>PN 6 has its own pattern. In every size the bolt circle is smaller than on a PN 10 flange, so the two never bolt together.</P>
        {chart('6')}
      </>
    ),
  },
  {
    id: 'pn10',
    title: 'DIN 2501 PN 10 flange dimensions',
    body: (
      <>
        <P>Up to DN 150, PN 10 has the same holes as PN 16. From DN 200 it does not: a DN 200 PN 10 flange has 8 holes and a PN 16 flange has 12 on the same circle.</P>
        {chart('10', 'DN 65 shows the old DIN with 4 holes. A new EN 1092-1 flange has 8, unless you order 4.')}
      </>
    ),
  },
  {
    id: 'pn16',
    title: 'DIN 2501 PN 16 flange dimensions',
    body: (
      <>
        {chart('16', 'DN 65 shows the old DIN with 4 holes. A new EN 1092-1 flange has 8, unless you order 4.')}
        <P>For flange thickness and weight in PN 16, see the <A to="/standards/en-1092-1/">EN 1092-1 size and weight chart</A>.</P>
      </>
    ),
  },
  {
    id: 'pn25',
    title: 'DIN 2501 PN 25 flange dimensions',
    body: (
      <>
        <P>PN 25 shares its holes with PN 40 up to DN 150. From DN 200 the two part ways.</P>
        {chart('25')}
      </>
    ),
  },
  {
    id: 'pn40',
    title: 'DIN 2501 PN 40 flange dimensions',
    body: (
      <>
        {chart('40')}
        <P>Do you need a size above DN 600, or a higher PN? Send the size and the rating, and the quote will confirm the bolt pattern.</P>
      </>
    ),
  },
  {
    id: 'fit',
    title: 'Which PN ratings bolt together?',
    body: (
      <>
        <Tbl
          label="PN ratings that share a bolt pattern, by flange size"
          head={['Size', 'These share one bolt pattern', 'Watch out for']}
          rows={[
            ['DN 10 to DN 50, and DN 80', 'PN 10, PN 16, PN 25 and PN 40', 'PN 6 is smaller'],
            ['DN 65', 'PN 10 with PN 16, and PN 25 with PN 40', 'Old DIN: 4 holes in PN 10 and 16, but 8 in PN 25 and 40'],
            ['DN 100, 125 and 150', 'PN 10 with PN 16, and PN 25 with PN 40', 'PN 16 does not fit PN 25'],
            ['DN 200 and larger', 'None', 'Every rating has its own holes. At DN 600, PN 16 and PN 25 share the circle, but not the hole size'],
          ]}
          note="Worked out from the charts above."
        />
        <P>
          If the holes match, the joint is still only good for the <strong>lower PN</strong> of the two. The flanges also differ in thickness, so check the bolt length.
        </P>
      </>
    ),
  },
  {
    id: 'en',
    title: 'DIN 2501 vs EN 1092-1, DIN 2576 and DIN 2633',
    body: (
      <>
        <P>
          DIN 2501, also written DIN 2501-1, is withdrawn. For steel flanges, DIN names EN 1092-1 as its replacement, and EN 1092-2 for cast iron. You can still ask for the old number on the order and the marking. The flange itself is made to the EN type that matches.
        </P>
        <Tbl
          label="What each DIN flange number means and the EN 1092-1 type to order"
          head={['Old DIN number', 'What it is', 'Order today as']}
          rows={[
            ['DIN 2501', 'The bolt pattern for all types', 'The PN size in EN 1092-1'],
            ['DIN 2573, DIN 2576', 'Plate flange for welding, PN 6 and PN 10', 'Type 01'],
            ['DIN 2527', 'Blind flange', 'Type 05'],
            ['DIN 2631, 2632, 2633', 'Weld neck, PN 6, PN 10 and PN 16', 'Type 11'],
            ['DIN 2634, DIN 2635', 'Weld neck, PN 25 and PN 40', 'Type 11'],
            ['DIN 2566', 'Threaded flange with a hub', 'Type 13'],
          ]}
        />
        <P>
          The one trap is DN 65 in PN 10 and PN 16. In the usual position, none of the 4 old holes line up with the 8 new ones. Our <A to="/blogs/din-2633-vs-en-1092-1/">guide to DIN 2633 and EN 1092-1</A> shows it in a drawing.
        </P>
      </>
    ),
  },
  {
    id: 'face',
    title: 'What form C, form D, male and female mean',
    body: (
      <>
        <P>Old drawings give the sealing face as a letter. The letters changed in EN 1092-1, so write the standard next to the letter.</P>
        <Tbl
          label="Old DIN sealing face forms and the EN 1092-1 facing type"
          head={['Old DIN form', 'What it is', 'EN 1092-1']}
          rows={[
            ['A and B', 'Flat face (FF)', 'Type A'],
            ['C and D', 'Raised face (RF), normal finish', 'Type B1'],
            ['E', 'Raised face, smoother finish', 'Type B2'],
            ['F (DIN 2512)', 'Tongue', 'Type C'],
            ['N (DIN 2512)', 'Groove', 'Type D'],
            ['V 13 (DIN 2513)', 'Male, also called spigot', 'Type E'],
            ['R 13 (DIN 2513)', 'Female, also called recess', 'Type F'],
          ]}
        />
        <P>
          Example: “DN 40 PN 25/40 form D” is a 40 NB flange with a raised face. It says PN 25/40 because both ratings have the same holes at that size. Order it today as EN 1092-1, DN 40, PN 40, type B1.
        </P>
        <P>A tongue needs a groove on the other flange, and a male face needs a female one. Check the face of the flange that stays in the line before you order its partner.</P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to replace an old DIN flange',
    body: (
      <>
        <Steps
          items={[
            'Read the marking on the rim: DN, PN, steel and any DIN number.',
            'Count the holes. Then measure from the edge of one hole to the same edge of the hole opposite. That is the bolt circle.',
            'Measure the outside diameter of the flange and the size of one hole.',
            'Find the row in the charts above that has all four.',
            'Measure the outside diameter of the pipe. The bore of the new flange has to fit it, and old plants can have pipe from another series.',
          ]}
        />
        <OrderText product={QUOTE.product} text={ORDER} />
        <H3>Steel and certificates</H3>
        <Ticks
          items={[
            'Carbon steel P250GH. Its old German name is C22.8, and both are number 1.0460.',
            'Stainless 1.4301 (304) and 1.4404 (316L), and duplex 1.4462.',
            'Each lot comes with an EN 10204 3.1 certificate. A 3.2 certificate, signed by your inspector as well, is available if you ask for it with the enquiry.',
            'We can mark the flange with the old DIN number, so that your stores can match it.',
          ]}
        />
      </>
    ),
  },
];

const faqs = [
  { q: 'What does DIN 2501 mean?', a: 'DIN is the German standards body, and 2501 is the number of its standard for flange connecting sizes. It sets the outside diameter, bolt circle, holes and bolts for each DN and PN.' },
  { q: 'Is DIN 2501 withdrawn or superseded?', a: 'Both. EN 1092-1 has replaced it for steel flanges and EN 1092-2 for cast iron flanges. The number is still used on older drawings and spare parts lists, and flanges can still be made and marked to match.' },
  { q: 'Are DIN 2501 and EN 1092-1 flanges interchangeable?', a: 'Yes, in the same DN and PN, except at DN 65 in PN 10 and PN 16. There DIN has 4 holes and EN 1092-1 has 8. In all other sizes up to DN 600 the bolt pattern did not change. EN 1092-1 also covers what DIN kept in other standards: the flange types, thickness, faces and steels.' },
  { q: 'What is the difference between DIN 2501, DIN 2576 and DIN 2633?', a: 'DIN 2501 is only the bolt pattern. DIN 2576 is a plate flange in PN 10 and DIN 2633 is a weld neck flange in PN 16. Both used the DIN 2501 pattern.' },
  { q: 'What is the outside diameter of a 250 NB PN 10 flange?', a: '395 mm, with 12 holes of 22 mm on a 350 mm bolt circle for M20 bolts. In PN 16 it is 405 mm, with 12 holes of 26 mm on a 355 mm circle for M24 bolts.' },
  { q: 'Are DN 10 and DN 25 flanges the same in PN 10, PN 16, PN 25 and PN 40?', a: 'The bolt pattern is the same: 90 mm outside and a 60 mm circle at DN 10, and 115 mm outside and an 85 mm circle at DN 25, with 4 holes of 14 mm. The joint is rated to the lower PN.' },
  { q: 'Does an AS 4087 PN 16 flange fit a DIN 2501 PN 16 flange?', a: 'No. At DN 50 the Australian flange is 150 mm across with a 114 mm bolt circle. The DIN flange is 165 mm across with a 125 mm circle.' },
  { q: 'Will a DIN 2501 flange bolt to an ASME Class 150 flange?', a: 'No. At 4 inch, Class 150 has a 190.5 mm bolt circle and DIN 2501 PN 16 has 180 mm. Both have 8 holes, so they look alike until you try to bolt them.', more: ['/tech-info/flange-compatibility-checker/', 'Check two flanges in the compatibility checker'] },
  { q: 'What certificates come with a DIN 2501 flange?', a: 'An EN 10204 3.1 certificate with the heat number, chemistry and strength of the steel. The same heat number is stamped on the flange, so each piece can be traced to its certificate. If you need a 3.2 certificate, inspection by SGS, BV, TUV or DNV, or a PMI report, say so in the enquiry.' },
];

const related = [
  ['/standards/en-1092-1/', 'EN 1092-1 flanges', 'Types, thickness, weights, steels and the pressure when hot.'],
  ['/blogs/din-2633-vs-en-1092-1/', 'DIN 2633 vs EN 1092-1', 'Replace an old weld neck flange, with the DN 65 trap drawn out.'],
  ['/standards/jis-b2220/', 'JIS B2220 flange sizes', 'Japanese 5K, 10K, 16K and 20K flanges.'],
  ['/standards/bs-10-bs-4504/', 'BS 10 and BS 4504 flange sizes', 'British Table D, E, F and H, and the old metric PN flanges.'],
  ['/tech-info/flange-compatibility-checker/', 'Flange compatibility checker', 'See if two flanges from different standards bolt together.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'What to send for a large mixed order.'],
];

const sources = [
  ['https://www.dinmedia.de/en/standard/din-2501-1/697222', 'DIN Media, DIN 2501-1:1972', 'Withdrawn, and replaced by DIN EN 1092-1 and DIN EN 1092-2.'],
  ['https://leusch.samsongroup.com/document/t00020en.pdf', 'SAMSON, Flange dimensions (T 0002)', 'DIN 2501 and EN 1092-1 bolt patterns, and the DN 65 note.'],
  ['https://s3-eu-west-1.amazonaws.com/yandc/Documents/Catalogue+Flange+Tables.pdf', 'Young & Cunningham, Flange tables', 'PN 6 to PN 40 sizes, checked row by row.'],
  ['https://www.zickwolff.de/wissen/en/tools/standard-successor/', 'Zickwolff, Standard successor finder', 'Which EN 1092-1 type replaces each DIN number.'],
  ['https://bdih-download.endress.com/files/DLA/4D6FAD4D67F961F6E10000000A35E042/TI00432FEN_1310.pdf', 'Endress+Hauser, Flanges technical information', 'Old and new names of the sealing faces.'],
  ['https://www.valvesonline.com.au/references/flange-tables/', 'Valves Online, Flange tables', 'AS 4087 PN 16 sizes.'],
];

const Din2501Standard = () => (
  <BuyerGuide
    crumbs={[]}
    crumb="DIN 2501"
    h1="DIN 2501 Flange Dimensions: PN 6, PN 10, PN 16, PN 25 and PN 40"
    answer="DIN 2501 is the old German standard for the bolt pattern of flanges: the outside diameter, bolt circle, holes and bolts for each size and pressure. EN 1092-1 has replaced it and kept the pattern, except at DN 65 in PN 10 and PN 16, where the old DIN has 4 holes and EN has 8. The charts below cover DN 10 to DN 600. Press Quote next to a size to ask for it."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-29', '29 December 2026']}
    closing={{ title: 'Need flanges with DIN 2501 holes?', text: 'Send the size, PN, type, facing, steel and quantity, or a photo of the marking on the old flange. A list with many sizes is welcome.' }}
  />
);

export default Din2501Standard;
