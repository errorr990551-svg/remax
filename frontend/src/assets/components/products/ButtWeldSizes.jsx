import React from 'react';
import { A, H3, P, QuoteButton, Tbl, Ticks } from '../common/BuyerGuide.jsx';
import { BW, BW_NPS, REDUCERS, REDUCING_TEES, bendKg, dn, inches, kgShort, od, returnLong, returnShort, wall } from '../../data/buttWeldSizes.js';

const B = '/products/buttweld-fittings/';
const cell = (v) => v ?? '-';
const big = (from) => BW_NPS.filter((n) => inches(n) >= from);
const DRAWING = 'Dimensions in mm, from published ASME B16.9 tables. Weights are worked out for carbon steel, for lifting and freight only.';

const Section = ({ id, title, children }) => (
  <section id={id} className="bg-white rounded-xl border border-slate-200 p-5 sm:p-8 md:p-10 scroll-mt-28">
    <h2 className="text-2xl font-bold text-[#0F172A] mb-5">{title}</h2>
    <div className="space-y-5 text-slate-700 leading-relaxed">{children}</div>
  </section>
);

// Every type in one table, for the category page and the guide.
export const ButtWeldChart = () => (
  <Tbl
    label="ASME B16.9 butt weld fitting dimensions in mm, NPS 1/2 to 24"
    head={['Size', 'Pipe outside diameter', '90° long radius', '90° short radius', '45° long radius', '180° return, long radius', 'Equal tee', 'Reducer (large end)', 'Cap']}
    rows={BW_NPS.map((n) => {
      const [lr, sr, b, c, h, e] = BW[n];
      return [`NPS\u00a0${n} (DN\u00a0${dn(n)})`, od(n), lr, cell(sr), b, returnLong(n), c, cell(h), e];
    })}
    note="Dimensions in mm, from published ASME B16.9 tables. Elbows and tees: centre to end. Return: centre to centre. Reducer: end to end. Cap: full length with a normal wall."
  />
);

// ---- 90° elbow
const Elbow90 = () => (
  <Section id="dimensions" title="90° Elbow Dimensions and Weights (ASME B16.9)">
    <P><strong>An NPS 6 long radius 90° elbow measures 229 mm from centre to end and weighs about {kgShort(bendKg('6', '40', 229, 90))} kg in Schedule 40.</strong> The short radius elbow is 152 mm and a third lighter. Check which one the drawing shows, because it moves the next pipe by 77 mm.</P>
    <Tbl
      label="90 degree elbow dimensions in mm and weights in kg"
      head={['Size', 'Long radius, centre to end', 'Short radius, centre to end', 'Long radius Sch 40, kg', 'Long radius Sch 80, kg']}
      rows={BW_NPS.map((n) => [`NPS ${n}`, BW[n][0], cell(BW[n][1]), kgShort(bendKg(n, '40', BW[n][0], 90)), kgShort(bendKg(n, '80', BW[n][0], 90))])}
      note={DRAWING}
    />
  </Section>
);

