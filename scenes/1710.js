export default {
  uk: 'Драбину він позичив, а тінь від неї ні',
  en: 'The ladder is borrowed. Its shadow is his own',
  draw(g, t, k) { // window washer walks, a shadow cat uses the shadow of the ladder
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 350, H = 390;
    const d = k.spline(t, [[0, 0], [13.5, 1580], [17.6, 1745], [36.4, 1750], [39.4, 1880], [60, 3780]]), wall = k.mix(bg, '#D88A5A', .22), sh = k.mix(wall, k.mix(mid, deep, .55), .62), strip = (w, f) => { for (let i = k.floor((k.L + d - 700) / w); i <= k.floor((k.R + d + 100) / w); i++) f(i * w - d, i); };
    k.bg(wall); k.box(k.L, k.T, k.W, k.H, k.grain(k.a(mid, .4), 0, -300, 0, 560));
    strip(620, (x, i) => { const c = k.mix(pop, bg, .25), open = i === 3 || i === 0; const wy = -330; k.box(x + 180, wy, 230, 300, k.mix(mid, deep, .4), 6); k.box(x + 196, wy + 16, 198, 268, k.lin(x, wy, x + 200, wy + 280, k.mix(pop, deep, .3), k.mix(pop, bg, .4))); if (!open) { k.poly([[x + 196, wy + 160], [x + 330, wy + 16], [x + 380, wy + 16], [x + 196, wy + 220]], k.a(glow, .5)); k.box(x + 288, wy + 16, 12, 268, k.mix(mid, deep, .4)); } else k.box(x + 196, wy + 16, 198, 268, k.mix(deep, mid, .25)); for (const s of [-1, 1]) { k.box(x + (s < 0 ? 84 : 414), wy, 92, 300, c, 4); k.range(8, j => k.box(x + (s < 0 ? 94 : 424), wy + 16 + j * 35, 72, 20, k.dark(c, .16), 3)); } k.box(x + 160, wy + 300, 270, 20, k.mix(soft, mid, .3)); k.range(4, j => { const px = x + 200 + j * 62; k.blob([[px - 26, wy + 300], [px - 34, wy + 268 + 6 * k.osc(t, 3, j * .2 + i)], [px, wy + 246], [px + 34, wy + 270], [px + 26, wy + 300]], k.mix('#7E8F4A', mid, .25)); k.circle(px, wy + 262, 9, '#C8504F'); }); });
    const p0 = { look: { skin: '#C98B6B', hair: '#2A2026', style: 'curly', stache: 1, top: 'jacket', topC: '#3D6E8E', botC: '#EDE4CE', shoe: '#5B4636', hat: 'cap', hatC: '#C8504F' }, pose: 'walk', to: 'stand', u: k.seg(t, 17, 17.8) * (1 - k.seg(t, 36.3, 37)), dist: d, amb: 0 };
    const px = -60, sway = .02 * k.sin(d / 60) + .03 * k.osc(t, 5), lookUp = k.pulse(t, 21, 35, 1.5);
    const ladder = (lx, ly, c, w) => k.at(lx, ly, -.24 + sway, 1, () => { for (const s of [-24, 24]) k.line([[-430, s], [430, s]], c, w, { smooth: false }); k.range(11, i => k.line([[-390 + i * 78, -24], [-390 + i * 78, 24]], c, w * .8)); });
    // shadows on the wall: ladder steeper and longer than the real one, leading to the open window
    const lx = 128, ly = 96, LA = -.66 + sway * .5, U = u => [lx + k.cos(LA) * (u - .5) * 720, ly + k.sin(LA) * (u - .5) * 720];
    k.layer(q => { k.at(lx, ly, LA, 1, () => { for (const s of [-34, 34]) k.line([[-370, s], [362, s]], sh, 16, { smooth: false }); k.range(9, i => k.line([[-330 + i * 82, -34], [-330 + i * 82, 34]], sh, 13)); }); const s = { skin: sh, hair: sh, topC: sh, botC: sh, shoe: sh, hatC: sh, hat: 'cap', style: 'curly' }; k.person(px + 90, Y - 60, H * 1.12, { ...p0, look: s, hands: [[.12, -.74], [-.14, -.66]] }); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = sh; q.fillRect(0, 0, q.canvas.width, q.canvas.height); }, { alpha: .8 });
    // the shadow cat has no cat
    const cu = k.keys(t, [[4.5, -.34], [6, -.1], [12, .06], [17, .1], [19, .1], [26, .56], [29, .56], [33.6, .97]]), inn = k.seg(t, 33.9, 34.6), wx = 3 * 620 - d + 196, [cx, cy] = k.arc(U(cu), [wx + 96, -52], inn, 60), cp = cu * 720, down = k.seg(inn, .45, 1);
    if (t > 34) k.clip([[wx, -314], [wx + 198, -314], [wx + 198, -52], [wx, -52]], () => { const sit = k.seg(t, 35.4, 36.2), dk = k.mix(deep, '#000000', .35); if (sit > 0) { const Y0 = -40 + 130 * (1 - sit); k.beast(wx + 92, Y0, 118, { look: { kind: 'cat', color: dk, ear2: dk }, pose: 'sit', amb: 0, eyes: 0, face: -1, tilt: .1 * k.osc(t, 4.4) }); const bl = k.blink(t, 2), ex = wx + 92 - 118 * .22; for (const s of [-1, 1]) k.oval(ex + s * 11, Y0 - 146, 6, 7 * bl + .5, 0, '#F4D35E'); } }); // it lives in the window now
    if (t > 4.5 && inn < 1) k.alpha(.85 * (1 - down), () => k.at(cx, cy - 24, (LA + .1) * (1 - inn), 1, () => k.beast(0, 0, 92, { look: { kind: 'cat', color: sh, ear2: sh }, pose: 'walk', to: 'stand', u: k.seg(t, 12.6, 13.2) * (1 - k.seg(t, 19, 19.5)) + k.seg(t, 25.6, 26.2) * (1 - k.seg(t, 29, 29.5)), dist: cp, amb: 0, eyes: 1, tilt: -.2 * k.pulse(t, 26, 29.2, .4) })));
    // later a dark cat looks out, very pleased: it belongs to the window now
    k.box(k.L, Y - 62, k.W, k.B, k.mix(bg2, bg, .5)); k.box(k.L, Y - 66, k.W, 12, k.mix(mid, bg, .3)); strip(260, x => k.line([[x, Y - 54], [x - 170, k.B]], k.a(mid, .4), 4));
    k.shadow(px + 10, Y + 6, 120, 13);
    const p = k.person(px, Y, H, { ...p0, tilt: -.42 * lookUp + .05, hands: [[.13, -.685], [-.1, -.48]], mouth: [.5, 'o', k.pulse(t, 26.4, 33.6, .15)], brow: .6 * lookUp }); const [bx, by] = p.palms[1];
    const [qx, qy] = p.palms[0]; ladder(qx + 6, qy - 24, k.dark('#C99258', .3), 15); ladder(qx + 5, qy - 27, '#D9A867', 11); k.oval(qx, qy - 1, 15, 11, -.3, '#C98B6B'); k.range(3, i => k.line([[qx - 6 + i * 7, qy - 8], [qx - 4 + i * 7, qy + 4]], '#C98B6B', 7)); k.at(bx, by + 6, .09 * k.sin(d / 55), 1, () => { k.line([[-24, 34], [0, 0], [24, 34]], deep, 4); k.poly([[-32, 34], [32, 34], [24, 92], [-24, 92]], '#C8504F'); k.poly([[-32, 34], [32, 34], [24, 92], [-24, 92]], k.grain(k.a(deep, .6), -10, 40, 40, 100)); k.box(-14, 12, 44, 24, '#E8C46A', 6); });
    // drops from the bucket
    k.range(5, i => { const u = k.loop(t, 1.3, i / 5); const z = 1 - k.seg(t, 17.6, 18.2) + k.seg(t, 36.8, 37.4); if (z > 0) k.oval(bx - 30 * u - 6 * i, by + 96 + (Y - by - 90) * u * u, 4, 7, 0, k.a(pop, .8 * z * (1 - u))); });
    // a chimney swift crosses, sun flare
    k.glow(-760, -420, 640, glow, .45); k.vignette(mid, .32);
  },
};
