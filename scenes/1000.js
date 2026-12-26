export default {
  uk: 'Третій урок, другий сон',
  en: 'Third lesson, second dream',
  draw(g, t, k) { // Marko, cheek down on the desk
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, gust = k.seg(t, 13.5, 15) * (1 - k.seg(t, 27, 33)), br = k.osc(t, 4.6), W = '#8C6BD1', Wd = k.dark(W, .22);
    k.bg(k.mix(bg, soft, .5), bg2); k.box(k.L, 40, k.W, 260, k.mix(bg, mid, .3)); k.box(k.L, 34, k.W, 10, k.mix(bg, mid, .5));
    // window: the right wing gives way to the first gust
    k.box(-440, -520, 560, 480, k.mix(mid, deep, .25), 8); k.box(-420, -500, 520, 440, k.lin(0, -500, 0, -60, bg, pale));
    k.clip([[-420, -500], [100, -500], [100, -60], [-420, -60]], () => {
      k.cloud(-260 + t * 7, -390, 260, pale, soft); const s = .16 * k.wob(t, 1, .9) + .34 * gust;
      k.tube([[-190, -40], [-190 + 40 * s, -200], [-190 + 150 * s, -330]], [40, 26, 14], k.mix(deep, '#7A5538', .5)); k.range(16, i => { const a = i * 2.4, r = 40 + 105 * k.rand(i); k.oval(-190 + 190 * s + k.cos(a) * r * 1.25 + 14 * k.osc(t, 1.1, i * .13), -330 + k.sin(a) * r, 44, 30, a, k.mix(mid, i % 3 ? '#7FA94E' : '#D9B23A', .6)); });
    });
    k.box(-170, -505, 12, 450, k.mix(mid, deep, .25)); const op = k.spring(t, 13.4, .5, 1.2) * .75; k.poly([[100, -500], [100 - 262 * k.cos(op * 1.6), -500 - 60 * op], [100 - 262 * k.cos(op * 1.6), -60 + 60 * op], [100, -60]], k.a(pale, .35), k.mix(mid, deep, .25), 14);
    k.clock(330, -330, 92, { rim: deep });
    // two rows of classmates; they duck, he does not
    k.range(4, i => { const x = [-560, -310, 330, 580][i], d = k.pulse(t, 14.4 + i * .3, 24 + i, .6); k.face(x + 8 * k.wob(t, i, .5), 60 + 60 * d, 66, { view: 'back', look: { style: ['long', 'afro', 'pony', 'short'][i], hair: ['#5A3320', '#1E1A26', '#B5482A', '#2A2320'][i], topC: [mid, pop, '#D98AA0', deep][i] }, tilt: .1 * k.wob(t, i + 9, .4) }); });
    const fly = (i, s0) => { const u = t - s0; if (u < 0 || u > 5) return; k.at(560 - u * 330 - 30 * i, -40 - 250 * u * .7 + 60 * u * u + 40 * k.sin(u * 3 + i) - 26 * i, u * 1.6 + i, [1, k.cos(u * 3.4 + i)], () => { k.box(-44, -58, 88, 116, pale, 3); for (const y of [-34, -14, 6, 26]) k.line([[-28, y], [28, y]], k.a(mid, .5), 4); }); }; k.range(9, i => fly(i, 14.2 + i * .75));
    // body, desk, head, arms
    const bh = -14 * br; k.blob([[-520, 420, 1], [-470, 190], [-300, 40 + bh], [-60, 0 + bh], [130, 80 + bh], [230, 420, 1]], W); k.blob([[-520, 420, 1], [-470, 190], [-300, 40 + bh], [-60, 0 + bh], [130, 80 + bh], [230, 420, 1]], k.grain(k.a(Wd, .9), -60, 40, -400, 330));
    k.box(k.L, 330, k.W, k.B, k.mix('#D9B78A', soft, .35)); k.box(k.L, 330, k.W, k.B, k.grain(k.a('#A97F52', .6), 0, 380, 0, 620)); k.box(k.L, 322, k.W, 14, k.mix('#B98F62', deep, .1));
    k.tube([[-430, 330], [-330, 372], [60, 352], [330, 372]], [150, 130, 112, 96], Wd); k.oval(352, 372, 56, 36, .1, '#D9A27C');
    k.at(60, 190 + bh * .5, 1.28, 1, () => k.face(0, 0, 168, { look: { ...k.cast.marko, phones: 0 }, view: 'front', bust: false, eyes: 0, turn: .25, mouth: k.keys(t, [[0, .05], [34, .05], [54, .8]]), brow: .25 * k.pulse(t, 14, 19, 1), wind: .4 + gust }));
    k.tube([[-330, 440], [-120, 412], [150, 420], [270, 408]], [150, 128, 104, 84], W); k.tube([[-330, 440], [-120, 412], [150, 420], [270, 408]], [150, 128, 104, 84], k.grain(k.a(Wd, .8), 0, 390, 0, 490)); k.oval(300, 408, 50, 32, .05, '#D9A27C'); k.range(3, i => k.line([[318, 392 + i * 13], [346, 392 + i * 13]], k.dark('#D9A27C', .2), 3));
    // the blanket sheet: floats down, settles, breathes with him, gets tucked in
    const dn = k.seg(t, 20, 26, 'lin'), sw = (1 - dn) * k.sin(dn * 13), X = 40 + 210 * sw, Y = k.lerp(-640, 34, k.E.soft(dn)) + bh * .8, tuck = k.keys(t, [[40, 0], [42, 1], [44.5, 1], [47, 0]]);
    if (dn > 0) k.at(X, Y, -.1 + .5 * sw + .06 * tuck, 1, () => { const c = 46 * dn, q = 8 * br, r = 60 * tuck; const S = [[-210, 40 + c, 1], [-90, -36 - q], [60, -46 - q], [214 - r * .2, 30 + c - r, 1], [240 - r * .2, 128 + c - r, 1], [70, 60 - q], [-90, 70 - q], [-196, 140 + c, 1]]; k.blob(S, pale); k.blob(S, k.grain(k.a(mid, .5), 0, -20, 0, 190)); for (const y of [-8, 16, 40]) k.line([[-120, y + 18], [0, y], [130, y + 16]], k.a(mid, .45), 5); });
    // the teacher's fingers take the corner, pull it up like a blanket, let go
    const hu = k.keys(t, [[37, 0], [39.6, 1]]) - k.keys(t, [[44.9, 0], [49, 1]]); if (hu > .001) { const ro = -.1 + .06 * tuck, cxx = 212 - 12 * tuck, cyy = 78 - 60 * tuck, tx = 40 + cxx * k.cos(ro) - cyy * k.sin(ro), ty = Y + cxx * k.sin(ro) + cyy * k.cos(ro), s = 215, r = 3.0 - .1 * tuck + .3 * (1 - hu), ax = .7 * k.cos(r) + .22 * k.sin(r), ay = .7 * k.sin(r) - .22 * k.cos(r), [qx, qy] = k.arc([1250, -130], [tx, ty], hu, 70), wx = qx - s * ax, wy = qy - s * ay, cl = k.seg(t, 39.6, 39.95) - k.seg(t, 44.6, 44.9); k.tube([400, 1100].map(d => [wx - k.cos(r) * d, wy - k.sin(r) * d]), 114, '#2E6F6A', true); k.hand(wx, wy, s, { rot: r, flip: true, ...(cl > .5 ? { pose: 'pinch' } : { curl: [.42, .5, .46, .38, .28] }), skin: '#8A5A3E', sleeve: '#2E6F6A' }); }
    // open textbook, the wind is reading ahead
    k.at(k.tall ? 150 : 640, k.tall ? 590 : 425, k.tall ? -.05 : .04, k.tall ? 1.15 : .95, () => {
      k.shadow(0, 52, 250, 22, deep, .4); k.blob([[-236, -40, 1], [0, -26, 1], [236, -40, 1], [262, 58, 1], [0, 68, 1], [-262, 58, 1]], '#B5483F');
      for (const s of [-1, 1]) { const Q = [[0, -34, 1], [s * 60, -54], [s * 220, -44, 1], [s * 244, 44, 1], [s * 70, 32], [0, 54, 1]]; k.blob(Q, s > 0 ? pale : k.mix(pale, soft, .45)); k.blob(Q, k.grain(k.a(mid, .6), s * 90, 0, 0, 10)); k.range(4, i => k.line([[s * 50, -28 + i * 17], [s * 120, -32 + i * 17], [s * 200, -26 + i * 17]], k.a(mid, .4), 4)); }
      k.range(4, i => { const per = 2.6 - 1.3 * k.min(1, gust * 1.5), on = i < 1 ? 1 : k.clamp(gust * 3 - i * .4); if (on < .05) return; const u = k.E.soft(k.clamp(k.loop(t, per, i / 4) * 1.25)), a = u * k.PI, m = a - .5 * k.sin(a) , p = (r, q) => [r * k.cos(q), -r * .8 * k.sin(q)], M = p(110, m + .35 * (1 - u)), E = p(222, a); k.blob([[0, -34, 1], [M[0], -44 + M[1]], [E[0], -40 + E[1], 1], [E[0] * 1.09, 44 + E[1] * 1.04, 1], [M[0] * 1.05, 36 + M[1]], [0, 54, 1]], k.mix(pale, soft, .15 + .35 * u), k.a(mid, .35), 2); });
    });
    k.vignette(mid, .3);
  },
};
