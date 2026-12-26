export default {
  uk: 'Кашкет теж закінчив зміну',
  en: 'The cap is off duty too',
  draw(g, t, k) { // Ida on her own stoop, the 14 goes by without her
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; k.bg(bg2, k.mix(bg2, glow, .4), bg);
    k.at(k.tall ? 20 : -20, k.tall ? 0 : 60, 0, k.tall ? 1 : 1.22, () => {
    // street gap on the left with the low sun
    k.circle(-330, -60, 74, pale); k.glow(-330, -60, 420, glow, .8);
    k.range(9, i => { const x = -1180 + i * 125, h = 130 + k.rand(i) * 190; k.box(x, 130 - h, 127, h + 60, k.mix(bg, mid, .25 + .12 * (i % 2))); if (i % 3 === 1) k.poly([[x, 130 - h], [x + 62, 80 - h], [x + 127, 130 - h]], k.mix(bg, mid, .3)); });
    const tx = k.lerp(-1500, 700, k.seg(t, 30, 46, 'lin')); k.at(tx, 0, 0, 1, () => { k.box(-260, -6, 520, 150, '#D8434E', 16); k.box(-260, 84, 520, 12, pale); for (let i = 0; i < 6; i++) k.box(-238 + i * 82, 14, 62, 56, k.mix(glow, pale, .4), 6); k.circle(236, 6, 16, pale); k.text('14', 236, 7, 20, deep, { weight: 800 }); for (const x of [-170, 170]) k.circle(x, 146, 20, deep); k.line([[0, -6], [-30, -40], [10, -66]], deep, 5, { smooth: false }); });
    k.line([[k.L, -66], [k.R, -58]], k.a(deep, .6), 3, { smooth: false });
    k.box(k.L, 160, k.W, k.B, k.mix(bg, mid, .3)); k.box(k.L, 160, k.W, 10, k.mix(mid, soft, .3)); k.box(k.L, 300, k.W, k.B, k.mix(bg, mid, .45)); for (let i = -8; i < 9; i++) k.line([[i * 150, 300], [i * 210, k.B]], k.a(mid, .4), 4, { smooth: false });
    // the house
    const W = k.mix(bg, pale, .28); k.box(-90, k.T, k.R + 200, 480 - k.T, W); k.box(-90, k.T, k.R + 200, 480 - k.T, k.grain(k.a(mid, .7), 100, 40, 900, -500)); k.box(-104, k.T, 26, 460 - k.T, k.mix(W, mid, .25));
    k.range(26, i => { const x = -60 + k.rand(i) * 900, y = -480 + k.rand(i + 40) * 560; k.box(x, y, 46, 17, k.a(mid, .16), 3); });
    k.box(470, -330, 210, 260, k.mix(mid, deep, .3), 6); k.box(486, -314, 178, 228, k.lin(480, -300, 660, -90, k.mix(glow, pale, .4), bg), 4); k.box(570, -314, 10, 228, k.mix(mid, deep, .3)); k.box(456, -72, 238, 18, pale, 4); k.range(4, i => k.at(490 + i * 54, -72, .05 * k.wob(t, i, .7), 1, () => { k.tube([[0, 0], [6, -34], [-4, -66]], [6, 5, 2], '#5E8A55'); k.circle(-4, -68, 15, i % 2 ? '#D8434E' : pale); }));
    k.clip([[-90, k.T - 100], [k.R + 100, k.T - 100], [k.R + 100, 150], [-90, 150]], () => k.range(20, i => { const a = .1 * k.wob(t, i % 4, .55), x = -90 + (i % 7) * 34 + 60 * k.rand(i), y = -520 + 300 * k.rand(i + 9) + k.floor(i / 7) * 30; k.at(x, y, .6 + a * 2 + k.rand(i + 5), 1, () => k.blob([[-50, 0, 1], [0, -22], [54, 0, 1], [0, 22]], k.a(mid, .2))); }));
    // door ajar, warm inside, a cat flap would be easier
    k.box(170, -300, 220, 460, k.mix(mid, deep, .35), 8); k.box(186, -284, 188, 444, k.lin(0, -280, 0, 160, k.mix(deep, mid, .5), k.mix(mid, glow, .35))); k.poly([[186, -284], [312, -262], [312, 160], [186, 160]], pop); k.poly([[186, -284], [312, -262], [312, 160], [186, 160]], k.grain(k.dark(pop, .4), 200, 0, 330, 60)); k.circle(296, -30, 9, glow); for (const y of [-220, -20]) k.poly([[206, y], [286, y + 8], [286, y + 150], [206, y + 150]], k.dark(pop, .16)); k.box(212, -262, 0.1, 0.1, pale); k.text('18', 280, -326, 38, deep, { weight: 800 });
    // platform and step
    k.box(-60, 160, k.R + 200, 150, k.mix(soft, mid, .25)); k.box(-60, 160, k.R + 200, 150, k.grain(k.a(mid, .9), 0, 180, 0, 330)); k.box(-72, 150, k.R + 200, 22, pale, 5);
    // cap: head → hand → step. The hand holds it by the peak all the way
    const H = 540, grab = k.seg(t, 5.6, 7), dn = k.anti(t, 7.3, 10.2, .05, .02), let1 = k.seg(t, 10.7, 12.2), wave = k.pulse(t, 34, 43, 1.4), pat = k.anti(t, 48.6, 50.6, .04, .03), hd = [30, -112], st = [176, 134];
    const bz = u => [0, 1].map(j => (1 - u) ** 3 * hd[j] + 3 * u * (1 - u) ** 2 * [-150, -60][j] + 3 * u * u * (1 - u) * [120, -10][j] + u ** 3 * st[j]), C = t < 7.3 ? hd : bz(k.max(0, dn)), cr = .2 * k.sin(k.clamp(dn) * k.PI) + .05 * k.settle(t, 10.1, 1), hold = [C[0] - 82 + 28 * k.clamp(dn), C[1] + 27 - 19 * k.clamp(dn)], rest = [-82, 112], L2 = p => [-(p[0] + 28) / H, (p[1] - 304) / H];
    const stroke = 8 * k.sin((t - 50.6) * 1.9) * k.seg(t, 50.6, 51.6), cat = [126 + stroke, 86 - .1 * stroke], hh = pat > 0 ? k.arc(rest, cat, pat, 40) : t < 7.3 ? k.arc(rest, hold, grab, 20) : let1 > 0 ? k.arc(hold, rest, let1, 46) : hold;
    const catX = k.keys(t, [[13, 420], [21, 272, 'soft']]), dip = k.pulse(t, 23.9, 24.8, .35), jump = k.seg(t, 24.7, 25.3, 'lin'), sit = k.settle(t, 25.3, 1, 1.6, 3), sniff = k.pulse(t, 21.2, 24, .7);
    const p = k.person(-28, 304, H, { look: k.cast.ida, hat: 0, pose: 'sit', seat: .27, face: -1, hands: [L2(hh), wave > 0 ? k.lerp([.1, -.35], [.2 + .03 * k.sin(t * 5.5), -.76], wave) : [.1, -.35]], grip: [pat > 0 ? .15 : k.max(.2, k.pulse(t, 6.8, 11, .3)), .3], open: [0, wave > .4 ? 1 : 0], gaze: [pat > .5 ? -.8 : 0, pat > .5 ? .6 : 0], tilt: k.keys(t, [[0, .2], [5.4, .2], [6.6, .02], [9, .12], [12, .02], [30, .05], [34, -.1], [43, -.1], [48, .2], [60, .24]]), mouth: k.keys(t, [[10, .1], [34, .3], [38, .8], [60, .8]]), lean: k.keys(t, [[0, .14], [7, .03], [10, -.07], [14, -.05], [48, -.05], [51, -.09]]) });
    const cap = (x, y, s, r = 0) => k.at(x, y, r, [-s, s], () => { const c = k.cast.ida.topC, b = [[-46, 20, 1], [-52, -14], [-34, -40], [6, -46], [44, -24], [46, 14, 1]]; k.blob(b, c); k.blob(b, k.grain(k.dark(c, .4), 10, -30, -60, 20)); k.line([[-40, -22], [0, -32], [42, -18]], k.light(c, .12), 3); k.blob([[20, 12, 1], [50, 8], [84, 20, 1], [44, 27]], k.dark(c, .3)); k.box(-48, 6, 95, 14, '#D8434E', 5); k.circle(36, 2, 8, glow); });
    { const loaf = k.seg(t, 24.95, 25.4); k.at(k.lerp(catX, 182, jump), k.lerp(152, 146, jump) - 74 * k.sin(jump * k.PI), .22 * k.sin(jump * k.PI), [1 + .05 * dip + .1 * sit, 1 - .16 * dip - .14 * sit], () => k.beast(0, 0, 96 + 6 * jump, { look: k.cast.kefir, pose: loaf > 0 ? 'stand' : 'walk', to: loaf > 0 ? 'loaf' : 'stand', u: loaf > 0 ? loaf : k.seg(t, 20.4, 21), dist: 420 - catX, face: -1, eyes: k.lerp(1, .08, k.seg(t, 50.5, 52)) * k.blink(t, 3), headY: .32 * sniff, tilt: .2 * sniff + .04 * k.sin(t * 9) * sniff - .1 * k.seg(t, 50.4, 52) })); if (pat > 0) k.at(0, 0, 0, 1, () => { const [x, y] = p.palms[0]; k.line([[x - 14, y - 3], [x - 2, y + 4], [x + 13, y + 5]], k.mix(k.cast.ida.skin, k.ambC, k.amb), 15 * k.seg(pat, .75, 1)); }); }
    if (t < 25) k.shadow(st[0], 153, 62, 8, deep, .4 * k.seg(t, 9.4, 10.1)); const full = k.seg(t, 25.1, 25.5); k.at(C[0], C[1] + 18, 0, [1 + .16 * full + .06 * sit, 1 - .16 * full - .08 * sit], () => cap(0, -18, 1, cr + (t < 7.3 ? .02 - .9 * (k.keys(t, [[5.4, 0], [6.6, .02]])) : 0)));
    if (t > 6.9 && t < 11) { const [x, y] = p.palms[0]; k.line([[x + 6, y - 6], [x - 8, y - 2]], k.mix(k.cast.ida.skin, k.ambC, k.amb), 9 * k.seg(t, 6.9, 7.1) * (1 - k.seg(t, 10.7, 10.95))); } // thumb over the peak
    const sd = (x, w) => k.poly([[x, 304], [x + w, 304], [x + w + 520, k.B > 700 ? 760 : 470], [x + 330, k.B > 700 ? 760 : 470]], k.a(mid, .4)); sd(-130, 170);
    });
    k.vignette(mid, .35);
  },
};
