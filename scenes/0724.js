export default {
  uk: 'У ліфті всі дуже цікавляться цифрами',
  en: 'In a lift everyone is fascinated by numbers',
  pops: [[.42, .06, .58, .16]], // the floor numbers over the door light up
  draw(g, t, k) { // looking into the cabin from the back of the hall; the doors open floor after floor
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 420, amb = .04;
    // stops: floor, time doors open..close
    const ST = [[7, 0, 3.4], [5, 10, 15], [4, 21, 26], [2, 32, 38], [1, 46, 57.6]], open = ST.reduce((s, [, a, b]) => s + (a === 0 ? 1 - k.seg(t, b - 1.4, b) : k.seg(t, a, a + 1.4) * (1 - k.seg(t, b - 1.4, b) * (b < 60 ? 1 : 0))), 0), ride = k.keys(t, [[3.6, 7], [9.6, 5], [15, 5], [20.6, 4], [26, 4], [31.6, 2], [38, 2], [45.6, 1]]), jolt = [9.7, 20.7, 31.7, 45.7].reduce((s, x) => s + (t > x ? k.sin((t - x) * 11) * Math.exp(-(t - x) * 3) : 0), 0) * 7, still = k.clamp(1 - open * 5);
    k.bg(k.mix(bg, soft, .3), bg2); k.box(k.L, k.T, k.W, 80 - k.T, k.mix(bg, pale, .2)); k.box(k.L, Y, k.W, k.B, k.mix(mid, bg, .3)); for (let i = -8; i < 9; i++) k.line([[i * 130, Y], [i * 260, Y + 700]], k.a(deep, .16), 4);
    if (k.tall) for (const x of [-290, 290]) { k.line([[x, k.T - 60], [x, -720]], k.mix(mid, deep, .3), 7); k.glow(x, -620, 330, glow, .7); k.poly([[x - 40, -724], [x + 40, -724], [x + 120, -620], [x - 120, -620]], k.mix(pop, deep, .15)); k.poly([[x - 40, -724], [x + 40, -724], [x + 120, -620], [x - 120, -620]], k.grain(k.a(deep, .6), x, -690, x + 130, -620)); k.oval(x, -620, 120, 18, 0, pale); }
    if (k.tall) { const R = [[-330, Y + 90], [330, Y + 90], [420, Y + 330], [-420, Y + 330]]; k.poly(R, k.mix(soft, '#D8456A', .35)); k.poly(R, k.grain(k.a(deep, .4), 0, Y + 150, 0, Y + 420)); k.poly([[-296, Y + 112], [296, Y + 112], [366, Y + 306], [-366, Y + 306]], null, k.a(pale, .7), 7); }
    // hall: plant, mailboxes, umbrella that nobody owns
    k.box(k.L, 60, k.W, 12, k.a(mid, .5)); for (let i = 0; i < 8; i++) k.box(560 + (i % 2) * 130, -160 + k.floor(i / 2) * 84, 118, 72, k.mix(pop, bg2, .3 + .08 * (i % 3)), 6); k.box(-720, 300, 110, 124, k.mix(mid, deep, .2), [6, 6, 20, 20]); k.range(7, i => { const a = -2.5 + i * .32, w = .03 * k.osc(t, 5, i * .1); k.tube([[-665, 306], [-665 + 100 * k.cos(a + w), 306 + 150 * k.sin(a + w)], [-665 + 190 * k.cos(a + w * 2), 330 + 220 * k.sin(a + w * 2)]], [8, 34, 3], i % 2 ? '#5C7F5A' : '#7FA37C'); });
    k.box(-486, -430, 972, Y + 430, k.mix(mid, deep, .35), 8); k.clip([[-440, -340], [440, -340], [440, Y], [-440, Y]], () => {
      k.at(0, jolt, 0, 1, () => { // cabin
        k.box(-440, -360, 880, 800, k.mix(glow, bg, .35)); k.poly([[-440, -360], [-330, -300], [-330, 340], [-440, 440]], k.mix(mid, bg, .3)); k.poly([[440, -360], [330, -300], [330, 340], [440, 440]], k.mix(mid, bg, .15)); k.poly([[-440, 440], [-330, 340], [330, 340], [440, 440]], k.mix(mid, deep, .2)); k.box(-300, -270, 600, 330, k.mix(pop, pale, .72), 6); k.line([[-290, 110], [290, 110]], soft, 14); k.poly([[-240, -340], [240, -340], [200, -304], [-200, -304]], '#FFFFFF'); k.glow(0, -320, 420, glow, .6);
        const up = [-.05, -.55], look = k.E.soft(still), En = (s, from, to) => k.lerp(from, to, k.seg(t, s, s + 2.6));
        const per = (s, x0, x, y, h, lk, o = {}) => { if (t < s) return null; const X = s < 0 ? x : En(s, x0, x), cyc = .95 * h, uu = s < 0 ? 1 : k.seg(t, s, s + 2.6), leave = k.seg(t, 48.5 + (o.lv || 0), 52.5 + (o.lv || 0), 'in2'), dir = x > 0 ? 1 : -1, a = s < 0 ? -9 : s + 2.6, b = 48.5 + (o.lv || 0), walk = 1 - k.seg(t, a - .5, a - .1) + k.seg(t, b + .4, b + .8), fc = k.turn(t, [[a - .1, 0], [b, dir]], s < 0 ? 0 : x0 > x ? -1 : 1), pp = o.p || {}; const sc = 1 + leave * .35, X2 = X + leave * dir * 900, yy = y + leave * 120; return k.person(X2, yy, h * sc, { look: lk, face: fc, pose: 'stand', to: 'walk', u: walk, dist: 0, ph: .3 + (leave > 0 ? leave * 900 / cyc : uu * k.abs(x - x0) / cyc), hip: [0, -.012 * (1 - walk)], tilt: o.tilt || 0, gaze: k.lerp([o.g || .3, 0], up, look), eyes: k.blink(t, x), amb, reach: o.free ? 1 - walk : 1, ...pp }); };
        // 1 early: woman with a ficus that takes the room of two
        const A = per(-1, 0, -250, 400, 560, { topC: '#B23A5B', botC: deep, style: 'curly', hair: '#2B2028', skin: '#8A5A3E' }, { lv: .6, p: { hands: [[.1, -.51], [.06, -.51]], brow: .3 } }); if (A) { const [hx, hy] = A.hands[0]; k.box(hx - 48, hy - 26, 90, 86, '#C9793A', [4, 4, 18, 18]); k.range(9, i => { const a = -2.6 + i * .27, q = .06 * k.sin(t * 2 + i) + jolt * .01; k.tube([[hx, hy - 26], [hx + 70 * k.cos(a + q), hy - 60 + 110 * k.sin(a + q)], [hx + 120 * k.cos(a + q * 2), hy - 50 + 190 * k.sin(a + q * 2)]], [7, 30, 3], i % 2 ? '#5C7F5A' : '#7FA37C'); }); }
        // 5th floor: a cellist-sized teenager with skateboard and headphones? no: man home from the night shift, orange in hand
        const Bp = per(10.6, 620, 210, 404, 590, { topC: '#2F6F68', top: 'jacket', botC: '#3A4356', style: 'short', beard: 1, hair: '#2B2028', skin: '#D9A27C', hat: 'beanie', hatC: '#E9A92B' }, { lv: 0, free: 1, g: -.2, p: { hands: [[.14, -.5 - .16 * k.pulse(t, 39, 45, .7)], undefined], brow: .1, eyes: k.blink(t, 3) * .6, mouth: .1 + .7 * k.seg(t, 39, 39.7) } });
        if (Bp) { const [hx, hy] = Bp.hands[0], toss = k.pulse(t, 40, 45, .2) * 70 * k.abs(k.sin((t - 40) * 2.2)); k.orange(hx, hy - 20 - toss, 26, { rot: t * (toss > 1 ? 3 : 0) }); }
        // 4th: a very small lady and a very large dog
        const C = per(21.4, -640, -60, 424, 430, { ...k.cast.hanna, topC: '#8C6BD1', glasses: 0, hair: '#D8D2C4', hat: 'brim', hatC: '#5B4A7A' }, { lv: 1.2, p: { mouth: .5, hands: [[.12, -.42], undefined] } }); if (C) { const lv = k.seg(t, 49.7, 53.7, 'in2'), dx = En(21.6, -760, 60) - lv * 900; k.beast(dx, 436 + lv * 100, 190 * (1 + .3 * lv), { look: { kind: 'dog', color: '#D8D2C4', patch: '#8E8C90', collar: '#D8456A' }, pose: 'walk', to: 'sit', u: k.seg(t, 23.9, 24.7) * (1 - k.seg(t, 49.6, 50.2)), dist: k.abs(dx - 60), face: k.turn(t, [[49.5, -1]]), tilt: -.38 * look, wag: 1 }); k.line([C.hands[0], [dx + 60 * k.turn(t, [[49.5, -1]]), 250 + lv * 60]], '#D8456A', 6); }
        // 2nd: a tall man folds himself in; doors nearly take his tie
        const D = per(33, 660, 370, 440, 610, { topC: '#5B6E8A', botC: deep, style: 'bald', stache: 1, hair: '#8E8C90', skin: '#E5B79A', bulk: 1.5 }, { lv: -.6, g: -.4, p: { hands: [[.08, -.36], [.04, -.4]], brow: .5 } }); if (D) { const [hx, hy] = D.hands[0]; k.box(hx - 60, hy, 110, 76, '#7A4630', 8); }
      });
      // glass doors: nowhere to hide from each other
      const c = k.mix(soft, mid, .35); for (const s of [-1, 1]) { const x = s < 0 ? -440 - 440 * open : 440 * open; k.box(x, -340, 440, 800, k.a(k.mix(pale, pop, .25), .22)); k.box(x + 9, -331, 422, 742, null, 4, c, 20); k.poly([[x + 90, -320], [x + 200, -320], [x + 80, 400], [x + 24, 400], [x + 24, 60]], k.a('#FFFFFF', .22)); k.box(s < 0 ? x + 396 : x + 22, -30, 18, 150, k.mix(mid, deep, .2), 9); }
      // floors slide by behind the cabin, their edges pass in front of the glass
      { const ly = k.frac(ride) * 900 - 460; k.box(-440, ly, 880, 26, k.a(deep, .45)); k.box(-440, ly + 26, 880, 9, k.a(glow, .7)); }
    });
    // indicator
    k.box(-120, -424, 240, 74, deep, 10); const f = k.floor(ride + .5); k.range(7, i => { const n = 7 - i, x = -96 + i * 32; k.circle(x, -387, 9 + (n === f ? 3 : 0), n === f ? glow : k.mix(deep, mid, .5)); if (n === f) { k.glow(x, -387, 60, glow, .8); } }); k.circle(500 + 32, 60, 15, k.mix('#D8456A', k.mix(deep, mid, .4), still)); k.box(512, 20, 40, 100, null, 12, k.a(deep, .4), 5);
    // what the lift keeps for itself: the ficus sheds, the doors wait politely, then give up
    if (t > 50) { const u = k.seg(t, 50, 56, 'lin'); k.at(-330 + 60 * k.sin(u * 9), 120 + 330 * u, 1.5 * k.sin(u * 9 + 1), 1, () => k.blob([[-30, 0, 1], [0, -13], [34, 0, 1], [0, 13]], '#5C7F5A')); }
    k.vignette(mid, .3);
  },
};
