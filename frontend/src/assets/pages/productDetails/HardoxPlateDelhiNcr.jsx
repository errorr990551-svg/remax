import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import { plateKg } from '../../data/plateWeight.js';

// The owner confirmed on 24 December 2026 that the Hardox plate they supply is made by SSAB, and that they
// deliver it to Delhi NCR. It goes by road from Mumbai: never claim a yard, office or stock in NCR.
// They have not said they are an SSAB dealer or certified supplier, so don't say or suggest it.
// No prices (CLAUDE.md). GRAP: add a row to the table each time Stage III is ordered and lifted.

const kg = (x) => Math.round(x).toLocaleString('en-US');

const QUOTE = {
  product: 'Hardox plate for Delhi NCR',
  message: 'Grade: Hardox __. Thickness __ mm, size __ × __ mm, quantity __. Full plates or cut to drawing: __. Bolt holes: yes / no. Used for: __. Site (city, and inside or outside Delhi): __. Crane or forklift at site: __ tonnes. Needed by: __.',
  label: 'Get a quote for NCR delivery',
};

const ORDER = `Hardox 500 plate, 12 mm, cut to drawing with bolt holes: 24 pieces
Hardox 450 plate, 8 mm × 2000 mm × 6000 mm: 4 plates (about ${kg(plateKg(8, 2000, 6000) * 4)} kg)

Brand: SSAB Hardox only
Certificate: from SSAB, with the plate number marked on every piece
Site: Faridabad, Haryana (outside Delhi)
Unloading: crane, 3 tonnes
Please show separately: plate, cutting, freight, GST
Needed by:`;

