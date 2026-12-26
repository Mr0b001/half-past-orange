export default {
  uk: 'Загадала те саме, що й торік. Працює ж',
  en: 'Same wish as last year. It works, after all',
  draw(g, t, k) { // Hanna and Jozef, seen from the street
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wall = k.mix(k.mix(mid, '#8E6A7A', .3), bg, .4), hit = 11, wish = k.pulse(t, 13, 22, 1), ask = k.pulse(t, 23.5, 30, .8), tell = k.pulse(t, 31, 38, 1), laugh = k.pulse(t, 38, 46, 1), kiss = k.pulse(t, 47, 53, 1.3), dark = k.seg(t, 55.4, 56);
    k.bg(wall); for (let j = -9; j < 10; j++) for (let i = -7; i < 8; i++) if (k.rand(i * 9 + j) > .55) k.box(i * 170 + (j % 2) * 85, j * 112, 150, 92, k.a(k.rand(i + j * 7) > .5 ? deep : soft, .09), 8);
    k.box(-520, -470, 1040, 860, k.mix(wall, deep, .45), 12); const room = k.mix(k.mix(glow, '#C97A4A', .45), k.mix(bg2, deep, .3), .22 + .72 * dark); k.box(-490, -442, 980, 806, room); k.box(-490, -442, 980, 806, k.rad(60, -240, 40, 700, k.a(pale, .3 * (1 - dark)), k.a(deep, .4)));
    k.box(-370, -330, 200, 150, k.mix(room, deep, .3), 6); k.box(-354, -314, 168, 118, k.mix(room, mid, .4)); k.clip([[-354, -314], [-186, -314], [-186, -196], [-354, -196]], () => { const f = (x, y, r, c, h) => { k.blob([[x - r * 1.9, -180], [x - r * 1.3, y + r * 1.2], [x, y + r * .7], [x + r * 1.3, y + r * 1.2], [x + r * 1.9, -180]], c); k.circle(x, y - 3, r * 1.12, h); k.oval(x, y + 3, r * .86, r, 0, k.mix(room, pale, .45)); }; f(-248, -254, 21, k.mix(room, deep, .55), k.mix(room, deep, .7)); f(-298, -246, 20, k.mix(room, pale, .7), k.mix(room, '#8E3B2A', .5)); k.poly([[-326, -262], [-298, -274], [-272, -262], [-270, -200], [-330, -190]], k.a(pale, .22)); }); // their wedding, framed
    k.clock(330, -300, 58, { face: k.mix(pale, room, .35), rim: deep });
    const br = 3 * k.osc(t, 4.4), nearH = 40 * k.max(tell, kiss * 1.2), nearJ = 30 * k.max(ask, tell), sh = laugh * 5 * k.sin(t * 13), track = k.keys(t, [[0, -.5], [hit - .4, -.4], [hit + 1, .75], [13, .7], [15, 0]]);
    k.clip([[-490, -442], [490, -442], [490, 364], [-490, 364]], () => {
      // Jozef peeks while she is wishing; he always does
      const jl = k.keys(t, [[0, -.3], [hit, -.3], [hit + 1, .6], [13, .5], [14.4, -.95], [30, -.95], [31, -.5], [47, -.5], [48, -.9], [54, -.9]]);
      k.face(200 - nearJ, -46 + br + sh * .6, 162, { look: k.cast.jozef, view: 'front', turn: k.lerp(-.1, -.62, k.max(k.seg(t, 14, 15.4), 0)), tilt: -.09 - .08 * ask - .12 * kiss, gaze: [jl, t < 14 ? -.6 : .12], eyes: k.blink(t, 4) * (1 - kiss * .95) * (1 - .4 * laugh), mouth: ask > .4 && t < 28 ? (k.wob(t, 2, 4) > 0 ? 'open' : .3) : laugh > .4 ? 'open' : k.lerp(.35, .8, k.seg(t, 36, 38)), brow: .3 + .6 * ask, amb: .08 + .5 * dark });
      k.face(-150 + nearH, -10 - br - sh, 158, { look: k.cast.hanna, view: 'front', turn: k.keys(t, [[0, .1], [22, .1], [24, .55], [30, .55], [32, .75], [38, .7], [40, .3], [46, .3], [47.5, .85], [53, .8], [55, .3]]), tilt: .07 + .1 * tell + .16 * kiss, gaze: [t < 15 ? track : .7, t < 14 ? -.6 : .1], eyes: k.blink(t, 1) * (1 - wish) * (1 - .5 * laugh) * (1 - kiss), mouth: tell > .4 ? (k.wob(t, 8, 5) > 0 ? 'open' : .2) : kiss > .5 ? 'o' : laugh > .4 ? 'open' : k.lerp(.2, .75, k.seg(t, 19, 22)), brow: .2 + .4 * k.pulse(t, hit, 13, .4), amb: .08 + .5 * dark });
      const cup = k.pulse(t, 30.6, 38.4, 1); if (cup > 0) k.hand(...k.arc([-300, 640], [-118, 214], cup, 50), 205, { rot: -.95 - .5 * (1 - cup), curl: [.1, .16, .18, .22, .3], skin: k.cast.hanna.skin, sleeve: k.cast.hanna.topC, amb: .1 });
      if (dark > 0) k.box(-490, -442, 980, 806, k.a(k.mix(bg, deep, .3), .6 * dark)); });
    // the pane holds the last star: reflected first over him, then over her
    const u = (t - hit) / 1.7; if (u > 0 && u < 1.9) { const q = k.min(1, u), a = k.max(0, q - .5), p = v => [430 - 860 * v, -400 + 210 * v], f = k.clamp((1.9 - u) / .9); k.tube([p(a), p((a + q) / 2), p(q)], [0, 8, 15], k.a('#FFFFFF', f)); k.glow(...p(q), 190, pale, f); }
    k.poly([[-430, -442], [-290, -442], [-460, 364], [-490, 364], [-490, -200]], k.a(pale, .07)); k.poly([[230, -442], [290, -442], [90, 364], [30, 364]], k.a(pale, .05)); k.range(18, i => k.circle(-470 + 940 * k.rand(i), -430 + 300 * k.rand(i + 30), 2.4, k.a(pale, .35 + .3 * k.osc(t, 3, i * .3))));
    k.box(-10, -442, 0, 806, deep); k.box(-560, 364, 1120, 44, k.mix(wall, soft, .3), 8); k.box(-560, 400, 1120, 14, k.a(deep, .4));
    // geraniums, a net curtain that wants to hear too
    k.range(3, i => { const x = -400 + i * 110; k.box(x - 40, 300, 80, 70, k.mix('#B5603A', bg, .25), [4, 4, 16, 16]); k.range(7, j => { const a = -2.7 + j * .37, l = 60 + 30 * k.rand(i * 7 + j), X = x + k.cos(a) * l + 3 * k.wob(t, i + j, .8), Yy = 300 + k.sin(a) * l; k.line([[x, 304], [X, Yy]], k.mix('#3E8F6B', bg, .3), 5); k.circle(X, Yy, 15, j % 3 ? k.mix('#3E8F6B', bg, .25) : k.mix(pop, bg, .1)); }); });
    const cb = 20 * k.wob(t, 3, .5); k.poly(k.curve([[490, -442], [360 + cb * .3, -300], [420 + cb, -60], [390 + cb, 180], [440 + cb, 364]], 8).concat([[490, 364]]), k.a(pale, .16)); k.glow(0, 40, 700, glow, .28 * (1 - dark)); k.vignette(deep, .6);
  },
};
