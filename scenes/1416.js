export default {
  uk: 'Дійшло до краю пальця і згадало, що вміє',
  en: 'At the end of the finger it remembered it could',
  draw(g, t, k) { // macro
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, sk = '#E0A57F', S = k.tall ? 560 : 640, hy = 470 + 4 * k.osc(t, 5), hx = -30 + 5 * k.wob(t, 1, .4), tipY = hy - .955 * S, tipX = hx - .1 * S;
    k.bg(k.mix(bg2, pale, .5), k.mix(bg2, '#9DBB6A', .3), k.mix(bg, '#7FA04A', .5)); k.glow(-420, -380, 640, glow, .9);
    k.range(16, i => k.circle(-900 + k.rand(i) * 1800 + 9 * k.osc(t, 7, i * .1), -300 + k.rand(i + 30) * 800, 50 + 90 * k.rand(i + 60), k.a(i % 3 ? '#8FB05A' : pale, .22)));
    k.range(13, i => { const x = -900 + i * 150, h = 380 + 260 * k.rand(i), b = 26 * k.osc(t, 5.5, i * .09); k.blob([[x - 16, k.B + 20, 1], [x - 14 + b * .3, k.B - h * .5], [x + b + 50 * (k.rand(i + 4) - .5), k.B - h, 1], [x + 18 + b * .3, k.B - h * .5], [x + 20, k.B + 20, 1]], k.mix('#7FA04A', i % 2 ? bg2 : deep, .3)); });
    // clouds arrive in the upper corner, politely
    k.at(760 - t * 7, -340, 0, 1, () => { const c = k.mix(pale, '#FFFFFF', .35), q = [[-225, 20, 1], [-245, -20], [-205, -62], [-150, -62], [-128, -118], [-62, -140], [-10, -112], [40, -150], [112, -136], [138, -76], [196, -72], [236, -24], [215, 20, 1]]; k.blob(q, c); k.blob(q, k.grain(k.mix(mid, soft, .3), -20, -50, 20, 60)); });
    k.hand(hx, hy, S, { skin: sk, rot: -k.PI / 2, pose: 'point' }); { const y = hy + .3 * S, c = '#3F7F88', q = [[hx - .22 * S, y, 1], [hx + .22 * S, y, 1], [hx + .3 * S, k.B + 300, 1], [hx - .34 * S, k.B + 300, 1]]; if (k.tall) { k.blob(q, c); k.blob(q, k.grain(deep, hx - 20, y, hx + .34 * S, y + 60)); k.box(hx - .24 * S, y - 10, .48 * S, .13 * S, k.dark(c, .2), 16); } }
    // path: over the knuckles, up the finger
    const pth = [[0, [hx + .1 * S, hy - .1 * S]], [6, [hx + .02 * S, hy - .26 * S]], [9, [hx - .03 * S, hy - .34 * S]], [15, [hx - .1 * S, hy - .6 * S]], [17, [hx - .1 * S, hy - .63 * S]], [23, [hx - .1 * S, tipY + 60]], [25, [tipX, tipY + 8]]], P = T => k.spline(T, pth);
    const walk = t < 25 && !(t > 6.4 && t < 8.6) && !(t > 15.3 && t < 16.8), open = k.seg(t, 37, 39.2), go = 41;
    const bug = (x, y, r, z, o = {}) => k.at(x, y, r, z, () => { // seen from above, head up
      const st = o.walk ? k.sin(t * 17) : 0, e = o.open || 0, w = o.fly || 0;
      for (const q of [-1, 1]) k.range(3, i => { const s = st * ((i + (q > 0)) % 2 ? 1 : -1) * 9; if (w < .5) k.line([[q * 38, -26 + i * 28], [q * 66, -34 + i * 34 + s], [q * 78, -30 + i * 40 + s]], deep, 7, { smooth: false }); });
      if (e > 0) for (const q of [-1, 1]) k.at(q * 10, -20, q * -(1.25 * e + w * .35 * k.sin(t * 70)), 1, () => { k.blob([[0, 0, 1], [q * 34, 40], [q * 30, 120], [0, 150 * e], [q * -12, 60]], k.a('#FFFFFF', .5)); k.line([[0, 0], [q * 16, 60], [q * 10, 130 * e]], k.a(deep, .4), 3); });
      k.oval(0, 14, 52, 60, 0, '#2A2426'); for (const q of [-1, 1]) k.at(q * 4, -38, q * -(.95 * e), 1, () => { const el = [[0, 0, 1], [q * 38, 6], [q * 60, 54], [q * 36, 104], [0, 116, 1]]; k.blob(el, '#D2362F'); k.blob(el, k.grain('#7E1622', q > 0 ? 0 : -20, 20, q > 0 ? 60 : 20, 120)); for (const [a, b, c] of [[22, 34, 10], [40, 66, 9], [16, 84, 9]]) k.circle(q * a, b, c, '#241a22'); if (q < 0) k.oval(-34, 30, 6, 13, .5, k.a('#FFFFFF', .5)); }); if (e < .5) k.circle(0, -30, 9, '#241a22');
      k.blob([[-32, -30], [-26, -58], [0, -68], [26, -58], [32, -30], [0, -26]], '#241a22'); for (const q of [-1, 1]) { k.oval(q * 20, -48, 8, 11, q * .4, '#F6F1E2'); const a = o.ant ? k.sin(t * 5 + q) * 6 : 0; k.line([[q * 10, -64], [q * 20, -80 + a], [q * 32, -84 + a * 1.6]], deep, 4); }
    });
    if (t < go) { const [x, y] = P(t), n = P(t + .3), up = k.atan2(n[1] - y, n[0] - x) + k.PI / 2, turn = k.keys(t, [[26, 0], [28, -.6], [30, -.6], [32.5, .65], [35, .65], [36.5, 0]]), dip = k.pulse(t, 27.5, 30, .4) + k.pulse(t, 33, 35, .4); k.oval(x + 12, y + 20, 50, 56, 0, k.a('#8A4A34', .28)); bug(x + 6 * turn, y - 6 * dip, (t < 25 ? up : 0) + turn, .84, { walk: walk || (t > 26 && t < 28) || (t > 30.5 && t < 32.5), open, ant: 1, fly: k.seg(t, 39.6, 40.8) }); }
    else { const u = t - go, [x, y] = k.spline(u, [[0, [tipX, tipY + 8]], [1.2, [tipX + 10, tipY - 70]], [3, [tipX + 170, tipY - 20]], [5, [tipX + 260, tipY + 160]], [7.4, [tipX - 60, tipY + 250]], [9.6, [tipX - 330, tipY + 60]], [12, [tipX - 160, tipY - 120]], [14.5, [tipX + 330, -640]]]), z = k.keys(u, [[0, .84], [6, 1.5], [9, 1.2], [14, .5]]); if (y > k.T - 200) { const n = k.spline(u + .1, [[0, [tipX, tipY + 8]], [1.2, [tipX + 10, tipY - 70]], [3, [tipX + 170, tipY - 20]], [5, [tipX + 260, tipY + 160]], [7.4, [tipX - 60, tipY + 250]], [9.6, [tipX - 330, tipY + 60]], [12, [tipX - 160, tipY - 120]], [14.5, [tipX + 330, -640]]]); bug(x, y, .5 * (n[0] - x) / 20 * k.min(1, u), z, { open: 1, fly: 1 }); } }
    // and the finger is a road for the next one
    if (t > 50) { const x = hx - .04 * S, y = k.lerp(k.tall ? hy + .16 * S : hy + 90, hy - .24 * S, k.seg(t, 50, 60, 'lin')); k.oval(x + 9, y + 14, 34, 38, 0, k.a('#8A4A34', .28 * k.seg(t, 50, 51))); k.at(0, 0, 0, 1, () => bug(x, y, .12 * k.osc(t, 3), .66, { walk: 1, ant: 1 })); }
    k.vignette(mid, .3);
  },
};
