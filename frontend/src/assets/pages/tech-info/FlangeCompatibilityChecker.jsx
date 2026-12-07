import React, { useState } from 'react';
import { ToolPage, Card, Pick, Notes, QuoteCta, frac } from '../../components/common/FlangeToolShell.jsx';
import { NPS, CLASSES, B16, B47, EN, JIS } from '../../data/flangeTools.js';

const PATH = '/tech-info/flange-compatibility-checker/';
const STDS = [
  ['B16.5', 'ASME B16.5 (NPS 1/2 to 24)'], ['A', 'ASME B16.47 Series A (NPS 26 to 60)'], ['B', 'ASME B16.47 Series B (NPS 26 to 60)'],
  ['EN10', 'EN 1092-1 PN 10'], ['EN16', 'EN 1092-1 PN 16'], ['EN25', 'EN 1092-1 PN 25'], ['EN40', 'EN 1092-1 PN 40'],
  ['JIS10K', 'JIS B2220 10K'], ['JIS20K', 'JIS B2220 20K'],
];
// NPS to DN; from NPS 4 up, DN = 25 x NPS (B16.5 general note)
const DN = { '1/2': 15, '3/4': 20, '1': 25, '1-1/4': 32, '1-1/2': 40, '2': 50, '2-1/2': 65, '3': 80, '3-1/2': 90 };
const dnOf = (x) => DN[x] || 25 * +x;
const mm = (x) => `${Math.round(x * 10) / 10} mm`;

// One side's drilling in millimetres, whatever the standard. v = { std, cls, dn, face } as chosen.
const resolve = (v) => {
  const asme = ['B16.5', 'A', 'B'].includes(v.std);
  const classes = v.std === 'B16.5' ? CLASSES.map(String) : asme ? ['150', '300'] : [];
  const c = classes.includes(v.cls) ? v.cls : classes[0];
  const sizes = v.std === 'B16.5' ? NPS.filter((x) => B16[c][x]).map((x) => [dnOf(x), x, `NPS ${x} (DN ${dnOf(x)})`])
    : asme ? Object.keys(B47[v.std][c]).map((x) => [dnOf(x), x, `NPS ${x} (DN ${dnOf(x)})`])
      : v.std.startsWith('EN') ? Object.keys(EN[v.std.slice(2)]).map((x) => [+x, x, `DN ${x}`])
        : Object.keys(JIS[v.std.slice(3)]).map((x) => [+x, x, `${x}A`]);
  const [dn, key, sizeTxt] = sizes.find(([n]) => n >= v.dn) || sizes[sizes.length - 1];
  let r;
  if (v.std === 'B16.5') {
    const x = B16[c][key];
    r = { W: x.W * 25.4, n: x.n, L: x.h * 25.4, d: x.b * 25.4, bolt: `${frac(x.b)} in`, OD: x.O[1], ring: x.ring, name: `ASME B16.5 Class ${c} ${sizeTxt}` };
  } else if (asme) {
    const x = B47[v.std][c][key];
    r = { W: x.W * 25.4, n: x.n, L: x.h * 25.4, d: x.b * 25.4, bolt: `${frac(x.b)} in`, OD: x.O * 25.4, name: `ASME B16.47 Series ${v.std} Class ${c} ${sizeTxt}` };
  } else if (v.std.startsWith('EN')) {
    const x = EN[v.std.slice(2)][key];
    r = { W: x.K, n: x.n, L: x.L, d: +x.b.slice(1), bolt: x.b, OD: x.D, name: `EN 1092-1 PN ${v.std.slice(2)} ${sizeTxt}` };
  } else {
    const x = JIS[v.std.slice(3)][key];
    r = { W: x.C, n: x.n, L: x.h, d: +x.b.slice(1), bolt: x.b, OD: x.D, name: `JIS B2220 ${v.std.slice(3)} ${sizeTxt}` };
  }
  const faces = [['RF', 'Raised face (RF)'], ['FF', 'Flat face (FF)'], ...(r.ring ? [['RTJ', `Ring joint (RTJ, ${r.ring})`]] : [])];
  const face = faces.some(([f]) => f === v.face) ? v.face : 'RF';
  return { ...r, c, classes, dn, sizes, faces, face, faceTxt: faces.find(([f]) => f === face)[1] };
};

