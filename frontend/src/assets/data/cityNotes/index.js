// Researched notes for the pages of Indian industrial cities, one object per city. Read only at build
// time (vite.config.js), which puts each city's notes in that city's own small file.
//
// answer:   two or three sentences shown under the heading
// buyers:   { title, intro?, rows: [[where, what runs there, what to write on the enquiry]], note?, after? }
// sections: [{ title, paras?, table?: { head, rows, note? }, list?, steps?, after? }]
// lot:      { title, intro?, lines: [...], text }. Weights are worked out here, never typed by hand.
//           "{total}" and "{pieces}" in the text are filled in.
// road:     { km, via, time, local?, extra?: [[point, text]] }. local: true inside Maharashtra.
// order, faqs: [{ q, a, more?: [path, label] }], near: [slug or [path, name, note?]], sources: [key of flangeNotes/sources.js or [url, name, what]]
// closing:  one or two sentences above the last button
//
// Text may hold links written as [label](/path/), but not in the answer, the FAQs or the closing.
// Plants are named to help buyers with specifications. Never write that they are our customers.
// Facts about the company come from content-plan/FACTS.md. No prices, no contact details (CLAUDE.md).
import S from '../flangeNotes/sources.js';
import { INDIA_STATES } from '../indiaStates.js';
import { flangeWeight, kgText } from '../flangeWeight.js';
import { B47 } from '../flangeTools.js';
import gujarat from './gujarat.js';
import chhattisgarh from './chhattisgarh.js';
import east from './east.js';
import bihar from './bihar.js';
import centralNorth from './centralNorth.js';
import south from './south.js';

const ALL = { ...gujarat, ...chhattisgarh, ...east, ...bihar, ...centralNorth, ...south };

const TYPES = { W: 'weld neck', S: 'slip-on', T: 'threaded', K: 'socket weld', L: 'lap joint', B: 'blind' };
const DENSITY = [[/304|316|317|321|347|904|254|Alloy 20/, 8], [/duplex|2205|2507|F51|F53|F60/i, 7.8], [/C276/, 8.89], [/625/, 8.44], [/Monel/, 8.8]];
const density = (grade) => DENSITY.find(([re]) => re.test(grade))?.[1] || 7.85;
const vol = (d, h) => (Math.PI / 4) * d * d * h;

// Weight in kg of one lot line, and its name.
// { pcs, type, cls, nps, grade, sch?, face? }: ASME B16.5
// { pcs, series: 'A'|'B', cls, nps, wall, grade }: ASME B16.47 weld neck, wall in inches
// { pcs, ring: [od, bore, thickness, holes, hole diameter] in mm, name }: flat plate flange or blind (bore 0)
const line = (l) => {
  if (l.ring) {
    const [od, bore, t, n, h] = l.ring;
    return { name: l.name, kg: (vol(od, t) - vol(bore, t) - n * vol(h, t)) * 7.85e-6 };
  }
  if (l.series) {
    const r = B47[l.series][l.cls][l.nps];
    const cone = (Math.PI / 12) * (r.Y - r.tf) * (r.X * r.X + r.X * r.A + r.A * r.A);
    const v = vol(r.O, r.tf) - r.n * vol(r.h, r.tf) + vol(r.R, 0.06) + cone - vol(r.A - 2 * l.wall, r.Y);
    return { name: `${l.grade} weld neck, NPS ${l.nps}, Class ${l.cls}, B16.47 Series ${l.series}`, kg: v * 0.016387 * density(l.grade) };
  }
  const kg = flangeWeight({ type: l.type, cls: l.cls, nps: l.nps, sch: l.sch || '40', density: density(l.grade), face: l.face === 'RTJ' ? 'RF' : l.face || 'RF' });
  const nps = l.nps.replace('1-1/2', '1½').replace('1/2', '½').replace('3/4', '¾');
  const name = [`${l.grade} ${TYPES[l.type]}`, `NPS ${nps}`, `Class ${l.cls}`, l.face, 'WK'.includes(l.type) ? `Sch ${l.sch || '40'}` : ''].filter(Boolean).join(', ');
  if (!kg) throw new Error(`cityNotes: no weight for ${name}`);
  return { name, kg };
};

const whole = (x) => Math.round(x).toLocaleString('en-US');
const makeLot = ({ title, intro, lines, text }) => {
  const rows = lines.map((l) => ({ ...line(l), pcs: l.pcs }));
  const total = rows.reduce((s, r) => s + r.kg * r.pcs, 0);
  const pieces = rows.reduce((s, r) => s + r.pcs, 0);
  const tonnes = (total / 1000).toFixed(1).replace('.0', '');
  const totalText = total < 950 ? `${whole(total / 10) * 10} kg` : `${tonnes} ${tonnes === '1' ? 'tonne' : 'tonnes'}`;
  return {
    title,
    intro,
    rows: [...rows.map((r) => [r.name, String(r.pcs), kgText(r.kg), whole(r.kg * r.pcs)]), ['All lines', String(pieces), '', whole(total)]],
    text: text.replaceAll('{total}', totalText).replaceAll('{pieces}', String(pieces)),
  };
};

const makeDelivery = ({ km, via, time, local, extra = [] }) => {
  const days = Math.ceil(km / 200);
  return [
    ['By road', `About ${km.toLocaleString('en-US')} km${via ? ` ${via}` : ''}`],
    ['Time on the road', time],
    ['Leaves the works', 'Common sizes in 24 to 48 hours. Custom forgings in 7 to 15 working days. The quote gives the date for your list.'],
    ['E-way bill', `Valid for about ${days} days: one day for each 200 km, or part of it`],
    ['GST on the invoice', `18% on HSN 7307, as ${local ? 'CGST and SGST, because the goods stay in Maharashtra' : 'IGST, because the goods leave Maharashtra'}`],
    ...extra,
  ];
};

const NAMES = Object.fromEntries(INDIA_STATES.flatMap((s) => s.cities.filter((c) => c.path).map((c) => [c.path, c.name])));
const makeRelated = (near) => near.map((n) => {
  if (Array.isArray(n)) return n;
  const name = NAMES[`/${n}/`];
  if (!name) throw new Error(`cityNotes: no city page /${n}/`);
  return [`/${n}/`, `Flanges for ${name}`];
});

const source = (s) => {
  const found = Array.isArray(s) ? s : S[s];
  if (!found) throw new Error(`cityNotes: no source "${s}"`);
  return found;
};

export const cityNotes = Object.fromEntries(Object.entries(ALL).map(([slug, n]) => [slug, {
  answer: n.answer,
  message: `One line per item: type, size, class, facing, schedule, grade, quantity.\n1. \n2. \n3. \nCertificate: EN 10204 3.1\nDelivery: ${NAMES[`/${slug}/`]}, PIN: \nNeeded by: `,
  buyers: { head: ['Where', 'What runs there', 'What to write on the enquiry'], ...n.buyers },
  sections: n.sections,
  lot: makeLot(n.lot),
  delivery: makeDelivery(n.road),
  deliveryNote: n.road.note,
  order: n.order,
  faqs: n.faqs,
  related: makeRelated(n.near),
  sources: [...n.sources, 'b165', 'eway'].map(source),
  closing: n.closing,
}]));
