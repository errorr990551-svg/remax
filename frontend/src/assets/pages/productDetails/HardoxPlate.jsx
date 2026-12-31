import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { plateKg } from '../../data/plateWeight.js';
import { HARDOX } from '../../data/hardoxSizes.js';

// The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by SSAB.
// They have not said they are an SSAB dealer or certified supplier, so the page must not say or suggest it.
// Also not confirmed (see FACTS.md): which grades they supply, cutting, minimum order, inspection, and delivery to any pin code.
// SSAB's trademark rules: never "Hardox type", "Hardox-like" or "Hardox equivalent" for our plate, and keep the trademark line.
// TODO (owner): once you confirm which grades and thicknesses you keep or can order, say so in the "grades" section.

const kg = (x) => Math.round(x).toLocaleString('en-US');
const MAIN = ['400', '450', '500', '600'];
const THICK = [5, 6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60];
const madeIn = (t) => MAIN.filter((g) => t >= HARDOX[g].plate.min && t <= HARDOX[g].plate.max).join(', ');
const preheat = (g, t) => {
  const step = HARDOX[g].preheat.find(([max]) => t <= max);
  return step ? (step[1] ? `${step[1]} °C` : 'None') : 'Ask SSAB';
};

const QUOTE = {
  product: 'Hardox plate',
  message: 'Grade: Hardox __. Thickness __ mm, size __ × __ mm, quantity __. Full plates or cut to drawing: __. Used for: __. Delivery place: __. Needed by: __.',
  label: 'Get a Hardox plate quote',
  note: 'The quote comes in writing, with the delivery date on it.',
};

const ORDER = `Hardox 450 plate, 10 mm × 2000 mm × 6000 mm: 5 plates (about ${kg(plateKg(10, 2000, 6000) * 5)} kg)
Hardox 500 plate, 20 mm, to drawing no. __: 12 pieces

Brand: SSAB Hardox only
Certificate: from SSAB, with the plate number marked on every piece
Used for: hopper liner / bucket / tipper body / __
Delivery place:
Unloading: crane / forklift, __ tonnes
Please show separately: plate, cutting, freight, GST
Needed by:`;

const USE = {
  400: 'Parts that need a lot of drilling or bending, with lighter wear',
  450: 'Tipper bodies, buckets, hoppers and most welded parts. The usual first choice.',
  500: 'Liners and wear strips that stone or ore slides over all day',
  600: 'Small bolted-on parts under the hardest sliding wear. It does not like heavy blows.',
};

