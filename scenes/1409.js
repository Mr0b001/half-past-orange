export default {
  uk: 'Вікно відчинене. Муха має свою думку',
  en: 'The window is open. The fly has its own view',
  draw(g, t, k) { // macro on a pane
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, paint = k.mix(pale, bg2, .25);
    k.bg(k.mix(bg2, pale, .6), k.mix(bg2, bg, .5)); k.glow(520, -360, 620, glow, .9); k.cloud(-340 + t * 5, -260, 520, pale, soft); k.cloud(360 + t * 7, -120, 380, pale, soft);
    k.range(14, i => { const h = 90 + 160 * k.rand(i); k.box(-980 + i * 150, 330 - h, 152, h + 400, k.mix(bg, mid, .2 + .12 * (i % 3))); }); k.blob([[k.L - 90, 700], [k.L - 60, 180], [-700, 90], [-480, 240], [-200, 300], [60, 330], [400, 270], [700, 180], [k.R + 90, 300], [k.R + 90, 700]], k.mix('#7FA04A', bg, .35));
    if (k.tall) k.box(k.L, 640, k.W, k.B, k.mix('#7FA04A', bg, .35));
    // left: open. A curtain breathes there
    const br = 40 * k.osc(t, 6) + 20 * k.osc(t, 3.7);
    // right: the closed pane with a tired reflection
    k.box(30, k.T, k.R, k.H, k.a(mid, .13)); k.poly([[150, k.T], [330, k.T], [90, k.B], [30, k.B], [30, 200]], k.a('#FFFFFF', .22)); k.poly([[430, k.T], [480, k.T], [240, k.B], [190, k.B]], k.a('#FFFFFF', .2));
    k.range(22, i => k.circle(80 + k.rand(i) * 760, -430 + k.rand(i + 40) * 860, 3 + 4 * k.rand(i + 7), k.a(mid, .25)));
    for (const [x, w] of [[-30, 74], [k.R - 60, 90]]) { k.box(x, k.T, w, k.H, paint); k.box(x, k.T, w, k.H, k.grain(k.a(mid, .8), x + w * .3, 0, x + w * 1.3, 0)); } k.line([[-30, k.T], [-30, k.B]], k.a(deep, .3), 4); k.box(-52, 40, 30, 130, '#C9A04A', 14); k.box(-62, 150, 50, 24, '#C9A04A', 10);
    k.blob([[k.L - 20, k.T - 20, 1], [-560 + br * .4, k.T - 20, 1], [-520 + br, -200], [-590 + br * 1.5, 100], [-520 + br * 2.2, 420], [-570 + br * 2.4, k.B + 20, 1], [k.L - 20, k.B + 20, 1]], k.a(pale, .82)); k.range(4, i => k.line([[-640 - i * 80, k.T], [-630 - i * 80 + br * .8, 0], [-650 - i * 80 + br * 1.8, k.B]], k.a(mid, .28), 8));
    // flight plan: seven identical ideas, one walk, and the draught
    const bumps = [3.5, 6.2, 8.4, 10.2, 11.6, 25, 28.4, 31], walkA = [12.4, 24], bX = k.tall ? 190 : 330, base = u => [bX + 90 * k.sin(u * 1.1), -20 + 110 * k.sin(u * .77 + 1)];
    let x, y, r = -k.PI / 2, buzz = 1, near = 1; const wk = k.seg(t, 12.4, 14), wk2 = k.seg(t, 23.6, 24.6);
    const fly = base(t), b = k.max(0, ...bumps.map(s => k.pulse(t, s - .35, s + .5, .34))); [x, y] = fly; r = -k.PI / 2 + .5 * k.cos(t * 1.1); near = 1 + .22 * (1 - b);
    if (t > 12.4 && t < 24.6) { const u = t - 12.4, q = k.keys(u, [[1.6, 0], [4.4, 1], [6, 1], [9.4, 2], [12, 2]]), w = k.lerp(k.lerp([330, 40], [130, -30], k.min(1, q)), [92, 150], k.max(0, q - 1)), m = wk * (1 - wk2); x = k.lerp(x, w[0], m); y = k.lerp(y, w[1], m); r = k.lerp(r, k.PI * k.lerp(-.9, -1.4, k.seg(q, 1, 1.3)), m); near = k.lerp(near, 1, m); buzz = 1 - m; }
    const flee = t > 34; if (flee) { const s = [[34, base(34)], [36, [180, -200]], [38, [-20, -260]], [40, [-260, -160]], [42, [k.tall ? -330 : -420, 40]], [44, [-250, 130]], [46, [-160, -40]], [48, [-60, -190]], [50, [150, -160]], [52, [bX - 30, 0]]]; if (t < 52) { [x, y] = k.spline(t, s); const n = k.spline(t + .1, s); const v = k.atan2(n[1] - y, n[0] - x), r1 = r, m = k.seg(t, 34, 34.7) * (1 - k.seg(t, 51.2, 52)); let e = v - r1; e = k.atan2(k.sin(e), k.cos(e)); r = r1 + e * m; near = 1.2 + .15 * k.sin(k.PI * (t - 34) / 18); } else { [x, y] = base(t); x += (bX - 30 - base(52)[0]) * (1 - k.seg(t, 52, 55)); y += (0 - base(52)[1]) * (1 - k.seg(t, 52, 55)); near = 1.2 - .2 * k.max(k.pulse(t, 54, 55, .4), k.pulse(t, 56.6, 57.5, .4), k.pulse(t, 58.6, 59.4, .35)); b; } } // it was out, and came back to argue
    const hits = [...bumps, 54.5, 57, 59]; hits.forEach(s => { const u = (t - s) / .9; if (u > 0 && u < 1) { const [X, Y] = s > 50 ? [x, y] : base(s); k.circle(X, Y - 30, 20 + 90 * u, null, k.a(deep, .4 * (1 - u)), 5 * (1 - u) + 1); } });
    const step = t > 14 && t < 23 ? k.sin(t * 22) * .22 : 0, sh = 40 * (near - 1) * 4;
    k.at(x + 30 + sh, y + 34 + sh, r + k.PI / 2, 1, () => { k.oval(0, 30, 46, 84, 0, k.a(deep, .16)); });
    k.at(x, y, r + k.PI / 2, near * 1.12, () => {
      for (const S of [-1, 1]) k.range(3, i => { const a = (-.7 + i * .62) + step * (i % 2 ? 1 : -1) * S; k.line([[S * 24, 0 + i * 16 - 10], [S * (78 + 8 * (i === 1)), -50 + i * 56 + a * 16], [S * (104 + 10 * (i === 2)), -86 + i * 92 + a * 30]], deep, 8, { smooth: false }); });
      k.oval(0, 62, 42, 62, 0, '#3A4640'); k.oval(0, 62, 42, 62, 0, k.grain('#12201C', -8, 30, 40, 110)); k.range(3, i => k.line([[-34 + i * 3, 50 + i * 22], [0, 58 + i * 22], [34 - i * 3, 50 + i * 22]], k.a('#8FB59A', .5), 5));
      k.oval(0, -8, 40, 42, 0, '#4C5A50'); k.range(3, i => k.line([[-14 + i * 14, -40], [-14 + i * 14, 22]], k.a(deep, .5), 5));
      const wa = buzz * k.sin(t * 90) * .16; for (const S of [-1, 1]) { k.at(S * 16, -10, S * (-.42 - .55 * buzz + wa), 1, () => { k.blob([[0, 0, 1], [S * 44, 50], [S * 34, 130], [0, 150], [S * -14, 70]], k.a('#FFFFFF', buzz > .5 ? .38 : .55)); k.line([[0, 0], [S * 20, 70], [S * 12, 140]], k.a(deep, .35), 3); }); }
      k.oval(0, -56, 34, 26, 0, '#3A4640'); for (const S of [-1, 1]) { k.oval(S * 25, -60, 20, 26, S * .3, pop); k.oval(S * 25, -60, 20, 26, S * .3, k.grain('#4E1424', S * 20, -76, S * 34, -34)); k.oval(S * 22, -70, 5, 8, 0, k.a('#FFFFFF', .7)); k.line([[S * 7, -78], [S * 12, -98]], deep, 4); }
    });
    k.vignette(mid, .35);
  },
};