// ---- 45° elbow
const offsetOf = (n) => 2 * BW[n][2] * Math.SQRT1_2;
const Elbow45 = () => (
  <Section id="dimensions" title="45° Elbow Dimensions and Offsets (ASME B16.9)">
    <P><strong>An NPS 6 45° long radius elbow measures 95 mm from centre to end. Two of them welded together move the line {Math.round(offsetOf('6'))} mm to one side.</strong> That is the smallest offset you can make without cutting an elbow.</P>
    <Tbl
      label="45 degree elbow dimensions and smallest offset with two elbows, in mm"
      head={['Size', '45° elbow, centre to end', 'Smallest offset with two elbows', 'Length the offset takes up', '45° elbow Sch 40, kg']}
      rows={BW_NPS.map((n) => {
        const b = BW[n][2];
        return [`NPS ${n}`, b, Math.round(offsetOf(n)), Math.round(2 * b + offsetOf(n)), kgShort(bendKg(n, '40', BW[n][0], 45))];
      })}
      note={`${DRAWING} Offsets leave out the weld gap.`}
    />
    <H3>How to work out a larger offset</H3>
    <P>Weld a piece of pipe between the two elbows. Its length is the offset × 1.414, less twice the centre-to-end size of the elbow.</P>
    <P>For example, to move an NPS 6 line by 500 mm: 500 × 1.414 = 707 mm, less 2 × 95 mm, gives a pipe piece of 517 mm. Take off the weld gaps as well. The whole offset is then {Math.round(500 + 2 * 95)} mm long.</P>
    <H3>45° or 90°?</H3>
    <Ticks items={[
      'Choose 45° elbows to step around a beam, a column or another line and carry on in the same direction.',
      'Choose them for ash, slurry and pneumatic lines, where a softer turn wears more slowly.',
      <>Choose a <A to={`${B}90-elbow/`}>90° elbow</A> when the line really has to turn a corner. Two 45° elbows in place of one 90° mean one more weld to make and inspect.</>,
    ]} />
    <QuoteButton product="45 Degree Butt Weld Elbow" message="45° long radius elbows to ASME B16.9: NPS __, schedule __, grade __, seamless / welded, qty __" label="Get a quote for 45° elbows" />
  </Section>
);

// ---- 180° return
const Elbow180 = () => (
  <Section id="dimensions" title="180° Return Elbow Dimensions (ASME B16.9)">
    <P><strong>An NPS 4 long radius return has 305 mm between the two pipe centres. The short radius return has 203 mm.</strong> For a coil or tube bank, this distance has to match the tube pitch, so give us the pitch with the pipe size.</P>
    <Tbl
      label="180 degree return elbow centre to centre dimensions in mm and weight in kg"
      head={['Size', 'Long radius, centre to centre', 'Short radius, centre to centre', 'Long radius Sch 40, kg', 'Long radius Sch 80, kg']}
      rows={BW_NPS.map((n) => [`NPS ${n}`, returnLong(n), cell(returnShort(n)), kgShort(bendKg(n, '40', BW[n][0], 180)), kgShort(bendKg(n, '80', BW[n][0], 180))])}
      note={DRAWING}
    />
  </Section>
);

// ---- all elbows
const Elbows = () => (
  <Section id="dimensions" title="Butt Weld Elbow Dimensions (ASME B16.9)">
    <P><strong>A long radius elbow turns on 1.5 times the pipe size, and a short radius elbow on 1.0 times.</strong> So an NPS 8 90° elbow measures 305 mm from centre to end in long radius and 203 mm in short radius. Order long radius unless the drawing says SR.</P>
    <Tbl
      label="Butt weld elbow dimensions in mm: 90, 45 and 180 degree"
      head={['Size', '90° long radius', '90° short radius', '45° long radius', '180° long radius', '180° short radius']}
      rows={BW_NPS.map((n) => { const [lr, sr, b] = BW[n]; return [`NPS ${n}`, lr, cell(sr), b, returnLong(n), cell(returnShort(n))]; })}
      note="Dimensions in mm, from published ASME B16.9 tables: centre to end for 90° and 45°, centre to centre for 180°."
    />
    <P>Weights and more detail are on the pages for <A to={`${B}90-elbow/`}>90° elbows</A>, <A to={`${B}45-elbow/`}>45° elbows</A> and <A to={`${B}180-elbow/`}>180° returns</A>. For a radius of 3D or more, order a <A to={`${B}butt-weld-bends-fittings/`}>pipe bend</A>.</P>
  </Section>
);

