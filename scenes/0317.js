export default {
  uk: 'Чайник думає вголос, щоб вона не мусила',
  en: 'The kettle thinks out loud so she won’t have to',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, boil = k.seg(t, 6, 44, 'in2'), off = k.seg(t, 50, 51.5), fl = boil * (1 - off);
    k.bg(k.dark(bg, .1), bg); // wall
    for (let i = -14; i < 15; i++) k.line([[i * 92, k.T], [i * 92, 210]], k.a(bg2, .5), 2, { smooth: false }); // tiles
    for (let j = 0; j < 12; j++) k.line([[k.L, 210 - j * 92], [k.R, 210 - j * 92]], k.a(bg2, .5), 2, { smooth: false });
    // window with the only other light in the city
    k.box(-470, -400, 330, 420, k.dark(bg2, .35), 8); k.box(-452, -382, 294, 384, k.lin(0, -380, 0, 0, deep, k.mix(deep, mid, .55)));
    k.clip([[-452, -382], [-158, -382], [-158, 2], [-452, 2]], () => {
      k.moon(-215, -310, 24); k.range(16, i => k.circle(-445 + k.rand(i) * 280, -375 + k.rand(i + 40) * 180, 1.8, k.a(pale, .5 + .4 * k.osc(t, 3 + i % 4, i * .3))));
      k.range(7, i => { const x = -470 + i * 50, h = 90 + k.rand(i + 7) * 110; k.box(x, 2 - h, 48, h, k.mix(deep, mid, .18 + .12 * (i % 3))); });
      const lit = 1 - k.pulse(t, 27, 33, .15); k.box(-300, -72, 15, 20, k.mix(mid, glow, lit)); k.glow(-292, -62, 46, glow, .5 * lit); // the neighbour blinks back
    });
    k.box(-313, -382, 10, 384, k.dark(bg2, .35)); k.box(-486, 0, 362, 18, bg2, 6);
    k.beast(-228, 0, 78, { look: k.cast.kefir, pose: 'sit', face: k.turn(t, [[40, 1]], -1, .6), tilt: k.keys(t, [[10, 0], [11, .22], [15, .22], [16, 0]]) });
    // floor, stove, table
    k.box(k.L, 300, k.W, k.B, k.dark(bg, .35)); k.box(k.L, 292, k.W, 12, k.dark(bg2, .2));
    if (k.tall) { for (let i = -7; i < 8; i++) k.line([[i * 110, 304], [i * 260, k.B]], k.a(bg2, .55), 3, { smooth: false }); for (const y of [370, 470, 620, 840]) k.line([[k.L, y], [k.R, y]], k.a(bg2, .55), 3, { smooth: false }); k.oval(-60, 440, 330, 80, 0, k.a(glow, .07)); }
    k.box(210, 40, 250, 300, k.mix(bg2, mid, .35), 12); k.box(210, 40, 250, 300, k.grain(deep, 330, 60, 330, 420), 12); k.box(236, 130, 198, 150, deep, 14); k.box(200, 26, 270, 22, k.mix(mid, soft, .35), 6);
    k.range(4, i => k.circle(254 + i * 54, 88, 12, k.mix(soft, mid, .4)));
    k.range(9, i => { const x = 282 + i * 13, h = (16 + 9 * k.wob(t, i, 7)) * (1 - off); k.blob([[x - 5, 24], [x, 24 - h, 1], [x + 5, 24]], k.a('#7FD6E8', .85)); }); k.glow(335, 15, 120, '#7FD6E8', .35 * (1 - off));
    const jig = fl > .55 ? k.sin(t * 46) * 2.2 * (fl - .55) * 2 : 0; // kettle
    k.at(335, 8 + jig, jig * .006, 1, () => {
      k.line([[-52, -92], [-34, -156], [34, -156], [52, -92]], deep, 13); k.tube([[58, -34], [102, -62], [112, -96]], [34, 22, 18], pop);
      const b = [[-70, 0, 1], [-78, -40], [-46, -100], [0, -112], [46, -100], [78, -40], [70, 0, 1]]; k.blob(b, pop); k.blob(b, k.grain(k.dark(pop, .45), 10, -80, -80, 10)); k.oval(-34, -66, 9, 24, .5, k.a(pale, .5)); k.circle(0, -118 - fl * 6 * k.abs(k.sin(t * 23)), 11, deep);
    });
    const st = boil * (1 - k.seg(t, 50, 62)); k.steam(449, -84, { h: 120 + 330 * st, w: 20 + 34 * st, alpha: .1 + .55 * st, n: 4, speed: 1.6 });
    // lamp cone
    const sw = k.osc(t, 7) * .012; k.at(-20, k.T, sw, 1, () => { const y = -250 - k.T; k.line([[0, 0], [0, y]], deep, 5); k.beam([[-60, y + 26], [60, y + 26], [380, y + 620], [-380, y + 620]], glow, .42); k.poly([[-22, y - 30], [22, y - 30], [84, y + 30], [-84, y + 30]], k.mix(pop, deep, .25)); k.oval(0, y + 30, 82, 11, 0, glow); k.glow(0, y + 40, 260, glow, .5); });
    // Vika at the table, seven hours before the storm
    const up = k.keys(t, [[18, 0], [20.5, 1], [24, 1], [26.5, 0]]), hush = k.seg(t, 51, 53);
    k.box(-190, 160, 90, 14, k.mix(mid, bg, .3), 5); k.line([[-180, 170], [-188, 340]], k.mix(mid, bg, .3), 12); k.line([[-112, 170], [-104, 340]], k.mix(mid, bg, .3), 12);
    const p = k.person(-90, 345, 470, { look: { ...k.cast.vika, topC: '#B9CFE0', shoe: '#E9A6B4' }, pose: 'sit', seat: .36, amb: .22, tilt: k.keys(t, [[0, .16], [8, .3], [17, .3], [19, -.05], [24, -.05], [27, .22], [50, .22], [52, .02]]), eyes: k.keys(t, [[4, 1], [7, .35], [16, .35], [17, 1], [30, 1], [33, .4], [49, .4], [49.4, 1]]) * k.blink(t), hands: [[k.lerp(.2, .1, up), k.lerp(-.5, -.69, up)], [.1, -.47 + .004 * k.osc(t, 4)]], mouth: k.lerp(.1, .9, hush) });
    k.box(-40, 118, 260, 18, k.mix(soft, glow, .3), 7); k.box(-40, 118, 260, 18, k.grain(k.a(deep, .6), 90, 118, 90, 150), 7); k.line([[-14, 132], [-26, 345]], k.dark(mid, .1), 14); k.line([[196, 132], [208, 345]], k.dark(mid, .1), 14);
    const [mx, my] = p.hands[0]; k.at(mx + 4, my, -.16 * up, 1, () => { k.oval(4, -10, 13, 15, 0, null, pale, 7); k.box(12, -36, 40, 46, pale, 8); k.box(12, -36, 40, 46, k.grain(k.a(mid, .55), 26, -10, 60, 4), 8); const sk = k.mix(k.cast.vika.skin, k.ambC, .2); k.range(3, i => k.oval(3 + i * 1.2, -17 + i * 8, 10.5, 5.2, -.12, sk, k.a(k.dark(sk, .45), .45), 1.4)); k.tube([[-8, -14], [2, -25], [10, -27]], [11, 9, 7], sk); }); k.steam(mx + 36, my - 40, { h: 70, w: 14, alpha: .35 });
    k.orange(150, 96, 22); k.clock(80, -330, 62, { face: k.mix(pale, glow, .2), rim: deep });
    k.vignette(deep, .72);
  },
};
