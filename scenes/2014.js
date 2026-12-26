export default {
  uk: 'П’ятдесят один рік він веде, а вирішує вона',
  en: 'Fifty-one years he leads and she decides',
  draw(g, t, k) { // 20:14, kitchen, every day
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, boil = k.seg(t, 24, 40), offn = k.seg(t, 50.8, 52), dip = k.pulse(t, 35, 41, 1.6);
    k.bg(k.mix(bg2, soft, .35), k.mix(bg2, soft, .15)); for (let i = -13; i < 14; i++) { k.box(i * 92 - 5, k.T, 34, k.H, k.a(pale, .12)); for (let j = -11; j < 4; j++) k.circle(i * 92 + 58, j * 92 + (i % 2) * 46, 8, k.a(pop, .3)); }
    k.box(k.L, 260, k.W, k.B, k.mix(mid, bg, .3)); for (let j = 0; j < 11; j++) for (let i = -8; i < 8; i++) if ((i + j) % 2) { const y0 = 260 + j * j * 9 + j * 26, y1 = 260 + (j + 1) ** 2 * 9 + (j + 1) * 26, f = y => 130 + (y - 260) * .55; k.poly([[i * f(y0), y0], [(i + 1) * f(y0), y0], [(i + 1) * f(y1), y1], [i * f(y1), y1]], k.a(soft, .28)); }
    k.box(k.L, 246, k.W, 16, deep);
    // window: the hour outside
    k.box(-470, -340, 230, 270, deep, 8); k.box(-456, -326, 202, 242, k.lin(0, -326, 0, -84, bg, bg2)); k.moon(-300, -270, 20); k.range(5, i => k.box(-456 + i * 42, -84 - 50 - k.rand(i) * 60, 40, 50 + k.rand(i) * 60, k.mix(mid, deep, .3))); k.box(-360, -326, 9, 242, deep); k.range(3, i => { k.box(-452 + i * 74, -114, 44, 32, '#C97A5A', 5); k.range(4, j => k.line([[-430 + i * 74, -112], [-444 + i * 74 + j * 10, -150 - 6 * k.osc(t, 5, j * .2)]], '#5F8F6A', 6)); });
    k.clock(190, -330, 66, { rim: deep, face: pale });
    // stove and a pot with opinions
    g.save(); if (k.tall) g.translate(-95, 0); k.box(300, 40, 260, 250, pale, 10); k.box(300, 40, 260, 250, k.grain(k.a(mid, .75), 380, 60, 560, 320), 10); k.box(326, 120, 200, 130, deep, 10); k.range(4, i => k.circle(336 + i * 58, 74, 12, mid)); k.box(292, 28, 276, 16, mid, 5);
    const jig = boil * (1 - offn) * k.sin(t * 38) * 3; k.at(430, 26 + jig * .4, 0, 1, () => { k.box(-84, -100, 168, 100, pop, 12); k.box(-84, -100, 168, 100, k.grain(k.a(deep, .7), 0, -90, 90, 10), 12); k.box(-108, -84, 28, 16, deep, 6); k.box(80, -84, 28, 16, deep, 6); k.at(0, -104 - boil * (1 - offn) * 9 * k.abs(k.sin(t * 13)), .05 * jig * .4, 1, () => { k.box(-90, -12, 180, 16, k.dark(pop, .25), 8); k.circle(0, -18, 11, deep); }); const ov = k.seg(t, 33, 44); if (ov > 0) k.range(5, i => { const x = -66 + i * 33, L = 90 * ov * (.5 + k.rand(i) * .6); k.tube([[x, -98], [x + 3, -98 + L]], [16, 11], '#F3D9A8'); k.circle(x, -102, 14 * ov, '#FBEBCB'); }); }); k.steam(430, -90, { h: 300, w: 44, alpha: .15 + .5 * boil * (1 - offn * .7), n: 4 });
    g.restore();
    // table pushed against the wall, set for two
    k.box(-640, 88, 250, 16, '#9A5A38', 5); k.line([[-420, 100], [-410, 290]], '#9A5A38', 14); k.oval(-560, 84, 46, 9, 0, pale); k.oval(-450, 84, 46, 9, 0, pale); k.box(-640, 30, 60, 56, '#7A4630', 6); k.circle(-610, 56, 17, soft); // radio
    k.range(4, i => { const u = k.loop(t, 5, i / 4); k.at(-600 + 150 * u + 24 * k.sin(u * 7), 10 - 230 * u, .2, .8, () => k.alpha(k.sin(u * k.PI), () => { k.oval(0, 0, 12, 9, -.4, deep); k.line([[11, -2], [11, -44], [26, -32]], deep, 5, { smooth: false }); })); });
    k.at(-10, k.T, .02 * k.osc(t, 5), 1, () => { const y = -k.T - 300; k.line([[0, 0], [0, y]], deep, 5); k.poly([[-26, y], [26, y], [96, y + 62], [-96, y + 62]], '#E8536B'); k.oval(0, y + 62, 92, 12, 0, glow); k.glow(0, y + 90, 480, glow, .6); });
    // the couple: a waltz, they turn by exchanging sides through the front view
    const beat = t * 1.05, sway = k.sin(beat * k.PI), x = (k.tall ? -80 : 10) + 120 * k.sin(t * .28) * (1 - dip), S = k.tall ? 1.05 : 1.15, gy = 400; k.shadow(x, gy + 6, 210, 26);
    const f = k.turn(t, [[16.5, -1], [45.5, 1]], 1, 1), reach = k.pulse(t, 49.6, 52.4, .8), mid1 = 1 - k.abs(f); // f: one real turn around each other, he behind, she with her back to us
    k.at(x, gy, .035 * sway * (1 - dip), S, () => {
      const gap = 74, st = k.sin(beat * k.PI), lift = p => -.05 * k.max(0, p), hold = [0, -330 - 6 * sway];
      const j = k.person((-gap - 14 * dip) * f, -8 * mid1, 530, { look: k.cast.jozef, face: f, lean: .02 + .2 * dip, tilt: .1 + .06 * sway + .1 * dip, feet: [[.07 + .16 * dip, lift(st)], [-.06 - .06 * dip, lift(-st)]], hands: [[k.lerp(.4, .42, dip), k.lerp(-.74, -.62, dip)], [.24 + .05 * dip, k.lerp(-.56, -.46, dip)]], eyes: k.keys(t, [[6, 1], [8, 0], [14, 0], [16, 1]]) * k.blink(t, 2), mouth: .7 });
      const h = k.person((gap + 6 + 34 * dip) * f, 8 * mid1, 490, { look: k.cast.hanna, face: -f, turn: 'back', lean: -.02 - .34 * dip, tilt: .12 - .05 * sway - .25 * dip, feet: [[.07 + .02 * dip, lift(-st)], [-.05 + .08 * dip, lift(st)]], hands: [[k.lerp(k.lerp(.2, .16, dip), -.3, reach), k.lerp(k.lerp(-.84, -.72, dip), -.555, reach)], [k.lerp(-.118, -.05, dip), k.lerp(-.8, -.67, dip)]], eyes: k.blink(t, 5) * (1 - k.seg(dip, .4, .8)), mouth: [.9, 'open', k.seg(dip, .15, .45)], wind: .15 * sway });
    });
    if (offn > 0) k.range(4, i => k.circle((k.tall ? 241 : 336) + i * 58, 74, 12, i === 1 ? deep : mid));
    k.vignette(deep, .4);
  },
};
