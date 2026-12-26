export default {
  uk: 'Вона здає зміну, а він робить вигляд, що спить',
  en: 'Her shift is over and he pretends to be asleep',
  draw(g, t, k) { // Ida and the 14 at the terminus, wet square under them
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 215, red = '#D8433F';
    k.bg(k.mix(bg2, pale, .3), bg2, bg); k.cloud(-560 + t * 3, -300, 420, pale, soft); k.cloud(430 + t * 4, -370, 300, pale, soft); k.line([[k.L, -120], [-300, -330], [300, -345], [k.R, -160]], k.a(pale, .0), 1);
    const on = i => t < 24 + i * .8 ? 1 : k.keys(t, [[39, 0], [39.3, 1], [40, 1], [40.3, 0], [41 + i * .1, 0], [41.3 + i * .1, 1], [44, 1], [51, 0], [55.6, 0], [55.9, i ? .5 : 0], [57.6, i ? .5 : 0], [57.9, 0]]);
    const wipe = k.keys(t, [[44.6, 0], [45.4, 1], [46.2, 0], [47, 1], [47.8, 0], [48.6, 1], [49.6, 0]]);
    const world = () => {
      k.range(9, i => { const x = -900 + i * 215, h = 170 + 150 * k.rand(i); k.box(x, Y - 60 - h, 205, h + 70, k.mix(bg, mid, .22 + .16 * (i % 2))); k.range(6, j => k.box(x + 26 + (j % 3) * 56, Y - 30 - h + k.floor(j / 3) * 80, 32, 46, k.mix(bg2, pale, k.rand(i * 9 + j)), 3)); });
      k.box(k.L, Y - 22, k.W, 24, k.mix(mid, soft, .3)); for (const s of [-1, 1]) k.line([[s * 420, Y], [s * 420, -520]], deep, 9);
      k.line([[-420, -440], [420, -440]], deep, 4, { smooth: false }); k.line([[-60, -398], [-95, -440], [95, -440], [60, -398]], deep, 7, { smooth: false });
      k.at(-90, 0, .003 * k.osc(t, .5) * (t < 24 ? 1 : 0), 1, () => { // tram face
        const b = [260, 260, 60, 60]; k.box(-215, -400, 430, 590, red, [70, 70, 26, 26]); k.box(-215, -400, 430, 590, k.grain('#7E1E33', 20, -100, -230, 200), [70, 70, 26, 26]); k.box(-180, 178, 360, 30, deep, 6); for (const s of [-1, 1]) k.box(s * 130 - 30, 190, 60, 26, deep, 8);
        k.box(-105, -388, 210, 62, deep, 12); k.text('14', -66, -354, 48, glow, { weight: 800 }); k.digits(35, -357, 30, glow, { style: 'dot' });
        k.box(-188, -310, 376, 262, deep, 34); const W = [[-174, -296], [174, -296], [174, -62], [-174, -62]]; k.poly(W, k.lin(-170, -296, 170, -62, k.mix(bg2, mid, .5), k.mix(deep, mid, .5)));
        k.clip(W, () => { k.cloud(-60 + t * 2.4, -210, 240, k.a(pale, .55)); k.poly([[60, -296], [120, -296], [20, -62], [-40, -62]], k.a(pale, .16)); k.box(-60, -110, 120, 60, deep, 10); k.range(8, i => k.circle(-150 + k.rand(i) * 300, -280 + k.rand(i + 20) * 200, 3 + 3 * k.rand(i + 5), k.a(pale, .5))); });
        k.range(2, i => k.at(-22 + i * 172, -56, -1.36 + 1.42 * wipe - .07 * i * wipe, 1, () => { k.tube([[0, 0], [3, -60], [0, -112]], [10, 7, 6], deep, true); k.line([[0, -46], [0, -146]], '#0E1B20', 9, { smooth: false }); k.circle(0, 0, 9, deep); }));
        k.box(-215, -24, 430, 22, pale); [-140, 140].forEach((x, i) => { const q = on(i); k.circle(x, 78, 50, deep); k.circle(x, 78, 39, k.mix(k.mix(mid, deep, .4), glow, q)); k.clip(c => c.arc(x, 78, 40, 0, k.TAU), () => { const l = 78 * (1 - k.clamp(q)), L = [[x - 46, 28, 1], [x + 46, 28, 1], [x + 46, 34 + l * .78, 1], [x, 34 + l * 1.06], [x - 46, 34 + l * .78, 1]]; if (l > 2) { k.blob(L, k.dark(red, .16)); k.blob(L, k.grain(k.dark(red, .5), x, 60, x - 20, 20)); k.line([[x - 46, 34 + l * .78], [x, 34 + l * 1.06], [x + 46, 34 + l * .78]], deep, 7); } }); k.circle(x, 78, 41, null, k.mix(pale, deep, .55), 6); k.line([[x - 30, 50], [x, 37], [x + 30, 50]], k.a(pale, .5), 4); if (q > .05) k.glow(x, 78, 210, glow, .75 * q); });
        k.line([[-60, 128], [0, 142], [60, 128]], k.dark(red, .4), 8);
      });
      const inn = k.seg(t, 2, 9, 'soft'), out = k.seg(t, 28, 37, 'soft'), bye = k.seg(t, 52.6, 61, 'in'), X = 500 - 300 * inn + 215 * out + 330 * bye, dist = 300 * inn + 215 * out + 330 * bye, face = k.turn(t, [[27.3, 1], [39.3, -1], [52.3, 1]], -1), w = k.seg(t, 2, 2.4) * (1 - k.seg(t, 8.6, 9)) + k.seg(t, 28.1, 28.5) * (1 - k.seg(t, 36.6, 37)) + k.seg(t, 52.7, 53.1), sw = (S, P, tx, ty) => { const dx = P[0] - S[0], dy = P[1] - S[1], r = k.hypot(dx, dy) || 1e-6, c = k.E.soft(k.clamp((k.abs(dx * tx + dy * ty) / r - .93) / .055)), R = k.lerp(r, k.max(r, .34), c); return [S[0] + dx / r * R, S[1] + dy / r * R]; }, pat = k.anti(t, 9.5, 11) * (1 - k.seg(t, 25.5, 27.2)), wave = k.anti(t, 41, 42) * (1 - k.seg(t, 50.4, 52)), hx = (X - 62) / 400;
      const p = k.person(X, Y, 400, { look: k.cast.ida, face, open: [k.max(pat, wave), 0], pose: 'stand', to: 'walk', u: w, reach: [t < 34 ? k.clamp(pat * 4) : k.clamp(wave * 4), 1], dist, tilt: pat * .1 - wave * .12, mouth: .3 + .6 * k.max(pat, wave), wind: .2 + .1 * k.osc(t, 3), hands: [t < 34 ? [k.lerp(.06, hx, pat), k.lerp(-.42, -.4 + .035 * k.sin(t * 2.6), pat)] : sw([0, -.743], [k.lerp(.03, .17 + .05 * k.sin(t * 7), wave) + .2 * k.sin(k.clamp(wave) * k.PI), k.lerp(-.41, -1, wave)], .669, -.743), [-.08, -.4]] });
      const [bx, by] = p.palms[1]; k.at(bx, by, w * .1 * k.sin(dist / 30) + k.settle(t, 9, .16, 1.1, 1.6) + k.settle(t, 37, -.16, 1.1, 1.6), 1, () => { const B = [[-34, 12, 1], [34, 12, 1], [39, 62], [30, 68], [-30, 68], [-39, 62]]; k.line([[-13, 14], [-9, 0], [9, 0], [13, 14]], '#5E3826', 5); k.blob(B, '#8A5638'); k.blob(B, k.grain('#4E2C20', 6, 20, -34, 72)); k.line([[-37, 34], [0, 40], [37, 34]], '#5E3826', 3); k.box(-6, 33, 12, 13, glow, 3); });
    };
    k.box(k.L, Y, k.W, k.B - Y, k.mix(mid, bg, .3)); world(); k.box(k.L, Y, k.W, k.B - Y, k.lin(0, Y, 0, Y + 300, k.mix(bg, mid, .45), k.mix(mid, deep, .2))); k.reflect(Y, world, { alpha: .62, amp: 9, len: 74 }); for (const s of [-1, 1]) k.line([[-90 + s * 120, Y], [-90 + s * 260, k.B]], k.a(pale, .5), 6);
    k.range(3, i => { const u = k.loop(t, 6, i / 3); k.oval(-300 + i * 320, Y + 110 + 50 * i, 130 * u, 26 * u, 0, null, k.a(pale, .5 * (1 - u)), 3); });
  },
};
