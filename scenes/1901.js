export default {
  uk: 'Останній ліхтар вважає, що ще рано',
  en: 'The last street lamp thinks it is far too early',
  draw(g, t, k) {
    k.at(k.tall ? -84 : 0, k.tall ? 32 : 0, 0, k.tall ? 1.4 : 1, () => { // phone: closer
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg, mid, .2), bg, bg2, k.mix(bg2, glow, .5)); if (k.tall) k.range(5, i => { const x = -247 + (i * 311 % 525) + t * (1.5 + i % 3), y = -685 + i * 82, w = 112 + 40 * (i % 3); k.tube([[x - w, y + 8], [x - w * .2, y - 8], [x + w * .5, y - 3], [x + w * 1.1, y + 9]], [3, 30, 22, 3], k.a(k.mix(pop, k.P.bg, .7), .5)); }); k.circle(-330, 96 + t * .9, 70, glow); k.glow(-330, 96 + t * .9, 420, glow, .7);
    k.range(9, i => { const x = -420 + t * 16 + i * 44 + 20 * k.wob(t, i, .4), y = -250 + 50 * k.sin(i * 1.9) + 20 * k.wob(t, i + 9, .5); k.bird(x, y, 26, { pose: 'fly', color: deep, flap: t * 3 + i * .21 }); });
    k.range(5, i => k.oval(-520 + i * 330 + t * 1.5, -300 + (i % 3) * 62, 210, 15, -.03, k.a(k.mix(pop, bg, .75), .7)));
    // far hill crowded with houses
    const hill = x => 120 - 250 * Math.exp(-(((x - 260) / 380) ** 2)) + 18 * k.sin(x / 70), pts = []; for (let x = k.L - 20; x <= k.R + 40; x += 40) pts.push([x, hill(x)]);
    k.poly([...pts, [k.R + 40, k.B], [k.L - 20, k.B]], k.mix(mid, bg, .3));
    const C = k.curve([[250, -118], [140, -60], [350, 0], [150, 75], [420, 150], [120, 250], [330, 345]], 10);
    for (let r = 0; r < 6; r++) for (let i = -14; i < 15; i++) { const x = i * 84 + (r % 2) * 42 + k.rand(i + r * 31) * 20, y = hill(x) + r * 62 + 20; if (y > 330 || C.some(([a, b], j) => k.abs(a - x) < 40 + j * .9 && b > y - 40 && b < y + 40)) continue; const h = 46 + 34 * k.rand(i * 3 + r), c = k.mix(k.mix(mid, bg, .34 - r * .05), deep, .1 + r * .06 + .1 * k.rand(i + r)); k.box(x - 32, y - h, 64, h + 70, c); k.poly([[x - 38, y - h], [x, y - h - 24], [x + 38, y - h]], k.dark(c, .18)); const on = k.seg(t, 6 + 44 * k.rand(i * 7 + r), 6.5 + 44 * k.rand(i * 7 + r)); for (const s of [-1, 1]) k.box(x + s * 14 - 6, y - h + 16, 12, 16, k.mix(k.dark(c, .3), glow, k.rand(i + r * 5 + s) > .4 ? on : 0), 2); }
    // the road winds down, lamps wake in a chain
    const road = [[250, -118], [140, -60], [350, 0], [150, 75], [420, 150], [120, 250], [330, 345]]; k.tube(road, [8, 12, 18, 26, 40, 66, 120], k.mix(soft, mid, .55));
    k.range(19, i => { const u = i / 19, p = C[k.floor(u * (C.length - 1))], s = .16 + u * u * .75, T = 3 + i * 1.05, on = k.seg(t, T, T + .25) * (1 - .6 * k.pulse(t, T + .3, T + .55, .1)), x = p[0] + (i % 2 ? 1 : -1) * 46 * s, h = 150 * s; k.line([[x, p[1]], [x, p[1] - h]], deep, 8 * s); k.circle(x, p[1] - h, 14 * s, k.mix(k.mix(mid, deep, .4), glow, on)); if (on) { k.glow(x, p[1] - h, 150 * s + 20, glow, .75 * on); k.oval(x, p[1] + 3, 46 * s, 12 * s, 0, k.a(glow, .45 * on)); } });
    // foreground terrace
    k.box(k.L, 345, k.W, k.B, k.mix(deep, mid, .25)); k.box(k.L, 338, k.W, 12, k.mix(deep, mid, .5)); k.range(12, r => { const y0 = 352 + r * r * 5 + r * 26, y1 = 352 + (r + 1) * (r + 1) * 5 + (r + 1) * 26; k.line([[k.L, y0], [k.R, y0]], k.a(mid, .28), 2 + r * .5); k.range(17, i => { const f = y => 1 + (y - 352) / 420, x = (i - 8 + (r % 2) * .5) * 118; k.line([[x * f(y0), y0], [x * f(y1), y1]], k.a(mid, .24), 2 + r * .5); }); });
    // the stubborn one
    const hit = 39, sh = t > hit ? k.sin((t - hit) * 28) * Math.exp(-(t - hit) * 2.2) * .03 : 0, tap2 = 42.4, sh2 = t > tap2 ? k.sin((t - tap2) * 28) * Math.exp(-(t - tap2) * 2) * .03 : 0, fl = t < hit ? 0 : t < 45 ? k.seg(t, hit, hit + .5) * ( .42 + .3 * k.sin(t * 9) * k.sin(t * 4.1)) : k.lerp(.42 + .3 * k.sin(t * 9) * k.sin(t * 4.1), 1, k.seg(t, 45, 46.5)), X = -110;
    if (fl) { k.beam([[X - 50, -245], [X + 50, -245], [X + 390, 420], [X - 390, 420]], glow, .5 * fl); k.oval(X, 392, 360, 46, 0, k.a(glow, .35 * fl)); }
    k.at(X, 400, sh + sh2, 1, () => {
      k.tube([[0, -20], [0, -560]], [34, 22, 18, 16], deep, true); k.box(-52, -8, 104, 26, deep, 6); k.box(-38, -34, 76, 34, deep, 8); k.poly([[-26, -34], [26, -34], [17, -110], [-17, -110]], deep); k.line([[7, -120], [4, -540]], k.a(k.mix(mid, glow, .3), .35 + .4 * fl), 4); k.box(-22, -210, 44, 16, deep, 6); k.box(-46, -575, 92, 14, deep, 6);
      k.poly([[-40, -575], [-62, -700], [62, -700], [40, -575]], k.mix(k.mix(mid, bg, .3), glow, fl)); k.poly([[-40, -575], [-62, -700], [62, -700], [40, -575]], null, deep, 8); k.line([[0, -575], [0, -700]], deep, 5); k.poly([[-78, -698], [78, -698], [34, -752], [-34, -752]], deep); k.circle(0, -760, 11, deep); k.oval(0, -640, 15, 25, 0, k.mix(k.mix(mid, deep, .4), pale, fl)); if (fl) k.glow(0, -640, 330, glow, .85 * fl);
    });
    // gentleman with a cane comes, looks up, taps
    const wx = k.keys(t, [[18, 1100], [30.6, 189, 'lin'], [31.3, 160, 'out2'], [49, 160], [60, -860, 'in2']]), wk = 1 - k.seg(t, 30.75, 31.25) + k.seg(t, 49, 49.45), tp = t0 => k.anti(t, t0 - .75, t0, .25, 0) * (1 - k.seg(t, t0 + .1, t0 + .9)), tap = tp(39) + tp(42.4), up = k.pulse(t, 31, 48, 1), sil = k.mix(deep, mid, .22 + .2 * fl);
    if (t > 18) { k.shadow(wx, 428, 90, 14); const p = k.person(wx, 428, 330, { look: { skin: k.mix('#D9A27C', deep, .25), hair: '#D8CFC8', style: 'ring', stache: 1, top: 'longcoat', topC: sil, botC: deep, shoe: deep, hat: 'brim', hatC: k.dark(sil, .15), scarf: pop }, face: -1, pose: 'stand', to: 'walk', u: wk, dist: 1100 - wx, tilt: -.45 * up, gaze: up > .3 ? [.5, -.8] : [.3, 0], lean: .04 + .07 * tap, hands: [[k.lerp(.2, .33, tap), k.lerp(-.42, -.5, tap)], null], mouth: fl > .9 ? .9 : .1, brow: .7 * up }); const h = p.hands[0]; const ph = k.frac((1100 - wx) / 313 + .55), sw = ph < .6 ? k.lerp(-62, 46, ph / .6) : k.lerp(46, -62, k.E.soft((ph - .6) / .4)), rest = k.seg(t, 30, 31.4) * (1 - k.seg(t, 49, 50)), tipY = 427 - (wk > 0 && ph > .6 ? wk * 16 * k.sin((ph - .6) / .4 * k.PI) * (1 - rest) : 0), q = [k.lerp(h[0] + k.lerp(sw, -34, rest), X + 21, tap), k.lerp(tipY, 338, tap)], a = k.atan2(q[1] - h[1], q[0] - h[0]);
      k.line([[h[0] - 10 * k.cos(a), h[1] - 10 * k.sin(a)], q], k.dark('#C98F5A', .1), 8); k.line([[h[0] - 12 * k.cos(a), h[1] - 12 * k.sin(a)], [h[0] + 14 - 8 * k.cos(a), h[1] - 6 - 10 * k.sin(a)]], '#C98F5A', 10); }
    if (k.tall) { k.box(k.L, 430, k.W, 14, k.mix(mid, soft, .3)); k.box(k.L, 430 + 14, k.W, 1200, k.mix(deep, mid, .18)); k.range(9, r => { const h = 40 + r * 7, y = 430 + 48 + r * 40 + r * r * 3.5, w = 104 + r * 15; k.range(15, i => k.box((i - 7.5) * w + (r % 2) * w / 2, y - h / 2, w - 14, h - 8, k.a(mid, .2 + .22 * k.rand(i * 7 + r)), 15)); }); }
    k.vignette(deep, .35);
    });
  },
};
