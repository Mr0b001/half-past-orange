export default {
  uk: 'Сорок років наносять тонким пензликом',
  en: 'Forty years go on with a very thin brush',
  pops: [12.63], // the eye blinks
  draw(g, t, k) { // macro: an eye in a make-up mirror
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, sk = k.mix('#E9B596', bg2, .3), sd = k.mix(sk, mid, .55), age = k.seg(t, 4, 44), S = k.tall ? .82 : 1.08;
    k.bg(sk); k.box(k.L, k.T, k.W, k.H, k.grain(k.a(sd, .75), 0, -80, -520, 700)); k.glow(420, -240, 760, glow, .42); k.glow(-500, -300, 500, pale, .2);
    const wink = k.pulse(t, 52, 54.4, .45), bl = k.min(k.blink(t, 2), 1), op = k.min(bl, 1 - wink) * (1 - .22 * k.pulse(t, 6, 40, 2)), gz = k.keys(t, [[0, 0], [3, 0], [4.5, 1], [24, 1], [26, -.9], [36, -.9], [38, 0], [47, 0], [49, .3]]);
    k.at(k.tall ? 20 : -20, 20, 0, S, () => {
      // eyebrow whitened hair by hair
      k.range(46, i => { const u = i / 45, x = -360 + u * 640, y = -190 - 105 * k.sin(u * 2.5) - 14 * wink, w = k.seg(t, 29 + u * 8, 30 + u * 8); k.tube([[x, y + 32], [x + 34 + 16 * u, y - 6], [x + 78, y - 30 + 34 * u]], [13, 15, 3], k.mix('#4B2A1E', '#F0E9EC', w)); });
      // nose side, socket shade
      { const q = [[430, -700, 1], [400, -300], [470, -60], [560, 260], [700, 460], [1300, 700, 1], [1300, -700, 1]]; k.blob(q, k.grain(k.a(sd, .8), 760, -40, 330, 60)); } k.oval(-30, -30, 390, 190, -.04, k.a(sd, .32)); k.oval(-30, 200, 300, 60, .02, k.a(sd, .16 + .3 * age));
      const A = [-300, 34], B = [262, 48], top = -150 * op + 46, bot = 128 - 60 * wink; const E = [[A[0], A[1], 1], [-150, k.lerp(70, top + 40, op)], [-10, k.lerp(84, top, op)], [150, k.lerp(72, top + 46, op)], [B[0], B[1], 1], [130, k.lerp(88, bot - 6, k.max(op, .3))], [-30, k.lerp(92, bot, k.max(op, .3))], [-190, k.lerp(76, bot - 22, k.max(op, .3))]];
      k.blob(E, '#FBF3F2'); k.clip(E, () => { const ix = -10 + gz * 66, iy = 0; k.blob(E, k.grain(k.a(mid, .55), 0, 10, 0, -150)); k.circle(ix, iy, 112, k.rad(ix, iy, 30, 112, k.mix(pop, glow, .35), pop, k.dark(pop, .45))); k.range(40, i => { const a = i / 40 * k.TAU; k.line([[ix + k.cos(a) * 46, iy + k.sin(a) * 46], [ix + k.cos(a) * (84 + 18 * k.rand(i)), iy + k.sin(a) * (84 + 18 * k.rand(i))]], k.a(pale, .28), 4); }); const pr = 44 + 5 * k.wob(t, 1, .7) - 6 * wink; k.circle(ix, iy, pr, deep); k.range(7, i => { const a = -2.5 + i * .33; k.circle(ix + k.cos(a) * 74, iy + k.sin(a) * 74, 9, '#FFFDF0'); }); k.blob([[ix + 22, iy + 34], [ix + 46, iy + 24], [ix + 52, iy + 46], [ix + 30, iy + 54]], k.a(pale, .7)); k.circle(-292, 48, 24, '#E9A0A4'); k.circle(256, 54, 26, '#E9A0A4'); }, true);
      // lids and lashes
      const lid = [[A[0] - 14, A[1] + 6], [-150, k.lerp(74, top + 36, op)], [-10, k.lerp(88, top - 5, op)], [150, k.lerp(76, top + 42, op)], [B[0] + 6, B[1]]]; k.line(lid, '#3A2030', 17); k.range(17, i => { const u = i / 16, q = k.curve(lid, 8), p = q[k.floor(u * (q.length - 1))], a = -k.PI * (.92 - .8 * u), dn = 1 - op, L = 64 + 26 * k.sin(u * 3.1), dy = k.lerp(k.sin(a) * L, 46, dn); k.tube([p, [p[0] + k.cos(a) * L * .5, p[1] + dy * .6], [p[0] + k.cos(a) * L, p[1] + dy]], [10, 7, 2], '#3A2030'); }); k.line([[A[0] + 10, A[1] - 40], [-150, top * .8 - 30], [0, top * .8 - 66], [160, top * .8 - 22], [B[0], 10]], k.a(sd, .95), 9); k.line([[A[0], 50], [-160, bot - 4], [-30, bot + 10], [130, bot + 4], [B[0], 56]], k.a('#7A3A4A', .6), 6);
      // the years: each wrinkle drawn by the brush in its turn
      const W = [[4, 8, [[-318, 40], [-390, 14], [-470, 20], [-540, 0]]], [8.4, 11.6, [[-320, 58], [-400, 62], [-480, 84], [-550, 86]]], [12, 15.4, [[-310, 78], [-376, 108], [-440, 156], [-500, 180]]], [16, 20, [[-230, 150], [-100, 196], [60, 200], [210, 150]]], [20.6, 24, [[-190, 196], [-60, 240], [90, 240], [220, 196]]], [38, 40.6, [[-300, -330], [-100, -372], [120, -356], [300, -300]]], [41, 44, [[-240, -392], [-40, -430], [180, -412], [330, -360]]]];
      let tip = [-640, 420]; const at = (pts, u) => { const c = k.curve(pts, 10); return c[k.min(c.length - 1, k.floor(u * (c.length - 1)))]; };
      for (const [a, b, p] of W) { const u = k.clamp((t - a) / (b - a)), deepen = 1 + .5 * wink; if (u > 0) { const c = k.curve(p, 10), m = c.slice(0, k.max(2, k.floor(u * (c.length - 1)) + 1)); k.tube(m.map(([x, y]) => [x, y + 7]), [4, 9 * deepen, 3], k.a(pale, .5), true); k.tube(m, [4, 12 * deepen, 3], k.mix('#8E4A5A', sd, .35), true); } }
      const K = [[0, [-430, 420]], [3.6, at(W[0][2], 0)]]; for (const [a, b, p] of W.slice(0, 5)) { for (let q = 0; q <= 6; q++) K.push([k.lerp(a, b, q / 6), at(p, q / 6)]); } K.push([28.6, [-350, -190]]); for (let q = 0; q <= 8; q++) { const u = q / 8; K.push([29 + u * 8, [-340 + u * 640, -200 - 105 * k.sin(u * 2.5) + 14 * (q % 2 ? 1 : -1)]]); } for (const [a, b, p] of W.slice(5)) for (let q = 0; q <= 6; q++) K.push([k.lerp(a, b, q / 6), at(p, q / 6)]); K.push([45.4, [-120, -520]], [48, [-1250, -420]], [60, [-1250, -420]]); tip = k.keys(t, K, 'lin');
      if (t < 48) { const wr = .06 * k.sin(t * .8), R = .16 + wr, s = 300, L = 150, loc = (px, py) => [px * k.cos(R) + py * k.sin(R), px * k.sin(R) - py * k.cos(R)], dir = loc(k.cos(.66), k.sin(.66)), pin = loc(.696 * s, .222 * s), wx = tip[0] - dir[0] * L - pin[0], wy = tip[1] - dir[1] * L - pin[1], wc = t > 28 && t < 37.6 ? '#F0E9EC' : '#8E4A5A';
        k.line([[wx - k.cos(R) * 500, wy - k.sin(R) * 500], [wx - k.cos(R) * 1600, wy - k.sin(R) * 1600]], k.mix('#C23A5C', k.ambC, k.amb * .8), 162);
        k.hand(wx, wy, s, { skin: '#E9B596', sleeve: '#C23A5C', rot: R, flip: true, pose: 'pinch', hold: q => k.at(q.pinch[0], q.pinch[1], .66, 1, () => { k.tube([[-330, 0], [56, 0]], [14, 24], pop, true); k.tube([[54, 0], [104, 0]], [24, 20], '#DCE4EE', true); k.blob([[102, -9, 1], [126, -11], [L, 0, 1], [126, 11], [102, 9, 1]], '#5A3428'); k.blob([[128, -8], [L, 0, 1], [128, 8]], wc); }) }); }
      // powder at the end
      if (t > 44) k.range(24, i => { const u = (t - 44 - k.rand(i) * 3) / 5; if (u > 0 && u < 1) k.circle(-420 + 840 * k.rand(i + 9) + 60 * u, -330 + 620 * u * (.4 + k.rand(i + 5)), 5 + 5 * k.rand(i), k.a('#FFFFFF', .7 * (1 - u))); });
    });
    // bulbs of the mirror, at the edge of sight
    k.range(7, i => { for (const s of [-1, 1]) { const x = s * (k.R - 46), y = -420 + i * 140; if (!k.tall) { k.circle(x, y, 34, k.mix(glow, pale, .4)); k.glow(x, y, 150, glow, .4 + .06 * k.osc(t, 3, i * .2)); } } }); k.vignette(deep, .5);
  },
};
