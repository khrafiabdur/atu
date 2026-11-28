// Usage: node render.js <id> [--still]   (audio/<id>.* is muxed in automatically if present)
// Renders template.html frame by frame with Playwright and pipes JPEGs to ffmpeg -> out/<id>.mp4
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const { PRODUCTS } = require('./products.js');

const FPS = 30, dir = __dirname;
const [id, flag] = process.argv.slice(2);
const P = PRODUCTS.find(p => p.id === id);
if (!P) { console.error('unknown id. one of: ' + PRODUCTS.map(p => p.id).join(', ')); process.exit(1); }
const sum = P.scenes.reduce((a, s) => a + s.dur, 0);
if (Math.abs(sum - P.len) > 0.01) console.warn(`warning: ${id} scenes add up to ${sum}s, target ${P.len}s`);

const hanzi = {};
for (const f of fs.readdirSync(path.join(dir, 'assets/hanzi')).filter(f => f.endsWith('.json'))) hanzi[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(dir, 'assets/hanzi', f)));
const audio = fs.readdirSync(path.join(dir, 'audio')).find(f => f.startsWith(id + '.'));

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.addInitScript(h => { window.HANZI = h; }, hanzi);
  await page.goto('file://' + path.join(dir, 'template.html') + '?id=' + id);
  await page.evaluate(() => window.ready);
  page.on('console', m => m.type() === 'error' && console.error(m.text()));
  const len = await page.evaluate(() => window.LEN);

  if (flag === '--still') { // contact sheet of every scene's midpoint, for a quick look
    const starts = P.scenes.reduce((a, s, i) => a.concat(i ? a[i - 1] + P.scenes[i - 1].dur : 0), []);
    for (const [i, s] of P.scenes.entries()) {
      await page.evaluate(t => render(t), starts[i] + Math.min(s.dur - .2, 2.2));
      await page.screenshot({ path: path.join(dir, 'out', `${id}-${i}.jpg`), type: 'jpeg', quality: 80 });
    }
    return browser.close();
  }

  const out = path.join(dir, 'out', id + '.mp4');
  const args = ['-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-'];
  if (audio) args.push('-i', path.join(dir, 'audio', audio), '-c:a', 'aac', '-b:a', '192k', '-shortest');
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args.map(String), { stdio: ['pipe', 'ignore', 'inherit'] });
  const n = Math.round(len * FPS);
  for (let f = 0; f < n; f++) {
    await page.evaluate(t => render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 150 === 0) process.stdout.write(`${id} ${f}/${n}\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('done', out, audio ? '(with ' + audio + ')' : '(no audio yet)');
})();
