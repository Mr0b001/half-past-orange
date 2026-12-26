export default {
  uk: 'Далі кінь пішов без людей',
  en: 'From here the horse went on without them',
  draw(g, t, k) { // shadow theatre, travelling screen
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, D = q => k.spline(q, [[0, 0], [10, 1500], [20, 3500], [30, 6200], [40, 9300], [46, 11300], [52, 13300], [60, 15400]]), d = D(t), Y = 250, E0 = 11300; // screen ends here
    const out = E0 - d, night = 0; // horse stands at x = 0
    k.bg(k.mix(bg, deep, .35), k.mix(bg, bg2, .3)); k.stars({ n: 80, y1: 150 });
    const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
    // the real room beyond the screen, then the real hills
    k.moon(300, -290, 60); k.blob([[k.L, 160, 1], [-600, 60], [-200, 150], [200, 40], [620, 140], [k.R, 70, 1], [k.R, k.B, 1], [k.L, k.B, 1]], k.mix(mid, bg, .45)); strip(.25, 240, (x, r) => { k.tube([[x, 210], [x, 120]], 10, k.mix(mid, deep, .4)); k.circle(x, 90 - 20 * r, 40 + 20 * r, k.mix(mid, deep, .4)); }); k.box(k.L, Y - 40, k.W, k.B, k.mix(mid, deep, .3)); strip(1, 160, (x, r) => { k.range(4, j => k.line([[x + j * 9, Y - 10 + 60 * r], [x + j * 9 + 10 + 6 * k.sin(t * 2 + j), Y - 50 + 60 * r - 20 * r]], k.mix(soft, mid, .5), 5)); });
    const paper = k.mix('#F2B88A', bg2, .22), sx = out + 60; // right edge of the screen in view coordinates
    if (sx > k.L) k.clip([[k.L - 10, k.T], [sx, k.T], [sx, k.B], [k.L - 10, k.B]], () => {
      k.box(k.L, k.T, k.W, k.H, k.lin(0, k.T, 0, k.B, k.mix(paper, bg2, .55), k.mix(paper, glow, .3), k.mix(paper, bg2, .5))); k.glow(-60, 0, 700, '#FFF0C0', .55 + .05 * k.sin(t * 11)); k.box(k.L, k.T, k.W, k.H, k.speck(k.a(mid, .16), .15));
      const ink = k.mix(deep, mid, .3), ink2 = k.a(mid, .5); k.circle(260, -210, 80, k.a('#E8536B', .75)); strip(.3, 620, (x, r) => k.blob([[x - 330, Y, 1], [x - 100, 60 - 90 * r], [x + 60, 20 - 90 * r], [x + 330, Y, 1]], k.a(mid, .28))); strip(.6, 760, (x, r, i) => { if (i % 3) { k.tube([[x, Y], [x + 10, 40], [x - 6, -110]], [26, 16, 10], ink2); k.range(7, j => { const a = -k.PI * (.04 + .92 * j / 6), L = 120 + 20 * k.rand(j + i), cx = x - 6 + k.cos(a) * L * .6, cy = -112 + k.sin(a) * L * .62, ex = x - 6 + k.cos(a) * L, ey = -112 + k.sin(a) * L * .45 + 34; k.blob([[x - 6, -112, 1], [cx, cy - 13], [ex, ey, 1], [cx, cy + 13]], ink2); }); } else { k.box(x - 80, 40, 160, 220, ink2); k.poly([[x - 120, 50], [x, -60], [x + 120, 50]], ink2); k.poly([[x - 70, -10], [x, -110], [x + 70, -10]], ink2); k.box(x - 16, 120, 32, 50, k.a(paper, .9), 16); } });
      k.box(k.L, Y, k.W, k.B, ink); strip(1, 90, (x, r) => k.poly([[x, Y + 3], [x + 14, Y - 22 - 26 * r], [x + 28, Y + 3]], ink)); strip(1, 700, (x, r) => k.range(3, j => k.oval(x + j * 60, Y + 70 + (j % 2) * 20, 22, 6, 0, k.a(paper, .5))));
      // puppeteers' heads and arms under the screen: three rods, three hands
    });
    // screen frame edge
    if (sx > k.L - 80 && sx < k.R + 80) { k.box(sx - 6, k.T, 46, k.H, '#7A4630'); k.box(sx - 6, k.T, 46, k.H, k.grain(k.a(deep, .8), sx, 0, sx + 50, 0)); }
    // horse and rider, cut out of leather; it keeps its joints and gains a body
    const S = k.tall ? .92 : 1.12, vx = 1, gait = d / 330 * k.PI * 1, hop = 18 * k.sin(gait * 2), jump = k.sin(k.clamp((out + 330) / -660 * -1 + 0) * k.PI), J = 0, y0 = Y - 176 - hop - 130 * k.max(0, 1 - ((out - 40) / 520) ** 2);
    const rod = [[21, [-70, -10]], [28, [96, -96]], [35, [10, 60]]]; const horse = night => k.at(-10, y0, .05 * k.sin(gait * 2 + .8), S, () => {
      const col = k.mix(deep, k.mix(pale, soft, .2), night * .92), joint = k.mix(paper, deep, night);
      if (!night) rod.forEach(([q, p], i) => { const f = k.max(0, t - q), a = .12 * k.sin(t * 2 + i) + f * .8; if (f < 1.8) { k.at(p[0] - f * 260, p[1] + 420 * f * f, a, 1, () => { k.line([[0, 0], [-50 + i * 30, 620]], '#8A4E30', 9); k.at(-34 + i * 21, 420, 0, 1, () => { k.oval(0, 0, 30, 36, 0, ['#C98B6B', '#7A4A36', '#E8B48E'][i]); k.range(4, j => k.oval(-16, -22 + j * 14, 18, 8, 0, ['#B5795A', '#69402E', '#D8A27E'][i])); k.tube([[4, 24], [20, 330], [40, 1500]], [48, 70, 130], [pop, '#C23A5C', glow][i], true); }); }); } });
      const leg = (x, y, ph, hind, c) => { const a = .62 * k.sin(gait + ph), b = k.max(0, k.cos(gait + ph)) * 1.25 * (hind ? 1 : -1) * -1, L1 = 78, L2 = 86, kx = x + k.sin(a) * L1, ky = y + k.cos(a) * L1, a2 = a + (hind ? -.15 - k.max(0, k.cos(gait + ph)) * .9 : -k.max(0, k.cos(gait + ph)) * 1.3), fx = kx + k.sin(a2) * L2, fy = ky + k.cos(a2) * L2; k.tube([[x, y - 20], [kx, ky]], [54, 24], c, true); k.tube([[kx, ky], [fx, fy]], [24, 15], c, true); k.poly([[fx - 13, fy + 14], [fx - 9, fy - 6], [fx + 9, fy - 6], [fx + 22, fy + 14]], c); k.circle(kx, ky, 5, joint); };
      const tw = k.trail(q => 26 * k.sin(D(q) / 330 * k.PI * 2 - .6), t, .07, 6); k.tube([[-126, -36], [-176, -40 + tw[1]], [-220, 0 + tw[2]], [-250, 60 + tw[4]]], [26, 44, 38, 6], col); const c2 = k.mix(col, night > .5 ? mid : deep, .3); leg(-92, 10, 2.4, 1, c2); leg(84, 14, 5.6, 0, c2);
      k.blob([[-138, -34], [-90, -70], [0, -58], [80, -76], [124, -30], [104, 28], [20, 40], [-70, 32], [-128, 22]], col); k.blob([[60, -40], [90, -110], [130, -176], [176, -160], [150, -100], [118, -10], [80, 20]], col); k.at(150, -168, .12 * k.sin(gait * 2 + 1), 1, () => { k.blob([[-26, -20], [10, -34], [44, -10], [88, 34], [78, 56], [44, 46], [0, 34], [-24, 22]], col); k.poly([[-14, -24], [-6, -62], [10, -28]], col); k.circle(20, -4, 5, joint); k.line([[70, 44], [30, 26]], joint, 3); }); k.range(6, i => { const u = i / 5, wv = 12 * k.sin(gait * 2 - i * .5); k.tube([[k.lerp(132, 74, u), k.lerp(-188, -80, u)], [k.lerp(100, 34, u), k.lerp(-190, -90, u) - 6 + wv], [k.lerp(66, 2, u), k.lerp(-170, -66, u) + wv * 1.6]], [22, 24, 4], k.mix(col, '#E8536B', night * .8)); });
      k.range(6, i => k.circle(-84 + i * 28, -22 + (i % 2) * 14, 6, joint)); k.blob([[-46, -66, 1], [44, -66, 1], [36, -8], [-38, -8]], k.mix(joint, '#C23A5C', .5)); leg(-104, 12, 0, 1, col); leg(94, 12, 3.3, 0, col); k.circle(-92, 4, 6, joint); k.circle(88, 4, 6, joint);
      if (night) k.blob([[-138, -34], [-90, -70], [0, -58], [80, -76], [124, -30], [104, 28], [20, 40], [-70, 32], [-128, 22]], k.grain(k.a(mid, .75), 0, -30, -20, 60));
    });
    const half = (a, b, n) => { if (b > a) k.clip([[a, k.T - 9], [b, k.T - 9], [b, k.B + 9], [a, k.B + 9]], () => horse(n)); }, cut = k.clamp(sx + 14, k.L - 9, k.R + 9); half(k.L - 9, cut, 0); half(cut, k.R + 9, 1);
    // dust and a trail of paper scraps after it breaks out
    if (out < 330) k.range(16, i => { const u = k.loop(t, 1.6, k.rand(i)); k.at(-60 - 700 * u, y0 + 40 + 170 * u * (k.rand(i + 5) - .3), u * 6 + i, 1, () => k.poly([[-12, -8], [12, -10], [9, 9]], k.a(paper, (1 - u) * k.clamp((330 - out) / 500)))); });
    k.vignette(deep, .55);
  },
};
