import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { NPS, RF, B16 } from '../../data/flangeTools.js';

// Raised face diameters and bolting come from the B16.5 tables in data/flangeTools.js.
// Also read, not shown on the page (competitor shops): Milwaukee Valve's note on iron flanges.

const QUOTE = {
  product: 'Raised face or flat face flanges',
  message: 'Flange type: __, NPS __, Class __, facing RF / FF: __, schedule or bore: __, material: __, quantity: __ pcs. It bolts to: steel / cast iron / FRP: __. Delivery place: __.',
  label: 'Get a quote for RF or FF flanges',
};

const ORDER = `Weld neck flange, NPS 6, Class 150, FF, Sch 40 bore, ASTM A105, ASME B16.5: 24 pcs
Blind flange, NPS 6, Class 150, RF, ASTM A105, ASME B16.5: 12 pcs

Gasket face finish: 125 to 250 microinch Ra
FF flanges bolt to: cast iron pump, Class 125
Certificate: EN 10204 3.1
Delivery place:`;

const sections = [
  {
    id: 'compare',
    title: 'Raised face and flat face side by side',
    body: (
      <>
        <Fig
          src="/images/guides/raised-face-vs-flat-face-flange.webp"
          alt="Cross-section of a raised face flange, where a ring gasket sits on a step inside the bolts, next to a flat face flange with a full-face gasket out to the edge"
          caption="The step is drawn taller than it really is. In Class 150 and 300 it is only 1/16 in high."
        />
        <Tbl
          label="Raised face and flat face flanges compared"
          head={['', 'Raised face (RF)', 'Flat face (FF)']}
          rows={[
            ['Gasket surface', 'A ring that stands above the bolt circle', 'Level across the whole face'],
            ['Height of the step', '1/16 in (2 mm) in Class 150 and 300, 1/4 in (7 mm) in Class 400 and up', 'None'],
            ['Usual gasket', 'Ring gasket that sits inside the bolts', 'Full-face gasket with holes for the bolts'],
            ['What the bolts do', 'Press on a small area, so the gasket seals with less bolt load', 'Press on the whole face, so the flange hardly bends'],
            ['Usually bolts to', 'Steel valves, pumps and flanges', 'Cast iron, fibreglass (FRP) and plastic flanges'],
            ['Outside diameter, bolt circle, bolts', 'Set by size and class', 'The same as RF in the same size and class'],
            ['On an order', 'RF: WNRF, SORF, BLRF', 'FF: WNFF, SOFF, BLFF'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'mixed',
    title: 'Can you bolt a raised face flange to a flat face flange?',
    body: (
      <>
        <P>
          <strong>Not when the flat one is cast iron.</strong> The raised face touches first and leaves a gap out at the bolts. As the bolts are tightened, the iron flange has to bend across that gap. Steel would bend. Cast iron cracks.
        </P>
        <P>
          The US rule for ships&rsquo; piping, 46 CFR 56.25-10, says a Class 150 steel flange bolted to a flat-faced cast iron flange must be flat faced too. The American Gas Association&rsquo;s guide for gas piping gives the same advice: take the 1/16 in raised face off a Class 150 steel flange before it is bolted to Class 125 cast iron.
        </P>
        <P>
          Two steel flanges are less critical, but order both with the same face unless your piping engineer has approved the mix. For fibreglass and plastic flanges, follow the maker&rsquo;s instructions. Most of them are flat faced and need a flat face on the other side.
        </P>
      </>
    ),
  },
  {
    id: 'machine',
    title: 'Can the raised face be machined off?',
    body: (
      <>
        <P>
          Yes. It is the usual fix when the flanges on site are RF and the pump or valve is flat-faced iron. Buyers worry that the flange ends up too thin. It doesn&rsquo;t, and the reason depends on how old your flange table is.
        </P>
        <Ticks
          items={[
            <><strong>Tables from 2003 on</strong> list the thickness without the raised face, in every class. Machine the step off and the full listed thickness is still there.</>,
            <><strong>Older tables</strong> count the 1/16 in step as part of the thickness in Class 150 and 300. ASME was asked about this and answered that the face may be removed, even though the thickness then drops 0.06 in below the old table, and the pressure rating stays the same.</>,
          ]}
        />
        <Callout title="Why two charts disagree">
          <p>An NPS 6 Class 150 flange is 0.94 in thick in the current table. Older charts show 1.00 in. It is the same flange: the older figure includes the raised face. Say which edition you are using if you check thickness on arrival.</p>
        </Callout>
        <P>Ask the machine shop to cut the new flat face with the same grooved finish as the old one.</P>
      </>
    ),
  },
  {
    id: 'finish',
    title: 'Gasket face finish',
    body: (
      <P>
        RF and FF flanges use the same finish: 125 to 250 microinches Ra (3.2 to 6.3 µm), cut as a spiral or as concentric rings with 45 to 55 grooves per inch. The grooves grip the gasket. A mirror-smooth face lets a soft gasket creep, so ask for a smooth finish only if the gasket maker tells you to.
      </P>
    ),
  },
  {
    id: 'sizes',
    title: 'Raised face diameter by pipe size',
    body: (
      <>
        <P>Use this table to check a gasket or a flange on arrival. The raised face diameter is the same in every B16.5 class. The outside diameter and bolts are for Class 150.</P>
        <Tbl
          label="Raised face diameter, and Class 150 outside diameter and bolts, by pipe size"
          head={['Pipe size (NPS)', 'Raised face diameter', 'Class 150 outside diameter', 'Class 150 bolts']}
          rows={NPS.filter((n) => n !== '3-1/2').map((n) => {
            const r = B16['150'][n];
            return [n, `${RF[n][0].toFixed(2)} in (${RF[n][1]} mm)`, `${r.O[0].toFixed(2)} in (${r.O[1]} mm)`, `${r.n} × ${{ 0.5: '1/2', 0.625: '5/8', 0.75: '3/4', 0.875: '7/8', 1: '1', 1.125: '1-1/8', 1.25: '1-1/4' }[r.b]} in`];
          })}
          note="Dimensions from ASME B16.5. For other classes, thickness and hub sizes, use the flange dimension finder."
        />
        <P><A to="/tech-info/flange-dimension-finder/">Open the flange dimension finder</A></P>
      </>
    ),
  },
  {
    id: 'choose',
    title: 'Which one to order',
    body: (
      <>
        <Choose
          cards={[
            ['Order raised face when', [
              'You are matching a raised face valve, pump or flange.',
              'The gasket is spiral wound or another ring type.',
              'The line is Class 300 or higher and is not a ring joint.',
              'Both sides are steel and the drawing names no facing. RF is what most suppliers send.',
            ]],
            ['Order flat face when', [
              'The pump, valve or old pipe flange is flat-faced cast iron.',
              'The other flange is fibreglass or plastic.',
              'The equipment data sheet says FF or asks for a full-face gasket.',
              'You are replacing a flange that was flat faced.',
            ]],
          ]}
        />
        <P>High-pressure lines often use neither. They use a ring type joint (RTJ), where a metal ring sits in a groove. <A to="/blogs/rtj-vs-raised-face-flange/">See RTJ against raised face</A>.</P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to write it on an order',
    body: (
      <>
        <P>Put the facing on every line, and say what the flange bolts to. That one line lets the supplier catch a wrong facing before anything is machined.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
        <H3>What Remax Forge supplies</H3>
        <P>We make weld neck, slip on, blind, socket weld and threaded flanges with raised or flat faces to ASME B16.5, in carbon, stainless, duplex and alloy steel. Orders ship with EN 10204 3.1 certificates. If you need a mix of RF and FF in one order, list each on its own line.</P>
      </>
    ),
  },
];

const faqs = [
  { q: 'Is a flat face flange weaker than a raised face flange?', a: 'No. For the same size, class and material, ASME B16.5 gives both the same pressure rating. The face changes how the gasket is pressed, not how much pressure the flange can take.' },
  { q: 'Do RF and FF flanges have the same bolt holes?', a: 'Yes. In the same size and class, the outside diameter, bolt circle, number of holes and bolt size are identical. Only the face is different, so stud length can change slightly.' },
  { q: 'What gasket goes on a flat face flange?', a: 'Usually a full-face gasket: a soft sheet cut to the outside diameter of the flange, with holes for the bolts. Against cast iron, the American Gas Association guide links the gasket to the bolts. It allows a ring gasket with low-strength carbon steel bolts, and a full-face gasket if stronger alloy steel bolts are used.' },
  { q: 'What do WNRF, SORF and BLFF mean?', a: 'They join the flange type and the face. WNRF is a weld neck flange with a raised face, SORF is a slip on flange with a raised face, and BLFF is a blind flange with a flat face.' },
  { q: 'Does the raised face add to the flange thickness?', a: 'In the ASME B16.5 tables used since 2003, yes: the listed thickness leaves the raised face out, so it is extra in every class. Older charts include the 1/16 in face in the thickness for Class 150 and 300.' },
];

const related = [
  ['/blogs/flange-face-types/', 'All flange face types', 'Raised face, flat face, ring joint, and tongue and groove.'],
  ['/tech-info/flange-bolt-gasket-chart/', 'Bolt and gasket chart', 'Stud count, size and length, and the gasket for each flange.'],
  ['/blogs/weld-neck-vs-slip-on-flange/', 'WNRF vs SORF flange', 'Weld neck or slip on: strength, weight and welds.'],
  ['/products/flanges/slip-on-flange/', 'Slip on flanges', 'Common on low-pressure lines, with raised or flat face.'],
  ['/products/flanges/blind-flange/', 'Blind flanges', 'For closing a pump, valve or line end.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'Build a flange list, see its weight and send it for a quote.'],
  ['/standards/asme-b16-5/', 'ASME B16.5', 'Sizes, classes and materials the standard covers.'],
];

const sources = [
  ['https://www.law.cornell.edu/cfr/text/46/56.25-10', '46 CFR 56.25-10, Flanges', 'US rule for ships’ piping: flat face against flat-faced cast iron.'],
  ['https://www.aga.org/wp-content/uploads/2025/05/GPTC-Z380.1-2022-TR-2024-09-202x.pdf', 'American Gas Association, GPTC guide for gas piping (Z380.1)', 'Removing the raised face against Class 125 cast iron, and which bolts go with which gasket.'],
  ['https://www.asme.org/getmedia/77863d32-de4a-4da8-88aa-373a9bee9e81/35947.pdf', 'ASME B16.5 interpretations', 'Removing a Class 150 or 300 raised face does not change the rating.'],
  ['https://cstools.asme.org/csconnect/FileUpload.cfm?View=yes&ID=55689', 'ASME B16.5 history', 'How the thickness in the tables changed to leave out the raised face.'],
  ['https://law.resource.org/pub/us/cfr/ibr/inc/ansi/mss.sp-06.2017.pdf', 'MSS SP-6, Standard finishes for contact faces', 'Roughness and grooves per inch.'],
  ['https://wermac.org/flanges/flanges_rf_height.html', 'Wermac, Raised face height', 'Step height by pressure class.'],
];

const RaisedVsFlatFace = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Raised face vs flat face"
    h1="Raised Face vs Flat Face Flange: Which One to Order"
    answer="A raised face (RF) flange has a gasket surface that stands above the bolt circle, by 1/16 in for Class 150 and 300 and by 1/4 in from Class 400 up. A flat face (FF) flange is level to its edge. Order flat face when the flange bolts to cast iron, fibreglass or plastic. Order raised face for nearly everything else."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Need RF or FF flanges?', text: 'Send the size, class, facing, material and quantity. If you are not sure about the facing, tell us what the flange bolts to and send the equipment data sheet.' }}
  />
);

export default RaisedVsFlatFace;
