export default {
  uk: 'Дві платівки нарешті йдуть у ногу',
  en: 'Two records finally fall into step',
  draw(g, t, k) { // straight down on the DJ
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cy = '#43DCD0', bL = t * 2, gap = k.keys(t, [[0, .46], [9, .62, 'lin'], [13, .4], [15, .46], [19, .2], [21, .26], [26, .06], [28, 0]]), bR = bL - gap, one = k.seg(t, 28, 31), cross = k.keys(t, [[0, -1], [8, -1], [10, -.5], [30, -.5], [36, .1], [48, .1], [55, 1]]);
    const kick = b => { const f = k.frac(b); return f < .84 ? Math.exp(-f * 5) : k.lerp(.015, 1, k.E.io((f - .84) / .16)); }, kl = kick(bL), kr = kick(bR);
    k.bg(k.mix(deep, bg, .5), k.mix(bg, deep, .3));
    // the crowd is only hands and hair, past the edge of the booth
    k.range(6, i => { const a = -1.1 + i * .44 + .3 * k.sin(t * .6 + i); k.poly([[0, -160], [k.sin(a) * 1500 - 90, -1200], [k.sin(a) * 1500 + 90, -1200]], k.a(i % 2 ? pop : cy, .1 + .12 * (i % 2 ? kr : kl))); });
    k.range(30, i => { const row = i % 3, x = -1080 + i * 74 + 20 * k.sin(t + i), y = -345 - row * 92 - 60 * k.rand(i), b = k.lerp(i % 2 ? bL : bR, bL, one), j = 26 * k.abs(k.sin(b * k.PI)) * (.4 + .6 * one), c = ['#E3AC88', '#7A4B34', '#C98B6B', '#F0C7AC'][i % 4]; k.at(x, y + j, 0, 1, () => { k.oval(0, 0, 58, 34, 0, k.mix([pop, mid, cy, '#8C6BE0'][i % 4], bg, .5)); k.circle(0, -4, 27, k.mix(['#1E1820', '#8A4528', '#D9A83A', deep][(i * 7) % 4], bg, .25)); if (i % 2 || one > .5) { const s = i % 4 < 2 ? 1 : -1; k.tube([[s * 42, 4], [s * 58, 36], [s * 40, 62 + 26 * k.abs(k.sin(b * k.PI))]], [24, 20, 15], k.mix(c, bg, .3)); k.circle(s * 40, 66 + 26 * k.abs(k.sin(b * k.PI)), 11, k.mix(c, bg, .25)); } }); });
    k.at(0, k.tall ? 40 : 62, 0, k.tall ? .92 : 1.08, () => {
    k.box(-590, -258, 1180, 560, k.a(deep, .6), 30); k.box(-600, -276, 1200, 560, k.mix(mid, deep, .35), 26); k.box(-600, -276, 1200, 560, k.grain(k.a(deep, .8), 0, -100, 200, 330), 26); k.box(-600, -276, 1200, 12, k.a(soft, .6), 6);
    // decks
    [[-352, bL, pop, kl, 0], [352, bR, cy, kr, 1]].forEach(([x, b, c, q, R]) => {
      k.box(x - 222, -246, 444, 496, k.mix(deep, mid, .2), 18); k.circle(x - 10, 10, 206, k.mix(soft, mid, .5)); for (let i = 0; i < 40; i++) { const a = i / 40 * k.TAU + b * 1.75; k.circle(x - 10 + k.cos(a) * 200, 10 + k.sin(a) * 200, 3.4, deep); }
      for (let w = 0; w < 2; w++) { const u = (k.frac(b) + w) / 2; k.circle(x - 10, 10, 206 + 170 * u, null, k.a(c, .7 * (1 - u) * (.45 + .55 * one)), 14 * (1 - u) + 2); }
      const hold = R ? k.pulse(t, 9.5, 27.5, .6) : 0, rot = b * 1.75 + (R ? .22 * k.sin(t * 9) * k.pulse(t, 12, 15, .4) + .16 * k.sin(t * 11) * k.pulse(t, 18, 21, .4) : 0); k.at(x - 10, 10, rot, 1 + .012 * q, () => { k.circle(0, 0, 188, k.mix(deep, '#000000', .35)); k.range(7, i => k.circle(0, 0, 176 - i * 15, null, k.a(soft, .13), 2)); for (const s of [0, k.PI]) { k.poly([[0, 0], [k.cos(s - .16) * 186, k.sin(s - .16) * 186], [k.cos(s + .16) * 186, k.sin(s + .16) * 186]], k.a(pale, .12)); } k.circle(0, 0, 66, c); k.circle(0, 0, 66, k.grain(k.dark(c, .4), 0, -10, 40, 60)); k.poly([[0, 0], [66, -10], [66, 10]], pale); k.circle(0, 0, 7, pale); });
      // tone arm rides
      k.circle(x + 172, -186, 34, k.mix(soft, mid, .3)); const ta = .02 * k.sin(b * 1.75) + t * .0025; k.line([[x + 172, -186], [x + 176, -20 + 10 * ta], [x + 122 - 40 * ta, 98]], pale, 9); k.at(x + 122 - 40 * ta, 98, .5, 1, () => k.box(-13, -8, 26, 40, c, 5));
      k.circle(x - 184, 214, 22, k.mix(mid, soft, .3)); k.circle(x - 184, 214, 12 + 5 * q, c); k.box(x + 188, 40, 18, 190, deep, 9); k.box(x + 176, 120 - 60 * (R ? gap : .1), 42, 24, soft, 6);
    });
    // mixer
    k.box(-112, -246, 224, 496, k.mix(deep, mid, .38), 16); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const a = -2 + 3 * k.rand(i * 3 + j) + (i === 0 && j === 1 ? 1.6 * k.pulse(t, 38, 48, 2) : 0); k.circle(-52 + i * 104, -196 + j * 62, 21, deep); k.line([[-52 + i * 104, -196 + j * 62], [-52 + i * 104 + 18 * k.sin(a), -196 + j * 62 - 18 * k.cos(a)]], i ? cy : pop, 6); }
    k.range(9, j => { for (const [x, q, c] of [[-16, kl, pop], [16, kr, cy]]) k.box(x - 11, 40 - j * 24, 22, 16, j / 9 < .25 + .7 * q ? (j > 6 ? glow : c) : deep, 3); }); k.box(-86, 188, 172, 14, deep, 7); k.box(-18 + cross * 68, 168, 36, 54, pale, 7); k.line([[cross * 68, 174], [cross * 68, 216]], pop, 5);
    // his hands
    const long = (x, y, s, o) => { const q = k.mix(o.sleeve, k.ambC, (o.amb || 0) * .8); k.at(x, y, o.rot, [1, o.flip ? -1 : 1], () => { k.box(-9 * s, -.27 * s, 6.8 * s, .54 * s, q); k.box(-9 * s, -.27 * s, 6.8 * s, .54 * s, k.grain(k.a(k.dark(q, .34), .8), 0, -.02 * s, 0, .32 * s)); }); return k.hand(x, y, s, o); };
    const skin = '#B97A56', sl = '#E8E2D0', eq = k.pulse(t, 38, 48, 2), onR = k.pulse(t, 9.5, 27.5, .9); const nudge = 12 * k.sin(t * 9) * k.pulse(t, 12, 15, .4) + 10 * k.sin(t * 11) * k.pulse(t, 18, 21, .4);
    const RX = k.lerp(210 + cross * 60, 300 + nudge, onR), RY = k.lerp(410, 200, onR) - 26 * k.sin(onR * k.PI); long(RX + 30, RY + 96, 196, { pose: 'flat', skin, sleeve: sl, rot: -k.PI / 2 - .12, amb: .12 });
    const lx = k.lerp(cross * 68, -52, eq), ly = k.lerp(200, -132, eq) - 26 * k.sin(eq * k.PI); long(lx - 4, ly + 138, 190, { pose: 'pinch', skin, sleeve: sl, rot: -k.PI / 2 + .34, flip: 1, amb: .12 });
    // headphones and somebody's lemonade that jumps with the kick
    k.at(-520, 330, .3, 1, () => { k.line([[-60, 30], [-50, -50], [30, -70], [80, 0]], deep, 18); k.oval(-62, 40, 28, 38, 0, k.mix(deep, mid, .5)); k.oval(84, 10, 28, 38, .5, k.mix(deep, mid, .5)); });
    });
    k.glow(0, -420, 700, k.mix(pop, glow, .3), .18 + .3 * kl * one); k.vignette(deep, .55);
  },
};
