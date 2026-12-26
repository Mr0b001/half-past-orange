export default {
  uk: 'Він вітається з черевиками на ім’я',
  en: 'He greets every pair of shoes by name',
  draw(g, t, k) { // section: pavement above, cobbler below
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, G = -150, skin = '#D9A27C';
    k.bg(k.mix(bg2, pale, .3)); k.at(0, 0, 0, 1, () => {
    const L = -1300, wallc = k.mix(bg2, pale, .3); k.box(L, -1200, 2600, 1080, wallc); k.box(L, -1200, 2600, 1080, k.grain(k.a(bg, .85), 0, -760, 0, -120));
    k.range(7, i => { const x = -1090 + i * 330; k.box(x - 12, -760, 184, 452, pale, 4); k.box(x, -748, 160, 428, k.mix(pop, deep, .15)); k.poly([[x, -470], [x + 160, -690], [x + 160, -560], [x, -345]], k.a(glow, .5)); k.line([[x + 80, -748], [x + 80, -320]], pale, 8); k.box(x - 22, -312, 204, 16, k.mix(mid, wallc, .4), 3); });
    k.box(L, G - 46, 2600, 46, k.mix(mid, wallc, .45)); k.box(L, G, 2600, 24, k.mix(soft, mid, .25)); k.box(L, G + 20, 2600, 8, k.mix(mid, deep, .3)); k.box(L, G + 28, 2600, 1500, k.mix(mid, deep, .52)); g.fillStyle = k.speck(k.a(deep, .5), .25); g.fillRect(L, G + 28, 2600, 1500); k.range(30, i => { const x = -1200 + i * 82, y = -80 + 700 * k.rand(i); k.oval(x, y, 24, 15, i, k.a(soft, .2)); k.oval(x - 3, y - 4, 17, 8, i, k.a(soft, .12)); }); k.tube([[-1200, 60], [-900, 74], [-760, 50], [-640, 70]], [30, 30, 28, 28], k.mix(deep, mid, .25));
    // passers-by: [start, dir, look, height, speed]
    const WN = [100, 440], M = 270, W = [[-3.4, 1, { topC: '#3D4A6B', botC: '#4A4E63', shoe: '#8A3B2E', top: 'longcoat', style: 'short' }, 640, 190], [9, -1, { topC: '#C8504F', legs: '#E0A57F', shoe: '#C8504F', top: 'dress', style: 'bob' }, 610, 200], [20, 1, { topC: '#6E7480', botC: '#33333F', shoe: pale, top: 'jacket', style: 'curly', skin: '#8A5A3E' }, 660, 330], [46, -1, { topC: pop, botC: '#5B4636', shoe: '#2B2622', style: 'ring' }, 640, 170]];
    const walk = sh => { for (const [s, f, look, h, v] of W) { const d = (t - s) * v, x = -f * 1250 + f * d; if (d > 0 && k.abs(x) < 1300) { const l2 = sh ? Object.fromEntries(Object.entries({ hair: 0, ...look, topC: 0, botC: 0, shoe: 0, legs: 0, skin: 0 }).map(([a, b]) => [a, b || k.mix(mid, glow, .45)])) : look; if (!sh) k.shadow(x + 60, G + 8, 150, 8); k.person(x, sh ? 112 : G + 6, sh ? h * .9 : h, { look: l2, pose: v > 250 ? 'run' : 'walk', dist: d, face: f, amb: 0 }); } } };
    walk(false);
    // the workshop
    const rx = -480, ry = G + 56, rw = 960, rh = 560, floor = ry + rh - 28; k.box(rx - 24, ry - 20, rw + 48, rh + 44, k.mix(deep, mid, .2), 14); k.box(rx, ry, rw, rh, k.mix(bg, mid, .26), 8); k.box(rx, ry, rw, rh, k.grain(k.a(deep, .55), 220, ry + 120, -540, ry + 700), 8);
    // half-window under the pavement: legs go by as shadows
    k.box(WN[0] - 16, G + 34, WN[1] - WN[0] + 32, 210, k.mix(deep, mid, .3), 6); k.clip([[WN[0], G + 50], [WN[1], G + 50], [WN[1], G + 228], [WN[0], G + 228]], () => { k.box(WN[0], G + 40, 360, 200, k.mix(glow, pale, .4)); walk(true); k.box(WN[0], G + 206, 360, 30, k.mix(soft, mid, .25)); });
    k.beam([[WN[0], G + 228], [WN[1], G + 228], [150, floor], [-430, floor]], glow, .6);
    const shoe = (x, y, s, c, heel, r = 0) => k.at(x, y, r, s, () => { const B = [[-36, -50, 1], [-6, -52, 1], [4, -26], [34, -16], [50, 0, 1], [-37, 0, 1]]; k.blob(B, c); k.blob(B, k.grain(k.dark(c, .4), 0, -26, -40, 6)); k.line([[-34, -46], [-8, -48]], k.light(c, .3), 5); k.range(3, i => k.line([[-4 + i * 7, -34 + i * 6], [6 + i * 7, -38 + i * 7]], pale, 2.5)); k.box(-38, -1, 90, 7, deep, 3); if (heel) k.box(-38, 4, 24, 11, deep, 2); });
    const cols = ['#8A3B2E', pop, '#6B5B4B', '#C8504F', '#D0A02E', '#4B4F5C']; k.range(3, j => { k.box(-456, ry + 128 + j * 104, 306, 11, k.mix(mid, deep, .45), 2); k.box(-456, ry + 139 + j * 104, 306, 5, k.a(deep, .3)); k.range(4, i => shoe(-416 + i * 76, ry + 122 + j * 104 - (i % 2 ? 9 : 0), .76, cols[(i + j * 4) % 6], i % 2 === 1)); });
    k.clock(-40, ry + 78, 44, { rim: deep });
    k.box(rx, floor, rw, 28, k.mix(mid, deep, .55)); // tools on the wall
    k.box(170, 116, 210, 9, k.mix(mid, deep, .5)); k.range(4, i => { const x = 194 + i * 52; k.line([[x, 122], [x, 170 + 10 * (i % 2)]], '#B98A62', 7); if (i % 2) k.box(x - 12, 164, 24, 14, deep, 3); else k.poly([[x - 7, 160], [x + 7, 160], [x, 196]], k.mix(deep, pale, .4)); });
    // story: nods to everyone, mends a red one, hands it up, takes the next
    const nod = W.reduce((s, w) => { const c = w[0] + (1250 + w[1] * M) / w[4]; return s + k.pulse(t, c - 1.1, c + 1.7, .6); }, 0), kid = k.anti(t, 27, 29) * (1 - k.anti(t, 41.6, 43.4)), grab = k.pulse(t, 32.4, 40.2, .8), rise = k.seg(t, 33.4, 35.6), took = k.seg(t, 36.6, 37), gone = k.seg(t, 37.2, 39.6, 'in2'), down = k.seg(t, 37, 38.8), nx = k.seg(t, 44.2, 45), nl = k.anti(t, 45.2, 47, .02, .03), nz = k.seg(t, 47.1, 48);
    const working = (t < 27 || t > 48.2) ? 1 - k.min(1, nod * 1.2) : 0, hp = k.loop(t, 1.15), hit = working * (hp < .55 ? k.E.soft(hp / .55) : 1 - k.E.in2((hp - .55) / .2 > 1 ? 1 : (hp - .55) / .2)), look = k.min(1, nod + kid * (1 - k.seg(t, 40, 41.5)));
    const px = 10, py = floor, H = 470, top = floor - 158, LX = 118, LY = top - 58, tgt = (X, Y) => [(X - px) / H, (Y - py) / H]; // last on the table
    const HX = 96, HY = 60, hold = k.arc([LX + 4, LY - 26], [HX + 14, HY], rise, 14);
    k.box(px - 96, floor - 132, 92, 15, deep, 5); k.line([[px - 84, floor - 120], [px - 94, floor]], deep, 11); k.line([[px - 18, floor - 120], [px - 8, floor]], deep, 11); k.shadow(px, floor + 4, 170, 9);
    const hd = k.pulse(t, 31.5, 32.6, .5) + k.pulse(t, 47.2, 48.4, .5), hr = k.seg(t, 32, 32.3) * (1 - k.seg(t, 47.6, 47.9)), nearH = grab > 0 && t < 39 ? k.lerp([LX - 2, LY - 62], t < 33.4 ? [LX - 6, LY - 26] : [hold[0] - 8, hold[1]], k.seg(t, 32.4, 33.3)) : [LX - 2, LY - 62 - 74 * hit], nearT = t >= 37 && t < 48.2 ? k.lerp(k.lerp([hold[0] - 8, hold[1]], [LX - 30, top - 8], down), [LX - 2, LY - 62], k.seg(t, 47.2, 48.2)) : nearH;
    const NS = k.lerp([252, top - 4], [LX, LY], nl), farT = t > 43.4 && t < 47.6 ? k.lerp([LX - 14, LY - 14], [NS[0] - 34, NS[1] - 26], k.seg(t, 43.4, 44.6) * (1 - k.seg(t, 47, 47.6))) : [LX - 14, LY - 14 + 30 * k.seg(t, 33.4, 34) * (1 - k.seg(t, 43.2, 43.4))];
    const p = k.person(px, py, H, { look: { skin, hair: '#D8D2C6', style: 'ring', beard: 1, glasses: 1, top: 'tee', topC: '#8A5A4A', botC: '#4A4E63', apron: '#6B4A36', bulk: 1.15 }, pose: 'sit', seat: .27, lean: .08 + .12 * k.pulse(t, 43.6, 47, .6) + .2 * hd, tilt: k.lerp(.3, -.36, look) + .13 * k.sin(t * 7) * k.min(1, nod) * (1 - kid), gaze: [.8, k.lerp(.5, -.8, look)], mouth: k.lerp(.1, .95, look), eyes: k.blink(t, 1), amb: .04, hands: [tgt(...k.lerp(nearT, [LX + 46, top - 18], hd)), tgt(...farT)], grip: [.95, .8] });
    const [hx, hy] = p.palms[0];
    k.box(84, top, 366, 15, k.mix(mid, deep, .35), 4); k.box(84, top, 366, 5, k.a(glow, .35), 2); k.line([[102, top + 14], [94, floor]], deep, 13); k.line([[432, top + 14], [440, floor]], deep, 13); k.box(LX - 26, top - 8, 54, 9, deep, 3); k.box(LX - 6, LY + 4, 13, 50, deep);
    k.range(2, i => shoe(330 + i * 78, top - 14, .9, [pop, '#D0A02E'][i], true)); if (t > 44.2) shoe(NS[0], NS[1] - (nl > 0 && nl < 1 ? 40 * k.sin(k.PI * k.clamp(nl)) : 0), .9, '#6B5B4B', true); else shoe(252, top - 14, .9, '#6B5B4B', true);
    k.line([[300, top - 3], [326, top - 3]], '#B98A62', 6);
    k.at(...k.lerp([hx, hy], [LX + 74, top - 9], hr), k.lerp(-.95 + 1.15 * (1 - hit), .15, hr), 1, () => { k.line([[-20, 4], [50, -6]], '#B98A62', 9, { smooth: false }); k.box(42, -30, 19, 44, deep, 4); });
    const S = rise <= 0 ? [LX, LY] : took < 1 ? [hold[0], hold[1] + 22] : k.lerp([hold[0], hold[1] + 22], [150, G - 60], gone); const red0 = () => shoe(S[0], S[1], .9, '#D93A3A', true, -.5 * rise), red = () => (gone > 0 ? k.clip([[-900, G + 50], [900, G + 50], [900, G + 900], [-900, G + 900]], red0) : red0()); // leaves through the window
    // the child hangs head down to look in
    if (kid > .01) k.clip([[WN[0], G + 50], [WN[1], G + 50], [WN[1], G + 420], [WN[0], G + 420]], () => { const y = G + 128 - 210 * (1 - kid), sw = .07 * k.osc(t, 3.1), kx = 300, tail = k.settle(t, 28.6, .3, 1, .9) + .05 * k.osc(t, 2.2); for (const s of [-1, 1]) k.at(kx + s * 40, y + 6, tail - s * .1, 1.15, () => { k.tube([[0, 0], [2, 34], [0, 70]], [22, 20, 15], '#8A4B2A'); k.range(3, i => k.line([[-8, 14 + i * 17], [8, 20 + i * 17]], '#6A3520', 3)); k.circle(0, 72, 8, pop); k.tube([[0, 76], [2, 96]], [12, 5], '#8A4B2A'); });
      k.at(kx, y, k.PI + sw, 1, () => k.face(0, 0, 46, { look: { skin: '#F0C3A3', hair: '#8A4B2A', style: 'short', topC: '#D0A02E', shoe: pop }, view: 'front', mouth: rise > .2 && t < 41 ? 'open' : .9, gaze: [.6, -.6], brow: .5, amb: 0, bust: true })); });
    if (rise > 0 && t < 40 || t <= 33.5 || (rise > 0 && took < 1)) red();
    { const a = k.seg(t, 34.4, 36.4) * (1 - gone); if (a > .01) { const ex = k.lerp(190, S[0] + 18, a), ey = k.lerp(G + 30, S[1] - 40, a); k.clip([[WN[0] - 40, G + 50], [WN[1], G + 50], [WN[1], G + 420], [WN[0] - 40, G + 420]], () => { k.tube([[214, G + 20], [k.lerp(204, ex + 50, .5), k.lerp(G + 40, ey, .55)], [ex, ey]], [34, 26, 17], '#F0C3A3'); k.oval(ex - 3, ey + 6, 13, 16, .4, '#F0C3A3'); k.range(3, i => k.line([[ex - 8 + i * 7, ey + 12], [ex - 11 + i * 7, ey + 26]], '#F0C3A3', 7)); }); } }
    if (t >= 33.3 && t < 37) { k.oval(p.palms[0][0], p.palms[0][1], 13, 10, -.6, skin); }
    });
    k.vignette(mid, .35);
  },
};
