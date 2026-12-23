// 5. BÖLÜM: ARALIK. Yedinci katın sahanlığı ve yedi ayrı 21 Aralık. Kapı, çerçevedeki takvim yaprağının gecesine açılır.
// Kurallar: eşikten yalnız yapraklar geçer; zaman ileri akar (önceki bir gecede bırakılan şey sonraki gecelerde yerinde durur).
import { ASSETS } from './assets.js';
const T = (...l) => G => G.say(l);
const mark = (c, x, y, s, a = .5, col = '#d8caa0') => { c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round'; for (const [o, k] of [[1.6, '#000000'], [0, col]]) { c.globalAlpha = a * (o ? .8 : 1); c.strokeStyle = k; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-9 + o, 14 + o); c.lineTo(-9 + o, -14 + o); c.lineTo(9 + o, -14 + o); c.lineTo(9 + o, 14 + o); c.moveTo(3 + o, 2 + o); c.lineTo(3.4 + o, 2.4 + o); c.stroke(); } c.restore(); };
const izHs = (id, x, y, when) => ({ id: 'iz' + id, z: 9, r: [x - 26, y - 30, x + 26, y + 30], when: S => !S.iz.includes(id) && (!when || when(S)), on: G => G.trace(id) });
const vis = (v, k) => { const r = ASSETS.rect[v]?.[k]; if (!r) return false; const w = r[2] - r[0], h = r[3] - r[1]; if (w > 1.1 || h > 1.25) return false; const cw = Math.min(1, r[2]) - Math.max(0, r[0]), ch = Math.min(1, r[3]) - Math.max(0, r[1]); return cw > .006 && ch > .008 && cw * ch >= .3 * w * h; };
const has = (v, k) => !!ASSETS.rect[v]?.[k];
const pc = (v, k) => { const r = ASSETS.rect[v][k]; return [(r[0] + r[2]) / 2 * 2000, (r[1] + r[3]) / 2 * 900, (r[2] - r[0]) / 2 * 2000, (r[3] - r[1]) / 2 * 900]; };
const DOORSVG = '<svg viewBox="0 0 60 80" style="width:60%;height:60%;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round"><path d="M12 72V10h36v62M36 12v60"/></svg>';

export const YEARS = [2026, 2025, 2019, 2013, 2005, 1998, 1997];
const ORDER = [2005, 2026, 1998, 2019, 1997, 2025, 2013];               // yaprakların arkasındaki resmin soldan sağa sırası
const V = y => 'Y' + String(y % 100).padStart(2, '0');
const PID = y => 'y' + y, isPage = i => /^y\d{4}$/.test(i), pageY = i => +i.slice(1);
const DAY = { 1997: 'Pazar', 1998: 'Pazartesi', 2005: 'Çarşamba', 2013: 'Cumartesi', 2019: 'Cumartesi', 2025: 'Pazar', 2026: 'Pazartesi' };
const NUM = ['Bir.', 'İki.', 'Üç.', 'Dört.', 'Beş.', 'Altı.', 'Yedi.'];
const LIST = [['1997', 'saklambaç'], ['1998', 'DENİZ'], ['2005', 'OYUN'], ['2013', 'BİTTİ'], ['2019', 'boş'], ['2025', 'ÇIK'], ['2026', '?']];
const IZ = { sahanlik: [150, 460], y26: [1560, 520], y19: [240, 600], y13: [560, 400], y05: [975, 600], y98: [250, 640], y97: [1700, 690] };
const code1 = S => String(S.k1?.code || '427').padStart(3, '0').slice(-3);

// ---------- envanter: yapraklar her yerde, geri kalanı yalnız bulunduğu gecede
function inv(S) { if (!S.yinv) return S.inv; return S.year ? (S.yinv[S.year] ||= [...S.pages.map(PID)]) : S.inv; }
function givePage(G, y, quiet) {
  const S = G.S; if (S.pages.includes(y)) return; S.pages.push(y); const id = PID(y);
  for (const L of [S.inv, ...Object.values(S.yinv)]) if (!L.includes(id)) L.push(id);
  G.save(); G.drawInv(id); if (!quiet) G.snd.play('paper'); G.buzz(12);
}
const hasPage = (S, y) => S.pages.includes(y);
function takePage(G, y) { const S = G.S, id = PID(y); S.pages = S.pages.filter(p => p !== y); for (const L of [S.inv, ...Object.values(S.yinv)]) { const k = L.indexOf(id); if (k >= 0) L.splice(k, 1); } if (G.sel === id) G.sel = null; G.save(); G.drawInv(); }

// ---------- saat (her odada dokuzu altı geçe durur)
function drawClock(c, cx, cy, rx, ry, m, col = '#1e1a14') {
  c.save(); c.translate(cx, cy); c.strokeStyle = col; c.lineCap = 'round';
  const hand = (a, L, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(-Math.sin(a) * rx * .12, Math.cos(a) * ry * .12); c.lineTo(Math.sin(a) * rx * L, -Math.cos(a) * ry * L); c.stroke(); };
  hand(m / 720 * Math.PI * 2, .48, Math.max(2.2, rx * .08)); hand((m % 60) / 60 * Math.PI * 2, .74, Math.max(1.6, rx * .05));
  c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, rx * .06, ry * .06, 0, 0, 7); c.fill(); c.restore();
}
async function clockUI(G, y) {
  const S = G.S, ns = 'http://www.w3.org/2000/svg', d = G.el('div', 'clockui'), svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '-110 -110 220 220'); d.append(svg);
  const get = () => S.clk[y] ?? 546;
  const draw = () => { const m = get(); let h = `<circle r="100" fill="#ece3c8" stroke="#5a3a1e" stroke-width="8"/><g stroke="#241c15" stroke-linecap="round">`;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, s = Math.sin(a), k = -Math.cos(a); h += `<line x1="${s * 80}" y1="${k * 80}" x2="${s * 90}" y2="${k * 90}" stroke-width="${i % 3 ? 3 : 6}"/>`; }
    h += `<line x1="0" y1="8" x2="0" y2="-46" stroke-width="9" transform="rotate(${m / 720 * 360})"/><line x1="0" y1="10" x2="0" y2="-74" stroke-width="5" transform="rotate(${(m % 60) / 60 * 360})"/><circle r="6" fill="#241c15"/></g>`; svg.innerHTML = h; };
  draw(); const row = G.el('div', 'rowb'); let last = 0;
  const set = v => { S.clk[y] = ((v % 720) + 720) % 720; draw(); const n = performance.now(); if (n - last > 70) { G.snd.play('tik', { vol: .35 }); last = n; } };
  for (const [lab, dm] of [['−10 dk', -10], ['−1 dk', -1], ['+1 dk', 1], ['+10 dk', 10]]) { const b = G.el('button', 'lnk', lab); b.onclick = e => { e.stopPropagation(); set(get() + dm); }; row.append(b); }
  let drag = false; const ang = e => { const r = svg.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), yy = e.clientY - (r.top + r.height / 2); return (Math.atan2(x, -yy) / (Math.PI * 2) + 1) % 1; };
  svg.onpointerdown = e => { drag = true; svg.setPointerCapture(e.pointerId); }; svg.onpointerup = svg.onpointercancel = () => { drag = false; };
  svg.onpointermove = e => { if (!drag) return; const mn = Math.round(ang(e) * 60) % 60; let dd = mn - (get() % 60); if (dd > 30) dd -= 60; if (dd < -30) dd += 60; if (dd) set(get() + dd); };
  d.append(G.el('p', 'cap2', 'Yelkovanı sürükle ya da düğmeleri kullan.'), row); G.snd.play('tik', { vol: .3 });
  await G.overlay(d, { onClose: () => { G.save(); G.refresh(); } });
  if (!S.f.clkSeen) { G.f('clkSeen', 1); G.note('saat', 'Her gecede saat dokuzu altı geçe durmuş. 1997’de dolap bir dakika sonra, dokuzu yedi geçe açılmıştı.'); }
  if (get() === 547) {
    if (y === 2005 && !S.f.clk05) { G.lock++; try { await G.wait(500); G.snd.play('dolap5'); S.f.clk05 = 1; G.save(); await G.refresh(); } finally { G.lock--; } G.note('aralik05', '2005’te saati dokuzu yedi geçeye kurunca dolabın kapağı aralandı.'); return G.say(['Saat dokuzu yedi geçti.', 'Dolabın kapağı kendiliğinden aralandı.']); }
    if (y !== 2005) return G.say(['Saat dokuzu yedi geçiyor.', 'Dolap kıpırdamadı. Bu gecede başka bir şeyle kilitli.']);
  }
}

