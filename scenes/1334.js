export default {
  uk: 'Очко зарахували лежачи',
  en: 'The point was awarded lying down',
  draw(g, t, k) { // wide: beach volleyball at the hottest minute of the day
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = 300, S = k.tall ? .84 : 1, sand = '#EBD6A6', sd = '#A9803F';
    k.bg('#CFE5E2', k.mix(bg2, pale, .6), k.mix(bg2, pale, .5)); k.circle(40, -430, 62, pale); k.glow(40, -430, 520, glow, 1);
    k.box(k.L, -30, k.W, 190, k.lin(0, -30, 0, 150, '#A6D3CE', '#7FBFB9')); k.range(20, i => { const y = -16 + i * 7, x = k.L + (i * 431 + t * 9) % k.W; k.line([[x, y], [x + 24 + i * 3, y]], k.a(pale, .8), 3.5); });
    for (const [x, s, c] of [[-560, 1, '#C9503F'], [560, .7, '#F0B93A']]) { const X = x + t * 2.4; k.poly([[X, -44], [X + 6 * s, -44 - 130 * s], [X + 78 * s, -44]], pale); k.blob([[X - 40 * s, -40, 1], [X + 92 * s, -40, 1], [X + 66 * s, -18], [X - 22 * s, -18]], c); }
    const gr = [[k.L - 50, 120, 1], [-300, 112], [200, 124], [k.R + 50, 114, 1], [k.R + 50, k.B + 60, 1], [k.L - 50, k.B + 60, 1]]; k.line([[k.L, 118], [-300, 108], [200, 120], [k.R, 110]], '#FFFFFF', 12); k.blob(gr, sand); k.blob(gr, k.grain(k.a(sd, .6), 0, 240, 40, 700)); k.range(40, i => k.oval(-1100 + 2200 * k.rand(i), 170 + 700 * k.rand(i + 50), 22 + 22 * k.rand(i + 9), 5, 0, k.a(sd, .2)));
    k.range(9, i => { const u = k.loop(t, 3.7, i * .31), x = -800 + i * 200; k.line(Array.from({ length: 7 }, (_, j) => [x + 12 * k.sin(j + t * 3.6 + i), 140 - 60 * u - j * 17]), k.a(pale, .75 * k.sin(u * k.PI)), 7); });
    k.at(0, F, 0, S * (k.tall ? 1 - .26 * k.seg(t, 45.6, 49.4, 'io') : 1), () => { g.translate(0, -F);
      k.poly([[-640, F - 96], [640, F - 96], [760, F + 92], [-760, F + 92]], null, k.a('#3E7F8E', .8), 9); k.line([[0, F - 96], [0, F + 92]], k.a('#3E7F8E', .35), 6);
      // umpire on the high chair at the back: asleep upright, wakes for exactly one gesture
      const aw = k.seg(t, 43.6, 44.2), arm = k.anti(t, 44.2, 45.4) * (1 - k.anti(t, 50, 51.4)), ux = 338, uy = F - 90; for (const q of [-1, 1]) k.line([[ux + q * 54, uy], [ux + q * 34, uy - 250]], '#B0713E', 13); k.range(4, i => k.line([[ux - 50 + i * 4, uy - 40 - i * 50], [ux + 50 - i * 4, uy - 40 - i * 50]], '#B0713E', 9)); k.box(ux - 46, uy - 252, 92, 16, '#8A4B33', 5); k.box(ux - 44, uy - 370, 88, 90, '#C98A55', 8);
      const U = k.person(ux, uy - 152, 330, { view: 'front', pose: 'sit', seat: .28, look: { skin: '#E8B594', hair: '#8A6A4A', style: 'short', top: 'tee', topC: '#F3EFE4', bot: 'shorts', botC: '#3E6B8A', shoe: '#F3EFE4', hat: 'cap', hatC: '#C9503F' }, eyes: aw > .5 && t < 51.5 ? k.blink(t) : 0, tilt: k.lerp(.55 + .05 * k.osc(t, 5), 0, aw) + .5 * k.seg(t, 52, 54), mouth: arm > .3 ? 'o' : 0, hands: [[k.lerp(.11, .31, arm), k.lerp(-.33, -.78, arm)], [-.11, -.33]] });
      // scoreboard stuck in the sand keeps the true time as the score
      k.line([[-98, F - 60], [-98, F - 130]], '#8A5B42', 12); k.box(-174, F - 206, 152, 80, '#8A4B33', 8); k.digits(-98, F - 166, 46, '#F6F1E2', { style: 'flip', card: deep });
      // net
      for (const [y, a] of [[F - 104, .8]]) { k.line([[0, F - 100], [0, F - 372]], '#8A5B42', 15); } 
      // the ball: falls, dents the sand, gets nudged, rolls under the net
      const nudge = 37.2, r = 44, dr = k.drop(t, 9.4, -760, F + 22 - r + 12, { bounce: .06 }), roll = k.seg(t, nudge, nudge + 4.6, 'out'), bx = -96 + 196 * roll, by = dr.y - 8 * k.sin(k.min(1, roll * 5) * k.PI) , land = dr.land;
      const seen = t > 9.4, u0 = k.clamp((t - 9.2) / (land - 9.2)); if (t > 9) k.oval(bx + 4, F + 26, k.lerp(110, 52, u0), k.lerp(20, 12, u0), 0, k.a('#6B4A24', .15 + .3 * u0)); if (roll > 0) k.line([[-96, F + 27], [bx, F + 27]], k.a(sd, .5), 16);
      const ball = () => k.at(bx, by, roll * 196 / r, 1, () => { k.circle(0, 0, r, '#F6F1E2'); k.clip(c => c.arc(0, 0, r, 0, k.TAU), () => { k.blob([[-50, -14], [-6, -34], [48, -50], [60, -20], [10, -6], [-44, 16]], pop); k.blob([[-20, 60], [0, 14], [40, -4], [60, 30], [20, 60]], '#3E7F8E'); k.line([[-44, 16], [0, 14], [10, -6]], k.a(deep, .4), 3); }); });
      // net mesh hangs in front of the far side
      k.range(15, i => k.line([[-8 + i * 0, F - 366 + i * 10], [8, F - 362 + i * 10]], pale, 2)); 
      const P = [
        { x: -400, h: 520, f: 1, v: 39.4, look: { skin: '#B9764E', hair: '#2A1E22', style: 'afro', top: 'tee', topC: '#F0C75A', bot: 'shorts', botC: '#8E78BD', shoe: '#B9764E' } },
        { x: -215, h: 462, f: 1, look: { skin: '#E8B594', hair: '#B5482A', style: 'pony', top: 'tee', topC: '#5FA39A', bot: 'shorts', botC: '#3E4A6B', shoe: '#E8B594' } },
        { x: 200, h: 545, f: -1, look: { skin: '#D79A76', hair: '#5A3A2A', style: 'short', top: 'none', topC: '#D79A76', bot: 'shorts', botC: '#C9503F', shoe: '#D79A76', bulk: 1.5, belly: .6, glasses: 1 } },
        { x: 450, h: 480, f: -1, look: { skin: '#8A5A3E', hair: '#1E1A26', style: 'braids', top: 'tee', topC: '#E98C94', bot: 'shorts', botC: '#F3EFE4', shoe: '#8A5A3E' } }];
      // votes: foot goes up and stays up, one after another; the red-haired one has the toe
      const vote = [23.4, 31.2, 26, 28.4], fall = [47.6, 46.6, 48.6, 49.8];
      [0, 3, 1, 2].forEach(i => { const q = P[i], F = 300 + (i % 3 ? 34 : -44) + (i % 3 ? 34 : -52) * k.seg(t, fall[i], fall[i] + .95, 'in2');
        const up = k.anti(t, vote[i], vote[i] + 1) * (1 - k.anti(t, i === 1 ? 35 : 41.5 + i * .3, i === 1 ? 36 : 42.6 + i * .3)), toe = i === 1 ? k.keys(t, [[35.6, 0], [36.9, .8, 'soft'], [37.15, 1, 'in2'], [38.4, 1], [39.6, 0]]) : 0, fl = k.seg(t, fall[i], fall[i] + .95, 'in2'), lie = fl - .05 * k.settle(t, fall[i] + .95, 1, 2, 5) * (t > fall[i] + .95 ? 1 : 0);
        const see = i => k.seg(t, 9.7 + i * .05, land + .1), dn = k.seg(t, land - .35, land + .25 + i * .06), look = t < land ? -.42 * k.pulse(t, 7.6 + i * .3, land + .2, .7) : 0, tl = k.lerp(look, .24, dn) * (1 - k.pulse(t, 13.5 + i * .5, 21, 1) * .9) - .05 * lie, droop = .02 * k.osc(t, 4 + i * .6);
        k.oval(q.x, F + 5, k.lerp(74, q.h * .46, lie), k.lerp(12, 16, lie), 0, k.a('#6B4A24', .32));
        const near = [.045 + .1 * up + .255 * toe, -.1 * up - .02 * toe], bh = i % 2 ? [[.03, -.42 + droop], [-.05, -.42]] : [[.09, -.5 + droop], [-.02, -.42]];
        k.at(q.x + q.f * [120, -30, -30, 130][i] * lie, F + 2 - 26 * lie, -q.f * lie * k.PI / 2, 1, () => k.person(q.f * 30 * lie * 0, 0, q.h, { look: q.look, face: q.f, feet: [near, [-.03, 0]], pitch: [-.35 * up - .45 * toe, 0], lean: -.05 * up - .06 * toe + .07 * (1 - lie) * k.pulse(t, 0, 9, 1) + .02 * k.osc(t, 5 + i), tilt: tl, hands: lie > .6 ? [[k.lerp(.06, .02, lie), -.99], [-.1, -.98]] : [k.lerp(bh[0], [.2, -.62], fl * 1.4 > 1 ? 1 : fl * 1.4), k.lerp(bh[1], [-.16, -.7], k.min(1, fl * 1.4))], grip: [.3, .3], eyes: lie > .9 ? 0 : t < 7 ? .45 : k.blink(t, i), mouth: lie > .9 ? .8 : t > 9.7 && t < land + 1.2 ? 'o' : i === 1 && toe > 0 ? .4 : -.15, brow: up * .6, gaze: [1, t > land && t < 13.5 ? .9 : t > 36 ? .7 : -.1] }));
        if (i === 1 && seen) ball();
        k.range(3, j => { const T = 3.2, u = k.loop(t, T, j / 3 + i * .2), h = q.h; if (lie < .1) k.oval(q.x + q.f * (h * .02 + j * 5) - 4, F - h * .93 + 90 * u, 3.4, 5.5, 0, k.a('#FFFFFF', .8 * k.sin(u * k.PI))); });
        if (lie >= .98) k.range(5, j => { const u = k.clamp((t - fall[i] - .95) / .8); if (u < 1) k.circle(q.x - q.f * (60 + j * 90), F - 10 - 46 * k.sin(u * k.PI), 7 * (1 - u), k.a(sand, .9)); });
      });
      k.line([[0, F + 92], [0, F - 250]], '#A46A3E', 17); k.line([[0, F - 250], [0, F - 330]], '#A46A3E', 17);
      const nt = [[-10, F - 372, 1], [10, F - 372, 1], [16, F - 214], [10, F - 206, 1], [-10, F - 206, 1]]; k.blob(nt, pale); k.range(7, i => k.line([[-12, F - 356 + i * 22], [13, F - 348 + i * 22]], k.a(deep, .45), 2.6)); k.range(7, i => k.line([[13, F - 356 + i * 22], [-12, F - 348 + i * 22]], k.a(deep, .45), 2.6)); k.box(-14, F - 382, 28, 18, '#C9503F', 5);
    });
    k.vignette(deep, .14);
  },
};
