// Đấu qua mạng không khựng: máy mình chạy trước, đoán nút bạn đang giữ. Nút thật tới mà khác thì quay lại đúng khung đó
// và tính lại. Làm được vì luật chỉ dùng số nguyên: cùng nút bấm thì hai máy ra cùng một trận, từng con số.
import { newMatch, step } from '../core/sim.js';
import { packState, unpackState, hashState, STATE_LEN } from '../core/state.js';
import { EV, EMAX } from '../core/const.js';
import { CH, NCH, UNI, SV, MINES, STAGES } from '../core/data.js';
const RB = 8, KEEP = 24, HEAD = 20, FMS = 1000 / 60;
const now = () => performance.now();
// hai sự kiện cùng khóa ở gần nhau coi là một, để không nổ hiệu ứng hai lần sau khi tính lại
const key = (e) => e.t + '|' + e.p + '|' + (e.t === EV.HIT ? e.d : e.t === EV.CAST || e.t === EV.SPAWN || e.t === EV.BOOM || e.t === EV.STAGE ? e.a + ',' + (e.b > 20 ? '' : e.b) : e.t === EV.WHOOSH ? e.a : '');
const LATE = new Set([EV.KO]); // chỉ báo khi đã chắc chắn

export class Rollback {
  // o: { params, me, bin(buf), json(obj), delay }
  constructor(o) {
    this.o = o; this.g = newMatch(o.params); this.me = o.me; this.delay = o.delay ?? 3; this.f = 0; this.li = []; this.ri = []; this.used = []; this.rc = -1; this.ack = -1; this.bad = -1; this.rate = 1; this.log = []; this.prev = [{ x: 0, y: 0 }, { x: 0, y: 0 }]; for (let i = 0; i < this.delay; i++) this.li[i] = 0;
    this.sn = Array.from({ length: KEEP }, () => new Int32Array(STATE_LEN)); this.sf = new Int32Array(KEEP).fill(-1); this.adv = 0; this.radv = 0; this.rts = 0; this.rtsAt = 0; this.rtt = o.rtt || 0; this.last = now(); this.hs = new Map(); this.hr = new Map(); this.hk = 0; this.st = { rb: 0, deep: 0, stall: 0, desync: 0, late: 0 }; this.got = 0;
  }
  // số mili giây chưa nghe gì từ bạn
  get silent() { return now() - this.last; }
  advance(read) {
    if (this.f - 1 - this.rc >= RB) { this.st.stall++; this.sync(); if (now() - (this.sentAt || 0) > 15) this.send(); return null; }
    const t = this.f + this.delay; if (this.li.length <= t) this.li[t] = read() & 0xffff; this.sync(); const evs = []; if (this.bad >= 0) this.redo(evs); this.one(this.f, evs, null, 1); this.f++; this.send(); this.sure(evs); this.check(); return evs;
  }
  one(k, evs, old, fresh) {
    const g = this.g, i = k % KEEP; packState(g, this.sn[i]); this.sf[i] = k; const r = k <= this.rc ? this.ri[k] : this.rc >= 0 ? this.ri[this.rc] : 0; this.used[k] = r; if (fresh) for (let q = 0; q < 2; q++) { this.prev[q].x = g.p[q].x; this.prev[q].y = g.p[q].y; }
    const m = this.li[k]; if (this.me === 0) step(g, m, r); else step(g, r, m);
    for (const e of g.ev) { const c = { ...e, k: key(e), n: k, w: 0 }; if (LATE.has(e.t) && k > this.rc) c.w = 1; if (old) { const j = old.findIndex((q) => q.k === c.k && Math.abs(q.n - k) <= 6); if (j >= 0) { c.w = old[j].w && c.w; if (old[j].w && !c.w) evs.push(c); old.splice(j, 1); this.log.push(c); continue; } this.st.late++; } if (!c.w) evs.push(c); this.log.push(c); }
  }
  redo(evs) { const b = this.bad, i = b % KEEP; this.bad = -1; if (this.sf[i] !== b) return; this.st.rb++; this.st.deep = Math.max(this.st.deep, this.f - b); unpackState(this.g, this.sn[i]); const old = this.log.filter((e) => e.n >= b); this.log = this.log.filter((e) => e.n < b); for (let k = b; k < this.f; k++) this.one(k, evs, old, k === this.f - 1 ? 1 : 0); }
  // đưa ra những sự kiện quan trọng khi khung của nó đã chắc
  sure(evs) { for (const e of this.log) if (e.w && e.n <= this.rc) { e.w = 0; evs.push(e); } if (this.log.length > 80) this.log = this.log.filter((e) => e.n > this.f - 20 || e.w); }

