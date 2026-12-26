export default {
  uk: 'Одна волосинка прокинулась раніше за всіх',
  en: 'One hair got up before everyone else',
  draw(g, t, k) { // macro: the crown of a boy's head, one hair with a will of its own
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = '#5B3A34', HD = '#3A2430', HL = '#8A5A48', skin = '#E3AE8C', wall = k.mix(bg, bg2, .4);
    k.bg(k.mix(wall, bg, .4), wall); // bathroom tiles in morning light
    k.range(20, i => k.line([[-1240 + i * 130, k.T], [-1240 + i * 130, k.B]], k.a(pale, .3), 5)); k.range(20, j => k.line([[k.L, -1150 + j * 130], [k.R, -1150 + j * 130]], k.a(pale, .3), 5));
    k.poly([[-900 + t, k.T], [-560 + t, k.T], [60 + t, 600], [-380 + t, 600]], k.a(glow, .28)); k.poly([[-480 + t, k.T], [-400 + t, k.T], [240 + t, 600], [130 + t, 600]], k.a(glow, .28));
    // his own opinion of it, in the mirror
    const up = k.keys(t, [[6.4, 1], [9.6, 0], [12.4, 0], [13.2, 1], [18.6, 1], [21, 0], [28.2, 0], [28.9, 1], [34, 1], [35.2, 0], [46.8, 0], [47.6, 1]]), MX = 300, MY = -214, blink = k.blink(t, 2);
    k.oval(MX + 14, MY + 18, 196, 214, 0, k.a(mid, .45)); k.oval(MX, MY, 194, 212, 0, k.mix(pop, pale, .15)); k.oval(MX, MY, 194, 212, 0, k.grain(k.dark(pop, .45), MX - 60, MY - 80, MX + 150, MY + 190)); k.oval(MX, MY, 172, 190, 0, k.mix(wall, pale, .5)); const mir = c => c.ellipse(MX, MY, 172, 190, 0, 0, k.TAU);
    k.clip(mir, () => { k.poly([[MX - 200, MY + 60], [MX - 40, MY - 200], [MX + 60, MY - 200], [MX - 150, MY + 200]], k.a('#FFFFFF', .35)); const rise = up * 34;
      k.tube([[MX - 4, MY - 58], [MX - 8, MY - 76 - rise * .5], [MX - 2 - 14 * (1 - up), MY - 70 - rise * 1.5]], [8, 6, 2], H);
      k.face(MX, MY + 46, 104, { look: { kid: 1, skin, hair: H, style: 'short', topC: '#5E9AA0' }, view: 'front', eyes: blink * (t > 35 && t < 44 ? .7 : 1), gaze: [k.keys(t, [[6, 0], [8, -.4], [10, .2], [13, 0]]), -.75 + .5 * k.pulse(t, 36, 45, .6)], brow: k.keys(t, [[12, .2], [13.2, .9], [18, .4], [21, .1], [28.6, 1], [33, -.3], [44, -.1], [47.6, 1], [51, .6]]), mouth: k.keys(t, [[9, .2], [10.6, .7], [12.8, .7], [13.4, -.4], [20, -.2], [23, .5], [28.4, .5], [29, -.6], [36, -.2], [45, .5], [47.6, -.2], [51, .9]]), tilt: .04 * k.osc(t, 5), bust: false }); }); g.beginPath(); g.ellipse(MX, MY, 172, 190, 0, 3.4, 4.5); g.strokeStyle = k.a('#FFFFFF', .7); g.lineWidth = 9; g.lineCap = 'round'; g.stroke();
    // the head from behind: a hill
    const press = k.pulse(t, 34.7, 44.4, .5), nod = 7 * press + 3 * k.osc(t, 4.6) + 5 * k.settle(t, 9, 1, 2, 3);
    k.at(0, nod, 0, 1, () => {
      for (const s of [-1, 1]) { k.oval(s * 612, 560, 58, 96, s * .2, skin); k.oval(s * 612, 560, 58, 96, s * .2, k.grain('#B4705C', s * 612, 520, s * 612 - 50, 640)); }
      k.blob([[-250, 780, 1], [-220, 1000], [-560, 1100, 1], [-560, 1400, 1], [560, 1400, 1], [560, 1100, 1], [220, 1000], [250, 780, 1]], skin); k.blob([[-700, 1400, 1], [-620, 1080], [-240, 990], [0, 1030], [240, 990], [620, 1080], [700, 1400, 1]], '#5E9AA0');
      const D = [[-640, 580], [-566, 330], [-330, 134], [0, 62], [330, 134], [566, 330], [640, 580], [540, 800], [270, 880], [0, 850], [-270, 880], [-540, 800]]; k.blob(D, H); k.clip(D, () => {
        k.range(64, i => { const a = -1 + 2 * (i + .5) / 64, r = k.rand(i), c = [HD, HL, k.mix(H, HL, .5)][i % 3], w = 5 + 10 * r; k.tube([[a * 26 + 8 * k.sin(i), 96 + 16 * r], [a * 200 - 30 * (1 - a * a), 150 + 90 * r - 70 * a * a * r], [a * 520, 330 + 120 * r - 60 * k.abs(a)], [a * 690, 640 + 200 * r]], [w * .5, w, w, 3], k.a(c, .75)); });
        k.blob(D, k.grain(k.a('#24141F', .75), -120, 180, 520, 760)); k.range(7, i => k.line([[-470 + i * 26, 330 - i * 26], [-300 + i * 30, 214 - i * 14], [-120 + i * 22, 160 - i * 5]], k.a('#F0B98E', .22), 7));
      // whorl
      k.range(9, i => { const a = i / 9 * k.TAU, q = u => [k.cos(a + u * 1.5) * (10 + 56 * u), 96 + k.sin(a + u * 1.5) * (4 + 21 * u)]; k.line([q(0), q(.35), q(.7), q(1)], i % 2 ? HL : HD, 6); }); }, true);
      // hair: heading is integrated along its length, so it bends and never breaks
      const hair = (x, y, len, th, bend, w) => { const p = [[x, y]], n = 9; let a = -k.PI / 2 + th; for (let i = 0; i < n; i++) { const u = i / n; a = -k.PI / 2 + th * k.min(1, .45 + u * 1.2) + bend * u; const q = p[i]; p.push([q[0] + k.cos(a) * len / n, q[1] + k.sin(a) * len / n]); } k.tube(p, u => k.lerp(w, 2.5, u ** 1.4), H); k.line(p.slice(0, 7).map(([a, b]) => [a - w * .22, b]), k.a('#D99A74', .8), 2.6); return p[n]; };
      const spr = s => k.settle(t, s, 1, 2.1, 1.5), think = k.pulse(t, 24, 25.2, .4) * .32 + k.pulse(t, 26, 27, .3) * .5, LIE = 1.66;
      let th = k.lerp(LIE, .1, up) - think * (t < 28 ? 1 : 0) + .05 * k.osc(t, 2.9) * up + .55 * (spr(13.05) + spr(28.75) + spr(47.45)) * up; const lag = .45 * (spr(12.9) + spr(28.6) + spr(47.3)) * up; const tip = hair(2, 100, 262, th, .3 * (1 - up) - lag + .28 * up, 17);
      const u2 = k.spring(t, 49.4, 1.7, 2.4) * k.seg(t, 49.2, 49.5), u3 = k.spring(t, 51.2, 1.9, 2.4) * k.seg(t, 51, 51.3); hair(-58, 108, 190, k.lerp(-1.62, -.34, u2) + .05 * k.osc(t, 2.3), k.lerp(-.25, -.3, u2), 14); hair(62, 108, 166, k.lerp(1.66, .52, u3) + .05 * k.osc(t, 2.6), .3, 13);
      // water on the hair: one drop thinks at the tip, then goes
      const wet = k.seg(t, 20, 21); if (t > 20 && t < 28.9) { const f = k.max(0, t - 27.6); k.at(tip[0] + 4, tip[1] + 6 + 900 * f * f, 0, wet, () => { k.blob([[0, -20, 1], [13, 4], [0, 17], [-13, 4]], k.a('#D8F0F0', .9)); k.circle(-4, 5, 4, '#FFFFFF'); }); }
      k.range(9, i => { const s = 18.6 + i * .22, u = t - s, X = 40 + 130 * (k.rand(i) - .5), land = .42; if (u > 0 && u < land) k.blob([[X, -330 + 2350 * u * u - 26, 1], [X + 9, -330 + 2350 * u * u], [X, -330 + 2350 * u * u + 11], [X - 9, -330 + 2350 * u * u]], '#D8F0F0'); else if (u >= land && u < land + .35) { const v = (u - land) / .35; for (const q of [-1, 1]) k.circle(X + q * 34 * v, 92 - 44 * v + 60 * v * v, 5 * (1 - v), '#D8F0F0'); } });
    });
    // act one: the comb, left to right in one curve
    const cIn = k.spline(t, [[4.4, [-1700, -640]], [7, [-600, -150]], [8.2, [-420, -82]], [9.6, [-150, -78]], [10.6, [60, -130]], [12.9, [260, -1560]]]); const arm = (x, y, r, w, s, up, o) => { const F = s * 1.5, ux = k.cos(r), uy = k.sin(r), e = [x - F * ux, y - F * uy], f = [e[0] + 1500 * k.cos(up), e[1] + 1500 * k.sin(up)], c = k.mix('#8F6AA8', k.ambC, k.amb * .8), gd = k.a(k.dark(c, .4), .5), q = [[0, -900], [3000, -900], [3000, 900], [0, 900]].map(([p, v]) => [e[0] + p * ux - v * uy, e[1] + p * uy + v * ux]); k.line([e, f], k.dark(c, .1), w * 1.14); k.line([e, f], k.grain(gd, e[0], e[1], e[0] - 40, e[1] + w * .7), w * 1.14); k.circle(e[0], e[1], w * .53, c); k.clip(q, () => k.hand(x, y, s, { rot: r, skin, sleeve: '#8F6AA8', ...o })); for (const j of [0, 1]) k.line([[e[0] + (8 + j * 16) * ux + w * .3 * k.cos(up), e[1] + (8 + j * 16) * uy + w * .3 * k.sin(up)], [e[0] + (34 + j * 20) * ux, e[1] + (34 + j * 20) * uy]], k.a(k.dark(c, .4), .6), 6); }, cr = k.keys(t, [[7, .35], [9.4, .16], [10.8, -.12], [12, -.5]]); if (t > 4.4 && t < 12.9) arm(cIn[0], cIn[1], cr, 122, 236, 2.6, { pose: 'grip', behind: q => { const [a, b] = q.grip; k.box(a - 66, b - 26, 372, 40, pop, 16); k.box(a - 60, b - 22, 360, 9, k.light(pop, .35), 5); k.range(19, i => k.poly([[a + 48 + i * 13.4, b + 10], [a + 56 + i * 13.4, b + 10], [a + 53 + i * 13.4, b + 92]], k.dark(pop, .15), k.dark(pop, .15), 2)); } });
    // act two: wet fingers
    const w = k.pulse(t, 16.4, 22.6, 1.4); if (w > 0) arm(-150 - 420 * (1 - w), -388 - 260 * (1 - w) + 9 * k.sin(t * 17) * k.pulse(t, 18.4, 21, .3), .5, 120, 232, -1.9, { curl: [.34, .42, .4, .42, .48].map(v => v - .14 * k.max(0, k.sin(t * 17)) * k.pulse(t, 18.4, 21, .3)) });
    // act three: the whole palm, and patience
    if (t > 32 && t < 49) { const x = k.spline(t, [[32, 1150], [33.6, 520], [34.9, 176], [44, 172], [45.4, 300], [48.8, 1200]]), y = k.spline(t, [[32, -420], [33.6, -190], [34.9, 26], [44, 26], [45.4, -120], [48.8, -520]]) + nod * press, dr = i => .12 * k.max(0, k.sin(t * 7 - i * .8)) * k.pulse(t, 38, 41.5, .4), lf = k.seg(t, 43.6, 45); arm(x, y, k.PI + .1 - .06 * press + .12 * lf, 184, 356, -1.05, { flip: true, curl: [.2, .16 + dr(0) + .1 * press, .15 + dr(1) + .1 * press, .17 + dr(2) + .1 * press, .22 + dr(3) + .1 * press] }); }
    k.vignette(mid, .35);
  },
};
