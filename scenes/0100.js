export default {
  uk: 'Голка читає по колу й не губить рядок',
  en: 'The needle reads in circles and never loses its line',
  draw(g, t, k) { // macro: the groove is a landscape
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, lift = k.anti(t, 53.6, 57.2, .02, .04), trav = t * 150, rock = 24.6;
    k.bg(k.mix(bg2, mid, .25), k.mix(bg2, mid, .5)); k.moon(-520, -340, 58);
    k.range(9, i => k.circle(k.lerp(-820, 860, k.rand(i)), -400 + k.rand(i + 9) * 260, 30 + k.rand(i + 20) * 60, k.a(i % 2 ? glow : mid, .1)));
    // out of focus, two people dance; the crackle interrupts them
    const freeze = k.pulse(t, 24.8, 29, .5), da = t * .5 - .4 * freeze, dx = -90 + 60 * k.sin(t * .33);
    k.at(dx - (k.tall ? 0 : 30), 30, .05 * k.sin(t * 1.05) * (1 - freeze), 1, () => { const f = k.clamp(k.cos(da) * 5, -1, 1); /* they turn slowly round each other */ k.glow(0, -180, 420, glow, .3); k.person(-46 * f, 0, 470, { look: { topC: k.mix(mid, pop, .4), botC: deep, hair: deep, style: 'short' }, face: f, hands: [[.26, -.62], [.2, -.5]], amb: .62, tilt: .12 + .1 * freeze, mouth: [.4, 'open', k.clamp(freeze * 2 - .6)] }); k.person(56 * f, 0, 430, { look: { top: 'dress', topC: k.mix(pop, pale, .2), legs: '#C98B6B', hair: '#5A2A22', style: 'bun' }, face: -f, turn: 'back', hands: [[.2, -.74], [.24, -.6]], amb: .5, tilt: .16 - .3 * freeze }); });
    // groove walls: louder and quieter music
    const loud = u => k.clamp(.22 + .5 * k.noise(u / 900, 0) + .8 * k.seg(u, 4600, 6600) - 1.1 * k.seg(u, 7500, 8300), .04, 1.25);
    const H = (u, j) => loud(u) * (34 * k.sin(u / 58 + j * .35) + 15 * k.sin(u / 21 + j * .8) + 22 * k.sin(u / 171 + j));
    const front = 5, Y = j => -40 + j * j * 9.5 + j * 26, ridge = j => {
      const s = .35 + j * .13, pts = [], y0 = Y(j); const nx = k.L - 20, w = k.W + 46, m = 90, cv = x => x * x * .00004; for (let i = 0; i <= m; i++) { const x = nx + w * i / m; pts.push([x, y0 + H(x / s + trav, j) * s + cv(x) * (j + 2)]); }
      const low = j === 7 ? [[k.R + 30, k.B + 10], [k.L - 30, k.B + 10]] : Array.from({ length: 9 }, (_, i) => { const x = k.R + 30 - (k.W + 60) * i / 8; return [x, Y(j + 1) + 95 * (s + .13) + cv(x) * (j + 3) + 14]; }), all = [...pts, ...low];
      const c = k.mix(deep, bg2, .16 + .1 * (j % 2) + (7 - j) * .055); k.poly(all, c); k.poly(all, k.grain(k.a(deep, .85), 0, y0 - 10, 30, y0 + 130)); k.line(pts, k.mix(k.mix(mid, soft, j * .1), glow, .22 + .3 * loud(trav)), 2 + j * .8); return pts;
    };
    for (let j = 0; j <= front; j++) ridge(j);
    const s = .35 + front * .13, yAt = x => Y(front) + H(x / s + trav, front) * s, bx = (rock * 150 - trav) * s; // a boulder of dust
    const bump = k.sin(k.clamp((t - rock + .28) / .8) * k.PI) * 74, tipY = yAt(0) - bump - lift * 300;
    if (k.abs(bx) < 1200) k.at(bx, yAt(bx) - 26, bx * .012, 1, () => { // fluff: a knot of threads
      const c = k.mix(soft, pale, .25), R = i => 40 + 12 * k.rand(i + 60), P = Array.from({ length: 13 }, (_, i) => [k.cos(i / 13 * k.TAU) * R(i) * 1.15, k.sin(i / 13 * k.TAU) * R(i)]);
      k.range(34, i => { const a = i / 34 * k.TAU + k.rand(i) * .2, r = 48 + 22 * k.rand(i + 9), b = a + .5 * (k.rand(i + 30) - .3); k.line([[k.cos(a) * 34, k.sin(a) * 30], [k.cos(a) * r * .9, k.sin(a) * r * .8], [k.cos(b) * r * 1.12, k.sin(b) * r]], k.a(c, .75), 1.8); });
      k.blob(P, k.mix(soft, mid, .3)); k.blob(P, k.grain(deep, -10, -30, 30, 50)); k.range(9, i => { const a = i * 2.3; k.line([[k.cos(a) * 34, k.sin(a) * 26], [k.cos(a + 1.2) * 14, k.sin(a + 1.2) * 16], [k.cos(a + 2.6) * 32, k.sin(a + 2.6) * 28]], k.a(c, .6), 2.2); });
    });
    // stylus
    k.glow(0, tipY, 130 + 90 * loud(trav), pop, .55 * (1 - lift)); k.at(0, tipY, .02 * k.sin(t * 9) * (1 - lift) - lift * .06, 1, () => {
      k.tube([[14, -128], [260, -250], [620, -330], [1300, -400]], [58, 66, 96, 120], k.mix(mid, soft, .4)); k.tube([[14, -112], [260, -232], [620, -306], [1300, -370]], [20, 24, 40, 50], k.a(deep, .4)); // cartridge under the headshell, finger lift, screws
      k.blob([[236, -276, 1], [640, -290, 1], [612, -204], [560, -186], [320, -176], [262, -190]], k.mix(deep, mid, .3)); k.blob([[236, -276, 1], [640, -290, 1], [612, -204], [560, -186], [320, -176], [262, -190]], k.grain(deep, 300, -250, 420, -170)); k.line([[268, -222], [600, -236]], k.mix(pop, pale, .3), 7); 
      k.tube([[230, -372], [120, -368], [50, -384], [6, -424]], [30, 24, 21, 17], k.mix(soft, pale, .3)); k.tube([[230, -364], [120, -360], [52, -376]], [9, 8, 5], k.mix(mid, deep, .2));
      const sh = [[184, -290, 1], [176, -372], [214, -448], [330, -486], [620, -500], [1500, -540, 1], [1500, -330, 1], [700, -286], [420, -262]]; k.blob(sh, pop); k.blob(sh, k.grain(k.dark(pop, .5), 420, -440, 360, -262)); k.line([[212, -424], [250, -456], [340, -472], [640, -486], [1500, -522]], k.mix(pop, pale, .65), 6); k.line([[186, -302], [420, -276], [700, -300], [1500, -342]], k.dark(pop, .55), 5);
      for (const [x, y] of [[372, -398], [520, -408]]) { k.oval(x + 3, y + 5, 27, 23, 0, k.dark(pop, .5)); k.oval(x, y, 25, 21, 0, k.mix(soft, pale, .4)); k.line([[x - 15, y + 8], [x + 15, y - 8]], deep, 6); } k.range(3, i => k.oval(660 + i * 62, -412 - i * 3, 17, 30, .1, k.dark(pop, .45)));
      k.box(-32, -150, 66, 74, soft, 10); k.box(-32, -150, 66, 74, k.grain(mid, 6, -130, -34, -80), 10); k.poly([[-26, -78], [28, -78], [3, 0], [-3, 0]], pale); k.poly([[2, -78], [28, -78], [3, 0]], k.mix(mid, pop, .4)); k.line([[-14, -70], [-2, -14]], '#FFFFFF', 4);
    });
    const au = (t - rock) / 1.6; if (au > 0 && au < 1) k.range(9, i => k.circle(-20 + k.cos(i * 1.9) * 210 * au * (0.5 + k.rand(i)), tipY - 30 - k.abs(k.sin(i * 1.3)) * 200 * au + 230 * au * au, 7 * (1 - au) + 1, soft));
    ridge(6); ridge(7);
    // the finger that ends the song
    const fin = k.seg(t, 50.4, 53.3, 'out2'); if (fin > 0) { const R = 2.25, S = 290, [px, py] = [.696 * S, .222 * S], tx = 26, ty = tipY - 404, [ox, oy] = k.arc([560, -520], [0, 0], fin, 40); k.hand(tx + ox - (px * k.cos(R) + py * k.sin(R)), ty + oy - (px * k.sin(R) - py * k.cos(R)), S, { rot: R, flip: true, pose: 'pinch', skin: '#C98B6B', amb: .12, sleeve: k.mix(pop, pale, .2) }); }
    k.vignette(deep, .6);
  },
};
