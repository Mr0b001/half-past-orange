export default {
  uk: 'Стільці вже сплять, а розмова ще ні',
  en: 'The chairs are asleep, the conversation is not',
  draw(g, t, k) { // café terrace straight from above
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; k.bg(k.mix(bg, bg2, .5));
    for (let y = -14; y < 15; y++) for (let x = -14; x < 15; x++) if ((x + y) % 2) k.at(x * 84, y * 84, k.PI / 4, 1, () => k.box(-29, -29, 58, 58, k.a(mid, .24)));
    const T = [[-330, -330], [20, -360], [350, -260], [-400, 10], [380, 80], [-250, 330], [170, 350]], me = [-20, -10], stay = 47, S = T.map((_, i) => 2 + i * 5.6);
    const chair = (x, y, a, c, z = 1, flip = 0) => { k.at(x + 10 * z, y + 14 * z, a, z, () => k.box(-27, -26, 54, 54, k.a(deep, .35), 14)); const fv = k.seg(flip, .2, .8), sq = k.cos(fv * k.PI), leg = k.sin(fv * k.PI); k.at(x, y, a, z, () => { if (flip > .2) { for (const [q, w] of [[-20, -18], [20, -18], [-20, 20], [20, 20]]) k.line([[q * .8, w * .8 * -sq - 8 * leg], [q * (.8 + .6 * k.seg(fv, .2, 1)), w * 1.4 * -sq - 34 * leg]], k.dark(c, .4), 7 * k.seg(fv, .1, .4)); } if (sq < .28) { const e = k.max(.28, -sq), q = k.seg(fv, .41, .6); k.box(-26 + 2 * q, -24 * e, 52 - 4 * q, 50 * e, k.mix(c, k.dark(c, .25), q), 12); } else k.at(0, 0, 0, [1, sq], () => { k.box(-26, -24, 52, 50, c, 13); const f = 1 - k.seg(fv, .2, .41); if (f > 0) { k.alpha(f, () => k.box(-26, -24, 52, 50, k.grain(k.a(deep, .6), 0, -10, 20, 34), 13)); k.box(-29 * f - 26 * (1 - f), 18, 58 * f + 52 * (1 - f), 14, k.mix(c, k.dark(c, .3), f), 7); } }); }); };
    k.at(20, 0, 0, k.tall ? 1 : 1.24, () => {
    k.range(26, i => { const x = -900 + 1800 * k.rand(i), y = -460 + 920 * k.rand(i + 40); k.at(x + 6 * k.wob(t, i, .3), y, i * 2 + .3 * k.wob(t, i, .4), 1, () => { k.blob([[-13, 0, 1], [-2, -8], [15, 0, 1], [-2, 8]], k.mix('#B5762E', bg2, .4)); k.line([[-12, 0], [10, 0]], k.a(deep, .3), 2); }); });
    // lamp pools
    k.glow(me[0], me[1], 330, glow, .5);
    const table = (x, y, r, c) => { k.circle(x + 16, y + 22, r, k.a(deep, .4)); k.circle(x, y, r, c); k.circle(x, y, r, k.grain(k.a(deep, .5), x - 10, y - 10, x + r, y + r)); k.circle(x, y, r - 9, null, k.a(pale, .3), 3); };
    T.forEach(([x, y], i) => { const n = i % 2 ? 3 : 4, z = k.abs(x) > 340 && k.tall ? 1 : 1; table(x, y, 76, k.mix(mid, soft, .25)); 
      k.range(n, j => { const a = j / n * k.TAU + i * .7; if (i === 6 && j === 1 && t > 50) return; const u = k.seg(t, S[i] + .5 + j * .8, S[i] + 1.5 + j * .8), r = k.lerp(112, n === 4 ? 40 : 36, u), up = k.sin(u * k.PI); chair(x + k.sin(a) * r, y - k.cos(a) * r, a + u * 1.1, i % 3 ? '#3FA7A0' : pop, (1 - .12 * u) * (1 + .35 * up), u); }); });
    const mini = (x, y, a, s, c, op) => k.at(x, y, a, [1, s], () => { k.range(4, j => k.tube([[4, -6 + j * 4.4], [13, -7 + j * 5 * (.8 + .4 * op)], [21 - k.abs(j - 1.4) * 1.6, -8 + j * 5.6 * (.75 + .5 * op)]], [6.4, 6, 4.6], c)); k.oval(3, 0, 11, 10, 0, c); k.tube([[0, -7], [8, -13 - 4 * op], [14, -15 - 5 * op]], [7, 6, 4.6], c); });
    // the two who talk: only hats, hands and a table
    const topP = (x, y, a, o) => k.at(x, y, a, o.z || 1, () => { k.oval(8, 14, 32, 58, 0, k.a(deep, .35)); for (const s of [-1, 1]) if (o.arm) { const [ax, ay] = o.arm(s); k.tube([[4, s * 42], [30, s * 46], [ax, ay]], [24, 20, 16], k.dark(o.c, .15)); mini(ax, ay, k.atan2(ay - s * 46, ax - 30), s, o.skin, o.open ?? .3); } k.oval(0, 0, 30, 56, 0, o.c); k.oval(0, 0, 30, 56, 0, k.grain(k.a(deep, .6), 0, 0, -30, 30)); if (o.hair2) k.oval(-10, 0, 34, 30, 0, o.hair2); k.oval(20, 0, 7, 6, 0, k.dark(o.skin, .1)); k.circle(3, 0, 24, o.hair); if (o.hat) { k.circle(3, 0, 35, o.hat); k.circle(3, 0, 20, k.dark(o.hat, .2)); } k.circle(-6, -8, 7, k.a(pale, .2)); });
    const g1 = k.wob(t, 1, 1.1), g2 = k.wob(t, 4, 1.2), tq = t % 14,  near = k.seg(t, 42, 52); table(me[0], me[1], 92, k.mix(soft, pale, .35));
    chair(me[0] - 150, me[1], -k.PI / 2, pop); chair(me[0] + 150, me[1], k.PI / 2, pop);
    const A = 1 - .85 * k.pulse(tq, 6.7, 14, .6); topP(me[0] - 138 + 12 * near, me[1], .05 * g1, { c: '#D9A227', skin: '#E0A57F', hair: '#7A3E22', hair2: '#7A3E22', arm: s => s < 0 ? [78 + 26 * g1 * A, -42 - 30 * A * k.abs(g2)] : [94, 14] });
    topP(me[0] + 138 - 12 * near, me[1], k.PI + .05 * g2, { c: '#5B86C9', skin: '#8A5A3E', hair: '#1E1A26', arm: s => s > 0 ? [86 + 24 * g2 * (1.15 - A), 40 + 30 * (1.15 - A) * k.abs(g1)] : [96, -14] });
    for (const [x, y, c] of [[-34, 50, '#5A3420'], [40, -52, '#8E2F4A']]) { k.circle(me[0] + x, me[1] + y, 19, pale); k.circle(me[0] + x, me[1] + y, 13, c); }
    // the waiter, table by table
    const way = [[-.6, [-470, -470]], ...T.flatMap(([x, y], i) => { const a = k.atan2(y - me[1], x - me[0]) + 2.6, a2 = a + 1.3; return [[S[i], [x + k.cos(a) * 158, y + k.sin(a) * 158]], [S[i] + 3.6, [x + k.cos(a2) * 158, y + k.sin(a2) * 158]]]; }), [43.4, [250, 210]], [stay, [30, 168]], [49.2, [30, 168]], [50.1, [70, 214]], [51, [58, 200]], [52.5, [30, 168]], [60, [26, 166]]], pos = q => k.spline(q, way), [wx, wy] = pos(t), [qx, qy] = pos(t - .25), [zx, zy] = pos(t + .25), sp = k.hypot(zx - qx, zy - qy);
    const calm = k.seg(t, 45.5, 47.5), ang = k.lerp(k.atan2(zy - qy, zx - qx), -k.PI / 2, calm), cand = k.seg(t, 46.5, 49), seat = k.seg(t, 50, 52.5), st = k.sin(t * 7) * k.clamp(sp / 30) * (1 - calm);
    const chX = k.lerp(150.6, 26, seat), chY = k.lerp(315, 176, seat), grab = k.pulse(t, 49.3, 52.9, .7); if (t > 50) chair(chX, chY, k.lerp(6.87, 9.42, seat), pop, .88 + .12 * seat + .3 * k.sin(seat * k.PI), 1 - k.seg(t, 50.1, 51.7)); // he takes one chair down again, for himself
    k.at(wx, wy, ang, 1, () => { for (const s of [-1, 1]) k.oval(16 * s * st, s * 16, 20, 11, 0, deep); });
    const carry = k.max(...S.map(q => k.pulse(t, q + .1, q + 4.1, .4))), hc = k.seg(t, 43, 43.8) * (1 - k.seg(t, 48.7, 49.6)); { const u = k.seg(t, S[4] - .1, S[4] + .7), x = k.lerp(T[4][0] + 20, wx, u), y = k.lerp(T[4][1] - 10, wy, u); if (u < 1) { k.circle(x, y, 16, pale); k.circle(x, y, 11, '#5A3420'); } }
    const candle = () => { const u = k.seg(t, 46.8, 48.6), D = 62 * k.seg(t, 43, 43.9), cx = k.lerp(wx + k.cos(ang) * D, me[0] + 2, u), cy = k.lerp(wy + k.sin(ang) * D, me[1] + 4, u), f = .8 + .2 * k.wob(t, 9, 5); k.glow(cx, cy, 300, glow, .5 * f * k.seg(t, 43, 45)); k.circle(cx, cy, 17, k.mix(pop, pale, .3)); k.circle(cx, cy, 10, pale); k.oval(cx + 2 * k.wob(t, 3, 5), cy, 6 * f, 8 * f, 0, glow); };
    if (t > 43 && t <= 43.9) candle(); topP(wx, wy, ang, { c: pale, skin: '#C98B6B', hair: '#2A1D1A', arm: s => k.lerp(k.lerp(k.lerp([22 + 40 * seat, s * 40], [58 + 8 * k.sin(t * 5 + s), s * 26], carry), [50 + 34 * cand, s * 12], hc), [wy - chY + 6, chX - wx - 14], s > 0 ? grab : 0) }); if (t > 43.9) candle();
    }); k.vignette(deep, .7);
  },
};
