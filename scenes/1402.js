export default {
  uk: 'Усі ходять по стелі, тільки ми висимо рівно',
  en: 'They all walk on the ceiling, only we hang straight',
  draw(g, t, k) { // point of view: hanging by the knees from the climbing bar, the world is the wrong way up
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, sw = .035 * k.osc(t, 5.2) + k.settle(t, 34.4, .05, .6, .5), dy = 8 * k.osc(t, 2.6), G = k.tall ? -330 : -190; // G = horizon, grass above it
    const grass = k.mix('#7F9A55', bg, .35), bark = k.mix(deep, '#6B4A34', .5);
    k.bg(k.mix(bg2, pale, .35), k.mix(bg2, pale, .65), k.mix(bg2, mid, .2));
    k.at(0, dy, sw, 1, () => {
      k.glow(300, 330, 420, glow, .8);
      k.at(0, 0, Math.PI, 1, () => { k.cloud(-330 - t * 3, -330, 380, pale, soft); k.cloud(330 - t * 2, -150, 300, pale, soft); k.cloud(720 - t * 3, -420, 420, pale, soft); k.cloud(-820 - t * 2, -130, 340, pale, soft); if (k.tall) { k.cloud(120 - t * 2, -640, 460, pale, soft); k.cloud(-300 - t * 2, -860, 400, pale, soft); } });
      // the street: roofs point down
      k.at(0, G, Math.PI, 1, () => {
        k.range(17, i => { const x = -1460 + i * 175, h = 80 + k.rand(i) * 110, c = k.mix(bg, mid, .3 + .16 * (i % 3)); k.box(x, -h, 176, h + 20, c); k.box(x, -h, 176, h + 20, k.grain(k.a(deep, .35), x + 60, -h, x + 250, 20)); if (i % 2) k.poly([[x - 8, -h], [x + 88, -h - 62], [x + 184, -h]], k.mix(bg, '#B8654A', .5)); k.range(3, j => { k.box(x + 24 + j * 48, -h + 22, 24, 34, k.mix(deep, mid, .55), 2); k.box(x + 21 + j * 48, -h + 56, 30, 4, k.mix(c, pale, .5)); }); });
        k.at(170, 6, 0, 1, () => { const w = k.mix(soft, '#C98F6A', .5); k.box(-56, -360, 112, 370, w); k.box(-56, -360, 112, 370, k.grain(k.a(deep, .5), -10, -300, 100, -100)); k.box(-68, -374, 136, 20, k.mix(mid, deep, .2), 4); k.box(-44, -450, 88, 80, k.mix(w, pale, .2)); k.box(-25, -438, 50, 66, deep, [25, 25, 0, 0]); k.oval(0, -396, 16, 20, 0, '#B98B3E'); k.poly([[-62, -448], [0, -566], [62, -448]], '#7E8F6A'); k.line([[0, -566], [0, -610]], deep, 6); k.clock(0, -292, 44, { rim: deep }); });
        for (const [x, r] of [[-520, 80], [-840, 110], [560, 92], [900, 120]]) { k.line([[x, 10], [x, -r * 1.4]], bark, r * .2); const b = [[x - r, -r * 1.6], [x - r * .6, -r * 2.5], [x + r * .2, -r * 2.8], [x + r, -r * 2.1], [x + r * .9, -r * 1.3], [x, -r]]; k.blob(b, k.mix('#6C8A48', deep, .12)); k.blob(b, k.grain(k.a(deep, .7), x + r * .2, -r * 2.2, x - r * 1.1, -r)); }
      });
      // grass above our head, mown in perspective
      k.box(-1500, G - 1900, 3000, 1902, k.lin(0, G, 0, G - 420, k.mix(grass, pale, .18), k.dark(grass, .12))); k.range(9, i => { const y = G - 14 * 1.62 ** i; k.box(-1500, y - 5 - i * 5, 3000, 5 + i * 5, k.a(i % 2 ? pale : deep, .07)); });
      k.poly([[150, G], [210, G], [60, G - 1500], [-900, G - 1500]], k.mix(soft, '#D8B98A', .55)); k.poly([[150, G], [210, G], [60, G - 1500], [-900, G - 1500]], k.speck(k.a(deep, .25), .1));
      const up = (x, y, fn) => { k.oval(x, y - 5, 60, 9, 0, k.a(deep, .28)); k.at(x, y, Math.PI, 1, fn); }; // whoever stands on the ceiling
      // a gentleman with a dog crosses the path
      const wk = -560 + t * 26; up(-wk, G - 26, () => { k.person(0, 0, 170, { look: { style: 'short', hair: '#4A3426', top: 'longcoat', topC: '#6D5A9C', hat: 'brim', hatC: '#4B3B60' }, pose: 'walk', dist: t * 26, face: 1, hands: [[.14, -.44], undefined] }); k.line([[24, -76], [60, -40], [88, -46]], pop, 3); k.beast(118, 4, 42, { look: { kind: 'dog', color: '#C98F5A' }, pose: 'walk', dist: t * 26 }); });
      // the cap falls up, granny fetches it
      const u = k.clamp((t - 12) / 1.15), capY = k.lerp(k.B + 90, G - 128, u ** 1.6), got = k.seg(t, 24.2, 24.9), gx = k.keys(t, [[13, -560], [22.6, -250, 'soft'], [30, -250], [58, -205, 'soft']]), bend = k.pulse(t, 22.8, 26, 1.1), gy = G - 120, wa = k.min(1, k.max(0, t < 22.6 ? 1 : 0));
      const cap = (x, y, r, s) => k.at(x, y, r, s, () => { k.blob([[-46, 0, 1], [-44, -34], [0, -56], [44, -34], [46, 0, 1]], '#3D7FB0'); k.blob([[-46, 0, 1], [-44, -34], [0, -56], [44, -34], [46, 0, 1]], k.grain(k.dark('#3D7FB0', .4), 10, -50, -46, 0)); k.blob([[20, -6, 1], [60, -8], [92, 6, 1], [40, 8]], '#2C5F86'); k.circle(0, -55, 6, '#2C5F86'); });
      
      up(gx, gy, () => { const p = k.person(0, 0, 330, { look: { skin: '#E8B48E', hair: '#8E8C90', style: 'bun', top: 'dress', topC: pop, legs: '#D9B8A6', shoe: '#6B4A34', glasses: 1 }, face: -1, pose: 'walk', to: 'stand', u: k.seg(t, 21.9, 22.6), dist: gx + 560, lean: 1.15 * bend, hip: [-.1 * bend, .17 * bend], tilt: -.25 * k.seg(t, 28, 30), reach: [k.seg(t, 22.7, 23.4), 0], hands: [t < 24.5 ? k.lerp([.2, -.3], [.27, -.09], k.seg(t, 23, 24.2)) : k.lerp([.27, -.09], [.24, -.62 + .02 * k.osc(t, 1.6) * k.seg(t, 26, 27)], k.seg(t, 24.6, 26.4)), [-.05, -.4]], mouth: [.2, 'open', k.seg(t, 27, 27.15)], brow: .8 }), c = k.seg(t, 24.2, 24.6); cap(k.lerp(gx + 170 - 6 * k.sin(u * 9), p.palms[0][0] - 10, c), k.lerp(gy - capY, p.palms[0][1] + 4, c), k.lerp((1 - u) * 1.2 * k.sin(u * 5), .1, c), .6); });
      // a friend drops in beside us, and is the only one the right way up
      const fr = 1 - k.spring(t, 33.6, .55, 1.5), fs = .06 * k.osc(t, 3.4) + k.settle(t, 34, .16, .5, .6); if (t > 33.4) k.at(k.tall ? 120 : 190, 665 + (k.tall ? 1100 : 740) * fr, fs, 1, () => {
        const top = '#E9B93A', sk = k.mix('#8A5A3E', k.P.ambC, k.P.amb * .8), wave = k.pulse(t, 42, 49, .7), n = k.osc(t, .75) * wave;
        const L = k.keys(t, [[36, 0], [37, -1], [41, -.8], [50, -.8], [51.5, 0], [55, 0], [56, -.8]]);
        for (const S of [-1, 1]) { const w = S < 0 ? wave : 0, hx = S * (k.lerp(206, 262, w)) + n * 26, hy = k.lerp(-620, -640, w); k.tube([[S * 128, -205], [S * 214, -330], [S * (206 + 26 * w), -480], [hx, hy]], [84, 72, 58, 48], sk); k.tube([[S * 118, -190], [S * 190, -290]], [104, 92], top); k.hand(hx, hy, 118, { skin: '#8A5A3E', rot: -k.PI / 2 + n * .28 + S * .08, flip: S > 0, curl: [.25, .3, .34, .4, .45].map((c, i) => k.lerp(c, [0, .05, .02, .05, .1][i], w)), spread: .4 + .7 * w }); }
        if (k.tall) { const b = [[-138, -170], [138, -170], [128, 20], [126, 215], [-126, 215], [-128, 20]], sh = [[-146, 180], [146, 180], [160, 370, 1], [12, 380, 1], [0, 300], [-12, 380, 1], [-160, 370, 1]]; for (const S of [-1, 1]) k.tube([[S * 82, 330], [S * (88 + 10 * k.osc(t, 3.1, S * .2)), 620]], [92, 78], sk); k.blob(sh, '#3F6E9C'); k.blob(sh, k.grain(deep, -20, 180, -190, 380)); k.blob(b, top); k.blob(b, k.grain(k.dark(top, .3), -10, 0, -170, 200)); }
        k.face(0, -400, 128, { look: { skin: '#8A5A3E', hair: '#1E1A26', style: 'curly', topC: top }, view: 'front', turn: L * .8, gaze: [L, .1], mouth: [.8, 'open', k.seg(t, 41, 41.15)], brow: k.pulse(t, 35.5, 42, .4), tilt: -.06 * k.osc(t, 5) });
      });
    });
    // our own arms hang towards the grass, that is upwards; hair too
    const lag = .05 * k.osc(t - .35, 5.2) + k.settle(t, 34.6, .06, .6, .5), hi = k.pulse(t, 45, 50, .7), re = k.pulse(t, 11.7, 13.4, .35);
    for (const S of [-1, 1]) { const b = S * (k.tall ? 400 : 430), wv = S > 0 ? hi : 0, x = b - S * 34 + lag * 340 + (S < 0 ? re * 66 : 0), y = 215 + (S < 0 ? -re * 70 : 0) - 30 * wv; const X = S > 0 ? x + (k.tall ? 70 : 170) * k.seg(t, 32.6, 34) - 40 * wv : x; const ro = -k.PI / 2 + S * .12 + lag * 1.6 + wv * .3 * k.osc(t, .8); k.line([[X - 300 * k.cos(ro), y - 300 * k.sin(ro)], [X - 1300 * k.cos(ro), y - 1300 * k.sin(ro)]], k.mix('#F0EBDD', k.P.ambC, k.P.amb * .8), 95); k.hand(X, y, 178, { skin: '#E0A57F', sleeve: '#F0EBDD', rot: ro, flip: S > 0, curl: [.2 + .1 * S, .22 - .2 * re * (S < 0), .27 - .2 * re * (S < 0), .33 - .2 * re * (S < 0), .4 - .25 * re * (S < 0)], spread: .5 + .5 * re * (S < 0) }); }
    k.vignette(mid, .3);
  },
};
