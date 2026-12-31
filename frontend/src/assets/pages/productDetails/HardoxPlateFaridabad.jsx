import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Choose, OrderText } from '../../components/common/BuyerGuide.jsx';
import { plateKg } from '../../data/plateWeight.js';

// The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by SSAB, and that they deliver
// to Faridabad. It goes by road from Mumbai: never claim a yard, office or stock in Faridabad. Not an SSAB dealer
// (don't say or suggest it). Grades, cutting and minimum order are not confirmed: "the quote will say". No prices.
// This page is for factories and workshops. Crushers, stop orders and truck rules are on the Delhi NCR page.

const kg = (x) => Math.round(x).toLocaleString('en-US');

// SSAB's bend limits as multiples of the thickness: [across the rolling direction, along it, die opening].
const bend450 = [3.5, 4.5, 14];
const bend500 = (t) => (t < 15 ? [4, 4.5, 14] : [4.5, 5, 14]);
// SSAB's formula: tonnes = 1.6 × length × thickness² × tensile strength ÷ (10,000 × die opening). Right to about 20%.
const tonnes = (t, rm, w) => Math.round((1.6 * 1000 * t * t * rm) / (10000 * w * t));
// Pieces from one plate with a gap for the cut, in one layout.
const pieces = (w, l, a, b, gap = 5) => Math.floor((w + gap) / (a + gap)) * Math.floor((l + gap) / (b + gap));

const QUOTE = {
  product: 'Hardox plate for Faridabad',
  message: 'Grade: Hardox __. Thickness __ mm, size __ × __ mm, quantity __. Full plates or to drawing: __. Part: __. One order or monthly deliveries: __. Site: Faridabad / Ballabgarh / Palwal / __. Crane or forklift: __ tonnes. Needed by: __.',
  label: 'Get a quote for Faridabad',
  note: 'The quote comes in writing, with the delivery date on it.',
};

const ORDER = `Hardox 500 plate, 12 mm × 2000 mm × 6000 mm: 3 plates (about ${kg(plateKg(12, 2000, 6000) * 3)} kg)
Hardox 450 plate, 6 mm × 2000 mm × 6000 mm: 4 plates (about ${kg(plateKg(6, 2000, 6000) * 4)} kg)

Brand: SSAB Hardox only
Certificate: from SSAB, with the plate number marked on every plate and piece
Parts: bucket side plates and body floor (drawings attached)
Deliveries: first lot by __, then __ plates a month
Site: IMT Faridabad, Haryana
Unloading: crane, 5 tonnes
Please show separately: plate, cutting, freight, GST`;

