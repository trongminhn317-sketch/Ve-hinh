// Cửa ngõ âm thanh: bật khi người chơi chạm lần đầu (trình duyệt bắt buộc vậy), nhớ âm lượng, tự nhỏ nhạc khi tạm dừng.
import { Synth } from './synth.js';
import { Sfx } from './sfx.js';
import { Music } from './music.js';
import { EV } from '../core/const.js';
import { CH } from '../core/data.js';
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
export class Sound {
  constructor(set, sc) { this.set = set; this.sc = sc; this.s = null; this.want = ''; this.dk = 1; }
  // Gọi ở mọi lần chạm hay bấm phím, ev là tên sự kiện.
  // iPhone cắt đường tiếng khi rời trang; quay lại thì resume() hay hỏng, có khi báo 'running' mà vẫn câm. Vì vậy hễ nghi hỏng là dựng đường tiếng mới, ngay trong một cú chạm vì trình duyệt chỉ cho mở tiếng lúc đó.
  unlock(ev) {
    if (!this.s) { this.open(); return; } const c = this.s.c, now = performance.now();
    if (c.state === 'running') { if (now - this.ck > 700) { if (c.currentTime === this.ct) this.bad = 1; this.ck = now; this.ct = c.currentTime; } } else if (this.ran) this.bad = 1; // đồng hồ đứng yên là đường tiếng đã chết
    if (this.bad && (ev === 'touchend' || ev === 'click' || ev === 'keydown')) this.open(); else if (c.state !== 'running') c.resume().catch(() => {});
  }
  open() {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const old = this.s, mu = this.mu; let c; try { c = new A({ latencyHint: 'interactive' }); this.s = new Synth(c, old); } catch (e) { this.s = old; if (c) c.close().catch(() => {}); return; }
    this.bad = 0; this.ran = 0; this.ck = performance.now(); this.ct = -1; c.onstatechange = () => { if (c.state === 'running' && this.s.c === c) this.ran = 1; }; this.fx = new Sfx(this.s); this.mu = new Music(this.s); this.s.duckG.gain.value = this.dk; this.apply(); c.resume().catch(() => {}); if (this.want) this.mu.play(this.want);
    if (old) { mu.on = 0; clearInterval(mu.tm); this.mu.i = mu.i; this.mu.hot = mu.hot; old.c.onstatechange = null; old.c.close().catch(() => {}); return; }
    document.addEventListener('visibilitychange', () => { const c = this.s.c; if (document.hidden) c.suspend().catch(() => {}); else this.back(); }); addEventListener('pageshow', (e) => { if (e.persisted) this.back(); });
  }
  back() { if (IOS) this.bad = 1; this.s.c.resume().catch(() => {}); }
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
