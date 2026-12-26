export default {
  uk: 'Сьома завжди запізнюється на пів пелюстки',
  en: 'Number seven is always half a petal late',
  draw(g, t, k) { // synchronised swimming from the diving tower
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wa = '#4F8FA6', w0 = k.mix(wa, bg2, .5);
    k.bg(w0); for (let i = -3; i < 4; i++) { const x = i * 330 + 165; k.line(k.range2 || Array.from({ length: 24 }, (_, j) => [x + 12 * k.sin(j * .9 + t * 1.4 + i), k.lerp(k.T - 20, k.B + 20, j / 23)]), k.a(deep, .22), 40); }
    // caustics
    k.range(22, i => { const y = k.T + (i + .5) / 22 * k.H; k.line(Array.from({ length: 16 }, (_, j) => [k.lerp(k.L, k.R, j / 15), y + 20 * k.sin(j * 1.3 + i * 2 + t * .9) + 10 * k.sin(j * 2.7 - t * 1.3 + i)]), k.a(pale, .16), 5); });
    const lane = y => { k.line([[k.L, y], [k.R, y]], k.a(deep, .2), 14); for (let i = -20; i < 21; i++) k.circle(i * 62 + 6 * k.sin(t + i), y + 5 * k.sin(t * 1.2 + i * .7), 15, i % 4 ? pale : pop); }; lane(-448 - (k.tall ? 220 : 0)); lane(462 + (k.tall ? 220 : 0));
    k.glow(-420, -380, 480, glow, .28); k.glow(420, 300, 480, glow, .22);
    // eight swimmers; formation: [radius, spin, bodyAngleOffset, armSpread, legSpread]
    const F = q => ({ r: k.keys(q, [[0, 370], [6, 300], [13, 300], [17, 200], [24, 200], [28, 330], [34, 330], [38, 150], [47, 150], [51, 235], [60, 300]]), a: k.spline(q, [[0, 0], [10, .7], [20, 1.9], [30, 2.6], [38, 3.7], [48, 5.4], [60, 6.6]]), b: k.keys(q, [[0, 0], [13, 0], [17, k.PI], [24, k.PI], [28, k.PI / 2], [34, k.PI / 2], [38, 0], [60, 0]]), arm: k.keys(q, [[0, .3], [6, 1.5], [13, 1.5], [17, .3], [24, .3], [28, 1.5], [34, 1.5], [38, .15], [46, .15], [51, 2.4]]), leg: k.keys(q, [[0, 0], [13, 0], [17, .75], [24, .75], [28, .1], [34, .1], [38, .9], [47, .9], [51, .1]]) });
    const S = k.tall ? .94 : 1.04; k.at(k.tall ? 0 : -50, 0, 0, S, () => {
      const cap = ['#E8536B', glow], sk = ['#E8B48E', '#C98B6B', '#7A4A36', '#F0C3A3'], P = [];
      for (let i = 0; i < 8; i++) { const lag = i === 6 ? k.keys(t, [[0, 1.5], [36, 1.6], [46, 1.6], [52, 0]]) : 0, q = t - lag, f = F(k.max(0, q)), a = i / 8 * k.TAU + f.a, wob = i === 6 ? 14 * k.sin(t * 5) * k.seg(lag, 0, .5) : 0; P.push({ x: k.cos(a) * (f.r + wob), y: k.sin(a) * (f.r + wob), rot: a + f.b, f, i, q, lag }); }
      // wakes
      for (const p of P) k.range(4, j => { const u = k.loop(t, 3, j / 4 + p.i * .13); k.circle(p.x, p.y, 40 + 130 * u, null, k.a(pale, .3 * (1 - u)), 4); });
      for (const p of P) k.at(p.x + 14, p.y + 22, p.rot, 1, () => { k.oval(0, 0, 92, 24, 0, k.a(deep, .22)); });
      for (const p of P) k.at(p.x, p.y, p.rot, 1, () => { const s = sk[p.i % 4], c = p.i === 6 ? pop : '#C23A5C', L = p.f.leg, A = p.f.arm, kick = 6 * k.sin(t * 8 + p.i); // head outward +x
        for (const q of [-1, 1]) { k.tube([[-34, q * 10], [-84, q * (12 + L * 34) + kick * q], [-134 + L * 18, q * (12 + L * 86) - kick]], [24, 17, 9], s); k.tube([[34, q * 17], [34 + 44 * k.cos(A), q * (17 + 44 * k.sin(A))], [34 + 92 * k.cos(A * .92), q * (17 + 90 * k.sin(A * .92))]], [16, 13, 10], s); }
        k.blob([[42, -19], [44, 19], [10, 17], [-22, 22], [-44, 10], [-44, -10], [-22, -22], [10, -17]], c); k.blob([[42, -19], [44, 19], [10, 17], [-22, 22], [-44, 10], [-44, -10], [-22, -22], [10, -17]], k.grain(k.a(deep, .6), 0, -10, -10, 26)); k.line([[8, -17], [8, 17]], pale, 5); k.circle(64, 0, 21, s); k.circle(68, 0, 20, cap[p.i % 2]); k.at(58, 0, 0, 1, () => { k.circle(-3, -7, 2.4, deep); k.circle(-3, 7, 2.4, deep); }); k.range(3, j => k.line([[60 + j * 8, -14], [64 + j * 8, 0], [60 + j * 8, 14]], k.a('#FFFFFF', .35), 3)); });
      // final splash: all palms at once, except one a moment later
      for (const [t0, x, y, z] of [[52, 0, 0, 1], [53.1, P[6].x * .5, P[6].y * .5, .45]]) { const u = (t - t0) / 2.4, s = k.seg(t, t0, t0 + .3, 'out2'); if (u > 0 && u < 1) { k.range(3, j => k.circle(x, y, (60 * s + 420 * u + j * 40 * s) * z, null, k.a('#FFFFFF', .8 * s * (1 - u)), 12 * (1 - u))); k.range(22, j => { const a = j / 22 * k.TAU + j, r = (40 * s + 330 * u * (.5 + k.rand(j))) * z; k.circle(k.cos(a) * r, k.sin(a) * r, (15 * (1 - u) * z + 2) * s, '#FFFFFF'); }); } }
    });
    // coach's whistle hand and her stopwatch at the board
    const lean = k.seg(t, 38, 43, 'io') * (1 - k.seg(t, 53, 56)); k.at(k.tall ? 150 : 640, k.tall ? 700 : 60, k.tall ? k.PI / 2 : 0, 1.12, () => {
      const dk = k.mix(soft, pale, .25); k.box(-6, -1500, 1500, 3000, k.a(deep, .3)); k.box(14, -1500, 1500, 3000, dk); for (let i = 0; i < 5; i++) for (let j = -13; j < 13; j++) k.box(44 + i * 78, j * 78 + 4, 70, 70, k.mix(dk, i % 2 === (j & 1) ? pale : soft, .3), 5); k.box(10, -1500, 24, 3000, k.mix(pale, '#FFFFFF', .3), 6);
      const hx = 34 - 62 * lean, bob = 4 * k.sin(t * 2.6), sk = '#E0A57F', cl = pop; k.oval(150, 18, 170, 60, 0, k.a(deep, .22)); // on her stomach at the edge, chin over the water
      for (const s of [-1, 1]) { k.tube([[180, s * 18], [250, s * 24], [330, s * (22 + 8 * k.osc(t, 5, s * .2))]], [38, 30, 20], '#35507A'); k.oval(346, s * (22 + 8 * k.osc(t, 5, s * .2)), 20, 12, s * .3, pale); }
      k.blob([[hx + 26, -44], [hx + 60, -52], [150, -36], [204, -40], [204, 40], [150, 36], [hx + 60, 52], [hx + 26, 44]], cl); k.blob([[hx + 26, -44], [hx + 60, -52], [150, -36], [204, -40], [204, 40], [150, 36], [hx + 60, 52], [hx + 26, 44]], k.grain(k.a(deep, .7), 90, -10, 110, 60));
      const beat = k.max(0, k.sin(t * 2.6)), H = [[hx - 62 - 16 * beat, -56 - 10 * beat], [hx - 54, 46 + bob]]; H.forEach((h, i) => { const s = i ? 1 : -1; k.tube([[hx + 44, s * 40], [hx + 4, s * 68], h], [26, 22, 16], cl); k.oval(h[0] - 8, h[1], 13, 10, s * -.4, sk); if (!i) k.line([[h[0] - 8, h[1]], [h[0] - 26, h[1] - 6]], sk, 7); }); const [wx, wy] = H[1]; k.line([[wx - 6, wy], [wx + 20, wy + 26], [hx + 20, 30]], glow, 3); k.circle(wx - 16, wy, 14, '#DCE4EE'); k.circle(wx - 16, wy, 10, '#FFFFFF'); k.line([[wx - 16, wy], [wx - 16 + 7 * k.cos(t), wy + 7 * k.sin(t)]], '#C23A5C', 2.5);
      k.oval(hx - 10, 0, 22, 21, 0, sk); k.oval(hx - 31, 0, 6, 5, 0, sk); k.circle(hx + 6, 0, 29, '#C9CED6'); k.circle(hx + 6, 0, 29, k.grain(k.a(mid, .8), hx, -8, hx + 14, 30)); k.circle(hx + 30, 0, 14, '#C9CED6'); k.circle(hx + 30, 0, 8, null, k.a(mid, .5), 3);
    });
    k.vignette(deep, .4);
  },
};
