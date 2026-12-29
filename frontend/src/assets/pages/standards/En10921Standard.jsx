import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import SizeTable from '../../components/standards/SizeTable.jsx';
import { PN, INCH, EN_PARTS, EN_PT, RAISED_FACE } from '../../data/standardSizes.js';

// Sizes, weights and pressure figures: data/standardSizes.js, where the sources are listed too.

const QUOTE = {
  product: 'EN 1092-1 flanges',
  message: 'EN 1092-1 flanges\nType (01, 02, 05, 11, 12 or 13): \nDN __ PN __\nFacing (A, B1, B2 or other): \nSteel: \nPipe outside diameter and wall: \nQuantity: \nCertificate: EN 10204 3.1\nDelivery place: ',
  label: 'Get a quote for EN 1092-1 flanges',
};

const ORDER = `1. Weld neck: EN 1092-1 / 11 / B1 / DN 100 / PN 16 / P250GH
   Pipe 114.3 × 3.6 mm, 50 pcs

2. Plate: EN 1092-1 / 01 / B1 / DN 80 / PN 16 / 1.4404
   Pipe 88.9 mm outside diameter, 30 pcs

3. Blind: EN 1092-1 / 05 / B1 / DN 100 / PN 16 / P250GH, 10 pcs

Certificate: EN 10204 3.1
Delivery place:`;

const kg = (w) => w.toFixed(w < 10 ? 2 : w < 100 ? 1 : 0);
// types: [EN type, short name] for the weight columns
const chart = (pn, types, note) => (
  <SizeTable
    label={`EN 1092-1 PN ${pn} flange dimensions and weight by size`}
    head={['DN (NB)', 'Outside dia., mm', 'Bolt circle, mm', 'Holes, mm', 'Bolts', ...types.map(([t, name]) => `${name} (${t}), kg`)]}
    rows={PN[pn].filter(([dn]) => EN_PARTS[pn]['11'][dn]).map(([dn, D, K, n, L, b]) => [
      [dn, `${INCH[dn]} in`], D, K, `${n} × ${L}`, b,
      ...types.map(([t]) => { const p = EN_PARTS[pn][t][dn]; return p ? [kg(p[1]), `${p[0]} mm thick`] : 'Ask us'; }),
    ])}
    ask={([[dn]]) => ({
      name: `DN ${dn}, EN 1092-1 PN ${pn}`,
      product: `EN 1092-1 flange DN ${dn} PN ${pn}`,
      message: `Flange EN 1092-1, DN ${dn}, PN ${pn}\nType (11 weld neck, 01 plate, 05 blind, 12 slip-on, 13 threaded): \nFacing: B1\nSteel: \nPipe outside diameter and wall: \nQuantity: \nDelivery place: `,
    })}
    note={note}
    swipe="the weights and thickness"
  />
);

// A table cell with small print under it, to save a column on phones
const two = (main, small) => <>{main}<small className="block text-xs font-normal text-slate-600">{small}</small></>;

const bar = (x) => x.toFixed(1);
const pressure = (pn) => (
  <SizeTable
    label={`Highest working pressure of EN 1092-1 PN ${pn} flanges in bar, by steel and temperature`}
    head={['Steel', ...EN_PT.temps.slice(0, 5).map((t, i) => (i ? `${t} °C` : 'Up to 50 °C'))]}
    rows={EN_PT[pn].map(([steel, v]) => [steel.split(/, | \(|\)/).filter(Boolean), ...v.slice(0, 5).map(bar)])}
  />
);

