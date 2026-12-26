export default {
  uk: 'Четверо співають погано, але це вже хор',
  en: 'Four bad singers, but it already counts as a choir',
  draw(g, t, k) { // cutaway: karaoke house
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cy = '#48D6CC', tut = k.seg(t, 38, 43), shy = k.seg(t, 27, 31), beat = t * 2.1;
    k.bg(k.dark(bg, .3), bg); k.stars({ n: 50, y1: 0 }); k.range(9, i => k.box(-1200 + i * 270, 120 - 160 * k.rand(i), 272, 1200, k.mix(bg, bg2, .35)));
    for (const [q, a] of [[34, .25], [12, 1], [4, 1]]) { const c = q === 4 ? pale : k.mix(pop, bg, .1), b = .85 + .15 * k.osc(t, 2.9); k.alpha(a * b, () => { k.circle(690, -250, 74, null, c, q); k.line([[630, -190], [660, 60], [720, 60], [750, -190]], c, q, { smooth: false }); k.line([[690, 60], [680, 160], [740, 230], [670, 320]], c, q); }); } k.glow(690, -150, 330, pop, .4);
    k.at(0, k.tall ? 30 : 42, 0, k.tall ? 1.05 : 1.1, () => {
    const wall = k.mix(deep, mid, .28); k.box(-472, -432, 944, 1500, wall, 12); k.box(-500, -452, 1000, 34, k.mix(deep, mid, .45), 8);
    const R = [[-444, -400], [16, -400], [-444, -20], [16, -20]], C = [pop, cy, '#8C6BE0', glow], rw = 428, rh = 350;
    R.forEach(([x, y], i) => k.clip(c => c.roundRect(x, y, rw, rh, 10), () => {
      const on = i === 3 ? .35 + .65 * shy : 1, c = C[i]; k.box(x, y, rw, rh, k.lin(0, y, 0, y + rh, k.mix(bg2, c, .28 * on), k.mix(bg, c, .55 * on))); k.box(x, y, rw, rh, k.grain(k.a(deep, .6), x + rw * .6, y + 100, x, y + rh)); 
      const u = k.loop(t, 3.4, i * .27); k.beam([[x + rw / 2 - 12, y], [x + rw / 2 + 12, y], [x + rw / 2 + 90 + 220 * k.sin(u * k.TAU), y + rh], [x + rw / 2 - 90 + 220 * k.sin(u * k.TAU), y + rh]], c, .5 * on); k.circle(x + rw / 2, y + 12, 16, pale);
      k.box(x, y + rh - 34, rw, 40, k.mix(deep, c, .25)); // floor and screen with a bouncing dot
      const sx = i % 2 ? x + rw - 104 : x + 14; k.box(sx, y + 90, 90, 120, deep, 8); k.box(sx + 7, y + 97, 76, 106, k.mix(c, pale, .55), 5); k.range(3, j => k.box(sx + 15, y + 130 + j * 24, 60 - j * 12, 9, k.a(deep, .5), 4)); const b = k.frac(beat / 4); k.circle(sx + 15 + 58 * b, y + 122 - 16 * k.abs(k.sin(beat * k.PI)), 7, pop);
      k.box(i % 2 ? x + 14 : x + rw - 214, y + rh - 92, 200, 34, k.mix(c, deep, .55), 14); k.box(i % 2 ? x + 14 : x + rw - 214, y + rh - 66, 200, 40, k.mix(c, deep, .45), 10);
    }));
    const G = y => y + rh - 34, bop = (s, a = 5) => a * k.abs(k.sin(beat * k.PI / 2 + s)), sing = (s, on = 1) => [k.lerp(-.3, .3, on), 'open', on * k.seg(k.sin(t * 8 + s), -.85, .05)];
    const mic = (p, r = .3) => { const [x, y] = p.palms[0]; k.at(x, y, -r, 1, () => { k.box(-3.5, -7, 7, 26, pale, 3); k.circle(0, -11, 7.5, deep); k.circle(-2, -13, 2.4, soft); }); };
    // room 1: a lady with a big heart and arm movements
    const w1 = k.osc(t, 2.6); mic(k.person(-245 + w1 * 14, G(-400), 262, { look: { skin: '#E8B48E', hair: '#D9A227', style: 'long', top: 'dress', topC: '#F2EDE2', legs: '#E8B48E', shoe: pop, bulk: 1.35 }, view: 'front', turn: .4 * w1, amb: .1, hands: [[.055, -.73], [-.3 - .04 * w1, -.86 + .12 * w1]], open: [0, 1], mouth: sing(0), eyes: .1, tilt: .1 * w1, hip: [w1 * .02, 0] }));
    // room 2: two old colleagues, one microphone
    const w2 = k.osc(t, 3.8); k.person(176 + w2 * 9, G(-400), 262, { look: { skin: '#C98B6B', hair: '#C9CED6', style: 'ring', stache: 1, topC: '#33507E', bulk: 1.25 }, view: 'front', turn: .5, amb: .1, hands: [[.24, -.78], [-.13, -.44]], mouth: sing(2), tilt: .12 * w2, lean: .04 * w2 }); mic(k.person(256 + w2 * 9, G(-400), 276, { look: { skin: '#7A4B34', hair: '#1C1820', style: 'short', glasses: 1, topC: '#F0E7D4' }, view: 'front', turn: -.5, amb: .1, hands: [[-.075, -.735], [-.27, -.76]], mouth: sing(2.3), tilt: .12 * w2, lean: .04 * w2 }));
    // room 3: a girl who jumps
    const j = k.abs(k.sin(beat * k.PI)) * 34; k.shadow(-245, G(-20) + 6, 50 - j * .5, 8); mic(k.person(-245, G(-20) - j, 236, { look: { skin: '#D9A27C', hair: '#D8506E', style: 'pony', top: 'tee', topC: '#1F2440', bot: 'shorts', botC: '#48D6CC', shoe: pale }, view: 'front', amb: .1, hands: [[.06, -.72], [-.22, -1.0 + .06 * k.osc(t, .9)]], open: [0, 1], mouth: sing(4), wind: .5 * k.osc(t, .95), feet: [[.07, j * .0006], [-.07, j * .0006]] }));
    // room 4: the shy one
    const up = shy, w4 = k.osc(t, 3.8) * tut; mic(k.person(250 + w4 * 10, G(-20) - bop(0, 4) * tut, 262, { look: { skin: '#EBC2A4', hair: '#5A3A2A', style: 'short', glasses: 1, topC: '#8794AC', botC: '#4A5266', shoe: deep }, view: 'front', turn: k.keys(t, [[0, -.5], [8, .5], [9, .5], [14, -.6], [26, 0]]), amb: .1, hands: [[k.lerp(.09, .05, up), k.lerp(-.5, -.73, up)], [k.lerp(-.04, -.28, tut), k.lerp(-.5, -.85, tut)]], open: [0, tut], mouth: sing(5, k.seg(t, 29.8, 30.3)), tilt: k.lerp(.18, -.06, up) + w4 * .1, brow: .6 }));
    // voices as ribbons; they leak through the walls and find each other
    const V = [[-215, -205, pop, 1], [250, -210, cy, 1], [-215, 170, '#B79BFF', 1], [256, 165, glow, shy]]; V.forEach(([x, y, c, a], i) => { const L = 200 + 60 * a, tx = 0, ty = -470, n = 14, p = []; for (let q = 0; q <= n; q++) { const u = q / n, fx = x + (i % 2 ? -1 : 1) * u * L, wild = 26 * k.sin(u * 13 - t * 6 + i * 2.2) * (1 - tut) + 12 * k.sin(u * 9 - t * 5) * tut, fy = y - 60 - u * 30; p.push([k.lerp(fx, k.lerp(x, tx, k.E.soft(u)) + (i - 1.5) * 16 * u, tut), k.lerp(fy, k.lerp(y - 60, ty - 60, u), tut) + wild]); } k.alpha(.85 * a, () => k.tube(p, u => (2 + 9 * u) * a, k.a(c, .9))); });
    if (tut > .9) k.range(4, i => k.alpha(k.seg(tut, .9, .96), () => k.line(Array.from({ length: 12 }, (_, q) => [(i - 1.5) * 16 + 10 * k.sin(q * .6 - t * 5), -530 - q * 60 * k.seg(tut, .9, 1)]), V[i][2], 9)));
    });
    if (k.tall) { // phone only: the rest of the room
      k.box(-540, 960, 1080, 200, k.mix(deep, mid, .5)); k.box(-540, 956, 1080, 10, k.mix(soft, mid, .3)); k.box(-92, 600, 184, 360, deep, 10); k.box(-76, 618, 152, 342, k.mix(pop, deep, .45), 6); k.box(-52, 646, 104, 150, k.mix(glow, pop, .3), 8); k.circle(52, 830, 9, glow); k.glow(0, 720, 260, glow, .4); k.beam([[-60, 956], [60, 956], [190, 1083], [-190, 1083]], glow, .3); for (const s of [-1, 1]) { k.box(s * 310 - 130, 640, 260, 190, deep, 10); k.box(s * 310 - 118, 652, 236, 166, k.mix(bg, mid, .45), 6); k.poly([[s * 310 - 60, 652], [s * 310 - 10, 652], [s * 310 - 60, 818], [s * 310 - 110, 818]], k.a(pale, .1)); k.poly([[s * 310 - 144, 612], [s * 310 + 144, 612], [s * 310 + 166, 668], [s * 310 - 166, 668]], k.mix(pop, deep, .3)); k.range(3, i => k.poly([[s * 310 - 96 + i * 96 - 24, 612], [s * 310 - 96 + i * 96 + 24, 612], [s * 310 - 96 + i * 110 + 14, 668], [s * 310 - 96 + i * 110 - 40, 668]], k.mix(pale, deep, .3))); } k.beast(250, 962, 74, { look: { kind: 'cat', color: '#D98A3A', patch: '#8A4A20' }, pose: 'loaf', face: -1, wag: k.sin(t * 1.4), amb: .25 });
    }
    k.vignette(deep, .45);
  },
};
