export default {
  uk: 'Олівець скінчився раніше, ніж кит',
  en: 'The pencil ran out before the whale did',
  draw(g, t, k) { // macro: paper, graphite, a very large animal
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Z = k.tall ? .84 : 1, blue = '#2F6FA8';
    k.bg(k.mix(bg, '#D9B98A', .35)); k.range(12, i => k.line([[k.L, -1050 + i * 190], [0, -1040 + i * 190], [k.R, -1056 + i * 190]], k.a('#8A5A3E', .16), 5)); 
    k.at(k.tall ? -48 : 0, 0, 0, Z, () => {
      const PW = [[-800, -560], [k.tall ? 980 : 780, -600], [k.tall ? 980 : 800, 560], [-780, 590]]; k.poly(PW.map(([x, y]) => [x + 16, y + 22]), k.a(deep, .18)); k.poly(PW, pale); k.poly(PW, k.speck(k.a(mid, .18), .1)); k.poly(PW, k.grain(k.a(mid, .3), 100, 60, 780, 640));
      // the whale: one long line, then the belly, then small things
      const swim = k.seg(t, 45, 59.5, 'in2'), alive = k.seg(t, 42, 44), wx = -760 * swim * 1.5, wy = -90 * swim + 22 * k.sin((t - 42) * 1.7) * alive * k.seg(t, 43, 47), tail = alive * k.sin((t - 42) * 3.2) * 34;
      const main = [[-440, 40], [-430, -90], [-320, -190], [-140, -230], [70, -200], [230, -110], [330, -20], [400, -60 + tail], [380, -170 + tail], [450, -120 + tail], [540, -180 + tail], [520, -70 + tail], [440, 0 + tail * .6], [350, 90], [200, 170], [20, 214], [-180, 210], [-350, 160], [-440, 40]], belly = [[-436, 60], [-330, 74], [-190, 90], [-60, 130], [40, 212]], fin = [[-100, 130], [-60, 220], [30, 290], [50, 230], [0, 150]], P = k.curve(main, 7), B = k.curve(belly, 6), F = k.curve(fin, 6);
      const parts = [[2, 19, P], [20, 23.4, B], [24, 27, F], [27.8, 29.4, k.curve([[-330, 110], [-250, 126], [-120, 176]], 6)], [30, 31.4, k.curve([[-390, 100], [-290, 146], [-180, 196]], 6)]], sm = []; let tip = [-440, 40];
      k.clip(PW, () => k.at(wx, wy, -.05 * alive * k.sin((t - 42) * 1.7) * (1 - 0), 1, () => {
        const fill = k.seg(t, 33, 41); if (fill > 0) k.clip(P, () => { k.poly(P, k.a(blue, .72 * fill)); k.poly(P, k.grain(k.a('#173F66', fill), 0, -160, 0, 190)); k.blob([[-446, 60], [-190, 90], [40, 214], [-180, 280], [-460, 240]], k.a(pale, .85 * fill)); }); // the pencil shades in hatching below
        for (const [a, b, q] of parts) { const u = k.seg(t, a, b, 'lin'); if (t < a) continue; const n = u * (q.length - 1), o = q.slice(0, k.floor(n) + 1), f = k.floor(n); if (f < q.length - 1) o.push(k.lerp(q[f], q[f + 1], n - f)); if (o.length > 1) { k.line(o, k.a(deep, .3), 13, { smooth: false }); k.line(o, k.mix(deep, blue, .25), 7, { smooth: false }); } if (t < 33) tip = o[o.length - 1]; }
        if (t > 32) { const op = alive > .5 ? k.max(.1, k.blink(t, 2)) : 1, z = k.spring(t, 32, 2, 5); k.circle(-330, 24, 17 * z, pale); k.oval(-332, 24, 12 * z, 13 * z * op, 0, deep); k.circle(-327, 19, 4 * z, pale); if (alive > .3) k.line([[-352, -2], [-332, -10], [-314, -2]], deep, 5); }
        const sp = k.max(k.pulse(t, 43, 47, .5), k.pulse(t, 50, 54, .5)); if (sp > 0) k.range(12, i => { const u = k.loop(t, .9, i / 12), s = i % 2 ? 1 : -1; k.oval(-190 + s * 110 * u * sp, -236 - 170 * k.sin(u * k.PI * .8) * sp, 9 - 3 * u, 12 - 4 * u, 0, k.a(blue, .8 * sp * (1 - u * .6))); });
      }));
      if (swim > .02) { k.range(5, i => { const u = k.loop(t, 3.4, i / 5); k.line([[-600 + i * 250 - 80 * u, 300 + (i % 2) * 60], [-540 + i * 250 - 80 * u, 288 + (i % 2) * 60], [-480 + i * 250 - 80 * u, 300 + (i % 2) * 60]], k.a(blue, .6 * k.sin(u * k.PI) * k.seg(t, 45, 48)), 6); }); }
      // shading hatches go with the hand
      if (t >= 33) { const T = k.min(t, 41.4), u = k.seg(T, 33, 41, 'lin'); tip = [k.lerp(-360, 330, u) + 46 * k.sin(T * 13), -60 + 90 * k.cos(T * 13) * k.sin(u * k.PI) + 30 * u]; }
      const away = k.seg(t, 41.4, 44), len = k.lerp(560, 46, k.seg(t, 2, 41, 'lin')), next = parts.find(p => t < p[0]); if (t < 33 && next && t > 2) { const prev = parts[parts.indexOf(next) - 1]; if (prev && t > prev[1]) tip = k.lerp(prev[2][prev[2].length - 1], next[2][0], k.seg(t, prev[1], next[0])); } else if (t >= 31.4 && t < 33) tip = k.lerp([-180, 196], [-314, -60 + 0], k.seg(t, 31.4, 33));
      const end = [330, 60]; const q = k.lerp(tip, [k.tall ? 420 : 560, 330], away), a = -.62 + .06 * k.sin(t * 1.9), press = t < 41 ? 1 : 0;
      // pencil: yellow, hexagonal, disappearing
      const dirx = k.cos(a), diry = k.sin(a), PEN = () => k.at(q[0], q[1], a, 1, () => { k.poly([[0, 0], [62, -30], [62, 30]], '#EBCB95'); k.poly([[0, 0], [20, -10], [20, 10]], blue); k.box(60, -30, len, 20, '#F7D75A'); k.box(60, -10, len, 20, '#F2C230'); k.box(60, 10, len, 20, '#C9961E'); k.range(3, i => k.circle(60, -20 + i * 20, 10, '#EBCB95')); k.box(60 + len, -31, 34, 62, k.mix(mid, pale, .5)); k.line([[70 + len, -31], [70 + len, 31]], k.a(deep, .4), 4); k.box(94 + len, -28, 42, 56, pop, [4, 20, 20, 4]); });
      k.at(q[0] + 24, q[1] + 60, a, 1, () => k.box(40, -20, len + 80, 40, k.a(deep, .14), 18)); PEN();
      const hd = k.min(120, 60 + len * .5), rl = 640 * k.seg(t, 44, 46, 'in2'), hr = k.PI + .42, hx = q[0] + dirx * hd - 203 * k.cos(hr) - 64 * k.sin(hr) - 214 + rl, hy = q[1] + diry * hd - 203 * k.sin(hr) + 64 * k.cos(hr) - 128 + rl * .45; if (rl < 640) { k.line([[hx + 640, hy + 318], [hx + 1814, hy + 842]], '#D8434E', 150); k.hand(hx + 214, hy + 128, 290, { pose: 'pinch', rot: hr, flip: true, skin: '#E0A57F', sleeve: '#D8434E' }); }
      // shavings: what the whale is made of
      k.range(7, i => { const s = 5 + i * 5, u = k.seg(t, s, s + .8, 'in2'); if (t > s) k.at(360 + (i * 83) % 300, k.lerp(-700, 380 + (i * 47) % 110, u), i + u * 2, 1, () => { k.blob([[-34, 10], [-20, -22], [22, -24], [38, 6], [14, -4], [-8, -2]], '#EBCB95'); k.line([[-34, 10], [-20, -22], [22, -24], [38, 6]], '#F2C230', 6); }); });
    }); k.vignette(mid, .35);
  },
};
