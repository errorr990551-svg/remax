import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Callout, Fig, OrderText } from '../components/common/BuyerGuide.jsx';
import { flangeWeight, kgText } from '../data/flangeWeight.js';

// /export/oman/duqm/: flanges and pipe fittings for one town, written from the sources below.
// The town's entry in data/exportCitiesData.js only lists it on the Oman page and in the sitemap.
// Plants are named as places, never as customers; no transit days, prices, stock or approvals (content-plan/FACTS.md).

const PRODUCT = 'Flanges and pipe fittings for Duqm, Oman';
const QUOTE = {
  product: PRODUCT,
  message: 'One line per item: type, size, class or schedule, face, steel, standard, quantity.\n1. \n2. \n3. \nCertificate: EN 10204 3.1\nPreferential certificate of origin (India-Oman CEPA): yes / no\nDelivery: CIF Port of Duqm / FOB Nhava Sheva / other: __\nNeeded by: ',
  label: 'Get a quote for Duqm',
};

const ORDER = `1. Weld neck flange (WNRF), NPS 8, Class 300, Sch 40, ASTM A105, ASME B16.5: 40 pcs
2. Slip-on flange (SORF), NPS 4, Class 150, ASTM A105, ASME B16.5: 60 pcs
3. Blind flange, RF, NPS 12, Class 150, ASTM A105, ASME B16.5: 20 pcs
4. 90° elbow, long radius, NPS 8, Sch 40, ASTM A234 WPB, ASME B16.9: 30 pcs
5. Equal tee, NPS 4, Sch 40, ASTM A234 WPB, ASME B16.9: 20 pcs
Certificate: EN 10204 3.1
Preferential certificate of origin (India-Oman CEPA), if the items qualify
Delivery: CIF Port of Duqm / other: __
Buyer inside the Special Economic Zone: yes / no`;

// The flange lines of the sample list above
const LOT = [
  ['Weld neck, NPS 8, Class 300, Sch 40', 40, { type: 'W', cls: '300', nps: '8' }],
  ['Slip-on, NPS 4, Class 150', 60, { type: 'S', cls: '150', nps: '4' }],
  ['Blind, NPS 12, Class 150', 20, { type: 'B', cls: '150', nps: '12' }],
].map(([name, pcs, f]) => ({ name, pcs, kg: flangeWeight(f) }));
const LOT_KG = LOT.reduce((sum, l) => sum + l.pcs * l.kg, 0);
const thousands = (n) => Math.round(n).toLocaleString('en-US');

const F = '/products/flanges/';
const B = '/products/buttweld-fittings/';

