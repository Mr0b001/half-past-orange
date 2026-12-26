export default {
  uk: 'Ключ пам’ятає двері краще за руку',
  en: 'The key remembers the door better than the hand does',
  draw(g, t, k) { // macro: lock, key, three attempts
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, door = k.mix(pop, bg, .62), brass = k.mix('#D9A24A', bg, .18), bd = k.mix('#7A4E1E', deep, .2);
    const turn = k.keys(t, [[33.4, 0], [35.6, .8], [36.4, .62], [39.4, 1.571]]), open = k.seg(t, 46.4, 55.5, 'io'), lit = k.seg(t, 46.4, 54);
    const dip = -.32 * (k.seg(t, 45, 46.2) - k.seg(t, 53.5, 54.2)) + k.settle(t, 54.2, .06, 3, 3); const handle = () => k.at(0, -210, dip, 1, () => { k.tube([[0, 0], [-90, -6], [-300, 4], [-350, 24]], [70, 62, 56, 40], brass); k.tube([[0, 14], [-90, 10], [-300, 20], [-344, 32]], [34, 32, 28, 18], bd); k.line([[-40, -22], [-270, -14]], k.a(pale, .55), 9); });
    k.bg(k.dark(door, .1), k.dark(door, .4)); k.at(-open * 340, 0, 0, [1 - open * .18, 1], () => {
      k.box(-1300, -1200, 2360, 2400, door); k.range(30, i => { const x = -1200 + i * 78; k.line([[x, -1200], [x + 14 * k.rand(i), -300], [x - 16 * k.rand(i + 9), 300], [x + 8, 1200]], k.a(deep, .16 + .12 * k.rand(i + 3)), 3 + 6 * k.rand(i + 60)); });
      k.box(-1160, -1100, 700, 940, null, 10, k.a(deep, .45), 16); k.box(-1160, 60, 700, 1100, null, 10, k.a(deep, .45), 16); k.box(-1300, -1200, 2360, 2400, k.grain(k.a(deep, .8), 200, -100, 900, 700));
      // plate
      k.box(-196, -430, 420, 900, k.a(deep, .45), 60); k.box(-210, -450, 420, 900, brass, 60); k.box(-210, -450, 420, 900, k.grain(bd, -60, -200, 330, 520), 60); k.box(-188, -428, 376, 856, null, 44, k.a(pale, .22), 6);
      for (const y of [-390, 392]) { k.circle(0, y, 25, k.dark(brass, .15)); k.at(0, y, .7, 1, () => k.box(-20, -4, 40, 8, bd)); }
      // scratches of ten thousand midnights
      k.range(34, i => { const a = k.rand(i, -.9, 2.6), r = k.rand(i + 40, 74, 130); k.line([[k.cos(a) * r, 40 + k.sin(a) * r], [k.cos(a + .12) * (r + 26 + 46 * k.rand(i + 80)), 40 + k.sin(a + .12) * (r + 26 + 46 * k.rand(i + 80))]], k.a(pale, .22 + .25 * k.rand(i + 7)), 2.4); });
      // peephole-size stars of light through the keyhole
      k.circle(0, 40, 96, k.dark(brass, .25)); k.circle(0, 40, 84, brass); k.circle(0, 40, 84, k.grain(bd, -20, 0, 70, 120)); k.at(0, 40, turn, 1, () => { k.circle(0, 0, 46, k.dark(brass, .1), bd, 4); k.box(-9, -34, 18, 68, deep, 5); });
      // handle dips when the door gives in
      k.circle(0, -210, 58, k.dark(brass, .15)); handle(); k.circle(0, -210, 34, brass);
    });
    // the warm crack
    const ex = 1060 * (1 - open * .18) - open * 340; void ex; if (lit > 0) { const x0 = k.lerp(1000, 560, open); k.box(x0, k.T, 1600, k.H, k.mix(deep, glow, .5 + .35 * lit)); k.beam([[x0, k.T], [x0, k.B], [x0 - 700, k.B], [x0 - 700, k.T]], glow, .55 * lit); k.glow(0, 40, 420, glow, .25 * lit); }
    // key: hunts, scratches, finds
    const pos = k.spline(t, [[0, [330, 260]], [3, [120, 118]], [5, [92, 4]], [6.5, [70, 96]], [8.5, [150, 150]], [11, [60, -26]], [13, [96, 60]], [15, [320, 230]], [19, [360, 270]], [22, [110, 60]], [24, [26, 44]], [25, [0, 40]], [26, [0, 40]], [60, [0, 40]]]), inn = k.keys(t, [[26, 0], [27.4, .35], [28.6, .3], [31, 1]]), sx = pos[0], sy = pos[1], lock = k.seg(t, 24.5, 26), ro = -.35 * (1 - lock) + .12 * k.wob(t, 2, 2) * (1 - lock);
    const c2 = k.mix(soft, pale, .35), pull = -open * 340, sk = { skin: '#D9A27C', sleeve: k.mix('#6A7FA8', deep, .15), amb: .2, flip: true };
    // the hand pinches the bow; the shaft points where the fingers point. Then it lets go and takes the handle
    const S = 300, len = k.lerp(212, 58, inn), rot = -2.72 + .3 * k.wob(t, 2, 1.6) * (1 - lock) * .5 + .2 * k.sin(turn), dx = k.cos(rot), dy = k.sin(rot), kx = sx + pull - dx * len, ky = sy - dy * len, loose = k.seg(t, 40.6, 41), flat = k.lerp(1, .34, k.sin(turn));
    const ghost = f => { g.save(); g.beginPath(); g.rect(0, 0, 0, 0); g.clip(); const r = f(); g.restore(); return r; };
    k.tube([[sx + pull + 16, sy + 20], [kx + 26, ky + 40]], [16, 40], k.a(deep, .32));
    const key = () => k.at(kx, ky, rot, 1, () => { // origin = the bow under the thumb
      const l = len + (inn > 0 ? 0 : 6); k.box(24, -10, l - 24, 20, c2, 4); k.box(24, 2, l - 24, 7, k.a(mid, .8)); if (l > 90) k.range(5, i => { const x = l - 22 - i * 24, h = [18, 26, 14, 24, 17][i]; if (x > 60) k.poly([[x - 11, 8], [x + 11, 8], [x + 8, 8 + h * flat], [x - 6, 8 + h * flat * .8]], c2); });
      k.box(18, -20 * k.lerp(.7, 1, flat), 22, 40 * k.lerp(.7, 1, flat), c2, 6); k.at(-44, 0, 0, [1, flat], () => { k.oval(0, 0, 74, 66, 0, c2); k.oval(0, 0, 74, 66, 0, k.grain(k.a(mid, .9), 10, -10, -60, 60)); k.oval(0, 0, 60, 52, 0, null, k.a(pale, .35), 4); k.oval(-40, 0, 14, 18, 0, k.dark(door, .3)); }); });
    const holeX = kx - 84 * dx, holeY = ky - 84 * dy, px0 = k.spline(k.max(0, t - .2), [[0, 330], [3, 120], [5, 92], [6.5, 70], [8.5, 150], [11, 60], [13, 96], [15, 320], [19, 360], [22, 110], [24, 26], [25, 0], [60, 0]]), lag = k.clamp((px0 - sx) * .006, -.5, .5);
    const bunch = () => k.at(holeX, holeY, lag + .05 * k.wob(t, 5, 1.6) + k.settle(t, 28, .16, 1.4, 1.2) + k.settle(t, 41, .3, 1.1, .8), 1, () => {
      k.circle(0, 50, 52, null, k.dark(soft, .2), 9); k.circle(-2, 48, 52, null, soft, 5); const br2 = k.mix(brass, soft, .3);
      k.at(-24, 96, .22 + lag * .5, 1, () => { k.box(-9, 20, 18, 130, br2, 4); k.circle(0, 10, 32, br2); k.circle(0, 10, 32, k.grain(bd, 6, 0, -26, 40)); k.circle(0, -4, 10, k.dark(door, .3)); k.range(3, i => k.box(7, 92 + i * 20, 14 + (i * 5) % 9, 11, br2, 2)); });
      k.at(30, 94, -.18 + lag * .8, 1, () => { k.line([[0, 0], [0, 40]], soft, 5); const q = [[-26, 40, 1], [22, 40, 1], [26, 90], [70, 112], [72, 136, 1], [-26, 136, 1]]; k.blob(q, '#5AD1C8'); k.blob(q, k.grain('#1F6F76', 10, 64, -30, 144)); k.box(-28, 132, 104, 12, pale, 4); k.box(-28, 38, 52, 12, '#3DA9A6', 4); }); });
    // where the hand is: on the bow, then on an arc to the handle, then away
    const hs = 1 - open * .18, hang = [(-235) * hs + pull, -206 + 235 * k.sin(-dip) * 1], go = k.anti(t, 41.2, 44.4, .03, .02), away = k.seg(t, 54.2, 56.4, 'io');
    if (t < 41) { bunch(); const q = ghost(() => k.hand(0, 0, S, { ...sk, rot, pose: 'pinch' })).pinch, r2 = rot; k.hand(kx - dx * 34 - q[0], ky - dy * 34 - q[1], S, { ...sk, rot: r2, pose: 'pinch', behind: () => { g.save(); g.scale(1, -1); g.rotate(-r2); g.translate(-(kx - dx * 34 - q[0]), -(ky - dy * 34 - q[1])); key(); g.restore(); } }); }
    else { bunch(); if (go > .45) key(); const cl = k.seg(t, 44.3, 44.7) * (1 - k.seg(t, 54, 54.3)), pose = t < 43 ? ['pinch', 'open', .8 * k.seg(t, 41, 41.7)] : t < 43.6 ? ['pinch', 'open', k.lerp(.8, 1, k.seg(t, 43, 43.5))] : ['open', 'grip', .25 * k.seg(t, 43.6, 44.2) + .6 * cl], rr = k.lerp(rot, -1.95, go) - .1 * away, gq = ghost(() => k.hand(0, 0, S, { ...sk, rot: rr, pose })), g0 = [k.lerp(gq.pinch[0], gq.grip[0], go), k.lerp(gq.pinch[1], gq.grip[1], go)], tgt = k.arc([kx - dx * 34, ky - dy * 34], hang, go, 60), end = k.arc(tgt, [tgt[0] + 60, 860], away, 0), W = [end[0] - g0[0], end[1] - g0[1]];
      const longArm = (x, y, r, s, c, am, L = 2000) => k.at(x, y, r, [1, -1], () => { const q = k.mix(c, k.ambC, am * .8); k.box(-L, -.27 * s, L - 2.3 * s, .54 * s, q); k.box(-L, -.27 * s, L - 2.3 * s, .54 * s, k.grain(k.a(k.dark(q, .34), .8), 0, -.02 * s, 0, .32 * s)); }); // the sleeve goes on past the wide frame
      if (k.tall) longArm(W[0], W[1], rr, S, sk.sleeve, sk.amb);
      k.hand(W[0], W[1], S, { ...sk, rot: rr, pose, behind: () => { if (go <= .45) { g.save(); g.scale(1, -1); g.rotate(-rr); g.translate(-W[0], -W[1]); key(); g.restore(); } if (go > .9 && away < .2) { g.save(); g.scale(1, -1); g.rotate(-rr); g.translate(-W[0], -W[1]); g.translate(pull, 0); g.scale(hs, 1); handle(); g.restore(); } } }); }
    k.range(5, i => { const T = [5, 6.5, 11, 13, 22.6][i], u = (t - T) / .6; if (u > 0 && u < 1) k.range(5, j => { const a = -.4 + j * .5 + i; k.line([[pos[0] + k.cos(a) * 30 * (1 + u), pos[1] + k.sin(a) * 30 * (1 + u)], [pos[0] + k.cos(a) * 60 * (1 + u), pos[1] + k.sin(a) * 60 * (1 + u)]], k.a(glow, 1 - u), 5); }); });
    k.vignette(deep, .72);
  },
};
