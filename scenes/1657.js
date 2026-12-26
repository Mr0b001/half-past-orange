export default {
  uk: 'Останній ковток неба дістався горобцю',
  en: 'The last sip of sky went to a sparrow',
  draw(g, t, k) { // the final puddle of the day shrinks to one drop
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, st = k.mix(mid, bg, .35), dry = k.keys(t, [[0, 0], [46, .86], [52, .97], [56, 1]]);
    k.bg(st); k.at(k.tall ? 38 : 0, 0, 0, k.tall ? .9 : 1, () => { // big worn setts, seen close and low
    k.range(k.tall ? 13 : 5, r0 => k.range(8, c => { const r = r0 - (k.tall ? 5 : 0), y = -420 + r * 215, x = -900 + c * 250 + (k.abs(r) % 2) * 125, q = k.rand(r * 9 + c + 90), p = [[x + 8, y + 10 + 8 * q], [x + 120, y + 2], [x + 238, y + 12], [x + 242, y + 104], [x + 232, y + 198], [x + 120, y + 206], [x + 12, y + 196], [x + 4, y + 100]], cl = k.mix(st, [pale, bg2, mid, '#B99A8A'][k.floor(q * 4)], .34); k.blob(p, cl); k.blob(p, k.grain(k.a(deep, .3), x + 100, y + 80, x + 260, y + 230)); }));
    const wet = k.mix(st, deep, .3), sh = m => [...Array(16).keys()].map(i => { const a = i / 16 * k.TAU, r = 1 + .16 * k.sin(a * 3 + 1) + .1 * k.sin(a * 5 + 4 * dry); return [20 + k.cos(a) * 470 * m * r, 90 + k.sin(a) * 235 * m * r]; });
    // tide marks: every half hour the puddle was smaller
    k.range(6, i => { const m = 1.08 - i * .16; if (m > 1 - dry * .97 - .02) k.blob(sh(m), k.a(wet, .16), k.a(deep, .22), 3); }); const m = k.max(.012, 1 - dry * .955); k.blob(sh(m + .05), k.a(wet, .8));
    // bird schedule
    const come = k.seg(t, 9, 11.6, 'out'), B = k.keys(t, [[11.6, [-440, 90]], [18, [-440, 90]], [19, [-370, 90]], [26, [-370, 90]], [27, [-300, 95]], [34, [-300, 95]], [35, [-225, 100]], [42, [-225, 100]], [43, [-165, 100]], [50, [-165, 100]], [51, [-128, 100]], [60, [-128, 100]]]), hopT = [18, 26, 34, 42, 50].reduce((a, h) => a + (t > h && t < h + 1 ? k.sin((t - h) * k.PI) : 0), 0), sips = [13, 15.5, 21, 23.5, 29, 31.5, 37, 39.5, 45, 47.6, 53.2], sip = sips.reduce((a, h) => a + k.pulse(t, h, h + 1.3, .35), 0), up = sips.reduce((a, h) => a + k.pulse(t, h + 1.2, h + 2.3, .4), 0), bx = t < 11.6 ? k.lerp(-1000, -440, come) : B[0], by = (t < 11.6 ? k.lerp(-460, 90, come) : B[1]) - 70 * hopT;
    const bird = () => k.bird(bx, by, 300, { pose: 'fly', to: 'stand', u: k.seg(t, 11.2, 11.6), flap: t * 4, face: 1, color: '#8E6A48', tilt: .62 * sip - .5 * up + .05 * k.sin(t * 3) });
    k.clip(sh(m), () => { k.box(k.L, k.T, k.W, k.H, k.lin(0, -150, 0, 330, '#8FC6D0', k.mix('#BFE0DC', glow, .5))); k.range(4, i => k.cloud(-420 + ((i * 290 + t * 8) % 1160), -20 + 210 * k.rand(i + 2), 100 + 40 * k.rand(i), '#FFFFFF')); k.blob([[430, -200, 1], [300, 330, 1], [560, 400, 1], [640, -200, 1]], k.mix(mid, deep, .2)); k.range(4, i => k.box(400 + i * 5, -90 + i * 95, 40, 60, glow, 4));
      if (t > 9) k.alpha(.75, () => k.at(0, 2 * by + 10, 0, [1, -1], bird)); { const u = k.frac(t / 21 + .35); k.at(-476 + 1100 * u, 204 - 260 * u, -.232, 1, () => { for (const q of [-5, 5]) k.line([[-60, q], [-190, q], [-330, q * 1.6]], k.a('#FFFFFF', .55), 6); k.blob([[-56, -4], [-10, -9], [34, -7], [50, 0], [34, 7], [-10, 9], [-56, 4]], '#FFFFFF'); k.blob([[6, -6, 1], [-22, -50, 1], [-34, -50, 1], [-14, -4, 1]], '#EAF2EE'); k.blob([[6, 6, 1], [-22, 50, 1], [-34, 50, 1], [-14, 4, 1]], '#C9DAD8'); k.blob([[-40, -3, 1], [-56, -20, 1], [-62, -20, 1], [-54, 0, 1], [-62, 20, 1], [-56, 20, 1], [-40, 3, 1]], '#EAF2EE'); k.oval(36, 0, 5, 4, 0, '#6A8A98'); }); }
      sips.forEach(h => { for (const d of [0, .5]) { const u = (t - h - .4 - d) / 2.2; if (u > 0 && u < 1) k.oval(bx + 176, 128, 220 * u * k.max(.2, m), 70 * u * k.max(.2, m), 0, null, k.a('#FFFFFF', .9 * (1 - u)), 6); } }); }, true);
    if (m > .03) k.blob(sh(m), null, k.a('#FFFFFF', .7), 4);
    // vapour: the rest of the sky goes home by itself
    k.range(14, i => { const u = k.loop(t, 5, i / 14), a = k.rand(i) * k.TAU, r = Math.sqrt(k.rand(i + 5)) * m; k.circle(20 + k.cos(a) * 430 * r + 16 * k.sin(u * 7 + i), 90 + k.sin(a) * 210 * r - 260 * u, 8 + 11 * u, k.a('#FFFFFF', .55 * k.sin(u * k.PI) * (1 - dry * .5))); });
    // an ant crosses the new land; a leaf boat runs aground
    const lf = [k.lerp(330, 130, k.clamp(dry * 1.2)) + 8 * k.sin(t * .8) * (dry < .5 ? 1 : 0), 150 - 20 * dry]; k.at(lf[0], lf[1], -.3 + .1 * k.sin(t) * (dry < .5 ? 1 : 0) + .4 * dry, 1, () => { k.blob([[-74, 0, 1], [-20, -32], [40, -26], [82, 0, 1], [40, 28], [-20, 32]], '#C9862A'); k.line([[-98, 0], [82, 0]], '#8A5A1E', 6); k.range(3, i => { k.line([[-34 + i * 34, 0], [-14 + i * 34, -20]], '#8A5A1E', 4); k.line([[-34 + i * 34, 0], [-14 + i * 34, 20]], '#8A5A1E', 4); }); });
    k.range(5, i => { const u = t * 20 - i * 96 - 60 - 22 * k.rand(i); const x = 430 - u * .62, y = 330 - 50 * k.sin(u / 200) + i * 2; if (u > -60) k.at(x, y, k.PI + .1, 1, () => { for (const [q, r] of [[-15, 9], [0, 6], [12, 7]]) k.oval(q, 0, r + 2, r, 0, deep); k.range(3, j => { const w = 5 * k.sin(t * 14 + j * 2); k.line([[-4 + j * 5, 0], [-9 + j * 9 + w, 17]], deep, 3); k.line([[-4 + j * 5, 0], [-9 + j * 9 - w, -17]], deep, 3); }); }); });
    if (t > 9) { k.shadow(bx - 6, 98, 96 * (t < 11.6 ? come : 1), 13); bird(); }
    // the last drop hangs on the beak and has a whole sun in it
    const dp = k.pulse(t, 54.2, 57.6, .4); if (dp > 0) { k.glow(bx + 128, by - 214, 150 * dp, glow, .9); k.at(bx + 128, by - 206, 0, dp, () => { k.blob([[0, -34, 1], [20, 0], [0, 20], [-20, 0]], '#8FC6D0', '#FFFFFF', 4); k.circle(-6, 0, 6, '#FFFFFF'); }); }
    if (t > 57.4) k.range(9, i => { const u = (t - 57.4) / 2.6, a = -k.PI * (.1 + .8 * i / 8); k.line([[bx + 128 + k.cos(a) * (40 + 110 * u), by - 210 + k.sin(a) * (40 + 110 * u)], [bx + 128 + k.cos(a) * (66 + 140 * u), by - 210 + k.sin(a) * (66 + 140 * u)]], k.a('#FFFFFF', 1 - u), 8); });
    });
  },
};
