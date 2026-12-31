import React from 'react';
import { ChevronDown } from 'lucide-react';
import { A, H3, P, QuoteButton, Tbl, Ticks, OrderText } from '../../common/BuyerGuide.jsx';
import { BLIND_CLASSES, BLIND_SIZES, blindKg, blindWeights, inchText } from '../../../data/spectacleBlindSizes.js';

const Card = ({ id, title, children }) => (
  <section id={id} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 md:p-12 shadow-sm mb-12 scroll-mt-28">
    <h2 className="text-3xl font-extrabold text-[#0F172A] border-l-4 border-[#D71920] pl-3 mb-6">{title}</h2>
    <div className="space-y-5 text-slate-700 leading-relaxed">{children}</div>
  </section>
);

const NPS = BLIND_SIZES[150].map((r) => r[0]);
const row = (cls, nps) => BLIND_SIZES[cls].find((r) => r[0] === nps);
const kg = (cls, nps) => blindWeights(cls, row(cls, nps));

const thicknessRows = NPS.map((nps) => [
  `NPS ${nps}`,
  ...BLIND_CLASSES.map((cls) => { const r = row(cls, nps); return r ? `${r[4]} (${inchText(r[4])}")` : '-'; }),
]);

const classRows = (cls) => BLIND_SIZES[cls].map((r) => {
  const w = blindWeights(cls, r);
  return [`NPS ${r[0]}`, r[1], r[2], r[3], `${r[4]} (${inchText(r[4])}")`, r[5], blindKg(w.figure8), blindKg(w.paddle), blindKg(w.spacer)];
});

