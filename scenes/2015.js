export default {
  uk: 'Сусід знизу знає їхній вальс напам’ять',
  en: 'The man downstairs knows their waltz by heart',
  draw(g, t, k) { // point of view: armchair, slippers, soup, the ceiling dances
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, beat = 1.05, st = k.abs(k.sin(t * beat * k.PI)), hit = 1 - k.frac(t * beat), quiet = k.seg(t, 40.5, 42) * (1 - k.seg(t, 45, 46)), thump = (hit ** 5) * (1 - quiet), join = k.seg(t, 17, 24), stand = k.seg(t, 47, 53);
    const dy = stand * 120; k.bg(k.mix(bg, mid, .2), k.mix(bg, bg2, .5)); k.range(26, i => { const x = -1190 + i * 96; k.box(x, k.T, 40, k.H, k.a(soft, .1)); });
    // ceiling in perspective, their steps travel over it
    const cy = -300 + dy * .4; k.poly([[k.L, k.T], [k.R, k.T], [k.R * .8, cy], [k.L * .8, cy]], k.mix(soft, bg2, .35)); k.poly([[k.L, k.T], [k.R, k.T], [k.R * .8, cy], [k.L * .8, cy]], k.grain(k.a(mid, .5), 0, cy - 120, 0, cy + 10)); k.box(k.L, cy, k.W, 14, k.mix(soft, pale, .3)); k.line([[-260, cy - 90], [-120, cy - 60], [-60, cy - 110], [80, cy - 70]], k.a(mid, .7), 4);
    const wx = 110 * k.sin(t * .28); k.range(3, i => { const u = k.frac(t * beat) + i, x = wx + (i % 2 ? 60 : -60); if (u < 1.6) k.oval(x, cy - 120, 50 + 170 * u, 14 + 40 * u, 0, null, k.a(deep, .35 * (1 - u / 1.6) * (1 - quiet)), 6); });
    // plaster dust
    k.range(16, i => { const c = k.floor(t * beat / 2 + k.rand(i)), u = k.frac(t * beat / 2 + k.rand(i)); if (quiet < .5) k.circle(wx + (k.rand(i + c * 3) - .5) * 260 + 20 * u, cy + 330 * u * u + 20 * u, 3.4 * (1 - u * .6), k.a(pale, .8 * (1 - u))); });
    // back wall: TV, picture, clock
    k.clock(-330, -140 + dy * .5, 62, { rim: '#9A5A38', face: pale }); const tilt = .05 * k.sin(t * 6.6) * (1 - quiet) + .1; k.at(330, -210 + dy * .5, tilt, 1, () => { k.line([[-50, 0], [0, -30], [50, 0]], deep, 3, { smooth: false }); k.box(-80, 0, 160, 120, '#9A5A38', 4); k.box(-66, 14, 132, 92, k.mix(pop, pale, .3)); k.poly([[-66, 106], [-10, 46], [30, 80], [50, 60], [66, 76], [66, 106]], mid); });
    k.box(-150, -60 + dy * .6, 320, 210, deep, 18); k.box(-134, -44 + dy * .6, 288, 178, k.mix('#BFE9FF', soft, .4 + .1 * k.sin(t * 11)), 14); k.at(10, 134 + dy * .6, 0, 1, () => { const w = k.sin(t * 1.4) * 30; k.box(-144, -44, 288, 44, '#7FB7A6'); k.circle(w, -70, 22, mid); k.blob([[w - 40, 0], [w - 34, -44], [w, -54], [w + 34, -44], [w + 40, 0]], pop); }); k.box(-230, 150 + dy * .6, 480, 26, '#7A4630', 4); k.glow(10, 40, 420, '#BFE9FF', .3);
    // lamp swings with the waltz
    const A = .16 * (1 - quiet * .9) * k.sin(t * beat * k.PI); k.at(0, cy - 60, A, 1, () => { k.line([[0, 0], [0, 150]], deep, 5); k.glow(0, 190, 430, glow, .65); k.blob([[-20, 146, 1], [20, 146, 1], [92, 204, 1], [-92, 204, 1]], '#E8536B'); k.range(9, i => k.line([[-86 + i * 21.5, 204], [-86 + i * 21.5 - A * 60, 226]], glow, 5)); k.oval(0, 204, 88, 10, 0, glow); });
    // floor, rug
    const fy = 178 + dy * .7; k.box(k.L, fy, k.W, k.B, k.mix(mid, deep, .2)); k.oval(0, fy + 130, 640, 130, 0, '#9A3A5A'); k.oval(0, fy + 130, 560, 108, 0, null, soft, 7); k.oval(0, fy + 130, 470, 86, 0, null, pop, 7);
    // our own legs, slippers on a pouffe, then on the floor
    const S = k.tall ? .8 : 1; k.at(0, k.tall ? 150 : 0, 0, S, () => {
      if (stand < 1) { k.oval(0, 270 + stand * 500, 250, 74, 0, '#5A2A4A'); k.box(-250, 270 + stand * 500, 500, 300, '#5A2A4A'); k.oval(0, 262 + stand * 500, 250, 70, 0, '#7A3A60'); }
      for (const s of [-1, 1]) { const tap = join * k.max(0, k.sin(t * beat * k.PI + (s > 0 ? 0 : k.PI))) * (1 - quiet), step = stand * 40 * k.sin(t * beat * k.PI + (s > 0 ? 0 : k.PI)), x = s * (92 + 34 * stand) + stand * 60 * k.sin(t * .28 + 1), y = 190 + 70 * stand - step; k.tube([[x + s * 70, k.B / S + 160], [x + s * 26, 380 + 40 * stand], [x, y + 34]], [200, 140, 104], '#6F84A8'); k.range(3, i => k.line([[x + s * (30 + i * 12) - 60, 330 + i * 60 + 40 * stand], [x + s * (30 + i * 12) + 60, 344 + i * 60 + 40 * stand]], k.a(pale, .3), 9)); k.at(x, y + 40, s * (.12 + .26 * tap), [1 - .0 * tap, 1 - .16 * stand - .1 * tap], () => { const q = [[-52, 40], [-62, -40], [-34, -112], [24, -118], [60, -50], [52, 40]]; k.blob(q, '#D9A227'); k.blob(q, k.grain(k.a('#7A4630', .8), 0, -90, 50, 60)); k.oval(0, 18, 48, 26, 0, '#F6E3B4'); k.circle(2, -72, 17, pale); }); }
      // soup tray on the lap: rings in time
      const ty = 440 + stand * 420, W = 1 - stand; if (stand < 1) { k.box(-250, ty - 20, 500, 60, '#9A5A38', 20); k.oval(0, ty, 170, 52, 0, pale); k.oval(0, ty - 4, 142, 40, 0, '#E8A24A'); k.range(3, i => { const u = k.frac(t * beat) / 1.2 + i / 3; if (u < 1) k.oval(0, ty - 4, 140 * u, 39 * u, 0, null, k.a('#FFE3A0', .8 * (1 - u) * (1 - quiet)), 5); }); k.range(4, i => k.oval(-70 + i * 44 + 5 * k.wob(t, i, .5), ty - 10 + (i % 2) * 14, 10, 6, 0, '#5F8F6A')); k.steam(0, ty - 30, { h: 230, w: 34, alpha: .3 }); }
      const wave = k.seg(t, 19, 25) * (1 - stand * .4), hx = 330 + 30 * k.sin(t * beat * k.PI) * wave, hy = 420 - 110 * wave - 40 * k.abs(k.sin(t * beat * k.PI)) * wave; { const a = -1.9 + .35 * k.sin(t * beat * k.PI) * wave; k.line([[hx - k.cos(a) * 320, hy - k.sin(a) * 320], [hx - k.cos(a) * 1300, hy - k.sin(a) * 1300]], k.mix('#6F84A8', k.ambC, k.amb * .8), 102); } k.hand(hx, hy, 190, { skin: '#C98B6B', sleeve: '#6F84A8', rot: -1.9 + .35 * k.sin(t * beat * k.PI) * wave, flip: true, pose: 'grip', behind: q => k.at(q.grip[0], q.grip[1], .16 + .1 * k.sin(t * beat * k.PI - .6) * wave, 1, () => { k.line([[0, 96], [0, -92]], '#DCE4EE', 13); k.line([[-3, 90], [-3, -88]], '#FFFFFF', 3); k.oval(0, -122, 25, 38, 0, '#DCE4EE'); k.oval(2, -120, 17, 29, 0, '#A9B4C6'); k.oval(0, 100, 10, 12, 0, '#DCE4EE'); }) });
    });
    k.vignette(deep, .55);
  },
};
