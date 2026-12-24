import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { PlateContainer } from '../../components/products/PlateTools.jsx';
import { plateKg, platesPerBox } from '../../data/plateWeight.js';

// The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by SSAB, and that they
// ship it to the UAE. They have not said they are an SSAB dealer or certified supplier, so don't say or
// suggest it. SSAB sells in the UAE through its own centre in Sharjah: say so honestly, and never print its
// contact details. No prices or sailing days (CLAUDE.md and FACTS.md). Duty and tax here are rates, not prices.

const kg = (x) => Math.round(x).toLocaleString('en-US');
const THICK = [6, 8, 10, 12, 16, 20, 25, 30];

const QUOTE = {
  product: 'Hardox plate for the UAE',
  message: 'Grade: Hardox __. Thickness __ mm, size __ × __ mm, quantity __. Full plates or cut to drawing: __. UAE port: __. Terms: FOB / CFR / CIF. Company receiving the goods: mainland / free zone. Needed by: __.',
  label: 'Get an export quote',
};

const ORDER = `Hardox 450 plate, 10 mm × 2000 mm × 5800 mm: 30 plates (about ${kg(plateKg(10, 2000, 5800) * 30)} kg, one 20 ft container)

Brand: SSAB Hardox only
Certificate: SSAB, EN 10204 3.1, with the plate number marked on every plate and piece
Certificate of origin: naming the country where the steel was made
Cut edges: coated for sea freight
Port and terms: CIF Jebel Ali / CFR Khalifa Port / other:
Company receiving the goods: mainland / free zone:
HS code agreed with our broker:
Unloading at our yard: forklift / crane, __ tonnes
Please show separately: plate, cutting, packing, sea freight, insurance
Needed by:`;

