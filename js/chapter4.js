// 4. BÖLÜM: DİĞER DENİZ. Hastane, 7. kat, 707. Aynanın iki yanı: A (sabah 08.53) ve B (gece 03.07, ayna görüntüsü).
// Kurallar: iki taraftaki açık/kapalı durumlar terstir (jaluzi, çekmece, boş yatağın lambası); eşya aynadan geçmez;
// bir tarafta kapatılan çekmecedeki şey, öbür tarafta açılan çekmecede bekler.
import { ASSETS } from './assets.js';
const T = (...l) => G => G.say(l);
const mark = (c, x, y, s, a = .5, col = '#d8caa0') => { c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round'; for (const [o, k] of [[1.6, '#000000'], [0, col]]) { c.globalAlpha = a * (o ? .8 : 1); c.strokeStyle = k; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-9 + o, 14 + o); c.lineTo(-9 + o, -14 + o); c.lineTo(9 + o, -14 + o); c.lineTo(9 + o, 14 + o); c.moveTo(3 + o, 2 + o); c.lineTo(3.4 + o, 2.4 + o); c.stroke(); } c.restore(); };
const izHs = (id, x, y, when) => ({ id: 'iz' + id, z: 9, r: [x - 26, y - 30, x + 26, y + 30], when: S => !S.iz.includes(id) && (!when || when(S)), on: G => G.trace(id) });
const IZ = { koridor: [300, 470], tahta: [380, 760], kapi: [1040, 520], komodin: [660, 640], gece: [1640, 520], pencere: [1875, 560] };
const DOORSVG = '<svg viewBox="0 0 60 80" style="width:60%;height:60%;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round"><path d="M12 72V10h36v62M36 12v60"/></svg>';
const vis = (v, k) => { const r = ASSETS.rect[v]?.[k]; if (!r) return false; const w = r[2] - r[0], h = r[3] - r[1]; if (w > 1.1 || h > 1.25) return false; const cw = Math.min(1, r[2]) - Math.max(0, r[0]), ch = Math.min(1, r[3]) - Math.max(0, r[1]); return cw > .006 && ch > .008 && cw * ch >= .3 * w * h; };
const has = (v, k) => !!ASSETS.rect[v]?.[k];
const pc = (v, k) => { const r = ASSETS.rect[v][k]; return [(r[0] + r[2]) / 2 * 2000, (r[1] + r[3]) / 2 * 900, (r[2] - r[0]) / 2 * 2000, (r[3] - r[1]) / 2 * 900]; };

// ---------- ters bağlı durumlar
const blindsB = S => !S.f.blindsA, drwB = S => !S.f.drwA, lampB = S => !S.f.l1A;
const START_CLK = 8 * 60 + 53, GOAL = 2 * 60 + 53;            // buradaki saat 08.53; karşıda 03.07 görünür. Hedef: karşıda 09.07.
const hm = m => { const h = Math.floor(m / 60) % 12 || 12, mm = m % 60; return `${h}.${String(mm).padStart(2, '0')}`; };
const mirrorClk = m => (720 - m) % 720;

function drawClock(c, cx, cy, rx, ry, m, col = '#262a26') {
  c.save(); c.translate(cx, cy); c.strokeStyle = col; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, s = Math.sin(a), k = -Math.cos(a), r0 = i === 0 ? .66 : .78; c.lineWidth = Math.max(1.2, rx * (i === 0 ? .1 : .05)); c.beginPath(); c.moveTo(s * rx * r0, k * ry * r0); c.lineTo(s * rx * .9, k * ry * .9); c.stroke(); }
  const hand = (a, L, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(-Math.sin(a) * rx * .1, Math.cos(a) * ry * .1); c.lineTo(Math.sin(a) * rx * L, -Math.cos(a) * ry * L); c.stroke(); };
  hand(m / 720 * Math.PI * 2, .5, Math.max(2, rx * .09)); hand((m % 60) / 60 * Math.PI * 2, .78, Math.max(1.5, rx * .055));
  c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, rx * .06, ry * .06, 0, 0, 7); c.fill(); c.restore();
}
function clockOnWall(v) { return (c, G) => { if (!has(v, 'clock')) return; const [x, y, rx, ry] = pc(v, 'clock'); drawClock(c, x, y, rx * .86, ry * .86, G.S.clk); }; }

