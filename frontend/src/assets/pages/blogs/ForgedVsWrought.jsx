import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';

// Class to schedule matching: ASME B16.11 rating table (Engineering ToolBox) and Aalco for the bore.
// Pipe walls: ASME B36.10M. Aalco is a stockist, so it is not linked on the page.

const QUOTE = {
  product: 'Butt weld and forged pipe fittings',
  message: 'Butt weld (B16.9): item __, NPS __, Sch __, material __, quantity __. Forged (B16.11): item __, NPS __, Class __, socket weld / threaded, material __, quantity __. Certificate: EN 10204 3.1. Delivery place: __.',
  label: 'Get a quote for your fittings list',
};

const ORDER = `Wrought butt weld fittings, ASME B16.9
1. 90° long radius elbow, NPS 6, Sch 40, ASTM A234 WPB: 40 pcs
2. Concentric reducer, NPS 6 × 4, Sch 40, ASTM A234 WPB: 12 pcs

Forged fittings, ASME B16.11
3. 90° elbow, NPS 1, Class 3000, socket weld, ASTM A105: 100 pcs
4. Full coupling, NPS 3/4, Class 3000, threaded NPT, ASTM A105: 60 pcs

Certificate: EN 10204 3.1 for every heat
Delivery place:`;

const sections = [
  {
    id: 'compare',
    title: 'Forged and wrought fittings side by side',
    body: (
      <>
        <div className="grid gap-4 sm:grid-cols-2">
          <Fig src="/images/but-weld-fittings.jpeg" width={1151} height={912} alt="Wrought butt weld fittings: elbow, tee, reducers, cap and stub end in stainless steel" caption="Wrought butt weld fittings, made to ASME B16.9." />
          <Fig src="/images/socket-weld-fittings.jpeg" width={1304} height={800} alt="Forged socket weld and threaded fittings: tee, couplings, unions, elbow, plugs and nipples in stainless steel" caption="Forged socket weld and threaded fittings. Most are made to ASME B16.11." />
        </div>
        <Tbl
          label="Forged fittings compared with wrought fittings"
          head={['', 'Forged fittings', 'Wrought fittings']}
          rows={[
            ['Standard', 'ASME B16.11', 'ASME B16.9'],
            ['How they join the pipe', 'Pipe slides into a socket, or screws into a thread', 'Fitting and pipe are welded end to end'],
            ['Sizes in the standard', 'NPS 1/8 to 4', 'NPS 1/2 to 48'],
            ['Ordered by', 'Class: 2000, 3000, 6000 or 9000', 'Pipe schedule: Sch 40, Sch 80 and so on'],
            ['Made from', 'Forgings. Straight round items such as couplings may be cut from bar.', 'Pipe, plate or forgings, shaped and heat treated'],
            ['Carbon steel grade', 'ASTM A105', 'ASTM A234 WPB'],
            ['Typical items', 'Elbows, tees, couplings, plugs and caps. Unions are made to MSS SP-83.', 'Elbows, tees, reducers, caps and stub ends'],
            ['Can the weld be X-rayed?', 'Not usefully, because it is a fillet weld', 'Yes, because it is a full butt weld'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'meaning',
    title: 'What “wrought” means on a fitting',
    body: (
      <>
        <P>
          Wrought means the metal was worked into shape while solid, and not poured into a mould. ASME B16.9 uses the word for fittings made from <strong>pipe, tubing, plate or forgings</strong>. So the two words overlap: forging is one way to make a wrought product.
        </P>
        <P>
          In buying, people use them for two different families. &ldquo;Wrought&rdquo; on an enquiry means butt weld fittings to B16.9. &ldquo;Forged&rdquo; means small socket weld and threaded fittings to B16.11. If you write the standard on every line, nobody has to guess.
        </P>
        <P>Cast fittings are different again. <A to="/blogs/forged-vs-cast-fittings/">See forged against cast</A>.</P>
      </>
    ),
  },
  {
    id: 'class',
    title: 'Which class matches which schedule?',
    body: (
      <>
        <P>This is where most forged fitting orders go wrong. Class 3000 does not mean the same thing for a threaded fitting and a socket weld fitting.</P>
        <Tbl
          label="ASME B16.11 class and the pipe schedule it is rated against"
          head={['Class', 'Threaded fitting', 'Socket weld fitting']}
          rows={[
            ['2000', 'Sch 80', 'Not made'],
            ['3000', 'Sch 160', 'Sch 80'],
            ['6000', 'XXS', 'Sch 160'],
            ['9000', 'Not made', 'XXS'],
          ]}
          note="This is the pipe wall used to rate the fitting’s pressure, from ASME B16.11. The socket has to suit the pipe’s bore too: Class 3000 socket weld fittings are bored for Sch 40 pipe as supplied, and Class 6000 for Sch 160."
        />
        <Callout title="Say so if you use Sch 80 pipe">
          <p>With Sch 80 pipe in a standard Class 3000 socket weld fitting, the fitting bore is wider than the pipe bore, which leaves a step inside. If that matters for your service, ask for the fitting bored to Sch 80.</p>
        </Callout>
        <H3>Sch 160 or XXS: which is thicker?</H3>
        <P>XXS is thicker in most sizes, but not all. At NPS 8 the order flips.</P>
        <Tbl
          label="Pipe wall thickness, Schedule 160 and XXS"
          head={['NPS', 'Sch 160 wall', 'XXS wall']}
          rows={[
            ['1/2', '4.78 mm (0.188 in)', '7.47 mm (0.294 in)'],
            ['3/4', '5.56 mm (0.219 in)', '7.82 mm (0.308 in)'],
            ['1', '6.35 mm (0.250 in)', '9.09 mm (0.358 in)'],
            ['1-1/2', '7.14 mm (0.281 in)', '10.15 mm (0.400 in)'],
            ['2', '8.74 mm (0.344 in)', '11.07 mm (0.436 in)'],
            ['3', '11.13 mm (0.438 in)', '15.24 mm (0.600 in)'],
            ['4', '13.49 mm (0.531 in)', '17.12 mm (0.674 in)'],
            ['6', '18.26 mm (0.719 in)', '21.95 mm (0.864 in)'],
            ['8', '23.01 mm (0.906 in)', '22.23 mm (0.875 in)'],
          ]}
          note="Wall thickness from ASME B36.10M. For other sizes and schedules, see the pipe dimension chart."
        />
        <P><A to="/tech-info/pipe-dimensions/">Open the pipe dimension chart</A></P>
      </>
    ),
  },
  {
    id: 'materials',
    title: 'Matching material grades',
    body: (
      <>
        <P>Forged and wrought fittings in the same steel have different grade names. Use this table so that both halves of your list match the pipe.</P>
        <Tbl
          label="Matching forged and wrought fitting grades"
          head={['Steel', 'Forged fittings (B16.11)', 'Wrought fittings (B16.9)']}
          rows={[
            ['Carbon steel', 'ASTM A105', 'ASTM A234 WPB'],
            ['Low-temperature carbon steel', 'ASTM A350 LF2', 'ASTM A420 WPL6'],
            ['Stainless 304L', 'ASTM A182 F304L', 'ASTM A403 WP304L'],
            ['Stainless 316L', 'ASTM A182 F316L', 'ASTM A403 WP316L'],
            ['Duplex 2205', 'ASTM A182 F51 or F60', 'ASTM A815 S31803 or S32205'],
            ['Alloy, 1-1/4 Cr', 'ASTM A182 F11', 'ASTM A234 WP11'],
            ['Alloy, 2-1/4 Cr', 'ASTM A182 F22', 'ASTM A234 WP22'],
            ['Alloy, 9 Cr', 'ASTM A182 F91', 'ASTM A234 WP91'],
          ]}
          note="F11 and F22 come in more than one strength class. Copy the class from your piping specification."
        />
      </>
    ),
  },
  {
    id: 'choose',
    title: 'Which one to order',
    body: (
      <>
        <P>Your piping specification decides this. Many use forged fittings up to NPS 1-1/2 or 2, and wrought fittings above that. Where you have a choice:</P>
        <Choose
          cards={[
            ['Order forged fittings when', [
              'The line is NPS 2 or smaller.',
              'You want quick fit-up, with no bevel to prepare.',
              'It is an instrument, drain, vent or utility line.',
              'You need threaded joints that come apart.',
            ]],
            ['Order wrought fittings when', [
              'The line is larger than NPS 2.',
              'The welds have to be X-rayed.',
              'The fluid is corrosive and could sit in the gap of a socket.',
              'You need smooth flow with no step inside.',
            ]],
          ]}
        />
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to write a mixed fittings list',
    body: (
      <>
        <P>Keep the two families apart, because one is ordered by schedule and the other by class.</P>
        <OrderText product={QUOTE.product} text={ORDER} />
        <Ticks
          items={[
            'For elbows, say long radius or short radius.',
            'For reducers, say concentric or eccentric, with the larger size first.',
            'For forged fittings, always say socket weld or threaded.',
            'For threaded fittings, name the thread: NPT or BSPT.',
            'Ask for forged elbows and tees, not machined from bar. ASTM A182 and A960 do not allow elbows and tees to be cut straight from bar.',
          ]}
        />
      </>
    ),
  },
];

const faqs = [
  { q: 'Is a butt weld fitting forged or wrought?', a: 'It is called wrought. ASME B16.9 covers wrought butt weld fittings, which can be made from pipe, tubing, plate or forgings.' },
  { q: 'Are forged fittings stronger than wrought fittings?', a: 'Not as a rule. Each is rated to match a pipe wall. A Class 3000 socket weld fitting is rated against Sch 80 pipe, and a Sch 80 butt weld elbow is made to match the same pipe. Pick by size, joint and inspection needs.' },
  { q: 'What is the difference between ASME B16.9 and B16.11?', a: 'B16.9 covers wrought butt weld fittings, ordered by pipe schedule. B16.11 covers forged socket weld and threaded fittings, ordered by class from 2000 to 9000.' },
  { q: 'What schedule is a Class 3000 fitting?', a: 'It depends on the joint. A Class 3000 threaded fitting is rated against Sch 160 pipe. A Class 3000 socket weld fitting is rated against Sch 80 pipe.' },
  { q: 'Can I use ASTM A105 and A234 WPB in the same line?', a: 'Yes, it is the usual pairing for carbon steel. A105 is the forging grade for flanges and small fittings, and A234 WPB is the grade for butt weld fittings.' },
];

const related = [
  ['/products/forged-fittings/', 'Forged fittings', 'Socket weld and threaded fittings to ASME B16.11.'],
  ['/products/buttweld-fittings/', 'Butt weld fittings', 'Elbows, tees, reducers and caps to ASME B16.9.'],
  ['/products/socket-weld-fittings/', 'Socket weld fittings', 'All socket weld shapes, by item.'],
  ['/blogs/butt-weld-fittings-guide/', 'Butt weld fittings guide', 'Types, schedules and end preparation.'],
  ['/blogs/forged-vs-cast-fittings/', 'Forged vs cast fittings', 'When a casting is good enough.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'Add the flanges for the same line to your enquiry.'],
];

const sources = [
  ['https://standards.globalspec.com/std/14499682/b16-9', 'ASME B16.9 (scope)', 'What “wrought” covers.'],
  ['https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf', 'ASME B16.11 (contents)', 'Forged socket weld and threaded fittings, and their classes.'],
  ['https://store.astm.org/a0960_a0960m-19.html', 'ASTM A960, Common requirements for wrought steel piping components', 'The rule against cutting elbows and tees from bar.'],
  ['https://engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html', 'Engineering ToolBox, Threaded and socket weld fittings', 'The class and schedule table.'],
];

const ForgedVsWrought = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Forged vs wrought fittings"
    h1="Forged vs Wrought Fittings: Which One to Order"
    answer="Wrought fittings are butt weld elbows, tees, reducers and caps made to ASME B16.9. You order them by pipe schedule. Forged fittings are smaller socket weld and threaded fittings made to ASME B16.11. You order them by class: 2000, 3000, 6000 or 9000. Many piping specifications use forged fittings up to NPS 2 and wrought fittings above it."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-24', '24 December 2026']}
    closing={{ title: 'Have a fittings list?', text: 'Send it as it is, forged and butt weld together. Give the size, class or schedule, material and quantity for each line, and we will quote them in one document.' }}
  />
);

export default ForgedVsWrought;