// ---- bends
const mm = (n, d) => Math.round(inches(n) * 25.4 * d);
const thin = (n, d) => (1 - mm(n, d) / (mm(n, d) + od(n) / 2)) * 100;
const Bends = () => (
  <Section id="dimensions" title="3D and 5D Pipe Bend Dimensions">
    <P><strong>A 90° bend in NPS 6 needs {mm('6', 3)} mm from the corner to the start of the bend at 3D and {mm('6', 5)} mm at 5D, against 229 mm for a long radius elbow.</strong> The straight ends (tangents) come on top. Check that the rack or trench has room before you choose the radius.</P>
    <Tbl
      label="90 degree pipe bend radius for 1.5D, 3D and 5D, in mm"
      head={['Size', 'Long radius elbow (1.5D)', '3D bend', '5D bend', 'Pipe used in a 5D 90° bend, m']}
      rows={big(2).filter((n) => n !== '3-1/2').map((n) => [`NPS ${n}`, BW[n][0], mm(n, 3), mm(n, 5), (mm(n, 5) * Math.PI / 2 / 1000).toFixed(2)])}
      note="Dimensions in mm from the corner to the start of the bend, with D taken as the nominal size. The last column is the arc only, without tangents."
    />
    <H3>Write the radius in mm</H3>
    <P>Some specifications take D as the nominal size and others as the real outside diameter. For NPS 6, 5D is {mm('6', 5)} mm one way and {Math.round(5 * od('6'))} mm the other. The mistake shows up only when the bend reaches the site.</P>
    <H3>How much wall is lost in bending</H3>
    <P>The outside of the bend stretches and gets thinner. As a first estimate from the geometry, a 3D bend loses about {Math.round(thin('24', 3))} to {Math.round(thin('2', 3))}% of the wall there and a 5D bend about {Math.round(thin('24', 5))} to {Math.round(thin('2', 5))}%. So the straight pipe has to start thicker than the wall you need.</P>
    <Ticks items={[
      'Give the minimum wall after bending. We then choose the pipe to bend.',
      'Give the tangent length at each end. Your welder needs a straight end to line up and clamp.',
      'For a line that will be pigged, ask the pig supplier for the smallest radius and the largest ovality it can pass.',
      'Say if heat treatment after bending, hardness checks or a test bend are in your specification.',
    ]} />
    <QuoteButton product="Pipe Bends (3D / 5D)" message="Pipe bends: NPS __, wall __ mm (minimum after bending __ mm), grade __, radius __ mm, angle __°, tangents __ mm, qty __" label="Get a quote for pipe bends" />
  </Section>
);

// ---- tees
const EqualTee = () => (
  <Section id="dimensions" title="Equal Tee Dimensions (ASME B16.9)">
    <P><strong>An NPS 6 equal tee measures 143 mm from the centre to each of its three ends, so it takes up 286 mm of the run.</strong> The size is the same for every schedule.</P>
    <Tbl
      label="Equal tee dimensions in mm, ASME B16.9"
      head={['Size', 'Pipe outside diameter', 'Centre to end, run and branch']}
      rows={BW_NPS.map((n) => [`NPS ${n}`, od(n), BW[n][3]])}
      note="Dimensions in mm, from published ASME B16.9 tables."
    />
    <H3>Equal tee or reducing tee?</H3>
    <P>Use an equal tee when the branch has to carry as much as the run. If the branch is smaller, a <A to={`${B}reducing-tee/`}>reducing tee</A> does the job of an equal tee and a reducer in one piece, with one weld less.</P>
  </Section>
);

