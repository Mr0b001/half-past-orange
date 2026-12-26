export default {
  uk: 'Дихати, виявляється, можна по черзі',
  en: 'It turns out you can take turns breathing',
  draw(g, t, k) { // Vika and Nina, very close
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, force = k.keys(t, [[0, .12], [5, .12], [12, .62], [17, .15], [23, .15], [33, 1], [38, .95], [44, .1], [60, .05]]), calm = 1 - force;
    // breath phase: quicker when it hurts
    const ph = k.spline(t, [[0, 0], [6, 1.5], [14, 4.5], [22, 6.5], [32, 11], [38, 14.5], [45, 16.5], [60, 20]]), b = k.sin(ph * k.TAU), v = k.clamp(b * 2), n = k.clamp(-b * 2);
    k.bg(k.mix(bg, deep, .25), k.mix(bg2, '#4F8F88', .25)); k.glow(-380, -420, 700, pale, .3);
    // the wave comes and goes behind them like weather
    for (let j = 0; j < 5; j++) { const p = [[k.L - 100, k.B + 100, 1]]; for (let i = 0; i <= 14; i++) { const x = k.lerp(k.L - 100, k.R + 100, i / 14); p.push([x, 330 - j * 20 + j * 74 - force * (560 - j * 95) * (.72 + .28 * k.sin(x * .004 + j)) + (22 + 40 * force) * k.sin(x * .0075 + t * (1.1 + .25 * j) + j * 1.4)]); } p.push([k.R + 100, k.B + 100, 1]); k.blob(p, k.mix(k.mix(bg2, pop, .35 + .5 * force), mid, j * .19)); if (j < 3) k.line(p.slice(1, -1), k.a(pale, .16 + .3 * force), 6); }
    k.at(0, k.tall ? 40 : 0, 0, k.tall ? .82 : 1, () => {
      // pillow
      const P = [[-560, 190], [-520, -160], [-330, -280], [-60, -210], [40, 60], [20, 330], [-200, 420], [-500, 380]]; k.blob(P, pale); k.blob(P, k.grain(k.a(mid, .55), -330, -60, 100, 440)); k.line([[-470, 120], [-400, 40], [-420, -60]], k.a(mid, .3), 6);
      const sh = force > .5 ? 3 * (force - .5) * k.sin(t * 33) : 0, vx = -215 + sh, vy = 50 - 26 * v * .4 + 8 * force, eyes = k.keys(t, [[0, 1], [8, 1], [10, .25], [15, .25], [17, 1], [25, 1], [28, 0], [39, 0], [42, .5], [46, 1]]) * k.blink(t, 1), joy = k.seg(t, 45, 49);
      k.face(vx, vy, 190, { look: { ...k.cast.vika, topC: '#B9CFE0' }, view: 'front', turn: .6, tilt: -.16 + .1 * force + .02 * b, eyes, gaze: [.7, -.15], mouth: joy > .5 ? .5 : v > .35 ? 'o' : force > .8 ? -.9 : -.1, brow: force > .5 ? -1 * force : .4 + .3 * joy, amb: .16 });
      k.range(7, i => { const s = k.loop(t, 6.5, i / 7), a = k.seg(t, 12, 20) * (1 - k.seg(t, 47, 51)); k.oval(vx - 130 + i * 46, vy - 150 + 50 * k.abs(i - 3) * .3 + 60 * s * s, 6, 9, 0, k.a('#FFFFFF', .75 * a * (1 - s))); });
      // Nina leans in
      const nx = 285 - 30 * force, ny = -40 - 10 * n; k.face(nx, ny, 168, { look: { ...k.cast.nina, top: 'tee', topC: k.cast.nina.inner }, view: 'side', face: -1, tilt: .12 + .04 * b + .06 * force, gaze: [.6, .3], eyes: k.blink(t, 6), mouth: n > .35 ? 'o' : joy > .5 ? .9 : .35, brow: .4 + .3 * force, amb: .16 });
      // breath made visible: hers goes out, then the other’s
      const puff = (x, y, d, q, c) => { if (q < .05) return; for (let i = 0; i < 4; i++) { const L = 250 * q * (1 - i * .12), p = []; for (let j = 0; j <= 8; j++) { const u = j / 8; p.push([x + d * u * L, y + (i - 1.5) * 26 * u + 13 * k.sin(u * 6 - t * 5 + i) * u - 30 * u * u]); } k.tube(p, [3, 15 * q, 9 * q, 1], k.a(c, .62 * q)); } }; puff(vx + 72, vy + 122, 1, v, pale); puff(nx - 158, ny + 104, -1, n, glow);
      // a cool cloth, when it is over for now
      const w = k.pulse(t, 45.5, 58, 1.6), wx = -330 + 170 * k.seg(t, 48, 51) - 150 * k.seg(t, 52, 55); if (w > 0) { const [hx, hy] = k.arc([520, 700], [vx + 24 + (wx + 215) * .3, vy - 138], w, 60); k.hand(hx + 104, hy + 116, 215, { flip: true, rot: -2.3 - .12 * (1 - w), curl: [.2, .25, .2, .25, .3], skin: k.cast.nina.skin, sleeve: k.cast.nina.inner, amb: .16, behind: () => { const q = [[96, -96, 1], [150, -112], [214, -104, 1], [226, 0], [212, 104, 1], [150, 96], [94, 108, 1], [104, 0]], c = k.mix('#FFFFFF', '#8FC7DA', .25); k.blob(q, c); k.blob(q, k.grain(k.a(mid, .5), 150, 0, 110, 130)); k.line([[196, -96], [204, 0], [194, 94]], k.a('#5B8FB0', .6), 7); } }); }
      { const q = [[-1400, 470, 1], [-520, 440], [-260, 404 - 10 * v], [60, 452], [380, 430], [1400, 470, 1], [1400, 1500, 1], [-1400, 1500, 1]], c = k.mix(soft, bg2, .35); k.blob(q, c); k.blob(q, k.grain(k.a(deep, .55), 0, 450, 160, 900)); k.line(q.slice(0, 6), k.mix(c, pale, .5), 12); for (const x of [-420, -90, 250]) k.line([[x, 470], [x + 40, 640], [x - 10, 900]], k.a(deep, .22), 9); }
      // hands below: the grip that sets the tempo
      const gx = 60, gy = 372 - 26 * force + sh; k.hand(gx - 176, gy + 62, 205, { rot: -.24, curl: [.4, .5 + .35 * force, .55 + .33 * force, .6 + .3 * force, .65 + .3 * force], skin: k.cast.vika.skin, sleeve: '#B9CFE0', amb: .16 }); k.hand(gx + 150, gy + 58, 205, { flip: true, rot: k.PI + .26, curl: [.35, .5, .55, .6, .65], skin: k.cast.nina.skin, sleeve: k.cast.nina.inner, amb: .16 }); k.box(gx - 196, gy + 18, 20, 86, '#FFFFFF', 6);
    });
    k.vignette(deep, .5);
  },
};