// ---------- sıcak noktalar
function roomHs(v, B) {
  const L = [], add = (k, h) => { if (vis(v, k)) L.push(Object.assign({ r: k }, h)); }, z = (B ? 'b' : '');
  add('window', { on: G => G.go('Hpe' + z, { zoom: .2 }) }); add('blinds', { z: 2, on: G => G.go('Hpe' + z, { zoom: .2 }) }); add('sill', { z: 1, on: G => G.go('Hpe' + z, { zoom: .2 }) });
  add('kd2', { z: 3, on: G => G.go('Hko' + z, { zoom: .25 }), use: { anahtar7: G => G.go('Hko' + z, { zoom: .25 }) } }); add('drawer', { z: 4, on: G => G.go('Hko' + z, { zoom: .25 }) });
  add('chart', { z: 5, pad: 12, on: chart }); add('wb', { on: board }); add('clock', { z: 6, pad: 18, on: clock });
  add('monitor', { z: 4, pad: 10, on: G => G.say(G.S.side === 'B' ? ['Monitörde çizgi sağdan sola akıyor.', 'Her vuruş, gelmeden önce duyuluyor.'] : ['Nabız 52. Düz, sakin bir çizgi.', 'Dosyaya göre gece 03.07’de bir kez sıçramış.']) });
  add('iv', { z: 2, on: G => G.say(G.S.side === 'B' ? 'Serum. Damlalar yukarı doğru düşüyor.' : 'Serum damlıyor. Yavaş, düzenli.') });
  add('curtain', { on: T('Yatakların arasındaki perde. Yarıya kadar çekilmiş.') }); add('chair', { z: 2, on: G => G.say(G.S.side === 'B' ? 'Ziyaretçi sandalyesi. Soğuk.' : 'Ziyaretçi sandalyesi. Ilık. Biri az önce kalkmış.') });
  add('kd1', { z: 2, on: T('Öbür komodin. Boş.') }); add('switch', { z: 6, pad: 20, on: G => G.say(G.S.side === 'B' ? 'Düğme boşa dönüyor.' : 'Tavan ışıkları. Sabahları yakılmıyormuş.') });
  add('lamp1', { z: 7, pad: 22, on: lamp }); add('lamp2', { z: 7, pad: 22, on: T('Bu lambanın ipi kopmuş.') });
  add('locker', { z: 2, on: G => B ? G.say(G.S.f.lockB ? 'Kilitli. Anahtar bu tarafta girmiyor.' : 'Hasta eşyaları dolabı. Kilitli.') : G.go('Hdo', { zoom: .25 }), use: { anahtar7: G => B ? lockB(G) : G.go('Hdo', { zoom: .25 }) } });
  add('rdoor', { on: G => B ? G.say(['Kapının bu tarafta kolu yok.', 'Koridor yok gibi. Camından yalnız karanlık görünüyor.']) : G.go('HK', { zoom: -.15 }) });
  add('bdoor', { on: G => G.go('Hay' + z, { zoom: .2 }) });
  if (B) { add('pat1', { z: 3, on: patientB }); add('hand1', { z: 6, pad: 16, on: patientB }); add('bed1', { on: patientB }); add('bed2', { on: T('Boş yatak. Yastıkta bir baş izi var.') }); }
  else { add('pat2', { z: 3, on: patientA }); add('hand2', { z: 5, pad: 10, on: patientA }); add('bed2', { on: patientA }); add('bed1', { on: G => G.say(G.S.f.l1A ? 'Boş yatak. Çarşafı gergin. Lambası yanıyor.' : 'Boş yatak. Lambasını söndürdüm.') }); }
  return L;
}
async function patientA(G) {
  const S = G.S; if (!S.f.seenA) { G.f('seenA', 1); G.note('hasta', '707, Yatak 07. Hasta yedi gündür uyuyor. Yüzünü pencereye dönmüş. Bileğinde bileklik yok.'); }
  G.say(S.f.end ? 'Eli yastığın kenarında. Az önce kıpırdadı.' : ['Yüzünü pencereye dönmüş. Saçları benimkiler gibi.', 'Yedi gündür uyuyormuş. Bileğinde bileklik yok.']);
}
async function patientB(G) {
  const S = G.S;
  if (!blindsB(S) && !lampB(S)) return G.say(['Çok karanlık. Yalnız bir sırt seçiliyor.', 'Biri yatıyor. Yüzü duvara dönük.']);
  if (S.f.keyB) return G.say(lampB(S) ? 'Avucu açık ve boş. Işığın altında kıpırdamıyor.' : 'Eli yine yumruk olmuş.');
  if (!lampB(S)) { G.f('fist', 1); G.note('yumruk', 'Öbür tarafta, kapıya yakın yatakta da biri yatıyor. Yumruğu sıkılı, parmaklarının arasından bir şey parlıyor. Açamıyorum.'); return G.say(['Ay ışığı bu yatağa ulaşmıyor.', 'Yumruğu sıkılı. Parmaklarının arasından bir şey parlıyor.', 'Açamıyorum. Zorlarsam kıracağım.']); }
  G.lock++; try { G.snd.play('cloth', { vol: .5 }); await G.wait(500); S.f.keyB = 1; G.give('anahtar7'); await G.refresh(); } finally { G.lock--; }
  G.note('anahtar', 'Lambanın altında hastanın avucu açılmıştı. İçinde 07 etiketli küçük bir anahtar vardı.'); await G.say(['Avucunda küçük bir anahtar. Etiketinde 07 yazıyor.', 'Aldım. Eli soğuk.']);
}
async function chart(G) {
  const S = G.S, B = S.side === 'B'; G.snd.play('paper');
  const a = '<p class="d">HASTA TAKİP · 707</p><p>D. A. · Yatak 07</p><p>22 Aralık · 7. gün</p><p>Bilinç kapalı. Işığa tepki yok.</p><p>Gece 03.07’de monitörde kısa bir sıçrama.</p><p>Ziyaretçi: 1 kişi.</p>';
  const b = '<p class="d">HASTA TAKİP · 707</p><p>D. A. · Yatak 07</p><p>21 Aralık · 7. gece</p><p>Bilinç kapalı. Işığa tepki var: el.</p><p>Sabah 08.53’te biri geldi.</p><p>Ziyaretçi: 1 kişi.</p>';
  await G.overlay(G.el('div', 'sheet press', B ? `<div class="ters">${b}</div>` : a));
  if (B && !S.f.chartB) { G.f('chartB', 1); G.note('dosyaB', 'Öbür taraftaki dosya ters yazılmış. Bir satırı farklı: “Işığa tepki var: el.”'); G.say('Yazı ters. Ama okunuyor: ışığa tepki var.'); }
  if (!B && !S.f.chartA) { G.f('chartA', 1); G.note('dosyaA', 'Hasta dosyası: D. A., Yatak 07, 7. gün. Işığa tepki yok. Gece 03.07’de monitörde kısa bir sıçrama.'); G.say('D. A. Benim baş harflerim.'); }
}
async function board(G) {
  const S = G.S, B = S.side === 'B'; G.snd.play('paper');
  const a = '<p class="d">7. GÜN · 22 ARALIK</p><p>Ayna örtülü kalsın.</p><p>Hastanın bilekliği kayıp.</p><p>Boş yatağın lambası açık kalacak.</p><p>Ziyaret 09.07’de biter.</p>';
  const b = '<p class="d">7. GECE · 21 ARALIK</p><p>Ayna açık kalsın.</p><p>Lambalar buradan yakılmaz.</p><p>Ne açarsan, karşıda kapanır.</p><p>Ziyaret 09.07’de biter.</p>';
  await G.overlay(G.el('div', 'sheet deniz board', B ? `<div class="ters">${b}</div>` : a));
  G.note(B ? 'tahtaB' : 'tahtaA', B ? 'Öbür taraftaki tahtada, ters yazıyla: “Lambalar buradan yakılmaz. Ne açarsan, karşıda kapanır.”' : 'Beyaz tahta: “Ayna örtülü kalsın. Hastanın bilekliği kayıp. Boş yatağın lambası açık kalacak. Ziyaret 09.07’de biter.”');
}
async function lamp(G) {
  const S = G.S;
  if (S.side === 'B') { G.snd.play('kordon', { vol: .5 }); if (!S.f.lampTryB) { G.f('lampTryB', 1); G.note('lambaB', 'Öbür tarafta okuma lambasının ipini çektim. Hiçbir şey olmadı.'); } return G.say(lampB(S) ? ['Lamba yanıyor. İpini çekiyorum; sönmüyor.', 'Buradan söndürülmüyor.'] : ['İpini çekiyorum. Hiçbir şey olmuyor.', 'Ampul sağlam. Bu taraftan yanmıyor.']); }
  G.snd.play('kordon'); await G.wait(120); G.snd.play('lamba', { vol: .6 }); S.f.l1A = !S.f.l1A; G.save(); await G.refresh();
  if (!S.f.l1A && !S.f.l1off) { G.f('l1off', 1); G.note('lambaA', 'Boş yatağın okuma lambasını söndürdüm. Tahtada açık kalacak yazıyordu.'); }
  G.say(S.f.l1A ? 'Lambayı yeniden yaktım.' : 'Boş yatağın lambasını söndürdüm.');
}
async function lockB(G) { G.f('lockB', 1); G.snd.play('locked'); G.say(['Anahtar deliğe girmiyor.', 'Bu taraftaki kilit ters.']); }

