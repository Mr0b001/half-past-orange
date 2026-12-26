export default {
  uk: 'Друга картка за Мирона. Мирон уже біжить',
  en: 'The second card is for Myron, who is running',
  draw(g, t, k) { // macro: a punch clock
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg, soft, .5), bg); k.range(24, i => k.line([[k.L + i * 100, k.T], [k.L + i * 100, k.B]], k.a(mid, .16), 3, { smooth: false }));
    if (k.tall) { k.box(k.L, 720, k.W, 500, k.mix(bg, mid, .3)); k.box(k.L, 720, k.W, 16, k.mix(mid, deep, .15)); k.range(9, i => k.box(-520 + i * 130, 770, 100, 240, null, 6, k.a(deep, .16), 5)); k.box(k.L, 1040, k.W, 80, k.mix(mid, deep, .25)); }
    const S = [[0, 8, 0], [13, 21, 1], [27.5, 35, 2], [40, 47.5, 3]], hit = S.reduce((a, s) => a + (t > s[1] - 2.6 && t < s[1] - 1.6 ? k.sin((t - s[1] + 2.6) * k.PI) ** 14 : 0), 0), jx = hit * 4 * k.sin(t * 60);
    // card rack on the wall
    k.box(340, -430, 420, 900, k.mix(mid, deep, .35), 10); k.range(6, i => { const y = -400 + i * 145; k.box(362, y, 170, 108, k.mix(pale, soft, .3), 6); k.box(362, y, 170, 14, [pop, '#3C7FB1', '#D9A227'][i % 3], 4); k.box(552, y, 186, 108, k.mix(pale, soft, .3), 6); k.box(552, y, 186, 14, ['#3C7FB1', '#D9A227', pop][i % 3], 4); k.box(354, y + 52, 392, 64, k.mix(mid, deep, .22), 6); });
    // the machine
    k.at(jx - 90, hit * 5, 0, 1, () => {
      const c = k.mix(pop, deep, .12); k.box(-330, -440, 640, 800, k.a(deep, .22), 60); k.box(-350, -460, 640, 800, c, 60); k.box(-350, -460, 640, 800, k.grain(k.dark(c, .4), 60, -200, 260, 340), 60); k.box(-318, -428, 576, 736, null, 40, k.a(pale, .35), 6);
      k.circle(-30, -240, 150, k.dark(c, .35)); k.clock(-30, -240, 132, { face: pale }); k.box(-250, -66, 440, 116, deep, 18); k.digits(-30, -8, 76, glow, { style: 'seg', off: k.a(glow, .1) });
      k.box(-190, 96, 330, 34, deep, 12); k.box(-190, 96, 330, 9, k.dark(deep, .5), 8);
      const lamp = k.clamp((hit - .02) / .5); k.circle(222, 116, 17, k.mix(k.dark(pop, .3), glow, lamp)); k.glow(222, 116, 90, glow, .8 * lamp);
    });
    // four cards, three hands
    for (const [a, b, i] of S) {
      const m = b - 2.1, end = b + (i === 2 ? 1.6 : 3), y = k.keys(t, [[a, 640], [a + 2.2, 158, 'out2'], [m - 1.3, 172], [m - .4, 34], [m + .35, 30], [m + 1.2, 178, 'out2'], [m + 1.7, 166], [b + .7, 170], [end, 760, 'in2']]), x = -120 + 9 * k.wob(t, i, .7) * k.clamp((y - 100) / 60) + k.keys(t, [[a, 330, 'soft'], [a + 2.2, 0, 'soft'], [b + .5, 0], [end, 380]]), rot = k.keys(t, [[a, .5], [a + 2.4, -.06], [m - 1.3, 0], [m + 1.2, 0], [m + 1.8, -.09], [b + .5, -.05], [end, .45]]), done = t > m, col = [pop, '#3C7FB1', '#D9A227', '#3C7FB1'][i];
      if (t < a || t > end) continue;
      const card = () => { k.box(-94, 7, 200, 232, k.a(deep, .18), 10); k.box(-100, 0, 200, 232, k.mix(pale, '#FFF3D8', .6), 10); k.box(-100, 0, 200, 232, k.grain(k.a(mid, .4), -40, 90, 110, 270), 10); k.circle(0, 15, 0, deep); k.box(-100, 0, 200, 30, col, [10, 10, 0, 0]); k.range(4, j => { k.line([[-84, 80 + j * 34], [84, 80 + j * 34]], k.a(mid, .5), 2); if (j > 1) k.range(3, q => k.box(-78 + q * 56, 90 + j * 34 - 26, 36 - 8 * k.rand(i * 20 + j * 3 + q), 9, k.a(deep, .35), 3)); }); if (done) k.at(0, 64, -.05, 1, () => k.digits(0, 0, 32, k.dark(pop, .2), { style: 'dot', blink: false })); };
      const skin = ['#E0A57F', '#8A5A3E', '#F0C3A3', '#F0C3A3'][i], sleeve = ['#3C7FB1', '#D9A227', '#6B4E8C', '#6B4E8C'][i], s = i === 1 ? 300 : 250;
      // fingers behind the card, thumb in front; everything above the slot lip is inside the machine
      const hr = k.PI + .72, X = .69 * s, Y = -.225 * s, c = k.cos(hr), q = k.sin(hr);
      k.clip([[k.L, 112 + hit * 5], [k.R, 112 + hit * 5], [k.R, k.B], [k.L, k.B]], () => k.at(x, y, rot, 1, () => k.hand(76 - (X * c - Y * q), 196 - (X * q + Y * c), s, { pose: 'pinch', rot: hr, flip: true, skin, sleeve, hold: h => k.at(h.pinch[0], h.pinch[1], 0, [1, -1], () => k.at(0, 0, -hr, 1, () => k.at(-76, -196, 0, 1, card))) })));
    }
    // Myron arrives himself, one eye above the edge
    const my = k.keys(t, [[49.4, 900], [52, 330, 'back'], [60, 322]]); if (t > 49.4 && k.tall) { const c = '#D9A227', b = [[92, 640], [60, 860], [40, 1200, 1], [640, 1200, 1], [640, 420], [300, 480]].map(([x, y, q]) => [x, y + my - 322, q]); k.blob(b, c); k.blob(b, k.grain(k.dark(c, .4), 150, 560, 420, 980)); } if (t > 49.4) k.face(330, my, 130, { look: { skin: '#F0C3A3', hair: '#B5482A', style: 'mop', topC: '#D9A227' }, face: -1, mouth: ['open', -.1, k.seg(t, 54.3, 54.45)], gaze: k.lerp([.9, -.5], [.7, .15], k.seg(t, 54.1, 54.3)), brow: k.keys(t, [[54, .9], [54.6, .1], [56, .6]]), tilt: -.1 + .05 * k.osc(t, 1.1) * (1 - .6 * k.seg(t, 53, 57)), wind: .5 * (1 - k.seg(t, 51, 55)) });
    // a fly with nothing to clock
    const fp = [[8.6, [-760, -420]], [10, [-80, -330]], [10.8, [-20, -300]], [12.6, [-20, -300]], [13.6, [-100, -230]], [15.4, [-104, -226]], [16.6, [-160, -160]], [18.9, [-162, -158]], [19.4, [-20, -340]], [20.4, [300, -470]], [21.4, [470, -262]], [27, [474, -262]], [28, [520, -262]], [39, [524, -262]], [40, [640, -262]], [51, [644, -262]], [51.8, [420, -120]], [52.8, [120, 60]], [53.8, [186, 262]]], land = k.seg(t, 53.6, 54), F = s => k.lerp(k.spline(s, fp), [194, my - 14 + 6 * k.osc(s, 1.1)], land), [fx, fy] = F(t), [ex, ey] = F(t + .06), v = k.hypot(ex - fx, ey - fy), air = k.clamp((v - 9) / 6);
    if (t > 8.6) k.at(fx + air * 9 * k.wob(t, 3, 6), fy + air * 9 * k.wob(t, 8, 6), land > .5 ? -2.2 : v > .5 ? k.atan2(ey - fy, ex - fx) : -.9, 1.25, () => { k.range(3, i => { for (const s of [-1, 1]) k.line([[4 - i * 5, s * 3], [8 - i * 8, s * 10], [11 - i * 11, s * 15]], deep, 1.6); }); k.oval(-6, 0, 10, 6, 0, k.dark(deep, .25)); k.circle(6, 0, 5.5, deep); k.oval(11, 0, 3.6, 5, 0, k.dark(pop, .3)); for (const s of [-1, 1]) k.oval(-5, s * (5 + 6 * air), 13, 5, s * (-.35 - .7 * air), k.a(pale, .8)); });
    k.vignette(mid, .4);
  },
};