const smallest = (run) => REDUCING_TEES[run][REDUCING_TEES[run].length - 1][0];
const ReducingTee = () => (
  <Section id="dimensions" title="Reducing Tee Dimensions and Standard Sizes (ASME B16.9)">
    <P><strong>A 6 × 4 reducing tee measures 143 mm from the centre to each run end and 130 mm from the centre to the branch end.</strong> The run is as long as on an equal tee of the same size. Only the branch gets shorter.</P>
    <Tbl
      label="Reducing tee dimensions in mm by run and branch size, ASME B16.9"
      head={['Run size', 'Centre to run end', 'Branch size = centre to branch end']}
      rows={BW_NPS.filter((n) => REDUCING_TEES[n]).map((run) => [run, REDUCING_TEES[run]]).map(([run, list]) => [
        `NPS ${run}`, BW[run][3],
        <span key={run} className="flex flex-wrap gap-x-4 gap-y-1">{list.map(([b, m]) => <span key={b} className="whitespace-nowrap">NPS {b} = {m}</span>)}</span>,
      ])}
      note="Dimensions in mm, from published ASME B16.9 tables. For run sizes of NPS 14 and larger the branch length is a recommended size, so confirm it on the order."
    />
    <H3>When the branch is too small for a tee</H3>
    <P>The table also shows where reducing tees stop. The smallest standard branch is NPS {smallest('6')} on an NPS 6 run and NPS {smallest('12')} on NPS 12. For anything smaller, a branch outlet welded onto the pipe is the usual answer.</P>
    <Tbl
      label="How to take a smaller branch off a pipe"
      head={['Option', 'Good for', 'Watch for']}
      rows={[
        ['Reducing tee', 'Branches from the table, and lines where every weld is X-rayed', 'Three butt welds and a fixed length in the run'],
        ['Equal tee + reducer', 'Odd sizes, or when equal tees are already on site', 'One more weld and a longer branch'],
        ['Branch outlet (weldolet)', 'Small branches on large pipes, such as 2 on 12', 'The hole is cut on site and the weld is harder to inspect'],
      ]}
    />
    <H3>How to write the size</H3>
    <P>Write run × run × branch, for example 8 × 8 × 4. Many lists shorten it to 8 × 4, which means the same. If the two run ends are different, write all three sizes in full and mark which end is which.</P>
    <QuoteButton product="Reducing Tee" message="Reducing tees to ASME B16.9: size __ × __ × __, run schedule __, branch schedule __, grade __, seamless / welded, qty __" label="Get a quote for reducing tees" />
  </Section>
);

const Tees = () => (
  <Section id="dimensions" title="Butt Weld Tee Dimensions (ASME B16.9)">
    <P><strong>The run length of a tee depends only on the run size.</strong> An NPS 8 tee is 178 mm from centre to end, whether the branch is NPS 8 or NPS 4. The branch of a reducing tee is shorter: 156 mm for 8 × 4.</P>
    <Tbl
      label="Butt weld tee dimensions in mm: equal tee and smallest standard reducing branch"
      head={['Size', 'Equal tee, centre to end', 'Smallest standard branch', 'Centre to end of that branch']}
      rows={BW_NPS.filter((n) => REDUCING_TEES[n]).map((n) => { const [b, m] = REDUCING_TEES[n][REDUCING_TEES[n].length - 1]; return [`NPS ${n}`, BW[n][3], `NPS ${b}`, m]; })}
      note="Dimensions in mm, from published ASME B16.9 tables."
    />
    <P>Every size in between is on the <A to={`${B}reducing-tee/`}>reducing tee</A> page. Sizes from NPS 1/2 are on the <A to={`${B}straight-tee/`}>equal tee</A> page.</P>
  </Section>
);

// ---- reducers
const COMBOS = [['2', '1'], ['2', '1-1/2'], ['3', '2'], ['4', '2'], ['4', '3'], ['6', '3'], ['6', '4'], ['8', '4'], ['8', '6'], ['10', '6'], ['10', '8'], ['12', '8'], ['12', '10'], ['14', '10'], ['14', '12'], ['16', '12'], ['18', '14'], ['20', '16'], ['24', '18'], ['24', '20']];
const shift = ([a, b]) => (od(a) - od(b)) / 2;
const taper = (c) => Math.atan(shift(c) / BW[c[0]][4]) * 180 / Math.PI;

