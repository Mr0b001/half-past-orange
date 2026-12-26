export default {
  uk: 'Помилка почалась на першому ґудзику',
  en: 'The mistake began at the first button',
  draw(g, t, k) { // macro: a shirt front, buttoned from below, one step off
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, dy = 158, C = k.mix('#7FA3CC', pale, .35), Cd = k.mix(C, deep, .45), S = '#D9A27C', B = i => 270 - i * dy, HEM = 372, TOP = -470;
    k.bg(k.mix(bg, soft, .4), bg2); // neck, then trousers
    k.box(-190, k.T, 380, 900, k.dark(S, .08)); k.box(-190, k.T, 380, 900, k.grain(k.dark(S, .3), 0, -600, 260, -420)); if (k.tall) k.blob([[-300, -1150], [300, -1150], [250, -880], [0, -790], [-250, -880]], S); k.box(k.L, HEM - 330, k.W, k.B + 400, deep); 
    // three acts: wrong (hole i takes button i+1), discovery, undone and right
    const w = i => k.seg(t, 3 + i * 3.6, 5 + i * 3.6), un = i => k.seg(t, 28 + (3 - i) * 1.6, 29 + (3 - i) * 1.6), r = i => k.seg(t, 38 + i * 3.3, 39.6 + i * 3.3), V = dy * k.seg(t, .6, 2.6) * (1 - k.seg(t, 34.4, 37)), notice = k.pulse(t, 19.5, 27.5, .7), br = 5 * k.osc(t, 3.8) + 12 * k.pulse(t, 21, 24, 1);
    const wr = b => (b > 0 ? w(b - 1) * (1 - un(b - 1)) : 0), join = b => k.max(wr(b), r(b)), all = [0, 1, 2, 3, 4].map(join);
    // left panel with the buttons
    k.box(k.L, TOP, -20 - k.L, HEM - TOP, C); for (let i = 1; i < 17; i++) k.line([[-90 - i * 74, TOP], [-90 - i * 74 - br, 0], [-90 - i * 74, HEM]], k.a('#FFFFFF', .6), 22, { cap: 'butt' });  k.box(-146, TOP, 126, HEM - TOP, k.mix(C, '#FFFFFF', .2)); k.line([[-134, TOP], [-134, HEM]], k.a(Cd, .6), 3, { dash: [14, 10], smooth: false }); k.line([[-32, TOP], [-32, HEM]], k.a(Cd, .6), 3, { dash: [14, 10], smooth: false });
    const btn = (x, y, s = 1, a = 0) => k.at(x, y, a, s, () => { k.circle(5, 7, 41, k.a(deep, .3)); k.circle(0, 0, 40, '#D8456A'); k.circle(0, 0, 40, k.grain('#8C2447', -8, -10, 40, 40)); k.circle(0, 0, 29, null, k.a('#7A1F3B', .5), 5); for (const [p, q] of [[-9, -9], [9, -9], [-9, 9], [9, 9]]) k.circle(p, q, 5.5, '#5A1530'); k.line([[-9, -9], [9, 9]], pale, 4); k.line([[9, -9], [-9, 9]], pale, 4); k.oval(-16, -22, 11, 5, -.6, k.a('#FFFFFF', .6)); });
    // where the right front's edge runs at each height
    const edge = y => { const f = (270 - y) / dy, i = k.clamp(k.floor(f), 0, 3), u = k.clamp(f - i), v = f < 0 ? all[0] * (1 - k.clamp(-f) * .3) : f > 4 ? all[4] * (1 - k.clamp(f - 4) * .5) : k.lerp(all[i], all[i + 1], k.E.soft(u)); return k.lerp(170, -150, v) - br; }, pts = []; for (let y = TOP - V; y <= HEM - V + 1; y += (HEM - TOP) / 40) pts.push([edge(y), y]);
    k.poly([[-22, TOP], ...pts.map(([x, y]) => [x + 6, y]), [-22, HEM - V]], '#FFFFFF'); k.poly([[-22, TOP], ...pts.map(([x, y]) => [x + 6, y]), [-22, HEM - V]], k.grain(k.a(mid, .5), 40, 0, 230, 0)); // vest in the gap
    k.range(5, b => btn(-84, B(b), 1, .1 * k.wob(t, b, .4)));
    const flap = [...pts, [k.R + 60, HEM - V], [k.R + 60, TOP - V]]; k.poly(flap.map(([x, y]) => [x - 20, y + 15]), k.a(deep, .22)); k.poly(flap, C); k.clip(flap, () => { const q = pts.filter((_, j) => j % 2 === 0); for (let i = 0; i < 11; i++) k.line(q.map(([x, y]) => [k.lerp(x, 60, i / 26) + 172 + i * 74, y]), k.a('#FFFFFF', .6), 22, { cap: 'butt' }); k.line(q.map(([x, y]) => [x + 14, y]), k.a(Cd, .7), 3, { dash: [14, 10] }); k.line(q.map(([x, y]) => [x + 118, y]), k.a(Cd, .7), 3, { dash: [14, 10] }); k.box(260, TOP - V, k.R, HEM - TOP, k.grain(k.a(Cd, .6), 300, 0, 980, 300)); });
    // collar wings: they should be level
    const wing = (s, y) => { const c = [[s * 6 + (s > 0 ? k.max(-30, edge(TOP - V + 30)) * .3 : -20), y - 6], [s * 200, y - 120], [s * 330, y - 60], [s * 250, y + 96], [s * 150, y + 120]]; k.poly(c.map(([a, b]) => [a, b + 12]), k.a(deep, .2)); k.poly(c, k.mix(C, '#FFFFFF', .3)); k.poly(c, null, k.a(Cd, .5), 4); }; wing(-1, TOP + 14); wing(1, TOP + 14 - V);
    // holes, and buttons that found a hole
    for (let i = 0; i < 5; i++) { const y = B(i) - V, x = edge(y) + 66, on = V > 80 ? (i < 4 ? wr(i + 1) : 0) : r(i); k.at(x, y, 0, 1, () => { k.box(-50, -9, 100, 18, k.mix(Cd, C, .25), 8); k.box(-42, -4, 84, 8, k.a(deep, .8), 4); k.range(8, q => { k.line([[-42 + q * 12, -8], [-42 + q * 12, -15]], k.mix(Cd, C, .3), 3); k.line([[-42 + q * 12, 8], [-42 + q * 12, 15]], k.mix(Cd, C, .3), 3); }); }); if (on > .82) btn(x, y, .7 + .3 * k.E.back(k.clamp((on - .82) / .18))); }
    // discovery: an unemployed button below, an unemployed hole above, crooked hems
    if (notice > 0) { const u = k.loop(t, 1.3); k.circle(-84, B(0), 54 + 26 * u, null, k.a(pale, notice * (1 - u)), 9); const y = B(4) - V; k.oval(edge(y) + 66, y, 70 + 26 * u, 36 + 26 * u, 0, null, k.a('#D8456A', notice * (1 - u)), 9); }
    const act = t >= 20 && t < 28 ? 3.99 - .99 * k.seg(t, 20, 26) : t < 20 ? k.clamp((t - 3) / 3.6, 0, 3.99) : t < 36 ? 3 - k.clamp((t - 28) / 1.6, 0, 3) : k.clamp((t - 38) / 3.3, 0, 4.5), ii = k.floor(act), fr = act - ii, step = t < 36 && t >= 20 ? act : ii + k.seg(fr, .62, 1), away = k.pulse(t, 18.8, 27.8, 1) + k.pulse(t, 34, 38, 1) * .4 + k.seg(t, 55, 58, 'in2'), y = B(step) - dy * (1 - k.seg(t, 34, 36.4)) + 8, ex = edge(y), pin = k.sin(fr * k.PI * 2) * 12;
    k.hand(ex + 268 + 560 * away, y + 120 + pin * .5, 300, { rot: k.PI + .36, flip: true, curl: [.42, .42 + .12 * k.sin(t * 5), .45, .55, .65], skin: S, sleeve: C, amb: 0 }); k.tube([[ex + 838 + 560 * away, y + 334], [ex + 1438 + 560 * away, y + 560]], 156, C, true);
    k.hand(-352 - 560 * away + pin, y + 130, 300, { rot: -.38, curl: [.4, .4 + .12 * k.cos(t * 5), .5, .6, .7], skin: S, sleeve: C, amb: 0 }); k.tube([[-942 - 560 * away, y + 366], [-1532 - 560 * away, y + 600]], 156, C, true);
    k.vignette(k.mix(mid, deep, .2), .35);
  },
};
