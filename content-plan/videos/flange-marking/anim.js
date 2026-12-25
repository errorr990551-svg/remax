// How to read the marking on a flange. Everything is a pure function of time t (seconds), so any frame can be drawn on its own.
// Example flange: NPS 6 Class 300, real proportions in mm (320 across, 12 holes of 22.2 on 269.9, hub 206, pipe 168.3, bore 154, thickness 36.6).
const cv = document.getElementById('c'); let x = cv.getContext('2d');
const NAVY = '#0F172A', RED = '#D71920', BLUE = '#0284C7', FLUID = '#CFEAFB', WHITE = '#FFFFFF';
const S50 = '#F8FAFC', S100 = '#F1F5F9', S200 = '#E2E8F0', S300 = '#CBD5E1', S400 = '#94A3B8', S500 = '#64748B', S600 = '#475569', S700 = '#334155';
const DEG = Math.PI / 180, TAU = Math.PI * 2, END = 60;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sg = (t, a, b) => cl((t - a) / (b - a));
const io = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, ou = u => 1 - Math.pow(1 - u, 3);
const back = u => { const c1 = 1.70158, c3 = c1 + 1; return u <= 0 ? 0 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2) };
const lp = (a, b, u) => a + (b - a) * u;
const win = (t, a, b, i = .35, o = .25) => Math.min(sg(t, a, a + i), 1 - sg(t, b - o, b));
const slide = a => (1 - ou(a)) * 16;
const logo = new Image();
let TX = [];   // every text drawn in this frame, for the automatic checks

