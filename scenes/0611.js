export default {
  uk: 'Вона не спить від шостої. Це секрет',
  en: 'She has been awake since six. It is a secret',
  draw(g, t, k) { // the same coffee, seen from the pillow
    if (k.tall) { const z = 0.8; g.translate(-60, 40); g.scale(z, z); k.L = (k.L + 60) / z; k.R = (k.R + 60) / z; k.T = (k.T - 40) / z; k.B = (k.B - 40) / z; k.W /= z; k.H /= z; }
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, op = k.seg(t, 35, 40), wall = k.mix(k.mix(bg, bg2, .3), soft, .25 * op); k.bg(k.mix(wall, mid, .12), wall); k.range(14, i => k.line([[-1240 + i * 190, k.T], [-1240 + i * 190, k.B]], k.a(soft, .3), 46, { smooth: false }));
    // his shadow grows on the wall, stops, goes on
    const sx = k.spline(t, [[0, 900], [8, 640], [14, 610], [26, 330], [34, 330], [38, -260], [44, -250], [47, 250], [60, 330]]), ss = k.spline(t, [[0, .8], [14, 1], [28, 1.25], [60, 1.25]]), c = k.mix(wall, mid, .55); k.layer(() => k.at(sx, 40, 0, ss, () => { k.blob([[-70, -250], [-10, -330], [70, -300], [90, -210], [60, -140], [140, -60], [170, 500], [-150, 500], [-120, -60], [-40, -140]], c); k.tube([[-90, 0], [-190, 60], [-270, k.keys(t, [[33, 10], [35.4, 60], [36.6, -100], [41.4, -100], [42.4, 60]])]], [80, 60, 46], c); if (t < 32) { k.blob([[-330, -70, 1], [-250, -70, 1], [-260, 0], [-320, 0]], c); } }), { alpha: .85 });
    k.beam([[k.L - 40, k.tall ? k.T : -500], [k.L + (k.tall ? 420 : 200), k.tall ? k.T - 100 : -700], [500, 500], [-300, 700]], glow, .5 * op);
    // pillow
    const P = [[-620, 120], [-560, -120], [-300, -230], [40, -210], [330, -150], [430, 60], [380, 330], [-560, 380]]; k.blob(P, k.mix(pale, '#FFFFFF', .5)); k.blob(P, k.grain(k.a(mid, .55), -60, -140, 60, 420)); k.line([[-300, -160], [-250, -110], [-262, -60]], k.a(mid, .35), 7); k.line([[270, -90], [230, -60], [240, 0]], k.a(mid, .35), 7);
    const peek = k.max(k.pulse(t, 2.5, 6.6, .25), k.pulse(t, 16, 19, .3), k.pulse(t, 23, 24.6, .2)) * .75, wake = k.seg(t, 46, 47.5), sniff = k.pulse(t, 31, 35, .5), hold = k.pulse(t, 10, 14.5, .4), smile = k.keys(t, [[7, .1], [8, .5], [10, .5], [10.6, -.1], [14, -.1], [16, .4], [31, .3], [34, .9], [36, .5], [45, .6], [47, 1]]);
    k.at(-70 + 6 * k.osc(t, 4.6), 84 - 8 * sniff - 20 * wake, -1.12 + .5 * wake + .05 * sniff, 1, () => { k.face(0, 0, 212, { look: { ...k.cast.hanna, glasses: 0 }, view: 'front', turn: .35 + .25 * wake, bust: false, eyes: k.max(peek, wake * k.blink(t)), gaze: [t < 10 ? .9 : .7, wake ? 0 : .4], mouth: [smile, 'open', k.pulse(t, 48, 54, .25)], brow: k.max(peek * .8, wake * .7) - .5 * hold }); k.range(3, i => { for (const s of [-1, 1]) k.line([[s * 128 + 30, 0 + i * 15], [s * (152 + 4 * i) + 26, -8 + i * 20]], k.a('#B06A5E', .4 + .4 * smile), 4); }); });
    // blanket pulled to the chin
    const b = 16 * hold + 60 * wake, B = [[-1300, 300, 1], [-620, 250], [-380, 226 + b], [-150, 300 + b - 30 * hold], [120, 336 + b - 40 * hold], [330, 420], [520, 1500, 1], [-1300, 1500, 1]]; k.blob(B, k.mix(pop, bg2, .15)); k.blob(B, k.grain(k.a(k.dark(pop, .4), .8), -100, 330, -300, 700)); k.range(14, i => k.circle(-800 + i * 86 , 410 + 80 * (i % 2) + 10, 20, k.a(pale, .5))); k.tube([[-640, 262], [-380, 238 + b], [-150, 312 + b - 30 * hold], [120, 348 + b - 40 * hold], [330, 430]], 38, k.mix(pale, soft, .3));
    // fingers at the hem
    k.range(4, i => k.tube([[-190 + i * 40, 360 + b - 30 * hold], [-186 + i * 40, 322 + b - 34 * hold], [-182 + i * 40, 290 + b - 34 * hold]], [40, 38, 32], '#EFC7AD')); 
    // table, clock, glasses, cup arrives
    k.box(330, 300, 1000, 40, k.mix(mid, deep, .3), 8); k.box(360, 340, 1000, 1200, k.mix(mid, deep, .15)); k.box(360, 340, 1000, 1200, k.grain(k.a(deep, .6), 500, 340, 560, 800)); k.clock(690, 190, 100, { face: pale, rim: pop }); for (const s of [-1, 1]) k.line([[690 + s * 60, 270], [690 + s * 78, 302]], pop, 14);
    const cu = k.keys(t, [[26, 0], [31.6, 1, 'soft']]), hx = k.lerp(1500, 418, cu), hy = k.lerp(60, 298, cu) + 5 * k.osc(t, 1.1) * (1 - cu), gone = k.seg(t, 33, 35.5), cup = (x, y) => { k.oval(x, y - 6, 128, 18, 0, pale); k.oval(x, y - 10, 90, 10, 0, k.mix(pale, mid, .3)); const q = [[x - 78, y - 150, 1], [x + 78, y - 150, 1], [x + 66, y - 60], [x + 34, y - 14], [x - 34, y - 14], [x - 66, y - 60]]; k.blob(q, pop); k.blob(q, k.grain(k.dark(pop, .4), x - 20, y - 130, x + 70, y)); k.line([[x + 76, y - 128], [x + 126, y - 104], [x + 70, y - 60]], pop, 17); k.oval(x, y - 150, 78, 15, 0, '#4A2A22'); k.oval(x - 10, y - 152, 50, 7, 0, '#7A4A34'); };
    if (t > 26) { cup(hx, hy); if (gone < 1) k.hand(hx + 285 + 460 * gone, hy + 40 - 60 * gone, 210, { pose: 'flat', rot: 3.05, flip: true, skin: k.cast.jozef.skin, sleeve: '#8FB0A8' }); k.steam(hx - 20, hy - 158, { h: 300, w: 56, alpha: .75, n: 4 });
      const w = k.seg(t, 30, 33) * (1 - k.seg(t, 50, 56)); k.tube(k.range ? [[hx - 60, hy - 250], [270, -10 + 20 * k.osc(t, 3)], [180, 40 - 14 * k.osc(t, 3)], [120, 20]] : [], [10, 44, 26, 4], k.a(pale, .4 * w)); }
    k.vignette(mid, .4);
  },
};
