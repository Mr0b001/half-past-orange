export default {
  uk: 'Кефір іде кордоном двох гавкотів',
  en: 'Kefir walks the border between two barks',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 380, W = 20;
    k.bg(k.mix(bg2, pale, .5), bg2, bg); k.glow(420, -400, 520, glow, .8); k.cloud(-360 + t * 4, -330, 380, pale, soft); k.cloud(520 + t * 5, -260, 300, k.mix(pale, mid, .15), soft);
    k.at(0, k.tall ? 80 : 0, 0, k.tall ? .8 : 1, () => {
    for (const S of [-1, 1]) { const c = S < 0 ? k.mix('#D98E5F', bg, .35) : k.mix('#7D9AA6', bg, .3); k.box(S < 0 ? -1500 : 560, -330, 940, 720, c); k.poly([[S * 500, -330], [S * 900, -520], [S * 1500, -330]], k.dark(c, .25)); k.box(S * 720 - 60, -200, 120, 170, k.mix(deep, mid, .4), 5); k.box(S * 720 - 76, -40, 152, 18, pale, 4); }
    // a still tree on each side: not one leaf is moving
    for (const S of [-1, 1]) { k.line([[S * 430, 60], [S * 420, -160]], '#6A4730', 26); k.circle(S * 400, -250, 130, k.mix('#6C8A48', bg, .1)); k.circle(S * 480, -200, 100, k.mix('#6C8A48', bg, .1)); k.circle(S * 400, -250, 130, k.grain(k.a(deep, .7), S * 400 - 30, -320, S * 400 + 90, -150)); }
    // the wall, brick by brick
    const br = k.mix('#C07050', bg, .22); k.box(-1500, W, 3000, 260, br); for (let r = 0; r < 6; r++) { k.line([[-1500, W + 44 + r * 43], [1500, W + 44 + r * 43]], k.a(pale, .4), 5); for (let i = -14; i < 15; i++) k.line([[i * 106 + (r % 2) * 53, W + r * 43], [i * 106 + (r % 2) * 53, W + 44 + r * 43]], k.a(pale, .4), 5); } k.box(-1500, W, 3000, 260, k.grain(k.a(deep, .6), 0, W + 60, 0, W + 330)); k.box(-1500, W - 18, 3000, 26, k.mix(soft, mid, .2), 5);
    k.box(-1500, Y - 104, 3000, 1500, k.mix('#8FA060', bg, .3)); k.box(-1500, Y - 104, 3000, 1500, k.speck(k.a(deep, .25), .12)); k.line([[0, W + 260], [0, 1200]], k.a(pale, .75), 14, { dash: [40, 26] });
    for (const S of [-1, 1]) { const x = S * 640; k.poly([[x - 130, Y - 60], [x - 130, Y - 200], [x, Y - 300], [x + 130, Y - 200], [x + 130, Y - 60]], S < 0 ? '#A8553F' : '#4F7F88'); k.poly([[x - 150, Y - 196], [x, Y - 312], [x + 150, Y - 196], [x + 130, Y - 180], [x, Y - 284], [x - 130, Y - 180]], k.dark(S < 0 ? '#A8553F' : '#4F7F88', .3)); k.box(x - 56, Y - 184, 112, 124, deep, [56, 56, 0, 0]); }
    // the cat
    const ps = L => { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; return i ? { pose: L[i - 1][1], to: L[i][1], u: k.seg(t, L[i][0], L[i][0] + (L[i][2] || .4)) } : { pose: L[0][1] }; }, x = k.keys(t, [[2.1, -470], [9, -250, 'soft'], [11.1, -250], [18, 0, 'soft'], [44.1, 0], [53, 330, 'soft'], [55.1, 330], [60, 560, 'in2']], 'lin'), wash = k.pulse(t, 23, 30, .6), yawn = k.pulse(t, 36, 39, .8);
    // two dogs with opinions; the chains are exactly long enough to be sad
    const dog = (S, col, s, tx) => { const A = S < 0 ? 4 : 13, Z = S < 0 ? 40 : 42; const near = S < 0 ? k.pulse(t, 4, 40, 1.5) : k.pulse(t, 13, 42, 1.5), tired = S < 0 ? k.seg(t, 40, 43) : k.seg(t, 42, 45), late = S > 0 ? k.pulse(t, 46, 58, 1) * .0 : 0, X = S * k.lerp(470, S < 0 ? 226 : 182, near), beat = near * k.max(0, k.sin(t * 5.2 + (S > 0 ? 1.6 : 0))), hop = beat * 46 * (1 - tired), r = -.42 * beat * (1 - tired) * 1;
      k.shadow(X, Y + 60, s * .8, 14); const cx = S * 600, cy = Y - 90, nx = X + S * -30, ny = Y + 60 - s * .95 - hop; k.line([[cx, cy], [(cx + nx) / 2, (cy + ny) / 2 + 90 * (1 - near) + 14], [nx, ny]], deep, 7, { dash: [12, 9] });
      k.at(X, Y + 60 - hop, S * r, 1, () => k.beast(0, 0, s, { look: { kind: 'dog', color: col, collar: pop }, ...ps([[0, 'stand'], [A, 'run', .3], [A + 1.1, 'stand'], [Z - 1.5, 'walk', .3], [Z - .4, 'stand'], [Z + 1.1, 'sit', .8]]), dist: -S * X, face: -S, tongue: 1, tilt: -.35 * beat * (1 - tired) + (S > 0 ? -.2 : .15) * k.seg(t, Z + 1.2, Z + 2), wag: k.lerp(k.sin(t * 10) * .4, k.sin(t * 7) * .3, tired) }));
      if (beat > .5 && tired < .3) k.range(3, i => { const a = -1.1 + i * .38, bx = X - S * s * 1.05, by = Y + 60 - s * 1.5 - hop, q = 22 + 34 * (beat - .5) * 2; k.line([[bx - S * k.cos(a) * q, by + k.sin(a) * q], [bx - S * k.cos(a) * (q + 30), by + k.sin(a) * (q + 30)]], pop, 8 * k.seg(beat, .5, .7)); }); };
    dog(-1, '#6E5648', 150); dog(1, '#E3D2B0', 116);
    const cy = W - 16, up = k.pulse(t, 2, 9, .6) + k.pulse(t, 11, 18, .6) + k.pulse(t, 44, 53, .6) + k.seg(t, 55, 55.6); k.at(x, cy, 0, 1, () => { k.beast(0, 0, 120, { look: k.cast.kefir, ...ps([[0, 'sit'], [2, 'walk', .6], [8.5, 'sit', .8], [11, 'walk', .6], [17.5, 'sit', .8], [44, 'walk', .6], [52.4, 'sit', .8], [55, 'walk', .6]]), dist: x, face: k.turn(t, [[30.1, -1], [35.4, 1]]), eyes: k.lerp(k.blink(t), .05, k.seg(k.max(yawn, wash), .15, .45)), tilt: .05 * up + .35 * wash * (1 + .3 * k.sin(t * 7)) - .3 * yawn, wag: k.lerp(.3 * k.sin(t * 1.4), .5 + .3 * k.sin(t * 2), up) }); if (wash > .02) k.tube([[30, -90], k.lerp([32, -76], [58, -118], wash), k.lerp([34, -62], [56, -146 + 9 * k.sin(t * 7)], wash)], [16, 14, 15].map(w => w * k.min(1, wash * 5)), '#F4F1E8'); if (yawn > .1) k.oval(68, -140, 9 * k.min(1, yawn * 2), 12 * yawn, 0, '#B5545E'); });
    });
    k.vignette(mid, .3);
  },
};