// ---------- jaluzi, çekmece, dolap
async function blinds(G) {
  const S = G.S, B = S.side === 'B', open = B ? blindsB(S) : S.f.blindsA; G.lock++;
  try { G.snd.play(open ? 'jal_kapa' : 'jal_ac'); await G.wait(500); S.f.blindsA = B ? open : !open; G.save(); G.light(); await G.refresh(); } finally { G.lock--; }
  const nowOpen = B ? blindsB(S) : S.f.blindsA;
  if (B && nowOpen && !S.f.bOpen) { G.f('bOpen', 1); G.note('jaluziB', 'Öbür tarafta jaluziyi açtım. Ay ışığı. Gece burada.'); return G.say(['Ay ışığı.', 'Karşı binada tek bir pencere yanıyor.']); }
  G.say(nowOpen ? 'Jaluziyi açtım.' : 'Jaluziyi indirdim.');
}
async function drawer(G) {
  const S = G.S, B = S.side === 'B', open = B ? drwB(S) : S.f.drwA; G.lock++;
  try { G.snd.play('drawer'); await G.wait(350); S.f.drwA = B ? open : !open; G.save(); await G.refresh(); } finally { G.lock--; }
  const nowOpen = B ? drwB(S) : S.f.drwA;
  if (!nowOpen) { if (S.f.drwIn && !S.f.sent) { G.f('sent', 1); G.note('cekmece', 'Anahtarı çekmeceye koyup kapattım. Kapanırken öbür tarafta bir şey açıldı gibi.'); return G.say(['Çekmeceyi kapattım.', 'Duvarın ardında, öbür tarafta bir çekmece açıldı gibi.']); } return G.say('Çekmeceyi kapattım.'); }
  if (S.f.drwIn) return G.say(S.f.drwIn === 'anahtar7' ? (B ? 'İçinde küçük anahtar duruyor.' : ['Çekmece açık. İçinde 07 etiketli küçük anahtar.', 'Öbür tarafta koyduğum anahtar.']) : 'İçinde bir şey var.');
  G.say(B ? 'Çekmece açık ve boş.' : 'Çekmece boş.');
}
async function drawerTap(G) {
  const S = G.S, open = S.side === 'B' ? drwB(S) : S.f.drwA;
  if (!open || !S.f.drwIn) return drawer(G);
  const a = await G.ask('Çekmecede küçük anahtar var.', ['Anahtarı al', 'Çekmeceyi kapat']); if (a === 0) return takeOut(G); if (a === 1) return drawer(G);
}
async function putIn(G, it) {
  const S = G.S, B = S.side === 'B', open = B ? drwB(S) : S.f.drwA;
  if (!open) return G.say('Çekmece kapalı.');
  if (S.f.drwIn) return G.say('Çekmecede zaten bir şey var.');
  if (it !== 'anahtar7') return G.say(it === 'havlu' ? 'Çekmeceye sığmaz.' : 'Bunu yanımda tutayım.');
  G.drop(it); S.f.drwIn = it; G.save(); G.snd.play('metal', { vol: .5 }); await G.refresh(); G.say('Anahtarı açık çekmeceye bıraktım.');
}
async function takeOut(G) { const S = G.S; if (!S.f.drwIn) return drawer(G); const it = S.f.drwIn; S.f.drwIn = null; if (S.side === 'A' && it === 'anahtar7') G.f('keyA', 1); G.give(it); await G.refresh(); G.say(S.side === 'A' ? ['Anahtarı aldım.', 'Aynadan geçmedi; çekmeceden geçti.'] : 'Anahtarı geri aldım.'); if (S.side === 'A') G.note('gecti', 'Öbür tarafta çekmeceye koyup kapattığım anahtar, bu tarafta açılan çekmecede bekliyordu. Eşya aynadan geçmiyor ama kapalı bir yerden geçiyor.'); }
async function locker(G) {
  const S = G.S; if (S.f.lk) return coat(G);
  G.snd.play('locked'); G.say('Hasta eşyaları dolabı. Kilitli. Küçük bir anahtar deliği var.');
}
async function unlock(G) {
  const S = G.S; if (S.f.lk) return coat(G); G.lock++;
  try { G.snd.play('keyturn'); await G.wait(500); G.snd.play('dolap4'); S.f.lk = 1; G.drop('anahtar7'); G.save(); await G.refresh(); } finally { G.lock--; }
  G.note('dolap', 'Anahtar, kapının yanındaki hasta eşyaları dolabını açtı. İçinde benim montum asılı.'); await G.say(['Dolap açıldı.', 'İçinde bir mont asılı.', 'Benim montum. Bu sabah giydiğim.']);
}
async function coat(G) {
  const S = G.S; G.snd.play('cloth');
  if (S.f.note) return G.say('Ceplerde başka bir şey yok.');
  const d = G.el('div', 'sheet small', '<p>Montumun iç cebinde katlanmış bir kâğıt var.</p><p>Yazı benim yazım. Ama ters.</p>');
  if (!S.iz.includes('mont')) { const m = G.el('button', 'izb', DOORSVG); m.setAttribute('aria-label', 'Çizik'); m.style.cssText = 'position:absolute;right:4%;bottom:6%;width:52px;height:52px;padding:0;opacity:.55;color:#6a5a3a;display:grid;place-items:center'; m.onclick = () => { m.remove(); G.trace('mont'); }; d.style.position = 'relative'; d.append(m); }
  await G.overlay(d); S.f.note = 1; G.give('not7'); G.save(); G.say('Notu aldım. Ayna yazısı gibi, ters.');
}
const NOTE = 'Öbür taraftaki saat, ziyaretin bittiği saati gösterdiğinde aynaya bak.';
async function readNote(G) {
  const S = G.S; if (!G.has('not7')) return;
  if (G.view !== 'Hay' || !S.f.towel) { await G.overlay(G.el('div', 'sheet deniz', `<div class="ters"><p>${NOTE}</p><p class="d">D.</p></div>`)); return G.say(G.view === 'Hay' ? 'Ayna örtülü.' : 'Ters yazılmış. Düz okumak için bir ayna lazım.'); }
  G.snd.play('paper'); await G.overlay(G.el('div', 'sheet deniz', `<p>${NOTE}</p><p class="d">D.</p>`));
  if (!S.f.noteRead) { G.f('noteRead', 1); G.note('not', 'Aynaya tuttuğumda not okundu: “Öbür taraftaki saat, ziyaretin bittiği saati gösterdiğinde aynaya bak.” Kendi yazım.'); }
  G.say('Aynada düz okunuyor. Benim yazım.');
}

