export default {
  uk: 'Поки він спав, йому начистили черевики',
  en: 'While he slept, somebody shined his boots',
  draw(g, t, k) { // medium: a shoeshine stand in a strip of shade
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = 372, S = k.tall ? 1.02 : 1.17;
    k.bg('#EBC79C', '#E6B98A'); 
    k.at(0, F, 0, S, () => { g.translate(0, -F); const L = k.L / S - 20, R = k.R / S + 20, T = k.T * 2;
      // sunny wall, green shutters, a tiled skirting
      g.fillStyle = k.speck(k.a('#B97C4A', .35), .08); g.fillRect(L, T, R - L, -T + 200); k.range(12, i => { const x = -1100 + 190 * i + 60 * k.rand(i), y = -520 + 560 * k.rand(i + 4); k.range(3, j => k.box(x + (j % 2) * 22 + j * 8, y + j * 24, 54, 20, k.a('#C98A5E', .45), 3)); });
      for (const x of [-800, 500]) { k.box(x - 14, -330, 268, 350, pale, 6); k.box(x, -316, 240, 322, '#4F8A80'); k.line([[x + 120, -316], [x + 120, 6]], '#33625C', 7); k.range(15, i => { k.box(x + 14, -300 + i * 20, 94, 11, '#6BA398', 3); k.box(x + 132, -300 + i * 20, 94, 11, '#6BA398', 3); }); k.box(x - 26, 14, 292, 20, pale, 4); }
      k.box(L, 150, R - L, F - 180, '#B5674A'); k.range(26, i => { k.poly([[-1300 + i * 100, 168], [-1250 + i * 100, 230], [-1300 + i * 100, 292], [-1350 + i * 100, 230]], k.a('#E8C08A', .55)); }); k.box(L, 140, R - L, 14, pale);
      k.box(L, F - 50, R - L, 1200, k.mix(bg, '#D9A06E', .4)); k.box(L, F - 50, R - L, 10, k.a(deep, .25)); k.range(14, i => k.line([[-1200 + i * 190, F - 40], [-1330 + i * 215, F + 900]], k.a('#A8683F', .35), 5)); for (const y of [F + 50, F + 190, F + 400]) k.line([[L, y], [R, y]], k.a('#A8683F', .35), 5);
      // awning and the shade it lends
      const fl = i => 5 * k.sin(t * 1.3 + i * .8); k.poly([[-560, -330], [230, -330], [330, F + 60], [-520, F + 60]], k.a('#7A4A5E', .16)); k.poly([[-520, -452], [180, -452], [250, -330], [-580, -330]], pale); k.range(5, i => { const a = -520 + i * 140, b = -580 + i * 166; k.poly([[a, -452], [a + 70, -452], [b + 83, -330], [b, -330]], pop); }); k.range(10, i => { const b = -580 + i * 83; k.blob([[b, -331, 1], [b + 83, -331, 1], [b + 80, -304 + fl(i)], [b + 42, -286 + fl(i)], [b + 3, -304 + fl(i)]], i % 2 ? pale : pop); }); k.poly([[-520, -452], [180, -452], [250, -330], [-580, -330]], k.grain(k.a('#7D2A3C', .4), -100, -440, 60, -320));
      k.box(33, -262, 14, 60, '#4A3A34', 4); k.clock(40, -172, 62, { face: pale, rim: '#4A3A34' });
      // the sleeper on a low chair, his box in front of him
      const br = k.osc(t, 4.6), sx = -215, sh = 520, feel = k.pulse(t, 43.2, 45.4, .5); k.shadow(sx - 20, F + 12, 190, 15);
      k.line([[sx - 112, F + 6], [sx - 106, 60]], '#8A4B33', 17); k.line([[sx + 12, F + 6], [sx + 8, F - 118]], '#8A4B33', 15); k.box(sx - 122, F - 128, 148, 18, '#A85F3E', 6); k.range(3, i => k.box(sx - 116, 74 + i * 38, 24, 22, '#A85F3E', 5));
      const shine = k.seg(t, 36.2, 45.5), dusty = '#A08A72', done = '#4A231C', bootC = k.mix(dusty, done, shine), CA = { skin: '#B9764E', hair: '#C9C5BF', style: 'short', stache: 1, hat: 'cap', hatC: '#5E6B8A', top: 'jacket', topC: '#5E7F98', botC: '#4A4656', shoe: bootC, boots: 1, apron: '#7A4A3C' };
      const M = k.person(sx, F + 6, sh, { look: CA, pose: 'sit', seat: .245, lean: -.03 + .012 * br, tilt: .62 + .05 * br - .1 * feel, eyes: 0, mouth: br > .3 ? 'o' : .1 + .6 * k.seg(t, 46, 47), feet: [[.2, 0], [.09, 0]], hands: [[.07, -.335 + .004 * br], [.045, -.325 + .004 * br]] });
      // shoes that catch the light
      const glint = (x, y, a, s = 1) => { if (a > .02) k.at(x, y, .3, s * a, () => { k.blob([[0, -26, 1], [5, -5], [26, 0, 1], [5, 5], [0, 26, 1], [-5, 5], [-26, 0, 1], [-5, -5]], '#FFFFFF'); }); };
      M.feet.forEach((p, i) => { k.oval(p[0] + 20, p[1] + 2, 15, 4.5, .15, k.a('#FFFFFF', .75 * shine)); k.range(4, j => k.circle(p[0] - 10 + j * 13, p[1] + 9 - (j % 2) * 9, 3, k.a('#E8D3B0', .9 * (1 - shine)))); });
      // box: polish tins, footrest, brush slot
      const X0 = 30; k.shadow(X0 + 8, F + 14, 92, 10); k.box(X0 - 66, F - 74, 132, 80, '#9A5434', 6); k.box(X0 - 66, F - 74, 132, 80, k.grain(k.a('#4A231C', .8), X0, F - 60, X0 + 40, F + 20), 6); k.box(X0 - 74, F - 84, 148, 14, '#C27A4A', 4); k.blob([[X0 - 26, F - 84, 1], [X0 - 18, F - 104], [X0 - 40, F - 116], [X0 + 44, F - 116], [X0 + 20, F - 104], [X0 + 28, F - 84, 1]], '#C27A4A'); k.circle(X0 - 34, F - 36, 16, '#E8C08A'); k.circle(X0 + 4, F - 36, 16, '#2E2A3A'); k.circle(X0 + 42, F - 36, 16, pop); for (const q of [-34, 4, 42]) k.circle(X0 + q - 4, F - 40, 6, k.a('#FFFFFF', .35));
      k.box(X0 + 84, F - 26, 44, 32, '#A9B8BC', 4); k.oval(X0 + 106, F - 26, 22, 6, 0, '#5E6B70');
      // the customer: linen suit, hurry in the shoes, patience in the rest
      const out = k.seg(t, 49.6, 60, 'lin'), inn = k.keys(t, [[0, 760], [4.6, 0, 'out']]), cx = 262 + inn + 0, ch = 575, foot = k.keys(t, [[14.6, 0], [15.8, 1], [24.6, 1], [25.8, 0]]), kn = k.keys(t, [[33, 0], [35.2, 1], [46, 1], [48.4, 0]]), step = k.keys(t, [[30.8, 0], [33.4, -96], [46.8, -96]]), away = t > 49 ? 560 * (t - 49) ** 1.15 / 10.6 : 0, X = cx + step * 1 + away, f = k.turn(t, [[48.35, 1]], -1, .45), fs = f < 0 ? -1 : 1, go = k.seg(t, 49, 49.4), stp = k.seg(t, 4.05, 4.6), fz = k.seg(t, 4.6, 5) * (1 - k.seg(t, 48.5, 48.95)), held = k.seg(t, 13.95, 14.25) * (1 - k.seg(t, 46.2, 46.55));
      const own = k.seg(t, 16.4, 24.4), rub = k.sin(t * 9), rubO = k.pulse(t, 16.4, 24.4, .3), rubM = k.pulse(t, 36, 45.6, .3), pay = k.pulse(t, 26.6, 29.8, .8), take = k.pulse(t, 13.2, 15, .7), look = k.seg(t, 30.2, 30.8);
      const CL = { skin: '#E8B594', hair: '#3A2622', style: 'short', hat: 'brim', hatC: '#F3E3C0', top: 'jacket', topC: '#F1E6CC', botC: '#E3D3B0', shoe: k.mix(dusty, '#3A1E1A', own), glasses: 1 };
      const H = (x, y) => [fs * (x - X) / ch, (y - F - 6) / ch]; let hands, feet = [[.035 + .015 * fz, 0], [-.035 - .015 * fz, 0]], pose = 'stand', to, u = 0, reach = 1, hip = [0, 0], lean = 0, tilt = .05, dist = 0, pitch = [0, 0], mouth = .1, brow = 0;
      const footOn = [X0 + 24, F - 128];
      if (t < 4.6) { pose = 'walk'; to = 'stand'; u = stp; dist = 760 - inn; hands = [[.05, -.43], [-.04, -.43]]; reach = stp; feet = undefined; }
      else if (away > 0) { to = 'walk'; u = go; dist = away; hands = [k.lerp([.05, -.41], [.09, -.57 + .012 * k.sin(t * 8)], go), k.lerp([.01, -.41], [.05, -.56 - .012 * k.sin(t * 8)], go)]; feet = undefined; lean = .06 * go; tilt = .05; mouth = .1 + .7 * go; }
      else {
        const tap = k.pulse(t, 7.4, 11.6, .3) * k.max(0, k.sin(t * 10)) * .5; pitch = [-tap, 0];
        const idle = [.05, -.43 + .02 * k.seg(t, 48, 48.3)], idl2 = [-.04 + .05 * k.seg(t, 48, 48.3), -.43 + .02 * k.seg(t, 48, 48.3)]; hands = [idle, idl2]; const watch = k.pulse(t, 6, 9.6, .7); hands[0] = k.lerp(idle, [.13, -.63], watch); hands[1] = k.lerp(idl2, [.03, -.6], watch * .7); tilt += .3 * watch;
        const sleeperLook = k.pulse(t, 9.8, 13.4, .7); tilt += .12 * sleeperLook; brow = .8 * sleeperLook; lean += .06 * sleeperLook;
        feet[0] = k.lerp(feet[0], H(...footOn), foot); feet[0][1] -= .07 * k.sin(foot * k.PI); lean += .42 * foot + .3 * take + .24 * pay; hip = [-.05 * foot - .02 * take, .015 * foot]; tilt += .1 * foot;
        const t0 = H(X0 + 58, F - 92); hands[0] = k.lerp(hands[0], t0, take); 
        { const b = H(footOn[0] - 14 + 26 * rub * rubO, footOn[1] - 22 - 6 * k.abs(rub)); hands[0] = k.lerp(hands[0], b, k.seg(t, 15.2, 16.4) * (1 - k.seg(t, 24.4, 25.4))); hands[1] = k.lerp(hands[1], [.17, -.36], foot); }
        hands[0] = k.lerp(hands[0], H(X0 + 112, F - 92), pay);
        tilt += .18 * k.pulse(t, 30.2, 34.4, .6); 
        // kneeling: the hip sinks, one knee on the pavement
        hip = [hip[0] - .02 * kn, hip[1] + .245 * kn]; feet[0] = k.lerp(feet[0], [.13, 0], kn); feet[1] = k.lerp(feet[1], [-.24, 0], kn); pitch[1] = 1.0 * kn; lean += .52 * kn; tilt += .1 * kn;
        const which = k.floor((t - 36) / 2.4) % 2, w = k.seg(k.frac((t - 36) / 2.4), 0, .16), P = [M.feet[0], M.feet[1]], from = P[1 - which] , to = P[which], bt = t < 38.4 ? P[0] : k.lerp(from, to, w); hands[0] = k.lerp(hands[0], H(bt[0] + 30 + 22 * rub * rubM, bt[1] - 16 - 5 * k.abs(rub)), k.seg(t, 34.6, 35.9) * (1 - k.seg(t, 45.6, 46.8))); hands[0] = k.lerp(hands[0], H(X0 + 58, F - 92), k.pulse(t, 45.5, 47.4, .7)); hands[1] = k.lerp(hands[1], [.2, -.2], kn);
        mouth = .1 + .4 * foot + .5 * kn;
      }
      k.shadow(X, F + 12, 78 + 40 * kn, 10); const tip = away > 0 ? go * (9 + 5 * k.sin(dist / 40)) : 0;
      // box is between them while he kneels: he moves round in front of it
      const C = k.person(X, F + 6 + 22 * kn - tip, ch, { look: CL, face: f, pose, to, u, reach, dist, hands, feet, hip, lean, tilt, pitch, mouth, brow, eyes: k.blink(t, 2), gaze: [.8, .1 + .7 * k.min(1, foot + kn)], grip: [.4 + .6 * held, .35] });
      if (away <= 0 && foot < .02) glint(C.feet[0][0] - 26, C.feet[0][1] + 2, k.pulse(t, 25.8, 27.6, .5) * .9);
      { const [x, y] = k.lerp([X0 + 58, F - 98], [C.palms[0][0], C.palms[0][1] + 6], held); k.at(x, y, 0, 1, () => { k.box(-38, -13, 76, 17, '#8A4B33', 8); k.box(-32, 3, 64, 13, '#3A2A2A', 3); }); if (held > .02) k.oval(C.palms[0][0], C.palms[0][1] - 5, 17 * held, 11 * held, 0, '#E8B594'); }
      // three coins, one after another
      k.range(3, i => { const s = 28 + i * .42, u = (t - s) / .3; if (u > 0 && u < 1) k.circle(k.lerp(C.palms[0][0], X0 + 106, u), k.lerp(C.palms[0][1], F - 28, u * u), 8, '#F0C75A', '#A8742E', 2); });
      if (rubO + rubM > .2) k.range(7, i => { const u = k.loop(t, .9, i / 7), p = rubO > .2 ? footOn : M.feet[0]; k.circle(p[0] + 20 + (rub > 0 ? 1 : -1) * 50 * u, p[1] - 6 - 34 * u + 40 * u * u, 7 * (1 - u), k.a('#EBD3AE', .8 * (1 - u) * (1 - (rubO > .2 ? own : shine) * .8))); });
      const g2 = t > 46.5 ? .55 + .45 * k.sin(t * 1.9) : 0; glint(M.feet[0][0] + 38, M.feet[0][1] - 4, g2 * k.seg(t, 46.5, 47.4), 1.2); glint(M.feet[1][0] + 34, M.feet[1][1] - 4, (.5 + .5 * k.sin(t * 1.9 + 2)) * k.seg(t, 47, 48), .8); if (away > 0) glint(C.feet[0][0] + 24, C.feet[0][1], .7);
      // one warm breath under the moustache
      k.steam(M.head[0] + 40, M.head[1] + 18, { h: 60, w: 9, alpha: .14, n: 1 });
    });
    k.vignette(deep, .2);
  },
};
