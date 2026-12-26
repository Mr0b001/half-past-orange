export default {
  uk: 'Сьогодні зуби чистять двоє',
  en: 'Tonight there are two sets of teeth to brush',
  draw(g, t, k) { // we are the bathroom mirror
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wall = k.mix(bg2, '#4FA59A', .4);
    k.bg(k.mix(wall, bg, .3), wall); for (let i = -14; i < 15; i++) for (let j = -13; j < 9; j++) if ((i + j) % 2) k.box(i * 86, j * 86, 82, 82, k.a(k.rand(i * 9 + j) > .7 ? pale : deep, .1), 6);
    k.box(-440, -430, 250, 190, k.dark(wall, .3), 10); k.box(-426, -416, 222, 162, k.lin(0, -416, 0, -254, deep, mid), 6); k.moon(-300, -340, 26); k.box(-318, -416, 8, 162, k.dark(wall, .3));
    k.line([[200, -330], [470, -330]], soft, 8); k.blob([[250, -334, 1], [420, -334, 1], [414, -170], [420, -60], [330, -72], [256, -60], [262, -190]], pop); k.blob([[250, -334, 1], [420, -334, 1], [414, -170], [420, -60], [330, -72], [256, -60], [262, -190]], k.grain(k.dark(pop, .4), 300, -200, 460, -60)); k.box(254, -120, 164, 14, pale);
    const br = t < 14 || (t > 27 && t < 40), rub = br ? k.sin(t * 13) : 0, foam = k.seg(t, 3, 13) * (1 - k.seg(t, 49, 51)), give = k.seg(t, 15.5, 18.2), dogOn = t > 18.5 && t < 41, show = k.pulse(t, 41, 48, .5), look = k.keys(t, [[13, 0], [14.5, 1], [26, 1], [27, .1], [36, .1], [37, 1], [40, 1], [41, 0], [51, 0], [52, 1]]), eat = k.pulse(t, 36, 40.5, .3), sneeze = k.pulse(t, 52.5, 53.4, .2);
    const S = k.cast.solia, sx = -205, sy = 10 + 3 * rub;
    // Bruno, chin on the basin, brush in teeth
    const bx = 395, tl = k.keys(t, [[0, .1], [14, .1], [16, -.12], [20, 0], [35, 0], [37, -.2], [40, -.1], [44, .05]]) + (dogOn && t < 36 ? .04 * k.sin(t * 13) : 0) + (eat ? .06 * k.sin(t * 16) : 0) - .3 * sneeze;
    const B = k.beast(bx, 560, 390, { look: k.cast.bruno, pose: 'sit', face: -1, tilt: tl, eyes: k.blink(t, 9) * (1 - .6 * eat - .8 * sneeze), tongue: eat > .3 || t > 55, amb: .12, wag: .5 * k.sin(t * 9) });
    const hd = [bx - .34 * 390, 560 - 1.3 * 390]; k.at(hd[0], hd[1], -tl, [-1, 1], () => { const q = 390 * .25 / .27; const f = k.seg(t, 21, 33) * (1 - k.seg(t, 37, 42) * .8) + .25 * k.seg(t, 53, 53.6); k.range(11, i => { const r = (12 + 15 * k.rand(i)) * f; k.circle(q * (.28 + .27 * k.rand(i + 20)), q * (.2 + .09 * k.rand(i + 40)), r, i % 3 ? '#FFFFFF' : pale); }); });
    // Solia
    k.face(sx, sy, 172, { look: { ...S, top: 'tee', topC: k.mix(glow, pale, .5), shoe: pop }, view: 'front', turn: .85 * look - .1, tilt: .05 * k.osc(t, 4) - .1 * show, eyes: k.blink(t, 1) * (1 - .5 * k.pulse(t, 53, 58, .5)), gaze: [.7 * look, .15 * look], brow: .3 + .5 * look, mouth: show > .3 || t > 53 ? 'open' : foam > .3 ? .3 : .6, amb: .12, wind: .06 * rub });
    const f = (.85 * look - .1) * .34, mx = sx + f * 1.1 * 172, my = sy + .62 * 172; if (show > .3) { k.box(mx - 26, my - 6, 52, 14, '#FFFFFF', 5); k.range(3, i => k.line([[mx - 13 + i * 13, my - 6], [mx - 13 + i * 13, my + 8]], k.a(mid, .4), 2)); k.box(mx - 1, my - 7, 10, 15, '#6B1F2E', 2); }
    k.range(13, i => { const a = i / 13 * k.TAU, r = (11 + 12 * k.rand(i)) * foam * (show > .3 ? .8 : 1); k.circle(mx + k.cos(a) * 44, my + 10 + k.sin(a) * 24, r, i % 3 ? '#FFFFFF' : pale); });
    // her brush
    const tob = (x, y, r, c, hy) => k.at(x, y, r, 1, () => { k.box(-12, -9, 250, 17, c, 8); k.box(-14, -25, 58, 18, pale, 5); k.line([[-4, -24], [-4, -10]], k.a(mid, .4), 2); });
    const away = k.pulse(t, 14, 26.5, .8) + k.pulse(t, 40.6, 49, .5) + k.seg(t, 50, 51), hx = mx - 26 + 24 * rub - 60 * away, hy = my + 8 + 330 * away, hold = (X, Y, an, rot, flip, low = 0, has = true, gr = 1) => { const s = 205, L = 172, gx = X - k.cos(an) * L, gy = Y + k.sin(an) * L, c = k.cos(rot), n = k.sin(rot), f = flip ? -1 : 1; k.hand(gx - .62 * s * c + .13 * s * f * n, gy + low - .62 * s * n - .13 * s * f * c, s, { skin: S.skin, sleeve: k.mix(glow, pale, .5), rot, flip, pose: ['open', 'grip', gr], amb: .12, behind: q => has && k.at(.62 * s, .13 * s, 0, [1, f], () => k.at(0, 0, -rot, 1, () => k.at(k.cos(an) * L, -k.sin(an) * L - low, 0, [-1, 1], () => k.at(0, 0, an, 1, () => tob(0, 0, 0, flip ? '#2F77C4' : pop))))) }); };
    hold(hx, hy, .36 + .3 * away, -1.32 - .03 * rub, false);
    // the second brush crosses over
    { const [nx, ny] = [hd[0] - 172, hd[1] + 72], drop = k.seg(t, 40.5, 43, 'in2'), rb = dogOn ? 14 * k.sin(t * 13) * k.lerp(1, .3, k.seg(t, 35.8, 36.2)) * k.seg(t, 18.5, 18.8) * (1 - k.seg(t, 40.4, 41)) : 0, x = k.lerp(392, nx, give) + rb, y = k.lerp(166, ny, give) - 16 * k.sin(give * k.PI) + 900 * drop, an = k.lerp(1.4, .95, give); if (drop < 1) hold(x, y, an, -1.62, true, 700 * (1 - k.seg(t, 13.9, 15)), true, k.seg(t, 14.9, 15.25)); }
    // basin and tap, reflected
    k.box(k.L, 392, k.W, k.B, k.mix(pale, soft, .2)); k.box(k.L, 392, k.W, k.B, k.grain(k.a(mid, .6), 0, 400, 0, 640)); k.oval(0, 440, 300, 34, 0, k.mix(soft, mid, .3)); k.box(-20, 340, 40, 76, k.mix(soft, pale, .3), 14); const w = k.max(k.seg(t, 0, .5) * (1 - k.seg(t, 4, 4.6)), k.pulse(t, 47, 53, .4)); if (w > 0) k.tube([[0, 404], [3 * k.sin(t * 9), 424], [0, 448]], 15 * w, k.a('#FFFFFF', .9));
    k.box(330, 330, 66, 90, k.a(pale, .55), 10);
    k.range(8, i => { const s = 53 + i * .05, u = (t - s) / 2.4; if (u > 0 && u < 1) k.circle(hd[0] - 160 - 330 * u * k.rand(i, .4, 1), hd[1] + 60 + 300 * u * u - 160 * u * k.rand(i + 9), 9 * (1 - u) + 4, '#FFFFFF'); }); // the sneeze
    k.glow(0, k.T, 900, glow, .5); k.vignette(deep, .4);
  },
};
