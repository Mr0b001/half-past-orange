export default {
  uk: 'Падати не страшно, якщо на тебе чекають',
  en: 'Falling is not scary when somebody is waiting below',
  draw(g, t, k) { // point of view: the star
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, z = k.spline(t, [[0, .16], [8, .22], [16, .42], [24, .72], [33, 1.25], [42, 2.4], [50, 4.2], [56, 6.2], [60, 6.9]]), rot = .5 - t * .012 + .03 * k.sin(t * .7), burn = k.seg(t, 12, 30) * (1 - k.seg(t, 47, 55)), sh = burn * 3; k.bg(k.mix(deep, bg, .6));
    const X0 = 46, Y0 = -30, ox = k.sin(t * 9) * sh, oy = k.cos(t * 11) * sh; const vis = 1100 / z;
    k.at(ox, oy + 20, rot, z, () => k.at(-X0, -Y0, 0, 1, () => {
      // sea, coast, hills
      k.box(-9000, -9000, 18000, 18000, k.mix(deep, bg2, .5)); const coast = []; for (let i = -14; i <= 54; i++) { const y = -5200 + i * 260; coast.push([-1080 + 260 * k.sin(i * .7) + 120 * k.sin(i * 1.9), y]); } k.blob([[-9100, -8840, 1], ...coast, [-9100, 8840, 1]], k.mix('#1F6F8A', bg, .55)); k.line(coast, k.a(pale, .45), 14); if (z < 1.6) { k.box(-1400, -330, 460, 26, k.mix(mid, bg, .3)); k.box(-1400, 160, 420, 26, k.mix(mid, bg, .3)); k.range(7, i => k.circle(-1500 - 160 * i - 60 * k.sin(i * 3), -700 + i * 260, 16, glow)); }
      // block grid with crooked avenues
      const G = 170; for (let i = -14; i < 16; i++) for (let j = -14; j < 15; j++) { const cx = i * G + 34 * k.sin(j * .5), cy = j * G + 26 * k.sin(i * .6), d = k.hypot(cx - X0, cy - Y0); if (d > vis + 160 || cx < -930 + 200 * k.sin((j + 20) * .46)) continue; const id = i * 41 + j * 7, dens = k.clamp(1.25 - d / 2500); if (k.rand(id) > dens) continue; const park = k.rand(id + 5) > .9, c = park ? k.mix('#2F6F5A', bg, .5) : k.mix(bg2, mid, .15 + .35 * k.rand(id + 2)); k.box(cx - 68, cy - 68, 136, 136, c, park ? 40 : 10);
        if (z > .5 && !park) { const o1 = k.clamp((z - .5) * 5), o2 = k.clamp((z - .9) * 4); k.box(cx - 30, cy - 30, 60, 60, k.a(k.dark(c, .35), o1), 6); if (z > .9) { k.range(4, q => { const qx = cx + [-50, 50, -10, 24][q], qy = cy + [-20, 26, -50, 50][q]; k.box(qx - 9, qy - 9, 18, 18, k.a(k.light(c, .12), o2), 3); k.box(qx - 5, qy - 5, 13, 13, k.a(k.dark(c, .2), o2), 2); }); } }
        if (park && z > .5) k.range(7, q => k.circle(cx - 46 + 92 * k.rand(id + q), cy - 46 + 92 * k.rand(id + q + 40), 15, k.mix('#3E8F6B', bg, .5)));
        const T = 60 * k.rand(id + 77); k.range(5, q => { if (z < .5 && q > 1 && k.rand(id + q * 5) > (z - .3) * 5) return; if (k.rand(id + q * 13) > .35 && t < T + 30 + q * 6) k.circle(cx + [-66, 66, 20, -30, 60][q], cy + [30, -14, 66, -66, 52][q], z < .4 ? 11 : k.max(2.2, 6 / k.max(1, z / 1.4)) + 5 * k.clamp(1 - (z - .4) * 4), k.a([glow, pale, glow, pop, glow][q], .95)); }); }
      // the tram, a crawling bead on the avenue
      const av = G * .5 + 6, tr = -900 + ((t * 38) % 1900); k.range(3, i => k.box(av - 11, tr - i * 46, 22, 42, glow, 6)); k.glow(av, tr - 40, 90, glow, .6);
      // round square, tower
      k.circle(-300, 210, 104, k.mix(mid, soft, .3)); k.circle(-300, 210, 30, pale); k.range(12, i => k.circle(-300 + 92 * k.cos(i * .5236), 210 + 92 * k.sin(i * .5236), 6, glow));
      // the roof we are falling to: a skylight, and in it a girl who should be asleep
      const near = k.seg(t, 36, 46); k.box(X0 - 62, Y0 - 62, 124, 124, k.mix(pop, bg2, .45), 6); k.box(X0 - 62, Y0 - 62, 62, 124, k.a(deep, .22), 6); if (z > 1) { k.range(9, i => k.line([[X0 - 60, Y0 - 52 + i * 13], [X0 + 60, Y0 - 52 + i * 13]], k.a(deep, .25), 1.4)); k.box(X0 + 34, Y0 - 54, 16, 16, k.mix(mid, deep, .4), 2); k.box(X0 + 37, Y0 - 51, 10, 10, deep, 1); }
      k.box(X0 - 27, Y0 - 22, 54, 44, pale, 3); k.box(X0 - 24, Y0 - 19, 48, 38, k.mix(glow, pop, .15), 2); k.glow(X0, Y0, 130, glow, .55);
      if (near > 0) k.clip(c => c.rect(X0 - 24, Y0 - 19, 48, 38), () => { k.box(X0 - 24, Y0 - 19, 48, 38, k.mix(k.mix(glow, '#C98B5A', .5), bg2, .25)); k.at(X0 + 1, Y0 + 3, -.0, 1, () => { k.box(-20, -13, 14, 30, k.mix('#8C6BD1', pale, .2), 3); k.at(4, 4, 0, .052, () => { const wave = k.pulse(t, 49, 59, 1); k.face(0, 0, 190, { look: { kid: 1, skin: '#E8B48E', hair: '#3A2622', style: 'bun', topC: '#5AD1C8' }, view: 'front', tilt: .1 * k.osc(t, 4), gaze: [0, -.7], mouth: t > 48 ? 'open' : .8, brow: .7, eyes: k.blink(t, 1) * (1 - k.pulse(t, 53, 57, .5)), amb: .06 }); k.hand(275, 235 + 160 * (1 - k.seg(t, 48, 49.6)), 170, { rot: -1.5 + .25 * k.sin(t * 8) * wave, skin: '#E8B48E', sleeve: '#5AD1C8', amb: .06, flip: true }); }); }); });
      k.line([[X0 - 11, Y0 - 19], [X0 - 11, Y0 + 19]], pale, 2);
    }));
    // clouds rush by, then our own glow and sparks climbing past the eyes
    k.range(7, i => { const s = 2 + i * 4.1, u = (t - s) / 6; if (u > 0 && u < 1) { const a = i * 2.3, r = 60 + 1500 * u * u, sc = .3 + 3.2 * u * u; k.alpha(.5 * k.sin(u * k.PI), () => k.cloud(k.cos(a) * r, k.sin(a) * r, 330 * sc, k.mix(bg2, soft, .45))); } });
    k.range(40, i => { const u = k.loop(t, 1.1 + .6 * k.rand(i), k.rand(i + 9)), a = i * 2.399, r = 330 + 800 * u; k.line([[k.cos(a) * r, k.sin(a) * r], [k.cos(a) * (r + 90 * u + 20), k.sin(a) * (r + 90 * u + 20)]], k.a(i % 3 ? glow : pale, burn * k.sin(u * k.PI)), 3 + 5 * u); });
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = k.rad(0, 0, 330, k.hypot(k.W, k.H) / 2, k.a('#FF8A3C', 0), k.a('#FF8A3C', .62 * burn)); g.fillRect(k.L, k.T, k.W, k.H); g.restore(); k.vignette(deep, .6 * (1 - .7 * burn));
  },
};
