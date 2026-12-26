export default {
  uk: 'Монета старша за пісню, яку купила',
  en: 'The coin is older than the song it bought',
  draw(g, t, k) { // macro: inside a jukebox
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, cy = '#4FE0D2', play = k.seg(t, 30, 32) * (1 - k.seg(t, 55, 57)), beat = k.abs(k.sin(t * 3.3)) * play;
    k.bg(k.dark(bg, .3), k.mix(bg, pop, .2));
    k.at(0, 0, 0, k.tall ? .95 : 1, () => {
    // arch of light tubes with bubbles
    const arch = (r, w, c) => { const p = Array.from({ length: 25 }, (_, i) => { const a = k.PI + i / 24 * k.PI; return [k.cos(a) * r * 1.25, -40 + k.sin(a) * r * .95]; }); p.unshift([-r * 1.25, k.B + 300]); p.push([r * 1.25, k.B + 300]); k.line(p, c, w, { smooth: false }); return p; };
    arch(500, 96, k.mix(deep, pop, .3)); arch(500, 78, k.mix(pop, glow, .12 + .25 * beat)); const tube = arch(500, 52, k.mix(k.mix(pop, glow, .5), pale, .25)); arch(424, 20, k.mix(cy, bg, .25 - .2 * beat));
    k.range(26, i => { const s = i % 2 ? 1 : -1, u = k.loop(t, 9 + i % 5, k.rand(i)), a = k.PI * 1.5 - s * (1 - k.max(0, u - .4) / .6) * k.PI / 2, up = u < .4; const x = up ? s * -625 : k.cos(a) * 625, y = up ? k.lerp(640, -40, u / .4) : -40 + k.sin(a) * 475; k.circle(x + 10 * k.sin(t * 2 + i), y, 5 + 6 * k.rand(i + 40), k.a(pale, .8)); });
    k.clip(c => { c.ellipse(0, -40, 505, 384, 0, k.PI, k.TAU); c.lineTo(505, 1400); c.lineTo(-505, 1400); }, () => {
      k.box(-520, -460, 1040, 1900, k.lin(0, -430, 0, 430, k.mix(bg, deep, .3), k.mix(bg2, pop, .16)));
      // rack of records seen edge-on
      const pick = 7, car = k.keys(t, [[9, -330], [14.5, -330 + pick * 56 + 0]]), out = k.seg(t, 15, 18), turn = k.seg(t, 18, 23), down = k.seg(t, 23, 26, 'in2'), back = k.seg(t, 57, 60);
      k.box(-420, -120, 840, 20, k.mix(mid, deep, .3), 6); k.range(14, i => { if (i === pick && out > 0) return; const x = -364 + i * 56, sh = i === pick ? 3 * k.sin(t * 40) * k.pulse(t, 14.6, 15.2, .1) : k.sin(t * 6.6 + i) * 2 * beat; k.box(x - 7 + sh, -300, 14, 184, k.mix(deep, '#000000', .2), 6); k.box(x - 7 + sh, -232, 14, 46, [pop, glow, cy, soft][i % 4], 3); }); k.range(15, i => k.line([[-392 + i * 56, -100], [-392 + i * 56, -170]], k.mix(soft, mid, .5), 5)); 
      // carriage
      const cx = car - 34 + 0, arm = -330 + 90 * k.seg(t, 14.5, 15) ; k.box(-460, -372, 920, 14, k.mix(soft, mid, .5), 6); const gone = k.seg(t, 26, 29), cc = cx + 0 * gone; k.box(cc - 46, -396, 92, 58, k.mix(mid, soft, .5), 10); k.circle(cc - 24, -367, 10, deep); k.circle(cc + 24, -367, 10, deep); k.circle(cc, -350, 6, t % 1 < .5 && t > 8 && t < 27 ? '#FF6B6B' : deep);
      const recY = k.lerp(k.lerp(-208, -150, out), 214, down), recX = k.lerp(cc, 0, k.E.soft(down)), rr = k.lerp(92, 292, turn), ry = k.lerp(92, 60, turn);
      const handOn = 1 - k.seg(t, 25.8, 28); const gx = k.lerp(cc, recX, handOn), gy = k.lerp(-292, recY - 46, handOn), grab = k.seg(t, 14.9, 15.3) * (1 - k.seg(t, 25.8, 26.2)), claw = s => { k.line([[gx, gy], [gx + s * k.lerp(44, 34, grab), gy + 20], [gx + s * k.lerp(30, 7, grab), gy + 48]], s < 0 ? k.mix(soft, mid, .4) : soft, 9, { smooth: false }); }; k.line([[cc, -345], [cc + (gx - cc) * .5, (gy - 345) / 2], [gx, gy]], k.mix(mid, deep, .15), 20); k.line([[cc, -345], [cc + (gx - cc) * .5, (gy - 345) / 2], [gx, gy]], k.mix(soft, mid, .2), 9); k.circle(gx, gy, 17, k.mix(soft, mid, .3)); k.circle(gx, gy, 7, deep);
      // turntable
      k.shadow(0, 268, 380, 40, deep, .7); k.oval(0, 250, 340, 70, 0, k.mix(mid, deep, .5)); k.oval(0, 238, 340, 70, 0, k.mix(soft, mid, .4)); k.oval(0, 238, 340, 70, 0, k.grain(k.a(deep, .7), 60, 200, -240, 280)); k.oval(0, 236, 300, 60, 0, k.mix(deep, pop, .3));
      const rot = k.max(0, t - 26) * 4.7, disc = (x, y) => { const w = k.lerp(8, 1, 0), rx = k.lerp(9, rr, turn) + 0 * w; if (turn < .02) { k.box(x - 7, y - 92, 14, 184, deep, 6); k.box(x - 7, y - 24, 14, 46, [pop, glow, cy, soft][pick % 4], 3); return; } k.oval(x, y + 6, rx, ry, 0, '#05060F'); k.oval(x, y, rx, ry, 0, k.mix(deep, '#000000', .25)); k.range(5, i => k.oval(x, y, rx * (.95 - i * .1), ry * (.95 - i * .1), 0, null, k.a(soft, .16), 2)); k.oval(x, y, rx * .36, ry * .36, 0, pop); k.oval(x, y, rx * .05, ry * .05, 0, pale); for (const q of [0, k.PI]) k.clip(c => c.ellipse(x, y, rx, ry, 0, 0, k.TAU), () => k.poly([[x, y], [x + k.cos(rot + q) * rx * 1.3, y + k.sin(rot + q) * ry * 1.3], [x + k.cos(rot + q + .32) * rx * 1.3, y + k.sin(rot + q + .32) * ry * 1.3]], k.a(pale, .17))); k.oval(x + k.cos(rot) * rx * .24, y + k.sin(rot) * ry * .24, rx * .05, ry * .06, 0, glow); };
      if (t > 15 || out > 0) { disc(recX, recY); if (grab > 0) k.clip([[recX - 80, recY - 90], [recX + 80, recY - 90], [recX + 80, recY + 6], [recX - 80, recY + 6]], () => { claw(-1); claw(1); }); } if (grab < .01) { claw(-1); claw(1); }
      // tone arm
      const on = k.seg(t, 27.5, 30) * (1 - k.seg(t, 54, 56)), dip = k.seg(t, 30, 30.6) * (1 - k.seg(t, 53, 54)), ax = k.lerp(338, 214 - 1.6 * k.max(0, t - 30), on), ay = k.lerp(196, 226, on) - 26 * (1 - dip) + 2 * k.sin(t * 9.4) * dip; k.box(392, 90, 60, 190, k.mix(mid, deep, .2), 16); k.circle(422, 92, 30, soft); k.line([[422, 88], [k.lerp(404, 380, on), k.lerp(112, 100, on)], [ax + 44, ay - 34]], pale, 13); k.poly([[ax + 56, ay - 44], [ax + 24, ay - 46], [ax - 10, ay - 12], [ax + 30, ay - 14]], glow); k.line([[ax + 2, ay - 14], [ax - 4, ay]], pale, 4, { smooth: false });
      // sound: the dust gets up and dances
      k.range(18, i => { const a = i / 18 * k.TAU + t * .5, h = (30 + 130 * k.rand(i)) * play * (.55 + .45 * k.sin(t * 3.3 + i)); k.circle(k.cos(a) * 250, 236 + k.sin(a) * 50 - h, 3.5 + 3 * k.rand(i + 5), k.a(i % 3 ? glow : cy, .85 * play)); });
      // the coin comes down its private slide
      const path = [[-470, -20], [-300, 50], [-396, 110], [-250, 158], [-420, 230], [-420, 330]], cu = k.seg(t, 1.5, 8, 'in2') * 5, ci = k.min(4, k.floor(cu)), cp = k.lerp(path[ci], path[ci + 1], cu - ci); for (const [a, b, c, d] of [[-480, 6, -280, 84], [-250, 116, -400, 146], [-400, 176, -240, 190], [-262, 206, -440, 262]]) { k.line([[a, b + 7], [c, d + 7]], k.mix(deep, mid, .5), 10); k.line([[a, b], [c, d]], k.mix(mid, soft, .5), 8); k.circle(a, b, 7, k.mix(soft, pale, .3)); k.circle(c, d, 7, k.mix(soft, pale, .3)); }
      if (cu < 5) k.at(cp[0] + 6, cp[1] - 6, cu * 9, 1, () => { k.circle(0, 0, 27, glow); k.circle(0, 0, 27, k.grain('#A86A1E', -6, -10, 24, 26)); k.circle(0, 0, 20, null, '#A86A1E', 3); k.text('5', 0, 2, 26, '#7A4A12', { weight: 800 }); }); const click = k.pulse(t, 8, 9, .2); k.at(-420, 296, .5 * click, 1, () => k.box(-50, -6, 100, 12, pop, 6));
    }, false);
    // display
    k.box(-160, 336, 320, 108, k.mix(deep, mid, .3), 20); k.box(-146, 350, 292, 80, deep, 12); k.digits(0, 390, 52, k.mix(glow, pop, .1), { off: k.a(mid, .16) });
    });
    k.glow(0, 60, 620, k.mix(pop, glow, .4), .16 + .22 * beat + .1 * play); k.vignette(deep, .6);
  },
};
