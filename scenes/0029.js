export default {
  uk: 'Усі хиляться вліво, і ніхто не знайомий',
  en: 'They all lean the same way and nobody has met',
  draw(g, t, k) { // night bus from outside, travelling with it
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = 330;
    // side view and three-quarter view melt into each other while somebody turns
    const d = k.spline(t, [[0, 0], [10, 4200], [18, 7000], [21, 7600], [25, 7600], [30, 8500], [42, 13800], [47, 15000], [51, 15000], [56, 16300], [60, 18200]]), d2 = e => k.spline(t + e, [[0, 0], [10, 4200], [18, 7000], [21, 7600], [25, 7600], [30, 8500], [42, 13800], [47, 15000], [51, 15000], [56, 16300], [60, 18200]]), acc = k.clamp((d2(.5) + d2(-.5) - 2 * d) / 130, -1, 1), turn = k.osc(t, 11) * .5 * k.clamp((d2(.2) - d) / 60), ln = -.2 * acc + .2 * turn;
    k.bg(deep, bg, bg2); k.stars({ n: 60, y1: 0 }); k.moon(-420, -390, 30);
    const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, i); };
    strip(.06, 210, (x, i) => { const h = 260 + 260 * k.rand(i + 9); k.box(x, F - h, 204, h, k.mix(bg, bg2, .5)); k.range(8, j => { if (k.rand(i * 9 + j) > .7) k.box(x + 24 + (j % 4) * 42, F - h + 30 + (j > 3 ? 60 : 0), 20, 30, k.mix(bg2, glow, .6)); }); });
    strip(.3, 520, (x, i) => { const y = -210 - 90 * k.rand(i + 20); k.box(x, y, 480, F - y, k.mix(bg2, mid, .22)); const hid = x > -790 * (k.tall ? .86 : 1) - 40 && x + 480 < 740 * (k.tall ? .86 : 1) - 40; k.box(x, y, 480, hid ? -230 - y : F - y, k.grain(k.a(deep, .7), x + 200, y, x + 520, y + 500)); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if (!hid || y + 40 + b * 124 < -230 || y + 118 + b * 124 > 268) k.box(x + 40 + a * 110, y + 40 + b * 124, 56, 78, k.rand(i * 17 + a * 4 + b) > .8 ? k.mix(glow, pop, .2) : k.dark(bg, .15)); });
    k.box(k.L, F, k.W, k.B, k.dark(bg, .4)); k.box(k.L, F - 12, k.W, 14, k.mix(mid, bg, .4)); strip(1, 340, x => k.box(x, F + 96, 160, 9, k.a(soft, .4), 4));
    if (k.tall) { k.box(k.L, 560, k.W, 16, k.mix(mid, bg, .3)); k.box(k.L, 576, k.W, k.B, k.mix(bg, bg2, .5)); strip(1.25, 210, x => k.line([[x, 576], [x - 160, k.B + 20]], k.a(deep, .45), 6)); k.range(4, r => k.line([[k.L, 640 + r * 110 + r * r * 8], [k.R, 640 + r * 110 + r * r * 8]], k.a(deep, .4), 5)); strip(1.25, 1500, x => { k.box(x, 690, 30, 230, deep, 6); k.box(x + 260, 690, 30, 230, deep, 6); k.box(x - 40, 660, 370, 40, k.mix('#8A5A3E', bg, .4), 8); k.box(x - 30, 570, 350, 34, k.mix('#8A5A3E', bg, .4), 8); k.box(x + 4, 580, 14, 100, deep); k.box(x + 272, 580, 14, 100, deep); }); }
    // stop shelter appears when the bus halts
    [7600 + 380, 15000 + 380].forEach((w, i) => { const x = w - d; if (x > -1600 && x < 1600) { k.line([[x, F], [x, -330]], mid, 12); k.box(x - 40, -370, 80, 80, pop, 10); k.text('9', x, -328, 60, pale, { weight: 800 }); } void i; });
    // the bus
    const by = 3 * k.sin(d / 47) * k.clamp((d2(.2) - d) / 40), body = k.mix(pale, bg2, .3); k.shadow(-40, F + 62, 820, 24, deep, .8);
    // girl 3: sleeps, wakes at her stop, stands up, runs to the door, turns to us and steps down
    const upG = k.seg(t, 22.4, 23.05), stG = k.seg(t, 23.75, 24.1), gx = -80 + 555 * k.seg(t, 22.7, 24.05, 'io'), wk3 = k.seg(t, 21.2, 21.6), lag3 = (-.2 * k.clamp((d2(.32) + d2(-.68) - 2 * d2(-.18)) / 130, -1, 1) + .2 * turn) * (1 - .6 * wk3) * (1 - upG), gLook = { skin: '#C98B6B', hair: '#1E1A26', style: 'long', topC: '#C94A5E' };
    const girl = (x, y, h) => k.at(x, y, lag3, 1, () => k.person(0, 0, h, { look: gLook, face: k.turn(t, [[23.9, 0]], 1, .26), pose: t < 23.4 ? 'sit' : 'run', to: t < 23.4 ? 'run' : 'stand', u: t < 23.4 ? upG : stG, seat: .3, dist: gx + 80, amb: .1, eyes: wk3, tilt: k.lerp(.28 + .03 * k.osc(t, 4, .6), -.1 * (1 - stG), wk3), mouth: [0, 'o', wk3], brow: wk3, lean: .02, hands: [[.14, -.42], [.1, -.4]], reach: 1 - upG, wind: .5 * k.pulse(t, 22.8, 24.4, .4) }));
    const ZX = k.tall ? .86 : 1; k.at(-40, by, -.012 * acc, ZX, () => {
      k.box(-800, -290, 1560, 560, body, [60, 90, 24, 24]); k.box(-800, 90, 1560, 180, pop, [0, 0, 24, 24]); k.box(-800, -290, 1560, 560, k.grain(k.a(deep, .7), -100, 60, 40, 420), [60, 90, 24, 24]); k.box(-800, 78, 1560, 14, k.mix(pop, deep, .4));
      k.box(300, -276, 330, 50, deep, 10); k.digits(410, -251, 34, glow, { style: 'dot', off: k.a(glow, .1) }); k.text('9', 580, -249, 44, glow, { weight: 800 });
      const inn = k.mix(k.mix(glow, pale, .35), bg2, .3); k.box(-770, -214, 1390, 266, inn, 26); k.glow(-80, -90, 900, glow, .28);
      k.clip(c => c.roundRect(-770, -214, 1390, 266, 26), () => {
        k.box(-780, -214, 1410, 22, k.mix(inn, '#fff', .4)); k.range(6, i => { const x = -572 + i * 190; k.at(x, -196, ln * 1.6 + .05 * k.sin(d / 60 + i), 1, () => { k.line([[0, 0], [0, 40]], mid, 6); k.circle(0, 54, 15, null, pop, 6); }); });
        // six people, one pendulum
        const Lk = [{ skin: '#D9A27C', hair: '#E9E3CF', style: 'bun', topC: '#8C6BD1', glasses: 1 }, { skin: '#8A5A3E', hair: '#1E1A26', style: 'short', beard: 1, topC: '#E0A030', bulk: 1.4 }, { skin: '#F0C3A3', hair: '#B5482A', style: 'curly', topC: '#4A7A5A', phones: '#2B2838' }, { skin: '#C98B6B', hair: '#1E1A26', style: 'long', topC: '#C94A5E' }, { skin: '#E5B79A', hair: '#5A3A28', style: 'mop', topC: '#3F6FB5' }, { skin: '#B97A56', hair: '#8E8C90', style: 'ring', stache: 1, topC: '#6E7480' }];
        Lk.forEach((L, i) => { const x = -650 + i * 190; k.box(x - 74, -52, 34, 150, k.mix(mid, deep, .2), 10); if (i === 3) return; const lag = -.2 * k.clamp((d2(.5 - .06 * i) + d2(-.5 - .06 * i) - 2 * d2(-.06 * i)) / 130, -1, 1) + .2 * turn, wake = i === 5 ? k.seg(t, 50.4, 50.8) : 0, sl = .28 + .03 * k.osc(t, 4, i * .2); k.at(x, 230, lag * (1 - wake * .6), 1, () => k.person(0, 0, 430, { look: L, pose: 'sit', seat: .3, amb: .1, eyes: wake, tilt: k.lerp(sl, -.15, wake), mouth: wake ? 'o' : i === 1 ? 'o' : 0, brow: wake, lean: .02, hands: i === 5 ? [k.arc([.14, -.42], [.172, -.855], wake, -.05), [.1, -.4]] : [[.14, -.42], [.1, -.4]] })); });
        // girl 3 wakes at her stop and bolts; her neighbour slides into her warm place
        // forgotten: an umbrella on the seat
        k.at(-96, 40, .5 + ln, 1, () => { k.tube([[0, 0], [6, -60], [0, -130]], [8, 34, 12], '#5AD1C8'); k.line([[0, -130], [0, -168], [16, -176], [22, -164]], '#7A4630', 7); });
        if (t < 24.5) girl(gx, 230, 430);
      });
      for (const x of [-612, -422, -232, -42, 148, 338, 625]) k.box(x - 8, -220, 15, 280, body); k.poly([[-760, -214], [-640, -214], [-730, 52], [-770, 52]], k.a('#fff', .18));
      // doors
      const od = k.pulse(t, 22.4, 26, .7) + k.pulse(t, 48, 52, .7); k.box(400, -214, 150, 470, k.mix(inn, bg, .1 + .3 * 0), 8); k.box(400, -214, 74 * (1 - od * .85), 470, k.mix(mid, bg, .35), 6); k.box(550 - 74 * (1 - od * .85), -214, 74 * (1 - od * .85), 470, k.mix(mid, bg, .35), 6); k.box(410, -200, 54 * (1 - od * .9), 330, k.a(glow, .55), 6); k.box(540 - 54 * (1 - od * .9), -200, 54 * (1 - od * .9), 330, k.a(glow, .55), 6);
      if (t > 23 && t < 24.5) { const w = 45 * k.seg(t, 24.15, 24.48); k.clip([[411 - w, -230], [539 + w, -230], [539 + w, 262], [411 - w, 262]], () => girl(gx, 230, 430)); }
      // driver, only one not leaning
      k.box(640, -214, 104, 266, k.mix(inn, bg, .45), [10, 60, 10, 10]); k.clip(c => c.roundRect(640, -214, 104, 266, 20), () => k.person(662, 230, 430, { look: { skin: '#C98B6B', hair: '#C9CED6', style: 'pony', topC: '#26407A', hat: 'cap', hatC: '#26407A' }, pose: 'sit', seat: .3, amb: .2, hands: [[.2, -.55], [.18, -.5]], tilt: -.1 * k.pulse(t, 22, 25) }));
      for (const x of [-520, -400, 260]) { k.circle(x, 268, 68, deep); k.at(x, 268, d / 62, 1, () => { k.circle(0, 0, 34, k.mix(soft, mid, .4)); k.range(5, i => k.circle(20 * k.cos(i * 1.257), 20 * k.sin(i * 1.257), 5, deep)); }); } k.circle(748, 170, 18, glow); k.beam([[752, 156], [752, 188], [1700, 360], [1700, 120]], glow, .5); k.circle(-794, 170, 14, acc < -.15 ? '#FF4B4B' : k.dark(pop, .4)); if (acc < -.15) k.glow(-800, 170, 110, '#FF4B4B', .8);
    });
    // runs back for the umbrella; too late, so she opens her arms to the dry night
    if (t >= 24.5) { const sd = k.seg(t, 24.5, 25.1), X = k.lerp(-40 + 475 * ZX, 440, sd) - (d - d2(24.5 - t)), run = k.seg(t, 26, 32), go = k.seg(t, 25.7, 26.2) * (1 - k.seg(t, 31.4, 32)); if (X > -1500) k.person(X + 420 * run, k.lerp(by + 230 * ZX - .012 * acc * 475 * ZX, F + 50, sd), k.lerp(430 * ZX, 420, sd), { look: gLook, face: k.turn(t, [[25.2, 1]], 0), pose: 'stand', to: t < 25.2 ? 'walk' : 'run', u: t < 25.2 ? k.pulse(t, 24.5, 25.15, .2) : go, dist: t < 25.2 ? 150 * sd : 420 * run, amb: .1 + .15 * sd, brow: 1, wind: .5 * go, hands: [[.25, -.95], null], reach: k.seg(t, 25.4, 25.8), mouth: ['o', 'open', k.seg(t, 25.2, 25.4)] }); }
    strip(1.9, 3100, x => { k.box(x + 900, k.T, 40, k.H, k.a(deep, .92)); }); k.vignette(deep, .55);
  },
};
