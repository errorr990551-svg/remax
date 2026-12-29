import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { flangeWeight, kgText } from '../../data/flangeWeight.js';
import { B16 } from '../../data/flangeTools.js';

// Heights and weights come from the ASME B16.5 dimensions in data/flangeTools.js and data/flangeWeight.js.

const QUOTE = {
  product: 'Forged or plate flanges',
  message: 'Flanges must be: forged / plate allowed / please quote both: __\nType, NPS, class, face: __\nMaterial: ASTM A105 / IS 2062 / other: __\nService, pressure and temperature: __\nQuantity: __ pcs\nCertificate: EN 10204 3.1\nDelivery place: __',
  label: 'Get a quote for forged or plate',
};

const FORGED = `Slip-on flange, NPS 8, Class 150, RF, ASME B16.5: 60 pcs
Material: ASTM A105, forged. Flanges cut from plate are not accepted.
Certificate: EN 10204 3.1, showing the material standard, the heat number, the heat treatment and that the parts are forgings
Stamp on each piece: maker, A105, NPS, class, heat number
Delivery place:`;

const PLATE = `Plate flange, DN 600, PN 10, flat face, drilled to IS 6392: 40 pcs
Material: IS 2062 E250, cut from one piece of plate, no welded segments
Service: cooling water, 5 bar, 45 °C
Certificate: the plate mill's certificate, with the plate number stamped on each flange
Coating:
Delivery place:`;

const BLIND = `Blind flange, NPS 12, Class 150, RF, ASME B16.5: 20 pcs
Material: ASTM A105 forged, or ASTM A516 Grade 70 plate. Please quote both.
If plate: ultrasonic test of the plate for laminations, ASTM A578
Certificate: EN 10204 3.1
Delivery place:`;

const mm = (nps, key) => Math.round(B16['150'][nps][key][1]);
const kg = (nps, type) => `${kgText(flangeWeight({ type, cls: '150', nps }))} kg`;
const HEIGHTS = ['4', '8', '12', '24'].map((n) => [`NPS ${n}`, `${mm(n, 'tf')} mm`, `${mm(n, 'Yso')} mm`, `${mm(n, 'Ywn')} mm`, kg(n, 'S'), kg(n, 'W')]);

