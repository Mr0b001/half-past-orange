export default {
  uk: 'До моря все доніс наймолодший',
  en: 'The youngest carried it all to the sea',
  draw(g, t, k) { // side-scroll: a family in single file, losing things in order
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = 345, V = 215, TS = 41, S = k.tall ? .8 : 1;
    const D = t < TS ? V * t : V * TS + V * k.min(t - TS, 1.6) * (1 - k.min(t - TS, 1.6) / 3.2), sea = 215 * 41 + 172 + 40; // world x of the family stop
    k.bg('#D3E6E0', k.mix(bg2, pale, .5), bg); k.circle(-330, -380, 56, pale); k.glow(-330, -380, 420, glow, .9);
    k.at(0, F, 0, S, () => { g.translate(0, -F); const L = k.L / S - 40, R = k.R / S + 40, BB = k.B / S + 400;
      const beach = sea - 700 - D; // where the street ends, on screen
      // sea behind the last dunes
      const sx = beach - 500 + 0 * D; if (sx - 720 < R) { k.box(k.max(L, sx), -70, R - sx + 900, 420, k.lin(0, -70, 0, 300, '#A8D6D0', '#6FB9B4')); const hl = [[sx - 700, 330, 1], [sx - 560, -40], [sx - 260, -150], [sx - 40, -120], [sx + 150, -40], [sx + 330, 60], [sx + 520, 330, 1]]; k.range(22, i => { const y = -50 + i * 15, x = k.max(L, sx) + ((i * 377 + t * 12) % 1800); k.line([[x, y], [x + 30 + i * 4, y]], k.a(pale, .8), 4); }); const bx = beach + 1150 + t * 5; k.poly([[bx, -84], [bx, -210], [bx + 80, -84]], pale); k.blob([[bx - 40, -76, 1], [bx + 96, -76, 1], [bx + 70, -52], [bx - 20, -52]], '#C9503F'); k.blob(hl, '#A9B778'); k.blob(hl, k.grain(k.a('#6F8048', .8), sx - 100, -60, sx + 200, 330)); }
      k.range(13, i => { const w = 330, x = -900 + i * w - D * .5, sxx = x; if (sxx > R || sxx + w < L || i > 11) return; const h = 330 + 150 * k.rand(i), c = ['#E8AF92', '#F0CF8A', '#EDE3C6', '#BFD2BC'][i % 4]; k.box(x, F - 60 - h, w - 6, h, c); k.box(x, F - 60 - h, w - 6, h, k.grain(k.a(mid, .55), x + 100, 0, x + w * 1.4, 160)); k.box(x - 6, F - 70 - h, w + 6, 16, k.dark(c, .14)); k.range(6, j => { const wx = x + 36 + (j % 3) * 98, wy = F - 20 - h + (j / 3 | 0) * 140; if (wy < 130) { k.box(wx, wy, 62, 88, '#5E958A', 4); k.range(5, q => k.line([[wx + 6, wy + 12 + q * 16], [wx + 56, wy + 12 + q * 16]], k.a(pale, .3), 3)); k.box(wx - 6, wy + 88, 74, 9, pale); } }); });
      // pavement, then sand
      k.box(L, F - 62, R - L, BB, k.mix(bg, mid, .2)); k.box(L, F - 62, R - L, 14, pale); k.range(16, i => { const x = L + k.frac((i * 160 - D) / 2560) * 2560; if (x < beach + 60) k.line([[x, F - 46], [x - 130, F + 170]], k.a(mid, .4), 4); });
      if (beach < R) { const p = [[beach - 260, F - 48, 1], [beach - 40, F - 84], [beach + 300, F - 70], [R + 2200, F - 74, 1], [R + 2200, BB, 1], [beach - 420, BB, 1]]; k.blob(p, '#EBD29A'); k.blob(p, k.grain(k.a('#B98A4A', .7), 0, F, 0, F + 420)); k.range(8, i => k.tube([[beach - 60 + i * 26, F - 60], [beach - 70 + i * 34 + 8 * k.osc(t, 3, i * .1), F - 120], [beach - 60 + i * 46 + 16 * k.osc(t, 3, i * .1), F - 150 - 20 * k.rand(i)]], [9, 7, 2], '#8FA35E')); }
      k.range(7, i => { const x = L - 170 + k.frac((i * 520 + 370 - D) / 3640) * 3640; if (x > beach - 200) return; k.line([[x, F - 58], [x, -120]], '#8A5B42', 24); k.oval(x, -170, 130, 120, 0, '#8FAE68'); k.oval(x + 34, -150, 90, 84, 0, '#7A9A56'); k.shadow(x, F - 50, 90, 10); });
      // the walkers
      const turn = i => k.seg(t, 43.4 + i * .35, 43.7 + i * .35), stop = t > 42.6, X = [330, 120, -90], H = [560, 500, 455], arrive = 47.6, KD = k.min(D, 1e9) , kx = k.lerp(-330, -205, 0), gone = [8, 14.2, 20.4, 27, 33.2];
      // things: who drops, when, look
      const kgap = i => (X[[0, 1, 2, 0, 1][i]] + 330) / V, pick = i => gone[i] + kgap(i) - .15, dropX = [40, 34, 60, 10, 30];
      const art = [
        () => { k.blob([[-46, -10, 1], [-10, -16], [58, -34], [70, 0], [58, 30], [-10, 14], [-46, 10, 1]], '#3E8F86'); for (const q of [-14, 0, 14]) k.line([[0, q * .4], [58, q]], '#2B6B64', 5); k.oval(-30, 0, 16, 10, 0, '#24524E'); },
        () => { k.box(-62, -20, 124, 40, '#F3EFE4', 18); for (const q of [-34, -2, 30]) k.box(q, -20, 14, 40, pop); k.oval(62, 0, 9, 19, 0, k.mix(pop, pale, .5)); k.circle(62, 0, 4, pop); },
        () => { k.oval(0, 0, 62, 52, 0, '#4F8A4A'); k.clip(c => c.ellipse(0, 0, 62, 52, 0, 0, k.TAU), () => { for (const q of [-46, -18, 12, 42]) k.line([[q * .5, -56], [q + 6, -20], [q - 4, 16], [q * .5, 56]], '#2F6236', 9); k.oval(0, 0, 62, 52, 0, k.grain(k.a('#1E4226', .8), 0, -4, 20, 60)); }); k.oval(-24, -26, 14, 7, -.5, k.a('#FFFFFF', .6)); },
        () => { k.line([[-150, 0], [158, 0]], '#8A5B42', 11); k.blob([[-130, -9, 1], [40, -26], [112, -10, 1], [112, 10, 1], [40, 26], [-130, 9, 1]], '#F0B93A'); k.line([[-126, 0], [112, 0]], '#C98A1E', 5); k.line([[-60, -16], [-60, 16]], pale, 9); },
        () => { k.circle(0, 0, 44, null, pale, 28); k.range(4, i => { const a = i * k.PI / 2 + .4; k.line([[44 * k.cos(a), 44 * k.sin(a)], [44 * k.cos(a + .5), 44 * k.sin(a + .5)]], pop, 28, { cap: 'butt' }); }); },
      ];
      const rest = [[14, 0], [22, 0], [54, 0], [10, 0], [16, 0]]; // height above ground lying down
      // kid
      const kid = k.anti(t, 46.2, 50.2, 0, 0), kX = -350 + 4 * kid, kD = D, hk = 455, n = [0, 1, 2, 3, 4].filter(i => t > pick(i) + .35).length, put = k.keys(t, [[51.6, 0], [52.6, 1, 'in2']]);
      const bend = [0, 1, 2, 3, 4].reduce((s, i) => s + k.pulse(t, pick(i) - .35, pick(i) + .5, .35), 0), walkK = 1 - k.seg(t, 42.3, 42.9);
      // stack in his arms, from bottom: melon always lowest
      const got = i => k.seg(t, pick(i), pick(i) + .5), low = 72 * (1 - got(2)), low0 = 40 * (1 - got(1)), slot = [[22, 128 - low - low0, -.1], [14, 92 - low, 0], [14, 24, .3], [20, 164, .04], [2, 206, 0]], order = 1;
      const adults = [
        { look: { skin: '#D79A76', hair: '#5A3A2A', style: 'short', stache: 1, hat: 'brim', hatC: '#EBCB85', top: 'tee', topC: '#5FA39A', bot: 'shorts', botC: '#D9586A', shoe: '#8A4B33', bulk: 1.35, belly: .5 } },
        { look: { skin: '#E8B594', hair: '#8A3E26', style: 'pony', top: 'dress', topC: '#F0C75A', shoe: '#C9503F', glasses: 1 } },
        { look: { skin: '#D9A480', hair: '#C9C5BF', style: 'bun', top: 'dress', topC: '#8E78BD', shoe: '#4A3A5A', bulk: 1.4, hat: 'brim', hatC: '#F3EFE4' } }];
      const things = [[0, 3], [1, 4], [2]];
      adults.forEach((a, i) => { const tr = turn(i), late = 45.6 + i * .25, h = H[i], x = X[i]; k.shadow(x, F + 6, h * .2, 9);
        const look = k.pulse(t, late, 47.6, .5), has0 = t < gone[[0, 1, 2][i]], has1 = i < 2 && t < gone[3 + i], amaze = k.seg(t, 47.4 + i * .2, 47.9 + i * .2);
        const sw = .04 * k.sin(D / (h * .95) * k.TAU), near = has0 ? (i === 2 ? [.17, -.47] : i ? [.1, -.6 + sw * .2] : [.17, -.52 + sw * .4]) : null, far = has1 ? (i === 0 ? [.13, -.72] : [.17, -.4]) : null;
        const st = k.seg(t, 42.6 + i * .08, 43.2 + i * .08), hands = stop ? [[.2, -.56], [.17, -.6]] : has0 || has1 ? [near, far].map((q, j) => q || [.03 + (j ? 1 : -1) * sw * 3.4, -.44]) : [undefined, undefined];
        const face = k.turn(t, [[43.4 + i * .35, -1]], 1, .5), ho = { ...a, face, pose: 'walk', to: 'stand', u: st, dist: D + i * 77, hands, reach: stop ? look : 1, tilt: stop ? .2 * look - .06 * amaze : .03 * k.sin(t * 2 + i), mouth: t > 52 ? ['o', .9, k.seg(t, 52.5, 52.75)] : [.4, 'o', amaze], brow: amaze, open: stop ? [look, look] : 0, gaze: [.6 + .4 * tr, .2 * tr] };
        let p; const carry = () => { if (has1 && i === 0) k.at(p.palms[1][0] - 40, p.palms[1][1] - 60, 2.5 + .03 * k.sin(t * 5), 1, art[3]); if (has1 && i === 1) k.at(p.palms[1][0] - 2, p.palms[1][1] + 34, .1 * k.sin(t * 4), 1, art[4]); };
        p = k.person(x, F, h, ho); carry(); if (has0) k.at(p.palms[0][0] + (i === 2 ? 14 : 6), p.palms[0][1] + (i === 2 ? -20 : i ? 0 : 38), i === 0 ? 1.4 + .16 * k.sin(D / 60) : .06 * k.sin(D / 60), 1, art[i]); if (has0 || has1) p.palms.forEach((q, j) => { if (j ? has1 : has0) k.oval(q[0], q[1], h * .024, h * .02, 0, a.look.skin); }); });
      const px = kX, up = 1 - k.anti(t, 53, 54), stoop = .55 * k.min(1, bend) + .5 * put * up, wob = k.sin(kD / (hk * .82) * k.TAU * 2) * .02 * walkK, dip = 60 * k.min(1, bend) + 92 * put;
      const place = i => { const [a, b, r] = slot[i], lagX = 7 * k.sin(t * 5 - b * .012) * walkK * b / 200, baseX = px + 52 + 40 * put, baseY = F - 132 + 54 * k.min(1, bend) + 118 * put; return [baseX + a + lagX + b * wob, baseY - b, r + wob * 1.6]; };
      const paint = () => [2, 1, 0, 3, 4].forEach(i => { const o = gone[i], P = pick(i); if (t < o) return; const wx = X[[0, 1, 2, 0, 1][i]] + dropX[i] - V * (k.min(t, TS + 9) - o), y0 = F - [230, 250, 235, 400, 390][i], y1 = F + 14 - rest[i][0], d = k.drop(t, o, y0, y1, { bounce: i === 2 ? .3 : .16 }), r0 = i === 3 ? 2.5 : i === 0 ? 1.4 : 0, gr = i === 4 ? 0 : i === 2 ? 0 : [-.1, .04, 0, .04, 0][i], lay = k.clamp((t - o) / .45); let q = [wx, d.y, k.lerp(r0, gr, lay)], flat = i === 4 ? k.lerp(1, .32, lay) : 1; const u = k.seg(t, P, P + .5, 'soft'); if (u > 0) { const e = place(i), a = k.arc(q, e, u, 60 + 20 * i); q = [a[0], a[1], k.lerp(q[2], e[2], u)]; flat = k.lerp(flat, 1, u); } else if (t > d.land) k.shadow(wx, F + 16, 60, 8); k.at(q[0], q[1], q[2], [1, flat], art[i]); });
      k.shadow(px, F + 14, 80, 9); const hd = n ? [[.27, -.27 + dip / hk * .75], [.25, -.24 + dip / hk * .75]] : bend > .1 ? [[.26, -.12], [.2, -.14]] : undefined;
      const drawKid = () => k.person(px, F + 12, hk * .74, { look: { kid: 1, skin: '#D79A76', hair: '#8A3E26', style: 'mop', top: 'tee', topC: '#C9503F', bot: 'shorts', botC: '#3E6B8A', shoe: '#F3EFE4' }, pose: 'walk', to: 'stand', u: 1 - walkK, dist: kD, lean: -.1 * (n ? 1 : 0) + stoop, hip: [0, (60 * k.min(1, bend) + 92 * put * up) / hk * .5], hands: t > 53.4 ? [[.06 + .12 * k.seg(t, 53.6, 54.6), k.lerp(-.2, -.86, k.seg(t, 53.6, 54.6)) + .02 * k.sin(t * 6) * k.pulse(t, 54.6, 57, .4)], [-.05, -.42]] : hd, tilt: t > 53 ? -.12 : n > 3 ? -.25 : .1 * bend, eyes: k.blink(t, 5), mouth: t > 53.5 ? .9 : n > 3 ? -.2 : .5, brow: n > 3 ? .5 : 0 });
      const kp = drawKid(); paint(); if (n && t < 53) { const ik = (a, b, l, s) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = k.max(1, (dx * dx + dy * dy) ** .5), h = k.max(0, l * l - d * d / 4) ** .5; return [(a[0] + b[0]) / 2 + s * dy / d * h, (a[1] + b[1]) / 2 - s * dx / d * h]; }; const e = place(2), a = kp.shoulders[0], b = [e[0] + 4, e[1] + k.lerp(22, 47, got(2))], l = k.max(58, .53 * k.hypot(b[0] - a[0], b[1] - a[1])), m = ik(a, b, l, -1); k.tube([a, m], [25, 21], '#D79A76', { smooth: false }); k.tube([m, b], [21, 17], '#D79A76'); k.tube([a, k.lerp(a, m, .62)], [34, 32], '#C9503F'); k.oval(b[0] + 4, b[1], 16, 12, .1, '#D79A76'); k.range(3, i => k.tube([[b[0] + 8, b[1] - 5 + i * 6], [b[0] + 27, b[1] - 9 + i * 6]], [8, 7], '#D79A76')); }
    });
    k.vignette(deep, .16);
  },
};
