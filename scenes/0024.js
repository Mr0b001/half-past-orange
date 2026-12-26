export default {
  uk: 'Машина поїхала, а стеля ще трохи їде',
  en: 'The car has gone, but the ceiling is still driving',
  draw(g, t, k) { // POV: on my back, eyes open, feet far away
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, C = k.mix(k.mix(bg, bg2, .8), mid, .16);
    k.bg(k.mix(bg, bg2, .35)); // walls lean in around the ceiling
    const q = [[-430, -330], [430, -330], [560, 210], [-560, 210]]; k.poly([[k.L, k.T], [k.R, k.T], [430, -330], [-430, -330]], k.dark(C, .42)); k.poly([[k.L, k.T], [-430, -330], [-560, 210], [k.L, k.B]], k.dark(C, .26)); k.poly([[k.R, k.T], [430, -330], [560, 210], [k.R, k.B]], k.dark(C, .34)); k.poly([[-560, 210], [560, 210], [k.R, k.B], [k.L, k.B]], k.dark(C, .5)); k.poly(q, C); k.poly(q, k.grain(k.a(deep, .6), 0, -40, 560, 330)); k.poly(q, null, k.mix(C, soft, .25), 12);
    // crack that looks like a river, or a dog
    k.line([[-420, -150], [-330, -120], [-300, -60], [-220, -70], [-190, -10], [-110, -6]], k.a(deep, .55), 4); k.line([[-300, -60], [-320, 10], [-280, 60]], k.a(deep, .45), 3);
    // car lights: a window that swims over ceiling and walls
    const car = (a, dur, dir, col, str) => { const u = (t - a) / dur; if (u <= 0 || u >= 1) return 0; const s = u * u * (1.6 - .6 * u), x = dir * k.lerp(-900, 1000, s), v = k.sin(u * k.PI) ** .6 * str, sk = dir * k.lerp(-260, 420, s), w = 190 + 220 * s; const P = (a2, b) => [x + a2 * w + b * sk * .5, -330 + b * 540 - 40 * k.abs(a2)]; k.blend('screen', () => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) k.poly([P(i * .55 - .52, j * .42 + .06), P(i * .55 - .03, j * .42 + .06), P(i * .55 - .03, j * .42 + .42), P(i * .55 - .52, j * .42 + .42)], k.a(col, .5 * v)); }); const [fx, fy] = P(.1, .5); k.glow(fx, fy, 480, col, .34 * v); return v; };
    const v1 = car(4, 8, 1, k.mix(glow, pale, .3), 1), v2 = car(17, 7, -1, k.mix(glow, pale, .3), .85), v3 = car(44, 10, 1, '#7FD6FF', .7), flash = 0; void flash; const L = k.clamp(v1 + v2 + v3);
    // lamp: paper ball with a slow opinion
    const sw = .05 * k.osc(t, 6) + .04 * L; k.at(30, -120, sw, 1, () => { for (const [vv, d, a] of [[v1, 1, 4], [v2, -1, 17], [v3, 1, 44]]) if (vv > 0) k.oval(d * k.lerp(180, -260, k.clamp((t - a) / 8)), 20, 120, 78, 0, k.a(deep, .4 * vv)); k.circle(0, 0, 92, k.mix(pale, bg2, .62 - .35 * L)); k.circle(0, 0, 92, k.grain(k.a(deep, .8), 0, -10, 90, 80)); k.range(5, i => k.oval(0, 0, 92, 92 * k.abs(k.cos(i * .62 + .1)), 0, null, k.a(mid, .5), 3)); k.circle(0, 0, 13, deep); });
    // projector alarm throws the time
    k.alpha(.75 - .2 * L, () => k.at(-250, 110, -.03, 1, () => k.digits(0, 0, 74, '#FF5C6C', { blink: true }))); k.glow(-250, 110, 200, '#FF5C6C', .2);
    // a spider who owns the corner
    const sp = k.spline(t, [[24, [420, -318]], [28, [420, -240]], [31, [420, -90]], [35, [420, -60]], [38, [420, -75]], [43, [420, -75]], [45, [420, -300]], [47, [420, -340]]]); if (t > 24 && t < 47) { k.line([[420, -326], [sp[0], sp[1]]], k.a(pale, .5), 2); k.at(sp[0], sp[1], .2 * k.osc(t, 2.4), 1, () => { k.circle(0, 0, 15, deep); k.circle(0, 16, 10, deep); for (const s of [-1, 1]) k.range(4, i => k.line([[0, 2], [s * (26 + 4 * k.sin(t * 7 + i)), -16 + i * 12], [s * 38, -2 + i * 15]], deep, 3.5)); }); }
    // our own feet at the end of the blanket; one is out, for temperature
    const wig = i => .12 * k.sin(t * 2.2 + i) * k.pulse(t, 26, 36, 1) + .05 * k.osc(t, 7, i * .3), curl = k.pulse(t, 31, 36, .5), tuck = k.keys(t, [[31.5, 0], [33, 1], [50, 1], [53, 0]]), br = 6 * k.osc(t, 4.4);
    const foot = (x, y, r, out) => k.at(x, y, r, [x > 0 ? 1.22 : -1.22, 1.22], () => { const s = '#D9A27C', c = k.mix(k.mix(s, k.ambC, .36), glow, .16 * L), cd = k.dark(c, .3), F = [[-34, 190], [-37, 90], [-50, 6], [-56, -44], [-34, -70], [6, -66], [44, -44], [56, -14], [46, 40], [36, 100], [34, 190]];
      [[44, -34, 15, 30, .42], [25, -52, 17, 38, .26], [2, -64, 18, 44, .12], [-19, -70, 19, 46, .02], [-43, -62, 30, 50, -.1]].forEach(([a, y2, w, l, q], i) => { w *= 1.12; const z = l * .62 * (1 - .35 * curl); const X = a + k.sin(q) * z, Y = y2 - k.cos(q) * z; k.tube([[a, y2 + 12], [X, Y]], [w * 1.25, w * 1.2], c); k.line([[a - w * .62, y2 + 4], [X - w * .62, Y + 6]], k.a(cd, .55), 3); k.oval(X + 1, Y - w * .12, w * .38, w * .42, q, k.mix(k.light(c, .3), pop, .12)); });
      k.blob(F, c); k.blob(F, k.grain(k.a(deep, .75), -20, 10, 60, 130)); for (const q of [-26, -10, 6, 20]) k.line([[q * 1.2, -40], [q * .7, 30]], k.a(cd, .28), 5); k.oval(-30, 98, 11, 15, .2, k.a(k.light(c, .2), .5)); void out; });
    foot(196, 300 + 150 * tuck, .22 + wig(1), 1); foot(-120, 398 + br * .4, -.1 + wig(2), 0);
    const bl = [[k.L - 20, 470, 1], [-520, 400 + br], [-260, 350 + br], [-120, 318 - 20 * k.pulse(t, 26, 36, 1) + br], [30, 380 + br], [k.lerp(160, 190, tuck), k.lerp(400, 306, tuck) + br], [k.lerp(330, 320, tuck), k.lerp(412, 360, tuck) + br], [560, 420], [k.R + 20, 480, 1], [k.R + 20, k.B + 30, 1], [k.L - 20, k.B + 30, 1]], bc = k.mix(k.mix('#5AA5A0', bg, .45), glow, .1 * L); k.blob(bl, bc); k.clip(bl, () => { k.range(16, i => k.line([[-1000 + i * 140, 280], [-1000 + i * 150 - 40, 420], [-1040 + i * 170, 700], [-1100 + i * 200, k.B + 20]], k.a(pale, .16), 16)); }, true); k.blob(bl, k.grain(k.a(deep, .8), 0, 380, 60, 640));
    // eyelids give up in the last seconds
    const lid = k.keys(t, [[37, 0], [39, .5], [40, .45], [41, 0], [52, 0], [54, .55], [55, .4], [59.4, .93]]); if (lid > 0) { const y1 = k.lerp(k.T - 60, -20, lid), y2 = k.lerp(k.B + 60, 60, lid); k.blob([[k.L - 60, k.T - 200, 1], [k.R + 60, k.T - 200, 1], [k.R + 60, k.lerp(k.T, 30, lid), 1], [0, y1], [k.L - 60, k.lerp(k.T, 30, lid), 1]], k.dark(deep, .2)); k.blob([[k.L - 60, k.B + 200, 1], [k.R + 60, k.B + 200, 1], [k.R + 60, k.lerp(k.B, 30, lid), 1], [0, y2], [k.L - 60, k.lerp(k.B, 30, lid), 1]], k.dark(deep, .2)); }
    k.vignette(deep, .6);
  },
};
