export default {
  uk: 'Вона перевірить ще раз. І ще раз',
  en: 'She will check again. And then again',
  draw(g, t, k) { // macro section of a door: pins, plug, bolt and a doubtful key
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, S = '#E5B79A', SL = '#E9A92B', br = '#D9A84A', brD = '#8A5A1E', st = '#C9C3C6';
    const pull = k.pulse(t, 19, 23.5, .3) + k.pulse(t, 45, 48.5, .3), rat = pull * (4 + 7 * k.sin(t * 15)), X = rat * .7;
    k.bg(k.mix(bg, soft, .3), bg2); k.beam([[1100, -900], [1300, -500], [300, 760], [-100, 760]], glow, .6); k.range(8, i => k.box(200 + i * 130, k.T, 4, k.H, k.a(mid, .16))); k.box(k.L, 400, k.W, k.B, k.mix(mid, bg, .3)); // hall
    // coat hook of a neighbour door far behind, slow leaf shadows
    k.range(12, i => k.oval(420 + (i % 4) * 150 + 16 * k.sin(t * .8 + i), -330 + k.floor(i / 4) * 130 + 10 * k.cos(t * .7 + i), 58, 22, i + .1 * k.sin(t + i), k.a(mid, .16)));
    k.box(k.L, k.T, -430 - k.L, k.H, k.mix(deep, mid, .22)); k.glow(-760, -120, 420, glow, .35); k.box(-880, -260, 200, 270, k.mix(glow, mid, .3), 6); k.line([[-780, -260], [-780, 10]], k.mix(deep, mid, .3), 9); // her flat, left alone
    k.at(X - (k.tall ? 130 : 0), 0, 0, 1, () => {
      const w = '#B9703F'; k.box(-440, k.T, 560, k.H, w); for (let i = 0; i < 9; i++) k.line([[-420 + i * 64, k.T], [-400 + i * 64 + 18 * k.sin(i), -120], [-424 + i * 64, 200], [-405 + i * 64, k.B]], k.a('#7A4020', .35), 5); k.box(-440, k.T, 560, k.H, k.grain('#6A3218', -160, 100, 160, 520)); k.box(-440, k.T, 24, k.H, k.light(w, .3)); k.box(96, k.T, 24, k.H, k.light(w, .3));
      // key motion: in 3..5, turn, out; second round 30..; last one 51 only looks
      const ins = k.keys(t, [[2, 0], [4.6, 1], [10.5, 1], [12.6, 0], [28, 0], [30.6, 1], [37.5, 1], [39.6, 0]]), turn = k.seg(t, 5.6, 9.2, 'soft') + k.seg(t, 31.6, 35.6, 'soft'), hold = turn % 1, bolt = k.seg(t, 6.6, 9, 'back') + k.seg(t, 32.8, 35.4, 'back'), on = k.keys(t, [[1, .0], [2.4, 1], [12.6, 1], [15.4, 0], [25.5, 0], [28, 1], [39.6, 1], [42, 0]]), kx = k.lerp(560, 118, ins) + 1100 * (1 - on), ky = -14 + 240 * (1 - on);
      // case, rod and cam
      k.box(-350, -250, 420, 500, k.mix(st, deep, .55), 26); k.box(-336, -236, 392, 472, k.mix(deep, mid, .12), 20); const by = -150 - bolt * 74; k.box(-318, by - 1420, 66, 1560, st, 6); k.box(-318, by - 1420, 66, 1560, k.grain('#5A5560', -290, by - 200, -250, by + 60), 6); k.range(7, i => k.box(-256, by - 40 + i * 24, 20, 12, st, 3)); k.at(-200, 84, -turn * k.TAU, 1, () => { k.range(10, i => k.at(0, 0, i * .628, 1, () => k.box(-9, -74, 18, 26, br, 4))); k.circle(0, 0, 56, br); k.circle(0, 0, 56, k.grain(brD, 10, 6, 50, 50)); k.circle(0, 0, 16, brD); k.circle(0, -38, 7, brD); });
      k.at(-60, 170, turn * k.TAU * 1.4, 1, () => { k.range(8, i => k.at(0, 0, i * .785, 1, () => k.box(-8, -52, 16, 22, st, 4))); k.circle(0, 0, 38, st); k.circle(0, 0, 11, deep); });
      // cylinder: body, springs, pins; the key lifts each pin by its own amount
      k.box(-250, -196, 370, 250, br, 16); k.box(-250, -196, 370, 250, k.grain(brD, -60, -60, 90, 80), 16); k.box(-240, -60, 372, 92, k.mix(br, brD, .35), 8); k.box(-240, -42, 372, 56, k.mix(brD, deep, .55), 6);
      const cut = [.2, .75, .4, .95, .5], pinX = i => -196 + i * 62; k.range(5, i => { const x = pinX(i), tip = kx - 392, over = k.clamp((x + 26 - tip) / 50), up = over * (16 + 26 * cut[i]) * k.E.soft(over); k.box(x - 17, -184, 34, 170, k.mix(brD, deep, .4), 5); const y = -16 - up; k.box(x - 14, y - 58 - 20 * (1 - cut[i]), 28, 50, st, 4); k.poly([[x - 14, y - 10 - 20 * (1 - cut[i])], [x + 14, y - 10 - 20 * (1 - cut[i])], [x + 14, y], [x, y + 13], [x - 14, y]], '#D8456A'); const s0 = -180, s1 = y - 60 - 20 * (1 - cut[i]), pts = []; k.range(9, j => pts.push([x + (j % 2 ? 11 : -11), k.lerp(s0, s1, j / 8)])); k.line(pts, pale, 4, { smooth: false }); });
      // key (turning = its face narrows and opens again)
      const fl = k.cos(hold * k.TAU), sy = k.abs(fl) * .84 + .16, tw = 1; k.at(kx, ky, 0, 1, () => { const b = [[-392, 4, 1], [-372, -12, 1]]; k.range(5, i => { const x = pinX(i) - 118; b.push([x - 24, -18, 1], [x, 2 - 26 * cut[i], 1], [x + 20, -20, 1]); }); b.push([-20, -24, 1], [10, -24, 1], [10, 22, 1], [-376, 22, 1]); k.at(0, 0, 0, [1, sy], () => { k.poly(b, st); k.poly(b, k.grain('#6A6470', -160, 4, -150, 26)); k.line([[-360, 12], [0, 12]], k.a(deep, .4), 4); k.circle(96, 0, 90, pop); k.circle(96, 0, 90, k.grain(k.dark(pop, .5), 100, 10, 150, 90)); k.circle(140, 0, 17, k.mix(bg2, soft, .3)); k.text('7', 70, 4, 74, pale, { weight: 800 }); });
        // charm on a ring, always late
        const sw = .28 * k.sin(t * 4.2) * (.25 + k.abs(k.osc(t, 7))) + .5 * (k.seg(t, 1, 2.2) - k.seg(t, 2.6, 5)) ; k.at(140, 8 * sy, sw, 1, () => { k.circle(0, 24, 26, null, st, 6); k.line([[0, 50], [0, 84]], st, 5); k.orange(0, 118, 36, { rot: sw }); }); void tw; });
      // plate on the right face covers the entry, D-handle below
      k.box(116, -110, 22, 190, st, 6); k.box(116, 176, 20, 40, st, 4); k.box(116, 366, 20, 40, st, 4); k.tube([[130, 196], [190, 196], [214, 230], [214, 350], [190, 386], [130, 386]], 24, st); k.tube([[130, 196], [190, 196], [214, 230], [214, 350], [190, 386], [130, 386]], 24, k.grain('#5A5560', 200, 280, 224, 330));
      // her hand: with the key, on the handle, and finally a pat on the wood
      const hs = 250; const H = (x, y, o) => { k.hand(x, y, hs, { skin: S, sleeve: SL, amb: 0, ...o }); };
      if (t < 15.4 || (t > 25 && t < 42)) { const q = k.sin(hold * k.TAU) * .5, x = kx + 300, y = ky + 54; H(x, y, { rot: 3.14 + .24 + q * .5, flip: true, pose: 'pinch' }); k.tube([[x + 560, y + 130], [x + 1400, y + 420]], hs * .52, SL, true); }
      const hh = k.keys(t, [[16, 0], [18.4, 1], [23.6, 1], [25.6, 0], [42.4, 0], [44.4, 1], [48.6, 1], [50, 0]]); if (hh > 0) { const x = 330 + 900 * (1 - hh), y = 330 + 160 * (1 - hh); H(x, y, { rot: 3.14 + .16, flip: true, pose: 'grip' }); k.tube([[x + 570, y + 90], [x + 1400, y + 230]], hs * .52, SL, true); }
      const pt = k.keys(t, [[50.4, 0], [52.4, 1], [57, 1], [59.6, 0]]); if (pt > 0) { const x = 330 + 14 * k.abs(k.sin(t * 5)) * k.pulse(t, 52.4, 56, .3) + 900 * (1 - pt), y = -190 + 120 * (1 - pt); H(x, y, { rot: 3.14 - .2, flip: true, pose: 'open' }); k.tube([[x + 570, y - 110], [x + 1400, y - 290]], hs * .52, SL, true); }
    }); k.vignette(mid, .34);
  },
};
