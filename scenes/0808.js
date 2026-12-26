export default {
  uk: 'Мав бути лебідь. Качка теж непогано',
  en: 'It was meant to be a swan. A duck will do',
  draw(g, t, k) { // macro from above: milk decides for itself
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cof = '#8A5233', foam = '#FFF6E4';
    k.bg(k.mix(bg, soft, .3)); k.range(9, i => { const y = -1100 + i * 250; k.box(k.L, y, k.W, 244, k.mix(bg, mid, .1 + .08 * (i % 2))); for (let j = 0; j < 4; j++) k.line([[k.L, y + 40 + j * 55], [-200, y + 50 + j * 55 + 14 * k.sin(i + j)], [300, y + 36 + j * 55], [k.R, y + 48 + j * 55]], k.a(mid, .22), 3); });
    k.oval(60, 70, 470, 455, 0, k.a(deep, .16)); k.circle(0, 10, 452, pale); k.circle(0, 10, 452, k.grain(k.a(mid, .6), 60, 60, 420, 420)); k.circle(0, 10, 372, null, k.a(mid, .35), 6);
    k.oval(34, 44, 352, 346, 0, k.a(deep, .22)); k.at(0, 0, .5, 1, () => { k.box(310, -34, 150, 68, pop, 34); k.box(310, -34, 150, 68, k.grain(k.a(deep, .6), 380, -20, 380, 60), 34); }); k.circle(0, 0, 334, pop); k.circle(0, 0, 334, k.grain(k.a(deep, .6), 60, 60, 300, 260)); k.circle(0, 0, 312, k.light(pop, .25)); k.circle(6, 8, 298, k.dark(cof, .25));
    const pour = k.seg(t, 4, 5) * (1 - k.seg(t, 29, 30)), wake = k.seg(t, 36, 39);
    k.clip(c => c.arc(6, 8, 292, 0, k.TAU), () => {
      k.circle(6, 8, 292, k.rad(-40, -60, 30, 340, '#B87A4C', cof)); k.circle(6, 8, 292, k.grain('#6E3D24', 40, 60, 260, 260));
      k.range(26, i => { const a = k.rand(i) * k.TAU + t * .02, r = 270 - 34 * k.rand(i + 30); k.circle(6 + k.cos(a) * r, 8 + k.sin(a) * r, 5 + 8 * k.rand(i + 60), null, k.a(foam, .55), 3); });
      // white cloud that wants to become a bird
      const b = k.seg(t, 5, 15, 'soft'), wing = k.seg(t, 13, 20), nk = k.seg(t, 19, 27), blot = k.seg(t, 27, 30, 'elastic'), swim = k.spline(t, [[0, 0], [35, 0], [39, 66], [43, 20], [47, 70], [51, 74], [55, 20], [60, 84]]), a0 = .13 * k.osc(t, 3.1) * wake + .34 * k.pulse(t, 50.4, 53, .5), bob = 12 * k.osc(t, 1.55) * wake, sz = k.lerp(1, .74, k.seg(t, 35, 38.5, 'soft'));
      if (wake > 0) k.range(5, i => { const u = k.loop(t, 4, i / 5); k.line([[-190 + swim - 60 * u, 110 + 40 * u], [-60 + swim, 150 + 60 * u], [90 + swim, 130 + 50 * u], [190 + swim + 60 * u, 90 + 40 * u]], k.a(foam, .75 * (1 - u) * k.min(1, u * 5) * wake), 10); });
      // three drops of foam have made up their minds as well
      k.range(3, i => { const u = k.seg(t, 39.5 + i * 2.6, 41.3 + i * 2.6, 'back'), X = -128 - i * 62 + .7 * k.lerp(swim, 40, .3 * i), y = 108 - i * 34 + 9 * k.osc(t, 1.3, i * .27); if (u > 0) k.at(X, y, .16 * k.osc(t, 1.3, i * .27 + .2), .92 * u, () => { k.line([[-44, 24], [0, 34], [46, 22]], k.a(foam, .5), 6); k.blob([[-46, -8, 1], [-24, 18], [14, 20], [34, 0], [14, -12], [-20, -4]], foam); k.circle(24, -22, 19, foam); k.poly([[40, -28], [60, -20], [40, -14]], '#E3B04A'); k.circle(29, -26, 3.6, deep); k.line([[-16, 4], [2, 10], [12, 2]], k.mix(cof, '#D9A878', .3), 4); }); });
      k.at(swim - 6, 26 + bob, a0, sz, () => {
        const S = p => p.map(([x, y, z]) => [x * k.lerp(.12, 1, b), 40 + (y - 40) * k.lerp(.12, 1, b), z]); if (b > 0) { k.blob(S([[-205, 10, 1], [-150, 62], [-60, 138], [60, 140], [150, 80], [160, 10], [90, -20], [-20, 6], [-110, 12]]), foam); k.blob(S([[-205, 10, 1], [-150, 62], [-60, 138], [60, 140], [150, 80], [160, 10], [90, -20], [-20, 6], [-110, 12]]), k.grain(k.a('#D9A878', .8), 0, 40, -40, 170)); }
        if (wing > 0) k.range(3, i => { const w = k.clamp(wing * 3 - i); if (w > 0) k.tube([[100 - i * 16, 34 + i * 26], [20 - i * 10, 66 + i * 24], [k.lerp(20, -110 + i * 24, w), 48 + i * 26 - (12 * k.osc(t, 1.3) * wake + 70 * k.pulse(t, 42.4, 46, .6) * k.abs(k.sin(t * 6))) * w]], [11, 14, 4], k.mix(cof, '#D9A878', .3)); });
        if (nk > 0) { const n = k.range ? k.clamp(nk * 1.6) : 1, top = -78; k.tube([[112, 40], [k.lerp(112, 128, n), k.lerp(40, -20, n)], [k.lerp(112, 116, n), k.lerp(40, top, n)]], [96, 74, 62], foam); if (nk > .55) { const h = k.clamp((nk - .55) / .45); k.circle(118, top - 12, 66 * h + 7 * blot, foam); k.circle(118, top - 12, 66 * h + 7 * blot, k.grain(k.a('#D9A878', .7), 110, top, 70, top + 70)); const q = blot; k.blob([[166, top - 34], [166 + 74 * q, top - 26], [166 + 86 * q, top - 6, 1], [166 + 62 * q, top + 10], [166, top + 16]], '#E3B04A'); k.line([[170, top - 6], [166 + 70 * q, top - 8]], '#A9742A', 4); } }
        if (t > 33.6) { const e = k.seg(t, 33.6, 34.2); k.circle(136, -106, 10 * e * (.25 + .75 * k.blink(t, 3)) + 1, deep); k.circle(139, -110, 3 * e, foam); }
        const quack = k.pulse(t, 46, 48.4, .2); if (quack > 0) for (const a of [-.4, 0, .4]) k.line([[262 + 10 * quack, -90 + a * 60], [290 + 14 * quack, -92 + a * 110]], k.a(foam, quack), 8);
      });
      if (pour > 0) { const jx = 40 * k.sin(t * 2.4) * k.lerp(1, .5, k.seg(t, 14, 16)); k.range(3, i => { const u = k.loop(t, .9, i / 3); k.oval(140 + jx * .4, -40, 30 + 70 * u, 24 + 50 * u, 0, null, k.a(foam, .6 * (1 - u) * k.min(1, u * 5) * pour), 6); }); }
      // a crumb for the duck
      const cr = k.seg(t, 49, 50.2, 'in2'); if (t > 49) k.circle(214, k.lerp(-300, -20 + 4 * k.osc(t, 2), cr), 15 - 3 * cr, '#D9A05A');
    });
    k.at(0, 0, 0, 1, () => { const p = []; k.line([[-216, -190], [-262, -110], [-272, -20]], k.a(pale, .55), 15); });
    // jug and barista
    const away = 1 - k.seg(t, .2, 3.4) + k.seg(t, 30, 34, 'in2'), wig = 1 - k.seg(t, 28.4, 30), jx = 150 + 26 * k.sin(t * 2.4) * wig - 24 * k.sin(t * 5) * k.pulse(t, 19, 29, .7) + 640 * away, jy = -46 + 16 * k.sin(t * 1.9) * wig - 620 * away;
    if (pour > 0) k.tube([[jx, jy], [jx - 8, jy + 26]], [24 * pour, 15 * pour], foam);
    k.oval(jx + 170, jy - 60, 150, 140, 0, k.a(deep, .18)); k.at(jx, jy, -.76, 1, () => { k.blob([[0, 0, 1], [44, -46], [120, -110], [226, -98], [272, 0], [226, 98], [120, 110], [44, 46]], k.mix(mid, pale, .62)); k.blob([[0, 0, 1], [44, -46], [120, -110], [226, -98], [272, 0], [226, 98], [120, 110], [44, 46]], k.grain(k.a(deep, .6), 140, 20, 200, 130)); k.blob([[22, 0, 1], [60, -34], [126, -86], [216, -78], [250, 0], [216, 78], [126, 86], [60, 34]], k.mix(mid, deep, .2)); k.blob([[22, 0, 1], [76, -28], [136, -66], [206, -58], [232, 6], [200, 62], [130, 62], [70, 28]], foam); k.line([[88, -84], [160, -100], [226, -82]], k.a(pale, .8), 7); });  { const wx = jx + 236 + 80 + 44, wy = jy - 224 + 132 - 42, sl = k.mix(deep, pop, .4); k.at(wx, wy, -2.33, 1, () => { k.box(-1700, -66, 1150, 132, sl); k.box(-1700, -66, 1150, 132, k.grain(k.a(k.dark(sl, .34), .8), 0, -5, 0, 78)); }); k.hand(wx, wy, 246, { rot: -2.33, skin: '#C98A60', sleeve: sl, pose: 'grip', behind: q => { const [a, b] = q.grip; k.tube([[a, b - 124], [a, b - 60], [a, b + 44]], [66, 46, 46], k.mix(mid, pale, .45)); k.tube([[a, b - 124], [a, b - 60], [a, b + 44]], [66, 46, 46], k.grain(k.a(deep, .6), a, b, a + 26, b)); } }); }
    // biscuit
    k.at(-300, 292, -.5, 1, () => { k.box(-70, -28, 150, 62, k.a(deep, .2), 30); k.box(-78, -36, 150, 62, '#D9A05A', 30); k.box(-78, -36, 150, 62, k.grain('#A66A2C', 0, -20, 10, 40), 30); k.range(7, i => k.oval(-56 + i * 18, -12 + 14 * (i % 2), 7, 4, i, pale)); });
  },
};
