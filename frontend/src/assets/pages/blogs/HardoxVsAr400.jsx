import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';

// Hardox figures: SSAB data sheets. AR400/450/500 ranges: data sheets of Steel Warehouse, Leeco Steel
// and AA Steel, plus NLMK Quard (sellers: not named on the page). The owner confirmed on 24 December 2026
// that the Hardox plate they supply is made by SSAB. They have not said they are an SSAB dealer or
// certified supplier, or whose AR plate they supply, so don't say or suggest either.

const QUOTE = {
  product: 'Wear plate: Hardox or AR400 / AR450 / AR500',
  message: 'Grade: Hardox 400 / 450 / 500 only, or any mill in the same hardness range: __. Thickness __ mm, size __ × __ mm, quantity __ plates. Cut to size: yes / no. Used for: __. Delivery place: __.',
  label: 'Get a wear plate quote',
  note: 'The quote comes in writing, with the delivery date on it.',
};

const ORDER = `Wear plate, 450 grade
Option A: Hardox 450 (SSAB) only, no substitute
Option B: any mill, 425 to 475 HBW, with mill and grade named on the quote
Size: 10 mm × 2000 mm × 6000 mm
Quantity: 6 plates
Cutting: none / to drawing no. __
Will be: bolted / welded / bent
Certificate: mill certificate with heat number and measured hardness
Delivery place:`;

