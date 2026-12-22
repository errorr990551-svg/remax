// Makes the MP4 and the thumbnail. Run from this folder: node render.js <output folder>
// Needs Playwright with Chromium, ffmpeg and the Inter font. Takes about 2 minutes. Run node check.js first after any change.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
(async () => {
  const out = path.resolve(process.argv[2] || 'out'), F = path.join(out, 'frames'), FPS = 30, N = 70 * FPS, W = 4, name = path.join(out, 'how-to-swing-a-spectacle-blind');
  fs.mkdirSync(F, { recursive: true }); const b = await chromium.launch();
  await Promise.all([...Array(W)].map(async (_, w) => {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto('file://' + path.join(__dirname, 'anim.html')); await p.evaluate(() => window.ready);
    for (let i = w; i < N; i += W) { await p.evaluate(t => { draw(t) }, i / FPS); await p.screenshot({ path: path.join(F, String(i).padStart(5, '0') + '.png') }) }
    if (w === 0) { await p.evaluate(() => { thumb() }); await p.screenshot({ path: path.join(out, 'thumb_full.png') }) }
  })); await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', path.join(F, '%05d.png'), '-an', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p', ...'-c:v libx264 -preset medium -tune animation -profile:v high -level 4.1 -g 90 -crf 21 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart'.split(' '), name + '.mp4']);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(out, 'thumb_full.png'), '-vf', 'scale=1280:720:flags=lanczos', name + '-thumbnail.png']); fs.rmSync(path.join(out, 'thumb_full.png')); fs.rmSync(F, { recursive: true });
})();