const sections = [
  {
    id: 'import',
    title: 'Should you buy in the UAE or import from India?',
    body: (
      <>
        <P>Hardox is also sold inside the UAE, and SSAB has its own service centre there. Compare the offers at the same point: plate standing in your yard, with freight, duty and clearing already added.</P>
        <Choose
          cards={[
            ['Buy in the UAE when', [
              'You need the plate this week.',
              'You need only a few plates. Clearing and paperwork are charged for each shipment, so a small order carries nearly the same fixed cost as a full container.',
              'You want somebody to measure, fit or repair liners at your site.',
            ]],
            ['Import from India when', [
              'You can use most of a 20\u00a0ft container, which is about 27\u00a0tonnes of plate.',
              'You want many pieces cut and marked to a drawing before they ship.',
              'Flanges or pipe fittings for the same job can go in the same container.',
              'You have time for the sailing and for customs.',
            ]],
          ]}
        />
        <P>Ask both sellers for the same three things: SSAB&rsquo;s certificate, the plate number on the steel, and the weight you will be charged for.</P>
      </>
    ),
  },
  {
    id: 'container',
    title: 'Which Hardox plate sizes fit a container?',
    body: (
      <>
        <P>Steel reaches a container&rsquo;s weight limit long before it fills the space. With plates of 2&nbsp;m × 5.8&nbsp;m, a full 20&nbsp;ft container holds a pile only about 30&nbsp;cm high, whatever the thickness.</P>
        <Fig
          src="/images/guides/hardox-plate-20-ft-container-weight-limit.webp"
          alt="20 ft container seen from the door with a pile of plate 30 cm high and empty space above it. The door is 2.34 m wide, so a 2 m plate goes in and a 2.5 m plate does not. The inside is 5.9 m long, so a 5.8 m plate fits and a 6 m plate is 10 cm too long. Weight limit 28.13 tonnes."
          caption="A 20 ft container, drawn to scale with Hapag-Lloyd’s dimensions."
        />
        <Tbl
          label="Which container a Hardox plate fits in"
          head={['Plate size', 'How it ships']}
          rows={[
            ['Up to 2,300\u00a0mm wide and 5,800\u00a0mm long', '20\u00a0ft container'],
            ['Up to 2,300\u00a0mm wide and 11,800\u00a0mm long', '40\u00a0ft container. It may carry 28.75\u00a0tonnes, hardly more than the 28.13\u00a0tonnes of a 20\u00a0ft, so use it only when you need the length.'],
            ['6,000\u00a0mm long, a common plate length', 'Too long for a 20\u00a0ft container, which is 5,900\u00a0mm inside. Ask for 5,800\u00a0mm, or use a 40\u00a0ft.'],
            ['2,500\u00a0mm wide or more', 'Too wide for the door, which is 2,340\u00a0mm. Have it cut to width, or ship it on an open flat rack as over-width cargo.'],
          ]}
          note="Container figures are Hapag-Lloyd’s. Other lines differ by a few millimetres. The plate limits leave a small gap for loading."
        />
        <H3>How many plates fill a 20&nbsp;ft container?</H3>
        <Tbl
          label="Number of 2,000 × 5,800 mm plates in one 20 ft container by thickness"
          head={['Thickness', 'One plate, 2,000 × 5,800\u00a0mm', 'Plates in one container', 'Total weight']}
          rows={THICK.map((t) => {
            const each = plateKg(t, 2000, 5800);
            const n = platesPerBox(each, 20);
            return [`${t} mm`, `${kg(each)} kg`, `${n}`, `${((each * n) / 1000).toFixed(1)} tonnes`];
          })}
          note="Steel at 7,850 kg per cubic metre, with 500 kg left for wood and lashings. The shipping line, the port or a road limit may be lower."
        />
        <H3>Check your own plate size</H3>
        <PlateContainer />
        <H3>Plan the unloading before you order</H3>
        <P>Long plate has to be pulled out through the doors of a closed container, which takes a forklift with enough reach, or a ramp. If your yard works with a crane, ask for an open-top container. The roof comes off and the bar above the doors swings away, so long plates can be lifted out.</P>
      </>
    ),
  },
  {
    id: 'duty',
    title: 'What duty and tax will you pay?',
    body: (
      <>
        <Tbl
          label="Duty and tax on Hardox plate imported into the UAE"
          head={['Charge', 'Normal rate', 'What it is charged on']}
          rows={[
            ['Customs duty', '5%', 'The CIF value: plate, insurance and freight to the UAE'],
            ['VAT', '5%', 'The CIF value plus the duty'],
            ['Invoice attestation', 'A fixed fee for each invoice', 'Invoices of AED 10,000 or more for goods entering the local market'],
          ]}
          note="Example: on a CIF value of 100, the duty is 5 and the VAT is 5% of 105, which is 5.25. Goods that stay in a free zone follow other rules. Ask your customs broker to confirm the rate before you order."
        />
        <H3>Does the India&ndash;UAE trade agreement (CEPA) help?</H3>
        <P>Not normally, for Hardox. CEPA lowers the duty on goods that originate in India. SSAB makes Hardox in Sweden, Finland and the USA, and the agreement says that simple cutting is not enough to make goods Indian. Flanges and fittings forged in India are a different case: see <A to="/export/uae/">how CEPA works for flanges</A>.</P>
        <H3>Which customs code is it?</H3>
        <P>Alloy steel plate 600&nbsp;mm or wider normally falls under HS heading 7225, and narrower strips under 7226. Pieces cut to a shape with holes can be classed as machine parts. Agree the code with your broker first and write it on the purchase order, so that every paper shows the same one.</P>
      </>
    ),
  },
  {
    id: 'papers',
    title: 'Which papers should come with the plate?',
    body: (
      <>
        <Tbl
          label="Papers for importing Hardox plate into the UAE"
          head={['Paper', 'What to check on it']}
          rows={[
            ['SSAB certificate (EN 10204 3.1)', 'Grade, heat number, measured hardness, and a plate number that matches the number on the steel'],
            ['Certificate of origin', 'The country where the steel was made, not only where it was cut'],
            ['Commercial invoice', 'The same description, weight and HS code as your purchase order'],
            ['Packing list', 'The size and weight of every bundle, so your yard knows what it has to lift'],
            ['Bill of lading', 'The receiving company’s name exactly as customs has it'],
          ]}
        />
        <Callout title="Attest the invoice within 14 days">
          <p>For goods worth AED 10,000 or more that enter the local market, the UAE Ministry of Foreign Affairs wants the invoice attested online within 14 days of the bill of entry. There is a fine if you are late. Goods that arrive at a free zone are exempt.</p>
        </Callout>
        <P>The importer also needs a customs code, which is issued on a UAE trade licence. If this is your first import, get the code before the plate sails.</P>
      </>
    ),
  },
  {
    id: 'grades',
    title: 'Which Hardox grade for UAE work?',
    body: (
      <>
        <P>Look at what touches the plate. Does it drop or slide? Is it hot? Is it wet and acidic?</P>
        <Tbl
          label="Hardox grades by what wears the plate, with typical UAE jobs"
          head={['What touches the plate', 'Grades SSAB suggests', 'Typical UAE job']}
          rows={[
            ['Rock and sand that drop and slide', '450 or 500 Tuf', 'Quarry tippers, excavator and loader buckets, concrete mixer drums'],
            ['Hard rock that mostly slides', '500 Tuf, 550 or 600', 'Crusher hoppers, feeders and chutes, asphalt plant liners'],
            ['Material at 300 to 500°C', 'HiTemp', 'Clinker coolers in cement plants, dryer drums in asphalt plants, slag handling'],
            ['Wet, acidic waste', 'HiAce', 'Refuse trucks and recycling plants'],
          ]}
          note="From SSAB’s guides. Hardox 450 can lose its hardness for good above 250°C. We supply 400, 450, 500 and 600. If you need 500 Tuf, 550, HiTemp or HiAce, name it on the form and the quote will say if we can supply it."
        />
        <P>Still choosing? Read <A to="/blogs/hardox-400-vs-450/">Hardox 400 vs 450</A>, or <A to="/blogs/hardox-vs-ar400/">Hardox vs AR400, AR450 and AR500</A> if another mill&rsquo;s plate would do.</P>
      </>
    ),
  },
  {
    id: 'coast',
    title: 'How to store and weld plate near the sea',
    body: (
      <Ticks
        items={[
          <><strong>Have the cut edges coated.</strong> SSAB primes the faces of the plate, but an edge that is cut later is bare steel. Ask for the edges to be coated before packing.</>,
          <><strong>Use the plate within about six months.</strong> That is how long SSAB says its standard red primer protects it. Keep it under a roof and off the ground.</>,
          <><strong>Add 25°C to the preheat in humid air.</strong> Damp air puts hydrogen into the weld, and hydrogen can crack hard steel, so SSAB raises its preheat figures when humidity is high.</>,
          <><strong>Keep electrodes in an oven.</strong> Once a packet is open, store them hot, or dry them again as the maker says.</>,
          <><strong>Look at the weld again a day or two later.</strong> Hydrogen cracks can open after the weld has cooled. SSAB&rsquo;s handbook puts the check at 16 to 48 hours.</>,
        ]}
      />
    ),
  },
  {
    id: 'order',
    title: 'Copy this export enquiry',
    body: (
      <>
        <P>Change the sizes, port and terms. Keep the lines on origin, edges and unloading: they are hard to put right once the plate has sailed.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'Is Hardox plate from India made in India?', a: 'No. SSAB makes Hardox in Sweden, Finland and the USA. The plate we supply is made by SSAB and shipped to you from Mumbai, so the certificate of origin should name the country where the steel was made.' },
  { q: 'Can you ship 6\u00a0m or 12\u00a0m plates to the UAE?', a: 'A 6\u00a0m plate needs a 40\u00a0ft container or a flat rack, because a 20\u00a0ft container is 5.9\u00a0m inside. A 40\u00a0ft container is 12.03\u00a0m inside, which leaves no room to load a 12\u00a0m plate, so ask for 11.8\u00a0m or a flat rack.' },
  { q: 'Which UAE port should I name?', a: 'Jebel Ali for Dubai, Khalifa Port for Abu Dhabi, and Khor Fakkan or Fujairah for the east coast. If you are not sure, give your site address and ask for the nearest port on the quote.', more: ['/export/united-arab-emirates/', 'See the ports by emirate'] },
  { q: 'Can Hardox plate and flanges go in one container?', a: 'Yes, as long as the total weight stays under the limit. Plate uses up the weight quickly, so send both lists together and ask for one loading plan.', more: ['/products/flanges/bulk-flange-orders/', 'Build a flange list with weights'] },
  { q: 'What does Hardox plate cost landed in the UAE?', a: 'Add up the plate, cutting, packing, sea freight and insurance. Then add 5% duty, 5% VAT, clearing, attestation and the truck to your yard. Send your list and the port, and you get a written export price.', more: ['/product-details/hardox-plate-price/', 'See how the plate itself is priced'] },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'Grades, thickness range and cutting.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'Weight chart, and a tool to compare two offers.'],
  ['/blogs/hardox-vs-ar400/', 'Hardox vs AR400, AR450 and AR500', 'What the hardness numbers mean, and how to spot a fake.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'Hardness, bending and welding compared.'],
  ['/export/united-arab-emirates/', 'Flange supplier to the UAE', 'Ports, industries and flange grades.'],
  ['/export/uae/', 'Importing flanges from India to the UAE', 'Order, duty, inspection and delivery, step by step.'],
];

const sources = [
  ['https://www.ssab.com/en/services/centers/united-arab-emirates', 'SSAB, United Arab Emirates', 'SSAB’s own centre in the UAE and what it does.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/history', 'SSAB, History of Hardox', 'The countries where Hardox is made.'],
  ['https://www.hapag-lloyd.com/en/services-information/cargo-fleet/container/20-standard.html', 'Hapag-Lloyd, 20 ft container', 'Inside size, door and payload.'],
  ['https://www.hapag-lloyd.com/en/services-information/cargo-fleet/container/40-standard.html', 'Hapag-Lloyd, 40 ft container', 'Inside size, door and payload.'],
  ['https://www.hapag-lloyd.com/content/dam/website/downloads/press_and_media/publications/15211_Container_Specification_engl_Gesamt_web.pdf', 'Hapag-Lloyd, Container Specification (PDF)', 'Open-top containers: loading by crane, and the bar above the doors that swings out.'],
  ['https://www.dubaicustoms.gov.ae/en/mobile/pages/faq.aspx', 'Dubai Customs, common questions', 'The 5% duty on CIF value, and what CIF covers.'],
  ['https://tax.gov.ae/DataFolder/Files/Pdf/VAT-Decree-Law-No-8-of-2017.pdf', 'UAE VAT law, Article 35 (PDF)', 'VAT on imports is charged on the value with duty added.'],
  ['https://www.moet.gov.ae/documents/20121/1347101/Final+Agreement_UAE+India+CEPA.pdf', 'India–UAE CEPA, Article 3.5 (PDF)', 'Simple cutting does not change where goods originate.'],
  ['https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/1572_2022e.pdf', 'World Customs Organization, chapter 72 (PDF)', 'HS headings 7225 and 7226.'],
  ['https://www.dubaicustoms.gov.ae/en/OpenData/Publications/Customer_Guide_Booklet_EN.pdf', 'Dubai Customs, customer guide (PDF)', 'Import papers.'],
  ['https://www.dubaicustoms.gov.ae/en/OpenData/Publications/DubaiCustomsServiceGuide2025_V09.pdf', 'Dubai Customs, service guide 2025 (PDF)', 'The importer’s customs code.'],
  ['https://www.mofa.gov.ae/en/services/edas-attestation-v2', 'UAE Ministry of Foreign Affairs, invoice attestation', 'The AED 10,000 limit, the 14 days and the free zone exemption.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox_on_site_in_quarry_open_pit_mine-121-v5-2023.pdf', 'SSAB, Hardox in quarries and open-pit mines (PDF)', 'Grades for tippers, buckets, hoppers and chutes.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox-wear-plate-in-roadbuilding-120v62025.pdf', 'SSAB, Hardox in road building (PDF)', 'Grades for asphalt plants and concrete mixers.'],
  ['https://www.ssab.com/en-gb/brands-and-products/hardox/product-program/hitemp', 'SSAB, Hardox HiTemp', 'Temperature range and uses.'],
  ['https://www.ssab.com/en-us/brands-and-products/hardox/product-program/hiace', 'SSAB, Hardox HiAce', 'Wear with acid and corrosion, in refuse trucks and recycling.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program/450', 'SSAB, Hardox 450', 'The 250°C limit.'],
  ['https://www.ssab.com/en-us/-/media/files/en/hardox/155--en--hardox-guarantees--v4--2024.pdf?m=20241024110822', 'SSAB, Hardox Guarantees (PDF)', 'Certificate, marking and how long the primer lasts.'],
  ['https://www.ssab.com/en/-/media/files/en/hardox/hardox-welding-103env52024.pdf', 'SSAB, Welding of Hardox (PDF)', 'Preheat in humid air.'],
  ['https://www.ssab.com/-/media/Handbooks/Welding%20Handbook/ssab-welding-handbook-ed2.pdf', 'SSAB, Welding handbook (PDF)', 'Electrode storage, and when to check a weld for cracks.'],
];

const HardoxPlateUae = () => (
  <BuyerGuide
    crumbs={[['/product-details/hardox-plate/', 'Hardox Plate']]}
    crumb="UAE"
    h1="Hardox Plate Supplier to the UAE, Shipped from India"
    answer="Remax ships SSAB Hardox 400, 450, 500 and 600 plate from Mumbai to UAE ports, as full plates or cut to your drawing, with SSAB’s certificate. Before you order, plan for three things. Plate must be 5.8&nbsp;m or shorter to fit a 20&nbsp;ft container. Customs duty is normally 5% of the CIF value. The India–UAE trade agreement does not normally lower it, because Hardox is not made in India."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Need Hardox plate in the UAE?', text: 'The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. Send the grade, thickness, size, quantity and port. If the job also needs flanges or fittings, put them on the same list.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default HardoxPlateUae;
