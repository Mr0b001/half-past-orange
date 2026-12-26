export default {
  uk: 'Навіть амеба сьогодні схожа на Бруно',
  en: 'Even the amoeba looks like Bruno today',
  draw(g, t, k) { // Solia's eye at the microscope
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, R = 446, foc = k.keys(t, [[0, 0], [4, .7], [5.5, .4], [8, 1]]), blur = 1 - foc, j = 3 * k.wob(t, 1, .8), sad = k.pulse(t, 45, 56, 1.5);
    k.bg(k.mix(mid, bg, .25)); k.range(5, i => k.circle(j, 0, R + 150 - i * 26, k.a(deep, .1 + .03 * i))); 
    k.at(j, 3 * k.wob(t, 2, .8), 0, 1, () => {
      k.clip(c => c.arc(0, 0, R, 0, k.TAU), () => {
        k.circle(0, 0, R, k.rad(-80, -90, 40, R, pale, k.mix(bg2, glow, .4), k.mix(bg, mid, .15))); k.at(0, 0, .02 * k.osc(t, 23), 1, () => {
          k.range(16, i => { const x = -430 + 860 * k.rand(i), y = -430 + 860 * k.rand(i + 30); k.circle(x + 8 * k.wob(t, i, .3), y + 8 * k.wob(t, i + 9, .3), 6 + 13 * k.rand(i + 60), null, k.a(mid, .4), 3); });
          k.range(4, i => k.at(-260 + i * 190, 330 - 640 * (i % 2), .5 + i, 1, () => { k.box(-130, -19, 260, 38, k.a('#6FAE5A', .4), 19); k.range(7, q => k.box(-122 + q * 36, -14, 30, 28, k.a('#4E8A4A', .45), 8)); })); // algae
          // cells find their places: ear, nose, paws
          const G = k.seg(t, 14, 27) * (1 - k.seg(t, 46, 57)), wag = t > 27 && t < 47 ? .32 * k.sin(t * 9) : 0, hop = t > 30 && t < 45 ? 16 * k.abs(k.sin(t * 3.1)) * k.pulse(t, 30, 45, 1.5) : 0, br = '#A87454', cr = '#E9D3AE', bl = '#2F77C4';
          const C = [ // x, y, rx, ry, rot, colour, nucleus
            [-40, 40, 150, 84, .04, br, 1], [96, -92, 82, 70, .1, br, 0], [166, -62, 56, 36, .16, cr, 0], [34, -76, 34, 74, .25, k.dark(br, .2), 0], [-214 , -20, 74, 19, -.9, br, 0], [-128, 150, 27, 74, .1, br, 0], [-72, 158, 26, 72, -.06, k.dark(br, .15), 0], [44, 158, 25, 74, .05, br, 0], [88, 148, 24, 70, -.12, k.dark(br, .15), 0], [58, -14, 62, 17, .5, bl, 0], [212, -78, 17, 14, 0, '#2B2026', 0], [112, -108, 11, 13, 0, '#2B2026', 0]];
          C.forEach(([x, y, a, b, rot, c, nu], i) => {
            const wx = [-250, 230, 60, -120, -330, 300, 120, -30, 250, -200, 20, 340][i] + 60 * k.wob(t, i * 3, .16), wy = [-200, -260, 260, 120, 60, 90, -330, -110, 250, 290, 20, -60][i] + 60 * k.wob(t, i * 3 + 1, .16), g0 = k.E.soft(k.clamp(G * 1.7 - i * .06)), px = k.lerp(wx, x, g0), py = k.lerp(wy, y - hop, g0), s0 = 40 + 12 * k.rand(i), RX = k.lerp(i > 9 ? 16 : s0, a, g0), RY = k.lerp(i > 9 ? 15 : s0 * .8, b, g0), rr = k.lerp(t * .1 * (i % 2 ? 1 : -1) + i, rot + (i === 4 ? wag : 0) + (i > 4 && i < 9 && hop ? .2 * k.sin(t * 6.2 + i * 2) : 0), g0);
            const n = 11, pts = o => Array.from({ length: n }, (_, q) => { const an = q / n * k.TAU, w = 1 + (.17 - .11 * g0) * k.sin(an * 3 + t * 1.3 + i) + (.1 - .06 * g0) * k.sin(an * 2 - t * 1.7 + i * 2); return [k.cos(an) * (RX * w + o), k.sin(an) * (RY * w + o)]; });
            k.at(px, py, rr, 1, () => { if (blur > .02) { k.blob(pts(26 * blur), k.a(c, .3)); k.blob(pts(12 * blur), k.a(c, .3)); } k.blob(pts(0), k.a(c, i > 9 ? .95 : .62 + .2 * g0)); k.blob(pts(0), null, k.a(k.dark(c, .3), .9 * foc), 5); if (i < 9) { k.circle(RX * .2, -RY * .1, k.min(17, RY * .34), k.a(k.dark(c, .4), .55 * (1 - .5 * g0))); k.range(4, q => k.circle(RX * .5 * k.cos(q * 1.9 + t * .3), RY * .5 * k.sin(q * 1.9 + t * .3), 3.6, k.a(pale, .75))); } });
          });
          // a paramecium ball for him to chase
          const bx = k.spline(t, [[27, 560], [32, 300], [36, 320], [40, 290], [45, 330], [50, 620]]), by = 60 + 90 * k.sin(t * 1.9); if (t > 27 && t < 50) k.at(bx, by, t * 1.2, 1, () => { k.oval(0, 0, 40, 26, 0, k.a(pop, .8)); k.range(16, i => { const a = i / 16 * k.TAU; k.line([[40 * k.cos(a), 26 * k.sin(a)], [50 * k.cos(a + .2 * k.sin(t * 9 + i)), 36 * k.sin(a + .2 * k.sin(t * 9 + i))]], k.a(pop, .8), 3); }); });
          if (sad > 0) { const u = k.seg(t, 45, 47.6, 'in2'); k.range(3, i => { const q = k.clamp((t - 47.6 - i * .5) / 3.5); if (q > 0 && q < 1) k.circle(0, 0, 420 * q, null, k.a(pale, .9 * (1 - q)), 10 * (1 - q) + 2); }); } // a drop on the glass
        });
        if (blur > .02) k.circle(0, 0, R, k.a(pale, .35 * blur));
        k.line([[0, -R], [0, -R + 60]], k.a(deep, .5), 4); k.line([[0, R - 60], [0, R]], k.a(deep, .5), 4); k.line([[-R, 0], [-R + 60, 0]], k.a(deep, .5), 4); k.line([[R - 60, 0], [R, 0]], k.a(deep, .5), 4);
      }); k.circle(0, 0, R + 4, null, deep, 14); k.circle(0, 0, R + 16, null, k.a(pale, .35), 5);
    });
    // her lashes, her blinking, her drawing by touch in the corner
    const cl = k.max(.1 * (1 - k.blink(t, 2)), k.pulse(t, 11.5, 13.7, 1), k.pulse(t, 44, 46.4, 1.1)), lid = '#D99A78'; const top = k.lerp(k.T - 260, 20, cl), bot = k.lerp(k.B + 200, 20, cl); if (cl > .01) { k.poly([[k.L, k.T - 10], [k.R, k.T - 10], [k.R, top - 60], [0, top + 40], [k.L, top - 60]], k.mix(lid, mid, .3)); k.poly([[k.L, k.B + 10], [k.R, k.B + 10], [k.R, bot + 60], [0, bot - 20], [k.L, bot + 60]], k.mix(lid, mid, .3)); }
    k.range(11, i => { const x = -560 + i * 112, y0 = k.lerp(k.tall ? -560 : -500, 30, cl) - k.abs(x) * .02; k.tube([[x, y0 - 30], [x * 1.04, y0 + 20], [x * 1.12, y0 + 52 - k.abs(x) * .03]], [11, 7, 1], k.a('#3E2218', .8)); });
    const nx = 610, ny = k.tall ? 760 : 250, X = k.tall ? 120 : nx; k.at(X, ny, -.12, 1, () => { k.box(-190, -160, 420, 460, k.a(deep, .2), 8); k.box(-200, -170, 420, 460, pale, 8); k.range(9, i => k.line([[-190, -120 + i * 46], [210, -120 + i * 46]], k.a('#8FB7CF', .5), 2)); const dr = k.seg(t, 29, 44, 'lin'), P = k.curve([[-120, 40], [-70, -10], [40, -14], [60, -80], [110, -96], [170, -60], [120, -40], [96, 0], [100, 90], [70, 90], [60, 40], [-50, 44], [-56, 92], [-86, 92], [-90, 40], [-120, 40]], 6), pn = dr * (P.length - 1), n = k.floor(pn), p = k.lerp(P[n], P[k.min(n + 1, P.length - 1)], pn - n); if (dr > 0) k.line(P.slice(0, n + 1).concat([p]), '#7A4630', 7, { smooth: false }); if (t > 44.8) k.circle(106, -66, 6 * k.seg(t, 44.8, 45.1), deep); const q = t < 29 ? k.lerp([150, 170], P[0], k.seg(t, 28, 29)) : t > 44 ? k.arc(P[P.length - 1], t > 45.6 ? [150, 170] : [106, -66], t > 45.6 ? k.seg(t, 45.6, 46.8) : k.seg(t, 44, 44.8), 40).map((v, i) => t > 45.6 ? k.lerp([106, -66][i], [150, 170][i], k.seg(t, 45.6, 46.8)) : v) : p, pr = -.95 + .05 * k.sin(t * 3), hr = -2.35, G = [q[0] + 58 * k.cos(pr), q[1] + 58 * k.sin(pr)], hx = G[0] - 105 * k.cos(hr) - 33 * k.sin(hr), hy = G[1] - 105 * k.sin(hr) + 33 * k.cos(hr); k.at(q[0], q[1], pr, 1, () => { k.poly([[0, 0], [28, -10], [28, 10]], '#E9C98F'); k.poly([[0, 0], [9, -3], [9, 3]], '#7A4630'); k.box(26, -10, 200, 7, '#F6D860'); k.box(26, -3, 200, 7, pop); k.box(26, 4, 200, 6, k.dark(pop, .25)); k.box(226, -10, 20, 20, '#D98080', [2, 8, 8, 2]); }); k.tube([[hx + 105, hy + 107], [hx + 700, hy + 720]], 81, k.cast.solia.topC); k.hand(hx, hy, 150, { pose: 'pinch', rot: hr, flip: true, skin: k.cast.solia.skin, sleeve: k.cast.solia.topC }); });
    k.vignette(deep, .3);
  },
};
