export default {
  uk: 'Годинник догори ногами, зате їй видно',
  en: 'The watch hangs upside down so that she can read it',
  draw(g, t, k) { // Nina pins on her watch, the day goes out behind her
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, dusk = k.seg(t, 26, 41), tube = t < 41 ? 0 : t < 44 ? k.seg(t, 41, 44) * (.55 + .45 * k.sin((t - 41) * 11)) : k.seg(t, 44, 45) * .5 + .5;
    k.bg(k.mix(bg, mid, .15 + .3 * dusk), k.mix(bg2, bg, .3 + .4 * dusk));
    k.box(k.L, 150, k.W, k.B, k.mix(mid, bg, .35)); k.box(k.L, 142, k.W, 14, k.mix(mid, deep, .3));
    // window with blinds
    const wx = -450; k.box(wx - 16, -440, 392, 470, k.dark(mid, .1), 8); k.box(wx, -424, 360, 438, k.lin(0, -424, 0, 14, k.mix(glow, bg2, dusk), k.mix(pop, bg, .8 - .5 * dusk)));
    k.clip([[wx, -424], [wx + 360, -424], [wx + 360, 14], [wx, 14]], () => k.circle(-285, -190 + 5 * t, 74, k.mix(glow, bg, dusk))); k.range(15, i => { const y = -424 + i * 30, w = 9 + 12 * k.seg(t, 22, 25) ; k.box(wx, y, 360, w, k.mix(soft, mid, .25 + .4 * dusk)); });
    k.box(wx - 26, 14, 412, 20, k.mix(soft, mid, .3), 5);
    k.range(9, i => k.poly([[-60, -330 + i * 52], [k.R, -390 + i * 60], [k.R, -368 + i * 60], [-60, -314 + i * 52]], k.a(glow, .3 * (1 - dusk)))); // striped sun on the wall
    // corridor lamp
    k.box(170, -456, 520, 34, k.mix(k.mix(mid, soft, .4), pale, tube), 10); if (tube) k.glow(430, -420, 520, pale, .4 * tube);
    // day nurse goes home, yawning
    const yawn = k.pulse(t, 24, 31, .9), dx = k.lerp(1150, -1250, k.seg(t, 20, 37, 'lin')); if (dx < 1100 && dx > -1200) { const q = k.person(dx, 560, 800, { look: { skin: '#E8B790', hair: '#6B3A22', style: 'bun', top: 'coat', topC: pop, botC: deep, shoe: deep, scarf: '#D9A227' }, face: -1, pose: 'walk', dist: 1150 - dx, amb: .3, tilt: -.22 * yawn, mouth: [.3, 'open', k.seg(yawn, .5, .8)], eyes: 1 - .9 * yawn, hands: [[.125, -.83], null], reach: [yawn, 1] }); const [hx, hy] = q.hands[1]; k.box(hx - 60, hy, 120, 90, k.mix(pop, deep, .4), 14); }
    // Nina
    const look = { ...k.cast.nina, top: 'tee', topC: '#2E8C87' }, lift = k.keys(t, [[13, 0], [16, 1], [24, 1], [27, 0]]), breath = k.pulse(t, 46, 53, 2.2);
    k.at(40, 10 - 12 * breath, 0, 1 + .012 * breath, () => {
      k.face(0, -110, 160, { look, view: 'front', turn: k.keys(t, [[0, -.25], [10, 0], [28, 0], [31, .5], [36, -.6], [40, .1]]), tilt: k.keys(t, [[1, .16], [9, .2], [15, .26], [23, .26], [27, 0]]), gaze: [k.keys(t, [[26, 0], [29, .7], [36, -.7], [41, 0]]), k.keys(t, [[0, .8], [25, .8], [28, 0], [44, 0], [47, -.3]])], eyes: k.blink(t) * (1 - .8 * k.pulse(t, 47, 51, 1)), mouth: k.keys(t, [[24, .1], [30, .7], [38, .3], [52, .3], [55, .9]]), brow: .15, amb: .16 });
      if (k.tall) { const r = 160, c = k.mix(look.topC, k.P.ambC, 0.128), B = [[2.2, 3.6, 1], [2.3, 4.6], [2.36, 9, 1], [-2.36, 9, 1], [-2.3, 4.6], [-2.2, 3.6, 1]].map(p => [0 + p[0] * r, -110 + p[1] * r, p[2]]); k.blob(B, c); k.blob(B, k.grain(k.a(k.dark(c, .3), .8), 0 + r * .3, -110 + r * 1.6, 0 - r * 1.6, -110 + r * 3.6)); }
      k.poly([[-70, 92], [0, 200], [70, 92], [46, 76], [0, 150], [-46, 76]], k.dark('#2E8C87', .28));
      // pocket with pens, badge
      k.box(-250, 296, 150, 170, k.dark('#2E8C87', .14), 12); k.range(3, i => k.box(-226 + i * 36, 250 + i * 8, 14, 90, [pop, pale, '#D9A227'][i], 6));
      // the fob watch: hangs upside down for us, right way up for her
      const on = k.seg(t, 7, 9), px = 150, py = k.lerp(k.tall ? 330 : 470, 208, k.seg(t, 2, 7)), sw = (1 - lift) * .16 * k.sin((t - 8) * 3.4) * Math.exp(-k.max(0, t - 8) * .25) * on + (1 - lift) * .13 * k.sin((t - 27) * 3.6) * Math.exp(-k.max(0, t - 27) * .3) * k.seg(t, 26, 27);
      const SH = [236, 222], EL = [388 + 5 * k.osc(t, 5), 628 + 95 * k.seg(t, 12, 14.2) * (1 - k.seg(t, 27, 29.6))];
      const arm = () => { const sk = k.mix(look.skin, k.P.ambC, .13), tp = k.mix(look.topC, k.P.ambC, .13), m = [k.lerp(SH[0], EL[0], .5), k.lerp(SH[1], EL[1], .5)], gr = k.grain(k.dark(sk, .25), EL[0] - 40, EL[1] - 40, EL[0] + 50, EL[1] + 90); k.tube([k.lerp(SH, m, .7), m, EL], [100, 96, 76], sk); k.tube([k.lerp(SH, m, .7), m, EL], [100, 96, 76], gr); const d = k.hypot(m[0] - SH[0], m[1] - SH[1]), nx = (m[1] - SH[1]) / d, ny = -(m[0] - SH[0]) / d, SL = [[SH[0] - nx * 60, SH[1] - ny * 60], [SH[0] - 6, SH[1] - 74], [SH[0] + nx * 64, SH[1] + ny * 64 - 10], [m[0] + nx * 74, m[1] + ny * 74, 1], [m[0] - nx * 74, m[1] - ny * 74, 1]]; k.blob(SL, tp); k.blob(SL, k.grain(k.dark(tp, .4), SH[0] + 60, SH[1] + 60, m[0] - 80, m[1] + 30)); k.line([[m[0] - nx * 74, m[1] - ny * 74], [m[0] + nx * 74, m[1] + ny * 74]], k.dark(tp, .3), 13); };
      if (k.tall) arm();
      k.at(px, py, sw, 1, () => { const L = 128 - 34 * lift; k.box(-44, -8, 88, 24, k.dark('#2E8C87', .3), 10); k.box(-44, -14, 88, 26, pale, 10); k.box(-44, 2, 88, 10, k.mix(pale, mid, .3), 5); k.circle(-30, -1, 4, mid); k.circle(30, -1, 4, mid); k.poly([[-13, 10], [13, 10], [8, L - 60], [-8, L - 60]], k.mix(pale, mid, .25)); k.line([[0, 12], [0, L - 62]], k.mix(pale, mid, .5), 2); k.circle(0, L - 66, 13, null, k.dark(soft, .25), 6); k.oval(10, L + 12, 70, 70, 0, k.a('#0E3E40', .35)); k.at(0, L, k.PI, [1, 1], () => { k.circle(0, 0, 68, k.dark(soft, .1)); k.clock(0, 0, 58, { face: pale, ink: deep, rim: soft, rimW: 7 }); }); k.oval(-20, L - 22, 16, 9, -.6, k.a('#FFFFFF', .5)); });
      // one hand does it all: carries the watch up by its bar, later turns the dial towards her eyes
      const S = 210, cl = k.max(1 - k.seg(t, 8.3, 8.8), k.seg(t, 14, 14.4) * (1 - k.seg(t, 26.6, 27))), low = k.tall ? [px - 130, 838] : [px + 190, 700], bar = [px + 34, py + 4], rim = [px + 40, 208 + 128 - 34 * lift + 66];
      const tg = t < 11.8 ? k.arc(bar, low, k.seg(t, 8.8, 11.8), k.tall ? 110 : 60) : t < 20 ? k.arc(low, rim, k.seg(t, 12, 14.2, 'out2'), k.tall ? -110 : 60) : k.arc(rim, low, k.seg(t, 27, 29.6), k.tall ? 110 : 60);
      // the phone sees the whole arm: short sleeve, elbow, forearm (two bones)
      const wrist = r => [tg[0] - S * (.7 * k.cos(r) - .22 * k.sin(r)), tg[1] - S * (.7 * k.sin(r) + .22 * k.cos(r))]; let rt = -2.05; if (k.tall) rt = k.atan2(tg[1] - EL[1], tg[0] - EL[0]) - Math.asin(k.min(.9, .22 * S / k.hypot(tg[0] - EL[0], tg[1] - EL[1]))); const W = wrist(rt);
      if (k.tall) { const sk = k.mix(look.skin, k.P.ambC, .13), F = [EL, [k.lerp(EL[0], W[0], .5), k.lerp(EL[1], W[1], .5)], W]; k.tube(F, [76, 72, 52], sk); k.tube(F, [76, 72, 52], k.grain(k.dark(sk, .25), EL[0] - 40, EL[1] - 40, EL[0] + 50, EL[1] + 90)); }
      const nurse = () => k.hand(W[0], W[1], S, { skin: look.skin, rot: rt, curl: [k.lerp(.2, .5, cl), k.lerp(.4, .64, cl), k.lerp(.36, .5, cl), .38, .28], pose: 'pinch', amb: .16 }), ca = k.cos(rt), sa = k.sin(rt), cp = (u, v) => [W[0] + u * ca - v * sa, W[1] + u * sa + v * ca];
      if (k.tall) k.clip([cp(-8, -400), cp(600, -400), cp(600, 400), cp(-8, 400)], nurse); else if (t < 11.8 || (t > 12 && t < 29.6)) nurse();
    });
    if (k.tall) { k.box(k.L, 900, k.W, 400, k.mix(mid, deep, .5)); k.box(k.L, 882, k.W, 34, k.mix(soft, mid, .45), 6); k.box(-250, 850, 220, 34, k.mix(pop, pale, .3), 6); k.box(-230, 826, 180, 26, k.mix(pale, bg2, .3), 5); k.box(-400, 806, 78, 78, pale, [6, 6, 22, 22]); k.line([[-322, 826], [-296, 834], [-300, 858], [-326, 864]], pale, 11); k.range(6, i => k.line([[k.L + 90 + i * 170, 930], [k.L + 90 + i * 170, k.B]], k.a(deep, .4), 4)); }
    k.clock(395, -270, 58, { face: k.mix(pale, bg2, .25), rim: k.mix(mid, deep, .4) }); k.vignette(deep, .35 + .2 * dusk * (1 - tube));
  },
};
