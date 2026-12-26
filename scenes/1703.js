export default {
  uk: 'Сонце зайшло в офіс і сіло на звіт',
  en: 'The sun walked into the office and sat on the report',
  draw(g, t, k) { // close-up: she tries everything against one sunbeam
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, wall = k.mix(bg, mid, .32);
    k.bg(wall, k.mix(wall, bg, .4)); // blinds
    k.box(k.L, k.T, k.W, 40, k.mix(mid, deep, .3)); for (let y = k.T + 40; y < 120; y += 38) { k.box(k.L, y, k.W, 27, k.mix(wall, bg2, .55)); k.box(k.L, y + 27, k.W, 11, k.mix(glow, pale, .4)); }
    k.line([[-560, k.T], [-560, 120]], k.a(mid, .5), 4); k.line([[560, k.T], [560, 120]], k.a(mid, .5), 4); k.box(k.L, 118, k.W, 24, k.mix(mid, deep, .15));
    const sy = k.keys(t, [[0, -250], [8, -40, 'soft'], [18, -46], [30, -10], [60, 30]]), show = k.seg(t, 2, 7);
    const fol = k.pulse(t, 11, 20, .8), hnd = k.pulse(t, 20.5, 30, .8), gl = k.seg(t, 37, 39.5, 'soft'), sag = k.seg(t, 16, 19), lean = 26 * k.pulse(t, 30, 37, 1.4);
    const FX = -60 + lean + 4 * k.osc(t, 5), FY = -30 + 6 * k.osc(t, 3.6);
    const squint = k.lerp(1, .16, show * (1 - fol * .9) * (1 - hnd * .9)) , ey = gl > .6 ? 1 : squint;
    k.face(FX, FY, 205, { look: { skin: '#E3B08C', hair: '#6A3320', style: 'bun', topC: pop, scarf: 0 }, view: 'front', turn: k.keys(t, [[0, .3], [30, .3], [32, -.5], [36, -.5], [38, 0]]), eyes: ey * k.blink(t, 2), gaze: [k.keys(t, [[0, .4], [36, .4], [40, 0]]), .3], brow: k.keys(t, [[4, .1], [8, -.8], [36, -.8], [40, .5]]), mouth: k.keys(t, [[6, .1], [9, -.7], [36, -.6], [41, .9]]), tilt: k.keys(t, [[29, 0], [32, -.16], [36, -.16], [38, 0], [46, 0], [49, .08]]) });
    // the beam lands on the face
    const band = [[FX - 190, sy - 62], [FX + 210, sy - 104], [FX + 210, sy + 12], [FX - 190, sy + 54]]; k.clip(c => c.ellipse(FX, FY + 6, 188, 216, 0, 0, k.TAU), () => { k.blend('screen', () => k.poly(band, k.a(glow, .55 * show * (1 - .85 * fol) * (1 - .6 * hnd)))); });
    k.beam([[k.R, -470], [k.R, -330], [FX - 150, sy + 60], [FX - 150, sy - 70]], glow, .55 * show); k.beam([[k.R, -330], [k.R, -290], [-420, 420], [-420, 330]], glow, .3);
    // sunglasses arrive
    if (gl > 0) { const [gx, gy] = k.lerp([430, 700], [FX, FY - 4], gl); k.at(gx, gy, .5 * (1 - gl) + k.keys(t, [[46, 0], [49, .05]]), 1, () => { k.line([[-188, -14], [-150, -24], [150, -24], [188, -14]], deep, 13); for (const s of [-1, 1]) { const L = [[s * 24, -38], [s * 92, -44], [s * 158, -34], [s * 144, 34], [s * 82, 52], [s * 34, 24]]; k.blob(L, deep); k.clip(L, () => { k.poly([[s * 90 - 80, 60], [s * 90 - 20, -60], [s * 90 + 14, -60], [s * 90 - 44, 60]], k.a(glow, .55)); k.circle(s * 90 + 34, -6 + 14 * k.osc(t, 9), 17, glow); }, true); } }); }
    // her arm: shoulder, one elbow, forearm, hand; the long sleeve of k.hand is cut at the elbow
    const dkS = k.dark(pop, .3), upper = (ex, ey, w) => { const S = [FX + 236, 338]; const V = u => [k.lerp(S[0], ex, u), k.lerp(S[1], ey, u)], q = k.hypot(ex - S[0], ey - S[1]) || 1, nx = -(ey - S[1]) / q, ny = (ex - S[0]) / q; k.line([V(.3), V(1)], dkS, w + 22, { smooth: false }); k.line([S, V(1)], pop, w + 12, { smooth: false }); k.line([S, V(1)], k.grain(k.a(dkS, .8), S[0] + nx * -10, S[1] + ny * -10, S[0] + nx * 95, S[1] + ny * 95), w + 12, { smooth: false }); k.circle(ex, ey, w * .5 + 4, pop); }, rst = [FX + 262, 900], arm = (x, y, s, o, u, L = 1.35 * s) => { const c = k.cos(o.rot), n = k.sin(o.rot), ex = x - c * L, ey = y - n * L; upper(...k.lerp(rst, [ex, ey], k.seg(u, 0, .3)), k.lerp(116, s * .54, k.seg(u, 0, .3))); k.clip([[ex - n * 900, ey + c * 900], [ex + n * 900, ey - c * 900], [ex + n * 900 + c * 2600, ey - c * 900 + n * 2600], [ex - n * 900 + c * 2600, ey + c * 900 + n * 2600]], () => k.hand(x, y, s, { skin: '#E3B08C', sleeve: pop, ...o })); };
    // folder, held up by a tired hand
    if (fol > 0) arm(k.lerp(400, 292, fol) + 14 * sag, k.lerp(950, 206 + 80 * sag, fol) + 3 * k.wob(t, 2, 2), 215, { rot: -1.72 + .13 * sag - .4 * (1 - fol), skin: '#E3B08C', sleeve: pop, curl: [.35, .1, .08, .1, .14], hold: () => { k.box(112, -172, 262, 350, k.dark('#C8504F', .25), 10); k.box(360, -150, 28, 120, '#C8504F', 8); k.box(112, -160, 254, 330, pale, 4); k.box(104, -176, 250, 350, '#C8504F', 10); k.box(104, -176, 250, 350, k.grain(k.a(deep, .55), 250, 20, 110, 190), 10); k.line([[128, -162], [128, 160]], k.a(pale, .35), 4); k.box(230, -60, 70, 130, k.mix(pale, '#C8504F', .15), 4); } }, fol);
    if (!(fol > 0) && !(hnd > 0) && !(gl > 0 && t < 43)) upper(...rst, 116); // the arm rests under the desk
    if (hnd > 0) { const dr = 60 * k.seg(t, 26, 29), hx = k.lerp(620, 236, hnd), hy = k.lerp(950, -64 + dr, hnd) + 5 * k.osc(t, 2.5); k.alpha(.3 * hnd, () => k.blob([[FX - 170, FY - 66 + dr], [FX + 40, FY - 92 + dr], [FX + 186, FY - 60 + dr], [FX + 178, FY + 26 + dr], [FX - 10, FY + 10 + dr], [FX - 166, FY + 10 + dr]], mid)); arm(hx, hy, 235, { rot: -2.6 + .05 * k.osc(t, 3) + .12 * k.seg(t, 26, 29), pose: 'flat' }, hnd, 290); }
    // one hand brings the glasses, lets go, leaves
    if (gl > 0 && t < 43) { const out = k.seg(t, 40.1, 41.9, 'in2'), o = k.seg(t, 39.7, 40.1), [gx, gy] = k.lerp([430, 700], [FX, FY - 4], gl), r = -2.35, s = 215, a = .7 * s, b = .22 * s, px = gx + 172 + 330 * out, py = gy - 8 + 760 * out; arm(px - (a * k.cos(r) - b * k.sin(r)), py - (a * k.sin(r) + b * k.cos(r)), s, { rot: r, ...(o > .02 ? { curl: [k.lerp(.5, .2, o), k.lerp(.64, .3, o), k.lerp(.5, .3, o), .34, .3] } : { pose: 'pinch' }) }, gl * (1 - out)); }
    // desk, monitor edge, the report with the sun on it
    k.poly([[k.L, 420], [k.R, 390], [k.R, k.B + 10], [k.L, k.B + 10]], k.mix(mid, deep, .25)); k.poly([[180, 372], [520, 352], [590, 500], [220, 530]], pale); k.range(5, i => k.line([[228 + i * 8, 398 + i * 22], [480 + i * 14 - (i === 3 ? 90 : 0), 384 + i * 22]], k.a(mid, .6), 6)); k.glow(400, 430, 260, glow, .6 * show);
    k.poly([[210, 392], [430, 376], [472, 452], [236, 478]], k.a(k.mix(glow, '#FFFFFF', .4), .85 * k.seg(t, 36, 46))); k.range(5, i => k.line([[236 + i * 6, 404 + i * 17], [430 + i * 7 - (i === 3 ? 60 : 0), 390 + i * 17]], k.a(deep, .4 * k.seg(t, 36, 46)), 5));
    k.poly([[-250, 520], [190, 505], [230, 690], [-270, 710]], k.mix(deep, mid, .3)); k.range(4, j => k.range(11, i => k.box(-226 + i * 38 - j * 1.5, 530 - i * 1.3 + j * 40, 31, 30, k.mix(pale, mid, .25), 5))); k.oval(330, 610, 44, 62, .1, k.mix(pale, mid, .2)); k.line([[326, 552], [330, 590]], k.a(deep, .5), 4); k.box(-430, 640, 110, 120, pop, [6, 6, 24, 24]); k.oval(-375, 640, 55, 14, 0, k.dark(pop, .4)); // phone sees the desk
    k.poly([[k.R + 5, -120], [600, -150], [520, 430], [k.R + 5, 480]], k.mix(deep, mid, .2)); k.poly([[600, -150], [578, -146], [498, 432], [520, 430]], k.mix(pop, pale, .35));
    k.vignette(mid, .4);
  },
};
