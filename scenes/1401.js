export default {
  uk: 'Приклади стерли, рибу помилували',
  en: 'The sums were wiped, the fish was pardoned',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, board = k.mix(mid, '#5E8F74', .5), ch = k.a(pale, .92);
    k.bg(k.light(board, .08), board); g.fillStyle = k.speck(k.a(pale, .16), .15); g.fillRect(k.L, k.T, k.W, k.H); k.range(7, i => k.oval(-700 + i * 240, -200 + (i * 173) % 460, 260, 60, -.25, k.a(pale, .06)));
    const zm = k.seg(t, 19, 23.5) , Z = k.tall ? .94 + .06 * zm : 1 + .32 * zm; k.at((k.tall ? -260 : -265) * zm, (k.tall ? -120 : -190) * zm, 0, Z, () => {
    const S = [['7+5=12', -270, -300, 120], ['9-4=5', 180, -310, 104], ['6×8=48', -250, -110, 124], ['3+3=6', 210, -120, 98], ['81:9=9', -270, 90, 116]];
    S.forEach(([s, x, y, z], i) => k.text(s, x, y, z, ch, { rot: -.05 + .03 * (i % 3), weight: 500 })); k.line([[-470, -30], [-60, -44]], ch, 6); k.line([[70, -40], [370, -58]], ch, 6);
    // the sponge walks the board, then meets the fish
    const P = [[1, -640, -420], [5, -300, -310], [8, 60, -300], [11, 430, -310], [14, 260, -110], [17, -120, -120], [20, -470, -80], [23, -300, 90], [26, -90, 130], [28, -40, 150], [30, -60, 160]], hp = T => k.spline(T, P.map(([a, x, y]) => [a, [x, y + 46 * k.sin(T * 7.5) * (1 - k.seg(T, 24.6, 26))]])), n = k.floor(k.min(t, 30) * 9), tr = []; for (let i = 0; i <= n; i++) tr.push(hp(i / 9)); if (t <= 30) tr.push(hp(t));
    if (tr.length > 2) { const tr2 = k.curve(tr, 3); k.tube(tr2, 168, board, true); k.alpha(.5, () => k.tube(tr2, 150, k.speck(k.a(pale, .5), .12), true)); }
    // chalk dust
    k.range(26, i => { const s = 2 + i * .95, u = (t - s) / 3.4; if (u < 0 || u > 1 || s > 27) return; const [x, y] = hp(s); k.circle(x + (k.rand(i) - .5) * 150 + 20 * k.sin(u * 5 + i), y + 60 + 420 * u * u, 7 * (1 - u) + 2, k.a(pale, .7 * (1 - u))); });
    // the fish somebody drew in the corner instead of listening
    const fear = k.seg(t, 21, 25) * (1 - k.seg(t, 31, 34)), sw = k.seg(t, 48, 51), a = (t - 48) * .9, fx = 290 + 60 * fear + 3 * k.osc(t, 2) * (1 - sw) + sw * 60 * k.sin(a), fy = 160 + sw * 34 * k.sin(a * 2), dir = k.turn(t, [[48.2, 1], [49.5, -1], [52.95, 1], [56.45, -1]], -1, .55), wag = k.sin(t * (4 + 10 * fear)) * .3;
    const fish = () => k.at(fx, fy, .04 * k.osc(t, 3), [1.25 * (1 - .12 * fear), 1.25], () => { const f = -dir, m = (1 - f) / 2, sl = Math.sqrt(k.max(0, 1 - f * f)), w = .62 + .38 * k.abs(f), O = [[-92, 0], [-40, -52], [40, -40], [82, 0], [40, 42], [-40, 50]], M = [[-82, 0], [-40, -40], [40, -52], [92, 0], [40, 50], [-40, 42]], B = O.map((p, i) => [k.lerp(p[0], M[i][0], m) * w, k.lerp(p[1], M[i][1], m)]); // he turns through a front view: the tail goes behind the body, the eye becomes two and one again
              k.at(80 * f, 0, wag * f, [f, 1], () => k.line([[0, 0], [52, -44], [40, 0], [52, 44], [0, 0]], ch, 9, { smooth: false })); if (sl > .02) k.blob(B, k.a(board, k.min(1, sl * 3)));
      k.line([...B, B[0]], ch, 9);
      for (const S of sl > .02 ? [-1, 1] : [0]) { k.circle(-52 * f + S * 24 * sl, -10, 13 + 5 * fear, null, ch, 6); k.circle((-55 - 4 * fear) * f + S * 24 * sl, -9, 5, ch); } k.range(3, i => k.line([[(-10 + i * 26) * f, -22], [i * 26 * f, 0], [(-10 + i * 26) * f, 22]], k.a(pale, .7 * k.abs(f)), 6)); const ho = k.seg(fear, .35, .65); k.line([0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const q = -k.PI + i / 8 * k.TAU, s = i / 8; return [k.lerp((-84 + 26 * s) * f - (1 - k.abs(f)) * (f < 0 ? -13 : 13) * (1 - 2 * s), -90 - 7 * k.cos(q) * -1, ho), k.lerp(14 + 6 * k.sin(s * k.PI), 18 + 7 * k.sin(q), ho)]; }), ch, 6 - ho);
    }); fish();
    // the hand comes back with chalk and builds a home
    const bowl = []; for (let i = 0; i <= 60; i++) { const q = -k.PI * .36 + i / 60 * k.PI * 1.72; bowl.push([285 + 240 * k.cos(q), 160 + 215 * k.sin(q)]); } const dr = k.seg(t, 37, 45, 'soft'); const cutAt = (a, u) => { const f = k.clamp(u) * (a.length - 1), i = k.min(a.length - 2, k.floor(f)), p = [k.lerp(a[i][0], a[i + 1][0], f - i), k.lerp(a[i][1], a[i + 1][1], f - i)]; return [...a.slice(0, i + 1), p]; }; if (dr > 0) k.line(cutAt(bowl, dr), ch, 10);
    const wa = k.seg(t, 45.5, 48), wl = []; for (let i = 0; i <= 30; i++) wl.push([88 + i * 13.1, 50 + 9 * k.sin(i * .9 + t * 1.5 * k.seg(t, 48, 50))]); if (wa > 0) k.line(cutAt(wl, wa), ch, 8);
    k.range(5, i => { const u = k.loop(t, 3.4, i / 5), y = fy - 20 - 90 * u; if (t - u * 3.4 > 48.8 && y > 60) k.circle(fx + 40 * dir + 8 * k.sin(u * 9), y, (5 + 5 * u) * k.min(1, u * 10), null, k.a(pale, .9), 4); });
    const sk = '#C98B6B', sl = '#A8506A', tip = a => a[a.length - 1], mv = k.seg(t, 45, 45.5), near = tip(cutAt(bowl, dr));
    if (t < 35) { const [x, y] = t < 30 ? hp(t) : [-60 - 900 * k.seg(t, 31, 34.5, 'in2'), 160 + 500 * k.seg(t, 31, 34.5, 'in2')]; k.at(x, y, .14 * k.sin(t * 7.5) * (1 - k.seg(t, 24.6, 26)), 1, () => { k.box(-112, -62, 224, 124, '#E8C25A', 26); k.box(-112, -62, 224, 124, k.grain('#A97A2A', 0, -30, 60, 80), 26); k.range(9, i => k.oval(-88 + i * 22, -34 + (i * 37) % 74, 7, 5, 0, k.a('#8A5F22', .6))); }); const ro = -.62 + .1 * k.sin(t * 7.5 - .5) * (1 - k.seg(t, 24.6, 26)), c = k.cos(ro), s = k.sin(ro); k.line([[x - 92 - 480 * c, y + 92 - 480 * s], [x - 92 - 2300 * c, y + 92 - 2300 * s]], k.mix(sl, k.P.ambC, k.P.amb * .8), 134); k.hand(x - 92, y + 92, 250, { skin: sk, sleeve: sl, rot: ro, curl: [.3, .35, .4, .45, .5], spread: .5 }); }
    if (t > 34.5) { const inn = k.seg(t, 34.5, 37), out = k.seg(t, 48.5, 51.5, 'in2'), W0 = tip(cutAt(wl, wa)), T = [k.lerp(near[0], W0[0], mv), k.lerp(near[1], W0[1], mv)], x = k.lerp(700, T[0], inn) + 700 * out, y = k.lerp(700, T[1], inn) + 500 * out; k.at(x, y, 0, 1, () => { k.line([[0, 0], [58, 44]], pale, 22); k.line([[190, 150], [1500, 1088]], k.mix(sl, k.P.ambC, k.P.amb * .8), 109); k.hand(190, 150, 210, { skin: sk, sleeve: sl, rot: -k.PI + .62, flip: true, pose: 'pinch' }); }); }
    });
    k.vignette(deep, .35);
  },
};
