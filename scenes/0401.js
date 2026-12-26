export default {
  uk: 'На обрії хтось стирає зорі знизу догори',
  en: 'Someone is rubbing out the stars from the bottom up',
  draw(g, t, k) { // wide: the bank of fog is still far away
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = 20, up = k.spline(t, [[0, 0], [12, 40], [26, 135], [40, 260], [52, 385], [60, 440]]), near = k.seg(t, 30, 60, 'in2');
    k.bg(k.dark(bg, .28), bg, k.mix(bg2, bg, .4)); k.stars({ n: 170, y1: H }); k.moon(-210, -300, 66);
    k.box(k.L, H, k.W, k.B, k.lin(0, H, 0, 420, k.mix(bg, mid, .3), k.dark(bg, .35)));
    k.range(46, i => { const u = i / 46, y = H + 8 + u * u * 430, w = 30 + 130 * u * k.rand(i, .4, 1), x = -210 + 26 * k.wob(t, i, .8) + (k.rand(i) - .5) * 120 * u; k.box(x - w / 2, y, w, 3 + 9 * u, k.a(pale, (.75 - .35 * u) * (1 - .8 * near)), 4); });
    k.range(16, i => { const y = H + 30 + i * 28, x = (i * 397 % 1700) - 850 + 18 * k.osc(t, 6 + i % 3, i * .2); k.box(x, y, 90 + i * 9, 4, k.a(mid, .35), 2); });
    // the fog: three banks with billowed tops, stippled towards the water
    const bank = (dy, c, s, sp) => { const p = [[k.L - 60, H + 14, 1]], y0 = H - up * dy; for (let i = 0; i <= 18; i++) p.push([k.L - 60 + i * (k.W + 120) / 18, y0 - up * .075 * k.wob(t * .16 + s, i, sp) - up * .045 * k.sin(i * 1.9 + s)]); p.push([k.R + 60, H + 14, 1]); k.blob(p, k.lin(0, y0 - up * .13, 0, y0 + up * .22, k.a(c, .15), c)); k.blob(p, k.grain(k.a(k.mix(soft, bg2, .3), .4), 0, y0 - up * .12, 0, H + 60)); };
    bank(1, k.mix(bg2, mid, .35), 1, 1); 
    // boat, seen from behind, lamp on the stern
    const d = k.spline(t, [[0, 0], [10, .3], [30, .72], [60, 1]]), s = k.lerp(1.7, .3, d), bx = k.lerp(150, 40, d), by = k.lerp(210, H + 14, d), inF = k.seg(t, 27, 41), bob = k.osc(t, 2.6) * 5 * s;
    k.alpha(1 - inF, () => { k.range(6, i => { const q = i / 5; k.line([[bx - (20 + 60 * q) * s, by + (20 + 90 * q) * s], [bx - (70 + 170 * q) * s, by + (34 + 110 * q) * s]], k.a(pale, .4 * (1 - q)), 5 * s); k.line([[bx + (20 + 60 * q) * s, by + (20 + 90 * q) * s], [bx + (70 + 170 * q) * s, by + (34 + 110 * q) * s]], k.a(pale, .4 * (1 - q)), 5 * s); }); k.at(bx, by + bob, .03 * k.osc(t, 3.4), s, () => { k.line([[0, -40], [0, -165]], deep, 6); k.line([[0, -150], [46, -44]], deep, 3); k.blob([[-74, -34, 1], [74, -34, 1], [58, 26], [0, 38], [-58, 26]], k.mix(deep, pop, .35)); k.box(-34, -92, 68, 60, k.mix(deep, mid, .5), 6); k.box(-20, -80, 40, 26, glow, 3); k.box(-76, -42, 152, 12, k.mix(pale, bg, .3), 4); }); });
    const la = 1 - k.seg(t, 40, 47); k.glow(bx, by - 150 * s + bob, 150 * s + 50 + 90 * inF, glow, (.75 + .1 * k.osc(t, 1.3)) * la); k.circle(bx, by - 165 * s + bob, 9 * s * la, glow);
    bank(.6, k.mix(bg2, mid, .6), 5, 1.4); bank(.3, k.mix(mid, soft, .35), 9, 1.8); g.fillStyle = k.grain(k.a(soft, .85), 0, H + 330 - 240 * near, 0, H - 20); k.alpha(near, () => k.box(k.L, H, k.W, 360, k.grain(k.mix(mid, soft, .4), 0, H + 90 + 250 * near, 0, H - 40)));
    { const c = k.mix(mid, soft, .35), h = 24 + up * .5; k.box(k.L, H - 1, k.W, h, k.lin(0, H, 0, H + h, c, [.4, k.a(c, .55)], k.a(c, 0))); k.range(9, i => { const w = 150 + 90 * k.rand(i), q = k.lerp(k.L, k.R, i / 8) + 40 * k.osc(t, 13 + i, i * .2); k.at(q, H + h * .3, 0, [1, .22], () => k.circle(0, 0, w, k.rad(0, 0, 0, w, k.a(c, .7 * k.min(1, up / 120)), k.a(c, 0)))); }); }
    // the breakwater: near, dark, already ours
    const q = [[k.L - 10, 372, 1], [-560, 352], [-380, 372], [-150, 384], [120, 330], [260, 322], [470, 300], [700, 318], [k.R + 10, 290, 1], [k.R + 10, k.B + 10, 1], [k.L - 10, k.B + 10, 1]]; k.blob(q, deep); k.range(13, i => { const x = -80 + i * 92, y = 372 + (i % 3) * 36 - i * 4; k.blob([[x - 70, y + 60], [x - 50, y - 10], [x + 10, y - 26], [x + 66, y + 8], [x + 60, y + 70]], k.mix(deep, bg, .22 + .16 * (i % 3))); });
    const sh = k.tall ? -70 : 0; k.at(95 + sh, 0, 0, 1, () => { k.box(262, 190, 74, 150, k.mix(deep, pop, .28), [20, 20, 6, 6]); k.box(262, 190, 74, 150, k.grain(deep, 280, 200, 350, 330), [20, 20, 6, 6]); k.box(246, 176, 106, 26, k.mix(deep, pop, .4), 12); k.tube([[256, 290], [300, 306], [346, 284], [350, 330], [420, 380], [470, 470]], 15, k.mix(soft, deep, .25)); k.tube([[256, 268], [300, 284], [344, 264]], 15, k.mix(soft, deep, .15)); });
    const wake = k.keys(t, [[43, 0], [44.5, 1]]), look = k.seg(t, 49, 50), hop = k.pulse(t, 53, 54.2, .5), gx = 395 + sh, gy = 178 - hop * 16, wh = k.mix(pale, bg2, .2);
    k.at(gx, gy, 0, 1, () => { k.line([[-6, -16], [-8, 0]], '#C96F4A', 4); k.line([[8, -16], [8, 0]], '#C96F4A', 4); const b = 1 + .02 * k.osc(t, 3); k.blob([[-74, -34, 1], [-30, -58 * b], [20, -62 * b], [40, -36], [14, -12], [-26, -12]], wh); k.blob([[-86, -38, 1], [-34, -56 * b], [10, -50], [-14, -26]], k.mix(mid, deep, .25)); const hx = k.lerp(4, 40, wake), hy = k.lerp(-62, -92, wake), f = k.lerp(-1, k.lerp(1, -1, look), wake) || .01; if (wake > .2) k.tube([[26, -46], [hx - 4, hy + 8]], [36, 26], wh); k.circle(hx, hy, 19, wh); k.poly([[hx + f * 14, hy - 6], [hx + f * 40, hy + 3], [hx + f * 14, hy + 8]], '#E0A23C'); k.circle(hx + f * 7, hy - 4, 3 * wake + .8, deep); });
    k.vignette(deep, .45);
  },
};
