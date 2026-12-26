export default {
  uk: 'Дев’ять ударів, дев’ять дітей, один торгується',
  en: 'Nine strokes, nine children, one still bargaining',
  draw(g, t, k) { // the round square at nine
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, hit = i => 2.5 + i * 3.3, cam = k.seg(t, 29.8, 35) * (1 - k.seg(t, 55.4, 59.4)), Z = 1 + 3.1 * cam, px = k.px;
    k.at(k.lerp(322, 0, cam) - Z * 322, k.lerp(-205, -20, cam) + Z * 205, 0, Z, () => {
    k.bg(k.mix(deep, bg, .5), bg, k.mix(bg2, pop, .25)); k.stars({ n: 70, y1: -100 }); k.moon(-330, k.tall ? -640 : -400, 46);
    k.range(9, i => { const x = -900 + i * 210, h = 150 + k.rand(i) * 170; k.box(x, 200 - h, 214, h + 100, k.mix(bg, mid, .35)); });
    k.box(k.L, 330, k.W, k.B, k.mix(mid, deep, .35)); for (let i = 0; i < 6; i++) k.oval(0, 560, 560 + i * 170, 130 + i * 48, 0, null, k.a(soft, .13), 5);
    // the tower
    const sw = [0, 1, 2, 3, 4, 5, 6, 7, 8].reduce((s, i) => (t > hit(i) ? s + Math.exp(-(t - hit(i)) * 1.1) * k.sin((t - hit(i)) * 9) : s), 0), wall = k.mix(bg2, soft, .22);
    k.poly([[-128, -330], [0, -560], [128, -330]], k.mix(pop, deep, .35)); k.poly([[-128, -330], [0, -560], [128, -330]], k.grain(deep, 0, -430, 120, -330)); k.line([[0, -560], [0, -610]], deep, 6);
    k.box(-112, -340, 224, 690, wall); k.box(-112, -340, 224, 690, k.grain(k.a(deep, .75), -20, 0, 190, 60)); k.box(-126, -100, 252, 20, k.dark(wall, .2)); k.box(-126, -344, 252, 18, k.dark(wall, .2));
    k.blob([[-46, 350, 1], [-46, 230], [0, 170], [46, 230], [46, 350, 1]], deep); k.box(-50, -72, 100, 128, k.dark(mid, .3), [50, 50, 0, 0]);
    k.at(0, -62, .22 * sw, 1, () => { k.blob([[-14, 6, 1], [-28, 50], [-42, 84, 1], [42, 84, 1], [28, 50], [14, 6, 1]], k.mix(glow, mid, .25)); k.circle(-sw * 16, 88, 9, deep); });
    k.glow(0, -215, 230, glow, .5); k.clock(0, -215, 92, { face: k.mix(pale, glow, .35), rim: deep });
    for (let i = 0; i < 9; i++) { const u = (t - hit(i)) / 3; if (u > 0 && u < 1) k.circle(0, -10, 60 + 760 * u, null, k.a(glow, .28 * (1 - u) ** 1.5), 9 * (1 - u) + 2); }
    k.range(7, i => { const u = k.clamp((t - 2.7 - i * .12) / 6); if (u < 1) k.bird((i % 2 ? 1 : -1) * (110 + 620 * u * (.6 + .4 * k.rand(i))) , -350 - 180 * k.sin(u * 2) - i * 12 * u, 34, { pose: u > 0 ? 'fly' : 'perch', face: i % 2 ? 1 : -1, flap: t * 4 + i * .3, color: pale }); });
    // two houses with nine nurseries
    const house = (x, w, y, c, rf, s) => { k.poly([[x - 16, y], [x + w * .5, y - 150], [x + w + 16, y]], rf); k.poly([[x - 16, y], [x + w * .5, y - 150], [x + w + 16, y]], k.grain(deep, x + w * .5, y - 110, x + w * .5 + s * 170, y)); k.box(x, y, w, 370 - y, c); k.box(x, y, w, 370 - y, k.grain(k.a(deep, .7), x + w * .5, y, x + w * .5 + s * 260, y + 340)); };
    house(-880, 340, -60, k.mix(bg2, mid, .3), k.mix(mid, pop, .2), 1); house(540, 340, -90, k.mix(bg2, mid, .4), k.mix(mid, pop, .2), -1);
    house(-490, 335, -150, k.mix(pop, bg, .5), k.mix(deep, pop, .25), 1); house(155, 335, -150, k.mix(soft, bg, .45), k.mix(mid, pop, .3), 1); k.range(5, j => k.range(12, i => { const y = -286 + j * 30, h = (y + 300) * 1.17; const x = 322 + (i - 5.5) * 32 + (j % 2) * 16; if (k.abs(x - 322) < h - 14) k.line([[x - 13, y], [x, y + 9], [x + 13, y]], k.a(deep, .3), 2.4); }));
    const W = [[-450, -110], [-300, -110], [-450, 60], [-300, 60], [195, -110], [345, -110], [195, 60], [345, 60]], sty = ['mop', 'braids', 'curly', 'short', 'pony', 'afro', 'bob', 'short'], cl = [pop, glow, '#5AC2B4', pale, '#5AC2B4', pop, pale, glow];
    const win = (x, y, w, h, on, f, torch = 0) => { k.box(x - 7, y - 7, w + 14, h + 14, k.mix(deep, mid, .4), 8); k.box(x, y, w, h, k.mix(k.mix(deep, mid, .7), glow, on), 4); k.clip([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], () => f && f()); k.box(x + w / 2 - 2.5, y, 5, h, k.mix(deep, mid, .4)); k.box(x - 12, y + h + 5, w + 24, 9, k.mix(soft, mid, .5), 3); if (on > .02) k.glow(x + w / 2, y + h / 2, 150, glow, .33 * on); };
    W.forEach(([x, y], i) => { const on = 1 - k.seg(t, hit(i) + .1, hit(i) + .5), j = k.abs(k.sin(t * (3 + i % 3) + i)) * (i % 3 ? 8 : 26); win(x, y, 108, 126, on, () => k.alpha(on, () => k.person(x + 54, y + 200 - j, 220, { view: 'front', look: { kid: 1, style: sty[i], topC: cl[i], hair: ['#3A2622', '#7A3E22', '#2A1D1A', '#C98F5A'][i % 4], skin: ['#E8B48E', '#8A5A3E', '#F0C3A3'][i % 3] }, hands: i % 3 ? null || [[.12, -.42], [-.12, -.42]] : [[.2, -.95], [-.2, -.95]], mouth: 'open', turn: k.osc(t, 3, i * .2), amb: .1, seed: i }))); });
    // the ninth, under the roof
    const L9 = k.max(1 - k.seg(t, hit(8) + .1, hit(8) + .5), k.pulse(t, 41.5, 52, .4)), tor = k.max(k.seg(t, 34.4, 34.7) * (1 - k.seg(t, 40.9, 41.1)), k.seg(t, 54.2, 54.5)), tent = k.max(k.anti(t, 33, 34.6) * (1 - k.seg(t, 41, 41.7)), k.anti(t, 52.8, 54.4)), X = 322, Y = -205, plead = k.pulse(t, 42.5, 50, .8), sink = k.max(k.seg(t, 29.2, 30.2), 0) * (1 - k.anti(t, 41.2, 42.3)) + k.anti(t, 50.2, 51.4);
    k.px = px * Z; k.circle(X, Y, 66, k.mix(deep, mid, .4)); k.circle(X, Y, 57, k.mix(k.mix(deep, mid, .7), glow, L9)); if (L9 > .02) k.glow(X, Y, 170, glow, .4 * L9);
    k.clip(c => c.arc(X, Y, 57, 0, k.TAU), () => { const dim = 1 - L9, wl = k.mix(k.mix(glow, pop, .16), k.mix(deep, mid, .5), dim * .92), par = k.anti(t, 41.3, 42.8, .02) - k.seg(t, 49.6, 51.4), wd = k.mix(k.mix(pop, deep, .45), deep, dim * .6);
      k.box(X - 60, Y - 60, 120, 120, wl); k.range(7, i => k.box(X - 58 + i * 18, Y - 60, 1.6, 120, k.a(deep, .1))); k.poly([[X - 62, Y - 16], [X - 5, Y - 62], [X + 5, Y - 62], [X - 62, Y - 6]], wd); k.poly([[X + 62, Y - 16], [X + 5, Y - 62], [X - 5, Y - 62], [X + 62, Y - 6]], wd);
      k.at(X - 38, Y - 13, .06, 1, () => { k.box(-9, -7, 18, 14, k.mix(pale, wl, .25 + .4 * dim), 1); k.poly([[-6, 4], [-1, -3], [2, 1], [4, -1], [7, 4]], k.mix('#5AC2B4', deep, .7 * dim)); }); // a drawing on the wall
      k.box(X + 26, Y - 26, 30, 80, k.mix(k.mix(pale, glow, .4), k.dark(wl, .25), k.max(dim, 1 - par)), [3, 3, 0, 0]); if (par > .02) k.person(X + 72 - 42 * par, Y + 74, 138, { look: { style: 'bun', topC: '#5AC2B4', hair: '#3A2622' }, face: -1, hands: [[.17, -.6 + .012 * k.osc(t, .8)], [.13, -.56]], tilt: .16 + .1 * k.pulse(t, 45, 48.4, .5), brow: .3, mouth: t > 48.6 ? .7 : t > 45.4 && t < 46.6 ? 'o' : .1, amb: .1 + .5 * dim });
      k.box(X - 52, Y + 8, 12, 50, wd, [5, 5, 0, 0]); k.oval(X - 26, Y + 30, 20, 10, -.1, k.mix(pale, mid, .3 + .5 * dim)); // bed
      if (sink < .97) k.person(X - 12, Y + 88 + 74 * sink + 1.4 * k.abs(k.sin(t * 7)) * plead, 112, { view: 'front', look: { kid: 1, style: 'mop', topC: pop, skin: '#E8B48E', hair: '#7A3E22' }, turn: .75 * k.seg(t, 41.8, 42.8), gaze: [.8 * plead, -.4 * plead], hands: [[k.lerp(.15, .028, plead), k.lerp(-.44, -.6, plead)], [k.lerp(-.15, -.012, plead), k.lerp(-.44, -.6, plead)]], mouth: plead > .5 ? (t % .9 < .5 ? 'o' : .1) : .8, brow: .9, seed: 9, amb: .1 + .5 * dim });
      const bl = k.mix('#5A7FB8', deep, .25 + .45 * dim), H = 74 * tent + 2 * k.osc(t, 1.7) * tent, q = [[X - 64, Y + 62, 1], [X - 58, Y + 36], [X - 34, Y + 36 - H * .55], [X - 8, Y + 38 - H], [X + 20, Y + 36 - H * .62], [X + 44, Y + 40], [X + 64, Y + 46], [X + 64, Y + 62, 1]];
      k.blob(q, bl); k.blob(q, k.grain(k.a(deep, .7), X, Y + 20, X + 50, Y + 60)); if (tor > 0) k.clip(q, () => { const wx2 = X - 8 + 5 * k.wob(t, 3, .7); k.circle(wx2, Y + 22, 54, k.rad(wx2, Y + 22, 2, 54, k.a(glow, tor), k.a(k.mix(glow, pop, .35), .75 * tor), k.a(pop, 0))); k.blob([[X - 26, Y + 62], [X - 24, Y + 34], [X - 14, Y + 28], [X - 18, Y + 16], [X - 9, Y + 8], [X, Y + 16], [X - 4, Y + 28], [X + 8, Y + 36], [X + 10, Y + 62]], k.a(deep, .5 * tor)); k.poly([[X + 8, Y + 44], [X + 30, Y + 36], [X + 32, Y + 46], [X + 10, Y + 53]], k.a(deep, .55 * tor)); }, true);
      k.range(3, i => k.line([[X - 40 + i * 24, Y + 58], [X - 36 + i * 22, Y + 42 - H * .2]], k.a(deep, .28), 1.4)); });
    k.circle(X, Y, 61, null, k.mix(soft, mid, .45), 7); k.box(X - 1.6, Y - 57, 3.2, 114, k.mix(deep, mid, .45)); k.box(X - 57, Y - 32, 114, 3, k.mix(deep, mid, .45)); if (tor > 0) k.glow(X, Y + 14, 120, glow, .4 * tor);
    k.px = px;
    // late walkers and the lamp
    const wx = -900 + t * 31; k.person(wx, 430, 185, { pose: 'walk', dist: wx, look: { top: 'longcoat', topC: mid, hat: 'brim', hatC: deep } }); k.beast(wx + 95, 432, 50, { pose: 'walk', dist: wx, look: { kind: 'dog', color: pale } }); });
    k.vignette(deep, .5);
  },
};
