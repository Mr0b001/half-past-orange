export default {
  uk: 'Мокрий вузол розуміє тільки зуби',
  en: 'A wet knot only listens to teeth',
  draw(g, t, k) { // macro: one shoe, one knot, one owner losing his dignity
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, skin = '#DDA883', leather = '#8E4A32', slv = '#3E6F8A';
    const at = (p, s, rot, flip, [lx, ly]) => { ly *= flip ? -1 : 1; const c = k.cos(rot), n = k.sin(rot); return [p[0] - s * (lx * c - ly * n), p[1] - s * (lx * n + ly * c)]; };
    const pan = 1500 * k.seg(t, 51, 55, 'soft') + k.settle(t, 54.8, 10, 1.2, 3), S = k.tall ? 1.02 : 1.06, tug = [36.6, 39.2, 41.6].reduce((a, s, i) => a + k.pulse(t, s, s + 1.5, .5) * (.55 + .22 * i), 0) * (t < 43.2 ? 1 : 0);
    k.bg(k.mix(bg, mid, .3));
    k.at(0, -20, 0, S, () => k.at(-pan, 0, 0, 1, () => {
      // wet floorboards
      k.range(24, i => { const y = -1200 + i * 118; k.box(-1400, y, 4600, 114, k.mix(bg, i % 3 ? mid : bg2, .35 + .12 * (i % 2)), 2); k.box(-1400, y, 4600, 5, k.a(pale, .14)); k.range(3, j => k.line([[-1300 + j * 1500 + k.rand(i + j * 9) * 700, y + 50], [-1000 + j * 1500 + k.rand(i + j * 9) * 700, y + 42], [-640 + j * 1500 + k.rand(i + j * 9) * 700, y + 62]], k.a(deep, .22), 3)); });
      k.oval(110, 470, 660, 190, 0, k.a(pale, .22)); k.oval(1560, 440, 620, 180, 0, k.a(pale, .22)); k.oval(-60, 455, 300, 60, 0, k.a(pale, .16));
      const strand = (p, w) => { k.tube(p, w + 8, k.dark(leather, .58)); k.tube(p, w, '#E6DEC8'); k.line(p, k.a(pop, .75), w * .3, { dash: [w * .5, w * .75], cap: 'butt' }); };
      const shoe = (sx, T, O, eL, eR, lift, seed) => k.at(sx, 0, sx ? .05 : -.03, 1, () => {
        const out = [[0, -760], [250, -690], [385, -430], [400, -120], [352, 190], [372, 480], [330, 760], [-330, 760], [-372, 480], [-352, 190], [-400, -120], [-385, -430], [-250, -690]];
        k.at(26, 34, 0, 1.03, () => k.blob(out, k.a(deep, .5))); k.at(0, 0, 0, 1.075, () => { k.blob(out, k.dark(leather, .62)); k.blob(out.map(p => [p[0] * .985, p[1] * .985]), '#C9A77C'); }); k.at(0, 0, 0, 1.03, () => k.blob(out, null, k.dark('#C9A77C', .35), 4));
        k.blob(out, k.lin(-380, 0, 380, 0, k.light(leather, .12), leather, k.dark(leather, .18))); k.blob(out, k.grain(k.dark(leather, .5), 60, -300, 460, 200));
        k.line([[-330, -330], [-190, -440], [0, -470], [190, -440], [330, -330]], k.dark(leather, .4), 7); k.line([[-330, -350], [-190, -462], [0, -492], [190, -462], [330, -350]], k.a('#E0B58A', .8), 4, { dash: [13, 10] });
        k.blob([[-270, -600], [-190, -650], [-130, -600], [-220, -500], [-300, -480]], k.a(pale, .28)); k.blob([[-370, -160], [-340, -260], [-318, -150], [-326, 60], [-352, 20]], k.a(pale, .18));
        k.blob([[-78, -395, 1], [78, -395, 1], [118, 0], [150, 420], [-150, 420], [-118, 0]], k.dark(leather, .34)); k.blob([[-78, -395, 1], [78, -395, 1], [118, 0], [150, 420], [-150, 420], [-118, 0]], k.grain(k.dark(leather, .66), -30, -120, 120, 300)); // tongue
        for (const s of [-1, 1]) { const f = [[s * 70, -412, 1], [s * 215, -360], [s * 280, -60], [s * 262, 260], [s * 292, 480, 1], [s * 146, 480, 1], [s * 112, 60]]; k.blob(f, s < 0 ? k.light(leather, .07) : k.dark(leather, .06)); k.line([[s * 92, -392], [s * 134, 60], [s * 166, 470]], k.a('#E0B58A', .8), 4, { dash: [13, 10] }); k.range(5, i => { const y = -318 + i * 98, x = s * (122 + i * 9); k.circle(x, y, 21, k.mix(soft, pale, .3)); k.circle(x, y, 21, k.grain(deep, x - 5, y - 8, x + 18, y + 22)); k.circle(x, y, 10, k.dark(leather, .7)); }); }
        k.range(3, i => { const y = -318 + i * 98, a = 122 + i * 9, b = a + 9; strand([[a, y], [0, y + 54], [-b, y + 98]], 24); strand([[-a, y], [0, y + 44], [b, y + 98]], 24); });
        k.range(26, i => { const x = (k.rand(i + seed) - .5) * 620, y = -580 + 960 * k.rand(i + seed + 40); if (k.abs(x) < 165 && y > -420) return; const r = 5 + 10 * k.rand(i + seed + 80); k.oval(x + 2, y + 3, r, r * 1.15, 0, k.a(k.dark(leather, .6), .6)); k.oval(x, y, r, r * 1.15, 0, k.a(soft, .5)); k.circle(x - r * .3, y - r * .4, r * .28, k.a('#FFFFFF', .9)); });
        // trouser cuff and sock
        k.blob([[-142, 400], [0, 372], [142, 400], [170, 620], [-170, 620]], pop); k.range(5, i => k.line([[-120 + i * 60, 388], [-132 + i * 66, 600]], k.dark(pop, .25), 6)); k.blob([[-300, 560], [-120, 500], [130, 505], [305, 565], [380, 1300, 1], [-380, 1300, 1]], '#35507A'); k.blob([[-300, 560], [-120, 500], [130, 505], [305, 565], [380, 1300, 1], [-380, 1300, 1]], k.grain(k.dark('#35507A', .45), -60, 540, 260, 900));
        // the knot
        const R = k.lerp(78, 50, T), W = k.lerp(29, 24, T), ky = 56 - lift[1], kx = lift[0], mixP = (a, b) => a.map((p, i) => [k.lerp(p[0], b[i][0], O), k.lerp(p[1], b[i][1], O)]), K = (a, b) => [kx + a * R, ky + b * R];
        const s2 = mixP([[158, 74], [104, 20], K(.75, -.7), K(-.55, -.55), K(-.95, .25), K(-.1, .8), K(.95, .5), [eR[0] * .6 + 20, eR[1] * .55 + 40], eR], [[158, 74], [120, 40], [84, 70], [96, 130], [140, 150], [190, 175], [240, 190], [290, 240], [330, 330]]);
        const s1 = mixP([[-158, 74], [-104, 20], K(-.75, -.65), K(.4, -.85), K(1, -.1), K(.35, .72), K(-.9, .6), [eL[0] * .6 - 20, eL[1] * .55 + 40], eL], [[-158, 74], [-110, 48], [-60, 90], [-70, 140], [-110, 130], [-170, 150], [-220, 210], [-250, 290], [-330, 340]]);
        k.oval(kx + 8, ky + 16, R * 1.35 * (1 - .4 * O), R * 1.1 * (1 - .5 * O), 0, k.a(k.dark(leather, .75), .6 * (1 - O))); strand(s2, W); strand(s1, W); if (O < .5) { strand([K(-.72, -.5), K(-.12, .05), K(.6, .62)], W * 1.1 * (1 - O * 2) + .1); }
        for (const [e, q] of [[s1, .5], [s2, -.5]]) { const [x, y] = e[8], [a, b] = e[7]; k.at(x, y, k.atan2(y - b, x - a), 1, () => { k.box(-6, -13, 46, 26, k.mix(soft, mid, .3), 7); k.box(-6, 0, 46, 13, k.a(deep, .35), 5); }); }
        return 0;
      });
      // hands: pick, slip, pick, slip, then pull the wrong way
      const pull = k.seg(t, 14, 17.6, 'in2') * (1 - k.seg(t, 18.6, 19.2)), hold = k.seg(t, 13, 13.8) * (1 - k.seg(t, 18.5, 19));
      const hx = k.keys(t, [[0, 760], [2.2, 62], [3.4, 62], [4.5, 78, 'in'], [4.85, 235, 'soft'], [6.3, 60], [7.2, 60], [8.5, 84, 'in'], [8.92, 285, 'soft'], [10.4, 250]]), hy = 78 + 40 * k.pulse(t, 4.5, 6.2, .5) + 60 * k.pulse(t, 8.5, 10.4, .6);
      const E = 252 + 78 * pull, ey = 238 - 40 * pull, T = .25 * k.seg(t, 4, 4.6) + .75 * k.seg(t, 14.2, 17.6, 'in2'), open = k.keys(t, [[43.2, 0], [43.7, .55, 'out'], [46.5, 1, 'soft']]);
      const go = k.seg(t, 12, 13.6), gone = k.seg(t, 18.8, 20.6, 'in2'), shiver = (pull > .1 && pull < 1 ? 1 : 0) * k.sin(t * 38) * 2.4 + (t > 3.6 && t < 4.5 || t > 7.5 && t < 8.5 ? k.sin(t * 41) * 2 : 0);
      const wait = k.settle(t, 28.7, 14, 3, 3), lf = [-46 * tug, 34 * tug + 12 * k.seg(t, 25, 28.4) * (1 - k.seg(t, 28.58, 28.72))];
      const loose = [-330 + 40 * k.settle(t, 18.6, 1, 1.4, 3), 330 - 40 * k.settle(t, 18.6, 1, 1.5, 3)];
      const lg = k.seg(t, 18.6, 18.95, 'out2'), eL = k.lerp([-E, ey], [loose[0] + 30, 236], lg), eR = k.lerp([E, ey], [loose[1] - 30, 244], lg);
      shoe(1500, .9, 0, [-262, 250], [274, 236], [0, 0], 500); shoe(0, T, open, eL, eR, lf, 0);
      // water wrung out of the knot
      k.range(9, i => { const s0 = 14.8 + i * .38, u = (t - s0) / 1.7; if (u < 0 || u > 1 || t > 20) return; const a = (k.rand(i + 3) - .5) * 150, gr = k.min(1, u * 4), f = k.max(0, u - .25) / .75; k.oval(a * (1 + f * .4), 100 + 420 * f * f, 11 * gr, (12 + 12 * f) * gr, 0, pale); k.circle(a * (1 + f * .4) - 3, 96 + 420 * f * f, 3 * gr, '#FFFFFF'); });
      if (t < 21) for (const s of [-1, 1]) { const px = s * (k.lerp(hx, E - 16, go) + 620 * gone) + shiver, py = k.lerp(hy, ey - 6, go) + 260 * gone, rot = s < 0 ? -.55 - .12 * pull : k.PI + .5 + .12 * pull, sz = 330; const [wx, wy] = at([px, py], sz, rot, s > 0, [.68, .215]); const c = .4 * k.pulse(t, 10.6, 13.6, .7); k.hand(wx, wy, sz, { skin, sleeve: slv, rot, flip: s > 0, pose: ['pinch', 'open', c] }); }
      // the fork has an idea
      const fk = (u, wob, dx, dy) => { const s = 290, rot = -1.22, [wx, wy] = at([k.lerp(980, 30, u) + dx, k.lerp(560, 74, u) + dy], s, rot + wob, false, [.62, .13 - 1.5]); { const r = rot + wob; k.tube([[wx - .9 * s * k.cos(r), wy - .9 * s * k.sin(r)], [wx - 3.4 * s * k.cos(r), wy - 3.4 * s * k.sin(r)]], [.5 * s, .6 * s], k.mix(slv, k.ambC, k.amb * .8)); } k.hand(wx, wy, s, { skin, sleeve: slv, rot: rot + wob, pose: 'grip', behind: q => { const [x, y] = q.grip; k.tube([[x, y + 190], [x, y + 60], [x, y - 150], [x, y - 225]], [34, 30, 17, 22], k.mix(soft, pale, .35)); k.blob([[x - 14, y - 215], [x - 44, y - 268], [x - 42, y - 325, 1], [x + 42, y - 325, 1], [x + 44, y - 268], [x + 14, y - 215]], k.mix(soft, pale, .35)); k.range(4, i => k.tube([[x - 36 + i * 24, y - 318], [x - 36 + i * 24, y - 380], [x - 34 + i * 22.6, y - 436]], [13, 11, 5], k.mix(soft, pale, .35 + (i ? 0 : .3)))); k.line([[x - 5, y + 170], [x - 5, y - 200]], k.a('#FFFFFF', .7), 5); k.line([[x + 38, y - 270], [x + 36, y - 320]], k.a(deep, .4), 5); } }); };
      if (t > 21.5 && t < 32.5) { const u = k.spline(t, [[21.5, 0], [23, .5], [24.4, 1], [28.5, 1], [28.75, .83], [29.6, .86], [32.4, -.1]]), pry = k.seg(t, 25, 28.4, 'in2') * (t < 28.55 ? 1 : k.max(0, 1 - (t - 28.55) * 9)); fk(u, .2 * pry + k.settle(t, 28.6, -.14, 3.2, 2.4), 26 * pry, 10 * pry); }
      // teeth
      if (t > 32 && t < 50) { const u = k.seg(t, 32.6, 35.6, 'soft'), out = k.seg(t, 45.2, 49.4, 'in2'), r = 235, back = 46 * tug + k.keys(t, [[43.2, 0], [43.45, 120, 'out'], [45, 90]]), tl = .42 - .1 * tug - .16 * k.seg(t, 43.2, 44), mx = k.lerp(-1050, -8, u) - back - 1050 * out + lf[0], my = k.lerp(-190, 60, u) - back * .75 - lf[1] - 160 * out, c = k.cos(tl), n = k.sin(tl), lx = .93 * r, ly = .6 * r, ba = k.seg(t, 35.1, 35.45) * (1 - k.seg(t, 43.2, 43.42)), bite = ba > 0, bx = k.lerp(lf[0], mx, ba), by = k.lerp(56 - lf[1], my, ba);
        const fx = mx - (lx * c - ly * n), fy = my - (lx * n + ly * c); if (bite) k.tube([[lf[0], 56 - lf[1]], [(lf[0] + bx) / 2, (56 - lf[1] + by) / 2 + 8 * (1 - k.min(1, tug * 2))], [bx, by]], 24 * ba, '#E6DEC8');
        k.poly([[fx - 800, fy + 790], [fx + 350, fy + 790], [fx + 400, fy + 1600], [fx - 800, fy + 1600]], k.mix(k.dark(slv, .25), k.ambC, k.amb * .8)); k.face(fx, fy, r, { look: { skin, hair: '#4A2E22', style: 'mop', stache: 0, topC: slv }, tilt: tl, view: 'side', brow: k.lerp(-1.3, 1, k.seg(t, 43.2, 43.8)), eyes: k.lerp(k.blink(t), .62 - .5 * k.min(1, tug * 1.2), ba), gaze: [.7, k.lerp(.5, .9, t < 36 ? 1 : ba)], mouth: k.lerp(t < 40 ? k.lerp(.1, -.5, u) : .95, -.7, ba) });
        if (bite) k.at(mx, my, tl, [k.lerp(.7, 1, ba), ba], () => { k.blob([[-74, -30], [-20, -40], [16, -26], [18, 24], [-18, 38], [-70, 26]], '#7A2B35'); k.box(-52, -28, 30, 25, '#FBF7F0', 6); k.box(-21, -29, 32, 27, '#FBF7F0', 6); k.box(-50, 4, 26, 21, '#F1EBDF', 6); k.box(-23, 4, 28, 21, '#F1EBDF', 6); k.line([[-74, -30], [-20, -41], [18, -26]], k.mix(skin, '#A03A40', .5), 9); k.line([[-70, 27], [-18, 39], [18, 25]], k.mix(skin, '#A03A40', .5), 9); });
        if (tug > .1) k.range(3, i => k.line([[fx + 120 + i * 24, fy - 250 - i * 6], [fx + 128 + i * 27, fy - 290 - i * 8 - 20 * tug]], k.a(pale, .7 * tug), 6)); }
      // the other shoe: one last drop, and the fork comes back to think it over
      if (t > 55) { const u = (t - 56) / 1.8, gr = k.seg(t, 55, 56), f = k.max(0, u); if (u < 1) k.oval(1500, 118 + 330 * f * f, 12 * gr, (13 + 10 * f) * gr, 0, pale); k.at(1500, 0, 0, 1, () => fk(k.lerp(.0, .72, k.seg(t, 55.6, 58.2, 'out2')), .02 * k.osc(t, 2.2), 0, 0)); }
    }));
    k.vignette(deep, .5);
  },
};
