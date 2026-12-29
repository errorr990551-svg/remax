// Approximate flange weight worked out from the ASME B16.5 dimensions in flangeTools.js.
// Freight planning only: real weights differ with bore, facing and forging allowance.
import { B16, RF } from './flangeTools.js';

// Pipe wall in inches for schedule 40, 80 and 160 (ASME B36.10M), used for the weld neck and socket weld bore.
export const WALL = {
  '1/2': [0.109, 0.147, 0.188], '3/4': [0.113, 0.154, 0.219], '1': [0.133, 0.179, 0.25], '1-1/4': [0.14, 0.191, 0.25],
  '1-1/2': [0.145, 0.2, 0.281], '2': [0.154, 0.218, 0.344], '2-1/2': [0.203, 0.276, 0.375], '3': [0.216, 0.3, 0.438],
  '3-1/2': [0.226, 0.318, null], '4': [0.237, 0.337, 0.531], '5': [0.258, 0.375, 0.625], '6': [0.28, 0.432, 0.719],
  '8': [0.322, 0.5, 0.906], '10': [0.365, 0.594, 1.125], '12': [0.406, 0.688, 1.312], '14': [0.438, 0.75, 1.406],
  '16': [0.5, 0.844, 1.594], '18': [0.562, 0.938, 1.781], '20': [0.594, 1.031, 1.969], '24': [0.688, 1.219, 2.344],
};
export const SCHEDULES = ['40', '80', '160'];

const KG_PER_IN3 = 0.016387; // 1 cubic inch in litres; times density in kg/litre gives kg
const disc = (d, h) => (Math.PI / 4) * d * d * h;
const cone = (a, b, h) => (Math.PI / 12) * h * (a * a + a * b + b * b);

// type: W weld neck, S slip-on, T threaded, K socket weld, L lap joint, B blind. density in kg/litre.
// pipeWall: wall in inches for a schedule that is not in WALL, such as 10S; otherwise sch decides the bore.
export const flangeWeight = ({ type, cls, nps, sch = '40', face = 'RF', density = 7.85, pipeWall }) => {
  const r = B16[cls]?.[nps];
  if (!r || !r.ty.includes(type)) return null;
  const tf = type === 'L' && r.tfL ? r.tfL[0] : r.tf[0];
  const od = r.A[0]; // pipe outside diameter
  const wall = pipeWall ?? WALL[nps]?.[SCHEDULES.indexOf(sch)] ?? WALL[nps]?.[1] ?? 0;
  let v = disc(r.O[0], tf) - r.n * disc(r.h, tf);
  if (face === 'RF' && type !== 'L') v += disc(RF[nps][0], +cls >= 400 ? 0.25 : 0.06);
  if (type === 'W') {
    v += cone(r.X[0], od, r.Ywn[0] - tf) - disc(od - 2 * wall, r.Ywn[0]);
  } else if (type !== 'B') {
    const y = (type === 'L' ? r.Ylj : r.Yso)[0];
    v += disc(r.X[0], y - tf);
    if (type === 'K') v -= disc(od - 2 * wall, y - r.D[0]) + disc(od, r.D[0]);
    else v -= disc(od * 1.01, y);
  }
  return v * KG_PER_IN3 * density;
};

// Weight as shown to buyers: one decimal under 10 kg, whole kilograms above.
export const kgText = (kg) => (kg < 10 ? kg.toFixed(1) : Math.round(kg).toLocaleString('en-US'));
