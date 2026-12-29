import React from 'react';
import BuyerGuide, { A, P, H3, Tbl, Ticks, Steps, Choose, Callout, Fig, OrderText } from '../../components/common/BuyerGuide.jsx';
import SizeTable from '../../components/standards/SizeTable.jsx';
import { flangeWeight, kgText, WALL } from '../../data/flangeWeight.js';
import { B16 } from '../../data/flangeTools.js';

// Weights and heights come from the ASME B16.5 dimensions in data/flangeTools.js and data/flangeWeight.js.
// Weld sizes follow ASME B31.3 Figure 328.5.2B, as quoted in the sources below.

const QUOTE = {
  product: 'Weld neck (WNRF) and slip-on (SORF) flanges',
  message: 'Weld neck (WNRF) / slip-on (SORF) / please quote both: __\nNPS: __, class: __, face: RF / FF / RTJ\nMaterial: ASTM A105 / A182 F304L / A182 F316L / other: __\nFor weld necks, pipe schedule: __\nQuantity: __ pcs\nCertificate: EN 10204 3.1\nDelivery place: __',
  label: 'Get a quote for WNRF or SORF',
};

const ORDER = `1. Weld neck flange (WNRF), NPS 8, Class 150, Sch 40, ASTM A105, ASME B16.5: 40 pcs
2. Slip-on flange (SORF), NPS 8, Class 150, ASTM A105, ASME B16.5: 60 pcs
3. Slip-on flange (SORF), NPS 4, Class 150, ASTM A105, ASME B16.5: 100 pcs
For item 1 please also quote the same quantity as SORF.
Certificate: EN 10204 3.1
Delivery place:`;

const mm = (nps, key) => Math.round(B16['150'][nps][key][1]);
const kg = (type, cls, nps) => kgText(flangeWeight({ type, cls, nps }));
const WEIGHTS = ['1', '2', '3', '4', '6', '8', '10', '12', '16', '20', '24'].map((n) => [`NPS ${n}`, kg('W', '150', n), kg('S', '150', n), kg('W', '300', n), kg('S', '300', n)]);

// Smallest fillets of a slip-on: hub side 1.4 × pipe wall (or the hub thickness, if less), face side the pipe wall or 6 mm
const FILLETS = ['1', '2', '3', '4', '6', '8', '10', '12'].map((n) => {
  const wall = WALL[n][0] * 25.4;
  const { X, A: od } = B16['150'][n];
  const hub = ((X[0] - od[0]) / 2) * 25.4;
  return [`NPS ${n}`, wall.toFixed(1), Math.min(1.4 * wall, hub).toFixed(1), Math.min(wall, 6).toFixed(1)];
});