// Bolt holes in line: a bolt of diameter d passes both holes while the bolt circles differ by
// no more than L1 + L2 - 2d. 3 mm of that is kept for the ±1.5 mm bolt circle tolerance.
const check = (a, b) => {
  if (a.n !== b.n) return ['no', `Different number of bolts: ${a.n} against ${b.n}. The holes cannot line up.`];
  const dW = Math.abs(a.W - b.W);
  const d = Math.min(a.d, b.d);
  const allow = a.L + b.L - 2 * d;
  const small = a.d <= b.d ? a.bolt : b.bolt;
  const both = a.d !== b.d && Math.max(a.d, b.d) < Math.min(a.L, b.L) && dW <= a.L + b.L - 2 * Math.max(a.d, b.d) - 3;
  const bolts = a.d === b.d || a.bolt === b.bolt ? '' : both ? ` Either the ${a.bolt} or the ${b.bolt} bolt fits.` : ` Use the smaller ${small} bolt and check it is strong enough for the joint.`;
  if (d >= Math.min(a.L, b.L)) return ['no', `The ${small} bolt is too big for the ${mm(Math.min(a.L, b.L))} holes.`];
  if (dW <= 1.5 && Math.abs(a.L - b.L) <= 1.1) return ['same', `Practically the same drilling: bolt circles ${mm(a.W)} and ${mm(b.W)}, ${a.n} holes each.${bolts}`];
  if (dW <= allow - 3) return ['yes', `The bolt circles differ by ${mm(dW)}; the holes leave room for ${mm(allow)} with a ${small} bolt, so the bolts pass with clearance.${bolts}`];
  if (dW <= allow) return ['marginal', `Only just: the bolt circles differ by ${mm(dW)} and the holes leave room for ${mm(allow)} with a ${small} bolt. Within manufacturing tolerances the bolts may not pass; check the actual flanges.${bolts}`];
  return ['no', `The bolt circles differ by ${mm(dW)}, more than the ${mm(Math.max(allow, 0))} the holes allow with a ${small} bolt.`];
};

const TONE = { same: 'bg-green-50 border-green-300 text-green-900', yes: 'bg-green-50 border-green-300 text-green-900', marginal: 'bg-amber-50 border-amber-300 text-amber-900', no: 'bg-red-50 border-red-300 text-red-900' };
const HEAD = { same: 'Yes: same drilling', yes: 'Yes: the bolts pass', marginal: 'Marginal: check before ordering', no: 'No: these flanges do not mate' };

const Side = ({ title, v, set, r }) => (
  <Card title={title}>
    <div className="grid sm:grid-cols-2 gap-4">
      <Pick label="Standard" value={v.std} onChange={(std) => set({ ...v, std })} options={STDS} />
      {r.classes.length > 0 && <Pick label="Class" value={r.c} onChange={(cls) => set({ ...v, cls })} options={r.classes.map((x) => [x, `Class ${x}`])} />}
      <Pick label="Size" value={String(r.dn)} onChange={(dn) => set({ ...v, dn: +dn })} options={r.sizes.map(([n, , t]) => [String(n), t])} />
      <Pick label="Facing" value={r.face} onChange={(face) => set({ ...v, face })} options={r.faces} />
    </div>
  </Card>
);

