export default {
  uk: 'Пригоди змиваються з третього разу',
  en: 'Adventures come off at the third rinse',
  draw(g, t, k) { // Bruno is home, Solia washes the whole day off him
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, shake = k.pulse(t, 30, 35, .6), foam = k.seg(t, 4, 24) * (1 - .55 * k.seg(t, 31, 35)), dirt = 1 - k.seg(t, 6, 28), beard = k.seg(t, 40, 45);
    k.bg(k.mix(bg2, soft, .28), bg2); for (let j = k.tall ? -18 : -9; j < 5; j++) for (let i = -13; i < 13; i++) k.box(i * 96 + (j % 2) * 48, j * 62 + 6, 90, 56, k.a((i * 7 + j * 3) % 11 === 0 ? pop : pale, (i * 7 + j * 3) % 11 === 0 ? .35 : .1), 6); k.glow(-300, -480, 800, glow, .45);
    k.box(-440, -330, 190, 230, k.mix(mid, deep, .2), 95); k.box(-426, -316, 162, 202, k.lin(0, -316, 0, -114, k.mix(bg, soft, .5), k.mix(bg2, pale, .4)), 81); k.alpha(k.seg(t, 8, 40) * .8, () => k.box(-426, -316, 162, 202, k.speck(pale, .6), 81)); for (const [x, y] of [[-396, -150], [-350, -128], [-300, -160]]) { const u = k.loop(t, 13, x * .013) * k.seg(t, 20, 26); k.tube([[x, y - 60], [x + 3, y - 60 + 40 * u]], [3, 7], k.a(k.mix(bg2, mid, .5), .6)); }
    k.box(230, -300, 230, 18, '#9A6448', 4); k.range(4, i => k.box(246 + i * 52, -372 + (i % 2) * 16, 36, 72 - (i % 2) * 16, [pop, pale, '#E8536B', glow][i], 8)); { const sw = 5 * k.osc(t, 6) + 26 * shake * k.sin(t * 9), q = [[264, -284, 1], [340, -284, 1], [338 + sw * .4, -200], [342 + sw, -112, 1], [262 + sw, -108, 1], [266 + sw * .4, -200]]; k.blob(q, pale); k.blob(q, k.grain(k.a(mid, .7), 290, -200, 350, -100)); k.line([[262 + sw * .8, -146], [342 + sw * .8, -150]], pop, 10); k.line([[262 + sw * .9, -130], [342 + sw * .9, -134]], pop, 4); k.line([[256, -286], [348, -286]], '#9A6448', 9); }
    k.box(k.L, 300, k.W, k.B, k.mix(mid, bg, .35)); for (let i = -12; i < 12; i++) k.line([[i * 110, 300], [i * 210, k.B]], k.a(deep, .25), 4); k.shadow(30, 380, 470, 40);
    const S = k.tall ? .95 : 1.12; k.at(k.tall ? 0 : -20, k.tall ? 40 : -26, 0, S, () => {
      const wob = shake * k.sin(t * 34);
      // Solia, sleeves up, on a stool behind the tub
      const rub = t < 28 ? 1 : 0, up = k.pulse(t, 29.6, 35.5, .5), a = k.osc(t, .9) * rub, look = { ...k.cast.solia, top: 'tee', topC: '#F4C21F', boots: 0 };
      const touch = k.pulse(t, 39, 42, .8), px = -250; k.box(px - 66, 268, 22, 116, '#7E4E38', 4); k.box(px + 44, 268, 22, 116, '#7E4E38', 4); k.box(px - 66, 322, 132, 14, '#7E4E38', 3); k.box(px - 84, 248, 168, 24, '#9A6448', 8); k.box(px - 84, 248, 168, 7, '#B98A62', 4); k.shadow(px, 386, 110, 12);
      const p = k.person(px, 262, 560, { look, lean: .16 - .2 * up, tilt: .1 - .15 * up, hands: up > .05 ? [[k.lerp(.38, .17, up), k.lerp(-.55, -.84, up)], [k.lerp(.3, .1, up), k.lerp(-.6, -.9, up)]] : [[.4 + .05 * a - .15 * touch, -.52 + .04 * k.osc(t, .9, .25) - .13 * touch], [.33 - .06 * a, -.6 + .03 * a]], eyes: up > .4 ? 0 : k.blink(t), mouth: up > .3 ? 'open' : t > 44 ? 1 : .5, wind: -.5 * up });
      // bearded with foam
      if (beard > 0) { const [hx, hy] = p.head, r = p.headR; k.range(9, i => { const q = i / 8; k.circle(hx + r * (1.05 - 1.1 * q), hy + r * (.72 + .5 * k.sin(q * 3)), r * .3 * beard, i % 2 ? '#FFFFFF' : pale); }); k.circle(hx + r * .8, hy + r * 1.35, r * .3 * beard, '#FFFFFF'); }
      // Bruno sits in the tub
      const bx = 130, by = 330; k.clip([[-900, -900], [900, -900], [900, 142], [-900, 142]], () => k.at(bx + wob * 8, by, wob * .05, 1, () => { const b = k.beast(0, 0, 290, { look: k.cast.bruno, pose: 'sit', face: -1, tilt: k.keys(t, [[0, .22], [24, .12], [29, .25], [30, 0], [36, 0], [44, -.12], [55, -.08]]) + wob * .5, eyes: shake > .2 ? 0 : k.keys(t, [[0, .55], [36, .55], [38, 1]]) * k.blink(t), wag: 0, tongue: t > 45 }); k.range(12, i => { const y = -200 - k.rand(i + 20) * 90; k.oval(-62 + k.rand(i) * (86 + (y + 290) * .7), y, 7 + 11 * k.rand(i + 40), 5 + 8 * k.rand(i + 40), i, k.a('#5A3A2C', .75 * dirt)); });
        const F = [[-60, -250, 44], [0, -275, 50], [36, -228, 40], [70, -180, 44], [-20, -180, 48], [40, -130, 52], [110, -80, 50], [-60, -120, 44], [10, -60, 54]]; F.forEach(([x, y, r], i) => k.circle(x, y, r * foam * (1 + .06 * k.osc(t, 1.7, i * .2)), i % 2 ? '#FFFFFF' : pale)); F.forEach(([x, y, r], i) => i % 2 && k.circle(x, y, r * foam, k.grain(k.a(soft, .8), x - 5, y, x + r, y + r)));
        const hx = b.head[0], hy = b.head[1]; k.range(4, i => k.circle(hx - 26 + i * 22, hy - 78 - 18 * k.sin(i / 3 * 3.14), 24 * foam, i % 2 ? pale : '#FFFFFF')); if (beard > 0) k.range(6, i => k.circle(hx - 110 + i * 22, hy + 44 + 26 * k.sin(i / 5 * 3.14), 22 * beard, i % 2 ? pale : '#FFFFFF')); }));
      // tub
      const tb = [[-190, 130, 1], [410, 130, 1], [370, 330], [300, 372, 1], [-80, 372, 1], [-150, 330]]; k.blob(tb, '#E9DCE6'); k.blob(tb, k.grain(k.a(mid, .85), 40, 150, 330, 390)); k.box(-212, 112, 644, 34, pale, 17); k.range(15, i => k.circle(-180 + i * 42, 112 - 6 * k.osc(t, 2.4, i * .2), 22 + 15 * k.rand(i) * (.4 + foam), i % 3 ? '#FFFFFF' : pale));
      k.line([[-95, 372], [-110, 396]], '#C9A24A', 22); k.line([[310, 372], [326, 396]], '#C9A24A', 22);
      k.oval(330, 402, 80 * k.seg(t, 31, 40), 13 * k.seg(t, 31, 40), 0, k.a(pale, .4));
      // the big shake
      if (t > 30 && t < 38) k.range(54, i => { const s0 = 30.2 + k.rand(i) * 4, u = t - s0; if (u < 0 || u > 1.6) return; const an = -k.PI * k.rand(i + 100), v = 500 + 600 * k.rand(i + 200), x = bx + k.cos(an) * v * u, y = 30 + k.sin(an) * v * u * .9 + 900 * u * u; k.oval(x, y, 7 + 15 * k.rand(i + 300), 6 + 9 * k.rand(i + 300), an, i % 3 ? pale : '#FFFFFF'); });
      k.range(9, i => { const u = k.loop(t, 7 + i % 3, k.rand(i + 5)); k.circle(-60 + k.rand(i) * 420 + 40 * k.sin(u * 5 + i), 90 - 560 * u, 9 + 13 * k.rand(i + 60), k.a(pale, .12), k.a(pale, .8 * k.sin(u * k.PI)), 3); });
    });
    k.vignette(deep, .4);
  },
};
