export default {
  uk: 'Він переїхав місяць і навіть не озирнувся',
  en: 'He rowed over the moon and never looked back',
  draw(g, t, k) { // straight down on black water
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, y = k.spline(t, [[0, 520], [10, 330], [22, 70], [34, -190], [46, -460], [60, -800]]) * (k.tall ? 1.25 : 1), T = 3.4, ph = k.loop(t, T), pull = ph < .45 ? k.E.soft(ph / .45) : 1 - k.E.soft((ph - .45) / .55), inW = ph > .02 && ph < .46, bx = 14 * k.wob(t, 1, .2);
    k.bg(k.mix(bg, deep, .35), bg, k.mix(bg, bg2, .35)); k.range(34, i => { const yy = k.T + (k.rand(i) * k.H + t * 7) % k.H, x = k.lerp(k.L, k.R, k.rand(i + 50)); k.tube([[x - 90, yy], [x, yy - 9 * k.osc(t, 5, i * .1)], [x + 100, yy + 3]], [0, 6, 0], k.a(mid, .3)); });
    // the moon in the water: 60 strips that lose each other when the boat passes and find each other again
    const R = 330, gap = v => { const d = v - y; return d < -150 ? 0 : k.clamp((d + 150) / 180) * Math.exp(-k.max(0, d) / 520 * (1 + k.max(0, t - 40) * .16)); };
    k.glow(0, 0, 780, pale, .28); for (let i = 0; i < 60; i++) { const v = -R + (i + .5) * R / 30, w = k.sqrt ? 0 : Math.sqrt(R * R - v * v), q = gap(v), off = (4 + 95 * q) * k.sin(v * .045 + t * (1.1 + q) + i % 3 * q * 1.4), sh = 1 - .5 * q * k.abs(k.sin(i * 2.4 + t)); k.box(off - w * sh, v - 5.8 * (1 - .4 * q), 2 * w * sh, 11.8 * (1 - .4 * q), i % 2 ? pale : k.mix(pale, glow, .16), 6); if (q > .15 && i % 3 === 0) k.box(off + (i % 2 ? 1 : -1) * (w + 50 * q) - 40, v, 70 * q, 6, k.a(pale, q), 3); }
    k.clip(c => c.arc(0, 0, R, 0, k.TAU), () => { for (const [a, b, c] of [[-.32, -.3, .24], [.3, .1, .28], [-.2, .48, .18], [.36, -.5, .13]]) { const q = gap(b * R); k.alpha(1 - q, () => k.oval(a * R + 6 * k.osc(t, 4, a), b * R, c * R, c * R * .92, 0, k.a(soft, .5))); } });
    // wake and rings from the oars
    for (const s of [-1, 1]) { k.tube(k.range ? Array.from({ length: 10 }, (_, i) => [bx + s * (34 + i * 25 + 8 * k.sin(i - t * 2)), y + 120 + i * 62]) : [], [9, 6, 0], k.a(soft, .6)); }
    k.range(7, i => { const n = k.floor(t / T) - i, u = (t - n * T - .5) / 9; if (n < 0 || u < 0 || u > 1) return; const y0 = k.spline(n * T + 1, [[0, 520], [10, 330], [22, 70], [34, -190], [46, -460], [60, -800]]) * (k.tall ? 1.25 : 1); for (const s of [-1, 1]) for (const e of [0, .16]) if (u > e) k.circle(bx + s * 232, y0 + 20, 150 * (u - e) + 6, null, k.a(pale, .5 * (1 - u)), 5 * (1 - u)); });
    k.at(bx, y, .03 * k.osc(t, T * 2), 1.18, () => {
      const hull = [[0, -205, 1], [58, -110], [72, 10], [54, 130, 1], [-54, 130, 1], [-72, 10], [-58, -110]]; k.at(26, 24, 0, 1, () => k.blob(hull, k.a(deep, .4))); k.blob(hull, k.mix(pop, deep, .25)); k.blob(hull.map(([a, b, c]) => [a * .8, b * .86 - 2, c]), k.mix('#B98A62', deep, .32)); k.clip(hull.map(([a, b, c]) => [a * .8, b * .86 - 2, c]), () => { k.range(12, i => k.line([[-80, -170 + i * 26], [80, -170 + i * 26]], k.a(deep, .3), 3)); k.box(-70, -80, 140, 200, k.grain(k.a(deep, .8), -20, 0, 80, 40)); }, true); for (const b of [-96, -8, 84]) k.box(-64 + k.abs(b) * .1, b, 128 - k.abs(b) * .2, 28, '#B98A62', 4);
      k.oval(0, -128, 26, 20, .4, k.mix(soft, mid, .4)); k.circle(6, -132, 9, deep); k.box(-22, 92, 30, 24, k.mix(deep, mid, .5), 4); k.circle(22, 104, 11, glow); k.glow(22, 104, 150, glow, .7);
      const a = k.lerp(.5, -.5, pull), hy = 26 + k.lerp(-34, 28, pull); // oars pivot on the gunwale, he sits facing the stern
      for (const s of [-1, 1]) { const px = s * 70, py = 6, ex = px + s * k.cos(a) * 176, ey = py + k.sin(a) * -176; const hx = px - s * k.cos(a) * 56, h2 = py + k.sin(a) * 56; k.line([[hx, h2], [ex, ey]], '#D8B386', 9); k.at(ex, ey, k.atan2(ey - py, ex - px), 1, () => k.oval(18, 0, 40, inW ? 5 : 13, 0, inW ? k.mix(pop, bg, .4) : pop)); if (!inW) k.range(3, i => k.circle(ex + s * i * 9, ey + 20 * k.frac(t * 2 + i * .3), 3.5, pale)); k.tube([[s * 32, -6 + 16 * pull], [s * 44, 22 * a + 14], [hx, h2]], [22, 18, 15], '#D9A227'); k.circle(hx, h2, 10, '#B97A56'); }
      const by = k.lerp(12, -14, pull); k.tube([[-15, 40], [-16, 74]], 22, '#35507A'); k.tube([[15, 40], [16, 74]], 22, '#35507A'); k.oval(0, by + 6, 42, 27, 0, '#D9A227'); k.oval(0, by + 6, 42, 27, 0, k.grain(k.a(deep, .6), 0, by, 34, by + 34)); k.circle(0, by + 10, 23, k.mix(deep, mid, .3)); k.circle(-2, by + 7, 15, k.mix(deep, mid, .5));
    });
    // a fish comes up to taste the rim of the moon
    const f = k.seg(t, 45, 50, 'soft'), dv = k.seg(t, 51.5, 55, 'in2'), fx = k.lerp(820, 356, f) - 260 * dv, fy = k.lerp(470, 230, f) - 170 * dv;
    const fa = .85 * k.seg(t, 44.5, 47) * (1 - k.seg(t, 53, 55.5)); if (fa > 0) k.layer(() => k.at(fx, fy, k.PI + .45, 1, () => { const w = k.sin(t * 7) * 12; k.blob([[88, 0], [40, -30], [-40, -16], [-86, w * .5], [-40, 18], [40, 30]], deep); k.poly([[-78, w * .5], [-126, -28 + w], [-112, w], [-126, 28 + w]], deep); k.blob([[30, -26], [0, -52 + w * .3], [-6, -22]], deep); k.blob([[30, 26], [0, 52 + w * .3], [-6, 22]], deep); }), { alpha: fa }); const rr = (t - 51) / 5; if (rr > 0 && rr < 1) k.circle(276, 191, 190 * rr, null, k.a(pale, .8 * (1 - rr)), 6);
    k.vignette(deep, .6);
  },
};
