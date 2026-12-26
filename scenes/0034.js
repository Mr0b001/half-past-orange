export default {
  uk: 'Нитка теж погано бачить о цій порі',
  en: 'The thread cannot see much at this hour either',
  draw(g, t, k) { // macro: eye of a needle, end of a thread
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cloth = k.mix(bg2, '#5A2E5A', .25);
    k.bg(k.dark(cloth, .1), k.dark(cloth, .35)); for (let i = -14; i < 15; i++) { const a = 8 * k.sin(i); k.line([[i * 90 - 300, k.T - 10], [i * 90 + a, 0], [i * 90 + 260, k.B + 10]], k.a(deep, .22), 26); }
    k.glow(-80, -120, 760, glow, .34); // lamp from the upper left
    // soft things behind: button hill, spool tower
    k.at(470, 260, .3, 1, () => { k.circle(16, 24, 190, k.a(deep, .5)); k.circle(0, 0, 180, k.mix('#C9764A', bg, .35)); k.circle(0, 0, 180, k.grain(k.a(deep, .8), 0, -20, 150, 170)); k.circle(0, 0, 138, null, k.a(deep, .35), 12); for (const [x, y] of [[-34, -34], [34, -34], [-34, 34], [34, 34]]) k.circle(x, y, 19, k.dark(cloth, .5)); k.line([[-34, -34], [34, 34]], '#3FB8A8', 13); });
    const sr = k.seg(t, 40, 56) * 9; k.at(-560, 300, -.18, 1, () => { k.box(-150, -260, 300, 44, k.mix('#C9A06A', bg, .2), 14); k.box(-150, 170, 300, 44, k.mix('#C9A06A', bg, .3), 14); k.box(-116, -218, 232, 390, '#3FB8A8'); k.box(-116, -218, 232, 390, k.grain('#125A56', -40, 0, 130, 60)); k.range(20, i => k.line([[-116, -206 + i * 20], [116, -198 + i * 20]], k.a(deep, .22 + .1 * k.sin(i * 2 + sr * 3)), 4)); });
    // needle in her left hand: big, steel, with a sky in the eye
    const tn = 4 * k.wob(t, 1, 1.6) * (1 - k.seg(t, 33, 35)), nx = 130 + tn, ny = -90 + 3 * k.wob(t, 2, 1.5);
    const threaded = k.seg(t, 35, 37.4), pull = k.keys(t, [[37.4, 0], [41, .55], [43, .55], [48, 1]]), lift = k.seg(t, 50, 56);
    // attempts: x of tip rel. to the eye, y miss
    const tip = k.spline(t, [[0, [-430, 150]], [3, [-120, 40]], [5, [-26, 34]], [6.4, [30, 40]], [8.5, [-190, 80]], [11, [-60, -46]], [13, [34, -52]], [15, [-240, 40]], [16, [-330, 10]], [20, [-330, 10]], [23, [-70, 8]], [25, [-16, 17]], [26, [-60, 10]], [28, [-240, 60]], [31, [-250, 50]], [34, [-50, 0]], [35, [-6, 0]], [37.4, [150, 4]], [60, [150, 4]]]), tx = nx + tip[0], ty = ny + tip[1];
    const fray = 1 - k.seg(t, 17, 19.4), bend = t > 4.6 && t < 8 ? k.pulse(t, 4.9, 7.4, .8) : k.pulse(t, 12, 14.4, .8) + .6 * k.pulse(t, 24.6, 26.4, .5);
    const needle = (front) => k.at(nx, ny, .42, 1, () => { const st = k.mix(soft, pale, .45); if (!front) { k.tube([[14, 1300], [16, 300], [16, 120]], [4, 34, 52], k.a(deep, .35)); k.tube([[0, 1300], [0, 300], [0, 110], [0, -70], [0, -118]], [4, 34, 50, 60, 30], st); k.tube([[4, 1300], [6, 300], [12, 110], [16, -70]], [2, 14, 22, 24], k.a(mid, .8)); k.oval(0, 0, 17, 74, 0, k.mix(cloth, deep, .55)); k.oval(0, 0, 17, 74, 0, null, k.a(mid, .9), 4); k.line([[-15, 260], [-20, 110], [-24, -30]], '#FFFFFF', 5); } else { k.tube([[24, 90], [30, 0], [22, -80]], [16, 15, 14], k.mix(st, mid, .4)); } });
    needle(false);
    const red = '#3FB8A8';
    // thread
    const skin = '#E5B79A', slv = '#8C6BD1', at = (to, s, o, key = 'pinch', draw = true) => { const O = { skin, sleeve: slv, amb: .14, ...o }, q = k.hand(9e4, 9e4, s, O)[key], w = [to[0] - q[0] + 9e4, to[1] - q[1] + 9e4]; if (draw) { k.tube([[w[0] - 2.2 * s * k.cos(O.rot), w[1] - 2.2 * s * k.sin(O.rot)], [w[0] - 6 * s * k.cos(O.rot), w[1] - 6 * s * k.sin(O.rot)]], .54 * s, k.mix(slv, k.ambC, .112), true); k.hand(w[0], w[1], s, O); } };
    // the pushing fingers hold the thread a little behind its end; the pulling fingers take the end on the other side
    const wq = k.pulse(t, 15, 20.6, 1), go = k.seg(t, 38.6, 40.6, 'in'), fx = tx - 150 - (threaded > 0 ? tip[0] + 6 : 0) * .92, fy = ty + 34, slack = k.lerp(1, .15, pull), T0 = [[k.L - 30, 420], [-700, 330 - 12 * k.osc(t, 5)], [fx - 230, fy + 190 * slack], [fx - 90, fy + 40 * slack], [fx, fy]], hP = [fx - 60 * wq, fy + 10 * wq];
    const cord = p => { k.line(p.map(([a, b]) => [a + 6, b + 16]), k.a(deep, .35), 15); k.line(p, k.dark(red, .3), 17); k.line(p.map(([a, b]) => [a, b - 2]), red, 12); };
    const take = k.seg(t, 37.5, 38.9, 'io'), shut = k.seg(t, 38.9, 39.2), grab = t > 39.2;
    if (threaded <= 0) { cord([...T0, [tx - 90, ty + 24 + 26 * bend], [tx - 44, ty + 6 - 46 * bend], [tx, ty]]); k.range(3, i => { const a = (i - 1) * .5 * (fray + .12); k.line([[tx - 4, ty], [tx + 22, ty + 26 * a], [tx + 34 + 16 * fray, ty + 62 * a + 8 * fray * k.sin(i * 3)]], red, 4.5); }); }
    else { const ex = k.lerp(tx, 560, pull), ey = k.lerp(ty, -250 - 70 * lift, pull) + 6 * k.osc(t, 3) * pull; cord([...T0.slice(0, 3), ...(go < .9 ? T0.slice(3).map(([a, b]) => [a, b + 24 * go]) : [[fx, fy + 24]]), [nx - 60, ny + 10], [nx, ny], [k.lerp(tx - 40, 300, pull), k.lerp(ty, -40 + 160 * (1 - pull), pull)], [ex, ey]]); needle(true);
      if (take > 0) at(grab ? [ex, ey] : k.arc([900, -560], [ex, ey], take, -40), 230, { rot: 2.52, flip: true, pose: ['open', 'pinch', k.lerp(.45, 1, shut)] }, 'pinch'); }
    if (go < 1) at([hP[0] - 420 * go, hP[1] + 560 * go], 260, { rot: -.55, pose: 'pinch' });
    // the hand that holds the needle, below
    at([nx - .408 * 445, ny + .913 * 445], 290, { rot: -1.86, flip: true, pose: 'pinch', amb: .16 });
    // glasses lowered from the forehead on the third try; the world gets sharper
    const gl = k.seg(t, 28.4, 31.6); if (gl > 0) { const gy = k.lerp(-1100, -60, gl) - 900 * k.seg(t, 50, 55, 'in2'); for (const s of [-1, 1]) { k.circle(s * 330 - 20, gy, 270, k.a('#DDF4FA', .07), k.mix('#7A2D3A', deep, .2), 26); k.line([0, 1, 2, 3, 4].map(i => [s * 330 - 20 + 236 * k.cos(-2.6 + i * .16), gy + 236 * k.sin(-2.6 + i * .16)]), k.a('#fff', .4), 12); } k.line([[-84, gy - 40], [-20, gy - 66], [44, gy - 40]], k.mix('#7A2D3A', deep, .2), 24); }
    const ok = k.pulse(t, 35, 39, .8); k.glow(nx, ny, 260, pale, .45 * ok); k.range(12, i => { const u = k.loop(t, 9, k.rand(i)); k.circle(-300 + 700 * k.rand(i + 5) + 30 * k.sin(u * 6), 300 - 700 * u, 3, k.a(glow, .5 * k.sin(u * 3.14))); });
    k.vignette(deep, .65);
  },
};