const sections = [
  {
    id: 'compare',
    title: 'WNRF vs SORF: the differences',
    body: (
      <>
        <P>
          The letters give the flange type and the face. <strong>WNRF</strong> is a weld neck flange (WN) with a raised face (RF). <strong>SORF</strong> is a slip-on flange (SO) with a raised face. With a flat face they are called WNFF and SOFF.
        </P>
        <Tbl
          label="Weld neck flange (WNRF) compared with slip-on flange (SORF)"
          head={['', 'Weld neck (WNRF)', 'Slip-on (SORF)']}
          rows={[
            ['How it joins the pipe', 'Butt welded to the end of the pipe', 'Slides over the pipe, then welded'],
            ['Welds', 'One butt weld', 'Two fillet welds, outside and inside'],
            ['Weld test', 'Can be radiographed', 'Surface test: dye penetrant or magnetic particle'],
            ['Bore', 'The same as the inside of the pipe, so you must give the schedule', 'Fits over the outside of the pipe, whatever the schedule'],
            ['Pressure rating', 'Set by the class and the steel', 'The same, in the same class and steel'],
            ['Bending, vibration and heat cycles', 'The strongest common type', 'Weaker, with a shorter fatigue life'],
            ['Classes in ASME B16.5', '150 to 2500', '150 to 1500'],
            ['Weight, NPS 8 Class 150', `${kg('W', '150', '8')} kg`, `${kg('S', '150', '8')} kg`],
          ]}
        />
        <P>
          Piping handbooks repeat one rule of thumb. Under internal pressure a slip-on has about two-thirds of the strength of a weld neck, and about one-third of its fatigue life. The class rating is still the same for both. The gap shows when the line bends, shakes, or heats up and cools down again.
        </P>
      </>
    ),
  },
  {
    id: 'connect',
    title: 'Can SORF and WNRF flanges connect?',
    body: (
      <>
        <Fig
          src="/images/guides/sorf-slip-on-bolted-to-wnrf-weld-neck-flange.webp"
          alt="A weld neck flange bolted to a slip-on flange, cut through the middle. The weld neck has one butt weld at the top of its hub. The slip-on has a fillet weld outside at the hub and another inside near the face."
          caption="A weld neck above and a slip-on below, with one gasket between them."
        />
        <P>
          <strong>Yes.</strong> The bolt circle, the holes, the bolts and the raised face depend on the size and the class, not on the flange type. An NPS 4 Class 150 slip-on and an NPS 4 Class 150 weld neck both have eight 19 mm holes on a 190.5 mm circle.
        </P>
        <P>Check these before you bolt the two together:</P>
        <Ticks
          items={[
            'The same NPS and the same class.',
            <>The same standard. A PN 16 flange does not fit a Class 150 flange. The <A to="/tech-info/flange-compatibility-checker/">compatibility checker</A> shows which pairs do.</>,
            'The same face, raised face to raised face.',
            'The steels. If one is carbon steel and the other is stainless, ask your engineer about an insulating gasket.',
          ]}
        />
        <P>
          You see this joint at pumps and valves, where the maker has already chosen the type on their side. The joint is only as good as its slip-on half, so use the slip-on’s limits for vibration and heat cycles.
        </P>
      </>
    ),
  },
  {
    id: 'when',
    title: 'Design criteria: when to use WNRF or SORF',
    body: (
      <>
        <Choose cards={[
          ['Buy a weld neck (WNRF)', [
            'High pressure. ASME B16.5 has no slip-on in Class 2500, and in Class 1500 only up to NPS 2-1/2',
            'Lines that heat up and cool down often, such as steam lines that start and stop',
            'Vibration, next to pumps and compressors',
            'Any joint that must be radiographed',
            'Any line where your piping specification asks for it',
          ]],
          ['Buy a slip-on (SORF)', [
            'Cooling water, fire water, compressed air and other utility lines at a steady temperature',
            'Class 150 and 300 lines where your specification allows it',
            `Tight places. At NPS 8 Class 150 the slip-on is ${mm('8', 'Yso')} mm high and the weld neck ${mm('8', 'Ywn')} mm`,
            'Pipe that is cut on site, because the flange slides to where you need it',
            'Large orders for low-pressure lines, where weight and freight count',
          ]],
        ]} />
        <H3>What ASME B31.3 says about slip-on flanges</H3>
        <P>The process piping code sets these limits for slip-on flanges:</P>
        <Ticks
          items={[
            'Weld it on both sides if the fluid is flammable, toxic or harmful to people, if erosion, crevice corrosion or cyclic loading is severe, or if the line runs below −101 °C.',
            'Avoid it where many large temperature cycles are expected, most of all on lines without insulation.',
            'Under severe cyclic conditions use a weld neck, unless the joint is safeguarded.',
          ]}
        />
        <Callout title="Changing the type is a change of design">
          <p>If your specification names a weld neck, a cheaper slip-on is not an equal offer. Get your engineer’s approval in writing before you accept it.</p>
        </Callout>
      </>
    ),
  },
  {
    id: 'weight',
    title: 'WNRF and SORF weight chart, Class 150 and 300',
    body: (
      <>
        <SizeTable
          label="Weight of weld neck and slip-on flanges in kg, Class 150 and Class 300"
          head={['Size', 'WNRF Class 150', 'SORF Class 150', 'WNRF Class 300', 'SORF Class 300']}
          rows={WEIGHTS}
          note="Weight in kg for one flange, worked out from ASME B16.5 dimensions for carbon steel. Weld necks are bored to Sch 40. Use it to plan freight and lifting. The packing list has the real weights."
        />
        <P>
          On 100 flanges of NPS 8 Class 150, slip-ons weigh about 600 kg less than weld necks. On 100 flanges of NPS 2 the difference is only about 60 kg. So on a bulk order, look at the large sizes first.
        </P>
        <P>Other types, classes and steels are in the <A to="/tech-info/weight-chart/">flange weight chart</A>.</P>
      </>
    ),
  },
  {
    id: 'welding',
    title: 'SORF welding details to ASME B31.3',
    body: (
      <>
        <P>A weld neck takes one butt weld, which joins the hub and the pipe through the full wall. A slip-on takes two fillet welds: one on the outside at the hub, and one on the inside next to the face.</P>
        <Steps
          items={[
            'Cut the pipe end square and clean it.',
            'Slide the flange on. Keep the pipe end back from the flange face, so that the inner weld stays below the face. The code gives no figure for this gap.',
            'Turn the flange until the bolt holes sit on either side of the centre line, and set the face square to the pipe.',
            'Weld the hub side and the face side to your approved welding procedure.',
            'Test both welds with dye penetrant or magnetic particles, as your procedure asks.',
          ]}
        />
        <H3>Class 150 SORF: flange to pipe weld size</H3>
        <SizeTable
          label="Smallest fillet welds of a Class 150 slip-on flange on Schedule 40 pipe to ASME B31.3"
          head={['Size', 'Pipe wall, mm', 'Hub side, mm', 'Face side, mm']}
          rows={FILLETS}
          note="Smallest leg length of each weld on Sch 40 pipe. Hub side: 1.4 times the pipe wall, or the hub thickness if that is less. Face side: the pipe wall or 6 mm, whichever is less. Your welding procedure comes first."
        />
        <P>
          Do not expect a slip-on to save weld metal. At NPS 8 the two fillets above take a little more than one butt weld with a normal 37.5° bevel and a 3 mm gap. The slip-on saves time in another way: it needs no bevel, and it forgives a pipe that was cut a few millimetres short.
        </P>
      </>
    ),
  },
  {
    id: 'cost',
    title: 'Cost: slip-on vs weld neck vs threaded',
    body: (
      <>
        <P>The price of the flange is only one part of the joint. This table shows where the rest of the money goes.</P>
        <Tbl
          label="What drives the cost of a weld neck, slip-on and threaded flange joint"
          head={['', 'Weld neck', 'Slip-on', 'Threaded']}
          rows={[
            ['Steel in the flange, Class 150', 'Most', 'About a fifth to a third less', 'About the same as a slip-on'],
            ['Pipe end', 'Bevelled, cut to the exact length', 'Cut square', 'Threaded with a die'],
            ['Welding', 'One butt weld', 'Two fillet welds', 'None, so no hot work permit'],
            ['Testing', 'Radiograph or ultrasonic test, if asked', 'Surface test', 'No weld to test'],
            ['Items in the store', 'One for every pipe schedule', 'One for all schedules', 'One for NPT and one for BSPT'],
            ['Limits', 'None by class', 'Heat cycles and vibration', 'Heat cycles, vibration and leaks at the thread'],
          ]}
        />
        <P>
          In small sizes the type hardly changes the total. For hundreds of low-pressure joints in NPS 6 and larger, ask for a slip-on price as well. If every weld must be radiographed, the weld neck wins, because a fillet weld cannot give you that picture.
        </P>
        <P>For small lines, see <A to="/blogs/socket-weld-vs-threaded-flange/">socket weld or threaded flange</A>.</P>
      </>
    ),
  },
  {
    id: 'sizes',
    title: 'SORF and WNRF standard sizes',
    body: (
      <>
        <Tbl
          label="Sizes of weld neck and slip-on flanges in ASME B16.5 by class"
          head={['Class', 'Weld neck (WNRF)', 'Slip-on (SORF)']}
          rows={[
            ['150, 300, 400, 600 and 900', 'NPS 1/2 to 24', 'NPS 1/2 to 24'],
            ['1500', 'NPS 1/2 to 24', 'NPS 1/2 to 2-1/2'],
            ['2500', 'NPS 1/2 to 12', 'Not made'],
          ]}
          note="NPS 24 is DN 600. Above it, ASME B16.47 covers weld necks and blinds up to NPS 60, but no slip-ons."
        />
        <P>
          For the outside diameter, bolt circle and holes of any size, use the <A to="/tech-info/flange-dimension-finder/">flange dimension finder</A>. The pressure each class allows at your temperature is in the <A to="/tech-info/flange-pressure-temperature-rating/">pressure and temperature chart</A>.
        </P>
      </>
    ),
  },
  {
    id: 'order',
    title: 'How to order WNRF and SORF flanges',
    body: (
      <>
        <Ticks
          items={[
            <><strong>Weld neck:</strong> give the pipe schedule. The bore is machined to it.</>,
            <><strong>Slip-on:</strong> no schedule needed.</>,
            <><strong>Both:</strong> NPS, class, face, steel, standard, quantity and certificate.</>,
            <><strong>Not sure?</strong> Ask for both on the same line. The quote then shows the two side by side.</>,
          ]}
        />
        <OrderText product={QUOTE.product} text={ORDER} />
      </>
    ),
  },
];

