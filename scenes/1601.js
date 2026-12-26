export default {
  uk: 'Вулиця висить, доки тримається крапля',
  en: 'The street holds on for as long as the drop does',
  draw(g, t, k) { // a wet rail after the storm
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, RY = -230;
    k.bg(k.mix(bg2, pale, .4), bg2, bg); // the street itself, far out of focus
    k.range(9, i => { const x = -900 + i * 225, h = 280 + 260 * k.rand(i + 3); k.box(x, 420 - h, 190, h + 700, k.lin(x, 0, x + 190, 0, k.a(mid, 0), [.3, k.a(mid, .32)], [.7, k.a(mid, .32)], [1, k.a(mid, 0)])); }); k.range(14, i => k.circle(-820 + i * 127, 120 + 190 * k.rand(i + 9), 34 + 30 * k.rand(i), k.a(i % 4 ? pale : pop, .16 + .08 * k.osc(t, 6, i * .3)))); k.glow(-330, -60, 420, glow, .5);
    const street = u => { // drawn upright, u = walker position
      k.bg(pale, k.mix(bg2, pale, .3), bg2); k.circle(-150, -120, 40, glow); k.glow(-150, -120, 260, glow, .8); k.cloud(120 + t * 1.5, -150, 200, pale, soft);
      k.range(7, i => { const x = -330 + i * 95, h = 130 + 120 * k.rand(i + 20); k.box(x, 90 - h, 92, h + 10, k.mix([mid, pop, deep, soft][i % 4], bg, .35)); k.poly([[x - 4, 90 - h], [x + 46, 50 - h], [x + 96, 90 - h]], k.mix(deep, mid, .4)); k.range(6, j => k.box(x + 14 + (j % 3) * 24, 108 - h + k.floor(j / 3) * 38, 13, 22, k.rand(i + j) > .6 ? glow : k.mix(mid, deep, .4), 2)); });
      k.box(-600, 95, 1200, 400, k.mix(mid, soft, .25)); k.oval(20, 150, 170, 16, 0, k.a(pale, .5)); const x = -260 + u * 560; k.person(x, 158, 128, { look: { topC: '#F4C21F', top: 'longcoat', hat: 'brim', hatC: deep, boots: 1 }, pose: 'walk', dist: x + 300 }); k.beast(x - 74, 160, 34, { look: { kind: 'dog', color: deep }, pose: 'walk', dist: x + 300, wag: 1 });
    };
    const drop = (x, r, st, y, u, fall = 0) => { // r radius, st stretch of the neck
      if (r < 5) return; const c = k.clamp(fall * 9), n = r * (.62 - .3 * st) * (1 - .97 * c); st *= 1 - k.clamp(fall * 1.6); const top = RY + 34 + y, cy = top + r * (.55 + .75 * st), p = [[-n, top - 6, 1], [-n * .82, top + r * .22 * st], [-r * .97, cy - r * .12], [-r * .72, cy + r * .72], [0, cy + r], [r * .72, cy + r * .72], [r * .97, cy - r * .12], [n * .82, top + r * .22 * st], [n, top - 6, 1]].map(q => [q[0] + x, q[1], q[2]]);
      k.clip(p, () => { k.at(x, cy, 0, [r / 262, -r / 262], () => { k.g.save(); street(u); k.g.restore(); }); k.circle(x, cy, r * 1.3, k.rad(x, cy, r * .55, r * 1.12, k.a(deep, 0), k.a(deep, .62))); }, true);
      k.blob(p, null, k.a(deep, .4), 3); k.blob([[-.74, -.12], [-.6, -.42], [-.46, -.5], [-.44, -.3], [-.56, -.02], [-.7, .08]].map(q => [x + q[0] * r, cy + q[1] * r]), k.a('#FFFFFF', .82)); k.oval(x - r * .63, cy + r * .24, r * .05, r * .08, -.2, k.a('#FFFFFF', .8)); k.line([[x + r * .1, cy + r * .9], [x + r * .5, cy + r * .7], [x + r * .76, cy + r * .4]], k.a('#FFFFFF', .5), r * .05);
    };
    const T = [0, 25.6, 51.2], A = i => { const s = t - T[i], F = 25.6; if (s < 0) return; const gr = i ? .16 + .84 * k.seg(s, .5, 23, 'soft') - k.settle(s, 0, .05, 3, 4) : .5 + .5 * k.seg(s, 0, 22, 'soft'), r = 262 * gr, st = .25 + .3 * gr + .45 * k.seg(s, 22, F, 'in2') + .02 * k.osc(t, 1.7) * gr, f = k.max(0, s - F); drop(26 * k.settle(t, 43.5, 1, .9, .9) * gr, r * (1 - .1 * k.clamp(f * 3)), st + k.settle(s, F, .3, 4, 5), 1700 * f * f, i ? .5 + s / 50 : s / 50, f); }; k.range(3, A);
    k.range(7, i => { const x = [-720, -560, -400, -285, 300, 430, 640][i], m = i === 3 ? k.seg(t, 9, 14, 'in2') : i === 4 ? k.seg(t, 33, 38, 'in2') : 0; if (m < 1) drop(x * (1 - m), 30 + 26 * k.rand(i + 2) + t * .3, .3 + .03 * k.osc(t, 2, i * .3) + k.settle(t, 43.5, .35, 2.6, 1.6), 0, .3); });
    // the rail
    k.box(k.L, RY - 70, k.W, 104, k.mix(deep, mid, .45), 0); k.box(k.L, RY - 70, k.W, 104, k.grain(deep, 0, RY - 30, 0, RY + 50)); k.box(k.L, RY - 52, k.W, 12, k.a(pale, .75)); k.range(16, i => k.oval(-860 + i * 115, RY - 66, 14 + 16 * k.rand(i), 7, 0, k.a(pale, .8)));
    const bx = k.keys(t, [[40, -1100], [43.5, -300, 'out'], [56, -300], [58.5, 900, 'in']]); const pe = k.seg(t, 43.1, 43.5) * (1 - k.seg(t, 55.9, 56.3)); k.at(bx, RY - 70 - 62 * (1 - pe), 0, 1, () => k.bird(0, 0, 130, { pose: 'fly', to: 'perch', u: pe, flap: t * 3, tilt: .42 * k.anti(t, 46, 47) * (1 - k.seg(t, 53, 54)) - .1 * k.pulse(t, 53.6, 55.6, .5), color: k.mix(deep, pop, .3) }));
    k.range(2, i => { const s = t - [25.6, 51.2][i]; if (s > .55 && s < 2) k.range(9, j => { const a = -k.PI * (.15 + .7 * k.rand(j)), v = 500 + 300 * k.rand(j + 4), q = s - .55; k.circle(k.cos(a) * v * q, 520 + k.sin(a) * v * q + 900 * q * q, 11, pale); }); });
  },
};
