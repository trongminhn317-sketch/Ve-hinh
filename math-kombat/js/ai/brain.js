// Cầu nối giữa trận đấu và máy đấu: gửi trạng thái, nhận nút bấm. Trình duyệt cũ thì tính ngay trên luồng chính.
import { Bot } from './bot.js';
import { packState, STATE_LEN } from '../core/state.js';
export class Brain {
  constructor(i, level, seed, over = null) {
    this.v = 0; this.local = null; this.w = null; this.ok = 0; const boot = () => { if (this.local) return; this.local = new Bot(i, level, seed, over); if (this.w) { this.w.terminate(); this.w = null; } };
    try { this.w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); this.w.onmessage = (e) => { if (e.data < 0) this.ok = 1; else this.v = e.data; }; this.w.onerror = boot; this.w.postMessage({ t: 'new', i, level, seed, over }); this.wd = setTimeout(() => { if (!this.ok) boot(); }, 4000); } catch (e) { boot(); }
  }
  // gọi mỗi khung TRƯỚC khi chạy luật
  input(g) { if (this.local) return this.local.input(g); const a = new Int32Array(STATE_LEN); packState(g, a); this.w.postMessage({ t: 's', a }, [a.buffer]); return this.v; }
  stop() { clearTimeout(this.wd); if (this.w) this.w.terminate(); this.w = null; this.local = null; }
}
