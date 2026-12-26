import { STORIES, again } from './stories.js';
import { createKit, palette } from './kit.js';
import { createSound } from './sound.js';
const $ = s => document.querySelector(s), cv = $('#c'), g = cv.getContext('2d', { alpha: false });
const newCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const env = { canvas: newCanvas, Matrix: DOMMatrix, Path: Path2D }, k = createKit(env), kp = createKit(env); k.live = kp.live = true; // the minute is played, so the kit may join swapped poses
k.strips = kp.strips = /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent); // Safari and every browser on an iPhone: see strip() in the kit
const Q = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion:reduce)');
const store = { get: (n, d) => { try { return JSON.parse(localStorage.getItem('1440.' + n)) ?? d; } catch { return d; } }, set: (n, v) => { try { localStorage.setItem('1440.' + n, JSON.stringify(v)); } catch {} } };

// ---------- words
const W = {
  uk: { map: 'Уся доба', snd: ['Послухати цю хвилину', 'Вимкнути музику'], follow: 'Піти за…', hello: 'Ваш час. Одне місто. Щохвилини нова історія.', next: t => `Далі, ${t}`, fin: 'Повернутись у зараз', leave: 'Відпустити', of: (a, b) => `${a} з ${b}`, whom: 'За ким підемо?', lang: 'EN', full: 'На весь екран', close: 'Закрити', back: t => `Повернутись у ${t}`, lead: (t, n) => `Одне місто, 1440 хвилин, у кожної своя сцена. Зараз ${t}. ${n ? `Ви прожили тут ${n}.` : 'Кожну можна побачити наживо раз на добу.'}` },
  en: { map: 'The whole day', snd: ['Listen to this minute', 'Stop music'], follow: 'Follow…', hello: 'Your time. One city. Every minute a new story.', next: t => `Next, ${t}`, fin: 'Back to now', leave: 'Let go', of: (a, b) => `${a} of ${b}`, whom: 'Who shall we follow?', lang: 'УКР', full: 'Full screen', close: 'Close', back: t => `Back to ${t}`, lead: (t, n) => `One city, 1440 minutes, a scene for each. It is ${t}. ${n ? `You have lived ${n} of them here.` : 'You can see each one live once a day.'}` },
};
let lang = Q.get('lang') || store.get('lang', (navigator.language || 'uk').startsWith('uk') ? 'uk' : 'en'); if (!W[lang]) lang = 'en';

// ---------- time
const pad = n => String(n).padStart(2, '0'), hm = id => id.slice(0, 2) + ':' + id.slice(2), num = id => +id.slice(0, 2) * 60 + +id.slice(2), toId = n => { n = ((n % 1440) + 1440) % 1440; return pad(Math.floor(n / 60)) + pad(n % 60); };
let shift = 0; const at = Q.get('at'); if (at) { const [h, m, s] = at.split(':').map(Number), d = new Date(); shift = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m || 0, s || 0) - d; }
const live = () => { const d = new Date(Date.now() + shift); return { id: pad(d.getHours()) + pad(d.getMinutes()), t: d.getSeconds() + d.getMilliseconds() / 1000 }; };

// ---------- scenes
const cache = new Map(), bundle = globalThis.__SCENES;
const load = id => { let s = cache.get(id); if (s) return s; s = { ready: false }; cache.set(id, s); (bundle ? Promise.resolve({ default: bundle[id] }) : import(`./scenes/${id}.js`)).then(m => { if (!m.default) throw 0; s.def = m.default; s.ready = true; if (id === shown) words(); }).catch(() => { s.bad = true; }); if (cache.size > 60) for (const q of cache.keys()) { if (q !== shown && q !== id) { cache.delete(q); break; } } return s; };
function paint(kit, ctx, w, h, id, t) {
  const s = load(id); kit.cuts = s.def?.cuts; kit.use(id, ctx, w, h, t); ctx.save();
  if (s.ready && !s.bad) try { s.def.draw(ctx, t, kit); ctx.restore(); return; } catch (e) { console.error(id, e); s.bad = true; kit.use(id, ctx, w, h, t); }
  const P = kit.P; kit.bg(P.bg, P.bg2); if (s.bad) kit.digits(0, 0, 200, P.soft, { style: 'flip', card: P.mid }); ctx.restore();
}
const dayish = id => { const h = num(id) / 60; return h > 5.8 && h < 19.6 && !(h > 14.72 && h < 15.75); };
function scrim(kit, id) { const c = dayish(id) ? kit.mix(kit.P.pale, kit.P.bg2, .3) : kit.P.deep, G = kit.g, r = kit.tall ? kit.W * .95 : kit.H * .95, y = kit.B, x = kit.L; G.save(); G.translate(x, y); G.scale(1, kit.tall ? .62 : .5); G.fillStyle = kit.rad(0, 0, 0, r, kit.a(c, .8), [.45, kit.a(c, .5)], [1, kit.a(c, 0)]); G.fillRect(0, -r, r, r); G.restore(); }

