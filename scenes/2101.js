export default {
  uk: 'Три струни вдають, що їх досі чотири',
  en: 'Three strings pretend there are still four',
  draw(g, t, k) { // macro: under the bow
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, snap = 34, wood = k.mix('#9A4640', bg, .42), dk = k.dark(wood, .42);
    k.bg(k.mix(wood, bg2, .25), wood); g.fillStyle = k.grain(k.a(k.mix(deep, bg, .3), .95), -120, -300, 700, 560); g.fillRect(k.L, k.T, k.W, k.H);
    for (let i = -16; i < 17; i++) k.line([[i * 74, k.T], [i * 74 + 26 * k.sin(i * 1.9), -100], [i * 74 - 18 * k.sin(i), 260], [i * 74 + 14, k.B]], k.a(dk, .22), 5 + 4 * k.rand(i + 20));
    // f-holes
    for (const s of [-1, 1]) k.at(s * 396, 60, s * .09, [s, 1], () => { const p = [[34, -260], [6, -210], [22, -90], [-14, 40], [2, 150], [-26, 214]]; k.tube(p.map(([x, y]) => [x + 5, y + 7]), [16, 30, 44, 44, 30, 16], k.light(wood, .18)); k.tube(p, [16, 30, 44, 44, 30, 16], deep); k.circle(46, -254, 26, deep); k.circle(-40, 210, 32, deep); });
    // fingerboard, bridge
    k.poly([[-150, k.T], [150, k.T], [176, -330], [-176, -330]], k.mix(deep, mid, .25)); k.poly([[-176, -330], [176, -330], [170, -306], [-170, -306]], k.dark(deep, .3));
    const by = 330, br = [[-250, by + 90, 1], [-226, by + 30], [-232, by - 16], [-120, by - 58], [0, by - 72], [120, by - 58], [232, by - 16], [226, by + 30], [250, by + 90, 1], [130, by + 84, 1], [96, by + 40], [0, by + 24], [-96, by + 40], [-130, by + 84, 1]], bc = k.mix('#E3B27A', soft, .25);
    k.at(20, 26, 0, 1, () => k.blob(br, k.a(deep, .4)));
    // bow: which string sings, how strong
    const play = [[0, 0], [7, 1], [13, 2], [19, 3], [25, 2], [43, 0], [48, 1], [53, 3]], cur = play.filter(p => p[0] <= t).at(-1)[1], lift = k.pulse(t, 34.1, 43, 1), press = 1 - lift, stroke = k.spline(t, [[0, -300], [4, 260], [8, -260], [12, 300], [16, -300], [20, 240], [24, -280], [28, 240], [31, -120], [34, 200], [36, 330], [41, 330], [43, 250], [46, -300], [49, 280], [51.5, -260], [54, 300], [57, -280], [60, 200]]), v = k.abs(k.spline(t, [[0, 1], [60, 1]])), tilt = k.keys(t, [[0, -.075], [6.4, -.075], [7, -.028], [12.4, -.028], [13, .028], [18.4, .028], [19, .075], [24.4, .075], [25, .028], [42, .028], [43, -.075], [47.6, -.075], [48, -.028], [52.6, -.028], [53, .075]]);
    const sx = [-132, -46, 46, 132], w = [13, 10, 8, 5], yB = -30, cols = [k.mix(soft, pale, .4), k.mix(soft, pale, .5), k.mix(pale, glow, .25), pale];
    const str = (i, sh) => { const X0 = sx[i] * .82, X1 = sx[i], Y1 = by - 62 + k.abs(sx[i]) * .12, amp = (i === cur ? 1 : .12) * press * (15 - i * 1.5) * (.75 + .25 * k.osc(t, .31, i)), n = 22, q = s => Array.from({ length: n + 1 }, (_, j) => { const u = j / n, y = k.lerp(k.T, Y1, u); return [k.lerp(X0, X1, u) + s * amp * k.sin(u * k.PI) , y]; });
      if (sh) { k.line(q(0).map(([x, y]) => [x + 26, y + 30]), k.a(deep, .4), w[i]); return; } const a = q(-1), b = q(1); k.poly([...a, ...b.reverse()], k.a(cols[i], .4)); for (const s of [-1, 0, 1]) k.line(q(s * k.sin(t * 60 + s)), k.a(cols[i], s ? .5 : 1), s ? 2 : w[i]); if (i < 3 && amp < 5) { const p = q(0); k.line(p, k.a(deep, .3), w[i] * .9, { dash: [2, 5], cap: 'butt' }); } };
    for (let i = 0; i < 4; i++) if (i !== 2 || t < snap) str(i, true);
    k.blob(br, bc); k.blob(br, k.grain(k.a(k.dark(bc, .4), .8), -40, by - 40, 160, by + 90)); k.blob([[-34, by + 6], [0, by - 26], [34, by + 6], [0, by + 14]], dk); for (const s of [-1, 1]) k.oval(s * 150, by + 10, 24, 15, s * .3, dk);
    for (let i = 0; i < 4; i++) { if (i !== 2 || t < snap) str(i); k.line([[sx[i], by - 62 + k.abs(sx[i]) * .12], [sx[i] * .8, k.B]], cols[i], w[i]); }
    // the fraying, then the two ends curl away
    const fr = k.seg(t, 20, snap); if (t < snap + .3) k.range(9, i => { const gn = 1 - k.seg(t, snap, snap + .3), fly = (i < 5 ? -1 : 1) * 60 * (1 - gn); const u = k.clamp(fr * 1.5 - i * .06), s = i % 2 ? 1 : -1, y = 90 + i * 9 + fly; if (u > 0) k.tube([[45, y], [45 + s * 26 * u, y - 10 * u], [45 + s * (44 * u + 4 * k.sin(t * 30 + i) * fr), y + (i - 4) * 9 * u]], [4 * gn, 3 * gn, gn], cols[2]); });
    if (t >= snap) { const u = k.spring(t, snap, 1.5, 2.6), wob = Math.exp(-(t - snap) * .9) * k.sin((t - snap) * 24) * 26, curl = (x, y, d, len) => { const p = []; let a = d > 0 ? -k.PI / 2 : k.PI / 2, X = x, Y = y; for (let j = 0; j < 26; j++) { p.push([X, Y]); a += (.015 * k.seg(t, snap, snap + .2) + .034 * u * j / 6) * (d > 0 ? 1 : -1); X += k.cos(a) * len / 26; Y += k.sin(a) * len / 26; } return p; }; const d = curl(46, by - 57, 1, 330 - 60 * u), top = curl(38, k.T, -1, (-330 - k.T) + 330); for (const p of [d, top]) { k.line(p.map(([x, y], j) => [x + 18 + wob * j / 26, y + 24]), k.a(deep, .35), 8); k.line(p.map(([x, y], j) => [x + (wob + 5 * k.sin(t * 7 + (p === d ? 0 : 2)) * press) * j / 26, y]), cols[2], 8); } }
    // the bow
    k.at(k.tall ? stroke * .42 - 400 : stroke, yB - 230 * lift, tilt - .12 * lift, 1, () => {
      k.box(-1500, 34 + lift * 60, 3000, 46, k.a(deep, .28), 10); k.box(-1500, -13, 2140, 27, k.mix(pale, glow, .22)); for (let i = 0; i < 6; i++) k.line([[-1500, -10 + i * 4], [640, -10 + i * 4]], k.a(k.mix(mid, soft, .4), .4), 1.3, { smooth: false }); for (let i = -14; i < 7; i++) k.box(i * 90 + 30 * k.rand(i + 60), -13, 26, 27, k.a(pale, .6)); k.box(-1500, -52 , 2320, 22, k.mix('#5A2A2A', deep, .3), 10); k.box(-1500, -50, 2320, 6, k.a(glow, .35), 3);
      k.box(612, -44, 150, 74, deep, 10); k.circle(690, -6, 17, pale); k.box(596, -20, 32, 42, soft, 4); k.box(745, -50, 40, 18, pale, 6);
      { const s = 330, r = 2.02 + .5 * tilt - .06 * k.sin(stroke / 90), c = k.cos(r), n = k.sin(r), gx = .6 * s, gy = -.1 * s; k.hand(706 - gx * c + gy * n, -46 - gx * n - gy * c, s, { rot: r, flip: true, skin: '#E0A884', sleeve: k.mix(deep, mid, .3), curl: [.62, .5 + .03 * k.osc(t, 2.3), .62, .66, .5], amb: .12 }); }
    });
    // rosin falls while it sings
    k.range(46, i => { const u = k.loop(t, 3 + 2 * k.rand(i), k.rand(i + 50)), x = k.lerp(-170, 170, k.rand(i + 99)) + 30 * k.wob(t, i, .5), a = k.sin(u * k.PI) * (.35 + .55 * press); k.circle(x + 20 * u, yB + 10 + 330 * u * u, 2 + 3.4 * k.rand(i + 7), k.a(pale, a)); });
    const fl = k.pulse(t, snap - .02, snap + .8, .3); if (fl > 0) k.glow(46, 60, 420, pale, .6 * fl); k.glow(-420, -420, 700, glow, .35); k.vignette(deep, .6);
  },
};
