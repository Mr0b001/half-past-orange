export default {
  uk: 'Опівдні тіні ховаються під людей',
  en: 'At noon the shadows hide under their people',
  draw(g, t, k) { // straight down from the clock tower
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, sh = k.keys(t, [[0, 1], [26, 0, 'soft'], [36, 0], [60, -.8, 'soft']]), hush = k.seg(t, 17, 19) * (1 - k.seg(t, 36, 39));
    const walked = k.spline(t, [[0, 0], [16, 16], [20, 18.2], [36, 18.2], [40, 20], [60, 40]]), S = [sh * -74, sh * -46];
    k.bg(k.mix(bg, soft, .5)); for (let r = 14; r > 0; r--) { k.circle(0, 0, 90 + r * 92, r % 2 ? k.mix(bg, bg2, .75) : k.mix(bg, soft, .75)); }
    k.range(44, i => { const a = i / 44 * k.TAU; k.line([[k.cos(a) * 190, k.sin(a) * 190], [k.cos(a) * 1400, k.sin(a) * 1400]], k.a(mid, .1), 3); });
    g.fillStyle = k.speck(k.a(mid, .22), .1); g.fillRect(k.L, k.T, k.W, k.H);
    k.range(12, i => { const a = i / 12 * k.TAU; k.at(k.sin(a) * 432, -k.cos(a) * 432, a, 1, () => k.box(-13, -36, 26, i % 3 ? 44 : 78, i ? mid : pop, 5)); }); // the square is a clock too
    // fountain
    k.circle(S[0] * .4, S[1] * .4, 176, k.a(deep, .16)); k.circle(0, 0, 172, pale); k.circle(0, 0, 172, k.grain(k.a(mid, .5), 10, 10, 190, 190)); k.circle(0, 0, 146, mid); k.circle(0, 0, 146, k.rad(0, 0, 10, 146, k.mix(mid, pale, .7), mid));
    k.clip(c => c.arc(0, 0, 146, 0, k.TAU), () => k.range(6, i => { const u = k.loop(t, 4.2, i / 6); k.circle(0, 0, 20 + 134 * u, null, k.a(pale, .75 * (1 - u)), 5); })); k.range(14, i => { const a = i / 14 * k.TAU, u = k.loop(t, .9, k.rand(i)), r = 14 + 62 * u; k.circle(k.cos(a) * r, k.sin(a) * r, 7 * (1 - u * .5), pale); }); k.circle(0, 0, 26, k.mix(mid, deep, .4)); k.circle(-3, -4, 17, pale);
    // people seen from above
    const cols = [pop, mid, '#D9A227', deep, '#7FB7A6', '#B65B7A', pale, '#5B86C9'];
    k.range(17, i => {
      const a0 = k.rand(i) * k.TAU, off = (k.rand(i + 30) - .5) * 2 * 520, own = .7 + k.rand(i + 60) * .7, u = walked * 46 * own - 900 - k.rand(i + 90) * 500 + (i % 3) * 420, dir = i % 2 ? 1 : -1, sg = off >= 0 ? 1 : -1, off2 = sg * (215 + k.abs(off) * .75), h = a0, x = k.cos(h) * u * dir - k.sin(h) * off2, y = k.sin(h) * u * dir + k.cos(h) * off2, st = k.sin(u / 26) * (1 - hush), c = cols[i % 8], hat = i % 4 === 1, z = i % 6 === 5 ? .7 : 1;
      k.at(x + S[0] * z, y + S[1] * z, h + (dir < 0 ? k.PI : 0), z, () => k.oval(0, 0, 26, 42, 0, k.a(deep, .24)));
      k.at(x, y, h + (dir < 0 ? k.PI : 0), z, () => {
        for (const s of [-1, 1]) k.oval(st * s * 26 + 6, s * 15, 17, 9, 0, deep); for (const s of [-1, 1]) k.oval(-st * s * 17 + 4, s * 38, 14, 10, 0, k.dark(c, .18)); k.oval(0, 0, 23, 42, 0, c); k.oval(0, 0, 23, 42, 0, k.grain(k.a(k.dark(c, .4), .7), 4, 0, -26, 20));
        const up = hush * 13; if (hat) { k.circle(2 - up, 0, 31, k.mix(soft, pop, .15)); k.circle(2 - up, 0, 17, k.mix(soft, deep, .2)); if (hush > .4) k.oval(24, 0, 6, 13, 0, '#E0A57F'); } else { k.circle(4, 0, 18, ['#3A2622', '#B5482A', '#1E1A26', '#C9CED6'][i % 4]); if (up > 1) k.oval(4 + up * .75, 0, 4 + up * .75, 13, 0, ['#E0A57F', '#8A5A3E', '#F0C3A3'][i % 3]); }
      });
    });
    // twelve pigeons, twelve strokes of the bell
    k.range(12, i => { const a = i / 12 * k.TAU, s = 18.5 + i * 1.35, u = k.seg(t, s, s + 2.4, 'out'), back = k.seg(t, 40 + i * .5, 46 + i * .6), r = 300 + 330 * (u - back), aa = a + (u * 1.5 + back * 1.2) + (u > 0 && back < 1 ? (t - s) * .07 : 0) * (1 - back), x = k.sin(aa) * r, y = -k.cos(aa) * r, fly = u * (1 - back), fl = k.sin(t * 19 + i) * fly; k.at(x + S[0] * .3 - 70 * fly, y + S[1] * .3 + 80 * fly, aa, 1, () => k.oval(0, 0, 9 + 22 * fly, 13, 0, k.a(deep, .2))); k.at(x, y, aa + fly * 1.2, 1 + fly * .55, () => { for (const s2 of [-1, 1]) k.blob([[s2 * 4, -7], [s2 * (12 + 27 * fly), -3 + 9 * fl], [s2 * (8 + 14 * fly), 13]], k.mix(mid, pale, .55)); k.blob([[0, -20], [8, -3], [4, 22], [-4, 22], [-8, -3]], k.mix(mid, pale, .3)); k.circle(0, -17, 6, deep); }); });
    k.range(12, i => { const u = (t - 18.5 - i * 1.35) / 2.2; if (u > 0 && u < 1) k.circle(0, 0, 180 + 1100 * u, null, k.a(pop, .22 * (1 - u)), 10); });
  },
};
