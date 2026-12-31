import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { PlateWeight, OfferCompare } from '../../components/products/PlateTools.jsx';
import { plateKg } from '../../data/plateWeight.js';

// No prices, rates or stock on this page (CLAUDE.md, "No fake prices"). SSAB's cost example is given as
// ratios only. The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by SSAB.
// They have not said they are an SSAB dealer or certified supplier, so don't say or suggest it.

const THICK = [4, 5, 6, 8, 10, 12, 15, 16, 20, 25, 30, 40, 50];
const kg = (x) => x.toLocaleString('en-US', { maximumFractionDigits: 1 });

const QUOTE = {
  product: 'Hardox plate price',
  note: 'The quote comes in writing, with the delivery date on it.',
  message: 'Grade: Hardox __ only / any mill in the same hardness range. Thickness __ mm, plate size __ × __ mm, quantity __. Full plates or cut to drawing: __. Certificate: mill certificate with heat number. Delivery place: __. Needed by: __.',
  label: 'Get a written plate price',
};

const ORDER = `Hardox 450 plate, 10 mm × 2000 mm × 6000 mm: 5 plates (about 4,710 kg)
Hardox 500 plate, 20 mm, cut to drawing no. __: 12 pieces

Brand: Hardox only / also quote another mill at 425 to 475 HBW, and name the mill
Certificate: mill certificate with heat number and measured hardness
Please show separately: plate, cutting, testing, freight, GST or other tax, duty
Weight charged: theoretical / weighbridge
Delivery place:
Needed by:`;

