export default {
  uk: 'Раз на добу час пливе лебедями',
  en: 'Once a day time swims by as four swans',
  draw(g, t, k) { // 22:22 gets off the board and into the pond
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = 70;
    k.bg(k.dark(bg, .25), k.mix(bg2, pop, .12)); k.stars({ n: 90, y1: -20 });
    const slot = [-318, -142, 142, 318], go = i => k.seg(t, 8 + i * 1.5, 12 + i * 1.5), home = i => k.seg(t, [49, 50, 51, 54.5][i], [53, 54, 55, 58][i]);
    const swim = i => { // loose water path, a figure they never rehearsed
      const T = t - i * 7.1, a = T * .22, s = k.sin(a + 1.2), x = k.cos(a + 1.2) * (k.tall ? 330 : 390) + 18 * k.sin(t * .4 + i * 2), y = 142 + 74 * s + 8 * k.sin(t * .5 + i); return [x, y, k.clamp(k.sin(a + 1.2) * 5, -1, 1)]; };
    const fire = k.seg(t, 3, 5);
    const scene = mir => {
      k.moon(0, -300, 92); k.range(5, i => k.cloud(-900 + i * 460 + t * 3, -250 + (i % 2) * 110, 250, k.a(mid, .3)));
      k.range(26, i => { const x = -1240 + i * 100, h = 70 + 80 * k.rand(i); k.blob([[x - 70, W, 1], [x - 40, W - h], [x + 10, W - h - 40], [x + 60, W - h + 10], [x + 90, W, 1]], k.mix(deep, bg2, .35 + .15 * (i % 2))); });
      k.range(5, i => { const x = -760 + i * 380; k.box(x, W - 74, 5, 74, deep); k.circle(x + 2, W - 78, 9, glow); k.glow(x + 2, W - 78, 80, glow, .8); });
    };
    scene(); k.box(k.L, W, k.W, k.B, k.mix(bg, deep, .3)); k.reflect(W, () => scene(true), { alpha: .65, amp: 9, len: 70 });
    k.range(14, i => { const y = W + 20 + i * 30, w = 40 + 190 * k.abs(k.wob(t, i, .7)); k.box(-w / 2 + 20 * k.wob(t, i + 20, .6), y, w, 7, k.a(pale, .5 - i * .025), 4); });
    // a figure is a tube; a swan is the same tube with a body
    const D = [[-54, -96], [-34, -140], [14, -150], [52, -112], [38, -58], [-10, 0], [-54, 50], [0, 52], [60, 50]], S = [[-66, -104], [-44, -138], [-4, -146], [26, -112], [14, -64], [-22, -18], [-34, 24], [0, 46], [52, 42]];
    const two = (i, refl) => {
      const a = go(i), b = home(i), m = a * (1 - b), [sx, sy, f] = swim(i), rock = .04 * k.osc(t, 2.6, i * .3) * m, x = k.lerp(slot[i], sx, m), y = k.lerp(-40, sy, m) - 60 * k.sin(k.clamp(a) * k.PI) * (a < 1 ? 1 : 0) + 4 * k.osc(t, 2.1, i * .2) * m, sc = k.lerp(1.12, .78 + sy * .0014, m), fx = k.lerp(1, f, k.seg(m, .5, .9)), dive = i === 2 ? k.pulse(t, 28, 34, 1.2) : 0, white = k.mix(glow, '#F6F4EE', k.seg(m, .1, .7));
      const draw = () => { const P = D.map((p, j) => { const q = k.lerp(p, S[j], m); return j < 4 ? [q[0] + 10 * k.osc(t, 3.1, i * .2 + j * .05) * m - 30 * dive, q[1] + dive * (150 - j * 26)] : q; }).map(p => [p[0] * fx, p[1]]), fr = k.clamp(1 - k.abs(fx)); /* the turn goes through a front view: bends fold, thickness stays */ if (m < .95) { k.glow(0, -50, 190, glow, .55 * (1 - m)); }
        if (m > .05) { const up = .5 + .5 * k.osc(t, 5, i * .3); k.alpha(k.min(1, m * 1.6), () => { const bd = [[-46, 14], [-34, 46], [10, 60], [84, 54], [128, 10 - 6 * up], [142, -22 - 8 * up, 1], [96, -14], [54, -34 - 10 * up], [2, -20]].map(([p, q]) => [p * k.lerp(.2, 1, m), k.lerp(50, q, m)]).map(([p, q]) => [p * fx, q]); if (fr > .05) { const w = 52 * k.min(1, fr * 1.6) * m; k.oval(0, 14, w, 44, 0, white); k.oval(0, 14, w, 44, 0, k.grain(k.a(mid, .85), 0, 0, 30, 60)); } k.blob(bd, white); k.blob(bd, k.grain(k.a(mid, .85), 0, -10, 40, 80)); k.blob([[0, 0], [50, -30 - 10 * up], [128, -20 - 8 * up, 1], [92, 24], [36, 30]].map(([p, q]) => [p * k.lerp(.2, 1, m) * fx, k.lerp(50, q, m)]), k.mix(white, soft, .25)); }); }
        k.tube(P, u => k.lerp(26, 17 + 14 * u, m), white); if (m > .3) { const [hx, hy] = P[0], [h2, h3] = P[1]; k.alpha(k.seg(m, .3, .7), () => { k.oval((hx + h2) / 2 + 2 * fx, (hy + h3) / 2 + 2, 19 - 4 * fr, 14 + 2 * fr, -.7 * fx, white); k.poly([[hx - 4 * fx - 5 * fr, hy - 8 + 6 * fr], [hx - 26 * fx, hy + 18 + 4 * fr], [hx + 8 * fx + 5 * fr, hy + 8 - 8 * fr]], pop); k.circle(hx + 7 * fx - 8 * fr, hy - 10, 3.4, deep); if (fr > .3) k.circle(hx + 7 * fx + 8 * fr, hy - 10, 3.4 * k.seg(fr, .3, .6), deep); }); } };
      if (refl) { if (m > .7) k.alpha(k.seg(m, .7, 1) * .4, () => k.at(x, y + 96 * sc, rock, [sc, -sc * .8], () => draw())); return; }
      if (m > .8) k.range(3, j => { const u = k.loop(t, 3, j / 3); k.oval(x, y + 48 * sc, (70 + 130 * u) * sc, (12 + 26 * u) * sc, 0, null, k.a(pale, .35 * (1 - u)), 3); }); k.at(x, y, rock, sc, draw);
    };
    // the board they left
    const post = k.mix(deep, mid, .35), empty = k.min(go(0), 1 - home(0)); k.box(-440, -210, 880, 262, null, 34, post, 16); k.box(-430, -200, 860, 242, k.a(deep, .55), 28); k.line([[-300, 60], [-300, W + 6]], post, 18); k.line([[300, 60], [300, W + 6]], post, 18); slot.forEach((x, i) => k.alpha(.3, () => k.line(D.map(([a, b]) => [x + a * 1.12, -40 + b * 1.12]), k.mix(deep, mid, .6), 8)));
    // the colon stays behind and keeps the seconds
    const on = .25 + .75 * k.pulse(k.frac(t + .06), 0, .56, .12); for (const y of [-92, -2]) { k.circle(0, y, 15, k.mix(deep, glow, on)); k.glow(0, y, 80, glow, .6 * on); }
    const ord = [0, 1, 2, 3].sort((a, b) => swim(a)[1] - swim(b)[1]); ord.forEach(i => two(i, true)); ord.forEach(i => two(i));
    // a splash as each one lands
    k.range(4, i => { const u = (t - 11.6 - i * 1.5) / 1.4; if (u > 0 && u < 1) { const [x, y] = swim(i); k.range(8, j => { const a = -k.PI * (.15 + .7 * j / 7); k.circle(x + k.cos(a) * 120 * u, y + 50 + k.sin(a) * 160 * u + 190 * u * u, 6 * (1 - u), pale); }); } });
    k.range(16, i => { const s = i % 2 ? 1 : -1, x = s * (430 + 50 * (i >> 1)) , b = 14 * k.osc(t, 4, i * .12); if (k.abs(x) > k.R + 60) return; k.line([[x, k.B + 20], [x + b * .4, 330], [x + b, 250 - 70 * k.rand(i)]], k.mix(deep, '#1F5A52', .4), 9); if (i % 3 === 0) k.oval(x + b, 240 - 70 * k.rand(i), 10, 34, .05, k.mix(deep, '#7A4A3A', .5)); });
    k.vignette(deep, .5);
  },
};