const sections = [
  {
    id: 'compare',
    title: 'Forged and plate side by side',
    body: (
      <>
        <Fig
          src="/images/guides/forged-flange-vs-plate-flange.webp"
          alt="Two flanges cut through the middle. The forged slip-on has a raised hub and its grain bends round the hub. The flange cut from plate is flat and its grain lies straight across."
          caption="The quickest check is the back of the flange. The grain only shows on a cut and etched sample."
        />
        <Tbl
          label="Forged flanges and plate flanges compared"
          head={['', 'Forged flange', 'Plate flange']}
          rows={[
            ['How it is made', 'Hot steel is pressed or hammered to shape, then machined', 'A ring or disc is cut from rolled plate, then drilled'],
            ['Shape', 'Raised hub on the back, except on blinds', 'Flat on both sides'],
            ['Steel on the certificate', 'ASTM A105, A182 or A350', 'IS 2062, ASTM A36, A516 or A240'],
            ['Minimum tensile strength', 'A105: 485 MPa', 'IS 2062 E250: 410 MPa'],
            ['Minimum yield strength', 'A105: 250 MPa', 'IS 2062 E250: 250 MPa'],
            ['Pressure class', 'Class 150 to 2500 to ASME B16.5', 'No ASME B16.5 class, except for blinds and reducing flanges without a hub'],
            ['Usual jobs', 'Oil, gas, steam, chemicals, compressed air, anything with a class', 'Low-pressure water, air and dust ducts, tank covers'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'standards',
    title: 'What the standards allow',
    body: (
      <>
        <Tbl
          label="Where flange standards allow plate"
          head={['Standard', 'Is plate allowed?']}
          rows={[
            ['ASME B16.5', 'Only for blind flanges and for reducing flanges without a hub. A slip-on, weld neck, socket weld, threaded or lap joint flange cut from plate is not a B16.5 flange.'],
            ['IS 13159 (Part 1)', 'The Indian standard has the same rule: cast or forged, with plate only for blinds and reducing flanges without a hub.'],
            ['IS 6392', 'Has a type called “plate flange”. The name describes the flat shape. Say on the order if it must be forged.'],
            ['EN 1092-1', 'Type 01 is the flat plate flange. The 2001 edition left out weld neck and hubbed types (11, 12 and 13) that were made from plate. Check the edition your project names.'],
            ['AWWA C207', 'Waterworks flanges. Makers list plate grades such as A36 and A516 for them.'],
            ['Indian Boiler Regulations, 2026', 'Carbon steel flanges may be forged, cast or cut from plate. Many plant specifications are stricter and ask for forgings.'],
          ]}
        />
        <P>So the question is not only “is plate good enough?”. If your drawing says ASME B16.5, Class 150, slip-on, the answer is already on the drawing: it has to be a forging or a casting.</P>
      </>
    ),
  },
  {
    id: 'choose',
    title: 'Which one to order',
    body: (
      <>
        <Choose cards={[
          ['Plate is a fair choice', [
            'Cooling water and raw water mains, most of all above NPS 24',
            'Air, flue gas and dust ducts',
            'Manhole covers and tank nozzles at almost no pressure',
            'Temporary blinds for a water test, if your engineer agrees',
            'Any tender that says IS 2062 or “plate flanges accepted”',
          ]],
          ['Order a forging', [
            'Any line with an ASME pressure class',
            'Oil, gas, steam, hot oil and chemicals',
            'Sour service, low temperature and hydrogen',
            'Lines that shake: compressors, pumps, water hammer',
            'Weld neck, socket weld, threaded and lap joint flanges in every service',
          ]],
        ]} />
        <P>On large low-pressure water lines, plate is often the better buy. The ring is big, the load is small, and a forging of that size costs more without making the joint any safer. Our page on <A to="/products/flanges/slip-on-flange-for-water-infrastructure/">flanges for water lines</A> shows what water tenders usually ask for.</P>
      </>
    ),
  },
  {
    id: 'hub',
    title: 'Why the hub is the weak point of plate',
    body: (
      <>
        <P>Rolling flattens a slab into plate. Small impurities in the steel are flattened too, and they end up as thin layers, all lying the same way. Pull the plate along its length and they hardly matter. Pull it through its thickness and the steel can open along those layers. Under a weld this is called lamellar tearing, and it is found mainly in rolled plate.</P>
        <P>A flange hub is pulled in that weak direction, because the pipe pulls straight out of the face. In a forging the grain turns with the hub, so the pull runs along it. The ASME pressure vessel code (Section VIII, Division 1, Appendix 2) takes the same view: a hubbed flange may not be machined out of plate, unless the plate has first been formed into a ring with its surfaces parallel to the flange axis.</P>
        <H3>A quick check with a ruler</H3>
        <P>The height of the flange tells you how thick the plate would have to be. Compare it with the plate thickness on the certificate.</P>
        <Tbl
          label="Height and weight of Class 150 flanges"
          head={['Class 150', 'Rim only', 'Slip-on with hub', 'Weld neck', 'Slip-on weight', 'Weld neck weight']}
          rows={HEIGHTS}
          note="Minimum heights from ASME B16.5. Weights are worked out from those dimensions for A105, raised face, weld neck in Sch 40."
        />
        <P>An NPS 8 slip-on is {mm('8', 'Yso')} mm high. If the certificate is for 28 mm plate, the hub did not come from that plate. Ask how it got there.</P>
        <P>Which of the two types should you buy? See <A to="/blogs/weld-neck-vs-slip-on-flange/">weld neck vs slip on flange</A>.</P>
      </>
    ),
  },
  {
    id: 'blinds',
    title: 'Blind flanges: read the certificate twice',
    body: (
      <>
        <P>A blind has no hub, and ASME B16.5 lets makers cut it from plate. Two correct quotes for the same blind can therefore be for two different products. If you want a forging, write “forged”. If plate will do, ask for a grade meant for pressure, such as ASTM A516 Grade 70, and for an ultrasonic test that looks for laminations.</P>
        <P>For sour gas, be stricter. Saudi Aramco’s flange specification, for example, asks for a hydrogen-induced cracking (HIC) test on blinds cut from plate. Our <A to="/products/flanges/sour-service-nace-flange/">sour service page</A> explains that test.</P>
      </>
    ),
  },
  {
    id: 'check',
    title: 'How to check what arrived',
    body: (
      <>
        <Steps items={[
          'Turn the flange over. A raised hub points to a forging. A flat back on anything except a blind means a plate flange.',
          'Read the stamp. A105, A182 and A350 are standards for forgings. IS 2062, A36, A516 and A240 are standards for plate.',
          'Read the certificate. It should name the same standard as the stamp, the same heat number, and the heat treatment.',
          'Measure the height and compare it with the table above.',
          'Still not sure? Give one flange to a laboratory for a macro-etch test. The flange is cut, polished and etched with acid. In a forging the flow lines follow the shape. In plate they run straight.',
        ]} />
        <Callout title="Two tests that will not tell you">
          <p>A hardness test and a chemical check (PMI) cannot separate forged from plate. Both steels can have the same hardness and nearly the same chemistry.</p>
        </Callout>
        <P>It is worth doing on a first order. On an engineering forum, one user describes a part certified as A105 that had been made from plate, welded, and then machined so that the weld could not be seen. The papers looked right.</P>
      </>
    ),
  },
  {
    id: 'quotes',
    title: 'When one quote is much lower',
    body: (
      <>
        <P>Send every bidder the same five questions, and put the answers next to the prices.</P>
        <Ticks items={[
          'Is the flange forged, or cut from plate?',
          'Which material standard and grade will be on the certificate?',
          'Which dimension standard, and which edition?',
          'Is it normalised? Is that on the certificate?',
          'Whose heat number will be stamped on it, and can I see a sample certificate?',
        ]} />
        <P>Sometimes the lower price is honest and you can take it, because plate is fine for your line. The problem is only a price for plate next to a specification for forgings.</P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'Order text you can copy',
    body: (
      <>
        <H3>Forgings only</H3>
        <OrderText product="Forged flanges, no plate" text={FORGED} />
        <H3>Plate allowed, for a water line</H3>
        <OrderText product="Plate flanges for water" text={PLATE} />
        <H3>Blinds, both ways</H3>
        <OrderText product="Blind flanges, forged or plate" text={BLIND} />
      </>
    ),
  },
];

const faqs = [
  { q: 'Is a plate flange the same as a slip-on flange?', a: 'No. Both slide over the pipe and take two fillet welds, but a slip-on to ASME B16.5 has a raised hub and is forged or cast. A plate flange is a flat ring. In EN 1092-1 they are two types: Type 12 is the hubbed slip-on and Type 01 is the plate flange.' },
  { q: 'Can a slip-on flange be made from plate?', a: 'Not if it has to meet ASME B16.5. That standard allows plate only for blind flanges and for reducing flanges without a hub. For low-pressure water many tenders accept a flat plate flange to IS 6392 or to a drawing instead.' },
  { q: 'Is an A105 flange always forged?', a: 'Yes. ASTM A105 is a standard for carbon steel forgings, so a flange cut from plate cannot be A105, whatever its chemistry.' },
  { q: 'What is the difference between an A105 flange and an IS 2062 flange?', a: 'A105 is forged steel for piping, with at least 485 MPa tensile strength and an ASME pressure rating. IS 2062 E250 is structural plate with at least 410 MPa. Both have a minimum yield of 250 MPa. IS 2062 has no pressure rating in ASME B16.5.' },
  { q: 'Can blind flanges be cut from plate?', a: 'Yes, ASME B16.5 allows it. Name a pressure vessel grade such as A516 Grade 70, ask for an ultrasonic test for laminations, and write “forged” on the order if you do not want plate.' },
  { q: 'Can I weld a hub onto a plate flange?', a: 'It is done for low-pressure ducts, but the result is a welded part to a drawing. It is not an ASME B16.5 slip-on or weld neck flange, and it should not be stamped as one.' },
  { q: 'Can I get a price for both?', a: 'Yes. Write “forged” or “plate allowed” next to each line of your list, or ask for both. The written quote answers line by line, so you can compare them.' },
];

const ForgedVsPlateFlange = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Forged or plate flange"
    h1="Forged Flange or Plate Flange: When Each Is Right and How to Tell"
    answer="A forged flange is pressed to shape from hot steel. A plate flange is a flat ring or disc cut from rolled plate. Plate is fine for low-pressure water, air and dust lines. A flange with a hub and an ASME pressure class has to be a forging or a casting. When two quotes are far apart, one of them is often for plate, so say on the enquiry which one you want."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={[
      ['/products/flanges/slip-on-flange/', 'Slip-on flanges', 'Sizes, classes and weights.'],
      ['/products/flanges/blind-flange/', 'Blind flanges', 'Thickness by class, and when to choose forged.'],
      ['/blogs/forged-vs-cast-fittings/', 'Forged or cast fittings', 'The other question to ask about how a part was made.'],
      ['/blogs/mtc-en10204-explained/', 'EN 10204 certificates explained', 'How to read the paper that comes with the flange.'],
      ['/products/flanges/slip-on-flange-for-water-infrastructure/', 'Slip-on flanges for water lines', 'Drilling, coating and what tenders ask for.'],
      ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'Build a list and see its weight.'],
    ]}
    sources={[
      ['https://www.octalflange.com/asme-b16-5-flange-specification/', 'Octal Flange, ASME B16.5 flange specification', 'Plate and flat bar only for blind flanges and reducing flanges without hubs.'],
      ['https://law.resource.org/pub/in/bis/S08/is.13159.1.1993.pdf', 'IS 13159 (Part 1): 1993, Pipe flanges and flanged fittings (PDF)', 'The same rule in the Indian standard.'],
      ['https://services.bis.gov.in/tmp/SR6392.pdf', 'BIS, IS 6392 review note (PDF)', 'The plate flange as a type of steel pipe flange.'],
      ['https://cdn.standards.iteh.ai/samples/1866/6388b655d387475a9ac03b811d74511f/SIST-EN-1092-1-2002.pdf', 'EN 1092-1:2001 (sample pages, PDF)', 'The types that may not be made from plate.'],
      ['https://apiint.com/awwa-c207-flanges/', 'API International, AWWA C207 flanges', 'Plate grades used for waterworks flanges.'],
      ['https://www.goa.gov.in/wp-content/uploads/2026/10/Indian-Boiler-Regulations-2026_Gazette-Notification1.pdf', 'Indian Boiler Regulations, 2026, Gazette copy (PDF)', 'How a carbon steel flange may be made.'],
      ['https://texasflange.com/blog/the-definitive-guide-to-carbon-steel-a105-flanges/', 'Texas Flange, Guide to A105 flanges', 'Strength of ASTM A105.'],
      ['https://digeca.tatasteel.com/blogs/astm-a36-equivalent-material-indian-standard-is-2062-e250', 'Tata Steel, ASTM A36 and IS 2062 E250', 'Strength of IS 2062 E250.'],
      ['https://www.twi-global.com/pdfs/files-public/bplamtear.pdf', 'TWI, Lamellar tearing (PDF)', 'Why rolled plate can open along its thickness.'],
      ['https://www.eng-tips.com/threads/asme-viii-div-1-appendix-2-2-d-1.373896', 'Eng-Tips, ASME VIII Division 1, Appendix 2-2(d)', 'The code text on hubbed flanges and plate.'],
      ['https://www.scribd.com/document/421159556/02-SAMSS-011-01-08-2018', 'Saudi Aramco 02-SAMSS-011, Forged steel flanges (copy)', 'The HIC test for blinds cut from plate.'],
      ['https://hghouston.com/discussion-forums/forumid/6/postid/1985/scope/posts/microstructure-difference-of-forged-and-rolled-flange', 'HG Houston forum, Microstructure of forged and rolled flanges', 'The macro-etch test, and the case of the welded “A105” part.'],
    ]}
    checked={['2026-12-25', '25 December 2026']}
    closing={{
      title: 'Not sure which one your line needs?',
      text: 'Send the service, the pressure, the temperature and the standard on the drawing. The written quote says for each line if it is forged or plate, and which certificate comes with it.',
    }}
  />
);

export default ForgedVsPlateFlange;
