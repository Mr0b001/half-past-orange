export default {
  uk: 'Дракон захворів. Замість нього вийшов кіт',
  en: 'The dragon is unwell. The cat will read for him',
  draw(g, t, k) { // a puppet booth, three small spectators, an actor nobody invited
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, E = 178, red = '#B8375A', wood = '#8A5238';
    k.bg(k.mix(bg, mid, .3), bg2, bg); k.range(10, i => k.box(-1200 + i * 250, k.T, 118, k.H, k.a(mid, .22))); k.glow(0, -120, 900, glow, .45);
    k.at(0, k.tall ? -30 : 0, 0, k.tall ? .98 : 1.04, () => {
      // booth: roof, painted backdrop, side cloths
      const strikes = k.settle(t, 20.2, 1) * .4 + k.settle(t, 41, 1);
      k.box(-440, -390, 880, 600, k.lin(0, -390, 0, E, k.mix(bg, bg2, .5), k.mix(soft, glow, .35))); k.circle(236, -230, 62, k.mix(pale, glow, .5));
      k.blob([[-460, 40, 1], [-300, -40], [-60, 30], [180, -30], [460, 40, 1], [460, 220, 1], [-460, 220, 1]], k.mix(bg2, mid, .6)); k.line([[-380, 178], [-250, 96], [-300, 48], [-210, 6]], k.a(pale, .55), 15);
      // cardboard castle; falls flat when the actor needs the place
      const fall = k.seg(t, 40.2, 41, 'in2'); k.at(30, E, 1.52 * fall - .05 * k.settle(t, 41, 1), 1, () => { const c = k.mix(soft, pale, .35); for (const [x, w, h] of [[-112, 74, 210], [-40, 100, 140], [58, 66, 262]]) { const p = [[x, 0], [x, -h], [x + w * .2, -h], [x + w * .2, -h - 20], [x + w * .4, -h - 20], [x + w * .4, -h], [x + w * .6, -h], [x + w * .6, -h - 20], [x + w * .8, -h - 20], [x + w * .8, -h], [x + w, -h], [x + w, 0]]; k.poly(p.map(q => [q[0] + 7, q[1] + 3]), wood); k.poly(p, c); k.poly(p, k.grain(k.a(mid, .9), x + w * .3, -h, x + w * 1.4, 0)); k.box(x + w / 2 - 11, -h + 42, 22, 40, deep, [11, 11, 0, 0]); } k.box(-16, -66, 52, 66, wood, [26, 26, 0, 0]); k.poly([[50, -282], [91, -352], [132, -282]], pop); });
      // glove puppets: cone of cloth, wooden head, mitten arms
      const puppet = (x, up, tilt, o) => k.at(x, E + 8 + (1 - up) * 330, tilt, 1, () => { const b = [[-54, 60, 1], [-44, -60], [-24, -122], [24, -122], [44, -60], [54, 60, 1]]; const arm = ([ax, ay], s) => { k.tube([[s * 24, -104], [(s * 24 + ax) / 2 + s * 6, (ay - 104) / 2 + 10], [ax, ay]], [34, 32, 26], k.dark(o.c, s > 0 ? 0 : .14)); k.oval(ax, ay, 16, 14, 0, '#E8B48E'); }; arm(o.a[1], -1); k.blob(b, o.c); k.blob(b, k.grain(k.dark(o.c, .4), 10, -90, -60, 40)); k.line([[-42, -22], [0, -16], [42, -22]], o.c2, 9); if (o.held) o.held(); arm(o.a[0], 1);
        k.tube([[0, -112], [0, -134]], 24, '#C98F66'); k.oval(0, -174, 45, 50, 0, '#E8B48E'); k.oval(0, -174, 45, 50, 0, k.grain('#B5764E', 6, -190, -46, -130)); o.top(); k.circle(o.gx * 13, -160, 12, '#D9705E'); for (const s of [-1, 1]) { k.circle(s * 17 + o.gx * 9, -182, 5.5, deep); k.line([[s * 28 + o.gx * 9, -203 - o.fear * 3], [s * 10 + o.gx * 9, -201 - o.fear * 10]], deep, 5); } o.fear > .3 ? k.oval(o.gx * 10, -138, 8, 4 + 7 * o.fear, 0, '#6B1F2E') : k.line([[-14 + o.gx * 10, -144], [o.gx * 10, -136], [16 + o.gx * 10, -146]], '#6B1F2E', 5); });
      const pet = k.seg(t, 46.4, 48), st = pet * k.osc(t, 2.2), see = k.seg(t, 12, 12.6), calm = k.seg(t, 43, 45), fear = see * (1 - calm), shiver = fear * k.sin(t * 38) * .012, talk = (s) => (1 - see) * k.max(0, k.sin(t * 5 + s)) * k.max(0, k.sin(t * .9 + s)) * .09;
      // king ducks, then comes back with a sausage
      const duck = k.anti(t, 21.4, 22.4, .06, 0) * (1 - k.anti(t, 30, 31.4, .04, .08)), offer = k.anti(t, 31.6, 33.4) * (1 - k.seg(t, 37, 38.4)), eaten = k.seg(t, 34.8, 36.8);
      const king = () => puppet((t < 26 ? -300 : -170) + 62 * offer + 130 * pet, 1 - duck + talk(3) * .4, talk(3) + shiver + .1 * offer - .06 * fear, { c: '#6A4A9A', c2: glow, gx: 1, fear: fear * (1 - offer * .7), a: [[k.lerp(52, 112, offer) + pet * (74 + 14 * st), k.lerp(-64, -196, offer) - 140 * talk(3) - pet * (40 - 7 * st)], [k.lerp(-50, -58, fear), k.lerp(-60, -150, fear * (1 - offer))]], held: () => { if (t > 26 && eaten < 1) k.tube([[k.lerp(52, 112, offer), k.lerp(-70, -204, offer)], [k.lerp(76, 142, offer), k.lerp(-94, -232, offer)], [k.lerp(110, 118 + 72 * (1 - eaten), offer), k.lerp(-96, -236, offer)]], [22, 25, 20], '#B5483A'); }, top: () => { k.blob([[-46, -158], [-36, -122], [0, -100], [36, -122], [46, -158], [24, -140], [-20, -140]], pale); k.poly([[-42, -204], [-48, -250], [-22, -228], [0, -262], [22, -228], [48, -250], [42, -204]], '#F2C84B'); k.line([[-41, -207], [41, -207]], '#C98F2A', 7); } });
      // knight: brave until the sword is taken, later he strokes the monster
      const bat = 25, brave = k.anti(t, 17, 19.2) * (1 - k.seg(t, bat, bat + .3)), hurl = k.settle(t, bat, 1), kx = -110 + 34 * brave - 190 * k.seg(t, 26, 28.4, 'io') + 60 * pet; if (t < 26) king();
      const sword = () => { k.line([[0, 20], [0, -122]], '#D9B68A', 12); k.poly([[-6, -118], [6, -118], [0, -138]], '#D9B68A'); k.line([[-22, -6], [22, -6]], wood, 11); };
      const clap = k.pulse(t, 49, 57, .5) * (.5 + .5 * k.sin(t * 13)), hand = [k.lerp(56, 74, brave) - 34 * k.pulse(t, 49, 57, .5) - 16 * clap, k.lerp(-62, -108, brave) - 34 * k.pulse(t, 49, 57, .5)];
      puppet(kx, 1 + talk(0) * .5 - .12 * fear * (1 - brave), talk(0) + shiver - .13 * hurl + .12 * brave, { c: k.mix(pop, deep, .12), c2: pale, gx: 1, fear: fear * (1 - .5 * brave), a: [hand, [-50 + (34 + 32 * clap) * k.pulse(t, 49, 57, .5), -70 - 50 * fear * (1 - brave) - 26 * k.pulse(t, 49, 57, .5)]], held: () => { if (t < bat) k.at(hand[0], hand[1], .5 + .5 * brave + .06 * k.sin(t * 5) * brave, 1, sword); }, top: () => { k.blob([[-50, -176, 1], [-46, -218], [0, -240], [46, -218], [50, -176, 1], [30, -204], [-30, -204]], '#AEB6CC'); k.blob([[-50, -176, 1], [-46, -218], [0, -240], [46, -218], [50, -176, 1], [30, -204], [-30, -204]], k.grain('#5F6788', 10, -230, -46, -180)); k.tube([[0, -236], [-20, -274], [-56 - 10 * talk(0) * 9, -266]], [10, 20, 8], '#D9486A'); } });
      if (t >= 26) king();
      if (t >= bat) { const u = (t - bat) / 1.5; if (u < 1) k.at(-10 - 300 * u, 60 - 700 * u + 1050 * u * u, 1 - 11 * u, 1, sword); }
      // Kefir
      const wx = k.spline(t, [[8.5, 720], [10, 640], [13, 410], [16, 246], [17, 236], [60, 236]]), s = 208, sit = k.seg(t, 16.9, 17.2), loaf = k.seg(t, 40.6, 41), look = k.cast.kefir, bite = k.pulse(t, 34.6, 37, .3) * k.sin(t * 13) * .08;
      const lx = k.lerp(236, 196, k.seg(t, 40, 41, 'io'));
      k.clip([[-440, -400], [440, -400], [440, 200], [-440, 200]], () => {
      // one cat: walks in, sits down, later folds into a loaf
      const nap = k.seg(t, 45, 47), X = t < 30 ? wx : lx + 10 * k.seg(t, 40.3, 41.3), wag = k.keys(t, [[16.6, .06], [17.6, 0], [19, .16], [22, .2], [24.6, .28], [25.4, .05], [29, 0], [33, .1], [34.6, .24], [37, .2], [39, -.06], [40.6, 0]]);
      k.beast(X, E, s * (1 + .008 * k.osc(t, .35) * pet), { look, ...(t < 30 ? { pose: 'walk', to: 'sit', u: k.seg(t, 16.6, 17.5) } : { pose: 'sit', to: 'loaf', u: k.seg(t, 40.3, 41.3) }), dist: 720 - wx, face: -1, tilt: wag + bite + .06 * pet + .03 * st, eyes: k.blink(t) * (1 - .9 * k.pulse(t, 37, 38.6, .25)) * k.lerp(1, .1, nap) });
      const u = k.keys(t, [[24.4, 0], [24.8, .35, 'out2'], [25, 1, 'in2'], [25.7, 0]]); if (u > .01) k.tube([[lx - 58, E - 130], [lx - 60 - 60 * u, E - 60 - 90 * u], [lx - 62 - 146 * u, E - 12 - 98 * u]], [40, 32, 36], k.mix(look.color, k.ambC || deep, k.amb * .9)); });
      // front of the booth
      for (const s2 of [-1, 1]) { const q = [[s2 * 470, -400, 1], [s2 * 330, -400, 1], [s2 * (352 + 5 * k.osc(t, 5)), -160], [s2 * 428, -10], [s2 * 470, 20, 1]]; k.blob(q, red); k.blob(q, k.grain(k.a(deep, .8), s2 * 350, -200, s2 * 470, 0)); for (const u of [.3, .62]) k.line([[s2 * (340 + 120 * u), -390], [s2 * (366 + 92 * u), -160], [s2 * (436 + 24 * u), -10]], k.dark(red, .2), 6); k.line([[s2 * 418, -22], [s2 * 474, -6]], glow, 12); k.box(s2 > 0 ? 440 : -476, -420, 36, 1300, wood, 4); }
      k.box(-490, E, 980, 26, '#B0764F', 6); k.box(-490, E + 20, 980, 10, wood); k.range(12, i => k.box(-476 + i * 79.4, E + 30, 80, 800, i % 2 ? pale : red)); k.box(-476, E + 30, 953, 800, k.grain(k.a(deep, .85), 0, E + 60, 60, E + 380));
      const sc = i => -490 + i * 98; k.range(10, i => k.blob([[sc(i), -440, 1], [sc(i + 1), -440, 1], [sc(i + 1), -372, 1], [sc(i) + 49, -330 + 3 * k.osc(t, 3, i * .1)], [sc(i), -372, 1]], i % 2 ? pale : red)); k.box(-500, -470, 1000, 44, wood, 6); k.poly([[-500, -466], [0, -760], [500, -466]], red); k.poly([[-500, -466], [0, -760], [500, -466]], k.grain(k.a(deep, .8), -60, -700, 340, -440)); k.circle(0, -580, 52, glow); k.clock(0, -580, 44, { face: pale, rim: wood });
      // spectators
      const gasp = k.pulse(t, 12.4, 15, .3) + k.pulse(t, 25, 27, .3), kid = (x, y, r, look2, i) => { const jy = -16 * gasp * k.abs(k.sin(t * 7 + i)) + 3 * k.wob(t, i, .6); k.face(x + 5 * k.wob(t, i + 4, .4), y + jy, r, { view: 'back', look: look2, turn: 0, tilt: .05 * k.wob(t, i + 9, .4) }); };
      kid(-20, 440, 74, { hair: '#3A2622', style: 'bun', topC: '#D9A227', skin: '#C98B6B' }, 1); kid(210, 420, 80, { hair: '#C99A4A', style: 'short', topC: '#3C6FB1', skin: '#F0C3A3' }, 2); kid(400, 452, 70, { hair: '#1E1A26', style: 'afro', topC: pop, skin: '#7A4A36' }, 3);
    });
    k.vignette(deep, .5);
  },
};
