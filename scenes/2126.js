export default {
  uk: 'Усередині контрабаса теж чекають на концерт',
  en: 'Inside the double bass they are waiting too',
  draw(g, t, k) { // section of a very old instrument
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, S = k.tall ? 1.12 : 1, wd = k.mix('#A8523F', bg, .34), tune = k.max(...[24, 27, 30.5].map(a => (t > a ? Math.exp(-(t - a) * .9) * k.seg(t, a, a + .22) : 0))), qk = tune * k.sin(t * 46), dance = k.seg(t, 36, 40) * (1 - k.seg(t, 53, 56)), dim = k.seg(t, 50, 55), cam = k.seg(t, 33.5, 39) * (1 - k.seg(t, 51.5, 56.5)), Z = 1 + (k.tall ? .45 : 1.05) * cam, px = k.px; k.px = px * Z;
    k.at(0, k.lerp(0, 110, cam) - 330 * (Z - 1) - 110 * cam, 0, Z, () => {
    k.bg(k.mix(deep, bg, .6), k.mix(bg2, bg, .4)); for (let i = -9; i < 10; i++) k.tube([[i * 130 + 14 * k.sin(i), k.T - 20], [i * 130 + 10 * k.osc(t, 9, i * .1), 0], [i * 130 + 20 * k.sin(i * 2), k.B + 20]], [50, 70, 60], k.a(deep, .3)); // stage curtain
    k.beam([[260, k.T], [420, k.T], [-100, k.B], [-900, k.B]], glow, .26 * (1 - .4 * dim));
    k.at(qk * 5, 0, 0, S, () => {
      const O = [[-300, 455], [-452, 250], [-306, -10], [-268, -130], [-346, -300], [-170, -452], [-60, -500, 1], [60, -500, 1], [170, -452], [346, -300], [268, -130], [306, -10], [452, 250], [300, 455], [0, 490]], I = O.map(([x, y, c]) => [x * .925, (y + 10) * .94, c]); k.at(24, 26, 0, 1, () => k.blob(O, k.a(deep, .5))); k.box(-58, -1300, 116, 820, k.dark(wd, .35)); k.blob(O, k.light(wd, .08)); k.blob(O, k.grain(k.dark(wd, .5), 0, 0, 430, 420)); for (const e of [.975, .955]) k.blob(O.map(([x, y, c]) => [x * e, y * e, c]), null, k.a(deep, .35), 3);
      k.blob(I, k.dark(wd, .5)); k.clip(I, () => {
        g.fillStyle = k.rad(0, -20, 40, 560, k.mix(wd, glow, .5 * (1 - .5 * dim)), k.mix(wd, deep, .25), k.mix(deep, wd, .3)); g.fillRect(-500, -520, 1000, 1040); for (let i = -9; i < 10; i++) k.line([[i * 50, -500], [i * 50 + 8 * k.sin(i * 3), 0], [i * 50, 500]], k.a(deep, .16), 5);
        // f-holes: two tall windows on the stage light
        for (const s of [-1, 1]) { const f = [[s * 178, -92], [s * 150, -30], [s * 196, 60], [s * 160, 130]]; k.tube(f, [22, 34, 34, 22], k.mix(glow, pale, .5)); k.circle(s * 160, -96, 19, k.mix(glow, pale, .5)); k.circle(s * 182, 134, 22, k.mix(glow, pale, .5)); k.beam([[s * 170, -90], [s * 180, 130], [s * -60, 420], [s * -200, 300]], glow, .3 * (1 - .6 * dim)); }
        // gallery in the upper bout
        k.box(-420, -178, 840, 18, k.dark(wd, .2)); for (let i = -9; i < 10; i++) k.box(i * 40 - 5, -222, 10, 46, k.dark(wd, .05), 4); k.box(-420, -232, 840, 12, k.light(wd, .1), 6);
        const lk = ['bun', 'short', 'ring', 'bob', 'curly', 'afro', 'mop', 'bald'], gown = [pop, '#4F8F88', pale, glow, soft, k.mix(pop, deep, .3), '#5FA7C9', pale];
        k.range(6, i => { const x = -230 + i * 92, j = i * .4; k.person(x, -150, 118, { view: 'front', look: { style: lk[i], topC: gown[i], hair: ['#EDE7DC', '#2A1D1A', '#8E8C90'][i % 3], glasses: i % 3 === 0 }, turn: k.lerp(k.osc(t, 5, j), i < 3 ? .6 : -.6, k.seg(t, 48, 52)), hands: i === 1 ? [[.1, -.88], [-.1, -.4]] : undefined, mouth: tune > .4 ? 'o' : .5, brow: tune, seed: i, amb: .12, hip: [0, -.03 * tune * k.abs(k.sin(t * 23 + i))] }); });
        for (let i = -9; i < 10; i++) k.box(i * 40 - 4, -218, 8, 42, k.dark(wd, .05), 4); k.box(-420, -232, 840, 11, k.light(wd, .1), 6);
        // the sound post: the only column that holds everything
        k.box(76, -160, 30, 540, k.light(wd, .16), 4); k.box(76, -160, 30, 540, k.grain(k.a(deep, .6), 84, 0, 112, 20), 4); k.box(64, -166, 54, 16, k.dark(wd, .1)); k.box(64, 366, 54, 18, k.dark(wd, .1));
        // chandelier made of a tuning peg
        const sw = .06 * k.sin(t * 1.4) + .34 * tune * k.sin(t * 5); k.at(-60, -160, sw, 1, () => { k.line([[0, 0], [0, 92]], glow, 5); k.oval(0, 100, 84, 15, 0, '#D9A25A'); k.range(6, i => { const x = -70 + i * 28; k.box(x - 4, 72, 8, 24, pale); const fl = 1 + .25 * k.sin(t * 9 + i); k.blob([[x - 6, 72], [x, 72 - 24 * fl, 1], [x + 6, 72]], k.mix(glow, pale, .4)); }); k.glow(0, 86, 300, glow, .6 * (1 - .55 * dim)); });
        // parquet
        k.box(-500, 372, 1000, 140, k.dark(wd, .15)); k.range(15, i => k.line([[(i - 7) * 44, 374], [(i - 7) * 74, 500]], k.a(deep, .4), 4));
        // guests: come down a rope from the window, wait, get rattled, dance
        k.line([[-172, -80], [-184 + 4 * k.sin(t * 2), 380]], '#E3C08A', 6);
        const G = [[-300, 176], [-210, 160], [10, 182], [170, 170], [250, 178], [330, 164]]; G.forEach(([x, h], i) => { const T0 = i < 3 ? -9 : 1.5 + (i - 3) * 2.4, sl = k.seg(t, T0, T0 + 2.1), wk = k.seg(t, T0 + 2.4, T0 + 4.4), pr = Math.floor(i / 2), D = dance, px0 = [-255, -70, 235][pr] + 60 * k.sin(t * .9 + pr * 2) * D, sd = i % 2 ? 1 : -1, sep = 32 + 5 * k.cos(t * 1.7 + pr), ax = k.lerp(x, px0 + sd * sep, D), ty = 392 + (i % 3) * 12, wx = wk < 1 ? k.lerp(-178, x, wk) : ax, wy = k.lerp(-110, ty, sl); if (sl <= 0) return; const hop = (tune * 14 * k.abs(k.sin(t * 21 + i)) + 7 * D * k.abs(k.sin(t * 3.4 + pr))), look = { style: lk[(i * 3 + 1) % 8], top: i % 2 ? 'dress' : 'longcoat', topC: gown[(i * 3) % 8], legs: '#D9B8A6', botC: deep, hair: ['#2A1D1A', '#B5482A', '#EDE7DC'][i % 3], hat: i % 2 ? 0 : 'brim', hatC: deep, skin: ['#E8B48E', '#8A5A3E', '#C98B6B'][i % 3] };
          const arr = i >= 3 && t < T0 + 5, fc = arr ? 1 - k.seg(t, T0 + 4.1, T0 + 4.6) : k.lerp(0, -sd, k.seg(D, .18, .5)), rp = i >= 3 ? 1 - k.seg(t, T0 + 2, T0 + 2.4) : 0, up = i % 2 || D > 0 ? 0 : k.seg(tune, .12, .5), dr = k.seg(D, .5, .9);
          const o = { look, face: fc, pose: 'stand', to: 'walk', u: arr ? k.seg(t, T0 + 2.3, T0 + 2.7) * (1 - k.seg(t, T0 + 4, T0 + 4.4)) : 0, dist: wx, turn: k.lerp(k.osc(t, 6, i * .3), x < 0 ? .7 : -.7, k.seg(t, 49, 52)) * (1 - k.seg(D, 0, .18)) * k.seg(t, T0 + 4.7, T0 + 5.6), brow: tune, amb: .12, seed: i * 7 };
          o.mouth = [.6, 'o', k.seg(tune, .3, .6)]; if (fc === 0) { o.view = 'front'; o.face = 1; }
          if (rp > 0) { o.hands = [[-.02, -1], [-.03, -.88]]; o.reach = rp; o.feet = [[k.lerp(.035, .03, rp), .02 * rp], [k.lerp(-.035, -.05, rp), -.02 * rp]]; }
          else if (dr > 0) { o.hands = [[sep / h, ((390 + (pr % 3) * 8) - 112 - 7 * k.sin(t * 1.7 + pr) - wy + hop) / h], [(2 * sep - 20) / h, -.6]]; o.reach = dr; }
          else if (up > 0) { o.hands = [[.09, -1.02], [-.12, -.42]]; o.reach = up; }
          const go = () => k.person(wx, wy - hop, h, o); if (sl < 1) k.clip(c => { c.rect(-600, 96, 1200, 600); c.moveTo(-188, -104); c.lineTo(-146, -104); c.lineTo(-128, -30); c.lineTo(-170, 60); c.lineTo(-140, 100); c.lineTo(-206, 100); c.lineTo(-216, 60); c.lineTo(-172, -30); c.closePath(); }, go); else go(); });
        // dust shaken from a hundred and twenty years
        k.range(26, i => { const u = k.frac((t - 24) / 5 + k.rand(i)), a = k.pulse(t, 24, 40, 1.5); k.circle(-380 + 760 * k.rand(i + 9) + 14 * k.sin(t + i), -480 + 860 * u, 2.4 + 3 * k.rand(i + 4), k.a(pale, .6 * a * (1 - u))); });
        k.range(3, i => { const u = k.frac(t * .9 + i / 3); k.oval(0, 100, 120 + 420 * u, 90 + 380 * u, 0, null, k.a(glow, .35 * tune * (1 - u)), 9); });
      }, true);
    });
    // strings pass in front, a fingertip tests one
    for (let i = 0; i < 4; i++) { const x = (-36 + i * 24) * S, a = i === 1 ? tune * 11 : 0, p = []; for (let j = 0; j <= 12; j++) p.push([x + a * k.sin(j / 12 * k.PI) * k.sin(t * 60), k.lerp(k.T, k.B, j / 12)]); k.line(p, k.a(pale, i === 1 && tune > .1 ? .8 : .3), 7 - i); } }); k.px = px;
    k.vignette(deep, .55);
  },
};
