export default {
  uk: 'Голова вийшла не з того боку світу',
  en: 'The head came out on the wrong side of the world',
  draw(g, t, k) { // point of view: inside a jumper, looking for the way out
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W0 = k.mix('#E58F70', bg, .32), IN = k.mix(W0, mid, .5), S = '#D9A27C';
    const cam = k.spline(t, [[0, [0, 0]], [4, [60, 40]], [8.6, [-900, 70]], [10, [-960, 60]], [17, [-960, 60]], [21, [830, -40]], [22.4, [900, -50]], [28.6, [900, -50]], [33, [40, -880]], [34.4, [0, -900]], [60, [0, -900]]]), effort = k.pulse(t, 24.4, 28, .6) + k.pulse(t, 36, 41.6, .8), sh = [5 * k.wob(t, 1, 1.6) + effort * 7 * k.sin(t * 13), 5 * k.wob(t, 2, 1.6)], out = k.seg(t, 37.4, 42.4, 'in2'), born = t >= 42.4;
    // daylight room with mother: exists beyond the neck hole
    const room = () => {
      k.bg(k.mix(bg, pale, .3), bg2); k.range(9, i => k.range(12, j => { const x = -1000 + i * 250 + (j % 2) * 125, y = -1050 + j * 190; k.blob([[x, y - 22], [x + 17, y], [x, y + 22], [x - 17, y]], k.a(mid, .2)); k.line([[x, y + 20], [x, y + 48]], k.a(mid, .2), 4); }));
      k.box(-780, -420, 330, 470, pale, 8); k.box(-756, -396, 282, 420, k.lin(0, -396, 0, 20, k.mix(pop, pale, .4), glow)); k.box(-622, -396, 14, 420, pale); k.box(-756, -196, 282, 14, pale); k.glow(-615, -190, 420, glow, .6); k.box(470, -240, 300, 24, k.mix(mid, deep, .2), 4); ['#D8456A', pop, '#E9A92B', '#5C7F5A'].forEach((c, i) => k.box(500 + i * 44, -240 - 90 - 20 * (i % 2), 36, 90 + 20 * (i % 2), c, 4)); k.beast(708, -240, 70, { look: { kind: 'dog', color: '#C9A06A' }, pose: 'sit', eyes: 1, wag: 0 });
      // she is upside down until we sort out which way we came out
      const fix = k.anti(t, 45, 47.6, .05, .06), rot = k.PI * .82 * (1 - fix), near = k.seg(t, 36, 44), stat = k.seg(t, 48.4, 51), smile = k.keys(t, [[34, .4], [43, .4], [45, .9], [48, .9], [49, .2], [50.4, 1]]);
      k.at(0, k.lerp(-10, 30, fix), rot, 1 + .06 * near, () => {
        k.tube([[0, 200], [0, 520]], 170, k.dark(S, .16)); const bd = [[-120, 330], [120, 330], [350, 420], [460, 700], [480, 1700], [-480, 1700], [-460, 700], [-350, 420]]; k.blob(bd, '#5C7F5A'); k.blob(bd, k.grain('#2F4A3A', -40, 420, 420, 900)); k.blob([[-120, 326], [0, 420], [120, 326], [84, 318], [0, 372], [-84, 318]], k.dark('#5C7F5A', .22));
        // loose hair answers our static
        k.range(13, i => { const a = -k.PI * (.1 + .8 * i / 12), r0 = 226, l = (60 + 100 * k.rand(i)) * stat, bx = r0 * .9 * k.cos(a), by = -70 + r0 * k.sin(a); if (stat > .01) k.tube([[bx, by], [bx + k.cos(a) * l * .5 + 8 * k.sin(t * 5 + i), by + k.sin(a) * l * .6], [bx + k.cos(a) * l * .7 + 14 * k.sin(t * 4 + i * 2), by + k.sin(a) * l - 20 * stat]], [12, 7, 2], '#6B3A24'); });
        k.face(0, 0, 215, { look: { skin: S, hair: '#6B3A24', style: 'bob' }, view: 'front', bust: false, turn: .12 * k.osc(t, 7), tilt: .05 * k.osc(t, 5), mouth: t > 50.2 && t < 56 ? 'open' : smile, brow: k.keys(t, [[42, .3], [44, 1], [48, .3], [49, 1], [53, .5]]), eyes: k.blink(t, 2) * (1 - .55 * k.pulse(t, 50.4, 56, .5)), gaze: [.15 * k.osc(t, 6), k.lerp(.2, -.7, k.pulse(t, 48.6, 50.4, .3))], amb: 0 }); });
      // our own fringe, electric; her hand comes to smooth it, twice
      const pet = [51.6, 54.6].map(s => k.pulse(t, s, s + 2.4, .8)), flat = k.pulse(t, 52.4, 54.4, .5) + k.seg(t, 55.2, 57) * .75, el = k.seg(t, 43.4, 45.5); k.range(17, i => { const x = -560 + i * 70, l = (120 + 110 * k.rand(i + 3)) * el, y0 = (k.tall ? k.T : -510), up = 1 - .6 * flat; k.tube([[x, y0 - 30], [x + 30 * k.sin(i) + 6 * k.sin(t * 6 + i), y0 + l * .5 * up + 10], [x + 60 * k.sin(i * 2.1) * up + 16 * k.sin(t * 5 + i * 1.7) * (1 - flat), y0 + l * up]], [15, 10, 3], '#4B2A1E'); });
      { const top = k.tall ? k.T : -510, hh = 62 * el; k.box(k.L, top - 60, k.W, hh + 60, W0); k.range(44, i => k.line([[-1000 + i * 47, top - 40], [-1000 + i * 47, top + hh - 14]], k.dark(W0, .2), 15)); k.line([[k.L, top + hh - 4], [k.R, top + hh - 4]], k.light(W0, .14), 12); } if (el > .8) k.range(6, i => { const u = k.loop(t, .7 + .2 * i, i * .37), on = u < .22 ? 1 - flat : 0, x = -420 + i * 160, y = (k.tall ? k.T + 230 : -290) + 40 * k.sin(i * 4); k.line([[x, y], [x + 16, y + 20], [x + 2, y + 28], [x + 20, y + 54]], k.a('#FFF3B0', on), 6, { smooth: false }); });
      const pt = k.max(pet[0], pet[1]); if (pt > 0) k.hand(k.lerp(1000, 420, pt), k.lerp(k.tall ? k.T - 300 : -900, k.tall ? k.T + 40 : -470, pt), 460, { rot: 2.86 + .16 * k.sin(t * 4) * pt, flip: true, curl: [.1, .14, .1, .14, .2], skin: S, sleeve: '#5C7F5A', amb: 0 });
    };
    if (born && t > 43.4) { const u = k.seg(t, 43.4, 45.4); k.at(5 * k.wob(t, 1, 1.6) * (1 - u), 5 * k.wob(t, 2, 1.6) * (1 - u), .03 * k.osc(t, 6) * (1 - u), 1.31 - .31 * u, room); k.vignette(mid, .28 * u); return; }
    // knitted dark: stitches bulge, tiny holes let stars through
    k.bg(IN); const ox = -cam[0] + sh[0], oy = -cam[1] + sh[1], stp = 92, near = k.seg(t, 37.4, 42.4) * .25; k.at(0, 0, .03 * k.osc(t, 6) + .05 * effort * k.sin(t * 5), 1.06 + near, () => {
      const x0 = -k.floor((ox + k.W * .56) / stp) * stp, y0 = -k.floor((oy + k.H * .56) / 64) * 64, a = k.floor((-k.W * .56 - ox) / stp), b = k.floor((k.W * .56 - ox) / stp), c = k.floor((-k.H * .56 - oy) / 64), e = k.floor((k.H * .56 - oy) / 64); void x0; void y0;
      const lite = k.a(k.light(W0, .12), .75), dk = k.a(k.mix(mid, deep, .35), .4); for (const [col, w, dy] of [[dk, 30, 8], [lite, 19, 0]]) { g.beginPath(); for (let i = a; i <= b; i++) for (let j = c; j <= e; j++) { const x = i * stp + stp / 2 + ox + 5 * k.sin(j * .5 + t * .8), y = j * 64 + oy + dy; g.moveTo(x - 36, y - 22); g.lineTo(x - 8, y + 20); g.moveTo(x + 36, y - 22); g.lineTo(x + 8, y + 20); } g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
      for (let i = a; i <= b; i++) for (let j = c; j <= e; j++) { const r = k.rand(i * 57 + j * 131 + 900); if (r > .86) { const x = i * stp + ox + 5 * k.sin(j * .5 + t * .8), y = j * 64 + oy + 6, q = (r - .86) * 7, tw = .6 + .4 * k.osc(t, 2.5 + 3 * q, r * 9); k.oval(x, y, 4 + 5 * q, 6 + 6 * q, 0, k.a('#FFFDF2', tw)); if (r > .985) k.glow(x, y, 70, glow, .5 * tw); } }
      // an exit: ribbed ring, light inside
      const ring = (x, y, r, inside, sq = 1, turn = 0, rib = 24) => { if (k.abs(x) > k.W * .56 + r * 3.3 || k.abs(y) > k.H * .56 + r * 3.3) return; k.glow(x, y, r * 3.2, glow, .55); k.at(x, y, turn, [1, sq], () => { const n = rib, r2 = r * 1.34 + 34; k.circle(0, 0, r2, k.dark(W0, .12)); k.range(n, i => { const a1 = i * k.TAU / n; k.line([[k.cos(a1) * (r + 4), k.sin(a1) * (r + 4)], [k.cos(a1) * (r2 - 8), k.sin(a1) * (r2 - 8)]], i % 2 ? k.light(W0, .16) : k.dark(W0, .24), r2 * 4.2 / n); }); k.circle(0, 0, r2, k.rad(0, 0, r, r2, k.a(glow, .5), k.a(deep, .35))); k.clip(q => q.arc(0, 0, r, 0, k.TAU), inside); k.circle(0, 0, r, null, k.a(k.light(W0, .35), .8), 7); }); };
      const day = () => k.box(-1500, -1500, 3000, 3000, k.lin(0, -200, 0, 200, pale, glow));
      // first sleeve: somebody is already in it and says hello
      ring(-960 + ox, 60 + oy, 190, () => { day(); k.range(4, i => k.circle(0, 0, 190 - i * 26, null, k.a(W0, .16), 9)); const hi = k.seg(t, 10.6, 12.2, 'back') * (1 - k.seg(t, 15.6, 17, 'in2')), w = .22 * k.sin(t * 7) * k.pulse(t, 12, 15.6, .5); k.hand(30 + 6 * k.sin(t * 7), 330 - 210 * hi, 220, { rot: -1.5 + w, pose: 'open', curl: [.05, .06 + .3 * k.max(0, k.sin(t * 6)) * k.pulse(t, 12.6, 15.4, .4), .05 + .3 * k.max(0, k.sin(t * 6 - .6)) * k.pulse(t, 12.6, 15.4, .4), .08 + .3 * k.max(0, k.sin(t * 6 - 1.2)) * k.pulse(t, 12.6, 15.4, .4), .12], skin: S, sleeve: '#5C7F5A', amb: 0 }); });
      // second sleeve: only an eye fits
      const st = k.pulse(t, 24.4, 28, .6); ring(900 + ox, -50 + oy, 74 + 34 * st + 5 * st * k.sin(t * 13), () => { day(); k.box(-300, -8, 600, 300, k.mix(mid, bg, .3)); k.box(-60, -72, 74, 70, k.mix(pop, pale, .3), 4); k.box(24, -44, 34, 40, '#E9A92B', 4); }, .92, .1, 22);
      // the neck: wide, honest, with a face in it
      const R = 210 + 26 * k.pulse(t, 35.6, 38, .6) + 1500 * out; ring(0 + ox, -900 + oy, R, () => room(), 1, .04 * k.sin(t * 9) * effort, 30);
    });
    k.vignette(k.mix(mid, deep, .4), .6 * (1 - out));
  },
};
