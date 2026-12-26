export default {
  uk: 'Закваска хропить на поверх нижче',
  en: 'The sourdough snores one floor below him',
  draw(g, t, k) { // Omar asleep above the bakery, house cut open
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, br = k.osc(t, 5), inn = .5 + .5 * br, rise = k.seg(t, 4, 40), sigh = k.seg(t, 47, 52), up = rise * (1 - sigh * .8);
    k.bg(bg, bg2, k.mix(bg2, soft, .4)); k.stars({ n: 40, y1: -200 }); k.moon(-390, k.T + 150, 46);
    k.range(11, i => { const x = -1150 + i * 215, h = 330 + k.rand(i) * 260; k.box(x, 420 - h, 205, h + 700, k.mix(bg, mid, .35 + .2 * (i % 2))); k.range(6, j => k.box(x + 30 + (j % 3) * 55, 455 - h + k.floor(j / 3) * 95, 30, 44, k.rand(i * 9 + j) > .6 ? glow : k.mix(bg, deep, .4), 4)); });
    k.box(k.L, 392, k.W, k.B, k.mix(mid, deep, .55)); k.at(0, k.tall ? 60 : 0, 0, k.tall ? 1.06 : 1, () => {
    k.box(k.L * 1.1, 398, k.W * 1.1, 10, k.mix(mid, soft, .2)); for (let j = 0; j < 9; j++) for (let i = -14; i < 14; i++) k.oval(i * 88 + (j % 2) * 44, 440 + j * 46, 38, 16, 0, k.a(j % 3 ? mid : bg2, .3)); // cobbles
    k.box(-440, -350, 880, 750, k.mix(mid, deep, .5)); k.poly([[-490, -345], [-250, -520], [250, -520], [490, -345]], deep); k.poly([[-490, -345], [-250, -520], [250, -520], [490, -345]], k.speck(mid, .35)); k.box(230, -590, 70, 130, deep);
    // bedroom
    k.box(-416, -330, 832, 325, k.mix(bg, bg2, .35)); k.range(17, i => k.box(-400 + i * 50, -330, 12, 325, k.a(soft, .13))); k.box(-416, -330, 832, 325, k.grain(k.a(deep, .75), 60, -200, -470, -20));
    k.box(220, -285, 130, 165, k.mix(mid, deep, .5)); k.box(230, -275, 110, 145, k.lin(0, -275, 0, -130, bg, bg2)); k.box(281, -275, 8, 145, k.mix(mid, deep, .5)); const cw = inn * 46;
    for (const s of [0, 1]) { const m = 10 + 16 * k.osc(t, 5, -.1 - s * .05), b = 14 + 40 * k.osc(t, 5, -.24 - s * .06), x = 206 + s * 88, y = -96 - k.abs(b) * .2, q = [[x, -294, 1], [x + 66, -294, 1], [x + 62 - m, -190], [x + 60 - b, y, 1], [x + 6 - b, y + 4, 1], [x + 2 - m, -190]]; k.blob(q, k.a(pale, .88)); for (const u of [.3, .68]) k.line([[x + 66 * u, -292], [x + 64 * u - m, -190], [x + 6 + 54 * u - b, y]], k.a(soft, .7), 5); } k.box(200, -302, 172, 11, deep, 5);
    k.box(-396, -200, 24, 190, '#7A4630', 8); k.box(170, -125, 20, 115, '#7A4630', 8); k.box(-390, -68, 575, 34, '#7A4630', 8); k.box(-374, -96, 550, 38, pale, 14); k.blob([[-370, -92], [-362, -140], [-290, -150], [-236, -112], [-240, -90]], k.light(soft, .4));
    k.at(196, -112, -k.PI / 2, 1, () => k.person(0, 0, 500, { look: { ...k.cast.omar, hat: 0, apron: 0, topC: '#D9C6DD' }, eyes: 0, mouth: inn > .55 ? 'o' : .1, tilt: -.05 + .03 * br, hands: [[.09, -.5], [-.02, -.46]], amb: .06 }));
    { const b = 26 * inn, q = [[-128, -92, 1], [-130, -160 - b], [-60, -218 - b * 1.3], [20, -190 - b * .7], [120, -164], [184, -178], [192, -70, 1], [-120, -66, 1]]; k.blob(q, pop); k.blob(q, k.grain(k.a(deep, .75), 0, -190, 40, -50)); k.range(5, i => k.line([[-90 + i * 60, -188 - b * (i < 3 ? 1 : .3) + i * 5], [-80 + i * 60, -76]], k.a(pale, .3), 7)); }
    k.box(196, -78, 78, 70, '#7A4630', 6); k.clock(236, -104, 25, { rim: deep }); for (const s of [-1, 1]) k.circle(236 + s * 18, -130, 8, deep);
    k.range(3, i => { const u = k.loop(t, 5, i * .17 - .3); k.circle(-300 + 60 * u + 12 * k.sin(u * 6), -170 - 130 * u, 5 + 10 * u, null, k.a(pale, .6 * k.sin(u * k.PI)), 3); });
    // bakery downstairs
    k.box(-416, 20, 832, 372, k.mix(mid, deep, .25)); for (let j = 0; j < 6; j++) for (let i = 0; i < 15; i++) if ((i + j) % 2) k.box(-416 + i * 56, 20 + j * 40, 54, 38, k.a(soft, .09)); k.box(-416, 360, 832, 32, deep);
    k.box(-396, 90, 230, 270, k.mix(bg2, mid, .5), [60, 60, 0, 0]); k.box(-396, 90, 230, 270, k.grain(deep, -300, 120, -170, 340), [60, 60, 0, 0]); k.box(-352, 190, 142, 74, deep, [40, 40, 6, 6]); k.box(-340, 238, 118, 20, '#E8603C', 6); k.glow(-281, 246, 150, '#FF8A4C', .4 + .1 * k.osc(t, 2.3));
    for (const y of [90, 170]) { k.box(200, y, 205, 10, '#7A4630', 3); k.range(4, i => { const x = 228 + i * 50; i % 3 ? k.box(x - 16, y - 40, 32, 40, k.mix(soft, pale, .3), 6) : k.oval(x, y - 14, 25, 15, 0, '#C98F5A'); }); }
    k.box(-120, 268, 470, 20, '#B98A62', 5); k.box(-96, 288, 22, 74, '#7A4630'); k.box(304, 288, 22, 74, '#7A4630'); k.beam([[-20, 20], [150, 20], [330, 300], [-200, 300]], glow, .5);
    k.at(65, 268, 0, 1.22, () => k.at(-65, -268, 0, 1, () => {
    const dh = 40 + up * 112 + 9 * inn, lid = k.max(0, up - .62) * 2.2, puff = 1 + .04 * inn, over = k.seg(t, 26, 44) * (1 - .35 * sigh);
    k.box(0, 128, 130, 140, k.a(pale, .22), 16); k.clip([[4, 90], [126, 90], [126, 264], [4, 264]], () => { k.blob([[0, 270, 1], [0, 268 - dh], [40, 256 - dh * 1.02], [90, 260 - dh], [130, 268 - dh], [130, 270, 1]], '#EAD2A8'); k.range(12, i => k.circle(18 + k.rand(i) * 95, 262 - k.rand(i + 20) * dh * .9, (3 + 6 * k.rand(i + 40)) * puff, k.a('#B98A62', .55))); });
    if (over > 0) { k.blob([[-6, 134], [20, 112 - lid * 26 - 5 * inn], [66, 100 - lid * 32 - 8 * inn], [112, 112 - lid * 22 - 5 * inn], [136, 136], [120, 146], [60, 142], [10, 146]].map(([x, y]) => [65 + (x - 65) * k.min(1, over * 2), 138 + (y - 138) * k.min(1, over * 2)]), '#F2DDB6'); k.tube([[126, 132], [142, 150 + over * 40], [138, 142 + over * 118]], [30, 32 * over, 40 * over], '#EAD2A8'); }
    k.at(66, 122 - lid * 40 - 8 * inn * rise, -.05 - .22 * lid + .04 * br + (rise > .6 ? .035 * k.sin(t * 30) * k.max(0, -k.osc(t, 5, .1)) * (1 - sigh) : 0), 1, () => { k.box(-70, -14, 140, 22, pop, 8); k.circle(0, -20, 12, pop); }); k.box(0, 128, 130, 140, null, 16, k.a(pale, .75), 5); k.box(12, 146, 10, 90, k.a(pale, .6), 5);
    if (rise > .7) k.range(5, i => { const u = k.loop(t, 5, .06 * i - .42); if (u < .4) k.circle(-14 - 150 * u - i * 5, 112 - lid * 30 - 70 * u + 9 * i * u, (4 + 16 * u) * (1 - i * .12), k.a(pale, .5 * (1 - u / .4) * (1 - sigh))); }); })); // flour breath from under the lid
    k.line([[-92, 240], [-84, 186]], '#B98A62', 9); k.oval(-83, 182, 9, 15, .1, '#B98A62'); k.box(-116, 236, 48, 32, k.mix(soft, pale, .5), 7); k.box(-116, 236, 48, 8, pale, 4);
    k.box(-440, -5, 880, 26, k.mix(mid, deep, .75)); }); k.vignette(deep, .45);
  },
};
