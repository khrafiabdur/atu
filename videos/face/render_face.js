// Usage: node face/render_face.js intro  ->  out/face-intro.mp4
// Renders face/<id>.html as a transparent overlay and lays it over face/<id>-src.mp4
// (scaled to 1080x1920, last frame held for the end card, original audio kept).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

const FPS = 30, id = process.argv[2], dir = __dirname;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + path.join(dir, id + '.html'));
  await page.evaluate(() => window.ready);
  const len = await page.evaluate(() => window.LEN);
  const out = path.join(dir, '..', 'out', `face-${id}.mp4`);
  const ov = path.join(dir, '..', 'out', `face-${id}.overlay.mov`);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'png', '-i', '-', '-c:v', 'qtrle', ov].map(String), { stdio: ['pipe', 'ignore', 'inherit'] });
  const n = Math.round(len * FPS);
  for (let f = 0; f < n; f++) {
    await page.evaluate(t => render(t), f / FPS);
    const buf = await page.screenshot({ type: 'png', omitBackground: true });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  // compose separately: the clip is shorter than the overlay, so hold its last frame for the end card
  const r = require('child_process').spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, `${id}-src.mp4`), '-i', ov,
    '-filter_complex', `[0:v]scale=1080:1920:flags=lanczos,fps=${FPS},tpad=stop_mode=clone:stop_duration=10[b];[b][1:v]overlay=0:0:shortest=1[v];[0:a]apad[a]`,
    '-map', '[v]', '-map', '[a]', '-t', len.toFixed(2), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out].map(String), { encoding: 'utf8' });
  if (r.status) throw new Error(r.stderr);
  require('fs').unlinkSync(ov);
  console.log('done', out, len.toFixed(1) + 's');
})();
