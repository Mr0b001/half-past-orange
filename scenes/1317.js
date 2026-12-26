export default {
  uk: 'Нагорі є вітер. Він нікому не каже',
  en: 'There is a breeze up here. He tells no one',
  draw(g, t, k) { // siesta of a crane operator
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, H = 330, sea = k.mix('#79C2BC', bg2, .3), sw = .1 * k.osc(t, 6.4) * (.6 + .5 * k.seg(t, 18, 26)), cr = k.mix('#D9586A', bg, .08);
    k.bg(k.mix(bg2, pale, .6), bg2, bg); k.circle(-560, -330, 70, pale); k.glow(-560, -330, 560, glow, .9);
    k.cloud(-1000 + t * 12, -120, 260, k.a(pale, .9)); k.range(5, i => k.blob([[-1200 + i * 560, H, 1], [-1000 + i * 560, H - 90 - 60 * k.rand(i)], [-720 + i * 560, H - 40], [-560 + i * 560, H, 1]], k.mix(bg, mid, .2))); k.range(30, i => { const h = 24 + 60 * k.rand(i); k.box(-900 + i * 62, H - h, 58, h, k.mix(k.pick([bg, '#E7A98C', soft], i), mid, .25)); });
    k.box(k.L, H, k.W, k.B, sea); k.range(18, i => k.line([[-900 + i * 105 + 12 * k.osc(t, 5, i * .3), H + 16 + (i % 5) * 32], [-860 + i * 105 + 12 * k.osc(t, 5, i * .3), H + 16 + (i % 5) * 32]], pale, 4));
    k.at(k.tall ? -120 : 0, 0, 0, 1, () => {
    // ship and people the size of rice
    const sx = 700 - t * 7; k.poly([[sx - 200, H - 14], [sx + 230, H - 14], [sx + 200, H + 34], [sx - 170, H + 34]], deep); k.range(9, i => k.box(sx - 150 + i * 34, H - 14 - 26 * (1 + i % 3), 32, 26 * (1 + i % 3), [pop, '#D9586A', '#F0C419', mid][i % 4])); k.box(sx + 160, H - 80, 48, 66, pale);
    k.box(-1200, H + 40, 2400, 900, k.mix(bg, mid, .34)); k.box(-1200, H + 34, 2400, 12, k.mix(mid, deep, .2)); k.range(7, i => { const x = -560 + i * 190 + 30 * k.wob(t, i, .15); k.person(x, H + 96, 50, { look: { topC: [pop, pale, '#F0C419'][i % 3], hat: 'helmet', hatC: '#F0C419' }, view: 'front' }); });
    if (k.tall) k.range(5, r => k.range(5, i => { const x = -520 + i * 250 + (r % 2) * 90, y = 520 + r * 120; k.box(x + 10, y + 12, 226, 88, k.a(deep, .16)); k.box(x, y, 226, 88, k.mix(['#D9586A', pop, '#F0C419', pale, mid][(i * 2 + r) % 5], bg, .6), 4); k.range(9, j => k.line([[x + 16 + j * 24, y + 8], [x + 16 + j * 24, y + 80]], k.a(deep, .16), 4)); }));
    // crane: mast, jib, counterweight
    const slew = 1 - .05 * k.osc(t, 34), jx = u => -330 + u * slew; const lat = (x0, y0, x1, y1, w, n) => { const a = k.atan2(y1 - y0, x1 - x0), L = k.hypot(x1 - x0, y1 - y0); k.at(x0, y0, a, 1, () => { k.line([[0, -w], [L, -w]], cr, 11); k.line([[0, w], [L, w]], cr, 11); for (let i = 0; i < n; i++) k.line([[i * L / n, -w], [(i + .5) * L / n, w], [(i + 1) * L / n, -w]], cr, 6, { smooth: false }); }); };
    lat(-330, H + 60, -330, -330, 34, 11); lat(jx(-420), -350, jx(1060), -350, 20, 26); k.line([[jx(-400), -372], [-330, -470], [jx(560), -372]], cr, 7, { smooth: false }); k.box(jx(-420), -340, 150, 110, k.mix(deep, mid, .3), 6); k.box(-290, -330, 96, 116, cr, 8); k.box(-272, -316, 66, 62, k.mix(pop, pale, .6), 6); const dr = k.osc(t, 9); k.at(-232, -212, .06 * dr, 1, () => k.box(-14, 0, 40, 34, '#8A6248', 3));
    // trolley, cables, hammock
    const tx = jx(560); k.box(tx - 52, -336, 104, 26, deep, 6); const push = k.pulse(t, 40, 44, .8);
    k.at(tx, -316, sw, 1, () => {
      const y = 190 + 14 * k.seg(t, 30, 32) * (1 - k.seg(t, 46, 47)); k.line([[-10, 0], [-10, y]], deep, 4); k.line([[10, 0], [10, y]], deep, 4); k.box(-26, y - 6, 52, 40, '#F0C419', 8); k.line([[0, y + 30], [0, y + 54], [18, y + 66], [6, y + 82], [-12, y + 74]], deep, 9); k.line([[-2, y + 76], [-265, y + 214]], '#8A6248', 5); k.line([[-2, y + 76], [265, y + 214]], '#8A6248', 5);
      let bread = [0, 0]; const hm = [[-270, y + 210], [-180, y + 300], [0, y + 344], [180, y + 300], [270, y + 210]]; 
      k.at(178, y + 296, -k.PI / 2 + .12, 1, () => { const q = k.person(0, 0, 420, { look: { skin: '#8A5A3E', hair: '#1E1A26', style: 'short', beard: 1, top: 'none', topC: '#8A5A3E', bot: 'pants', botC: '#3E6B8A', shoe: '#8A4B33', bulk: 1.25 }, lean: .14, tilt: .18, eyes: t > 33 && t < 45 ? k.blink(t) : 0, feet: [[.12, 0], [.04, .01]], hands: [[k.lerp(.12, .3, push), k.lerp(-.52, -.78, push)], [-.02, -.95]], mouth: t > 33 ? .9 : .2, gaze: [.6, -.3] }), A = -k.PI / 2 + .12, [u, v] = q.palms[0]; bread = [178 + u * k.cos(A) - v * k.sin(A), y + 296 + u * k.sin(A) + v * k.cos(A)]; });
      const f = [[-272, y + 206, 1], [-190, y + 262], [0, y + 296], [190, y + 262], [272, y + 206, 1], [190, y + 330], [0, y + 372], [-190, y + 330]]; k.blob(f, '#F0C419'); k.blob(f, k.grain(k.a('#A8741E', .85), 0, y + 270, 40, y + 390)); k.range(5, i => { const q = -170 + i * 85; k.line([[q, y + 292 - k.abs(q) * .16], [q * 1.04, y + 356 - k.abs(q) * .22]], pop, 13); }); for (const s of [-1, 1]) k.range(5, i => k.line([[s * 262, y + 212], [s * 262 - s * 4 + 7 * k.sin(t * 3 + i), y + 240 + i * 7]], pale, 4));
      // gull: lands, is offered bread, stays for the view
      const la = k.seg(t, 27, 30, 'out2'), go = k.seg(t, 46, 50, 'in2'); if (t > 26.8 && go < 1) { const gx = k.lerp(760, 236, la) + 760 * go, gy = k.lerp(-260, y + 222, la) - 430 * go; k.bird(gx, gy - (la < 1 || go > 0 ? 24 : 0), 112, { pose: la < 1 || go > 0 ? 'fly' : 'perch', face: go > 0 ? 1 : -1, color: '#EFEFE8', flap: t * 3.2 }); } const fl = k.seg(t, 42.4, 43.1, 'lin'); if (push > .5 && fl < 1) { const [bx, by] = k.lerp([bread[0], bread[1] - 6], [196, y + 172], fl); k.at(bx, by - 60 * k.sin(fl * k.PI), .4 + 5 * fl, 1, () => { k.oval(0, 0, 17, 11, 0, '#C9833F'); k.line([[-8, -3], [4, -5]], '#F2D3A0', 4); }); }
    });
    });
    // the breeze, drawn only at this height
    k.range(6, i => { const u = k.loop(t, 9, i / 6), x = -1000 + 2200 * u, y = -260 + i * 74, al = k.sin(u * k.PI) * k.seg(t, 8, 14) * .85; k.line(Array.from({ length: 9 }, (_, j) => [x + j * 30, y + 11 * k.sin(j * .8 - t * 2 + i)]), k.a(pale, al), 6); });
  },
};
