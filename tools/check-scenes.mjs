// node tools/check-scenes.mjs [HH | HHMM …] [--shard=1/4]
// Every scene must load, have two titles of its own, fill the whole picture on a wide screen and on a phone,
// move, and be a pure function of time: the same second drawn twice gives the same picture.
import fs from 'node:fs'; import { env, createCanvas, ROOT } from './env.mjs'; import { createKit } from '../kit.js'; import v8 from 'node:v8'; import vm from 'node:vm';
v8.setFlagsFromString('--expose-gc'); const gc = vm.runInNewContext('gc'), breathe = () => new Promise(r => setImmediate(r)); // pictures live outside the JS heap: without this pause they pile up to many gigabytes
const args = process.argv.slice(2), want = args.filter(a => /^\d+$/.test(a)), [part, of] = (args.find(a => a.startsWith('--shard='))?.slice(8) || '1/1').split('/').map(Number);
const all = fs.readdirSync(ROOT + '/scenes').filter(f => /^\d{4}\.js$/.test(f)).map(f => f.slice(0, 4)).sort();
const ids = all.filter(id => !want.length || want.some(w => id.startsWith(w))).filter((_, i) => i % of === part - 1), bad = [], titles = {}; let peak = 0;
if (!ids.length) { console.error('no scenes match'); process.exit(2); }
if (all.length !== 1440) bad.push(`there are ${all.length} scenes, not 1440`);
const FORBIDDEN = /Math\.random|\bDate\b|performance\.|document\.|window\.|fetch\(|\bimport\s|require\(|setTimeout|requestAnimationFrame|localStorage/;
const k = createKit(env), shots = [[320, 180], [120, 260]].map(([w, h]) => { const c = createCanvas(w, h), g = c.getContext('2d'); return { w, h, g }; });
const draw = (s, id, { w, h, g }, t) => { g.clearRect(0, 0, w, h); k.cuts = s.cuts; k.use(id, g, w, h, t); g.save(); s.draw(g, t, k); g.restore(); return Buffer.from(g.getImageData(0, 0, w, h).data); };
for (const id of ids) {
  try {
    const src = fs.readFileSync(`${ROOT}/scenes/${id}.js`, 'utf8'), hit = src.match(FORBIDDEN); if (hit) bad.push(`${id} uses ${hit[0]}`);
    const s = (await import(`../scenes/${id}.js`)).default;
    for (const l of ['uk', 'en']) { if (!s[l]?.trim()) bad.push(`${id} has no title (${l})`); const key = l + s[l]?.toLowerCase(); if (titles[key]) bad.push(`${id} has the title of ${titles[key]}`); titles[key] = id; }
    for (const shot of shots) {
      const a = draw(s, id, shot, 20), b = draw(s, id, shot, 45), again = draw(s, id, shot, 20); let clear = 0; for (let i = 3; i < a.length; i += 4) if (a[i] < 250) clear++;
      if (clear) bad.push(`${id} ${shot.w}×${shot.h}: ${clear} pixels are not painted`); if (a.equals(b)) bad.push(`${id} ${shot.w}×${shot.h}: nothing moves`); if (!a.equals(again)) bad.push(`${id} ${shot.w}×${shot.h}: not a pure function of time`);
    }
  } catch (e) { bad.push(`${id} ${e.message}`); }
  gc(); await breathe(); const mb = process.memoryUsage().rss / 1e6; peak = Math.max(peak, mb); if (mb > 3000) { console.error(`stopped at ${id}: ${Math.round(mb)} MB of memory`); process.exit(3); }
}
console.log(`${ids.length} scenes checked, ${bad.length} problems, at most ${Math.round(peak)} MB of memory`); if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