const sections = [
  {
    id: 'parts',
    title: 'Which machine parts are worth making in Hardox?',
    body: (
      <>
        <P>Faridabad makes tractors, backhoe loaders, cranes and the parts that go into them. On most of these machines only a few parts touch soil or stone. Those are the ones where wear plate pays for itself.</P>
        <Tbl
          label="Machine parts made in Faridabad and the Hardox grade to start from"
          head={['Part', 'What wears it', 'Grade to start from']}
          rows={[
            ['Backhoe and excavator bucket shell', 'Digging and scraping, with knocks', '450 or 500 Tuf'],
            ['Side wear plates on a bucket', 'Hard sliding wear', '500'],
            ['Short wear strips under the bucket', 'Dragging over stone', '600'],
            ['Front loader bucket for a tractor', 'Sand, gravel, farm waste', '450, often thinner than mild steel'],
            ['Tipper and trailer body', 'Loads sliding out', '450 or 500 Tuf'],
            ['Boom, chassis and other parts that carry load', 'Stress, not wear', 'Structural steel, not Hardox'],
          ]}
          note="Bucket and body grades are SSAB’s suggestions. For a new part, test one set before you change the drawing."
        />
        <P>For load-carrying parts, read <A to="/blogs/hardox-vs-weldox-strenx/">Weldox (Strenx) vs Hardox</A>. SSAB does not guarantee the strength of Hardox, only its hardness.</P>
      </>
    ),
  },
  {
    id: 'bending',
    title: 'Can your press brake bend Hardox 500?',
    body: (
      <>
        <P><strong>Bending 10 mm Hardox 500 takes about {tonnes(10, 1650, 14)} tonnes for each metre of bend.</strong> Ordinary S355 plate needs about {tonnes(10, 550, 14)} tonnes in the same die. Check the press before you move a bent part from 450 to 500.</P>
        <Tbl
          label="Punch radius, die opening and press force for bending Hardox 450 and Hardox 500"
          head={['Plate', 'Smallest punch radius, across', 'Smallest punch radius, along', 'Smallest die opening', 'Force per metre']}
          rows={[8, 10, 12, 16].flatMap((t) => [['450', bend450, 1400], ['500', bend500(t), 1650]].map(([g, [x, y, w], rm]) => [
            `Hardox ${g}, ${t} mm`, `${Math.round(x * t * 10) / 10} mm`, `${Math.round(y * t * 10) / 10} mm`, `${w * t} mm`, `${tonnes(t, rm, w)} tonnes`,
          ]))}
          note="For a 90° bend. Across means that the bend line crosses the rolling direction. Force is worked out with SSAB’s formula, which is right to about 20%. A wider die needs less force."
        />
        <Ticks items={[
          <><strong>Springback is larger.</strong> Hard plate springs back more than mild steel. Older SSAB advice is a die angle of 70° or less for a 90° bend in Hardox 500.</>,
          <><strong>Stand to the side.</strong> If hard plate breaks in the press, pieces can fly towards the operator.</>,
          <><strong>Keep the bend off the stamp.</strong> The plate can start to crack at SSAB’s stamped marking.</>,
        ]} />
      </>
    ),
  },
  {
    id: 'drawing',
    title: 'What should the cutting drawing say?',
    body: (
      <>
        <Steps items={[
          'Mark the rolling direction on every part that will be bent. A part cut the wrong way round can crack in the press.',
          'Put all parts of one thickness on one list. They can share a plate, and you pay for less scrap.',
          'Show the holes. Drilling Hardox 500 on your own machine needs cobalt or carbide drills and low speed, so holes are easier to make while the plate is being cut.',
          'Ask for the grade and plate number on every piece. Cut pieces of 450 and 500 look the same.',
        ]} />
        <H3>Why the layout matters</H3>
        <P>Take a side plate of 200 × 600 mm. A plate of 2,000 × 6,000 mm gives {pieces(2000, 6000, 200, 600)} pieces if the long side of the part follows the long side of the plate, and {pieces(2000, 6000, 600, 200)} pieces if it lies across. If the part is bent, the bend decides the direction. If it is flat, take the second layout.</P>
      </>
    ),
  },
  {
    id: 'weld',
    title: 'Welding Hardox to a mild steel frame',
    body: (
      <>
        <P>Most buckets and bodies join Hardox to ordinary structural steel. The weld does not have to be as hard as the plate.</P>
        <Ticks items={[
          <><strong>Use a soft, low-hydrogen wire or electrode</strong> such as E7018. A softer weld takes up the stress better. Put a harder pass on top only where the weld itself gets worn.</>,
          <><strong>Preheat by thickness.</strong> SSAB asks for none on Hardox 450 up to 25 mm and on Hardox 500 up to 13 mm. From 13 to 30 mm, Hardox 500 needs 175 °C.</>,
          <><strong>Do not go over 225 °C</strong> between passes. The plate next to the weld gets softer.</>,
          <><strong>Start and stop away from corners.</strong> Most cracks begin there.</>,
        ]} />
      </>
    ),
  },
  {
    id: 'supply',
    title: 'Local stockist or supply from Mumbai?',
    body: (
      <>
        <P>We are not in Faridabad: our plate comes by road from Mumbai. That suits some orders and not others.</P>
        <Choose cards={[
          ['Buy from a local yard when', [
            'A machine is standing still and you need the plate today.',
            'You need one or two small pieces.',
            'You want to look at the plate before you pay.',
          ]],
          ['Ask us for a quote when', [
            'You buy full plates, or the same parts every month.',
            'You want SSAB’s certificate and the plate number on every piece.',
            'The same job needs flanges or pipe fittings as well.',
          ]],
        ]} />
        <P>Whoever you buy from, compare the stamp on the steel with the certificate. SSAB has warned about fake Hardox in India: <A to="/blogs/hardox-vs-ar400/">see how to check it</A>.</P>
        <H3>Delivery to Faridabad, Ballabgarh and Palwal</H3>
        <Ticks items={[
          <><strong>The truck does not have to enter Delhi.</strong> Faridabad is south of the city, so Delhi’s limits on trucks from other states do not apply.</>,
          <><strong>Plates up to 2.5 m wide</strong> travel on an ordinary trailer. Wider plate needs a permit.</>,
          <><strong>Tell us your crane.</strong> A 12 mm plate of 2 m × 6 m weighs {kg(plateKg(12, 2000, 6000))} kg, and a 20 mm plate {kg(plateKg(20, 2000, 6000))} kg.</>,
          <><strong>GST.</strong> A sale from Maharashtra to Haryana is between two states, so the invoice carries IGST. Send your GSTIN with the order.</>,
        ]} />
        <P>For crushers, stop orders and sites in Delhi, Gurugram, Noida or Ghaziabad, see <A to="/product-details/hardox-plate-delhi-ncr/">Hardox plate for Delhi NCR</A>.</P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'Copy this enquiry',
    body: (
      <>
        <P>Change the grade, sizes and dates. If you need the same parts every month, give the monthly quantity too.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'Are you a Hardox 500 stockist in Faridabad?', a: 'No, we have no yard in Faridabad. We supply Hardox plate made by SSAB from Mumbai. Send the thickness and size, and the quote will say if we can supply it and on which date it reaches you.' },
  { q: 'Which is better for a backhoe bucket, Hardox 450 or 500?', a: 'For the bent and welded shell, start with 450, or 500 Tuf if you need longer life. Use 500 for flat side wear plates and 600 for short wear strips. The shell takes knocks, and 450 takes them better than 500.' },
  { q: 'Can Hardox 500 be drilled in a normal workshop?', a: 'Yes, on a rigid machine with cobalt or carbide drills, low speed and steady feed. Tools wear quickly, so for many holes have them made when the plate is cut.' },
  { q: 'Can I use thinner plate if I change to Hardox?', a: 'Often, because it wears more slowly than mild steel. Hardox 450 at 6 mm weighs 25% less than an 8 mm plate. Check denting and stiffness on one trial part first.' },
  { q: 'Do you deliver to Ballabgarh and Palwal?', a: 'Yes. Both are on the same side of Delhi as Faridabad. Give the site address and what your crane or forklift can lift.' },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'Grades compared, weights and how to order.'],
  ['/product-details/hardox-plate-delhi-ncr/', 'Hardox plate for Delhi NCR', 'Crusher liners, winter stop orders and truck rules.'],
  ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'Hardness, impact test, sheet, bending and welding.'],
  ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'Check any size, thickness or flatness limit.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'Weight chart and what moves the rate.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'Hardness, bending and wear life compared.'],
];

