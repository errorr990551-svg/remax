import React from 'react';
import BuyerGuide, { A, P, Tbl, Steps, Callout, OrderText } from '../../components/common/BuyerGuide.jsx';
import FlangeMarkingVideo from '../../components/products/flanges/FlangeMarkingVideo.jsx';

const QUOTE = {
  product: 'Flanges with EN 10204 certificate',
  message: 'One line per item: type, size, class, facing, schedule, grade, quantity.\n1. \n2. \n3. \nCertificate: EN 10204 3.1 / 3.2 by __\nExtra tests: \nDelivery town and date:',
  label: 'Get a quote with 3.1 certificates',
};

const ORDER = `Certificate: EN 10204 3.1 from the flange maker, one line per heat number
It has to show: chemistry, yield and tensile strength, elongation, heat treatment
Stamp on each flange: maker, B16.5, size, class, grade, heat number
Extra tests, if needed: ultrasonic / hardness / PMI / impact at __ °C
3.2, if needed: agency __, to witness __
Papers: PDF before dispatch, and one set in the first box`;

const sections = [
  {
    id: 'types',
    title: 'The four types in one table',
    body: (
      <>
        <P>The paper has many names: mill test certificate (MTC), material test report (MTR) or just “test certificate”. EN 10204 gives it a type number, so that buyer and seller mean the same thing.</P>
        <Tbl
          label="The four types of inspection document in EN 10204"
          head={['Type', 'Test results', 'Who signs']}
          rows={[
            ['2.1 Declaration of compliance', 'None. It only says the goods are as ordered', 'The maker'],
            ['2.2 Test report', 'From the maker’s usual production, not from your lot', 'The maker'],
            ['3.1 Inspection certificate', 'From the lot you receive', 'The maker’s inspector, who is independent of the production department'],
            ['3.2 Inspection certificate', 'From the lot you receive', 'The maker’s inspector, and also your inspector or one named by official rules'],
          ]}
        />
        <P>So 2.1 and 2.2 tell you nothing about the steel in your own boxes. For flanges on a pressure line, ask for 3.1 at least.</P>
        <P>EN 10204 does not say which tests to run. The material standard, such as ASTM A105, and your order do that.</P>
      </>
    ),
  },
  {
    id: 'marking',
    title: 'Match the certificate to the flange',
    body: (
      <>
        <P>A certificate helps only if it belongs to the flange in your hand. The stamp on the rim is the link between the two.</P>
        <FlangeMarkingVideo />
        <Tbl
          label="The six parts of a flange marking and where to find them on the certificate"
          head={['Stamp', 'What it means', 'On the certificate']}
          rows={[
            ['MAKER', 'The maker’s name or mark', 'Name of the maker'],
            ['B16.5', 'Made to ASME B16.5, which fixes the bolt holes and the sizes', 'Dimension standard'],
            ['6', 'NPS 6. That is the pipe size. The flange itself is 320 mm wide', 'Size'],
            ['300', 'Class 300, not 300 psi. In A105 it holds 51.1 bar at 38 °C', 'Class'],
            ['A105N', 'Forged carbon steel, normalised', 'Grade and heat treatment'],
            ['HEAT 4C217', 'The melt of steel that the forging came from', 'Heat number. Every digit has to match'],
          ]}
          note="An example. The order of the marks differs from maker to maker."
        />
        <P>Letters after A105 show the heat treatment: N is normalised, NT is normalised and tempered, QT is quenched and tempered. ASTM A105 asks for the letter only when the buyer has ordered that treatment. A plain A105 stamp therefore leaves the question open, and the certificate answers it.</P>
        <Callout title="One digit is different?">
          Then the paper does not cover that flange. It can be a typing mistake or another melt. Keep the flange apart and ask the supplier. Fit it only after the maker has cleared it up in writing.
        </Callout>
      </>
    ),
  },
  {
    id: 'content',
    title: 'What a 3.1 for a flange should show',
    body: (
      <>
        <Tbl
          label="What to check on an EN 10204 3.1 certificate for a flange"
          head={['Line', 'What to check']}
          rows={[
            ['Heat number', 'The same as on the stamp and on the packing list'],
            ['Material', 'Standard and grade as ordered, such as ASTM A105 or A182 F316L'],
            ['Chemistry', 'Each element within the limit. For stainless steel look at chromium, nickel and molybdenum first'],
            ['Strength', 'Yield, tensile, elongation and reduction of area. A105 needs at least 250 MPa yield and 485 MPa tensile'],
            ['Heat treatment', 'Normalised, solution annealed, or quenched and tempered, as the grade and your order ask'],
            ['Extra tests', 'Ultrasonic, hardness, impact or PMI, only if you ordered them'],
            ['Signature', 'The name of the maker’s inspector and the words “EN 10204 3.1”'],
          ]}
        />
        <P>Do not expect a water pressure test on it. That test is normally done on the finished line, not on each loose flange.</P>
      </>
    ),
  },
  {
    id: 'three-two',
    title: 'When you need a 3.2',
    body: (
      <>
        <P>Ask for 3.2 when your client, your class society or your specification says so. It is common offshore, on ships and on lines where a leak is dangerous. It costs more and takes longer, because an inspector has to come to the works.</P>
        <Steps
          items={[
            'Name the agency on the order, for example Lloyd’s Register, DNV, Bureau Veritas, SGS or TÜV.',
            'Say what the inspector has to see: the sampling, the tests, the sizes, the marking, or only the papers.',
            'Settle it before production starts. Nobody can watch a test that is already over.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'trader',
    title: 'Buying from a trader or from stock',
    body: (
      <>
        <P>A trader may pass on the maker’s certificate, as the original or as a copy, but may not change it. Only the quantity may be replaced by the part that you receive.</P>
        <P>So ask for the maker’s own paper. A new certificate on the trader’s letterhead is not a 3.1. Read the steel standard on it too: A105 is for forgings, A516 is for plate. That is how you spot a <A to="/blogs/forged-flange-vs-plate-flange/">flange that was cut from plate</A>.</P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'Order text you can copy',
    body: (
      <>
        <OrderText product={QUOTE.product} text={ORDER} />
        <P>At Remax Forge the heat number is stamped on each flange and printed on its EN 10204 3.1 certificate. See <A to="/quality/">how we test</A> and <A to="/certification/">our certificates</A>.</P>
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the difference between a 3.1 and a 3.2 certificate?', a: 'Both give test results from the lot you receive. A 3.1 is signed by the maker’s inspector alone. A 3.2 is also signed by your inspector, or by an inspector named by official rules.' },
  { q: 'Is a 2.2 certificate enough for flanges?', a: 'Not for a pressure line, as a rule. A 2.2 gives results from the maker’s usual production and not from your lot. Most piping specifications ask for 3.1.' },
  { q: 'What does the N in A105N mean?', a: 'Normalised. The forging was heated and then cooled in air, which makes the steel more even and tougher. ASTM A105 makes heat treatment compulsory above Class 300. For Class 150 and 300 you have to order it.' },
  { q: 'What if the heat number on the flange is not on the certificate?', a: 'Do not fit the flange. Read the stamp again, then ask the supplier for the right certificate. If nobody can show it, the flange has to be tested again or sent back.' },
  { q: 'Can a trader turn a 3.1 into a 3.2?', a: 'Not on paper. For flanges that are already made, an inspector can take samples and have them tested again. That proves the samples only, so ask your client first if it is accepted.' },
  { q: 'What does “EN 10204 3.1 with NACE MR0175” mean?', a: 'It is a 3.1 certificate that also states the material meets NACE MR0175 / ISO 15156 for sour gas. The main points are an accepted heat treatment and the hardness limit: 187 HBW for A105 forgings and 22 HRC for most other carbon and low-alloy steel.', more: ['/products/flanges/sour-service-nace-flange/', 'Flanges for sour service'] },
  { q: 'Do your flanges come with a 3.1 certificate?', a: 'Yes. If you need a 3.2, write the name of the agency and what it has to witness on your enquiry.' },
];

const MtcEN10204Guide = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="EN 10204 certificates"
    h1="MTC EN 10204 Explained: 2.1, 2.2, 3.1 & 3.2 Certificates"
    answer="EN 10204 says what kind of paper comes with steel. For flanges the usual one is type 3.1. It gives test results from the lot you receive, signed by an inspector of the maker who does not work in production. On a type 3.2 your own inspector or an outside agency signs as well."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={[
      ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'Build a flange list and see its weight.'],
      ['/blogs/ibr-approved-fittings-guide/', 'IBR certificates for steam lines', 'When a 3.1 is not enough in India.'],
      ['/blogs/forged-flange-vs-plate-flange/', 'Forged flange or plate flange', 'How to tell them apart before you pay.'],
      ['/tech-info/flange-pressure-temperature-rating/', 'Pressure and temperature checker', 'What a class holds in your material.'],
    ]}
    sources={[
      ['https://standards.iteh.ai/catalog/standards/cen/541961b2-83a5-4190-a21e-97d523a891e0/en-10204-2004', 'EN 10204:2004, Types of inspection documents (catalogue page)', 'Scope of the standard.'],
      ['https://app.aws.org/forum/topic_show.pl?pid=155723', 'American Welding Society forum, extract from BS EN 10204:2004', 'What 3.1 and 3.2 contain and who signs them.'],
      ['https://www.lrqa.com/en-sg/insights/articles/certification-getting-complex', 'LRQA, on type 3.2 certificates', 'The part of the outside inspector.'],
      ['https://cdn.standards.iteh.ai/samples/108148/53b9b06539ff485dbf8d34bb2ffb8231/ASTM-A105-A105M-21.pdf', 'ASTM A105/A105M-21 (sample pages)', 'When heat treatment is compulsory.'],
      ['https://texasflange.com/blog/how-to-read-flange-markings-a-line-by-line-decoder-for-the-stamps-on-your-flange/', 'Texas Flange, How to read flange markings', 'The parts of the stamp.'],
    ]}
    checked={['2026-12-25', '25 December 2026']}
    closing={{
      title: 'Send your list with the papers you need',
      text: 'Put the certificate type and any extra tests on the enquiry. The written quote then covers the flanges and the papers together.',
    }}
  />
);

export default MtcEN10204Guide;