// ---------- radyo (2019): kadranda sekiz şehir, yayın Prag ile Viyana'nın arasında
const CITIES = [['Ankara', 550], ['Londra', 648], ['Berlin', 693], ['Roma', 846], ['Prag', 954], ['Viyana', 1056], ['Paris', 1206], ['Moskova', 1440]];
async function radioUI(G, y) {
  const S = G.S; if (y !== 2019) return G.say(y === 2025 ? 'Radyonun ayar düğmesi çıkarılmış.' : y === 2005 ? 'Radyonun fişi çekilmiş.' : y === 2013 ? ['Babamın radyosu. Kadranın üstüne bir kâğıt yapıştırılmış.', '“Her yıl aynı yerde.”'] : y === 1997 ? 'Radyo kısık. Bir şarkının sonu.' : 'Radyo ölü. Kadranda yine sekiz şehir.');
  if (S.f.radio19) return G.say('Yayın bitti. Kadran Prag ile Viyana’nın arasında duruyor.');
  const d = G.el('div', 'radui'), f = () => S.freq; S.freq ??= 700;
  d.innerHTML = '<div class="rd"><div class="sc"></div><i class="nd"></i></div><b class="fr"></b><div class="rowb"></div><p class="cap2">İbreyi sürükle ya da düğmeleri kullan.</p>';
  const sc = d.querySelector('.sc'), nd = d.querySelector('.nd'), fr = d.querySelector('.fr'), row = d.querySelector('.rowb'), X = v => (v - 520) / (1500 - 520) * 100;
  CITIES.forEach(([n, v], i) => sc.insertAdjacentHTML('beforeend', `<span class="${i % 2 ? 'hi' : ''}" style="left:${X(v)}%"><em></em>${n}</span>`));
  sc.insertAdjacentHTML('beforeend', `<s style="left:${X(1005)}%"></s>`);
  let done = false;
  const upd = async () => { nd.style.left = X(f()) + '%'; fr.textContent = f() + ' kHz'; const near = Math.abs(f() - 1005); G.snd.loop('static', near < 2 ? 0 : .35 - Math.max(0, 30 - near) / 120, { fade: .2 });
    if (near < 2 && !done) { done = true; G.snd.loop('static', 0, { fade: .2 }); G.closeOv(); await G.wait(300); tuned(G); } };
  const set = v => { if (done) return; S.freq = Math.max(520, Math.min(1500, Math.round(v))); upd(); };
  for (const [lab, dv] of [['−10', -10], ['−1', -1], ['+1', 1], ['+10', 10]]) { const b = G.el('button', 'lnk', lab); b.onclick = e => { e.stopPropagation(); set(f() + dv); }; row.append(b); }
  const rd = d.querySelector('.rd'); let drag = false; const at = e => { const r = rd.getBoundingClientRect(); return 520 + (e.clientX - r.left) / r.width * 980; };
  rd.onpointerdown = e => { drag = true; rd.setPointerCapture(e.pointerId); set(at(e)); }; rd.onpointermove = e => drag && set(at(e)); rd.onpointerup = rd.onpointercancel = () => { drag = false; };
  upd(); G.snd.play('dial', { vol: .5 }); await G.overlay(d, { onClose: () => { G.snd.loop('static', 0, { fade: .3 }); G.save(); } });
}
async function tuned(G) {
  const S = G.S; G.lock++; try {
    await G.speak('r19', [[.3, 'Yirmi bir Aralık, iki bin on dokuz.'], [3.5, '(gong)'], [5.5, 'Ölçüm.'], [6.7, 'Boş.']]);
    await G.wait(400); G.snd.play('kilit5'); await G.wait(500); G.snd.play('dolap5'); S.f.radio19 = 1; G.save(); await G.refresh();
  } finally { G.lock--; }
  G.note('yayin19', '2019’da radyoyu Prag ile Viyana’nın tam ortasına, 1005’e getirdim. Babamın ölçümü çaldı: “Boş.” Ardından dolabın mandalı açıldı.');
  G.say(['Yayının sonunda dolabın içinden bir tık geldi.', 'Kapağı açıldı.']);
}

