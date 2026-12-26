export default {
  uk: 'Стіл переживе і цей ранок',
  en: 'The table will survive this morning too',
  draw(g, t, k) { // straight down: five people, one round table, no words
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(pop, bg2, .55)); for (let i = -9; i < 9; i++) for (let j = -9; j < 9; j++) if ((i + j) % 2) k.box(i * 140 - 70, j * 140 - 70, 140, 140, k.a(pale, .35)); const S = k.tall ? .9 : .93;
    k.at(0, 0, 0, S, () => {
    k.at(34, 40, 0, 1, () => k.circle(0, 0, 330, k.a(deep, .28))); // chairs under people
    const ang = [-1.571, -.314, .942, 2.199, 3.456], who = [['#5C7F5A', '#2B2028', 1.12, '#C98B6B'], ['#B23A5B', '#7A3E22', 1.02, '#E8B48E'], ['#8C6BD1', '#3A2A22', .98, '#D9A27C'], ['#E9A92B', '#4B2A1E', .76, '#E8B48E'], ['#F3EFE4', '#E3DDD2', 1, '#EFC7AD']];
    const leave = [45, 40, 36, 42, 51], arrive = [2, 0, 7, 4, -2];
    const T = i => { const a = ang[i], inn = k.seg(t, arrive[i], arrive[i] + 2.5), out = k.seg(t, leave[i], leave[i] + 3, 'in2'); return [a, 440 + 840 * (1 - inn) + 860 * out, inn * (1 - out)]; };
    who.forEach((w, i) => { const a = ang[i], [, r, u] = T(i), pr = 430 + 70 * k.seg(t, leave[i], leave[i] + .8); k.at(k.cos(a) * pr, k.sin(a) * pr, a + k.PI / 2, 1, () => { k.box(-70, -56, 140, 116, k.mix(mid, deep, .25), 22); k.box(-60, -46, 120, 96, k.mix(pop, pale, .3), 18); k.box(-60, -46, 120, 96, k.grain(k.a(deep, .4), 0, 0, 60, 60), 18); k.box(-78, -84, 156, 28, k.mix(mid, deep, .5), 13); k.line([[-60, -76], [60, -76]], k.a(pale, .35), 4); }); });
    // table with cloth
    k.circle(0, 0, 336, k.mix(mid, deep, .1)); k.circle(0, 0, 326, soft); k.circle(0, 0, 326, k.grain(k.a(mid, .6), 20, 20, 330, 360)); k.circle(0, 0, 290, null, k.a('#D8456A', .5), 5); k.circle(0, 0, 278, null, k.a('#D8456A', .35), 3);
    // the lazy susan turns whenever somebody wants jam
    const rot = k.keys(t, [[9, 0], [10.5, 1.257, 'back'], [16, 1.257], [17.4, -.6, 'back'], [22, -.6], [23.6, 2.2, 'back'], [30, 2.2], [31.2, 3.45, 'back']]);
    k.at(6, 8, 0, 1, () => k.circle(0, 0, 142, k.a(deep, .2))); k.circle(0, 0, 140, k.mix(mid, glow, .35)); k.circle(0, 0, 140, k.grain(k.a(deep, .45), 0, 0, 120, 140)); k.at(0, 0, rot, 1, () => { k.circle(0, -84, 34, '#B23A5B'); k.circle(0, -84, 24, '#7A1F3B'); k.oval(-6, -92, 8, 4, -.6, k.a(pale, .7)); k.circle(80, -26, 34, pale); k.circle(80, -26, 27, '#E9A92B'); k.box(24, 50, 68, 46, '#F6DF86', 5); k.box(24, 50, 68, 12, pale, 4); k.circle(-50, 68, 30, pale); k.circle(-50, 68, 22, '#5B3A2C'); k.circle(-80, -26, 32, pop); k.range(5, i => k.circle(-80 + 14 * k.cos(i * 1.257), -26 + 14 * k.sin(i * 1.257), 9, ['#D8456A', '#8C6BD1'][i % 2])); k.circle(0, 0, 14, deep); });
    // places: each plate empties in its own way
    who.forEach((w, i) => { const a = ang[i], eat = k.seg(t, 9 + i, leave[i] - 3, 'lin'), up = k.seg(t, leave[i] + 1.2, leave[i] + 2.6, 'in2'); k.at(k.cos(a) * 232, k.sin(a) * 232, a + k.PI / 2, 1, () => {
      if (i !== 3) { k.circle(4, 5, 66, k.a(deep, .2)); k.circle(0, 0, 64, pale); k.circle(0, 0, 47, null, k.a(pop, .5), 4); }
      if (i === 0) { if (eat < .9) { k.blob([[-34, -8], [-10, -30], [24, -22], [34, 10], [6, 28], [-28, 22]].map(([x, y]) => [x * (1 - eat * .7), y * (1 - eat * .7)]), '#FFFFFF'); k.circle(2, 0, 15 * (1 - eat), '#F2B21F'); } else k.line([[-20, 6], [0, 12], [22, 2]], '#F2B21F', 7); }
      if (i === 1) k.range(6, j => { if (eat < j / 6 + .1) k.blob([[0, 0, 1], [38 * k.cos(j * 1.05), 38 * k.sin(j * 1.05), 1], [38 * k.cos(j * 1.05 + 1), 38 * k.sin(j * 1.05 + 1), 1]], k.mix('#C97E3A', glow, .3)); });
      if (i === 2) { k.range(3, j => { if (eat < (j + 1) / 3) { k.box(-32 + j * 5, -26 + j * 3, 56, 50, '#C98A4E', 8); k.box(-27 + j * 5, -21 + j * 3, 46, 40, '#F1CF97', 6); } }); }
      if (i === 3) { k.circle(4, 5, 54, k.a(deep, .2)); k.circle(0, 0, 52, '#E8637C'); k.circle(0, 0, 42, pale); k.range(16, j => { if (k.rand(j) > eat) k.circle(28 * k.cos(j * 2.4 + t * .1) * k.rand(j + 9), 28 * k.sin(j * 2.4 + t * .1), 7, ['#E9A92B', '#C97E3A'][j % 2]); }); k.range(8, j => k.circle(-60 + j * 21, -50 - 22 * k.rand(j + 20), 5 * k.seg(t, 12 + j * 2, 12.5 + j * 2), '#C97E3A')); }
      if (i === 4) { k.circle(0, 0, 30, '#F6E3C2'); k.circle(0, 0, 21, '#F2B21F'); k.line([[-40, 0], [-56, 16]], mid, 5); }
      if (i !== 3) { k.circle(-86, 20, 25, k.a(deep, .18)); k.circle(-90, 16, 25, [pop, '#D8456A', '#E9A92B', 0, pale][i]); k.circle(-90, 16, 18, k.mix('#5B3A2C', soft, i === 2 ? .8 : i === 4 ? .5 : 0)); } }); });
    // people: shoulders, arms, heads
    who.forEach((w, i) => { const [a, r, u] = T(i); if (r > 1275) return; const s = w[2]; k.at(k.cos(a) * r, k.sin(a) * r, a + k.PI / 2, s, () => { const b = 4 * k.osc(t, 3.4, i * .2), m = k.max(0, k.sin(t * (1.1 + i * .17) + i * 2)) * u, jam = [9.6, 17, 23, 30.6, 99][i], rch = k.pulse(t, jam - 1, jam + 1.4, .7), skin = w[3];
        const near = (sg, bx, by) => { k.tube([[sg * 74, 0], [sg * 98, 70], [bx, by]], [46, 40, 28], k.dark(w[0], .1)); k.at(bx, by, k.atan2(by - 70, bx - sg * 98), 1, () => { k.oval(6, 0, 20, 17, 0, skin); k.range(4, q => k.tube([[14, -12 + q * 8], [32, -12 + q * 8.4], [42 - 3 * k.abs(q - 1.3), -10 + q * 8.2]], [9.5, 9, 7], skin)); k.range(3, q => k.line([[20, -8 + q * 8], [32, -8 + q * 8.3]], k.a(k.dark(skin, .3), .6), 2)); k.tube([[0, sg * 12], [14, sg * 24], [25, sg * 25]], [13, 10, 8], skin); }); };
        near(-1, k.lerp(-52 + 34 * m, -40, 0), k.lerp(148 - 96 * m, 120, 1 - u)); near(1, k.lerp(64, 20 / s, rch), k.lerp(k.lerp(150, 60, 1 - u), 330 / s, rch)); if (u > .5) k.line([[-52 + 34 * m, 150 - 96 * m], [-40 + 26 * m, 198 - 100 * m]], k.mix(mid, pale, .4), 7);
        k.oval(0, 0, 100, 50, 0, w[0]); k.oval(0, 0, 100, 50, 0, k.grain(k.dark(w[0], .4), 0, -10, -60, -60)); k.oval(0, 40 + 8 * m, 15, 14, 0, skin); k.circle(0, 10 + 10 * m, 46, w[1]); if (i === 0) k.circle(0, 0 + 10 * m, 20, k.mix(skin, w[1], .2)); if (i === 1) { k.tube([[0, -24], [30 + b, -60], [20 + b * 2, -100]], [36, 32, 10], k.dark(w[1], .15)); } if (i === 2) { k.line([[-50, 14 + 10 * m], [0, -2 + 10 * m], [50, 14 + 10 * m]], pop, 13); for (const q of [-1, 1]) k.oval(q * 50, 18 + 10 * m, 12, 20, 0, pop); } if (i === 3) for (const q of [-1, 1]) { k.tube([[q * 34, 0], [q * 62, -20 + b], [q * 76, -56 + b * 2]], [22, 20, 8], w[1]); k.circle(q * 66, -30 + b, 9, '#D8456A'); } if (i === 4) k.circle(0, -20 + 10 * m, 26, k.dark(w[1], .1)); }); });
    // the phone that was left behind lights up, a fly inspects
    const ph = k.seg(t, 36.5, 37); k.at(150 + (t > 50 ? 5 * k.sin(t * 50) * k.max(0, k.sin(t * 3)) : 0), 250, .5 + (t > 50 ? k.seg(t, 50, 60, 'lin') * .5 : 0), 1, () => { k.box(-26, -48, 52, 96, deep, 8); const ringing = k.pulse(t, 50, 60, .3); k.box(-22, -42, 44, 84, k.mix(k.mix(deep, pop, .3), pale, .8 * ringing), 5); if (ringing > .3) { k.digits(0, 0, 14, deep, { style: 'dot' }); k.circle(0, 0, 40 + 60 * k.loop(t, 1.1), null, k.a(pale, .8 * (1 - k.loop(t, 1.1))), 5); } });
    if (t > 44) { const p = s => [130 * k.sin(s * .9) - 40, 120 * k.cos(s * 1.3)], [x, y] = p(t); k.oval(x + 14, y + 18, 10, 6, t, k.a(deep, .25)); k.oval(x, y, 12, 8, t, deep); k.oval(x - 5, y - 8, 12, 6, t * 30, k.a('#FFFFFF', .7)); }
    }); k.blend('soft-light', () => k.poly([[k.L, k.T], [200, k.T], [k.R, k.B], [k.L + 500, k.B]], k.a(glow, .55 + .12 * k.osc(t, 9)))); k.vignette(mid, .3);
  },
};
