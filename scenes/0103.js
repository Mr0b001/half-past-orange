export default {
  uk: 'Вона говорить з усіма, а чує кожен окремо',
  en: 'She talks to everyone and each one hears it alone',
  draw(g, t, k) { // Aya, close-up. Her voice is a thing you can see
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, red = '#F0485A', dead = k.seg(t, 24, 25.2) * (1 - k.seg(t, 33, 34)), sip = k.pulse(t, 25.5, 32, 1.3), laugh = k.seg(t, 42, 43) * (1 - k.seg(t, 52, 54)), talk = (1 - dead) * (.55 + .45 * k.abs(k.wob(t, 3, 1.3)));
    k.bg(bg, k.mix(bg, bg2, .6)); // foam wall
    for (let y = -10; y < 12; y++) for (let x = -10; x < 11; x++) { const X = x * 120, Y = y * 120; if (X < k.L - 120 || X > k.R + 120 || Y < k.T - 120 || Y > k.B + 120) continue; const f = (x + y) & 1; k.poly(f ? [[X, Y], [X + 120, Y], [X + 60, Y + 60]] : [[X, Y], [X, Y + 120], [X + 60, Y + 60]], k.a(mid, .16)); k.poly(f ? [[X, Y + 120], [X + 120, Y + 120], [X + 60, Y + 60]] : [[X + 120, Y], [X + 120, Y + 120], [X + 60, Y + 60]], k.a(deep, .4)); }
    const onA = 1; k.box(150, -440, 300, 96, deep, 20); k.box(164, -426, 272, 68, k.mix(red, deep, .15), 12); k.glow(300, -392, 330, red, .55 * onA); k.digits(300, -392, 44, k.mix(pale, '#FFD0C8', .4), { style: 'seg' });
    // caller lamps on the desk
    const call = k.lerp((.5 + .5 * k.sin(t * 9)) * k.seg(t, 35, 35.25), 1, k.seg(t, 41, 41.4));
    // ribbons of voice
    const mx = -28, my = 78, N = 7, laughA = 1 + laugh * 1.1; for (let j = 0; j < N; j++) { const pts = [], off = (j - 3) * 13; for (let i = 0; i <= 54; i++) { const u = i / 54, x = k.lerp(mx, k.R + 60, u ** 1.15), q = t - u * 2.6, dd = k.seg(q, 24, 25) * (1 - k.seg(q, 33, 34)), am = (1 - dd) * (.3 + .7 * k.abs(k.wob(q, 3, 1.3))) * (1 + 1.2 * k.seg(q, 42, 43) * (1 - k.seg(q, 52, 54))); const env = k.min(1, u * 4) * (26 + 150 * u); pts.push([x, my + off * u * 3.4 * (.4 + am) + env * am * (k.sin(u * 17 - t * 7 + j * .2) * .6 + k.sin(u * 41 - t * 11 + j * .45) * .34)]); } k.line(pts, k.a([pop, soft, glow, pale, glow, '#F09AB8', pop][j], .9), j === 3 ? 8 : 4.5); }
    // Aya
    const lean = k.keys(t, [[0, 0], [12, 0], [15, 1], [23, 1], [25, -.8], [33, -.8], [35, 0], [40, 0], [42, -.6], [52, -.3], [57, .7]]), hx = -235 + lean * 26, hy = 10 - 12 * laugh * k.abs(k.sin(t * 6.5));
    k.glow(hx + 300, hy - 60, 560, red, .22); k.face(hx, hy, 180, { look: k.cast.aya, view: 'side', tilt: lean * .07 - .16 * laugh + .1 * sip, eyes: k.blink(t) * (1 - .7 * laugh) * (1 - .5 * dead) , mouth: [k.lerp(.25, .5, dead), 'open', k.max(k.clamp(laugh * 1.6), k.clamp((talk - .58) * 5))], brow: k.lerp(.1, .7, laugh) + .4 * k.pulse(t, 35, 40), amb: .16 });
    k.at(hx, hy, 0, 1, () => { k.range(3, i => k.line([[-46 - i * 4, 34], [-52 - i * 4, 70 + i * 10]], k.a(glow, .0), 2)); k.circle(-22, 74, 10, glow); });
    // hand with a cup during the dead air
    { const S = 200, up = k.seg(t, 26.9, 27.6) * (1 - k.seg(t, 29.8, 30.5)); const R = k.lerp(k.lerp(.28, -.2, sip), -.5, up), A = k.lerp(k.lerp(1.81, 2.35, sip), 2.48, up), sh = [hx + 20, 290], el = [sh[0] + 150 * k.cos(A), sh[1] + 150 * k.sin(A)], sl = k.mix(k.cast.aya.topC, k.ambC, .13); limb(k, sh, el, [el[0] + 250 * k.cos(R) + 6 * (1 - up), el[1] + 250 * k.sin(R)], R, S, sl, { skin: k.cast.aya.skin, sleeve: k.cast.aya.topC, pose: 'grip', amb: .16, behind: q => { // a mug, its axis across the palm
      const x = q.grip[0] - 4, w = 50, a = -.42 * S, b = .4 * S, M = [[x - w, a, 1], [x + w, a, 1], [x + w * .94, b - 16], [x + w * .7, b], [x - w * .7, b], [x - w * .94, b - 16]]; k.line([[x + w - 6, a + 34], [x + w + 40, a + 46], [x + w + 38, b - 50], [x + w - 8, b - 34]], k.dark(pop, .25), 15);
      k.blob(M, pop); k.blob(M, k.grain(k.dark(pop, .5), x + 26, 0, x - 60, 10)); k.oval(x, a, w, 13, 0, k.mix(pop, pale, .5)); k.oval(x, a + 1, w - 8, 9, 0, k.dark('#6A3A22', .2)); k.line([[x + 30, a + 30], [x + 28, b - 40]], k.a(pale, .5), 6); } }); }
    // microphone on its arm
    k.line([[430, 560], [520, 160], [300, -40], [180, 60]], deep, 24, { smooth: false }); k.circle(520, 160, 22, mid); k.circle(300, -40, 20, mid); const bz = 2 * k.sin(t * 60) * talk; k.at(96 + bz, 84, -.12, 1, () => { k.oval(0, 0, 104, 74, 0, null, k.mix(mid, soft, .3), 9); k.box(-74, -46, 150, 92, k.mix(deep, mid, .35), 44); k.clip(c => c.roundRect(-74, -46, 150, 92, 44), () => { for (let i = -9; i < 10; i++) { k.line([[i * 17 - 50, -60], [i * 17 + 50, 60]], k.a(soft, .5), 2.4); k.line([[i * 17 + 50, -60], [i * 17 - 50, 60]], k.a(soft, .5), 2.4); } }); k.box(-8, -52, 18, 104, soft, 8); });
    // desk
    k.box(k.L, 410, k.W, k.B, k.dark(bg, .3)); k.box(k.L, 404, k.W, 14, mid); k.range(12, i => { const x = -20 + i * 44, v = k.clamp(.2 + .7 * talk * k.abs(k.wob(t, i + 9, 6)) + laugh * .3); k.range(5, j => k.box(x, 476 - j * 13, 30, 9, j / 5 < v ? (j > 3 ? red : pop) : k.mix(deep, mid, .4), 3)); });
    if (k.tall) k.range(8, i => { const x = -400 + i * 114, v = .5 + .3 * k.wob(t, i + 30, .25) + (i === 3 ? .2 * laugh : 0), y = 860 - 240 * v; k.box(x - 7, 580, 14, 300, deep, 7); k.range(7, j => k.line([[x - 34, 600 + j * 43], [x - 18, 600 + j * 43]], k.a(soft, .4), 3)); k.box(x - 30, y, 60, 34, k.mix(mid, soft, .4), 8); k.box(x - 30, y + 14, 60, 5, i === 3 ? red : pale); });
    k.circle(-90, 446, 17, k.mix(deep, glow, call)); k.glow(-90, 446, 110, glow, .8 * call);
    k.vignette(deep, .6);
  },
};