function on(f) { x.save(); f(); x.restore() }
const sheets = []; let depth = 0;
function layer(a, f) {   // draws a group once and fades it as a whole
  if (a <= .004) return; if (a > .996) return on(f);
  if (!sheets[depth]) { const q = document.createElement('canvas'); q.width = 1920; q.height = 1080; sheets[depth] = q }
  const main = x, sh = sheets[depth], o = sh.getContext('2d'), ga = x.globalAlpha;
  o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; o.clearRect(0, 0, 1920, 1080); x = o; depth++; const n = TX.length;
  x.save(); x.setTransform(main.getTransform()); f(); x.restore(); depth--; x = main; TX.slice(n).forEach(z => { z.a *= a * ga });
  on(() => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha *= a; x.drawImage(sh, 0, 0) });
}
function txt(s, px, py, size, o = {}) {
  const { w = 700, col = NAVY, al = 'left', a = 1, ls = 0 } = o; let W = 0;
  on(() => {
    x.globalAlpha *= a; x.font = `${w} ${size}px Inter`; x.fillStyle = col; x.textAlign = al; x.letterSpacing = ls + 'px';
    W = x.measureText(s).width; if (x.globalAlpha < .01) return;
    x.fillText(s, px, py);
    const m = x.getTransform(), l = px - (al === 'center' ? W / 2 : al === 'right' ? W : 0), p = (u, v) => [m.a * u + m.c * v + m.e, m.b * u + m.d * v + m.f];
    const q = [p(l, py - size * .74), p(l + W, py - size * .74), p(l, py + size * .2), p(l + W, py + size * .2)];
    TX.push({ s, a: x.globalAlpha, size: size * Math.hypot(m.a, m.b), x0: Math.min(...q.map(z => z[0])), x1: Math.max(...q.map(z => z[0])), y0: Math.min(...q.map(z => z[1])), y1: Math.max(...q.map(z => z[1])) });
  });
  return W;
}
function circ(cx, cy, r, fill, stroke, lw = 5) { x.beginPath(); x.arc(cx, cy, r, 0, TAU); if (fill) { x.fillStyle = fill; x.fill() } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke() } }
function ell(cx, cy, rx, ry, fill, stroke, lw = 5) { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, TAU); if (fill) { x.fillStyle = fill; x.fill() } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke() } }
function box(a, b, w, h, r, fill, stroke, lw = 4) { x.beginPath(); x.roundRect(a, b, w, h, r); if (fill) { x.fillStyle = fill; x.fill() } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke() } }
function line(p, col = NAVY, lw = 5, dash) { on(() => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; if (dash) x.setLineDash(dash); x.stroke() }) }
function part(p, u, col, lw) {   // the first part u of a bent line
  const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let left = L.reduce((a, b) => a + b, 0) * u; const out = [p[0]];
  for (let i = 0; i < L.length && left > 0; i++) { const v = Math.min(1, left / L[i]); out.push([lp(p[i][0], p[i + 1][0], v), lp(p[i][1], p[i + 1][1], v)]); left -= L[i] }
  if (u > 0) line(out, col, lw);
}
function arrow(x0, y0, x1, y1, col, lw = 9, head = 22) { const d = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); on(() => { x.translate(x1, y1); x.rotate(d); line([[-L, 0], [-lw * .7, 0]], col, lw); line([[-head, -head * .8], [0, 0], [-head, head * .8]], col, lw) }) }
function tick(cx, cy, r, a, col = NAVY) { if (a > 0) on(() => { x.translate(cx, cy); x.scale(back(a), back(a)); circ(0, 0, r, col); line([[-r * .42, r * .04], [-r * .1, r * .36], [r * .46, -r * .32]], WHITE, r * .19) }) }
function cross(cx, cy, r, a) { if (a > 0) on(() => { x.translate(cx, cy); x.scale(back(a), back(a)); circ(0, 0, r, RED); line([[-r * .36, -r * .36], [r * .36, r * .36]], WHITE, r * .2); line([[r * .36, -r * .36], [-r * .36, r * .36]], WHITE, r * .2) }) }
function dim(x0, x1, y, col, lw = 6) { const h = 17; for (const [a, b] of [[x0, 1], [x1, -1]]) { line([[a, y - 24], [a, y + 24]], col, lw - 1); line([[a + b * h * 1.2, y - h], [a + b * 4, y], [a + b * h * 1.2, y + h]], col, lw) } line([[x0 + 6, y], [x1 - 6, y]], col, lw) }
const mix = (a, b, u) => { const p = q => [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lp(v, B[i], u))).join(',')})` };

/* ---------- the marking: six parts, laid out once on the flat strip ---------- */
const PARTS = [['MAKER'], ['B16.5'], ['6'], ['300'], ['A105N'], ['HEAT\u20024C217']], FS = 70, STRIP = { x0: 90, x1: 1830, y0: 214, y1: 356 }, BASE = 310;
let LAY = [];
function layout() {
  x.font = `800 ${FS}px Inter`; x.letterSpacing = '0px'; const w = PARTS.map(([s]) => x.measureText(s).width), pad = 52, gap = (STRIP.x1 - STRIP.x0 - 2 * pad - w.reduce((a, b) => a + b, 0)) / (PARTS.length - 1); let px = STRIP.x0 + pad;
  LAY = PARTS.map(([s], i) => { const r = { s, x: px, w: w[i], ch: [] }; let q = 0; for (let k = 0; k < s.length; k++) { const e = x.measureText(s.slice(0, k + 1)).width; r.ch.push([s[k], px + q]); q = e } px += w[i] + gap; return r });
}
function strip(sel, a = 1) {   // sel = weight of the frame around each part, 0 to 1
  on(() => {
    x.globalAlpha *= a; const g = x.createLinearGradient(0, STRIP.y0, 0, STRIP.y1); g.addColorStop(0, '#E4EAF1'); g.addColorStop(.5, S300); g.addColorStop(1, '#B4C0CF');
    box(STRIP.x0, STRIP.y0, STRIP.x1 - STRIP.x0, STRIP.y1 - STRIP.y0, 14, g, NAVY, 5); const any = Math.max(...sel);
    LAY.forEach((p, i) => { const red = i === 5, v = sel[i]; if (v > 0) on(() => { x.globalAlpha *= v; box(p.x - 26, BASE - 79, p.w + 52, 108, 14, WHITE, red ? RED : NAVY, 8) }); txt(p.s, p.x, BASE, FS, { w: 800, col: v > .5 && red ? RED : mix(NAVY, S500, any * (1 - v)) }) });
  });
}

/* ---------- the flange lying on its face, seen from above at an angle. Rim text follows the curve ---------- */
const KY = .36, H = 36.6 / 320 * 2;                       // squash of the circles, rim height per radius
function persp(cx, cy, R, o = {}) {
  const { hot = 0, text = 1, a = 1, rest = 1 } = o, h = R * H * 1.02, ry = R * KY, k = R / 160, up = 62 * k * .94;
  const c1 = mix('#F1F5F9', '#FFE3B8', hot), c2 = mix('#CBD5E1', '#FB923C', hot), c3 = mix('#8D9BAE', '#C2410C', hot), top = mix('#E9EEF4', '#FDBA74', hot);
  on(() => {
    x.globalAlpha *= a;
    on(() => { x.globalAlpha *= rest; ell(cx, cy + h + ry * .1, R * 1.04, ry * 1.05, 'rgba(15,23,42,.10)') });
    const g = x.createLinearGradient(cx - R, 0, cx + R, 0); g.addColorStop(0, c3); g.addColorStop(.22, c2); g.addColorStop(.5, c1); g.addColorStop(.78, c2); g.addColorStop(1, c3);
    x.beginPath(); x.moveTo(cx - R, cy); x.lineTo(cx - R, cy + h); x.ellipse(cx, cy + h, R, ry, 0, Math.PI, 0, true); x.lineTo(cx + R, cy); x.ellipse(cx, cy, R, ry, 0, 0, Math.PI); x.closePath(); x.fillStyle = g; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 5; x.stroke();
    on(() => {
      x.globalAlpha *= rest; ell(cx, cy, R, ry, top, NAVY, 5);
      for (let i = 0; i < 12; i++) { const q = (15 + 30 * i) * DEG; ell(cx + 134.95 * k * Math.sin(q), cy - 134.95 * k * KY * Math.cos(q), 11.1 * k, 11.1 * k * KY * 1.08, S700, NAVY, 3) }
      const rb = 103 * k, rt = 84.15 * k, ty = cy - up, G = x.createLinearGradient(cx - rb, 0, cx + rb, 0); G.addColorStop(0, c3); G.addColorStop(.3, c2); G.addColorStop(.52, c1); G.addColorStop(1, c3);
      x.beginPath(); x.moveTo(cx - rt, ty); x.quadraticCurveTo(cx - rt * 1.02, cy - up * .35, cx - rb, cy); x.ellipse(cx, cy, rb, rb * KY, 0, Math.PI, 0, true); x.quadraticCurveTo(cx + rt * 1.02, cy - up * .35, cx + rt, ty); x.closePath(); x.fillStyle = G; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 4.5; x.stroke();
      ell(cx, ty, rt, rt * KY, top, NAVY, 4.5); ell(cx, ty, 77 * k, 77 * k * KY, S700, NAVY, 4);
    });
    if (text) rimText(cx, cy, R, 0, text);
  });
}
function rimText(cx, cy, R, u, a = 1) {                   // u: 0 = on the curved rim, 1 = on the flat strip
  const h = R * H * 1.02, S1 = 960, L1 = (STRIP.x1 - STRIP.x0) / 2 - 52, k = 1.06 * R / L1;
  on(() => {
    x.globalAlpha *= a; x.font = `800 ${FS}px Inter`; x.letterSpacing = '0px'; x.textAlign = 'left'; const m0 = x.getTransform();
    LAY.forEach((p, i) => p.ch.forEach(([c, px]) => {
      const s = px - S1, q = s * k / R, X = cx + R * Math.sin(q), Y = cy + R * KY * Math.cos(q) + h * .5 + FS * k * .36;
      on(() => { x.transform(lp(k * Math.cos(q), 1, u), lp(-k * KY * Math.sin(q), 0, u), 0, lp(k, 1, u), lp(X, px, u), lp(Y, BASE, u)); x.fillStyle = NAVY; x.fillText(c, 0, 0) });
    }));
    x.setTransform(m0);
  });
}
function rimBand(cx, cy, R, u) {                          // the rim itself rolling out flat
  const h = R * H * 1.02, N = 60, top = [], bot = [], c = (STRIP.x1 - STRIP.x0) / 2;
  for (let i = 0; i <= N; i++) { const q = i / N * 2 - 1, th = q * Math.PI / 2, X = lp(cx + R * Math.sin(th), 960 + q * c, u), Y = cy + R * KY * Math.cos(th); top.push([X, lp(Y, STRIP.y0, u)]); bot.push([X, lp(Y + h, STRIP.y1, u)]) }
  x.beginPath(); top.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); bot.reverse().forEach(([a, b]) => x.lineTo(a, b)); x.closePath();
  const l = lp(cx - R, 90, u), r = lp(cx + R, 1830, u), g = x.createLinearGradient(l, 0, r, 0), e = mix('#8D9BAE', '#CBD5E1', u); g.addColorStop(0, e); g.addColorStop(.25, S300); g.addColorStop(.5, mix('#F1F5F9', '#CBD5E1', u)); g.addColorStop(.75, S300); g.addColorStop(1, e);
  x.fillStyle = g; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 5; x.lineJoin = 'round'; x.stroke();
}

/* ---------- the flange seen from the front ---------- */
function front(cx, cy, k, f, o = {}) {                    // f: [across, bolt circle, holes]
  const { holes = 1, bc = 0, pipe = 0, dimHole = 0 } = o, R = f[0] / 2 * k, g = x.createLinearGradient(cx - R, cy - R, cx + R, cy + R); g.addColorStop(0, '#F4F7FA'); g.addColorStop(1, S300);
  circ(cx, cy, R, g, NAVY, 5); circ(cx, cy, 216 / 2 * k, S50, S400, 3); for (let r = 86; r < 105; r += 5) circ(cx, cy, r * k, null, S200, 2);
  if (pipe > 0) on(() => { x.globalAlpha *= pipe; circ(cx, cy, 168.3 / 2 * k, BLUE, NAVY, 4) }); circ(cx, cy, 77 * k, pipe > .5 ? FLUID : S700, NAVY, 4);
  if (bc > 0) on(() => { x.globalAlpha *= bc; x.setLineDash([22, 13]); circ(cx, cy, f[1] / 2 * k, null, NAVY, 5) });
  for (let i = 0; i < f[2]; i++) { const v = cl(holes * f[2] - i); if (v <= 0) continue; const q = (180 / f[2] + 360 / f[2] * i) * DEG, z = back(v); circ(cx + f[1] / 2 * k * Math.sin(q), cy - f[1] / 2 * k * Math.cos(q), 11.1 * k * z, dimHole ? S400 : NAVY, NAVY, 3) }
}
const C150 = [280, 241.3, 8], C300 = [320, 269.9, 12];

/* ---------- small pictures ---------- */
function ladle(px, py, k, tilt) {                         // steel ladle, pouring from its left lip
  on(() => {
    x.translate(px, py); x.scale(k, k); x.rotate(-tilt * DEG);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(210, 0); x.lineTo(186, 190); x.quadraticCurveTo(105, 214, 24, 190); x.closePath(); x.fillStyle = S600; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 5; x.lineJoin = 'round'; x.stroke();
    ell(105, 0, 105, 20, '#FDBA74', NAVY, 5); line([[14, 100], [196, 100]], S400, 8); circ(105, 100, 17, S400, NAVY, 4);
  });
}
function miniFlange(cx, cy, R, a, tag) { if (a > 0) on(() => { x.globalAlpha *= cl(a * 1.5); x.translate(0, (1 - ou(a)) * -46); persp(cx, cy, R, { text: 0 }); if (tag > 0) txt('4C217', cx, cy + R * .98, 44, { w: 800, col: RED, al: 'center', a: tag }) }) }
function sheet(px, py, w, h, rows, o = {}) {              // a certificate. rows: [name, value, colour]
  box(px + 12, py + 14, w, h, 18, 'rgba(15,23,42,.09)'); box(px, py, w, h, 18, WHITE, NAVY, 5); on(() => { x.beginPath(); x.roundRect(px, py, w, 104, [18, 18, 0, 0]); x.fillStyle = NAVY; x.fill() });
  txt(o.title || 'Certificate 3.1', px + 40, py + 71, 54, { w: 800, col: WHITE });
  rows.forEach(([n, v, col, bg], i) => { const y = py + 104 + i * o.rh; if (bg > 0) on(() => { x.globalAlpha *= bg; x.fillStyle = '#FDECEC'; x.fillRect(px + 3, y + 3, w - 6, o.rh - 4) }); if (i) line([[px + 34, y], [px + w - 34, y]], S200, 3); txt(n, px + 40, y + o.rh * .64, 46, { w: 600, col: S600 }); if (typeof v === 'function') v(px + w - 40, y); else if (v) txt(v, px + w - 40, y + o.rh * .65, 54, { w: 800, col: col || NAVY, al: 'right' }) });
}
const wave = (px, py, w, col, seed) => { x.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; x[i ? 'lineTo' : 'moveTo'](px + u * w, py + Math.sin(u * 12 + seed) * 7) } x.strokeStyle = col; x.lineWidth = 9; x.lineCap = 'round'; x.stroke() };

/* ---------- words ---------- */
function head(lines, o = {}) { const { y = 420, size = 72, lead = 92, a = 1, dy = 0, col = NAVY, px = 90 } = o; lines.forEach((ln, i) => txt(ln, px, y + i * lead + dy, size, { w: 800, col, a, ls: -1 })) }
function drawLogo(px, py, h, a = 1) { on(() => { x.globalAlpha *= a; x.imageSmoothingQuality = 'high'; x.drawImage(logo, 85, 113, 230, 174, px, py, h * 230 / 174, h) }) }
const ITEMS = [
  { a: 7, title: 'Who made it', col: NAVY, lines: ['The maker\u2019s name', 'or mark'] },
  { a: 10.4, title: 'The standard', col: NAVY, lines: ['ASME B16.5 fixes', 'the bolt holes', 'and the sizes'] },
  { a: 14, title: 'The pipe size', col: NAVY, lines: ['NPS 6 is the pipe,', 'not the width', 'of the flange'] },
  { a: 17.8, title: 'The class', col: NAVY, lines: ['Class 300 is', 'not 300 psi.', 'In A105 it holds', '51.1 bar at 38 \u00b0C'] },
  { a: 22.2, title: 'The steel', col: NAVY, lines: ['A105 is forged', 'carbon steel.', 'N: normalised'] },
  { a: 26, title: 'The heat number', col: RED, lines: ['One melt of steel,', 'many flanges'] },
];
const T_CERT = 30.4, T_WRONG = 39, T_LIST = 46.4, T_END = 54.2;
const selAt = t => ITEMS.map((it, i) => { const b = i < 5 ? ITEMS[i + 1].a : T_CERT; let v = win(t, it.a + (i ? .05 : .2), b + .12, .3, .3); if (i === 5) v = Math.max(v, win(t, T_CERT - .35, T_WRONG + .1, .3, .3)); if (i === 4) v = Math.max(v, win(t, T_CERT + 3.4, T_WRONG + .1, .3, .3)); return v });

/* ---------- the frame ---------- */
const PX = 1340, PY = 560, PR = 430;
function draw(t) {
  TX = []; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = WHITE; x.fillRect(0, 0, 1920, 1080); if (!LAY.length) layout();
  // 1 title
  if (t < 4.6) { const a = 1 - sg(t, 4.1, 4.5), b = sg(t, .5, 1); head(['How to read', 'the marking', 'on a flange'], { y: 430, size: 108, lead: 126, a }); txt('And match it to', 90, 790 + slide(b), 56, { w: 600, col: S600, a: a * b }); txt('the certificate', 90, 860 + slide(b), 56, { w: 600, col: S600, a: a * b }) }
  // 2 the rim rolls out into a strip
  if (t < 6.9) {
    const u = io(sg(t, 4.5, 6.4)), rest = 1 - sg(t, 4.3, 4.9);
    if (rest > 0) persp(PX, PY, PR, { text: 0, rest }); if (t > 4.3) rimBand(PX, PY, PR, u); if (t < 6.85) rimText(PX, PY, PR, u);
    if (t < 4.4) { const a = win(t, 1.6, 4.3, .4, .3); if (a > 0) on(() => { x.globalAlpha *= a; const q = 6 * Math.sin(t * 5); arrow(PX, 980, PX, PY + PR * KY + PR * H + 34 + q, RED, 11, 26); txt('Look on the rim', PX, 1040, 54, { w: 800, col: RED, al: 'center' }) }) }
  }
  if (t >= 6.85 && t < T_LIST + .4) layer(1 - sg(t, T_WRONG - .1, T_WRONG + .3), () => strip(selAt(t)));
  // 3 the six parts
  ITEMS.forEach((it, i) => {
    const b = i < 5 ? ITEMS[i + 1].a : T_CERT; if (t < it.a || t > b) return; const a = win(t, it.a + (i ? .1 : .2), b, .4, .22), v = sg(t, it.a + .5, it.a + .9), o = 1 - sg(t, b - .22, b);
    head([it.title], { y: 520, size: 88, a, dy: slide(a), col: it.col }); it.lines.forEach((l, n) => txt(l, 90, 632 + n * 78 + slide(v), 58, { w: 600, col: S600, a: Math.min(v, o) }));
    layer(a, () => {
      const s = t - it.a, cx = i === 2 ? 1290 : 1400, cy = 730;
      if (i === 0) { persp(cx, 650, 390, {}); const q = 6 * Math.sin(t * 5); on(() => { x.globalAlpha *= sg(s, .6, .9); arrow(cx - 330, 1000, cx - 286, 868 + q, NAVY, 11, 26) }) }
      if (i === 1) front(cx, cy, 1.86, C300, { holes: sg(s, .5, 2.1), bc: sg(s, .3, .7) });
      if (i === 2) { front(cx, 640, 1.42, C300, { pipe: sg(s, .3, .7), dimHole: 1 }); const g = sg(s, .9, 1.3), w = sg(s, 1.7, 2.1), r = 84.15 * 1.42, R = 160 * 1.42; on(() => { x.globalAlpha *= g; line([[cx - r, 640], [cx - r, 912]], BLUE, 3, [10, 9]); line([[cx + r, 640], [cx + r, 912]], BLUE, 3, [10, 9]); dim(cx - r, cx + r, 912, BLUE); txt('168.3 mm', cx + R + 40, 930, 56, { w: 800, col: BLUE }) }); on(() => { x.globalAlpha *= w; line([[cx - R, 640], [cx - R, 1004]], S500, 3, [10, 9]); line([[cx + R, 640], [cx + R, 1004]], S500, 3, [10, 9]); dim(cx - R, cx + R, 1004, S600); txt('320 mm', cx + R + 40, 1022, 56, { w: 800, col: S600 }) }) }
      if (i === 3) { const g = sg(s, .5, 1.3), w = sg(s, 1.2, 2.2); on(() => { front(1090, 690, 1.24, C150, { holes: g }); txt('Class 150', 1090, 958, 54, { w: 800, al: 'center', col: S600, a: g }); txt('8 holes', 1090, 1026, 54, { w: 600, al: 'center', col: S600, a: g }) }); on(() => { front(1560, 690, 1.24, C300, { holes: w }); txt('Class 300', 1560, 958, 54, { w: 800, al: 'center', a: w }); txt('12 holes', 1560, 1026, 54, { w: 600, al: 'center', a: w }) }) }
      if (i === 4) { const hot = 1 - io(sg(s, 1, 3.1)); persp(cx, 690, 350, { hot, text: 0 }); if (hot > .02) for (let n = 0; n < 3; n++) on(() => { x.globalAlpha *= hot * .8; x.translate(cx - 120 + n * 120, 0); x.rotate(0); on(() => { x.translate(0, 470); x.rotate(-90 * DEG); wave(-40, 0, 105, '#FB923C', t * 5 + n) }) }); txt('Heated, then cooled in air', cx, 1030, 52, { w: 700, al: 'center', col: S600, a: sg(s, .7, 1.1) }) }
      if (i === 5) {
        const p = sg(s, .5, 1), stop = sg(s, 2.6, 3); ladle(1390, 486, .92, lp(0, 24, io(p)) * (1 - io(stop))); if (p > .8 && stop < .5) line([[1396, 516], [1386, 551], [1384, 690]], '#FB923C', 15 * Math.min(1, (p - .8) * 5) * (1 - stop * 2) + 1);
        [1080, 1384, 1688].forEach((q, n) => miniFlange(q, 822, 125, sg(s, 1.2 + n * .45, 1.65 + n * .45), sg(s, 1.7 + n * .45, 2 + n * .45)));
      }
    });
  });
  // 4 the certificate belongs to the flange
  if (t > T_CERT && t < T_WRONG) {
    const s = t - T_CERT, o = 1 - sg(t, T_WRONG - .25, T_WRONG), inn = io(sg(s, .1, .9)), X = lp(1960, 980, inn), Y = 450, rh = 112, w = 850, g1 = sg(s, 1.3, 2.1), k1 = sg(s, 2.2, 2.6), g2 = sg(s, 3.9, 4.7), k2 = sg(s, 4.8, 5.2), e = sg(s, 5.8, 6.2);
    layer(o, () => {
      sheet(X, Y, w, 104 + 4 * rh, [['Heat number', '4C217', RED, k1], ['Grade', 'A105N'], ['Chemistry', 'C, Mn, P, S, Si'], ['Strength', 'Yield, tensile']], { rh });
      const h = LAY[5], a = LAY[4], hy = Y + 104 + rh * .5, gy = hy + rh;
      if (g1 > 0) part([[h.x + h.w - 40, STRIP.y1 - 12], [h.x + h.w - 40, 410], [1880, 410], [1880, hy], [1838, hy]], g1, RED, 8);
      if (g2 > 0) part([[a.x + a.w / 2, STRIP.y1 - 12], [a.x + a.w / 2, 410], [930, 410], [930, gy], [974, gy]], g2, NAVY, 8);
      const L = [sg(s, 1, 1.4), sg(s, 3.5, 3.9)]; txt('Same heat', 90, 520 + slide(L[0]), 72, { w: 800, a: L[0], ls: -1 }); txt('number?', 90, 600 + slide(L[0]), 72, { w: 800, a: L[0], ls: -1 }); tick(500, 577, 40, k1); txt('Same grade?', 90, 726 + slide(L[1]), 72, { w: 800, a: L[1], ls: -1 }); tick(622, 702, 40, k2);
      txt('The certificate belongs', 90, 868 + slide(e), 62, { w: 700, col: RED, a: e, ls: -1 }); txt('to this flange.', 90, 944 + slide(e), 62, { w: 700, col: RED, a: e, ls: -1 });
    });
  }
  // 5 one that does not match
  if (t > T_WRONG && t < T_LIST) {
    const s = t - T_WRONG, o = 1 - sg(t, T_LIST - .25, T_LIST), a = sg(s, .2, .6), b = sg(s, .9, 1.3), c = sg(s, 1.7, 2.1), d = sg(s, 3.6, 4), z = sg(s, 1.5, 1.9);
    layer(o, () => {
      const card = (y, name, digits, v) => on(() => { x.globalAlpha *= v; x.translate(0, slide(v)); box(960, y, 870, 268, 20, WHITE, NAVY, 5); txt(name, 1006, y + 74, 50, { w: 600, col: S600 }); on(() => { x.font = '800 150px Inter'; x.letterSpacing = '2px'; const w1 = x.measureText('4C2').width; if (z > 0) on(() => { x.globalAlpha *= z; const w2 = x.measureText(digits).width; box(1009 + w1, y + 98, w2 + 10, 144, 14, '#FDECEC', RED, 6) }); txt('4C2', 1006, y + 222, 150, { w: 800, ls: 2 }); txt(digits, 1012 + w1, y + 222, 150, { w: 800, ls: 2, col: z > .5 ? RED : NAVY }) }) });
      card(330, 'On the flange', '17', a); card(660, 'On the certificate', '71', b); cross(1700, 628, 66, z);
      txt('Two digits', 90, 440 + slide(c), 92, { w: 800, a: c, ls: -1 }); txt('swapped:', 90, 544 + slide(c), 92, { w: 800, a: c, ls: -1 }); txt('not a match', 90, 648 + slide(c), 92, { w: 800, a: c, col: RED, ls: -1 });
      txt('Ask the supplier', 90, 806 + slide(d), 62, { w: 700, a: d }); txt('before you fit it.', 90, 884 + slide(d), 62, { w: 700, a: d });
    });
  }
  // 6 at the gate
  if (t > T_LIST && t < T_END) {
    const s = t - T_LIST, o = 1 - sg(t, T_END - .25, T_END), a = sg(s, .15, .55);
    layer(o, () => {
      txt('When the goods arrive', 90, 330 + slide(a), 92, { w: 800, a, ls: -1 });
      ['Open one crate of each size', 'Read the stamp', 'Match it to the certificate', 'Do it before sizes get mixed'].forEach((l, i) => { const v = sg(s, .9 + i * 1.1, 1.3 + i * 1.1), y = 490 + i * 138; tick(134, y - 22, 42, v); txt(l, 210, y + slide(v), 64, { w: 700, a: v }) });
      // an open crate with a stack of flanges
      on(() => { x.globalAlpha *= a; const cx = 1500, by = 960; for (let i = 0; i < 4; i++) persp(cx, by - 108 - i * 62, 250, { text: 0 }); for (let i = 0; i < 3; i++) box(cx - 320, by - 94 + i * 50, 640, 42, 5, i % 2 ? '#D9BE94' : '#E4CBA3', '#7C5A2B', 4); for (const q of [-300, 262]) box(cx + q, by - 176, 38, 240, 5, '#CBA976', '#7C5A2B', 4) });
    });
  }
  // 7 end card
  if (t > T_END) { const s = t - T_END, a = sg(s, .1, .6), b = sg(s, .8, 1.3), c = sg(s, 1.6, 2.1); layer(a, () => persp(1360, 560, 410)); head(['Buying flanges', 'in bulk?'], { y: 356, size: 104, lead: 116, a, dy: slide(a) }); txt('Send size, class,', 90, 606 + slide(b), 62, { w: 600, a: b }); txt('material and quantity.', 90, 682 + slide(b), 62, { w: 600, a: b }); txt('Get a written quote at', 90, 822 + slide(c), 62, { w: 600, a: c }); txt('remaxforge.com', 90, 928 + slide(c), 104, { w: 800, col: RED, a: c, ls: -1 }) }
  // small line under the parts: the marking is an example
  if (t > 6.9 && t < T_CERT) txt('Example. The order differs from maker to maker.', 1830, 176, 46, { w: 500, col: S600, al: 'right', a: win(t, 7, T_CERT) });
  drawLogo(90, 44, 124);
  return TX;
}
function thumb() {   // drawn at 1920 x 1080, saved at 1280 x 720
  TX = []; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = WHITE; x.fillRect(0, 0, 1920, 1080); if (!LAY.length) layout();
  persp(1350, 560, 460); head(['How to read', 'the marking', 'on a flange'], { y: 440, size: 116, lead: 136 }); txt('6 parts, 60 seconds', 90, 850, 64, { w: 700, col: RED }); drawLogo(90, 60, 170); return TX;
}
window.ready = (async () => { logo.src = window.LOGO || 'logo.png'; await logo.decode(); await Promise.all(['500', '600', '700', '800'].map(w => document.fonts.load(`${w} 60px Inter`))); })();
