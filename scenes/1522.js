export default {
  uk: 'Сьогодні чотирнадцятий зупинок не знає',
  en: 'Today the 14 has never heard of stops',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 290, d = k.spline(t, [[0, 0], [8, 2300], [20, 7300], [34, 14200], [46, 20800], [52, 23600], [60, 27000]]), hill = k.seg(t, 43, 50) * .11, S = k.tall ? .7 : .92;
    k.bg(k.mix(deep, bg, .5), bg, k.mix(bg2, soft, .3)); k.range(5, i => k.cloud(-800 + i * 400 - t * 3, -420 + (i % 2) * 50, 480, k.mix(mid, deep, .3 + .15 * (i % 2))));
    k.at(0, 0, -hill, 1, () => {
      const XL = k.L - 150, XR = k.R + 150, strip = (sp, w, f) => { const o = d * sp, a = k.floor((XL + o) / w) - 1, b = k.floor((XR + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
      strip(.06, 180, (x, r) => { const h = 200 + 260 * r; k.box(x, 200 - h, 183, h + 500, k.mix(bg, mid, .35)); if (r > .6) k.poly([[x, 201 - h], [x + 90, 130 - h], [x + 183, 201 - h]], k.mix(bg, mid, .35)); });
      strip(.22, 420, (x, r, i) => { const h = 330 + 190 * r, c = k.mix(mid, i % 3 ? bg2 : '#8A3F52', .28); k.box(x, Y - h, 400, h, c); k.box(x + 320, Y - h, 80, h, k.a(deep, .22)); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) k.box(x + 50 + a * 116, Y - h + 34 + b * 108, 60, 74, k.rand(i * 31 + a * 5 + b) > .62 ? glow : k.mix(c, deep, .4), 4); });
      k.box(XL, Y - 40, XR - XL, 60, k.mix(mid, deep, .35)); k.line([[XL, -330], [XR, -330]], deep, 3, { smooth: false }); strip(.7, 900, x => { k.line([[x, Y - 10], [x, -350]], deep, 11); k.line([[x, -344], [x + 110, -330]], deep, 6); });
      // green light, every time
      strip(.7, 3050, x => { const X = x + 1500, gr = X < 700; k.line([[X, Y - 10], [X, -90]], deep, 12); k.box(X - 24, -190, 48, 118, deep, 12); k.circle(X, -160, 16, gr ? k.mix(mid, deep, .4) : '#F0535A'); k.circle(X, -104, 16, gr ? '#6FD6A0' : k.mix(mid, deep, .4)); k.glow(X, gr ? -104 : -160, 130, gr ? '#6FD6A0' : '#F0535A', .8); });
      // stops: hands go up, then somebody understands
      strip(.7, 2150, (x, r, i) => { const X = x + 700; if (X < XL - 100 || X > XR + 100) return; k.box(X - 230, -110, 470, 16, deep, 4); k.line([[X - 210, -100], [X - 210, Y]], deep, 9); k.line([[X + 220, -100], [X + 220, Y]], deep, 9); k.box(X - 210, -90, 430, 330, k.a(pale, .14)); const know = k.clamp((500 - X) / 500), late = i > 3; k.range(4, j => k.person(X - 150 + j * 95, Y + 4, [300, 280, 210, 310][j], { look: { kid: j === 2, topC: ['#C4455A', '#6B5A86', '#2F7F86', '#5B6B4E'][(j + i + 40) % 4], hair: ['#2A1D1A', '#EDE7DC', '#4A2A1E', '#B5482A'][j], style: ['short', 'bun', 'mop', 'long'][j], top: j % 2 ? 'longcoat' : 'jacket' }, view: 'side', face: X > 0 ? -1 : 1, hands: late ? [[.05 + .05 * k.sin(t * 9 + j), -1.02], [j % 2 ? -.06 : .1, j % 2 ? -1 : -.5]] : [[k.lerp(.3, .1, know), k.lerp(-.72, -1.02, know)], null], reach: late ? 1 : [j < 2 ? 1 : k.seg(know, .35, .65), 0], mouth: [-.3, 'open', late ? 1 : k.seg(know, .4, .6)], brow: .5, wind: k.clamp(1 - k.abs(X + 300) / 500) * 1.4, lean: -.12 * k.clamp(1 - k.abs(X + 300) / 500) })); });
      k.box(XL, Y - 6, XR - XL, 1400, k.mix(mid, deep, .55)); k.box(XL, Y + 22, XR - XL, 7, soft); k.box(XL, Y + 84, XR - XL, 9, soft); strip(1, 420, (x, r) => k.box(x, Y + 52, 170, 8, k.a(pale, .28), 4));
      // tram 14, all lamps on
      const X = -430, sw = k.osc(t, .9) * 3 + k.wob(t, 1, 6) * 2, body = pop; k.at(40, 0, 0, S, () => { const lift = (1 - S) * 330; k.at(X, sw + lift, .004 * k.osc(t, .9, .2), 1, () => {
        k.shadow(430, Y + 36, 520, 20); k.line([[430, -262], [380, -302], [450, -352 - sw]], deep, 6, { smooth: false }); { const q = k.frac(t * .7); if (q < .16) k.glow(450, -352, 110, '#FFFFFF', .9 * k.sin(q / .16 * k.PI)); }
        const q = [30, 60, 60, 30]; k.box(-20, -262, 930, 505, body, q); k.box(-20, -262, 930, 505, k.grain(k.a(k.dark(body, .55), .7), 300, -100, 240, 330), q); k.box(-20, 100, 930, 24, pale); k.box(10, -284, 860, 28, k.dark(body, .25), 12); const warm = k.mix(glow, pale, .3);
        const win = (x, w, f) => { k.box(x, -200, w, 226, warm, 12); k.clip([[x, -200], [x + w, -200], [x + w, 26], [x, 26]], f); }, br = k.sin(t * 2.1);
        win(20, 150, () => { k.person(70, 210, 340, { look: { skin: '#8A5A3E', hair: '#1E1A26', style: 'short', topC: '#2F7F86' }, face: 1, amb: .1, tilt: .1 }); k.person(140, 210, 300, { look: { skin: '#F0C3A3', hair: '#B5482A', style: 'bob', topC: '#6B5A86' }, face: 1, amb: .1, mouth: 'o' }); });
        win(190, 230, () => { k.person(230, 214, 330, { look: { skin: '#E5B79A', hair: '#EDE7DC', style: 'bun', glasses: 1, topC: '#6B5A86' }, face: 1, amb: .1, hands: [[.3, -.6], null] }); k.person(335, 212 + 6 * br, 330, { look: { ...k.cast.vika, belly: 2.4 }, face: 1, amb: .08, tilt: -.22 + .06 * br, mouth: 'o', brow: .6, hands: [[.13, -.5], [.1, -.45]] }); });
        win(440, 170, () => { k.person(540, 210, 345, { look: { skin: '#E0A57F', hair: '#5A3A2A', style: 'short', beard: 1, glasses: 1, top: 'tee', topC: '#C9D6D2' }, face: -1, amb: .1, hands: [[.3, -.66 + .06 * k.sin(t * 9)], null], mouth: 'o' }); });
        k.box(628, -204, 92, 440, k.dark(body, .3), 8); k.box(640, -190, 68, 200, warm, 6);
        const w = [[742, -200, 1], [838, -200], [886, -150], [896, 26, 1], [742, 26, 1]]; k.blob(w, warm); k.clip(w, () => k.person(806, 206, 345, { look: k.cast.ida, face: 1, amb: .08, lean: .12, brow: -.7, mouth: -.1, hands: [[.24, -.52 + .02 * k.sin(t * 5)], [.22, -.55]], wind: .1 }), true); k.circle(850, -232, 26, pale); k.text('14', 850, -230, 36, deep, { weight: 800 }); k.circle(896, 172, 17, '#FFFFFF'); k.glow(900, 172, 190, glow, .9); k.beam([[900, 160], [900, 186], [1500, 330], [1500, 60]], glow, .5);
        for (const x of [120, 270, 620, 770]) { k.circle(x, 262, 42, deep); k.circle(x, 262, 16, mid); k.at(x, 262, d / 42, 1, () => k.line([[-28, 0], [28, 0]], mid, 6)); }
        // wings of water
        k.range(24, i => { const T = .5 + .35 * k.rand(i), u = k.loop(t, T, k.rand(i + 50)), x0 = i % 2 ? 790 : 290, v = .4 + k.rand(i + 9), x = x0 + 40 - 460 * u * v, y = 300 - 190 * v * k.sin(u * k.PI) * (.5 + .5 * k.rand(i + 3)); k.circle(x, y, (7 + 15 * k.rand(i + 6)) * (1 - .7 * u), k.a(pale, .75 * (1 - u))); });
        for (const x0 of [310, 810]) k.blob([[x0, 306, 1], [x0 - 60, 210 + 14 * k.sin(t * 13)], [x0 - 230, 150 + 24 * k.sin(t * 11)], [x0 - 180, 230], [x0 - 330, 236 + 14 * k.sin(t * 15)], [x0 - 210, 306, 1]], k.a(pale, .55));
      }); });
    });
    k.rain({ n: 150, alpha: .5, slant: .75, len: 70 }); if (k.tall) { // what a phone sees above and below
      k.range(5, j => k.range(12, i => { const s = 1 + j * .28, w = 96 * s, x = ((i * w + (j % 2) * w / 2 - t * 215) % (w * 12) + w * 12) % (w * 12) - w * 6; if (k.abs(x) < 640) { k.box(x, 520 + j * 78 + j * j * 9, w - 10, (62 + j * 14), k.a(k.rand(i * 3 + j * 11) > .5 ? soft : deep, .16), 12); } })); k.range(3, i => { const x = ((i * 520 - t * 300) % 1560 + 1560) % 1560 - 780; k.oval(x, 760 + i * 110, 230, 40, 0, k.a(soft, .3)); k.oval(x - 40, 752 + i * 110, 130, 14, 0, k.a(pop, .3)); }); k.splash(520, 1060, { n: 20, r: 60 });
    }
    k.vignette(deep, .45);
  },
};
