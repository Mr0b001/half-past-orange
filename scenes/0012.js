export default {
  uk: 'Під намальованим обличчям працювало справжнє',
  en: 'Under the painted face a real one was working',
  draw(g, t, k) { // dressing-room mirror; he comes back from the birthday
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, red = '#E8344A';
    k.bg(k.dark(bg, .25), k.mix(bg, bg2, .5)); k.range(14, i => k.box(-900 + i * 134, k.T, 66, k.H, k.a(bg2, .35)));
    k.box(-440, -470, 880, 860, k.mix('#6B4A3A', deep, .35), 40); k.box(-400, -430, 800, 780, k.lin(-400, -430, 400, 350, k.mix(bg2, mid, .5), k.mix(bg, bg2, .5)), 22);
    const off = i => k.seg(t, 53 + i * .22, 53.2 + i * .22); // bulbs
    // face in the mirror
    const w1 = k.seg(t, 8, 13), w2 = k.seg(t, 15, 21), nose = k.seg(t, 26, 27.2, 'lin'), w3 = k.seg(t, 31, 38), wig = k.anti(t, 42, 44, .02, 0), sk = '#D3A07E', wy = 0;
    const talk = k.seg(t, 46, 49), X = 0, Y = -30 + 4 * k.wob(t, 1, .4), R = 205, tl = .05 * k.wob(t, 3, .35) + .05 * k.pulse(t, 8, 21, 2) - .06 * k.pulse(t, 30, 38, 2);
    k.clip(c => c.roundRect(-400, -430, 800, 780, 22), () => {
      k.box(150, -330, 170, 420, k.mix(mid, deep, .3), 4); k.box(168, -312, 134, 390, k.mix(bg, deep, .4)); // door behind him
      k.face(X, Y, R, { look: { skin: sk, hair: '#8E8C90', style: 'ring', topC: '#5AA5A0' }, view: 'front', turn: .1 * k.wob(t, 7, .3), tilt: tl, amb: .12, eyes: k.blink(t, 1) * (1 - .75 * k.max(k.pulse(t, 8, 12.4, .6), k.pulse(t, 15, 18, .6))), gaze: [.4 * k.wob(t, 8, .4), .1], mouth: k.lerp(-.35, .5, talk), brow: k.lerp(-.2, .35, talk) });
      k.at(X, Y, tl, 1, () => {
        const wh = '#F6F2EA', paintArea = (pts, gone, c, dir) => { if (gone < 1) k.clip([[-400, -400], [400, -400], [400, 400], [-400, 400]], () => k.clip(dir > 0 ? [[-300 + 520 * gone, -400], [400, -400], [400, 400], [-300 + 520 * gone, 400]] : [[-400, -400], [400, -400], [400, 300 - 420 * gone], [-400, 300 - 420 * gone]], () => { k.blob(pts, c); })); };
        for (const [s, u] of [[-1, w1], [1, w2]]) { paintArea([[s * 40, -10], [s * 72, -86], [s * 108, -10], [s * 72, 66]], u, k.a(wh, .92), 1); if (u < .75) { k.poly([[s * 72 - 9, -84], [s * 72, -108], [s * 72 + 9, -84]], '#3FA7C9'); k.poly([[s * 72 - 9, 62], [s * 72, 92], [s * 72 + 9, 62]], '#3FA7C9'); } const o = k.blink(t, 1) * (1 - .75 * k.max(k.pulse(t, 8, 12.4, .6), k.pulse(t, 15, 18, .6))); if (u < .7) { k.oval(s * 72, 4, 13, 18 * k.max(.12, o), 0, '#241a22'); if (o > .5) k.circle(s * 72 + 4, -3, 4, '#fff'); } else if (u < 1) k.range(5, i => k.circle(s * 72 + 30 - i * 14, 40 + 9 * k.rand(i), 8 * (1 - u) * 3, k.a(wh, .7))); }
        const mo = [[-120, 92, 1], [-60, 108], [0, 112], [60, 108], [120, 92, 1], [96, 150], [0, 184], [-96, 150]]; paintArea(mo, w3, k.a(wh, .94), 1); if (w3 < .98) k.clip([[-300 + 520 * w3, -400], [400, -400], [400, 400], [-300 + 520 * w3, 400]], () => { k.line([[-98, 112], [-50, 140], [0, 148], [50, 140], [98, 112]], red, 20); });
        if (w3 > .05) k.range(7, i => { const a = k.rand(i, -90, 90); if (a < -300 + 520 * w3) k.line([[a, 120 + 40 * k.rand(i + 9)], [a + 26, 114 + 40 * k.rand(i + 9)]], k.a(red, .28 * (1 - k.seg(t, 44, 50))), 9); });
        if (nose < 1) { const ny = 330 * nose * nose, nx = 60 * nose; k.circle(6 + nx, 42 + ny, 36, red); k.circle(6 + nx, 42 + ny, 36, k.grain('#8E1B30', 0 + nx, 34 + ny, 36 + nx, 80 + ny)); k.oval(-6 + nx, 28 + ny, 9, 6, -.6, k.a('#fff', .7)); } else { k.circle(6, 46, 20, k.a(red, .22 * (1 - k.seg(t, 40, 56)))); }
        // wig
        if (wig < .999) k.at(0, -560 * wig, .03 * k.sin(t * 9) * k.pulse(t, 42, 44, .4), 1, () => { for (const [a, b, r] of [[-196, -30, 62], [-220, 50, 54], [-170, -120, 66], [196, -30, 62], [220, 50, 54], [170, -120, 66], [-110, -190, 60], [110, -190, 60], [0, -216, 62]]) { k.circle(a, b, r, '#D98A2B'); k.circle(a, b, r, k.grain(k.a('#8A3F16', .8), a, b - 10, a + r, b + r)); } k.at(34, -262 - wy * .2, .22, 1, () => { k.poly([[-52, 0], [52, 0], [0, -120]], '#3FB8A8'); for (const q of [20, 60]) k.circle(-14 + q * .4, -q, 9, pale); k.circle(0, -122, 16, pale); }); });
      });
      // hands that wipe
      const slv = '#5AA5A0', arm = (x, y, z, o) => { const c = k.cos(o.rot), n = k.sin(o.rot); { const cc = k.mix(slv, k.ambC, .1), S = [c > 0 ? -215 : 215, 310], E = [x - c * z * 2.13, y - n * z * 2.13]; k.tube([S, E], [z * .74, z * .53], cc); k.tube([S, E], [z * .74, z * .53], k.grain(k.a(k.dark(cc, .4), .8), E[0] - 40, E[1] - 140, E[0], E[1] + 60)); } k.hand(x, y, z, { skin: sk, sleeve: slv, amb: .12, ...o }); };
      const wipe = (a, b, x0, y0, x1, y1) => { const come = k.seg(t, a - 1.1, a, 'out'), go = k.seg(t, b + .2, b + 1.3, 'in'); if (come <= 0 || go >= 1) return; const u = k.clamp((t - a) / (b - a)), rub = come * (1 - go), p = [k.lerp(x0, x1, u) + 15 * k.sin(t * 11) * rub, k.lerp(y0, y1, u) + 9 * k.cos(t * 9) * rub], [x, y] = go > 0 ? k.arc(p, [330, 620], go, 30) : k.arc([330, 620], p, come, 60), cc = t > 30 ? red : '#3FA7C9';
        const pd = [[x - 58, y - 30], [x - 14, y - 52], [x + 46, y - 38], [x + 56, y + 14], [x + 10, y + 46], [x - 48, y + 30]]; k.blob(pd.map(q => [q[0] + 6, q[1] + 9]), k.a(deep, .25)); k.blob(pd, pale); k.blob(pd, k.grain(k.a(cc, .3 + .5 * u), x + 30, y - 40, x - 50, y + 30));
        arm(x + 118, y + 106, 200, { rot: -2.42 + .05 * k.sin(t * 11), flip: true, curl: [.34, .2, .24, .3, .36] }); };
      wipe(8, 13, X - 112, Y, X - 34, Y + 10); wipe(15, 21, X + 30, Y, X + 112, Y + 10); wipe(31, 38, X - 116, Y + 134, X + 116, Y + 130);
      // two fingers and a small pop for the nose
      { const come = k.seg(t, 23.6, 25.3, 'out'), tug = k.pulse(t, 25.4, 26, .3), off0 = k.seg(t, 26, 26.4), go = k.seg(t, 26.5, 27.8, 'in'); if (come > 0 && go < 1) { const at0 = [X + 36 + 10 * tug, Y + 50 + 6 * tug], q = go > 0 ? k.arc([at0[0] + 46, at0[1] + 22], [340, 640], go, 0) : off0 > 0 ? k.arc(at0, [at0[0] + 46, at0[1] + 22], off0, 10) : k.arc([340, 640], at0, come, 60), z = 190, r = -2.5, c = k.cos(r), n = k.sin(r), px = .74 * z, py = -.03 * z; arm(q[0] - (px * c + py * n), q[1] - (px * n - py * c), z, { rot: r, flip: true, pose: 'pinch' }); } }
      // the wig goes up in both hands
      { const come = k.seg(t, 40.6, 41.7, 'out'), lift = k.anti(t, 42, 44, .02, 0); if (come > 0 && t < 45.7) for (const s of [-1, 1]) { const g0 = [s * 248, Y + 18 - 560 * lift], dn = k.seg(t, 44.1, 45.7, 'io'), q = dn > 0 ? k.arc(g0, [s * 420, 700], dn, s * -40) : k.arc([s * 420, 700], g0, come, 40), cl = k.seg(t, 41.6, 41.9) * (1 - k.seg(t, 44, 44.3)); arm(q[0] + s * 58, q[1] + 116, 180, { rot: s > 0 ? -2.05 : -1.09, flip: s > 0, curl: [.15 + .3 * cl, .15 + .4 * cl, .2 + .4 * cl, .25 + .4 * cl, .3 + .4 * cl] }); } }
      k.poly([[-400, -430], [-250, -430], [-400, -60]], k.a(pale, .07)); k.poly([[-190, -430], [-130, -430], [-400, 200], [-400, 60]], k.a(pale, .06));
    });
    // bulbs round the mirror
    const B = [-1, 1].flatMap(s => [0, 1, 2, 3, 4].map(i => [s * 420, -400 + i * 165])).concat([-1, 0, 1].map(i => [i * 210, -450])); B.forEach(([x, y], i) => { const l = (1 - off(i % 7)) * (i === 3 ? (k.wob(t, 9, 6) > -.4 ? 1 : .3) : 1); k.circle(x, y, 22, k.mix(k.mix(mid, deep, .3), k.mix(glow, pale, .4), l)); k.glow(x, y, 130, glow, .55 * l); });
    // table with the evening on it
    k.box(k.L, 380, k.W, k.B, k.mix('#6B4A3A', deep, .5)); k.box(k.L, 376, k.W, 12, k.mix('#6B4A3A', mid, .35)); const jar = (x, c, w, h) => { k.box(x, 440 - h, w, h, c, 8); k.box(x, 440 - h, w, h, k.grain(k.a(deep, .7), x, 440 - h, x + w, 450), 8); k.box(x - 4, 432 - h, w + 8, 16, pale, 5); }; jar(-330, pale, 70, 54); jar(-250, red, 54, 40); jar(-185, '#3FA7C9', 54, 40);
    if (nose >= 1) { const u = t - 27.2, bx = 120 + 90 * (1 - Math.exp(-u * 1.2)), byy = 404 - 60 * k.abs(k.sin(u * 5)) * Math.exp(-u * 1.7); k.circle(bx, byy, 34, red); k.circle(bx, byy, 34, k.grain('#8E1B30', bx, byy - 8, bx + 30, byy + 34)); k.oval(bx - 12, byy - 14, 8, 5, -.6, k.a('#fff', .7)); }
    k.range(5, i => { const v = k.seg(t, [13, 21, 38, 38, 38][i], [14, 22, 39, 39, 39][i]); if (v > 0 && i < 3) k.blob([[300 + i * 44, 432 + 200 * (1 - v)], [330 + i * 44, 396 + 200 * (1 - v)], [366 + i * 44, 412 + 200 * (1 - v)], [372 + i * 44, 440 + 200 * (1 - v)], [330 + i * 44, 448 + 200 * (1 - v)]], k.mix(pale, i === 2 ? red : '#3FA7C9', .25)); });
    k.vignette(deep, .6 + .2 * off(6));
  },
};
