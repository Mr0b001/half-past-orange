export default {
  uk: 'Апельсин тут єдиний, хто не хвилюється',
  en: 'The orange is the only calm one in the room',
  draw(g, t, k) { // macro: bedside table
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wv = k.max(k.pulse(t, 5, 12, 2.4) * .6, k.pulse(t, 20, 40, 5), k.pulse(t, 51, 58, 2) * .35), sh = wv * k.sin(t * 38) * 3, TY = 236;
    k.bg(k.mix(bg, deep, .2), k.mix(bg2, '#4F8F88', .3));
    // out of focus: rail of the bed, folded sheet, the monitor
    k.range(6, i => k.box(-900 + i * 78, -60 + sh * 2, 30, 400, k.a(soft, .35), 15)); k.box(-940, -96 + sh * 2, 490, 44, k.a(pale, .4), 22); k.blob([[-960, 60], [-700, -20], [-420, 40], [-360, 260], [-960, 300]], k.a(pale, .22));
    k.box(330, -390, 420, 300, k.mix(mid, deep, .3), 26); k.box(352, -368, 376, 256, k.mix(deep, '#1F4F4A', .5), 14); k.line([[540, -90], [540, 240]], k.mix(mid, deep, .3), 30);
    k.clip([[352, -368], [728, -368], [728, -112], [352, -112]], () => { const w = (y, f, c, a) => { const p = []; for (let i = 0; i <= 60; i++) { const x = 352 + i * 6.3, s = t * 1.4 - (60 - i) * .05; p.push([x, y - a * f(s)]); } k.line(p, c, 6, { smooth: false }); }; w(-280, s => { const u = k.frac(s * 1.5); return u < .1 ? k.sin(u * 31) : u < .2 ? -.3 * k.sin((u - .1) * 31) : 0; }, '#7FE0B0', 60); w(-160, s => Math.exp(-(((k.frac(s / 9) - .5) * 5) ** 2)) + .1 * k.sin(s * 9), pop, 50 + 40 * wv); }); k.glow(540, -240, 330, '#7FE0B0', .3);
    // lamp light from the left
    k.beam([[-330, k.T], [-140, k.T], [520, 420], [-520, 420]], glow, .5); k.digits(-250, -330, 62, k.mix(pop, pale, .15), { off: k.a(pop, .1) }); k.box(-380, -386, 260, 112, null, 18, k.a(soft, .5), 6);
    // table
    k.box(k.L, TY + 60, k.W, k.B, k.mix(mid, bg, .3)); k.poly([[k.L, TY - 70], [k.R, TY - 70], [k.R, TY + 66], [k.L, TY + 66]], k.mix(pale, soft, .3)); k.poly([[k.L, TY - 70], [k.R, TY - 70], [k.R, TY + 66], [k.L, TY + 66]], k.grain(k.a(mid, .5), 100, TY - 60, 760, TY + 160)); k.box(k.L, TY + 58, k.W, 22, k.mix(soft, mid, .3)); k.box(-80, TY + 150, 230, 22, k.mix(soft, pale, .4), 11);
    // glass of water: everything the bed feels, it shows
    const gx = 292 + sh * .6, G = [[gx - 84, -120, 1], [gx + 84, -120, 1], [gx + 68, 226, 1], [gx - 68, 226, 1]]; k.shadow(gx + 50, 226, 170, 22, deep, .35); k.poly(G, k.a(pale, .2)); const wl = []; for (let i = 0; i <= 12; i++) { const u = i / 12 * 2 - 1; wl.push([gx + u * 78, -30 + (3 + 22 * wv) * k.sin(u * 5 + t * 9) * k.cos(t * 5.3)]); } k.poly([...wl, [gx + 66, 220], [gx - 66, 220]], k.a('#9AD0E0', .5)); k.line(wl, k.a('#FFFFFF', .9), 6); k.poly(G, null, k.a('#FFFFFF', .55), 6); k.line([[gx - 58, -90], [gx - 50, 180]], k.a('#FFFFFF', .5), 10); k.line([[gx + 20, -260], [gx - 14, 200]], pop, 15, { smooth: false }); k.line([[gx + 20, -260], [gx + 72, -304]], pop, 15); k.range(6, i => { const u = k.loop(t, 2.6, i / 6); k.circle(gx - 40 + i * 17, 200 - 220 * u, 4 + 2 * u, k.a('#FFFFFF', .7 * wv)); });
    // pills, a hair tie, a ring taken off
    k.oval(-370, 246, 60, 16, 0, k.a(deep, .2)); k.circle(-372, 214, 34, null, '#D9A25A', 9); k.circle(-346, 184, 9, '#FFFFFF');
    // the orange
    const grab = k.seg(t, 18.5, 21.5), rel = k.seg(t, 42, 45.5), H = grab * (1 - rel), sq = H * wv, lift = 120 * k.pulse(t, 22.6, 42, 3), R = 150, roll = t > 42 ? .22 * Math.exp(-(t - 42) * .35) * k.sin((t - 42) * 2.4) : 0, ox = -60 + roll * R + (H > .5 ? sh * 2.4 : 0), oy = TY - R + 28 - lift;
    k.shadow(ox + 46, TY + 22, 190 - lift * .35, 26, deep, .5 - lift * .0018);
    const orange = (x, y) => k.at(x, y, 0, [1 + .05 * sq, 1 - .06 * sq], () => { k.orange(0, 0, R, { rot: roll + .12 }); k.range(26, i => { const a = k.rand(i) * k.TAU, r = R * .9 * k.rand(i + 30) ** .5; k.circle(r * k.cos(a), r * k.sin(a), 2.6, k.a('#C94A00', .5)); }); k.range(4, i => k.alpha(rel, () => k.line([[34 + i * 22, 26 + i * 5], [38 + i * 22, 36 + i * 5], [36 + i * 22, 47 + i * 4]], '#B84400', 5))); });
    if (H <= 0) orange(ox, oy); else { const off = 1 - k.max(0, H), hx = ox - 214 - 1150 * off, hy = oy + 64 + 260 * off - 90 * k.sin(off * k.PI), cl = k.seg(H, .82, 1), sk = k.mix(k.cast.vika.skin, k.P.ambC, .11); k.hand(hx, hy, 400, { rot: -.12, curl: [.42 + .2 * sq, .5 + .3 * cl, .5 + .34 * cl, .55 + .34 * cl, .6 + .34 * cl], skin: k.cast.vika.skin, sleeve: '#B9CFE0', amb: .14, hold: () => k.at(0, 0, .12, 1, () => orange(ox - hx, oy - hy)) });
      // four fingertips come round the far side
      if (cl > .02) k.range(4, i => { const i2 = 3 - i, tw = k.seg(cl, 0, .7), a = -.12 + i2 * .36, L = [84, 92, 86, 70][i2] * cl, P = (r, b) => [ox + (r + 2 - 5 * sq) * k.cos(a + b), oy + (r - 6 * sq) * k.sin(a + b)], q = [P(R - 14, 0), P(R - 8 - L * .55, .05), P(R - 8 - L, .12)]; { k.tube([P(R - 2, -.02), ...q].map(([x, y]) => [x + 3, y + 7]), [48 * tw, 46 * tw, 42 * tw, 36 * tw], k.a('#8A2E00', .45)); k.tube([P(R - 2, -.02), ...q], [46 * tw, 44 * tw, 41 * tw, 35 * tw], sk); k.tube([P(R - 2, -.02), ...q], [46 * tw, 44 * tw, 41 * tw, 35 * tw], k.grain(k.a(k.dark(sk, .3), .7), ox + 60, oy, ox + R + 20, oy + 40)); } if (cl > .5) k.oval(q[2][0] + 2 * k.cos(a), q[2][1] + 2 * k.sin(a), 14 * k.seg(cl, .5, 1), 11 * k.seg(cl, .5, 1), a + .1, k.light(k.mix(sk, '#F6C3B4', .5), .25)); }); k.at(hx, hy, -.12, 1, () => { k.box(-74, -80, 48, 160, '#FFFFFF', 12); k.range(4, i => k.box(-66 + (i % 2) * 16, -52 + i * 26, 9, 16, k.a(mid, .6), 2)); }); }
    if (sq > .5) k.range(5, i => { const a = -2.7 + i * .5; k.line([[ox + (R + 26) * k.cos(a), oy + (R + 26) * k.sin(a)], [ox + (R + 54 + 10 * k.sin(t * 20)) * k.cos(a), oy + (R + 54) * k.sin(a)]], k.a(pale, (sq - .5) * 1.6), 7); });
    k.vignette(deep, .5);
  },
};
