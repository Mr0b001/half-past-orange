export default {
  uk: 'Він шукав дім, а знайшлося кругле',
  en: 'He was looking for home and found something round',
  draw(g, t, k) { // low, along a park path: Bruno and the orange
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 300, B = k.cast.bruno;
    const d = k.spline(t, [[0, 0], [6, 420], [10, 520], [16, 560], [18, 640], [24, 1900], [28, 2500], [31, 2650], [44, 2680], [47, 2760], [60, 4500]]);
    const O = k.spline(t, [[0, -900], [9, -200], [13, 860], [17, 1130], [20, 1700], [24, 2330], [27, 2790], [29.5, 2920], [31, 2930], [33.5, 2990], [36, 2925], [42, 2925], [60, 2925]]); // world x of the orange
    k.bg(k.mix(bg2, pale, .4), bg2, bg); k.circle(-420, -240, 100, pale); k.glow(-420, -240, 760, glow, .9);
    const strip = (p, w, f) => { const o = d * p; for (let i = k.floor((k.L + o - w) / w); i <= k.floor((k.R + o + w * .4) / w); i++) f(i * w - o, i); };
    strip(.1, 260, (x, i) => { k.blob([[x - 40, 140], [x - 20, -40 - 60 * k.rand(i)], [x + 120, -90 - 70 * k.rand(i)], [x + 270, -30], [x + 300, 140]], k.mix('#8C9A4C', bg2, .62)); }); strip(.35, 520, (x, i) => { const s = 12 * k.osc(t, 5, i * .2); k.tube([[x, 200], [x + 10, -60], [x - 6, k.T - 20]], [64, 48, 42], k.mix(mid, deep, .15)); k.tube([[x, 200], [x + 10, -60], [x - 6, k.T - 20]], [64, 48, 42], k.grain(k.a(deep, .6), x - 10, 0, x + 40, 10)); k.range(5, j => k.oval(x - 160 + j * 80 + s, -420 + 40 * k.sin(j * 2 + i), 110, 74, 0, k.mix(j % 2 ? '#C99A2E' : '#8C9A4C', bg2, .25))); });
    strip(.35, 1900, (x) => { k.box(x + 700, 100, 260, 16, k.mix(mid, deep, .4), 4); k.box(x + 700, 40, 260, 16, k.mix(mid, deep, .4), 4); k.box(x + 716, 40, 12, 150, deep); k.box(x + 932, 40, 12, 150, deep); });
    k.box(k.L, 180, k.W, k.B, k.mix('#8C9A4C', bg, .4)); k.poly([[k.L, 232], [k.R, 232], [k.R, 440], [k.L, 440]], k.mix(bg, bg2, .45)); g.fillStyle = k.speck(k.a(mid, .4), .15); g.fillRect(k.L, 232, k.W, 208); strip(1, 140, (x, i) => { k.oval(x + 90 * k.rand(i), 250 + 170 * k.rand(i + 7), 12, 6, 0, k.a(mid, .5)); k.at(x + 60, 210 + 14 * k.rand(i + 2), 0, 1, () => k.range(4, j => k.tube([[j * 9, 24], [j * 9 + 3, 0], [j * 13 - 6 + 5 * k.osc(t, 2.4, i * .1), -26 - 20 * k.rand(i + j)]], [7, 5, 2], '#6E7A38'))); });
    if (k.tall) { strip(1.25, 190, (x, i) => k.range(9, j => k.tube([[x + j * 13, 640 + 130 * (i % 3)], [x + j * 13 + 4, 600 + 130 * (i % 3)], [x + j * 17 - 14 + 7 * k.osc(t, 2.6, i * .1), 545 + 130 * (i % 3) - 30 * k.rand(i + j)]], [10, 8, 2], j % 2 ? '#6E7A38' : '#7E8F4A'))); strip(1.25, 260, (x, i) => k.at(x + 60, 560 + 420 * k.rand(i), i, 1.2, () => k.blob([[-18, 0, 1], [0, -11], [20, 0, 1], [0, 10]], i % 2 ? '#C99A2E' : '#B5703E'))); }
    // long tree shadows crossing the path
    strip(1, 700, x => k.poly([[x, 232], [x + 70, 232], [x + 330, 440], [x + 220, 440]], k.a(mid, .4)));
    const inM = k.seg(t, 43.4, 44.4), ph0 = t < 5.5 || (t > 44.8), chase = t > 17.2 && t < 29.4, DX = k.keys(t, [[0, -170], [17, -170], [22, -110], [29, -80], [44, -80], [60, -110]]);
    const sniff = k.pulse(t, 30.4, 33, .6) + k.pulse(t, 35, 38.5, .6), sit = false, bowing = k.pulse(t, 33, 35.2, .4), hop = k.pulse(t, 33.5, 34, .2), look = t > 8.6 && t < 17;
    const ox = O - d, oy = Y - 40, flying = O > -1e9;
    // shadows
    const ru = k.pulse(t, 17, 29.6, .5), dogArgs = { look: B, pose: 'walk', to: 'run', u: ru, dist: d + DX + 170, headY: (.38 + .05 * k.sin(t * 7)) * (1 - k.seg(t, 5.2, 6.1)) + .74 * sniff + .55 * bowing + .72 * k.pulse(t, 42.8, 44.4, .5), tilt: .3 * k.sin(t * 2.2) * k.pulse(t, 38.4, 43, .5) + .15 * k.pulse(t, 8.4, 17.2, .5), wag: k.lerp(k.keys(t, [[5.6, -.25], [6.4, .1], [17, .1], [17.5, .2]]), .5 * k.sin(t * 13), k.seg(t, 29.6, 30.4)), tongue: chase };
    if (k.tall) k.range(40, i => k.oval(-560 + (i % 8) * 160 + 40 * k.sin(i * 3) + 10 * k.osc(t, 5, i * .1), k.T + 30 + (i / 8 | 0) * 140, 130, 96, 0, k.mix(i % 3 ? '#8C9A4C' : '#C99A2E', bg2, .2 + .06 * (i % 2)))); k.at(0, 0, 0, 1, () => { k.layer(q => { q.save(); q.transform(1, 0, -1.25, -.36, Y * 1.25, Y + Y * .36); k.beast(DX, Y, 190, { ...dogArgs, amb: 0 }); if (inM < 1) k.circle(ox, Y - 42, 42, '#000'); q.restore(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = k.mix(mid, deep, .4); q.fillRect(0, 0, q.canvas.width, q.canvas.height); }, { alpha: .6 }); });
    const b = k.beast(DX, Y - 24 * hop, 190, dogArgs); let mx = ox, my = Y - 42, rot = O / 42; if (t > 43.4) { const q = b.head, m = [q[0] + 88, q[1] + 34]; mx = k.lerp(ox, m[0], inM); my = k.lerp(Y - 42, m[1], inM); rot = 2925 / 42; }
    if (t < 44.4) k.orange(mx, my, 42, { rot }); else { k.orange(mx, my, 42, { rot }); k.at(mx - 26, my + 14, 0, k.seg(t, 44.4, 44.6), () => k.blob([[-34, -4], [10, 8], [22, 20], [-10, 26], [-34, 18]], k.mix(B.patch, mid, .2))); }
    if (chase) k.range(6, i => { const u = k.loop(t, .7, i / 6); k.circle(DX - 160 - 180 * u, Y - 8 - 40 * u * k.rand(i), 8 + 20 * u, k.a(soft, .8 * (1 - u) * ru)); });
    // a sparrow and a hedgehog who thought it was theirs
    const hd = 3300 - d; if (hd > k.L - 100 && hd < k.R + 200) k.at(hd, 226, 0, [-1, 1], () => { k.range(13, i => { const a = -2.9 + i * .19; k.line([[-6 + 34 * k.cos(a), -20 + 26 * k.sin(a)], [-6 + 62 * k.cos(a), -20 + 50 * k.sin(a)]], '#6B4A3A', 8, { smooth: false }); }); k.blob([[-46, 0, 1], [-40, -36], [0, -52], [30, -30], [66, -8], [60, 0, 1]], '#6B4A3A'); k.blob([[24, 0, 1], [28, -26], [68, -8], [60, 0, 1]], '#D9B27C'); k.circle(68, -8, 5, deep); k.circle(46, -16, 4, deep); });
    k.range(5, i => { const u = k.loop(t, 9, i / 5); k.at(k.R + 100 - (k.W + 200) * u, -460 + 760 * u + 40 * k.sin(u * 12 + i), u * 14 + i, 1, () => k.blob([[-18, 0, 1], [0, -11], [20, 0, 1], [0, 10]], i % 2 ? '#C99A2E' : '#8C9A4C')); });
    k.vignette(mid, .34);
  },
};
