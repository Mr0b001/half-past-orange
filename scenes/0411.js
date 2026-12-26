export default {
  uk: 'Хто перший надихав, пес чи море',
  en: 'Who breathed on it first, the dog or the sea',
  draw(g, t, k) { // Bruno at the cold window, close-up
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, WX = -140, WY = -420, WW = 600, WH = 720, SY = 300;
    k.bg(k.dark(bg, .2), k.mix(bg, deep, .3)); k.range(30, i => k.box(-900 + i * 62, k.T, 26, k.H, k.a(bg2, .16)));
    k.box(WX - 34, WY - 34, WW + 68, WH + 40, k.mix(bg2, mid, .4), 10); k.box(WX, WY, WW, WH, k.lin(0, WY, 0, SY, k.dark(bg, .2), k.mix(bg2, bg, .4)));
    const fog = k.seg(t, 2, 34), near = k.seg(t, 24, 50), meet = k.seg(t, 36, 39), cat = k.keys(t, [[31, 860], [38, 352, 'soft'], [52.3, 352], [58, 760, 'in2']]), nose = 118;
    k.clip([[WX, WY], [WX + WW, WY], [WX + WW, SY], [WX, SY]], () => {
      k.range(7, i => { const x = WX - 20 + i * 98, h = 250 + 190 * k.rand(i); k.box(x, SY - h, 96, h, k.mix(bg, mid, .25 + .1 * (i % 2))); k.range(6, j => k.box(x + 14 + (j % 2) * 40, SY - h + 26 + (j >> 1) * 70, 24, 36, k.rand(i * 9 + j) > .87 ? glow : k.mix(bg, deep, .4))); });
      const L = [70, 390]; for (const [i, x] of L.entries()) { const s = i ? .75 : 1, y = SY - 30 - i * 40; k.line([[x, y], [x, y - 330 * s]], deep, 10 * s); k.beam([[x - 12, y - 326 * s], [x + 12, y - 326 * s], [x + 150 * s, y + 40], [x - 150 * s, y + 40]], glow, .3 + .3 * fog); k.glow(x, y - 330 * s, 190 * s + 90 * fog, glow, .7); k.circle(x, y - 332 * s, 13 * s, glow); }
      k.range(6, i => k.oval(WX + 60 + i * 110 + 40 * k.osc(t, 15 + i, i * .2), SY + 170 - (260 + i * 46) * fog, 230, 150, 0, k.a(k.mix(mid, soft, .15 + .08 * i), .5))); k.box(WX, WY, WW, WH, k.grain(k.a(soft, .75), 0, SY - 200 - 500 * near, 0, SY + 500 - 330 * near));
      // outside sill and the visitor
      if (t > 30.5) k.at(cat, 0, 0, 1, () => k.beast(0, SY + 6, 292, { look: k.cast.kefir, ...(t < 45 ? { pose: 'walk', to: 'sit', u: .999 * k.seg(t, 37.3, 38.4) } : { pose: 'walk', to: 'sit', u: .999 * (1 - k.seg(t, 51.8, 52.7)) }), face: k.turn(t, [[51.15, 1]], -1, .6), dist: t < 45 ? 860 - cat : 508 + cat - 352, tilt: k.keys(t, [[39, 0], [40.5, .18], [45, .18], [46, -.1], [50, 0]]), amb: .42 }));
      k.box(WX, WY, WW, WH, k.lin(WX, WY, WX + WW, SY, k.a(pale, .1), [.3, k.a(pale, 0)], [.5, k.a(pale, .07)], k.a(pale, 0)));
    });
    // breath marks: his breaths bloom on the pane and shrink
    const B = [4, 10, 16, 22, 28, 53], bl = B.map(a => k.seg(t, a, a + 1.2, 'out') * (1 - .75 * k.seg(t, a + 1.6, a + 9))), amt = k.max(...bl), nx = nose + 8, ny = -128, lift = k.keys(t, [[34, 0], [35.4, 1], [38.2, 1], [39.4, 0]]);
    k.clip([[WX, WY], [WX + WW, WY], [WX + WW, SY], [WX, SY]], () => { bl.forEach((b, i) => { if (b > .02) { const r = 40 + 105 * b; k.blob([0, 1, 2, 3, 4, 5, 6, 7].map(j => { const a = j / 8 * k.TAU; return [nx + 40 + k.cos(a) * r * (1.1 + .14 * k.rand(i * 9 + j)), ny + 12 + k.sin(a) * r * (.8 + .16 * k.rand(i * 9 + j + 50))]; }), k.a(pale, .26 * b)); } }); if (t > 5) { k.oval(nx + 4, ny + 4, 19, 14, 0, k.a(deep, .3)); k.range(4, i => k.line([[nx + 20 + i * 16, ny + 40], [nx + 14 + i * 16, ny + 84 + 40 * k.seg(t, 8 + i * 5, 22 + i * 6)]], k.a(deep, .16), 4)); }
      const cb = k.pulse(t, 39.6, 52, 1); if (cb > 0) k.range(3, i => k.oval(nx + 100 + i * 8, ny + 30, (30 + 24 * i) * cb, (24 + 18 * i) * cb, 0, k.a(pale, .1 * cb))); });
    // muntins stay thin so that the noses can meet
    k.box(WX, WY + 190, WW, 14, k.mix(bg2, mid, .4)); k.box(WX - 60, SY, WW + 120, 34, k.mix(mid, soft, .3), 8); k.box(WX - 60, SY + 26, WW + 120, 16, k.mix(bg2, deep, .3), 6);
    k.box(410, 176, 74, 124, k.mix(pop, deep, .15), [8, 8, 22, 22]); k.range(5, i => k.tube([[446, 180], [436 + (i - 2) * 22, 110], [446 + (i - 2) * 48 + 3 * k.osc(t, 5, i * .1), 54 + k.abs(i - 2) * 26]], [6, 22, 3], k.mix('#3E7D5A', bg2, .3)));
    // the dog on the armchair
    if (k.tall) { k.box(k.L, 690, k.W, 600, k.mix(bg, '#8C6A3E', .22)); k.box(k.L, 676, k.W, 18, k.mix(bg2, mid, .3)); k.range(9, i => k.line([[-460 + i * 115, 700], [-640 + i * 160, 1150]], k.a(deep, .35), 4)); k.shadow(-190, 850, 420, 34); for (const x of [-430, 90]) k.poly([[x - 26, 790], [x + 26, 790], [x + 12, 852], [x - 12, 852]], '#5A3A28'); }
    k.blob([[-760, 240], [-700, 120], [-560, 110], [-500, 240], [-480, 400], [140, 408], [170, 470], [150, k.tall ? 800 : k.B + 20, 1], [-780, k.tall ? 800 : k.B + 20, 1]], k.mix(pop, deep, .35)); k.blob([[-760, 240], [-700, 120], [-560, 110], [-500, 240], [-480, 400], [140, 408], [170, 470], [150, k.tall ? 800 : k.B + 20, 1], [-780, k.tall ? 800 : k.B + 20, 1]], k.grain(k.a(deep, .8), -100, 380, -60, 560)); if (k.tall) { k.line([[-560, 560], [150, 566]], k.a(deep, .45), 6); k.line([[-560, 736], [152, 736]], k.a(deep, .45), 5); }
    const br = B.reduce((s, a) => s + k.pulse(t, a - .6, a + .8, .5), 0); k.beast(-158 - 22 * lift, 430, 438, { look: k.cast.bruno, pose: 'sit', face: 1, tilt: k.keys(t, [[34, 0], [35.4, -.16], [38.2, -.1], [39.4, .02], [44, .02], [45, .1]]) - .03 * br, eyes: k.blink(t, 2) * k.keys(t, [[0, .8], [20, .45], [33, .45], [34, 1], [53, 1], [56, .5]]), wag: k.sin(t * (t > 39 ? 11 : 1.4)) * (t > 39 && t < 53 ? .5 : .08), amb: .3 });
    k.glow(-560, 420, 520, glow, .22); k.vignette(deep, .55);
  },
};