// ---------- saat
async function clock(G) {
  const S = G.S, B = S.side === 'B', ns = 'http://www.w3.org/2000/svg';
  const d = G.el('div', 'clockui'), svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '-110 -110 220 220'); d.append(svg);
  const draw = () => { const m = B ? S.clk : S.clk; let h = `<circle r="100" fill="#e9e7de" stroke="#9a9d95" stroke-width="7"/><g${B ? ' transform="scale(-1,1)"' : ''} stroke="#262a26" stroke-linecap="round">`;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, s = Math.sin(a), k = -Math.cos(a), r0 = i ? 76 : 62; h += `<line x1="${s * r0}" y1="${k * r0}" x2="${s * 88}" y2="${k * 88}" stroke-width="${i ? 4 : 8}"/>`; }
    const ha = m / 720 * 360, ma = (m % 60) / 60 * 360; h += `<line x1="0" y1="8" x2="0" y2="-48" stroke-width="9" transform="rotate(${ha})"/><line x1="0" y1="10" x2="0" y2="-76" stroke-width="5" transform="rotate(${ma})" class="mh"/><circle r="6" fill="#262a26"/></g>`; svg.innerHTML = h; };
  draw(); const row = G.el('div', 'rowb');
  if (!B) {
    let last = 0; const set = v => { S.clk = ((v % 720) + 720) % 720; draw(); const n = performance.now(); if (n - last > 70) { G.snd.play('tik', { vol: .35 }); last = n; } };
    for (const [lab, dm] of [['−10 dk', -10], ['−1 dk', -1], ['+1 dk', 1], ['+10 dk', 10]]) { const b = G.el('button', 'lnk', lab); b.onclick = e => { e.stopPropagation(); set(S.clk + dm); }; row.append(b); }
    let drag = false; const ang = e => { const r = svg.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2); return (Math.atan2(x, -y) / (Math.PI * 2) + 1) % 1; };
    svg.onpointerdown = e => { drag = true; svg.setPointerCapture(e.pointerId); }; svg.onpointerup = svg.onpointercancel = () => { drag = false; };
    svg.onpointermove = e => { if (!drag) return; const mn = Math.round(ang(e) * 60) % 60; let dd = mn - (S.clk % 60); if (dd > 30) dd -= 60; if (dd < -30) dd += 60; if (dd) set(S.clk + dd); };
    d.append(G.el('p', 'cap2', 'Yelkovanı sürükle ya da düğmeleri kullan.'), row);
  } else d.append(G.el('p', 'cap2', 'Akrep ve yelkovan kıpırdamıyor. Bu taraftaki saat, öbür tarafı izliyor.'));
  G.snd.play('tik', { vol: .3 });
  await G.overlay(d, { onClose: () => { G.save(); G.refresh(); } });
  if (!B && S.clk !== START_CLK && !S.f.clkSet) { G.f('clkSet', 1); G.note('saat', 'Odanın saatini duvardan indirip kurdum. Öbür taraftaki saat buradakinin ayna görüntüsü gibi.'); }
  if (B && !S.f.clkB) { G.f('clkB', 1); G.note('saatB', `Öbür taraftaki saat ${hm(mirrorClk(S.clk))}’i gösteriyordu; o sırada bu taraftaki ${hm(S.clk)}’ti. Biri ötekinin aynası.`); }
  G.refresh();
}

// ---------- ayna
async function mirror(G) {
  const S = G.S, B = S.side === 'B';
  if (!B && !S.f.towel) { G.snd.play('cloth'); S.f.towel = 1; G.give('havlu'); G.save(); await G.refresh(); G.note('havlu', 'Aynanın üstündeki havluyu aldım. Aynada biri var. Sırtı bana dönük. Ben değilim.'); return G.say(['Havluyu aldım.', 'Aynada biri duruyor. Benim durduğum yerde.', 'Sırtı bana dönük.']); }
  if (!B && S.f.noteRead && S.clk === GOAL) return finale(G);
  if (!B && S.f.noteRead) { G.snd.play('m4_degil', { bus: 'voice', vol: .8 }); const a = await G.ask('Aynadaki adam başını iki yana sallıyor: “Henüz değil.”', ['Öbür tarafa geç', 'Geri çekil']); if (a !== 0) return; }
  return cross(G, B ? 'A' : 'B');
}
async function cross(G, to) {
  const S = G.S; G.lock++; G.cine = true; G.hud();
  try {
    G.snd.play('gecis'); await G.anim(1100, k => { G.gfx.s.shift = k * 1.3; G.gfx.s.fade = 1 - k * .9; });
    if (to === 'B' && S.inv.length && !S.f.left) { G.f('left', 1); }
    S.side = to; G.sel = null; G.drawInv(); await G.go(to === 'B' ? 'Hayb' : 'Hay', { cut: true });
    await G.anim(1100, k => { G.gfx.s.shift = 1.3 * (1 - k); G.gfx.s.fade = .1 + .9 * k; }); G.gfx.s.shift = 0; G.gfx.s.fade = 1;
  } finally { G.cine = false; G.lock--; G.hud(); }
  chapter.ambient(G);
  if (to === 'B' && !S.f.crossed) { G.f('crossed', 1); G.snd.play('anons_ters', { vol: .5 }); G.note('gecis', 'Aynaya baktım ve öbür taraftaydım. Aynı oda, ama ters. Burada gece. Elimdekiler öbür tarafta kaldı.'); return G.say(['Aynanın öbür tarafındayım.', 'Aynı banyo. Ters.', 'Elimdekiler öbür tarafta kaldı.']); }
  if (to === 'A' && !S.f.back) { G.f('back', 1); return G.say(S.f.blindsA ? 'Geri döndüm.' : ['Geri döndüm.', 'Odada ışık azalmış.']); }
}
async function finale(G) {
  const S = G.S; G.lock++; G.cine = true; G.hud(); S.f.turn = 1; G.save();
  try {
    G.snd.loop('amb_hast', 0, { fade: 2, len: 20 }); G.snd.loop('bip_a', 0, { fade: 1 }); G.snd.play('sis', { vol: .7 }); await G.refresh(); await G.wait(900);
    await G.say(['Aynadaki adam dönüyor.', 'Yüzü buğuda.'], { ms: 2600 });
    const s = S.k3?.script; if (s && { oku: 1, degis: 1, sus: 1 }[s]) await G.speak('m4_' + s, { oku: [[.6, 'Sakın aynaya bakma, demişti.'], [3.9, 'Baktın.']], degis: [[.6, 'Aynaya bak, dedin.'], [2.8, 'Baktım.']], sus: [[.6, 'Kayıtta sustun.'], [2.5, 'Ben de sustum.'], [4.3, 'Yedi gün.']] }[s]);
    await G.speak('m4_adin', [[.6, 'Adın ne?']]);
    const a = await G.ask('Adın ne?', ['Deniz', 'Bilmiyorum', 'Senin adın ne?']); S.f.ad = a; G.save();
    if (a === 0) await G.speak('m4_deniz', [[.6, 'Benimki de.']]);
    else if (a === 1) await G.speak('m4_bilmem', [[.6, 'Ben biliyorum.'], [2.0, 'Ama söylersem, sen kalırsın.']]);
    else await G.speak('m4_sen', [[.6, 'Sen söyle.'], [2.0, 'Hangimiz uyuyorsa, onun adı.']]);
    await G.wait(600); G.snd.play('gecis', { vol: .5 }); await G.anim(1400, k => { G.gfx.s.fade = 1 - k; G.gfx.s.shift = k; });
    await G.go('HR1', { cut: true }); G.gfx.s.shift = 0; G.snd.play('nabiz', { vol: .8 }); await G.anim(1600, k => G.gfx.s.fade = k);
    await G.wait(800); G.snd.play('bip_hizli', { vol: .6 }); G.snd.play('cloth', { vol: .4 });
    await G.say(['Yatak 07.', 'Yedi gündür ilk kez, hastanın eli kıpırdadı.'], { ms: 3000 });
    G.note('son', a === 0 ? 'Aynadaki adama adımı söyledim: Deniz. “Benimki de,” dedi. Sonra yatak 07’deki hastanın eli kıpırdadı.' : a === 1 ? 'Aynadaki adama adımı bilmediğimi söyledim. “Ben biliyorum,” dedi, “ama söylersem sen kalırsın.” Sonra hastanın eli kıpırdadı.' : 'Aynadaki adama adını sordum. “Hangimiz uyuyorsa, onun adı,” dedi. Sonra hastanın eli kıpırdadı.');
    S.f.end = 1; G.save(); await G.wait(900); G.snd.stopAll(1.2); await G.anim(1800, k => G.gfx.s.fade = 1 - k); G.snd.play('boom', { vol: .6 });
  } finally { G.cine = false; G.lock--; }
  await G.wait(1800); endCard(G);
}
async function endCard(G) {
  const S = G.S, m = Math.max(1, Math.round(S.time / 60)); G.V = null; G.snd.loop('mus_box', .6, { bus: 'mus', fade: 4 });
  const d = G.el('div', 'end', `<div><h2>EŞİK</h2><p>4. bölümün sonu.<br>Diğer Deniz</p></div><div class="side"><dl><dt>Ad</dt><dd>${['“Deniz” dedin.', 'Bilmediğini söyledin.', 'Ona adını sordun.'][S.f.ad] || '—'}</dd><dt>Ayna</dt><dd>${S.k3?.script === 'oku' ? 'Bakma demişti. Baktın.' : S.k3?.script === 'degis' ? 'Bak demiştin. Baktın.' : 'Baktın.'}</dd><dt>İzler</dt><dd>${S.iz.length}/7</dd><dt>İpucu</dt><dd>${S.hints || 'Kullanmadın'}</dd><dt>Süre</dt><dd>${m} dakika</dd></dl><p>Seçimlerin kaydedildi, sonraki bölümler bunları hatırlayacak.</p></div>`);
  const n = G.el('button', 'pbtn', '5. bölüme geç: Aralık'), b = G.el('button', 'lnk', 'Ana menü');
  const keep = () => { G.closeOv(); S.over = true; G.store.set('esik.karne.4', { ad: S.f.ad, script: S.k3?.script || null, iz: S.iz, hints: S.hints, time: S.time }); G.store.del('esik.kayit.1'); G.snd.stopAll(1); };
  n.onclick = () => { keep(); G.begin(5); }; b.onclick = () => { keep(); G.title(); }; d.lastChild.append(n, b); G.overlay(d, { noX: true, bg: '#030504' });
}
async function reader(G, withCard) {
  const S = G.S; if (S.f.in) return G.go('HR1', { zoom: .25 });
  if (!withCard) { G.snd.play('kart_no', { vol: .5 }); return G.say('Kart okuyucu. Kırmızı ışık yanıp sönüyor: ZİYARETÇİ KARTI.'); }
  G.lock++; try { G.snd.play('kart_ok'); await G.wait(700); G.snd.play('kapi2'); S.f.in = 1; G.save(); await G.wait(900); } finally { G.lock--; }
  await G.go('HR1', { zoom: .3 }); G.note('oda', 'Ziyaretçi kartı kapıyı açtı. 707, Yatak 07. Odada bir hasta uyuyor; öbür yatak boş.');
  await G.speak('anons', [[1.4, 'Sayın ziyaretçilerimiz.'], [3.4, 'Ziyaret saati dokuzu yedi geçe sona erecektir.'], [8.0, 'Lütfen yatak yedideki hastayı uyandırmayınız.']], { vol: .6 });
  G.say(['Yatak 07.', 'Uyuyan biri. Öbür yatak boş.']);
}

