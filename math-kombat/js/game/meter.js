// Máy đo của chế độ tập: khởi động, sát thương, lợi khung sau khi trúng hoặc bị chặn, tổng combo.
import { S, M, EV } from '../core/const.js';
import { CH } from '../core/data.js';
const busy = (p) => !(p.st === S.IDLE || p.st === S.WALK || p.st === S.PREJ || (p.st === S.AIR));
export class Meter {
  reset() { this.cur = null; this.last = null; this.adv = null; this.wait = null; this.combo = { n: 0, d: 0, best: 0 }; this.ver = 0; }
  constructor() { this.reset(); }
  tick(g, evs) {
    const p = g.p[0], o = g.p[1];
    for (const e of evs) {
      if (e.p === 0 && (e.t === EV.CAST || e.t === EV.WHOOSH) && !(e.t === EV.WHOOSH && e.a === 20)) { this.cur = { mv: e.a, v: e.t === EV.CAST ? e.b : 0, ch: p.ch, f: g.f, st: 0, dmg: 0, n: 0, adv: null, blk: 0 }; this.last = this.cur; this.ver++; }
      if (e.t === EV.HIT && e.p === 1 && this.cur) { const c = this.cur; if (!c.st) c.st = g.f - c.f; c.dmg += e.c; c.n++; c.blk = 0; this.wait = { a: -1, d: -1, c }; this.ver++; }
      if (e.t === EV.BLOCK && e.p === 1 && this.cur) { const c = this.cur; if (!c.st) c.st = g.f - c.f; c.blk = 1; c.dmg += e.c; this.wait = { a: -1, d: -1, c }; this.ver++; }
      if (e.t === EV.COMBOEND && e.p === 1) { this.combo.n = e.a; this.combo.d = e.b; this.combo.best = Math.max(this.combo.best, e.b); this.ver++; }
    }
    const w = this.wait; if (w) { if (w.a < 0 && !busy(p)) w.a = g.f; if (w.d < 0 && !busy(o)) w.d = g.f; if (w.a >= 0 && w.d >= 0) { w.c.adv = w.d - w.a; this.wait = null; this.ver++; } }
  }
  // số khung ghi sẵn của đòn thường
  static data(ch, mv) { const d = CH[ch]; return mv === M.W ? d.W : mv === M.E ? d.E : mv === M.D ? d.D : mv === M.JW ? d.JW : mv === M.JE ? d.JE : null; }
}
