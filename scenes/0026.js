export default {
  uk: 'Лічильник вимкнув. Нехай ще поспить',
  en: 'He has stopped the meter. Let her sleep a bit more',
  pops: [21.5], // the meter goes dark, the clock lights up
  draw(g, t, k) { // taxi interior, from the dashboard back
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, seat = k.mix(bg2, '#5A2E3A', .35);
    k.bg(deep, bg); const run = k.spline(t, [[0, 0], [14, 5200], [17, 5700], [22, 5700], [28, 7000], [60, 19500]]);
    // rear window: the same street, for the third time
    k.box(-430, -330, 860, 330, k.mix(bg, mid, .3), 60); k.clip(c => c.roundRect(-414, -316, 828, 300, 50), () => {
      k.box(-420, -320, 840, 320, k.lin(0, -320, 0, 0, deep, k.mix(bg2, mid, .5))); k.moon(-60 + 160 * k.sin(run / 2600), -262, 20);
      k.range(16, i => { const z = k.frac(i / 16 + run / 9000), s = i % 2 ? 1 : -1, p = (1 - z) ** 2.2, x = s * (40 + 700 * p), h = 40 + 460 * p, w = 60 + 260 * p; const nearer = 1; void nearer; k.box(s > 0 ? x : x - w, -40 - h, w, h + 60 * p, k.mix(k.mix(bg2, mid, .45), bg, .25 + .5 * p)); k.range(4, j => k.box((s > 0 ? x : x - w) + w * (.15 + .42 * (j % 2)), -40 - h * (.86 - .4 * (j > 1)), w * .26, h * .2, k.rand(i * 5 + j) > .45 ? k.mix(glow, pop, .2) : k.dark(bg, .3))); });
      k.poly([[-26, -46], [26, -46], [420, 40], [-420, 40]], k.dark(bg, .25)); k.range(6, i => { const z = (1 - k.frac(i / 6 + run / 3000)) ** 2.4; k.poly([[-3 - 14 * z, -46 + 80 * z], [3 + 14 * z, -46 + 80 * z], [3 + 18 * z, -38 + 96 * z], [-3 - 18 * z, -38 + 96 * z]], k.a(soft, .6)); });
      k.range(8, i => { const z = (1 - k.frac(i / 8 + run / 4200)) ** 2.2, s = i % 2 ? 1 : -1, x = s * (34 + 560 * z), y = -70 - 260 * z; k.circle(x, y, 4 + 17 * z, glow); k.glow(x, y, 30 + 130 * z, glow, .55); });
    });
    // street lamps sweep across everything
    const sw = k.frac(run / 1050), lx = k.lerp(-700, 700, sw), on = 1;
    k.box(-620, 30, 1240, 620, seat, [120, 120, 0, 0]); k.box(-620, 30, 1240, 620, k.grain(k.a(deep, .8), 0, 100, 0, 620), [120, 120, 0, 0]); k.range(5, i => k.line([[-480 + i * 240, 60], [-500 + i * 250, 560]], k.a(deep, .4), 6)); for (const s of [-1, 1]) k.box(s * 280 - 90, -60, 180, 120, k.mix(seat, deep, .15), 40);
    // passenger: violinist? no, a nurse after two shifts: a girl with a cactus on her lap
    const nod = k.keys(t, [[0, 0], [5, .3], [6, .1], [10, .5], [11, .34], [16, .62], [16.8, .3], [60, .42]]), rock = .03 * k.sin(run / 130), px = 90 + 40 * nod;
    k.face(px, 60 + 60 * nod, 128, { look: { skin: '#F0C3A3', hair: '#6B3B2E', style: 'long', topC: '#D9A227', scarf: '#5AA5A0' }, view: 'front', turn: .25, tilt: .12 + .55 * nod + rock, eyes: k.keys(t, [[4, .8], [6, .2], [7, .5], [9.5, .05], [56, .05], [58, .05]]), mouth: -.02 + .36 * k.pulse(t, 30, 58, 2), brow: .05 + .15 * k.pulse(t, 30, 52, 2), amb: .3 });
    k.at(120, 470, rock, 1, () => { k.poly([[-70, -40], [70, -40], [52, 70], [-52, 70]], '#C9764A'); k.box(-80, -62, 160, 34, '#D98A5A', 6); k.blob([[-44, -60], [-54, -150], [0, -206], [54, -150], [44, -60]], '#4E8A5C'); k.blob([[-44, -60], [-54, -150], [0, -206], [54, -150], [44, -60]], k.grain('#1F4A3C', 0, -150, 60, -60)); k.range(16, i => { const x = -36 + (i % 4) * 24, y = -84 - k.floor(i / 4) * 30; k.line([[x - 5, y - 5], [x + 5, y + 5]], pale, 2.5); k.line([[x + 5, y - 5], [x - 5, y + 5]], pale, 2.5); }); k.circle(0, -210, 13, pop); }); for (const s of [-1, 1]) { const c = k.mix('#D9A227', k.ambC, .28), P = [[px + s * 128, s < 0 ? 372 : 330], [px + s * 206, 420], [px + s * 176, 540], [120 + s * 92, 500]], sk = k.mix('#F0C3A3', k.ambC, .24); k.tube(P, [96, 104, 90, 62], c); k.tube(P, [96, 104, 90, 62], k.grain(k.a(deep, .7), px + s * 120, 330, px + s * 210, 560)); k.line([[120 + s * 98, 470], [120 + s * 90, 526]], k.dark(c, .3), 9); k.oval(120 + s * 70, 494, 32, 27, 0, sk); k.range(4, i => k.tube([[120 + s * 66, 474 + i * 15], [120 + s * (38 + (i === 3 ? 7 : i === 0 ? 4 : 0)), 471 + i * 15]], [17, 15], i % 2 ? sk : k.dark(sk, .06))); k.tube([[120 + s * 76, 474], [120 + s * 58, 446]], [19, 15], sk); }
    k.blend('screen', () => { k.poly([[lx - 120, k.T], [lx + 60, k.T], [lx + 260, k.B], [lx - 60, k.B]], k.a(glow, .17 * on * k.sin(sw * k.PI))); });
    // front seat and the driver's shoulder
    k.box(-740, 60, 470, 700, k.mix(deep, bg, .5), [90, 90, 0, 0]); k.box(-590, -60, 190, 150, k.mix(deep, bg, .5), 44); const back = k.pulse(t, 18, 21.6, 1); void back;
    // mirror with his eyes: the real scene
    const look = k.keys(t, [[6, 0], [7, 1], [9, 1], [10, 0], [17.5, 0], [18.4, 1], [25, 1], [26, 0], [34, 0], [35, 1], [38, 1], [39, 0], [50, 0], [51, 1], [57, 1]]), warm = k.seg(t, 19, 23);
    k.line([[-60, k.T], [-60, -400]], deep, 22); k.at(-60, -370, -.03 + .003 * k.sin(run / 40), 1, () => { k.box(-300, -86, 600, 186, deep, 70); k.box(-284, -72, 568, 158, k.mix(bg2, mid, .35), 60); k.clip(c => c.roundRect(-284, -72, 568, 158, 60), () => { k.face(0, 24, 172, { look: { skin: '#B97A56', hair: '#8E8C90', style: 'short', stache: 1 }, view: 'front', turn: .12, bust: false, gaze: [look * .95, look * .7 - .1], eyes: k.blink(t, 4) * (1 - .35 * k.pulse(t, 21, 60, 2)), brow: .7 * k.pulse(t, 18, 22, .6), amb: .24 }); k.poly([[-284, -72], [-120, -72], [-220, 90], [-300, 90]], k.a('#fff', .08)); k.blend('screen', () => k.box(-284 + 700 * sw - 100, -80, 120, 180, k.a(glow, .3 * k.sin(sw * k.PI)))); }); });
    k.line([[-60, -270], [-60 + 10 * k.sin(run / 60), -190]], soft, 3); k.at(-60 + 10 * k.sin(run / 60), -190, .2 * k.sin(run / 60), 1, () => { k.poly([[0, 0], [-34, 60], [34, 60]], '#3E8E6A'); k.poly([[0, 26], [-42, 92], [42, 92]], '#3E8E6A'); k.circle(0, 0, 6, glow); });
    k.blob([[k.L - 20, 560, 1], [-300, 530], [300, 530], [k.R + 20, 560, 1], [k.R + 20, k.B + 20, 1], [k.L - 20, k.B + 20, 1]], k.mix(deep, bg, .55)); k.range(5, i => k.circle(-160 + i * 80, 640, 24, k.mix(deep, mid, .3)));
    if (k.tall) { k.line([[k.L - 20, 560], [-300, 530], [300, 530], [k.R + 20, 560]], k.mix(deep, mid, .55), 9); k.box(-250, 730, 500, 200, k.mix(deep, bg, .2), 26); k.range(9, i => k.line([[-215, 760 + i * 18], [215, 760 + i * 18]], k.mix(deep, mid, .3), 6)); }
    // meter
    const off = k.seg(t, 21.4, 21.6); k.box(-450, 330, 330, 210, deep, 18); k.box(-432, 348, 294, 96, k.mix(deep, bg, .6), 10); if (off < .5) k.text((7.4 + k.floor(t / 3) * .2).toFixed(2), -285, 402, 86, k.mix('#FF5C4B', deep, off), { weight: 800 }); else k.digits(-285, 396, 58, k.a('#5AD1C8', .8)); k.glow(-285, 396, 200, off < .5 ? '#FF5C4B' : '#5AD1C8', .3); k.range(3, i => k.circle(-400 + i * 50, 480, 13, i === 0 && off > .5 ? pop : k.mix(mid, deep, .3)));
    const hv = k.pulse(t, 19.6, 23.6, 1.6); if (hv > 0) k.hand(-560 + 30 * hv, 720 - 170 * hv, 190, { skin: '#B97A56', sleeve: '#5C6F8A', rot: -.55, pose: 'point', amb: .25 });
    k.vignette(deep, .7);
  },
};
