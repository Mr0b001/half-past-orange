export default {
  uk: 'Він малює між ударами серця',
  en: 'He paints between two beats of his heart',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; const hand = (x, y, s, rot, o = {}) => { const [u, v] = o.at || [.64, .01], f = o.flip ? -1 : 1, X = x - s * (u * k.cos(rot) - v * f * k.sin(rot)), Y = y - s * (u * k.sin(rot) + v * f * k.cos(rot)); k.at(X, Y, rot, [1, f], () => { const C = o.sleeve || o.skin || '#D9A27C', P = [[-1900, 0], [-s * 1.5, 0]], W = s * (o.sleeve ? .54 : .34); k.tube(P, W, C); k.tube(P, W, k.grain(k.a(k.dark(C, .34), .8), 0, -s * .02, 0, s * .32)); }); k.hand(X, Y, s, { curl: [.8, .8, .3, .2, .1], rot, ...o }); return [X, Y]; }; const beat = .92, h = k.frac(t / beat), thump = Math.exp(-h * 9) * k.sin(h * 26), J = thump * 5; k.bg(k.mix(bg, bg2, .5));
    g.fillStyle = k.speck(k.a(mid, .2), .15); g.fillRect(k.L, k.T, k.W, k.H); k.range(20, i => k.line([[k.L, -1100 + i * 116], [k.R, -1060 + i * 116]], k.a(mid, .12), 7)); // felt
    const lens = k.tall ? 1 : 1; k.line([[-330, 330], [-720, 700]], k.mix(mid, deep, .55), 74); k.line([[-330, 330], [-720, 700]], k.grain(k.a(deep, .7), -520, 500, -480, 545), 74); k.line([[-330, 330], [-400, 396]], '#D9A227', 78, { cap: 'butt' }); k.circle(20, 24, 466, k.a(deep, .14)); k.circle(0, 0, 466, k.rad(-60, -120, 40, 560, pale, bg2)); // loupe
    const grain = (X, Y, rot, prog, sc = 1) => k.at(X, Y, rot, sc, () => {
      k.oval(16, 150, 380, 40, 0, k.a(deep, .16)); const G = [[-410, 20], [-340, -100], [-80, -166], [220, -146], [380, -50], [412, 30], [330, 116], [60, 160], [-250, 140]]; k.blob(G, '#F7F1DF'); k.blob(G, k.grain('#D9CBA6', 0, 0, 120, 210));
      if (prog > 0) k.clip(G, () => k.clip(c => { const E = -420 + 850 * prog; c.moveTo(-430, -200); for (let y = -200; y <= 200; y += 10) c.lineTo(E - 26 + 18 * k.sin(y * .11) + 14 * k.sin(y * .047 + E * .06) - .0006 * y * y, y); c.lineTo(-430, 200); c.closePath(); }, () => {
        k.box(-420, -200, 840, 270, '#BFE0EE'); k.circle(-230, -76, 30, '#F2C94C'); k.box(-420, 60, 840, 140, mid); k.range(9, i => k.line([[-380 + i * 90, 100 + (i % 2) * 22], [-350 + i * 90, 92 + (i % 2) * 22], [-320 + i * 90, 100 + (i % 2) * 22]], pale, 4));
        k.range(9, i => { const x = -330 + i * 76, H = 70 + 60 * k.rand(i + 4), c = [pop, '#EFD9A8', '#7FB7A6', pale, '#D98A5A'][i % 5]; k.box(x, 66 - H, 72, H, c); k.poly([[x - 5, 66 - H], [x + 36, 34 - H], [x + 77, 66 - H]], k.dark(c, .3)); k.range(4, j => k.box(x + 12 + (j % 2) * 28, 80 - H + k.floor(j / 2) * 32, 15, 20, deep, 2)); });
        k.box(60, -120, 56, 190, '#EFD9A8'); k.poly([[52, -120], [88, -160], [124, -120]], pop); k.circle(88, -84, 19, pale, deep, 4); k.line([[88, -84], [88, -98]], deep, 3); k.line([[88, -84], [80, -90]], deep, 3); k.poly([[210, 92], [300, 92], [280, 116], [230, 116]], pop); k.poly([[256, 86], [256, 20], [296, 82]], pale);
      }), true); k.oval(-120, -96, 150, 18, -.14, k.a('#FFFFFF', .55)); });
    const itch = k.seg(t, 33, 38.6, 'in2'), snz = k.seg(t, 39, 39.5), fly = k.clamp((t - 39.1) / 2.6), prog = k.clamp((t - 2) / 34) , p2 = k.clamp((t - 50) / 34);
    const back = snz * Math.exp(-k.max(0, t - 39.4) * 3), shake = itch * (t < 39 ? 1 : 0) * 7 * k.sin(t * 40);
    if (fly < 1) grain(J * .4 + 1900 * fly * fly * -1, J - 420 * k.sin(fly * 2.2) + 140 * fly, -7 * fly, prog);
    const come = k.seg(t, 44.5, 48, 'soft'), drop = k.seg(t, 48, 48.5, 'bounce'); if (come > 0) grain(k.lerp(1700, 0, come) + J * .4, k.lerp(-120, 0, drop) + J, .06 * (1 - drop), p2);
    // the brush of three hairs waits for the pause
    const inPause = k.seg(h, .3, .45) * (1 - k.seg(h, .88, .99)), P = t < 42 ? prog : p2, act = (t > 2 && t < 36) || t > 50 ? 1 : 0, bx = k.lerp(-400, 400, P) + 6 * k.sin(t * 8) * inPause, by = 10 + 90 * k.sin(t * 1.9) * (1 - k.abs(P * 2 - 1) ** 3) * .9, up = (1 - inPause) * 46 * act + 330 * k.max(itch * .4, k.pulse(t, 38, 49.8, 1.2)) * (1 - act * (t < 30 ? 1 : 0)) + 700 * k.pulse(t, 39.6, 49.4, 1.6);
    const tx = bx + up * .5 + shake, ty = by - up + J; k.at(tx, ty, .62, 1, () => { k.poly([[0, 0], [-10, -70], [10, -70]], '#5A3A2A'); k.box(-12, -132, 24, 64, '#D9A227', 5); k.poly([[-12, -130], [12, -130], [20, -520], [-20, -520]], pop); k.poly([[-12, -130], [12, -130], [20, -520], [-20, -520]], k.grain(k.a(deep, .6), 0, -300, -22, -300)); });
    hand(tx + 150, ty - 212, 300, 2.5, { flip: true, skin: '#E5B79A', sleeve: '#6E7480' });
    if (come > 0 && t < 52) { const z = k.seg(t, 48.4, 51), x = k.lerp(1700, 0, come) + 330 + z * 700, y = k.lerp(-120, 0, drop) - 30 - z * 300; k.line([[x, y], [x + 180, y - 70], [x + 520, y - 260]], k.mix(mid, pale, .4), 14); k.line([[x, y + 44], [x + 180, y + 4], [x + 520, y - 230]], k.mix(mid, pale, .2), 14); }
    k.range(24, i => { const u = (t - 39.05 - k.rand(i) * .25) / .9; if (u > 0 && u < 1) k.circle(k.lerp(600, -760, u) , -330 + 460 * u * (k.rand(i + 9) + .2), 6 + 26 * u, k.a(pale, .8 * (1 - u))); });
    k.circle(0, 0, 474, null, k.mix(mid, deep, .4), 34); k.circle(0, 0, 474, null, k.grain(k.a(deep, .8), -100, -60, 360, 380), 34); k.circle(0, 0, 459, null, k.a(pale, .6), 5); g.beginPath(); g.arc(0, 0, 420, 3.6, 4.4); g.strokeStyle = k.a('#FFFFFF', .55); g.lineWidth = 16; g.stroke();
    // pulse at the wrist
    k.vignette(mid, .25 + .12 * k.abs(thump));
  },
};
