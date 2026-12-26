export default {
  uk: 'Сьомий раз. Тіні вже вклонились одна одній',
  en: 'The seventh time their shadows bowed',
  draw(g, t, k) { // medium: one white sheet across a yard passage. He is behind it, she is in front
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 400, brick = k.mix(mid, bg, .5);
    const lift = k.anti(t, 47, 49.4, .06, .1) * (1 - k.seg(t, 55, 58.6)), gust = .35 + .5 * k.pulse(t, 44, 58, 2);
    // yard behind the sheet: low sun, wall, a gate, a cat who saw everything
    k.bg(k.mix(bg2, pale, .5), bg2, bg); k.circle(110, -40, 104, pale); k.glow(110, -40, 760, glow, 1); k.range(5, i => { const x = -560 + i * 230, h = 150 + 120 * k.rand(i); k.box(x, 190 - h, 224, h + 60, k.mix(bg, mid, .18 + .1 * (i % 2))); }); k.box(-600, 210, 1200, 60, k.mix(bg, mid, .3)); k.range(16, i => k.box(-600 + i * 76, 150, 60, 116, k.mix(mid, bg, .45), [20, 20, 0, 0]));
    k.box(k.L, 262, k.W, k.B, k.mix(bg, soft, .35)); k.range(9, i => k.range(4, j => k.oval(-900 + i * 230 + (j % 2) * 100, 300 + j * 56, 70 + j * 10, 9 + j * 2, 0, k.a(mid, .16))));
    k.beast(210, 268, 60, { look: { kind: 'cat', color: '#6B4A3A' }, pose: 'sit', face: k.turn(t, [[51, 1]], -1) });
    // his case is the last thing to leave the yard
    const leave = k.seg(t, 45.5, 52, 'in'); if (t > 45 && leave < 1) { const x = -190 - 330 * leave, d = 330 * leave; k.at(x + 30, 292, -.08, .62, () => { const c = [[-60, 0], [-86, -110], [-52, -190], [-66, -270], [-26, -340], [-16, -440], [18, -440], [26, -340], [64, -270], [50, -190], [84, -110], [58, 0]]; k.blob(c, '#7B4A5C'); k.blob(c, k.grain(k.a(deep, .8), 0, -200, -90, 0)); }); k.person(x, 296, 280, { look: k.cast.teo, pose: 'walk', dist: d, face: -1, amb: .1 }); }
    // two house walls make the passage
    const side = s => { k.box(s < 0 ? k.L - 20 : 470, k.T - 20, s < 0 ? -470 - k.L + 20 : k.R - 450, Y + 0 - k.T, k.mix(brick, deep, s < 0 ? .02 : .2)); k.poly(s < 0 ? [[-470, k.T], [-410, k.T], [-410, 300], [-470, Y - 20]] : [[470, k.T], [410, k.T], [410, 300], [470, Y - 20]], k.mix(brick, deep, .34)); for (let i = 0; i < 9; i++) for (let j = 0; j < 14; j++) if (k.rand(i * 14 + j + s * 200) > .7) k.box(s < 0 ? -560 - i * 90 : 484 + i * 90, k.T + 30 + j * 74, 74, 30, k.a(k.mix(soft, mid, .4), .35), 4); }; side(-1); side(1);
    if (!k.tall) { k.box(-820, -250, 210, 290, k.mix(pale, brick, .3), 6); k.box(-802, -232, 174, 254, k.mix(pop, glow, .35)); k.glow(-715, -110, 300, glow, .55); k.line([[-715, -232], [-715, 22]], k.mix(pale, brick, .3), 10); k.line([[-802, -110], [-628, -110]], k.mix(pale, brick, .3), 10); k.box(610, -200, 210, 290, k.mix(pale, brick, .5), 6); k.box(628, -182, 174, 254, k.mix(deep, pop, .4)); k.box(596, 88, 238, 40, '#A8603E', 6); k.range(6, i => { k.tube([[620 + i * 38, 92], [616 + i * 38 + 6 * k.osc(t, 3, i * .2), 60], [624 + i * 38 + 9 * k.osc(t, 3, i * .2), 34]], [7, 6, 4], '#6E8A46'); k.circle(624 + i * 38 + 9 * k.osc(t, 3, i * .2), 30, 14, i % 2 ? '#C8504F' : pale); }); }
    k.poly([[k.L - 20, Y - 20], [-470, Y - 20], [-410, 300], [410, 300], [470, Y - 20], [k.R + 20, Y - 20], [k.R + 20, k.B + 40], [k.L - 20, k.B + 40]], k.mix(bg, mid, .24)); k.range(8, i => k.range(5, j => k.oval(-1000 + i * 290 + (j % 2) * 130, 430 + j * 62, 96, 13, 0, k.a(mid, .22))));
    // the sheet: pegged to a line, it breathes, then flies
    const L = -372, R = 372, T = -318, B = 330, W = (u, v) => { const a = v * v, w = k.sin(u * 5 - t * 1.7) * 14 * gust + k.sin(u * 9 - t * 2.6) * 6 * gust, up = lift * a * (560 + 60 * k.sin(u * 4 - t * 4)); return [k.lerp(L, R, u) + a * (26 * k.sin(t * 1.1) * gust + 90 * lift * (u - .3)), T + 14 * k.sin(u * k.PI * 6) ** 2 * .6 + v * (B - T) + a * w * 1.4 - up]; };
    const E = []; for (let i = 0; i <= 14; i++) E.push(W(i / 14, 0)); for (let i = 1; i <= 8; i++) E.push(W(1, i / 8)); for (let i = 13; i >= 0; i--) E.push(W(i / 14, 1)); for (let i = 7; i >= 1; i--) E.push(W(0, i / 8));
    k.poly([[L + 10, Y - 26], [R - 10, Y - 26], [R + 60, Y + 40], [L - 60, Y + 40]], k.a(mid, .3 * (1 - lift * .7))); k.line([[-440, T - 34], [0, T + 4], [440, T - 30]], deep, 5);
    const cloth = k.mix(pale, glow, .22); k.poly(E, cloth); k.clip(E, () => {
      k.glow(110, -40, 520, '#FFFFFF', .75);
      // two shadows on one cloth. His is behind and large, hers comes from the bright window
      const hx = k.keys(t, [[1.5, 760], [9, 190], [35.5, 190], [44, -700]]), hw = 1 - k.seg(t, 8.6, 9) + k.seg(t, 35.5, 35.9), rw = 1 - k.seg(t, 13.2, 13.6) + k.seg(t, 36.4, 36.8), rb = k.pulse(t, 25, 28, .7), bowH = k.anti(t, 29.6, 31.2) * (1 - k.seg(t, 33, 34.6)), pol = k.pulse(t, 22.6, 27.6, .7), rx = k.keys(t, [[5, -900], [13.6, -168], [36.4, -168], [44.6, 900]]);
      const bowR = k.anti(t, 27.6, 29.2) * (1 - k.seg(t, 32.6, 34.2)), sh = k.mix(mid, deep, .35);
      k.layer(q => { const H = 640; k.at(hx, 366, .42 * bowH * -1, 1, () => { k.at(0, 0, 0, 1, () => { k.person(0, 0, H, { look: { ...k.cast.teo, top: 'coat' }, pose: 'stand', to: 'walk', u: hw, dist: 760 - hx, face: -1, lean: .0, amb: 0, tilt: .5 * bowH, hands: [[.3, -.6], [-.17, -.6]], reach: [pol, 1] }); const c = [[40, -60], [4, -190], [44, -290], [30, -380], [76, -470], [86, -640], [128, -640], [134, -470], [186, -380], [170, -290], [210, -190], [170, -60]]; k.blob(c, deep); }); });
        k.at(rx, 372, .4 * bowR, 1, () => { k.person(0, 0, 520, { look: { ...k.cast.ruta }, pose: 'stand', to: 'walk', u: rw, dist: rx + 900, face: 1, amb: 0, tilt: .5 * bowR, hands: [[.3, -.6], undefined], reach: [rb, 0] }); k.box(-128, -400, 90, 130, deep, 14); });
        q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = sh; q.fillRect(0, 0, q.canvas.width, q.canvas.height); }, { alpha: .62 });
      k.range(9, i => { const u = (i + .5) / 9; k.tube([W(u, .02), W(u + .012 * k.sin(t + i), .5), W(u + .02 * k.sin(t * 1.7 + i), 1)], [4, 16, 34], k.a(i % 2 ? '#FFFFFF' : k.mix(mid, soft, .4), i % 2 ? .28 : .16)); });
    });
    k.line(E.slice(22, 37), k.a(mid, .45), 9, { smooth: true }); k.range(5, i => { const [x, y] = W(.02 + i * .24, 0); k.box(x - 6, y - 22, 12, 40, '#B5703E', 3); });
    // Ruta in front, in full colour. She waits for a shadow to go first
    const X = k.keys(t, [[3.6, -1050], [13, -330], [36.4, -330], [46, 1080]]), mv = 1 - k.seg(t, 12.6, 13) + k.seg(t, 36.4, 36.8), bw = k.anti(t, 27.6, 29.2) * (1 - k.seg(t, 32.6, 34.2)), after = k.pulse(t, 25, 27.8, .6), see = k.seg(t, 17, 17.8);
    k.poly([[X - 40, Y + 34], [X + 40, Y + 34], [X - 150, Y + 92], [X - 250, Y + 92]], k.a(k.mix(mid, deep, .4), .32)); const p = k.person(X, Y + 36, 560, { look: k.cast.ruta, pose: 'stand', to: 'walk', u: mv, dist: X + 1050, face: 1, amb: .03, lean: .52 * bw, tilt: .3 * bw - .1 * see * (1 - bw), hip: [-.05 * bw, 0], hands: [k.lerp(k.lerp([.05, -.42], [.1, -.5], bw), [.31, -.62], after), k.lerp([-.03, -.42], [.08, -.62], bw)], reach: 1 - mv, open: [after, 0], gaze: [.7, -.35 * (1 - mv)], brow: k.pulse(t, 17, 27, .5) * .9, mouth: k.keys(t, [[17, 0], [21, .1], [24, .8], [60, .8]]), wind: .1 + .3 * k.pulse(t, 44, 50, 1) });
    k.at((p.shoulders[1][0] + p.hip[0]) / 2 - 52, (p.shoulders[1][1] + p.hip[1]) / 2, .5 * bw, 1, () => { k.box(-62, -84, 100, 150, '#E0AE2E', 14); k.box(-62, -84, 100, 150, k.grain(k.a('#8A5A1E', .8), 0, -20, -80, 90), 14); k.box(-62, -84, 100, 34, k.light('#E0AE2E', .2), 12); k.line([[-40, -20], [16, -20]], k.a(deep, .35), 5); });
    // petals of a loosened peg fall, a leaf crosses the empty yard
    if (t > 48) { const u = (t - 48) / 9; k.at(420 - 700 * u, 120 + 250 * u + 40 * k.sin(u * 14), u * 9, 1, () => k.blob([[-20, 0, 1], [0, -12], [22, 0, 1], [0, 11]], '#C99A2E')); }
    k.vignette(k.mix(mid, deep, .4), .34);
  },
};
