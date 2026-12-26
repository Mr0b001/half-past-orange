export default {
  uk: 'Перший млинець побачив світ згори',
  en: 'The first pancake got to see the world from above',
  draw(g, t, k) { // straight down on the stove; the flip comes at you
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, B = '#F0C585', Br = '#B9702F';
    k.bg(k.mix(pop, pale, .5), k.mix(pop, pale, .28)); k.box(k.L, 400, k.W, k.B, k.mix(mid, soft, .25)); k.box(k.L, 392, k.W, 14, k.a(deep, .3));
    k.box(-560, -520, 1120, 900, k.mix(pale, soft, .4), 40); k.box(-560, -520, 1120, 900, k.grain(k.a(mid, .5), 0, 0, 600, 480), 40); for (const [x, y, r] of [[-390, -370, 90], [390, -370, 90], [390, 210, 80]]) { k.circle(x, y, r, k.mix(deep, mid, .4)); k.circle(x, y, r * .6, k.mix(mid, soft, .2)); for (let i = 0; i < 4; i++) k.at(x, y, i * k.PI / 2 + .78, 1, () => k.box(-8, r * .3, 16, r * .85, deep, 5)); }
    k.range(5, i => k.at(-430 + i * 215, 344, -.6 + (i === 1 ? 1.4 * k.seg(t, 1, 2) : 0), 1, () => { k.circle(0, 0, 25, deep); k.box(-5, -23, 10, 22, pale, 3); }));
    // little kettle neighbour simmering and a bowl of batter
    k.circle(-400, -360, 100, '#D8456A'); k.circle(-400, -360, 100, k.grain('#7A1F3B', -420, -380, -310, -270)); k.circle(-400, -360, 34, k.mix('#D8456A', deep, .3)); k.box(-300, -376, 70, 32, '#D8456A', 12); k.steam(-240, -360, { h: 150, w: 24, alpha: .5 });
    const bw = [424, -96]; k.circle(bw[0] + 12, bw[1] + 14, 136, k.a(deep, .22)); k.circle(...bw, 134, pale); k.circle(...bw, 134, k.grain(k.a(mid, .5), bw[0], bw[1], bw[0] + 120, bw[1] + 130)); k.circle(...bw, 110, k.dark(B, .14)); k.circle(bw[0] + 4, bw[1] + 5, 105, B); k.circle(bw[0] + 6 * k.sin(t * .8), bw[1], 74, null, k.a('#FFFFFF', .5), 8); k.circle(...bw, 42, null, k.a('#FFFFFF', .5), 7);
    // pan: three jerks before the flip
    const J = [22, 25, 29.4], jerk = J.reduce((s, x) => s + (t > x - .5 && t < x + 1 ? k.sin((t - x + .5) / 1.5 * k.TAU) * (1 - (t - x + .5) / 1.5) : 0), 0), tip = k.pulse(t, 44.4, 47.6, .9), px = -30 - 46 * tip + jerk * 24 + 5 * k.sin(t * 3) * k.pulse(t, 14, 48, 2), py = -40 - jerk * 60;
    k.at(px, py, 0, 1, () => {
      k.circle(26, 32, 306, k.a(deep, .25)); k.tube([[70, 262], [112, 400], [156, 560], [190, 700]], [46, 56, 66, 70], '#7A4630'); k.tube([[70, 262], [112, 400], [156, 560], [190, 700]], [46, 56, 66, 70], k.grain('#3A1E18', 118, 420, 170, 408)); k.line([[84, 330], [118, 440]], k.a('#C98B5A', .6), 7); k.poly([[36, 250], [102, 236], [116, 290], [58, 306]], k.mix(deep, mid, .3)); k.circle(0, 0, 306, k.mix(deep, mid, .15)); k.circle(0, 0, 278, k.mix(deep, mid, .36)); k.circle(0, 0, 278, k.grain(k.a('#1A1018', .8), -60, -60, 230, 230)); g.beginPath(); g.arc(0, 0, 250, 3.4, 4.6); g.strokeStyle = k.a(pale, .35); g.lineWidth = 12; g.stroke();
      k.range(8, i => { const u = k.loop(t, 2.2 + .3 * (i % 3), i * .37); k.circle(k.cos(i * 2.4) * 255, k.sin(i * 2.4) * 255, 11 * u, k.a(glow, .7 * (1 - u))); });
      if (t > 50) { const s = k.seg(t, 50, 55, 'out2'); const q = []; for (let i = 0; i < 16; i++) q.push([(170 * s + 10 * k.sin(i * 2.3)) * k.cos(i * k.TAU / 16), (170 * s + 10 * k.sin(i * 3.1)) * k.sin(i * k.TAU / 16)]); k.blob(q, '#F9E7C4'); }
    });
    { const gx = px + 124, gy = py + 440; k.hand(gx + 129, gy + 156, 270, { rot: -1.86, flip: true, pose: 'grip', skin: '#C98B6B', sleeve: pale, amb: 0 }); }
    // the pancake: poured, bubbles, flies, bursts against the lens, returns as a man of the world
    const pour = k.seg(t, 4, 9, 'out2'), fly = t > 29.6 && t < 37.2 ? (t - 29.6) / 7.6 : 0, z = fly ? k.sin(k.E.io(fly) * k.PI) : 0, sc = 1 + 2.5 * z, th = fly ? k.keys(fly, [[0, 0], [.36, k.PI], [.64, k.PI], [1, 3 * k.PI]]) : t >= 37.2 ? k.PI : 0, rot = fly ? k.keys(fly, [[0, 0], [.4, 6.1, 'out'], [.6, 6.46, 'lin'], [1, 9.4, 'in']]) : t >= 37.2 ? 9.4 : 0, face2 = k.cos(th) < 0, sq = k.max(.07, k.abs(k.cos(th))), land = t > 37.2 ? 1 + .07 * k.sin((t - 37.2) * 14) * Math.exp(-(t - 37.2) * 3) : 1, out = k.seg(t, 45, 47.6, 'in2');
    if (z > 0) k.oval(px + 60 * z, py + 80 * z, 226 * (1 + .3 * z), 226 * (1 + .3 * z), 0, k.a('#1A1018', .35 * (1 - z)));
    const plate = [k.tall ? -900 : -764, -102]; if (!k.tall) { k.circle(-750, -88, 214, k.a(deep, .2)); k.circle(...plate, 210, pale); k.circle(...plate, 210, k.grain(k.a(mid, .45), -764, -100, -640, 80)); k.circle(...plate, 176, null, k.a('#D8456A', .5), 8); }
    const X = k.lerp(k.lerp(px, 0, z), plate[0], out), Yp = k.lerp(k.lerp(py, 0, z), plate[1], out) - 150 * k.sin(out * k.PI), osz = 1 - .24 * out; if (t > 4) k.at(X, Yp, rot, [sc * land * osz, sc * sq * land * osz], () => { const R = 224 * pour, w = i => R * (1 + .035 * k.sin(i * 2.3) + .025 * k.sin(i * 5.1) + .03 * (1 - pour) * k.sin(i * 3 + t * 6)), sh = []; for (let i = 0; i < 20; i++) sh.push([w(i) * k.cos(i * k.TAU / 20), w(i) * k.sin(i * k.TAU / 20)]);
      const cook = k.seg(t, 9, 28), c = face2 ? k.mix(B, Br, .55) : k.mix('#F9E7C4', B, cook); k.blob(sh, face2 ? k.mix(Br, deep, .1) : k.mix(c, Br, .35)); k.at(0, 0, 0, .94, () => k.blob(sh, c)); if (!face2) { k.range(34, i => { const s = 9 + 17 * k.rand(i), u = k.seg(t, s, s + 1.6), a = i * 2.4, r = R * .88 * k.rand(i + 60) ** .5; if (u > 0) { const pop1 = k.seg(t, s + 3, s + 3.4); k.circle(k.cos(a) * r, k.sin(a) * r, (5 + 8 * k.rand(i + 20)) * u, pop1 > 0 ? k.mix(B, Br, .5) : k.a('#FFFFFF', .7), k.a(Br, .35), 2); } }); }
      else { k.range(9, i => { const a = i * 2.4, r = R * .62 * k.rand(i + 5) ** .5; k.blob([0, 1, 2, 3, 4, 5].map(q => { const aa = q * 1.047, rr = (30 + 34 * k.rand(i * 6 + q)); return [k.cos(a) * r + k.cos(aa) * rr, k.sin(a) * r + k.sin(aa) * rr]; }), k.a(Br, .55)); }); k.blob(sh, k.grain('#7A4626', 0, 0, 260, 260)); // it looks back at us, just a little
        const e = k.seg(t, 32.4, 32.8) * k.blink(t, 2); if (z > .3) { for (const s of [-1, 1]) k.oval(s * 52, -26, 13, 19 * e + 1, 0, deep); k.oval(0, 36, 22, 26 * k.min(1, z * 1.2), 0, '#7A2F38'); } } });
    // ladle: dips in the bowl, travels on an arc, spreads the batter in circles, goes home
    const lads = [[1, 2.4, 3.6, 8.4, 10.6], [46.6, 48.2, 49.6, 55, 57.4]], L = lads[t > 40 ? 1 : 0]; if (t > L[0] - .6 && t < L[4] + 1) {
      const inn = k.seg(t, L[0] - .6, L[1] - .5), go = k.seg(t, L[1], L[2] + .4), pr = k.seg(t, L[2] + .3, L[3]), home = k.seg(t, L[3], L[4]), a = pr * 11, ps = [-30 + 96 * k.sin(pr * k.PI * .9) * k.cos(a), -40 + 96 * k.sin(pr * k.PI * .9) * k.sin(a)], far = [1000, 260];
      const q = home > 0 ? k.arc(ps, far, home, 40) : go > 0 ? k.arc(bw, ps, go, 50) : k.arc(far, bw, inn, 60), full = go > 0 && pr < .5 ? 1 : 0, lift = go > 0 && home <= 0 ? 1 : .4, [x, y] = q;
      k.oval(x + 22, y + 34, 60, 56, 0, k.a('#1A1018', .22 * lift)); k.hand(x + 340, y + 287, 230, { rot: k.PI + .565, pose: 'grip', skin: '#C98B6B', sleeve: pale, amb: 0, behind: h => k.at(h.grip[0], h.grip[1], 0, 1, () => { k.tube([[-60, 0], [120, 2], [262, 0]], [30, 24, 20], k.mix(deep, pale, .5)); k.line([[-50, -5], [240, -5]], k.a(pale, .6), 5); }) });
      k.circle(x, y, 60, k.mix(deep, pale, .5)); k.circle(x, y, 60, k.grain(k.a(deep, .4), x, y, x + 50, y + 60)); k.circle(x, y, 47, full || inn < 1 && go <= 0 ? B : k.mix(soft, mid, .3)); k.oval(x - 14, y - 16, 14, 8, -.7, k.a('#FFFFFF', .5));
    }
    k.vignette(mid, .3);
  },
};
