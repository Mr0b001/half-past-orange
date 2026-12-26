export default {
  uk: 'Контрабас іде поруч, хоч його й несуть',
  en: 'The double bass walks beside him while being carried',
  draw(g, t, k) { // Teo, the case, and what their shadow does
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 330, D = q => k.spline(q, [[0, 0], [45, 4050], [47.5, 4150], [50.5, 4150], [53, 4250], [60, 4900]]), d = D(t), v = (D(t + .1) - D(t - .1)) / .2; k.bg(k.mix(mid, deep, .1), k.mix(bg, mid, .3));
    k.at(0, 0, 0, 1, () => { g.translate(0, 348); g.scale(1.2, 1.2); g.translate(0, -345);
    const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L - 500 + o) / w), b = k.floor((k.R + 300 + o) / w); for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 90), i); };
    // a long plastered wall with garden behind
    strip(.5, 330, (x, r) => { k.tube([[x, -200], [x + 10, -430]], 22, deep); k.range(4, j => k.circle(x + (j - 1.5) * 66, -400 - 40 * (j % 2) - r * 50, 74, k.mix(k.mix('#4F7A55', deep, .55), mid, .12 * j))); }); const wall = k.mix(bg, bg2, .35); k.box(k.L, -250, k.W, Y + 250, wall); k.box(k.L, -266, k.W, 26, k.mix(mid, deep, .2)); strip(1, 410, (x, r, i) => { k.poly([[x, -100 + r * 260], [x + 60, -130 + r * 260], [x + 130, -90 + r * 260], [x + 100, -40 + r * 260], [x + 30, -50 + r * 260]], k.a(k.mix('#B47B4B', mid, .3), .35)); if (i % 3 === 0) { k.box(x + 200, -90, 150, Y + 90, k.mix(deep, pop, .25), [75, 75, 0, 0]); k.circle(x + 326, 130, 7, glow); } });
    k.box(k.L, Y - 6, k.W, k.B, k.mix(mid, deep, .45)); k.box(k.L, Y - 8, k.W, 9, k.mix(soft, mid, .3)); strip(1, 170, x => k.line([[x, Y + 6], [x - 80, k.B]], k.a(deep, .35), 4));
    const LW = 980, near = (k.frac((d - 20) / LW) - .5) * -LW; // nearest lamp
    strip(1, LW, x => { const X = x + 20 + LW / 2 - 20 + 0; k.glow(X, -60, 520, glow, .5); k.oval(X, Y + 40, 330, 50, 0, k.a(glow, .3)); });
    const lamps = []; strip(1, LW, x => lamps.push(x + LW / 2)); lamps.forEach(X => k.beam([[X - 30, -330], [X + 30, -330], [X + 330, Y + 40], [X - 330, Y + 40]], glow, .32));
    const Lx = lamps.reduce((p, c) => (k.abs(c) < k.abs(p) ? c : p), 9e9), off = k.clamp(-Lx / 420, -1.1, 1.1), dim = 1 - k.seg(k.abs(Lx), 380, 484);
    // case, reused by the man and by his shadow
    const C = [[-6, -300], [22, -292], [26, -206], [58, -150], [44, -96], [74, -30], [40, 26], [-40, 26], [-74, -30], [-44, -96], [-58, -150], [-26, -206], [-22, -292]];
    // the shadow couple: starts as one lump, then the bass grows legs
    const free = k.seg(t, 13, 18) * (1 - k.seg(t, 46.4, 47.6)), dance = k.pulse(t, 23, 46, 1.4), sc = 1.32 + .1 * k.cos(off * 2), sx = off * 250 + 10, sy = Y - 6, sh = k.mix(mid, deep, .55), beat = t * 3.1, hold = { skin: sh, hair: sh, topC: sh, botC: sh, shoe: sh }, turn = dance * k.sin(beat * .5), wk = k.seg(v, 12, 80), tn = k.turn(t, [[15.3, -1], [46.7, 1]]), sd = t < 15.5 ? d : t < 46.9 ? 2 * D(15.5) - d : d;
    k.alpha(.62 * dim, () => k.layer(() => { const mx = sx + 0, bx = sx - 118 - 40 * free - 26 * dance * k.sin(beat * .5), up = dance * 16 * k.abs(k.sin(beat)); k.person(mx + 36 * dance, sy, 400 * sc, { look: { ...k.cast.teo, ...hold, glasses: 0 }, face: tn, pose: 'stand', to: 'walk', u: wk * (1 - k.pulse(t, 14.6, 16.5, .5)) * (1 - k.pulse(t, 46.2, 47.6, .4)), dist: sd, amb: 0, hands: [[k.lerp(.12, .3, free), k.lerp(-.5, -.78 - .12 * dance, free)], [.24 * free, -.56]], reach: k.seg(free, .05, .6) * k.seg(k.abs(tn), .6, 1), lean: .06 * dance * k.sin(beat) });
      k.at(bx, sy - 128 * sc * (.7 + .3 * free) - up, k.lerp(.2, 0, free) + .16 * turn, sc * 1.02, () => { k.blob(C, sh); if (free > .05) { const st = k.sin(d / 42) * 24 * free; for (const s of [-1, 1]) { const l = 72 * free; k.line([[s * 22, 14], [s * 22 + s * st * .4, 14 + l * .55], [s * 22 + s * st, 14 + l]], sh, 17, { smooth: false }); k.oval(s * 22 + s * st + 9, 16 + l, 19, 8, 0, sh); } k.tube([[36, -140], [70, -150], [k.lerp(50, 112, free), -146 - 30 * dance]], [22, 18, 14], sh); k.oval(0, -300, 46 * free, 9 * free, 0, sh); k.blob([[-27 * free, -300, 1], [-22 * free, -300 - 36 * free], [22 * free, -300 - 36 * free], [27 * free, -300, 1]], sh); } }); }, { alpha: 1 }));
    // lamp posts in front of wall
    lamps.forEach(X => { k.line([[X, Y + 10], [X, -340]], deep, 14); k.poly([[X - 34, -338], [X + 34, -338], [X + 22, -390], [X - 22, -390]], deep); k.oval(X, -334, 30, 9, 0, pale); });
    // Teo himself, tired and correct
    const look = k.pulse(t, 47, 52, .7), bob = 5 * k.abs(k.sin(d / 60)); k.shadow(-10, Y + 64, 170, 16); const px = 0, py = Y + 60; const H = 400; k.at(px - 74, py - 150 - bob, .22 + .02 * k.sin(d / 60), 1.12, () => { const cc = k.mix('#3A2030', '#7D2A3C', .35); k.blob(C, cc); k.blob(C, k.grain(k.a(deep, .85), 0, -100, -80, 60)); k.box(-26, -120, 20, 9, glow, 3); k.box(-26, -20, 20, 9, glow, 3); k.circle(4, 34, 15, deep); });
    const p = k.person(px, py, H, { look: k.cast.teo, pose: 'stand', to: 'walk', u: wk, dist: d, hands: [[.13, -.62], [.05, -.7]], lean: .13, tilt: k.lerp(.1, -.24, look), face: k.turn(t, [[47.2, -1], [51.4, 1]]), mouth: [.3, 'o', look], brow: look, amb: .24 }); k.line([[p.shoulders[0][0], p.shoulders[0][1]], [px + 20, py - 200], [px - 40, py - 130]], deep, 11);
    if (t > 52.6) k.range(3, i => { const u = (t - 52.6 - i * .8) / 4; if (u > 0 && u < 1) { const x = 60 + 50 * i - u * 160 + 14 * k.sin(u * 9), y = -110 - u * 210; k.alpha(k.sin(u * k.PI), () => { k.oval(x, y, 13, 9, -.4, deep); k.line([[x + 12, y - 4], [x + 12, y - 48], [x + 28, y - 36]], deep, 5); }); } }); }); k.vignette(deep, .5);
  },
};