const FlangeCompatibilityChecker = () => {
  const [s1, set1] = useState({ std: 'B16.5', cls: '150', dn: 150, face: 'RF' });
  const [s2, set2] = useState({ std: 'EN16', cls: '', dn: 150, face: 'RF' });
  const a = resolve(s1);
  const b = resolve(s2);
  let [kind, why] = check(a, b);
  const faces = [a.face, b.face];
  const rtj = faces.filter((f) => f === 'RTJ').length;
  let faceNote = '';
  if (rtj === 1) { kind = 'no'; faceNote = 'A ring-joint flange needs a ring-joint mate: it cannot seal against a raised or flat face.'; }
  else if (rtj === 2 && a.ring !== b.ring) { kind = 'no'; faceNote = `The ring grooves differ (${a.ring} and ${b.ring}).`; }
  else if (rtj === 2) faceNote = `Both flanges take ring ${a.ring}.`;
  const mixed = faces.includes('RF') && faces.includes('FF');
  const msg = `Joint between ${a.name} ${a.face} and ${b.name} ${b.face}. Checker result: ${HEAD[kind]}. Flange needed (type, material): __. Quantity: __ pcs.`;

  return (
    <ToolPage
      path={PATH}
      crumb="Will It Mate? Checker"
      h1="Will It Mate? Flange Compatibility Checker"
      intro="Check whether two flanges bolt together before you order: ASME B16.5, B16.47 Series A and B, EN 1092-1 and JIS B2220. The checker compares bolt count, bolt circle, hole and bolt sizes and the facing, and tells you why a pair does or does not fit."
    >
      <div className="grid lg:grid-cols-2 gap-x-8">
        <Side title="Flange 1" v={s1} set={set1} r={a} />
        <Side title="Flange 2" v={s2} set={set2} r={b} />
      </div>

      <Card title="Result">
        <div className={`border rounded-xl p-5 ${TONE[kind]}`} role="status">
          <p className="text-xl font-bold">{HEAD[kind]}</p>
          <p className="mt-2">{why} {faceNote}</p>
        </div>
        <div className="overflow-x-auto mt-6">
          <table className="w-full text-sm text-center">
            <thead className="bg-slate-100 text-[#0F172A]">
              <tr>
                <th scope="col" className="px-3 py-2 border border-slate-300">Dimension</th>
                <th scope="col" className="px-3 py-2 border border-slate-300">{a.name}</th>
                <th scope="col" className="px-3 py-2 border border-slate-300">{b.name}</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Outside diameter', mm(a.OD), mm(b.OD)],
                ['Bolt circle', mm(a.W), mm(b.W)],
                ['Bolt holes', `${a.n} × ${mm(a.L)}`, `${b.n} × ${mm(b.L)}`],
                ['Bolts', `${a.n} × ${a.bolt}`, `${b.n} × ${b.bolt}`],
                ['Facing', a.faceTxt, b.faceTxt],
              ].map(([k, x, y]) => (
                <tr key={k} className="odd:bg-white even:bg-slate-50">
                  <th scope="row" className="px-3 py-2 border border-slate-200 text-left">{k}</th>
                  <td className="px-3 py-2 border border-slate-200">{x}</td>
                  <td className="px-3 py-2 border border-slate-200">{y}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Notes items={[
          mixed && 'Raised face against flat face: if the flat-face flange is cast iron (a Class 125 valve or pump, for example), B16.5 says the steel flange should be flat faced too, with a full-face gasket, or a ring gasket out to the bolt holes with low-strength bolting.',
          a.face !== 'RTJ' && b.face !== 'RTJ' && a.name.split(' ')[0] !== b.name.split(' ')[0] && 'Gaskets: a gasket made to one standard may not centre on the other flange; check its outside diameter against both bolt circles.',
          'Each flange keeps its own pressure-temperature rating: the joint is good only for the lower of the two, and for the limits of the bolts and gasket.',
          'Flange thickness and facing height differ between standards and classes, so size the stud length for the actual pair.',
          'Bolt circles and holes are compared in millimetres; ASME values are converted from the inch tables.',
        ]} />
        <QuoteCta product="Flanges for a mixed-standard joint" message={msg} label="Quote a matching flange" />
      </Card>
    </ToolPage>
  );
};

export default FlangeCompatibilityChecker;
