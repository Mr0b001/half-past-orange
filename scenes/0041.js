export default {
  uk: 'Равлик теж повертається додому. З весни',
  en: 'The snail is on its way home too. Since spring',
  draw(g, t, k) { // vertical journey: one wall, one snail, other people's evenings in fast motion
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = 980;
    const up = k.spline(t, [[0, 0], [12, 420], [17, 560], [23, 580], [30, 900], [42, 1500], [48, 1770], [60, 2080]]), wall = k.mix(bg2, mid, .3), creep = k.sin(t * 3.1);
    k.bg(wall); g.save(); g.translate(0, up % 64); g.fillStyle = k.speck(k.a(deep, .4), .15); g.fillRect(k.L, k.T - 70, k.W, k.H + 140); g.restore();
    const cam = y => y + up;
    for (let j = -14; j < 40; j++) { const y = cam(500 - j * 82); if (y < k.T - 90 || y > k.B + 20) continue; k.line([[k.L, y], [k.R, y]], k.a(deep, .28), 5); for (let i = -8; i < 9; i++) k.line([[i * 170 + (j & 1) * 85, y], [i * 170 + (j & 1) * 85, y + 82]], k.a(deep, .22), 5); if (k.rand(j + 50) > .55) k.box(k.floor(k.rand(j + 80) * 10 - 5) * 170 + (j & 1) * 85 + 5, y + 5, 160, 73, k.a(k.rand(j) > .5 ? mid : deep, .2)); }
    g.fillStyle = k.grain(k.a(deep, .75), 100, -60, 900, 420); g.fillRect(k.L, k.T, k.W, k.H);
    // windows on the right, each evening lasts ten seconds at snail speed
    const room = (n) => { const y = cam(-120 - n * 760), x = 20, w = 460, h = 470; if (y > k.B + 60 || y + h < k.T - 60) return; const l = n === 1 ? 1 - k.seg(t, 38, 38.4) : 1, C = k.mix([glow, k.mix(glow, pop, .4), k.mix(glow, '#5AD1C8', .35), glow][n], bg, .1 + .7 * (1 - l)); k.box(x - 30, y - 30, w + 60, h + 60, k.mix(mid, soft, .35), 6); k.box(x, y, w, h, C); k.glow(x + w / 2, y + h / 2, 560, glow, .4 * l);
      k.clip([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], () => { const d = k.mix(deep, bg2, .25), T = t * 5; const sil = { skin: d, hair: d, topC: d, botC: d, legs: d, shoe: d };
        if (n === 0) { // cooking, dancing, eating, all of it
          const px = x + 200 + 120 * k.sin(T * .37), q = x + 260 + 130 * k.sin(T * .31 + 2), tw = v => (v < 0 ? -1 : 1) * k.clamp(Math.abs(v) * 3.2, .62, 1); k.at(px, 0, 0, [tw(k.cos(T * .37)), 1], () => k.person(0, y + 660, 520, { look: { ...sil, style: 'bun', top: 'dress' }, amb: 0, eyes: 0, mouth: 0, seed: 3, hands: [[.2 + .06 * k.sin(T), -.72], [.15, -.6 - .2 * k.abs(k.sin(T * .6))]] })); k.at(q, 0, 0, [tw(k.cos(T * .31 + 2)), 1], () => k.person(0, y + 690, 560, { look: { ...sil, bulk: 1.3 }, amb: 0, eyes: 0, mouth: 0, seed: 5, hands: [[.22, -.6 - .2 * k.abs(k.sin(T * .43))], [.1, -.5]] })); k.box(x, y + 420, w, 60, d); }
        if (n === 1) { k.box(x + 40, y + 60, 150, 330, k.mix(d, C, .3)); k.range(24, i => k.box(x + 50 + (i % 6) * 22, y + 74 + k.floor(i / 6) * 80, 16, 60, [pop, d, '#8C6BD1', mid][i % 4])); k.person(x + 310, y + 640, 520, { look: { ...sil, style: 'curly' }, face: -1, amb: 0, eyes: 0, mouth: 0, hands: [[.2, -.7 - .1 * k.sin(T * .9)], [.25, -.64 + .1 * k.sin(T * .7)]], tilt: .2 }); }
        if (n === 2) { const b = k.abs(k.sin(T * .55)); k.blob([[x + 60, y + h, 1], [x + 80, y + 330], [x + 360, y + 300], [x + 420, y + h, 1]], k.mix(d, pop, .3)); k.person(x + 230, y + 560 - 90 * b, 360, { look: { ...sil, kid: 1, style: 'pony', top: 'dress' }, view: 'back', amb: 0, eyes: 0, mouth: 0, wind: .6, hands: [[.32, -.7 - .12 * b], [-.32, -.7 - .12 * b]], feet: [[.12, -.02], [-.12, -.02]] }); }
        if (n === 3) { k.line([[x + w / 2, y], [x + w / 2, y + 90]], d, 6); k.oval(x + w / 2, y + 100, 60, 22, 0, d); k.box(x + 60, y + 380, 340, 16, d); k.beast(x + 330, y + 380, 110, { color: d, pose: 'sit', amb: 0, face: -1 }); }
        k.box(x, y, w, h, k.lin(x, 0, x + w, 0, k.a(pale, .2), k.a(pale, 0))); }); k.box(x + w / 2 - 9, y, 18, h, k.mix(mid, soft, .35)); k.box(x - 60, y + h + 26, w + 120, 34, k.mix(mid, soft, .5), 6); k.shadow(x + w / 2, y + h + 70, 300, 16, deep, .5); if (n === 0 || n === 2) k.range(3, i => { const fx = x + 60 + i * 130; k.box(fx, y + h - 36, 90, 64, k.mix('#C9764A', bg, .3), [4, 4, 14, 14]); k.range(5, q => k.oval(fx + 10 + q * 17, y + h - 56 - 14 * k.rand(q + i * 5), 17, 24, k.rand(q) - .5, k.mix('#2F7A5A', bg, .25))); }); };
    [0, 1, 2, 3].forEach(room);
    // drainpipe on the left, ivy as a destination
    k.box(-460, k.T, 62, k.H, k.mix(mid, soft, .15)); k.box(-460, k.T, 62, k.H, k.grain(k.a(deep, .9), -440, 0, -395, 0)); for (let j = -3; j < 8; j++) { const y = cam(300 - j * 520); if (y > k.T - 60 && y < k.B + 60) k.box(-474, y, 90, 34, k.mix(mid, soft, .3), 5); }
    k.range(46, i => { const y0 = -2130 - 240 * k.rand(i), y = cam(y0 + 60 * k.rand(i + 3)), x = -420 + 440 * k.rand(i + 7); if (y > k.T - 80 && y < k.B + 80) k.at(x, y, k.rand(i + 2) * 6 + .1 * k.wob(t, i, .6), 1, () => k.blob([[0, 34, 1], [-34, 6], [-20, -18], [0, -40, 1], [20, -18], [34, 6]], k.mix(['#2F7A5A', '#3E8E6A', '#1F5A4C'][i % 3], bg, .25))); });
    // slime: a silver road with a date on it
    const SX = u => -190 + 26 * k.sin(u / 170); const tr = []; for (let i = 0; i < 26; i++) tr.push([SX(up - i * 40), 150 + i * 40]); k.line(tr, k.a(pale, .2), 58); k.line(tr.map(([x, y]) => [x - 14, y]), k.a(pale, .35), 6);
    // the snail climbs; scares; continues
    const shy = k.pulse(t, 17.6, 23.6, .7), x = SX(up), len = 190 + 14 * creep - 60 * shy;
    k.at(x, 60, .06 * k.cos(up / 170), 1.06, () => {
      k.blob([[-46, 130, 1], [-60, 40], [-50, -60], [-36, -len + 40], [0, -len], [36, -len + 40], [44, -40], [46, 60], [24, 150]], k.a(deep, .35)); const b = [[-30, 170, 1], [-52, 60], [-44, -70], [-36, -len + 30], [-4, -len - 6], [30, -len + 30], [36, -60], [34, 60], [6, 172, 1]], sk = '#C9A98A'; k.blob(b, sk); k.blob(b, k.grain(k.a('#6E4A3A', .85), -20, 0, 50, 120)); k.range(7, i => k.line([[-42, 110 - i * 36 + 5 * creep], [-24, 104 - i * 36 + 5 * creep]], k.a('#6E4A3A', .5), 5));
      for (const [s, l] of [[-1, 86], [1, 96]]) { const e = l * (1 - .85 * shy), ex = s * 26 + s * 24 * (1 - shy) + 5 * k.wob(t, s + 3, 1.2), ey = -len + 14 - e; k.tube([[s * 14, -len + 20], [s * 26, -len - e * .4], [ex, ey]], [15, 11, 9], sk); k.circle(ex, ey, 12, '#1c1620'); k.circle(ex + 3, ey - 4, 4, '#fff'); k.tube([[s * 18, -len + 34], [s * 40, -len + 12]], [10, 6], sk); }
      k.at(34 - 12 * shy, 30 + 6 * shy, .1 * k.sin(t * 1.55), 1 + .03 * shy, () => { const s1 = '#C94A5E', s2 = '#F2C98A'; k.circle(14, 14, 116, k.a(deep, .4)); k.circle(0, 0, 112, s1); k.clip(c => c.arc(0, 0, 112, 0, k.TAU), () => { const p = []; for (let i = 0; i <= 90; i++) { const a = i * .23, r = 112 * Math.exp(-a * .115); p.push([k.cos(a + 2) * r * .97, k.sin(a + 2) * r * .97]); } k.line(p, k.dark(s1, .45), 11); k.line(p.map(([a, b2]) => [a * .86, b2 * .86]), s2, 8); k.range(16, i => { const a = i * .393; k.line([[k.cos(a) * 88, k.sin(a) * 88], [k.cos(a) * 108, k.sin(a) * 108]], k.a('#7A1F36', .6), 7); }); }); k.circle(0, 0, 112, k.grain(k.a('#5A1226', .85), 0, -20, 100, 100)); k.oval(-46, -56, 26, 13, -.7, k.a('#fff', .4)); });
    });
    // what frightened it: a falling clothes peg
    const pg = (t - 16.9) / 1.3; if (pg > 0 && pg < 1) k.at(-90 + 40 * pg, k.lerp(k.T - 60, k.B + 60, pg * pg), pg * 9, 1, () => { k.box(-9, -44, 9, 88, '#D9B06A', 3); k.box(2, -44, 9, 88, '#B98A4A', 3); });
    k.vignette(deep, .6);
  },
};
