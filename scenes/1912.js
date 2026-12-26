export default {
  uk: 'Сонце сіло, де було вільно',
  en: 'The sun sat down wherever there was a free seat',
  draw(g, t, k) { // macro: on the hill it is still sunset for one more minute
    k.at(k.tall ? 0 : 0, k.tall ? 110 : 0, 0, k.tall ? 1.15 : 1, () => { // phone: closer
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, OY = 168, OR = 150, L = OY + OR - 4, take = k.seg(t, 40.5, 45, 'in2'), ox = 1500 * take, oy = -260 * take - 30 * k.pulse(t, 39.6, 41.2, .5);
    const rest = OY - OR - 132, sit = k.spring(t, 15, .8, 2.2), fall = k.max(0, t - 41.4), sy = t < 15 ? k.lerp(-330, rest, k.seg(t, 0, 15, 'in2')) : t < 41.4 ? rest + 10 * (1 - sit) : rest - 26 * k.sin(k.min(1, fall / .5) * k.PI) + 330 * k.max(0, fall - .4) ** 2, sq = t < 15 ? 0 : t < 41.4 ? .07 * sit + .02 * k.osc(t, 3) : -.05 * (1 - k.seg(t, 41.4, 43)), bal = t > 15 && t < 41.4 ? 9 * k.osc(t, 5.4) * k.seg(t, 16, 20) + 26 * k.pulse(t, 29, 35, 1.4) : 0, sx = bal * (t < 41.4 ? 1 : 0), night = k.seg(t, 43, 47);
    k.bg(k.mix(k.mix(bg, mid, .25), mid, .5 * night), k.mix(bg, mid, .3 * night), k.mix(bg2, bg, .5 * night)); if (k.tall) k.range(5, i => { const x = -297 + (i * 377 % 630) + t * (1.5 + i % 3), y = -834 + i * 100, w = 135 + 40 * (i % 3); k.tube([[x - w, y + 8], [x - w * .2, y - 8], [x + w * .5, y - 3], [x + w * 1.1, y + 9]], [3, 30, 22, 3], k.a(k.mix(pop, k.P.bg, .7), .5)); }); const S = Math.max(0, 1 - k.seg(t, 43, 45)); k.glow(sx, sy, 700, glow, .8 * S); k.stars({ n: 1, y1: -300 }); const star = k.seg(t, 49, 52); k.at(-250, -300, .4 * k.osc(t, 7), star * (1 + .15 * k.osc(t, 1.7)), () => { k.glow(0, 0, 90, pale, .8); k.poly([[0, -17], [4, -4], [17, 0], [4, 4], [0, 17], [-4, 4], [-17, 0], [-4, -4]], pale); });
    k.range(6, i => { const x = -800 + i * 330 + t * 2.4, y = -210 + (i * 131 % 300); k.tube([[x - 170, y + 8], [x - 20, y - 6], [x + 190, y + 4]], [4, 26, 4], k.a(k.mix(i % 2 ? glow : pop, bg, .5), .55)); });
    // the sun
    k.at(sx, sy + 132, 0, [1 + sq, 1 - sq], () => { k.circle(0, -132, 132, glow); k.circle(0, -132, 132, k.grain(k.a(k.mix(bg, bg2, .3), .75), 0, -110, 0, 60)); });
    // city far below, softened
    k.range(28, i => { const x = -1180 + i * 88, h = 40 + 90 * k.rand(i); k.box(x, L - h - 20, 90, h + 80, k.mix(k.mix(mid, bg, .4), deep, .15 * k.rand(i + 9))); const on = k.seg(t, 8 + 48 * k.rand(i + 30), 9 + 48 * k.rand(i + 30)); k.circle(x + 30 + 30 * k.rand(i + 3), L - h * .5 - 14, 6, k.mix(mid, glow, on)); if (on) k.glow(x + 30 + 30 * k.rand(i + 3), L - h * .5 - 14, 50, glow, .5 * on); });
    // parapet stones
    k.box(k.L, L, k.W, k.B, k.mix(mid, deep, .25)); k.box(k.L, L, k.W, 34, k.mix(k.mix(mid, soft, .45), mid, .5 * night)); g.fillStyle = k.speck(k.a(deep, .3), .15); g.fillRect(k.L, L, k.W, k.B - L); [-640, -210, 330, 760].forEach(x => k.line([[x, L + 36], [x + 14, k.B]], k.a(deep, .5), 6)); k.line([[-60, L + 70], [-20, L + 96], [-34, L + 130]], k.a(deep, .4), 4);
    k.oval(ox + 0, L + 14, 170, 16, 0, k.a(deep, .4 * (1 - take)));
    // the orange, lit from the sitting sun
    const oX = ox, oY = OY + oy + 4 * sit * (t < 40), roll = .5 + bal * .006 + take * 1.2; k.at(oX, oY + OR, 0, [1 + .04 * sit * (t < 41 ? 1 : 0), 1 - .04 * sit * (t < 41 ? 1 : 0)], () => k.orange(0, -OR, OR, { rot: roll - .5, leaf: 1 })); k.range(40, i => { const a = k.rand(i) * k.TAU, r = OR * .88 * Math.sqrt(k.rand(i + 40)); k.circle(oX + k.cos(a) * r, oY + k.sin(a) * r, 2.6, k.a('#C94A00', .55)); });
    if (t < 42) k.oval(oX - 50, oY - 92, 44, 18, -.5, k.a('#FFE3A8', .75));
    // ladybird goes over the top, right under the sun
    const la = k.keys(t, [[5, -2.6], [17, -1.95, 'lin'], [20, -1.95], [27, -1.35, 'lin'], [30, -1.3], [36, -.5, 'lin'], [60, -.5]]), lr = OR + 7, gone = k.seg(t, 37.5, 41, 'in2'), lx = k.cos(la) * lr + gone * 420, ly = OY + k.sin(la) * lr - gone * 420; if (t > 5 && gone < 1) k.at(lx, ly, la + k.PI / 2, 1, () => { k.range(3, j => k.line([[-9 + j * 9, 2], [-11 + j * 10 + 3 * k.sin(t * 14 + j * 2), 11]], deep, 3)); if (gone > 0) for (const s of [-1, 1]) k.oval(-6, -20 - 6 * k.sin(t * 40), 9, 20, s * .8 - .3, k.a(pale, .7)); k.blob([[-20, 4, 1], [-15, -14], [2, -19], [17, -8], [18, 4, 1]], '#C9303E'); k.circle(18, -3, 8, deep); k.circle(-6, -8, 4, deep); k.circle(6, -10, 4, deep); k.line([[22, -8], [30, -16 + 2 * k.sin(t * 5)]], deep, 2.4); });
    // somebody takes the seat away
    const hx = k.keys(t, [[34, 1150], [39.6, 96], [40.5, 96], [45, 1596, 'in2']]); if (t > 34) { k.hand(hx + 235, OY + oy - 8, 285, { rot: k.PI - .05, flip: 1, skin: '#C98B6B', sleeve: '#5C7F5A', curl: [.25, .3, .28, .3, .36], amb: .16 + .15 * night }); }
    if (t > 46) { const bk = k.seg(t, 46, 50), wx = t < 50 ? k.lerp(k.tall ? 620 : 1000, 190, bk) : k.lerp(190, -40, k.seg(t, 50, 58, 'lin')), wy = L - 2 - (t < 50 ? 330 * (1 - bk) + 20 * k.sin(t * 9) * (1 - bk) : 0); k.at(wx, wy, 0, [-2.5, 2.5], () => { k.range(3, j => k.line([[-9 + j * 9, 0], [-11 + j * 10 + 3 * k.sin(t * 14 + j * 2), 9]], deep, 3)); const wf = k.seg(t, 50, 50.5); if (wf < 1) for (const s of [-1, 1]) k.oval(k.lerp(-6, -4, wf), k.lerp(-20 - 6 * k.sin(t * 40) * (1 - k.seg(t, 49.7, 50)), -8, wf), k.lerp(9, 6, wf), k.lerp(20, 8, wf), k.lerp(s * .8 - .3, -1.4, wf), k.a(pale, .7)); k.blob([[-20, 4, 1], [-15, -14], [2, -19], [17, -8], [18, 4, 1]], '#C9303E'); k.circle(18, -3, 8, deep); k.circle(-6, -8, 4, deep); k.circle(6, -10, 4, deep); k.line([[22, -8], [30, -16 + 3 * k.sin(t * 5)]], deep, 2.4); }); }
    // light flash when the sun hits the horizon
    const fl = k.pulse(t, 42.6, 45.5, 1); if (fl) k.glow(0, L, 760, glow, .7 * fl); k.vignette(deep, .3 + .25 * night);
    });
  },
};
