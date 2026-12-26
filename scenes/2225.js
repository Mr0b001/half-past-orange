export default {
  uk: 'Сорок монет за ведмедя, що коштує три',
  en: 'Forty coins for a bear worth three',
  pops: [[.15, 0, .64, .17]], // running bulbs of the machine
  draw(g, t, k) { // the same minute later, from outside
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cy = '#4FE0D2', look = { skin: '#E0A987', hair: '#4A342C', style: 'short', topC: '#59617E' };
    k.bg(k.mix(bg, deep, .3), k.mix(bg, pop, .26)); k.range(20, i => k.circle(-880 + 1760 * k.rand(i), -400 + 640 * k.rand(i + 30), 24 + 44 * k.rand(i + 60), k.a([pop, cy, glow][i % 3], .1 + .08 * k.osc(t, 3 + i % 4, i * .2))));
    k.at(k.tall ? 40 : 60, 0, 0, k.tall ? .86 : 1, () => {
    // the machine
    const X0 = -560, X1 = 90; k.box(X0 - 40, -470, X1 - X0 + 80, 2000, k.mix(pop, deep, .25), 26); k.box(X0, -380, X1 - X0, 640, k.lin(0, -380, 0, 260, k.mix('#8C6BE0', bg, .3), k.mix(pop, bg, .4)), 10); k.range(9, i => { const on = (k.floor(t * 3) + i) % 3 === 0; k.circle(X0 + 10 + i * 79, -425, 14, on ? glow : k.mix(glow, deep, .5)); if (on) k.glow(X0 + 10 + i * 79, -425, 70, glow, .6); });
    const cx = k.spline(t, [[0, -420], [5, -300], [8, -330], [12, -330], [22, -330], [26, -330], [34, -30], [40, -30], [60, -200]]), cyy = k.keys(t, [[9, -230], [13.5, 40], [15.4, 40], [21, -170], [34, -170], [44, -230]]), open = k.keys(t, [[8, .3], [10, 1], [13.6, 1], [15, .12], [34.8, .12], [35.4, 1], [44, .4]]), sw = .05 * k.sin(t * 2.7) + .17 * k.sin(t * 3.1) * k.pulse(t, 24, 35, 1);
    // bear: hangs, slips, then takes hold of the claw himself
    const slip = k.seg(t, 27, 28.2, 'bounce'), grab = k.seg(t, 28.2, 29), drop = k.clamp((t - 36.4) / .75), gone = t > 38, bear = (x, y, r, s, armUp = 0, smile = 0) => k.at(x, y, r, s, () => { const c = '#9A6A48', d = '#4E2E2A'; for (const q of [-1, 1]) { k.oval(q * 40, 92, 26, 34, q * -.3, c); k.oval(q * 42, 98, 14, 18, q * -.3, '#D9B08A'); } k.oval(0, 40, 62, 68, 0, c); k.oval(0, 40, 62, 68, 0, k.grain(d, 0, 20, 50, 110)); k.oval(0, 48, 36, 42, 0, '#D9B08A'); for (const q of [-1, 1]) { k.circle(q * 44, -72, 22, c); k.circle(q * 44, -72, 11, '#D9B08A'); } k.circle(0, -34, 60, c); k.circle(0, -34, 60, k.grain(d, 6, -40, 50, 40)); k.oval(0, -18, 26, 20, 0, '#D9B08A'); k.oval(0, -27, 10, 7, 0, deep); k.line([[-11, -14 - smile * 3], [0, -8 + smile * 4], [11, -14 - smile * 3]], deep, 4); for (const q of [-1, 1]) k.circle(q * 22, -42, 7, deep); k.poly([[0, 4], [-28, -8], [-28, 18]], pop); k.poly([[0, 4], [28, -8], [28, 18]], pop); for (const q of [-1, 1]) k.tube([[q * 48, 14], [q * k.lerp(78, 66, armUp), k.lerp(40, -40, armUp)], [q * k.lerp(74, 40, armUp), k.lerp(66, -112, armUp)]], [34, 30, 26], c); });
    k.clip([[X0, -380], [X1, -380], [X1, 260], [X0, 260]], () => {
      k.line([[X0, -352], [X1, -352]], k.mix(mid, soft, .3), 14); 
      const pile = f => { k.range(12, i => { const x = X0 + 10 + i * 52, y = (f ? 238 : 190) + 14 * (i % 3), c = [cy, pale, glow, '#8C6BE0', pop][(i + (f ? 2 : 0)) % 5]; if (x > -92) return; k.circle(x, y, 50, k.mix(c, deep, f ? .1 : .3)); k.circle(x, y, 50, k.grain(k.mix(c, deep, .7), x, y - 10, x + 36, y + 50)); for (const s of [-1, 1]) { k.circle(x + s * 34, y - 42, 15, k.mix(c, deep, f ? .1 : .3)); k.circle(x + s * 15, y - 8, 5, deep); } }); };
      pile(0); const L = cyy + 312, bx = cx - k.sin(sw) * (L + 60), byy = cyy + 118 + 34 * slip * (1 - .5 * grab); if (t < 15) bear(-330, 168, .12, 1); else if (t < 36.4) bear(bx, byy, sw * 1.3, 1, grab, grab); 
      k.at(cx, -340, sw, 1, () => { k.line([[0, 0], [0, L - 60]], soft, 7); k.box(-34, L - 70, 68, 60, k.mix(soft, pale, .4), 16); for (const s of [-1, 1]) { const w = s * (52 + 50 * open); k.line([[s * 16, L - 14], [w * 1.12, L + 34], [w * .72, L + 88]], k.mix(soft, pale, .5), 14); k.circle(w * .72, L + 90, 9, pop); } });
      k.box(-86, 120, 14, 200, k.a(pale, .5)); k.box(-86, 116, 190, 9, k.a(pale, .7)); if (t >= 36.4 && !gone) bear(-10, k.lerp(-10, 420, drop * drop), .5 * drop, .98, 1 - drop, 1); pile(1);
      k.poly([[X0 + 80, -380], [X0 + 190, -380], [X0 - 60, 260], [X0 - 170, 260]], k.a(pale, .12)); k.poly([[X0 + 230, -380], [X0 + 260, -380], [X0 + 10, 260], [X0 - 20, 260]], k.a(pale, .12));
    });
    k.box(X0 - 40, 260, X1 - X0 + 80, 36, k.mix(pop, pale, .25), 6); k.digits(-300, 362, 44, glow, { text: t < 6 ? '1' : '0', off: k.a(deep, .4) }); k.box(-90, 330, 160, 130, deep, 14); k.line([[-440, 350], [-440 + 26 * k.sin(t * 2.6) * (t < 12 || (t > 22 && t < 35) ? 1 : 0), 296]], deep, 12); k.circle(-440 + 26 * k.sin(t * 2.6) * (t < 12 || (t > 22 && t < 35) ? 1 : 0), 290, 22, glow);
    // the man; his face lives through all of it
    const win = k.seg(t, 37, 38.5), hug = k.seg(t, 45, 48.5), lift = k.seg(t, 41, 45), fx = 330 + 10 * k.osc(t, 5) - 34 * k.pulse(t, 10, 36, 3), ten = k.pulse(t, 22, 36, 2);
    if (k.tall) { const c = k.mix(look.topC, k.ambC, .1); k.box(fx - 244, 420, 520, 1200, c); k.box(fx - 244, 420, 520, 1200, k.grain(k.a(k.dark(c, .3), .8), fx - 160, 420, fx + 230, 560)); } k.face(fx, -40 + 18 * hug - 6 * ten, 160, { look, face: -1, view: 'side', amb: .13, tilt: k.keys(t, [[9, .02], [14, .14], [21, -.12], [34, -.08], [37, .16], [41, .16], [45, .04], [49, .2]]), eyes: k.lerp(k.blink(t, 3) * (1 + .15 * ten), .04, k.seg(hug, .6, .8)), gaze: [.7, k.keys(t, [[9, -.4], [14, .5], [21, -.4], [35, -.2], [37, .8], [44, .1]])], brow: k.keys(t, [[13, 0], [20, .9], [27, .9], [27.6, -.5], [29, 1], [36, 1]]), mouth: t < 36.5 ? [.05, 'o', k.seg(ten, .3, .7)] : t < 43 ? [.05, 'open', win] : ['open', 1, k.seg(t, 43.7, 44.1)] });
    k.glow(150, -60, 330, k.mix(pop, glow, .5), .28 + .2 * win);
    k.at(fx - 40, 180, .2 + .04 * k.osc(t, 3), 1, () => { k.blob([[-42, -34], [36, -44], [58, -10], [4, 48, 1], [-34, 18]], k.mix(pale, soft, .2)); const b = [[-14, 30, 1], [16, 30, 1], [40, 420, 1], [-40, 420, 1]], kn = [[-22, -4, 1], [24, -4, 1], [17, 36, 1], [-15, 36, 1]]; k.blob(b, pop); k.blob(b, k.grain(k.dark(pop, .4), -6, 40, 34, 200)); k.blob(kn, pop); k.blob(kn, k.grain(k.dark(pop, .4), -4, 0, 18, 40)); });
    // he takes the bear to his cheek
    if (lift > 0) { const hx = k.lerp(-10, 160, hug) + 20 * (1 - lift), hy = k.lerp(k.lerp(560, 190, lift), 96, hug); bear(hx, hy, k.lerp(-.1, .3, hug) + .03 * k.osc(t, 2), 1.18, 0, 1); k.hand(hx + 150, hy + 170, 190, { pose: 'grip', skin: look.skin, sleeve: look.topC, rot: k.PI + .55, flip: 1, amb: .13 }); }
    });
    k.vignette(deep, .5);
  },
};
