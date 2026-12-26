export default {
  uk: 'Місячна доріжка тримає, якщо не зупинятись',
  en: 'The moon’s path will hold you if you don’t stop',
  draw(g, t, k) { // wide sea, one swimmer
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = -120, mx = 60;
    k.bg(deep, k.mix(bg, bg2, .4)); k.stars({ n: 140, y1: H }); k.moon(mx, -310, 84);
    k.poly([[k.L, H + 4], [k.L, H - 60], [-700, H - 96], [-520, H - 40], [-380, H + 4]], k.mix(deep, bg, .5)); k.box(-560, H - 104, 16, 66, k.mix(deep, bg2, .6)); const lh = k.max(0, k.osc(t, 7)) ** 6; k.circle(-552, H - 110, 8, k.mix(mid, glow, lh)); k.glow(-552, H - 110, 200, glow, lh);
    k.box(k.L, H, k.W, k.B - H + 5, k.lin(0, H, 0, k.B, k.mix(bg2, mid, .45), bg, k.mix(deep, bg, .6)));
    const sx = k.spline(t, [[0, k.tall ? -430 : -560], [15, k.tall ? -210 : -230], [22, -90], [30, 20], [37, 60], [46, 130], [60, 330]]), sy = 210, inn = Math.exp(-(((sx - mx) / 110) ** 2)), float = k.pulse(t, 33, 44, 2);
    // swells as bands
    for (let j = 0; j < 15; j++) { const v = j / 14, y = H + 12 + (k.B - H) * v ** 1.7, a = 3 + 20 * v, p = []; for (let x = k.L - 40; x <= k.R + 80; x += 90) p.push([x, y + a * k.sin(x / (90 + 190 * v) + t * (.9 - .3 * v) + j * 1.9)]); k.line(p, k.a(j % 2 ? mid : deep, .22 + .15 * v), 5 + 20 * v); }
    // path: slivers of moon, denser where the wind is; they part for her and close up again
    const dash = (i, layer) => { const v = k.rand(i + layer * 500), y = H + 6 + (k.B - H - 10) * v ** 1.5, w = 26 + 150 * v ** 1.1, dx = (k.rand(i + 900) * 2 - 1) * w * (.6 + .4 * k.rand(i + 33)), l = (10 + 60 * v) * (.4 + .6 * k.abs(k.osc(t, 2.4 + 2 * k.rand(i + 5), k.rand(i + 6)))); let x = mx + dx + 14 * v * k.sin(t * 1.1 + i), yy = y + (3 + 9 * v) * k.sin(t * .9 + x / 90); const d = k.hypot(x - sx, (yy - sy) * 1.9), push = k.max(0, 1 - d / 150); x += (x > sx ? 1 : -1) * push * 60; k.oval(x, yy, l, 1.6 + 6 * v, 0, k.a(k.mix(pale, glow, .25 * k.rand(i)), (.5 + .5 * k.rand(i + 8)) * (1 - .6 * push))); };
    k.range(190, i => dash(i, 0));
    // the swimmer: crawl, then on her back
    const wet = '#C98B6B', C = c => k.mix(k.mix(c, k.ambC, .3), pale, .24 * inn), bob = 7 * k.sin(t * 1.3), roll = k.lerp(-.95, .92, float), an = (sx + 560) / 17, dip = 1 - k.abs(2 * float - 1), back = float > .5, SC = 2.1;
    for (const s of [-1, 1]) k.range(3, i => { const q = [0, 1, 2, 3].map(j => [sx - 250 - i * 90 - j * 34, sy + 20 + bob * .3 + s * (22 + i * 20 + j * 7) + 4 * k.sin(t * 2 + i + j)]); k.tube(q, [2, 7, 6, 1], k.a(pale, (.34 - .09 * i) * (1 - .7 * float))); });
    k.at(sx, sy + bob, .02 * k.sin(t * 1.3 + 1), SC, () => {
      const kick = 7 * (1 - .8 * float), leg = (o, c) => { const q = k.sin(t * 6 + o) * kick; k.tube([[-52, 1], [-92, 3 + q * .5], [-128, 4 - q * .9]], [23, 17, 10], c); k.tube([[-126, 4 - q * .9], [-146, 5 - q * 1.7]], [10, 5], c); };
      g.save(); g.translate(0, 9 * dip); // she rolls over under the surface
      // shoulder, one elbow that leads out of the water, forearm, flat hand with a thumb
      const arm = (o, rx, ry, c) => { const a = an + o, up = k.max(0, -k.sin(a)), S = [20, -4], h = k.lerp([24 + 52 * k.cos(a), -1 + (k.sin(a) < 0 ? 25 : 34) * k.sin(a)], [rx, ry + k.osc(t, 4)], float), dx = h[0] - S[0], dy = h[1] - S[1], L = 31, d = k.min(2 * L - .5, k.hypot(dx, dy) || 1), th = k.atan2(dy, dx), H = [S[0] + d * k.cos(th), S[1] + d * k.sin(th)], b2 = Math.sqrt(L * L - d * d / 4), sg = dx < 0 ? 1 : -1, E = [(S[0] + H[0]) / 2 - sg * b2 * k.sin(th), (S[1] + H[1]) / 2 + sg * b2 * k.cos(th)], fa = k.atan2(H[1] - E[1], H[0] - E[0]);
        k.tube([S, E], [19, 14], c); k.tube([E, H], [14.5, 9], c); k.at(H[0], H[1], fa + .5 * up * (1 - float), .95, () => { k.tube([[1, -2], [7, -8]], [5, 3.6], c); k.blob([[-4, -4.4], [5, -5], [14, -3.4], [18, 0], [13, 2.6], [4, 4], [-4, 4]], c); }); };
      const sk = C(wet), sd = k.dark(sk, .24); arm(k.PI, -22, 2, sd); leg(k.PI, sd); leg(0, sk);
      const su = C(pop), B = [[-62, 4], [-54, -9], [-30, -11], [-2, -16 - .6 * k.osc(t, 4)], [26, -13], [38, -5], [34, 8], [-10, 11], [-50, 10]]; k.blob(B, su); k.blob(B, k.grain(k.a(k.dark(pop, .55), .8), 0, -6, -10, 14)); k.line([[-50, -5], [-20, -8], [14, -10]], k.a(pale, .5), 3); k.tube([[28, -2], [48, -4]], [19, 17], sk);
      // the head in profile: into the water while she swims, up to the moon while she floats
      k.at(57, back ? -6 : -3, k.PI / 2 + (back ? -.12 : -.42) + .05 * k.sin(t * 1.3), 1, () => { const f = back ? -1 : 1; k.face(0, 0, 18, { look: { skin: sk, style: 'bald', hair: '#5A3A2E' }, view: 'side', face: f, bust: false, amb: 0, eyes: back ? k.blink(t, 3) : 1, mouth: back ? .5 : .1 });
        g.scale(f, 1); const cp = [[14, -9], [11, -17], [0, -21], [-13, -18.5], [-20, -7], [-19, 5], [-12, 7], [-6, -2], [4, -8]], cc = C('#F2F0E8'); k.blob(cp, cc); k.blob(cp, k.grain(k.a(C('#8FA0B4'), .8), 0, -14, -16, 6)); const y = back ? -11 : 0, x = back ? 13 : 13.5; k.line([[-17, back ? -8 : -1], [x, y]], '#2B3A55', 2.4); k.oval(x, y, 3.4, 4.6, back ? -.5 : 0, '#2B3A55'); k.oval(x + .8, y - 1, 1.3, 1.8, 0, '#BFE6F0'); });
      arm(0, -26, 0, sk); g.restore();
      const W = [[-196, 16, 1], [-120, 5 + 2.5 * k.sin(t * 3)], [-50, 5], [10, 4 + 2 * k.sin(t * 2.2)], [80, 5 + 2.5 * k.sin(t * 3 + 2)], [128, 16, 1], [70, 38], [-110, 38]]; k.blob(W, k.a(k.mix(bg2, mid, .42), .86)); k.line([[-120, 5 + 2.5 * k.sin(t * 3)], [-50, 5], [10, 4 + 2 * k.sin(t * 2.2)], [80, 5 + 2.5 * k.sin(t * 3 + 2)]], k.a(pale, .35 + .3 * inn), 2);
      k.range(7, i => { const v = k.loop(t, .55, i / 7); k.circle(-142 + 24 * (k.rand(i) - .5) - 8 * v, 2 - 22 * k.sin(v * k.PI) * (.5 + k.rand(i + 7) * .6), 3.4 * (1 - v * .5), k.a(pale, .75 * (1 - float))); }); const en = k.max(0, k.cos(an)) ** 12 * (1 - float); if (en > .05) k.range(5, i => k.circle(84 + i * 5 - 8, -2 - 9 * en * (1 + k.rand(i + 3)), 2.6, k.a(pale, .8 * en)));
    });
    // she goes on wearing some of it
    k.range(26, i => { const s = 40 + 14 * k.rand(i), u = (t - s) / 16, o = k.seg(t, s, s + 1.5); if (o > 0) { const x = sx - 60 - 260 * k.rand(i + 40) - 60 * u, y = sy + 20 + bob + 40 * (k.rand(i + 50) - .4); k.oval(x, y, (16 + 22 * k.rand(i + 9)) * (.5 + .5 * k.abs(k.sin(t * 2 + i))), 5, 0, k.a(k.mix(pale, glow, .3), .85 * o)); } }); k.glow(sx, sy, 230, pale, .22 * k.seg(t, 34, 42));
    // a gull asleep on the water, and it is right in the way
    const gx = 330 + 70 * k.seg(t, 22, 29) + 400 * k.seg(t, 46.6, 58, 'io'), gy = 262 + 6 * k.sin(t * 1.2 + 2); k.at(gx + 40, gy, .06 * k.sin(t * 1.2), 1.6, () => { k.blob([[-46, 0, 1], [-60, -14], [-10, -34], [36, -22], [44, 0, 1]], k.mix(pale, bg2, .25)); k.blob([[-60, -14, 1], [-14, -32], [24, -20], [-10, -8]], k.mix(soft, bg2, .3)); const up = k.seg(t, 46, 47); k.circle(26, -34 - 12 * up, 15, k.mix(pale, bg2, .15)); k.poly([[k.lerp(20, 38, up), -30 - 14 * up], [k.lerp(4, 58, up), -26 - 10 * up], [k.lerp(20, 38, up), -24 - 14 * up]], glow); if (up > .5) k.circle(30, -49, 2.6, deep); });
    k.vignette(deep, .5);
  },
};
