export default {
  uk: 'Останній хліб устиг під ролету',
  en: 'The last loaf made it under the shutter',
  draw(g, t, k) { // Omar closes, a boy is late
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, F = 372;
    const bang = t > 47 ? Math.exp(-(t - 47) * 1.6) * k.sin((t - 47) * 16) : 0;
    const sy = t < 45 ? k.keys(t, [[0, -150], [3, -150], [8, -60], [13, 30], [16.5, 30], [19, -150], [38, -150], [45, 60]]) : k.lerp(60, F - 8, k.seg(t, 45.4, 47, 'in'));
    k.bg(k.mix(bg, soft, .5), bg); k.range(9, j => k.range(14, i => { if (k.rand(i * 9 + j) > .7) k.box(-1150 + i * 170 + (j % 2) * 80, -1080 + j * 160, 90, 26, k.a(mid, .13), 6); }));
    if (k.tall) { for (const x of [-250, 190]) { k.box(x - 20, -900, 240, 330, k.mix(pale, soft, .4), 8); k.box(x, -884, 200, 300, k.mix(deep, mid, .35)); for (const s of [0, 1]) { k.box(x + s * 102, -884, 98, 300, k.mix(pop, pale, .15), 4); k.range(11, i => k.line([[x + s * 102 + 12, -864 + i * 26], [x + s * 102 + 86, -864 + i * 26]], k.a(deep, .28), 7, { smooth: false })); } k.box(x - 30, -572, 260, 20, k.mix(pale, soft, .2), 5); k.box(x - 30, -552, 260, 12, k.a(deep, .16)); } }
    // inside
    k.box(-240, -350, 620, F + 350, k.mix(deep, mid, .45)); k.box(-240, -350, 620, F + 350, k.grain(k.a(deep, .8), 100, 260, 100, -340));
    for (const y of [-190, -70]) { k.box(-240, y, 620, 14, k.mix(mid, soft, .3)); k.range(6, i => k.oval(-190 + i * 100, y - 3, 30, 5, 0, k.a(deep, .4))); }
    k.box(-240, 96, 620, 24, k.mix(soft, mid, .25)); k.box(-226, 120, 592, 260, k.mix(mid, deep, .25)); k.range(6, i => k.line([[-160 + i * 100, 130], [-160 + i * 100, F]], k.a(deep, .3), 4));
    const loaf = (x, y, r) => k.at(x, y, r, 1, () => { const b = [[-78, 12], [-60, -26], [0, -38], [60, -26], [78, 12], [0, 26]]; k.blob(b, '#C9833F'); k.blob(b, k.grain('#7E4420', 0, -20, 0, 34)); k.range(3, i => k.line([[-34 + i * 30, -26], [-22 + i * 30, 0]], '#F0CB8C', 8)); });
    const take = k.seg(t, 20, 22.5), give = k.seg(t, 24, 27.5), got = t >= 29;
    const lx = k.lerp(20, 76, give), ly = k.lerp(72, 96, give) - 34 * k.sin(give * k.PI) - 14 * k.pulse(t, 22.5, 24, .7);
    const walkOff = k.seg(t, 32, 44, 'in2'), come = k.seg(t, 9.5, 16.5, 'out2'), bx = 190 + 800 * (1 - come) + 900 * walkOff, tn = k.turn(t, [[31.6, 1]], -1);
    if (t < 20) loaf(20, 72, 0);
    // shutter
    k.clip([[-240, -350], [380, -350], [380, sy], [-240, sy]], () => { k.box(-240, -360, 620, 760, k.mix(pop, pale, .3)); const o = ((sy % 38) + 38) % 38; for (let y = -400 + o; y < sy + 10; y += 38) { k.box(-240, y, 620, 15, k.mix(pop, pale, .5)); k.box(-240, y + 29, 620, 9, k.mix(pop, deep, .22)); } k.box(-240, -350, 620, 720, k.grain(k.a(deep, .4), 60, -100, 420, 330)); });
    k.box(-246, sy - 12, 632, 22, k.mix(pop, deep, .4), 5); k.box(-4, sy - 22, 130, 14, deep, 7);
    // frame, box, pretzel, clock
    k.box(-290, -400, 720, 78, k.mix(mid, deep, .15), 10); k.box(-290, -400, 720, 78, k.grain(k.a(deep, .6), 0, -390, 0, -300), 10); for (const x of [-280, 380]) k.box(x, -330, 40, F + 330, k.mix(mid, soft, .25)); k.clock(-385, -215, 62, { rim: deep });
    if (!k.tall) k.line([[395, -300], [600, -300]], deep, 10); if (!k.tall) k.at(545, -296, .05 * k.osc(t, 5) + bang * .5, 1, () => { k.line([[0, 0], [0, 44]], deep, 5); k.line([[-10, 172], [-62, 100], [-34, 48], [0, 92], [34, 48], [62, 100], [10, 172]], '#B8722F', 24); k.line([[-44, 160], [0, 118], [44, 160]], '#D8964D', 20); });
    k.box(k.L, F, k.W, k.B, k.mix(bg2, mid, .22)); k.box(k.L, F, k.W, 12, k.mix(mid, bg, .4)); k.range(9, i => k.line([[-1000 + i * 250, F + 12], [-1250 + i * 310, k.B]], k.a(mid, .3), 4));
    if (k.tall) { k.range(5, i => k.range(6, j => k.box(-520 + j * 190 + (i % 2) * 90, F + 190 + i * 110, 176, 94, k.a(mid, .06 + .1 * k.rand(i * 7 + j)), 10))); }
    // a small olive tree and the empty crates of the morning
    k.shadow(610, F + 34, 110, 14); k.tube([[610, F - 60], [600, F - 190], [622, F - 300]], [17, 13, 8], '#7A5A40'); k.range(26, i => { const a = i * 2.4, r = 20 + 19 * k.sin(i * 7) + i * 3.2; k.oval(616 + r * k.cos(a) + 3 * k.osc(t, 4, i * .1), F - 330 + r * .9 * k.sin(a), 34, 12, a * .7, k.mix('#7E9A66', mid, .1 * (i % 4))); }); const pot = [[552, F - 84, 1], [668, F - 84, 1], [650, F + 34, 1], [570, F + 34, 1]]; k.poly(pot, '#C07045'); k.poly(pot, k.grain('#7E3F22', 590, F - 60, 690, F + 30)); k.box(544, F - 98, 132, 24, '#CF8255', 6);
    k.shadow(-470, F + 32, 130, 13); k.range(2, i => { const x = -560 + i * 12, y = F - 50 - i * 84; k.box(x, y, 176 - i * 8, 80, k.mix('#B98A58', mid, .1 * i), 4); k.box(x, y, 176 - i * 8, 80, k.grain(k.a('#6B4526', .8), x + 60, y, x + 190, y + 110), 4); for (const q of [24, 52]) k.line([[x + 4, y + q], [x + 170 - i * 8, y + q]], k.a('#5E3B20', .55), 5); }); k.oval(-464, F - 140, 60, 11, -.03, '#E9E1CF');
    // Omar
    const ox = -120, h = 570, oy = F + 42, H = (X, Y) => [(X - ox) / h, (Y - oy) / h], tired = k.seg(t, 49, 51), grab = 0;
    const by = F + 62, kh = 400, hug = k.seg(t, 29, 31.5);
    if (t >= 20 && t < 31.6) { const p = k.lerp([lx, ly], [bx - 72, by - .47 * kh - 14], hug); loaf(p[0], p[1], .1 * give - .5 * hug); } else if (t >= 31.6) loaf(bx + 72 * tn, by - .47 * kh - 14, .05 + .45 * tn);
    k.shadow(ox + 10, oy + 8, 150, 16); let h0 = t < 19.5 ? H(22, k.min(sy, 90) - 6) : t < 30 ? H(...k.lerp([22, sy - 6], [lx - 44, ly + 20], take)) : t < 34 ? H(...k.lerp([32, 116], [22, -156], k.seg(t, 30, 34))) : t < 45 ? H(22, sy - 6) : [0, 1].map(q => k.keys(t, [H(22, 54), [.27, -.8], [.25, -1], [.075, -.93]].map((p, i) => [47.6 + i * .7, p[q]])));
    k.person(ox, oy, h, { look: k.cast.omar, lean: .05 + .1 * give * (1 - k.seg(t, 29, 32)), hands: [h0, t < 19 || (t > 34 && t < 45.4) ? H(4, k.min(sy, 90) - 4) : t < 30 ? k.lerp([-.06, -.42], H(lx - 66, ly + 24), k.seg(t, 20.4, 22.2)) : t < 34 ? k.lerp(H(10, 120), H(4, -154), k.seg(t, 30.4, 34)) : k.lerp([-.06, -.42], [-.08, -.5], tired)], tilt: k.keys(t, [[0, -.12], [8, .1], [15, .1], [17, .28], [30, .28], [34, -.1], [45, .15], [47.4, .3], [50, -.12]]), gaze: [.4, .1], mouth: t > 18 && t < 40 ? .8 : .15, eyes: tired > .9 && t < 56 ? .12 : k.blink(t) });
    // the boy
    const run = k.lerp(0, 900, walkOff) + 800 * come, K = (X, Y) => [(X - bx) * -1 / kh, (Y - by) / kh];
    if (t > 9) { k.shadow(bx, by + 6, 100, 12); k.person(bx, by, kh, { look: { kid: 1, skin: '#8A5A3E', hair: '#1E1A26', style: 'curly', top: 'tee', topC: '#E9B93A', bot: 'shorts', botC: deep, shoe: pale }, face: tn, turn: 'back', ...(t < 25 ? { pose: 'run', to: 'stand', u: k.seg(t, 15.7, 16.5) } : { pose: 'stand', to: 'walk', u: k.seg(t, 32, 32.6) }), dist: run, reach: k.seg(t, 15.9, 16.8), hands: hug > 0 ? [k.lerp(K(lx + 40, ly + 22), [.17, -.5], hug), k.lerp(K(lx + 54, ly + 24), [.17, -.44], hug)] : [k.lerp([.12, -.42 - .01 * k.osc(t, .6)], K(lx + 40, ly + 22), k.seg(t, 25.6, 27.6)), k.lerp([.1, -.4], K(lx + 54, ly + 24), k.seg(t, 25.4, 27.4))], lean: k.seg(t, 15.7, 16.6) * (1 - k.seg(t, 21.4, 22.2)) * (.12 + .03 * k.osc(t, .8)), tilt: -.18 + .2 * hug, mouth: ['open', .9, k.seg(t, 22.9, 23.1)] }); }
    { const px = k.keys(t, [[33, -1000], [45, -420, 'lin'], [47, -400], [47.6, -470], [50, -430], [57, -330, 'lin']]), pk = k.pulse(t, 46, 47, .2) + k.pulse(t, 50, 60, .4) * k.abs(k.sin(t * 3.2)); k.shadow(px, F + 92, 50, 7); k.at(px, F + 90, -.45 * -pk, 1, () => k.bird(0, 0, 118, { pose: 'walk', dist: px + 1000 })); k.range(5, i => k.circle(-300 + i * 21, F + 88 + (i % 2) * 8, 4 * k.seg(t, 29 + i * .2, 30 + i * .2) * (1 - k.seg(t, 51 + i, 51.4 + i)), '#B8722F')); }
    k.range(7, i => { const u = (t - 47 - i * .04) / 2.4; if (u > 0 && u < 1) k.circle(-220 + i * 95 + (i - 3) * 30 * u, F + 12 - 34 * u, 14 + 26 * u, k.a(pale, .6 * (1 - u))); }); if (tired > 0) k.oval(ox + 52, oy - .9 * h + 60 * k.loop(t, 3), 5, 8, 0, k.a('#7FC4D6', tired * (1 - k.loop(t, 3))));
  },
};
