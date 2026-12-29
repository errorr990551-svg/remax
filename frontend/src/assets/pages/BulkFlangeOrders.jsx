import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Callout, Fig, OrderText } from '../components/common/BuyerGuide.jsx';
import FlangeMarkingVideo from '../components/products/flanges/FlangeMarkingVideo.jsx';
import FlangeListBuilder from '../components/products/flanges/FlangeListBuilder.jsx';
import { flangeWeight, kgText } from '../data/flangeWeight.js';

// Supply range: only what the flange, standards and materials pages already state (content-plan/FACTS.md).
// No minimum order, stock, lead time or price is given: the owner has not confirmed any.

const SIZES = ['2', '3', '4', '6', '8', '10', '12', '16', '20', '24'];
const w = (type, cls, nps) => kgText(flangeWeight({ type, cls, nps, sch: cls === '600' ? '80' : '40' }));

const QUOTE = {
  product: 'Bulk flange order',
  message: 'Paste your flange list below. One line per item: type, size, class, facing, schedule, material, quantity.\n1. \n2. \n3. \nCertificate: EN 10204 3.1\nDelivery place and Incoterm: \nNeeded by: ',
  label: 'Send your flange list',
};

const TEMPLATE = `BULK FLANGE ENQUIRY
Project:
Delivery place and Incoterm:
Needed by:

1. Weld neck, NPS 6, Class 300, RF, Sch 40, ASTM A105N, ASME B16.5: 120 pcs
2. Blind, NPS 6, Class 300, RF, ASTM A105N, ASME B16.5: 40 pcs
3. Slip on, NPS 4, Class 150, RF, ASTM A182 F316L, ASME B16.5: 300 pcs
4. Socket weld, NPS 1, Class 600, RF, Sch 80, ASTM A105N, ASME B16.5: 250 pcs

For the whole order
Certificate: EN 10204 3.1, heat number on every flange
Third-party inspection: none / agency and what they must witness
Protection: rust-preventive oil, covers on the gasket faces
Packing: one size per crate, crate list on the outside, ISPM 15 stamped wood
Part deliveries: accepted / not accepted

Please quote per line: price per piece, weight per piece, delivery date
Please also state: Incoterm, taxes and duties not included, validity`;

