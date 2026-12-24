// SSAB's published limits for Hardox plate and sheet, checked on 24 December 2026.
// The sources are listed on /product-details/hardox-plate-sizes/. All sizes in mm.
// Lists such as flat, hbw and preheat hold [largest thickness, value] and are read from the top.

const CLASS_C = [[3.99, 15], [4.99, 7], [5.99, 5], [19.99, 4], [130, 3], [160, 4]]; // flatness, mm over 1 m
const CLASS_D = [[5, 12], [24.99, 10], [39.99, 9], [65, 8]];

export const GRADES = ['400', '450', '500', '500 Tuf', '550', '600'];

export const HARDOX = {
  400: {
    plate: { min: 4, max: 130, w: 3350, l: 14630, flat: CLASS_C },
    sheet: { min: 2, max: 8, w: 1650, l: 16000, flat: [[8, 3]] },
    hbw: [[130, '370 to 430']],
    preheat: [[20, 0], [45, 75], [50, 100], [80, 175], [100, 200]],
  },
  450: {
    plate: { min: 3.2, max: 160, w: 3350, l: 14630, flat: CLASS_C },
    sheet: { min: 2, max: 8, w: 1650, l: 16000, flat: [[8, 3]] },
    cold: { min: 0.8, max: 2.1, w: 1500, l: 8500, flat: [[2.1, 6]] },
    hbw: [[80, '425 to 475'], [103, '410 to 475'], [160, '390 to 475']],
    preheat: [[25, 0], [40, 125], [160, 150]],
  },
  500: {
    plate: { min: 4, max: 103, w: 3350, l: 14630, flat: CLASS_C },
    sheet: { min: 2, max: 7, w: 1650, l: 16000, flat: [[7, 3]] },
    hbw: [[32, '470 to 530'], [103, '450 to 540']],
    preheat: [[13, 0], [30, 175], [103, 200]],
  },
  '500 Tuf': {
    // 51 mm is from SSAB's size list of 21 August 2026. Its product page still says 38.1 mm.
    plate: { min: 4, max: 51, w: 3350, l: 14630, flat: CLASS_C },
    sheet: { min: 2, max: 7, w: 1600, flat: [[2.49, 6], [7, 3]] },
    hbw: [[51, '475 to 505']],
    preheat: [[16, 0], [25.4, 75], [35, 125], [38.1, 150]],
    ask: true, // not one of the grades the owner confirmed: the quote says if we can supply it
  },
  550: {
    plate: { min: 8, max: 65, w: 2900, l: 14630, flat: CLASS_D },
    hbw: [[65, '525 to 575']],
    preheat: [[11, 125], [30, 175], [65, 200]],
    ask: true,
  },
  600: {
    plate: { min: 6, max: 65, w: 2000, l: 14630, flat: CLASS_D },
    sheet: { min: 2.5, max: 6, usual: [[4.5, [1250, 3000]], [6, [1500, 3000]]], flat: [[6, 6]] },
    hbw: [[51, '570 to 640'], [65, '550 to 640']],
    preheat: [[10, 150], [30, 175]], // SSAB gives 150°C for sheet from 2 mm too
  },
};

// SSAB's thickness guarantee for Hardox plate:
// [up to this thickness, mm it may be thinner, mm it may be thicker, mm it may vary within one plate]
export const PLATE_TOLERANCE = [
  [4.99, 0.3, 0.3, 0.4],
  [7.99, 0.3, 0.4, 0.5],
  [14.99, 0.5, 0.4, 0.6],
  [24.99, 0.6, 0.4, 0.6],
  [39.99, 0.7, 0.8, 0.7],
  [79.99, 0.9, 1.4, 1.2],
  [160, 1.1, 2.1, 1.5],
];

const FORMS = ['plate', 'sheet', 'cold'];
const row = (list, t) => list.find(([max]) => t <= max);

/** The forms (plate, sheet, cold-rolled sheet) in which SSAB makes a grade at this thickness. */
const formsAt = (grade, t) => FORMS.filter((k) => HARDOX[grade][k] && t >= HARDOX[grade][k].min && t <= HARDOX[grade][k].max)
  .map((k) => {
    const f = HARDOX[grade][k];
    return { form: k, w: f.w, l: f.l, usual: f.usual && row(f.usual, t)[1], flat: row(f.flat, t)[1] };
  });
// The shorter side counts as the width. Hardox 600 sheet has a usual size instead of a published limit.
const fits = (f, a, b) => {
  const [w, l] = [Math.min(a, b), Math.max(a, b)];
  const [maxW, maxL] = f.usual || [f.w, f.l];
  return w <= maxW && (!maxL || l <= maxL);
};

/** What SSAB publishes for one grade and size (mm). */
export const checkSize = (grade, t, w, l) => {
  const g = HARDOX[grade];
  const forms = formsAt(grade, t);
  const all = FORMS.map((k) => g[k]).filter(Boolean);
  const tol = forms.some((f) => f.form === 'plate') ? row(PLATE_TOLERANCE, t) : null;
  return {
    forms,
    fits: forms.filter((f) => fits(f, w, l)).map((f) => f.form),
    range: [Math.min(...all.map((f) => f.min)), Math.max(...all.map((f) => f.max))],
    hbw: row(g.hbw, t)?.[1],
    preheat: row(g.preheat, t)?.[1], // undefined when SSAB's table stops before this thickness
    real: tol && [t - tol[1], t + tol[2]],
    ask: Boolean(g.ask),
    // Other grades we supply that come in this size
    others: GRADES.filter((k) => k !== grade && !HARDOX[k].ask && formsAt(k, t).some((f) => fits(f, w, l))),
  };
};
