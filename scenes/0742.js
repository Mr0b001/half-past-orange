export default {
  uk: 'Чотирнадцятий ніколи не чекає. Майже',
  en: 'The number 14 never waits. Almost never',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 300, z = k.tall ? .72 : 1, LL = k.tall ? -580 : k.L, RR = k.tall ? 860 : k.R, WW = RR - LL;
    const d = k.spline(t, [[0, 0], [8, 2900], [20, 7600], [30, 11300], [36, 13300], [44, 15700], [49, 17500], [54, 19700], [60, 23000]]); // camera travel
    const gap = k.spline(t, [[0, 250], [8, 330], [20, 640], [28, 700], [36, 430], [44, 190], [49, 60], [60, 20]]); // tram distance
    k.bg(k.mix(bg2, pale, .3), bg2, bg); if (k.tall) { k.cloud(-230 + t * 2, -820, 400, k.mix(pale, bg, .2), k.mix(mid, bg, .5)); k.cloud(300 + t * 1.4, -540, 260, k.mix(pale, bg, .2), k.mix(mid, bg, .5)); } k.circle(330 - t * .8, -120, 92, pale); k.glow(330, -120, 460, glow, .75);
    k.at(k.tall ? -95 : 0, k.tall ? 90 : 0, 0, z, () => {
    const strip = (sp, w, f) => { const o = d * sp, a = k.floor((LL + o) / w) - 1, b = k.floor((RR + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
    strip(.05, 150, (x, r) => { const h = 150 + r * 190; k.box(x, 140 - h, 152, h + 300, k.mix(bg, mid, .28)); if (r > .6) k.poly([[x, 140 - h], [x + 76, 70 - h], [x + 152, 140 - h]], k.mix(bg, mid, .28)); });
    strip(.16, 260, (x, r, i) => { const h = 270 + r * 210, c = k.mix(bg, mid, .62 + .2 * (i % 2)); k.box(x, Y - h - 60, 250, h + 100, c); k.box(x, Y - h - 60, 250, h + 100, k.grain(k.a(deep, .35), x + 60, Y - h, x + 330, Y)); for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) k.box(x + 32 + a * 70, Y - h - 20 + b * 88, 40, 56, k.rand(i * 31 + a * 5 + b) > .72 ? glow : k.mix(c, deep, .3), 4); });
    k.box(LL, Y - 40, WW, 60, k.mix(mid, deep, .25)); k.box(LL, Y - 6, WW, k.B / z - Y + 10, k.mix(mid, deep, .55)); k.box(LL, Y + 26, WW, 7, soft); k.box(LL, Y + 86, WW, 9, soft); if (k.tall) for (let j = 0; j < 3; j++) { const y = Y + 250 + j * 190; k.box(LL, y, WW, 9 + j * 3, k.a(soft, .6)); k.box(LL, y + 70 + j * 12, WW, 11 + j * 3, k.a(soft, .6)); const o = d * (1.15 + j * .14), w = 210 + j * 50, a = k.floor((LL + o) / w) - 1; for (let i = a; i * w - o < RR; i++) k.box(i * w - o, y - 34, 70 + j * 16, 150 + j * 18, k.a(deep, .16), 8); }
    strip(1, 330, x => k.box(x, Y + 54, 150, 8, k.a(soft, .3), 4)); k.line([[LL, -322], [RR, -322]], deep, 3, { smooth: false });
    strip(.55, 900, x => { k.line([[x, Y - 10], [x, -345]], deep, 10); k.line([[x, -335], [x + 110, -322]], deep, 6); });
    // tram 14
    const X = -120 + gap, sway = k.osc(t, 1.7) * 2, body = k.mix(pop, pale, .06);
    k.shadow(X + 460, Y + 36, 520, 20); k.at(X, sway, 0, 1, () => {
      k.line([[430, -262], [380, -292], [440, -322 - sway]], deep, 6, { smooth: false }); k.box(0, -262, 960, 505, body, 34); k.box(0, -262, 960, 505, k.grain(k.a(deep, .5), 300, -120, 260, 330), 34); k.box(0, 96, 960, 26, pale); k.box(18, -286, 900, 30, k.dark(body, .25), 12);
      for (let i = 0; i < 6; i++) { const x = 138 + i * 138; k.box(x, -196, 112, 220, k.mix(glow, pale, .25), 12); k.clip([[x, -196], [x + 112, -196], [x + 112, 24], [x, 24]], () => { if (i % 5 !== 3) k.person(x + 52, 210 + k.osc(t, 1.7, i * .13) * 3, 330 + 40 * k.rand(i), { look: { topC: [mid, deep, '#D9A227', '#7D8FA8', '#A8506A', mid][i], style: ['short', 'bob', 'bun', 'curly', 'long', 'mop'][i], hat: i === 2 ? 'brim' : 0, hatC: deep }, face: i % 2 ? 1 : -1, hands: [[.12, -.98], null], amb: .15 }); }); }
      k.box(20, -200, 96, 440, k.dark(body, .35), 10); k.box(32, -186, 72, 200, k.mix(glow, pale, .25), 8); k.box(6, 236, 110, 16, deep, 4); k.circle(66, -232, 25, pale); k.text('14', 66, -230, 34, deep, { weight: 800 }); k.circle(24, 178, 11, t > 27 && t < 47 ? '#FF4B4B' : k.dark(pop, .3)); if (t > 27 && t < 47) k.glow(24, 178, 60, '#FF4B4B', .7);
      for (const x of [170, 320, 660, 810]) { k.circle(x, 262, 40, deep); k.circle(x, 262, 16, mid); k.at(x, 262, d / 40, 1, () => k.line([[-26, 0], [26, 0]], mid, 6)); }
    });
    // the man who overslept
    const on = k.seg(t, 48.2, 49.6), look = { skin: '#E0A57F', hair: '#3A2622', style: 'mop', top: 'longcoat', topC: '#3D4A6B', botC: '#C9BBA4', shoe: '#6B3B2E', scarf: '#F2D16B' };
    const px = -330 + 25 * k.wob(t, 1, .25), jx = k.lerp(px, X + 58, on), jy = Y + 44 - 72 * on - k.sin(on * k.PI) * 90; if (on < 1) k.shadow(jx, Y + 48, 70, 10);
    const p = on < .02 ? k.person(px, Y + 44, 400, { look, pose: 'run', dist: d * .42, mouth: 'open', brow: .8, wind: 1.1, tilt: -.1 }) : k.person(jx, jy, 400, { look, feet: [[k.lerp(.2, .03, on), -.06 * k.sin(on * 3.1)], [k.lerp(-.3, -.03, on), -.12 * k.sin(on * 3.1)]], hands: [[k.lerp(.3, .13, on), -.88], [k.lerp(-.2, -.24 + .03 * k.osc(t, .8), on), k.lerp(-.6, -.95, k.seg(t, 51, 53))]], wind: 1.15 + .15 * k.osc(t, .5), mouth: 'open', lean: -.08 * on, tilt: -.12 });
    if (on < .02) { const [x, y] = p.hands[1]; k.at(x, y + 6, .3 * k.osc(t, .55), 1, () => { k.box(-46, 0, 92, 62, '#7A4630', 8); k.line([[-16, 0], [0, -10], [16, 0]], '#7A4630', 7); }); }
    k.range(9, i => { const s = 6 + i * 3.1, u = t - s; if (u < 0 || u > 4) return; k.at(px - 40 - u * 330, Y - 150 - 210 * u + 95 * u * u + 26 * k.sin(u * 4 + i), u * 2.2 + i, [1, k.cos(u * 5 + i)], () => { k.box(-26, -34, 52, 68, pale, 3); for (const y of [-18, -6, 6]) k.line([[-15, y], [15, y]], k.a(mid, .6), 4); }); });
    strip(2.1, 2600, x => { k.box(x + 1240, k.T / z - 300, 46, k.H / z + 600, k.a(deep, .9)); }); }); k.vignette(mid, .3);
  },
};