const Reducers = () => (
  <Section id="dimensions" title="Butt Weld Reducer Dimensions and Standard Sizes (ASME B16.9)">
    <P><strong>The length of a reducer depends only on its large end.</strong> Every NPS 6 reducer is 140 mm long, whether the small end is NPS 5 or NPS 2-1/2. Concentric and eccentric reducers have the same length.</P>
    <Tbl
      label="Reducer length in mm and standard small ends by large end size, ASME B16.9"
      head={['Large end', 'End to end', 'Standard small ends (NPS)']}
      rows={Object.entries(REDUCERS).sort((a, b) => inches(a[0]) - inches(b[0])).map(([n, l]) => [`NPS ${n}`, BW[n][4], l.join(', ')])}
      note="Dimensions in mm, from published ASME B16.9 tables."
    />
    <H3>Concentric or eccentric?</H3>
    <Tbl
      label="Concentric and eccentric reducers compared"
      head={['', 'Concentric', 'Eccentric']}
      rows={[
        ['Shape', 'Both ends on one centre line', 'One flat side; the centre lines are offset'],
        ['Where it goes', 'Vertical lines, pump discharge, next to valves and meters', 'Horizontal pump suction (flat on top), pipe racks (flat on the bottom)'],
        ['What goes wrong', 'Holds a pocket of air or liquid on a horizontal line', 'Works only if it is fitted the right way round'],
      ]}
    />
    <P>Sizes with the taper are on the <A to={`${B}concentric-reducer/`}>concentric reducer</A> page. Sizes with the centre line offset are on the <A to={`${B}eccentric-reducer/`}>eccentric reducer</A> page.</P>
    <H3>When one reducer is not enough</H3>
    <P>An 8 × 2 reducer is not a standard size. Use 8 × 4 and 4 × 2 in series: 152 mm + 102 mm = 254 mm, with one more weld. If there is no room for that, ask us for a reducer to your drawing.</P>
    <QuoteButton product="Butt Weld Reducers" message="Reducers to ASME B16.9: concentric / eccentric, size __ × __, schedule __ × __, grade __, qty __" label="Get a quote for reducers" />
  </Section>
);

const Concentric = () => (
  <Section id="dimensions" title="Concentric Reducer Dimensions and Taper (ASME B16.9)">
    <P><strong>A 6 × 4 concentric reducer is 140 mm long and narrows by about {Math.round(taper(['6', '4']))}° on each side.</strong> A bigger step in the same length gives a steeper cone, and a steeper cone costs more pressure.</P>
    <Tbl
      label="Concentric reducer length and average taper by size"
      head={['Size', 'End to end, mm', 'Average taper per side']}
      rows={COMBOS.map((c) => [`NPS ${c[0]} × ${c[1]}`, BW[c[0]][4], `${taper(c).toFixed(0)}°`])}
      note="Lengths from published ASME B16.9 tables. The taper is worked out from the outside diameters over the full length; the cone itself is a little steeper, because both ends run straight for the weld."
    />
    <H3>Where a concentric reducer is the right choice</H3>
    <Ticks items={[
      'Vertical lines, where neither air nor liquid can sit in the cone',
      'Pump discharge, where the line gets larger after the pump nozzle',
      'Both sides of a control valve or flow meter that is smaller than the line. Send both sizes and we quote the pair',
      <>Not on horizontal pump suction: an <A to={`${B}eccentric-reducer/`}>eccentric reducer</A> with its flat side on top keeps air away from the pump</>,
    ]} />
    <QuoteButton product="Concentric Reducer" message="Concentric reducers to ASME B16.9: size __ × __, schedule __ × __, grade __, seamless / welded, qty __" label="Get a quote for concentric reducers" />
  </Section>
);

