// 6. BÖLÜM: EŞİK. 21 Aralık 1997, dokuzu dört geçe. Aynanın bir yanında 1997 (dışarısı), öbür yanında dokuzu yedide donmuş Aralık (içerisi).
// Kurallar: ayna yalnız beni geçirir; bir yanda açık olan öbür yanda kapalıdır; içeride kapalı bir yere bırakılan dışarıda aynı yerde bekler;
// saat ancak yerine konan bir şeyle ilerler. Üç dakika: yayın, saat, kayıt. Dokuzu yedide dolap açılır, kutu ve dört son.
import { TAPES } from './tapes3.js';
const W6 = () => window.__esik;
const T = (...l) => G => G.say(l);
const wide = (n, S) => S.era === 'past' ? { lit: n + '_past', z: n + 'p', sfx: ['past'] } : { lit: n + '_lit', dark: n + '_dark', z: n, sfx: ['lit', 'dark'] };
const close = n => ({ lit: n + '_lit', z: n, sfx: ['lit'] });
const past = S => S.era === 'past', now = S => S.era !== 'past';
const MIN = S => 4 + !!S.f.yayin + !!S.f.saat + !!S.f.kayit;
const code1 = S => String(S.k1?.code || '427').padStart(3, '0').slice(-3);
const mark = (c, x, y, s, a = .5, col = '#d8caa0') => { c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round'; for (const [o, k] of [[1.6, '#000000'], [0, col]]) { c.globalAlpha = a * (o ? .8 : 1); c.strokeStyle = k; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-9 + o, 14 + o); c.lineTo(-9 + o, -14 + o); c.lineTo(9 + o, -14 + o); c.lineTo(9 + o, 14 + o); c.moveTo(-3 + o, 2 + o); c.lineTo(-2.6 + o, 2.4 + o); c.stroke(); } c.restore(); };
const izHs = (id, x, y, when) => ({ id: 'iz' + id, z: 9, r: [x - 26, y - 30, x + 26, y + 30], when: S => !S.iz.includes(id) && (!when || when(S)), on: G => G.trace(id) });
const IZ = { k97: [1140, 380], d97: [920, 440], b97: [520, 330], s97: [1600, 480], aA: [380, 250], wA: [700, 300], mA: [1800, 250] };
const izDraw = (c, G, id, when) => { if ((!when || when(G.S)) && !G.S.iz.includes(id)) mark(c, ...IZ[id], 1.15, .42); };

// ---------- saat
function hands(c, r, h, m, big) {
  const x = (r[0] + r[2]) / 2, y = (r[1] + r[3]) / 2, R = (r[2] - r[0]) / 2;
  const one = (a, L, w, sp) => { for (const sh of big ? [1, 0] : [0]) { c.save(); c.translate(x + sh * 5, y + sh * 7); c.rotate(a); c.globalAlpha = sh ? .35 : 1; c.fillStyle = sh ? '#000' : '#17120d'; c.beginPath(); c.moveTo(-w * .5, R * .12); c.lineTo(-w * .5, -L * sp); c.quadraticCurveTo(-w * 2.6, -L * (sp + .09), -w * .8, -L * (sp + .2)); c.lineTo(-w * .22, -L); c.lineTo(w * .22, -L); c.lineTo(w * .8, -L * (sp + .2)); c.quadraticCurveTo(w * 2.6, -L * (sp + .09), w * .5, -L * sp); c.lineTo(w * .5, R * .12); c.fill(); c.restore(); } };
  one((h % 12 + m / 60) * Math.PI / 6, R * .56, R * .045, .5); one(m * Math.PI / 30, R * .86, R * .034, .56);
  c.save(); c.fillStyle = '#6d5526'; c.beginPath(); c.arc(x, y, R * .045, 0, 7); c.fill(); c.restore();
}
function numerals(c, r) { const w = r[2] - r[0], X = (r[0] + r[2]) / 2, Y = (r[1] + r[3]) / 2; c.save(); c.fillStyle = '#1c140c'; c.globalAlpha = .8; c.textAlign = 'center'; c.font = `${w * .119}px Forum`; for (let i = 1; i < 13; i++) { const t = i * Math.PI / 6; c.fillText(i, X + Math.sin(t) * w * .344, Y - Math.cos(t) * w * .344 + w * .041); } c.lineWidth = 1.6; c.strokeStyle = '#1c140c'; for (let i = 0; i < 60; i++) { const t = i * Math.PI / 30, a = w * .418, b = w * (i % 5 ? .438 : .452); c.beginPath(); c.moveTo(X + Math.sin(t) * a, Y - Math.cos(t) * a); c.lineTo(X + Math.sin(t) * b, Y - Math.cos(t) * b); c.stroke(); } c.restore(); }
function glassDoor(c, r, open) { if (!open) return; const x = r[0], y0 = r[1] + 6, y1 = r[3] - 6, w = (r[2] - r[0]) * .55; c.save(); c.fillStyle = 'rgba(210,225,220,.13)'; c.strokeStyle = '#a07c3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y0); c.lineTo(x - w, y0 + 26); c.lineTo(x - w, y1 - 26); c.lineTo(x, y1); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(255,255,240,.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - w * .25, y0 + 40); c.lineTo(x - w * .6, y1 - 60); c.stroke(); c.restore(); }
async function tick(G, n = 1) { for (let i = 0; i < n; i++) { G.snd.play(i % 2 ? 'tock' : 'tick', { vol: .5 }); await G.wait(520); } }
async function minute(G, why) {
  const S = G.S, m = MIN(S); G.save(); await tick(G, 2); if (G.view === 'W' || G.view === 'clock') G.refresh();
  G.note('dk' + m, why); if (m < 7) await G.say(`Saat dokuzu ${['', '', '', '', 'dört', 'beş', 'altı'][m]} geçiyor.`);
}

// ---------- radyo: 1997'de çocuğun çıkartmaları şehir adlarını kapatıyor
const CITIES = ['ANKARA', 'SOFYA', 'ATİNA', 'VİYANA', 'PRAG', 'BERLİN', 'PARİS', 'LONDRA'], GAP = .5;
const STK = [['#e8b72e', 'star'], ['#d4573a', 'heart'], ['#4c88c4', 'fish'], ['#6aa84f', 'tree'], ['#e07b2e', 'sun'], ['#8e5fb4', 'moon'], ['#c94a6a', 'house'], ['#3f9a94', 'boat']];
function sticker(c, x, y, s, col, kind, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = '#f3ead2'; c.strokeStyle = 'rgba(60,40,20,.35)'; c.lineWidth = 1.5; const k = s * .5; c.beginPath(); c.roundRect(-k, -k * .8, k * 2, k * 1.6, k * .25); c.fill(); c.stroke();
  c.fillStyle = col; c.beginPath(); const q = k * .6;
  if (kind === 'star') { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? q * .42 : q; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } }
  else if (kind === 'heart') { c.moveTo(0, q * .7); c.bezierCurveTo(-q * 1.2, -q * .1, -q * .5, -q * .9, 0, -q * .3); c.bezierCurveTo(q * .5, -q * .9, q * 1.2, -q * .1, 0, q * .7); }
  else if (kind === 'fish') { c.ellipse(-q * .15, 0, q * .7, q * .4, 0, 0, 7); c.moveTo(q * .45, 0); c.lineTo(q, -q * .4); c.lineTo(q, q * .4); }
  else if (kind === 'tree') { c.moveTo(0, -q); c.lineTo(q * .75, q * .45); c.lineTo(-q * .75, q * .45); c.rect(-q * .12, q * .45, q * .24, q * .4); }
  else if (kind === 'sun') { c.arc(0, 0, q * .55, 0, 7); }
  else if (kind === 'moon') { c.arc(0, 0, q * .7, 0, 7); c.fill(); c.fillStyle = '#f3ead2'; c.beginPath(); c.arc(q * .35, -q * .2, q * .6, 0, 7); }
  else if (kind === 'house') { c.moveTo(0, -q); c.lineTo(q * .8, -q * .2); c.lineTo(q * .6, -q * .2); c.lineTo(q * .6, q * .7); c.lineTo(-q * .6, q * .7); c.lineTo(-q * .6, -q * .2); c.lineTo(-q * .8, -q * .2); }
  else if (kind === 'boat') { c.moveTo(-q, q * .1); c.lineTo(q, q * .1); c.lineTo(q * .6, q * .6); c.lineTo(-q * .6, q * .6); c.moveTo(0, q * .1); c.lineTo(0, -q); c.lineTo(q * .6, -q * .1); c.lineTo(0, -q * .1); }
  c.fill(); c.restore();
}
function radioDraw(c, G) {
  const S = G.S, d = G.R('radio', 'dial'), w = d[2] - d[0], h = d[3] - d[1], P = past(S), dial = P ? S.dial : GAP, x = d[0] + w * (60 + dial * 1280) / 1400;
  c.save(); c.fillStyle = '#1f1005'; c.textAlign = 'center'; c.globalAlpha = .88; c.font = `${w * .0285}px Forum`;
  for (let i = 0; i < 8; i++) { const X = d[0] + w * (80 + (i + .5) * 155) / 1400, Y = d[1] + h * .535; if (P) { c.globalAlpha = 1; sticker(c, X, Y - h * .04, w * .068, STK[i][0], STK[i][1], ((i * 37) % 11 - 5) * .025); } else { c.globalAlpha = .88; c.fillText(CITIES[i], X, Y); } }
  c.globalAlpha = .88; c.fillStyle = '#1f1005'; for (let i = 0; i < 57; i++) { const X = d[0] + w * (80 + i * 1240 / 56) / 1400; c.fillRect(X - .8, d[1] + h * (i % 8 === 4 ? .245 : .28), 1.6, h * (i % 8 === 4 ? .07 : .035)); }
  c.globalAlpha = 1; c.fillStyle = '#00000055'; c.fillRect(x + 4, d[1] + 8, 5, h - 14); c.fillStyle = '#8e2a18'; c.fillRect(x - 2.5, d[1] + 6, 5, h - 12);
  for (const k of ['knobA', 'knobB']) { const r = G.R('radio', k), X = (r[0] + r[2]) / 2, Y = (r[1] + r[3]) / 2, R = (r[2] - r[0]) * .5;
    if (k === 'knobB' && (P ? !S.f.knob97 : S.f.knobA)) { c.fillStyle = '#2a1d12'; c.beginPath(); c.ellipse(X, Y, R * 1.02, R * 1.05, 0, 0, 7); c.fill(); c.fillStyle = '#140d07'; c.beginPath(); c.ellipse(X, Y, R * .72, R * .74, 0, 0, 7); c.fill(); c.fillStyle = '#9a7a3e'; c.beginPath(); c.arc(X, Y, R * .16, 0, 7); c.fill(); continue; }
    const a = dial * 9 * (k === 'knobB' ? 1 : .3) - 2, q = R * .6; c.strokeStyle = '#c7a869aa'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(X + Math.sin(a) * q * .35, Y - Math.cos(a) * q * .35); c.lineTo(X + Math.sin(a) * q, Y - Math.cos(a) * q); c.stroke(); }
  c.restore();
}
async function tuned(G) {
  const S = G.S; G.lock++; try {
    G.snd.loop('static', 0, { fade: .2 }); S.f.yayin = 1; G.save(); await G.wait(300);
    await G.speak('r6', [[.3, 'Dinleyen var mı?'], [2.9, 'Burası Aralık.'], [5.4, 'Yerine konan her şey, geceye bir dakika verir.'], [9.9, 'Bir dakika.']]);
    await minute(G, '1997’de radyoyu çıkartmaların arasındaki yayına getirdim. Bir ses: “Yerine konan her şey, geceye bir dakika verir.” Saat bir dakika ilerledi.');
  } finally { G.lock--; }
  G.say('Sesi tanıyorum. Benim sesim.');
}

// ---------- çekmeceler: içeride (Aralık) bırakılan dışarıda (1997) bekler
const BOX = { console: 'konsolun çekmecesi', night: 'komodinin çekmecesi', desk: 'masanın çekmecesi' };
const AITEMS = ['dugme', 'cassette_bad'];
const iname = i => chapter.items[i].n.toLowerCase();
function boxUse(k) { return Object.fromEntries(['dugme', 'cassette_bad', 'cassette_ok', 'pencil', 'bardak'].map(i => [i, G => deposit(G, k, i)])); }
async function deposit(G, k, i) {
  const S = G.S; if (past(S)) return G.say(['Burada bıraktığım şey burada kalır.', 'Defterde öyle yazıyor: içeride bırakılan dışarıda bekler. Burası dışarısı.']);
  G.drop(i); S.box[k].push(i); G.snd.play('drawer', { vol: .6 }); G.save(); G.f('dep', 1);
  if (!S.f.depNote) { G.f('depNote', 1); G.note('cekmece', 'Aralık’ta bir çekmeceye bir şey bıraktım. Defter, dışarıda aynı yerde bekleyeceğini söylüyor.'); }
  G.say(`${chapter.items[i].n} ${BOX[k]}nde. Çekmeceyi kapattım.`);
}
async function boxTap(G, k, flavor) {
  const S = G.S, L = S.box[k];
  if (now(S)) { if (!L.length) return G.say(flavor || `${BOX[k][0].toUpperCase() + BOX[k].slice(1)} boş.`); const a = await G.ask(`${BOX[k][0].toUpperCase() + BOX[k].slice(1)}nde: ${L.map(iname).join(', ')}.`, ['Geri al', 'Bırak']); if (a !== 0) return; for (const i of L.splice(0)) G.give(i, true); G.snd.play('drawer', { vol: .5 }); G.save(); return; }
  if (!L.length) return G.say(flavor);
  const got = L.splice(0); G.snd.play('drawer', { vol: .6 }); for (const i of got) G.give(i, true); G.save(); await G.refresh();
  if (!S.f.boxSeen) { G.f('boxSeen', 1); G.note('kural3', '1997’de çekmeceyi açtım: Aralık’ta bıraktığım şey buradaydı. İçeriden dışarıya geçiyor; tersi değil.'); }
  G.say([`Çekmeceyi açtım. ${got.map(i => chapter.items[i].n).join(', ')}.`, 'Aralık’ta bıraktığım yerde.']);
}

// ---------- ayna
async function cross(G) {
  const S = G.S, to = past(S) ? 'now' : 'past'; G.lock++; G.cine = true; G.hud();
  try {
    G.snd.play('gecis'); await G.anim(1100, k => { G.gfx.s.shift = k * 1.3; G.gfx.s.fade = 1 - k * .9; });
    S.era = to; G.sel = null; G.drawInv(); await G.go('S', { cut: true }); G.light();
    await G.anim(1100, k => { G.gfx.s.shift = 1.3 * (1 - k); G.gfx.s.fade = .1 + .9 * k; }); G.gfx.s.shift = 0; G.gfx.s.fade = 1;
  } finally { G.cine = false; G.lock--; G.hud(); }
  chapter.ambient(G);
  if (to === 'now' && !S.f.crossed) { G.f('crossed', 1); G.note('aralik', 'Aynanın öbür yanı: aynı oda, ama soğuk. Saat dokuzu yedi geçe donmuş. Elimdekiler 1997’de kaldı.'); return G.say(['Aynanın öbür yanındayım.', 'Aynı oda. Soğuk. Saat dokuzu yedi geçe donmuş.', 'Elimdekiler öbür tarafta kaldı.']); }
  if (to === 'past' && !S.f.back97) { G.f('back97', 1); return G.say(['1997.', 'Mutfakta babam hâlâ sayıyor.']); }
}
async function sheetA(G) {
  const S = G.S; G.snd.play('cloth'); S.f.sheetA = 1; G.save(); await G.refresh();
  G.say(['Örtüyü indirdim.', 'Aynada oda var. Işığı sıcak. Orada saat dokuzu dört.']);
}

// ---------- defter (1997, babamın masası; son sayfa benim yazım)
async function logbook(G) {
  await G.sheet('deniz', '<p>Babamın defteri açık. Son sayfa benim yazımla:</p><p>1. Ayna bir kapıdır. Yalnız beni geçirir. Elimdeki kalır.</p><p>2. Bir yanda açık olan, öbür yanda kapalıdır.</p><p>3. İçeride kapalı bir yere bırakılan, dışarıda aynı yerde bekler.</p><p>4. Saat, yerine konan bir şeyle ilerler.</p><p>Dokuzu yedide dolap açılır. Kutuyu sen kilitledin.</p>');
  if (!G.S.f.log) { G.f('log', 1); G.note('defter', 'Babamın defterinin son sayfası benim yazım: ayna yalnız beni geçirir; bir yanda açık olan öbür yanda kapalıdır; içeride kapalı bir yere bırakılan dışarıda bekler; saat yerine konan bir şeyle ilerler.'); }
}

// ---------- dolaptaki çocuk
async function child(G) {
  const S = G.S; if (G.sel) G.deselect();
  if (S.f.open) return G.say('Dolap ardına kadar açık.');
  if (S.f.sulk) return G.say('Aralıktan bakmıyor. Kızgın.');
  G.lock++; let a;
  try {
    if (!S.f.met) { G.snd.play('breath', { at: 'W' }); await G.wait(700); await G.speak('c6_a', [[.1, 'Yine mi sen? Sessiz ol. Babam sayıyor.']], { at: 'W' }); G.f('met', 1); G.note('cocuk', 'Dolabın aralığında yine o çocuk. Kırmızı montlu. “Sessiz ol, babam sayıyor.”'); }
    a = await G.ask('Dolabın aralığında kırmızı bir mont.', S.f.pencil ? ['Babam seni ne zaman bulacak?', 'Sen kimsin?', 'Hiç'] : ['Kalemini bana verir misin?', 'Sen kimsin?', 'Hiç']);
    if (a === 1) { await G.speak('c6_kim', [[.1, 'Sen biliyorsun.']], { at: 'W' }); return; }
    if (a === 0 && S.f.pencil) { await G.speak('c6_son', [[.1, 'Dokuzu yedi geçe beni bulacak. Hep öyle.']], { at: 'W' }); return; }
    if (a !== 0) return;
    await G.speak('c6_b', [[.1, 'Kalemimi mi? Bilirsen veririm.']], { at: 'W' });
    G.speak('c6_q1', [[.1, 'Babam kaça kadar sayıyor?']], { at: 'W' }); await G.wait(1200);
    const q1 = await G.ask('“Babam kaça kadar sayıyor?”', ['Yediye', 'Yirmiye', 'Yirmi bire', 'Yüze']); await G.wait(250);
    G.speak('c6_q2', [[.1, 'Peki bu kaçıncı saklanışım?']], { at: 'W' }); await G.wait(1300);
    const q2 = await G.ask('“Peki bu kaçıncı saklanışım?”', ['Altıncı', 'Yedinci', 'Sekizinci']); await G.wait(250);
    if (q1 !== 2 || q2 !== 1) { S.tries = (S.tries || 0) + 1; await G.speak('c6_no', [[.1, 'Bilemedin. Hiç dinlemiyorsun.']], { at: 'W' }); G.snd.play('dolap4', { vol: .4 }); S.f.sulk = 1; G.save(); G.note('bilmedin', 'Çocuğun iki sorusu var: babam kaça kadar sayıyor, bu kaçıncı saklanışı. Bilemezsem aralığı kapatıyor.'); a = -2; }
    else { await G.speak('c6_ok', [[.1, 'Al. Ucunu ben ısırdım, sen ısırma.']], { at: 'W' }); S.f.pencil = 1; G.give('pencil'); G.save(); G.note('kalem', 'Çocuk iki sorusunu bildim diye altıgen kalemini verdi. Ucu ısırılmış.'); }
  } finally { G.lock--; }
  if (a === -2) return G.go('W', { zoom: -.15 });
  if (S.f.pencil && a === 0) G.say('Altıgen bir kurşun kalem. Eli buz gibiydi.');
}
async function listen(G) {
  const S = G.S; G.lock++; try { G.snd.play('glass_on', { vol: .6 }); await G.wait(500);
    await G.speak('f6_say', [[.3, '(duvarın ardından, boğuk) On yedi.'], [2.3, 'On sekiz.'], [4.5, 'On dokuz.'], [6.4, 'Yirmi.'], [7.6, 'Yirmi bir.'], [10.3, 'Önüm, arkam, sağım, solum, sobe!'], [14.1, 'Saklanmayan ebe!'], [17.1, 'Bir daha.'], [19.2, 'Bir.'], [20.4, 'İki.']]);
  } finally { G.lock--; }
  if (!S.f.heard) { G.f('heard', 1); G.note('duvar', 'Bardağı duvara dayayıp dinledim: mutfakta babam sayıyor. Bir yere kadar sayıyor, “sobe” diyor, sonra baştan başlıyor.'); }
  G.say('Bitirince baştan başlıyor. Hiç bitmiyor.');
}

// ---------- kayıt
async function record(G) {
  const S = G.S; G.snd.play('tapebtn');
  if (MIN(S) < 6) { await G.wait(300); G.snd.play('rewind', { vol: .5 }); return G.say(['Kaydet’e bastım. Bant döndü, sonra kendiliğinden başa sardı.', 'Babam bu kaydı dokuzu altı geçe yapmıştı. Saat daha oraya gelmedi.']); }
  G.drop('cassette_ok'); S.f.kayit = 1; G.save(); G.lock++;
  try {
    G.snd.play('kayit_on', { vol: .6 }); await G.wait(600); await G.say('Kaydet’e bastım. Odada kimse konuşmuyor. Ama bant bir ses topluyor.', { ms: 2600 });
    await G.speak('m1997', TAPES.m1997.segs.map(s => [s.t0, s.txt]));
    await minute(G, '1997’de sardığım kaseti babamın kasetçalarına taktım ve kaydettim. Bant babamın sesini topladı, ama babam odada değildi. Saat dokuzu yedi oldu.');
    await openWard(G);
  } finally { G.lock--; }
}
async function openWard(G) {
  const S = G.S; G.snd.play('gong', { vol: .5 }); await G.wait(900); if (G.view !== 'W') await G.go('W', { zoom: .1 });
  G.snd.play('dolap5'); S.f.open = 1; G.save(); await G.refresh(); G.snd.loop('finaldrone', .35, { len: 20, fade: 3 });
  G.note('dolap97', 'Dokuzu yedi geçe dolabın kapakları açıldı. İçerisi soğuk bir ışıkla dolu. Çocuk sırtını bana dönmüş, ışığa bakıyor.');
  await G.say(['Dokuzu yedi geçti.', 'Dolabın kapakları ardına kadar açıldı. İçi soğuk bir ışıkla dolu.', 'Çocuk sırtını bana dönmüş. Işığa bakıyor.']);
}

// ---------- kutu ve son
async function tinWheels(G) {
  const S = G.S; S.whl ||= [0, 0, 0]; const W = S.whl;
  const d = G.el('div', 'kb', '<h4>Kutuyu sen kilitledin</h4><div class="whl"></div><button class="lnk">Aç</button>'), w = d.querySelector('.whl');
  const set = (i, v) => { W[i] = (v + 10) % 10; w.children[i].querySelector('b').textContent = W[i]; G.snd.play('wheel', { rate: .95 + Math.random() * .1 }); G.save(); };
  for (let i = 0; i < 3; i++) { const c = G.el('div', '', `<button aria-label="Artır">▲</button><b>${W[i]}</b><button aria-label="Azalt">▼</button>`); c.firstChild.onclick = () => set(i, W[i] + 1); c.lastChild.onclick = () => set(i, W[i] - 1); w.append(c); }
  d.lastChild.onclick = async () => { G.snd.play('tapebtn'); if (W.join('') === code1(S)) { G.closeOv(); G.lock++; try { G.snd.play('padlock'); await G.wait(500); G.snd.play('tinopen'); S.f.tin = 1; G.save(); await G.refresh(); } finally { G.lock--; } G.note('kutu', 'Tenekeden kutu benim şifremle açıldı. İçinde iki kâğıt var; ikisinde de aynı ad yazıyor.'); return slips(G); } d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); G.snd.play('locked', { vol: .6 }); };
  await G.overlay(d, { onClose: () => G.refresh() });
}
const SLIPS = '<div class="slips"><div class="slip c"><b>DENİZ</b><small>onun yazısı</small></div><div class="slip m"><b>Deniz</b><small>benim yazım</small></div></div>';
function ends(S) {
  const k1 = S.k1 || {}, k4 = S.k4 || {}, told = !!k1.name || k4.ad === 0, iz = ['k1', 'k2', 'k3', 'k4', 'k5'].reduce((a, k) => a + (S[k]?.iz?.length || 0), 0) + S.iz.length;
  return { kapat: true, degis: told, uyu: !!k1.looked, esik: iz >= 42 && !told, iz };
}
async function slips(G) {
  const S = G.S; await G.sheet('small slipsheet', `<p>Kutunun içinde iki kâğıt.</p>${SLIPS}<p>İkisinde de aynı ad. Kutuda kalan, dolapta bekler.</p>`);
  const E = ends(S), O = [['kapat', 'Onun kâğıdını bırak, kapağı kapat'], ['degis', 'Benim kâğıdımı bırak, onunkini ona ver'], ['uyu', 'Kutuyu bırak, yatağa uzan'], ['esik', 'İkisini de bırak, kapağı açık bırak']].filter(([k]) => E[k]);
  const a = await G.ask('Kutuda kalan, dolapta bekler.', [...O.map(o => o[1]), 'Biraz daha düşün']); if (a < 0 || a >= O.length) return;
  return ending(G, O[a][0]);
}
async function ending(G, k) {
  const S = G.S; S.f.end = k; G.save(); G.lock++; G.cine = true; G.hud(); G.snd.loop('finaldrone', 0, { fade: 2 });
  try {
    if (k === 'kapat') {
      G.snd.play('tinclose'); await G.say(['Onun kâğıdını kutuda bıraktım. Kapağı kapattım.'], { ms: 2400 }); await G.go('W', { zoom: -.1 }); await G.wait(500);
      await G.say('Çocuk bir adım geri çekildi. Işığın içine.', { ms: 2400 }); G.snd.play('dolap5'); S.f.open = 0; G.save(); await G.refresh(); await G.wait(900);
      G.snd.play('breath', { vol: .3 }); await G.say('Dolabın kapakları kapandı. Mutfakta babam yeniden saymaya başladı.', { ms: 3000 });
      await G.anim(2200, k2 => G.gfx.s.fade = 1 - k2); G.snd.play('boom', { vol: .5 }); await G.wait(1400);
      G.V = null; G.overlay(G.el('div', 'card', '<p>Sabah</p>'), { noX: true, bg: '#000' }); await G.wait(2200); G.closeOv(); await G.wait(400);
      const p = G.el('div', 'ph'); p.innerHTML = '<div class="st"><span>Servis yok</span><span class="low">%1</span></div><div class="clock">07:07</div><div class="date">22 Aralık</div><div class="sp"></div><div class="hd">Ben</div><div class="bub">Kapıyı kapattın. Ben hâlâ içerideyim.</div><div class="sp"></div>'; G.snd.play('vibrate'); await G.overlay(p);
    } else if (k === 'degis') {
      G.snd.play('paper'); await G.say('Benim kâğıdımı kutuda bıraktım. Onunkini katlayıp avucuna koydum.', { ms: 2800 }); await G.go('W', { zoom: -.1 }); await G.wait(400);
      await G.speak('c6_sira', [[.1, 'Sıra sende.']], { at: 'W' }); G.snd.play('steps', { vol: .4 }); S.f.empty = 1; G.save(); await G.refresh(); await G.wait(800);
      await G.speak('f6_bul', [[.2, '(mutfaktan, babamın sesi) Buldum seni!']]); await G.wait(700);
      await G.say(['Dolaba girdim. Kapaklar arkamdan kapandı.', 'Burası soğuk. Altı çizik. Yedinciyi ben çiziyorum.'], { ms: 2800 });
      S.era = 'now'; await G.go('ward', { cut: true }); G.light(); await G.wait(1400);
      const p = G.el('div', 'ph'); p.innerHTML = '<div class="st"><span>Servis yok</span><span class="low">%3</span></div><div class="clock">21:07</div><div class="date">21 Aralık</div><div class="sp"></div><div class="hd">Deniz</div><div class="bub me"><span class="ty"></span></div><div class="sp"></div>'; G.overlay(p, { noX: true });
      const t = 'Bu gece uyursan, yarın seni kimse hatırlamayacak.', el = p.querySelector('.ty'); for (let i = 1; i <= t.length; i++) { el.textContent = t.slice(0, i); if (i % 2) G.snd.play('kbtn', { vol: .25 }); await G.wait(55); }
      await G.wait(900); G.snd.play('sent'); el.insertAdjacentHTML('afterend', '<br><small style="opacity:.6">Gönderildi</small>'); await G.wait(2600); G.closeOv();
    } else if (k === 'uyu') {
      G.snd.play('tinclose', { vol: .5 }); await G.say('Kutuyu yere bıraktım. Kâğıtlar içinde kaldı.', { ms: 2400 }); await G.go('N', { zoom: .1 }); await G.wait(400);
      await G.say(['Yatağa uzandım. Battaniyenin kokusunu biliyorum.', 'Mutfakta sayma sesi kesildi.'], { ms: 2800 }); G.snd.play('steps', { vol: .35 }); await G.wait(1200);
      await G.speak('f6_uyu', [[.2, '(kapıdan, babamın sesi) Deniz?'], [2.4, 'Uyumuş.']]); await G.anim(2600, k2 => G.gfx.s.fade = 1 - k2); await G.wait(1000);
      G.V = null; G.snd.play('paper'); await G.overlay(G.el('div', 'doc photo', '<img src="img/ph_port_gone.webp" alt=""><p>Annem, babam. Aralarında bir boşluk.</p>'));
    } else {
      G.snd.play('paper', { vol: .5 }); await G.say(['İki kâğıdı da kutuda bıraktım.', 'Kapağı kapatmadım.'], { ms: 2600 }); await G.go('W', { zoom: -.1 }); await G.wait(600);
      await G.say('Çocuk başını çevirdi. Yüzünü görmedim. Görmem gerekmiyordu.', { ms: 3000 }); await G.speak('d6_esik', [[.2, 'Kapıyı açık bırakıyorum.']]); await G.wait(500);
      G.V = null; await G.sheet('pair', '<div class="two"><img src="img/W_past.webp" alt="1997’de dolap"><img src="img/HR2_lit.webp" alt="Hastanede kapı"></div><p>1997’de dolabın kapağı. Hastanede, yedinci kattaki kapı. İkisi de aynı açıyla aralık.</p>');
    }
  } finally { G.cine = false; G.lock--; }
  G.snd.stopAll(1); await G.wait(900); endCard(G);
}
const ENAME = { kapat: 'Kapat', degis: 'Değiş', uyu: 'Uyu', esik: 'Eşik' }, ELOCK = { degis: 'Ona adını söyleseydin.', uyu: 'Aynaya ışıkta baksaydın.', esik: 'Kırk iki izin hepsi, ve hiç söylenmemiş bir ad.' };
async function endCard(G) {
  const S = G.S, m = Math.max(1, Math.round(S.time / 60)), prev = G.store.get('esik.karne.6') || {}, seen = [...new Set([...(prev.ends || []), S.f.end])], E = ends(S);
  G.store.set('esik.karne.6', { end: S.f.end, ends: seen, iz: S.iz, hints: S.hints, time: S.time }); G.V = null; G.snd.loop('mus_box', .6, { bus: 'mus', fade: 4 });
  const lock = Object.keys(ELOCK).filter(k => !seen.includes(k)).map(k => `<li>${ENAME[k]}: ${E[k] ? 'bu sefer açıktı, seçmedin.' : ELOCK[k]}</li>`).join('');
  const d = G.el('div', 'end', `<div><h2>EŞİK</h2><p>Son: ${ENAME[S.f.end]}<br>${S.f.end === 'esik' ? 'Gerçek son.' : 'Dört sondan biri.'}</p></div><div class="side"><dl><dt>Sonlar</dt><dd>${seen.length}/4</dd><dt>İzler</dt><dd>${S.iz.length}/7 · toplam ${E.iz}/42</dd><dt>İpucu</dt><dd>${S.hints || 'Kullanmadın'}</dd><dt>Süre</dt><dd>${m} dakika</dd></dl>${lock ? `<ul class="locks">${lock}</ul>` : '<p>Bütün sonları gördün.</p>'}</div>`);
  const c = G.el('button', 'pbtn', 'Jenerik'), b = G.el('button', 'lnk', 'Ana menü'), done = () => { G.closeOv(); S.over = true; G.store.del('esik.kayit.1'); G.snd.stopAll(1); };
  c.onclick = async () => { done(); await credits(G); G.title(); }; b.onclick = () => { done(); G.title(); }; d.lastChild.append(c, b); G.overlay(d, { noX: true, bg: '#030504' });
}
async function credits(G) {
  G.snd.loop('mus_title', .5, { bus: 'mus', fade: 2 });
  const d = G.el('div', 'credits', '<div class="roll"><h2>EŞİK</h2><p>Altı bölüm</p><p>07 Numaralı Daire · Alt Kat · Kayıt Odası · Diğer Deniz · Aralık · Eşik</p><h4>Deniz</h4><p>Dolaptaki çocuk</p><h4>Baba</h4><p>Saymayı hiç bitiremeyen</p><h4>Anne</h4><p>Aynayı örten</p><p class="gap">Her şey 21 Aralık’ta, dokuzu yedi geçe oldu.</p><p>Oynadığın için teşekkürler.</p></div>');
  await new Promise(r => { const t = setTimeout(() => G.closeOv(), 30000); G.overlay(d, { bg: '#000', onClose: () => { clearTimeout(t); r(); } }); });
  G.closeOv(); G.snd.stopAll(1);
}

