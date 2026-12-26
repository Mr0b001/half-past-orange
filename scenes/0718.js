export default {
  uk: 'Дідусь учився на канатах',
  en: 'Grandad learned on ropes',
  draw(g, t, k) { // close-up from behind: an old bosun braids hair
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = '#8C3F22', Hd = '#5E2716', S = '#C98F6E';
    k.bg(k.mix(bg, soft, .3), bg2); k.box(k.L, 240, k.W, k.B, k.mix(pop, bg2, .45)); k.box(k.L, 226, k.W, 18, pale); // wall
    // ship in a frame, a barometer, a rope on a nail: his CV
    k.box(-480, -430, 250, 190, k.mix(mid, deep, .2), 6); k.box(-460, -410, 210, 150, k.mix(pop, pale, .5)); k.at(-355, -306, .06 * k.osc(t, 4), 1, () => { k.poly([[-60, 0], [66, 0], [44, 24], [-46, 24]], deep); k.poly([[-8, -6], [-8, -84], [-54, -10]], pale); k.poly([[2, -6], [2, -92], [48, -8]], pale); }); k.box(-460, -290, 210, 30, k.mix(pop, deep, .1));
    k.clock(400, -340, 88, { face: pale, rim: '#C98A3A', ink: deep }); k.line([[-640, -330], [-640, -300]], deep, 10); k.range(4, i => k.oval(-640, -200 + i * 6, 74 - i * 9, 108 - i * 9, 0, null, i % 2 ? '#D9B27A' : '#B98A52', 15));
    // the girl: back of head, impatient shoulders
    const fid = k.pulse(t, 18, 23, .6) * k.sin(t * 9) * .035 + k.pulse(t, 34, 37, .5) * -.06, bob = 3 * k.osc(t, 3.6), n = k.keys(t, [[2, 0], [42, 9]], 'lin'), N = 9;
    k.at(0, bob, fid, 1, () => {
      const sh = [[-150, 170], [-330, 220], [-420, 360], [-450, 700], [-450, 1200, 1], [450, 1200, 1], [450, 700], [420, 360], [330, 220], [150, 170]]; k.blob(sh, '#F4C21F'); k.blob(sh, k.grain('#B9861A', -60, 220, 330, 640)); k.tube([[0, 60], [0, 210]], 170, k.dark('#E8B48E', .1)); k.blob([[-150, 180], [0, 232], [150, 180], [170, 226], [0, 290], [-170, 226]], pale);
      for (const s of [-1, 1]) { k.circle(s * 224, -96, 46, '#E8B48E'); k.circle(s * 230, -92, 24, k.dark('#E8B48E', .15)); }
      const hd = [[-230, -110], [-214, -270], [-110, -372], [0, -392], [110, -372], [214, -270], [230, -110], [186, 40], [90, 116], [0, 130], [-90, 116], [-186, 40]]; k.blob(hd, H); k.clip(hd, () => { k.range(25, i => { const u = (i - 12) / 12, x = u * 230; k.line([[u * 60, -392], [x * 1.04, -200], [x * .8, 0], [u * 56, 96]], k.a(i % 2 ? Hd : '#B9603A', .55), 7); }); k.line([[0, -396], [0, -190]], k.a(S, .8), 6); k.blob(hd, k.grain(k.a('#3A140E', .8), -20, -200, 210, 120)); }, true);
      // braid: segments locked so far
      const seg = i => [10 * k.sin(i * 1.3) + (i / N) * 12 * k.osc(t, 3.2), 96 + i * 34]; const cnt = k.floor(n), fr = n - cnt;
      for (let i = 0; i < k.min(N, cnt + 1); i++) { const [x, y] = seg(i), s = i % 2 ? 1 : -1, w = 62 - i * 3, a = i < cnt ? 1 : fr; if (a < .25) continue; k.at(x, y, 0, 1, () => { k.blob([[-s * w, -26], [-s * w * .4, -34], [s * w * .75, 8], [s * w * .5, 34], [-s * w * .3, 24]], s > 0 ? H : '#A5522F'); k.line([[-s * w * .8, -18], [0, 0], [s * w * .55, 22]], k.a(Hd, .8), 5); k.line([[-s * w * .4, -26], [s * w * .2, -2], [s * w * .62, 12]], k.a('#C9764A', .7), 4); }); }
      const [ex, ey] = seg(k.min(n, N)), done = n >= N;
      // hands with the three loose strands
      const w = k.sin(t * 2.4), c = k.cos(t * 2.4), work = 1 - k.seg(t, 42, 43.5), L = [ex - 128 - 22 * c * work, ey + 40 + 30 * w * work], R = [ex + 128 + 22 * c * work, ey + 40 - 30 * w * work], M = [ex + 40 * w * work, ey + 150];
      if (work > .02) { const q = (p, bend) => k.tube([[ex, ey - 24], [(ex + p[0]) / 2 + bend, (ey + p[1]) / 2 - 10], p, [p[0] * .82 + ex * .18, p[1] + 120]], [50, 44, 36, 10], H); k.alpha(k.min(1, work * 2), () => { q(M, 0); q(L, -16); q(R, 16); k.tube([[ex, ey - 20], [(ex + L[0]) / 2 - 10, (ey + L[1]) / 2], L], [10, 8, 4], k.a('#C9764A', .8)); k.tube([[ex, ey - 20], [(ex + R[0]) / 2 + 10, (ey + R[1]) / 2], R], [10, 8, 4], k.a('#C9764A', .8)); }); }
      else k.tube([[ex, ey - 10], [ex + 6 * k.osc(t, 2), ey + 60], [ex - 4, ey + 110]], [40, 54, 8], H);
      const bow = k.seg(t, 45, 49, 'back'), tug = k.pulse(t, 49.5, 51, .3); if (bow > 0) k.at(ex, ey + 4, 0, bow, () => { for (const s of [-1, 1]) { k.blob([[0, 0, 1], [s * 70, -52], [s * (118 + 20 * tug), -26], [s * (112 + 20 * tug), 30], [s * 60, 34]], '#D8456A'); k.blob([[0, 0, 1], [s * 70, -52], [s * 118, -26], [s * 112, 30], [s * 60, 34]], k.grain('#8C2447', s * 10, -30, s * 90, 40)); k.tube([[0, 6], [s * 34, 60], [s * 46 + 5 * k.osc(t, 2), 118]], [18, 24, 30], '#D8456A'); } k.box(-20, -20, 40, 40, '#B2304F', 10); });
      const out = k.seg(t, 51, 54, 'in2'); for (const s of [-1, 1]) { const p = s < 0 ? L : R, hx = k.lerp(p[0], ex + s * (96 + 40 * tug), 1 - work) + s * 560 * out, hy = k.lerp(p[1], ey + 6, 1 - work) + 90 * out; k.hand(hx + s * 120, hy + 34, 215, { rot: s < 0 ? -.24 : k.PI + .24, flip: s > 0, skin: S, sleeve: '#2F4F6E', amb: 0, curl: [.45, .55 + .08 * w * work, .6, .7, .8] }); k.tube([[hx + s * 480, hy + 122], [hx + s * 1100, hy + 274]], 112, '#2F4F6E', true); }
      });
    // hand mirror: her verdict, seen over the shoulder
    const mu = k.seg(t, 52.5, 55, 'back'); if (mu > 0) k.at(330, 640 - 480 * mu, .18, 1, () => { k.tube([[0, 110], [0, 180], [0, 300]], [54, 32, 42], k.mix(pop, deep, .2)); k.hand(150, 330, 190, { rot: -2.5, flip: true, skin: '#E8B48E', sleeve: '#F4C21F', amb: 0, curl: [.6, .72, .76, .8, .84] }); k.circle(0, 0, 138, k.mix(pop, deep, .2)); k.circle(0, 0, 118, k.mix(pale, pop, .2)); k.clip(c => c.arc(0, 0, 118, 0, k.TAU), () => k.face(0, 16, 78, { look: { ...k.cast.solia, hair: H, style: 'short', skin: '#E8B48E' }, view: 'front', turn: -.3, mouth: 'open', brow: .8, gaze: [-.6, -.1], eyes: k.blink(t), amb: 0 })); k.line([[-70, -60], [-30, -96]], '#FFFFFF', 11); });
    k.vignette(mid, .35);
  },
};
