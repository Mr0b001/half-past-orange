export default {
  uk: 'Морозиво не чекає, доки ти виростеш',
  en: 'Ice cream will not wait until you grow up',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    k.bg(k.mix(bg2, pale, .3), bg2, bg); k.range(16, i => k.poly([[0, 60], [k.cos(i / 16 * k.TAU) * 1600, 60 + k.sin(i / 16 * k.TAU) * 1600], [k.cos((i + .5) / 16 * k.TAU) * 1600, 60 + k.sin((i + .5) / 16 * k.TAU) * 1600]], k.a(glow, .5))); k.box(k.L, 330, k.W, k.B, k.mix(bg, mid, .18));
    k.at(k.tall ? -26 : 0, k.tall ? 222 : 0, 0, 1, () => {
    const licks = [4, 7, 10, 14, 17, 20, 23, 26, 29], lick = licks.reduce((m, s) => m + k.pulse(t, s, s + 1.3, .5), 0) + k.pulse(t, 51, 53, .6), panic = k.seg(t, 24, 34);
    const slide = k.keys(t, [[22, 0], [31, .35], [35, .55], [37.4, 1, 'in']]), fall = k.clamp((t - 37.4) / .9), melt = k.seg(t, 0, 60);
    const face = { look: { kid: 1, skin: '#E0A57F', hair: '#2A1D1A', style: 'bun', topC: '#F6F1E2' }, view: 'side', face: 1, tilt: -.05 - .06 * lick + k.keys(t, [[36, 0], [37, -.1], [39, .3], [47, .34], [50, 0]]), gaze: [.7, k.lerp(.1, .9, k.seg(t, 37, 39) * (1 - k.seg(t, 48, 50)))], eyes: k.lerp(t > 37 && t < 41 ? 1 : k.blink(t), .35, k.clamp(lick * 1.6)), mouth: [.7 - .4 * panic, 'open', k.max(k.clamp(lick * 3), k.pulse(t, 37, 43, .15))], brow: .8 * k.seg(t, 36, 37.5) * (1 - k.seg(t, 45, 48)) + .2 };
    const fx = -205 + 66 * lick, fy = -70 + 10 * lick; k.face(fx, fy, 195, face); k.circle(fx + 60, fy + 86, 50, k.rad(fx + 60, fy + 86, 0, 50, k.a('#FF7A6C', .55), k.a('#FF7A6C', 0)));
    if (lick > .05) k.tube([[fx + 150, fy + 116], [fx + 178 + 14 * lick, fy + 124], [fx + 186 + 34 * lick, fy + 100]], [30, 34, 26], '#E2606A');
    // cone
    const cx = 190, cy = 190, tilt = .03 * k.osc(t, 4) - .04 * panic; let tip;
    const ice = () => k.at(cx, cy, tilt, 1, () => {
      const cone = [[-74, -70], [74, -70], [8, 210], [-8, 210]]; k.poly(cone, '#D9A05A'); k.clip(cone, () => { k.range(9, i => { k.line([[-120 + i * 34, -80], [40 + i * 34, 220]], '#A86E30', 5); k.line([[120 - i * 34, -80], [-40 - i * 34, 220]], '#A86E30', 5); }); k.poly(cone, k.grain(k.a('#7E4A1E', .8), 0, -60, 90, 160)); });
      const scoop = (x, y, r, c, id) => { const c2 = k.dark(c, .16); k.range(5, i => { const L = (18 + 70 * k.rand(i + id * 7)) * (.3 + melt); k.tube([[x - r * .8 + i * r * .4, y + r * .35], [x - r * .8 + i * r * .4, y + r * .55 + L * .6]], [26, 20], c); }); k.circle(x, y, r, c); k.circle(x, y, r, k.grain(c2, x - r * .2, y - r * .2, x + r * .9, y + r)); k.range(7, i => k.oval(x - r * .6 + k.rand(i + id * 11) * r * 1.2, y - r * .5 + k.rand(i + id * 13) * r, 7, 4, i, k.a(c2, .8))); k.oval(x - r * .35, y - r * .5, r * .22, r * .1, -.6, k.a('#FFFFFF', .7)); };
      scoop(0, -104, 88 - 5 * melt, '#F6E3B0', 1); scoop(4 + 3 * slide, -222 + 8 * melt, 80 - 6 * melt, '#E98C94', 2);
      const s = slide, X = 6 + 128 * s, Y = -330 + 14 * melt + 88 * s * s; if (fall <= 0) scoop(X, Y, 72 - 7 * melt, '#8CCBB0', 3);
      k.range(5, i => { const u = k.loop(t, 3.6 - i * .3, i * .23); k.oval(-40 + i * 18, -20 + 220 * u * u, 7, 11, 0, ['#F6E3B0', '#E98C94', '#F6E3B0', '#8CCBB0', '#E98C94'][i], null); });
    });
    if (fall > 0 && fall < 1) { const y = -65 + 330 * fall * fall; k.circle(332, y, 67, '#8CCBB0'); k.circle(332, y, 67, k.grain(k.dark('#8CCBB0', .2), 320, y - 20, 380, y + 60)); }
    const HX = 60, HY = 372, HR = -.32; k.hand(HX, HY, 215, { skin: '#E0A57F', sleeve: '#F6F1E2', rot: HR, curl: [.25, .95, 1, 1, 1], behind: () => k.at(0, 0, -HR, 1, () => { g.translate(-HX, -HY); ice(); }) }); k.range(3, i => { const u = k.seg(t, 12 + i * 9, 24 + i * 11), c = ['#F6E3B0', '#E98C94', '#8CCBB0'][i], x = [204, 176, 138][i], y = [322, 336, 340][i], L = [88, 74, 66][i] * u; if (u > 0) { k.oval(x + 2, y, 17 * k.min(1, u * 3), 11 * k.min(1, u * 3), -.3, c); k.tube([[x, y], [x + 4, y + L * .5], [x - 3, y + L]], [15, 9, 10], c); k.oval(x - 3, y + L + 3, 9, 12 + 3 * k.osc(t, 2.4, i * .3), 0, c); k.oval(x - 6, y + L, 2.4, 4, 0, k.a('#FFFFFF', .7)); const q = k.loop(t, 4.4, i * .31), d = u >= 1 ? q : 0; if (d > .55) k.oval(x - 3, y + L + 14 + 900 * (d - .55) ** 2 * 6, 6, 9, 0, c); } });
    // somebody has been waiting below for exactly this
    const up = k.keys(t, [[26, 0], [31, .55], [35, .6], [38, 1, 'out2'], [44, .8], [49, .72], [57, .5]]); if (t > 24.4) { const dy = 760 - 300 * up + (k.tall ? 520 : 240) * (1 - k.seg(t, 24.4, 28.6)); k.beast(480, dy + 170, 330, { look: { kind: 'dog', color: '#F1E9DA', patch: '#C9A071', collar: '#D93A3A' }, pose: 'sit', face: -1, tilt: k.keys(t, [[34, -.35], [37, -.7], [38.6, -.55], [42, -.1], [50, -.2]]), tongue: t > 40, wag: k.sin(t * 14) * .4, eyes: 1 - .85 * k.pulse(t, 38.3, 42, .15) }); if (t > 38.2) k.oval(368, dy - 214, 30 * k.seg(t, 38.2, 38.35) * (1 - k.seg(t, 41, 46)), 15 * k.seg(t, 38.2, 38.35) * (1 - k.seg(t, 41, 46)), .1, '#8CCBB0'); }
    });
  },
};
