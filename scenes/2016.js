export default {
  uk: 'Застібнути сукню самій, це теж уміння',
  en: 'Zipping your own dress is a skill nobody teaches',
  draw(g, t, k) { // close-up: a back, a zip, two arms that are a little too short, and a ribbon
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, { sin, cos, PI } = k, skin = '#C98B6B', A = k.amb, tn = c => k.mix(c, k.ambC, A * .8), sk = tn(skin), sd = k.dark(k.mix(sk, '#A03A40', .24), .2), dress = pop;
    k.bg(k.mix(bg2, soft, .25), bg2, k.mix(bg, mid, .3)); k.range(24, i => { k.box(-1190 + i * 104, k.T, 46, k.H, k.a(mid, .14)); for (let j = -9; j < 11; j++) k.at(-1115 + i * 104, j * 112 + (i % 2) * 56, 0, 1, () => { k.oval(0, 0, 5, 13, .5, k.a(pale, .28)); k.oval(8, 6, 5, 11, -.7, k.a(pale, .2)); }); }); k.glow(420, -360, 620, glow, .5);
    // the zip: 0 = small of the back, 1 = neck
    const z = k.keys(t, [[4.6, .02], [6.4, .2, 'io'], [7, .2], [8.8, .4, 'io'], [9.4, .4], [11, .53, 'out'], [23.6, .53], [25, .46, 'in2'], [38, .46], [39.6, .64, 'io'], [40.3, .64], [42, .82, 'io'], [42.6, .82], [44.4, 1, 'io']]);
    const hop = 26 * k.pulse(t, 17.4, 21.6, .4) * k.abs(sin(t * 5.6)), sway = 10 * k.osc(t, 7) + 12 * sin(t * 6) * (k.pulse(t, 39, 44.4, .5)), sigh = k.pulse(t, 24, 28, 1.2);
    // mirror on the wall: the front of the same story
    const face = { look: { skin, hair: '#4A2A22', style: 'bun', topC: dress, top: 'dress' }, view: 'front' };
    k.at(k.tall ? 300 : 350, k.tall ? -470 : -230, .03, 1, () => { k.oval(8, 12, 158, 214, 0, k.a(deep, .3)); k.oval(0, 0, 156, 212, 0, '#8A5238'); k.oval(-3, -4, 146, 202, 0, '#B0764F'); k.oval(0, 0, 132, 188, 0, k.lin(-100, -190, 100, 190, k.mix(bg2, pale, .6), k.mix(bg2, soft, .4))); k.clip(c => c.ellipse(0, 0, 132, 188, 0, 0, k.TAU), () => { const strain = k.pulse(t, 9.4, 13.4, .6) + k.pulse(t, 17, 23, .6), ha = k.seg(t, 45, 47); k.face(4 - sway * .5, 26 - hop * .5 + 10 * sigh, 76, { ...face, tilt: .1 * strain * sin(t * 2) + .08 * k.pulse(t, 48, 58, 1.5), turn: k.lerp(-.25, .3, k.seg(t, 48, 50)), eyes: strain > .5 ? .25 : k.blink(t, 2) * (1 - .8 * sigh), brow: k.lerp(k.lerp(.1, -.9, k.min(1, strain)), .7, ha), mouth: strain > .5 ? -.7 : sigh > .4 ? 'o' : k.lerp(-.1, .95, ha), gaze: [-.3, .1] }); k.poly([[-150, 60], [40, -200], [84, -200], [-150, 130]], k.a('#FFFFFF', .16)); }); });
    k.at((k.tall ? -40 : -90) + sway, 20 - hop + 10 * sigh, .012 * sway * .3, k.tall ? .98 : 1.06, () => {
      const breath = 3 * k.osc(t, 4.4), Yb = 330, Yt = -178, ys = k.lerp(Yb, Yt, z), gap = y => y > ys ? 0 : k.min(104, (ys - Yt) * .3) * Math.pow((ys - y) / (Yb - Yt), .62) + 5 * (1 - z);
      const shy = -140 - breath - 26 * k.pulse(t, 16, 22, 1), hand = k.hand;
      const PX = .696, PY = .222, wrist = (x, y, s, r, f) => [x - s * (PX * cos(r) - f * PY * sin(r)), y - s * (PX * sin(r) + f * PY * cos(r))];
      const armOf = (sx, sy, tx, ty, s, r, f, o, bend) => { const w = wrist(tx, ty, s, r, f), e = [w[0] - 1.86 * s * cos(r), w[1] - 1.86 * s * sin(r)]; k.tube([[sx, sy], [(sx + e[0]) / 2 + bend, (sy + e[1]) / 2], e], [92, 84, 64], sk); k.tube([[sx, sy], [(sx + e[0]) / 2 + bend, (sy + e[1]) / 2], e], [92, 84, 64], k.grain(k.a(sd, .6), sx, sy, sx + (bend > 0 ? 130 : -90), sy + 260)); return () => hand(w[0], w[1], s, { skin, rot: r, flip: f < 0, ...o }); };
      // neck, head from behind, hair pinned up
      k.tube([[0, -330], [0, -150]], [104, 128], sk); k.tube([[0, -330], [0, -150]], [104, 128], k.grain(k.a(sd, .7), 6, -300, 80, -220));
      const nod = k.keys(t, [[3, 0], [5, .1], [13, .1], [16, -.12], [23, -.12], [25, .12], [28, 0], [47, 0], [50, -.1]]), hr = tn('#4A2A22');
      k.at(0, -330, nod, 1, () => { k.oval(-104, -52, 20, 32, .1, sk); k.oval(104, -52, 20, 32, -.1, sk); for (const s of [-1, 1]) { const sw = .25 * k.settle(t, s > 0 ? 21.6 : 21.7, 1, 1.8, 1.6) + .06 * k.osc(t, 3); k.at(s * 106, -22, sw, 1, () => { k.line([[0, 0], [0, 22]], glow, 3); k.circle(0, 30, 10, glow); }); }
        const q = [[-74, 34], [-104, -30], [-108, -110], [-50, -176], [50, -176], [108, -110], [104, -30], [74, 34], [30, 62], [-30, 62]]; k.blob(q, hr); k.blob(q, k.grain(k.a(deep, .8), -20, -140, 110, 40)); k.range(9, i => { const a = -1 + i * .25; k.line([[a * 74, 40 - 14 * a * a], [a * 100, -50], [a * 26, -150]], k.a(k.light(hr, .3), .5), 4); }); k.circle(0, -176, 58, hr); k.circle(0, -176, 58, k.grain(k.a(deep, .8), -16, -200, 50, -130)); for (const r of [44, 28, 12]) k.oval(3, -178, r, r * .86, .4, null, k.a(k.light(hr, .3), .55), 4); k.range(4, i => k.tube([[-36 + i * 24, 54], [-40 + i * 26, 78], [-34 + i * 24 + 5 * k.osc(t, 3, i * .2), 96]], [6, 4, 2], hr)); });
      // back and dress
      const torso = [[-52, -196], [52, -196], [150, shy - 22], [212, shy + 26], [204, -10], [170, 130], [150, 250], [178, 380], [246, 560, 1], [-246, 560, 1], [-178, 380], [-150, 250], [-170, 130], [-204, -10], [-212, shy + 26], [-150, shy - 22]]; k.blob(torso, sk); k.blob(torso, k.grain(k.a(sd, .75), 40, -100, 230, 90));
      k.tube([[0, -150], [5, 0], [0, 180], [0, 320]], [5, 12, 13, 7], k.a(sd, .5)); for (const s of [-1, 1]) k.tube([[s * 50, -84 + shy * .1], [s * 92, -34], [s * 78, 50]], [3, 9, 3], k.a(sd, .5)); for (const [x, y] of [[-34, -60], [42, 24], [-20, 104]]) k.circle(x, y, 3.6, k.a('#5A2E22', .7));
      const N = 16, edge = s => Array.from({ length: N + 1 }, (_, i) => { const y = k.lerp(Yt, Yb, i / N); return [s * gap(y), y]; });
      for (const s of [-1, 1]) { const q = [[s * (gap(Yt) + 74), shy - 36, 1], [s * 172, shy + 4], [s * 186, -10], [s * 186, 60], [s * 168, 170], [s * 154, 250], [s * 182, 380], [s * 250, 560, 1], [0, 1200, 1], [0, Yb, 1], ...edge(s).reverse().map(p => [p[0], p[1], 1])]; k.blob([...q.slice(0, 7), [s * 262, 560, 1], [s * 330, 1200, 1], ...q.slice(8)], dress); k.blob([...q.slice(0, 7), [s * 262, 560, 1], [s * 330, 1200, 1], ...q.slice(8)], k.grain(k.dark(dress, .42), s > 0 ? 40 : -130, -60, s > 0 ? 210 : -330, 260));
        k.line(edge(s).map(p => [p[0] + s * 13, p[1]]), k.dark(dress, .24), 3); k.line(edge(s).map(p => [p[0] + s * 3, p[1]]), '#D9DDE6', 7, { dash: [5, 5] }); k.line([[s * 70, 560], [s * 58, 380], [s * 74, 262]], k.a(k.dark(dress, .4), .6), 5); k.line([[s * (gap(Yt) + 74), shy - 34], [s * 176, shy + 8], [s * 187, -8]], k.light(dress, .28), 6); }
      // the slider
      const tabY = ys + 44, slider = () => { k.box(-11, ys - 14, 22, 28, '#C9CEDA', 6); k.box(-11, ys - 14, 22, 8, '#FFFFFF', 4); k.tube([[0, ys + 8], [0, tabY + 6]], [9, 15], '#AEB6C6'); k.circle(0, tabY + 2, 4, k.dark(dress, .3)); };
      // right arm, from below: pulls until the elbow says no
      // each arm is one arm all the time: it hangs, goes to work and comes back down
      const S = 186, rise = k.seg(z, 0, .53), stuck = k.pulse(t, 11.2, 13.6, .3) * sin(t * 24) * 3, uA = k.seg(t, 1.2, 4) * (1 - k.seg(t, 13.6, 16)) + k.seg(t, 29, 32.6) * (1 - k.seg(t, 34, 36.4)), clA = t < 20 ? k.seg(t, 4, 4.4) * (1 - k.seg(t, 13.4, 13.7)) : k.seg(t, 31.8, 32.2) * (1 - k.seg(t, 33.4, 33.8));
      const grope = k.seg(t, 15.4, 18) * (1 - k.seg(t, 22, 24)), up = k.seg(t, 28, 29.8), pull = (z - .46) / .54, uB = grope + up * (1 - k.seg(t, 46.6, 49.6)), go = k.seg(t, 30.4, 31.4), D = [[-46, -206], [-84, -150], [-104, -40], [-92, 66]]; // D: the ribbon waits over her shoulder
      const tB = t < 26 ? [-34 + 12 * sin(t * 3.1), -4 + 10 * k.max(0, sin(t * 5.6))] : [k.lerp(D[1][0], -30, go), k.lerp(D[1][1], -96, go) - 330 * k.clamp(pull)];
      const move = (s, u, T, r1) => { const f = -s, r0 = PI / 2 + s * .05, sz = k.lerp(164, S, u), w1 = wrist(T[0], T[1], S, r1, f), r = k.lerp(r0, r1, u), w = [k.lerp(s * 198, w1[0], u) + s * 120 * sin(u * PI), k.lerp(shy + 442, w1[1], u)], pinch = [w[0] + sz * (PX * cos(r) - f * PY * sin(r)), w[1] + sz * (PX * sin(r) + f * PY * cos(r))];
        return { pinch, draw: o => armOf(k.lerp(s * 190, s * 177, u), shy + k.lerp(36, s > 0 ? 40 : 6, u), pinch[0], pinch[1], sz, r, f, o, s * k.lerp(14, s > 0 ? 46 : 30, u))() }; };
      const RA = move(1, uA, [3 + stuck, tabY + stuck], PI + k.lerp(-.12, .42, rise)), LB = move(-1, uB, tB, 1.16 - .28 * k.clamp(pull)), pA = RA.pinch, pB = LB.pinch;
      slider(); RA.draw({ pose: ['open', 'pinch', .3 + .7 * clA] });
      { const mix = (a, b, u) => a.map((p, i) => [k.lerp(p[0], b[i][0], u), k.lerp(p[1], b[i][1], u)]), tie = k.seg(t, 32.6, 33.6), off = k.seg(t, 45, 46.4), take = k.seg(t, 29.9, 30.6), slack = 60 * (1 - k.seg(t, 36.6, 38)), tab = [0, tabY];
        let e = mix([D[3]], [pA], k.seg(t, 30.9, 32.2))[0]; e = mix([e], [tab], k.seg(t, 32.2, 32.6))[0]; e = mix([e], [[pB[0] + 30 * (1 - 1.6 * (1 - uB)), pB[1] + 330]], off)[0];
        const H = [[pB[0] - 40 * uB, pB[1] - 70], pB, [(pB[0] + e[0]) / 2 - slack, (pB[1] + e[1]) / 2 + slack * .8]], R = [...mix(D.slice(0, 3), H, take), e]; k.line(R, '#B8375A', 13); k.line(R, '#E8738F', 4); const kn = tie * (1 - k.seg(t, 44.9, 45.3)); if (kn > 0) for (const q of [-1, 1]) k.oval(tab[0] + q * 12 * kn, tab[1] + 2, 13 * kn, 7 * kn, -.5 * q, '#B8375A'); }
      const rc = [.15, .213, .164, .149, .147], gc = [.2, .1 + .25 * k.max(0, sin(t * 6.2)), .08 + .25 * k.max(0, sin(t * 6.2 - .8)), .1 + .25 * k.max(0, sin(t * 6.2 - 1.6)), .2];
      LB.draw(t < 26 ? { curl: rc.map((c, i) => k.lerp(c, gc[i], grope)), spread: .79 } : { pose: ['open', 'pinch', .3 + .7 * k.seg(t, 29.8, 30.3)] });
    });
    k.vignette(deep, .42);
  },
};
