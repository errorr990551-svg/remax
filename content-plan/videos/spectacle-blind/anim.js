// How to swing a spectacle blind. Everything is a pure function of time t (seconds), so any frame can be drawn on its own.
// Real 6 inch Class 150 proportions in mm: flange 279.4, bolt circle 241.3, 8 studs, disc and ring 219, centre to centre 241.3, pipe 168.3.
const cv = document.getElementById('c'); let x = cv.getContext('2d');
const NAVY = '#0F172A', RED = '#D71920', BLUE = '#0284C7', FLUID = '#CFEAFB', WHITE = '#FFFFFF';
const S50 = '#F8FAFC', S100 = '#F1F5F9', S200 = '#E2E8F0', S300 = '#CBD5E1', S400 = '#94A3B8', S500 = '#64748B', S600 = '#475569', S700 = '#334155';
const K = 1.8, JX = 1320, JY = 700, DEG = Math.PI / 180, TAU = Math.PI * 2;
const R_BC = 241.3 / 2, R_FL = 279.4 / 2, R_PL = 219 / 2, R_BORE = 77, R_PIPE = 168.3 / 2, R_RF = 215.9 / 2, R_HUB = 96, TILT = 22.5;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sg = (t, a, b) => cl((t - a) / (b - a));
const io = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, ou = u => 1 - Math.pow(1 - u, 3), ss = (a, b, u) => { const v = sg(u, a, b); return v * v * (3 - 2 * v) };
const back = u => { const c1 = 1.70158, c3 = c1 + 1; return u <= 0 ? 0 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2) };
const lp = (a, b, u) => a + (b - a) * u;
const win = (t, a, b, i = .35, o = .25) => Math.min(sg(t, a, a + i), 1 - sg(t, b - o, b));
const logo = new Image();
let TX = [];   // every text drawn in this frame, for the automatic checks

function on(f) { x.save(); f(); x.restore() }
const sheets = []; let depth = 0;
function layer(a, f) {
  if (a <= .004) return; if (a > .996) return on(f);
  if (!sheets[depth]) { const q = document.createElement('canvas'); q.width = 1920; q.height = 1080; sheets[depth] = q } const main = x, sh = sheets[depth], o = sh.getContext('2d');
  o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; o.clearRect(0, 0, 1920, 1080); x = o; depth++; x.save(); x.setTransform(main.getTransform()); f(); x.restore(); depth--; x = main;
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
function ringPath(cx, cy, r1, r2) { x.beginPath(); x.moveTo(cx + r1, cy); x.arc(cx, cy, r1, 0, TAU); x.closePath(); x.moveTo(cx + r2, cy); x.arc(cx, cy, r2, 0, TAU, true); x.closePath() }
function box(a, b, w, h, r, fill, stroke, lw = 4) { x.beginPath(); x.roundRect(a, b, w, h, r); if (fill) { x.fillStyle = fill; x.fill() } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke() } }
function poly(p, fill, stroke, lw = 4) { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (fill) { x.fillStyle = fill; x.fill() } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.lineJoin = 'round'; x.stroke() } }
function line(p, col = NAVY, lw = 5, dash) { on(() => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; if (dash) x.setLineDash(dash); x.stroke() }) }
function arrow(px, py, len, dir, col, lw = 14, head = 26) { on(() => { x.translate(px, py); x.rotate(dir * DEG); line([[-len, 0], [-lw * .8, 0]], col, lw); line([[-head, -head], [0, 0], [-head, head]], col, lw) }) }
function tick(cx, cy, r, a) { on(() => { x.translate(cx, cy); x.scale(back(a), back(a)); circ(0, 0, r, NAVY); line([[-r * .42, r * .04], [-r * .1, r * .36], [r * .46, -r * .32]], WHITE, r * .19) }) }

