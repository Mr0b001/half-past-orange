export default {
  uk: 'Човен утік рівно на довжину мотузки',
  en: 'The boat escaped by exactly one rope',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = -120, sea = k.mix('#79C2BC', bg2, .28);
    k.bg(k.mix(bg2, pale, .5), bg2, bg); k.circle(300, -380, 60, pale); k.glow(300, -380, 480, glow, .9);
    const town = () => { k.range(4, i => k.blob([[-1200 + i * 620, H + 4, 1], [-1000 + i * 620, H - 120 - 60 * k.rand(i)], [-700 + i * 620, H - 60], [-520 + i * 620, H + 4, 1]], k.mix(bg, mid, .2))); k.range(26, i => { const x = -900 + i * 74, h = 50 + 90 * k.rand(i + 4); if (i === 15) { k.box(x + 6, H - 250, 46, 250, k.mix(bg, mid, .55)); k.poly([[x, H - 250], [x + 29, H - 310], [x + 58, H - 250]], '#B5603F'); k.clock(x + 29, H - 216, 18, { second: false }); } else { k.box(x, H - h, 68, h, k.mix(k.pick([bg, soft, '#E7A98C'], i), mid, .2 + .2 * k.rand(i))); k.range(4, j => k.box(x + 12 + (j % 2) * 26, H - h + 12 + (j >> 1) * 30, 12, 18, k.mix(mid, bg, .3))); } }); };
    town(); k.box(k.L, H, k.W, k.B - H, k.lin(0, H, 0, 420, k.mix(sea, pale, .4), sea, k.mix(sea, pop, .45))); k.reflect(H, town, { alpha: .3, amp: 5, len: 30, speed: .5 });
    k.range(k.tall ? 56 : 30, i => { const y = H + 20 + (k.tall ? 1100 : 560) * k.rand(i + 3) ** 1.4, x = -900 + 1800 * k.rand(i) + 14 * k.osc(t, 7, k.rand(i)); k.line([[x, y], [x + 40 + (y - H) * .3, y]], k.a(pale, .5), 2 + (y - H) * .009); });
    // drift, tug, return
    const T1 = k.tall, bs = T1 ? .78 : 1, qx = T1 ? 116 : 0, X0 = t < 33 ? k.spline(t, [[0, -90], [8, -75], [18, 40], [27, 200], [33, 300]]) : k.spline(t, [[33, 300], [34.2, 312], [37, 250], [44, 60], [52, -80], [60, -110]]), X = T1 ? X0 * .55 + 40 : X0, tug = t > 33 ? Math.exp(-(t - 33) * .55) * k.sin((t - 33) * 5) : 0, Y = 210 + 5 * k.osc(t, 4), rot = .015 * k.osc(t, 5) - .06 * tug;
    // quay, bollard
    k.at(qx, 0, 0, 1, () => { k.box(-1300, 60, 800, 1400, k.mix(bg, mid, .38)); k.box(-1300, 60, 800, 1400, k.grain(k.a(deep, .5), -900, 120, -520, 400)); k.box(-1310, 40, 830, 34, k.mix(soft, mid, .16), 6); k.range(3, i => { k.oval(-560, 170 + i * 110, 34, 40, 0, null, deep, 15); }); k.range(12, i => k.tube([[-1240 + i * 66, 420 + 10 * k.osc(t, 5)], [-1246 + i * 66, 400], [-1240 + i * 66, 370 + 20 * k.rand(i)]], [20, 24, 3], k.mix('#5E8A62', mid, .2))); k.range(4, r => k.range(6, i => k.line([[-1180 + i * 130 + (r % 2) * 60, 130 + r * 86], [-1080 + i * 130 + (r % 2) * 60, 130 + r * 86]], k.a(deep, .16), 4)));
    k.box(-582, 8, 52, 36, deep, 5); k.oval(-556, 4, 40, 15, 0, k.mix(deep, mid, .3)); k.oval(-556, 26, 31, 10, 0, null, '#E9DFC6', 9); }); const bol = [-556 + qx, 24];
    k.range(5, i => { const q = k.loop(t, 7, i / 5); k.oval(X, Y + 66 * bs, 230 * bs + 330 * q, 20 + 40 * q, 0, null, k.a(pale, .5 * (1 - q)), 4); });
    // boat with a sleeper
    const bow = [X - 300 * bs * k.cos(rot), Y - 50 * bs - 300 * bs * k.sin(rot)], len = T1 ? 470 : 735, dx = k.hypot(bow[0] - bol[0], bow[1] - bol[1]), sag = k.max(0, (len - dx) * .62);
    const rp = k.range ? Array.from({ length: 15 }, (_, i) => { const u = i / 14; return [k.lerp(bol[0] + 30, bow[0], u), k.lerp(bol[1], bow[1], u) + sag * 4 * u * (1 - u) + (sag < 20 ? 4 * k.sin(t * 40) * k.sin(u * k.PI) * k.abs(tug) : 0)]; }) : []; const under = rp.filter(p => p[1] > 200); if (under.length > 1) { const a = under[0], b = under.at(-1); k.oval(a[0], 206, 20, 5, 0, null, k.a(pale, .7), 3); k.oval(b[0], 206, 20, 5, 0, null, k.a(pale, .7), 3); } k.clip([[k.L, k.T], [k.R, k.T], [k.R, 205], [k.L, 205]], () => { k.line(rp.map(([x, y]) => [x + 2, y + 5]), k.a(deep, .4), 9); k.line(rp, '#F3EAD2', 9); k.line(rp, k.a('#B98A62', .8), 9, { dash: [3, 13], cap: 'butt' }); }); k.alpha(.3, () => k.line(rp, '#E9DFC6', 8));
    const boat = c => k.at(X, Y, rot, bs, () => {
      k.blob([[-306, -56, 1], [-150, -30], [120, -28], [300, -60, 1], [282, 30], [180, 62], [-170, 62], [-280, 24]], k.mix(mid, deep, .4)); 
      const br = 3 * k.osc(t, 4.5); k.at(200, -26, -k.PI / 2 - .1, 1, () => k.person(0, 0, 430, { look: { skin: '#B97A56', hair: '#8E8C90', style: 'short', beard: 1, topC: '#F3EFE4', top: 'tee', bot: 'shorts', botC: '#D9586A', shoe: '#B97A56', bulk: 1.15 }, eyes: 0, feet: [[.04, 0], [-.02, -.02]], hands: [[.09, -.55], [.1, -.5]] }));
      k.at(-196, -74 + br * .5, -.18 + .03 * k.osc(t, 4.5), 1, () => { k.oval(0, 14, 84, 15, 0, '#D9B062'); k.blob([[-48, 12, 1], [-40, -42], [0, -50], [40, -42], [48, 12, 1]], '#E8C67C'); k.blob([[-48, 12, 1], [-40, -42], [0, -50], [40, -42], [48, 12, 1]], k.grain('#A87A36', 0, -40, 50, 20)); k.box(-47, -6, 94, 14, '#7D2A3C'); });
      const h = [[-318, -64, 1], [-150, -16], [120, -14], [312, -68, 1], [288, 26], [190, 66, 1], [-180, 66, 1], [-284, 22]]; k.blob(h, k.mix('#D9586A', bg, .1)); k.blob(h, k.grain(k.a('#7D2A3C', .8), 0, -10, 40, 90)); k.line([[-318, -64], [-150, -16], [120, -14], [312, -68]], pale, 13); k.line([[-296, -6], [-150, 26], [120, 28], [296, -8]], k.a(pale, .5), 5);
      k.line([[60, -20], [250, 40], [420, 92]], '#B98A62', 11); k.oval(430, 96, 44, 12, .28, '#B98A62');
    });
    k.oval(X, Y + 64 * bs, 270 * bs, 22 * bs, 0, k.a(k.mix(pop, deep, .5), .45)); boat();
    // a gull takes the empty bow; a fish has a look
    const g0 = k.seg(t, 12, 15, 'out2'), g1 = k.seg(t, 33.1, 36, 'in2'), gp = [X - 285 * bs, Y - 62 * bs + 6 * rot]; if (t > 11.9 && g1 < 1) { const p = g1 > 0 ? [gp[0] - 700 * g1, gp[1] - 420 * g1] : k.lerp([500, -420], gp, g0); k.bird(p[0], p[1] - (g0 < 1 || g1 > 0 ? 40 : 0), 110, { pose: g0 < 1 || g1 > 0 ? 'fly' : 'perch', face: -1, color: '#EFEFE8', flap: t * 3 }); }
    const fu = k.clamp((t - 45) / 1.5); if (fu > 0 && fu < 1) { const a = k.PI * fu; k.at(360 + 130 * fu, 330 - 190 * k.sin(a), -1 + 2.2 * fu, 1, () => { k.blob([[42, 0], [0, -17], [-36, 0, 1], [-60, -18, 1], [-52, 0], [-60, 18, 1], [-36, 0, 1], [0, 17]], '#8FA8B8'); k.circle(24, -4, 4, deep); }); } const q = (t - 46.4) / 5; for (const o of [0, .15]) if (q - o > 0 && q < 1) k.oval(490, 332, 220 * (q - o), 44 * (q - o), 0, null, k.a(pale, .8 * (1 - q)), 5);
  },
};
