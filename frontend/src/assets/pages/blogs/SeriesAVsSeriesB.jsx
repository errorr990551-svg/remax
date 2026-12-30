import React from 'react';
import BuyerGuide, { A, P, Tbl, Ticks, Steps, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { frac } from '../../components/common/FlangeToolShell.jsx';
import { B47 } from '../../data/flangeTools.js';

// Every dimension below is read from the two B16.47 tables in data/flangeTools.js, which were
// checked against Texas Flange, API International and Coastal Flange (competitors: not linked on the page).

const SIZES = Object.keys(B47.A['150']);
const bolts = (r) => `${r.n} × ${frac(r.b)}`;
const rows = (cls) => SIZES.map((n) => {
  const a = B47.A[cls][n], b = B47.B[cls][n];
  return [n, a.O.toFixed(2), a.W.toFixed(2), bolts(a), b.O.toFixed(2), b.W.toFixed(2), bolts(b)];
});
const HEAD = ['NPS', 'Series A outside diameter', 'Series A bolt circle', 'Series A bolts', 'Series B outside diameter', 'Series B bolt circle', 'Series B bolts'];

const QUOTE = {
  product: 'ASME B16.47 large diameter flanges',
  message: 'ASME B16.47 Series A / B: __, type (weld neck / blind): __, NPS __, Class __, facing: __, pipe wall or bore: __, material: __, quantity: __ pcs. It bolts to: __. Delivery place: __.',
  label: 'Get a quote for NPS 26 to 60 flanges',
};

const ORDER = `Weld neck flange, NPS 36, Class 150, RF, ASME B16.47 Series A, ASTM A105
Bore to suit pipe wall: 0.500 in
Quantity: 4 pcs

Blind flange, NPS 36, Class 150, RF, ASME B16.47 Series A, ASTM A105
Quantity: 2 pcs

Bolts to: valve end flange, Series A (confirmed by valve maker)
Certificate: EN 10204 3.1
Delivery place:`;

const sections = [
  {
    id: 'compare',
    title: 'Series A and Series B side by side',
    body: (
      <>
        <Fig
          src="/images/guides/asme-b16-47-series-a-vs-series-b.webp"
          alt="NPS 36 Class 150 flanges drawn to the same scale: Series A is 46 inches across with 32 large bolts, Series B is 41.62 inches across with 44 small bolts"
          caption="Both flanges are NPS 36, Class 150, drawn to the same scale. Neither the bolt circle nor the number of bolts matches."
        />
        <Tbl
          label="ASME B16.47 Series A and Series B compared"
          head={['', 'Series A', 'Series B']}
          rows={[
            ['Where it comes from', 'MSS SP-44, a pipeline flange standard', 'API 605, now withdrawn'],
            ['Sizes', 'NPS 26 to 60', 'NPS 26 to 60'],
            ['Classes', '150, 300, 400, 600, 900', '75, 150, 300, 400, 600, 900'],
            ['Flange types', 'Weld neck and blind', 'Weld neck and blind'],
            ['NPS 36 Class 150: outside diameter', '46.00 in', '41.62 in'],
            ['NPS 36 Class 150: bolt circle', '42.75 in', '39.75 in'],
            ['NPS 36 Class 150: bolts', '32 × 1-1/2 in', '44 × 7/8 in'],
            ['NPS 36 Class 150: weld neck thickness', '3.50 in', '2.00 in'],
          ]}
        />
        <P>The two patterns were separate standards before ASME put them in one book. That is why the same size and class can mean two different flanges, and why an order that says only &ldquo;B16.47&rdquo; is not complete.</P>
      </>
    ),
  },
  {
    id: 'interchangeable',
    title: 'Are Series A and Series B interchangeable?',
    body: (
      <>
        <Ticks
          items={[
            <><strong>Class 150 and 300: no.</strong> The bolt circle is different in every size from NPS 26 to 60, so the holes never line up.</>,
            <><strong>Class 400, 600 and 900, NPS 26 to 36: no.</strong> The dimensions differ here too.</>,
            <><strong>Class 400, 600 and 900, NPS 38 and larger: yes.</strong> For these sizes the Series B table repeats the Series A dimensions.</>,
          ]}
        />
        <P>Even where the dimensions match, write the series on the order. It goes on the drawing, the certificate and the receiving checklist, and it stops the question coming back later.</P>
      </>
    ),
  },
  {
    id: 'class-150',
    title: 'Class 150: every size from NPS 26 to 60',
    body: (
      <>
        <P>In Class 150, Series B is the smaller, thinner flange in every size.</P>
        <Tbl label="Class 150 Series A and Series B dimensions in inches" head={HEAD} rows={rows('150')} note="All dimensions in inches. Bolts are number × diameter." />
      </>
    ),
  },
  {
    id: 'class-300',
    title: 'Class 300: the sizes swap at NPS 38',
    body: (
      <>
        <P>
          Many guides say Series A is always the bigger flange. In Class 300 that is only true up to NPS 36. From NPS 38 up, <strong>Series B is the larger one</strong>. At NPS 42, Series A is 50.75 in across and Series B is 52.50 in. Check clearance to walls, supports and nearby pipes against the right column.
        </P>
        <Tbl label="Class 300 Series A and Series B dimensions in inches" head={HEAD} rows={rows('300')} note="All dimensions in inches. Bolts are number × diameter." />
        <P>For thickness, hub size and millimetres, use the <A to="/tech-info/flange-dimension-finder/">flange dimension finder</A> and pick Series A or B.</P>
      </>
    ),
  },
  {
    id: 'identify',
    title: 'How to tell which series you already have',
    body: (
      <>
        <P>Do this before you order a replacement, or a flange to match an old valve or nozzle.</P>
        <Steps
          items={[
            'Read the marking on the rim. If it names Series A or B, MSS SP-44 or API 605, you have your answer.',
            'If the marking is gone, count the bolt holes.',
            'Measure the bolt circle: the distance from the centre of one hole to the centre of the hole straight across.',
            'Find that bolt circle in the table for your class.',
          ]}
        />
        <Callout title="Don’t rely on the bolt count alone">
          <p>In Class 150, both series have the same number of bolts at NPS 46, 48, 58 and 60. In Class 300 it happens at NPS 36. Always measure the bolt circle as well.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'choose',
    title: 'Which series to order',
    body: (
      <>
        <P><strong>Match what the flange bolts to.</strong> That decides most orders. Ask the valve, pump or exchanger maker which series their end flange is drilled to, and get the answer in writing. If you are free to choose:</P>
        <Choose
          cards={[
            ['Series A suits', [
              'New lines where the valves are drilled to MSS SP-44.',
              'Class 150 lines that need a thicker, stiffer flange.',
              'Joints where fewer, larger bolts are easier to manage.',
            ]],
            ['Series B suits', [
              'Plants built to API 605 that need matching spares.',
              'Class 150 lines where weight or space is tight.',
              'Class 75 lines, because Series A has no Class 75.',
            ]],
          ]}
        />
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to write it on an order',
    body: (
      <>
        <P>Large flanges are usually forged or machined to order, so a missing detail can hold up the whole order. Give the series, the pipe wall or bore, and what the flange bolts to.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the difference between ASME B16.47 Series A and Series B?', a: 'They are two sets of dimensions in one standard. Series A came from MSS SP-44 and Series B from API 605. In Class 150, Series A is larger and thicker with fewer, bigger bolts, and Series B is lighter with more, smaller bolts in most sizes.' },
  { q: 'Is Series B always smaller than Series A?', a: 'No. It is smaller in Class 150 at every size, and in Class 300 up to NPS 36. From NPS 38 in Class 300, Series B has the larger outside diameter.' },
  { q: 'Is Series A the same as MSS SP-44?', a: 'Its dimensions come from MSS SP-44, but they are separate standards with their own editions. Order to one of them and name it on the purchase order.' },
  { q: 'Does ASME B16.47 cover slip on flanges?', a: 'No. It covers weld neck and blind flanges only. Large slip on or plate flanges are made to another standard or to your drawing.' },
  { q: 'Which standard covers flanges smaller than NPS 26?', a: 'ASME B16.5 covers NPS 1/2 to 24. B16.47 starts at NPS 26.', more: ['/blogs/asme-b16-5-vs-b16-47/', 'Compare ASME B16.5 and B16.47'] },
];

const related = [
  ['/standards/asme-b16-47/', 'ASME B16.47', 'What the standard covers, and the range we quote.'],
  ['/blogs/asme-b16-5-vs-b16-47/', 'ASME B16.5 vs B16.47', 'Where one standard ends and the other starts.'],
  ['/tech-info/flange-dimension-finder/', 'Flange dimension finder', 'Full dimensions for both series, in inches or millimetres.'],
  ['/products/flanges/weld-neck-flange/', 'Weld neck flanges', 'The usual type for large, high-pressure lines.'],
  ['/products/flanges/blind-flange/', 'Blind flanges', 'For closing large lines, nozzles and test points.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'What to send for a project-size quote.'],
];

const sources = [
  ['https://www.asme.org/getmedia/1456a845-b687-4918-88ee-3063cf93652d/B16-47-Large-Diameter-Steel-Flanges_2020.pdf', 'ASME B16.47, Large Diameter Steel Flanges (contents and scope)', 'Size range and classes covered.'],
  ['https://law.resource.org/pub/us/cfr/ibr/inc/ansi/mss.sp-44.2010.pdf', 'MSS SP-44, Steel Pipeline Flanges', 'The standard Series A dimensions come from.'],
  ['https://www.wermac.org/flanges/dimensions_welding-neck_blind-flanges_class-600_asme-b16-47-b.html', 'Wermac, B16.47 Series B Class 600', 'The note that NPS 38 and larger use the Series A dimensions in Class 400, 600 and 900.'],
  ['https://www.wermac.org/flanges/dimensions_welding-neck_blind-flanges_class-150_asme-b16-47-b.html', 'Wermac, B16.47 Series B Class 150', 'Used to check the Class 150 dimensions.'],
];

const SeriesAVsSeriesB = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="B16.47 Series A vs Series B"
    h1="ASME B16.47 Series A vs Series B: Sizes, Bolts and Fit"
    answer="Series A (from MSS SP-44) and Series B (from API 605) are two bolt patterns for flanges from NPS 26 to 60. In Class 150, Series A is larger and thicker, and Series B is lighter with smaller bolts. In Class 150 and 300 the two do not bolt together at any size, so write the series on every order line."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Buying flanges NPS 26 to 60?', text: 'Send the series, type, size, class, facing, bore and material, or send the drawing of the flange it bolts to. We make weld neck and blind flanges to ASME B16.47 Series A and B, with EN 10204 3.1 certificates.' }}
  />
);

export default SeriesAVsSeriesB;
