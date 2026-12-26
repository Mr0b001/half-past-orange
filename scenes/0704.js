export default {
  uk: 'П’ятий поверх ще торгується',
  en: 'The fifth floor is still negotiating',
  draw(g, t, k) { // one façade, thirty five shutters
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = 190, H = 196, x0 = -665 + 0, y0 = -560;
    const wall = k.mix(bg, pale, .25); k.bg(wall); 
    const Z = k.tall ? 1.7 : 1.86; k.at(0, k.tall ? 60 : 168, 0, Z, () => { const kL = k.L / Z, kR = k.R / Z, kT = k.T / Z - 80, kB = k.B / Z;
    const line = k.lerp(720, -640, k.seg(t, 0, 60, 'lin')); k.poly([[k.L, k.T], [k.R, k.T], [k.R, line - 330], [k.L, line + 330]], k.a(k.mix(mid, deep, .15), .3)); // the shadow of the house opposite sinks... upwards
    for (let r = -4; r < 9; r++) k.box(k.L, y0 + r * H + 178, k.W, 9, k.a(pale, .65));
    const LK = [{ topC: '#E9A92B', style: 'bun', hair: '#8E8C90' }, { topC: '#B23A5B', style: 'curly', skin: '#8A5A3E' }, { topC: '#5C7F5A', style: 'bald', skin: '#DDA583', stache: 1 }, { topC: '#F3EFE4', style: 'long', hair: '#7A3E22' }, { topC: '#7D8FC4', style: 'mop', skin: '#C98B6B' }, { topC: '#D65A7C', style: 'afro', skin: '#6F4631' }];
    const sh = [pop, k.mix(pop, pale, .3), k.mix(mid, deep, .1), k.mix(pop, deep, .25)];
    for (let r = -3; r < 8; r++) for (let c = -4; c < 12; c++) {
      const x = x0 + c * W, y = y0 + r * H, id = c * 17 + r * 5, hero = r === 2 && c === 3; if (x > kR || x + W < kL || y > kB || y + H < kT) continue;
      const order = r === 3 && c === 2 ? 1 : r === 1 && c === 4 ? 3.6 : 1 + (k.abs(c - 3) * 2.1 + k.abs(4 - r) * 1.5) + 7 * k.rand(id), o = hero ? k.keys(t, [[22, 0], [23, .34, 'back'], [26, .34], [26.5, 0, 'in2'], [36, 0], [37, .62, 'back'], [41, .62], [41.5, 0, 'in2'], [51, 0], [53, 1, 'back']]) : k.seg(t, order, order + 1.1, 'back'), col = sh[k.floor(k.rand(id + 3) * 4)], wx = x + 48, wy = y + 14, ww = 94, wh = 142;
      k.box(wx - 9, wy - 9, ww + 18, wh + 16, pale, 4); const room = k.mix(hero ? '#5B4A7A' : k.mix(deep, mid, .5), glow, .2 * k.rand(id + 1)); k.box(wx, wy, ww, wh, room);
      if (o > .02) k.clip([[wx, wy], [wx + ww, wy], [wx + ww, wy + wh], [wx, wy + wh]], () => {
        const kind = hero ? 9 : k.floor(k.rand(id + 9) * 6), s = t - order;
        if (kind < 2) { const lk = LK[(id * 7 + 700) % 6], a = k.seg(s, .5, 2); k.person(wx + 47, wy + 262 + 60 * (1 - a), 270, { look: lk, view: 'front', turn: .6 * k.wob(t, id, .25), eyes: k.blink(t, id), mouth: .5, hands: k.pulse(s, 1.5, 6, .8) > .1 ? [[.1 + .13 * k.pulse(s, 1.5, 6, .8), -.8 - .2 * k.pulse(s, 1.5, 6, .8)], [-.1 - .13 * k.pulse(s, 1.5, 6, .8), -.8 - .2 * k.pulse(s, 1.5, 6, .8)]] : undefined, amb: .1, seed: id }); }
        else if (kind === 3) { k.box(wx, wy + wh - 26, ww, 40, k.mix(mid, deep, .2)); k.beast(wx + 47, wy + wh - 26, 48, { look: { kind: 'cat', color: ['#C98A4E', '#3F3A48', '#D8D2C4'][(id + 90) % 3] }, pose: 'sit', face: id % 2 ? 1 : -1, tilt: .2 * k.wob(t, id, .5) }); }
        else if (kind === 4 || kind === 2) { k.at(wx + 47, wy, .06 * k.osc(t, 4, k.rand(id)), 1, () => { k.line([[0, 0], [0, 46]], deep, 3); k.blob([[-26, 66, 1], [0, 34], [26, 66, 1]], glow); }); k.circle(wx + 47, wy + 68, 34, k.a(glow, .18)); }
        else if (kind === 5) k.at(wx, wy, 0, 1, () => { const w = 5 * k.osc(t, 3, k.rand(id)); k.box(0, 92, 94, 60, k.mix(mid, deep, .3)); k.blob([[36, 92], [32, 74], [47, 66], [62, 74], [58, 92]], pop); k.tube([[47, 70], [44, 50], [50, 34 + w * .4]], [5, 4, 3], '#5E8F5A'); k.circle(50, 32 + w * .4, 9, '#E9A92B'); for (const m of [1, -1]) k.at(m > 0 ? 0 : 94, 0, 0, [m, 1], () => { const C = [[0, 0, 1], [44, 0, 1], [36, 40], [15, 78], [20 + w, 110], [24 + w * 1.6, 142, 1], [0, 142, 1]]; k.blob(C, k.mix(pale, soft, .15)); k.blob(C, k.grain(k.a(mid, .6), 8, 20, 40, 90)); k.range(2, j => k.line([[14 + j * 14, 0], [10 + j * 8, 50], [7 + j * 4, 78], [9 + j * 6 + w, 140]], k.a(mid, .4), 2)); k.line([[0, 77], [16, 79]], pop, 5); }); k.box(0, 0, 94, 5, k.mix(mid, deep, .2)); });
        else if (kind === 9) { const awake = t > 50, y2 = wy + (awake ? 292 : 300); k.person(wx + 47, y2, 300, { look: { style: 'mop', hair: '#B5482A', skin: '#F0C3A3', topC: '#E3A0A8' }, view: 'front', eyes: awake ? k.clamp((t - 54) * 2) * k.blink(t) : .32, brow: -.8, mouth: awake ? k.keys(t, [[54, -.6], [57, .5]]) : -.9, hands: awake ? [[.16, -.98 + .1 * (1 - k.seg(t, 52, 54))], [-.16, -.98 + .1 * (1 - k.seg(t, 52, 54))]] : [[.12, -.9], null], amb: .05 }); }
      });
      for (const s of [-1, 1]) { const hx = s < 0 ? wx : wx + ww, w = ww / 2 * k.cos(o * 2.75) * -s, skew = 14 * k.sin(k.min(o, 1) * 2.75); const P = [[hx, wy], [hx + w, wy + (o > .57 ? -skew * .4 : skew * .5)], [hx + w, wy + wh + (o > .57 ? skew * .4 : skew * .5)], [hx, wy + wh]]; if (o > .57) k.poly(P.map(([a, b]) => [a + 7, b + 9]), k.a(deep, .22)); k.poly(P, hero ? k.mix('#D8456A', bg, .15) : col); k.line([[hx + w / 2, wy + 12], [hx + w / 2, wy + wh - 8]], k.a(deep, .32), k.abs(w) * .72, { dash: [4, 11.5], cap: 'butt', smooth: false }); }
      if (!hero && k.rand(id + 20) > .72 || hero) { const by = wy + wh - 6; k.box(wx - 14, by + 6, ww + 28, 22, k.mix(mid, '#A8506A', .3), 5); k.range(7, i => { const fx = wx - 6 + i * 18; k.line([[fx, by + 6], [fx + 4 * k.wob(t, id + i, .6), by - 12]], '#5E8F5A', 4); k.circle(fx + 4 * k.wob(t, id + i, .6), by - 14, 7, i % 2 ? '#D8456A' : pale); }); }
    }
    // the bird that comes to see whether the hero is up
    const bx = k.keys(t, [[29, 1300], [33, 86], [51.2, 86], [55, -1300, 'in2']]), by = y0 + 2 * H + 150 - k.keys(t, [[29, 300], [33, 0], [51.2, 0], [55, 380, 'in2']]); if (t > 28.5) k.bird(bx, by, 46, { pose: t < 33 || t > 51.2 ? 'fly' : 'perch', flap: t * 4, face: -1, color: k.mix(mid, pale, .3), tilt: .2 * k.pulse(t, 38, 40) });
    k.line([[-100, k.T], [-100, k.B]], k.mix(mid, soft, .3), 14); }); k.vignette(mid, .35);
  },
};