const Eccentric = () => (
  <Section id="dimensions" title="Eccentric Reducer Dimensions and Centre Line Offset (ASME B16.9)">
    <P><strong>A 6 × 4 eccentric reducer is 140 mm long and moves the centre line by {shift(['6', '4']).toFixed(0)} mm.</strong> The offset is half the difference between the two outside diameters. Piping designers need it for the elevations on the isometric.</P>
    <Tbl
      label="Eccentric reducer length and centre line offset in mm by size"
      head={['Size', 'End to end', 'Centre line offset']}
      rows={COMBOS.map((c) => [`NPS ${c[0]} × ${c[1]}`, BW[c[0]][4], shift(c).toFixed(1)])}
      note="Dimensions in mm. Lengths from published ASME B16.9 tables; the offset is worked out from the pipe outside diameters."
    />
    <H3>Flat on top or flat on the bottom</H3>
    <Tbl
      label="Flat on top and flat on bottom compared"
      head={['', 'Flat on top (FOT)', 'Flat on bottom (FOB)']}
      rows={[
        ['Small pipe', 'Its centre line sits higher by the offset', 'Its centre line sits lower by the offset'],
        ['Used for', 'Horizontal pump suction, so no air pocket forms before the pump', 'Pipe racks and sleepers, so all pipes rest at one level, and lines that must drain'],
        ['If it is turned round', 'Air collects at the top and can reach the pump', 'Liquid stays in the low point'],
      ]}
    />
    <P>The reducer itself is the same piece in both cases, so the order does not have to say FOT or FOB. The isometric does. For a symmetrical cone, see <A to={`${B}concentric-reducer/`}>concentric reducers</A>.</P>
    <QuoteButton product="Eccentric Reducer" message="Eccentric reducers to ASME B16.9: size __ × __, schedule __ × __, grade __, seamless / welded, qty __" label="Get a quote for eccentric reducers" />
  </Section>
);

// ---- caps
const capLength = (n, sch) => { const t = wall(n, sch); const [, , , , , e, limit, e1] = BW[n]; return t ? (t > limit ? e1 : e) : null; };
const Caps = () => (
  <Section id="dimensions" title="Butt Weld Cap Dimensions (ASME B16.9)">
    <P><strong>An NPS 6 butt weld cap is 89 mm long for walls up to 10.92 mm, and 102 mm for anything thicker.</strong> Schedule 80 pipe has a wall of 10.97 mm, just over the limit, so its cap is the longer one. That is the detail most often missed on caps.</P>
    <Tbl
      label="Butt weld cap length in mm by size and wall, ASME B16.9"
      head={['Size', 'Length, normal wall', 'Up to a wall of', 'Length, thicker wall', 'Sch 40 cap', 'Sch 80 cap', 'Sch 160 cap']}
      rows={BW_NPS.map((n) => { const [, , , , , e, limit, e1] = BW[n]; return [`NPS ${n}`, e, limit.toFixed(2), e1, cell(capLength(n, '40')), cell(capLength(n, '80')), cell(capLength(n, '160'))]; })}
      note="Dimensions in mm, from published ASME B16.9 tables. The last three columns apply the wall limit to the ASME B36.10M pipe walls."
    />
    <H3>Cap, blind flange or flat plate</H3>
    <Tbl
      label="Ways to close a pipe end"
      head={['Option', 'Choose it when', 'Watch for']}
      rows={[
        ['Butt weld cap', 'The end stays closed for good', 'You have to cut it off to extend the line'],
        [<A key="b" to="/products/flanges/blind-flange/">Blind flange</A>, 'The end will be opened for cleaning, pigging or a later connection', 'Needs a flange, a gasket and bolts'],
        ['Flat plate welded in', 'Low pressure only, if the code and your specification allow it', 'Pressure bends a flat plate, so it has to be much thicker than the pipe'],
      ]}
    />
    <P>Oval cap, end cap, pipe cap and elliptical cap are names for the same fitting. The head is half of an ellipse, so it carries the pressure much like the pipe wall does.</P>
    <QuoteButton product="Butt Weld Caps" message="Butt weld caps to ASME B16.9: NPS __, schedule __, grade __, qty __" label="Get a quote for caps" />
  </Section>
);

const BY_SLUG = {
  '90-elbow': Elbow90, '45-elbow': Elbow45, '180-elbow': Elbow180, 'butt-weld-elbow-fittings': Elbows,
  'butt-weld-bends-fittings': Bends, 'straight-tee': EqualTee, 'reducing-tee': ReducingTee, 'butt-weld-tee-fittings': Tees,
  'butt-weld-reducers-fittings': Reducers, 'concentric-reducer': Concentric, 'eccentric-reducer': Eccentric, 'oval-caps': Caps,
};

const ButtWeldSizes = ({ slug }) => {
  const Part = BY_SLUG[slug];
  return Part ? <Part /> : null;
};

export default ButtWeldSizes;
