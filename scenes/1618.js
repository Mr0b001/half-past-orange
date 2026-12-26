export default {
  uk: 'Ложка двадцять років вважає його кажаном',
  en: 'For twenty years the spoon has taken him for a bat',
  draw(g, t, k) { // Omar eats after work; the spoon looks back
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg, mid, .2), bg); for (let i = -11; i < 12; i++) for (let j = -12; j < 13; j++) if ((i + j) % 2) k.box(i * 96, j * 96, 96, 96, k.a(i % 2 ? pop : pale, .26)); g.fillStyle = k.speck(k.a(pale, .3), .1); k.g.fillRect(k.L, k.T, k.W, k.H);
    // bowl of soup below
    const bx = 60, by = 560, dip = k.pulse(t, 33, 38, 1.1); k.oval(bx + 20, by + 36, 640, 300, 0, k.a(deep, .3)); k.oval(bx, by, 630, 292, 0, '#FFFFFF'); k.oval(bx, by, 630, 292, 0, k.grain(k.a(mid, .5), bx, by, bx + 500, by + 180)); k.oval(bx, by, 520, 230, 0, k.mix(pop, bg, .12)); k.oval(bx, by, 508, 220, 0, '#D9573F'); k.range(9, i => k.oval(bx - 380 + i * 92 + 6 * k.osc(t, 5, i * .2), by - 130 + 60 * k.rand(i + 1), 36 + 20 * k.rand(i), 13, .1, k.a(glow, .55))); k.range(6, i => k.blob([[bx - 300 + i * 120, by - 90 + 30 * (i % 2)], [bx - 270 + i * 120, by - 112 + 30 * (i % 2)], [bx - 246 + i * 120, by - 84 + 30 * (i % 2)]], '#3E7D5A')); k.steam(-250, 380, { h: 420, w: 60, alpha: .35 }); k.steam(360, 380, { h: 460, w: 60, alpha: .3, seed: 2 });
    // the spoon: turns round at 15 s (convex side: right way up), back at 27 s, dips, goes to the mouth
    const f = k.keys(t, [[14, 1], [17, -1, 'soft'], [26, -1], [28.5, 1, 'soft']]), concave = f > 0, sq = k.max(.045, k.abs(f)), eat = k.seg(t, 41, 45), sx = 0, sy = -110 + 470 * dip - 60 * eat, a = .06 * k.osc(t, 6) - .1 * dip, big = 1 + .0 * eat; const spoon = k.seg(t, 36.5, 38); const O = k.cast.omar;
    const bw = 235 * sq, bh = 300;
    k.at(sx, sy, a, big, () => { k.oval(0, 1000, 34, 30, 0, '#AEBFC4'); k.oval(0, 1000, 34, 30, 0, k.grain('#5E747B', -4, 0, 30, 0)); k.blob([[-22, 270, 1], [-15, 420], [-19, 700], [-34, 1000, 1], [34, 1000, 1], [19, 700], [15, 420], [22, 270, 1]], '#AEBFC4'); k.blob([[-22, 270, 1], [-15, 420], [-19, 700], [-34, 1000, 1], [34, 1000, 1], [19, 700], [15, 420], [22, 270, 1]], k.grain('#5E747B', -4, 0, 30, 0));
      const S = w => c => { c.moveTo(0, -bh * w); c.bezierCurveTo(bw * 1.05 * w, -bh * w, bw * 1.25 * w, bh * .45 * w, 24 * w, bh * w); c.lineTo(-24 * w, bh * w); c.bezierCurveTo(-bw * 1.25 * w, bh * .45 * w, -bw * 1.05 * w, -bh * w, 0, -bh * w); }; k.clip(S(1), () => { k.box(-400, -400, 800, 800, k.lin(-240, -200, 240, 200, '#FFFFFF', '#C9D6D9', '#7F959C')); });
      k.clip(S(.9), () => { k.at(0, 0, 0, [f < 0 ? sq : sq, concave ? -1 : 1], () => { k.box(-420, -420, 840, 840, k.lin(0, -320, 0, 320, k.mix(bg2, pale, .3), k.mix(mid, deep, .2))); // kitchen, bent
          k.blob([[-330, 60], [-150, 20], [0, 8], [150, 20], [330, 60], [330, 420, 1], [-330, 420, 1]], '#9A6A48'); k.blob([[-215, 10], [-238, -110], [-222, -210], [-120, -226], [-104, -110], [-112, 0]], pale); k.line([[-172, -222], [-166, 4]], mid, 5); k.line([[-232, -110], [-108, -112]], mid, 5); k.glow(-170, -110, 160, glow, .6); k.blob([[110, -190], [220, -150], [230, -20], [112, 0]], pop); k.line([[112, -96], [230, -88]], k.dark(pop, .3), 5); k.clock(20, -238, 30, { rim: deep });
          const near = concave ? 0 : 1; k.at(0, 60, 0, [1 + .16 * near, 1], () => k.face(0, 0, 118 + 14 * near, { look: O, view: 'front', turn: .2 * k.wob(t, 1, .4), tilt: concave ? k.keys(t, [[3, 0], [5, .25], [8, .25], [10, -.2], [12, 0], [29, 0]]) : k.keys(t, [[18, 0], [20, .14], [24, -.1], [26, 0]]), mouth: k.keys(t, [[4, .1], [6, .5], [12, .3], [18, .3], [20, 1], [25, .9], [28, .2], [40, .3]]), brow: k.keys(t, [[4, 0], [6, .9], [12, .2], [19, .8], [25, .2]]), eyes: k.blink(t), gaze: [0, .2] })); });
        k.g.fillStyle = k.rad(-40 * sq, -40, 90, 330, k.a(deep, 0), [.6, k.a(deep, .08)], [1, k.a(deep, .7)]); k.g.fillRect(-400, -400, 800, 800);
        if (spoon > 0) { const lv = k.lerp(330, 10, spoon) + 300 * k.seg(t, 45.5, 47); k.blob([[-300, lv + 6 * k.osc(t, 2)], [-100, lv - 8 * k.osc(t, 2)], [100, lv + 8 * k.osc(t, 2)], [300, lv - 6 * k.osc(t, 2)], [300, 420, 1], [-300, 420, 1]], '#D9573F'); k.oval(-60, lv + 90, 50, 20, 0, k.a(glow, .6)); k.oval(70, lv + 150, 34, 14, 0, k.a(glow, .6)); } });
      k.at(-bw * .55, -150, .35, 1, () => k.oval(0, 0, 15 * sq, 74, 0, k.a('#FFFFFF', .9))); });
    // the hand that holds it
    k.at(sx, sy, a, 1, () => { k.hand(200, 520, 250, { skin: O.skin, sleeve: '#F4EFE6', rot: -2.72, flip: true, pose: 'pinch' }); });
    // Omar himself blows, sips, keeps still
    if (eat > 0) { const x = k.lerp(1500, 505, eat); k.face(x, -190, 270, { look: O, view: 'side', face: -1, tilt: k.keys(t, [[43, 0], [45, .1], [47, -.12], [52, -.08]]), mouth: t < 45 ? 'o' : t < 47 ? 'open' : .9, eyes: t > 47 ? k.keys(t, [[47, 1], [48, .1], [54, .1], [55, 1]]) : 1, gaze: [.6, .5], brow: k.keys(t, [[46, .2], [48, .8]]) }); }
    k.range(5, i => { const u = (t - 36.8 - i * .5) / .9; if (u > 0 && u < 1) k.oval(-40 + 30 * (i % 2), 130 + 340 * u * u, 9, 14, 0, '#D9573F'); });
  },
};