/* ---------- the plate, seen from the end of the pipe. a = direction of the solid disc, clockwise from the top ---------- */
function plate(px, py, k, aDeg) {
  on(() => {
    x.translate(px, py); x.rotate(aDeg * DEG); x.scale(k, k);
    const lw = 5 / 1.8, sh = (cx, cy, r, c0, c1, c2) => { const an = -aDeg * DEG - Math.PI * .75, dx = Math.cos(an) * r, dy = Math.sin(an) * r, g = x.createLinearGradient(cx + dx, cy + dy, cx - dx, cy - dy); g.addColorStop(0, c0); g.addColorStop(.55, c1); g.addColorStop(1, c2); return g };
    x.lineWidth = lw * 2; x.strokeStyle = NAVY; x.lineJoin = 'round';
    x.beginPath(); x.rect(-38, -26, 76, 52); x.stroke(); x.beginPath(); x.arc(0, -R_BC, R_PL, 0, TAU); x.stroke();
    ringPath(0, R_BC, R_PL, R_BORE); x.stroke();
    x.beginPath(); x.rect(-38, -26, 76, 52); x.moveTo(11.1, 0); x.arc(0, 0, 11.1, 0, TAU, true); x.fillStyle = sh(0, 0, 40, '#D5DDE7', '#B9C4D2', '#A9B6C6'); x.fill('evenodd');
    x.beginPath(); x.arc(0, -R_BC, R_PL, 0, TAU); x.fillStyle = sh(0, -R_BC, R_PL, '#E5353C', RED, '#B8141B'); x.fill();
    ringPath(0, R_BC, R_PL, R_BORE); x.fillStyle = sh(0, R_BC, R_PL, '#EEF2F7', S300, '#A9B6C6'); x.fill('evenodd');
    circ(0, R_BC, R_BORE, null, NAVY, lw); circ(0, 0, 10.6, WHITE, NAVY, lw * .8);
  });
}
const G1 = 84, G2 = 99, OLD = '#8593A6';
function gasketRing(cx, cy, k, a, col) { on(() => { x.globalAlpha *= a; ringPath(cx, cy, G2 * k, G1 * k); x.fillStyle = col; x.fill('evenodd'); for (const r of [87.7, 91.5, 95.3]) circ(cx, cy, r * k, null, 'rgba(255,255,255,.5)', 2); circ(cx, cy, G2 * k, null, NAVY, 3.5); circ(cx, cy, G1 * k, null, NAVY, 3.5) }) }
const studPos = (i, r = R_BC) => { const an = (TILT + 45 * i) * DEG; return [JX + r * K * Math.sin(an), JY - r * K * Math.cos(an)] };
function nut(cx, cy, k, rot, tight, num) {
  on(() => {
    x.translate(cx, cy); x.rotate(rot * DEG); const r = 18.4 * k; x.beginPath(); for (let i = 0; i < 6; i++) { const an = i * 60 * DEG; x.lineTo(r * Math.cos(an), r * Math.sin(an)) } x.closePath();
    x.fillStyle = tight > .5 ? S700 : WHITE; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 4.5; x.lineJoin = 'round'; x.stroke();
    circ(0, 0, 9.5 * k, tight > .5 ? S400 : S300, NAVY, 3.5);
    if (num) { x.rotate(-rot * DEG); circ(0, 0, 14.4 * k, S700); txt(String(num), 0, 14, 40, { w: 800, col: WHITE, al: 'center' }) }
  });
}
function rearFlange(boreFill, a = 1) {
  on(() => {
    x.globalAlpha *= a; const g = x.createLinearGradient(JX - 250, JY - 250, JX + 250, JY + 250); g.addColorStop(0, '#F4F7FA'); g.addColorStop(1, S300);
    circ(JX, JY, R_FL * K, g, NAVY, 5); circ(JX, JY, R_RF * K, S50, S400, 3); for (let r = 84; r < 106; r += 5) circ(JX, JY, r * K, null, S200, 2);
    circ(JX, JY, R_BORE * K, boreFill, NAVY, 5);
    for (let i = 0; i < 8; i++) { const [a, b] = studPos(i); circ(a, b, 11.1 * K, WHITE, NAVY, 3.5) }
  });
}
function darkBore() { const g = x.createRadialGradient(JX, JY, 10, JX, JY, R_BORE * K); g.addColorStop(0, '#0B1120'); g.addColorStop(1, S600); return g }
function person(cx, cy, s, a) {
  on(() => {
    x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = NAVY;
    x.beginPath(); x.arc(0, -62, 24, 0, TAU); x.fill();                                          // head
    x.beginPath(); x.arc(0, -68, 31, Math.PI, 0); x.closePath(); x.fill(); x.beginPath(); x.roundRect(-39, -71, 78, 9, 4); x.fill();   // hard hat
    x.beginPath(); x.moveTo(-46, 66); x.lineTo(-46, 6); x.quadraticCurveTo(-46, -30, -14, -30); x.lineTo(14, -30); x.quadraticCurveTo(46, -30, 46, 6); x.lineTo(46, 66); x.closePath(); x.fill();
  });
}
function gauge(cx, cy, r, u, a = 1) {   // u: 0 = no pressure, 1 = full
  on(() => {
    x.globalAlpha *= a; circ(cx, cy, r, WHITE, NAVY, 5); x.lineCap = 'butt';
    x.beginPath(); x.arc(cx, cy, r * .74, 135 * DEG, (135 + 270) * DEG); x.strokeStyle = S300; x.lineWidth = r * .14; x.stroke();
    if (u > .005) { x.beginPath(); x.arc(cx, cy, r * .74, 135 * DEG, (135 + 270 * u) * DEG); x.strokeStyle = BLUE; x.stroke() }
    const an = (135 + 270 * u) * DEG; line([[cx, cy], [cx + Math.cos(an) * r * .6, cy + Math.sin(an) * r * .6]], NAVY, r * .1); circ(cx, cy, r * .12, NAVY);
  });
}

/* ---------- end view ---------- */
function endView(s) {
  if (s.flange) { rearFlange(s.bore || darkBore(), s.flange) }
  if (s.backGasket) gasketRing(JX + s.backGasket.dx, JY + s.backGasket.dy, K * (s.backGasket.z || 1), s.backGasket.a, s.backGasket.col || OLD);
  const [px, py] = studPos(0); plate(s.px ?? px, s.py ?? py, s.k ?? K, s.ang);
  if (s.frontGasket) gasketRing(JX + s.frontGasket.dx, JY + s.frontGasket.dy, K * (s.frontGasket.z || 1), s.frontGasket.a, s.frontGasket.col || OLD);
  if (s.cross) s.cross();
  if (s.studs) s.studs.forEach((d, i) => {
    if (d.p <= 0) return; const out = (1 - d.p) * 46, [a, b] = studPos(i, R_BC + out);
    on(() => { x.globalAlpha *= cl(d.p * 1.4); x.translate(a, b); const z = 1 + (1 - d.p) * .5; x.scale(z, z); nut(0, 0, K, d.rot || 0, d.tight ? 1 : 0, d.num) });
    if (d.spin) on(() => { x.globalAlpha *= d.spin.a; const [c, e] = studPos(i), r = 26 * K; x.beginPath(); x.arc(c, e, r, (d.spin.ccw ? 40 : -140) * DEG, (d.spin.ccw ? -110 : 10) * DEG, d.spin.ccw); x.strokeStyle = d.spin.ccw ? NAVY : RED; x.lineWidth = 7; x.lineCap = 'round'; x.stroke(); const an = (d.spin.ccw ? -110 : 10) * DEG, tx = c + r * Math.cos(an), ty = e + r * Math.sin(an), dir = an / DEG + (d.spin.ccw ? -90 : 90); x.translate(tx, ty); x.rotate(dir * DEG); line([[-13, -14], [3, 0], [-13, 14]], d.spin.ccw ? NAVY : RED, 7) });
  });
}

