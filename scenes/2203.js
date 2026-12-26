export default {
  uk: 'У воді вони вже сидять поруч',
  en: 'In the water they are already sitting together',
  draw(g, t, k) { // tram 14 along the quay and its reflection, which knows more
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = 110, d = k.spline(t, [[0, 0], [15, 3600], [30, 7600], [45, 11200], [60, 14600]]), cr = k.mix('#3FB4BC', bg2, .16);
    const together = k.seg(t, 39.4, 45, 'soft');
    const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
    k.bg(k.dark(bg, .2), k.mix(bg2, bg, .4)); 
    k.at(0, k.tall ? -60 : -118, 0, k.tall ? 1.3 : 1.42, () => {
    const above = mir => {
      mir ? k.circle(560, -225, 38, pale) : k.moon(560, -225, 38); strip(.03, 260, (x, r) => { k.blob([[x - 60, W, 1], [x + 90, -70 - r * 90], [x + 330, W, 1]], k.mix(bg, bg2, .6)); });
      strip(.1, 130, (x, r, i) => { const h = 90 + r * 170; k.box(x, W - h, 118, h, k.mix(bg, mid, .3 + .15 * (i % 2))); for (let a = 0; a < 6; a++) if (k.rand(i * 7 + a) > .5) k.box(x + 18 + (a % 3) * 32, W - h + 20 + (a >> 1) * 40, 14, 20, k.a(glow, .75), 2); });
      strip(.5, 520, x => { k.line([[x, W], [x, -250]], deep, 9); k.line([[x, -246], [x + 46, -262], [x + 74, -236]], deep, 6); k.circle(x + 76, -226, 15, glow); mir || k.glow(x + 76, -226, 120, glow, .7); });
      k.box(k.L, W - 14, k.W, 16, k.mix(mid, deep, .4)); k.line([[k.L, -272], [k.R, -272]], deep, 3, { smooth: false });
      const X = -430 + 14 * k.wob(t, 3, .3), sw = k.osc(t, 1.6) * 2; k.at(X, W - 20 + sw, 0, 1, () => {
        k.line([[430, -250], [390, -276], [440, -252 - sw - 0]], deep, 6, { smooth: false }); k.box(0, -238, 860, 226, cr, 30); k.box(0, -238, 860, 226, k.grain(k.a(deep, .6), 300, -130, 330, 20), 30); k.box(0, -66, 860, 16, pale); k.box(20, -254, 820, 20, k.dark(cr, .4), 9);
        k.clip(c => c.roundRect(28, -216, 800, 138, 12), () => {
          k.box(0, -230, 860, 180, k.mix(glow, pale, .2)); for (let i = 0; i < 9; i++) k.box(60 + i * 90, -120, 60, 70, k.mix(pop, deep, .35), 10);
          const him = { skin: '#D9A27C', hair: '#2A2230', style: 'short', topC: '#3D5AA0', scarf: '#E8E0CC' }, her = { skin: '#8A5A3E', hair: '#1E1820', style: 'curly', topC: '#D8506E' };
          const a = mir ? 1 : together, hx = k.lerp(236, 622, a), up = mir ? 0 : k.seg(t, 38.8, 39.6) * (1 - k.seg(t, 44.8, 45.6)), lean = mir ? .12 * k.seg(t, 12, 20) : .12 * k.seg(t, 48, 53), peek = mir ? 0 : k.keys(t, [[15, 0], [16, 1], [19, 1], [20, 0], [27, 0], [28, 1], [33, 1], [34, 0]]);
          k.person(hx - 28 * up, 30, 232, { look: him, amb: .1, face: 1, pose: 'sit', to: 'walk', u: up, dist: 386 * a, seat: .36, tilt: mir ? .1 : k.keys(t, [[8, .22], [11, -.05], [15, -.05], [16, .2], [20, .22], [26, -.05]]), lean: lean * (1 - up), mouth: mir ? .8 : k.lerp(.1, .8, k.seg(t, 45, 45.5)) });
          k.person(648, 30, 226, { look: her, amb: .1, face: mir ? -1 : k.turn(t, [[15.2, -1], [19.2, 1], [27.2, -1], [33.2, 1], [40.3, -1]], 1, .55), pose: 'sit', seat: .36, tilt: mir ? .1 : k.lerp(.16, .02, peek), lean, mouth: mir ? .9 : k.lerp(.1, .9, k.seg(t, 45, 45.5)) });
          k.person(372, 40, 240, { look: { skin: '#E3B596', hair: '#C9CED6', style: 'ring', topC: '#6F7C94', hat: 'brim', hatC: deep }, amb: .1, pose: 'sit', seat: .32, face: -1, tilt: .35 + .05 * k.osc(t, 4.5), eyes: 0 });
        });
        for (let i = 1; i < 6; i++) k.box(24 + i * 134, -220, 14, 146, cr); k.box(792, -216, 54, 138, k.mix(glow, pale, .5), 12); k.circle(826, -226, 20, pale); k.text('14', 826, -225, 25, deep, { weight: 800 });
        for (const x of [150, 250, 610, 710]) { k.circle(x, -8, 25, deep); k.at(x, -8, d / 25, 1, () => k.line([[-16, 0], [16, 0]], mid, 5)); } mir || k.glow(880, -40, 180, glow, .8); k.beam([[858, -52], [858, -28], [1300, 20], [1300, -120]], glow, .4); mir || k.glow(430, -150, 420, glow, .28);
      });
    };
    above(false);
    k.box(k.L, W, k.W, k.B, k.mix(bg, deep, .35)); k.reflect(W + 6, () => above(true), { alpha: .72, amp: 5, len: 58, speed: .7 });
    k.box(k.L, W, k.W, 26, k.mix(deep, mid, .25)); k.box(k.L, W, k.W, 4, k.mix(soft, mid, .4)); strip(.5, 130, x => k.circle(x, W + 13, 8, deep));
    k.range(16, i => { const y = W + 60 + (i * 47) % (k.B - W - 40), x = k.L + k.frac(k.rand(i) - d * (.0001 + y * 2e-7) + i * .1) * (k.W + 200) - 100; k.line([[x, y], [x + 70 + k.rand(i + 9) * 90, y]], k.a(i % 3 ? soft : glow, .3), 4); });
    });
    k.vignette(deep, .5);
  },
};
