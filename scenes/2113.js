export default {
  uk: 'Крапля чекає паузи, щоб упасти',
  en: 'The drop waits politely for a rest in the music',
  draw(g, t, k) { // macro: trumpet
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, br = k.mix(glow, '#B9793F', .35), sh = k.mix('#7A3E2A', deep, .3), rest = k.pulse(t, 35, 41, .5), FALL = 38, play = 1 - rest;
    k.bg(k.mix(bg, deep, .3), k.mix(bg2, pop, .2), k.mix(mid, deep, .3)); k.range(16, i => k.circle(k.lerp(k.L, k.R, k.rand(i)) + 8 * k.wob(t, i, .3), k.lerp(-460, 250, k.rand(i + 30)), 26 + 60 * k.rand(i + 60), k.a([glow, pop, soft][i % 3], .1 + .05 * k.osc(t, 4 + i % 4, i * .2)))); k.beam([[-260, k.T], [-60, k.T], [420, 500], [-420, 500]], pale, .24);
    // floorboards far below
    k.box(k.L, 408, k.W, k.B, k.mix(mid, '#7A3E2A', .35)); k.range(20, i => k.line([[(i - 10) * 90, 408], [(i - 10) * 210, k.B]], k.a(deep, .5), 4)); k.box(k.L, 402, k.W, 8, k.a(glow, .25));
    const ph = k.floor(t / .6), fp = k.frac(t / .6), pat = i => (k.rand(i[0] * 3.1 + i[1] * 17) > .5 ? 1 : 0), v = [0, 1, 2].map(i => play * k.lerp(pat([i, ph - 1]), pat([i, ph]), k.seg(fp, 0, .3))), hum = play * k.sin(t * 50) * 1.6;
    k.at(0, 40, 0, .86, () => { k.at(0, -20 + hum, -.045 + .012 * k.osc(t, 6), 1, () => {
      const pipe = (p, w, sm = true) => { k.line(p, sh, w, { smooth: sm }); k.line(p.map(([x, y]) => [x, y - w * .05]), br, w * .82, { smooth: sm }); k.line(p.map(([x, y]) => [x, y - w * .24]), k.a(pale, .75), w * .12, { smooth: sm }); };
      // main tubes: long loop with a bow at the left
      pipe([[1300, -70], [-300, -70], [-440, -40], [-486, 70], [-440, 184], [-300, 214], [1300, 214]], 66);
      pipe([[-1300, -168], [-900, -168], [1300, -168]], 40, false);
      for (const x of [-250, 330]) { for (const y of [-112, 172]) { k.box(x, y, 44, 84, k.lin(0, y, 0, y + 84, sh, br, [.3, pale], [.5, br], sh), 6); for (const e of [0, 36]) k.box(x + e - 2, y - 4, 12, 92, k.lin(0, y, 0, y + 90, br, [.3, '#FFFFFF'], [.55, br], sh), 5); } }
      // valves
      [0, 1, 2].forEach(i => { const x = -130 + i * 150, d = v[i] * 62; k.box(x - 11, -372 + d, 22, 150, k.mix(pale, soft, .4)); k.box(x - 5, -372 + d, 5, 150, '#FFFFFF'); k.oval(x, -376 + d, 42, 13, 0, sh); k.oval(x, -382 + d, 42, 13, 0, k.mix(pale, soft, .15)); k.oval(x, -384 + d, 30, 8, 0, pale);
        const c = k.lin(x - 58, 0, x + 58, 0, sh, br, [.32, pale], [.5, br], sh); g.fillStyle = c; g.beginPath(); g.roundRect(x - 58, -236, 116, 540, 16); g.fill(); k.box(x - 64, -246, 128, 34, k.lin(x - 64, 0, x + 64, 0, sh, br, [.3, '#FFFFFF'], [.5, br], sh), 9); k.box(x - 64, 278, 128, 40, k.lin(x - 64, 0, x + 64, 0, sh, br, [.3, pale], [.5, br], sh), 12); for (const y of [-150, 40, 200]) k.box(x - 58, y, 116, 6, k.a(sh, .6)); });
      // reflections of the band in the brass
      k.range(3, i => k.oval(-94 + i * 150, 110 + 6 * k.osc(t, 1.2, i * .3), 9, 34, 0, k.a(pop, .55)));
      // fingers
      { const sk = '#8A5A3E', dk = k.dark(sk, .24), hy = 10 * (v[0] + v[1] + v[2]) - 20 * rest, limb = (p, w) => { k.tube(p, w.map(a => a + 7), dk); k.tube(p, w, sk); const e = p[p.length - 1][0]; k.tube(p, w, k.grain(k.a(k.dark(sk, .4), .6), e + 4, 0, e + 74, 26)); };
        k.tube([[1300, -900], [640, -716 + hy]], [250, 190], k.mix(deep, mid, .35)); k.tube([[690, -730 + hy], [630, -712 + hy]], 204, k.mix(pale, soft, .4)); // cuff
        limb([[610, -690 + hy], [420, -600 + hy], [430, -520], [388, -470]], [90, 70, 56, 44]); // the little finger hooks the ring
        [2, 1, 0].forEach(i => { const x = -130 + i * 150, y = -396 + v[i] * 62 - 24 * rest, b = v[i] * 26; limb([[x + 260 - i * 26, -640 + hy], [x + 120, -652 + b - 14 * rest], [x + 34, -560 + b * 1.6 - 18 * rest], [x + 2, y - 20]], [98, 88, 76, 66]); k.oval(x - 13, y - 34, 12, 20, .32, k.light(k.mix(sk, '#F6C3B4', .45), .2)); for (const e of [0, 9]) k.line([[x + 18 - e, -588 + b * 1.6 + e - 18 * rest], [x + 62 - e, -560 + b * 1.6 + e - 18 * rest]], k.a(dk, .7), 3); });
        const q = [[70, -688 + hy], [250, -742 + hy], [460, -768 + hy], [660, -790 + hy], [660, -640 + hy], [480, -592 + hy], [300, -588 + hy], [150, -604 + hy]]; k.blob(q, sk); k.blob(q, k.grain(k.a(k.dark(sk, .42), .7), 300, -700 + hy, 330, -560 + hy)); }
      // water key
      k.box(-420, 236, 60, 26, sh, 6); k.line([[-398, 262], [-320, 286], [-240, 262]], br, 12); k.circle(-398, 262, 17, br); k.line([[-330, 250], [-318, 262], [-330, 272], [-318, 282]], soft, 5);
    });
    // the drop: grows, trembles, sees the room upside down, falls into the silence
    const DX = -400, DY = 262, drop = (y, r, q) => { const b = [[DX, y - r * (1.6 + q), 1], [DX + r * .9, y + r * .1], [DX, y + r], [DX - r * .9, y + r * .1]]; k.blob(b, k.mix(pale, '#8FC7DA', .4)); k.blob(b, k.grain(k.a(mid, .8), DX, y - r, DX + r * .6, y + r * 1.2)); k.clip(b, () => { k.circle(DX, y + r * .45, r * .52, k.a(glow, .75)); k.box(DX - r, y - r * .3, r * 2, r * .22, k.a(pop, .5)); }, true); k.oval(DX - r * .34, y - r * .25, r * .14, r * .26, .4, '#FFFFFF'); };
    const cyc = (a, b, r0) => { const u = k.seg(t, a, b, 'out2'); return r0 * u; }; if (t < FALL) { const r = 14 + cyc(0, 30, 44), tr = play * 5 * k.sin(t * 27); drop(DY + r * 1.25 + tr + 10 * k.seg(t, 35, FALL, 'in2'), r, .15 + .5 * k.seg(t, 35, FALL)); } else { const u = t - FALL, y = DY + 78 + 900 * u * u; if (y < 640) k.clip([[DX - 200, k.T], [DX + 200, k.T], [DX + 200, 464], [DX - 200, 464]], () => drop(y, 58 - 8 * u, .1)); const h = u - .36; if (h > 0) { k.range(4, i => { const w = k.clamp(h / 3 - i * .12); if (w > 0 && w < 1) k.oval(DX, 462, 40 + 420 * w, (40 + 420 * w) * .13, 0, null, k.a(pale, .8 * (1 - w)), 7 * (1 - w) + 1); }); k.range(13, i => { const a = -k.PI * (.12 + .76 * k.rand(i)), s = 260 + 260 * k.rand(i + 9), x = DX + k.cos(a) * s * h, yy = 460 + k.sin(a) * s * h + 700 * h * h; if (yy < 466 && h < 1.2) k.circle(x, yy, 5 + 8 * k.rand(i + 3), pale); }); } const r = 6 + cyc(41, 60, 26); if (t > 40) drop(DY + r * 1.25 + play * 3 * k.sin(t * 27), r * k.seg(t, 40, 42), .15); } });
    k.vignette(deep, .55);
  },
};
