export default {
  uk: 'Небо позичили асфальту, поки не висохне',
  en: 'The sky is on loan to the pavement until it dries',
  draw(g, t, k) { // macro: one puddle, a whole city upside down
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, jump = 23, hit = k.max(0, t - jump), calm = t < jump ? .12 : .12 + 3.2 * k.E.out(k.clamp(hit * 5)) * k.sin(1) * Math.exp(-hit * .16);
    const road = k.mix(mid, deep, .5); k.bg(road); g.fillStyle = k.speck(k.a(soft, .3), .12); g.fillRect(k.L, k.T, k.W, k.H); g.fillStyle = k.speck(k.a(deep, .55), .2); g.fillRect(k.L, k.T, k.W, k.H);
    k.poly([[k.L, 330], [k.R, 250], [k.R, 300], [k.L, 384]], k.a(pale, .5)); k.poly([[k.L, 330], [k.R, 250], [k.R, 300], [k.L, 384]], k.speck(road, .35));
    const sx = k.tall ? .72 : 1.1, pud = [[-700, 40], [-520, -170], [-180, -240], [150, -215], [420, -250], [690, -90], [720, 110], [430, 235], [90, 215], [-230, 275], [-560, 210]].map(([x, y]) => [x * sx, y * (k.tall ? 1.5 : 1)]);
    k.blob(pud.map(([x, y]) => [x * 1.03, y * 1.05 + 5]), k.dark(road, .35)); k.blob(pud, bg2);
    k.clip(pud, () => {
      k.layer(() => {
        k.bg(k.mix(bg2, pale, .7), bg2, bg); k.circle(-300, 190, 60, pale); k.glow(-300, 190, 330, glow, .8);
        k.cloud(-420 + t * 5, 60, 330, pale, k.mix(soft, bg, .5)); k.cloud(330 + t * 8, 130, 420, pale, k.mix(soft, bg, .5));
        k.at(0, 0, 0, [1, -1], () => { // the upside-down street
          const f = (x, w, h, c, n) => { k.box(x, 235 - h * .2, w, h, c); for (let a = 0; a < n; a++) for (let b = 0; b < 4; b++) k.box(x + 22 + a * (w - 24) / n, 262 - h * .2 + b * 74, 34, 46, k.mix(c, k.rand(a * 7 + b + x) > .6 ? glow : deep, .45), 3); };
          f(-860, 230, 480, k.mix(mid, bg, .25), 3); f(-640, 190, 330, k.mix(mid, pop, .2), 3); f(470, 210, 420, k.mix(mid, bg, .15), 3); f(690, 260, 560, k.mix(mid, deep, .15), 4);
          k.line([[-900, 130], [0, 90], [900, 140]], deep, 3); k.line([[-900, 100], [0, 66], [900, 108]], deep, 2.4); k.range(4, i => { const x = -90 + i * 46, fly = k.seg(t, jump + i * .07, jump + 3.5 + i * .2, 'in2'); k.bird(x + fly * (500 + i * 90), 66 - fly * (300 + 50 * i) , 42, { pose: fly > 0 ? 'fly' : 'perch', color: deep, flap: t * 4 + i * .3 }); });
        });
        const see = k.seg(t, 40, 47); if (see > 0) k.at(120, -480 + 560 * see, 0, [1, -1], () => k.face(0, 0, 112, { look: { ...k.cast.solia, style: 'bob', hat: 'hood', hatC: '#F4C21F' }, view: 'front', turn: .25 * k.osc(t, 8), mouth: t > 48 ? 'open' : .7, gaze: [.1, .3], brow: .5 })); // Solia finds herself
        k.alpha(1 - see, () => k.at(0, 0, 0, [1, -1], () => { const y = k.keys(t, [[11, 700], [15, 330], [21, 330], [22.2, 210, 'out2'], [23, 330, 'in2']]); for (const s of [-1, 1]) { k.box(s * 62 - 34, y - 60, 68, 110, '#D93A3A', 22); k.box(s * 62 - 30, y + 20, 60, 500, '#35507A'); } }));
      }, { ripple: { amp: 5 + 24 * k.min(1, calm), len: 150, speed: .9, y: k.T - 900 } });
      k.range(7, i => { const u = (hit - i * .55) / 5; if (t > jump && u > 0 && u < 1) for (const s of [-1, 1]) k.oval(s * 62, 20, 60 + 760 * u, (60 + 760 * u) * .36, 0, null, k.a(pale, .6 * (1 - u)), 6 * (1 - u) + 1); });
      k.range(5, i => { const T = 5.5 + i, u = k.loop(t, T, k.rand(i)), n = k.floor(t / T + k.rand(i)); k.oval(k.lerp(-430, 430, k.rand(i + n * 9)), k.lerp(-130, 160, k.rand(i + n * 5 + 2)), 110 * u, 40 * u, 0, null, k.a(pale, .5 * (1 - u)), 3); });
    }, true);
    // the real boots, coming from above
    const by = k.keys(t, [[11, k.tall ? -1500 : -900], [15, -190], [21, -190], [22.2, -330, 'out2'], [23, 0, 'in2']]), out = k.seg(t, 36, 41);
    if (t > 10.5) for (const s of [-1, 1]) { const y = by - out * (k.tall ? 1500 : 900) + (t > 21 && t < 23 ? 0 : 0), x = s * 62 + s * 10 * k.seg(t, 22, 23); k.box(x - 33, y - 1700, 66, 1560, '#35507A'); k.box(x - 42, y - 176, 84, 176, '#D93A3A', [10, 10, 30, 30]); k.box(x - 42, y - 176, 84, 176, k.grain('#8E1F2E', x + 10, y - 150, x - 60, y), [10, 10, 30, 30]); k.box(x - 45, y - 186, 90, 24, '#F0665E', 10); k.oval(x + 14, y - 96, 8, 34, .1, k.a(pale, .4)); }
    k.range(38, i => { if (hit <= 0 || hit > 2.2) return; const a = -k.PI * (.08 + .84 * k.rand(i)), v = 520 + 760 * k.rand(i + 50), x = k.cos(a) * v * hit * 1.15, y = 10 + k.sin(a) * v * hit + 1150 * hit * hit * (.7 + .4 * k.rand(i + 9)); if (y < 170 + 90 * k.rand(i + 3)) k.oval(x, y, 7 + 12 * k.rand(i + 80), 6 + 9 * k.rand(i + 80), a, i % 3 ? pale : bg2); });
  },
};
