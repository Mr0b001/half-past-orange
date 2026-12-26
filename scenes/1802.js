export default {
  uk: 'Його тінь дійшла до неї першою',
  en: 'His shadow got to her first',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; k.bg(k.mix(bg2, pale, .3), bg2, bg);
    k.circle(-250, -262, 66, pale); k.glow(-250, -262, 560, glow, .85);
    k.range(3, i => k.oval(-500 + i * 520 + t * (2 + i), -390 + i * 40, 210, 13, 0, k.a(pale, .55))); k.range(7, i => { const u = t * (24 + i * 2) - 700 + i * 60; k.bird(u, -330 + 30 * (i % 3) + 24 * k.sin(t * .4 + i), 34, { color: deep, pose: 'glide', to: 'fly', u: k.clamp(.5 + 2.5 * k.sin((t * .13 + i * .3) * k.TAU)), flap: t * 2.6 + i * .3 }); });
    k.blob([[k.L - 60, 80], [-700, -120], [-380, -40], [-60, -170], [330, -60], [700, -190], [k.R + 60, -60], [k.R + 60, 300], [k.L - 60, 300]], k.mix(bg, mid, .22)); k.blob([[k.L - 60, 140], [-500, 10], [-100, 60], [260, -20], [640, 50], [k.R + 60, 0], [k.R + 60, 300], [k.L - 60, 300]], k.mix(bg, mid, .36));
    k.range(12, i => { const x = 380 + k.rand(i) * 480, y = 10 + k.rand(i + 20) * 50; k.box(x, y - 26, 34, 40, k.mix(pale, bg, .4)); k.poly([[x - 5, y - 26], [x + 17, y - 48], [x + 39, y - 26]], k.mix(mid, pop, .1)); });
    const M = k.mix('#8FA05A', bg, .5); k.blob([[k.L - 60, 210, 1], [-300, 170], [200, 190], [k.R + 60, 150, 1], [k.R + 60, k.B + 40, 1], [k.L - 60, k.B + 40, 1]], M); k.blob([[k.L - 60, 210, 1], [-300, 170], [200, 190], [k.R + 60, 150, 1], [k.R + 60, k.B + 40, 1], [k.L - 60, k.B + 40, 1]], k.grain(k.a(mid, .55), 0, 230, 0, k.B + 300));
    const tr = k.keys(t, [[0, -1650], [30, 60, 'out2'], [60, 60]]), Y = -92; // nose of the train
    // shadow of viaduct and train lies on the meadow, thrown forward (skewed, to the right)
    const SH = k.mix(M, deep, .5), sh = f => { g.save(); g.transform(1, 0, .95, -.86, 330, 372); f(); g.restore(); };
    sh(() => { k.box(k.L - 900, 118, k.W + 1500, 18, SH); for (let i = -9; i < 9; i++) k.box(i * 190 - 18, -100, 34, 240, SH); });
    sh(() => { const n = tr + 210; k.box(n - 1240, 136, 1240, 66, SH, 12); for (let c = 0; c < 4; c++) for (let i = 0; i < 5; i++) k.box(n - 1226 + c * 312 + i * 56, 158, 34, 24, k.mix(M, glow, .3), 4); });
    // train
    k.at(tr, Y, 0, 1, () => { for (let c = 0; c < 4; c++) { const x = -c * 316; k.box(x - 304, -74, 304, 74, c ? pop : '#D8434E', c ? 9 : [9, 44, 9, 9]); k.box(x - 304, -74, 304, 74, k.grain(k.a(deep, .55), x - 150, -60, x - 90, 30), 9); k.box(x - 304, -22, 304, 7, pale); for (let i = 0; i < 5; i++) { k.box(x - 288 + i * 55, -60, 38, 28, k.mix(glow, pale, .3), 5); if (k.rand(c * 5 + i) > .35) k.circle(x - 268 + i * 55, -42, 9, deep); } for (const w of [-250, -210, -90, -50]) k.circle(x + w, 2, 10, deep); } });
    // viaduct
    const V = k.mix(mid, bg2, .35); k.box(k.L - 20, Y + 8, k.W + 40, 30, V); k.box(k.L - 20, Y + 2, k.W + 40, 10, k.mix(V, pale, .4)); for (let i = -7; i < 7; i++) { const x = i * 190; k.poly([[x - 22, Y + 36], [x + 22, Y + 36], [x + 28, 236], [x - 28, 236]], V); k.poly([[x - 22, Y + 36], [x + 22, Y + 36], [x + 28, 236], [x - 28, 236]], k.grain(k.a(deep, .6), x - 6, 0, x + 40, 20)); g.beginPath(); g.moveTo(x + 22, Y + 110); g.arc(x + 95, Y + 110, 73, k.PI, 0); g.lineTo(x + 168, Y + 34); g.lineTo(x + 22, Y + 34); g.fillStyle = V; g.fill(); }
    k.range(40, i => { const x = k.L + k.rand(i) * k.W, y = 240 + k.rand(i + 60) ** 1.4 * (k.B - 200), s = .5 + (y - 200) / 300; k.line([[x, y], [x + 5 * s + 3 * k.wob(t, i, .8), y - 20 * s]], k.a(k.mix(M, deep, .3), .6), 3 * s); });
    // she waits; his shadow comes first
    const wx = 150, wy = 440, H = 372, x0 = k.L - 190, x1 = -160, x2 = wx - 74, walk = k.seg(t, 32, 38, 'out2'), run = k.seg(t, 45.4, 48.6, 'soft'), hug = k.anti(t, 48.3, 49.8, .03, .06), wav = k.pulse(t, 39, 44.6, .5), mx = run > 0 ? k.lerp(x1, x2, run) : k.lerp(x0, x1, walk);
    // one solid shadow: the joints of the real figure, laid on the grass in one tone
    const figSh = (x, y, h, o, st, tp) => { g.save(); g.translate(x, y - 6); g.transform(1, 0, .98, -.52, 0, 0); g.scale(1, -1); g.save(); g.beginPath(); g.rect(0, 0, 0, 0); g.clip(); const p = k.person(0, 0, h, { ...o, look: { style: st, top: tp } }); g.restore();
      const dr = tp === 'dress', q = (a, b, u) => k.lerp(a, b, u), S = q(p.shoulders[0], p.shoulders[1], .5), Q = p.hip, HR = p.headR * 1.12, ux = (S[0] - Q[0]) * .4;
      for (const i of [1, 0]) { k.tube([Q, p.knees[i], p.feet[i]], [h * .12, h * .1, h * .08], SH); k.line([p.feet[i], [p.feet[i][0] + h * .07, p.feet[i][1]]], SH, h * .05); k.tube([[S[0], S[1] + h * .02], p.elbows[i], p.hands[i]], [h * .085, h * .075, h * .06], SH); k.circle(p.hands[i][0], p.hands[i][1], h * .036, SH); }
      if (o.open && o.open[0] > .05) for (let i = -2; i < 3; i++) { const a = -1.2 + i * .34; k.line([p.hands[0], [p.hands[0][0] + k.cos(a) * h * .085 * o.open[0], p.hands[0][1] + k.sin(a) * h * .085 * o.open[0]]], SH, h * .022); }
      k.blob([[S[0] - h * .095, S[1] + h * .01], [S[0] + h * .095, S[1] + h * .01], [Q[0] + h * .085 + ux, Q[1] - h * .12], [Q[0] + h * (dr ? .17 : .09), Q[1] + h * (dr ? .16 : .03), 1], [Q[0] - h * (dr ? .17 : .09), Q[1] + h * (dr ? .16 : .03), 1], [Q[0] - h * .085 + ux, Q[1] - h * .12]], SH);
      k.tube([S, p.head], h * .07, SH); k.oval(p.head[0], p.head[1], HR, HR * 1.12, 0, SH); if (st === 'bun') k.circle(p.head[0] - HR * .8 * o.face, p.head[1] - HR * .8, HR * .45, SH); g.restore(); };
    k.poly([[k.L, k.B], [k.L, 470], [60, 446], [320, 440], [520, 470], [k.R, 540], [k.R, k.B]], k.a(k.mix(pale, bg, .5), .5));
    // she looks at the train, turns to the path on the right; his shadow comes from behind and waves at her
    const hu = k.clamp(hug), her = { face: k.turn(t, [[29.6, 1], [44.2, -1]], -1, .7), hip: [0, -.006], hands: t < 29 ? [[.15, -.82], undefined] : [[.17, -.68], [.16, -.6]], reach: t < 29 ? [k.clamp(k.anti(t, 12, 13.4)) * (1 - k.seg(t, 24, 25.6)), 1] : hu, lean: .07 * hug };
    const him = { pose: t < 41 ? 'walk' : t < 47 ? 'stand' : 'run', to: t >= 41 && t < 47 ? 'run' : 'stand', u: t < 41 ? k.seg(t, 36.9, 37.9) : t < 47 ? k.seg(t, 45.4, 45.8) : k.seg(t, 48, 48.6), dist: mx - x0, hip: [0, -.006], hands: t > 46 ? [[.27, -.64], [.24, -.55]] : [[.26 + .035 * k.sin(t * 7), -.94 + .02 * k.sin(t * 7)], undefined], reach: t > 46 ? hu : [wav, 1], open: [k.seg(wav, .3, .7), 0], lean: .07 * hug, wind: .2 };
    figSh(wx, wy, H, her, 'bun', 'dress'); if (t > 32) figSh(mx, wy, H * 1.07, him, 'short', 'jacket');
    k.person(wx, wy, H, { look: { skin: '#E8BFA0', hair: '#5A2A20', style: 'bun', top: 'dress', topC: pale, legs: '#E8BFA0', shoe: '#D8434E', scarf: '#D8434E' }, ...her, tilt: k.keys(t, [[0, -.12], [29, -.1], [31, 0], [38.6, 0], [39.6, .34], [42, .34], [44, .05], [46, -.08], [49, .06]]), mouth: k.keys(t, [[0, .2], [40, .1], [42, .9]]), brow: k.pulse(t, 40, 46, .5), wind: .4 + .3 * k.wob(t, 1, .7) });
    if (t > 32) k.person(mx, wy + 2, H * 1.07, { look: { skin: '#A8714F', hair: '#221A1A', topC: '#35507A', botC: '#5A4A44', beard: 1 }, mouth: .9, ...him });
    k.vignette(mid, .35);
  },
};
