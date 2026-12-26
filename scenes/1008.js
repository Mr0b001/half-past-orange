export default {
  uk: 'П’ятий вітряк соромиться махати першим',
  en: 'Turbine number five is too shy to wave first',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wake = k.keys(t, [[26, 0], [32, .25], [33.5, .1], [38, 1]]);
    k.bg(bg, bg2, pale); k.range(5, i => { const S = k.W + 700; k.cloud(k.L - 320 + ((i * 470 + t * (24 + 6 * i)) % S), -400 + 80 * i, 280 + 50 * (i % 3), pale, soft); });
    k.box(k.L, 120, k.W, 160, mid); k.range(20, i => { const x = k.L + ((k.rand(i) * k.W + t * 26) % k.W), y = 134 + 70 * k.rand(i + 8); k.line([[x - 18, y], [x, y - 5], [x + 18, y]], k.a(pale, .8), 4); });
    const hill = (y, a, ph, c) => { const p = [[k.L - 40, k.B + 60, 1]]; for (let i = 0; i <= 14; i++) p.push([k.L - 40 + (k.W + 80) * i / 14, y + a * k.sin(i * .9 + ph), i === 0 || i === 14 ? 1 : 0]); p.push([k.R + 40, k.B + 60, 1]); k.blob(p, c); k.blob(p, k.grain(k.a(deep, .3), 0, y, 0, y + 400)); };
    const turbine = (x, y, h, ang, yaw, nod, c = pale) => { k.tube([[x, y], [x, y - h]], [h * .05, h * .024], c); k.tube([[x + h * .012, y], [x + h * .006, y - h]], [h * .02, h * .01], k.grain(k.a(mid, .8), x, y - h, x, y)); k.at(x, y - h, nod, 1, () => { k.blob([[-h * .07, -h * .025, 1], [h * .03, -h * .03], [h * .05, 0], [h * .03, h * .03], [-h * .07, h * .02, 1]], c); k.at(h * .035, 0, 0, [.35 + .65 * yaw, 1], () => { k.range(3, i => k.at(0, 0, ang + i * k.TAU / 3, 1, () => { const B = [[-h * .012, 0, 1], [-h * .034, -h * .14], [-h * .014, -h * .56, 1], [h * .008, -h * .56, 1], [h * .014, -h * .1], [h * .012, 0, 1]]; k.blob(B, c); k.blob(B, k.grain(k.a(mid, .6), -h * .02, -h * .3, h * .03, 0)); k.line([[-h * .008, -h * .5], [h * .004, -h * .5]], '#E0566F', h * .025, { cap: 'butt' }); })); k.circle(0, 0, h * .03, c, k.mix(mid, pale, .4), h * .008); }); }); };
    hill(210, 34, 0, k.mix(mid, '#A9C77A', .55)); const lookAt = k.pulse(t, 30, 37, 1.5);
    [[-700, 230, 300], [-430, 215, 340], [500, 220, 360], [770, 245, 320]].forEach(([x, y, h], i) => turbine(k.tall ? x * .62 : x, y, h, t * (1.5 + .12 * i) + i - 1.2 * k.sin(k.seg(t, 30, 37) * k.PI) * .8, 1 - .5 * lookAt * (x > 0 ? 1 : .5), 0));
    hill(330, 30, 2.1, k.mix(mid, '#B9CF7E', .75));
    const ang = k.spline(t, [[0, .15], [26, .2], [29, .55], [32, .95], [33.6, .75], [36, 1.1], [40, 3.4], [46, 11], [60, 32]]), nod = k.keys(t, [[0, .16], [12, .18], [16, .3], [26, .24], [31, -.02], [60, -.03]]) + .012 * k.osc(t, 5) * (1 - wake);
    turbine(110, 380, 690, ang + .05 * k.wob(t, 3, .8) * (1 - wake), k.keys(t, [[0, .3], [24, .3], [31, .95]]), nod);
    if (t < 24) k.bird(k.lerp(96, 700, k.seg(t, 22, 26)), -322 - 200 * k.seg(t, 22, 26), 64, { pose: t < 22 ? 'perch' : 'fly', color: deep, face: 1 }); // even the crow has settled in
    hill(440, 22, 4, k.mix('#C9D98A', soft, .25)); k.range(46, i => { const x = k.L + k.W * k.rand(i + 70), y = 455 + (k.tall ? 560 : 60) * k.rand(i + 71), b = 26 + 14 * k.sin(t * 5 - x * .012); k.line([[x, y], [x + b * .4, y - 20], [x + b, y - 32]], k.mix('#8FAF5A', deep, .15), 5); });
    // the girl and her pinwheel: a demonstration
    const show = k.keys(t, [[13, 0], [16, 1], [40, 1], [44, .4], [60, .5]]), blow = k.pulse(t, 18, 21, .4) + k.pulse(t, 23, 26, .4), hop = k.abs(k.sin(t * 7)) * 22 * k.pulse(t, 38, 47, 1), wx = t > 49 ? .5 : 0;
    const lost = k.seg(t, 50, 59, 'in2'), p = k.person(-250, 470 - hop, 400, { look: { kid: 1, skin: '#8A5A3E', hair: '#2A1D1A', style: 'curly', top: 'coat', topC: '#D9566A', botC: '#35507A', shoe: pop, boots: 1 }, hands: [[k.lerp(.2, .3, show), k.lerp(-.5, -.82, show) - .1 * k.seg(t, 50, 52)], k.pulse(t, 38, 48, 1) > .3 ? [-.245, -.69 + .05 * k.sin(t * 9)] : null], grip: [t < 50 ? .9 : 0, 0], open: [t > 50.2 ? 1 : 0, 1], mouth: blow > .3 ? 'o' : t > 37 ? 'open' : .3, tilt: k.keys(t, [[0, -.25], [13, -.3], [17, .1], [26, .05], [29, -.35], [60, -.35]]), brow: .5, wind: .8 });
    const [hx, hy] = p.palms[0], px = hx + 24 + lost * 760, py = hy - 100 - 470 * lost, pin = t * 5 + 9 * k.seg(t, 18, 20.5) + 9 * k.seg(t, 23, 25.5); k.line(lost ? [[px - 20 - 30 * lost, py + 96], [px, py]] : [[hx - 7, hy + 30], [px, py]], '#B98A5C', 9);
    k.at(px, py, pin, 1, () => k.range(4, i => k.at(0, 0, i * k.PI / 2, 1, () => { k.poly([[0, 0], [0, -78], [54, -54]], i % 2 ? pop : '#3F8FC0'); k.poly([[0, 0], [54, -54], [24, -10]], k.dark(i % 2 ? pop : '#3F8FC0', .2)); }))); k.circle(px, py, 10, pale); if (!lost) k.range(3, i => k.oval(hx + 1 - i, hy - 8 + i * 8, 11, 5.5, .15, k.dark('#8A5A3E', .03 + .04 * i)));
    if (blow > .2) k.range(3, i => { const u = k.loop(t, .6, i / 3), [ax, ay] = p.head; k.line([[ax + 44 + 60 * u, ay + 20 + (i - 1) * 9], [ax + 70 + 60 * u, ay + 18 + (i - 1) * 12]], k.a(pale, (1 - u) * blow), 5); });
  },
};