// ---------- kelime kutusu (2025): dört yıl, dört kelime
const WORDS = ['Uyan', 'Deniz', 'Saklambaç', 'Oyun', 'Ölçüm', 'Bitti', 'Boş', 'Çık'];
async function wordBox(G) {
  const S = G.S; if (S.f.box25) return G.say('Kutu açık ve boş. Kapağın içinde babamın yazısı: “Kapı beni tanımazsa diye.”');
  S.wb ||= [null, null, null, null]; let sel = 0;
  const d = G.el('div', 'kb wbx', '<h4>H. A.</h4><div class="ws"></div><div class="wt"></div><button class="lnk">Kapağı kaldır</button>'), ws = d.querySelector('.ws'), wt = d.querySelector('.wt');
  const draw = () => { ws.innerHTML = ''; ['1998', '2005', '2013', '2025'].forEach((y, i) => { const b = G.el('button', i === sel ? 'on' : '', `<small>${y}</small><b>${S.wb[i] || '—'}</b>`); b.onclick = () => { sel = i; draw(); }; ws.append(b); }); };
  WORDS.forEach(w => { const b = G.el('button', '', w); b.onclick = () => { S.wb[sel] = w; G.snd.play('kbtn', { vol: .6 }); sel = Math.min(3, sel + 1); G.save(); draw(); }; wt.append(b); });
  d.lastChild.onclick = async () => {
    G.snd.play('tapebtn'); if (S.wb.join() === 'Deniz,Oyun,Bitti,Çık') { G.closeOv(); G.lock++; try { G.snd.play('kilit5'); await G.wait(700); S.f.box25 = 1; G.save(); givePage(G, 2019); } finally { G.lock--; }
      G.note('kutu25', '2025’te babamın kutusu dört kelimeyle açıldı: Deniz, Oyun, Bitti, Çık. İçinde 2019’un yaprağı vardı.'); await G.speak('m2025', [[.86, 'İki bin yirmi beş. Son kelime.'], [5.0, 'Sesim titriyor artık. Kapı beni tanımazsa diye korkuyorum.'], [10.9, '(gong)'], [13.3, 'Çık!']]); return G.say('Kutunun içinde bir yaprak: 21 Aralık 2019.'); }
    S.wtries = (S.wtries || 0) + 1; d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); G.snd.play('locked', { vol: .6 });
  };
  draw(); await G.overlay(d, { onClose: () => G.refresh() }); if (!S.f.wbox) { G.f('wbox', 1); G.say('Babamın kutusu. Dört yuva, her birinin altında bir yıl.'); }
}

// ---------- tekerlekli kilitler
async function wheels(G, key, n, title, answer, onOpen) {
  const S = G.S; S.whl ||= {}; S.whl[key] ||= Array(n).fill(0); const W = S.whl[key];
  const d = G.el('div', 'kb', `<h4>${title}</h4><div class="whl"></div><button class="lnk">Aç</button>`), w = d.querySelector('.whl');
  const set = (i, v) => { W[i] = (v + 10) % 10; w.children[i].querySelector('b').textContent = W[i]; G.snd.play('wheel', { rate: .95 + Math.random() * .1 }); G.save(); };
  for (let i = 0; i < n; i++) { const c = G.el('div', '', `<button aria-label="Artır">▲</button><b>${W[i]}</b><button aria-label="Azalt">▼</button>`); c.firstChild.onclick = () => set(i, W[i] + 1); c.lastChild.onclick = () => set(i, W[i] - 1); w.append(c); }
  d.lastChild.onclick = async () => { G.snd.play('tapebtn'); if (W.join('') === answer) { G.closeOv(); G.lock++; try { G.snd.play('padlock'); await G.wait(500); await onOpen(); } finally { G.lock--; } return; } d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); G.snd.play('locked', { vol: .6 }); };
  await G.overlay(d, { onClose: () => G.refresh() });
}

// ---------- dolap
async function wardrobe(G, y) {
  const S = G.S; G.snd.play('knock', { vol: .25 });
  if (y === 2026) {
    if (S.f.w26) return listSheet(G);
    if (!S.f.keyIn) { G.f('lock26', 1); return G.say(['Dolap kilitli. Anahtar deliği boş.', 'Babam bu dolabın anahtarını hiç yanından ayırmazdı.']); }
    G.lock++; try { G.snd.play('keyturn'); await G.wait(600); G.snd.play('dolap5'); S.f.w26 = 1; G.save(); await G.refresh(); } finally { G.lock--; }
    await G.say(['Anahtar kilitteydi. Babamın 2025’te bıraktığı yerde.', 'Dolap boş. Kapağının içine bir şeyler yazılmış.']); return listSheet(G);
  }
  if (y === 2025) return G.say(S.f.keyIn ? 'Anahtar kilitte duruyor. Babam onu hiç çeviremedi.' : ['Dolap kilitli.', 'Babamın koltuğu ona dönük.']);
  if (y === 2019) { if (!S.f.radio19) return G.say(['Dolabın kapağı mandallı. Mandalın kilidi yok, ama açılmıyor.', 'Yerdeki bantlar dolabın ölçülerini çiziyor.']); if (!hasPage(S, 2013)) { givePage(G, 2013); await G.refresh(); G.note('y2013', '2019’da açılan dolabın içinde 2013’ün yaprağı vardı.'); return G.say('Dolabın dibinde bir yaprak: 21 Aralık 2013.'); } return G.say('Dolap boş. Arka duvarında yedi küçük çizik.'); }
  if (y === 2013) { if (S.f.knock && S.f.drw13) return G.say('İçeriden ses gelmiyor artık.'); G.lock++; try { await G.say('(dolabın içinden vuruşlar)', { cls: 'sound', ms: 600 }); await G.speak('vur13', [[.3, '(tak tak)'], [1.85, '(tak)'], [3.1, '(tak)'], [4.35, '(tak tak)']]); } finally { G.lock--; } if (!S.f.knock) { G.f('knock', 1); G.note('vurus', '2013’te dolabın içinden biri vuruyor: dört öbek. İki, bir, bir, iki.'); } return G.say(['Dolap içeriden kilitli.', 'Biri vuruyor. Dört öbek. Her seferinde aynı.']); }
  if (y === 2005) { if (!S.f.clk05) return G.say(['Dolap kilitli değil, ama kapağı açılmıyor.', 'Sanki doğru zamanı bekliyor.']); if (!hasPage(S, 1998)) { G.snd.play('cloth', { vol: .4 }); givePage(G, 1998); await G.refresh(); G.note('y1998', '2005’te dolabın aralığından içeri elimi uzattım: 1998’in yaprağı.'); return G.say(['Aralıktan elimi uzattım.', 'Bir yaprak: 21 Aralık 1998.']); } return G.say('Dolap aralık. İçerisi karanlık.'); }
  if (y === 1998) return G.say(['Dolabın kapağına bir resim yapıştırılmış.', 'Kilitli. Anahtar deliğinin üstü bantla kapatılmış.']);
  if (y === 1997) return S.f.end ? G.say('Dolap boş.') : jigsaw(G);
}
async function listSheet(G) {
  const S = G.S; await G.sheet('baba', `<p>Dolabın kapağının içi, babamın yazısıyla:</p>${LIST.map(([y, w]) => `<p>${y} · ${w}</p>`).join('')}`);
  if (!S.f.list) { G.f('list', 1); G.note('liste', 'Dolabın kapağının içinde babam her yılın yanına bir kelime yazmış: 1997 saklambaç, 1998 DENİZ, 2005 OYUN, 2013 BİTTİ, 2019 boş, 2025 ÇIK, 2026 ?'); G.say('Dört kelime büyük harfle yazılmış. 2026’nın yanı boş.'); }
}

