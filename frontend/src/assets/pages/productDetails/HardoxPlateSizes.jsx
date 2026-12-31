import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import HardoxSizeCheck from '../../components/products/HardoxSizeCheck.jsx';
import { plateKg } from '../../data/plateWeight.js';
import { GRADES, HARDOX, PLATE_TOLERANCE, checkSize } from '../../data/hardoxSizes.js';

// The size, hardness, thickness and flatness figures come from data/hardoxSizes.js, so the tables and the
// size checker always agree. The mill's order minimums are SSAB's rules: never word them as our minimum.
// "Stock sizes" is a search phrase. Never say what we have in stock (CLAUDE.md). The owner confirmed on
// 24 December 2026 that the Hardox plate they supply is made by SSAB, and has not said they are a dealer.

const kg = (x) => Math.round(x).toLocaleString('en-US');
const mm = (x) => x.toLocaleString('en-US');
const flat = (grade, t) => checkSize(grade, t, 1000, 2000).forms.find((f) => f.form === 'plate')?.flat;

const QUOTE = {
  product: 'Hardox plate in my size',
  note: 'The quote comes in writing, with the delivery date on it.',
  message: 'Grade: Hardox __. Thickness __ mm, width __ mm, length __ mm, quantity __. Plate or sheet: __. Full plates or cut to drawing: __. Can the size change a little: yes / no. Used for: __. Delivery place: __. Needed by: __.',
  label: 'Send your Hardox size',
};

const ORDER = `Hardox 400 plate, 25 mm × 2500 mm × 6000 mm: 3 plates (about ${kg(plateKg(25, 2500, 6000) * 3)} kg)
Hardox 450 sheet, 4 mm × 1500 mm × 3000 mm: 20 sheets (about ${kg(plateKg(4, 1500, 3000) * 20)} kg)

Made by: SSAB only
Thickness: SSAB's own limits for Hardox / never below __ mm
Flatness: SSAB's own limits for Hardox
Width and length: exact / up to __ mm more is fine
Cut from a larger plate: allowed / not allowed
If the mill has to roll a size: tell me the smallest quantity and the time
Certificate: from SSAB
Our crane or forklift can lift: __ tonnes
Delivery place:
Needed by:`;

// EN 10029 class N, steel type H, largest gap over 1 m
const EN10029 = (t) => (t < 5 ? 12 : t < 8 ? 11 : t < 25 ? 10 : 9);
const bands = PLATE_TOLERANCE.map(([max, less, more, within], i) => {
  const from = i ? Math.ceil(PLATE_TOLERANCE[i - 1][0]) : 3.2;
  return [`${from} to ${i === PLATE_TOLERANCE.length - 1 ? max : Math.floor(max * 10) / 10} mm`, `${less} mm`, `${more} mm`, `${within} mm`];
});

