export default {
  uk: 'Бруно вигулює чотирнадцятий без намордника',
  en: 'Bruno walks the number 14 without a muzzle',
  draw(g, t, k) { // a dog's dream
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 290;
    const d = k.spline(t, [[0, 0], [9, 900], [12, 1080], [14, 1100], [24, 1100], [27, 1230], [36, 2250], [39, 2420], [41, 2440], [48, 2440], [51, 2600], [60, 3700]]), v = (k.spline(t, [[0, 100], [9, 100], [14, 0], [24, 0], [27, 80], [36, 110], [41, 0], [48, 0], [52, 100], [60, 120]])) / 100;
    k.bg(deep, bg, k.mix(bg2, mid, .7)); k.stars({ n: 60, y1: 0 }); const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
    k.moon(20, -372, 54);
    strip(.1, 420, (x, r) => { k.blob([[x - 160, 240], [x + 60, 20 - r * 120], [x + 330, 60], [x + 600, 240]], k.mix(bg, bg2, .7)); }); strip(.35, 300, (x, r, i) => { const h = 200 + r * 160, c = k.mix(bg2, mid, .3 + .15 * (i & 1)); k.box(x, Y - h, 250, h, c); k.poly([[x - 14, Y - h], [x + 125, Y - h - 90], [x + 264, Y - h]], k.dark(c, .3)); k.box(x, Y - h, 250, h, k.grain(k.a(deep, .7), x + 60, Y - h, x + 260, Y)); k.range(4, j => k.box(x + 36 + (j % 2) * 110, Y - h + 40 + k.floor(j / 2) * 90, 56, 60, k.rand(i * 9 + j) > .75 ? glow : k.dark(c, .4), 5)); });
    strip(.6, 520, (x, r) => { k.line([[x, Y], [x + 4, Y - 130], [x - 6, Y - 210]], k.dark(bg2, .3), 20); const crown = [[-50, -230, 66], [40, -260, 78], [70, -190, 52], [0, -310, 60]].map(([a, b, c]) => [x + a, Y + b + 3 * k.osc(t, 4, r), c]); for (const q of crown) k.circle(...q, k.mix(bg2, '#3E6E6A', .4)); k.clip(p => { for (const [cx, cy, c] of crown) { p.moveTo(cx + c, cy); p.arc(cx, cy, c, 0, k.TAU); } }, () => k.circle(x + 10, Y - 250, 150, k.grain(k.a(deep, .7), x, Y - 330, x + 40, Y - 130))); });
    k.box(k.L, Y - 10, k.W, k.B, k.mix(bg2, mid, .45)); k.box(k.L, Y - 10, k.W, k.B, k.grain(k.a(deep, .85), 0, Y + 30, 0, Y + 300)); strip(1, 190, x => k.line([[x, Y + 6], [x - 70, Y + 230]], k.a(deep, .3), 5, { smooth: false }));
    // the lamp post worth reading: world x 1390 → screen 290 at stop one
    const lx = 1100 - 1100 + 1410 - d - 30, L2 = 2440 + 330 - d; const post = (x, on) => { if (x < k.L - 200 || x > k.R + 200) return; k.box(x - 16, Y - 24, 32, 30, deep, 5); k.line([[x, Y], [x, -230]], deep, 14, { smooth: false }); k.blob([[x - 34, -230], [x, -262], [x + 34, -230], [x + 20, -176], [x - 20, -176]], glow); k.glow(x, -210, 260 + 20 * k.wob(t, 3, 5), glow, .6 * on); k.beam([[x - 20, -176], [x + 20, -176], [x + 230, Y + 40], [x - 230, Y + 40]], glow, .28 * on); k.oval(x, Y + 26, 200, 22, 0, k.a(glow, .14 * on)); };
    // tram: body hinges like a puppy
    const sniff = k.pulse(t, 13, 23, 1.2), sit = k.seg(t, 40, 42.5, 'back') * (1 - k.seg(t, 48, 50)), shake = k.pulse(t, 23, 25.6, .4) * k.sin(t * 34) * .018, X = -165 + 70 * sniff - 20 * sit, hop = v * 13 * k.abs(k.sin(d * .021)) + 84 * sit, wagP = k.sin(t * (sniff > .3 ? 17 : 9)) * (.12 + .3 * k.max(sniff, k.pulse(t, 44, 50, 1)));
    post(lx, 1); k.shadow(X - 260, Y + 34, 430, 20); k.at(X, Y - hop, .035 * k.sin(d * .021) * v + .05 * sniff - .15 * sit + shake, 1, () => {
      const body = pop, B = [[-760, -330, 1], [-60, -330], [8, -300], [26, -190], [30, -62], [0, -34], [-760, -34, 1]];
      k.at(-430, -330, wagP, 1, () => { k.line([[0, 0], [-40, -56], [20, -110]], deep, 9, { smooth: false }); k.line([[-26, -112], [66, -112]], deep, 9); }); // the pantograph wags
      k.blob(B, body); k.blob(B, k.grain(k.dark(body, .62), -200, -240, -260, 20)); k.box(-760, -128, 786, 18, pale); k.range(3, i => { k.box(-640 + i * 164, -286, 126, 116, k.mix(glow, pale, .25), 14); k.box(-640 + i * 164, -286, 126, 116, k.grain(k.a('#B5487A', .5), -600 + i * 164, -230, -540 + i * 164, -150), 14); });
      k.person(-420, -110, 210, { look: { hair: '#CFC9D6', style: 'ring', topC: mid }, eyes: 0, tilt: .3, amb: .2, hands: [[.05, -.5], [0, -.5]] }); k.box(-640 + 164, -174, 126, 50, body); k.box(-760, -128, 786, 18, pale);
      k.box(-146, -290, 158, 128, k.mix(glow, pale, .25), [10, 40, 14, 10]); k.circle(-66, -330, 30, pale); k.text('14', -66, -327, 36, deep, { weight: 800 });
      const bl = k.blink(t, 5) * (1 - .7 * sit); for (const e of [-96, -30]) { k.oval(e, -226, 17, 24 * bl + 2, 0, deep); if (bl > .4) k.circle(e + 6, -234, 6, pale); } // yes, the windscreen has eyes
      k.oval(24, -96, 22, 18, 0, deep); k.circle(18, -102, 5, soft); if (v > .5 || sit > .5) k.at(4, -58, .3, 1, () => k.oval(0, 22 + 3 * k.sin(t * 11), 13, 30, 0, '#E2606A')); k.box(-118, -64, 122, 26, k.dark(body, .3), 12); k.line([[-150, -330], [-150, -34]], '#2F77C4', 24, { smooth: false }); k.circle(-150, -52, 11, glow);
      for (const w of [-640, -520, -210, -90]) k.at(w, -26, (d + k.abs(w)) / 34, 1, () => { k.circle(0, 0, 36, deep); k.circle(0, 0, 14, soft); k.line([[-24, 0], [24, 0]], soft, 6); });
    });
    // Bruno, responsible owner, leash in his teeth
    const back = k.pulse(t, 42, 47.6, 1), pullb = k.pulse(t, 19, 23, .8), bx = 235 - 26 * pullb - 40 * back + 10 * k.wob(t, 4, .5), still = v < .06; k.shadow(bx, Y + 56, 110, 12);
    const f = k.turn(t, [[15, -1], [23.4, 1], [41.9, -1], [47.4, 1]]), wl = k.clamp(v / .22), sd = k.seg(t, 42.2, 43.1) * (1 - k.seg(t, 46.7, 47.5)), b = k.beast(bx, Y + 52, 150, { look: k.cast.bruno, pose: 'stand', to: sd > 0 ? 'sit' : 'walk', u: sd > 0 ? sd : wl, dist: d, face: f, tilt: k.lerp(-.08 * k.osc(t, 2), -.05, (f + 1) / 2), wag: k.lerp(.2 * k.sin(t * 5), .1 * k.sin(t * 8), wl), headY: 0 });
    const cr = Math.cos(.05), nx = X - 150, ny = Y - hop - 52 + 8 * sit, mx = b.head[0] + f * 48, my = b.head[1] + 14, slack = 60 + 40 * k.max(sniff, back) - 40 * v; k.line([[nx + 20, ny + 6], [(nx + mx) / 2, (ny + my) / 2 + slack * .8], [mx, my]], '#2F77C4', 9); k.circle(mx, my, 9, '#2F77C4');
    // the reward
    if (back > 0) { const bi = k.at(0, 0, 0, 1, () => {}); const u = k.seg(t, 45, 46.6, 'soft'); k.at(k.lerp(mx, X + 14, u), k.lerp(my, Y - 80, u) - 90 * k.sin(u * 3.14), u * 5, back * (1 - k.seg(t, 46.6, 46.9)), () => { k.box(-26, -8, 52, 16, pale); for (const q of [-26, 26]) for (const r of [-8, 8]) k.circle(q, r, 11, pale); }); }
    strip(1.7, 1500, x => { k.range(6, j => k.tube([[x + j * 26, k.B + 20], [x + j * 26 + 10, k.B - 70], [x + j * 30 + 26 + 8 * k.osc(t, 3), k.B - 130 - 30 * k.rand(j)]], [16, 12, 2], k.dark(bg, .4))); }); k.vignette(deep, .5);
  },
};