// one arm: shoulder, one elbow, the hand with its own sleeve as the forearm
function limb(k, sh, el, W, r, Z, col, o) {
  const c = k.cos(r), s = k.sin(r), edge = k.dark(col, .3); k.tube([[sh[0] - 5, sh[1] + 7], [el[0] - 5, el[1] + 7]], [Z * .62, Z * .56], k.a(edge, .55)); k.tube([sh, el], [Z * .62, Z * .54], col); k.circle(el[0], el[1], Z * .27, col);
  k.clip([[el[0] - s * 2000, el[1] + c * 2000], [el[0] + s * 2000, el[1] - c * 2000], [el[0] + s * 2000 + c * 3000, el[1] - c * 2000 + s * 3000], [el[0] - s * 2000 + c * 3000, el[1] + c * 2000 + s * 3000]], () => k.hand(W[0], W[1], Z, { ...o, rot: r }));
  const a = k.atan2(sh[1] - el[1], sh[0] - el[0]); let d = r - a; while (d > k.PI) d -= k.TAU; while (d < -k.PI) d += k.TAU; const m = a + d / 2; for (const q of [-.35, .3]) k.line([[el[0] + k.cos(m + q) * Z * .24, el[1] + k.sin(m + q) * Z * .24], [el[0] + k.cos(m + q * .4) * Z * .06, el[1] + k.sin(m + q * .4) * Z * .06]], k.a(edge, .7), Z * .022);
}
