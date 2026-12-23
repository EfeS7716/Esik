// EŞİK motoru: sahne, dokunma, envanter, kayıt, katmanlar. Bölüme özgü her şey js/chapter1.js içindedir.
import { createGfx, IW, IH } from './gfx.js';
import { createAudio } from './audio.js';
import { ASSETS } from './assets.js';
import { chapter as ch1 } from './chapter1.js';
import { chapter as ch2 } from './chapter2.js';
import { chapter as ch3 } from './chapter3.js';
import { chapter as ch4 } from './chapter4.js';
import { chapter as ch5 } from './chapter5.js';
import { chapter as ch6 } from './chapter6.js';
const CH = { 1: ch1, 2: ch2, 3: ch3, 4: ch4, 5: ch5, 6: ch6 }; let chapter = ch1;
const $ = s => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const wait = ms => new Promise(r => setTimeout(r, ms * (window.__fast || 1))), clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const KEY = 'esik.kayit.1', OPT = 'esik.ayar.1', KARNE = n => 'esik.karne.' + n;
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* gizli pencere: kayıt yalnız bu oturumda */ } }, del(k) { try { localStorage.removeItem(k); } catch { /* yok */ } } };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const stage = $('#stage'), glc = $('#gl'), fxc = $('#fx'), fx = fxc.getContext('2d'), cap = $('#cap'), ov = $('#ov'), inv = $('#inv');
const gfx = createGfx(glc), snd = createAudio();
const opt = Object.assign({ ses: true, titresim: true }, store.get(OPT)); snd.setOn(opt.ses);
const ICON = { x: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>' };

const G = window.__esik = {
  S: null, view: null, V: null, snd, opt, lock: 0, sel: null, W: 0, H: 0, rot: false, ptr: { x: .5, y: .45, down: false }, A: ASSETS, gfx, wait, el, store,
  R: (v, k) => { const r = ASSETS.rect[v][k]; return [r[0] * IW, r[1] * IH, r[2] * IW, r[3] * IH]; },
  // --- durum
  f(k, v) { if (v === undefined) return G.S.f[k]; G.S.f[k] = v; G.save(); },
  save() { if (G.S && !G.S.over) store.set(KEY, G.S); },
  // --- söz
  async say(lines, o = {}) {
    lines = [].concat(lines); const my = ++G.sayId; if (!o.keep) G.voice?.stop();
    for (const t of lines) { cap.className = o.cls || ''; cap.textContent = t; void cap.offsetWidth; cap.classList.add('on'); G.skip = false; const T = o.ms || clamp(1100 + t.length * 52, 1700, 7000); let e = 0; while (e < T && !G.skip) { await wait(60); e += 60; if (my !== G.sayId) return; } if (o.hold) return; }
    if (my === G.sayId) cap.classList.remove('on');
  },
  hush() { G.sayId++; cap.classList.remove('on'); },
  // konuşma: [ses dosyası, [[saniye, altyazı], ...]]
  async speak(file, subs, o = {}) { G.voice?.stop(); const my = ++G.sayId; const v = await snd.play(file, { bus: 'voice', vol: o.vol ?? 1, at: o.at || null }); G.voice = v; if (my !== G.sayId) return false; const dur = v ? v.dur : subs.at(-1)[0] + 3.4; let e = 0, i = 0; while (e < dur) { if (i < subs.length && e >= subs[i][0]) { cap.className = 'on ' + (o.cls || 'voice'); cap.textContent = subs[i][1]; i++; } await wait(80); e += .08; if (my !== G.sayId) { v?.stop(); return false; } } cap.classList.remove('on'); return true; },
  sayId: 0,
  // --- eşya
  items: () => chapter.inv ? chapter.inv(G.S) : G.S.era === 'past' ? G.S.pinv : G.S.side === 'B' ? G.S.binv : G.S.inv,
  has: i => G.items().includes(i),
  give(i, quiet) { const L = G.items(); if (L.includes(i)) return; L.push(i); G.save(); drawInv(i); if (!quiet) snd.play('pickup'); buzz(12); },
  drop(...ids) { for (const i of ids) { const L = G.items(), k = L.indexOf(i); if (k >= 0) L.splice(k, 1); if (G.sel === i) G.sel = null; } G.save(); drawInv(); },
  note(id, t) { if (G.S.notes.some(n => n[0] === id)) return; G.S.notes.push([id, t]); G.save(); $('#bBook').classList.add('new'); },
  trace(id) { if (G.S.iz.includes(id)) return; G.S.iz.push(id); G.save(); snd.play('secret'); buzz(20); $('#bBook').classList.add('new'); G.refresh(); G.say(`Kapı biçiminde küçük bir çizik. Bunu ben yapmışım gibi. (İz ${G.S.iz.length}/7)`); },
  buzz(n) { buzz(n); },
  // --- görüntü
  async go(id, o = {}) {
    G.lock++; try {
      const V = chapter.views[id]; await prep(V.img(G.S), V, G.S); if (G.V?.leave) G.V.leave(G); G.deselect(); if (!o.keepSay) G.hush();
      if (!o.cut) gfx.s.t = 1, gfx.grab(); G.view = id; G.V = V; G.S.view = V.save || id; G.hover = null; if (V.room !== undefined || V.face) snd.face(V.face, V.room || 'oda');
      apply(); layout(); G.refresh(true); hud(); if (V.enter) V.enter(G);
      if (!o.cut) { gfx.s.slide = calm ? 0 : o.slide || 0; gfx.s.pz = calm ? 0 : o.zoom || 0; G.anim(o.ms || (o.slide ? 520 : 440), k => { gfx.s.t = k; gfx.s.zoom = calm ? 0 : -(o.zoom || 0) * .35 * (1 - k) * (1 - k); }); await wait(o.ms || 300); } else gfx.s.t = 1;
      G.save(); chapter.onView?.(G);
    } finally { G.lock--; }
  },
  refresh(all) { compose(all); },
  touchRegion(r) { region(r); },
  anim(ms, fn, ez = k => 1 - (1 - k) ** 3) { return new Promise(r => { const t0 = performance.now(); ms *= window.__fast || 1; (function s(n) { const k = clamp((n - t0) / ms, 0, 1); fn(ez(k), k); if (k < 1) requestAnimationFrame(s); else r(); })(performance.now()); }); },
  light() { apply(); },
  async flicker(seq, ms = 70) { const m = gfx.s.mix; for (const v of seq) { gfx.s.mix = v; await wait(ms + Math.random() * ms); } gfx.s.mix = m; apply(); },
  // ekran (0..1) ve görüntü pikseli dönüşümleri
  toImg(x, y) { const c = gfx.crop; let u = c[0] + ((x - .5) * .98 + .5) * c[2], v = c[1] + ((y - .5) * .98 + .5) * c[3]; if (gfx.s.flip) u = 1 - u; return [u * IW, v * IH]; },
  toScr(px, py) { const c = gfx.crop; let u = px / IW; if (gfx.s.flip) u = 1 - u; return [(((u - c[0]) / c[2]) - .5) / .98 + .5, (((py / IH - c[1]) / c[3]) - .5) / .98 + .5]; },
  pxs: () => G.W / (gfx.crop[2] * IW) / .98,
  deselect() { if (G.sel) { G.sel = null; drawInv(); } },
  hud, overlay, closeOv, ask, doc, sheet, drawInv, compose
};
const buzz = n => { if (opt.titresim) try { navigator.vibrate?.(n); } catch { /* desteklenmiyor */ } };

// ---------- görseller
const blobs = {}, dec = new Map();
async function fetchImg(n) { if (blobs[n]) return blobs[n]; return blobs[n] = fetch(`img/${n}.webp`).then(r => { if (!r.ok) throw new Error(n); return r.blob(); }).catch(e => { delete blobs[n]; throw e; }); }
async function image(n) { if (dec.has(n)) { const i = dec.get(n); dec.delete(n); dec.set(n, i); return i; } const b = await fetchImg(n), i = new Image(), u = URL.createObjectURL(b); i.src = u; await i.decode().catch(() => new Promise((ok, no) => { i.onload = ok; i.onerror = no; })); dec.set(n, i); if (dec.size > 14) { const k = dec.keys().next().value; URL.revokeObjectURL(dec.get(k).src); dec.delete(k); } return i; }
let cur = {};
async function prep(im, V, S) {
  const need = [im.lit, im.dark, im.z && im.z + '_z'].filter(Boolean), P = (V.patches ? V.patches(S) : []).flatMap(p => im.sfx.map(s => `${p}_${s}`)).filter(n => ASSETS.files.includes(n));
  let slow = setTimeout(() => stage.classList.add('busy'), 500); try { const a = await Promise.all([...need, ...P].map(image)); cur = { im, V, pic: Object.fromEntries([...need, ...P].map((n, i) => [n, a[i]])) }; } finally { clearTimeout(slow); stage.classList.remove('busy'); }
}
const cvs = { L: document.createElement('canvas'), D: document.createElement('canvas') }; for (const k in cvs) { cvs[k].width = IW; cvs[k].height = IH; } const cx = { L: cvs.L.getContext('2d'), D: cvs.D.getContext('2d') };
function paintLayer(k, clip) {
  const { im, V, pic } = cur, c = cx[k], base = k === 'L' ? im.lit : im.dark, sf = k === 'L' ? im.sfx[0] : im.sfx[1]; if (!base) return; c.save(); if (clip) { c.beginPath(); c.rect(clip[0], clip[1], clip[2] - clip[0], clip[3] - clip[1]); c.clip(); }
  c.drawImage(pic[base], 0, 0, IW, IH); for (const p of (V.patches ? V.patches(G.S) : [])) { const r = ASSETS.patch[p], i = pic[`${p}_${sf}`]; if (i) c.drawImage(i, r[0], r[1], r[2], r[3]); } if (V.draw) V.draw(c, G, k); c.restore();
}
async function compose(all) {
  const V = G.V; if (!V) return; const im = V.img(G.S); if (!all || cur.V !== V || cur.im.lit !== im.lit) await prep(im, V, G.S); if (G.V !== V) return; cur.im = im;
  paintLayer('L'); gfx.upload('L', cvs.L); if (im.dark) { paintLayer('D'); gfx.upload('D', cvs.D); } if (im.z) gfx.upload('Z', cur.pic[im.z + '_z']);
}
let tmp = document.createElement('canvas');
function region(r) { if (!cur.im) return; const a = [clamp(Math.floor(r[0]), 0, IW - 2), clamp(Math.floor(r[1]), 0, IH - 2), clamp(Math.ceil(r[2]), 1, IW), clamp(Math.ceil(r[3]), 1, IH)], w = a[2] - a[0], h = a[3] - a[1]; if (w < 1 || h < 1) return; for (const k of cur.im.dark ? ['L', 'D'] : ['L']) { paintLayer(k, a); tmp.width = w; tmp.height = h; tmp.getContext('2d').drawImage(cvs[k], a[0], a[1], w, h, 0, 0, w, h); gfx.region(k, tmp, a[0], a[1]); } }
function apply() { const V = G.V, S = G.S || {}; if (!V) return; const s = gfx.s, l = V.lightLevel ? V.lightLevel(S) : S.era === 'past' || (S.power && S.lamp) ? 1 : 0; s.mix = l; s.fake = V.img(S).dark ? 0 : 1; s.flip = V.flip ? 1 : 0; s.warm = S.era === 'past' ? .25 : 0; s.desat = V.desat || 0; const g = V.glow?.(G); s.glow = g ? g[0] : 0; if (g) s.glowR = g[1]; G.beamWant = l < .5 && S.torch && !V.noBeam ? 1 : 0; }

// ---------- yerleşim: dikey tutulan telefonda sahne yan döner
function layout() {
  const w = innerWidth, h = innerHeight; G.rot = h > w; const W = G.W = G.rot ? h : w, H = G.H = G.rot ? w : h; stage.style.width = W + 'px'; stage.style.height = H + 'px'; stage.style.transform = G.rot ? `translateX(${w}px) rotate(90deg)` : 'none'; stage.style.setProperty('--u', H / 100 + 'px');
  const cs = getComputedStyle(probe), i = ['Top', 'Right', 'Bottom', 'Left'].map(k => parseFloat(cs['padding' + k]) || 0), q = G.rot ? [i[1], i[2], i[3], i[0]] : i; ['st', 'sr', 'sb', 'sl'].forEach((k, j) => stage.style.setProperty('--' + k, q[j] + 'px'));
  const asp = W / H, z = G.V?.zoom, r = clamp(asp, 16 / 9, 20 / 9); let vw = asp >= 20 / 9 ? IW : IH * r, vh = asp >= 20 / 9 ? IW / asp : IH, k = z ? z[2] : 1; vw /= k; vh /= k; const cx_ = z ? z[0] : IW / 2, cy = z ? z[1] : (asp >= 20 / 9 ? IH * .53 : IH / 2), x = clamp(cx_ - vw / 2, 0, IW - vw), y = clamp(cy - vh / 2, 0, IH - vh); gfx.crop = [x / IW, y / IH, vw / IW, vh / IH];
  G.vh = asp < 16 / 9 ? W / (16 / 9) : H; const top = (H - G.vh) / 2; for (const c of [glc, fxc]) { c.style.top = top + 'px'; c.style.height = G.vh + 'px'; } G.top = top;
  const d = Math.min(devicePixelRatio || 1, 2), m = Math.min(1, 1600 / (W * d)); gfx.resize(Math.round(W * d * m), Math.round(G.vh * d * m)); const fd = Math.min(d, 1.5); if (fxc.width !== Math.round(W * fd)) { fxc.width = Math.round(W * fd); } if (fxc.height !== Math.round(G.vh * fd)) fxc.height = Math.round(G.vh * fd); G.fd = fd;
}
const probe = el('div'); probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'; document.body.append(probe);
addEventListener('resize', layout); addEventListener('orientationchange', () => setTimeout(layout, 250));
const pos = e => { const x = G.rot ? e.clientY : e.clientX, y = G.rot ? innerWidth - e.clientX : e.clientY; return [x / G.W, (y - G.top) / G.vh]; };

// ---------- dokunma
const tl = $('#touch'); let st = null;
tl.addEventListener('pointerdown', e => { snd.unlock(); if (cap.classList.contains('on') && !cap.classList.contains('voice')) G.skip = true; if (G.lock || !G.V) return; tl.setPointerCapture?.(e.pointerId); const [x, y] = pos(e); G.ptr.x = x; G.ptr.y = y; G.ptr.down = true; const i = G.toImg(x, y); st = { x, y, t: performance.now(), drag: false, own: G.V.down ? G.V.down(i[0], i[1], G) : false }; });
tl.addEventListener('pointermove', e => { const [x, y] = pos(e); if (e.pointerType === 'mouse' || st) { G.ptr.x = x; G.ptr.y = y; } if (!st || G.lock) return; if (Math.hypot((x - st.x) * G.W, (y - st.y) * G.vh) > 12) st.drag = true; if (st.own) { const i = G.toImg(x, y); G.V.move?.(i[0], i[1], G, st); } });
const up = e => { snd.unlock(); if (!st) return; const s = st; st = null; G.ptr.down = false; if (G.lock || !G.V) return; const [x, y] = pos(e), i = G.toImg(x, y); if (s.own && (s.drag || s.own === 'all')) { G.V.up?.(i[0], i[1], G, s); return; } const dx = (x - s.x) * G.W, dt = performance.now() - s.t; if (s.drag && G.V.turn && Math.abs(dx) > 60 && dt < 420 && !(gfx.s.beamOn > .5 && dt > 260)) { turn(dx < 0 ? 1 : -1); return; } if (!s.drag || Math.hypot(dx, (y - s.y) * G.vh) < 22) tap(i[0], i[1]); };
tl.addEventListener('pointerup', up); tl.addEventListener('pointercancel', () => { st = null; G.ptr.down = false; });
function hit(px, py, it) { const pad = 16 / Math.max(.2, G.pxs()) * .5; let best = null, ba = 1e12; for (const h of G.V.hs(G.S)) { if (h.when && !h.when(G.S)) continue; if (it && !h.use?.[it]) continue; const r = Array.isArray(h.r) ? h.r : G.R(h.v || G.V.rv || G.view, h.r), p = pad + (h.pad || 0), min = 22 / G.pxs(), mx = (r[0] + r[2]) / 2, my = (r[1] + r[3]) / 2, hw = Math.max((r[2] - r[0]) / 2 + p, min), hh = Math.max((r[3] - r[1]) / 2 + p, min); if (Math.abs(px - mx) <= hw && Math.abs(py - my) <= hh) { const a = h.z ? -h.z : (r[2] - r[0]) * (r[3] - r[1]); if (a < ba) { ba = a; best = h; } } } return best; }
async function tap(px, py) {
  showEdges(); const it = G.sel, h = (it && hit(px, py, it)) || hit(px, py); if (!h) { if (it) G.deselect(); return; }
  if (it) { const fn = h.use?.[it]; if (fn) { G.sel = null; drawInv(); await run(fn); } else { const b = inv.querySelector(`[data-i="${it}"]`); b?.classList.remove('no'); void b?.offsetWidth; b?.classList.add('no'); G.say(h.no || pick(['Buna uymuyor.', 'Burada işe yaramaz.', 'Hayır. Bu değil.'])); setTimeout(() => G.deselect(), 260); } return; }
  if (h.on) await run(h.on);
}
const pick = a => a[Math.random() * a.length | 0];
async function run(fn) { try { await fn(G, G.S); } catch (e) { console.error(e); G.lock = 0; } }
function turn(d) { const V = G.V; if (G.lock || !V.turn) return; snd.play('steps', { vol: .0 }); G.go(d > 0 ? V.turn[1] : V.turn[0], { slide: d }); }
$('#turnL').onclick = () => turn(-1); $('#turnR').onclick = () => turn(1); $('#bBack').onclick = () => { if (!G.lock && G.V?.back) G.go(typeof G.V.back === 'function' ? G.V.back(G.S) : G.V.back, { zoom: -.12 }); };
$('#bPhone').onclick = () => { if (!G.lock) { snd.unlock(); run(() => chapter.phone(G)); } }; $('#bBook').onclick = () => { if (!G.lock) { snd.unlock(); book('not'); } }; $('#bMenu').onclick = () => { snd.unlock(); if (!G.lock) menu(); };
addEventListener('keydown', e => { if (ov.classList.contains('open')) { if (e.key === 'Escape') G.ovX?.(); return; } if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'ArrowRight') turn(1); if (e.key === 'Escape' || e.key === 'ArrowDown') $('#bBack').click(); });
window.__geri = () => { if (ov.classList.contains('open')) { if (G.ovX) G.ovX(); return true; } if (G.titleOn) return false; if (!G.lock && G.V?.back) $('#bBack').click(); else if (!G.lock) menu(); return true; }; // Android geri tuşu
let edgeT; function showEdges() { const on = !!(G.V?.turn) && !G.cine; for (const b of ['#turnL', '#turnR']) $(b).classList.toggle('on', on); clearTimeout(edgeT); }
function hud() { const c = !!G.cine || !G.V; $('#hud').classList.toggle('off', c); $('#bMenu').classList.toggle('off', c); $('#bBack').classList.toggle('on', !!G.V?.back); $('#bPhone').style.display = G.S?.era === 'past' || G.S?.side === 'B' ? 'none' : ''; showEdges(); drawInv(); }

