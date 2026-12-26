export default {
  uk: 'У неї немає слуху, зате є чотири лапи',
  en: 'She has no ear for music, but she has four feet',
  draw(g, t, k) { // a mouse crosses the keyboard of a school piano
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, KW = 86, Y = 190, torch = k.pulse(t, 38, 47, 1);
    k.bg(bg, bg2); k.poly([[-560, k.T], [-200, k.T], [260, 60], [-260, 60]], k.a(soft, .13)); // moon through a window
    const EL = -1500, EW = 3000;
    const mx = k.spline(t, [[0, -640], [4, -430], [10, -190], [14, -90], [18, -80], [23, 60], [27, 100], [30.5, -330], [34, 330], [38.5, 380], [47, 385], [51, 250], [54, 190], [60, 120]]), v = mx - k.spline(t - .1, [[0, -640], [4, -430], [10, -190], [14, -90], [18, -80], [23, 60], [27, 100], [30.5, -330], [34, 330], [38.5, 380], [47, 385], [51, 250], [54, 190], [60, 120]]), f = k.turn(t, [[26.95, -1], [30.3, 1], [47.2, -1]], 1, .45), still = k.pulse(t, 38.8, 47, .3);
    k.at(-mx * .62 * (k.tall ? 1.6 : 1.3), k.tall ? 40 : -18, 0, k.tall ? 1.6 : 1.3, () => { // the camera trots along
    k.box(EL, -330, EW, 330, k.mix('#3A1E3A', deep, .4)); k.box(EL, -330, EW, 330, k.grain(k.a(deep, .9), 0, -300, -60, 60)); k.box(EL, -352, EW, 26, k.mix('#7A3E4E', bg2, .3)); k.box(EL, -20, EW, 72, k.mix('#7A3E4E', bg2, .35)); k.box(EL, 44, EW, 12, '#B0476C');
    const tail = k.seg(t, 55, 55.5) * (1 - k.seg(t, 57.5, 58.5)), jump = k.pulse(t, 15.2, 16.4, .4), pressed = i => { const c = i * KW + KW / 2, a = k.clamp(1.25 - k.abs(c - mx) / (KW * .75)) * (1 - jump) * (still > .5 ? .8 : 1), b = t > 16.2 ? k.pulse(t, 16.2, 17.6, .15) * (k.abs(c - mx) < KW * 1.6 ? 1 : 0) : 0, tl = k.clamp(1.25 - k.abs(c - mx - 210) / (KW * .75)) * tail; return k.max(k.clamp(a), b, tl); };
    for (let i = -14; i < 14; i++) { const x = i * KW, n = k.a([pop, glow, '#F09AB8', pale][((i % 4) + 4) % 4], .9), p = pressed(i), amp = 9 * p, X = x + KW / 2; for (const o of [-14, 14]) { const pts = []; for (let j = 0; j <= 12; j++) pts.push([X + o + amp * k.sin(j / 12 * k.PI) * k.sin(t * 50 + o), -326 + j * 25]); k.line(pts, k.mix(k.a(soft, .3), n, k.clamp(p * 5)), k.lerp(2, 4, k.clamp(p * 5))); } k.at(X, -30, 0, 1, () => { k.line([[0, 20], [0, -20 - p * 70]], '#C79A62', 8); k.box(-15, -56 - p * 70, 30, 40, pale, 12); });
      // last press time for rising notes: sample a few moments back
      }
    for (let q = 0; q < 26; q++) { const s = k.floor(t * 4) / 4 - q * .25; if (s < 0) continue; const m0 = k.spline(s, [[0, -640], [4, -430], [10, -190], [14, -90], [18, -80], [23, 60], [27, 100], [30.5, -330], [34, 330], [38.5, 380], [47, 385], [51, 250], [54, 190], [60, 120]]), a = k.floor(m0 / KW), m1 = k.spline(s - .25, [[0, -640], [4, -430], [10, -190], [14, -90], [18, -80], [23, 60], [27, 100], [30.5, -330], [34, 330], [38.5, 380], [47, 385], [51, 250], [54, 190], [60, 120]]); if (a === k.floor(m1 / KW)) continue; const u = (t - s) / 6, x = a * KW + KW / 2; if (u < 1) k.oval(x, -90 - u * 420 * (k.tall ? 1.6 : 1), 60 + 60 * u, 16 + 18 * u, 0, null, k.a([pop, glow, '#F09AB8', pale][((a % 4) + 4) % 4], .9 * (1 - u) * k.min(1, u * 14)), 8 * (1 - u) + 1); }
    // keys
    for (let i = -14; i < 14; i++) { const x = i * KW, p = pressed(i), y = Y - 116 + p * 13; k.box(x + 2, y, KW - 4, 196, k.mix(pale, mid, .16 + .12 * p), 6); k.box(x + 2, y + 196, KW - 4, 74, k.mix(pale, mid, .42), [0, 0, 12, 12]); k.box(x + 2, y + 196, KW - 4, 74, k.grain(k.a(deep, .7), x, y + 200, x - 20, y + 290), [0, 0, 12, 12]); if (p > 0) k.glow(x + KW / 2, y + 100, 90, glow, .4 * p); }
    k.box(EL, Y - 126, EW, 14, '#8E2F4F');
    for (let i = -14; i < 14; i++) if ([0, 1, 3, 4, 5].includes(((i % 7) + 7) % 7)) { const x = i * KW + KW; k.box(x - 25, Y - 114, 50, 112, deep, 6); k.box(x - 18, Y - 114, 36, 98, k.mix(deep, mid, .45), 5); }
    k.box(EL, Y + 164, EW, k.B, k.mix('#5A2A40', deep, .35)); k.box(EL, Y + 156, EW, 14, k.mix('#7A3E4E', bg2, .2)); k.range(7, i => { const x = -1050 + i * 300; k.box(x, Y + 200, 270, 420, null, 14, k.a('#7A3E4E', .5), 5); k.box(x + 16, Y + 216, 238, 388, k.a(deep, .25), 8); }); k.circle(0, Y + 180, 9, '#D7B24A'); k.box(-2, Y + 178, 4, 9, deep);
    // the caretaker's torch in the dark hall
    if (torch > 0) { const bx = k.lerp(1000, -900, k.seg(t, 38.5, 47)); k.beam([[bx + 60, -470], [bx + 90, -470], [bx + 360, 420], [bx - 260, 420]], pale, .5 * torch); }
    // mouse
    const my = Y + 30 - 100 * k.sin(k.clamp((t - 15.2) / 1) * k.PI) + 8, S = 1.55, run = k.clamp(k.abs(v) / 5), leg = mx / 26, c1 = k.mix(soft, bg2, .22), c2 = k.dark(c1, .22), up = still;
    k.shadow(mx, Y + 42, k.lerp(64, 100, k.abs(f)), 14); k.at(mx, my, 0, S, () => { // f: 1 looks right, -1 looks left, between them she turns towards us
      const af = k.abs(f), s = 1 - af, w = (f + 1) / 2, turnTo = (P, pair, thin) => P.map((p, i) => k.lerp([-P[pair[i]][0], P[pair[i]][1]], p, w)).map(([x, y]) => [x * k.lerp(thin, 1, af), y]);
      const tp = []; for (let j = 0; j <= 8; j++) { const u = j / 8; tp.push([(-50 - u * 92) * f + 22 * s * k.sin(u * 4), -20 - 40 * u * (1 - tail * .2) * (1 - tail) + 26 * tail * u + 12 * k.sin(u * 5 - t * 3.2 - mx / 60) * u - 46 * k.pulse(t, 53.6, 55.2, .6) * u]); } k.tube(tp, [9, 7, 3], '#D98FA3');
      for (const [x, o] of [[-34, 0], [26, 2.2]]) { const X = x * f - 20 * s; k.tube([[X, -20], [X + 7 * f * k.sin(leg + o) * run, 0]], [14, 9], c2); }
      k.at(-10 * f, -30, -.42 * up * f, 1, () => { const b = turnTo([[-54, 6], [-42, -28], [0, -40], [42, -24], [56, 0], [30, 24], [-30, 26]], [4, 3, 2, 1, 0, 6, 5], .72); k.blob(b, c1); k.blob(b, k.grain(c2, 0, -20, -20 * f, 30)); });
      for (const [x, o] of [[-22, 3.1], [36, 5.2]]) { const X = x * f + 20 * s; k.tube([[X, -20 - up * 16 * (x > 0 ? 1 : 0)], [X + f * (7 * k.sin(leg + o) * run + up * (x > 0 ? 10 : 0)), -up * (x > 0 ? 30 : 0)]], [15, 9], c1); }
      k.at(-10 * f, -30, -.42 * up * f, 1, () => k.at(46 * f, -16 + 8 * s, (.42 * up * .7 + .05 * k.sin(t * 7)) * f, 1, () => {
        const ear = (n, far) => { const X = far ? -6 * f - 19 * s * n : -14 * f + 19 * s * n; k.circle(X, far ? k.lerp(-24, -28, af) : -24, far ? 20 : 21, far ? k.mix(c1, c2, af) : c1); k.circle(X, -23, 13 * (far ? s : 1), '#E3A0B0'); }; ear(1, true);
        const front = [[-24, -10], [0, -22], [24, -10], [20, 14], [0, 24], [-20, 14]], HD = f >= 0 ? [[-20, -14], [6, -20], [42, 6], [44, 12], [10, 20], [-16, 14]] : [[-6, -20], [20, -14], [16, 14], [-10, 20], [-44, 12], [-42, 6]], FR = f >= 0 ? front : [front[1], front[2], front[3], front[4], front[5], front[0]]; k.blob(HD.map((p, i) => k.lerp(FR[i], p, af)), c1); ear(1, false);
        k.circle(43 * f, 8, 5, '#E77F98'); for (const n of [1, -1]) { const X = 17 * f - 11 * s * n, z = n > 0 ? 1 : k.clamp(s * 2.5 - .5); if (z > 0) { k.circle(X, -4, 5 * z * k.max(.15, k.blink(t)), deep); k.circle(X + 2, -6, 1.6 * z, pale); } }
        for (const n of [1, -1]) for (const w of [-1, 0, 1]) { const q = n * f + s, al = k.clamp(q); if (al > .02) k.line([[34 * f + n * 8 * s, 10], [34 * f + n * (8 * s + 24 * al), 8 + w * 10 + 2 * k.sin(t * 14)]], k.a(pale, .6 * al), 1.4); }
      }));
    });
    });
    k.vignette(deep, .6);
  },
};
