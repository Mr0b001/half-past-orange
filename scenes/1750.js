const mod = (a, b) => a - b * Math.floor(a / b);
export default {
  uk: 'Годинник випустив зайчика погуляти',
  en: 'The watch let its spot of light out to play',
  draw(g, t, k) { // macro: wrist with a watch on a sofa arm; Kefir hunts the reflection
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = k.mix(bg2, soft, .35);
    k.bg(k.mix(W, pale, .25), W, k.mix(bg, mid, .15)); k.poly([[k.L, -420], [420, -520], [860, 60], [k.L, 200]], k.a(glow, .45)); for (const x of [-620, -200, 220]) k.line([[x, -520], [x + 240, 120]], k.a(mid, .18), 26);
    k.range(5, i => k.range(9, j => k.oval(-860 + j * 215 + 100 * (i % 2), -430 + i * 130, 9, 17, .5, k.a(mid, .16))));
    // sofa back and seat
    k.blob([[k.L - 60, 190, 1], [-500, 120], [100, 136], [k.R + 60, 100, 1], [k.R + 60, k.B + 60, 1], [k.L - 60, k.B + 60, 1]], k.mix(pop, bg2, .28)); k.blob([[k.L - 60, 190, 1], [-500, 120], [100, 136], [k.R + 60, 100, 1], [k.R + 60, k.B + 60, 1], [k.L - 60, k.B + 60, 1]], k.grain(k.a(deep, .35), 0, 160, 0, 800)); k.line([[k.L, 380], [-300, 352], [300, 366], [k.R, 340]], k.a(deep, .25), 8);
    // wrist: turns twice (that throws the spot around), then sleeps
    const rot = -.05 + .16 * k.pulse(t, 4, 9, 1.2) - .2 * k.pulse(t, 15, 21, 1.4) + .26 * k.pulse(t, 28, 33, 1) + .012 * k.osc(t, 5), dx = k.tall ? -175 : 0, wx = -150 + dx * .9, wy = 300;
    // the spot: driven by the wrist; paws arrive a beat late
    const [sx, sy] = k.spline(t, [[0, [300, -250]], [4, [330, -230]], [6.5, [560, -90]], [9.5, [240, 10]], [13, [260, 20]], [16, [30, -260]], [19, [420, -330]], [22, [330, -60]], [26, [330, -50]], [28.5, [90, -210]], [31, [470, -270]], [34, [360, 60]], [38, [330, 30]], [42, [180, 30]], [47, [0, 90]], [60, [-30, 100]]]).map((v, i) => i ? v : v + dx), sp = 1 - .85 * k.pulse(t, 23.4, 27, .4);
    k.beam([[wx - 14, wy - 60], [wx + 14, wy - 60], [sx + 44, sy + 10], [sx - 44, sy - 10]], pale, .3 * sp);
    // Kefir behind the arm of the sofa, big head following the spot
    const cx = k.spline(t, [[0, 640], [10, 600], [14, 560], [22, 520], [27, 500], [34, 540], [42, 500], [47, 420], [60, 400]]) + dx, hy = k.spline(t, [[0, 60], [3, 10], [12, 0], [21, -30], [25, 40], [30, -40], [36, 30], [44, 60], [50, 130], [60, 140]]), F = '#E9A25A', FD = '#C8743A', sleep = k.seg(t, 51, 54), ang = k.clamp((sy - hy) / 900 - .02, -.35, .3) * (1 - sleep) - .22 * sleep, breath = 5 * k.osc(t, 3.6);
    k.blob([[cx - 90, hy + 90], [cx + 60, hy - 10], [cx + 320, 30 + breath], [k.R + 260, 60], [k.R + 260, 420], [cx - 60, 420]], F); k.range(4, i => k.tube([[cx + 190 + i * 110, 34 + breath + i * 2], [cx + 176 + i * 110, 110], [cx + 196 + i * 110, 180]], [26, 20, 3], FD)); k.blob([[cx - 90, hy + 90], [cx + 60, hy - 10], [cx + 320, 30 + breath], [k.R + 260, 60], [k.R + 260, 420], [cx - 60, 420]], k.grain(k.a('#8A4A1E', .6), 0, 140, 60, 460));
    k.at(cx, hy, ang, 1, () => {
      const lookx = k.clamp((sx - cx) / 400, -1, 1) * (1 - sleep), looky = k.clamp((sy - hy) / 320, -1, 1), wide = 1 + .22 * k.pulse(t, 21, 24, .4), hx = lookx * 16, tw = .1 * k.pulse(mod(t, 7), 3, 3.6, .2);
      for (const q of [-1, 1]) { k.blob([[q * 142, -40, 1], [q * (132 + 40 * tw), -196, 1], [q * 34, -118, 1]], F); k.blob([[q * 120, -76, 1], [q * (118 + 40 * tw), -160, 1], [q * 60, -112, 1]], '#E9B7A0'); }
      k.oval(0, 0, 164, 134, 0, F); k.oval(0, 0, 164, 134, 0, k.grain(k.a('#8A4A1E', .5), 0, 10, 60, 170)); for (const q of [-1, 0, 1]) k.tube([[q * 38, -128 + 9 * k.abs(q)], [q * 32, -72]], [20, 5], FD); for (const q of [-1, 1]) k.range(2, i => k.tube([[q * 158, 6 + i * 36], [q * 108, 12 + i * 28]], [17, 4], FD));
      k.oval(hx - 34, 56, 46, 36, 0, pale); k.oval(hx + 34, 56, 46, 36, 0, pale); k.poly([[hx - 17, 26], [hx + 17, 26], [hx, 44]], '#B5524A'); k.line([[hx - 26, 62], [hx - 10, 66], [hx, 50], [hx + 10, 66], [hx + 26, 62]], deep, 5); for (const q of [-1, 1]) k.range(3, i => k.line([[hx + q * 58, 50 + i * 11], [hx + q * 180, 34 + i * 25 + 5 * k.osc(t, 2.4, i * .1)]], k.a(pale, .95), 3.5));
      const op = k.blink(t, 6) * (1 - sleep); for (const q of [-1, 1]) { const ex = hx * .8 + q * 64; if (op > .15) { k.oval(ex, -20, 38, 38 * op * wide, 0, '#F3E9A8', deep, 5); k.oval(ex + 15 * lookx, -20 + 12 * looky * op, 14 + 10 * k.pulse(t, 20, 24, 1), 27 * op, 0, deep); k.circle(ex + 15 * lookx + 7, -32 + 12 * looky * op, 6 * op, pale); } else k.line([[ex - 36, -18], [ex, -4], [ex + 36, -18]], deep, 7); }
    });
    // the spot, drawn over what it falls on
    k.glow(sx, sy, 170, pale, .6 * sp); k.at(sx, sy, -.3 + .1 * k.osc(t, 2.7), [1, .8], () => { k.circle(0, 0, 62 * sp + 6, k.a('#FFFDF0', .85)); k.circle(0, 0, 46 * sp + 4, '#FFFFFF'); });
    // paw: swats at 11, 21 misses; 23 covers it, lifts to look; at 48 rests on the watch
    const pw = k.spline(t, [[0, [560, 330]], [9.6, [560, 320]], [11, [270, 90]], [12, [420, 260]], [18, [520, 300]], [20, [430, -190]], [21.4, [480, 180]], [23.2, [332, -40]], [26.4, [332, -30]], [28, [440, 210]], [33, [480, 250]], [35, [360, 66]], [37.4, [440, 220]], [43, [360, 250]], [46.5, [110, 170]], [48, [34, 246]], [60, [28, 248]]]).map((v, i) => i ? v : v + dx), [px, py] = pw;
    // arm and watch
    const wrist = () => k.at(wx, wy, rot, 1, () => { const SK = '#D9A27C', TC = '#7B4A5C'; const AR = [[-900, 40, 1], [-360, -40], [0, -40], [204, -9, 1], [290, 30, 1], [280, 108, 1], [206, 112], [0, 142], [-360, 176], [-900, 330, 1]]; k.hand(196, 46, 404, { rot: .1 + .02 * k.osc(t, 5), skin: SK, amb: 0, curl: [.34, .34 + .06 * k.pulse(t, 21, 23, .3), .42, .5, .58] }); k.blob(AR, SK); k.blob(AR, k.grain(k.a('#8A4A3A', .6), 0, 40, 0, 230)); k.blob([[-920, -10, 1], [-420, -74], [-250, -66, 1], [-236, 70], [-250, 184, 1], [-440, 210], [-920, 380, 1]], TC); k.blob([[-920, -10, 1], [-420, -74], [-250, -66, 1], [-236, 70], [-250, 184, 1], [-440, 210], [-920, 380, 1]], k.grain(k.a(deep, .7), 0, 50, 0, 300)); k.line([[-276, -66], [-264, 60], [-276, 184]], k.dark(TC, .3), 7);
      k.box(-62, -60, 124, 226, '#7B4A36', 14); k.range(3, i => k.circle(0, 132 + i * 12, 4, deep)); k.circle(0, 40, 118, k.mix(mid, deep, .2)); k.clock(0, 40, 106, { rim: '#D9B45A', face: pale, hand: deep, accent: '#C8504F', num: 'roman' }); k.box(112, 28, 20, 26, '#D9B45A', 5); k.clip(c => c.arc(0, 40, 92, 0, k.TAU), () => k.poly([[-120, -20], [-40, -80], [20, -80], [-120, 60]], k.a('#FFFFFF', .35 + .2 * k.sin(t * .8)))); });
    wrist();
    const paw = () => { k.tube([[cx + 210, 330], [k.lerp(cx + 120, px, .55) + 50, k.lerp(330, py, .5) + 40], [px + 24, py + 8]], [120, 92, 80], F); k.tube([[cx + 210, 330], [k.lerp(cx + 120, px, .55) + 50, k.lerp(330, py, .5) + 40], [px + 24, py + 8]], [120, 92, 80], k.grain(k.a('#8A4A1E', .5), cx + 40, 250, cx + 230, 350)); k.tube([[k.lerp(cx + 120, px, .55) + 50, k.lerp(330, py, .5) - 4], [k.lerp(cx + 120, px, .55) + 56, k.lerp(330, py, .5) + 76]], [20, 9], FD); k.oval(px, py, 62, 50, 0, pale); for (const q of [-1, 0, 1]) k.oval(px - 34 + 6 * k.abs(q), py + q * 27, 24, 17, 0, pale, k.a(FD, .55), 4); }; paw();
    if (sleep > .3) k.range(3, i => { const u = k.loop(t, 4, i / 3); k.circle(cx - 150 - 60 * u, hy - 40 - 170 * u, 6 + 9 * u, null, k.a(pale, sleep * .9 * (1 - u)), 5); });
    k.vignette(mid, .33);
  },
};
