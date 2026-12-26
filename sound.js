// Music: a small orchestra of real recorded instruments with a score for every minute (orchestra/player.js). Around it only the tower bell on the hour and the flap of the clock: nothing plays under the music.
export function createSound() {
  const S = { on: false }, { max, min, exp, abs, random } = Math; let ac, out, wet, band, noise, tick, turn = 0, orch, cur = '0000', since = 0;
  const env = (g, t, peak, a, d) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  const tone = (f, t, peak, a, d, pan = 0) => { const o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner(); o.frequency.value = f; p.pan.value = pan; env(g, t, peak, a, d); o.connect(g).connect(p).connect(wet); o.start(t); o.stop(t + a + d + .05); return o; };
  const burst = (t, peak, d, type, f, q = .8, a = .002) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; env(g, t, peak, a, d); s.connect(b).connect(g).connect(out); s.start(t, random() * 3); s.stop(t + a + d + .05); return b; };
  function init() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} // an iPhone in silent mode still plays
    ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' }); S.ctx = ac; const R = ac.sampleRate, G = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }, master = G(0), comp = ac.createDynamicsCompressor(); S.master = master; band = G(1, master); comp.threshold.value = -12; comp.knee.value = 14; comp.ratio.value = 3.5; comp.attack.value = .008; comp.release.value = .22; out = G(1, comp); const lim = ac.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .08; S.end = lim; comp.connect(master).connect(lim).connect(ac.destination);
    noise = ac.createBuffer(1, R * 4, R); const d = noise.getChannelData(0); let a = 0, b = 0, c = 0; for (let i = 0; i < d.length; i++) { const w = random() * 2 - 1; a = .997 * a + w * .03; b = .963 * b + w * .08; c = .57 * c + w * .3; d[i] = (a * 3 + b * 1.4 + c * .5 + w * .1) * .42; } for (let i = 0, n = R * .2; i < n; i++) d[i] = d[i] * (i / n) + d[d.length - n + i | 0] * (1 - i / n);
    const ir = ac.createBuffer(2, R * 2.8, R); for (const ch of [0, 1]) { const q = ir.getChannelData(ch); let y = 0; for (let i = 0; i < q.length; i++) { const u = i / q.length, k = .62 * (1 - u) ** 1.6 + .05; y += k * (random() * 2 - 1 - y); q[i] = i < R * .012 ? 0 : y * exp(-6.2 * u) * .9; } } const cv = ac.createConvolver(); cv.buffer = ir; const back = G(.9, out); cv.connect(back); wet = G(1); wet.connect(G(.75, out)); wet.connect(G(.5, cv));
  }

  // ---------- music: the orchestra loads this minute and the next one; its notes sit on the audio clock
  const nextId = id => { const n = (+id.slice(0, 2) * 60 + +id.slice(2) + 1) % 1440; return String(Math.floor(n / 60)).padStart(2, '0') + String(n % 60).padStart(2, '0'); };
  const players = () => orch ||= import('./orchestra/player.js').then(async m => { const o = m.createOrchestra(ac, { out: band, read: globalThis.__ORCH?.read }); await o.ready; return o; }).catch(e => { orch = null; S.error = String(e); });
  async function begin(id, t, cut) { // t = second of the minute in which we join
    const n = ++turn, zero = ac.currentTime - t, o = await players(); if (!o || n !== turn || !S.on) return; S.orch = o; if (cut) o.stop(.35);
    const g = band.gain, now = ac.currentTime; g.cancelScheduledValues(now); g.setTargetAtTime(1, now, .1); if (t < 3 && id.endsWith('00') && !PEAL[id] && !cut) { const b = (+id.slice(0, 2) % 12 || 12) * 2.1; g.setTargetAtTime(.45, now, .2); g.setTargetAtTime(1, now + b, 1); } // the tower bell speaks first
    try { if (o.has(id)) { await o.load(id); if (n !== turn || !S.on) return; const at = ac.currentTime - zero; if (at < 58) o.play(id, max(0, at)); } const next = nextId(id); if (o.has(next)) await o.load(next); } catch (e) { S.error = String(e); }
  }

  // ---------- the tower bell
  let peal = []; // the strokes still to come; whoever turns to another minute leaves them behind
  const PEAL = { 1100: [3, 6.4, 9.8, 13.2, 20, 23.4, 30.2, 33.6, 37, 46, 48.6] }; // at eleven the picture draws the strokes itself: the wind takes the fifth and the eighth and brings them back over the water at the end
  const BELL = [1, 10, 6, 3, 11, 8, 4, 1, 9, 6, 2, 11, 7, 4, 0, 9, 5, 2, 10, 7, 3, 0, 8, 5]; // the day goes once round the circle of fifths; the bell strikes the home note of the hour, major on even hours, minor on odd ones
  function bell(t, hour) { const f = 440 * 2 ** ((BELL[hour] + 48 - 69) / 12); for (const [r, v, d] of [[.5, .13, 7], [1, .17, 5.5], [hour % 2 ? 1.19 : 1.255, .08, 4], [1.5, .06, 3], [2, .08, 2.6], [2.74, .04, 1.4], [3.76, .025, .8]]) tone(f * r, t, v, .004, d); burst(t, .05, .05, 'bandpass', 1900, 1.2); }
  function loop() {
    if (!S.on) return; const now = ac.currentTime; while (peal.length && peal[0] < now + 1.3) bell(max(now, peal.shift()), +cur.slice(0, 2));
  }
  S.minute = (id, fresh, t = 0) => { const now = ac?.currentTime ?? 0, flow = nextId(cur) === id && t < 3 && now - since > 57; cur = id; since = now - t; if (!S.on) return; // the last notes ring into the next minute, unless somebody skipped to it
    begin(id, t, !flow); peal = fresh && id.endsWith('00') ? Array.from({ length: +id.slice(0, 2) % 12 || 12 }, (_, j) => ac.currentTime + (PEAL[id] ? PEAL[id][j] - t : 1.2 + j * 2.1)) : []; };
  S.flap = () => { if (!S.on) return; const t = ac.currentTime + .01; burst(t, .05, .05, 'bandpass', 2600, .9); burst(t + .66, .12, .06, 'bandpass', 1500, .8); burst(t + .665, .16, .09, 'lowpass', 260, .7); burst(t + .86, .04, .04, 'bandpass', 1700, .9); };
  S.toggle = async (id, t = 0) => { if (!ac) init(); S.on = !S.on; peal = []; if (S.on) { cur = id || cur; await ac.resume(); since = ac.currentTime - t; begin(cur, t, true); S.master.gain.cancelScheduledValues(ac.currentTime); S.master.gain.setTargetAtTime(1, ac.currentTime, .25); tick ||= setInterval(loop, 90); } else { S.master.gain.cancelScheduledValues(ac.currentTime); S.master.gain.setTargetAtTime(0, ac.currentTime, .15); turn++; setTimeout(() => { if (!S.on) { S.orch?.stop(0); ac.suspend(); } }, 900); } };
  let waking = false; S.wake = async place => { // a phone call or a locked iPhone stops the audio clock; afterwards the music joins the picture again. place() tells the minute and the second
    if (!S.on || !ac || waking || ac.state === 'running') return; waking = true; try { await ac.resume(); } catch {} waking = false; if (!S.on || ac.state !== 'running') return;
    const p = place(); cur = p.id; since = ac.currentTime - p.t; begin(p.id, p.t, true); };
  S.info = () => ({ id: cur, on: S.on, time: ac?.currentTime, error: S.error, ...S.orch?.info() });
  return S;
}
