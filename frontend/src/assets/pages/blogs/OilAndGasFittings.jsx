import React from 'react';
import { Link } from 'react-router-dom';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Callout } from '../../components/common/BuyerGuide.jsx';

// Information page. The buying page for these searches is /oil-gas-pipe-fittings/: product ranges,
// refinery units and the order checklist live there and must not be repeated here.

const MONEY = '/oil-gas-pipe-fittings/';

// The first thing after the answer, so buyers go straight to the buying page
const ToBuyers = () => (
  <aside className="rounded-xl border border-slate-300 border-l-4 border-l-[#D71920] bg-slate-50 p-5 md:p-6 max-w-3xl">
    <p className="font-bold text-[#0F172A] text-lg">Buying for an oil, gas or refinery job?</p>
    <p className="mt-1">This page explains the rules. For product ranges, matching grades, what each refinery unit needs and a quote, go to our page for <A to={MONEY}>oil and gas and refinery pipe fittings</A>.</p>
    <Link to={MONEY} className="mt-4 inline-block rounded-lg bg-[#0F172A] px-5 py-3 font-bold text-white hover:bg-slate-800">See oil refinery pipe fittings</Link>
  </aside>
);

const sections = [
  {
    id: 'which-standard',
    title: 'Which standard covers which part of the job',
    body: (
      <>
        <ToBuyers />
        <P>Oil and gas is not one service. The standard changes as the product moves from the well to the refinery, and a part that is right in one place can be wrong in the next.</P>
        <Tbl
          label="Standards for oil and gas pipe fittings by part of the plant"
          head={['Part of the plant', 'Fittings and flanges', 'Sour service rule']}
          rows={[
            ['Wellhead and Christmas tree', 'API 6A equipment, with working pressures up to 20,000 psi. ASME B16.5 and B16.11 parts are not a substitute.', 'NACE MR0175 / ISO 15156'],
            ['Flowlines, manifolds, gas plants', 'ASME B16.9 butt weld fittings, B16.11 forged fittings, B16.5 flanges', 'NACE MR0175 / ISO 15156'],
            ['Cross-country pipelines', 'MSS SP-75 high-yield fittings, B16.5 and B16.47 flanges', 'NACE MR0175 / ISO 15156, if the gas or oil is sour'],
            ['Refineries', 'ASME B16.9, B16.11, B16.5 and B16.48 line blinds', 'NACE MR0103 / ISO 17945'],
          ]}
          note="The project specification decides. Where it names another edition or standard, that one applies."
        />
      </>
    ),
  },
  {
    id: 'classes',
    title: 'What Class 3000 means on a forged fitting',
    body: (
      <>
        <P>The class on a forged fitting is not a pressure in psi. ASME B16.11 ties each class to a pipe wall: the fitting is as strong as seamless pipe of that wall and grade. So the class has to follow the pipe schedule of the line.</P>
        <Tbl
          label="ASME B16.11 fitting class and matching pipe wall"
          head={['Fitting class', 'Socket weld: pipe wall', 'Threaded: pipe wall']}
          rows={[
            ['Class 2000', 'Not made', 'Schedule 80 / XS'],
            ['Class 3000', 'Schedule 80 / XS', 'Schedule 160'],
            ['Class 6000', 'Schedule 160', 'XXS'],
            ['Class 9000', 'XXS', 'Not made'],
          ]}
          note="Pipe walls the ratings are based on, ASME B16.11. The table shows why a threaded and a socket weld fitting of the same class are not rated alike: the thread takes wall away from the pipe."
        />
        <P>Butt weld fittings to ASME B16.9 carry no class at all. They are ordered with the schedule of the pipe and are rated like seamless pipe of the same wall and grade. Flanges to ASME B16.5 do carry a class, but it means something else again: see the <A to="/blogs/flange-pressure-class-guide/">flange pressure class guide</A>.</P>
        <Callout title="Common mistake">
          <p>Pairing a Class 3000 socket weld elbow with Schedule 160 pipe. The fitting is then the weakest part of the line. Schedule 160 pipe takes Class 6000 socket weld fittings.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'sour-service',
    title: 'Sour service: what hydrogen sulphide does to a fitting',
    body: (
      <>
        <P>Wet hydrogen sulphide (H2S) puts hydrogen into the steel. Hard steel under tension can then crack without warning, sometimes soon after start-up. This is sulphide stress cracking. Hardness is the one property that decides it for carbon steel, so both NACE standards work with a hardness limit.</P>
        <Tbl
          label="NACE MR0175 compared with NACE MR0103"
          head={['', 'NACE MR0175 / ISO 15156', 'NACE MR0103 / ISO 17945']}
          rows={[
            ['Used for', 'Oil and gas production: wells, flowlines, gas plants, pipelines', 'Refineries and similar plants'],
            ['When a line counts as sour', 'Judged by the H2S partial pressure, starting at 0.3 kPa (0.05 psi), and by the pH of the water', 'Judged mainly by the H2S dissolved in the water, with the pH and cyanides'],
            ['Carbon steel hardness', '22 HRC in general, 187 HBW for A105 forgings', 'Its own limits, with more attention to the weld and the zone beside it'],
            ['Interchangeable?', 'No', 'No. A certificate to one does not prove the other'],
          ]}
          note="A summary for buyers. The owner's process engineer decides whether a line is sour and which standard applies."
        />
        <H3>HIC is a separate question</H3>
        <P>Hydrogen-induced cracking starts at flat inclusions inside rolled steel. It mostly concerns pipe and fittings made from plate, less so forgings. A NACE hardness limit does not cover it. If the specification asks for HIC testing, write the test standard and the acceptance limits on the order, because the test is done on the heat you will receive.</P>
      </>
    ),
  },
  {
    id: 'certificate',
    title: 'How to read the certificate of a sour service fitting',
    body: (
      <>
        <P>A stamp that says NACE proves nothing on its own. Take the EN 10204 3.1 certificate and check these points in order:</P>
        <Steps items={[
          'The heat number on the certificate is the one stamped on the fitting.',
          'The standard is named in full: MR0175 / ISO 15156 or MR0103 / ISO 17945, as on your order.',
          'The hardness is given as a measured value, not as “complies”. For A105 forgings to MR0175 it must be 187 HBW or lower.',
          'The heat treatment is stated: normalised for A105N, quenched and tempered or normalised and tempered for low-alloy grades.',
          'The chemistry is inside the grade limits and inside any tighter limit on your order, such as carbon equivalent.',
          'The impact test temperature and values are there, if the line is also a low-temperature line.',
        ]} />
        <P>The <A to="/blogs/mtc-en10204-explained/">test certificate guide</A> explains the difference between 3.1 and 3.2 and what each field means.</P>
      </>
    ),
  },
  {
    id: 'inspection',
    title: 'Inspection points that oil and gas buyers write into orders',
    body: (
      <>
        <P>An inspection plan names who looks at what, and whether the work has to wait for them. Agree it before the order is placed, because a witness point added later moves the delivery date.</P>
        <Tbl
          label="Usual inspection points for oil and gas fittings"
          head={['Stage', 'What is checked', 'Usual arrangement']}
          rows={[
            ['Raw material', 'Mill certificate and heat number against the order', 'Document review'],
            ['After heat treatment', 'Furnace chart, hardness', 'Review, or witness for sour service'],
            ['Mechanical and impact tests', 'Tensile, Charpy values at the ordered temperature', 'Witness when a 3.2 certificate is ordered'],
            ['Finished parts', 'Dimensions, surface, marking', 'Witness on a sample or on every piece'],
            ['Alloy and stainless parts', 'Positive material identification (PMI)', 'Every piece, or the share your specification names'],
            ['Before dispatch', 'Certificates, packing, marking against the packing list', 'Final release by the inspector'],
          ]}
        />
        <Ticks items={[
          'A hold point stops the work until the inspector signs. A witness point goes ahead on the agreed date if the inspector does not come.',
          'Name the inspection agency and who pays for it on the enquiry.',
          'PMI finds a mix-up between alloys. It does not measure hardness or heat treatment, so it does not replace the hardness test.',
        ]} />
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the difference between oil and gas fittings and normal pipe fittings?', a: 'Often the shape is the same: an ASME B16.9 elbow is an ASME B16.9 elbow. The difference is in the grade, the heat treatment, the hardness limit for sour lines, the testing and the certificate.' },
  { q: 'What does NACE MR0175 mean on a pipe fitting?', a: 'That the material, its heat treatment and its hardness meet NACE MR0175 / ISO 15156, the standard for metals in oil and gas production where hydrogen sulphide is present. For A105 forgings the limit is 187 HBW.' },
  { q: 'Which NACE standard applies in a refinery?', a: 'Normally NACE MR0103 / ISO 17945. MR0175 / ISO 15156 is written for oil and gas production. Look at the line class, because it names the one the refinery uses.' },
  { q: 'Is a Class 3000 fitting good for 3000 psi?', a: 'Not as a rule. The class follows a pipe wall, Schedule 80 for socket weld and Schedule 160 for threaded. The pressure a joint can carry depends on the size, the grade and the temperature.' },
  { q: 'Which fittings do oil refineries use?', a: 'Butt weld fittings to ASME B16.9 on process lines, forged socket weld and threaded fittings to ASME B16.11 on small lines, and spectacle blinds to ASME B16.48 at isolation points. The grade changes with the unit.', more: [`${MONEY}#refinery`, 'What each refinery unit needs'] },
];

const OilAndGasFittings = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Guides']]}
    crumb="Oil and gas pipe fittings"
    h1="Oil and Gas Pipe Fittings Explained: Classes, Sour Service and Inspection"
    answer="An oil and gas pipe fitting usually has the same shape as any other. What changes is the class, which must follow the pipe wall, the hardness limit where hydrogen sulphide is present, and the certificate that proves both. This guide explains the three, so you can write or check a specification."
    quote={{
      product: 'Oil & Gas Pipe Fittings',
      message: 'Fitting type and size:\nSchedule or class:\nGrade:\nSour service (NACE MR0175 or MR0103), if any:\nCertificate (3.1 or 3.2):\nQuantity:\nDelivery place:',
    }}
    sections={sections}
    faqs={faqs}
    related={[
      [MONEY, 'Oil and gas and refinery pipe fittings', 'Product ranges, matching grades, refinery units and quote'],
      ['/products/flanges/sour-service-nace-flange/', 'Sour service flanges to NACE', 'Grades and hardness limits'],
      ['/products/buttweld-fittings/', 'Butt weld fittings', 'Types, sizes and grades'],
      ['/products/socket-weld-fittings/', 'Socket weld fittings', 'Class 3000 to 9000'],
      ['/blogs/a105-vs-a350-lf2/', 'A105 or A350 LF2', 'When the line needs impact tests'],
    ]}
    sources={[
      ['https://webstore.ansi.org/preview-pages/NACE/preview_MR0103-2010.pdf', 'NACE MR0103, preview pages', 'Scope: refinery environments, and its relation to MR0175.'],
      ['https://www.dnv.com/energy/services/laboratories-test-facilities/article/three-ways-to-overcome-materials-challenges-in-sour-service-fields/', 'DNV, Sour service materials', 'H2S partial pressure of 0.3 kPa and the part played by pH.'],
      ['https://twi-global.com/technical-knowledge/job-knowledge/complying-with-nace-hardness-requirements-119', 'TWI, Complying with NACE hardness requirements', 'Hardness limits for carbon steel and welds.'],
      ['https://www.valvemagazine.com/articles/nace-mr0103-material-compliance', 'Valve Magazine, NACE MR0103 material compliance', 'How MR0103 differs from MR0175.'],
      ['https://www.firgelliauto.com/blogs/engineering-calculators/forged-fitting-class-rating-basis-lookup', 'Firgelli, Forged fitting class and rating basis', 'Class and pipe wall pairs of ASME B16.11.'],
    ]}
    checked={['2026-12-31', '31 December 2026']}
    closing={{ title: 'Have a line list to price?', text: 'Send it with the line class and the NACE standard. The written quotation follows your list line by line.' }}
  />
);

export default OilAndGasFittings;
