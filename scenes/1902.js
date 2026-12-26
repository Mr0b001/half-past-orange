export default {
  uk: 'Спагеті здаються по одному',
  en: 'Spaghetti surrenders one strand at a time',
  draw(g, t, k) { if (k.tall) k = Object.assign(Object.create(k), { L: k.L / .86, R: k.R / .86, T: k.T / .86, B: k.B / .86, W: k.W / .86, H: k.H / .86 }); k.at(0, k.tall ? 60 : 0, 0, k.tall ? .93 : 1, () => {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = -20, RX = 390, RY = 96;
    k.box(k.L, k.T, k.W, k.H, k.lin(0, k.T, 0, k.B, k.mix(bg, mid, .25), bg)); k.range(22, i => k.range(15, j => k.box(-1200 + i * 112 + (j % 2) * 56, -1336 + j * 118, 106, 112, k.a(k.mix(bg, bg2, k.rand(i * 9 + j)), .5), 6)));
    k.box(k.L, 402, k.W, k.B, k.mix(deep, mid, .25)); k.box(k.L, 394, k.W, 16, k.mix(mid, soft, .3)); k.box(k.L, 452, k.W, 6, k.a(mid, .5)); k.range(5, i => { const x = -400 + i * 200; k.circle(x, 520, 34, k.dark(deep, .25)); k.circle(x, 514, 34, k.mix(mid, soft, .3)); k.circle(x, 514, 34, k.grain(k.a(deep, .7), x, 505, x + 30, 555)); k.at(x, 514, i === 2 ? -.8 : 0, 1, () => k.box(-4, -32, 8, 24, pale, 3)); }); k.oval(0, 400, 330, 15, 0, k.dark(deep, .2)); for (const s of [-1, 1]) { k.box(s * 330 - 12, 362, 24, 42, deep, 6); k.box(s * 120 - 9, 366, 18, 38, deep, 5); }
    // flame and burner
     k.glow(0, 370, 460, '#6FD0E6', .3);
    k.steam(-160, Y - 20, { h: 420, w: 60, alpha: .3 }); k.steam(200, Y - 10, { h: 360, w: 50, alpha: .26, speed: 1.3 });
    // pot: back rim, water
    const metal = k.mix(pop, soft, .12); k.oval(0, Y, RX + 14, RY + 12, 0, k.dark(metal, .3)); k.oval(0, Y, RX, RY, 0, k.dark(metal, .5)); k.clip(c => c.ellipse(0, Y, RX, RY, 0, 0, k.TAU), () => { k.oval(0, Y + 34, RX, RY, 0, k.mix(soft, glow, .3)); k.range(26, i => { const u = k.loop(t, .8 + k.rand(i) * .9, k.rand(i + 50)); k.circle(-350 + 700 * k.rand(i + 9), Y + 0 + 100 * k.rand(i + 70), 6 + 22 * u, k.a(pale, .75 * (1 - u)), k.a(pale, .5 * (1 - u)), 3); }); });
    // the strands
    const N = 34, wheat = k.mix('#F2C667', bg2, .1);
    const strand = (i, hero) => { const u0 = hero ? .54 : (i * 7 % N) / N, a = (u0 - .5) * 1.7, bx = 40 + a * 90, by = Y + 44 + 20 * k.cos(i * 2.1), T = hero ? 44 : 5 + 32 * k.rand(i + 3), s = k.seg(t, T, T + (hero ? 6 : 7), 'soft'), L = (hero ? 500 : 420 + 70 * k.rand(i + 11)) * (1 - .84 * s), drop = s * (1 - s) * 4, dir = a > 0 ? 1 : -1, w = hero ? 13 : 10;
      const jig = (.6 + s) * 5 * k.wob(t, i, 2.2), pts = k.range.length ? [0, .25, .5, .75, 1].map(v => { const bend = v * v * (s * 1.25), A = a * .95 + dir * bend; return [bx + k.sin(A) * L * v + jig * v, by - k.cos(A) * L * v + drop * 46 * v * v]; }) : 0; const slump = pts.map(([x, y], j) => { const over = k.max(0, k.abs(x) - RX + 30); return [x, k.min(y, by + 14 + over * .8)]; });
      const c = hero ? k.mix(wheat, pale, .3) : k.mix(wheat, k.dark(wheat, .25), k.rand(i + 20)); k.tube(slump, w, c); };
    for (let i = 0; i < N; i++) strand(i, false); strand(99, true);
    // softened loops swim on the surface
    k.clip(c => c.ellipse(0, Y, RX, RY, 0, 0, k.TAU), () => k.range(20, i => { const s = k.seg(t, 9 + i * 1.5, 14 + i * 1.5), x = -300 + 600 * k.rand(i + 200) + 14 * k.wob(t, i + 60, .8), y = Y + 38 + 46 * (k.rand(i + 230) - .3), q = 60 + 40 * k.rand(i); if (s) k.alpha(s, () => k.tube([[x - q, y + 8], [x - q * .4, y - 12 + 6 * k.osc(t, 2, i * .3)], [x + q * .3, y + 12], [x + q, y - 5 + 6 * k.osc(t, 2.4, i * .2)]], 10, i % 2 ? wheat : k.dark(wheat, .12))); }));
    // pot front
    const body = [[-RX - 14, Y, 1], [-RX - 6, Y + 60], [-RX + 20, 330], [-RX + 70, 362, 1], [RX - 70, 362, 1], [RX - 20, 330], [RX + 6, Y + 60], [RX + 14, Y, 1]]; const front = c => { g.beginPath(); g.moveTo(-RX - 14, Y); g.ellipse(0, Y, RX + 14, RY + 12, 0, k.PI, 0, true); g.lineTo(RX - 6, 320); g.quadraticCurveTo(RX - 14, 364, RX - 70, 364); g.lineTo(-RX + 70, 364); g.quadraticCurveTo(-RX + 14, 364, -RX + 6, 320); g.closePath(); g.fillStyle = c; g.fill(); };
    front(metal); front(k.grain(k.dark(metal, .4), 40, 120, 470, 330)); g.beginPath(); g.ellipse(0, Y, RX + 4, RY + 2, 0, k.PI, 0, true); g.strokeStyle = k.mix(metal, pale, .6); g.lineWidth = 16; g.stroke(); k.oval(-250, 210, 24, 90, .12, k.a(pale, .35));
    for (const s of [-1, 1]) k.tube([[s * (RX + 2), 110], [s * (RX + 74), 104], [s * (RX + 78), 176], [s * (RX - 4), 172]], 26, deep);
    // the ring of flame licks the bottom of the pot
    k.range(23, i => { const u = (i - 11) / 11, x = u * 318, o = 1 - .35 * u * u, h = (40 + 13 * k.wob(t, i, 5)) * o, b = 398 + 8 * o - 8, l = u * 15 + 5 * k.wob(t, i + 40, 4); k.blob([[x - 12, b], [x - 9 + l * .3, b - h * .5], [x + l, b - h, 1], [x + 10 + l * .3, b - h * .45], [x + 12, b]], k.a('#6FD0E6', .8)); k.blob([[x - 5, b], [x + l * .4, b - h * .5, 1], [x + 5, b]], k.a(pale, .85)); });
    // wooden spoon loses patience, then relents
    const sp = k.keys(t, [[37, 0], [40, 1], [42, 1], [42.7, .93], [43.4, 1.33, 'in2'], [44.8, 1.05], [50.5, 1.02], [54.5, 0]]); if (sp > .01) k.at(k.lerp(820, 215, sp), k.lerp(-900, -345, sp), .62 + .05 * k.osc(t, 3.1) * sp, 1, () => { k.box(-15, -620, 30, 640, '#B47B4B', 14); k.oval(0, 60, 52, 78, 0, '#B47B4B'); k.oval(0, 60, 52, 78, 0, k.grain('#7C4A2C', -10, 20, 60, 130)); k.oval(-4, 64, 34, 56, 0, k.a('#8A5534', .55)); k.line([[-6, -20], [-6, -400]], k.a(pale, .35), 5); });
    }); k.vignette(k.P.deep, .4);
  },
};
