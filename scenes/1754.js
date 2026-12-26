export default {
  uk: 'Під ногами теж хтось іде додому',
  en: 'Below our feet somebody is walking home too',
  draw(g, t, k) { // cut through the pavement: people above, their shadows live upside down below
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = -8, U = k.mix(mid, bg, .36), sh = k.mix(deep, mid, .22), th = 26;
    k.bg(k.mix(bg2, pale, .35), bg2, bg2); k.at(k.tall ? -60 : 0, k.tall ? -40 : 0, 0, k.tall ? 1.22 : 1, () => {
    k.circle(560, -330, 70, pale); k.glow(560, -330, 640, glow, .9);
    const house = (i) => { const x = -1000 + i * 262, h = 210 + 130 * k.rand(i + 2), w = 244; return [x, h, w]; };
    k.range(8, i => { const [x, h, w] = house(i), c = k.mix(k.pick(['#D9805A', pop, '#D9A94A', '#B9705A'], i), bg2, .42); k.box(x, Y - h, w, h, c); k.poly([[x - 12, Y - h], [x + w / 2, Y - h - 70], [x + w + 12, Y - h]], k.mix(c, deep, .3)); k.range(6, j => k.box(x + 32 + (j % 3) * 70, Y - h + 34 + (j / 3 | 0) * 92, 42, 58, k.mix(c, deep, .42), [20, 20, 0, 0])); });
    // below: the same street, turned over, lit from inside
    k.box(k.L, Y, k.W, k.B - Y, U); k.box(k.L, Y, k.W, k.B - Y, k.grain(k.a(deep, .4), 0, 60, 0, 700)); k.glow(-420, 470, 560, k.mix(glow, bg, .2), .55); k.circle(-420, 440, 46, k.mix(glow, bg2, .5)); k.range(8, i => { const [x, h, w] = house(i), c = k.mix(U, deep, .26 + .08 * (i % 2)); k.box(x, Y, w, h, c); k.poly([[x - 12, Y + h], [x + w / 2, Y + h + 70], [x + w + 12, Y + h]], k.mix(c, deep, .25)); k.range(6, j => { const on = k.seg(t, 3 + 50 * k.rand(i * 11 + j), 4 + 50 * k.rand(i * 11 + j)); k.box(x + 32 + (j % 3) * 70, Y + h - 92 - (j / 3 | 0) * 92, 42, 58, k.mix(k.mix(c, deep, .3), glow, .9 * on), [0, 0, 20, 20]); }); });
    // walkers: each has a twin sole to sole
    const flip = f => { g.save(); g.translate(0, 2 * Y + th); g.scale(1, -1); f(); g.restore(); }, H = 300, base = { skin: sh, hair: sh, topC: sh, botC: sh, shoe: sh, hatC: sh, scarf: 0 };
    const W = [[-1250, 74, 0, { skin: '#E0A57F', hair: '#8A4B2A', style: 'bob', top: 'dress', topC: '#C8504F', legs: '#E0A57F' }, 1], [1240, -62, 0, { skin: '#8A5A3E', hair: '#17121A', style: 'short', beard: 1, topC: '#4F6B8C', botC: '#4A4E63', bulk: 1.3 }, .98], [-2450, 80, 0, { kid: 1, skin: '#F0C3A3', hair: '#B5482A', style: 'braids', topC: '#E0AE2E', botC: pop }, .72], [2700, -58, 0, { skin: '#F0C3A3', hair: '#EDE7DC', style: 'bun', glasses: 1, top: 'longcoat', topC: '#7B4A7C', stoop: .1 }, .9]];
    const ground = () => { k.box(k.L, Y, k.W, th, k.mix(soft, mid, .35)); k.range(16, i => k.line([[k.L + i * 122, Y + 3], [k.L + i * 122, Y + th - 3]], k.a(deep, .3), 4)); };
    const go = ([x0, v, , look, s], twin) => { const x = x0 + v * t; if (k.abs(x) > k.R + 200) return; k.person(x, Y, H * s, { look: twin ? { ...look, ...base } : look, face: v > 0 ? 1 : -1, pose: 'walk', dist: k.abs(v) * t, amb: 0, eyes: 1, mouth: .4 }); };
    // the hero: a man who stops to look at a phone; his shadow gets bored, lets go and leaves
    const hx = t < 15 ? k.spline(t, [[0, -760], [13, 60], [15, 100]]) : t < 47.2 ? 100 : 100 + 53 * ((q => (q < 1 ? q * q / 2 : q - .5))(t - 47.2)), hd = hx + 760, still = k.pulse(t, 14.4, 47.6, .4), hero = { skin: '#C98B6B', hair: '#2A2026', style: 'curly', topC: pop, botC: '#4A4E63', shoe: pale };
    const away = t > 20 && t < 47.2, sx = k.spline(t, [[20, 100], [22, 130], [31, 640], [33, 660], [35, 640], [45, 130], [47, 100]]), wave = k.pulse(t, 21, 24, .5), bl = k.seg(t, 47.2, 49.2);
    W.forEach(w => { go(w, 0); flip(() => go(w, 1)); });
    // the phone comes out of his pocket and goes back; later the same hand holds the balloon
    const ph = k.pulse(t, 14.8, 46.9, .5), hp = k.person(hx, Y, 340, { look: hero, face: 1, pose: 'walk', to: 'stand', u: still, dist: hd, amb: 0, hands: [t < 47 ? [.17, -.6] : [-.1, -.44], undefined], reach: [t < 47 ? ph : k.seg(t, 47, 47.4), 0], tilt: ph * k.lerp(.42, .75, k.pulse(t, 39, 46, 1)), brow: k.pulse(t, 40, 46, .6), mouth: .8 * k.seg(t, 47, 47.4) }); if (ph > 0) { const z = k.seg(ph, .05, .4); k.at(hp.hands[0][0] + 10 * z, hp.hands[0][1] - 22 * z, .3, z, () => k.box(-13, -26, 24, 48, deep, 5)); }
    flip(() => { const x = away ? sx : hx, sd = !away ? hd + (t > 40 ? 1120 : 0) : t < 33 ? 760 + sx : 2080 - sx, back = k.seg(t, 46.6, 47.4), take = k.seg(t, 32.5, 33), pos = k.pulse(t, 14.4, 20.3, .4) + k.pulse(t, 31.6, 34.3, .4) + k.pulse(t, 46.4, 47.6, .35);
      const p = k.person(x, Y, 340, { look: { ...hero, ...base }, face: k.turn(t, [[33.3, -1], [46.7, 1]]), pose: 'walk', to: 'stand', u: pos, dist: sd, amb: 0, hands: [t < 20.4 ? [.17, -.6] : t < 28 ? [.2, -.95 + .05 * k.sin(t * 11)] : k.lerp([.2, -.62], [-.1, -.44], back), undefined], reach: [t < 20.4 ? k.pulse(t, 14.8, 20.3, .5) : t < 28 ? wave : take, 0], lean: .04 });
      // one balloon waits at the kiosk, he takes it, brings it back; then it is the shadow of a real one
      const own = k.seg(t, 32.95, 33.15), [bx, by] = k.lerp([730, Y - 200], p.hands[0], own), ex = k.lerp(10 * k.sin(t * 2), -28, bl), ey = k.lerp(k.lerp(-84, -100, 1 - own), -104, bl) + 5 * k.osc(t, 2) * bl; k.line([[bx, by], [bx + ex, by + ey]], sh, 4); k.oval(bx + ex, by + ey - 40, k.lerp(34, 38, bl), k.lerp(42, 47, bl), 0, k.mix('#C8504F', sh, .15)); });
    // a kiosk below holding balloons, a real balloon grows above after his shadow comes back
    flip(() => { k.box(700, Y - 160, 130, 160, sh, 6); k.poly([[684, Y - 160], [846, Y - 160], [826, Y - 200], [704, Y - 200]], k.mix(sh, '#C8504F', .5)); k.range(3, i => { k.line([[760, Y - 190], [726 + i * 34, Y - 260 - 20 * (i % 2)]], sh, 3); k.oval(726 + i * 34 + 4 * k.osc(t, 3, i * .2), Y - 290 - 20 * (i % 2), 22, 28, 0, k.mix(k.pick(['#C8504F', '#E0AE2E', pop], i), sh, .25)); }); }); ground();
    if (bl > 0) { const [bx, by] = hp.hands[0], x = bx - 28 * bl, yy = by - 144 * bl + 5 * k.osc(t, 2) * bl; k.line([[bx, by], [x, yy + 40 * bl]], deep, 4 * k.min(1, bl * 5)); k.oval(x, yy, 38 * bl, 47 * bl, 0, '#C8504F'); k.oval(x - 12 * bl, yy - 15 * bl, 8 * bl, 12 * bl, .4, k.a(pale, .7)); }
    const cx = k.spline(t, [[0, 500], [20, 500], [24, 420], [44, 420], [60, 400]]), cd = 500 - cx; const cat = () => k.beast(cx - 760, Y, 74, { look: { kind: 'cat', color: '#6B4A3A' }, pose: 'sit', face: 1, tilt: .16 * k.pulse(t, 20, 32, 2), amb: 0 }); cat(); flip(() => k.beast(cx - 760, Y, 74, { look: { kind: 'cat', color: sh }, color: sh, pose: 'sit', face: -1, tilt: -.2 * k.pulse(t, 8, 18, 2), amb: 0 }));
    });
    k.vignette(mid, .32);
  },
};
