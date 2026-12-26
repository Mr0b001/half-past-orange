export default {
  uk: 'Кермо гаряче, тож веде морозиво',
  en: 'Too hot to hold, so the ice lolly steers',
  draw(g, t, k) { // point of view: a car that has stood in the sun since morning
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, go = k.max(0, t - 45), v = k.min(1, go / 3), d = go < 3 ? go * go / 6 : go - 1.5, S = k.tall ? .92 : 1;
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i)), dash = '#7A4A3C', dash2 = '#5A342C', skin = '#D79A76', slv = '#4FA79C';
    k.bg('#CBE3DF', k.mix(bg2, pale, .5), bg); 
    k.at(0, k.tall ? 40 : 0, 0, S, () => {
      const L = k.L / S, R = k.R / S, T = k.T / S - 60, B = k.B / S, hy = -120, jolt = 3 * v * k.sin(t * 9) * k.sin(t * 2.3);
      // the street, in depth
      k.at(0, jolt, 0, 1, () => {
        k.glow(-150, -420, 520, glow, .9); k.range(9, i => { const h = 60 + 70 * k.rand(i + 3); k.box(-520 + i * 118, hy - h, 122, h + 10, k.mix(bg2, mid, .22 + .1 * (i % 3))); });
        k.box(L, hy, R - L, 900, k.mix(bg, mid, .25)); k.poly([[-16, hy], [16, hy], [1500, 760], [-1500, 760]], k.mix(mid, deep, .28));
        const Z = 7.2, items = arr(12, i => { const z = 1 + k.frac(i / 12 + 1 - k.frac(d / Z)) * Z; return [z, i]; }).sort((a, b) => b[0] - a[0]);
        for (const [z, i] of items) { const s = 1 / z ** 1.25, a = k.clamp((8.2 - z) * 2) , P = (x, y) => [x * s, hy + y * s]; k.alpha(a, () => {
          k.poly([P(-26, 640), P(26, 640), P(34, 900), P(-34, 900)], k.a(pale, .85)); 
          for (const sd of [-1, 1]) { const c = ['#E8A98C', '#F0CB7E', '#BBD0B8', '#EDE0BC'][(i * 3 + (sd > 0 ? 1 : 0)) % 4], [x, y] = P(sd * 1150, 560), w = 760 * s, h = 1000 * s; k.box(sd > 0 ? x : x - w, y - h, w, h, c, 4); k.box(sd > 0 ? x : x - w, y - h, w, h, k.grain(k.a(mid, .5), x, y - h * .7, x + 1, y), 4); k.range(2, q => k.box((sd > 0 ? x + w * .12 : x - w * .88) + q * w * .42, y - h * .8, w * .26, h * .34, '#5E958A', 3));
            if (i % 2) { const [tx, ty] = P(sd * 880, 600); k.line([[tx, ty], [tx, ty - 420 * s]], '#8A5B42', 46 * s); k.oval(tx, ty - 560 * s, 230 * s, 260 * s, 0, '#7FA35E'); k.oval(tx + 60 * s, ty - 500 * s, 150 * s, 180 * s, 0, '#6A8F50'); } } }); }
      });
      // bonnet, shimmering
      k.blob([[-760, 270, 1], [-620, 150], [0, 104], [620, 150], [760, 270, 1]], '#C9503F'); k.blob([[-620, 176], [0, 122], [420, 142], [0, 146]], k.a('#FFFFFF', .4));
      k.range(6, i => { const u = k.loop(t, 3.1, i * .37), x = -420 + i * 165; k.line(arr(6, j => [x + 11 * k.sin(j + t * 4 + i), 110 - 70 * u - j * 17]), k.a(pale, .6 * k.sin(u * k.PI) * (1 - v)), 7); });
      // the silver screen folds up like an accordion and is pulled away
      const f = k.keys(t, [[4.4, 0], [5, .03], [8.2, .86, 'io'], [8.7, .84], [10, 1.35, 'in2']]);
      if (f < 1.3) { const x1 = 640 - 1160 * k.min(f, .9) - 900 * k.max(0, f - .86), x0 = -640 - 900 * k.max(0, f - .86), n = 14, X = i => k.lerp(x0, x1, i / n), zg = 6 + 30 * k.min(1, f * 1.1); k.range(n, i => { const a = X(i), b = X(i + 1), o = i % 2; k.poly([[a, -440 + (o ? zg : 0)], [b, -440 + (o ? 0 : zg)], [b, 190 - (o ? 0 : zg)], [a, 190 - (o ? zg : 0)]], o ? '#C5CFCF' : '#EEF2EE'); k.poly([[a, -440], [b, -440], [b, 190], [a, 190]], k.grain(k.a('#7E8F92', .5), o ? b : a, 0, o ? a : b, 60)); });
        const pull = 0; }
      // car body: roof, pillars, mirror
      k.blob([[L - 40, T - 60, 1], [R + 40, T - 60, 1], [R + 40, B, 1], [760, B, 1], [700, 150], [600, -330], [430, -418], [0, -432], [-430, -418], [-600, -330], [-700, 150], [-760, B, 1], [L - 40, B, 1], [L - 40, T - 60.5, 1], [L - 41, T - 61, 1]], null);
      g.beginPath(); g.rect(L - 40, T - 60, R - L + 80, B - T + 120); g.moveTo(-720, 200); g.bezierCurveTo(-680, -120, -640, -300, -560, -376); g.bezierCurveTo(-300, -430, 300, -430, 560, -376); g.bezierCurveTo(640, -300, 680, -120, 720, 200); g.closePath(); g.fillStyle = '#E3CDA4'; g.fill('evenodd'); g.fillStyle = k.grain(k.a('#9A7148', .6), 0, -380, 0, T - 100); g.fill('evenodd');
      const blaze = k.seg(t, 6, 8.4) * (1 - k.seg(t, 9.5, 13.5)); if (blaze > 0) k.poly([[-720, 200], [-560, -390], [560, -390], [720, 200]], k.a('#FFFDF0', .85 * blaze));
      const ouch = k.max(k.pulse(t, 14.6, 17, .15), k.pulse(t, 35.1, 37.2, .15)), happy = k.seg(t, 44, 46), eyeOpen = blaze > .35 ? .12 : ouch > .3 ? .1 : 1;
      k.at(190, -322, -.03 + .01 * k.sin(t * 9) * v, 1, () => { k.line([[-20, -90], [0, 0]], dash2, 16); const m = [[-196, -56], [0, -66], [196, -56], [206, 10], [180, 58], [0, 66], [-180, 58], [-206, 10]]; k.blob(m, dash2); const n = m.map(([x, y]) => [x * .93, y * .84]); k.blob(n, '#BFD6D2'); k.clip(n, () => { k.box(-260, -80, 520, 200, k.mix(bg2, '#E3CDA4', .5)); k.face(0, 14 + 5 * ouch, 118, { look: { skin, hair: '#4A2C26', style: 'curly', topC: slv }, view: 'front', eyes: eyeOpen * k.blink(t), gaze: [k.keys(t, [[18, 0], [19, -.6], [30, -.6], [31, 0]]), t > 45 ? 0 : .8], brow: ouch > .3 ? -1 : happy > .5 ? .7 : .1, mouth: .8 * happy, bust: false }); k.poly([[-190, -70], [-110, -70], [-170, 80], [-250, 80]], k.a('#FFFFFF', .3)); }, true); });
      // dashboard
      const db = [[L - 60, 210, 1], [-560, 176], [0, 160], [560, 176], [R + 60, 210, 1], [R + 60, B + 60, 1], [L - 60, B + 60, 1]]; k.blob(db, dash); k.blob(db, k.grain(k.a('#2E1916', .7), 0, 190, 0, 560)); k.line([[L, 226], [-560, 192], [0, 176], [560, 192], [R, 226]], k.a('#F3C9A0', .55), 8);
      k.box(-120, 206, 240, 96, dash2, 48); k.digits(0, 256, 52, '#FFD36B', { off: k.a('#000000', .12) }); for (const s of [-1, 1]) { k.box(s * 470 - 90, 238, 180, 70, dash2, 20); k.range(4, i => k.line([[s * 470 - 76, 252 + i * 14], [s * 470 + 76, 252 + i * 14]], k.a('#C98F6E', .5), 5)); }
      // the wheel
      const cx = 0, cy = 420, RR = 292, tug = .10 * k.pulse(t, 22.6, 24.4, .5) - .1 * k.pulse(t, 30, 31.4, .4), wh = tug + k.spline(t, [[43, 0], [44.4, -.03], [46.5, .26], [49, .02], [52, -.15], [55, .05], [60, .02]]);
      k.oval(cx + 20, cy + 40, RR + 10, RR, 0, null, k.a('#2E1916', .35), 56); const pt = (a, r = RR) => [cx + r * k.cos(a + wh), cy + r * k.sin(a + wh)];
      k.at(cx, cy, wh, 1, () => { for (const a of [2.75, .39, 1.57]) k.tube([[60 * k.cos(a), 60 * k.sin(a)], [RR * k.cos(a), RR * k.sin(a)]], [90, 52], '#3A2A2A'); k.circle(0, 0, RR, null, '#3A2A2A', 58); k.circle(0, 0, RR + 12, null, '#6B4C46', 12); k.range(22, i => { const a = i / 22 * k.TAU; k.line([[(RR - 26) * k.cos(a), (RR - 26) * k.sin(a)], [(RR + 4) * k.cos(a + .03), (RR + 4) * k.sin(a + .03)]], k.a('#000', .25), 4); }); k.circle(0, 0, 96, '#3A2A2A'); k.circle(0, 0, 96, k.grain('#1E1416', -30, -40, 60, 90)); k.circle(0, 0, 40, '#C9B27E'); k.circle(-8, -8, 26, k.a('#FFFFFF', .3)); });
      k.range(5, i => { const u = k.loop(t, 2.8, i * .23), a = -2.6 + i * .52, p = pt(a); k.line(arr(5, j => [p[0] + 8 * k.sin(j + t * 5 + i), p[1] - 26 - 40 * u - j * 13]), k.a('#FFE9C0', .75 * k.sin(u * k.PI) * (1 - k.seg(t, 41, 43))), 7); });
      if (t > 2.4 && t < 10.6) { const f = k.keys(t, [[4.4, 0], [5, .03], [8.2, .86, 'io'], [8.7, .84], [10, 1.35, 'in2']]), x1 = 640 - 1160 * k.min(f, .9) - 900 * k.max(0, f - .86), o = 1 - k.seg(t, 2.6, 4), r = -2.42, dn = k.seg(t, 9.5, 10.5, 'in2'), w = [x1 + 96 + 460 * o + 500 * dn, 128 + 520 * o + 1500 * dn], c = -k.cos(r), q = -k.sin(r); k.tube([[w[0] + c * 150, w[1] + q * 150], [w[0] + c * 1700, w[1] + q * 1700]], [96, 150], slv); k.hand(w[0], w[1], 210, { skin, sleeve: slv, rot: r, curl: k.lerp([.1, .12, .1, .14, .2], [.55, .7, .75, .8, .8], k.seg(t, 3.9, 4.2) * (1 - k.seg(t, 9.4, 9.6))) }); }
      // towel, then hat: laid over the top, both slide off as soon as we turn
      const tx = k.keys(t, [[18, 900], [20.4, 0, 'out2']]), ts = k.keys(t, [[23, 0], [25.4, 700, 'in2']]); if (t > 18 && ts < 690) k.at(tx + ts * .5, 120 + ts + 10 * k.settle(t, 20.6, 1), ts * .0016 + tug, 1, () => { const w = 14 * k.sin(t * 5) * (tx > 5 || ts > 5 ? 1 : 0), p = [[-120, -34, 1], [0, -44], [120, -34, 1], [132 + w, 110, 1], [0, 122], [-124 + w, 112, 1]]; k.blob(p, '#F3EFE4'); k.clip(p, () => { for (const x of [-84, -20, 44]) k.poly([[x, -60], [x + 28, -60], [x + 36 + w, 140], [x + 4 + w, 140]], pop); k.box(-160, -60, 320, 220, k.grain(k.a('#7A6A58', .5), 0, 10, 40, 140)); }, true); });
      const hx = k.keys(t, [[25.6, -900], [28, 0, 'out2']]), hs = k.keys(t, [[30.4, 0], [32.6, 700, 'in2']]); if (t > 25.6 && hs < 690) k.at(hx - hs * .6, 112 + hs, -hs * .004 + tug + .1 * k.settle(t, 28.2, 1), 1, () => { k.oval(0, 34, 190, 44, 0, '#E2BE72'); k.oval(0, 34, 190, 44, 0, k.grain(k.a('#9A6A2E', .7), 0, 20, 60, 90)); k.blob([[-98, 30, 1], [-84, -50], [0, -82], [84, -50], [98, 30, 1], [0, 46]], '#EBCB85'); k.blob([[-100, 30, 1], [-94, -2], [0, 14], [94, -2], [100, 30, 1], [0, 46]], pop); });
      // hands
      const H = (x, y, r, fl, o) => k.hand(x, y, 235, { skin, sleeve: slv, rot: r, flip: fl, ...o }), shake = (a) => 16 * k.settle(t, a, 1, 7, 2.2);
      { const a = pt(-.72), rest = [820, 760], near = [a[0] + 128, a[1] + 172], u = k.keys(t, [[11.8, 0], [14.1, .93], [14.6, 1], [14.85, .35, 'out2'], [16.6, .3], [18, 0]]); if (u > 0 && t < 18) { const p = k.arc(rest, near, u, 60); H(p[0] + shake(14.7), p[1], -2.25, false, { curl: k.lerp([.15, .12, .1, .14, .2], [.0, -.1, -.1, -.1, -.05], k.seg(t, 14.55, 14.7)) }); } }
      if (t > 18 && t < 22.4) { const p = [tx + 250 + 700 * k.seg(t, 20.8, 22.4, 'in2'), 330 + 300 * k.seg(t, 20.8, 22.4, 'in2')]; H(p[0], p[1], -2.35, false, { pose: ['pinch', 'open', k.seg(t, 20.5, 20.8)] }); }
      if (t > 25.6 && t < 30) { const o = k.seg(t, 28.4, 30, 'in2'); H(hx - 262 - 700 * o, 300 + 330 * o, -.78, true, { pose: ['pinch', 'open', k.seg(t, 28.1, 28.4)] }); }
      { const u = k.keys(t, [[32.6, 0], [34.6, .96], [35, 1], [35.25, .3, 'out2'], [36.8, .26], [38.4, 0]]); if (u > 0 && t < 38.4) for (const s of [-1, 1]) { const a = pt(-1.57 + s * .8), p = k.arc([s * 820, 800], [a[0] + s * 124, a[1] + 186], u, 60); H(p[0] + s * shake(35.1), p[1], s > 0 ? -2.16 : -.98, s < 0, { curl: [.75, .02, .9, .95, 1] }); } }
      const lk = k.keys(t, [[38.6, 0], [41.2, .95, 'out2'], [41.8, 1]]); if (lk > 0) for (const s of [-1, 1]) { const c = pt(-1.57 + s * .82), q = k.arc([s * 900, 800], [c[0] + s * 112, c[1] + 96], lk, 90), r = s > 0 ? -2.35 : -.79, m = k.seg(t, 46, 60), an = k.atan2(c[1] - q[1] + 6, c[0] - q[0]), col = s > 0 ? '#F2A0AE' : '#9BD3A8', hand = { pose: 'pinch', rot: r }; let o; k.alpha(.006, () => { o = k.hand(0, 0, 235, { pose: 'pinch', rot: r, flip: s < 0 }).pinch; });
        k.at(q[0], q[1], lk >= .95 ? k.atan2(c[1] - 60 - q[1], c[0] - q[0]) : k.atan2(-156, -s * 112), 1, () => { k.box(-34, -11, 90, 22, '#E2BE84', 9); const w = 104 - 16 * m, l = 178 - 34 * m; k.box(46, -w / 2, l, w, col, [14, 48, 48, 14]); k.box(46, -w / 2, l, w, k.grain(k.a(k.dark(col, .4), .8), 100, -20, 110, 60), [14, 48, 48, 14]); for (const y of [-22, 12]) k.box(74, y, l - 60, 13, k.a(k.dark(col, .2), .6), 6); k.box(80, -w / 2 + 9, l - 80, 10, k.a('#FFFFFF', .75), 5); });
        H(q[0] - o[0], q[1] - o[1], r, s < 0, { pose: 'pinch' }); if (t > 42) { k.steam(c[0], c[1] - 90, { h: 130, w: 20, alpha: .5 * (1 - .6 * m), seed: s }); const T = 2.7, u = k.loop(t, T, s * .2), y = c[1] + 20 + 900 * k.max(0, u * T - 1.7) ** 2; if (t > 47) k.blob([[c[0] + s * 10, y - 16, 1], [c[0] + s * 10 + 9, y + 4], [c[0] + s * 10, y + 13], [c[0] + s * 10 - 9, y + 4]], k.dark(col, .1)); } }
    });
    k.vignette(deep, .22);
  },
};