const faqs = [
  { q: 'What is the difference between SORF and WNRF flanges?', a: 'SORF is a slip-on flange with a raised face. It slides over the pipe and takes two fillet welds. WNRF is a weld neck flange with a raised face. Its hub is butt welded to the end of the pipe. The weld neck is stronger under bending and heat cycles, and its weld can be radiographed. The slip-on is lighter and easier to fit.' },
  { q: 'Can a SORF flange be bolted to a WNRF flange?', a: 'Yes, if the size, class, standard and face are the same. The bolt circle and the holes do not depend on the flange type.' },
  { q: 'Is SORF the same as a slip-on flange?', a: 'SORF is the slip-on flange with a raised face. A slip-on with a flat face is called SOFF, and is used against flat cast iron flanges.' },
  { q: 'Is a slip-on flange weaker than a weld neck flange?', a: 'The pressure rating is the same in the same class and steel. Under bending, vibration and heat cycles the slip-on is weaker. A common rule of thumb gives it about one-third of the fatigue life of a weld neck.' },
  { q: 'Does a slip-on flange have to be welded on both sides?', a: 'ASME B31.3 asks for both welds if the fluid is flammable, toxic or harmful, if erosion, crevice corrosion or cyclic loading is severe, and below −101 °C. Many plant specifications ask for both welds on every slip-on.' },
  { q: 'Can a SORF weld be radiographed?', a: 'A fillet weld does not give a useful radiograph, so it gets a surface test instead: dye penetrant or magnetic particle. If your job needs radiographs of every weld, order weld necks.' },
  { q: 'Can I use a slip-on flange in Class 600 or 900?', a: 'ASME B16.5 lists slip-ons up to NPS 24 in both classes. Many plant specifications still ask for weld necks there, so check yours before you order.' },
  { q: 'Which costs less: slip-on, weld neck or threaded?', a: 'Slip-on and threaded flanges have less steel in them than weld necks. The threaded joint needs no welding, the slip-on needs two fillet welds, and the weld neck needs one butt weld and often a radiograph. For the total, ask for two flange prices and add your own welding and testing.' },
  { q: 'Can I replace a weld neck flange with a slip-on?', a: `It will bolt up, but it is a change of design, so your engineer has to agree. The pipe must also be longer. At NPS 8 Class 150 the weld neck is ${mm('8', 'Ywn')} mm high, and with a slip-on the pipe itself has to fill most of that length.` },
];

