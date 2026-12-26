export default {
  uk: 'Жаба просить ще один дубль',
  en: 'The frog would like one more take',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, gr = k.mix('#6E9A5C', mid, .15), W = 250;
    k.bg(k.mix(mid, deep, .2), k.mix(bg, '#5E8A72', .4), k.mix(bg2, '#7FA37C', .2)); k.range(22, i => { const x = -950 + i * 92, h = 380 + 240 * k.rand(i), w = 16 * k.wob(t, i, .8); k.tube([[x, W + 20], [x + 10 + w * .4, W - h * .55], [x + 40 * (k.rand(i) - .3) + w, W - h]], [26, 18, 3], k.mix(k.mix('#4E7A5C', mid, .4), i % 2 ? deep : bg, .3)); if (i % 5 === 2) k.at(x + w + 6, W - h - 20, .08, 1, () => k.box(-13, -80, 26, 96, '#7A5038', 13)); }); k.glow(260, -330, 480, glow, .35);
    k.box(k.L, W, k.W, k.B, k.mix(mid, bg, .2)); k.box(k.L, W, k.W, k.B, k.grain(k.a(deep, .8), 0, W + 40, 0, 640)); k.splash(W + 10, k.B, { n: 46, r: 40, alpha: .75 }); k.range(4, i => k.oval([-680, 640, 860, -900][i], 330 + 40 * (i % 2), 150, 34, 0, k.mix('#5E8A5C', deep, .15)));
    // three songs; after each he looks around for applause
    const song = [[4, 11], [18, 26], [44, 53]], sing = song.reduce((a, [s, e]) => a + k.pulse(t, s, e, .5), 0), pulse = sing * (.68 + .32 * k.sin(t * (t > 40 ? 8 : 6.2))), sack = k.max(0, pulse), th = t > 33 ? Math.exp(-(t - 33) * .9) : 0, dive = k.pulse(t, 33.3, 38.5, .8), look = k.keys(t, [[11, 0], [12.5, .9], [14, .9], [15, -.9], [16.5, -.9], [17.5, 0], [27, 0], [28, 1], [30, 1], [30.6, -1], [32, -1], [33, 0], [38.5, 0], [40, -.5], [42, .5], [43.5, 0], [54, 0], [56, .6]]);
    k.glow(0, -200, 1200, '#FFFFFF', .55 * (t > 33 ? k.min(1, (t - 33) * 5) * Math.exp(-(t - 33) * 1.8) : 0));
    const S = k.tall ? .92 : 1.05, pad = 8 * k.sin(t * 1.4) + 10 * sack; k.at(0, 0, 0, S, () => {
      const L = [[-430, 268], [-300, 226], [0, 208], [300, 224], [440, 270], [300, 322], [0, 340], [-300, 322]].map(p => [p[0], p[1] + pad * .5]); 
      const sq = .16 * k.pulse(t, 32.85, 33.5, .3) + .13 * k.settle(t, 38.45, 1, 2, 4), frog = () => {
      k.at(560 * dive, 268 + pad * .5 * (1 - dive) + 420 * dive * dive - 260 * k.sin(dive * k.PI) * (dive < 1 ? 1 : 0), .03 * k.sin(t * 2) * sing + .5 * k.sin(dive * k.PI), [1 + .03 * sack + .5 * sq, 1 - .03 * sack - sq], () => { const dk = k.dark(gr, .28), bl = '#DCE0A8';
        for (const s of [-1, 1]) { k.blob([[s * 110, 0], [s * 150, -130], [s * 250, -170], [s * 310, -90], [s * 270, 0], [s * 190, 22]], k.dark(gr, .1)); k.blob([[s * 110, 0], [s * 150, -130], [s * 250, -170], [s * 310, -90], [s * 270, 0], [s * 190, 22]], k.grain(dk, s * 180, -150, s * 230, 30)); k.range(3, i => k.oval(s * (240 + i * 34), 18 - i * 4, 34, 11, s * (.2 - i * .2), k.dark(gr, .1))); }
        const b = [[-150, 0], [-176, -140], [-150, -270], [0, -320], [150, -270], [176, -140], [150, 0], [0, 26]]; k.blob(b, gr); k.blob([[-104, 6], [-120, -110], [0, -190], [120, -110], [104, 6], [0, 26]], bl); k.blob([[-104, 6], [-120, -110], [0, -190], [120, -110], [104, 6], [0, 26]], k.grain('#A3AC74', -20, -120, 40, 40));
        const hd = [[-232, -262], [-210, -372], [-90, -420], [90, -420], [210, -372], [232, -262], [120, -190], [-120, -190]]; k.blob(hd, gr); k.blob(hd, k.grain(dk, -40, -380, 90, -180)); k.range(9, i => k.oval(-150 + 300 * k.rand(i), -400 + 60 * k.rand(i + 9), 9 + 9 * k.rand(i + 20), 7, 0, k.a(dk, .5)));
        const r = 60 + 118 * sack; k.oval(0, -170 + r * .42, r * 1.18, r, 0, k.mix(bl, '#FFFFFF', .25 * sack)); k.oval(0, -170 + r * .42, r * 1.18, r, 0, k.grain(k.a('#A3AC74', .8), -10, -170, r * .8, -170 + r * 1.5)); k.oval(-r * .5, -170 + r * .1, r * .2, r * .12, -.5, k.a('#FFFFFF', .7 * sack));
        k.line([[-206, -276], [-110, -226 - 16 * sing], [0, -214 - 10 * sing], [110, -226 - 16 * sing], [206, -276]], k.dark(dk, .3), 9); for (const s of [-1, 1]) k.oval(s * 26, -300, 6, 4, 0, k.dark(dk, .3));
        for (const s of [-1, 1]) { const ex = s * 128, ey = -424, cl = k.clamp(k.lerp(1, .35 + .25 * k.sin(t * 6.2), k.seg(sing, .25, .85)) * k.blink(t, 3)); k.circle(ex, ey, 78, gr); k.circle(ex, ey, 78, k.grain(dk, ex - 20, ey - 40, ex + 60, ey + 70)); k.circle(ex, ey, 56, '#F2C24A'); k.oval(ex + 24 * look, ey + 2, 34, 17, 0, '#17131A'); k.circle(ex + 24 * look - 12, ey - 8, 7, '#FFFFFF'); if (cl < .98) k.clip(c => c.arc(ex, ey, 60, 0, k.TAU), () => { const h = 122 * (1 - cl); k.box(ex - 64, ey - 62, 128, h, k.dark(gr, .1)); k.line([[ex - 60, ey - 62 + h], [ex + 60, ey - 62 + h]], dk, 6); }); }
        for (const s of [-1, 1]) { k.tube([[s * 130, -120], [s * 158, -40], [s * 120, 18]], [54, 40, 30], gr); k.range(4, i => k.tube([[s * 118, 16], [s * (92 + i * 24), 34 + (i % 3 ? 6 : 0)]], [14, 16], gr)); }
        // drops on the forehead
        k.range(4, i => { const u = k.loop(t, 1.1 + .4 * k.rand(i), k.rand(i + 5)), x = -70 + i * 46; if (u < .3) { const v = u / .3; k.tube([[x, -900 + 480 * v - 70], [x, -900 + 480 * v]], [2, 13], pale); } else if (u < .75) { const v = (u - .3) / .45; k.range(5, j => { const A = k.PI * (.12 + .19 * j + .04 * k.sin(i * 7 + j)); k.circle(x + k.cos(A) * (10 + 62 * v), -408 - k.sin(A) * (8 + 92 * v) + 78 * v * v, (5 + j % 2 * 3) * (1 - v), '#FFFFFF'); }); } }); });
      };
      k.blob(L.map(p => [p[0], p[1] + 22]), k.a(deep, .45)); k.blob(L, '#5E8F56'); k.blob(L, k.grain('#2F5A44', -60, 220, 160, 360)); k.range(7, i => k.line([[0, 262 + pad * .5], [-380 + i * 126, i % 6 ? 322 + pad * .5 : 280 + pad * .5]], k.a('#A8C46E', .6), 5));
      if (dive > .14) k.clip(c => c.rect(-1400, -1400, 2800, 1400 + 268), frog); else frog();
      // sound as rings, ends in the reeds
      if (sing > 0) k.range(4, i => { const u = k.loop(t, 1.6, i / 4); k.circle(0, -20, 220 + 620 * u, null, k.a(pale, .35 * sing * (1 - u)), 8); });
    });
    // splash of the dive, and someone answering
    [33.6, 38.2].forEach(s => { const u = (t - s) / 1.3; if (u > 0 && u < 1) k.range(22, i => { const a = -k.PI * (.1 + .8 * k.rand(i)), v = 300 + 420 * k.rand(i + 9); k.circle(560 * S + k.cos(a) * v * u, 270 + k.sin(a) * v * u + 700 * u * u, 15 * (1 - u) * (.4 + k.rand(i + 30)), '#FFFFFF'); }); });
    const ans = k.seg(t, 53.5, 55); if (ans > 0) k.clip(q => q.rect(-900, 0, 600, 396), () => k.at(-640, k.lerp(480, 372, ans), 0, k.tall ? .5 : .8, () => { const c = '#8FB46A'; k.blob([[-120, 40], [-110, -40], [0, -70], [110, -40], [120, 40]], c); for (const s of [-1, 1]) { k.circle(s * 60, -62, 36, c); k.circle(s * 60, -62, 25, '#F2C24A'); k.oval(s * 60 + 9, -62, 14, 8, 0, '#17131A'); } k.line([[-90, 0], [0, 24], [90, 0]], '#3E5E3A', 7); }));
    if (ans > 0) k.oval(-640, 398, 110 * ans, 9 * ans, 0, null, k.a(pale, .5), 4);
    k.rain({ n: 110, alpha: .45, len: 64 }); if (k.tall) { for (const [x, y, r] of [[-300, 640, 190], [330, 760, 230], [-190, 930, 260]]) { const p = [[-r, 0], [-r * .6, -r * .2], [0, -r * .26], [r * .7, -r * .17], [r, r * .04], [r * .3, r * .06, 1], [r * .55, r * .24, 1], [0, r * .28], [-r * .7, r * .18]].map(q => [x + q[0], y + q[1] + 5 * k.sin(t * 1.1 + r)]); k.blob(p.map(q => [q[0], q[1] + 14]), k.a(deep, .4)); k.blob(p, k.mix('#5E8F56', mid, .35)); k.blob(p, k.grain('#2F5A44', x - r * .3, y - 20, x + r, y + r * .3)); } }
    k.vignette(deep, .45);
  },
};
