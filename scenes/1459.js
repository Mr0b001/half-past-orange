export default {
  uk: 'Горгулья тримала воду в роті заради трьох',
  en: 'The gargoyle held its mouthful for the sake of three',
  draw(g, t, k) { // cathedral ledge: a stone spout, a cat, and three kittens exactly under it
    const { bg, bg2, deep, mid, soft, glow, pale } = k.P, T = k.tall ? -120 : 0, stone = k.mix('#A9A596', mid, .32), dk = k.mix(stone, deep, .38), water = '#A9CBD0', FY = 330, NX = 150, HX = -330;
    k.bg(k.mix(k.mix(mid, bg, .3), deep, .25), bg, k.mix(bg2, soft, .3)); k.range(6, i => k.cloud(-900 + i * 360 + t * 4, -420 + (i % 2) * 70, 620, k.mix(mid, deep, .2), k.mix(deep, mid, .3)));
    // the city a long way down
    k.range(13, i => { const x = -1150 + i * 190, h = 120 + 150 * k.rand(i + 3), c = k.mix(['#C98F6A', '#A9B08A', '#9FB0A8'][i % 3], mid, .62); k.box(x, 300 - h, 186, h + 900, c); k.poly([[x - 6, 302 - h], [x + 93, 240 - h], [x + 192, 302 - h]], k.mix('#8A4F42', mid, .5)); k.range(4, j => k.box(x + 34 + (j % 2) * 76, 326 - h + k.floor(j / 2) * 84, 34, 48, k.rand(i * 5 + j) > .5 ? k.mix(glow, c, .25) : k.mix(deep, c, .45), 3)); });
    k.rain({ n: 130, alpha: .42, speed: 1900, slant: .1, len: 58 });
    // wall of the cathedral with a dry niche
    k.box(-1500, -1500, 1080, 3200, stone); k.box(-1500, -1500, 1080, 3200, k.grain(k.a(deep, .75), -520, 0, -900, 60)); k.range(15, j => { const y = -1200 + j * 170; k.line([[-1500, y], [-420, y]], k.a(deep, .22), 5); k.range(4, i => k.line([[-1340 + i * 290 + (j % 2) * 145, y], [-1340 + i * 290 + (j % 2) * 145, y + 170]], k.a(deep, .16), 5)); });
    k.box(-470, -1500, 80, 3200, k.mix(stone, pale, .16)); k.box(-470, -1500, 80, 3200, k.grain(k.a(deep, .6), -430, 0, -380, 0));
    // little chapel porch in front of the wall: dry inside
    const arch = (m, c) => { k.box(HX - 130 + m, 60, 260 - 2 * m, FY - 58, c); k.oval(HX, 60, 130 - m, 130 - m, 0, c); }; arch(-26, k.mix(stone, pale, .24)); arch(0, k.mix(deep, '#5A3E36', .4)); k.glow(HX, 180, 170, glow, .28); k.poly([[HX - 190, -52], [HX, -196], [HX + 190, -52], [HX + 160, -52], [HX, -150], [HX - 160, -52]], dk); 
    // straw in the porch, the ledge
    k.box(-1500, FY, 3000, 1500, k.mix(stone, pale, .1)); k.box(-1500, FY + 44, 3000, 1500, dk); k.box(-1500, FY + 44, 3000, 1500, k.grain(k.a(deep, .8), 0, FY + 40, 0, FY + 240)); k.box(-1500, FY, 3000, 9, k.mix(stone, pale, .5));
    k.range(9, i => { const x = -1000 + i * 250; k.clip(c => c.rect(x - 100, FY + 74, 200, 700), () => { k.oval(x, FY + 250, 88, 150, 0, k.mix(deep, dk, .35)); k.oval(x, FY + 262, 62, 122, 0, k.mix(dk, stone, .3)); k.circle(x, FY + 236, 30, k.mix(deep, dk, .35)); }); }); if (k.tall) { k.box(-1500, FY + 470, 3000, 60, k.mix(stone, pale, .1)); k.box(-1500, FY + 530, 3000, 900, dk); }
    k.range(7, i => { const x = -230 + i * 118; k.oval(x, FY + 22, 44, 7, 0, k.a(pale, .3)); });

    // timing: she carries them one by one
    const G = [9, 23.5, 38], D = 7.4, burst = 50.6, a = k.seg(t, burst, burst + .22, 'in2'), pour = a * (1 - k.seg(t, 56.2, 57.8)), press = k.clamp(k.keys(t, [[0, .1], [12, .32], [24, .55], [36, .76], [48, 1], [50.6, 1.06]])) * (1 - k.seg(t, 50.7, 57, 'out')), near = [15.6, 30.6, 44.6].reduce((s, q) => s + k.pulse(t, q, q + 2.6, .35), 0), tr = (2.2 * press + 4 * near) * k.sin(t * 37) * (1 - a);
    const FC = ['#C98F5A', '#8E8C90', '#3B3440'], look = c => ({ kind: 'cat', color: c }), kit = (x, y, i, o = {}) => k.beast(x, y, 68, { look: look(FC[i]), pose: 'sit', face: -1, wag: .6 * k.sin(t * 2 + i), ...o });
    // nest: a burst flowerpot saucer with straw
    k.shadow(NX, FY + 26, 150, 12); k.range(26, i => { const r = k.rand(i + 5), q = k.rand(i + 60), x = NX - 150 + i * 12; k.line([[x - 34, FY + 26 - 14 * r], [x + 6, FY + 12 - 16 * q], [x + 44, FY + 22 - 30 * r]], ['#D9B45A', '#B8923E', '#E9CC7E'][i % 3], 7); });
    // cat path: x and which kitten hangs from her mouth
    const home = HX + 34; let cx = home, dist = 0, mv = 0, dip = 0;
    G.forEach((s, i) => { if (t < s - 3.2) return; const from = i ? home - 30 : home, go = k.seg(t, s - 3.2, s, 'soft'), back = k.seg(t, s + 1.75, s + 5, 'soft'), far = NX - 262 + i * 86; cx = k.lerp(from, far, go) + (home - 30 - far) * back; dist = (far - from) * go + (far - home + 30) * back; mv = k.pulse(t, s - 3.2, s, .3) + k.pulse(t, s + 1.75, s + 5, .3); dip = k.pulse(t, s + .1, s + 1.1, .42) + k.pulse(t, s + 5.1, s + 6.1, .42); });
    const E1 = G[2] + 6.8, down = k.seg(t, E1 + .8, E1 + 1.6), fc = k.turn(t, G.flatMap(s => [[s + 1.2, -1], [s + 6.3, 1]]), 1, .5); if (t > E1) { cx = k.lerp(home - 30, HX - 20, k.seg(t, E1, E1 + .85)); mv = k.pulse(t, E1, E1 + .85, .3); dist = cx - home; }
    // kittens: under the spout, or safe
    k.shadow(cx, FY + 20, 84, 9); const cat = k.beast(cx, FY + 20 - 6 * down, 158, { look: { kind: 'cat', color: '#DDD2C2', patch: '#C98F5A' }, ...(t < G[0] - 3.2 ? { pose: 'sit', to: 'stand', u: k.seg(t, G[0] - 4, G[0] - 3.25) } : down > 0 ? { pose: 'stand', to: 'sit', u: down } : { pose: 'stand', to: 'walk', u: mv }), dist, face: fc, headY: .52 * dip, wag: .5 * k.sin(t * 1.6), eyes: k.lerp(k.blink(t, 1), .12, k.seg(t, 53, 54)), tilt: .22 * dip });
    const spot = i => NX - 92 + i * 86; G.forEach((s, i) => { const safeX = HX - 78 + i * 62; if (t < s + .5) { const worry = k.pulse(t, 17.4, 20, .3) * (i > 0); kit(spot(i), FY + 18, i, { tilt: -.25 * worry + .1 * k.osc(t, 3, i * .3), eyes: k.blink(t, i + 2) }); } else if (t >= s + 5.75) kit(safeX, FY + 12, i, { face: 1, eyes: k.lerp(k.blink(t, i + 4), .15, k.seg(t, 57, 57.4)), tilt: .08 * k.osc(t, 4, i * .4) * k.seg(t, s + 5.75, s + 6.2) }); else { const up = k.seg(t, s + .5, s + .95), dn = k.seg(t, s + 5.25, s + 5.75), hd = up * (1 - dn), [mx, my] = [cat.head[0] + fc * 28, cat.head[1] + 68], [x, y] = up < 1 ? k.arc([spot(i), FY + 18], [mx, my], up, 12) : k.arc([mx, my], [safeX, FY + 12], dn, 8); k.at(x, y - 52, .16 * k.sin(dist / 40) * hd * (.3 + .7 * mv), 1, () => k.beast(0, 52, k.lerp(68, 62, hd), { look: look(FC[i]), pose: 'sit', to: 'loaf', u: hd, face: up < 1 ? k.lerp(-1, fc, up) : k.lerp(fc, 1, dn), wag: .6 * k.sin(t * 2 + i) * (1 - hd), eyes: k.lerp(k.blink(t, i + 2), .3, hd), tilt: .1 * k.osc(t, 3, i * .3) * (1 - up) })); } });

    // the gargoyle
    k.at(0, T, 0, 1, () => {
      const hx = 96 + tr + 14 * press, hy = -190 + 10 * press + tr * .5 - 22 * a * (1 - k.seg(t, 51, 57)), sh = (p, w, c) => { k.tube(p, w, c); k.tube(p, w, k.grain(k.a(deep, .8), 0, -230, 30, -60)); };
      // gutter that never stops, and gulps travelling along the neck
      k.box(-1500, -372, 1100, 46, dk); k.box(-1500, -372, 1100, 12, k.mix(stone, pale, .4)); k.range(9, i => { const u = k.loop(t, .8, i / 9); k.line([[-900 + 480 * u, -374], [-860 + 480 * u, -377]], k.a(pale, .8), 6); });
      k.blob([[-440, -330], [-300, -470], [-170, -560, 1], [-190, -440], [-120, -470, 1], [-160, -370], [-90, -372, 1], [-200, -280]], k.dark(stone, .16)); for (const q of [[-170, -552], [-124, -464], [-94, -370]]) k.line([[-330, -330], q], k.a(deep, .35), 6);
      sh([[-470, -190], [-330, -240], [-180, -250], [hx - 120, hy - 20]], [250, 220, 176, 160], stone); k.tube([[-480, -318], [-330, -346], [-190, -334], [hx - 110, hy - 96]], 22, k.mix(water, mid, .2)); k.range(4, i => { const u = k.loop(t, 1.3, i / 4); k.circle(k.lerp(-440, hx - 130, u), -338 + 20 * u * u * 1.6, 7, k.a('#FFFFFF', .75)); });
      k.range(3, i => { const u = k.loop(t, 2.2, i / 3), x = k.lerp(-400, hx - 130, u); k.oval(x, k.lerp(-170, hy + 44, u), 46, 26, 0, k.a(k.mix(stone, pale, .3), .8 * k.sin(u * k.PI) * (1 - a))); });
      // claws on the cornice
      sh([[-250, -190], [-190, -100], [-236, -46]], [96, 70, 56], k.dark(stone, .08)); k.range(3, i => k.tube([[-262 + i * 26, -52], [-258 + i * 28, -24], [-246 + i * 28, -14]], [24, 20, 8], k.dark(stone, .2)));
      // the mouthful, falling
      if (a > 0 && t < 57.95) { const w = k.max(pour, .05), u0 = k.seg(t, 57, 57.95, 'in2'), wet = k.seg(t, burst + .38, burst + .75, 'out') * (1 - k.seg(t, 57.4, 57.95)), L = FY - 6 - T, top = [hx + 128, hy + 62], fl = k.seg(t, burst, burst + .45, 'in2'), px = u => top[0] + 56 * Math.sqrt(u), py = u => k.lerp(top[1], L, u); const P = [0, .15, .35, .6, .8, 1].map(u => u0 + (1 - u0) * u).map(u => [px(u * fl), py(u * fl)]); k.clip(c => c.rect(-600, -900, 1700, L + 912), () => k.tube(P, [70, 92, 110, 120, 128, 140].map(v => v * k.max(.12, w)), water)); k.range(6, i => { const v = k.loop(t, .32, i / 6), o = (i - 2.5) * 15 * w; if (v < fl && v > u0) k.line([[px(v) + o, py(v)], [px(k.min(1, v + .16)) + o * 1.15, py(k.min(1, v + .16))]], k.a('#FFFFFF', .75), 7); }); if (wet > 0) { k.oval(px(1), L + 14, 190 * w * wet, 24 * wet, 0, k.a('#E8F3F2', .9)); k.range(22, i => { const v = k.loop(t, .55, k.rand(i)), an = -k.PI * (.08 + .84 * k.rand(i + 40)); k.circle(px(1) + k.cos(an) * 250 * v * w, L + k.sin(an) * 190 * v * w + 150 * v * v * w, (12 * (1 - v) + 2) * wet, k.a('#E8F3F2', .9)); }); } }
      // head
      k.at(hx, hy, -.04 + .1 * press - .26 * a * (1 - k.seg(t, 51, 57)) + .05 * k.osc(t, 5), 1, () => { const sk = stone, hi = k.mix(stone, pale, .35), ch = 62 + 84 * press, op = k.lerp(k.min(1, a) * (.35 + .65 * pour), .16, k.seg(t, 57, 58));
        for (const q of [0, 1]) k.blob([[-96 + q * 62, -70], [-150 + q * 70, -156], [-214 + q * 96, -190 - q * 26, 1], [-90 + q * 74, -190], [-20 + q * 60, -92]], q ? k.dark(sk, .1) : k.dark(sk, .26)); // horns and ear
        // lower jaw
        k.at(-10, 40, .5 * op, 1, () => { const j = [[-90, -20], [-40, 58 + 24 * press], [60, 62 + 14 * press], [138, 40, 1], [140, 8, 1], [0, 0]]; k.blob(j, k.dark(sk, .08)); k.blob(j, k.grain(k.a(deep, .8), 0, 10, 10, 84)); if (op > .05) k.range(3, i => k.poly([[50 + i * 28, 12], [60 + i * 28, -14], [72 + i * 28, 12]], hi)); });
        if (op > .1) k.blob([[-20, 34], [128, 26], [118, 40 + 60 * op], [0, 40 + 34 * op]], k.mix(deep, '#5A2E34', .5));
        const sk1 = [[-120, 20], [-128, -60], [-60, -118], [34, -104], [86, -56], [138, -46], [166, -14], [146, 34, 1], [40, 44], [-60, 60]]; k.blob(sk1, sk); k.blob(sk1, k.grain(k.a(deep, .75), -40, -20, -100, 90));
        // the cheek, doing all the work
        const cx2 = 4 + 4 * press, cy2 = 30 + 52 * press; k.circle(cx2, cy2, ch, k.mix(sk, hi, .45 * press)); k.circle(cx2, cy2, ch, k.grain(k.a(deep, .75), cx2 - 6, cy2, cx2 + ch * .3, cy2 + ch * 1.15)); if (press > .45) k.range(3, i => k.line([[cx2 - ch * .62 + i * 14, cy2 - ch * (.52 - i * .06)], [cx2 - ch * .3 + i * 24, cy2 - ch * (.68 - i * .02)]], k.a('#FFFFFF', .5 * press), 7)); 
        // nostril, brow, eye
        k.oval(136, -22, 10, 7, .3, deep); const gx = k.lerp(.55 + .2 * near, .25, k.seg(t, 47.4, 48)), lid = k.lerp(k.min(1, k.blink(t, 3) * (1 + .1 * press)), k.lerp(.55, .3, k.seg(t, 57, 57.8)), a); k.oval(34, -56, 36, 38, 0, k.dark(sk, .3)); k.oval(34, -56, 30, 32 * k.max(.08, lid), 0, '#F4F1E2'); if (lid > .2) { k.circle(34 + 12 * gx, -56 + 15 * (1 - .3 * a) * lid, 13 * k.min(1, lid + .2), deep); k.circle(38 + 12 * gx, -61 + 15 * lid, 4, '#FFFFFF'); } k.tube([[-14, -92 + 6 * near], [30, -112 + 14 * press - 10 * a], [84, -72 + 4 * press]], [20, 30, 16], hi);
        // lips shut like a purse
        if (op < .05) { k.tube([[96, 34], [132, 24 + 5 * near], [160, 24]], [16, 24, 20], hi); k.line([[104, 38], [134, 32 + 3 * k.sin(t * 20) * near], [166, 30]], deep, 6); k.range(3, i => k.line([[122 + i * 14, 18], [125 + i * 14, 42]], k.a(deep, .5), 4)); }
        k.range(3, i => { const s = [18, 31, 42][i], u = k.loop(t, 1.5, i / 3); if (t > s && !a) k.oval(-70 + i * 40, -70 + 130 * u * u, 7, 12, 0, k.a('#D6E8E6', .9 * (1 - u))); }); });
      // leaks: one drop at a time, each a near disaster
      [16.3, 17.4, 31.2, 32, 45.2, 46, 47.2].forEach((s, i) => { const u = (t - s) / .62; if (u > 0 && u < 1) k.oval(hx + 172 + 8 * u, k.lerp(hy + 46, FY - T - 4, u * u), 9, 16, 0, water); const v = (t - s - .62) / .4; if (v > 0 && v < 1) k.range(5, j => k.circle(hx + 180 + (j - 2) * 34 * v, FY - T - 4 - 44 * v + 60 * v * v, 6 * (1 - v) + 1, water)); });
      if (t > 57.6) { const u = k.loop(t, 1.1); k.oval(hx + 150, k.lerp(hy + 60, FY - T, u * u), 7, 13, 0, water); }
      // a pigeon who trusts nobody's cheeks
      const fly = k.seg(t, 50.5, 52.6, 'in2'), py = hy - 112 + 8 * press + 4 * near * k.sin(t * 31); k.bird(hx - 30 + 900 * fly, py - 330 * fly, 62, { pose: fly > 0 ? 'fly' : 'perch', color: '#E9E2D2', face: 1, flap: t * 5, tilt: .16 * k.osc(t, 3) });
    });
    k.splash(FY + 4, FY + 40, { n: 26, alpha: .7 }); k.rain({ n: 50, alpha: .5, speed: 2200, slant: .1, len: 90, w: 5 }); k.vignette(deep, .4);
  },
};
