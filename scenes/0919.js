export default {
  uk: 'Виявляється, у дерев є окремі листки',
  en: 'It turns out trees are made of separate leaves',
  draw(g, t, k) { // the optician tries a lens, and another
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, sharp = k.keys(t, [[0, 0], [12, 0], [13.4, .12], [21, .12], [22.4, -.25], [28.4, -.25], [30, .5], [35, .5], [36.6, 1], [60, 1]]), S = k.max(0, sharp), B = 1 - k.clamp(sharp), wall = k.mix(soft, '#F2D9B0', .3);
    k.bg(k.mix(wall, pale, .2), wall); k.range(11, i => k.line([[-1150 + i * 210, k.T], [-1150 + i * 210, k.B]], k.a(mid, .15), 5, { smooth: false }));
    const Z = k.tall ? .84 : 1; k.at(0, 0, 0, Z, () => {
      // the window, as he sees it
      const W = [20, -430, 500, 760]; k.box(W[0] - 22, W[1] - 22, W[2] + 44, W[3] + 44, pale, 16); k.box(W[0] - 40, W[1] + W[3] + 14, W[2] + 80, 30, k.mix(pale, mid, .25), 6);
      k.clip([[20, -430], [520, -430], [520, 330], [20, 330]], () => {
        k.box(20, -430, 500, 760, k.lin(0, -430, 0, 330, '#BFE3EA', k.mix(pale, bg2, .4))); const soften = (x, y, r, c) => { if (B > .02) k.range(3, i => k.circle(x, y, r * (1 + B * (.25 + i * .28)), k.a(c, .3 * B))); };
        const c0 = ['#4E8A4A', '#8DB255', '#D9B93A', k.mix('#4E8A4A', deep, .35), '#E0933A' === '' ? pop : '#C96A4A'];
        soften(120, 250, 90, k.mix(bg, mid, .4)); k.alpha(k.clamp(S * 1.6), () => { k.range(5, i => { k.box(20 + i * 106, 200 - 50 * k.rand(i), 104, 200, k.mix(bg, mid, .3 + .1 * (i % 2))); k.range(6, j => k.box(36 + i * 106 + (j % 3) * 27, 222 - 40 * k.rand(i) + k.floor(j / 3) * 40, 15, 24, k.mix(bg, mid, .65))); }); });
        const br = [[[280, 340], [276, 150], [262, -20], [240, -170]], [[270, 90], [340, -10], [420, -90]], [[268, 40], [190, -40], [110, -80]], [[254, -80], [320, -190], [380, -280]], [[246, -120], [170, -210], [130, -300]]]; br.forEach((p, i) => { const w = i ? 16 : 46; if (B > .02) k.alpha(.35, () => k.tube(p, [w * (1 + B * 1.6), w * (.5 + B * 1.4)], '#6B4A36')); k.alpha(.35 + .65 * k.clamp(S * 1.5), () => k.tube(p, [w, w * .35], '#6B4A36')); });
        k.range(7, i => soften(120 + (i % 4) * 110 + 20 * (i > 3), -270 + k.floor(i / 4) * 190 + 30 * (i % 2), 84, c0[i % 3])); // a green rumour
        const vis = k.clamp(S * 1.3); if (vis > 0) k.range(210, i => { const a = k.rand(i) * k.TAU, r = k.rand(i + 300) ** .55, x = 268 + k.cos(a) * r * 236, y = -160 + k.sin(a) * r * 232, sw = .25 * k.osc(t, 2.2 + (i % 5) * .3, i * .13), c = c0[i % 5 === 4 ? (i % 3 ? 1 : 4) : i % 4], blur = 1 + 1.7 * k.clamp(1 - S); k.alpha(vis * k.lerp(.55, 1, k.seg(S, .72, 1)), () => k.at(x, y, a + sw, blur * (1.15 + .35 * k.rand(i + 77)), () => { k.blob([[-17, 0, 1], [-3, -9], [17, 0, 1], [-3, 9]], c); if (S > .7) k.line([[-14, 0], [12, 0]], k.a(pale, .5 * k.seg(S, .7, 1)), 1.8); })); });
        if (S > .9) { const f = k.seg(t, 43, 55, 'lin'), x = 330 + 110 * k.sin(f * 11) * (1 - f * .4), y = -120 + 470 * f; if (f > 0 && f < 1) k.at(x, y, k.cos(f * 11) * .9, 1.5, () => { k.blob([[-17, 0, 1], [-3, -9], [17, 0, 1], [-3, 9]], pop); k.line([[-14, 0], [12, 0]], k.a(pale, .6), 2); }); k.alpha(k.seg(t, 37, 38), () => k.bird(408, -92, 36, { pose: 'perch', face: k.turn(t, [[40.5, -1], [45, 1], [49.5, -1], [54, 1]]), color: '#5B86C9', tilt: .3 * k.max(0, k.osc(t, 2)) })); }
        if (sharp < 0) k.box(20, -430, 500, 760, k.a(pop, .5 * -sharp * 2)); // the wrong one
        k.poly([[20, -200], [250, -430], [330, -430], [20, -120]], k.a(pale, .3));
      }); k.box(262, -430, 13, 760, pale); k.box(20, -60, 500, 13, pale);
      // him
      if (k.tall) { k.box(k.L * 1.3, 640, k.W * 1.3, 800, k.mix(wall, mid, .28)); k.box(k.L * 1.3, 630, k.W * 1.3, 18, k.mix(mid, pale, .4)); k.range(8, i => k.box(-580 + i * 160, 700, 124, 520, null, 8, k.a(mid, .35), 6)); k.line([[250, -1400], [250, -860]], deep, 5); k.blob([[150, -770, 1], [190, -850], [250, -872], [310, -850], [350, -770, 1]], '#3C7FB1'); k.oval(250, -770, 100, 18, 0, pale); k.glow(250, -750, 320, glow, .5); }
      const awe = k.seg(t, 36.8, 38.5), ff = k.seg(t, 43, 55, 'lin'), look = { skin: '#DDA583', hair: '#EDE7DC', style: 'ring', stache: 1, topC: '#8A5A3E', scarf: '#3C7FB1' }, fx = -262 + 14 * awe, fy = 10 + 3 * k.osc(t, 4), til = k.keys(t, [[0, .04], [14, .02], [16, -.08], [20, -.08], [23, .1], [28, .1], [31, -.04], [36, 0], [38, -.09], [43, -.1], [55, .14]]);
      const wr = k.clamp(-sharp * 6), aw = k.seg(awe, .35, .65); k.face(fx, fy, 190, { look, tilt: til, mouth: [t > 45 ? .9 : k.lerp(.4 * k.seg(t, 29.8, 30.2), -.8, wr), 'o', aw * (1 - k.seg(t, 49.9, 50.2))], brow: k.lerp(k.lerp(.1, -.9, wr), .9, awe), eyes: k.lerp(k.lerp(.75, 1.15, aw) * k.blink(t, 3), .5, wr), gaze: [.8, aw * k.lerp(-.5, .9, ff)] });
      const tear = k.seg(t, 45, 52, 'in2'); if (t > 44) k.oval(fx + 96, fy + 34 + 110 * tear, 7, 10 + 4 * k.sin(tear * 3), 0, '#BFE3EA');
      // trial frame
      if (k.tall) { const c = look.topC, b = [[52, 850], [74, 980], [96, 1400, 1], [-700, 1400, 1], [-700, 700], [-420, 640], [-120, 800]].map(([x, y, q]) => [x + 14 * awe, y, q]); k.blob(b, c); k.blob(b, k.grain(k.dark(c, .4), 60, 700, -260, 1060)); }
      k.at(fx, fy, til, 1, () => { const lens = k.floor(t < 12 ? 0 : t < 21 ? 1 : t < 28.4 ? 2 : t < 35 ? 3 : 4); k.line([[-26, 10], [150, -10]], deep, 9); k.line([[148, -60], [148, 60]], deep, 8); k.circle(134, 4, 62, k.a('#BFE3EA', .18), deep, 13); k.range(8, i => { const a = i / 8 * k.TAU; k.line([[134 + 58 * k.cos(a), 4 + 58 * k.sin(a)], [134 + 65 * k.cos(a), 4 + 65 * k.sin(a)]], pale, 4); }); k.circle(134, -74, 9, '#D9B25A'); if (lens > 0) { k.circle(134, 4, 50, k.a([0, '#A9CFE0', pop, '#BFE3EA', '#FFFFFF'][lens], .3)); k.poly([[108, 34], [124, 40], [162, -30], [150, -38]], k.a(pale, .5)); } });
      // the optician's hand brings a lens four times
      for (const [s, c] of [[9, '#A9CFE0'], [18.4, pop], [25.8, '#BFE3EA'], [32.4, '#FFFFFF']]) { const u = t - s; if (u < 0 || u > 5.4) continue; const p = k.keys(u, [[0, [-60, 640]], [2.1, [fx + 170, fy + 30]], [3.2, [fx + 138, fy + 4]], [3.7, [fx + 138, fy + 4]], [5.4, [60, 700], 'in2']]); if (u < 3.3) k.circle(p[0], p[1], 50, k.a(c, .45), '#D9B25A', 7); { const s = 200, r = -1.75, X = .696 * s, Y = .222 * s; k.hand(p[0] + 14 - (X * k.cos(r) - Y * k.sin(r)), p[1] + 55 - (X * k.sin(r) + Y * k.cos(r)), s, { pose: 'pinch', rot: r, skin: '#8A5A3E', sleeve: '#FFFFFF' }); if (k.tall) k.at(p[0] + 14 - (X * k.cos(r) - Y * k.sin(r)), p[1] + 55 - (X * k.sin(r) + Y * k.cos(r)), r, 1, () => k.tube([[-1.9 * s, 0], [-4 * s, 0], [-7 * s, 0]], [.46 * s, .52 * s, .6 * s], '#F4F4EE')); } }
      // he reaches out to touch the leaf
      const re = k.seg(t, 53, 57); if (re > 0) k.hand(k.lerp(-300, 20, re), k.lerp(700, 420, re), 190, { pose: 'open', rot: -.62, skin: look.skin, sleeve: '#8A5A3E' });
    }); k.vignette(mid, .35);
  },
};
