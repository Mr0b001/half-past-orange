export default {
  uk: 'Нарешті хтось поправив мені горизонт',
  en: 'At last somebody has straightened my horizon',
  draw(g, t, k) { // POV: a small seascape looks out of its frame at Pylyp
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, gold = k.mix('#C9933F', bg, .3);
    const tl = k.keys(t, [[0, .16], [24, .16], [26, .1], [27.5, .1], [30, -.07], [32, -.07], [34.5, .02], [37, .02], [38.6, 0]]) + .004 * k.wob(t, 1, .4), near = k.keys(t, [[8, 0], [13, .55], [18, .55], [21, 1], [40, 1], [44, .6], [52, .6], [58.6, 0]]);
    const fr = k.tall ? [440, 900] : [640, 420];
    k.bg(k.dark(bg, .3), bg);
    k.at(0, 0, tl, 1.12, () => { // the room tilts, because we do
      const F = 330; k.box(-1400, -1300, 2800, F + 1300, k.mix(bg, bg2, .45)); k.box(-1400, F, 2800, 1500, k.dark(bg, .25)); k.range(15, i => { const x = -700 + i * 100; k.poly([[x, F], [x + 50, F], [x * 2.6 + 130, 1500], [x * 2.6, 1500]], k.a(bg2, .45)); });
      k.box(-150, -330, 300, 660, k.dark(bg, .4)); k.box(-110, -290, 220, 620, k.mix(deep, bg, .5)); k.box(-150, -330, 300, 16, k.mix(mid, bg, .3)); // doorway to further halls
      k.box(-60, -200, 120, 530, k.mix(bg, bg2, .6)); k.poly([[-60, 330], [60, 330], [110, 420], [-110, 420]], k.a(soft, .08));
      // the other pictures, all jealous
      const pic = (x, y, w, h, f, i) => { const tw = i === 1 ? -.05 : 0; k.at(x, y, tw, 1, () => { k.box(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36, gold, 6); k.box(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36, k.grain(k.a(deep, .85), 0, -h / 2, w, h), 6); k.clip([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], f); }); }, see = k.clamp(tl * 0 + k.wob(t, 3, .4));
      pic(-380, -90, 230, 320, () => { k.box(-120, -170, 240, 340, k.mix(pop, deep, .6)); k.face(0, -10, 74, { look: { skin: '#E5B79A', hair: '#5A2E22', style: 'bun', topC: '#234A44' }, view: 'front', turn: .6, gaze: [.6 + .3 * see, .3 * k.pulse(t, 21, 38, 1)], mouth: k.lerp(0, .5, k.pulse(t, 30, 44, 1)), brow: k.pulse(t, 28, 34, .6), amb: .35 }); }, 0);
      pic(390, -110, 250, 230, () => { k.box(-130, -120, 260, 240, k.mix('#5C7F5A', deep, .45)); k.oval(0, 90, 120, 26, 0, k.mix('#7A5238', deep, .3)); k.circle(-34, 44, 40, k.mix(pop, deep, .2)); k.circle(36, 52, 32, k.mix('#7FA85A', deep, .2)); k.blob([[70, 74], [84, 10], [96, -40], [108, 10], [116, 74]], k.mix(mid, soft, .3)); }, 1);
      // torchlight arrives before the man
      const x = k.spline(t, [[0, 10], [8, 40], [14, -30], [20, 0], [60, 0]]), r = k.lerp(34, 190, near), y = k.lerp(-110, -20, near) + 5 * k.wob(t, 5, .5), tr = 1 - .75 * k.seg(t, 20, 23);
      k.glow(x + 120, y + r, 700 * (0.4 + near), glow, .4 * tr);
      const smile = k.seg(t, 38.6, 40.5), P = k.cast.pylyp;
      const bust = k.seg(t, 9.7, 10) * (1 - k.seg(t, 52.7, 53)), whole = 1 - k.seg(t, 10, 10.3) + k.seg(t, 52.4, 52.7); // far away he is a whole man, near a face; he leaves backwards, admiring his work
      if (whole > 0) { const h = r / .08, man = (y0, a) => k.person(x, y0, h, { look: P, view: 'front', pose: 'stand', to: 'walk', u: t < 30 ? 1 - .999 * k.seg(t, 9.4, 9.8) : k.seg(t, 53, 53.5), dist: -t * 60, amb: .3 + .5 * k.seg(t, 55, 58.5), tilt: t < 30 ? -tl * .9 * k.seg(t, 9.2, 9.8) : 0, mouth: t < 30 ? -.1 : .55 }); g.save(); g.beginPath(); g.rect(0, 0, 0, 0); g.clip(); const hd = man(0).head; g.restore(); k.layer(() => man(y - hd[1]), { alpha: whole }); }
      if (bust > 0) k.layer(() => k.face(x, y, r, { look: P, view: 'front', turn: .28 * k.wob(t, 6, .3), tilt: -tl * .9 + .12 * k.pulse(t, 14, 20, 1) - .1 * k.pulse(t, 32, 37, 1), gaze: [.5 * k.wob(t, 7, .7), .1], eyes: k.blink(t, 3) * (1 - .5 * k.pulse(t, 15, 20, .8) - .5 * k.pulse(t, 35, 38.4, .5)), mouth: smile > 0 ? k.lerp(-.1, .55, smile) : [-.1, 'o', k.pulse(t, 14, 20, .3)], brow: k.lerp(k.pulse(t, 14, 24, 1) * .9 - .6 * k.pulse(t, 28, 38, 1), .4, smile), amb: .24 }), { alpha: bust });
    });
    // his hands on our frame, huge
    const come = k.seg(t, 22.2, 24.2, 'out'), leave = k.seg(t, 39.6, 41.4, 'in'), cl = k.seg(t, 24, 24.4) * (1 - k.seg(t, 39.2, 39.6)), hs = s => { const p = [s * (fr[0] + 6), 60 - s * tl * 620], q = leave > 0 ? k.arc(p, [s * (fr[0] + 420), 620], leave, 40) : k.arc([s * (fr[0] + 420), 620], p, come, 90); k.at(q[0], q[1], 0, [s, 1], () => { k.shadow(-20, 40, 150, 90, deep, .5); k.hand(158, 44, 270, { skin: k.cast.pylyp.skin, sleeve: k.cast.pylyp.topC, rot: -2.9, flip: true, amb: .2, curl: [.12 + .22 * cl, .1 + .36 * cl, .12 + .38 * cl, .16 + .4 * cl, .2 + .42 * cl] }); }); };
    // the inner edge of our own frame, and the sea we carry
     const [W, H] = fr; for (const [a, b, c, d] of [[k.L - 5, k.T - 5, k.W + 10, k.H / 2 - H + 5], [k.L - 5, H, k.W + 10, k.H], [k.L - 5, k.T, k.W / 2 - W + 5, k.H], [W, k.T, k.W, k.H]]) { k.box(a, b, c, d, gold); }
    for (const s of [-1, 1]) { k.box(s > 0 ? W + 60 : k.L - 5, k.T, k.R - W, k.H, k.grain(k.a(k.dark(gold, .5), .8), s * (W + 60), -200, s * (W + 420), 300)); for (let i = -11; i < 12; i++) { const y = i * 92; k.at(s * (W + 135), y, 0, [s, 1], () => { k.blob([[-46, 34], [-20, -30], [30, -38], [52, 0], [24, 34], [4, 12], [-8, 40]], k.dark(gold, .22)); k.line([[-40, 28], [-14, -22], [28, -28], [42, 0]], k.light(gold, .22), 5); }); } }
    k.box(-W, -H, 2 * W, 2 * H, null, 0, k.dark(gold, .45), 14); k.box(-W - 26, -H - 26, 2 * W + 52, 2 * H + 52, null, 0, k.light(gold, .2), 6); k.range(40, i => { const x = k.L + (i + .5) * k.W / 40; k.circle(x, H + 46, 9, k.dark(gold, .25)); k.circle(x, -H - 46, 9, k.dark(gold, .25)); });
    k.clip([[-W, -H], [W, -H], [W, H], [-W, H]], () => { const sl = v => 300 + 60 * (k.tall ? 5 : 0) + v; k.range(3, j => { const p = [[-W - 10, H + 60]]; for (let x = -W - 10; x <= W + 60; x += 60) p.push([x, sl(j * 44) + 12 * k.sin(x / 90 + t * (1 + j * .3) + j * 2) + (x) * Math.tan(-tl * .0)]); p.push([W + 70, H + 60]); k.blob(p, k.a([k.mix(mid, '#2C7A86', .5), k.mix(bg2, '#2C7A86', .4), k.mix(bg, '#1F5A66', .4)][j], .92)); }); const bx = -250 + 40 * k.osc(t, 14), by = sl(20) + 9 * k.sin(t * 1.4); k.at(bx, by, .07 * k.sin(t * 1.4 + 1) + tl * .5 * (1 - 0), 1, () => { k.blob([[-70, -10, 1], [70, -10, 1], [46, 24], [-46, 24]], k.mix('#7A4630', deep, .1)); k.line([[0, -10], [0, -150]], deep, 6); k.poly([[8, -146], [8, -24], [78, -24]], pale); k.poly([[-6, -130], [-6, -24], [-50, -24]], k.mix(pale, soft, .5)); }); });
    if (come > 0 && leave < 1) { hs(1); hs(-1); }
    k.vignette(deep, .55);
  },
};
