export default {
  uk: 'Рахує пульс, хоча вже давно порахувала',
  en: 'She finished counting his pulse a while ago',
  draw(g, t, k) { // close-up: two hands, Nina's watch
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, hb = u => { const q = k.frac(u); return Math.exp(-(((q - .1) / .05) ** 2)) + .55 * Math.exp(-(((q - .3) / .06) ** 2)); }, bt = t * k.lerp(1.02, .92, k.clamp(t / 40)), beat = hb(bt);
    k.bg(k.dark(bg, .3), bg); k.glow(-700, -420, 900, glow, .28);
    // window blinds, monitor far away, a drip that never hurries
    k.box(330, -450, 400, 380, k.mix(deep, mid, .45), 8); k.moon(560, -300, 40); k.range(12, i => k.box(330, -450 + i * 33, 400, 17, k.mix(bg2, mid, .35)));
    g.save(); if (k.tall) g.translate(92, -60); k.box(-560, -440, 330, 220, deep, 18); k.box(-544, -424, 298, 188, k.dark(bg, .5), 8); const W = []; for (let i = 0; i <= 90; i++) { const x = i / 90, q = bt - (1 - x) * 3.2; W.push([-536 + x * 282, -320 - 62 * hb(q) + 20 * Math.exp(-(((k.frac(q) - .18) / .03) ** 2))]); } k.line(W, '#5FE0A0', 5, { smooth: false }); k.glow(-254, W[90][1], 40, '#5FE0A0', .9); k.circle(-254, W[90][1], 6, pale); k.text(String(k.floor(k.lerp(61, 56, k.clamp(t / 40)))), -290, -392, 40, pop); g.restore();
    k.line([[120, k.T], [120, -330]], soft, 6); k.box(84, -430, 72, 130, k.a(pale, .5), 14); k.box(84, -380, 72, 80, k.a('#7FC8E8', .5), 14); k.line([[120, -300], [120, -230]], pale, 5); const dr = k.loop(t, 2.3); k.box(106, -240, 28, 56, k.a(pale, .35), 8); k.oval(120, -236 + 40 * dr * dr, 5, 7, 0, pale); k.line([[120, -184], [140, 20], [60, 200], [-120, 260]], k.a(pale, .55), 5);
    // blanket
    const br = 8 * k.osc(t, 4.6), bl = [[k.L - 60, 150 + br], [-560, 90 + br], [-200, 170 + br * .5], [160, 130], [520, 170], [k.R + 60, 120], [k.R + 60, k.B + 300], [k.L - 60, k.B + 300]]; k.blob(bl, k.mix(pale, bg2, .5)); k.blob(bl, k.grain(k.a(mid, .9), 0, 160, 200, 620)); k.range(9, i => k.line([[-900 + i * 230, 160], [-860 + i * 220, 330], [-920 + i * 235, k.tall ? k.B + 60 : 700]], k.a(pop, .28), 22));
    // the old hand, palm up
    const sq = k.seg(t, 31, 35, 'soft'), let1 = k.seg(t, 9, 11), O = { skin: '#E5B79A' }, c = k.lerp(.28, .56, sq), tw = .05 * k.wob(t, 2, 1.4) + .1 * k.pulse(t, 24, 29, .3) * k.sin(t * 5);
    k.shadow(40, 300, 460, 60, deep, .4);
    k.hand(-150, 170, 330, { skin: O.skin, sleeve: '#9FB6C4', rot: .1, flip: false, amb: .22, curl: [k.lerp(.15, .34, sq), c - .06 + tw, c + tw, c + .03 + tw, c + .08 + tw] });
    k.at(-150, 170, .1, 1, () => { k.range(4, i => k.line([[40 + i * 34, 30 - i * 6], [66 + i * 34, 36 - i * 8]], k.a('#A8604A', .3), 4)); k.line([[-40, 10], [20, 24], [70, 14]], k.a('#7FA6C9', .45), 7); k.line([[10, 24], [60, 48]], k.a('#7FA6C9', .35), 5); k.range(6, i => k.circle(60 + k.rand(i) * 90, -20 + k.rand(i + 9) * 70, 4 + 3 * k.rand(i + 3), k.a('#A8604A', .35))); k.box(-96, -66, 40, 132, k.mix('#7FC8E8', pale, .5), 8); k.box(-90, -20, 28, 60, pale, 3); });
    // Nina's hand from above: two fingers on the vein, later the whole hand
    const inn = k.seg(t, 1, 5), whole = k.seg(t, 37, 41), nx = k.lerp(560, 190, inn) + k.lerp(0, 40, whole), ny = k.lerp(-460, -78, inn) + 26 * whole - 3 * beat * inn * (1 - whole), rot = k.lerp(2.35, 2.42, whole);
    { const a = k.PI - .62 + .1 * whole, c = k.mix(k.cast.nina.inner, k.ambC, .144); k.tube([[nx - 200 * k.cos(a), ny - 200 * k.sin(a)], [nx - 1100 * k.cos(a), ny - 1100 * k.sin(a)]], [156, 210], c); }
    k.hand(nx, ny, 300, { skin: k.cast.nina.skin, sleeve: k.cast.nina.inner, rot: k.PI - .62 + .1 * whole, flip: true, amb: .18, curl: [k.lerp(.5, .42, whole), k.lerp(.2, .5, whole), k.lerp(.16, .55, whole), k.lerp(.75, .6, whole), k.lerp(.85, .66, whole)] });
    if (inn > .95 && whole < .3) k.range(2, i => { const u = k.frac(bt - .1 + i * .5); if (i === 0) k.circle(-42, 92, 12 + 60 * u, null, k.a(pop, .55 * (1 - u) * (1 - whole)), 6); });
    // the fob watch, true time, true second hand
    const sw = .16 * k.osc(t, 2.9) * Math.exp(-k.max(0, t - 5) * .06) + .05 * k.osc(t, 5), sa = k.PI - .62 + .1 * whole, wx = nx - 172 * k.cos(sa) + 3, wy = ny - 172 * k.sin(sa) + 118; k.at(wx + 40, wy - 60, sw, 1, () => { k.box(-34, -26, 68, 22, k.mix(glow, soft, .3), 8); k.range(5, i => k.oval(0, 2 + i * 12, i % 2 ? 3 : 6, 8, 0, null, k.mix(glow, soft, .3), 4)); k.circle(0, -15, 6, k.mix(glow, deep, .4)); k.circle(0, 158, 108, k.mix(glow, deep, .4)); k.circle(0, 158, 108, k.grain(deep, 0, 150, 90, 250)); k.at(0, 158, 0, 1, () => k.clock(0, 0, 92, { face: k.mix(pale, glow, .12), secC: pop })); k.oval(-34, 118, 34, 14, -.6, k.a('#FFFFFF', .4)); });
    // she stays: the light dims, the numbers soften
    k.alpha(.18 * k.seg(t, 42, 50), () => k.box(k.L, k.T, k.W, k.H, deep)); k.glow(-20, 110, 420, glow, .28 * whole); k.vignette(deep, .55);
  },
};
