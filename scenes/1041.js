export default {
  uk: 'Вітер обіцяв передати слово в слово',
  en: 'The wind promised to pass it on word for word',
  draw(g, t, k) { // Solia calls Bruno; the other end is 1042
    const { bg, bg2, deep, mid, soft, pop, pale } = k.P, gr = '#7FB069', tall = k.tall;
    k.bg(bg, bg2, pale); k.range(5, i => { const S = k.W + 800; k.cloud(k.L - 380 + ((i * 470 + t * 40) % S), -400 + 70 * (i % 3), 320, pale, soft); });
    // sea, beach and one brown dot that is somebody
    k.box(k.L, 40, k.W, 130, mid); k.range(14, i => { const u = k.loop(t, 9, k.rand(i)), x = k.lerp(k.L, k.R, k.rand(i + 5)) + 60 * u; k.line([[x, 58 + 100 * k.rand(i + 9)], [x + 30, 52 + 100 * k.rand(i + 9)], [x + 66, 58 + 100 * k.rand(i + 9)]], k.a(pale, .8 * k.sin(u * k.PI)), 5); });
    k.blob([[k.L - 20, 170, 1], [-100, 160], [400, 150], [k.R + 20, 130, 1], [k.R + 20, 450, 1], [k.L - 20, 450, 1]], '#EAD9AE'); k.line([[k.L, 172], [-100, 162 + 4 * k.sin(t)], [400, 152], [k.R, 132]], pale, 9);
    const heard = k.seg(t, 40.5, 41), dx = 410; k.at(dx, 214, 0, 1, () => k.beast(0, 0, 44, { look: k.cast.bruno, pose: 'stand', face: heard * (1 - k.seg(t, 52, 52.4)) > .5 ? -1 : 1, headY: heard ? -.1 : .3, wag: heard ? 1 : .2 }));
    // dune with grass combed by wind
    const G = .6 + .4 * k.wob(t, 2, 1.2); k.blob([[k.L - 20, 250, 1], [-300, 300], [200, 390], [k.R + 20, 330, 1], [k.R + 20, k.B + 20, 1], [k.L - 20, k.B + 20, 1]], k.mix(gr, bg, .3)); k.range(90, i => { const x = k.lerp(k.L, k.R, k.rand(i)), y = 350 + (k.B - 330) * k.rand(i + 200), h = 60 + 60 * k.rand(i + 7), b = h * (.5 + .4 * G) + 8 * k.sin(t * 6 + x * .02); k.tube([[x, y], [x + b * .3, y - h * .7], [x + b, y - h]], [8, 6, 1], k.mix(gr, i % 3 ? '#4F8A5A' : '#D9C36A', .5 * k.rand(i + 3))); });
    // the shouted word: a ribbon that goes out, is turned round and slaps her back
    const calls = [[4, 12], [15, 23]], mouthAt = [0, 120]; calls.forEach(([a, b], n) => { const u = (t - a) / (b - a); if (u < 0 || u > 1) return; const path = s => { const q = k.clamp(s); return k.spline(q, [[0, mouthAt], [.16, [170, 30]], [.32, [360, -60 - 90 * n]], [.46, [380, -240 - 40 * n]], [.6, [180, -330]], [.74, [-60, -350]], [.88, [-330, -330 + 40 * n]], [1, [-760, -260 + 60 * n]]]); }; const pts = Array.from({ length: 22 }, (_, i) => { const s = u * 1.35 - i * .017, p = path(s); return [p[0], p[1] + 16 * k.sin(i * .8 - t * 7) * k.clamp(s * 5)]; }); k.tube(pts, w => 30 * k.sin(k.PI * k.clamp(w * .94 + .04)), n ? '#3F8FC0' : pop); pts.forEach((p, i) => { if (i % 4 === 2) k.circle(p[0], p[1], 7, pale); }); });
    const shout = calls.reduce((s, [a]) => s + k.pulse(t, a - .3, a + 2.6, .3), 0), blade = k.seg(t, 28, 31) * (1 - k.seg(t, 45, 47)), blow = k.pulse(t, 33, 41, .5), list = k.seg(t, 47.5, 49.5);
    if (blow > 0) { const n = 60, reach = k.seg(t, 33.4, 38.5, 'lin'), p = []; for (let i = 0; i <= n * reach; i++) { const s = i / n; p.push([k.lerp(-10, dx - 30, s), k.lerp(118, 180, s) - 120 * s * (1 - s) + (18 * (1 - s) + 3) * k.sin(i * 1.1 - t * 22)]); } if (p.length > 2) { k.line(p, k.a(pale, blow), 16); k.line(p, k.a('#4F9E4A', blow), 8); } }
    // Solia
    const nod = -.04 * shout + .06 * blow + .05 * list + .02 * k.sin(t * 1.4), H = [-230, 20], look = k.cast.solia;
    k.at(0, 0, 0, tall ? 1 : 1, () => { const f = i => 26 * k.sin(t * 7 - i) * G;
      k.tube([[H[0] - 20, 120], [H[0] - 34, 240], [H[0] - 30, 360]], [190, 176, 210], '#CF9A76'); k.tube([[H[0] - 20, 120], [H[0] - 34, 240], [H[0] - 30, 360]], [190, 176, 210], k.grain('#A06A4E', H[0] + 40, 250, H[0] + 10, 190));
      k.blob([[-560, k.B + 60, 1], [-520, 420], [-400, 316], [-250, 290], [-110, 330], [-40, 440], [-20, k.B + 60, 1]], look.topC); k.blob([[-560, k.B + 60, 1], [-520, 420], [-400, 316], [-250, 290], [-110, 330], [-40, 440], [-20, k.B + 60, 1]], k.grain('#C98A12', -160, 330, -560, 560));
      k.face(H[0], H[1], 205, { look: { ...look, style: 'short' }, view: 'side', face: 1, bust: false, tilt: nod, mouth: shout > .3 ? 'open' : blow > .3 ? 'o' : k.keys(t, [[0, .2], [12, .1], [13, -.6], [24, -.7], [30, .1], [42, .4], [55, .9]]), brow: k.keys(t, [[0, .3], [12.4, -.6], [24, -.6], [31, .2], [41, .7]]), eyes: k.blink(t, 1) * (1 - .55 * blow), gaze: [.5, .1], wind: G });
      // a coat collar, and an ear that will be needed
      { const K = [[-372, 268, 1], [-300, 296], [-210, 300], [-132, 262, 1], [-104, 326], [-190, 366], [-300, 360], [-392, 322]]; k.blob(K, k.light(look.topC, .18)); k.blob(K, k.grain('#C98A12', -220, 290, -320, 370)); }
      { const c = k.cos(nod), s = k.sin(nod), q = (x, y) => [H[0] + x * c - y * s, H[1] + x * s + y * c], [ex, ey] = q(-41, 22); k.oval(ex, ey, 32, 46, nod, '#E3A882'); k.line([q(-24, -8), q(-44, -14), q(-60, 12), q(-48, 48), q(-34, 54)], '#B0705A', 6); k.line([q(-30, 12), q(-44, 18), q(-36, 36)], '#B0705A', 5); }
      // two braids in the wind, both on her way out of the frame
      for (const s of [0, 1]) { const p = Array.from({ length: 9 }, (_, i) => [H[0] - 130 - i * (36 + 8 * s), H[1] + 80 + s * 60 + i * (8 - 12 * G) + f(i * .7 + s) * i / 6]); p.forEach((q, i) => { k.oval(q[0], q[1], 34 - i * 1.6, 27 - i * 1.4, .5 * (i % 2 ? 1 : -1), i % 2 ? look.hair : k.dark(look.hair, .18)); }); const e = p[8]; k.circle(e[0] - 14, e[1], 15, pop); k.tube([[e[0] - 20, e[1]], [e[0] - 60, e[1] + f(8)]], [20, 5], look.hair); } });
    // hands: a trumpet, then a blade between the thumbs, then an ear
    const S = '#E8B48E', slv = look.topC, arm = (from, h, rot, o) => { const e = [h[0] - k.cos(rot) * 60, h[1] - k.sin(rot) * 60]; k.tube([from, [k.lerp(from[0], e[0], .55) + 40, k.lerp(from[1], e[1], .4) + 60], e], [130, 112, 92], slv); k.tube([from, [k.lerp(from[0], e[0], .55) + 40, k.lerp(from[1], e[1], .4) + 60], e], [130, 112, 92], k.grain('#C98A12', from[0], h[1], from[0] - 60, from[1] + 160)); k.hand(h[0], h[1], 150, { rot, skin: S, sleeve: slv, ...o }); };
    const rest = [-10, 520], cup = [-78, 218], bl = [-96, 238], ear = [-330, 190]; const pc = k.max(k.pulse(t, 2.6, 24.5, 1.2), 0); let hp = [k.lerp(rest[0], cup[0], pc), k.lerp(rest[1], cup[1], pc)]; hp = [k.lerp(hp[0], bl[0], blade), k.lerp(hp[1], bl[1], blade)]; hp = [k.lerp(hp[0], ear[0], list), k.lerp(hp[1], ear[1], list)];
    if (blade > .02) { k.at(hp[0] + 66, hp[1] - 124, .12, 1, () => k.tube([[-8, 110], [0, 0], [6 + 6 * k.sin(t * 60) * blow, -70], [30 + 20 * G, -150]], [12, 18, 13, 2], '#4F9E4A')); }
    arm([-140, k.B + 40 > 560 ? 560 : 560], hp, -1.2 - .3 * list, { pose: blade > .3 ? 'pinch' : 'flat' });
    k.range(9, i => { const u = k.loop(t, 1.5 + k.rand(i), k.rand(i + 2)); k.at(k.lerp(k.L - 40, k.R + 40, u), -300 + 640 * k.rand(i + 9) + 40 * k.sin(u * 9), u * 13, 1, () => k.oval(0, 0, 13, 6, 0, i % 2 ? '#D9763E' : '#C9B24A')); });
  },
};
