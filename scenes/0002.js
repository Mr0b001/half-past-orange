export default {
  uk: 'Між двома шумами хтось каже добраніч',
  en: 'Between two kinds of static someone says goodnight',
  draw(g, t, k) { // macro: an old radio, one hand, one station
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    const n = k.spline(t, [[0, -330], [5, -190], [9, 20], [12, 190], [15, 250], [18, 150], [21, 112], [24, 120], [33, 120], [36, 170], [39, 176], [42, 112], [45, 121], [60, 121]]) + (t < 20 ? 6 * k.wob(t, 2, 2) : 0);
    const clear = Math.exp(-(((n - 120) / 26) ** 2)), wood = k.mix(bg2, '#6B3B2E', .42), end = k.seg(t, 53, 58);
    k.bg(k.dark(wood, .25), k.dark(wood, .5)); k.range(26, i => { const y = k.T + i * k.H / 25; k.line([[k.L, y], [-200, y + 18 * k.rand(i)], [300, y - 12 * k.rand(i + 9)], [k.R, y + 8]], k.a(deep, .22), 3 + 4 * k.rand(i + 30)); });
    // loudspeaker cloth, breathing with the sound
    const amp = 1 - clear, cy = -262; k.box(-640, -470, 1280, 300, deep, 40); k.box(-622, -454, 1244, 268, k.mix(bg, mid, .35), 30);
    k.clip(c => c.roundRect(-622, -454, 1244, 268, 30), () => {
      k.range(42, i => k.line([[-622 + i * 30.3, -460], [-622 + i * 30.3 + 6 * k.sin(t * 9 + i) * amp, -180]], k.a(deep, .4), 5)); k.range(10, i => k.line([[-630, -446 + i * 29], [630, -446 + i * 29]], k.a(soft, .13), 5));
      const pts = []; for (let i = 0; i <= 110; i++) { const x = -640 + i * 11.7, env = k.cos(x / 640 * 1.4), voice = k.sin(x / 46 - t * 5) * k.sin(x / 170 + t * 1.9) * (.55 + .45 * k.sin(t * 2.7)), nf = k.floor(t * 12), noise = k.lerp(k.rand(i + nf * 111), k.rand(i + nf * 111 + 111), t * 12 - nf) * 2.3 - 1.15; pts.push([x, cy - 20 + env * (voice * 105 * clear + noise * 88 * amp) * (1 - end * .8)]); }
      k.line(pts, k.a(k.mix(pop, glow, clear), .3), 18, { smooth: clear > .5 }); k.line(pts, k.mix(pop, glow, clear), 6, { smooth: clear > .5 });
    });
    // the dial
    k.box(-640, -120, 1280, 250, deep, 30); k.box(-620, -102, 1240, 214, k.lin(0, -102, 0, 112, k.mix(glow, pop, .22), k.mix(glow, deep, .32)), 22); k.box(-620, -102, 1240, 214, k.a(deep, .3 + .35 * end + .03 * k.wob(t, 5, 8) * amp), 22); k.glow(120, 0, 420, glow, .5 * clear * (1 - end * .6));
    for (let i = -20; i <= 20; i++) { const x = i * 29; k.line([[x, -84], [x, i % 5 ? -56 : -34]], deep, i % 5 ? 4 : 8); } [84, 88, 92, 96, 100, 104, 108, 112].forEach((v, i) => k.text(v, -508 + i * 145, 12, 54, deep, { weight: 800 }));
    k.range(5, i => k.line([[-560 + i * 40, 76], [560 - i * 90, 76]], k.a(deep, .2), 3)); k.range(24, i => { const x = -560 + i * 48; if (k.rand(i) > .35) k.box(x, 66, 14 + 26 * k.rand(i + 4), 10, k.a(deep, .55), 4); });
    k.box(n - 5, -112, 10, 234, '#E8344A', 4); k.box(n - 12, -112, 24, 26, '#E8344A', 6); k.box(n + 8, -102, 8, 214, k.a(deep, .25));
    k.poly([[-560, -102], [-420, -102], [-520, 112], [-610, 112]], k.a(pale, .14));
    // knobs
    const knob = (x, y, r, a, c) => { k.shadow(x + 14, y + 26, r * 1.25, r * 1.1, deep, .6); k.circle(x, y, r, deep); k.at(x, y, a, 1, () => k.range(28, i => k.at(0, 0, i / 28 * k.TAU, 1, () => k.box(r - 10, -5, 14, 10, k.mix(deep, mid, .5), 3)))); k.circle(x, y, r * .82, c); k.circle(x, y, r * .82, k.grain(k.a(deep, .9), x - r * .2, y - r * .3, x + r * .7, y + r * .8)); k.at(x, y, a, 1, () => k.box(-6, -r * .76, 12, r * .34, pale, 5)); };
    knob(-390, 300, 92, -.8 - end * 1.5, k.mix(pale, mid, .45)); k.range(4, i => k.box(-230 + i * 84, 250, 68, 88 - (i === 1 ? 24 : 0), i === 1 ? k.mix(soft, mid, .3) : pale, 9)); k.range(4, i => k.box(-230 + i * 84, 250, 68, 88 - (i === 1 ? 24 : 0), k.grain(k.a(mid, .9), 0, 270, 0, 370), 9));
    const kx = 270, ky = 290, a = n / 190; knob(kx, ky, 138, a, k.mix(pale, glow, .2));
    // the hand: turns, lets go and listens, comes back when the voice drifts, then finds the volume knob
    const away = k.keys(t, [[24.4, 0], [26.6, 1], [35.2, 1], [37, 0], [46.6, 0], [48.6, 1]]), vol = k.anti(t, 49.4, 52.2, .03, .02), close = 1 - k.max(k.seg(t, 24, 24.4) - k.seg(t, 36.9, 37.2), k.seg(t, 46.2, 46.6)) + k.seg(t, 52.2, 52.5) - k.seg(t, 58.2, 58.6), beat = away * (1 - vol) * k.max(0, k.sin(t * 5)) * k.seg(t, 28, 29);
    const w1 = k.arc([kx + 176, ky + 196], [kx + 236, ky + 262], away, 24), w2 = k.arc(w1, [-390 + 128, 300 + 176], vol, 70), sc = k.lerp(290, 262, vol), ta = a * .3 * (1 - away) + end * -.35 * vol; const cr = k.cos(ta), sr = k.sin(ta), ccx = k.lerp(kx, -390, vol), ccy = k.lerp(ky, 300, vol), dx = w2[0] - ccx, dy = w2[1] - ccy;
    const longArm = (x, y, r, s, c, am, L = 2000) => k.at(x, y, r, [1, -1], () => { const q = k.mix(c, k.ambC, am * .8); k.box(-L, -.27 * s, L - 2.3 * s, .54 * s, q); k.box(-L, -.27 * s, L - 2.3 * s, .54 * s, k.grain(k.a(k.dark(q, .34), .8), 0, -.02 * s, 0, .32 * s)); }); // the sleeve goes on past the wide frame
    if (k.tall) longArm(ccx + dx * cr - dy * sr, ccy + dx * sr + dy * cr, -2.32 + ta * .8, sc, k.mix(mid, pop, .3), .18);
    k.shadow(ccx + 60, ccy + 70, 150, 90, deep, .45 * close); k.hand(ccx + dx * cr - dy * sr, ccy + dx * sr + dy * cr, sc, { skin: '#C98B6B', sleeve: k.mix(mid, pop, .3), rot: -2.32 + ta * .8, flip: true, amb: .18, curl: [.12 + .3 * close, .16 + .34 * close + .14 * beat, .2 + .34 * close, .26 + .32 * close, .34 + .3 * close] });
    k.vignette(deep, .7);
  },
};
