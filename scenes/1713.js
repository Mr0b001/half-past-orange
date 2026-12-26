export default {
  uk: 'Тінь навчилась ухилятись раніше за Сашка',
  en: 'His shadow learned to duck before he did',
  draw(g, t, k) { // a thin boy trains with his own shadow behind a gym
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 385, wall = k.mix(bg, '#C9714A', .42);
    k.bg(wall); k.at(k.tall ? 40 : 30, -.24 * Y, 0, 1.24, () => { const bw = 118; for (let j = -14; j < 9; j++) for (let i = -11; i < 11; i++) { const r = k.rand(i * 31 + j * 7); if (r > .55) k.box(i * bw + (j % 2 ? 59 : 0) + 3, j * 44 + 3, bw - 6, 38, k.mix(wall, r > .8 ? mid : bg2, .22), 3); }
    k.box(k.L, k.T, k.W, k.H, k.grain(k.a(deep, .28), -100, -300, -700, 500)); k.poly([[-250, k.T], [k.R, k.T], [k.R, Y], [-380, Y]], k.a(glow, .2));
    k.box(k.L, Y - 40, k.W, k.B, k.mix(bg, mid, .3)); k.box(k.L, Y - 46, k.W, 14, k.mix(mid, deep, .15)); g.fillStyle = k.speck(k.a(deep, .3), .12); g.fillRect(k.L, Y - 40, k.W, k.B);
    // left: tyre with weeds, tap and bucket
    k.at(-620, 0, 0, 1, () => { k.shadow(50, Y + 34, 130, 14); k.circle(0, Y - 60, 92, deep); k.circle(0, Y - 60, 50, k.mix(wall, deep, .45)); k.range(18, i => k.at(0, Y - 60, i / 18 * k.TAU, 1, () => k.box(80, -7, 14, 9, k.mix(deep, mid, .35), 2))); k.range(5, i => k.tube([[-22 + i * 11, Y - 6], [-32 + i * 17, Y - 90], [-66 + i * 34 + 8 * k.osc(t, 3, i * .2), Y - 176 - 30 * k.rand(i)]], [10, 7, 2], i % 2 ? '#8C9A4C' : '#74823C')); g.beginPath(); g.arc(0, Y - 60, 71, .35, k.PI - .35); g.strokeStyle = deep; g.lineWidth = 42; g.stroke(); k.circle(0, Y - 60, 92, k.grain(k.a(mid, .6), 10, Y - 60, -110, Y - 150)); });
    const jab = (T, s) => k.pulse(T, s, s + .42, .16), P = [2, 3, 3.8, 6, 6.8, 7.4, 12, 13, 13.7, 18, 21, 21.7, 24, 27, 28, 28.7], Q = [2.5, 4.3, 7.9, 14.2, 22.3, 25, 29.3]; // left and right punches
    const j1 = (T) => P.reduce((a, s) => a + jab(T, s), 0), j2 = T => Q.reduce((a, s) => a + jab(T, s), 0);
    const tired = k.seg(t, 31, 35), rest = k.pulse(t, 32, 44, 2), five = k.seg(t, 46, 47.2, 'soft') * (1 - k.seg(t, 53, 55)), smack = k.seg(t, 48.6, 49, 'in') * (1 - k.seg(t, 49.1, 49.6)), hop = (1 - tired) * 13 * k.abs(k.sin(t * 6.3));
    const pose = (T, me) => { const a = j1(T), b = j2(T), r = me ? rest : k.pulse(t, 34, 39, 1.5); const g1 = [k.lerp(me ? .19 : .13, .33, a), k.lerp(me ? -.69 : -.79, -.8, a)], g2 = [k.lerp(me ? .13 : .1, .31, b), k.lerp(me ? -.67 : -.75, -.78, b)], hi = me ? [k.lerp(.18, .3, smack), k.lerp(-.8, -.84, smack)] : [k.lerp(.18, .3, smack), k.lerp(-.8, -.84, smack)];
      return { lean: .09 + .06 * (a + b) + .42 * r, tilt: .1 + .3 * r, hip: [0, -hop / 460 * (me ? 1 : -.4) + .02 + .03 * r], feet: [[.12, -hop / 460 * .5], [-.12, -hop / 460]], hands: [k.lerp(k.lerp(g1, [.17, -.36], r), hi, five), k.lerp(g2, [.12, -.36], r)] }; };
    // the shadow: late at first, then early, then dodging, finally polite
    const lag = k.keys(t, [[0, .7], [10, .7], [17, -.05], [30, -.3]]), duck = [18, 21.4, 24, 27, 28.4].reduce((a, s) => a + k.pulse(t, s - .35, s + .55, .28), 0), sx = 172, turn = k.seg(t, 44, 45.4), H = 640;
    const shC = k.mix(wall, deep, .72), one = { skin: shC, hair: shC, style: 'mop', top: 'tee', topC: shC, bot: 'shorts', botC: shC, shoe: shC }, G = (p, c, r) => p.hands.forEach(h => k.circle(h[0], h[1], r, c));
    k.layer(() => { const ps = pose(t - lag, false); k.at(sx - 30 * turn, Y - 44, 0, [k.lerp(1, 1, turn), 1 - .2 * duck], () => { const p = k.person(60 * duck, 0, H, { look: one, face: -1, amb: 0, ...ps, lean: ps.lean - .3 * duck + .1 * k.osc(t, 2.4) * (1 - five), eyes: 1 }); G(p, shC, 42); k.oval(p.head[0], p.head[1], p.headR * 1.1, p.headR * 1.25, 0, shC); k.oval(p.head[0], p.head[1] - 40, p.headR * 1.2, p.headR * .8, 0, shC); }); k.poly([[sx - 90, Y - 60], [sx + 100, Y - 60], [-190, Y + 26], [-300, Y + 26]], k.a(shC, .85)); }, { alpha: .75 });
    const me = pose(t, true); k.shadow(-235, Y + 22, 130, 14); const X = -240 + 26 * k.sin(t * 1.3) * (1 - tired);
    const p = k.person(X, Y + 20, 500, { look: { skin: '#F0C3A3', hair: '#C58A3E', style: 'mop', top: 'tee', topC: pale, bot: 'shorts', botC: pop, shoe: '#33333F', bulk: .78 }, face: 1, amb: 0, ...me, mouth: five > .5 ? 'open' : rest > .4 ? 'o' : -.2, brow: five > .5 ? .7 : rest > .4 ? .3 : -.7, wind: .3 * k.osc(t, .5) * (1 - tired) }); G(p, '#C8504F', 33); p.hands.forEach((h, i) => { k.circle(h[0], h[1], 33, k.grain(k.a(deep, .6), h[0] + 6, h[1] - 6, h[0] - 24, h[1] + 28)); k.oval(h[0] - 4, h[1] - 25, 13, 10, -.4, '#C8504F'); });
    if (smack > .05 || (t > 49 && t < 50.6)) { const u = k.clamp((t - 48.95) / 1.2); if (u > 0 && u < 1) k.range(9, i => { const a = i / 9 * k.TAU, hx = p.hands[0][0] + 36, hy = p.hands[0][1]; k.line([[hx + k.cos(a) * (40 + 60 * u), hy + k.sin(a) * (40 + 60 * u)], [hx + k.cos(a) * (62 + 100 * u), hy + k.sin(a) * (62 + 100 * u)]], k.a(pale, 1 - u), 8, { smooth: false }); }); }
    if (rest > .1) k.range(3, i => { const u = k.loop(t, 1.2, i / 3); k.oval(p.head[0] + 16 + i * 9, p.head[1] + 26 + 280 * u * u, 4, 7, 0, k.a(pop, .8 * rest * (1 - u))); });
    // cat on the pipe judges
    k.tube([[430, k.T], [430, Y - 160], [470, Y - 120], [k.R + 40, Y - 120]], 30, k.mix(mid, deep, .3)); k.beast(548, Y - 134, 82, { look: { kind: 'cat', color: '#E2C79A' }, pose: 'loaf', face: -1, tilt: .12 * k.osc(t, 5), eyes: k.pulse(t, 45, 52, .4) > .5 ? 1 : .15 });
    });
    k.glow(-900, -420, 640, glow, .4); k.vignette(mid, .35);
  },
};