// ---------- görünümler
const two = (n, d) => ({ lit: n + '_lit', dark: (d || n) + '_dark', z: n, sfx: ['lit', 'dark'] });
const close = n => ({ lit: n + '_lit', z: n, sfx: ['lit'] });
const A_ = { steady: true, noBeam: true, room: 'oda' }, B_ = { steady: true, noBeam: true, room: 'oda', flip: true };
const views = {
  HK: { ...A_, room: 'koridor', face: 'N', img: () => close('HK'), lightLevel: () => 1,
    draw(c, G) { if (!G.S.iz.includes('koridor')) mark(c, ...IZ.koridor, 1.1, .4); },
    hs: S => [izHs('koridor', ...IZ.koridor), { r: 'reader', z: 6, pad: 26, on: G => reader(G, false), use: { kart: G => reader(G, true) } }, { r: 'doors', on: G => G.S.f.in ? G.go('HR1', { zoom: .25 }) : G.say('Servis kapısı kapalı. Yanında bir kart okuyucu var.'), use: { kart: G => reader(G, true) } },
      { r: 'kat7', z: 3, on: T('KAT 7 · SERVİS') }, { r: 'p707', z: 4, pad: 10, on: T('707. Ziyaret saati: 07.00 – 09.07.') }, { r: 'ziy', z: 3, on: T('Ziyaretçiler kartlarını okutunuz.') }, { r: 'desk', on: desk }, { r: 'chairs', on: T('Bekleme sandalyeleri. Hepsi boş.') }] },
  HR1: { ...A_, face: 'N', turn: ['HR2', 'HR2'], img: () => two('HR1'), lightLevel: S => S.f.blindsA ? 1 : 0, patches: S => [!S.f.l1A && 'HR1_l1', S.f.drwA && 'HR1_drw'].filter(Boolean),
    draw(c, G) { if (!G.S.iz.includes('tahta')) mark(c, ...IZ.tahta, 1.0, .35); }, hs: S => [izHs('tahta', ...IZ.tahta), ...roomHs('HR1', false)] },
  HR2: { ...A_, face: 'S', turn: ['HR1', 'HR1'], img: () => two('HR2'), lightLevel: S => S.f.blindsA ? 1 : 0, patches: S => [!S.f.l1A && 'HR2_l1', S.f.lk && 'HR2_lk'].filter(Boolean),
    draw(c, G) { clockOnWall('HR2')(c, G); if (!G.S.iz.includes('kapi')) mark(c, ...IZ.kapi, 1.0, .35); }, hs: S => [izHs('kapi', ...IZ.kapi), ...roomHs('HR2', false)] },
  Hko: { ...A_, face: 'N', back: 'HR1', img: () => close('Hko'), lightLevel: S => S.f.blindsA ? 1 : .45, patches: S => S.f.drwA ? [S.f.drwIn === 'anahtar7' ? 'Hko_key' : 'Hko_open'] : [],
    draw(c, G) { if (!G.S.iz.includes('komodin')) mark(c, ...IZ.komodin, 1.1, .4); },
    hs: S => [izHs('komodin', ...IZ.komodin), { r: 'drawer', z: 4, pad: 8, on: drawerTap, use: { anahtar7: G => putIn(G, 'anahtar7'), havlu: G => putIn(G, 'havlu'), not7: G => putIn(G, 'not7'), kart: G => putIn(G, 'kart') } },
      { r: 'kd2', z: 1, on: G => G.S.f.drwA ? drawer(G) : G.say('Komodin. Üst çekmece, alt dolap. Dolap boş.') }, { r: 'cup', z: 5, pad: 10, on: T('Bir bardak su. Kimse içmemiş.') }, { r: 'blinds', on: G => G.go('Hpe', { zoom: .2 }) }, { r: 'window', on: G => G.go('Hpe', { zoom: .2 }) }] },
  Hdo: { ...A_, face: 'W', back: 'HR2', img: () => close('Hdo'), lightLevel: S => S.f.blindsA ? 1 : .55, patches: S => S.f.lk ? ['Hdo_open'] : [],
    hs: S => [{ r: 'coat', z: 4, when: S => S.f.lk, on: coat }, { r: 'pocket', z: 6, pad: 14, when: S => S.f.lk, on: coat }, { r: 'keyhole', z: 5, pad: 22, when: S => !S.f.lk, on: locker, use: { anahtar7: unlock } }, { r: 'door', z: 3, when: S => !S.f.lk, on: locker, use: { anahtar7: unlock } },
      { r: 'locker', z: 1, on: locker, use: { anahtar7: unlock } }, { r: 'rdoor', on: G => G.go('HK', { zoom: -.15 }) }, { r: 'switch', z: 6, pad: 20, on: T('Tavan ışıkları. Sabahları yakılmıyormuş.') }] },
  Hay: { ...A_, room: 'banyo', face: 'S', back: 'HR2', img: () => close('Hay'), lightLevel: () => 1, patches: S => S.f.towel ? [S.f.turn ? 'Hay_turn' : 'Hay_off'] : [],
    draw(c, G) { if (G.S.f.turn && has('Hay', 'mirror')) { const [x, y, rx, ry] = pc('Hay', 'mirror'), cy = y + ry * .02, g = c.createRadialGradient(x, cy, 4, x, cy, rx * .62); g.addColorStop(0, 'rgba(226,230,224,.96)'); g.addColorStop(.55, 'rgba(214,220,214,.82)'); g.addColorStop(1, 'rgba(200,206,200,0)'); c.fillStyle = g; c.fillRect(x - rx, y - ry, rx * 2, ry * 2); } },
    hs: S => [{ r: 'mirror', z: 3, on: mirror, use: { not7: readNote, havlu: G => G.say('Örtmeyeceğim.') } }, { r: 'towel', z: 4, when: S => !S.f.towel, on: mirror }, { r: 'sink', on: T('Lavabo. Kenarında ıslak bir el izi.') }, { r: 'tap', z: 5, pad: 14, on: G => { G.snd.play('musluk'); G.say('Su soğuk.'); } }, { r: 'lamp', z: 2, on: T('Aynanın lambası vızıldıyor.') }] },
  Hpe: { ...A_, face: 'N', back: 'HR1', img: () => two('Hpe'), lightLevel: S => S.f.blindsA ? 1 : 0,
    draw(c, G, k) { if (G.S.f.blindsA && has('Hpeb', 'opp')) hand(c, ...pc('Hpeb', 'opp')); },
    hs: S => [{ r: 'blinds', z: 3, on: blinds }, { r: 'window', z: 2, on: G => G.S.f.blindsA ? G.say(['Karşı bina. Yedinci katta bir pencerede, camın içinden bastırılmış bir el.', 'Kıpırdamıyor.']) : blinds(G) },
      { r: 'facade', z: 1, on: G => G.S.f.blindsA ? G.say('Karşı bina. Pencerelerin hepsi karanlık.') : blinds(G) }, { r: 'sill', z: 1, on: T('Pencere pervazı. Tozsuz.') }] },
  // ---- öbür taraf (görüntü yatay çevrilir)
  HR1b: { ...B_, face: 'N', turn: ['HR2b', 'HR2b'], img: () => two('HR1b'), lightLevel: S => blindsB(S) ? 1 : 0, patches: S => [lampB(S) && (S.f.keyB ? 'HR1b_l1e' : 'HR1b_l1k'), !lampB(S) && S.f.keyB && 'HR1b_nokey', S.f.drwA && 'HR1b_shut'].filter(Boolean),
    glow: G => !G.S.f.keyB && (blindsB(G.S) || lampB(G.S)) && has('HR1b', 'hand1') ? [.55, glowR('HR1b', 'hand1')] : null,
    draw(c, G) { if (!G.S.iz.includes('gece') && (blindsB(G.S) || lampB(G.S))) mark(c, ...IZ.gece, 1.0, .4, '#b9c4cf'); }, hs: S => [izHs('gece', ...IZ.gece, S => blindsB(S) || lampB(S)), ...roomHs('HR1b', true)],
    enter(G) { const S = G.S; if (lampB(S) && !S.f.lampSeen) { G.f('lampSeen', 1); G.snd.play('yumruk', { vol: .6 }); G.note('acildi', 'Bu tarafta boş yatağın lambasını söndürünce, öbür tarafta hastanın lambası yanmış. Işığın altında eli açılmış.'); G.say(['Yatağın lambası yanıyor. Ben yakmadım.', S.f.keyB ? 'Eli açık.' : 'Işığın altında eli açılmış.']); } } },
  HR2b: { ...B_, face: 'S', turn: ['HR1b', 'HR1b'], img: () => two('HR2b'), lightLevel: S => blindsB(S) ? 1 : 0, patches: S => [lampB(S) && 'HR2b_l1'].filter(Boolean),
    draw(c, G) { clockOnWall('HR2b')(c, G); }, hs: S => roomHs('HR2b', true), enter(G) { HR1b_enter(G); } },
  Hkob: { ...B_, face: 'N', back: 'HR1b', img: () => close('Hkob'), lightLevel: S => blindsB(S) ? 1 : .3, patches: S => S.f.drwA ? ['Hkob_shut'] : S.f.drwIn === 'anahtar7' ? ['Hkob_key'] : [],
    hs: S => [{ r: 'drawer', z: 4, pad: 8, on: drawerTap, use: { anahtar7: G => putIn(G, 'anahtar7') } }, { r: 'kd2', z: 1, on: G => drwB(G.S) ? G.say('Komodin. Üst çekmecesi açık.') : drawer(G), use: { anahtar7: G => putIn(G, 'anahtar7') } },
      { r: 'cup', z: 5, pad: 10, on: T('Bardak boş. Dibinde kuru bir halka.') }, { r: 'blinds', on: G => G.go('Hpeb', { zoom: .2 }) }, { r: 'window', on: G => G.go('Hpeb', { zoom: .2 }) }, { r: 'bed2', on: T('Boş yatak. Yastıkta bir baş izi var.') }] },
  Hayb: { ...B_, room: 'banyo', face: 'S', back: 'HR2b', img: () => close('Hayb'), lightLevel: () => 1,
    hs: S => [{ r: 'mirror', z: 3, on: mirror, use: { anahtar7: T('Aynadan bir şey geçmiyor. Yalnız ben.') } }, { r: 'sink', on: T('Lavabo kupkuru.') }, { r: 'tap', z: 5, pad: 14, on: G => { G.snd.play('musluk', { vol: .4, rate: .8 }); G.say('Musluktan ses geliyor ama su akmıyor.'); } }, { r: 'lamp', z: 2, on: T('Aynanın lambası sönük.') }] },
  Hpeb: { ...B_, face: 'N', back: 'HR1b', img: () => two('Hpeb'), lightLevel: S => blindsB(S) ? 1 : 0,
    draw(c, G) { if (blindsB(G.S) && has('Hpeb', 'opp')) figure(c, ...pc('Hpeb', 'opp')); if (!G.S.iz.includes('pencere')) mark(c, ...IZ.pencere, 1.0, .4, '#b9c4cf'); },
    hs: S => [izHs('pencere', ...IZ.pencere, S => blindsB(S)), { r: 'opp', z: 4, pad: 14, when: S => blindsB(S), on: T('Karşıda tek bir pencere yanıyor. 707’nin tam karşısı.', 'İçeride biri duruyor. Sırtı bana dönük.') }, { r: 'blinds', z: 3, on: blinds },
      { r: 'window', z: 2, on: G => blindsB(G.S) ? G.say('Gece. Karşı bina karanlık; tek bir pencere dışında.') : blinds(G) }, { r: 'facade', z: 1, on: G => blindsB(G.S) ? G.say('Karşı bina karanlık.') : blinds(G) }, { r: 'sill', z: 1, on: T('Pervazda toz. Bu tarafta kimse silmemiş.') }] }
};
function HR1b_enter(G) { views.HR1b.enter(G); }
const glowR = (v, k) => { const r = ASSETS.rect[v][k]; return [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2, (r[2] - r[0]) / 2, (r[3] - r[1]) / 2]; };
function hand(c, x, y, rx, ry) { const s = Math.min(rx, ry) * .55; c.save(); c.translate(x - rx * .25, y + ry * .1); c.globalAlpha = .42; c.fillStyle = '#e8dfcf'; c.beginPath(); c.ellipse(0, s * .35, s * .42, s * .5, 0, 0, 7); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(-s * .3 + i * s * .2, -s * .35 - (i === 1 || i === 2 ? s * .08 : 0), s * .07, s * .3, 0, 0, 7); c.fill(); } c.beginPath(); c.ellipse(s * .45, s * .15, s * .08, s * .24, -.7, 0, 7); c.fill(); c.restore(); }
function figure(c, x, y, rx, ry) { c.save(); c.globalAlpha = .82; c.fillStyle = '#20160c'; c.beginPath(); c.ellipse(x, y - ry * .28, rx * .16, ry * .2, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - rx * .42, y + ry); c.quadraticCurveTo(x - rx * .38, y - ry * .02, x, y - ry * .06); c.quadraticCurveTo(x + rx * .38, y - ry * .02, x + rx * .42, y + ry); c.closePath(); c.fill(); c.restore(); }
async function desk(G) {
  G.snd.play('paper'); await G.overlay(G.el('div', 'sheet press', '<p class="d">ZİYARETÇİ DEFTERİ · 707</p><p>16 Aralık · 08.53 · D. A.</p><p>17 Aralık · 08.53 · D. A.</p><p>18 Aralık · 08.53 · D. A.</p><p>19 Aralık · 08.53 · D. A.</p><p>20 Aralık · 08.53 · D. A.</p><p>21 Aralık · 08.53 · D. A.</p><p>22 Aralık · 08.53 · D. A.</p>'));
  if (!G.S.f.defter) { G.f('defter', 1); G.note('defter', 'Hemşire masasındaki ziyaretçi defterinde yedi gün, aynı saat, aynı imza: 08.53, D. A. Bugünkü satır da yazılmış. Benim yazımla.'); G.say(['Yedi gün. Aynı saat. Aynı imza.', 'Bugünün satırı da yazılmış. Benim yazımla.']); }
}