const sections = [
  {
    id: 'grades',
    title: 'Hardox 400, 450, 500 and 600 compared',
    body: (
      <>
        <P><strong>If you are not sure, start with Hardox 450.</strong> It is harder than 400, and it can still be bent and welded without much trouble. Move up to 500 when the plate is bolted on and only gets scraped.</P>
        <Tbl
          label="Hardox grades compared: hardness, thickness, size, welding and use"
          head={['Grade', 'Hardness (HBW)', 'Plate thickness', 'Widest plate', 'No preheat up to', 'Choose it for']}
          rows={MAIN.map((g) => {
            const h = HARDOX[g];
            const free = h.preheat.find(([, c]) => c === 0);
            return [`Hardox ${g}`, h.hbw[0][1], `${h.plate.min} to ${h.plate.max} mm`, `${h.plate.w.toLocaleString('en-US')} mm`, free ? `${free[0]} mm` : 'Always preheat', USE[g]];
          })}
          note="SSAB’s figures. Thick plate has a wider hardness range. The welding limit is the thickness of a single plate in normal, dry conditions. Name the grade on the form, and the quote will say if we can supply it."
        />
        <Fig src="/images/wear-plate-stacks.webp" width={1100} height={550} alt="Stacks of wear plate in a steel warehouse" caption="The grades look alike in a stack. The stamp and the certificate tell you which one you have." />
        <Ticks items={[
          <><A to="/product-details/hardox-450-plate/">Hardox 450 plate</A>: hardness by thickness, impact test, bend radius and thin sheet.</>,
          <><A to="/blogs/hardox-400-vs-450/">Hardox 400 vs 450</A>, with notes on Weldox and AR400.</>,
        ]} />
      </>
    ),
  },
  {
    id: 'uses',
    title: 'Which grade for which wear?',
    body: (
      <>
        <P>Look at what touches the plate, not at the name of the machine. The same crusher can need two grades.</P>
        <Tbl
          label="Hardox grade by type of wear"
          head={['What happens to the plate', 'Where you see it', 'Grades to look at']}
          rows={[
            ['Sand, coal, grain or ore slides along it', 'Chutes, hopper sides, conveyor skirts, screw conveyors', '500 or 600'],
            ['Stone drops on it, then slides', 'Tipper floors, loader buckets, feeder pans', '450 or 500 Tuf'],
            ['It is bent, rolled or welded into a shape', 'Tipper and mixer bodies, bins, containers', '400 or 450'],
            ['It cuts or digs', 'Bucket lips, side cutters, blades, wear strips', '500 or 600'],
            ['It works at 300 to 500 °C', 'Clinker coolers, dryers, slag handling', 'HiTemp'],
            ['It is wet and slightly acidic', 'Refuse trucks and recycling plants', 'HiAce'],
          ]}
          note="From SSAB’s guides for quarries, road building and recycling. They are a starting point: the size of the stone and the height it falls from matter too."
        />
        <P>Hardox 400 to 600 lose hardness for good above about 250 °C. For boilers and pressure vessels you need a different steel: see <A to="/product-details/boiler-quality-plate/">boiler quality plate</A>.</P>
      </>
    ),
  },
  {
    id: 'sizes',
    title: 'Hardox plate thickness, size and weight',
    body: (
      <>
        <P><strong>A 10 mm Hardox plate weighs 78.5 kg per square metre, so a plate of 2 m × 6 m is {kg(plateKg(10, 2000, 6000))} kg.</strong> SSAB makes Hardox plate from 3.2 to 160 mm thick, up to 3,350 mm wide and 14,630 mm long, depending on the grade.</P>
        <Tbl
          label="Hardox plate weight by thickness and the grades made in it"
          head={['Thickness', 'Weight per m²', 'One plate, 2,000 × 6,000 mm', 'Hardox grades SSAB makes in it']}
          rows={THICK.map((t) => [`${t} mm`, `${(t * 7.85).toFixed(1)} kg`, `${kg(plateKg(t, 2000, 6000))} kg`, madeIn(t)])}
          note="Steel at 7,850 kg per cubic metre. What the mill makes is more than any seller has at one time, so send the exact size."
        />
        <P>You can <A to="/product-details/hardox-plate-sizes/#check">check your own size here</A>. It also shows the flatness and thickness limits.</P>
      </>
    ),
  },
  {
    id: 'workshop',
    title: 'Welding, cutting and bending',
    body: (
      <>
        <Tbl
          label="Minimum preheat for welding Hardox by plate thickness"
          head={['Thickness of one plate', 'Hardox 400', 'Hardox 450', 'Hardox 500', 'Hardox 600']}
          rows={[10, 16, 20, 25, 30, 40, 50].map((t) => [`${t} mm`, ...MAIN.map((g) => preheat(g, t))])}
          note="SSAB’s minimum for a single plate. Add 25 °C in damp air or below 5 °C. Ask SSAB means that its table stops before this thickness."
        />
        <Ticks items={[
          <><strong>Welding.</strong> Use low-hydrogen electrodes or wire. If the two plates differ in thickness or grade, follow the higher preheat.</>,
          <><strong>Cutting.</strong> Laser, plasma, gas and water jet all work. Thick plate can crack at a gas-cut edge, so warm it first.</>,
          <><strong>Bending.</strong> For 10 mm plate, the smallest punch radius across the rolling direction is 30 mm for Hardox 400, 35 mm for 450 and 40 mm for 500.</>,
          <><strong>Cut pieces.</strong> Send the drawing and quantity, and the quote will say if we can supply the plate cut.</>,
        ]} />
      </>
    ),
  },
  {
    id: 'price',
    title: 'What does the price of Hardox plate depend on?',
    body: (
      <>
        <P>Plate is priced by weight, so the first step is the weight from the table above. These points then move the rate:</P>
        <Ticks items={[
          <><strong>Grade.</strong> Harder and tougher grades cost more per kg, but they can cost less per month of use.</>,
          <><strong>Thickness.</strong> Very thin and very thick plate is rolled less often.</>,
          <><strong>Full plates or pieces.</strong> Cutting is charged, and often the leftover steel too.</>,
          <><strong>Quantity and place.</strong> One larger order carries less freight per kg than three small ones.</>,
        ]} />
        <P>See <A to="/product-details/hardox-plate-price/">how Hardox plate is priced</A> for a weight calculator and a tool that compares two offers.</P>
      </>
    ),
  },
  {
    id: 'genuine',
    title: 'How to check that the plate is genuine',
    body: (
      <>
        <P>In 2025 SSAB warned that fake plate was being sold in India under the Hardox name. Do these checks when the plate arrives, whoever you buy from.</P>
        <Steps items={[
          'Find the stamp. SSAB stamps the grade and a plate number into the steel. Plate of 5 mm or less is marked in ink or paint instead.',
          'Compare the plate number with the one on SSAB’s certificate. They must match.',
          'Do not trust the paint alone. Primed Hardox is normally red with white lettering, and anyone can copy that.',
          'Check cut pieces too. The stamp can stay on the leftover steel, so ask for the plate number on every piece.',
        ]} />
        <Callout title="Our plate">
          <p>The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate (EN 10204 3.1). Check it the same way.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'delivery',
    title: 'Where we send Hardox plate',
    body: (
      <>
        <P>Plate goes out from Mumbai. Give the delivery place with your first message, so that the quote covers the freight and the delivery date.</P>
        <Ticks items={[
          <><A to="/product-details/hardox-plate-delhi-ncr/">Hardox plate for Delhi NCR</A>: crusher liners, winter stop orders and truck rules.</>,
          <><A to="/product-details/hardox-plate-faridabad/">Hardox plate for Faridabad</A>: Hardox 500 and 450 for machine builders and workshops.</>,
          <><A to="/product-details/hardox-plate-uae/">Hardox plate for the UAE</A>: container sizes, duty and papers.</>,
        ]} />
      </>
    ),
  },
  {
    id: 'order',
    title: 'Copy this enquiry',
    body: (
      <>
        <P>Change the grade, sizes and place. If you do not know the grade, say what the part does and what wears it.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'Is your Hardox plate made by SSAB?', a: 'Yes. The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. The plate number on the certificate matches the number marked on the plate, so you can check it when it arrives.' },
  { q: 'What is the difference between Hardox 450 and Hardox 500?', a: 'Hardox 450 is 425 to 475 HBW, and Hardox 500 is 470 to 530 HBW up to 32 mm thick. Hardox 500 resists sliding wear better. Hardox 450 bends more easily, needs less preheat and is the safer choice where there are hard knocks.' },
  { q: 'Does Hardox plate need preheating before welding?', a: 'It depends on the grade and the thickness of a single plate. SSAB asks for no preheat on Hardox 400 up to 20 mm, 450 up to 25 mm and 500 up to 13 mm. Thicker plates need 75 to 200 °C.' },
  { q: 'What is the difference between Hardox and AR400 or AR500 plate?', a: 'AR400 and AR500 are general names that any mill can use, and there is no single standard behind them. Hardox is SSAB’s brand, with published hardness ranges, for example 370 to 430 HBW for Hardox 400.', more: ['/blogs/hardox-vs-ar400/', 'Compare Hardox and AR plate'] },
  { q: 'Can I get Hardox 450 as round bar?', a: 'SSAB lists Hardox round bar in 400 (40 to 100 mm diameter) and 500 (40 to 160 mm), not in 450. We supply Hardox plate. If your drawing asks for a Hardox 450 pin or shaft, ask the designer whether 400 or 500 bar will do.' },
  { q: 'What is the maximum thickness of Hardox 450?', a: 'SSAB makes Hardox 450 plate from 3.2 to 160 mm. What can be supplied in India at a given time is less than that, so send the thickness and size you need.' },
  { q: 'Is there a minimum order for Hardox plate?', a: 'Send the exact size and quantity, even for one plate, and the quote will say if a minimum applies. A plate of 10 mm × 2 m × 6 m already weighs 942 kg.' },
];

const related = [
  ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'Hardness, impact test, sheet, bending and welding.'],
  ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'Size checker, thickness and flatness limits.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'Weight chart, calculator and what moves the rate.'],
  ['/blogs/hardox-vs-ar400/', 'Hardox vs AR400, AR450 and AR500', 'When a cheaper plate will do, and how to spot a fake.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'The two grades most buyers choose between.'],
  ['/blogs/hardox-vs-weldox-strenx/', 'Weldox (Strenx) vs Hardox', 'For frames and other parts that carry load.'],
];

const sources = [
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program', 'SSAB, Hardox product program', 'Grades, hardness, thickness range and plate sizes.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program/round-bars', 'SSAB, Hardox round bars', 'The grades and diameters made as bar.'],
  ['https://www.ssab.com/en/support/how-to-process/how-to-weld/preheating-and-interpass-temperature/recommended-interpass-preheating-temperature', 'SSAB, Recommended preheating temperature', 'Preheat by grade and thickness.'],
  ['https://www.ssab.com/-/media/files/en/hardox/bending-hardox-wear-plate-105-en-v3-2024.pdf', 'SSAB, Bending Hardox (PDF)', 'Punch radius.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox_on_site_in_quarry_open_pit_mine-121-v5-2023.pdf', 'SSAB, Hardox in quarries and open-pit mines (PDF)', 'Grades for hoppers, chutes, tipper bodies and buckets.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox-wear-plate-in-roadbuilding-120v62025.pdf', 'SSAB, Hardox in road building (PDF)', 'Grades for asphalt plants and concrete mixers.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox-wear-plate-in-waste-and-recycling-119v42025.pdf', 'SSAB, Hardox in waste and recycling (PDF)', 'Grades for containers and shredders.'],
  ['https://www.ssab.com/en-gb/brands-and-products/hardox/product-program/hitemp', 'SSAB, Hardox HiTemp', 'Temperature range and uses.'],
  ['https://www.ssab.com/en-us/brands-and-products/hardox/product-program/hiace', 'SSAB, Hardox HiAce', 'Wear together with acid.'],
  ['https://www.ssab.com/en-us/-/media/files/en/hardox/155--en--hardox-guarantees--v4--2024.pdf?m=20241024110822', 'SSAB, Hardox Guarantees (PDF)', 'Stamping, paint and certificate.'],
];

const HardoxPlate = () => (
  <BuyerGuide
    crumbs={[]}
    crumb="Hardox Plate"
    h1="Hardox Plate Supplier in India: Hardox 400, 450 and 500"
    answer="Remax supplies Hardox wear plate made by SSAB, sent from Mumbai with SSAB’s certificate. Compare the grades, find the weight of your plate and see what the price depends on. Then send your size for a written quote."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-31', '31 December 2026']}
    closing={{ title: 'Send your Hardox size', text: 'Give the grade, thickness, plate size, quantity and delivery place. You can attach a cutting drawing to the form.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default HardoxPlate;
