export default {
  uk: 'П’ятдесят один рік, а тінь досі залицяється',
  en: 'Fifty-one years in, his shadow is still courting',
  draw(g, t, k) { // Hanna and Jozef on a bench, their shadows on the wall are faster
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wall = k.mix(bg2, pale, .25), Y = 360;
    // an arm swings round its shoulder S (length R) and is straight where the elbow changes sides
    const sw = (S, R, a, b, u) => { const po = p => [k.atan2(S[1] - p[1], p[0] - S[0]), k.hypot(p[0] - S[0], p[1] - S[1])], [p, r] = po(a), [q0, s] = po(b), q = q0 - k.TAU * k.floor((q0 - p) / k.TAU + .5), h = k.lerp(p, q, u), m = k.PI, f = x => k.abs(((x % m) + m) % m - m / 2), w = k.E.soft(k.clamp(1 - (m / 2 - f(h - .838)) / .4)), z = k.lerp(k.lerp(r, s, u), R * 1.03, w); return [S[0] + z * k.cos(h), S[1] - z * k.sin(h)]; };
    const S = (c, a, f) => k.layer(q => { f(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = c; q.fillRect(0, 0, q.canvas.width, q.canvas.height); }, { alpha: a });
    k.bg(wall); k.box(k.L, k.T, k.W, k.H, k.grain(k.a(bg, .8), 0, -400, 200, 460)); k.range(9, i => k.box(-820 + i * 200 + 60 * k.rand(i), -430 + 560 * k.rand(i + 9), 74, 28, k.a(mid, .16), 4));
    k.glow(-820, -300, 700, glow, .7); // window light, vine
    k.tube([[k.R + 20, -480], [560, -430], [360, -380], [300, -300]], [26, 18, 10, 5], k.mix(mid, deep, .4)); k.range(17, i => { const x = 300 + i * 38, y = -440 + 90 * k.rand(i) + (i < 3 ? 80 : 0); k.at(x, y, .5 * k.osc(t, 4, i * .17) * .3 + i, 1, () => k.blob([[-34, 0, 1], [0, -30], [36, 0, 1], [0, 28]], k.mix('#7E8F4A', mid, .3 + .5 * k.rand(i + 30)))); });
    k.box(k.L, Y - 30, k.W, k.B, k.mix(bg, mid, .3)); k.box(k.L, Y - 36, k.W, 12, k.mix(mid, bg, .3)); k.range(9, i => k.line([[k.L + i * 230, Y - 24], [k.L + i * 230 - 120, k.B]], k.a(deep, .16), 4));
    const Z = k.tall ? 1.02 : 1.36; k.at(k.tall ? -60 : -110, (1 - Z) * Y + (k.tall ? 0 : 20), 0, Z, () => {
    // Real couple: stiff, a bag between them. Shadows: sliding together from the very start
    const near = k.anti(t, 42.4, 46.4, .04, .03), look = k.pulse(t, 31, 38, 1), hh = k.seg(t, 46.2, 48), Hx = 170 - 128 * near, Jx = -170 + 36 * near, MX = -44, MY = Y - 196, bw = k.seg(t, 36.2, 38), bgu = k.seg(t, 38.6, 41.2), bgo = k.seg(t, 41.4, 42.6), hl = 1 - near, bL = .3 * k.pulse(t, 36.2, 39.6, .9), hL = .07 + .03 * near + bL, HS = [-.12 + .275 * k.sin(hL), -.335 - .275 * k.cos(hL)], hB = sw(HS, .335, [(Hx - 40) / 470, -236 / 470], [(Hx - 262) / 470, -236 / 470], bgu), bgx = Hx - 470 * hB[0], bgy = Y + 470 * hB[1] + 86;
    const an = (x, lean, tilt, hands, who, face) => k.person(x, Y, 470, { look: k.cast[who], pose: 'sit', seat: .3, face, lean, tilt, hands, amb: 0, eyes: who === 'hanna' ? k.blink(t, 2) : k.keys(t, [[14, 1], [16, .1], [27, .1], [28, 1]]) * k.blink(t, 5), mouth: k.lerp(.15, .9, near), seed: who === 'hanna' ? 1 : 4 });
    const bench = () => { k.box(-330, Y - 150, 620, 20, k.mix(mid, deep, .3), 5); k.box(-330, Y - 250, 620, 22, k.mix(mid, deep, .25), 5); k.box(-330, Y - 212, 620, 22, k.mix(mid, deep, .25), 5); for (const x of [-290, 240]) { k.line([[x, Y - 250], [x + 4, Y]], deep, 14); } };
    const s1 = k.seg(t, 5, 13), s2 = k.seg(t, 17, 22), s3 = k.seg(t, 24, 29), kiss = k.pulse(t, 25, 30, 1.2), OX = 250, up = -78; // shadow play
    S(k.mix(mid, deep, .3), .5, () => k.at(OX, up, 0, 1.12, () => { bench(); const sHx = Hx - 40 * s1 - 20 * s2, sJx = Jx + 56 * s1 + 30 * s2;
      an(sJx, .05 + .1 * s2 * (1 - near), .1 * s2 - .1 * kiss, s1 > .1 ? [[k.lerp(.1, .34, s1), k.lerp(-.36, -.47, s1)], undefined] : undefined, 'jozef', 1); an(sHx, .02 + .06 * s3, .28 * s3 - .1 * kiss, undefined, 'hanna', -1); }));
    bench(); const eye = .06 * k.osc(t, 7);
    const J = an(Jx, .02 + .05 * near, .2 * k.pulse(t, 15, 27.5, 1) - .22 * look + eye * .3, [[k.lerp(.1, (MX - Jx) / 470, hh), k.lerp(-.37, (MY - Y) / 470, hh)], [.09, -.38]], 'jozef', 1), H = an(Hx, .03 + .03 * near + bL, -.24 * look + .05, [t < 38.4 ? k.lerp([.1, -.38], hB, bw) : t < 43 ? sw(HS, .335, hB, [.1, -.38], bgo) : [k.lerp(.1, (Hx - MX) / 470, hh), k.lerp(-.38, (MY + 5 - Y) / 470, hh)], [.13, -.38]], 'hanna', -1);
    // handbag between them moves to the other side
    k.at(bgx, bgy - 88, .16 * k.sin(k.TAU * bgu) + k.settle(t, 41.2, .08), 1, () => k.at(0, 88, 0, 1, () => { k.line([[-24, -58], [0, -92], [24, -58]], deep, 7); k.box(-42, -62, 84, 62, '#7B4A5C', [8, 8, 18, 18]); k.box(-42, -62, 84, 62, k.grain(k.a(deep, .7), -20, -60, 60, 10), [8, 8, 18, 18]); k.circle(0, -54, 6, glow); })); if (bw > .97 && bgo < .05) k.oval(...H.palms[0], 13, 9, .2, H && '#F0C9B0');
    // sparrow crumbs
    const sp = k.keys(t, [[0, 0], [2, 26], [6, 26], [7, 60], [20, 60], [21, 30], [34, 30], [35, 70], [60, 70]]), fly = k.seg(t, 46, 49, 'in2'); k.bird(-360 + sp + fly * -700, Y + 72 - fly * 560, 50, { pose: fly > 0 ? 'fly' : 'walk', dist: sp, face: fly > 0 ? -1 : 1, color: '#8A6A52', tilt: .5 * (k.sin(t * 5) > .5 && !fly) });
    });
    k.vignette(mid, .32);
  },
};
