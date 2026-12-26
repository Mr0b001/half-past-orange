export default {
  uk: 'Дощ можна подивитись із вивороту',
  en: 'You can look at the rain from the inside out',
  draw(g, t, k) { // lying back under a clear umbrella
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg, bg2, .4)); k.range(7, i => k.circle(-700 + i * 250 + 30 * k.sin(t * .1 + i), -300 + 300 * k.rand(i) + 200 * (i % 2), 260, k.a(k.mix(mid, deep, .3), .28))); const fl = t > 19 ? k.min(1, (t - 19) * 4) * Math.exp(-(t - 19) * 1.2) : 0; k.glow(-200, -200, 900, '#FFFFFF', .5 * fl);
    // houses lean in over us
    k.range(12, i => { const a = i / 12 * k.TAU + .12, R0 = 1500, R1 = 560 + 90 * k.rand(i), w = .22; const c = k.mix(k.mix(mid, deep, .35), i % 3 ? mid : '#8A3F52', .3), q = (r, b) => [k.cos(a + b) * r * 1.15, k.sin(a + b) * r]; k.poly([q(R1, -w), q(R1, w), q(R0, w * 1.15), q(R0, -w * 1.15)], c); k.poly([q(R1, -w), q(R1, w), q(R1 + 26, w), q(R1 + 26, -w)], k.dark(c, .3)); k.range(3, r => k.range(3, j => { const u = R1 + 70 + r * 120, b = (j - 1) * .125; k.poly([q(u, b - .035), q(u, b + .035), q(u + 66, b + .035), q(u + 66, b - .035)], k.rand(i * 9 + r * 3 + j) > .55 ? glow : k.mix(c, deep, .5)); })); });
    k.line([[-1200, -330], [0, -240], [1200, -390]], deep, 4);
    // rain falls straight at the eye
    k.range(70, i => { const T = .55 + .3 * k.rand(i), c = t / T + k.rand(i + 100), u = k.frac(c), n = k.floor(c), a = k.rand(i * 3 + n) * k.TAU, r = 60 + 760 * k.rand(i + n * 7) , x = k.cos(a) * r * (.35 + .65 * u), y = k.sin(a) * r * (.35 + .65 * u); k.line([[x, y], [x * 1.06, y * 1.06]], k.a(pale, .6 * u), 2 + 4 * u); });
    const bz = .05 * k.wob(t, 1, .4), off = [22 * k.wob(t, 2, .35), 16 * k.wob(t, 3, .35)], S = k.tall ? 1 : .98;
    const umb = (cx, cy, R, rot, c, N, tint, live) => k.at(cx, cy, rot, 1, () => { const v = [...Array(N)].map((_, i) => [k.cos(i / N * k.TAU) * R, k.sin(i / N * k.TAU) * R]), path = c2 => { v.forEach((p, i) => { const n = v[(i + 1) % N]; i || c2.moveTo(...p); c2.quadraticCurveTo((p[0] + n[0]) * .46, (p[1] + n[1]) * .46, ...n); }); }; g.beginPath(); path(g); g.fillStyle = tint; g.fill(); g.strokeStyle = c; g.lineWidth = 13; g.stroke();
      v.forEach(p => { k.line([[0, 0], [p[0] * .5, p[1] * .5], p], k.mix(soft, pale, .3), 6); k.circle(p[0], p[1], 10, c); k.line([[p[0] * .46, p[1] * .46], [p[0] * .16 + 14, p[1] * .16 + 18]], k.mix(soft, mid, .2), 5); }); if (live) live(R); });
    // someone else's umbrella leans over: his is red
    const ot = k.seg(t, 33, 38), kiss = k.spring(t, 38, 1.1, 2.4); if (ot > 0) umb(k.lerp(1300, 600, ot) - 12 * (kiss - 1), k.lerp(-900, -330, ot) + 6 * k.wob(t, 5, .5), 330, .2 + .06 * k.osc(t, 5), '#7E2434', 8, k.a('#C4455A', .92), () => 0);
    k.at(off[0] - 26 * (ot > 0 ? k.max(0, k.sin((t - 38) * 7)) * (t > 38 ? Math.exp(-(t - 38) * 1.6) : 0) : 0), off[1], 0, S, () => umb(0, 0, 455, bz, pop, 8, k.a(pale, .2), R => {
      k.range(46, i => { const T = 1.1 + 1.6 * k.rand(i), c = t / T + k.rand(i + 60), u = k.frac(c), n = k.floor(c), a = k.rand(i + n * 5) * k.TAU, r0 = 40 + 330 * k.rand(i * 2 + n) ** .5; if (u < .25) { const s = u * 4; k.circle(k.cos(a) * r0, k.sin(a) * r0, 6 + 22 * s, null, k.a('#FFFFFF', .9 * (1 - s)), 4); k.circle(k.cos(a) * r0, k.sin(a) * r0, 9, k.a(pale, .8)); } else { const s = (u - .25) / .75, r = r0 + (430 - r0) * s ** 2; if (r > 425) return; k.line([[k.cos(a) * r0, k.sin(a) * r0], [k.cos(a) * r, k.sin(a) * r]], k.a('#FFFFFF', .3 * (1 - s)), 5); k.circle(k.cos(a) * r, k.sin(a) * r, 9, k.a('#FFFFFF', .85)); } });
      // a leaf arrives and slides
      const l = t - 9; if (l > -1.2) { const u = k.clamp((l + 1.2) / 1.2), sl = k.seg(t, 13, 27, 'in2'), x = k.lerp(k.lerp(-700, -90, u), -300, sl), y = k.lerp(k.lerp(-600, -70, u), 260, sl), z = k.lerp(2.2, 1.5, u); if (t < 30) k.at(x, y + k.seg(t, 27, 30, 'in2') * 600, .6 + 1.4 * (1 - u) + sl * 1.7, z, () => { const q = [[-62, 0, 1], [-30, -34], [6, -52, 1], [16, -28], [56, -30, 1], [46, -8], [84, 0, 1], [46, 8], [56, 30, 1], [16, 28], [6, 52, 1], [-30, 34]]; k.blob(q, '#B4523A'); k.blob(q, k.grain('#6B2A22', -10, -30, 30, 50)); k.line([[-92, 0], [78, 0]], '#6B2A22', 5); }); }
      // a sparrow lands, tiny feet
      const b = k.seg(t, 43, 44.6, 'out2') * (1 - k.seg(t, 55, 56.6, 'in2')); if (b > 0) { const hop = k.floor(k.max(0, t - 45) / 1.4), hu = k.clamp(k.frac(k.max(0, t - 45) / 1.4) * 4), h = k.min(6, hop - 1 + hu), bx = 170 - h * 44, by = 130 - h * 10, sc = 1 + 1.5 * (1 - b); k.alpha(k.min(1, b * 3), () => k.at(bx, by - (1 - b) * 500, -2.9 + .3 * k.sin(hop * 2), sc, () => { k.blob([[58, 0], [30, -34], [-26, -30], [-84, -15, 1], [-84, 15, 1], [-26, 30], [30, 34]], '#8A6A52'); k.blob([[40, 0], [20, -24], [-26, -18], [-40, 0], [-26, 18], [20, 24]], '#D9C7A6'); k.poly([[56, -7], [74, 0], [56, 7]], '#E0A23C'); for (const s of [-1, 1]) { k.line([[0, s * 13], [16, s * 17]], '#D9705E', 5); for (const q of [-7, 0, 7]) k.line([[14, s * 17], [30, s * 17 + q]], '#D9705E', 4); } const wg = k.seg(1 - b, 0, .1); if (wg > 0) for (const s of [-1, 1]) k.blob([[20, s * 26], [0, s * (28 + (62 + 30 * k.sin(t * 40)) * wg)], [-34, s * 30]], '#7A5A44'); })); }
      k.circle(0, 0, 22, pop); k.circle(0, 0, 9, deep);
    }));
    // handle and the holding hand close to the eye
    const hx = off[0], hy = off[1]; k.tube([[hx, hy], [70 + hx * .3, 210], [170, 620]], [12, 30, 74], k.mix(soft, deep, .35)); k.hand(252, 498, 260, { skin: '#D9A27C', sleeve: '#2F7F86', rot: -2.3, flip: 1, pose: 'grip' });
    k.vignette(deep, .4);
  },
};
