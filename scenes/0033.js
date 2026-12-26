export default {
  uk: 'Вона вимикає лампу так, щоб темрява не впала',
  en: 'She turns off the lamp so the dark lands softly',
  draw(g, t, k) { // POV from the pillow
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, off = k.seg(t, 44, 48.5), li = .55 + .45 * k.seg(t, 2, 4) - .92 * off, W = k.mix(k.mix(bg, bg2, .5), k.mix(glow, bg2, .55), .42 * li);
    const eye = k.keys(t, [[0, 0], [2.6, .8], [3.4, .3], [5, 1], [47, 1], [50, .55], [52, .7], [58, .12]]), sway = 6 * k.wob(t, 1, .4);
    let N = [0, 0, 1]; const reach = (sh, to, s, o, key = 'palm', elbow) => { // sleeve from the shoulder, forearm and hand, the palm or the fingertips land on the target
      const S0 = elbow || sh, rot = k.atan2(to[1] - S0[1], to[0] - S0[0]) + (o.bend || 0), O = { skin: k.cast.nina.skin, sleeve: '#5AC1B8', ...o, rot }, q = k.hand(9e4, 9e4, s, O)[key], w = [to[0] - q[0] + 9e4, to[1] - q[1] + 9e4], L = k.min(1.5 * s, .8 * k.hypot(w[0] - S0[0], w[1] - S0[1])), c = k.cos(rot), n = k.sin(rot), at = (a, b) => [w[0] + a * c - b * n, w[1] + a * n + b * c], el = at(-L, 0), sl = k.mix('#5AC1B8', k.ambC, (o.amb || 0) * .8), arm = elbow ? [sh, k.lerp(sh, elbow, .55), elbow, el] : [sh, k.lerp(sh, el, .5), el];
      k.tube(arm, [s * .74, s * .64, s * .54], sl); k.tube(arm, [s * .74, s * .64, s * .54], k.grain(k.a(k.dark(sl, .34), .7), sh[0], sh[1] - s * .1, sh[0] - s * .2, sh[1] + s * 1.2)); k.clip([at(-L, -s), at(s * 1.6, -s), at(s * 1.6, s), at(-L, s)], () => k.hand(w[0], w[1], s, O)); };
    k.bg(k.dark(W, .35), W); k.at(sway, 4 * k.wob(t, 2, .4), .01 * k.wob(t, 3, .3), 1.03, () => {
      k.poly([[k.L - 40, k.T - 40], [k.R + 40, k.T - 40], [420, -330], [-460, -330]], k.dark(W, .2)); k.line([[-460, -330], [420, -330]], k.dark(W, .4), 6); k.line([[420, -330], [430, 600]], k.dark(W, .4), 6); k.line([[420, -330], [k.R + 60, k.T - 60]], k.dark(W, .4), 6);
      // window with moon that waits for its turn
      k.box(-440, -290, 260, 350, k.mix(mid, soft, .3)); k.box(-424, -274, 228, 318, k.lin(0, -274, 0, 44, deep, k.mix(bg2, mid, .7))); k.clip([[-424, -274], [-196, -274], [-196, 44], [-424, 44]], () => { k.moon(-420 + 130 * k.seg(t, 20, 58), -190, 32); k.range(5, i => k.box(-424 + i * 50, 0 - 60 * k.rand(i), 46, 120, k.mix(deep, mid, .3))); }); k.box(-316, -274, 10, 318, k.mix(mid, soft, .3)); k.beam([[-424, 44], [-196, 44], [260, k.B], [-260, k.B]], pale, .28 * off);
      // drip stand
      k.line([[330, k.B], [330, -410], [270, -420]], k.mix(soft, mid, .4), 9); const dr = .03 * k.osc(t, 4); k.at(272, -412, dr, 1, () => { k.box(-46, 14, 92, 130, k.a('#BFE6F0', .45), [10, 10, 34, 34]); k.box(-46, 60, 92, 84, k.a('#BFE6F0', .55), [0, 0, 34, 34]); k.box(-14, 150, 28, 52, k.a('#fff', .3), 10); const u = k.loop(t, 1.6); k.oval(0, k.lerp(156, 188, u * u), 5, 7, 0, '#DDF4FA'); }); k.line([[272, -210], [300, 0], [240, 220], [170, 420]], k.a('#DDF4FA', .5), 5);
      // lamp on its long arm
      k.line([[k.R, -120], [560, -260], [440, -210]], k.mix(mid, deep, .2), 14, { smooth: false }); k.at(420, -196, 2.55, 1, () => { k.poly([[-26, -30], [26, -30], [64, 40], [-64, 40]], k.mix('#3FB8A8', bg, .3)); k.oval(0, 40, 64, 14, 0, k.mix(mid, k.mix(glow, pale, .4), k.clamp(li))); }); k.glow(396, -160, 560, glow, .55 * k.clamp(li));
      // Nina leans in
      const near = k.keys(t, [[4, 0], [8, .72], [20, .72], [23, 1], [30, 1], [33, .7], [44, .7], [51, .5], [58, .25]]), X = k.spline(t, [[0, 230], [8, 60], [20, 20], [27, -20], [34, 40], [44, 90], [52, 60], [60, 260]]), r = 92 + 92 * near, Y = -70 + 40 * near + 5 * k.osc(t, 3.8), say = 0; void say;
      N = [X, Y, r]; k.face(X, Y, r, { look: { ...k.cast.nina, topC: '#5AC1B8' }, view: 'front', turn: .3 * k.wob(t, 5, .3) - .25 * k.pulse(t, 14, 19, .8) + .6 * k.pulse(t, 42, 49, 1), tilt: .14 + .05 * k.wob(t, 6, .4), gaze: [-.2 + .7 * k.wob(t, 7, .3) * (1 - near), .5], eyes: k.blink(t, 2), mouth: [k.lerp(.3, .85, k.pulse(t, 28, 60, 3)), 'open', k.max(k.pulse(t, 10, 14, .2), k.pulse(t, 36, 39, .2)) * k.clamp(.5 + 1.4 * k.sin(t * 9))], brow: .3 + .3 * k.pulse(t, 14, 20, 1), amb: .12 + .4 * (1 - k.clamp(li)) });
      k.at(X - r * .62, Y + r * 1.72, .3 * k.osc(t, 3) * near, r / 180, () => { k.line([[0, -50], [0, 0]], soft, 5); k.clock(0, 26, 27, { face: pale, rim: glow }); });
      // hands: pillow, forehead, lamp
      const pil = k.seg(t, 19.4, 21.6, 'io') * (1 - k.seg(t, 28.6, 30.6, 'io')), pat = k.max(0, k.sin(t * 5.2)) * k.pulse(t, 21.8, 28, .5), sq = 1 - k.seg(t, 28.6, 29); for (const s of [-1, 1]) if (pil > 0) { const sh = [X + s * r * 1.35, Y + r * 2.15 + 190 * (1 - k.seg(pil, 0, .3))], a = k.arc([X + s * r * 1.5, 640], [s * (450 - 26 * pat), 372 + 16 * pat], pil, 60); reach(sh, a, 190, { flip: s > 0 ? false : true, bend: s * .25, amb: .16, curl: [.3, .3 + .3 * pat * sq, .34 + .3 * pat * sq, .38 + .3 * pat * sq, .44 + .3 * pat * sq] }); } // she plumps our pillow from both sides
      const lm = k.seg(t, 41.2, 43.8, 'io') * (1 - k.seg(t, 49, 51, 'io')); if (lm > 0) { const sh = [X + r * 1.35, Y + r * 2.15 + 190 * (1 - k.seg(lm, 0, .3))], a = k.arc([X + r * 2.1, 660], [444, -168], lm, 40), tw = k.seg(t, 43.8, 44.4) * (1 - k.seg(t, 48.6, 49)); reach(sh, a, 172, { bend: .3 * k.sin(off * 7) * tw - .1, amb: .2 + .3 * off, flip: false, curl: [.25 + .3 * tw, .2 + .42 * tw, .22 + .36 * tw, .28 + .3 * tw, .34 + .26 * tw] }, 'pinch'); } // two fingers on the dimmer
      k.at(X + r * .72, Y + r * 2.1, .05 * k.osc(t, 4), r / 180, () => { k.box(-40, 0, 84, 106, pale, 8); k.circle(2, 40, 20, k.cast.nina.skin); k.range(2, i => k.box(-24, 70 + i * 14, 52, 7, k.a(mid, .7), 3)); }); // her badge
    });
    // our own blanket hills, our own fingers holding hers for a moment
    const br = 9 * k.osc(t, 4.6), bl = [[k.L - 30, 410, 1], [-440, 392 + br], [-120, 356 + br], [160, 372 + br], [470, 402 + br], [k.R + 30, 420, 1], [k.R + 30, k.B + 30, 1], [k.L - 30, k.B + 30, 1]], bc = k.mix(k.mix(pale, bg2, .35), glow, .16 * k.clamp(li)); k.blob(bl, k.mix(bc, bg, .3 * off)); k.blob(bl, k.grain(k.a(mid, .85), 0, 380, 60, 660)); k.box(k.L, 432 + br, k.W, 10, k.a('#3FB8A8', .6));
    const hh = k.seg(t, 31.4, 33.4, 'io') * (1 - k.seg(t, 40, 42, 'io')); if (hh > 0) { const sqz = k.pulse(t, 33.4, 39.8, .3), stroke = k.sin(t * 2.4) * k.pulse(t, 34.4, 39, .6), dy = (k.B - 160) * (1 - hh);
      k.hand(-176, 434 + dy, 200, { skin: '#E5B79A', sleeve: '#9FB6CC', rot: -.12, amb: .18, curl: [.1, .2, .24, .3, .36] });
      const [X, Y, r] = N; reach([X + r * 1.42, Y + r * 2.3 + dy], [34 + 7 * stroke, 414 + dy], 186, { flip: true, bend: .12, amb: .16, curl: [.35 + .1 * sqz, .22 + .3 * sqz, .26 + .3 * sqz, .3 + .3 * sqz, .36 + .28 * sqz] }, 'grip', [X + r * 1.42 + 150, 420 + dy]); }
    // our eyelids
    const lid = 1 - eye; if (lid > .01) { const c = k.dark(deep, .1), y1 = k.lerp(k.T - 120, 10, lid), y2 = k.lerp(k.B + 120, 10, lid); k.blob([[k.L - 90, k.T - 300, 1], [k.R + 90, k.T - 300, 1], [k.R + 90, k.lerp(k.T, 60, lid), 1], [0, y1], [k.L - 90, k.lerp(k.T, 60, lid), 1]], c); k.blob([[k.L - 90, k.B + 300, 1], [k.R + 90, k.B + 300, 1], [k.R + 90, k.lerp(k.B, 0, lid), 1], [0, y2], [k.L - 90, k.lerp(k.B, 0, lid), 1]], c); }
    k.vignette(deep, .6);
  },
};