const sources = [
  ['https://www.ssab.com/-/media/files/en/hardox/bending-hardox-wear-plate-105-en-v3-2024.pdf', 'SSAB, Bending Hardox (PDF)', 'Punch radius, die opening, tensile strength and the force formula.'],
  ['https://www.shapecut.com.au/wp-content/uploads/2014/06/012_SSAB_plate_bending_UK.pdf', 'SSAB, Bending and shearing, older edition (PDF)', 'The 70° die angle for Hardox 500.'],
  ['https://www.ssab.com/en/support/how-to-design/bucket-design/excavator-buckets-material-choice/heavy-duty-deep-buckets-hd/2-wear-strips', 'SSAB, Excavator bucket design', 'Grades for wear strips and side wear plates.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox_on_site_in_quarry_open_pit_mine-121-v5-2023.pdf', 'SSAB, Hardox in quarries and open-pit mines (PDF)', 'Grades for buckets and tipper bodies.'],
  ['https://www.ssab.com/en/-/media/files/en/hardox/hardox-welding-103env52024.pdf', 'SSAB, Welding of Hardox (PDF)', 'Electrodes, preheat and the 225 °C limit.'],
  ['https://www.ssab.com/-/media/files/en/hardox/machining-of-hardox-wear-plate104env22024.pdf', 'SSAB, Machining Hardox (PDF)', 'Drills and speeds.'],
  ['https://dcmsme.gov.in/dips/2016-17/DIP%20Faridabad.pdf', 'Ministry of MSME, Faridabad profile (PDF)', 'What Faridabad’s factories make.'],
  ['https://en.wikipedia.org/wiki/Action_Construction_Equipment', 'Wikipedia, construction equipment made in Faridabad', 'Cranes, backhoe loaders and tractors as local products.'],
  ['https://pib.gov.in/PressReleasePage.aspx?PRID=1635681', 'Press Information Bureau, vehicle dimensions', 'The 2.6 m width limit for vehicles.'],
  ['https://www.ssab.com/en-us/-/media/files/en/hardox/155--en--hardox-guarantees--v4--2024.pdf?m=20241024110822', 'SSAB, Hardox Guarantees (PDF)', 'What is guaranteed, stamping and certificate.'],
];

const HardoxPlateFaridabad = () => (
  <BuyerGuide
    crumbs={[['/product-details/hardox-plate/', 'Hardox Plate']]}
    crumb="Faridabad"
    h1="Hardox Plate Supplier for Faridabad: Hardox 500 and 450"
    answer="Remax supplies Hardox plate made by SSAB to factories and workshops in Faridabad, Ballabgarh and Palwal. It comes by road from Mumbai with SSAB’s certificate. If you make buckets, tipper bodies or machine parts, check three things first: the grade for each part, the force of your press brake and the rolling direction on the drawing."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-31', '31 December 2026']}
    closing={{ title: 'Need Hardox plate in Faridabad?', text: 'Send the grade, thickness, size and quantity, or attach the drawing. If you buy every month, say how many plates.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default HardoxPlateFaridabad;
