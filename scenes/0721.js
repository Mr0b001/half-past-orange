export default {
  uk: 'У душі він виступає на біс',
  en: 'In the shower he always gets an encore',
  draw(g, t, k) { // straight down on a private concert
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, S = '#C98B6B', Sd = k.dark(S, .2);
    k.bg(k.mix(pop, bg2, .5)); for (let i = -13; i < 14; i++) for (let j = -13; j < 14; j++) k.box(i * 92 + 3, j * 92 + 3, 86, 86, k.a(k.rand(i * 31 + j) > .8 ? deep : pale, k.rand(i * 31 + j) > .8 ? .1 : .32), 6);
    // mat, slippers, towel: the front row
    k.box(-880, -210, 330, 420, '#E3A0A8', 26); k.range(9, i => k.line([[-880, -180 + i * 45], [-550, -180 + i * 45]], k.a(pale, .5), 6)); for (const s of [0, 1]) k.at(-740 + s * 90, 20, .12 * (s ? 1 : -1), 1, () => { k.oval(0, 0, 34, 78, 0, pop); k.blob([[-34, -10], [0, -76], [34, -10], [0, 6]], k.dark(pop, .3)); });
    k.box(-470, -470, 940, 940, k.mix(mid, pale, .4), 60); k.box(-446, -446, 892, 892, pale, 46); k.box(-446, -446, 892, 892, k.grain(k.a(mid, .4), 0, 0, 480, 520), 46);
    const cold = k.pulse(t, 41, 49, .5), off = k.seg(t, 53, 54), enc = k.seg(t, 55.5, 57, 'back');
    // water spreads and runs to the drain
    const dr = [270, 270]; k.circle(...dr, 44, k.mix(mid, soft, .4)); k.range(8, i => k.circle(dr[0] + 24 * k.cos(i * .785), dr[1] + 24 * k.sin(i * .785), 6, deep)); k.circle(...dr, 7, deep);
    k.range(12, i => { const u = k.loop(t, 3.4, i / 12), a0 = i * .9 + .6, x = k.lerp(330 * k.cos(a0), dr[0], u), y = k.lerp(330 * k.sin(a0), dr[1], u * u); k.oval(x, y, 24 * (1 - u) + 5, 15 * (1 - u) + 4, a0, k.a('#FFFFFF', .85 * k.sin(u * k.PI) * (1 - off * .6)), k.a(pop, .25), 2); });
    const groove = 1 - cold, beat = t * 2.05 * k.PI, sw = .24 * k.sin(beat / 2) * groove, dx = 26 * k.sin(beat / 2) * groove + cold * (-150 + 9 * k.sin(t * 40)), dy = 12 * k.cos(beat) * groove + cold * 70, high = k.pulse(t, 20, 27, .8) + k.pulse(t, 34, 40.5, .8) + enc;
    k.at(dx, dy, sw - .5 * cold + .55 * k.sin(t * .23) * groove, 1.12, () => {
      k.oval(16, 20, 205, 118, 0, k.a(deep, .2)); // feet, shoulders, arms
      for (const s of [-1, 1]) k.oval(s * 62, 128 + 24 * k.max(0, s * k.sin(beat / 2)) * groove, 34, 62, s * .2, S);
      k.blob([[-176, -14], [-140, -62], [0, -84], [140, -62], [176, -14], [120, 52], [0, 74], [-120, 52]], S); k.blob([[-176, -14], [-140, -62], [0, -84], [140, -62], [176, -14], [120, 52], [0, 74], [-120, 52]], k.grain(Sd, 0, -40, -120, 110)); k.line([[0, -82], [0, -40]], k.a(Sd, .7), 6);
      // two arms with real joints: shoulder, elbow, wrist; upper arm and forearm keep their length
      const armTo = (s, W, U, V, o) => { const A = [s * 148, -8], dx = W[0] - A[0], dy = W[1] - A[1], q = k.clamp(Math.hypot(dx, dy), 60, U + V - 3), b = k.atan2(dy, dx), c = Math.acos(k.clamp((U * U + q * q - V * V) / (2 * U * q), -1, 1)), E = [A[0] + U * k.cos(b - s * c), A[1] + U * k.sin(b - s * c)], H = [A[0] + q * k.cos(b), A[1] + q * k.sin(b)], r = k.atan2(H[1] - E[1], H[0] - E[0]), m = (P, Q, u) => [k.lerp(P[0], Q[0], u), k.lerp(P[1], Q[1], u)];
        k.at(9, 13, 0, 1, () => { k.tube([A, E], [72, 54], k.a(deep, .16)); k.tube([E, H], [54, 38], k.a(deep, .16)); });
        k.circle(A[0], A[1], 43, S); k.tube([A, m(A, E, .45), E], [80, 74, 54], S, true); k.tube([A, m(A, E, .45), E], [80, 74, 54], k.grain(Sd, A[0], A[1] - 6, A[0] - 20, A[1] + 80), true); k.tube([E, m(E, H, .35), H], [54, 58, 36], S, true); k.tube([E, m(E, H, .35), H], [54, 58, 36], k.grain(k.a(Sd, .8), E[0], E[1] - 8, E[0] - 10, E[1] + 70), true); k.line([[E[0] + 15 * k.sin(r), E[1] - 15 * k.cos(r)], [E[0] - 6 * k.cos(r), E[1] - 6 * k.sin(r)], [E[0] - 15 * k.sin(r), E[1] + 15 * k.cos(r)]], k.a(Sd, .9), 4); k.line([[A[0] - s * 40, -44], [A[0] - s * 30, -4], [A[0] - s * 44, 34]], k.a(Sd, .9), 5);
        const pt = (a, c2) => [H[0] + a * k.cos(r) - c2 * k.sin(r), H[1] + a * k.sin(r) + c2 * k.cos(r)]; k.clip([pt(-16, -80), pt(170, -80), pt(170, 80), pt(-16, 80)], () => k.hand(H[0], H[1], 112, { rot: r, skin: S, amb: 0, ...o })); return H; };
      // the brush is his microphone, the other arm conducts the audience
      const mic = [40, 168 - 22 * high + 6 * k.sin(beat)]; k.at(mic[0], mic[1], -.3, 1, () => { k.box(-14, -20, 28, 170, '#D8456A', 13); k.box(-32, -96, 64, 88, '#B2304F', 18); k.range(12, i => k.circle(-20 + (i % 3) * 20, -84 + k.floor(i / 3) * 21, 7, pale)); }); armTo(1, [mic[0] + 74, mic[1] + 8], 128, 128, { flip: false, pose: 'grip' });
      const la = k.lerp(.7, 1.9, k.clamp(high)) + .25 * k.sin(beat / 2), hug = k.clamp(cold * 1.1); armTo(-1, [k.lerp(-160 - 176 * k.sin(la), -36, hug), k.lerp(196 * k.cos(la), 96, hug)], 128, 122, { flip: true, curl: [.05, .06, .05, .08, .12].map(v => v + .35 * hug), spread: 1 });
      // the nose is all we see of the face; the hair is all he has built
      k.oval(0, 66, 18, 22, 0, S); k.circle(0, 6, 78, '#2B2028'); const mo = 1 - .55 * cold - .8 * off; for (const [x, y, r] of [[0, -92, 28], [0, -66, 40], [-8, -34, 48], [8, 0, 54], [-6, 34, 46], [4, 62, 30], [-44, 6, 26], [46, -8, 26]]) k.circle(x * 1.02, y + 4, r * mo + 4, k.mix(pale, pop, .28)); for (const [x, y, r] of [[0, -92, 28], [0, -66, 40], [-8, -34, 48], [8, 0, 54], [-6, 34, 46], [4, 62, 30], [-44, 6, 26], [46, -8, 26]]) k.circle(x + 2 * k.sin(t * 2 + r), y - 3, k.max(0, r * mo - 1), '#FFFFFF'); k.range(7, i => k.circle(-30 + i * 11, -60 + (i * 47) % 110, 5 * mo, k.a(pop, .35)));
    });
    // voice: rings of steam-notes that push the droplets
    k.range(5, i => { const u = k.loop(t, 2, i / 5), s = k.clamp(high) * (1 - cold); if (s > .05) k.oval(dx * 1.4, 170 + dy, 80 + 420 * u, 50 + 300 * u, 0, null, k.a('#E9A92B', .6 * s * (1 - u)), 9); });
    // needles of water seen end-on, blue when the neighbours open their tap
    k.range(120, i => { const T = .5 + .25 * k.rand(i + 300), u = k.loop(t, T, k.rand(i)), n = k.floor(t / T + k.rand(i)), a = k.rand(i + n * 7) * k.TAU, r = 340 * k.rand(i + n * 3 + 50) ** .6; if (off > .5 && i > 3) return; const x = k.cos(a) * r * (.3 + .7 * u), y = k.sin(a) * r * (.3 + .7 * u); k.line([[x * .86, y * .86], [x, y]], k.a(k.mix(k.mix(pale, pop, .6), '#3F8FC4', .15 + .85 * cold), .95 * u), 4 + 4 * (1 - u), { smooth: false }); if (u > .8) k.circle(x, y, 10 * (u - .8) * 5, null, k.a(k.mix(pop, '#3F8FC4', cold), .4), 2); });
    // shower head and the tap seen from above
    k.line([[0, -470], [0, -300]], k.mix(soft, mid, .5), 26); k.circle(0, -270, 62, k.mix(soft, mid, .45)); k.circle(-8, -278, 48, k.mix(soft, pale, .4)); k.range(10, i => k.circle(28 * k.cos(i * .628), -270 + 28 * k.sin(i * .628), 4, mid)); for (const s of [-1, 1]) k.at(s * 120, -432, s < 0 ? 1.4 * k.seg(t, 46, 48) + 1.2 * off : 1.2 * off, 1, () => { k.box(-32, -9, 64, 18, k.mix(soft, mid, .5), 9); k.circle(0, 0, 13, s < 0 ? '#D8456A' : '#5B9FC0'); });
    // rubber duck: a loyal listener
    const du = k.spline(t, [[0, -.4], [20, .3], [40, -.2], [60, .5]]); k.at(-330, 320 + 8 * k.osc(t, 3), du, 1, () => { k.oval(6, 8, 52, 40, 0, k.a(deep, .18)); k.blob([[-56, 0], [-20, -36], [40, -26], [52, 0], [40, 26], [-20, 36]], '#F2C230'); k.circle(34, 0, 28, '#F6D257'); k.poly([[56, -10], [82, 0], [56, 10]], '#D8456A'); k.circle(44, -13, 4, deep); k.circle(44, 13, 4, deep); });
    if (off > .5) k.range(6, i => { const u = k.loop(t, 1.4, i / 6); k.circle(-200 + i * 80, -120 + 60 * k.rand(i), 26 * u, null, k.a(pop, .4 * (1 - u)), 3); }); k.vignette(mid, .3);
  },
};
