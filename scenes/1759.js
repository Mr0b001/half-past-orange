export default {
  uk: 'До шостої вона потримає сонце сама',
  en: 'She will hold the sun herself until six',
  draw(g, t, k) { // close-up: a girl squints, holds the low sun between finger and thumb, presses it down
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, low = k.seg(t, 38, 47), HZ = 250;
    const sx = k.tall ? 300 : 285, sy = k.spline(t, [[0, -150], [12, -130], [16, -130], [21, -205], [26, -120], [36, -100], [40, -20], [47, 330], [60, 340]]), sq = 1 - .18 * k.pulse(t, 13, 15, .5) - .16 * k.pulse(t, 35, 38, .8), dusk = low * .22;
    k.bg(k.mix(k.mix(bg2, pale, .3), pop, dusk * .7), k.mix(bg2, '#F0A868', dusk), k.mix(bg, '#E08A5A', .2 + dusk)); k.glow(sx, sy, 820, glow, .95); k.range(12, i => { const a = i * k.TAU / 12 + t * .05, r = 170 + 14 * k.osc(t, 3, i * .2); k.poly([[sx + 130 * k.cos(a - .05), sy + 130 * k.sin(a - .05)], [sx + (r + 330) * k.cos(a), sy + (r + 330) * k.sin(a)], [sx + 130 * k.cos(a + .05), sy + 130 * k.sin(a + .05)]], k.a(pale, .28)); });
    k.range(4, i => k.oval(k.L + k.frac(.21 * i + t * .003) * k.W, -330 + 74 * i, 240, 15, 0, k.a(pale, .5))); k.at(sx, sy, 0, [1 / sq, sq], () => { k.circle(0, 0, 108, pale); k.circle(0, 0, 96, '#FFF6D2'); if (t > 5) { const f = k.seg(t, 5, 7) * (1 - k.seg(t, 40, 44)), sm = k.keys(t, [[13, .3], [15, 1], [20, 1], [36, .4]]); k.alpha(f, () => { for (const q of [-1, 1]) k.line(k.blink(t, 4) > .5 && !(t > 13 && t < 15) ? [[q * 32, -18], [q * 32, -8]] : [[q * 32 - 11, -10], [q * 32, -16], [q * 32 + 11, -10]], k.a(mid, .9), 9); k.line([[-26, 18], [0, 18 + 24 * sm], [26, 18]], k.a(mid, .9), 7); for (const q of [-1, 1]) k.circle(q * 56, 16, 12, k.a('#E9A07A', .5)); }); } });
    // sea horizon and town; a lamp post ready at the edge
    k.box(k.L, HZ, k.W, k.B, k.mix(k.mix(pop, bg, .5), deep, dusk * .5)); k.range(24, i => { const w = 50 + 130 * k.rand(i), y = HZ + 14 + 230 * k.rand(i + 7) ** 1.4, near = i < 13; k.box((near ? sx - w / 2 + 60 * k.sin(t * .8 + i * 2) * (1 + (y - HZ) / 120) : k.L + k.W * k.frac(k.rand(i + 40) + t * .004)), y, w, 6, k.a(near ? glow : pale, near ? .85 : .4), 3); }); k.blob([[430, HZ + 6, 1], [560, HZ - 40], [700, HZ - 62], [k.R + 60, HZ - 90], [k.R + 60, HZ + 6, 1]], k.mix(mid, deep, .15));
    k.range(9, i => { const x = 560 + i * 42, h = 34 + 34 * k.rand(i); k.box(x, HZ - 44 - h - i * 3, 36, h + 40, k.mix(mid, deep, .3)); const on = k.seg(t, 47.6 + i * .7, 48 + i * .7); k.box(x + 11, HZ - 32 - h - i * 3, 13, 17, k.mix(k.mix(mid, deep, .5), glow, on), 2); });
    // the girl: front face turned to the sun, one eye shut to aim
    const R = 205, fx = k.tall ? -290 : -330, fy = -10 + 5 * k.osc(t, 4), tl = .05 * k.osc(t, 7) + .07 * k.pulse(t, 16, 26, 2), LK = { kid: 1, skin: '#D9A27C', hair: '#6A3320', style: 'braids', topC: '#C8504F', top: 'dress' }, aim = k.pulse(t, 2, 44, 1);
    const reach = k.seg(t, 1, 5), rel = k.seg(t, 48, 51), hx = k.lerp(k.lerp(80, sx, reach), 40, rel), hy = k.lerp(k.lerp(520, sy, reach), 470, rel);
    if (k.tall) { const bd = [[fx - 260, 420], [fx + 330, 400], [fx + 520, 760], [fx + 600, k.B + 80, 1], [k.L - 80, k.B + 80, 1], [k.L - 80, 560]]; k.blob(bd, LK.topC); k.blob(bd, k.grain(k.a(deep, .45), fx + 300, 600, fx - 200, 1000)); }
    k.face(fx, fy, R, { look: LK, view: 'front', turn: .5, tilt: tl + .1 * low - .08 * rel, gaze: [.9, k.clamp((sy + 60) / 400, -.4, .7)], eyes: k.lerp(k.blink(t, 5), .42, aim), mouth: k.keys(t, [[3, 0], [6, .4], [13, .8], [22, .3], [36, -.1], [46, .2], [48, 'open' && .95], [60, .95]]), brow: k.keys(t, [[2, .1], [6, -.35], [38, -.5], [47, .8]]), blush: .5 }); 
    // arm across, thumb below and finger above the sun, near the viewer
    const SK = LK.skin, o = { rot: -1.12 + .05 * low - .1 * rel, flip: true, skin: SK, amb: .3, curl: [.02 + .5 * (1 - sq) + .2 * rel, .2 + .6 * (1 - sq) + .2 * rel, .8, .92, 1], sleeve: k.dark(LK.topC, .1) }, HS = 440;
    // the sun sits between the two fingertips: measure the hand, then put the middle of the tips on the sun
    const q = k.hand(9e4, 9e4, 1, o).tips, mx = (q[0][0] + q[1][0]) / 2 - 9e4, my = (q[0][1] + q[1][1]) / 2 - 9e4, wx = hx - mx * HS - 34 * (1 - rel), wy = hy - my * HS + 30 * (1 - rel);
    k.hand(wx, wy, HS, o);
    // a real lamp comes on where the button was
    const on = k.seg(t, 47.4, 48.2); k.line([[640, k.B], [640, -190], [606, -236], [540, -236]], k.mix(deep, pop, .25), 19, { smooth: false }); k.poly([[486, -196], [594, -196], [566, -244], [514, -244]], k.mix(deep, pop, .25)); k.oval(540, -192, 46, 21, 0, k.mix(k.mix(mid, pale, .3), '#FFF6D2', on)); if (on > 0) { k.glow(540, -180, 420, glow, .85 * on); k.beam([[498, -186], [582, -186], [790, 500], [290, 500]], glow, .45 * on); k.range(4, i => { const a = t * (2 + i * .3) + i * 1.6; k.circle(540 + (60 + 12 * i) * k.cos(a), -150 + 34 * k.sin(a * 1.3), 5, k.a(pale, on)); }); }
    k.vignette(mid, .3);
  },
};
