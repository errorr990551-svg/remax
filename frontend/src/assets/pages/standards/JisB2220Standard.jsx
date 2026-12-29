import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import SizeTable from '../../components/standards/SizeTable.jsx';
import { JIS_K, INCH } from '../../data/standardSizes.js';

// Sizes: data/standardSizes.js. Pressure, faces and finish: JIS B 2220:2012, through the Japanese pages listed as sources.

const QUOTE = {
  product: 'JIS B2220 flanges',
  message: 'JIS B2220 flanges\nClass (5K, 10K, 16K, 20K): \nSize: __A\nType (SOP, SOH, WN, SW, LJ, TR, BL): \nFace (FF or RF): \nSteel: \nQuantity: \nDelivery place: ',
  label: 'Get a quote for JIS flanges',
};

const ORDER = `1. JIS B2220 SOP FF 10K 100A SS400, 40 pcs

2. JIS B2220 WN RF 20K 50A SUS316L, 12 pcs
   Pipe 60.5 mm outside diameter, wall 3.9 mm

3. JIS B2220 BL RF 10K 200A SUS304, 6 pcs

Certificate: EN 10204 3.1
Delivery place:`;

const size = (a) => [`${a}A`, `${INCH[a]} in`];
const ask = (k) => ([[a]]) => ({
  name: `${a}, JIS B2220 ${k}`,
  product: `JIS B2220 flange ${k} ${a}`,
  message: `Flange JIS B2220, ${k}, ${a}\nType (SOP plate, SOH hub, WN, SW, LJ, TR, BL): \nFace (FF or RF): \nSteel: \nQuantity: \nDelivery place: `,
});
const HEAD = ['Size', 'Outside dia., mm', 'Bolt circle, mm', 'Holes, mm', 'Bolts'];
const chart = (k, note) => (
  <SizeTable
    label={`JIS B2220 ${k} flange dimensions: outside diameter, bolt circle, holes, bolts and thickness`}
    head={[...HEAD, 'Thick, mm']}
    rows={JIS_K[k].map(([a, D, C, n, h, b, t]) => [size(a), D, C, `${n} × ${h}`, b, t])}
    ask={ask(k)}
    note={note}
    swipe="the thickness"
  />
);
const t16 = Object.fromEntries(JIS_K['16K'].map((r) => [r[0], r[6]]));

