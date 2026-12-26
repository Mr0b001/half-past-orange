export default {
  uk: 'Під маскою вона весь день співала',
  en: 'She had been singing behind the mask all day',
  draw(g, t, k) { // medium: the dentist's walking tooth ends her shift
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 430, H = 610, wall = k.mix(bg, bg2, .35), sh = k.mix(mid, deep, .45);
    k.bg(k.mix(wall, pale, .12), wall); k.box(k.L, k.T, k.W, k.H, k.grain(k.a(mid, .4), -100, -200, 900, 300));
    k.at(k.tall ? 70 : 0, 0, 0, k.tall ? .86 : 1, () => {
    k.range(5, i => k.range(16, j => { if (k.rand(i * 17 + j) > .62) k.box(-1150 + j * 150 + (i % 2) * 70, -470 + i * 150, 118, 44, k.a(k.mix(mid, bg, .5), .28), 5); }));
    // clinic window, door, the clock that lets her go
    k.box(-820, -330, 400, 440, k.mix(pop, pale, .3), 8); k.box(-796, -306, 352, 392, k.lin(-796, -306, -444, 86, k.mix(pop, deep, .35), k.mix(pop, glow, .55)), 4); k.poly([[-770, 86], [-600, -306], [-520, -306], [-690, 86]], k.a(pale, .3)); k.box(-842, 104, 444, 24, k.mix(mid, deep, .2), 6);
    k.box(330, -300, 300, 660, k.mix(pop, deep, .3), [14, 14, 0, 0]); k.box(356, -272, 248, 632, k.mix(pop, pale, .18), 8); k.box(384, -240, 192, 250, k.mix(glow, pop, .25), 6); k.poly([[384, 10], [500, -240], [560, -240], [430, 10]], k.a(pale, .45)); k.box(384, 60, 192, 240, null, 6, k.mix(pop, deep, .25), 7); k.circle(584, 60, 13, '#E0AE2E');
    k.circle(196, -300, 86, k.a(sh, .3)); k.clock(180, -314, 82, { rim: deep, face: pale });
    k.box(k.L - 200, 350, k.W + 400, k.B + 100, k.mix(soft, mid, .45)); k.box(k.L - 200, 350, k.W + 400, 14, k.mix(mid, deep, .15)); k.range(11, i => k.line([[-900 + i * 190, 364], [-1500 + i * 320, k.B + 30]], k.a(mid, .5), 4, { smooth: false })); k.line([[k.L - 200, 520], [k.R + 200, 520]], k.a(mid, .5), 4);
    // keys of the story
    const up = k.anti(t, 14.6, 17, .1, .03), down = k.seg(t, 18, 20.4), rest = down > .99, X = k.keys(t, [[17.4, -20], [19.6, -90], [23, -90], [25, -40]]), base = X;
    const calm = 1 - k.seg(t, 12.2, 13);
    const worn = [base + 8 * k.sin(t * 2.6) * calm, Y - .755 * H], top = [base, Y - 1.05 * H], bar = [-345, 88];
    let T = k.lerp(worn, top, up); if (down > 0) T = k.arc(top, bar, down, 60); const rot = .05 * k.sin(t * 2.6) * calm + .12 * k.sin(down * k.PI) + .07 * (rest ? k.settle(t, 20.4, 1) : 0);
    const wave = t < 9.5 ? k.pulse(t, 1, 9, .6) : 0, look = k.pulse(t, 10.2, 13.6, .5), grab = k.seg(t, 13.6, 14.5), let_ = k.seg(t, 20.5, 21.3), sing = t < 13 ? calm : k.seg(t, 20, 21) * (1 - k.seg(t, 34.3, 34.9)), ask = k.anti(t, 40.6, 41.6) * (1 - k.seg(t, 46.2, 47)), got = t > 45, lick = k.seg(t, 46.2, 47.4);
    const u = p => [(p[0] - X) / H, (p[1] - Y) / H], idleN = [.17, -.42 + .01 * k.osc(t, 3)], idleF = [-.17, -.42 - .01 * k.osc(t, 3)];
    let hn = k.lerp(k.lerp(idleN, [.27 + .05 * k.sin(t * 6.5), -.96], wave), [.21, -.7], grab), hf = k.lerp(k.lerp(idleF, [-.2, -.82], look * .0), [-.21, -.7], grab);
    if (up > 0) { hn = u([T[0] + k.lerp(128, 118, down), T[1] - 16]); hf = u([T[0] - k.lerp(128, 112, down), T[1] - 16]); }
    const boyT = [180, 268], mouthP = [.045, -.845]; if (let_ > 0) { const n0 = u([T[0] + 118, T[1] - 16]), f0 = u([T[0] - 112, T[1] - 16]), sw = t < 34.4 ? .03 * k.sin(t * 2.6) : 0; hn = k.lerp(n0, [.18 + sw, -.46], let_); hf = k.lerp(f0, [-.19 + sw, -.44], let_); hn = k.lerp(hn, u(boyT), ask); hn = k.lerp(hn, [mouthP[0] - .012, mouthP[1] + .112 + .01 * k.sin(t * 3.4)], lick); }
    // the boy with the lollipop
    let lollyAt = null; const bs = k.seg(t, 27, 33.4), bx = k.lerp(1050, 268, bs), hide = k.anti(t, 34.4, 35.3) * (1 - k.seg(t, 42.2, 43.6)), give = k.seg(t, 42.6, 44.4) * (1 - k.seg(t, 45.4, 46.2)), bh = 400, bsh = (a, b) => [(a), (b)];
    const licking = k.pulse(t, 28.5, 33.4, .5); let bhN = k.lerp([.15, -.45], [.12, -.68 + .012 * k.sin(t * 5)], licking); bhN = k.lerp(bhN, [-.17, -.42], hide); bhN = k.lerp(bhN, [(268 - boyT[0] - 8) / bh, (boyT[1] - Y + 8) / bh], give);
    // long shadows run right along the pavement
    const cast = (x, l, w, hd) => { k.poly([[x - w, Y], [x + w, Y], [x + l + w * .8, Y - l * .11], [x + l - w * .5, Y - l * .13]], k.a(sh, .42)); hd(x + l, Y - l * .125); }; cast(X, 560, 46, (x, y) => k.oval(x + 50, y - 4, t < 17 ? 130 : 66, t < 17 ? 34 : 18, -.12, k.a(sh, .42))); if (bs > 0) cast(bx, 300, 26, (x, y) => k.oval(x + 34, y - 4, 48, 14, -.12, k.a(sh, .42)));
    // low wall where the tooth will rest
    k.poly([[-520, 400], [-190, 400], [130, 366], [-190, 366]], k.a(sh, .3)); k.box(-510, 150, 330, 256, k.mix('#C8504F', bg, .42), 6); k.box(-510, 150, 330, 256, k.grain(k.a(deep, .4), -420, 200, -120, 420), 6); k.range(4, j => k.range(4, i => k.box(-500 + i * 82 + (j % 2) * 20, 182 + j * 54, 66, 34, k.a(pale, .1), 4))); k.box(-526, 134, 362, 28, k.mix(soft, pale, .4), 7);
    if (down > .5) k.oval(-335, 140, 150 * k.seg(down, .5, 1), 10, 0, k.a(deep, .4));
    const jig = k.sin(t * 2.6) * calm, sm = k.seg(t, 20, 21);
    const tooth = () => k.at(T[0], T[1], rot, [1 + .03 * up * (1 - down), 1], () => { const b = [[-128, 8], [-150, -120], [-146, -240], [-86, -292], [-38, -270], [0, -262], [38, -272], [90, -292], [148, -236], [150, -120], [128, 8], [100, 52], [72, 36], [46, -18], [0, -34], [-46, -18], [-72, 36], [-100, 52]]; k.blob(b, pale); k.blob(b, k.grain(k.a(k.mix(mid, pop, .3), .7), -10, -150, 190, 60)); k.tube([[-108, -120], [-112, -190], [-88, -244]], [10, 18, 9], '#FFFFFF'); k.tube([[-40, -240], [0, -226], [44, -242]], [3, 9, 3], k.a(mid, .4)); for (const s of [-1, 1]) { k.oval(s * 52, -150, 15, 21, 0, deep); k.circle(s * 52 - 4, -158, 5, pale); k.oval(s * 92, -108, 20, 12, 0, k.a('#E8786E', .6)); } const m = [[-58, -108, 1], [0, -96], [58, -108, 1], [34, -58], [0, -46], [-34, -58]]; k.blob(m, k.mix(deep, '#7A2F38', .5)); k.clip(m, () => { k.box(-60, -112, 120, 24, pale); if (!sm && up < .05) k.oval(0, -70, 13, 10 + 6 * k.abs(k.sin(t * 5.2)), 0, k.a('#C98B6B', .8)); }, true); });
    const reached = t > 34, face = { eyes: k.blink(t, 2), gaze: t > 33.6 ? [.8, .75] : [.1, -.1] };
    const p = k.person(X, Y, H, { look: { skin: '#C98B6B', hair: '#D9D3CE', style: 'bun', top: 'jacket', topC: k.mix(pale, pop, .18), botC: k.mix(pale, pop, .3), shoe: '#E0AE2E', bulk: 1.15, scarf: '#C8504F' }, view: 'front', amb: .02, turn: k.keys(t, [[17.5, 0], [19, -.5], [21, -.4], [22.6, .1], [33.4, .1], [34, .6]]), tilt: jig * .05 + .06 * k.sin(t * 2.6) * sing * (t > 20 ? 1 : 0), hip: [jig * .012, .012 * k.abs(k.sin(t * 2.6)) * sing], lean: .05 * k.pulse(t, 35.4, 41, 1) + .012 * k.sin(t * 1.9), hands: [hn, hf], open: [k.max(k.seg(wave, .2, .7), k.seg(ask, .3, .7) * (1 - k.seg(t, 44.7, 45))), 0], grip: [k.lerp(.25 + .35 * k.seg(grab, .3, 1) * (1 - let_), 1, k.seg(t, 44.7, 45)) * (1 - k.seg(wave, .2, .7)), .25 + .35 * k.seg(grab, .3, 1) * (1 - let_)], ...face, brow: reached && t < 40 ? k.keys(t, [[34, .1], [34.8, .9], [38, .9], [39.4, .2]]) : .35, mouth: t < 20.7 ? [0, 'o', k.seg(t, 20.4, 20.7)] : t < 34.4 ? ['o', 'open', (.5 + .5 * k.sin(t * 5.2)) * k.seg(t, 20.7, 21) * (1 - k.seg(t, 34.1, 34.4))] : t < 34.8 ? [0, 'o', 1 - k.seg(t, 34.4, 34.7)] : k.seg(t, 38.6, 39.8) * .9 });
    tooth(); // gloves over the edge
    const fgr = k.seg(grab, .5, 1) * (1 - k.seg(let_, 0, .4)); if (fgr > 0) for (const q of [0, 1]) { const [a, b] = p.palms[q]; k.range(4, i => k.oval(a + (q ? 8 : -8), b - 15 + i * 10, 13 * fgr, 5.6 * fgr, 0, '#C98B6B', k.a(deep, .35), 1.5)); }
    const lolly = (x, y, r, s = 1) => k.at(x, y, r, s, () => { k.line([[0, 6], [0, -46]], pale, 6); k.circle(0, -66, 25, '#C8504F'); k.line([...Array(22)].map((_, i) => [k.cos(i * .62) * i * 1.02, -66 + k.sin(i * .62) * i * 1.02]), k.a(pale, .85), 5); k.oval(-9, -76, 6, 4, -.6, k.a('#FFFFFF', .8)); });
    if (bs > 0) { let b; const drawBoy = () => { b = k.person(bx, Y, bh, { look: { skin: '#E0A57F', hair: '#8A4B2A', style: 'mop', kid: 1, top: 'tee', topC: '#4F6B8C', bot: 'shorts', botC: '#5B5348', shoe: '#C8504F' }, amb: .02, face: -1, pose: 'stand', to: 'walk', u: k.pulse(t, 26.9, 33.5, .4), dist: 1050 - bx, hands: [bhN, [.03, -.4]], grip: [1 - .7 * k.seg(t, 45.1, 45.4), .3], tilt: k.keys(t, [[33.4, .05], [34.2, -.28], [60, -.24]]), gaze: [.7, -.5], brow: hide > .2 ? -.4 : .5, lean: .035 * k.sin(t * 2.1) * bs * (bs < 1 ? 0 : 1) * k.seg(t, 33.6, 34.6), mouth: t < 34.2 ? [0, 'o', k.seg(licking, .3, .7)] : t < 46.4 ? k.keys(t, [[34.5, 0], [34.9, -.35], [42.8, -.35], [43.4, .7]]) : [.7, 'open', k.seg(t, 46.4, 46.6)] }); };
      drawBoy(); if (!got) lolly(b.palms[0][0], b.palms[0][1], licking * -.35 - .25 * give + .5 * hide, .9); lollyAt = b.palms[0];
      k.tube([[bx + 36, Y - 252], [bx + 72, Y - 226], [bx + 64, Y - 160], [bx + 34, Y - 156]], [22, 40, 44, 26], '#E0AE2E'); }
    if (got) { const c = k.lerp(lollyAt || p.palms[0], p.palms[0], k.seg(t, 45, 45.35)); lolly(c[0], c[1], k.lerp(-.25, .06, lick), .9); }
    k.range(4, i => { const u = k.loop(t, 13, i / 4), x = -900 + 1900 * u, y = -380 + 210 * i * .5 + 420 * u + 46 * k.sin(t * 1.7 + i * 2); k.at(x, y, t * 1.3 + i, [1, .55 + .4 * k.sin(t * 2.2 + i)], () => k.blob([[-22, 0, 1], [0, -11], [24, 0, 1], [0, 11]], i % 2 ? '#C8743A' : '#D9A23A')); });
    k.beam([[k.L, -500], [k.L, -260], [760, 520], [420, 520]], glow, .22); });
    k.vignette(k.mix(mid, deep, .4), .3);
  },
};
