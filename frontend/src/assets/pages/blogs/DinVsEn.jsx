import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { EN } from '../../data/flangeTools.js';

// PN 10 and PN 16 drilling comes from the EN 1092-1:2018 table in data/flangeTools.js.
// DIN to EN numbers: zickwolff.de successor tables and DIN's own withdrawal notices.

const DNS = ['15', '20', '25', '32', '40', '50', '65', '80', '100', '125', '150', '200', '250', '300', '350', '400', '500', '600'];

const QUOTE = {
  product: 'EN 1092-1 / DIN flanges',
  message: 'Flange EN 1092-1 Type __ (or old DIN no. __), DN __, PN __, facing: B1 / other __, material: __, pipe outside diameter __ mm × wall __ mm, quantity: __ pcs. DN 65 PN 16 only: 4 or 8 holes: __. Delivery place: __.',
  label: 'Get a quote for DIN / EN flanges',
};

const ORDER = `Weld neck flange EN 1092-1 / 11 / B1 / DN 100 / PN 16 / P250GH
Pipe: 114.3 mm outside diameter × 3.6 mm wall
Quantity: 20 pcs

Weld neck flange EN 1092-1 / 11 / B1 / DN 65 / PN 16 / P250GH, 8 holes
Pipe: 76.1 mm outside diameter × 2.9 mm wall
Quantity: 10 pcs

Replaces: DIN 2633, facing form C
Certificate: EN 10204 3.1
Delivery place:`;

