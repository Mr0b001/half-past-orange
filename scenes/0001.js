export default {
  uk: 'Добрий вечір тим, для кого він уже ранок',
  en: 'Good evening to those who already call it morning',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, on = k.seg(t, 5, 5.6) * (1 - .25 * k.pulse(t, 5.7, 6, .1)), red = '#FF3B4E';
    const talk = k.pulse(t, 8, 24, .3) + k.pulse(t, 32, 55, .3), syl = talk * k.max(0, k.wob(t, 3, 5.5) + .25) * k.clamp((k.wob(t, 9, .9) + .62) * 5);
    k.bg(k.dark(bg, .3), bg); // foam wall
    k.range(325, i => { const x = -900 + (i % 25) * 76, y = k.T + k.floor(i / 25) * 76 - 10; if (x < k.R) { k.poly([[x, y], [x + 72, y], [x + 36, y + 36]], k.a(bg2, .55)); k.poly([[x, y + 72], [x + 72, y + 72], [x + 36, y + 36]], k.a(deep, .5)); } });
    // the window to the city: it listens
    k.box(-468, -270, 560, 420, k.dark(bg2, .4), 14); k.clip([[-448, -250], [72, -250], [72, 130], [-448, 130]], () => {
      k.box(-448, -250, 520, 380, k.lin(0, -250, 0, 130, deep, k.mix(bg2, mid, .5))); k.moon(-20, -200, 22);
      k.range(8, i => { const x = -456 + i * 68, h = 150 + 150 * k.rand(i + 5); k.box(x, 130 - h, 66, h, k.mix(deep, mid, .2 + .14 * (i % 3))); for (let a = 0; a < 2; a++) for (let b = 0; b < 5; b++) { const n = i * 11 + a * 5 + b, join = k.rand(n, 12, 52), y = 144 - h + b * 40; if (y > 118) return; const l = k.seg(t, join, join + .3) * (k.rand(n + 300) > .3 ? 1 : 0) * (.55 + .45 * k.clamp(syl * 1.6)); k.box(x + 10 + a * 26, y, 18, 24, k.mix(k.dark(bg2, .3), glow, l)); if (l > .4) k.glow(x + 19 + a * 26, y + 12, 42, glow, .35 * l); } });
      k.poly([[-300, -250], [-220, -250], [-420, 130], [-500, 130]], k.a(pale, .06));
    });
    // the lamp
    k.box(236, -420, 190, 92, deep, 20); k.box(250, -408, 162, 68, k.mix(k.mix(deep, red, .3), red, on), 14); k.box(262, -400, 138, 14, k.a(pale, .15 + .3 * on), 7); k.box(318, -500, 26, 84, deep); k.glow(331, -372, 520, red, .55 * on);
    // Aya
    const sip = k.anti(t, 24.4, 26.9, .03, .03) - k.seg(t, 29.4, 31.2), drink = k.pulse(t, 26.6, 29.4, .5), calls = [0, 1, 2, 3, 4].map(i => k.seg(t, 36.5 + i * 1.7, 36.7 + i * 1.7)), hey = k.pulse(t, 37, 44, .5), lean = k.seg(t, 5, 8), X = 215 - 34 * lean + 46 * sip + 5 * k.wob(t, 1, .5), Y = 40 + 8 * lean + 4 * k.abs(k.wob(t, 2, 1.4)) * talk, tl = .06 * k.wob(t, 4, .7) + .06 * lean + .1 * drink - .1 * hey;
    k.face(X, Y, 190, { look: k.cast.aya, face: -1, view: 'side', tilt: tl, amb: .22, eyes: k.blink(t, 2) * (1 - .75 * drink) * (1 + .15 * hey) * (t > 55 ? 1 - k.seg(t, 55, 57) * .8 : 1), gaze: [k.lerp(.5, .1, hey), k.lerp(.15, 1, hey)], mouth: [k.lerp(.2, .9, k.max(k.seg(t, 50, 54), hey * .9)), 'open', k.clamp(syl * 1.5 - .15)], brow: .3 + .7 * hey + .4 * k.wob(t, 6, .8) });
    k.blend('screen', () => k.circle(X - 60, Y - 160, 260, k.rad(X + 40, Y - 220, 10, 300, k.a(red, .3 * on), k.a(red, 0))));
    // cup
    if (t > 24.4 && t < 31.2) { // the mug: fingers round it, thumb on the near side
      const [wx, wy] = k.arc([X - 10, 740], [X - 96, Y + 282], sip, -40), tip = .42 * drink;
      k.hand(wx, wy, 185, { skin: k.cast.aya.skin, sleeve: '#D75E86', rot: -2.42 + tip * .5, flip: true, amb: .22, curl: [.42, .5, .54, .58, .62], behind: h => { k.at(h.grip[0] - 6, h.grip[1] - 26, .22, 1, () => { k.oval(0, -78, 54, 13, 0, k.mix(pale, mid, .35)); k.blob([[-54, -78, 1], [54, -78, 1], [51, 40], [38, 62], [-38, 62], [-51, 40]], k.mix(pale, mid, .12)); k.blob([[-54, -78, 1], [54, -78, 1], [51, 40], [38, 62], [-38, 62], [-51, 40]], k.grain(k.a(mid, .9), 10, -30, -56, 60)); k.box(-53, -34, 106, 14, pop); k.oval(0, -78, 47, 9, 0, '#4A2A24'); }); } });
      if (drink < .3) k.steam(wx - 62, wy - 185, { h: 90, w: 12, alpha: .3 * (1 - drink * 3) });
    }
    // microphone on its arm
    const mx = -150, my = 175 + 3 * syl; k.line([[k.L - 20, 430], [-420, 360], [mx - 70, my + 60]], deep, 20, { smooth: false }); k.circle(-420, 360, 20, mid); k.at(mx, my, -.5, 1, () => { k.box(-60, -78, 124, 156, deep, 54); k.box(-46, -66, 96, 132, k.mix(mid, soft, .35), 44); k.clip(c => c.roundRect(-46, -66, 96, 132, 44), () => { k.range(9, i => k.line([[-50, -60 + i * 16], [54, -60 + i * 16]], k.a(deep, .55), 5)); k.box(-46, -66, 96, 132, k.grain(k.a(deep, .9), 0, 0, 70, 60)); }); k.box(-66, 26, 132, 16, k.mix(red, deep, .6 - .5 * on), 4); }); k.glow(mx + 60, my - 50, 130, red, .25 * on);
    k.range(4, i => { const u = k.loop(t, 2.4, i / 4); if (talk > 0) k.line([0, 1, 2, 3, 4, 5, 6].map(j => { const a = k.PI - .5 + j / 6; return [mx - 50 + k.cos(a) * (60 + 300 * u), my + 10 + k.sin(a) * (60 + 300 * u)]; }), k.a(glow, .5 * (1 - u) * talk * k.clamp(.3 + syl)), 6 * (1 - u) + 2); });
    // desk with sliders that dance to her voice
    k.box(k.L, 400, k.W, k.B, k.dark(bg, .45)); k.box(k.L, 392, k.W, 14, k.mix(bg2, mid, .4)); if (k.tall) { k.box(k.L, 540, k.W, 14, k.mix(bg2, mid, .3)); k.box(k.L, 554, k.W, k.B, k.mix(bg, bg2, .45)); k.range(6, i => k.box(-470 + i * 162, 600, 140, k.B - 560, k.mix(bg, bg2, .7), 12)); k.box(k.L, 554, k.W, k.B, k.grain(k.a(deep, .8), 0, 560, 0, k.B)); k.line([[-300, 500], [-330, 700], [-200, 860], [-240, k.B + 40]], deep, 14); } k.range(5, i => { const x = 158 + i * 66, l = calls[i] * (.62 + .38 * k.clamp(k.sin(t * 9 + i * 2) * 4, -1, 1) * (1 - k.seg(t, 47, 47.5))); k.circle(x, 452, 23, deep, k.mix(bg2, mid, .5), 4); k.circle(x, 452, 16, k.mix(k.mix(deep, glow, .22), glow, l)); k.oval(x - 5, 446, 5, 3, -.5, k.a(pale, .3 + .5 * l)); k.glow(x, 452, 70, glow, .6 * l); });
    k.range(6, i => { const x = -250 + i * 66, v = k.clamp(.12 + syl * (.4 + .9 * k.abs(k.wob(t, i + 30, 7))) * on); k.box(x, 418, 42, 70, deep, 5); k.range(6, j => k.box(x + 6, 476 - j * 11, 30, 7, j / 6 < v ? (j > 4 ? red : j > 3 ? glow : '#5AD1C8') : k.a(mid, .35), 2)); });
    k.vignette(deep, .6);
  },
};
