export default {
  uk: 'Одну бульбашку лишають на чорний день',
  en: 'One bubble is always saved for a bad day',
  draw(g, t, k) { // macro: bubble wrap
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, R = 66, W = 156, H = 136, base = k.mix(bg, mid, .28);
    k.bg(k.mix(base, pale, .15), base); g.fillStyle = k.speck(k.a(deep, .12), .15); g.fillRect(k.L, k.T, k.W, k.H);
    // what was wrapped in it: a blue vase, still half dressed
    k.blob([[-700, -520], [-420, -520], [-330, -260], [-440, 60], [-560, 320], [-760, 420], [-1100, 380], [-1100, -520]], k.a('#3F7F9C', .35));
    const pos = (c, r) => [c * W + (r % 2 ? W / 2 : 0), r * H], key = (c, r) => c * 100 + r;
    // order of happiness: slow, faster, a storm of it, then the last one
    const path = [[-2, -2], [-1, -2], [0, -2], [1, -2], [1, -1], [0, -1], [-1, -1], [-2, -1], [-2, 0], [-1, 0], [1, 0], [2, 0], [1, 1], [0, 1], [-1, 1], [-2, 1], [-2, 2], [-1, 2], [0, 2], [1, 2], [2, 2]], T = []; { let q = 2.5; path.forEach((_, i) => { T.push(q); q += i < 4 ? 2.6 - i * .3 : i < 18 ? 1.36 : 1.1; }); }
    const end = T[T.length - 1], saved = key(0, 0), kidT = 55.2, when = {}; path.forEach((p, i) => { when[key(...p)] = T[i]; }); when[saved] = kidT;
    const rr = k.tall ? 9 : 5, cc = k.tall ? 4 : 7; for (let r = -rr; r <= rr; r++) for (let c = -cc; c <= cc; c++) { const [x, y] = pos(c, r), tp = when[key(c, r)] ?? (k.rand(c * 31 + r + 400) > .9 ? -9 : 99), d = t - tp, sq = k.seg(t, tp - .28, tp) * (d < 0 ? 1 : 0);
      const e = k.seg(d, 0, .12, 'lin'), sq1 = d < 0 ? sq : 1; // the dome goes flat within a tenth of a second
      if (e < 1) k.alpha(1 - e, () => { const sq = sq1, s = 1 - .06 * sq - .14 * e; k.circle(x + 9 - 5 * sq, y + 12 - 7 * sq, R * s, k.a(deep, .22)); k.circle(x, y, R * s, k.a(pale, .62)); k.circle(x, y, R * s, null, k.a('#FFFFFF', .75), 4); k.circle(x + R * .12, y + R * .14, R * .74, k.a(mid, .16)); if (sq > 0) { k.oval(x + 4, y + 6, R * .5 * sq, R * .38 * sq, -.7, k.a(deep, .3 * sq)); k.circle(x, y, R * (.62 + .2 * sq), null, k.a('#FFFFFF', .6 * sq), 4); } k.oval(x - R * .36, y - R * .4, R * .27, R * .15, -.7, '#FFFFFF'); k.circle(x + R * .42, y + R * .42, R * .1, k.a('#FFFFFF', .7)); if (key(c, r) === saved && t > end) k.circle(x, y, R + 9 + 4 * k.osc(t, 2.4), null, k.a(glow, .8 * k.seg(t, end, end + 1.5) * (1 - k.seg(t, 53, 55))), 6); });
      if (d >= 0) { const u = k.seg(d, 0, .35, 'out'); k.circle(x, y, R, k.a(pale, .16 * e)); k.circle(x, y, R, null, k.a('#FFFFFF', .4 * e), 3); const a0 = k.rand(c * 7 + r * 3) * 6; k.range(5, i => { const a = a0 + i * 1.26, l = R * (.45 + .4 * k.rand(i + c * 5 + r)); k.line([[x + k.cos(a) * R * .1, y + k.sin(a) * R * .1], [x + k.cos(a + .3) * l * .6 * u, y + k.sin(a + .3) * l * .6 * u], [x + k.cos(a) * l * u, y + k.sin(a) * l * u]], k.a(deep, .3 * e), 4); }); k.oval(x + 8, y + 6, R * .4, R * .2, a0, k.a('#FFFFFF', .25 * e)); if (d < .5 && tp > 0) { const v = d / .5; k.range(9, i => { const a = i / 9 * k.TAU; k.line([[x + k.cos(a) * (R + 40 * v), y + k.sin(a) * (R + 40 * v)], [x + k.cos(a) * (R + 40 * v + (26 + 20 * v) * k.min(1, v * 4)), y + k.sin(a) * (R + 40 * v + (26 + 20 * v) * k.min(1, v * 4))]], k.a(pop, 1 - v), 7 * k.min(1, v * 6)); }); } } }
    // the big thumbless finger: hover, press, hover
    const n = T.filter(q => t >= q - .01).length, p0 = n ? pos(...path[n - 1]) : [260, 420], t0 = n ? T[n - 1] + .16 : 0; let fx, fy, press = 0;
    if (n < path.length) { const p1 = pos(...path[n]), u = k.seg(t, t0, T[n] - .3); fx = k.lerp(p0[0], p1[0], u); fy = k.lerp(p0[1], p1[1], u) - 26 * k.sin(u * k.PI); press = 1 - k.sin(u * k.PI); }
    else { const S = pos(0, 0), u = k.seg(t, end + .3, end + 1.9), think = k.pulse(t, end + 1.9, end + 8, .4), off = k.seg(t, end + 8.4, end + 10.8, 'in2'); fx = k.lerp(p0[0], S[0], u) + 6 * think * k.sin(t * 6) * 2.4 + 900 * off; fy = k.lerp(p0[1], S[1], u) - 30 * k.sin(u * k.PI) - 34 * u + 700 * off; press = 0; }
    const sk = '#C98B6B', a = -2.35, Z = 360, tip = .9; const hand = (x, y, rot, s, skin, sl, lift) => { const cx = k.cos(rot), sn = k.sin(rot), lx = .9 * s, ly = -.07 * s, wx = x - (cx * lx - sn * ly), wy = y - (sn * lx + cx * ly); k.at(20 + lift * 26, 26 + lift * 34, 0, 1, () => k.line([[x, y], [wx, wy]], k.a(deep, .16), s * .16)); k.line([[wx, wy], [wx - cx * 1600, wy - sn * 1600]], k.mix(sl, k.P.ambC, k.P.amb * .8), s * .52); k.hand(wx, wy, s, { skin, sleeve: sl, rot, pose: 'point' }); };
    if (fy < k.B + 400) hand(fx + 6, fy + 4 - 12 * (1 - press), a, Z, sk, '#4A5E6E', 1 - press);
    // somebody smaller has been waiting under the table
    const q = k.keys(t, [[43.6, 0], [46.2, .5], [48.2, .12], [50.4, .62], [52, .5], [54.2, 1]]), z = k.seg(t, 54.7, kidT, 'in2'), aw = k.seg(t, 56, 58.4, 'in2'); if (q > 0) { const S = pos(0, 0); hand(k.lerp(-760, S[0] - 44 + 44 * z, q) - 900 * aw, k.lerp(560, S[1] + 30 - 26 * z, q) + 500 * aw, -.62, 215, '#F0C3A3', '#E3C15A', 1 - z); }
    k.vignette(mid, .4);
  },
};
