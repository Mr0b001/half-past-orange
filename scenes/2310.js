export default {
  uk: 'Ріг будинку вже знає, а вони ще ні',
  en: 'The corner already knows. They do not yet',
  draw(g, t, k) { // one wedge house, two streets, Ruta on the left, Teo on the right
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 330, u = k.spline(t, [[0, 0], [14, 280], [22, 390], [26, 415], [32, 505], [44, 700], [52, 812], [60, 876]]), v = k.spline(t, [[0, 0], [10, 170], [16, 214], [20, 224], [34, 500], [44, 672], [52, 786], [60, 852]]);
    k.bg(deep, bg, k.mix(bg2, mid, .3)); k.stars({ n: 80, y1: -80 }); const S = k.tall ? .88 : 1.06, dz = 1 + .16 * k.seg(t, 20, 58);
    k.at(0, k.tall ? 40 : 12, 0, S * dz, () => {
      for (const s of [-1, 1]) k.range(5, i => { const x = s * (560 + i * 150), h = 250 + 160 * k.rand(i + s * 3); k.box(x - 80, 250 - h, 160, h + 60, k.mix(bg2, mid, .12 + .1 * (i % 2))); });
      k.poly([[-1400, 262], [-560, 250], [0, Y + 14], [560, 250], [1400, 262], [1400, 1300], [-1400, 1300]], k.mix(mid, deep, .55)); k.poly([[-1400, 300], [-600, 284], [0, Y + 78], [600, 284], [1400, 300], [1400, 1300], [-1400, 1300]], k.mix(deep, bg, .55)); for (const s of [-1, 1]) k.range(9, i => k.poly([[s * (90 + i * 130), Y + 74 - i * 7], [s * (150 + i * 130), Y + 71 - i * 7], [s * (156 + i * 130), Y + 77 - i * 7], [s * (96 + i * 130), Y + 80 - i * 7]], k.a(soft, .4)));
      k.range(150, i => { const y = Y + 110 + (i / 15 | 0) * 74, x = -1120 + (i % 15) * 160 + ((i / 15 | 0) % 2) * 80; k.box(x, y, 148, 62, k.a(mid, .05 + .06 * k.rand(i)), 14); }); k.oval(210, Y + 214, 78, 24, 0, k.mix(deep, mid, .2), k.a(mid, .5), 5); k.range(4, i => k.line([[160 + i * 30, Y + 206], [168 + i * 30, Y + 224]], k.a(mid, .5), 5));
      // two façades running away from a sharp nose
      for (const s of [-1, 1]) { const c = s < 0 ? k.mix(mid, bg2, .3) : k.mix(bg2, deep, .3), pt = (a, h) => [s * a * 560, k.lerp(Y, 250, a) - h * k.lerp(780, 470, a)]; k.poly([pt(0, 0), pt(0, 1), pt(1, 1), pt(1, 0)], c); k.poly([pt(0, 0), pt(0, 1), pt(1, 1), pt(1, 0)], k.grain(k.a(deep, .75), 0, -200, s * 640, 320));
        k.range(6, a => k.range(5, h => { const a0 = .12 + a * .145, a1 = a0 + .075, h0 = .2 + h * .16, h1 = h0 + .1, id = a * 7 + h + (s > 0 ? 50 : 0), T = 6 + 60 * k.rand(id), L = k.rand(id + 9) > .5 ? 1 - k.seg(t, T, T + .3) : 0; k.poly([pt(a0, h0), pt(a0, h1), pt(a1, h1), pt(a1, h0)], k.mix(k.dark(c, .4), glow, L)); }));
        k.range(6, a => { const a0 = .06 + a * .155; k.poly([pt(a0, .02), pt(a0, .15), pt(a0 + .11, .15), pt(a0 + .11, .02)], k.dark(c, .42)); k.poly([pt(a0 - .008, .15), pt(a0 - .008, .165), pt(a0 + .12, .165), pt(a0 + .12, .15)], [pop, '#3FA7A0', soft][a % 3]); }); k.poly([pt(0, .985), pt(0, 1.02), pt(1.02, 1.02), pt(1.02, .985)], k.mix(c, soft, .3)); }
      // the nose: a clock and a lamp that already leans in to listen
      k.box(-11, -460, 22, 800, k.mix(mid, soft, .25), 6); k.clock(0, -150, 62, { face: k.mix(pale, glow, .25), rim: deep }); const hum = k.seg(t, 38, 56); k.line([[0, 40], [0, 16], [40, 4], [62, 20]], deep, 9); k.poly([[36, 22], [88, 22], [102, 56], [22, 56]], deep); k.oval(62, 56, 38, 9, 0, pale); k.beam([[26, 58], [98, 58], [230, 400], [-150, 400]], glow, .32 + .25 * hum); k.glow(62, 60, 200, glow, .5 + .3 * hum);
      const along = (s, w) => { const a = k.max(.0, 1 - w / 960); return [s * (a * 700 + 46), k.lerp(Y + 44, 288, a), k.lerp(330, 236, a)]; };
      // Ruta counts tips without looking
      { const [x, y, h] = along(-1, u), lk = k.pulse(t, 22, 27, .8); k.shadow(x, y, h * .3, 10); const near = k.seg(t, 53, 57); const p = k.person(x, y, h, { look: { ...k.cast.ruta, hat: 0, scarf: '#E9E1C8' }, pose: 'walk', dist: u, face: 1, hands: [[.2, -.6], [.19, -.57]], tilt: .3 - .5 * lk - .1 * near, amb: .22, wind: .25 }); const [a, b] = p.hands[0]; k.box(a - 8, b - 12, 34, 20, '#8FBF8A', 3); }
      // Teo rests, then carries on, three quarters of him is the case
      { const [x, y, h] = along(1, v), rest = k.pulse(t, 13.5, 20.5, 1.2), hp = 4 * k.abs(k.sin(v / 60)); k.shadow(x, y, h * .42, 12); k.at(x + h * .2, y - h * (.2 - .16 * rest) - hp, .2 - .16 * rest, h / 330, () => { const c = [[-60, 40], [-82, -40], [-54, -118], [-70, -190], [-22, -246], [-16, -366], [20, -366], [26, -246], [74, -190], [58, -118], [86, -40], [64, 40]]; k.blob(c, k.mix('#5A2432', bg, .15)); k.blob(c, k.grain(deep, -20, -200, 70, 40)); k.box(-14, -130, 34, 12, glow, 4); }); k.person(x, y, h, { look: k.cast.teo, pose: rest > .5 ? 'stand' : 'walk', dist: v, face: -1, lean: .16 * (1 - rest), hands: rest > .2 ? [[.03, k.lerp(-.76, -.9, rest)], [-.1, -.6]] : [[.03, -.76], [-.02, -.72]], tilt: .1 - .25 * rest, amb: .26 }); }
      const c = k.seg(t, 24, 28), cx = 0; k.bird(cx + 6, -462 + 4, 46, { pose: 'perch', color: '#8D97A8', face: k.osc(t, 9) > 0 ? 1 : -1, tilt: .25 * k.seg(t, 40, 44) });
    }); k.vignette(deep, .55);
  },
};