// ---------- size
let q = 1, A, B; const fit = () => { const d = Math.min(devicePixelRatio || 1, 2) * q, w = innerWidth, h = innerHeight, m = Math.min(1, 2560 / (Math.max(w, h) * d)); cv.width = Math.round(w * d * m); cv.height = Math.round(h * d * m); A = newCanvas(cv.width, cv.height); B = newCanvas(cv.width, cv.height); snap = null; };
addEventListener('resize', () => { fit(); if (!$('#map').hidden) buildMap(); });

// ---------- main loop
let shown = '', peek = null, tale = null, fresh = !store.get('met', false), flip = -1e9, snap = null, slow = 0, limit = 30, tried = 0, hold = 4000, soon = false, last = 0, livedT = 0; const lived = new Set(store.get('lived', [])), FLIP = 980;
const here = n => { let p = place(n); if (peek && p.t >= 60 && tale) { tale.i + 1 < stops().length ? stop(tale.i + 1) : home(); return place(n); } if (peek && p.t >= 60) { peek = { id: toId(num(peek.id) + 1), t0: peek.t0 + 60000 }; if (n - peek.t0 > 60000) peek.t0 = n; p = place(n); history.replaceState(null, '', '#' + peek.id); } return p; };
const place = n => (peek ? { id: peek.id, t: (n - peek.t0) / 1000 } : live());
function flap(u) { if (u < .7) return Math.PI * (u / .7) ** 2.1; const v = (u - .7) / .3; return Math.PI * (1 - .055 * Math.sin(v * Math.PI) * (1 - v)); }
function frame(n) {
  requestAnimationFrame(frame); if (!$('#map').hidden) { mapFrame(n); last = n; return; }
  if (soon) { soon = false; fit(); }
  const dt = n - last; last = n; const p = here(n);
  if (p.id !== shown) { tried = 0; hold = Math.max(hold, n + 2500); limit = Math.max(30, limit * .98); if (q < 1 && slow < limit * .8) { q = Math.min(1, q / .8); fit(); } // fast enough again: a new minute starts sharper
    if (shown && !document.hidden && !calm.matches) { paint(k, A.getContext('2d'), A.width, A.height, shown, 59.98); snap = true; flip = n; sound.flap(); } else snap = null; shown = p.id; sound.minute(p.id, p.t < 3 && !peek, p.t); $('#now').classList.add('swap'); setTimeout(words, snap ? 430 : 0); load(tale ? stops()[tale.i + 1] || shown : toId(num(shown) + 1)); if (snap && !peek && fresh) meet(); }
  stage(p);
  const u = (n - flip) / FLIP, w = cv.width, h = cv.height, mid = Math.round(h / 2);
  if (snap && u < 1) {
    const b = B.getContext('2d'); paint(k, b, w, h, shown, p.t); scrim(k, shown); const a = flap(u), c = Math.cos(a), first = a < Math.PI / 2; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    g.drawImage(B, 0, 0, w, mid, 0, 0, w, mid); g.fillStyle = `rgba(0,0,0,${.5 * Math.max(0, c)})`; g.fillRect(0, 0, w, mid); g.drawImage(A, 0, mid, w, h - mid, 0, mid, w, h - mid); if (!first) { g.fillStyle = `rgba(0,0,0,${.4 * -c})`; g.fillRect(0, mid, w, h - mid); }
    const s = Math.abs(c); if (first) { const z = mid * s; g.drawImage(A, 0, 0, w, mid, 0, mid - z, w, z); g.fillStyle = `rgba(0,0,0,${.45 * (1 - s)})`; g.fillRect(0, mid - z, w, z); } else { const z = (h - mid) * s; g.drawImage(B, 0, mid, w, h - mid, 0, mid, w, z); g.fillStyle = `rgba(255,255,255,${.12 * (1 - s)})`; g.fillRect(0, mid, w, z); }
    g.fillStyle = `rgba(0,0,0,${.55 * Math.sin(Math.min(1, u) * Math.PI)})`; g.fillRect(0, mid - Math.max(1, h / 700), w, Math.max(2, h / 350));
  } else { snap = null; paint(k, g, w, h, shown, p.t); scrim(k, shown); if (dt < 200) { slow = slow * .95 + dt * .05; if (n > hold) { hold = n + 2500; if (tried && slow > tried * .92) { limit = slow * 1.3; tried = 0; q = Math.min(1, q / .8); soon = true; } else if (slow > limit && q > .5) { tried = slow; q *= .8; soon = true; } else { tried = 0; hold = n + 500; } } } } // slow frames: a lower resolution for 2.5 s; if that did not help (an iPhone that saves power shows 30 frames at best), back to the full one
  if (!peek && !document.hidden) { livedT = p.t > 1 && dt < 500 ? livedT + dt : 0; if (livedT > 8000 && !lived.has(shown)) { lived.add(shown); store.set('lived', [...lived]); } } else livedT = 0;
  if (n - moved > 3200) document.body.classList.add('idle');
}
const tint = id => { const P = palette(num(id) / 60 | 0, num(id) % 60), d = dayish(id), st = document.documentElement.style; st.setProperty('--ink', d ? P.deep : P.pale); st.setProperty('--paper', d ? P.pale : P.deep); st.setProperty('--deep', P.deep); $('meta[name=theme-color]').content = P.bg; };

