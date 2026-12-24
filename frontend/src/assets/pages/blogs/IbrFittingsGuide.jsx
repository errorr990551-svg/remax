import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Callout, OrderText } from '../../components/common/BuyerGuide.jsx';

// Written from the 2026 regulations (Gazette copy) and the Boilers Act, 2025.
// The owner has not confirmed that we hold an IBR approval, so the page says "the quote will say", never "we are IBR approved".

const QUOTE = {
  product: 'Flanges and fittings for an IBR steam line',
  message: 'IBR line: main steam / feed water / other: __\nPressure and temperature: __ kg/cm², __ °C\nItems (type, NPS, class or schedule, face, material, quantity):\n1. \n2. \nCertificate: IBR Form IV (Part D), formerly Form III-C, and EN 10204 3.1\nState where the boiler stands: \nInspecting authority, if fixed: \nNeeded by: ',
  label: 'Get a quote for an IBR line',
};

const ORDER = `1. Weld neck flange, NPS 4, Class 600, RF, Sch 80, ASTM A105N, carbon 0.25% max, ASME B16.5: 40 pcs
2. Weld neck flange, NPS 6, Class 900, RTJ, Sch 120, ASTM A182 F22 Class 3, ASME B16.5: 12 pcs
Line: main steam / feed water, __ kg/cm², __ °C
Certificate: IBR Form IV (Part D), formerly Form III-C, plus EN 10204 3.1
Inspecting authority: boiler directorate of __ / third party __
Stamp on each piece: heat number, grade, size, class, IBR, PO number
State where the boiler stands:
Delivery town and date:`;

