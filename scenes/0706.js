export default {
  uk: 'У склянці з’явилась шоста щітка',
  en: 'A sixth toothbrush has appeared in the glass',
  draw(g, t, k) { // macro: a bathroom shelf society
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 330;
    k.bg(k.mix(bg, pale, .4), bg2); for (let j = -9; j < 5; j++) for (let i = -9; i < 9; i++) { const x = i * 190 + (j % 2) * 95; k.box(x, Y - 120 * (j + 1) - 20, 182, 112, k.a(k.rand(i * 9 + j) > .7 ? mid : pale, .22), 8); }
    k.blend('soft-light', () => k.poly([[k.L, -500], [200, -900], [760, 330], [-160, 330]], k.a(glow, .9)));
    k.box(k.L, Y, k.W, 54, pale); k.box(k.L, Y, k.W, 54, k.grain(k.a(mid, .55), 0, Y + 8, 0, Y + 70)); k.box(k.L, Y + 54, k.W, k.B, k.mix(mid, bg, .3)); k.box(k.L, Y + 54, k.W, 60, k.lin(0, Y + 54, 0, Y + 114, k.a(deep, .35), k.a(deep, 0)));
    if (k.tall) for (const x of [-520, 20]) { k.box(x, Y + 130, 500, 380, k.mix(mid, bg, .18), 16); k.box(x, Y + 130, 500, 380, k.grain(k.a(deep, .4), 0, Y + 220, 0, Y + 620), 16); k.box(x + 24, Y + 154, 452, 332, null, 10, k.a(pale, .22), 4); k.shadow(x + 250, Y + 268, 60, 8); k.box(x + 190, Y + 236, 120, 22, glow, 11); }
    const Z = k.tall ? 1.12 : 1.22; k.at(-30, Y - Y * Z, 0, Z, () => {
    // neighbours: soap that has seen a lot, tube of paste
    k.shadow(-520, Y + 8, 130, 12); k.blob([[-640, Y], [-650, Y - 50], [-590, Y - 84], [-450, Y - 84], [-396, Y - 50], [-404, Y]], '#E3A0A8'); k.blob([[-640, Y], [-650, Y - 50], [-590, Y - 84], [-450, Y - 84], [-396, Y - 50], [-404, Y]], k.grain('#B8627A', -540, Y - 70, -420, Y + 20)); k.range(4, i => k.circle(-600 + i * 44, Y - 88 - 5 * k.abs(k.sin(t * .7 + i)), 15 + 5 * k.sin(i * 2), k.a('#FFFFFF', .8)));
    k.at(500, Y, -.1, 1, () => { k.box(-40, -70, 80, 70, pale, 6); k.poly([[-62, -76], [62, -76], [86, -400], [-86, -400]], k.mix(pop, pale, .1)); k.poly([[-62, -76], [62, -76], [86, -400], [-86, -400]], k.grain(k.dark(pop, .4), 0, -300, 110, -60)); k.box(-92, -420, 184, 26, k.dark(pop, .1), 4); k.oval(0, -250, 44, 60, 0, pale); k.blob([[-14, -230], [-22, -270], [0, -290], [22, -270], [14, -230], [0, -210]], k.mix(pop, pale, .5)); });
    // arrival
    const come = k.seg(t, 7.6, 13, 'soft'), drop = k.seg(t, 13.4, 14, 'in2'), away = k.seg(t, 15.2, 17, 'back') * (1 - k.seg(t, 30, 37)), near = k.seg(t, 44, 50), hit = t > 14 ? Math.exp(-(t - 14) * 2.2) * k.sin((t - 14) * 22) : 0;
    const bow = k.keys(t, [[24, 0], [25, 1], [27, 1], [28, 0]]);
    const B = [['#E9A92B', 460, -.3, -96], [pop, 500, -.13, -50], ['#5C7F5A', 420, .02, -8], ['#B23A5B', 330, .15, 36], ['#8C6BD1', 290, .27, 72]], gx = 0;
    const brush = (c, h, bristle, i, bend, blink) => { const pts = [[0, 0], [2, -h * .4], [bend * 34, -h * .75], [bend * 95, -h]]; k.tube(pts, [28, 26, 20, 26], c); k.tube([[-6, -10], [-4, -h * .4], [bend * 34 - 5, -h * .72]], 5, k.a(pale, .5)); k.at(bend * 95, -h, bend * .5, 1, () => { k.box(-17, -84, 34, 92, c, 15); k.range(5, j => { k.box(14, -80 + j * 16, 38, 13, j % 2 ? bristle : pale, 4); }); k.oval(2, -62, 4.4, 6 * blink, 0, deep); k.oval(-8, -62, 4.4, 6 * blink, 0, deep); const m = away * (i < 5 ? -1 : 0) + near; k.line([[-9, -44 - m * 2], [-3, -44 + m * 4], [3, -44 - m * 2]], deep, 3.4); }); };
    // glass back
    k.shadow(gx, Y + 10, 210, 16); k.oval(gx, Y - 300, 172, 24, 0, k.a(pale, .7)); k.poly([[-172, Y - 300], [172, Y - 300], [138, Y], [-138, Y]], k.a(pop, .1));
    B.forEach(([c, h, a, x], i) => { const lean = a - away * (.17 + .07 * (4 - i) * .4) + near * [.16, .18, .08, 0, -.02][i] + hit * .06 + .012 * k.wob(t, i, .8) - .1 * bow * (i === 3 ? -1 : 0), bend = -.35 * away + [.35, .35, .3, .15, .12][i] * near + .06 * k.osc(t, 3 + i * .3, i * .2); k.at(x, Y - 26, lean, 1, () => brush(c, h, k.mix(c, pale, .5), i, bend, k.blink(t, i))); });
    // the new one, still with its price tag thread
    const inn = come, [ax, ay] = k.arc([980, -360], [112, Y - 300], come, 90), nx = ax, ny = ay + drop * 274, sc = k.lerp(1.1, 1, come), shy = k.keys(t, [[15, 0], [17, .3], [23, .3], [25, -.14], [27, -.14], [29, .22], [38, .22], [46, -.06]]);
    const nw = () => k.at(nx, ny, k.lerp(.7, .34, come) * (1 - .35 * near) + shy * .2 + hit * .12, sc, () => brush('#E8637C', 400, '#F7C9D0', 5, .15 + shy * .6 - .15 * near, t < 13 ? 1 : k.blink(t, 9) * (t > 17 && t < 23 ? .5 : 1)));
    const let0 = k.seg(t, 14.15, 14.45), lf = k.seg(t, 14.35, 17, 'in2'), hx = nx + 116 + 1300 * lf, hy = ny - 250 - 560 * lf; nw(); if (come > 0 && lf < 1) { k.hand(hx + 130, hy - 60, 270, { rot: 2.75, flip: true, pose: ['pinch', 'open', .8 * let0], skin: '#C98B6B', sleeve: '#F3E6EE', amb: 0 }); }
    // glass front: water line, highlights
    k.poly([[-150, Y - 104 + 5 * hit], [150, Y - 104 - 5 * hit], [138, Y], [-138, Y]], k.a(pop, .2)); k.oval(0, Y - 104, 150, 15, 0, k.a(pale, .45)); k.poly([[-172, Y - 300], [172, Y - 300], [138, Y], [-138, Y]], k.a(pale, .16)); k.box(-140, Y - 18, 280, 20, k.a(pale, .75), 8); k.poly([[-146, Y - 280], [-118, Y - 280], [-96, Y - 34], [-112, Y - 34]], k.a('#FFFFFF', .6)); k.oval(0, Y - 300, 172, 24, 0, null, k.a('#FFFFFF', .95), 6);
    // a drop slides down when everyone relaxes
    const dr = k.seg(t, 38, 47, 'in2'); if (t > 37) k.oval(96 - 16 * dr, Y - 276 + 236 * dr, 8, 12, 0, k.a('#FFFFFF', .9 * (1 - k.seg(t, 46, 47))));
    }); k.glow(-300, -420, 420, glow, .3 + .1 * k.osc(t, 13)); k.vignette(mid, .35);
  },
};