const sections = [
  {
    id: 'compare',
    title: 'Hardox and AR plate side by side',
    body: (
      <>
        <Tbl
          label="Hardox compared with AR400, AR450 and AR500 plate"
          head={['', 'AR400, AR450, AR500', 'Hardox 400, 450, 500']}
          rows={[
            ['What the name means', 'AR is short for abrasion resistant. The number is the rough Brinell hardness.', 'A brand of wear plate. The number is also the rough Brinell hardness.'],
            ['Who makes it', 'Many mills', 'SSAB only'],
            ['Standard behind it', 'None from ASTM. Each mill sets its own limits.', 'SSAB’s own data sheet, the same for every plate of that grade'],
            ['Hardness, 400 grade', 'About 360 to 440 HBW, depending on the mill', '370 to 430 HBW'],
            ['Hardness, 450 grade', 'About 420 to 480 HBW', '425 to 475 HBW up to 80 mm thick'],
            ['Hardness, 500 grade', 'About 450 to 540 HBW', '470 to 530 HBW up to 32 mm thick, 450 to 540 above'],
            ['Hardness in the middle of the plate', 'Ask the mill', 'At least 90% of the guaranteed minimum'],
            ['Bending and welding data', 'Ask the mill', 'Published by thickness'],
          ]}
          note="AR ranges are taken from several mills’ and stockists’ data sheets. The one that counts is the data sheet for the plate you are offered."
        />
        <Fig
          src="/images/guides/hardox-vs-ar400-ar450-ar500-hardness.webp"
          alt="Hardness ranges in HBW. 400 grade: AR 360 to 440, Hardox 370 to 430. 450 grade: AR 420 to 480, Hardox 425 to 475. 500 grade: AR 450 to 540, Hardox 470 to 530."
          caption="The Hardox range is narrower in every grade. Hardox figures are for plate up to 80 mm (400 and 450) and 32 mm (500)."
        />
      </>
    ),
  },
  {
    id: 'ar400',
    title: 'Why two AR400 plates can wear so differently',
    body: (
      <>
        <P>
          There is no ASTM standard for AR400. Any mill can roll a hard plate and sell it under that name, so the name alone doesn&rsquo;t tell you how the plate was made or how long it will last.
        </P>
        <P>
          Researchers at Tampere University of Technology in Finland tested this. They took <strong>15 plates sold as 400 grade</strong> from makers around the world and wore them down with granite gravel. The difference in metal lost was <strong>more than 50%</strong>. They concluded that hardness alone does not predict wear.
        </P>
        <P>So before you accept a cheaper AR400, ask three questions: which mill made it, what hardness was measured on this heat, and how thick was the plate when it was tested.</P>
      </>
    ),
  },
  {
    id: 'life',
    title: 'Does Hardox last longer than AR400?',
    body: (
      <>
        <P>A harder grade does, and by how much depends on what wears the plate. Between two plates of the same grade, the tests above show that the mill matters too. SSAB published this example for lined equipment in quarries and mines:</P>
        <Tbl
          label="Relative wear life in SSAB’s quarry example"
          head={['Plate', 'Relative life (mild steel = 1)']}
          rows={[
            ['Mild steel', '1.0'],
            ['AR 400', '2.4'],
            ['AR 450', '3.4'],
            ['Hardox 500', '4.8'],
          ]}
          note="From SSAB, which makes Hardox, so treat it as the maker’s example and not as a promise for your job."
        />
        <P>
          In that example the Hardox 500 lining cost about 21% more than AR 400 once it was fitted, but about 40% less for each day it ran. Notice that it compares a 500 grade with a 400 grade, so part of the gain comes simply from a harder plate.
        </P>
        <H3>Do the same sum for your own job</H3>
        <Steps
          items={[
            'Add up what one lining costs you: plate, cutting, freight, fitting and the hours the machine stands still.',
            'Divide by the days or tonnes the lining lasts.',
            'Do it for both plates. The lower figure is the cheaper plate, whatever the rate per kg.',
          ]}
        />
        <P>If you don&rsquo;t know how long the better plate will last, line half the area with each and measure the thickness after a month.</P>
      </>
    ),
  },
  {
    id: 'grades',
    title: 'Hardox 400, 450, 500 or 500 Tuf?',
    body: (
      <>
        <Tbl
          label="Hardox grades compared"
          head={['Grade', 'Hardness (HBW)', 'Plate thickness', 'Typical yield strength', 'Welds without preheat up to', 'Smallest punch radius for 10 mm plate']}
          rows={[
            ['Hardox 400', '370 to 430', '4 to 130 mm', '1100 MPa', '20 mm', '30 mm'],
            ['Hardox 450', '425 to 475', '3.2 to 160 mm', '1250 MPa', '25 mm', '35 mm'],
            ['Hardox 500', '470 to 530', '4 to 103 mm', '1400 MPa', '13 mm', '40 mm'],
            ['Hardox 500 Tuf', '475 to 505', '4 to 38.1 mm', '1370 MPa', '16 mm', '35 mm'],
          ]}
          note="From SSAB. Hardness limits are wider for thick plate. Yield strength is typical, not guaranteed. The welding limit is for a single plate thickness. The punch radius is for a 90° bend across the rolling direction; bending along it needs a larger radius."
        />
        <Ticks
          items={[
            <><strong>450 is the usual choice</strong> for tipper bodies, buckets and hoppers. It is harder than 400 and still easy to weld. <A to="/blogs/hardox-400-vs-450/">See 400 against 450</A>.</>,
            <><strong>500 suits plates that slide against hard rock</strong> and are mostly bolted on. It needs preheat above 13 mm and a wider bend radius.</>,
            <><strong>500 Tuf</strong> has the hardness of 500 and bends like 450. SSAB estimates that it lasts about 50% longer than 450. It comes in fewer thicknesses.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'brands',
    title: 'Hardox, Raex and Quard',
    body: (
      <>
        <P>Hardox is not the only branded wear plate. If a seller offers another name, compare the hardness limits on its data sheet, not the brand.</P>
        <Tbl
          label="Branded wear plates compared by hardness"
          head={['Brand', 'Mill', '400 grade', '450 grade', '500 grade']}
          rows={[
            ['Hardox', 'SSAB', '370 to 430', '425 to 475', '470 to 530'],
            ['Quard', 'NLMK', '370 to 430', '420 to 480', '470 to 530'],
            ['Raex', 'SSAB', '360 to 440', '420 to 500', '470 to 540'],
          ]}
          note="Hardness in HBW. Raex figures come from an older Ruukki overview, so ask for the current data sheet. Hardox and Raex are SSAB brands, and Quard is an NLMK brand."
        />
      </>
    ),
  },
  {
    id: 'choose',
    title: 'Which plate to buy',
    body: (
      <Choose
        cards={[
          ['AR plate from any mill is fine when', [
            'Wear is light or moderate, and changing the plate is quick.',
            'It is cut and bolted on, with little welding or bending.',
            'The seller names the mill and shows the measured hardness.',
            'Your drawing gives a hardness range and no brand.',
          ]],
          ['Pay for Hardox or another named brand when', [
            'Changing the plate stops production.',
            'You will bend it, or weld it into a body, bucket or hopper.',
            'You want to go thinner to carry more payload.',
            'Your customer or drawing names the brand.',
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
        <P>&ldquo;Hardox or equivalent&rdquo; gets you quotes that can&rsquo;t be compared. Ask for both options, priced separately, and make every seller name the mill.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
        <P>For plate weights and what moves the price, see <A to="/product-details/hardox-plate-price/">how Hardox plate is priced</A>.</P>
      </>
    ),
  },
  {
    id: 'check',
    title: 'How to check the plate that arrives',
    body: (
      <>
        <Steps
          items={[
            'Find the marking on the plate. SSAB stamps the grade and a plate number into Hardox. Plate of 5 mm or less is marked in ink or paint instead.',
            'Match that number to the certificate. It should name the mill, the heat and the measured hardness.',
            'Don’t go by colour. Primed Hardox is normally red with SSAB and the grade painted across the top, but anyone can copy paint.',
            'If you test hardness yourself, grind first. SSAB measures on a surface milled 0.5 to 3 mm below the skin, so a reading on raw plate can mislead you.',
            'If anything doesn’t match, send photos and the certificate to the mill before you cut the plate.',
          ]}
        />
        <Callout title="Fake plate is a real problem in India">
          <p>In 2025 SSAB warned about plate sold in India under the Hardox name with false certificates. Ask every seller to put the mill&rsquo;s name on the quotation. The Hardox plate we supply is made by SSAB and comes with SSAB&rsquo;s certificate, so check ours the same way.</p>
        </Callout>
      </>
    ),
  },
];

const faqs = [
  { q: 'Is Hardox the same as AR400?', a: 'No. Hardox 400 sits inside the AR400 hardness range, but AR400 is a general name any mill can use and Hardox is SSAB’s brand. SSAB publishes limits for hardness, thickness, flatness and bending. For other AR400 plate you need the data sheet of the mill that made it.' },
  { q: 'Which Hardox grade matches AR400, AR450 and AR500?', a: 'By hardness, Hardox 400, Hardox 450 and Hardox 500. Equal hardness does not mean equal wear life, bending or welding, so check those on the data sheet if they matter for your part.' },
  { q: 'Is AR500 harder than Hardox 450?', a: 'Usually. AR500 is roughly 450 to 540 HBW and Hardox 450 is 425 to 475 HBW, so the ranges overlap a little. The harder plate wears more slowly against sliding rock, but it is harder to bend and needs preheat from a smaller thickness.' },
  { q: 'Can AR400 plate be welded without preheat?', a: 'Often, in thin plate. SSAB’s table shows no preheat for Hardox 400 up to 20 mm, Hardox 450 up to 25 mm and Hardox 500 up to 13 mm. Those limits are for Hardox. For another mill’s AR400, use that mill’s welding guide.' },
  { q: 'Can AR400 or Hardox be used as structural steel?', a: 'Not where a structural code applies. SSAB says it does not guarantee yield or tensile strength for Hardox. Load-carrying parts are normally made from a structural steel such as Strenx.', more: ['/blogs/hardox-vs-weldox-strenx/', 'Compare Hardox with Strenx (Weldox)'] },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'Grades, sizes and how to ask for a quote.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'What moves the price, plate weights and an offer calculator.'],
  ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'Hardness, impact test, sheet, bending and welding.'],
  ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'Size checker, thickness and flatness limits.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'The two grades most buyers choose between.'],
  ['/blogs/hardox-vs-weldox-strenx/', 'Weldox (Strenx) vs Hardox', 'Structural steel against wear steel.'],
  ['/product-details/hardox-plate-delhi-ncr/', 'Hardox plate for Delhi NCR', 'Grades by job, delivery and truck rules.'],
  ['/product-details/hardox-plate-faridabad/', 'Hardox plate for Faridabad', 'Hardox 500 and 450 for machine builders and workshops.'],
  ['/product-details/hardox-plate-uae/', 'Hardox plate for the UAE', 'Which sizes fit a container, duty and papers.'],
  ['/product-details/boiler-quality-plate/', 'Boiler quality plate', 'Pressure vessel plate, for parts that hold pressure.'],
  ['/blogs/mtc-en10204-explained/', 'EN 10204 certificates', 'What a 3.1 and a 3.2 certificate prove.'],
];

const sources = [
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program/450', 'SSAB, Hardox 450', 'Hardness by thickness, how hardness is tested, core hardness. SSAB’s pages for 400, 500 and 500 Tuf were used in the same way.'],
  ['https://www.ssab.com/en/news/2025/03/hardox-500-unearths-its-wear-savings-for-stationary-equipment-in-quarries-and-mines', 'SSAB, Hardox 500 in quarries and mines', 'The relative life and cost example.'],
  ['https://www.researchgate.net/publication/262890532_Effects_of_composition_and_microstructure_on_the_abrasive_wear_performance_of_quenched_wear_resistant_steels', 'Ojala and others, Wear, volume 317 (2014)', 'Wear tests on 15 commercial 400 grade steels.'],
  ['https://www.ssab.com/en/support/how-to-process/how-to-weld/preheating-and-interpass-temperature/recommended-interpass-preheating-temperature', 'SSAB, Recommended preheating temperature', 'Thickness limits for welding without preheat.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/guarantee/thickness-flatness-bending', 'SSAB, Thickness, flatness and bending', 'Bend radius by grade and thickness.'],
  ['https://www.ssab.com/en/support/how-to-design/wear-design/wear-design/introduction-to-wear/hardox-grades', 'SSAB, Hardox grades', 'No guaranteed yield or tensile strength for Hardox.'],
  ['https://www.ssab.com/en-us/-/media/files/en/hardox/155--en--hardox-guarantees--v4--2024.pdf?m=20241024110822', 'SSAB, Hardox Guarantees (PDF)', 'How Hardox plate is stamped, painted and certified.'],
  ['https://qt.nlmk.com/quard/', 'NLMK, Quard', 'Quard hardness ranges.'],
  ['https://www.kicherer.de/fileadmin/user_upload/bilder/pdf/RAEX_UEBERSICHT_STAEHLE.pdf', 'Raex overview (German)', 'Raex hardness ranges.'],
  ['https://www.prnewswire.com/in/news-releases/steelmaker-ssab-the-manufacturer-of-hardox-wear-plate-cracks-down-on-trademark-infringement-in-india-302458958.html', 'SSAB press release, 27 May 2025', 'The warning about fake plate and certificates in India.'],
];

const HardoxVsAr400 = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Hardox vs AR400"
    h1="Hardox vs AR400, AR450 and AR500: Which Plate to Buy"
    answer="AR400 is a general name for wear plate of about 400 Brinell. Many mills make it, and no ASTM standard covers it. Hardox is SSAB’s brand of wear plate, sold with published hardness limits. Buy AR400 where wear is moderate and a plate change is cheap. Pay for Hardox or another named brand where downtime, bending or welding matters."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Need wear plate?', text: 'The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. Send the grade, thickness, plate size and quantity. If AR plate from another mill will do, say so and ask us to name the mill.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default HardoxVsAr400;