const sections = [
  {
    id: 'list',
    title: 'Build your flange list',
    body: (
      <>
        <P>Add each flange you need. The list shows the weight as you go, and one click puts it in the quote form.</P>
        <FlangeListBuilder />
        <P>
          For sizes above NPS 24, spectacle blinds, long weld necks or EN flanges in PN, type the line straight into the form. If you still need to look something up, use the <A to="/tech-info/flange-dimension-finder/">flange dimension finder</A>.
        </P>
      </>
    ),
  },
  {
    id: 'details',
    title: 'What every line needs',
    body: (
      <>
        <P>One missing detail holds up the whole order, because the seller has to come back and ask.</P>
        <Tbl
          label="Details to give on each line of a flange order"
          head={['Detail', 'Example', 'If you leave it out']}
          rows={[
            ['Flange type', 'Weld neck', 'Nothing can be quoted.'],
            ['Size', 'NPS 6 or DN 150', 'Nothing can be quoted.'],
            ['Class or PN', 'Class 300', 'A Class 150 flange does not bolt to a Class 300 flange, so a guess here is an expensive one.'],
            ['Facing', 'RF, FF or RTJ', 'Most sellers assume RF. That is wrong for ring joints and flat-faced cast iron pumps.'],
            ['Schedule or bore', 'Sch 40', 'Weld neck and socket weld flanges can’t be bored, so the line waits.'],
            ['Material grade', 'ASTM A105N', '“Carbon steel” could mean A105 or low-temperature LF2.'],
            ['Standard', 'ASME B16.5', 'Above NPS 24 you must also choose B16.47 Series A or B.'],
            ['Quantity', '120 pcs', 'The set-up cost can’t be shared out, so you get a high price per piece.'],
            ['Certificate', 'EN 10204 3.1', 'Paperwork arrives that your client will not accept.'],
          ]}
        />
        <P>Not sure about one of these? Say so on the line. &ldquo;Schedule to be confirmed&rdquo; is better than a blank.</P>
      </>
    ),
  },
  {
    id: 'price',
    title: 'What decides the price of a bulk order',
    body: (
      <>
        <Tbl
          label="What moves the price of a bulk flange order"
          head={['Factor', 'Why it matters', 'What you can do']}
          rows={[
            ['Weight', `Steel is bought by weight. An NPS 6 weld neck is about ${w('W', '300', '6')} kg in Class 300 and ${w('W', '600', '6')} kg in Class 600.`, 'Check that you need the higher class at your real temperature.'],
            ['Material', 'Stainless, duplex and nickel alloys cost more per kg than A105.', 'Ask for two grades if either would work.'],
            ['Number of different items', 'Every size and class needs its own set-up.', 'Group lines, and use one schedule per size if the design allows.'],
            ['Quantity per line', 'Set-up cost is shared over more pieces.', 'Ask for a price at two or three quantities.'],
            ['Tests and certificates', 'Impact tests, NACE limits, 3.2 certificates and outside inspectors all cost extra.', 'Ask only for what your specification needs.'],
            ['Facing and boring', 'RTJ grooves and odd bores take more machining.', 'Mark those lines clearly so the rest stay standard.'],
            ['Delivery terms', 'EXW, FOB, CIF and DDP cover different costs.', 'Ask every seller for the same Incoterm.'],
          ]}
        />
        <P>We don&rsquo;t publish prices, because the same flange can cost a different amount next week. You get a written price for your list, line by line.</P>
      </>
    ),
  },
  {
    id: 'weight',
    title: 'How much do the flanges weigh?',
    body: (
      <>
        <P>Use this to plan lifting, trucks and containers before you have a packing list.</P>
        <Tbl
          label="Approximate weight in kg of one carbon steel flange by size and class"
          head={['NPS', 'Weld neck 150', 'Weld neck 300', 'Weld neck 600', 'Blind 150', 'Blind 300', 'Blind 600']}
          rows={SIZES.map((n) => [n, w('W', '150', n), w('W', '300', n), w('W', '600', n), w('B', '150', n), w('B', '300', n), w('B', '600', n)])}
          note="Weight in kg per piece, worked out from ASME B16.5 minimum dimensions with a raised face. Weld necks are bored to Sch 40 in Class 150 and 300, and Sch 80 in Class 600."
        />
        <Callout title="A bigger container won’t help">
          <p>A 20 ft container carries about 25 to 28 tonnes of cargo. A 40 ft container carries about the same weight, only with more space. Flanges are heavy and small, so they hit the weight limit first. Count tonnes, not cubic metres.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'testing',
    title: 'Testing: what to ask for on a large order',
    body: (
      <>
        <Tbl
          label="Checks at each stage of a bulk flange order"
          head={['Stage', 'What gets checked', 'What you should receive']}
          rows={[
            ['Steel arrives', 'Chemistry of each heat. PMI (alloy check) for stainless, duplex and alloy grades.', 'Mill certificate with the heat number'],
            ['After forging and heat treatment', 'Strength, and impact tests for low-temperature grades such as LF2', 'Test results for each heat and heat-treatment batch'],
            ['After machining', 'Dimensions, bore, bolt holes and face finish, on an agreed sample of each size', 'Dimension report'],
            ['Before packing', 'Count, marking, rust protection and face covers', 'Photos and packing list with heat numbers'],
            ['With the shipment', 'Papers match the marking on the flanges', 'EN 10204 3.1 certificates, invoice, packing list, certificate of origin'],
          ]}
        />
        <H3>Three points that catch bulk buyers out</H3>
        <Ticks
          items={[
            <><strong>A105 or A105N?</strong> For standard flanges, ASTM A105 makes heat treatment compulsory only above Class 300. If you want it on Class 150 and 300 as well, order A105N.</>,
            <><strong>Don&rsquo;t pay for a hydrotest you don&rsquo;t need.</strong> Loose flanges are not normally pressure tested one by one. MSS SP-44 says so for pipeline flanges. The finished line is tested instead.</>,
            <><strong>Forged means forged.</strong> ASTM A182 does not allow flanges to be machined straight from bar. If a price looks too low, ask how the flange was made.</>,
          ]}
        />
        <P>
          Agree the sample size before production starts. ISO 2859-1 has sampling plans for repeat orders, and ISO 2859-2 covers one-off lots. If you need an outside inspector, name the agency and what they must witness. That usually means an <A to="/blogs/mtc-en10204-explained/">EN 10204 3.2 certificate</A>.
        </P>
      </>
    ),
  },
  {
    id: 'trace',
    title: 'Keep every flange traceable',
    body: (
      <>
        <Fig
          src="/images/guides/flange-marking-heat-number-traceability.webp"
          alt="A flange rim marked with maker, B16.5, NPS 6, Class 300, A105N and heat number. The same heat number appears on the mill certificate and on the packing list."
          caption="The heat number is the link. It should be the same on the flange, the certificate and the packing list."
        />
        <Steps
          items={[
            'Ask for the heat number stamped on every flange, not only on the crate.',
            'Ask for a packing list that shows heat number and quantity for each crate.',
            'When the goods arrive, open one crate of each size and match the numbers to the certificates.',
            'Do it before the flanges go into the yard and get mixed.',
          ]}
        />
        <P>This short video reads a marking part by part and compares it with the certificate.</P>
        <FlangeMarkingVideo tableLink />
      </>
    ),
  },
  {
    id: 'packing',
    title: 'Packing and shipping',
    body: (
      <>
        <Ticks
          items={[
            'Ask for covers on the gasket faces. A dent across the sealing face can make a flange useless.',
            'Ask for one size and class per crate, with the list fixed outside. It saves hours at site.',
            <>Export crates made of solid wood must be heat treated and stamped to <strong>ISPM 15</strong>. Plywood crates are exempt, but a crate that mixes plywood with solid wood is not.</>,
            'Carbon steel needs rust-preventive oil and a moisture barrier for sea freight. Say how long the flanges will sit in your yard.',
            'If some lines are urgent, say that part deliveries are fine. Ready sizes can then leave first.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'import',
    title: 'Importing flanges into the US or the EU',
    body: (
      <>
        <P>Work these out with your customs broker before you compare prices. They can matter more than the price per piece.</P>
        <Ticks
          items={[
            <><strong>United States:</strong> anti-dumping and countervailing duty orders cover finished carbon steel flanges from India (since 2017) and stainless steel flanges from India (since 2018). The rate depends on the producer and exporter, and it can change after each review. Other steel tariffs may apply too.</>,
            <><strong>European Union:</strong> flanges fall under the carbon border rules (CBAM), in full force since 1 January 2026. Importers who bring in more than 50 tonnes of covered goods a year need authorised status, and will ask the maker for emissions data.</>,
            <><strong>Everywhere:</strong> ask for the certificate of origin, commercial invoice, packing list, mill certificates and bill of lading, and check that the descriptions match each other.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'compare',
    title: 'How to compare two bulk quotes',
    body: (
      <>
        <P>The lowest total is often the one that left something out. Put the quotes next to each other and check:</P>
        <Ticks
          items={[
            'Same number of lines, same quantities, and nothing quietly changed.',
            'Same grade and heat treatment: A105 and A105N are not the same offer.',
            'Weight per piece. If one seller’s flange is much lighter, ask why.',
            'Same Incoterm, with freight, taxes and duties either in both or out of both.',
            'Certificates, inspection and packing included, or listed as extras.',
            'A delivery date for each line, and how long the price is valid.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'projects',
    title: 'Bulk flanges by type of project',
    body: (
      <Tbl
        label="Flanges usually ordered in bulk by type of project"
        head={['Project', 'Usually ordered', 'Say on the enquiry']}
        rows={[
          [<A to="/industries/water-infrastructure/">Water and infrastructure</A>, 'Slip on and blind flanges, Class 150 or PN 10 and PN 16', 'Flat face where they meet cast iron valves. Coating, if any.'],
          [<A to="/industries/power-generation/">Power plants</A>, 'Weld neck flanges in A105, F11, F22 and F91. Socket weld on small lines.', 'Heat-treatment records, and an alloy check on every F-grade piece.'],
          [<A to="/industries/oil-and-gas/">Oil, gas and refineries</A>, 'Weld neck, RTJ and spectacle blinds in A105N, LF2, F316L and duplex', 'Sour service or not. NACE limits change the material and the tests.'],
          [<A to="/industries/chemical-processing/">Chemical plants</A>, 'F304L and F316L weld neck, lap joint and slip on', 'Fluid and temperature, so the grade can be checked.'],
          ['Equipment makers (OEM)', 'The same few sizes, again and again', 'Yearly quantity and a delivery plan, so that one price covers several releases.'],
        ]}
      />
    ),
  },
  {
    id: 'template',
    title: 'Copy this enquiry',
    body: (
      <>
        <P>Change the lines, delete what you don&rsquo;t need, and send the same text to every seller. That is the only way to get quotes you can compare.</P>
        <OrderText product={QUOTE.product} text={TEMPLATE} />
      </>
    ),
  },
  {
    id: 'supply',
    title: 'What you can order from Remax Forge',
    body: (
      <>
        <P>
          We make flanges in Mumbai, at a works certified to ISO 9001:2015. <A to="/about/iso-9001-certified-flange-manufacturer/">What that certificate covers</A>.
        </P>
        <Tbl
          label="Flange types, standards and materials Remax Forge quotes"
          head={['', 'Range']}
          rows={[
            ['Types', <><A to="/products/flanges/weld-neck-flange/">Weld neck</A>, <A to="/products/flanges/slip-on-flange/">slip on</A>, <A to="/products/flanges/blind-flange/">blind</A>, <A to="/products/flanges/socket-weld-flange/">socket weld</A>, <A to="/products/flanges/threaded-flange/">threaded</A>, <A to="/products/flanges/lap-joint-flange/">lap joint</A>, <A to="/products/flanges/long-weld-neck-flange/">long weld neck</A> and <A to="/products/flanges/spectacle-blind-flange/">spectacle blind</A></>],
            ['Standards', <><A to="/standards/asme-b16-5/">ASME B16.5</A>, <A to="/standards/asme-b16-47/">ASME B16.47 Series A and B</A>, <A to="/standards/en-1092-1/">EN 1092-1</A>, <A to="/standards/din-2501/">DIN 2501</A>, <A to="/standards/jis-b2220/">JIS B2220</A>, <A to="/standards/bs-10-bs-4504/">BS 10</A></>],
            ['Materials', <><A to="/materials/carbon-steel-flanges/">Carbon steel</A>, <A to="/materials/stainless-steel-316-flanges/">stainless steel</A>, <A to="/materials/alloy-steel-f11-f22-flanges/">alloy steel</A>, <A to="/materials/duplex-2205-flanges/">duplex</A> and <A to="/materials/inconel-625-flanges/">nickel alloys</A></>],
            ['Certificates', 'EN 10204 3.1 with the order. 3.2 with an outside inspector on request.'],
          ]}
        />
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the minimum order for bulk flanges?', a: 'There is no single figure. It depends on the size, the grade and whether the flange has to be forged for your order. Send your list and the quote will say if a minimum applies to any line.' },
  { q: 'Can I mix sizes, types and materials in one bulk order?', a: 'Yes. Put each on its own line with its own quantity. The certificates and the packing list are then made line by line as well.' },
  { q: 'Do you get a lower price for a larger quantity?', a: 'Usually, because the set-up cost is shared over more pieces. The quantity per line matters more than the total. Ask for a price at two or three quantities to see where it drops.' },
  { q: 'How long does a bulk flange order take?', a: 'It depends on which sizes are ready and which have to be forged. Ask for a delivery date on each line, and say if part deliveries are acceptable.' },
  { q: 'Can a third-party inspector check the order?', a: 'Yes. Name the agency when you ask for the quote and list what they must witness. It affects both the price and the delivery date.' },
  { q: 'What if I only have a drawing or a pipe list?', a: 'Send it. Give the line size, pressure, temperature and fluid, and mark the lines you are not sure about, so the flange type, class and material can be confirmed before you get a price.' },
];

const related = [
  ['/products/flanges/', 'All flanges', 'Every type we make, with its own page.'],
  ['/about/iso-9001-certified-flange-manufacturer/', 'ISO 9001 certified flanges', 'What our certificate covers and how to check any supplier’s.'],
  ['/blogs/class-150-vs-class-300-flange/', 'Class 150 vs Class 300', 'Avoid paying for a class you don’t need.'],
  ['/blogs/weld-neck-vs-slip-on-flange/', 'Weld neck vs slip on flange', 'WNRF or SORF: what it does to the weight of a large order.'],
  ['/blogs/lap-joint-vs-weld-neck-flange/', 'Lap joint vs weld neck flange', 'Buy less stainless steel for the same line.'],
  ['/blogs/a105-vs-a350-lf2/', 'A105 vs A350 LF2', 'Which carbon steel suits cold lines.'],
  ['/blogs/raised-face-vs-flat-face-flange/', 'Raised face vs flat face', 'The facing mistake that cracks cast iron.'],
  ['/blogs/forged-flange-vs-plate-flange/', 'Forged or plate flange', 'Why two quotes for one list can be far apart.'],
  ['/blogs/forged-vs-wrought-fittings/', 'Forged vs wrought fittings', 'Add the fittings for the same line.'],
];

const sources = [
  ['https://cdn.standards.iteh.ai/samples/108148/53b9b06539ff485dbf8d34bb2ffb8231/ASTM-A105-A105M-21.pdf', 'ASTM A105/A105M-21 (sample pages)', 'When heat treatment is compulsory.'],
  ['https://law.resource.org/pub/us/cfr/ibr/004/mss.sp-44.1996.pdf', 'MSS SP-44, Steel Pipe Line Flanges', 'Flanges are not required to be hydrostatically tested.'],
  ['https://www.iso.org/standard/2859-1', 'ISO 2859-1:2026', 'Sampling plans for lot-by-lot inspection.'],
  ['https://www.ippc.int/static/media/files/publication/en/2017/05/ISPM_15_2013_En_2017-05-25_PostCPM12_InkAm.pdf', 'IPPC, ISPM 15', 'Wood packing: heat treatment, marking and exemptions.'],
  ['https://www.federalregister.gov/documents/2026/11/16/2026-23270/finished-carbon-steel-flanges-from-india-preliminary-results-and-rescission-in-part-of', 'US Federal Register, 16 November 2026', 'Review of the duty orders on carbon steel flanges from India.'],
  ['https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en', 'European Commission, CBAM', 'Carbon border rules and who needs authorised status.'],
];

const BulkFlangeOrders = () => (
  <BuyerGuide
    crumbs={[['/products/flanges/', 'Flanges']]}
    crumb="Bulk flange orders"
    h1="Bulk Flange Orders: Build Your List, Get One Quote"
    answer="To buy flanges in bulk, send one line per item with the type, size, class, facing, schedule, material and quantity. Then state the certificate, inspection, packing and delivery terms once for the whole order. Weight and material decide most of the price, so a complete list gets an accurate quote the first time. You can build and send your list on this page."
    quote={{ ...QUOTE, note: 'You get a written quote, line by line.' }}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-25', '25 December 2026']}
    closing={{ title: 'Ready to send your list?', text: 'Paste it in the form as it is. Mark any line you are not sure about, and it will be checked before the price is worked out.' }}
  />
);

export default BulkFlangeOrders;
