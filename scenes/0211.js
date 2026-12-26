const R = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export default {
  uk: 'Униз, униз, униз і знову третій поверх',
  en: 'Down, down, down, and it is the third floor again',
  draw(g, t, k) { // stairs that close on themselves; from above
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, s = 118, h = s / 7, dirs = [[1, 0, 5], [0, 1, 4], [-1, 0, 3], [0, -1, 2]];
    k.bg(k.mix(bg, deep, .3)); // floor of the well, far below, tiled
    for (let i = -11; i < 12; i++) for (let j = -11; j < 12; j++) if ((i + j) & 1) { const c = k.iso(i * 120, j * 120); if (k.abs(c[0]) < k.R + 120 && k.abs(c[1]) < k.B + 80) k.poly([c, k.iso(i * 120 + 120, j * 120), k.iso(i * 120 + 120, j * 120 + 120), k.iso(i * 120, j * 120 + 120)], k.a(bg2, .55)); }
    const sc = k.tall ? 1 : 1.12; k.at(0, k.tall ? -30 : 6, 0, sc, () => {
      const P = []; let X = 0, Y = 0; for (const [a, b, n] of dirs) for (let i = 0; i < n; i++) { P.push([X, Y, a, b]); const q = k.iso(a * s, b * s, h); X += q[0]; Y += q[1]; }
      const N = P.length, cx = P.reduce((a, p) => a + p[0], 0) / N, cy = P.reduce((a, p) => a + p[1], 0) / N; P.forEach(p => { p[0] -= cx; p[1] -= cy - 20; });
      const I = k.iso, top = i => { const [x, y] = P[(i % N + N) % N]; return [x, y]; }, at = u => { const i = k.floor(u), f = u - i, a = top(i), b = top(i + 1), q = k.seg(f, .12, .88, 'soft'); return [k.lerp(a[0], b[0], q), k.lerp(a[1], b[1], q) - 16 * k.sin(q * 3.14), P[(i % N + N) % N][2] || -P[(i % N + N) % N][3]]; };
      // two walkers: A goes down, B goes up, they meet on each lap
      const adv = k.keys(t, [[0, 0], [16, 5.5, 'lin'], [22.5, 5.5], [39, 12.5, 'lin'], [46, 12.5], [60, 18.4, 'lin']]), uA = 20.5 - adv, uB = 9.5 + adv, meet1 = k.pulse(t, 16, 22.5, .5), meet2 = k.pulse(t, 39, 46, .5), swap = k.seg(t, 18, 20.4) - k.seg(t, 41, 43.4), pa = at(uA), pb = at(uB);
      const lit = (x, y) => { const f = q => Math.exp(-(((x - q[0]) ** 2 + ((y - q[1]) * 1.5) ** 2) / 30000)); return k.min(1, f(pa) + f(pb)); };
      const items = P.map((p, i) => ({ y: p[1], f: () => {
        const [x, y] = p, L = lit(x, y), D = 128, c = k.mix(k.mix(mid, soft, .25 + .2 * (i & 1)), glow, .55 * L), q = (a, b, z) => { const v = I(a * s / 2, b * s / 2, z); return [x + v[0], y + v[1]]; }, lf = k.mix(bg2, mid, .35 + .3 * L), rt = k.mix(bg2, deep, .3 - .2 * L);
        k.poly([q(-1, 1, 0), q(1, 1, 0), q(1, 1, -D), q(-1, 1, -D)], lf); k.poly([q(1, -1, 0), q(1, 1, 0), q(1, 1, -D), q(1, -1, -D)], rt); if (i > 3 && i < 13) k.poly([q(-1, 1, -30), q(1, 1, -30), q(1, -1, -30), q(1, -1, -D), q(1, 1, -D), q(-1, 1, -D)], k.grain(k.a(deep, .95), x, y + 25, x, y + D + 10)); k.poly([q(-1, -1, 0), q(1, -1, 0), q(1, 1, 0), q(-1, 1, 0)], c);
        k.poly([q(-.62, -.62, 0), q(.62, -.62, 0), q(.62, .62, 0), q(-.62, .62, 0)], k.mix('#B5487A', bg2, .4 - .3 * L)); // runner
        if (i === 5) { const v = q(-.05, -1.02, 0); k.line([q(-1, -1, 0), q(-1, -1, 60)], soft, 5); k.line([q(1, -1, 0), q(1, -1, 60)], soft, 5); }
        if (i === 11) { const c0 = q(0, 0, 0); k.beast(c0[0], c0[1] + 12, 40, { look: { kind: 'cat', color: '#8E8AA8' }, pose: 'sleep', tilt: 0 }); }
      } }));
      const man = (u, q, other, look, dir, sw) => { const [x, y] = q, m = k.max(meet1, meet2), S = i => (top(i + 1)[0] > top(i)[0] ? 1 : -1), i0 = k.floor(u + .5), f = k.lerp(dir * k.lerp(S(i0 - 1), S(i0), k.seg(u - i0, -.14, .14)), -dir, k.seg(m, .1, .8)), side = m * 36 * dir; items.push({ y: y + 24, f: () => { const H = 218, bow = k.pulse(t, 17, 18.2, .4) + k.pulse(t, 40, 41, .4) + k.pulse(t, 21, 22.2, .4), reach = k.pulse(t, 17.6, 20.8, .7) + k.pulse(t, 40.6, 43.8, .7); k.shadow(x + side, y + 4, 34, 13); const p = k.person(x + side, y + 6, H, { look, face: f, pose: 'walk', to: 'stand', u: k.seg(m, 0, .8), dist: adv * 105, amb: .1, lean: .2 * bow, tilt: .3 * bow, eyes: .7, hands: [[k.lerp(.17, .3, reach), -.56], undefined], seed: dir }); const z = dir > 0 ? k.clamp(swap) : k.clamp(swap); cand.push([p.hands[0], dir]); } }); }, cand = [];
      const lA = { skin: '#E0A57F', hair: '#CFC9D6', style: 'ring', stache: 1, top: 'coat', topC: '#6F8FC4', botC: '#6F8FC4', shoe: '#B5487A' }, lB = { ...lA, topC: '#C4788E', botC: '#C4788E', shoe: '#4A6A9E' };
      // the door in the middle of the well, always number three; it stands behind whoever walks the near stairs
      const op = k.pulse(t, 25, 35, 1.4), dx = -36, dy = 62; items.push({ y: dy - 30, f: () => k.poly([I(-70, -70), I(70, -70), I(70, 70), I(-70, 70)].map(([a, b]) => [a + dx, b + dy]), k.mix(bg2, mid, .4)) }, { y: dy, f: () => { k.box(dx - 42, dy - 132, 84, 138, k.dark(mid, .3), 4); k.box(dx - 33, dy - 123, 66, 129, k.mix(deep, glow, op)); if (op > 0) { k.glow(dx, dy - 60, 170, glow, .5 * op); k.clip([[dx - 33, dy - 123], [dx + 33, dy - 123], [dx + 33, dy + 6], [dx - 33, dy + 6]], () => k.person(dx + 60 - 54 * op, dy + 6, 124, { look: { ...lA, topC: '#8FB38A', botC: '#8FB38A' }, face: -1, amb: .1, mouth: 'o', hands: [[.16, -.6], undefined] })); }
      k.poly([[dx - 33, dy - 123], [dx - 33 + 66 * (1 - op * .8), dy - 123 - 12 * op], [dx - 33 + 66 * (1 - op * .8), dy + 6 + 16 * op], [dx - 33, dy + 6]], k.mix('#7A4A6A', mid, .3)); k.at(dx - 33 + 33 * (1 - op * .8), dy - 86, 0, [1 - op * .75, 1], () => k.text('3', 0, 0, 42, pale, { weight: 800 }));
      } });
      man(uA, pa, pb, lA, -1); man(uB, pb, pa, lB, 1); items.sort((a, b) => a.y - b.y).forEach(o => o.f());
      // candles: a blue one and a pink one, exchanged at every meeting
      const hA = cand.find(c => c[1] < 0)[0], hB = cand.find(c => c[1] > 0)[0]; [[hA, hB, '#A8D4E6'], [hB, hA, '#F2B8A0']].forEach(([a, b, c], i) => { const x = k.lerp(a[0], b[0], swap), y = k.lerp(a[1], b[1], swap) - (i ? 10 : -6) * k.sin(swap * 3.14); k.box(x - 9, y - 2, 18, 6, soft, 3); k.box(x - 5, y - 24, 10, 24, c, 2); k.blob([[x - 5, y - 26], [x + 2 * k.wob(t, i, 6), y - 44 - 4 * k.wob(t, i + 4, 5), 1], [x + 5, y - 26]], '#FFE2A8'); k.glow(x, y - 30, 200, glow, .75); });
    });
    k.vignette(deep, .7);
  },
};
