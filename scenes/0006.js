export default {
  uk: 'Ліфт не працює, тож видно кожен її поверх',
  en: 'The lift is broken, so every floor gets to see her',
  draw(g, t, k) { // the stairwell is glass, the light has a timer
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, FH = 230, W = 150;
    // side view and three-quarter view melt into each other while somebody turns
    const path = k.spline(t, [[0, 0], [6, 1.5], [14, 4], [21, 6.1], [26, 7], [34, 7], [38, 7.6], [48, 10.6], [54, 12], [60, 12]]), H = u => 380 - u * FH / 2, camT = k.spline(t, [[0, 0], [8, 1.3], [26, 6.4], [34, 6.6], [52, 10.1], [60, 10.2]]), cam = camT * FH / 2;
    k.bg(deep, bg, k.mix(bg2, mid, .2)); k.stars({ n: 80 }); k.moon(k.tall ? -300 : -700, (k.tall ? -760 : -330) + cam * .06, 46);
    k.range(12, i => { const x = -1200 + i * 210, h = 120 + 170 * k.rand(i); k.box(x, 330 - h + cam * .3, 200, 1400, k.mix(deep, bg2, .5)); });
    k.at(0, cam * 1.55 - 250, 0, 1.55, () => {
      const top = 380 - 6.62 * FH, c = k.mix(bg2, mid, .12); k.box(-480, top, 960, 2600, c); k.box(-480, top, 960, 2600, k.speck(k.a(deep, .3), .15)); k.box(-480, top, 960, 2600, k.grain(k.a(deep, .75), 260, 0, 620, 60)); k.box(-500, top - 20, 1000, 34, k.mix(mid, soft, .2)); k.box(-330, top - 90, 120, 74, k.mix(deep, mid, .3)); k.line([[300, top - 14], [300, top - 170]], deep, 6); k.line([[262, top - 150], [338, top - 130]], deep, 5); k.line([[270, top - 115], [330, top - 100]], deep, 5);
      // flats left and right, each busy with its own midnight
      for (let f = -2; f < 7; f++) for (const s of [-1, 1]) for (let j = 0; j < 2; j++) {
        const id = (f + 3) * 4 + j + (s > 0 ? 2 : 0), x = s * (226 + j * 128) - 47, y = 380 - f * FH - 178, on = k.rand(id) > .5, home = f === 6 && s > 0; let l = on ? 1 - k.seg(t, k.rand(id + 60, 8, 70), k.rand(id + 60, 8, 70) + .4) : 0; if (home) l = k.seg(t, 56, 56.4);
        const pass = Math.exp(-((path / 2 - f - .3) ** 2) * 3), peek = !on && k.rand(id + 9) > .55 ? .35 * pass : 0, col = k.mix(k.dark(bg, .3), k.mix(glow, k.pick([pop, soft, glow, glow], id), .22), k.max(l * .9, peek));
        k.box(x - 7, y - 7, 108, 134, k.mix(c, soft, .22), 4); k.box(x, y, 94, 120, col); if (l > .3) k.glow(x + 47, y + 60, 130, glow, .22 * l);
        k.clip([[x, y], [x + 94, y], [x + 94, y + 120], [x, y + 120]], () => { const q = id % 6, d = k.mix(deep, bg, .3); const vis = k.clamp(k.max(l * 3 - .2, peek * 6)); if (vis > 0) k.alpha(vis, () => { if (q === 0) k.person(x + 46 + 14 * k.osc(t, 6, k.rand(id)), y + 210, 190, { look: { topC: d, hair: d, skin: d }, face: k.osc(t, 6, k.rand(id) + .25) > 0 ? 1 : -1, amb: 0 }); if (q === 1) { k.box(x + 10, y + 84, 40, 40, d); k.blob([[x + 30, y + 90, 1], [x + 6, y + 50], [x + 24, y + 26], [x + 44, y + 44], [x + 54, y + 60]], d); } if (q === 2) { k.poly([[x, y], [x + 40, y], [x + 24, y + 120], [x, y + 120]], k.a(pop, .5)); k.poly([[x + 94, y], [x + 58, y], [x + 72, y + 120], [x + 94, y + 120]], k.a(pop, .5)); } if (q === 3) { k.line([[x + 47, y], [x + 47, y + 34]], d, 4); k.oval(x + 47, y + 42, 22, 12, 0, d); } if (q === 4) k.beast(x + 46, y + 120, 48, { color: d, pose: 'sit', face: s, amb: 0 }); if (q === 5) { k.box(x + 8, y + 40, 78, 7, d); k.range(6, i => k.box(x + 14 + i * 12, y + 14 + 6 * k.rand(i + id), 8, 26, d)); } }); });
        k.line([[x + 47, y], [x + 47, y + 120]], k.mix(c, soft, .22), 5); k.box(x - 12, y + 124, 118, 10, k.mix(mid, soft, .3));
      }
      // the glass shaft
      k.box(-W - 14, top + 40, 2 * W + 28, 2500, k.mix(deep, mid, .5)); 
      const dark = k.pulse(t, 28, 33, .25);
      for (let f = -2; f < 7; f++) { const y = 380 - f * FH - FH, a = path / 2 - f, l = k.clamp((a + .35) * 3) * (1 - k.clamp((a - 1.25) * 2.2)) * (1 - dark);
        k.box(-W, y, 2 * W, FH, k.mix(k.dark(bg, .15), k.mix(glow, pale, .15), .06 + .74 * l)); if (l > .05) k.glow(0, y + FH / 2, 300, glow, .3 * l);
        k.circle(0, y + 24, 11, k.mix(mid, pale, l)); k.circle(-W + 24, y + 120, 5, k.mix('#FF4B4B', deep, l));
        const st = (x0, y0, x1, y1, cc) => { const n = 9, p = [[x0, y0]]; for (let i = 0; i < n; i++) { const u = (i + 1) / n; p.push([k.lerp(x0, x1, i / n), k.lerp(y0, y1, u)], [k.lerp(x0, x1, u), k.lerp(y0, y1, u)]); } p.push([x1, y1 + 26], [x0, y0 + 26]); k.poly(p, cc); };
        st(105, y + FH / 2, -105, y, k.mix(mid, deep, .55 - .1 * l)); k.box(-W, y - 1, 46, 22, k.mix(mid, deep, .5)); 
        st(-105, y + FH, 105, y + FH / 2, k.mix(mid, deep, .2 - .1 * l)); k.box(104, y + FH / 2, 46, 22, k.mix(mid, deep, .3)); 
      }
      // the woman with two bags
      const fl = k.floor(path), u = path - fl, dir = fl % 2 ? -1 : 1, x = dir * k.lerp(-128, 128, u), run = k.clamp((u * 256 - 23) / 210), y = H(fl) - run * FH / 2;
      const r1 = k.seg(t, 25.7, 26.6) * (1 - k.seg(t, 34, 34.8)), r2 = k.seg(t, 53.6, 54.6), still = k.max(r1, r2), step = path * 285, ph = step / 285, wave = k.seg(t, 29, 30) * (1 - k.seg(t, 33.2, 34)), wv = .055 * k.sin(t * 9) * wave;
      const gait = [0, .5].map(o => { const q = k.frac(ph + o); return q < .6 ? [k.lerp(.27, -.25, q / .6), 0] : [k.lerp(-.25, .27, k.E.soft((q - .6) / .4)), -.13 * k.sin(k.PI * (q - .6) / .4)]; }), climb = run > 0 && run < 1 ? .05 : 0, fc = k.turn(t, [[4.22, -1], [7.47, 1], [10.64, -1], [13.79, 1], [16.98, -1], [20.4, 1], [25.9, -1], [39.27, 1], [42.55, -1], [45.73, 1], [49.23, -1], [53.7, 0]], 1), sg = .07 * k.sin(path * 14);
      const ft = gait.map((q, i) => [k.lerp(q[0], i ? -.05 : .05, still), k.lerp(q[1] - (q[0] > 0 ? climb : 0), 0, still)]), mop = k.seg(t, 26.8, 27.6) * (1 - k.seg(t, 28.6, 29.2));
      const P = k.person(x, y, 184, { look: { skin: '#C98B6B', hair: '#2A1D1A', style: 'bun', top: 'coat', topC: pop, botC: '#33405E', shoe: '#1D2233', bulk: 1.25 }, pose: 'walk', to: 'stand', u: still, dist: path * 262, face: fc, lean: .12 - .06 * still + .1 * r1 * (1 - wave), hands: [[k.lerp(k.lerp(.08 + sg * .4, .1, mop), .2 + wv, wave), k.lerp(k.lerp(-.42, -.86, mop), -1.0, wave)], [-.08 - sg * .4, -.42]], tilt: .22 * r1 * (1 - wave) - .2 * wave - .1 * r2, mouth: still > .5 && t > 31 ? .55 : 'o', open: [wave, 0], amb: .1 + .4 * dark });
      const bag = (x, y, a, c, i) => k.at(x, y, a, 1, () => { k.line([[-11, 20], [-7, 2], [0, -2], [7, 2], [11, 20]], k.dark(c, .15), 3); if (!i) { k.tube([[8, 24], [22, -8]], [11, 9], '#E3B873'); for (let q = 0; q < 3; q++) k.line([[10 + q * 4, 14 - q * 8], [15 + q * 4, 15 - q * 8]], '#A8742F', 2); k.tube([[-8, 24], [-13, 4], [-20, -2]], [6, 5, 3], '#7FA85A'); k.tube([[-6, 24], [-7, 2]], [6, 3], '#97BF6A'); } const p = [[-20, 18, 1], [20, 18, 1], [24, 44], [20, 64, 1], [-20, 64, 1], [-24, 44]]; k.blob(p, c); k.blob(p, k.grain(k.a(deep, .7), 4, 24, -26, 70)); });
      const dn = k.seg(t, 26.2, 26.8) * (1 - k.seg(t, 33.9, 34.5)), [ax, ay] = P.palms[0], [bx2, by2] = P.palms[1]; bag(bx2, by2, .12 * k.sin(path * 14 - 1) * (1 - still) + k.settle(t, 54.4, .2, 1.4, 1.5), '#A9BFA0', 1); bag(k.lerp(ax, x - 34, dn), k.lerp(ay, y - 64, dn), .12 * k.sin(path * 14 + 1.6) * (1 - still) + k.settle(t, 54.5, .2, 1.3, 1.5), '#D9C08A', 0);
      if (r1 > .5) k.steam(x + fc * 22, y - 158, { h: 40, w: 9, n: 2, alpha: .4, speed: 2 });
      for (let f = -2; f < 7; f++) { const y = 380 - f * FH; k.line([[-W, y], [W, y]], k.a(deep, .45), 5, { smooth: false }); } for (const x of [-W, -W / 3, W / 3, W]) k.box(x - 4, top + 40, 8, 2500, k.a(k.mix(deep, mid, .6), .8)); k.poly([[-W, top + 200], [-W + 90, top + 40], [-W + 150, top + 40], [-W, top + 330]], k.a(pale, .1));
    });
    k.vignette(deep, .55);
  },
};