const sections = [
  {
    id: 'compare',
    title: 'DIN 2633 and EN 1092-1 side by side',
    body: (
      <>
        <Tbl
          label="DIN 2633 compared with EN 1092-1 Type 11"
          head={['', 'DIN 2633', 'EN 1092-1 Type 11, PN 16']}
          rows={[
            ['Status', 'Withdrawn', 'Current. The latest full edition is from 2018.'],
            ['What it covers', 'One flange: weld neck, PN 16', 'All steel flanges: every type and pressure in one standard'],
            ['Outside diameter and bolt circle', 'From DIN 2501', 'The same'],
            ['Number and size of bolts', 'From DIN 2501', 'The same, except at DN 65'],
            ['DN 65 bolt holes', '4', '8, or 4 if buyer and maker agree'],
            ['Raised face name', 'Form C or D', 'Form B1'],
            ['Common carbon steel', 'C22.8', 'P250GH (the new name for the same steel, 1.0460)'],
          ]}
        />
        <P>
          DIN 2633 was one of a family. Each number covered one flange type at one pressure, and DIN 2501 gave the bolt pattern they all shared. EN 1092-1 put them together, so you now pick a <strong>type</strong>, a <strong>PN</strong> and a <strong>facing</strong> from one standard.
        </P>
      </>
    ),
  },
  {
    id: 'dn65',
    title: 'The DN 65 PN 16 trap: 4 holes or 8',
    body: (
      <>
        <Fig
          src="/images/guides/dn65-pn16-4-hole-vs-8-hole-flange.webp"
          alt="Two DN 65 PN 16 flanges with the same 185 mm outside diameter and 145 mm bolt circle. The old DIN flange has 4 holes and the EN 1092-1 flange has 8."
          caption="Same diameter, same bolt circle, same M16 bolts, but 4 holes in the old DIN and 8 in EN 1092-1."
        />
        <P>
          The outside diameter (185 mm), bolt circle (145 mm) and holes (18 mm, for M16) are the same. But in the usual position, with holes on either side of the centre line, <strong>none of the 4 holes line up with the 8</strong>. You find out on site, with the pipe already welded.
        </P>
        <Ticks
          items={[
            'Count the holes on the valve, pump or old flange before you order.',
            'Write “4 holes” or “8 holes” on every DN 65 PN 16 line.',
            'Do the same for DN 65 PN 10. It is drilled the same way as PN 16.',
            'Watch cast iron valves. Their standard, EN 1092-2, allows 4 holes at this size.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'numbers',
    title: 'Which EN 1092-1 type replaces your DIN number?',
    body: (
      <>
        <Tbl
          label="Old DIN flange standards and the EN 1092-1 type that replaces them"
          head={['Old DIN', 'Flange', 'Order today as']}
          rows={[
            ['DIN 2631', 'Weld neck, PN 6', 'EN 1092-1 Type 11, PN 6'],
            ['DIN 2632', 'Weld neck, PN 10', 'EN 1092-1 Type 11, PN 10'],
            ['DIN 2633', 'Weld neck, PN 16', 'EN 1092-1 Type 11, PN 16'],
            ['DIN 2634', 'Weld neck, PN 25', 'EN 1092-1 Type 11, PN 25'],
            ['DIN 2635', 'Weld neck, PN 40', 'EN 1092-1 Type 11, PN 40'],
            ['DIN 2636', 'Weld neck, PN 64', 'EN 1092-1 Type 11, PN 63'],
            ['DIN 2573', 'Plate, for welding, PN 6', 'EN 1092-1 Type 01, PN 6'],
            ['DIN 2576', 'Plate, for welding, PN 10', 'EN 1092-1 Type 01, PN 10'],
            ['DIN 2527', 'Blind', 'EN 1092-1 Type 05, same PN'],
            ['DIN 2566', 'Threaded with hub', 'EN 1092-1 Type 13'],
            ['DIN 2641, DIN 2642', 'Loose plate with a collar', 'EN 1092-1 Type 02 with its collar'],
            ['DIN 2501', 'Bolt pattern only, not a flange', 'The PN tables in EN 1092-1'],
          ]}
          note="PN 64 became PN 63 in the new standard."
        />
        <H3>Facing names changed too</H3>
        <Tbl
          label="Old DIN facing forms and EN 1092-1 facing types"
          head={['Old DIN form', 'EN 1092-1 type', 'What it is']}
          rows={[
            ['A, B', 'A', 'Flat face'],
            ['C, D', 'B1', 'Raised face, normal finish. The usual choice up to PN 40.'],
            ['E', 'B2', 'Raised face, smoother finish. Used only when both sides agree.'],
            ['F', 'C', 'Tongue'],
            ['N', 'D', 'Groove'],
          ]}
          note="Letters are easy to mix up here: old form C is a raised face, but new type C is a tongue. Always write the standard next to the letter."
        />
      </>
    ),
  },
  {
    id: 'dimensions',
    title: 'PN 10 and PN 16 bolt pattern, DN 15 to DN 600',
    body: (
      <>
        <P>Check your existing flange against this table with a tape measure. PN 10 and PN 16 share the same drilling up to DN 150, and split from DN 200.</P>
        <Tbl
          label="EN 1092-1 PN 16 and PN 10 outside diameter, bolt circle, holes and bolts"
          head={['DN', 'PN 16 outside diameter', 'PN 16 bolt circle', 'PN 16 holes and bolts', 'PN 10, if different']}
          rows={DNS.map((d) => {
            const a = EN['16'][d], b = EN['10'][d];
            const same = a.D === b.D && a.K === b.K && a.n === b.n && a.L === b.L;
            return [`DN ${d}`, `${a.D} mm`, `${a.K} mm`, `${a.n} × ${a.L} mm, ${a.b}`, same ? 'Same' : `${b.D} mm, bolt circle ${b.K} mm, ${b.n} × ${b.L} mm, ${b.b}`];
          })}
          note="From EN 1092-1:2018. The old DIN pattern matches except at DN 65, which had 4 holes."
        />
      </>
    ),
  },
  {
    id: 'ansi',
    title: 'Will a Class 150 (ANSI) flange fit a PN 16 flange?',
    body: (
      <>
        <P>
          No. They come from different systems. A 4 inch Class 150 flange has a 190.5 mm bolt circle and takes 5/8 inch bolts. A DN 100 PN 16 flange has a 180 mm bolt circle and takes M16 bolts. Both have 8 holes, which is why the mistake is easy to make.
        </P>
        <P><A to="/tech-info/flange-compatibility-checker/">Check any two flanges in the compatibility checker</A></P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to order a replacement for a DIN 2633 flange',
    body: (
      <>
        <Steps
          items={[
            'Read the marking on the old flange: DN, PN, material and facing.',
            'Count the holes, and measure the bolt circle from hole centre to hole centre.',
            <>Measure the <strong>outside diameter of the pipe</strong>. EN 1092-1 weld necks are made for a stated pipe diameter, and older plants can have pipe from a different series.</>,
            'Measure the pipe wall, so that the bore matches.',
            'Write the order with the new names, and add the old DIN number as a note.',
          ]}
        />
        <OrderText product={QUOTE.product} text={ORDER} />
        <Callout title="Buying for an old plant?">
          <p>Send photos of the marking and the measurements with your enquiry. It is faster than guessing the standard, and it avoids flanges that don&rsquo;t fit.</p>
        </Callout>
      </>
    ),
  },
];

const faqs = [
  { q: 'What replaced DIN 2633?', a: 'EN 1092-1 Type 11 in PN 16. Type 11 is the weld neck flange. Order it as EN 1092-1 / 11 / B1 / DN / PN 16 / material.' },
  { q: 'Is EN 1092-1 the same as DIN 2501?', a: 'DIN 2501 gave only the bolt pattern: outside diameter, bolt circle, holes and bolts. EN 1092-1 covers the whole flange and kept that pattern, apart from DN 65 PN 16, which went from 4 holes to 8.' },
  { q: 'Can a DIN 2633 flange bolt to an EN 1092-1 PN 16 flange?', a: 'Yes in the sizes on this page, except DN 65, where you must count the holes first. Use a gasket that suits both faces, and check the bolt length against the real flange thickness.' },
  { q: 'What is the difference between DIN 2633 and DIN 2576?', a: 'DIN 2633 is a weld neck flange for PN 16. DIN 2576 is a flat plate flange for PN 10, now EN 1092-1 Type 01. A plate flange is lighter, and it is not a replacement for a weld neck.' },
  { q: 'Is C22.8 the same as P250GH?', a: 'Yes. Both are material number 1.0460. C22.8 is the old German name and P250GH is the European name used on new certificates.' },
];

const related = [
  ['/standards/en-1092-1/', 'EN 1092-1 flanges', 'Types, PN 16 and PN 40 weights, steels, and the pressure each rating allows when hot.'],
  ['/standards/din-2501/', 'DIN 2501 flange dimensions', 'Bolt circle, holes and bolts for PN 6, 10, 16, 25 and 40.'],
  ['/tech-info/flange-compatibility-checker/', 'Flange compatibility checker', 'See if two flanges from different standards bolt together.'],
  ['/products/flanges/weld-neck-flange/', 'Weld neck flanges', 'ASME and EN weld neck flanges.'],
  ['/standards/asme-b16-5/', 'ASME B16.5', 'The inch system used in the US, the Gulf and India.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'What to send for a large mixed order.'],
];

const sources = [
  ['https://www.zickwolff.de/wissen/en/tools/standard-successor/', 'Zickwolff, Standard successor finder', 'Which EN 1092-1 type replaces each DIN number.'],
  ['https://www.dinmedia.de/en/standard/din-en-1092-1/276418798', 'DIN Media, DIN EN 1092-1:2018-12', 'The current edition.'],
  ['https://leusch.samsongroup.com/document/t00020en.pdf', 'SAMSON, Flange dimensions (T 0002)', 'DIN 2501 and EN 1092-1 bolt patterns, and the DN 65 note.'],
  ['https://www.alleima.com/cz/products/fittings-flanges/flanges/en-flanges/welding-neck-flanges/', 'Alleima, EN weld neck flanges', 'DIN 2632, 2633 and 2635 replaced by Type 11.'],
  ['https://bdih-download.endress.com/files/DLA/4D6FAD4D67F961F6E10000000A35E042/TI00432FEN_1310.pdf', 'Endress+Hauser, Flanges technical information', 'Old and new facing names and their roughness.'],
];

const DinVsEn = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="DIN 2633 vs EN 1092-1"
    h1="DIN 2633 vs EN 1092-1: Will the Flanges Fit?"
    answer="DIN 2633 is the old German standard for PN 16 weld neck flanges. EN 1092-1 Type 11, PN 16 has replaced it. The two bolt together because the outside diameter, bolt circle and bolts are the same, with one exception: DN 65 PN 16 has 4 holes in the old DIN and 8 in EN 1092-1. Count the holes before you order that size."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Replacing DIN flanges?', text: 'Send the old DIN number or the marking, the DN, PN, facing, material, pipe size and quantity. If your stores system still uses DIN numbers, ask for them to be noted on the quotation.' }}
  />
);

export default DinVsEn;
