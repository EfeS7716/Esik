// 2. BÖLÜM: ALT KAT. Merdiven boşluğu, 06 numaralı daire ve giriş katı. Bulmacalar 1. bölümün karnesini okur.
import { ASSETS } from './assets.js';
const close = n => ({ lit: n + '_lit', z: n, sfx: ['lit'] }), T = (...l) => G => G.say(l);
const ANS = [5, 7, 6, 2, 4, 3, 1], BEATS = [0, 2, 3, 5, 6, 7, 8], BEAT = .52;   // mırıltı: valsin ilk cümlesi, notalar kat numarasıyla
const OBJ = { yatak: ['Yatak', '(yay gıcırtısı)'], dolap: ['Dolap', '(uzun bir gıcırtı, askılar şıngırdıyor)'], radyo: ['Radyo', '(parazit)'], pencere: ['Pencere', '(mandal, sonra rüzgâr)'], saat: ['Saat', '(tik tak, sonra tek bir gong)'], masa: ['Masa', '(çekmece sürgüsü)'], ayna: ['Ayna', '(kumaş hışırtısı)'] };
const PICS = ['yatak', 'dolap', 'radyo', 'pencere', 'saat', 'masa', 'ayna'];
const ICO = { yatak: '<path d="M3 19V7M3 15h18v4M21 19v-4M5 15v-3h5v3M11 12h8a2 2 0 0 1 2 2v1"/>', dolap: '<path d="M5 3h14v18H5zM12 3v18M10 11v2M14 11v2"/>', radyo: '<path d="M3 9h18v11H3zM7 5l9 4M15 12h3M15 15h3M15 18h3"/><circle cx="9" cy="15" r="2.6"/>', pencere: '<path d="M5 3h14v18H5zM12 3v18M5 12h14"/>', saat: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>', masa: '<path d="M3 9h18M5 9v11M19 9v11M8 9v4h8V9M11 11h2"/>', ayna: '<ellipse cx="12" cy="10" rx="5" ry="7"/><path d="M12 17v4M8 21h8M10 7l3 3"/>' };
const MAP = { portre: 'yatak', oda: 'dolap', dolap: 'dolap', radyo97: 'radyo', pencere: 'pencere' }, CANON = ['saat', 'ayna', 'masa', 'yatak', 'pencere', 'radyo', 'dolap'];
function order(iz) { const o = []; for (const i of iz || []) { const m = MAP[i]; if (m && !o.includes(m)) o.push(m); } const own = o.length; for (const c of CANON) { if (o.length >= 4) break; if (!o.includes(c)) o.push(c); } return [o.slice(0, 4), Math.min(own, 4)]; }
const INSIDE = ['ON', 'OE', 'OW', 'OS', 'tavan', 'teyp', 'foto'], O4 = ['ON', 'OE', 'OW', 'OS'];
const mark = (c, x, y, s, a = .5, col = '#d8caa0') => { c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round'; for (const [o, k] of [[1.6, '#000000'], [0, col]]) { c.globalAlpha = a * (o ? .8 : 1); c.strokeStyle = k; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-9 + o, 14 + o); c.lineTo(-9 + o, -14 + o); c.lineTo(9 + o, -14 + o); c.lineTo(9 + o, 14 + o); c.moveTo(3 + o, -13 + o); c.lineTo(3 + o, 14 + o); c.stroke(); } c.restore(); };
const izHs = (id, x, y, when) => ({ id: 'iz' + id, z: 9, r: [x - 26, y - 30, x + 26, y + 30], when: S => !S.iz.includes(id) && (!when || when(S)), on: G => G.trace(id) });
const IZ = { l7: [1040, 330], l6: [1015, 340], posta: [1700, 820], kuzey: [1110, 300], gardirop: [1430, 520], tavan: [1380, 250], teyp: [540, 330] };
const DOORSVG = '<svg viewBox="0 0 60 80" style="width:60%;height:60%;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round"><path d="M12 72V10h36v62M36 12v60"/></svg>';
const vis = (v, k) => { const r = ASSETS.rect[v]?.[k]; if (!r) return false; const w = r[2] - r[0], h = r[3] - r[1]; if (w > 1.1 || h > 1.25) return false; const cw = Math.min(1, r[2]) - Math.max(0, r[0]), ch = Math.min(1, r[3]) - Math.max(0, r[1]); return cw > .006 && ch > .008 && cw * ch >= .3 * w * h; };
const gr = (G, v, k) => { const r = G.A.rect[v][k]; return [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2, (r[2] - r[0]) / 2, (r[3] - r[1]) / 2]; };
const t307 = S => S.f.ring ? '03:07' : '03:06';

// ---------- merdiven ışığı: 30 saniyelik otomat
const stairLit = S => S.time - S.stairOn < 30 ? 1 : 0;
function stairTick(G) { const S = G.S, on = stairLit(S); if (on !== S._sl) { const was = S._sl; S._sl = on; if (was === 1 && !on) { G.snd.play('timer_off'); G.say('(otomat tıkladı, ışık söndü)', { cls: 'sound', ms: 1600, keep: true }); } G.light(); } }
async function lightBtn(G) { const S = G.S, was = stairLit(S); S.stairOn = S.time; S._sl = 1; G.snd.play('timer_on'); G.light(); G.save(); if (!was) G.flicker([.3, 1, .5, 1], 45); if (!S.f.light1) { G.f('light1', 1); G.note('light', 'Merdivenin ışığı otuz saniye yanıyor, sonra kendiliğinden sönüyor. Her katta turuncu bir düğme var.'); G.say('Işık yandı. Bir yerde bir otomat tıkırdamaya başladı.'); } }
const stair = o => Object.assign({ room: 'merdiven', img: () => close(o.n), lightLevel: S => stairLit(S), tick: stairTick }, o);
const btn = { r: 'button', z: 6, pad: 26, on: lightBtn };

// ---------- mırıltı ve zil göstergesi (duymayan da ezgiyi görebilsin)
const tx = i => 12 + i * 22.7;
function tune(G, mode) {
  let d = document.querySelector('#tune'); if (!d) { d = G.el('div'); d.id = 'tune'; document.querySelector('#stage').append(d); } const S = G.S, z = mode !== 'hum', H = z ? 130 : 60, ty = n => H - 8 - (n - 1) * (H - 16) / 6; let h = `<svg viewBox="0 0 160 ${H}" aria-hidden="true">`; d.classList.toggle('side', z);
  if (mode === 'hum') { h += `<path d="M${ANS.map((n, i) => `${tx(i)} ${ty(n)}`).join(' L')}"/>` + ANS.map((n, i) => `<circle data-i="${i}" cx="${tx(i)}" cy="${ty(n)}" r="4"/>`).join(''); }
  else { if (S.f.k1) h += ANS.map((n, i) => `<circle class="ghost" cx="${tx(i)}" cy="${ty(n)}" r="6"/>`).join(''); h += S.bseq.map((n, i) => `<circle class="lit" cx="${tx(i)}" cy="${ty(n)}" r="4.6"/>`).join(''); }
  d.innerHTML = h + '</svg>'; d.classList.add('on'); return d;
}
const untune = () => document.querySelector('#tune')?.classList.remove('on');
async function hum(G) {
  const d = tune(G, 'hum'); G.snd.play('hum', { bus: 'voice', vol: .95 }); G.say('(kapının ardından bir mırıltı)', { cls: 'sound', ms: 5200, keep: true }); let t = 0;
  for (let i = 0; i < 7; i++) { await G.wait((BEATS[i] * BEAT - t) * 1000); t = BEATS[i] * BEAT; d.querySelector(`[data-i="${i}"]`)?.classList.add('lit'); }
  await G.wait(1800); untune();
}

// ---------- 06'nın ortak sıcak noktaları; her yönde yalnız görünenler
function o6(v, S) {
  const L = [];
  const add = (k, h) => { if (vis(v, k)) L.push(Object.assign({ r: k }, h)); };
  add('bardak', { z: 6, pad: 14, when: S => !S.f.bardak, on: takeGlass });
  add('table', { on: T('Sehpa. Dantel örtünün üstünde bir okuma gözlüğü.') });
  add('armchair', { on: armchair });
  add('tv', { z: 2, on: T(S.f.pil ? 'Televizyon karıncalı. Kumandanın pilleri teypte.' : 'Televizyon açık, karıncalı. Kanal düğmesi kırık.'), use: { kumanda: tv } });
  add('teyp', { z: 3, pad: 8, on: G => G.go('teyp', { zoom: .22 }), use: { kumanda: battery, kaset7: insertTape } });
  add('sewing', { on: T('Dikiş makinesi. İğnede kırmızı iplik. Yanında yarım kalmış bir çocuk montu kolu.') });
  add('photos', { pad: 8, on: G => G.go('foto', { zoom: .2 }) });
  add('ward', { on: T('Gardırop. Bizimkinin eşi. Kapakları içeriden çizilmemiş.') });
  add('kumbara', { z: 5, pad: 18, when: S => !S.f.kumbara, on: T('Dolabın üstünde teneke bir kumbara. Elim yetişmiyor.'), use: { baston: knockDown }, no: 'Daha uzun bir şey lazım.' });
  add('boxes', { on: T('Karton kutular. Birinin üstünde kalemle: DENİZ, KIŞLIK.') });
  add('bed', { on: T('Yatak. İki yastık. Biri hiç kullanılmamış gibi kabarık.') });
  add('window', { on: T('Pencere. Dışarısı yok. Camda yalnız odanın yansıması var, bir de ben.') });
  add('curtain', { on: T('Perde. Yukarıdakinin aynısı. Aynı yerinden yırtık.') });
  add('radiator', { on: G => { G.snd.play('knock', { vol: .5 }); G.say('Kalorifer sıcak. Bizimki buz gibiydi.'); } });
  add('night', { on: T('Komodin. Çekmecede iplik makaraları ve tek bir bilye.') });
  add('glasses', { z: 4, on: T('Okuma gözlüğü. Camları içeriden çizilmiş.') });
  add('portrait', { z: 4, on: async G => { G.snd.play('paper'); await G.overlay(G.el('div', 'doc photo', '<img src="img/ph2_dugun.webp" alt=""><p>Düğün</p>')); G.say('Düğün fotoğrafı. Gelin bu kadın. Yanındaki adam, babam.'); G.note('dugun', 'Komodindeki düğün fotoğrafında kadının yanındaki adam babam.'); } });
  add('rug', { on: T('Kilim. Bizimkinin eşi. Ortadaki göz bu sefer kapıya bakıyor.') });
  add('shelf', { on: guide });
  add('tap', { on: T('Duvar kilimi. Bir düğüm yarım bırakılmış, iğnesi hâlâ takılı.') });
  add('slip', { on: T('İki terlik. İkisi de kapıya dönük.') });
  add('cal', { on: T('Takvim. 22 Aralık. Yarın. Kimse koparmamış, yaprak kendiliğinden gelmiş.') });
  add('switch', { z: 5, on: T('Işığı kapatmayacağım.') });
  add('console', { on: guide });
  add('clock', { on: G => G.say(`Saat ${t307(G.S).slice(1)}. Bu saat işliyor. Bizimki 3:07’de durmuştu.`) });
  add('mirror', { on: mirror });
  add('intercom', { z: 4, pad: 10, on: T('Diyafon. Ahize yerinde. Kablosu duvara değil, tavana gidiyor.') });
  add('baston', { z: 5, pad: 14, when: S => !S.f.baston, on: async G => { G.f('baston', 1); G.give('baston'); await G.refresh(); G.say('Bir baston. Ucunun lastiği tavandaki yuvarlak izlerle aynı boyda.'); } });
  add('hall', { on: hall, use: { bardak: kitchenEar } });
  L.push({ r: [0, 0, 2000, 105], on: T('Tavan. Lekeleri, bir odanın içinde dolaşan birinin yolu gibi.'), use: { bardak: listenUp, baston: ceilKnock } });
  return L;
}
const room6 = (v, face, turn, extra = {}) => Object.assign({ face, room: 'oda', turn, img: () => close(v), lightLevel: () => 1, patches: S => [S.f.bardak && v + '_bardak', S.f.baston && v + '_baston', S.f.kumbara && v + '_kumbara', S.f.off && v + '_off', S.k1.looked && v + '_mir'].filter(n => n && ASSETS.patch[n]), hs: S => [...o6(v, S), ...(extra.hs ? extra.hs(S) : [])] }, extra.o || {});
function hands(c, r, h, m) { const x = (r[0] + r[2]) / 2, y = (r[1] + r[3]) / 2, R = Math.min(r[2] - r[0], r[3] - r[1]) / 2; c.save(); c.strokeStyle = '#16110b'; c.lineCap = 'round'; for (const [a, L, w] of [[(h % 12 + m / 60) * Math.PI / 6, R * .5, R * .11], [m * Math.PI / 30, R * .8, R * .07]]) { c.lineWidth = Math.max(1.4, w); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * L, y - Math.cos(a) * L); c.stroke(); } c.restore(); }
const clockDraw = v => (c, G) => { if (vis(v, 'face')) hands(c, G.R(v, 'face'), 3, G.S.f.ring ? 7 : 6); };

const views = {
  L7: stair({ n: 'L7', back: null, draw(c, G, k) { if (!G.S.iz.includes('l7')) mark(c, ...IZ.l7, 1.2, .5); },
    hs: S => [izHs('l7', ...IZ.l7), btn, { r: 'down', on: G => G.go('L6', { zoom: .14 }) },
      { r: 'door', on: door07, use: { bardak: ear07 } }, { r: 'handle', z: 4, pad: 14, on: G => { G.snd.play('locked'); G.say('Kol dönmüyor. Anahtar deliği içeriden tıkalı.'); }, use: { bardak: ear07 } },
      { r: 'peep', z: 6, pad: 26, on: T('Delikten içerisi görünmüyor. İçeride biri gözünü dayamış gibi, karanlık ve ıslak.') }, { r: 'plaque', z: 5, pad: 12, on: T('07. Vidaları yeni.') },
      { r: 'mat', on: T('Paspas. Üstünde üç zarf.') }, { r: 'env', z: 3, pad: 10, on: async G => { await G.sheet('press small', '<h3>DENİZ A.</h3><p>Daire 07</p><p class="d">Gönderen: —</p>'); G.say('Üç zarf, üçü de bana. Bu sefer gönderen kısmı boş.'); } },
      { r: 'meter', on: T('Elektrik sayacı. 07’nin çarkı dönüyor. İçeride bir şey açık kalmış.') }, { r: 'plant', on: T('Kurumuş bir saksı. Toprağında küçük ayak izleri.') },
      { r: 'well', on: T('Merdiven boşluğu. Yedi kat aşağısı karanlık.') }] }),
  L6: stair({ n: 'L6', patches: S => S.f.in ? ['L6_open'] : S.f.song ? ['L6_chain'] : [], draw(c, G) { if (!G.S.iz.includes('l6')) mark(c, ...IZ.l6, 1.1, .5); },
    hs: S => [izHs('l6', ...IZ.l6), btn, { r: 'up', on: G => G.go('L7', { zoom: .14 }) }, { r: 'down', on: G => G.go('G', { zoom: .14 }) },
      { r: 'door', on: door06, use: { bardak: T('Kadın kapının hemen ardında duruyor. Nefesini duyuyorum.') } }, { r: 'handle', z: 4, pad: 14, on: door06 }, { r: 'chain', z: 5, pad: 10, when: S => S.f.song && !S.f.in, on: door06 },
      { r: 'peep', z: 6, pad: 26, on: T(S.f.in ? 'Delik içeriden kapatılmış.' : 'Delikten koridorun ışığı sızıyor. Biri hemen arkasında durup bakıyor.') }, { r: 'plaque', z: 5, pad: 12, on: T('06.') },
      { r: 'shoes', on: T('Ayakkabılık. Yaşlı bir kadının terlikleri. Bir de tek bir kırmızı çocuk ayakkabısı. Eşi yukarıda, bizim dolapta.') },
      { r: 'milk', z: 4, pad: 10, on: T('Süt şişesi. Kapağında tarih: 22 Aralık 1997.') }, { r: 'notice', on: notice }, { r: 'mat', on: T('Paspas: HOŞ GELDİNİZ. Yeni silkelenmiş.') },
      { r: 'well', on: T('Aşağıda bir ışık yanıp sönüyor. Kimse görünmüyor.') }] }),
  G: stair({ n: 'G', hs: S => [btn, { r: 'up', on: G => G.go('L6', { zoom: .14 }) }, { r: 'panel', pad: 10, on: G => G.go('zil', { zoom: .22 }) }, { r: 'mail', on: G => G.go('posta', { zoom: .2 }) },
      { r: 'street', on: street }, { r: 'bodrum', on: G => { G.snd.play('locked'); G.say(S.f.bodrum ? 'Anahtar giriyor ama dönmüyor. İçeriden biri tutuyor.' : 'Bodrum kapısı. Kilitli. Altından soğuk ve ıslak bir hava geliyor.'); }, use: { bodrum: basement } }, { r: 'notice', on: notice }] }),
  zil: stair({ n: 'zil', back: 'G', zoom: [1000, 450, 1.25],
    draw(c, G) { c.save(); for (let i = 0; i < 7; i++) { const r = G.R('zil', 'l' + i), w = r[2] - r[0], h = r[3] - r[1]; c.fillStyle = '#ddd3b2'; c.fillRect(r[0] + 2, r[1] + 2, w - 4, h - 4); c.fillStyle = '#231b10'; c.textBaseline = 'middle'; c.font = `${h * .56}px Forum`; c.textAlign = 'left'; c.fillText('0' + (7 - i), r[0] + w * .07, r[1] + h * .55); c.font = `${h * .66}px Deniz`; c.textAlign = 'right'; c.fillText('Deniz', r[2] - w * .07, r[1] + h * .55); } c.restore(); },
    fx(c, G) { const now = performance.now(), k = G.fxs(); for (const [i, t0] of Object.entries(this.bglow || {})) { const a = 1 - (now - t0) / 700; if (a <= 0) continue; const r = G.R('zil', 'b' + i), [x, y] = G.fxAt((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), R = 34 * k, g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(255,214,140,${.8 * a})`); g.addColorStop(1, 'rgba(255,180,90,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); } },
    enter(G) { if (G.S.f.k1 || G.S.bseq.length) tune(G, 'zil'); if (!G.S.f.zil1) { G.f('zil1', 1); G.note('names', 'Giriş katındaki zil panelinde yedi zil var. Yedisinin üstünde de aynı ad yazıyor: Deniz.'); G.say('Yedi zil. Yedisinin de üstünde aynı ad: Deniz.'); } }, leave() { untune(); },
    hs: S => [...Array.from({ length: 7 }, (_, i) => ({ r: 'b' + i, z: 6, pad: 22, on: G => bell(G, i) })), ...Array.from({ length: 7 }, (_, i) => ({ r: 'l' + i, z: 3, on: T(`${'0' + (7 - i)}: Deniz.`) })),
      { r: 'grille', z: 4, pad: 16, on: G => { if (!G.S.f.k1) return G.say('Diyafonun hoparlörü. Sessiz.'); G.say('Kadının mırıltısını aklımdan geçirdim.'); hum2(G); } }, { r: 'plate', on: T('Pirinç bir panel. Düğmelerin yüksekliği kat sırasıyla: en üstte 07, en altta 01.') }] }),
  posta: stair({ n: 'posta', back: 'G', zoom: [1000, 450, 1.06], patches: S => S.f.mbOpen ? ['posta_open'] : [],
    draw(c, G) { const S = G.S; c.save(); const lab = ['DENİZ', 'DENİZ', 'DENİZ', 'DENİZ', 'DENİZ', 'N. A.', 'D. A.']; for (let i = 0; i < 7; i++) { const r = G.R('posta', 'l' + i), w = r[2] - r[0], h = r[3] - r[1]; c.fillStyle = '#d8ceae'; c.fillRect(r[0] + 2, r[1] + 2, w - 4, h - 4); c.fillStyle = '#231b10'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.font = `${h * .5}px Forum`; c.fillText(`0${i + 1}  ${lab[i]}`, (r[0] + r[2]) / 2, r[1] + h * .56); }
      if (!S.f.mbOpen) { const r = G.R('posta', 'letters'), w = r[2] - r[0], h = r[3] - r[1]; c.fillStyle = '#17120c'; c.fillRect(r[0] + w * .1, r[1] + h * .15, w * .8, h * .62); [['#cfc4a2', -.05, .2], ['#e3dabb', .03, .36], ['#bfb390', -.02, .5]].forEach(([k, a, y]) => { c.save(); c.translate(r[0] + w * .5, r[1] + h * y); c.rotate(a); c.fillStyle = k; c.fillRect(-w * .36, -h * .1, w * .72, h * .24); c.strokeStyle = '#00000033'; c.lineWidth = 1.5; c.strokeRect(-w * .36, -h * .1, w * .72, h * .24); c.restore(); }); }
      if (!S.f.mbOpen) for (let i = 0; i < 3; i++) { const r = G.R('posta', 'w' + i), h = r[3] - r[1]; c.fillStyle = '#2a2014'; c.textAlign = 'center'; c.font = `${h * .5}px Forum`; c.fillText(S.wheels[i], (r[0] + r[2]) / 2, r[1] + h * .58); }
      if (!S.iz.includes('posta')) mark(c, ...IZ.posta, 1.1, .5, '#cfc8ad'); c.restore(); },
    hs: S => [izHs('posta', ...IZ.posta), ...Array.from({ length: 6 }, (_, i) => ({ r: 'm' + i, on: T(i === 5 ? '06: N. A. Boş. İçi tozlu, yıllardır mektup gelmemiş.' : `0${i + 1}. Kapak sıkışık. Aralığından aynı zarflar görünüyor, hepsi Deniz’e.`) })),
      { r: 'lock', z: 5, pad: 24, when: S => !S.f.mbOpen, on: padlock }, ...[0, 1, 2].map(i => ({ r: 'w' + i, z: 6, pad: 8, when: S => !S.f.mbOpen, on: padlock })),
      { r: 'm6', on: G => S.f.mbOpen ? letter(G) : padlock(G) }, { r: 'letters', z: 2, on: G => S.f.mbOpen ? letter(G) : G.say('Kapağın aralığından bir zarf görünüyor. Üstünde benim yazım var.') }] }),
  ON: room6('ON', 'N', ['OW', 'OE']),
  OE: room6('OE', 'E', ['ON', 'OS']),
  OW: room6('OW', 'W', ['OS', 'ON'], { o: { draw(c, G) { clockDraw('OW')(c, G); if (!G.S.iz.includes('gardirop')) mark(c, ...IZ.gardirop, 1.1, .45); }}, hs: S => [izHs('gardirop', ...IZ.gardirop)] }),
  OS: room6('OS', 'S', ['OE', 'OW'], { o: { draw: clockDraw('OS') } }),
  tavan: { room: 'oda', back: S => S.from || 'ON', save: 'ON', img: () => close('tavan'), lightLevel: () => 1, noBeam: true, puffs: [],
    draw(c, G) { if (!G.S.iz.includes('tavan')) mark(c, ...IZ.tavan, 1.2, .45, '#cfc8ad'); },
    enter(G) { G.snd.play('glass_on'); listen(G); }, leave() { this.run = (this.run || 0) + 1; },
    fx(c, G) { const now = performance.now(), k = G.fxs(); this.puffs = this.puffs.filter(p => now - p.t < 2600); for (const p of this.puffs) { const a = (now - p.t) / 2600, [x, y] = G.fxAt(p.x, p.y); c.fillStyle = '#ece3c8'; for (let i = 0; i < 12 * p.s; i++) { const g = i * 2.39 + p.x, r = (6 + a * 54 * p.s) * k * (.35 + ((i * 37) % 10) / 13); c.globalAlpha = (1 - a) * (1 - a) * .55; c.beginPath(); c.arc(x + Math.cos(g) * r, y + Math.sin(g) * r, (1.2 + a * 3.5 * p.s) * k, 0, 7); c.fill(); } } c.globalAlpha = 1; },
    hs: S => [izHs('tavan', ...IZ.tavan), { r: 'lamp', pad: 10, on: T('Lamba her adımda hafifçe sallanıyor.') }, { r: [0, 0, 2000, 900], on: T('Bardağı tavana dayamışım. Dinliyorum.') }] },
  teyp: { face: 'W', room: 'oda', back: 'OW', img: () => close('teyp'), lightLevel: () => 1, zoom: [1000, 450, 1.05],
    draw(c, G) { const S = G.S, d = G.R('teyp', 'dial'), w = d[2] - d[0], x = d[0] + w * (40 + S.dial * 920) / 1000; c.save(); c.fillStyle = '#00000055'; c.fillRect(x + 3, d[1] + 6, 4, d[3] - d[1] - 12); c.fillStyle = '#9a2c1a'; c.fillRect(x - 2, d[1] + 4, 4, d[3] - d[1] - 8); if (S.f.yarin && !S.iz.includes('teyp')) mark(c, ...IZ.teyp, 1.2, .5); c.restore(); },
    glow: G => G.S.f.pil ? [.7, gr(G, 'teyp', 'dial')] : null,
    enter(G) { TR.on(G); if (!G.S.f.pil) G.say('Radyolu teyp. Pil yuvası boş.'); }, leave(G) { TR.off(G); },
    hs: S => [izHs('teyp', ...IZ.teyp, S => S.f.yarin), { r: 'dial', z: 3, on: G => G.say(S.f.pil ? 'Orta dalga. Yalnız rakamlar var, şehir adı yok. İbreyi parmağımla sürükleyebilirim.' : 'Kadranın ışığı sönük.'), use: { kumanda: battery } },
      { r: 'door', z: 4, pad: 10, on: G => S.f.tapeIn ? playTape7(G) : G.say('Kaset yuvası boş.'), use: { kaset7: insertTape, kumanda: battery } }, { r: 'k0', z: 6, pad: 6, on: G => S.f.tapeIn && S.f.pil ? playTape7(G) : (G.snd.play('tapebtn'), G.say('Çal tuşu.')) },
      { r: 'k1', z: 6, pad: 6, on: G => { G.snd.play('tapebtn'); G.say('Kırmızı kayıt tuşu. Üstüne ne kaydedeceğimi bilmiyorum. Basmadım.'); } }, ...[2, 3, 4].map(i => ({ r: 'k' + i, z: 6, pad: 6, on: G => { G.snd.play('tapebtn'); G.say(['Geri sar.', 'İleri sar.', 'Durdur.'][i - 2]); } })),
      { r: 'tune', z: 4, pad: 10, on: T('Ayar düğmesi. İbreyi parmağımla da sürükleyebilirim.') }, { r: 'sp', z: 1, on: T('Hoparlörün kumaşı yırtık.'), use: { kumanda: battery, kaset7: insertTape } }, { r: 'body', z: 0, on: T('Radyolu bir teyp. Arkasında kalem pil yuvası.'), use: { kumanda: battery, kaset7: insertTape } }],
    down(x, y, G) { if (!G.S.f.pil) return false; const d = G.R('teyp', 'dial'); if (y < d[1] - 20 || y > d[3] + 30 || x < d[0] - 50 || x > d[2] + 50) return false; this.x = x; this.p = ((x - d[0]) / (d[2] - d[0]) * 1000 - 40) / 920; return 'all'; },
    move(x, y, G) { const d = G.R('teyp', 'dial'); setDial(G, G.S.dial + (x - this.x) / (d[2] - d[0]) * 1000 / 920 * .7); this.x = x; },
    up(x, y, G, s) { if (!s.drag) { const a = G.S.dial, b = Math.min(1, Math.max(0, this.p)); G.anim(420, k => setDial(G, a + (b - a) * k)); } G.save(); } },
  foto: { face: 'E', room: 'oda', back: 'OE', img: () => close('foto'), lightLevel: () => 1, zoom: [1000, 450, 1.04],
    hs: S => ['aile', 'cocuk', 'dugun', 'bina', 'cocuk2', 'deniz', 'bebek'].map(n => ({ r: 'f_' + n, pad: 6, on: G => photo(G, n) })) }
};

// ---------- olaylar
async function door07(G) { G.snd.play('knock', { vol: .8 }); await G.wait(260); G.snd.play('knock', { vol: .7 }); G.say(G.S.f.k07 ? 'Kimse açmıyor. Ben de açmazdım.' : 'Kendi kapımı çalıyorum. İçeriden ses yok.'); G.f('k07', 1); }
async function ear07(G) { const S = G.S; G.snd.play('glass_on'); if (!(await G.speak('vdoor7', [[0, 'Kapıyı açma.'], [2.7, 'Ben hâlâ içerideyim.']], { cls: 'voice' }))) return; G.note('ear07', 'Bardağı 07’nin kapısına dayadım. İçeriden biri fısıldadı: “Kapıyı açma. Ben hâlâ içerideyim.” Benim sesim.'); G.say('Benim sesim. Kapının öbür yanında.'); }
async function door06(G) {
  const S = G.S; if (S.f.in) { G.snd.play('door', { vol: .7 }); await G.go('ON', { zoom: .22 }); return; } if (S.f.song) return chainTalk(G);
  G.lock++; try {
    G.snd.play('knock'); await G.wait(240); G.snd.play('knock'); await G.wait(1000);
    if (!S.f.k1) { await G.speak('w1', [[0, 'Kim o?'], [1.7, 'Gece yarısı, kimseye kapı açmam.']]); await G.wait(250); await G.speak('w2', [[0, 'Oğlum gelecek.'], [2.0, 'O, zili bizim şarkıyla çalar.']]); }
    else await G.speak('w12', [[0, 'Şarkıyı bilmeyen açtıramaz bu kapıyı.']]);
    await G.wait(300); await hum(G);
    if (!S.f.k1) { G.f('k1', 1); G.note('hum', 'Altıdaki kadın kapıyı açmıyor. Oğlu zili “bizim şarkıyla” çalarmış. Kapının ardından yedi notalık bir ezgi mırıldandı: babamın radyosundaki valsin başı.'); await G.say(['Babamın radyosundaki vals.', 'Zil paneli giriş katında olmalı.']); }
  } finally { G.lock--; }
}
async function chainTalk(G) {
  const S = G.S; G.lock++; let a; try {
    G.snd.play('chain', { vol: .6 }); await G.wait(500); await G.speak('w3', [[0, 'Oğlum mu geldi?']]); a = await G.ask('“Oğlum mu geldi?”', ['Evet', 'Hayır']); S.f.son = a === 0 ? 1 : 0; G.save(); await G.wait(300);
    if (a === 0) await G.speak(S.k1.name ? 'w4d' : 'w4o', S.k1.name ? [[0, 'Deniz. Gel, gel.'], [2.7, 'Ayakkabılarını çıkar, üşümüşsün.']] : [[0, 'Oğlum. Gel, gel.'], [2.4, 'Ayakkabılarını çıkar, üşümüşsün.']]);
    else await G.speak('w4h', [[0, 'Değil mi? Olsun.'], [2.6, 'Bu gece kimse merdivende kalmasın. Gir.']]);
    G.snd.play('chain'); await G.wait(800); S.f.in = 1; G.save(); await G.refresh(); G.snd.play('door'); await G.wait(900);
    G.note('in', a === 0 ? 'Kadına oğlu olduğumu söyledim. ' + (S.k1.name ? 'Bana adımla seslendi: Deniz. Dolaptaki çocuğa adımı söylemiştim.' : 'Bana “oğlum” dedi. Adımı bilmiyordu.') : 'Kadına oğlu olmadığımı söyledim. Yine de içeri aldı.');
  } finally { G.lock--; }
  await G.go('ON', { zoom: .22 });
}
async function first06(G) {
  const S = G.S; if (S.f.met) return; G.f('met', 1); G.lock++; try { await G.wait(500); await G.say(['Bizim dairenin aynısı. Eşyalar yaşlı birinin.', 'Kadın koridorun sonunda, mutfakta. Yalnız gölgesi görünüyor.']); await G.speak('w5', [[0, 'Çay koydum.'], [1.9, 'Masadaki suyu iç. Ellerin buz gibi.']]); G.note('06', '06, bizim dairenin aynısı. Kadın mutfaktan çıkmıyor; yalnız gölgesini görüyorum. Masadaki suyu içmemi istedi.'); } finally { G.lock--; }
}
async function takeGlass(G) { const S = G.S; G.f('bardak', 1); G.give('bardak'); await G.refresh(); G.snd.play('drink', { vol: .6 }); G.lock++; try { await G.say('Suyun tadı yok. Bardağı elimde tuttum.'); await G.speak('w7', [[0, 'Yukarıda yine yürüyor.'], [2.3, 'Yirmi dokuz yıldır her gece.'], [5.6, 'Bardağı tavana tut. Duyarsın.']]); G.note('bardak', 'Kadın, yukarıda her gece birinin yürüdüğünü söyledi. Yirmi dokuz yıldır. Bardağı tavana tutarsam duyarmışım.'); } finally { G.lock--; } }
function listenUp(G) { const S = G.S; if (!O4.includes(G.view)) return G.say('Burada tavan çok yüksek. Yukarısı da boş değil, yalnızca uzak.'); S.from = G.view; G.go('tavan', { zoom: .12 }); }
async function listen(G) {
  const S = G.S, V = views.tavan, id = V.run = (V.run || 0) + 1, live = () => V.run === id && G.view === 'tavan';
  await G.wait(900); if (!live()) return; if (!S.f.lis1) { G.f('lis1', 1); await G.say('Bardağı tavana dayadım, kulağımı bardağa.'); }
  while (live()) {
    let prev = [1000, 880];
    for (let k = 0; k < 4 && live(); k++) {
      const o = S.ord[k], r = G.R('tavan', o), p = [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];
      for (let j = 1; j <= 4 && live(); j++) { const q = [prev[0] + (p[0] - prev[0]) * j / 4, prev[1] + (p[1] - prev[1]) * j / 4]; G.snd.play('above', { vol: .85 }); V.puffs.push({ x: q[0], y: q[1], t: performance.now(), s: .45 }); await G.wait(560); }
      prev = p; if (!live()) break; await G.wait(350); G.snd.play('ab_' + o, { bus: 'voice' }); G.snd.play('dust', { vol: .6 }); V.puffs.push({ x: p[0], y: p[1], t: performance.now(), s: 1.5 }); G.say(OBJ[o][1], { cls: 'sound', ms: 2400, keep: true }); await G.wait(2700);
    }
    if (!live()) break;
    if (!S.f.heard2) { G.f('heard2', 1); G.note('steps', `Tavanın üstü bizim oda. Biri yürüdü ve dört yerde durdu: ${S.ord.map(o => OBJ[o][1].slice(1, -1)).join('; ')}.`); if (S.own >= 2) G.note('steps2', 'Yukarıdaki adımlar, benim çizikleri bulduğum yerlerde durdu. Aynı sırayla.'); await G.say(['Durdu.', 'Yukarısı bizim oda. Adımlar dört yerde durdu, her durakta bir eşyanın sesi geldi.']); }
    await G.wait(5200);
  }
}
async function ceilKnock(G) { if (!O4.includes(G.view)) return G.say('Buradan yetişmiyor.'); for (let i = 0; i < 3; i++) { G.snd.play('knock', { vol: .6, rate: 1.3 }); await G.wait(420); } await G.wait(1300); for (let i = 0; i < 3; i++) { G.snd.play('above', { vol: .9 }); await G.wait(420); } G.say('Yukarıdan biri üç kere vurdu. Aynı aralıklarla.'); G.note('knock', 'Bastonla tavana üç kez vurdum. Yukarıdan biri aynı aralıklarla üç kez vurdu.'); }
async function knockDown(G) { const S = G.S; G.lock++; try { G.snd.play('fall'); G.buzz(30); S.f.kumbara = 1; await G.refresh(); G.give('kumbara', 1); await G.say('Bastonla ittim. Kumbara halının üstüne düştü.'); await G.speak('w8', [[0, 'O kumbarayı kimse açamazdı.'], [2.9, 'Bir tek o.']]); G.note('kumbara', 'Dolabın üstündeki teneke kumbarayı indirdim. Kilidinde yedi resimli düğme var: yatak, dolap, radyo, pencere, saat, masa, ayna.'); } finally { G.lock--; } }
function kumbaraLock(G) {
  const S = G.S; if (S.f.kopen) return G.say('Boş.'); const d = G.el('div', 'kb', '<h4>Kumbara</h4><div class="slots">' + '<i></i>'.repeat(4) + '</div><div class="pics"></div>'), sl = d.querySelectorAll('.slots i'); let seq = [], done = false;
  PICS.forEach(p => { const b = G.el('button', '', `<svg viewBox="0 0 24 24">${ICO[p]}</svg>`); b.setAttribute('aria-label', OBJ[p][0]);
    b.onclick = async () => { if (done || seq.length >= 4) return; seq.push(p); G.snd.play('kbtn'); sl[seq.length - 1].classList.add('on'); if (seq.length < 4) return;
      if (seq.join() === S.ord.join()) { done = true; d.classList.add('ok'); G.snd.play('kopen'); G.buzz(30); await G.wait(1100); G.closeOv(); kumbaraOpen(G); }
      else { await G.wait(250); G.snd.play('kwrong'); d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); await G.wait(500); seq = []; sl.forEach(i => i.classList.remove('on')); S.ktries = (S.ktries || 0) + 1; if (S.ktries === 2) G.say('Dört resim, dört durak.'); } };
    d.querySelector('.pics').append(b); });
  if (!S.iz.includes('kumbara')) { const m = G.el('button', 'izb', DOORSVG); m.setAttribute('aria-label', 'Çizik'); m.onclick = () => { m.remove(); G.trace('kumbara'); }; d.append(m); }
  G.overlay(d);
}
async function kumbaraOpen(G) { const S = G.S; S.f.kopen = 1; G.drop('kumbara'); G.give('kaset7'); G.give('bodrum', 1); G.save(); G.note('kopen', 'Kumbaranın içinde bir kaset ve bir anahtar vardı. Kasetin üstünde benim yazımla: 7. Anahtarın etiketinde: BODRUM.'); await G.say(['Açıldı.', 'İçinde bir kaset ve bir anahtar. Kasetin üstünde benim yazım: 7.']); }
async function armchair(G) { const S = G.S; if (!S.f.kumanda) { G.f('kumanda', 1); G.give('kumanda'); return G.say('Minderin arasında bir kumanda. Arkasında iki kalem pil.'); } G.say('Koltuk hâlâ sıcak. Kimse oturmuyor.'); }
async function battery(G) { const S = G.S; if (S.f.pil) return G.say('Pilleri zaten taktım.'); G.drop('kumanda'); S.f.pil = 1; G.snd.play('pil'); G.save(); if (G.view !== 'teyp') await G.go('teyp', { zoom: .22 }); G.light(); G.refresh(); TR.on(G); G.note('pil', 'Kumandanın pillerini teybe taktım. Teybin radyosu orta dalgada çalışıyor, kadranda şehir yok, yalnız rakam var.'); G.say('Kumandanın pillerini teybe taktım. Kadranın ışığı yandı.'); }
async function insertTape(G) { const S = G.S; if (!S.f.pil) return G.say('Pil yok. Teyp ölü.'); G.drop('kaset7'); S.f.tapeIn = 1; G.save(); G.snd.play('tapebtn'); if (G.view !== 'teyp') await G.go('teyp', { zoom: .22 }); TR.off(G, true); await G.wait(500); playTape7(G); }
async function playTape7(G) {
  const S = G.S; if (!S.f.pil) return G.say('Pil yok.'); TR.off(G, true); G.snd.play('tapebtn'); await G.wait(400);
  const ok = await G.speak('v7', [[0, 'Yedinci kayıt.'], [1.8, 'Aşağıdasın. Demek ki kapı seni dışarı attı. Beni de içeride bıraktı.'], [9.4, 'Ya da tersi.'], [11.9, 'Posta kutuma bak. Kilide, kutuya koyduğun şifreyi koydum.'], [18.2, 'Bir de. O kadına yüzünü gösterme.']]); G.snd.play('tapebtn');
  if (!S.f.tape7) { G.f('tape7', 1); G.note('tape7', 'Yedinci kayıt, benim sesim: “Posta kutuma bak. Kilide, kutuya koyduğun şifreyi koydum. O kadına yüzünü gösterme.”'); }
  if (ok && !S.f.w14) { G.f('w14', 1); await G.wait(700); await G.speak('w14', [[0, 'O ses.'], [1.9, 'Oğlumun sesi o.']]); }
  if (G.view === 'teyp') TR.on(G);
}
async function tv(G) {
  const S = G.S; if (S.f.pil) return G.say('Kumandanın pilleri teypte.'); G.snd.play('tvclick'); const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 900; const c = cv.getContext('2d'), im = new Image(); im.src = 'img/N_lit.webp';
  try { await im.decode(); const b = G.A.rect.N.bed, bx = (b[0] + b[2]) / 2 * 2000, sx = Math.max(0, Math.min(800, bx - 600)); c.drawImage(im, sx, 0, 1200, 900, 0, 0, 1200, 900); const x0 = b[0] * 2000 - sx, x1 = b[2] * 2000 - sx, y0 = b[1] * 900, y1 = b[3] * 900, y = y0 + (y1 - y0) * .32; c.fillStyle = '#050504'; c.globalAlpha = .9; c.beginPath(); c.ellipse(x0 + (x1 - x0) * .2, y, (x1 - x0) * .06, (y1 - y0) * .09, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x0 + (x1 - x0) * .52, y + (y1 - y0) * .04, (x1 - x0) * .3, (y1 - y0) * .1, .04, 0, 7); c.fill(); } catch { /* görsel gelmezse yalnız karıncalanma */ }
  const d = G.el('div', 'crt'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;filter:grayscale(.9) contrast(1.25) brightness(.62) blur(.8px)'; d.append(cv, G.el('span', '', '7')); G.snd.loop('tvst', .4, { fade: .3, len: 6 });
  await G.overlay(d, { bg: '#000' }); G.snd.loop('tvst', .12, { at: 'W', fade: .6, len: 6 }); G.note('tv', '06’nın televizyonunda yedinci kanal bizim odayı gösteriyor. Yatakta biri yatıyor.'); G.say(['Yedinci kanal. Yukarıdaki odayı gösteriyor.', 'Yatakta biri yatıyor. Kıpırdamıyor.']);
}
async function guide(G) { G.note('rehber', 'Kadının radyo rehberi: Ankara 550, Sofya 680, Atina 810, Viyana 940, Prag 1070, Berlin 1200, Paris 1330, Londra 1460 kHz.'); await G.sheet('press', '<h3>RADYO REHBERİ</h3><p>Orta dalga, gece yayınları</p><p>Ankara 550 · Sofya 680 · Atina 810 · Viyana 940 · Prag 1070 · Berlin 1200 · Paris 1330 · Londra 1460 kHz</p><p class="d">Kenarına titrek bir elle yazılmış: “Oğlum babasının istasyonunu bulmuş. Haritada yok.”</p>'); G.say('Eski bir radyo rehberi. Kenarına bir not düşülmüş.'); }
async function mirror(G) { const S = G.S; if (S.k1.looked) { G.snd.play('breath', { vol: .4 }); await G.say(['Aynada biri daha var. Sırtı dönük.', 'Yukarıda gördüğümden daha yakın.']); G.note('mir2', 'Kadının aynasında, yukarıda gördüğüm kişi var. Sırtı dönük, bu sefer daha yakın.'); return; } G.say('Ayna. Kendimi görüyorum. Biraz geç kalarak.'); }
async function photo(G, n) {
  const S = G.S; S.seen = S.seen || {}; S.seen[n] = 1; G.save(); const t = { aile: 'Üç kişi, bu kapının önünde. Çocuğun yüzü kazınmış. Tırnakla.', cocuk: 'Okul fotoğrafı. Yakasında bir isim etiketi: D. Yüz yok.', dugun: 'Düğün. Gelin bu kadın. Yanındaki adam babam.', bina: 'Bizim bina, yeni yapılmış. Yedinci katın penceresi fotoğrafta bile karanlık.', cocuk2: 'Doğum günü. Yedi mum. Pastanın başındaki çocuğun yüzü yok.', deniz: 'Deniz kenarı. Çocuk suya bakıyor. Yine de yüzü kazınmış.', bebek: 'Bebek fotoğrafı. Bunun bile yüzü kazınmış.' }[n];
  G.snd.play('paper'); await G.overlay(G.el('div', 'doc photo', `<img src="img/ph2_${n}.webp" alt=""><p>${{ aile: 'Aile', cocuk: 'Okul', dugun: 'Düğün', bina: 'Bina', cocuk2: 'Yedi yaş', deniz: 'Deniz', bebek: 'Bebek' }[n]}</p>`)); G.say(t);
  if (['aile', 'cocuk', 'cocuk2', 'deniz', 'bebek'].filter(k => S.seen[k]).length >= 3) G.note('faces', '06’daki fotoğrafların hepsinde çocuğun yüzü kazınmış. Kadın, o çocuğu tanımak istemiyor gibi. Ya da tanımaktan korkuyor.');
}
async function hall(G) {
  const S = G.S; if (S.f.ring) return; if (!S.f.w6) { G.f('w6', 1); G.lock++; try { await G.speak('w6', [[0, 'Mutfağa gelme.'], [1.9, 'Beni böyle görme.']]); } finally { G.lock--; } return; }
  const a = await G.ask('Koridorun sonunda mutfak. Kadının gölgesi duvarda, kıpırdamıyor.', ['Merdivene çık', 'Mutfağa git', 'Kal']);
  if (a === 0) { G.snd.play('door', { vol: .6 }); return G.go('L6', { zoom: -.1 }); } if (a === 1) return kitchen(G);
}
async function kitchen(G) { const S = G.S; G.lock++; try { S.f.face = 1; G.save(); G.snd.play('steps'); await G.wait(1400); G.snd.play('flicker'); await G.flicker([.5, 0, 0, .3, 0, 1], 90); await G.say(['Mutfağa girdim. Işık söndü, yeniden yandı.', 'Kimse yok. Ocakta çaydanlık kaynıyor. Masada iki bardak çay: biri onun, biri benim yerime.']); G.note('face', 'Kayıt uyarmıştı, yine de mutfağa gittim. Kadın yoktu. Masada iki bardak çay vardı, biri benim yerime.'); } finally { G.lock--; } }
async function kitchenEar(G) { const S = G.S; G.snd.play('glass_on'); if (S.f.w11) return G.say('Mutfaktan yalnız çaydanlığın sesi geliyor.'); G.lock++; try { if (await G.speak('w11', [[0, 'Hüsnü Bey. Yine geldi.'], [3.6, 'Bu sefer ikisi birden.'], [6.3, 'Biri yukarıda, biri burada.']])) { G.f('w11', 1); G.note('w11', 'Kadın mutfakta telefonla konuşuyor: “Hüsnü Bey, yine geldi. Bu sefer ikisi birden. Biri yukarıda, biri burada.” Hüsnü, babamın adı.'); G.say('Telefonla konuşuyor. Babamla.'); } } finally { G.lock--; } }
async function notice(G) { await G.sheet('press small', '<h3>DUYURU</h3><p>Gece 23.00’ten sonra zil çalınmayacaktır.</p><p>Bodrum anahtarı yönetimdedir.</p><p class="d">Merdiven otomatiği 30 saniyedir.</p>'); G.say('Yönetimin duyurusu. Tarihsiz.'); }
async function street(G) { G.lock++; try { G.snd.play('street'); await G.wait(800); await G.say(['Sokak kapısını açtım.', 'Dışarıda sokak yok. Işık yok, ses yok. Rüzgâr içeriden dışarıya esiyor.']); G.snd.play('door', { vol: .6 }); G.note('street', 'Binanın sokak kapısının ardında hiçbir şey yok. Rüzgâr içeriden dışarıya esiyor.'); } finally { G.lock--; } }
async function basement(G) { const S = G.S; G.snd.play('keyturn'); await G.wait(700); G.snd.play('locked'); S.f.bodrum = 1; G.save(); G.note('bodrum', 'Kumbaradan çıkan anahtar bodrum kapısına giriyor ama dönmüyor. İçeriden biri tutuyor.'); G.say(['Anahtar giriyor ama dönmüyor.', 'İçeriden biri tutuyor.']); }
async function bell(G, i) {
  const S = G.S, n = 7 - i, now = performance.now(); if (now - (G._bl || 0) > 4500) S.bseq = []; G._bl = now; S.bseq.push(n); if (S.bseq.length > 7) S.bseq.shift(); G.snd.play('zil' + n, { vol: .9 }); G.buzz(8); views.zil.bglow = { ...(views.zil.bglow || {}), [i]: now }; tune(G, 'zil'); G.save();
  if (!S.f.song && S.bseq.join() === ANS.join()) { G.lock++; try { G.snd.play('solve', { vol: .6 }); await G.wait(1300); G.snd.play('chain', { vol: .45 }); await G.say('(yukarıdan, uzakta bir zincir sesi)', { cls: 'sound', ms: 2200 }); S.f.song = 1; G.save(); G.note('song', 'Zilleri kadının şarkısıyla çaldım: 05, 07, 06, 02, 04, 03, 01. Yukarıda bir kapı zincirli aralandı.'); await G.say('Altıncı katta bir kapı aralandı.'); } finally { G.lock--; } return; }
  if (!S.f.bell1) { G.f('bell1', 1); G.say('Her zilin sesi başka. Yukarıdakiler daha ince.'); }
}
async function hum2(G) { const d = tune(G, 'hum'); G.snd.play('hum', { bus: 'voice', vol: .7 }); let t = 0; for (let i = 0; i < 7; i++) { await G.wait((BEATS[i] * BEAT - t) * 1000); t = BEATS[i] * BEAT; d.querySelector(`[data-i="${i}"]`)?.classList.add('lit'); } await G.wait(1600); if (G.view === 'zil') tune(G, 'zil'); else untune(); }
function padlock(G) {
  const S = G.S; if (S.f.mbOpen) return letter(G); const d = G.el('div', 'kb', '<h4>07</h4><div class="whl"></div><button class="lnk">Kilidi çek</button>'), w = d.querySelector('.whl'), set = (i, v) => { S.wheels[i] = (v + 10) % 10; w.children[i].querySelector('b').textContent = S.wheels[i]; G.snd.play('wheel', { rate: .95 + Math.random() * .1 }); G.save(); };
  for (let i = 0; i < 3; i++) { const c = G.el('div', '', `<button aria-label="Artır">▲</button><b>${S.wheels[i]}</b><button aria-label="Azalt">▼</button>`); c.firstChild.onclick = () => set(i, S.wheels[i] + 1); c.lastChild.onclick = () => set(i, S.wheels[i] - 1); w.append(c); }
  d.lastChild.onclick = async () => { G.snd.play('tapebtn'); if (S.wheels.join('') === String(S.code) && !S.f.tape7) { G.snd.play('padlock'); G.closeOv(); G.lock++; try { G.snd.play('mailbox', { vol: .7 }); await G.wait(500); await G.say(['Kilit açıldı. Kutu boş.', 'Kapağın içine benim yazımla kazınmış: “Erken geldin.”']); G.snd.play('padlock', { vol: .6 }); G.note('early', '07’nin posta kutusu 1997’de seçtiğim şifreyle açıldı ama boştu. Kapağın içinde benim yazım: “Erken geldin.”'); G.f('early', 1); await G.say('Kapağı kapattım. Kilit kendiliğinden kilitlendi.'); } finally { G.lock--; } return; } if (S.wheels.join('') === String(S.code)) { G.snd.play('padlock'); G.closeOv(); G.lock++; try { await G.wait(400); S.f.mbOpen = 1; G.save(); G.snd.play('mailbox'); await G.refresh(); } finally { G.lock--; } letter(G); return; } S.mtries = (S.mtries || 0) + 1; d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); G.snd.play('locked', { vol: .6 }); };
  G.overlay(d, { onClose: () => G.refresh() }); if (!S.f.lock1) { G.f('lock1', 1); G.say('Üç tekerlekli bir asma kilit. 07’nin kutusu.'); }
}
async function letter(G) { const S = G.S; if (!S.f.letter) { G.f('letter', 1); G.give('mektup', 1); } await G.sheet('deniz small', '<p>Kendime,</p><p>Bunu okuyorsan aşağıdasın ve kapı arkandan kapandı.</p><p>Bu gece 3:07’de seni diyafondan arayacağım.</p><p><b>Ne olursa olsun açma.</b></p><p class="d">D.</p>'); G.note('letter', '07’nin posta kutusunda kendi yazımla bir mektup: “Bu gece 3:07’de seni diyafondan arayacağım. Ne olursa olsun açma.”'); G.say(['Saat 3:06. Bir dakika var.', 'Bu binada diyafon yalnız 06’da var.']); }
// ---------- teybin radyosu: kHz, şehir adı yok. Aralık, Viyana (940) ile Prag'ın (1070) tam ortası: 1005
const ST = [['ankara', 550], ['sofya', 680], ['atina', 810], ['viyana', 940], ['aralik', 1005], ['prag', 1070], ['berlin', 1200], ['paris', 1330], ['londra', 1460]].map(([n, f]) => [n, (f - 520) / 1100]);
const sig2 = d => { let b = [null, 0]; for (const [n, x] of ST) { const s = Math.exp(-(((d - x) / .0085) ** 2)); if (s > b[1]) b = [n, s]; } return b; };
function setDial(G, v) { const S = G.S, o = S.dial; S.dial = Math.min(1, Math.max(0, v)); if (Math.floor(o * 110) !== Math.floor(S.dial * 110)) G.snd.play('dial', { vol: .5 }); const d = G.R('teyp', 'dial'); G.touchRegion([d[0] - 10, d[1] - 10, d[2] + 10, d[3] + 10]); TR.tune(G); }
const TR = { on(G) { if (!G.S.f.pil || G.view !== 'teyp') return; this.act = true; this.st = null; this.tune(G); }, off(G, keep) { this.act = false; this.run = (this.run || 0) + 1; if (!keep) G.voice?.stop(); G.snd.loop('static', 0, { fade: .3, len: 8 }); },
  tune(G) { if (!this.act) return; const [n, s] = sig2(G.S.dial); G.snd.loop('static', .34 * (1 - s * .85), { fade: .15, len: 8 }); const k = s > .7 ? n : null; if (k === this.st) return; this.st = k; const id = this.run = (this.run || 0) + 1; G.voice?.stop(); if (!k) { G.hush(); return; } setTimeout(() => { if (this.run === id) this.play(G, k, id); }, 380); },
  async play(G, k, id) { const live = () => this.run === id && this.act, S = G.S;
    if (k === 'aralik') { if (!S.f.yarin0) { G.f('yarin0', 1); G.snd.play('solve', { vol: .5 }); } while (live()) { if (!await G.speak('r_yarin', [[0, 'Yirmi iki Aralık.'], [1.6, 'Dün gece, yedi numaralı dairede kimse bulunamadı.'], [6.1, 'Alt kat komşusu, sabaha kadar yukarıdan ayak sesi geldiğini söyledi.']])) return; if (!S.f.yarin) { G.f('yarin', 1); G.note('yarin', 'Teybin radyosunda, Viyana ile Prag’ın arasında, yarının haberi okunuyor: 07’de kimse bulunamamış. Alt kat komşusu sabaha kadar ayak sesi duymuş.'); G.touchRegion([IZ.teyp[0] - 40, IZ.teyp[1] - 40, IZ.teyp[0] + 40, IZ.teyp[1] + 40]); G.say('Yarının haberi. Bu geceyi anlatıyor.', { keep: true }); } await G.wait(3800); } }
    else if (k === 'ankara') { while (live()) { if (!await G.speak('r_ank', [[.3, 'Işığa tepki yok.'], [2.0, 'Adı Deniz. Yedi gündür uyuyor.']])) return; await G.wait(3600); } }
    else if (k === 'berlin') { while (live()) { if (!await G.speak('r_ber', [[.2, 'Sağım, solum, önüm, arkam, sobe.'], [4.0, 'Çıktım, geliyorum.']])) return; await G.wait(3000); } }
    else if (k === 'londra') { while (live()) { if (!await G.speak('r_lon', [[.2, 'Bir. İki. Üç. Dört. Beş. Altı.']])) return; await G.wait(4200); } }
    else G.say({ sofya: '680. Yalnızca hava.', atina: '810. Uzaktan bir vals, sonra kesildi.', viyana: '940. Kendi adını tekrarlayan bir spiker.', prag: '1070. Boş bir taşıyıcı.', paris: '1330. Biri fısıldıyor, kelimeler tersten.' }[k], { keep: true }); } };

// ---------- final: 3:07, diyafon
async function ring(G) {
  const S = G.S; if (S.f.ring || G.lock) return; S.f.ring = 1; G.save(); G.lock++; G.cine = true; G.hud(); G.deselect(); G.hush();
  await G.wait(1500); if (G.view !== 'OS') await G.go('OS', { slide: 1 }); G.refresh(); let on = true; (async () => { while (on) { G.snd.play('diyafon', { vol: .5, at: 'S' }); G.buzz([200, 100, 200]); await G.wait(2400); } })();
  await G.say('(diyafon çalıyor)', { cls: 'sound', ms: 2200 }); await G.say('Saat 3:07.'); const a = await G.ask('Diyafon çalıyor. Mektupta “Ne olursa olsun açma” yazıyordu.', ['Aç', 'Açma']); S.f.answered = a === 0 ? 1 : 0; G.save();
  if (a === 0) { on = false; G.snd.play('handset'); S.f.off = 1; await G.refresh(); await G.wait(700); await G.speak('vdiy', [[0, 'Sıfır yediden arıyorum.'], [2.8, 'Aşağıda kimse yok, değil mi?']]); }
  else { await G.wait(5000); on = false; G.snd.play('handset'); S.f.off = 1; await G.refresh(); await G.speak('w9', [[0, 'Alo? Kim?'], [3.4, 'Oğlum, senin için.'], [5.8, 'Yukarıdan arıyorlar.']]); await G.wait(500); await G.speak('vdiy', [[0, 'Sıfır yediden arıyorum.'], [2.8, 'Aşağıda kimse yok, değil mi?']], { vol: .75 }); }
  await G.wait(900); await G.speak('w10', [[0, 'Kiminle konuşuyorsun?'], [2.8, 'Yukarısı yirmi dokuz yıldır boş.']]); await G.wait(600);
  G.snd.play('run'); G.say('(tavanda koşan ayak sesleri)', { cls: 'sound', ms: 2800 }); await G.wait(3100); G.snd.play('timer_on'); G.say('(merdivenin otomatı tıkladı)', { cls: 'sound', ms: 1800 }); await G.wait(1700);
  G.snd.stopAll(.6); G.snd.play('knocks', { at: 'S' }); G.buzz([60, 300, 60, 300, 60]); await G.wait(1900); G.gfx.s.fade = 0; G.snd.play('boom'); S.f.end = 1; G.save(); G.lock--; await G.wait(2600); endCard(G);
}
async function endCard(G) {
  const S = G.S, m = Math.max(1, Math.round(S.time / 60)); G.V = null; G.cine = false; G.snd.loop('mus_box', .6, { bus: 'mus', fade: 4 });
  const d = G.el('div', 'end', `<div><h2>EŞİK</h2><p>2. bölümün sonu.<br>Alt Kat</p></div><div class="side"><dl><dt>Kapı</dt><dd>${S.f.son ? 'Oğlu olduğunu söyledin.' : 'Oğlu olmadığını söyledin.'}</dd><dt>Mutfak</dt><dd>${S.f.face ? 'Yüzünü gösterdin.' : 'Yüzünü göstermedin.'}</dd><dt>Diyafon</dt><dd>${S.f.answered ? 'Açtın.' : 'Açmadın. O açtı.'}</dd><dt>İzler</dt><dd>${S.iz.length}/7</dd><dt>İpucu</dt><dd>${S.hints || 'Kullanmadın'}</dd><dt>Süre</dt><dd>${m} dakika</dd></dl><p>Seçimlerin kaydedildi, sonraki bölümler bunları hatırlayacak.</p></div>`), keep = () => { G.closeOv(); S.over = true; G.store.set('esik.karne.2', { son: !!S.f.son, face: !!S.f.face, answered: !!S.f.answered, iz: S.iz, hints: S.hints, time: S.time, bodrum: !!S.f.bodrum, yarin: !!S.f.yarin, ear07: !!S.f.k07 }); G.store.del('esik.kayit.1'); G.snd.stopAll(1); }, n = G.el('button', 'lnk', '3. bölüme geç: Kayıt Odası'), b = G.el('button', 'lnk', 'Ana menü');
  n.onclick = () => { keep(); G.begin(3); }; b.onclick = () => { keep(); G.title(); }; d.lastChild.append(n, b); G.overlay(d, { noX: true, bg: '#030504' });
}

// ---------- telefon
const MSG = 'Bu gece uyursan, yarın seni kimse hatırlamayacak.', bub = (t, me, tm) => `<div class="bub ${me ? 'me' : ''}">${t}<time>${tm}</time></div>`, backI = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
async function phone(G) {
  const S = G.S; document.querySelector('#bPhone').classList.remove('new'); const p = G.el('div', 'ph'); let v = null; const bar = '<div class="st"><span>Servis yok</span><span class="low">%6</span></div>', done = () => { v?.stop(); v = null; };
  const home = () => { done(); p.innerHTML = `${bar}<div class="clock">${t307(S)}</div><div class="date">21 Aralık</div><div class="sp"></div>`; const app = (t, s, n, fn) => { const b = G.el('button', 'app', `${s}<span>${t}</span><small>${n || ''}</small>`); b.onclick = fn; p.append(b); };
    app('Mesajlar', '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>', '', msgs); app('Ses kayıtları', '<svg viewBox="0 0 24 24"><path d="M12 4v10M9 6v6a3 3 0 0 0 6 0V6a3 3 0 0 0-6 0zM6 12a6 6 0 0 0 12 0M12 18v3"/></svg>', '', recs); app('Fener', '<svg viewBox="0 0 24 24"><path d="M8 3h8l-1 6v12H9V9z"/></svg>', S.torch ? 'Açık' : 'Kapalı', () => { S.torch = !S.torch; G.snd.play('beam'); G.light(); G.save(); home(); }); };
  const hd = t => { p.innerHTML = `${bar}<div class="hd"><button aria-label="Geri">${backI}</button>${t}</div>`; p.querySelector('.hd button').onclick = home; };
  const msgs = () => { hd('Ben'); p.insertAdjacentHTML('beforeend', bub(MSG, 0, '03:07') + bub(MSG, 1, 'Okundu, 03:07') + '<div class="sp"></div>'); };
  const recs = () => { hd('Ses kayıtları'); const rec = (n, file, subs, dur) => { const b = G.el('button', 'app', `<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg><span>${n}</span><small>${dur}</small>`); b.onclick = async () => { b.classList.add('playing'); await G.speak(file, subs); b.classList.remove('playing'); }; p.append(b); }; rec('Kayıt 1', 'v_note', [[.3, 'Deniz.'], [1.4, 'Eğer bunu dinliyorsan, yine unuttun.'], [5.2, 'Sakın aynaya bakma.']], '0:08'); if (S.k1.looked) rec('Kayıt 2', 'v_looked', [[.2, 'Baktın.']], '0:01'); p.append(G.el('div', 'sp')); };
  home(); await G.overlay(p, { onClose: () => { done(); G.hush(); G.voice?.stop(); } });
}

// ---------- bölüm tanımı
export const chapter = {
  id: 2, views, phone, own: n => /^(L7|L6|G_|zil|posta|O[NEWS]_|tavan|teyp|foto|ph2_|ic_(bardak|baston|kumanda|kaset7|bodrum|kumbara|mektup))/.test(n),
  izText: 'Binada, kapı biçiminde yedi küçük çizik var. Yukarıdakilerle aynı elden çıkmış.',
  preload: ['knock', 'steps', 'door', 'pickup', 'paper', 'timer_on', 'timer_off', 'zil1', 'zil2', 'zil3', 'zil4', 'zil5', 'zil6', 'zil7', 'above', 'wheel', 'tapebtn', 'locked'],
  fresh(store) { const k1 = store?.get('esik.karne.1') || { looked: false, name: false, iz: [], code: '427' }, [ord, own] = order(k1.iz); return { v: 1, ch: 2, view: 'L7', era: 'now', torch: true, inv: [], pinv: [], f: {}, notes: [], iz: [], hint: {}, hints: 0, time: 0, k1, ord, own, code: String(k1.code || '427'), bseq: [], wheels: [0, 0, 0], dial: .22, stairOn: -99, seen: {} }; },
  items: {
    bardak: { n: 'Su bardağı', d: 'Kadının bardağı. Ağzına kulağımı dayayıp tavana tutarsam yukarıyı duyarım.', act: () => [['Tavana tut', listenUp]] },
    baston: { n: 'Baston', d: 'Ucu lastik. Tavana uzanacak kadar uzun.', act: () => [['Tavana vur', ceilKnock]] },
    kumanda: { n: 'Kumanda', d: 'Televizyonun kumandası. İçinde iki kalem pil.' },
    kumbara: { n: 'Kumbara', d: 'Teneke bir çocuk kumbarası. Kilidinde yedi resimli düğme: yatak, dolap, radyo, pencere, saat, masa, ayna.', act: () => [['Kilidi çevir', kumbaraLock]] },
    kaset7: { n: 'Kaset', d: 'Etiketinde “7” yazıyor. Benim yazım.' },
    bodrum: { n: 'Bodrum anahtarı', d: 'Etiketinde BODRUM yazıyor. Dişleri yeni, ağzı paslı.' },
    mektup: { n: 'Mektup', d: 'Kendi yazımla, kendime.', act: () => [['Oku', letter]] }
  },
  combine(G, a, b) { const is = (x, y) => (a === x && b === y) || (a === y && b === x); if (is('kumbara', 'baston')) return () => G.say('Kırmak istemiyorum. Kadın duyar.'); if (is('kaset7', 'kumanda')) return () => G.say('Kumandanın pilleri teybe lazım, kasetin değil.'); return null; },
  traces: { l7: '07’nin kapısının yanındaki duvarda.', l6: '06’nın kapısının yanında.', posta: 'Posta kutularının altında.', gardirop: '06’nın gardırobunda.', tavan: '06’nın tavanında.', kumbara: 'Kumbaranın içinde.', teyp: 'Teybin üstünde, yarının haberini duyunca.' },
  steps: [
    { id: 'kadin', done: S => S.f.k1, h: ['Bizim kapı açılmıyor. Bir alt katta ışık var.', 'Merdivenden 6. kata in. Kapıyı çal.', 'Sağdaki merdivenden in, 06’nın kapısına dokun ve kadını dinle.'] },
    { id: 'zil', done: S => S.f.song, h: ['Kadın, oğlunun zili “bizim şarkıyla” çaldığını söyledi. Zil paneli giriş katında.', 'Yedi zilin sesi farklı: üstteki en ince, alttaki en kalın. Kadının mırıltısındaki her notayı aynı yükseklikteki zile eşle. Mırıltı, babamın radyosundaki valsin başı.', 'Giriş katındaki panelde sırayla bas: 05, 07, 06, 02, 04, 03, 01.'] },
    { id: 'iceri', done: S => S.f.in, h: ['Yukarıda bir kapı aralandı.', '6. kata çık, kapıdaki kadının sorusuna cevap ver.', '06’nın kapısına dokun; ne dersen de içeri alır.'] },
    { id: 'bardak', done: S => S.f.bardak, h: ['Kadın masadaki sudan söz etti.', 'Koltuğun yanındaki sehpada bir bardak su var.', 'Sehpadaki bardağa dokun.'] },
    { id: 'dinle', done: S => S.f.heard2, h: ['Kadın, bardağı tavana tutmamı söyledi.', 'Bardak kulağa dayanır, ağzı tavana. Odanın tavanı ekranın en üstünde.', 'Çantadan bardağı seç, ekranın üst kenarına, tavana dokun. Ya da bardağa iki kez dokunup “Tavana tut”a bas. Dört durağı sonuna kadar dinle.'] },
    { id: 'kumbara', done: S => S.f.kumbara, h: ['Gardırobun üstünde bir kumbara var. Elim yetişmiyor.', 'Kapının yanında yaşlı birinin bastonu duruyor.', 'Kapının yanındaki bastonu al, çantadan seçip gardırobun üstündeki kumbaraya dokun.'] },
    { id: 'kilit', done: S => S.f.kopen, h: ['Kumbaranın kilidinde yedi resim var.', 'Yukarıdaki adımlar dört yerde durdu; her durakta bir eşyanın sesi geldi. Sesler eşyaları söylüyor, sırayı adımlar.', S => `Kumbaraya iki kez dokun, “Kilidi çevir”e bas, sırayla: ${S.ord.map(o => OBJ[o][0]).join(', ')}.`] },
    { id: 'pil', done: S => S.f.pil, h: ['Teypte pil yok.', 'Evde pil taşıyan başka bir alet var. Koltukta oturan birinin elinde durur.', 'Koltuğa dokun, minderin arasındaki kumandayı al, teybe kullan.'] },
    { id: 'kaset', done: S => S.f.tape7, h: ['Kumbaradan çıkan kaset benim sesim olmalı.', 'Teyp televizyonun yanında.', 'Kaseti çantadan seçip teybe dokun.'] },
    { id: 'posta', done: S => S.f.letter, h: ['Kayıt posta kutusundan söz ediyor. Şifre, “kutuya koyduğun şifre”. Kutu, kayıt dinlenmeden boş kalıyor.', '1997’de teneke kutuya üç rakam koymuştum. 07’nin posta kutusu aynı rakamlarla açılıyor.', S => `Giriş katındaki posta kutularına git, 07’nin kilidine dokun, ${S.code} yap, “Kilidi çek”e bas.`] },
    { id: 'diyafon', done: S => S.f.end, h: ['Mektup bir aramadan söz ediyor.', 'Bu binada diyafon yalnız 06’da var.', '06’ya dön ve bekle. Diyafon çalınca ne istersen onu yap.'] }
  ],
  ambient(G) {
    const S = G.S, n = G.snd, inside = INSIDE.includes(G.view || S.view); n.loop('amb_stair', inside ? 0 : .7, { len: 18, fade: 1.6 }); n.loop('amb_06', inside ? .55 : 0, { len: 14, fade: 1.6 }); n.loop('tvst', inside && !S.f.end ? .1 : 0, { at: 'W', len: 6, fade: 1 });
    if (!this.timer) { let next = 30; this.timer = setInterval(() => { const s = G.S; if (!s || s.ch !== 2 || s.over || G.titleOn || G.cine || document.hidden || G.view === 'tavan') return; if (--next > 0) return; next = 36 + Math.random() * 44; const inn = INSIDE.includes(G.view); n.play(inn ? 'above' : ['steps', 'knock', 'above'][Math.random() * 3 | 0], { vol: inn ? .6 : .4, at: inn ? 'N' : null }); if (inn && Math.random() < .5) setTimeout(() => n.play('above', { vol: .5 }), 600); }, 1000); }
  },
  onView(G) { const S = G.S; this.ambient(G); if (O4.includes(G.view)) { if (!S.f.met) first06(G); else if (S.f.letter && !S.f.ring) setTimeout(() => { if (O4.includes(G.view) && !G.lock) ring(G); }, 2200); } },
  async intro(G) {
    G.lock++; G.cine = true; const S = G.S; await G.go('L7', { cut: true }); G.hud(); G.gfx.s.fade = 0; G.overlay(G.el('div', 'card', '<p>2. bölüm</p><h2>Alt Kat</h2>'), { noX: true, bg: '#000' }); G.snd.play('boom', { vol: .4 }); await G.wait(2600);
    for (let i = 0; i < 3; i++) { G.snd.play('knock', { vol: .9 }); await G.wait(560); } await G.wait(900); G.closeOv(); chapter.ambient(G); await G.anim(2400, k => G.gfx.s.fade = k); G.cine = false; G.hud(); G.lock--; G.save();
    G.note('start', '07’nin kapısının önündeyim. Kapıyı çalan bendim. İçeriden kimse açmadı. Saat 3:06.'); await G.say(['Kapıyı çalan bendim.', 'Bir dakika önce içerideydim. Şimdi 07’nin önündeyim ve kimse açmıyor.', 'Saat 03:06. Telefonun feneri açık.']);
  }
};
