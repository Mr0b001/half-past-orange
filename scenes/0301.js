export default {
  uk: 'Ґудзики за кольорами скінчились о третій',
  en: 'By colour is done, now by number of holes',
  draw(g, t, k) { // straight down: a tray, thirty-seven buttons, one sleepless woman
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wood = k.mix('#6E4634', bg, .62), tray = k.mix(bg2, mid, .3), slv = '#C98C9A', sk = '#E3B594', A = .24, S1 = 260;
    k.bg(wood); for (let i = -9; i < 10; i++) { k.box(k.L, i * 140 - 40, k.W, 5, k.a(deep, .5)); k.line([[k.L, i * 140 + 30], [-200, i * 140 + 44 + 14 * k.rand(i + 20)], [300, i * 140 + 20], [k.R, i * 140 + 40]], k.a(deep, .16), 6); } k.glow(-420, -420, 900, glow, .3);
    const put = (T, s, rot, fl, a, b) => { b *= fl ? -1 : 1; return [T[0] - s * (a * k.cos(rot) - b * k.sin(rot)), T[1] - s * (a * k.sin(rot) + b * k.cos(rot))]; };
    // tray
    k.box(-446, -318, 900, 690, k.a(deep, .5), 70); k.box(-450, -340, 900, 690, k.mix(tray, soft, .28), 66); k.box(-450, -340, 900, 690, k.grain(k.a(deep, .8), 60, 40, 460, 420), 66); k.box(-418, -308, 836, 626, k.dark(tray, .32), 46); k.box(-412, -298, 824, 612, tray, 42); k.box(-412, -298, 824, 612, k.grain(k.a(deep, .55), -60, 0, -460, -380), 42); k.line([[-380, -330], [380, -330]], k.a(pale, .35), 5);
    // the buttons: a flower of six colours, big in the middle
    const cols = [pop, glow, '#7FA6C9', pale, '#5E9E7A', '#A77BB0'], N = 37, home = [], from = [];
    k.range(N, i => { const [q, n, r] = i === 0 ? [0, 1, 0] : i < 7 ? [i - 1, 6, 88] : i < 19 ? [i - 7, 12, 168] : [i - 19, 18, 243]; const a = q / n * k.TAU - k.PI / 2; home.push([r * k.cos(a) * 1.08, r * k.sin(a) * 1.02 + 4, a]); });
    const order = [2, 15, 4, 13, 5, 11, 7, 10, 1, 17, 8, 14], T0 = 1.2; // slots of the outer ring still empty, right and left hand in turn
    const trip = order.map((q, n) => { const i = 19 + q, rgt = home[i][0] > 0 ? 1 : -1; from[i] = [rgt * (338 + 40 * k.rand(n)), 215 - (n >> 1) * 62 + 20 * k.rand(n + 30)]; return { i, h: rgt > 0 ? 0 : 1, s: T0 + n * 1.2 }; });
    // the reach for tea and the way back with the sleeve
    const go = k.anti(t, 20.5, 24, .04, .02), ret = k.seg(t, 24.9, 28.4), off = k.seg(t, 29, 30.6), cup0 = [-300, -372], cup1 = [404, -300];
    const cupAt = v => { const e = k.E.soft(v); return [k.lerp(cup0[0], cup1[0], e), k.lerp(cup0[1], cup1[1], e) + 60 * k.sin(e * k.PI)]; }, elb = v => [k.lerp(130, 520, k.E.soft(v)), 900];
    const pushed = (h, i) => { if (t < 24.9) return h; let hit = -1, pv = 0; for (let s = 0; s <= 36; s++) { const v = s / 36, w = cupAt(v), e = elb(v), d = (w[0] + 40 - e[0]) * (h[1] - e[1]) - (w[1] + 130 - e[1]) * (h[0] - e[0]); if (s && d * pv < 0) { hit = 24.9 + v * 3.5; break; } pv = d; } if (hit < 0 || t < hit) return h; const u = 1 - Math.exp(-(t - hit) * 2.4), d = 90 + 250 * k.rand(i + 60); return [k.min(372, h[0] + d * u), k.clamp(h[1] + (k.rand(i + 90) - .45) * 240 * u, -262, 190), h[2] + u * 5 * (k.rand(i) + .4)]; };
    const pos = home.map((h, i) => { const tr = trip.find(q => q.i === i); let p = h; if (tr) { const u = k.seg(t, tr.s + .75, tr.s + 1.75); p = [k.lerp(from[i][0], h[0], u), k.lerp(from[i][1], h[1], u), h[2] + (1 - u) * 2]; } return pushed(p, i); });
    // the second try: two holes to the bottom row
    const two = [], hol = i => [2, 4, 4, 2, 4, 3, 4][i % 7]; home.forEach((_, i) => { if (hol(i) === 2 && pos[i][0] > 0 && two.length < 4 && i !== 0) two.push(i); }); two.forEach((i, n) => { const u = k.seg(t, 45 + n * 3 + .9, 45 + n * 3 + 2.2), f = pos[i].slice(); pos[i] = [k.lerp(f[0], -110 + n * 84, u), k.lerp(f[1], 262, u), f[2] + 1.4 * u]; pos[i].from = f; });
    const btn = (i, p) => k.at(p[0], p[1], p[2], 1, () => { const r = i === 0 ? 47 : i < 7 ? 41 : i < 19 ? 37 : 33, c = i === 0 ? pale : k.mix(cols[(i < 7 ? i - 1 : i < 19 ? (i - 7) >> 1 : k.floor((i - 19) / 3)) % 6], bg2, .16), n = hol(i); k.circle(4, 9, r, k.a(deep, .5)); k.circle(0, 0, r, k.dark(c, .3)); k.circle(-2.5, -2.5, r - 3, c); k.circle(0, 0, r * .72, null, k.dark(c, .28), 4); k.circle(0, 0, r * .66, k.light(c, .08)); g.beginPath(); g.arc(0, 0, r * .87, 3.4, 4.6); g.strokeStyle = k.a('#FFFFFF', .5); g.lineWidth = 4; g.stroke(); k.range(n, j => { const a = j / n * k.TAU + .78; k.circle(k.cos(a) * r * .27, k.sin(a) * r * .27, r * .115, k.dark(c, .65)); }); });
    pos.forEach((p, i) => btn(i, p));
    // tea with a face in it
    const cup = t < 24.9 ? cup0 : cupAt(k.clamp((t - 24.9) / 3.5)), CR = 104; k.circle(cup[0] + 10, cup[1] + 22, CR + 4, k.a(deep, .45));
    const drawCup = () => { k.tube([[cup[0] + 60, cup[1] + 70], [cup[0] + 128, cup[1] + 118], [cup[0] + 118, cup[1] + 40], [cup[0] + 90, cup[1] + 20]], 24, k.mix(pale, bg2, .18)); k.circle(cup[0], cup[1], CR, k.mix(pale, bg2, .06)); k.circle(cup[0], cup[1], CR, k.grain(k.a(mid, .9), cup[0] - 10, cup[1], cup[0] + 100, cup[1] + 100)); const sl = 7 * k.settle(t, 28.4, 1, 1.4, 1.1) + 5 * k.sin(ret * k.PI); k.circle(cup[0], cup[1], CR - 17, k.dark('#8A4A2A', .3)); k.clip(c => c.arc(cup[0], cup[1], CR - 17, 0, k.TAU), () => { k.circle(cup[0] + sl, cup[1] + 4, CR - 19, '#9C5A32'); const see = k.seg(t, 29.5, 31.5); if (see > 0) k.alpha(.62 * see, () => k.face(cup[0] + sl, cup[1] + 22, 58, { view: 'front', amb: 0, look: { skin: '#D99A66', hair: '#5A2E1A', style: 'bun', topC: '#8A4A2A' }, tilt: .05 * k.osc(t, 5), gaze: [k.keys(t, [[33, -.9], [36, -.9], [38, 0]]), .3], brow: k.keys(t, [[30, .9], [34, .7], [37, -.1]]), mouth: k.keys(t, [[31, -.4], [36, -.3], [38.5, 1]]) })); k.oval(cup[0] - 40, cup[1] - 46, 26, 9, -.7, k.a('#FFFFFF', .4)); }); if (t < 20) k.steam(cup[0], cup[1], { h: 150, w: 26, alpha: .3 }); else k.steam(cup[0], cup[1], { h: 150, w: 26, alpha: .3 * k.clamp(k.abs(t - 25) / 5) }); };
    // hands
    drawCup(); const arm = (w, e, o) => { const an = k.atan2(w[1] - e[1], w[0] - e[0]); k.tube([w, [k.lerp(w[0], e[0], .5), k.lerp(w[1], e[1], .5)], e, [e[0] + (e[0] - w[0]) * .4, k.max(e[1], k.B) + 200]], [112, 142, 168, 190], k.mix(slv, k.ambC, A * .8)); k.hand(w[0], w[1], o.s || S1, { skin: sk, sleeve: slv, amb: A, rot: an, ...o }); };
    const rest = [[250, 330], [-250, 340]], curlP = [.5, .18, .55, .65, .7], lift = [];
    for (const h of [1, 0]) {
      const mine = trip.filter(q => q.h === h), T = [rest[h].slice()]; let tip = rest[h], up = 0, prev = rest[h];
      for (const q of mine) { const f = from[q.i], d = home[q.i], s = q.s; if (t >= s) { const a = k.seg(t, s, s + .7), b = k.seg(t, s + .75, s + 1.75); tip = a < 1 ? k.arc(prev, f, a, 26) : [k.lerp(f[0], d[0], b), k.lerp(f[1], d[1], b)]; up = k.sin(a * k.PI); } prev = d; }
      const back = k.seg(t, 16.6, 18); tip = [k.lerp(tip[0], rest[h][0], back), k.lerp(tip[1], rest[h][1], back)];
      if (h === 0 && t > 20.5 && t < 31) { // right hand goes for the tea
        const G = [cup[0] + 112, cup[1] + 92], w1 = put(G, S1, -2.05, false, .62, .13), e = elb(ret), r0 = -k.PI / 2 - .18 + rest[0][0] / 2600, w0 = put(rest[0], S1, r0, false, .95, .03), e0 = [w0[0] - k.cos(r0) * 560, w0[1] - k.sin(r0) * 560], cl = k.seg(t, 24, 24.4) * (1 - k.seg(t, 28.6, 28.9));
        const W = off > 0 ? [k.lerp(w1[0], w0[0], off), k.lerp(w1[1], w0[1], off)] : t < 24 ? [k.lerp(w0[0], w1[0], go), k.lerp(w0[1], w1[1], go)] : w1, c = k.mix; const cu = curlP.map((v, i) => k.lerp(v + .04 * k.osc(t, 4, i * .1), [.74, .7, .74, .78, .82][i], cl)); const E2 = k.lerp(k.lerp(e0, e, go), e0, off); arm(W, E2, { curl: cu }); continue; }
      two.forEach((i, n) => { if (h) return; const s = 45 + n * 3, f = pos[i].from; if (t >= s) { const a = k.seg(t, s, s + .8), b = k.seg(t, s + .9, s + 2.2), d = [-110 + n * 84, 262], p0 = n ? [-110 + (n - 1) * 84, 262] : rest[0]; tip = a < 1 ? k.arc(p0, f, a, 40) : [k.lerp(f[0], d[0], b), k.lerp(f[1], d[1], b)]; } });
      if (!h) { const z = k.seg(t, 57.2, 58.4); tip = [k.lerp(tip[0], 250, z), k.lerp(tip[1], 330, z)]; }
      const tap = t > 34 && t < 43 && h ? k.max(0, k.sin(t * 5)) * k.pulse(t, 34, 43, 1) : 0, rot = h ? -k.PI / 2 + .18 + tip[0] / 2600 : -k.PI / 2 - .18 + tip[0] / 2600, w = put(tip, S1, rot, !!h, .95, .03);
      arm(w, [w[0] - k.cos(rot) * 560, w[1] - k.sin(rot) * 560], { flip: !!h, rot, curl: curlP.map((v, i) => (i === 1 ? v + .16 * tap : v + .04 * k.osc(t, 4 + h, i * .1))) });
    }
    k.vignette(deep, .6);
  },
};
