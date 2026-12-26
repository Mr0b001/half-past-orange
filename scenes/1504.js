export default {
  uk: 'Матрац ще ніколи не був таким потрібним',
  en: 'No mattress has ever been so needed',
  draw(g, t, k) {
    const { bg, bg2, deep, mid, soft, glow, pop, pale } = k.P, Y = 330, d = t * 150;
    k.bg(k.mix(deep, bg, .55), bg, k.mix(bg2, soft, .3));
    const strip = (sp, w, f) => { const o = d * sp, a = k.floor((k.L + o) / w) - 1, b = k.floor((k.R + o) / w) + 1; for (let i = a; i <= b; i++) f(i * w - o, k.rand(i * 1.7 + sp * 900), i); };
    strip(.12, 170, (x, r) => k.box(x, 60 - r * 260, 174, 700, k.mix(bg, mid, .35)));
    strip(.4, 430, (x, r, i) => { const c = k.mix(k.mix(mid, bg2, .25), i % 3 ? mid : '#8A3F52', .35), h = 520 + 160 * r; k.box(x, Y - h, 420, h, c); k.box(x + 330, Y - h, 90, h, k.a(deep, .16)); k.box(x - 6, Y - h - 10, 432, 18, k.dark(c, .22), 3); k.box(x, Y - 196, 420, 10, k.dark(c, .15)); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const lit = k.rand(i * 13 + a * 3 + b) > .6; k.box(x + 45 + a * 120, Y - h + 50 + b * 130, 74, 92, lit ? k.mix(glow, pop, .15) : k.mix(c, deep, .45), 6); if (b < 2) k.box(x + 40 + a * 120, Y - h + 144 + b * 130, 84, 8, k.light(c, .1), 2); } k.box(x + 40, Y - 150, 160, 150, k.mix(glow, pale, .2), 6); k.poly([[x + 24, Y - 170], [x + 216, Y - 170], [x + 236, Y - 130], [x + 4, Y - 130]], i % 2 ? pop : '#2F7F86'); k.box(x + 262, Y - 160, 90, 160, k.mix(c, deep, .6), 6); });
    k.box(k.L, Y - 14, k.W, k.B, k.mix(mid, deep, .35)); k.box(k.L, Y + 74, k.W, k.B, k.mix(mid, deep, .6)); k.box(k.L, Y + 66, k.W, 10, soft);
    strip(1, 190, x => k.line([[x, Y - 10], [x - 46, Y + 66]], k.a(deep, .3), 3)); strip(1, 620, (x, r) => { k.oval(x, Y + 40, 120 + 40 * r, 13, 0, k.a(pale, .35)); });
    k.splash(Y, k.B, { n: 34 });
    const S = k.tall ? .74 : 1; k.at(0, k.tall ? 80 : 0, 0, S, () => {
      const P = [ // dx in formation, joined at, look, height, from side
        [-330, 0, { skin: '#D9A27C', hair: '#2A1D1A', style: 'short', stache: 1, topC: '#3E6F8A', bulk: 1.2 }, 390],
        [330, 0, { skin: '#8A5A3E', hair: '#1E1A26', style: 'short', topC: '#3E6F8A', hat: 'beanie', hatC: '#C4455A' }, 400],
        [195, 8, { skin: '#F0C3A3', hair: '#B5482A', style: 'bob', top: 'dress', topC: '#8A3F52', legs: '#F0C3A3', shoe: '#23212A' }, 360],
        [-190, 17, { kid: 1, skin: '#E3B08C', hair: '#4A2A1E', style: 'mop', topC: pop, botC: '#35507A' }, 262],
        [70, 27, { skin: '#E5B79A', hair: '#EDE7DC', style: 'bun', glasses: 1, top: 'longcoat', topC: '#6B5A86', stoop: .12 }, 340],
        [-75, 38, { skin: '#C98B6B', hair: '#3A2A22', style: 'short', beard: 1, top: 'longcoat', topC: '#D8CDB4', botC: '#23212A' }, 392]];
      const hop = i => { const s = P[i][1]; return s ? k.sin(k.clamp((t - s - 3.4) / .8) * k.PI) * 14 : 0; }, bob = 5 * k.sin(d / 390 * 13.2) + [2, 3, 4, 5].reduce((a, i) => a - hop(i), 0) * .4, tilt = .02 * k.osc(t, 3.1) + .012 * k.osc(t, 1.7), sag = k.seg(t, 45, 49) * 10;
      k.shadow(0, Y + 34, 520, 26, deep, .5);
      const far = [2, 4], ordr = [2, 4, 0, 1, 5, 3];
      for (const i of ordr) { const [dx, s, look, h] = P[i], u = s ? k.seg(t, s, s + 3.6, 'out2') : 1; if (s && t < s) continue; const start = i % 2 ? -1250 : 1250, x = k.lerp(start, dx, u), rel = i % 2 || !s ? 1 : -1, y = Y + (far.includes(i) ? 14 : 34), dist = d + (x - dx), slow = u > .93 || !s, run = !slow; const p = k.person(x, y, h, { look, face: !slow && rel < 0 ? -1 : 1, pose: run ? 'run' : 'walk', dist: !slow && rel < 0 ? -(x + d * .2) : dist, wind: .35, tilt: i === 3 ? -.25 : 0, mouth: i === 1 && t > 40 ? -.5 : .5, hands: !s ? [[-.09, -.985 - (400 - h) / 700], [.15, -.985 - (400 - h) / 700]] : i === 2 && run ? [[.12, -.98], [-.05, -.96]] : undefined, amb: .22 }); if (i === 5) { const [hx, hy] = p.hands[1]; k.box(hx - 36, hy, 74, 52, '#5E3524', 7); } }
      // the dog joins last
      const du = k.seg(t, 44, 47.5, 'out2'); if (t > 44) k.beast(k.lerp(-1250, -470, du), Y + 40, 78, { look: { kind: 'dog', color: '#D9C7A6', patch: '#FFFFFF' }, pose: du < .96 ? 'run' : 'walk', dist: d + (k.lerp(-1250, -470, du) + 470), tongue: 1 });
      // the mattress
      k.at(0, Y - 392 + bob, tilt, 1, () => { const q = [[-470, -34], [-240, -42], [0, -38 + sag], [240, -42], [470, -34], [482, 0], [470, 40 + 6 * k.osc(t, .9)], [240, 28], [0, 30 + sag], [-240, 28], [-470, 40 + 6 * k.osc(t, .9, .3)], [-482, 0]]; k.blob(q, k.mix(pale, '#E9C9C9', .3)); k.clip(q, () => { for (let i = -9; i < 10; i++) k.box(i * 58 - 9, -60, 18, 130, k.a('#8AA9C4', .7)); }, true); k.blob(q, k.grain(k.a(mid, .9), 0, -14, 0, 56)); k.line([[-474, 4], [-240, 0], [0, 2 + sag], [240, 0], [474, 4]], k.a(deep, .3), 4); k.oval(0, -34 + sag, 150, 7, 0, k.a('#FFFFFF', .45)); k.splash(-44, -34, { n: 26, x0: -450, x1: 450, r: 16, alpha: .9 });
        for (const s of [-1, 1]) k.range(3, j => { const u = k.loop(t, .7, j / 3 + s * .1), v = u * u; k.oval(s * 474 - 14 * u * 3, 40 + 400 * v, 4, 10, 0, k.a(pale, .9 * (1 - u * .5))); }); });
    });
    k.rain({ n: 170, slant: .28, alpha: .45, len: 56 }); strip(1.9, 2300, x => { k.box(x, k.T, 34, k.H, deep); }); if (k.tall) { // what a phone sees above and below
      k.range(12, i => { const x = -470 + i * 84 + 6 * k.sin(t * 2.4 + i); k.box(x, 480, 34, 240 + 160 * k.rand(i + 4), k.a(i % 3 ? glow : pop, .11), 17); }); for (const [x, y, w] of [[-260, 820, 240], [230, 930, 270], [-120, 1030, 200]]) { k.oval(x, y, w, w * .19, 0, k.a(soft, .26)); k.oval(x + 30, y - 7, w * .5, w * .06, 0, k.a(glow, .18)); }
    }
    k.vignette(deep, .45);
  },
};
