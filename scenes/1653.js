export default {
  uk: 'У цій трубці місто нарешті симетричне',
  en: 'In this tube the city is symmetrical at last',
  draw(g, t, k) { // kaleidoscope: six honest slices, six liars
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, R = 452, N = 6, W = k.PI / N;
    k.bg(k.mix(deep, mid, .5)); k.circle(0, 0, 1800, k.rad(0, 0, 430, 1250, k.mix(mid, bg, .4), k.mix(mid, deep, .25))); const Z = k.tall ? .84 : 1; k.at(0, 0, 0, Z, () => {
    // the hand turns the tube in clicks; everything inside slides, then tumbles
    const tw = k.keys(t, [[2, 0], [5, 1], [11, 1], [14.5, 2], [21, 2], [23, 3], [25, 4], [31, 4], [35, 5.6], [41, 5.6], [44, 4.6], [56, 4.6], [59, 5.4]]), rot = tw * .42, slip = q => tw * q + .05 * k.sin(t * .8 + q);
    const slice = () => { // world drawn once in a wedge along +x, |angle| < W
      const p = k.mix(bg2, pale, .3); k.poly([[0, 0], [900, -900 * .6], [900, 900 * .6]], p); const a = slip(.9);
      // houses marching to the centre
      const house = (x, a0, c, h, w, z) => k.at(k.cos(a0) * x, k.sin(a0) * x, a0, z, () => { k.box(0, -w / 2, h, w, c); k.poly([[h, -w / 2 - 10], [h + 44, 0], [h, w / 2 + 10]], k.mix(c, deep, .45)); k.range(2, j => { for (const q of [-1, 1]) k.box(20 + j * 34, q * w * .24 - 8, 20, 16, j % 2 ? glow : pale, [0, 8, 8, 0]); }); });
      const C = [pop, '#C9563A', '#7A8A4A', '#A8405A', '#E8A83A'], h = 88; k.range(3, i => { const x = 90 + ((i * 160 + tw * 110) % 480) - 60, z = k.E.soft(k.clamp((x - 32) / 120)); if (z > .01) { house(x, 0, C[(i * 2) % 5], h, 84, z); house(x + 70, W, C[(i * 2 + 1) % 5], h * .8, 96, z); house(x + 70, -W, C[(i * 2 + 1) % 5], h * .8, 96, z); } });
      // the tram bends into a ring at one radius
      const tr = 330 - 40 * k.sin(tw * 1.1); k.g.beginPath(); k.g.arc(0, 0, tr, -W - .1, W + .1); k.g.strokeStyle = '#D8433F'; k.g.lineWidth = 74; k.g.stroke(); k.g.strokeStyle = pale; k.g.lineWidth = 8; k.g.stroke(); k.range(5, i => { const q = -W - .1 + ((i / 5 + tw * .3) % 1) * (W * 2 + .2); k.at(k.cos(q) * (tr + 14), k.sin(q) * (tr + 14), q, 1, () => k.box(-13, -24, 26, 48, glow, 5)); });
      // a walker, a pigeon, an umbrella, a cat's back
      const px = 205 + 70 * k.sin(tw * 2.1); k.at(px, 26 * k.sin(tw * 3), k.PI / 2 + tw * .8, .9, () => { const w = .5 * k.sin(tw * 6 + t * 1.6); for (const q of [-1, 1]) k.line([[0, 4], [q * 26 * w, 56]], '#3A4F6A', 13); k.blob([[-17, -44], [17, -44], [24, 12, 1], [-24, 12, 1]], '#F2C94A'); k.circle(0, -60, 19, '#E3A988'); k.oval(0, -72, 30, 7, 0, deep); k.box(-16, -92, 32, 22, deep, 6); }); k.at(120 + 40 * k.sin(tw * 1.7), 14 * k.cos(tw * 2.4), tw * 1.4, .9, () => { k.range(6, i => k.poly([[0, 0], [k.cos(i * 1.047) * 58, k.sin(i * 1.047) * 58], [k.cos(i * 1.047 + 1.047) * 58, k.sin(i * 1.047 + 1.047) * 58]], i % 2 ? pale : pop)); }); k.at(432, 60 * k.sin(tw * 1.3 + t * .3), .4 + tw, 1, () => k.bird(0, 0, 74, { pose: 'fly', flap: t * 2.4, color: '#8C99AE' })); k.circle(60 + 12 * k.sin(tw * 5), 0, 26, glow);
      k.range(5, i => { const q = 80 + 380 * k.rand(i), v = (k.rand(i + 9) - .5) * q * .9 + 12 * k.sin(t * .7 + i + tw * 2); k.at(q, v, tw * 2 + i, 1, () => k.poly([[-13, -9], [15, -4], [0, 15]], [pale, '#E8A83A', pop][i % 3])); }); };
    // rarely, a real eye looks from the other end of the tube
    const eye = k.pulse(t, 45.5, 55.5, 1.6);
    k.clip(c => c.arc(0, 0, R, 0, k.TAU), () => { k.range(N, i => { for (const m of [1, -1]) k.at(0, 0, rot + i / N * k.TAU, [1, 1], () => k.at(0, 0, W * m, [1, m], () => k.clip([[0, 0], [k.cos(W) * 620, -k.sin(W) * 620 - 2], [620, 0], [620, 1.5], [0, 1]], () => { k.at(0, 0, 0, 1, slice); }))); });
      if (eye > 0) { k.alpha(eye, () => { k.circle(0, 0, 200, k.rad(0, 0, 150, 204, '#F6E6D0', k.a('#F6E6D0', 0))); const op = eye * (1 - k.pulse(t, 50, 50.7, .3)), L = [[-168, 6, 1], [-70, -88 * op], [40, -96 * op], [168, 0, 1], [60, 76 * op], [-60, 78 * op]]; k.blob(L.map(([x, y, c]) => [x * 1.1, y * 1.16, c]), '#8A5A44'); k.clip(L, () => { k.box(-200, -200, 400, 400, '#FFFFFF'); const ix = 34 * k.sin(t * 1.6); k.circle(ix, -4, 72, '#8A5A2A'); k.range(20, i => k.line([[ix + k.cos(i * .314) * 34, -4 + k.sin(i * .314) * 34], [ix + k.cos(i * .314) * 68, -4 + k.sin(i * .314) * 68]], k.a(glow, .5), 4)); k.circle(ix, -4, 34, '#1E1210'); k.circle(ix - 20, -28, 15, '#FFFFFF'); }, true); k.range(7, i => { const u = i / 6, x = -120 + 240 * u, y = -96 * op * k.sin((.12 + .76 * u) * k.PI) - 8; k.line([[x, y], [x * 1.2, y - 30]], '#4A2A1E', 8); }); }); }
      k.g.fillStyle = k.rad(0, 0, 300, R, k.a(deep, 0), k.a(deep, .45)); k.g.fillRect(-R, -R, 2 * R, 2 * R); });
    // the tube: cardboard rings, tape, a child's fingers
    k.circle(0, 0, R + 34, null, '#B9603A', 70); k.circle(0, 0, R + 34, null, k.grain('#5A2A1A', 40, 40, 330, 420), 70); k.circle(0, 0, R + 6, null, glow, 9); k.circle(0, 0, R + 66, null, k.mix('#B9603A', deep, .45), 10); k.range(24, i => { const a = i / 24 * k.TAU + rot; k.at(k.cos(a) * (R + 36), k.sin(a) * (R + 36), a, 1, () => k.poly([[-14, 0], [0, -11], [14, 0], [0, 11]], i % 2 ? pale : pop)); });
    for (const s of [-1, 1]) { const a = (s < 0 ? k.PI - (k.tall ? 1.02 : .5) : k.tall ? 1.02 : .5) + (rot % .42 > .01 ? 0 : 0) + .22 * k.sin(tw * k.PI * 2); const AP = [R + 420, R + 900, R + 1500].map(q => [k.cos(a) * q, k.sin(a) * q]); k.tube(AP, 113, '#F2D16B'); k.hand(k.cos(a) * (R + 210), k.sin(a) * (R + 210), 210, { skin: '#E9B08C', sleeve: '#F2D16B', rot: a + k.PI, flip: s < 0, pose: 'grip' }); } });
  },
};
