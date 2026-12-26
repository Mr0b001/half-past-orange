export default {
  uk: 'Уві сні теж діють правила руху',
  en: 'Even in dreams you stop at the red light',
  pops: [33.5, 36], // the traffic light changes
  draw(g, t, k) { // Solia's dream: beds in traffic
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, d = k.spline(t, [[0, 0], [37, 0], [40, 130], [46, 1150], [60, 4300]]), Y = 250, go = t > 36, yel = t > 33.5 && t <= 36;
    k.bg(deep, bg, k.mix(bg2, mid, .6)); k.stars({ n: 70, y1: 60 }); k.moon(-150 - d * .01, -408, 42);
    const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
    strip(.12, 170, (x, r) => { k.box(x, 40 - r * 200, 172, 400, k.mix(bg, bg2, .6)); if (r > .5) k.poly([[x, 40 - r * 200], [x + 86, -30 - r * 200], [x + 172, 40 - r * 200]], k.mix(bg, bg2, .6)); });
    strip(.4, 330, (x, r, i) => { const h = 250 + r * 150, c = k.mix(bg2, mid, .25 + .2 * (i & 1)); k.box(x, 180 - h, 318, h + 20, c); k.box(x, 180 - h, 318, h + 20, k.grain(k.a(deep, .75), x + 40, 180 - h, x + 330, 200)); k.box(x - 6, 172 - h, 330, 14, k.dark(c, .3)); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) k.box(x + 40 + a * 90, 212 - h + b * 96, 52, 66, k.rand(i * 31 + a * 5 + b) > .86 ? glow : k.dark(c, .4), [26, 26, 2, 2]); });
    k.box(k.L, 170, k.W, 36, k.mix(mid, soft, .2)); k.box(k.L, 200, k.W, k.B, k.mix(bg2, mid, .35)); k.box(k.L, 200, k.W, k.B, k.grain(k.a(deep, .8), 0, 260, 0, 560)); strip(1, 260, x => k.box(x, 330, 130, 10, k.a(pale, .35), 5));
    const ph = k.tall ? 125 : 0, Z = 330 - ph - d; if (Z > k.L - 500) { k.range(6, i => k.poly([[Z - 30 - i * 26 + 40, 206 + i * 58], [Z + 170 - i * 20 + 40, 206 + i * 58], [Z + 165 - i * 24 + 40, 236 + i * 60], [Z - 45 - i * 30 + 40, 236 + i * 60]], k.a(pale, .72))); } // zebra
    if (Z > k.L - 640) { // light with the true time
      const x = Z + 250 - ph * .4; k.box(x - 9, -210, 18, 400, deep); k.box(x - 46, -330, 92, 216, deep, 22); [['#FF5A5F', !go && !yel], ['#FFD166', yel], ['#6BE3A0', go]].forEach(([c, on], i) => { k.circle(x, -290 + i * 64, 24, on ? c : k.mix(c, deep, .8)); if (on) k.glow(x, -290 + i * 64, 210, c, .55); }); k.box(x - 74, -96, 148, 54, deep, 10); k.digits(x, -69, 30, glow, { style: 'dot' });
    }
    const bed = (x, y, s, c, quilt, who, wob) => k.at(x, y, wob, s, () => {
      const spin = (d + x) / 22; for (const X of [-175, 175]) { k.circle(X, -14, 20, deep); k.at(X, -14, spin, 1, () => k.line([[-12, 0], [12, 0]], soft, 5)); k.box(X - 6, -60, 12, 36, k.dark(c, .4)); }
      k.box(-216, -230, 26, 180, c, 12); k.circle(-203, -236, 18, c); k.box(192, -160, 24, 110, c, 12); k.circle(204, -166, 16, c); k.box(-205, -84, 410, 32, k.dark(c, .2), 8); k.box(-194, -118, 388, 40, pale, 14); k.blob([[-188, -116], [-180, -178], [-130, -170], [-96, -116]], k.mix(pale, soft, .25)); who();
      const q = [[-70, -130], [-40, -176], [70, -166], [150, -158], [192, -128], [198, -56], [60, -46], [-60, -56]]; k.blob(q, quilt); k.blob(q, k.grain(k.a(deep, .55), 0, -150, 40, -30)); k.range(5, i => k.line([[-40 + i * 48, -160], [-48 + i * 50, -58]], k.a(pale, .28), 5)); k.line([[-62, -108], [60, -112], [194, -104]], k.a(pale, .28), 5);
    });
    const sheep = (x, y, s, stp, look) => k.at(x, y, 0, s, () => { k.shadow(0, 0, 60, 12); k.range(4, i => k.line([[-30 + i * 20, -34], [-30 + i * 20 + 11 * k.sin(stp + i * 2.2), -2]], deep, 9)); for (const [a, b, r] of [[-32, -60, 28], [0, -72, 34], [30, -62, 28], [-14, -46, 30], [18, -46, 28]]) k.circle(a, b + 2 * k.sin(stp * 2), r, pale); k.circle(6, -52, 40, k.grain(k.a(soft, .9), 0, -70, 10, -14)); k.at(-58, -72, look, 1, () => { k.oval(0, 0, 17, 25, .35, deep); k.oval(18, -12, 13, 6, .4, deep); k.circle(-5, -6, 3.4, pale); }); k.circle(-42, -92, 14, pale); });
    // gentleman in the bed behind
    const gx = k.lerp(-600, -760, k.seg(t, 40, 47)); bed(gx, 292, .92, '#5A4A7E', mid, () => k.person(-105, 6, 380, { look: { skin: '#C98B6B', hair: '#CFC9D6', style: 'ring', glasses: 1, top: 'tee', topC: '#7FA0C8', sleeve: 'long', hat: 'brim', hatC: deep }, pose: 'sit', feet: [[.3, -.3], [.28, -.3]], hands: [[.1, -.42], [.06, -.42]], amb: .3, tilt: .1 + .1 * k.osc(t, 9), eyes: .3 }), 0);
    // the flock
    k.range(6, i => { const s = 6 + i * 3.1 + (i === 5 ? 1.5 : 0), u = i === 5 ? k.keys(t, [[s, 0], [s + 5, .47], [s + 8.5, .47], [s + 13, 1]]) : k.max(0, (t - s) / 11), pre = k.max(0, 1 - (t - s + 7) / 7), U = u + (i === 5 ? k.max(0, (t - s - 13) / 11) : 0); if (pre < 1 && U < 1.4) sheep(k.lerp(500, 190, U) - ph + 560 * pre, k.lerp(196, 640, U), .8 + U * .75, U * 60 - pre * 38, i === 5 ? .5 * k.pulse(t, s + 5, s + 8.5, 1) : 0); });
    // Solia
    const lie = k.seg(t, 48, 53), wave = k.pulse(t, 26.5, 30.5, .8), jolt = go ? -.05 * k.sin((t - 37) * 5) * Math.exp(-k.max(0, t - 37) * .8) * k.seg(t, 37, 37.4) : 0;
    k.shadow(-95, 318, 260, 18); bed(-95, 322 + 2 * k.sin(d * .03), 1.22, '#B5487A', pop, () => k.at(-118, -122, 0, 1, () => { const p = k.person(26, 77, 300, { look: { ...k.cast.solia, top: 'dress', topC: '#F3E6EE', legs: '#E8B48E', shoe: '#5AD1C8' }, amb: .12, pose: 'sit', feet: [[.3, -.27], [.28, -.27]], hands: [[k.lerp(.14, .24, wave), k.lerp(-.36, -.62 + .03 * k.osc(t, .7), wave)], [.08, -.33]], lean: -.04 - .95 * lie, tilt: k.keys(t, [[4, 0], [8, -.25], [14, -.1], [18, .1], [36, 0], [37, -.2], [44, 0]]), wind: k.min(1, d / 900) * (1 - lie), open: [wave, 0], grip: [.3, .3], eyes: k.blink(t, 2) * (1 - k.seg(t, 49, 52)), mouth: go ? .9 : .1, seed: 2 }); }), jolt);
    // foreground: somebody who never woke for the light
    const fx = k.lerp(-430, 1500, k.seg(t, 37.4, 45, 'in2')); if (fx < 1400) k.at(k.tall ? fx + 440 : fx, k.tall ? 1000 : 560, 0, k.tall ? 1.95 : 1.5, () => {
      const wd = k.mix('#7A4A5A', bg, .4), br = 5 * k.osc(t, 4.2), qc = k.mix('#6A78B8', bg, .38), Q = [[-104, -132], [-92, -176], [-30, -196 - br], [40, -186 - br * .6], [104, -166], [158, -170], [188, -196], [212, -176], [220, -96], [60, -70], [-90, -74]];
      k.box(-268, -276, 30, 280, wd, 12); k.circle(-253, -280, 19, wd); k.box(222, -168, 26, 180, wd, 12); k.circle(235, -172, 16, wd); k.box(-244, -112, 470, 36, k.dark(wd, .25), 8); k.box(-238, -146, 460, 42, k.mix(pale, bg2, .5), 16); // his feet hold the quilt up at the far end
      k.blob([[-236, -140], [-240, -188], [-190, -204], [-120, -190], [-100, -138]], k.mix(pale, bg2, .28)); k.blob([[-236, -140], [-240, -188], [-190, -204], [-120, -190], [-100, -138]], k.grain(k.a(mid, .8), -170, -190, -120, -130));
      k.face(-160, -194 - br * .3, 37, { look: { skin: '#D9A17C', hair: '#8A4A2C', style: 'curly', beard: 1 }, bust: false, tilt: -1.18, eyes: 0, mouth: br > 1 ? 'o' : .1, amb: .3 });
      k.blob(Q, qc); k.clip(Q, () => { for (let i = 0; i < 8; i++) k.line([[-90 + i * 46, -210], [-98 + i * 48, -60]], k.a(pale, .16), 12); }, true); k.blob(Q, k.grain(k.a(deep, .8), 20, -180, 60, -70)); k.tube([[-100, -128], [-88, -172], [-60, -190 - br]], 15, k.mix(pale, bg2, .35)); });
    k.vignette(deep, .5);
  },
};
