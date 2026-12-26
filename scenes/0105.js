export default {
  uk: 'Чечітка в шкарпетках чутна лише дверям',
  en: 'Tap dance in socks, for one door only',
  draw(g, t, k) { // straight down into a courtyard; an old door is the stage
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, FX = k.tall ? 330 : 380, FY = k.tall ? 420 : 300, pink = '#E0688E', skin = '#D9A27C', wood = k.mix('#8A5A3C', bg2, .22), S = k.sin, C = k.cos;
    k.bg(deep);
    // walls fall away from the roofs to the floor
    const P = (w, u, h) => { const q = 1 + h * 2.4, [x, y] = [[u * FX, -FY], [FX, u * FY], [u * FX, FY], [-FX, u * FY]][w]; return [x * q, y * q]; }, wall = [k.mix(bg2, mid, .5), k.mix(bg2, mid, .3), k.mix(bg2, deep, .2), k.mix(bg2, mid, .12)], quad = (w, u0, u1, h0, h1, c) => k.poly([P(w, u0, h0), P(w, u1, h0), P(w, u1, h1), P(w, u0, h1)], c);
    for (let w = 0; w < 4; w++) {
      quad(w, -1, 1, 0, 1.6, wall[w]); quad(w, -1, 1, 0, 1.6, k.grain(k.a(deep, .75), ...P(w, 0, .5), ...P(w, 0, -.1))); for (const h of [.3, .74]) quad(w, -1, 1, h, h + .025, k.mix(wall[w], pale, .16));
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const i = w * 12 + r * 4 + c, u = -.72 + c * .48, h = [.1, .43, .9][r], H = [.13, .2, .3][r], on = (k.rand(i) > .22 || i % 9 === 0 ? k.seg(t, 2.5 + 21 * k.rand(i + 50), 2.62 + 21 * k.rand(i + 50)) : 0) * (1 - k.seg(t, 38 + 17 * k.rand(i + 90), 38.5 + 17 * k.rand(i + 90)));
        quad(w, u - .115, u + .115, h - .02, h + H + .02, k.mix(wall[w], pale, .22)); quad(w, u - .095, u + .095, h, h + H, k.mix(k.mix(deep, bg2, .4), k.mix(glow, '#F2B27A', k.rand(i + 7) * .6), on));
        if (on > .05) { const a = P(w, u + .03 * S(t * 3 + i), h + H * .3), z = 1 + h * 2.4, [mx, my] = P(w, u, h + H / 2); k.glow(mx, my, 70 * z, glow, .3 * on); if (i % 3) k.at(a[0], a[1], [0, k.PI / 2, k.PI, -k.PI / 2][w], z * (.6 + .4 * on), () => { k.oval(0, 13, 17, 9, 0, k.dark(['#7A4A78', '#35608A', '#7D3A4C'][i % 3], .1)); k.circle(0, 2 + 1.5 * S(t * 7.5 + i), 8.5, ['#2A1D1A', '#8E8C90', '#B5482A', '#17121A'][i % 4]); }); }
        quad(w, u - .004, u + .004, h, h + H, k.mix(wall[w], pale, .22)); }
    }
    // paving, moonlight from the top left
    const fl = [[-FX, -FY], [FX, -FY], [FX, FY], [-FX, FY]]; k.poly(fl, k.mix(mid, bg2, .3)); k.clip(fl, () => {
      for (let j = -9; j < 9; j++) for (let i = -8; i < 8; i++) { const x = i * 58 + (j & 1 ? 29 : 0), y = j * 52; k.box(x + 2, y + 2, 54, 48, k.mix(k.mix(mid, bg2, .45), soft, .16 * k.rand(i * 13 + j * 7)), 7); }
      k.poly([[-FX, -FY], [FX, -FY], [FX, -FY + 60], [-FX + 90, -FY + 90], [-FX + 90, FY], [-FX, FY]], k.a(deep, .5)); k.poly(fl, k.grain(k.a(deep, .8), 0, 0, 260, 460));
      // drain, bicycle against the wall, flowerpots
      k.circle(FX - 70, FY - 66, 26, k.mix(deep, mid, .3)); k.range(4, i => k.line([[FX - 88, FY - 78 + i * 9], [FX - 52, FY - 78 + i * 9]], deep, 4));
      k.range(3, i => { const x = FX - 48, y = -FY + 120 + i * 66; k.oval(x + 9, y + 11, 27, 25, 0, k.a(deep, .5)); k.circle(x, y, 25, '#9C5A48'); k.circle(x, y, 19, '#3A2426'); k.range(9, j => { const a = j * .7 + i, l = 26 + 9 * k.rand(i * 9 + j); k.at(x, y, a + .04 * S(t * 1.1 + j), 1, () => k.oval(l * .55, 0, l * .5, 7, 0, j % 2 ? '#4E8A6A' : '#3A6E5E')); }); });
    });
    const T1 = [], add = (a, b, d) => { for (let n = 0, q = a; q < b; n++, q += [d, d, d * .5, d * .5, d][n % 5]) T1.push(q); }; add(1.2, 26.6, .52); const nS = T1.length; add(35.4, 54.8, .62);
    const cAt = q => k.spline(q, [[0, [-60, 60]], [6, [40, -70]], [12, [-40, -130]], [18, [30, 110]], [23, [-20, 10]], [26.6, [0, -20]], [35, [0, -20]], [40, [36, 80]], [45, [-30, -90]], [50, [20, 20]], [55, [0, 0]], [60, [0, 0]]]), aAt = q => k.spline(q, [[0, -.6], [5, 1.2], [9, .4], [13, 5.4], [18, 6.9], [22, 12.4], [26.6, 12.57], [35, 12.57], [39, 14], [44, 11], [49, 17.6], [54, 18.85], [60, 18.85]]);
    const footAt = (q, s) => { const [x, y] = cAt(q), a = aAt(q); let u = 0; T1.forEach((n, i) => { if ((i % 2 ? 1 : -1) === s) u = k.max(u, q < n ? k.E.out2(k.clamp((q - n + .24) / .24)) : 1 - k.E.soft(k.clamp((q - n - .05) / .28))); }); const l = 50 + 74 * u, b = a + k.PI / 2 + s * (.34 + .2 * u); return [x + C(b) * l, y + S(b) * l, a + s * -.2, u]; };
    k.at(0, 0, -.16, 1, () => { // the door
      const X = -165, Y = -235; k.box(X + 12, Y + 16, 330, 470, k.a(deep, .6), 8); k.box(X, Y, 330, 470, wood, 8); k.box(X, Y, 330, 470, k.grain(k.a(k.dark(wood, .5), .8), -20, -80, 260, 330), 8); k.line([[X + 4, Y + 460], [X + 4, Y + 4], [X + 322, Y + 4]], k.light(wood, .3), 5, { smooth: false });
      for (const [a, b, h] of [[-137, -207, 170], [15, -207, 170], [-137, 0, 206], [15, 0, 206]]) { k.box(a, b, 122, h, k.dark(wood, .28), 5); k.box(a + 7, b + 8, 115, h - 8, k.mix(wood, soft, .08), 4); k.box(a + 20, b + 21, 84, h - 38, k.dark(wood, .12), 3); }
      k.range(10, i => k.line([[X + 12 + i * 33, Y + 30 + 200 * k.rand(i)], [X + 14 + i * 33, Y + 100 + 330 * k.rand(i)]], k.a(k.dark(wood, .45), .5), 2)); k.box(X + 298, -40, 22, 60, '#D7B24A', 6); k.tube([[X + 309, -22], [X + 280, -20], [X + 262, -14]], [13, 11, 9], '#F0D37A'); k.circle(X + 309, 8, 5, deep); for (const y of [-190, 170]) k.box(X - 12, y, 26, 46, k.mix(soft, mid, .4), 4); k.box(-34, -16, 68, 12, '#D7B24A', 4); k.box(-26, -12, 52, 4, deep);
    });
    // sound: with metal taps wide rings, in socks only a soft dent
    T1.forEach((n, i) => { const u = t - n, iron = i < nS; if (u < 0 || u > (iron ? 2.4 : .7)) return; const [x, y] = footAt(n, i % 2 ? 1 : -1); if (iron) for (const d of [0, .16]) { const q = u - d; if (q > 0) k.circle(x, y, 16 + 330 * q ** .8, null, k.a(d ? pale : glow, .75 * (1 - u / 2.4) ** 1.4), 7 * (1 - u / 2.4) + 1); } else k.circle(x, y, 12 + 26 * k.E.out(u / .7), null, k.a(pale, .8 * (1 - u / .7)), 3.5); });
    // the dancer from above
    const [cx, cy] = cAt(t), a = aAt(t), sp = (aAt(t + .05) - aAt(t - .05)) * 10, late = aAt(t - .16) - a, crouch = k.pulse(t, 27.4, 34.4, .9), bow = k.pulse(t, 56, 59.6, 1.1), R = 74 + 26 * k.min(1, k.abs(sp) * .3) + 32 * crouch, fold = i => 1 + .07 * S(i * 1.9 + t * 2.2) + .05 * S(i * 3.1);
    const skirt = (dx, dy, m, c, c2) => k.blob(Array.from({ length: 22 }, (_, i) => { const b = i / 22 * k.TAU + a + late * 1.2; return [cx + dx + C(b) * R * m * fold(i), cy + dy + S(b) * R * m * fold(i)]; }), c, c2, 3);
    const fw = [C(a + k.PI / 2), S(a + k.PI / 2)], rt = [C(a), S(a)], L = (x, y) => [cx + rt[0] * x + fw[0] * y, cy + rt[1] * x + fw[1] * y], off = (p, q) => [p[0] + 58 * q, p[1] + 74 * q];
    // shoes: on the feet, then carried by the hand to the edge of the door
    const place = s => [s * 21 + 104, 176], mv = s => (s < 0 ? k.seg(t, 29.2, 30.4) : k.seg(t, 31.6, 32.8)), shoe = (x, y, r, c, sock) => k.at(x, y, r, 1, () => { k.oval(5, 7, 15, 31, 0, k.a(deep, .4)); const b = [[-12, -24], [0, -31], [12, -24], [11, 0], [15, 18], [0, 33], [-15, 18], [-11, 0]]; k.blob(b, c); k.blob(b, k.grain(k.a(deep, .7), 0, 0, 16, 34)); if (sock) k.range(2, i => k.line([[-10, -8 + i * 11], [10, -8 + i * 11]], pop, 5)); else { k.oval(0, -15, 8, 11, 0, k.dark(c, .6)); k.line([[-12, -2], [0, 3], [12, -2]], k.light(c, .25), 5); k.oval(-4, 18, 4, 7, .2, k.a(pale, .5)); } });
    const feet = [-1, 1].map(s => { const [x, y, r] = footAt(t, s), out = L(s * 40, 116), c = crouch; return [k.lerp(x, out[0], c), k.lerp(y, out[1], c), r]; });
    skirt(20, 26, 1.03, k.a(deep, .45)); { const h = off([cx, cy], 1.05); k.tube([off([cx, cy], .3), h], [70, 46], k.a(deep, .4)); k.circle(h[0] + 14, h[1] + 18, 30, k.a(deep, .4)); }
    [-1, 1].forEach((s, i) => { const m = mv(s), [x, y, r] = feet[i], [px, py] = place(s), q = k.arc([x, y], [px, py], m, 60); if (m > 0) shoe(...feet[i], pale, true); shoe(m > 0 ? q[0] : x, m > 0 ? q[1] : y, k.lerp(r, .1 * s - .16 + (r > 9 ? 12.57 : 0), m), '#8E2438'); });
    [-1, 1].forEach((s, i) => { const [x, y] = feet[i]; k.tube([L(s * 16, 14), [k.lerp(cx, x, .6), k.lerp(cy, y, .6)], [x - fw[0] * 18, y - fw[1] * 18]], [24, 21, 17], k.mix(skin, bg, .15)); });
    skirt(0, 0, 1, pink); k.range(22, i => { const b = i / 22 * k.TAU + a + late * 1.2; k.line([[cx + C(b) * 32, cy + S(b) * 32], [cx + C(b + late * .3) * R * .95 * fold(i), cy + S(b + late * .3) * R * .95 * fold(i)]], k.a(k.dark(pink, .4), .5), 3.5); }); skirt(0, 0, 1, k.grain(k.a('#6A1F48', .85), cx - 30, cy - 30, cx + 90, cy + 110), k.light(pink, .25));
    // arms open like a balance pole, one bends to the shoe
    const hand = s => { const w = .5 * S(t * 3.1 + s) * (1 - crouch), base = L(s * (104 + 8 * S(t * 2.3 + s * 2)), 18 + 26 * w - 60 * bow), i = s < 0 ? 0 : 1, m = mv(s), f = k.arc([feet[i][0], feet[i][1]], place(s), m, 60), reach = s < 0 ? k.pulse(t, 28.3, 31.1, .7) : k.pulse(t, 30.8, 33.6, .7); return [k.lerp(base[0], f[0], reach), k.lerp(base[1], f[1], reach), reach]; };
    for (const s of [-1, 1]) { const h = hand(s), sh = L(s * 34, 4 + 30 * crouch + 20 * bow), mdl = [(sh[0] + h[0]) / 2 - fw[0] * 16, (sh[1] + h[1]) / 2 - fw[1] * 16], an = k.atan2(h[1] - mdl[1], h[0] - mdl[0]); k.tube([sh, mdl, [h[0], h[1]]], [25, 20, 14], pale); k.at(h[0], h[1], an, 1, () => { k.oval(7, 0, 13, 10, 0, skin); for (let j = -1; j < 3; j++) k.line([[12, j * 5 - 3], [k.lerp(25, 19, h[2]), (j * 7 - 4) * (1 - .4 * h[2])]], skin, 5.5); k.line([[3, -s * -8], [13, s * 15]], skin, 6); }); }
    const tr = [L(-40, 2), L(-22, -17), L(22, -17), L(40, 2), L(26, 20), L(-26, 20)].map(p => [p[0] + fw[0] * 26 * crouch, p[1] + fw[1] * 26 * crouch]); k.blob(tr, pale); k.blob(tr, k.grain(k.a(mid, .9), cx - 10, cy - 10, cx + 44, cy + 50));
    const nod = 7 * S(t * 6) * (t < 27 ? 1 : .4) * (1 - crouch), hd = L(0, 10 + nod * .4 + 40 * crouch + 34 * bow); k.at(hd[0], hd[1], a + late * .5 + .5 * k.pulse(t, 26.8, 28.4, .4), 1, () => { k.oval(0, 24, 9, 9, 0, skin); k.circle(0, 0, 30, '#5A2A22'); k.circle(0, 0, 30, k.grain('#2A1218', -4, -4, 22, 24)); k.range(5, i => k.line([[-20 + i * 10, 20], [-14 + i * 7, -2], [-3 + i * 1.5, -20]], k.a('#A8604A', .6), 2.5)); k.circle(0, -24, 16, '#6A3428'); k.circle(-3, -28, 6, '#A8604A'); k.line([[-13, -13], [0, -9], [13, -13]], pop, 6); });
    k.vignette(deep, .5);
  },
};
