export default {
  uk: 'Монета вже внизу, а він ще тільки згадав',
  en: 'The coin is already down there and he has just noticed',
  draw(g, t, k) { // looking down the eye of a spiral staircase
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, N = 5;
    k.bg(deep); const S = f => 690 * .63 ** f, cx = f => 26 * (1 - .69 ** f) * 3 + 6 * k.wob(t, 1, .3), cy = f => 34 * (1 - .69 ** f) * 3 + 6 * k.wob(t, 2, .3), P = (f, a, r) => { const s = S(f); return [cx(f) + k.cos(a) * s * r * 1.12, cy(f) + k.sin(a) * s * r]; };
    const coin = k.keys(t, [[14, 0], [14.35, .35], [22, 4.9, 'in2']]), ST = 26, tone = f => k.clamp(f / (N + .6));
    const lamp = f => f === 4 ? 1 : f === 2 ? k.seg(t, 26, 26.3) * (1 - k.seg(t, 48, 48.4)) : f === 0 ? .75 : .0;
    // flights from the deepest up; each turn is one floor
    for (let f = N - 1; f >= -2; f--) { for (let i = ST - 1; i >= 0; i--) {
      const u0 = f + i / ST, u1 = f + (i + 1) / ST, a0 = u0 * k.TAU - 1.2, a1 = u1 * k.TAU - 1.2, li = k.clamp(lamp(k.floor(u0 + .25)) * (.5 + .5 * k.cos((k.frac(u0 + .25) - .5) * 5)) + .15 * lamp(k.floor(u0) + 1)), wood = k.mix(k.mix(mid, bg2, .3), deep, .1 + .5 * tone(u0) * .6 + .1 * (i & 1)), c = k.mix(wood, glow, .5 * li);
      k.poly([P(u0, a0, .62), P(u0, a0, 1.06), P(u1, a1, 1.06), P(u1, a1, .62)], c); k.poly([P(u0, a0, .62), P(u0, a0, 1.06), P(u0 + .012, a0 + .02, 1.06), P(u0 + .012, a0 + .02, .62)], k.mix(c, pale, .22)); k.poly([P(u1, a1, .62), P(u0, a0, .62), P(u0 + .13, a0, .6), P(u1 + .13, a1, .6)], k.mix(deep, c, .35)); }
      // rail
      const rl = []; for (let i = 0; i <= 40; i++) { const u = f + i / 40, a = u * k.TAU - 1.2; rl.push(P(u - .12, a, .6)); if (i % 2 === 0) k.line([P(u - .12, a, .6), P(u, a, .63)], k.a(soft, .5 * (1 - tone(k.max(0, u)))), 3 * .8 ** f); } k.line(rl, k.mix('#8A4B2E', deep, .15 + .5 * tone(k.max(0, f))), 17 * .72 ** f);
      const d = (u) => P(u, u * k.TAU - 1.2, 1.1); [.3, .8].forEach((q, j) => { const [x, y] = d(f + q), [x2, y2] = P(f + q, (f + q) * k.TAU - 1.2 + .16, 1.1); k.line([[x, y], [x2, y2]], k.mix(j ? '#5AA5A0' : pop, deep, .4), 26 * .7 ** f); });
      if (f >= 0) { const [lx, ly] = P(f + .5, (f + .5) * k.TAU - 1.2, 1.0), l = lamp(f); if (l > 0) { k.circle(lx, ly, 15 * .75 ** f, k.mix(mid, pale, l)); k.glow(lx, ly, 330 * .75 ** f, glow, .5 * l); } }
      // walkers seen from above: him with the coin, a neighbour going up, a cat
      const walker = (u, c, hair, sk, o = {}) => { if (k.floor(u) !== f) return; const a = u * k.TAU - 1.2, [x, y] = P(u, a, .75), s = 1.42 * .66 ** u * (o.s || 1), step = k.sin(u * 82); k.at(x, y, k.atan2(k.sin(a), k.cos(a) * 1.12) + k.PI / 2 * (o.up ? -1 : 1), s, () => { k.oval(10, 14, 60, 90, 0, k.a(deep, .35)); for (const q of [-1, 1]) k.oval(step * q * 34 + 8, q * 28, 30, 16, 0, deep); k.oval(0, 0, 44, 84, 0, c); k.oval(0, 0, 44, 84, 0, k.grain(k.a(deep, .8), 0, 0, -50, 60)); if (o.arm) { k.tube([[0, 66], [34, 100], [20, 100 + 46 * o.arm]], [32, 28, 22], c); k.oval(20, 104 + 50 * o.arm, 15, 15, 0, sk); } if (o.lean) { k.tube([[4, 60], [26, 60 + 50 * o.lean]], [32, 24], c); k.oval(28, 64 + 52 * o.lean, 14, 14, 0, sk); } k.circle(8 + (o.nod || 0) * 14, (o.lean || 0) * 44, 38, hair); k.oval(40 + (o.nod || 0) * 10, (o.lean || 0) * 44, 9, 14, 0, sk); }); };
      const him = k.spline(t, [[0, .33], [10, .485], [14, .5], [23, .51], [27, .6], [40, 1.25], [50, 1.95], [60, 2.6]]), look = k.pulse(t, 14, 25, .8); walker(him, '#D9A227', '#3A2622', '#D9A27C', { arm: k.pulse(t, 10, 16, .8), lean: look, nod: look });
      const nb = k.spline(t, [[20, 4.95], [40, 3.9], [60, 3.25]]); if (t > 20) walker(nb, '#8C6BD1', '#E9E3CF', '#E5B79A', { up: 1 });
      const ct = k.spline(t, [[0, 2.7], [26, 2.7], [32, 2.98], [60, 3.02]]); if (k.floor(ct) === f) { const a = ct * k.TAU - 1.2, [x, y] = P(ct, a, .8), s = 1.12 * .64 ** ct; k.at(x, y, k.atan2(k.sin(a), k.cos(a) * 1.12) - k.PI / 2, s, () => { k.tube([[-46, 0], [-80, 10 * k.sin(t * 2)], [-108, 30 * k.sin(t * 2)]], [16, 14, 8], '#C98F5A'); k.oval(0, 0, 54, 27, 0, '#C98F5A'); k.range(4, i => k.box(-34 + i * 18, -24, 7, 48, '#8A5A34', 3)); k.circle(50, 0, 22, '#C98F5A'); for (const q of [-1, 1]) k.poly([[46, q * 20], [62, q * 26], [64, q * 10]], '#8A5A34'); }); }
    }
    // bottom hall with tiles
    { const s = S(N) * .74, X = cx(N), Y = cy(N); k.oval(X, Y, s * 1.43, s * 1.08, 0, k.mix('#8A4B2E', deep, .5)); k.oval(X, Y, s * 1.12, s, 0, k.mix(glow, bg2, .35)); k.range(6, i => { const a = i / 6 * k.TAU; k.poly([[X, Y], [X + k.cos(a) * s * 1.28, Y + k.sin(a) * s * .95], [X + k.cos(a + .52) * s * 1.28, Y + k.sin(a + .52) * s * .95]], k.mix(pop, deep, .4)); }); k.glow(X, Y, 200, glow, .55); }
    // the coin
    if (t > 10.1 && t < 60) { const f = coin, s = .8 ** f, pr = k.lerp(.62, .44, k.pulse(t, 10, 30, .8)), A = P(.5, .5 * k.TAU - 1.2, pr), w = t < 14 || t >= 22 ? 1 : k.abs(k.cos((t - 14) * 18.85)), x = k.lerp(A[0], cx(N), k.clamp(f / 1.6)), y = k.lerp(A[1], cy(N), k.clamp(f / 1.6)), r = 66 * s * k.seg(t, 10.1, 10.6); k.at(x, y, (k.clamp(t, 14, 22) - 14) * 4, 1, () => { k.oval(0, 0, r, r * k.max(.14, w), 0, '#F2C14A'); k.oval(0, 0, r * .74, r * .74 * k.max(.14, w), 0, null, '#A8741E', 3 * s + 1); }); if (t > 22) k.glow(cx(N), cy(N), 60 + 20 * k.osc(t, 1.6), glow, .7); }
    [22, 22.6, 23, 23.3, 23.5].forEach((h, j) => { const v = (t - h) / 2.6; if (v > 0 && v < 1) k.oval(cx(N), cy(N), 40 + 800 * v, 30 + 590 * v, 0, null, k.a(glow, .3 * (1 - v) * (1 - j * .15)), 6); });
    k.vignette(deep, .55);
  },
};