const sections = [
  {
    id: 'grade',
    title: 'Which Hardox grade for which job?',
    body: (
      <>
        <P>Buy by the job, not by the highest number. These are the grades SSAB suggests for crushers, tippers, mixers and other machines used across NCR:</P>
        <Tbl
          label="Hardox grades SSAB suggests for machines used in Delhi NCR"
          head={['Job', 'What wears the plate', 'Grades SSAB suggests']}
          rows={[
            ['Stone crushers: hopper, feeder and chute liners', 'Rock that drops and slides all day', '500 Tuf, 550 or 600'],
            ['Tipper and dumper bodies', 'Stone, sand and earth sliding out on every trip', '450 or 500 Tuf'],
            ['Excavator and loader buckets', 'Digging and scraping', '450 or 500 Tuf for the shell, 500 for side wear plates, 600 for short wear strips'],
            ['Transit mixers and batching plants', 'Wet sand and stone', '450 or 500 Tuf for the drum and chutes, 600 for the liners of a fixed mixer'],
            ['Hot-mix (asphalt) plants', 'Hot sand and stone', '500 Tuf to 600 for liner plates'],
            ['Skips, waste containers and rubble recycling', 'Broken concrete with steel in it, and scrap', '500 Tuf for the floor and sides, 500 to 600 inside shredders'],
          ]}
          note="From SSAB’s guides for quarries, road building, cement plants, buckets and recycling. Treat them as a starting point, because rock size and impact matter too. We supply 400, 450, 500 and 600. If you want 500 Tuf or 550, name it on the form and the quote will say if we can supply it."
        />
        <Ticks
          items={[
            <><strong>Not sure? Start with 450.</strong> It is the usual choice for parts that are bent, welded or hit. <A to="/blogs/hardox-400-vs-450/">See 450 against 400</A>, or <A to="/product-details/hardox-450-plate/">all the data for 450</A>.</>,
            <><strong>500 and 600</strong> suit plates that are bolted on and mostly scraped. The harder the plate, the less it likes heavy blows.</>,
            <><strong>400</strong> is the easiest to bend and machine. It suits mining and quarry parts with lighter wear.</>,
            <><strong>Jaw plates and cone liners are a different material.</strong> They are normally cast manganese steel. Order plate for the hoppers, feeders and chutes around the crusher.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'crushers',
    title: 'Plan crusher relining around the winter stop orders',
    body: (
      <>
        <P>
          NCR&rsquo;s air pollution plan is called GRAP. When it reaches Stage III, every stone crusher and mine in NCR has to stop. That covers more than Delhi: the crushers in Mahendragarh and Charkhi Dadri are in NCR too. It has happened four times since November 2025:
        </P>
        <Tbl
          label="When GRAP Stage III closed stone crushers in NCR"
          head={['Ordered', 'Lifted', 'Length']}
          rows={[
            ['11 November 2025', '26 November 2025', '15 days'],
            ['13 December 2025', '2 January 2026', '20 days'],
            ['16 January 2026', '22 January 2026', '6 days'],
            ['6 November 2026', '17 November 2026', '11 days'],
          ]}
          note="From the orders of the Commission for Air Quality Management (CAQM), checked on 24 December 2026. Stage III is meant for an air quality index of 401 to 450, but it can come earlier. Delhi was at 380 on 6 November 2026."
        />
        <P>The order takes effect at once. If the new liners are already at your site, you can fit them while the crusher has to stand still anyway. If they are not, you lose production twice.</P>
        <H3>How to be ready</H3>
        <Steps
          items={[
            'Measure the liners in September. Note the thinnest spot on each one, and how thick it was when new.',
            'Draw each piece with its bolt holes. A photo with the sizes written on it also works. Our email address appears once you send the quote form, so you can send the drawing there.',
            'Have the holes made before delivery. A cobalt drill lasts only a few holes in Hardox 500, so drilling at the site is slow.',
            'Ask for the grade and plate number on every piece. Cut pieces of 450 and 500 look the same.',
            'Store the pieces flat, off the ground and under a roof. SSAB gives its standard red primer about six months.',
            'When the order comes, change the worst liners first.',
          ]}
        />
        <Callout title="Ask before you weld during a stop order">
          <p>Stage III also bans major welding and gas cutting on construction sites. Ask your state pollution control board if that covers a welded repair at your crusher. Liners that bolt on need far less welding.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'workshops',
    title: 'What should a Faridabad workshop check before ordering?',
    body: (
      <>
        <P>Faridabad is known for tractors, construction machinery, auto parts and light engineering. If you make buckets, blades, tipper bodies or attachments, settle these points before the plate is cut:</P>
        <Ticks
          items={[
            <><strong>Bend radius.</strong> For 10&nbsp;mm plate, SSAB&rsquo;s smallest punch radius is 30&nbsp;mm for Hardox 400, 35&nbsp;mm for 450 and 40&nbsp;mm for 500. That is for a bend across the rolling direction. A bend along it needs a larger radius.</>,
            <><strong>Rolling direction.</strong> Mark it on the drawing. A part cut the wrong way round can crack when you bend it.</>,
            <><strong>Nesting.</strong> Send all the parts together. They can be cut from the same plate, and you pay for less scrap.</>,
            <><strong>Repeat work.</strong> If you need the same parts every month, send the yearly quantity and ask for monthly deliveries on one order.</>,
          ]}
        />
        <P>For plate weights and what moves the rate, see <A to="/product-details/hardox-plate-price/">how Hardox plate is priced</A>.</P>
      </>
    ),
  },
  {
    id: 'delivery',
    title: 'Getting the plate to your site',
    body: (
      <>
        <H3>Does Delhi&rsquo;s truck rule affect you?</H3>
        <P>Since 1 November 2026, a goods vehicle registered outside Delhi may enter the city only if it is BS-VI, CNG, LNG or electric. The rule is for Delhi, not for the whole of NCR:</P>
        <Tbl
          label="Which NCR sites are affected by Delhi’s truck entry rule"
          head={['Where your site is', 'Does the truck have to enter Delhi?']}
          rows={[
            ['Faridabad, Ballabgarh, Palwal', 'No. They are south of Delhi, on the side the truck comes from.'],
            ['Gurugram, Manesar, Bhiwadi, Rewari, Narnaul, Charkhi Dadri', 'No. They are south-west and west of Delhi.'],
            ['Noida, Greater Noida, Ghaziabad, Hapur, Meerut', 'No. The Eastern Peripheral Expressway goes round Delhi.'],
            ['Jhajjar, Rohtak, Sonipat, Panipat', 'No. The Western Peripheral Expressway goes round Delhi.'],
            ['Inside Delhi, such as Okhla, Narela, Bawana or Mundka', 'Yes. The truck must be BS-VI, CNG, LNG or electric.'],
          ]}
          note="Delhi also has no-entry hours for trucks on many roads. If your site is inside Delhi, tell us the hours for your road."
        />
        <H3>How wide can the plate be?</H3>
        <P>A vehicle in India may be up to 2.6&nbsp;m wide, so plates of 2&nbsp;m and 2.5&nbsp;m travel flat on an ordinary trailer. SSAB makes Hardox up to 3.35&nbsp;m wide. A plate that wide needs a special permit on the road, so it is simpler to have it cut first. You can <A to="/product-details/hardox-plate-sizes/#check">check any Hardox size here</A>.</P>
        <Fig
          src="/images/guides/plate-width-by-road-india.webp"
          alt="Trailer seen from behind with the 2.6 m vehicle width limit marked. A 2 m plate and a 2.5 m plate fit inside the limit. A 3.35 m plate is wider and needs a permit."
          caption="Plate widths against the 2.6 m limit, drawn to scale."
        />
        <H3>How will you unload it?</H3>
        <P>Plate is heavy for its size. One 10&nbsp;mm plate of 2&nbsp;m × 6&nbsp;m weighs {kg(plateKg(10, 2000, 6000))}&nbsp;kg, and one 20&nbsp;mm plate of 2.5&nbsp;m × 6&nbsp;m weighs {kg(plateKg(20, 2500, 6000))}&nbsp;kg. Tell us what your crane or forklift can lift. If it is not enough, ask for shorter plates or cut pieces.</P>
      </>
    ),
  },
  {
    id: 'check',
    title: 'How to check the plate when it arrives',
    body: (
      <>
        <Steps
          items={[
            'Find the stamp. SSAB stamps the grade and a plate number into the steel. Plate of 5\u00a0mm or less is marked in ink or paint instead.',
            'Compare that number with SSAB’s certificate. They must match.',
            'Check cut pieces as well. The stamp can stay on the leftover steel, so each piece should carry the plate number.',
            'If you want a hardness test, the National Test House in Ghaziabad is a government laboratory that lists the Brinell test (IS 1500). Ask what sample size it needs.',
            'Have the surface ground before the test. SSAB measures 0.5 to 3\u00a0mm below the skin, so a reading on raw plate can mislead you.',
          ]}
        />
        <P>SSAB has warned about fake plate sold in India under the Hardox name. <A to="/blogs/hardox-vs-ar400/">See how to spot it</A>, and check our plate the same way.</P>
      </>
    ),
  },
  {
    id: 'winter',
    title: 'Welding Hardox in a Delhi winter',
    body: (
      <>
        <P>SSAB says to add 25°C to its preheat temperature when the air is damp or below 5°C. A January morning in Delhi can be both. The city&rsquo;s main weather station went down to 2.9°C on 15 January 2026.</P>
        <Ticks
          items={[
            <><strong>Know the limits.</strong> In normal conditions SSAB asks for no preheat on Hardox 400 up to 20&nbsp;mm, 450 up to 25&nbsp;mm and 500 up to 13&nbsp;mm. Hardox 600 needs it even when thin.</>,
            <><strong>Bring the plate indoors the day before.</strong> Cold steel collects water in warmer, damp air, and water in the joint puts hydrogen into the weld.</>,
            <><strong>Keep electrodes dry.</strong> Once a packet is open, store them in an oven, or dry them again as the maker says.</>,
            <><strong>Check the weld the next day.</strong> Hydrogen cracks can open hours later. SSAB&rsquo;s handbook puts the check at 16 to 48 hours after welding.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'order',
    title: 'Copy this enquiry',
    body: (
      <>
        <P>Change the grades, sizes and place, then send it to us and to any other seller, so that every quote answers the same question.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'Are you a Hardox stockist in Faridabad?', a: 'We send Hardox plate to Faridabad from Mumbai, not from a local yard. The delivery date is confirmed in writing on the quote, so you can weigh it against a local offer. Whoever you buy from, check that the plate number on the steel matches SSAB’s certificate.' },
  { q: 'Which places in NCR do you deliver to?', a: 'Delhi and the NCR towns around it. In Haryana: Faridabad, Ballabgarh, Palwal, Gurugram, Manesar, Rewari, Jhajjar, Rohtak, Sonipat, Panipat, Charkhi Dadri and Narnaul. In Uttar Pradesh: Noida, Greater Noida, Ghaziabad, Hapur and Meerut. In Rajasthan: Bhiwadi and Alwar.', more: ['/market-area/', 'See the places we deliver to outside NCR'] },
  { q: 'Which Hardox grade is best for stone crusher liners?', a: 'For hoppers, feeders and chutes in quarries, SSAB suggests Hardox 500 Tuf, 550 or 600. Use 600 where stone slides, and a tougher grade where it drops. The jaw plates and cone liners inside the crusher are normally cast manganese steel, not plate.' },
  { q: 'Can I order one plate or a few cut pieces?', a: 'Send the exact size and quantity, even for one plate, and the quote will say if a minimum applies. Freight from Mumbai is a bigger share of a small order, so put nearby sites on one order if you can.' },
  { q: 'What does Hardox plate cost in Delhi NCR?', a: 'Plate is priced by weight, and then cutting, freight from Mumbai and GST are added. The rate changes with the grade, thickness and quantity. Send your list and you get a written price within 30 minutes of sending the form.', more: ['/product-details/hardox-plate-price/', 'See the weight chart and what moves the price'] },
  { q: 'Does the new Delhi truck rule stop deliveries?', a: 'No. It only changes which truck can be used. A goods vehicle registered outside Delhi must be BS-VI, CNG, LNG or electric to enter the city. Say if your site is inside Delhi, so that the right truck is booked.' },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'Grades, thickness range and cutting.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'Weight chart, calculator and what moves the rate.'],
  ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'Hardness, impact test, sheet, bending and welding.'],
  ['/product-details/hardox-plate-sizes/', 'Hardox plate sizes', 'Size checker, thickness and flatness limits.'],
  ['/blogs/hardox-vs-ar400/', 'Hardox vs AR400, AR450 and AR500', 'When a cheaper plate will do, and how to spot a fake.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'The two grades most buyers choose between.'],
  ['/blogs/hardox-vs-weldox-strenx/', 'Weldox (Strenx) vs Hardox', 'For tipper frames and other parts that carry load.'],
  ['/ghaziabad/', 'Flanges and fittings for Ghaziabad', 'For plants that need pipework as well as plate.'],
];

const sources = [
  ['https://www.ssab.com/-/media/files/en/hardox/hardox_on_site_in_quarry_open_pit_mine-121-v5-2023.pdf', 'SSAB, Hardox in quarries and open-pit mines (PDF)', 'Grades for hoppers, feeders, chutes, tipper bodies and buckets.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox-wear-plate-in-roadbuilding-120v62025.pdf', 'SSAB, Hardox in road building (PDF)', 'Grades for asphalt plants and concrete mixers.'],
  ['https://www.ssab.com/-/media/files/en/hardox/hardox-wear-plate-in-waste-and-recycling-119v42025.pdf', 'SSAB, Hardox in waste and recycling (PDF)', 'Grades for containers and shredders.'],
  ['https://www.ssab.com/en/support/how-to-design/bucket-design/excavator-buckets-material-choice/heavy-duty-deep-buckets-hd/2-wear-strips', 'SSAB, Excavator bucket design', 'Grades for wear strips and side wear plates.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program', 'SSAB, Hardox product program', 'Hardox 600 in fixed concrete mixers, and the plate sizes made.'],
  ['https://www.terex.com/docs/librariesprovider2/default-document-library/evoquip-wear-parts-guide_web.pdf', 'Terex EvoQuip, crusher wear parts guide (PDF)', 'Manganese steel for jaw and cone liners.'],
  ['https://caqm.nic.in/landingpage/pages/grap/grap-orders', 'CAQM, GRAP orders', 'The dates Stage III was ordered and lifted.'],
  ['https://caqm.nic.in/landingpage/pages/grap/grap-schedule', 'CAQM, GRAP schedule', 'What has to stop at Stage III, including crushers, mines and major welding on construction sites.'],
  ['https://newsonair.gov.in/caqm-in-ncr-and-adjoining-areas-invoked-stage-3-of-grap-with-immediate-effect/', 'All India Radio, 6 November 2026', 'Stage III ordered with Delhi’s air quality index at 380.'],
  ['https://caqm.nic.in/WriteReadData/LINKS/Amendment%20to%20Direction%20No-88%20dt%2017102025c52ddd7a-d5b9-4f09-a68a-77d6005fea5e.pdf', 'CAQM, Direction 88 as amended (PDF)', 'Which goods vehicles may enter Delhi.'],
  ['https://traffic.delhipolice.gov.in/en/node/388', 'Delhi Traffic Police', 'Permission for trucks during no-entry hours.'],
  ['https://ncrpb.nic.in/ncrconstituent.html', 'NCR Planning Board', 'The districts that make up NCR.'],
  ['https://www.pib.gov.in/PressReleasePage.aspx?PRID=1533604', 'Press Information Bureau, Eastern Peripheral Expressway', 'The two expressways that take traffic round Delhi.'],
  ['https://pib.gov.in/PressReleasePage.aspx?PRID=1635681', 'Press Information Bureau, vehicle dimensions', 'The 2.6 m width limit in rule 93 of the motor vehicle rules.'],
  ['https://dcmsme.gov.in/dips/2016-17/DIP%20Faridabad.pdf', 'Ministry of MSME, Faridabad profile (PDF)', 'What Faridabad’s factories make.'],
  ['https://nth.gov.in/contact-details/ghaziabad', 'National Test House, Ghaziabad', 'The government laboratory near Delhi.'],
  ['https://www.ssab.com/en-us/-/media/files/en/hardox/155--en--hardox-guarantees--v4--2024.pdf?m=20241024110822', 'SSAB, Hardox Guarantees (PDF)', 'Stamping, paint, certificate and how long the primer lasts.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/guarantee/thickness-flatness-bending', 'SSAB, Thickness, flatness and bending', 'Bend radius by grade and thickness.'],
  ['https://www.ssab.com/-/media/files/en/hardox/machining-of-hardox-wear-plate104env22024.pdf', 'SSAB, Machining Hardox (PDF)', 'Drilling limits.'],
  ['https://www.ssab.com/en/-/media/files/en/hardox/hardox-welding-103env52024.pdf', 'SSAB, Welding of Hardox (PDF)', 'Preheat, damp air and cold weather.'],
  ['https://www.ssab.com/-/media/Handbooks/Welding%20Handbook/ssab-welding-handbook-ed2.pdf', 'SSAB, Welding handbook (PDF)', 'When to check a weld for cracks.'],
  ['https://mausam.imd.gov.in/newdelhi/archive/2026-02-03/press_release_en.pdf', 'India Meteorological Department, January 2026 (PDF)', 'Delhi’s lowest temperature that month.'],
];

const HardoxPlateDelhiNcr = () => (
  <BuyerGuide
    crumbs={[['/product-details/hardox-plate/', 'Hardox Plate']]}
    crumb="Delhi NCR"
    h1="Hardox Plate Supplier for Delhi NCR and Faridabad"
    answer="Remax supplies SSAB Hardox 400, 450, 500 and 600 plate to Faridabad, Gurugram, Noida, Ghaziabad, Delhi and the rest of NCR. It goes by road from Mumbai, as full plates or cut to your drawing, with SSAB’s certificate. If you run a stone crusher, get your liners in before November: pollution orders have stopped NCR’s crushers four times since November 2025."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Need Hardox plate in Delhi NCR?', text: 'The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. Send the grade, thickness, size, quantity and site. If you don’t know the grade, say what the part does and what wears it.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default HardoxPlateDelhiNcr;
