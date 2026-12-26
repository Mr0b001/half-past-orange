export default {
  uk: 'Клювало в хмарі, туди він і закинув',
  en: 'The cloud was biting, so that is where he cast',
  draw(g, t, k) { // flat harbour after the rain
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 40;
    const cast = k.seg(t, 7, 8.6, 'in2'), bite = k.pulse(t, 18, 24, 1), pull = k.seg(t, 24, 30, 'soft'), off = k.seg(t, 45, 60, 'in2'), CX = 300, H = 210, on = t > 24 ? 1 : 0;
    const wx = CX - 20, tipLift = k.keys(t, [[5, 0], [6.6, 1.1], [7.6, -.15], [9, 0], [18, 0], [19, -.18], [20, .02], [21, -.22], [24, -.12], [30, .42], [44, .42], [46, .1]]);
    const bob = 5 * k.osc(t, 4.2), roll = .02 * k.osc(t, 5) + .05 * bite * k.osc(t, .7) - .04 * pull * (1 - off), BX = -150;
    const caught = (x, y, s) => { k.cloud(x, y, 210 * s, pale, k.mix(mid, soft, .5)); };
    const cy = k.keys(t, [[24, Y - H], [26.6, Y - 34, 'in2'], [27.4, Y - 26], [30.4, Y - 176]]) - off * 480, up = k.seg(t, 27.2, 29), S = 1.24, cxx = k.lerp(wx, wx - 90, pull) + off * 170 + 8 * k.osc(t, 3) * pull;
    k.bg(k.mix(bg2, pale, .2), k.mix(bg2, pale, .65), bg2);
    const world = sky => { k.circle(-560, -300, 70, pale); k.glow(-560, -300, 420, glow, .8);
      k.cloud(-330 + t * 2, -330, 330, pale, soft); k.cloud(620 + t * 1.6, -250, 380, pale, soft); // the cloud he wants hangs lower than the rest
      k.range(12, i => { const x = -1180 + i * 200, h = 60 + 120 * k.rand(i + 2); k.box(x, Y - h, 190, h, k.mix(bg, mid, .28 + .1 * (i % 2))); k.poly([[x, Y - h], [x + 95, Y - h - 46], [x + 190, Y - h]], k.mix(bg, i % 3 ? mid : pop, .42)); k.range(4, j => k.box(x + 26 + j * 38, Y - h + 18, 20, 28, k.mix(k.mix(bg, mid, .35), k.rand(i * 5 + j) > .7 ? glow : deep, k.rand(i * 5 + j) > .7 ? .8 : .22), 3)); }); k.box(k.L, Y - 14, k.W, 14, k.mix(mid, deep, .3));
      for (const [x, s] of [[-760, 1], [740, .8]]) k.at(x, Y, .015 * k.osc(t, 6, x), s, () => { k.poly([[-120, -40], [130, -46], [90, 0], [-90, 0]], pop); k.line([[0, -40], [0, -300]], deep, 8); k.poly([[10, -290], [10, -60], [110, -60]], pale); });
      k.at(BX, Y + bob, roll, S, () => { const Bt = [[-250, -62, 1], [-190, -14], [-120, 14], [120, 14], [200, -14], [250, -70, 1], [0, -44]]; k.line([[-150, -48], [-150, -40]], deep, 3);
        const lean = k.keys(t, [[5, 0], [6.6, -.22], [7.6, .16], [10, .05], [24, .1], [29, -.24], [44, -.2], [47, 0]]); const a = -.55 - tipLift, h0 = [.27, -.5 - .1 * tipLift], p = k.person(-10, 10, 330, { look: { skin: '#D59A72', hair: '#C9CED6', style: 'short', beard: 1, hat: 'brim', hatC: '#E7C766', topC: '#3D6E8C', botC: deep }, pose: 'sit', seat: .22, lean, tilt: k.keys(t, [[0, .08], [18, .25], [30, .1], [31, -.25], [44, -.35], [58, -.4]]), mouth: k.keys(t, [[29, .2], [32, .9]]), hands: [h0, [h0[0] - .13 * k.cos(a), h0[1] - .13 * k.sin(a)]] });
        const [hx, hy] = p.palms[0], tx = hx + 270 * k.cos(a), ty = hy + 270 * k.sin(a); const bend = 34 * (bite * .6 + pull * (1 - k.seg(t, 44.4, 45))) + k.settle(t, 44.6, 40, 2.4, 2.2) + k.settle(t, 8.4, 16, 2.6, 3), R = [[hx - 62 * k.cos(a), hy - 62 * k.sin(a)], [hx, hy], [hx + 150 * k.cos(a), hy + 150 * k.sin(a) + bend * .12], [tx, ty + bend]]; k.tube(R, [9, 8, 6, 3], '#6A3E2E'); k.circle(hx + 8 * k.cos(a + 1.2), hy + 8 * k.sin(a + 1.2), 15, '#3B2A2C'); k.circle(hx + 8 * k.cos(a + 1.2), hy + 8 * k.sin(a + 1.2), 6, glow); for (const q of p.palms) k.oval(q[0], q[1], 10, 8, a, '#D59A72'); { const u = S * tx, v = S * (ty + bend); world.tip = [BX + u * k.cos(roll) - v * k.sin(roll), Y + bob + u * k.sin(roll) + v * k.cos(roll)]; }
        k.blob(Bt, k.mix(deep, '#8A3B2E', .55)); k.blob(Bt, k.grain(deep, 0, -40, 0, 40)); k.line([[-244, -58], [0, -40], [244, -66]], pale, 7); });
      const [tx, ty] = world.tip; if (t < 44.6) { const fx = k.lerp(-200, wx, cast), fy = k.lerp(ty - 40, Y, cast) - 160 * k.sin(cast * k.PI); const e = up > 0 ? [k.lerp(wx, cxx, up), k.lerp(Y, cy - 50, up)] : t < 6.4 ? [tx, ty + 60] : t < 7 ? [k.lerp(tx, -200, k.seg(t, 6.4, 7)), k.lerp(ty + 60, ty - 40, k.seg(t, 6.4, 7))] : [fx, fy + 8 * bite * k.osc(t, .5)]; k.line([[tx, ty], [(tx + e[0]) / 2, (ty + e[1]) / 2 + 40 * (1 - pull) * cast], e], k.a(deep, .8), 2.5); if (up <= 0) { k.circle(e[0], e[1], 10, pop); k.circle(e[0], e[1] - 5, 7, pale); } }
      { const sq = k.settle(t, 26.7, .16, 1.3, 1.6); k.at(cxx, cy, 0, [1 + sq, 1 - sq], () => caught(0, 0, 1 + .25 * off)); if (up > .5) k.range(12, i => { const u = k.loop(t, .8, k.rand(i)); k.oval(cxx - 85 + i * 15, cy + 22 + u * u * (Y - cy - 20), 3, 8, 0, k.a(pale, (1 - off * 2) * .9)); }); }
    };
    k.box(k.L, Y, k.W, k.B - Y, k.lin(0, Y, 0, 460, bg2, k.mix(bg, mid, .35))); world(1); k.box(k.L, Y, k.W, k.B - Y, k.lin(0, Y, 0, 470, k.mix(bg2, soft, .4), k.mix(bg, mid, .5))); k.reflect(Y, () => world(0), { alpha: .72, amp: 7, len: 66, speed: .6 }); world.x;

    if (t > 8.6 && t < 33) k.range(3, i => { const u = k.loop(t, 2.4, i / 3); k.oval(wx, Y + 4, 20 + 150 * u, 4 + 20 * u, 0, null, k.a(pale, .9 * (1 - u)), 3); });
    k.range(14, i => { const x = -860 + i * 131, y = Y + 40 + 380 * k.rand(i + 3); k.line([[x, y], [x + 90 + 40 * k.osc(t, 5, i * .2), y]], k.a(pale, .45), 4); }); const gx = -900 + t * 34; k.bird(gx, -160 + 30 * k.osc(t, 9), 70, { pose: k.osc(t, 7) > 0 ? 'glide' : 'fly', flap: t * 2, color: pale });
  },
};
