export default {
  uk: 'Сонце сіло, а потім вийшло на біс',
  en: 'The sun went down and came back for an encore',
  draw(g, t, k) {
    k.at(k.tall ? -26 : 0, k.tall ? 13 : 0, 0, k.tall ? 1.3 : 1, () => { // phone: closer
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = 80, sy = k.keys(t, [[0, -40], [36, 252, 'lin'], [45, 264], [48.4, 168, 'back'], [52, 172], [57.5, 282, 'in2']]), R = 165, low = k.seg(t, 20, 38), enc = k.pulse(t, 45, 56, 2.5);
    k.bg(k.mix(bg, mid, .25 + .25 * low), k.mix(bg, mid, .1), k.mix(bg2, glow, .35 * (1 - low * .6)), bg2); if (k.tall) k.range(5, i => { const x = -264 + (i * 257 % 560) + t * (1.5 + i % 3), y = -738 + i * 88, w = 120 + 40 * (i % 3); k.tube([[x - w, y + 8], [x - w * .2, y - 8], [x + w * .5, y - 3], [x + w * 1.1, y + 9]], [3, 30, 22, 3], k.a(k.mix(pop, k.P.bg, .7), .5)); });
    k.range(7, i => { const x = -900 + i * 300 + t * 3, y = -330 + (i * 97 % 260); k.tube([[x - 190, y + 10], [x, y - 8], [x + 210, y + 6]], [4, 30, 4], k.a(k.mix(i % 2 ? glow : pop, bg, .55), .6)); });
    k.glow(0, sy, 620, glow, .75 * (1 - low * .55) + .3 * enc); k.clip([[k.L, k.T], [k.R, k.T], [k.R, H], [k.L, H]], () => { k.circle(0, sy, R, k.lin(0, sy - R, 0, sy + R, glow, k.mix(glow, bg, .55))); });
    k.box(k.L, H, k.W, k.B, k.lin(0, H, 0, 420, k.mix(bg2, pop, .22), k.mix(mid, pop, .3))); const lit = k.clamp((H + 60 - (sy - R)) / 200) ; k.range(26, i => { const w = (40 + 230 * (i / 26)) * (.4 + .6 * k.rand(i)) * k.clamp(lit + .05), y = H + 5 + i * 9; k.box(-w + 20 * k.wob(t, i, .9), y, w * 2, 4 + i * .1, k.a(glow, .75 - i * .015), 3); });
    const gx = -700 + t * 24; k.bird(gx, -180 + 14 * k.osc(t, 5), 46, { pose: 'glide', color: deep, flap: t * 1.5 }); k.poly([[330, H + 4], [470, H + 4], [452, H + 24], [346, H + 24]], deep); k.line([[395, H + 4], [395, H - 90]], deep, 5); k.poly([[400, H - 86], [400, H - 8], [452, H - 8]], deep);
    // the sea wall and its audience
    const W = 330, sil = k.mix(deep, mid, .12);
    const clap = k.pulse(t, 38, 48, 1) + k.pulse(t, 52.5, 60.5, 1), S = (o = {}) => ({ skin: k.mix(sil, bg, .14), hair: deep, topC: sil, botC: deep, shoe: deep, hatC: deep, ...o });
    const seat = [[-440, 'bun', 1.1, 0], [-352, 'short', 1.3, 0], [-262, 'braids', .72, 1], [-190, 'long', 1, 0], [300, 'curly', .95, 0], [385, 'bob', 1, 0], [470, 'short', 1.2, 'brim'], [620, 'pony', 1, 0], [710, 'mop', 1, 0], [-620, 'afro', 1, 0], [-740, 'short', 1.1, 'cap']];
    seat.forEach(([x, st, b, h], i) => { const kid = h === 1, cl = i % 2 ? k.seg(clap, .15, .85) : 0, z = .05 * k.abs(k.sin(t * (9 + i % 3) + i)), hat = h === 'brim' ? k.seg(t, 46.4, 47.4) * (1 - k.seg(t, 54, 55.5)) : 0, w = [.17, .2, .15][i % 3]; k.person(x, W + 146 * (kid ? .72 : 1), 310, { view: 'back', look: S({ style: st, bulk: b > .8 ? b : 1, kid, hat: typeof h === 'string' ? h : 0 }), amb: 0, tilt: .02 * k.wob(t, i, .4), lean: .03 * k.wob(t, i + 20, .3), hands: [k.lerp([w, -.46], hat ? [.15 + .03 * k.sin(t * 6), -1.08] : [.05 + z, -1.02], cl + hat), k.lerp([-w, -.46], [-.05 - z, -1.02], cl)] }); });
    k.box(k.L, W, k.W, k.B, k.mix(deep, mid, .3)); k.box(k.L, W - 10, k.W, 24, k.mix(mid, deep, .35), 4); k.range(16, i => k.line([[k.L + i * 130 + (i % 2) * 40, W + 40], [k.L + i * 130 + 90, W + 40]], k.a(mid, .4), 4));

    // he comes with the chair
    const X = k.keys(t, [[1, 800], [12, 90, 'out2']]), sit = k.seg(t, 18, 20.5), open = k.seg(t, 13.5, 16.5, 'back'), L2 = { skin: k.mix('#C98B6B', deep, .45), hair: deep, style: 'short', topC: k.mix('#D9A227', deep, .35), botC: deep, shoe: soft, bulk: 1.3 }, gy = W + 150;
    const chair = (x, y, o) => k.at(x, y, 0, 1.08, () => { const c = k.mix('#B47B4B', deep, .3); k.line([[-70 * o - 6, 0], [60 * o, -118]], c, 13); k.line([[70 * o + 6, 0], [-60 * o, -118]], c, 13); k.box(-66 * o - 8, -128, 132 * o + 16, 16, c, 5); k.line([[-60 * o - 6, -120], [-66 * o - 6, -270]], c, 13); k.line([[60 * o + 6, -120], [66 * o + 6, -270]], c, 13); k.range(3, i => k.box(-66 * o - 8, -266 + i * 38, 132 * o + 16, 24, k.mix(i % 2 ? pale : pop, deep, .22), 4)); });
    k.shadow(X, gy + 6, 130, 18);
    const up = enc > .25 ? k.seg(t, 46, 47) * (1 - k.seg(t, 53, 55)) : 0;
    const dn = k.seg(t, 12.1, 13.3), put = (x, y, r, s, o) => k.at(x, y, r, s, () => chair(0, 0, o));
    const carry = tt => { const q = k.osc(tt, .6) * .05 * k.clamp(11.4 - tt), tn = k.seg(tt, 11.4, 12.1), X9 = k.keys(9.4, [[1, 800], [12, 90, 'out2']]), P = tt < 9.4 ? (800 - X) / 589 : (800 - X9) / 589 + (X9 - X) / 361, p = k.person(X, gy - 4 * tn, 380, { look: L2, face: tn < 1 ? tn - 1 : -.001, turn: 'back', pose: tt < 10.4 ? 'run' : 'walk', to: tt < 10.4 ? 'walk' : 'stand', u: tt < 10.4 ? k.seg(tt, 9.15, 9.75) : k.seg(tt, 11, 11.5), dist: 0, ph: P, amb: 0, mouth: 'open', hands: [[.04, k.lerp(-.52, -.42, tn)], null] }), h = p.palms[0]; return [h[0] + 173 * k.sin(.5 - q), h[1] + 173 * k.cos(.5 - q), q - .5, h]; };
    if (t < 12.1) { const [ox, oy, r, h] = carry(t); put(ox, oy, r, .8, .12); k.oval(h[0] - 3, h[1], 9, 12, 0, k.mix('#C98B6B', deep, .45)); }
    else { k.person(X, gy - 4 - 22 * sit, 380, { view: 'back', look: L2, amb: 0, pose: 'stand', to: 'sit', u: sit, seat: .34, hands: [1, -1].map(s => { const c = k.seg(clap, .1, .8) * (1 - up), z = .05 * k.abs(k.sin(t * 8)); let q = k.lerp(k.lerp(s < 0 ? [-.123, -.4] : [.035, k.lerp(-.42, -.56, dn)], [s * .19, -.56], s < 0 ? k.seg(t, 12.5, 13.3) : k.seg(t, 13.3, 13.8)), [s * .13, -.42], k.seg(t, 18, 20)); q = k.lerp(q, [s * (.05 + z), -1.02], c); return k.lerp(q, [s * (.22 + .02 * k.sin(t * 7)), -1.05], up); }) }); put(k.lerp(X + 83, X, dn), k.lerp(gy - 12, gy, dn) - 10 * k.sin(dn * k.PI), -.5 * (1 - dn), k.lerp(.8, 1, dn), k.lerp(.12, 1, open)); }
    k.range(9, r => { const y = W + 175 + r * 34 + r * r * 5; k.line([[k.L, y], [k.R, y]], k.a(mid, .22), 2 + r * .6); }); if (k.tall) { k.box(k.L, 640, k.W, 14, k.mix(mid, soft, .3)); k.box(k.L, 640 + 14, k.W, 1200, k.mix(deep, mid, .18)); k.range(9, r => { const h = 40 + r * 7, y = 640 + 48 + r * 40 + r * r * 3.5, w = 104 + r * 15; k.range(15, i => k.box((i - 7.5) * w + (r % 2) * w / 2, y - h / 2, w - 14, h - 8, k.a(mid, .2 + .22 * k.rand(i * 7 + r)), 15)); }); }
    k.vignette(deep, .3 + .15 * low);
    });
  },
};
