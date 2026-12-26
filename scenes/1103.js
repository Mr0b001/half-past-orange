export default {
  uk: 'На цьому пальці сорок років садили цибулю',
  en: 'Forty years of onions have been planted on this finger',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; const skin = '#D9A07C', soil = '#7A5140'; k.bg(bg, bg2); k.range(3, i => k.cloud(-700 + i * 640 + t * 6, -380 + (i % 2) * 90, 330, pale, bg));
    for (const s of [-1, 1]) { const c = k.mix(skin, bg, .42), q = [[s * 520, 1300, 1], [s * 505, 300], [s * 560, 60 + s * 40], [s * 720, -110 + s * 60], [s * 900, 20 + s * 60], [s * 960, 320], [s * 980, 1300, 1]]; k.blob(q, c); k.blob(q, k.grain(k.a('#A8664A', .5), s * 740 - 60, 100, s * 740 + 260, 420)); k.range(5, j => k.line([[s * 740 - 150 + j * 26, 470], [s * 740 - 120 + j * 24, 190 + s * 40 - j * -22], [s * 740, 80 + s * 50 + j * 48], [s * 740 + 120 - j * 24, 190 + s * 40 + j * 22], [s * 740 + 150 - j * 26, 470]], k.a('#B4775A', .3), 9)); } // the neighbours, still fallow
    const F = [[-470, 1300, 1], [-450, 420], [-420, 40], [-300, -260], [0, -380], [300, -260], [420, 40], [450, 420], [470, 1300, 1]]; k.blob(F, skin); k.blob(F, k.grain('#A8664A', -120, -60, 420, 330));
    // ridges are furrows
    const R = j => 66 + j * 52, pt = (j, u) => { const r = R(j), a = k.PI + u * k.PI, leg = 330; const L = k.PI * r, T = L + 2 * leg, s = u * T; if (s < leg) return [-r, 90 + leg - s, -k.PI / 2]; if (s > leg + L) return [r, 90 + s - leg - L, k.PI / 2]; const b = k.PI + (s - leg) / r; return [k.cos(b) * r, 90 + k.sin(b) * r * 1.12, b + k.PI / 2]; };
    const J = 6, D = 5.6, t0 = 1.5, now = k.clamp((t - t0) / D, 0, J - .1), cj = k.min(J - 1, k.floor(now)), W = .86, cr = now - cj, cu = k.clamp(cr / W), tn = cj < J - 1 ? k.seg(cr, W, 1) : 0, ord = j => J - 1 - j;
    k.clip(F, () => {
      for (let j = 0; j < 8; j++) { const p = [...Array(33)].map((_, i) => pt(j, i / 32)); k.line(p, k.a('#B4775A', .75), 13); }
      for (let q = 0; q < J; q++) { const j = ord(q), done = k.clamp((now - q) / W); if (done <= 0) continue; const p = [...Array(33)].map((_, i) => pt(j, (q % 2 ? 1 - i / 32 * done : i / 32 * done))); k.line(p, soil, 25); k.line(p, k.a('#4E3128', .8), 8, { dash: [10, 14] }); }
      for (let q = 0; q < J; q++) { const j = ord(q), n = 9 + j * 2; for (let i = 1; i < n; i++) { const v = i / n, born = t0 + D * (q + v) + 9, s = k.seg(t, born, born + 4, 'back'); if (s <= 0) continue; const [x, y] = pt(j, q % 2 ? 1 - v : v), w = .12 * k.wob(t, i + q * 20, 1.4); k.at(x, y + 4, w, s * .9, () => { for (const a of [-.45, 0, .4]) k.tube([[0, 0], [a * 24, -26], [a * 60, -46 + k.abs(a) * 14]], [9, 7, 2], a ? '#5E9A5A' : '#7DB868'); k.circle(0, 3, 9, '#F1E6D2'); }); } }
    });
    for (const y of [452, 474]) k.line([[-440, y + 6], [-200, y - 8], [60, y + 4], [430, y - 10]], k.a('#A8664A', .5), 9); // the joint
    // tractor from above; it turns round at the end of every ridge
    const [x, y, a] = pt(ord(cj), cj % 2 ? 1 - cu : cu), gone = t > t0 + D * (J - .14), nx = tn > 0 ? pt(ord(cj + 1), (cj + 1) % 2 ? 1 : 0)[0] : x, X = k.lerp(x, nx, tn), Y = y + 34 * k.sin(tn * k.PI), side = nx < x ? 1 : -1, jump = k.seg(t, 37, 37.9, 'lin'), hop = k.arc([X, Y], [X + 104, Y + 56], jump, 70), fs = k.lerp(.3, 1, k.seg(t, 37, 37.7));
    const HD = a + (cj % 2 ? k.PI : 0) + side * k.PI * tn;
    k.at(X, Y, HD + (gone ? 0 : .02 * k.sin(t * 17)), 1.5, () => {
      k.box(-32, -20, 76, 50, k.a(deep, .28), 8); k.line([[-34, -20], [-34, 20]], deep, 5); for (const s of [-16, 0, 16]) k.line([[-34, s], [-46, s]], deep, 5);
      for (const s of [-1, 1]) { k.box(-31, s * 24 - 7, 32, 14, deep, 5); k.box(24, s * 18 - 5, 20, 10, deep, 4); const tr = gone ? 0 : k.frac(t * 2.4) * 6; k.range(5, i => k.line([[-29 + i * 6 + tr * .9, s * 24 - 6], [-29 + i * 6 + tr * .9, s * 24 + 6]], k.a(soft, .5), 1.6)); }
      k.line([[32, -16], [32, 16]], deep, 4); k.box(-4, -12, 50, 24, pop, 7); k.box(-4, 2, 50, 10, k.dark(pop, .18), 5); k.box(40, -9, 7, 18, pale, 3); k.circle(26, -6, 3.6, deep); k.box(-28, -17, 30, 34, k.dark(pop, .12), 7); k.box(-24, -13, 22, 26, k.mix(bg2, deep, .25), 5);
      if (jump <= 0) { k.circle(-13, 0, 12, '#E3C46A'); k.circle(-13, 0, 6.5, '#F0D88A'); } });
    if (!gone) k.range(4, i => { const u = k.loop(t, 1.4, i / 4); k.circle(X + 38 * k.cos(HD) + 30 * u, Y + 38 * k.sin(HD) - 80 * u, 6 + 15 * u, k.a(pale, .7 * (1 - u))); });
    // rain from a watering can the size of the sky, then the farmer sees whose field it is
    const c = k.pulse(t, 39, 52, 2.4), cx = k.lerp(1100, 330, c), cy = k.lerp(-700, -400, c), sw = 40 * k.sin(t * 1.3);
    if (c > 0) { k.at(cx + sw, cy, -.5 * c, 1, () => { k.tube([[-120, 40], [-250, -10], [-310, -40]], [70, 40, 34], mid); k.poly([[-290, -70], [-330, -10], [-372, -20], [-340, -100]], k.dark(mid, .15)); k.box(-130, -110, 270, 230, mid, 26); k.box(-130, -110, 270, 230, k.grain(k.a(deep, .7), 0, -60, 130, 130), 26); k.line([[-60, -110], [0, -220], [120, -200], [140, -40]], k.dark(mid, .15), 24); });
      if (c > .9) k.range(46, i => { const u = k.loop(t, 1.1, k.rand(i)), x0 = cx + sw - 330 - 100 * k.rand(i + 60), y0 = cy + 90; k.oval(x0 - u * 190 * (k.rand(i + 9) * 1.6), y0 + 620 * u * u + 60 * u, 5, 12, .3, k.mix(mid, pale, .45)); }); }
    if (jump > 0) { const wv = k.sin(t * 8) * .035, up = k.seg(t, 50, 50.8), land = k.settle(t, 37.9, .03); k.shadow(X + 104, Y + 58, 34 * jump, 7); k.person(hop[0], hop[1], 168 * fs * (1 + land), { look: { skin: '#E0A57F', topC: mid, botC: '#8C6A4C', hat: 'brim', hatC: '#E3C46A', boots: 1, bulk: 1.15 }, face: -1, tilt: -.28 * k.seg(t, 40, 41), mouth: k.lerp(.1, .9, up), open: [up, 0], hands: [[k.lerp(.1, .16, up), k.lerp(-.5, -1.04 + wv, up)], [-.02, -.46]] }); }
  },
};
