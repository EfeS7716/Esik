// Ses: konumlu ambiyans, döngüler ve konuşma. Sesin yönü oyuncunun baktığı duvara göre değişir.
const PANS = { N: 0, E: 90, S: 180, W: 270 };
import { PACK } from './sndpack.js';
const packs = {};
function pack(k, base) { return packs[k] ||= fetch(`${base}pk${k}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).catch(e => { delete packs[k]; throw e; }); }
export function createAudio(base = 'snd/') {
  const bytes = n => { const e = PACK[n]; if (!e) return fetch(base + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)); return pack(e[0], base).then(b => b.slice(e[1], e[1] + e[2])); };
  let ac = null, master, bus = {}, buf = {}, loops = {}, facing = 'N', room = 'oda', on = true; const pend = {};
  const A = {
    get on() { return on; }, get ready() { return !!ac && ac.state === 'running'; },
    async unlock() {
      if (!ac) {
        const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); master = ac.createGain(); master.gain.value = on ? 1 : 0; const cp = ac.createDynamicsCompressor(); cp.threshold.value = -10; cp.ratio.value = 4; master.connect(cp); cp.connect(ac.destination);
        for (const [k, g] of [['amb', .75], ['sfx', .9], ['voice', 1], ['mus', .7]]) { bus[k] = ac.createGain(); bus[k].gain.value = g; bus[k].connect(master); }
        for (const [n, o] of Object.entries(loops)) if (o.want && !o.src) startLoop(n);
      }
      if (ac.state !== 'running') { try { await ac.resume(); } catch { /* bir sonraki dokunuşta yeniden denenir */ } }
    },
    setOn(v) { on = v; if (ac) master.gain.setTargetAtTime(v ? 1 : 0, ac.currentTime, .08); },
    load(n) { if (buf[n]) return Promise.resolve(buf[n]); if (pend[n]) return pend[n]; if (!ac) return Promise.resolve(null); return pend[n] = bytes(n).then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).then(b => buf[n] = b).catch(() => { delete pend[n]; return null; }); },
    face(v, r) { facing = v || facing; room = r || room; for (const n in loops) place(loops[n], .5); },
    async play(n, { vol = 1, bus: b = 'sfx', at = null, rate = 1, delay = 0, off = 0, dur = null } = {}) {
      if (!ac) return null; const d = await A.load(n); if (!d) return null; const s = ac.createBufferSource(); s.buffer = d; s.playbackRate.value = rate; const o = { vol, at }; route(s, o, b); off = Math.max(0, Math.min(off, d.duration - .01)); if (dur != null) s.start(ac.currentTime + delay, off, Math.max(.01, dur)); else s.start(ac.currentTime + delay, off); o.src = s; o.dur = (dur != null ? dur : d.duration - off) / rate; return { stop(f = .15) { try { o.g.gain.setTargetAtTime(0, ac.currentTime, f / 3); s.stop(ac.currentTime + f * 2); } catch { /* zaten bitti */ } }, dur: o.dur, ended: new Promise(r => s.onended = r) };
    },
    loop(n, vol, { bus: b = 'amb', at = null, fade = 1.2, len = null } = {}) { const o = loops[n] || (loops[n] = {}); Object.assign(o, { vol, at, b, fade, len, want: vol > 0 }); if (!ac) return; if (!o.src && vol > 0) startLoop(n); else if (o.src) place(o, fade); },
    stopAll(f = 1) { for (const n in loops) A.loop(n, 0, { ...loops[n], bus: loops[n].b, fade: f }); },
    level() { return 0; }, now: () => ac ? ac.currentTime : 0
  };
  const aim = o => { if (!o.at) return [0, 1, 1]; if (room !== 'oda' && o.at !== room) return [0, .22, 0]; if (o.at in PANS) { const a = (PANS[o.at] - PANS[facing]) * Math.PI / 180; return [Math.sin(a) * .8, .62 + .38 * Math.cos(a), 1]; } return [0, 1, 1]; };
  function route(s, o, b) { o.g = ac.createGain(); o.g.gain.value = 0; o.lp = ac.createBiquadFilter(); o.lp.type = 'lowpass'; o.p = ac.createStereoPanner ? ac.createStereoPanner() : null; s.connect(o.lp); o.lp.connect(o.g); if (o.p) { o.g.connect(o.p); o.p.connect(bus[b]); } else o.g.connect(bus[b]); place(o, .01, true); }
  function place(o, f, now) { if (!o.g) return; const [p, g, open] = aim(o), t = ac.currentTime, c = Math.max(.01, f / 3); if (now) { o.g.gain.value = o.vol * g; o.lp.frequency.value = open ? 20000 : 620; if (o.p) o.p.pan.value = p; } else { o.g.gain.setTargetAtTime(o.vol * g, t, c); o.lp.frequency.setTargetAtTime(open ? 20000 : 620, t, c); if (o.p) o.p.pan.setTargetAtTime(p, t, c); } }
  async function startLoop(n) { const o = loops[n]; if (o.busy) return; o.busy = true; const d = await A.load(n); o.busy = false; if (!d || o.src) return; const s = ac.createBufferSource(); s.buffer = d; s.loop = true; const L = o.len; if (L) { s.loopStart = .15; s.loopEnd = Math.min(d.duration - .02, .15 + L); } const v = o.vol; o.vol = 0; route(s, o, o.b); s.start(0, L ? .15 : 0); o.src = s; o.vol = o.want ? (o.vol || v) : 0; place(o, o.fade); }
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });
  return A;
}
