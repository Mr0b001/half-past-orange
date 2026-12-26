export default {
  uk: 'Утретє відчиняє, ніби там щось народилось',
  en: 'Third time he checks, in case something was born',
  draw(g, t, k) { // point of view of the cheese: from the back of a fridge
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; const vis = [[2, 9, 0], [12, 18, 1], [21.5, 29, 2], [32, 38.5, 3], [41.5, 58, 4]], cur = vis.find(([a, b]) => t > a - .2 && t < b + .2), op = cur ? k.seg(t, cur[0], cur[0] + 1.1) * (1 - k.seg(t, cur[1] - .9, cur[1])) : 0, who = cur ? cur[2] : -1, inn = k.mix(mid, pale, .8);
    const X0 = -350, X1 = 350, Y0 = -380, Y1 = 350; // the opening
    k.bg(k.mix(mid, pale, .72));
    k.clip([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], () => {
      k.box(X0, Y0, 700, 800, k.mix(bg, soft, .8)); k.range(8, i => k.range(8, j => k.box(X0 + i * 90 + 3, Y0 + j * 90 + 3, 84, 84, (i + j) % 2 ? k.mix(pale, pop, .16) : pale, 6))); k.clock(210, -290, 62, { rim: pop }); k.box(-340, -330, 170, 230, k.mix(mid, pale, .5), 6); k.box(-326, -316, 142, 202, k.mix(mid, pale, .75)); k.circle(-220, -262, 26, glow);
      k.box(-340, 60, 240, 400, k.mix('#B98A62', pale, .3)); k.box(-350, 44, 262, 22, pale); k.blob([[-300, 44], [-308, -8], [-270, -26], [-226, -8], [-236, 44]], pop); k.line([[-226, 20], [-196, -12]], pop, 12);
      const come = k.seg(t, cur ? cur[0] - .2 : 0, cur ? cur[0] + 1.4 : 1), b = 6 * k.sin(t * 1.7); const man1 = { skin: '#D9A27C', hair: '#3A2622', style: 'mop', topC: '#8FB7A6', top: 'tee' };
      if (who === 0 || who === 1 || who === 3) { const sc = k.keys(t, [[cur[0], -1], [cur[0] + 2, 1], [cur[0] + 3.6, -.8], [cur[0] + 5, .5]]); k.face(20 + (who - 1) * 26, -10 + b + 60 * (1 - come) + (who === 3 ? -30 : 0), 176, { view: 'front', turn: sc * .5, tilt: who === 1 ? .18 : who === 3 ? -.12 : 0, gaze: [sc, who === 1 ? .8 : .3], look: who === 3 ? { ...man1, hair: '#3A2622' } : man1, mouth: who === 0 ? .1 : who === 1 ? -.4 : -.7, brow: who === 3 ? 1 : .2 }); if (who === 3) { k.hand(-150, 260 + b, 150, { pose: 'flat', skin: '#D9A27C', rot: -1.1, curl: [.3, .5, .55, .6, .6] }); } }
      if (who === 2) { k.face(-30, 220 + b - 30 * k.seg(t, 23.5, 25), 150, { view: 'front', look: { skin: '#F0C3A3', hair: '#B5482A', style: 'pony', topC: '#E9B62F' }, gaze: [.4, -.7], brow: .9, mouth: t > 25 ? .9 : .2, tilt: .06 }); }
      if (who === 4) { const c = k.seg(t, 45, 48); k.face(-10, 10 + b, 178, { view: 'front', turn: .3 * k.sin(t * .8), gaze: [.2, .7 - .7 * c], look: man1, brow: 1.1, mouth: t > 47 ? 'open' : .2 }); }
    });
    // walls in hard perspective
    const o = [[k.L, k.T], [k.R, k.T], [k.R, k.B], [k.L, k.B]], n = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]; const W = (a, b, c) => k.poly([o[a], o[b], n[b], n[a]], c); W(0, 1, k.mix(mid, pale, .86)); W(1, 2, k.mix(mid, pale, .7)); W(2, 3, k.mix(mid, pale, .78)); W(3, 0, k.mix(mid, pale, .66)); k.range(4, i => { for (const s of [-1, 1]) { const y = -260 + i * 150; k.line([[s * 350, y * .92], [s * 1300, y * 2.4 - 40]], k.a(mid, .22), 9); } });
    // door: a white slab swinging shut
    const dw = 1 - op; if (dw > .004) { const xr = X0 + 700 * dw, z = 46 * op; k.poly([[X0, Y0], [xr, Y0 - z], [xr, Y1 + z], [X0, Y1]], k.mix(inn, mid, .12 + .16 * dw)); k.range(3, i => { const y = -250 + i * 210; k.poly([[X0 + 40 * dw, y], [X0 + 660 * dw, y - z * .5], [X0 + 660 * dw, y + 76], [X0 + 40 * dw, y + 70]], k.a(pale, .75)); k.range(4, j => k.box(X0 + (70 + j * 150) * dw, y - 60 + 12 * (j % 2), 64 * dw, 90 - 12 * (j % 2), [pop, '#4FA07F', '#E9B62F', mid][(i + j) % 4], 12)); k.poly([[X0 + 40 * dw, y + 20], [X0 + 660 * dw, y + 16], [X0 + 660 * dw, y + 76], [X0 + 40 * dw, y + 70]], k.a(pale, .7)); }); }
    // lamp
    k.box(-90, -470, 180, 46, k.mix(glow, pale, .6 - .5 * op), 20); k.glow(0, -430, 700, glow, .1 + .16 * op); 
    // the shelf in front: food with opinions
    k.poly([[k.L, 330], [k.R, 330], [k.R, 372], [k.L, 372]], k.a(pale, .85)); k.box(k.L, 366, k.W, 10, k.a(mid, .35)); const jolt = cur ? 6 * Math.exp(-60 * (t - cur[1]) * (t - cur[1])) : 0, freeze = op > .5 ? 1 : 0, look = freeze ? 0 : k.sin(t * 2.4);
    const eyes = (x, y, s, w = 26) => { for (const q of [-1, 1]) { k.circle(x + q * w, y, 13 * s, '#FFFFFF'); k.circle(x + q * w + 5 * look, y - (freeze ? 4 : 0), 6.5 * s, deep); } }, hop = i => (freeze ? 0 : -k.abs(k.sin(t * 3.6 + i * 1.1)) * 13) + jolt;
    k.at(-360, 330 + hop(0), 0, 1, () => { k.box(-54, -190, 108, 190, '#FFFFFF', 10); k.poly([[-54, -190], [0, -246], [54, -190]], k.mix(mid, pale, .6)); k.box(-54, -100, 108, 46, mid); eyes(0, -140, 1, 22); }); // milk
    k.at(-186, 330 + hop(1), .03 * k.sin(t * 2), 1, () => { k.blob([[-88, 0, 1], [-92, -62], [88, -96, 1], [92, 0, 1]], '#F6C83C'); for (const [a, b, r] of [[-50, -22, 13], [56, -30, 17], [10, -14, 9]]) k.oval(a, b, r, r * .8, 0, '#D9A122'); eyes(6, -56, .95, 22); }); // cheese
    // cake loses slices each visit after the child
    { const eaten = [k.seg(t, 26, 26.6), k.seg(t, 34.5, 35), k.seg(t, 48.8, 49.5)], left = 1 - .18 * eaten[0] - .22 * eaten[1] * 0, all = k.seg(t, 49.3, 50.8, 'in'); const cake = f => all > 0 ? k.clip([[X0, Y0], [X1, Y0], [X1, 345], [X0, 345]], f) : f(); if (all < 1) cake(() => k.at(120 + 430 * all, 330 - 130 * k.sin(all * 1.9) + hop(2) * (1 - eaten[2]), .06 * k.sin(all * 9), 1 - .25 * all, () => { k.oval(0, -4, 140, 16, 0, k.mix(mid, pale, .4)); k.at(0, 0, 0, 1, () => { const w = 116 * left; k.box(-116, -112, 116 + w, 104, '#F7DDC2', 12); k.box(-116, -66, 116 + w, 18, pop); k.box(-116, -124, 116 + w, 34, '#FFFFFF', 14); k.range(5, i => { if (-92 + i * 46 < w) k.circle(-92 + i * 46, -132, 15, pop); }); eyes(-20, -88 + 8, 1, 26); }); })); }
    k.at(330, 330 + hop(3), 0, 1, () => { k.blob([[-34, 0], [-52, -60], [-30, -128], [0, -146], [30, -128], [52, -60], [34, 0]], '#7DB548'); eyes(0, -84, .8, 18); });
    // hands coming for the cake
    const rh = (T, sk, sl) => { const big = T > 30, u = big ? k.seg(t, 47.4, 48.8) : k.pulse(t, T - 1.4, T + 1.8, 1.4), w = big ? k.seg(t, 49.3, 50.8, 'in') : 0; if (u > 0) { k.clip([[X0, Y0], [X1, Y0], [X1, 334], [X0, 334]], () => k.hand(k.lerp(520, big ? 356 : 236, u) + 430 * w, k.lerp(60, big ? 240 : 206, u) - 130 * k.sin(w * 1.9), 150, { pose: big ? 'grip' : 'pinch', skin: sk, sleeve: T < 30 ? '#E9B62F' : '#8FB7A6', rot: k.PI - .5, flip: true })); } }; if (t > 24 && t < 28.6) rh(26, '#F0C3A3'); if (t > 47 && t < 51.5) rh(49, '#D9A27C');
    if (t > 26.2 && t < 27.8) k.circle(150 + 30 * (t - 26.2), 300 - 330 * (t - 26.2), 18, pop);
    if (t > 50) k.range(7, i => k.circle(60 + i * 22, 322 - 4 * (i % 2), 5, '#D99A4E'));
  },
};
