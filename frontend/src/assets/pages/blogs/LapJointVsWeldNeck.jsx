import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import SizeTable from '../../components/standards/SizeTable.jsx';
import { flangeWeight, kgText } from '../../data/flangeWeight.js';
import { B16, RF } from '../../data/flangeTools.js';

// Flange weights come from the ASME B16.5 dimensions in data/flangeWeight.js.
// Stub ends in Sch 10S: [NPS, wall in inches (ASME B36.19M), long pattern length in inches (ASME B16.9)].
const STUBS = [['4', 0.12, 6], ['6', 0.134, 8], ['8', 0.148, 8], ['10', 0.165, 10], ['12', 0.18, 10], ['16', 0.188, 12]];
const STAINLESS = 7.93; // kg per litre
const ring = (d1, d2, h) => (Math.PI / 4) * (d1 * d1 - d2 * d2) * h * 0.016387 * STAINLESS;
// The tube of the stub end plus its lap, which has the raised face diameter and the wall thickness of the pipe
const stubWeight = (nps, wall, length) => {
  const od = B16['150'][nps].A[0];
  return ring(od, od - 2 * wall, length) + ring(RF[nps][0], od, wall);
};
const SAVING = STUBS.map(([n, wall, length]) => [
  `NPS ${n}`,
  kgText(flangeWeight({ type: 'W', cls: '150', nps: n, density: STAINLESS, pipeWall: wall })),
  kgText(stubWeight(n, wall, length)),
  kgText(flangeWeight({ type: 'L', cls: '150', nps: n })),
]);
const at8 = SAVING.find((r) => r[0] === 'NPS 8');

const QUOTE = {
  product: 'Lap joint or weld neck flanges',
  message: 'Please quote both ways: weld neck, and lap joint ring with stub end\nNPS: __, class: __, pipe schedule: __\nPipe steel: 304L / 316L / duplex / other: __\nLap joint ring in: A105 painted / A105 galvanised / same steel as the pipe: __\nStub end: long / short pattern: __\nQuantity: __ joints\nCertificate: EN 10204 3.1\nDelivery place: __',
  label: 'Get a quote for both types',
};

const ORDER = `1. Weld neck flange, NPS 8, Class 150, RF, Sch 10S, ASTM A182 F316L, ASME B16.5: 40 pcs
Alternative for item 1:
2. Lap joint flange, NPS 8, Class 150, ASTM A105, painted or galvanised: __, ASME B16.5: 40 pcs
3. Stub end, long pattern, NPS 8, Sch 10S, ASTM A403 WP316L, ASME B16.9: 40 pcs (quote if you can supply)
Certificate: EN 10204 3.1 for every item
Delivery place:`;