const sections = [
  {
    id: 'range',
    title: 'Flanges and fittings you can order for Duqm',
    body: (
      <>
        <div className="grid items-start gap-x-6 sm:grid-cols-2">
          <Fig src="/images/industrial-flanges.jpeg" width={1210} height={880} alt="Weld neck, slip-on, blind and long weld neck flanges in stainless steel" caption="Flanges: weld neck, slip-on, blind and long weld neck." />
          <Fig src="/images/but-weld-fittings.jpeg" width={1151} height={912} alt="Butt weld elbow, tees, reducers, cap and stub end" caption="Butt weld fittings: elbow, tees, reducers and cap." />
        </div>
        <Tbl
          label="Flanges and pipe fittings for Duqm: products, sizes and standards"
          head={['Product', 'Sizes', 'Standard']}
          rows={[
            [<><A to={`${F}weld-neck-flange/`}>Weld neck</A>, <A to={`${F}slip-on-flange/`}>slip-on</A> and <A to={`${F}blind-flange/`}>blind flanges</A></>, 'NPS 1/2 to 24, Class 150 to 2500. Weld necks and blinds up to NPS 60', 'ASME B16.5, and B16.47 above NPS 24'],
            [<><A to={`${F}socket-weld-flange/`}>Socket weld</A> and <A to={`${F}threaded-flange/`}>threaded flanges</A></>, 'Small bore lines', 'ASME B16.5'],
            [<><A to={`${F}lap-joint-flange/`}>Lap joint flanges</A> and <A to={`${F}spectacle-blind-flange/`}>spectacle blinds</A></>, 'To your piping class', 'ASME B16.5 and B16.48'],
            [<A to="/standards/en-1092-1/">PN flanges</A>, 'PN 6 to PN 40, higher on request', 'EN 1092-1'],
            [<>Butt weld <A to={`${B}90-elbow/`}>elbows</A>, <A to={`${B}butt-weld-tee-fittings/`}>tees</A>, <A to={`${B}butt-weld-reducers-fittings/`}>reducers</A> and <A to={`${B}oval-caps/`}>caps</A></>, 'NPS 1/2 to 48, Sch 5S to XXS', 'ASME B16.9'],
            [<><A to="/products/socket-weld-fittings/">Socket weld</A> and <A to="/products/forged-fittings/">threaded fittings</A></>, 'NPS 1/8 to 4, Class 2000 to 9000', 'ASME B16.11'],
          ]}
          note="Steels: carbon steel A105 and A234 WPB, low temperature A350 LF2 and A420 WPL6, stainless 304L and 316L, duplex, super duplex and alloy steels F11, F22 and F91."
        />
        <Callout title="And valves?">
          <p>We make flanges and fittings, not valves. If you buy the valves elsewhere, send us the size, class and face from the valve data sheet. We then quote the companion flanges that fit them.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'places',
    title: 'Where flanges are used in Duqm',
    body: (
      <>
        <P>Duqm (also written Al Duqm) lies about 550 km from Muscat. Most of its industry is inside the Special Economic Zone, known as SEZAD. These are the large sites there. They are not a list of our customers.</P>
        <Tbl
          label="Industrial sites in Duqm and what to write on a flange enquiry for them"
          head={['Site', 'What it is', 'What to put on the enquiry']}
          rows={[
            ['Refinery', 'The OQ8 refinery, opened in February 2024 at 230,000 barrels a day', 'The piping class. Raised face or ring joint. NACE MR0103 if the line is sour'],
            ['Crude storage', 'The Ras Markaz tank park, about 26.7 million barrels, with more tanks planned', <>Series A or B for flanges above NPS 24. <A to={`${F}spectacle-blind-flange/`}>Spectacle blinds</A> for isolation</>],
            ['Power and water', 'A 326 MW plant that also makes 36,000 m³ of fresh water a day from the sea', 'The steel grade your specification names for seawater, such as duplex or super duplex'],
            ['Ship repair', 'Asyad Drydock, with two docks about 410 m long', <>The hole count and bolt circle. Many ships carry <A to="/standards/jis-b2220/">JIS 5K and 10K flanges</A></>],
            ['Port and fishing harbour', 'Container, bulk and general cargo terminals, and Oman’s largest fishing port', 'Class 150 or PN 16 for fire and cooling water, and a coating for salt air'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'drilling',
    title: 'ASME, PN or JIS: match the bolt holes first',
    body: (
      <>
        <P>Oil and gas plants use ASME flanges. Pumps and valves from Europe often have PN flanges, and Japanese machines and ships have JIS flanges. They can look alike, and in most sizes they do not bolt together. Read the marking on the part that stays in the line:</P>
        <Tbl
          label="Flange markings, the standard behind them and where to find the bolt pattern"
          head={['Marking', 'Standard', 'Sizes and holes']}
          rows={[
            ['Class 150, 300 or 600 (also 150#, 300 LBS)', 'ASME B16.5', <A key="a" to="/tech-info/flange-dimension-finder/">ASME size finder</A>],
            ['PN 6 to PN 40', 'EN 1092-1, before that DIN 2501', <A key="b" to="/standards/din-2501/">DIN and PN size charts</A>],
            ['5K, 10K, 16K or 20K', 'JIS B2220', <A key="c" to="/standards/jis-b2220/">JIS size charts</A>],
            ['Table D, E, F or H', 'BS 10', <A key="d" to="/standards/bs-10-bs-4504/">BS 10 size charts</A>],
          ]}
        />
      </>
    ),
  },
  {
    id: 'customs',
    title: 'Customs duty and papers from India to Oman',
    body: (
      <>
        <P>
          India and Oman have a trade agreement, the <strong>CEPA</strong>. It has been in force since 1 June 2026, and Oman’s duty is now zero on about 98% of its tariff lines. Engineering goods paid up to 5% before.
        </P>
        <P>
          The zero rate is not automatic. The shipment needs a <strong>preferential certificate of origin</strong> from India, and most iron and steel products must also pass a test on how much of their value was added in India. Ask for it in your enquiry. The quote will say if the items on your list qualify.
        </P>
        <Tbl
          label="Papers for a shipment of flanges and fittings from India to Oman"
          head={['Paper', 'What it has to show']}
          rows={[
            ['Commercial invoice', 'The HS code, the value and the Incoterm. Flanges are 7307.21 in stainless and 7307.91 in other steel. Butt weld fittings are 7307.23 and 7307.93'],
            ['Packing list', 'Boxes, weights and item numbers that match the invoice'],
            ['Bill of lading or airway bill', 'The buyer or their agent, and the port of discharge'],
            ['Certificate of origin', 'The preferential form if you claim the zero duty'],
            ['EN 10204 3.1 certificate', 'The heat number stamped on the goods, for your client and your stores'],
          ]}
          note="The HS codes are the six-digit international headings. Omani customs use a longer code, which your broker completes."
        />
        <P>The goods are declared in Bayan, Oman’s customs system, usually by a licensed customs broker. Import VAT is normally 5%.</P>
        <H3>Inside or outside the Special Economic Zone</H3>
        <P>The zone says that imports into it are free of customs duty. Taking the goods from the zone to the rest of Oman is a separate customs step. So tell your broker, and us, where the goods will be used.</P>
      </>
    ),
  },
  {
    id: 'freight',
    title: 'Shipping from Mumbai to Duqm',
    body: (
      <>
        <P>The Port of Duqm has its own container, bulk and general cargo terminals. Name Duqm on the enquiry if you want the goods there. If your forwarder prefers Sohar or Salalah, name that port and the delivery address, so that the road leg is not forgotten.</P>
        <Ticks
          items={[
            <><strong>Incoterm:</strong> EXW, FOB Nhava Sheva or CIF your port. The quote says which freight is in the price.</>,
            <><strong>Sea or air:</strong> sea for a project list, air for a few urgent pieces.</>,
            <><strong>Packing:</strong> plywood cases or steel pallets, with faces and weld bevels protected.</>,
            <><strong>Delivery date:</strong> confirmed in writing on every quotation.</>,
          ]}
        />
        <H3>What a mixed list weighs</H3>
        <Tbl
          label="Weight of the flanges on a sample list for Duqm"
          head={['Flanges, carbon steel', 'Pieces', 'Total, kg']}
          rows={[
            ...LOT.map((l) => [l.name, l.pcs, thousands(l.pcs * l.kg)]),
            ['Together', LOT.reduce((sum, l) => sum + l.pcs, 0), thousands(LOT_KG)],
          ]}
          note={`One NPS 8 Class 300 weld neck weighs about ${kgText(LOT[0].kg)} kg. Worked out from ASME B16.5 dimensions, without packing. The packing list has the real weights.`}
        />
        <P>That is about {(LOT_KG / 1000).toFixed(1)} tonnes, far less than a full container, so it usually shares one with other goods. For your own list, use the <A to="/products/flanges/bulk-flange-orders/">flange list builder</A>, which adds up the weight as you type.</P>
      </>
    ),
  },
  {
    id: 'checks',
    title: 'Five checks for traders and plant stores',
    body: (
      <>
        <Steps
          items={[
            'Does your client have an approved vendor list? Check it before you order, and tell us which documents it asks for.',
            <>Must the flanges be forged? Write “forged” on the enquiry, because some offers are for <A to="/blogs/forged-flange-vs-plate-flange/">flanges cut from plate</A>.</>,
            <>Which certificate does the client want? We sign a 3.1 ourselves. A 3.2 is also signed by an inspector. See <A to="/blogs/mtc-en10204-explained/">3.1 and 3.2 certificates explained</A>, and ask before the order, not after.</>,
            'Do weld necks and elbows have the same schedule as the pipe? A wrong schedule leaves a step at the weld.',
            'Is the list for more than one site? Give the quantity for each site, and your item numbers for the boxes.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'order',
    title: 'Enquiry text you can copy',
    body: <OrderText product={PRODUCT} text={ORDER} />,
  },
];

const faqs = [
  { q: 'Do you supply flanges, fittings and valves in Duqm, Oman?', a: 'Flanges and pipe fittings, yes. We make them in Mumbai and ship them to Duqm. We do not make valves. Send us the size, class and face of your valves, and we quote the flanges that fit them.' },
  { q: 'Do you have a shop or warehouse in Duqm?', a: 'No. The goods come from our works in Mumbai. If you need a few pieces today, a local trader is quicker. For a project list or a stock order, compare the two offers with freight and duty included.' },
  { q: 'Is there customs duty on Indian flanges in Oman?', a: 'Since 1 June 2026 the India-Oman agreement (CEPA) allows zero duty on most goods. You need a preferential certificate of origin, and the goods must meet the origin rule for iron and steel products. Without it the normal duty applies. Ask for the certificate in your enquiry.' },
  { q: 'Which port should I name for a delivery to Duqm?', a: 'Port of Duqm, if you want the goods to arrive there. It has container, bulk and general cargo terminals. Some forwarders use Sohar or Salalah and finish by road, so agree this before you compare prices.' },
  { q: 'Can I order butt weld fittings together with flanges?', a: 'Yes. Put the elbows, tees, reducers and caps on the same list, with the schedule of each. One quote then covers the whole list.' },
  { q: 'Can you supply ring joint (RTJ) flanges for refinery lines?', a: 'Yes, to ASME B16.5. Give the size, the class, the ring number, the steel, and any hardness limit for sour service.' },
  { q: 'Do you also supply Muscat, Sohar, Salalah and Nizwa?', a: 'Yes. The goods come from the same works in Mumbai, and only the port and the road leg change.', more: ['/export/oman/', 'Flange supply to other towns in Oman'] },
];

const related = [
  ['/export/oman/', 'Flange supplier in Oman', 'Ports, services and the other towns.'],
  ['/export/oman/nizwa/', 'Flanges for Nizwa', 'Al Dakhiliyah and the interior.'],
  ['/products/buttweld-fittings/', 'Butt weld fittings', 'Elbows, tees, reducers and caps, with a grade table.'],
  ['/oil-gas-pipe-fittings/', 'Fittings and flanges for oil and gas', 'Sour service, high pressure and pipeline grades.'],
  ['/industries/marine/', 'Flanges for ships and offshore', 'JIS, EN and ASME flanges for repair work.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'What to send for a large mixed list.'],
];

const sources = [
  ['https://www.pib.gov.in/PressReleasePage.aspx?PRID=2213203&reg=3&lang=1', 'Government of India, India-Oman CEPA', 'Zero duty lines and the duty on engineering goods.'],
  ['https://indiashippingnews.com/india-oman-cepa-comes-into-force-on-1-june-2026/', 'India Shipping News, CEPA in force', 'The start date, 1 June 2026.'],
  ['https://www.omanobserver.om/article/1190437/business/economy/india-issues-rules-of-origin-for-oman-cepa', 'Oman Observer, Rules of origin', 'The certificate and the origin rules.'],
  ['https://duqm.gov.om/en/sezad/inside-sezad/profile', 'Special Economic Zone at Duqm, Profile', 'Duty-free imports into the zone.'],
  ['https://www.wathim.com/portals/bayan', 'Wathim, Bayan customs system', 'How goods are declared in Oman.'],
  ['https://asyad.om/ports/oman\'s-ports/asyad-terminals-duqm', 'Asyad Terminals Duqm', 'Container, dry bulk and general cargo terminals.'],
  ['https://oq8.om/en/press-release/oq8-celebrates-the-anniversary-of-its-historic-inauguration-oq8-day-with-110-refining-capacity-milestone', 'OQ8, Refinery anniversary release', 'Opening and capacity of the refinery.'],
  ['https://www.oilandgasmiddleeast.com/news/ras-markaz-master-plan', 'Oil & Gas Middle East, Ras Markaz', 'Crude storage today and the plans.'],
  ['https://www.duqm.gov.om/en/invest/projects/integrated-electricity-and-water-plant', 'Special Economic Zone at Duqm, Power and water plant', 'Power and fresh water capacity.'],
  ['https://asyad.om/maritime/drydock/about', 'Asyad Drydock', 'The ship repair yard in Duqm.'],
  ['https://duqm.gov.om/en/invest/projects/fishing-port', 'Special Economic Zone at Duqm, Fishing port', 'The largest fishing port in Oman.'],
  ['https://en.wikipedia.org/wiki/Duqm', 'Wikipedia, Duqm', 'Distance from Muscat.'],
];

const ExportDuqm = () => (
  <BuyerGuide
    crumbs={[['/export/', 'Where We Export'], ['/export/oman/', 'Oman']]}
    crumb="Duqm"
    h1="Flanges and Pipe Fittings Supplier in Duqm, Oman"
    answer="Remax Forge & Fittings makes flanges and pipe fittings in Mumbai and ships them to Duqm for contractors, plant stores and trading companies. Put flanges, elbows, tees and reducers on one list, and you get one written quote. The goods come with EN 10204 3.1 certificates and the papers for Omani customs."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-29', '29 December 2026']}
    closing={{ title: 'Send your Duqm list', text: 'Send the sizes, classes, schedules, steels and quantities, with the port and the date you need the goods. You can attach your list, a drawing or a photo to the form.' }}
  />
);

export default ExportDuqm;
