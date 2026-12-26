export default {
  uk: 'Нінина рука запам’ятає це на тиждень',
  en: 'Nina’s hand will remember this for a week',
  draw(g, t, k) { // two hands
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, G = k.keys(t, [[0, .3], [4, .3], [8, .75], [12, .75], [15, .3], [18, .3], [23, .92], [28, .92], [31, .38], [33.5, .38], [39, 1], [47.2, 1], [49.5, 0], [60, 0]]), end = k.seg(t, 47.6, 51), gz = G * G, sh = gz * 5 * k.sin(t * 37), beat = k.frac(t * (1.1 + .9 * G)), pulse = Math.exp(-beat * 4);
    // everything outside the grip has turned into colour and rhythm
    const c0 = k.mix(bg, deep, .2), c1 = k.mix(pop, bg2, .25), ph = k.spline(t, [[0, 0], [15, 3], [32, 9], [47, 17], [50, 17.8], [60, 18.4]]); k.bg(c0); const RM = k.hypot(k.W, k.H) * .7, n = 12, rings = []; for (let i = n - 1; i >= 0; i--) { const u = k.frac(i / n + ph / n * 2), r = RM * u;  const pts = []; for (let j = 0; j < 26; j++) { const a = j / 26 * k.TAU, z = 1 + (.03 + .13 * gz) * k.sin(a * (5 + (i % 2) * 2) + t * 1.7 * (i % 2 ? 1 : -1)); pts.push([k.cos(a) * r * 1.12 * z, 10 + k.sin(a) * r * .92 * z, 0, u]); } pts.u = u; pts.i = i; rings.push(pts); }
    rings.sort((a, b) => b.u - a.u).forEach(p => { const ci = (p.i % 2), q = k.mix(ci ? k.mix(c1, c0, .75 - .65 * gz) : k.mix(bg2, c0, .5), k.mix(glow, pale, .3), end * (1 - p.u) * .85); k.blob(p, q); });
    k.range(28, i => { const a = i / 28 * k.TAU + ph * .1, r0 = 330 + 40 * k.sin(i * 3), L = 60 + 260 * gz * (.4 + .6 * k.rand(i)); if (gz > .12) k.tube([[k.cos(a) * r0 * 1.2, k.sin(a) * r0], [k.cos(a) * (r0 + L) * 1.2, k.sin(a) * (r0 + L)]], [2, 18 * gz], k.a(i % 3 ? pale : glow, .55 * gz * (.6 + .4 * pulse))); });
    if (end > 0) k.glow(0, -260, 900, glow, .6 * end);
    k.at(0, k.tall ? 20 : 26, 0, k.tall ? .92 : 1.08, () => {
      const V = k.cast.vika.skin, N = k.cast.nina.skin, press = k.mix(N, '#F6D9C6', .5 * gz), sq = 30 * G, rise = -26 * G + 14 * end, breathe = 5 * k.osc(t, 3.8) * (1 - G);
      k.shadow(0, 260, 420, 40, deep, .4);
      // two right hands locked like a handshake: Nina underneath, not going anywhere
      const nx = 262 - sq * .5 + sh * .4, ny = 66 + rise + breathe, nR = k.PI - .1; k.hand(nx, ny, 360, { rot: nR, flip: true, curl: [.18 + .1 * G, .3, .34, .38, .42], skin: press, sleeve: k.cast.nina.inner, amb: .08 });
      // Vika from the left closes over the edge of the palm and squeezes with every wave
      const vx = -262 + sq * .7 + sh, vy = 44 + rise + breathe, vR = .1 + .03 * k.sin(t * 9) * gz; k.hand(vx, vy, 370, { rot: vR, curl: [.3 + .4 * G, .42 + .4 * G, .46 + .38 * G, .5 + .37 * G, .54 + .36 * G], skin: k.mix(V, pop, .16 * gz), sleeve: '#B9CFE0', amb: .08 });
      k.at(vx, vy, vR, 1, () => { k.box(-84, -76, 46, 152, '#FFFFFF', 12); k.box(-77, -46, 32, 56, k.a(mid, .16), 4); k.range(5, i => k.box(-73, -42 + i * 10, 14 + 10 * (i % 2), 4, k.a(mid, .6), 2)); });
      // the other hand of Nina arrives on top, thumb keeps time
      const top = k.anti(t, 32.6, 35.6, .05, .03), th = .3 + .3 * k.sin(t * 2.2) * end; if (top > 0) { const [ax, ay] = k.arc([1000, -560], [262, -118], top, 40), x = ax - sq * .5 + sh, y = ay + rise + breathe, R = k.PI - .3; k.hand(x, y, 350, { rot: R, flip: true, curl: [th, .3 + .16 * G, .34 + .16 * G, .4 + .15 * G, .46 + .14 * G], skin: N, sleeve: k.cast.nina.inner, amb: .08 }); k.at(x, y, R, 1, () => { k.box(-76, -72, 28, 144, deep, 5); k.at(-62, 0, -R, 1, () => k.clock(0, 0, 40, { face: pale, rim: '#D9A25A' })); }); }
      // pearls of effort
      k.range(9, i => { const u = k.loop(t, 1.6, k.rand(i)), a = -2.9 + 2.7 * k.rand(i + 5); k.oval(k.cos(a) * (150 + 230 * u), 20 + k.sin(a) * (120 + 160 * u) + 170 * u * u, 7, 10, a, k.a('#FFFFFF', gz * (1 - u) * .9)); });
    });
    // and then nothing at all, for one second
    const hush = k.seg(t, 48.2, 50) * (1 - k.seg(t, 53, 56)); if (hush > 0) k.circle(0, 10, 420 + 30 * k.osc(t, 4), null, k.a(pale, .5 * hush), 4); if (t > 52) k.range(3, i => { const u = k.clamp((t - 52 - i * .9) / 6); if (u > 0) k.circle(0, -470, 900 * k.E.out(u), null, k.a(glow, .7 * (1 - u)), 12); }); k.vignette(deep, .55 * (1 - .4 * end));
  },
};
