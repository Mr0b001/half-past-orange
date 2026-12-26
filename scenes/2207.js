export default {
  uk: 'Другу рукавичку він дов’яже до півночі',
  en: 'He’ll finish the second mitten by midnight',
  draw(g, t, k) { // the bouncer at the club door
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = 392, cy = '#49D9CF', beat = .5 + .5 * k.cos(t * 12.4);
    k.bg(k.mix(bg, deep, .35)); k.at(0, k.tall ? 0 : -14, 0, k.tall ? 1 : 1.1, () => {
    const o = 60; for (let j = -14; j < 12; j++) for (let i = -9; i < 10; i++) k.box(i * 130 + (j % 2 ? 65 : 0), j * o - 80, 124, 54, k.a(k.mix(bg2, deep, .3 + .25 * k.rand(i * 31 + j)), .5), 3);
    k.box(k.L, F - 30, k.W, k.B, k.mix(deep, mid, .3)); k.box(k.L, F - 30, k.W, 10, k.mix(mid, deep, .3)); g.fillStyle = k.speck(k.a(soft, .3), .1); g.fillRect(k.L, F - 20, k.W, k.B);
    // the door and what is behind it
    const guests = [[4, 0], [7, 0], [16, 0]], lady = k.keys(t, [[24, -1220], [33, -268, 'lin'], [46, -268], [56.3, 540, 'lin']]), op = k.max(k.pulse(t, 10.8, 16, .8), k.pulse(t, 21.2, 25.9, .8), k.pulse(t, 50.6, 57.6, .9));
    k.box(196, -330, 268, F + 304, deep, 8); k.box(214, -312, 232, F + 286, k.mix(k.mix(bg2, pop, .55), glow, .2 + .2 * beat)); k.clip([[214, -312], [446, -312], [446, F - 26], [214, F - 26]], () => k.range(5, i => { const a = t * .9 + i * 1.3; k.beam([[322, -330], [338, -330], [330 + 260 * k.sin(a) + 40, F], [330 + 260 * k.sin(a) - 40, F]], i % 2 ? cy : glow, .7); }));
    k.beam([[214, F - 30], [446, F - 30], [560, F + 200], [40, F + 200]], k.mix(pop, glow, .4), .55 * op + .05);
    // guests walk in; the doorway hides them
    const go = (x, h, look) => { if (x < k.L - 120 || x > 520) return; k.clip([[k.L - 200, k.T], [446, k.T], [446, F - 26 > 0 ? k.B : 0], [k.L - 200, k.B]], () => { k.shadow(x, F + 4, 60, 9); k.person(x, F, h, { look, pose: 'walk', dist: x + 900, amb: .28, mouth: .7 }); }); };
    const sp = 118; go(-900 + sp * (t - 3), 470, { skin: '#D9A27C', hair: '#E9C46A', style: 'afro', top: 'jacket', topC: '#E85D75', botC: '#26305E', shoe: pale }); go(-1010 + sp * (t - 3), 510, { skin: '#6F4631', hair: '#17121A', style: 'short', topC: '#3E8E85', botC: '#CBB894', hat: 'beanie', hatC: glow }); go(-900 + sp * (t - 13), 490, { skin: '#F0C7AC', hair: '#7A3E8E', style: 'mop', top: 'dress', topC: '#8C6BE0', legs: '#2A2540', shoe: pop });
    // door leaf, half open: slides like a shutter of dark steel
    k.box(446 - 232 * (1 - op), -312, 232 * (1 - op), F + 286, k.mix(deep, mid, .42), 4); if (op < .9) { k.box(446 - 232 * (1 - op) + 16, -20, 12, 90, soft, 5); k.box(446 - 232 * (1 - op), -312, 232 * (1 - op), F + 286, k.grain(k.a(deep, .8), 300, -200, 460, 300), 4); } 
    // neon over the door
    const n = Array.from({ length: 10 }, (_, i) => [150 + i * 40, -392 + (i % 2 ? 34 : -34) * (.7 + .3 * k.sin(i * 2 + t * 3))]); for (const [w, c] of [[34, k.a(cy, .25)], [12, cy], [4, pale]]) k.line(n, c, w, { smooth: false }); k.glow(330, -390, 330, cy, .5);
    // lady with the authority of forty mittens
    const bend = k.pulse(t, 33.5, 46, 1.2), ll = { skin: '#EFC7AD', hair: '#F1ECE4', style: 'bun', glasses: 1, top: 'longcoat', topC: '#A4476B', botC: '#4A3550', shoe: '#2A1E2C' };
    // the man himself
    const mx = -70, my = F + 34, h = 590, st = k.osc(t, .85), knit = t > 34 && t < 45 ? .25 : 1, show = k.seg(t, 55, 57.5), lk = k.keys(t, [[8, 0], [10, -.9], [12.5, .6], [15.6, .6], [17, 0], [20, -.7], [24, .6], [26, 0], [31, -.95], [46, -.95], [50, .7], [54, .7], [56, 0]]);
    k.shadow(mx, my + 4, 170, 18); const ball = [mx - 104 + 8 * k.sin(t * 1.3), my - 6];
    const p = k.person(mx, my, h, { look: { skin: '#B97A56', hair: '#1E1820', style: 'bald', beard: 1, top: 'jacket', topC: '#2B3050', botC: '#1B1F38', shoe: '#0E1020', bulk: 1.75 }, view: 'front', turn: lk, amb: .2, tilt: k.abs(lk) < .15 ? .1 : 0, gaze: [lk, k.abs(lk) < .2 ? 1 : .1], hands: [[.075 + .012 * st * knit + .13 * show, -.545 - .02 * st * knit - .2 * show], [-.075 - .012 * st * knit, -.545 + .02 * st * knit]], brow: k.keys(t, [[36, 0], [38, .9], [44, .9], [46, .1]]), mouth: k.lerp(k.lerp(.1, .4, bend), 1, show) });
    { const [ex, ey] = p.head, R = p.headR, s = lk > .2 ? -1 : 1; k.oval(ex - s * R * .9, ey + 6, 6, 10, 0, pale); k.line([[ex - s * R * .9, ey + 14], [ex - s * R * .98, ey + 40], [ex - s * R * .7, ey + 62]], pale, 3); } // earpiece
    const [a, b] = p.hands, mt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 12];
    k.line([[ball[0], ball[1]], [ball[0] - 22, my - 120], [mx - 118, my - 230], [b[0], b[1]]], pop, 3.5); k.circle(ball[0], ball[1], 34, pop); k.circle(ball[0], ball[1], 34, k.grain(k.dark(pop, .4), ball[0], ball[1] - 10, ball[0] + 20, ball[1] + 34)); k.range(3, i => k.line([[ball[0] - 26, ball[1] - 14 + i * 14], [ball[0], ball[1] - 22 + i * 14], [ball[0] + 26, ball[1] - 12 + i * 14]], k.dark(pop, .25), 3));
    const len = 26 + 34 * k.clamp(t / 55), mit = (x, y, L, s = 1, r = 0) => k.at(x, y, r, s, () => { k.box(-24, 0, 48, L, pop, [4, 4, 22, 22]); if (L > 48) k.oval(30, 26, 11, 19, -.5, pop); k.box(-27, -7, 54, 16, pale, 6); k.range(k.max(0, k.floor((L - 16) / 11)), i => k.line([[-20, 14 + i * 11], [20, 14 + i * 11]], k.dark(pop, .2), 2.5)); });
    { const q = k.seg(t, 54.8, 56), n = k.seg(t, 54.9, 55.7), M = [k.lerp(mt[0], a[0], q), k.lerp(mt[1], a[1] - 58, q)], L = (p, r) => k.line(p.map((v, i) => k.lerp(v, r[i], n)), pale, 6); mit(M[0], M[1], k.lerp(len, 62, q), 1 + .1 * q, .1 * k.osc(t, 1.4) * q); L([[a[0] + 46, a[1] - 44 + 10 * st], [mt[0] - 14, mt[1] + 4]], [[b[0] - 24, b[1] - 48], [b[0] + 36, b[1] + 6]]); L([[b[0] - 46, b[1] - 44 - 10 * st], [mt[0] + 14, mt[1] + 4]], [[b[0] - 40, b[1] - 40], [b[0] + 30, b[1] + 14]]); }
    k.at(mx - 100, my - 250, .1, .62, () => mit(0, 0, 62)); // the first one waits in the pocket
    k.box(mx - 126, my - 236, 48, 10, '#1B1F38', 4);
    if (lady < 520) k.clip([[k.L - 200, k.T], [446, k.T], [446, k.B], [k.L - 200, k.B]], () => { const wk = k.pulse(t, 24, 33.2, .4) + k.seg(t, 46, 46.5), y = F + 40 - 40 * k.seg(t, 50, 53); k.shadow(lady, y + 4, 60, 9); k.person(lady, y, 420, { look: ll, pose: 'stand', to: 'walk', u: wk, reach: 1 - wk, dist: lady + 900, amb: .2, lean: .1 * bend, tilt: .12 * bend, hands: [[k.lerp(.1, .29 + .012 * k.osc(t, .7), bend), k.lerp(-.4, -.66 + .012 * k.osc(t, .45), bend)], [.08, -.42]], mouth: [.4, 'open', bend * k.seg(k.sin(t * 7), -.4, .4)] }); });
    // rope
    for (const x of [110, -560]) { k.box(x - 7, F - 130, 14, 176, glow, 6); k.circle(x, F - 136, 14, glow); k.oval(x, F + 46, 34, 9, 0, k.mix(glow, deep, .3)); }
    k.glow(330, 0, 500, pop, .22 + .1 * beat); }); k.vignette(deep, .55);
  },
};
