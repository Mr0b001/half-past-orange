export default {
  pops: [12.74, 14.64, 19.1, 30.24, 42.16, 54.11], // eyelids only
  uk: 'Холодного боку вистачає на одну думку',
  en: 'The cold side lasts exactly one thought',
  draw(g, t, k) { // what a pillow sees
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, ice = k.mix('#7FC8E8', bg2, .35);
    // the pillow turns over twice: v = 0 face up, height of the world seen through the turn
    const fl = [[24.6, 27], [49.4, 51.6]], sq = fl.reduce((s, [a, b]) => { const u = k.clamp((t - a) / (b - a)); return s * (u > 0 && u < 1 ? k.abs(k.cos(k.E.soft(u) * k.PI)) : 1); }, 1), side = t < 25.8 ? 0 : t < 50.5 ? 1 : 2, cold = side === 1 ? 1 - k.seg(t, 30, 44) : side === 2 ? 1 - k.seg(t, 53, 62) : 0;
    k.bg(k.dark(k.mix(k.mix(pale, bg2, .6), ice, k.seg(t, 24.8, 26.8)), .45)); g.fillStyle = k.speck(k.a(pale, .2), .12); g.fillRect(k.L, k.T, k.W, k.H);
    const dir = side === 1 ? -1 : 1, L = { skin: '#D9A27C', hair: '#4A2E22', style: 'short', topC: '#8FB0A8' };
    k.at(0, 0, .12 * (1 - sq) * dir, [1, k.max(.012, sq)], () => {
      // the ceiling: lamp, a square of moon from the window
      k.box(k.L - 200, k.T * 1.1, k.W + 400, k.H * 1.1, k.lin(0, k.T, 0, k.B, bg, k.mix(bg2, mid, .3))); k.poly([[180, -520], [560, -470], [470, -110], [140, -170]], k.a(soft, .22)); k.poly([[180, -520], [560, -470], [470, -110], [140, -170]].map(([x, y]) => [x * .86 + 40, y * .9 - 30]), k.a(pale, .1)); k.line([[360, -496], [306, -140]], k.mix(bg2, mid, .4), 14);
      const sw = .03 * k.osc(t, 6); k.at(-190, -230, sw, 1, () => { k.circle(0, 0, 140, k.a(deep, .3)); k.circle(-10, -12, 128, k.mix(pop, bg2, .45)); k.circle(-10, -12, 128, k.grain(k.a(deep, .8), -40, -40, 90, 90)); k.circle(-10, -12, 74, k.mix(bg, pale, .25)); k.circle(-10, -12, 30, k.mix(pale, bg2, .3)); });
      // the head: comes down like the moon, but warmer
      const key = [[0, 0], [1.8, 0], [5, 1, 'in2'], [5.5, .965], [20.6, .985], [21, 1], [23.4, .3], [28.4, .3], [31.2, 1, 'in2'], [31.7, .965], [45.4, .985], [45.9, 1], [48.2, .3], [52.4, .3], [55, 1, 'in2'], [55.5, .97], [60, .975]], d = k.keys(t, key), near = k.clamp((d - .72) / .28), e2 = k.clamp(d / 1), r = 190 * (700 / 190) ** e2 * (1 + .006 * k.osc(t, 4.2) * near);
      const wig = .05 * k.pulse(t, 9, 11.5, .5) - .07 * k.pulse(t, 14, 17, .6) + .05 * k.pulse(t, 38, 41, .8), tilt = dir * (.06 + .38 * near) + wig, cx = k.lerp(40 * dir, -170 * dir, near) + 300 * wig * near, cy = k.lerp(20, -110, near) - 40 * (1 - e2);
      const sleep = side === 0 ? k.keys(t, [[2.5, .75], [4.4, .2], [5, 0], [12.6, 0], [13, .45], [14, .4], [15, 0], [19, 0], [19.4, .8], [22, .6]]) : side === 1 ? k.keys(t, [[28, .5], [30.6, 0], [42, 0], [42.6, .7], [44, .7], [45, .9], [48, .6]]) : k.keys(t, [[52, .4], [54, 0]]), md = side === 0 ? k.keys(t, [[0, .1], [5, -.1], [18, -.35], [24, -.6]]) : side === 1 ? k.keys(t, [[29, -.4], [32, .9], [39, .5], [43, -.4], [47, -.7]]) : k.keys(t, [[51, -.4], [55.8, 1]]);
      { k.circle(cx, cy + r * .1, r * 1.5, k.rad(cx, cy, r * .8, r * 1.5, k.a(deep, .5), k.a(deep, 0))); k.at(cx, cy, 0, 1, () => k.face(0, 0, r, { view: 'front', turn: .75 * dir * near + .1 * dir, tilt, amb: k.lerp(.42, .5, near), bust: near < .5, look: L, eyes: sleep, gaze: [0, .5], mouth: md, brow: side === 0 && t < 19 ? -.02 : k.lerp(-.02, -.7, k.seg(sleep, .2, .7)) })); }
      // the cheek flattens on us: warm where it touches, dark along the rim where it leaves the cloth
      if (near > 0) { const px = 60 * dir + 160 * wig, br = 1 + .03 * k.osc(t, 4.2); k.circle(px, 130, 420 * br, k.rad(px, 130, 0, 420 * br, k.a('#F2A48C', .42 * near), [.6, k.a('#F2A48C', .24 * near)], k.a('#F2A48C', 0))); }
      // breath on the cloth
      if (near > .9) { const u = k.loop(t, 4.2, .1), a = .3 * k.sin(k.min(1, u * 2) * k.PI); k.glow(330 * dir, 330, 260, side === 1 ? '#E9F4F6' : pale, a); }
      // frost of the cold side slowly gives up
      if (cold > 0) { k.box(k.L - 200, k.T * 1.1, k.W + 400, k.H * 1.1, k.a(ice, .22 * cold)); k.range(26, i => { const a = i / 26 * k.TAU + .1, R = 440 + 70 * k.rand(i), w = k.max(1, (k.W / 1000) ** .8), hh = k.max(1, k.H / 1000), x = R * k.cos(a) * w, y = R * k.sin(a) * hh; k.at(x, y, a, .7 + .7 * k.rand(i + 9), () => k.range(6, j => k.at(0, 0, j * k.PI / 3, cold, () => { k.line([[0, 0], [46, 0]], k.a('#E9F6FA', .7 * cold), 4); for (const q of [-1, 1]) k.line([[26, 0], [38, q * 12]], k.a('#E9F6FA', .7 * cold), 3); }))); }); }
      // our own rim: lace, seams
      k.range(14, i => { const y = k.lerp(k.T, k.B, (i + .5) / 14), w = k.H / 14 * .62; for (const s of [-1, 1]) k.circle(s * k.R + s * 6, y, w, k.mix(side === 1 ? ice : pale, bg2, side === 1 ? .1 : .32)); });
      const n = 30; k.range(n, i => { const x = k.lerp(k.L, k.R, (i + .5) / n), w = k.W / n * .62; for (const s of [-1, 1]) k.circle(x, s * k.B + s * 6, w, k.mix(side === 1 ? ice : pale, bg2, side === 1 ? .1 : .32)); });
    });
    // hands: take us by the corners, turn, let go
    for (const [a, b] of fl) { const inn = k.seg(t, a - 2.1, a - .4), o = k.seg(t, b + .2, b + 1.7), grip = k.seg(t, a - .5, a - .15) * (1 - k.seg(t, b, b + .3)); if (inn > 0 && o < 1) for (const s of [-1, 1]) { const u = inn * (1 - o), lift = t > a && t < b ? k.sin((t - a) / (b - a) * k.PI) : 0, x = s * k.lerp(k.R + 480, k.R + (k.tall ? 25 : -50), u), y = k.lerp(420, 10, u) - s * 60 * lift, rot = (s > 0 ? k.PI : 0) + s * k.lerp(.5, .08, u) + .55 * k.sin(k.clamp((t - a) / (b - a)) * k.TAU); k.hand(x, y, k.tall ? 235 : 340, { skin: L.skin, sleeve: '#8FB0A8', amb: .38, rot, flip: s > 0, curl: [k.lerp(.1, .5, grip), k.lerp(.12, .52, grip), k.lerp(.14, .56, grip), k.lerp(.2, .6, grip), k.lerp(.25, .66, grip)] }); } }
    k.vignette(deep, .62);
  },
};
