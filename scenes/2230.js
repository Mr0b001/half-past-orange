export default {
  uk: 'Сорок вісім хвилин на світі, час і поспати',
  en: 'Forty-eight minutes in the world is plenty for one day',
  draw(g, t, k) { // the newborn on Vika's chest
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, br = k.osc(t, 5.2), bb = k.osc(t, 1.9), v = { ...k.cast.vika, belly: 0, top: 'tee', topC: '#A9C4DE' };
    k.bg(k.mix(bg, bg2, .25), k.mix(bg2, bg, .3)); k.at(k.tall ? -95 : 0, 0, 0, k.tall ? .8 : 1, () => { k.range(6, i => k.box(-1190 + i * 420, k.T, 210, k.H, k.a(mid, .1)));
    // window with one star that behaves itself, and the ward clock
    k.box(150, -440, 330, 270, k.mix(mid, soft, .35), 8); k.box(164, -426, 302, 242, k.lin(0, -430, 0, -180, deep, k.mix(bg, mid, .3)), 4); k.clip([[164, -426], [466, -426], [466, -184], [164, -184]], () => { k.range(9, i => k.circle(180 + 270 * k.rand(i), -410 + 130 * k.rand(i + 20), 2.4, k.a(pale, .5 + .4 * k.osc(t, 3, i * .2)))); k.moon(400, -350, 26); k.range(8, i => k.box(160 + i * 42, -230 - 30 * k.rand(i), 43, 100, k.mix(bg, deep, .4))); }); k.box(311, -426, 9, 242, k.mix(mid, soft, .35)); k.clock(60, -345, 58, { face: k.mix(pale, glow, .15), rim: k.mix(mid, soft, .3) });
    k.glow(-560, -300, 480, glow, .5);
    // pillow and Vika
    k.blob([[-900, -330], [-560, -400], [-150, -330], [-60, -60], [-140, 240], [-560, 330], [-960, 250]], k.mix(pale, soft, .3)); k.blob([[-900, -330], [-560, -400], [-150, -330], [-60, -60], [-140, 240], [-560, 330], [-960, 250]], k.grain(k.a(mid, .8), -420, -160, -160, 330)); k.line([[-160, -300], [-260, -120], [-240, 60]], k.a(mid, .35), 7);
    const ARM = (S, E, W, w, col, s, o) => { const a = k.atan2(W[1] - E[1], W[0] - E[0]), P = [S, k.lerp(S, E, .7), k.lerp(k.lerp(S, W, .5), E, .92), k.lerp(E, W, .3), W], Z = [1.12, 1, .96, .86, .74].map(q => q * w); k.tube(P, Z, col); k.tube(P, Z, k.grain(k.a(k.dark(col, .45), .8), E[0], E[1] - w * .2, E[0] + w * .2, E[1] + w * .6)); k.at(W[0], W[1], a + (o.r || 0), 1, () => k.clip([[-.07 * s, -2 * s], [2 * s, -2 * s], [2 * s, 2 * s], [-.07 * s, 2 * s]], () => k.hand(0, 0, s, o))); const n = [-k.sin(a) * w * .36, k.cos(a) * w * .36]; k.line([[W[0] - n[0], W[1] - n[1]], [W[0] + n[0], W[1] + n[1]]], k.dark(col, .2), s * .13); };
    const awe = k.seg(t, 32, 35), sniff = k.pulse(t, 37, 40, .6);
    k.at(0, 5 * br, 0, 1, () => {
      k.face(-300, -120, 158, { look: v, view: 'side', amb: .14, tilt: .42 + .03 * k.osc(t, 7) + .05 * awe, eyes: k.keys(t, [[0, .55], [9, .5], [11, 0], [13, 0], [14.6, .7], [37, .7], [38, .1], [40, .1], [41.5, .6]]) * k.blink(t, 1), gaze: [.8, 1], mouth: k.lerp(.5, 1, awe), brow: .3 + .6 * k.max(k.pulse(t, 15, 22, 1), awe) });
      // gown and blanket hill
      const hill = [[-760, 420], [-430, 170], [-170, 150], [150, 230], [520, 330], [980, 400], [1300, 1700, 1], [-1200, 1700, 1]]; k.blob(hill, '#A9C4DE'); k.blob(hill, k.grain(k.a(k.mix('#A9C4DE', deep, .6), .8), 0, 260, 60, 620));
      // the bundle breathes at his own speed
      const yawn = k.pulse(t, 15, 21, 1.3), frown = k.pulse(t, 11.5, 15.5, .8), hic = k.sin(k.PI * k.clamp((t - 47) / .35)) + k.sin(k.PI * k.clamp((t - 50.2) / .35)) * .7, sk = '#E9A590', sd = '#C9706A';
      const BY = 120 + 3 * bb - 10 * hic, BR = .34 + .02 * bb; k.at(130, BY, BR, 1, () => {
        const w = [[-150, -130], [40, -190], [330, -130], [470, 40], [430, 200], [150, 260], [-120, 190], [-200, 30]]; k.blob(w, k.mix(pale, glow, .2)); k.blob(w, k.grain(k.a(mid, .7), 60, -20, 180, 290)); k.line([[-90, 176], [60, 90], [200, 60], [440, 96]], k.a(mid, .5), 6); k.line([[-60, -150], [90, -70], [260, -80], [420, -30]], k.a(mid, .35), 5); k.range(3, i => k.line([[150 + i * 90, -168 + i * 18], [190 + i * 90, 246 - i * 26]], k.a(pop, .25), 9));
        // head: a warm planet with a wisp
        k.at(-40, 0, -.12 - .1 * yawn, 1, () => {
          const hd = [[0, -140], [78, -118], [122, -50], [126, 30], [112, 88], [58, 128], [10, 134], [-46, 124], [-104, 84], [-124, 20], [-120, -56], [-74, -120]]; k.blob(hd.map(([a, b]) => [a * 1.05 + 5, b * 1.04 + 7]), k.a(mid, .35)); k.blob(hd, sk); k.blob(hd, k.grain(k.a(sd, .8), -20, -20, 90, 150));
          k.oval(-118, 26, 19, 30, .12, k.mix(sk, sd, .35)); k.line([[-126, 10], [-112, 18], [-114, 36], [-122, 42]], k.a(sd, .9), 5); // ear
          k.clip(hd, () => { k.blob([[-140, -30], [-104, -58], [-70, -82], [-34, -74], [4, -92], [44, -78], [92, -84], [140, -40], [140, -170], [-140, -170]], k.a('#4B2A1E', .5)); k.range(26, i => { const a = -1.15 + 2.3 * i / 25, R = 112 + 14 * k.rand(i), r2 = R - 34 - 16 * k.rand(i + 9); k.line([[k.sin(a) * R, -k.cos(a) * R], [k.sin(a + .1) * (r2 + 14), -k.cos(a + .1) * (r2 + 14)], [k.sin(a + .26) * r2, -k.cos(a + .26) * r2]], k.a('#3A1F18', .6), 4.5); }); }, true);
          k.tube([[-6, -132], [10, -166], [40 + 5 * k.osc(t, 3), -168], [48 + 6 * k.osc(t, 3), -148]], [17, 13, 9, 2], '#4B2A1E'); k.tube([[-26, -128], [-24, -158], [-4 + 4 * k.osc(t, 3.4), -172]], [14, 10, 2], '#4B2A1E'); // the wisp
          for (const s of [-1, 1]) { const X = 16 + s * 54; k.circle(X + s * 12, 46, 30, k.a('#F0606A', .3)); const q = yawn * 10 + frown * 6; k.line([[X - 27, 10 - q * .3], [X, 22 - q], [X + 27, 10 - q * .3]], '#5A2A2E', 7); k.line([[X - 18, 12], [X - 24, 20]], '#5A2A2E', 4); k.line([[X + 18, 12], [X + 25, 20]], '#5A2A2E', 4); k.line([[X - 22, -26 + frown * 12 * (s > 0 ? 1 : 0) - yawn * 12], [X, -34 - 10 * yawn], [X + 22, -26 + frown * 12 * (s < 0 ? 1 : 0) - yawn * 12]], k.a('#8A4A42', .6), 5); }
          if (frown > .1) k.line([[12, -22], [15, -8]], k.a(sd, frown), 5); k.blob([[6, 34], [16, 26], [27, 34], [16, 42]], sd);
          const my = 70; if (yawn > .05) { k.oval(16, my + 8 * yawn, 14 + 18 * yawn, 6 + 30 * yawn, 0, '#7A2436'); k.oval(16, my + 26 * yawn, 11 + 10 * yawn, 12 * yawn, 0, '#E07A80'); } else { const su = 3 * k.max(0, k.sin(t * 7)) * (k.sin(t * .7) > 0 ? 1 : 0); k.blob([[-6 + su, my], [8, my - 7], [16, my - 3], [24, my - 7], [38 - su, my], [16, my + 12 + su]], '#C94F5C'); }
        });
        const lip = [[-196, 60], [-176, -80], [-70, -176], [40, -196], [50, -170], [-56, -146], [-142, -64], [-160, 50], [-110, 150], [-10, 176], [-20, 206], [-150, 172]]; k.blob(lip, k.mix(pale, glow, .3)); k.blob(lip, k.grain(k.a(mid, .5), -140, 0, -60, 220)); // the blanket turned back around his face
        // small arm: searches, then finds
        const look = k.pulse(t, 23, 33.4, 1), wave = k.sin(t * 2.6) * 26 * look, fin = k.seg(t, 32.6, 34), hx = k.lerp(120 + wave, 196, fin), hy = k.lerp(k.lerp(110, 36, k.seg(t, 22, 25)) - 14 * k.sin(t * 3.7) * look, 18, fin); k.tube([[70, 190], [70 + (hx - 70) * .3, 168], [hx - 4, hy + 34]], [74, 62, 44], k.mix(pale, pop, .16)); k.circle(hx, hy, 34, sk); const cl = k.lerp(.25 + .5 * k.max(0, k.sin(t * 2)), 1, fin); 
        const F = k.seg(t, 27, 32.6, 'soft'), c0 = k.cos(BR), s0 = k.sin(BR), fx = hx + 30, fy = hy - 4, tip = [130 + fx * c0 - fy * s0, BY + fx * s0 + fy * c0], ha = k.lerp(-.5, -1.02, F), W = [k.lerp(236, tip[0] - 158 * k.cos(ha), F), k.lerp(404, tip[1] - 158 * k.sin(ha), F) - 30 * k.sin(F * k.PI) + 2 * br], E = [k.lerp(-10, -30, F), k.lerp(462, 440, F)]; // her own arm: from the shoulder, over the blanket, round the bundle
        k.at(0, 0, -BR, 1, () => k.at(-130, -BY, 0, 1, () => { const col = '#A9C4DE', Sh = [-420, 222]; k.tube([k.lerp(Sh, E, .3), k.lerp(Sh, E, .7), E, W].map(([a, b]) => [a + 6, b - 13]), [70, 124, 120, 98], k.a(k.mix('#A9C4DE', deep, .55), .55)); ARM(Sh, E, W, 122, col, 180, { curl: [k.lerp(.3, .6, F), k.lerp(.2, .02, F), k.lerp(.24, .85, F), k.lerp(.28, .95, F), k.lerp(.32, 1, F)], skin: v.skin, amb: .14, r: ha - k.atan2(W[1] - E[1], W[0] - E[0]) }); }));
        for (let i = 0; i < 4; i++) { const a = -.95 + i * .42, L = k.lerp(34, 26, cl); k.tube([[hx + k.cos(a) * 26, hy + k.sin(a) * 26], [hx + k.cos(a) * (26 + L * .7), hy + k.sin(a) * (26 + L * .7)], [hx + k.cos(a + cl * .5) * (30 + L * (1 - cl * .3)), hy + k.sin(a + cl * .5) * (30 + L * (1 - cl * .3))]], [19, 18, 15], k.mix(sk, sd, .12 * i)); }
      });
      // bracelet number on the wrist of the gown, one tear that is allowed
      const tr = (t - 38) / 5; if (tr > 0 && tr < 1) k.oval(-196 + 10 * tr, -86 + 130 * tr * tr, 6, 9, 0, k.a(pale, .9 * (1 - tr * .5)));
    });
    k.glow(120, 90, 420, k.mix(glow, pop, .25), .26 + .06 * bb); }); k.vignette(deep, .6);
  },
};
