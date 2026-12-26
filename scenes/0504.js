export default {
  uk: 'Останній ящик підписано великим пальцем',
  en: 'The last crate was signed by thumb',
  draw(g, t, k) { // a rubber stamp, eight crates, one thumb in the wrong place
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, ink = '#2F5FA8', step = 430, SK = '#C98B6B', SL = '#4E7C74', wood = k.mix('#C79A74', bg, .22), CY = 60;
    const long = (x, y, s, o) => { const c = k.mix(o.sleeve, k.ambC, (o.amb ?? k.amb) * .8), d = k.a(k.dark(c, .34), .8); k.at(x, y, o.rot || 0, [1, o.flip ? -1 : 1], () => { k.box(-2.4 * s - 1300, -.27 * s, 1300 + .3 * s, .54 * s, c); k.box(-2.4 * s - 1300, -.27 * s, 1300 + .3 * s, .54 * s, k.grain(d, 0, -.02 * s, 0, .32 * s)); }); return k.hand(x, y, s, o); }; // the sleeve goes on until it leaves a tall screen
    const put =(x, y, s, rot, P, o) => { const X = P[0] * s, Y = P[1] * s * (o.flip ? -1 : 1), c = k.cos(rot), n = k.sin(rot); return long(x - X * c + Y * n, y - X * n - Y * c, s, { skin: SK, sleeve: SL, amb: .12, ...o, rot }); };
    const T = [2, 5, 8, 11, 14, 17, 31], big = 31, press = 48.4, inkOf = [.95, .74, .55, .38, .24, .13, 1];
    let sh = 0; for (let i = 0; i < 6; i++) sh += k.anti(t, T[i] + .75, T[i] + 1.9, .03, .03); sh = (sh + k.anti(t, 38.4, 40, .03, .03)) * step;
    // market behind: fog, a bulb, the crates already done
    k.bg(k.mix(bg, deep, .35), bg, k.mix(bg2, soft, .2)); k.at(k.tall ? 0 : 20, k.tall ? 0 : -60, 0, k.tall ? 1.12 : 1.42, () => { k.range(9, i => { const x = -1060 + i * 240; k.poly([[x, k.T], [x + 120, k.T], [x + 112, -300], [x + 4, -300]], k.a(i % 2 ? pop : pale, .28)); k.circle(x + 58, -300, 54, k.a(i % 2 ? pop : pale, .28)); });
    k.range(4, i => k.range(3 + (i % 2), j => { const x = -760 + i * 430 + 14 * (j % 2), y = -70 - j * 96; k.box(x, y, 250, 90, k.mix(wood, bg, .55 + .1 * j), 4); k.range(3, q => k.line([[x + 8, y + 24 + q * 24], [x + 242, y + 24 + q * 24]], k.a(deep, .22), 4)); }));
    k.range(3, i => k.oval(-500 + i * 500 + 50 * k.osc(t, 27, i * .3), -60 + i * 20, 460, 70, 0, k.a(soft, .2)));
    k.at(150, k.T, (.02 + .02 * k.seg(t, 50, 54)) * k.osc(t, 6), 1, () => { const y = -310 - k.T; k.line([[0, 0], [0, y]], deep, 6); k.poly([[-60, y + 34], [60, y + 34], [22, y - 14], [-22, y - 14]], k.mix(deep, pop, .4)); k.oval(0, y + 34, 60, 12, 0, k.mix(glow, pale, .4)); k.beam([[-60, y + 34], [60, y + 34], [560, y + 620], [-560, y + 620]], glow, .4); k.glow(0, y + 40, 380, glow, .5); });
    // table
    const thud = T.reduce((a, q) => a + k.settle(t, q, q === big ? 15 : 5, 5, 9), 0);
    k.box(k.L, 20, k.W, k.B, k.mix('#7A5550', bg, .25)); k.box(k.L, 20, k.W, 10, k.mix('#B08878', bg, .2)); k.range(5, i => k.line([[k.L, 70 + i * i * 22 + i * 60], [k.R, 74 + i * i * 22 + i * 60]], k.a(deep, .28), 4)); k.box(k.L, 250, k.W, k.B, k.grain(k.a(deep, .6), 0, 240, 0, 620));
    const pear = (a, s, c = ink) => k.at(0, 0, 0, s, () => { const B = [[0, -78], [24, -62], [30, -28], [56, 14], [48, 60], [0, 76], [-48, 60], [-56, 14], [-30, -28], [-24, -62]]; k.blob(B, k.a(c, a)); k.blob(B, k.speck(k.a(wood, .8), .05 + .25 * (1 - a))); k.line([[2, -78], [10, -102]], k.a(c, a), 9); k.blob([[10, -94, 1], [34, -116], [62, -108, 1], [36, -88]], k.a(c, a)); k.line([[-30, 20], [-26, 42], [-8, 56]], k.a(wood, .9 * a), 7); });
    const crate = n => { const x = n * step - sh; if (x < k.L - 260 || x > k.R + 260) return; const hit = n < 7 && k.abs(x) < 60 ? thud : 0; k.at(x, CY - k.abs(hit) * .8, hit * .0012, 1, () => {
      k.shadow(0, 238, 230, 26, deep, .5); k.box(-186, -96, 372, 210, k.mix(deep, wood, .2), 5); k.range(6, i => { k.oval(-150 + i * 60, -40 + (i % 2) * 74, 40, 34, .3, k.mix('#A9B45A', bg, .35)); });
      for (let j = 0; j < 4; j++) { const y = -100 + j * 55, c = k.mix(wood, j % 2 ? pale : '#A87850', .16 + .12 * k.rand(n * 7 + j)); k.box(-194, y, 388, 47, c, 4); k.box(-194, y + 38, 388, 9, k.a(deep, .16), 3); k.line([[-180, y + 12 + 8 * k.rand(j + n)], [-40, y + 18], [90, y + 12], [184, y + 20]], k.a('#7A4B3C', .22), 3); for (const s of [-1, 1]) k.circle(s * 172, y + 22, 5, k.a(deep, .6)); }
      k.box(-196, 118, 392, 112, k.dark(wood, .16), 5); k.box(-196, 118, 392, 112, k.grain(k.a(deep, .7), -60, 120, 60, 270), 5); k.box(-196, 118, 392, 8, k.light(wood, .2), 3); k.box(-56, 152, 112, 32, k.mix(deep, wood, .15), 16); k.line([[-196, 176], [-60, 176]], k.a(deep, .3), 4); k.line([[60, 176], [196, 176]], k.a(deep, .3), 4);
      if (n < 7 && t > T[n] + .02) k.clip(n === 6 ? [[-300, -200], [300, -200], [300, 200], [-40, 200], [-70, 60], [-84, 20], [-300, 10]] : [[-300, -200], [300, -200], [300, 200], [-300, 200]], () => k.at(n === 6 ? -56 : 4 * k.sin(n * 5), 10, .1 * k.sin(n * 3), [1, .78], () => pear(inkOf[n], 1)));
      if (n === 7 && t > press + .2) k.at(0, 6, .5, [1, .8], () => pear(.9, .62));
    }); }; k.range(8, crate);
    // ink pad
    const PX = 300, PY = 316; k.oval(PX, PY + 44, 150, 26, 0, k.a(deep, .45)); k.box(PX - 132, PY - 46, 264, 92, '#6E7F96', 16); k.box(PX - 132, PY - 46, 264, 92, k.grain(k.a(deep, .7), PX, PY - 20, PX + 40, PY + 60), 16); k.box(PX - 132, PY - 60, 264, 84, '#8FA0B8', 16); k.box(PX - 114, PY - 50, 228, 62, k.dark(ink, .45), 9); k.box(PX - 114, PY - 50, 228, 62, k.speck(k.a(ink, .9), .4), 9);
    // where the stamp is: x, base height above its ground, ground y
    const kh = [[0, 1]]; T.forEach(q => { const b = q === big; kh.push([q - (b ? 1.6 : .7), b ? 1 : 1], [q - .2, b ? 2.1 : 1.35, 'soft'], [q, 0, 'in2'], [q + (b ? .5 : .2), 0], [q + (b ? 1.3 : .75), 1.15, 'out']); });
    const lift = t > 18.4 && t < 28.4 ? k.keys(t, [[18.4, 1.15], [20.6, .9], [21.2, 0, 'in2'], [21.6, 0], [22.1, .45, 'out'], [22.7, 0, 'in2'], [23.3, 0], [24.2, .8, 'out'], [28.4, 1]]) : t > 33 ? k.keys(t, [[33, 1.15], [34.4, .8], [35, 0, 'in2']]) : k.keys(t, kh);
    const toPad = k.seg(t, 18.6, 20.4) * (1 - k.seg(t, 24.2, 26.6)) + k.seg(t, 32.6, 34.4), sx = k.lerp(-56 * k.seg(t, 28.8, 30.6), PX, toPad), sy = k.lerp(CY + 34, PY + 4, toPad) - 120 * lift - 40 * k.sin(toPad * k.PI) + (t < 33 ? 0 : 0), let2 = k.seg(t, 35.6, 36.2), leave = k.seg(t, 36, 38, 'in2');
    const gy = k.lerp(CY + 34, PY + 4, toPad); const stamp = () => { k.oval(sx + 26 * lift, gy - 2, 100 + 26 * lift, 26 + 6 * lift, 0, k.a(deep, .42 - .1 * k.min(2, lift))); k.at(sx, sy, .06 * k.sin(lift * 2.2), 1, () => {
      k.box(-90, -58, 180, 58, '#8A4A42', 9); k.box(-90, -58, 180, 58, k.grain(k.a('#3A1420', .8), -30, -50, 50, 20), 9); k.box(-90, -62, 180, 14, '#B4695A', 6); k.box(-86, -8, 172, 14, k.dark(ink, .4), 4);
      const K = [[-30, -56, 1], [-20, -84], [-17, -120], [-34, -156], [-30, -196], [0, -214], [30, -196], [34, -156], [17, -120], [20, -84], [30, -56, 1]]; k.blob(K, '#D9A24E'); k.blob(K, k.grain(k.a('#7A4418', .85), 0, -140, 34, -120)); k.oval(-12, -190, 6, 13, .4, k.a('#fff', .5)); }); };
    // left hand steadies the lid and does not see it coming
    const jerk = k.seg(t, 31.75, 32.6, 'in'), away = T.slice(0, 6).reduce((a, q) => a + k.pulse(t, q + .45, q + 2.1, .45), 0), blue = t > 31;
    if (t < 33) put(-140 - 90 * away - 1500 * jerk, 92 - 60 * away - 260 * jerk - k.abs(thud), 250, -.5 - .3 * jerk, [.55, -.43], { curl: [.12, .16, .14, .18, .24], flip: true });
    stamp();
    if (leave < 1) put(sx + 4 + 760 * leave, sy - 146 - 160 * leave, 250, k.PI - .3 + .12 * (lift - 1), [.62, .1], { curl: k.lerp([.74, .72, .76, .8, .84], [.1, .2, .22, .26, .3], let2), flip: true });
    if (t > 31 && t < 32.2) k.range(9, i => { const u = (t - 31) / 1.2, a = -k.PI * (.08 + .84 * i / 8), r = 120 + 190 * k.rand(i) * u ** .5; k.oval(-56 + k.cos(a) * r, 90 + k.sin(a) * r * .8 + 260 * u * u, 9 * (1 - u), 12 * (1 - u), a, ink); });
    // the thumb comes back to be looked at
    const inn = k.seg(t, 34.6, 36.2, 'out2'), out = k.seg(t, 42, 43.2, 'in2'); if (t > 34.5 && t < 43.3) { const wob = k.settle(t, 36, .1, 1.6, 2.4), s = 330, rot = -.16 + wob + .05 * k.osc(t, 3), x = -1500 + 1250 * inn - 1200 * out, y = 60 + 12 * k.osc(t, 3.4); long(x, y, s, { curl: [-.05, .95, .98, 1, 1], rot, skin: SK, sleeve: SL, amb: .12 }); const a = rot - .8, bx = x + s * (.2 * k.cos(rot) + .085 * k.sin(rot)), by = y + s * (.2 * k.sin(rot) - .085 * k.cos(rot)); k.at(bx + k.cos(a) * s * .4, by + k.sin(a) * s * .4, a + k.PI / 2, 1, () => pear(.95, .42)); }
    // and signs
    if (t > 43.6) { const come = k.seg(t, 44.4, 47), dn = k.seg(t, 47.9, press, 'in2') * (1 - k.seg(t, 49.6, 50.6)), off = k.seg(t, 50.6, 53), sq = k.pulse(t, press, 49.6, .2); const tx = k.lerp(-1500, 0, come) - (k.tall ? 235 : 330) * off, ty = 66 - 120 * (1 - dn) - 40 * off - 90 * k.sin(come * k.PI) * .4 + 4 * sq; k.oval(tx + 16, 80, 60 - 20 * dn, 18, 0, k.a(deep, .3 * (1 - off))); put(tx, ty, 300, .34 + .05 * sq - .24 * off, [.5, -.4], { curl: [.12, .9, .95, .98, 1], flip: true }); }
    if (t > 52.4) { const h2 = k.seg(t, 52.6, 54.2, 'out2') * (1 - k.seg(t, 59.2, 60) * .15), pat = k.pulse(t, 54.4, 59.4, .3) * k.max(0, k.sin((t - 54.4) * 3.4)), hx = k.lerp(1500, 120, h2), hy = -62 - 50 * pat; k.oval(hx + 10, -42, 110 - 20 * pat, 14, 0, k.a(deep, .3 * h2)); put(hx, hy, 250, k.PI + .12 - .1 * pat, [.62, .1], { curl: [.1, .16 + .1 * pat, .18, .22, .28], flip: true }); }
    }); k.vignette(deep, .5);
  },
};
