// node tools/shot.mjs 0804 20 [width height]   one frame of a scene → out/0804-20.png
import fs from 'node:fs'; import { env, createCanvas, ROOT } from './env.mjs'; import { createKit } from '../kit.js';
const [id, t = 30, w = 1600, h = 900] = process.argv.slice(2); if (!/^\d{4}$/.test(id || '')) { console.error('Which minute? node tools/shot.mjs 0804 20'); process.exit(2); }
const s = (await import(`../scenes/${id}.js`)).default, c = createCanvas(+w, +h), g = c.getContext('2d'), k = createKit(env); k.use(id, g, +w, +h, +t); g.save(); s.draw(g, +t, k); g.restore();
fs.mkdirSync(ROOT + '/out', { recursive: true }); const f = `${ROOT}/out/${id}-${t}.png`; fs.writeFileSync(f, c.toBuffer('image/png')); console.log(f);
