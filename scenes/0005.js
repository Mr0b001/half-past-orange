export default {
  uk: 'Шолом переночує між сиром і огірками',
  en: 'Tonight the helmet sleeps between cheese and pickles',
  draw(g, t, k) { // we are the fridge, Ruta is the weather
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    const op = k.keys(t, [[2.5, 0], [4.6, 1, 'out2'], [53, 1], [55, 0, 'in2']]), li = k.seg(t, 3, 3.3) * (1 - k.seg(t, 54.6, 55)), cold = k.mix(soft, pale, .5);
    k.bg(k.dark(bg, .4), k.mix(bg, bg2, .4)); // the kitchen beyond
    k.range(9, i => k.box(-560 + i * 140, -420, 128, 190, k.mix(bg, mid, .28), 8)); k.box(-700, -160, 1500, 14, k.mix(mid, deep, .3)); k.box(120, -400, 190, 170, deep, 12); k.digits(215, -320, 52, '#5AD1C8');
    k.box(-520, -120, 200, 230, k.lin(0, -120, 0, 100, deep, mid), 6); k.moon(-450, -60, 22); k.line([[-420, -120], [-420, 110]], deep, 8);
    // Ruta
    const bend = k.keys(t, [[4, 0], [8, 1], [35, 1], [37, .5], [41, 1], [51, 1], [55, .3]]), chewing = k.pulse(t, 25.8, 33, .4) + k.pulse(t, 46, 52, .5), chew = chewing * k.sin(t * 8), lift = k.seg(t, 37.4, 38.6), tiltF = .05 * k.wob(t, 2, .5) + .04 * k.pulse(t, 38, 40, .5);
    const look = { ...k.cast.ruta, hat: 0 }, fx = 20 + 22 * k.wob(t, 1, .4) * (1 - k.pulse(t, 23, 39, 1)), fy = -60 + 40 * bend + 3 * chew - 14 * k.pulse(t, 38, 40, .5), gx = k.spline(t, [[4, 0], [8, -.8], [12, .8], [15, -.5], [17, .8], [23, .8], [25, .4], [30, -.6], [35, 0], [38.5, 0], [41, -.7], [44, -.5], [47, .6], [52, -.4], [55, 0]]);
    k.face(fx, fy, 165, { look, view: 'front', turn: gx * .4, amb: .3 - .24 * li, gaze: [gx, t > 37 && t < 40 ? -.7 : .6], eyes: k.blink(t, 1) * (1 - .3 * chewing), mouth: t > 24 && t < 26.2 ? [k.lerp(.45, .3, k.seg(t, 25.5, 26)), 'open', k.pulse(t, 24.4, 25.95, .2)] : chewing > 0 && t > 25 ? k.lerp(.45, .3 + .35 * chew, k.min(1, chewing * 2)) : k.keys(t, [[12, .1], [18, .1], [20, .55], [35, .3], [44, .3], [46, .6]]), brow: .3 + .4 * k.wob(t, 5, .5) + .5 * k.pulse(t, 37, 42, .8), tilt: tiltF });
    if (k.tall) k.at(fx, fy, 0, 1, () => { const c = k.mix(k.cast.ruta.topC, k.ambC, .8 * (.3 - .24 * li)), r = 165, B = [[-2.23, 3.3], [2.23, 3.3], [2.34, 4.2], [2.45, 8], [-2.45, 8], [-2.34, 4.2]].map(q => [q[0] * r, q[1] * r]); k.poly(B, c); k.poly(B, k.grain(k.a(k.dark(c, .3), .8), r * .3, r * 1.6, -r * 1.6, r * 3.6)); }); // on a phone the sweater goes on to the floor
    if (t > 37.6) k.range(5, i => { const sp = .5 + k.settle(t, 38.1 + i * .05, 1.3, 1.6, 1.6), x0 = fx - 62 + i * 30; k.tube([[x0, fy - 178 + k.abs(i - 2) * 9], [x0 + (i - 2) * 9, fy - 212 + k.abs(i - 2) * 8], [x0 + (i - 2) * 20 + sp * 14, fy - 236 - 10 * (i % 2) + k.abs(i - 2) * 12]], [22, 17, 3], k.mix(look.hair, k.P.bg, .06)); });
    k.glow(0, 0, 900, cold, .28 * li);
    // inside: walls, shelves
    const S = [k.a(cold, .16 + .5 * li)]; const wallC = k.mix(deep, cold, .1 + .5 * li);
    k.poly([[k.L, k.T], [-560, -420], [-560, 420], [k.L, k.B]], wallC); k.poly([[k.R, k.T], [560, -420], [560, 420], [k.R, k.B]], k.mix(wallC, deep, .15)); k.poly([[k.L, k.T], [k.R, k.T], [560, -420], [-560, -420]], k.mix(wallC, pale, .25 * li));
    k.poly([[k.L, k.T], [-560, -420], [-560, 420], [k.L, k.B]], k.grain(k.a(deep, .6), -700, 0, -500, 460)); k.poly([[k.R, k.T], [560, -420], [560, 420], [k.R, k.B]], k.grain(k.a(deep, .7), 640, -100, 700, 460));
    k.box(-120, -470, 240, 34, k.mix(deep, '#FFFFFF', .1 + .9 * li), 12); k.glow(0, -450, 520, cold, .6 * li);
    const shelf = y => { k.poly([[-560, y], [560, y], [k.R + 200, y + 70], [k.L - 200, y + 70]], k.a(cold, .1 + .22 * li)); k.box(k.L, y + 66, k.W, 14, k.mix(deep, cold, .25 + .6 * li)); };
    const sh = c => k.mix(deep, c, .28 + .68 * li);
    // upper shelf seen from below: eggs
    k.box(k.L, -300, k.W, 12, k.a(cold, .15 + .4 * li)); k.range(6, i => { const x = -470 + i * 62; if (x < -120) { k.oval(x, -332, 25, 33, 0, sh('#F3DCC2')); k.oval(x, -332, 25, 33, 0, k.grain(k.a(mid, .7), x, -340, x + 20, -300)); } }); k.box(-500, -318, 380, 20, sh(k.mix(mid, soft, .3)), 6);
    k.at(400, -302, 0, 1, () => { k.poly([[-90, 0], [90, 0], [90, -58], [-60, -88]], sh('#F2C65A')); k.poly([[-90, 0], [90, 0], [90, -58]], k.grain(k.a('#B98A2E', .7), 0, -40, 60, 20)); k.circle(-10, -34, 11, sh('#C99A35')); k.circle(48, -22, 14, sh('#C99A35')); });
    shelf(250);
    // milk
    k.box(-470, 60, 120, 230, sh('#E9EEF2'), 6); k.poly([[-470, 60], [-350, 60], [-385, 6], [-435, 6]], sh('#D5DEE6')); k.box(-470, 150, 120, 60, sh(pop)); k.box(-470, 60, 120, 230, k.grain(k.a(mid, .7), -440, 100, -330, 280), 6);
    // jar of pickles, one fewer after 24
    const jx = 330, wob = k.settle(t, 19.2, .03, 3, 3), lidOn = t < 19 || t > 34.6, twist = k.pulse(t, 17.4, 19, .3) * k.sin(t * 9) * .12;
    const pickle = (x, y, r, len) => k.at(x, y, r, 1, () => { const c = sh('#6F9444'); k.tube([[0, 0], [4, len * .5], [-2, len]], [24, 34, 26], c); k.tube([[-7, 4], [-4, len * .5], [-8, len - 4]], [5, 8, 5], k.a('#C5DB86', .6)); for (let i = 0; i < len / 22; i++) k.circle(6 - (i % 2) * 8, 12 + i * 20, 2.6, sh('#4C6E30')); });
    k.at(jx, 288, wob, 1, () => { k.box(-76, -200, 152, 200, k.a(sh('#A9C98A'), .5), 26); for (let i = 0; i < 4; i++) if (i || t < 23.6) pickle(-46 + i * 31, -152 + (i % 2) * 14, .06 * (i - 1.5), 118); k.box(-76, -128, 152, 128, k.a(sh('#C8DFA0'), .3), [0, 0, 26, 26]); k.oval(0, -128, 74, 8, 0, k.a(sh('#E3F0C4'), .5)); k.box(-60, -178, 13, 140, k.a('#FFFFFF', .3 * li + .05), 7); k.box(40, -178, 6, 90, k.a('#FFFFFF', .16 * li), 3); k.oval(0, -200, 64, 9, 0, null, sh('#DCE8CC'), 6); });
    k.box(60, 262, 190, 24, sh(pale), 12); k.blob([[80, 262, 1], [92, 218], [150, 204], [214, 220], [232, 262, 1]], sh('#C98F6A')); k.blob([[80, 262, 1], [92, 218], [150, 204], [214, 220], [232, 262, 1]], k.grain(k.a('#7A4630', .7), 130, 200, 200, 270));
    // the helmet: on the head, then two hands take it off, one of them puts it to bed
    const inn = k.seg(t, 39, 42, 'io'), up = 74 * lift, h0 = [fx + 46 * k.sin(tiltF), fy - 46 - up], [x, y] = k.arc(h0, [-140, 290], inn, 60), sc = k.lerp(1.15, 1, inn), rt = k.settle(t, 42, .09, 1.5, 3) - .12 * k.pulse(t, 37.3, 39, .6) - .08 * inn + tiltF * (1 - k.seg(t, 37.4, 38.4)), und = k.seg(t, 37.1, 37.6);
    k.at(x, y, rt, sc, () => { const w = [[-150, 0, 1], [-160, -70], [-110, -160], [0, -196], [110, -160], [160, -70], [150, 0, 1], [0, -26]]; if (lift > 0) k.oval(0, -20 + 12 * k.min(1, lift * 3), 138, 22 * k.min(1, lift * 3), 0, sh('#7A2850')); k.blob(w, k.mix(sh('#F26CA7'), k.mix('#F7A6CB', bg, .06), .8 * (1 - inn))); k.blob(w, k.grain(k.a('#A83A70', .15 + .7 * inn), 0, -120, 130, 20)); for (const a of [-60, 0, 60]) k.line([[a * .8, -160 + k.abs(a) * .35], [a * 1.15, -76]], k.mix(sh('#C24C85'), '#C77BA2', 1 - inn), 20); const sw = 10 * k.sin(t * 5 - 1) * k.pulse(t, 37.6, 43, .6); const on = [[-136, -8], [-128, 70], [-96, 146], [0, 186], [96, 146], [128, 70], [136, -8]], off = [[-140, -4], [-128 + sw * .5, 16], [-112 + sw, 34], [-94 + sw, 44], [-76 + sw, 48], [-56 + sw, 48], [-38 + sw, 44]].map(p => [p[0], p[1] - (p[1] - 8) * .6 * inn]), st = on.map((p, i) => [k.lerp(p[0], off[i][0], und), k.lerp(p[1], off[i][1], und)]); k.tube(st, 7, k.mix(sh('#B2437A'), '#C24C85', .5 * li)); const bk = k.lerp(3, 6, und), q0 = st[3], q1 = st[6]; k.box(k.lerp(q0[0], q1[0], und) - 10, k.lerp(q0[1], q1[1], und) - 6, 20, 12, deep, 3); void bk; });
    // the lid, the pickle and the hand that does both
    const lid = (x, y, r) => k.at(x, y, r, 1, () => { k.box(-72, -16, 144, 32, sh(pop), 8); k.range(11, i => k.box(-66 + i * 12.5, -13, 5, 26, k.a(sh('#8E1F3E'), .55), 2)); k.oval(0, -15, 66, 8, 0, sh(k.light(pop, .15))); });
    const sk = { skin: k.cast.ruta.skin, sleeve: k.cast.ruta.topC, amb: .08 }, off0 = [560, 700], mouthP = [fx + 14, fy + 112];
    const path = (a, u, b, l) => k.arc(a, b, u, l); let gp;
    // upper arm from the shoulder to the elbow; k.hand draws the forearm from there
    const longArm = (x, y, r, z, sd = 1) => { const c = k.mix(sk.sleeve, k.ambC, .064), E = [x - 2.13 * z * k.cos(r), y - 2.13 * z * k.sin(r)], S = [fx + sd * 222, 362]; k.tube([S, E], [.66 * z, .54 * z], c); k.tube([S, E], [.66 * z, .54 * z], k.grain(k.a(k.dark(c, .34), .8), S[0], S[1] - 30, S[0], S[1] + 170)); };
    if (t < 20.6) { gp = path(off0, k.seg(t, 15.6, 17, 'out'), [jx, 74], 40); if (t > 19) gp = path([jx, 74], k.seg(t, 19, 20.4, 'io'), [470, 232], 110); }
    if (lidOn) lid(jx, 74 + 0, twist); else if (t < 20.4) lid(gp[0], gp[1], k.seg(t, 19, 20.4) * .25); else if (t > 33.2) { gp = path([470, 232], k.seg(t, 33.2, 34.6, 'io'), [jx, 74], 110); lid(gp[0], gp[1], .25 * (1 - k.seg(t, 33.2, 34.6))); } else lid(470, 232, .25);
    if (t > 15.5 && t < 21.6 || t > 32 && t < 36.4) { if (t >= 20.4 && t < 22) gp = path([470, 232], k.seg(t, 20.5, 21.5), off0, 0); if (t > 32 && t <= 33.2) gp = path(off0, k.seg(t, 32, 33.1, 'out'), [470, 232], 30); if (t >= 34.6) gp = path([jx, 74], k.seg(t, 34.9, 36.2, 'in'), off0, 30); const cl = k.max(k.seg(t, 16.9, 17.2) - k.seg(t, 20.4, 20.6), k.seg(t, 33, 33.2) - k.seg(t, 34.7, 34.9)); longArm(gp[0] + 132, gp[1] + 92, -2.5 + twist * 2, 185); k.hand(gp[0] + 132, gp[1] + 92, 185, { ...sk, rot: -2.5 + twist * 2, flip: true, curl: [.12 + .3 * cl, .15 + .42 * cl, .2 + .42 * cl, .24 + .42 * cl, .3 + .42 * cl] }); }
    if (t > 21.6 && t < 32) { // pinch, lift, bite
      let q = path(off0, k.seg(t, 21.7, 23.2, 'out'), [jx - 40, 128], 180); if (t > 23.4) q = path([jx - 40, 128], k.seg(t, 23.4, 25.4), [mouthP[0] + 14, mouthP[1] - 6], 110); if (t > 25.9) q = path([mouthP[0] + 14, mouthP[1] - 6], k.seg(t, 26, 27) - .85 * k.seg(t, 28.4, 29.4), [250, 190], 10); if (t > 30) q = path([k.lerp(mouthP[0] + 14, 250, .15), k.lerp(mouthP[1] - 6, 190, .15)], k.seg(t, 30.2, 31.8, 'in'), off0, 20);
      const len = t < 23.6 ? 0 : t < 25.8 ? 116 : t < 29.9 ? 74 : 0, rr = -2.5 + .25 * k.seg(t, 23.4, 25.4); if (len) pickle(q[0], q[1] - 8, k.lerp(0, 1.25, k.seg(t, 23.8, 25.2)), len); if (len === 74) k.oval(q[0], q[1] - 6, 4, 4, 0, sh('#C5DB86'));
      const s = 150, c = k.cos(rr), n = k.sin(rr), px = .74 * s, py = -.03 * s; longArm(q[0] - (px * c + py * n), q[1] - (px * n - py * c), rr, s); k.hand(q[0] - (px * c + py * n) , q[1] - (px * n - py * c), s, { ...sk, rot: rr, flip: true, pose: 'pinch' });
    }
    if (t > 35.9) {
      for (const s of [-1, 1]) { const come = k.seg(t, 36, 37.2, 'out'), go = s < 0 ? k.seg(t, 38.8, 40.2, 'in') : k.seg(t, 42.4, 44, 'in'), T = [x + s * 168 * sc * (s < 0 ? 1 : k.cos(rt)), y - 34], from = [s * 520 + fx, 700], [hx, hy] = go > 0 ? k.arc(T, from, go, 0) : k.arc(from, T, come, 60), g2 = k.seg(t, 37.1, 37.4) * k.max(0, 1 - go * 4); if (come > .01 && go < 1) longArm(hx + s * 70, hy + 128, s > 0 ? -2.08 : -1.06, 165, s), k.hand(hx + s * 70, hy + 128, 165, { ...sk, rot: s > 0 ? -2.08 : -1.06, flip: s > 0, curl: [.1 + .3 * g2, .15 + .35 * g2, .2 + .35 * g2, .25 + .35 * g2, .3 + .35 * g2] }); }
    }
    // the door swings
    const dw = 1 - op; if (dw > 0) { const ed = k.lerp(k.R + 40, k.L - 40, dw); k.box(ed, k.T, k.R - ed + 60, k.H, k.mix(deep, bg, .7 - .4 * dw)); k.box(ed - 26, k.T, 30, k.H, k.mix(deep, mid, .5)); if (dw < .99) k.glow(ed, 0, 300, cold, .3 * li); }
    if (dw > .8) k.alpha(k.seg(dw, .8, 1), () => { k.glow(-140, 180, 420, '#F26CA7', .22 + .06 * k.osc(t, 2.4)); if (t > 50) k.at(-140, 290, -.08, 1, () => k.line([[-150, 0], [-160, -70], [-110, -160], [0, -196], [110, -160], [160, -70], [150, 0]], k.a('#F26CA7', .3 + .1 * k.osc(t, 2.4)), 7)); k.range(3, i => { k.box(-470 + i * 420, 60 + 30 * i, 120, 220 - 30 * i, null, 10, k.a(soft, .12), 5); }); k.range(3, i => k.line([[k.L, -300 + i * 275], [k.R, -300 + i * 275]], k.a(soft, .1 + .03 * k.osc(t, 1.6, i * .3)), 5)); });
    k.vignette(deep, .55);
  },
};