// Blind thickness, sizes and weights by class (ASME B16.48).
export const SpectacleBlindSizes = () => (
  <Card id="dimensions" title="Spectacle Blind Dimensions and Weights (ASME B16.48)">
    <P>
      <strong>An NPS 6 spectacle blind is {row(150, '6')[4]} mm thick and weighs about {blindKg(kg(150, '6').figure8)} kg in Class 150, and {row(300, '6')[4]} mm and {blindKg(kg(300, '6').figure8)} kg in Class 300.</strong> ASME B16.48 fixes the thickness, outside diameter and centre distance for each size and class, so the blind fits between ASME B16.5 flanges. The sizes below are for raised face and flat face blinds.
    </P>

    <H3>Spectacle blind thickness chart: Class 150 to 2500</H3>
    <Tbl
      label="Spectacle blind thickness in mm and inches by size and class, ASME B16.48"
      head={['Size', ...BLIND_CLASSES.map((c) => `Class ${c}`)]}
      rows={thicknessRows}
      note="Thickness in mm, with inches in brackets. The blind disc and the spacer ring have the same thickness. Class 2500 stops at NPS 12, as in ASME B16.5. For NPS 3-1/2 from Class 600 up, ask us for the drawing."
    />

    <H3>Size and weight by class</H3>
    <P>Open a class to see every size. The weights are worked out from the dimensions for carbon steel, so use them for lifting and freight planning, not for payment. For stainless steel 304 or 316, add about 2%.</P>
    <div className="space-y-3">
      {BLIND_CLASSES.map((cls, i) => (
        <details key={cls} open={i === 0} className="group rounded-lg border border-slate-300">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 font-bold text-[#0F172A] [&::-webkit-details-marker]:hidden">
            Class {cls} spectacle blind dimensions and weight
            <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-[#D71920] transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-3 pb-4 sm:px-4">
            <Tbl
              label={`Class ${cls} spectacle blind dimensions in mm and weights in kg, ASME B16.48`}
              head={['Size', 'Outside diameter', 'Ring bore', 'Centre to centre', 'Thickness', 'Web width', 'Figure-8, kg', 'Paddle blank, kg', 'Paddle spacer, kg']}
              rows={classRows(cls)}
              note="Dimensions in mm. Paddle weights are for the disc or ring alone; the handle adds a little."
            />
            <QuoteButton product={`Class ${cls} Spectacle Blind`} message={`Spectacle blind to ASME B16.48, Class ${cls}: NPS __, facing __, material __, qty __`} label={`Get a quote for Class ${cls} blinds`} />
          </div>
        </details>
      ))}
    </div>

    <H3>Before you copy these sizes to a drawing</H3>
    <Ticks items={[
      <><strong>Ring joint blinds are different.</strong> RTJ line blanks are thicker, to make room for the groove, and have their own table in ASME B16.48. Tell us the ring number.</>,
      <><strong>Two Class 150 rows are often printed wrong.</strong> Many charts online give 107 mm for the NPS 2-1/2 outside diameter and 460 mm for the NPS 16 centre distance. Neither fits the bolt circle in ASME B16.5 (139.7 mm and 539.8 mm), so we show 121 mm and 540 mm.</>,
      <><strong>The ring bore is not the pipe bore.</strong> In Class 150 and 300 it is about the pipe’s outside diameter (168 mm for NPS 6). From Class 600 up it is a little smaller. If the bore has to be flush, for example in a line that is pigged, send us the pipe schedule.</>,
      <><strong>Leave room to swing it.</strong> Measured from the pipe centre, the outer end reaches the centre distance plus half the outside diameter. That is about 660 mm for NPS 12 Class 300, so check for steelwork and other lines.</>,
      <><strong>Make parts from the drawing, not from this chart.</strong> We compared several published copies of the ASME B16.48 tables with ASME B16.5. The drawing sent with your quote is what counts.</>,
    ]} />
  </Card>
);

const example = kg(300, '12');

// What the three line blanks in ASME B16.48 are, and which one to buy.
export const LineBlankTypes = () => (
  <Card id="types" title="Figure-8 Blind, Paddle Blind or Spacer: Which One to Order">
    <P>ASME B16.48 covers three line blanks. A <strong>figure-8 blank</strong> (spectacle blind or spec blind) is the blind and the spacer in one piece. A <strong>paddle blank</strong> (paddle blind or spade) is the solid disc alone, with a handle. A <strong>paddle spacer</strong> (ring spacer) is the open ring alone, and holds the same gap when the paddle blank is out.</P>
    <Tbl
      label="Figure-8 blank, paddle blank and paddle spacer compared"
      head={['', 'Figure-8 (spectacle blind)', 'Paddle blank (spade)', 'Paddle spacer (ring spacer)']}
      rows={[
        ['What it does', 'Opens or closes the line, depending on which end is in', 'Closes the line', 'Keeps the line open and holds the gap'],
        ['Pieces to store', 'None: it stays in the joint', 'The spacer, while the blank is in', 'The blank, while the spacer is in'],
        ['How you see the position', 'The other end of the 8 is outside the flange', 'Solid handle; often marked by the site', 'Handle, usually with a hole to show that it is open'],
        ['Weight, NPS 12 Class 300', `About ${blindKg(example.figure8)} kg`, `About ${blindKg(example.paddle)} kg`, `About ${blindKg(example.spacer)} kg`],
        ['Choose it when', 'The line is isolated often and the size can still be handled', 'The line is large, or is blinded only at shutdowns', 'You order a paddle blank: buy the two as a set'],
      ]}
      note="Weights are worked out from the ASME B16.48 dimensions for carbon steel."
    />
    <P>If the pipe ends there, you need a <A to="/products/flanges/blind-flange/">blind flange</A> instead. The guide on <A to="/blogs/blind-flange-vs-spectacle-blind/">blind flange vs spectacle blind</A> shows how to decide.</P>
  </Card>
);

// How a blind order runs, for buyers who search for a supplier or manufacturer.
export const SpectacleBlindSupply = () => (
  <Card id="supplier" title="Spectacle Blind Supplier and Manufacturer in India">
    <P>Remax Forge makes spectacle blinds, paddle blanks and paddle spacers in Mumbai for refineries, chemical plants, power stations and contractors across India, and packs them for export. Shutdown orders are often long lists in mixed sizes and classes, so we quote them line by line.</P>
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <H3>What comes with the order</H3>
        <Ticks items={[
          'A dimensional drawing with the quote, for you to approve before we machine',
          'EN 10204 3.1 certificate for each heat; 3.2 with third-party inspection if you ask for it',
          'Size, class, grade and heat number marked on the web. Tell us if you want your tag number there too',
          'PMI for alloy grades, and ultrasonic test of the plate or a hardness test when your specification asks for it',
        ]} />
      </div>
      <div className="space-y-3">
        <H3>What to check with any supplier</H3>
        <Ticks items={[
          'The blind and the ring are cut from one plate, with no weld in the web unless you agreed to it',
          'The thickness is the finished one, after machining the faces, not the plate size',
          'The certificate shows the same heat number as the web',
          'The grade is right for the lowest temperature of the line, not only for the pressure',
        ]} />
      </div>
    </div>
    <H3>Copy this for your enquiry</H3>
    <OrderText
      product="Spectacle blinds for shutdown list"
      label="Put this list in the quote form"
      text={`Spectacle blinds to ASME B16.48
1) NPS 6, Class 300, RF, ASTM A516 Gr.70, qty __
2) NPS 10, Class 150, RF, ASTM A240 316L, qty __
3) NPS 14, Class 600, RTJ (ring no. __), paddle blank + spacer, material __, qty __
Tag numbers on the web: yes / no
Certificate: EN 10204 3.1 / 3.2 (inspection agency __)
NACE, impact test, PMI, UT: __
Delivery place and date needed: __`}
    />
  </Card>
);
