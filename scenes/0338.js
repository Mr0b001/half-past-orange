export default {
  uk: 'Їхні усмішки ночують поруч п’ятдесят один рік',
  en: 'Their smiles have shared a nightstand for fifty-one years',
  draw(g, t, k) { // two glasses, two sets of teeth, one long marriage
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Z = k.tall ? 1.02 : 1.2, DY = 130, gum = k.mix(pop, '#F08A8A', .45);
    k.bg(k.mix(bg, deep, .15), k.mix(bg2, mid, .15)); k.range(13, i => k.box(-1250 + i * 210, k.T, 96, k.H, k.a(mid, .08)));
    // the sleepers are a warm hill far behind
    const br = k.osc(t, 5.6); k.blob([[k.L - 200, k.B], [-900, -30], [-560, -70 - 14 * br], [-220, 20], [60, -40 + 12 * br], [420, -90 + 12 * br], [900, 10], [k.R + 200, 60], [k.R + 200, k.B]], k.mix(pop, bg, .72)); k.range(8, i => k.line([[-820 + i * 230, 10 - 12 * br * (i % 2)], [-780 + i * 230, 110], [-800 + i * 230, 260]], k.a(deep, .16), 9));
    k.glow(560, -330, 620, glow, .3); k.moon(k.tall ? 300 : 640, k.tall ? -700 : -330, 52);
    k.at(-10, 0, 0, Z, () => {
      const clink = 33.4, kick = k.settle(t, clink, 10, 2.6, 6);
      const top = k.mix('#7A4A36', bg, .22); k.box(-1500, DY, 3000, 1200, top); k.box(-1500, DY, 3000, 15, k.mix('#C08E66', glow, .1)); k.box(-1500, DY, 3000, 1200, k.grain(k.a(deep, .9), 200, DY + 60, -260, DY + 480)); k.range(9, i => k.line([[-900 + i * 230, DY + 70 + 60 * (i % 3)], [-790 + i * 230, DY + 80 + 60 * (i % 3)], [-680 + i * 230, DY + 68 + 60 * (i % 3)]], k.a(deep, .22), 5)); k.beam([[560, -900], [900, -900], [420, DY + 220], [-420, DY + 220]], pale, .12);
      // spectacles sleep folded into each other
      for (const [x, y, c] of [[-392, DY + 176, glow], [-330, DY + 204, pop]]) { k.at(x, y, .08, 1, () => { k.oval(8, 14, 104, 14, 0, k.a(deep, .35)); for (const s of [-1, 1]) k.oval(s * 46, 0, 38, 20, 0, k.a(pale, .13), c, 7); k.line([[-10, -3], [0, -8], [10, -3]], c, 7); k.line([[84, -4], [120, -26], [40, -34]], c, 6, { smooth: false }); }); }
      // hers goes for a walk
      const hops = [24.4, 26.2, 28, 29.8, 31.6], hx = hops.reduce((m, a) => m - 39 * k.seg(t, a, a + .36), 330), hy = hops.reduce((m, a) => m - 34 * k.sin(k.PI * k.seg(t, a, a + .36, 'lin')), 0), ha = hops.reduce((m, a) => m - .09 * k.sin(k.PI * k.seg(t, a, a + .36, 'lin')) + k.settle(t, a + .36, .03, 3, 6), 0);
      // his is taken for a drink by mistake
      const take = k.keys(t, [[47.2, 0], [48.6, 1, 'soft'], [50.6, 1], [52, 0, 'soft']]), lx = -84 - 40 * take, ly = -230 * take;
      const teeth = (x, y, r, open, s, long) => k.at(x, y, r, s, () => { for (const d of [-1, 1]) k.at(0, d * (6 + 26 * open), d * .05, [1, d], () => { const G = [[-98, 4, 1], [-104, 40], [-70, 66], [0, 76], [70, 66], [104, 40], [98, 4, 1], [50, 16], [0, 20], [-50, 16]]; k.blob(G, d < 0 ? k.dark(gum, .06) : gum); k.blob(G, k.grain(k.a(k.dark(gum, .4), .7), 0, 46, 0, 84)); k.line([[-70, 50], [-20, 60]], k.a('#FFFFFF', .5), 6); for (let i = 0; i < 6; i++) { const q = i - 2.5, w = 27 - 1.6 * k.abs(q), h = (long ? 40 : 34) - 4 * k.abs(q); k.box(q * 29 - w / 2, 14 - 1.6 * q * q - (h - 24), w, h, i === 4 && long ? glow : '#FBF6E6', 8); } }); });
      const glass = (x, y, a, f, kind) => k.at(x, y, a, 1, () => { const G = [[-150, -330, 1], [-138, -160], [-124, 0, 1], [124, 0, 1], [138, -160], [150, -330, 1]]; k.blob(G, k.a(k.mix(soft, pale, .3), .2)); k.blob([[-144, -262, 1], [-135, -150], [-120, -10, 1], [120, -10, 1], [135, -150], [144, -262, 1]], k.a(k.mix(mid, '#7FC4CE', .5), .5)); k.oval(0, -262, 144, 15, 0, k.a(k.mix(soft, pale, .4), .5)); f(); k.line([[-126, -300], [-116, -160], [-106, -40]], k.a('#FFFFFF', .55), 13); k.line([[128, -250], [118, -120]], k.a('#FFFFFF', .3), 7); k.oval(0, -330, 150, 17, 0, null, k.a(pale, .8), 5); k.box(-124, -10, 248, 13, k.a(pale, .5), 5); if (kind) k.range(7, i => k.circle(-111 + i * 37, -300, 6, k.a(kind, .85))); });
      const bub = (rate, sync, seed) => k.range(6, i => { const u = k.loop(t, 2.8, i / 6 * (sync ? 1 : 1) + (sync ? 0 : seed)), q = k.sin(t * 3 + i * 2); k.circle(-70 + 28 * i + 7 * q, -110 - 148 * u, (4 + 5 * k.rand(i)) * k.sin(k.min(1, u * 5) * k.PI / 2) * (u < .96 ? 1 : 0) * rate, k.a(pale, .6), k.a('#FFFFFF', .7), 2); });
      // he snores even without his face; she answers with a clack
      const snore = k.max(0, k.sin(t * k.TAU / 4)) * (t < 45 ? 1 : 1 - k.seg(t, 45, 46)), clack = hops.reduce((m, a) => k.max(m, k.pulse(t, a - .3, a + .1, .12)), 0) + [9, 17.4].reduce((m, a) => m + k.pulse(t, a, a + .2, .12) + k.pulse(t, a + .45, a + .65, .12), 0), smile = k.seg(t, 34, 35.4), scare = k.pulse(t, 47.6, 51.6, .3), calm = k.seg(t, 53.4, 54.6);
      const drawHis = () => glass(lx - 84 - kick, DY + 96 + ly, -.02 * kick * .1 - .1 * take * k.osc(t, 1.3), () => { bub(1, smile > .5, .1); teeth(3 * k.sin(t * 40) * scare, -118 + 6 * k.osc(t, 4) - 6 * snore, -.08 * k.osc(t, 4) + .12 * smile * (1 - scare), k.max(.75 * snore * (1 - scare), .95 * scare, .12), 1, true); }, null);
      const drawHer = () => glass(hx + kick, DY + 96 + hy, ha, () => { bub(1, smile > .5, .6); teeth(0, -112 + 5 * k.osc(t, 3.4), -.1 * smile + .06 * k.osc(t, 5) - .1 * k.seg(t, 8, 10) , k.max(clack, .1 + .1 * k.osc(t, 4) * (1 - calm), .7 * scare), .9); }, pop);
      k.oval(lx - 84, DY + 100, 150 * (1 - .3 * take), 16, 0, k.a(deep, .5 - .3 * take)); k.oval(hx, DY + 100, 146, 15, 0, k.a(deep, .5 + hy * .006)); k.oval(lx - 60, DY + 128, 120, 13, 0, k.a(pale, .12 * (1 - take)));
      drawHer();
      // the hand that looks for water
      const reach = k.keys(t, [[44.2, 0], [46.6, 1, 'soft'], [52.2, 1], [54.4, 0, 'soft']]), sq = k.seg(t, 46.7, 47.1) * (1 - k.seg(t, 52, 52.4)), S = 300, wx = k.lerp(-1560, lx - 84 - 118 - .5 * S, reach), wy = DY + 96 - 150 + ly + 12 * k.sin(t * 5) * (1 - sq) * k.pulse(t, 44.6, 46.8, .4), pj = k.mix('#6F8FAF', bg2, .3), op = { skin: '#D9A88A', amb: .16, sleeve: pj, side: .2, spread: .3 };
      if (reach > 0) k.hand(wx, wy, S, { ...op, rot: -.04, flip: false, curl: [.1 + .1 * sq, .12 + .3 * sq, .14 + .32 * sq, .16 + .34 * sq, .2 + .36 * sq] }); drawHis(); if (reach > .5 && sq > .3) k.at(wx, wy, -.04, 1, () => k.clip(c => c.rect(.42 * S, -.75 * S, .8 * S, .5 * S), () => k.hand(0, 0, S, { ...op, curl: [.1 + .1 * sq, .12 + .3 * sq, .14 + .32 * sq, .16 + .34 * sq, .2 + .36 * sq] })));
      if (k.pulse(t, clink, clink + .7, .15) > 0) k.range(5, i => { const a = -2.4 + i * .42, u = k.seg(t, clink, clink + .5); k.line([[-18 + 40 * u * k.cos(a) + 20 * k.cos(a), -124 + 90 * u * k.sin(a)], [-18 + 70 * u * k.cos(a) + 20 * k.cos(a), -124 + 130 * u * k.sin(a)]], k.a(glow, 1 - k.seg(t, clink + .3, clink + .7)), 7); });
    });
    k.vignette(deep, .5);
  },
};
