export default {
  uk: 'Обід на висоті ділять із місцевими',
  en: 'At this height you share your lunch with the locals',
  draw(g, t, k) { // the woman who carried the birch
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, sway = .012 * k.osc(t, 6.5), Z = k.tall ? .8 : 1;
    k.bg('#BFE3EA', k.mix(bg2, pale, .5), bg2); k.at(0, 0, sway * .6, 1.05, () => {
      k.cloud(-560 + t * 4, -260, 300, pale); k.cloud(260 + t * 3, -340, 240, pale); if (k.tall) { k.cloud(60 + t * 3, -760, 380, pale); }
      k.range(24, i => { const x = -1250 + i * 108, h = 50 + 130 * k.rand(i); k.box(x, 330 - h, 104, 1200, k.mix(bg, mid, .2 + .16 * (i % 3) / 2)); k.range(3, j => k.box(x + 18 + j * 28, 350 - h, 14, 20, k.mix(bg, mid, .6))); }); k.box(k.L * 1.2, 380, k.W * 1.2, 1200, k.mix(bg, mid, .4)); // tiny city below
      k.range(9, i => { const x = ((t * (16 + i * 3) + i * 330) % 2400) - 1200; k.box(x, 412 + (i % 3) * 22, 22, 9, [pop, pale, '#F2C230'][i % 3], 3); });
    });
    k.at(0, k.tall ? 60 : 0, sway, Z, () => {
      const cab = '#F2B02C', cabD = k.dark(cab, .3);
      // hook that passes behind the window and its reflection later
      const hk = k.keys(t, [[1, -640], [12, -330], [20, -330], [32, 640]]), hy = 40 + 10 * k.osc(t, 3); k.line([[hk, -1200], [hk, hy - 40]], deep, 5); k.circle(hk, hy - 30, 15, pop); k.line([[hk, hy - 20], [hk + 16, hy], [hk, hy + 16], [hk - 14, hy + 4]], deep, 8); 
      // cabin
      k.box(-560, -1300, 1120, 880, cab, 0); k.box(-560, -446, 1120, 30, cabD); k.box(-560, 330, 1120, 1300, cab); k.box(-560, 330, 1120, 1300, k.grain(cabD, 0, 340, 0, 760)); k.box(-590, -1300, 60, 3000, cab, 0); k.box(-590, -1300, 60, 3000, k.grain(cabD, -560, 0, -500, 0)); k.box(530, -1300, 60, 3000, cab);
      const G = [[-528, -416], [-250, -416], [-440, 330], [-528, 330]]; k.poly(G, k.a(pale, .22)); k.poly([[380, -416], [440, -416], [250, 330], [190, 330]], k.a(pale, .22));
      // her, behind the sill
      g.save(); k.path([[-530, -418], [530, -418], [530, 326], [-530, 326]]); g.clip();
      const bite = k.keys(t, [[4, 0], [6, 1], [7.4, 1], [8.6, 0], [15, 0], [16.6, 1], [18, 1], [19, 0], [40, 0]]), chew = (k.pulse(t, 7.4, 13, .4) + k.pulse(t, 18, 23, .4)) * k.sin(t * 9), pig = k.keys(t, [[20.4, 0], [25.5, 1]]), see = k.seg(t, 27, 28.4), give = k.seg(t, 33.4, 36.8), part = k.seg(t, 31, 33), fun = k.seg(t, 41, 43);
      const L = { skin: '#8A5A3E', hair: '#1E1A26', style: 'curly', top: 'jacket', topC: pop, glasses: 0, scarf: '#3C7FB1' }, fx = -70, fy = 10 + chew * 2, turn = k.lerp(-.25, .75, see), tilt = .05 * k.osc(t, 7) + .06 * see;
      k.face(fx, fy, 200, { look: L, view: 'front', turn, tilt, mouth: [k.lerp(.2, .5, see) + .3 * chew, 'open', k.max(k.seg(bite, .35, .75), k.seg(fun, .3, .7))], gaze: [k.lerp(-.4, .9, see), k.lerp(.2, .1, see)], brow: k.pulse(t, 27.4, 31, .5), eyes: fun > 0 ? k.lerp(1, .55, fun) : undefined });
      k.at(fx + turn * 14, fy, tilt, 1, () => { // a real hard hat
        const d = [[-212, -86, 1], [-204, -190], [-120, -282], [0, -304], [120, -282], [204, -190], [212, -86, 1]]; k.blob(d, pale); k.blob(d, k.grain(k.mix(mid, pale, .2), 40, -220, -210, -80)); for (const s of [-1, 0, 1]) k.tube([[s * 74 + turn * 20, -286 + 14 * s * s], [s * 92 + turn * 26, -200], [s * 98 + turn * 30, -112]], [16, 24, 20], k.light(pale, .5)); for (const s of [-1, 0, 1]) k.line([[s * 74 + turn * 20 + 11, -276 + 14 * s * s], [s * 92 + turn * 26 + 14, -200], [s * 98 + turn * 30 + 13, -112]], k.mix(mid, pale, .55), 4);
        const b = [[-236, -92], [-150, -122], [0, -132], [150, -122], [236, -92], [160, -72], [0, -84], [-160, -72]]; k.at(0, 10, 0, 1, () => k.blob(b, k.a(deep, .35))); k.blob(b, k.light(pale, .3)); k.blob(b, k.grain(k.a(mid, .7), 0, -110, -120, -60)); k.circle(turn * 30, -168, 24, '#F2B02C'); k.circle(turn * 30, -168, 12, pop); });
      // sunglasses pushed low, the hook swings through them
      const nx = fx + turn * 58, ny = fy + 14 + tilt * 30; k.at(nx, ny + 22 * see, tilt, 1, () => { for (const s of [-1, 1]) { const p = [[s * 74 - 58, -30, 1], [s * 74, -38], [s * 74 + 58, -30, 1], [s * 74 + 44, 26], [s * 74, 42], [s * 74 - 44, 26]]; k.blob(p, k.lin(0, -36, 0, 40, k.a(deep, .92), k.a('#3E7C8C', .82))); k.clip(p, () => { k.box(-160, 8, 320, 60, k.a(mid, .7)); k.range(10, i => k.box(-140 + i * 30, 8 - 14 * k.rand(i), 24, 30, k.a(mid, .8))); const rx = -hk * .16 + s * 74; k.line([[rx, -60], [rx, 4]], pale, 3); k.circle(rx, 6, 6, pop); k.poly([[s * 74 - 40, -40], [s * 74 - 18, -40], [s * 74 - 46, 44], [s * 74 - 66, 44]], k.a(pale, .3)); }, true); k.blob(p, null, deep, 6); } k.line([[-20, -22], [0, -28], [20, -22]], deep, 8); });
      // sandwich in a very big paper
      const mouthP = [fx + 26, fy + 150], hp = k.arc([-190, 288], mouthP, bite, 30), eaten = k.seg(t, 6.8, 7) + k.seg(t, 17.4, 17.6) + part; const hand = k.lerp(hp, [250, 236], 0);
      const sand = s => { k.box(-84 * s, -36, 168 * s, 26, '#D99A4E', [20, 20, 4, 4]); k.box(-88 * s, -12, 176 * s, 10, '#8DB255', 5); k.box(-82 * s, -4, 164 * s, 10, pop); k.box(-84 * s, 4, 168 * s, 24, '#E8B870', [4, 4, 14, 14]); };
      const lunch = () => k.at(0, 0, -.12 + .1 * bite, 1, () => { k.clip([[-94 + k.min(2, eaten) * 26, -60], [110, -60], [110, 50], [-94 + k.min(2, eaten) * 26, 50]], () => sand(1)); k.range(3, i => k.circle(-94 + k.min(2, eaten) * 26, -26 + i * 24, eaten > .1 ? 13 : 0, i === 1 ? '#8DB255' : '#D99A4E')); k.poly([[-20, -44], [104, -44], [96, 44], [-34, 44], [-10, 0]], pale); });
      { const s = 215, r = k.PI + .7, X = .696 * s, Y = -.222 * s, cx = hand[0] + 72, cy = hand[1] - 22; k.hand(cx - (X * k.cos(r) - Y * k.sin(r)), cy - (X * k.sin(r) + Y * k.cos(r)), s, { pose: 'pinch', rot: r, flip: true, skin: L.skin, sleeve: k.dark(pop, .1), hold: q => k.at(q.pinch[0], q.pinch[1], 0, [1, -1], () => k.at(0, 0, -r, 1, () => k.at(-72, -12, 0, 1, lunch))) }); } // fingers behind, thumb in front
      g.restore();
      // a local
      const bx = k.lerp(1500, 330, k.E.out(pig)), by = k.lerp(-330, 330, k.seg(pig, 0, 1, 'in2')), peck = k.seg(t, 38, 38.5) * k.max(0, k.sin((t - 38) * 7)) * (1 - k.seg(t, 48, 49)), leave = k.seg(t, 52.1, 56, 'in2');
      if (t > 20.4) k.bird(bx + 500 * leave, by - 500 * leave + 3 - 95 * (1 - k.seg(t, 25.05, 25.5) + k.seg(t, 51.95, 52.4)), 190, { ...(t < 40 ? { pose: 'fly', to: 'perch', u: k.seg(t, 25.1, 25.5) } : { pose: 'perch', to: 'fly', u: k.seg(t, 51.9, 52.3) }), face: k.turn(t, [[51.3, 1]], -1), flap: t * 3.6, tilt: peck * .7 + .22 * k.pulse(t, 28, 34, .4) * k.osc(t, 1.6) });
      const cr = k.arc([120, 430], [206, 318], give, 46); if (part > 0 && t < 49) k.at(cr[0], cr[1] - 8, .2, part * (1 - .6 * k.seg(t, 38, 47) - .4 * k.seg(t, 47, 49)), () => { k.box(-34, -18, 68, 34, '#E8B870', 10); k.box(-34, -4, 68, 8, '#8DB255'); });
      if (give > 0 && t < 40) k.clip([[-530, -418], [530, -418], [530, 326], [-530, 326]], () => { const b = k.seg(t, 37.4, 39.4), s = 190, r = -.95, X = .696 * s, Y = .222 * s; k.hand(cr[0] - 22 - 60 * b - (X * k.cos(r) - Y * k.sin(r)), cr[1] - 6 + 190 * b - (X * k.sin(r) + Y * k.cos(r)), s, { pose: 'pinch', rot: r, skin: L.skin, sleeve: k.dark(pop, .1) }); });
      if (leave > 0) k.range(2, i => { const u = k.clamp((t - 52.5 - i * .6) / 7); k.at(330 + 60 * k.sin(u * 9 + i), -40 + 380 * u, k.sin(u * 9) * .8, 1, () => k.blob([[-26, 0, 1], [0, -9], [26, 0, 1], [0, 9]], k.mix(mid, pale, .5))); });
      k.box(-560, 322, 1120, 18, k.dark(cab, .12)); k.range(5, i => { k.line([[-470 + i * 44, 390], [-470 + i * 44 + 10 * k.wob(t, i, .4) * k.lerp(1, .2, k.seg(t, 31, 33)), 344]], deep, 8); k.circle(-470 + i * 44 + 10 * k.wob(t, i, .4) * k.lerp(1, .2, k.seg(t, 31, 33)), 342, 12, [pop, pale, mid][i % 3]); });
    });
    k.vignette(mid, .3);
  },
};
