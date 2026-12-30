// The answers of the MCP tool "flange_dimensions" (public/mcp.php), worked out at build time from the same data as the
// size charts on the site. One entry per standard, class and size: rows that fit every flange type, rows for each type.
import { B16, B47, RF } from '../src/assets/data/flangeTools.js';
import { PN, INCH, JIS_K, BS10, BS10_HOLE, RAISED_FACE, EN_PARTS, inchMm } from '../src/assets/data/standardSizes.js';
import { flangeWeight, kgText } from '../src/assets/data/flangeWeight.js';

const TYPE = { W: 'weld neck', S: 'slip-on', T: 'threaded', K: 'socket weld', L: 'lap joint', B: 'blind' };

// 1.625 -> 1-5/8. Bolts and holes come in steps of 1/16 inch.
const frac = (x) => {
  const w = Math.floor(x + 1e-9);
  let n = Math.round((x - w) * 16), d = 16;
  if (!n) return `${w}`;
  while (n % 2 === 0) { n /= 2; d /= 2; }
  return w ? `${w}-${n}/${d}` : `${n}/${d}`;
};
const mm = (inch) => Math.round(inch * 254) / 10;
// [inch, mm] from the metric table, or inches alone
const dim = (v) => { const [i, m] = Array.isArray(v) ? v : [v, mm(v)]; return `${m} mm (${i.toFixed(2)} in)`; };
const holes = (n, h) => `${n} holes of ${mm(Math.round(h * 16) / 16)} mm (${frac(h)} in)`;
const rows = (list) => list.filter(([, value]) => value);

const b165 = () => Object.fromEntries(Object.entries(B16).map(([cls, sizes]) => [cls, Object.fromEntries(Object.entries(sizes).map(([nps, r]) => {
  const type = (t) => {
    const bored = t === 'W' || t === 'K';
    const kg = flangeWeight({ type: t, cls, nps, sch: '40' });
    const hub = { W: r.Ywn, S: r.Yso, T: r.Yso, K: r.Yso, L: r.Ylj }[t];
    return rows([
      t === 'L' ? ['Minimum thickness', dim(r.tfL || r.tf)] : ['Minimum thickness, without raised face', dim(r.tf)],
      ['Hub diameter at base', hub && dim(r.X)],
      ['Hub diameter at weld', t === 'W' && dim(r.A)],
      ['Length through hub', hub && dim(hub)],
      ['Socket depth', t === 'K' && dim(r.D)],
      ['Minimum thread length', t === 'T' && dim(r.T)],
      [`Approximate weight in steel${bored ? ', Schedule 40 bore' : ''}`, kg && `${kgText(kg)} kg`],
      ['To order', bored && 'also give the pipe schedule'],
    ]);
  };
  return [nps, {
    rows: rows([
      ['Outside diameter', dim(r.O)],
      ['Bolt circle', dim(r.W)],
      ['Bolt holes', holes(r.n, r.h)],
      ['Bolts', `${r.n} x ${frac(r.b)} in`],
      ['Raised face', `${dim(RF[nps])} diameter, ${+cls >= 400 ? '7 mm (0.25 in)' : '2 mm (0.06 in)'} high`],
      ['RTJ ring', r.ring],
    ]),
    types: Object.fromEntries(r.ty.split('').map((t) => [TYPE[t], type(t)])),
    note: r.as && `ASME B16.5 uses the Class ${r.as} dimensions for Class ${cls} in this size.`,
  }];
}))]));

const b1647 = (series) => Object.fromEntries(Object.entries(B47[series]).map(([cls, sizes]) => [cls, Object.fromEntries(Object.entries(sizes).map(([nps, r]) => [nps, {
  rows: rows([
    ['Outside diameter', dim(r.O)],
    ['Bolt circle', dim(r.W)],
    ['Bolt holes', holes(r.n, r.h)],
    ['Bolts', `${r.n} x ${frac(r.b)} in`],
    ['Raised face', `${dim(r.R)} diameter, 2 mm (0.06 in) high`],
  ]),
  types: {
    'weld neck': rows([
      ['Minimum thickness', dim(r.tf)],
      ['Hub diameter at base', dim(r.X)],
      ['Hub diameter at weld', dim(r.A)],
      ['Length through hub', dim(r.Y)],
      ['To order', 'also give the pipe wall thickness'],
    ]),
    blind: [['Minimum thickness', 'not in this table. The standard gives blind flanges their own, which can be more than that of the weld neck']],
  },
  note: `Series ${series} does not bolt to Series ${series === 'A' ? 'B' : 'A'} of the same size and class.`,
}]))]));