// ---------- envanter
function drawInv(fresh) {
  if (!G.S) return; inv.replaceChildren(...G.items().map(i => { const b = el('button', (i === G.sel ? 'sel ' : '') + (i === fresh ? 'in' : ''), `<img src="img/ic_${i}.webp" alt="">`); b.dataset.i = i; b.setAttribute('aria-label', chapter.items[i].n);
    b.onclick = () => { if (G.lock) return; snd.unlock(); if (G.sel === i) { inspect(i); return; } if (G.sel) { const c = chapter.combine(G, G.sel, i); if (c) { G.sel = null; run(c); return; } } G.sel = i; snd.play('ui'); drawInv(); G.say(chapter.items[i].n, { ms: 1300 }); }; return b; }));
}
function inspect(i) { const t = chapter.items[i]; G.deselect(); const d = el('div', 'row', `<img src="img/ic_${i}.webp" alt="" style="height:calc(var(--u)*62);filter:drop-shadow(0 12px 26px #000)"><div class="side"><b style="font:400 1.8em/1 Forum">${t.n}</b><span>${typeof t.d === 'function' ? t.d(G.S) : t.d}</span></div>`); for (const [lab, fn] of (t.act ? t.act(G.S) : [])) { const b = el('button', 'lnk', lab); b.onclick = () => { closeOv(); setTimeout(() => run(fn), 280); }; d.lastChild.append(b); } overlay(d); }

