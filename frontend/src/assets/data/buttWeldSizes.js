// Butt weld fitting dimensions to ASME B16.9, in mm. Compared with several published copies of the tables;
// scratch checks: long radius = 1.5 x NPS, returns = 2 x A, reducing outlets never longer than the run.
import { PIPE_SIZES, SCHEDULES, kgPerMetre } from './pipeSizes.js';

// NPS: [90 long radius A, 90 short radius A, 45 long radius B, equal tee C, reducer length H (large end), cap E, cap wall limit, cap E1]
export const BW = {
  '1/2': [38, null, 16, 25, null, 25, 4.57, 25],
  '3/4': [38, null, 19, 29, 38, 25, 3.81, 25],
  '1': [38, 25, 22, 38, 51, 38, 4.57, 38],
  '1-1/4': [48, 32, 25, 48, 51, 38, 4.83, 38],
  '1-1/2': [57, 38, 29, 57, 64, 38, 5.08, 38],
  '2': [76, 51, 35, 64, 76, 38, 5.59, 44],
  '2-1/2': [95, 64, 44, 76, 89, 38, 7.11, 51],
  '3': [114, 76, 51, 86, 89, 51, 7.62, 64],
  '3-1/2': [133, 89, 57, 95, 102, 64, 8.13, 76],
  '4': [152, 102, 64, 105, 102, 64, 8.64, 76],
  '5': [190, 127, 79, 124, 127, 76, 9.65, 89],
  '6': [229, 152, 95, 143, 140, 89, 10.92, 102],
  '8': [305, 203, 127, 178, 152, 102, 12.7, 127],
  '10': [381, 254, 159, 216, 178, 127, 12.7, 152],
  '12': [457, 305, 190, 254, 203, 152, 12.7, 178],
  '14': [533, 356, 222, 279, 330, 165, 12.7, 191],
  '16': [610, 406, 254, 305, 356, 178, 12.7, 203],
  '18': [686, 457, 286, 343, 381, 203, 12.7, 229],
  '20': [762, 508, 318, 381, 508, 229, 12.7, 254],
  '24': [914, 610, 381, 432, 508, 267, 12.7, 305],
};
export const BW_NPS = Object.keys(BW).sort((a, b) => inches(a) - inches(b));

// Reducing tees: run size -> [branch size, centre to branch end M]. The run keeps C from the equal tee.
export const REDUCING_TEES = {
  '2': [['1-1/2', 60], ['1-1/4', 57], ['1', 51], ['3/4', 44]],
  '2-1/2': [['2', 70], ['1-1/2', 67], ['1-1/4', 64], ['1', 57]],
  '3': [['2-1/2', 83], ['2', 76], ['1-1/2', 73], ['1-1/4', 70]],
  '4': [['3-1/2', 102], ['3', 98], ['2-1/2', 95], ['2', 89], ['1-1/2', 86]],
  '5': [['4', 117], ['3-1/2', 114], ['3', 111], ['2-1/2', 108], ['2', 105]],
  '6': [['5', 137], ['4', 130], ['3-1/2', 127], ['3', 124], ['2-1/2', 121]],
  '8': [['6', 168], ['5', 162], ['4', 156], ['3-1/2', 152]],
  '10': [['8', 203], ['6', 194], ['5', 191], ['4', 184]],
  '12': [['10', 241], ['8', 229], ['6', 219], ['5', 216]],
  '14': [['12', 270], ['10', 257], ['8', 248], ['6', 238]],
  '16': [['14', 305], ['12', 295], ['10', 283], ['8', 273], ['6', 264]],
  '18': [['16', 330], ['14', 330], ['12', 321], ['10', 308], ['8', 298]],
  '20': [['18', 368], ['16', 356], ['14', 356], ['12', 346], ['10', 333], ['8', 324]],
  '24': [['20', 432], ['18', 419], ['16', 406], ['14', 406], ['12', 397], ['10', 384]],
};

// Reducers: large end -> standard small ends.
export const REDUCERS = {
  '3/4': ['1/2'], '1': ['3/4', '1/2'], '1-1/4': ['1', '3/4', '1/2'], '1-1/2': ['1-1/4', '1', '3/4', '1/2'],
  '2': ['1-1/2', '1-1/4', '1', '3/4'], '2-1/2': ['2', '1-1/2', '1-1/4', '1'], '3': ['2-1/2', '2', '1-1/2', '1-1/4'],
  '4': ['3-1/2', '3', '2-1/2', '2', '1-1/2'], '5': ['4', '3-1/2', '3', '2-1/2', '2'], '6': ['5', '4', '3-1/2', '3', '2-1/2'],
  '8': ['6', '5', '4', '3-1/2'], '10': ['8', '6', '5', '4'], '12': ['10', '8', '6', '5'], '14': ['12', '10', '8', '6'],
  '16': ['14', '12', '10', '8'], '18': ['16', '14', '12', '10'], '20': ['18', '16', '14', '12'], '24': ['20', '18', '16'],
};

export function inches(nps) {
  const [whole, frac] = nps.includes('-') ? nps.split('-') : nps.includes('/') ? ['0', nps] : [nps, '0/1'];
  const [n, d] = frac.split('/').map(Number);
  return Number(whole) + n / d;
}
// 180 returns, centre to centre: 3 x NPS (long radius) and 2 x NPS (short radius), never twice a rounded length.
export const returnLong = (nps) => (inches(nps) < 1 ? 76 : Math.round(76.2 * inches(nps) - 0.01));
export const returnShort = (nps) => (BW[nps][1] ? Math.round(50.8 * inches(nps)) : null);
const pipe = (nps) => PIPE_SIZES.find((p) => p[0] === nps);
export const dn = (nps) => pipe(nps)[1];
export const od = (nps) => pipe(nps)[2];
export const wall = (nps, sch) => pipe(nps)[3][SCHEDULES.indexOf(sch)];

// Weight of a bend in kg for carbon steel: pipe weight per metre times the length along its centre line.
export const bendKg = (nps, sch, radius, degrees) => {
  const t = wall(nps, sch);
  return t ? kgPerMetre(od(nps), t) * (radius / 1000) * (degrees * Math.PI / 180) : null;
};
export const kgShort = (kg) => (kg == null ? '-' : kg < 1 ? kg.toFixed(2) : kg < 10 ? kg.toFixed(1) : String(Math.round(kg)));
