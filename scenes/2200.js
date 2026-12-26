export default {
  uk: 'Без окулярів обом знову по двадцять п’ять',
  en: 'Without their glasses they are both twenty-five again',
  draw(g, t, k) { // macro: Hanna and Jozef's night table
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, lamp = 1 - k.seg(t, 7, 8.2), T = 190;
    k.bg(k.dark(bg, .15), bg2); k.range(15, i => { const x = -1190 + i * 170, s = 16 * k.osc(t, 8, i * .13); k.poly([[x, k.T], [x + 84, k.T], [x + 84 + s, k.B], [x + s, k.B]], k.a(mid, .16)); }); k.at(0, k.tall ? 0 : 30, 0, k.tall ? 1 : 1.24, () => {
    k.beam([[-760, k.T], [-480, k.T], [260, 420], [-260, 420]], pale, .16 * (1 - lamp));
    // the photograph stands behind, out of focus
    const wood = k.mix(deep, '#8A4B3A', .55); k.shadow(0, T + 8, 520, 26); k.box(-452, -330, 904, 526, wood, 14); k.box(-452, -330, 904, 526, k.grain(k.a(deep, .8), -200, -300, 460, 260), 14); k.box(-452, -330, 904, 7, k.mix(wood, glow, .45), 6); k.box(-430, -308, 860, 482, k.dark(wood, .45), 8); k.box(-418, -296, 836, 470, k.mix(soft, glow, .3), 6);
    const dance = k.seg(t, 2, 5), sway = k.osc(t, 4.2) * 16 * dance, close = k.seg(t, 50, 56);
    const photo = (sharp, who = 0) => {
      k.box(-418, -296, 836, 470, k.lin(0, -296, 0, 174, k.mix(k.mix(glow, pale, .3), bg2, sharp ? .1 : .52 - .2 * lamp), k.mix(k.mix(glow, pop, .45), bg2, sharp ? .1 : .52 - .2 * lamp)));
      if (!sharp) { // an old summer dance floor, out of focus: trees, lanterns, two people
        const soften = (n, f) => k.range(n, i => f(1.22 - i * .3 / n, .85 / n + .12)); k.clip([[-418, -296], [418, -296], [418, 174], [-418, 174]], () => {
          for (const [x, y, r] of [[-370, 10, 120], [-250, 60, 90], [300, 40, 110], [410, -20, 130]]) soften(4, (q, a) => k.circle(x, y, r * q, k.a('#4E6E6A', a * .8))); soften(3, (q, a) => k.oval(0, 190, 520 * q, 70 * q, 0, k.a(wood, a)));
          k.range(9, i => soften(4, (q, a) => k.circle(-384 + i * 96, -236 + 44 * k.sin((i + .5) / 9 * k.PI) + 3 * k.osc(t, 4, i * .2), 26 * q, k.a(i % 3 ? glow : pale, a * .8))));
          for (const [x, c, h, y] of [[-78, '#D8506E', '#6B3526', 0], [104, '#46688A', '#33262A', -14]]) { const X = x + sway + (x < 0 ? 14 : -44) * close; soften(5, (q, a) => { k.blob([[X - 70 * q, 240], [X - 62 * q, 118 + y], [X, 92 + y], [X + 62 * q, 118 + y], [X + 70 * q, 240]], k.a(c, a)); }); soften(5, (q, a) => k.circle(X, 56 + y, 62 * q, k.a(h, a * .9))); soften(4, (q, a) => k.oval(X + (x < 0 ? 14 : -14), 68 + y, 40 * q, 46 * q, 0, k.a('#EFC7AD', a))); }
          soften(4, (q, a) => k.line([[-60 + sway, 130], [20 + sway, 104], [90 + sway, 126]], k.a('#EFC7AD', a * .7), 30 * q)); });
        k.poly([[-418, -296], [-150, -296], [-330, 174], [-418, 174]], k.a(pale, .07)); return; }
      k.box(-418, 60, 836, 114, '#5E7E70'); k.range(20, i => k.circle(-418 + i * 44, 62 + 10 * k.sin(i * 2.3), 30, i % 2 ? '#5E7E70' : '#6E8E7A')); k.box(-418, 118, 836, 60, k.mix(wood, glow, .35));
      const base = { amb: .02, dist: 0 }, lift = 6 * k.abs(k.osc(t, 2.1)) * dance;
      if (who === 1) k.person(-96 + sway + 14 * close, 640 - lift, 590, { ...base, look: { ...k.cast.hanna, hair: '#8A4528', glasses: 0, stoop: 0, topC: '#D8506E', style: 'bun' }, face: 1, tilt: .06 + .05 * k.osc(t, 4.2), hands: [[.24, -.7 - .03 * dance], [.12, -.55]], mouth: .5 + .5 * close, eyes: k.blink(t, 2) });
      if (who === 2) k.person(136 + sway - 44 * close, 640 - lift, 610, { ...base, look: { ...k.cast.jozef, hair: '#33262A', style: 'curly', glasses: 0, stoop: 0, topC: '#46688A', bulk: 1 }, face: -1, tilt: .1, hands: [[.3, -.7 - .03 * dance], [.12, -.52]], mouth: .5 + .5 * close, eyes: k.blink(t, 5) });
    };
    photo(false);
    // table
    const top = k.mix(k.mix(deep, '#8A4B3A', .4), glow, .18 * lamp); k.box(k.L, T - 6, k.W, k.B, top); k.box(k.L, T - 6, k.W, k.B, k.grain(k.a(deep, .75), 0, T + 20, 0, T + 300)); k.box(k.L, T + 200, k.W, 10, k.a(deep, .6));
    // clock
    k.shadow(-436, T + 62, 110, 16); for (const s of [-1, 1]) k.line([[-436 + s * 40, T + 36], [-436 + s * 56, T + 60]], deep, 12); k.clock(-436, T - 22, 72, { face: k.mix(pale, glow, .2), rim: pop, rimW: 12 });
    // the two pairs
    const lift = k.keys(t, [[33, 0], [35.5, 1], [41, 1], [44.5, 0]]), hx = k.keys(t, [[33, 238], [36, 330], [41, 330], [44.5, 238], [46.5, 238], [49.5, 196]]), rock = k.sin(k.max(0, t - 44.5) * 9) * .03 * Math.exp(-k.max(0, t - 44.5) * 2) * (t > 44.5 ? 1 : 0);
    const pair = (x, y, r, rot, c, sq) => {
      for (const s of [-1, 1]) k.line([[x + s * (r * 2.12), y - r * .3], [x + s * r * 1.5, y + r * .62], [x - s * r * .8, y + r * .82]], k.dark(c, .4), 9);
      k.at(x, y, rot, 1, () => { for (const s of [-1, 1]) { const cx = s * r * 1.12, sh = c2 => (sq ? c2.roundRect(cx - r * .96, -r * .82, r * 1.92, r * 1.64, r * .4) : c2.arc(cx, 0, r * .95, 0, k.TAU));
        k.clip(sh, () => { g.save(); g.rotate(-rot); g.translate(-x, -y); photo(true, sq && s > 0 ? 1 : !sq && s < 0 ? 2 : 0); g.restore(); }); g.beginPath(); sh(g); g.strokeStyle = c; g.lineWidth = 13; g.stroke(); k.line([[cx - r * .6, r * .1], [cx - r * .2, -r * .5]], k.a('#FFFFFF', .45), 9); }
        k.line([[-r * .24, -r * .1], [0, -r * .28], [r * .24, -r * .1]], c, 12); });
    };
    k.shadow(-190, T + 32, 230, 20); k.shadow(hx, T + 32, 220 * (1 - .4 * lift), 18, deep, .35 * (1 - .6 * lift));
    pair(-190, T - 68, 96, 0, '#3A2A2E', 1); pair(hx, T - 66 - 150 * lift, 92, .16 * lift + rock, pop, 0);
    // his hand in the dark
    const inn = k.keys(t, [[26, 0], [31, .72], [32, .66], [33, 1], [46.4, 1], [49.5, 1], [51.5, 1], [57, 0]]), px = k.lerp(1180, hx + 262, inn), py = T - 70 - 150 * lift + 16 * k.sin(t * 3.2) * (1 - inn);
    const cl = k.keys(t, [[32.2, 0], [32.8, 1], [50, 1], [50.6, 0]]), rim = [px - 72, py + 4 + 24 * lift]; k.hand(rim[0] + 141, rim[1] - 38, 210, { pose: ['open', 'pinch', cl], skin: k.cast.jozef.skin, sleeve: '#7F96B8', rot: k.PI + .06, flip: 1, amb: .28 });
    k.glow(560, -330, 900, glow, .55 * lamp); }); if (k.tall) { // phone only: the rest of the room
      const w = '#4A3034'; k.range(2, r => k.range(2, c => { const x = -476 + c * 484, y = 500 + r * 300; k.box(x, y, 468, 264, k.mix(deep, w, .75), 14); k.box(x, y, 468, 264, k.grain(k.a(deep, .8), x + 200, y + 60, x + 460, y + 300), 14); k.box(x + 22, y + 22, 424, 220, null, 8, k.mix(w, glow, .16), 4); k.circle(x + 234, y + 132, 24, k.mix(glow, w, .35)); k.circle(x + 234, y + 132, 24, k.grain('#5A3A20', x + 228, y + 124, x + 256, y + 158)); }));
    }
    k.vignette(deep, .55 + .2 * (1 - lamp));
  },
};