const EN_TYPE = { 11: 'type 11 weld neck', '01': 'type 01 plate', '05': 'type 05 blind' };
const en = () => Object.fromEntries(Object.entries(PN).map(([pn, sizes]) => [pn, Object.fromEntries(sizes.map(([dn, od, circle, n, hole, bolt]) => {
  const face = RAISED_FACE.find(([size]) => size === dn);
  const at = ['10', '16', '25', '40'].indexOf(pn);
  const parts = EN_PARTS[pn];
  return [dn, {
    rows: rows([
      ['Outside diameter', `${od} mm`],
      ['Bolt circle', `${circle} mm`],
      ['Bolt holes', `${n} holes of ${hole} mm`],
      ['Bolts', `${n} x ${bolt}`],
      ['Raised face diameter', face && `${pn === '6' ? face[1] : face[2][at] ?? face[2][0]} mm`],
      ['Same pipe as', `NPS ${INCH[dn]}`],
    ]),
    types: parts ? Object.fromEntries(Object.entries(EN_TYPE).filter(([t]) => parts[t]?.[dn]).map(([t, label]) => [label, [
      ['Thickness', `${parts[t][dn][0]} mm`], ['Approximate weight in steel', `${parts[t][dn][1]} kg`],
    ]])) : {},
    note: dn === '65' && (pn === '10' || pn === '16') && 'Old DIN 2633 and BS 4504:1969 flanges in DN 65 have 4 holes, EN 1092-1 has 8.',
  }];
}))]));

const jis = () => Object.fromEntries(Object.entries(JIS_K).map(([k, sizes]) => [k, Object.fromEntries(sizes.map(([a, od, circle, n, hole, bolt, t]) => [a, {
  rows: [
    ['Outside diameter', `${od} mm`], ['Bolt circle', `${circle} mm`], ['Bolt holes', `${n} holes of ${hole} mm`],
    ['Bolts', `${n} x ${bolt}`], ['Thickness', `${t} mm`], ['Same pipe as', `DN ${a}, NPS ${INCH[a]}`],
  ],
}]))]));

const bs10 = () => Object.fromEntries(Object.entries(BS10).map(([table, sizes]) => [table, Object.fromEntries(sizes.map(([size, od, circle, n, bolt, t]) => {
  const both = (s) => `${inchMm(s, 1)} mm (${s} in)`;
  return [size, { rows: [
    ['Outside diameter', both(od)], ['Bolt circle', both(circle)], ['Bolt holes', `${n} holes of ${both(BS10_HOLE[bolt])}`],
    ['Bolts', `${n} x ${bolt} in`], ['Thickness', both(t)],
  ] }];
}))]));

/** DN number -> NPS, for the sizes of every table here */
export const DN_NPS = { ...INCH, 90: '3-1/2', 175: '7', 225: '9', ...Object.fromEntries(Object.keys(B47.A['150']).map((nps) => [`${+nps * 25}`, nps])) };

/** { standard: { rating word, size word, chart, note, sizes: { rating: { size: { rows, types, note } } } } } */
export const flangeTable = () => ({
  'ASME B16.5': { rating: 'Class', size: 'NPS', chart: '/tech-info/flange-dimension-finder/', sizes: b165() },
  'ASME B16.47 Series A': { rating: 'Class', size: 'NPS', chart: '/tech-info/flange-dimension-finder/', sizes: b1647('A') },
  'ASME B16.47 Series B': { rating: 'Class', size: 'NPS', chart: '/tech-info/flange-dimension-finder/', sizes: b1647('B') },
  'EN 1092-1': { rating: 'PN', size: 'DN', chart: '/standards/en-1092-1/', note: 'DIN 2501 uses the same bolt pattern, except DN 65 in PN 10 and PN 16.', sizes: en() },
  'JIS B2220': { rating: 'JIS', size: 'A', chart: '/standards/jis-b2220/', note: '16K and 20K have the same bolt pattern. Only the thickness is different.', sizes: jis() },
  'BS 10': { rating: 'Table', size: 'inch', chart: '/standards/bs-10-bs-4504/', note: 'BS 10 is an old standard. Measure the flange that the new one bolts to.', sizes: bs10() },
});