  // ---------- gói tin nhanh: các nút chưa được báo nhận ----------
  send() {
    const from = this.ack + 1, to = this.li.length - 1, n = Math.max(0, Math.min(90, to - from + 1)), b = new ArrayBuffer(HEAD + n * 2), v = new DataView(b), t = now(); this.sentAt = t; v.setUint8(0, 1); v.setUint8(1, n); v.setUint32(2, from); v.setUint32(6, this.rc + 1); v.setUint32(10, this.f); v.setInt8(14, Math.max(-127, Math.min(127, Math.round(this.adv * 4)))); v.setUint16(15, t & 0xffff); v.setUint16(17, this.rts); v.setUint8(19, Math.min(255, this.rtsAt ? t - this.rtsAt : 255)); for (let i = 0; i < n; i++) v.setUint16(HEAD + i * 2, this.li[from + i]); this.o.bin(b);
  }
  recv(buf) {
    if (buf.byteLength < HEAD) return; const v = new DataView(buf); if (v.getUint8(0) !== 1) return; const n = v.getUint8(1), from = v.getUint32(2), t = now(); if (buf.byteLength < HEAD + n * 2) return; this.last = t; this.got++;
    for (let i = 0; i < n; i++) { const k = from + i; if (k !== this.rc + 1) continue; const x = v.getUint16(HEAD + i * 2); this.ri[k] = x; this.rc = k; if (k < this.f && this.used[k] !== x && (this.bad < 0 || k < this.bad)) this.bad = k; }
    const a = v.getUint32(6) - 1; if (a > this.ack && a < this.li.length) this.ack = a; this.rts = v.getUint16(15); this.rtsAt = t; const hold = v.getUint8(19), e = v.getUint16(17); if (hold < 255 && e) { const r = (((t & 0xffff) - e) & 0xffff) - hold; if (r >= 0 && r < 4000) this.rtt = this.rtt ? this.rtt * 0.93 + r * 0.07 : r; }
    const la = this.f - (v.getUint32(10) + this.rtt / 2 / FMS); this.adv += (la - this.adv) * 0.1; this.radv += (v.getInt8(14) / 4 - this.radv) * 0.1;
  }
  // máy nào chạy sớm hơn thì tự chậm lại một chút cho hai bên đều nhau
  sync() { const d = (this.adv - this.radv) / 2; this.rate = d > 0.6 ? 1 - Math.min(0.1, d * 0.02) : 1; }

  // ---------- so khớp hai máy mỗi giây ----------
  check() { while (this.hk + 60 <= this.rc + 1 && this.hk + 60 < this.f) { this.hk += 60; const i = this.hk % KEEP; if (this.sf[i] !== this.hk || (this.bad >= 0 && this.bad < this.hk)) continue; const h = this.hashOf(this.sn[i]); this.hs.set(this.hk, h); this.o.json({ t: 'h', f: this.hk, h }); this.cmp(this.hk); } }
  hashOf(a) { let h = 2166136261; for (let i = 0; i < a.length; i++) { h ^= a[i]; h = Math.imul(h, 16777619); } return h >>> 0; }
  onHash(m) { this.hr.set(m.f, m.h); this.cmp(m.f); }
  cmp(f) { if (!this.hs.has(f) || !this.hr.has(f)) return; const ok = this.hs.get(f) === this.hr.get(f); this.hs.delete(f); this.hr.delete(f); if (ok) { this.okF = f; return; } this.st.desync++; if (this.me === 0) this.give(); }
  // lệch nhau: chủ phòng gửi nguyên trạng thái, khách nhận rồi chạy tiếp từ đó
  give() { let k = Math.min(this.rc + 1, this.f - 1); while (k > this.f - KEEP && this.sf[k % KEEP] !== k) k--; if (this.sf[k % KEEP] === k) this.o.json({ t: 's', f: k, d: [...this.sn[k % KEEP]] }); }
  onState(m) { if (this.me === 0 || !Array.isArray(m.d) || m.d.length !== STATE_LEN) return; const f = m.f; if (f > this.rc + 1) return; /* tới sớm hơn nút bấm thì bỏ, lần so kế tiếp chủ phòng gửi lại */ unpackState(this.g, Int32Array.from(m.d)); const end = Math.max(f, this.f); while (this.li.length <= end + this.delay) this.li.push(0); this.log = this.log.filter((e) => e.n < f); this.bad = -1; const evs = []; this.f = f; for (let k = f; k < end; k++) this.one(k, evs, null, 0); this.f = end; this.hk = Math.floor(this.f / 60) * 60; }
  close() {}
}
void hashState;
// dấu vân tay của bộ luật: chạy thử một trận ngắn có sẵn rồi lấy mã băm, hai máy khác bản sẽ ra số khác
export function rulesHash() { let h = 7; for (const q of JSON.stringify([CH, UNI, SV, MINES, STAGES])) h = (Math.imul(h, 31) + q.charCodeAt(0)) >>> 0; for (let c = 0; c < NCH; c++) { const g = newMatch({ c0: c, c1: (c + 2) % NCH, stage: c % 5, live: 1, seed: 99 + c, wins: 2, skipIntro: 1 }); let r = 12345 + c; for (let f = 0; f < 420; f++) { if (f % 140 === 0) g.p[0].en = g.p[1].en = EMAX; r = (Math.imul(r, 1103515245) + 12345) >>> 0; const a = f % 9 < 3 ? (r >>> 8) & 0x3fff : (r >>> 20) & 3, b = f % 11 < 3 ? (r >>> 12) & 0x3fff : (r >>> 22) & 3; step(g, a, b); } h = (Math.imul(h, 31) + hashState(g)) >>> 0; } return h; }
