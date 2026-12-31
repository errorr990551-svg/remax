import React from 'react';
import BuyerGuide, { A, P, Tbl, Ticks, Choose, OrderText } from '../../components/common/BuyerGuide.jsx';
import { plateKg } from '../../data/plateWeight.js';

// All Hardox figures are SSAB's. The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by
// SSAB. That covers Hardox only, not Strenx or AR plate, and they have not said they are an SSAB dealer.
// The full comparisons with Weldox (Strenx) and AR400 have their own pages: keep the two sections here short.

const kg = (x) => Math.round(x).toLocaleString('en-US');

const QUOTE = {
  product: 'Hardox 400 or Hardox 450 plate',
  message: 'Grade: Hardox 400 / Hardox 450 / quote both. Thickness __ mm, size __ × __ mm, quantity __. Bent, welded or bolted: __. Used for: __. Delivery place: __. Needed by: __.',
  label: 'Get a quote for 400 and 450',
  note: 'The quote comes in writing, with the delivery date on it.',
};

const ORDER = `Please quote both grades, SSAB Hardox only:
Option A: Hardox 400, 12 mm × 2000 mm × 6000 mm: 6 plates
Option B: Hardox 450, 10 mm × 2000 mm × 6000 mm: 6 plates

Used for: hopper lining, stone up to 100 mm
Plates will be: bent / welded / bolted
Certificate: from SSAB, with the plate number marked on every plate
Delivery place:
Needed by:`;