const sections = [
  {
    id: 'compare',
    title: 'Lap joint and weld neck side by side',
    body: (
      <>
        <Tbl
          label="Lap joint flange compared with weld neck flange"
          head={['', 'Lap joint (LJ)', 'Weld neck (WN)']}
          rows={[
            ['What you buy', 'Two parts: a loose ring and a stub end', 'One flange'],
            ['Welding', 'One butt weld, stub end to pipe', 'One butt weld, flange to pipe'],
            ['What touches the fluid', 'Only the stub end', 'The flange'],
            ['Steel', 'Stub end in the pipe’s steel. The ring can be carbon steel', 'All of it in the pipe’s steel'],
            ['Bolt holes', 'The ring turns until the holes line up', 'Fixed once it is welded'],
            ['Vibration and heat cycles', 'Weak', 'The strongest common type'],
            ['Sizes in ASME B16.5', 'NPS 1/2 to 24, and to NPS 12 in Class 2500', 'The same'],
          ]}
        />
        <P>
          Piping handbooks give a lap joint only about one-tenth of the fatigue life of a weld neck. That is why it belongs on quiet, low-pressure lines, however good its steel is.
        </P>
      </>
    ),
  },
  {
    id: 'bolt',
    title: 'Can a lap joint flange be bolted to a weld neck flange?',
    body: (
      <>
        <Fig
          src="/images/guides/lap-joint-stub-end-bolted-to-weld-neck-flange.webp"
          alt="A weld neck flange bolted to a lap joint flange, cut through the middle. The loose ring sits behind the lap of a stub end, and the gasket sits between the stub end and the weld neck."
          caption="A weld neck above, and a loose ring with its stub end below. The gasket sits on the stub end."
        />
        <P>
          <strong>Yes.</strong> In the same size and class both flanges have the same bolt circle, holes and bolts. The lap of the stub end has the same diameter as the raised face of the weld neck, so a standard gasket fits.
        </P>
        <Ticks
          items={[
            'Match the size, the class and the standard: ASME B16.5 to ASME B16.5.',
            'Check the bolt length. The lap of the stub end sits between the two flanges, so the bolts may have to be a little longer.',
            'Fit the ring the right way round. The rounded edge of its bore goes against the stub end.',
            'Slide the ring on before you weld the stub end to the pipe. Never weld the ring itself.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'when',
    title: 'When to use a lap joint and when a weld neck',
    body: (
      <>
        <Choose cards={[
          ['Weld neck', [
            'High pressure. Above Class 600 it is the usual choice',
            'Lines that heat up and cool down, such as steam',
            'Vibration, next to pumps and compressors',
            'Carbon steel lines, where a lap joint has nothing to save',
            'Any line whose piping specification does not list lap joints',
          ]],
          ['Lap joint with a stub end', [
            'Stainless, duplex and nickel alloy lines in Class 150 and 300, mostly from NPS 4 up',
            'Lines that are opened often for cleaning or inspection',
            'Places where the bolt holes are hard to line up',
            'Lines that corrode, where the rings can be used again with new stub ends',
          ]],
        ]} />
        <H3>High temperature and low pressure</H3>
        <P>
          Look at how often the temperature changes, and not only at how high it is. If the line starts and stops, choose the weld neck. A lap joint can lose its grip on the gasket as it heats and cools, and then it leaks.
        </P>
        <P>
          If the temperature stays steady, a lap joint can work, but the ring must be allowed at that temperature too. ASME B16.5 does not recommend A105 carbon steel for long use above 425 °C. An alloy ring solves that, and takes away much of the saving. The <A to="/tech-info/flange-pressure-temperature-rating/">pressure and temperature chart</A> shows what each steel allows.
        </P>
        <H3>Petrochemical plants</H3>
        <P>
          Here the piping specification decides, line by line. Lap joints go on low-pressure stainless lines, and weld necks stay on hot, cycling and high-pressure ones. Our page on <A to="/products/flanges/lap-joint-flange-for-petrochemical/">lap joint flanges for petrochemical plants</A> lists the usual ring and stub end pairs.
        </P>
      </>
    ),
  },
  {
    id: 'saving',
    title: 'Cost: how much stainless steel does a lap joint save?',
    body: (
      <>
        <SizeTable
          label="Weight of stainless and carbon steel in a Class 150 weld neck joint and lap joint, Schedule 10S"
          head={['Class 150, Sch 10S', 'Weld neck, stainless, kg', 'Stub end, stainless, kg', 'Loose ring, carbon steel, kg']}
          rows={SAVING}
          note="Weight for one side of a joint, worked out from ASME B16.5 and B16.9 dimensions. Stub ends in the long pattern. Real weights differ a little."
        />
        <P>
          At NPS 8 you buy about {at8[2]} kg of stainless steel in place of {at8[1]} kg, and add a carbon steel ring of about {at8[3]} kg. In small sizes there is so little to save that one weld neck is simpler.
        </P>
        <P>
          The welding costs the same, because both need one butt weld per side. The lap joint adds other costs: a second part to buy and certify, and a coating for the ring.
        </P>
        <H3>Work it out on your own list</H3>
        <Ticks
          items={[
            'Start with the large stainless and alloy sizes. The small ones rarely change the answer.',
            'Ask for two prices per line: a weld neck in the pipe’s steel, and a carbon steel ring with a stub end.',
            'Check that both parts of the lap joint arrive together. Rings are no use on site without their stub ends.',
            'If the project has a fixed piping specification, get the change approved in writing. It is a change of design and not only of price.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'ring',
    title: 'Choosing the loose ring and its coating',
    body: (
      <>
        <P>
          Bare carbon steel next to stainless rusts and stains the pipe, so the ring needs paint or zinc. Food and pharma plants may not accept a carbon steel ring at all, and then the ring is stainless too.
        </P>
        <Callout title="Zinc and fire">
          <p>Molten zinc can crack stainless steel. Where fire is a risk, ask your engineer whether a galvanised or zinc-painted ring is allowed.</p>
        </Callout>
        <P>
          Can a slip-on do the job of the ring? ASME B31.3 allows it only up to NPS 12 in Class 150 and NPS 8 in Class 300, unless the design is checked by calculation. The square edge of a slip-on’s bore must also clear the radius of the stub end. A real lap joint flange has a rounded edge for this.
        </P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to order lap joint flanges and stub ends',
    body: (
      <>
        <P>Order the ring and the stub end as two lines, with the same size and class. For the stub end, give these four points:</P>
        <Ticks
          items={[
            <><strong>Type.</strong> Type A is made for lap joint flanges, Type B for slip-ons used as the ring, and Type C fits either.</>,
            <><strong>Pattern.</strong> Long (ASME B16.9) or short (MSS SP-43). With a thick ring a short stub end can leave no room for the weld.</>,
            <><strong>Schedule.</strong> The same as the pipe.</>,
            <><strong>Steel.</strong> The same grade as the pipe, such as ASTM A403 WP316L.</>,
          ]}
        />
        <OrderText product={QUOTE.product} text={ORDER} />
        <P>When the goods arrive, slide one ring over one stub end. It must turn freely and sit flat on the lap.</P>
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the difference between a lap joint and a weld neck flange?', a: 'A weld neck flange is one piece, butt welded to the pipe. A lap joint flange is a loose ring behind a stub end, and only the stub end is welded to the pipe. The weld neck is far stronger under vibration and heat cycles. The lap joint saves alloy steel and its bolt holes always line up.' },
  { q: 'Can a lap joint flange be fitted with a weld neck flange?', a: 'Yes, if both have the same size and class and both are made to ASME B16.5. The gasket sits between the stub end and the raised face of the weld neck.' },
  { q: 'Lap joint or weld neck for high temperature and low pressure?', a: 'Weld neck if the line heats up and cools down, because a lap joint can lose gasket load and leak. At a steady temperature a lap joint can work, as long as the steel of the ring is also allowed at that temperature.' },
  { q: 'Is a lap joint flange the same as a slip-on flange?', a: 'No. A slip-on is welded to the pipe. A lap joint flange, also called a lapped or loose flange, is never welded: it turns freely behind the stub end, and its bore has a rounded edge to clear the lap.' },
  { q: 'Can the loose ring be carbon steel on a stainless line?', a: 'Yes, and this is the main reason to use one. The fluid touches only the stub end. Coat the ring, because bare carbon steel next to stainless rusts and stains it.' },
  { q: 'Can a lap joint flange be used in Class 600?', a: 'ASME B16.5 lists lap joint flanges in every class, but most are used in Class 150 and 300. Above Class 600 the weld neck is the usual choice.' },
  { q: 'Do lap joint flanges need a gasket?', a: 'Yes, the same gasket as a raised face flange of that size and class. It seals on the face of the stub end, so check that face for scratches.' },
];

const related = [
  ['/products/flanges/lap-joint-flange/', 'Lap joint flanges', 'Sizes, classes and steels we quote.'],
  ['/products/flanges/weld-neck-flange/', 'Weld neck flanges', 'ASME and EN weld necks.'],
  ['/blogs/weld-neck-vs-slip-on-flange/', 'Weld neck vs slip on flange', 'WNRF or SORF for carbon steel lines.'],
  ['/materials/stainless-steel-316-flanges/', 'Stainless steel 316 and 316L flanges', 'Grades, ratings and what the certificate shows.'],
  ['/tech-info/weight-chart/', 'Flange weight chart', 'Every type, class and size.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'What to send for a large mixed order.'],
];

const sources = [
  ['https://www.thetakeoff.ai/handbook/lap-joint-flange', 'The Takeoff, Lap joint flange', 'How the ring, the stub end and the gasket work together.'],
  ['https://www.theprocesspiping.com/introduction-to-flanges/', 'The Process Piping, Introduction to flanges', 'Fatigue life of lap joints against weld necks.'],
  ['https://industrialmonitordirect.com/blogs/knowledgebase/weld-neck-vs-slip-on-flange-substitution-code-requirements', 'Industrial Monitor Direct, Flange substitution', 'Why lap joints leak under heat cycles.'],
  ['https://texasflange.com/butt-weld-fittings/lap-joint-stub-end/', 'Texas Flange, Lap joint stub ends', 'Types A, B and C, and the notes on stub end length.'],
  ['https://www.valex.com/assets/pdf/dimensions/38la_lap_joint_stub_end_long_asme_b16.9_pipe_catalog_a.pdf', 'Valex, Lap joint stub end, long pattern', 'ASME B16.9 lengths used for the weights.'],
  ['https://blog.projectmaterials.com/pipe-fittings/stub-end-flange/', 'Projectmaterials, Stub ends', 'Where lap joints save money, and where weld necks are preferred.'],
  ['https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-liquid-metal-embrittlement-and-what-are-common-embrittling-metal-couples', 'TWI, Liquid metal embrittlement', 'Why molten zinc and stainless steel do not go together.'],
];

const LapJointVsWeldNeck = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Lap joint vs weld neck"
    h1="Lap Joint vs Weld Neck Flange: Which One Do You Need?"
    answer="Choose a weld neck flange for high pressure, vibration, heat that comes and goes, and for carbon steel lines. Choose a lap joint flange with a stub end for low-pressure stainless and alloy lines, mostly from NPS 4 up. Its loose ring can be carbon steel, and it turns to meet the bolts. The two bolt together if the size and class are the same."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-29', '29 December 2026']}
    closing={{ title: 'Not sure which one costs less?', text: 'Send the size, class, schedule, pipe steel and number of joints. Ask for both ways on the same list. The quote will also say if we can supply the stub ends.' }}
  />
);

export default LapJointVsWeldNeck;
