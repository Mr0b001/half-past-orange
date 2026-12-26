export default {
  uk: 'Дід Панас наздоганяє сонце поверхами',
  en: 'Grandpa Panas chases the sun floor by floor',
  draw(g, t, k) { // tall house, shade climbs, an old man with a chair climbs too
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, FH = 178, G = 420, N = 5, hw = 330;
    k.bg(k.mix(pop, bg2, .62), k.mix(bg2, pale, .3), bg); k.cloud(-520 + t * 2, -300, 300, pale, soft); k.cloud(620 + t * 3, -200, 340, pale, soft);
    const cf0 = k.tall ? 1.4 : k.spline(t, [[0, 0], [8.6, .02], [13.4, 1], [19.6, 1.02], [24.4, 2], [29.6, 2.02], [34.4, 3], [39.6, 3.02], [44.4, 4], [48.6, 4.05], [54, 5], [60, 5.05]]);
    k.at(0, -40 + 86 * cf0, 0, 1.1, () => { // the far town sinks slower than our house
    k.range(14, i => { const x = -1330 + i * 200, h = 260 + 230 * k.rand(i); if (k.abs(x + 90) > 380) { k.box(x, G - h, 190, h + 300, k.mix(bg, mid, .25 + .1 * (i % 2))); k.range(6, j => k.box(x + 30 + (j % 3) * 50, G - h + 40 + (j / 3 | 0) * 90, 26, 42, k.mix(mid, j % 4 ? bg : deep, .5), 3)); } });
    k.box(-1500, G, 3000, 900, k.mix(bg, mid, .3)); }); k.at(k.tall ? 0 : -40, k.tall ? 60 : -279 + 256 * cf0, 0, 1.45, () => {
    k.box(-1500, G, 3000, 900, k.mix(mid, bg, .3)); k.box(-1500, G, 3000, 26, k.mix(mid, bg, .55)); k.range(16, i => k.line([[-1000 + i * 130, G + 28], [-1400 + i * 180, G + 700]], k.a(mid, .5), 4)); const fac = '#DE9468', face = k.mix(fac, bg2, .3); k.box(-hw, G - N * FH - 40, hw * 2, N * FH + 40, face); k.box(-hw - 22, G - N * FH - 62, hw * 2 + 44, 30, k.mix(face, pale, .4), 4);
    // roof: tank, aerials, pigeon
    k.box(-250, G - N * FH - 130, 120, 70, k.mix(mid, deep, .3), 8); k.line([[230, G - N * FH - 60], [230, G - N * FH - 190]], deep, 5); k.range(3, i => k.line([[200 + i * 8, G - N * FH - 180 + i * 22], [260 - i * 8, G - N * FH - 180 + i * 22]], deep, 4)); k.line([[-60, G - N * FH - 62], [-60, G - N * FH - 130], [-20, G - N * FH - 130], [-20, G - N * FH - 62]], k.mix(mid, deep, .4), 7, { smooth: false });
    const ch = [[0, 0], [9, 0], [13, 1], [20, 1], [24, 2], [30, 2], [34, 3], [40, 3], [44, 4], [49, 4], [53, 5]], fl = k.keys(t, ch, 'lin'), f0 = k.floor(fl + 1e-6), u = fl - f0, line = G - FH * (k.spline(t, [[0, .05], [9, .85], [20, 1.9], [30, 2.9], [40, 3.9], [50, 4.7], [60, 5.05]]));
    const nb = [['#C8504F', 'bob', 'читає'], [pop, 'curly'], ['#7B4A5C', 'bun'], ['#E0AE2E', 'pony'], [pop, 'long']];
    for (let f = 0; f < N; f++) { const y = G - f * FH; k.box(-hw, y - 6, hw * 2, 9, k.mix(face, mid, .4));
      for (const x of [-270, 90]) { k.box(x, y - 140, 80, 134, k.mix(face, pale, .5), 4); k.box(x + 7, y - 133, 66, 127, k.mix(deep, pop, .3), 3); } // doors to loggias
      const lit = k.seg(t, 9 + f * 10.4, 12 + f * 10.4); for (const x of [-170, 190]) { k.box(x, y - 130, 86, 74, k.mix(face, pale, .5), 4); k.box(x + 7, y - 123, 72, 60, k.mix(k.mix(deep, pop, .35), '#FFC766', lit), 3); if (lit > .4) k.glow(x + 43, y - 93, 90, '#FFC766', .35 * k.seg(lit, .4, .9)); const i = f * 2 + (x > 0 ? 1 : 0); if (i % 3 === 0) k.clip([[x + 7, y - 123], [x + 79, y - 123], [x + 79, y - 63], [x + 7, y - 63]], () => k.person(x + 43, y + 20, 150, { look: { topC: nb[f][0], style: nb[f][1] }, view: 'front', turn: k.osc(t, 7, i), amb: .1 })); }
      k.box(-52, y - 172, 90, 170, k.mix(deep, mid, .3 + .2 * (f % 2))); } // stairwell strip in the middle
    k.box(-52, G - N * FH, 90, N * FH, k.a(glow, .12)); for (let f = 0; f < N; f++) { const y = G - f * FH; k.line([[-48, y - 4], [-6, y - 88], [34, y - 92], [-6, y - 96], [-48, y - 172]], k.mix(soft, mid, .3), 8, { smooth: false }); }
    k.box(-hw, G - N * FH - 40, hw * 2, N * FH + 40, k.grain(k.a(deep, .3), 0, 0, hw * 1.6, 100));
    // the shade: shape of the opposite roofs
    const pr = []; for (let i = 0; i <= 12; i++) { const x = -hw + i * hw / 6; pr.push([x, line - ([0, 0, 26, 26, 60, 26, 26, 0, 0, 34, 34, 0, 0][i])], [x + hw / 6 - 1, line - ([0, 0, 26, 26, 60, 26, 26, 0, 0, 34, 34, 0, 0][i])]); } k.clip([[-hw, G - 2000], [hw, G - 2000], [hw, G], [-hw, G]], () => { k.poly([...pr, [hw + 60, G + 5], [-hw - 60, G + 5]], k.a(k.mix(mid, deep, .55), .5)); k.poly([...pr, [hw + 60, G + 5], [-hw - 60, G + 5]], k.a(pop, .12)); });
    for (let f = 0; f < N; f++) { const lit = k.seg(t, 9 + f * 10.4, 12 + f * 10.4); for (const x of [-170, 190]) if (lit > 0) { k.box(x + 7, G - f * FH - 123, 72, 60, k.a('#FFCB6B', .72 * lit), 3); k.glow(x + 43, G - f * FH - 93, 110, '#FFC766', .5 * lit); } }
    // balconies and the man
    const look = { skin: '#DDA583', hair: '#EDE7DC', style: 'ring', stache: 1, top: 'jacket', topC: pale, botC: '#3E5F8C', shoe: '#7B4A36', hat: 'brim', hatC: '#E8CF8C' }, Ss = [9, 20, 30, 40, 49];
    const chair = (x, y, a) => k.at(x, y, a, 1, () => { k.box(-26, -42, 50, 8, '#C8504F', 3); k.line([[-22, -36], [-26, 0]], '#C8504F', 6); k.line([[20, -36], [24, 0]], '#C8504F', 6); k.line([[-24, -40], [-32, -88]], '#C8504F', 7); });
    const railF = f => { const Y = f >= N ? G - N * FH - 62 : G - f * FH; if (f < N) { k.box(56, Y - 8, 268, 14, k.mix(face, pale, .5), 3); } };
    for (let f = 0; f < N; f++) railF(f);
    const YY = f => f >= N ? G - N * FH - 62 : G - f * FH - 8; { // he gets up, takes the chair, goes in, climbs two flights, comes out, puts it down and sits: one unbroken movement
      const c = k.max(0, Ss.filter(s => t > s - 1.2).length - 1), q = t - Ss[c], x = k.keys(q, [[-.2, 140], [.9, -34, 'soft'], [2, 26, 'soft'], [3.1, -34, 'soft'], [4.3, 140, 'soft']]), dist = k.keys(q, [[-.2, 0], [.9, 174, 'soft'], [2, 280, 'soft'], [3.1, 386, 'soft'], [4.3, 560, 'soft']]), v = .5 * k.seg(q, .9, 2) + .5 * k.seg(q, 2, 3.1), yy = k.lerp(YY(c), YY(c + 1), v);
      const us = 1 - k.seg(q, -1.05, -.35) + k.seg(q, 4.4, 5.1), ws = k.seg(q, -.25, .1) * (1 - k.seg(q, 4, 4.35)), cw = k.seg(q, -.5, -.1) * (1 - k.seg(q, 3.9, 4.35)), cold = Ss.reduce((a, s) => a + k.pulse(t, s - 2.2, s - .4, .5), 0), aw = k.max(1 - us, k.seg(cold, .1, .5));
      const o = { look, amb: 0, face: k.turn(q, [[-.35, -1], [.75, 1], [1.85, -1], [2.95, 1]], 1, .34), dist, seat: .3, ...(ws > 0 ? { pose: 'stand', to: 'walk', u: ws } : { pose: 'sit', to: 'stand', u: 1 - us }), tilt: (-.18 + .5 * cold) * us, eyes: k.lerp(.1, 1, aw), mouth: k.lerp(k.lerp(.8, -.6, cold), .1, 1 - us), brow: k.lerp(.1, -.6, cold) * us, hands: [k.lerp(k.lerp([.12, -.42], [.16, -.5], cold), [.16, -.66], cw), k.lerp([.02, -.42], [.14, -.62], cold)], reach: [k.max(us, cw), us], grip: [k.lerp(.4, .95, cw), .4] };
      g.save(); g.globalAlpha = 0; const H0 = k.person(x, yy, 142, o).hands[0]; g.restore(); chair(...k.lerp([130, YY(q < 2 ? c : c + 1)], [H0[0], H0[1] + 20], cw), -.5 * cw); k.person(x, yy, 142, o); }
    for (let f = 0; f < N; f++) { const Y = G - f * FH; k.range(12, i => k.line([[62 + i * 23, Y - 50], [62 + i * 23, Y - 6]], k.mix(pop, deep, .2), 4)); k.line([[58, Y - 52], [320, Y - 52]], k.mix(pop, deep, .2), 7, { smooth: false }); if (f % 2) k.range(4, i => k.circle(210 + i * 28, Y - 58, 13, '#C8504F')); else k.box(250, Y - 50, 50 + 3 * k.osc(t, 3, f * .3), 54, pale, 3); }
    // neighbour's cat has the same idea, one floor behind; doves on the roof make room
    { const c = k.max(0, Ss.filter(s => t > s + 3.5).length - 1), w = k.seg(t, Ss[c] + 3.5, Ss[c] + 8, 'lin'), a = k.seg(w, .1, .2) * (1 - k.seg(w, .86, .95)), cx = 290 + 24 * k.seg(w, 0, .16) - 24 * k.seg(w, .88, 1), cy = k.lerp(YY(c), YY(c + 1), k.seg(w, .14, .92)); // up the drainpipe
      k.line([[322, G], [322, G - N * FH - 50]], k.mix(face, deep, .35), 6, { smooth: false }); k.at(cx, cy, -k.PI / 2 * a, 1, () => k.beast(0, 0, 38, { look: { kind: 'cat', color: '#8A6A5A' }, pose: 'loaf', to: 'walk', u: k.seg(w, 0, .09) * (1 - k.seg(w, .92, 1)), dist: 178 * k.seg(w, .02, .97), face: k.turn(t, [[Ss[c] + 3.5, 1], [Ss[c] + 7.6, -1]], -1, .4) })); }
    k.range(4, i => { const fy = k.seg(t, 54.1 + i * .12, 56.6 + i * .12, 'in2'); k.bird(70 + i * 28 + 142 * k.seg(t, 50, 52.6) + 700 * fy, G - N * FH - 62 - 420 * fy, 30, { pose: 'walk', to: 'fly', u: k.seg(t, 54 + i * .12, 54.4 + i * .12), dist: 142 * k.seg(t, 50, 52.6), color: '#8E8A98' }); });
    });
    k.glow(-900, -300, 620, glow, .6); k.vignette(mid, .32);
  },
};
