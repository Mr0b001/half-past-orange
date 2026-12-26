export default {
  uk: 'Сон ще тут, якщо не ворушитись',
  en: 'The dream is still here if you don’t move',
  draw(g, t, k) { // Solia's pillow. The last moon of the night is pegged to nothing
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, N = 1 - k.seg(t, 26, 50); // N = night left
    const night = '#5B4A86'; k.bg(k.mix(k.mix(bg, mid, .2), night, .5 * N), k.mix(bg2, '#B591CF', .4 * N)); k.range(14, i => k.range(8, j => { const x = -1150 + i * 180 + (j % 2) * 90, y = -480 + j * 120; k.blob([[x, y - 14, 1], [x + 5, y - 4], [x + 14, y, 1], [x + 5, y + 4], [x, y + 14, 1], [x - 5, y + 4], [x - 14, y, 1], [x - 5, y - 4]], k.a(pale, .35)); }));
    const ray = k.seg(t, 8, 60, 'lin'); k.blend('soft-light', () => k.poly([[k.R, -600], [k.R, -200], [-900 - 200 * ray, 300 + 180 * ray], [-900, -60 + 100 * ray]], k.a(glow, 1 - .6 * N)));
    k.at(k.tall ? -60 : 0, k.tall ? 40 : 0, 0, k.tall ? .8 : 1, () => {
    k.blob([[k.L - 400, 40], [-620, -120], [-300, -60], [0, 40], [380, -20], [700, -110], [k.R + 400, 30], [k.R + 400, 600], [k.L - 400, 600]], k.mix(soft, '#B591CF', .35 * N)); // headboard cushion
    const wake = k.seg(t, 40, 43), br = 7 * k.osc(t, 4.4) * (1 - wake * .5);
    const pil = [[-640, 130], [-560, -20], [-200, 40], [100, 60], [470, -10], [640, 100], [600, 380], [0, 430], [-600, 390]]; k.blob(pil, pale); k.blob(pil, k.grain(k.a(k.mix(mid, night, .5 * N), .7), 60, 130, 260, 460)); k.line([[-560, 330], [-300, 368], [-60, 350]], k.a(mid, .4), 6);
    // the moon on a peg, with two small stars, moored to her braid
    const pop0 = k.seg(t, 43, 45.5, 'in2'), mx = -230 + 40 * k.wob(t, 1, .35), my = -250 + 22 * k.osc(t, 6) + 130 * k.seg(t, 30, 41), mr = 96 * (1 - pop0), ghost = k.lerp(1, .55, 1 - N);
    if (mr > 1) { k.line([[mx, my + mr], [mx + 40 + 14 * k.sin(t), my + mr + 90], [-60, 120]], k.a(pale, .8 * ghost), 4); k.at(mx, my, .16 * k.osc(t, 7), 1, () => { k.glow(0, 0, 260, '#FFE9B0', .7 * ghost); k.circle(0, 0, mr, k.a('#FFF3CF', ghost)); k.circle(0, 0, mr, k.grain(k.a('#C9A9D9', .8 * ghost), -20, -20, 80, 90)); for (const [a, b, c] of [[-.3, -.25, .22], [.3, .2, .27], [-.2, .5, .14]]) k.circle(a * mr, b * mr, c * mr, k.a('#D9C3E0', .7 * ghost)); if (t <= 44.5) { k.box(-7, -mr - 26, 14, 44, '#5AD1C8', 5); k.line([[0, -mr - 22], [0, -mr - 4]], k.a(deep, .4), 3); } }); }
    // small dream fauna: paper fish that swim and thin out with the light
    k.range(5, i => { const a = t * .16 + i * 1.257, x = 60 + k.cos(a) * (380 + 40 * (i % 2)), y = -230 + k.sin(a * 2) * 90 + i * 14, f = -k.sin(a) > 0 ? 1 : -1, al = N * .95; if (al > .02) k.alpha(al, () => k.at(x, y, .2 * k.cos(a * 2) * f, [f, 1], () => { const w = 9 * k.sin(t * 5 + i * 2); k.blob([[46, 0], [8, -22], [-34, -6], [-34, 6], [8, 22]], ['#5AD1C8', '#FFB3C7', '#FFD27A'][i % 3]); k.poly([[-28, 0], [-66, -20 + w], [-58, w * .5], [-66, 20 + w]], ['#5AD1C8', '#FFB3C7', '#FFD27A'][i % 3]); k.circle(26, -5, 4, deep); })); });
    // Solia, lying on her side: head turned a quarter
    const lick = k.pulse(t, 37, 40, .4), gig = k.pulse(t, 46, 58, .8), eye = k.keys(t, [[0, 0], [15, 0], [16, .5], [21, .5], [21.6, 0], [38.6, 0], [40.6, .3], [41.4, 1], [46, 1], [47, .35], [56, .35], [57, 1]]);
    k.at(-10 + 26 * k.seg(t, 37.4, 38.4), 190 + br, -1.18 + .22 * wake, 1, () => k.face(0, 0, 178, { look: { ...k.cast.solia, top: 'tee', topC: '#F3E6EE' }, view: 'front', turn: .25, eyes: eye * (eye > .6 ? k.blink(t) : 1), gaze: k.lerp(0, 1, wake) ? [.7, .5] : [-.7, -.5], mouth: gig > .3 ? 'open' : k.keys(t, [[14, .15], [17, .8], [36, .8], [38, -.2], [40, .7]]), brow: k.keys(t, [[37, .1], [38, .8], [44, .4]]), bust: false, amb: .1 * N }));
    k.hand(76, 424 + br * .6, 172, { rot: -2.72, flip: true, skin: k.cast.solia.skin, sleeve: '#F3E6EE', curl: [.3, .5 + .2 * gig * k.sin(t * 8), .6, .65, .7], amb: .1 * N });
    // blanket
    const bl = [[k.L - 400, 400], [-520, 372 + br], [-160, 400 + br * 1.6], [260, 440 + br], [k.R + 400, 390], [k.R + 400, k.B + 500], [k.L - 400, k.B + 500]]; k.blob(bl, k.mix(pop, bg2, .15)); k.clip(bl, () => { for (let i = -13; i < 14; i++) for (let j = 0; j < 9; j++) k.circle(i * 96 + (j % 2) * 48, 430 + j * 84 + br, 15, k.a(pale, .8)); }, true); k.blob(bl, k.grain(k.a(deep, .5), 0, 420, 100, 800));
    // Bruno: first a nose, then the entire dog
    const nose = k.keys(t, [[9, 0], [12, .34, 'back'], [17, .34], [19, .2], [30, .2], [36.6, .62], [37.4, .74], [40, .66], [44, .8], [58, .8]]), sn = 5 * k.sin(t * 11) * k.pulse(t, 11, 36, 1), X = k.lerp(900, 330, nose) + 560 * (1 - k.seg(t, 7.8, 9.6, 'out')), Yb = 120 + sn;
    if (t > 7.8) k.at(X, Yb, -.06 + .05 * k.wob(t, 3, 1), [-1, 1], () => { const c = k.cast.bruno.color, p = k.cast.bruno.patch;
      k.tube([[-330, 1300], [-300, 700], [-260, 380], [-190, 210], [-120, 80]], [300, 290, 260, 220, 200], c); k.line([[-250, 190], [-130, 236], [-20, 190]], k.cast.bruno.collar, 40);
      const hd = [[-190, 40], [-150, -100], [-20, -150], [90, -90], [220, -30], [262, 30], [220, 86], [80, 110], [-60, 140]]; k.blob(hd, c); k.blob(hd, k.grain(k.dark(c, .4), 0, 0, -150, 170)); k.blob([[60, -16], [150, -50], [262, -12], [270, 44], [215, 92], [80, 104], [40, 50]], p); k.oval(258, -8, 33, 26, .2, '#2A2028'); k.oval(250, -18, 10, 6, .2, k.a(pale, .7)); k.line([[238, 48], [170, 64], [104, 48]], '#6B4A3A', 7);
      const ear = 14 * k.osc(t, 3.2) + 20 * k.pulse(t, 41, 45, .4); k.blob([[-120, -110], [-30, -120], [-20, -30], [-50 + ear * .3, 110], [-120 + ear * .5, 130], [-160, 30]], k.dark(c, .28)); const op = k.blink(t, 5); k.oval(60, -62, 17, 20 * op, 0, '#2A2028'); if (op > .5) k.circle(66, -70, 6, pale); k.line([[34, -104 - 8 * lick], [62, -114 - 8 * lick], [90, -100]], k.dark(c, .3), 9);
      if (lick > 0) { const e = k.min(1, lick * 1.6); k.tube([[222, 60], [270 + 60 * lick, 74], [286 + 96 * lick, 30 - 50 * k.abs(k.sin(t * 5))]].map(p => k.lerp([196, 58], p, e)), [36 * e, 42 * e, 26 * e], '#E8707F'); } });
    // the peg is real
    if (t > 44.5) { const u = k.seg(t, 44.5, 45.8, 'bounce'); k.at(k.lerp(mx, -330, u), k.lerp(my - 60, 352, u), 7.48 * u, .65 + .35 * k.min(1, u * 2), () => { k.box(-9, -34, 18, 68, '#5AD1C8', 6); k.line([[0, -30], [0, 6]], k.a(deep, .45), 4); }); }
    }); k.vignette(k.mix(mid, night, .5 * N), .4);
  },
};
