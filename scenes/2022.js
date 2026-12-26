export default {
  uk: 'Рукавичка рахує видихи краще за монітор',
  en: 'The glove counts breaths better than the monitor',
  draw(g, t, k) { // delivery ward: Vika blows a rubber glove up, one breath at a time
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, tn = c => k.mix(c, k.ambC, k.amb * .8), nina = { ...k.cast.nina, top: 'tee', topC: '#2E8C87' }, vika = { ...k.cast.vika, topC: '#B9CFE0', phones: 0 };
    // every puff: breath in, then out into the rubber
    const puffs = [[10.4, .12], [13.4, .24], [16.4, .38], [19.4, .5], [34.4, .62], [37.4, .74], [40.4, .87], [43.6, 1]], air = k.keys(t, [[0, 0], ...puffs.flatMap(([a, v], i) => [[a, i ? puffs[i - 1][1] : 0, 'lin'], [a + 1.3, v, 'out2']]), [48, 1]]);
    const inh = puffs.reduce((s, [a]) => s + k.pulse(t, a - 1.5, a + .25, .7), 0), exh = puffs.reduce((s, [a]) => s + k.pulse(t, a - .05, a + 1.4, .3), 0), W = q => k.pulse(q, 9, 22, 4) + k.pulse(q, 33, 47, 4), wave = W(t);
    k.bg(k.mix(bg2, soft, .16), bg2);
    // tiled wall, window, curtain rail
    for (let j = -9; j < 9; j++) for (let i = -9; i < 9; i++) if (j < 1 || k.tall) k.box(i * 132 + 3, j * 132 + 3, 126, 126, k.a(soft, .1 + .07 * k.rand(i * 31 + j * 17 + 700)), 6);
    k.box(k.L, 150, k.W, k.H, k.mix(mid, bg, .35)); k.box(k.L, 138, k.W, 14, k.mix(pop, bg2, .35)); k.glow(-420, -460, 900, glow, .42 + .1 * wave);
    k.box(-120, -440, 300, 330, k.mix(mid, deep, .25), 8); k.box(-104, -424, 268, 298, k.lin(0, -424, 0, -120, bg, bg2)); k.moon(70, -340, 30); k.range(7, i => { const h = 40 + 80 * k.rand(i); k.box(-104 + i * 38, -126 - h, 36, h, k.mix(mid, deep, .45)); if (i % 3) k.box(-92 + i * 38, -110 - h, 10, 14, glow); }); k.box(24, -424, 10, 298, k.mix(mid, deep, .25));
    // monitor on a stand: the wave as a hill and the hour
    k.at(k.tall ? 372 : 690, -120, 0, k.tall ? .62 : 1, () => { k.line([[0, 150], [0, 1300]], deep, 16); k.box(-150, -150, 300, 300, k.mix(soft, pale, .4), 20); k.box(-150, -150, 300, 300, k.grain(k.a(mid, .5), -20, -60, 170, 190), 20); k.box(-128, -128, 256, 208, deep, 10); k.digits(0, -82, 44, pop, { blink: false }); const p = Array.from({ length: 44 }, (_, i) => [-116 + i * 5.2, 62 - 84 * W(t - (43 - i) * .4)]); k.line(p, glow, 5); k.circle(p[43][0], p[43][1], 8, glow); k.range(3, i => k.circle(-70 + i * 44, 114, 11, i ? soft : '#E8536B')); });
    k.at(k.tall ? -60 : 0, k.tall ? 40 : 0, 0, k.tall ? .8 : 1, () => {
      // pillow, blanket, bed rail: she half sits
      k.blob([[-1000, 40], [-640, -60], [-440, -20], [-390, 220], [-430, 520], [-1000, 560]], tn('#F3EEF4')); k.blob([[-1000, 40], [-640, -60], [-440, -20], [-390, 220], [-430, 520], [-1000, 560]], k.grain(k.a(mid, .7), -640, 0, -420, 460));
      // Nina breathes along
      const come = k.seg(t, 1, 5), nb = 6 * inh, laugh = k.pulse(t, 24, 31, .8) + k.pulse(t, 52, 60.5, .8), nx = k.lerp(430, 330, come), ny = -20 - nb + 4 * k.osc(t, .5) * laugh, off = k.pulse(t, 2, 8.4, 1.6);
      k.face(nx, ny, 118, { look: nina, view: 'front', turn: -.55, gaze: [-.8, k.lerp(.1, -.5, k.seg(t, 50, 50.5))], eyes: k.blink(t, 3) * (1 - .35 * exh), brow: .3 + .4 * inh, mouth: laugh > 0 ? [.7, 'open', k.seg(laugh, .15, .6)] : [.7, 'o', k.seg(k.max(exh, inh), .1, .5)], tilt: -.06 + .03 * k.osc(t, 5) });
      // Vika in profile
      const back = -.09 * inh + .07 * exh, vx = -235 - 16 * inh + 18 * exh, vy = -70, r = 158, hap = k.pulse(t, 23, 32, .8) + k.seg(t, 48.5, 49.5);
      k.face(vx, vy, r, { look: vika, view: 'side', tilt: back - .1 * k.seg(t, 51, 53) + .02 * k.sin(t * 9) * hap, eyes: k.blink(t, 1) * (1 - .75 * exh), gaze: [.8, k.lerp(.2, -.5, k.seg(t, 50.4, 50.9))], brow: k.lerp(.2, -.5, exh) + .5 * inh, mouth: t < 9 ? [.5, 'o', k.seg(t, 8.3, 8.7)] : t < 40 ? ['o', 'open', k.seg(hap, .1, .5)] : t < 48 ? ['o', .5, k.seg(t, 47.4, 47.8)] : [.5, 'open', k.seg(hap, .1, .5)] });
      if (exh > .1) k.oval(vx + r * .52, vy + r * .42, 26 * exh, 22 * exh, 0, k.a(tn('#E8606A'), .4));
      // the glove itself: a palm balloon with five fingers that pop up in turn
      const mx = vx + r * 1.0, my = vy + r * .5, sway = .05 * k.osc(t, 2.3) + k.settle(t, 11.7, .06) + k.settle(t, 45, .08), R = 26 + 104 * air, GC = '#8FD0E8', gc = k.mix(GC, k.ambC, k.amb * .45), gd = k.dark(gc, .22);
      const glove = (a, wob) => { const F = i => k.clamp(air * 6.2 - 1.1 - [1, 0, 2, 3, 4][i] * .95), Rr = 26 + 104 * a, D = [[1.45, .5], [.62, .56], [.2, .64], [-.2, .62], [-.6, .5]]; // x = away from the cuff
        for (let i = 4; i >= 0; i--) { const [an, l] = D[i], f = k.E.back(F(i)), th = an * (.75 + .25 * a), bx = Rr * 1.05 + k.cos(th) * Rr * .72, by = -k.sin(th) * Rr * .78, L = Rr * (.42 + l * 1.05 * k.max(.15, f)), w = Rr * (.34 + .16 * f), dr = (1 - F(i)) * 1.5; k.tube([[bx - k.cos(th) * 20, by + k.sin(th) * 20], [bx + k.cos(th) * L * .5, by - k.sin(th) * L * .5 + dr * 10], [bx + k.cos(th) * L * (1 - dr * .3), by - k.sin(th) * L + dr * 34 + wob * 3]], [w, w * 1.06, w * .92], i === 0 ? k.mix(gc, gd, .12) : gc); if (f > .5) k.oval(bx + k.cos(th) * L * .8 - 5, by - k.sin(th) * L * .8 - w * .2, w * .12, w * .22, -th + 1.57, k.a('#FFFFFF', .7)); }
        const B = [[0, -13, 1], [Rr * .3, -Rr * .5], [Rr * .95, -Rr * .94], [Rr * 1.75, -Rr * .72], [Rr * 2.02, 0], [Rr * 1.75, Rr * .72], [Rr * .95, Rr * .94], [Rr * .3, Rr * .5], [0, 13, 1]]; k.blob(B, gc); k.blob(B, k.grain(k.a(gd, .95), Rr * .9, -Rr * .1, Rr * 1.5, Rr * 1.15)); k.oval(Rr * .85, -Rr * .5, Rr * .28, Rr * .13, -.35, k.a('#FFFFFF', .75)); };
      const sleeve = (X, Y, a, s, c) => k.line([[X - k.cos(a) * s * 1.5, Y - k.sin(a) * s * 1.5], [X - k.cos(a) * s * 8, Y - k.sin(a) * s * 8]], tn(c), s * .54);
      const wrist = (x, y, s, a, f) => [x - s * (.696 * k.cos(a) - f * .222 * k.sin(a)), y - s * (.696 * k.sin(a) + f * .222 * k.cos(a))];
      // where the cuff is: from Nina's fingers to Vika's lips, later free in the air
      const give = k.seg(t, 6.2, 8.6), free = t > 50.4, cx0 = k.lerp(150, mx + 6, give), cy0 = k.lerp(130, my, give) + 26 * (1 - come);
      const tap = q => k.pulse(t, q - .5, q + .7, .5), vHand = V => { const u = k.seg(t, 50.1, 50.5), up = k.max(tap(50.4), tap(55.4)); return [k.lerp(V[0], mx - 60, u), k.lerp(V[1], 330 - 130 * up, u), k.lerp(-1.05, -.75 - .2 * up, u), u]; }; // her fingers open and the same hand goes on tapping
      if (!free) { const tie = k.seg(t, 47.6, 48.8), CX = cx0 + 40 * tie, CY = cy0 + 60 * tie, rest = k.seg(t, 49.2, 50.3), rot = k.lerp(k.lerp(1.45, .12, k.clamp(give + air * .4)) * (1 - tie * .3) - .12 * exh + sway, -.2, rest);
        const vA = -1.05, V = wrist(CX, CY, 172, vA, 1), nOut = k.seg(t, 7, 9.2);
        if (nOut < 1) { // Nina's arm: shoulder, elbow, hand
          const s = 150, dn = k.seg(nOut, .45, 1), SH = [nx + 128 - 60 * dn, ny + 200 + 330 * dn], TX = k.lerp(k.max(CX, 40), 300, nOut), TY = k.lerp(CY + 8, 470, nOut), l1 = 190, l2 = 250; let a = k.PI + .5, W, EL; for (let i = 0; i < 6; i++) { W = wrist(TX, TY, s, a, -1); const dx = W[0] - SH[0], dy = W[1] - SH[1], d = k.min(k.hypot(dx, dy), l1 + l2 - 2), th = k.atan2(dy, dx), b = Math.acos(k.clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); EL = [SH[0] + l1 * k.cos(th - b), SH[1] + l1 * k.sin(th - b)]; a = k.atan2(W[1] - EL[1], W[0] - EL[0]); }
          const c = tn(nina.topC), px = -k.sin(a) * 200, py = k.cos(a) * 200, fx = k.cos(a) * 700, fy = k.sin(a) * 700; k.tube([SH, [(SH[0] + EL[0]) / 2 + 8, (SH[1] + EL[1]) / 2], EL], [92, 88, 80], c); k.circle(EL[0], EL[1], 40, c); k.clip([[EL[0] + px, EL[1] + py], [EL[0] - px, EL[1] - py], [EL[0] - px + fx, EL[1] - py + fy], [EL[0] + px + fx, EL[1] + py + fy]], () => k.hand(W[0], W[1], s, { skin: nina.skin, sleeve: nina.topC, rot: a, flip: true, pose: 'pinch' })); }
        const vIn = k.seg(t, 4.6, 6.4), X = V[0] - 160 * (1 - vIn), Y = V[1] + 460 * (1 - vIn); const letGo = vHand; { const q = letGo([X, Y]); sleeve(q[0], q[1], q[2], 172, vika.topC); }
        const [hx, hy, ha, hu] = letGo([X, Y]); k.hand(hx, hy, 172, { skin: vika.skin, sleeve: vika.topC, rot: ha, pose: ['pinch', 'open', hu] }); k.at(CX, CY, rot, 1, () => { if (tie < 1) { k.tube([[-20, 0], [16, 0]], [30 - 22 * tie, 24], gc, true); k.tube([[-20, 0], [-13, 0]], [38 * (1 - tie), 38 * (1 - tie)], gd); } glove(air, k.sin(t * 6) * (1 - rest)); if (tie > 0) { k.circle(-6, 0, 12 * tie, gd); k.tube([[-10, 0], [-34, 12]], [12 * tie, 20 * tie], gc); } }); k.at(X, Y, vA, 1, () => { const s = 172, p = [.696 * s, .222 * s]; const w = 1 - k.seg(t, 49.95, 50.25); if (w > 0) k.tube([[p[0] - 40, p[1] + 34], [p[0] - 14, p[1] + 14], [p[0] + 8, p[1] + 2]], [24 * w, 24 * w, 20 * w], tn(vika.skin)); }); }
      else { // tied and tapped up twice, then it lands on the bump
        const y0 = my + 60, H = q => { const a = k.clamp((q - 50.4) / 2.4), b = k.clamp((q - 52.8) / 2.6), c = k.clamp((q - 55.4) / 2.4); return q < 52.8 ? y0 - 330 * 4 * a * (1 - a) * .8 : q < 55.4 ? y0 - 350 * 4 * b * (1 - b) * .8 : y0 - 80 * 4 * c * (1 - c) + (285 - y0) * c; }, X = k.spline(t, [[50.4, mx + 46], [52.8, mx + 70], [55.4, mx + 30], [57.8, 70], [60, 70]]), Y = H(t), ro = k.spline(t, [[50.4, -.2], [52.8, -.7], [55.4, -.6], [57.8, -1.42], [60, -1.42]]) + k.settle(t, 57.8, .1);
        const toy = () => k.at(X, Y, ro, 1, () => { glove(1, 0); k.circle(-6, 0, 12, gd); k.tube([[-10, 0], [-34, 12]], [12, 20], gc); }), [VX, VY, vA, vu] = vHand(wrist(mx + 46, my + 60, 172, -1.05, 1)); if (t > 51.5) toy(); sleeve(VX, VY, vA, 172, vika.topC); k.hand(VX, VY, 172, { skin: vika.skin, sleeve: vika.topC, rot: vA, pose: ['pinch', 'open', vu] }); if (t <= 51.5) toy();
        const nA = k.PI + .6, nu = tap(52.8), NX = 330, NY = 360 - 150 * nu + 440 * (1 - k.seg(t, 50.8, 52.2)); sleeve(NX, NY, nA, 155, nina.topC); k.hand(NX, NY, 155, { skin: nina.skin, sleeve: nina.topC, rot: nA + .2 * nu, flip: true, pose: 'open' }); }
      // the bump under a striped blanket
      const q = [[-1300, 1300, 1], [-1300, 520], [-520, 440], [-300, 330 - 8 * inh], [-60, 268 - 14 * inh], [170, 320 - 8 * inh], [380, 420], [1300, 450], [1300, 1300, 1]], bl = k.mix(soft, pale, .35); k.blob(q, bl); k.clip(q, () => { for (let i = -12; i < 14; i++) k.tube([[i * 92 - 30, 200], [i * 100, 420], [i * 116, 1300]], 20, k.a(pop, .32)); }, true); k.blob(q, k.grain(k.a(mid, .9), -80, 330, 420, 760));
    });
    k.vignette(deep, .42 + .15 * wave);
  },
};
