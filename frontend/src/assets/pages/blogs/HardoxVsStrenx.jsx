import React from 'react';
import BuyerGuide, { A, P, Tbl, Ticks, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';

// All figures are SSAB's. The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by
// SSAB. That covers Hardox only: they have not said whose structural plate they supply, or that they are an SSAB
// dealer or certified supplier, so don't say or suggest either.

const QUOTE = {
  product: 'Hardox and Strenx (Weldox) plate',
  message: 'Wear plate: Hardox __ , thickness __ mm, size __ × __ mm, quantity __. Structural plate: Strenx / Weldox __ , thickness __ mm, size __ × __ mm, quantity __. Used for: __. Delivery place: __.',
  label: 'Get a plate quote',
  note: 'The quote comes in writing, with the delivery date on it.',
};

const ORDER = `Structural plate: Strenx 700 E (old name Weldox 700 E), S690QL
Size: 12 mm × 2000 mm × 6000 mm
Quantity: 4 plates

Wear plate: Hardox 450
Size: 8 mm × 2000 mm × 6000 mm
Quantity: 10 plates

Substitutes: none / quote separately, with mill and grade named
Used for: tipper chassis and body
Certificate: mill certificate with heat number for every plate
Delivery place:`;

const sections = [
  {
    id: 'compare',
    title: 'Strenx (Weldox) and Hardox side by side',
    body: (
      <>
        <Tbl
          label="Strenx, formerly Weldox, compared with Hardox"
          head={['', 'Strenx (old name Weldox)', 'Hardox']}
          rows={[
            ['Made for', 'Parts that carry load', 'Parts that get scraped, hit or ground down'],
            ['The number means', 'Minimum yield strength in MPa', 'Rough Brinell hardness'],
            ['Common grades', '700, 900, 960, 1100, 1300', '400, 450, 500, 600'],
            ['What SSAB guarantees', 'Yield and tensile strength, and toughness in the cold', 'Hardness, and hardness in the middle of the plate'],
            ['What it is not sold on', 'Hardness', 'Yield and tensile strength, which SSAB gives as typical only'],
            ['European grade name', '700 E is S690QL and 700 F is S690QL1', 'None. It is a brand, not a standard grade.'],
            ['Typical parts', 'Chassis, subframes, booms, lifting gear', 'Tipper bodies, bucket floors, hoppers, chutes'],
          ]}
        />
        <Fig
          src="/images/guides/strenx-chassis-hardox-body-tipper.webp"
          alt="Side view of a tipper truck. The body that holds the rock is marked Hardox 450, wear steel. The chassis and subframe under it are marked Strenx 700, structural steel."
          caption="A tipper uses both: wear steel where the load slides, structural steel where the frame carries it."
        />
      </>
    ),
  },
  {
    id: 'names',
    title: 'Weldox is now called Strenx',
    body: (
      <>
        <P>SSAB renamed Weldox in 2015. If an old drawing asks for Weldox, order the Strenx grade with the same number.</P>
        <Tbl
          label="Old Weldox names and current Strenx names"
          head={['On the old drawing', 'Order today', 'Minimum yield strength']}
          rows={[
            ['Weldox 700 E', 'Strenx 700 E', '700 MPa up to 53 mm, 650 MPa above'],
            ['Weldox 700 F', 'Strenx 700 F', '700 MPa up to 53 mm, 650 MPa above'],
            ['Weldox 900', 'Strenx 900', '900 MPa class: see the data sheet for your thickness'],
            ['Weldox 960', 'Strenx 960', '960 MPa class: see the data sheet for your thickness'],
            ['Weldox 1100', 'Strenx 1100', '1100 MPa class: see the data sheet for your thickness'],
            ['Weldox 1300', 'Strenx 1300', '1300 MPa class: see the data sheet for your thickness'],
          ]}
          note="E means toughness tested at -40 °C and F means -60 °C."
        />
      </>
    ),
  },
  {
    id: 'swap',
    title: 'Can you use one in place of the other?',
    body: (
      <>
        <P>
          On paper, Hardox 450 looks like the stronger steel. Its typical yield strength is about 1250 MPa, against a 700 MPa minimum for Strenx 700. But <em>typical</em> is the word that matters. SSAB does not guarantee yield or tensile strength for Hardox, and says it suits uses that no structural standard governs.
        </P>
        <Ticks
          items={[
            <><strong>Hardox as structural steel:</strong> not where a design code applies. A designer needs a guaranteed minimum strength on the certificate, and Hardox does not come with one.</>,
            <><strong>Strenx as wear steel:</strong> not worth it. Strenx 700 is softer than Hardox 400, so it wears away sooner, and you pay for strength a lining doesn&rsquo;t need.</>,
            <><strong>Between the two:</strong> SSAB sells Hardox 500 Tuf and HiTuf as wear plate that can also carry some load, in parts no code covers.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'parts',
    title: 'Which steel for which part',
    body: (
      <>
        <Tbl
          label="Steel choice by machine part"
          head={['Part', 'Usual choice', 'Why']}
          rows={[
            ['Tipper or dumper body', 'Hardox 450', 'Rock slides over it on every trip'],
            ['Tipper chassis and subframe', 'Strenx 700 or 960', 'Carries the load. Stronger steel means thinner, lighter sections.'],
            ['Excavator bucket floor and sides', 'Hardox 450', 'Constant scraping'],
            ['Excavator boom and stick', 'Strenx 700', 'Bends and twists under load, with little scraping'],
            ['Bucket parts under the highest stress', 'Strenx 700', 'Digging force passes through them'],
            ['Hopper, chute and screen lining', 'Hardox 400 to 500', 'Sliding wear, and the frame behind it carries the load'],
            ['Lifting beams and crane parts', 'Strenx, to the design code', 'Needs a guaranteed strength'],
          ]}
          note="These follow examples SSAB has published. Your designer decides the grade and thickness."
        />
        <P>One trailer maker in SSAB&rsquo;s case studies replaced thicker mild steel in the chassis with Strenx 700 and 960, used Hardox for the body, and saved about 800 kg. That is weight the truck can carry as payload instead.</P>
      </>
    ),
  },
  {
    id: 'weld',
    title: 'Welding: preheat for each grade',
    body: (
      <>
        <P>Thin plate needs no preheat in either steel. The limit depends on the grade and the thickness of a single plate:</P>
        <Tbl
          label="Minimum preheat temperature by plate thickness"
          head={['Grade', 'No preheat', 'Then preheat to', 'Highest temperature between passes']}
          rows={[
            ['Strenx 700 E', 'Up to 30 mm', '75 °C up to 45 mm. 100 °C up to 160 mm.', '300 °C'],
            ['Strenx 700 F', 'Up to 15 mm', '50 °C up to 20 mm. 75 °C up to 45 mm. 100 °C up to 130 mm.', '300 °C'],
            ['Hardox 400', 'Up to 20 mm', '75 °C up to 45 mm. 100 °C up to 50 mm. 175 °C up to 80 mm. 200 °C up to 100 mm.', '225 °C'],
            ['Hardox 450', 'Up to 25 mm', '125 °C up to 40 mm. 150 °C up to 160 mm.', '225 °C'],
            ['Hardox 500', 'Up to 13 mm', '175 °C up to 30 mm. 200 °C up to 103 mm.', '225 °C'],
          ]}
          note="From SSAB’s tables, for a heat input of 1.7 kJ/mm or more and low-hydrogen consumables. SSAB advises adding 25 °C in humid air or below 5 °C."
        />
        <Callout title="When Hardox is welded to Strenx">
          <p>Have a welding engineer write the procedure. As a safe start, use the higher preheat of the two and the lower limit between passes.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'choose',
    title: 'Which one to order',
    body: (
      <Choose
        cards={[
          ['Order Strenx when', [
            'The part carries load and its failure would be dangerous.',
            'A design code or a customer asks for a guaranteed yield strength.',
            'You want thinner, lighter sections than mild steel allows.',
            'The old drawing says Weldox.',
          ]],
          ['Order Hardox when', [
            'The part fails by wearing thin, not by bending or breaking.',
            'Rock, sand, scrap or ore slides over it or drops on it.',
            'It is a lining, liner plate, body, bucket floor or cutting edge.',
            'You are replacing a worn plate with a harder one.',
          ]],
        ]}
      />
    ),
  },
  {
    id: 'order',
    title: 'How to write it on an order',
    body: (
      <>
        <P>List the two steels as separate lines, each with its own grade and size. Use the current name and put the old one in brackets if your drawing is old.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'Is Weldox the same as Strenx?', a: 'Yes. SSAB renamed Weldox to Strenx in 2015. Weldox 700 became Strenx 700, and the 900, 960, 1100 and 1300 grades kept their numbers too.' },
  { q: 'Is Hardox stronger than Weldox?', a: 'It is harder. Hardox 450 has a typical yield strength of about 1250 MPa, which is above Weldox 700. But Hardox strength is typical and not guaranteed, while Weldox (Strenx) is sold with a guaranteed minimum. For load-carrying parts, the guaranteed figure is the one that counts.' },
  { q: 'What is the equivalent of Weldox 700?', a: 'The European grade name is S690QL for 700 E and S690QL1 for 700 F. Other mills make plate to those grades. Compare the yield strength, the impact test temperature and the thickness limits before you accept one.' },
  { q: 'Can Hardox be welded to Strenx?', a: 'Yes, it is common in tippers and buckets. The preheat and the filler have to suit both steels, so get a welding procedure written for that joint and thickness.' },
  { q: 'Which is better for a tipper body?', a: 'Hardox 450 is the usual choice for the body, because the load slides over it. Strenx 700 or 960 is used for the chassis and subframe under it.', more: ['/product-details/hardox-450-plate/#thickness', 'See the thicknesses body builders use'] },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'Grades, sizes and how to ask for a quote.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'Plate weights, and how to compare two offers.'],
  ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'Hardness, impact test, sheet, bending and welding.'],
  ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'Size checker, thickness and flatness limits.'],
  ['/blogs/hardox-vs-ar400/', 'Hardox vs AR400, AR450 and AR500', 'Branded wear plate against plate from any mill.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'Hardness, bending and welding compared.'],
  ['/product-details/hardox-plate-delhi-ncr/', 'Hardox plate for Delhi NCR', 'Grades by job, delivery and truck rules.'],
  ['/product-details/hardox-plate-faridabad/', 'Hardox plate for Faridabad', 'Hardox 500 and 450 for machine builders and workshops.'],
  ['/product-details/hardox-plate-uae/', 'Hardox plate for the UAE', 'Which sizes fit a container, duty and papers.'],
  ['/product-details/boiler-quality-plate/', 'Boiler quality plate', 'For boilers and pressure vessels, not for wear.'],
  ['/blogs/mtc-en10204-explained/', 'EN 10204 certificates', 'What to ask for with structural plate.'],
];

const sources = [
  ['https://www.ssab.com/en/brands-and-products/strenx/weldox-became-strenx', 'SSAB, Weldox became Strenx', 'The change of name and the grade list.'],
  ['https://www.ssab.com/en-us/brands-and-products/strenx/product-offer/700/e-f', 'SSAB, Strenx 700 E/F', 'Yield strength, thickness and the S690QL names.'],
  ['https://www.ssab.com/en/support/how-to-design/wear-design/wear-design/introduction-to-wear/hardox-grades', 'SSAB, Hardox grades', 'No guaranteed yield or tensile strength, and use outside structural standards.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program/450', 'SSAB, Hardox 450', 'Typical yield strength and hardness.'],
  ['https://www.ssab.com/en/support/how-to-process/how-to-weld/preheating-and-interpass-temperature/recommended-interpass-preheating-temperature', 'SSAB, Recommended preheating temperature', 'The preheat table for both steels.'],
  ['https://www.ssab.com/en/news/2020/02/incorporating-hardox-and-strenx-steels', 'SSAB, Fesan tippers', 'Strenx in the chassis, Hardox in the body, and the weight saved.'],
  ['https://www.ssab.com/en-us/news/2019/12/taurus-mining-solutions', 'SSAB, Taurus mining buckets', 'Hardox floors with Strenx at the stress points.'],
];

const HardoxVsStrenx = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Weldox (Strenx) vs Hardox"
    h1="Weldox (Strenx) vs Hardox: Which Steel for Which Part"
    answer="Weldox, renamed Strenx in 2015, is structural steel for parts that carry load. Hardox is wear steel for parts that get scraped or hit. Strenx is graded by minimum yield strength in MPa, such as 700 or 960. Hardox is graded by Brinell hardness, such as 400, 450 or 500. Many machines use both: Strenx in the frame, Hardox on the surface."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Need Hardox or Strenx plate?', text: 'The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. For structural plate, say if S690QL from another mill will do, and ask us to name the mill on the quote. Send each grade with its thickness, plate size and quantity, and tell us what the part does.' }}
    notice="Hardox® and Strenx® are trademarks of the SSAB group of companies."
  />
);

export default HardoxVsStrenx;
