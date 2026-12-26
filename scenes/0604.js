export default {
  uk: 'Сидіння підняло її рівно до світанку',
  en: 'The seat raised her exactly to daybreak',
  draw(g, t, k) { // a bus driver, an air cushioned seat, one horizon
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = -40, go = k.max(0, t - 52), pan = go * go * 9, sk = '#9A6242', coat = k.mix('#2F6F78', k.ambC, k.amb * .8), trim = k.mix(mid, deep, .5);
    // seat height: down with a hiss, too high, too low, a little, exactly
    const SK = [[4.6, 0], [5.2, 26, 'in2'], [9, 545, 'soft'], [13, 545], [13.4, 560], [17.5, -400, 'soft'], [22, -400], [22.4, -412], [26, 235, 'soft'], [28.6, 235], [31.5, -118], [34.5, -118], [37.5, 26], [39.4, 26], [41, 0]], seat = k.keys(t, SK) + k.settle(t, 5, 16) + k.settle(t, 9, 14) + k.settle(t, 17.5, 20) + k.settle(t, 26, 15) + k.settle(t, 31.5, 9) + k.settle(t, 41, 4), hit = k.seg(t, 40.6, 43), her = seat - (k.tall ? 250 : 620) * (1 - k.seg(t, 1, 4.6, 'in2')) + (t > 52 ? 2.5 * k.sin(t * 9) * k.min(1, go) : 1.6 * k.osc(t, 3.7));
    // sea, dawn on the line
    k.bg(k.mix(bg, mid, .2), k.mix(bg, bg2, .5)); g.fillStyle = k.lin(0, k.T, 0, H, k.mix(bg, mid, .3), bg, bg2, pale); g.fillRect(k.L, k.T, k.W, H - k.T); g.fillStyle = k.lin(0, H, 0, 420, k.mix(soft, mid, .3), k.mix(mid, bg, .35)); g.fillRect(k.L, H, k.W, k.B - H); k.at(190, H, 0, [2.8, 1], () => k.glow(0, 0, 300, glow, .5 + .45 * hit));
    k.range(5, i => k.oval(-700 + i * 380 - pan * .05 + 12 * k.osc(t, 19, i * .2), -300 + 60 * (i % 3), 260, 24, 0, k.a(soft, .45))); k.line([[k.L, H], [k.R, H]], pale, 5 + 4 * hit);
    k.range(26, i => { const y = H + 14 + 8 * i * (1 + i * .03), x = -900 + 1900 * k.rand(i) + 14 * k.osc(t, 5, i * .17); k.line([[x, y], [x + 40 + 5 * i, y]], k.a(pale, .5 - .012 * i), 3 + i * .1); });
    { const bx = 455 - t * 1.4; k.poly([[bx, H - 12], [bx + 62, H - 12], [bx + 50, H + 2], [bx + 9, H + 2]], mid); k.box(bx + 32, H - 28, 16, 17, pop, 2); k.steam(bx + 38, H - 28, { h: 44, w: 8, alpha: .35, n: 2 }); }
    k.range(9, i => { const x = ((i * 420 - pan) % 3780 + 3780) % 3780 - 1300; k.line([[x, 440], [x, -190], [x + 60, -205]], k.a(deep, .28), 11, { smooth: false }); k.circle(x + 66, -200, 13, k.a(glow, .8)); });
    // inside: seat back, then the driver
    k.at(0, seat, 0, 1, () => { k.tube([[-300, 640], [-318, 330], [-300, 60]], [150, 150, 120], k.mix(pop, deep, .5)); k.tube([[-300, 640], [-318, 330], [-300, 60]], [150, 150, 120], k.grain(deep, -240, 100, -390, 300)); k.box(-352, -90, 88, 150, k.mix(pop, deep, .4), 34); k.box(-352, -90, 88, 150, k.grain(deep, -270, -60, -360, 60), 34); k.range(4, i => k.line([[-262, 140 + i * 90], [-352, 150 + i * 90]], k.a(deep, .45), 5)); });
    const nod = k.keys(t, [[43.4, 0], [44.2, .2], [45.4, -.05], [46, 0]]), seek = k.clamp(-(seat) / 1600, -.26, .26), X = -120 + k.keys(t, [[1, -10], [4.6, 0]]), Y = H + her;
    const look = { skin: sk, hair: '#2A1B22', style: 'bun', top: 'jacket', topC: '#2F6F78', hat: 'cap', hatC: '#24506A', scarf: '#E3B95C' };
    const wind = k.abs(seat - k.keys(t - .12, SK)); k.steam(-385, 540, { h: 120 + 260 * k.clamp(wind / 14), w: 40, alpha: .8 * k.clamp(wind / 12), n: 4, speed: 2.4 });
    k.blob([[X - 250, Y + 520, 1], [X + 215, Y + 480, 1], [X + 215, Y + 1500, 1], [X - 250, Y + 1500, 1]], k.dark(coat, .3));
    // steering wheel and dash
    const hk = (x, y, s, o, c = .24) => { const R = o.rot || 0; k.at(x, y, R, 1, () => k.clip([[-c * s, -3 * s], [3 * s, -3 * s], [3 * s, 3 * s], [-c * s, 3 * s]], () => k.hand(0, 0, s, { ...o, rot: 0 }))); };
    const grip = [212, 262], wh = (c, w) => k.oval(262, 290, 205, 46, -.34, null, c, w);
    const arm = (sx, sy, wx, wy, c, w, up) => { const dx = wx - sx, dy = wy - sy, d = k.max(60, k.hypot(dx, dy)), L = k.max(205, d * .505), h = Math.sqrt(k.max(0, L * L - d * d / 4)), ex = (sx + wx) / 2 - dy / d * h * up, ey = (sy + wy) / 2 + dx / d * h * up; k.tube([[sx, sy], [ex, ey], [wx, wy]], w, c); return k.atan2(wy - ey, wx - ex); };
    const hold = k.seg(t, 5.2, 6.4), W2 = k.arc([290, 520], [330, 226], hold, 60); arm(X + 40, Y + 330, W2[0] - 40, W2[1] + 18, k.dark(coat, .28), [110, 84, 60], 1); wh(deep, 24);
    hk(W2[0] - 44, W2[1] + 20, 118, { rot: -.3, skin: k.dark(sk, .14), sleeve: k.dark(coat, .28), curl: [.6, .75 * hold, .8 * hold, .82 * hold, .86 * hold] });
    k.face(X, Y, 152, { look, tilt: nod + seek * .5, eyes: k.blink(t, 2) * k.keys(t, [[41, 1], [43, .72], [47, .72], [49, .92]]), mouth: k.keys(t, [[4, .1], [9, -.6], [17, -.5], [26, -.7], [36, 0], [42, .2], [45, .85]]), brow: k.keys(t, [[8, 0], [9.5, .9], [13, .4], [17.6, 1], [22, -.4], [27, -.6], [36, .2], [43, .5]]), gaze: [.8, k.clamp(-seat / 260, -.8, .8)] });
    if (hit > 0) k.at(X + 95, H, 0, [1.4, .5], () => k.glow(0, 0, 130, glow, .55 * hit));
    // dash panel, wheel column, near arm on top
    k.blob([[60, 640, 1], [120, 400], [330, 330], [430, 300], [560, 300, 1], [560, 1200, 1], [60, 1200, 1]], trim); k.blob([[60, 640, 1], [120, 400], [330, 330], [430, 300], [560, 300, 1], [560, 1200, 1], [60, 1200, 1]], k.grain(deep, 330, 330, 200, 620)); k.tube([[270, 300], [310, 430]], [40, 64], deep, true); k.oval(262, 290, 40, 17, -.34, k.mix(deep, mid, .3)); for (const a of [.5, 2.7, 4.6]) k.line([[262 + 26 * k.cos(a), 290 + 8 * k.sin(a)], [262 + 190 * k.cos(a) * .94, 290 + 42 * k.sin(a) - 64 * k.cos(a)]], deep, 13);
    k.box(384, 360, 116, 48, deep, 10); k.digits(442, 385, 30, '#FFB08A', { off: k.a(mid, .3) }); k.circle(400, 440, 10, k.mix(k.mix(mid, deep, .5), '#6FD08A', k.clamp(wind / 6))); k.circle(436, 440, 10, k.mix(mid, pop, .4));
    { const w = k.arc([-60, 520], [grip[0] - 84, grip[1] + 52], k.seg(t, 5.6, 7), 90), cl = k.seg(t, 6.9, 7.2), a = arm(X - 30, Y + 340, w[0], w[1], coat, [128, 100, 74], 1); hk(w[0] - 4, w[1], 142, { rot: k.lerp(a, -.3, .35), amb: 0,  skin: k.mix(sk, k.ambC, k.amb * .8), sleeve: coat, curl: [.25 + .45 * cl, .15 + .6 * cl, .15 + .65 * cl, .2 + .62 * cl, .25 + .6 * cl] }); }
    // cab frame: header, door pillar, windscreen pillar, mirror with a passenger
    k.box(k.L, k.T, k.W, -402 - k.T, trim); k.box(k.L, -414, k.W, 14, k.mix(trim, soft, .35)); if (k.tall) { k.box(-380, -560, 700, 110, k.mix(trim, mid, .5), 26); k.box(-380, -560, 700, 110, k.grain(k.a(deep, .7), 0, -540, 0, -420), 26); for (const x of [-300, 240]) k.circle(x, -505, 13, k.mix(trim, deep, .5)); k.box(-330, -900, 620, 210, k.mix(trim, deep, .35), 22); k.range(6, i => k.box(-290, -868 + i * 26, 250, 10, k.mix(trim, mid, .4), 5)); k.circle(120, -795, 62, k.mix(trim, mid, .4)); k.range(5, i => k.circle(120 + 32 * k.cos(i * 1.257), -795 + 32 * k.sin(i * 1.257), 7, k.mix(trim, deep, .5))); k.line([[k.L, -1000], [k.R, -1000]], k.mix(trim, mid, .4), 9); } k.box(k.L, k.T, -432 - k.L, k.H, trim); k.box(k.L, k.T, -432 - k.L, k.H, k.grain(k.a(deep, .8), -430, 0, k.L - 200, 300)); k.box(-440, -402, 10, 1500, k.mix(trim, soft, .35)); k.poly([[352, -404], [392, -404], [520, 306], [474, 306]], trim); k.line([[352, -404], [474, 306]], k.mix(trim, soft, .35), 7);
    k.box(150, -404, 190, 62, k.mix(mid, deep, .25), 14); k.line([[410, -300], [470, -262], [470, -210]], deep, 11, { smooth: false }); k.box(432, -214, 72, 128, deep, 18); k.box(441, -204, 54, 108, k.lin(0, -204, 0, -96, bg2, soft), 12);
    const off = k.seg(t, 52.6, 55, 'in2'), wat = k.clamp(seat / 500, -.45, .45); k.bird(466 + 420 * off, -214 - 260 * off, 58, { pose: off > 0 ? 'fly' : 'perch', color: '#8A5F58', face: off > 0 ? 1 : -1, tilt: off > 0 ? 0 : -wat, flap: t * 5 });
    k.vignette(deep, .4);
  },
};
