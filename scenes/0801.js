export default {
  uk: 'Листок теж їде. Компостер не заперечує',
  en: 'The leaf travels too. The machine has no objections',
  pops: [[.36, .12, .53, .32]], // the lamp of the machine
  draw(g, t, k) { // macro: ticket validator on a tram pole
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, sway = 3 * k.osc(t, 2.3) + 2 * k.wob(t, 1, 2);
    k.bg(k.mix(bg, soft, .5), bg2, bg); const d = t * 120; k.range(9, i => { const w = 300, x = ((i * w - d) % (9 * w) + 9 * w) % (9 * w) - 1350, h = 260 + 260 * k.rand(i); k.box(x, 180 - h, w - 14, h + 260, k.mix(bg, mid, .18 + .12 * (i % 3)), 10); k.range(4, j => k.box(x + 40 + (j % 2) * 130, 230 - h + (j >> 1) * 130, 74, 90, k.a(glow, .6), 8)); });
    k.box(k.L, 250, k.W, k.B, k.mix(mid, soft, .25)); k.box(k.L, 236, k.W, 22, k.mix(mid, deep, .3)); k.box(k.L, 258, k.W, k.B, k.grain(k.a(deep, .4), 0, 300, 160, 700)); for (const x of [-640, 620]) { k.box(x, k.T, 54, k.H, k.mix(mid, deep, .25)); k.box(x + 8, k.T, 10, k.H, k.a(pale, .35)); }
    g.translate(0, -78); // events: [start, x drift, skin, sleeve, kind]
    const E = [[1, '#E0A57F', '#7FB7A6', 0], [14, '#8A5A3E', '#D9A227', 1], [28.5, '#F0C3A3', '#C9566B', 2], [43.5, '#F0C3A3', '#5B6F9A', 3]], stamp = s => s + 5.2;
    const near = E.map(e => t - stamp(e[0])).filter(u => u > -.4 && u < 1.2)[0], jolt = near === undefined ? 0 : near < 0 ? 0 : k.sin(near * 34) * 7 * Math.exp(-near * 4), ok = near !== undefined && near > 0, think = t > 33 && t < 34.9;
    k.at(sway, 0, 0, 1, () => {
      k.box(-38, k.T - 60, 76, k.H + 260, k.mix('#D9A227', soft, .15)); k.box(-38, k.T, 76, k.H + 160, k.grain(k.a('#8A6420', .8), -10, 0, 60, 0)); k.box(-26, k.T, 12, k.H + 160, k.a(pale, .5));
    });
    // hands with tickets come from below and push up into the slot
    const hand = ([s, skin, sleeve, kind]) => { if (t < s - .2 || (kind !== 2 && t > s + 13)) return; const S = stamp(s) + (kind === 2 ? 1.2 : 0), y = k.keys(t, [[s, k.B + 420], [s + 3.2, 452, 'out'], [S - 1, 452], [S - .75, 468], [S - .1, 356, 'in2'], [S + .7, 356], [S + 1.3, 474, 'out2'], ...(kind === 2 ? [[S + 2.6, 474], [S + 5, 400], [S + 30, 384]] : [[S + 3.8, 474], [S + 6.4, k.B + 500, 'in2']])]), sz = kind === 2 ? 180 : 235, done = t > S, side = kind === 2 ? k.seg(t, S + 2.4, S + 5.4) : 0, px = -.222 * sz, x = px + sway * .6 + 8 * k.wob(t, s, .7) + side * (330 + 10 * k.osc(t, 3.1)), rot = -k.PI / 2 + .04 * k.wob(t, 3 + s, .5) + .16 * side * k.osc(t, 4.3);
      k.at(x, y + (kind === 2 ? -58 : 0), rot, 1, () => { k.box(-sz * 6, -sz * .27, sz * 3.8, sz * .54, sleeve); k.box(-sz * 6, -sz * .27, sz * 3.8, sz * .54, k.grain(k.a(k.dark(sleeve, .34), .8), 0, -sz * .02, 0, sz * .32)); });
      k.hand(x, y + (kind === 2 ? -58 : 0), sz, { rot, skin, sleeve, pose: 'pinch', behind: q => k.at(0, q.pinch[1], 0, 1, () => { const L = q.pinch[0] - 34; if (kind !== 2) { k.box(L, -62, 235, 124, kind === 1 ? k.mix(pale, pop, .16) : pale, 5); k.box(L, -62, 230, 124, k.grain(k.a(soft, .9), L + 60, -20, L, 80), 5); k.line([[L + 22, -44], [L + 120, -44]], k.a(mid, .7), 7); k.line([[L + 22, 40], [L + 90, 40]], k.a(mid, .7), 7); k.circle(L + 64, 0, 26, null, k.a(pop, .8), 6); if (done) { k.at(L + 172, 0, k.PI / 2, 1, () => { k.box(-54, -26, 108, 50, null, 5, pop, 5); k.text(k.hhmm(), 0, 2, 44, pop, { weight: 800 }); }); } }
        else { const leaf = [[L - 60, 0, 1], [L + 20, -26], [L + 34, -92, 1], [L + 84, -56], [L + 128, -104, 1], [L + 150, -44], [L + 250, 0, 1], [L + 150, 44], [L + 128, 104, 1], [L + 84, 56], [L + 34, 92, 1], [L + 20, 26]]; k.blob(leaf, '#D9A227'); k.blob(leaf, k.grain('#A9601E', L + 60, -20, L + 160, 120)); for (const a of [-60, 0, 60]) k.line([[L - 40, 0], [L + 190 - k.abs(a), a]], '#A9601E', 5); if (done) k.at(L + 140, 2, k.PI / 2, 1, () => { k.box(-54, -26, 108, 50, k.a(pale, .5), 5, pop, 5); k.text(k.hhmm(), 0, 2, 44, pop, { weight: 800 }); }); } }) }); };
    E.forEach(hand);
    k.at(sway + jolt * .4, jolt, 0, 1, () => { // the machine, drawn over the paper so that paper goes inside
      const b = k.mix(pop, pale, .05); k.box(-232, -446, 464, 500, k.dark(b, .25), 46); k.box(-232, -458, 464, 494, b, 46); k.box(-232, -458, 464, 494, k.grain(k.a(deep, .55), -20, -300, 260, 120), 46); k.box(-206, -436, 60, 16, k.a(pale, .45), 8);
      k.box(-172, -398, 344, 148, deep, 18); k.digits(0, -324, 92, glow, { off: k.a(glow, .1) });
      const lc = ok ? '#8FD08A' : think ? '#F2D16B' : k.mix(b, deep, .5); k.circle(-120, -186, 25, k.dark(b, .35)); k.circle(-120, -186, 18, lc); if (ok || think) k.glow(-120, -186, 90, lc, .7); k.range(5, i => k.box(-50 + i * 38, -208, 16, 44, k.dark(b, .35), 8));
      k.blob([[-150, -110], [150, -110], [178, -20], [160, 36, 1], [-160, 36, 1], [-178, -20]], k.dark(b, .18)); k.poly([[-60, -76], [60, -76], [0, -26]], pale); k.box(-118, 14, 236, 24, deep, 10); for (const s of [-1, 1]) { k.circle(s * 196, -420, 11, soft); k.line([[s * 196 - 6, -424], [s * 196 + 6, -416]], deep, 3); k.circle(s * 196, 0, 11, soft); k.line([[s * 196 - 5, 5], [s * 196 + 5, -5]], deep, 3); }
    });
    k.range(6, i => { const u = (t - 34.9 - i * .05) / 1.8; if (u > 0 && u < 1) k.circle((i - 2.5) * 40 + (i - 2.5) * 30 * u, 60 + 420 * u * u, 6 * (1 - u * .5), '#A9601E'); });
    const lx = ((t * 420) % 3200) - 1600; k.poly([[lx, k.T], [lx + 260, k.T], [lx - 40, k.B + 90], [lx - 300, k.B + 90]], k.a(glow, .16));
  },
};