// ---------- telefon
const MSG = 'Bu gece uyursan, yarın seni kimse hatırlamayacak.', bub = (t, me, tm) => `<div class="bub ${me ? 'me' : ''}">${t}<time>${tm}</time></div>`, backI = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
async function phone(G) {
  const S = G.S; if (S.side === 'B') return G.say('Telefonum öbür tarafta kaldı.'); document.querySelector('#bPhone').classList.remove('new'); const p = G.el('div', 'ph'); const bar = '<div class="st"><span>Servis yok</span><span class="low">%4</span></div>';
  const home = () => { p.innerHTML = `${bar}<div class="clock">08:53</div><div class="date">22 Aralık</div><div class="sp"></div>`; const app = (t, s, n, fn) => { const b = G.el('button', 'app', `${s}<span>${t}</span><small>${n || ''}</small>`); b.onclick = fn; p.append(b); };
    app('Mesajlar', '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>', '', msgs); app('Ses kayıtları', '<svg viewBox="0 0 24 24"><path d="M12 4v10M9 6v6a3 3 0 0 0 6 0V6a3 3 0 0 0-6 0zM6 12a6 6 0 0 0 12 0M12 18v3"/></svg>', '', recs); };
  const hd = t => { p.innerHTML = `${bar}<div class="hd"><button aria-label="Geri">${backI}</button>${t}</div>`; p.querySelector('.hd button').onclick = home; };
  const msgs = () => { hd('Ben'); p.insertAdjacentHTML('beforeend', bub(MSG, 0, '03:07') + bub(MSG, 1, 'Okundu, 03:07') + bub('Uyudun.', 0, '08:53') + '<div class="sp"></div>'); };
  const recs = () => { hd('Ses kayıtları'); const rec = (n, file, subs, dur) => { const b = G.el('button', 'app', `<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg><span>${n}</span><small>${dur}</small>`); b.onclick = async () => { b.classList.add('playing'); await G.speak(file, subs); b.classList.remove('playing'); }; p.append(b); }; rec('Kayıt 1', S.k3?.script === 'degis' ? 'kb_degis_t' : 'v_note', S.k3?.script === 'degis' ? [[.2, 'Deniz.'], [1.3, 'Eğer bunu dinliyorsan, yine unuttun.'], [4.4, 'Aynaya bak.']] : [[.3, 'Deniz.'], [1.4, 'Eğer bunu dinliyorsan, yine unuttun.'], [5.2, 'Sakın aynaya bakma.']], '0:08'); p.append(G.el('div', 'sp')); };
  home(); await G.overlay(p, { onClose: () => { G.hush(); G.voice?.stop(); } });
}