const related = [
  ['/products/flanges/weld-neck-flange/', 'Weld neck flanges', 'Sizes, classes and steels we quote.'],
  ['/products/flanges/slip-on-flange/', 'Slip-on flanges', 'ASME and EN slip-ons, with their uses and limits.'],
  ['/blogs/lap-joint-vs-weld-neck-flange/', 'Lap joint vs weld neck flange', 'For stainless and alloy lines at low pressure.'],
  ['/blogs/socket-weld-vs-threaded-flange/', 'Socket weld vs threaded flange', 'For lines up to NPS 2.'],
  ['/blogs/forged-flange-vs-plate-flange/', 'Forged or plate flange', 'How to tell a slip-on from a flat ring cut from plate.'],
  ['/products/flanges/bulk-flange-orders/', 'Bulk flange orders', 'What to send for a large mixed order.'],
];

const sources = [
  ['https://pipedata.org/compare/weld-neck-vs-slip-on-flange/', 'PipeData, Weld neck vs slip-on flange', 'Same bolting in the same size and class.'],
  ['https://www.energy.gov/sites/default/files/2024-08/Report%20-%20EN%2013480,%20ASME%20B31%20Comparison%20-%2021%20A.pdf', 'US Department of Energy, comparison of EN 13480 and ASME B31', 'The ASME B31.3 rules for slip-on flanges and severe cyclic conditions.'],
  ['https://www.eng-tips.com/threads/weld-size-requirement-on-a-slip-on-flange.356253/', 'Eng-Tips, Weld size on a slip-on flange', 'Fillet weld sizes from ASME B31.3.'],
  ['https://www.eng-tips.com/threads/slip-on-flange-to-pipe-engagement-code-requirement.502936/', 'Eng-Tips, Slip-on flange to pipe engagement', 'The code gives no figure for the gap at the pipe end.'],
  ['https://www.theprocesspiping.com/introduction-to-flanges/', 'The Process Piping, Introduction to flanges', 'The rule of thumb for strength and fatigue life.'],
  ['https://whatispiping.com/types-of-flanges-pipe-flange-types/', 'What Is Piping, Types of flanges', 'The same rule of thumb, and where each type is used.'],
];

const WeldNeckVsSlipOn = () => (
  <BuyerGuide
    crumbs={[['/blogs/', 'Blogs']]}
    crumb="Weld neck vs slip on"
    h1="Weld Neck vs Slip On Flange: WNRF or SORF?"
    answer="Choose a weld neck flange (WNRF) for high pressure, heat that comes and goes, vibration, or any joint that must be radiographed. Choose a slip-on flange (SORF) for steady low and medium pressure lines, where its lower weight and easier fit-up save money. The two bolt together if the size, class and face are the same."
    quote={QUOTE}
    sections={sections}
    faqs={faqs}
    related={related}
    sources={sources}
    checked={['2026-12-29', '29 December 2026']}
    closing={{ title: 'Need WNRF, SORF or both?', text: 'Send your list with the size, class, steel and quantity, and the schedule for the weld necks. If both types are allowed, say so, and the quote will show both.' }}
  />
);

export default WeldNeckVsSlipOn;
