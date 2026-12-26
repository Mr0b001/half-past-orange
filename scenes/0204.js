export default {
  uk: 'П’ятдесят один рік переговорів про ковдру',
  en: 'Fifty-one years of talks about one blanket',
  draw(g, t, k) { // top-down: Hanna, Jozef and a disputed territory
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg, bg2, .45)); for (let i = -9; i < 10; i++) { k.box(i * 128, k.T, 124, k.H, k.mix(bg, bg2, .4 + .25 * k.rand(i + 20))); k.box(i * 128, k.T + 1400 * k.rand(i + 3), 124, 5, k.a(deep, .5)); }
    k.box(-640, -330, 1280, 1500, k.a('#7A4A6A', .28), 60); k.box(-612, -302, 1224, 1500, null, 46, k.a(soft, .25), 8);
    for (const s of [-1, 1]) { k.box(s * 560 - 82, -430, 164, 164, k.mix('#7A5446', bg, .5), 12); k.box(s * 560 - 82, -430, 164, 164, k.grain(k.a(deep, .8), s * 560, -360, s * 560 + 60, -240), 12); }
    k.circle(-560, -350, 40, k.a(pale, .4)); k.circle(-560, -350, 32, k.a('#6FA9C8', .55)); k.clock(560, -350, 48, { face: k.mix(pale, bg2, .25), rim: deep }); for (const s of [-1, 1]) { k.oval(-560 + s * 22, -300 + 0, 17, 13, 0, null, deep, 5); } k.line([[-543, -300], [-538, -300]], deep, 5);
    for (const [x, y, r, c] of [[-530, 180, .3, '#B23A5B'], [-486, 200, .1, '#B23A5B'], [520, 230, -.2, '#6B5B4B'], [566, 170, -.7, '#6B5B4B']]) k.at(x, y, r, 1, () => { k.oval(0, 0, 21, 46, 0, k.mix(c, bg, .35)); k.oval(0, 12, 14, 26, 0, k.mix(c, deep, .7)); });
    const sc = k.tall ? 1.02 : 1; k.at(0, k.tall ? -120 : 0, 0, sc, () => {
    k.box(-438, -474, 900, 1400, k.a(deep, .45), 30); k.box(-450, -490, 900, 60, k.mix('#7A5446', bg2, .35), 20); k.box(-440, -450, 880, 1400, k.mix(pale, bg2, .42), 26);
    for (const s of [-1, 1]) { const P = [[s * 210 - 180, -420], [s * 210, -436], [s * 210 + 180, -420], [s * 210 + 190, -310], [s * 210 + 176, -206], [s * 210, -196], [s * 210 - 176, -206], [s * 210 - 190, -310]]; k.blob(P, k.mix(pale, bg2, .18)); k.blob(P, k.grain(k.a(mid, .6), s * 210, -330, s * 210 + 120, -170)); }
    // sleepers: turning their heads, never waking
    const tug = k.keys(t, [[0, 0], [7, 0], [9, -.55, 'back'], [16, -.55], [17.6, .62, 'back'], [25, .62], [26.4, -.95, 'back'], [30, -.95], [32, .95, 'back'], [37, .95], [42, 0]]), peace = k.seg(t, 42, 47), hs = k.pulse(t, 7, 10, .6) + k.pulse(t, 25.4, 28, .6), js = k.pulse(t, 16, 19, .6) + k.pulse(t, 30.8, 33.4, .6);
    for (const [s, h, c, sk] of [[-1, hs, '#B23A5B', k.cast.hanna.skin], [1, js, '#5C7F5A', k.cast.jozef.skin]]) { const x = s * (205 + 20 * h); k.tube([[x, -230], [x, -160]], 66, k.dark(k.mix(sk, k.P.ambC, .22), .14)); k.blob([[x - 150, -60], [x - 140, -140], [x - 44, -178], [x, -160], [x + 44, -178], [x + 140, -140], [x + 150, -60]], k.mix(c, k.P.ambC, .22)); }
    k.face(-205 - 20 * hs, -270, 88, { look: { ...k.cast.hanna, glasses: 0 }, view: 'front', bust: false, eyes: 0, turn: k.lerp(k.keys(t, [[0, -.7], [16, -.7], [18, .1], [30, .1], [33, -.4]]), .8, peace), tilt: k.lerp(-.12, .12, peace), brow: js * -.9, mouth: k.lerp(.2, .8, peace) - js * .8, amb: .24 });
    k.face(205 + 20 * js, -270 + 3 * k.osc(t, 3.6), 94, { look: { ...k.cast.jozef, glasses: 0 }, view: 'front', bust: false, eyes: 0, turn: k.lerp(k.keys(t, [[0, .6], [8, .6], [10, -.1], [26, -.1], [28, .5]]), -.8, peace), tilt: k.lerp(.1, -.12, peace), brow: hs * -.9, mouth: peace > .5 ? .7 : k.osc(t, 3.6) > .2 ? 'o' : 0, amb: .24 });
    // the blanket is a map; both edges belong to someone
    const bx = tug * 150, fold = (x, y) => 9 * k.sin(x * .012 + y * .01 + t * .7) + 14 * k.sin(y * .02 - tug * 3), L = -455 + 170 * k.max(0, tug) + 5 * k.wob(t, 1), Rr = 455 + 170 * k.min(0, tug), top = x => -128 + 12 * k.sin(x * .013 + tug * 2) - 40 * (hs * Math.exp(-(((x + 330) / 80) ** 2)) + js * Math.exp(-(((x - 330) / 80) ** 2)));
    for (const [w, x] of [[k.max(0, tug), -390], [k.max(0, -tug), 390]]) if (w > .1) { const s = k.sign ? 1 : x < 0 ? -1 : 1, sk = k.mix('#E3B79E', k.P.ambC, .3); { const c = k.mix(x < 0 ? '#B23A5B' : '#5C7F5A', bg, .3), fx = s * 330 + tug * 60, E = [s * (330 + 78 * w), 96]; k.tube([[s * 318, -112], [s * (330 + 40 * w), -10], E], [92, 82, 72], c); k.tube([E, [fx - s * 40, 10]], [72, 58], c); k.line([[E[0] - s * 34, E[1] - 14], [E[0] - s * 8, E[1] - 26]], k.dark(c, .35), 5); } // elbow out in the cold, forearm back under the blanket to the fist
      k.tube([[s * 230, 420], [s * 330, 500], [s * 372, 570]], [96, 88, 80], sk); k.tube([[s * 372, 570], [s * 300, 690], [s * 180, 800]], [80, 66, 54], sk); } // a knee
    const edge = []; for (let i = 0; i <= 14; i++) { const x = L + (Rr - L) * i / 14; edge.push([x, top(x)]); } for (let i = 1; i <= 12; i++) edge.push([Rr + fold(300, i * 90), -120 + i * 90]); for (let i = 12; i >= 1; i--) edge.push([L + fold(-300, i * 90), -120 + i * 90]);
    k.blob(edge.map(([x, y]) => [x + 14, y + 16]), k.a(deep, .35)); k.blob(edge, '#5F78A0'); k.clip(edge, () => {
      const border = []; for (let i = -1; i <= 14; i++) { const y = -190 + i * 82; border.push([bx + 60 * k.sin(i * .9 + 1) * k.lerp(1, .3, peace) + 26 * k.sin(i * 2.1), y]); }
      k.poly([[-900, -300], ...border, [-900, 1200]], '#9A5C78'); k.poly([[900, -300], ...border, [900, 1200]], '#58809A');
      k.range(26, i => { const s = i % 2 ? 1 : -1, x = bx * .7 + s * (90 + k.rand(i) * 330), y = -70 + k.floor(i / 2) * 62 + k.rand(i + 9) * 40, w = 70 + k.rand(i + 4) * 70, h = 40 + k.rand(i + 5) * 36; k.at(x, y, .5 * (k.rand(i + 7) - .5), 1, () => { k.box(-w / 2, -h / 2, w, h, k.a(i % 3 ? pale : deep, .13), 9); k.range(4, j => k.line([[-w / 2 + 8, -h / 2 + 8 + j * h / 4], [w / 2 - 8, -h / 2 + 8 + j * h / 4]], k.a(i % 3 ? pale : deep, .16), 3)); }); });
      k.line([[-520, 300], [-300 + bx * .7, 230], [-150 + bx * .8, 330], [bx, 300], [180 + bx * .7, 390], [330, 330], [560, 400]], k.a('#A8D4E6', .75), 14); k.range(9, i => { const s = i % 2 ? 1 : -1, x = bx * .7 + s * (150 + 40 * i), y = 60 + (i * 137) % 330; k.poly([[x - 18, y + 14], [x, y - 20], [x + 18, y + 14]], k.a(deep, .35)); k.poly([[x, y - 20], [x + 18, y + 14], [x + 4, y + 14]], k.a(pale, .35)); });
      k.alpha(1 - peace * .85, () => k.line(border, pale, 9, { dash: [26, 20] })); k.range(6, i => { const [x, y] = border[2 + i * 2] || [0, 2000]; k.alpha(1 - peace, () => { k.line([[x + 6, y + 6], [x + 6, y - 40]], deep, 6); k.poly([[x + 6, y - 42], [x + 40 + 5 * k.osc(t, 1.3, i * .2), y - 32], [x + 6, y - 20]], i % 2 ? pop : glow); }); });
      for (const [cx, s] of [[-215, -1], [215, 1]]) { k.oval(cx + tug * 30, 190, 150, 330, 0, k.rad(cx - 50, 60, 20, 330, k.a(pale, .22 + .05 * k.osc(t, 3.6)), k.a(pale, 0))); } k.range(7, i => k.line([[L + 30, 60 + i * 70], [bx - 80, 20 + i * 64 + 40 * tug], [Rr - 40, 70 + i * 70]], k.a(deep, .1 + .12 * k.abs(tug)), 12));
      k.box(-600, -300, 1200, 1500, k.grain(k.a(deep, .6), 0, 100, 330, 560));
    }, true); k.line(edge.slice(0, 15), k.mix(pale, '#9A5C78', .25), 26);
    // the arms come out over the hem and find each other
    const arm = (s, c, skin) => { const q = k.seg(t, 44.2, 47.6), off = -330 * (1 - q), sq = .12 * k.pulse(t, 51, 53.5, .6), wx = s * (60 - 8 * sq), wy = 78 + s * 4 + off, r = s < 0 ? .16 : k.PI - .1, S = 92, ex = wx - k.cos(r) * S * 2.4, ey = wy - k.sin(r) * S * 2.4, c2 = k.mix(c, k.P.ambC, .18); k.tube([[ex, ey], [ex + s * 40, ey - 70], [s * 325, -190 + off * .2]], S * .54, c2); k.hand(wx, wy, S, { skin, sleeve: c, rot: r, flip: s > 0, curl: s < 0 ? [.1, .3, .34, .38, .42] : [.35, .5 + sq, .54 + sq, .58 + sq, .62 + sq], amb: .22 }); };
    if (t > 44) { k.clip([[-900, 1400], ...edge.slice(0, 15), [900, 1400]], () => { arm(-1, '#B23A5B', k.cast.hanna.skin); arm(1, '#5C7F5A', k.cast.jozef.skin); }); k.line(edge.slice(0, 15), k.mix(pale, '#9A5C78', .25), 26); }
    // hands: first fists on the hem
    const H = (s, grab) => k.clip([[-900, -900], [900, -900], [900, top(s * 330) + 26], [-900, top(s * 330) + 26]], () => { const dn = k.seg(t, 42.4, 44), x0 = s * 330, x = x0 + tug * 60 + s * 26 * grab, y = top(x0) + 34 + 130 * dn; k.hand(x, y, 92, { skin: s < 0 ? k.cast.hanna.skin : k.cast.jozef.skin, sleeve: s < 0 ? '#B23A5B' : '#5C7F5A', rot: s < 0 ? -1.35 : -1.8, flip: s > 0, curl: [.6, .9, .9, .9, .9], amb: .22 }); });
    H(-1, hs); H(1, js);
    });
    k.poly([[430, k.T], [889, k.T], [300, k.B], [-160, k.B]], k.a(glow, .05)); k.vignette(deep, .62);
  },
};