const sections = [
  {
    id: 'types',
    title: 'EN 1092-1 flange types: 01, 02, 05, 11, 12 and 13',
    body: (
      <>
        <Fig
          src="/images/guides/en-1092-1-flange-types-01-02-05-11-12-13.webp"
          alt="Six EN 1092-1 flange types cut through the middle: 01 plate, 02 loose plate with collar, 05 blind, 11 weld neck, 12 hubbed slip-on and 13 hubbed threaded."
          caption="The six types in common use, cut through the middle. Blue is the pipe or the collar, red is the weld."
        />
        <Tbl
          label="EN 1092-1 flange types with the nearest ASME type and typical use"
          head={['EN type', 'Nearest ASME type', 'Often used for']}
          rows={[
            [two('Type 01', 'Plate flange for welding'), 'None. ASME slip-ons have a hub.', 'Water and other low-pressure lines'],
            [two('Type 02', 'Loose plate flange over a collar'), 'Lap joint', 'Stainless lines with a carbon steel ring'],
            [two('Type 05', 'Blind flange'), 'Blind', 'Closing a line or a nozzle'],
            [two('Type 11', 'Weld neck flange'), 'Weld neck', 'Hot, high-pressure and critical lines'],
            [two('Type 12', 'Hubbed slip-on for welding'), 'Slip-on', 'General service'],
            [two('Type 13', 'Hubbed threaded flange'), 'Threaded', 'Small lines where you cannot weld'],
          ]}
        />
        <P>
          In one DN and PN, every type has the same outside diameter, bolt circle (PCD) and holes. A Type 01 plate flange therefore bolts to a Type 11 weld neck. We quote these six types in PN 6 to PN 40, and higher PN ratings on request.
        </P>
      </>
    ),
  },
  {
    id: 'pn16',
    title: 'EN 1092-1 PN 16 flange dimensions and weight',
    body: (
      <>
        <P>Use the weights to work out your load and freight. The small print under each weight is the thickness of the flange.</P>
        {chart('16', [['11', 'Weld neck'], ['01', 'Plate'], ['05', 'Blind']], 'Weights are approximate, in steel, for one flange. A weld neck is a little heavier or lighter with the pipe wall. PN 10 has the same bolt pattern as PN 16 up to DN 150.')}
        <Callout title="DN 65: count the holes">
          <p>EN 1092-1 has 8 holes at DN 65 in PN 10 and PN 16. Old DIN 2501 and BS 4504 flanges have 4, and EN 1092-1 still allows 4 if you agree it on the order. Look at the flange in the line first.</p>
        </Callout>
        <P>For PN 6, PN 10 and PN 25, see the <A to="/standards/din-2501/">DIN 2501 bolt pattern charts</A>. EN 1092-1 kept those sizes.</P>
      </>
    ),
  },
  {
    id: 'pn40',
    title: 'EN 1092-1 PN 40 flange dimensions and weight',
    body: chart('40', [['11', 'Weld neck'], ['05', 'Blind']], 'Weights are approximate, in steel, for one flange. For DN 350 and larger, send the size and we will confirm it in the quote.'),
  },
  {
    id: 'pressure',
    title: 'What PN 16 allows at 200 °C',
    body: (
      <>
        <P>
          PN 16 does not mean 16 bar at every temperature. The hotter the line, the less the flange may carry, and the steel decides how much less. At 200 °C a PN 16 flange in P250GH is allowed 13.3 bar, and one in 1.4307 (304L) only 11.2 bar.
        </P>
        <H3>PN 16, bar</H3>
        {pressure('16')}
        <H3>PN 40, bar</H3>
        {pressure('40')}
        <P>
          The figures are for flanges up to 50 mm thick. Thicker forgings are allowed less: 12.4 bar for PN 16 in P250GH at 200 °C. For hotter lines in P250GH, PN 16 falls to 11.0 bar at 300 °C and 9.5 bar at 400 °C.
        </P>
        <P>If your line needs more than the table allows, go up to the next PN. A better steel can also be enough.</P>
      </>
    ),
  },
  {
    id: 'steel',
    title: 'EN 1092-1 steel grades and material groups',
    body: (
      <>
        <P>EN 1092-1 puts the steels into groups. The group sets the pressure table, so the steel is as much a part of the order as the PN.</P>
        <Tbl
          label="EN 1092-1 material groups with the nearest ASTM equivalent"
          head={['EN steel and group', 'Nearest ASTM equivalent', 'Typical line']}
          rows={[
            [two('P245GH (1.0352), P250GH (1.0460)', 'Group 3E0'), 'A105', 'Water, steam, oil and gas'],
            [two('16Mo3 (1.5415)', 'Group 4E0'), 'A182 F1', 'Hot steam'],
            [two('13CrMo4-5 (1.7335)', 'Group 5E0'), 'A182 F12', 'Hotter steam'],
            [two('1.4307', 'Group 10E0'), 'A182 F304L', 'Food, water and mild chemicals'],
            [two('1.4301', 'Group 11E0'), 'A182 F304', 'Food, water and mild chemicals'],
            [two('1.4404', 'Group 13E0'), 'A182 F316L', 'Chemicals and salty air'],
            [two('1.4571', 'Group 15E0'), 'A182 F316Ti', 'Chemicals, on older German plants'],
            [two('1.4462', 'Group 16E0'), 'A182 F51 or F60', 'Salty water and chlorides'],
          ]}
          note="Nearest is not the same. The specifications differ in chemistry, strength and tests, so the certificate must name the one your project asks for."
        />
        <P>
          P235GH is a plate and tube steel. It is often the pipe, while the forged flange is P245GH or P250GH. Plate flanges in carbon steel are often P265GH (1.0425). The usual grades on an order are P250GH, 1.4301, 1.4404 and 1.4462. The quote says if we can supply another one.
        </P>
        <P>More on the grades: <A to="/materials/carbon-steel-flanges/">carbon steel flanges</A>, <A to="/materials/stainless-steel-316-flanges/">316 and 316L flanges</A> and <A to="/materials/duplex-2205-flanges/">duplex 2205 flanges</A>.</P>
      </>
    ),
  },
  {
    id: 'facing',
    title: 'Facing types A to H and raised face diameters',
    body: (
      <>
        <Tbl
          label="EN 1092-1 facing types and surface finish"
          head={['Facing', 'What it is', 'Finish, Ra']}
          rows={[
            ['A', 'Flat face (FF)', '3.2 to 12.5 µm'],
            ['B1', 'Raised face (RF), the usual one', '3.2 to 12.5 µm'],
            ['B2', 'Raised face, smoother. Order it by name.', '0.8 to 3.2 µm'],
            ['C and D', 'Tongue and groove', '0.8 to 3.2 µm'],
            ['E and F', 'Spigot (male) and recess (female)', '3.2 to 12.5 µm'],
            ['G and H', 'O-ring spigot and O-ring groove', 'To suit the O-ring'],
          ]}
        />
        <H3>Raised face diameter in mm, type B</H3>
        <P>Check this when you order gaskets. From DN 200 the raised face grows with the PN rating.</P>
        <SizeTable
          label="Raised face diameter of EN 1092-1 type B flanges in mm, by size and PN rating"
          head={['DN (NB)', 'PN 6', 'PN 10', 'PN 16', 'PN 25', 'PN 40']}
          rows={RAISED_FACE.map(([dn, pn6, pn]) => [dn, pn6, ...(pn.length === 1 ? Array(4).fill(pn[0]) : pn)])}
        />
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to write an EN 1092-1 flange on an order',
    body: (
      <>
        <P>Write the standard, type, facing, size, PN and steel, in that order. For a weld neck add the pipe size, because the bore has to match the pipe.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
        <Ticks
          items={[
            'Write the facing on every line, blinds included.',
            'Write “4 holes” or “8 holes” on every DN 65 line in PN 10 and PN 16.',
            'Say if the pipe is not from the usual EN series, for example 108 mm instead of 114.3 mm at DN 100.',
            'Say if you need a 3.2 certificate, signed by your inspector as well.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'compare',
    title: 'EN 1092-1 vs DIN 2501, BS 4504, ISO 7005-1 and ASME B16.5',
    body: (
      <>
        <Tbl
          label="How EN 1092-1 flanges compare with other flange standards"
          head={['Standard', 'What it is', 'Bolts to EN 1092-1?']}
          rows={[
            ['DIN 2501', 'Old German bolt pattern, withdrawn', 'Yes, but count the holes at DN 65'],
            ['BS 4504', 'Old British PN flanges, withdrawn', 'Yes, but count the holes at DN 65'],
            ['ISO 7005-1', 'Sends you to EN 1092-1 for PN flanges and to ASME for Class flanges', 'The PN flanges do'],
            ['EN 1092-2', 'Cast iron flanges with PN ratings', 'Same PN, but DN 65 can have 4 holes'],
            ['ASME B16.5', 'Inch flanges in Class 150 to 2500', 'No'],
            ['JIS B2220', 'Japanese flanges in 5K to 63K', 'Not in most sizes'],
          ]}
        />
        <P>
          Not sure what you have? Measure it and use the <A to="/tech-info/flange-compatibility-checker/">flange compatibility checker</A>, or see our charts for <A to="/standards/bs-10-bs-4504/">BS 10 and BS 4504</A> and <A to="/standards/jis-b2220/">JIS B2220</A>.
        </P>
      </>
    ),
  },
];

const faqs = [
  { q: 'What is EN 1092-1?', a: 'It is the European standard for circular steel flanges with PN ratings. It covers the types, sizes, facings, steels, marking and pressure tables. You also see it written EN1092-1, DIN EN 1092-1 or BS EN 1092-1. The last two are the same standard, published in Germany and in the UK. The current edition is from 2018.' },
  { q: 'What is the difference between Type 01 and Type 11?', a: 'Type 01 is a flat plate ring that slides over the pipe and takes two fillet welds. Type 11 is a weld neck flange with a tapered hub that is butt welded to the pipe. They bolt together in the same DN and PN, but Type 11 suits hot, high-pressure and vibrating lines better.', more: ['/blogs/weld-neck-vs-slip-on-flange/', 'Weld neck or slip-on: how to choose'] },
  { q: 'Is P250GH the same as A105?', a: 'No, but it is the nearest European steel. Both are carbon steel forgings for flanges. They differ in the limits for chemistry, strength and testing, so order the one your specification names and check it on the certificate.' },
  { q: 'What pressure can a PN 16 flange take at 200 °C?', a: 'In P250GH up to 50 mm thick, 13.3 bar. In 1.4404 (316L) it is 12.7 bar, in 1.4307 (304L) 11.2 bar and in duplex 1.4462 still 16 bar.' },
  { q: 'What is the difference between facing B1 and B2?', a: 'Both are raised faces of the same size. B1 has the normal finish of 3.2 to 12.5 µm Ra. B2 is smoother, 0.8 to 3.2 µm Ra, and is supplied only when the order says so.' },
  { q: 'Which EN 1092-1 type replaces DIN 2633?', a: 'Type 11 in PN 16. DIN 2633 is a weld neck flange for PN 16. The two bolt together except at DN 65, where you have to count the holes.', more: ['/blogs/din-2633-vs-en-1092-1/', 'DIN 2633 vs EN 1092-1, with the DN 65 drawing'] },
  { q: 'Is EN 1092-1 the same as ISO 7005-1?', a: 'For PN flanges the sizes are the same, because ISO 7005-1:2011 refers to EN 1092-1 for them. For Class 150 and higher it refers to ASME B16.5 and B16.47. The two groups do not bolt together.' },
  { q: 'What is EN 1092-2?', a: 'The matching standard for cast iron flanges, for example on valves and pumps. EN 1092-3 is the one for copper alloy flanges.' },
];

const related = [
  ['/standards/din-2501/', 'DIN 2501 flange sizes', 'Bolt patterns for PN 6, 10, 16, 25 and 40 in one place.'],
  ['/blogs/din-2633-vs-en-1092-1/', 'DIN 2633 vs EN 1092-1', 'Replace an old weld neck flange.'],
  ['/products/flanges/weld-neck-flange/', 'Weld neck flanges', 'ASME and EN weld neck flanges.'],
  ['/products/flanges/slip-on-flange/', 'Slip-on flanges', 'With a hub, for ASME and EN lines.'],
  ['/products/flanges/blind-flange/', 'Blind flanges', 'For closing lines and nozzles.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'What to send for a large mixed order.'],
];

const sources = [
  ['https://www.dinmedia.de/en/standard/din-en-1092-1/276418798', 'DIN Media, DIN EN 1092-1:2018-12', 'The current edition.'],
  ['https://www.zickwolff.de/wissen/en/flanges/', 'Zickwolff, EN 1092-1 flanges explained', 'Types, facings, sizes, thickness and weights.'],
  ['https://www.zickwolff.de/wissen/en/rules-of-thumb/pn-16-is-not-16-bar/', 'Zickwolff, PN 16 is not 16 bar', 'Pressure at temperature.'],
  ['https://www.heco.de/cms/en/worth-knowing/products/pressure-ratings/pressure-rating-flange-din-en', 'heco, Pressure rating of DIN/EN flanges', 'Pressure at temperature for stainless and duplex.'],
  ['http://www.pipingpipeline.com/p-t-rt-p250gh-flgs-en-1092-1.html', 'Piping Pipeline, P250GH flange ratings', 'Pressure at temperature for carbon steel.'],
  ['https://blog.projectmaterials.com/flanges/flange-dimensions/en-1092-plate-flange-sizes/', 'Project Materials, EN 1092-1 flange sizes', 'Second check of thickness and weight.'],
  ['https://bdih-download.endress.com/files/DLA/4D6FAD4D67F961F6E10000000A35E042/TI00432FEN_1310.pdf', 'Endress+Hauser, Flanges technical information', 'Facing names, finish and material groups.'],
  ['https://cdn.standards.iteh.ai/samples/42467/8ee273735c22479c9544f7de2e6806cc/ISO-7005-1-2011.pdf', 'ISO 7005-1:2011, preview', 'Refers to EN 1092-1 and ASME B16.5.'],
];

const En10921Standard = () => (
  <BuyerGuide
    crumbs={[]}
    crumb="EN 1092-1"
    h1="EN 1092-1 Flanges: Types, Sizes, Weights and Steel Grades"
    answer="EN 1092-1 is the European standard for steel flanges. You order by type, facing, size (DN), pressure rating (PN) and steel. For example, EN 1092-1 / 11 / B1 / DN 100 / PN 16 / P250GH is a weld neck flange with a normal raised face in carbon steel. Below are the types, the PN 16 and PN 40 sizes with weights, the steels, and the pressure each rating allows when the line is hot."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-29', '29 December 2026']}
    closing={{ title: 'Need EN 1092-1 flanges?', text: 'Send the type, DN, PN, facing, steel, pipe size and quantity. If your list uses old DIN numbers, send it as it is and ask for the EN types on the quotation.' }}
  />
);

export default En10921Standard;
