const R = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export default {
  uk: 'За цими дверима завжди був комод',
  en: 'There used to be a wardrobe behind this door',
  draw(g, t, k) { // macro: keyhole with a sea in it
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wood = k.mix('#7A4A56', bg2, .55), brass = k.mix('#B98A62', bg2, .28);
    k.bg(wood); R(34, i => { const x = -900 + i * 56 + 20 * k.rand(i); k.line([[x, k.T], [x + 26 * k.sin(i), -200], [x - 18, 200], [x + 14, k.B]], k.a(deep, .1 + .16 * k.rand(i + 9)), 4 + 9 * k.rand(i + 5)); }); k.box(k.L, k.T, k.W, k.H, k.grain(k.a(deep, .9), 100, 0, 900, 420));
    // brass plate
    const s = 1.12, plate = [[-190, -470], [0, -520], [190, -470], [214, -300], [196, 0], [214, 330], [180, 470], [0, 520], [-180, 470], [-214, 330], [-196, 0], [-214, -300]]; k.at(0, 0, 0, s, () => {
      k.blob(plate.map(([x, y]) => [x + 22, y + 20]), k.a(deep, .55)); k.blob(plate, brass); k.blob(plate, k.grain(k.dark(brass, .55), -40, -200, 230, 480)); k.blob(plate.map(([x, y]) => [x * .9, y * .94]), null, k.a(pale, .22), 5); for (const y of [-430, 430]) { k.circle(4, y + 4, 26, k.a(deep, .4)); k.circle(0, y, 25, k.light(brass, .12)); k.line([[-15, y - 10], [15, y + 10]], k.dark(brass, .5), 7); }
      R(9, i => k.line([[-150 + 40 * k.rand(i), 160 + i * 26], [-40 + 90 * k.rand(i + 4), 190 + i * 24]], k.a(pale, .1), 3));
    });
    const hole = c => { c.arc(0, -120, 168, 2.12, 1.02 + k.TAU); c.lineTo(158, 330); c.arc(140, 332, 18, 0, 1.57); c.lineTo(-140, 350); c.arc(-140, 332, 18, 1.57, 3.14); c.closePath(); }; g.save(); g.beginPath(); hole(g); g.strokeStyle = k.dark(brass, .5); g.lineWidth = 34; g.stroke(); g.strokeStyle = k.light(brass, .22); g.lineWidth = 8; g.stroke(); g.restore();
    const inn = k.keys(t, [[9, 0], [11, 1], [12.4, .89], [13.4, 1], [14.6, .89], [16, 1], [19, 0]]), lure = k.seg(t, 40, 44), take = k.seg(t, 47.5, 51.4), dark = k.pulse(t, 21, 29, 1.2);
    k.clip(hole, () => {
      k.box(-300, -400, 600, 900, k.lin(0, -300, 0, 350, '#7FC0CC', '#2F7C96', '#173A58')); R(4, i => k.beam([[-120 + i * 70, -300], [-90 + i * 70, -300], [-150 + i * 90 + 30 * k.osc(t, 9, i * .2), 340], [-240 + i * 90 + 30 * k.osc(t, 9, i * .2), 340]], '#D9F2EE', .3));
      R(5, i => { const x = -130 + i * 62; k.tube(R(7, j => [x + 26 * k.sin(j * .7 + t * .9 + i) * j / 6, 350 - j * (30 + 9 * k.rand(i))]), [22, 20, 14, 3], ['#2F6E5E', '#3E8E6E', '#275A5E'][i % 3]); }); k.blob([[-300, 360], [-160, 296], [20, 326], [160, 290], [300, 360]], '#B99A72'); k.blob([[-300, 360], [-160, 296], [20, 326], [160, 290], [300, 360]], k.grain('#5E4A56', 0, 290, 0, 360));
      R(9, i => { const x = 240 - k.frac(t * .05 + k.rand(i)) * 520, y = -150 + i * 34 + 10 * k.osc(t, 3, i * .17), c = i % 3 ? '#F2C8A0' : '#C8627E', z = 1 - dark; k.alpha(z, () => { k.blob([[x - 24, y], [x - 4, y - 11], [x + 18, y], [x + 32, y - 11, 1], [x + 32, y + 11, 1], [x + 16, y + 2], [x - 4, y + 11]], c); k.circle(x - 13, y - 2, 2.6, deep); }); });
      R(7, i => { const u = k.loop(t, 5, i / 7); k.circle(-70 + 24 * k.sin(u * 9 + i) + (i % 3) * 66, 300 - 640 * u, 5 + (i % 3) * 5, k.a(pale, .15), k.a(pale, .7), 3); });
      // somebody large looks back
      if (t > 20 && t < 30.2) { const X = k.lerp(560, 10, k.seg(t, 20.2, 23)) - 560 * k.seg(t, 27, 30); k.circle(X, -40, 330, '#3E5E86'); k.circle(X, -40, 330, k.grain('#1B2C4E', X - 60, -100, X + 200, 260)); const b = k.pulse(t, 25, 25.7, .2); k.circle(X, -70, 104, '#E9E2CE'); k.circle(X + 14 * k.osc(t, 2.4), -66, 62, '#D9A227'); k.oval(X + 14 * k.osc(t, 2.4), -66, 46, 24, 0, '#0E1626'); k.circle(X - 20, -96, 13, pale); if (b > 0) k.clip(c => c.arc(X, -70, 106, 0, k.TAU), () => k.box(X - 120, -190, 240, 240 * b, '#4E70A0')); R(12, i => k.circle(X - 180 + (i % 4) * 110, 110 + k.floor(i / 4) * 60, 17, k.a('#8FB0CE', .3))); }
      // the octopus knows about keys
      if (lure > 0) { const q = R(9, j => { const u = j / 8; return [k.lerp(-250, k.lerp(70, -60, take), u) + 46 * k.sin(u * 4 + t * 1.2) * (1 - u), k.lerp(230, 30 + 40 * take, u) - 120 * k.sin(u * 3) * lure + 460 * (1 - lure)]; }); k.tube(q, [110, 86, 54, 30, 16], '#C8627E'); k.tube(q, [30, 24, 14, 8, 3], k.a(pale, .22)); R(7, j => k.circle(q[j + 1][0], q[j + 1][1] + 22 - j * 2.6, 13 - j * 1.4, '#F0B0BC')); }
    });
    // key: from the right, too big, honest
    const kx = k.lerp(k.lerp(560, 96, inn), 40, lure * (1 - take)) - 0, second = t > 30, K = (x, y, r, z) => k.at(x, y, r, z, () => { const m = k.mix(soft, pale, .25); k.box(-60, -22, 500, 44, m, 10); k.box(-60, -22, 500, 44, k.grain(k.a(mid, .9), 0, -14, 0, 30), 10); k.box(-58, 14, 34, 74, m, 4); k.box(-10, 14, 34, 52, m, 4); k.box(-58, 14, 34, 74, k.grain(k.a(mid, .9), -50, 20, -20, 100), 4); k.box(70, -32, 26, 64, m, 6); k.circle(520, 0, 104, null, m, 38); k.circle(520, 0, 104, null, k.grain(k.a(mid, .9), 500, -40, 560, 120), 38); });
    const x2 = t < 30 ? k.lerp(1010, 112, inn) : k.keys(t, [[30, 1010], [37.4, 1010], [42, 96], [47.5, 96], [49.4, -92], [53, -190]]), ang = t < 30 ? .1 * k.sin(t * 9) * k.seg(inn, .6, .88) : -.5 * take, z = t < 30 ? 1 : k.keys(t, [[47.5, .8], [49.4, .36]]), ky = t < 30 ? 90 : k.keys(t, [[47.5, 64], [49.4, -100], [53, 40]]);
    if (t < 47.5) { // finger and thumb hold the ring; on release they open first, then the hand leaves
      const op = k.seg(t, 45.4, 46), aw = t < 30 ? 0 : k.seg(t, 45.8, 47.2, 'in2'), r = k.PI + .12 + ang, HO = { skin: '#B97A56', sleeve: '#8C6BD1', rot: r, flip: true, amb: .16, ...(op > 0 ? { curl: [k.lerp(.5, .1, op), k.lerp(.64, .2, op), k.lerp(.5, .2, op), .3, .3] } : { pose: 'pinch' }) }, pr = k.hand(9000, 9000, 250, { ...HO, curl: undefined, pose: 'pinch' }).pinch, rx = x2 + k.cos(ang) * 622 * z, ry = ky + k.sin(ang) * 622 * z, wx = rx + 9000 - pr[0] + 700 * aw, wy = ry + 9000 - pr[1] - 60 * aw;
      k.tube([[wx + 580, wy + 60], [wx + 1300, wy + 200]], [130, 170], k.mix('#8C6BD1', k.P.ambC, .13)); if (op > 0) K(x2, ky, ang, z);
      k.hand(wx, wy, 250, { ...HO, behind: op > 0 ? undefined : () => k.at(0, 0, 0, [1, -1], () => k.at(0, 0, -r, 1, () => k.at(-wx, -wy, 0, 1, () => K(x2, ky, ang, z)))) });
    } else if (t < 49.4) K(x2, ky, ang, z); else k.clip(hole, () => K(x2, ky, ang, z));
    // leaks
    const leak = k.seg(t, 12, 15); R(4, i => { const u = k.loop(t, 2.3 + i * .4, i * .3), x = -118 + i * 78; k.tube([[x, 346], [x + 3, 372 + 50 * leak], [x, 384 + 110 * leak * k.rand(i + 2) + 40 * leak]], [15, 10, 13], k.a('#8CCBD6', .85 * leak)); k.oval(x, 400 + u * u * 500, 8, 14, 0, k.a('#A8DCE4', leak)); });
    const li = k.seg(t, 53, 55.5); if (li > 0) k.glow(0, -40, 520, '#FFE2A8', .6 * li); k.vignette(deep, .65);
  },
};
