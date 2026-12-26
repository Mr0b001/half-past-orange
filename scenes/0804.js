export default {
  uk: 'Ще хвилину він буде чемним собакою',
  en: 'For one more minute he is a good dog',
  draw(g, t, k) { // Bruno, a pigeon, and a loose loop on a wrist
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg, soft, .4), bg2, bg2); k.glow(-420, -300, 700, glow, .8); if (k.tall) { k.cloud(-230 + t * 4, -820, 400, pale, k.a(bg, .8)); k.cloud(250 + t * 2.5, -660, 270, pale, k.a(bg, .8)); }
    k.range(8, i => { const x = -1150 + i * 300; k.box(x, -420, 284, 700, k.mix(bg, mid, .22 + .1 * (i % 2)), 6); k.box(x + 60, -300, 160, 330, k.mix(soft, mid, .12), [80, 80, 0, 0]); k.box(x + 60, -300, 160, 330, k.grain(k.a(mid, .5), x + 60, -200, x + 260, 60), [80, 80, 0, 0]); });
    k.range(6, i => { const v = 70 + 20 * k.rand(i), X = ((k.rand(i + 5) * 2600 + t * v) % 2600) - 1300; k.person(X, 262, 420, { pose: 'walk', dist: t * v, look: { top: 'coat', topC: k.mix(bg, mid, .42), botC: k.mix(bg, mid, .54), hair: k.mix(bg, mid, .6), shoe: k.mix(bg, mid, .6), skin: k.mix(bg, mid, .3), style: ['bob', 'short', 'bun'][i % 3] }, seed: i }); });
    k.box(k.L, 262, k.W, k.B, k.mix(bg, mid, .32)); k.range(9, i => k.line([[k.L, 270 + i * i * 9], [k.R, 270 + i * i * 9]], k.a(mid, .35), 3)); k.range(13, i => k.line([[(i - 6) * 130, 262], [(i - 6) * 330, 1100]], k.a(mid, .35), 3));
    const pY = k.keys(t, [[0, 640], [9, 420], [14, 420], [20, 330], [27, 330], [32, 262], [44, 262], [47, 214]]), wk = k.keys(t, [[0, 0], [9, 220], [14, 220], [20, 310], [27, 310], [32, 378], [44, 378], [47, 426]]), want = k.seg(t, 24, 44), slip = k.keys(t, [[22, 0], [25, .3], [33, .3], [36, .6], [48, .6], [51, 1, 'in2']]);
    k.poly([[-330, 440], [-120, 440], [560, 520], [240, 560]], k.a(deep, .16)); k.shadow(330, 446, 170, 18);
    // Solia, cropped: boots, coat, a hand that waves to a friend
    const wave = k.pulse(t, 34, 44, 1), HX = 310 - 960 * (.13 + .01 * k.osc(t, 5)), HY = 446 - 960 * (.44 - .02 * slip) ; const fall = k.clamp((slip - .6) * 2.5), lie = k.seg(slip, .78, 1), loop = (X, Y, a, b, c) => k.at(X, Y, .2, 1, () => { g.beginPath(); g.ellipse(-6 + 6 * lie, 10, k.lerp(34, 44, lie), k.lerp(46, 17, lie), 0, a, b); g.strokeStyle = c; g.lineWidth = 13; g.lineCap = 'round'; g.stroke(); }), drop = y0 => y0 + k.lerp(slip * 46, 446 - y0, fall);
    loop(HX - 40 * slip, drop(HY), k.PI * .5, k.PI * 1.5, k.mix('#8E2F2A', '#C4453C', fall));
    const S = k.person(310, 446, 960, { look: k.cast.solia, open: [0, wave], face: -1, view: 'side', hands: [[.13 + .01 * k.osc(t, 5), -.44 + .02 * slip], [k.lerp(-.02, .22, wave) + .03 * wave * k.osc(t, .7), k.lerp(-.38, -.77, wave)]], feet: [[.05, 0], [-.05 + .03 * k.osc(t, 9), 0]], tilt: -.1 });
    const [hx, hy] = S.hands[0];
    // Bruno
    const s = 330, bx = -210, by = 452, tremble = want * 2.2 * k.sin(t * 38) * (k.osc(t, 5) > -.3 ? 1 : .2), tilt = k.keys(t, [[53, 0], [54, -.34], [55.4, -.4], [57, -.1]]) + k.keys(t, [[0, -.12], [7, -.12], [8, .06], [12, .06], [13, .3], [16, .3], [17, .02], [26, .02], [27, -.24], [30, -.24], [31, .12], [44, .12], [46, .22]]);
    const D = k.beast(bx + tremble + 26 * k.seg(t, 45, 50), by, s, { look: k.cast.bruno, pose: 'sit', tilt, wag: k.sin(t * (4 + 14 * want)) * (.2 + .5 * want), tongue: t > 15 && t < 23, eyes: t > 24 ? 1 : k.blink(t, 2) });
    const [dx, dy] = D.head; // one raised brow and a drop of longing
    // leash: collar -> loop on the wrist, slack grows
    const lx = k.lerp(hx, hx - 40, slip), ly = drop(hy), cx = bx + 64 + 26 * k.seg(t, 45, 50), cy = by - s * 1.0, sag = 90 + 70 * k.seg(t, 20, 36) + 8 * k.osc(t, 3);
    k.line([[cx, cy], [(cx * 2 + lx) / 3, k.min(436, (cy + ly) / 2 + sag)], [(cx + lx * 2) / 3, k.min(440, (cy + ly) / 2 + sag * .9)], [lx, ly + k.lerp(46, 20, lie)]], '#C4453C', 13); loop(lx, ly, -k.PI * .5, k.PI * .62, '#C4453C'); if (fall > 0) { loop(lx, ly, k.PI * .5, k.PI * 1.5, k.a('#C4453C', k.seg(fall, .35, .7))); }
    // the pigeon: closer than any pigeon has a right to be
    const peck = k.pulse(t, 10, 13, .3) * k.abs(k.sin(t * 5)) + k.pulse(t, 21, 26, .3) * k.abs(k.sin(t * 4)) + k.pulse(t, 38, 43, .3) * k.abs(k.sin(t * 5)), fly = k.seg(t, 53.15, 56.6, 'in2'), off = k.seg(t, 52.8, 53.3), px = pY - 40;
    k.shadow(px + 6, 458, 96 * (1 - fly), 12); k.at(px - 1000 * fly, 458 - 70 * off - 640 * fly - 120 * k.sin(fly * k.PI), -.5 * peck, 1, () => k.bird(0, 0, 235, { pose: 'walk', to: 'fly', u: off, dist: wk, flap: t * 4, face: -1, tilt: -.3 * off }));
    k.range(5, i => { const c = [470, 380, 300, 250, 200][i] - 60, e = [13, 13.4, 24, 41, 42][i]; if (t < e) k.circle(c, 462 + (i % 2) * 9, 7, '#A9763A'); });
    k.range(4, i => { const u = (t - 53 - i * .25) / 5; if (u > 0) k.at(px - 60 + 60 * k.sin(u * 7 + i), 330 + 150 * u, k.sin(u * 8 + i), 1, () => k.oval(0, 0, 22, 6, .3, '#8D97A8')); });
  },
};
