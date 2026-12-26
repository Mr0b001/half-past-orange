export default {
  uk: 'Візок краще знає, чого ти хочеш',
  en: 'The trolley knows what you really want',
  draw(g, t, k) { // over the handlebar
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    const pull = k.spline(t, [[0, 0], [5, 0], [9, -.62], [12, .1], [17, .05], [21, -.9], [25, .15], [30, .1], [35, -1.2], [44, -1.25], [49, -.3], [54, 0], [60, 0]]), z0 = k.spline(t, [[0, 0], [10, 3.6], [20, 7], [30, 11], [36, 12.8], [44, 13.1], [50, 14.6], [60, 19]]), Fx = 520, HY = -120, W = 1.15, cam = pull * .42, yaw = -pull * 300;
    const pr = (x, y, z) => [(x - cam) / z * Fx + yaw, HY + y / z * Fx]; k.bg(k.mix(bg2, pale, .5), bg2, k.mix(bg, soft, .4));
    // ceiling lamps, floor
    const N = 13, F0 = k.frac(z0), I0 = k.floor(z0), zs = i => i - F0 + .35; k.poly([[k.L, k.B], [k.R, k.B], pr(3, .85, 14), pr(-3, .85, 14)], k.mix(bg, pale, .4));
    for (let i = N; i > 0; i--) { const a = k.max(.15, zs(i)), b = k.max(.15, a + .5); if ((I0 + i) % 2 === 0) for (const s of [-1, 0, 1]) k.poly([pr(s * .8 - .4, .85, a), pr(s * .8 + .4, .85, a), pr(s * .8 + .4, .85, a + 1), pr(s * .8 - .4, .85, a + 1)], k.a(mid, .16)); if ((I0 + i) % 2) k.poly([pr(-.3, -1.05, a), pr(.3, -1.05, a), pr(.3, -1.05, b), pr(-.3, -1.05, b)], pale); }
    const e0 = pr(-W, -.8, 13.3), e1 = pr(W, .85, 13.3); k.box(e0[0], e0[1], e1[0] - e0[0], e1[1] - e0[1], k.mix(bg, mid, .3));
    // shelves
    const sweets = ['#F28AAE', '#E8536B', '#8C6BD1', '#F2C230', '#5AD1C8'], dull = [k.mix(mid, bg, .4), '#7E9A6A', k.mix(pop, bg, .3), k.mix(soft, mid, .4), k.mix(deep, bg, .55)];
    for (let i = N; i >= -1; i--) { const a = zs(i), b = a + 1; if (b < .03) continue; const q = k.max(.02, a); for (const s of [-1, 1]) { const x = s * W; k.poly([pr(x, -.86, q), pr(x, -.86, b), pr(x, .85, b), pr(x, .85, q)], s < 0 ? k.mix(mid, soft, .25) : k.mix(mid, soft, .1)); for (let r = 0; r < 4; r++) { const y1 = .74 - r * .4, id = (I0 + i) * 7 + r * 3 + (s > 0 ? 50 : 0); for (let c = 0; c < 3; c++) { const u1 = a + (c + 1) / 3 - .03, u0 = k.max(.02, a + c / 3 + .03), h = .2 + .13 * k.rand(id + c * 11); if (u1 < .025) continue; const col = s < 0 ? sweets[k.floor(k.rand(id + c) * 5)] : dull[k.floor(k.rand(id + c) * 5)]; const P = [pr(x, y1 - h, u0), pr(x, y1 - h, u1), pr(x, y1, u1), pr(x, y1, u0)]; k.poly(P, col); if (u0 < 3) k.poly([pr(x, y1 - h, u0), pr(x, y1 - h, u1), pr(x, y1 - h * .9, u1), pr(x, y1 - h * .9, u0)], k.dark(col, .18)); if (u0 < 4) k.poly([pr(x, y1 - h * .7, u0), pr(x, y1 - h * .7, u1), pr(x, y1 - h * .35, u1), pr(x, y1 - h * .35, u0)], k.a(pale, .55)); } k.poly([pr(x, y1, q), pr(x, y1, b), pr(x, y1 + .045, b), pr(x, y1 + .045, q)], pale); } } }
    // other shoppers
    const who = (wz, x, look, o) => { const z = wz - z0; if (z < .16 || z > 13) return; const [X, Y] = pr(x, .85, z); k.person(X, Y, 1.5 / z * Fx, { look, amb: 0, ...o }); };
    who(17.6, .62, { topC: '#5E8A55', style: 'bun', hair: '#C9CED6', top: 'longcoat', skin: '#EFC7AD' }, { face: 1, hands: [[.24, -.8], null], tilt: -.1 }); who(9.4, .7, { topC: '#D8434E', style: 'curly', skin: '#9C6242', top: 'coat' }, { face: 1, hands: [[.24, -.6], null] });
    k.glow(yaw, HY, 420, glow, .4);
    // bars that jump in at 38 and 41
    const it = (s, x, y, c, w, h, r) => { const u = k.seg(t, s, s + .9, 'in2'); if (u <= 0) return; k.at(k.lerp(-620, x, u), k.lerp(-60, y, u) - 260 * k.sin(u * k.PI) * .8, r + (1 - u) * 5, 1, () => { k.box(-w / 2, -h / 2, w, h, c, 10); k.box(-w / 2, -h * .22, w, h * .4, k.a(pale, .7)); k.box(-w / 2, -h / 2, w, h, k.grain(k.a(deep, .4), 0, 0, w * .5, h * .6), 10); }); };
    const rat = (k.abs(pull) * 3 + 1.4) * k.sin(t * 31) * (z0 < 13 || t > 46 ? 1 : .15), tw = -pull * .11; k.at(pull * -30, (k.tall ? 40 : -95) + rat, tw, k.tall ? .92 : 1.05, () => {
      const TL = [-250, 150], TR = [250, 150], BL = [-330, 400], BR = [330, 400], wire = k.mix(pale, deep, .25); k.poly([[-190, 250], [190, 250], [250, 520], [-250, 520]], k.a(deep, .35));
      // honest food
      k.box(-150, 236, 90, 130, '#E9E1C8', 8); k.poly([[-150, 236], [-105, 200], [-60, 236]], pale); k.oval(60, 330, 62, 50, 0, '#7E9A6A'); k.oval(60, 330, 62, 50, 0, k.grain('#46633C', 40, 300, 110, 380)); k.range(4, i => k.tube([[130 + i * 14, 370], [150 + i * 16, 250], [168 + i * 22, 190]], [16, 12, 8], i % 2 ? '#6C9A5A' : '#8DB46F')); k.oval(-20, 360, 56, 34, .2, '#D9B27A');
      it(38, -96, 300, '#8C6BD1', 150, 54, -.4); it(40.6, 30, 270, '#E8536B', 170, 60, .3); it(42.8, -30, 230, '#F2C230', 140, 50, -.1);
      for (let i = 0; i <= 12; i++) { const u = i / 12; k.line([k.lerp(TL, TR, u), k.lerp(BL, BR, u)], wire, 6, { smooth: false }); } for (let j = 0; j <= 4; j++) { const u = j / 4; k.line([k.lerp(TL, BL, u), k.lerp(TR, BR, u)], wire, j ? 5 : 12, { smooth: false }); } k.line([TL, [-420, 560]], wire, 12, { smooth: false }); k.line([TR, [420, 560]], wire, 12, { smooth: false });
      const by = 420; k.line([[-400, by], [400, by]], '#D8434E', 40, { cap: 'round', smooth: false }); k.line([[-380, by - 10], [380, by - 10]], k.a(pale, .4), 6, { smooth: false });
      const gr = pull * 12; for (const s of [-1, 1]) k.at(s * 245 + s * 30, by + 118 + gr * s, -k.PI / 2 - s * .18, 1, () => k.tube([[-1500, 0], [-300, 0]], 89, k.mix(pop, k.ambC, k.amb * .8))); for (const s of [-1, 1]) k.hand(s * 245 + s * 30, by + 118 + gr * s, 165, { rot: -k.PI / 2 - s * .18, flip: s > 0, pose: 'grip', skin: '#C98B6B', sleeve: pop });
    });
    k.vignette(mid, .35);
  },
};
