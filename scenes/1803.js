const arm = (k, x, y, s, o) => { if (o.sleeve) k.at(x, y, o.rot || 0, 1, () => { const c = k.mix(o.sleeve, k.ambC, (o.amb ?? k.amb) * .8), b = o.flip ? -1 : 1, P = [[-s * 13, b * s * 10], [-s * 6.6, b * s * 3.7], [-s * 3.9, b * s * .5], [-s * 2, 0]], w = [s * .84, s * .76, s * .66, s * .52]; k.tube(P, w, c); k.tube(P, w, k.grain(k.dark(c, .4), -s * 3.4, 0, -s * 9, b * s * 5.5)); }); k.hand(x, y, s, o); }; // the sleeve bends at the elbow and runs out of the frame
export default {
  uk: 'Де їсть четверо, знайдеться місце п’ятому',
  en: 'A table for four is a table for five',
  draw(g, t, k) { // straight down on a round table
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, fl = k.mix(bg, mid, .3); k.bg(fl);
    for (let j = -14; j < 15; j++) for (let i = -14; i < 15; i++) if ((i + j) % 2 === 0) k.box(i * 100, j * 100, 100, 100, k.a(mid, .24));
    k.poly([[k.L, k.T], [k.R, k.T + 200], [k.R, k.T + 520], [k.L, k.T + 170]], k.a(glow, .35)); k.poly([[k.L, 150], [k.R, 560], [k.R, 800], [k.L, 330]], k.a(glow, .3)); // window light
    const shift = k.seg(t, 33, 38, 'soft'), five = [-90, -18, 54, 126, 198], a4 = [-90, 0, 90, 180], ang = i => (i === 4 ? 126 : k.lerp(a4[i], [-90, -18, 54, 198][i], shift)) * k.PI / 180, cols = ['#D8434E', pop, '#5E8A55', '#E8C24A', '#8C6BD1'];
    const P = (a, r) => [k.cos(a) * r, k.sin(a) * r];
    // chairs
    const chair = (a, r, c) => { const [x, y] = P(a, r); k.oval(x + 26, y + 30, 92, 92, 0, k.a(deep, .22)); k.at(x, y, a, 1, () => { k.box(-70, -80, 140, 160, c, 34); k.box(-70, -80, 140, 160, k.grain(k.a(deep, .5), -20, 0, 90, 60), 34); k.box(56, -86, 26, 172, k.dark(c, .3), 12); }); };
    k.range(4, i => chair(ang(i), 455 - 18 * k.seg(t, 44 + i * .5, 46 + i * .5), k.mix(cols[i], bg, .3))); const c5 = k.seg(t, 30, 35, 'out'); if (c5 > 0) chair(ang(4) + (1 - c5) * .3, k.lerp(1300, 455, c5) + 6 * k.sin(c5 * 40) * (1 - c5), k.mix('#8C6BD1', mid, .3));
    k.circle(34, 40, 392, k.a(deep, .3)); const T = k.mix(mid, soft, .45); k.circle(0, 0, 390, T); k.clip(c => c.arc(0, 0, 390, 0, k.TAU), () => { k.range(9, i => k.box(-392, -392 + i * 90, 784, 86, k.a(i % 2 ? mid : pale, .13))); k.range(20, i => { const y = -380 + i * 40; k.line([[-390, y], [0, y + 14 * k.sin(i)], [390, y]], k.a(mid, .22), 3); }); k.circle(0, 0, 390, k.grain(k.a(mid, .8), -60, -60, 360, 380)); }); k.circle(0, 0, 386, null, k.mix(T, pale, .4), 7);
    // cloth, pot
    k.at(0, 0, .3, 1, () => { k.box(-128, -128, 256, 256, pale, 10); for (let i = 0; i < 5; i++) { k.box(-128, -104 + i * 48, 256, 12, k.a(pop, .45)); k.box(-104 + i * 48, -128, 12, 256, k.a(pop, .45)); } });
    const steel = k.mix(pale, deep, .28), skins = ['#EFC7AD', '#DDA583', '#C98B6B', '#E8B48E', '#6F4631'];
    const pot = k.anti(t, 18.6, 22, .02, .015), lid = k.seg(t, 40.6, 42.8, 'in2'), grab = k.seg(t, 40, 40.5), HS = 140, on = k.seg(t, 21.4, 22.2), potDraw = () => k.at(0, k.lerp(1250, 0, pot), 0, 1 + .1 * (1 - on), () => {
      k.circle(16 + 34 * (1 - on), 20 + 40 * (1 - on), 118, k.a(deep, .3)); k.circle(0, 0, 114, '#B8404A'); k.circle(0, 0, 114, k.grain('#6E1F2C', -10, -20, 110, 110)); k.circle(0, 0, 108, null, k.light('#B8404A', .12), 4); k.circle(0, 0, 94, '#F1C65B'); k.circle(0, 0, 94, k.grain(k.a('#C4843F', .8), 0, 0, 90, 90)); k.range(12, i => { const a = i * 2.4 + t * .05, r = 20 + 60 * k.rand(i); k.at(k.cos(a) * r, k.sin(a) * r, i, 1, () => i % 3 ? k.box(-13, -10, 26, 20, i % 2 ? '#F7E9B0' : '#D8743C', 5) : k.oval(0, 0, 9, 5, 0, '#5E8A55')); });
      k.range(3, i => { const u = k.loop(t, 4, i / 3); k.circle(30 * k.sin(i * 2 + t * .4), -30 * u, 40 + 90 * u, k.a(pale, .22 * (1 - u) * lid)); });
      const rel = k.seg(t, 22.3, 22.7), out = k.seg(t, 22.6, 24.6, 'in2'); for (const s of [-1, 1]) { k.box(s * 122 - 24, -32, 48, 64, '#8E2F3A', 16); k.box(s * 126 - 9, -18, 18, 36, '#5E1C28', 8); if (t < 25) arm(k, s * 140 + s * 60 * out, 92 + 900 * out, HS, { rot: -k.PI / 2, curl: k.lerp([.62, .7, .74, .78, .82], [.2, .25, .28, .32, .36], rel), side: 1, flip: s > 0, sleeve: cols[2], skin: skins[2] }); }
      const lx = 0, ly = 1150 * lid; if (lid < 1) { k.circle(lx + 8 + 26 * k.min(1, lid * 9), ly + 10 + 30 * k.min(1, lid * 9), 104, k.a(deep, .25)); k.circle(lx, ly, 104, '#C95560'); k.circle(lx, ly, 104, k.grain('#7E2836', lx - 10, ly - 20, lx + 100, ly + 100)); k.circle(lx, ly, 86, null, k.a('#7E2836', .5), 4); k.circle(lx + 3, ly + 4, 24, '#7E2836'); k.circle(lx, ly, 22, glow); }
      if (t > 39 && lid < 1) { const a = 1 - k.seg(t, 39, 40.1, 'out2'); arm(k, -18, ly + 87 + 900 * a, HS, { rot: -k.PI / 2, curl: k.lerp([.2, .2, .22, .28, .34], [.7, .66, .7, .76, .8], grab), side: 1, flip: true, sleeve: cols[2], skin: skins[2] }); } });
    if (pot > 0 && t > 22.2) potDraw();
    let potLate = false; const spoon = (x, y, r) => k.at(x, y, r, 1, () => { k.line([[-42, 0], [18, 0]], steel, 8); k.oval(33, 0, 21, 13, 0, steel); k.oval(34, -1, 14, 8, 0, k.dark(steel, .12)); });
    // places: a hand carries each plate in
    const place = (i, s) => { const a = ang(i), u = k.seg(t, s, s + 2, 'soft'), o = k.seg(t, s + 2.2, s + 3.8); if (u <= 0) return; const r = k.lerp(1150, 272, u), [x, y] = P(a, r), c = cols[i];
      if (u >= 1) { const cu = k.seg(t, s + 4, s + 5, 'out'), q = P(a, 272 + 300 * (1 - cu)); if (cu > 0) k.at(q[0], q[1], a - k.PI / 2, 1, () => { k.line([[-96, 34], [-96, -40]], steel, 8); k.box(-106, -58, 20, 30, steel, 5); if (t < 53.2 + i * .35) spoon(96, -4, -k.PI / 2); }); }
      k.circle(x + 9, y + 12, 78, k.a(deep, .25)); k.circle(x, y, 76, pale); k.circle(x, y, 76, k.grain(k.a(c, .5), x, y, x + 70, y + 80)); k.circle(x, y, 60, null, c, 7); const sv = k.seg(t, 44.62 + i * 1.5, 45.2 + i * 1.5); if (sv > 0) { k.circle(x, y, 46 * sv, '#F1C65B'); k.range(4, j => k.box(x - 26 + 26 * (j % 2) + 4, y - 22 + 20 * k.floor(j / 2), 18, 14, j % 2 ? '#F7E9B0' : '#D8743C', 4)); }
      if (o < 1) { const h = P(a + .1, k.lerp(r + 156, 1300, o)); arm(k, h[0], h[1], 145, { rot: a + k.PI, pose: 'pinch', sleeve: i === 4 ? '#8C6BD1' : k.mix(c, deep, .1), skin: skins[i] }); } };
    if (pot > 0 && t <= 22.2) potLate = true; place(0, 1); place(1, 4.5); place(2, 8.5); place(3, 12.5); place(4, 36);
    // everybody reaches for bread
    const br = k.seg(t, 26, 28); if (br > 0 && pot >= 1) k.at(k.lerp(900, 150, br), k.lerp(-900, -150, br), .7, 1, () => { k.oval(8, 10, 78, 42, 0, k.a(deep, .3)); k.oval(0, 0, 76, 40, 0, '#C98A4B'); k.oval(0, 0, 76, 40, 0, k.grain('#8A5528', 0, -10, 30, 50)); k.range(4, i => k.line([[-48 + i * 28, -20], [-34 + i * 28, 20]], '#F1D3A0', 6)); });
    if (potLate) potDraw();
    // one ladle, five trips; the guest is served like everybody else
    if (t > 43 && t < 53) { const pl = i => P(ang(i), 272), at = i => 44.5 + i * 1.5; let q = [0, 1200], full = 0, tip = 0; const home = [10, 10];
      if (t < at(0) - .3) q = k.lerp([60, 1300], home, k.seg(t, 43, 44.2)); else if (t > at(4) + 1) q = k.lerp(home, [60, 1300], k.seg(t, 51.5, 53)); else { const i = k.clamp(k.floor((t - at(0) + .3) / 1.5), 0, 4), u = t - at(i); q = u < .1 ? k.lerp(home, pl(i), k.seg(u, -.3, .1)) : k.lerp(pl(i), home, k.seg(u, .65, 1.1)); full = u < .15 ? 1 : 1 - k.seg(u, .15, .6); tip = k.pulse(u, .1, .75, .15); }
      const a = 1.25 + .0008 * q[0], e = [q[0] + k.cos(a) * 205, q[1] + k.sin(a) * 205]; k.circle(q[0] + 14, q[1] + 18, 34, k.a(deep, .25)); arm(k, e[0] + k.cos(a) * 82 + 14, e[1] + k.sin(a) * 82, HS, { rot: a + k.PI, pose: 'grip', flip: true, sleeve: cols[2], skin: skins[2], behind: h => k.line([[h.grip[0] - 24, h.grip[1]], [h.grip[0] + 178, h.grip[1] - 4]], steel, 11) });
      k.oval(q[0], q[1], 36, 36 - 9 * tip, a, steel); k.oval(q[0], q[1], 29, 29 - 9 * tip, a, k.mix(k.dark(steel, .2), '#F1C65B', full)); }
    // then five hands find five spoons
    k.range(5, i => { const s = 52.2 + i * .35, u = k.seg(t, s, s + 1, 'out2'), take = k.seg(t, s + .9, s + 1.15), go = k.seg(t, s + 1.3, s + 2.2), up = k.pulse(t, s + 2.9, 62, 1.1) * (.8 + .2 * k.sin(t * 2 + i)); if (u <= 0) return; const a = ang(i), c = P(a, 272), S0 = [c[0] - k.sin(a - k.PI / 2) * -4 + k.cos(a - k.PI / 2) * 96, c[1] + k.sin(a - k.PI / 2) * 96 - 4 * k.cos(a - k.PI / 2)];
      const r = a + k.PI + .5 * go, S1 = [c[0] + k.cos(a) * (40 + 90 * up) + k.cos(a - 1.57) * 18, c[1] + k.sin(a) * (40 + 90 * up) + k.sin(a - 1.57) * 18], sp = t < s + 1.2 ? S0 : k.lerp(S0, S1, go), G = [.62 * 120 + 30, .13 * 120], w = [sp[0] - (G[0] * k.cos(r) - G[1] * k.sin(r)), sp[1] - (G[0] * k.sin(r) + G[1] * k.cos(r))], far = P(a, 900 * (1 - u));
      arm(k, w[0] + far[0], w[1] + far[1], 120, { rot: r, curl: k.lerp([.2, .2, .22, .26, .3], [.72, .66, .72, .78, .82], take), side: 1, sleeve: cols[i], skin: skins[i], behind: () => { if (t >= 53.2 + i * .35) k.at(0, 0, 0, 1, () => { spoon(G[0], G[1], 0); if (go > .8) k.oval(G[0] + 34, G[1] - 1, 13, 7, 0, '#F1C65B'); }); } }); });
    k.vignette(mid, .4);
  },
};
