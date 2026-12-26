export default {
  uk: 'Дві щітки помирились раніше за господарів',
  en: 'Two toothbrushes made up before their owners did',
  draw(g, t, k) { // macro: glass on a shelf, tap, one patient drop
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = k.mix(bg2, mid, .35);
    k.bg(k.dark(W, .3), W); for (let i = -5; i < 6; i++) for (let j = -5; j < 6; j++) { k.box(i * 230 + 6, j * 230 + 66, 218, 218, k.mix(W, j + i & 1 ? mid : bg2, .3), 14); k.line([[i * 230 + 24, j * 230 + 84], [i * 230 + 90, j * 230 + 84]], k.a(pale, .13), 8); }
    g.fillStyle = k.grain(k.a(deep, .7), -100, -200, -700, 420); g.fillRect(k.L, k.T, k.W, k.H);
    k.poly([[k.R, -500], [k.R, -60], [-300, 420], [-520, 420]], k.a(soft, .09)); // light from the corridor door
    const door = k.pulse(t, 25, 46, 1.6); k.poly([[k.R, -420], [k.R, 160], [-40, 420], [-420, 420]], k.a(glow, .13 * door));
    k.box(k.L, 330, k.W, k.B, k.mix(soft, bg2, .45)); k.box(k.L, 330, k.W, k.B, k.grain(k.a(deep, .8), 0, 350, 0, 560)); k.box(k.L, 322, k.W, 14, k.mix(soft, pale, .4));
    // tap: flange, lever, neck
    { const m = k.mix(soft, mid, .25); k.shadow(590, 372, 190, 22, deep, .7); k.line([[566, 70], [640, 20], [712, -8]], k.mix(soft, pale, .15), 26); k.circle(716, -10, 21, k.mix(soft, pale, .35)); k.oval(560, 356, 104, 26, 0, k.dark(m, .35)); k.oval(560, 344, 104, 26, 0, m); k.oval(560, 344, 104, 26, 0, k.grain(k.a(deep, .8), 520, 0, 670, 0)); k.oval(560, 336, 62, 15, 0, k.dark(m, .25)); }
    k.tube([[560, 340], [560, 40], [500, -150], [360, -170], [310, -80]], [92, 86, 80, 74, 66], k.mix(soft, mid, .25)); k.tube([[560, 340], [560, 40], [500, -150], [360, -170], [310, -80]], [92, 86, 80, 74, 66], k.grain(k.a(deep, .85), 480, 0, 640, 60)); k.tube([[536, 300], [536, 50], [486, -110], [380, -140]], [8, 12, 12, 6], k.a('#fff', .5)); k.box(270, -96, 80, 34, k.mix(soft, pale, .3), 8);
    const T = 7.3, tt = t + 2, n = k.floor(tt / T), u = tt / T - n, grow = k.clamp(u / .86), fall = k.clamp((u - .86) / .1), hit = u > .96 ? (u - .96) / .04 : 0, since = tt - (n - 1 + .96 + 1) * T; const last = (u > .96 ? n : n - 1), dt = tt - (last + .96) * T;
    if (u < .86) k.blob([[310 - 13 * grow, -62, 1], [310 - 17 * grow, -50 + 30 * grow], [310, -40 + 58 * grow], [310 + 17 * grow, -50 + 30 * grow], [310 + 13 * grow, -62, 1]], '#BFE6F0'); else if (u < .96) k.oval(310, k.lerp(0, 400, fall * fall), 14, 21, 0, '#BFE6F0'); void hit; void since;
    if (dt > 0 && last >= 0 && dt < 2.4) k.range(3, i => { const v = k.clamp((dt - i * .22) / 1.8); if (v > 0 && v < 1) k.oval(310, 402, 30 + 210 * v, 8 + 40 * v, 0, null, k.a(pale, .6 * (1 - v)), 5); }); if (dt > 0 && last >= 0 && dt < .7) k.range(6, i => { const a = -k.PI * (.15 + .14 * i); k.circle(310 + k.cos(a) * 260 * dt, 400 + k.sin(a) * 300 * dt + 500 * dt * dt, 6, '#BFE6F0'); });
    const shock = last >= 0 && dt > 0 ? k.sin(dt * 19) * Math.exp(-dt * 3.5) : 0;
    // the glass holds a quarrel
    const gx = -90, gy = 350, GW = 170, GH = 360; k.shadow(gx + 40, gy + 26, 250, 26, deep, .7); k.oval(gx, gy, GW - 14, 30, 0, k.a('#9FD0DD', .5));
    // turn: -1 away, +1 face to face; steps with each drop
    const turnA = k.keys(t, [[5, -1], [5.8, -.7], [12.3, -.7], [13.1, -.35], [19.6, -.35], [20.4, .1], [26.9, .1], [28.2, 1, 'back']]), turnB = k.keys(t, [[12.3, -1], [13.5, -.85], [19.7, -.85], [20.6, -.4], [29, -.4], [30.5, .5], [34.2, .5], [35.6, 1, 'back']]), lean = k.anti(t, 38, 39.7, .06, .0) + k.settle(t, 39.2, .14, 1.3, 1.5);
    const brush = (s, turn, c, worn) => { const ang = s * k.lerp(.3, -.075, lean) + shock * .012, bx = gx - s * k.lerp(70, 30, lean) * -1 * (lean > .5 ? 1 : 1); k.at(gx + s * k.lerp(-52, 74, lean), gy - 12, ang, 1, () => { const w = 30 + 5 * k.abs(turn); k.tube([[0, 0], [2, -220], [0, -440], [0, -520]], [44, 48, 26, 30], c); k.tube([[0, 0], [2, -220], [0, -440], [0, -520]], [44, 48, 26, 30], k.grain(k.a(k.dark(c, .5), .9), 0, 0, 26, 6)); k.tube([[-9, -40], [-8, -210]], [6, 8], k.a('#fff', .45)); k.range(4, i => k.box(-14, -176 + i * 22, 28, 9, k.a(k.dark(c, .4), .6), 4));
      k.at(0, -590, 0, 1, () => { const d = -s * turn; k.box(-w / 2 - 3, -86, w + 6, 172, c, 18); // head
        const L = 74 * d; k.range(9, i => { const y = -72 + i * 18, sp = worn ? (i - 4) * 3.2 : 0; k.range(3, j => { const o = (j - 1) * 7; k.line([[d * w * .4 + o * (1 - k.abs(d)), y], [d * w * .4 + L * (1 + .06 * k.sin(i * 3 + j)) + o * (1 - k.abs(d)), y + sp + j * 2]], [k.mix(pale, soft, .2), pale, i % 3 ? '#9FD0DD' : pop][j], 8); }); }); if (k.abs(d) < .5) k.range(27, i => k.circle(-10 + (i % 3) * 10, -72 + k.floor(i / 3) * 18, 5 * (1 - k.abs(d) * 2), pale)); }); }); void bx; };
    brush(1, turnA, pop, 1); brush(-1, turnB, '#3FA79C', 0);
    // foam kiss
    const kiss = k.seg(t, 44, 46); if (kiss > 0) { k.range(3, i => { const v = (t - 45 - i * 2.6) / 5; if (v > 0 && v < 1) k.circle(gx + 26 * k.sin(v * 6 + i * 2), -250 - 230 * v, 13 + 7 * i, null, k.a(pale, .8 * (1 - v)), 4); }); }
    k.poly([[gx - GW, gy - GH], [gx + GW, gy - GH], [gx + GW - 16, gy], [gx - GW + 16, gy]], k.a('#9FD0DD', .16)); k.oval(gx, gy, GW - 16, 28, 0, null, k.a(pale, .5), 5); k.oval(gx, gy - GH, GW, 34, 0, null, k.a(pale, .65), 7); k.line([[gx - GW, gy - GH], [gx - GW + 16, gy]], k.a(pale, .45), 6); k.line([[gx + GW, gy - GH], [gx + GW - 16, gy]], k.a(pale, .45), 6); k.poly([[gx - GW + 30, gy - GH + 50], [gx - GW + 56, gy - GH + 54], [gx - GW + 62, gy - 40], [gx - GW + 42, gy - 44]], k.a('#fff', .3)); k.oval(gx, gy - 46 + shock * 3, GW - 20, 28, 0, k.a('#BFE6F0', .28));
    // hers, his: a comb and a ring taken off, then a shadow passes, twice, then together
    k.at(-420, 400, -.2, 1, () => { k.box(-126, 6, 236, 40, k.a(deep, .35), 8); k.blob([[-134, -4], [-120, -20], [-10, -27], [92, -20], [104, -4], [100, 14, 1], [-130, 14, 1]], '#8E5438'); k.line([[-118, -13], [-10, -20], [90, -13]], k.a('#fff', .3), 5); k.range(17, i => k.box(-122 + i * 13, 10, 6, 40, '#7A4630', 2)); }); k.oval(154, 430, 34, 13, 0, k.a(deep, .4)); k.oval(150, 424, 30, 13, 0, null, k.dark(glow, .35), 10); k.oval(150, 419, 30, 13, 0, null, glow, 8); k.circle(134, 409, 4, '#fff');
    const sh = (a, b, dir) => { const v = (t - a) / (b - a); if (v > 0 && v < 1) k.alpha(.3, () => { const x = dir * k.lerp(-1300, 1300, v); k.blob([[x - 210, 700], [x - 190, -60], [x - 90, -160], [x - 100, -360], [x, -430], [x + 100, -360], [x + 90, -160], [x + 190, -60], [x + 210, 700]], deep); }); }; sh(9, 13, -1); sh(16, 20, 1); sh(50, 57, 1); sh(50.7, 57.7, 1);
    k.vignette(deep, .65);
  },
};
