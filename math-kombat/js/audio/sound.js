// Cửa ngõ âm thanh: bật khi người chơi chạm lần đầu (trình duyệt bắt buộc vậy), nhớ âm lượng, tự nhỏ nhạc khi tạm dừng.
import { Synth } from './synth.js';
import { Sfx } from './sfx.js';
import { Music } from './music.js';
import { EV } from '../core/const.js';
import { CH } from '../core/data.js';
export const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
export class Sound {
  constructor(set, sc) { this.set = set; this.sc = sc; this.s = null; this.want = ''; this.dk = 1; this.lan = 0; this.log = []; }
  // Gọi ở mọi lần chạm hay bấm phím, ev là tên sự kiện.
  // iPhone cắt tiếng khi rời trang và để lại một cờ "đang phát" cũ dùng chung cho cả trang: resume() báo chạy mà câm, mở thêm đường tiếng mới bên cạnh đường cũ cũng câm.
  // Cách chữa đã có người thử trên máy thật (pixijs/sound#423, moku-labs/game#169): đổi loại phiên âm thanh, ĐÓNG đường cũ, đổi lại, rồi mới mở đường mới, tất cả trong một cú chạm; đồng hồ vẫn đứng thì suspend() xong mới resume().
  unlock(ev) {
    if (!this.s) { this.open(); return; } const c = this.s.c, now = performance.now(); if (now - this.t0 < 700) return; // vừa mở xong, để watch() lo
    if (c.state === 'running') { if (now - this.ck > 700) { if (c.currentTime === this.ct) this.bad = 1; this.ck = now; this.ct = c.currentTime; } } else if (this.ran) this.bad = 1;
    if (this.bad) { if (ev === 'touchend' || ev === 'click' || ev === 'keydown') this.open(); } else if (c.state !== 'running') c.resume().catch(() => {});
  }
  open() {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const old = this.s, mu = this.mu, S = navigator.audioSession;
    if (old) { mu.on = 0; clearInterval(mu.tm); old.c.onstatechange = null; const k = S && (this.set.manh ? 'playback' : S.type); try { if (S) S.type = k === 'auto' || k === 'playback' ? 'ambient' : 'auto'; } catch (e) { /* máy không cho đổi */ } old.c.close().catch(() => {}); try { if (S) S.type = k; } catch (e) { /* như trên */ } this.lan++; }
    else if (S && this.set.manh) try { S.type = 'playback'; } catch (e) { /* như trên */ }
    if (IOS && this.set.manh) this.lang();
    let c; try { c = new A({ latencyHint: 'interactive' }); this.s = new Synth(c, old); } catch (e) { this.note('không mở được: ' + e.message); if (c) c.close().catch(() => {}); if (old) this.bad = 1; return; }
    this.ran = 0; this.t0 = this.ck = performance.now(); if (!old) this.t0 = -1e4; this.ct = -1; this.fx = new Sfx(this.s); this.mu = new Music(this.s); this.s.duckG.gain.value = this.dk; this.apply(); c.onstatechange = () => { this.note(c.state); if (c.state === 'running' && !this.bad) this.ran = 1; }; c.resume().catch((e) => this.note('từ chối: ' + e.message)); if (this.want) this.mu.play(this.want);
    if (old) { this.mu.i = mu.i; this.mu.hot = mu.hot; this.watch(c); return; }
    document.addEventListener('visibilitychange', () => { this.note(document.hidden ? 'rời trang' : 'quay lại'); if (document.hidden) this.s.c.suspend().catch(() => {}); else this.back(); }); addEventListener('pageshow', (e) => { if (e.persisted) this.back(); });
  }
  // Người chơi báo mất tiếng: từ đó dùng phiên 'playback', loại mà iPhone không để kẹt và cũng không bị công tắc im lặng làm câm; nhớ luôn cho lần sau
  cuu() { this.set.manh = 1; this.bad = 1; this.note('bấm bật lại'); this.open(); setTimeout(() => this.ui('ok'), 500); }
  // phát một mẩu im lặng bằng thẻ audio để iPhone kích hoạt lại phiên âm thanh
  lang() {
    if (!this.el) { const n = 2205, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); }; w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 22050, true); v.setUint32(28, 22050, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); this.el = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); this.el.setAttribute('playsinline', ''); }
    try { this.el.currentTime = 0; } catch (e) { /* chưa tải xong */ } const p = this.el.play(); if (p) p.catch((e) => this.note('thẻ audio: ' + e.name));
  }
  // Trên iPhone không tự resume() lúc quay lại: máy từ chối và chính lần từ chối đó làm kẹt cờ. Đợi cú chạm.
  back() { if (IOS) this.bad = 1; else this.s.c.resume().catch(() => {}); }
  // canh đường tiếng vừa mở: đồng hồ có chạy thì xong, đứng yên thì nối lại; vẫn không được thì bad còn nguyên và cú chạm sau dựng lại lần nữa
  async watch(c) {
    const ngu = (ms) => new Promise((ok) => setTimeout(ok, ms)), con = () => this.s.c === c && !document.hidden; for (let k = 0; k < 4; k++) {
      const a = c.currentTime; await ngu(350); if (!con()) return; const b = c.currentTime; if (c.state === 'running' && b > a) { this.bad = 0; this.ran = 1; this.note('có tiếng lại'); return; }
      if (k) { this.note('đồng hồ đứng, nối lại'); await Promise.race([c.suspend().catch(() => {}), ngu(500)]); if (!con()) return; c.resume().catch((e) => this.note('từ chối: ' + e.message)); }
    }
  }
  note(x) { this.log.push(x); if (this.log.length > 8) this.log.shift(); }
  // một dòng cho màn Cài đặt, để khi mất tiếng còn biết kẹt ở đâu
  tinh() { const c = this.s && this.s.c; return c ? `${c.state} ${c.currentTime.toFixed(1)}s, dựng lại ${this.lan} lần. ${this.log.join(' › ')}` : 'chưa bật'; }
  apply() { if (!this.s) return; const t = this.s.c.currentTime, q = (v) => v * v; this.s.sfx.gain.setTargetAtTime(q(this.set.sfx) * 1.1, t, 0.02); this.s.mus.gain.setTargetAtTime(q(this.set.mus) * 0.95, t, 0.05); }
  duck(v) { this.dk = v; if (this.s) this.s.duckG.gain.setTargetAtTime(v, this.s.c.currentTime, 0.12); }
  music(k) { this.want = k; if (this.s) { this.mu.play(k); this.duck(1); this.mu.heat(0); } }
  ui(k) { if (this.s && this.set.sfx > 0) this.fx.ui(k); }
  event(g, e) {
    if (!this.s) return; if (this.set.sfx > 0) { let pan = 0; const sc = this.sc(), f = sc && e.p >= 0 && e.p < 2 && sc.fig[e.p]; if (f && e.t !== EV.STAGE) pan = Math.max(-1, Math.min(1, (f.x - sc.cam.x) * sc.cam.s / (sc.g.vw / 2))); this.fx.event(g, e, pan); }
    // nhạc nhỏ đi lúc cắt cảnh, dồn dập khi sắp ngã ngũ
    if (e.t === EV.SUPER || e.t === EV.KO) { const D = this.s.duckG.gain, t = this.s.c.currentTime; D.cancelScheduledValues(t); D.setTargetAtTime(0.25, t, 0.03); D.setTargetAtTime(this.dk, t + (e.t === EV.KO ? 1.6 : 0.8), 0.3); }
    if (e.t === EV.HIT || e.t === EV.ROUND) { const a = g.p[0], b = g.p[1], low = Math.min(a.hp / CH[a.ch].hp, b.hp / CH[b.ch].hp) < 0.28, last = g.w0 === g.maxW - 1 && g.w1 === g.maxW - 1; this.mu.heat(e.t === EV.ROUND ? (last ? 1 : 0) : low || last ? 1 : 0); }
  }
}
