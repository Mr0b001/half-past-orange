export default {
  uk: 'Голова болить, а шипить чомусь таблетка',
  en: 'His head hurts, yet it’s the tablet that complains',
  draw(g, t, k) { // macro: a glass of water, a sufferer refracted behind it
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = 330, top = -330, bot = 380, drop = k.clamp((t - 2.85) / .55) ** 2, sink = k.seg(t, 3.4, 7, 'out'), left = 1 - k.seg(t, 6, 45, 'lin'), wl = -288 + 5 * k.sin(t * 2) * left, fizz = k.seg(t, 4, 9) * (left > 0 ? k.min(1, left * 3) : 0);
    k.bg(k.mix(bg2, deep, .2), k.mix(bg2, mid, .25)); 
    // kitchen lamp and cupboard, out of focus
    k.glow(560, -420, 520, glow, .5); k.line([[560, k.T], [560, -460]], deep, 6); k.blob([[520, -470, 1], [600, -470, 1], [640, -430], [730, -352, 1], [390, -352, 1], [480, -430]], pop); k.blob([[520, -470, 1], [600, -470, 1], [640, -430], [730, -352, 1], [390, -352, 1], [480, -430]], k.grain(k.dark(pop, .5), 580, -400, 420, -380)); k.oval(560, -352, 168, 15, 0, k.mix(glow, pale, .4)); k.box(-900, -500, 420, 380, k.mix(bg2, mid, .3), 10); k.line([[-690, -500], [-690, -120]], k.a(deep, .5), 5);
    // the man, his head swells with pain
    const ache = k.lerp(1, .12, k.seg(t, 20, 48)), throb = ache * (.5 + .5 * k.sin(t * 5.2)) , relief = k.seg(t, 46, 50), look = { skin: '#E0A57F', hair: '#5A2F26', style: 'mop', stache: 1, top: 'tee', topC: '#C9BBE0' };
    const man = (sx, x, y) => k.at(x, y, 0, [sx * (1 + .05 * throb), 1 + .03 * throb], () => { k.face(0, 0, 205, { look, view: 'front', turn: .15 * k.sin(t * .4), eyes: k.lerp(.2 + .55 * k.pulse(t, -2, 9, 1.4), 1, relief) * k.blink(t), brow: k.lerp(-1, .5, relief), mouth: k.lerp(-.8, .8, relief), gaze: [.1, k.keys(t, [[2.7, -.7], [3.2, .6], [46, .6], [53, -.1], [54.5, -.1], [56, .2]])], tilt: .06 * k.sin(t * .8) * ache }); });
    man(1, 0, -196); k.at(0, -190, 0, 1, () => k.range(6, i => { const a = -2.5 + i * .37, r = 300 + 40 * throb; if (k.abs(k.cos(a)) > .0) k.line([[k.cos(a) * r, 0 + k.sin(a) * r], [k.cos(a + .05) * (r + 34), k.sin(a + .05) * (r + 34)], [k.cos(a - .05) * (r + 58), k.sin(a - .05) * (r + 58)], [k.cos(a) * (r + 96), k.sin(a) * (r + 96)]], k.a('#F0708A', ache * (.35 + .6 * throb)), 9, { smooth: false }); }));
    k.box(k.L, 330, k.W, k.B, k.mix('#6B3550', bg, .45)); k.box(k.L, 330, k.W, k.B, k.grain(k.a(deep, .8), 0, 340, 60, 620)); k.box(k.L, 322, k.W, 12, k.mix('#A85A6E', bg2, .4));
    // glass
    k.at(0, 92, 0, .8, () => {
    const G = [[-W, top], [-W + 40, bot], [W - 40, bot], [W, top]], xw = y => W - 40 * (y - top) / (bot - top); k.shadow(30, bot + 14, 430, 34, deep, .6); k.at(260, bot + 26, 0, [1, .22], () => k.glow(0, 0, 420, pale, .4));
    k.poly(G, k.a(soft, .14));
    const water = [[-xw(wl), wl], [-W + 40, bot - 26], [W - 40, bot - 26], [xw(wl), wl]];
    k.clip(water, () => { k.poly(water, k.lin(0, wl, 0, bot, k.mix(mid, pop, .35), k.mix(bg2, pop, .2))); k.at(0, 0, 0, [1.12, 1.12], () => man(-1.3, 12 * k.sin(t * .7), -330)); k.poly(water, k.a(k.mix(mid, pop, .4), .22)); k.range(5, i => k.line([[-300 + i * 150, wl], [-260 + i * 130 + 30 * k.sin(t * .7 + i), bot]], k.a(pale, .1), 26));
      // tablet: flips down, then crumbles
      const R = 96 * k.max(.0, left) ** .55, tx = 40 + 60 * k.sin(sink * 4) * (1 - sink) + 8 * k.sin(t * 1.3), ty = k.lerp(wl, bot - 66, sink), tilt = .25 * k.sin(t * .9) + (1 - sink) * 2 * k.sin(sink * 5);
      if (t > 3.4 && left > 0) k.at(tx, ty, tilt * .4, 1, () => { k.glow(0, 0, 230, pale, .5 * fizz); k.oval(0, 16, R, R * .4, 0, k.mix(pale, mid, .4)); k.box(-R, 0, R * 2, 16, k.mix(pale, mid, .4)); k.oval(0, 0, R, R * .4, 0, k.mix(pale, '#FFFFFF', .7)); k.oval(0, 1, R * .84, R * .32, 0, null, k.mix(pale, mid, .22), 3); k.line([[-R * .8, R * .06], [R * .8, -R * .06]], k.mix(pale, mid, .4), 6); k.range(12, i => k.circle(k.cos(i) * R * .92, k.sin(i) * R * .37, 9 * k.rand(i + 5), pale)); });
      // bubbles: many, thinning, then one
      k.range(130, i => { const T = 1.5 + 2.2 * k.rand(i), u = k.loop(t, T, k.rand(i + 200)), born = t - u * T, live = born > 5 && k.rand(i + 400) < (1 - k.seg(born, 7, 45, 'lin')) * 1.05; if (!live) return; const r = (4 + 17 * k.rand(i + 600) ** 2) * (.5 + .6 * u), x = tx + (k.rand(i + 700) - .5) * 2 * (R * .9) * (1 + u * 1.3) + 14 * k.sin(u * 9 + i), y = k.lerp(bot - 70, wl + r, u ** .85); k.circle(x, y, r, k.a(pale, .22), k.a(pale, .85), 2.6); k.oval(x - r * .35, y - r * .35, r * .22, r * .14, -.7, '#FFFFFF'); });
      const u1 = k.seg(t, 46, 53.4, 'soft'); if (t > 45.5 && t < 53.5) { const x = 40 + 40 * k.sin(u1 * 8), y = k.lerp(bot - 60, wl + 26, u1), r = 26; k.circle(x, y, r, k.a(pale, .22), pale, 4); k.oval(x - 9, y - 9, 6, 4, -.7, '#FFFFFF'); }
    });
    // surface and spray
    k.oval(0, wl, xw(wl), 24, 0, k.a(k.mix(pop, pale, .5), .5), k.a(pale, .8), 4); k.range(46, i => { const T = .6 + .6 * k.rand(i + 50), u = k.loop(t, T, k.rand(i)), x = 40 + (k.rand(i + 80) - .5) * 420, a = fizz * (k.rand(i + 11) < .25 + .8 * left ? 1 : 0); if (a > 0) k.circle(x + 40 * (k.rand(i + 3) - .5) * u, wl - (90 + 90 * k.rand(i + 30)) * 4 * u * (1 - u) * .6, 3.6, k.a(pale, a * (1 - u * .5))); });
    const pq = (t - 53.4) / .9; if (pq > 0 && pq < 1) k.range(7, i => k.line([[78 + k.cos(-.4 - i * .4) * (30 + 60 * pq), wl + k.sin(-.4 - i * .4) * (30 + 60 * pq)], [78 + k.cos(-.4 - i * .4) * (50 + 70 * pq), wl + k.sin(-.4 - i * .4) * (50 + 70 * pq)]], k.a(glow, 1 - pq), 6));
    k.poly([[-W, top], [-W + 40, bot], [-W + 74, bot], [-W + 40, top]], k.a('#FFFFFF', .2)); k.line([[W - 60, top + 40], [W - 88, bot - 90]], k.a('#FFFFFF', .5), 12); k.line([G[0], G[1], G[2], G[3]], k.a(pale, .75), 9, { smooth: false }); k.oval(0, top, W, 30, 0, null, pale, 8); k.box(-W + 40, bot - 26, W * 2 - 80, 30, k.a(pale, .4), 10);
    // fingers let it go
    if (t < 6) { const In = k.anti(t, 0, 1.9, 0, .03), up = k.seg(t, 3.1, 5.2, 'in2'), y0 = -470 - 330 * (1 - In) - 560 * up, yy = t < 2.85 ? y0 : k.lerp(-470, wl, drop), S = 270, r = 1.95, px = .696 * S, py = .222 * S, op = k.seg(t, 2.72, 2.9);
      const pill = () => k.at(24, yy, .16 + drop * 1.1, 1, () => { k.box(-74, 0, 148, 15, k.mix(pale, mid, .4)); k.oval(0, 15, 74, 27, 0, k.mix(pale, mid, .4)); k.oval(0, 0, 74, 27, 0, k.mix(pale, '#FFFFFF', .7)); k.line([[-60, 4], [60, -4]], k.mix(pale, mid, .4), 5); }); if (t < 3.4) pill();
      if (k.tall) { const wx = 94 + 60 * up - (px * k.cos(r) + py * k.sin(r)), wy = y0 - 4 - (px * k.sin(r) - py * k.cos(r)); k.line([[wx - 400 * k.cos(r), wy - 400 * k.sin(r)], [wx - 1500 * k.cos(r), wy - 1500 * k.sin(r)]], k.mix(look.topC, bg, .12), .47 * S); }
      k.hand(94 + 60 * up - (px * k.cos(r) + py * k.sin(r)), y0 - 4 - (px * k.sin(r) - py * k.cos(r)), S, { rot: r - .1 * op, pose: ['pinch', 'open', op], skin: look.skin, sleeve: look.topC, flip: true, amb: .15 }); }
    const sp = (t - 3.4) / 1.1; if (sp > 0 && sp < 1) k.range(16, i => { const a = -k.PI * (.15 + .7 * k.rand(i + 4)), v = 200 + 260 * k.rand(i + 6); k.circle(40 + k.cos(a) * v * sp, wl + k.sin(a) * v * sp + 420 * sp * sp, 9 * (1 - sp) + 2, pale); });
    });
    k.vignette(deep, .55);
  },
};
