export default {
  uk: 'Десять секунд він був з вусами',
  en: 'For ten seconds he had a moustache',
  draw(g, t, k) { // close-up, bathroom mirror
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, S = '#D59A78';
    k.bg(k.mix(pop, pale, .55), k.mix(pop, bg2, .7)); for (let i = -9; i < 9; i++) for (let j = -9; j < 9; j++) if (k.rand(i * 31 + j) > .55) k.box(i * 130 + (j % 2) * 65, j * 130, 124, 124, k.a(k.rand(i + j * 7) > .5 ? pale : pop, .16), 8);
    k.beam([[-900, -700], [-600, -900], [700, 200], [300, 700]], glow, .5);
    // strokes: order in which foam disappears; cells in face units
    const R = 235, cx = 0, cy = -40, turn = k.keys(t, [[4, 0], [6, .7], [14, .7], [16, -.7], [24, -.7], [26, 0], [41, 0], [42, .15], [47, -.15], [50, 0]]), f = turn * .34, up = k.keys(t, [[25, 0], [27, -.16], [32, -.16], [33.5, 0]]);
    const ST = [[7, -.72, .2, .75], [9, -.56, .3, .95], [11.2, -.36, .52, 1.08], [17, .72, .2, .75], [19, .56, .3, .95], [21.2, .36, .52, 1.08], [27.4, -.14, .8, 1.12], [29.6, .1, .8, 1.12]], D = 1.5;
    const must = [44.5, 46.6], prog = ST.map(([s]) => k.seg(t, s, s + D, 'soft')), mp = must.map(s => k.seg(t, s, s + 1.3));
    // one razor, one continuous path: down the cheek, lift, back up for the next stripe
    const PT = []; ST.forEach(([s, x, a, b]) => PT.push([s, [x, a, 0]], [s + D, [x, b, 0]])); must.forEach((s, i) => PT.push([s, [i ? .34 : -.34, .36, 0]], [s + 1.3, [i ? .12 : -.12, .5, 0]]));
    let blade = null; for (const [q0, q1] of [[6, 13.3], [16, 23.3], [26.6, 31.7], [43.7, 48.6]]) { if (t < q0 || t > q1) continue; const P = PT.filter(q => q[0] >= q0 && q[0] <= q1); let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++; const [A, B] = [P[i], P[i + 1]], u = k.clamp((t - A[0]) / (B[0] - A[0])), e = k.E.soft(u), air = i % 2 ? k.sin(e * k.PI) : 0, w = k.seg(t, q0, P[0][0], 'out') * (1 - k.seg(t, P[P.length - 1][0] + .1, q1, 'in2')), bx = k.lerp(A[1][0], B[1][0], e); blade = [bx + f * (1 - k.abs(bx) * .6) + .12 * air, k.lerp(A[1][1], B[1][1], e) + .1 * air, w, air]; }
    const rin = k.pulse(t, 14.2, 16.2, .4) + k.pulse(t, 24.2, 26.6, .4), think = k.pulse(t, 33.5, 43, .8);
    k.at(cx, cy, 0, 1, () => {
      k.face(0, 0, R, { look: { skin: S, hair: '#2B2028', style: 'short', top: 'none', topC: k.dark(S, .02) }, view: 'front', turn, tilt: up * .5, eyes: k.blink(t) * (1 - .4 * k.pulse(t, 45, 48)), gaze: [turn * -.7 + .5 * think * k.osc(t, 2.4), .15 - up], mouth: k.keys(t, [[33, 0], [35, .8], [41, .9], [43.5, 0], [49, 0], [51, .6]]), brow: k.keys(t, [[33, .1], [35, 1], [38, .2], [40, 1], [43, .02], [50, .2]]), amb: 0 });
      k.at(0, 0, up * .5, 1, () => {
        // towel on shoulders
        k.blob([[-560, 420], [-300, 330], [-120, 400], [-190, 700], [-620, 800]], pale); k.blob([[560, 420], [300, 330], [120, 400], [190, 700], [620, 800]], pale); k.blob([[560, 420], [300, 330], [120, 400], [190, 700], [620, 800]], k.grain(k.a(mid, .5), 220, 400, 520, 700));
        // foam patches = union of blobs still not shaved
        const foam = '#FFFFFF', fs = k.mix(pale, pop, .22), B = (x, y, r, i) => { k.circle((x + f * (1 - k.abs(x) * .6)) * R, y * R + 5, r * R, fs); }, B2 = (x, y, r) => k.circle((x + f * (1 - k.abs(x) * .6)) * R - 3, y * R - 3, r * R * .92, foam);
        const all = []; ST.forEach(([s, x, a, b], i) => { for (let q = 0; q < 6; q++) { const y = k.lerp(a, b, (q + .5) / 6); if (prog[i] < (q + .4) / 6) all.push([x + .035 * k.sin(q * 2.1 + i), y, .125 + .025 * k.sin(q * 3 + i)]); } }); for (let q = 0; q < 8; q++) { const x = -.42 + q * .12, side = x < 0 ? 0 : 1, done = side ? (x + .02) / .46 : (x + .44) / .46; if (mp[side] < .1 + done * .9) all.push([x, .40 + .16 * (x * x) * 3.2, .1]); }
        all.forEach(a => B(...a)); all.forEach(a => B2(...a));
      });
      // his hand and razor: the handle runs through the fist
      if (blade) { const [bx, by, w, air] = blade, x = bx * R + (1 - w) * 330, y = by * R + (1 - w) * 460, ha = .78 - .1 * air, HL = 172, gx = x + k.cos(ha) * HL, gy = y + 16 + k.sin(ha) * HL, rot = -2.3, s = 232, q0 = [.62 * s, -.13 * s], ox = gx - (q0[0] * k.cos(rot) - q0[1] * k.sin(rot)), oy = gy - (q0[0] * k.sin(rot) + q0[1] * k.cos(rot));
        const razor = () => k.at(x, y, ha, 1, () => { k.tube([[16, 0], [60, -9], [150, 4], [262, 0]], [13, 17, 27, 23], '#C94A5E'); k.line([[80, -8], [150, -2], [230, -5]], k.a(pale, .5), 5); k.line([[10, 0], [44, -5]], soft, 15); k.at(0, 0, -ha - .06, 1, () => { k.box(-56, -16, 112, 32, k.mix(soft, mid, .35), 9); k.box(-56, -16, 112, 32, k.grain(k.a(deep, .5), 0, -4, 0, 22), 9); k.box(-50, -20, 100, 10, pale, 3); if (w > .95 && air < .5) k.range(5, i => k.circle(-40 + i * 20, 20, 13 - 3 * (i % 2), '#FFFFFF')); }); });
        razor(); k.hand(ox, oy, s, { rot, flip: true, curl: [.62, .66, .74, .8, .86], skin: S, amb: 0 }); }
      // finger strokes the moustache that is only foam
      if (think > 0) { const u = think; k.hand(k.lerp(520, 236, u) + 26 * k.osc(t, 2.4) * u, k.lerp(620, 226, u), 220, { rot: -2.72, flip: true, curl: [.5, .12, .6, .85, .95], skin: S, amb: 0 }); }
    });
    // sink rim and the water that takes everything
    k.blob([[k.L - 60, 440], [-300, 400], [300, 400], [k.R + 60, 440], [k.R + 60, k.B + 60], [k.L - 60, k.B + 60]], pale); k.blob([[k.L - 60, 440], [-300, 400], [300, 400], [k.R + 60, 440], [k.R + 60, k.B + 60], [k.L - 60, k.B + 60]], k.grain(k.a(mid, .4), 0, 420, 0, 640)); k.oval(0, 478, 330, 42, 0, k.mix(pop, pale, .5));
    k.box(-22, 340, 44, 90, k.mix(soft, mid, .4), 16); k.tube([[0, 424], [4 * k.sin(t * 8), 452], [0, 486]], 16 + 5 * rin, k.a(pale, .95)); k.range(5, i => { const u = k.loop(t, 1.6, i / 5); k.oval(0, 480, 30 + 270 * u, 6 + 32 * u, 0, null, k.a(pale, .8 * (1 - u)), 4); });
    k.range(6, i => { const u = k.loop(t, 7, i / 6); k.circle(-440 + i * 26 + 20 * k.wob(t, i, .4), 420 - 700 * u, 16 + 40 * u, k.a(pale, .25 * k.sin(u * k.PI))); }); k.vignette(k.mix(pop, deep, .3), .35);
  },
};
