export default {
  uk: 'Над хмарами про дощ іще не чули',
  en: 'Above the clouds nobody has heard of the rain',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = [5, 13, 21, 30, 38, 49], fx = [-420, 260, -120, 500, -300, 160], fi = i => (t > F[i] ? k.min(1, (t - F[i]) * 6) * Math.exp(-(t - F[i]) * 1.8) * (.7 + .3 * k.sin(t * 40)) : 0), pan = t * 16;
    k.bg(k.mix(bg, pale, .25), k.mix(soft, glow, .45), k.mix(bg2, mid, .3)); k.circle(-330, -270, 74, k.mix(glow, '#FFFFFF', .5)); k.glow(-330, -270, 640, glow, .75);
    k.range(5, i => k.oval(-800 + ((i * 420 + t * 5) % 2000), -390 + i * 34, 260, 9, 0, k.a('#FFFFFF', .35)));
    const bank = (y, r, sp, c, sh, sd, amp) => { const n = 14, w = 235; for (let i = -2; i < n; i++) { const x = ((i * w - pan * sp) % (n * w) + n * w) % (n * w) - n * w / 2, q = r * (.95 + .55 * k.rand(((i + 36) % n) + sd)); k.circle(x, y - q * .2 + amp * k.sin(t * .2 + i), q, c); } for (let i = -2; i < n; i++) { const x = ((i * w - pan * sp) % (n * w) + n * w) % (n * w) - n * w / 2; if (x < k.L - 180 || x > k.R + 180) continue; if (!sh) continue; const q = r * (.95 + .55 * k.rand(((i + 36) % n) + sd)); k.circle(x, y - q * .2 + amp * k.sin(t * .2 + i), q, sh && k.grain(sh, x - q * .3, y - q * .7, x + q * .5, y + q * .9)); } k.box(k.L, y + r * .3, k.W, k.B - y, k.lin(0, y + r * .3, 0, y + r * 1.1, k.a(k.mix(mid, deep, .4), 0), k.mix(mid, deep, .4))); };
    bank(110, 112, .4, k.mix(pale, glow, .25), 0, 0, 3);
    // an anvil with a private storm inside
    k.blob([[340, 130], [380, -40], [330, -190], [250, -260], [470, -300], [760, -270], [690, -190], [650, -30], [720, 130]].map(p => [p[0] - t * 1.4, p[1]]), k.mix(pale, soft, .4)); k.blob([[340, 130], [380, -40], [330, -190], [250, -260], [470, -300], [760, -270], [690, -190], [650, -30], [720, 130]].map(p => [p[0] - t * 1.4, p[1]]), k.grain(k.a(mid, .9), 420, -240, 620, 160)); k.glow(520, -20, 240, '#FFFFFF', .8 * fi(3));
    bank(190, 125, .8, k.mix(soft, mid, .25), k.a(k.mix(mid, deep, .4), .9), 30, 4); F.forEach((s, i) => { if (fi(i) > .02) k.glow(fx[i], 250, 420, '#FFFFFF', .9 * fi(i)); });
    // the plane: looks for a way down
    const px = k.spline(t, [[0, -560], [14, -170], [30, 30], [42, 60], [50, 100], [60, 190]]), py = k.spline(t, [[0, -170], [14, -140], [26, -120], [36, -60], [44, 40], [52, 190], [60, 420]]), tilt = k.spline(t, [[0, -.03], [14, .02], [30, .06], [40, .2], [50, .3], [60, .34]]), bmp = k.seg(t, 40, 46);
    k.clip([[k.L - 10, k.T - 10], [k.R + 10, k.T - 10], [k.R + 10, 372], [k.L - 10, 372]], () => k.at(px + 3 * bmp * k.wob(t, 4, 9), py + 7 * bmp * k.wob(t, 2, 8), tilt + .03 * bmp * k.wob(t, 3, 5), k.tall ? .8 : 1, () => {
      const b = [[-270, -30], [-250, -58], [-100, -66], [160, -64], [250, -36], [286, 2], [240, 36], [120, 48], [-120, 40]], c = '#FFFFFF'; k.blob([[-250, -40, 1], [-318, -176, 1], [-262, -178], [-160, -58, 1]], pop); k.blob([[30, -20, 1], [-70, -128, 1], [-28, -128, 1], [120, -20, 1]], k.mix(mid, soft, .5)); k.blob(b, c); k.blob(b, k.grain(k.a(mid, .9), 0, -20, 20, 60)); k.line([[-262, -8], [0, 2], [270, 0]], pop, 10); k.blob([[214, -40], [250, -32], [266, -12], [222, -14]], deep);
      k.range(9, i => { const x = -170 + i * 40; k.box(x, -40, 22, 26, k.mix(mid, deep, .4), 9); if (i === 4 || i === 7 || i === 2) { const up = k.pulse(t, 6 + i * 3, 50, 1); k.clip(q => q.roundRect(x, -40, 22, 26, 9), () => { k.circle(x + 11, -20 + 24 * (1 - up), 9, ['#D9A27C', '#8A5A3E', '#F0C3A3'][i % 3]); k.circle(x + 11, -27 + 24 * (1 - up), 8, '#3A2622'); }); } });
      k.blob([[70, 10, 1], [-110, 132, 1], [-64, 134, 1], [170, 14, 1]], k.mix(soft, mid, .25)); k.blob([[70, 10, 1], [-110, 132, 1], [-64, 134, 1], [170, 14, 1]], k.grain(k.a(deep, .6), 60, 20, -60, 140)); k.oval(34, 78, 42, 18, .0, pale); k.oval(70, 78, 8, 17, 0, deep); k.blob([[-240, -22, 1], [-340, -4, 1], [-312, 2, 1], [-190, -8, 1]], k.mix(soft, mid, .25)); const bl = k.frac(t / 1.4) < .12 ? 1 : 0; k.glow(-84, 134, 60, '#F0535A', bl * .9); k.circle(-84, 132, 6, '#F0535A');
      k.glow(276, 14, 170, glow, .6 * k.seg(t, 34, 38));
    }));
    k.range(3, i => { const s = 47 + i * 1.6, u = (t - s) / 6; if (u > 0 && u < 1) k.circle(px + 40 - i * 90, 250 - 60 * u, 60 + 110 * u, k.a(pale, .55 * (1 - u))); });
    bank(330, 155, 1.5, k.mix(mid, deep, .18), k.a(deep, .95), 60, 5); F.forEach((s, i) => { if (fi(i) > .02) k.glow(fx[i] * .8, 400, 380, glow, .8 * fi(i)); });
    k.clip([[k.L, 380], [k.R, 380], [k.R, k.B], [k.L, k.B]], () => k.rain({ n: 150, alpha: .35, y0: 370 })); if (k.tall) { // what a phone sees above and below
      k.range(15, i => { const w = 96, x = -540 + i * 74, h = 130 + 190 * k.rand(i + 3), y = 1100 - h, c = k.mix(mid, i % 3 ? deep : '#6E4A5A', .45); k.box(x, y, w, h + 20, c); k.poly([[x - 8, y], [x + w + 8, y], [x + w / 2, y - 62]], k.mix('#8A3F52', deep, .45)); k.range(6, j => k.box(x + 18 + (j % 2) * 36, y + 28 + k.floor(j / 2) * 56, 22, 32, k.rand(i * 7 + j) > .5 ? k.a(glow, .85) : k.a(deep, .6), 3)); });
    }
    k.vignette(deep, .35);
  },
};
