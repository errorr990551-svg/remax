import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { plateKg } from '../../data/plateWeight.js';

// The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by SSAB.
// They have not said they are an SSAB dealer or certified supplier, so don't say or suggest it.
// The body builders under "How thick" are SSAB's customers, not ours: never word it as our work.
// No prices or stock (CLAUDE.md).

const kg = (x) => Math.round(x).toLocaleString('en-US');

const QUOTE = {
  product: 'Hardox 450 plate',
  message: 'Hardox 450, thickness __ mm, size __ × __ mm, quantity __. Plate or sheet: __. Full plates or cut to drawing: __. Holes or bends: __. Used for: __. Impact test: yes / no. Delivery place: __. Needed by: __.',
  label: 'Get a Hardox 450 quote',
  note: 'The quote comes in writing, with the delivery date on it.',
};

const ORDER = `Hardox 450 plate, 8 mm × 2000 mm × 6000 mm: 10 plates (about ${kg(plateKg(8, 2000, 6000) * 10)} kg)
Hardox 450 plate, 16 mm, cut to drawing with bolt holes: 40 pieces

Made by: SSAB only
Certificate: from SSAB, with heat number and measured hardness (425 to 475 HBW)
Impact test: not needed / __ J at __°C, lengthwise or crosswise
Marking: grade and plate number on every cut piece
Please show separately: plate, cutting, freight, GST
Delivery place:
Needed by:`;

// SSAB's bend limits for Hardox 450 plate, as multiples of the thickness: [across, along, die opening]
const bend = (t) => (t < 8 ? [3, 3.5, 12] : [3.5, 4.5, 14]).map((k) => `${t * k} mm`);

