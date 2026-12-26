const boot = (k, x, y, r, s, f = 1) => k.at(x, y, r, [s * f, s], () => { // origin = heel on the ground, toe to +x
  const b = [[-22, -58, 1], [14, -60, 1], [17, -34], [44, -24], [64, -14], [66, -5, 1], [-22, -5, 1], [-25, -28]], c = '#8A4B2E';
  k.blob(b, c); k.blob(b, k.grain(k.a('#3F1D18', .85), 20, -44, -34, 6)); k.box(-24, -7, 91, 8, '#2A1A1E', 3); k.box(-24, -7, 26, 12, '#2A1A1E', 2); k.oval(-4, -59, 18, 5, -.05, '#2A1A1E'); k.range(3, i => k.line([[12 + i * 6, -45 + i * 8], [22 + i * 6, -41 + i * 8]], '#E8C9A0', 2.4)); k.line([[48, -22], [60, -15]], k.a('#F2C9A0', .7), 3);
});
const gait = (k, ph) => [0, .5].map(o => { const p = k.frac(ph + o), fr = .285, bk = -.285; if (p < .6) return [k.lerp(fr, bk, p / .6), 0]; const q = (p - .6) / .4, e = q * q * (3 - 2 * q); return [k.lerp(bk, fr, e), -.085 * k.sin(k.PI * q)]; });
export default {
  uk: 'Уночі взуття важить удвічі більше',
  en: 'Shoes weigh twice as much after midnight',
  draw(g, t, k) { // hallway, a man, two shoes
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = 350, H = 560, wallC = k.mix(bg, bg2, .6), BANG = 17.35;
    const lit = k.seg(t, 20, 20.3) * (1 - k.seg(t, 33, 33.6)), peek = k.pulse(t, 23, 30.5, .9);
    g.save(); g.translate(20, -70); g.scale(1.22, 1.22);
    k.bg(k.dark(wallC, .35), wallC); for (let x = -1216; x < 1200; x += 64) k.box(x, k.T - 60, 26, F - 60 - k.T, k.a(mid, .13));
    k.box(k.L, F - 130, k.W, 130, k.mix(bg2, mid, .25)); k.box(k.L, F - 136, k.W, 12, k.mix(mid, soft, .25)); k.range(20, i => k.box(-1190 + i * 122, F - 108, 98, 82, null, 4, k.a(deep, .3), 3));
    k.box(k.L, F, k.W, k.B, k.dark(bg, .25)); k.range(18, i => k.line([[k.L + i * 130, F], [(k.L + i * 130) * 1.35, k.B]], k.a(deep, .5), 4)); if (k.tall) k.range(9, j => { const y = F + 60 + j * 46 + j * j * 6; k.line([[k.L, y], [k.R, y]], k.a(mid, .2), 5); k.range(5, i => { const x = -520 + i * 260 + (j % 2) * 130; k.line([[x, y], [x * 1.05, y + 52 + j * 12]], k.a(mid, .16), 5); }); }); k.box(k.L, F - 14, k.W, 16, k.mix(deep, bg2, .5));
    // entrance door, light of the stairwell
    const op = 1 - k.anti(t, 3.4, 5.4, .02, 0), dx = -470; k.box(dx - 22, -300, 264, 652, deep, 6); k.box(dx, -280, 220, 630, k.mix(glow, soft, .35)); k.clip([[dx, -280], [dx + 220, -280], [dx + 220, F], [dx, F]], () => k.range(6, i => { k.box(dx + 40 + i * 34, 330 - i * 46, 300, 300, k.mix(k.mix(glow, mid, .55), deep, .1 + i * .07)); k.box(dx + 40 + i * 34, 330 - i * 46, 300, 6, k.mix(glow, pale, .4)); }));
    k.beam([[dx, F], [dx + 220, F], [dx + 760, F + (k.tall ? 700 : 330)], [dx + 80, F + (k.tall ? 700 : 330)]], glow, .5 * op);
    { const w = 220 * (1 - op * .82), s = 30 * op; k.poly([[dx, -280], [dx + w, -280 - s], [dx + w, F + s], [dx, F]], k.mix(pop, deep, .52)); for (const [a, b] of [[.06, .42], [.52, .93]]) { const q = (u, v) => [dx + w * u, k.lerp(-280 - s * u, F + s * u, v)]; k.poly([q(.14, a), q(.86, a), q(.86, b), q(.14, b)], k.a(deep, .24)); k.line([q(.14, b), q(.86, b)], k.a(pop, .5), 3); } k.oval(dx + w * .89, 42, 11 * (1 - op * .6), 11, 0, glow); k.line([[dx + w * .89, 42], [dx + w * .89 - 24 * (1 - op * .7), 44]], glow, 7); }
    // bedroom door with its dangerous strip of light; it opens a hand's width
    k.box(300, -300, 250, 652, deep, 6); k.box(318, -280, 214, 630, k.mix(k.mix(deep, bg, .3), glow, lit)); const pw = 214 * (1 - .13 * peek), px0 = 532 - pw; // hinge on the right
    if (peek > .02) { k.clip([[318, -280], [px0, -280], [px0, F], [318, F]], () => { k.box(318, -280, 60, 630, k.mix(glow, soft, .2)); k.at(326 + 6 * (1 - peek), 196, .06, 1, () => { k.oval(0, 0, 40, 44, 0, '#3A2A3E'); k.oval(-6, 6, 30, 36, 0, '#D9A27C'); k.oval(-16, 0, 4.5, 6 * k.blink(t, 5), 0, '#241a22'); k.line([[-24, -14], [-10, -12]], '#3A2A3E', 4); }); }); }
    k.box(px0, -280, pw, 618, k.mix(bg2, mid, .5)); k.box(px0, -280, pw, 618, k.grain(k.a(deep, .8), 420, -200, 300, 330)); for (const [y, h] of [[-240, 230], [40, 250]]) { k.box(px0 + 28, y, pw - 56, h, k.a(deep, .25), 6); k.line([[px0 + 30, y + h], [px0 + pw - 30, y + h]], k.a(soft, .4), 3); } k.circle(px0 + 22, 20, 10, soft); k.line([[px0 + 22, 20], [px0 + 46, 22]], soft, 7);
    k.box(318, 338, 214, 12, k.mix(deep, glow, lit)); k.beam([[318, F], [532, F], [640, F + (k.tall ? 420 : 200)], [150, F + (k.tall ? 420 : 200)]], glow, .7 * lit); k.glow(425, F, 260, glow, .6 * lit);
    // coats on their pegs
    k.box(-190, -196, 440, 22, k.mix(mid, soft, .1), 5); k.box(-190, -178, 440, 5, k.a(deep, .5));
    [[-128, k.mix(pop, bg, .45), 300, 1], [150, '#5F7250', 236, 0]].forEach(([x, c, h, long], i) => { const s = .012 * k.osc(t, 4, i * .3) + k.settle(t, 5.3, .07, .7, .8) + k.settle(t, BANG, .04, 1, 1.4), C = k.mix(c, bg, .3);
      k.tube([[x, -186], [x, -160], [x + 12, -164]], 7, soft); k.at(x, -170, s, 1, () => { k.tube([[-40, 40], [-60, 110], [-56, h * .72]], [36, 34, 28], k.dark(C, .22)); k.tube([[40, 40], [60, 110], [56, h * .72]], [36, 34, 28], k.dark(C, .3)); const p = [[-14, 0, 1], [14, 0, 1], [48, 26], [50, 90], [62, h, 1], [2, h + 4, 1], [-62, h, 1], [-50, 90], [-48, 26]]; k.blob(p, C); k.blob(p, k.grain(k.a(deep, .8), 20, 40, -56, h)); k.line([[0, 40], [2, h]], k.a(deep, .5), 3); k.blob([[-14, 0, 1], [0, 46, 1], [-34, 34]], k.light(C, .1)); k.blob([[14, 0, 1], [0, 46, 1], [34, 34]], k.light(C, .06)); k.range(long ? 4 : 3, j => k.circle(-9, 76 + j * 44, 5, k.dark(C, .5))); k.box(22, h * .55, 30, 8, k.dark(C, .3), 3); }); });
    k.tube([[36, -186], [36, -160], [48, -164]], 7, soft); { const s = k.settle(t, BANG, .1, 1.1, 1.2); k.at(36, -168, s, 1, () => { k.oval(0, 34, 62, 13, 0, '#3B3F55'); k.blob([[-38, 32, 1], [-32, -14], [0, -6], [32, -14], [38, 32, 1]], '#4A4F6A'); k.box(-37, 18, 74, 12, pop); }); }
    // umbrella stand
    k.shadow(246, F + 4, 60, 10); { const rat = k.settle(t, BANG, .05, 5, 3); k.at(232, F, rat, 1, () => { k.tube([[0, -60], [-6, -232], [-14, -262], [-34, -258], [-34, -240]], 9, '#6B4A3A'); k.blob([[-14, -60], [-16, -150], [-6, -210, 1], [8, -150], [10, -60]], k.dark(pop, .35)); }); k.at(258, F, -rat, 1, () => { k.blob([[-10, -60], [-9, -170], [0, -216, 1], [12, -170], [12, -60]], '#3E6C74'); k.line([[0, -210], [4, -250]], soft, 6); }); const st = [[202, F - 130, 1], [290, F - 130, 1], [280, F, 1], [212, F, 1]]; k.blob(st, k.mix(mid, deep, .25)); k.blob(st, k.grain(k.a(deep, .8), 260, 230, 200, 340)); k.oval(246, F - 130, 44, 8, 0, null, soft, 4); k.line([[208, F - 40], [284, F - 40]], k.a(soft, .5), 5); }
    k.oval(-20, F + 26, 200, 20, 0, k.mix(pop, deep, .6)); k.oval(-20, F + 25, 176, 15, 0, null, k.a(glow, .3), 3);
    // the man. Every pose is one mixture: walk in, first shoe, fright, second shoe, bow, tiptoe out
    const wk = k.spline(t, [[0, -330], [1, -262], [3.6, -60], [4.6, -6], [5.2, 0], [6, 0]]), gone = k.keys(t, [[50.4, 0], [59.4, 330, 'lin']]) * (1 - .08 * k.max(0, k.sin((t - 50.4) * 3.1)) * k.seg(t, 51, 52)), x = -20 + wk + gone;
    const walkA = 1 - k.seg(t, 4.5, 5.3), walkB = k.seg(t, 50.2, 51), cy = .95 * H, gf = t < 20 ? gait(k, (wk + 330) / cy + .1) : gait(k, gone / cy + .55), w = k.max(walkA, walkB);
    const l1 = k.keys(t, [[7.6, 0], [9.2, 1], [15.6, 1], [16.5, 0]]), l2 = k.keys(t, [[35, 0], [37, 1], [42.4, 1], [43.6, 0]]), tug = k.pulse(t, 10, 12.4, .3) * k.sin(t * 11) + k.pulse(t, 38, 40.4, .3) * k.sin(t * 6), li = k.max(l1, l2);
    const scare = k.seg(t, BANG, BANG + .22) * (1 - k.seg(t, 33.8, 35)), hop = k.pulse(t, BANG, BANG + .45, .2), down = k.seg(t, 44, 46.4) * (1 - k.seg(t, 48.4, 50)), tip = k.seg(t, 50, 51);
    const mixP = (a, b, u) => [k.lerp(a[0], b[0], u), k.lerp(a[1], b[1], u)]; let f0 = [.05, 0], f1 = [-.045, 0], h0 = [.1, -.44], h1 = [-.02, -.43];
    f0 = mixP(f0, [.2, -.27], l1); f1 = mixP(f1, [.17, -.28], l2); f0 = mixP(f0, gf[0], w); f1 = mixP(f1, gf[1], w);
    h0 = mixP(h0, [.27 + .01 * tug, -.33 + .012 * tug], k.max(l1, l2, k.seg(t, 9, 10) * (1 - k.seg(t, 16.4, 16.7)), k.seg(t, 37, 38) * (1 - k.seg(t, 44, 45)))); h1 = mixP(h1, [.21, -.31], k.max(l1 * (1 - k.seg(t, 12.6, 13.6)), l2 * (1 - k.seg(t, 40.6, 41.6)))); h0 = mixP(h0, [.17, -.82], scare); h1 = mixP(h1, [-.17, -.8], scare); h0 = mixP(h0, [.31, -.125], down); h1 = mixP(h1, [.16, -.3], down); h0 = mixP(h0, [.1 + .5 * gf[1][0], -.43], walkA); h1 = mixP(h1, [.0 + .5 * gf[0][0], -.43], walkA); h0 = mixP(h0, [.15, -.68], tip); h1 = mixP(h1, [.05, -.66], tip);
    const look = { skin: '#D9A27C', style: 'bald', stache: 1, hair: '#4B2A1E', top: 'coat', topC: '#6A7FA8', botC: '#2C3450', shoe: '#E9E3CF', bulk: 1.25, scarf: pop }, wob = (.035 * k.sin(t * 5.2) + .02 * k.sin(t * 3.1)) * li;
    k.shadow(x, F + 8, 120, 14);
    const opt = { look, feet: [f0, f1], pitch: [-.35 * l1 + (tip ? .35 : 0) * w, -.35 * l2 + (tip ? .35 : 0) * w], hands: [h0, h1], hip: [-.07 * down - .02 * li, .15 * down - .03 * hop + .012 * k.abs(gf[0][0]) * w * 2], lean: wob + .13 * li + .5 * down + .06 * w, tilt: scare * -.12 + .12 * li + .1 * down, eyes: scare > .3 ? 1.35 : k.lerp(1, .5, li) * k.blink(t), brow: scare, mouth: scare > .4 ? 'o' : k.lerp(.1, .95, k.seg(t, 47, 49)), gaze: [.9 * scare, 0], wind: .25 * w + .2 * hop, amb: .24, open: [scare, scare], grip: [li > .3 || down > .2 ? 1 : .35, .5] };
    let p; g.save(); g.beginPath(); g.rect(0, 0, 0, 0); g.clip(); p = k.person(x, F + 4, H, opt); g.restore();
    const [ax, ay] = p.palms[0], [bx, by] = p.feet[0], [cx, cyy] = p.feet[1], S = .94, held = (u, fx, fy) => { const v = k.seg(t, 46, 46.6); boot(k, k.lerp(k.lerp(fx - 3, ax + 6, u), 92, v), k.lerp(k.lerp(fy + 19, ay + 54, u), F + 10, v), k.lerp(-.35, .12 + .06 * k.sin(t * 2.6), u) * (1 - v), S); };
    // far shoe
    if (t >= 40.5 && t < 46.6) held(k.seg(t, 40.5, 41.2), cx, cyy); 
    p = k.person(x, F + 4, H, opt);
    if (t < 40.5) boot(k, cx - 3, cyy + 19, -.35 * l2, S);
    if (t < 12.5) boot(k, bx - 3, by + 19, -.35 * l1, S); else if (t < 16.6) held(k.seg(t, 12.5, 13.2), bx, by); else { const d = k.drop(t, 16.6, 176, F + 10, { bounce: .34, g: 1250 }), u = k.clamp((t - 16.6) / 1.1); boot(k, 118 + 62 * k.E.out(u), k.min(d.y, F + 10), t < BANG + .5 ? 1.5 * k.sin(k.clamp((t - 16.6) / .95) * k.PI) : 0, S); }
    if (t >= 46.6) boot(k, 78 + 14, F + 10, 0, S); 
    // the bang itself
    const bang = (t - BANG + .05) / .8; if (bang > 0 && bang < 1) k.range(9, i => { const a = -k.PI * (i + .5) / 9, r = 70 + 150 * k.E.out(bang); k.line([[190 + k.cos(a) * r, F - 4 + k.sin(a) * r * .8], [190 + k.cos(a) * (r + 70 * (1 - bang)), F - 4 + k.sin(a) * (r + 70 * (1 - bang)) * .8]], k.a(glow, 1 - bang), 8); });
    g.restore(); k.vignette(deep, .6);
  },
};
