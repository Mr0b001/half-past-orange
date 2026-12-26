export default {
  uk: 'Мамина тінь прийшла по нього перша',
  en: 'Mum’s shadow came to pick him up first',
  draw(g, t, k) { // schoolyard, low sun on the left: the shadow waves before the mother is in the picture
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 130;
    // an arm swings round its shoulder S (length R) and is straight where the elbow changes sides
    const sw = (S, R, a, b, u) => { const po = p => [k.atan2(S[1] - p[1], p[0] - S[0]), k.hypot(p[0] - S[0], p[1] - S[1])], [p, r] = po(a), [q0, s] = po(b), q = q0 - k.TAU * k.floor((q0 - p) / k.TAU + .5), h = k.lerp(p, q, u), m = k.PI, f = x => k.abs(((x % m) + m) % m - m / 2), w = k.E.soft(k.clamp(1 - (m / 2 - f(h - .838)) / .4)), z = k.lerp(k.lerp(r, s, u), R * 1.03, w); return [S[0] + z * k.cos(h), S[1] - z * k.sin(h)]; };
    const S = (c, a, sx, sy, L) => k.layer(q => { for (const [x, y, f] of L) { q.save(); q.transform(1, 0, -sx, -sy, y * sx, y + y * sy); k.at(x, 0, 0, [1.55, 1], () => k.at(-x, 0, 0, 1, f)); q.restore(); } q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = c; q.fillRect(0, 0, q.canvas.width, q.canvas.height); }, { alpha: a });
    k.bg(k.mix(bg2, pale, .55), k.mix(bg2, pale, .1), bg2); k.glow(-660, -330, 620, glow, .85);
    // plane trees: trunk, lit side, shaded side
    k.range(8, i => { const x = -1080 + i * 300 + 60 * k.rand(i), r = 120 + 34 * k.rand(i + 3), w = 9 * k.osc(t, 5 + i % 3, i * .2), y = -300 - 40 * k.rand(i + 9), c = k.mix('#8F9A4C', bg, .34 + .2 * k.rand(i + 5)), T = [[x, -100], [x + 8, -190], [x - 2 + w * .5, -270]]; k.tube(T, [34, 22, 14], k.mix(mid, deep, .25)); k.tube([[x + 5, -200], [x + 46 + w * .4, -280]], [14, 6], k.mix(mid, deep, .25)); const B = [[x - r, y + 40], [x - r * .86 + w, y - 40], [x - r * .3 + w, y - 96], [x + r * .4 + w, y - 86], [x + r * .95 + w, y - 20], [x + r * .8, y + 62], [x + r * .2, y + 80], [x - r * .4, y + 70]]; k.blob(B, c); k.blob(B, k.grain(k.dark(c, .28), x - r * .3, y - 60, x + r * 1.1, y + 110)); });
    // school: stone base, framed windows, porch
    const wall = k.mix(soft, pop, .2); k.box(30, -400, 760, 310, wall); k.box(30, -400, 760, 310, k.grain(k.a(mid, .75), 200, -340, 860, -90)); k.box(30, -124, 760, 34, k.mix(wall, mid, .45)); k.poly([[4, -396], [40, -432], [780, -432], [816, -396]], k.mix('#B5573A', mid, .3)); k.box(4, -398, 812, 12, k.mix(mid, deep, .25));
    k.range(6, i => { const x = 66 + i * 118; if (i === 2) return; k.box(x - 6, -346, 90, 134, pale, 4); k.box(x, -340, 78, 122, k.mix(mid, deep, .4)); k.poly([[x, -340], [x + 54, -340], [x, -250]], k.a(glow, .75)); k.line([[x + 39, -340], [x + 39, -218]], pale, 5); k.line([[x, -290], [x + 78, -290]], pale, 5); k.box(x - 12, -214, 102, 10, k.mix(mid, wall, .35), 3); });
    k.clock(341, -300, 50, { rim: deep, face: pale }); k.box(300, -222, 82, 132, k.mix(deep, mid, .3), [30, 30, 0, 0]); k.box(284, -96, 114, 12, pale, 2);
    k.box(k.L, -92, k.W, k.B + 200, bg); k.box(k.L, -92, k.W, k.B + 200, k.grain(k.a(mid, .4), 0, 160, 200, k.B + 260)); k.box(k.L, -98, k.W, 12, k.mix(mid, bg, .35));
    k.line([[k.L, 60], [40, -88]], k.a(pale, .85), 9, { smooth: false }); g.beginPath(); g.ellipse(400, 250, 420, 128, 0, 0, k.TAU); g.strokeStyle = k.a(pale, .85); g.lineWidth = 11; g.stroke();
    // the goal with its net
    const gx = 520; k.line([[gx, -88], [gx, 10]], pale, 9); k.line([[gx + 230, -88], [gx + 230, 10]], pale, 9); k.line([[gx - 3, -88], [gx + 233, -88]], pale, 9); k.range(9, i => k.line([[gx + 12 + i * 26, -84], [gx + 24 + i * 23, -10]], k.a(pale, .5), 2)); k.range(3, i => k.line([[gx + 4, -66 + i * 22], [gx + 226, -66 + i * 22]], k.a(pale, .5), 2));
    // boy: rolls a ball under his shoe, sees the shadow, waves to it, runs
    const run = k.seg(t, 33.4, 36.4), bx = 120 - 270 * run, roll = (1 - k.seg(t, 14, 15.5)) * k.osc(t, 2.6), st = k.seg(t, 15, 15.55), H = 390, r = 27;
    const sx0 = k.L - 150, ex = k.keys(t, [[0, sx0 - 560], [15, sx0, 'out'], [24.5, sx0], [35.5, -335, 'soft'], [60, -335]]), eh = 590;
    const see = k.seg(t, 15.2, 16), hi = k.pulse(t, 18.4, 23.2, .5), mw = k.pulse(t, 16, 24, .6), hug = k.pulse(t, 36.3, 43.6, .8), hold = k.seg(t, 44.15, 45.6), bye = k.pulse(t, 48.6, 55, .6), arr = k.seg(t, 26, 26.4), rn = k.seg(t, 33.3, 33.75) * (1 - k.seg(t, 36, 36.4)), mk = 1 - k.seg(t, 14.4, 14.95) + k.seg(t, 24.5, 25) * (1 - k.seg(t, 34.9, 35.45));
    const bl = { kid: 1, skin: '#D9A27C', hair: '#3A2622', style: 'mop', top: 'tee', topC: '#D8504A', botC: '#3E4A66', shoe: pale }, ml = { skin: '#D9A27C', hair: '#3A2622', style: 'bun', top: 'coat', topC: pop, botC: deep, shoe: '#8A4B32' };
    const bF = k.turn(t, [[15.6, -1], [43.7, 1]]), hop = 16 * (k.sin(k.PI * k.seg(t, 15.62, 16.02, 'lin')) + k.sin(k.PI * k.seg(t, 43.72, 44.12, 'lin'))), wv = k.sin(t * 8.4) * .035;
    let mh = [bx, Y - 200]; const boy = () => k.person(bx, Y - hop, H, { look: bl, pose: 'stand', to: 'run', u: rn, dist: 270 * run, face: bF, feet: t > 15.6 ? undefined : [[k.lerp(.17 + .04 * roll, .035, st), -(r * 2 / H + .005) * (1 - st) - .03 * k.sin(k.PI * st)], [k.lerp(-.03, -.035, st), 0]], hands: t < 28 ? [[.2 + wv, -.88], undefined] : t < 44.13 ? [[.24, -.62], [.22, -.52]] : [sw([0, -.664], .27, [.02, -.402], [(mh[0] - bx) / H, (mh[1] - Y) / H], hold), [.2 + wv, -.88]], reach: t < 28 ? [hi, 1] : t < 44.13 ? hug : [1, bye], open: [hi, bye], grip: hold > 0 ? [hold, .3] : .3, tilt: .26 * see * (1 - k.seg(t, 26, 27)) + .05 * roll - .22 * k.seg(t, 27, 28.5) * (1 - k.seg(t, 45, 47)) + .2 * bye, gaze: [.6, see * (1 - arr)], mouth: k.keys(t, [[14, -.2], [16, .1], [18, .8], [60, 1]]), brow: .5 * see, lean: .04 * roll + .05 * hug, amb: 0 });
    const mw2 = k.sin(t * 7.2) * .04;
    const mom = () => k.person(ex, Y, eh, { look: ml, pose: 'stand', to: 'walk', u: mk, dist: ex - sx0 + 560, hands: t < 30 ? [[.2 + mw2, -1.02], undefined] : t < 43.8 ? [[.23, -.5], [.2, -.44]] : [[.185, -.345], undefined], reach: t < 30 ? [mw, 1] : t < 43.8 ? hug : [hold, 1], open: [mw, 0], lean: .17 * hug, tilt: .22 * hug + .12 * k.seg(t, 45, 47), mouth: .8, amb: 0 });
    const bx2 = 120 + (.17 + .04 * roll) * H + 250 * k.E.out(k.seg(t, 33, 39, 'lin')), ball = () => k.circle(bx2, Y - r, r, pale);
    const boy2 = () => { mh = mom().palms[0]; boy(); };
    S(k.mix(mid, deep, .35), .7, 1.1, .5, [[ex, Y, () => { mh = mom().palms[0]; }], [bx, Y, boy], [bx2, Y, ball]]);
    k.at(bx2, Y - r, (bx2 - 180) / r, 1, () => { k.circle(0, 0, r, pale); k.poly([[-9, -6], [2, -11], [11, -2], [5, 9], [-7, 7]], deep); for (const a of [.4, 1.7, 2.9, 4.2, 5.4]) k.line([[k.cos(a) * 11, k.sin(a) * 11], [k.cos(a) * r, k.sin(a) * r]], k.a(deep, .6), 2.5); }); k.circle(bx2, Y - r, r, k.grain(k.a(mid, .9), bx2 - 8, Y - r - 8, bx2 + 26, Y + 10));
    boy2();
    // the last leaves of the day cross the yard
    k.range(4, i => { const u = k.loop(t, 13 + i * 3, i * .27), x = k.lerp(k.L - 60, k.R + 60, u), y = 190 + i * 74 + 14 * k.sin(u * 30 + i); k.at(x, y, u * 26 + i, [1, .6], () => { k.blob([[-17, 0, 1], [-3, -10], [16, 0, 1], [-3, 10]], ['#C9863A', '#A8963E'][i % 2]); k.line([[-22, 0], [12, 0]], k.a(deep, .5), 2); }); });
    k.vignette(mid, .35);
  },
};
