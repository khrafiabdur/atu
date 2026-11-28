// Usage: node render.js <id> [--still]
// Voice: audio/<id>.* (your own recording) wins over voice/<id>.mp3 (generated). Lines must be
// separated by ~1s pauses: the N-1 longest pauses split the recording into the N scenes.
// Music: music/ebook.mp3 for 40s videos, music/course.mp3 for 60s. Sound effects: sfx/*.mp3.
const { chromium } = require('playwright');
const { spawn, spawnSync } = require('child_process');
const fs = require('fs'), path = require('path');
const { PRODUCTS } = require('./products.js');

const FPS = 30, dir = __dirname;
const [id, flag] = process.argv.slice(2);
const P = PRODUCTS.find(p => p.id === id);
if (!P) { console.error('unknown id. one of: ' + PRODUCTS.map(p => p.id).join(', ')); process.exit(1); }

const hanzi = {};
for (const f of fs.readdirSync(path.join(dir, 'assets/hanzi')).filter(f => f.endsWith('.json'))) hanzi[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(dir, 'assets/hanzi', f)));
const find = (sub, pre) => { try { const f = fs.readdirSync(path.join(dir, sub)).find(f => f.startsWith(pre + '.')); return f && path.join(dir, sub, f); } catch { return null; } };
const voice = find('audio', id) || find('voice', id);
const music = find('music', P.len > 45 ? 'course' : 'ebook');

// split the voice at its longest pauses: one piece per scene
function align(file, n) {
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'silencedetect=noise=-45dB:d=0.25', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const total = +spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' }).stdout;
  const sil = []; let s0;
  for (const m of log.matchAll(/silence_(start|end): ([\d.]+)/g)) m[1] === 'start' ? (s0 = +m[2]) : sil.push([s0 ?? 0, +m[2]]);
  if (s0 !== undefined && (!sil.length || sil[sil.length - 1][0] !== s0)) sil.push([s0, total]); // trailing silence
  const inner = sil.filter(([a, b]) => a > 0.05 && b < total - 0.05);
  if (inner.length < n - 1) throw new Error(`${file}: found ${inner.length} pauses, need ${n - 1}`);
  // pick the n-1 pauses whose pieces best match each line's length (DP), preferring long pauses
  const chars = P.scenes.map(s => s.say.length), C = inner.length;
  const lead = sil.find(([a]) => a <= 0.05), t0 = lead ? lead[1] : 0;
  const tEnd = sil.find(([a, b]) => b >= total - 0.05 && a > 0.05)?.[0] ?? total;
  const rate = (tEnd - t0) / chars.reduce((a, b) => a + b, 0);
  const seg = (a, b, k) => { const r = Math.max(b - a, 0.05) / (rate * chars[k]); return Math.log(r) ** 2; };
  const best = Array.from({ length: n }, () => new Array(C).fill(Infinity)), from = best.map(r => r.map(() => -1));
  for (let j = 0; j < C; j++) best[0][j] = seg(t0, inner[j][0], 0) - 1.5 * (inner[j][1] - inner[j][0]);
  for (let k = 1; k < n - 1; k++) for (let j = k; j < C; j++) for (let i = k - 1; i < j; i++) {
    const v = best[k - 1][i] + seg(inner[i][1], inner[j][0], k) - 1.5 * (inner[j][1] - inner[j][0]);
    if (v < best[k][j]) { best[k][j] = v; from[k][j] = i; }
  }
  let j = -1, bv = Infinity;
  for (let i = n - 2; i < C; i++) { const v = best[n - 2][i] + seg(inner[i][1], tEnd, n - 1); if (v < bv) { bv = v; j = i; } }
  const pick = [];
  for (let k = n - 2; k >= 0; k--) { pick.unshift(inner[j]); j = from[k][j]; }
  const cuts = pick;
  const tail = sil.find(([a, b]) => b >= total - 0.05 && a > cuts[n - 2][1]);
  const starts = [0, ...cuts.map(([, b]) => b - 0.1)];
  const ends = [...cuts.map(([a]) => a), tail ? tail[0] : total];
  const dur = starts.map((s, i) => +((i < n - 1 ? starts[i + 1] : total + 1.5) - s).toFixed(3));
  const speak = starts.map((s, i) => +(ends[i] - s).toFixed(3));
  return { dur, speak, total };
}

