export default {
  uk: 'Апельсин іде до школи, але без зошита',
  en: 'The orange is off to school, without a notebook',
  draw(g, t, k) { // a school bag cut open while its owner runs
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, sp = k.keys(t, [[0, 0], [60, 1]]), d = k.spline(t, [[0, 0], [12, 3200], [24, 8200], [40, 15200], [47, 17200], [60, 20400]]), ph = d / 178 * k.PI, B = k.abs(k.sin(ph)), run = k.keys(t, [[0, .55], [10, .7], [14, 1], [40, 1], [47, .5], [60, .45]]), up = -34 * B * run, lag = q => -k.abs(k.sin(ph - q)) * run;
    k.bg(k.mix(bg2, pale, .4), bg2, bg); const strip = (s, w, f) => { const o = d * s, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + s * 900), i); };
    strip(.05, 240, (x, r) => k.box(x, 60 - r * 300, 240, 900, k.mix(bg, mid, .16))); strip(.16, 420, (x, r, i) => { k.box(x, -160 - r * 160, 330, 900, k.mix(bg, mid, .28 + .08 * (i & 1)), 6); k.range(4, q => k.box(x + 40 + (q % 2) * 140, -110 - r * 160 + (q >> 1) * 170, 80, 110, k.a(glow, .5), 6)); }); strip(.5, 700, (x, r) => { k.box(x, k.T, 30, k.H, k.a(mid, .45)); }); k.box(k.L, 440, k.W, k.B, k.mix(bg, mid, .45));
    k.at(-70, up, .03 * k.sin(ph) * run, 1, () => {
      // the owner: a yellow raincoat with a hood, hair, one ear
      const c = '#F2C84B', hoodSag = 10 * lag(1.2) , co = [[230, -190], [330, -240], [470, -200], [540, -20], [560, 300], [600, 700], [660, 1300, 1], [170, 1300, 1], [200, 200]];
      k.tube([[330, -300], [330, -200]], 90, '#C98A60'); k.blob(co, c); k.blob(co, k.grain('#B98A1E', 420, -40, 220, 420)); const hd = [[210, -350], [250, -466], [340, -500], [440, -470], [480, -380], [440, -290], [330, -268], [240, -290]]; k.blob(hd, '#C98A60'); k.blob([[200, -330], [196, -470], [320, -560], [450, -520], [470, -440], [380, -430], [330, -350], [260, -290]], '#3A2622'); k.blob([[200, -330], [196, -470], [320, -560], [450, -520], [470, -440], [380, -430], [330, -350], [260, -290]], k.grain('#1E1218', 340, -480, 200, -330)); k.oval(356, -372, 22, 32, .1, '#B9774E'); k.line([[455, -392], [470, -386]], deep, 8); k.oval(476, -356, 24, 17, .15, '#C98A60'); k.line([[440, -326], [462, -322]], '#7A2F38', 7);
      k.hand(552, -44 + 90 * k.sin(ph * .5), 118, { rot: .15 + .35 * k.sin(ph * .5), skin: '#C98A60', pose: 'grip' }); k.tube([[300, -140], [420, -60 + 40 * k.sin(ph * .5)], [560, -40 + 90 * k.sin(ph * .5)]], [100, 84, 66], k.dark(c, .06));
      // orange that has already changed address sits in the hood
      const inHood = t > 48.4, oj = 18 * lag(.9); const hood = [[120, -250 + hoodSag], [150, -150], [250, -110], [330, -170], [350, -260, 1], [280, -226 + hoodSag], [190, -230 + hoodSag]]; k.blob([[120, -250 + hoodSag], [200, -290 + hoodSag], [300, -280], [350, -260], [250, -160]], k.dark(c, .4)); if (inHood) k.orange(206, -262 + oj + hoodSag, 52, { rot: .4 + .2 * k.sin(ph) });
      const drawHood = () => { k.blob(hood, c); k.blob(hood, k.grain('#B98A1E', 240, -220, 200, -120)); };
      if (inHood) drawHood();
      // bag: shell, straps, cut face
      k.line([[150, -170], [260, -190], [320, -60], [270, 170], [150, 260]], k.dark(pop, .35), 34); const shell = [[-430, -190], [-380, -240], [120, -250], [180, -200], [196, 330], [150, 384], [-390, 384], [-440, 330]]; k.blob(shell, k.dark(pop, .25)); const cut = [[-404, -196], [-370, -214], [110, -222], [152, -190], [166, 318], [134, 352], [-376, 352], [-408, 318]]; k.blob(cut, k.mix(soft, pop, .16)); k.blob(cut, k.grain(k.a(pop, .35), -60, 40, 160, 360));
      const J = (q, a) => a * lag(q); 
      k.clip(cut, () => {
        // books stand, lean, clap
        const bk = [['#5B86C9', 58, 440], ['#7FB7A6', 44, 400], ['#D9B25A', 70, 466], ['#B65B7A', 40, 380]]; let x = -392; bk.forEach(([c2, w, h], i) => { const y = 352 + J(.3 + i * .25, 22), r = .035 * k.sin(ph + i) * run; k.at(x + w / 2, y, r, 1, () => { k.box(-w / 2, -h, w, h, c2, 5); k.box(-w / 2, -h, w, h, k.grain(k.dark(c2, .45), 0, -h * .7, w / 2 + 10, 0), 5); k.box(-w / 2 + 8, -h + 30, w - 16, 14, k.a(pale, .8)); k.box(-w / 2 + 8, -h + 54, w - 16, 6, k.a(pale, .8)); }); x += w + 8; });
        // copybook sheets with a dog-ear
        k.at(-88, 352 + J(.6, 18), .06 * k.sin(ph + 2) * run, 1, () => { k.range(3, i => { k.box(-34 + i * 11, -330 + i * 12, 60, 330 - i * 12, k.mix(pale, mid, .1 * i), 3); }); k.range(8, i => k.line([[-4, -270 + i * 34], [42, -270 + i * 34]], k.a('#5B86C9', .5), 3)); });
        // lunch box, thermos, pencil case, stray things
        const lid = -.5 * k.seg(t, 9, 11) - .12 * B * run; k.at(38, 352 + J(.4, 24), 0, 1, () => { k.box(-92, -110, 190, 110, '#7FB7A6', 12); k.box(-80, -96, 166, 84, k.mix(pale, '#7FB7A6', .3), 8); k.box(-68, -60, 88, 44, '#D9A05A', 10); k.box(-68, -44, 88, 10, '#94B45C'); k.box(-68, -36, 88, 8, '#C4504A'); k.at(-92, -108, lid, 1, () => k.box(0, -16, 190, 18, k.dark('#7FB7A6', .15), 8)); });
        k.at(118, 226 + J(.9, 34), .1 * k.sin(ph + 1) * run, 1, () => { k.box(-26, -160, 52, 170, '#35507A', 14); k.box(-22, -194, 44, 40, pale, 8); k.box(-26, -90, 52, 14, pale); });
        k.range(6, i => { const a = 60 + 50 * k.rand(i), X = -150 + i * 44, y = 120 - 40 * (i % 2) + a * 1.7 * lag(i * .5) * k.clamp(run * 1.3 - .2); k.at(X, y + 70, i + ph * .25 * (i % 2 ? 1 : -1), 1, () => { if (i % 3 === 0) { k.box(-46, -8, 80, 15, ['#D9A227', '#5B86C9'][i / 3], 2); k.poly([[34, -8], [54, -1], [34, 7]], '#EAD6A8'); } else if (i % 3 === 1) { k.circle(0, 0, 17, k.mix('#7FB7A6', pale, .3)); k.oval(0, 0, 6, 15, .4, '#5B86C9'); } else { k.box(-18, -12, 36, 24, pale, 6); k.box(-18, -12, 16, 24, '#5B86C9', 6); } }); });
      }, true);
      // the flap: buckle gives up a little after twenty seconds
      const fl = k.keys(t, [[21, 0], [22, .5], [40, .55], [43.4, .8], [45, 1], [48, .3], [60, .25]]) * (1 + .15 * k.sin(ph)); 
      // orange climbs: every step gets it a floor higher
      const P = [[0, [40, 214]], [10, [40, 208]], [13, [-8, 130]], [17, [30, 70]], [22, [-60, 40]], [27, [-24, -40]], [32, [40, -90]], [38, [16, -130]], [43, [10, -150]], [45, [10, -200]], [46.8, [110, -430]], [48.4, [206, -272]]], [ox, oy] = k.spline(k.min(t, 48.4), P), hop = t < 45 ? 74 * lag(1.1) * k.clamp((t - 8) / 4) : 0; if (!inHood) k.orange(ox, oy + hop, 52, { rot: d / 420 });
      if (!inHood) drawHood();
      k.at(150, -228, 0, 1, () => { const a = 1.0 * fl; k.at(0, 0, a, 1, () => { k.blob([[20, -12], [-300, -26], [-560, -10], [-600, 40], [-598, 90], [-560, 96], [-540, 30], [-300, 14], [20, 22]], pop); k.blob([[20, -12], [-300, -26], [-560, -10], [-600, 40], [-598, 90], [-560, 96], [-540, 30], [-300, 14], [20, 22]], k.grain('#8A2B3E', -300, -20, -300, 60)); k.box(-606, 60, 50, 52, '#E3C25A', 8); }); }); k.box(-452, -130, 34, 60, '#E3C25A', 8);
      k.range(4, i => k.line([[-400 + i * 150, 366], [-330 + i * 150, 366]], k.a(pale, .8), 5));
      k.at(-452, 150, .5 * k.sin(ph - .8) * run, 1, () => { k.line([[0, 0], [0, 40]], deep, 4); k.circle(0, 62, 24, '#5B86C9'); k.circle(-7, 57, 4, pale); k.circle(8, 57, 4, pale); }); // key-ring monster
    });
  },
};
