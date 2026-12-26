export default {
  uk: 'Комар теж вечеряє о сьомій',
  en: 'The mosquito also dines at seven',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; k.bg(k.mix(mid, bg, .5), bg, bg2); k.range(9, i => k.circle(-780 + i * 210, -300 + 330 * k.rand(i), 60 + 60 * k.rand(i + 5), k.a([glow, pop, soft][i % 3], .13 + .04 * k.osc(t, 5 + i % 3, i * .2))));
    const hit = 40.4, q = t > hit ? Math.exp(-(t - hit) * 1.7) * k.sin((t - hit) * 13) : 0, Y = 150 + 9 * q + 4 * k.osc(t, 5), skin = k.mix('#E0A57F', k.P.ambC, .14), sd = k.mix('#B8674F', mid, .3);
    // forearm: a landscape
    const arm = [[k.L - 60, Y + 60], [-500, Y + 18], [-150, Y - 6], [200, Y + 8], [560, Y + 46], [k.R + 60, Y + 30], [k.R + 60, k.B + 60, 1], [k.L - 60, k.B + 60, 1]]; k.blob(arm, skin); k.blob(arm, k.grain(k.a(sd, .9), 0, Y + 90, 60, Y + 480)); k.range(44, i => { const x = k.lerp(k.L, k.R, k.rand(i)), y = Y + 60 + 260 * k.rand(i + 50); k.line([[x, y], [x + 12, y - 16], [x + 30, y - 22 + 3 * k.wob(t, i, .7)]], k.a('#6B3B2E', .55), 3.5); }); k.range(17, i => { const x = -860 + i * 106, y = Y + 14 + ((x / 640) ** 2) * 26; k.line([[x, y], [x + 10, y - 26], [x + 34 + 4 * k.wob(t, i, .8), y - 42]], k.a('#6B3B2E', .7), 4); }); k.circle(330, Y + 170, 13, '#8A4B38'); k.circle(-420, Y + 210, 8, '#8A4B38');
    // goosebump where he drinks
    const bite = k.seg(t, 20, 38), itch = k.seg(t, 43, 50); k.oval(98, Y + 12, 50 + 40 * itch, 13 + 16 * itch, 0, k.mix(skin, '#E2606A', .4 * itch + .15 * bite)); 
    // mosquito path
    const M = k.spline(t, [[0, [760, -420]], [3, [330, -250]], [5, [-260, -330]], [7.5, [120, -120]], [9.5, [0, Y - 146]], [10.4, [0, Y - 128]]]), full = k.seg(t, 20, 38), esc = k.max(0, t - 39.7), E2 = k.spline(t, [[39.7, [0, Y - 128]], [41, [-330, -180]], [44, [-210, 10]], [47, [160, -190]], [50, [90, -60]], [53, [210, -210]], [56, [90, -262]], [60, [90, -262]]]), P = t < 39.7 ? (t < 10.4 ? M : [0, Y - 128 - 3 * k.osc(t, 5)]) : E2, air = 1 - k.seg(t, 9.4, 10) + k.seg(t, 39.35, 39.8), tilt = t < 9.8 ? .16 * k.sin(t * 2) : t > 39.7 ? .16 + .14 * k.sin(t * 3) : k.keys(t, [[16, 0], [19, .13], [37, .13], [38.6, 0]]);
    const bug = () => k.at(P[0], P[1], tilt, 1, () => {
      const leg = (a, b, c, d2) => k.line([a, [b[0], b[1] + 10 * air], k.lerp(c, [c[0] * .8 - 30, c[1] * .7 + 14 + d2], air)], deep, 5);
      leg([-14, 10], [-90, -70], [-150, 130], 6); leg([4, 12], [70, -56], [128, 130], 4); leg([-4, 14], [-46, -40], [-64, 134], 2);
      const ab = [[-22, -8], [-80, 6 + 10 * full], [-150, 34 + 14 * full], [-186, 50 + 10 * full]]; k.tube(ab, [26, 26 + 60 * full, 22 + 58 * full, 7], k.mix(k.mix(deep, mid, .3), '#C9303E', .85 * full)); k.range(5, i => k.oval(-60 - i * 24, 10 + i * 8 + 12 * full, 4, 12 + 24 * full * (1 - k.abs(i - 2) / 3), .3, k.a(pale, .4))); k.oval(-86, -8 - 8 * full, 20, 6, .3, k.a(pale, .35 + .3 * full));
      for (const s of [0, 1]) for (let j = 0; j < 4; j++) k.at(-8, -20, k.lerp(-.12 + s * .1, -1.1 + s * .5 + (j - 1.5) * .36 + .1 * k.sin(t * 21 + j * 2 + s), air), 1, () => { k.oval(-84, -6, 92, 21, 0, k.a(pale, .18)); k.line([[0, 0], [-160, -4]], k.a(deep, .12), 2); k.line([[-30, -2], [-140, -18]], k.a(deep, .09), 2); }); // beating wings are a blur
      k.oval(0, 0, 36, 28, .2, deep); k.oval(0, 0, 36, 28, .2, k.grain(k.a(mid, .9), 8, 6, -10, -28)); k.range(4, i => k.line([[-20 + i * 12, -24], [-24 + i * 12, -34]], deep, 3));
      // napkin, because he has manners
      const nap = k.seg(t, 12, 14) ; if (nap > 0) k.at(34, 16, .1 + .25 * air * k.sin(t * 11), nap, () => k.poly([[-12, -8], [20, -6], [28, 34], [0, 46], [-22, 28]], pale)); if (nap > 0) k.range(3, i => k.line([[34 - 14 + i * 13, 24], [34 - 16 + i * 15, 44]], k.a('#C9303E', nap * .8), 4));
      k.circle(46, 6, 21, deep); k.circle(54, 1, 11, pop); k.circle(57, -2, 4, pale); for (const s of [0, 1]) k.line([[52, -12], [72 + s * 12, -44 + s * 8], [96 + s * 12, -50 + s * 14 + 3 * k.osc(t, 1.1, s * .3)]], deep, 3); const st = k.keys(t, [[16, 0], [19.5, 1], [37.6, 1], [38.6, 0]]); k.line([[60, 18], [98 - 10 * (1 - st), k.lerp(66, 118, st)]], deep, 5); if (t < 19 && t > 10.5) { const r = k.sin(t * 9) * 7; k.line([[24, 20], [60, 40 + r], [82, 26 - r]], deep, 5); k.line([[24, 20], [56, 48 - r], [84, 34 + r]], deep, 5); }
    });
    if (air < 1) k.shadow(20, Y + 10, 190, 12, sd, .5 * (1 - air)); if (t < 39.9) bug();
    // the hand: first a shadow, then itself
    const sh = k.pulse(t, 25, 41, 8) ; if (sh > 0 && t < 41) k.clip(arm, () => { k.shadow(-60, Y + 40, 430 * sh, 100 * sh, deep, .6 * sh); }, true);
    const hw = k.keys(t, [[24, 0], [33, .62], [37, .6], [39.7, .42], [40.4, 1, 'in'], [44, 1], [47.5, .6], [60, .56]]), hr = k.keys(t, [[24, .8], [33, .62], [39.7, .86], [40.4, .07, 'in'], [44, .07], [47.5, .42], [60, .46]]) + .04 * k.sin(t * 2) * (1 - k.seg(t, 37, 39) + k.seg(t, 48, 50)), hx = k.lerp(-820, -262, hw), hy = k.lerp(-900, Y - 74 + (t > 40.4 && t < 44 ? 9 * q : 0), k.E.soft(hw)), lk = k.seg(t, 48, 50); if (t > 24) k.hand(hx, hy, 330, { rot: hr, side: 1, curl: [k.lerp(.2, .1, lk), .1 + .3 * lk + .05 * k.osc(t, 2.4), .1 + .3 * lk, .12 + .3 * lk, .16 + .3 * lk], skin: '#E0A57F', sleeve: pop, amb: .16 });
    if (t > 40.4 && t < 42.4) k.range(9, i => { const a = -k.PI * (.06 + .11 * i), u = (t - 40.4) / 2; k.line([[k.cos(a) * (240 + 200 * u), Y - 10 + k.sin(a) * (90 + 200 * u)], [k.cos(a) * (300 + 260 * u), Y - 10 + k.sin(a) * (130 + 250 * u)]], k.a(pale, 1 - u), 8); });
    if (t >= 39.9) bug(); k.vignette(deep, .4);
  },
};
