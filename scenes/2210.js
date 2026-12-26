export default {
  uk: 'Пором забирає із собою шматок набережної',
  en: 'The ferry takes a piece of the quay along with it',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = 60, go = k.seg(t, 9, 60, k.E.soft) , off = 30 * k.seg(t, 7, 13) + 1150 * k.E.in2(k.clamp((t - 10) / 52)) , sc = 1 - .22 * k.seg(t, 18, 60, 'lin'), sy = 0;
    k.bg(k.dark(bg, .3), bg, k.mix(bg2, pop, .16)); k.stars({ n: 80, y1: -60 }); k.moon(-300, -330, 58);
    k.range(5, i => k.blob([[-1300 + i * 520, W, 1], [-1060 + i * 520, -130 - 70 * k.rand(i)], [-760 + i * 520, W, 1]], k.mix(bg, bg2, .45)));
    k.range(40, i => { const x = -1150 + k.rand(i) * 2300; k.circle(x, W + 20 - 80 * k.rand(i + 60), 2.6, k.a(glow, .4 + .4 * k.osc(t, 5 + i % 4, i * .1))); });
    k.at(0, k.tall ? 0 : 50, 0, k.tall ? .92 : 1.16, () => {
    const cols = [k.mix(mid, pop, .3), k.mix(bg2, mid, .7), k.mix(mid, glow, .22), k.mix(bg2, pop, .25), k.mix(mid, '#46C7BE', .3)], tones = [glow, k.mix(glow, pop, .35), '#7FE8DA'];
    // one house of the front row; the ferry is made of the same houses, which is the joke
    const house = (x, w, h, i, s = 1) => { const c = cols[i % 5]; k.box(x, W - h, w, h, c); k.box(x, W - h, w, h, k.grain(k.a(deep, .55), x + w * .3, W - h, x + w, W)); i % 3 ? k.box(x - 4, W - h - 8, w + 8, 12, k.dark(c, .3), 3) : k.poly([[x - 6, W - h], [x + w / 2, W - h - 44], [x + w + 6, W - h]], k.dark(c, .3)); const n = k.max(2, k.floor(w / 38)); for (let a = 0; a < n; a++) for (let b = 0; b < k.floor((h - 34) / 42); b++) { const L = k.rand(i * 41 + a * 7 + b) > .35; k.box(x + 12 + a * (w - 16) / n, W - h + 16 + b * 42, 18, 25, L ? tones[(i + a + b) % 5 % 3] : k.dark(c, .4), 3); } k.box(x + 10, W - 32, w - 20, 22, tones[i % 3], 3); };
    const lamps = (x0, x1, f) => { for (let x = x0; x <= x1; x += 74) f(x); };
    const streak = (x, c, a, len = 210) => { const n = 9; for (let i = 0; i < n; i++) { const u = i / n, y = W + 26 + u * len, w = 13 + 26 * u; k.box(x - w / 2 + (5 + 12 * u) * k.sin(t * 1.6 + i * 1.7 + x * .05), y, w, len / n * .55, k.a(c, a * (1 - u)), 5); } };
    // still quay: left and right of the ferry's place
    const L0 = [[-1240, 120], [-1118, 96], [-1020, 130], [-888, 110], [-776, 92], [-682, 128], [-552, 104], [-446, 118]], R0 = [[372, 124], [498, 98], [598, 132], [732, 104], [838, 120], [960, 110], [1072, 128]];
    k.box(-1300, W, 3000, k.B + 600, k.mix(bg, deep, .35));
    k.box(-1300, W - 60, 3000, 60, k.mix(deep, bg, .4)); // dark wall behind, seen once the ferry has gone
    k.range(3, i => { k.box(-250 + i * 200, W - 110, 9, 110, k.mix(deep, mid, .2)); k.box(-280 + i * 200, W - 112, 70, 8, k.mix(deep, mid, .2)); });
    L0.forEach(([x, w], i) => house(x, w, 150 + 90 * k.rand(i), i)); R0.forEach(([x, w], i) => house(x, w, 150 + 90 * k.rand(i + 20), i + 9));
    k.range(34, i => { const x = -1230 + i * 70; if (x > -330 && x < 370) return; streak(x, tones[i % 3], .5); });
    for (const [a, b] of [[-1300, -326], [368, 1700]]) { k.box(a, W - 6, b - a, 26, k.mix(mid, deep, .45)); lamps(a + 20, b - 10, x => { k.line([[x, W], [x, W - 58]], deep, 5); k.circle(x, W - 62, 7, pale); k.glow(x, W - 62, 46, glow, .55); }); }
    // the ferry
    const X = 20 + off, rock = .006 * k.osc(t, 5), sm = k.seg(t, 4, 9);
    k.range(20, i => { const x = X + (-320 + i * 35) * sc; streak(x, tones[(i * 2) % 3], .6, 240 * sc); });
    const wake = k.seg(t, 12, 18); if (wake > 0) { const x0 = X - 300 * sc; k.range(26, i => { const u = k.loop(t, 9, i / 26), x = x0 - 620 * u * wake, w = 60 + 90 * u, y = W + 30 + (i % 3) * 30 * u + 3 * k.sin(t * 2 + i); k.oval(x, y + 30, w * (.5 + .5 * k.rand(i)), 3 + 4 * (1 - u), 0, k.a(pale, .5 * wake * (1 - u))); }); k.range(9, i => k.circle(x0 + 14 * k.sin(t * 3 + i * 2) - i * 7, W + 56 + 7 * k.sin(t * 4 + i), 9 + 5 * k.sin(t * 2.6 + i * 1.7), k.a(pale, .55 * wake))); }
    k.at(X, W * (1 - sc) + 0, rock, sc, () => {
      k.steam(120, W - 330, { h: 240, w: 40, alpha: .35 * sm, color: soft }); k.box(94, W - 330, 52, 100, pop, 5); k.box(94, W - 306, 52, 18, pale);
      let x = -322; [104, 96, 120, 92, 110, 112].forEach((w, i) => { house(x, w, [170, 210, 236, 214, 236, 160][i], i + 3); x += w + 2; });
      const H = [[-352, W - 10, 1], [350, W - 10, 1], [440, W - 40, 1], [392, W + 34], [356, W + 72, 1], [-322, W + 72, 1], [-346, W + 40]], hc = k.mix(pale, mid, .25); k.blob(H, hc); k.clip(H, () => { k.box(-400, W + 44, 900, 60, pop); k.box(-400, W + 36, 900, 8, k.mix(pale, '#FFFFFF', .5)); }, true); k.blob(H, k.grain(k.a(deep, .75), 0, W + 4, -30, W + 92)); k.range(11, i => { k.circle(-290 + i * 58, W + 15, 11, k.mix(deep, mid, .4)); k.circle(-290 + i * 58, W + 15, 7.5, glow); }); k.line([[372, W - 2], [372, W + 14]], deep, 4); k.line([[362, W + 8], [372, W + 17], [382, W + 8]], deep, 4); k.line([[-352, W - 10], [350, W - 10], [440, W - 40]], '#FFFFFF', 8, { smooth: false }); k.line([[352, W - 44], [434, W - 72]], pale, 4); for (const q of [352, 392, 434]) k.line([[q, W - 12 - (q - 350) * .33], [q, W - 44 - (q - 350) * .33]], pale, 4); k.line([[418, W - 34], [418, W - 128]], deep, 5); k.poly([[418, W - 128], [418, W - 98], [374 + 5 * k.sin(t * 4), W - 110 + 4 * k.sin(t * 4 + 1)]], pop); lamps(-326, 350, x2 => { k.line([[x2, W - 4], [x2, W - 58]], deep, 5); k.circle(x2, W - 62, 7, pale); k.glow(x2, W - 62, 46, glow, .55); }); k.circle(352, W - 26, 6, '#6BE08A');
      k.range(5, i => k.person(-250 + i * 110, W - 6, 50, { look: { topC: [pop, pale, glow, '#46C7BE', soft][i], hair: deep }, view: 'back', amb: .2, hands: [[.12, i % 2 ? -.4 : -.95 + .08 * k.osc(t, .7, i)], null] }));
    });
    // on shore: somebody is late with a suitcase
    const run = k.keys(t, [[16, -900], [30, -352, 'out2']]), still = t > 30, sit = k.anti(t, 43, 45.4, .04, .03); const p = k.person(run, W - 4, 96, { look: { skin: '#D9A27C', hair: '#2A2430', style: 'short', top: 'longcoat', topC: '#E9C46A' }, pose: 'run', to: 'stand', u: k.seg(t, 29.1, 29.9), reach: [k.seg(t, 29.9, 30.5), 1], dist: run + 900, amb: .15, hip: [-.22 * sit, .17 * sit], feet: still ? [[k.lerp(.035, .05, k.seg(t, 30, 30.4)), 0], [k.lerp(-.035, -.02, k.seg(t, 30, 30.4)) + .05 * sit, 0]] : undefined, hands: [sit > 0 ? k.lerp([.1, -.45], [.02, -.36], sit) : k.keys(t, [[31, [.1, -.45]], [32, [.12, -.98]], [33, [.0, -1]], [34, [.13, -.97]], [35, [0, -1]], [36, [.13, -.97]], [38, [.1, -.45]]]), k.lerp(k.lerp([-.1, -.42], [-.06, -.4], k.seg(t, 29.1, 30)), [0, -.34], sit)], tilt: k.lerp(k.pulse(t, 31, 44, 1) * .1, .12 * k.osc(t, 5), sit) }); { const [cx, cy2] = still ? [run - 22, W - 8] : [p.palms[1][0], p.palms[1][1] + 32]; k.box(cx - 21, cy2 - 30, 42, 30, '#B0503A', 5); k.box(cx - 21, cy2 - 30, 42, 30, k.grain('#5E2430', cx, cy2 - 24, cx + 18, cy2 + 4), 5); k.box(cx - 13, cy2 - 30, 4, 30, glow); k.box(cx + 9, cy2 - 30, 4, 30, glow); k.line([[cx - 7, cy2 - 30], [cx, cy2 - 37], [cx + 7, cy2 - 30]], '#7A3428', 3.5); }
    });
    k.range(18, i => { const y = 180 + i * 47, x = k.L + k.frac(k.rand(i) + t * .004) * k.W; k.line([[x, y], [x + 60 + 90 * k.rand(i + 5), y]], k.a(soft, .22), 4); });
    k.vignette(deep, .5);
  },
};
