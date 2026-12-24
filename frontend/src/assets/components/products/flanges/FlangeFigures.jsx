import React from 'react';
import { P, Tbl } from '../../common/BuyerGuide.jsx';
import { flangeWeight, kgText } from '../../../data/flangeWeight.js';
import { B16, PT, RF } from '../../../data/flangeTools.js';

// Tables for the flange pages, worked out from the ASME B16.5 data in data/flangeTools.js.
// The notes in data/flangeNotes/ say which sizes, classes and columns a page needs.

const TYPES = { W: 'Weld neck', S: 'Slip-on', T: 'Threaded', K: 'Socket weld', L: 'Lap joint', B: 'Blind' };
const COLS = {
  kg: 'kg each', pcs: 'Pieces in one tonne', od: 'Outside diameter, mm', bc: 'Bolt circle, mm',
  tf: 'Thickness, mm', rf: 'Raised face, mm', bolts: 'Bolts', ring: 'Ring',
};
const NPS_KEY = { '½': '1/2', '¾': '3/4', '1¼': '1-1/4', '1½': '1-1/2', '2½': '2-1/2', '3½': '3-1/2' };
const EIGHTHS = ['', '⅛', '¼', '⅜', '½', '⅝', '¾', '⅞'];
const inch = (x) => `${Math.floor(x) || ''}${EIGHTHS[Math.round((x % 1) * 8)]}"`;
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const DASH = '–'; // not made in this size and class

const cell = (col, { type, cls, nps, sch, density }) => {
  const key = NPS_KEY[nps] || nps;
  const r = B16[cls]?.[key];
  if (!r || !r.ty.includes(type)) return DASH;
  if (col === 'kg' || col === 'pcs') {
    const kg = flangeWeight({ type, cls, nps: key, sch, density });
    if (!kg) return DASH;
    return col === 'kg' ? kgText(kg) : Math.floor(1000 / kg).toLocaleString('en-US');
  }
  if (col === 'od') return r.O[1];
  if (col === 'bc') return (r.W * 25.4).toFixed(1).replace('.0', '');
  if (col === 'tf') return (type === 'L' && r.tfL ? r.tfL : r.tf)[1];
  if (col === 'rf') return RF[key][1];
  if (col === 'bolts') return `${r.n} × ${inch(r.b)}`;
  return r.ring || DASH;
};

// Groups of columns: one group per flange type, or one per class.
const weights = ({ type, types, cls, nps, cols, sch = '40', density = 7.85, what = 'carbon steel' }) => {
  const kinds = types || [type];
  const groups = kinds.flatMap((t) => cls.map((c) => ({ t, c })));
  const name = ({ t, c }) => (kinds.length > 1 ? TYPES[t] : `Class ${c}`);
  const head = ['NPS', ...groups.flatMap((g) => cols.map((c) => (groups.length === 1 ? COLS[c] : cols.length === 1 ? name(g) : `${name(g)}: ${COLS[c].replace('Outside diameter', 'OD').replace('Pieces in one tonne', 'pieces per tonne').replace('Thickness', 'thickness').replace('Bolts', 'bolts').replace('Ring', 'ring')}`)))];
  const rows = nps.map((n) => [n, ...groups.flatMap((g) => cols.map((c) => cell(c, { type: g.t, cls: g.c, nps: n, sch, density })))]);
  const classes = `Class ${list(cls)}`;
  const kind = kinds.length > 1 ? 'Flange' : `${TYPES[kinds[0]]} flange`;
  const only = cols.length === 1 && cols[0];
  const title = only === 'kg' ? `${kind} weights, ${classes}` : only === 'pcs' ? `How many ${classes} flanges make a tonne` : `${kind} sizes and weights, ${classes}`;
  const bored = kinds.some((t) => 'WK'.includes(t));
  const note = [
    cols.length === 1 && only === 'kg' ? 'Weight in kg per piece.' : '',
    only === 'pcs' ? 'Whole pieces in 1,000 kg, one size at a time.' : '',
    `Worked out from ASME B16.5 dimensions for ${what} with a raised face${bored ? `, bored to Sch ${sch}` : ''}. Use it to plan freight and lifting. The packing list has the real weights.`,
    cols.includes('ring') && cols.includes('kg') ? 'The ring joint face adds a little weight.' : '',
    cols.includes('tf') ? 'Thickness is without the raised face.' : '',
    rows.some((r) => r.includes(DASH)) ? 'A dash means ASME B16.5 does not list that size.' : '',
  ].filter(Boolean).join(' ');
  return { title, label: title, head, rows, note };
};

const ringNumbers = ({ cls, nps, rf }) => ({
  title: rf ? 'What sits between the flanges, by size and class' : 'Ring numbers by size and class',
  label: 'Ring joint numbers by pipe size and pressure class',
  head: ['NPS', ...(rf ? ['Raised face, mm'] : []), ...cls.map((c) => `Ring, Class ${c}`)],
  rows: nps.map((n) => [n, ...(rf ? [RF[NPS_KEY[n] || n][1]] : []), ...cls.map((c) => B16[c]?.[NPS_KEY[n] || n]?.ring || DASH)]),
  note: `Ring numbers from ASME B16.5.${rf ? ' The raised face diameter is the same in every class.' : ' A dash means ASME B16.5 does not list that size in that class.'}`,
});

const ratings = ({ cls, temps, groups }) => {
  const at = (group, t) => {
    const col = [150, 300, 400, 600, 900, 1500, 2500].indexOf(+cls) + 1;
    const row = PT[group].bar.find((r) => r[0] === t) || (t === 38 && PT[group].bar[0]);
    return row ? row[col] ?? DASH : DASH;
  };
  return {
    title: `What a Class ${cls} flange holds as it gets hot`,
    label: `Class ${cls} working pressure in bar by temperature and grade`,
    head: ['Temperature', ...groups.map(([, name]) => name)],
    rows: temps.map((t) => [`${t} °C`, ...groups.map(([g]) => at(g, t))]),
    note: `Working pressure in bar (gauge) from the ASME B16.5 tables for Class ${cls}. ASME does not recommend A105 and LF2 for long use above 425 °C, because the steel can weaken.`,
  };
};

const alloySaving = ({ cls, nps }) => ({
  title: `Stainless steel in each joint, Class ${cls}`,
  label: `Weight of a stainless weld neck flange and of a carbon steel lap joint ring, Class ${cls}`,
  head: ['NPS', 'Weld neck in stainless, kg', 'Lap joint ring in carbon steel, kg'],
  rows: nps.map((n) => [n, cell('kg', { type: 'W', cls, nps: n, sch: '40', density: 8 }), cell('kg', { type: 'L', cls, nps: n })]),
  note: 'Weight per flange, worked out from ASME B16.5 dimensions. The lap joint also needs a stub end in stainless, which is not in the table.',
});

const custom = ({ title, head, rows }) => ({ title, label: title, head, rows });

/** The figures of one page as a BuyerGuide section, or null when the page has none. */
export const figureSection = (notes) => {
  const make = notes.table ? weights(notes.table) : notes.rings ? ringNumbers(notes.rings) : notes.ratings ? ratings(notes.ratings)
    : notes.alloySaving ? alloySaving(notes.alloySaving) : notes.custom ? custom(notes.custom) : null;
  if (!make) return null;
  const { title, ...t } = make;
  return { id: 'figures', title, body: <><Tbl {...t} />{notes.after && <P>{notes.after}</P>}</> };
};