const sections = [
  {
    id: 'read',
    title: 'How to read a JIS flange size',
    body: (
      <>
        <P>
          JIS flanges are the usual flange on ships built in Japan and Korea, and on machines from Japan. A full call-out looks like this: <strong>JIS B2220 SOH RF 20K 50A SUS316L</strong>.
        </P>
        <Ticks
          items={[
            <><strong>SOH</strong> is the flange type, here a slip-on with a hub.</>,
            <><strong>RF</strong> is the face: raised face. FF is a flat face.</>,
            <><strong>20K</strong> is the pressure class.</>,
            <><strong>50A</strong> is the size, the same as DN 50. The inch size is written with a B, so 50A is 2B.</>,
            <><strong>SUS316L</strong> is the steel.</>,
          ]}
        />
        <Tbl
          label="JIS B2220 flange type codes"
          head={['Code', 'Flange type', 'ASME name']}
          rows={[
            ['SOP', 'Slip-on plate, flat with no hub', 'None in B16.5'],
            ['SOH', 'Slip-on with a hub', 'Slip-on'],
            ['WN', 'Welding neck', 'Weld neck'],
            ['SW', 'Socket welding', 'Socket weld'],
            ['LJ', 'Lap joint', 'Lap joint'],
            ['TR', 'Threaded', 'Threaded'],
            ['BL', 'Blind', 'Blind'],
            ['IT', 'Integral, part of a valve or a pump', 'Integral'],
          ]}
        />
      </>
    ),
  },
  {
    id: '5k',
    title: 'JIS B2220 5K flange dimensions',
    body: (
      <>
        <P>5K is for low pressure: cooling water, drains and vents. The slip-on, socket weld, threaded and blind types have a flat face only.</P>
        {chart('5K')}
      </>
    ),
  },
  {
    id: '10k',
    title: 'JIS B2220 10K flange dimensions',
    body: chart('10K', 'For the standard 10K flange. A light 10K flange is thinner and only for 7 bar and 120 °C, so write “standard” or “light” if your drawing uses both.'),
  },
  {
    id: '16k-20k',
    title: 'JIS B2220 16K and 20K flange dimensions',
    body: (
      <>
        <P>16K and 20K have the same outside diameter, bolt circle, holes and bolts in every size. Only the thickness is different, so one chart does for both.</P>
        <SizeTable
          label="JIS B2220 16K and 20K flange dimensions: outside diameter, bolt circle, holes, bolts and both thicknesses"
          head={[...HEAD, '16K thick, mm', '20K thick, mm']}
          rows={JIS_K['20K'].map(([a, D, C, n, h, b, t]) => [size(a), D, C, `${n} × ${h}`, b, t16[a], t])}
          ask={ask('16K / 20K')}
          swipe="the thickness"
        />
      </>
    ),
  },
  {
    id: 'trap',
    title: 'The trap at 50A and 65A: 4 holes or 8',
    body: (
      <>
        <Fig
          src="/images/guides/jis-10k-vs-16k-20k-50a-flange-holes.webp"
          alt="Two JIS 50A flanges with the same 155 mm outside diameter and 120 mm bolt circle. The 10K flange has 4 holes and the 16K or 20K flange has 8, and none of them line up."
          caption="Same diameter, same circle, same M16 bolts. In the usual position none of the 4 holes line up with the 8."
        />
        <P>
          At 50A and 65A, a 10K flange and a 16K or 20K flange look the same from a distance. The 10K has 4 holes and the other two have 8. Count the holes on the valve or pump before you order.
        </P>
        <P>Up to 40A, the holes are the same in 10K, 16K and 20K. From 80A the outside diameters differ, so you see the difference at once.</P>
      </>
    ),
  },
  {
    id: 'pressure',
    title: 'What pressure do 5K, 10K, 16K and 20K allow?',
    body: (
      <>
        <P>
          The K comes from an old unit, kgf/cm², which is close to 1 bar. Today it is the name of a class and not the limit. The standard allows more than the number at low temperature, and less as the line gets hotter.
        </P>
        <SizeTable
          label="Highest working pressure of JIS B2220 flanges in bar by class and temperature"
          head={['Class', 'Up to 120 °C', '220 °C', '300 °C']}
          rows={[
            ['5K', '7 bar', '6 bar', '5 bar'],
            ['10K', '14 bar', '12 bar', '10 bar'],
            ['16K', '27 bar', '25 bar', '23 bar'],
            ['20K', '34 bar', '31 bar', '29 bar'],
          ]}
          note="From JIS B 2220:2012 for the common steels, in the highest of its three divisions. Some types and large sizes are allowed less, so check the standard for a design."
        />
        <P>
          <strong>SS400 is not in the 16K and 20K table.</strong> It is listed for 5K and 10K. For 16K and 20K, order a steel such as S25C or a stainless steel. Galvanised flanges should not go above 300 °C.
        </P>
      </>
    ),
  },
  {
    id: 'fit',
    title: 'Does a JIS 10K flange fit Class 150 or PN 16?',
    body: (
      <>
        <P>
          <strong>In most sizes, no.</strong> The bolt circle (PCD) or the number of holes is different. The drawing shows it for 4 inch pipe, and the table for five common sizes.
        </P>
        <Fig
          src="/images/guides/jis-10k-100a-vs-pn16-dn100-vs-class-150-4-inch-flange.webp"
          alt="Three flanges for the same 4 inch pipe drawn to one scale: JIS 10K 100A with a 175 mm bolt circle, PN 16 DN 100 with 180 mm and Class 150 NPS 4 with 190.5 mm. All have 8 holes."
          caption="Three flanges for the same pipe. All have 8 holes, but no two bolt circles match."
        />
        <SizeTable
          label="Bolt circle and number of holes of JIS 10K, PN 16 and ASME Class 150 flanges"
          head={['Size', 'JIS 10K', 'PN 16', 'Class 150']}
          rows={[
            [['50A', '2 in'], ['120 mm', '4 holes'], ['125 mm', '4 holes'], ['120.7 mm', '4 holes']],
            [['80A', '3 in'], ['150 mm', '8 holes'], ['160 mm', '8 holes'], ['152.4 mm', '4 holes']],
            [['100A', '4 in'], ['175 mm', '8 holes'], ['180 mm', '8 holes'], ['190.5 mm', '8 holes']],
            [['150A', '6 in'], ['240 mm', '8 holes'], ['240 mm', '8 holes'], ['241.3 mm', '8 holes']],
            [['200A', '8 in'], ['290 mm', '12 holes'], ['295 mm', '12 holes'], ['298.5 mm', '8 holes']],
          ]}
        />
        <P>
          In a few sizes they come close: 10K and PN 16 share a bolt circle at 20A, 32A, 125A, 150A and 250A, and 10K is within about 1 mm of Class 150 at 50A, 65A and 150A. If the bolts go through, that still does not make it a rated joint. The holes, faces and thickness are different, and so is the pressure each side allows. The safe way is to change both flanges to one standard.
        </P>
        <P>For any other pair, use the <A to="/tech-info/flange-compatibility-checker/">flange compatibility checker</A>.</P>
      </>
    ),
  },
  {
    id: 'bolts',
    title: 'Bolts, faces and finish',
    body: (
      <>
        <H3>JIS flanges take metric bolts</H3>
        <P>
          They run from M10 on the smallest 5K flanges to M36 on a 600A flange in 16K and 20K. An inch bolt of about the same size does not replace them. Bolts of M30 and larger for JIS flanges often have a fine thread (M30 × 3), so check the pitch before you buy nuts.
        </P>
        <H3>Face types</H3>
        <Ticks
          items={[
            'FF, flat face: the only face for most 5K types, and common on 10K.',
            'RF, raised face: on 10K and higher.',
            'MF, male and female, and TG, tongue and groove: from 10K up. Both halves of the pair have to be ordered together.',
            'LJ, lap joint: the ring itself has no gasket face.',
          ]}
        />
        <H3>Face finish</H3>
        <P>
          Flat and raised faces are turned to Ra 3.2 to 6.3 µm, which leaves the fine lines buyers call serrated. Male, female, tongue and groove faces are Ra 3.2 µm or smoother. If your gasket needs another finish, write it on the order.
        </P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to order JIS B2220 flanges',
    body: (
      <>
        <Steps
          items={[
            'Read the marking on the old flange. It shows the class, the size and the steel.',
            'If it is worn, measure the outside diameter and the bolt circle, count the holes, and find the row in the charts.',
            'Write the type code, face, class, size and steel in the order of the example.',
            'For WN and SW flanges, add the outside diameter and the wall of the pipe. JIS pipe is not always the same as ASME pipe: 50A pipe is 60.5 mm outside.',
          ]}
        />
        <OrderText product={QUOTE.product} text={ORDER} />
        <P>
          We quote JIS flanges in carbon steel such as SS400 and in stainless such as SUS304 and SUS316L, with an EN 10204 3.1 certificate. Inspection by SGS, BV, TUV or DNV is available on request. For ship work, see <A to="/industries/marine/">flanges for marine piping</A>.
        </P>
      </>
    ),
  },
];

const faqs = [
  { q: 'What does 10K mean on a JIS flange?', a: 'It is the pressure class. The number comes from 10 kgf/cm², about 10 bar. JIS B2220 allows a 10K flange 14 bar up to 120 °C and 10 bar at 300 °C.' },
  { q: 'What does 5K mean on a JIS flange?', a: 'It is the lowest common class. JIS B2220 allows a 5K flange 7 bar up to 120 °C and 5 bar at 300 °C.' },
  { q: 'What is the difference between JIS 16K and JIS 20K flanges?', a: 'They have the same outside diameter, bolt circle, holes and bolts. The 20K flange is thicker, for example 24 mm against 22 mm at 100A, and may carry more pressure. The two bolt together, and the joint is then rated as 16K.' },
  { q: 'Do JIS B2220 16K flanges take metric or ASME bolts?', a: 'Metric. A 16K flange takes M12 bolts at 20A, M16 at 50A, M20 at 100A and M24 at 300A.' },
  { q: 'Which standard defines the JIS 10K rating?', a: 'JIS B 2220 for steel flanges and JIS B 2239 for cast iron flanges. Both give the pressure allowed at each temperature.' },
  { q: 'Is JIS B2220 a specification or a standard?', a: 'It is a national standard. It sets the sizes, tolerances, steels, pressure tables and marking. A specification is the project’s own document, and it can ask for more than the standard.' },
  { q: 'Is a JIS 5K flange serrated?', a: 'The gasket face is turned to Ra 3.2 to 6.3 µm, which leaves fine lines. Most 5K flanges have a flat face. If you need a certain finish, write the Ra value on the order.' },
  { q: 'What is the difference between SOP and SOH?', a: 'Both slide over the pipe and are fillet welded. SOP is a flat plate. SOH has a hub, which makes it stiffer.' },
  { q: 'Can a JIS 10K flange replace an ASME Class 150 flange?', a: 'Not in most sizes. At 100A the bolt circle is 175 mm, and at 4 inch Class 150 it is 190.5 mm. At 50A, 65A and 150A the holes come within about 1 mm, but the thickness and rating still differ.', more: ['/tech-info/flange-compatibility-checker/', 'Check a pair of flanges'] },
];

const related = [
  ['/industries/marine/', 'Flanges for marine piping', 'Ship systems, grades and metric drilling.'],
  ['/standards/en-1092-1/', 'EN 1092-1 flanges', 'European PN flanges: types, sizes and weights.'],
  ['/standards/din-2501/', 'DIN 2501 flange sizes', 'Bolt patterns for PN 6 to PN 40.'],
  ['/standards/asme-b16-5/', 'ASME B16.5 flanges', 'Inch flanges in Class 150 to 2500.'],
  ['/standards/bs-10-bs-4504/', 'BS 10 and BS 4504 flange sizes', 'British Table D, E, F and H.'],
  ['/tech-info/flange-compatibility-checker/', 'Flange compatibility checker', 'See if two flanges bolt together.'],
];

const sources = [
  ['https://kikakurui.com/b2/B2220-2012-01.html', 'JIS B 2220:2012 (Japanese)', 'Types, faces, pressure tables and order examples.'],
  ['https://jp.meviy.misumi-ec.com/info/ja/howto/56657/', 'Misumi meviy, JIS flange guide (Japanese)', 'Pressure at temperature.'],
  ['https://www.ryutai.co.jp/shiryou/flange/jis/jis-flange-B2220-2012-01.htm', 'Ryutai, JIS B 2220 notes (Japanese)', 'Finish of the gasket faces.'],
  ['https://www.wermac.org/societies/jis_flanges.html', 'Wermac, JIS flanges', 'Sizes for 5K, 10K, 16K and 20K.'],
  ['https://petromatco.com/flanges/standards/jis-5k-flange-dimensions/', 'Petromatco, JIS flange dimensions', 'Second check of the sizes.'],
  ['https://www.pm-industries.com/jis-b2220-flanges.html', 'PM Industries, JIS B2220 flanges', 'Third check of 10K, 16K and 20K.'],
  ['https://www.daiko-jp.com/media/useful/a324', 'Daiko, Flange bolt sizes (Japanese)', 'Bolts by size and class.'],
];

const JisB2220Standard = () => (
  <BuyerGuide
    crumbs={[]}
    crumb="JIS B2220"
    h1="JIS B2220 Flange Dimensions: 5K, 10K, 16K and 20K"
    answer="JIS B2220 is the Japanese standard for steel pipe flanges. Sizes are written in A, so 100A is DN 100 or 4 inch, and pressure classes in K. 16K and 20K flanges share the same bolt holes. 5K and 10K flanges have their own. The charts below give the outside diameter, bolt circle, holes, bolts and thickness up to 600A. Press Quote next to a size to ask for it."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-29', '29 December 2026']}
    closing={{ title: 'Need JIS flanges?', text: 'Send the class, size, type code, face, steel and quantity. A photo of the marking on the old flange also helps.' }}
  />
);

export default JisB2220Standard;