// ---------- yapboz (1997): yedi yaprağın arkası tek bir resim
async function jigsaw(G) {
  const S = G.S, have = YEARS.filter(y => S.pages.includes(y));
  if (!S.f.frames) { G.f('frames', 1); G.say('Dolabın kapağında yedi küçük çerçeve var. Her birine bir yaprak sığıyor.'); }
  S.jig ||= [...YEARS].reverse().filter(y => have.includes(y));
  for (const y of have) if (!S.jig.includes(y)) S.jig.push(y);
  let sel = -1; const d = G.el('div', 'jig'), row = G.el('div', 'jr'), PW = 400, M = 22, TW = PW * 7 + 2 * M;
  const draw = () => { row.innerHTML = ''; for (let i = 0; i < 7; i++) { const y = S.jig[i], b = G.el('button', 'js' + (i === sel ? ' on' : '') + (y ? '' : ' empty')); b.style.left = (i * PW) / TW * 100 + '%'; b.style.width = (PW + 2 * M) / TW * 100 + '%'; if (y) b.innerHTML = `<img src="img/yb_${y}.webp" alt="${y} yaprağı">`; b.onclick = () => pick(i); row.append(b); } };
  const pick = i => { if (!S.jig[i]) return; if (sel < 0) { sel = i; G.snd.play('paper', { vol: .4 }); return draw(); } if (sel === i) { sel = -1; return draw(); } [S.jig[sel], S.jig[i]] = [S.jig[i], S.jig[sel]]; sel = -1; G.snd.play('paper', { vol: .5 }); G.save(); draw(); check(); };
  const check = async () => { if (S.jig.length === 7 && S.jig.every((y, i) => y === ORDER[i])) { d.classList.add('ok'); G.snd.play('solve'); await G.wait(1800); G.closeOv(); finale(G); } };
  d.append(G.el('p', 'cap2', have.length < 7 ? `Yedi çerçeve. Elimde ${have.length} yaprak var.` : 'Yaprakları ters çevirdim. Arkalarında bir resim var. İkisine dokun, yerlerini değiştir.'), row); draw();
  await G.overlay(d, { onClose: () => G.save() });
}
async function finale(G) {
  const S = G.S; G.lock++; G.cine = true; G.hud();
  try {
    G.note('resim', 'Yedi yaprağın arkası tek bir resimmiş: odanın kapısı, saat, kapakları açık boş bir dolap, dolaba bakan büyük bir adam ve hemen arkasında küçük bir çocuk. Üstünde: ARKANA BAK.');
    await G.say('ARKANA BAK.', { ms: 2200 }); G.snd.play('dolap5'); S.f.end = 1; G.save(); await G.refresh(); await G.wait(700);
    await G.say(['Dolap açıldı.', 'Boş.'], { ms: 2000 }); G.snd.loop('amb_past', 0, { fade: 2 }); await G.wait(500);
    await G.speak('f5_gel', [[.3, '(uzaktan, babamın sesi) Geliyorum.']]); await G.wait(1200); G.snd.play('breath', { vol: .35 }); await G.wait(900);
    await G.speak('c5_sobe', [[.05, 'Sobe!']]); await G.wait(900); G.snd.stopAll(1); await G.anim(1800, k => G.gfx.s.fade = 1 - k); G.snd.play('boom', { vol: .6 });
  } finally { G.cine = false; G.lock--; }
  await G.wait(1500); endCard(G);
}
async function endCard(G) {
  const S = G.S, m = Math.max(1, Math.round(S.time / 60)); G.V = null; G.snd.loop('mus_box', .6, { bus: 'mus', fade: 4 });
  const d = G.el('div', 'end', `<div><h2>EŞİK</h2><p>5. bölümün sonu.<br>Aralık</p></div><div class="side"><dl><dt>Yapraklar</dt><dd>7/7</dd><dt>Geceler</dt><dd>${S.seen.length}/7</dd><dt>İzler</dt><dd>${S.iz.length}/7</dd><dt>İpucu</dt><dd>${S.hints || 'Kullanmadın'}</dd><dt>Süre</dt><dd>${m} dakika</dd></dl><p>Seçimlerin kaydedildi. Son bölüm hepsini hatırlayacak.</p></div>`);
  const n = G.el('button', 'pbtn', '6. bölüme geç: Eşik'), b = G.el('button', 'lnk', 'Ana menü');
  const keep = () => { G.closeOv(); S.over = true; G.store.set('esik.karne.5', { iz: S.iz, hints: S.hints, time: S.time }); G.store.del('esik.kayit.1'); G.snd.stopAll(1); };
  n.onclick = () => { keep(); G.begin(6); }; b.onclick = () => { keep(); G.title(); }; d.lastChild.append(n, b); G.overlay(d, { noX: true, bg: '#030504' });
}

