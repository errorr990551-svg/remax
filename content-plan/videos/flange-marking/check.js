// Looks at every tenth of a second: text size, text past the edge, overlapping text. Run from this folder: node check.js
const { chromium } = require('playwright'); (async () => {
  const b = await chromium.launch(), N = 601, W = 4, all = [];
  await Promise.all([...Array(W)].map(async (_, w) => {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('PAGE ERROR', e.message)); await p.goto('file://' + __dirname + '/anim.html'); await p.evaluate(() => window.ready);
    all.push(...await p.evaluate(({ w, W, N }) => { const out = []; for (let i = w; i < N; i += W) { const t = Math.min(i / 10, 59.99); out.push({ t, tx: draw(t) }) } return out }, { w, W, N }));
  })); await b.close(); all.sort((a, b) => a.t - b.t);
  let min = { size: 999 }; const cut = [], hit = [], seen = new Map();
  for (const f of all) {
    const v = f.tx.filter(z => z.a > .3);
    v.forEach(z => { seen.set(z.s, (seen.get(z.s) || 0) + (z.a > .9 ? .1 : 0)); if (z.size < min.size && z.s !== '4C217') min = { size: z.size, s: z.s, t: f.t }; if (z.x0 < 40 || z.x1 > 1880 || z.y0 < 30 || z.y1 > 1065) cut.push([f.t, z.s, Math.round(z.x0), Math.round(z.x1), Math.round(z.y0), Math.round(z.y1)]) });
    for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) { const a = v[i], c = v[j], ox = Math.min(a.x1, c.x1) - Math.max(a.x0, c.x0), oy = Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0); if (ox > 2 && oy > 6) hit.push([f.t, a.s, c.s, Math.round(ox), Math.round(oy)]) }
  }
  console.log('frames checked', all.length, '| smallest text', min.size.toFixed(0), 'px:', min.s, '| on a phone', (min.size * 390 / 1920).toFixed(1), 'px, full screen sideways', (min.size * 844 / 1920).toFixed(1), 'px');
  console.log('text past the edge:', cut.length, cut.slice(0, 6)); console.log('texts overlapping:', hit.length, hit.slice(0, 8));
  console.log('seconds on screen:', [...seen].map(([s, v]) => `${s} ${v.toFixed(1)}`).join(' | '));
})();
