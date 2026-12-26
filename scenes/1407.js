export default {
  uk: 'Ластівки низько, видно чужі шнурки',
  en: 'Swallows fly low enough to read shoelaces',
  draw(g, t, k) { // through a swallow's eyes, at knee height
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, up = k.seg(t, 45, 54, 'io'), d = t * 2.6, sw = 150 * k.sin(t * .62) + 60 * k.sin(t * 1.4), roll = -.1 * k.cos(t * .62) - .05 * k.cos(t * 1.4), H = -30 + 760 * up;
    k.bg(k.mix(bg2, pale, .5), bg2, bg);
    k.at(0, 0, roll, 1.12, () => {
      k.box(-1500, -1500, 3000, 1500 + H, k.lin(0, H - 1100, 0, H, k.mix(mid, bg, .3), k.mix(bg2, pale, .6))); k.glow(420, H - 300, 500, glow, .8);
      k.range(5, i => { const x = -900 + i * 460 - sw * .1, y = H - 420 - (i % 2) * 150 + 30 * k.osc(t, 30, i * .2); k.cloud(x, y, 420, k.mix(pale, mid, .1 + .5 * up), k.mix(mid, deep, .3)); });
      k.range(13, i => { const x = -1100 + i * 180 - sw * .16, h = 150 + 190 * k.rand(i); k.box(x, H - h, 184, h + 4, k.mix(bg, mid, .35 + .15 * (i % 3))); k.range(6, j => k.box(x + 28 + (j % 3) * 48, H - h + 24 + k.floor(j / 3) * 60, 22, 32, k.mix(mid, deep, .3 * k.rand(j + i)))); });
      const V = -sw * .25; k.box(-1500, H, 3000, 1800, k.lin(0, H, 0, H + 600, k.mix(bg, mid, .3), k.mix(soft, pale, .3)));
      const G = (x, z) => [V + (x - sw * 1.1) / z, H + 210 / z]; // z: 1 near, large far
      for (let i = -12; i <= 12; i++) k.poly([G(i * 170 - 3, .22), G(i * 170 - 3, 14), G(i * 170 + 3, 14), G(i * 170 + 3, .22)], k.a(mid, .45)); for (let i = 0; i < 14; i++) { const z = ((i * 1.0 - d * .62) % 14 + 14) % 14 + .22; k.line([G(-2400, z), G(2400, z)], k.a(mid, k.min(.4, 1 / z)), k.min(9, 5 / z)); }
      // whoever is on the way
      const N = 13, gap = 1.3, L = []; k.range(N, i => { const cyc = N * gap, raw = i * gap - d * .62 + 6.5, n = k.floor(raw / cyc), z = raw - n * cyc; if (z > .2) L.push([z, i + n * 17 + 400, (i & 1 ? 1 : -1) * (190 + 260 * k.rand(i + n * 7 + 300))]); });
      L.sort((a, b) => b[0] - a[0]).forEach(([z, n, x]) => { const [X0, Y] = G(x, z), X = X0 + k.sin(x) * 0 + (x > 0 ? 1 : -1) * (n % 5 === 4 ? 4700 : 3300) * k.max(0, 1 - z) ** 1.6, h = 820 / z, r = k.rand(n), wd = d * 40 + n * 90, f = r > .5 ? 1 : -1, al = k.clamp((cycl(z)) * 1.4); k.alpha(al, () => {
        k.shadow(X, Y, h * .16, h * .03);
        if (n % 5 === 2) { k.beast(X, Y, h * .42, { look: { kind: 'dog', color: k.pick(['#C98F5A', '#4A4438', '#E9DCC0'], n), collar: pop }, pose: 'walk', dist: t * h * .5, face: f, tongue: 1, tilt: -.2 }); return; }
        if (n % 5 === 4) { for (const q of [-1, 1]) { k.circle(X + q * h * .24, Y - h * .17, h * .165, null, deep, h * .02); k.range(6, j => { const a = j / 6 * k.TAU + t * 3 * f; k.line([[X + q * h * .24, Y - h * .17], [X + q * h * .24 + k.cos(a) * h * .16, Y - h * .17 + k.sin(a) * h * .16]], k.a(deep, .5), h * .004); }); } k.line([[X - h * .24, Y - h * .17], [X - h * .06, Y - h * .4], [X + h * .16, Y - h * .4], [X + h * .24, Y - h * .17]], pop, h * .022, { smooth: false }); const c = t * 3; k.person(X - f * h * .06, Y, h, { face: f, look: { topC: '#3F7F88' }, hip: [0, -.06], lean: .3, feet: [[.07 + .06 * k.cos(c), -.13 + .06 * k.sin(c)], [.07 - .06 * k.cos(c), -.13 - .06 * k.sin(c)]], hands: [[.26, -.52], [.26, -.52]] }); return; }
        k.person(X, Y, h * (n % 4 ? 1 : .8), { view: n % 3 ? 'side' : 'back', face: f, pose: n % 3 === 1 ? 'stand' : 'walk', dist: t * h * .42, look: { kid: n % 4 ? 0 : 1, style: ['short', 'bob', 'bun', 'curly'][n % 4], top: ['jacket', 'coat', 'coat', 'tee'][n % 4], topC: k.pick([pop, '#3F7F88', '#D9A227', '#6D5A9C', '#E8E0CC'], n), bot: r > .6 ? 'shorts' : 'pants', botC: k.pick(['#3D4A6B', '#6B5B4B', '#8A9468'], n + 3), shoe: k.pick(['#D2453F', pale, '#3A2622'], n + 5), skin: k.pick(['#E0A57F', '#8A5A3E', '#F0C3A3'], n), legs: '#E0A57F' } }); if (z < 3) for (const s of [-1, 1]) k.line([[X + s * h * .02, Y - h * .02], [X + s * h * .05, Y - h * .004]], pale, h * .006);
      }); });
      function cycl(z) { return (N * gap - z) / 2; }
      // two swallows ahead
      k.range(2, i => { const x = (i ? 190 : -120) + 110 * k.sin(t * .8 + i * 2), y = H * .5 + 30 - 60 * i + 46 * k.sin(t * 1.3 + i) - 90 * up, a = .5 * k.sin(t * (i ? 7 : 6) * k.seg(k.sin(t * .9 + i), -.4, .2)); k.at(x, y, .35 * k.cos(t * .8 + i * 2), 1.25 - i * .4, () => { for (const S of [-1, 1]) { k.blob([[0, -8, 1], [S * 46, -30 - 46 * a], [S * 118, -8 - 90 * a, 1], [S * 44, 0 - 22 * a]], '#26364A'); k.poly([[S * 2, 14], [S * 22, 62], [S * 9, 24]], '#26364A'); } k.oval(0, 2, 13, 22, 0, '#33475E'); k.circle(0, -14, 10, '#26364A'); }); });
    });
    // our own wings
    const f = .5 * k.sin(t * 6.2) * k.seg(k.sin(t * .9 + 1), -.5, .3) + .1; for (const S of [-1, 1]) { const w = [[S * 230, 620], [S * 440, 330 - 150 * f], [S * 700, 170 - 330 * f], [S * 980, 200 - 420 * f, 1], [S * 760, 380 - 230 * f], [S * 520, 620]], q = k.tall ? w.map(p => [p[0] * .56, p[1] + 420]) : w; k.blob(q, '#26364A'); k.clip(q, () => { const m = p => (k.tall ? [p[0] * .56, p[1] + 420] : p); for (let i = 0; i < 9; i++) { const u = i / 8, a = [S * k.lerp(300, 930, u), k.lerp(420, 190 - 380 * f, u) - 30 * k.sin(u * k.PI)], b = [S * k.lerp(520, 1000, u), k.lerp(700, 420 - 250 * f, u)]; k.tube([a, [k.lerp(a[0], b[0], .5) + S * 26, k.lerp(a[1], b[1], .5)], b].map(m), [16, 66, 58], i % 2 ? '#1E2C40' : '#30435C'); k.line([a, b].map(m), '#4D6480', 3); } for (let j = 0; j < 7; j++) { const u = j / 6; k.oval(...m([S * k.lerp(330, 880, u), k.lerp(420, 215 - 370 * f, u) - 46 * k.sin(u * k.PI)]), 54, 30, S * -.5, j % 2 ? '#3A506B' : '#2C3E56'); } }, true); k.blob(q, k.grain(k.a('#0F1B2A', .8), S * 600, 250, S * 380, 620)); }
    k.vignette(mid, .35);
  },
};