// ---------- sahanlık ve kapı
async function enterYear(G, y) {
  const S = G.S; G.lock++; try {
    G.snd.play('door', { vol: .7 }); await G.wait(400); S.pinned = null; S.year = y; givePage(G, y, true); S.f.rule1 ||= 1; G.save();
    const first = !S.seen.includes(y); if (first) S.seen.push(y);
    await G.go(V(y), { zoom: .25 }); chapter.ambient(G);
    if (first) { await G.wait(500); const k = S.seen.length; await G.speak('f5_' + k, [[.25, '(uzaktan, babamın sesi) ' + NUM[k - 1]]], { vol: .8 }); }
  } finally { G.lock--; }
  const left = (S.yinv[y] || []).filter(i => !isPage(i));
  if (S.seen.length === 1 && y === 2026) { G.note('ilk', 'Kapı 2026’nın 21 Aralık gecesine açıldı. Uzaktan babamın sesi sayıyor. Saklambaç gibi.'); return G.say(['Bizim oda. 2026.', 'Uzakta biri sayıyor. Babamın sesi.']); }
  if (left.length) return G.say(`${left.map(i => chapter.items[i].n).join(', ')} hâlâ burada. Bıraktığım yerde.`);
  G.say(`21 Aralık ${y}.`);
}
async function leaveYear(G) {
  const S = G.S, y = S.year; if (!y) return; const left = (S.yinv[y] || []).filter(i => !isPage(i));
  S.year = null; G.save();
  if (left.length && !S.f.rule2) { G.f('rule2', 1); G.note('kural2', 'Eşikten yalnız yapraklar geçiyor. Elimdeki başka her şey kaldığı gecede kalıyor.'); setTimeout(() => G.say([`${left.map(i => chapter.items[i].n).join(', ')} eşikten geçmedi.`, 'İçeride, kaldığı gecede kaldı.']), 700); }
}
async function door(G, it) {
  const S = G.S;
  if (it) { const y = pageY(it), old = S.pinned; takePage(G, y); if (old) givePage(G, old, true); S.pinned = y; G.snd.play('paper'); G.save(); await G.refresh(); G.f('pinned', 1); await G.say(old ? [`Çerçevedeki ${old} yaprağını aldım.`, `Yerine ${y} yaprağını taktım. Kapı aralandı.`] : `Yaprağı çerçeveye taktım: 21 Aralık ${y}. Kapı aralandı.`); return; }
  if (!S.pinned) return G.say(['Çerçeve boş. Kapı kilitli.', 'Kapının çerçevesine bir yaprak takmam lazım.']);
  return enterYear(G, S.pinned);
}
async function frame(G) {
  const S = G.S; if (!S.pinned) return G.say('Kapının üstünde pirinç bir çerçeve. Boş. Bir takvim yaprağı sığar.');
  const a = await G.ask(`Çerçevede bir yaprak var: 21 Aralık ${S.pinned}.`, ['Yaprağı al', 'Bırak']); if (a !== 0) return;
  const y = S.pinned; S.pinned = null; givePage(G, y); G.save(); await G.refresh(); G.say('Yaprağı aldım. Kapı kapandı.');
}
async function stairs(G, up) {
  const S = G.S; if (up) return G.say('Yukarısı yok. Merdiven tavanda bitiyor.');
  G.lock++; try { G.snd.play('steps'); await G.anim(700, k => G.gfx.s.fade = 1 - k); S.down = (S.down || 0) + 1; await G.wait(300); G.snd.play('stair8', { vol: .6 }); await G.anim(700, k => G.gfx.s.fade = k); } finally { G.lock--; }
  G.say(['Bir kat indim.', S.down > 2 ? 'Yine 7. kat. Yine aynı paspas.' : 'Yine 7. kat. Kapıda yine 07 yazıyor.']);
  if (S.down === 3) G.note('merdiven', 'Merdivenden kaç kat inersem ineyim, yine 7. kattayım. Bu bina yalnız bir kattan ibaret.');
}

