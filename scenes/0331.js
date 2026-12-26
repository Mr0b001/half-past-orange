export default {
  uk: 'Найтихіша робота в місті зростає вдвічі',
  en: 'The quietest job in town is doubling in size',
  draw(g, t, k) { // macro: under Omar's towel, inside the dough
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, dc = k.mix('#E9D3A6', bg2, .42), dk = k.mix('#8A6A48', bg, .35), poke = k.keys(t, [[25, 0], [28, 0], [31, 1], [34, 1], [35.2, .55], [44, 0]]), grow = k.seg(t, 0, 56, 'lin');
    k.bg(k.dark(bg, .4), k.dark(bg, .1)); // the vault of the towel
    const sag = 16 * k.osc(t, 7), lift = -60 * grow; k.range(15, i => { const x = -980 + i * 140; k.poly([[x, k.T], [x + 70, k.T], [x + 50 + sag, -300 + lift + 50 * k.sin(i)], [x - 20 + sag, -300 + lift + 50 * k.sin(i)]], k.a(i % 3 ? soft : pop, .1)); }); k.beam([[-160, k.T], [260, k.T], [520, 700], [-560, 700]], glow, .16);
    const top = x => 40 - 150 * grow + (x * x) / 5200 + 9 * k.sin(x / 130 + 1) + 5 * k.osc(t, 5, x / 900) + poke * 215 * Math.exp(-(k.abs(x / (x < 0 ? 175 : 92)) ** 2.6)) - poke * 32 * Math.exp(-(((x - 190) / 80) ** 2)) - poke * 24 * Math.exp(-(((x + 330) / 90) ** 2)), pt = []; for (let x = k.L - 60; x <= k.R + 60; x += 26) pt.push([x, top(x)]); const body = [...pt, [k.R + 60, k.B + 300], [k.L - 60, k.B + 300]];
    k.blob(body, dc); k.blob(body, k.grain(k.a(dk, .7), -100, 120, 500, 900));
    // gluten and bubbles
    k.clip(body, () => {
      const N = 30, B = k.range ? [...Array(N)].map((_, i) => { const c = i % 6, r = k.floor(i / 6), x0 = -760 + c * 300 + (r % 2) * 150 + (k.rand(i) - .5) * 80, d = 90 + r * 172 + (k.rand(i + 40) - .5) * 60, rad = (26 + 62 * k.rand(i + 80)) * (.35 + .95 * k.seg(t, k.rand(i + 7) * 22 - 6, 40 + k.rand(i + 8) * 24, 'lin')) * (1 + .05 * k.osc(t, 3 + k.rand(i) * 2, k.rand(i + 5))), sq = poke * Math.exp(-((x0 / 200) ** 2)) * k.max(0, 1 - d / 420); return [x0 * (k.tall ? .74 : 1) + sq * (x0 > 0 ? 40 : -40), top(x0) + d * (1 + .3 * grow), rad, sq, i]; }) : [];
      B.forEach(([x, y, r], i) => { for (let j = i + 1; j < N; j++) { const [a, b, q] = B[j], L = k.hypot(a - x, b - y); if (L < 300) { const m = [(x + a) / 2 + 14 * k.sin(i + j), (y + b) / 2 + 14 * k.cos(i * j)]; k.tube([[x, y], m, [a, b]], [r * .5, 11, q * .5], k.a(k.mix(dc, pale, .5), .4)); k.line([[x, y], m, [a, b]], k.a(dk, .25), 2.5); } } });
      B.forEach(([x, y, r, sq, i]) => k.at(x, y, 0, [1 + .4 * sq, 1 - .38 * sq], () => { k.circle(0, 0, r * 1.1, k.a(k.mix(dc, pale, .6), .8)); k.circle(0, 0, r, k.mix(dk, deep, .35)); k.circle(0, 0, r, k.rad(-r * .2, -r * .3, r * .1, r, k.a(k.mix(glow, dk, .35), .75), k.a(deep, .2))); k.oval(-r * .4, -r * .48, r * .26, r * .13, -.6, k.a(pale, .75));
        // the night shift: yeast, budding and gossiping
        const n = 2 + (i % 4); k.range(n, j => { const a = j * 1.9 + i + .3 * k.wob(t, i + j, .4), rr = r * .52, s = r * .15, bud = k.loop(t, 9, k.rand(i * 5 + j)); k.at(k.cos(a) * rr, k.sin(a) * rr + r * .15, a, 1, () => { k.oval(0, 0, s * 1.25, s, 0, pale); k.circle(s * (1.1 + .75 * bud), 0, s * .75 * k.min(1, bud * 1.4) * (bud > .93 ? (1 - bud) / .07 : 1), pale); k.circle(-s * .2, 0, s * .35, k.a(pop, .55)); }); }); }));
      // one breath travels to the surface
      const u = k.seg(t, 11, 24, 'in'), y = k.lerp(620, top(-250) + 72, u) - 30 * k.seg(t, 23.5, 26); if (t < 26.2) { const r = (26 + 34 * u) * (1 - .8 * k.seg(t, 25.2, 26.2)); k.circle(-250 + 30 * k.sin(u * 7), y, r * 1.12, k.mix(dc, pale, .6)); k.circle(-250 + 30 * k.sin(u * 7), y, r, k.mix(dk, deep, .25)); k.oval(-272 + 30 * k.sin(u * 7), y - r * .45, r * .3, r * .14, -.6, k.a(pale, .8)); }
    }, true);
    k.line(pt, k.mix(dc, pale, .65), 13); k.range(40, i => { const x = (k.rand(i) - .5) * 1700, y = top(x); k.oval(x, y + 4 + 16 * k.rand(i + 9), 5 + 9 * k.rand(i + 3), 4, 0, k.a(pale, .65)); });
    // a blister on the crust swells and pops
    const bl = (x, a, b, R) => { const u = k.seg(t, a, b), q = (t - b) / .8, thin = k.seg(t, b - .12, b + .16, 'lin'); if (thin < 1 && u > 0) k.alpha(1 - thin * thin, () => { const y = top(x), z = R * u * (1 + .22 * thin); k.oval(x, y, z, z * .95, 0, k.a(k.mix(dc, pale, .45), .92)); k.oval(x, y, z, z * .95, 0, k.grain(k.a(dk, .7), x, y, x + R, y + 10)); k.oval(x - z * .35, y - z * .5, z * .22, z * .12, -.6, k.a('#FFFFFF', .8)); }); if (q >= 0 && q < 1) { const y = top(x); k.range(9, i => { const an = -k.PI * (i + .5) / 9; k.line([[x + k.cos(an) * R * (1 + q), y + k.sin(an) * R * (1 + q)], [x + k.cos(an) * R * (1.25 + q * 1.4), y + k.sin(an) * R * (1.25 + q * 1.4)]], k.a(pale, (1 - q) * k.min(1, q * 6)), 7); }); } if (q >= 0) { k.oval(x, top(x) + 8, R * .5 * (1 - .6 * k.min(1, q / 8)), 9, 0, k.a(dk, .6 * k.min(1, q * 5))); const s = k.clamp(1 - (t - b) / 7); k.steam(x, top(x), { h: 190, w: 26, alpha: .5 * s * k.clamp(q * 2) }); } };
    bl(-250, 23.5, 26, 66); bl(270, 44, 49.5, 92); bl(-330, 52, 62, 60);
    // Omar's finger, asking if it is ready
    if (t > 26 && t < 41) { const S = 560, u = k.keys(t, [[26, -1150], [29.3, -170, 'out'], [29.9, -185], [31, 0], [34, 0], [35, -150], [36.2, -170], [39.5, -1150, 'in']]), wob = .05 * k.osc(t, 4) * k.clamp(-u / 200), x = 30 * k.sin(u / 500), y = top(0) + 14 + u; k.at(x, y, wob - .06, 1, () => { k.hand(-.2 * S, -.99 * S, S, { curl: [-.1, 0, .92, .98, 1], side: 0, rot: k.PI / 2, skin: k.cast.omar.skin, sleeve: pale, amb: .16 }); k.range(9, i => k.circle(-30 + i * 9, -14 - 34 * k.rand(i + 4), 3 + 5 * k.rand(i), k.a(pale, .75))); }); }
    k.vignette(deep, .55);
  },
};
