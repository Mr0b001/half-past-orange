export default {
  uk: 'Сонце прийшло без дзвінка й роззулось',
  en: 'The sun came without calling and took off its shoes',
  draw(g, t, k) { // Nina, an hour and a quarter into her night
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Z = k.tall ? .86 : 1, sheet = k.mix(pale, '#BFD3E0', .4), pil = k.mix(pale, '#F0D6DC', .35), N = k.cast.nina;
    k.bg(k.mix(mid, sheet, .55), k.mix(mid, sheet, .7)); k.at(0, 0, 0, Z, () => {
      const L = k.L / Z, R = k.R / Z, B = k.B / Z, T = k.T / Z; k.range(11, i => k.box(L, T + i * 200, R - L, 90, k.a(deep, .05)));
      // night table: shoes of the day are elsewhere, here are the ear plugs, water, the badge
      k.box(500, 60, 330, 700, '#8A5A3E', 10); k.box(500, 60, 330, 700, k.grain('#4E2F1F', 600, 80, 840, 420), 10); k.box(526, 92, 278, 104, '#9A6748', 8); k.box(526, 92, 278, 104, null, 8, '#6E4630', 5); k.circle(665, 144, 13, '#D9B25A'); k.box(484, 44, 362, 26, '#A8693F', 6); k.box(560, -40, 60, 86, k.a('#BFE3EA', .8), 6); k.box(566, -8, 48, 50, '#8FC3CF', 4); k.box(670, 6, 110, 40, deep, 8); k.circle(700, 26, 6, k.frac(t / 3) < .2 ? pop : k.dark(pop, .5)); 
      // breath moves everything
      const br = k.osc(t, 5.2), stir = k.keys(t, [[24, 0], [26, 1], [30, .3], [31, 0]]), turn = k.keys(t, [[34, 0], [37.5, 1]]), mask = k.keys(t, [[27.5, 0], [31.5, 1]]);
      const P = [[-560, 120], [-540, -190], [-300, -270], [60, -262], [330, -210], [380, 60], [300, 250], [-60, 300], [-440, 270]]; k.blob(P.map(([x, y]) => [x + 14, y + 26]), k.a(deep, .22)); k.blob(P, pil); k.blob(P, k.grain(k.a(mid, .8), -60, -40, 330, 330)); for (const [a, b, c] of [[[-300, -80], [-380, -160], [-470, -170]], [[200, -90], [270, -150], [320, -150]], [[180, 150], [250, 190], [270, 220]]]) k.line([a, b, c], k.a(mid, .5), 6);
      // the stripes of light come through the blinds and creep
      const X = k.spline(t, [[0, -900], [12, -420], [24, -40], [32, 20], [46, 300], [60, 620]]), beams = f => k.range(4, i => { const x = X - i * 190; f(x, i); }); beams((x, i) => k.poly([[x, T], [x + 76, T], [x - 420, B], [x - 520, B]], k.a(glow, .55 - .08 * i)));
      // her head lies on its side
      const hx = -60 + 26 * turn, hy = 10 + 3 * br, rot = -1.36 + .1 * stir + .22 * turn; k.at(hx, hy, rot, 1, () => { const HR = [[-215, -60], [-120, -262], [70, -270], [212, -120], [232, 60], [196, 190], [120, 226], [-120, 220], [-206, 176], [-240, 70]]; k.blob(HR, N.hair); k.range(5, i => k.line([[-20 + i * 14, -236], [-150 + i * 72, -196 + 14 * k.abs(i - 2)], [-222 + i * 108, 20 + 30 * k.abs(i - 2)]], k.a(k.light(N.hair, .28), .4), 5)); k.at(0, 0, -rot, 1, () => k.at(-hx, -hy, 0, 1, () => k.clip(HR.map(([x, y]) => [hx + x * k.cos(rot) - y * k.sin(rot), hy + x * k.sin(rot) + y * k.cos(rot)]), () => beams((x, i) => k.poly([[x, T], [x + 76, T], [x - 420, B], [x - 520, B]], k.a('#FFE9A8', .2 - .04 * i))), true))); k.face(0, 0, 192, { look: { ...N, topC: '#8FB7CF' }, view: 'front', turn: -.2 + .4 * turn, bust: false, eyes: stir > .5 && t < 28 ? .16 : 0, mouth: k.lerp(k.lerp(.15, -.5, stir), .5, k.seg(t, 40, 44)), brow: k.lerp(.1, -1, stir), amb: .12 }); });
      const cr = k.cos(rot), sr = k.sin(rot), W = (x, y) => [hx + x * cr - y * sr, hy + x * sr + y * cr];
      // light on the face itself
      k.clip(c => { c.ellipse(hx + 36, hy + 4, 168, 176, 0, 0, k.TAU); }, () => beams((x, i) => k.poly([[x, T], [x + 76, T], [x - 420, B], [x - 520, B]], k.a('#FFE9A8', .16 - .03 * i))));
      // the mask: she has drawn open eyes on it, for doctors
      const mk = k.lerp([0, -168], [0, 4], mask); if (true) k.at(hx, hy, rot, 1, () => { const f = (-.2 + .4 * turn) * 60; k.line([[-196, mk[1] - 6], [f, mk[1] - 20], [196, mk[1] - 6]], '#2E8C87', 16); const m = [[-150 + f, mk[1] - 40], [0 + f, mk[1] - 50], [150 + f, mk[1] - 40], [152 + f, mk[1] + 26], [70 + f, mk[1] + 58], [f, mk[1] + 22], [-70 + f, mk[1] + 58], [-152 + f, mk[1] + 26]]; k.blob(m, '#2E8C87'); k.blob(m, k.grain('#174B48', f, mk[1] - 20, f + 130, mk[1] + 70)); for (const s of [-1, 1]) { k.oval(f + s * 74, mk[1] + 2, 38, 25, 0, pale); k.circle(f + s * 74 + 8, mk[1] + 4, 16, deep); k.circle(f + s * 74 + 13, mk[1] - 2, 5, pale); k.range(3, i => k.line([[f + s * 74 - 24 + i * 24, mk[1] - 26], [f + s * 74 - 30 + i * 30, mk[1] - 42]], deep, 5)); } });
      // hand that does it without waking up
      const hv = k.pulse(t, 25.4, 34.5, 2); if (hv > 0) { const q = W(80, k.lerp(-190, -30, mask)); k.hand(k.lerp(340, q[0] + 70, hv), k.lerp(520, q[1] + 150, hv), 200, { pose: 'pinch', rot: -1.9, flip: true, skin: N.skin, sleeve: '#8FB7CF', amb: .12 }); }
      // blanket, breathing
      const top = 236 - 14 * br, bl = '#D9A9B4', q = [[L - 60, B + 40, 1], [L - 60, 380, 1], [-560, 320], [-240, top + 40], [90, top - 6], [380, top + 10], [620, 260], [R + 60, 330, 1], [R + 60, B + 40, 1]]; k.blob(q, bl); k.blob(q, k.grain(k.dark(bl, .3), 0, 300, 0, 760)); k.line(q.slice(1, 8).map(([x, y]) => [x, y + 26]), pale, 30); k.range(8, i => k.range(3, j => { const x = -700 + i * 210 + (j % 2) * 100, y = 372 + j * 84 - 8 * br; k.circle(x, y, 13, pale); k.circle(x, y, 5, '#F2C230'); })); k.clip(q, () => beams((x, i) => k.poly([[x, T], [x + 76, T], [x - 420, B], [x - 520, B]], k.a(glow, .4 - .07 * i))), true);
      // she sleeps; the sun finds the glass on the table and plays there quietly
      const gl = k.seg(t, 48, 54); if (gl > 0) { k.glow(590, 10, 220, glow, .8 * gl); const wv = 5 * k.osc(t, 3); k.range(5, i => k.line([[180, -300 - i * 17 + wv], [330, -352 - i * 18 - wv], [480, -330 - i * 19 + wv], [600, -270 - i * 20]].map(([x, y]) => [k.lerp(590, x, gl), k.lerp(-20, y, gl)]), k.a(['#8C6BD1', '#5BA3D9', '#8DB255', '#F2C230', '#E5736B'][i], .5 * gl), 17)); k.beam([[582, -34], [600, -34], [610, -270], [190, -300]], glow, .3 * gl); }
      if (mask > .9) k.range(3, i => { const u = k.loop(t, 5.2, i / 3); k.circle(k.lerp(-250, -330, u), k.lerp(-140, -330, u) + 10 * k.sin(u * 9), 6 + 11 * u, null, k.a(deep, .55 * k.sin(u * k.PI)), 5); });
    }); k.vignette(deep, .4);
  },
};
