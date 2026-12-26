export default {
  uk: 'Неоновий кіт знову вміє махати хвостом',
  en: 'The neon cat can wag its tail again',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cy = '#5CF0DC', fix = 33;
    k.bg(k.dark(bg, .25), bg, k.mix(bg2, pop, .22)); k.stars({ n: 60, y1: 40 }); k.moon(-330, -350, 46);
    for (const [q, c, y] of [[0, .12, 60], [1, .02, 170]]) k.range(16, i => { const h = 90 + k.rand(i + q * 30) * 190, x = -1200 + i * 155; k.box(x, y + 60 - h, 158, 900, k.mix(bg, bg2, .8 - q * .6)); k.range(6, j => { if (k.rand(i * 9 + j + q * 200) > .62) k.box(x + 24 + (j % 3) * 42, y + 90 - h + (j >> 1) * 44, 17, 24, k.a(glow, .5 + .3 * (k.rand(i + j) > .5 ? k.osc(t, 9, i) : 0)), 2); }); });
    k.at(k.tall ? -20 : 0, k.tall ? 90 : 0, 0, k.tall ? .88 : 1, () => {
    // the roof edge and the scaffold
    k.box(k.L * 1.4, 340, k.W * 1.4, k.B + 500, k.mix(deep, bg, .5)); k.box(k.L * 1.4, 322, k.W * 1.4, 26, k.mix(bg2, deep, .3)); g.fillStyle = k.speck(k.a(mid, .5), .1); g.fillRect(k.L * 1.4, 348, k.W * 1.4, k.B * 1.2); if (k.tall) { k.box(-760, 400, 1520, 16, k.mix(bg2, deep, .45)); k.range(12, i => { const x = -480 + (i % 4) * 268, y = 490 + (i >> 2) * 220, on = [1, 6, 8, 11].includes(i); k.box(x - 12, y - 12, 164, 164, k.mix(deep, mid, .3), 6); k.box(x, y, 140, 140, on ? k.mix(glow, pop, .16) : k.mix(deep, bg2, .35), 3); k.box(x + 65, y, 10, 140, k.mix(deep, mid, .3)); k.box(x, y + 56, 140, 8, k.mix(deep, mid, .3)); if (on) { k.glow(x + 70, y + 70, 150, glow, .28); k.poly([[x, y], [x + 40, y], [x + 16, y + 140], [x, y + 140]], k.a(pop, .4)); } k.box(x - 20, y + 152, 180, 12, k.mix(bg2, deep, .3), 3); }); k.beast(-480 + 268 + 104, 642, 60, { look: { kind: 'cat', color: '#D98A3A' }, pose: 'sit', face: 1, wag: k.sin(t * 1.6), tilt: -.3, amb: .2 }); }
    const st = k.mix(deep, mid, .3); for (const x of [-330, -110, 110, 330]) k.line([[x, 330], [x, -330]], st, 9); for (const y of [-300, -90, 120]) k.line([[-360, y], [360, y]], st, 8); for (let i = 0; i < 3; i++) k.line([[-330 + i * 220, 330], [-110 + i * 220, 120]], st, 5);
    const flick = t < fix ? 0 : t < fix + 2.4 ? (k.sin(t * 37) + k.sin(t * 23) > .2 ? .8 : .12) : 1, hum = .93 + .07 * k.osc(t, .31);
    const neon = (p, c, on, w = 13, sharp) => { const o = on * hum, S = { smooth: !sharp }; k.line(p.map(([a, b]) => [a + 5, b + 7]), k.a(deep, .45), w, S); k.line(p, k.mix(k.mix(mid, deep, .45), c, o * .9), w, S); if (o > .05) { k.blend('screen', () => { k.line(p, k.a(c, .13 * o), w * 5, S); k.line(p, k.a(c, .28 * o), w * 2.6, S); }); k.line(p, k.mix(c, '#FFFFFF', .75 * o), w * .36, S); } };
    const wag = k.seg(t, fix + 3, fix + 6) * k.sin((t - fix - 3) * 2.2), look = k.keys(t, [[36, -.2], [39, 1], [55, 1]]), wink = 1 - k.pulse(t, 52, 53.4, .3);
    k.glow(-20, 20, 560, pop, .4 * hum); k.glow(270, 160, 330, cy, .4 * flick);
    // body, head, ears
    neon([[-190, 300], [-215, 160], [-160, 20], [-120, -70]], pop, 1); neon([[-190, 300], [0, 312], [170, 300]], pop, 1); neon([[90, -70], [150, 40], [205, 170], [170, 300]], pop, 1);
    neon([[-120, -70], [-190, -150], [-175, -250], [-120, -290], [-15, -262], [90, -290], [145, -250], [160, -150], [90, -70], [-15, -40], [-120, -70]], pop, 1); neon([[-172, -252], [-180, -348], [-104, -290]], pop, 1, 13, 1); neon([[142, -252], [150, -348], [74, -290]], pop, 1, 13, 1); neon([[-158, -276], [-162, -318], [-128, -290]], cy, .9, 6, 1); neon([[128, -276], [132, -318], [98, -290]], cy, .9, 6, 1); for (const [x, y] of [[-190, 230], [-150, 0], [170, 60], [190, 250], [-176, -200], [146, -200], [-15, -40]]) { k.box(x - 9, y - 5, 18, 10, k.mix(deep, soft, .45), 3); }
    neon([[-90, 300], [-96, 215], [-60, 185], [-24, 215], [-30, 300]], pop, 1, 10); neon([[10, 300], [4, 215], [40, 185], [76, 215], [70, 300]], pop, 1, 10);
    for (const s of [-1, 1]) { const x = -15 + s * 72; neon([[x - 30, -170], [x, -170 - 30 * wink], [x + 30, -170], [x, -170 + 26 * wink], [x - 30, -170]], glow, 1, 7); if (wink > .3) k.oval(x + 14 * look, -166 + 10 * k.max(0, look), 7, 17 * wink, 0, glow); for (const d of [0, 1]) neon([[-15 + s * 60, -100 + d * 16], [-15 + s * 185, -118 + d * 40]], soft, .9, 4); }
    neon([[-40, -92], [-15, -76], [10, -92]], pop, 1, 7);
    // tail: base at the body, swings once it is alive
    // a neon tail cannot bend: three glass tails take turns, that is how signs wag
    const tails = [-1, 0, 1].map(b => { let X = 178, Y = 282; const q = [[X, Y]]; k.range(8, i => { const u = i / 7, a = -.1 - u * 2.1 + b * (u - .1) * .75; X += k.cos(a) * 42; Y += k.sin(a) * 42; q.push([X, Y]); }); return q; }), lit = b => flick * k.E.soft(k.clamp(1.25 - 1.5 * k.abs(wag - b))); [-1, 0, 1].sort((a, b) => lit(a) - lit(b)).forEach(b => neon(tails[b + 1], cy, lit(b), 14));
    // the electrician on a ladder
    const up = k.keys(t, [[2, 0], [9, 1], [40, 1], [49, 0]]), climb = up * 170, walk = k.seg(t, 50, 60, 'in2') * 330, lx = 470, y0 = 326 - climb, step = k.sin(climb / 170 * k.PI * 5) * .05;
    k.line([[lx - 70, 330], [lx - 28, -60]], soft, 8); k.line([[lx + 28, 330], [lx + 42, -60]], soft, 8); k.range(9, i => { const u = i / 8.5; k.line([[lx - 65 + u * 38, 296 - u * 330], [lx + 30 + u * 12, 296 - u * 330]], k.mix(soft, mid, .3), 7); }); k.shadow(lx - 20, 334, 90, 8);
    const work = k.seg(t, 11.7, 12.3) * (1 - k.seg(t, fix, fix + .6)), wk = k.seg(t, 50, 50.6), q = k.seg(t, 49, 49.4), down = k.seg(t, 49, 49.6), tw = k.sin(t * 5) * .02 * work, look0 = { skin: '#C98B6B', hair: '#2A2430', style: 'short', stache: 1, top: 'jacket', topC: '#E0A53A', botC: '#33507E', hat: 'cap', hatC: '#E0A53A', bulk: 1.1 };
    const p = k.person(lx + 10 + walk, y0, 262, { look: look0, face: k.turn(t, [[49.3, 1]], -1, .6), amb: .2, pose: 'stand', to: 'walk', u: wk, dist: walk, reach: 1 - down, grip: k.lerp(.85, .3, down), feet: t >= 50 ? undefined : [[k.lerp(.05, .035, q), -.13 * k.max(0, step * 20) * (up < 1)], [k.lerp(-.01, -.035, q), -.13 * k.max(0, -step * 20) * (up < 1)]], hands: [[.25 + tw, k.lerp(-.68, -.8, work) + tw - .06 * k.max(0, -step * 20) * (up < 1)], [.21, -.6 - .06 * k.max(0, step * 20) * (up < 1)]], lean: .06 * up, tilt: k.keys(t, [[33, 0], [36, -.35], [41, -.2], [44, .1]]) });
    if (work > .5) { k.glow(p.hands[0][0], p.hands[0][1], 90, glow, (.5 + .4 * k.wob(t, 1, 9)) * (2 * work - 1)); k.range(9, i => { const u = k.loop(t, .8, i * .23), a = i * 1.9; k.circle(p.hands[0][0] + k.cos(a) * 60 * u, p.hands[0][1] + k.sin(a) * 40 * u + 150 * u * u, 3.4 * (1 - u) * (2 * work - 1), glow); }); }
    });
    k.vignette(deep, .5);
  },
};
