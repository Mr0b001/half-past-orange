export default {
  uk: 'Перший хліб спершу слухають, а вже потім їдять',
  en: 'You listen to the first loaf before you eat it',
  draw(g, t, k) { // Omar, brick oven, first loaves
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, rise = k.seg(t, 0, 17, 'soft'), wall = k.mix(bg, mid, .32);
    k.bg(k.mix(wall, mid, .3), wall); for (let j = 0; j < 26; j++) for (let i = -9; i < 9; i++) if (k.rand(i * 31 + j) > .45) k.box(i * 128 + (j % 2) * 64, -1090 + j * 60, 120, 52, k.a(k.rand(i + j * 7) > .5 ? bg2 : mid, .16), 6);
    // window, the fog is getting pink
    k.box(300, -440, 250, 300, k.dark(wall, .25), 10); k.box(316, -424, 218, 268, k.lin(0, -420, 0, -160, bg, bg2)); k.clip([[316, -424], [534, -424], [534, -156], [316, -156]], () => { k.range(4, i => k.box(310 + i * 66, -250 - 50 * k.rand(i), 58, 200, k.a(mid, .35 + .1 * (i % 2)))); k.oval(420 + 20 * k.osc(t, 23), -210, 200, 40, 0, k.a(soft, .7)); }); k.box(421, -424, 8, 268, k.dark(wall, .25)); k.box(286, -144, 278, 18, k.light(wall, .25), 5);
    if (t > 41) { const u = k.seg(t, 41, 43.5, 'out'); k.bird(k.lerp(720, 380, u), k.lerp(-330, -143, u) - 40 * k.sin(u * 3), 50, { pose: 'fly', to: 'perch', u: k.seg(t, 43.1, 43.5), face: -1, color: '#8A6A5E', tilt: t > 50 ? .25 * k.pulse(t, 50, 53) : 0 }); }
    k.box(k.L, 420, k.W, k.B, k.mix(mid, deep, .45)); k.box(k.L, 412, k.W, 14, k.mix(mid, deep, .2)); if (k.tall) { for (let j = 0; j < 7; j++) { const y = 470 + 26 * j * (j + 2); k.line([[k.L, y], [k.R, y]], k.a(soft, .13), 5); } k.range(13, i => k.line([[(i - 6) * 130, 426], [(i - 6) * 330, 1100]], k.a(soft, .13), 5)); k.range(9, i => { const x = 60 + (i % 5) * 104 + 52 * (i > 4), y = 1010 - 90 * (i > 4); k.circle(x, y, 50, k.mix(mid, '#8A5A44', .45)); k.circle(x, y, 38, k.mix(soft, '#B98660', .55)); k.circle(x, y, 22, null, k.a(mid, .5), 5); }); }
    // oven
    const O = [[-1300, 430, 1], [-1300, -330, 1], [-520, -350], [-60, -300, 1], [0, -120, 1], [0, 430, 1]]; k.blob(O, k.mix(soft, mid, .28)); k.blob(O, k.grain(k.a(mid, .9), -420, -240, 60, 480));
    k.range(15, i => { const a = k.PI + i / 14 * k.PI; k.at(-300 + k.cos(a) * 262, 90 + k.sin(a) * 262, a, 1, () => k.box(-34, -27, 70, 54, i % 2 ? k.mix(pop, mid, .55) : k.mix(pop, mid, .75), 7)); });
    const mouth = c => { c.arc(-300, 90, 226, k.PI, 0); c.lineTo(-74, 170); c.lineTo(-526, 170); c.closePath(); };
    const slide = k.keys(t, [[18, 60], [25, -265], [28, -265], [35, 85], [38, 85]]), lift = k.seg(t, 35, 39), got = t > 27.5, loaf = (x, y, s, b) => k.at(x, y, 0, s, () => { const c = k.mix('#F3D9B0', '#B8682E', b), p = [[-84, 0, 1], [-88, -26], [-52, -62], [0, -74], [52, -62], [88, -26], [84, 0, 1]]; k.blob(p, c); k.blob(p, k.grain(k.dark(c, .35), 10, -60, -60, 10)); for (const q of [-38, 0, 38]) k.line([[q - 14, -26], [q + 2, -48], [q + 20, -58]], k.mix(c, '#FFF0D0', .55), 8); });
    k.clip(mouth, () => { k.bg('#4A1E2E'); k.circle(-300, 110, 260, k.rad(-300, 150, 20, 250, glow, '#F09A50', '#7A2A34')); k.range(9, i => { const x = -500 + i * 50, h = 50 + 40 * k.wob(t, i, 3); k.blob([[x - 26, 60], [x, 60 - h - 40, 1], [x + 26, 60]], k.a(glow, .55)); }); k.box(-540, 128, 480, 60, '#6B2A32'); const b = .15 + .75 * rise, s = .62 + .34 * rise; loaf(-432, 130, s * .86, b); const pk = k.seg(t, 26.5, 27.5); if (t < 28) loaf(k.lerp(-300, -271, pk), k.lerp(134, 122, pk), s, b); loaf(-160, 130, s * .86, b); });
    k.glow(-300, 80, 520, glow, .42 + .05 * k.wob(t, 3, 4)); k.box(-540, 168, 482, 30, k.mix(mid, deep, .4), 6); k.box(-420, 240, 250, 84, deep, 12); k.digits(-295, 282, 48, '#FFB08A', { off: k.a(mid, .3) });
    // Omar and the peel
    const X = 306, Y = 470, h = 660, tip = [slide, 128 - 150 * lift], ang = k.lerp(-.02, .2, lift), at = d => [tip[0] + d * k.cos(ang), tip[1] + d * k.sin(ang)], T = p => [(X - p[0]) / h, (p[1] - Y) / h], near = k.keys(t, [[40, 0], [43, 1], [52, 1], [55, .4]]);
    k.shadow(X, Y, 200, 22); const g1 = k.lerp(385, 108, k.clamp((slide + 265) / 325)), g2 = g1 + 58, look = k.keys(t, [[5, 0], [9, .28], [17.5, .28], [18.8, .1]]);
    const pp = () => { const e = at(560); k.line([at(60), e], '#A87850', 15); k.at(tip[0], tip[1], ang, 1, () => k.box(-105, -6, 200, 13, '#C2946A', 6)); };
    pp(); k.person(X, Y, h, { look: k.cast.omar, face: -1, lean: .1 * k.pulse(t, 5, 17, 3) + .12 * near + .08 * (1 - k.clamp((slide + 265) / 325)), tilt: look + .1 * near, hands: [T([at(g1)[0] + 20 - 8 * lift, at(g1)[1] - 4 + 24 * lift]), T([at(g2)[0] + 20 - 8 * lift, at(g2)[1] - 4 + 22 * lift])], eyes: k.blink(t) * (1 - .92 * k.pulse(t, 43, 52, .6)), mouth: k.lerp(.2, 1, near), brow: .5 * near });
    if (got) k.layer(() => k.at(tip[0], tip[1], ang, 1, () => loaf(-6, -6, .96, .9)), { alpha: k.seg(t, 27.5, 27.95, 'lin') });
    if (got) { k.steam(tip[0], tip[1] - 70, { h: 250 + 130 * lift, w: 44, alpha: .5 * k.seg(t, 28, 33), n: 4 }); k.range(9, i => { const u = k.loop(t, 1.3, k.rand(i)); if (t > 39) k.circle(tip[0] - 70 + 130 * k.rand(i + 9) + (k.rand(i) - .5) * 60 * u, tip[1] - 62 - 70 * u + 95 * u * u, 4 * (1 - u) * k.seg(t, 39, 39.6), k.a('#8A4A22', .9)); }); }
    k.vignette(deep, .5);
  },
};
