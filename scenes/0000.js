export default {
  uk: 'Двір має власний місяць. Їстівний',
  en: 'The courtyard keeps a moon of its own. Edible',
  draw(g, t, k) { // the moon needs forty seconds to hide behind an orange
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(deep, bg, bg2); k.stars({ n: 70, y1: 100 });
    const ox = 70, sw = .02 * k.osc(t, 5) + k.settle(t, 48.3, .13, .6, .5); g.save(); g.translate(-30, 40); g.scale(1.2, 1.2);
    const OY = -86, ORr = 74;
    const mx = k.spline(t, [[0, -330], [14, -210], [28, -70], [37, 40], [40.5, ox], [44, 100], [60, 268]]), my = OY + 4 + .0011 * (mx - ox) ** 2, near = k.clamp(1 - k.abs(mx - ox) / 34), ecl = k.E.soft(near);
    k.moon(mx, my, 66); k.glow(mx, my, 560, k.mix(pale, soft, .5), .36 * (1 - .6 * ecl));
    // three walls of the yard, moonlight on the left one
    const win = (x, y, w, h, i) => { const off = k.rand(i, 4, 56), on = k.rand(i + 70) > .62, home = k.rand(i + 200) > .86, l = on ? 1 - k.seg(t, off, off + .5) : home ? k.seg(t, off, off + .4) : 0; k.box(x - 5, y - 5, w + 10, h + 10, k.mix(bg2, mid, .4), 3); k.box(x, y, w, h, k.mix(k.dark(bg, .25), k.mix(glow, pop, k.rand(i + 9) * .35), l * .92)); k.box(x + w / 2 - 2, y, 4, h, k.mix(bg2, deep, .3)); k.box(x - 9, y + h + 5, w + 18, 7, k.mix(bg2, mid, .55)); if (l > .02) k.glow(x + w / 2, y + h / 2, 90, glow, .28 * l); };
    const wall = (x, w, top, c) => { k.box(x, top, w, 1700, c); k.box(x - 14, top - 16, w + 28, 22, k.mix(c, mid, .35)); };
    const A = k.mix(bg, bg2, .75), Bc = k.mix(bg, bg2, .35);
    wall(k.L - 10, -330 - k.L, -400, A); k.poly([[-320, -400], [-230, -330], [-230, 420], [-320, 470]], k.dark(A, .3)); wall(400, k.R, -300, Bc); k.box(400, -300, k.R, 900, k.grain(k.a(deep, .85), 420, -200, 900, 200));
    for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { win(-402 - i * 138, -350 + j * 160, 52, 84, i * 9 + j); if (j) win(452 + i * 138, -410 + j * 160, 52, 84, 100 + i * 9 + j); }
    // garden wall with Kefir
    k.box(-240, 235, 640, 180, k.mix(bg2, mid, .22)); k.box(-240, 235, 640, 180, k.grain(k.a(deep, .8), 0, 250, 40, 430)); k.box(-250, 222, 650, 18, k.mix(mid, soft, .25), 5); k.range(16, i => k.box(-226 + (i % 8) * 82 + (i > 7 ? 38 : 0), 262 + (i > 7 ? 52 : 0), 52, 7, k.a(mid, .5), 3));
    const kd = k.spline(t, [[3, 0], [7, 120], [12, 300], [15.6, 400], [16.6, 412]]), kx = 500 - kd, cs = 100, dn = k.pulse(t, 16.7, 17.5, .35), sit = k.seg(t, 16.7, 17.5), st = 1 - .06 * k.pulse(t, 16.65, 17.6, .4) + k.settle(t, 17.5, .025, 3, 2);
    const stare = k.seg(t, 18, 19.4) * (1 - k.pulse(t, 25, 28.5, .5)), lf = k.clamp((t - 48.5) / 6.5), hop = t > 55 ? k.settle(t, 55, .18, 2, 3) : 0;
    let cat; k.clip([[k.L, -300], [401, -300], [401, 500], [k.L, 500]], () => k.at(kx, 222, 0, [2 - st, st], () => { cat = k.beast(0, 0, cs, { look: k.cast.kefir, pose: t < 16.7 ? 'walk' : 'stand', to: t < 16.7 ? 'stand' : 'sit', u: t < 16.7 ? k.seg(t, 16.2, 16.65) : sit, dist: kd, face: -1, headY: -.05 * dn, tilt: sit * (-.42 * stare - .16 * ecl + .5 * k.pulse(t, 49.5, 55, .8) * (lf - .35) + hop), eyes: t > 38 && t < 43.5 ? 1.25 : k.blink(t, 7), amb: .22 - .1 * ecl }); }));
    // ground
    k.box(k.L, 400, k.W, k.B, k.mix(deep, bg, .6)); k.oval(-10, 470, 560, 70, 0, k.a(mid, .3)); k.range(60, i => { const x = k.rand(i, k.L, k.R), y = k.rand(i + 80, 410, k.min(k.B, 700)); k.line([[x, y], [x + 4 + 3 * k.wob(t, i, .7), y - 16 - 10 * k.rand(i + 3)]], k.a(mid, .5), 3); });
    // the tree
    const bark = k.mix(deep, '#3A2A2E', .4);
    k.shadow(-60, 452, 260, 26); k.tube([[-80, 455], [-70, 300], [-110, 130], [-60, -20], [-90, -200]], [74, 50, 44, 34, 10], bark); k.tube([[-96, 150], [-200, 20], [-300, -40]], [30, 20, 6], bark); k.tube([[-70, 30], [20, -120], [60, -175], [150, -200]], [28, 17, 10, 4], bark); k.tube([[-66, -10], [-170, -170], [-190, -260]], [24, 14, 5], bark);
    k.range(7, i => k.line([[-84 + i * 5, 430 - i * 20], [-76 + i * 3, 330 - i * 16], [-88 - i, 250 - i * 14]], k.a(mid, .35), 3));
    const leaf = (x, y, a, i) => k.at(x + 5 * k.wob(t, i % 9, .5), y + 3 * k.wob(t, i % 7 + 20, .5), a, 1, () => { k.blob([[0, 0, 1], [20, -15], [50, 0, 1], [20, 13]], [k.mix(deep, '#1F5A4C', .5), k.mix(deep, '#2C7A60', .6), k.mix(mid, '#3E9A78', .4)][i % 3]); });
    [[-250, -60, 120], [-190, -240, 130], [-60, -270, 120], [170, -250, 78], [-160, -110, 100], [-310, -10, 60]].forEach(([x, y, r], q) => k.range(34, i => { const a = k.rand(q * 50 + i) * k.TAU, d = r * k.rand(q * 50 + i + 900) ** .5; leaf(x + k.cos(a) * d, y + k.sin(a) * d * .75, k.rand(q * 50 + i + 400) * 6.3, q * 50 + i); }));
    // the eclipse: the yard goes dark, the orange wears the light
    k.box(k.L, k.T, k.W, k.H, k.a(deep, .4 * ecl));
    k.glow(ox, OY, 250, pale, .95 * ecl); k.range(18, i => { const a = i / 18 * k.TAU + .1 * k.sin(t * .6 + i), r = 104 + 34 * k.rand(i) + 6 * k.wob(t, i, 1.5); k.poly([[ox + k.cos(a - .05) * 78, OY + k.sin(a - .05) * 78], [ox + k.cos(a) * r * 1.25, OY + k.sin(a) * r * 1.25], [ox + k.cos(a + .05) * 78, OY + k.sin(a + .05) * 78]], k.a(pale, .3 * ecl)); });
    k.at(ox, -170, sw, 1, () => { k.line([[0, -4], [-3, 6], [0, 16]], bark, 7); k.orange(0, 84, ORr); k.circle(0, 84, ORr + 1, null, k.a(pale, .9 * ecl), 4); k.glow(0, 84, 170, k.ORANGE, .22); });
    leaf(ox - 6, -165, 2.5, 1); leaf(ox + 4, -168, .5, 2);
    
    if (t > 48.2) { const [hx, hy] = [88 - 34, 222 - cs * 1.5], u = lf, x = k.lerp(150, hx, k.E.soft(u)) + 64 * k.sin(u * 13) * (1 - u) * k.min(1, u * 5), y = k.lerp(-196, hy, u), a = t > 55 ? .1 + hop * 1.6 : 1.1 * k.cos(u * 13) * (1 - u) + .1; k.at(x, y + (t > 55 ? 2 : 0), a, 1, () => { k.blob([[-25, 0, 1], [-5, -15], [25, 0, 1], [-5, 13]], k.mix(mid, '#3E9A78', .4)); k.line([[-32, 1], [18, 0]], k.a(deep, .5), 2); }); }
    g.restore(); k.vignette(deep, .55);
  },
};
