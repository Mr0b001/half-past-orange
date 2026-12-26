const R = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export default {
  uk: 'Соля перевертається, трамваї чекають',
  en: 'Solia turns over, the trams wait',
  draw(g, t, k) { // dream: the hills behind the city are her
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, u = k.seg(t, 24, 33), br = k.osc(t, 5.2), wave = x => 74 * k.sin(k.PI * k.clamp((t - 22 - (x + 500) / 260) / 5)) * (t > 20 && t < 40 ? 1 : 0);
    k.bg(deep, bg, k.mix(bg2, mid, .5)); k.stars({ n: 100, y1: 40 }); k.moon(k.min(470, k.R - 130), -350, 50);
    k.at(k.tall ? 40 : 0, 0, 0, k.tall ? .82 : 1, () => {
    // hill = hip and shoulder under a quilt
    const hill = x => { const a = 250 * Math.exp(-(((x + 60 - 40 * u) / 190) ** 2)), b = (225 + 30 * u) * Math.exp(-(((x - 300 - 50 * u) / 210) ** 2)), c = 130 * Math.exp(-(((x - 700) / 230) ** 2)); return 210 - a * (1 + .02 * br) - b - c - wave(x) + 3 * br; }, X = R(48, i => -430 + i * 33);
    // pillow cloud and head, hair poured down the slope
    k.cloud(-470, 160, 900, k.mix(soft, bg2, .28), k.mix(mid, bg, .3)); R(17, i => { const q = i / 16, x = -640 + q * 250; k.tube([[-430 - 60 * q, -70 + 40 * q], [x - 40, 60 + 50 * q], [x - 90 + 10 * k.osc(t, 5, q), 190 + 60 * q], [x - 150 - 40 * q, 300 + 60 * k.rand(i)]], [52, 46, 34, 4], k.mix('#7A3E22', bg, .22 + .3 * k.rand(i))); });
    const eyeO = k.pulse(t, 28, 31.5, .8) * .35, tn = k.lerp(-.7, .75, u); k.at(-360, 60 - 8 * k.sin(u * 3.1), k.lerp(-1.05, -.42, u) + .012 * br, 1, () => k.face(0, 0, 196, { look: { ...k.cast.solia, style: 'short' }, view: 'front', bust: false, turn: tn, eyes: eyeO, gaze: [.4, .4], mouth: k.keys(t, [[22, .3], [27, -.3], [36, .6], [60, .8]]), brow: .5 * eyeO, amb: .24 }));
    k.tube([[-250, 190], [-300, 270 + 4 * br], [-240, 330]], [50, 44, 22], k.mix('#7A3E22', bg, .25)); k.circle(-262, 316, 24, '#5AD1C8');
    // quilt
    const qp = [...X.map(x => [x, hill(x)]), [k.R + 260, k.B * 1.3 + 60], [-560, k.B * 1.3 + 60], [-470, 330]]; k.poly(qp, '#6A5AA8'); { // patchwork, each patch a district
      for (let i = 0; i < 17; i++) for (let j = 0; j < 7; j++) { const x = -470 + i * 88, f = q => { const X = k.max(-430, q[0]); return [X, hill(X) + q[1]]; }; if (x > k.R + 140) continue; const c = ['#8A5A9E', '#5E6EB0', '#A8628E', '#4E7F9E', '#7466B8'][(i * 3 + j * 2) % 5]; k.poly([f([x, j * 74]), f([x + 84, j * 74]), f([x + 84, j * 74 + 70]), f([x, j * 74 + 70])], k.mix(c, bg2, .18 + .1 * k.rand(i * 9 + j))); if ((i + j) % 3 === 0 && j < 5) { const p = f([x + 42, j * 74 + 35]); k.circle(p[0], p[1], 9, k.a(pale, .3)); } }
      k.poly(qp, k.grain(k.a(deep, .7), 60, 170, 200, 640)); } k.line(X.map(x => [x, hill(x) + 5]), k.mix(pale, soft, .4), 20);
    // city on the folds
    const lean = x => k.atan2(hill(x + 20) - hill(x - 20), 40) * .75; R(15, i => { const x = -150 + i * 66 + 20 * k.rand(i), y = hill(x), h = 34 + 40 * k.rand(i + 3), c = k.mix(bg, mid, .35 + .3 * k.rand(i + 8)); if (i === 4) return; k.at(x, y + 6, lean(x), 1, () => { k.box(-20, -h, 40, h, c); k.poly([[-25, -h], [0, -h - 22], [25, -h]], k.dark(c, .3)); const wake = wave(x) > 14 || k.rand(i) > .55; k.box(-9, -h + 12, 17, 17, wake ? glow : k.dark(c, .4), 2); if (wake) k.circle(0, -h + 20, 24, k.a(glow, .16)); }); });
    { const x = 146, y = hill(x); k.at(x, y + 6, lean(x), 1, () => { k.box(-19, -150, 38, 152, k.mix(mid, soft, .25)); k.box(-19, -150, 38, 152, k.grain(k.a(deep, .7), -5, -100, 24, 0)); k.poly([[-26, -150], [0, -200], [26, -150]], k.dark(mid, .4)); k.clock(0, -126, 16, { marks: 0, second: false, face: glow }); }); }
    // tram line follows the seam; the 14 waits for the hill to settle
    const seam = (x, o = 0) => hill(x) + 92 + o, sx = X.filter(x => x > -340); for (const o of [0, 11, 74, 85]) k.line(sx.map(x => [x, seam(x) + o]), k.a(pale, .65), 3.4); const tram = (x, c, o) => { const y = seam(x, o); k.at(x, y, k.atan2(seam(x + 40) - seam(x - 40), 80), 1, () => { k.box(-78, -62, 156, 54, c, 10); k.box(-78, -62, 156, 54, k.grain(k.a(deep, .6), 0, -40, 20, 4), 10); R(5, i => k.box(-68 + i * 28, -52, 21, 21, k.mix(glow, pale, .2), 4)); for (const w of [-46, 46]) k.circle(w, -5, 9, deep); k.glow(0, -40, 130, glow, .35); k.line([[0, -62], [-10, -80], [12, -90]], deep, 4, { smooth: false }); }); };
    tram(k.keys(t, [[0, -160], [19, 60], [23, 84], [42, 84], [60, 460]]), '#D9586A', 0); tram(k.keys(t, [[0, 830], [18, 350], [21, 300], [41, 300], [60, -20]]), pop, 74);
    if (t > 18 && t < 43) { const a = k.anti(t, 18, 19.4) * (1 - k.seg(t, 42, 43, 'in2')), x = 194, y = seam(x) + 4; k.at(x, y, 0, [1, k.max(.01, a)], () => k.at(-x, -y, 0, 1, () => { k.line([[x, y], [x, y - 84]], deep, 6); k.circle(x, y - 92, 15, k.frac(t) < .5 ? '#FF5A5F' : '#7A2F48'); if (k.frac(t) < .5) k.glow(x, y - 92, 80, '#FF5A5F', .6); })); }
    // her hand pulls the quilt over the last street
    const h = k.seg(t, 45, 50), [wx, wy] = k.arc([-600, k.B * 1.3 + 220], [-266, 252 + 6 * br], h, 50), wr = k.lerp(-.9, -.35, h), ex = wx - 380 * k.cos(wr), ey = wy - 380 * k.sin(wr); k.tube([[ex, ey], [ex - 60, ey + 90], [ex - 70, k.B * 1.3 + 200]], [86, 112, 130], k.mix(pale, k.P.ambC, .19)); k.hand(wx, wy, 160, { skin: k.cast.solia.skin, sleeve: pale, rot: k.lerp(-.9, -.35, h), curl: [.4, .7, .75, .75, .7].map(v => v * k.seg(t, 48, 51)), amb: .24 });
    }); k.vignette(deep, .5);
  },
};
