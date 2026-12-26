export default {
  uk: 'Карусель увімкнули, не спитавши пасажирки',
  en: 'Nobody asked the passenger before starting the ride',
  draw(g, t, k) { // a fly sits on a fan blade; the camera sits with her, so it is the room that spins
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, th = k.spline(t, [[0, 0], [9.5, 0], [13, -.35], [17, -3.2], [22, -14], [30, -36], [36, -50], [41, -58.5], [46, -62.2], [50, -62.83], [60, -62.83]]), v = k.abs(k.spline(t + .05, [[9.5, 0], [22, 2.2], [28, 2.9], [34, 2.6], [41, 1], [49, 0]])), fast = k.clamp(v / 2.6);
    k.bg(bg); const D = 1500; k.at(0, 0, 0, k.tall ? .84 : 1, () => {
    k.at(0, 0, th, 1, () => { // the room
      k.box(-D, -D, D * 2, D * 2, k.mix(bg, soft, .4)); k.range(16, i => k.box(-D + i * 190, -D, 80, D * 2, k.a(k.mix(bg, mid, .3), .4)));
      k.box(-880, -620, 480, 640, pale, 12); k.box(-850, -590, 420, 580, k.mix('#8FD0C8', bg2, .4)); k.box(-850, -240, 420, 230, k.mix('#5FB0AC', bg2, .2)); k.line([[-640, -590], [-640, -10]], pale, 18); for (const s of [0, 1]) k.blob([[-900 + s * 330, -650], [-740 + s * 330, -650], [-770 + s * 330 + 20 * k.osc(t, 5), 60], [-920 + s * 330, 70]], k.a('#E98C94', .85));
      k.box(480, -560, 300, 380, '#8A4B33', 6); k.box(504, -536, 252, 332, k.mix(pop, bg2, .5)); k.blob([[510, -210, 1], [600, -400], [690, -300], [752, -210, 1]], '#6E9A5B'); k.circle(690, -460, 32, glow);
      k.box(-D, 520, D * 2, D, k.mix(mid, bg, .25)); k.range(18, i => k.line([[-D + i * 170, 520], [-D + i * 170, D * 1.5]], k.a(deep, .25), 5)); k.box(-D, 505, D * 2, 24, pale);
      k.box(300, 300, 520, 230, '#D9586A', 40); k.box(260, 390, 90, 160, '#C44A5E', 30); k.box(770, 390, 90, 160, '#C44A5E', 30); k.clock(200, -760, 90, {}); k.line([[0, 230], [0, 900]], k.mix(deep, pop, .3), 70);
      // streamers tied to the cage: they show the wind
      k.range(5, i => { const a = -1.2 + i * .6, x = k.sin(a) * 470, y = 470 * k.cos(a) * .2 + 330, lift = fast; k.tube(Array.from({ length: 9 }, (_, j) => [x + (j * 26) * lift * (a >= 0 ? 1 : -1) + 14 * lift * k.sin(t * 15 + j), y + j * 25 * (1 - lift * .8) + 16 * lift * k.sin(t * 17 + j * .9 + i)]), [18, 16, 6], i % 2 ? pop : '#F0C419'); });
      for (const r of [500, 420, 330, 240, 150]) k.circle(0, 0, r, null, k.mix(deep, pop, .35), r === 500 ? 20 : 5); k.range(18, i => { const a = i / 18 * k.TAU; k.line([[k.cos(a) * 90, k.sin(a) * 90], [k.cos(a) * 500, k.sin(a) * 500]], k.mix(deep, pop, .35), 5); });
    });
    if (fast > .1) k.range(12, i => { const a = i * 1.7, r = 560 + 34 * i; g.beginPath(); g.arc(0, 0, r, a, a + .8); g.strokeStyle = k.a(pale, .35 * fast); g.lineWidth = 12; g.stroke(); });
    k.circle(0, 0, 505, k.a(pale, .16));
    const bl = [[20, -70], [210, -205], [400, -150], [452, 30], [330, 150], [120, 120], [30, 60]]; for (const i of [1, 2, 0]) k.at(0, 0, i * k.TAU / 3 + .05, 1, () => { k.at(16, 24, 0, 1, () => k.blob(bl, k.a(deep, .18))); k.blob(bl, k.mix(pop, pale, i ? .35 : .18)); k.blob(bl, k.grain(k.a(k.mix(pop, deep, .5), .85), 200, -80, 260, 190)); k.line([[60, -40], [220, -150], [380, -112]], k.a(pale, .6), 9); });
    k.circle(0, 0, 92, k.mix(deep, pop, .3)); k.circle(0, 0, 92, k.grain(deep, -20, -30, 50, 90)); k.circle(-18, -22, 34, k.a(pale, .22));
    // the passenger
    const dizzy = k.seg(t, 46, 48), walk = k.keys(t, [[2, 0], [7, 1], [50, 1], [54, 1.6], [57, 2]]), fx = 290 - 40 * k.cos(walk * 1.6) + 30, fy = 10 - 30 * k.sin(walk * 3) + dizzy * 16 * k.sin(t * 3.4), rot = -.5 + walk * .35 + .5 * dizzy * k.sin(t * 2.1) + .02 * fast * k.sin(t * 50), sc = 1.18, d = walk * 200 + dizzy * t * 30;
    k.at(fx, fy, rot, sc, () => {
      k.oval(12, 22, 104, 46, 0, k.a(deep, .3)); const c = k.mix(deep, '#3B4A6B', .35), cl = fast * 10;
      k.range(3, i => { for (const s of [-1, 1]) { const st = 10 * k.sin(d * .14 + i * 2 + (s > 0 ? 3 : 0)), bx = 26 - i * 28, ex = bx + [58, 0, -58][i] + st; k.line([[bx, s * 16], [bx + [26, 0, -30][i] + st * .5, s * (62 - cl)], [ex, s * (92 - cl * 1.5)]], deep, 8); } });
      k.oval(-44, 0, 62, 38, 0, k.mix(c, pop, .35)); k.range(4, i => k.line([[-88 + i * 22, -24], [-82 + i * 22, 24]], k.a(deep, .7), 6)); k.oval(22, 0, 38, 34, 0, c); k.oval(22, 0, 38, 34, 0, k.grain(deep, 10, -20, 30, 40));
      const buzz = k.pulse(t, 53, 58, .5) * .25 * k.sin(t * 60), sp = .28 + .16 * (1 - fast) + buzz; for (const s of [-1, 1]) k.at(20, s * 14, s * -sp + k.PI, 1, () => { const w = [[0, 0, 1], [60, -26 * s - 8], [140, -10], [148, 16], [70, 26]]; k.blob(w, k.a(pale, .62), k.a(deep, .5), 3); k.line([[10, 0], [80, 2], [136, 6]], k.a(deep, .4), 2.5); });
      const ey = dizzy > .5 ? 1 : 0; k.oval(68, 0, 24, 30, 0, deep); for (const s of [-1, 1]) { k.oval(74, s * 21, 21, 19, s * .4, '#C4455A'); k.oval(74, s * 21, 21, 19, s * .4, k.grain('#6E1F2E', 74, s * 21 - 10, 84, s * 21 + 20)); const a = ey ? t * 5 * s : 0; if (ey) k.line(Array.from({ length: 14 }, (_, j) => [74 + k.cos(a + j * .7) * (1 + j), s * 21 + k.sin(a + j * .7) * (1 + j)]), pale, 2.6); else { const w = 5 + 4 * fast; k.circle(78, s * 21, w, pale); k.circle(80, s * 21, w * .5, deep); } }
      const rub = k.pulse(t, 1, 9, .5) * k.sin(t * 14) * 6; for (const s of [-1, 1]) k.line([[80, s * 12], [104, s * 14 + rub], [118, s * 3 - rub]], deep, 6);
    });
    });
  },
};