// ---------- katmanlar
function overlay(node, o = {}) { if (o.ask) stage.classList.add('asking'); else if (!cap.classList.contains('voice')) G.hush(); ov.replaceChildren(node); ov.style.pointerEvents = 'none'; clearTimeout(ov._pe); ov._pe = setTimeout(() => { ov.style.pointerEvents = ''; }, 360); if (!o.noX) { const x = el('button', 'x', ICON.x); x.setAttribute('aria-label', 'Kapat'); x.onclick = () => closeOv(); ov.append(x); } ov.classList.add('open'); void ov.offsetWidth; ov.classList.add('show'); ov.style.background = o.bg || ''; G.ovClose = o.onClose; G.ovX = o.noX ? null : () => closeOv(); const t0 = performance.now(); ov.onclick = e => { if (e.target === ov && !o.noX && performance.now() - t0 > 420) closeOv(); }; return new Promise(r => G.ovDone = r); }
function closeOv(v) { if (!ov.classList.contains('open')) return; ov.classList.remove('show'); stage.classList.remove('asking'); const f = G.ovClose, d = G.ovDone; G.ovClose = G.ovDone = G.ovX = null; f?.(); setTimeout(() => { if (!ov.classList.contains('show')) { ov.classList.remove('open'); ov.replaceChildren(); } }, 260); d?.(v); }
function ask(q, opts) { return new Promise(r => { const d = el('div', 'ask', `<p>${q}</p><div></div>`), t0 = performance.now(); opts.forEach((t, i) => { const b = el('button', 'lnk', t); b.onclick = () => { if (performance.now() - t0 < 380) return; closeOv(); r(i); }; d.lastChild.append(b); }); overlay(d, { noX: true, ask: true }); }); }
function doc(img, side) { const d = el('div', 'row'); d.append(el('div', 'doc', `<img src="img/${img}.webp" alt="">`)); if (side) d.append(side); return overlay(d); }
function sheet(cls, html) { snd.play('paper'); return overlay(el('div', 'sheet ' + cls, html)); }
function book(tab) {
  snd.play('paper'); $('#bBook').classList.remove('new'); const S = G.S, B = el('div', 'book'), L = el('div'), R = el('div'); B.append(L, R);
  const tabs = el('div', 'tabs'); for (const [k, t] of [['not', 'Notlar'], ...(chapter.pairs ? [['res', 'Resimler']] : []), ['iz', 'İzler'], ['ip', 'İpucu']]) { const b = el('button', k === tab ? 'a' : '', t); b.onclick = () => book(k); tabs.append(b); } L.append(tabs);
  const li = a => '<ul>' + a.map(n => `<li>${n}</li>`).join('') + '</ul>';
  if (tab === 'not') { const n = S.notes.map(x => x[1]).reverse(), h = Math.ceil(n.length / 2); L.append(el('div', '', n.length ? li(n.slice(0, h)) : '<p>Henüz bir şey yazmadım. Yazı benim yazım ama defteri ilk kez görüyorum.</p>')); R.innerHTML = '<h4>Daha önce</h4>' + (n.length > 1 ? li(n.slice(h)) : ''); }
  if (tab === 'res') { const p = chapter.pairs(S), k = p.map(x => `<div class="pair">${x.now ? `<img src="img/${x.now}.webp" alt="">` : '<div class="q">?</div>'}${x.then ? `<img src="img/${x.then}.webp" alt="">` : '<div class="q">?</div>'}<span>${x.n}, şimdi</span><span>1997 <b>${x.dots || ''}</b></span></div>`); L.append(el('div', '', k.slice(0, 2).join(''))); R.innerHTML = k.slice(2).join(''); }
  if (tab === 'iz') { L.append(el('div', '', `<h4>İzler ${S.iz.length}/7</h4><p>${chapter.izText || 'Dairenin içinde, kapı biçiminde yedi küçük çizik var. Hepsi aynı elden çıkmış.'}</p>`)); R.innerHTML = S.iz.length ? li(S.iz.map(i => chapter.traces[i])) : '<p>Daha birini bile bulmadım.</p>'; }
  if (tab === 'ip') { const s = chapter.steps.find(x => !x.done(S)); const n = S.hint[s?.id] || 0; L.append(el('div', '', `<h4>Takıldım</h4><p>${s ? 'Üç ipucu var: ilki yönü, ikincisi mantığı, sonuncusu çözümü söyler.' : 'Gidecek tek yer kaldı.'}</p>`)); if (s) { R.innerHTML = s.h.slice(0, n).map((t, i) => `<p class="hint"><span class="ink">${['Yön', 'Mantık', 'Çözüm'][i]}:</span> ${typeof t === 'function' ? t(S) : t}</p>`).join(''); if (n < 3) { const b = el('button', 'pbtn', ['Bir yön göster', 'Mantığını anlat', 'Çözümü söyle'][n]); b.onclick = () => { S.hint[s.id] = n + 1; S.hints = (S.hints || 0) + 1; G.save(); book('ip'); }; R.append(b); } } }
  overlay(B);
}
G.book = book;
function menu() {
  const m = el('div', 'menu', '<h2>EŞİK</h2>'), row = (t, v, fn) => { const b = el('button', '', `${t}<small>${v}</small>`); b.onclick = () => fn(b); m.append(b); return b; }, tog = (k, t, f) => row(t, opt[k] ? 'Açık' : 'Kapalı', b => { opt[k] = !opt[k]; store.set(OPT, opt); b.lastChild.textContent = opt[k] ? 'Açık' : 'Kapalı'; f?.(opt[k]); });
  row('Devam et', '', () => closeOv()); tog('ses', 'Ses', v => { snd.setOn(v); snd.unlock(); }); if (navigator.vibrate) tog('titresim', 'Titreşim');
  if (document.documentElement.requestFullscreen) row('Tam ekran', document.fullscreenElement ? 'Açık' : 'Kapalı', async () => { closeOv(); try { if (document.fullscreenElement) await document.exitFullscreen(); else { await document.documentElement.requestFullscreen(); await screen.orientation?.lock?.('landscape'); } } catch { /* görüntüleyici izin vermiyor */ } });
  if (G.S && !$('#title').classList.contains('on')) row('Ana menü', 'Oyun kayıtlı', () => { closeOv(); G.save(); title(); }); overlay(m);
}

