export default {
  uk: 'Струна ще хвилину не вірить, що все',
  en: 'The string takes a minute to believe it’s over',
  draw(g, t, k) { // macro: Teo's bass right after the last bow
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wood = '#B5602E', damp = k.seg(t, 49.5, 51), E0 = i => (i === 1 ? 1 : .3 - .05 * i) * Math.exp(-t * (i === 1 ? .028 : .09)) * (1 - damp) + (t > 2 && t < 4.6 ? 0 : 0);
    k.bg(k.mix(k.mix(wood, bg2, .64), deep, .1), k.mix(k.mix(wood, bg, .68), deep, .22)); k.range(24, i => { const x = -1180 + i * 100; k.line([[x, k.T], [x + 16 * k.sin(i * 1.9), -200], [x + 22 * k.sin(i * 1.3 + 2), 200], [x + 8, k.B]], k.a(k.mix(wood, deep, .6), .3), 5 + 5 * k.rand(i)); });
    k.at(0, 0, 0, k.tall ? .9 : 1.06, () => {
    // sound holes breathe warm dark air
    for (const s of [-1, 1]) k.at(s * 440, -10, 0, [s, 1], () => { const f = [[-36, -330], [-70, -250], [-30, -190], [26, -60], [16, 60], [44, 190], [84, 250], [48, 320], [6, 290], [20, 240], [2, 160], [-22, 40], [-14, -80], [-60, -200], [-86, -270]]; k.blob(f.map(([x, y]) => [x + 5, y + 6]), k.a(k.light(wood, .2), .3)); k.blob(f, '#140C18'); k.circle(-62, -286, 33, '#140C18'); k.circle(38, 288, 36, '#140C18'); k.glow(0, 0, 300, pop, .12 * E0(1)); });
    // stage light leaves in slices
    const L = k.keys(t, [[0, 0], [18, -120], [40, 320], [60, 520]]), off = k.seg(t, 26, 27) * .5 + k.seg(t, 41, 42) * .5; k.poly([[L - 260, -1200], [L + 140, -1200], [L + 380, 1200], [L - 480, 1200]], k.a(glow, .15 * (1 - off * .7))); 
    // bridge
    const Y = 232, b = [[-330, 470, 1], [-300, 360], [-210, 330], [-196, 262], [-230, Y + 20], [-190, Y - 4], [0, Y - 34], [190, Y - 4], [230, Y + 20], [196, 262], [210, 330], [300, 360], [330, 470, 1], [230, 466], [150, 400], [0, 384], [-150, 400], [-230, 466]]; k.blob(b.map(([x, y, c]) => [x + 16, y + 18, c]), k.a(deep, .4)); k.blob(b, '#E3BE88'); k.blob(b, k.grain('#8A5A3A', -40, Y, 120, 480)); k.blob([[-28, 300], [0, 278], [28, 300], [0, 344]], k.mix(wood, deep, .55)); for (const s of [-1, 1]) k.oval(s * 120, 330, 26, 16, s * .4, k.mix(wood, deep, .55));
    // fingerboard end
    k.poly([[-172, -1200], [172, -1200], [196, -300], [-196, -300]], '#1A1424'); k.poly([[-172, -1200], [172, -1200], [196, -300], [-196, -300]], k.grain(k.a(mid, .4), 40, -400, 190, -330)); k.box(-196, -304, 392, 12, k.mix(mid, deep, .4), 4);
    // four strings; one of them is still at the concert
    const xs = [-138, -46, 46, 138], W = [15, 12.5, 10, 8]; xs.forEach((x, i) => { const e = E0(i), A = 46 * e, top = -1200, X = y => x * (1 - (Y - y) * .00012), sh = v => k.sin((v - top) / (Y - top) * k.PI), p = (o) => Array.from({ length: 24 }, (_, q) => { const y = k.lerp(top, Y - 16, q / 23); return [X(y) + o * sh(y) * 1.25, y]; }); const c = [k.mix(soft, pale, .3), k.mix(glow, pale, .4), soft, pale][i];
      k.line(p(0).map(([a, q]) => [a + 16, q + 12]), k.a(deep, .3), W[i]); if (e > .01) { const l = p(-A), r = p(A); k.poly([...l, ...r.reverse()], k.a(c, .2 + .1 * k.sin(t * 31 + i))); k.line(p(-A), k.a(c, .6), 3, { smooth: false }); k.line(p(A), k.a(c, .6), 3, { smooth: false }); } const o = A * k.sin(t * 38 + i); k.line(p(o), c, W[i], { smooth: false }); k.line(p(o), k.a(deep, .35), W[i] * .9, { smooth: false, dash: [2.5, 5] }); k.line([[x, Y - 20], [x * .86, 1200]], c, W[i]); k.line([[x, Y - 20], [x * .86, 1200]], k.a(deep, .35), W[i] * .9, { dash: [2.5, 5] }); k.box(x - 12, Y - 34 + k.abs(x) * .16, 24, 12, k.mix('#8A5A3A', deep, .3), 3);
      if (i === 1 && e > .05) k.range(4, q => { const u = k.loop(t, 3.4, q / 4); k.oval(x, -60, (60 + 420 * u), (120 + 300 * u), 0, null, k.a(glow, .4 * e * (1 - u)), 4); }); });
    // the bow lifts off at the start
    const bw = k.seg(t, 1, 5, 'in2'); if (bw < 1) k.at(-60 * bw, 60 - 700 * bw, -.05 - .2 * bw, 1, () => { k.box(-1300, -11, 2600, 22, pale); k.range(9, i => k.line([[-1300, -8 + i * 2], [1300, -8 + i * 2]], k.a(mid, .25), 1)); k.box(-1300, -62, 2600, 17, '#7A3426', 8); });
    // rosin dust remembers every phrase, then settles
    k.range(70, i => { const s = 1.5 + 2.4 * k.rand(i), life = 16 + 26 * k.rand(i + 9), u = (t - s) / life; if (u < 0 || u > 1) return; const x = -300 + 600 * k.rand(i + 40) + 70 * k.sin(u * 5 + i) + 10 * E0(1) * k.sin(t * 9 + i), y = 90 - 50 * k.rand(i + 60) - (70 + 210 * k.rand(i + 77)) * k.sin(k.min(1, u * 2.2) * 1.5) + 330 * u * u; k.circle(x, y, 2.4 + 3.4 * k.rand(i + 3), k.a(pale, .85 * k.sin(u * k.PI) ** .5)); });
    // a moth takes the quiet for solid ground, lands on the string that is not finished
    // his palm: thank you, enough
    const h = k.keys(t, [[45, 0], [49.8, 1], [60, 1]]), px = k.lerp(1560, 226, h); k.hand(px, 40 + 40 * (1 - h) + 3 * k.osc(t, 4), 300, { pose: 'flat', skin: k.cast.teo.skin, sleeve: k.cast.teo.topC, rot: k.PI + .1, flip: 1, amb: .16 }); if (damp > 0) k.range(3, i => { const u = (t - 50.4 - i * .5) / 2.2; if (u > 0 && u < 1) k.circle(-46, 0, 60 + 330 * u, null, k.a(glow, .3 * (1 - u)), 5); });
    const fly = k.spline(t, [[14, [620, -420]], [18, [260, -60]], [21, [-160, -200]], [24, [-52, -120]], [25, [-46, -104]], [34, [-46, -104]], [35, [40, -210]], [38, [180, -330]], [42, [380, -160]], [46, [440, -286]], [54, [440, -286]], [56.2, [330, -360]], [58.4, [300, -30]], [60, [300, -30]]]); if (t > 14) { const sit = (t > 24.6 && t < 34.4) || (t > 45.6 && t < 54.2) || t > 58.3, bz = t > 24.6 && t < 34.4 ? 46 * E0(1) * k.sin(t * 38 + 1) * .85 : 0, f = sit ? .82 + (t < 34.4 ? .1 * k.sin(t * 38) : -.1 + .2 * k.sin(t * 2.2)) : .35 + .65 * k.abs(k.sin(t * 16)); k.at(fly[0] + bz, fly[1], sit ? 0 : .3 * k.sin(t * 3), 1.25, () => { for (const s of [-1, 1]) { k.blob([[0, -10, 1], [s * 46 * f, -36], [s * 58 * f, -8], [s * 26 * f, 14]], k.mix(pale, soft, .3)); k.blob([[0, 4, 1], [s * 34 * f, 8], [s * 30 * f, 34], [s * 6, 22]], soft); k.circle(s * 36 * f, -16, 5 * f, pop); k.line([[s * 2, -20], [s * 12, -40], [s * 20, -42]], deep, 2.4); } k.oval(0, 2, 7, 22, 0, k.mix(deep, mid, .3)); }); }
    });
    k.vignette(deep, .65);
  },
};
