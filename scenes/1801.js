export default {
  uk: 'П’ять штифтів згодні. Заходь',
  en: 'All five pins agree. Come in',
  draw(g, t, k) { // section through a door lock
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, brass = '#E3B04B', steel = k.mix(pale, pop, .25);
    const open = k.seg(t, 46, 62, 'out2'), turn = k.seg(t, 40, 43.5);
    k.bg(k.mix(bg, mid, .35), k.mix(bg, mid, .55)); k.range(16, i => k.line([[k.L, k.T + i * 150 + 30 * k.sin(i)], [0, k.T + i * 150 + 40 + 20 * k.sin(i * 2)], [k.R, k.T + i * 150 + 10]], k.a(mid, .3), 7 + 5 * k.rand(i))); // wood
    if (open > 0) { k.poly([[k.R + 5, k.T], [k.R + 5 - 395 * open, k.T], [k.R + 5 - 395 * open, k.B], [k.R + 5, k.B]], k.mix(glow, pale, .3)); k.beam([[k.R - 390 * open, -300], [k.R - 390 * open, 300], [k.L, 700], [k.L, -420]], glow, .5 * open); }
    k.at(k.tall ? 78 : 0, 20, 0, k.tall ? .76 : 1.05, () => {
      const S = -40, X = j => -190 + j * 112, cut = [[34, 74, 22, 60, 40], [66, 26, 70, 30, 78]], F = 420; // cut heights measured down from the shear line
      const ins = k.keys(t, [[0, -560], [8, F, 'soft'], [9, F - 14], [10, F], [13, F], [18, -620, 'in2'], [23, -620], [32, F, 'soft'], [60, F]]), wrong = t < 20.5, C = cut[wrong ? 1 : 0], jig = k.pulse(t, 9.5, 13, .5) * k.sin(t * 26) * 5;
      const prof = s => { if (s < 0) return 108; const base = 8 + 100 * k.clamp(1 - s / 66); if (s < 60) return base; let v = 6, bd = 1; for (let j = 0; j < 5; j++) { const d = k.abs(s - (F - X(j))) / 46; if (d < 1) v = k.lerp(C[j], 6, d * d * (3 - 2 * d)); } return v; };
      // housing
      k.box(-330, -400, 760, 640, k.dark(brass, .28), 60); k.box(-330, -400, 760, 640, k.grain(k.dark(brass, .5), 0, -200, 400, 300), 60); k.box(-310, -380, 720, 600, brass, 48); k.box(-310, -380, 720, 600, k.grain(k.a(k.dark(brass, .35), .9), 60, -200, 460, 260), 48);
      k.line([[-284, -350], [-270, -366], [370, -366]], k.a(pale, .55), 6, { smooth: false }); for (const [x, y, r] of [[-268, 190, .4], [368, 190, 1.2], [368, -334, 2]]) { k.circle(x + 3, y + 4, 24, k.dark(brass, .45)); k.circle(x, y, 22, k.light(brass, .1)); k.circle(x, y, 22, k.grain(k.dark(brass, .4), x - 8, y - 8, x + 20, y + 24)); k.at(x, y, r, 1, () => k.box(-17, -3.5, 34, 7, k.dark(brass, .5), 2)); }
      k.box(-330, S, 760, 178, k.dark(brass, .16), 10); k.box(-330, S, 760, 178, k.grain(k.dark(brass, .42), 0, S + 40, 0, S + 230), 10); k.line([[-330, S], [430, S]], k.dark(brass, .45), 4, { smooth: false });
      const ks = k.lerp(1, .22, turn), cy = S + 92; k.box(-330, S + 4, 780, 124, k.mix(deep, mid, .15), 6); // keyway
      for (let j = 0; j < 5; j++) k.box(X(j) - 34, -350, 68, S + 352 + (turn > 0 ? 0 : 110), k.mix(deep, mid, .2), 12);
      // key
      const kx = ins + jig * .4, pts = []; for (let x = kx - 700; x <= kx; x += 9) pts.push([x, S + (kx - x > 660 ? 8 : prof(kx - x))]); const kc = wrong ? steel : '#C9D3DC';
      k.at(0, cy, 0, [1, ks], () => k.at(0, -cy + jig * .3, 0, 1, () => { k.poly([...pts, [kx + 6, S + 112], [kx - 8, S + 126], [kx - 700, S + 126]], kc); k.poly([...pts, [kx + 6, S + 112], [kx - 8, S + 126], [kx - 700, S + 126]], k.grain(k.a(k.dark(kc, .45), .9), 0, S + 40, 0, S + 170)); k.box(kx - 690, S + 84, 580, 12, k.dark(kc, .22), 6); k.box(kx - 706, S - 14, 44, 156, k.dark(kc, .12), 8); }));
      k.at(kx - 800, cy, 0, [1, k.lerp(1, .35, turn)], () => { const c = wrong ? k.mix(mid, deep, .2) : pop, b = wrong ? [[120, -60], [60, -150], [-70, -178], [-190, -110], [-214, 0], [-190, 110], [-70, 178], [60, 150], [120, 60]] : [[120, -52], [70, -96], [30, -176], [-70, -186], [-112, -112], [-196, -84], [-224, 0], [-196, 84], [-112, 112], [-70, 186], [30, 176], [70, 96], [120, 52]]; k.at(8, 14, 0, 1, () => k.blob(b, k.dark(c, .4))); k.blob(b, c); k.blob(b, k.grain(k.a(deep, .6), -40, -40, 130, 170)); k.at(-14, 0, 0, .84, () => k.blob(b, null, k.light(c, .14), 7)); k.circle(-128, 0, 38, k.dark(c, .4)); k.circle(-131, -3, 33, k.mix(bg, mid, .5)); });
      { const hs = 330, rel = k.seg(t, 44.5, 46), hx = kx - 950 - 380 * rel, tw = turn * (1 - rel); k.hand(hx - .74 * hs, cy + 20 + 34 * tw, hs, { curl: k.lerp([.72, .5, .56, .62, .68], [.2, .15, .18, .22, .28], rel), side: 1, rot: -.06 - .3 * tw, sleeve: wrong ? '#7A5A86' : '#5E8A55', skin: '#D9A07C' }); } // the same hand tries again
      // pins with opinions
      for (let j = 0; j < 5; j++) {
        const L = cut[0][j], b = turn > 0 ? S + L : S + prof(kx - X(j)), ok = !wrong && t > 32, sad = wrong && t > 8 && t < 14, hop = ok && t < 40 ? -7 * k.abs(k.sin(k.clamp((t - 33 - j * .35) * 2.2, 0, k.PI))) * 0 : 0, top = b - L + hop, c = k.mix(k.mix(pale, brass, .2), pop, wrong ? 0 : k.seg(t, 32.2 + j * .25, 32.8 + j * .25)), sy = k.cos(turn * 1.3);
        const dTop = top - 74; k.box(X(j) - 27, dTop, 54, 72, steel, 8); k.box(X(j) - 27, dTop, 54, 72, k.grain(k.a(deep, .55), X(j) - 6, 0, X(j) + 40, 0), 8);
        const sp = []; for (let q = 0; q <= 12; q++) sp.push([X(j) + (q % 2 ? 20 : -20), k.lerp(-344, dTop - 3, q / 12)]); k.line(sp, k.mix(deep, steel, .5), 6);
        k.at(0, cy, 0, [1, turn > 0 ? sy : 1], () => k.at(0, -cy, 0, 1, () => { k.blob([[X(j) - 27, top + 2, 1], [X(j) + 27, top + 2, 1], [X(j) + 27, b - 20], [X(j), b], [X(j) - 27, b - 20]], c); if (L > 26 || 1) { const ey = top + 17, bl = k.blink(t, j), gx = k.clamp((kx - X(j)) / 300, -1, 1) * -3; for (const s of [-1, 1]) { k.oval(X(j) + s * 11, ey, 7, 8 * bl + 1, 0, '#FFFFFF'); k.circle(X(j) + s * 11 + gx, ey + (ok ? -1 : 2), 3.4 * bl + .5, deep); if (sad) k.line([[X(j) + s * 17, ey - 10], [X(j) + s * 5, ey - 14 + (j % 2) * 3]], deep, 3, { smooth: false }); } if (L > 38) k.line([[X(j) - 8, ey + 17 + (ok ? 0 : 4)], [X(j), ey + 17 + (ok ? 5 : 0)], [X(j) + 8, ey + 17 + (ok ? 0 : 4)]], deep, 3); } }));
        if (ok) { const u = k.clamp((t - 34 - j * .7) / 1); if (u > 0 && u < 1) k.circle(X(j), S, 20 + 60 * u, null, k.a(pale, 1 - u), 6); }
      }
      { const lit = k.seg(t, 37.8, 38.3); k.line([[-330, S], [430, S]], k.a(k.mix(k.dark(brass, .45), glow, lit), .9), 4 + 3 * lit, { smooth: false }); }
    });
    if (open > 0) k.range(14, i => { const u = k.loop(t, 7 + i % 4, k.rand(i)); k.circle(k.R - 380 * open - 700 * u * k.rand(i + 7), -300 + 600 * k.rand(i + 3) - 60 * k.sin(u * 5), 5, k.a(pale, .8 * open * k.sin(u * k.PI))); });
    if (open > 0) k.glow(k.R - 100, 0, 700, glow, .7 * open); k.vignette(deep, .4);
  },
};