// ---------- telefon (yalnız Aralık'ta)
async function phone(G) {
  const p = G.el('div', 'ph'); p.innerHTML = '<div class="st"><span>Servis yok</span><span class="low">%3</span></div><div class="clock">21:07</div><div class="date">21 Aralık</div><div class="sp"></div><p style="text-align:center;opacity:.6;padding:1em">Ekran donmuş. Saat ilerlemiyor.</p>';
  await G.overlay(p);
}

// ---------- görünümler
const both = n => ({ lit: n + '_lit', dark: n + '_dark', z: n, sfx: ['lit', 'dark'] });
const cold = v => Object.defineProperty(v, 'desat', { get: () => (W6()?.S?.era === 'now' ? .32 : 0), enumerable: true });
const WARD = S => S.f.open ? [S.f.empty ? 'W97_open_e' : 'W97_open'] : [];
const views = {
  N: cold({ face: 'N', room: 'oda', turn: ['W', 'E'], img: S => wide('N', S), patches: S => past(S) ? (S.f.rug97 ? [] : ['N_pclosed']) : [],
    draw(c, G) { izDraw(c, G, 'k97', past); },
    hs: S => past(S) ? [izHs('k97', ...IZ.k97),
      { r: 'water', z: 8, pad: 6, when: S => !S.f.glass, on: async G => { G.f('glass', 1); G.give('bardak'); await G.refresh(); G.say('Bir bardak su. Suyu içtim. Bardak elimde kaldı.'); } },
      { r: 'water', z: 8, pad: 6, when: S => S.f.glass, on: T('Bardağın yeri ıslak.') },
      { r: 'night', z: 2, on: G => boxTap(G, 'night', 'Çekmecede yara bandı, bir top, iki bilye.'), use: boxUse('night') },
      { r: 'walltap', on: T('Annemin dokuduğu halı. Arkası mutfak duvarı.'), use: { bardak: listen } },
      { r: 'radiator', on: T('Sıcak. İçinden su geçiyor.') }, { r: 'bed', on: T('Yatak toplanmış. Kimse yatmamış bu gece.') }, { r: 'window', pad: 10, on: T('Karşı binada ışıklar yanıyor. Herkes evde.') },
      { r: 'portrait', z: 7, pad: 16, on: G => G.overlay(G.el('div', 'doc photo', '<img src="img/ph_port_new.webp" alt=""><p>Aile fotoğrafı. Üçümüz.</p>')) },
      { r: 'ward', on: T('Dolap. Karşısına geçmem lazım.') }, { r: 'slip', on: T('Küçük terlikler. Biri dolaba dönük.') },
      { r: 'rug', when: S => !S.f.rug97, on: async G => { if (!S.f.open) return G.say(['Kilimin köşesine bastım. Altındaki tahtalar gıcırdadı.', 'Babam sayarken açarsam duyar.']); G.snd.play('rug'); G.f('rug97', 1); await G.refresh(); G.say('Kilimi kaldırdım. Tahta yerinden oynamış. Altında tenekeden kutu.'); } },
      { r: 'tin', v: 'Np', z: 6, pad: 26, when: S => S.f.rug97, on: G => G.go('tin', { zoom: .22 }) }, { r: 'hole', v: 'Np', z: 3, pad: 14, when: S => S.f.rug97, on: G => G.go('tin', { zoom: .22 }) }]
    : [{ r: 'window', pad: 10, on: T('Pencerenin ardı siyah. Dışarısı değil, sadece siyah.') }, { r: 'night', z: 2, on: G => boxTap(G, 'night'), use: boxUse('night') },
      { r: 'water', z: 8, pad: 6, on: T('Bardak dolu. Dudak izi var. Bu tarafta hiçbir şey eksilmiyor.') }, { r: 'walltap', on: T('Halının ortasındaki göz dolaba bakıyor.') }, { r: 'radiator', on: T('Buz gibi.') },
      { r: 'bed', on: T('Yatak hâlâ sıcak.') }, { r: 'portrait', z: 7, pad: 16, on: G => G.overlay(G.el('div', 'doc photo', '<img src="img/ph_port_old.webp" alt=""><p>Aynı fotoğraf. Renkleri çekilmiş.</p>')) },
      { r: 'rug', on: T('Kilimin altında tahtalar. Kutu bu tarafta değil.') }, { r: 'ward', on: T('Dolap. Karşısına geçmem lazım.') }, { r: 'slip', on: T('İki terlik. İkisi de kapıya dönük.') }] }),
  E: cold({ face: 'E', room: 'oda', turn: ['N', 'S'], img: S => wide('E', S),
    draw(c, G) { izDraw(c, G, 'd97', past); },
    hs: S => past(S) ? [izHs('d97', ...IZ.d97), { r: 'log', z: 5, pad: 16, on: logbook }, { r: 'rec', z: 5, pad: 14, on: G => G.say(S.f.kayit ? 'Kaset içinde. Bant durdu.' : 'Babamın kasetçaları. İçi boş. Kayıt tuşu kırmızı.'), use: { cassette_ok: record, cassette_bad: T('Bandı dışarı boşalmış. Önce sarmalıyım.') } },
      { r: 'desk', z: 1, on: G => boxTap(G, 'desk', 'Masanın çekmecesinde babamın faturaları.'), use: { ...boxUse('desk'), cassette_ok: record } }, { r: 'lamp', z: 2, on: T('Masa lambası yanıyor.') }, { r: 'cup', z: 4, pad: 6, on: T('Kalemlik. Altıgen kalemin yeri boş.') },
      { r: 'walltap', on: T('Kilim. Arkasında mutfak var.'), use: { bardak: listen } }, { r: 'bed', on: T('Kırmızı battaniye. Kokusunu biliyorum.') }, { r: 'chair', on: T('Sandalye dolaba dönük.') }, { r: 'tea', z: 4, pad: 6, on: T('Babamın çayı. Hâlâ sıcak.') },
      { r: 'sheet', on: G => G.go('S', { slide: 1 }) }, { r: 'door', on: T('Antreye çıkan kapı. Arkasından babamın sesi geliyor.'), use: { bardak: listen } },
      ...['balkon', 'deniz', 'bina', 'kapi'].map(p => ({ r: p, z: 3, pad: 6, on: G => G.overlay(G.el('div', 'doc photo', `<img src="img/ph_${p}_new.webp" alt=""><p>${{ balkon: 'Balkon', deniz: 'Deniz', bina: 'Bina', kapi: 'Kapı' }[p]}</p>`)) }))]
    : [{ r: 'desk', z: 1, on: G => G.go('desk', { zoom: .18 }), use: boxUse('desk') }, { r: 'rec', z: 3, pad: 12, on: G => G.go('desk', { zoom: .18 }) }, { r: 'log', z: 3, pad: 10, on: G => G.go('desk', { zoom: .18 }) },
      { r: 'lamp', z: 2, on: T('Masa lambası. Ampulü yok.') }, { r: 'walltap', on: T('Kilimde bir düğüm hatası. Biri orada durup baştan başlamış.') }, { r: 'bed', on: T('Battaniyenin rengi çekilmiş.') }, { r: 'chair', on: T('Sandalye dolaba dönük.') },
      { r: 'sheet', on: G => G.go('S', { slide: 1 }) }, { r: 'door', on: T('Antreye çıkan kapı.') }, ...['balkon', 'deniz', 'bina', 'kapi'].map(p => ({ r: p, z: 3, pad: 6, on: T('Eski fotoğraf. Bir şey eksik.') }))] }),
  W: cold({ face: 'W', room: 'oda', turn: ['S', 'N'], img: S => wide('W', S), patches: S => past(S) ? WARD(S) : ['W_open'],
    draw(c, G) { const S = G.S; hands(c, G.R('W', 'face'), 9, past(S) ? MIN(S) : 7); izDraw(c, G, 'b97', past); },
    hs: S => [izHs('b97', ...IZ.b97, past), { r: 'clock', pad: 6, on: G => G.go('clock', { zoom: .22 }) }, { r: 'radio', pad: 6, on: G => G.go('radio', { zoom: .22 }), use: past(S) ? { dugme: G => G.go('radio', { zoom: .22 }) } : {} },
      { r: 'ward', on: G => past(S) ? (S.f.open ? wardOpen(G) : G.go('slit', { zoom: .22 })) : G.go('ward', { zoom: .2 }) },
      { r: 'console', z: 2, on: G => boxTap(G, 'console', past(S) ? 'Konsolun çekmecesinde annemin dikiş kutusu.' : null), use: boxUse('console') },
      { r: 'cal', on: T(past(S) ? '21 Aralık 1997. Pazar.' : 'Takvim yaprağı: 21 Aralık. Yılı yırtılmış.') }, { r: 'vase', on: T(past(S) ? 'Taze çiçek.' : 'Çiçekten geriye sapı kalmış.') },
      { r: 'suit', on: T(past(S) ? 'Annemin bavulu.' : 'Bavul. Etiketinde benim adım.') }, { r: 'curtain', on: T('Perde.') }] }),
  S: cold({ face: 'S', room: 'oda', turn: ['E', 'W'], img: S => wide('S', S), patches: S => now(S) && S.f.sheetA ? ['S_open'] : [],
    draw(c, G) { izDraw(c, G, 'aA', now); },
    hs: S => past(S) ? [{ r: 'sheet', on: async G => { if (!S.f.crossed && !S.f.sheet97) { G.f('sheet97', 1); const a = await G.ask('Aynanın üstündeki örtü. Annem örtmüş.', ['Örtünün altından aynaya bak', 'Dokunma']); if (a !== 0) return; } return cross(G); }, no: 'Ayna yalnız beni geçirir.' },
      { r: 'door', on: G => G.say(['Kapının ardından babamın sesi.', 'Çıkarsam oyun bozulur.']), use: { bardak: listen } }, { r: 'switch', z: 5, pad: 22, on: T('Düğme dönmüyor.') }, { r: 'cal', on: T('21 Aralık 1997. Pazar.') },
      { r: 'desk', on: T('Masa. Karşısına geçmem lazım.') }, { r: 'radio', on: T('Radyo. Karşısına geçmem lazım.') }, { r: 'clock', on: T('Duvar saati. Karşısına geçmem lazım.') }]
    : [izHs('aA', ...IZ.aA), { r: 'sheet', when: S => !S.f.sheetA, on: sheetA }, { r: 'mirror', z: 2, when: S => S.f.sheetA, on: cross, no: 'Ayna yalnız beni geçirir.' },
      { r: 'door', on: G => { G.snd.play('door', { vol: .6 }); G.say(['Kapıyı açtım. Ardında yine bu oda.', 'Kapattım.']); } }, { r: 'switch', z: 5, pad: 22, on: T('Düğme dönmüyor. Burada ışık hiç sönmüyor.') }, { r: 'cal', on: T('21 Aralık. Yılı yırtılmış.') },
      { r: 'desk', on: T('Masa. Karşısına geçmem lazım.') }, { r: 'radio', on: T('Radyo. Karşısına geçmem lazım.') }, { r: 'clock', on: T('Duvar saati. Karşısına geçmem lazım.') }] }),
  clock: cold({ face: 'W', room: 'oda', back: 'W', img: S => past(S) ? { lit: 'clock_past', z: 'clockp', sfx: ['past'] } : close('clock'), zoom: [1000, 470, 1.12],
    draw(c, G) { const S = G.S, f = G.R('clock', 'face'); numerals(c, f); hands(c, f, 9, past(S) ? MIN(S) : 7, true); glassDoor(c, G.R('clock', 'pwin'), past(S) ? S.f.glass97 : !S.f.glassA); izDraw(c, G, 's97', past); },
    fx(c, G, t) { const S = G.S; if (!past(S)) return; const f = G.R('clock', 'face'), p = G.R('clock', 'pend'), X = (f[0] + f[2]) / 2, Y0 = f[3] + 10, Y1 = (p[1] + p[3]) / 2, a = S.f.saat ? Math.sin(t * Math.PI) * .075 : .02, L = Y1 - Y0 + 40, r = (p[2] - p[0]) / 2, x = X + Math.sin(a) * L, y = Y0 - 40 + Math.cos(a) * L, k = G.fxs(), [sx, sy] = G.fxAt(x, y), [tx, ty] = G.fxAt(X + Math.sin(a) * 74, Y0 + 34);
      c.globalAlpha = G.gfx.s.fade * .95; c.strokeStyle = '#a57c38'; c.lineWidth = 5 * k; c.beginPath(); c.moveTo(tx, ty); c.lineTo(sx, sy); c.stroke(); const g = c.createRadialGradient(sx - r * .35 * k, sy - r * .4 * k, 0, sx, sy, r * k); g.addColorStop(0, '#f0cd84'); g.addColorStop(.5, '#b98a3f'); g.addColorStop(1, '#4b3414'); c.fillStyle = g; c.beginPath(); c.arc(sx, sy, r * k, 0, 7); c.fill();
      if (!S.f.saat) { const [qx, qy] = G.fxAt(X + 22, Y0 + 78); c.save(); c.translate(qx, qy); c.rotate(.5); c.fillStyle = '#e9e1c8'; c.fillRect(-14 * k, -9 * k, 28 * k, 18 * k); c.strokeStyle = '#8a7a5a'; c.lineWidth = 1; c.strokeRect(-14 * k, -9 * k, 28 * k, 18 * k); c.restore(); } c.globalAlpha = 1; },
    hs: S => past(S) ? [izHs('s97', ...IZ.s97), { r: 'face', pad: 30, on: G => G.say(S.f.saat ? `Saat dokuzu ${['', '', '', '', 'dört', 'beş', 'altı', 'yedi'][MIN(S)]} geçiyor. Yelkovan kıpırdamıyor; saat kendi ilerliyor.` : 'Yelkovan kıpırdamıyor. Sarkaç durmuş.') },
      { r: 'pwin', z: 3, pad: 10, on: clock97 }, { r: 'pend', z: 4, pad: 20, on: clock97 }, { r: 'case', on: clock97 }]
    : [{ r: 'face', pad: 30, on: T('Dokuzu yedi geçe. Hep dokuzu yedi geçe.') }, { r: 'pwin', z: 3, pad: 10, on: clockA }, { r: 'pend', z: 4, pad: 20, on: clockA }, { r: 'case', on: clockA }] }),
  radio: cold({ face: 'W', room: 'oda', back: 'W', img: S => past(S) ? { lit: 'radio_past', z: 'radiop', sfx: ['past'] } : close('radio'), zoom: [1000, 548, 1.27],
    draw: radioDraw,
    hs: S => past(S) ? [{ r: 'knobB', z: 4, pad: 14, on: G => G.say(S.f.knob97 ? 'Düğme yerinde. İbreyi sürükleyebilirim.' : ['Sağ düğme yok. Yerinde çıplak bir mil.', 'İbre kıpırdamıyor.']), use: { dugme: knob97 } },
      { r: 'dial', z: 2, on: G => G.say(S.f.yayin ? 'Yayın bitti.' : S.f.knob97 ? 'İbreyi parmağımla sürükleyebilirim.' : ['Kadranın üstüne çıkartmalar yapıştırılmış. Şehir adları kapanmış.', 'İbre kıpırdamıyor; ayar düğmesi yok.']), use: { dugme: knob97 } },
      { r: 'knobA', z: 3, pad: 10, on: T('Ses düğmesi. Bir vals çalıyor.') }, { r: 'body', on: T('Babamın radyosu. Çıkartmaları ben yapıştırmışım.'), use: { dugme: knob97 } }, { r: 'vase', on: T('Vazo.') }]
    : [{ r: 'knobB', z: 4, pad: 14, when: S => !S.f.knobA, on: async G => { G.snd.play('metal', { vol: .5 }); G.f('knobA', 1); G.give('dugme'); await G.refresh(); G.say('Ayar düğmesini çektim. Elimde kaldı.'); } },
      { r: 'knobB', z: 4, pad: 14, when: S => S.f.knobA, on: T('Düğmenin yerinde çıplak bir mil.') },
      { r: 'dial', z: 2, on: G => { if (!S.f.dialA) { G.f('dialA', 1); G.note('ibre', 'Aralık’taki radyoda şehir adları okunuyor. İbre iki şehrin arasında takılı kalmış.'); } G.say(['İbre Viyana ile Prag’ın arasında takılı kalmış.', 'Kıpırdamıyor.']); } },
      { r: 'knobA', z: 3, pad: 10, on: T('Ses düğmesi. Hoparlörden yalnız hışırtı.') }, { r: 'body', on: T('Aynı radyo. Lambaları yanıyor.') }, { r: 'vase', on: T('Kuru bir sap.') }],
    down(x, y, G) { const S = G.S; if (!past(S) || !S.f.knob97 || S.f.yayin) return false; const d = G.R('radio', 'dial'); if (y < d[1] - 70 || y > d[3] + 90) return false; this.x = x; G.snd.loop('static', .3, { fade: .15 }); return 'all'; },
    move(x, y, G) { const S = G.S, d = G.R('radio', 'dial'); S.dial = Math.max(0, Math.min(1, S.dial + (x - this.x) / (d[2] - d[0]) * .72)); this.x = x; const n = Math.abs(S.dial - GAP); G.snd.loop('static', n < .02 ? .05 : .32, { fade: .12 }); G.touchRegion([d[0] - 10, d[1] - 10, d[2] + 10, d[3] + 10]); const kb = G.R('radio', 'knobB'); G.touchRegion([kb[0] - 10, kb[1] - 10, kb[2] + 10, kb[3] + 10]); if (performance.now() - (this.lt || 0) > 60) { this.lt = performance.now(); G.snd.play('dial', { vol: .25 }); } },
    up(x, y, G, s) { const S = G.S; G.save(); if (!s.drag) { G.snd.loop('static', 0, { fade: .3 }); return; } if (Math.abs(S.dial - GAP) < .02) { S.dial = GAP; G.refresh(); return tuned(G); } G.snd.loop('static', 0, { fade: .6 }); G.say('Hışırtı. Burada yayın yok.', { ms: 1400 }); } }),
  slit: { face: 'W', room: 'oda', back: 'W', img: () => ({ lit: 'slit_past', z: 'slit', sfx: ['past'] }), zoom: [1030, 450, 1.1], enter: G => { if (!G.S.f.met) child(G); }, leave: G => { G.S.f.sulk = 0; },
    hs: () => [{ r: [640, 0, 1420, 900], on: child, use: { pencil: T('Kalemi bana verdi. Geri istemiyor.') } }] },
  ward: cold({ face: 'W', room: 'oda', back: 'W', img: () => close('ward'), zoom: [1000, 470, 1.12], patches: S => [S.f.cas && 'ward_cas'].filter(Boolean),
    draw(c, G) { izDraw(c, G, 'wA'); },
    hs: S => [izHs('wA', ...IZ.wA), { r: 'cassette', z: 4, pad: 18, when: S => !S.f.cas, on: async G => { G.f('cas', 1); G.give('cassette_bad'); await G.refresh(); G.say('Bir kaset. Bandı dışarı boşalmış.'); } },
      { r: 'tally', z: 2, on: G => { G.note('tally', 'Aralık’taki dolabın iç duvarında çizikler var. Sonuncusu yarım kalmış.'); G.say('Altı çizik. Yedincisi yarım.'); } },
      { r: 'lantern', z: 4, pad: 12, on: T('Tenekeden çocuk feneri. Bu gece işi yok.') }, { r: 'pillow', pad: 10, on: T('Küçük bir yastık. Bir çocuğun başı kadar çukur.') },
      { r: 'shoes', on: T('Kırmızı çocuk ayakkabısı. Bağcıkları ters bağlı.') }, { r: 'coat', on: T('Asılı giysiler. Hiçbirinin omzunda toz yok.') }] }),
  desk: cold({ face: 'E', room: 'oda', back: 'E', img: () => close('desk'), patches: () => ['desk_pencil'],
    draw(c, G) { izDraw(c, G, 'mA'); },
    hs: S => [izHs('mA', ...IZ.mA), { r: 'log', pad: 6, on: T('Babamın defteri. Bu tarafta sayfaları boş.') }, { r: 'pencil', z: 6, pad: 22, on: T('Kalemin yeri boş. Tozda altıgen bir iz.') },
      { r: 'rec', pad: 6, on: T('Kasetçalar. Kayıt tuşu kırık. Bu tarafta hiçbir şey kaydedilmiyor.'), use: { cassette_bad: T('Bu tarafta kayıt tutmuyor.') } }, { r: 'cup', on: T('Kuru bir tükenmez.') },
      { r: 'papers', on: T('Boş kâğıtlar. En üsttekinde bastırılarak yazılmış: “Uyuma.”'), use: boxUse('desk') }, { r: 'lamp', on: T('Masa lambası. Ampulü yok.') }, { r: 'tea', on: T('Soğuk çay.') }] }),
  tin: { face: 'N', room: 'oda', back: 'N', zoom: [1000, 520, 1.5], rv: 'tin_new0', img: S => close(S.f.tin ? 'tin_new1' : 'tin_new0'),
    hs: S => [{ r: 'lock', z: 4, pad: 20, when: S => !S.f.tin, on: tinWheels }, { r: 'lid', z: 2, when: S => !S.f.tin, on: tinWheels }, { r: 'body', z: 1, on: G => S.f.tin ? slips(G) : tinWheels(G) }] }
};
async function knob97(G) {
  const S = G.S; G.drop('dugme'); S.f.knob97 = 1; G.snd.play('metal', { vol: .5 }); G.save(); if (G.view !== 'radio') await G.go('radio', { zoom: .22 }); else await G.refresh();
  G.note('dugme97', 'Aralık’taki radyonun ayar düğmesini 1997’deki radyoya taktım. Kadrandaki şehir adlarının üstünde çıkartmalar var.'); G.say('Düğme mile oturdu. İbre kıpırdıyor.');
}
async function clockA(G) {
  const S = G.S; if (S.f.glassA) return G.say('Sarkacın camı kapalı. Sarkaç duruyor.');
  if (!S.f.glassSeen) { G.f('glassSeen', 1); const a = await G.ask('Sarkacın camı menteşesinden sarkıyor. Açık.', ['Camı kapat', 'Dokunma']); if (a !== 0) return; }
  G.snd.play('tinclose', { vol: .5 }); S.f.glassA = 1; G.save(); await G.refresh(); G.note('camA', 'Aralık’ta saatin açık camını kapattım. Uzakta bir tık duydum.');
  await G.say('Camı kapattım.'); G.snd.play('tick', { vol: .25 }); G.say('Çok uzakta, öbür tarafta bir tık.');
}
async function clock97(G) {
  const S = G.S; if (S.f.saat) return G.say('Sarkaç sallanıyor. Saat kendi yolunda.');
  if (!S.f.glass97) { if (!S.f.glassA) { G.snd.play('locked', { vol: .4 }); return G.say(['Sarkacın camı açılmıyor. Kilidi yok.', 'Sanki öbür taraftan biri tutuyor.']); } G.snd.play('kopen', { vol: .5 }); S.f.glass97 = 1; G.save(); await G.refresh(); return G.say(['Cam kendiliğinden açıldı.', 'Sarkaç durmuş. Arkasına bir kâğıt sıkıştırılmış.']); }
  G.lock++; try { G.snd.play('paper'); await G.sheet('small', '<p>Katlanmış bir kâğıt. Çocuk yazısı:</p><p style="font:400 1.5em/1.2 Forum;letter-spacing:.05em">SAAT DURURSA BABAM SAYMAYI BİTİREMEZ</p>');
    S.f.saat = 1; G.save(); G.refresh(); await minute(G, '1997’de saatin camı açıldı. Sarkacı bir kâğıt tutuyordu, çocuk yazısıyla: “Saat durursa babam saymayı bitiremez.” Kâğıdı çektim. Sarkaç sallandı, saat bir dakika ilerledi.');
  } finally { G.lock--; }
  G.say('Sarkaç sallanıyor. Saymayı bitiremesin diye durdurmuş.');
}
async function wardOpen(G) {
  const S = G.S; if (S.f.tin) return G.say('Çocuk ışığa bakıyor. Bekliyor.');
  G.say(S.f.rug97 ? ['Çocuk ışığa bakıyor.', 'Kutu kilimin altında.'] : ['Çocuk ışığa bakıyor. Bana dönmüyor.', 'Kutuyu sen kilitledin, demişti defter.']);
}

