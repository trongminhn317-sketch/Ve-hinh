// Cửa ngõ âm thanh: bật khi người chơi chạm lần đầu (trình duyệt bắt buộc vậy), nhớ âm lượng, tự nhỏ nhạc khi tạm dừng.
import { Synth } from './synth.js';
import { Sfx } from './sfx.js';
import { Music } from './music.js';
import { EV } from '../core/const.js';
import { CH } from '../core/data.js';
export class Sound {
  constructor(set, sc) { this.set = set; this.sc = sc; this.s = null; this.want = ''; this.dk = 1; }
  unlock() {
    if (this.s) { if (this.s.c.state !== 'running') this.s.c.resume().catch(() => {}); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try { this.s = new Synth(new A({ latencyHint: 'interactive' })); } catch (e) { return; } this.fx = new Sfx(this.s); this.mu = new Music(this.s); this.apply(); this.s.c.resume && this.s.c.resume().catch(() => {}); if (this.want) this.mu.play(this.want);
    document.addEventListener('visibilitychange', () => { const c = this.s.c; if (document.hidden) c.suspend().catch(() => {}); else c.resume().catch(() => {}); });
  }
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
