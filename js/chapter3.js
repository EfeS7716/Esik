// 3. BÖLÜM: KAYIT ODASI. Babanın bodrumdaki arşivi. Yeni mekanik: makarayı dinleyip kelimeyi kesmek, sırayla yapıştırmak.
import { ASSETS } from './assets.js';
import { TAPES, PIECES } from './tapes3.js';
const close = n => ({ lit: n + '_lit', z: n, sfx: ['lit'] }), T = (...l) => G => G.say(l);
const mark = (c, x, y, s, a = .5, col = '#d8caa0') => { c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round'; for (const [o, k] of [[1.6, '#000000'], [0, col]]) { c.globalAlpha = a * (o ? .8 : 1); c.strokeStyle = k; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-9 + o, 14 + o); c.lineTo(-9 + o, -14 + o); c.lineTo(9 + o, -14 + o); c.lineTo(9 + o, 14 + o); c.moveTo(3 + o, -13 + o); c.lineTo(3 + o, 14 + o); c.stroke(); } c.restore(); };
const izHs = (id, x, y, when) => ({ id: 'iz' + id, z: 9, r: [x - 26, y - 30, x + 26, y + 30], when: S => !S.iz.includes(id) && (!when || when(S)), on: G => G.trace(id) });
const IZ = { merdiven: [1250, 330], tezgah: [1080, 240], raf: [1838, 460], masa: [560, 640], kilit: [1450, 760], kabin: [1650, 250] };
const DOORSVG = '<svg viewBox="0 0 60 80" style="width:60%;height:60%;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round"><path d="M12 72V10h36v62M36 12v60"/></svg>';
const vis = (v, k) => { const r = ASSETS.rect[v]?.[k]; if (!r) return false; const w = r[2] - r[0], h = r[3] - r[1]; if (w > 1.1 || h > 1.25) return false; const cw = Math.min(1, r[2]) - Math.max(0, r[0]), ch = Math.min(1, r[3]) - Math.max(0, r[1]); return cw > .006 && ch > .008 && cw * ch >= .3 * w * h; };
const gr = (G, v, k) => { const r = G.A.rect[v][k]; return [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2, (r[2] - r[0]) / 2, (r[3] - r[1]) / 2]; };
const BASE = ['AN', 'AE', 'AW', 'AS'], DOWN = [...BASE, 'masa', 'raf', 'kilit'];
const lit = S => S.f.light ? 1 : 0;

// ---------- raftaki on makara (kutu sırası rafta göründüğü gibi; tarih sırası karışık)
const SHELF = [
  { id: 'm2013', d: '21.12.2013', s: '', k: 1 }, { id: 'm1999', d: '31.12.1999', s: 'Yılbaşı' }, { id: 'm2025', d: '21.12.2025', s: '', k: 1 }, { id: 'm1996', d: '1996', s: 'Ankara 550 · ölçüm' }, { id: 'mbu', d: '21.12.2026', s: 'BU GECE' },
  { id: 'm1997', d: '21.12.1997', s: 'saat 21.06' }, { id: 'm2005', d: '21.12.2005', s: '', k: 1 }, { id: 'm2019', d: '2019', s: 'ölçüm' }, { id: 'm1998', d: '21.12.1998', s: '', k: 1 }, { id: 'myarin', d: '22.12.2026', s: '', wet: 1 }];
const byId = id => SHELF.find(t => t.id === id);
const WORDS = ['m1998', 'm2005', 'm2013', 'm2025'];
// bir makaranın parçaları: dosya, başlangıç, süre, yazı
function segsOf(S, id) {
  if (id === 'mbu') { const k = S.k1 || {}, k2 = S.k2 || {}; return ['bu_a', k.looked ? 'bu_l1' : 'bu_l0', k2.son ? 'bu_s1' : 'bu_s0', k2.face ? 'bu_f1' : 'bu_f0', k2.answered ? 'bu_d1' : 'bu_d0', 'bu_z'].map((n, i) => ({ id: `mbu:${i}`, file: n, t0: PIECES[n].t0, t1: PIECES[n].t1, txt: PIECES[n].txt, k: 's', dur: PIECES[n].dur })); }
  if (id === 'myarin') return [];
  const t = TAPES[id]; return t ? t.segs.map((s, i) => ({ id: `${id}:${s.k === 'w' ? 'w' : i}`, file: t.file, t0: s.t0, t1: s.t1, txt: s.txt, k: s.k, dur: t.dur })) : [];
}
const tapeLen = (S, id) => id === 'mbu' ? segsOf(S, id).reduce((a, s) => a + s.dur, 0) : TAPES[id]?.dur || 7;

// ---------- sıcak noktalar
function base(v) {
  const L = [], add = (k, h) => { if (vis(v, k)) L.push(Object.assign({ r: k }, h)); };
  add('window', { on: G => G.say(G.S.f.open ? 'Kabinin içi kırmızı yanıyor.' : 'Kabinin camı. İçerisi karanlık, bir mikrofonun gölgesi seçiliyor.') });
  add('desk', { on: G => G.go('masa', { zoom: .2 }), use: { makara: mountReel, anahtarc: G => G.go('masa', { zoom: .2 }) } });
  add('rr', { z: 3, on: G => G.go('masa', { zoom: .2 }), use: { makara: mountReel } }); add('drawer', { z: 2, on: G => G.go('masa', { zoom: .2 }), use: { anahtarc: openDrawer } });
  add('lock', { z: 4, pad: 14, on: G => G.go('kilit', { zoom: .25 }), use: { parola: G => G.go('kilit', { zoom: .25 }) } });
  add('pdoor', { on: G => G.S.f.open ? enterBooth(G) : G.go('kilit', { zoom: .2 }) });
  add('sign', { z: 3, on: G => G.say(G.S.f.open ? 'KAYIT yazısı kırmızı yanıyor.' : 'Kapının üstünde sönük bir yazı: KAYIT.') });
  add('shelfA', { on: G => G.go('raf', { zoom: .2 }) }); add('tapes', { z: 2, on: G => G.go('raf', { zoom: .22 }) });
  add('shelfB', { on: T('Yüzlerce makara. Hepsinin sırtında bir tarih var. En eskisi 1986, en yenisi geçen hafta.') });
  add('topreel', { z: 5, pad: 16, when: S => !S.f.reel, on: T('En üst rafta kutusuz bir makara duruyor. Yetişemiyorum.') });
  add('ladder', { z: 2, on: ladder });
  add('bike', { on: T('Kırmızı bir çocuk bisikleti. Selesi en alçakta. Hiç yükseltilmemiş.') });
  add('boxes', { on: T('Kutularda yazıyor: DENİZ · OYUNCAK. Bantları hiç açılmamış.') });
  add('radio', { on: T('Babamın alıcıları. Kadranda aynı sekiz şehir. Viyana ile Prag’ın arası parmakla silinmiş gibi parlıyor.') });
  add('bench', { on: T('Lehim kokusu. Bobinler, lambalar, yarım kalmış bir devre. Babam burada yaşamış.') }); add('tubes', { on: T('Radyo lambaları, sıra sıra. Birinin içinde hâlâ ışık var.') });
  add('cal', { on: T('Takvim: Aralık 1997. 21’in üstü kalemle defalarca çizilmiş.') });
  add('chair', { on: T('Sandalye geriye itilmiş. Biri az önce kalkmış gibi.') }); add('lamp', { z: 2, on: T('Masa lambası yanıyor. Ampulü hâlâ sıcak.') });
  add('defter', { z: 3, on: notebook }); add('bulb', { z: 2, on: T('Tek bir ampul. Teli tıkırdıyor.') }); add('pipes', { on: T('Kalorifer boruları. İçlerinde bir şey tıkırdıyor, sanki biri sayıyor.') });
  add('stairs', { on: G => { G.snd.play('steps'); G.go('G', { zoom: -.15 }); } });
  add('palto', { on: coat }); add('hat', { z: 2, on: T('Babamın şapkası. Astarında adı yazılı: H. A.') });
  add('switch', { z: 6, pad: 26, on: light }); add('phones', { z: 2, on: T('Kulaklık. Kablosu teybe takılı.') }); add('splice', { z: 3, on: G => G.go('masa', { zoom: .2 }) });
  return L;
}
const room = (v, face, turn, o = {}) => Object.assign({ face, room: 'oda', turn, img: () => close(v), lightLevel: lit, hs: S => [...base(v), ...(o.hs ? o.hs(S) : [])] }, o.o || {});
async function light(G) { const S = G.S; if (S.f.light) return G.say('Işığı söndürmeyeceğim.'); S.f.light = 1; G.save(); G.snd.play('switch3'); await G.flicker([.3, 0, .6, 0, 1], 70); G.light(); G.snd.loop('bulbhum', .25, { len: 4 }); G.note('isik', 'Bodrumun ışığını yaktım. Babamın arşivi: raflar dolusu makara, bir kurgu masası, camın ardında bir kayıt kabini.'); G.say(['Işık yandı.', 'Babamın arşivi. Hiç inmediğim bodrum.']); }
async function ladder(G) { const S = G.S; if (S.f.reel) return G.say('Merdiven sallanıyor. Yukarıda başka bir şey yok.'); G.lock++; try { G.snd.play('ladder'); await G.wait(1600); S.f.reel = 1; G.give('makara'); await G.refresh(); await G.say('Merdivene çıkıp en üst raftan boş bir makarayı aldım.'); } finally { G.lock--; } }
async function coat(G) {
  const S = G.S; G.snd.play('cloth'); if (S.f.coat) return G.say('Cepler boş. Astarın içinde bir şey hışırdıyor ama yırtık yok.');
  S.f.coat = 1; G.give('anahtarc'); G.give('kart', 1); G.save();
  const d = G.el('div', 'doc photo', '<img src="img/ph3_kart.webp" alt="Ziyaretçi kartı" style="width:calc(var(--u)*120);max-width:90%;height:auto;transform:rotate(-2deg)"><p>Babamın paltosunun cebinden</p>');
  if (!S.iz.includes('palto')) { const m = G.el('button', 'izb', DOORSVG); m.setAttribute('aria-label', 'Çizik'); m.style.cssText = 'position:absolute;right:3%;bottom:5%;width:52px;height:52px;padding:0;opacity:.6;color:#8a6a3a;display:grid;place-items:center'; m.onclick = () => { m.remove(); G.trace('palto'); }; d.style.position = 'relative'; d.append(m); }
  await G.overlay(d); G.note('kart', 'Babamın paltosunun cebinde küçük bir anahtar ve bir hastane ziyaretçi kartı vardı: Kat 7, Yatak 07. Tarihi yarın, 22 Aralık.'); G.say(['Küçük bir anahtar. Bir de yarının tarihli ziyaretçi kartı.', 'Kat 7. Yatak 07.']);
}
async function notebook(G) {
  const S = G.S; await G.sheet('deniz', '<p>Kapıya parola koydum. Yalnız benim sesimle açılır.</p><p>Parola, ona hiç söyleyemediğim cümle. Dört gece, dört kelime. Her yıl o gecenin dönümünde bir kelimesini kaydettim, kaydın sonuna, gongdan hemen sonra.</p><p>Kelimeli makaraların etiketine kapı çizdim. Onun çizdiği gibi.</p><p>Bir gün kapıyı ben açamazsam, sırayla dinlesin: kaydettiğim sırayla.</p><p class="d">H. A.</p>');
  if (!S.f.defter) { G.f('defter', 1); G.note('defter', 'Babamın defteri: parola, bana hiç söyleyemediği cümle. Dört kelime, dört ayrı yılın 21 Aralık kaydında, gongdan hemen sonra. Kelimeli makaraların etiketinde kapı işareti var. Sıra, kaydedildikleri sıra.'); G.say('Babamın el yazısı. Kapı işaretini o da biliyormuş.'); }
}
async function mountReel(G) { const S = G.S; if (S.f.reelOn) return G.say('Sağ yuvada zaten boş bir makara var.'); G.drop('makara'); S.f.reelOn = 1; G.save(); G.snd.play('r2r_on', { vol: .6 }); if (G.view !== 'masa') await G.go('masa', { zoom: .2 }); else G.refresh(); G.say('Boş makarayı teybin sağ yuvasına taktım. Artık bant sarılabilir.'); }
async function openDrawer(G) { const S = G.S; if (S.f.drawer) return G.say('Çekmece açık ve boş.'); G.lock++; try { if (G.view !== 'masa') await G.go('masa', { zoom: .2 }); G.snd.play('keyturn'); await G.wait(600); G.snd.play('drawer'); S.f.drawer = 1; G.drop('anahtarc'); G.give('jilet'); await G.refresh(); await G.say(['Çekmece açıldı.', 'İçinde bir jilet ve bir rulo yapışkan bant. Bant kesmek için.']); G.note('jilet', 'Masanın çekmecesinde bir jilet ve yapışkan bant buldum.'); } finally { G.lock--; } }

// ---------- kurgu masası
const KG = { st: null };
function stopPlay(G) { KG.src?.stop?.(.05); KG.src = null; KG.run = (KG.run || 0) + 1; G.snd.loop('r2r', 0, { fade: .2, len: 4 }); }
async function playSeg(G, s, vol = 1) { const p = await G.snd.play(s.file, { bus: 'voice', off: Math.max(0, s.t0 - .04), dur: s.t1 - s.t0 + .1, vol }); KG.src = p; return p; }
async function kurgu(G, want) {
  const S = G.S; if (!S.f.reelOn) return G.say('Teybin sağ makara yuvası boş. Bant sarılacak bir makara lazım.');
  const known = SHELF.filter(t => S.known[t.id] && t.id !== 'myarin'); if (!known.length) return G.say('Takacak bir makara yok. Raftakilere bakmalıyım.');
  if (want) S.loaded = want; if (!S.loaded || !S.known[S.loaded]) S.loaded = known[0].id; G.save(); G.refresh();
  const d = G.el('div', 'kurgu', `<div class="kh"><b>Kurgu masası</b><span class="lab"></span></div><div class="kt"></div><canvas class="strip" width="1200" height="180"></canvas><div class="kc"><button class="lnk play">▶ Çal</button><button class="lnk cut">✂ Kes</button><span class="kcap" aria-live="polite"></span></div><div class="tray"><span class="tl">Parçalar</span><div class="pcs"></div><button class="lnk lis">Dinle</button><button class="lnk glue">Yapıştır ve sar</button></div>`);
  const cv = d.querySelector('.strip'), cx = cv.getContext('2d'), cap = d.querySelector('.kcap'), pcs = d.querySelector('.pcs'); let sel = null, peaks = null, segs = [], dur = 1, head = -1;
  const chips = () => { const k = d.querySelector('.kt'); k.replaceChildren(); for (const t of known) { const b = G.el('button', 'chip' + (t.id === S.loaded ? ' on' : ''), `${t.d}${t.k ? ' <i>⌂</i>' : ''}${t.s ? `<small>${t.s}</small>` : ''}`); b.onclick = () => { if (t.id === S.loaded) return; stopPlay(G); S.loaded = t.id; G.save(); G.refresh(); G.snd.play('r2r_on', { vol: .5 }); load(); chips(); }; k.append(b); } };
  async function load() {
    const id = S.loaded, t = byId(id); d.querySelector('.lab').innerHTML = `${t.d}${t.k ? ' · <i>⌂</i>' : ''}${t.s ? ' · ' + t.s : ''}`; segs = segsOf(S, id); sel = null; cap.textContent = ''; head = -1;
    if (id === 'mbu') { dur = segs.reduce((a, s) => a + s.dur, 0); peaks = null; const bufs = await Promise.all(segs.map(s => G.snd.load(s.file))); peaks = []; let off = 0; segs.forEach((s, i) => { s.o = off; s.T0 = off + s.t0; s.T1 = off + s.t1; off += s.dur; }); const N = 600; peaks = new Float32Array(N); bufs.forEach((b, i) => { if (!b) return; const ch = b.getChannelData(0), s = segs[i]; for (let j = 0; j < N; j++) { const t0 = j / N * dur - s.o, t1 = (j + 1) / N * dur - s.o; if (t1 < 0 || t0 > s.dur) continue; let m = 0; for (let q = Math.max(0, t0 * b.sampleRate | 0); q < Math.min(ch.length, t1 * b.sampleRate); q += 16) m = Math.max(m, Math.abs(ch[q])); peaks[j] = Math.max(peaks[j], m); } }); }
    else { const b = await G.snd.load(TAPES[id].file); dur = TAPES[id].dur; segs.forEach(s => { s.T0 = s.t0; s.T1 = s.t1; }); const N = 600; peaks = new Float32Array(N); if (b) { const ch = b.getChannelData(0), per = ch.length / N; for (let j = 0; j < N; j++) { let m = 0; for (let q = j * per | 0; q < (j + 1) * per; q += 16) m = Math.max(m, Math.abs(ch[q])); peaks[j] = m; } } }
    draw();
  }
  function draw() {
    const W = cv.width, H = cv.height; cx.clearRect(0, 0, W, H); cx.fillStyle = '#2a1a10'; cx.fillRect(0, 30, W, H - 60); cx.fillStyle = '#3a2516'; cx.fillRect(0, 34, W, 6); cx.fillRect(0, H - 40, W, 6);
    for (const s of segs) { const x0 = s.T0 / dur * W, x1 = s.T1 / dur * W, cut = S.pieces.some(p => p.id === s.id); cx.fillStyle = s === sel ? 'rgba(226,179,93,.32)' : s.k === 'g' ? 'rgba(150,170,180,.12)' : 'rgba(233,223,191,.07)'; cx.fillRect(x0 - 3, 40, x1 - x0 + 6, H - 80); if (cut) { cx.fillStyle = '#c8452c'; cx.fillRect(x0 - 4, 26, 3, H - 52); cx.fillRect(x1 + 1, 26, 3, H - 52); } }
    if (peaks) { cx.fillStyle = '#d8c79a'; const N = peaks.length, mx = Math.max(.05, ...peaks); for (let j = 0; j < N; j++) { const h = peaks[j] / mx * (H - 90) / 2; cx.fillRect(j / N * W, H / 2 - h, Math.max(1, W / N - .6), h * 2 + 1); } }
    if (head >= 0) { cx.fillStyle = '#f1dba6'; cx.fillRect(head / dur * W - 1, 18, 3, H - 36); }
  }
  function segAt(x) { const t = x / cv.getBoundingClientRect().width * dur; let best = null, bd = 1e9; for (const s of segs) { const dd = t < s.T0 ? s.T0 - t : t > s.T1 ? t - s.T1 : 0; if (dd < bd) { bd = dd; best = s; } } return bd < .5 ? best : null; }
  cv.onclick = async e => { const r = cv.getBoundingClientRect(), s = segAt(e.clientX - r.left); stopPlay(G); if (!s) { sel = null; cap.textContent = ''; draw(); return; } sel = s; cap.textContent = s.k === 'g' ? '(gong)' : s.txt; draw(); const id = ++KG.run; const p = await playSegIn(s); if (!p) return; const t0 = performance.now(); (function tick() { if (KG.run !== id) return; const e = (performance.now() - t0) / 1000; head = s.T0 + e; draw(); if (e < s.T1 - s.T0 + .1) requestAnimationFrame(tick); else { head = -1; draw(); } })(); };
  async function playSegIn(s) { if (S.loaded === 'mbu') return playSeg(G, { file: s.file, t0: s.t0, t1: s.t1 }); return playSeg(G, s); }
  d.querySelector('.play').onclick = async () => {
    if (KG.src) { stopPlay(G); head = -1; draw(); return; } const id = ++KG.run; G.snd.loop('r2r', .35, { len: 4, fade: .2 }); const t0 = performance.now();
    if (S.loaded === 'mbu') { (async () => { for (const s of segs) { if (KG.run !== id) return; const p = await G.snd.play(s.file, { bus: 'voice' }); KG.src = p; await p?.ended; } if (KG.run === id) { KG.src = null; G.snd.loop('r2r', 0, { fade: .3, len: 4 }); heard(G, S.loaded); } })(); }
    else { const p = await G.snd.play(TAPES[S.loaded].file, { bus: 'voice' }); KG.src = p; p?.ended.then(() => { if (KG.run === id) { KG.src = null; G.snd.loop('r2r', 0, { fade: .3, len: 4 }); heard(G, S.loaded); } }); }
    (function tick() { if (KG.run !== id) { head = -1; draw(); return; } const e = (performance.now() - t0) / 1000; head = Math.min(dur, e); const s = segs.find(s => head >= s.T0 - .05 && head <= s.T1 + .3); cap.textContent = s ? (s.k === 'g' ? '(gong)' : s.txt) : ''; draw(); if (e < dur + .2) requestAnimationFrame(tick); })();
  };
  d.querySelector('.cut').onclick = () => {
    if (!S.inv.includes('jilet') && !S.f.drawer) return flash('Kesecek bir şeyim yok.'); if (!sel) return flash('Önce dalga çizgisinden bir parça seç.'); if (S.pieces.some(p => p.id === sel.id)) return flash('Bu parçayı zaten kestim.'); if (S.pieces.length >= 6) return flash('Masada yer kalmadı. Bir parçayı çıkar.');
    const s = sel, p = S.loaded === 'mbu' ? { id: s.id, file: s.file, t0: s.t0, t1: s.t1, txt: s.txt, y: byId(S.loaded).d } : { id: s.id, file: s.file, t0: s.t0, t1: s.t1, txt: s.k === 'g' ? '(gong)' : s.txt, y: byId(S.loaded).d };
    S.pieces.push(p); G.save(); G.snd.play('kes'); G.buzz(15); tray(); draw(); if (!S.f.cut1) { G.f('cut1', 1); G.note('kes', 'Jiletle banttan bir parça kestim. Parçalar masada sırayla duruyor; yerlerini değiştirebilirim.'); }
  };
  function flash(t) { cap.textContent = t; cap.classList.remove('fl'); void cap.offsetWidth; cap.classList.add('fl'); }
  function tray() { pcs.replaceChildren(); S.pieces.forEach((p, i) => { const c = G.el('div', 'pc', `<button class="pt">«${p.txt.replace(/[.!]$/, '')}»<small>${p.y}</small></button><span><button aria-label="Sola">◀</button><button aria-label="Sağa">▶</button><button aria-label="Çıkar">✕</button></span>`), [l, r, x] = c.querySelectorAll('span button'); c.querySelector('.pt').onclick = () => { stopPlay(G); playSeg(G, p); cap.textContent = p.txt; }; l.onclick = () => { if (i) { [S.pieces[i - 1], S.pieces[i]] = [S.pieces[i], S.pieces[i - 1]]; G.save(); tray(); } }; r.onclick = () => { if (i < S.pieces.length - 1) { [S.pieces[i + 1], S.pieces[i]] = [S.pieces[i], S.pieces[i + 1]]; G.save(); tray(); } }; x.onclick = () => { S.pieces.splice(i, 1); G.save(); tray(); draw(); }; pcs.append(c); }); if (!S.pieces.length) pcs.append(G.el('span', 'pe', 'Kesilen parçalar burada sıralanır.')); }
  d.querySelector('.lis').onclick = async () => { stopPlay(G); const id = KG.run; for (const p of S.pieces) { if (KG.run !== id) return; cap.textContent = p.txt; const q = await playSeg(G, p); await q?.ended; await G.wait(220); } };
  d.querySelector('.glue').onclick = async () => { if (!S.pieces.length) return flash('Yapıştıracak parça yok.'); stopPlay(G); S.parola = S.pieces.map(p => ({ ...p })); G.give('parola'); G.save(); G.snd.play('yapis'); await G.wait(400); G.snd.play('rewind', { vol: .5 }); flash(`Parçaları sırayla yapıştırıp boş makaraya sardım: ${S.parola.map(p => '«' + p.txt.replace(/[.!]$/, '') + '»').join(' ')}`); if (!S.f.glue1) { G.f('glue1', 1); G.note('glue', 'Kestiğim parçaları yapıştırıp boş makaraya sardım. Makarayı kilide çaldırabilirim.'); } };
  chips(); tray(); await load(); G.snd.play('r2r_on', { vol: .5 }); await G.overlay(d, { onClose: () => { stopPlay(G); G.refresh(); } });
}
function heard(G, id) {
  const S = G.S; S.heard = S.heard || {}; if (S.heard[id]) return; S.heard[id] = 1; G.save();
  const t = { m1997: ['1997', '21 Aralık 1997, saat 21.06’nın kaydı. Babam saymaya başlıyor: bir, iki, üç, dört. Sonra parazit. Kayıt orada bitiyor.'], mbu: ['bugece', 'BU GECE etiketli makara: babamın sesi bu geceyi anlatıyor. Benim yaptıklarımı. En sonda: “Şimdi bodruma iniyor. Sekizinci basamak gıcırdayacak.”'], m1999: ['1999', '1999 yılbaşı: annemin sesi. “Bodrumdan çık artık, yemek soğudu.”'], m1996: ['1996', '1996, Ankara 550 ölçümü. Sonunda da bir gong ve bir kelime var: “Uyan.” Ama etiketinde kapı yok.'] }[id];
  if (t) G.note('h' + t[0], t[1]); if (id === 'mbu') G.say('Bu geceyi anlatıyor. Ben daha yaşamadan.');
}

// ---------- ses kilidi ve kabin
async function speakLock(G) { const S = G.S; if (S.f.open) return G.say('Kilit açık. Yeşil lamba yanıyor.'); G.lock++; try { await G.speak('kd_ac', [[0, 'Aç.']]); G.snd.play('lk_hum'); S.fx = 'red'; G.refresh(); await G.wait(700); await G.speak('lk_sen', [[0, '“Sen değilsin.”']]); S.fx = null; G.refresh(); if (!S.f.lockTry) { G.f('lockTry', 1); G.note('kilit', 'Kabinin kapısındaki pirinç kutu bir ses kilidi. Konuştum; babamın sesiyle cevap verdi: “Sen değilsin.” Kapı yalnız onun sesini tanıyor.'); await G.say('Babamın sesi. Kapı yalnız onu tanıyor.'); } } finally { G.lock--; } }
async function playLock(G) {
  const S = G.S; if (S.f.open) return G.say('Kilit zaten açık.'); if (!S.parola?.length) return G.say('Makara boş.'); G.lock++; try {
    if (G.view !== 'kilit') await G.go('kilit', { zoom: .25 }); G.snd.play('r2r_on', { vol: .6 }); G.snd.play('lk_hum'); await G.wait(500);
    for (const p of S.parola) { G.say(p.txt, { cls: 'voice', ms: 1400, keep: true }); const q = await playSeg(G, p); await q?.ended; await G.wait(240); }
    await G.wait(400); const ids = S.parola.map(p => p.id).join(), ok = ids === WORDS.map(w => w + ':w').join();
    if (ok) {
      await G.speak('lk_ok', [[0, '“Geç.”']]); G.snd.play('bolt'); G.buzz(40); S.f.open = 1; G.drop('parola'); G.save(); await G.refresh(); G.snd.play('kayit_on', { vol: .6 });
      G.note('acik', 'Kapı açıldı. Babamın sesiyle, kelime kelime: “Deniz. Oyun bitti. Çık.” Yirmi dokuz yıl boyunca bana söyleyemediği cümle.'); await G.say(['“Deniz. Oyun bitti. Çık.”', 'Kapının üstündeki KAYIT yazısı kırmızı yandı.']);
    } else {
      S.fx = 'red'; G.refresh(); await G.speak('lk_no', [[0, '“Hayır.”']]); S.fx = null; G.refresh(); S.ltries = (S.ltries || 0) + 1; G.save();
      const w = S.parola.filter(p => /:w$/.test(p.id) && WORDS.includes(p.id.split(':')[0])), extra = S.parola.length - w.length;
      G.say(extra ? 'Araya başka bir şey karışmış.' : w.length < 4 ? 'Eksik. Dört kelime olmalı.' : 'Kelimeler doğru, sırası değil.');
    }
  } finally { G.lock--; }
}
async function enterBooth(G) { if (!G.S.f.open) return G.say('Kapı kilitli.'); G.snd.play('door', { vol: .6 }); await G.go('kayit', { zoom: .25 }); }
async function record(G) {
  const S = G.S; if (S.f.script) return G.say('Kaydettim. Makara geri sarıldı.'); if (!S.f.tapeB) return G.say('Teyp boş. Kaydedecek bir makara yok.');
  G.lock++; G.cine = true; G.hud(); let a; try {
    G.snd.play('r2r_on', { vol: .6 }); await G.wait(400); G.snd.loop('r2r', .3, { len: 4 }); await G.say('Kayıt tuşu kırmızı yanıyor.');
    a = await G.ask('Kâğıtta benim yazımla üç satır var.', ['Yazanı oku', 'Son cümleyi değiştir', 'Sus']); S.f.script = ['oku', 'degis', 'sus'][a]; G.save();
    if (a === 0) await G.speak('kb_oku', [[0, 'Deniz.'], [1.3, 'Eğer bunu dinliyorsan, yine unuttun.'], [4.6, 'Sakın aynaya bakma.']]);
    else if (a === 1) await G.speak('kb_degis', [[0, 'Deniz.'], [1.3, 'Eğer bunu dinliyorsan, yine unuttun.'], [4.6, 'Aynaya bak.']]);
    else { G.snd.play('breath', { vol: .5 }); await G.say('(nefes)', { cls: 'sound', ms: 3200 }); await G.wait(3500); }
    G.snd.loop('r2r', 0, { fade: .3, len: 4 }); G.snd.play('r2r_off'); await G.wait(500); G.snd.play('rewind', { vol: .7 }); await G.say('(makara geri sarılıyor)', { cls: 'sound', ms: 2000 }); await G.wait(400);
    if (a === 1) await G.speak('kb_degis_t', [[.2, 'Deniz.'], [1.3, 'Eğer bunu dinliyorsan, yine unuttun.'], [4.4, 'Aynaya bak.']]);
    else await G.speak('v_note', [[.3, 'Deniz.'], [1.4, 'Eğer bunu dinliyorsan, yine unuttun.'], [5.2, 'Sakın aynaya bakma.']]);
    G.note('kayit', a === 0 ? 'Kâğıttakini okudum. Geri sardığımda makarada, telefonumdaki kaydın aynısı vardı. Bunu ben kaydetmişim.' : a === 1 ? 'Son cümleyi değiştirdim: “Aynaya bak.” Geri sardığımda makarada yeni cümle vardı. Bir şey değişti.' : 'Hiçbir şey söylemedim. Geri sardığımda makarada yine benim sesim vardı: “Yine unuttun.”');
    await G.say(a === 0 ? 'Telefonumdaki kayıt. Benim sesim. Bu gece kaydedilmiş.' : a === 1 ? 'Bu, telefonumdaki kayıt değil. Bir şey değişti.' : 'Hiçbir şey söylemedim. Ama makarada benim sesim var.');
    await G.wait(900); S.f.fig = 1; G.save(); await G.refresh(); G.snd.play('breath', { vol: .35 }); await G.say('(camın ardında biri duruyor)', { cls: 'sound', ms: 2400 }); await G.wait(1800);
    await G.say(['Arşivin ortasında. Sırtı bana dönük.', 'Kulaklık takmış. Kablosu babamın teybine gidiyor.', 'Dinliyor.']); await G.wait(1200);
    G.snd.stopAll(1.2); G.snd.play('switch3', { vol: .5 }); await G.anim(1600, k => G.gfx.s.fade = 1 - k); S.f.end = 1; G.save(); G.snd.play('boom', { vol: .7 });
  } finally { G.cine = false; G.lock--; }
  await G.wait(2200); endCard(G);
}
async function endCard(G) {
  const S = G.S, m = Math.max(1, Math.round(S.time / 60)); G.V = null; G.snd.loop('mus_box', .6, { bus: 'mus', fade: 4 });
  const d = G.el('div', 'end', `<div><h2>EŞİK</h2><p>3. bölümün sonu.<br>Kayıt Odası</p></div><div class="side"><dl><dt>Kayıt</dt><dd>${{ oku: 'Yazanı okudun.', degis: 'Son cümleyi değiştirdin.', sus: 'Sustun.' }[S.f.script] || '—'}</dd><dt>Bu gece</dt><dd>${S.heard?.mbu ? 'Babanın anlattığını dinledin.' : 'O makarayı dinlemedin.'}</dd><dt>1997</dt><dd>${S.heard?.m1997 ? 'Saymaya başladığını duydun.' : 'Dinlemedin.'}</dd><dt>İzler</dt><dd>${S.iz.length}/7</dd><dt>İpucu</dt><dd>${S.hints || 'Kullanmadın'}</dd><dt>Süre</dt><dd>${m} dakika</dd></dl><p>Seçimlerin kaydedildi, sonraki bölümler bunları hatırlayacak.</p></div>`), n = G.el('button', 'pbtn', '4. bölüme geç: Diğer Deniz'), b = G.el('button', 'lnk', 'Ana menü');
  const keep = () => { G.closeOv(); S.over = true; G.store.set('esik.karne.3', { script: S.f.script, bu: !!S.heard?.mbu, y1997: !!S.heard?.m1997, kart: !!S.f.coat, iz: S.iz, hints: S.hints, time: S.time }); G.store.del('esik.kayit.1'); G.snd.stopAll(1); };
  n.onclick = () => { keep(); G.begin(4); }; b.onclick = () => { keep(); G.title(); }; d.lastChild.append(n, b); G.overlay(d, { noX: true, bg: '#030504' });
}
async function tapeCard(G, i) {
  const S = G.S, t = SHELF[i]; S.known[t.id] = 1; G.save(); G.snd.play('pickup', { vol: .6 });
  const d = G.el('div', 'tapecard', `<div class="tb${t.wet ? ' wet' : ''}"><div class="tl"><b>${t.d}</b>${t.s ? `<span>${t.s}</span>` : ''}${t.k ? '<i>' + DOORSVG + '</i>' : ''}</div></div><p>${t.wet ? 'Etiketin mürekkebi hâlâ ıslak. Yarının tarihi.' : t.k ? 'Etiketin köşesinde kalemle bir kapı çizilmiş.' : 'Babamın yazısı.'}</p>`), row = G.el('div', 'rowb');
  if (t.wet) { if (!S.f.yarinT) { const b = G.el('button', 'lnk', 'Yanıma al'); b.onclick = () => { G.closeOv(); S.f.yarinT = 1; G.give('yarin'); G.save(); G.say('Islak etiketli makarayı yanıma aldım. Boş olmalı.'); G.note('yarin', 'Rafta yarının, 22 Aralık 2026’nın tarihli bir makara var. Etiketin mürekkebi hâlâ ıslak. İçi boş.'); }; row.append(b); } }
  else { const b = G.el('button', 'lnk', 'Kurgu masasına götür'); b.onclick = async () => { G.closeOv(); await G.wait(250); if (G.view !== 'masa') await G.go('masa', { zoom: .15 }); kurgu(G, t.id); }; row.append(b); }
  d.append(row); await G.overlay(d);
  if (t.k && WORDS.every(w => S.known[w]) && !S.f.four) { G.f('four', 1); G.note('dort', 'Kapı işaretli dört makara: 1998, 2005, 2013, 2025. Hepsi 21 Aralık.'); }
}

// ---------- görünümler
const views = {
  G: { room: 'merdiven', img: () => close('G'), lightLevel: () => 1, steady: true, enter(G) { G.snd.loop('r2r', G.S.f.down ? 0 : .12, { len: 4, fade: 1 }); },
    hs: S => [{ r: 'bodrum', on: G => G.S.f.unlocked ? descend(G) : G.say('Bodrum kapısı. Altından bir bant sesi geliyor.'), use: { bodrum: descend } }, { r: 'up', on: T('Yukarıda kimse yok. Ses aşağıdan geliyor.') },
      { r: 'street', on: T('Sokak kapısının ardında yine hiçbir şey yok.') }, { r: 'panel', pad: 10, on: T('Yedi zil, yedisinde de aynı ad. Bu gece yeterince çaldım.') }, { r: 'mail', on: T('07’nin kutusu açık, içi boş.') }, { r: 'notice', on: T('Bodrum anahtarı yönetimdedir.') }] },
  AN: room('AN', 'N', ['AW', 'AE'], { o: { patches: S => [S.f.open && 'AN_open'].filter(n => n && ASSETS.patch[n]), glow: G => G.S.f.open && vis('AN', 'sign') ? [.9, gr(G, 'AN', 'sign')] : null } }),
  AE: room('AE', 'E', ['AN', 'AS'], { o: { patches: S => [S.f.reel && 'AE_reel'].filter(n => n && ASSETS.patch[n]) } }),
  AW: room('AW', 'W', ['AS', 'AN'], { o: { draw(c, G) { if (!G.S.iz.includes('tezgah')) mark(c, ...IZ.tezgah, 1.1, .45); } }, hs: S => [izHs('tezgah', ...IZ.tezgah)] }),
  AS: room('AS', 'S', ['AE', 'AW'], { o: { patches: S => [S.f.reel && 'AS_reel'].filter(n => n && ASSETS.patch[n]), draw(c, G) { if (!G.S.iz.includes('merdiven')) mark(c, ...IZ.merdiven, 1.1, .45); } }, hs: S => [izHs('merdiven', ...IZ.merdiven)] }),
  masa: { face: 'N', room: 'oda', back: 'AN', img: () => close('masa'), lightLevel: lit, zoom: [1000, 450, 1.04], patches: S => [S.f.reelOn && 'masa_r', S.loaded && S.f.reelOn && 'masa_l', S.f.drawer && 'masa_open'].filter(Boolean),
    draw(c, G) { if (!G.S.iz.includes('masa')) mark(c, ...IZ.masa, 1.1, .45); },
    hs: S => [izHs('masa', ...IZ.masa), ...['body', 'head', 'vu', 'knob', 'spL', ...[0, 1, 2, 3, 4, 5].map(i => 'k' + i)].map(k => ({ r: k, z: k[0] === 'k' ? 5 : 3, pad: 6, on: G => kurgu(G), use: { makara: mountReel, yarin: T('Bu teyp kayıt yapmıyor; kayıt kafası sökülmüş. Yalnız çalıyor.') } })),
      { r: 'spR', z: 6, pad: 16, on: G => G.S.f.reelOn ? kurgu(G) : G.say('Sağ makara yuvası boş.'), use: { makara: mountReel } }, { r: 'defter', z: 2, on: notebook }, { r: 'splice', z: 4, pad: 10, on: T('Kesme bloğu. Bandı oluğa yatırıp jiletle çapraz kesersin.') },
      { r: 'pen', z: 4, pad: 8, on: T('Yağlı kalem. Bandın üstüne işaret koymak için.') }, { r: 'drawer', z: 2, on: G => G.S.f.drawer ? G.say('Çekmece boş.') : G.say('Çekmece kilitli. Küçük bir anahtar deliği var.'), use: { anahtarc: openDrawer } }, { r: 'keyhole', z: 6, pad: 14, when: S => !S.f.drawer, on: T('Küçük bir anahtar deliği.'), use: { anahtarc: openDrawer } },
      { r: 'drawer2', on: T('Alt çekmece: boş makara kutuları ve eski faturalar.') }, { r: 'lamp', on: T('Lamba masayı sıcak bir halkayla aydınlatıyor.') }, { r: 'phones', z: 2, on: T('Kulaklık. Babam bunu her gece takmış olmalı.') }, { r: 'window', on: G => G.say(G.S.f.open ? 'Kabinin kırmızı ışığı camdan sızıyor.' : 'Camın ardında karanlık bir kabin.') }] },
  raf: { face: 'E', room: 'oda', back: 'AE', img: () => close('raf'), lightLevel: lit, zoom: [1000, 450, 1.03],
    draw(c, G) { const S = G.S; c.save(); SHELF.forEach((t, i) => { const r = G.R('raf', 't' + i), w = r[2] - r[0], h = r[3] - r[1], x0 = r[0] + w * .2, y0 = r[1] + h * .25, lw = w * .64, lh = h * .32; c.fillStyle = t.wet ? '#d4cdb4' : '#ddd3b2'; c.fillRect(x0, y0, lw, lh); c.fillStyle = t.wet ? '#24264a' : '#2a2014'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${lh * .38}px Deniz`; c.fillText(t.d, x0 + lw / 2, y0 + lh * .36); if (t.s) { c.font = `${lh * .26}px Forum`; c.fillText(t.s, x0 + lw / 2, y0 + lh * .74); } if (t.wet) { c.globalAlpha = .35; c.fillStyle = '#3a3a6a'; c.beginPath(); c.ellipse(x0 + lw * .62, y0 + lh * .55, lw * .12, lh * .2, 0, 0, 7); c.fill(); c.globalAlpha = 1; } if (t.k) mark(c, x0 + lw * .88, y0 + lh * .75, lh * .016, .9, '#2a2014'); }); if (!S.iz.includes('raf')) mark(c, ...IZ.raf, 1.1, .45); c.restore(); },
    hs: S => [izHs('raf', ...IZ.raf), ...SHELF.map((t, i) => ({ r: 't' + i, pad: 4, on: G => tapeCard(G, i) })), { r: 'spines', on: T('Yüzlerce makara. Sırtlarında yalnız tarih var.') }] },
  kilit: { face: 'N', room: 'oda', back: 'AN', img: () => close('kilit'), lightLevel: lit, patches: S => S.f.open ? ['kilit_open'] : [],
    glow: G => G.S.f.open ? [.9, gr(G, 'kilit', 'green')] : G.S.fx === 'red' ? [.9, gr(G, 'kilit', 'red')] : null,
    draw(c, G) { if (!G.S.iz.includes('kilit')) mark(c, ...IZ.kilit, 1.1, .45); },
    hs: S => [izHs('kilit', ...IZ.kilit), { r: 'grille', z: 4, pad: 10, on: speakLock, use: { parola: playLock } }, { r: 'slot', z: 6, pad: 16, on: T('Üstte küçük bir makara yuvası. Kilit bant okuyor.'), use: { parola: playLock, makara: T('Boş makara. Üstünde ses yok.') } },
      { r: 'box', z: 1, on: speakLock, use: { parola: playLock } }, { r: 'vu', z: 5, on: T('Bir ses göstergesi. İğnesi sıfırda titriyor.') }, { r: 'red', z: 6, pad: 12, on: T('Kırmızı lamba.') }, { r: 'green', z: 6, pad: 12, on: G => G.say(G.S.f.open ? 'Yeşil lamba yanıyor.' : 'Yeşil lamba sönük.') },
      { r: 'plate', z: 3, on: T('Pirinç levha: SES KİLİDİ. H. A. 1998.') }, { r: 'door', on: G => G.S.f.open ? enterBooth(G) : G.say('Deri kaplı, ağır bir kapı. Kolu dönmüyor.') }] },
  kayit: { face: 'S', room: 'kabin', back: 'AN', img: () => close('kayit'), lightLevel: () => 1, steady: true, patches: S => [S.f.tapeB && 'kayit_tape', S.f.fig && 'kayit_fig'].filter(Boolean),
    enter(G) { G.snd.loop('amb_kabin', .5, { len: 12 }); G.snd.loop('amb_bodrum', .15, { len: 20 }); if (!G.S.f.booth) { G.f('booth', 1); G.say(['Kabin. Duvarlar deriyle kaplı, ses hiç yankılanmıyor.', 'Mikrofonun önünde bir nota sehpası, üstünde bir kâğıt.']); } }, leave(G) { G.snd.loop('amb_kabin', 0, { fade: .6, len: 12 }); },
    draw(c, G) { if (!G.S.iz.includes('kabin')) mark(c, ...IZ.kabin, 1.1, .4, '#cfa890'); },
    hs: S => [izHs('kabin', ...IZ.kabin), { r: 'mic', z: 2, on: record, use: { yarin: mountYarin } }, { r: 'sheet', z: 4, pad: 8, on: async G => { await G.sheet('deniz', '<p>Deniz.</p><p>Eğer bunu dinliyorsan, yine unuttun.</p><p>Sakın aynaya bakma.</p>'); G.say('Benim yazım. Bunu hiç yazmadım.'); } },
      { r: 'rec', z: 3, on: G => G.S.f.tapeB ? G.say('Islak etiketli makara takılı. Kayıt tuşu bekliyor.') : G.say('Kabinin teybi. Kayıt kafası yerinde. Sol yuva boş.'), use: { yarin: mountYarin } }, { r: 'window', on: G => G.say(G.S.f.fig ? 'Camın ardında biri dinliyor.' : 'Camın ardında arşiv. Masa, sandalye, raflar.') }, { r: 'stand', z: 1, on: G => G.say('Nota sehpası. Üstünde benim yazımla bir kâğıt.'), use: { yarin: mountYarin } }] }
};
async function mountYarin(G) { const S = G.S; if (S.f.tapeB) return; G.drop('yarin'); S.f.tapeB = 1; G.save(); G.snd.play('r2r_on', { vol: .6 }); await G.refresh(); G.say('Islak etiketli makarayı kabindeki teybe taktım. Kayıt tuşu kırmızı.'); }
async function descend(G) {
  const S = G.S; G.lock++; try {
    if (!S.f.unlocked) { G.snd.play('keyturn'); await G.wait(700); S.f.unlocked = 1; G.drop('bodrum'); G.save(); await G.say(['Bu sefer döndü.', 'İçeriden tutan bırakmış.']); }
    G.snd.play('door'); await G.wait(500); G.snd.loop('r2r', 0, { fade: .5, len: 4 }); G.snd.play('steps'); await G.wait(900); G.snd.play('stair8', { vol: .8 }); G.say('(bir basamak gıcırdadı)', { cls: 'sound', ms: 1600 }); await G.wait(800);
  } finally { G.lock--; }
  await G.go('AN', { zoom: .1 }); if (!S.f.down) { G.f('down', 1); G.note('bodrum', 'Bodruma indim. Bant sesi ben inince kesildi. Kimse yok.'); await G.say(S.f.light ? 'Bodrum.' : ['Zifiri karanlık. Fenerimi açtım.', 'Bant sesi kesildi. Kimse yok.']); }
}

// ---------- telefon
const MSG = 'Bu gece uyursan, yarın seni kimse hatırlamayacak.', bub = (t, me, tm) => `<div class="bub ${me ? 'me' : ''}">${t}<time>${tm}</time></div>`, backI = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
async function phone(G) {
  const S = G.S; document.querySelector('#bPhone').classList.remove('new'); const p = G.el('div', 'ph'); const bar = '<div class="st"><span>Servis yok</span><span class="low">%5</span></div>';
  const home = () => { p.innerHTML = `${bar}<div class="clock">03:07</div><div class="date">21 Aralık</div><div class="sp"></div>`; const app = (t, s, n, fn) => { const b = G.el('button', 'app', `${s}<span>${t}</span><small>${n || ''}</small>`); b.onclick = fn; p.append(b); };
    app('Mesajlar', '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>', '', msgs); app('Ses kayıtları', '<svg viewBox="0 0 24 24"><path d="M12 4v10M9 6v6a3 3 0 0 0 6 0V6a3 3 0 0 0-6 0zM6 12a6 6 0 0 0 12 0M12 18v3"/></svg>', '', recs); app('Fener', '<svg viewBox="0 0 24 24"><path d="M8 3h8l-1 6v12H9V9z"/></svg>', S.torch ? 'Açık' : 'Kapalı', () => { S.torch = !S.torch; G.snd.play('beam'); G.light(); G.save(); home(); }); };
  const hd = t => { p.innerHTML = `${bar}<div class="hd"><button aria-label="Geri">${backI}</button>${t}</div>`; p.querySelector('.hd button').onclick = home; };
  const msgs = () => { hd('Ben'); p.insertAdjacentHTML('beforeend', bub(MSG, 0, '03:07') + bub(MSG, 1, 'Okundu, 03:07') + '<div class="sp"></div>'); };
  const recs = () => { hd('Ses kayıtları'); const rec = (n, file, subs, dur) => { const b = G.el('button', 'app', `<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg><span>${n}</span><small>${dur}</small>`); b.onclick = async () => { b.classList.add('playing'); await G.speak(file, subs); b.classList.remove('playing'); }; p.append(b); }; rec('Kayıt 1', 'v_note', [[.3, 'Deniz.'], [1.4, 'Eğer bunu dinliyorsan, yine unuttun.'], [5.2, 'Sakın aynaya bakma.']], '0:08'); if (S.k1.looked) rec('Kayıt 2', 'v_looked', [[.2, 'Baktın.']], '0:01'); p.append(G.el('div', 'sp')); };
  home(); await G.overlay(p, { onClose: () => { G.hush(); G.voice?.stop(); } });
}

export const chapter = {
  id: 3, views, phone, own: n => /^(A[NEWS]_|A[NEWS]$|masa|raf_|kilit|kayit|G_|ph3_|ic_(makara|parola|yarin|anahtarc|jilet|kart|bodrum))/.test(n),
  izText: 'Bodrumda, kapı biçiminde yedi küçük çizik var. Babam da bu işareti biliyormuş.',
  preload: ['knock', 'steps', 'door', 'pickup', 'paper', 'keyturn', 'stair8', 'switch3', 'r2r_on', 'r2r', 'kes', 'yapis', 'gong'],
  fresh(store) { const k1 = store?.get('esik.karne.1') || { looked: false, name: false, iz: [], code: '427' }, k2 = store?.get('esik.karne.2') || { son: false, face: false, answered: false }; return { v: 1, ch: 3, view: 'G', era: 'now', torch: true, inv: ['bodrum'], pinv: [], f: {}, notes: [], iz: [], hint: {}, hints: 0, time: 0, k1, k2, known: {}, pieces: [], parola: null, loaded: null, heard: {} }; },
  items: {
    bodrum: { n: 'Bodrum anahtarı', d: 'Kumbaradan çıkan anahtar. Etiketinde BODRUM yazıyor.' },
    makara: { n: 'Boş makara', d: 'Üstünde bant yok. Teybin sağ yuvasına uyar.' },
    anahtarc: { n: 'Küçük anahtar', d: 'Babamın paltosunun cebinden. Bir çekmeceye ya da kutuya ait.' },
    jilet: { n: 'Jilet ve yapışkan bant', d: 'Bant kesmek ve birleştirmek için.' },
    parola: { n: 'Parola makarası', d: S => S.parola?.length ? `Yapıştırdığım parçalar: ${S.parola.map(p => '«' + p.txt.replace(/[.!]$/, '') + '»').join(' ')}` : 'Boş.', act: S => [['Kilide çaldır', playLock]] },
    yarin: { n: 'Yarının makarası', d: 'Etiketinde 22.12.2026. Mürekkebi hâlâ ıslak. İçi boş.', act: () => [['Kabindeki teybe tak', G => G.view === 'kayit' ? mountYarin(G) : G.say('Bunu kaydedecek bir teyp lazım. Masadaki teybin kayıt kafası sökük.')]] },
    kart: { n: 'Ziyaretçi kartı', d: 'Kat 7, Yatak 07. 22 Aralık. Saat 07.00 ile 09.07 arası.' }
  },
  combine(G, a, b) { const is = (x, y) => (a === x && b === y) || (a === y && b === x); if (is('jilet', 'yarin')) return () => G.say('Boş bir bandı kesmenin anlamı yok.'); if (is('makara', 'parola')) return () => G.say('Parçaları kurgu masasında yapıştırıyorum.'); return null; },
  traces: { merdiven: 'Bodrum merdiveninin dibinde.', tezgah: 'Radyo tezgâhının üstündeki duvarda.', raf: 'Arşiv rafının direğinde.', masa: 'Kurgu masasının üstünde.', kilit: 'Ses kilidinin altında.', kabin: 'Kabinin duvarında.', palto: 'Babamın paltosunun astarında.' },
  steps: [
    { id: 'inis', done: S => S.f.down, h: ['Aşağıdan, bodrumdan bir bant sesi geliyor.', 'Bodrum kapısı giriş katında. Anahtarı bende.', 'Giriş katındaki bodrum kapısına bodrum anahtarını kullan.'] },
    { id: 'isik', done: S => S.f.light, h: ['Burası zifiri karanlık.', 'Merdivenin dibinde bir ışık anahtarı olmalı.', 'Güneye, merdivene dön; merdivenin sağındaki beyaz porselen anahtarı çevir.'] },
    { id: 'kilit', done: S => S.f.lockTry, h: ['Kuzeyde, camın yanında deri kaplı bir kapı var.', 'Kapının yanındaki pirinç kutu bir ses kilidi.', 'Kilidin yuvarlak ızgarasına dokun ve konuş.'] },
    { id: 'defter', done: S => S.f.defter, h: ['Kilit babamın sesini istiyor.', 'Babamın masasında bir defter açık duruyor.', 'Kuzeydeki masaya yaklaş, sağdaki defteri oku.'] },
    { id: 'makara', done: S => S.f.reelOn, h: ['Teybin sağ makara yuvası boş; bant sarılacak boş bir makara lazım.', 'Rafların en üstünde kutusuz bir makara var. Rafa bir merdiven dayalı.', 'Doğudaki merdivene dokun, üst raftaki boş makarayı al, masadaki teybin sağ yuvasına kullan.'] },
    { id: 'jilet', done: S => S.f.drawer, h: ['Bandı kesmek için bir şey lazım.', 'Masanın çekmecesi kilitli. Anahtarı babamın üstünde olurdu.', 'Güneydeki paltoya dokun, cebindeki küçük anahtarı masanın çekmecesine kullan.'] },
    { id: 'bantlar', done: S => WORDS.every(w => S.known[w]), h: ['Defter dört kelimeli makaradan söz ediyor.', 'Kelimeli makaraların etiketinde kapı işareti var, benim çiziklerim gibi.', 'Raftaki kutulara tek tek bak: 1998, 2005, 2013 ve 2025 tarihlilerde kapı işareti var.'] },
    { id: 'kes', done: S => WORDS.every(w => S.pieces.some(p => p.id === w + ':w')) || S.f.open, h: ['Her kelime kaydın sonunda, gongdan hemen sonra.', 'Kurgu masasında makarayı tak, dalga çizgisinde gongdan sonraki son parçaya dokun, jiletle kes.', 'İşaretli dört makaranın her birinden gongdan sonraki son parçayı kes: «Deniz», «Oyun», «Bitti», «Çık».'] },
    { id: 'sira', done: S => (S.parola || []).map(p => p.id).join() === WORDS.map(w => w + ':w').join() || S.f.open, h: ['Parçalar doğru sırada olmalı; araya başka bir şey girmemeli.', 'Defter: kelimeler kaydedildikleri sırayla. Etiketlerdeki yıllara bak.', 'Masada sırayla: 1998 «Deniz», 2005 «Oyun», 2013 «Bitti», 2025 «Çık». Fazlasını çıkar, sonra “Yapıştır ve sar”.'] },
    { id: 'kapi', done: S => S.f.open, h: ['Parola makarası hazır.', 'Ses kilidinin üstünde küçük bir makara yuvası var.', 'Parola makarasını kilide kullan.'] },
    { id: 'yarin', done: S => S.f.end, h: ['Kabinde bir mikrofon ve kaydeden bir teyp var.', 'Rafta etiketi ıslak, yarının tarihli boş bir makara vardı.', 'Raftaki 22.12.2026 makarasını yanına al, kabindeki teybe kullan, mikrofona dokun.'] }
  ],
  ambient(G) { const S = G.S, n = G.snd, v = G.view || S.view, down = DOWN.includes(v); n.loop('amb_bodrum', down ? .7 : v === 'kayit' ? .15 : 0, { len: 20, fade: 1.6 }); n.loop('amb_stair', v === 'G' ? .6 : 0, { len: 18, fade: 1.6 }); n.loop('bulbhum', down && S.f.light ? .25 : 0, { len: 4, fade: 1 }); },
  onView(G) { this.ambient(G); },
  async intro(G) {
    G.lock++; G.cine = true; await G.go('G', { cut: true }); G.hud(); G.gfx.s.fade = 0; G.overlay(G.el('div', 'card', '<p>3. bölüm</p><h2>Kayıt Odası</h2>'), { noX: true, bg: '#000' }); G.snd.play('boom', { vol: .4 }); await G.wait(2600);
    for (let i = 0; i < 3; i++) { G.snd.play('knock', { vol: .9 }); await G.wait(560); } await G.wait(700); G.snd.play('door', { vol: .7 }); await G.wait(900); G.closeOv(); chapter.ambient(G); G.snd.loop('r2r', .12, { len: 4 }); await G.anim(2400, k => G.gfx.s.fade = k); G.cine = false; G.hud(); G.lock--; G.save();
    G.note('start', 'Üç vuruştan sonra 06’nın kapısını açtım. Merdivende kimse yoktu, ışık yanıyordu. Aşağıdan, bodrumdan bir bant sesi geliyor.'); await G.say(['Kapıyı açtığımda merdivende kimse yoktu.', 'Işık yanıyordu. Aşağıdan, bodrumdan bir bant sesi geliyor.']);
  }
};