const sections = [
  {
    id: 'changed',
    title: 'What changed in October 2026',
    body: (
      <>
        <P>The Indian Boiler Regulations, 2026 replaced the regulations of 1950. They were made under the Boilers Act, 2025 and published in the Gazette of India in October 2026. The forms were renumbered. Many tenders, drawings and piping specifications still use the old names.</P>
        <Tbl
          label="Old and new form numbers under the Indian Boiler Regulations"
          head={['What you are buying', 'Form now (2026)', 'Old name (1950)']}
          rows={[
            ['Flanges, pipe fittings, valves and mountings', 'Form IV (Part D)', 'Form III-C'],
            ['Pipes', 'Form IV (Part B)', 'Form III-A'],
            ['Tubes', 'Form IV (Part C)', 'Form III-B'],
            ['Plate and bar: the steel maker’s certificate', 'Form V (Part A)', 'Form IV'],
          ]}
        />
        <P>Look at the last row. “Form IV” used to mean the steel maker’s certificate. Now it is the family of forms for pipes, tubes and fittings. If a supplier offers “Form IV”, ask which part, and under which year’s regulations.</P>
        <P>Until your own specification is updated, write both names on the order: <strong>IBR Form IV (Part D), formerly Form III-C</strong>.</P>
      </>
    ),
  },
  {
    id: 'covered',
    title: 'Does your line need it?',
    body: (
      <>
        <P>The Boilers Act, 2025 says what a steam pipe is, and it includes every fitting connected to that pipe. So a flange follows the line it sits on.</P>
        <Tbl
          label="Which lines fall under the Boilers Act, 2025"
          head={['Line', 'Under the boiler rules?']}
          rows={[
            ['Steam above 3.5 kg/cm² (gauge)', 'Yes, in any pipe size'],
            ['Steam above 1 kg/cm² (gauge) in a pipe over 254 mm inside diameter', 'Yes'],
            ['Feed water pipe that leads to the boiler', 'Yes, the Act names feed pipes too'],
            ['Steam at a lower pressure in a smaller pipe', 'Not as a steam pipe. Ask your boiler inspector if it is part of the boiler.'],
            ['Cooling water, compressed air, fire water, fuel oil and process lines', 'No. An EN 10204 3.1 certificate is the usual paper.'],
          ]}
        />
        <P>On a boiler house list, mark IBR only on the lines that need it. Every IBR lot has to be inspected while it is made, and that costs time.</P>
      </>
    ),
  },
  {
    id: 'signs',
    title: 'Who signs the form, and when',
    body: (
      <>
        <P>Regulation 12 asks for a certificate of manufacture and test, signed by the maker and by the Inspecting Authority, for fittings “during manufacture”. Those two words matter most to a buyer. The inspector has to be there while the flanges are being made. Nobody can add the form to finished flanges afterwards.</P>
        <Steps items={[
          'Write IBR on the enquiry, with the pressure, the temperature and the State where the boiler stands.',
          'The quote says if the maker can supply the item with the form, and who will inspect.',
          'The inspecting authority identifies the steel: heat number, chemistry and the steel maker’s certificate.',
          'The tests are done and witnessed, and the flanges are stamped.',
          'The maker and the inspecting authority sign the form for that lot.',
        ]} />
        <P>The 2026 regulations also provide for third-party inspecting authorities at every stage, next to the boiler directorates of the States. Ask your own inspector which ones they accept before you name one on the order.</P>
        <H3>Buying from stock or from a trader</H3>
        <P>Stock can have the form if it was inspected when it was made. The regulations accept a photocopy, but only if the maker or the inspecting authority that signed the original has endorsed it. Ask the trader for that endorsed copy, with your quantity and heat numbers, before you pay.</P>
      </>
    ),
  },
  {
    id: 'papers',
    title: 'IBR form, 3.1 and 3.2 are three different papers',
    body: (
      <>
        <Tbl
          label="IBR form compared with EN 10204 3.1 and 3.2 certificates"
          head={['Paper', 'Who signs', 'What it is for']}
          rows={[
            ['EN 10204 3.1', 'The maker’s own inspector', 'Shows the test results of the heat you receive'],
            ['EN 10204 3.2', 'The maker’s inspector and an inspector named by the buyer or the rules', 'Shows the same results, confirmed by a second party'],
            ['IBR Form IV (Part D)', 'The maker and the inspecting authority', 'Lets the boiler inspector accept the flange on a steam or feed line'],
          ]}
        />
        <P>A 3.1 certificate does not replace the IBR form, and neither does a 3.2. For a steam line you normally file the IBR form and keep the 3.1 with it. Our guide to <A to="/blogs/mtc-en10204-explained/">EN 10204 certificates</A> explains the first two in detail.</P>
      </>
    ),
  },
  {
    id: 'grades',
    title: 'Grades and extra points in Indian specifications',
    body: (
      <>
        <Tbl
          label="Flange and fitting grades for steam and feed water lines"
          head={['Line temperature', 'Flange', 'Butt weld fitting']}
          rows={[
            ['Up to about 425 °C', 'ASTM A105N', 'ASTM A234 WPB'],
            ['Up to about 590 °C', 'ASTM A182 F11 or F22', 'ASTM A234 WP11 or WP22'],
            ['Modern main steam and reheat lines', 'ASTM A182 F91', 'ASTM A234 WP91'],
          ]}
        />
        <P>The design sets the grade. The regulations allow carbon steel flanges that are forged, cast or cut from plate, but a project specification is often stricter and asks for forged ones.</P>
        <P>The standard flange notes of Engineers India show what large plants add on top. They ask for the original IBR certificate, or at least a photocopy attested by the local boiler inspector, and they hold the carbon in IBR carbon steel flanges to 0.25% maximum. ASTM A105 alone allows more, so write the limit on the order if your specification has it.</P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'Order text you can copy',
    body: (
      <>
        <OrderText product="Flanges and fittings for an IBR steam line" text={ORDER} />
        <P>Put IBR and non-IBR items on separate lines, even when the flange is the same. One heat for each size and grade also helps, because every heat needs its own tests and its own entry on the form.</P>
      </>
    ),
  },
  {
    id: 'arrival',
    title: 'When the goods arrive',
    body: (
      <>
        <Ticks items={[
          'The form is the original, or a copy endorsed by the maker or by the authority that signed it.',
          'It says Part D for flanges and fittings. Lots made before October 2026 can say Form III-C.',
          'Heat numbers, sizes and quantities on the form match the pieces in the box.',
          'Chemistry, heat treatment and test results are filled in, and carbon is within your limit.',
          'The stamps you ordered are on every piece and can be read.',
          'IBR pieces go to their own rack. Without the form next to it, an IBR flange looks like any other.',
        ]} />
        <Callout title="Lots certified under the 1950 regulations">
          <p>If you still have flanges in the store with a Form III-C, ask your boiler inspector if they can go into a new line, and get the answer in writing. Suppliers say that such lots simply keep their old form numbers. We did not find a rule on this in the Gazette text, so we do not promise it.</p>
        </Callout>
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the new name of IBR Form III-C?', a: 'Form IV (Part D). The Indian Boiler Regulations, 2026 renumbered the forms in October 2026. It is the certificate of manufacture and test for boiler mountings and steam-pipe fittings, and it covers flanges on steam lines.' },
  { q: 'Can I use a flange with only an EN 10204 3.1 certificate on an IBR line?', a: 'Not in place of the IBR form. The 3.1 is signed by the maker alone. Regulation 12 asks for a certificate signed by the maker and by the inspecting authority during manufacture.' },
  { q: 'Can the IBR certificate be made after the flanges are finished?', a: 'No. The inspecting authority signs for work seen during manufacture. If you find out late that a line is under the boiler rules, order new flanges with the form or ask your boiler inspector what they will accept.' },
  { q: 'Is a photocopy of the IBR certificate accepted?', a: 'Yes, if the maker or the inspecting authority that signed the original has endorsed the copy. Some project specifications still ask for the original.' },
  { q: 'From what pressure does a steam line fall under IBR?', a: 'Above 3.5 kg/cm² gauge in any size, and above 1 kg/cm² gauge if the pipe is more than 254 mm inside diameter. The Boilers Act, 2025 includes the fittings on that pipe.' },
  { q: 'Do cooling water flanges in a power plant need an IBR certificate?', a: 'No. Cooling water, service water, air and fire water lines are not steam or feed pipes. Slip-on flanges with a 3.1 certificate are common there.' },
  { q: 'Can Remax supply flanges with an IBR certificate?', a: 'Write IBR on your enquiry with the line, the pressure and the State. The written quote will say if we can supply the item with the certificate, before you place an order.' },
];

const IbrFittingsGuide = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="IBR flanges and fittings"
    h1="IBR Flanges and Pipe Fittings: Which Form to Ask For and Who Signs It"
    answer="Flanges and fittings on a steam line above 3.5 kg/cm² in India need a certificate under the Indian Boiler Regulations. Since October 2026 it is called Form IV (Part D). Before that it was Form III-C. The maker and an inspecting authority sign it while the parts are being made, so it has to be on the order from the start."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={[
      ['/products/flanges/weld-neck-flange-for-power-generation/', 'Weld neck flanges for power plants', 'Weights, grades and order text for steam and feed lines.'],
      ['/products/flanges/alloy-weld-neck-flange-manufacturer/', 'F11, F22 and F91 weld neck flanges', 'Heat treatment classes and hardness limits.'],
      ['/products/flanges/socket-weld-flange-for-power-generation/', 'Socket weld flanges for power plants', 'Drains, vents and steam traps.'],
      ['/products/flanges/spectacle-blind-flange-for-power-generation/', 'Spectacle blinds for power plants', 'Isolation before boiler maintenance.'],
      ['/blogs/mtc-en10204-explained/', 'EN 10204 certificates explained', 'What 2.1, 2.2, 3.1 and 3.2 mean.'],
      ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'Build a flange list and see its weight.'],
    ]}
    sources={[
      ['https://www.goa.gov.in/wp-content/uploads/2026/10/Indian-Boiler-Regulations-2026_Gazette-Notification1.pdf', 'Indian Boiler Regulations, 2026, Gazette copy on the Goa government site (PDF)', 'Regulation 12, the endorsed photocopy, and the ways a carbon steel flange may be made.'],
      ['https://www.indiacode.nic.in/bitstream/123456789/21395/1/A2025-12.pdf', 'The Boilers Act, 2025 (PDF)', 'The meaning of steam pipe and feed pipe.'],
      ['https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2352952&reg=48&lang=2', 'Press Information Bureau, DPIIT year-end review 2026', 'Publication in October 2026 and third-party inspecting authorities.'],
      ['https://ahromlabs.com/ibr/forms', 'Ahrom Labs, IBR 2026 forms and their 1950 names', 'Old and new form numbers.'],
      ['https://bcplonline.co.in/Tenderdoc/mucg06m1tw_List%20of%20documents.pdf', 'Engineers India standard notes for flanges, in a tender of Brahmaputra Cracker and Polymer (PDF)', 'Original certificate and the 0.25% carbon limit.'],
    ]}
    checked={['2026-12-25', '25 December 2026']}
    closing={{
      title: 'Send the IBR items with the rest of your list',
      text: 'Mark the lines that need the form. You get one written quote that says, line by line, what can be supplied with it.',
    }}
    notice="This page explains the rules for buyers. It is not legal advice. The boiler inspector of your State has the last word on what a line needs."
  />
);

export default IbrFittingsGuide;
