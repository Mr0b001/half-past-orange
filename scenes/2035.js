export default {
  uk: 'Він просто ніс стілець і став прем’єрою',
  en: 'He was only moving a chair',
  draw(g, t, k) { // lighting rehearsal: a spotlight falls in love with a stagehand
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 262, H = 400, red = '#A8284C';
    const px = q => k.keys(q, [[3, -640], [10, -230], [11.6, -230], [15.4, 170, 'io'], [17.8, 170], [18.7, 235], [20.2, 235], [21, 300], [22.6, 300], [27, -90, 'io'], [34.2, -90], [36, 24], [60, 24]]), x = px(t);
    const spot = q => k.lerp(k.keys(q, [[0, 420], [3.4, -60], [4.4, -60], [7, 330], [8.6, 330], [10.8, -250, 'io'], [12, -230]]), px(q - .34) + 1.1 * (px(q - .08) - px(q - .4)), k.seg(q, 10.8, 12)), lx = spot(t), hush = k.seg(t, 36, 44), near = 1 - .24 * hush;
    // back wall of the stage: bricks, ropes, a forgotten painted moon
    k.bg(k.mix(bg, deep, .35), k.mix(bg, mid, .3)); for (let j = 0; j < 12; j++) k.range(17, i => { const r = k.rand(i * 5 + j * 11); if (r > .35) k.box(-1000 + i * 122 + (j % 2) * 60, -480 + j * 56, 112, 46, k.a(mid, .12 + .16 * r), 4); });
    k.range(9, i => { const rx = -470 + i * 118 + 20 * k.rand(i), sw = 5 * k.osc(t, 6 + i % 3, i * .2); k.line([[rx, k.T], [rx + sw * .5, -240], [rx + sw, -60 + 90 * k.rand(i + 4)]], k.mix(soft, mid, .5), 5); const ey = -60 + 90 * k.rand(i + 4); k.at(rx + sw, ey, 0, 1, () => { k.blob([[-7, 0, 1], [7, 0, 1], [15, 36], [0, 48], [-15, 36]], k.mix('#8A5A3E', deep, .25)); }); });
    k.at(-318, -120 + 5 * k.osc(t, 7), .03 * k.osc(t, 5), 1, () => { for (const q of [-40, 40]) k.line([[q, -46], [q * .7, -900]], k.a(soft, .5), 3); k.circle(0, 0, 92, k.mix(soft, bg, .35)); k.circle(0, 0, 92, k.grain(k.a(deep, .7), -20, -20, 90, 80)); k.range(4, i => k.circle(-40 + i * 27, -30 + (i * 37 % 60), 9 + i * 3, k.a(mid, .45))); });
    k.range(3, i => { const fx = 330 + i * 62, h = 300 - i * 44; k.box(fx, Y - 60 - h, 120, h, k.mix(mid, bg, .25 + .15 * i), 3); k.line([[fx + 14, Y - 72], [fx + 104, Y - 70 - h + 20]], k.a(soft, .3), 6); k.box(fx, Y - 60 - h, 120, h, null, 3, k.mix('#8A5A3E', deep, .3), 7); });
    // boards run to one point
    k.box(k.L, Y - 60, k.W, 220, k.mix('#7A4630', bg, .4)); k.range(29, i => k.line([[(i - 14) * 62, Y - 60], [(i - 14) * 104, Y + 160]], k.a(deep, .4), 3)); k.box(k.L, Y - 60, k.W, 60, k.lin(0, Y - 60, 0, Y, k.a(deep, .55), k.a(deep, 0)));
    // the light: lamp, cone, pool, dust that lives only in it
    const lamp = [k.tall ? 380 : 520, -440], pw = 158 * near, pool = () => { k.oval(lx, Y + 6, pw, 34, 0, k.a('#FFF2C8', .72)); k.oval(lx, Y + 6, pw * 1.12, 40, 0, k.a('#FFF2C8', .25)); };
    k.beam([[lamp[0] - 16, lamp[1] + 24], [lamp[0] + 12, lamp[1] + 34], [lx + pw, Y + 6], [lx - pw, Y + 6]], '#FFEDB8', .62 + .1 * hush); pool();
    k.range(26, i => { const u = k.loop(t, 11 + i % 5, k.rand(i)), v = .2 + .75 * u, w = (k.rand(i + 30) - .5) * 1.5; k.circle(k.lerp(lamp[0], lx + w * pw, v) + 7 * k.sin(t * .8 + i), k.lerp(lamp[1], Y, v), 2.6, k.a('#FFF6DC', .7 * k.sin(u * k.PI))); });
    // the stagehand and his chair
    const put = k.seg(t, 31, 32.6, 'io'), go = k.seg(t, 32.6, 33), sit = k.seg(t, 36.2, 37.9, 'io'), cross = k.anti(t, 40.6, 42.2, .06, .05);
    const chair = (cx, cy, r) => k.at(cx, cy, r, 1, () => { const w1 = '#C98A4E', w2 = '#8E5630'; for (const [a, b] of [[-30, -40], [30, 40]]) { k.tube([[a + 12, -104], [b + 13, -8]], [11, 8], w2); k.tube([[a, -104], [b, 0]], [13, 9], w1); } k.line([[-33, -44], [36, -44]], w2, 6); k.tube([[-34, -104], [-44, -172], [-50, -226]], [14, 12, 12], w1); k.tube([[-46, -216], [-20, -222]], [14, 11], w2); k.line([[-40, -168], [-16, -170]], w2, 9); k.tube([[-22, -108], [-28, -172], [-30, -222]], [9, 9, 8], w2); k.blob([[-46, -108, 1], [44, -112, 1], [48, -100], [40, -94, 1], [-42, -92, 1]], w1); k.blob([[-42, -112, 1], [-20, -122], [26, -124], [42, -112, 1]], red); });
    const v = (px(t + .05) - px(t - .05)) / .1, dirN = 1, /* he backs away from the light, chair first */ bump = k.settle(t, 32.6, 3, 5, 6);
    // carried: chair hangs from the far hand by its back; grip point is [-44, -172] of the chair
    const hold = [.2 * H * (1 - .1 * put), -.53 * H], loc = [k.lerp(hold[0] + 44, 114, put), k.lerp(hold[1] + 172, 0, put) - 10 * k.sin(put * k.PI)], rc = (.12 + .05 * k.sin(x * .034) - .0006 * v * dirN) * (1 - put), gp = [loc[0] - 44 * k.cos(rc) + 172 * k.sin(rc), loc[1] - 172 * k.cos(rc) - 44 * k.sin(rc)];
    const look = { skin: '#E3AE88', hair: '#5A3428', style: 'short', top: 'tee', topC: '#3F7F8C', botC: '#2E3A5E', shoe: '#8E2F3C', hat: 'cap', hatC: '#D9A25A', stache: true, bulk: 1.18, apron: false };
    k.shadow(x, Y + 5, 70, 10, deep, .45); if (put > 0) k.shadow(24, Y + 6, 74, 9, deep, .5 * put); if (put >= 1) chair(24, Y + bump * .3, 0);
    k.at(x, Y, 0, 1, () => {
      if (put < 1) chair(loc[0], loc[1], rc);
      const up = k.max(k.pulse(t, 11.2, 13.2, .4), k.pulse(t, 17.9, 18.7, .25), k.pulse(t, 28.2, 30.6, .4)), moving = t < 36.1;
      const cap = k.pulse(t, 46.5, 49.5, .7), knee = [k.lerp(.2, .25, cross), k.lerp(-.31, -.35, cross)];
      const o = { look, face: 1, dist: x * dirN, tilt: -.26 * up + .06 * sit * k.osc(t, 5) - .1 * k.pulse(t, 52, 58, 1), lean: k.clamp(v * dirN * .0006, -.1, .2) + .16 * k.pulse(t, 31, 32.8, .6) - .02 * sit, eyes: k.blink(t), brow: up * .9 + .4 * sit, mouth: t > 43 ? .8 * k.seg(t, 43, 45) : up > .3 ? 'o' : -.2, gaze: [.4 * (1 - up), -.6 * up] };
      if (moving) k.person(0, 0, H, { ...o, pose: 'walk', to: 'stand', u: k.seg(t, 35.4, 36), hands: [[.1, -.5], [gp[0] / H, gp[1] / H]], reach: [t > 28 ? up : 0, 1 - go], grip: [.3 + .4 * (t > 28 ? up : 0), 1 - .7 * go] });
      else k.person(0, 0, H, { ...o, pose: 'stand', to: 'sit', u: sit, seat: .29, feet: [[k.lerp(.035, .25, sit) + .02 * cross, -.13 * cross], [k.lerp(-.035, .2, sit), 0]], hands: [[k.lerp(knee[0], .035, cap), k.lerp(knee[1], -.77, cap) ], [.22, -.33]], reach: sit, grip: [.3 + .5 * cap, .3] });
    });
    // house: curtain, apron with footlights, first rows
    const cw = k.tall ? 360 : 520; for (const s of [-1, 1]) { const c = [[s * (k.R + 80), k.T - 40, 1], [s * (cw - 60), k.T - 40, 1], [s * (cw - 24), -260], [s * (cw + 26 + 4 * k.osc(t, 6)), 0], [s * (cw + 8), 190], [s * (cw + 16), Y + 96, 1], [s * (k.R + 80), Y + 96, 1]]; k.blob(c, red); k.clip(c, () => k.range(12, i => { const q = cw - 30 + i * 62; k.tube([[s * q, k.T], [s * (q + 34), 0], [s * (q + 20), Y + 110]], [22, 30, 38], k.a(deep, .34)); k.tube([[s * (q + 30), k.T], [s * (q + 62), 0], [s * (q + 48), Y + 110]], [8, 12, 14], k.a(pop, .3)); }), true); }
    k.blob([[k.L - 20, k.T - 60, 1], [k.R + 20, k.T - 60, 1], [k.R + 20, -430, 1], [520, -410], [260, -436], [0, -406], [-260, -436], [-520, -410], [k.L - 20, -430, 1]], red); k.range(15, i => k.line([[(i - 7) * 130, k.T], [(i - 7) * 126, -424]], k.a(deep, .35), 16)); k.line([[k.L, -424], [-520, -404], [-260, -430], [0, -400], [260, -430], [520, -404], [k.R, -424]], glow, 10);
    k.at(lamp[0], lamp[1], k.atan2(Y - lamp[1], lx - lamp[0]) - k.PI / 2, 1, () => { k.box(-26, -46, 52, 70, deep, 10); k.poly([[-26, 20], [26, 20], [36, 44], [-36, 44]], k.mix(deep, mid, .4)); k.oval(0, 44, 34, 8, 0, '#FFF6DC'); k.glow(0, 48, 120, '#FFEDB8', .8); });
    k.box(k.L, Y + 92, k.W, 34, k.mix('#8A5A3E', bg, .25)); k.box(k.L, Y + 92, k.W, 7, k.mix(glow, '#8A5A3E', .4)); k.box(k.L, Y + 124, k.W, k.B, k.mix(deep, bg, .3));
    // two cleaners came in with a mop and forgot why
    const inn = k.seg(t, 37, 43, 'io'), seatRow = (y, n, s, c, off) => k.range(n, i => { const q = (i - (n - 1) / 2) * s + off; k.blob([[q - s * .46, y + 190, 1], [q - s * .44, y + 28], [q - s * .3, y], [q + s * .3, y], [q + s * .44, y + 28], [q + s * .46, y + 190, 1]], c); k.line([[q - s * .3, y + 5], [q + s * .3, y + 5]], k.mix(c, pop, .35), 6); });
    seatRow(402, 17, 128, k.mix(red, deep, .5), 0); [[250, '#5A3428', 'bun', pop, 0], [372, '#D8D2DC', 'curly', '#4E8F8A', .8]].forEach(([q, hair, style, c, d]) => { const u = k.seg(t, 37 + d, 41.6 + d, 'io'), dn = k.seg(t, 41.8 + d, 42.8 + d, 'io'), hx = k.lerp(1300, q, u), hy = 640 - 26 * k.abs(k.sin(u * 16)) * (1 - u) + 62 * dn; if (u > 0) { if (!d) k.at(hx + 74, hy - 40, .1 - .22 * dn, 1, () => { k.line([[0, 60], [0, -190]], '#C98A4E', 9); k.range(7, i => k.tube([[0, -186], [(i - 3) * 9, -226], [(i - 3) * 15 + 4 * k.sin(t * 3 - i), -250 + 6 * k.abs(i - 3)]], [9, 9, 6], pale)); }); k.person(hx, hy, 340, { look: { skin: '#C98B6B', hair, style, topC: c }, view: 'back', tilt: .05 * k.osc(t, 5, d) }); } });
    seatRow(462, 13, 172, k.mix(red, deep, .68), 40); if (k.tall) { seatRow(620, 9, 230, k.mix(red, deep, .72), -30); seatRow(800, 7, 300, k.mix(red, deep, .78), 50); seatRow(1000, 5, 390, k.mix(red, deep, .84), 0); }
    k.vignette(deep, .5);
  },
};
