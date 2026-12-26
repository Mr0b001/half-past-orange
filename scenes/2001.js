export default {
  uk: 'Другий квиток він узяв про всяк випадок',
  en: 'He bought the second ticket just in case',
  draw(g, t, k) { // close-up: his two tickets, an usher's glove, and at last somebody else's fingers
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, { sin, cos } = k, PX = .696, PY = .222;
    const wrist = (x, y, s, r, f) => [x - s * (PX * cos(r) - f * PY * sin(r)), y - s * (PX * sin(r) + f * PY * cos(r))]; // where the wrist goes when the pinch is at x,y
    const to = (o, r, x, y) => [o[0] + x * cos(r) - y * sin(r), o[1] + x * sin(r) + y * cos(r)];
    k.bg(k.dark(bg, .1), bg, k.mix(bg, mid, .5));
    k.range(12, i => { const a = -1100 + i * 200; for (let j = 0; j < 12; j++) k.at(a + (j % 2) * 100, -1000 + j * 180, k.PI / 4, 1, () => { k.box(-48, -48, 96, 96, k.a(j % 3 ? mid : bg2, .5), 14); k.box(-18, -18, 36, 36, k.a(soft, .25), 6); }); });
    k.glow(0, -420, 700, glow, .45); k.range(14, i => k.circle(k.lerp(-900, 900, k.rand(i)) + 6 * k.wob(t, i, .3), -330 - 420 * k.rand(i + 20), 24 + 50 * k.rand(i + 40), k.a(glow, .1 + .06 * k.osc(t, 4 + i % 3, i * .2))));
    const zig = Array.from({ length: 20 }, (_, i) => [330 + (i % 2 ? 5 : -5), -115 + i * 230 / 19]);
    const body = c => { const b = [[0, -115], ...zig, [0, 115]]; k.poly(b, c); k.poly(b, k.grain(k.a(soft, .8), 120, -60, 380, 200)); k.box(14, -101, 298, 202, null, 10, pop, 6); k.digits(166, -32, 72, deep, { blink: false }); k.text('7', 105, 58, 70, pop, { weight: 800 }); k.text('12', 230, 58, 70, pop, { weight: 800 }); k.circle(165, 60, 7, deep); k.line([[1, -114], [324, -114]], k.a('#FFFFFF', .8), 3); };
    const stub = c => { const b = [...zig, [460, 115], [460, -115]]; k.poly(b, c); k.poly(b, k.grain(k.a(soft, .8), 380, -80, 520, 220)); k.box(348, -101, 98, 202, null, 10, pop, 6); k.at(397, 0, -k.PI / 2, 1, () => k.text('2001', 0, 0, 60, deep, { weight: 700 })); };
    k.at(k.tall ? 0 : -30, k.tall ? -20 : -20, 0, k.tall ? .8 : 1.22, () => {
      const breath = 3 * k.osc(t, 4.6), sad = k.keys(t, [[29, 0], [33, 1], [40, 1], [42.5, 0]]), tug = k.pulse(t, 14.2, 18.6, .5) * (3 + 3 * sin(t * 13)), O = [-290 + tug, 20 + breath + 26 * sad], R = .03 + .03 * sad;
      const fan = k.anti(t, 4, 6.2) * (1 - .75 * sad), hp = to(O, R, 34, 60); // both tickets turn around his fingertips
      // the second ticket: fanned, taken, brought back to touch the first
      const R2a = R - .4 * fan, pull = k.anti(t, 48.4, 51, .05, .03), back = k.anti(t, 52.4, 54.6, .06, .02), a0 = to(hp, R2a, -34, -60);
      const clink = k.settle(t, 54.4, 9, 2.6, 3), mv = k.arc(a0, [215, -130], pull, -40), en = [62 + clink, 6 + breath * .6], O2 = [k.lerp(mv[0], en[0], back), k.lerp(mv[1], en[1], back) + 40 * sin(back * k.PI)], R2 = k.lerp(k.lerp(R2a, -.24, pull), -.05, back) + .003 * clink;
      const c2 = k.mix(pale, soft, .35), her = k.seg(t, 41.5, 46.6, 'io'), hold2 = k.seg(t, 46.6, 47);
      k.at(24, 36, 0, 1, () => k.alpha(.3, () => k.at(O[0], O[1], R, 1, () => k.box(0, -115, t < 19 ? 460 : 330, 230, deep, 6))));
      k.at(O2[0], O2[1], R2, 1, () => { body(c2); stub(c2); k.range(19, i => k.circle(330, -108 + i * 12, 2.6, k.a(mid, .7))); });
      if (t > 41) { const T = to(O2, R2, 432, 40), q = k.arc([T[0] + 700, T[1] - 380], T, her, -50), r = k.PI - .42 + .2 * (1 - her) + .25 * back; k.hand(...wrist(q[0], q[1], 235, r, -1), 235, { skin: '#8A5A3E', sleeve: pop, rot: r, flip: true, pose: ['open', 'pinch', .35 + .65 * hold2] }); }
      // the first ticket and its stub
      const tear = k.seg(t, 14.4, 18.8, 'io'), go = k.seg(t, 20, 23.6, 'in2'), hinge = to(O, R, 330, 115), rs = R + .52 * tear + .5 * go, sO = to(hinge, rs, -330, -115), mvS = [820 * go, 260 * go - 120 * sin(go * k.PI)];
      if (t < 24) k.at(sO[0] + mvS[0], sO[1] + mvS[1], rs, 1, () => { stub(pale); });
      k.at(O[0], O[1], R, 1, () => { body(pale); if (tear < 1) for (let i = k.floor(tear * 18); i < 19; i++) k.circle(330, -108 + i * 12, 2.6, k.a(mid, .7)); });
      k.range(12, i => { const u = (t - 14.7 - i * .33) / 1.1; if (u > 0 && u < 1) { const p = to(O, R, 330, -105 + i * 18); k.oval(p[0] + 46 * u * (i % 2 ? 1 : -1), p[1] - 40 * u + 260 * u * u, 6 * (1 - u * .5), 4, u * 7 + i, pale); } });
      // white glove: pinches the stub, tears, carries it away
      if (t > 3 && t < 24) { const T = to([sO[0] + mvS[0], sO[1] + mvS[1]], rs, 430, 30), ap = k.seg(t, 6, 11.5, 'io'), cl = k.seg(t, 11.8, 12.2), q = k.arc([T[0] + 780, T[1] + 300], T, ap, 70), r = k.PI + .2 + .5 * (rs - R) * .6; k.hand(...wrist(q[0], q[1], 250, r, -1), 250, { skin: '#F6EEF2', nails: false, sleeve: deep, rot: r, flip: true, pose: ['open', 'pinch', .35 + .65 * cl] }); }
      // it comes back, empty, and asks about the second one
      const ask = k.anti(t, 27, 29.6, .02, .05) * (1 - k.anti(t, 36.6, 39, .06, 0)); if (t > 26.8 && t < 39.2) { const b = k.pulse(t, 30.6, 35, .5) * k.max(0, k.osc(t, 1.15)); k.hand(980 - 500 * ask, 330 - 90 * ask, 235, { skin: '#F6EEF2', nails: false, sleeve: deep, rot: k.PI + .42, flip: true, curl: [.12, .12 + .5 * b, .1 + .56 * b, .14 + .55 * b, .2 + .5 * b], side: 0, spread: .7 }); }
      k.hand(...wrist(hp[0], hp[1], 270, -.12 + .05 * sad, 1), 270, { skin: '#E0A57F', sleeve: '#3D4A6B', rot: -.12 + .05 * sad, pose: 'pinch' });
    });
    k.vignette(deep, .6);
  },
};
