const R = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export default {
  uk: 'Равлик живе сам, а світло лишає всюди',
  en: 'Lives alone and leaves the light on in every room',
  draw(g, t, k) { // macro: a snail closes the house for the night
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, leaf = k.mix('#3E7E6E', bg2, .55);
    k.bg(deep, bg, k.mix(bg2, '#2E5A66', .4)); R(9, i => k.circle(-820 + i * 205 + 10 * k.wob(t, i, .2), -300 + (i * 173) % 420, 60 + 50 * k.rand(i), k.a(i % 2 ? '#4E8F7A' : mid, .14))); k.glow(-420, -420, 520, pale, .3);
    k.at(-20, k.tall ? 0 : -52, 0, k.tall ? 1.12 : 1.3, () => {
    // leaf blade
    const L = x => 300 - 60 * k.sin((x + 900) / 620) + 5 * k.osc(t, 6) * x / 700; const top = R(40, i => { const x = -1200 + i * 62; return [x, L(x)]; }); k.poly([...top, [1300, 1200], [-1300, 1200]], leaf); k.poly([...top, [1300, 1200], [-1300, 1200]], k.grain(k.a(deep, .85), 0, 300, 80, 640)); k.line(top, k.light(leaf, .16), 9); R(12, i => k.line([[-900 + i * 170, L(-900 + i * 170) + 10], [-860 + i * 175, 420], [-760 + i * 185, 700]], k.a(pale, .13), 7));
    // three drops of dew
    R(4, i => { const x = [-430, -350, 420, 505][i], r = [30, 17, 24, 38][i], y = L(x) - r * .72; k.oval(x, y, r, r * .84, 0, k.a('#BFE0E8', .4)); k.oval(x, y, r, r * .84, 0, k.grain(k.a(deep, .5), x, y, x - r, y + r)); k.circle(x - r * .3, y - r * .3, r * .2, pale); });
    const inn = k.keys(t, [[5, 0], [13, 1, 'soft'], [51.6, 1], [53.4, .32], [60, .3]]), cx = 60, cy = L(60) - 262, ext = 1 - inn;
    // foot and head draw back into the door
    const hx = k.lerp(-96, -455, ext), hy = L(hx) - k.lerp(40, 74, ext), body = k.mix('#C9A08A', bg2, .3); { const F = [[190, L(190) - 2], [70, L(70) - 34 * ext - 12], [-120, L(-120) - 64], [hx + 60, hy - 14], [hx - 6, hy - 40], [hx - 50, hy - 4], [hx - 34, L(hx - 34) - 2, 1], [0, L(0) + 2]]; for (const [a, b, l] of [[-30, .0, 150], [6, .3, 134]]) { const wv = 14 * k.osc(t, 3.2, b), h2 = l * ext ** .7 * (t > 51 ? k.seg(t, 53, 55) * .8 + .2 : 1), e = [hx + a - 26 + wv, hy - 30 - h2]; k.tube([[hx + a * .6, hy - 14], [hx + a - 6, hy - 30 - h2 * .5], e], [24, 15, 12], a > 0 ? k.dark(body, .16) : body); k.circle(e[0], e[1], 17, body); k.circle(e[0] - 5, e[1] - 1, 9 * k.blink(t, a), deep); k.circle(e[0] - 8, e[1] - 4, 2.6, pale); }
      k.blob(F, body); k.blob(F, k.grain(k.a('#6E3E4E', .8), 0, 200, 60, 330)); for (const a of [-44, -26]) k.tube([[hx + a, hy + 16], [hx + a - 22 * ext, hy + 38]], [12, 8], body); k.line([[hx - 40, hy + 12], [hx - 26, hy + 18], [hx - 12, hy + 12]], '#6E3E4E', 4); }
    // shell: a house on one endless staircase
    const br = 1 + .008 * k.osc(t, 5), r0 = 250, turns = 2.6, rad = u => r0 * Math.exp(-u * 2.25) , ang = u => 2.45 - u * turns * k.TAU, P = (u, f) => { const r = rad(u), r2 = rad(u + 1 / turns), m = k.lerp(r, r2, f), a = ang(u); return [k.cos(a) * m, k.sin(a) * m]; };
    k.shadow(cx, L(cx) + 6, 250, 26); k.at(cx, cy, 0, br, () => {
      const sh = k.mix('#B9785E', bg2, .22), out = R(70, i => P(i / 69 * (1 / turns), 0)), seam = out[69]; k.blob([[-235, 130], [-262, 210], [-190, 262], [-60, 256], [40, 240], [10, 120]], sh); k.poly(out, sh); k.circle(0, 0, 214, sh); const all = [...R(60, i => P(i / 59 / turns, 0))]; k.poly(all, k.grain(k.a('#4E2438', .9), -60, -90, 150, 230));
      // growth ribs and a lit rim: the outer coil is not a plain ball
      const ribs = c => { for (let i = 0; i < 40; i++) { const a = 2.9 + i * .085, r1 = 246, r2 = 132; k.line([[k.cos(a) * r1, k.sin(a) * r1], [k.cos(a + .07) * 190, k.sin(a + .07) * 190], [k.cos(a + .05) * r2, k.sin(a + .05) * r2]], i % 5 === 0 ? k.a('#5E2A3E', .5) : k.a('#5E2A3E', .22), i % 5 === 0 ? 6 : 3); } k.line(R(26, i => { const a = 3.35 + i * .062; return [k.cos(a) * 200, k.sin(a) * 200]; }), k.a('#FFE3CE', .38), 13); }; k.clip(c => c.arc(0, 0, 214, 0, k.TAU), ribs); k.circle(0, 0, 212, k.grain(k.a('#4E2438', .85), 20, -60, 190, 150));
      const lip = [[-235, 130], [-262, 210], [-190, 262], [-60, 256], [40, 240], [10, 120]]; k.blob(lip, sh); k.blob(lip, k.grain(k.a('#4E2438', .8), -120, 150, -60, 280)); k.line([[-214, 128], [-252, 176], [-250, 226], [-196, 256], [-110, 260]], k.light(sh, .28), 12);
      // chambers
      const N = 15, off = i => 14.5 + i * 2.5; for (let i = 0; i < N; i++) { const u0 = i * .064 + .004, u1 = u0 + .058, on = 1 - k.seg(t, off(i), off(i) + .5) + (i === 0 ? k.seg(t, 57, 57.7) : 0), pts = [...R(9, j => P(k.lerp(u0, u1, j / 8), .1)), ...R(9, j => P(k.lerp(u1, u0, j / 8), .84))], c = P((u0 + u1) / 2, .48), sz = rad(u0) / r0; k.poly(pts, k.mix('#33182E', i % 3 === 1 ? '#F2C08A' : glow, .95 * on)); if (on > .05) k.poly(pts, k.grain(k.a('#B5487A', .5 * on), ...P(u0, .4), ...P(u1, .9)));
        k.clip(pts, () => { const a = ang((u0 + u1) / 2) + k.PI / 2, ink = k.mix(deep, '#5E2A3E', on); k.at(c[0], c[1], a + (k.sin(ang(u0)) > -.2 ? k.PI : 0) * 0 - k.PI, sz, () => { k.box(-70, 34, 140, 60, ink); if (i % 5 === 0) { k.box(-46, 8, 56, 9, ink, 3); k.box(-40, 12, 6, 26, ink); k.box(0, 12, 6, 26, ink); k.box(24, -8, 7, 44, ink); } if (i % 5 === 1) { k.box(-44, 14, 82, 22, ink, 8); k.oval(-30, 10, 16, 9, 0, pale); } if (i % 5 === 2) { R(4, j => k.box(-40 + j * 20, -20 + (j % 2) * 8, 13, 56, k.mix(ink, [pop, pale, '#D9586A', soft][j], .5 * on + .1))); } if (i % 5 === 3) { k.box(-30, 4, 46, 32, ink, 8); k.steam(-6, 2, { h: 46, w: 9, alpha: .5 * on, color: pale }); } if (i % 5 === 4) { k.circle(0, 2, 24, null, ink, 7); k.line([[0, 2], [0, -14]], ink, 5); k.line([[0, 2], [10, 6]], ink, 5); } k.line([[8, -60], [8, -32]], ink, 4); k.poly([[-6, -32], [22, -32], [30, -16], [-14, -16]], on > .3 ? pop : ink); }); }); }
      k.line(R(90, i => P(i / 89 * 1.05, 0)), k.mix('#5E2A3E', bg, .3), 7); if (t < 57 || true) k.range(3, i => k.line(R(12, j => P(.02 + j * .02 + i * .1, .03)), k.a(pale, .18), 5));
      // the lamp bearer: a small light going up
      const uu = k.clamp((t - 14) / 2.5, 0, N) * .064; if (t > 13 && t < 52) { const p = P(uu, .5), a = k.min(k.seg(t, 13, 14), 1 - k.seg(t, 51, 52)), s2 = rad(uu) / r0; k.circle(p[0], p[1], 8 * s2 + 3, k.a('#FFE9B8', a)); k.glow(p[0], p[1], 120 * s2 + 30, '#FFE2A8', .8 * a); }
      const lit = 1 - k.seg(t, 14, 52); k.glow(0, 0, 420, glow, .4 * lit); if (t > 57) k.glow(...P(.03, .5), 190, glow, .6 * k.seg(t, 57, 58));
    });
    k.tube([[-1000, k.B + 60], [-700, 420], [-560, 100], [-590, -160]], [70, 50, 26, 3], k.dark(leaf, .6)); k.tube([[960, k.B + 60], [800, 380], [640, 160], [690, -40]], [80, 56, 30, 3], k.dark(leaf, .6)); }); k.vignette(deep, .6);
  },
};