// ---------- kare döngüsü: ışık titremesi, derinlik, toz
const dust = Array.from({ length: calm ? 10 : 46 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), p: Math.random() * 9 })); let last = 0, bx = .5, by = .5, fl = 1, ox = 0, oy = 0;
function frame(n) {
  requestAnimationFrame(frame); if (document.hidden || n - last < 15) return; const dt = Math.min(.1, (n - last) / 1000); last = n; const t = n / 1000, s = gfx.s; if (G.S && !G.S.over && G.V && !G.titleOn) G.S.time += dt;
  bx = lerp(bx, G.ptr.x, .16); by = lerp(by, G.ptr.y, .16); s.beam = [bx + Math.sin(t * .9) * .004, by + Math.cos(t * 1.3) * .006]; s.beamOn = lerp(s.beamOn, G.beamWant || 0, .12) * (1 - (Math.sin(t * 13) > .985 ? .25 : 0)); if (s.beamOn < .01) s.beamOn = 0;
  if (!calm) { ox = lerp(ox, (Math.sin(t * .21) * .5 + (G.ptr.x - .5) * 1.1), .04); oy = lerp(oy, (Math.cos(t * .17) * .4 + (G.ptr.y - .5) * .7), .04); s.off = [-ox * .0105, -oy * .008]; }
  const base = G.V && s.mix > 0 && !G.V.steady; let mix = s.mix; if (base && G.S?.era !== 'past') { if (Math.random() < .006) fl = .55 + Math.random() * .3; fl = lerp(fl, 1, .14); s.mix = mix * (fl + .02 * Math.sin(t * 31)); }
  G.V?.tick?.(G, t, dt); gfx.draw(t); s.mix = mix; const w = fxc.width, h = fxc.height; fx.clearRect(0, 0, w, h);
  if (G.V) { const lit = s.mix; for (const d of dust) { d.x += dt * (.004 + d.z * .008) * Math.sin(t * .2 + d.p); d.y += dt * (.004 + .008 * Math.sin(t * .3 + d.p)); if (d.y > 1) d.y = 0; if (d.x > 1) d.x = 0; if (d.x < 0) d.x = 1; const q = Math.hypot((d.x - bx) * G.W / G.vh, d.y - by), a = (lit * .20 + s.beamOn * Math.max(0, 1 - q / .32) * .7) * (.4 + .6 * Math.sin(t * .8 + d.p * 3) ** 2) * s.fade; if (a > .02) { fx.globalAlpha = a; fx.fillStyle = '#f3e3b8'; const r = (.7 + d.z * 1.6) * h / 620; fx.beginPath(); fx.arc((d.x + ox * .02 * d.z) * w, (d.y + oy * .02 * d.z) * h, r, 0, 7); fx.fill(); } } fx.globalAlpha = 1; G.V.fx?.(fx, G, t, w, h); }
}
G.fxAt = (px, py) => { const [a, b] = G.toScr(px, py); return [a * fxc.width, b * fxc.height]; }; G.fxs = () => G.pxs() * G.fd;

