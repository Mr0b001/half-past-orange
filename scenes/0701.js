export default {
  uk: 'Будильник теж не виспався',
  en: 'The alarm clock didn’t sleep well either',
  draw(g, t, k) { // macro: it rings itself off the bedside table
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 270;
    k.bg(k.mix(bg, mid, .12), bg2); k.range(12, i => k.box(-1200 + i * 210, k.T, 96, k.H, k.a(pale, .22))); // wallpaper
    k.blend('soft-light', () => k.poly([[k.L, -420 + t * 5], [500, -600 + t * 3], [900, -300 + t * 4], [k.L, 240 + t * 6]], k.a(glow, .9)));
    k.at(k.tall ? 160 - 90 * k.seg(t, 7, 26, 'lin') - 150 * k.seg(t, 30, 43) + 150 * k.seg(t, 46.5, 53) : 0, k.tall ? 27 : 0, 0, k.tall ? .9 : 1, () => {
    // pillow and a sleeping shape behind
    const ringUp = k.pulse(t, 7.4, 9.5, .7) + k.pulse(t, 31.3, 35, .7), br = 16 * k.osc(t, 5.2), qu = [[-1200, 20 - br], [-900, -120 - br], [-690, -40 - br * 1.3 - 40 * ringUp], [-590, 110 - br * .4 - 34 * ringUp], [-560, 300], [-1200, 320]]; k.blob(qu, pale); const pil = [[-760, 190], [-700, 60], [-520, 40], [-420, 90], [-396, 200], [-420, 282], [-760, 300]]; k.blob(pil, k.mix(pale, pop, .16)); k.blob(pil, k.grain(k.a(mid, .5), -560, 80, -480, 330)); const hd = -14 * ringUp; k.at(-520, 150 + hd * .4 - br * .2, -.12 + .1 * ringUp, 1, () => { k.blob([[-120, 40], [-96, -60], [-20, -104], [60, -84], [96, -10], [70, 66], [-60, 90]], '#5A3424'); k.blob([[-120, 40], [-96, -60], [-20, -104], [60, -84], [96, -10], [70, 66], [-60, 90]], k.grain('#2E1712', 20, -60, -80, 90)); k.range(5, i => k.tube([[-20 + i * 16, -84 + i * 5], [6 + i * 20, -128 + i * 14 + 5 * k.wob(t, i, .6)], [44 + i * 18, -126 + i * 24]], [20, 13, 3], '#5A3424')); }); k.blob(qu, pale); k.blob(qu, k.grain(k.a(mid, .5), -760, 0, -640, 330)); for (const s of [0, 1]) k.line([[k.L, 60 + s * 70 - br], [-800, 20 + s * 80 - br], [-610, 120 + s * 70]], k.a(mid, .35), 7);
    const top = k.mix(mid, soft, .25), edge = 330; k.box(-1500, Y, edge + 1500, 70, top, [0, 26, 26, 0]); k.box(-1500, Y, edge + 1500, 70, k.grain(k.a(deep, .5), 0, Y + 6, 0, Y + 90), [0, 26, 26, 0]); k.box(-1500, Y + 70, edge - 60 + 1500, k.B, k.mix(mid, deep, .25)); k.box(-330, Y + 130, 420, 190, k.mix(mid, deep, .12), 14); k.circle(-120, Y + 225, 22, glow);
    // glass of water: rings from the ringing
    const ring = k.pulse(t, 7, 26, .3) + k.pulse(t, 31, 43.4, .2), amp = ring * (t > 31 ? 1.5 : 1);
    k.box(-440, 96, 116, 178, k.a(pale, .55), [8, 8, 20, 20]); k.box(-434, 150, 104, 118, k.a(pop, .3), [2, 2, 16, 16]); const wl = []; for (let i = 0; i <= 12; i++) wl.push([-434 + i * 8.7, 150 + amp * 5 * k.sin(i * 1.3 + t * 40)]); k.line(wl, pale, 6);
    // clock path: shuffles while ringing, tips, falls into a hand
    const walk = -120 + 330 * k.seg(t, 7, 26, 'lin') + 118 * k.seg(t, 31, 42.6, 'lin'), tip = k.seg(t, 40, 43.4, 'in2'), fall = k.seg(t, 43.2, 43.95, 'in2'), up = k.seg(t, 47, 52);
    const jx = ring * 5 * k.sin(t * 57), jy = -ring * 9 * k.abs(k.sin(t * 39)), hush = t > 26 && t < 31 ? k.sin((t - 26) * 9) * Math.exp(-(t - 26) * 1.6) : 0;
    const caught = k.seg(t, 43.95, 44.6, 'out'), x = k.lerp(walk + jx + 70 * fall, 160, up), y = k.lerp(Y + jy + 250 * fall + 26 * k.sin(caught * k.PI), Y - 40, up) - 0, rot = ring * .05 * k.sin(t * 31) + hush * .05 + .42 * tip + .25 * fall - .55 * up - (1 - 0) * 0;
    const hy = k.lerp(Y + 760, 0, k.seg(t, 42.4, 43.9, 'out'));
    const clock = () => { const R = 168;
      for (const s of [-1, 1]) { k.line([[s * 86, -58], [s * 118, -6]], deep, 26); k.circle(s * 118, -10, 14, deep); }
      k.line([[-70, -350], [-50, -430], [50, -430], [70, -350]], deep, 13); const ham = ring > .2 ? k.sin(t * 62) : 0; k.line([[0, -340], [ham * 26, -402]], deep, 10); k.box(ham * 34 - 26, -424, 52, 28, deep, 8);
      for (const s of [-1, 1]) k.at(s * 104, -330 + ring * 3 * k.sin(t * 50 + s), s * .62, 1, () => { k.line([[0, 0], [0, 40]], deep, 12); k.blob([[-74, 8, 1], [-58, -48], [0, -76], [58, -48], [74, 8, 1]], '#E9A92B'); k.blob([[-74, 8, 1], [-58, -48], [0, -76], [58, -48], [74, 8, 1]], k.grain('#A8651C', -10, -40, 60 * s, 30)); k.oval(-24, -44, 18, 8, -.5, k.a(pale, .7)); });
      const sn = 1 + (1 - k.min(1, ring * 3)) * .022 * k.osc(t, 3.1); g.save(); g.scale(sn, sn); k.circle(0, -190, R + 22, pop); k.circle(0, -190, R + 22, k.grain(k.dark(pop, .45), -30, -230, 130, -20)); k.clock(0, -190, R, { face: pale, rim: k.dark(pop, .15), ink: deep, second: '#D8456A' });
      // sleepy lids over the dial
      const lid = k.keys(t, [[0, .62], [6.6, .7], [7, 0], [26, 0], [28, .55], [30.7, .62], [31, 0], [43, 0], [46, .2], [54, .72]]); if (lid > .01) k.clip(c => c.arc(0, -190, R, 0, k.TAU), () => { k.box(-R, -190 - R, 2 * R, 2 * R * lid * .62, k.mix(pop, soft, .4)); k.line([[-R, -190 - R + 2 * R * lid * .62], [0, -190 - R + 2 * R * lid * .62 + 16], [R, -190 - R + 2 * R * lid * .62]], deep, 7); }); g.restore(); };
    if (fall === 0) k.shadow(walk, Y + 8, 170, 15); 
    const hand = (front) => { if (hy > 700) return; const hx = k.lerp(420, x + 90, up), yy = k.lerp(Y + 262 + 20 * caught, y + 16, up) + hy; if (!front) k.hand(hx + 200, yy + 10, 300, { rot: k.PI, flip: true, curl: [.1, .16, .14, .14, .2], sleeve: '#7D8FC4', amb: 0 }); else k.at(0, 0, 0, 1, () => k.tube([[hx + 80, yy - 6], [hx - 10, yy - 70], [hx - 26, yy - 130]], [60, 52, 40], '#D9A27C')); };
    hand(false); k.at(x, y, rot, 1, clock); if (t > 43.6) hand(true);
    if (ring > .1) k.range(6, i => { const u = k.loop(t, .55, i / 6), s = i % 2 ? 1 : -1; g.beginPath(); g.arc(walk + s * 100, -80, 130 + 190 * u, s > 0 ? -1.1 : k.PI + .5, s > 0 ? -.5 : k.PI + 1.1); g.strokeStyle = k.a('#E9A92B', .75 * (1 - u) * ring); g.lineWidth = 9; g.stroke(); });
    }); k.vignette(mid, .4);
  },
};
