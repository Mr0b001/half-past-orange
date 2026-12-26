export default {
  uk: 'Склянка давно чиста, але він ще слухає',
  en: 'The glass is long since clean, but he is still listening',
  draw(g, t, k) { // point of view: the barman
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cy = '#4FD8CE';
    k.bg(k.dark(bg, .2), k.mix(bg, pop, .18)); 
    // the room: window with neon, clock, a couple leaving
    k.box(-430, -420, 380, 300, deep, 10); k.clip([[-420, -410], [-60, -410], [-60, -130], [-420, -130]], () => { k.box(-430, -420, 380, 300, bg2); k.range(9, i => { const u = k.loop(t, 7 + i % 3 * 2, k.rand(i)), d = i % 2 ? 1 : -1; k.glow(-240 + d * (u - .5) * 560, -170 - (i % 3) * 16, 60, i % 2 ? glow : pop, .8); }); k.line([[-400, -330], [-330, -370], [-250, -320], [-160, -372], [-80, -330]], cy, 9); k.glow(-240, -340, 200, cy, .5); }); k.box(-246, -410, 9, 280, deep);
    k.clock(152, -350, 66, { face: k.mix(pale, glow, .25), rim: deep }); k.range(3, i => { const x = -300 + i * 300, s = k.osc(t, 6, i * .3) * .02; k.at(x, k.T, s, 1, () => { const y = -k.T - 330; k.line([[0, 0], [0, y]], deep, 5); k.beam([[-40, y], [40, y], [210, y + 640], [-210, y + 640]], glow, .3); k.blob([[-14, y - 34], [14, y - 34], [58, y + 8, 1], [-58, y + 8, 1]], pop); k.glow(0, y + 16, 120, glow, .8); }); });
    // guests
    const talkA = t < 17 || t > 47, talkC = t > 9 && t < 32, m = (on, s) => (on && k.sin(t * 9 + s) + k.sin(t * 5.3 + s) > .1 ? 'open' : .2), give = k.seg(t, 34, 38.5), sip = k.pulse(t, 46, 50.4, .8), sad = 1 - k.seg(t, 40, 44);
    const face = (x, y, r, o) => k.face(x, y, r, { amb: .2, ...o });
    face(-310, -30 + 4 * k.osc(t, 3), 100, { view: 'front', turn: k.keys(t, [[16, .5], [19, .9], [36, .9], [44, .4]]), look: { skin: '#E3AC88', hair: '#8F4A2A', style: 'mop', beard: 1, topC: '#4E7D6A' }, mouth: m(talkA, 1), brow: talkA ? .7 + .3 * k.osc(t, 1.7) : 0, tilt: .06 * k.osc(t, 2.7) * (talkA ? 1 : .2) });
    face(310, -10 + 3 * k.osc(t, 2.4, .3), 104, { view: 'front', turn: k.keys(t, [[8, -.4], [12, -.95], [32, -.9], [35, -.2]]), look: { skin: '#7A4B34', hair: '#1C1820', style: 'short', glasses: 1, topC: '#C9A24A', bulk: 1.1 }, mouth: m(talkC, 4), brow: talkC ? -.8 : .2, tilt: .07 * k.osc(t, 1.9) * (talkC ? 1 : .2) });
    face(0, 24 + 12 * sad, 98, { view: 'front', turn: -.1, look: { skin: '#F0C7AC', hair: '#2B2440', style: 'bob', topC: '#6B4FA0' }, eyes: k.blink(t, 3) * k.lerp(.5, 1, 1 - sad), gaze: [.1 * k.osc(t, 9), k.lerp(.1, 1, sad)], brow: k.lerp(.2, .75, sad), mouth: k.lerp(.55, -.7, sad), tilt: .1 * sad - .14 * sip });
    // gestures over the counter: the fish was this big
    const big = k.keys(t, [[0, .3], [5, .5], [8, 1.25], [14, 1.5], [17, .2]]) ; const gest = 1 - k.seg(t, 16.6, 18); for (const s of [-1, 1]) if (gest > 0) { const wx = -310 + s * (118 + 44 * big), wy = 138 + 200 * (1 - gest) + 7 * k.sin(t * 7 + s) * gest, E = [wx + s * 6, 246 + 120 * (1 - gest)], c = k.mix(k.dark('#4E7D6A', .14), k.ambC, .16), A = [[-310 + s * 112, 160], [(-310 + s * 112 + E[0]) / 2 + s * 6, 206], E]; k.tube(A, [78, 66, 56], c); k.tube(A, [78, 66, 56], k.grain(k.a(k.dark(c, .4), .8), wx, 170, wx + 20, 250)); k.hand(wx, wy, 100, { pose: 'flat', skin: '#E3AC88', sleeve: k.dark('#4E7D6A', .14), rot: -k.PI / 2 + s * .06, flip: s < 0 ? 1 : 0, amb: .2 }); }
    // counter
    const Y = 235; k.box(k.L, Y, k.W, k.B, k.mix(deep, '#7A3E3A', .5)); k.box(k.L, Y, k.W, 60, k.lin(0, Y, 0, Y + 60, k.mix(glow, '#A65A44', .55), k.mix(deep, '#7A3E3A', .8))); k.box(k.L, Y + 60, k.W, k.B, k.grain(deep, 0, Y + 60, 0, Y + 330));
    const glass = (x, y, s, liq, a = .3) => k.at(x, y, 0, s, () => { if (liq) k.poly([[-40, -90], [40, -90], [33, -6], [-33, -6]], liq); k.poly([[-52, -150], [52, -150], [36, 0], [-36, 0]], k.a(pale, a), k.a(pale, .75), 5); k.line([[-34, -130], [-26, -24]], k.a('#FFFFFF', .7), 7); });
    glass(-318, Y + 40, .72, k.a(glow, .75)); glass(318, Y + 40, .72, k.a(pop, .7));
    // the glass everybody is polished in; then it slides to the quiet one
    const gy = k.lerp(405, Y + 52, give), gs = k.lerp(1.7, .8, give), turn = t * 1.4 * (1 - give);
    // her own hand rests on the counter, waits, closes round the glass and lifts it
    const take = k.seg(t, 40.5, 43.5), cl = k.seg(t, 43.2, 43.7) * (1 - k.seg(t, 53, 53.6)), lift = k.seg(t, 44, 46.6) * (1 - k.seg(t, 50, 52.6)), gx = 22 * give * (1 - lift * .6), G = [gx, k.lerp(gy, 196, lift)], tl = -.22 * k.pulse(t, 46.4, 50.2, .7), el = [196, 236], rest = [104, Y + 30], tgt = [G[0] + 78, G[1] - 42], wr = k.lerp(rest, tgt, take * (1 - k.seg(t, 54, 56.5))), ra = k.atan2(wr[1] - el[1], wr[0] - el[0]);
    const mine = () => k.at(G[0], G[1], tl, 1, () => glass(0, 0, gs, give > .6 ? k.a(cy, .55 * k.seg(t, 37, 40)) : null, .22)); k.shadow(gx, gy + 4, 60 * gs, 9, deep, .4 * (1 - lift));
    const hers = () => { const pu = k.mix('#6B4FA0', k.ambC, .16), [c, s] = [k.cos(ra), k.sin(ra)], q = (a, b) => [el[0] + c * a - s * b, el[1] + s * a + c * b]; k.tube([[106, 196], [152, 216], el], [70, 60, 51], pu); k.tube([[106, 196], [152, 216], el], [70, 60, 51], k.grain(k.a(k.dark(pu, .34), .8), 130, 170, 180, 270)); k.clip([q(0, -200), q(500, -200), q(500, 200), q(0, 200)], () => k.hand(wr[0], wr[1], 96, { curl: k.lerp([.2, .2, .22, .28, .34], [.55, .6, .62, .66, .7], cl), skin: '#F0C7AC', sleeve: '#6B4FA0', rot: ra, flip: 1, amb: .2 })); }; if (give > .5) { mine(); hers(); } else { hers(); mine(); }
    if (give < .5) k.alpha(1 - give * 2, () => k.clip([[-84, gy - 250], [84, gy - 250], [58, gy - 6], [-58, gy - 6]], () => k.range(3, i => k.oval(-120 + ((i * 90 + turn * 60) % 270), gy - 130, 16, 60, 0, k.a([pop, glow, cy][i], .35)))));
    const w = k.seg(t, 32, 34), away = k.seg(t, 38.5, 41.5), wipe = [k.sin(t * 3.4) * 46, k.cos(t * 3.4) * 26];
    k.hand(k.lerp(-172, -98, give) - (k.tall ? 900 : 460) * away, k.lerp(366, Y + 22, give) + 560 * away, k.lerp(196, 150, give), { curl: k.lerp([.74, .7, .74, .78, .82], [.2, .3, .34, .38, .42], k.seg(t, 38.2, 38.8)), skin: '#B97A56', sleeve: pale, rot: -.42, amb: .2 });
    const rx = k.lerp(wipe[0] + 40, 330, w), ry = k.lerp(gy - 150 + wipe[1], 560, w); if (w < 1) { k.blob([[rx - 90, ry - 40], [rx - 10, ry - 74], [rx + 80, ry - 40], [rx + 96, ry + 40], [rx + 30, ry + 120], [rx - 30, ry + 60], [rx - 84, ry + 90]], pale); k.blob([[rx - 90, ry - 40], [rx - 10, ry - 74], [rx + 80, ry - 40], [rx + 96, ry + 40], [rx + 30, ry + 120], [rx - 30, ry + 60], [rx - 84, ry + 90]], k.grain(k.a(mid, .7), rx, ry - 40, rx + 50, ry + 130)); k.hand(rx + 190, ry + 80, 190, { pose: 'flat', skin: '#B97A56', sleeve: pale, rot: k.PI + .5, flip: 1, amb: .2 }); }
    if (k.tall) { // phone only: the rest of the room
      k.box(-540, 640, 1080, 330, k.dark(deep, .25)); k.box(-540, 632, 1080, 12, k.mix(mid, deep, .4)); k.range(9, i => { const x = -470 + i * 118, h = 130 + 90 * k.rand(i), c = ['#D8506E', '#3FA39A', glow, soft][i % 4]; if (i % 3 === 1) { k.poly([[x - 34, 960 - 110], [x + 34, 960 - 110], [x + 42, 960], [x - 42, 960]], k.a(pale, .16), k.a(pale, .5), 4); return; } k.box(x - 30, 960 - h, 60, h, k.mix(c, deep, .45), 14); k.box(x - 11, 960 - h - 46, 22, 52, k.mix(c, deep, .45), 5); k.box(x - 13, 960 - h - 56, 26, 16, k.mix(pale, deep, .4), 4); k.box(x - 20, 976 - h, 8, h - 36, k.a(pale, .2), 4); }); k.box(-540, 960, 1080, 24, k.mix(mid, deep, .45));
    }
    k.vignette(deep, .6);
  },
};