/* ---------- side view, cut through the pipe ---------- */
const HX = 311;                               // left end of the drawn pipe, mm from the joint
function hatch(clip, x0, y0, x1, y1) { on(() => { clip(); x.clip(); x.strokeStyle = 'rgba(71,85,105,.33)'; x.lineWidth = 2; x.beginPath(); for (let a = x0 - (y1 - y0); a < x1; a += 15) { x.moveTo(a, y1); x.lineTo(a + (y1 - y0), y0) } x.stroke() }) }
function half(side, s) {                      // side -1 = left, +1 = right. Local +x points away from the joint
  on(() => {
    const push = s.spread * 12 * K + (1 - s.asm) * 190; x.globalAlpha *= sg(s.asm, 0, .55); x.translate(JX + side * push, JY); x.scale(side, 1);
    const E = side < 0 ? HX : ER;
    for (const v of [1, -1]) {
      const P = [[15, R_BORE], [15, R_RF], [18, R_RF], [18, R_FL], [43, R_FL], [43, R_HUB], [107, R_PIPE], [E, R_PIPE], [E, R_BORE]].map(([a, b]) => [a * K, -v * b * K]);
      const g = x.createLinearGradient(0, -R_FL * K, 0, R_FL * K); g.addColorStop(0, S100); g.addColorStop(1, S300);
      poly(P, g, null); hatch(() => { x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath() }, 0, -R_FL * K, E * K, R_FL * K); poly(P, null, NAVY, 4.5);
      const by = -v * R_BC * K; x.fillStyle = WHITE; x.fillRect(18 * K + 2, by - 11.1 * K, 25 * K - 4, 22.2 * K); line([[18 * K, by - 11.1 * K], [43 * K, by - 11.1 * K]], NAVY, 3); line([[18 * K, by + 11.1 * K], [43 * K, by + 11.1 * K]], NAVY, 3);
    }
  });
}
function stud(v, s, a) {                      // v = 1 top (pivot), -1 bottom
  on(() => {
    x.globalAlpha *= a; const y = JY - v * R_BC * K, L = 86 * K, h = 19 * K; const g = x.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, S400); g.addColorStop(.4, S200); g.addColorStop(1, S500);
    box(JX - L, y - h / 2, 2 * L, h, 4, g, NAVY, 3.5); for (let i = -L + 9; i < L - 4; i += 9) line([[JX + i, y - h / 2 + 4], [JX + i, y + h / 2 - 4]], 'rgba(15,23,42,.28)', 2);
    for (const d of [-1, 1]) { const n = (43 + s.nutGap) * K, w = 19 * K, H = 36 * K, l = d < 0 ? JX - n - w : JX + n; box(l, y - H / 2, w, H, 5, S600, NAVY, 4); line([[l + 3, y - H * .22], [l + w - 3, y - H * .22]], 'rgba(255,255,255,.35)', 2.5); line([[l + 3, y + H * .22], [l + w - 3, y + H * .22]], 'rgba(255,255,255,.35)', 2.5) }
  });
}
const inLine = (c, w, X0, col) => { x.fillStyle = col; x.fillRect(X0, JY - (c + R_BORE) * K, w, 2 * R_BORE * K); for (const q of [X0, X0 + w]) line([[q, JY - (c + R_BORE) * K], [q, JY - (c - R_BORE) * K]], S300, 2.5) };
function gasketCut(d, col) { for (const v of [1, -1]) box(JX + (d < 0 ? -15 : 8) * K, JY - (v > 0 ? G2 : -G1) * K, 7 * K, (G2 - G1) * K, 2, col, NAVY, 3) }
function sidePlate(closed) {
  const w = 16 * K, X0 = JX - w / 2, Y = r => JY - r * K;
  const ringCut = c => { for (const v of [1, -1]) box(X0, Y(c + (v > 0 ? R_PL : -R_BORE)), w, (R_PL - R_BORE) * K, 2, S400, NAVY, 4) };
  const disc = c => { const g = x.createLinearGradient(X0, 0, X0 + w, 0); g.addColorStop(0, '#E5353C'); g.addColorStop(1, '#B8141B'); box(X0, Y(c + R_PL), w, 2 * R_PL * K, 2, g, NAVY, 4) };
  box(X0, Y(R_BC + 12), w, 24 * K, 0, S400, NAVY, 4);
  if (closed) { inLine(2 * R_BC, w, X0, S200); ringCut(2 * R_BC); disc(0) } else { disc(2 * R_BC); ringCut(0) }
}
const VX = 244, ER = 640;                      // valves, and right end of the drawn pipe, mm from the joint
function valveBody(X) { const top = JY - R_PIPE * K, bot = JY + R_PIPE * K, b = R_BORE * K; box(X - 58, top - 26, 116, bot - top + 52, 16, S200, NAVY, 5); x.fillStyle = WHITE; x.fillRect(X - 56, JY - b, 112, 2 * b) }
function valveTop(X, u, lock) {                // gate valve, u 0 = open, 1 = closed
  const top = JY - R_PIPE * K, b = R_BORE * K; for (const y of [JY - b, JY + b]) line([[X - 58, y], [X + 58, y]], NAVY, 4);
  on(() => { x.beginPath(); x.rect(X - 20, top - 20, 40, 2 * b + 60); x.clip(); box(X - 17, JY - b - (1 - u) * (2 * b + 6), 34, 2 * b + 2, 3, S600, NAVY, 5) });
  poly([[X - 46, top - 26], [X - 34, top - 120], [X + 34, top - 120], [X + 46, top - 26]], S300, NAVY, 5); const st = lp(74, 10, u); box(X - 8, top - 176 - st, 16, st + 60, 4, S500, NAVY, 3); box(X - 78, top - 186, 156, 26, 13, S600, NAVY, 4.5);
  for (let i = 0; i < 4; i++) { const q = Math.cos(u * 14 + i * Math.PI / 2); line([[X + q * 60, top - 180], [X + q * 60, top - 166]], 'rgba(255,255,255,.45)', 5) }
  if (lock > 0) on(() => {
    x.translate(X, top - 168); const z = back(lock); x.scale(z, z);
    on(() => { x.beginPath(); x.arc(-52, 22, 19, Math.PI, 0); x.lineTo(-33, 40); x.moveTo(-71, 22); x.lineTo(-71, 40); x.strokeStyle = NAVY; x.lineWidth = 11; x.stroke(); box(-86, 34, 68, 56, 9, WHITE, NAVY, 6); circ(-52, 56, 8, NAVY); x.fillStyle = NAVY; x.fillRect(-55.5, 57, 7, 18) });
    line([[46, 0], [46, 26]], NAVY, 4.5); box(8, 22, 78, 106, 10, RED, NAVY, 5); circ(47, 40, 7, WHITE); line([[25, 68], [69, 68]], WHITE, 7.5); line([[25, 87], [69, 87]], WHITE, 7.5); line([[25, 106], [54, 106]], WHITE, 7.5) });
}
function sideView(s) {
  const b = R_BORE * K, L = JX - HX * K, sp = s.spread * 12 * K, off = sp + (1 - s.asm) * 190, A = sg(s.asm, 0, .55), gl = JX - VX * K - off, gr = JX + VX * K + off, w = 16 * K;
  if (s.valves && A > 0) on(() => { x.globalAlpha *= A; valveBody(gl); valveBody(gr) });
  if (!s.closed) inLine(0, w, JX - w / 2, S100);
  const gc = s.closed ? NAVY : OLD; if (s.gaskets > 0) on(() => { x.globalAlpha *= s.gaskets; for (const d of [-1, 1]) inLine(0, 7 * K, JX + (d < 0 ? -15 : 8) * K, S50) });
  on(() => {                                   // liquid: full outside the closed valves, falling level between them
    x.globalAlpha *= s.t < 24 ? sg(s.t, 13.4, 13.9) : 1; x.fillStyle = FLUID;
    if (s.valves) { x.fillRect(L - sp, JY - b, gl - L + sp, 2 * b); x.fillRect(gr, JY - b, JX + ER * K - gr + off, 2 * b); const h = lp(2 * b, s.film * 10, s.level); if (h > .3) { x.fillRect(gl, JY + b - h, gr - gl, h); if (s.level > .02) line([[gl, JY + b - h], [gr, JY + b - h]], BLUE, s.level > .97 ? 2 : 4) } }
    else x.fillRect(L, JY - b, JX - w / 2 - L, 2 * b);
  });
  sidePlate(s.closed); if (s.gaskets > 0) on(() => { x.globalAlpha *= s.gaskets; gasketCut(-1, gc); gasketCut(1, gc) });
  if (s.flow) s.flow(b, L);
  half(-1, s); half(1, s); if (s.studTop) stud(1, s, s.studTop); if (s.studBot) stud(-1, s, s.studBot);
  if (s.valves && A > 0) on(() => { x.globalAlpha *= A; valveTop(gl, s.gate, s.lock); valveTop(gr, s.gate, s.lock) });
  if (s.fit > 0) on(() => {                    // pressure gauge, vent and drain
    x.globalAlpha *= s.fit; const gx = JX - 141 * K - off, vx = JX + 158 * K + off, top = JY - R_PIPE * K, bot = JY + R_PIPE * K, t = s.t;
    box(gx - 9, top - 46, 18, 46, 0, S400, NAVY, 4); gauge(gx, top - 104, 64, lp(.72, 0, io(sg(t, 20.5, 21.3)))); box(vx - 9, top - 40, 18, 40, 0, S400, NAVY, 4); box(vx - 24, top - 58, 48, 20, 6, S600, NAVY, 4); box(gx - 9, bot, 18, 30, 0, S400, NAVY, 4); box(gx - 24, bot + 28, 48, 18, 6, S600, NAVY, 4);
    const pu = sg(t, 20.5, 21.5); if (pu > 0 && pu < 1) for (let i = 0; i < 4; i++) { const u = (pu * 2.2 + i * .25) % 1; circ(vx + Math.sin(i * 2 + u * 3) * 16, top - 80 - u * 130, 14 + u * 30, `rgba(2,132,199,${.5 * (1 - u) * Math.sin(pu * Math.PI)})`) }
    const dr = sg(t, 21.45, 22.75); if (dr > 0 && dr < 1) { const q = 13 * Math.min(1, dr * 8, (1 - dr) * 4); x.fillStyle = BLUE; x.fillRect(gx - q / 2, bot + 48, q, 300) }
  });
  const g = x.createLinearGradient(L - 30 - sp, 0, L + 62, 0); g.addColorStop(0, '#fff'); g.addColorStop(.3, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(L - 60 - sp, JY - R_PIPE * K - 12, 130 + sp, 2 * R_PIPE * K + 24);
}

/* ---------- joint as seen from outside, front flange on ---------- */
function outside(cx, cy, k, closed) {
  on(() => {
    const an = TILT * DEG; plate(cx + R_BC * k * Math.sin(an), cy - R_BC * k * Math.cos(an), k, closed ? TILT + 180 : TILT);
    const g = x.createLinearGradient(cx - 200, cy - 200, cx + 200, cy + 200); g.addColorStop(0, '#F4F7FA'); g.addColorStop(1, '#B9C4D2'); circ(cx, cy, R_FL * k, g, NAVY, 5); circ(cx, cy, R_HUB * k, S200, S500, 3); circ(cx, cy, R_PIPE * k, S400, NAVY, 4);
    if (closed) { const r = x.createRadialGradient(cx, cy, 10, cx, cy, R_BORE * k); r.addColorStop(0, RED); r.addColorStop(.7, '#B8141B'); r.addColorStop(1, '#7F0D12'); circ(cx, cy, R_BORE * k, r, NAVY, 4) }
    else { const r = x.createRadialGradient(cx, cy, 10, cx, cy, R_BORE * k); r.addColorStop(0, '#EAF6FD'); r.addColorStop(.7, FLUID); r.addColorStop(1, '#8CCBEE'); circ(cx, cy, R_BORE * k, r, NAVY, 4) }
    for (let i = 0; i < 8; i++) { const q = (TILT + 45 * i) * DEG; nut(cx + R_BC * k * Math.sin(q), cy - R_BC * k * Math.cos(q), k, 12 * i, 1) }
  });
}

/* ---------- words ---------- */
function head(lines, o = {}) { const { y = 420, size = 72, lead = 92, a = 1, dy = 0, hl = -1, hc = RED } = o; lines.forEach((ln, i) => { let px = 90; for (const [s, k] of ln) px += txt(s, px, y + i * lead + dy, size, { w: 800, col: k === hl ? hc : NAVY, a, ls: -1 }) }) }
function badge(n, a) { if (a <= 0) return; on(() => { x.globalAlpha *= a; box(90, 226, 356, 88, 44, NAVY); txt(`Step ${n} of 6`, 268, 288, 52, { w: 700, col: WHITE, al: 'center' }) }) }
const slide = a => (1 - ou(a)) * 16;

const STEPS = [
  { n: 1, a: 18, b: 24, lines: [[['Close valves,', 0]], [['lock and tag,', 1]], [['release pressure,', 2]], [['drain, ', 3], ['purge', 4]]], hl: t => t < 19.55 ? 0 : t < 20.45 ? 1 : t < 21.45 ? 2 : t < 22.65 ? 3 : 4 },
  { n: 2, a: 24, b: 29, lines: [[['Loosen every stud,', 0]], [['far side first', 1]]], hl: () => 1 },
  { n: 3, a: 29, b: 34, lines: [[['Spread the', 0]], [['flanges. ', 0], ['Check', 1]], [['nothing is', 1]], [['trapped inside', 1]]], hl: t => t < 31.2 ? 0 : 1 },
  { n: 4, a: 34, b: 44, lines: [[['Keep the', 0]], [['pivot stud,', 0]], [['remove the rest,', 1]], [['swing half a turn', 2]]], hl: t => t < 35.5 ? 0 : t < 38.2 ? 1 : 2 },
  { n: 5, a: 44, b: 49, lines: [[['Fit new gaskets', 0]], [['on both sides', 1]]], hl: () => 1 },
  { n: 6, a: 49, b: 56, lines: [[['Refit studs,', 0]], [['tighten crosswise,', 1]], [['leak test,', 2]], [['update the tag', 3]]], hl: t => t < 51.25 ? 0 : t < 54 ? 1 : t < 54.95 ? 2 : 3 },
];

/* ---------- state over time ---------- */
const FL = .8, FLIPS = [[12, 'end', 'side'], [24, 'side', 'end'], [29, 'end', 'side'], [34, 'side', 'end'], [56, 'end', 'side']];
function views(t) {
  let cur = 'end'; for (const [f, a, b] of FLIPS) { if (t >= f && t < f + FL) { const u = io((t - f) / FL), c = Math.cos(u * 90 * DEG), s = Math.sin(u * 90 * DEG); const A = 1 - ss(.35, .8, u), B = ss(.2, .65, u); return { [a]: { sx: c, a: A }, [b]: { sx: s, a: B } } } if (t >= f + FL) cur = b }
  return { [cur]: { sx: 1, a: 1 } };
}
const LOOSE_ORDER = [2, 1, 3, 0, 4, 7, 5, 6], OUT_ORDER = [4, 3, 5, 2, 6, 1, 7], CROSS = [0, 4, 2, 6, 1, 5, 3, 7];
const swingAng = t => t < 4 ? lp(TILT, TILT + 180, io(sg(t, .7, 3.4))) : t < 24 ? lp(lp(TILT + 180, 270, io(sg(t, 4.1, 5.3))), 360 + TILT, io(sg(t, 11, 12))) : t < 34 ? TILT : lp(TILT, TILT + 180, io(sg(t, 38.3, 41.8)));
function studState(i, t) {
  if (t < 24) return { p: i ? 0 : (t < 4.6 ? 1 - sg(t, 3.75, 4.05) : 0), tight: 0 };
  if (t < 34) { const k = LOOSE_ORDER.indexOf(i), u = sg(t, 25 + k * .4, 25.4 + k * .4); return { p: 1, tight: u < .6, rot: 10 * i - 120 * io(u), spin: u > 0 && u < 1 ? { a: Math.sin(u * Math.PI), ccw: true } : null } }
  if (t < 49) { const k = OUT_ORDER.indexOf(i); return { p: i ? 1 - io(sg(t, 35.5 + k * .24, 35.9 + k * .24)) : 1, tight: 0, rot: 10 * i - 120 } }
  const k = CROSS.indexOf(i), u = sg(t, 51.35 + k * .32, 51.67 + k * .32), m = OUT_ORDER.indexOf(i); return { p: i ? io(sg(t, 49.95 + (6 - m) * .14, 50.3 + (6 - m) * .14)) : 1, tight: u > .4, rot: 10 * i - 120 + 120 * io(u), spin: u > 0 && u < 1 ? { a: Math.sin(u * Math.PI) } : null, num: u > .4 && t < 54.6 ? k + 1 : 0 };
}
const spreadAt = t => t < 49 ? io(sg(t, 29.9, 31)) : 0;
const phase = t => { const v = 300; if (t < 18.6) return v * t; const u = Math.min(1, t - 18.6); return v * (18.6 + u - u * u / 2) };
function sideState(t) {
  const s = { t, asm: t < 24 ? io(sg(t, 12.4, 13.4)) : 1, spread: spreadAt(t), nutGap: t > 24 && t < 55 ? 13 : 0, closed: t >= 45, valves: t < 45, gate: io(sg(t, 18.6, 19.5)), level: io(sg(t, 21.5, 22.6)), film: 1 - sg(t, 31.1, 32.6), lock: sg(t, 19.6, 20.05), studTop: sg(t, 13.35, 13.65), studBot: sg(t, 13.35, 13.65), gaskets: sg(t, 12.9, 13.3), fit: t < 45 ? sg(t, 18.05, 18.4) : 0 };
  if (t < 24) s.flow = (b, L) => { const a = sg(t, 13.6, 14) * (1 - sg(t, 19, 19.5)); if (a > 0) for (let i = 0; i < 9; i++) { const X = L + ((i * 145 + phase(t)) % 1305); on(() => { x.globalAlpha *= a * ss(L + 10, L + 130, X); arrow(X, JY, 84, 0, BLUE) }) } if (t > 22.65 && t < 23.75) for (let i = 0; i < 4; i++) { const u = sg(t, 22.65, 23.75), X = lp(JX - 400, JX + 330, u) + i * 70 - 60; on(() => { x.globalAlpha *= Math.sin(u * Math.PI) * (X > JX - 400 && X < JX + 400 ? 1 : 0); for (const dy of [-70, 0, 70]) line([[X - 18, JY + dy - 20], [X, JY + dy], [X - 18, JY + dy + 20]], S400, 9) }) } };
  if (t >= 55) s.flow = (b, L) => { for (let i = 0; i < 4; i++) { const stop = JX - 8 * K - 26 - i * 128, X = Math.min(stop, L + 40 + (t - 56.9) * 420 - i * 128), pr = X >= stop ? Math.max(0, Math.sin((t - 58) * 5)) * 7 : 0; on(() => { x.globalAlpha *= ss(L + 6, L + 70, X); arrow(X + pr, JY, 78, 0, BLUE) }) } };
  return s;
}

/* ---------- the frame ---------- */
function drawLogo(px, py, h, a = 1) { on(() => { x.globalAlpha *= a; x.imageSmoothingQuality = 'high'; x.drawImage(logo, 85, 113, 230, 174, px, py, h * 230 / 174, h) }) }
function swingArc(a0, a1, a) { if (a <= 0 || a1 - a0 < 4) return; const [px, py] = studPos(0), r = 252 * K, q = d => (d - 90) * DEG; on(() => { x.globalAlpha *= a; x.beginPath(); x.arc(px, py, r, q(a0), q(a1)); x.strokeStyle = NAVY; x.lineWidth = 8; x.setLineDash([26, 18]); x.stroke(); x.setLineDash([]); x.translate(px + r * Math.cos(q(a1)), py + r * Math.sin(q(a1))); x.rotate(a1 * DEG); line([[-22, -22], [6, 0], [-22, 22]], NAVY, 10) }) }
function draw(t) {
  TX = []; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = WHITE; x.fillRect(0, 0, 1920, 1080);
  const V = views(t), flip = (v, f) => { if (V[v] && t < 60.1) layer(V[v].a * (1 - sg(t, 59.7, 60.05)), () => { x.translate(JX, 0); x.scale(Math.max(V[v].sx, .012), 1); x.translate(-JX, 0); f() }) };
  // end view
  flip('end', () => {
    const s = { ang: swingAng(t), studs: [...Array(8)].map((_, i) => studState(i, t)) }, P = studPos(0);
    if (t < 24) { s.flange = 1 - sg(t, 3.8, 4.15); const u = io(sg(t, 4.1, 5.3)) * (1 - io(sg(t, 11, 12))); s.px = lp(P[0], 960, u); s.py = lp(P[1], 590, u); s.k = lp(K, 2.95, u) }
    else s.flange = 1;
    if (t > 24 && t < 40) { const u = io(sg(t, 37.1, 38)), w = io(sg(t, 37.35, 38.2)); if (u < 1) s.frontGasket = { dx: -300 * u, dy: 70 * u, a: 1 - sg(u, .5, 1), z: 1 + .15 * u }; if (w > 0 && w < 1) s.backGasket = { dx: 330 * w, dy: 70 * w, a: 1 - sg(w, .5, 1), z: 1 - .1 * w } }
    if (t > 44) { const u = sg(t, 44.8, 46.3), w = sg(t, 46.5, 48), e = q => 1 - io(q); if (u > 0) s.frontGasket = { dx: -330 * e(u), dy: 60 * e(u), a: sg(u, 0, .2), z: 1 + .15 * e(u), col: S700 }; if (w > 0) s.backGasket = { dx: 360 * e(w), dy: 60 * e(w), a: sg(w, 0, .2), z: 1 - .1 * e(w), col: S700 } }
    if (t > 51 && t < 56) s.cross = () => { for (let m = 0; m < 4; m++) { const g = io(sg(t, 51.6 + m * .64, 51.95 + m * .64)), f = 1 - sg(t, 52.3 + m * .64, 52.6 + m * .64); if (g > 0 && f > 0) { const [a, b] = studPos(CROSS[2 * m]), [c, d] = studPos(CROSS[2 * m + 1]), q = v => [lp(a, c, v), lp(b, d, v)]; on(() => { x.globalAlpha *= f; line([q(.12), q(lp(.12, .88, g))], WHITE, 9) }) } } };
    if (t >= 34 && t < 49) swingArc(TILT + 6, swingAng(t) - 2, win(t, 38.3, 42.6, .4, .6));
    if (t < 4) swingArc(TILT + 6, swingAng(t) - 2, win(t, .7, 3.8, .4, .4));
    endView(s);
  });
  // side view
  flip('side', () => sideView(sideState(t)));

  // 1 title
  if (t < 4.4) { const a = 1 - sg(t, 3.9, 4.25); head([[['How to swing', 0]], [['a spectacle', 0]], [['blind', 0]]], { y: 440, size: 112, lead: 128, a }); txt('Open to closed in 6 steps', 90, 800, 56, { w: 600, col: S600, a }) }
  // 2 the plate alone
  if (t > 5 && t < 11.4) {
    const o = 1 - sg(t, 10.8, 11.1), k = 2.95, R = R_BC * k, a = q => sg(t, q, q + .4) * o;
    on(() => { const u = a(5.5); txt('Open ring', 960 + R, 582 + slide(u), 72, { w: 800, al: 'center', a: u }); txt('lets flow through', 960 + R, 648 + slide(u), 50, { w: 600, al: 'center', a: u }) });
    on(() => { const u = a(7); txt('Solid disc', 960 - R, 582 + slide(u), 72, { w: 800, al: 'center', a: u, col: WHITE }); txt('blocks flow', 960 - R, 648 + slide(u), 50, { w: 600, al: 'center', a: u, col: WHITE }) });
    on(() => { const u = a(8.5); x.globalAlpha *= u; line([[960, 296], [960, 546]], NAVY, 6); circ(960, 590, 11.1 * k + 9, null, RED, 7); txt('Pivot hole', 960, 262, 72, { w: 800, al: 'center' }) });
  }
  // 3 open
  if (t > 12.3 && t < 18.1) { const a = win(t, 12.6, 18); head([[['Open:', 0]]], { y: 430, size: 116, a, hl: 0, hc: BLUE, dy: slide(a) }); head([[['the ring is', 0]], [['in the line', 0]]], { y: 540, a, dy: slide(a) }) }
  // steps
  for (const S of STEPS) if (t >= S.a && t < S.b) { const a = win(t, S.a + (S.n > 1 ? .1 : 0), S.b, .4, .2); badge(S.n, a); head(S.lines, { a, dy: slide(a), hl: S.hl(t) }) }
  // small captions that say which view this is
  for (const [a, b, s] of [[12.6, 24, 'Side view, cut through the pipe'], [24.3, 29, 'End view, front flange not shown'], [29.3, 34, 'Side view, cut through the pipe'], [34.3, 56, 'End view, front flange not shown'], [56.4, 60, 'Side view, cut through the pipe']]) if (t > a && t < b) txt(s, 90, 936, 48, { w: 500, col: S600, a: win(t, a, b) });

  // step 2: where the worker stands
  if (t > 24.5 && t < 29.4 && V.end) on(() => { const a = win(t, 24.8, 29.1, .35, .25); x.globalAlpha *= a; person(956, 700, 1.12, 1); txt('You', 956, 832, 50, { w: 800, al: 'center' }); x.beginPath(); x.arc(JX, JY, R_FL * K + 26, -42 * DEG, 62 * DEG); x.strokeStyle = RED; x.lineWidth = 11; x.lineCap = 'round'; x.stroke(); txt('Far side', 1622, 722, 52, { w: 800, col: RED }) });
  // step 3: spread arrows, last drops, tick
  if (t > 29.6 && t < 34.4 && V.side) on(() => {
    x.globalAlpha *= V.side.a; x.translate(JX, 0); x.scale(Math.max(V.side.sx, .012), 1); x.translate(-JX, 0); const a = win(t, 29.8, 34, .3, .3), m = 20 * spreadAt(t); on(() => { x.globalAlpha *= a; arrow(JX - 128 - m, JY - R_FL * K - 44, 78, 180, NAVY, 13, 25); arrow(JX + 128 + m, JY - R_FL * K - 44, 78, 0, NAVY, 13, 25) });
    for (let i = 0; i < 7; i++) { const u = sg(t, 31.15 + i * .2, 31.75 + i * .2); if (u > 0 && u < 1) { const X = JX + (i % 2 ? 1 : -1) * 21 * K, Y = JY + 90 * K + u * u * 190; on(() => { x.translate(X, Y); x.scale(1.45, 1.45); x.beginPath(); x.moveTo(0, -20); x.quadraticCurveTo(13, 0, 13, 8); x.arc(0, 8, 13, 0, Math.PI); x.quadraticCurveTo(-13, 0, 0, -20); x.fillStyle = BLUE; x.fill(); x.strokeStyle = WHITE; x.lineWidth = 2.5; x.stroke() }) } }
    if (t > 32.7) tick(JX + 238, JY + R_BC * K - 2, 44, sg(t, 32.7, 33.1));
  });
  // step 4: name the pivot
  if (t > 34.6 && t < 37.2 && V.end) on(() => { const a = win(t, 34.9, 37, .35, .3), [px, py] = studPos(0); x.globalAlpha *= a; txt('Pivot stud', 962, 396, 52, { w: 800 }); line([[1236, 380], [px - 46, py - 22]], NAVY, 6); circ(px, py, 44 + 3 * Math.sin(t * 7), null, RED, 7) });
  // step 5: name the two sides
  if (t > 44.4 && t < 49) on(() => { txt('Front', 930, 530, 52, { w: 800, al: 'center', a: win(t, 44.8, 46.6, .3, .3) }); txt('Back', 1700, 566, 52, { w: 800, al: 'center', a: win(t, 46.5, 48.4, .3, .3) }) });
  // step 6: crosswise lines, leak test, tag
  if (t > 51 && t < 56.6 && V.end) on(() => {
    x.globalAlpha *= V.end.a; x.translate(JX, 0); x.scale(Math.max(V.end.sx, .012), 1); x.translate(-JX, 0);
    const g = sg(t, 54, 54.3), z = back(g); if (g > 0) on(() => { x.translate(1716, 792); x.scale(z, z); gauge(0, 0, 78, .68 * io(sg(t, 54.1, 54.7))) }); if (t > 54.6) tick(1786, 730, 34, sg(t, 54.6, 54.9));
    const q = sg(t, 55, 55.35); if (q > 0) on(() => { const [px, py] = studPos(0), sw = Math.sin((t - 55) * 7) * 7 * Math.exp(-(t - 55) * 2.4); line([[px + 58, py + 14], [1600, 556]], NAVY, 5); x.translate(1600, 556); x.rotate((sw + 0) * DEG); x.scale(back(q), back(q)); poly([[-8, 0], [30, -52], [262, -52], [262, 52], [30, 52]], RED, NAVY, 5); circ(26, 0, 9, WHITE, NAVY, 3); txt('CLOSED', 150, 18, 50, { w: 800, col: WHITE, al: 'center' }) });
  });
  // safety line, steps 1 to 6
  const sf = win(t, 18, 56.3, .4, .3); if (sf > 0) on(() => { x.globalAlpha *= sf; x.fillStyle = S100; x.fillRect(0, 984, 1920, 96); x.fillStyle = S300; x.fillRect(0, 984, 1920, 3); poly([[118, 1008], [146, 1057], [90, 1057]], RED); txt('!', 118, 1051, 34, { w: 800, col: WHITE, al: 'center' }); txt('Always follow your site\u2019s work permit and isolation procedure.', 172, 1049, 48, { w: 600 }) });
  // 10 closed, then how to tell from outside
  if (t > 56.4 && t < 60.3) { const a = win(t, 56.6, 60, .4, .25); head([[['Closed:', 0]]], { y: 430, size: 116, a, hl: 0, dy: slide(a) }); head([[['the solid disc', 0]], [['is in the line', 0]]], { y: 540, a, dy: slide(a) }) }
  if (t > 60 && t < 64.4) {
    const o = 1 - sg(t, 63.8, 64.15);
    for (const [q, cx, closed, p1, p2, col] of [[60.1, 520, true, 'Ring outside means ', 'closed', RED], [61.9, 1400, false, 'Disc outside means ', 'open', BLUE]]) { const a = sg(t, q, q + .45) * o; if (a <= 0) continue; layer(a, () => { x.translate(0, slide(sg(t, q, q + .45))); outside(cx, 640, 1.38, closed); x.font = '800 62px Inter'; x.letterSpacing = '-1px'; const w1 = x.measureText(p1).width, w2 = x.measureText(p2).width, l = cx - (w1 + w2) / 2; txt(p1, l, 960, 62, { w: 800, ls: -1 }); txt(p2, l + w1, 960, 62, { w: 800, col, ls: -1 }) }) }
  }
  // 11 end card
  if (t > 64) { const a = sg(t, 64.1, 64.6), b = sg(t, 64.7, 65.2), c = sg(t, 65.3, 65.8); layer(a, () => { const [px, py] = studPos(0); plate(px + 40, py + 20, K * 1.08, TILT) }); head([[['Need a spectacle', 0]], [['blind?', 0]]], { y: 356, size: 104, lead: 116, a, dy: slide(a) }); txt('Send size, class,', 90, 606 + slide(b), 62, { w: 600, a: b }); txt('material and facing.', 90, 682 + slide(b), 62, { w: 600, a: b }); txt('Get a written quote at', 90, 822 + slide(c), 62, { w: 600, a: c }); txt('remaxforge.com', 90, 928 + slide(c), 104, { w: 800, col: RED, a: c, ls: -1 }) }
  drawLogo(90, 48, 124);
  return TX;
}
function thumb() {   // drawn at 1920 x 1080, saved at 1280 x 720
  TX = []; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = WHITE; x.fillRect(0, 0, 1920, 1080);
  on(() => { swingArc(TILT + 6, TILT + 100, 1); endView({ flange: 1, ang: TILT + 62, studs: [...Array(8)].map((_, i) => ({ p: i ? 0 : 1, tight: 0 })) }) });
  head([[['How to swing', 0]], [['a spectacle', 0]], [['blind', 0]]], { y: 440, size: 126, lead: 142 }); txt('Open to closed in 6 steps', 90, 850, 64, { w: 700, col: RED }); drawLogo(90, 60, 170); return TX;
}
window.ready = (async () => { logo.src = window.LOGO || 'logo.png'; await logo.decode(); await Promise.all(['500', '600', '700', '800'].map(w => document.fonts.load(`${w} 60px Inter`))); })();
