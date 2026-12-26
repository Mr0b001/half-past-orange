export default {
  uk: 'Хвилина важить рівно одну картку',
  en: 'A minute weighs exactly one card',
  cuts: [1.8],
  draw(g, t, k) { // macro: a flip clock from 1974
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, two = n => String(n).padStart(2, '0');
    k.bg(k.dark(bg, .15), bg, bg2); k.glow(620, -420, 760, glow, .16);
    { const y = 400; k.box(k.L, y, k.W, k.B + 100, k.lin(0, y, 0, y + 300, k.mix('#6E4634', bg, .6), k.mix('#6E4634', deep, .7))); k.box(k.L, y, k.W, 7, k.a(pale, .16)); k.range(6, i => k.line([[k.L, y + 40 + i * 56], [-300, y + 50 + i * 56], [260, y + 34 + i * 58], [k.R, y + 46 + i * 56]], k.a(deep, .35), 5)); if (k.tall) { k.range(5, i => k.box(-460 + i * 210, k.T, 90, y - k.T, k.a(mid, .1))); k.line([[-330, k.T], [-330, -800]], k.a(deep, .6), 5); k.box(-420, -800, 180, 230, k.dark(bg, .3), 6, k.mix(pop, deep, .5), 12); k.moon(-330, -690, 38); } }
    k.at(0, k.tall ? -10 : -12, 0, k.tall ? .84 : .98, () => {
      k.shadow(20, 424, 600, 34, deep, .7); for (const s of [-1, 1]) { k.poly([[s * 380 - 60, 360], [s * 380 + 60, 360], [s * 380 + 44, 420], [s * 380 - 44, 420]], k.mix(soft, deep, .5)); k.poly([[s * 380 - 60, 360], [s * 380 + 60, 360], [s * 380 + 44, 420], [s * 380 - 44, 420]], k.grain(deep, s * 380 - 30, 370, s * 380 + 60, 420)); } k.box(548, -60, 34, 120, k.mix(soft, deep, .35), [0, 12, 12, 0]); k.range(6, i => k.box(548, -52 + i * 18, 34, 5, k.a(deep, .5))); const B = [-540, -345, 1080, 720]; k.box(...B, k.mix(pop, deep, .28), 90); k.box(...B, k.grain(k.a(deep, .85), 200, -200, -420, 420), 90); k.line([[-440, -326], [440, -326]], k.a(pale, .3), 9); k.box(-488, -292, 976, 610, deep, 34);
      const cw = 440, ch = 266, card = k.mix(bg, deep, .35), ink = pale;
      const half = (x, s, top, sy, dim) => k.at(x, 0, 0, [1, sy], () => { const y = top ? -ch : 4; k.box(-cw / 2, y, cw, ch - 4, card, top ? [22, 22, 4, 4] : [4, 4, 22, 22]); k.clip([[-cw / 2, y], [cw / 2, y], [cw / 2, y + ch - 4], [-cw / 2, y + ch - 4]], () => { k.text(s, 0, 40, 510, ink, { weight: 700 }); }); k.box(-cw / 2, y, cw, ch - 4, k.grain(k.a(deep, .8), 40, y + (top ? 40 : 60), -260, y + ch + 90), top ? [22, 22, 4, 4] : [4, 4, 22, 22]); if (dim) k.box(-cw / 2, y, cw, ch - 4, k.a(deep, dim), 6); });
      const H = two(k.hh), M = two(k.mm), old = two((k.mm + 59) % 60), oh = k.mm ? H : two((k.hh + 23) % 24), f = k.seg(t, 1.4, 2.5, 'bounce');
      const near = k.seg(t, 47, 58, 'in2') * .13 + .012 * k.sin(t * 31) * k.pulse(t, 33, 35.5, .3); // the next card is already impatient
      [[-234, H, oh], [234, M, old]].forEach(([x, s, o], i) => { half(x, s, true, 1); half(x, f >= 1 ? s : o, false, 1); if (f < .5) half(x, o, true, k.cos(f * k.PI), f * .5); else if (f < 1) half(x, s, false, -k.cos(f * k.PI), (1 - f) * .5); if (i) { if (near > .002) { half(x, two((k.mm + 1) % 60), true, 1); half(x, s, true, k.cos(near * 2.6), near); } } for (const q of [-1, 1]) { k.box(x + q * 226 - 8, -34, 16, 68, k.mix(mid, soft, .4), 5); k.box(x + q * 226 - 8, -34, 16, 20, k.a(pale, .3), 5); } });
      k.box(-488, -2, 976, 5, deep);
      // spider: lodger of the second zero
      const sx = 234 + 99, y = k.spline(t, [[0, -520], [5, -500], [10, -250], [14, -165], [20, -120], [27, -70], [32, -52], [33.4, -250], [36, -262], [42, -150], [50, -58], [60, -46]]), sw = .05 * k.osc(t, 3.4) + .1 * k.sin((t - 33) * 5) * (t > 33 ? Math.exp(-(t - 33) * .5) : 0);
      k.at(sx, -345, sw, 1, () => { const Y = y + 345; k.line([[0, -300], [0, Y]], k.a(pale, .75), 2.5); k.at(0, Y, 0, 1.8, () => { const cl = k.osc(t, .9); for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { const w = 4 * k.sin(t * 7 + j * 1.6 + s); k.line([[0, 4], [s * (24 + j * 3), -16 + j * 12 + w], [s * (34 - j * 2), -30 + j * 22 + w * 2]], deep, 8); k.line([[0, 4], [s * (24 + j * 3), -16 + j * 12 + w], [s * (34 - j * 2), -30 + j * 22 + w * 2]], k.mix(pop, pale, .35), 4); } k.oval(0, -8, 17, 21, 0, k.mix(pop, pale, .3)); k.oval(0, -8, 17, 21, 0, k.grain(deep, 6, -10, -20, 14)); k.circle(0, 18, 11, k.mix(pop, pale, .15)); k.circle(-4, 22, 2.6, deep); k.circle(4, 22, 2.6, deep); }); });
      // her web in the zero
      const web = k.seg(t, 37, 52); if (web > 0) k.clip(c => c.ellipse(338, 6, 48, 145, 0, 0, k.TAU), () => { k.range(9, i => { const a = i / 9 * k.TAU + .2; k.line([[338, 12], [338 + 60 * k.cos(a) * web, 12 + 155 * k.sin(a) * web]], k.a(pale, .55), 1.6); }); k.range(6, i => { if (web > i / 6) k.oval(338, 12, 8 + i * 8, 18 + i * 25, 0, null, k.a(pale, .42), 1.4); }); });
      k.range(12, i => { const u = (t - 2.1 - k.rand(i) * .5) / 5; if (u > 0 && u < 1) k.circle(k.lerp(20, 440, k.rand(i + 5)) + 40 * u * k.wob(t, i, .7), 10 + 280 * u + 6, 2.5, k.a(soft, .8 * (1 - u))); });
    }); k.vignette(deep, .6);
  },
};
