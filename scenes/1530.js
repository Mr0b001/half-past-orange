export default {
  uk: 'Апельсин вирушив у море без квитка',
  en: 'The orange has set out to sea without a ticket',
  draw(g, t, k) { // gutter level, side-scroll
    if (k.tall) { g.translate(0, 170); g.scale(1.25, 1.25); }
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, d = k.spline(t, [[0, 0], [8, 1300], [18, 3300], [28, 5300], [33, 5900], [36, 6000], [45, 6010], [47, 6060], [52, 7100], [60, 9200]]), W = 250;
    k.bg(k.mix(deep, bg, .45), bg, k.mix(bg2, soft, .3)); const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
    strip(.1, 300, (x, r, i) => { k.box(x, -420 + 90 * r, 304, 700, k.mix(bg, mid, .35 + .15 * r)); k.box(x, -420 + 90 * r, 304, 16, k.a(deep, .22)); k.range(6, j => { const X = x + 26 + (j % 3) * 92, Y = -360 + 90 * r + k.floor(j / 3) * 165, on = k.rand(i * 5 + j) > .62; k.box(X, Y, 62, 112, k.a(on ? glow : deep, on ? .5 : .2), [30, 30, 2, 2]); k.box(X + 28, Y, 5, 112, k.a(mid, .5)); k.box(X - 7, Y + 112, 76, 9, k.a(soft, .35)); }); k.line([[x + 300, -400 + 90 * r], [x + 300, 40]], k.a(deep, .3), 8); });
    // pavement, giants walking
    k.box(k.L, 30, k.W, 90, k.mix(soft, mid, .4)); strip(1, 240, x => k.line([[x, 30], [x - 40, 112]], k.a(deep, .3), 4));
    for (const dir of [1, -1]) { const v = dir > 0 ? 430 : 350, S = dir > 0 ? 1150 : 1390, o = dir * v * t - d, a = Math.ceil((k.L - 420 - o) / S), b = k.floor((k.R + 420 - o) / S); for (let i = a; i <= b; i++) { const n = k.floor(k.rand(i * 3 + dir * 7) * 97), c = [['#C94A45', '#35507A'], ['#2B2622', '#4A4D5C'], [pop, '#6E3547'], ['#2F7F86', '#4E5F45'], ['#EDE8DA', '#8E6247']][n % 5], h = n % 7 === 0 ? 560 : 830 + n % 4 * 40, top = k.mix(c[1], deep, .22); k.shadow(i * S + o, 84, 110, 11, deep, .35); k.person(i * S + o, 84, h, { look: { kid: h < 600, botC: k.mix(c[1], deep, .5), shoe: c[0], boots: 1, top: n % 3 ? 'longcoat' : 'jacket', topC: top, hat: 'hood', hatC: top, bulk: 1 + n % 3 * .13 }, pose: 'walk', face: dir, dist: v * t + n * 40, amb: .24 }); } }
    k.splash(40, 100, { n: 16, r: 20 }); k.box(k.L, 108, k.W, 34, k.mix(soft, pale, .3)); k.box(k.L, 140, k.W, 170, k.mix(soft, mid, .5)); k.box(k.L, 140, k.W, 170, k.grain(k.a(deep, .8), 0, 150, 0, 300)); strip(1, 420, x => k.line([[x, 112], [x, 300]], k.a(deep, .45), 5));
    // drain in the kerb
    const DX = 6000 + 250 - d; k.box(DX - 40, 176, 330, 120, '#0C1417', 14); k.range(9, i => k.box(DX - 26 + i * 36, 170, 15, 136, k.mix(mid, soft, .3), 5));
    const jam = k.pulse(t, 33.5, 46.5, 1.4), wave = k.pulse(t, 44.2, 49, 1.2), wy = x => W + 8 * k.sin((x + d) / 80 - t * 1.2) + 5 * k.sin((x + d) / 33 + t * 2) - 74 * wave * Math.exp(-(((x - k.lerp(-500, 500, k.seg(t, 44.5, 48.5, 'lin'))) / 210) ** 2));
    // fellow travellers
    const boat = (x, y, r) => k.at(x, y, r, 1.25, () => { k.poly([[-92, -34], [92, -34], [62, 14], [-62, 14]], pale); k.poly([[-92, -34], [92, -34], [62, 14], [-62, 14]], k.grain(k.a(mid, .8), 0, -30, 20, 30)); k.poly([[-48, -34], [0, -104], [48, -34]], k.mix(pale, soft, .4)); k.line([[0, -104], [0, 14]], k.a(mid, .6), 3); }), bxx = k.spline(t, [[0, 700], [7, 330], [13, 150], [18, -90], [24, -420], [31, -1500]]); if (t < 31) boat(bxx, wy(bxx) + 2, .07 * k.sin(t * 2.2));
    const leaf = (x, r, c) => k.at(x, wy(x) + 6, r, 1.1, () => { k.blob([[-64, 0, 1], [-20, -18], [30, -16], [70, -4, 1], [24, 10], [-20, 10]], c); k.line([[-84, 4], [60, -3]], k.dark(c, .35), 4); }); strip(.8, 1100, (x, r, i) => { if (k.abs(x) > 60) leaf(x + 380, .1 * k.sin(t * 2 + i), i % 2 ? pop : '#C98B4B'); }); k.range(3, i => leaf(DX - 60 - i * 40, -.7 + i * .5 + .06 * k.sin(t * 3 + i), ['#B4523A', pop, '#C98B4B'][i]));
    strip(.92, 1700, x => k.at(x + 1250, wy(x + 1250) - 2, .16 * k.sin(t * 2.7), 1, () => { k.box(-18, -84, 36, 100, k.a('#6FA38A', .85), 12); k.box(-8, -118, 16, 40, k.a('#6FA38A', .85), 4); k.box(-10, -128, 20, 14, '#C9A15A', 3); }));
    // the hero
    const ox = k.spline(t, [[0, -240], [6, -130], [14, -30], [24, 60], [33, 40], [36, 120], [45, 128], [47.5, 60], [52, 0], [60, 60]]) + 10 * k.wob(t, 1, .8), hop = t > 12.6 && t < 14 ? k.sin((t - 12.6) / 1.4 * k.PI) * 60 : 0, bump = jam * 8 * k.sin(t * 5.5), oy = wy(ox) - 26 - hop + 4 * k.sin(t * 2.7), rot = d / 1100 + .16 * k.sin(t * 2.1); k.glow(ox + bump, oy, 210, glow, .28); k.orange(ox + bump, oy, 86, { rot: rot % k.TAU });
    // sparrow takes a ride
    const ride = k.seg(t, 20, 21.6, 'out2') * (1 - k.seg(t, 42.8, 44.4, 'in2')); if (t > 20 && t < 44.4) { const sit = t > 21.5 && t < 42.9, off = t > 42; k.bird(k.lerp(off ? -600 : 620, ox + bump, ride), k.lerp(-330, oy - 80, ride) - (sit ? 6 * k.abs(k.sin(t * 4)) : 0), 96, { pose: sit ? 'walk' : 'fly', dist: t * 60, face: sit ? 1 : -1, color: '#8A6A52', flap: t * 5 }); }
    // the water itself
    const wp = [[k.L - 10, k.B + 10]]; for (let x = k.L - 10; x <= k.R + 30; x += 20) wp.push([x, wy(x)]); wp.push([k.R + 30, k.B + 10]); k.poly(wp, k.a(k.mix(mid, bg, .25), .84)); k.poly(wp, k.grain(k.a(deep, .9), 0, W + 30, 20, 640)); k.line(wp.slice(1, -1), pale, 6); strip(1.15, 330, (x, r) => k.line([[x, 330 + 120 * r], [x + 150, 330 + 120 * r]], k.a(pale, .22), 9)); k.oval(ox + bump, oy + 104, 70, 13, 0, k.a('#FF7A00', .28));
    k.splash(W + 10, k.B, { n: 34, r: 34, alpha: .7 }); if (wave > .05) k.range(18, i => { const u = k.loop(t, .7, i / 18), x = k.lerp(-500, 500, k.seg(t, 44.5, 48.5, 'lin')) + 260 * (k.rand(i) - .3); k.circle(x + 80 * u, wy(x) - 20 - 160 * k.sin(u * k.PI) * k.rand(i + 5), 13 * (1 - u), k.a('#FFFFFF', wave)); });
    k.rain({ n: 120, alpha: .5, len: 80, w: 3.4, slant: .2, speed: 1900 }); k.vignette(deep, .45);
  },
};
