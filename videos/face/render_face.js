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
  const ff = spawn('ffmpeg', ['-y', '-i', path.join(dir, `${id}-src.mp4`), '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'png', '-i', '-',
    '-filter_complex', `[0:v]scale=1080:1920:flags=lanczos,fps=${FPS},tpad=stop_mode=clone:stop_duration=10[b];[b][1:v]overlay=0:0:eof_action=endall[v];[0:a]apad[a]`,
    '-map', '[v]', '-map', '[a]', '-t', len.toFixed(2), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out].map(String),
    { stdio: ['pipe', 'ignore', 'inherit'] });
  const n = Math.round(len * FPS);
  for (let f = 0; f < n; f++) {
    await page.evaluate(t => render(t), f / FPS);
    const buf = await page.screenshot({ type: 'png', omitBackground: true });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('done', out, len.toFixed(1) + 's');
})();