const sections = [
  {
    id: 'formula',
    title: 'How to work out the price of a plate',
    body: (
      <>
        <P>Sellers quote wear plate by the kilogram, so start with the weight:</P>
        <div className="max-w-3xl rounded-lg bg-slate-100 p-5 text-[#0F172A]">
          <p className="font-bold">Weight in kg = thickness (mm) × width (m) × length (m) × 7.85</p>
          <p className="mt-2">Price = weight × the rate you are quoted, plus cutting, testing, freight and tax</p>
        </div>
        <P>Example: a 10 mm plate, 2 m wide and 6 m long, weighs 10 × 2 × 6 × 7.85 = {kg(plateKg(10, 2000, 6000))} kg. Multiply that by the rate on your quote to check the seller&rsquo;s figure.</P>
        <PlateWeight />
      </>
    ),
  },
  {
    id: 'weight',
    title: 'Hardox plate weight chart',
    body: (
      <>
        <Tbl
          label="Weight of Hardox and other steel wear plate by thickness"
          head={['Thickness', 'Weight per m²', 'One plate, 2000 × 6000 mm', 'Weight per sq ft']}
          rows={THICK.map((t) => [`${t} mm (${(t / 25.4).toFixed(2)}\u00a0in)`, `${kg(t * 7.85)} kg`, `${kg(plateKg(t, 2000, 6000))} kg`, `${(t * 1.6078).toFixed(1)} lb`])}
          note="Steel is taken as 7,850 kg per cubic metre. The plate size is an example. Real plates vary a little in thickness, so ask if you will be charged on theoretical or weighed kilograms. For inch sizes, plate weighs about 40.8 lb per sq ft for each inch of thickness."
        />
      </>
    ),
  },
  {
    id: 'factors',
    title: 'What makes the rate go up or down',
    body: (
      <>
        <Tbl
          label="What changes the price of Hardox plate"
          head={['Factor', 'Why it changes the price', 'What you can do']}
          rows={[
            ['Grade', 'Harder and tougher grades cost more to make.', 'Ask for 450 and 500 side by side, then compare cost per month.'],
            ['Brand', 'Hardox is one maker’s brand. Plate from other mills in the same hardness range can cost less.', 'Ask for both, with the mill named.'],
            ['Thickness', 'Very thin and very thick plate is rolled less often.', 'Ask if the next standard thickness is cheaper.'],
            ['Full plate or cut pieces', 'Cutting is charged, and so is the offcut in many cases.', 'Send all parts together so they can be nested on one plate.'],
            ['Quantity', 'Small lots carry the same paperwork and loading cost.', 'Combine sites or months into one order.'],
            ['Certificates and tests', 'Extra tests and outside inspection cost money and time.', 'A mill certificate is enough for most wear parts.'],
            ['Freight', 'Plate is heavy, so distance matters.', 'Give the delivery place on the first message.'],
            ['Tax and duty', 'India has had a safeguard duty on many flat steel imports since 2025. If it applies depends on the product and its import price.', 'Ask which duties are already in the rate.'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'minimum',
    title: 'Minimum order: full plates or cut pieces?',
    body: (
      <>
        <P>There is no standard minimum for Hardox. It depends on whether you take the plate as it comes from the mill or want pieces cut from it.</P>
        <Ticks
          items={[
            <><strong>Full plates</strong> give the lowest rate per kg. One 10 mm plate of 2 m × 6 m is already close to a tonne.</>,
            <><strong>Cut pieces</strong> suit repairs. You pay for the pieces, the cutting and often the leftover. Ask who keeps the offcut.</>,
            <><strong>Larger orders</strong> are worth splitting into deliveries, so that you get the volume rate without filling your yard.</>,
            <><strong>Sizes rolled for you</strong> have a minimum at the mill. For plate up to 60&nbsp;mm thick, SSAB starts at 2.5&nbsp;tonnes of one size. <A to="/product-details/hardox-plate-sizes/#stock">See the mill&rsquo;s rules</A>.</>,
          ]}
        />
        <P>Send the exact size and quantity you need, even if it is one plate, and ask if a minimum applies.</P>
      </>
    ),
  },
  {
    id: 'compare',
    title: 'Why the cheapest plate can cost you more',
    body: (
      <>
        <P>
          The plate is only part of the bill. Every change also costs labour and lost production. In an example SSAB published for quarry linings, Hardox 500 cost about <strong>21% more</strong> than AR 400 once fitted, but about <strong>40% less per day</strong>, because it lasted twice as long.
        </P>
        <P>SSAB makes Hardox, so don&rsquo;t take that as a promise. Put your own numbers in:</P>
        <OfferCompare />
        <H3>Cost per tonne moved</H3>
        <P>
          Mines and quarries often use this figure instead. Add plate, fitting and downtime for one lining, then divide by the tonnes that passed over it before it wore out. The plate with the lower cost per tonne is the better buy, even if its rate per kg is higher.
        </P>
      </>
    ),
  },
  {
    id: 'quote',
    title: 'What to check on a Hardox quote',
    body: (
      <>
        <Fig src="/images/wear-plate-stacks.webp" width={1100} height={550} alt="Stacks of wear plate in a steel warehouse" caption="Plate from different mills looks the same in a stack. The marking and the certificate tell you what you are buying." />
        <Ticks
          items={[
            <><strong>The mill&rsquo;s name.</strong> &ldquo;Hardox&rdquo; should mean SSAB. &ldquo;Hardox equivalent&rdquo; means another mill, so ask which one.</>,
            <><strong>The hardness range,</strong> not only &ldquo;450 grade&rdquo;.</>,
            <><strong>Theoretical or actual weight,</strong> because that decides how many kilograms you pay for.</>,
            <><strong>Cutting, testing and freight</strong> as separate lines.</>,
            <><strong>GST or other tax</strong> as a separate line, so that you can compare the plate price.</>,
            <><strong>How long the price is valid.</strong> Steel rates move, and an old quote may not be honoured.</>,
          ]}
        />
        <Callout title="If the rate looks too good">
          <p>In 2025 SSAB warned that fake plate with false certificates was being sold in India under the Hardox name. Ask every seller to name the mill on the quote. The Hardox plate we supply is made by SSAB and comes with SSAB&rsquo;s certificate. <A to="/blogs/hardox-vs-ar400/">See how to check the plate that arrives</A>.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'order',
    title: 'Copy this price enquiry',
    body: (
      <>
        <P>Send the same text to each seller, so that every quote answers the same question.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the price of Hardox plate per kg?', a: 'It changes with the grade, thickness, quantity and stock, so any figure on a web page is soon out of date. Send the grade, size and quantity, and you get a written price.' },
  { q: 'How do I calculate the weight of a Hardox plate?', a: 'Multiply thickness in mm by width in metres, by length in metres, by 7.85. A 10 mm plate of 2 m × 6 m weighs 942 kg.' },
  { q: 'Is Hardox 500 more expensive than Hardox 400?', a: 'Harder grades usually cost more per kg. They can still cost less over time if they last longer. Compare the full cost of one lining, divided by the months or tonnes it lasts.' },
  { q: 'Is there a minimum order for Hardox plate?', a: 'It depends on the grade, the thickness and whether you want full plates or cut pieces. Give the exact size and quantity, and the quote will say if a minimum applies.' },
  { q: 'Is AR400 cheaper than Hardox?', a: 'Often, per kg. But AR400 is a general name and quality varies between mills, so compare the hardness on the certificate and the wear life, not only the rate.', more: ['/blogs/hardox-vs-ar400/', 'Compare Hardox with AR400, AR450 and AR500'] },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'Grades, sizes and technical data.'],
  ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'Hardness, impact test, sheet, bending and welding.'],
  ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'Size checker, thickness and flatness limits.'],
  ['/blogs/hardox-vs-ar400/', 'Hardox vs AR400, AR450 and AR500', 'When the cheaper plate is good enough.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'Which grade to price.'],
  ['/blogs/hardox-vs-weldox-strenx/', 'Weldox (Strenx) vs Hardox', 'If the part carries load as well.'],
  ['/product-details/hardox-plate-delhi-ncr/', 'Hardox plate for Delhi NCR', 'Grades by job, delivery and truck rules.'],
  ['/product-details/hardox-plate-faridabad/', 'Hardox plate for Faridabad', 'Hardox 500 and 450 for machine builders and workshops.'],
  ['/product-details/hardox-plate-uae/', 'Hardox plate for the UAE', 'Which sizes fit a container, duty and papers.'],
  ['/tech-info/weight-chart/', 'Steel weight formulas', 'Pipe, bar, sheet and other shapes.'],
  ['/product-details/boiler-quality-plate/', 'Boiler quality plate', 'Plate for boilers and pressure vessels.'],
];

const sources = [
  ['https://www.ssab.com/en/news/2025/03/hardox-500-unearths-its-wear-savings-for-stationary-equipment-in-quarries-and-mines', 'SSAB, Hardox 500 in quarries and mines', 'The cost and wear life example.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program', 'SSAB, Hardox product program', 'Grades and hardness.'],
  ['https://www.prnewswire.com/in/news-releases/steelmaker-ssab-the-manufacturer-of-hardox-wear-plate-cracks-down-on-trademark-infringement-in-india-302458958.html', 'SSAB press release, 27 May 2025', 'The warning about fake plate and certificates in India.'],
  ['https://www.business-standard.com/economy/news/govt-imposes-up-to-12-safeguard-duty-on-steel-flat-product-imports-125123100448_1.html', 'Business Standard, 31 December 2025', 'India’s safeguard duty on flat steel imports.'],
];

const HardoxPlatePrice = () => (
  <BuyerGuide
    crumbs={[['/product-details/hardox-plate/', 'Hardox Plate']]}
    crumb="Price"
    h1="Hardox Plate Price: How It Is Worked Out"
    answer="Hardox plate is priced by weight. The plate’s weight in kg times the rate per kg gives the plate cost, and then cutting, testing, freight and tax are added. The rate changes with grade, thickness, quantity and stock, so price lists go out of date fast. A 10 mm plate weighs 78.5 kg per square metre. Send the grade, size and quantity to get a written price."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Get a price for SSAB Hardox plate', text: 'The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. Send the grade, thickness, size, quantity and delivery place, and say if you want full plates or cut pieces.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default HardoxPlatePrice;