const AV = ['HR1', 'HR2', 'Hko', 'Hdo', 'Hpe'], BV = ['HR1b', 'HR2b', 'Hkob', 'Hpeb'];
export const chapter = {
  id: 4, views, phone, own: n => /^(H[KR]|Hay|Hko|Hdo|Hpe|ic_(havlu|anahtar7|not7|kart))/.test(n),
  izText: 'Hastanede, kapı biçiminde yedi küçük çizik var. Bazıları yalnız aynanın öbür tarafında.',
  preload: ['kart_ok', 'kapi2', 'jal_ac', 'jal_kapa', 'drawer', 'kordon', 'lamba', 'gecis', 'cloth', 'paper', 'keyturn', 'dolap4', 'tik', 'bip_a', 'bip_b', 'amb_hast', 'amb_ters'],
  fresh(store) { const k1 = store?.get('esik.karne.1') || { looked: false, iz: [] }, k3 = store?.get('esik.karne.3') || { script: null }; return { v: 1, ch: 4, view: 'HK', era: 'now', side: 'A', torch: false, inv: ['kart'], binv: [], pinv: [], f: { blindsA: 1, drwA: 0, l1A: 1 }, clk: START_CLK, notes: [], iz: [], hint: {}, hints: 0, time: 0, k1, k3 }; },
  items: {
    kart: { n: 'Ziyaretçi kartı', d: 'Kat 7, Yatak 07. 22 Aralık. Ziyaret saati 07.00 – 09.07.' },
    havlu: { n: 'Havlu', d: 'Aynanın üstünden aldım. Nemli, sanki biri az önce yüzünü kurulamış.' },
    anahtar7: { n: 'Küçük anahtar', d: 'Hastanın avucundan. Etiketinde 07 yazıyor.' },
    not7: { n: 'Not', d: S => S.f.noteRead ? `Aynada okudum: “${NOTE}”` : 'Montumun cebinden. Benim yazım, ama ters.', act: S => [['Oku', readNote]] }
  },
  combine(G, a, b) { const is = (x, y) => (a === x && b === y) || (a === y && b === x); if (is('havlu', 'not7')) return () => G.say('Kâğıt ıslanır.'); return null; },
  traces: { koridor: 'Hemşire masasının yanında.', tahta: 'Beyaz tahtanın altında.', kapi: 'Kapının pervazında.', komodin: 'Komodinin yanında.', mont: 'Montumun astarında.', gece: 'Öbür tarafta, yatağın yanında.', pencere: 'Öbür tarafta, pencerenin kenarında.' },
  steps: [
    { id: 'giris', done: S => S.f.in, h: ['Kat 7. Kapının yanında bir kart okuyucu var.', 'Babamın paltosundan çıkan ziyaretçi kartı bende.', 'Ziyaretçi kartını servis kapısının sağındaki okuyucuya kullan.'] },
    { id: 'havlu', done: S => S.f.towel, h: ['Tahtada bir not var: ayna örtülü kalsın.', 'Banyodaki aynanın üstüne bir havlu asılmış.', 'Kapıya dön, banyoya gir, aynanın üstündeki havluyu al.'] },
    { id: 'gec', done: S => S.f.crossed, h: ['Aynada biri var. Sırtı dönük.', 'Ayna örtülü kalsın diye yazmışlar. Neden?', 'Havlusuz aynaya dokun.'] },
    { id: 'jaluzi', done: S => S.f.bOpen, h: ['Burası çok karanlık. Pencere kapalı.', 'Jaluzi inik.', 'Bu tarafta pencereye yaklaş, jaluziye dokun.'] },
    { id: 'yumruk', done: S => S.f.fist || S.f.keyB, h: ['Bu tarafta yatan biri var, ama kapıya yakın yatakta.', 'Ay ışığında ona bak.', 'Bu taraftaki ilk yataktaki hastanın eline dokun.'] },
    { id: 'lamba', done: S => lampB(S) || S.f.keyB, h: ['Dosyası ters yazılmış: “Işığa tepki var: el.” Ama ay ışığı o yatağa ulaşmıyor.', 'Yatağın üstünde okuma lambası var; bu taraftan yanmıyor. Öbür tarafta jaluziyi açınca karşıda ne olmuştu?', 'Öbür tarafa geç; boş yatağın okuma lambasının ipini çekip söndür. Sonra geri gel.'] },
    { id: 'anahtar', done: S => S.f.keyB, h: ['Lamba yandı mı?', 'Işık eline vurunca avucunu açmış.', 'Bu taraftaki ilk yatakta, hastanın açık eline dokun, anahtarı al.'] },
    { id: 'cekmece', done: S => S.f.keyA || (S.f.drwIn === 'anahtar7' && S.f.drwA) || S.f.lk, h: ['Elimdekiler aynadan geçmiyor.', 'Ne açarsan karşıda kapanır. Bu tarafta açık olan çekmece, öbür tarafta kapalı.', 'Anahtarı bu taraftaki açık komodin çekmecesine koy, çekmeceyi kapat. Sonra öbür tarafa geç.'] },
    { id: 'al', done: S => S.f.keyA || S.f.lk, h: ['Öbür tarafta çekmece kapanınca bu tarafta ne olur?', 'Pencerenin altındaki komodine bak.', 'Komodinin açık çekmecesinden anahtarı al.'] },
    { id: 'dolap', done: S => S.f.lk, h: ['Anahtar bir kilide ait.', 'Odanın kapısının yanında kilitli bir hasta eşyaları dolabı var.', 'Kapıya dön, metal dolaba anahtarı kullan.'] },
    { id: 'not', done: S => S.f.note, h: ['Dolapta benim montum var.', 'Ceplerine bak.', 'Montuna dokun, cebindeki notu al.'] },
    { id: 'oku', done: S => S.f.noteRead, h: ['Not ters yazılmış.', 'Ters yazıyı düz gösteren bir şey var bu odada.', 'Banyoya git, notu aynaya kullan.'] },
    { id: 'saat', done: S => S.clk === GOAL, h: ['Ziyaretin bittiği saat yazılı bir yerde: kartta, tabelada, tahtada.', 'Ziyaret 09.07’de bitiyor. Öbür taraftaki saat, buradakinin ayna görüntüsü: buradaki ne kadar ileri, oradaki o kadar geri.', 'Kapının üstündeki saati ikiyi elli üç geçeye (2.53) kur. Öbür tarafta dokuzu yedi geçe görünür.'] },
    { id: 'son', done: S => S.f.end, h: ['Saat hazır.', 'Notta ne yazıyordu? Aynaya bak.', 'Banyodaki aynaya dokun.'] }
  ],
  ambient(G) {
    const S = G.S, n = G.snd, B = S.side === 'B', v = G.view || S.view, room = v !== 'HK';
    n.loop('amb_hast', B ? 0 : room ? .5 : .65, { len: 20, fade: 1.4 }); n.loop('amb_ters', B ? .6 : 0, { len: 20, fade: 1.4 });
    n.loop('bip_a', !B && room && !S.f.turn ? (v === 'Hay' ? .12 : .35) : 0, { fade: .8 }); n.loop('bip_b', B ? (v === 'Hayb' ? .12 : .35) : 0, { fade: .8 });
  },
  onView(G) { this.ambient(G); },
  async intro(G) {
    G.lock++; G.cine = true; await G.go('HK', { cut: true }); G.hud(); G.gfx.s.fade = 0; G.overlay(G.el('div', 'card', '<p>4. bölüm</p><h2>Diğer Deniz</h2>'), { noX: true, bg: '#000' }); G.snd.play('boom', { vol: .4 }); await G.wait(2600);
    G.snd.play('asansor', { vol: .7 }); await G.wait(1700); G.closeOv(); chapter.ambient(G); await G.anim(2400, k => G.gfx.s.fade = k); G.cine = false; G.hud(); G.lock--; G.save();
    G.note('start', 'Sabah. Hastane, 7. kat. Saat 08.53. Ziyaretçi kartında yazan yer: Yatak 07. Ziyaret 09.07’de bitiyor.'); await G.say(['Kat 7. Saat 08.53.', 'Ziyaret dokuzu yedi geçe bitiyor.']);
  }
};
