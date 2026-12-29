// Draws the diagrams for the buyer guides, from the same data as the tables on the pages.
// Run: node content-plan/diagrams/guides.mjs [name ...]   (writes frontend/public/images/guides/*.webp; no name = all)
// 1200 x 900 with big labels, so they still read at phone width. No contact details (CLAUDE.md).
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { B16, B47, EN, PT } = await import(`${ROOT}/frontend/src/assets/data/flangeTools.js`);
const { JIS_K, BS10, BS10_HOLE, inchMm } = await import(`${ROOT}/frontend/src/assets/data/standardSizes.js`);
const { GRADES, checkSize } = await import(`${ROOT}/frontend/src/assets/data/hardoxSizes.js`);
const OUT = `${ROOT}/frontend/public/images/guides`;

const NAVY = '#0F172A', GREY = '#475569', RED = '#D71920', BLUE = '#1D4ED8', STEEL = '#CBD5E1', LINE = '#334155', GRID = '#E2E8F0';
const T = (x, y, s, size = 40, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${o.w || 500}" fill="${o.c || NAVY}" text-anchor="${o.a || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${s}</text>`;
const R = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${o.s || 'none'}" stroke-width="${o.sw || 0}" rx="${o.rx || 0}"/>`;
const C = (x, y, r, fill, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${o.s || 'none'}" stroke-width="${o.sw || 0}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const L = (x1, y1, x2, y2, c = LINE, sw = 3, d = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${sw}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const site = T(1160, 880, 'remaxforge.com', 26, { a: 'end', c: GREY });
const holes = (cx, cy, r, n, hr, start, fn) => Array.from({ length: n }, (_, i) => {
  const a = ((start + (i * 360) / n) * Math.PI) / 180;
  return fn(cx + r * Math.sin(a), cy - r * Math.cos(a), hr);
}).join('');

// 1. Raised face vs flat face, cut through the middle of a bolted pair
const pair = (cx, rf) => {
  const cy = 440, W = 235, B = 72, P = 100, H = 74, step = rf ? 20 : 0, g = 9, hub = 130, RFX = 142;
  const half = (s) => {
    const y = (v) => cy + s * v;
    const face = g + step;
    const side = (m) => `M ${cx + m * B} ${y(g)} L ${cx + m * (rf ? RFX : W)} ${y(g)} ${rf ? `L ${cx + m * RFX} ${y(face)} L ${cx + m * W} ${y(face)}` : ''} L ${cx + m * W} ${y(face + H)} L ${cx + m * (P + 34)} ${y(face + H)} L ${cx + m * P} ${y(face + H + 62)} L ${cx + m * P} ${y(face + H + hub)} L ${cx + m * B} ${y(face + H + hub)} Z`;
    return [1, -1].map((m) => `<path d="${side(m)}" fill="${STEEL}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/>`).join('');
  };
  const gasket = [1, -1].map((m) => { const x1 = cx + m * B, x2 = cx + m * (rf ? RFX : W); return R(Math.min(x1, x2), cy - g, Math.abs(x2 - x1), 2 * g, RED); }).join('');
  const reach = g + step + H;
  const bolt = [1, -1].map((m) => { const x = cx + m * 190; return R(x - 15, cy - reach - 34, 30, 2 * reach + 68, '#64748B', { s: NAVY, sw: 3 }) + R(x - 30, cy - reach - 30, 60, 30, '#94A3B8', { s: NAVY, sw: 3, rx: 4 }) + R(x - 30, cy + reach, 60, 30, '#94A3B8', { s: NAVY, sw: 3, rx: 4 }); }).join('');
  return half(-1) + half(1) + gasket + bolt;
};
const rfff = T(310, 92, 'Raised face (RF)', 52, { w: 800 }) + T(890, 92, 'Flat face (FF)', 52, { w: 800 })
  + pair(310, true) + pair(890, false) + L(600, 120, 600, 800, GRID, 3)
  + L(80, 440, 80, 716, RED, 4) + C(80, 440, 9, RED)
  + T(40, 762, 'Gap at the edge.', 40, { a: 'start', w: 700 }) + T(40, 814, 'Ring gasket inside bolts.', 40, { a: 'start' })
  + T(890, 762, 'No gap.', 40, { w: 700 }) + T(890, 814, 'Gasket runs to the edge.', 40) + site;

// 2. B16.47 Series A and B at one scale
const ser = (cx, k, name) => {
  const d = B47[k]['150']['36'], s = 540 / 46, cy = 440;
  return C(cx, cy, (d.O / 2) * s, STEEL, { s: LINE, sw: 4 }) + C(cx, cy, 17.4 * s, '#fff', { s: LINE, sw: 4 })
    + holes(cx, cy, (d.W / 2) * s, d.n, (d.h / 2) * s, 180 / d.n, (x, y, r) => C(x, y, r, NAVY))
    + T(cx, cy - 46, name, 58, { w: 800 }) + T(cx, cy + 22, `${d.n} bolts`, 48) + T(cx, cy + 78, `of ${{ 1.5: '1-1/2', 0.875: '7/8' }[d.b]} in`, 48)
    + T(cx, 790, `${d.O.toFixed(2)} in across`, 46, { w: 700 }) + T(cx, 842, `bolt circle ${d.W.toFixed(2)} in`, 40, { c: GREY });
};
const series = T(600, 84, 'NPS 36, Class 150, drawn to the same scale', 46, { w: 700 }) + ser(310, 'A', 'Series A') + ser(890, 'B', 'Series B');

// 3. Hardness ranges
const HX = (h) => 215 + (h - 340) * 4.1;
const HARD = [['400', [360, 440], [370, 430]], ['450', [420, 480], [425, 475]], ['500', [450, 540], [470, 530]]];
const hard = T(40, 78, 'Hardness range by grade (Brinell, HBW)', 46, { a: 'start', w: 700 })
  + R(40, 112, 36, 36, BLUE, { rx: 6 }) + T(92, 143, 'AR plate, any mill', 40, { a: 'start' })
  + R(520, 112, 36, 36, RED, { rx: 6 }) + T(572, 143, 'Hardox (SSAB)', 40, { a: 'start' })
  + [350, 400, 450, 500, 550].map((h) => L(HX(h), 190, HX(h), 770, GRID, 2) + T(HX(h), 822, h, 38, { c: GREY })).join('')
  + HARD.map(([g, a, b], i) => {
    const y = 270 + i * 190;
    const bar = ([lo, hi], yy, c) => R(HX(lo), yy, HX(hi) - HX(lo), 40, c, { rx: 6 }) + T(HX(lo) - 14, yy + 33, lo, 36, { a: 'end' }) + T(HX(hi) + 14, yy + 33, hi, 36, { a: 'start' });
    return T(40, y + 58, g, 60, { a: 'start', w: 800 }) + bar(a, y, BLUE) + bar(b, y + 50, RED);
  }).join('') + site;

// 4. Tipper: wear steel body on a structural steel frame
const wheel = (x) => C(x, 690, 78, NAVY) + C(x, 690, 34, STEEL);
const tipper = `<path d="M 150 250 Q 230 170 330 205 Q 420 130 520 190 Q 620 140 700 205 Q 770 190 800 250 Z" fill="#A8A29E"/>`
  + `<path d="M 90 236 L 860 236 L 836 545 L 150 545 Z" fill="${RED}" stroke="#7F1D1D" stroke-width="4" stroke-linejoin="round"/>`
  + `<path d="M 890 330 L 1050 330 L 1120 460 L 1120 600 L 890 600 Z" fill="${STEEL}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/><path d="M 960 356 L 1034 356 L 1086 456 L 960 456 Z" fill="#fff" stroke="${LINE}" stroke-width="4"/>`
  + R(110, 552, 760, 26, BLUE, { rx: 4 }) + R(110, 584, 1010, 42, BLUE, { rx: 4 }) + [260, 440, 985].map(wheel).join('')
  + T(482, 376, 'Body: Hardox 450', 60, { c: '#fff', w: 800 }) + T(482, 440, 'wear steel, gets scraped', 44, { c: '#fff' })
  + L(700, 626, 700, 778, BLUE, 5) + T(40, 826, 'Chassis and subframe: Strenx 700', 50, { a: 'start', w: 800 }) + T(40, 880, 'structural steel, carries the load', 40, { a: 'start', c: GREY })
  + T(40, 84, 'One truck, two steels', 50, { a: 'start', w: 700 });

// 5. DN 65 PN 16: 4 holes against 8
const dn = (cx, n, ghost) => {
  const d = EN['16']['65'], s = 480 / d.D, cy = 430, k = (d.K / 2) * s;
  return C(cx, cy, 240, STEEL, { s: LINE, sw: 4 }) + C(cx, cy, k, 'none', { s: GREY, sw: 2, d: '10 8' }) + C(cx, cy, 36 * s, '#fff', { s: LINE, sw: 4 })
    + L(cx, cy - 270, cx, cy + 270, GREY, 2, '22 8 4 8') + L(cx - 270, cy, cx + 270, cy, GREY, 2, '22 8 4 8')
    + holes(cx, cy, k, n, (d.L / 2) * s, 180 / n, (x, y, r) => C(x, y, r, NAVY))
    + (ghost ? holes(cx, cy, k, 4, (d.L / 2) * s, 45, (x, y, r) => C(x, y, r, 'rgba(255,255,255,.75)', { s: RED, sw: 5, d: '9 6' })) : '');
};
const dn65 = T(600, 84, 'DN 65, PN 16: same size, different holes', 48, { w: 700 }) + dn(310, 4) + dn(890, 8, true)
  + T(310, 762, 'Old DIN: 4 holes', 48, { w: 800 }) + T(890, 762, 'EN 1092-1: 8 holes', 48, { w: 800 })
  + T(310, 816, '185 mm across', 38, { c: GREY }) + T(890, 816, 'Red: where the old holes sit', 38, { c: GREY }) + site;

// 6. Class 300 rating lines
const px = (t) => 130 + ((t - 38) / 262) * 760, py = (b) => 740 - (b / 60) * 540;
const line = (g) => PT[g].bar.filter((r) => r[0] <= 300).map((r) => [r[0] === -29 ? 38 : r[0], r[2]]);
const curve = (g, c, name, dy) => {
  const p = line(g), a = p[0], z = p[p.length - 1];
  const dot = ([t, b]) => C(px(t), py(b), 13, c, { s: '#fff', sw: 5 });
  return `<polyline points="${p.map(([t, b]) => `${px(t)},${py(b)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` + dot(a) + dot(z)
    + T(px(38) + 10, py(a[1]) - 28, a[1].toFixed(1), 40, { a: 'start', w: 700 }) + T(px(300) + 28, py(z[1]) + dy, z[1].toFixed(1), 40, { a: 'start', w: 700 }) + T(px(300) + 28, py(z[1]) + dy + 48, name, 40, { a: 'start' });
};
const rating = T(40, 78, 'Class 300 flange: working pressure in bar', 46, { a: 'start', w: 700 })
  + [0, 20, 40, 60].map((b) => L(130, py(b), 890, py(b), GRID, 2) + T(108, py(b) + 13, b, 38, { a: 'end', c: GREY })).join('')
  + [50, 100, 200, 300].map((t) => T(px(t), 798, `${t}°C`, 38, { c: GREY })).join('')
  + curve('2.8', RED, 'Duplex F51', 0) + curve('2.3', BLUE, 'F316L', 0) + site;

// 7. One heat number on the flange, the certificate and the packing list
const card = (x, title, rows) => R(x, 480, 500, 330, '#fff', { s: LINE, sw: 4, rx: 14 }) + R(x, 480, 500, 78, NAVY, { rx: 14 }) + R(x, 530, 500, 28, NAVY)
  + T(x + 30, 534, title, 42, { a: 'start', w: 700, c: '#fff' }) + rows.map((r, i) => T(x + 30, 624 + i * 72, r[0], 40, { a: 'start', w: r[1] ? 800 : 500, c: r[1] ? RED : NAVY })).join('');
const trace = T(40, 84, 'One heat number, three places', 50, { a: 'start', w: 700 })
  + R(40, 150, 1120, 150, STEEL, { s: LINE, sw: 4, rx: 10 }) + T(80, 242, 'MAKER  B16.5  6  300  A105N', 46, { a: 'start', w: 700, ls: 1 })
  + R(836, 182, 296, 88, '#fff', { s: RED, sw: 6, rx: 8 }) + T(984, 242, 'HEAT 4C217', 44, { w: 800, c: RED })
  + T(40, 352, 'Stamped on the flange rim', 40, { a: 'start', c: GREY })
  + `<path d="M 984 270 L 984 420 L 290 420 L 290 480 M 984 420 L 910 420 L 910 480" fill="none" stroke="${RED}" stroke-width="6" stroke-linejoin="round"/>`
  + card(40, 'Mill certificate 3.1', [['Heat 4C217', 1], ['Grade A105N'], ['Chemistry, strength']])
  + card(660, 'Packing list', [['Heat 4C217', 1], ['Crate 3 of 12'], ['NPS 6, 40 pcs']]) + site;

// 8. Plate widths against the 2.6 m vehicle limit, seen from behind the trailer
const mx = (m) => 600 + m * 300;
const plate = (y, w, c, label) => T(600, y - 20, label, 44, { w: 700 }) + R(mx(-w / 2), y, w * 300, 30, c, { rx: 3 });
const tyre = (x) => R(x, 690, 74, 128, NAVY, { rx: 16 }) + R(x + 20, 722, 34, 64, STEEL, { rx: 8 });
const width = T(600, 66, 'How wide a plate can go by road', 50, { w: 800 }) + T(600, 124, 'Red lines: 2.6 m, the widest a vehicle may be', 40, { c: GREY })
  + [-1.3, 1.3].map((m) => L(mx(m), 154, mx(m), 818, RED, 5, '16 12')).join('')
  + plate(232, 2, BLUE, '2 m plate: fits') + plate(362, 2.5, BLUE, '2.5 m plate: fits') + plate(492, 3.35, RED, '3.35 m plate: needs a permit')
  + R(mx(-1.25), 604, 750, 40, STEEL, { s: LINE, sw: 4, rx: 4 }) + R(430, 648, 340, 34, '#94A3B8', { s: LINE, sw: 4 }) + R(300, 738, 600, 26, '#64748B')
  + [262, 344, 782, 864].map(tyre).join('') + R(mx(-1.25) + 14, 613, 44, 22, RED, { rx: 3 }) + R(mx(1.25) - 58, 613, 44, 22, RED, { rx: 3 })
  + L(60, 820, 1140, 820, LINE, 4) + site;

// 9. A 20 ft container, full by weight: end view of the door, then the length
const ex = 60, ey = 610, m1 = 200; // door opening 2.34 x 2.292 m, floor at y = 610
const LEN = (m) => 60 + m * 160;
const crate = T(40, 66, 'A 20 ft container fills up by weight', 50, { a: 'start', w: 800 })
  + R(ex - 14, ey - 2.4 * m1 - 14, 2.34 * m1 + 28, 2.4 * m1 + 28, '#94A3B8', { s: LINE, sw: 4, rx: 6 }) + R(ex, ey - 2.292 * m1, 2.34 * m1, 2.292 * m1, '#fff', { s: LINE, sw: 4 })
  + T(ex + 234, 330, 'Empty space', 46, { c: GREY })
  + [0.35, 1.17, 1.99].map((m) => R(ex + m * m1 - 14, ey - 20, 28, 18, '#A16207')).join('') + R(ex + 34, ey - 80, 400, 60, BLUE, { rx: 3 })
  + T(ex + 234, ey - 100, '30 cm of plate', 44, { w: 700 })
  + T(580, 190, 'Door: 2.34 m wide', 46, { a: 'start', w: 800 }) + T(580, 248, '2 m plate goes in', 42, { a: 'start' }) + T(580, 304, '2.5 m plate does not', 42, { a: 'start' })
  + T(580, 412, 'Limit: 28.13 tonnes', 46, { a: 'start', w: 800 }) + T(580, 470, '30 plates of 10 mm,', 42, { a: 'start' }) + T(580, 526, '2 m × 5.8 m, reach it', 42, { a: 'start' })
  + R(LEN(0), 656, 5.9 * 160, 148, '#fff', { s: LINE, sw: 4 }) + T(LEN(0), 858, 'Inside length: 5.9 m', 44, { a: 'start', w: 800 })
  + R(LEN(0) + 4, 672, 5.8 * 160 - 4, 52, BLUE, { rx: 3 }) + T(LEN(0) + 24, 712, '5.8 m plate: fits', 38, { a: 'start', w: 700, c: '#fff' })
  + R(LEN(0) + 4, 736, 5.9 * 160 - 6, 52, '#94A3B8') + R(LEN(5.9), 736, 16, 52, RED) + T(LEN(0) + 24, 776, '6 m plate: too long', 38, { a: 'start', w: 700 })
  + T(LEN(6) + 14, 776, '10 cm', 38, { a: 'start', w: 700 }) + site;

// 10. Flatness: the gap under a 1 m straight edge, Hardox against the general standard (10 px per mm of gap)
const bow = (y, mm, c, a, b) => {
  const d = mm * 20; // control point: the curve dips half as far, so mm * 10
  return R(110, y - 34, 980, 34, '#94A3B8', { s: LINE, sw: 3 }) + T(600, y - 7, '1 m straight edge', 28, { w: 700 })
    + `<path d="M 110 ${y} Q 600 ${y + d} 1090 ${y} L 1090 ${y + 44} Q 600 ${y + d + 44} 110 ${y + 44} Z" fill="${c}"/>`
    + L(600, y + 3, 600, y + mm * 10 - 2, NAVY, 5)
    + T(600, y + mm * 10 + 104, a, 46, { w: 800 }) + T(600, y + mm * 10 + 156, b, 40, { c: GREY });
};
const flat = T(600, 72, 'How flat is a 10 mm plate?', 54, { w: 800 }) + T(600, 126, 'Largest gap allowed under a 1 m straight edge', 40, { c: GREY })
  + bow(206, checkSize('450', 10, 2000, 6000).forms[0].flat, RED, 'Hardox 400, 450 or 500: 4 mm', 'SSAB’s own limit')
  + bow(520, 10, BLUE, 'Other wear plate: often 10 mm', 'EN 10029 class N, high-strength steel')
  + T(40, 880, 'Gaps drawn larger than life', 26, { a: 'start', c: GREY }) + site;

// 11. Thickness range by grade, thinnest sheet to thickest plate
const TX = (t) => 330 + t * 4.9;
const range = T(40, 70, 'Hardox thickness range by grade', 52, { a: 'start', w: 800 })
  + [0, 50, 100, 150].map((t) => L(TX(t), 110, TX(t), 800, GRID, 3) + T(TX(t), 842, `${t} mm`, 34, { c: GREY })).join('')
  + GRADES.map((g, i) => {
    const [a, b] = checkSize(g, 1, 1, 1).range, y = 118 + i * 114;
    return T(40, y + 74, g, 50, { a: 'start', w: 800 }) + R(TX(a) + 2, y + 2, 290, 44, '#fff')
      + T(TX(a) + 4, y + 38, `${a} to ${b} mm`, 40, { a: 'start', w: 700 }) + R(TX(a), y + 52, TX(b) - TX(a), 36, RED, { rx: 4 });
  }).join('') + T(1160, 884, 'remaxforge.com', 26, { a: 'end', c: GREY });

// 12. Hardox 450 in a tipper body: one maker's thicknesses, as published by SSAB. Seen from behind.
const tip450 = T(600, 72, 'Hardox 450 in a tipper body', 54, { w: 800 }) + T(600, 126, 'Thicknesses one body maker uses', 40, { c: GREY })
  + '<path d="M 210 330 Q 330 250 430 290 Q 540 200 640 275 Q 760 215 860 290 Q 930 275 990 330 Z" fill="#A8A29E"/>'
  + `<path d="M 130 330 L 1070 330 L 1010 640 L 190 640 Z" fill="${RED}" stroke="#7F1D1D" stroke-width="4"/>`
  + R(190, 640, 820, 46, NAVY, { rx: 4 })
  + T(600, 480, 'Sides: 4 to 8 mm', 66, { c: '#fff', w: 800 }) + T(600, 545, 'the load slides past them', 42, { c: '#fff' })
  + T(600, 762, 'Floor: 6 to 10 mm', 66, { w: 800 }) + T(600, 820, 'the whole load slides over it on every tip', 40, { c: GREY }) + site;

// 13. A forged slip-on next to a ring cut from plate, both cut through the middle
const ring = (cx, forged) => {
  const B = 92, W = 262, P = 158, y0 = 500, y1 = 404, top = 318; // bore, rim and hub radius; face, back and hub height
  const half = (m) => {
    const X = (x) => cx + m * x;
    const body = forged
      ? `M ${X(B)} ${y0} L ${X(W)} ${y0} L ${X(W)} ${y1} L ${X(P + 16)} ${y1} L ${X(P)} ${y1 - 18} L ${X(P - 8)} ${top} L ${X(B)} ${top} Z`
      : `M ${X(B)} ${y0} L ${X(W)} ${y0} L ${X(W)} ${y1} L ${X(B)} ${y1} Z`;
    const grain = [0, 1, 2, 3, 4].map((k) => {
      const y = y1 + 14 + k * 17;
      if (!forged) return `<path d="M ${X(B + 4)} ${y} L ${X(W - 4)} ${y}" fill="none" stroke="${BLUE}" stroke-width="4"/>`;
      const hx = P - 20 - k * 10;
      return `<path d="M ${X(W - 4)} ${y} L ${X(P + 26 - k * 6)} ${y} Q ${X(hx)} ${y} ${X(hx)} ${y - 44 - k * 6} L ${X(hx)} ${top + 5}" fill="none" stroke="${RED}" stroke-width="4"/>`;
    }).join('');
    return `<path d="${body}" fill="${STEEL}" stroke="${LINE}" stroke-width="5" stroke-linejoin="round"/>${grain}`
      + R(Math.min(X(196), X(230)), y1 - 2, 34, y0 - y1 + 4, '#fff', { s: LINE, sw: 4 });
  };
  return half(1) + half(-1) + L(cx, 280, cx, 536, GREY, 2, '22 8 4 8');
};
const forgedPlate = T(310, 92, 'Forged slip-on', 54, { w: 800 }) + T(890, 92, 'Cut from plate', 54, { w: 800 })
  + T(310, 150, 'cut through the middle', 36, { c: GREY }) + T(890, 150, 'cut through the middle', 36, { c: GREY })
  + ring(310, true) + ring(890, false) + L(600, 190, 600, 800, GRID, 3)
  + T(310, 246, 'Raised hub on the back', 42, { w: 700 }) + T(890, 246, 'Flat back, no hub', 42, { w: 700 })
  + T(310, 622, 'Grain bends round the hub', 42, { c: RED, w: 700 }) + T(890, 622, 'Grain lies flat, as rolled', 42, { c: BLUE, w: 700 })
  + T(310, 706, 'Certificate says', 38, { c: GREY }) + T(310, 760, 'A105, A182 or A350', 46, { w: 700 })
  + T(890, 706, 'Certificate says', 38, { c: GREY }) + T(890, 760, 'IS 2062, A36 or A516', 46, { w: 700 }) + site;

// 14. The four sizes in a bolt pattern, on DN 100 PN 16
const jis = (k, a) => { const [, D, K, n, L, b] = JIS_K[k].find((r) => r[0] === a); return { D, K, n, L, b }; };
const face = (cx, cy, d, px, bore, o = {}) => { // front view of a flange, px pixels across
  const s = px / d.D, k = (d.K / 2) * s;
  return C(cx, cy, px / 2, STEEL, { s: LINE, sw: 4 }) + C(cx, cy, (bore / 2) * s, '#fff', { s: LINE, sw: 4 })
    + C(cx, cy, k, 'none', { s: o.ring || GREY, sw: o.ring ? 5 : 2, d: '12 9' })
    + holes(cx, cy, k, d.n, (d.L / 2) * s, 180 / d.n, (x, y, r) => C(x, y, r, NAVY))
    + (o.ghost ? holes(cx, cy, k, o.ghost, (d.L / 2) * s, 180 / o.ghost, (x, y, r) => C(x, y, r, 'rgba(255,255,255,.75)', { s: RED, sw: 5, d: '9 6' })) : '');
};
const d100 = EN['16']['100'];
const arrow = (x1, x2, y, c) => L(x1, y, x2, y, c, 5) + `<path d="M ${x1} ${y} l 20 -11 v 22 z M ${x2} ${y} l -20 -11 v 22 z" fill="${c}"/>`;
const din = T(40, 78, 'The sizes that must match: DN 100, PN 16', 50, { a: 'start', w: 800 })
  + face(370, 440, d100, 600, 114.3, { ring: RED })
  + L(70, 440, 70, 822, BLUE, 3, '12 8') + L(670, 440, 670, 822, BLUE, 3, '12 8') + arrow(70, 670, 808, BLUE)
  + [['Outside diameter', `${d100.D} mm`, BLUE], ['Bolt circle', `${d100.K} mm`, RED], ['Holes', `${d100.n} of ${d100.L} mm`, NAVY], ['Bolts', `${d100.n} × ${d100.b}`, NAVY]].map(([a, b, c], i) => T(740, 200 + i * 170, a, 42, { a: 'start', c }) + T(740, 262 + i * 170, b, 62, { a: 'start', w: 800, c })).join('') + site;

// 15. EN 1092-1 types, cut through the middle: flange grey, pipe or collar blue, welds red
const type = (cx, y, t, name) => { // y = sealing face, the pipe goes up
  const B = 46, P = 60, W = 160, H = 46;
  const poly = (m, pts, fill) => `<path d="M ${pts.map(([x, h]) => `${cx + m * x} ${y - h}`).join(' L ')} Z" fill="${fill}" stroke="${fill === RED ? RED : LINE}" stroke-width="3" stroke-linejoin="round"/>`;
  const half = (m) => ({
    '01': poly(m, [[P, 0], [W, 0], [W, H], [P, H]], STEEL) + poly(m, [[B, 14], [P, 14], [P, 190], [B, 190]], BLUE) + poly(m, [[P, H], [P + 22, H], [P, H + 22]], RED) + poly(m, [[P, 2], [P, 14], [B, 14]], RED),
    '02': poly(m, [[P + 10, 20], [W, 20], [W, 20 + H], [P + 10, 20 + H]], STEEL) + poly(m, [[B, 0], [112, 0], [112, 18], [P + 6, 18], [P, 26], [P, 190], [B, 190]], BLUE),
    '05': m > 0 ? poly(1, [[-W, 0], [W, 0], [W, H], [-W, H]], STEEL) : '',
    '11': poly(m, [[B, 0], [W, 0], [W, H], [96, H], [P, 112], [P, 122], [B, 122]], STEEL) + poly(m, [[B, 122], [P, 122], [P, 132], [B, 132]], RED) + poly(m, [[B, 132], [P, 132], [P, 190], [B, 190]], BLUE),
    '12': poly(m, [[P, 0], [W, 0], [W, H], [96, H], [90, 78], [P, 78]], STEEL) + poly(m, [[B, 14], [P, 14], [P, 190], [B, 190]], BLUE) + poly(m, [[P, 78], [P + 20, 78], [P, 98]], RED) + poly(m, [[P, 2], [P, 14], [B, 14]], RED),
    '13': poly(m, [[P, 0], [W, 0], [W, H], [98, H], [92, 82], [P, 82]], STEEL) + poly(m, [[B, 8], [P, 8], [P, 190], [B, 190]], BLUE) + [16, 28, 40, 52, 64, 76].map((h) => L(cx + m * (P - 5), y - h, cx + m * (P + 7), y - h - 5, NAVY, 4)).join(''),
  }[t]) + (t === '02' ? poly(m, [[126, 20], [144, 20], [144, 20 + H], [126, 20 + H]], '#fff') : poly(m, [[122, 0], [140, 0], [140, H], [122, H]], '#fff'));
  return half(1) + half(-1) + T(cx, y + 62, t, 54, { w: 800 }) + T(cx, y + 108, name, 38, { c: GREY });
};
const types = T(600, 72, 'EN 1092-1 flange types, cut through the middle', 48, { w: 800 })
  + [['01', 'Plate'], ['02', 'Loose, on a collar'], ['05', 'Blind']].map(([t, n], i) => type(210 + i * 390, 330, t, n)).join('')
  + [['11', 'Weld neck'], ['12', 'Slip-on with hub'], ['13', 'Threaded']].map(([t, n], i) => type(210 + i * 390, 730, t, n)).join('') + T(1160, 884, 'remaxforge.com', 26, { a: 'end', c: GREY });

// 16. JIS 50A: 4 holes in 10K, 8 in 16K and 20K on the same circle
const j10 = jis('10K', '50'), j16 = jis('16K', '50');
const jis50 = T(600, 84, 'JIS 50A: same size, different holes', 50, { w: 700 }) + face(310, 420, j10, 480, 61.1) + face(890, 420, j16, 480, 61.1, { ghost: 4 })
  + T(310, 752, `10K: ${j10.n} holes`, 50, { w: 800 }) + T(890, 752, `16K and 20K: ${j16.n} holes`, 50, { w: 800 })
  + T(310, 808, `${j10.D} mm across`, 38, { c: GREY }) + T(890, 808, 'Red: where the 10K holes sit', 38, { c: GREY }) + site;

// 17. Three flanges for one pipe, at one scale
const a4 = B16['150']['4'];
const three = [['JIS 10K', '100A', jis('10K', '100')], ['PN 16', 'DN 100', d100], ['Class 150', '4 inch', { D: a4.O[0] * 25.4, K: a4.W * 25.4, n: a4.n, L: a4.h * 25.4 }]];
const four = T(600, 84, 'Three flanges for the same 4 inch pipe', 50, { w: 800 })
  + three.map(([a, b, d], i) => {
    const cx = 205 + i * 395;
    return face(cx, 390, d, d.D * 1.62, 114.3, { ring: RED }) + T(cx, 650, a, 52, { w: 800 }) + T(cx, 700, b, 40, { c: GREY })
      + T(cx, 766, `${+d.K.toFixed(1)} mm circle`, 44, { c: RED, w: 700 }) + T(cx, 820, `${d.n} holes of ${Math.round(d.L)} mm`, 38);
  }).join('') + site;

// 18. BS 10, 4 inch: Table D against Table E
const bs = (t, size) => { const [, D, K, n, b] = BS10[t].find((r) => r[0] === size); return { D: inchMm(D, 1), K: inchMm(K, 1), n, L: inchMm(BS10_HOLE[b], 1), b }; };
const bD = bs('D', '4'), bE = bs('E', '4');
const bs4 = T(600, 84, 'BS 10, 4 inch: same circle, different bolts', 50, { w: 700 }) + face(310, 420, bD, 480, 114.3) + face(890, 420, bE, 480, 114.3, { ghost: 4 })
  + T(310, 752, `Table D: ${bD.n} bolts`, 50, { w: 800 }) + T(890, 752, `Table E: ${bE.n} bolts`, 50, { w: 800 })
  + T(310, 808, '8-1/2 in across, 7 in circle', 38, { c: GREY }) + T(890, 808, 'Red: where the Table D holes sit', 38, { c: GREY }) + site;

// 19 and 20. A weld neck on top, bolted to a slip-on or to a lap joint ring on a stub end
const AMBER = '#F59E0B';
const joint = (lower) => {
  const cx = 380, cy = 452, B = 104, P = 124, RFX = 196, BC = 256, W = 322, g = 9, step = 15, H = 72, k = g + step + H;
  const poly = (m, s, pts, fill) => `<path d="M ${pts.map(([x, h]) => `${cx + m * x} ${cy + s * h}`).join(' L ')} Z" fill="${fill}" stroke="${fill === RED ? RED : LINE}" stroke-width="4" stroke-linejoin="round"/>`;
  const up = (m) => poly(m, -1, [[B, g], [RFX, g], [RFX, g + step], [W, g + step], [W, k], [184, k], [P, k + 92], [P, k + 106], [B, k + 106]], STEEL)
    + poly(m, -1, [[B, k + 106], [P, k + 106], [P, k + 122], [B, k + 122]], RED) + poly(m, -1, [[B, k + 122], [P, k + 122], [P, 318], [B, 318]], BLUE);
  const slip = (m) => poly(m, 1, [[P + 2, g], [RFX, g], [RFX, g + step], [W, g + step], [W, k], [178, k], [172, k + 44], [P + 2, k + 44]], STEEL)
    + poly(m, 1, [[B, 40], [P, 40], [P, 318], [B, 318]], BLUE) + poly(m, 1, [[P, k + 44], [P + 32, k + 44], [P, k + 78]], RED) + poly(m, 1, [[P, 12], [P, 40], [B, 40]], RED);
  const lap = (m) => poly(m, 1, [[P + 12, 36], [W, 36], [W, 36 + H], [184, 36 + H], [178, 36 + H + 44], [P + 12, 36 + H + 44]], STEEL)
    + poly(m, 1, [[B, g], [RFX, g], [RFX, 32], [P + 10, 32], [P, 44], [P, 318], [B, 318]], BLUE);
  const end = lower === 'slip' ? k : 36 + H;
  const side = (m) => up(m) + (lower === 'slip' ? slip(m) : lap(m)) + R(Math.min(cx + m * B, cx + m * RFX), cy - g, RFX - B, 2 * g, AMBER)
    + R(cx + m * BC - 16, cy - k - 36, 32, k + end + 72, '#64748B', { s: NAVY, sw: 3 }) + R(cx + m * BC - 32, cy - k - 32, 64, 32, '#94A3B8', { s: NAVY, sw: 3, rx: 4 }) + R(cx + m * BC - 32, cy + end, 64, 32, '#94A3B8', { s: NAVY, sw: 3, rx: 4 });
  return side(1) + side(-1);
};
const note = (y, a, b, c = NAVY, tx = 0) => (tx ? L(tx, y - 14, 742, y - 14, c, 4) + C(tx, y - 14, 9, c) : '') + T(756, y, a, 46, { a: 'start', w: 800, c }) + T(756, y + 48, b, 38, { a: 'start', c: GREY });
const wnso = T(40, 72, 'A slip-on bolts to a weld neck', 52, { a: 'start', w: 800 }) + joint('slip')
  + note(224, 'Weld neck (WNRF)', 'one butt weld', NAVY) + note(420, 'Gasket', 'same raised face size', NAVY) + note(652, 'Slip-on (SORF)', 'two fillet welds', NAVY)
  + T(40, 826, 'Same size, class and face: the bolt holes meet.', 42, { a: 'start', w: 700 }) + T(40, 878, 'Red: welds', 36, { a: 'start', c: RED, w: 700 }) + T(260, 878, 'Blue: pipe', 36, { a: 'start', c: BLUE, w: 700 }) + site;
const wnlj = T(40, 72, 'A lap joint bolts to a weld neck', 52, { a: 'start', w: 800 }) + joint('lap')
  + note(224, 'Weld neck', 'all in the line’s alloy', NAVY) + note(420, 'Gasket', 'sits on the stub end', NAVY) + note(560, 'Loose ring', 'can be carbon steel', NAVY) + note(700, 'Stub end', 'in the line’s alloy', BLUE)
  + T(40, 826, 'The loose ring never touches the fluid.', 42, { a: 'start', w: 700 }) + site;

const DRAW = {
  'forged-flange-vs-plate-flange': forgedPlate,
  'din-2501-flange-bolt-circle-dn100-pn16': din, 'en-1092-1-flange-types-01-02-05-11-12-13': types,
  'jis-10k-vs-16k-20k-50a-flange-holes': jis50, 'jis-10k-100a-vs-pn16-dn100-vs-class-150-4-inch-flange': four,
  'bs-10-table-d-vs-table-e-4-inch-flange': bs4, 'sorf-slip-on-bolted-to-wnrf-weld-neck-flange': wnso, 'lap-joint-stub-end-bolted-to-weld-neck-flange': wnlj,
  'raised-face-vs-flat-face-flange': rfff, 'asme-b16-47-series-a-vs-series-b': series, 'hardox-vs-ar400-ar450-ar500-hardness': hard,
  'strenx-chassis-hardox-body-tipper': tipper, 'dn65-pn16-4-hole-vs-8-hole-flange': dn65, 'duplex-f51-vs-316l-flange-pressure-rating': rating,
  'flange-marking-heat-number-traceability': trace, 'plate-width-by-road-india': width, 'hardox-plate-20-ft-container-weight-limit': crate,
  'hardox-plate-flatness-check': flat, 'hardox-thickness-range-by-grade': range, 'hardox-450-tipper-body-thickness': tip450,
};
const only = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
const cdp = await page.context().newCDPSession(page);
fs.mkdirSync(OUT, { recursive: true });
for (const [name, svg] of Object.entries(DRAW).filter(([n]) => !only.length || only.includes(n))) {
  await page.setContent(`<body style="margin:0;background:#fff"><svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900" style="display:block;font-family:Inter,Arial,sans-serif">${svg}</svg></body>`);
  // Anything drawn outside the picture, or labels that run into each other, is a mistake: say so
  const bad = await page.evaluate(() => {
    const t = [...document.querySelectorAll('text')].map((e) => ({ s: e.textContent, r: e.getBoundingClientRect() }));
    const out = t.filter(({ r }) => r.left < 0 || r.right > 1200 || r.top < 0 || r.bottom > 900).map(({ s }) => `outside: ${s}`);
    const boxes = [...document.querySelectorAll('rect')].map((e) => e.getBoundingClientRect()).filter((b) => b.width > 200 && b.height > 60);
    t.forEach((a) => boxes.forEach((b) => { if (a.r.left > b.left && a.r.left < b.right && a.r.top > b.top - 4 && a.r.bottom < b.bottom + 4 && a.r.right > b.right - 8) out.push(`leaves its box: ${a.s}`); }));
    t.forEach((a, i) => t.slice(i + 1).forEach((b) => { if (a.r.left < b.r.right - 2 && b.r.left < a.r.right - 2 && a.r.top < b.r.bottom - 12 && b.r.top < a.r.bottom - 12) out.push(`touching: ${a.s} / ${b.s}`); }));
    return out;
  });
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 90 });
  fs.writeFileSync(`${OUT}/${name}.webp`, Buffer.from(data, 'base64'));
  console.log(name, `${Math.round(fs.statSync(`${OUT}/${name}.webp`).size / 1024)} KB`, bad.length ? bad.join(' | ') : 'ok');
}
await browser.close();
