export default {
  uk: 'Пересадка з хвилинної на секундну',
  en: 'Changing from the minute hand to the second hand',
  draw(g, t, k) { // macro: a ladybird commutes on the station clock
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, C = k.tall ? [-14, -120] : [-150, 0], R = 408, s = k.floor(t) + k.E.elastic(k.clamp(k.frac(t) * 2.2)) - 1 + 1 * 0, mA = (k.mm + t / 60) / 60 * k.TAU, sA = s / 60 * k.TAU, red = '#D8434E';
    k.bg('#BFE3EA', k.mix(bg2, pale, .4), bg); k.cloud(560 + t * 4, 360, 380, pale); k.cloud(-900 + t * 3, 430, 300, pale); if (k.tall) { k.cloud(140 + t * 4, -880, 420, pale); k.cloud(-330 + t * 3, -740, 240, pale); };
    k.line([[-1300, -470], [0, -500 - (k.tall ? 240 : 0)], [1300, -470]], deep, 5); // tram wire above
    // roofs far below, the mast and the bracket that hold the clock
    k.range(14, i => { const w = 150 + 60 * k.rand(i), x = -1240 + i * 180, h = 90 + 130 * k.rand(i + 7), y = (k.tall ? 620 : 420) - h * .6, c = k.mix(k.mix(bg, mid, .3), [pop, '#E9B96A', '#8FB7CF', pale][i % 4], .22); k.box(x, y, w, k.B - y + 10, c); k.poly([[x - 12, y + 2], [x + w / 2, y - 50 - 20 * k.rand(i)], [x + w + 12, y + 2]], k.mix(c, pop, .28)); k.range(8, j => k.box(x + 24 + (j % 2) * (w - 74), y + 26 + k.floor(j / 2) * 70, 26, 36, j === 2 && i % 3 === 0 ? glow : k.mix(c, deep, .28), 3)); });
    const mx = k.tall ? 470 : 560; k.box(mx, k.T, 52, k.H, k.mix(mid, deep, .5)); k.box(mx, k.T, 52, k.H, k.grain(deep, mx + 10, 0, mx + 64, 0)); k.box(mx - 10, C[1] - 70, 72, 24, deep, 5); k.box(mx - 10, C[1] + 46, 72, 24, deep, 5); k.box(C[0], C[1] - 34, mx - C[0] + 20, 68, k.mix(mid, deep, .55)); k.box(C[0], C[1] - 34, mx - C[0] + 20, 68, k.grain(deep, 0, C[1] - 20, 0, C[1] + 50)); k.line([[mx + 10, C[1] - 200], [C[0] + 330, C[1] - 300]], deep, 12); 
    k.circle(C[0] + 20, C[1] + 30, R + 62, k.a(deep, .16)); k.circle(C[0], C[1], R + 62, k.mix(mid, deep, .45)); k.circle(C[0], C[1], R + 62, k.grain(deep, C[0] + 80, C[1] + 80, C[0] + 330, C[1] + 390)); k.circle(C[0], C[1], R + 32, k.mix(mid, deep, .15)); k.circle(C[0], C[1], R + 20, pale); k.circle(C[0], C[1], R + 20, k.grain(k.a(mid, .5), C[0] + 60, C[1] + 60, C[0] + 520, C[1] + 560));
    k.range(60, i => { const a = i / 60 * k.TAU, q = i % 5 ? .93 : .8; k.line([[C[0] + k.sin(a) * R * q, C[1] - k.cos(a) * R * q], [C[0] + k.sin(a) * R * .985, C[1] - k.cos(a) * R * .985]], deep, i % 5 ? 6 : 19, { cap: 'butt' }); });
    k.at(16, 24, 0, 1, () => k.alpha(.18, () => k.clock(C[0], C[1], R, { face: null, marks: 0, ink: deep, secC: deep }))); k.clock(C[0], C[1], R, { face: null, marks: 0, secC: red });
    const at = (a, r) => [C[0] + k.sin(a) * r, C[1] - k.cos(a) * r];
    // she walks out along the minute hand; the second hand comes exactly at 23
    const walk = k.spline(t, [[0, .1], [6, .26], [8, .27], [14, .52], [15.5, .53], [21, .69], [23.2, .7]]), hop = k.seg(t, 23.3, 24.1), fly = 0, r2 = k.spline(t, [[24, .7], [32, .7], [38, .4], [44, .4], [51, .62], [60, .64]]), dirIn = t > 32 && t < 40 ? -1 : 1;
    const A1 = at(mA, walk * R), A2 = at(sA, r2 * R), p = k.lerp(A1, A2, hop), a = k.lerp(mA, sA, hop), lag = (sA - (t / 60 * k.TAU)) * 2, moving = t < 23 ? k.abs(k.spline(t + .1, [[0, .1], [6, .26], [8, .27], [14, .52], [15.5, .53], [21, .69], [23.2, .7]]) - walk) * 60 : k.abs(k.spline(t + .1, [[24, .7], [32, .7], [38, .4], [44, .4], [51, .62], [60, .64]]) - r2) * 60;
    const z = 1.12, turn = t < 32 ? 0 : k.keys(t, [[32, 0], [33, k.PI], [43, k.PI], [44.5, k.TAU]]), up = 26 * k.sin(hop * k.PI), fx = p[0] + 380 * fly, fy = p[1] - 520 * fly - up, wing = k.max(k.sin(hop * k.PI), .5 * k.pulse(t, 56.4, 57.6, .4)), shy = k.pulse(t, 24, 27, .5) * .12 * k.sin(t * 24) ;
    k.at(p[0] + 14 + 60 * fly + up * .5, p[1] + 20 + 90 * fly + up, a + turn, z, () => k.oval(0, 0, 38, 48, 0, k.a(deep, .22 * (1 - fly))));
    k.at(fx, fy, a + turn + shy + .8 * fly, z * (1 + .25 * fly), () => {
      const st = t * 13 * (moving > .15 ? 1 : 0); for (const q of [-1, 1]) k.range(3, i => { const w = 7 * k.sin(st + i * 2.1 + (q > 0 ? k.PI : 0)); k.line([[q * 26, -18 + i * 20], [q * 44, -26 + i * 24 + w], [q * 54, -20 + i * 28 + w * 1.5]], deep, 5); });
      if (wing > .02) for (const q of [-1, 1]) k.at(q * 8, -20, q * (.9 * wing) + q * .3 * k.sin(t * 70) * wing, 1, () => k.oval(q * 14, 44, 20, 54, q * -.2, k.a(pale, .75)));
      k.oval(0, 6, 32, 40, 0, '#241a22'); k.circle(0, -40, 19, '#241a22'); for (const q of [-1, 1]) { k.oval(q * 11, -46, 6, 7, 0, pale); k.circle(q * 11, -48, 3, '#241a22'); k.line([[q * 6, -56], [q * 14, -70], [q * 22 + 2 * k.osc(t, .7), -74]], '#241a22', 3.5); }
      for (const q of [-1, 1]) k.at(0, -24, -q * .85 * wing, 1, () => { const e = [[0, 0, 1], [q * 26, 6], [q * 37, 34], [q * 22, 66], [0, 72, 1]]; k.blob(e, red); k.blob(e, k.grain('#7E1626', q > 0 ? 6 : -26, 10, q > 0 ? 38 : 4, 62)); k.circle(q * 17, 20, 7, '#241a22'); k.circle(q * 21, 42, 8, '#241a22'); k.circle(q * 8, 56, 6, '#241a22'); if (q < 0) k.oval(-14, 12, 4, 9, .4, k.a(pale, .6)); });
    });
    // glass glare, 
    k.poly([[C[0] - 330, C[1] - 210], [C[0] - 270, C[1] - 290], [C[0] + 190, C[1] + 360], [C[0] + 90, C[1] + 400]], k.a('#FFFFFF', .16));
    k.vignette(mid, .35);
  },
};
