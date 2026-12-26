export default {
  uk: 'Дев’ять разів розминулись, на десятий зіткнулись',
  en: 'Missed each other nine times, bumped into the tenth',
  draw(g, t, k) { // Ruta and Teo, close-up, last tram behind them
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(deep, bg, k.mix(bg2, mid, .3)); k.range(26, i => { const r = 16 + k.rand(i) * 46, c = [glow, pop, mid, '#5AD1C8'][i % 4]; k.circle(k.lerp(-880, 880, k.rand(i + 60)) + 5 * k.wob(t, i, .2), k.lerp(-430, 200, k.rand(i + 90)), r, k.a(c, .13 + .07 * k.osc(t, 5 + i % 5, i * .21))); });
    // the last 14 slides past, its windows sweep light over both faces
    const tx = k.lerp(-3300, 1500, k.seg(t, 9, 25, 'soft')), lit = t > 9 && t < 25; let sweepL = 0, sweepR = 0;
    if (lit) { k.box(tx, -330, 1800, 700, k.mix(bg2, mid, .5), 60); for (let i = 0; i < 6; i++) { const x = tx + 60 + i * 285; k.box(x, -240, 235, 280, k.mix(glow, pale, .25), 26); k.glow(x + 117, -100, 330, glow, .35); if (i % 2) k.person(x + 110, 420, 640, { look: { topC: mid, hair: deep, style: i > 3 ? 'bun' : 'short' }, face: i > 3 ? -1 : 1, amb: .4 }); sweepL += k.clamp(1 - k.abs(x + 117 + 330) / 260); sweepR += k.clamp(1 - k.abs(x + 117 - 330) / 260); } k.box(tx, 120, 1800, 26, pop); }
    k.box(k.L, 380, k.W, k.B, k.dark(bg, .3));
    const notice = k.seg(t, 27, 29), look = k.keys(t, [[0, 0], [27, 0], [28.6, 1], [31, 1], [32, .2], [36, .2], [37.2, 1]]), laugh = k.seg(t, 48, 49.5), near = 24 * k.seg(t, 36, 46), bob = laugh * 5 * k.abs(k.sin(t * 7)) * (1 - k.seg(t, 55, 59));
    const warm = { amb: .2 };
    k.at(0, k.tall ? -90 : 0, 0, k.tall ? .74 : 1, () => { if (k.tall) for (const [x, f, c] of [[-395 + near, 1, k.cast.ruta.topC], [395 - near, -1, k.cast.teo.topC]]) { const q = k.mix(c, k.P.ambC || bg, .16), b = [[x - f * 288, 420], [x + f * 238, 560], [x + f * 232, 930], [x - f * 292, 930]]; k.poly(b, q); k.poly(b, k.grain(k.a(k.dark(q, .3), .8), 0, 380, 0, 900)); } // on a phone the coats go on down
    // the case with the double bass stands between them like a chaperone
    k.at(8, 40, .03 * k.osc(t, 9), 1, () => { const c = [[-86, 520], [-150, 330], [-98, 190], [-120, 60], [-34, -40], [-26, -250], [26, -250], [34, -40], [120, 60], [98, 190], [150, 330], [86, 520]]; k.blob(c, k.mix(deep, '#7D2A3C', .35)); k.blob(c, k.grain(k.a(deep, .9), -40, 40, 130, 420)); k.box(-20, 40, 40, 14, glow, 5); k.box(-16, 330, 32, 12, glow, 5); });
    const face = (x, f, look0, seed, sweep, o) => { k.face(x, 40 - bob, 168, { ...warm, look: look0, face: f, view: 'side', tilt: o.tilt, gaze: [k.lerp(-.9, .75, look), k.lerp(.1, -.05, look)], eyes: k.blink(t, seed) * (1 - .55 * laugh), mouth: laugh > .5 ? 'open' : k.lerp(.05, .9, notice), brow: k.lerp(-.1, .7, notice) - .3 * laugh, wind: .25 + .2 * k.wob(t, seed, .8) + sweep * .5 }); if (sweep > 0) k.glow(x + f * 90, 0, 300, glow, .5 * k.clamp(sweep)); k.alpha(k.seg(t, 30, 40) * .5, () => k.circle(x + f * 78, 104 - bob, 62, k.rad(x + f * 78, 104 - bob, 0, 62, '#FF5C6C', k.a('#FF5C6C', 0)))); };
    face(-395 + near, 1, { ...k.cast.ruta, scarf: '#E9E1C8' }, 1, sweepL, { tilt: k.keys(t, [[26, .1], [28.5, -.05], [32, .12], [37, -.04], [50, -.12]]) }); face(395 - near, -1, k.cast.teo, 4, sweepR, { tilt: k.keys(t, [[27, .16], [29.5, -.03], [32.5, .14], [38, -.02], [51, -.1]]) });
    // half an orange, offered
    const of = k.seg(t, 38, 42, 'soft'), hx = k.lerp(-420, -60, of), hy = k.lerp(640, 300, of) + 5 * k.osc(t, 3);
    if (of > 0) k.hand(hx, hy, 150, { skin: k.cast.ruta.skin, sleeve: k.cast.ruta.topC, rot: -.22, curl: [.35, .3, .35, .4, .45], amb: .2, hold: () => { k.circle(96, -52, 54, k.ORANGE); k.circle(98, -56, 45, '#FFC46B'); k.range(9, i => k.at(98, -56, i / 9 * k.TAU, 1, () => k.blob([[6, 0, 1], [36, -11], [40, 0], [36, 11]], '#FF9A2E'))); } });
    if (k.tall) { // seen from behind the bench they share
      const wd = k.mix('#9A6238', bg, .42), ir = k.mix(deep, mid, .22), plank = (y, h) => { k.box(-790, y, 1580, h, wd, 14); k.box(-790, y, 1580, h, k.grain(k.a(deep, .75), 0, y, 0, y + h * 1.4), 14); k.box(-790, y, 1580, 7, k.mix(wd, soft, .3), 4); for (const x of [-520, 520]) k.circle(x, y + h / 2, 8, ir); };
      k.box(-900, 1190, 1800, 700, k.mix(bg, mid, .2)); k.box(-900, 1190, 1800, 10, k.mix(mid, soft, .15)); k.range(5, r => k.range(9, i => k.box(-880 + i * 210 + (r % 2) * 105, 1212 + r * 82, 198, 70, k.a(mid, .1 + .08 * k.rand(i + r * 9)), 12)));
      for (const [x, f, c, b] of [[-395 + near, 1, '#2B2D42', '#E9E1C8'], [395 - near, -1, '#3A2A36', deep]]) for (const q of [-70, 60]) { k.tube([[x + q, 900], [x + q + f * 6, 1060], [x + q, 1196]], [104, 84, 66], k.mix(c, bg, .2)); k.blob([[x + q - 44, 1222, 1], [x + q - 38, 1184], [x + q, 1172], [x + q + 38, 1184], [x + q + 44, 1222, 1]], k.mix(b, bg, .35)); }
      for (const x of [-520, 520]) { k.box(x - 16, 560, 32, 660, ir, 6); k.box(x - 46, 1206, 92, 18, ir, 6); } plank(580, 88); plank(700, 88); plank(820, 88); k.box(-800, 925, 1600, 40, wd, 10); k.box(-800, 958, 1600, 14, k.a(deep, .5), 6); }
    });
    k.range(5, i => { const s = 50 + i * .9, u = (t - s) / 5; if (u > 0 && u < 1.4) k.circle(-20 + (i - 2) * 34 + 14 * k.sin(u * 7 + i), 190 - 420 * u, 5 + i, k.a(glow, .7 * (1 - u / 1.4))); }); k.vignette(deep, .6);
  },
};
