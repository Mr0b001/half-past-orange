export default {
  uk: 'На вивороті в неї зовсім інше життя',
  en: 'On the reverse side she leads a different life',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P; const hand = (x, y, s, rot, o = {}) => { const [u, v] = o.at || [.64, .01], f = o.flip ? -1 : 1, X = x - s * (u * k.cos(rot) - v * f * k.sin(rot)), Y = y - s * (u * k.sin(rot) + v * f * k.cos(rot)); k.at(X, Y, rot, [1, f], () => { const C = o.sleeve || o.skin || '#D9A27C', P = [[-1900, 0], [-s * 1.5, 0]], W = s * (o.sleeve ? .54 : .34); k.tube(P, W, C); k.tube(P, W, k.grain(k.a(k.dark(C, .34), .8), 0, -s * .02, 0, s * .32)); }); k.hand(X, Y, s, { curl: [.8, .8, .3, .2, .1], rot, ...o }); return [X, Y]; }; k.bg(k.mix(soft, bg, .6)); k.range(9, i => k.line([[-1200 + i * 300, k.T], [-1160 + i * 300, k.B]], k.a(mid, .18), 5)); // table
    const cols = [pop, mid, '#D9A227', '#4F9A92', '#B65B7A']; k.range(7, i => { const a = -.4 + i * .35, x = [-700, -640, 660, 720, -560, 610, 700][i], y = [-300, 60, -330, -120, -420, 330, 150][i]; k.at(x, y, a, 1, () => { k.oval(8, 10, 52, 30, 0, k.a(deep, .15)); k.box(-46, -26, 92, 52, cols[i % 5], 12); k.box(-60, -30, 18, 60, pale, 5); k.box(42, -30, 18, 60, pale, 5); k.range(5, j => k.line([[-32 + j * 16, -24], [-26 + j * 16, 24]], k.a(deep, .22), 3)); }); });
    const fl = k.keys(t, [[34, 0], [37, 1], [52, 1], [55, 0]]), c = k.cos(fl * k.PI), rev = c < 0, sx = k.abs(c) < .03 ? .03 : k.abs(c), lift = 1 + .08 * k.sin(fl * k.PI), prog = k.clamp((t - 2) / 31);
    const pull = k.sin(fl * k.PI), HS = 290, HX = k.lerp(-338, -196, pull), HY = 424, HO = { sleeve: '#B65B7A', skin: '#6F4631', curl: [.42, .3, .34, .4, .46] };
    k.oval(24, 34, 372 * sx, 366, 0, k.a(deep, .18)); k.at(0, 0, .02 * k.osc(t, 7), [sx * lift, lift], () => {
      const flap = [[-430, -350], [-150, -430], [200, -400], [450, -330], [420, 60], [460, 380], [90, 420], [-300, 440], [-460, 300], [-410, 0]]; k.blob(flap, k.mix(pale, soft, .3)); k.blob(flap, k.grain(k.a(mid, .4), 0, 0, 360, 420)); k.circle(0, 0, 340, pale); g.fillStyle = k.speck(k.a(mid, .16), .1); g.beginPath(); g.arc(0, 0, 340, 0, k.TAU); g.fill();
      const body = x => 118 * k.sin(k.clamp((x + 215) / 380) * k.PI) ** .7; // half height of the fish at x
      if (!rev) { // tidy front
        k.line([[-270, 190], [-180, 170], [-90, 190], [0, 170], [90, 190], [180, 170], [270, 190]], k.a(mid, .35), 4, { dash: [10, 9] });
        const n = 84; k.range(n, i => { const u = i / n; if (u > prog) return; const x = -205 + u * 420; if (x < 162) { const h = body(x); if (h > 4) k.line([[x, -h], [x + 12, h]], cols[k.floor((x + 215) / 54) % 5 === 1 ? 2 : k.floor((x + 215) / 54) % 5 === 3 ? 3 : 0], 6.4); } else { const h = (x - 150) * 1.35; k.line([[x, -h], [x + 2, h]], mid, 6); } }); if (prog > .16) { k.circle(-130, -18, 17, pale); k.circle(-134, -18, 9, deep); } if (prog > .3) k.line([[-90, -58], [-66, 0], [-90, 56]], deep, 5);
        k.range(3, i => { const b = k.seg(t, 28 + i * 1.6, 29.5 + i * 1.6); k.circle(-240 - i * 14, -70 - i * 52, (13 - i * 2) * b, null, mid, 5); });
      } else { // the party on the back
        k.at(0, 0, 0, [-1, 1], () => { const dance = t * 2.2; k.range(46, i => { const x = -200 + i * 9, h = body(k.min(x, 158)) + 14, a = k.rand(i) - .5; k.line([[x + a * 60, -h * (.6 + .6 * k.rand(i + 9))], [x + 30 * k.sin(i * 2 + dance), 20 * k.sin(i)], [x - a * 90, h * (.6 + .6 * k.rand(i + 19))]], k.a(cols[i % 5], .95), 6); });
          k.range(17, i => { const a = i * 2.4, r = 90 + 150 * k.rand(i + 70), x = k.cos(a) * r - 20, y = k.sin(a) * r * .85, w = 16 * k.sin(dance + i); k.line([[x, y], [x + 40 + w, y - 46], [x + 74, y - 6 + w], [x + 36, y + 24 - w], [x + 90 + w, y + 56]], cols[(i * 3) % 5], 6); k.circle(x, y, 10, cols[(i * 3) % 5]); });
          k.circle(-130, -18, 30 + 3 * k.sin(dance * 2), pale, cols[2], 7); k.circle(-138, -20 + 5 * k.sin(dance), 12, deep); k.line([[-196, 44], [-160, 72 + 6 * k.sin(dance * 2)], [-104, 48]], deep, 8); k.poly([[-150, -112], [-96, -108], [-112, -196 + 6 * k.sin(dance * 2)]], cols[4]); k.circle(-112, -198 + 6 * k.sin(dance * 2), 13, cols[2]); });
      }
      }); k.hand(HX, HY, HS, { ...HO, rot: -1.1, flip: true }); k.at(0, 0, .02 * k.osc(t, 7), [sx * lift, lift], () => {
      k.circle(0, 0, 340, null, '#C99A5E', 34); k.circle(0, 0, 340, null, k.grain('#8A5A32', -80, -80, 330, 330), 34); k.circle(0, 0, 326, null, k.a('#7A4A2A', .5), 4); k.box(-30, -392, 60, 34, '#D9A227', 8); k.circle(0, -404, 15, k.dark('#D9A227', .2));
    });
    // needle hand; the other one keeps the hoop and turns it
    const sew = t > 2 && t < 33, ph = k.loop(t, 1.24), up = k.sin(ph * k.PI) * k.pulse(t, 1.9, 33.2, .5), out = k.seg(t, 33, 35), nx = -205 + prog * 420, px = nx + 30 + 120 * up + out * 700, py = -40 + k.cos(t / 1.24 * k.PI) * 40 - 90 * up + 200 * out;
    const tail = k.seg(t, 32.6, 34), t0 = [k.lerp(nx, px, tail), k.lerp(0, py, tail)]; void sew; if (tail < 1) k.line([t0, [(t0[0] + px) / 2 + 40 * (1 - tail), k.lerp(70 - 60 * up, py, tail)], [px, py]], cols[k.clamp(k.floor(prog * 5), 0, 4)], 4);
    if (out < 1) { k.line([[px - 34, py - 16], [px + 40, py + 20]], k.mix(mid, pale, .4), 7); hand(px + 34, py + 18, 260, -2.55, { skin: '#6F4631', sleeve: '#B65B7A' }); }
    k.at(HX, HY, -1.1, [1, -1], () => k.clip([[.3 * HS, -.17 * HS], [.3 * HS, -.8 * HS], [1.3 * HS, -.8 * HS], [1.3 * HS, -.17 * HS]], () => k.hand(0, 0, HS, HO))); // the thumb stays on top of the hoop
  },
};
