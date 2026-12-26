export default {
  uk: 'Дзеркальна куля бачить, хто прийшов сам',
  en: 'The mirror ball can see who came alone',
  draw(g, t, k) { // from the ball, straight down
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, rot = t * .16, slow = k.seg(t, 40, 46), beat = t * 1.05;
    k.bg(k.mix(deep, bg, .7)); for (let i = -9; i < 10; i++) for (let j = -9; j < 10; j++) if ((i + j) % 2) k.at(i * 126, j * 126, 0, 1, () => k.box(-63, -63, 126, 126, k.a(k.mix(bg2, pop, .15), .4 + .12 * k.sin(t * 1.4 + i + j)))); k.circle(0, 0, 640, k.rad(0, 0, 60, 640, k.a(mid, .45), k.a(mid, 0)));
    // the squares of light travel over everything
    const spots = (a0, al) => k.range(90, i => { const ring = 1 + (i % 6), a = (i / 90) * k.TAU * 7 + rot * (ring % 2 ? 1 : 1.0) + ring, r = 90 + ring * 118 + 30 * k.rand(i), x = k.cos(a) * r, y = k.sin(a) * r, s = 13 + ring * 4.5; k.at(x, y, a, [1 + ring * .09, 1], () => k.box(-s / 2, -s / 2, s, s, k.a([pale, pale, glow, pop, '#5BE0D6'][i % 5], al), 3)); });
    spots(0, .4);
    // from above a dancer is hair, shoulders and good intentions
    const body = (x, y, r, c, h, s, o = {}) => k.at(x, y, r, o.z || 1, () => { const st = k.sin(beat * k.PI + (o.ph || 0)); for (const q of [-1, 1]) k.oval(q * st * 13 + 4, q * 15, 17, 9, 0, deep); if (o.skirt) { k.circle(0, 0, 52 + 5 * k.abs(st), k.dark(c, .12)); k.range(9, i => k.line([[0, 0], [k.cos(i * .7 + st * .3) * 52, k.sin(i * .7 + st * .3) * 52]], k.a(k.dark(c, .4), .5), 3)); } const arm = o.arm ?? 0; for (const q of [-1, 1]) { const e = q < 0 ? arm : o.arm2 ?? arm; k.tube([[0, q * 36], [k.lerp(16, 34, e), q * k.lerp(50, 44, e)], [k.lerp(26, 66, e), q * k.lerp(34, 24, e) + (o.sw || 0) * 6]], [22, 18, 13], k.dark(c, .14)); k.circle(k.lerp(28, 70, e), q * k.lerp(33, 23, e) + (o.sw || 0) * 6, 9, s); } k.oval(0, 0, 25, 45, 0, c); k.oval(0, 0, 25, 45, 0, k.grain(k.a(k.dark(c, .5), .8), 4, 0, -28, 24)); if (o.long) k.oval(-15, 0, 22, 19, 0, k.dark(h, .15)); k.circle(5, 0, 23, h); k.circle(5, 0, 23, k.grain(k.a(k.dark(h, .5), .7), 8, -4, -12, 18)); k.oval(26, 0, 6, 7, 0, s); });
    const sh = (x, y, r) => k.oval(x + 16 * (x > 0 ? 1 : -1) + x * .04, y + y * .06 + 12, r, r * .86, 0, k.a(deep, .38));
    const P = [[210, -1.1, '#C9453E', '#2F4A8A', '#2A1E22', '#D9A83A'], [310, 2.2, pale, '#3E8E85', '#8A4528', '#1E1820'], [395, 4.1, '#8C6BE0', '#D9A227', '#C9CED6', '#C9CED6'], [500, 5.4, '#46B8AE', '#2B3050', '#1E1820', '#5A3222'], [545, 1.1, glow, '#7A2D4C', '#5A2A22', '#1E1820'], [560, 3.2, pop, '#5C7FAA', '#D9A83A', '#8A4528'], [760, .4, '#6F8FD0', '#2B3050', '#1E1820', '#C9CED6'], [790, 2.8, pop, '#E8E0CC', '#8A4528', '#1E1820'], [770, 4.6, glow, '#33507E', '#1E1820', '#5A3222']], sk = ['#E3AC88', '#7A4B34', '#C98B6B'];
    // two people without a hand to hold: they start at opposite walls
    const near = k.seg(t, 12, 41, 'soft'), a1 = 3.5 + k.sin(t * .35) * .08, away = k.pulse(t, 26, 33, 2.4), L1 = k.spline(t, [[0, [-385, 178]], [8, [-372, 170]], [16, [-285, 150]], [24, [-165, 112]], [30, [-222, 146]], [38, [-110, 55]], [44, [-34, 4]], [60, [-34, 4]]]), L2 = k.spline(t, [[0, [380, -185]], [9, [370, -180]], [17, [290, -160]], [24, [150, -112]], [30, [225, -150]], [38, [105, -52]], [44, [34, -4]], [60, [34, -4]]]);
    if (t > 34) k.circle(0, 0, 330, k.rad(0, 0, 0, 330, k.a(glow, .5 * k.seg(t, 41, 45)), k.a(glow, 0)));
    k.at(0, 0, k.tall ? k.PI / 2 : 0, k.tall ? 1.75 : 1.95, () => {
    P.forEach(([r, a, c1, c2, h1, h2], i) => { const push = r < 260 ? 230 * k.seg(t, 32, 42) : 0, aa = a + t * .06 + .09 * k.sin(t * .2 + i), rr = r + push, x = k.cos(aa) * rr, y = k.sin(aa) * rr * .92, sp = t * (.9 + .2 * (i % 3)) * (i % 2 ? 1 : -1) + i; sh(x, y, 74); k.at(x, y, sp, 1, () => { body(-31, 0, 0, c1, h1, sk[i % 3], { arm: .8, skirt: i % 2 === 0, long: i % 2 === 0, ph: i }); body(31, 0, k.PI, c2, h2, sk[(i + 1) % 3], { arm: .8, ph: i + 1 }); }); });
    // drinks as an alibi: a glass in one hand until courage arrives
    const together = k.seg(t, 41, 45), turn = -.12 + k.max(0, t - 44) * .55 * k.seg(t, 44, 47), d = k.atan2(L2[1] - L1[1], L2[0] - L1[0]), r1 = k.lerp(k.lerp(-.6, d, k.seg(t, 7, 11)), k.atan2(L1[1], L1[0]) + 0, 0) + away * 1.7, r2 = d + k.PI - away * 1.5 + .2 * k.sin(t * .8) * (1 - near); sh(L1[0], L1[1], 48); sh(L2[0], L2[1], 48);
    const one = () => { body(-31 + 0, 0, 0, '#F0E7D4', '#B5562E', '#F0C7AC', { arm: together * .9, arm2: together * .9 + .25 * (1 - together), sw: k.sin(t * 5) * (1 - together), z: 1.12 }); }, two = () => body(31, 0, k.PI, '#E8B23E', '#2A1A2E', '#C98B6B', { arm: together * .9, sw: k.sin(t * 4 + 1) * (1 - together), z: 1.12 });
    if (t < 44) { k.at(L1[0], L1[1], r1, 1, () => k.at(31, 0, 0, 1, one)); k.at(L2[0], L2[1], r2 + k.PI, 1, () => k.at(-31, 0, 0, 1, two)); } else k.at(0, 0, k.atan2(-8, 68) + k.max(0, t - 44) ** 1.4 * .14, 1, () => { const q = 3.23 * (1 - k.seg(t, 44, 46)); k.at(-q, 0, 0, 1, one); k.at(q, 0, 0, 1, two); });
    });
    k.blend('screen', () => spots(0, .2));
    // the ball itself: just its lower mirrors at the edge of sight
    k.range(26, i => { const a = i / 26 * k.TAU + rot * 1.6, R0 = k.hypot(k.W, k.H) / 2 * .98; k.at(k.cos(a) * R0, k.sin(a) * R0, a, 1, () => k.box(-60, -64, 130, 122, k.mix(k.mix(mid, soft, .3), [pale, pop, glow][i % 3], .25 + .25 * k.sin(t * 2 + i * 2)), 8)); });
    k.vignette(deep, .75, .42);
  },
};
