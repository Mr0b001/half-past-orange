export default {
  uk: 'Реплік у неї не було, зате були оплески',
  en: 'She had no lines, but she got the applause',
  draw(g, t, k) { // Ruta delivers a pizza straight into the balcony scene
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 265;
    k.bg(k.mix(bg, mid, .4), bg2); const X = k.W / 2;
    const push = k.seg(t, 36, 39, 'io') * (1 - k.seg(t, 45, 48.5, 'io')), Z = 1 + .55 * push; k.at(-60 * Z * push, push * (130 - 150 * Z), 0, Z, () => {
    k.box(k.L, k.T, k.W, k.H, k.lin(0, -400, 0, Y, k.mix(bg, '#3A4A8C', .3), k.mix(bg2, soft, .3))); k.range(24, i => { const x = -560 + k.rand(i) * 900, y = -430 + k.rand(i + 30) * 330; k.line([[x, k.T], [x, y]], k.a(pale, .15), 1.5); k.at(x, y, .3 * k.osc(t, 5, k.rand(i)), 1, () => k.poly([[0, -9], [3, -3], [9, 0], [3, 3], [0, 9], [-3, 3], [-9, 0], [-3, -3]], glow)); }); k.at(-250, -270, .04 * k.osc(t, 7), 1, () => { k.line([[0, -600], [0, -60]], pale, 3); const mn = Array.from({ length: 22 }, (_, i) => { const u = i < 11 ? i / 10 : (21 - i) / 10, a = -1.05 - u * 4.1, r = i < 11 ? 62 : 52, x0 = i < 11 ? 0 : 23; return [x0 + k.cos(a) * r, k.sin(a) * r, i === 0 || i === 10 || i === 11 || i === 21 ? 1 : 0]; }); k.blob(mn, pale); k.blob(mn, k.grain(k.a(soft, .8), -20, -20, 20, 70)); k.circle(-40, 10, 5, k.a(soft, .7)); });
    for (const x of [-620, -470, 640]) { k.poly([[x - 60, Y], [x, Y - 420], [x + 60, Y]], k.mix(pop, mid, .55)); k.poly([[x - 60, Y], [x, Y - 420], [x + 60, Y]], k.grain(deep, x - 20, 0, x + 60, Y)); }
    // plywood tower with a balcony
    k.box(170, -330, 330, 600, k.mix(soft, bg2, .3)); for (let j = 0; j < 13; j++) for (let i = 0; i < 5; i++) k.box(172 + i * 68 + (j % 2) * 20, -328 + j * 46, 60, 40, k.a(mid, .16 + .12 * k.rand(i + j * 9)), 5); k.box(170, -330, 330, 600, k.grain(k.a(deep, .6), 330, 0, 520, 200)); k.range(6, i => k.box(166 + i * 60, -364, 38, 40, k.mix(soft, bg2, .4)));
    k.box(235, -200, 130, 220, deep, [65, 65, 0, 0]); k.glow(300, -60, 190, glow, .6); k.box(k.L, Y, k.W, k.B, k.mix(mid, deep, .3)); k.box(k.L, Y, k.W, 10, k.mix(soft, mid, .4));
    k.beam([[-560, k.T], [-520, k.T], [-20, Y + 40], [-330, Y + 40]], glow, .35); k.beam([[540, k.T], [580, k.T], [420, 60], [180, 60]], glow, .35);
    // Ruta: in from the left, across, out to the right behind the tower? no, she bows and leaves left
    const rx = t < 30 ? k.keys(t, [[0, -1250], [7, -1000, 'lin'], [15.6, -60, 'lin'], [17.4, 40, 'out2']]) : k.keys(t, [[45.5, 40], [47, -50, 'in2'], [57, -1250, 'lin']]), mv = t < 30 ? 1 - k.seg(t, 16.9, 17.4) : k.seg(t, 45.5, 45.9), face = k.turn(t, [[45.1, -1]]), mix = (A, B, u) => A.map((p, i) => [k.lerp(p[0], B[i][0], u), k.lerp(p[1], B[i][1], u)]), spot = k.seg(t, 37, 39);
    // pizza goes up on the rope of the basket
    const down = k.seg(t, 19, 23), up = k.seg(t, 26, 33), by = k.lerp(-30, 170, down) - 200 * up, bx = 200, onB = t >= 25, bow = k.pulse(t, 39, 44.5, 1.2);
    // Juliet
    const jx = 300, hold = k.seg(t, 33, 35), eat = k.seg(t, 35, 37), sl = k.arc([203, -42], [jx - 45, -167], k.seg(t, 33.8, 35, 'io'), 20); k.person(jx, 16, 235, { look: { skin: '#E8B48E', hair: '#7A3E22', style: 'long', top: 'dress', topC: pale }, face: -1, hands: mix(mix([[.22, -.95 - .03 * k.osc(t, 3)], [-.05, -.6]], [[.4, -.62 + .05 * k.osc(t, 1)], [.36, -.56 - .05 * k.osc(t, 1)]], k.seg(t, 18, 18.8)), [[(jx - sl[0]) / 235, (sl[1] - 18) / 235 + .02 * eat * k.osc(t, 1.2)], [.16, -.55]], k.seg(t, 33, 33.7)), mouth: [.5, 'open', t < 20 ? k.clamp(.5 + 1.5 * k.osc(t, .8)) * (1 - k.seg(t, 13.6, 13.9)) : k.seg(t, 35, 35.2)], tilt: k.keys(t, [[13, -.1], [16, .25], [33, .25], [36, 0]]) });
    if (t > 33.6) k.at(sl[0], sl[1] + 4.7 * eat * k.osc(t, 1.2), 0, 1, () => { k.poly([[-17, 1], [15, -15], [13, 9]], '#F2C84B'); k.circle(0, -1, 4, '#C9485A'); });
    k.box(214, -46, 170, 14, k.mix(soft, pale, .4), 4); k.range(8, i => k.box(222 + i * 21, -34, 9, 54, k.mix(soft, pale, .3), 4)); k.box(208, 18, 184, 20, k.mix(soft, mid, .3), 4); k.range(9, i => k.blob([[214 + i * 20, 24], [204 + i * 20, 48 + 8 * k.sin(i)], [222 + i * 20, 44]], '#5F8F6A'));
    // Romeo keeps kneeling, then gets hungry
    const ro = t > 34 ? k.seg(t, 34, 37) : 0; k.person(-300, Y + 16, 270, { look: { skin: '#C98B6B', hair: '#2A1D1A', style: 'bob', top: 'jacket', topC: '#C23A5C', botC: soft, shoe: '#7A4630' }, face: k.turn(t, [[14, -1], [22, 1]]), hip: [0, .2 * (1 - ro)], feet: [[.16 * (1 - ro) + .035, 0], [-.22 * (1 - ro) - .035, 0]], hands: mix(mix([[.3, -.78 + .03 * k.osc(t, 2.7)], [.02, -.5]], [[.18, -.42], [.02, -.4]], k.seg(t, 13, 13.6)), [[.3, -.95 - .03 * k.osc(t, 1)], [.24, -.9]], k.seg(t, 34, 34.8)), mouth: t < 13 ? [.1, 'open', k.clamp(.5 - 1.5 * k.osc(t, .8)) * (1 - k.seg(t, 12.7, 12.95))] : [.1, 'o', k.pulse(t, 13, 19, .2)], tilt: -.25 * k.seg(t, 22.3, 23), brow: .5 });
    // Ruta herself
    const box = (x, y) => { k.box(x - 52, y - 16, 104, 22, '#E9D2B0', 3); k.line([[x - 50, y - 6], [x + 50, y - 6]], '#B98A62', 3); k.circle(x + 26, y - 1, 4, '#C9485A'); }, give = k.seg(t, 23, 25);
    if (spot > 0) { k.beam([[-30, k.T], [30, k.T], [rx + 170, Y + 40], [rx - 170, Y + 40]], glow, .5 * spot); k.oval(rx, Y + 22, 160, 24, 0, k.a(glow, .35 * spot)); } k.shadow(rx, Y + 20, 80, 9);
    const p = k.person(rx, Y + 20, 300, { look: k.cast.ruta, face, pose: 'stand', to: 'walk', u: mv, dist: t < 30 ? rx + 1250 : 40 - rx, reach: 1 - k.seg(t, 45, 45.6), hands: mix(mix([[k.lerp(.22, .31, give), k.lerp(-.52, -.46, give)], [.14 + .1 * give, -.5]], [[.06, -.42], [-.06, -.42]], k.seg(t, 25, 26)), [[-.1, -.42], [.14, -.42]], bow), lean: .85 * bow, tilt: .25 * bow - .25 * k.pulse(t, 27, 36.4, .6), mouth: k.lerp(.2, 1, k.seg(t, 36, 36.4)), brow: .2 + .8 * k.pulse(t, 15, 19, .3), wind: .4 * mv });
    if (t < 25) { const a = p.palms[0], u = k.seg(t, 24.2, 25, 'io'), q = k.arc([a[0] + 6, a[1] - 10], [bx, by - 8], u, 16); box(q[0], q[1]); }
    // basket
    if (t > 18.5) { k.line([[232, -40], [bx, -30], [bx, by - 44]], pale, 3, { smooth: false }); k.line([[bx - 30, by], [bx, by - 46], [bx + 30, by]], pale, 3, { smooth: false }); if (onB) box(bx, by - 8); k.poly([[bx - 38, by - 6], [bx + 38, by - 6], [bx + 26, by + 34], [bx - 26, by + 34]], '#B98A62'); }
    });
    // curtain frame
    for (const s of [-1, 1]) { const w = k.max(70, k.W / 2 - 560); for (let i = 0; i < 6; i++) { const x = s * (X - w * i / 6), x1 = s * (X - w * (i + 1) / 6); k.poly([[x, k.T], [x1, k.T], [x1 + s * 6 * k.sin(t + i), k.B], [x, k.B]], i % 2 ? '#A32A4E' : '#C23A5C'); } }
    // audience from behind: rows, then hands
    const clap = k.pulse(t, 37, 50, 1.2), laugh = k.pulse(t, 15, 19, .8) * .6; for (let j = 0; j < (k.tall ? 5 : 2); j++) for (let i = 0; i < 17; i++) { const x = (i - 8) * (112 + j * 24) + (j % 2) * 56, y = 415 + j * 92 - (clap + laugh) * 5 * k.abs(k.sin(t * 9 + i * 2)), r = 30 + j * 7, h = k.mix(k.pick(['#2A1D1A', '#7A3E22', '#C9CED6', '#B5482A', '#1E1A26'], i + j * 20), mid, .3), c = k.mix(k.pick([pop, deep, soft, bg2, '#D9A227'], i + j * 11), mid, .5); k.blob([[x - r * 2, y + 120], [x - r * 1.6, y + 40], [x, y + 20], [x + r * 1.6, y + 40], [x + r * 2, y + 120]], c); k.oval(x, y, r, r * 1.12, 0, h); if (i % 4 === 1) k.circle(x, y - r * 1.1, r * .5, h); if (clap > 0) { const d = 13 + 11 * k.sin(t * 15 + i * 1.7), hy = y - 50 * clap + 50 * (1 - clap); for (const s of [-1, 1]) k.oval(x + r * 1.5 + s * d * .8, hy, 10, 17, s * .3, k.mix('#E0A57F', mid, .3)); } }
    k.vignette(deep, .45);
  },
};
