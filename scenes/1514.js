export default {
  uk: 'Качки сьогодні їдуть без заторів',
  en: 'No traffic for the ducks today',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = 210, d = k.spline(t, [[0, 0], [10, 700], [20, 1500], [27, 1800], [32, 1850], [38, 2250], [50, 3500], [60, 4600]]);
    k.bg(k.mix(deep, bg, .5), bg, k.mix(bg2, soft, .3)); const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
    strip(.2, 210, (x, r, i) => { const h = 330 + 260 * r, c = k.mix(bg, mid, .4 + .2 * (i % 2)); k.box(x, W - h, 214, h, c); for (let a = 0; a < 3; a++) for (let b = 0; b < 5; b++) k.box(x + 26 + a * 60, W - h + 30 + b * 76, 32, 46, k.rand(i * 11 + a * 5 + b) > .7 ? glow : k.mix(c, deep, .35), 3); });
    k.box(k.L, W - 70, k.W, 80, k.mix(mid, deep, .3));
    k.at(0, k.tall ? 0 : -46, 0, k.tall ? 1 : 1.2, () => {
    const scene = () => {
      strip(.75, 470, (x, r, i) => { // stuck cars up to the axle
        const c = ['#8A3F52', '#2F7F86', k.mix(soft, mid, .3), '#5E6E9A', '#C98B4B'][((i % 5) + 5) % 5], j = 3 * k.osc(t, .19 + .02 * r) * .5, hk = k.pulse(k.loop(t, 9, r) * 9, 1, 2.4, .2), van = i % 3 === 0; k.at(x + 30, W + 14 + j, 0, 1, () => { const b = van ? [[0, 0, 1], [0, -190], [30, -206], [250, -206], [330, -110], [372, -86], [376, 0, 1]] : [[0, 0, 1], [2, -84], [70, -96], [120, -164], [250, -164], [306, -96], [378, -78], [382, 0, 1]]; k.blob(b, c); k.blob(b, k.grain(k.dark(c, .5), 180, -120, 200, 20)); const w = van ? [[190, -184], [246, -184], [306, -110], [190, -110]] : [[128, -150], [240, -150], [286, -98], [92, -98]]; k.poly(w, k.mix(glow, pale, .3)); k.clip(w, () => k.person(van ? 236 : 210, 40, 230, { look: { skin: ['#D9A27C', '#8A5A3E', '#F0C3A3'][((i % 3) + 3) % 3], hair: '#2A1D1A', style: i % 2 ? 'bob' : 'short', topC: deep }, face: hk > .5 ? 1 : 1, amb: .2, mouth: hk > .5 ? 'open' : -.6, tilt: hk * .2 })); k.circle(372, -52, 13, glow); k.glow(384, -52, 110, glow, .5); k.box(-4, -62, 12, 26, '#F0535A', 4); k.glow(0, -50, 90, '#F0535A', .55); k.steam(-10, -14, { h: 60, w: 26, alpha: .3, color: soft }); }); });
    }; scene();
    // water over the road
    const wy = (x, a = 5) => W + a * k.sin(x / 70 + t * 1.6) + a * .5 * k.sin(x / 31 - t * 2.3), wp = [[k.L - 10, k.B + 10]]; for (let x = k.L - 10; x <= k.R + 30; x += 22) wp.push([x, wy(x)]); wp.push([k.R + 30, k.B + 10]); k.reflect(W, scene, { alpha: .32, amp: 10, len: 46 }); k.poly(wp, k.a(k.mix(mid, bg, .35), .72)); k.poly(wp, k.grain(k.a(deep, .75), 0, W + 40, 20, 620)); k.line(wp.slice(1, -1), k.a(pale, .5), 4);
    k.splash(W + 24, k.B, { n: 46, r: 26, alpha: .55 }); strip(1, 760, (x, r) => { k.line([[x, W + 70], [x + 180, W + 70]], k.a(pale, .16), 12); });
    // a rubbish bin and a traffic cone float by
    strip(1.05, 2300, x => k.at(x + 900, wy(x + 900) + 52, .3 * k.osc(t, 2.7), 1, () => { k.poly([[-36, 0], [-9, -92], [9, -92], [36, 0]], '#C4455A'); k.poly([[-26, -32], [-19, -58], [19, -58], [26, -32]], pale); }));
    // family
    const duck = (x, y, s, o) => { const b = 5 * k.sin(t * 2.6 + o.i * 1.3), yy = y + b; k.at(x, yy, .05 * k.sin(t * 2.6 + o.i * 1.3 + 1), [s * (o.face || 1), s], () => {
      const c = o.c, pd = k.sin(t * 9 + o.i); k.range(3, i => k.line([[-90 - i * 40, 26 + i * 9], [-150 - i * 60, 38 + i * 15]], k.a(pale, .5 - i * .13), 5)); k.tube([[-10, 20], [-34 + 14 * pd, 52]], [12, 16], k.a('#E0903C', .7)); const q = [[-104, -40, 1], [-84, 8], [-20, 34], [62, 26], [92, -10], [70, -44], [10, -46], [-60, -26]]; k.blob(q, c); k.blob(q, k.grain(k.dark(c, .42), 0, -40, -10, 40)); k.blob([[44, -30], [10, -44], [-66, -28, 1], [-20, 12], [30, 6]], k.dark(c, .16)); if (o.mom) k.poly([[-30, 0], [-2, -4], [-12, 8], [-34, 10]], '#3F6FA8'); const nx = 80 + (o.nk || 0) * 14, ny = -112 + 8 * k.abs(pd) * .4; k.tube([[56, -24], [74, -70], [nx, ny + 8]], [54, 34, 36], o.h || c); if (o.mom) k.tube([[62, -62], [86, -58]], 9, pale); k.at(nx, ny, (o.tilt || 0), 1, () => { k.circle(2, -4, 27, o.h || c); k.blob([[20, -10, 1], [58, -4], [62, 6], [22, 10, 1]], '#E0A23C'); if (o.q) k.poly([[22, 8], [54, 14], [24, 18]], '#B8792A'); k.circle(10, -10, 4.6, '#17131a'); k.circle(11.5, -11.5, 1.5, '#FFFFFF'); }); }); };
    const S = k.tall ? .8 : 1, honk = k.pulse(t, 26.5, 33, .8), back = k.pulse(t, 40, 47, 1.4);
    k.at(0, k.tall ? 40 : 0, 0, S, () => { k.range(5, i => { const lag = i === 4 ? 1 : 0, x = 68 - i * 122 - lag * k.keys(t, [[0, 0], [12, 0], [20, 260], [27, 330], [33, 330], [42, 0]]) + 10 * k.wob(t, i, .5); duck(x, W + 130 + (i % 2) * 16, .52, { i: i + 1, c: '#E8D27A', h: '#E8D27A', q: lag && t > 20 && t < 40 && k.sin(t * 12) > 0, tilt: -.12 * honk }); }); duck(270 + 16 * k.wob(t, 7, .4), W + 118, 1.15, { i: 0, mom: 1, c: '#A98A6A', h: '#7E6248', face: honk > .5 ? 1 : 1, tilt: -.25 * honk - .2 * back, q: honk > .4 && k.sin(t * 9) > 0, nk: -honk * 2.5 }); });
    });
    k.rain({ n: 180, alpha: .45, slant: .2 }); if (k.tall) { // what a phone sees above and below
      k.range(5, i => { const x = -500 + i * 230; k.poly([[x, 480], [x + 110, 480], [x + 110 + (x + 55) * .5, 760], [x + (x + 55) * .5 - 40, 760]], k.a(pale, .2)); }); for (const [x, y, w] of [[-230, 900, 260], [270, 1000, 220], [330, 840, 120]]) { k.oval(x, y, w, w * .2, 0, k.a(soft, .3)); k.oval(x - w * .2, y - w * .04, w * .55, w * .08, 0, k.a(pale, .25)); } k.splash(800, 1060, { n: 22, r: 70 });
    }
    k.vignette(deep, .45);
  },
};
