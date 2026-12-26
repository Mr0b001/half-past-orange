export default {
  uk: 'Вони ще соромляться, а пальта вже танцюють',
  en: 'They are still being shy, their coats already dance',
  draw(g, t, k) { // cutaway: a dance floor above, its cloakroom below
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, G = -190, st = 1.2, R = -66, F = 412;
    k.bg(k.dark(bg, .15), k.mix(bg2, pop, .25)); k.at(0, k.tall ? -120 : 22, 0, k.tall ? 1.01 : 1, () => {
    // upstairs: lanterns and two pairs of shoes that do not dare
    k.range(9, i => { const x = -880 + i * 220, y = -420 + 30 * k.sin(i * 2.2), c = [pop, glow, '#5CC9D6'][i % 3]; k.circle(x, y, 26, c); k.glow(x, y, 130, c, .5); });
    const n = k.floor(t / st), u = t / st - n, tap = k.E.soft(k.clamp(u * 2.6)) * (1 - k.clamp((u - .86) / .14)), knock = T => k.settle(T, k.floor(T / st) * st, 1, 1.5, 1.7) + k.settle(T, k.floor(T / st) * st - st, .6, 1.5, 1.7);
    const near = k.seg(t, 9, 11) * .3 + k.seg(t, 27, 29) * .25 + k.seg(t, 51, 54) * .45, D = k.tall ? k.lerp(225, 118, near) : k.lerp(130, 54, near), H = k.tall ? 860 : 322, tp = -.42 * (1 - k.clamp(u * 9)) * 1 - .42 * k.clamp((u - .55) * 3);
    for (const s of [-1, 1]) k.shadow(s * D, G + 4, k.tall ? 120 : 52, k.tall ? 11 : 6);
    const legs = (x, f, look, o) => k.person(x, G, H, { look, face: f, amb: .15, pitch: [tp * o, 0], feet: [[.065, 0], [-.045, 0]], hands: [[.12, -.42], [-.02, -.42]] });
    legs(-D, 1, { skin: '#C98B6B', hair: deep, topC: '#3E4C86', botC: '#2A3260', shoe: '#8A4A34' }, 1); legs(D, -1, { skin: '#E8B48E', hair: '#3A2230', top: 'dress', topC: '#46A89A', legs: '#E8B48E', shoe: pop }, .8);
    // floor in section: boards, beams, a cable for the lamp
    const wood = k.mix(deep, '#8A4B3A', .5); k.box(k.L, G, k.W, 30, k.mix(wood, glow, .28)); k.range(27, i => k.box(-1300 + i * 100, G + 2, 3, 28, deep)); k.box(k.L, G + 30, k.W, 26, k.mix(deep, '#000000', .2)); k.range(14, i => { k.box(-1210 + i * 190, G + 30, 44, 34, wood, 3); k.box(-1210 + i * 190, G + 30, 44, 34, k.grain(deep, 0, G + 34, 0, G + 66), 3); });
    // the cloakroom
    const wall = k.mix(k.mix(mid, pop, .2), deep, .34); k.box(k.L, G + 62, k.W, 2000, wall); k.range(28, i => k.box(-1330 + i * 96, G + 62, 44, F - G, k.a(k.mix(wall, soft, .35), .3))); k.box(k.L, G + 62, k.W, 60, k.grain(k.a(deep, .8), 0, G + 122, 0, G + 62)); k.box(k.L, F - 34, k.W, 34, k.dark(wall, .3)); k.box(k.L, F, k.W, 1900, k.mix(deep, '#8A4B3A', .3)); k.range(5, i => k.line([[k.L, F + 24 + i * 34], [k.R, F + 24 + i * 34]], k.a(deep, .5), 3));
    const lampA = .05 * knock(t - .1) + .03 * k.osc(t, 3.6); k.at(30, G + 60, lampA, 1, () => { k.line([[0, 0], [0, 46]], deep, 4); k.beam([[-40, 74], [40, 74], [420, 610], [-420, 610]], glow, .36); k.blob([[-14, 40], [14, 40], [56, 76, 1], [-56, 76, 1]], pop); k.oval(0, 77, 54, 8, 0, k.mix(glow, pale, .4)); k.glow(0, 90, 250, glow, .6); });
    // brass rail
    k.box(-600, R - 5, 1200, 11, k.mix(glow, deep, .25), 5); k.box(-600, R - 4, 1200, 3, k.mix(glow, pale, .5)); for (const x of [-560, 560]) k.box(x - 6, G + 60, 12, R - G - 58, k.mix(glow, deep, .35));
    // one coat: hook on the rail, shoulders, hem that follows late, two sleeves with a will of their own
    const coat = (x, c, o = {}) => { const { len = 330, w = 1, a = 0, late = 0, slv = [null, null], lining = k.dark(c, .4), y = 0 } = o; k.at(x, R + y, a, 1, () => {
      k.line([[0, 34], [0, 6], [9, -5], [0, -13], [-9, -5]], k.mix(soft, pale, .3), 5); k.line([[-58 * w, 62], [0, 32], [58 * w, 62]], '#B98A62', 9, { smooth: false });
      const sleeve = s => { const S = [s * 60 * w, 68], T = slv[s < 0 ? 0 : 1], rest = [s * (80 * w) + late * 60, 246], P = T ? [k.lerp(rest[0], T[0], T[2]), k.lerp(rest[1], T[1], T[2])] : rest, d = k.hypot(P[0] - S[0], P[1] - S[1]), bend = k.max(12, k.sqrt ? 0 : (190 - d) * .55), m = [(S[0] + P[0]) / 2 + s * bend * .7, (S[1] + P[1]) / 2 + bend * .5], q = [S, m, P]; k.tube(q, [54 * w, 48 * w, 40 * w], k.dark(c, .16)); k.tube(q, [54 * w, 48 * w, 40 * w], k.grain(k.a(k.dark(c, .55), .8), S[0], S[1], P[0] + s * 26, P[1] + 40)); const r = k.atan2(P[1] - m[1], P[0] - m[0]); k.at(P[0], P[1], r, 1, () => { k.box(-6, -23 * w, 15, 46 * w, lining, 5); }); };
      const h = late * 90, b = [[-24 * w, 44, 1], [24 * w, 44, 1], [62 * w, 60], [70 * w, 96], [62 * w + h * .3, 190], [82 * w + h, len, 1], [h, len + 7], [-82 * w + h, len, 1], [-62 * w + h * .3, 190], [-70 * w, 96], [-62 * w, 60]]; const front = slv.map(q => q && q[2] > .05);
      if (!front[0]) sleeve(-1); if (!front[1]) sleeve(1); k.blob(b, c); k.blob(b, k.grain(k.a(k.dark(c, .5), .85), -10, 120, 90 * w, len + 20)); k.line([[0, 78], [h * .3, 200], [h, len]], k.dark(c, .4), 4); k.range(4, i => k.circle(-13 + h * .1 * i, 116 + i * 44, 5.5, k.mix(c, pale, .6))); for (const s of [-1, 1]) { k.blob([[s * 4, 82, 1], [s * 40 * w, 78], [s * 34 * w, 42], [s * 20 * w, 38, 1]], k.light(c, .12)); k.box(s * 42 * w - 17 + h * .4, 214, 34, 8, k.dark(c, .4), 3); }
      if (front[0]) sleeve(-1); if (front[1]) sleeve(1); }); };
    // story: jolts, a first touch, the walk along the rail, the embrace, a witness
    const wake = k.seg(t, 12, 15), join = k.seg(t, 17, 23), hug = k.seg(t, 22, 26), peek = k.pulse(t, 44, 51, .5), dance = hug * (1 - k.seg(t, 43.6, 44.2) + k.seg(t, 51.5, 53)), rest = .4 + .6 * (1 - hug);
    const beatS = k.sin((t - 25) / st * k.PI / 2), cx = 10 + 92 * beatS * dance, hop = 9 * k.abs(k.sin((t - 25) / st * k.PI)) * dance, part = k.seg(t, 19, 24) * 74, kn = knock(t), kl = knock(t - .13);
    k.range(3, i => { const s = [-1, 1, -1][i], c = ['#C99A3E', '#5A79A8', '#6B4A78'][i], x = [-300, 330, -440][i] + s * part * [1, .8, 1.25][i]; coat(x, c, { len: [290, 250, 350][i], w: [.95, .85, 1.02][i], a: .045 * knock(t - .05 * i) * s + .1 * k.settle(t, 21, s, .7, .8), late: .3 * kl * s }); });
    const xa = k.lerp(-128, cx - 74, join), xb = k.lerp(166, cx + 74, join), sw = .1 * k.sin((t - 25.2) / st * k.PI / 2) * dance, wave = 14 * k.sin(t * 4) * (1 - hug);
    coat(xb, '#E8456B', { len: 318, w: .9, a: .04 * kn * rest - sw - .05 * hug, late: .3 * kl * rest + 1.0 * k.cos((t - 25.5) / st * k.PI / 2) * dance * .5, y: 0, slv: [[k.lerp(-112, -108, hug), k.lerp(158 + wave, 74, hug), wake], [k.lerp(64, 66, hug), 236, 0]] });
    coat(xa, '#3B4F8F', { len: 352, w: 1.06, a: -.04 * kn * rest - sw + .05 * hug, late: -.3 * kl * rest + 1.0 * k.cos((t - 25.5) / st * k.PI / 2) * dance * .5, slv: [null, [k.lerp(118, 128, hug), k.lerp(176 - wave, 200, hug), wake]] });
    // dust shaken down by every tap
    k.range(22, i => { const v = u * st, x = -420 + 840 * k.rand(i + n * 3), y = G + 64 + 40 * v + 90 * v * v; k.circle(x + 6 * k.sin(t * 3 + i), y, 2.6, k.a(pale, .5 * (1 - u))); });
    // the attendant: asleep, one eye, and asleep again out of tact
    const br = k.osc(t, 4.4); k.shadow(400, F + 34, 130, 14); k.box(352, F - 96, 116, 14, wood, 5); k.box(456, F - 216, 14, 240, wood, 5); k.line([[364, F - 84], [356, F + 32]], wood, 12); k.line([[462, F - 84], [468, F + 32]], wood, 12);
    k.person(446, F + 34, 392, { look: { skin: '#D9A27C', hair: '#D5D2D0', style: 'ring', stache: 1, topC: '#7A4A5E', botC: '#3A4066', shoe: '#1E1A2C', bulk: 1.25 }, face: -1, pose: 'sit', seat: .32, amb: .12, lean: -.03, tilt: k.lerp(.42 + .03 * br, .12, peek), eyes: k.lerp(.05, 1, k.seg(peek, .45, .75)), brow: peek, mouth: k.lerp(.1, .9, k.seg(t, 46.5, 47.5)), hands: [[.05, -.44 + .004 * br], [.02, -.43 + .004 * br]] });
    });
    if (k.tall) { // phone only: the rest of the room
      const R = q => [[-330 - 60 * q, 640 + 260 * q], [330 + 60 * q, 640 + 260 * q]]; k.poly([...R(0), ...R(1).reverse()], k.mix(pop, deep, .5)); for (const q of [.16, .34, .66, .84]) k.line(R(q), k.mix(glow, deep, .3), q > .3 && q < .7 ? 22 : 11); k.poly([...R(0), ...R(1).reverse()], k.grain(k.a(deep, .8), -60, 700, 380, 960)); k.range(26, i => k.line([[-386 + i * 31, 900], [-390 + i * 31.4, 926]], k.mix(glow, deep, .35), 5)); const tp = i => 13 * k.max(0, k.sin(t * 5 + i * 2.2)); for (const i of [0, 1]) { const x = -70 + i * 120; k.shadow(x + 14, 800, 62, 10, deep, .5); k.at(x, 800, -tp(i) * .016, 1, () => { k.blob([[-26, -120, 1], [28, -120, 1], [30, -46], [78, -28], [86, 0, 1], [-28, 0, 1]], glow); k.blob([[-26, -120, 1], [28, -120, 1], [30, -46], [78, -28], [86, 0, 1], [-28, 0, 1]], k.grain('#8A5A20', 10, -70, 70, 20)); k.box(-30, -132, 62, 18, k.mix(glow, pale, .4), 6); }); }
    }
    k.vignette(deep, .5);
  },
};
