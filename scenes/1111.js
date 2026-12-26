export default {
  uk: 'Сьомий сніданок подають близнюки',
  en: 'Breakfast number seven is served by twins',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; const wall = k.mix(bg2, '#EFD3B4', .45); k.bg(wall); k.range(16, j => k.range(14, i => { if (k.rand(i * 17 + j) > .84) k.box(-1190 + i * 180 + (j % 2) * 60, -1080 + j * 140, 84, 30, k.a('#C98A66', .28), 4); }));
    k.box(k.L, 178, k.W, 38, k.mix(wall, mid, .35), 4); k.box(k.L, 216, k.W, k.B, k.grain(k.a(mid, .45), 0, 200, 0, 420)); k.box(k.L, -468, k.W, 26, k.mix(wall, mid, .25));
    const rise = k.seg(t, 2.6, 4.2), serve = k.keys(t, [[4, 0], [9, 1]]), leave = k.seg(t, 13, 16.5), back = k.seg(t, 37, 40), pet = k.seg(t, 48, 51), shock = k.pulse(t, 41, 47, .5);
    // two identical windows, mirrored
    for (const s of [-1, 1]) k.at(s * 300, 0, 0, [s, 1], () => {
      k.box(-190, -392, 380, 576, pale, 8); k.box(-168, -370, 336, 540, k.mix(mid, bg, s > 0 ? .42 : .3), 4);
      k.clip([[-168, -370], [168, -370], [168, 172], [-168, 172]], () => {
        k.box(-168, -160, 90, 14, deep); k.range(3, i => k.box(-160 + i * 28, -200, 20, 40, [pop, '#D9A227', pale][i], 5)); k.line([[70, -370], [70, -290]], deep, 5); k.poly([[30, -250], [110, -250], [86, -294], [54, -294]], '#D9A227'); k.glow(70, -240, 150, glow, .4);
        const x = 10 + 500 * leave * (1 - back), lean = serve * (1 - leave), look = back;
        const reach = k.max(serve * (1 - leave), pet), hx = (k.lerp(-60, -152, serve) - 10) / 760, on = 1 - k.seg(t, 9.5, 12), hy = (150 - 40 * (1 - serve) + 90 * (1 - rise) - 560) / 760, p = k.person(x, 560, 760, { look: { skin: '#E0A57F', style: 'ring', hair: '#8C8A90', stache: 1, topC: s > 0 ? '#D9A227' : '#4F9A92', top: 'jacket', bulk: 1.35 }, view: 'front', turn: -.55 * k.max(lean, look), tilt: .12 * lean - .05 * shock, eyes: k.blink(t, 2), gaze: [-.9, .4 - .5 * shock], brow: shock, mouth: shock > .3 ? 'o' : k.lerp(.4, 1, pet), hands: [[.2, -.49], on > 0 ? [k.lerp(-.2, hx, on), k.lerp(-.5, hy, on)] : [k.lerp(-.2, -.23, reach), k.lerp(-.5, -.54, reach)]] });
        });
      k.box(-208, 166, 416, 26, pale, 6); for (const q of [-1, 1]) { const sw = .06 * k.wob(t, 3 + q, 1.6); k.at(q * 196, 0, 0, [q * (1 + sw), 1], () => { k.box(0, -392, 84, 572, k.mix('#4F9A92', bg, .25), 4); k.range(14, i => k.box(10, -376 + i * 39, 64, 20, k.a(deep, .25), 3)); }); }
      // bowls land at exactly the same moment
      if (rise > 0) { const y = 164 - 40 * (1 - serve) + 90 * (1 - rise), x = k.lerp(-60, -152, serve); k.clip([[-400, -370], [168, -370], [168, 172], [-400, 172]], () => { k.blob([[x - 44, y - 30, 1], [x + 44, y - 30, 1], [x + 30, y + 2], [x - 30, y + 2]], pop); k.oval(x, y - 30, 44, 10, 0, '#8A5A3E'); const eaten = s < 0 ? k.seg(t, 15, 24) : k.seg(t, 27, 36); k.oval(x, y - 32 - 8 * (1 - eaten), 34 * (1 - eaten * .7), 14 * (1 - eaten), 0, '#E3A08C'); }); }
    });
    // Kefir, a professional
    const cx = k.keys(t, [[0, 0], [14, 0], [15.5, -62], [24, -62], [27, 62], [36, 62], [38, 0]]), CH = [[0, 'sit', 1], [13.6, 'walk', .5], [15.2, 'stand', .35], [23.9, 'walk', .4], [26.7, 'stand', .35], [35.9, 'walk', .4], [37.6, 'sit', .9]], ci = CH.findLastIndex(c => t >= c[0]), po = CH[ci], eat = k.pulse(t, 15.4, 23.8, .5) + k.pulse(t, 26.9, 35.4, .5), f = k.turn(t, [[23.4, 1], [35.5, -1], [41.4, 1], [45.4, -1], [49, 1], [53.4, -1]], -1, .7), gone = -k.keys(t, [[14, 0], [15.5, -62]]) + k.keys(t, [[24, 0], [27, 124]]) + k.keys(t, [[36, 0], [38, 62]]);
    k.shadow(cx, 180, 84, 9); k.beast(cx - eat * f * 6, 178, 140, { look: k.cast.kefir, pose: ci ? CH[ci - 1][1] : 'sit', to: po[1], u: ci ? k.seg(t, po[0], po[0] + po[2]) : 1, dist: gone + 300, face: ci && t < po[0] + po[2] ? k.clamp(f, -.98, .98) : f, headY: eat * (.5 + .06 * k.sin(t * 9)), tilt: k.lerp(.1 * k.osc(t, 5), .5, eat), eyes: shock > .4 ? 1.1 : t > 50 ? .15 : k.blink(t, 5), wag: .3 * k.sin(t * 1.7) });
    // the pharmacy sign knows the hour
    k.line([[0, -442], [0, -376]], deep, 8); k.box(-104, -380, 208, 92, deep, 14); k.digits(0, -334, 54, '#8CF0B4', { style: 'dot', off: k.a('#8CF0B4', .1) });
    k.range(5, i => { const u = k.loop(t, 6 + i, k.rand(i)); k.at(-1100 + 2200 * u, 330 + 60 * k.sin(u * 11 + i * 2) + i * 26, u * 15, 1, () => k.blob([[-16, 0, 1], [0, -9], [16, 0, 1], [0, 9]], ['#D9A227', '#C9743F'][i % 2])); });
    k.range(6, i => { const x = -825 + i * 330; k.blob([[x - 60, 480], [x - 40, 400 + 10 * k.wob(t, i, 1)], [x, 360 + 14 * k.wob(t, i + 3, 1)], [x + 46, 410], [x + 64, 480]], k.mix('#5E9A5A', mid, .2 * (i % 2))); k.range(4, j => k.circle(x - 30 + j * 20, 392 + (j % 2) * 26 + 8 * k.wob(t, i + j, 1), 11, pop)); }); k.box(k.L, 460, k.W, k.B, '#B4684A'); if (k.tall) { k.box(k.L, 460, k.W, k.B, k.grain('#7E4130', 0, 600, 0, 1300)); k.range(8, j => k.range(7, i => k.box(-620 + i * 200 + (j % 2) * 100, 540 + j * 74, 188, 62, k.a(j * 3 + i * 5 & 2 ? '#D08A66' : '#9A5440', .32), 8))); }
  },
};