const sections = [
  {
    id: 'compare',
    title: 'Hardox 400 and Hardox 450 side by side',
    body: (
      <>
        <Tbl
          label="Hardox 400 compared with Hardox 450"
          head={['', 'Hardox 400', 'Hardox 450']}
          rows={[
            ['Hardness', '370 to 430 HBW', '425 to 475 HBW up to 80 mm'],
            ['Plate thickness SSAB makes', '4 to 130 mm', '3.2 to 160 mm'],
            ['Sheet thickness', '2 to 8 mm', '0.8 to 8 mm'],
            ['Typical yield strength', '1100 MPa', '1250 MPa'],
            ['Typical impact energy at -40 °C', '45 J', '50 J'],
            ['Highest carbon content', '0.32%', '0.26%'],
            ['Welds without preheat up to', '20 mm', '25 mm'],
            ['Smallest punch radius, 10 mm plate, across', '30 mm', '35 mm'],
            ['Smallest punch radius, 10 mm plate, along', '40 mm', '45 mm'],
          ]}
          note="From SSAB’s data sheets. SSAB guarantees the hardness. Strength and impact figures are typical. Across means that the bend line crosses the rolling direction."
        />
        <P>One line surprises many buyers: 450 is harder, but it is <em>not</em> harder to weld. It has less carbon, so it can be welded without preheat in thicker plate than 400.</P>
      </>
    ),
  },
  {
    id: 'choose',
    title: 'Which one should you buy?',
    body: (
      <>
        <Choose cards={[
          ['Choose Hardox 400 when', [
            'The part has many holes, threads or machined faces.',
            'It has tight bends and the press is already near its limit.',
            'Wear is light, and the plate is there mainly for its toughness.',
          ]],
          ['Choose Hardox 450 when', [
            'The plate is scraped every day: tipper bodies, buckets, hoppers.',
            'You want a thinner, lighter body with the same life.',
            'You weld plate of 20 to 25 mm and want to skip the preheat.',
          ]],
        ]} />
        <P>If neither is hard enough and the plate is bolted on, look at Hardox 500. See <A to="/product-details/hardox-plate/#uses">which grade suits which wear</A>.</P>
      </>
    ),
  },
  {
    id: 'life',
    title: 'How much longer does Hardox 450 last?',
    body: (
      <>
        <P><strong>In a cost example SSAB published for quarry linings, plate at 450 HBW lasted about 40% longer than plate at 400 HBW.</strong> SSAB makes the plate, so take that as a guide. Your own gain depends on the stone, its size and how it moves.</P>
        <Ticks items={[
          <><strong>Sliding sand and small stone:</strong> the harder plate shows its advantage most clearly.</>,
          <><strong>Large rock that drops:</strong> the difference is smaller, because dents and cracks matter as much as wear.</>,
          <><strong>Not sure?</strong> Line half the area with each grade and measure the thickness after a month.</>,
        ]} />
      </>
    ),
  },
  {
    id: 'weight',
    title: 'Can you go thinner with 450?',
    body: (
      <>
        <P>Often. A plate of 2 m × 6 m weighs {kg(plateKg(8, 2000, 6000))} kg at 8 mm and {kg(plateKg(6, 2000, 6000))} kg at 6 mm. That is 25% less steel to buy, and on a tipper body the truck can carry that weight as load instead.</P>
        <P>Ask the body builder to check for dents before you go thinner. A thin plate wears as slowly as a thick one of the same grade, but there is less of it to wear.</P>
      </>
    ),
  },
  {
    id: 'weldox',
    title: 'Hardox vs Weldox',
    body: (
      <>
        <P><strong>Hardox resists wear. Weldox carries load.</strong> SSAB renamed Weldox to Strenx in 2015. Its number is the minimum yield strength in MPa, so Weldox 700 is now Strenx 700. The number in Hardox is the rough Brinell hardness.</P>
        <P>A tipper uses both: Hardox for the body, Strenx for the chassis. Do not swap one for the other. SSAB does not guarantee the strength of Hardox, and Strenx 700 is softer than Hardox 400, so it wears away sooner. The <A to="/blogs/hardox-vs-weldox-strenx/">full comparison of Weldox (Strenx) and Hardox</A> has the grade names, parts and preheat.</P>
      </>
    ),
  },
  {
    id: 'ar400',
    title: 'Hardox 400 vs AR400',
    body: (
      <>
        <P><strong>AR400 is a general name that any mill can use. Hardox 400 is one maker’s plate with published limits.</strong> There is no ASTM standard behind AR400, and mills sell it with a hardness anywhere from about 360 to 440 HBW.</P>
        <P>AR400 can be the right buy for light wear. Ask for the mill’s name and the hardness measured on your heat, and compare those with 370 to 430 HBW. See <A to="/blogs/hardox-vs-ar400/">Hardox vs AR400, AR450 and AR500</A> for wear tests and the wording to use on the order.</P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'Ask for both prices',
    body: (
      <>
        <P>The simplest way to decide is to have both grades quoted for the same job. Change the sizes and send this:</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the difference between Hardox 400 and Hardox 450?', a: 'Hardox 400 has 370 to 430 HBW and Hardox 450 has 425 to 475 HBW. The 450 wears more slowly and welds without preheat up to 25 mm. The 400 bends to a smaller radius and is easier to drill and machine.' },
  { q: 'Is Hardox 450 more brittle than Hardox 400?', a: 'No. SSAB gives a typical impact energy of 50 J at -40 °C for Hardox 450 and 45 J for Hardox 400. These are typical values, so order an impact test if your part needs a guaranteed figure.' },
  { q: 'What electrode is used for Hardox 400 and 450?', a: 'A soft, low-hydrogen one, such as AWS E7018, or ER70S-6 wire for gas-shielded welding. The weld is softer than the plate, which lowers the risk of cracks.' },
  { q: 'What temperature can Hardox 400 and 450 take?', a: 'Up to about 250 °C. Above that they lose hardness, and it does not come back. For hot material at 300 to 500 °C, SSAB makes Hardox HiTemp.' },
  { q: 'Is Hardox 400 cheaper than Hardox 450?', a: 'Per kg the gap is usually small, and it changes with the thickness and quantity. Compare the cost per month of use, or ask for both in one quote.', more: ['/product-details/hardox-plate-price/', 'See what the price of Hardox plate depends on'] },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'All grades, weights and how to order.'],
  ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'Hardness, impact test, sheet, bending and welding.'],
  ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'Check any size against what SSAB makes.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'Weight chart and what moves the rate.'],
  ['/product-details/hardox-plate-delhi-ncr/', 'Hardox plate for Delhi NCR', 'Grades by job, delivery and truck rules.'],
  ['/product-details/hardox-plate-faridabad/', 'Hardox plate for Faridabad', 'For bucket makers, body builders and workshops.'],
];

const sources = [
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program/400', 'SSAB, Hardox 400', 'Hardness, thickness, carbon and typical strength.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program/450', 'SSAB, Hardox 450', 'The same for 450, and the 250 °C limit.'],
  ['https://www.ssab.com/-/media/files/en/hardox/bending-hardox-wear-plate-105-en-v3-2024.pdf', 'SSAB, Bending Hardox (PDF)', 'Punch radius.'],
  ['https://www.ssab.com/en/support/how-to-process/how-to-weld/preheating-and-interpass-temperature/recommended-interpass-preheating-temperature', 'SSAB, Recommended preheating temperature', 'Preheat by grade and thickness.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox_on_site_in_quarry_open_pit_mine-121-v5-2023.pdf', 'SSAB, Hardox in quarries and open-pit mines (PDF)', 'The wear life example for quarry linings.'],
  ['https://www.ssab.com/en-gb/brands-and-products/hardox/product-program/hitemp', 'SSAB, Hardox HiTemp', 'Temperature range.'],
];

const Hardox400Vs450 = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Hardox 400 vs 450"
    h1="Hardox 400 vs Hardox 450: Which Wear Plate to Buy"
    answer="Hardox 450 is harder and lasts longer, and it welds without preheat in thicker plate. Hardox 400 bends to a tighter radius and is easier to drill. For tipper bodies, buckets and hoppers, most buyers start with 450. This guide also explains how Hardox differs from Weldox and from AR400."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-31', '31 December 2026']}
    closing={{ title: 'Need Hardox 400 or 450 plate?', text: 'The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. Send the thickness, size and quantity, and ask for both grades if you are still deciding.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default Hardox400Vs450;