// yalnız açık bölümün görselleri arkada indirilir
let pf = 0; function prefetch() { const id = ++pf, own = chapter.own || (() => true); (async () => { for (const n of ASSETS.files.filter(own)) { if (id !== pf) return; await fetchImg(n).catch(() => {}); } })(); }
// ---------- ana menü ve başlangıç
const LOGO = `<svg class="logo" viewBox="0 0 430 130" role="img" aria-label="EŞİK"><path d="M8 14h66v9H20v36h44v9H20v37h56v9H8z"/><path d="M168 30c-8-8-18-11-29-11-15 0-25 7-25 18 0 12 11 16 28 21 20 6 33 13 33 31 0 17-14 28-36 28-15 0-28-5-37-15l6-7c8 9 18 13 31 13 16 0 25-7 25-18 0-12-11-16-28-21-20-6-33-13-33-31C103 21 118 10 139 10c14 0 26 4 35 13z"/><path d="M136 119h9l-3 14h-10z"/><path d="M226 6h12v6h-12z" fill="#e2a75a"/><path d="M214 18h36v96h-36zM222 25v89h11l0-84z" fill-rule="evenodd"/><path d="M234 30l12-5v89h-12z" fill="#e2a75a" opacity=".92"/><path d="M296 14h12v49l54-49h16l-55 49 60 51h-17l-58-50v50h-12z"/></svg>`;
async function title() {
  G.titleOn = true; G.cine = true; if (G.V?.leave) G.V.leave(G); G.V = null; G.hush(); hud(); snd.stopAll(.8); await prep(TV.img(), TV, {}); G.V = TV; layout(); gfx.s.t = 1; apply(); await compose(true); gfx.s.fade = 0; const s = store.get(KEY), T = $('#title'); T.classList.add('on');
  T.innerHTML = `<div class="t">${LOGO}<p class="sub">Bu gece uyursan, yarın seni kimse hatırlamayacak.</p></div>`; const t = T.firstChild, b = (x, fn, c) => { const k = el('button', c || '', x); k.onclick = async () => { await snd.unlock(); fn(); }; return k; };
  const begin = async (S, n) => { if (G.lock) return; G.lock++; closeOv(); snd.stopAll(1.4); await G.anim(700, k => gfx.s.fade = 1 - k); T.classList.remove('on'); G.titleOn = false; G.lock--; await start(S, n); };
  let next = 1; while (CH[next + 1] && store.get(KARNE(next))) next++; G.pick = async n => { if (s && await ask('Kayıtlı oyun silinecek. Bu bölüm baştan başlasın mı?', ['Başla', 'Vazgeç']) !== 0) return; store.del(KEY); begin(null, n); };
  if (s) t.append(b(`Devam et<small>${s.ch || 1}. bölüm</small>`, () => begin(s))); else t.append(b(next > 1 ? `Oyna<small>${next}. bölüm</small>` : 'Oyna', () => begin(null, next))); const r = el('div', 'rowb'); r.append(b('Bölümler', chapters, 'min'), b('Ayarlar', menu, 'min')); t.append(r, el('p', 'tip', 'Kulaklıkla, karanlıkta oyna.'));
  snd.loop('mus_title', .8, { bus: 'mus', fade: 3 }); snd.loop('amb_dark', .5, { len: 20 }); G.anim(1800, k => gfx.s.fade = k);
}
G.title = title;
const NAMES = ['07 Numaralı Daire', 'Alt Kat', 'Kayıt Odası', 'Diğer Deniz', 'Aralık', 'Eşik'];
function chapters() {
  const m = el('div', 'menu', '<h2>Bölümler</h2>'); NAMES.forEach((t, i) => { const n = i + 1, open = !!CH[n] && (n === 1 || store.get(KARNE(n - 1))), done = store.get(KARNE(n)), x = el('button', open ? '' : 'off', `${n}. ${t}<small>${!CH[n] ? 'Yapım aşamasında' : !open ? `Önce ${n - 1}. bölümü bitir` : done ? 'Bitti' : ''}</small>`); x.disabled = !open; if (open) x.onclick = () => G.pick?.(n); m.append(x); }); overlay(m);
}
G.begin = async n => { store.del(KEY); G.titleOn = false; $('#title').classList.remove('on'); snd.stopAll(1); await start(null, n); };
const TV = { img: () => ({ lit: 'A_open', z: 'A_open', sfx: [] }), hs: () => [], lightLevel: () => 1, steady: false };
async function start(S, n) {
  chapter = CH[S?.ch || n || 1] || ch1; G.chapter = chapter; G.S = S || chapter.fresh(store); G.S.ch = chapter.id; prefetch(); G.S.over = false; G.S.f.looking = 0; G.cine = false; gfx.s.fade = 0; gfx.s.shift = 0; G.sel = null; snd.load('steps'); chapter.preload.forEach(n => snd.load(n)); if (!S) await chapter.intro(G); else { chapter.ambient(G); await G.go(G.S.view, { cut: true }); await G.anim(900, k => gfx.s.fade = k); }
}
G.start = start;
(async function boot() {
  layout(); if (!gfx) { $('#load').innerHTML = '<p>Bu cihazda WebGL kapalı. Oyun açılamıyor.</p>'; return; } gfx.onrestore = () => compose(true); requestAnimationFrame(frame);
  const all = ASSETS.files, first = ['A_open', 'A_open_z', 'N_lit', 'N_dark', 'N_z', ...all.filter(n => n.startsWith('ic_'))], p = $('#load'); let k = 0; const step = () => { k++; p.style.setProperty('--p', k / first.length); };
  try { await Promise.all(first.map(n => fetchImg(n).then(step))); } catch { p.querySelector('p').textContent = 'Bağlantı koptu. Sayfayı yenile.'; return; }
  await Promise.all(['Forum', 'Deniz', 'Baba', 'Spectral', 'italic Spectral'].map(f => { const it = f.startsWith('italic'); return document.fonts.load(`${it ? 'italic ' : ''}20px ${it ? 'Spectral' : f}`, 'abcİışğŞ').catch(() => {}); })); await title(); p.classList.add('done'); const s = store.get(KEY); let nx = 1; while (CH[nx + 1] && store.get(KARNE(nx))) nx++; chapter = CH[s?.ch || nx] || ch1; prefetch();
})();
