export default {
  uk: 'Статуї вдають, що стояли так увесь день',
  en: 'The statues act as if they had stood like this all day',
  draw(g, t, k) { // Pylyp's first round; plaster has its own opinions
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = 340; g.save(); if (!k.tall) { g.translate(-20, -80); g.scale(1.24, 1.24); }
    // side view and three-quarter view melt into each other while somebody turns
    const px = k.spline(t, [[0, -640], [9, -330], [15, -110], [20, -60], [26, -60], [34, 170], [40, 300], [47, 300], [60, 640]]), back = k.seg(t, 40.5, 42) * (1 - k.seg(t, 47.6, 49)), dist = k.spline(t, [[0, 0], [9, 310], [15, 530], [20, 580], [26, 580], [34, 810], [40, 940], [47, 940], [60, 1280]]), fc = k.turn(t, [[40.7, -1], [46.7, 1]], 1, .55);
    k.bg(k.dark(bg, .35), k.mix(bg, bg2, .6)); k.range(7, i => { const x = -900 + i * 300; k.box(x, -600, 210, F + 560, k.mix(bg, bg2, .85), [105, 105, 0, 0]); k.box(x + 16, -584, 178, F + 540, k.dark(bg, .2), [89, 89, 0, 0]); }); // niches
    k.poly([[-250, -500], [-70, -500], [150, F + 60], [-160, F + 60]], k.a(soft, .1)); k.poly([[330, -500], [510, -500], [730, F + 60], [420, F + 60]], k.a(soft, .1));
    k.box(k.L, F - 6, k.W, k.B, k.dark(bg, .15)); k.range(14, i => { const x = -1100 + i * 170; k.poly([[x, F], [x + 85, F], [x * 1.7 + 145, k.B], [x * 1.7, k.B]], k.a(bg2, .5)); }); k.box(k.L, F - 8, k.W, 9, k.mix(mid, soft, .2));
    // torch
    const aim = k.keys(t, [[8, .05], [10, -.42], [14, -.42], [16, .02], [20, -.35], [25, -.35], [27, .04], [40, .04], [42, -.3], [46, -.18], [49, .05]]), hx = px + fc * 88, hy = F - 206;
    const fl2 = k.abs(fc); const lit = x => { const dx = (x - hx) * fc; return dx > -30 ? k.clamp(dx / 60) * k.clamp(1.25 - dx / 620) * fl2 : 0; };
    const pl = (l, s = 0) => k.mix(k.mix(bg2, soft, .3 + s), k.mix(pale, glow, .22), l * .85);
    const mv = (a, b) => k.seg(t, a, b, 'io');
    const ped = (x, w, h) => { k.box(x - w / 2, F - h, w, h, k.mix(bg2, mid, .5)); k.box(x - w / 2, F - h, w, h, k.grain(k.a(deep, .8), x - 20, F - h, x + w / 2, F)); k.box(x - w / 2 - 12, F - h - 14, w + 24, 20, k.mix(mid, soft, .3), 3); k.shadow(x, F + 8, w * .8, 12); };
    // 1. discus-thrower who gets tired once the light has gone
    { const x = -360, l = lit(x), r = mv(20, 23) * (1 - mv(41, 41.5)), c = pl(l); ped(x, 180, 110); const p = k.person(x, F - 124, 400, { look: { skin: c, hair: c, top: 'none', topC: c, botC: c, shoe: c, style: 'curly', bulk: 1.15 }, amb: 0, face: 1, eyes: 0, mouth: 0, lean: k.lerp(.5, .05, r), hip: [0, k.lerp(.07, 0, r)], feet: [[k.lerp(.18, .08, r), 0], [k.lerp(-.22, -.06, r), k.lerp(-.05, 0, r)]], hands: [[k.lerp(.2, .1, r), k.lerp(-.24, -.98, r)], [k.lerp(-.28, -.12, r), k.lerp(-.95, -.38, r)]], tilt: k.lerp(-.3, .25, r) }); const [a, b] = p.hands[1]; k.oval(a - 6, b, 34, 40, .4, c); k.oval(a - 6, b, 34, 40, .4, k.grain(k.a(mid, .9), a, b - 20, a + 30, b + 30)); }
    // 2. Venus without arms who scratches with her chin; she leans to see him off
    { const x = 60, l = lit(x), r = mv(33, 36.5) * (1 - mv(41, 41.4)), c = pl(l); ped(x, 150, 150); k.at(x, F - 164, .13 * r, 1, () => { k.person(0, 0, 380, { look: { skin: c, hair: c, top: 'none', topC: c, botC: c, legs: c, shoe: c, style: 'bun' }, amb: 0, face: r > .5 ? 1 : -1, view: 'front', turn: k.lerp(-.6, .9, r), eyes: 0, mouth: k.lerp(0, .7, r), hands: [[.1, -.62], [-.1, -.62]] }); k.box(-62, -192, 124, 22, c, 10); const dr = [[-54, -190, 1], [54, -190, 1], [66, -90], [74, 0, 1], [-70, 0, 1], [-62, -90]]; k.blob(dr, c); k.blob(dr, k.grain(k.a(mid, .85), 0, -160, 80, 10)); k.range(4, i => k.line([[-36 + i * 24, -176], [-46 + i * 30, -80], [-48 + i * 32, -6]], k.a(mid, .5), 5)); }); }
    // 3. a stone lion; its tail did that by itself
    { const x = 470, l = lit(x), c = pl(l), y = k.seg(t, 54.6, 56) * (1 - k.seg(t, 57.4, 58.8)); ped(x + 10, 330, 90); k.at(x, F - 104, 0, 1, () => { k.tube([[150, -30], [206, -40], [216 + 14 * k.sin(t * 2) * mv(34, 36), -110], [190, -140 - 10 * k.sin(t * 2) * mv(34, 36)]], [30, 18, 16, 30], c); const b = [[-90, 0, 1], [-110, -90], [-60, -150], [60, -130], [150, -100], [168, 0, 1]]; k.blob(b, c); k.blob(b, k.grain(k.a(mid, .9), 20, -100, 170, 0)); k.tube([[-80, -20], [-170, -10]], [44, 40], c); k.range(13, i => { const a = i / 13 * k.TAU; k.circle(-90 + k.cos(a) * 70, -160 + k.sin(a) * 72, 32, k.mix(c, mid, .25 + .2 * (i % 2))); }); k.circle(-96, -158, 62, c); for (const s of [-1, 1]) k.line([[-104 + s * 28, -174], [-96 + s * 28, -170 + 4 * (1 - y)], [-88 + s * 28, -174]], deep, 6); k.blob([[-116, -146], [-76, -146], [-96, -126]], k.mix(mid, deep, .3)); k.blob([[-124, -122, 1], [-68, -122, 1], [-76, -118 + 52 * y], [-116, -118 + 52 * y]], k.mix(deep, pop, .35)); }); }
    // a small angel hanging, who swaps feet
    // beam
    const ax = k.cos(aim), ay = k.sin(aim), L = 760, sp = .23; const e = s => [hx + fc * k.cos(aim + s * sp) * L, hy + k.sin(aim + s * sp) * L]; k.beam([[hx, hy - 8], [hx, hy + 8], e(1), e(-1)], glow, .62 * fl2); k.glow(hx, hy, 90, glow, .9); void ax; void ay;
    // Pylyp
    const st = k.seg(t, 19, 19.8) - k.seg(t, 26.1, 26.7) + k.seg(t, 39.2, 40) - k.seg(t, 47.1, 47.7); k.shadow(px, F + 40, 110, 14); const P = k.person(px, F + 38, 430, { look: k.cast.pylyp, face: fc, pose: 'walk', to: 'stand', u: st, dist, amb: .22, hands: [[.2, -.55], [.1, -.84]], reach: [1, k.pulse(t, 20.9, 25.2, .5)], tilt: aim * .6 + .08 * k.pulse(t, 21.4, 25, .4), eyes: k.blink(t), mouth: k.keys(t, [[24, .1], [26, .5], [40, .5], [41, -.2], [46, .9]]), brow: back * .8 }); const [a, b] = P.hands[0]; k.at(a, b, aim * fc, 1, () => { const w = k.max(.18, k.abs(fc)); k.box(-26 * w, -9, 52 * w, 18, deep, 5); k.box(27 * fc - 9, -14, 18, 28, mid, 4); }); k.at(P.hip[0] - fc * 20, P.hip[1] + 10, .25 * k.sin(dist / 40), 1, () => { k.circle(0, 10, 12, null, glow, 3); k.range(3, i => k.line([[0, 20], [-8 + i * 8, 44]], glow, 4)); });
    g.restore(); k.vignette(deep, .72);
  },
};