// ---------- following somebody through the day
const stops = () => STORIES[tale.key].stops;
const stop = i => { tale.i = i; const id = stops()[i]; peek = { id, t0: performance.now() }; history.replaceState(null, '', `#${tale.key}/${id}`); $('#follow').hidden = true; if (!$('#map').hidden) toggleMap(false); else words(); };
const follow = (key, id) => { tale = { key, i: 0 }; stop(Math.max(0, STORIES[key].stops.indexOf(id))); };
const meet = () => { fresh = false; store.set('met', true); setTimeout(() => document.body.classList.remove('fresh'), 1200); }; // they have seen one minute turn into the next: no more explaining
let hinted = '';
function stage(p) { // the thin line of the minute, and a quiet word about who comes back
  if (fresh || tale) $('#run').style.transform = `scaleX(${Math.min(1, p.t / 60)})`;
  const a = !peek && p.t > 12 ? again(p.id) : null, key = a ? a.key + a.at + lang : ''; if (key === hinted) return; hinted = key;
  $('#hint').classList.toggle('on', !!a); $('#hint').tabIndex = a ? 0 : -1; if (a) { $('#hint').textContent = `${STORIES[a.key][lang][2]} ${hm(a.at)}`; $('#hint').onclick = () => follow(a.key, a.at); }
}
const portrait = (c, id, t) => { const s = load(id), draw = () => paint(kp, c.getContext('2d'), c.width, c.height, id, t); draw(); if (!s.ready) { const w = setInterval(() => { if (s.ready || s.bad || !c.isConnected) { clearInterval(w); draw(); } }, 60); } }; // drawn live, so it is sharp on every screen
function cards() {
  const L = W[lang]; $('#whom').textContent = L.whom; const box = $('#cards'); box.innerHTML = '';
  for (const key in STORIES) { const s = STORIES[key], b = document.createElement('button'), pic = document.createElement('canvas'), name = document.createElement('b'), line = document.createElement('span'); pic.width = 720; pic.height = 405; portrait(pic, s.face, s.at); name.textContent = s[lang][0]; line.textContent = s[lang][1]; b.append(pic, name, line); b.onclick = () => follow(key); box.append(b); }
}
const choose = (on = $('#follow').hidden) => { $('#follow').hidden = !on; document.body.classList.toggle('choosing', on); if (on) { cards(); $('#cards button').focus({ preventScroll: true }); } };
function words() {
  const s = cache.get(shown), L = W[lang];
  tint(shown); const title = s?.def?.[lang] || ''; $('#time').textContent = hm(shown); $('#title').textContent = title; $('#now').classList.remove('swap'); cv.setAttribute('aria-label', `${hm(shown)}. ${title}`); document.title = `${hm(shown)} ${title ? '· ' + title : ''}`;
  document.documentElement.lang = lang; $('#mapb').textContent = L.map; $('#snd').textContent = L.snd[+sound.on]; $('#snd').setAttribute('aria-pressed', sound.on); $('#lang').textContent = L.lang; $('#full').textContent = L.full; $('#full').hidden = !document.documentElement.requestFullscreen; $('#close').textContent = L.close; $('#followb').textContent = L.follow; $('#hello').textContent = L.hello; document.body.classList.toggle('tale', !!tale); document.body.classList.toggle('choosing', !$('#follow').hidden);
  $('#next').hidden = $('#leave').hidden = $('#who').hidden = !tale; if (tale) { const n = stops().length, more = stops()[tale.i + 1]; $('#who').textContent = `${STORIES[tale.key][lang][0]} · ${L.of(tale.i + 1, n)}`; $('#next').textContent = more ? L.next(hm(more)) : L.fin; $('#leave').textContent = L.leave; $('#leave').hidden = !more; }
  $('#back').hidden = !peek || !!tale; if (peek) $('#back').textContent = L.back(hm(live().id));
}
const go = id => { tale = null; $('#follow').hidden = true; peek = { id, t0: performance.now() }; history.replaceState(null, '', '#' + id); if (!$('#map').hidden) toggleMap(false); else words(); };
const home = () => { tale = null; peek = null; history.replaceState(null, '', location.pathname + location.search); words(); };