const sections = [
  {
    id: 'data',
    title: 'Hardox 450 specification',
    body: (
      <>
        <Tbl
          label="Hardox 450 technical data"
          head={['Property', 'Hardox 450']}
          rows={[
            ['Hardness', '425 to 475 HBW in plate up to 80 mm thick'],
            ['Plate', '3.2 to 160 mm thick, up to 3,350 mm wide and 14,630 mm long'],
            ['Sheet', '2 to 8 mm hot-rolled, and 0.8 to 2.1 mm cold-rolled'],
            ['Yield strength', 'About 1,250 MPa (typical)'],
            ['Impact energy', 'About 50\u00a0J at −40°C (typical)'],
            ['Chemistry, highest %', 'C\u00a00.26, Si\u00a00.70, Mn\u00a01.60, P\u00a00.025, S\u00a00.010, Cr\u00a01.40, Ni\u00a01.50, Mo\u00a00.60, B\u00a00.005'],
            ['Carbon equivalent, 10 to 19.9 mm plate', 'CEV 0.52 and CET 0.39 at most'],
            ['Delivery condition', 'Quenched, or quenched and tempered'],
            ['Highest working temperature', '250°C'],
            ['Weight of 10 mm plate', '78.5 kg per m²'],
          ]}
          note="From SSAB, except the weight, which is our calculation. The chemistry is for plate and hot-rolled sheet. Cold-rolled sheet has lower limits."
        />
        <P>
          Read the word &ldquo;typical&rdquo; with care. It is what SSAB usually measures, not a promise. SSAB guarantees the hardness, thickness, flatness and bending of Hardox 450, but not its strength. For a part that has to carry the load of a machine, see <A to="/blogs/hardox-vs-weldox-strenx/">Hardox against Weldox (Strenx)</A>.
        </P>
      </>
    ),
  },
  {
    id: 'hardness',
    title: 'How hard is Hardox 450?',
    body: (
      <>
        <P>Hardox 450 is 425 to 475 on the Brinell scale (HBW) in plate up to 80 mm thick. The lower limit drops in very thick plate:</P>
        <Tbl
          label="Hardox 450 Brinell hardness by plate thickness"
          head={['Plate thickness', 'Hardness (HBW)']}
          rows={[
            ['3.2 to 80 mm', '425 to 475'],
            ['80.1 to 103 mm', '410 to 475'],
            ['103.1 to 160 mm', '390 to 475'],
          ]}
          note="The same 425 to 475 HBW is about 45 to 50 on the Rockwell C scale. That is a conversion, so order and check in HBW."
        />
        <Ticks
          items={[
            <><strong>It stays hard as it wears.</strong> SSAB says the middle of the plate has at least 90% of the lowest surface hardness. For Hardox 450 that is about 380&nbsp;HBW.</>,
            <><strong>How SSAB tests it.</strong> The surface is ground first, and the reading is taken 0.5 to 3&nbsp;mm below the skin. There is at least one test for every heat and every 40&nbsp;tonnes.</>,
            <><strong>What your certificate should show.</strong> The grade, the heat number and a measured hardness inside the range for your thickness.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'impact',
    title: 'Does Hardox 450 come with a Charpy impact test?',
    body: (
      <>
        <P>Only if you ask for it. SSAB gives a typical value for Hardox 450, and tests the plate you buy when the order says so.</P>
        <Tbl
          label="Charpy impact energy of Hardox grades"
          head={['Grade', 'Typical impact energy at −40°C']}
          rows={[
            ['Hardox 400', '45\u00a0J'],
            ['Hardox 450', '50\u00a0J'],
            ['Hardox 500', '37\u00a0J'],
            ['Hardox 600', '20\u00a0J'],
          ]}
          note={'From SSAB, for 20\u00a0mm plate, with a 10\u00a0×\u00a010\u00a0mm bar cut lengthwise. Each value is the average of three tests, and none of them is guaranteed.'}
        />
        <P>If your job needs an impact value, settle these points before you order:</P>
        <Ticks
          items={[
            <><strong>The lowest value and the temperature.</strong> On its own, &ldquo;impact tested&rdquo; tells you neither.</>,
            <><strong>The direction.</strong> SSAB&rsquo;s 50&nbsp;J is for a bar cut lengthwise. Say if you need it crosswise.</>,
            <><strong>Thin plate.</strong> Below 12&nbsp;mm the test bar is smaller, and so is the reading. With a 10&nbsp;×&nbsp;5&nbsp;mm bar, 25&nbsp;J counts as 50&nbsp;J.</>,
            <><strong>A guaranteed value.</strong> Hardox 500 Tuf comes with one: 27&nbsp;J crosswise at −20°C in plate from 8.1 to 38.1&nbsp;mm.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'sheet',
    title: 'Can you get Hardox 450 in thin sheet?',
    body: (
      <>
        <P>Yes, SSAB makes it from 0.8 mm. There are three forms, and from 3.2 to 8 mm two of them overlap:</P>
        <Tbl
          label="Hardox 450 sheet and plate compared"
          head={['Form', 'Thickness', 'Widest', 'Out of flat over 1\u00a0m, at most']}
          rows={[
            ['Cold-rolled sheet', '0.8 to 2.1 mm', '1,500 mm', '6 mm'],
            ['Hot-rolled sheet', '2 to 8 mm', '1,650 mm', '3 mm'],
            ['Plate', '3.2 to 160 mm', '3,350 mm', '7 mm at 4 mm thick'],
          ]}
          note="From SSAB. The width of cold-rolled sheet is from its 2016 data sheet. Plate gets flatter as it gets thicker, and it does not come in the full width in every thickness."
        />
        <Ticks
          items={[
            <><strong>Say sheet or plate.</strong> At the same thickness, hot-rolled sheet is flatter and plate can be wider. Tell us which one you want, and the quote will say what we can supply.</>,
            <><strong>Order in millimetres, not gauge.</strong> 14 gauge is 1.90&nbsp;mm on the American steel chart and 2.03&nbsp;mm on the old British one.</>,
            <><strong>Below 2.5&nbsp;mm, hardness is not guaranteed.</strong> SSAB guarantees the tensile strength instead.</>,
          ]}
        />
        <P>To check a thickness and width, use the <A to="/product-details/hardox-plate-sizes/#check">Hardox size checker</A>.</P>
      </>
    ),
  },
  {
    id: 'thickness',
    title: 'What thickness do body builders use?',
    body: (
      <>
        <P>These examples of Hardox 450 come from SSAB&rsquo;s own articles. Use them as a starting point, not as a rule:</P>
        <Tbl
          label="Published thicknesses of Hardox 450 in truck bodies"
          head={['Part', 'Hardox 450 used', 'What it replaced']}
          rows={[
            ['Tipper for sand, stone and asphalt: floor', '6 to 10 mm', '8 to 12 mm'],
            ['The same tipper: sides', '4 to 8 mm', '6 to 10 mm'],
            ['Tipper body in one thickness', '6 mm for floor, sides and door', 'Not stated'],
            ['Truck side walls', '2.5 and 3 mm', '4 mm'],
            ['Tipper bodies usually made of S355 steel', '2.5 to 5 mm', '5 to 6 mm of S355'],
            ['Refuse trucks', '2 to 4 mm', 'Not stated'],
            ['Concrete mixers', '3 to 5 mm', 'Not stated'],
          ]}
          note="The first tipper is by KH-Kipper (Poland), the 6 mm body by Joper (Mexico) and the side walls by Fuhrmann (Austria). They are SSAB’s customers, not ours."
        />
        <Fig
          src="/images/guides/hardox-450-tipper-body-thickness.webp"
          alt="A loaded tipper body seen from behind. The sides are marked 4 to 8 mm and the floor 6 to 10 mm."
          caption="The KH-Kipper tipper from the table. The new body weighs about 500&nbsp;kg less than the old one."
        />
        <P>
          Thinner plate means more load. Going from 8 to 6 mm saves 15.7 kg on every square metre, or about {kg(2 * 7.85 * 5 * 2.3)}&nbsp;kg on a floor of 5&nbsp;m&nbsp;×&nbsp;2.3&nbsp;m. But a thin floor can dent before it wears out. If you carry large rock, or load from a height, ask the body builder to check for dents first.
        </P>
      </>
    ),
  },
  {
    id: 'workshop',
    title: 'Welding, bending and cutting Hardox 450',
    body: (
      <>
        <H3>Preheat for welding</H3>
        <Tbl
          label="Preheat temperature for welding Hardox 450"
          head={['Thickness of one plate', 'Preheat']}
          rows={[
            ['Up to 25 mm', 'None'],
            ['25.1 to 40 mm', '125°C'],
            ['40.1 to 160 mm', '150°C'],
          ]}
          note="From SSAB, for a heat input of 1.7 kJ/mm or more. The thicker plate in the joint decides. Add 25°C if the air is damp or below 5°C, and another 25°C if the heat input is 1.0 to 1.69 kJ/mm. Keep the steel at 225°C or less between passes."
        />
        <P>Use a soft filler, with a yield strength of up to 500 MPa and no more than 5&nbsp;ml of hydrogen in 100&nbsp;g of weld metal. The weld is softer than the plate, so put joints where there is least wear.</P>
        <H3>Bend radius</H3>
        <Tbl
          label="Smallest punch radius for Hardox 450 plate"
          head={['Plate thickness', 'Punch radius, across', 'Punch radius, along', 'Die opening']}
          rows={[4, 6, 8, 10, 12, 16].map((t) => [`${t} mm`, ...bend(t)])}
          note="The smallest sizes SSAB gives for a 90° bend in plate. Across means that the bend line crosses the rolling direction of the plate, and along means that it runs the same way. Sheet has its own table."
        />
        <P>Bend across the rolling direction if you can, and mark that direction on your drawing. A radius that is safe across it can crack the plate along it. Keep the bend line off SSAB&rsquo;s stamp too, because the plate can crack there.</P>
        <H3>Cutting and drilling</H3>
        <Ticks
          items={[
            <><strong>Gas cutting or oxygen plasma.</strong> No preheat below 40&nbsp;mm. Then 100°C up to 49.9&nbsp;mm, 150°C up to 69.9&nbsp;mm and 175°C from 70&nbsp;mm.</>,
            <><strong>Laser or nitrogen plasma.</strong> Do not preheat. SSAB says that it makes the cut edge worse.</>,
            <><strong>Drilling.</strong> A cobalt drill (8% cobalt) will do for a few holes. For many holes use carbide on a steady machine, or have them made before delivery.</>,
            <><strong>Heating.</strong> Stay below 250°C if you warm the plate to bend or straighten it. Above that it loses hardness, and it is not made to be heat-treated again.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'grade',
    title: 'When is another grade the better buy?',
    body: (
      <>
        <P>Hardox 450 suits parts that are bent, welded and hit, such as tipper bodies, buckets, chutes and hoppers. Look at another grade in these cases:</P>
        <Tbl
          label="When to choose a grade other than Hardox 450"
          head={['Your part', 'Look at', 'Why']}
          rows={[
            ['Has tight bends or a lot of machining, and light wear', 'Hardox 400', 'It is softer (370 to 430 HBW), so it bends and drills more easily.'],
            ['Is bolted on, and stone slides over it all day', 'Hardox 500 or 600', 'It is harder, so it usually wears more slowly. It also needs a wider bend and more preheat.'],
            ['Is a tipper body where every kilo counts', 'Hardox 500 Tuf', 'SSAB estimates that 5 mm lasts at least as long as 6 mm of Hardox 450, at about 17% less weight.'],
            ['Works above 250°C', 'Hardox HiTemp', 'SSAB makes it for heat. Hardox 450 would go soft.'],
          ]}
          note="Name the grade you want on the form, and the quote will say if we can supply it."
        />
        <P>Still deciding? <A to="/blogs/hardox-400-vs-450/">Compare Hardox 400 and 450</A> in detail.</P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to order Hardox 450',
    body: (
      <>
        <Ticks
          items={[
            <><strong>Genuine plate.</strong> The Hardox plate we supply is made by SSAB and comes with SSAB&rsquo;s certificate.</>,
            <><strong>Full plates or cut pieces.</strong> Say which you want. For pieces, list the sizes and holes, and the quote will say if we can supply them cut.</>,
            <><strong>A written quote.</strong> It says what we can supply and when, with the delivery date in writing.</>,
            <><strong>Large or repeat orders.</strong> Send the full quantity. If you want it in several deliveries, say so, and the quote will say if we can do it.</>,
          ]}
        />
        <H3>What to write on the order</H3>
        <P>Change the sizes and send this to every seller you ask, so that all the quotes answer the same question.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
        <H3>When the plate arrives</H3>
        <Steps
          items={[
            'Find the grade and the plate number on the steel. SSAB stamps them in. Plate of 5\u00a0mm or less is marked in ink or paint.',
            'Match the plate number to SSAB’s certificate.',
            'Read the hardness on the certificate. It should be 425 to 475 HBW for plate up to 80\u00a0mm.',
            'Check that every cut piece carries the plate number too. Once they are cut, 450 and 500 look the same.',
          ]}
        />
        <P>SSAB has warned about fake plate sold in India under the Hardox name. <A to="/blogs/hardox-vs-ar400/">See how to spot it</A>, whoever you buy from.</P>
      </>
    ),
  },
];

const faqs = [
  { q: 'What is Hardox 450?', a: 'It is a wear plate made by SSAB, hardened to 425 to 475 Brinell. The number in the name is its nominal hardness. It is used where stone, sand, ore or scrap would wear ordinary steel away, such as tipper bodies, buckets, chutes and hoppers.' },
  { q: 'Is HB450 steel the same as Hardox 450?', a: 'Not always. HB450 and AR450 are general names for steel of about 450 Brinell, and any mill can use them. Only SSAB makes Hardox 450, with its own limits for hardness, thickness and flatness. If you accept another mill’s plate, ask for its data sheet and compare.', more: ['/blogs/hardox-vs-ar400/', 'Compare Hardox with AR400, AR450 and AR500'] },
  { q: 'What is Hardox 450 in HRC?', a: 'About 45 to 50 HRC, converted from 425 to 475 HBW. Conversions are only approximate, and SSAB tests in Brinell, so write HBW on your order.' },
  { q: 'Can Hardox 450 be welded without preheat?', a: 'Yes, in normal conditions, if each plate in the joint is 25 mm or thinner. From 25.1 to 40 mm SSAB asks for 125°C, and above 40 mm for 150°C. Add 25°C in damp air or below 5°C.' },
  { q: 'What temperature can Hardox 450 take?', a: 'Up to 250°C. Above that it loses hardness, and the hardness does not come back when it cools. This covers hot loads as well as heating it in the workshop.' },
  { q: 'What is the difference between Hardox 450 sheet and plate?', a: 'Sheet is cut from a coil. It is 0.8 to 8 mm thick and up to 1,650 mm wide. Plate is 3.2 to 160 mm thick and up to 3,350 mm wide. From 3.2 to 8 mm SSAB makes both. At those thicknesses the sheet is flatter, so say which one you want.' },
  { q: 'Can I buy Hardox 450 cut to size?', a: 'Hardox 450 can be cut by laser, plasma, gas or water jet. Send a list with the thickness, sizes, holes and quantity, and the quote will say if we can supply it cut. Ask for the plate number on every piece.' },
  { q: 'What is the price of Hardox 450 plate?', a: 'It is priced by weight, and the rate changes with the thickness, quantity and cutting. Send the size and quantity, and you get a written price.', more: ['/product-details/hardox-plate-price/', 'See the weight chart and what moves the price'] },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'Grades compared, and how to check that plate is genuine.'],
  ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'Size checker, thickness and flatness limits.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'Weight chart, calculator and what moves the rate.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'Hardness, bending and wear life compared.'],
  ['/blogs/hardox-vs-ar400/', 'Hardox vs AR400, AR450 and AR500', 'When plate from another mill will do.'],
  ['/product-details/hardox-plate-delhi-ncr/', 'Hardox plate for Delhi NCR', 'Grades by job, delivery and truck rules.'],
  ['/product-details/hardox-plate-faridabad/', 'Hardox plate for Faridabad', 'Hardox 500 and 450 for machine builders and workshops.'],
];

const sources = [
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program/450', 'SSAB, Hardox 450', 'Hardness, thickness range, strength, impact energy, chemistry and highest temperature.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/guarantee/thickness-flatness-bending', 'SSAB, Thickness, flatness and bending', 'What is guaranteed, and the flatness limits.'],
  ['https://www.ssab.com/en-us/-/media/files/en/hardox/155--en--hardox-guarantees--v4--2024.pdf?m=20241024110822', 'SSAB, Hardox Guarantees (PDF)', 'Hardness in the middle of the plate, stamping and certificate.'],
  ['https://www.ssab.com/-/media/files/en/hardox/2067-us-hardness-conversion-of-thin-hardox-wear-sheet.pdf', 'SSAB, Hardness of thin Hardox sheet (PDF)', 'Sheet below 2.5 mm.'],
  ['https://www.abraservice.com/-/media/files/en/hardox/dimensions/dimensionprogramhardox-45020250313v2.pdf?m=20250528075053', 'SSAB, Hardox 450 sizes (PDF, on Abraservice)', 'Widths and lengths of plate and sheet. Abraservice belongs to SSAB.'],
  ['https://irp.cdn-website.com/8eea397b/files/uploaded/Data_sheet_1022uk_Hardox_450_CR_Sheet_2016-03-02_56_371857150_en.pdf', 'SSAB, Hardox 450 cold-rolled sheet, 2016 (PDF, a copy)', 'Width of cold-rolled sheet.'],
  ['https://www.ssab.com/en/support/how-to-process/how-to-weld/preheating-and-interpass-temperature/recommended-interpass-preheating-temperature', 'SSAB, Recommended preheating temperature', 'Preheat by thickness, and the limit between passes.'],
  ['https://www.ssab.com/en/-/media/files/en/hardox/hardox-welding-103env52024.pdf', 'SSAB, Welding of Hardox (PDF)', 'Filler, hydrogen, damp air and cold weather.'],
  ['https://www.ssab.com/-/media/files/en/hardox/bending-hardox-wear-plate-105-en-v3-2024.pdf', 'SSAB, Bending Hardox (PDF)', 'Punch radius and die opening.'],
  ['https://www.ssab.com/-/media/files/en/hardox/cutting-recommendations-for-hardox-wear-plate-106env32025.pdf', 'SSAB, Cutting Hardox (PDF)', 'Preheat before gas and plasma cutting.'],
  ['https://www.ssab.com/-/media/files/en/hardox/machining-of-hardox-wear-plate104env22024.pdf', 'SSAB, Machining Hardox (PDF)', 'Drills for a few holes and for many.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/customer-cases/2021/kh-kipper', 'SSAB, KH-Kipper', 'Tipper with a 6 to 10 mm floor, and the 500 kg saved.'],
  ['https://www.ssab.com/en/news/2021/12/joper-from-mexico', 'SSAB, Joper', 'Tipper body in 6 mm throughout.'],
  ['https://www.ssab.com/en-us/brands-and-products/hardox/customer-cases/2021/fuhrmann', 'SSAB, Fuhrmann', 'Side walls in 2.5 and 3 mm.'],
  ['https://www.ssab.com/en/news/2016/03/lighter-vehicles-and-more-efficient-production-with-hardox-strip', 'SSAB, Lighter vehicles with Hardox strip', 'Refuse trucks, concrete mixers, and tippers that were made of S355.'],
  ['https://www.ssab.com/-/media/files/en/hardox/tech-support-65-upgrading-from-hardox-450-to-hardox-500-tuf-932env42025.pdf?m=20260227105821', 'SSAB, From Hardox 450 to 500 Tuf (PDF)', 'The weight and wear life estimate, and the guaranteed impact energy of 500 Tuf.'],
  ['https://www.eklavyatech.com/knowledge-hardness-conversion-hrc-hb-hv-tensile-astm-e140.html', 'Eklavya, Hardness conversion to ASTM E140', 'Brinell to Rockwell C.'],
  ['https://en.wikipedia.org/wiki/Gauge_(sheet_metal)', 'Wikipedia, Sheet metal gauge', 'The American steel gauge.'],
  ['https://en.wikipedia.org/wiki/Standard_wire_gauge', 'Wikipedia, Standard wire gauge', 'The British gauge.'],
];

const Hardox450Plate = () => (
  <BuyerGuide
    crumbs={[['/product-details/hardox-plate/', 'Hardox Plate']]}
    crumb="Hardox 450"
    h1="Hardox 450 Plate in India: Hardness, Sizes and Welding"
    answer="Hardox 450 is wear plate made by SSAB, with a hardness of 425 to 475 Brinell (HBW). It comes as plate from 3.2 to 160 mm and as sheet from 0.8 mm. Plate up to 25 mm can be welded without preheat in normal conditions. Remax supplies SSAB Hardox plate from Mumbai with SSAB’s certificate. Send your size, and the quote will say what we can supply."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Need Hardox 450 plate?', text: 'The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. Send the thickness, size and quantity, or a drawing if you want cut pieces.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default Hardox450Plate;
