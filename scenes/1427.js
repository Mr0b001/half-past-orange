export default {
  uk: 'Шишка знає прогноз і застібається',
  en: 'The pine cone has read the forecast and buttons up',
  draw(g, t, k) { // macro. Scales really do close when the air turns wet
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cl = k.keys(t, [[4, 0], [14, .22], [17, .24], [28, .55], [31, .57], [43, .9], [47, 1]]), cy = 30;
    k.bg(k.mix(bg2, mid, .3), k.mix(bg, bg2, .5), k.mix('#7A6A48', bg, .4)); k.glow(-430, -420, 560, glow, .6 * (1 - cl * .7));
    k.range(12, i => { const x = -900 + i * 165; k.box(x, k.T, 46 + 40 * k.rand(i), k.H, k.a(k.mix('#6A5238', bg, .45), .4)); }); k.range(14, i => k.circle(-880 + k.rand(i) * 1760, -420 + k.rand(i + 9) * 560, 30 + 60 * k.rand(i + 30), k.a(pale, .1)));
    // forest floor of needles
    k.blob([[k.L - 80, 900], [k.L - 80, 330], [-400, 300], [0, 340], [420, 296], [k.R + 80, 350], [k.R + 80, 900], [0, 1300]], k.mix('#7A5A3A', bg, .2)); k.range(80, i => { const x = -940 + k.rand(i) * 1880, y = 320 + k.rand(i + 200) ** 1.4 * 330, a = (k.rand(i + 90) - .5) * 1.4; k.line([[x, y], [x + 80 * k.cos(a), y + 60 * k.sin(a)]], k.mix(['#C98F4A', '#8A5F34', '#A9753E', '#6C8A48'][i % 4], bg, .15), 5); });
    if (k.tall) { k.range(90, i => { const x = -560 + k.rand(i + 400) * 1120, y = 640 + k.rand(i + 500) * 460, a = (k.rand(i + 590) - .5) * 1.4; k.line([[x, y], [x + 110 * k.cos(a), y + 80 * k.sin(a)]], k.mix(['#C98F4A', '#8A5F34', '#A9753E', '#6C8A48'][i % 4], bg, .1), 7); }); [[-270, 760, 1.5], [-120, 850, 1], [300, 900, 1.2]].forEach(([x, y, s]) => k.at(x, y, .06 * k.sin(x), s, () => { k.shadow(0, 4, 60, 10); k.blob([[-18, 0], [-14, -70], [14, -70], [20, 0]], '#EFE3CC'); k.blob([[-78, -58, 1], [-52, -112], [0, -132], [54, -112], [78, -58, 1], [0, -48]], '#B8573C'); k.blob([[-78, -58, 1], [-52, -112], [0, -132], [54, -112], [78, -58, 1], [0, -48]], k.grain(k.a(deep, .5), 0, -100, 80, -50)); })); }
    // branch above, still as held breath
    const br = 3 * k.osc(t, 7); k.tube([[k.R + 40, -470], [420, -400 + br], [0, -360 + br], [-260, -380 + br * 1.4]], [70, 48, 40, 14], '#6A4A34'); k.range(26, i => { const x = 760 - i * 40, y = -430 + (760 - x) * .07 + br; for (const S of [-1, 1]) k.line([[x, y], [x - 60, y + S * 90 + 5 * k.osc(t, 5, i * .05)]], k.mix(i % 2 ? '#5E7F4A' : '#476A3E', bg, .12), 6); });
    k.line([[4, -360 + br], [2, cy - 270 + br]], '#6A4A34', 30);
    // the cone: rows of scales, back rows first; each hinges outwards and folds
    const rows = 9, scale = (x, y, r, w, l, c, sd) => k.at(x, y, r, 1, () => { const p = [[-w * .42, -l * .1], [-w * .56, l * .5], [-w * .3, l * .92], [0, l * 1.04], [w * .3, l * .92], [w * .56, l * .5], [w * .42, -l * .1]]; k.blob(p.map(q => [q[0] + 5, q[1] + 9]), k.a('#2A1A12', .4)); k.blob(p, k.lin(0, l * .8, 0, -l * .1, c, k.mix(c, '#3E2416', .85))); k.blob([[-w * .24, l * .74], [0, l * .62], [w * .24, l * .74], [0, l * .98]], k.mix(c, pale, .3)); k.circle(0, l * .82, 4.5, '#5A3822'); });
    const swing = .012 * k.osc(t, 6); k.at(0, br, swing, 1.08, () => {
      k.blob([[-60, cy - 270], [-150, cy - 60], [-120, cy + 170], [0, cy + 290], [120, cy + 170], [150, cy - 60], [60, cy - 270]], '#3A2418');
      const antIn = k.seg(t, 40.5, 43.5), AX = 150, AY = cy + 40;
      for (let r = 0; r < rows; r++) { const v = r / (rows - 1), y = cy + 200 - v * 430, wd = 176 * k.sin((v * .8 + .16) * k.PI) ** .7, n = r % 2 ? 5 : 6, own = k.clamp(cl * 1.3 - (1 - v) * .3 + .0), op = 1 - own; // tip closes last
        const order = [...Array(n).keys()].sort((a, b) => k.abs(b - (n - 1) / 2) - k.abs(a - (n - 1) / 2)); order.forEach(i => { const q = n > 1 ? i / (n - 1) * 2 - 1 : 0, x = q * wd * (.8), out = q * (1.35 * op + .32), lift = op * (26 - 40 * k.abs(q)); const jig = own > 0 && own < 1 ? .02 * k.sin(t * 9 + i * 3 + r) : 0; scale(x + q * 26 * op, y - 40 - lift * .4, -out + jig, 96 - 18 * k.abs(q), 104 + 22 * op * k.abs(q), k.mix(['#A8713F', '#B57F4A', '#97633A'][(i + r) % 3], bg, .1), r); });
        // the seeds leave through the open doors
      }
    });
    k.range(5, i => { const s = [6, 9.5, 13, 20, 26][i], u = (t - s) / 7; if (u < 0 || u > 1.1) return; const S = i % 2 ? 1 : -1, x = S * (130 + 260 * u) + 40 * k.sin(u * 8), y = -90 + i * 34 + 460 * u; k.at(x, y, t * 6 * S, 1, () => { k.blob([[0, 0, 1], [30, -16], [78, -6], [74, 14], [24, 10]], k.a('#E3C08A', .92)); k.oval(0, 0, 12, 8, .2, '#4A2E1E'); }); });
    // the ant on the ground, late, with something it refuses to drop
    k.tube([[252, 398], [228, 326], [190, 206], [150, 100], [104, 40]], [15, 13, 11, 8, 6], '#8A5F34'); k.line([[232, 336], [262, 300]], '#8A5F34', 6);
    const P = [[9.8, [1030, 432]], [14, [820, 420]], [22, [430, 392]], [24, [430, 392]], [30, [236, 352]], [34, [200, 240]], [39, [162, 128]], [43.4, [112, 56]]], T = k.clamp(t, 9.8, 43.4); if (t > 9.8 && t < 43.6) { const [x, y] = k.spline(T, P), a = k.keys(T, [[21.5, 3.213], [24.5, 3.33], [28.6, 3.36], [31.6, 4.4, 'soft'], [38, 4.385], [41, 4.1, 'soft']]), w = k.sin(t * 24) * (1 - k.pulse(t, 21.8, 24.1, .3)), z = (1.35 - .3 * k.seg(t, 40, 43)) * (1 - k.seg(t, 42.9, 43.6)); k.at(x - 24 * z * k.sin(a), y + 24 * z * k.cos(a), a, [z, -z], () => { for (const q of [-1, 1]) k.range(3, i => k.line([[-6 + i * 9, 0], [-14 + i * 14 + 4 * w * q, q > 0 ? 14 : 11], [-20 + i * 19 + 7 * w * (i % 2 ? 1 : -1) * q, 24]], '#2A1812', 3.5, { smooth: false })); k.oval(-28, -4, 19, 13, 0, '#4A241A'); k.oval(0, -2, 13, 8, 0, '#4A241A'); k.circle(20, -5, 11, '#4A241A'); k.line([[26, -12], [38, -22 + 3 * w], [46, -18]], '#2A1812', 3); k.at(30, -26, .3 + .08 * w, 1, () => k.blob([[-34, 0], [0, -22], [36, 0], [0, 14]], '#F0DCA2')); }); }
    // knock from inside, all in
    const ey = k.pulse(t, 49, 56, .5); if (ey > 0) { const x = 58, y = 44 + br; k.oval(x, y, 24, 13 * ey, .1, '#1E100C'); for (const q of [-8, 9]) k.circle(x + q, y, 4.6 * ey * k.blink(t, 5), glow); }
    // damp air, the first real sign
    k.range(7, i => { const u = k.loop(t, 13, i / 7), a = k.seg(t, 20, 45) * .3; k.at(-1000 + 2000 * u, 250 + 40 * k.sin(i * 2), 0, 1, () => { g.scale(2.3, .42); k.glow(0, 0, 210, pale, 2 * a * k.sin(u * k.PI)); }); }); k.vignette(deep, .4);
  },
};
