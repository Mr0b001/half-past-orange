export default {
  uk: 'Відлуння знало ще один куплет',
  en: 'The echo knew one more verse',
  draw(g, t, k) { // one-point perspective, the camera walks behind him through a pedestrian underpass
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, VY = -30, F = 520, hw = 620, hu = 430, hd = 400, Q = (x, y, z) => [x * F / z, VY + y * F / z], pink = '#F09AB8';
    const ring = z => [Q(-hw, -hu, z), Q(hw, -hu, z), Q(hw, hd, z), Q(-hw, hd, z)];
    const W1 = q => k.spline(q, [[0, 0], [16, 4400], [19.5, 5000], [22, 5050], [38, 5050], [42, 5260], [46, 5420], [60, 5440]]), w1 = W1(t), cam = W1(t - .7) - 640, w2 = k.spline(t, [[0, 9300], [21, 9300], [30, 8000], [40, 6350], [45, 5830], [47, 5760], [60, 5755]]), END = 9150, z1 = w1 - cam, z2 = w2 - cam;
    k.bg(deep); const S = 620, near = 120, i0 = k.floor((cam + near) / S), hum = i => (i === 11 ? (k.sin(t * 13) > -.4 || t % 7 < 5 ? 1 : .25) : 1);
    const e = ring(END - cam); // the way out
    for (let i = k.floor(END / S); i >= i0; i--) {
      const a0 = k.max(near, i * S - cam), b0 = k.min(END - cam, (i + 1) * S - cam); if (b0 <= a0) continue;
      const a = ring(a0), b = ring(b0), f = k.clamp((b0 - 400) / 5200) ** .6, w = k.mix(k.mix(mid, bg2, .45), deep, f * .8), l = hum(i);
      k.poly([a[0], a[3], b[3], b[0]], k.mix(w, deep, .12)); k.poly([a[1], a[2], b[2], b[1]], k.mix(w, soft, .12)); k.poly([a[0], a[1], b[1], b[0]], k.mix(w, deep, .55)); k.poly([a[3], a[2], b[2], b[3]], k.mix(w, deep, .4));
      const zm = (i + .5) * S - cam; if (zm > 180) { const L = [Q(-120, -hu + 4, zm - 90), Q(120, -hu + 4, zm - 90), Q(120, -hu + 4, zm + 90), Q(-120, -hu + 4, zm + 90)], M = Q(0, -hu, zm), s = Q(0, hd, zm), A = k.clamp((zm - 180) / 200); k.poly(L.map(([x, y]) => [x * 1.12, y - 3]), k.dark(w, .5)); k.poly(L, k.mix(mid, k.mix(glow, pale, .4), l)); k.glow(M[0], M[1], 420 * F / zm, glow, .3 * l * A); k.at(s[0], s[1], 0, [1, .2], () => k.glow(0, 0, 560 * F / zm, glow, .4 * l * A)); }
    }
    k.poly(e, k.mix(bg2, mid, .3)); k.clip(e, () => k.circle((e[0][0] + e[1][0]) / 2, k.lerp(e[0][1], e[3][1], .3), (e[1][0] - e[0][0]) * .09, pale));
    const zE = END - cam; for (let j = 1; j < 9; j++) for (const s of [-1, 1]) k.line([Q(s * hw, -hu + j * 92, near), Q(s * hw, -hu + j * 92, zE)], k.a(deep, .35), 2);
    for (const s of [-1, 1]) for (const [y0, y1] of [[24, 56], [80, 92]]) k.poly([Q(s * hw, y0, near), Q(s * hw, y1, near), Q(s * hw, y1, zE), Q(s * hw, y0, zE)], k.mix(pop, bg, .25));
    for (let q = k.floor((cam + near) / 155) + 1; q * 155 - cam < 3600; q++) { const z = q * 155 - cam; for (const s of [-1, 1]) k.line([Q(s * hw, -hu, z), Q(s * hw, hd, z)], k.a(deep, .34 * k.clamp(1.2 - z / 3600)), k.clamp(1500 / z, .6, 4)); }
    // whistling runs along the tiles as light and arrives a little bent
    const wave = (world, c, a) => { const z = world - cam; if (z < 150 || z > zE || a <= 0) return; const r = ring(z), w = F / z; k.poly(r, null, k.a(c, a * .25), 8 + 70 * w); k.poly(r, null, k.a(c, a), 2 + 17 * w); }, A = (u, n) => k.clamp(u * 5) * k.clamp(1 - u / n);
    [1, 1.7, 2.4, 3.6, 8, 8.7, 9.4, 10.6, 14.5, 15.2, 15.9, 17.1].forEach((n, i) => { const u = t - n; if (u > 0 && u < 5) { wave(W1(n) + 60 + u * 1150, i % 4 === 3 ? glow : pop, .85 * A(u, 5)); } });
    [21.3, 22, 22.7, 23.9, 26.4, 27.1, 27.8, 28.6, 29.8, 33, 33.7, 34.4, 35.6].forEach((n, i) => { const u = t - n; if (u > 0 && u < 6) wave(k.max(w2 - 300, 8600 - (n - 21) * 160) - u * 900, i % 4 === 3 ? glow : pink, .85 * A(u, 6)); });
    if (t > 46) k.range(16, i => { const u = t - 46.4 - i * .8; if (u > 0 && u < 3.4) { wave(5600 + u * 900, i % 2 ? pop : pink, .8 * A(u, 3.4)); wave(5600 - u * 260, i % 2 ? pink : pop, .7 * A(u, 2.6)); } });
    const both = k.seg(t, 46.4, 47);
    const arcTo = (s, B, u, T) => { const S0 = [s * .088 * B, -.745], dx = (T[0] - S0[0]) * s, dy = T[1] - S0[1], aT = k.atan2(dx, dy), aa = aT < 0 ? aT + k.TAU : aT, a = k.lerp(.1, aa, u), r = k.lerp(.3335, k.min(.33, k.hypot(dx, dy)), k.seg(a, 1.7, k.max(1.8, aa))); return [S0[0] + s * r * k.sin(a), S0[1] + r * k.cos(a)]; }; /* the arm goes up in a wide arc, so the elbow never flips */ 
    if (t > 20.8) { const [x, y] = Q(k.lerp(60, 190, k.seg(t, 30, 44)), hd, z2), h = 640 * F / z2, wv = k.pulse(t, 45.6, 48.4, .5); k.shadow(x, y, h * .22, h * .03); k.person(x, y, h, { view: 'front', turn: -.35 * k.seg(t, 44, 46), pose: 'walk', to: 'stand', u: k.seg(t, 45.7, 46.5), dist: (9300 - w2) * F / z2 * 1.6, tilt: .1 * k.sin(t * 3.9) * both, brow: .5, look: { top: 'longcoat', topC: '#B0476C', hair: '#C9CED6', style: 'bun', botC: deep, shoe: '#2B2230', glasses: 1, scarf: pop }, mouth: [.9, 'o', 1 - k.clamp(wv * 1.4)], amb: .22, hands: [arcTo(1, 1, wv, [.2, -.92 + .012 * k.sin(t * 13)]), undefined], reach: [k.seg(wv, 0, .12), 0], grip: .3, open: [wv, 0] }); }
    { const [x, y] = Q(-160, hd, z1), h = 690 * F / z1, raise = k.pulse(t, 21.8, 27.5, .7), hat = k.pulse(t, 44.8, 48, .55), still = k.seg(t, 20.2, 21) * (1 - k.seg(t, 38, 38.8)) + k.seg(t, 45.8, 46.6); k.shadow(x, y, h * .24, h * .035);
      k.person(x, y, h, { view: 'back', pose: 'walk', to: 'stand', u: still, dist: w1 * F / 640 * .95, lean: .05 * raise, tilt: .34 * k.pulse(t, 21.5, 34, 1.2) + .1 * k.sin(t * 3.9 + .4) * both, look: { skin: '#D9A27C', hair: '#241a22', style: 'short', topC: '#2F8F8B', botC: '#2A2B4A', hat: 'beanie', hatC: '#F0D9A0', bulk: 1.15, shoe: '#EDE6DA' }, amb: .18, hands: [arcTo(1, 1.15, hat, [.2, -.94 + .012 * k.sin(t * 12)]), arcTo(-1, 1.15, raise, [-.12, -.88])], reach: [k.seg(hat, 0, .12), k.seg(raise, 0, .12)], grip: .3, open: [hat, raise] }); }
    k.vignette(deep, .7);
  },
};