// ---------- görünümler
const close = n => ({ lit: n + '_lit', z: n, sfx: ['lit'] });
const DRAWERS = ['drawer0', 'drawer1', 'drawer2'];
function roomHs(y) {
  const v = V(y), L = [], add = (k, h) => { if (vis(v, k)) L.push(Object.assign({ r: k }, h)); }, S0 = null;
  add('door', { on: G => G.go('Y7', { zoom: -.2 }) });
  for (const k of ['ward', 'doorN', 'doorS']) add(k, { z: k === 'ward' ? 1 : 2, on: G => wardrobe(G, y), use: { key25: G => keyUse(G, y) } });
  add('keyhole', { z: 6, pad: 18, on: G => wardrobe(G, y), use: { key25: G => keyUse(G, y) } });
  add('clock', { z: 2, on: G => clockUI(G, y) }); add('face', { z: 4, pad: 8, on: G => clockUI(G, y) });
  add('radio', { z: 3, on: G => radioUI(G, y) }); add('dial', { z: 4, pad: 6, on: G => radioUI(G, y) });
  add('cal', { z: 3, pad: 10, on: G => G.say(y === 1997 ? ['21 Aralık 1997. Pazar.', 'Bugün.'] : [`21 Aralık ${y}. ${DAY[y]}.`, 'Yaprak duvara yapışmış gibi. Koparılmıyor.']) });
  add('console', { z: 1, on: G => G.say(y === 2005 ? 'Konsol örtünün altında.' : 'Konsolun üç çekmecesi var.') });
  if (y !== 2005) DRAWERS.forEach((k, i) => add(k, { z: 3, on: G => (y === 2013 && i === 1) ? drawer13(G) : G.say(i === 1 && y === 2013 ? '' : ['Çekmece boş.', 'Bir kibrit kutusu. Boş.', 'Eski faturalar.'][(i + y) % 3]) }));
  add('vase', { z: 3, on: G => G.say(y === 1997 ? 'Taze çiçekler. Annem bu sabah almış.' : y === 1998 ? 'Vazo boş.' : 'Çiçekten geriye sapı kalmış.') });
  add('curtain', { on: T('Perdenin ardında yine gece.') }); add('window', { on: G => G.say(y === 1997 ? 'Karşı binada ışıklar yanıyor. Herkes evde.' : 'Pencerede ayın ışığı. Karşı bina karanlık.') });
  add('radiator', { z: 1, on: T('Kalorifer ılık.') }); add('rug', { on: G => G.say(y === 1997 ? 'Kilimin köşesi kalkık. Altında bir tahta gevşek.' : 'Kilim.') });
  add('suit', { z: 3, pad: 10, on: G => suitcase(G, y) });
  if (y === 2025) { add('armchair', { z: 2, on: armchair }); add('blanket', { z: 3, on: armchair }); add('key', { z: 6, pad: 16, when: S => !S.f.key25, on: armchair }); add('wbox', { z: 5, pad: 10, on: wordBox }); add('tea', { z: 4, pad: 12, on: T('Babamın çay bardağı. Dibinde soğumuş çay.') }); }
  if (y === 2019) { add('tripod', { z: 2, on: T('Babamın ışığı. Dolaba çevrilmiş.') }); add('olcum', { z: 3, on: T('Duvara tebeşirle yazılmış ölçüler.', '1,38 · 2,10 · 0,58. İç: 0,58?', 'ÖLÇÜM · BOŞ · 21.12.2019') }); add('tape', { on: T('Yerdeki bantlar dolabın ölçüsünü çiziyor. Bir adım fazla.') }); }
  if (y === 2013) { add('notes', { z: 2, on: notes13 }); add('radios', { z: 2, on: T('Söküp yeniden kurduğu radyolar. Hepsi aynı yere ayarlı.') }); }
  if (y === 2005) { add('cover', { z: 2, on: T('Beyaz örtüler. Annem gittikten sonra babam her şeyi örtmüş.') }); add('cover2', { z: 4, on: note05 }); }
  if (y === 1998) { add('resim', { z: 4, pad: 8, on: drawing98 }); add('candles', { z: 4, pad: 10, on: T('Üç mum. Biri yeni yakılmış.') }); add('tin', { z: 5, pad: 14, on: tin98 }); }
  return L;
}
async function keyUse(G, y) {
  const S = G.S; if (y !== 2025) return G.say('Bu kilide uymuyor.');
  G.drop('key25'); S.f.keyIn = 1; G.snd.play('metal', { vol: .5 }); G.save(); await G.refresh();
  G.note('anahtar', '2025’te babamın koltuğundaki anahtarı dolabın kilidine taktım ve orada bıraktım. Babam onu hiç çeviremedi.');
  G.say(['Anahtar kilide oturdu.', 'Çevirmiyorum. Babam bu dolabı hiç açamadı.', 'Anahtar orada kaldı.']);
}
async function armchair(G) {
  const S = G.S; G.snd.play('cloth', { vol: .4 });
  if (!S.f.key25) { S.f.key25 = 1; G.give('key25'); G.save(); await G.refresh(); G.note('koltuk', '2025’te babamın koltuğu dolaba dönük. Üstünde küçük bir anahtar vardı.'); return G.say(['Babamın koltuğu. Dolaba dönük.', 'Battaniyenin üstünde küçük bir anahtar.']); }
  G.say('Koltuk hâlâ ılık. Battaniyesi dizlerine göre katlanmış.');
}
async function suitcase(G, y) {
  const S = G.S; G.snd.play('cloth', { vol: .4 });
  if (y === 2026 && !hasPage(S, 2025)) { givePage(G, 2025); G.note('y2025', 'Dolabın üstündeki bavulda tek bir yaprak vardı: 21 Aralık 2025.'); return G.say(['Dolabın üstündeki bavul.', 'İçinde tek bir yaprak: 21 Aralık 2025.']); }
  G.say(y === 1997 ? 'Bavulda annemin yazlıkları.' : 'Bavul boş.');
}
async function drawer13(G) {
  const S = G.S; if (S.f.drw13) return G.say('Çekmece açık. İçinde yalnız babamın kalemi.');
  return wheels(G, 'd13', 4, 'Çekmece', '2112', async () => { S.f.drw13 = 1; G.save(); G.snd.play('drawer'); givePage(G, 2005); G.note('y2005', '2013’te konsolun çekmecesi vuruşların söylediği sayıyla açıldı: 2112. İçinde 2005’in yaprağı.'); await G.say(['Çekmece açıldı.', 'Bir yaprak: 21 Aralık 2005.']); });
}
async function notes13(G) {
  await G.sheet('baba', '<p>İçeride sayıyor.</p><p>Dört öbek. Hep aynı.</p><p>Ben sayamıyorum.</p><p>Dolabı yedi kez açtım. Boş.</p><p>21.12</p><p>O hâlâ yedi yaşında.</p>');
  G.note('notlar13', '2013’te duvarlar babamın notlarıyla kaplı: “Dört öbek. Hep aynı.” Birinde yalnız bir tarih: 21.12.');
}
async function note05(G) {
  await G.sheet('baba', '<p>Örtülü sandalyenin üstünde babamın notu:</p><p>Saat her yıl bir dakika geri kalmış buluyorum. Dokuzu altı geçe.</p><p>Dolap o gece bir dakika sonra açılmıştı.</p>');
  G.note('not05', '2005’te babamın notu: saat her yıl bir dakika geri, dokuzu altı geçe. Dolap 1997’de bir dakika sonra açılmıştı.');
}
async function drawing98(G) {
  await G.sheet('small', '<img src="img/ph5_resim.webp" alt="Çocuk resmi" style="width:100%;height:auto;display:block"><p>Bir çocuk resmi. Dolap, yanında mavi uzun biri ve kırmızı küçük biri. Üstünde: BEN BURDAYIM.</p>');
  G.note('resim98', '1998’de dolabın kapağına bir çocuk resmi yapıştırılmış: BEN BURDAYIM.');
}
async function tin98(G) {
  const S = G.S; if (S.f.tin98) return G.say('Kutu açık. İçi boş.');
  if (!S.f.tinSeen) { G.f('tinSeen', 1); await G.say(['Tenekeden kutu. 1997’de kilimin altındaydı.', 'Kapağında benim yazım: “Şifreyi sen koymuştun.”']); }
  return wheels(G, 't98', 3, 'Şifreyi sen koymuştun', code1(S), async () => { S.f.tin98 = 1; G.save(); G.snd.play('tinopen'); givePage(G, 1997); G.note('y1997', `1998’de tenekeden kutu benim şifremle açıldı: ${code1(S)}. İçinde 1997’nin yaprağı vardı.`); await G.say(['Kutu açıldı. Benim şifremle.', 'İçinde bir yaprak: 21 Aralık 1997.']); });
}

