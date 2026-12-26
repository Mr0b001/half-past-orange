export default {
  uk: 'Цього разу цибуля програла. Майже',
  en: 'This time the onion lost. Almost',
  draw(g, t, k) { // grandmother cuts onions in a diving mask
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg, bg2, .35), k.mix(bg, bg2, .7), bg2);
    k.range(13, i => k.range(24, j => k.box(-1200 + j * 100, -1090 + i * 100, 95, 95, k.a(k.mix(bg2, i * 7 + j * 3 & 3 ? soft : pop, .3), .16 + .14 * k.rand(i * 31 + j)), 6)));
    // window with the evening, shelf with pans
    k.box(-468, -440, 250, 330, k.mix(mid, deep, .25), 8); k.box(-452, -424, 218, 298, k.lin(0, -424, 0, -126, bg, k.mix(glow, bg2, .4))); k.clip([[-452, -424], [-234, -424], [-234, -126], [-452, -126]], () => { k.circle(-300, -170 + t * .7, 34, glow); k.glow(-300, -170, 130, glow, .6); k.range(5, i => k.box(-460 + i * 52, -190 + 34 * k.rand(i), 50, 200, k.mix(mid, bg, .15 * i))); });
    k.box(-347, -424, 9, 298, k.mix(mid, deep, .25)); k.box(-486, -118, 286, 18, k.mix(soft, mid, .4), 4);
    k.line([[210, -400], [k.R, -400]], deep, 8); [[290, 52], [410, 40], [560, 60], [700, 44], [820, 56]].forEach(([x, r], i) => k.at(x, -400, .03 * k.osc(t, 3.4 + i * .4, i * .2) + .1 * k.settle(t, 47 + i * .1, 1, 1.4, 1.2), 1, () => { k.line([[0, 0], [0, 80]], k.mix(deep, mid, .3), 11); const c = i % 2 ? k.mix(pop, deep, .2) : '#B4633C'; k.circle(0, 78 + r, r, c); k.circle(0, 78 + r, r, k.grain(k.dark(c, .4), -r * .2, 70 + r, r, 90 + r * 2)); k.circle(0, 78 + r, r * .74, null, k.a(pale, .3), 3); }));

    // he comes in to see what is for dinner
    const gx = k.keys(t, [[13, 1120], [18, 345, 'out2'], [28.5, 345], [33, 1160, 'in2'], [44, 1120], [48.5, 345, 'out2']]), cry = k.seg(t, 19.5, 22) * (1 - k.seg(t, 40, 41)), gog = t > 40, gd = 1120 - gx, /* cries and backs out of the kitchen */ mv = t < 23 ? 1 - k.seg(t, 17.2, 17.8) : t < 40 ? k.seg(t, 28.6, 29) : 1 - k.seg(t, 47.7, 48.3), hk = k.seg(t, 21.5, 23), hc = gog ? 1 : k.seg(hk, .02, .3), nod = k.pulse(t, 50, 55, .6);
    if (gx < 1100) {
      const fw = -1, sd = 0, Hz = [null, null]; Hz[sd] = !gog ? [k.lerp(.12, .15, hk), k.lerp(-.5, -.84, hk)] : [k.lerp(.16, .2, nod), k.lerp(-.47, -.62, nod)]; const p = k.person(gx, 660, 900, { look: { ...k.cast.jozef, glasses: 0, topC: '#7FA08A', style: 'ring' }, face: fw, pose: 'stand', to: 'walk', u: mv, dist: gd, amb: .16, tilt: -.1 + .22 * cry - .05 * k.abs(k.sin(t * 5)) * cry, eyes: gog ? 1 : k.lerp(1, .15, cry), brow: gog ? .5 : -.9 * cry, mouth: gog ? .9 : k.lerp(.4, -.9, cry), reach: gog ? 1 : k.min(1, hk * 1.4), gaze: [.6, .3], hands: Hz }), f = -1, [hx, hy] = p.head, r = p.headR;
      if (hc && !gog) k.at(p.palms[sd][0], p.palms[sd][1], 0, hc, () => { const qx = 0, qy = 0; k.blob([[qx - 26, qy - 26], [qx + 14, qy - 34], [qx + 30, qy + 4], [qx + 12, qy + 52, 1], [qx - 14, qy + 28], [qx - 30, qy + 40, 1]], pale); k.blob([[qx - 26, qy - 26], [qx + 14, qy - 34], [qx + 30, qy + 4], [qx + 12, qy + 52, 1], [qx - 14, qy + 28], [qx - 30, qy + 40, 1]], k.grain(k.a(mid, .5), qx, qy, qx + 30, qy + 60)); });
      if (gog) { k.tube([[hx - f * r * .98, hy - r * .18], [hx, hy - r * .16], [hx + f * r * .6, hy - r * .1]], 11, deep); k.oval(hx + f * r * .62, hy - r * .06, r * .36, r * .29, 0, deep); k.oval(hx + f * r * .64, hy - r * .06, r * .26, r * .2, 0, '#8FD3D8'); k.oval(hx + f * r * .7, hy - r * .13, r * .1, r * .05, -.4, pale); { const [qx, qy] = p.palms[0]; k.oval(qx, qy - 20, 34, 31, 0, '#C9803E'); k.oval(qx, qy - 20, 34, 31, 0, k.grain('#7A3E22', qx - 4, qy - 26, qx + 34, qy + 12)); k.blob([[qx - 7, qy - 46], [qx - 2, qy - 72, 1], [qx + 9, qy - 46]], '#C9803E'); } }
    }

    // her
    const skin = '#EFC7AD', dress = '#8A5A9E', up = k.keys(t, [[37, 0], [38.2, 1, 'back'], [44.2, 1], [45, 0, 'in2']]), sob = k.seg(t, 38.8, 40.2) * (1 - k.seg(t, 45, 46.5)), chopOn = (1 - k.seg(t, 33.5, 35)) * (1 - k.pulse(t, 17, 22, .5)) + k.seg(t, 51.5, 53), beat = k.frac(t * 1.55), chop = chopOn * (beat < .55 ? k.E.out2(beat / .55) : 1 - k.E.in((beat - .55) / .45));
    const fog = k.seg(t, 26, 35) * (1 - k.seg(t, 45, 46.4)), pool = k.seg(t, 45, 47.5), look = k.keys(t, [[17.2, 0], [17.8, 1], [22, 1], [23, 0], [48.4, 0], [49, 1], [58, .8]]), hd = k.keys(t, [[17.4, 0], [18.4, 1], [22.2, 1], [23.5, 0], [48.6, 0], [49.8, 1]]), F = 145, fy = -150 + 8 * sob * k.abs(k.sin(t * 4.2));
    k.face(-30, fy, F, { look: { ...k.cast.hanna, glasses: 0, skin, topC: dress }, view: 'front', turn: .45 * hd, tilt: .14 * (1 - hd) - .1 * sob, eyes: sob > .4 ? .3 + .15 * k.sin(t * 9) : k.blink(t), gaze: [.7 * look, .75 * (1 - look) - .3 * up], brow: sob > .2 ? -.9 : .3, mouth: sob > .3 ? -.9 : k.lerp(.45, .95, k.seg(t, 49, 50.5)), amb: .1 });
    // apron
    k.poly([[-120, 120], [60, 120], [90, 330], [-150, 330]], pale); k.poly([[-120, 120], [60, 120], [90, 330], [-150, 330]], k.grain(k.a(mid, .5), -60, 150, -190, 360)); for (const s of [-1, 1]) k.line([[-30 + s * 84, 122], [-30 + s * 70, 42]], pale, 18);
    if (sob > .02) for (const s of [-1, 1]) k.range(5, i => { const u = k.loop(t, .8, i / 5 + (s > 0 ? .1 : 0)), x = -30 + s * (52 + 34 * u) + 20 * hd, y = fy + 14 + 170 * u * u + 30 * u; k.blob([[x, y - 20, 1], [x + 9, y], [x, y + 11], [x - 9, y]], k.a('#8FD3E6', sob * k.min(1, (1 - u) * 4))); });
    // the mask
    const tl = .07 * (1 - hd), mx = -30 + 26 * hd, my = fy - 6 - 128 * up + (sob ? 0 : 0); k.at(mx, my, tl + .1 * up, [1, 1 - .16 * up], () => {
      k.tube([[-138, -6], [-112, 0]], 26, deep); k.tube([[112, 0], [138, -6]], 26, deep);
      const M = q => [[-118 * q, -40 * q], [-60, -62 * q], [60, -62 * q], [118 * q, -40 * q], [112 * q, 34 * q], [52, 58 * q], [20, 30 * q], [0, 14 * q], [-20, 30 * q], [-52, 58 * q], [-112 * q, 34 * q]];
      k.blob(M(1.05).map(([x, y]) => [x, y + 6]), null, k.dark(pop, .4), 24); const ring = M(1.05), gl = M(.86);
      g.save(); k.blob(ring, null, pop, 21); g.restore(); k.blob(gl, k.a('#9FE0E6', .2)); k.clip(gl, () => { k.blob(gl, k.a('#F4F8F4', .86 * fog)); if (pool) { const y = 40 - 46 * pool, a = 9 * k.sin(t * 3.4) * Math.exp(-(t - 47) * .12); k.poly([[-130, y + a], [0, y + 5 * k.sin(t * 5)], [130, y - a], [130, 90], [-130, 90]], k.a('#6CC3DE', .62)); k.line([[-130, y + a], [0, y + 5 * k.sin(t * 5)], [130, y - a]], pale, 4); k.range(3, i => { const u = k.loop(t, 2.2, i / 3); k.circle(-50 + i * 48, 60 - 62 * u, 5, null, k.a(pale, 1 - u), 2); }); } }, true);
      k.line([[-84, -28], [-56, -40]], k.a('#FFFFFF', .85), 9); k.line([[-88, -8], [-86, -10]], k.a('#FFFFFF', .85), 9);
      k.tube([[96, 62], [142, 40], [150, -60], [146, -176 + 6 * k.osc(t, 1.4) * chopOn]], 22, '#F0C419'); k.tube([[146, -146], [146, -178]], 24, '#D8434E');
      k.range(chopOn > .5 ? 2 : 0, i => { const u = k.loop(t, 2.6, i / 2); k.circle(150 + 16 * k.sin(u * 5 + i), -190 - 80 * u, 7 + 10 * u, null, k.a(pale, .5 * (1 - u)), 3); });
    });

    // table, board, victims
    k.box(k.L, 296, k.W, k.B, k.mix('#A9633F', mid, .35)); k.box(k.L, 288, k.W, 18, k.mix('#D99A66', soft, .3)); k.range(5, i => k.line([[k.L, 350 + i * 70 + i * i * 12], [k.R, 344 + i * 70 + i * i * 12]], k.a(deep, .2), 3));
    k.box(-262, 302, 560, 34, k.a(deep, .35), 16); k.box(-270, 268, 560, 50, '#E2B27A', 16); k.box(-270, 268, 560, 50, k.grain('#A8683C', 0, 285, 0, 330), 16); k.box(-270, 268, 560, 12, '#F0CB98', 8);
    const on = (x, y, r, sh = 1) => { k.oval(x, y - r * .86 * sh, r, r * .86 * sh, 0, '#C9803E'); k.oval(x, y - r * .86 * sh, r, r * .86 * sh, 0, k.grain('#7A3E22', x - 4, y - r, x + r, y)); for (const s of [-.55, 0, .55]) k.line([[x + s * r * .4, y - r * 1.68 * sh], [x + s * r * 1.25, y - r * .86], [x + s * r * .4, y - 3]], k.a('#7A3E22', .45), 2.5); k.blob([[x - 7, y - r * 1.6], [x + 2, y - r * 2.25, 1], [x + 8, y - r * 1.6]], '#C9803E'); };
    k.shadow(-385, 402, 80, 14); on(-420, 400, 50); on(-338, 408, 42);
    const cut = k.clamp((t < 36 ? t * .021 : .75 + k.max(0, t - 53) * .02)), n = 6 + k.floor(cut * 44); // the pile grows
    const w = 74 * (1 - cut * .62); g.save(); g.beginPath(); g.rect(-128, 100, w * 1.5, 172); g.clip(); k.oval(-70, 268, 62, 88, 0, '#F6EBD0'); k.range(4, i => k.oval(-70, 268, 52 - i * 13, 76 - i * 19, 0, null, k.mix('#C9D08A', '#F6EBD0', .2 * i), 4)); g.restore();
    k.range(n, i => { const x = 18 + 66 * (k.rand(i) - .5) * (1 + i / 60) + 84 * k.rand(i + 70), y = 266 - k.max(0, 44 - k.abs(x - 58) * .6) * k.rand(i + 9) * cut * 1.3; k.at(x, y, k.rand(i + 30) * 3, 1, () => k.box(-11, -5, 22, 10, k.pick(['#FBF4E0', '#EFE4C4', '#E3E2A8'], i), 4)); });
    // arms. The left hand holds the onion, later lifts the mask
    const S = 128, C = c => c, arm = (sx, sy, x, y, r, o) => { const c = k.cos(r), q = k.sin(r), e = [x - 1.12 * S * c, y - 1.12 * S * q], col = k.mix(k.dark(dress, .08), k.P.ambC, .1), P = [[sx, sy], [k.lerp(sx, e[0], .62), k.lerp(sy, e[1], .42)], e, [x - .5 * S * c, y - .5 * S * q], [x - .06 * S * c, y - .06 * S * q]], W = [S * .6, S * .57, S * .55, S * .5, S * .45];
      k.tube(P, W, col); k.tube(P, W, k.grain(k.dark(dress, .4), 0, 150, 0, 330)); const R = (a, b) => [x + a * S * c - b * S * q, y + a * S * q + b * S * c]; k.clip([R(-.12, -4), R(5, -4), R(5, 4), R(-.12, 4)], () => k.hand(x, y, S, { rot: r, skin, amb: .1, ...o })); k.line([R(-.13, -.22), R(-.13, .22)], k.dark(dress, .25), S * .12); };
    const go = k.seg(t, 35.4, 36.8) * (1 - k.seg(t, 45.3, 46.6)), edge = [mx - 104, my + 34 - 10 * up], L0 = k.arc([-222, 238], [edge[0] - 62, edge[1] + 104], go, 50), lr = k.lerp(-.2, -1.02, go);
    arm(-215, 100, L0[0], L0[1], lr, { curl: [k.lerp(.3, .5, go), .5, .5, .54, .58] });
    const hx = 190, hy = 196 - 48 * chop, rr = k.PI + .22 + .1 * chop;
    arm(155, 100, hx, hy, rr, { flip: 1, pose: 'grip', behind: q => k.at(q.grip[0], q.grip[1], -(-.18 - .2 * chop), 1, () => { const x = 0, y = 0; k.box(x - 44, y - 13, 86, 28, deep, 10); k.circle(x - 20, y, 4, soft); k.circle(x + 22, y, 4, soft); const b = [[x + 40, y - 14, 1], [x + 205, y - 12, 1], [x + 238, y + 14], [x + 196, y + 40], [x + 44, y + 46, 1]]; k.blob(b, k.mix(pale, '#B8C4CC', .6)); k.blob(b, k.grain(k.a('#5D6E7C', .7), x + 100, y - 4, x + 110, y + 60)); k.line([[x + 48, y - 8], [x + 200, y - 6]], pale, 4); }) });
    // lamp
    k.glow(-30, -430, 420, glow, .3); k.vignette(deep, .4);
  },
};
