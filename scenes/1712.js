export default {
  uk: 'Найважче не стрибати, а зайти',
  en: 'The hard part is not the jump but going in',
  draw(g, t, k) { // straight down on a schoolyard: rope and its shadow are two eyelids
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, road = k.mix(k.mix(bg2, mid, .3), '#A89C98', .3), sh = k.mix(mid, deep, .5), TP = 1.8;
    k.bg(k.mix(road, glow, .12), road); k.box(k.L, k.T, k.W, k.H, k.speck(k.a(deep, .22), .22)); k.glow(-300, -420, 1000, glow, .35);
    const GR = -418, grass = k.mix('#8C9A4C', bg, .25); // lawn behind a kerb
    k.box(k.L, k.T, k.W, GR - k.T, grass); k.box(k.L, k.T, k.W, GR - k.T, k.speck(k.a('#4F5F2E', .5), .25)); k.box(k.L, GR, k.W, 30, k.mix(pale, mid, .2)); k.box(k.L, GR + 30, k.W, 16, k.a(sh, .4)); for (let i = -8; i < 9; i++) k.line([[i * 150, GR], [i * 150, GR + 30]], k.a(mid, .6), 4);
    k.range(18, i => { const x = -1100 + i * 128, y = GR - 26 - (k.tall ? 560 : 60) * k.rand(i); k.range(3, j => k.line([[x + j * 9, y], [x + j * 15 - 10 + 3 * k.osc(t, 3, i * .1), y - 24]], '#5F7034', 5)); });
    // school bags dropped on the grass, chalk hopscotch
    [[-250, -472, '#C8504F', .3], [-140, -490, pop, -.25], [330, -478, '#E0AE2E', .1]].forEach(([x, y, c, r]) => k.at(x, y, r, 1, () => { k.box(-34, -30, 80, 88, k.a(sh, .4), 18); k.box(-40, -42, 80, 88, c, 18); k.box(-40, -42, 80, 88, k.grain(k.a(deep, .5), -10, 0, 44, 40), 18); k.box(-30, 4, 60, 34, k.dark(c, .18), 8); k.box(-7, 0, 14, 14, pale, 3); k.line([[-16, -42], [0, -58], [16, -42]], k.dark(c, .3), 7); }));
    const ch = k.a(pale, .7); k.at(k.tall ? 40 : 640, k.tall ? 1000 : 430, k.tall ? .04 : -.12, k.tall ? 1.15 : 1, () => { [[0, 0, 1], [0, -112, 2], [-56, -224, 3], [56, -224, 4], [0, -336, 5]].forEach(([x, y, n]) => { k.poly([[x - 55, y - 54], [x + 54, y - 56], [x + 55, y + 55], [x - 53, y + 54]], null, ch, 6); k.text(String(n), x, y + 4, 62, ch, { rot: .06 * (n % 3 - 1) }); }); });
    // pigeon that wants the crumbs and is not in a hurry
    const px = k.spline(t, [[0, -760], [20, -650], [30, -640], [48, -560], [60, -550]]); if (!k.tall) k.at(px, 190 + 40 * k.sin(px * .01), .1, 1.3, () => { k.oval(4, 26, 30, 12, 0, k.a(sh, .45)); k.blob([[22, 0], [4, -13], [-22, -8], [-46, -7, 1], [-46, 7, 1], [-22, 8], [4, 13]], '#8E8A98'); k.line([[-20, -7], [4, -9]], deep, 3); k.line([[-20, 7], [4, 9]], deep, 3); k.circle(24 + 5 * k.osc(t, .9), 0, 8, '#5E6A78'); });
    // rope phase: open 1 = overhead, 0 = slaps the ground
    const ph = t / TP * k.TAU, open = .5 + .5 * k.sin(ph), sway = 34 * k.cos(ph), HX = k.tall ? 295 : 340, lid = (s, a) => Array.from({ length: 17 }, (_, i) => { const u = i / 16, w = Math.pow(k.sin(u * k.PI), .85); return [-HX + 2 * HX * u, 14 * k.cos(ph) + w * (sway + s * a * open)]; });
    const top = lid(-1, 205), low = lid(1, 205);
    // the third girl: nods, fakes, fakes, goes
    const E = 37.35, gy = k.keys(t, [[0, -318], [13.2, -318], [14.1, -236], [15.1, -322], [23.4, -322], [24.3, -196, 'out'], [25, -190], [26, -332], [E - 1.5, -332], [E - .9, -350], [E, -4, 'in2'], [60, -4]]), inn = t >= E, beat = inn ? 1 : 0;
    const look = k.keys(t, [[E, 0], [41, 0], [42, -70], [45.4, -70], [46.6, 70], [50, 70], [51.4, 0], [60, 0]]), gx = 4 + look, nod = inn ? 0 : 13 * k.sin(ph + .5), low1 = k.sin(ph), jump = inn ? Math.pow(k.max(0, -low1), .7) : 0;
    const tread = inn ? 0 : k.sin(ph / 2) * 7;
    const girl = (x, y, r, o) => { const { hair, topC, skin = '#E0A57F', hands, z = 0, head = 0, braids, feet = 0 } = o; k.at(x, y, r, 1.12 + .07 * z, () => {
      for (const s of [-1, 1]) { k.oval(16 + feet * s, s * 19, 21, 11, 0, '#F2EADB'); k.oval(20 + feet * s, s * 19, 12, 8, 0, '#C8504F'); }
      const sk = [[-34, -30], [-10, -60], [26, -46], [38, 0], [26, 46], [-10, 60], [-34, 30], [-42, 0]]; k.blob(sk, topC); k.blob(sk, k.grain(k.a(deep, .5), 10, -10, -36, 40)); 
      hands.forEach(([hx, hy], i) => { const s = i ? 1 : -1; k.tube([[-2, s * 40], [(hx - 2) / 2 - 4, (hy + s * 40) / 2 + s * 14], [hx, hy]], [26, 20, 14], k.light(topC, .1)); k.circle(hx + 4, hy, 11, skin); });
      k.at(head, 0, 0, 1, () => { k.oval(20, 0, 17, 21, 0, skin); k.oval(36, 0, 6, 5, 0, skin); if (braids) for (const s of [-1, 1]) { const w = 9 * k.sin(ph + s); k.tube([[-12, s * 26], [-34 - 10 * z, s * (44 + 14 * z)], [-62 - 8 * z, s * (46 + 22 * z) + w]], [20, 16, 9], hair); k.circle(-50 - 9 * z, s * (45 + 18 * z) + w * .7, 9, '#E0AE2E'); } else { k.oval(-40, 0, 20, 14, 0, hair); k.circle(-31, 0, 7, pop); }
        k.oval(-3, 0, 35, 34, 0, hair); k.oval(-3, 0, 35, 34, 0, k.grain(k.a('#000000', .5), 4, -4, -24, 34)); k.line([[26, 0], [-20, 0]], k.light(hair, .35), 3); k.line([[8, -20], [-12, -22]], k.a(pale, .3), 5); }); }); };
    // long evening shadows: straight down the yard
    const shade = (x, y, L, arm) => { k.tube([[x - 12, y + 6], [x - 10, y + L * .42]], [18, 20], sh); k.tube([[x + 14, y + 6], [x + 10, y + L * .42]], [18, 20], sh); k.blob([[x - 50, y + L * .45], [x - 26, y + L * .74], [x + 26, y + L * .74], [x + 50, y + L * .45]], sh); if (arm) k.tube([[x, y + L * .7], arm], [20, 13], sh); k.oval(x, y + L * .88, 29, 40, 0, sh); };
    const W = k.tall ? 397 : 442, L = 300; k.layer(() => { shade(-W, 0, L, [-HX, 150 + 14 * k.cos(ph)]); shade(W, 0, L, [HX, 150 + 14 * k.cos(ph)]); const z = jump * 46; shade(gx, gy + z + 6, L * .82); k.range(2, i => k.tube([[gx, gy + z + L * .74], [gx + (i ? 1 : -1) * 44, gy + z + L * (.7 + .06 * jump)]], [16, 9], sh)); }, { alpha: .5 });
    // white of the eye
    k.poly([...top, ...low.slice().reverse()], k.a(pale, .3 + .28 * k.seg(t, E, E + 1.5))); 
    k.line(low, k.a(sh, .85), 15); const dust = k.pulse(k.frac(t / TP + .25), 0, .3, .1); k.range(9, i => k.circle(-150 + i * 38, 34 + 22 * (i % 2), 5 + 9 * dust, k.a(soft, .45 * dust)));
    const rope = () => { k.line(top, k.mix('#C8504F', deep, .1), 13); k.line(top, k.a(pale, .55), 4, { dash: [14, 16] }); };
    if (open < .5) rope();
    const third = () => girl(gx, gy + tread * .3, k.PI / 2 + look * .006, { hair: '#1F1826', topC: '#D9562F', z: jump, braids: 1, head: 6 + nod * .7, feet: tread + (k.abs(k.cos(ph)) * 0), hands: inn ? [[14 + 8 * jump, -58 - 12 * jump], [14 + 8 * jump, 58 + 12 * jump]] : [[34 + nod * .4, -30], [34 + nod * .4, 30]] }); third();
    const hx = (W - HX) / 1.12, hy = 14 * k.cos(ph) / 1.12, gl = k.seg(t, E, E + .8);
    girl(-W, 0, 0, { hair: '#8A4B2A', topC: pop, head: 3 * k.sin(ph) + 5 * gl, hands: [[20, -34], [hx, hy]] }); girl(W, 0, k.PI, { hair: '#D8A55A', topC: '#E0AE2E', skin: '#F0C3A3', head: 3 * k.sin(ph) + 5 * gl, hands: [[20, -34], [hx, -hy]] });
    if (open >= .5) rope();
    k.range(6, i => { const u = k.loop(t, 17, i / 6), n = k.floor(t / 17 + i / 6); k.at(-1000 + 2000 * u, 300 * k.sin(n * 3 + i) + 140 + 60 * k.sin(u * 9 + i), t * .8 + i, 1, () => { k.blob([[-18, 4, 1], [0, -9], [20, 2, 1], [0, 11]], i % 2 ? '#C99A2E' : '#A8552E'); }); });
    k.vignette(mid, .32);
  },
};
