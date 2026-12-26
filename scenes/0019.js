export default {
  uk: 'Шкарпетки вирішують, хто не повернеться',
  en: 'The socks are choosing who will not come back',
  draw(g, t, k) { // porthole of a washing machine
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P;
    const spin = k.spline(t, [[0, 0], [8, 5], [11, 6.2], [13, 6.2], [22, 1], [25, -.4], [28, 0], [40, 26], [47, 58], [52, 66], [56, 67.4], [60, 67.6]]), fast = k.pulse(t, 32, 51, 5), sh = 5 * k.sin(t * 57) * fast, shy = 4 * k.sin(t * 71) * fast, wl = k.lerp(40, 330, k.seg(t, 27, 33)), suds = 1 - k.seg(t, 28, 36);
    k.bg(k.mix(bg2, mid, .3)); k.range(12, i => k.range(24, j => k.box(-1200 + i * 210, -1200 + j * 105, 202, 97, k.a(bg, .3 + .2 * k.rand(i * 24 + j)), 4)));
    k.at(sh, shy, 0, 1, () => {
      const body = k.mix(pale, bg2, .42); k.shadow(20, 520, 560, 60, deep, .8); k.box(-520, -640, 1040, 1180, body, 40); k.box(-520, -640, 1040, 1180, k.grain(k.a(mid, .85), 0, -200, 560, 560), 40); k.box(-520, -640, 1040, 200, k.mix(body, mid, .12), [40, 40, 0, 0]); k.line([[-520, -440], [520, -440]], k.a(mid, .7), 5);
      k.at(-400, -478, 0, 1, () => { k.box(-60, -10, 200, 22, k.a(mid, .5), 8); });
      k.box(-90, -494, 200, 44, deep, 8); k.digits(10, -472, 27, '#5AD1C8'); k.circle(230, -472, 22, k.mix(soft, pale, .4)); k.at(230, -472, spin * .02 + 1, 1, () => k.box(-3, -20, 6, 16, deep)); k.range(3, i => k.circle(300 + i * 40, -472, 8, k.floor(t / 20) >= i ? (i === 2 ? '#5AD1C8' : pop) : k.mix(mid, deep, .4)));
      // door
      k.circle(12, 40, 412, k.a(deep, .35)); k.circle(0, 24, 404, k.mix(soft, pale, .35)); k.circle(0, 24, 404, k.grain(k.a(mid, .95), -100, -100, 330, 380)); k.circle(0, 24, 338, k.mix(deep, mid, .3)); const R = 316; k.box(388, -40, 44, 130, k.mix(soft, mid, .4), 16);
      k.clip(c => c.arc(0, 24, R, 0, k.TAU), () => {
        k.circle(0, 24, R, k.rad(0, 24, 40, R, k.mix(bg2, mid, .6), k.mix(deep, bg2, .5))); k.at(0, 24, spin, 1, () => { k.range(3, r => k.range(10 + r * 6, i => { const a = i / (10 + r * 6) * k.TAU; k.circle(k.cos(a) * (90 + r * 76), k.sin(a) * (90 + r * 76), 9, k.a(deep, .7)); })); k.range(3, i => { const a = i / 3 * k.TAU; k.tube([[k.cos(a) * 316, k.sin(a) * 316], [k.cos(a) * 240, k.sin(a) * 240]], [70, 34], k.mix(mid, soft, .25)); }); });
        const surf = x => wl - 30 + 20 * k.sin(x / 80 + t * 3) + 12 * k.sin(x / 37 - t * 4.4), W = [[-360, 400, 1], [-360, surf(-360), 1]]; for (let x = -300; x <= 300; x += 60) W.push([x, surf(x)]); W.push([360, surf(360), 1], [360, 400, 1]);
        // socks: soft worms with a heel
        const C = [pop, glow, '#5AD1C8', '#8C6BD1', '#A9C98A', '#F2F0E8', '#F2F0E8'];
        const sock = (x, y, r, c, i, s = 1) => k.at(x, y, r, s, () => { const w = .5 * k.wob(t, i + 10, 1.4) * (1 - fast), p = [[0, -76], [6 + 12 * w, -20], [-2, 26], [22, 58], [78, 62 + 10 * w]]; k.tube(p, [50, 48, 50, 54, 42], c); k.tube(p, [50, 48, 50, 54, 42], k.grain(k.a(k.dark(c, .5), .8), 0, -20, -40, 60)); k.tube([[-1, -80], [1, -62]], 56, k.dark(c, .22)); k.circle(4, 48, 22, k.dark(c, .15)); if (i % 3 === 0) k.range(3, j => k.line([[-20 + 4 * w * j, -44 + j * 22], [26 + 4 * w * j, -44 + j * 22]], k.a('#fff', .5), 7)); if (i % 3 === 1) k.range(4, j => k.circle((j % 2) * 18 - 6, -44 + j * 20, 5, k.a('#fff', .6))); });
        const N = 7, chosen = 1; k.range(N, i => { const a = spin * (.75 + .03 * i) + i / N * k.TAU, tum = 1 - fast, r = k.lerp(150 + 60 * k.sin(a * 1.7 + i), 248, fast), x0 = k.cos(a) * r, y0 = 24 + k.sin(a) * r + 60 * tum * (1 - k.sin(a)) * .5; let x = x0 + 26 * k.wob(t, i, .7) * tum, y = y0 + 24 * k.wob(t, i + 20, .7) * tum, ro = a + 1.4 + .6 * k.wob(t, i + 5, .6) * tum;
          const meet = k.pulse(t, 11, 24, 2.4), aa = i / N * k.TAU - 1.57 + .05 * k.osc(t, 5); x = k.lerp(x, k.cos(aa) * 170, meet); y = k.lerp(y, 60 + k.sin(aa) * 150, meet); ro = k.lerp(ro % k.TAU, k.cos(aa) * .5 + .25 * k.sin(t * 3 + i) * (i === (k.floor(t * .8) % N) ? 1 : .2), meet);
          if (i === chosen) { const c = k.pulse(t, 17, 24, 1); x = k.lerp(x, 0, c); y = k.lerp(y, 50, c); ro += .3 * k.sin(t * 5) * c; if (t > 49) return; } sock(x, y, ro, C[i], i, .95); });
        k.blob(W, k.a(k.mix('#7FD6E8', mid, .45), .38)); k.range(26, i => { const x = -300 + i * 24, y = surf(x); k.circle(x, y, 18 + 12 * k.rand(i), k.a(pale, .75 * suds)); }); k.range(16, i => { const u = k.loop(t, 3 + k.rand(i) * 2, k.rand(i + 9)); k.circle(-260 + 520 * k.rand(i + 3) + 12 * k.sin(t * 3 + i), 330 - u * (330 - wl), 6 + 8 * k.rand(i + 5), null, k.a(pale, .6 * suds * (1 - u * .4)), 3); });
        k.circle(0, 24, R, k.rad(0, 24, R * .7, R, k.a(deep, 0), k.a(deep, .75)));
      });
      k.line([0, 1, 2, 3, 4, 5].map(i => { const a = -2.9 + i * .2; return [k.cos(a) * 280, 24 + k.sin(a) * 280]; }), k.a('#fff', .5), 20); k.circle(k.cos(-1.7) * 280, 24 + k.sin(-1.7) * 280, 11, k.a('#fff', .45));
    });
    k.box(k.L, 470, k.W, k.B, k.mix(bg, deep, .3)); k.box(k.L, 466, k.W, 9, k.mix(mid, bg, .3)); if (k.tall) { k.range(5, r => k.range(9, i => { const y = 480 + r * r * 14 + r * 84, h = 84 + 28 * r, z = 1 + .16 * r, z2 = 1 + .16 * (r + 1); if ((i + r) % 2) k.poly([[(-720 + i * 160) * z, y], [(-560 + i * 160) * z, y], [(-560 + i * 160) * z2, y + h], [(-720 + i * 160) * z2, y + h]], k.a(mid, .16)); })); }
    // the chosen one squeezes out through the seam, falls, stretches and stays
    const e = k.anti(t, 49, 51.6, .03, .05), fd = k.drop(t, 52.6, 372, 444, { bounce: .28, g: 900 }), fl = k.seg(t, 52.6, 53.2), lie = k.seg(t, 54, 56.4); if (t > 49) { if (t > 52.6) k.shadow(402, 474, 120 * fl, 12, deep, .6); k.at(k.lerp(262 + 26 * e, 392, fl), fd.y, k.lerp(-.5 + .2 * k.sin(t * 6) * (1 - fl), -1.52, fl), 1, () => k.clip([[-200, -40 + 170 * (1 - e) - 60], [200, -40 + 170 * (1 - e) - 60], [200, 300], [-200, 300]].map(q => t > 51.6 ? [q[0], q[1] < 200 ? -300 : q[1]] : [q[0], q[1] < 200 ? q[1] - 150 * e : q[1]]), () => { const w = .5 * k.sin(t * 6) * (1 - lie), c = glow, p = [[0, -76 - 10 * lie], [6 + 12 * w, -20], [-2, 26], [22, 58], [78, 62 + 16 * w - 14 * lie]]; k.tube(p, [50, 48, 50, 54, 42], c); k.tube(p, [50, 48, 50, 54, 42], k.grain(k.a('#A8661E', .8), 0, -20, -40, 60)); k.tube([[-1, -80 - 10 * lie], [1, -62 - 8 * lie]], 56, k.dark(c, .22)); k.range(4, j => k.circle((j % 2) * 18 - 6, -44 + j * 20, 5, k.a('#fff', .7))); })); }
    k.vignette(deep, .6);
  },
};