const drawKey = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#b48a3c'; c.strokeStyle = '#3a2810'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, -10, 6, 0, 7); c.fill(); c.stroke(); c.fillRect(-1.6, -5, 3.2, 14); c.fillRect(1.6, 4, 4, 2.4); c.fillRect(1.6, 7.5, 3, 2.2); c.restore(); };
function roomView(y, o = {}) {
  const v = V(y);
  return Object.assign({ room: 'oda', face: 'W', back: 'Y7', steady: true, noBeam: true, img: () => close(v), lightLevel: () => 1,
    draw(c, G) { const S = G.S; if (has(v, 'face')) { const [x, yy, rx, ry] = pc(v, 'face'); drawClock(c, x, yy, rx * .9, ry * .9, S.clk[y] ?? 546); }
      if ((y === 2025 || y === 2026) && S.f.keyIn && !(y === 2026 && S.f.w26) && has(v, 'keyhole')) { const [x, yy] = pc(v, 'keyhole'); drawKey(c, x, yy + 4, 1.3); }
      const iz = IZ[{ 2026: 'y26', 2019: 'y19', 2013: 'y13', 2005: 'y05', 1998: 'y98', 1997: 'y97' }[y]]; if (iz && !S.iz.includes({ 2026: 'y26', 2019: 'y19', 2013: 'y13', 2005: 'y05', 1998: 'y98', 1997: 'y97' }[y])) mark(c, ...iz, 1.1, .4);
      o.draw?.(c, G); },
    hs: S => { const k = { 2026: 'y26', 2019: 'y19', 2013: 'y13', 2005: 'y05', 1998: 'y98', 1997: 'y97' }[y]; return [...(k ? [izHs(k, ...IZ[k])] : []), ...roomHs(y)]; },
    leave(G) { leaveYear(G); } }, o.o || {});
}
const pageUse = Object.fromEntries(YEARS.map(y => [PID(y), G => door(G, PID(y))]));
const views = {
  Y7: { room: 'merdiven', face: 'N', steady: true, noBeam: true, img: () => close('Y7'), lightLevel: () => 1, patches: S => S.pinned ? ['Y7_open'] : [],
    draw(c, G) { const S = G.S; if (has('Y7', 'frame')) { const [x, y, rx, ry] = pc('Y7', 'frame'); if (S.pinned && !G.S.f.inside) { c.save(); c.fillStyle = '#e6dcc0'; c.fillRect(x - rx * .8, y - ry * .8, rx * 1.6, ry * 1.6); c.fillStyle = '#6d2a20'; c.fillRect(x - rx * .8, y - ry * .8, rx * 1.6, ry * .35); c.fillStyle = '#241c15'; c.font = `${ry * .7}px Forum`; c.textAlign = 'center'; c.fillText('21', x, y + ry * .35); c.restore(); } }
      if (!S.iz.includes('sahanlik')) mark(c, ...IZ.sahanlik, 1.0, .4); },
    hs: S => [izHs('sahanlik', ...IZ.sahanlik), { r: 'frame', z: 6, pad: 18, on: frame, use: pageUse }, { r: 'door', z: 1, on: G => door(G), use: pageUse }, { r: 'handle', z: 4, pad: 10, on: G => door(G), use: pageUse }, { r: 'plaque', z: 5, pad: 8, on: T('07.') },
      { r: 'peep', z: 6, pad: 10, on: G => G.say(G.S.pinned ? `Gözetleme deliğinden bakıyorum: içeride ışık var. 21 Aralık ${G.S.pinned}.` : 'Gözetleme deliğinde karanlık.') },
      { r: 'down', z: 2, on: G => stairs(G, false) }, { r: 'well', z: 1, on: T('Merdiven boşluğu. Aşağıda yine bir sahanlık. Yine 07.') }, { r: 'button', z: 5, pad: 14, on: T('Işık düğmesi. Işık sönmüyor.') },
      { r: 'mat', z: 2, on: T('Paspas. Üstünde ayak izi yok.') }, { r: 'env', z: 4, pad: 8, on: T('Yerde zarflar. Hepsi 07’ye. Hepsinin tarihi 21 Aralık.') }, { r: 'meter', z: 2, on: T('Sayaç dolabı. İbre dönmüyor.') }, { r: 'plant', z: 2, on: T('Kurumuş bir çiçek.') },
      { r: 'rule', z: 5, pad: 10, on: rule }],
    enter(G) { G.S.year = null; } },
  Y26: roomView(2026, { o: { patches: S => S.f.w26 ? ['Y26_ward'] : [] } }),
  Y25: roomView(2025, { o: { patches: S => S.f.key25 && ASSETS.patch.Y25_nokey ? ['Y25_nokey'] : [] } }),
  Y19: roomView(2019, { o: { patches: S => S.f.radio19 ? [hasPage(S, 2013) && ASSETS.patch.Y19_empty ? 'Y19_empty' : 'Y19_ward'] : [] } }),
  Y13: roomView(2013), Y05: roomView(2005, { o: { patches: S => S.f.clk05 ? ['Y05_ward'] : [] } }), Y98: roomView(1998),
  Y97: roomView(1997, { o: { patches: S => S.f.end ? ['Y97_ward'] : [] } })
};
async function rule(G) {
  await G.sheet('deniz', '<p>Bunu ben yazdım. Yine unutursam diye.</p><p>1. Kapı, çerçevesindeki yaprağın gecesine açılır.</p><p>2. Eşikten yalnız yapraklar geçer.</p><p>3. Hepsi 21 Aralık. Hepsi aynı oda.</p><p>Babam saymayı bitirmeden onu bul.</p>');
  G.note('kurallar', 'Sahanlıktaki not, benim yazım: Kapı, çerçevesindeki yaprağın gecesine açılır. Eşikten yalnız yapraklar geçer. Babam saymayı bitirmeden onu bul.');
}

// ---------- telefon
async function phone(G) {
  const p = G.el('div', 'ph'); p.innerHTML = '<div class="st"><span>Servis yok</span><span class="low">%3</span></div><div class="clock">21:06</div><div class="date">21 Aralık</div><div class="sp"></div><p style="text-align:center;opacity:.6;padding:1em">Ekran donmuş. Saat ilerlemiyor.</p>';
  await G.overlay(p);
}