// ---------- the whole day at once
const sprites = [], rows = $('#rows'), tw = 160, th = 90; let hover = null, cols = 60;
function buildMap() {
  cols = innerWidth > innerHeight ? 60 : 10; $('#lead').textContent = W[lang].lead(hm(live().id), lived.size); if (!rows.children.length) for (let h = 0; h < 24; h++) { const e = document.createElement('div'); e.className = 'hr'; e.innerHTML = `<b>${pad(h)}</b><canvas></canvas>`; rows.append(e); const c = e.lastChild; c.onpointermove = ev => { if (ev.pointerType === 'mouse') { const m = cell(c, ev); hover = { id: pad(h) + pad(m), x: ev.clientX, y: ev.clientY, t0: hover?.id === pad(h) + pad(m) ? hover.t0 : performance.now() }; } }; c.onpointerleave = () => { hover = null; $('#peek').hidden = true; }; c.onclick = ev => go(pad(h) + pad(cell(c, ev))); }
  for (let h = 0; h < 24; h++) { const im = sprites[h] ||= Object.assign(new Image(), { src: globalThis.__THUMBS?.[h] || `thumbs/${pad(h)}.webp` }); im.complete && im.naturalWidth ? row(h) : (im.onload = () => row(h)); row(h); }
  if (cols === 10) rows.children[+live().id.slice(0, 2)].scrollIntoView({ block: 'center' });
}
const cell = (c, ev) => { const r = c.getBoundingClientRect(), n = 60 / cols; return Math.min(59, Math.floor((ev.clientY - r.top) / r.height * n) * cols + Math.floor((ev.clientX - r.left) / r.width * cols)); };
function row(h) {
  const c = rows.children[h].lastChild, r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!r.width) return; c.width = r.width * d; c.height = r.height * d; const x = c.getContext('2d'), n = 60 / cols, cw = c.width / cols, ch = c.height / n, im = sprites[h], now = live().id; x.imageSmoothingQuality = 'high';
  for (let m = 0; m < 60; m++) { const X = (m % cols) * cw, Y = Math.floor(m / cols) * ch, id = pad(h) + pad(m); if (im.naturalWidth) { const a = cw / ch, sw = Math.min(tw, th * a), sh = Math.min(th, tw / a); x.drawImage(im, (m % 10) * tw + (tw - sw) / 2, Math.floor(m / 10) * th + (th - sh) / 2, sw, sh, X, Y, cw + .6, ch + .6); } else { x.fillStyle = palette(h, m).bg; x.fillRect(X, Y, cw + 1, ch + 1); } if (lived.has(id)) { x.fillStyle = '#fff'; x.fillRect(X + cw * .2, Y + ch - 3 * d, cw * .6, 1.5 * d); } if (id === now) { x.lineWidth = 2.5 * d; x.strokeStyle = '#fff'; x.strokeRect(X + d, Y + d, cw - 2 * d, ch - 2 * d); } }
}
const pc = $('#peek canvas'), px = pc.getContext('2d'), cap = $('#peek figcaption');
function mapFrame(n) { if (!hover) return; const f = $('#peek'), s = load(hover.id); f.hidden = false; f.style.left = Math.min(innerWidth - 336, Math.max(12, hover.x - 160)) + 'px'; f.style.top = (hover.y > innerHeight / 2 ? hover.y - 270 : hover.y + 28) + 'px'; paint(kp, px, 640, 360, hover.id, (12 + (n - hover.t0) / 1000) % 60); cap.innerHTML = ''; const b = document.createElement('b'); b.textContent = hm(hover.id); cap.append(b, s.def?.[lang] || ''); }
function toggleMap(on = $('#map').hidden) { $('#map').hidden = !on; hover = null; $('#peek').hidden = true; if (on) buildMap(); else words(); }

