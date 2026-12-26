export default {
  uk: 'Горобці знають, о котрій капає',
  en: 'The sparrows know what time it drips',
  draw(g, t, k) { // close-up: an air conditioner, a ledge, a queue with manners
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 320, DX = -150, wall = k.mix(bg, soft, .35);
    // the wall in full sun
    k.bg(k.light(wall, .25), wall, k.mix(wall, mid, .12)); g.fillStyle = k.speck(k.a(mid, .35), .05); g.fillRect(k.L, k.T, k.W, k.H);
    const Z = k.tall ? 1 : 1.16; k.at(k.tall ? 0 : 40, 24, 0, Z, () => {
    k.range(15, i => { const x = -900 + k.rand(i) * 1800, y = -900 + k.rand(i + 20) * 1150, w = 80 + 60 * k.rand(i + 5); k.box(x, y, w, 34, k.a(mid, .13), 7); k.box(x + w * .4, y + 40, w * .8, 34, k.a(mid, .09), 7); });
    if (k.tall) { k.box(-330, -1010, 520, 430, k.mix(pale, soft, .35), 8); k.box(-306, -990, 472, 390, k.mix(deep, mid, .35)); for (const s of [0, 1]) { k.box(-306 + s * 238, -990, 234, 390, k.mix(pop, pale, .18), 5); k.box(-306 + s * 238, -990, 234, 390, k.grain(k.a(deep, .3), -200, -900, -60, -580), 5); k.range(14, i => k.line([[-284 + s * 238, -966 + i * 27], [-94 + s * 238, -966 + i * 27]], k.a(deep, .24), 8)); } k.box(-350, -588, 560, 30, k.mix(pale, soft, .2), 5); k.box(-350, -560, 560, 12, k.a(deep, .16)); }
    const run = t < 21 ? 1 : t < 40 ? 1 - k.seg(t, 21, 27, 'out') : k.seg(t, 40, 44, 'in'), turns = t < 21 ? t * 1.1 : t < 40 ? 23.1 + 6.6 * (1 - Math.exp(-(t - 21) / 2.4)) * .4 : 25.74 + (t < 44 ? (t - 40) ** 2 / 8 * 1.1 : 2.2 + (t - 44) * 1.1), hum = run * k.sin(t * 60) * 1.1;
    // the machine
    k.poly([[-388, -90], [330, -90], [420, 30], [-300, 30]], k.a(deep, .16)); for (const x of [-330, 240]) { k.box(x, -104, 26, 74, k.mix(mid, deep, .4), 4); k.line([[x + 13, -40], [x + 13, -96]], k.a(deep, .5), 6); }
    k.at(hum, 0, 0, 1, () => {
      const body = k.mix(pale, pop, .12); k.box(-400, -460, 740, 366, k.mix(body, deep, .3), 26); k.box(-400, -470, 740, 362, body, 26); k.box(-400, -470, 740, 362, k.grain(k.a(deep, .45), -100, -330, 260, 20), 26); k.box(-384, -458, 708, 12, k.a('#FFFFFF', .7), 6);
      k.circle(-120, -288, 156, k.mix(pop, deep, .55)); k.at(-120, -288, turns * k.TAU / 1.6, 1, () => k.range(4, i => k.at(0, 0, i * k.PI / 2, 1, () => { k.blob([[8, -14, 1], [60, -64], [130, -52], [146, 4], [90, 20], [20, 16, 1]], k.mix(pop, pale, .28)); k.blob([[8, -14, 1], [60, -64], [130, -52], [146, 4], [90, 20], [20, 16, 1]], k.grain(k.a(deep, .6), 70, -40, 90, 40)); })));
      for (const r of [152, 118, 84, 50]) k.circle(-120, -288, r, null, k.mix(pale, mid, .25), r > 150 ? 14 : 6); k.range(8, i => k.line([[-120 + 26 * k.cos(i * k.PI / 4), -288 + 26 * k.sin(i * k.PI / 4)], [-120 + 150 * k.cos(i * k.PI / 4), -288 + 150 * k.sin(i * k.PI / 4)]], k.mix(pale, mid, .25), 6)); k.circle(-120, -288, 28, k.mix(pale, mid, .15));
      k.range(9, i => { k.box(108, -426 + i * 30, 190, 14, k.mix(body, deep, .34), 7); k.box(108, -426 + i * 30, 190, 5, k.mix(body, deep, .55), 3); }); k.circle(284, -140, 8, run > .4 ? '#6FBF73' : k.mix(mid, deep, .4));
      k.tube([[DX + 34, -112], [DX + 30, -74], [DX + 4, -62], [DX, -34]], 26, k.mix(pale, mid, .4)); k.box(DX - 18, -46, 36, 16, k.mix(mid, deep, .3), 5);
    });
    // the ledge
    k.box(k.L, Y, k.W, k.B, k.mix(wall, mid, .3)); k.box(k.L, Y, k.W, k.B, k.grain(k.a(mid, .8), 0, Y + 40, 0, Y + 330)); k.box(k.L, Y - 14, k.W, 52, k.mix(pale, soft, .3), 6); k.box(k.L, Y + 34, k.W, 12, k.a(deep, .22)); k.range(8, i => k.line([[-880 + i * 250, Y - 12], [-884 + i * 250, Y + 36]], k.a(mid, .5), 4));
    if (k.tall) k.range(6, r => k.range(6, i => { const q = k.rand(i * 5 + r); k.box(-590 + i * 206 + (r % 2) * 100, Y + 76 + r * 118, 192, 104, k.a(q > .5 ? pale : deep, .05 + .09 * q), 9); }));
    const wet = k.keys(t, [[3, .5], [16, 1], [22, 1], [44, .35], [48, .8], [56, 1.15]]); k.oval(DX - 6, Y + 6, 120 * wet, 13 * wet, 0, k.a(k.mix(pop, mid, .3), .55)); k.oval(DX - 30, Y + 3, 52 * wet, 4 * wet, 0, k.a(pale, .8));
    // one small bird, drawn facing right; bill: open 0..1, up: head raised
    const sp = (x, y, s, o) => { const P = o.big, c = P ? '#7F8C9E' : '#A8693F', c2 = P ? '#566173' : '#6E3F26', belly = P ? '#A9B4C2' : '#E8D3B4', puff = 1 + (o.puff || 0); k.shadow(x, Y + 5, s * .6, s * .08, deep, .4 * k.clamp(1 - (Y - y) / 160)); k.at(x, y, 0, [s * (o.f || -1), s], () => {
      const sq = 1 + (o.sq || 0), F = o.fly || 0, wg = a => [[.1, -.04], [.08, .2], [-.24, .34], [-.74, .36, 1], [-.44, .08], [-.14, -.1]].map((p, i) => { const q = [[.16, .03], [.14, -.4], [-.04, -.78], [-.36, -1, 1], [-.44, -.42], [-.3, .06]][i]; return [k.lerp(p[0], q[0], F), k.lerp(p[1], q[1] * a + .1 * k.abs(i - 2.5) - .12, F), p[2]]; }), beat = p => k.sin(((o.flap || 0) + p) * k.TAU); // F 0 = sits, 1 = flies
      for (const q of [-.06, .12]) { const y0 = -.02 - .17 * F, x0 = q + .03 - .2 * F; k.line([[q, -.2], [x0, y0]], '#C9705A', .05); k.line([[x0 - .08 * (1 - F), y0 + .015], [x0 + .09 * (1 - F) - .06 * F, y0 + .015]], '#C9705A', .045); }
      k.at(0, 0, (o.lean || 0) - .2 * F, [1 / k.lerp(1, sq, .5), sq], () => { if (F > 0) k.at(.04, -.68, 0, 1, () => k.blob(wg(beat(-.12)), k.dark(c2, .25)));
        k.tube([[-.4, -.42], [-.78, -.4 + .1 * (o.tail || 0)], [-1.02, -.36 + .2 * (o.tail || 0)]], [.24, .17, .15], c2); const b = [[.42, -.72], [.5 * puff, -.42], [.26, -.13], [-.16, -.1], [-.56, -.32], [-.46 * puff, -.62], [-.04, -.86 * puff]]; k.blob(b, belly); k.blob(b, k.grain(k.dark(belly, .3), .1, -.5, -.2, .05)); k.blob([[.2, -.84], [-.08, -.9 * puff], [-.5 * puff, -.64], [-.72, -.36, 1], [-.3, -.3], [.12, -.46]], c); k.blob([[.2, -.84], [-.08, -.9 * puff], [-.5 * puff, -.64], [-.72, -.36, 1], [-.3, -.3], [.12, -.46]], k.grain(c2, 0, -.8, -.36, -.26));
        k.at(-.02, -.7, (o.wing || 0), 1, () => { k.blob(wg(beat(0)), c2); if (F < 1) { k.line([[.04, .14], [-.18, .24]], k.a(belly, 1 - F), .05); k.line([[-.02, .02], [-.26, .14]], k.a(belly, 1 - F), .035); } });
        const up = o.up || 0; k.at(.26, -.8, -up * .95, 1, () => { if (P) k.tube([[-.04, .1], [.06, -.2]], [.44, .3], '#4E8C7C'); const R = P ? .19 : .27, hx = .08, hy = P ? -.28 : -.13; k.circle(hx, hy, R, P ? c : '#EFE2CC'); if (!P) { k.blob([[hx + .25, hy - .06], [hx + .1, hy - .28], [hx - .2, hy - .22], [hx - .3, hy + .06], [hx - .2, hy + .16], [hx - .1, hy - .04]], '#7E4A2C'); k.circle(hx - .06, hy + .07, .055, '#33231E'); k.blob([[hx + .22, hy + .04], [hx + .2, hy + .24], [hx + .04, hy + .3], [hx + .1, hy + .12]], '#33231E'); }
          const m = (o.open || 0) * .36, bk = P ? '#4A4552' : '#4C3A33', bx = hx + R * .86; k.at(bx, hy + .01, -m, 1, () => k.poly([[-.03, -.07], [.24, .0], [-.02, .02]], bk)); k.at(bx, hy + .02, m, 1, () => k.poly([[-.03, 0], [.2, .01], [-.03, .06]], k.light(bk, .15)));
          const e = o.eye ?? 1; if (e > .3) { k.oval(hx + .09, hy - .05, .045, .05 * e, 0, P ? '#E0703C' : '#1D1518'); k.circle(hx + .1, hy - .055, P ? .026 : .014, P ? '#1D1518' : '#FFFFFF'); } else k.line([[hx + .04, hy - .05], [hx + .09, hy - .03], [hx + .14, hy - .05]], '#1D1518', .025); });
      }); }); };
    const S0 = DX + 74, GAP = 178, serve = [3.2, 8.2, 13.2, 46.2, 51.6], hopT = [5, 10, 15, 48.6], drop = (T, y1) => k.drop(t, T, -18, y1, { n: 0 });
    // the pigeon has never heard of queues
    const pin = k.seg(t, 17.6, 19.2, 'out'), pout = k.seg(t, 36.8, 39, 'in2'), pushed = k.seg(t, 18.5, 19.3, 'back') * (1 - k.seg(t, 39.6, 41.2));
    [4, 3, 2, 1, 0].forEach(i => {
      const kid = i === 4, s = [150, 142, 156, 146, 112][i], T = serve[i], gone = i < 3 ? t - T - 1.5 : -1; let q = i, hy = 0, sq = 0;
      hopT.forEach((h, n) => { if (n < i) { const u = k.clamp((t - h - (i - n) * .14) / .7); q -= k.E.io(u); hy -= 34 * k.abs(k.sin(u * k.TAU)) * (u < 1 ? 1 : 0); sq += k.settle(t, h + (i - n) * .14 + .7, .09, 4, 6); } });
      let x = S0 + GAP * q + 285 * pushed * (k.tall ? .6 : 1) * (i > 2 ? 1 : 0), y = Y + hy; const imp = i > 2 ? 26 * k.sin(k.clamp((t - 18.5) / .8) * k.PI) : 0; y -= imp;
      const got = k.seg(t, T + .5, T + .62) * (1 - k.seg(t, T + 1.1, T + 1.5)), wait = k.seg(t, T - 1.3, T - .7) * (1 - k.seg(t, T + .5, T + .8));
      let fly = 0; if (gone > 0) { const u = k.clamp(gone / 1.9), a = k.E.in(u); if (u >= 1) return; fly = k.seg(gone, 0, .22); x -= 1150 * a; y -= 70 * k.sin(k.min(1, u * 3) * k.PI / 2) + 560 * a; }
      const cross = i > 2 ? k.pulse(t, 19.4 + (i - 3) * .3, 39, .4) : 0, peek = i === 3 ? k.pulse(t, 28, 33, .5) : 0, bath = kid ? k.seg(t, 52, 52.6) : 0, fl = bath * k.abs(k.sin(t * 15)) * k.clamp(.35 + k.osc(t, 2.6)) ;
      sp(x - 24 * peek, y, s, { up: k.max(wait, .8 * bath * k.pulse(t, 52, 60, .4)), open: wait * .9 + cross * .5 * k.max(0, k.sin(t * 9 + i)) * k.clamp(k.osc(t, 4.3, i * .4) * 3), fly, flap: t * 5.5, sq: sq - got * .16 - .1 * k.pulse(gone, -.3, .1, .2), puff: .1 * got + .12 * cross + .16 * bath + .015 * k.osc(t, 2.2, i * .3), wing: -.5 * fl - .18 * got, tail: k.osc(t, 1.7 + i * .2, i * .3) * .3 + .4 * cross, eye: got > .4 ? 0 : k.blink(t, i), lean: -.12 * peek + .06 * k.osc(t, 3 + i * .3, i * .2) });
    });
    if (pin > 0 && t < 39.2) { const fly = 1 - k.seg(t, 18.9, 19.25) + k.seg(t, 36.8, 37.05), x = S0 + 26 + 900 * (1 - pin) - 1100 * pout, y = Y - 420 * (1 - pin) - 620 * pout; sp(x - 6, y, 236, { big: 1, fly, flap: t * 4.2, up: k.keys(t, [[20.4, 0], [21.4, 1.05], [27.6, 1.05], [28.2, .5], [29.6, .5], [30.2, 1.15], [34.6, 1.15], [35.6, 0]]), open: k.keys(t, [[21, 0], [21.8, 1], [27.4, 1], [28, 0], [30, 0], [30.6, 1], [33.8, 1], [34.6, 0]]), sq: k.settle(t, 19.2, .1, 2.6, 5) + .012 * k.osc(t, 2), eye: k.blink(t, 9), tail: .3 * k.osc(t, 2.4) }); }
    // the drop: grows, thinks, falls
    const D = '#8FD3DC', dr = (x, y, r, z = 1) => { k.blob([[x, y - r * 1.9 * z, 1], [x + r, y], [x, y + r], [x - r, y]], D); k.oval(x - r * .35, y, r * .22, r * .36, .2, '#FFFFFF'); }; let gr = 0;
    serve.forEach((T, i) => { const y1 = i === 4 ? 176 : 142, d = drop(T, y1), start = i === 3 ? 20 : T - 3.6; if (t > start && t <= T) gr = i === 3 ? .72 * k.seg(t, 19, 24) + .28 * k.seg(t, 44.4, 46) : k.seg(t, start, T, 'in2'); if (t > T && t < d.land) dr(DX, d.y, 15, 1.2); const u = (t - d.land) / .55; if (u > 0 && u < 1) k.range(8, j => { const a = -k.PI * (.08 + .84 * j / 7); k.circle(DX + k.cos(a) * 95 * u, y1 + k.sin(a) * 100 * u + 150 * u * u, 7 * (1 - u) + 1, D); }); });
    if (t > 53) k.range(4, j => { const P = 1.05, n = k.floor((t - 53 - j * .26) / P), u = t - 53 - j * .26 - n * P; if (n >= 0 && u < .42) dr(DX + 2, -18 + 1450 * u * u * 0.76, 10); if (n >= 0 && u >= .42 && u < .95) { const v = (u - .42) / .53; k.range(5, a => k.circle(DX + 10 + (a - 2) * 46 * v, 178 - 70 * k.sin(v * k.PI) * (1 - k.abs(a - 2) * .2) + 60 * v, 6 * (1 - v) + 1, D)); } });
    if (gr > 0) { const w = 1 + .05 * k.sin(t * 9) * gr; dr(DX, -26 + 12 * gr, 3 + 13 * gr * w, .5 + .4 * gr); }
    });
    k.glow(-480, -520, 760, glow, .55);
  },
};
