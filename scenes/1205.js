export default {
  uk: 'Тіні лишилося на пів людини',
  en: 'There is about half a person of shade left',
  draw(g, t, k) { // wide: hard wall, one strip of shade
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; const Y = 170, w = k.keys(t, [[0, 150], [50, 44], [60, 40]], 'lin');
    k.bg(k.mix(bg, glow, .22)); k.at(0, k.tall ? 60 : -70, 0, 1.28, () => { k.box(k.L, k.T, k.W, Y - k.T, k.mix(pale, pop, .2)); k.box(k.L, k.T, k.W, Y - k.T, k.speck(k.a(pop, .16), .15));
    k.box(k.L, k.T, k.W, -360 - k.T, k.mix(mid, pale, .25)); if (k.tall) for (const [x, y, w0, s] of [[-210, -640, 300, 6], [230, -760, 220, 9], [120, -480, 180, 5]]) k.cloud(x + s * 5 * k.sin(t * .04 + s), y, w0, k.mix(pale, mid, .12), k.mix(mid, pale, .55)); k.poly([[k.L, -360], [k.R, -360], [k.R, -340 + w * .3], [k.L, -340 + w * .3]], k.a(k.mix(pop, deep, .4), .5)); k.box(k.L, -378, k.W, 26, pale);
    k.range(5, i => { const x = -960 + i * 420; k.box(x, -270, 130, 200, k.mix(mid, pale, .5), 65); k.box(x + 62, -270, 6, 200, pale); k.box(x - 14, -74, 158, 16, pale); k.box(x - 14, -58, 158, 5 + w * .12, k.a(k.mix(pop, deep, .4), .5)); k.range(3, j => k.circle(x + 28 + j * 38, -92, 22, k.mix('#3E8E5A', pale, .1 * j))); });
    k.box(k.L, Y - 34, k.W, 34, k.mix(pop, pale, .45)); k.poly([[k.L, Y], [k.R, Y], [k.R, Y + w], [k.L, Y + w]], k.mix(mid, pale, .28)); for (let i = -9; i < 10; i++) k.line([[i * 130, Y], [i * 190, k.B]], k.a(mid, .14), 3); k.line([[k.L, Y + w], [k.R, Y + w]], k.a(pale, .9), 5);
    // everybody has to fit; feet stay on the strip
    const fy = Y + 12 + w * .28, H = 330, thin = k.seg(t, 20, 32);
    const crowd = [[-420, 1, { topC: mid, style: 'short', skin: '#8A5A3E', bulk: 1.45, hat: 'cap', hatC: deep }], [-560, 1, { topC: '#E9B62F', style: 'curly', skin: '#E0A57F', hair: '#6B3B2E' }], [-690, 1, { topC: '#7FB7A6', style: 'pony', bot: 'shorts', skin: '#F0C3A3', hair: '#B5482A' }]];
    // three walk right, one enormous man walks left; they meet at 22 s
    const go = i => T => k.spline(T, [[0, crowd[i][0] - 260 + i * 10], [20, 40 - i * 128], [24, 60 - i * 118], [38, 72 - i * 116], [44, 190 - i * 120], [60, 860 - i * 130]]);
    const big = T => k.spline(T, [[0, 760], [18, 260], [23, 205], [37, 196], [40, 196], [60, 196]]);
    const lady = T => k.spline(T, [[0, -1250], [20, -760], [30, -470], [36, -330], [40, -240], [48, 120], [60, 700]]), out = k.seg(t, 32, 36);
    { const x = big(t), d = -(x - 760); k.person(x, fy - 4, 350, { look: { topC: pale, botC: deep, style: 'bald', beard: 1, hair: '#2A1D1A', skin: '#C98B6B', bulk: 1.55, top: 'tee' }, face: k.turn(t, [[37, 0]], -1, .6), pose: 'walk', to: 'stand', u: k.seg(t, 22.2, 23), dist: d, hands: t > 37.5 ? [[-.1, -.5], [-.1, -.5]] : t > 36.9 ? undefined : [[.1, -.72 + .04 * k.osc(t, 1.6)], null], reach: t > 37.5 ? k.seg(t, 37.55, 38.2) : k.pulse(t, 22.8, 36.9, .6), gaze: [t > 37.6 ? -.8 * k.seg(t, 37.6, 38) : .2 * (1 - k.seg(t, 36.6, 37)), 0], hip: [0, 0], mouth: [-.4, 'open', k.pulse(t, 24, 36, .3) * k.clamp(.5 + 2.5 * k.sin(t * 4.7))], brow: .6 }); }
    crowd.forEach(([, f, L], i) => { const x = go(i)(t), v = go(i)(t + .1) - x, wait = 1 - k.seg(v, .5, 2.2), peek = k.pulse(t, 25 + i * 3, 30 + i * 3, .6); k.person(x, fy + 6 + i * 2, H - i * 14, { look: L, pose: 'walk', to: 'stand', u: wait, dist: x, lean: peek * .16, hands: i ? undefined : [[.14, -.66 + .04 * k.osc(t, 1.3)], null], reach: wait, mouth: [-.1, 'open', i ? 0 : k.pulse(t, 24, 36, .3) * k.clamp(.5 - 2.5 * k.sin(t * 4.7))], gaze: [.3, 0] }); });
    { k.beast(-330, fy + 14, 92, { look: { kind: 'dog', color: '#C98F5A', patch: '#F3E3C8' }, pose: 'sleep' }); k.tube([[-388, fy - 12], [k.lerp(-436, -424, thin), fy + k.lerp(4, 0, thin)], [k.lerp(-478, -412, thin), fy + k.lerp(20, -26, thin) + 3 * k.sin(t * 1.3)], [k.lerp(-506, -386, thin), fy + k.lerp(38, -38, thin)]], [15, 13, 10, 6], '#A9733F'); }
    // she brings her own shade
    const lx = lady(t), ly = k.lerp(fy + 8, 380, out), op = k.spring(t, 32.4, 1.2, 5) * k.seg(t, 32.3, 32.8), tap = k.pulse(t, 28, 32, .3);
    k.oval(lx + 14, ly + 10, k.lerp(50, 150, op), 20, 0, k.a(k.mix(mid, deep, .25), .55 * k.max(out, .3)));
    const p = k.person(lx, ly, 330, { look: { ...k.cast.hanna, topC: '#8C5AA8', style: 'bun', glasses: 0, hat: 0, skin: '#E8B48E' }, pose: 'walk', dist: lx, hands: [[.13, k.lerp(-.5, -.72, op)], undefined], mouth: k.lerp(.1, .8, out), tilt: -.06 * out }), [hx, hy] = p.hands[0];
    k.line([[hx, hy + 24], [hx + 4 * op, hy - 170 * k.max(.45, op)]], deep, 7); const uy = hy - 170 * k.max(.45, op), R = 26 + 130 * op, hh = k.lerp(96, 74, op); k.at(hx + 4, uy, .03 * k.sin(lx / 30), 1, () => { k.blob([[-R, hh, 1], [-R * .72, 14], [0, -14], [R * .72, 14], [R, hh, 1], [R * .5, hh - 14 * op], [0, hh, 1], [-R * .5, hh - 14 * op]], pop); k.blob([[-R * .4, hh - 12 * op, 1], [-R * .3, 10], [0, -14], [R * .3, 10], [R * .4, hh - 12 * op, 1], [0, hh]], pale); k.blob([[0, hh, 1], [0, -14, 1], [R * .72, 14], [R, hh, 1], [R * .5, hh - 14 * op]], k.grain(k.a(k.dark(pop, .4), .6), 0, 0, R, hh)); });
    // pigeons on the sunny side: each stands on the only shade it has; one gives up and moves in with the dog
    k.range(k.tall ? 9 : 5, i => { const px = [-250, 330, -760, 640, 60, -200, 260, -40, 330][i], py = [356, 316, 330, 372, 392, 520, 600, 690, 760][i], u = i ? 0 : k.seg(t, 46, 52, 'lin'), x = px + 60 * u + 5 * k.wob(t, i, .3) * (1 - u), y = k.lerp(py, fy + 20, u), pk = k.pulse(k.loop(t, 5 + i, i * .37), .1, .32, .08); k.oval(x + 3, y + 2, 26, 6, 0, k.a(k.mix(mid, deep, .3), .5)); k.bird(x, y, 46, { pose: 'perch', to: 'walk', u: i ? 0 : k.pulse(t, 45.9, 52.1, .3), dist: 260 * u, face: i % 2 ? -1 : 1, tilt: .7 * pk, color: i % 3 ? '#8D97A8' : '#C9CED6' }); });
    k.glow(560, -480, 500, glow, .4); });
  },
};
