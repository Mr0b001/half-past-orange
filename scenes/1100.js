export default {
  uk: 'Одинадцять ударів, два забрав вітер',
  en: 'Eleven strokes, and the wind took two',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; const at = i => 3 + i * 3.4, lost = [4, 7], BX = -60, BY = -318;
    k.bg(k.dark(bg, .06), bg, bg2); k.range(5, i => { const x = ((-1000 + i * 520 + t * (22 + i * 5)) % 2500 + 2500) % 2500 - 1250; k.cloud(x, -330 + (i % 3) * 120, 300 + 60 * (i % 2), pale, k.mix(bg, bg2, .5)); });
    k.box(k.L, 120, k.W, 380, k.mix(mid, bg, .35)); k.range(16, i => { const x = -900 + ((i * 137 + t * 14) % 1900); k.line([[x, 140 + (i % 5) * 26], [x + 50, 136 + (i % 5) * 26], [x + 90, 140 + (i % 5) * 26]], k.a(pale, .6), 3); });
    k.range(13, i => { const x = -1190 + i * 185, h = 110 + k.rand(i) * 150, c = k.mix(soft, i % 3 ? mid : pop, .16 + .1 * (i % 3)); if (i > 7) return; k.box(x, 250 - h, 178, h + 200, c); k.poly([[x - 8, 250 - h], [x + 89, 190 - h], [x + 186, 250 - h]], k.mix(c, pop, .3)); k.range(6, j => k.box(x + 22 + (j % 3) * 50, 280 - h + k.floor(j / 3) * 56, 26, 36, k.mix(c, deep, .35), 3)); });
    // the boat that will receive the stolen strokes
    const peal = [46, 48.6], bx = 385 + t * .9 + 5 * k.osc(t, 9), by = 214 + 4 * k.osc(t, 4); const hull = [[bx - 90, by, 1], [bx, by + 7], [bx + 104, by - 10, 1], [bx + 66, by + 38], [bx - 62, by + 40]]; k.oval(bx, by + 40, 110, 7, 0, k.a(pale, .55)); k.blob(hull, pop); k.blob(hull, k.grain(k.a(deep, .55), bx, by + 6, bx - 40, by + 52)); k.line([[bx - 86, by + 5], [bx, by + 13], [bx + 98, by - 3]], pale, 5); k.line([[bx, by], [bx, by - 190]], deep, 7); k.blob([[bx + 6, by - 184, 1], [bx + 110 + 8 * k.wob(t, 3, 2), by - 80], [bx + 6, by - 20, 1]], pale);
    // tower
    const sw = i => { const u = t - at(i); return u > 0 && u < 3.4 ? k.sin(u * 3.7) * .42 * Math.exp(-u * .5) : 0; }; let ring = 0; k.range(11, i => { ring += sw(i); });
    k.box(BX - 130, -240, 260, 700, k.mix(soft, bg2, .4)); k.box(BX - 130, -240, 260, 700, k.grain(k.a(mid, .7), BX, 0, BX - 210, 120)); k.box(BX - 150, -252, 300, 24, k.mix(soft, mid, .4), 5); k.box(BX - 150, 20, 300, 20, k.mix(soft, mid, .4), 5);
    k.box(BX - 112, -400, 224, 150, k.mix(bg, mid, .3)); for (const s of [-1, 1]) k.box(BX + s * 104 - 17, -400, 34, 150, k.mix(soft, bg2, .4)); k.poly([[BX - 150, -398], [BX, -520], [BX + 150, -398]], k.mix(pop, mid, .2)); k.poly([[BX - 150, -398], [BX, -520], [BX + 150, -398]], k.grain(k.a(deep, .5), BX + 20, -430, BX - 150, -390));
    k.at(BX, -396, ring, 1, () => { k.line([[0, 0], [0, 26]], deep, 8); k.blob([[-14, 22], [14, 22], [36, 78], [58, 112, 1], [-58, 112, 1], [-36, 78]], '#D9A227'); k.blob([[-14, 22], [14, 22], [36, 78], [58, 112, 1], [-58, 112, 1], [-36, 78]], k.grain('#8A5F17', 0, 40, -60, 100)); k.circle(-ring * 60, 118, 13, deep); });
    k.clock(BX, -116, 98, { face: pale, rim: k.mix(pop, mid, .2) });
    for (const T of peal) for (const d of [0, .35]) { const u = (t - T - d) / 2.2; if (u > 0 && u < 1) k.oval(bx - 40 * u, by - 24, 34 + 190 * k.E.out(u), (34 + 190 * k.E.out(u)) * .5, 0, null, k.a('#D9A227', .9 * (1 - u)), 9 * (1 - u) + 1); }
    // strokes are hoops; two are stolen
    k.range(11, i => { const u = t - at(i); if (u <= 0) return; const L = lost.includes(i); if (!L) { if (u < 3) k.oval(BX + 70 * u, BY + 60 * u, 60 + 330 * u, (60 + 330 * u) * .55, .1, null, k.a('#D9A227', .85 * (1 - u / 3)), 12 * (1 - u / 3) + 2); }
      else { const v = k.clamp(u / 9), e = k.E.soft(v), x = k.lerp(BX, bx + (i === 4 ? 4 : 2), e), y = k.lerp(BY, by - 14 - (i === 4 ? 0 : 20), e * e) - k.sin(v * k.PI) * 190, r = k.lerp(64, 34, e); if (v < 1) k.at(x, y, u * 1.7 * (1 - v), 1, () => k.oval(0, 0, r, r * (.25 + .5 * k.abs(k.cos(u * 2)) * (1 - v)), 0, null, '#D9A227', 12)); else k.oval(x, y, 34, 9, 0, null, '#D9A227', 11); } });
    // the roof and the man who counts with clothes pegs
    const roof = [[k.L, 452], [-240, 410], [k.R, 440], [k.R, k.B], [k.L, k.B]]; k.poly(roof, k.mix(pop, soft, .42)); k.range(30, i => k.line([[-1100 + i * 78, 440], [-1160 + i * 82, k.B]], k.a(k.mix(pop, deep, .5), .3), 4));
    const wire = x => 62 + 26 * (1 - (x / 560) ** 2) + 3 * k.wob(t, 1, 1.6); k.line([[-560, wire(-560)], [-280, wire(-280)], [0, wire(0)], [280, wire(280)], [560, wire(560)]], deep, 5); for (const s of [-1, 1]) { k.tube([[s * 560, 482], [s * 560, 30]], [17, 11], deep); k.line([[s * 560 - 34, 62], [s * 560 + 34, 62]], deep, 10); k.oval(s * 560, 482, 34, 7, 0, k.a(deep, .3)); }
    const heard = [...Array(11).keys()].filter(i => !lost.includes(i)), H = 480, FY = 486, px = i => -270 + i * 46, hang = [...heard.map(i => at(i) + 1.5), 50.2, 53.2], home = i => px(i) - .2 * H;
    const peg = (x, y, r, i) => k.at(x, y, r, 1, () => { const c = [pop, pale, '#D9A227', mid][i % 4]; k.box(-7, -20, 14, 48, c, 5); k.box(1, -18, 6, 44, k.dark(c, .16), 4); k.line([[-9, 0], [9, 0]], deep, 3.5); });
    k.range(11, i => { if (t > hang[i]) peg(px(i), wire(px(i)), .13 * k.wob(t, i, 2.6) + k.settle(t, hang[i], .5), i); });
    // two honest steps between pegs
    let x = home(0), feet = [[.05, 0], [-.05, 0]], moving = 0; const walk = (a, b, x0, x1) => { if (t < a) return; const u = k.clamp((t - a) / (b - a)); x = k.lerp(x0, x1, k.E.soft(u)); const f = (o, p, q) => { const v = k.clamp((u - p) / (q - p)); return [(k.lerp(x0, x1, k.E.soft(v)) - x) / H + o, -.045 * k.sin(v * k.PI)]; }; feet = [f(.05, 0, .62), f(-.05, .38, 1)]; moving = u < 1 ? k.sin(u * k.PI) : 0; };
    k.range(10, i => walk(hang[i] + .5, hang[i] + 1.35, home(i), home(i + 1)));
    let reach = 0, ni = -1; k.range(11, i => { const v = k.pulse(t, hang[i] - .75, hang[i] + .6, .45); if (v > reach) reach = v; if (ni < 0 && t < hang[i]) ni = i; });
    const count = k.pulse(t, 40.5, 46.3, .8), wonder = k.pulse(t, 42.6, 46.4, .6), sweep = k.seg(t, 41, 43), joy = k.seg(t, 46.6, 47.6), wave = k.seg(t, 54.6, 55.5);
    k.shadow(x, FY + 2, 105, 13); const wv = .6 + .25 * k.wob(t, 5, 1.2), wy = (wire(x + .2 * H) + 26 - FY) / H, pocket = [.075, -.46];
    const near = wave > 0 ? [k.lerp(.1, .3, wave), k.lerp(-.5, -.83, wave) + .014 * k.sin(t * 9) * wave] : wonder > 0 ? [k.lerp(pocket[0], .035, wonder), k.lerp(pocket[1], -.985 + .008 * k.sin(t * 13), wonder)] : [k.lerp(pocket[0], .175, reach) + .05 * k.sin(reach * k.PI), k.lerp(pocket[1], wy, reach)];
    const p = k.person(x, FY, H, { look: { skin: '#DDA583', hair: '#D8D4CC', style: 'ring', stache: 1, glasses: 1, top: 'tee', topC: pale, botC: '#8C6A4C', shoe: '#5A2434', bulk: 1.3, scarf: pop }, feet, lean: .03 + .03 * moving, hip: [.004, -.022 + .012 * moving], wind: wv, tilt: -.1 - .12 * reach + .16 * count * (1 - joy) - .1 * wave, open: [wave, 0], brow: .9 * count * (1 - joy) + .4 * wave, mouth: k.lerp(k.lerp(.2, -.5, count), .9, joy), hands: [near, count > 0 ? [k.lerp(.08, k.lerp(.1, .27, sweep), count), k.lerp(-.5, -.72, count)] : [.08, -.5]] });
    if (ni >= 0 && reach > .02 && t < hang[ni]) peg(p.palms[0][0], p.palms[0][1] - 24, .1, ni);
  },
};
