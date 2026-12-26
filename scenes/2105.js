export default {
  uk: 'Собаці на ліжко не можна. Тричі перевірили',
  en: 'No dogs on the bed. This was checked three times',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, door = k.max(k.pulse(t, 9, 13.5, .9), k.pulse(t, 23, 27.5, .9), k.pulse(t, 39, 45, .9)), wall = k.mix(bg, bg2, .45);
    k.at(k.tall ? 0 : 34, k.tall ? 0 : -52, 0, k.tall ? 1 : 1.21, () => {
    k.bg(k.dark(wall, .2), wall); for (let i = -9; i < 10; i++) for (let j = -9; j < 4; j++) { const x = i * 130 + (j % 2) * 65, y = j * 120; k.circle(x, y, 9, k.a(soft, .22)); k.line([[x - 16, y + 16], [x, y + 9], [x + 16, y + 16]], k.a(soft, .18), 4); }
    k.box(-470, -390, 230, 290, k.mix(mid, deep, .4), 8); k.box(-456, -376, 202, 262, k.lin(0, -376, 0, -114, deep, k.mix(bg2, pop, .2)), 4); k.moon(-318, -300, 34); k.stars({ n: 0 }); k.box(-360, -376, 9, 262, k.mix(mid, deep, .4)); k.box(-456, -250, 202, 9, k.mix(mid, deep, .4));
    k.blob([[-500, -410, 1], [-430, -410, 1], [-440, -250], [-470, -90, 1], [-520, -90, 1]], pop); k.blob([[-272, -410, 1], [-210, -410, 1], [-190, -90, 1], [-244, -90, 1], [-262, -250]], pop);
    // drawings of the lost dog, now crossed out by a paw print
    k.range(3, i => k.at(-150 + i * 116, -290 + (i % 2) * 26, (i - 1) * .05, 1, () => { k.box(-44, -54, 88, 108, pale, 3); k.beast(-4, 30, 44, { look: k.cast.bruno, pose: 'stand', wag: 0, amb: 0, eyes: 1 }); }));
    // door on the right
    k.box(268, -330, 214, 590, k.mix(mid, deep, .3), 6); k.box(284, -314, 182, 574, k.mix(k.mix(mid, deep, .6), glow, door)); if (door > .03) { k.alpha(door, () => k.clip([[284, -314], [466, -314], [466, 262], [284, 262]], () => k.person(384, 262, 460, { view: 'front', look: { style: 'bun', top: 'dress', legs: deep, topC: k.mix(mid, deep, .4), botC: deep, skin: k.mix('#E8B48E', deep, .45), hair: deep }, hands: [[.12, -.62], [-.13, -.42]], tilt: .12 * k.osc(t, 5), mouth: .3 }))); }
    k.poly([[284, -314], [284 + 182 * (1 - door * .86), -314 + 26 * door], [284 + 182 * (1 - door * .86), 260 + 30 * door], [284, 260]], k.mix(bg2, soft, .25)); k.circle(284 + 182 * (1 - door * .86) - 18, 0, 8, glow);
    k.box(k.L, 258, k.W, k.B, k.mix(mid, deep, .3)); for (let j = 0; j < 8; j++) k.box(k.L, 300 + j * 62, k.W, 4, k.a(deep, .5)); k.oval(120, 390, 400, 66, 0, k.mix(pop, mid, .45)); k.oval(120, 390, 350, 54, 0, null, k.a(pale, .3), 5); if (k.tall) { k.oval(-210, 700, 78, 12, 0, k.a(deep, .5)); k.circle(-210, 630, 70, k.mix(pop, glow, .3)); k.clip(c => c.arc(-210, 630, 70, 0, k.TAU), () => { k.box(-290, 612, 160, 36, pale); k.oval(-190, 690, 80, 50, 0, k.a(deep, .3)); }); k.oval(200, 836, 190, 15, 0, k.a(deep, .5)); [[90, 760, '#4F9F98'], [180, 760, glow], [270, 760, pop], [140, 680, '#5A7FB8'], [228, 680, pale]].forEach(([x, y, c]) => { k.box(x, y, 78, 78, k.mix(c, bg, .25), 8); k.box(x + 14, y + 14, 50, 50, k.mix(c, bg, .05), 6); }); }
    if (door > .02) k.beam([[284, 262], [466, 262], [330, 560], [-560, 480]], glow, .5 * door);
    // Bruno’s itinerary
    const cr = k.seg(t, 35, 38), pk = k.seg(t, 48, 52);
    const P = k.spline(t, [[0, [330, 392]], [4, [330, 392]], [7, [345, 392]], [8, [330, 392]], [14, [330, 392]], [16, [360, 392]], [17, [330, 150]], [17.8, [205, 66]], [21, [190, 66]], [21.8, [290, 110]], [22.6, [335, 392]], [27.4, [335, 392]], [28.6, [360, 392]], [29.6, [320, 130]], [30.4, [215, 66]], [33, [-20, 58]], [34.4, [-34, 58]], [35.2, [-30, 62]], [37, [-24, 170]], [38, [-20, 180]]]), hid = t >= 38, seq = [[0, 'sleep', 1], [2.8, 'sit', .8], [7.6, 'sleep', .9], [14.1, 'walk', .8], [16.9, 'loaf', .8], [20.7, 'walk', .6], [22.3, 'sleep', .9], [27.3, 'walk', .8], [33.6, 'sit', .7]], qi = seq.reduce((m, s, i) => (t >= s[0] ? i : m), 0), pu = k.seg(t, seq[qi][0], seq[qi][0] + seq[qi][2]), slp = k.lerp(qi && seq[qi - 1][1] === 'sleep' ? 1 : 0, seq[qi][1] === 'sleep' ? 1 : 0, pu), d = { look: k.cast.bruno, amb: .22 };
    const dog = () => k.beast(P[0], P[1], 118, { ...d, face: k.turn(t, [[20.7, 1], [27.5, -1]], -1, .6), dist: k.abs(P[0] - 400), tilt: 0, pose: qi ? seq[qi - 1][1] : 'sleep', to: seq[qi][1], u: qi ? pu : 1, eyes: 1 - slp, headY: .22 * k.pulse(t, 30.2, 34.2, .5) });
    k.alpha(k.clamp((P[1] - 200) / 180), () => k.shadow(P[0], 394, 110, 14));
    // bed
    k.box(-478, -70, 34, 400, k.mix('#7A4630', bg, .3), 14); k.box(268, 60, 30, 270, k.mix('#7A4630', bg, .3), 12); k.box(-460, 160, 740, 92, k.mix('#7A4630', bg, .4), 8); k.box(-450, 110, 720, 74, k.mix(pale, soft, .3), 22); k.blob([[-446, 116], [-440, 40], [-340, 20], [-250, 50], [-242, 118]], pale); k.blob([[-446, 116], [-440, 40], [-340, 20], [-250, 50], [-242, 118]], k.grain(k.a(mid, .5), -350, 40, -250, 130));
    const awake = 1 - k.max(k.pulse(t, 8.6, 14, .3), k.pulse(t, 22.6, 28, .3), k.pulse(t, 38.6, 45.8, .3), k.seg(t, 56, 58)), hugz = k.seg(t, 47, 51);
    k.at(158, 92, -k.PI / 2, 1, () => k.person(0, 0, 470, { look: { ...k.cast.solia, top: 'tee', topC: k.mix(glow, pale, .4), botC: pale, boots: 0, shoe: pop }, eyes: awake * k.blink(t), amb: .18, tilt: .14 * k.seg(t, 28, 32) - .04, gaze: [.4, .2], mouth: k.lerp(.3, .9, k.max(k.seg(t, 29, 33), hugz)), hands: [[k.lerp(-.01, .15, hugz), k.lerp(-.42, -.63, hugz)], [-.02, -.42]], feet: [[.0, 0], [-.02, 0]] }));
    if (t >= 34.6 && !hid) dog();
    // blanket with the evidence
    const L = cr, lx = P[0] - 20, wg = L > .7 ? (9 + 9 * pk) * k.sin(t * (11 - 5 * pk)) * (door > .4 ? .25 : 1) : 0, hm = x => 50 + 14 * k.sin(x * .012 + 2) - L * 105 * Math.exp(-(((x - lx) / 110) ** 2)) - (4 + 8 * L) * k.osc(t, 3.4) * k.clamp((x + 196) / 90), top = []; for (let x = -196; x <= 262; x += 26) top.push([x, hm(x) + (k.abs(x - lx - 90) < 60 ? wg * .4 : 0)]);
    const c = k.mix(bg2, '#4FA59A', .45), b = [...top, [282, 130], [276, 226, 1], [-150, 230, 1], [-206, 130]]; k.blob(b, c); k.clip(b, () => { for (let i = -3; i < 5; i++) k.line([[i * 76 - 30, -110], [i * 76 + 10, 100], [i * 76, 240]], k.a(pale, .28), 9); g.fillStyle = k.grain(k.a(deep, .6), 0, 90, 60, 280); g.fillRect(-300, -120, 640, 380); }, true); k.line([[-196, hm(-196)], [-206, 130], [-150, 228]], k.mix(c, pale, .55), 16);
    if (t < 34.6) dog();
    if (cr > .6) { k.tube([[lx + 150, 60], [lx + 190, 34 + wg * 2], [lx + 206, -8 + wg * 4]], [22, 17, 8], k.mix(k.cast.bruno.color, bg2, .2)); if (pk > 0) k.clip([[-600, -300], [-178, -300], [-178, 300], [-600, 300]], () => k.beast(-146 + 60 * (1 - pk), 116, 118, { ...d, pose: 'loaf', face: -1, eyes: k.blink(t, 5) * (1 - k.seg(t, 55, 57)), tilt: -.08 })); }
    // night light
    k.box(-590, 130, 90, 200, k.mix(mid, bg2, .4), 8); k.circle(-545, 100, 34, glow); k.glow(-545, 100, 330, glow, .55); k.glow(375, 0, 520, glow, .4 * door); }); k.vignette(deep, .55);
  },
};
