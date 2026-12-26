export default {
  uk: 'Перше замовлення завжди живе на горі',
  en: 'The first delivery always lives on top of the hill',
  draw(g, t, k) { // Ruta against gravity
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, C = 5200;
    const d = k.spline(t, [[0, 0], [10, 1500], [20, 2500], [28, 3150], [36, 4000], [42, 4900], [46, 6100], [52, 8700], [60, 12600]]), sp = k.spline(t + .1, [[0, 0], [10, 1500], [20, 2500], [28, 3150], [36, 4000], [42, 4900], [46, 6100], [52, 8700], [60, 12600]]) - d;
    const G = X => -.27 * X + .5 * 260 * Math.log(1 + Math.exp(k.min(40, (X - C) / 260))), Gs = X => (G(X + 20) - G(X - 20)) / 40, Y = 270, y0 = G(d), sl = Gs(d), P = X => [X - d, G(X) - y0 + Y];
    k.bg(k.mix(bg2, pale, .6), k.mix(bg2, pale, .3), bg2); k.circle(300 - t, -330, 74, pale); k.glow(300 - t, -330, 400, glow, .8);
    const top = k.seg(d, 3600, 6000); // the sea appears past the crest
    k.box(k.L, 330 - 260 * top, k.W, 1400, k.mix('#8CC7DA', bg, .3)); k.range(9, i => k.box(-900 + i * 230 + 30 * k.osc(t, 6, i * .2), 350 - 260 * top + (i % 4) * 40, 120, 5, k.a(pale, .8), 3)); k.poly([[-60, 330 - 260 * top], [-20, 290 - 260 * top], [-10, 330 - 260 * top]], pale);
    k.range(7, i => k.cloud(((i * 420 - d * .05) % 2600 + 2600) % 2600 - 1300, -300 + (i % 3) * 90 - (k.tall ? 300 : 0), 260, pale));
    for (let i = k.floor((k.L + d - 500) / 330); i <= (k.R + d + 200) / 330; i++) { // houses hold on to the slope
      const [x, y] = P(i * 330), h = 330 + 170 * k.rand(i), past = i * 330 > C + 300, c = k.pick([k.mix(bg, mid, .35), k.mix(soft, pop, .22), k.mix(bg, '#E9C98F', .5), k.mix(soft, '#8FB7CF', .4)], i), hh = past ? h * .42 : h, yy = y + 230;
      if (i % 5 === 4) { k.tube([[x + 130, yy], [x + 134, y - 150]], [30, 18], k.mix(mid, deep, .5)); k.circle(x + 130, y - 210, 100, k.mix(mid, '#4E8A4A', .3)); k.circle(x + 130, y - 210, 100, k.grain(deep, x + 90, y - 240, x + 230, y - 80)); continue; }
      k.box(x, y - hh, 290, hh + 240, c); k.box(x, y - hh, 290, hh + 240, k.grain(k.a(deep, .5), x + 60, y - hh, x + 420, y + 200)); k.poly([[x - 16, y - hh], [x + 145, y - hh - 80], [x + 306, y - hh]], k.mix(c, pop, .5));
      k.range(6, j => { if (j === 4 && hh < 400) return; const wx = x + 34 + (j % 3) * 82, wy = y - hh + 36 + k.floor(j / 3) * 130; if (wy < y - 90) { k.box(wx, wy, 52, 76, k.mix(c, deep, .45), 5); k.box(wx - 5, wy + 76, 62, 8, pale, 3); if (k.rand(i * 9 + j) > .7) k.range(3, q => k.circle(wx + 10 + q * 16, wy + 70, 11, [pop, mid][q % 2])); } }); k.box(x + 110, y - 158 + 26 * -sl, 74, 190, k.mix(c, pale, .45), [38, 38, 0, 0]); k.box(x + 118, y - 148 + 26 * -sl, 58, 180, k.mix(c, deep, .6), [28, 28, 0, 0]);
    }
    const road = []; for (let X = k.L; X <= k.R + 60; X += 60) road.push(P(X + d)); k.poly([[k.L, 3000], ...road.map(p => [p[0], p[1] - 34]), [k.R + 60, 3000]], k.mix(soft, mid, .35)); k.poly([[k.L, 3000], ...road.map(p => [p[0], p[1] - 8]), [k.R + 60, 3000]], k.mix(mid, deep, .3)); k.poly([[k.L, 3000], ...road.map(p => [p[0], p[1] + 70]), [k.R + 60, 3000]], k.grain(k.a(deep, .7), 0, Y + 40, 0, Y + 420));
    for (let i = k.floor((k.L + d) / 260); i <= (k.R + d) / 260; i++) { const a = P(i * 260), b = P(i * 260 + 120); k.line([[a[0], a[1] + 62], [b[0], b[1] + 62]], k.a(pale, .7), 9); }
    // the jogger, 71, out of principle
    const jd = k.spline(t, [[0, -900], [9, 700], [14, 1950], [19, 3000], [26, 4300], [34, 5500], [60, 9400]]), [jx, jy] = P(jd); if (jx > k.L - 200 && jx < k.R + 200) { const jl = { skin: '#DDA583', hair: '#EDE7DC', style: 'ring', stache: 1, top: 'tee', topC: pale, bot: 'shorts', botC: '#3C7FB1', shoe: pop }; k.person(jx, jy + 4, 330, { look: jl, pose: 'run', dist: jd, mouth: .8, lean: .06 }); }
    // Ruta and the box
    const push = k.pulse(t, 24, 40, 1.5), fly = k.seg(t, 45, 47), ph = d / 110 * (1 - 0) , a0 = fly < 1 ? ph : ph, sway = push * .1 * k.sin(ph);
    k.at(0, Y, Math.atan(sl) + sway * .35, 1, () => {
      k.shadow(0, 6, 150, 12); const wh = x => { k.circle(x, -62, 60, null, deep, 9); k.at(x, -62, d / 62, 1, () => k.range(8, i => k.line([[0, 0], [k.cos(i * k.PI / 4) * 56, k.sin(i * k.PI / 4) * 56]], k.a(deep, .45), 2))); k.circle(x, -62, 8, deep); }; wh(-104); wh(118);
      const H = 330, ped = i => [26 * k.cos(ph + i * k.PI), -62 + 26 * k.sin(ph + i * k.PI)], fr = '#F2C230';
      k.line([[0, -62], ped(1)], k.dark(mid, .3), 8); k.line([[-104, -62], [0, -62], [-32, -150], [-104, -62]], fr, 9, { smooth: false }); k.line([[-30, -140], [84, -152], [0, -62]], fr, 9, { smooth: false }); k.line([[78, -186], [88, -140], [118, -62]], fr, 9); k.circle(0, -62, 19, null, deep, 5); k.line([[-104, -70], [0, -81]], deep, 2.5); k.line([[-104, -54], [0, -43]], deep, 2.5); k.circle(-104, -62, 11, deep); k.line([[78, -186], [104, -196]], deep, 9); k.box(-66, -168, 62, 14, deep, 7);
      const legs = i => fly > 0 ? k.lerp([ped(i)[0] / H, ped(i)[1] / H], [.2 + .06 * i, -.2 - .06 * i + .01 * k.osc(t, .9, i * .3)], fly) : [ped(i)[0] / H, ped(i)[1] / H + .004];
      const p = k.person(0, 0, H, { look: k.cast.ruta, pose: 'sit', seat: .475 + .05 * push, hip: [.05 * push, 0], lean: .5 + .12 * push - .22 * fly, tilt: -.45 + .25 * push + .02 * k.osc(t, 1), hands: [[.3, -.585], [.29, -.58]], feet: [legs(0), legs(1)], mouth: fly > .5 ? 'open' : push > .4 ? -.7 : .2, brow: push * -.7, wind: k.clamp(sp / 45) * 1.1, eyes: push > .8 ? .35 : undefined });
      k.line([[0, -62], ped(0)], k.dark(mid, .2), 8); const [sx, sy] = p.shoulders[0]; k.at(sx - 40, sy + 34, .42 - .2 * fly, 1, () => { k.box(-88, -56, 104, 104, pop, 12); k.box(-88, -56, 104, 104, k.grain(k.dark(pop, .4), -40, -20, -90, 50), 12); k.box(-88, -30, 104, 8, k.dark(pop, .25)); k.circle(-36, 12, 15, pale); });
      k.range(4, i => { const u = k.loop(t, 1.1, i / 4); if (push > .3) k.oval(24 - i * 9 - u * 120, -312 + u * 170 * u - i * 5 - 30 * k.sin(u * 3.1), 4, 7, .9 - u, k.a(pale, push * (1 - u))); });
    });
    if (fly > 0) k.range(6, i => { const u = k.loop(t, .5, i / 6), y = -140 + i * 60; k.line([[k.lerp(k.R, k.L, u), y], [k.lerp(k.R, k.L, u) + 190, y - 60 * sl]], k.a(pale, .55 * fly * k.sin(u * k.PI)), 4); });
  },
};