const ITEMS = { dugme: { n: 'Ayar düğmesi', d: 'Aralık’taki radyonun sağ düğmesi. Bakalit, tırtıllı.' }, cassette_bad: { n: 'Kaset', d: 'Bandı dışarı boşalmış. Sarmak lazım.' }, cassette_ok: { n: 'Kaset', d: 'Kalemle sardım. Bant yerinde.' }, pencil: { n: 'Altıgen kalem', d: 'Ucu ısırılmış. Çocuğun kalemi.' }, bardak: { n: 'Bardak', d: 'Komodinin üstündeki bardak. Boş.' } };
export const chapter = {
  id: 6, views, phone, own: n => /^([NEWS]_(past|lit|dark|open|pclosed)|[NEWS]p?_z|[NEWS]_z|clock|radio|slit|ward|desk|tin_new|W97|ph_port|ph_(balkon|deniz|bina|kapi)_new|HR2_lit|ic_(dugme|cassette|pencil|bardak))/.test(n),
  izText: 'Bu gece, kapı biçiminde yedi küçük çizik var. Dördü 1997’de, üçü aynanın öbür yanında.',
  preload: ['gecis', 'tick', 'tock', 'drawer', 'static', 'dial', 'metal', 'paper', 'gong', 'dolap5', 'tinopen', 'wheel', 'padlock', 'locked', 'amb_past', 'amb_aralik', 'c6_a', 'r6', 'f6_say', 'm1997'],
  fresh(store) {
    const g = k => store?.get(k) || {}, k1 = { code: '427', ...g('esik.karne.1') };
    return { v: 1, ch: 6, view: 'W', era: 'past', power: 1, lamp: 1, torch: false, inv: [], pinv: [], box: { console: [], night: [], desk: [] }, dial: .83, f: {}, notes: [], iz: [], hint: {}, hints: 0, time: 0, k1, k2: g('esik.karne.2'), k3: g('esik.karne.3'), k4: g('esik.karne.4'), k5: g('esik.karne.5') };
  },
  items: ITEMS,
  combine(G, a, b) {
    const is = (x, y) => (a === x && b === y) || (a === y && b === x);
    if (is('cassette_bad', 'pencil')) return async () => { G.drop('cassette_bad', 'pencil'); G.snd.play('tapewind'); await G.wait(1500); G.give('cassette_ok', 1); G.note('sarma', 'Kaseti çocuğun kalemiyle sardım. Bant yerinde.'); G.say('Kalemi makaraya soktum, bandı sardım.'); };
    if (is('bardak', 'cassette_bad')) return () => G.say('Bandı sarmak için ince, altıgen bir şey lazım.');
    return null;
  },
  traces: { k97: '1997’de, pencerenin yanında.', d97: '1997’de, yatağın başında.', b97: '1997’de, takvimin altında.', s97: '1997’de, saatin yanında.', aA: 'Aralık’ta, aynanın yanında.', wA: 'Aralık’ta, dolabın iç duvarında.', mA: 'Aralık’ta, masanın üstünde.' },
  steps: [
    { id: 'defter', done: S => S.f.log, h: ['Babamın masasında bir defter açık.', 'Defterin son sayfası benim yazım. Bu gecenin kuralları.', '1997’de doğu duvarındaki masada defteri oku.'] },
    { id: 'gecis', done: S => S.f.crossed, h: ['Defterin ilk kuralı aynadan söz ediyor.', 'Ayna güneydeki duvarda, örtünün altında. Öbür yanı Aralık.', 'Güneydeki örtüye dokun ve aynadan geç.'] },
    { id: 'dugme', done: S => S.f.knob97, h: ['1997’de radyonun ayar düğmesi yok.', 'Aralık’taki radyonun düğmesi yerinde. Ayna eşya geçirmez; ama içeride kapalı bir yere bırakılan şey dışarıda aynı yerde bekler.', 'Aralık’ta radyonun sağ düğmesini çek, radyonun altındaki konsola bırak. 1997’de konsolu aç, düğmeyi al, radyoya tak.'] },
    { id: 'yayin', done: S => S.f.yayin, h: ['1997’de kadranın şehir adları çıkartmalarla kapanmış.', 'İki radyo aynı radyo. Aralık’taki ibre yayının yerinde takılı kalmış.', 'İbreyi soldan dördüncü ve beşinci çıkartmanın tam arasına getir: Viyana ile Prag’ın arası.'] },
    { id: 'cam', done: S => S.f.glassA, h: ['1997’de saatin sarkaç camı açılmıyor.', 'Bir yanda açık olan, öbür yanda kapalıdır. Aralık’taki saatin camı açık sarkıyor.', 'Aralık’ta saatin camını kapat.'] },
    { id: 'sarkac', done: S => S.f.saat, h: ['1997’de saatin camı artık açılıyor.', 'Sarkaç durmuş. Bir şey onu tutuyor.', '1997’de saatin camını aç, sarkacın arkasındaki kâğıdı çek.'] },
    { id: 'kaset', done: S => S.f.kayit || S.pinv.includes('cassette_bad') || S.pinv.includes('cassette_ok'), h: ['Babamın kasetçalarına bir kaset lazım.', 'Kaset Aralık’taki dolabın içinde. Aynadan geçmez; çekmeceden geçer.', 'Aralık’ta kaseti dolaptan al, bir çekmeceye bırak (konsol, komodin ya da masa). 1997’de aynı çekmeceyi aç.'] },
    { id: 'kalem', done: S => S.f.pencil, h: ['Kasetin bandı boşalmış. Sarmak için altıgen bir kalem lazım; kalem dolaptaki çocukta.', 'Çocuğun iki sorusu var. Biri duvarın ardından cevaplanır, biri Aralık’taki dolabın içinden.', 'Komodindeki bardakla mutfak duvarını dinle: babam yirmi bire kadar sayıyor. Aralık’taki dolapta altı çizik var, yedincisi yarım: bu yedinci saklanış.'] },
    { id: 'kayit', done: S => S.f.kayit, h: ['Kaseti kalemle sar. Kasetçalar babamın masasında.', 'Babam bu kaydı dokuzu altı geçe yapmıştı. Saat oraya gelmeden kayıt tutmaz.', 'Önce yayını ve saati çöz. Sonra sarılmış kaseti 1997’deki kasetçalara kullan.'] },
    { id: 'kutu', done: S => S.f.tin, h: ['Dokuzu yedi geçti. Dolap açık.', 'Defter: kutuyu sen kilitledin. Kutu kilimin altında; şifresini ilk bölümde koydun.', S => `Kuzeyde kilimi kaldır, kutuya ${code1(S)} gir.`] },
    { id: 'son', done: S => !!S.f.end, h: ['Kutunun içinde iki kâğıt var.', 'Kutuda kalan, dolapta bekler.', 'Hangisini bırakacağın senin kararın.'] }
  ],
  ambient(G) {
    const S = G.S, n = G.snd, P = past(S);
    n.loop('amb_past', P && !S.f.open ? .5 : 0, { len: 20, fade: 1.4 }); n.loop('amb_aralik', P ? 0 : .5, { len: 20, fade: 1.4 }); n.loop('amb_dark', P ? 0 : .22, { len: 20, fade: 1.4 });
  },
  onView(G) { this.ambient(G); },
  async intro(G) {
    G.lock++; G.cine = true; await G.go('W', { cut: true }); G.hud(); G.gfx.s.fade = 0; G.overlay(G.el('div', 'card', '<p>6. bölüm</p><h2>Eşik</h2>'), { noX: true, bg: '#000' }); G.snd.play('boom', { vol: .4 }); await G.wait(2600);
    G.closeOv(); chapter.ambient(G); G.snd.play('tick', { vol: .4 }); await G.anim(2400, k => G.gfx.s.fade = k); G.cine = false; G.hud(); G.lock--; G.save();
    G.note('start', '21 Aralık 1997. Saat dokuzu dört geçiyor. Mutfakta babam sayıyor. Dolabın aralığında kırmızı bir mont.');
    G.note('akil', 'Aklımda kalanlar: babam kaydı dokuzu altı geçe yapmıştı. 1997’de dolap dokuzu yedi geçe açılmıştı. Kilimin altındaki kutuya kendi şifremi koymuştum.');
    await G.say(['21 Aralık 1997. Saat dokuzu dört geçiyor.', 'Mutfakta babam sayıyor. Dolabın aralığında kırmızı bir mont.']);
  }
};
