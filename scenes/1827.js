const arm = (k, x, y, s, o) => { if (o.sleeve) k.at(x, y, o.rot || 0, 1, () => k.tube([[-s * 14, 0], [-s * 2, 0]], s * .52, k.mix(o.sleeve, k.ambC, (o.amb ?? k.amb) * .8))); k.hand(x, y, s, o); }; // sleeve runs out of the frame
export default {
  uk: 'Бабуся дзвонить лобом, і всі вже звикли',
  en: 'Grandma video calls with her forehead, we are used to it',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; k.bg(k.mix(bg, mid, .15), k.mix(bg, mid, .32));
    // the bus stop bench behind the phone, long out-of-focus shapes
    k.range(9, i => { const x = -1000 + i * 250 + 20 * k.wob(t, i, .15); k.circle(x, -330 + 90 * k.rand(i), 70 + 60 * k.rand(i + 9), k.a(i % 2 ? glow : pale, .22)); }); k.range(5, i => { const u = k.loop(t, 13 + i * 3, k.rand(i)), x = k.lerp(k.R + 300, k.L - 300, u); k.blob([[x - 120, k.B + 40, 1], [x - 100, 40], [x, -120], [x + 100, 40], [x + 120, k.B + 40, 1]], k.a(mid, .16)); });
    const sh = [5 * k.wob(t, 1, .6), 5 * k.wob(t, 2, .5)], W = 390, H = 760, buzz = k.pulse(t, 0, 2.6, .3) * k.sin(t * 60) * 5; k.at(sh[0] + buzz, sh[1] + 10, -.045 + .012 * k.wob(t, 3, .5), k.tall ? 1.36 : 1.12, () => {
      k.box(-W / 2 - 4, -H / 2 + 12, W + 34, H + 14, k.a(deep, .3), 60); k.box(-W / 2 - 14, -H / 2 - 14, W + 28, H + 28, deep, 56);
      k.clip(c => c.roundRect(-W / 2, -H / 2, W, H, 42), () => {
        k.box(-W / 2, -H / 2, W, H, k.mix(bg2, pale, .3)); const ring = 1 - k.seg(t, 2.6, 3.6);
        // where the lens looks: [x, y, zoom, tilt]
        const c = k.spline(t, [[0, [0, 470, 1.5, .1]], [4, [0, 430, 1.5, .1]], [9, [-40, 400, 1.55, -.06]], [12, [60, 900, 1.3, .1]], [15, [40, 1000, 1.2, .2]], [18, [-30, 420, 1.5, .05]], [24, [20, 390, 1.6, -.1]], [27, [260, 330, 1.7, -.4]], [31, [230, 360, 1.7, -.35]], [34, [0, 430, 1.5, 0]], [41, [0, 470, 1.4, .05]], [44, [20, 700, 1.3, .1]], [47, [0, 40, .84, 0]], [54, [0, 10, .9, .03]], [57, [0, 30, 1.7, 0]], [58.4, [0, 20, 1.75, 0]], [60, [0, 30, 1, 0]]]);
        k.at(c[0], c[1], c[3], c[2], () => { k.box(-900, -1400, 1800, 2400, k.mix('#7E9A6A', bg2, .62)); for (let i = -7; i < 8; i++) for (let j = -6; j < 6; j++) k.at(i * 116 + (j % 2) * 58, j * 120, 0, 1, () => { k.circle(0, 0, 13, k.a('#D8434E', .35)); k.blob([[14, 6], [40, -8], [30, 20]], k.a('#5E8A55', .4)); }); k.box(-900, -1400, 1800, 760, pale); k.box(-900, -650, 1800, 18, k.mix(pale, mid, .3));
          k.line([[-60, -1100], [-60, -780]], deep, 7, { smooth: false }); k.blob([[-190, -700, 1], [-120, -790], [0, -790], [70, -700, 1]], '#D9A23A'); k.circle(-60, -690, 36, glow); k.glow(-60, -690, 240, glow, .7); k.box(230, -420, 200, 250, k.mix(mid, deep, .2), 8); k.box(248, -402, 164, 214, pale, 4); k.person(330, -190, 170, { look: { kid: 1, skin: '#E8B48E', style: 'mop', topC: '#5E8A55' }, view: 'front', amb: 0, mouth: 1 });
          const mo = (n, u) => [.8 - .65 * k.seg(u, 0, .4), n, k.seg(u, .4, 1)], gr = '#C9CED6', sp = t > 5 && t < 60 ? k.abs(k.sin(t * 6.3)) * k.abs(k.sin(t * 1.1)) : 0; k.face(0, 0, 215, { look: { skin: '#EFC7AD', hair: gr, style: 'bun', glasses: 1, top: 'dress', topC: '#8C4A78' }, view: 'front', mouth: t > 55.7 && t < 59.3 ? mo('o', k.pulse(t, 55.75, 59.25, .5)) : mo('open', k.seg(sp, .1, .7) * (1 - k.seg(t, 55.1, 55.7) + k.seg(t, 59.3, 59.9))), turn: .15 * k.sin(t * .9), gaze: [0, t > 26 && t < 32 ? .2 : -.1], brow: .3 + .7 * k.sin(t * 1.7), eyes: k.lerp(k.blink(t, 2), .4, k.pulse(t, 56.5, 58.9, .2)), amb: 0 }); for (const q of [0, 1, 2]) k.line([[-84, -132 - q * 22], [0, -140 - q * 24 - 5 * k.sin(t * 1.7)], [84, -132 - q * 22]], k.a('#B98A6B', .55), 5);
          k.beast(-330, 330, 200, { look: { color: '#8A6A5A' }, pose: 'sit', amb: 0 }); });
        // thumb over the lens
        const th = k.pulse(t, 35, 40.6, .7); if (th > 0) { const y = k.lerp(H, 60, th); k.blob([[-260, y + 700, 1], [-210, y + 100], [-90, y - 190], [90, y - 210], [190, y + 60], [260, y + 700, 1]], '#E8A98C'); k.blob([[-90, y - 90], [0, y - 150], [80, y - 90], [70, y + 30], [-76, y + 40]], '#F6CDB8'); }
        if (ring > 0) k.alpha(ring, () => { k.box(-W / 2, -H / 2, W, H, k.lin(0, -H / 2, 0, H / 2, k.mix(deep, mid, .5), deep)); k.circle(0, -120, 84, '#8C4A78'); k.face(0, -118, 44, { look: { skin: '#EFC7AD', hair: '#C9CED6', style: 'bun', glasses: 1 }, bust: false, view: 'front', amb: 0 }); k.range(3, i => { const u = k.loop(t, 1.5, i / 3); k.circle(0, -120, 84 + 90 * u, null, k.a(pale, .5 * (1 - u)), 5); }); });
        // me, small, in the corner
        const bx = 54, by = 182; k.box(bx, by, 124, 160, bg, 18); k.clip(q => q.roundRect(bx, by, 124, 160, 18), () => { k.box(bx, by, 124, 160, k.lin(bx, by, bx, by + 160, glow, bg)); k.face(bx + 62, by + 82, 38, { look: { skin: '#E8B48E', hair: '#7A3E22', style: 'mop', topC: '#5E8A55', phones: pale }, view: 'front', amb: 0, tilt: .1 * k.sin(t * .8), mouth: [.8 - .7 * k.pulse(t, 12, 16, .3), 'open', k.seg(t, 46, 46.2)], brow: .2 + .8 * k.pulse(t, 26, 33, .25), seed: 4 }); }); k.box(bx, by, 124, 160, null, 18, pale, 4); k.box(-60, -H / 2 + 12, 120, 26, deep, 13); k.digits(-140, -H / 2 + 28, 20, deep, { style: 'flip' });
        k.circle(0, 318, 0, '#D8434E'); const ht = k.seg(t, 54.6, 55.4); k.range(5, i => { const u = (t - 56.8 - i * .4) / 3; if (u > 0 && u < 1) k.at(-110 + i * 44 + 20 * k.sin(u * 6 + i), 330 - 420 * u, 0, .5 + .5 * k.min(1, u * 4), () => k.blob([[0, 28, 1], [-32, -4], [-18, -28], [0, -12, 1], [18, -28], [32, -4]], k.a('#D8434E', 1 - u))); });
      }); k.poly([[-W / 2, -H / 2 + 60], [-W / 2, H / 2 - 260], [60, -H / 2], [-W / 2 + 60, -H / 2]], k.a('#FFFFFF', .09));
      const tap = k.pulse(t, 28, 32, .7); const sk = '#E8B48E'; arm(k, -330, 330, 250, { rot: -.35, pose: 'grip', skin: sk, sleeve: '#5E8A55' }); arm(k, 300 - 40 * tap, 420, 230, { rot: k.PI + .5 + .2 * tap, flip: true, pose: 'grip', skin: sk, sleeve: '#5E8A55' });
    });
    k.vignette(mid, .4);
  },
};
