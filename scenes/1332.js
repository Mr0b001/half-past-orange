export default {
  uk: 'Свічки кланяються без жодного вогню',
  en: 'The candles bow without any flame',
  draw(g, t, k) { // macro: a shop window at siesta
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 330, S = k.tall ? .94 : 1.06;
    // shop interior behind: shelves asleep in the shade
    k.bg(k.mix(bg2, mid, .24), k.mix(bg, mid, .12)); for (const y of [-330, -40]) { k.range(17, i => { const x = -1160 + i * 145, h = 70 + 80 * k.rand(i + y), c = [k.mix(pop, bg, .5), k.mix('#5E958A', bg, .45), k.mix(mid, bg, .3), k.mix(pale, bg, .4)][(i * 3 + (y > -100 ? 1 : 0)) % 4]; if (i % 3) k.blob([[x, y, 1], [x - 4, y - h * .6], [x + 18, y - h, 1], [x + 58, y - h, 1], [x + 80, y - h * .6], [x + 76, y, 1]], c); else k.range(4, j => k.box(x + j * 24, y - 60 - 40 * k.rand(i + j), 19, 60 + 40 * k.rand(i + j), c, 5)); }); k.box(k.L, y, k.W, 20, k.mix(mid, bg, .3)); k.box(k.L, y + 20, k.W, 12, k.a(deep, .12)); }
    // sun through the glass moves over everything as one slanted sheet
    k.poly([[k.L, k.T], [k.L + 420, k.T], [700, 480], [-500, 480], [k.L, 60]], k.a(glow, .55)); k.poly([[300, k.T], [440, k.T], [k.R, 60], [k.R, 260]], k.a(glow, .35));
    k.at(0, 0, 0, S, () => {
      const lin = k.mix(pale, bg2, .25); k.box(k.L, Y - 20, k.W, 900, lin); k.box(k.L, Y - 20, k.W, 900, k.grain(k.a(mid, .5), 0, Y + 10, 60, Y + 460)); k.line([[k.L, Y - 20], [k.R, Y - 20]], pale, 9);
      k.range(26, i => k.blob([[-1200 + i * 96, Y + 100, 1], [-1152 + i * 96, Y + 158], [-1104 + i * 96, Y + 100, 1]], k.a(pale, .9))); k.range(26, i => k.circle(-1152 + i * 96, Y + 120, 9, k.a(mid, .4)));
      const br = k.osc(t, 5) * .012;
      // bow angle of each: wax creeps, then gives way, then sags to rest
      const b1 = k.spline(t, [[0, .03], [9, .06], [14, .2], [17, .24], [23, .95], [27, 1.62], [29.5, 1.8], [32, 1.76], [60, 1.86]]) + br, b3 = k.spline(t, [[0, 0], [29, .0], [31, -.05], [34, .03], [36, -.02], [39, .22], [43, .8], [47, 1.46], [49.5, 1.66], [52, 1.62], [60, 1.7]]) - br, sway = .02 * k.sin(t * 9) * k.pulse(t, 30, 37, 1);
      const spine = (x, h, b, dir, n = 22) => { const p = [[x, Y + 6]]; let X = x, Z = Y + 6; for (let i = 1; i <= n; i++) { const u = i / n, a = b * k.E.soft(k.clamp((u - .12) / .8)) * dir; X += k.sin(a) * h / n; Z -= k.cos(a) * h / n; p.push([X, Z]); } return p; };
      const candle = (x, h, w, b, dir, col, kind) => {
        const p = spine(x, h, b, dir), dk = k.dark(col, .42), W = u => w * (1.1 - .16 * u + .05 * k.sin(u * 40) * (kind === 'twist' ? 1 : 0)), n = p.length - 1, e = p[n], q = p[n - 1], an = k.atan2(e[1] - q[1], e[0] - q[0]);
        k.oval(x + 70, Y + 26, w * 2.1, 20, 0, k.a(deep, .22)); k.oval(x, Y + 14, w * 1.5, 30, 0, '#B98A3E'); k.oval(x, Y + 6, w * 1.5, 27, 0, '#E0B75E'); k.oval(x, Y + 5, w * 1.14, 19, 0, '#A87832');
        // soft shadow of the bowing body on the cloth
        k.line([[x + 60, Y + 40], [k.lerp(x, e[0], .6) + 110, Y + 52], [e[0] + 120, Y + 58]], k.a(deep, .1), w * .8);
        const sh = (o, ww, c) => k.tube(p.map(([X, Z], i) => { const a = i ? k.atan2(Z - p[i - 1][1], X - p[i - 1][0]) : -k.PI / 2; return [X - k.sin(a) * o, Z + k.cos(a) * o]; }), u => ww * W(u) / w, c);
        const poly = side => p.map(([X, Z], i) => { const j = k.max(1, i), a = k.atan2(p[j][1] - p[j - 1][1], p[j][0] - p[j - 1][0]), r = W(i / n) / 2 * side; return [X - k.sin(a) * r, Z + k.cos(a) * r]; }), out = [...poly(-1), ...poly(1).reverse()];
        k.poly(out, col); k.clip(out, () => { if (kind === 'twist') k.range(26, i => { const u = i / 26, j = k.min(n - 1, k.floor(u * n)), f = u * n - j, c = k.lerp(p[j], p[j + 1], f), a = k.atan2(p[j + 1][1] - p[j][1], p[j + 1][0] - p[j][0]); k.at(c[0], c[1], a + .95, 1, () => k.box(-w, -8, w * 2, 15, k.a(dk, .32), 6)); }); if (kind === 'band') for (const u of [.2, .3, .7]) { const j = k.floor(u * n), a = k.atan2(p[j + 1][1] - p[j][1], p[j + 1][0] - p[j][0]); k.at(p[j][0], p[j][1], a, 1, () => k.box(-9, -w, 20, w * 2, k.a(pale, .75))); }
          sh(w * .4, w * .5, k.speck(k.a(dk, .9), .3)); sh(w * .46, w * .26, k.speck(k.a(dk, .95), .55)); sh(-w * .3, w * .13, k.a('#FFFFFF', .6)); });
        k.at(e[0], e[1], an + k.PI / 2, 1, () => { k.oval(0, 0, W(1) / 2, 15, 0, k.light(col, .22)); k.oval(2, 1, W(1) * .3, 8, 0, k.a(dk, .4)); const dr = b * .35 * dir; k.tube([[0, 0], [4 * dir + 6 * sway, -22], [14 * dir * dr + 6, -48]], [8, 7, 5], '#5A4434'); });
        return { p, e, an, W };
      };
      const A = candle(-340, 570, 108, b1, 1, pop, 'band');
      // beads of sweat run down the tall one, each along the wax
      k.range(9, i => { const T = 6.5, u = k.loop(t, T, k.rand(i)), born = t - u * T; if (born < 2) return; const s = .96 - .85 * k.E.in2(u), n = A.p.length - 1, j = k.floor(s * n), f = s * n - j, c = k.lerp(A.p[j], A.p[k.min(n, j + 1)], f), o = -30 + 64 * k.rand(i + 5), r = 5 + 5 * k.min(1, u * 5) ; k.oval(c[0] + o, c[1], r * .8, r * 1.15, 0, k.light(pop, .35)); k.circle(c[0] + o - 2, c[1] - 3, r * .3, '#FFFFFF'); });
      const C = candle(330, 450, 96, b3 + sway, -1, '#4F9C8E', 'twist');
      // the short fat one does not take part
      const land = 52.6, hit = t > land, sq = hit ? k.settle(t, land, .05, 2.4, 3) : 0, bx = 6, puff = 1 + .012 * k.osc(t, 4.2); k.oval(bx + 80, Y + 36, 150, 22, 0, k.a(deep, .22)); k.oval(bx, Y + 26, 158, 34, 0, '#B98A3E'); k.oval(bx, Y + 17, 158, 32, 0, '#E0B75E');
      k.at(bx, Y + 18, 0, [puff + sq, 1 - sq], () => { const f = [[-104, 0, 1], [-112, -70], [-104, -142, 1], [104, -142, 1], [112, -70], [104, 0, 1], [0, 24]]; k.blob(f, '#F0C85A'); k.blob(f, k.grain(k.a('#A86E1E', .85), -10, -70, 130, -50)); k.box(-80, -126, 20, 108, k.a('#FFFFFF', .5), 10); k.oval(0, -142, 104, 22, 0, '#F9DE8E'); k.oval(6, -140, 74, 13, 0, k.a('#C98A2E', .4)); k.tube([[0, -142], [2, -166], [6, -186]], [8, 7, 5], '#5A4434'); k.blob([[-104, -138], [-92, -120], [-84, -86], [-74, -88], [-66, -126], [-40, -122], [-34, -104], [-24, -122], [0, -122]], k.a('#F9DE8E', .9));
        // a drop from above becomes his hat
        if (hit) { const u = k.seg(t, land, land + .35, 'out2'), r = 26 + 34 * u; k.blob([[-r, -138], [-r * .7, -160 + 8 * u], [0, -186 + 10 * u], [r * .7, -160 + 8 * u], [r, -138], [r * .8, -118 + 22 * k.seg(t, 53, 57)], [r * .5, -130], [0, -124], [-r * .5, -130], [-r * .72, -120 + 12 * k.seg(t, 53, 58)]], pop); k.oval(-14, -156, 14, 6, -.4, k.a('#FFFFFF', .55)); } });
      const grow = k.seg(t, 45, 51.9), dx = 8, dy = k.min(A.e[1] + 24, 40); if (grow > 0 && !hit) { const f = k.max(0, t - 52), y = k.lerp(dy, 150, k.clamp(f / .6) ** 2), r = 5 + 15 * grow; k.line([[A.e[0], A.e[1] + 10], [k.lerp(A.e[0], dx, grow), dy - 4]], pop, 12 * (1 - k.clamp(f * 4)) + .01); k.blob([[dx, y - r * 1.8, 1], [dx + r, y + r * .2], [dx, y + r * 1.1], [dx - r, y + r * .2]], pop); k.circle(dx - 5, y, 4, '#FFFFFF'); }
      // price cards on the cloth
      for (const [x, n, r] of [[-340, '13', -.05], [4, '5', .03], [332, '12', .06]]) k.at(x, Y + 88, r, 1, () => { k.box(-48, -22, 104, 62, k.a(deep, .16), 6); k.box(-52, -28, 104, 62, pale, 6); k.box(-52, -28, 104, 10, pop, [6, 6, 0, 0]); k.text(n, 0, 8, 42, deep, { weight: 700 }); });
    });
    // a fly walks up the glass the whole minute, the only one in a hurry
    const fy = k.spline(t, [[0, [k.tall ? 380 : 430, 60]], [7, [400, -60]], [12, [400, -62]], [19, [350, -220]], [26, [352, -224]], [36, [250, -330]], [46, [250, -334]], [60, [190, -430]]]); k.at(fy[0], fy[1], -.5, .9, () => { for (const s of [-1, 1]) k.oval(-4 + s * 9, 10, 7, 18, s * -.4, k.a('#FFFFFF', .7)); k.oval(0, 0, 8, 14, 0, deep); k.circle(0, -14, 7, '#8A3A3A'); });
    k.poly([[-620, k.T], [-540, k.T], [-900, k.B], [-980, k.B]], k.a('#FFFFFF', .22)); k.poly([[-500, k.T], [-478, k.T], [-838, k.B], [-860, k.B]], k.a('#FFFFFF', .22)); k.vignette(deep, .2);
  },
};
