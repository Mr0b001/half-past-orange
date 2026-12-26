export default {
  uk: 'Чай теж починається з туману',
  en: 'Tea also starts as fog',
  draw(g, t, k) { // macro: a faceted glass in a metal holder, weather inside
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, water = k.mix('#C9D6D2', bg2, .35), tea = '#A8481E', s = k.tall ? .98 : 1;
    k.bg(k.mix(bg, deep, .2), k.mix(bg2, deep, .15)); const wx = 330; k.box(wx, -470, 520, 640, k.mix(bg2, soft, .45), 8); k.range(4, i => k.oval((i * 260 + t * 16) % 1000 + 180, -160 + i * 60, 260, 70, 0, k.a(soft, .3))); k.glow(620, -230, 260, glow, .5); k.circle(620, -230, 34, k.mix(glow, soft, .3)); k.line([[wx + 260, -470], [wx + 260, 170]], deep, 18); k.box(wx - 14, -484, 548, 668, null, 10, deep, 20); k.box(k.L, 270, k.W, k.B, k.lin(0, 270, 0, 600, k.mix('#8C5A3A', bg, .15), k.mix('#8C5A3A', deep, .6))); k.range(5, i => k.line([[k.L, 330 + i * 60], [k.R, 322 + i * 62]], k.a(deep, .22), 4)); k.glow(-60, 60, 760, glow, .24);
    k.at(-20, k.tall ? 0 : 52, 0, k.tall ? s : .9, () => {
    const T = -330, B = 330, rt = 236, rb = 206, wl = -238, brew = k.seg(t, 5, 44, 'lin'), X = y => k.lerp(rt, rb, (y - T) / (B - T)), stir = k.pulse(t, 45, 53, 1.2), body = k.mix(water, tea, k.keys(t, [[6, 0], [44, .55], [51, .92]]));
    k.shadow(20, 372, 330, 34, deep, .5); k.oval(0, 368, 330, 40, 0, k.mix(pale, bg2, .25)); k.oval(0, 360, 270, 26, 0, k.mix(pale, bg2, .45));
    k.poly([[-rt, T], [rt, T], [rb, B], [-rb, B]], k.a(pale, .16)); k.clip([[-X(wl) + 10, wl], [X(wl) - 10, wl], [rb - 12, B - 26], [-rb + 12, B - 26]], () => {
      k.box(-300, wl, 600, 700, k.lin(0, wl, 0, B, k.mix(body, pale, .14), k.mix(body, tea, .28 * brew)));
      // the fog front: slow plumes sinking off the leaves, spreading on the bottom
      const plume = (x0, st, sp, w) => { const u = k.clamp((t - st) / sp); if (u <= 0) return; const top = -130, y1 = k.lerp(top, B - 50, k.E.out(u)); if (y1 - top > 12 && stir < 1) for (const [e, al] of [[1, .16], [.68, .2], [.36, .26]]) k.tube(Array.from({ length: 9 }, (_, i) => { const v = i / 8; return [x0 * (1 - .5 * (1 - v) ** 2) + 40 * k.sin(v * 4.6 + x0 + t * .35) * v, k.lerp(top, y1, v)]; }), q => w * 2 * e * (.35 + .75 * q + .16 * k.sin(q * 9 - t * .9 + x0)), k.a(tea, al * (1 - stir))); k.range(3, q => { const w2 = k.clamp((u - .7) * 3); k.oval(x0 + (q - 1) * 70 * w2, B - 52 - 12 * q * w2, 90 * w2 + 4, 30 * w2 + 2, 0, k.a(tea, .28 * (1 - stir))); }); };
      plume(-60, 5.6, 9, 30); plume(20, 9, 11, 40); plume(-110, 14, 12, 34); plume(74, 18, 12, 32); plume(-20, 24, 12, 52); plume(120, 28, 13, 36);
      // cloud bank rolls and rises
      k.range(9, i => { const u = k.seg(t, 12 + i * 2.4, 34 + i * 2, 'soft'); k.oval(-200 + i * 50 + 30 * k.sin(t * .4 + i), B - 30 - u * 210 - 26 * k.sin(i * 2), 104, 66 * u + 2, 0, k.a(k.mix(tea, glow, .12), .2 * u * (1 - .8 * stir))); });
      // stirring: one big slow vortex
      if (stir > 0) k.range(6, i => { const a = t * 5 + i * 1.05; k.oval(60 * k.cos(a), -150 + i * 78, 176 - i * 9, 18, .05 * k.sin(a), null, k.a(k.mix(glow, tea, .3), .42 * stir), 6); k.circle(150 * k.cos(a * 1.1), -120 + i * 70, 5, k.a(pale, stir)); });
      // sugar: two cubes stand on the bottom like a house, then don't
      k.range(2, i => { const fall = k.seg(t, 29.6 + i * 1.8, 31 + i * 1.8, 'in2'), mel = k.seg(t, 34 + i * 2, 45, 'in2'), x = -34 + i * 26, y = k.lerp(wl - 200, B - 62 - i * 66 * (1 - k.seg(t, 40, 41.6, 'in2')), fall); if (t > 29.6 + i * 1.8) { const w = 62 * (1 - .25 * mel), h = 60 * (1 - mel * .78); k.blob([[x - w / 2, y + 30, 1], [x - w / 2 + 4 * mel, y + 30 - h, 1], [x + w / 2 - 12 * mel, y + 30 - h * (1 - .2 * mel), 1], [x + w / 2 + 14 * mel, y + 30, 1]], k.a(k.mix(k.mix(pale, glow, .5), tea, .42 + .3 * mel), .8 - .3 * mel)); if (fall === 1) k.range(12, q => { const v = k.loop(t, 3 + k.rand(q) * 2, k.rand(q + 7)); k.circle(x + (k.rand(q + 3) - .5) * 70, y - 330 * v, 3 + 4 * k.rand(q), k.a(pale, .75 * (1 - v))); }); } });
    });
    k.oval(0, wl, X(wl) - 9, 26, 0, k.mix(body, pale, .32)); k.oval(0, wl, X(wl) - 9, 26, 0, null, k.a(pale, .6), 4); for (const t0 of [31, 32.8]) { const u = (t - t0) / 2.4; if (u > 0 && u < 1) k.oval(-10, wl, 200 * u, 24 * u, 0, null, k.a(pale, 1 - u), 5); }
    // tea bag on a string, dipping; tag over the rim
    const out = k.seg(t, 41.6, 44.4), dip = 24 * k.sin(t * 1.2) * k.seg(t, 5, 7) * (1 - out) + (t < 5 ? -330 * (1 - k.seg(t, 2.6, 5, 'in2')) : 0) - 640 * out; k.line([[-10, -170 + dip], [-60, k.min(T - 20, -240 + dip)], [-rt - 6, T - 4 - 500 * out], [-rt - 54, -120 - 640 * out]], pale, 4); k.at(-10, -120 + dip, .08 * k.sin(t * 1.2), 1, () => { k.poly([[-44, -46], [0, -64], [44, -46], [56, 60], [-56, 60]], k.a(k.mix(pale, tea, .35 * k.seg(t, 5, 9)), .92)); k.blob([[-46, 20], [0, 2], [46, 20], [48, 54], [-48, 54]], k.mix(tea, deep, .5)); }); k.at(-rt - 54, -96 - 640 * out, .12 * k.sin(t * .9), 1, () => { k.poly([[-36, 0], [0, -26], [36, 0], [36, 74], [-36, 74]], pop); k.cloud(0, 44, 46, pale); });
    // spoon
    const sp = k.keys(t, [[44, 0], [45.4, 1, 'out'], [53, 1], [55, 0, 'in2']]); const lift = 1000 * (1 - sp); if (sp > 0) { const a = t * 5, sx = 70 * k.cos(a) * stir; k.clip(c => c.rect(-900, -1600, 1800, 1600 + wl + 8), () => { k.line([[sx, 150 - lift], [130 + sx * .4, -400 - lift], [150 + sx * .4, -478 - lift]], k.mix(soft, pale, .5), 17, { smooth: false }); k.oval(sx - 6, 196 - lift, 30, 46, .15, k.mix(soft, pale, .4)); }); k.clip(c => c.rect(-300, wl + 6, 600, 800), () => { k.line([[sx + 60, wl + 6], [sx * 1.2 + 10, k.max(wl + 6, 180 - lift)]], k.a(k.mix(soft, tea, .5), .55), 15); k.oval(sx * 1.2, 206 - lift, 30, 44, .15, k.a(k.mix(soft, tea, .5), .55)); }); }
    const fist = (x, y, s2, rt, fl) => { const h = [.64 * s2, .06 * s2 * (fl ? -1 : 1)]; k.hand(x - h[0] * k.cos(rt) + h[1] * k.sin(rt), y - h[0] * k.sin(rt) - h[1] * k.cos(rt), s2, { pose: 'pinch', rot: rt, flip: fl, skin: '#D9A27C', sleeve: '#7A5AB8', amb: .16 }); };
    if (sp > 0) { const a = t * 5; fist(136 + 70 * k.cos(a) * stir * .4, -424 - lift, 200, 2.25, true); }
    if (t > 38.6 && t < 45) { const q = k.seg(t, 39, 41.3, 'out'); fist(-rt - 54 - 60 * (1 - q), -70 - 640 * out - 620 * (1 - q), 200, .95, false); }
    // glass facets and highlights; holder of cut metal
    k.range(6, i => { const x = -190 + i * 76; k.line([[x * 1.1, T + 40], [x * .98, 60]], k.a(pale, i === 1 ? .5 : .13), i === 1 ? 20 : 5); }); k.oval(0, T, rt, 28, 0, null, k.a(pale, .85), 9);
    const met = k.mix('#C99A4A', bg, .12), hb = c => { c.moveTo(-X(70) - 12, 70); c.lineTo(X(70) + 12, 70); c.lineTo(rb + 12, B + 14); c.lineTo(-rb - 12, B + 14); c.closePath(); }; g.beginPath(); hb(g); k.range(7, i => { const x = -180 + i * 60; g.moveTo(x + 23, 205); g.ellipse(x, 205, 23, 72 + 18 * k.cos((i - 3) * .7), 0, 0, k.TAU); }); g.fillStyle = k.lin(-230, 0, 230, 0, k.mix(met, deep, .3), [.35, k.mix(met, pale, .3)], k.mix(met, deep, .45)); g.fill('evenodd'); k.box(-X(70) - 18, 60, 2 * X(70) + 36, 22, met, 8); k.box(-rb - 22, B + 4, 2 * rb + 44, 24, met, 8); k.line([[rt - 6, 92], [360, 96], [384, 190], [330, 280], [212, 292]], met, 25); k.circle(300, 82, 17, met);
    // out of the tea, back into weather; a small train of light crosses the glass
    for (const [q, w] of [[-90, 26], [20, 34], [110, 24]]) k.steam(q, T - 6, { h: 340, w, alpha: .5, n: 2, speed: .7 + w * .01 }); });
    k.vignette(deep, .4);
  },
};
