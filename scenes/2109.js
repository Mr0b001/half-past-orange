export default {
  uk: 'Буксири вкладають велике судно спати',
  en: 'Two tugs put a very large ship to bed',
  draw(g, t, k) { // harbour, wide
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 210, x = k.spline(t, [[0, -330], [10, -215], [26, -40], [36, 18], [38, 20], [60, 20]]), bump = t > 36 ? Math.exp(-(t - 36) * .9) * k.sin((t - 36) * 5) * 10 : 0, S = k.tall ? .78 : 1, night = i => k.max(1 - k.seg(t, 41 + i * .55, 41.6 + i * .55), k.abs(i - 9.65) < .02 ? k.pulse(t, 53, 57.6, .15) : 0), toot = k.pulse(t, 3, 5, .3) + k.pulse(t, 37, 39.5, .3) + k.pulse(t, 55.5, 57.5, .3);
    k.bg(k.mix(deep, bg, .45), bg, k.mix(bg2, pop, .35)); k.stars({ n: 90, y1: 40 }); k.moon(300, -350, 56);
    k.blob([[k.L - 60, Y, 1], [k.L, 30], [-560, -30], [-300, 60], [0, 20], [340, 70], [620, -40], [k.R, 40], [k.R + 60, Y, 1]], k.mix(bg, mid, .4)); k.range(60, i => { const X = k.lerp(k.L, k.R, k.rand(i)), y = Y - 14 - 120 * k.rand(i + 70) * (.4 + .6 * k.abs(k.sin(X * .004 + 1))); k.box(X, y, 7, 8, k.a(k.rand(i + 9) > .8 ? pop : glow, .55 + .35 * k.osc(t, 4 + i % 5, i * .17))); });
    // the ship and her two nannies, drawn once and mirrored once
    const hull = k.mix(deep, mid, .3), tug = (tx, ty, s, c, w) => k.at(tx, ty + 3 * k.osc(t, 2.1, s), .02 * k.osc(t, 2.7, s) - .03 * w, 1, () => { k.blob([[-104, -34, 1], [-40, -26], [60, -40], [112, -72, 1], [96, 22, 1], [-84, 22, 1]], c); k.blob([[-104, -34, 1], [-40, -26], [60, -40], [112, -72, 1], [96, 22, 1], [-84, 22, 1]], k.grain(k.a(deep, .7), 0, -30, -30, 40)); k.box(-6, -98, 70, 66, pale, 6); k.box(26, -88, 34, 26, glow, 4); k.box(-12, -106, 84, 12, deep, 3); k.box(-46, -88, 26, 56, pop, 4); k.box(-46, -80, 26, 9, pale); k.line([[34, -106], [34, -150]], deep, 4); k.circle(34, -152, 6, glow); k.glow(34, -152, 60, glow, .6); k.range(4, i => k.circle(-78 + i * 52, 2, 13, deep, k.mix(mid, soft, .4), 5)); k.steam(-33, -90, { h: 150 + 120 * toot, w: 20 + 22 * toot, alpha: .35 + .3 * toot, seed: s, speed: 1.4 }); if (w > .1) k.range(5, i => { const u = k.loop(t, .9, i / 5); k.circle(-108 - 90 * u, 14 - 12 * k.sin(u * 3), 12 * (1 - u) + 5, k.a(pale, .6 * (1 - u) * w)); }); });
    const go = 1 - k.seg(t, 33, 37), sc = () => k.at(0, 0, 0, 1, () => {
      // quay
      k.box(470, Y - 60, 900, 300, k.mix(mid, deep, .55)); k.range(5, i => k.box(486 + i * 90, Y - 46, 26, 60, k.a(deep, .6), 6)); for (const c of [600, 800]) { k.line([[c - 50, Y - 60], [c - 30, -260], [c + 30, -260], [c + 50, Y - 60]], k.mix(mid, pop, .25), 12, { smooth: false }); k.line([[c - 190, -276], [c + 110, -246]], k.mix(mid, pop, .25), 14); k.line([[c - 160, -272], [c - 160, -150 + 14 * k.osc(t, 6, c)]], deep, 3); k.circle(c, -292, 6, pop); k.glow(c, -292, 70, pop, .4 + .3 * k.osc(t, 2, c)); }
      k.at(x + bump, Y + 2 * k.osc(t, 6), .003 * k.osc(t, 7), 1, () => {
        const h = [[-440, -118, 1], [350, -118], [470, -156, 1], [400, 30, 1], [-404, 30, 1], [-446, -40]]; const dk = (X, y, w, hh, c) => { k.box(X, y, w, hh, c, [8, 26, 0, 0]); };
        dk(-390, -180, 700, 66, pale); dk(-356, -236, 600, 58, k.mix(pale, soft, .16)); dk(-320, -290, 500, 56, pale); dk(110, -336, 120, 48, k.mix(pale, soft, .2)); for (const X of [-210, -60]) { k.poly([[X - 34, -290], [X - 22, -396], [X + 40, -396], [X + 34, -290]], pop); k.poly([[X - 24, -374], [X - 22, -396], [X + 40, -396], [X + 39, -374]], deep); k.steam(X + 8, -398, { h: 160, w: 30, alpha: .22 * (1 - k.seg(t, 40, 52)), seed: X }); }
        k.blob(h, hull); k.blob(h, k.grain(deep, 0, -110, -60, 40)); k.line([[-438, -96], [360, -96], [462, -134]], pop, 8, { smooth: false }); k.line([[-452, -26], [404, 14]], k.a(soft, 0), 2);
        const row = (n, X, dx, y, w, hh, r) => k.range(n, i => { const on = night(((X + i * dx + 400) / 40) + r), c = k.mix(k.mix(mid, bg2, .5), glow, on); k.box(X + i * dx, y, w, hh, c, hh / 3); }); row(17, -372, 40, -160, 22, 24, 0); row(14, -338, 40, -216, 22, 24, 1.2); row(11, -300, 42, -272, 24, 24, 2.4); row(20, -404, 38, -66, 13, 13, 3); k.glow(-60, -200, 420, glow, .3 * night(11));
        k.box(122, -326, 96, 20, k.mix(mid, glow, .5 + .5 * k.seg(t, 40, 41)), 4); k.line([[170, -336], [170, -390]], deep, 5); k.circle(170, -392, 6, pop); k.glow(170, -392, 60, pop, .5);
        // garlands of deck lamps
        for (const [a, b, y] of [[-390, -210, -300], [-60, 170, -388]]) { const p = k.curve([[a, y + 90], [(a + b) / 2, y + 74], [b, y]], 6); k.line(p, k.a(deep, .5), 2); p.forEach((q, i) => i % 2 || k.circle(q[0], q[1], 4, k.mix(mid, glow, night(13)))); }
        const rope = k.seg(t, 38, 40.5); if (rope > 0) k.line([[430, -128], [k.lerp(430, 480, rope), k.lerp(-128, -70 + 20 * k.sin(rope * 3), rope)], [k.lerp(430, 505, rope), k.lerp(-128, -62, rope)]], pale, 5);
      });
      tug(x - 400 + (1 - go) * -60 * k.seg(t, 44, 56), Y + 30, 1, '#C4553F', go); tug(x - 130 - 40 * k.seg(t, 46, 57), Y + 52, 2.4, k.mix('#4FA59A', deep, .15), go);
    });
    k.at(0, 0, 0, S, () => { const s0 = S; sc(); });
    // water
    const WY = (Y + 40) * S; g.fillStyle = k.lin(0, WY, 0, k.B, k.mix(bg2, pop, .15), k.mix(mid, deep, .5)); g.fillRect(k.L, WY, k.W, k.B - WY);
    k.reflect(WY, () => k.at(0, 0, 0, S, sc), { alpha: .42, amp: 14, len: 46 });
    k.range(34, i => { const y = WY + 8 + (k.B - WY) * k.rand(i) ** 1.4, w = 30 + 90 * k.rand(i + 4); k.line([[300 + 90 * k.wob(t, i, .4) - w * (.3 + (y - WY) / 300), y], [300 + 90 * k.wob(t, i, .4) + w * (.3 + (y - WY) / 300), y]], k.a(pale, .3 + .2 * k.osc(t, 2.4, i * .3)), 3.4); });
    k.vignette(deep, .5);
  },
};
