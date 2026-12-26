const R = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export default {
  uk: 'Заблукав у власному відбитку',
  en: 'Lost inside his own fingerprint',
  draw(g, t, k) { // straight down: a clerk, a lantern, a labyrinth he brought with him
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, z = k.keys(t, [[0, 2.5], [30, 2.3], [42, .74, 'soft'], [60, .7]]), sk = k.mix('#C98B6B', bg2, .42), rg = k.mix('#E5B79A', bg2, .3), far = k.seg(t, 32, 42);
    const N = 13, cen = [0, 20], loop = (q, a) => { const r = 24 + q * 27, wob = 1 + .07 * k.sin(a * 2 + q * .5) + .04 * k.sin(a * 3 - q * .8); return [cen[0] + k.cos(a) * r * wob * .92, cen[1] + k.sin(a) * r * wob * (1.12 + q * .012) - q * 3]; };
    // walk: along the furrows, slipping one ring inwards through each gap
    const gapA = q => (q * 2.399 + 1) % k.TAU, legs = [[0, 8.5, 2.6, 4.3], [8, 7.5, 4.3, 2.1], [16, 6.5, 2.1, 4.9], [24, 5.5, 4.9, 3.0], [31, 4.5, 3.0, 6.0], [43, 3.5, 6.0, 7.5]]; const pos = tt => { let L = legs[0], nx = legs[1]; legs.forEach((l, i) => { if (tt >= l[0]) { L = l; nx = legs[i + 1] || [60, l[1] - 1, l[3]]; } }); const u = k.clamp((tt - L[0]) / (nx[0] - L[0])), a = k.lerp(L[2], L[3], k.min(1, u / .86)), q = L[1] - k.E.soft(k.clamp((u - .86) / .14)); return loop(q, a); };
    const P0 = pos(t), P1 = pos(k.min(60, t + .55)), Pb = pos(k.max(0, k.min(t, 59.4) - .55)), hd = k.atan2(P1[1] - Pb[1], P1[0] - Pb[0]), fx = P0[0] * (1 - far), fy = P0[1] * (1 - far) + 60 * far, zz = z * (k.tall ? .95 : 1);
    k.bg(k.mix(bg, bg2, .35)); k.at(-fx * zz, -fy * zz, 0, zz, () => {
      // desk far below: papers, a stamp, the true time on a desk clock
      if (far > 0) k.alpha(k.seg(far, 0, .12, 'lin'), () => { const U = k.tall ? 10 : 0; k.box(-1300, -900 - U * 210, 2600, 1900 + U * 420, k.mix('#5E4A5A', bg, .55)); R(9 + U * 2, i => k.box(-1300, -900 + (i - U) * 210, 2600, 5, k.a(deep, .4))); R(5, i => k.abs(-900 + i * 130 + (i > 2 ? 760 : 0) - fx) < 270 + k.R / zz && k.at(-900 + i * 130 + (i > 2 ? 760 : 0), -260 + (i * 171) % 420, -.3 + i * .17, 1, () => { k.box(-150, -200, 300, 400, k.mix(pale, bg2, .35), 5); R(8, j => k.line([[-120, -160 + j * 40], [90 + 30 * k.rand(i + j), -160 + j * 40]], k.a(mid, .5), 5)); k.oval(70, 130, 34, 42, .2, null, k.a('#B5487A', .6), 6); })); if (560 - fx < 130 + k.R / zz) k.clock(560, -330, 100, { face: pale, rim: deep }); }); // out of the dark, as the light of the desk reaches it
      // the finger
      const dn = k.tall ? 3400 : 1300, F = [[-370, dn], ...(k.tall ? [[-392, 2000], [-366, 1300]] : []), [-372, 500], [-396, 120], [-350, -230], [-190, -420], [0, -468], [190, -420], [350, -230], [396, 120], [372, 500], ...(k.tall ? [[366, 1300], [392, 2000]] : []), [370, dn]]; k.poly(F.map(([x, y]) => [x + 50, y + 40]), k.a(deep, .4 * far)); k.blob(F, sk); k.clip(F, () => {
        k.box(-420, -480, 840, 1800, k.rad(-60, -60, 60, 560, k.light(sk, .12), k.a(sk, 0)));
        // all furrows in one go: shadow, ridge, light
        const rings = R(N + 1, q => R(64, i => loop(q, gapA(q) + .16 + (k.TAU - .32) * i / 63))), all = (dx, dy, c, w, L = rings) => { g.beginPath(); for (const P of L) P.forEach(([x, y], i) => (i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy))); g.lineCap = g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = c; g.stroke(); }; all(2.5, 4, k.a(deep, .45), 15); all(0, 0, rg, 13); all(-2, -2.5, k.a(pale, .22), 4);
        const low = R(15, i => 330 + i * 27).map((y, i) => (y - fy > 90 + k.B / zz ? [] : R(25, m => { const j = m / 3; return [-420 + j * 105, y + 30 + i * 3 - 44 * k.sin(j / 8 * 3.14) + 5 * k.sin(j * 2 + i)]; }))), outer = R(6, i => R(26, j => loop(14 + i, 3.0 + 3.4 * j / 25))); for (const L of [low, outer]) { all(2, 4, k.a(deep, .45), 15, L); all(0, 0, rg, 13, L); }
        k.line([[-420, 640], [-140, 610], [160, 628], [420, 600]], k.a(deep, .5), 12); if (k.tall) R(5, i => k.line([[-420, 1290 + i * 34], [-150, 1262 + i * 38], [150, 1270 + i * 36], [420, 1300 + i * 32]], k.a(deep, .3), 9)); k.tall ? k.box(-420, -480, 840, 4000, k.grain(k.a(deep, .75), 60, 0, 520, 60)) : k.box(-420, -480, 840, 1800, k.grain(k.a(deep, .75), 40, 0, 420, 420));
      }, true);
      // darkness with one hole in it
      const lr = 150 + 6 * k.wob(t, 1, 5); g.save(); g.fillStyle = k.rad(P0[0], P0[1], 30, 760, k.a(deep, 0), [.22, k.a(deep, .08)], [.6, k.a(deep, .62)], [1, k.a(deep, .74)]); g.globalAlpha *= 1 - .62 * far; k.box(-1400, k.tall ? -3200 : -1300, 2800, k.tall ? 7000 : 2800, g.fillStyle); g.restore(); k.glow(P0[0], P0[1], lr * 1.7, glow, .6);
      // his own footprints, found with some alarm
      R(26, i => { const s = 6 + i * .9, q = pos(s), n = pos(s + .1), h = k.atan2(n[1] - q[1], n[0] - q[0]), old = t > s ? .7 : 0; if (old) k.at(q[0] - k.sin(h) * (i % 2 ? 5 : -5), q[1] + k.cos(h) * (i % 2 ? 5 : -5), h, 1, () => { k.oval(0, 0, 5, 2.6, 0, k.a(deep, old)); }); });
      const stop = k.pulse(t, 27.5, 31, .5), wk = 1 - stop, st = k.sin(t * 7) * wk; k.at(P0[0], P0[1], hd + 1.2 * k.sin((t - 27.5) * 2.4) * stop, 1.3, () => { k.oval(5, 6, 14, 22, 0, k.a(deep, .4)); for (const s of [-1, 1]) k.oval(6 + s * st * 11, s * 6, 8, 4, 0, deep); k.tube([[0, 14], [9, 18], [19, 12]], [8, 7, 5], '#3E4A6E'); k.tube([[0, -14], [6 - st * 5, -20], [12 - st * 9, -17]], [8, 7, 5], '#3E4A6E'); k.oval(0, 0, 10, 18, 0, '#4E5E8E'); k.oval(0, 0, 10, 18, 0, k.grain(k.a(deep, .8), 2, 0, -10, 14)); k.circle(2, 0, 9, '#2A2230'); k.oval(-1, 0, 5, 4, 0, '#D9A27C'); k.circle(23, 12, 5, '#FFF0C8'); k.circle(23, 12, 8, null, deep, 2); });
      // the other hand, same owner, notices a tickle
      if (t > 43) { const c = k.keys(t, [[43, 0], [48, 1, 'out'], [54, .82], [60, .86]]); k.hand(k.lerp(-2300, -640, c), k.lerp(900, 190, c), 470, { skin: '#C98B6B', sleeve: '#4E5E8E', rot: -.32, pose: 'point', curl: [.7, .1 + .1 * k.sin(t * 3) * k.pulse(t, 48, 54, 1), .95, 1, 1], amb: .3 }); }
    });
    k.vignette(deep, .6);
  },
};
