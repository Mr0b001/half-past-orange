export default {
  uk: 'Спиця визула парасольку посеред зливи',
  en: 'The rib kicked off its umbrella in the rain',
  draw(g, t, k) { // macro: the wet edge of an umbrella, one bare wire toe, two patient fingers
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, A0 = [-60, -860], fl = k.pulse(t, 12.2, 13.4, .5) * (.7 + .3 * k.sin(t * 38));
    k.bg(k.mix(k.mix(deep, bg, .8), pale, .3 * fl), bg, k.mix(bg2, pale, .15));
    // the street, out of focus
    k.range(9, i => { const x = -1180 + i * 290, h = 420 + 330 * k.rand(i); k.box(x, 330 - h, 270, h + 40, k.mix(k.mix(bg, mid, .35), mid, .5 * k.rand(i + 9)), 26); k.range(4, j => { if (k.rand(i * 5 + j) > .45) k.circle(x + 70 + (j % 2) * 120, 330 - h + 120 + j * 110, 32, k.a(glow, .28)); }); });
    k.box(k.L, 340, k.W, k.B - 330, k.mix(mid, bg, .3)); k.box(k.L, 340, k.W, k.B - 330, k.grain(k.a(deep, .5), 0, 420, 60, 1000));
    k.range(5, i => { const dir = i % 2 ? 1 : -1, x = dir * ((t * (52 + i * 9) + i * 520) % 2600 - 1300), c = ['#8A3F52', '#2F7F86', '#6B5A86', '#5B6B4E', '#C4455A'][i], b = 6 * k.abs(k.sin(t * 3 + i)); k.alpha(.5, () => { k.box(x - 40, 120 - b, 80, 250, k.mix(c, deep, .35), 40); k.blob([[x - 120, 120 - b, 1], [x - 80, 40 - b], [x, 8 - b], [x + 80, 40 - b], [x + 120, 120 - b, 1]], k.mix(c, mid, .25)); k.oval(x, 470, 46, 90, 0, k.a(c, .3)); }); });
    k.range(16, i => { const y = 420 + 640 * k.rand(i + 30), x = -950 + 1900 * k.rand(i + 50); k.oval(x, y, 120 * (y / 700), 22 * (y / 700), 0, k.a(i % 3 ? soft : glow, .17)); }); k.splash(430, k.B, { n: 26, r: 60 });
    k.rain({ n: 110, alpha: .4, slant: .14, len: 70 });
    // geometry
    const Q = (a, c, b, u) => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]], sway = 7 * k.wob(t, 1, .5);
    // how far the cloth is on the wire: two failures, then a click; after that the next one goes
    const sA = k.keys(t, [[17.6, 0], [20.6, .74, 'soft']]) * (t < 21 ? 1 : 0) + (t >= 21 && t < 26 ? .74 * (1 - k.spring(t, 21, 2.6, 3.4)) : 0) + (t >= 26 && t < 31 ? k.seg(t, 26, 30.4) * .93 : 0) + (t >= 31 && t < 36 ? .93 * (1 - k.spring(t, 31, 2.6, 3.4)) : 0) + (t >= 36 ? k.keys(t, [[36, 0], [40.6, 1.1], [41.6, 1.1], [42.1, 1]]) : 0), sB = t < 50.6 ? 1 : 1 - k.spring(t, 50.6, 2.4, 2.6);
    const pull = t < 46 ? k.max(0, sA) * (1 - k.seg(t, 41.6, 43)) : 0, cold = (1 - k.clamp(sA)) * (t < 45 ? 1 : 0), kick = k.settle(t, 21, 26) + k.settle(t, 31, 34) + k.settle(t, 42, 14), kB = k.settle(t, 50.6, 30), shiv = cold * 5 * k.sin(t * 31) * (.45 + .55 * k.pulse(t % 4.2, .4, 2.6, .5)), shB = (1 - k.clamp(sB)) * 5 * k.sin(t * 31) * k.seg(t, 52, 53);
    const tipA = [130 + 20 * pull + shiv, 214 + 26 * pull + sway + kick + shiv * .5], cA = [170, -330], tipB = [-560 + shB, 96 + sway * .8 + kB], cB = [-500, -480], tipC = [900, -40 + sway * 1.3], cC = [600, -560], tipD = [-1420, -190], cD = [-1040, -640], tipE = [1650, -480], cE = [1000, -900];
    const a = u => Q(A0, cA, tipA, u), b = u => Q(A0, cB, tipB, u), uA = .77 + .212 * sA, uB = .77 + .212 * sB, PA = a(uA), PB = b(uB), red = '#BF566A';
    const wire = (f, tip, on) => { const pts = Array.from({ length: 14 }, (_, i) => f(.6 + .4 * i / 13)); k.line(pts, deep, 21); k.line(pts, k.mix(soft, pale, .35), 14); k.line(pts.map(p => [p[0] - 3, p[1] - 3]), '#FFFFFF', 3); k.circle(tip[0], tip[1], 21, deep); k.circle(tip[0], tip[1], 17, k.mix(soft, pale, .4)); k.circle(tip[0] - 5, tip[1] - 6, 5, '#FFFFFF'); };
    wire(a, tipA); wire(b, tipB);
    // cloth panels
    const seam = (c, P, u1) => Array.from({ length: 13 }, (_, i) => Q(A0, c, P, u1 * i / 12)), hem = (P, R, sag) => { const m = [(P[0] + R[0]) / 2, (P[1] + R[1]) / 2], n = [m[0] + (A0[0] - m[0]) * sag, m[1] + (A0[1] - m[1]) * sag]; return Array.from({ length: 13 }, (_, i) => Q(P, n, R, i / 12)); };
    const sa = seam(cA, tipA, uA), sb = seam(cB, tipB, uB), sc = seam(cC, tipC, .985), sd = seam(cD, tipD, 1), se = seam(cE, tipE, 1), tight = .03 * k.clamp(sA);
    const pan = (l, r, sag, c) => { const h = hem(l[12], r[12], sag), P = [...l, ...h.slice(1), ...[...r].reverse().slice(1)]; k.poly(P, c); k.poly(P, k.grain(k.dark(red, .34), h[6][0] - 40, h[6][1] - 330, h[6][0] + 40, h[6][1] + 60)); k.line(h.map(p => [p[0], p[1] - 24]), k.a(k.light(red, .35), .55), 4); k.line(h, k.dark(red, .42), 9); return h; };
    pan(sd, sb, .3, k.dark(red, .1)); const h1 = pan(sb, sa, .33 - tight, red), h2 = pan(sa, sc, .31 - tight, k.dark(red, .16)); pan(sc, se, .3, k.dark(red, .28));
    for (const s of [sb, sa, sc]) { k.line(s, k.dark(red, .4), 11); k.line(s.map(p => [p[0] - 7, p[1]]), k.a(k.light(red, .4), .6), 4); }
    // wrinkles pulled out by the fingers
    if (sA > .04) k.range(4, i => { const e = k.min(1, sA), h = i < 2 ? h1[8 + (i % 2) * 2] : h2[4 - (i % 2) * 2]; k.line([[PA[0], PA[1] - 40], [(PA[0] + h[0]) / 2, (PA[1] + h[1]) / 2 - 90 - i * 8], [h[0], h[1] - 120]], k.a(k.dark(red, .5), .5 * e), 6); });
    k.poly([[A0[0] - 26, A0[1] + 30], [A0[0] + 26, A0[1] + 30], [A0[0] + 9, A0[1] - 150], [A0[0] - 9, A0[1] - 150]], deep); k.oval(A0[0], A0[1] + 26, 74, 22, 0, k.dark(red, .45));
    // the cap: the little shoe
    const cap = (P, f, u) => { const q = f(u - .03), r = k.atan2(P[1] - q[1], P[0] - q[0]); k.at(P[0], P[1], r, 1, () => { k.box(-46, -21, 62, 42, k.dark(red, .5), 12); k.box(-46, -21, 62, 15, k.dark(red, .3), 8); k.circle(-30, 0, 5, pale); k.oval(16, 0, 6, 15, 0, deep); }); };
    if (sA > .97) cap(a(1), a, 1); else cap(PA, a, uA); if (sB > .97) cap(b(1), b, 1); else cap(PB, b, uB);
    // beads of water running on cloth, and drops hanging from both toes
    k.range(26, i => { const u = k.loop(t, 3.6 + 2.5 * k.rand(i), k.rand(i + 7)), s = [sb, sa, sc][i % 3], j = k.min(11, k.floor(u * u * 12)), f = u * u * 12 - j, x = k.lerp(s[j][0], s[j + 1][0], f) + (k.rand(i + 20) - .5) * 300 * u, y = k.lerp(s[j][1], s[j + 1][1], f) - 30; if (y < 150 - k.abs(x - 130) * .35) k.oval(x, y, 7, 12, .1, k.a('#FFFFFF', .5 * k.sin(u * k.PI))); });
    k.range(40, i => { const u = k.loop(t, .55, k.rand(i + 70)), s = [sb, sa, sc][i % 3], j = 3 + k.floor(k.rand(i + 11) * 8), x = s[j][0] + (k.rand(i + 40) - .5) * 260, y = s[j][1] - 40; if (y < PA[1] - 170) k.range(3, n => k.circle(x + (n - 1) * 46 * u, y - (n === 1 ? 110 : 60) * u + 110 * u * u, 4.5 * (1 - u), '#FFFFFF')); });
    const drip = (P, per, ph, on) => { if (!on) return; const u = k.loop(t, per, ph), h = k.clamp(u / .72), f = k.max(0, u - .72) * per; if (f <= 0) k.oval(P[0], P[1] + 18 + 14 * h, 15 * h, 21 * h, 0, k.lin(0, P[1] + 8, 0, P[1] + 52, mid, '#FFFFFF')); else k.oval(P[0], P[1] + 32 + 1500 * f * f, 13, 24, 0, k.lin(0, P[1] + 1500 * f * f, 0, P[1] + 60 + 1500 * f * f, mid, '#FFFFFF')); };
    drip(tipA, 1.9, .3, t < 17 || t > 45); drip(tipB, 1.7, .1, true); drip(tipC, 2.3, .5, true);
    // two fingers
    const S = 330, R0 = k.PI + .62, grab = t > 17.2 && t < 21 || t > 25.6 && t < 31 || t > 35.6 && t < 43.4, away = k.spline(t, [[13, [820, 620]], [15.2, [170, 120]], [16.2, [150, 96]], [17.2, [0, 0]]]), rec = s => { const u = t - s; return [170 * k.sin(k.min(1, u / 1.0) * k.PI / 2) * (1 - k.seg(t, s + 2.4, s + 4.5)), 130 * k.sin(k.min(1, u / 1.0) * k.PI / 2) * (1 - k.seg(t, s + 2.4, s + 4.5))]; };
    if (t > 13) { let P = PA, o = [0, 0]; if (t < 17.2) o = away; else if (t > 21 && t < 25.6) o = rec(21); else if (t > 31 && t < 35.6) o = rec(31); if (t > 43.4) { P = k.lerp(PA, tipA, k.seg(t, 43.4, 43.9)); o = k.spline(t, [[43.4, [0, 0]], [45, [120, 80]], [45.7, [34, 22]], [46.3, [110, 80]], [46.9, [34, 22]], [47.8, [190, 130]], [50.4, [330, 230]], [51, [350, 240]], [55.5, [355, 262]], [60, [355, 266]]]); }
      const d = k.hypot(o[0], o[1]), op = k.clamp(d / 170), droop = .16 * k.seg(t, 53.5, 56.5, 'soft'), trem = grab ? 2.5 * k.sin(t * 23) * k.max(0, sA) * (1 - k.seg(t, 42.6, 43.3)) : 0, rot = R0 + .05 * k.wob(t, 4, .6) - .1 * pull - droop, px = P[0] + o[0] + trem + 4, py = P[1] + o[1] - 4, lx = .68 * S, ly = -.215 * S, wx = px - (lx * k.cos(rot) - ly * k.sin(rot)), wy = py - (lx * k.sin(rot) + ly * k.cos(rot)), e = [wx - 900 * k.cos(rot), wy - 900 * k.sin(rot)];
      const slv = k.mix('#D9A441', soft, .3); k.tube([[wx - .75 * S * k.cos(rot), wy - .75 * S * k.sin(rot)], e], [.62 * S, .8 * S], k.mix(slv, k.ambC, k.amb * .8)); k.hand(wx, wy, S, { pose: ['pinch', 'open', .75 * op], rot, flip: true, skin: '#E5B79A', sleeve: slv });
      k.range(5, i => { const u = k.loop(t, 3, i / 5); k.oval(wx + (60 + i * 26) * k.cos(rot) + 20 * k.sin(i * 3), wy + (60 + i * 26) * k.sin(rot) + 60 * u - 20, 6, 9, 0, k.a('#FFFFFF', .7 * k.sin(u * k.PI))); }); }
    k.vignette(deep, .28);
  },
};