// ---------- input
const sound = createSound(); let moved = performance.now(); const wake = () => { moved = performance.now(); document.body.classList.remove('idle'); };
for (const e of ['pointermove', 'pointerdown', 'keydown', 'focusin']) addEventListener(e, wake, { passive: true });
$('#mapb').onclick = () => toggleMap(true); $('#close').onclick = () => toggleMap(false); $('#back').onclick = home; $('#leave').onclick = home; $('#next').onclick = () => (tale.i + 1 < stops().length ? stop(tale.i + 1) : home()); $('#followb').onclick = () => choose(); $('#follow').onclick = e => { if (e.target === $('#follow')) choose(false); }; $('#lang').onclick = () => { lang = lang === 'uk' ? 'en' : 'uk'; store.set('lang', lang); words(); };
const music = async () => { await sound.toggle(shown, place(performance.now()).t); store.set('music', sound.on); document.body.classList.remove('silent'); words(); awake(); }; $('#snd').onclick = music; const full = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()).catch?.(() => {}); $('#full').onclick = full;
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const c = e.code; if (c === 'Escape' && !$('#follow').hidden) choose(false); else if (tale && c === 'ArrowRight') $('#next').click(); else if (tale && c === 'ArrowLeft') stop(Math.max(0, tale.i - 1)); else if (c === 'KeyP') choose(); else if (c === 'ArrowRight') go(toId(num(shown) + 1)); else if (c === 'ArrowLeft') go(toId(num(shown) - 1)); else if (c === 'ArrowDown') go(toId(num(shown) + 60)); else if (c === 'ArrowUp') go(toId(num(shown) - 60)); else if (c === 'Escape') $('#map').hidden ? home() : toggleMap(false); else if (c === 'KeyM') toggleMap(); else if (c === 'KeyF') full(); else if (c === 'KeyS') $('#snd').click(); else if (c === 'KeyL') $('#lang').click(); else return; e.preventDefault(); });
if (store.get('music', null) === null) document.body.classList.add('silent'); // the music button stays visible until it is used once
if (store.get('music')) { const first = e => { removeEventListener('pointerdown', first); removeEventListener('keydown', first); if (!sound.on && !e.target.closest?.('#snd') && e.code !== 'KeyS') music(); }; addEventListener('pointerdown', first); addEventListener('keydown', first); } // browsers allow sound only after the first touch
setInterval(() => { if (!document.hidden || !sound.on) return; const p = here(performance.now()); if (p.id !== shown) { shown = p.id; snap = null; sound.minute(p.id, p.t < 3 && !peek, p.t); load(shown); words(); } }, 400); // a hidden tab keeps playing through the day
const wakeSound = () => { if (!document.hidden) sound.wake(() => place(performance.now())); }; document.addEventListener('visibilitychange', wakeSound); addEventListener('pointerdown', wakeSound); addEventListener('pageshow', wakeSound);
let lock = null; const awake = async () => { const want = !document.hidden && (document.fullscreenElement || (sound.on && matchMedia('(pointer: coarse)').matches)); try { if (want && (!lock || lock.released)) lock = await navigator.wakeLock?.request('screen'); else if (!want && lock) { lock.release(); lock = null; } } catch {} }; // the screen stays on in full screen, and on a phone while the music plays
for (const e of ['fullscreenchange', 'visibilitychange']) document.addEventListener(e, awake); if (!document.documentElement.requestFullscreen) $('#full').hidden = true; // iPhone has no full screen for pages
const fromHash = () => { const w = /^#(\w+)(?:\/(\d{4}))?$/.exec(location.hash); if (w && Object.hasOwn(STORIES, w[1])) return follow(w[1], w[2]); const h = location.hash.slice(1).replace(':', ''); if (/^([01]\d|2[0-3])[0-5]\d$/.test(h) && h !== peek?.id) go(h); }; addEventListener('hashchange', fromHash);

fit(); document.body.classList.toggle('fresh', fresh); fromHash(); const first = place(performance.now()).id; load(first); tint(first); setTimeout(() => document.body.classList.add('ready'), 60);
Promise.race([Promise.all(['500 40px Vollkorn', 'italic 400 20px Vollkorn', '600 20px "Sofia Sans Condensed"', '700 20px "Sofia Sans Condensed"'].map(f => document.fonts.load(f, '0Аа'))), new Promise(r => setTimeout(r, 2500))]).then(() => requestAnimationFrame(frame));
globalThis.__1440 = { go, home, toggleMap, sound, state: () => ({ shown, peek, q, slow, w: cv.width, h: cv.height }) };