const ITEM = y => ({ n: `${y} yaprağı`, d: `Takvim yaprağı: 21 Aralık ${y}, ${DAY[y]}. Arkasında bir resmin parçası.` });
export const chapter = {
  id: 5, views, phone, inv, own: n => /^(Y\d|ic_y|yb_|ph5_|ic_key25)/.test(n),
  izText: 'Aralık’ta, kapı biçiminde yedi küçük çizik var. Her gecede bir tane.',
  preload: ['door', 'paper', 'tik', 'dolap5', 'kilit5', 'static', 'wheel', 'padlock', 'locked', 'steps', 'amb_aralik', 'amb_stair', 'amb_dark', 'f5_1'],
  fresh(store) {
    const k1 = store?.get('esik.karne.1') || { code: '427' }, k3 = store?.get('esik.karne.3') || {}, k4 = store?.get('esik.karne.4') || {};
    return { v: 1, ch: 5, view: 'Y7', era: 'now', torch: false, inv: [], yinv: Object.fromEntries(YEARS.map(y => [y, []])), pages: [], pinned: 2026, year: null, seen: [], clk: {}, f: {}, notes: [], iz: [], hint: {}, hints: 0, time: 0, k1, k3, k4 };
  },
  items: { ...Object.fromEntries(YEARS.map(y => [PID(y), ITEM(y)])), key25: { n: 'Küçük anahtar', d: 'Babamın koltuğundan. Dolabın anahtarı.' } },
  combine() { return null; },
  traces: { sahanlik: 'Sahanlıkta, sayaç dolabının yanında.', y26: '2026’da, pencerenin yanında.', y19: '2019’da, kapının yanında.', y13: '2013’te, notların arasında.', y05: '2005’te, örtülerin dibinde.', y98: '1998’de, kapının yanında.', y97: '1997’de, perdenin dibinde.' },
  steps: [
    { id: 'kapi', done: S => S.seen.length > 0, h: ['Kapı aralık. Çerçevesinde bir yaprak var.', 'Çerçevedeki yaprak: 21 Aralık 2026. Kapı o geceye açılıyor.', '07’nin kapısına dokun.'] },
    { id: 'bavul', done: S => hasPage(S, 2025), h: ['Bu gecede başka bir yılın yaprağı olmalı.', 'Babam eşyalarını dolabın üstündeki bavulda saklardı.', '2026’da dolabın üstündeki bavula dokun.'] },
    { id: 'gir25', done: S => S.seen.includes(2025), h: ['Yeni bir yaprak, yeni bir gece.', 'Kapı, çerçevesindeki yaprağın gecesine açılır.', 'Sahanlıkta 2025 yaprağını kapıdaki çerçeveye kullan, sonra kapıya dokun.'] },
    { id: 'anahtar', done: S => S.f.keyIn, h: ['2026’da dolap kilitliydi; anahtar deliği boştu.', 'Anahtar 2025’te, babamın koltuğunda. Eşikten geçmiyor; ama 2025’te bırakılan şey 2026’da da orada olur.', '2025’te koltuktaki anahtarı al, dolabın kilidine kullan ve orada bırak.'] },
    { id: 'liste', done: S => S.f.list, h: ['2026’da dolabın anahtarı artık kilitte olmalı.', 'Babam dolabın kapağının içine bir şey yazmış.', '2026’ya dön (2026 yaprağını çerçeveye kullan), dolabı aç, kapağın içini oku.'] },
    { id: 'kutu', done: S => S.f.box25, h: ['2025’te konsolun üstünde babamın kutusu var: dört yuva, dört yıl.', 'Her yuvaya o yılın kelimesi girer. Kelimeler 2026’daki dolabın kapağında.', 'Yuvalara sırayla: Deniz, Oyun, Bitti, Çık.'] },
    { id: 'radyo', done: S => S.f.radio19, h: ['2019’da babam yayını ölçüyormuş.', 'Yayın hep aynı yerde: iki şehrin aralığında. Prag ile Viyana.', 'Radyoyu Prag (954) ile Viyana (1056) arasının tam ortasına, 1005 kHz’e getir.'] },
    { id: 'y2013', done: S => hasPage(S, 2013), h: ['Yayından sonra dolaptan bir tık geldi.', 'Dolabın kapağı açıldı.', '2019’da açılan dolaba dokun, içindeki yaprağı al.'] },
    { id: 'vurus', done: S => S.f.drw13, h: ['2013’te dolabın içinden biri vuruyor.', 'Vuruşları say: dört öbek. Duvardaki notlardan biri bir tarih.', 'Vuruşlar 2, 1, 1, 2: 21.12. Konsolun orta çekmecesine 2112 gir.'] },
    { id: 'saat', done: S => S.f.clk05, h: ['2005’te örtülü sandalyenin üstünde babamın bir notu var.', 'Saat bir dakika geri: dokuzu altı geçe. 1997’de dolap bir dakika sonra açılmıştı.', '2005’te duvar saatini dokuzu yedi geçeye (9.07) kur.'] },
    { id: 'y1998', done: S => hasPage(S, 1998), h: ['Dolap aralandı.', 'Aralıktan içeri bak.', '2005’te aralanan dolaba dokun.'] },
    { id: 'teneke', done: S => S.f.tin98, h: ['1998’de konsolun üstünde tenekeden bir kutu var.', 'Kapağında: şifreyi sen koymuştun. İlk bölümde, 1997’de kutuya kendi şifreni koydun.', S => `Kutuya ${code1(S)} gir.`] },
    { id: 'yapboz', done: S => S.f.end, h: ['1997’de dolabın kapağında yedi çerçeve var.', 'Yaprakların arkasındaki resim yırtık kenarlarından birleşiyor. Yedi yaprağın hepsi yanında olmalı.', 'Soldan sağa: 2005, 2026, 1998, 2019, 1997, 2025, 2013.'] }
  ],
  ambient(G) {
    const S = G.S, n = G.snd, y = S.year, v = G.view || S.view, land = v === 'Y7' || !y;
    n.loop('amb_aralik', land ? .55 : .2, { len: 20, fade: 1.4 }); n.loop('amb_stair', land ? .35 : 0, { len: 18, fade: 1.4 });
    n.loop('amb_dark', !land && y >= 2013 ? .5 : 0, { len: 20, fade: 1.4 }); n.loop('amb_06', !land && (y === 2005 || y === 1998) ? .45 : 0, { len: 20, fade: 1.4 }); n.loop('amb_past', !land && y === 1997 && !S.f.end ? .5 : 0, { len: 20, fade: 1.4 });
  },
  onView(G) { this.ambient(G); },
  async intro(G) {
    G.lock++; G.cine = true; await G.go('Y7', { cut: true }); G.hud(); G.gfx.s.fade = 0; G.overlay(G.el('div', 'card', '<p>5. bölüm</p><h2>Aralık</h2>'), { noX: true, bg: '#000' }); G.snd.play('boom', { vol: .4 }); await G.wait(2600);
    G.snd.play('switch', { vol: .5 }); await G.wait(700); G.closeOv(); chapter.ambient(G); await G.anim(2400, k => G.gfx.s.fade = k); G.cine = false; G.hud(); G.lock--; G.save();
    G.note('start', 'Yedinci kat. Merdiven yalnız buraya çıkıyor. 07’nin kapısı aralık, kapının üstündeki çerçevede bir takvim yaprağı: 21 Aralık 2026.');
    G.note('akil', 'Aklımda kalanlar: 1997’de dolap dokuzu yedi geçe açılmıştı. Babamın yayını iki şehrin aralığındaydı. Babamın kapısı dört kelimeyle açılmıştı. 1997’de tenekeden kutuya kendi şifremi koymuştum.');
    await G.say(['Yedinci kat.', '07’nin kapısı aralık. Kapının üstünde bir takvim yaprağı.']);
  }
};
