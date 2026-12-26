export default {
  uk: 'Без квитка, без батьків, без зупинки',
  en: 'No ticket, no parents, no stop to get off at',
  draw(g, t, k) { // the orange travels under the benches of tram 14
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, R = 74, F = 330, X = q => k.spline(q, [[0, -560], [3, -470], [12, -120], [16, 10], [19, -30], [24, -260], [28, -300], [36, 140], [41, 330], [44, 352], [47, 352], [52, 96], [55, 70], [60, 66]]), x = X(t), tl = k.spline(t, [[0, .02], [8, .035], [17, -.03], [25, -.03], [31, .04], [42, .03], [48, -.035], [55, 0], [60, 0]]);
    k.at(0, 60, tl, 1.07, () => {
      const wall = k.mix(bg, mid, .3); k.bg(wall); k.box(-1300, -1300, 2600, 1300 + F - 170, wall); k.box(-1300, -470, 2600, 300, k.mix(pop, mid, .3)); k.box(-1300, -200, 2600, 30, k.mix(pop, deep, .4)); k.range(5, i => k.box(-1150 + i * 470, -470, 440, 262, k.mix(pop, bg2, .12), 26)); k.range(5, i => k.box(-1150 + i * 470, -470, 440, 262, k.grain(k.a(k.dark(pop, .45), .9), -930 + i * 470, -430, -900 + i * 470, -170), 26)); if (k.tall) k.range(3, i => { k.box(-520 + i * 360, -980, 330, 400, k.mix(glow, pale, .3), 20); });
      k.box(-1300, F - 170, 2600, 24, k.mix(mid, deep, .3)); k.range(8, i => { const X0 = -1200 + i * 330; k.box(X0, -150, 210, 250, k.mix(wall, deep, .22), 10); k.range(5, j => k.line([[X0 + 24, -110 + j * 40], [X0 + 186, -110 + j * 40]], k.a(deep, .3), 8)); });
      const fl = k.mix(mid, deep, .1); k.box(-1300, F - 160, 2600, 1500, fl); k.range(30, i => { const a = -1500 + i * 104; k.line([[a, F - 160], [a * 1.7, F + 700]], k.a(soft, .16), 7); }); k.box(-1300, F - 160, 2600, 700, k.grain(k.a(deep, .5), 0, F, 0, F + 520));
      // windows sweep light over the floor
      k.range(4, i => { const u = ((t * 190 + i * 620) % 2480) - 1240; k.blend('screen', () => k.poly([[u, F - 160], [u + 250, F - 160], [u + 130, F + 420], [u - 260, F + 420]], k.a(glow, .2))); });
      // feet: each pair lifts for the traveller and goes on sleeping
      const near = c => k.clamp(1.25 - k.abs(x - c) / 175) , leg = (cx, ph, o) => { const l = near(cx) * o.lift, sl = .5 * k.osc(t, 5, ph); for (const s of [-1, 1]) { const fx = cx + s * o.gap, y = F - 34 - 118 * k.E.soft(l) * (s > 0 ? 1 : .92) - sl, tp = -262; k.tube([[cx + s * o.gap * .9, tp], [cx + s * o.gap, (tp + y) / 2], [fx, y - 20]], o.w, o.pant); k.at(fx, y, -.24 * l, 1, () => o.shoe(s)); } };
      const shoeA = (c, sole, d = 1) => s => { const q = [[-34, -46, 1], [30, -46, 1], [36, -14], [d * 84, -4], [d * 98, 22], [d * 92, 34, 1], [-40, 34, 1], [-42, 0]]; k.blob(q, c); k.blob(q, k.grain(k.dark(c, .45), 20, -30, -30, 40)); k.box(-44, 28, 142, 13, sole, 5); k.line([[20, -30], [52, -14]], sole, 5); };
      const body = (cx, W, c, i, sk, look, top = -640) => { const br = 5 * k.osc(t, 4.6, i * .3), b = [[cx - W, -236], [cx - W - 10, -400], [cx - W * .84, top + 30 + br], [cx - W * .3, top - 14 + br], [cx + W * .3, top - 14 + br], [cx + W * .84, top + 30 + br], [cx + W + 10, -400], [cx + W, -236]]; k.at(cx + .1, top - 60 + br, .16 * (i % 2 ? 1 : -1) + .03 * k.osc(t, 5.3, i * .2), 1, () => k.face(0, 0, 66, { look, view: 'front', bust: false, eyes: 0, mouth: .1, tilt: 0 })); k.blob(b, c); k.blob(b, k.grain(k.dark(c, .45), cx - W * .2, -560, cx + W, -240)); for (const s of [-1, 1]) k.tube([[cx + s * W * .92, top + 90 + br], [cx + s * (W + 14), -420], [cx + s * 30, -318]], [54, 50, 40], k.dark(c, .12)); k.oval(cx - 14, -314, 28, 20, .2, sk); k.oval(cx + 14, -308, 28, 20, -.2, k.dark(sk, .06)); };
      body(-480, 112, '#5F7096', 0, '#E0A57F', { skin: '#E0A57F', hair: '#5A3A2A', style: 'short', stache: 1 }); body(-215, 88, '#A8486A', 1, '#D9A78C', { skin: '#D9A78C', hair: '#3A2430', style: 'bob' }); body(60, 122, '#4F8A84', 2, '#A9714C', { skin: '#A9714C', hair: '#2B2028', style: 'bald', beard: 1 }); body(560, 116, '#8A6498', 3, '#8A5A3E', { skin: '#8A5A3E', hair: '#2B2028', style: 'afro' });
      leg(-480, 0, { lift: 1, gap: 52, w: [92, 84, 70], pant: '#5A6A8A', shoe: shoeA(deep, pale) });
      leg(-215, .3, { lift: 1, gap: 40, w: [66, 56, 42], pant: '#D9A78C', shoe: s => { k.blob([[-28, -26, 1], [24, -26, 1], [40, -6], [80, 14], [76, 34, 1], [40, 30], [-14, 14], [-20, 36, 1], [-34, 36, 1]], '#8E3A5E'); } });
      leg(60, .6, { lift: 1, gap: 58, w: [108, 100, 92], pant: '#4F7F7A', shoe: shoeA('#A8623E', '#EBD3B0') });
      // small feet that do not reach the floor
      body(300, 70, '#5E8F94', 4, '#EBC2A4', { skin: '#EBC2A4', hair: '#8A4A2A', style: 'pony', kid: 1 }, -520); const sw = .14 * k.osc(t, 2.6); for (const s of [-1, 1]) k.at(300 + s * 34, -250, sw * s * (1 - k.pulse(t, 40, 50, 1)) + (s < 0 ? -.5 * k.pulse(t, 43.5, 48, .8) + .35 * k.pulse(t, 46.6, 48.4, .5) : 0), 1, () => { k.tube([[0, 0], [0, 260], [0, 390]], [60, 48, 40], '#E3C15C'); const b = [[-30, 380, 1], [26, 380, 1], [34, 440], [74, 456], [72, 482], [-32, 482]]; k.blob(b, s < 0 ? '#F3E6D6' : '#5E8F94'); if (s < 0) k.range(3, i => k.line([[-28, 394 + i * 18], [28, 394 + i * 18]], '#5E8F94', 7)); });
      k.at(430, F + 60, .2, 1, () => { k.blob([[-70, -20], [-50, -46], [20, -40], [60, -26], [70, 0], [-60, 4]], '#5E8F94'); k.oval(-44, -30, 22, 12, .2, deep); }); // the other shoe, asleep on its side
      leg(560, .15, { lift: 0, gap: 60, w: [96, 90, 84], pant: '#7A5A86', shoe: s => k.at(0, 0, 0, [-1, 1], () => shoeA(pop, pale)(s)) });
      // bag that also moves aside
      const by = -10 * near(-350); k.at(-350, F - 6 + by, 0, 1, () => { k.line([[-34, -96], [0, -160], [34, -96]], '#6B4A3A', 9); k.box(-58, -100, 116, 104, '#C9A06A', 14); k.box(-58, -100, 116, 104, k.grain('#8E6A44', 0, -80, 50, 10), 14); k.box(-14, -84, 28, 18, pale, 4); });
      k.shadow(x + 8, F + 46, R * 1.15, 17, deep, .6); k.orange(x, F + 46 - R, R, { rot: x / R }); k.oval(x - 26, F + 46 - R * 1.44, 15, 8, -.6, '#FFFFFF');
      k.box(210, -1300, 26, 1300 + F + 60, k.mix(glow, mid, .25)); k.box(214, -1300, 6, 1300 + F + 60, pale); k.oval(223, F + 60, 30, 9, 0, k.mix(glow, mid, .4));
    });
    k.vignette(mid, .3);
  },
};
