export default {
  uk: 'Крихта на щоці, щодня та сама',
  en: 'A crumb on the cheek, the same one every day',
  draw(g, t, k) { // Hanna and Jozef, year fifty one
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, HS = k.cast.hanna.skin, JS = k.cast.jozef.skin;
    k.bg(k.mix(bg, soft, .35), bg2); k.range(8, i => k.range(8, j => { const x = -1050 + i * 300 + (j % 2) * 150, y = -500 + j * 150; k.blob([[x, y - 40, 1], [x + 17, y], [x, y + 40, 1], [x - 17, y]], k.a(mid, .13)); k.circle(x, y, 6, k.a(mid, .2)); })); // wallpaper
    // wedding picture: same two profiles, darker hair
    k.box(-150, -440, 300, 250, '#C98A3A', 8); k.box(-150, -440, 300, 250, k.grain('#7A4A1E', -20, -400, 160, -190), 8); k.box(-126, -416, 252, 202, k.mix(pop, pale, .6)); k.clip([[-126, -416], [126, -416], [126, -214], [-126, -214]], () => { k.face(-52, -290, 40, { look: { ...k.cast.hanna, hair: '#7A3E22', topC: '#FFFFFF', glasses: 0 }, view: 'side', face: 1, tilt: .06, amb: .1, eyes: 1 }); k.face(52, -296, 42, { look: { ...k.cast.jozef, hair: '#2B2028', style: 'short', topC: deep, glasses: 0 }, view: 'side', face: -1, tilt: .06, amb: .1, eyes: 1 }); });
    // sideboard light, cups
    k.box(k.L, 400, k.W, k.B, k.mix(mid, deep, .1)); k.blend('soft-light', () => k.poly([[k.L, -300], [k.L, -700], [k.R, 300], [k.R, 700]], k.a(glow, .8)));
    const find = k.seg(t, 5, 7), lick = k.pulse(t, 9.5, 13, .5), go = k.seg(t, 13, 16, 'soft'), rub = t > 16 && t < 21 ? 1 : 0, rest = k.seg(t, 21, 24), drop = k.seg(t, 29, 32, 'in2'), sly = k.pulse(t, 32, 41, 1), put = k.pulse(t, 35, 39.5, .7), again = k.seg(t, 45, 48, 'soft'), kiss = k.seg(t, 49.5, 52), clean = k.seg(t, 17, 20), onn = t < 18.5 || t > 37.4;
    const jx = 270 - 26 * go * (1 - drop) - 30 * again, jy = 60 + 4 * k.osc(t, 4.6) + 14 * go * (1 - drop), jt = .05 + .1 * go * (1 - drop) - .06 * sly + .1 * kiss, hx = -276 + 30 * go * (1 - drop) + 30 * again + 146 * kiss, hy = 80 + 4 * k.osc(t, 3.9) - 8 * kiss, ht = -.04 - .06 * kiss + .05 * k.pulse(t, 5, 9, .6);
    k.at(0, k.tall ? 0 : 30, 0, k.tall ? .98 : 1.1, () => {
    k.face(jx, jy, 178, { look: k.cast.jozef, view: 'side', face: -1, tilt: jt, gaze: [k.keys(t, [[4, -.6], [6, .6], [14, .3], [31, .4], [33, -.7], [36, -.7], [41, .5]]), .2], eyes: k.blink(t, 5) * (1 - .92 * k.pulse(t, 16, 26, .8)) * (1 - .95 * kiss) * (1 - .2 * sly), mouth: k.keys(t, [[6, 0], [15, .1], [18, .7], [28, .6], [33, .1], [36, .9], [44, .4], [52, 1]]), brow: k.keys(t, [[14, .1], [16, .5], [30, .2], [34, .9], [41, .3]]), amb: .04 });
    // the crumb
    const fx = jx - 74, fy = jy + 92; if (onn && !(t > 51.2)) k.at(fx, fy, .3, 1.5, () => { k.blob([[-15, 5], [-8, -12], [9, -10], [15, 6], [2, 12]], '#A8622E'); k.blob([[-10, 2], [-5, -8], [7, -6], [9, 4]], '#E3B06A'); });
    k.face(hx, hy, 166, { look: k.cast.hanna, view: 'side', face: 1, tilt: ht, gaze: [k.lerp(.2, .8, find), k.lerp(.1, .15, find)], eyes: k.blink(t, 2) * (1 - .95 * kiss) * (1 - .35 * rest * (1 - drop)), mouth: lick > .5 ? 'o' : k.keys(t, [[7, .3], [8, -.3], [12, -.2], [20, .1], [24, .7], [31, .6], [42, .3], [44, -.4], [47, .2], [51, .2], [55, .9]]), brow: k.keys(t, [[5, 0], [7, .6], [12, -.3], [22, .3], [42, .2], [44, .9]]), amb: .04 });
    // her hand: lick the finger, wipe, stay longer than needed
    const up = k.max(k.seg(t, 8, 10), 0), hh = up * (1 - drop), A = [hx + 178, hy + 118], B = [fx - 40, fy + 40], q = go, w = rub * 15 * k.sin(t * 9) * (1 - k.seg(t, 20, 21)); let H = [k.lerp(k.lerp(-330, A[0], up), B[0] + w, q) - 260 * drop, k.lerp(k.lerp(760, A[1], up), B[1] + w * .4, q) + 640 * drop]; if (again > 0) H = [k.lerp(-240, B[0] - 36, again), k.lerp(720, B[1] + 34, again) + 700 * k.seg(t, 53, 57, 'in2')];
    const sz = 190, rot = -.7, tipL = .86; if (hh > 0 || again > 0) { const pal = rest * (1 - drop) + kiss; k.hand(H[0] - k.cos(rot) * sz * tipL, H[1] - k.sin(rot) * sz * tipL, sz, { rot, skin: HS, sleeve: k.cast.hanna.topC, amb: .04, curl: [k.lerp(.5, .15, pal), .06, k.lerp(.75, .1, pal), k.lerp(.85, .12, pal), k.lerp(.9, .15, pal)] }); }
    // his hand puts the crumb back
    if (put > 0) { const r2 = -2.2; k.hand(k.lerp(520, fx + 116, put), k.lerp(820, fy + 128, put), 186, { rot: r2, flip: true, pose: 'pinch', skin: JS, sleeve: k.cast.jozef.topC, amb: .04, hold: () => { if (t < 37.5) k.circle(150, -20, 10, '#A8622E'); } }); }
    if (kiss > .4) k.alpha(kiss * .8, () => k.circle(jx - 70, jy + 66, 62, k.rad(jx - 70, jy + 66, 0, 62, k.a('#F0606C', .55), k.a('#F0606C', 0)))); });
    // toast in the foreground: the supplier
    k.box(k.L, 440, k.W, k.B, k.mix(mid, soft, .25)); k.box(k.L, 440, k.W, k.B, k.grain(k.a(deep, .4), 0, 500, 0, 1300)); k.box(k.L, 432, k.W, 16, k.mix(soft, pale, .4)); k.range(4, i => k.line([[k.L, 560 + i * 120], [0, 566 + i * 120], [k.R, 556 + i * 120]], k.a(deep, .12), 4));
    k.at(0, k.tall ? 120 : 0, 0, 1, () => { k.oval(18, 484, 170, 26, 0, k.a(deep, .25)); k.oval(10, 474, 160, 26, 0, pale); k.oval(10, 471, 118, 16, 0, k.mix(pale, mid, .16)); k.shadow(-186, 508, 74, 10); k.at(10, 458, -.06, 1, () => { k.blob([[-86, 8], [-92, -26], [0, -44], [92, -26], [86, 8]], '#B9702F'); k.blob([[-76, 2], [-80, -24], [0, -38], [80, -24], [76, 2]], '#F0C585'); }); k.steam(-190, 450, { h: 170, w: 22, alpha: .45 }); k.line([[-236, 440], [-262, 446], [-258, 484], [-232, 486]], pop, 12); k.box(-236, 420, 90, 90, pop, [6, 6, 24, 24]); k.box(-236, 420, 90, 90, k.grain(k.a(deep, .5), -210, 440, -130, 500), [6, 6, 24, 24]); k.oval(-191, 421, 45, 9, 0, k.light(pop, .25)); k.oval(-191, 422, 38, 6, 0, '#4A2A20'); }); void clean; k.vignette(mid, .35);
  },
};
