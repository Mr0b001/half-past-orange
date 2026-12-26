export default {
  uk: 'Мушка допливла до рекорду першою',
  en: 'The fly was first to reach the record',
  draw(g, t, k) { // macro: the glass tube of a rain gauge, one castaway
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = 158, PX = 15, RIM = 113;
    const L = k.spline(t, [[0, 28], [10, 43], [19, 62], [28, 82], [36, 97], [42, 101], [51, 110], [60, 111]]), sy = 128, Y = mm => sy + (L - mm) * PX, tap = [39.2, 40.1], hitA = tap.reduce((a, s) => a + k.settle(t, s, 1, 3.2, 2.6), 0), ink = '#2B3438';
    k.bg(k.mix(deep, bg, .45), bg, k.mix(bg2, soft, .3));
    // a garden out of focus, sinking slowly as we climb
    const pr = (L - 28) * 4; k.range(20, i => { const x = -1100 + i * 116, h = 260 + 240 * k.rand(i); k.box(x, 330 + pr - h, 96, 1500, k.mix(k.mix(bg, mid, .45), deep, .12 * (i % 3)), [40, 40, 0, 0]); }); k.range(22, i => { const x = k.lerp(-1050, 1050, k.rand(i)), y = -330 + 560 * k.rand(i + 30) + pr * 1.2, r = 60 + 90 * k.rand(i + 60); k.oval(x + 9 * k.sin(t * 1.3 + i), y, r, r * .7, .4 * k.rand(i), k.a(k.mix(mid, '#4E8A5A', .35), .3)); });
    k.rain({ n: 130, alpha: .32, len: 70, slant: .1 });
    // the post and its bracket pass by
    k.at(0, -20, 0, 1.2, () => {
    const wood = k.mix('#7A5A44', mid, .25); k.box(-330, k.T, 660, k.H, wood); k.box(-330, k.T, 660, k.H, k.grain(k.a(deep, .8), -120, 0, 360, 90)); k.range(9, i => { const x = -300 + i * 76; k.line(Array.from({ length: 9 }, (_, j) => [x + 14 * k.sin(j * 1.3 + i * 2 + k.floor(0)), k.T + j * k.H / 7]), k.a(deep, .28), 4); }); k.line([[-326, k.T], [-326, k.B]], k.a(pale, .35), 6);
    for (const m of [38, 88]) { const y = Y(m); k.box(-250, y - 34, 500, 68, k.dark(soft, .35), 12); k.box(-250, y - 34, 500, 10, k.a(pale, .5), 6); for (const s of [-1, 1]) { k.circle(s * 218, y, 15, soft); k.line([[s * 218 - 9, y - 6], [s * 218 + 9, y + 6]], deep, 4); } }
    // the tube, seen through
    k.at(hitA * 5, 0, 0, 1, () => {
      const top = Y(RIM), bot = k.min(k.B + 60, Y(0)); k.box(-W - 22, top, 2 * W + 44, bot - top, k.a(pale, .16), 0); k.box(-W, k.max(k.T - 40, top), 2 * W, bot - k.max(k.T - 40, top), k.a(k.mix(bg, deep, .25), .55));
      const wave = x => (6 + 13 * k.min(1, k.abs(hitA) * 1.4)) * k.sin(x / 46 + t * 2.2) + 3 * k.sin(x / 19 - t * 3.1), surf = []; for (let x = -W; x <= W; x += 12) surf.push([x, sy + wave(x)]);
      k.poly([...surf, [W, bot], [-W, bot]], k.lin(0, sy, 0, sy + 620, k.mix(bg2, pale, .45), k.mix(mid, bg, .35), k.mix(deep, mid, .4))); k.oval(0, sy + 4, W, 17, 0, k.a(pale, .45)); k.line(surf, '#FFFFFF', 5);
      k.range(8, i => { const u = k.loop(t, 4 + i * .4, k.rand(i)); k.circle(-110 + 220 * k.rand(i + 5) + 7 * k.sin(t * 3 + i), sy + 30 + 480 * (1 - u), 4 + 6 * k.rand(i + 9), null, k.a(pale, .7 * k.min(1, u * 5)), 2.5); });
      // drops that fall inside
      k.range(4, i => { const T = 2.3 + i * .55, u = k.loop(t, T, k.rand(i + 3)), n = k.floor(t / T + k.rand(i + 3)), x = -120 + 240 * k.rand(n * 7 + i); if (u < .3) k.oval(x, k.lerp(k.T - 40, sy, u / .3), 6, 17, 0, pale); else if (u < .75) { const v = (u - .3) / .45; k.oval(x, sy + 3, 70 * v, 13 * v, 0, null, k.a('#FFFFFF', 1 - v), 4); for (const s of [-1, 1]) k.circle(x + s * 40 * v, sy - 70 * k.sin(k.min(1, v * 1.3) * k.PI), 5 * (1 - v), pale); } });
      // the scale
      for (let m = k.floor(L - 34); m < k.min(RIM - 1, L + 46); m++) { if (m < 1) continue; const y = Y(m), big = m % 10 === 0, half = m % 5 === 0; k.line([[W - (big ? 92 : half ? 62 : 38), y], [W - 8, y]], k.a(ink, .9), big ? 6 : 3.5); if (big) k.text(String(m), W - 128, y, 44, ink, { weight: 800 }); }
      // two years somebody remembered
      const p = Y(64); k.line([[-W + 6, p + 2], [-70, p - 3], [10, p + 2]], k.a(ink, .75), 5); k.line([[-60, p + 6], [6, p + 7]], k.a(ink, .45), 3); k.text('2019', -84, p - 26, 38, k.a(ink, .75), { font: 'serif', rot: -.05 });
      const q = Y(97); k.line([[-W + 4, q + 1], [-40, q - 2], [52, q + 1]], '#B5333F', 9); k.line([[-W + 10, q + 10], [40, q + 9]], k.a('#B5333F', .6), 4); k.text('1987', -74, q - 34, 54, '#B5333F', { font: 'serif', rot: -.04, weight: 700 });
      // the castaway
      const out = k.seg(t, 50.6, 53.4), nerv = tap.reduce((a, s) => k.max(a, k.pulse(t, s, s + 1.3, .3)), 0), cheer = k.pulse(t, 36.4, 38.8, .4) + k.pulse(t, 20, 21.6, .3), fx0 = -34 + 62 * k.sin(t * .42) * (1 - k.seg(t, 45, 50)) + 100 * k.seg(t, 45, 50.6), fx = k.lerp(fx0, W + 4, out), up = Y(RIM) - 24, fy = k.lerp(sy + wave(fx0) - 26 - 26 * nerv - 12 * cheer, up, k.E.soft(out)) - 46 * k.sin(k.PI * out), fr = .06 * k.sin(t * 2.2) - .5 * k.sin(k.PI * out) + .2 * hitA, row = t * 5.4, wip = k.seg(t, 54, 54.6);
      k.oval(fx, sy + wave(k.clamp(fx, -W, W)) + 4, 78 * (1 - out), 9 * (1 - out), 0, k.a(deep, .4));
      k.at(fx, fy, fr, 1.18, () => {
        const c = '#2A2330', leg = (x, a, r, far) => k.line([[x, 4], [x + a * 26, -9], [x + a * 44 + r, 25]], far ? k.light(c, .22) : c, 5, { smooth: false });
        for (const f of [1, 0]) for (let i = 0; i < 3; i++) { const pw = (1 - out) * (i === 1 ? 15 : 9) * k.sin(row + f * .5 + i * .4); leg(-16 + i * 17, i - .9, pw + (wip && i === 2 ? 10 * k.sin(t * 17 + f * 3) : 0), f); }
        const fl = k.sin(t * 38) * k.max(k.seg(nerv, 0, .6), k.min(1, 3 * k.sin(k.PI * out))); k.at(-6, -14, -.12 - .5 * k.abs(fl), 1, () => { k.blob([[0, 0, 1], [-34, -26], [-86, -20], [-92, -2], [-40, 6]], k.a(soft, .75)); }); 
        k.blob([[-74, -2], [-52, -24], [-14, -25], [-4, 0], [-20, 13], [-56, 14]], c); k.blob([[-74, -2], [-52, -24], [-14, -25], [-4, 0], [-20, 13], [-56, 14]], k.grain('#6F7F8E', -20, -4, -60, -26)); k.range(3, i => k.line([[-58 + i * 15, -20], [-62 + i * 15, 12]], k.a(soft, .35), 3)); k.oval(6, -11, 25, 22, 0, c); k.oval(2, -20, 13, 6, -.2, k.a(soft, .5));
        k.at(-2, -22, -.28 - .7 * k.abs(fl), 1, () => { k.blob([[0, 0, 1], [-36, -30], [-96, -30], [-106, -8], [-46, 6]], k.a(pale, .72)); k.line([[-6, -4], [-50, -16], [-98, -18]], k.a(ink, .5), 2.4); k.line([[-10, -2], [-50, -4], [-96, -8]], k.a(ink, .5), 2.4); });
        k.at(36, -14, .12 * k.sin(t * 1.7) - .3 * cheer - .25 * k.pulse(t, 24, 35, 2), 1, () => { k.circle(0, 0, 19, c); k.oval(6, -4, 14, 16, .2, '#A33B3F'); k.oval(6, -4, 14, 16, .2, k.grain('#5A1A24', 4, -8, 14, 14)); k.oval(1, -10, 4, 5, .3, k.a('#FFFFFF', .85)); k.line([[12, 12], [16, 22]], c, 5); for (const s of [0, 1]) k.line([[10, -17], [18 + s * 6, -29 - 4 * k.sin(t * 7 + s)]], c, 3); if (wip) for (const s of [0, 1]) k.line([[-14, 14], [6 + 7 * k.sin(t * 15 + s * 3), 20], [18 + 6 * k.sin(t * 15 + s * 3), 6]], c, 4.5); });
      });
      // glass on top: walls, rim, reflections
      const T0 = k.max(k.T - 60, top); for (const s of [-1, 1]) { k.box(s * (W + 11) - 11, T0, 22, bot - T0, k.a(pale, .55)); k.line([[s * (W + 1), T0], [s * (W + 1), bot]], k.a(deep, .35), 3); k.line([[s * (W + 17), T0], [s * (W + 17), bot]], k.a('#FFFFFF', .7), 4); } k.box(-W + 14, T0 + 20, 24, bot - T0, k.a('#FFFFFF', .2), 12); k.box(-W + 46, T0 + 20, 8, bot - T0, k.a('#FFFFFF', .16), 4);
      if (top > k.T - 60) { k.box(-W - 34, top - 13, 48, 27, k.mix(pale, '#FFFFFF', .4), 13); k.box(W - 14, top - 13, 48, 27, k.mix(pale, '#FFFFFF', .4), 13); k.oval(0, top, W + 6, 9, 0, null, k.a(pale, .8), 5); }
      k.range(13, i => { const m = k.L + 1, my = ((k.rand(i) * 1300 + t * (6 + 20 * k.rand(i + 9)) + L * PX) % 1300) - 640, x = (i % 2 ? 1 : -1) * (W + 10) + 12 * (k.rand(i + 4) - .5); if (my > T0) k.oval(x, my, 5 + 5 * k.rand(i + 2), 9 + 8 * k.rand(i + 2), 0, k.a(m ? '#FFFFFF' : pale, .65)); });
    });
    // a respectful finger, later a roof
    const f = k.keys(t, [[37.2, 0], [38.8, 1], [41, 1], [43, 0]]), kn = tap.reduce((a, s) => a + k.pulse(t, s - .16, s + .22, .15), 0), sk = '#C98B6B';
    if (f > 0) { const s = 330, rot = k.PI + .2, tx = k.lerp(900, W + 28 + 34 * (1 - kn), f), ty = Y(97) + 22 + 210 * (1 - f), lx = .985 * s, ly = .05 * s; k.hand(tx - lx * k.cos(rot) + ly * k.sin(rot) * 1, ty - lx * k.sin(rot) - ly * k.cos(rot) * 1, s, { skin: sk, sleeve: '#D9B36B', rot, flip: true, curl: [.42, .04 + .1 * (1 - kn), .72, .84, .92] }); }
    const r = k.anti(t, 54.6, 57.2, .02, .04); if (r > 0) k.hand(k.lerp(1300, 535, r), k.lerp(-460, -150, r) + 3 * k.osc(t, 3), 400, { skin: sk, sleeve: '#D9B36B', rot: k.PI - .16, flip: true, curl: [.25, .2, .22, .25, .3] });
    if (f > .5) tap.forEach(s => { const u = (t - s) / .5; if (u > 0 && u < 1) k.range(3, i => { const a = -.5 + i * .5; k.line([[W + 50 + k.cos(a) * (20 + 50 * u), Y(97) - 40 + k.sin(a) * 60 - 40 * u], [W + 50 + k.cos(a) * (46 + 60 * u), Y(97) - 40 + k.sin(a) * 90 - 50 * u]], k.a(pale, 1 - u), 6); }); });
    });
    k.vignette(deep, .5);
  },
};
