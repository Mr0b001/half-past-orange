export default {
  uk: 'У дощ море найтепліше',
  en: 'The sea is warmest in the rain',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = -120;
    k.bg(k.mix(deep, bg, .5), k.mix(bg, bg2, .3)); k.range(7, i => k.cloud(-950 + i * 320 + t * 3, -420 + (i % 2) * 70, 540, k.mix(mid, deep, .15 + .15 * (i % 2)), k.a(deep, .7))); k.box(k.L, H - 30, k.W, 40, k.mix(bg2, pale, .3));
    // the beach at the back, everybody leaving
    k.box(k.L, H, k.W, 90, k.mix('#C9B28A', mid, .3)); k.box(k.L, H - 46, k.W, 50, k.mix('#4E7A5C', mid, .4)); k.range(10, i => k.box(-900 + i * 190, H - 110 - 40 * k.rand(i), 150, 90 + 40 * k.rand(i), k.mix(bg2, pale, .15 + .3 * k.rand(i)), 4)); k.range(10, i => k.box(-870 + i * 190, H - 90, 26, 34, k.rand(i + 3) > .5 ? glow : mid, 2));
    k.range(7, i => { const x = -760 + i * 250, fall = k.seg(t, 3 + i * 1.5, 5 + i * 1.5), c = ['#C4455A', pop, '#2F7F86'][i % 3]; k.at(x, H + 46, 0, 1, () => { k.line([[0, 0], [0, -92]], deep, 5); k.blob([[-62 * (1 - .8 * fall), -66 + 40 * fall, 1], [0, -112], [62 * (1 - .8 * fall), -66 + 40 * fall, 1], [0, -76 + 20 * fall]], c); }); });
    k.range(9, i => { const s = 2 + i * 1.7, u = t - s, x0 = -640 + i * 160, dir = i % 2 ? 1 : -1, x = x0 + dir * 130 * (u < 0 ? 0 : u < .6 ? u * u / 1.2 : u - .3), run = u > 0; if (k.abs(x) > 1300) return; const p = k.person(x, H + 62 + (i % 3) * 8, i % 4 === 3 ? 66 : 96, { look: { kid: i % 4 === 3, skin: ['#D9A27C', '#8A5A3E', '#F0C3A3'][i % 3], hair: ['#2A1D1A', '#B5482A', '#EDE7DC'][i % 3], style: ['short', 'long', 'bun'][i % 3], top: 'tee', topC: ['#C4455A', '#2F7F86', pop, pale][i % 4], bot: 'shorts', botC: deep }, pose: 'stand', to: 'run', u: k.seg(u, 0, .4), reach: k.seg(u, 0, .5), dist: k.abs(x - x0), face: dir, hands: [[.05, -1.02], [-.05, -1.02]], amb: .2 }); if (run) { const q = k.seg(u, 0, .5); k.box(p.head[0] - 26 * q, k.lerp(H + 50, p.head[1] - 20, q), 52 * q, 9, pale, 4); } });
    // sea
    const swell = (x, y, a) => y + a * k.sin(x / 170 + t * .9) + a * .4 * k.sin(x / 67 - t * 1.3), sea = (y, a, c, c2) => { const p = [[k.L - 10, k.B + 10]]; for (let x = k.L - 10; x <= k.R + 40; x += 30) p.push([x, swell(x, y, a)]); p.push([k.R + 40, k.B + 10]); k.poly(p, c); if (c2) k.line(p.slice(1, -1), c2, 5); }; sea(H + 84, 5, k.mix(bg, mid, .5), k.a(pale, .7)); sea(10, 9, k.mix(mid, bg, .3), k.a(pale, .3)); k.splash(H + 100, 60, { n: 50, r: 13, alpha: .6 }); sea(120, 13, k.mix(mid, bg, .12), k.a(pale, .3)); k.splash(40, 180, { n: 40, r: 24, alpha: .7 });
    // she floats like an island
    const S = k.tall ? .86 : 1.06, bob = swell(0, 0, 13), rot = .035 * k.sin(t * .9 + 1); k.at(-20 + 20 * k.sin(t * .22), 230 + bob, rot, S, () => {
      const sk = '#E3B08C', sd = k.dark(sk, .18), suit = '#C4455A'; k.oval(20, 46, 460, 40, 0, k.a(deep, .3)); const kick = 9 * k.sin(t * 2.4);
      k.tube([[190, 6], [310, -8], [396, 14 + kick]], [104, 74, 44], sd); k.tube([[180, 14], [310, 14], [420, 2 - kick]], [116, 84, 50], sk); k.at(430, -14 - kick, .2, 1, () => { k.blob([[-16, 14], [-14, -40], [2, -58], [16, -40], [14, 14]], sk); k.range(4, i => k.circle(-6 + i * 7, -58 + i * 3, 5, sk)); });
      k.tube([[-250, 20], [-200, -4], [-140, 6]], [84, 66, 90], sd); const b = [[-190, 74, 1], [-170, -56], [-90, -96], [20, -118 - 6 * k.sin(t * 1.3)], [130, -96], [216, -34], [240, 84, 1]]; k.blob(b, suit); k.blob(b, k.grain('#6B1F34', -20, -80, 40, 50)); k.range(5, i => k.circle(-110 + i * 66, -46 - 22 * k.sin((i + .5) * .63), 12, '#F4E3DE')); k.range(4, i => k.circle(-76 + i * 66, -8, 12, '#F4E3DE'));
      const st = k.osc(t, 5); k.tube([[-160, -30], [-120, 40], [-30 + 60 * st, 74]], [70, 56, 34], sk); k.oval(-20 + 64 * st, 76, 26, 13, 0, sk);
      k.face(-268, -26, 92, { look: { skin: sk, hair: '#EDE7DC', style: 'bald' }, bust: false, view: 'side', face: 1, tilt: -1.28 + .05 * k.sin(t * .9), eyes: (t > 14 && t < 34) || t > 52 ? .0 : k.blink(t), gaze: [.2, -.4], mouth: [.9, 'o', k.seg(t, 26.3, 26.6) - k.seg(t, 33.4, 33.7)], brow: .4, amb: .1 });
      k.at(-268, -26, -1.28, 1, () => { k.blob([[-96, 60], [-104, -50], [-50, -104], [30, -104], [68, -70], [10, -64], [-40, 10], [-50, 70]], pop); k.blob([[-96, 60], [-104, -50], [-50, -104], [30, -104], [68, -70], [10, -64], [-40, 10], [-50, 70]], k.grain(k.dark(pop, .45), 0, -80, -90, 40)); k.range(3, i => k.circle(-66 + i * 34, -46 - i * 16, 13, '#F4E3DE')); });
      // a private fountain
      const f = k.pulse(t, 27, 33, .8); if (f > 0) k.range(14, i => { const u = k.loop(t, .9, i / 14); k.circle(-222 + 70 * u * (k.rand(i) - .2), -112 - 230 * f * k.sin(u * k.PI) * (.8 + .2 * k.rand(i + 7)), 9 * (1 - .5 * u), '#FFFFFF'); });
      // gull takes the belly for land
      const a = k.seg(t, 38, 41.5, 'out2'), nap = k.seg(t, 53, 55); if (t > 38) { const gy = -116 - 6 * k.sin(t * 1.3); k.bird(k.lerp(820, 30, a) + 60 * k.seg(t, 46, 47.3) - 60 * k.seg(t, 47.8, 49.1), k.lerp(-530, gy, a), 145, { pose: t < 44 ? 'fly' : 'walk', to: 'perch', u: t < 44 ? k.seg(t, 40.7, 41.2) : 1 - k.pulse(t, 46, 47.3, .3) - k.pulse(t, 47.8, 49.1, .3), dist: 60 * k.seg(t, 46, 47.3) + 60 * k.seg(t, 47.8, 49.1), face: k.turn(t, [[45.5, 1], [47.35, -1]], -1), color: '#F4F4F0', flap: t * 2.6, tilt: .16 * nap + .03 * nap * k.sin(t * 1.3) }); }
    });
    sea(300, 17, k.a(k.mix(mid, deep, .12), .9), k.a(pale, .5)); k.splash(300, k.B, { n: 46, r: 40, alpha: .75 }); k.rain({ n: 230, alpha: .5, len: 56, slant: .1 }); k.vignette(deep, .4);
  },
};