(async () => {
  let timing = null;
  let voiceFile = voice;
  if (voice) {
    timing = align(voice, P.scenes.length);
    if (P.fill) { // stretch short scenes to their planned length by inserting silence into the voice
      const starts = timing.dur.reduce((a, d, i) => a.concat(i ? a[i - 1] + timing.dur[i - 1] : 0), []);
      const extra = P.scenes.map((s, i) => Math.max(0, s.dur - timing.dur[i]));
      voiceFile = path.join(dir, 'out', id + '.voice.wav');
      const fl = P.scenes.map((_, i) => `[0:a]atrim=${starts[i].toFixed(3)}:${i < P.scenes.length - 1 ? starts[i + 1].toFixed(3) : timing.total.toFixed(3)},asetpts=N/SR/TB,apad=pad_dur=${extra[i].toFixed(3)}[p${i}]`).join(';')
        + ';' + P.scenes.map((_, i) => `[p${i}]`).join('') + `concat=n=${P.scenes.length}:v=0:a=1[a]`;
      const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', voice, '-filter_complex', fl, '-map', '[a]', voiceFile], { encoding: 'utf8' });
      if (r.status) throw new Error(r.stderr);
      timing.dur = timing.dur.map((d, i) => +(d + extra[i]).toFixed(3));
    }
    // sanity check: speaking time per scene vs text length; a wrong split shows up as an outlier
    P.scenes.forEach((s, i) => console.log(`${id} ${i + 1}: ${timing.speak[i].toFixed(1)}s  ${(s.say.length / timing.speak[i]).toFixed(1)} chars/s  ${s.say.slice(0, 40)}`));
  }
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.addInitScript(([h, tm]) => { window.HANZI = h; window.TIMING = tm; }, [hanzi, timing]);
  await page.goto('file://' + path.join(dir, 'template.html') + '?id=' + id);
  await page.evaluate(() => window.ready);
  page.on('console', m => m.type() === 'error' && console.error(m.text()));
  const len = await page.evaluate(() => window.LEN);
  const cues = await page.evaluate(() => window.CUES);

  if (flag === '--still') { // last moment of every scene, for a quick look
    const durs = timing ? timing.dur : P.scenes.map(s => s.dur);
    let t0 = 0;
    for (const [i, dd] of durs.entries()) {
      await page.evaluate(t => render(t), t0 + dd - .3);
      await page.screenshot({ path: path.join(dir, 'out', `${id}-${i}.jpg`), type: 'jpeg', quality: 80 });
      t0 += dd;
    }
    return browser.close();
  }

  const silent = path.join(dir, 'out', id + '.video.mp4'), out = path.join(dir, 'out', id + '.mp4');
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', silent].map(String), { stdio: ['pipe', 'ignore', 'inherit'] });
  const n = Math.round(len * FPS);
  for (let f = 0; f < n; f++) {
    await page.evaluate(t => render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 300 === 0) process.stdout.write(`${id} ${f}/${n}\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();

  // mix: voice on top, music ducked under it, sound effects at their cues
  const args = ['-y', '-i', silent], lab = [], fl = [];
  let k = 1;
  if (voice) { args.push('-i', voiceFile); fl.push(`[${k}:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit[vo][vk]`); lab.push('[vo]'); k++; }
  if (music) {
    args.push('-stream_loop', '-1', '-i', music);
    fl.push(`[${k}:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:${len},afade=t=in:d=0.6,afade=t=out:st=${(len - 2).toFixed(2)}:d=2,volume=0.32[mu]`);
    fl.push(voice ? `[mu][vk]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[md]` : `[mu]anull[md]`);
    lab.push('[md]'); k++;
  } else if (voice) fl.push('[vk]anullsink');
  for (const [t, name, vol] of cues) {
    const f = path.join(dir, 'sfx', name + '.mp3');
    if (!fs.existsSync(f)) continue;
    args.push('-i', f);
    fl.push(`[${k}:a]aformat=sample_rates=44100:channel_layouts=stereo,adelay=${Math.round(t * 1000)}:all=1,volume=${vol}[s${k}]`);
    lab.push(`[s${k}]`); k++;
  }
  if (lab.length) {
    fl.push(`${lab.join('')}amix=inputs=${lab.length}:normalize=0:duration=longest,alimiter=limit=0.95,atrim=0:${len}[a]`);
    args.push('-filter_complex', fl.join(';'), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', len, '-movflags', '+faststart', out);
  } else args.push('-c', 'copy', '-movflags', '+faststart', out);
  const mix = spawnSync('ffmpeg', args.map(String), { encoding: 'utf8' });
  if (mix.status) { console.error(mix.stderr.slice(-2000)); process.exit(1); }
  fs.unlinkSync(silent);
  console.log('done', out, `${len.toFixed(1)}s`, voice ? 'voice:' + path.basename(voice) : 'no voice', music ? 'music:' + path.basename(music) : 'no music', `${cues.length} sfx`);
})();
