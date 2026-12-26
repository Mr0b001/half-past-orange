export default {
  uk: 'Береза переїхала на шостий поверх із гніздом',
  en: 'The birch moved to the sixth floor, nest included',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg2, pale, .7), k.mix(bg2, pale, .2), bg); k.circle(-420, -250, 86, pale); k.glow(-420, -250, 460, glow, .9);
    k.cloud(-700 + t * 5, -340, 300, pale); k.cloud(200 + t * 4, -90, 260, k.a(pale, .8)); if (k.tall) k.cloud(-100 + t * 5, -760, 460, pale);
    const S = k.tall ? .92 : 1; k.at(0, 0, 0, S, () => {
      const L = k.L / S, R = k.R / S, B = k.B / S;
      k.range(16, i => { const x = -1260 + i * 160, h = 150 + 190 * k.rand(i); k.box(x, 330 - h, 162, 600, k.mix(bg, mid, .22)); if (i % 3 === 1) k.poly([[x, 330 - h], [x + 80, 270 - h], [x + 162, 330 - h]], k.mix(bg, mid, .22)); });
      k.box(-300, -40, 74, 380, k.mix(bg, mid, .3)); k.poly([[-306, -40], [-263, -130], [-220, -40]], k.mix(bg, mid, .3)); k.circle(-263, 0, 24, pale);
      // near roofs
      const house = (x, y, w, c, n) => { k.box(x, y, w, B - y + 20, c); k.box(x, y, w, B - y + 20, k.grain(k.a(deep, .6), x + w * .3, y, x + w * 1.2, y + 420)); k.box(x - 12, y - 14, w + 24, 18, k.dark(c, .25), 4); for (let a = 0; a < n; a++) for (let b = 0; b < (k.tall ? k.floor((B - y - 30) / 110) : 5); b++) { const wx = x + 26 + a * ((w - 30) / n); k.box(wx, y + 44 + b * 110, 46, 66, k.rand(a * 5 + b + x) > .75 ? glow : k.mix(c, deep, .5), 4); k.box(wx - 5, y + 110 + b * 110, 56, 7, pale, 2); } };
      house(L - 10, 170, -430 - L, k.mix(mid, pale, .35), 5); k.range(9, i => { const x = -470 + i * 74, h = 70 + 60 * k.rand(i + 70), c = k.mix(bg, mid, .42 + .08 * (i % 2)); k.box(x, 420 - h, 76, 900, c); k.poly([[x - 6, 420 - h], [x + 38, 384 - h], [x + 82, 420 - h]], k.mix(c, pop, .3)); k.range(k.tall ? 28 : 6, j => k.box(x + 13 + (j % 2) * 30, 436 - h + k.floor(j / 2) * 52, 20, 30, k.mix(c, k.rand(i * 7 + j) > .8 ? glow : deep, .45), 2)); });
      house(-120 + 250, 130, 380, k.mix(soft, pop, .42), 5); house(510, 230, R - 500, k.mix(mid, bg, .25), 6);
      // roof garden waiting for its tree
      const Y = 116; k.box(170, Y - 36, 220, 40, '#8A5A3E', 6); k.box(170, Y - 40, 220, 12, '#5B3A28', 6); for (const x of [420, 462]) { k.circle(x, Y - 26, 24, k.mix(mid, '#4E8A4A', .5)); k.circle(x + 6, Y - 40, 16, pop); }
      // crane
      const cc = '#F2B02C', cx = 610, top = -390; k.range(9, i => { const y = top + i * 74; k.line([[cx - 26, y], [cx + 26, y + 74], [cx - 26, y + 74], [cx + 26, y]], cc, 6, { smooth: false }); }); k.line([[cx - 26, top - 40], [cx - 26, 500]], cc, 9); k.line([[cx + 26, top - 40], [cx + 26, 500]], cc, 9);
      k.line([[-420, top], [860, top]], cc, 9); k.line([[-420, top], [cx, top - 40], [860, top]], cc, 7, { smooth: false }); k.range(16, i => k.line([[-400 + i * 62, top], [-369 + i * 62, top - 18 - i * 1.4], [-338 + i * 62, top]], cc, 4, { smooth: false })); k.box(cx - 44, top + 8, 66, 74, k.mix(cc, deep, .15), 8); k.box(cx - 40, top + 16, 40, 40, pale, 5); k.box(770, top + 4, 90, 66, k.mix(mid, deep, .5), 6); k.circle(cx - 20, top + 40, 11, '#8A5A3E');
      // load
      const X = f => k.keys(f, [[3, -330], [30, 280]]), tx = X(t), hY = k.keys(t, [[0, 330], [12, -44], [31, -46], [43, 88]]), land = k.seg(t, 42, 43.5), vel = (X(t + .2) - X(t - .2)) / .4, acc = (X(t + 1.2) - 2 * X(t) + X(t - 1.2)), sw = (-.004 * acc - .0012 * vel + .035 * k.osc(t, 4.2)) * (1 - land) + .05 * k.sin((t - 43) * 6) * Math.exp(-k.max(0, t - 43) * 1.4) * land, len = hY - 280 - top, off = k.seg(t, 47, 50);
      k.box(tx - 26, top - 6, 52, 18, deep, 5); const tr = () => {
        k.box(-52, -44, 104, 50, '#C9A06B', [6, 6, 26, 26]); k.range(4, i => k.line([[-42 + i * 28, -40], [-36 + i * 24, 2]], k.a(deep, .3), 3)); // burlap
        const flex = .05 * k.osc(t, 2.7) - sw * .9; k.tube([[0, -40], [4 + flex * 60, -180], [flex * 190, -320]], [26, 19, 8], pale); k.range(8, i => k.line([[-9 + (i % 2) * 7 + flex * i * 6, -70 - i * 27], [3 + (i % 2) * 8 + flex * i * 6, -72 - i * 27]], deep, 6));
        const br = [[-90, -250], [84, -230], [-70, -170], [96, -306], [-52, -330]]; for (const [a, b] of br) k.tube([[flex * -b * .5, b + 70], [a * .5, b + 26], [a + flex * 60, b]], [9, 7, 4], pale);
        k.range(150, i => { const a = k.rand(i) * k.TAU, r = k.rand(i + 200) ** .5, x = k.cos(a) * r * 132, y = -262 + k.sin(a) * r * 128; k.oval(x + flex * (-y - 60) * .9 + 3 * k.osc(t, 1.3, i * .17), y, 13, 8, a, [mid, '#8DB255', k.mix(mid, deep, .3), '#D9C24A'][i % 4]); });
        const nx = 58 + flex * 150, ny = -218; k.blob([[nx - 34, ny - 12], [nx + 34, ny - 12], [nx + 22, ny + 14], [nx - 22, ny + 14]], '#7A5230'); k.range(3, i => { const h = k.seg(t, 45 + i * .3, 46.4 + i * .3), c = t > 49 ? k.max(0, k.osc(t, .7, i * .1)) : 0; k.circle(nx - 18 + i * 18, ny - 12 - 14 * h, 9, k.mix(deep, mid, .3)); k.poly([[nx - 18 + i * 18 - 5, ny - 22 - 12 * h], [nx - 18 + i * 18, ny - 30 - 12 * h - 5 * c], [nx - 18 + i * 18 + 5, ny - 22 - 12 * h]], '#F2B02C'); }); k.bird(-60 + flex * 160, -326, 40, { pose: 'perch', face: vel > 5 ? 1 : -1, color: '#5B6B7A', tilt: -sw * 3 });
      };
      k.at(tx, top, sw * (1 - land), 1, () => k.alpha(1 - 0 * off, () => { const y2 = k.lerp(len, 26, off); k.line([[0, 0], [0, y2 + (off > 0 ? 0 : 0)]], deep, 4); k.circle(0, y2, 11, pop); if (off < 1) k.alpha(1 - off, () => { k.line([[-40, len + 248], [0, len], [40, len + 248]], k.a(deep, .7), 4, { smooth: false }); }); k.at(0, len + 280, 0, .85, tr); }));
      if (land > 0) k.box(170, Y - 30, 220, 36, '#8A5A3E', 6);
      // a roofer waves it in; father bird flies after his address
      const wv = k.pulse(t, 24, 43, 1); k.person(442, Y - 12, 150, { look: { topC: pop, hat: 'helmet', hatC: '#F2C230', skin: '#E0A57F' }, face: -1, hands: [[.12, -.6 - .5 * wv + .08 * k.osc(t, .7) * wv], [.2 * wv, -.5 - .55 * wv - .08 * k.osc(t, .7) * wv]], tilt: -.2 * wv });
      const fb = k.spline(t, [[0, [-900, -100]], [10, [-520, 0]], [20, [-190, -180]], [30, [120, -290]], [38, [90, -170]], [46, [190, -210]], [50, [306, -120]]]); if (t < 50) k.bird(fb[0], fb[1] + 14 * k.osc(t, 1.1), 40, { pose: 'fly', flap: t * 3.3, color: '#5B6B7A' }); else k.bird(306, -114, 38, { pose: 'perch', face: -1, color: '#5B6B7A', tilt: .3 * k.max(0, k.osc(t, 1.4)) });
    }); k.vignette(mid, .25);
  },
};
