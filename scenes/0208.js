export default {
  uk: 'Місяці сохнуть до ранку, якщо не буде дощу',
  en: 'Moons dry by morning, if it doesn’t rain',
  draw(g, t, k) { // Solia's dream: laundry night
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; k.bg(deep, bg, k.mix(bg2, mid, .5)); k.stars({ n: 120, y1: 260 });
    const cam = k.tall ? -.42 * k.keys(t, [[0, -455], ...[1, 2, 3, 4].flatMap(i => [[5.8 + (i - 1) * 9.2, -455 + (i - 1) * 176], [2.4 + i * 9.2, -455 + i * 176]]), [47, 249], [58, 404]]) : 0; k.at(cam, 0, 0, 1, () => { // on a phone the view follows the cloud
    k.range(5, i => k.oval(-700 + i * 360 + 12 * k.osc(t, 19, i * .2), 330 + (i % 2) * 40, 330, 70, 0, k.a(mid, .22)));
    // two rooftops, far apart
    const roof = (x, w, c, f) => { k.box(x, 270, w, k.B, c); k.poly([[x - 30, 270], [x + w / 2, 120], [x + w + 30, 270]], k.dark(c, .2)); k.poly([[x - 30, 270], [x + w / 2, 120], [x + w + 30, 270]], k.grain(k.a(deep, .8), x + w / 2, 130, x + w / 2 + 90 * f, 300)); k.range(3, i => k.box(x + 40 + i * (w - 80) / 3, 320, 46, 66, i === 1 ? glow : k.dark(c, .4), 23)); };
    roof(-860, 330, k.mix(bg2, mid, .4), 1); roof(530, 340, k.mix(bg2, mid, .55), -1); k.box(-600, 90, 44, 110, k.dark(mid, .3)); k.box(-606, 80, 56, 16, k.dark(mid, .1)); k.steam(-578, 84, { h: 240, w: 34, color: soft, alpha: .35 });
    // the line sags as each moon is pegged on
    const N = 5, hung = i => 5 + i * 9.2, x = i => -360 + i * 176, pull = i => k.spring(t, hung(i), .9, 1.5), sag = X => { let y = -235 + 95 * (1 - ((X) / 700) ** 2); for (let i = 0; i < N; i++) y += pull(i) * 34 * Math.exp(-(((X - x(i)) / 190) ** 2)); return y + 5 * k.wob(t, 2, .5); };
    const rope = []; for (let X = -700; X <= 700; X += 40) rope.push([X, sag(X)]); k.line([[-700, 170], [-700, -260]], deep, 14); k.line([[700, 170], [700, -260]], deep, 14); k.line(rope, soft, 4);
    const moon = (X, Y, r, ph, sw, wet, nw = 1) => k.at(X, Y, sw, 1, () => { k.glow(0, r, r * 2.6, glow, .32 * nw); k.circle(0, r, r, k.mix(bg2, mid, .5)); k.clip(c => c.arc(0, r, r, 0, k.TAU), () => { const q = (1 - ph) * 2 * r; k.circle(0, r, r, pale); k.circle(0, r, r, k.grain(k.a(soft, .8), -r * .3, r * .4, r * .9, r * 2)); for (const [a, b, c] of [[-.3, .7, .2], [.3, 1.15, .28], [-.15, 1.5, .14]]) k.circle(a * r, b * r, c * r, k.a(soft, .5)); if (q > 1) k.circle(-q, r, r * 1.02, k.a(k.mix(bg, bg2, .5), .94)); }); for (const s of [-1, 1]) k.box(s * r * .45 - 5, 3 - 17 * nw, 10, 34 * nw, pop, 4); if (wet > 0) k.range(3, j => { const u = k.loop(t, 1.9, j * .37 + X * .01); k.oval((j - 1) * r * .5, 2 * r - 4 + u * u * 330, 4.5 * (1 - u * .4), 11 * (1 - u * .3), 0, k.a(glow, wet * (1 - u))); }); });
    const phase = [.3, .5, .72, .88, 1];
    k.range(N, i => { if (t >= hung(i)) moon(x(i), sag(x(i)), 62 + i * 5, phase[i], .22 * k.sin((t - hung(i)) * 3.1) * Math.exp(-(t - hung(i)) * .3) + .035 * k.osc(t, 5, i * .2), 1 - k.seg(t, hung(i) + 3, hung(i) + 16)); });
    // the basket and the girl ride a slow cloud from peg to peg
    const cx = k.keys(t, [[0, x(0) - 95], ...[1, 2, 3, 4].flatMap(i => [[hung(i - 1) + .8, x(i - 1) - 95], [hung(i) - 2.6, x(i) - 95]]), [47, x(4) - 95], [58, x(4) + 60]]), cy = 262 + 9 * k.osc(t, 4.6), next = [0, 1, 2, 3, 4].find(i => t < hung(i));
    k.cloud(cx - 20, cy + 44, 420, soft, k.mix(mid, bg, .3));
    const up = next === undefined ? 0 : k.seg(t, hung(next) - 2.4, hung(next) - .4), prev = next === undefined ? 4 : next - 1, dn = prev < 0 ? 1 : k.seg(t, hung(prev) + .15, hung(prev) + 1.1), last = k.seg(t, 45, 48), foot = [cx, cy + 8], H = 300;
    // the moon goes from the basket into her hands, up, and onto the line in one unbroken way; the hands hold its top until it hangs
    const peg = i => [x(i), sag(x(i)) + 4], way = i => { const s = hung(i) - 2.4, a = k.arc([cx - 130, cy - 98], [cx + 62, cy - 150], k.seg(t, s, s + .9), 120), b = k.seg(t, s + .8, hung(i) - .1); return [k.lerp(a[0], x(i), b), k.lerp(a[1], sag(x(i)), b)]; };
    const M = up > 0 || (next !== undefined && t > hung(next) - 2.4) ? way(next) : null, pre = next === undefined ? 0 : k.seg(t, hung(next) - 3.1, hung(next) - 2.4), aim = dn < 1 ? peg(prev) : M || [cx - 130, cy - 98], rc = dn < 1 ? 1 - dn : pre, U = k.clamp((cy - 100 - aim[1]) / 250) * rc, loc = [(aim[0] - foot[0]) / H, (aim[1] - foot[1]) / H];
    const p = k.person(foot[0], foot[1], H, { look: { ...k.cast.solia, top: 'dress', topC: '#F3E6EE', legs: '#E8B48E', shoe: '#5AD1C8' }, amb: .2, wind: .3 + .3 * k.wob(t, 1, .6), tilt: k.lerp(-.1, -.42, k.max(U, last)), feet: [[.05, 0], [-.05, 0]], pitch: [.35 * U, .35 * U], hip: [0, -.03 * U], hands: [[loc[0] + .03, loc[1]], [loc[0] - .05, loc[1] + .02]], reach: rc, mouth: k.lerp(.2, 1, last), seed: 3 });
    { const sl = next === undefined ? 0 : k.seg(t, hung(next) - 1.3, hung(next) - .3), zig = q => 14 * (1 - k.abs(k.clamp(q, 0, 2) - 1)); k.range(4, j => { const i = 3 - j, q = i - sl; if (next !== undefined && next + i < 5 && (i > 0 || !M)) k.circle(cx - 130 + k.max(0, q) * 22, cy - 62 - zig(q) + 30 * k.max(0, q - 2), 36 * (1 - .6 * k.max(0, q - 2)), k.mix(pale, soft, .2 * k.clamp(q, 0, 2))); }); } // the others roll up to fill the place
    if (M) { const nw = k.seg(t, hung(next) - 2.4, hung(next) - 1.6); moon(M[0], M[1], k.lerp(36, 62 + next * 5, nw), (phase[next] < 1 ? phase[next] * nw : 1), .12 * k.osc(t, 1.3) * k.pulse(t, hung(next) - 2.2, hung(next) - .2, .6), nw, nw); }
    k.box(cx - 185, cy - 62, 122, 66, '#B98A62', [8, 8, 24, 24]); k.range(5, i => k.line([[cx - 180 + i * 28, cy - 58], [cx - 172 + i * 25, cy]], k.a(deep, .35), 4));
    }); k.vignette(deep, .55);
  },
};
