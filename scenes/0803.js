export default {
  uk: 'Угору він біжить, униз його везуть',
  en: 'He runs up on his own, going down is included',
  draw(g, t, k) { // section through a down escalator and everything it has swallowed
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, W = 92, R = 54, v = 1.15, o = t * v, sl = R / W;
    k.bg(k.mix(bg2, pale, .3), bg2); k.range(20, i => k.box(-1180 + i * 124, k.T, 62, k.H, k.a(bg, .35))); 
    k.range(5, i => { const x = -760 + i * 380; k.line([[x, k.T], [x, -300 + i * 6]], mid, 4); k.blob([[x - 60, -262], [x, -330], [x + 60, -262], [x, -250]], pop); k.glow(x, -240, 170, glow, .7); });
    k.at(0, 0, 0, k.tall ? 1.12 : 1, () => {
    const Y = x => 40 - x * sl; // step surface at x
    // structure below: truss, gears, chain
    k.poly([[-1300, Y(-1300) + 30], [1300, Y(1300) + 30], [1300, 1500], [-1300, 1500]], k.mix(bg, mid, .3)); k.poly([[-1300, Y(-1300) + 30], [1300, Y(1300) + 30], [1300, 1500], [-1300, 1500]], k.grain(k.a(mid, .8), -100, 160, 300, 760));
    k.poly([[-1300, Y(-1300) + 74], [1300, Y(1300) + 74], [1300, Y(1300) + 300], [-1300, Y(-1300) + 300]], k.mix(deep, mid, .3)); k.range(20, i => { const x = -1250 + i * 130; k.line([[x, Y(x) + 82], [x + 65, Y(x + 65) + 290], [x + 130, Y(x + 130) + 82]], k.mix(mid, soft, .25), 9, { smooth: false }); });
    const gear = (x, y, r, a, n, c) => k.at(x, y, a, 1, () => { k.range(n, i => k.at(0, 0, i / n * k.TAU, 1, () => k.box(r - 8, -11, 26, 22, c, 4))); k.circle(0, 0, r, c); k.circle(0, 0, r, k.grain(k.a(deep, .6), 0, 0, r, r)); k.circle(0, 0, r * .55, k.dark(c, .3)); k.range(4, i => k.at(0, 0, i * k.PI / 2, 1, () => k.box(0, -8, r * .7, 16, c))); k.circle(0, 0, 14, pale); });
    gear(150, Y(150) + 188, 74, -o * 1.2, 14, pop); gear(296, Y(296) + 200, 50, o * 1.77, 10, '#D9A227'); gear(-330, Y(-330) + 186, 70, -o * 1.2, 14, k.mix(mid, soft, .4));
    // swallowed things lie on the bottom
    k.box(-1300, 474, 2600, 60, k.mix(mid, deep, .25)); const it = (x, f) => k.at(x, 474, 0, 1, f);
    it(-60, () => { k.oval(0, -10, 40, 13, 0, '#B65B7A'); k.range(4, i => k.tube([[20 + i * 2, -14 + i * 3], [58 - i * 4, -24 + i * 8]], [13, 10], '#B65B7A')); }); it(130, () => { k.line([[-70, -8], [70, -16]], deep, 7); k.blob([[-70, -8, 1], [-20, -34], [50, -26, 1], [10, 0]], '#7FB7A6'); }); it(280, () => { for (const a of [0, 26, 52, 20]) k.oval(a, -5 - (a === 20 ? 9 : 0), 13, 5, 0, '#E3C25A'); }); it(400, () => { k.box(-30, -66, 60, 66, '#EAD6A8', 8); k.circle(-10, -42, 5, deep); k.circle(12, -42, 5, deep); k.circle(-22, -76, 13, '#EAD6A8'); k.circle(22, -76, 13, '#EAD6A8'); });
    k.beast(-200, 474, 46, { look: { kind: 'cat', color: '#8D8791' }, pose: 'sleep' });
    // far balustrade and steps
    k.poly([[-1300, Y(-1300) - 150], [1300, Y(1300) - 150], [1300, Y(1300)], [-1300, Y(-1300)]], k.a(k.mix(pop, pale, .55), .55)); k.line([[-1300, Y(-1300) - 156], [1300, Y(1300) - 156]], deep, 20, { smooth: false });
    const sx = i => -(i + o) * W, wrap = i => { const N = 26, q = ((i + o) % N + N) % N; return (N / 2 - q) * W; };
    k.range(26, i => { const x = wrap(i), y = Y(x) ; k.poly([[x - W / 2 - 1, y], [x + W / 2 + 1, y], [x + W / 2 + 1, y + 110], [x - W / 2, y + 110]], k.mix(mid, soft, .3)); k.box(x - W / 2, y, W, 8, pale); k.range(5, j => k.box(x - W / 2 + 7 + j * 17, y + 12, 6, 46, k.a(deep, .35))); });
    // riders going down
    const cs = [pop, '#D9A227', '#7FB7A6', deep, '#B65B7A', mid]; k.range(9, i => { const id = i * 3 - (i % 2), x = wrap(id) + 6, y = Y(x) + 2; if (k.abs(x) > 1090) return; const near = k.clamp(1 - k.abs(x - bx(t)) / 170); k.person(x, y, 300 + 26 * (i % 3), { face: -1, look: { top: ['coat', 'jacket', 'longcoat'][i % 3], topC: cs[i % 6], botC: deep, style: ['bun', 'short', 'long', 'ring', 'curly'][i % 5], hair: ['#C9CED6', '#3A2622', '#8E4A2A'][i % 3], skin: ['#F0C3A3', '#8A5A3E', '#E0A57F'][i % 3], hat: i % 4 === 1 ? 'brim' : 0, hatC: deep, glasses: i % 3 === 0 }, tilt: .16 * near, hands: [i % 3 === 2 ? [.09, -.56] : [.17, (-156 + .17 * (300 + 26 * (i % 3)) * sl) / (300 + 26 * (i % 3)) - .02], i % 3 === 2 ? [.12, -.58] : null], brow: near, seed: i }); });
    // the boy
    function bx(q) { return k.keys(q, [[0, -210], [13, 60], [24, 190], [31, 240], [36, 210], [39, 150], [52, -300, 'lin'], [60, -120]]); }
    const x = bx(t), sit = k.seg(t, 36.8, 37.8, 'lin') * (1 - k.seg(t, 51.5, 52.4, 'lin')), y = Y(x), dist = k.spline(t, [[0, 0], [31, 9200], [37, 10400], [52, 10400], [60, 13400]]) * .55;
    const look = { kid: 1, skin: '#D99A72', hair: '#1E1A26', style: 'mop', topC: '#E3573F', bot: 'shorts', botC: '#35507A', shoe: pale };
    const ss = sit * sit * (3 - 2 * sit); k.person(x + 20 * ss, y + k.lerp(-4, 40, ss), 290, { look, pose: 'run', to: 'sit', u: ss, dist, face: k.turn(t, [[36.3, -1], [51.7, 1]], 1, .7), seat: .2, mouth: ['open', k.lerp(.1, .9, k.seg(t, 41, 44)), ss], brow: .5 * (1 - ss), lean: .12 * (1 - ss), wind: .6 * (1 - ss), tilt: (-.1 + .05 * k.osc(t, 4)) * ss, hands: ss > 0 ? [[.12, -.3], [.08, -.3]] : undefined, reach: ss });
    k.range(3, i => { const u = k.loop(t, .9, i / 3); k.oval(x - 60 - 70 * u, y - 150 - 60 * u + 90 * u * u, 5, 8, .6, k.a(pop, .8 * (1 - u) * k.min(1, u * 6) * (1 - ss))); });
    // near rail
    k.poly([[-1300, Y(-1300) + 34], [1300, Y(1300) + 34], [1300, Y(1300) + 74], [-1300, Y(-1300) + 74]], pale); k.poly([[-1300, Y(-1300) + 58], [1300, Y(1300) + 58], [1300, Y(1300) + 76], [-1300, Y(-1300) + 76]], pop);
    });
  },
};