const sections = [
  {
    id: 'check',
    title: 'Check your Hardox size',
    body: (
      <>
        <P>Put in the grade and the size. You see if SSAB makes it, how hard and how flat it will be, and what it weighs. The button puts the size in the quote form.</P>
        <HardoxSizeCheck />
      </>
    ),
  },
  {
    id: 'range',
    title: 'Hardox thickness range by grade',
    body: (
      <>
        <Tbl
          label="Hardox plate and sheet sizes by grade"
          head={['Grade', 'Hardness (HBW)', 'Plate thickness', 'Sheet thickness', 'Widest plate']}
          rows={GRADES.map((g) => {
            const { hbw, plate, sheet, cold } = HARDOX[g];
            return [`Hardox ${g}`, hbw[0][1], `${plate.min} to ${plate.max} mm`, sheet ? `${(cold || sheet).min} to ${sheet.max} mm` : 'Not made', `${mm(plate.w)} mm`];
          })}
          note="From SSAB. Hardness can be lower in thick plate: above 80 mm in 450, 32 mm in 500 and 51 mm in 600. SSAB’s size list of August 2026 takes 500 Tuf up to 51 mm, while its product page still says 38.1 mm."
        />
        <P>Plate can be up to 14,630 mm long. Sheet is up to 1,650 mm wide in Hardox 400, 450 and 500. You will not get the full width and length in every thickness, so check long or wide pieces with us before you draw them.</P>
        <Fig
          src="/images/guides/hardox-thickness-range-by-grade.webp"
          alt={`Bar chart of the Hardox thickness range by grade. ${GRADES.map((g) => `${g}: ${checkSize(g, 1, 1, 1).range.join(' to ')} mm`).join('. ')}.`}
          caption="From the thinnest sheet to the thickest plate in each grade."
        />
        <P>This is what SSAB makes. Name the grade and size on the form, and the quote will say if we can supply it. For one grade in detail, see <A to="/product-details/hardox-450-plate/">Hardox 450 plate</A>.</P>
      </>
    ),
  },
  {
    id: 'sheet',
    title: 'Is 4 mm Hardox a sheet or a plate?',
    body: (
      <>
        <P>It can be either. SSAB makes Hardox 400, 450 and 500 both ways at 4 mm, and the two are not the same:</P>
        <Tbl
          label="4 mm Hardox sheet compared with 4 mm plate"
          head={['At 4 mm thick', 'Sheet', 'Plate']}
          rows={[
            ['How it is made', 'Cut from a coil', 'Rolled one plate at a time'],
            ['Out of flat over 1\u00a0m, at most', '3 mm', '7 mm'],
            ['Width', 'Up to 1,650 mm', 'Can be wider than 1,650 mm'],
            ['Good for', 'Laser cutting, neat panels, truck sides', 'Wide parts with fewer welds'],
          ]}
          note="Flatness and width are from SSAB. The last row is our advice."
        />
        <P>The overlap runs from 4 to 8 mm in Hardox 400, 3.2 to 8 mm in 450 and 4 to 7 mm in 500. If you only write &ldquo;4 mm Hardox&rdquo;, you may get the one you did not want, so write sheet or plate.</P>
      </>
    ),
  },
  {
    id: 'thickness',
    title: 'How thick is a 10 mm Hardox plate really?',
    body: (
      <>
        <P>Between 9.5 and 10.4 mm. SSAB sets its own limits for Hardox, and a plate inside them is a correct 10 mm plate:</P>
        <Tbl
          label="Hardox plate thickness tolerance"
          head={['Ordered thickness', 'May be thinner by', 'May be thicker by', 'May vary within one plate by']}
          rows={bands}
          note="SSAB’s guarantee for Hardox plate. Below 80 mm the limits are closer than the European standard EN 10029. Sheet has its own limits."
        />
        <Ticks
          items={[
            <><strong>Need a true minimum?</strong> If the part must never be under 10&nbsp;mm, write &ldquo;never below 10&nbsp;mm&rdquo; on the enquiry, or take the next thickness.</>,
            <><strong>Measure in the right place.</strong> Stay more than 25&nbsp;mm away from the edges.</>,
            <><strong>Ask how the weight is charged.</strong> A 2&nbsp;×&nbsp;6&nbsp;m plate that is 9.5&nbsp;mm thick weighs {kg(plateKg(0.5, 2000, 6000))}&nbsp;kg less than a full 10&nbsp;mm one. The seller may charge the calculated or the weighed figure. See <A to="/product-details/hardox-plate-price/">how plate is priced</A>.</>,
            <><strong>Width.</strong> A plate under 40&nbsp;mm thick may be up to 20&nbsp;mm wider than ordered, but not narrower.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'flatness',
    title: 'Hardox plate flatness tolerance',
    body: (
      <>
        <P>For 10 mm plate in Hardox 400, 450 or 500, the gap under a 1&nbsp;m straight edge may be 4&nbsp;mm at most. The general standard for plate allows 10&nbsp;mm for steel this strong. Flatness matters when you laser cut, bolt liners side by side, or weld long seams.</P>
        <Tbl
          label="Hardox flatness tolerance compared with EN 10029"
          head={['Plate thickness', 'Hardox 400, 450, 500', 'Hardox 600', 'General standard (EN 10029, class N)']}
          rows={[4, 5, 6, 10, 20, 25].map((t) => [`${t} mm`, `${flat('450', t)} mm`, flat('600', t) ? `${flat('600', t)} mm` : 'Not made as plate', `${EN10029(t)} mm`])}
          note="Largest gap under a 1 m straight edge. For hot-rolled Hardox sheet it is 3 mm in grades 400, 450 and 500, and 6 mm in 600. The EN 10029 figures are for high-strength steel (type H)."
        />
        <Fig
          src="/images/guides/hardox-plate-flatness-check.webp"
          alt="Two 10 mm plates under a 1 m straight edge. The gap is at most 4 mm for Hardox 400, 450 or 500, and often 10 mm for other wear plate sold to EN 10029 class N."
          caption="The same thickness of plate, sold to two different flatness limits."
        />
        <P>The data sheets of three other wear plates, Relia, durostat and Quard, use class N unless you agree something else. If you compare quotes, ask each seller for the flatness limit in millimetres.</P>
        <H3>How to measure it</H3>
        <Steps
          items={[
            'Lay the plate on a flat floor or cutting bed.',
            'Put a 1\u00a0m straight edge on it where the gap looks largest.',
            'Stay at least 25\u00a0mm away from the long edges and 200\u00a0mm from the short ones.',
            'Measure the largest gap under the straight edge, and round it to the nearest millimetre.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'stock',
    title: 'Are there standard Hardox stock sizes?',
    body: (
      <>
        <P>There is no single list, because each seller keeps its own. Plate of 2,000&nbsp;×&nbsp;6,000&nbsp;mm and 2,500&nbsp;×&nbsp;6,000&nbsp;mm, and sheet of 1,500&nbsp;×&nbsp;3,000&nbsp;mm, are sizes that sellers list. Other sizes are usually cut from a larger plate, or rolled to order at the mill.</P>
        <H3>When the mill has to roll your size</H3>
        <P>SSAB&rsquo;s order tables for Hardox 400, 450 and 500 set a smallest weight for each size. These are the mill&rsquo;s rules, not ours:</P>
        <Tbl
          label="SSAB's smallest order for one Hardox plate size"
          head={['Plate thickness', 'Smallest weight for one size', 'In plates of 2\u00a0×\u00a06\u00a0m']}
          rows={[
            ['Up to 60 mm', '2.5\u00a0tonnes', [6, 10, 20].map((t) => `${Math.ceil(2500 / plateKg(t, 2000, 6000))} of ${t} mm`).join(', or ')],
            ['60.1 to 100 mm', '3.5\u00a0tonnes', `${Math.ceil(3500 / plateKg(80, 2000, 6000))} of 80 mm`],
            ['100.1 to 120 mm', '4\u00a0tonnes', `${Math.ceil(4000 / plateKg(110, 2000, 6000))} of 110 mm`],
          ]}
          note="From SSAB’s order tables of 2025. The number of plates is our calculation."
        />
        <Ticks
          items={[
            <><strong>One plate on its own</strong> must be at least 3,700&nbsp;mm long. Shorter plates, down to 2,000&nbsp;mm, start at two.</>,
            <><strong>Sheet starts at a whole coil,</strong> which is 17&nbsp;kg for every millimetre of width. At 1,500&nbsp;mm wide that is 25.5&nbsp;tonnes in one thickness.</>,
            <><strong>You may not need it.</strong> Ask if your parts fit on a common plate size, or if the next thickness will do.</>,
          ]}
        />
        <P>Send the size you want and say if it can change a little. The quote will say if a minimum applies.</P>
      </>
    ),
  },
  {
    id: 'transport',
    title: 'Can it travel by road, and can you lift it?',
    body: (
      <>
        <P>A vehicle in India may be up to 2.6&nbsp;m wide. Plates of 2&nbsp;m and 2.5&nbsp;m lie flat on an ordinary trailer. A wider one needs a special permit, so it is simpler to have it cut first.</P>
        <Fig
          src="/images/guides/plate-width-by-road-india.webp"
          alt="Trailer seen from behind with the 2.6 m vehicle width limit marked. A 2 m plate and a 2.5 m plate fit inside the limit. A 3.35 m plate is wider and needs a permit."
          caption="Plate widths against the 2.6&nbsp;m limit, drawn to scale."
        />
        <P>
          Check the weight against your crane or forklift too. A 2.5&nbsp;×&nbsp;6&nbsp;m plate weighs {kg(plateKg(10, 2500, 6000))}&nbsp;kg at 10&nbsp;mm and {kg(plateKg(25, 2500, 6000))}&nbsp;kg at 25&nbsp;mm. For other thicknesses use the <A to="/product-details/hardox-plate-price/#weight">weight chart</A>.
        </P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to write the size on your order',
    body: (
      <>
        <P>Copy this, change the sizes and send it to every seller you ask. It covers sheet or plate, thickness, flatness and how exact the size must be.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the thickness range of Hardox 400?', a: 'SSAB makes Hardox 400 plate from 4 to 130 mm and sheet from 2 to 8 mm. Plate can be up to 3,350 mm wide and sheet up to 1,650 mm.' },
  { q: 'What is the thickest Hardox plate?', a: 'Hardox 450 goes up to 160 mm. Hardox 400 goes up to 130 mm, 500 up to 103 mm, and 550 and 600 up to 65 mm. Very thick plate can be less hard: above 103 mm, Hardox 450 is 390 to 475 HBW.' },
  { q: 'What is the thinnest Hardox?', a: 'Hardox 450 cold-rolled sheet starts at 0.8 mm. Hardox 400 and 500 sheet starts at 2 mm, and Hardox 600 sheet at 2.5 mm.' },
  { q: 'How wide is Hardox plate?', a: 'Up to 3,350 mm in Hardox 400, 450, 500 and 500 Tuf, 2,900 mm in 550 and 2,000 mm in 600. Not every thickness comes in the full width.' },
  { q: 'Can I get 4 mm Hardox plate?', a: 'SSAB makes 4 mm in Hardox 400, 450 and 500, as sheet and as plate. At 4 mm the sheet is flatter, and plate can be wider. Say which one you want, and the quote will say what we can supply.' },
  { q: 'How much does a 10 mm Hardox plate weigh?', a: '78.5 kg per square metre. A plate of 2,000\u00a0×\u00a06,000 mm weighs 942 kg.', more: ['/product-details/hardox-plate-price/#weight', 'See the weight chart for other thicknesses'] },
  { q: 'Are Hardox plates flat enough for laser cutting?', a: 'That depends on your machine. Hardox 400, 450 and 500 sheet may be up to 3 mm out of flat over 1\u00a0m, and plate from 6 to 19.9 mm thick up to 4 mm. Check that the cutting head can follow a gap of that size.' },
];

const related = [
  ['/product-details/hardox-plate/', 'Hardox plate', 'Grades compared, and how to check that plate is genuine.'],
  ['/product-details/hardox-450-plate/', 'Hardox 450 plate', 'Hardness, impact test, sheet, bending and welding.'],
  ['/product-details/hardox-plate-price/', 'Hardox plate price', 'Weight chart, calculator and what moves the rate.'],
  ['/blogs/hardox-400-vs-450/', 'Hardox 400 vs 450', 'Hardness, bending and wear life compared.'],
  ['/blogs/hardox-vs-ar400/', 'Hardox vs AR400, AR450 and AR500', 'When plate from another mill will do.'],
  ['/product-details/hardox-plate-delhi-ncr/', 'Hardox plate for Delhi NCR', 'Grades by job, delivery and truck rules.'],
  ['/product-details/hardox-plate-faridabad/', 'Hardox plate for Faridabad', 'Hardox 500 and 450 for machine builders and workshops.'],
];

const sources = [
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program', 'SSAB, Hardox product program', 'Thickness range and hardness of each grade.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/product-program/450', 'SSAB, Hardox 450', 'Sizes, and hardness of thick plate. SSAB’s pages for 400, 500, 500 Tuf, 550 and 600 were used in the same way.'],
  ['https://www.ssab.com/en/brands-and-products/hardox/guarantee/thickness-flatness-bending', 'SSAB, Thickness, flatness and bending', 'Thickness and flatness limits.'],
  ['https://www.ssab.com/en-us/-/media/files/en/hardox/155--en--hardox-guarantees--v4--2024.pdf?m=20241024110822', 'SSAB, Hardox Guarantees (PDF)', 'Where to measure thickness and flatness.'],
  ['https://www.abraservice.com/-/media/files/en/hardox/dimensions/dimensionprogramhardox-400-20250522.pdf?m=20250528074818', 'SSAB, Hardox 400 sizes (PDF, on Abraservice)', 'Longest plate and smallest order. Abraservice belongs to SSAB.'],
  ['https://www.abraservice.com/-/media/files/en/hardox/dimensions/dimensionprogramhardox-45020250313v2.pdf?m=20250528075053', 'SSAB, Hardox 450 sizes (PDF, on Abraservice)', 'The same for 450, and cold-rolled sheet.'],
  ['https://www.abraservice.com/-/media/files/en/hardox/dimensions/dimensionprogramhardox-500-20250522v2.pdf?m=20250528075927', 'SSAB, Hardox 500 sizes (PDF, on Abraservice)', 'The same for 500, and the weight of a coil.'],
  ['https://www.ssab.com/-/media/4BD53C5C18C340E2BFA8DA625BCC2957.ashx', 'SSAB, Hardox 500 Tuf sizes, August 2026 (PDF)', 'Plate up to 51 mm.'],
  ['https://www.ssab.com/en/support/how-to-process/how-to-weld/preheating-and-interpass-temperature/recommended-interpass-preheating-temperature', 'SSAB, Recommended preheating temperature', 'Preheat shown by the size checker.'],
  ['https://bssa.org.uk/bssa_articles/tolerances-to-en-10029-for-hot-rolled-plate-3mm-and-above/', 'BSSA, Tolerances to EN 10029', 'Flatness in the general standard.'],
  ['https://industeel.arcelormittal.com/fichier/ds-wear-relia/', 'ArcelorMittal Industeel, Relia', 'Flatness class of another wear plate.'],
  ['https://www.voestalpine.com/toughcore/en/content/download/4449/file/TLB-durostat-voestalpine-EN-020124.pdf', 'voestalpine, durostat (PDF)', 'Flatness class of another wear plate.'],
  ['https://qt.nlmk.com/app/uploads/2023/06/quard-450-en-2024-1.pdf', 'NLMK, Quard 450 (PDF)', 'Flatness class of another wear plate.'],
  ['https://bsblatna.cz/en/hardox-and-strenx-plates/', 'BS Blatná, Hardox plates', 'An example of the sizes a seller lists.'],
  ['https://pib.gov.in/PressReleasePage.aspx?PRID=1635681', 'Press Information Bureau, vehicle dimensions', 'The 2.6 m width limit in rule 93 of the motor vehicle rules.'],
];

const HardoxPlateSizes = () => (
  <BuyerGuide
    crumbs={[['/product-details/hardox-plate/', 'Hardox Plate']]}
    crumb="Sizes"
    h1="Hardox Plate Sizes: Thickness, Width and Flatness"
    answer="SSAB makes Hardox from 0.8 mm sheet to 160 mm plate, and plate can be up to 3,350 mm wide and 14,630 mm long. The range depends on the grade: Hardox 400 plate runs from 4 to 130 mm, 450 from 3.2 to 160 mm, 500 from 4 to 103 mm and 600 from 6 to 65 mm. Check your size below, then send it to get a written quote."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Need Hardox plate in a certain size?', text: 'The Hardox plate we supply is made by SSAB and comes with SSAB’s certificate. Send the grade, thickness, width, length and quantity. If you are not sure of the size, send a drawing of the parts.' }}
    notice="Hardox® is a trademark of the SSAB group of companies."
  />
);

export default HardoxPlateSizes;
