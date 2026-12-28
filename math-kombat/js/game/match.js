// Một trận đấu: đọc nút bấm, chạy luật đúng 60 khung mỗi giây, đưa trạng thái cho phần hình và phần tiếng.
import { newMatch, step } from '../core/sim.js';
import { newState, packState, unpackState, STATE_LEN } from '../core/state.js';
import { B, S, M, PH, EV, K, HB, HH, CELL } from '../core/const.js';
import { CH, UNI, SV } from '../core/data.js';
import { COL } from '../gfx/gl.js';
import { Brain } from '../ai/brain.js';
import { Meter } from './meter.js';
import { guard } from './lesson.js';
import { keyName } from './input.js';

export const SRC = ['dW', 'dE', 'dD', 'dJ', 'd1', 'd2', 'd3', 'dU', 'dT', 'dX'];
const T0 = 1000 / 60;

export class Match {
  // o.ctl[i]: { t: 'me', keys, pad, touch } | { t: 'ai', level, over } | { t: 'dummy' } | { t: 'script', f } | { t: 'none' }
  constructor(app, o) {
    this.app = app; this.o = { stage: 0, live: 1, wins: 2, ...o }; this.sc = app.scene; this.run = 0; this.paused = 0; this.speed = 1; this.stepOne = 0; this.acc = 0; this.hz = T0; this.evs = []; this.over = 0; this.fin = null; this.side = 0; this.onEnd = o.onEnd; this.drops = 0; this.warm = 0;
    this.prev = [{ x: 0, y: 0 }, { x: 0, y: 0 }]; this.inA = []; this.inB = []; this.snaps = []; this.loop = this.loop.bind(this); this.boxesOn = 0; this.train = o.train || null; this.dum = { t: 0, m: 0 }; this.meter = new Meter(); this.ctl = this.o.ctl || [{ t: 'none' }, { t: 'none' }]; this.net = o.net || null;
    this.make();
  }
  make() {
    const o = this.o; this.seed = o.seed || (Math.floor(Math.random() * 2e9) + 1); const t = this.train;
    this.g = this.net ? this.net.g : newMatch({ c0: o.c[0], c1: o.c[1], stage: o.stage, live: o.live, seed: this.seed, wins: o.wins, train: t ? 1 : 0, infEn: t && t.inf ? 1 : 0, noCd: t && t.nocd ? 1 : 0, regen: t && t.regen ? 1 : 0, noTime: t ? 1 : 0, skipIntro: t || o.skip ? 1 : 0 });
    this.inA.length = this.inB.length = this.snaps.length = 0; this.f0 = this.g.f; this.dmg = [this.sum(0), this.sum(1)]; this.over = 0; this.fin = null; this.side = 0; this.endT = 0;
    this.br = this.ctl.map((c, i) => (c.t === 'ai' ? new Brain(i, c.level, this.seed + i * 7 + 1, c.over) : null)); this.meter.reset(); this.snapPrev();
  }
  // chế độ Học chơi thay cả ván bằng một ván dựng sẵn mà không phải nạp lại hình
  adopt(g) { this.g = g; this.f0 = g.f; this.inA.length = this.inB.length = this.snaps.length = this.evs.length = 0; this.over = 0; this.fin = null; this.endT = 0; this.dmg = [this.sum(0), this.sum(1)]; this.meter.reset(); this.snapPrev(); this.sc.reset(); }
  sum(i) { const p = this.g.p[i]; return SRC.map((k) => p[k]); }
  start() {
    if (this.net) this.bg();
    const sc = this.sc, o = this.o; sc.load(o.c[0], o.c[1], o.stage); sc.hud.names = o.names || null; sc.hud.you = o.you ?? -1; sc.hud.hide = 0; sc.hud.keys = this.labels(); this.app.snd.music('stage' + o.stage); this.run = 1; this.last = 0; this.raf = requestAnimationFrame(this.loop); this.app.input.layouts = this.ctl.filter((c) => c.t === 'me' && c.keys).map((c) => c.keys); this.app.input.on = 1; this.app.input.clear();
  }
  labels() { if (this.app.isTouch) return null; const L = this.ctl.map((c) => { if (c.t !== 'me' || !c.keys) return null; const m = this.app.set.keys[c.keys]; return [keyName(m.S1), keyName(m.S2), keyName(m.S3)]; }); return L[0] || L[1] ? L : null; }
  stop() { this.run = 0; if (this.offBg) this.offBg(); cancelAnimationFrame(this.raf); this.br.forEach((b) => b && b.stop()); this.app.input.on = 0; if (this.net) this.net.close && this.net.close(); }
  again(o = {}) { this.br.forEach((b) => b && b.stop()); Object.assign(this.o, o); if (!o.seed) this.o.seed = 0; this.make(); this.sc.load(this.o.c[0], this.o.c[1], this.o.stage); this.paused = 0; this.app.input.on = 1; this.app.input.clear(); this.app.snd.music('stage' + this.o.stage); }
  pause(v) { this.paused = v ? 1 : 0; this.app.input.on = v ? 0 : 1; this.app.input.clear(); this.app.touch.release(); this.app.snd.duck(v ? 0.35 : 1); }
  snapPrev() { for (let i = 0; i < 2; i++) { this.prev[i].x = this.g.p[i].x; this.prev[i].y = this.g.p[i].y; } }

  // ---------- nút bấm của từng bên ----------
  me(c) { const I = this.app.input; let v = c.keys ? I.keys(c.keys) : 0; if (c.pad !== undefined && c.pad >= 0) v |= I.pad(c.pad); if (c.touch && this.app.touch.on) v |= this.app.touch.poll(); if ((v & 3) === 3) v &= ~3; return v; }
  read(i) {
    const c = this.ctl[i]; switch (c.t) {
      case 'me': return this.me(c); case 'ai': return this.br[i].input(this.g); case 'dummy': return this.dummy(i); case 'script': return c.f(this.g.f - this.f0, this.g, i) | 0; default: return 0;
    }
  }
  // người tập: đứng yên, chặn, nhảy, chặn sau đòn đầu, đánh trả ngay khi hết choáng
  dummy(i) {
    const t = this.train, g = this.g, p = g.p[i], o = g.p[1 - i], bk = o.x > p.x ? B.L : B.R, m = t.dummy; if (m === 'jump') return p.st === S.IDLE && g.f % 8 < 4 ? B.U : 0; const hit = p.st === S.HSTUN || p.st === S.AIRHIT || p.st === S.BSTUN || p.st === S.DOWN || p.st === S.RISE || p.st === S.HOLD; if (hit) this.dum.t = 45; else if (this.dum.t > 0) this.dum.t--;
    if (m === 'block' || (m === 'after' && this.dum.t > 0)) return hit ? bk : guard(g, i);
    if (m === 'hitback' && this.dum.t > 0 && (p.st === S.IDLE || p.st === S.WALK)) { this.dum.t = 0; return B.E; } return 0;
  }
  // ---------- một khung luật ----------
  tick() {
    const g = this.g; if (this.net) { const r = this.net.advance(() => { const v = this.app.input.on ? this.me(this.ctl[this.o.you]) : 0; this.app.input.next(); return v; }); if (!r) return false; this.snapPrevNet(); this.after(r); return true; }
    this.snapPrev(); if ((g.f - this.f0) % 60 === 0) { const a = new Int32Array(STATE_LEN); packState(g, a); this.snaps.push([g.f, a]); if (this.snaps.length > 7) this.snaps.shift(); }
    const a = this.read(0), b = this.read(1); this.app.input.next(); this.inA.push(a); this.inB.push(b); step(g, a, b); this.after(g.ev); return true;
  }
  snapPrevNet() { const q = this.net.prev; for (let i = 0; i < 2; i++) { this.prev[i].x = q[i].x; this.prev[i].y = q[i].y; } }
  after(evs) {
    const g = this.g; for (const e of evs) { this.evs.push({ ...e }); if (e.t === EV.KO) this.finish(e); } if (this.train) this.meter.tick(g, evs); if (this.onTick) this.onTick(g, evs);
    for (let i = 0; i < 2; i++) this.dmg[i] = this.sum(i); if (g.ph === PH.MATCH && !this.over && ++this.endT > 70) { this.over = 1; this.onEnd && this.onEnd(this); }
  }
  // chiêu nào kết liễu: so sát thương trước và sau khung hạ gục
  finish(e) { const w = e.p; if (w < 0) { this.fin = null; return; } const now = this.sum(w), was = this.dmg[w]; let k = -1; now.forEach((v, i) => { if (v > was[i]) k = i; }); this.fin = { w, ch: this.g.p[w].ch, src: e.a ? null : SRC[k] || null, f: this.g.f }; }
  loop(t) {
    if (!this.run) return; this.raf = requestAnimationFrame(this.loop); if (!this.last) this.last = t - T0; let dt = t - this.last; this.last = t; if (dt > 200) dt = T0; const I = this.app.input; if (I.padStart()) this.app.askPause();
    this.hz += (Math.max(4, Math.min(50, dt)) - this.hz) * 0.04; let n = 0, al = 1, vis = dt / T0;
    if (this.paused) { if (this.stepOne) { this.stepOne = 0; n = 1; vis = 1; } else { this.sc.paint(this.g); return; } }
    else if (this.speed === 1 && Math.abs(this.hz - T0) < 1.3 && !this.net) { n = Math.max(1, Math.min(4, Math.round(dt / T0))); vis = n; }
    else { this.acc += (dt / T0) * this.speed * (this.net ? this.net.rate : 1); n = Math.min(this.net ? 6 : 4, Math.floor(this.acc)); this.acc -= n; if (this.acc > 2) this.acc = 0; al = this.acc; vis *= this.speed; }
    for (let i = 0; i < n; i++) if (!this.tick()) break;
    const ev = this.evs; for (const e of ev) { this.app.snd.event(this.g, e, this.o.you ?? -1); this.feel(e); }
    this.sc.update(this.g, Math.min(4, vis), ev, { al, prev: this.prev, boxes: this.boxesOn ? drawBoxes : null, side: this.side, pad: this.pad, top: this.top, low: this.o.touchI !== undefined && !this.pad ? this.app.touch.strip : 0 }); if (ev.length) ev.length = 0; this.sc.paint(this.g); this.perf(dt); if (this.o.touchI !== undefined && this.app.touch.on) { const g = this.g; this.app.touch.refresh(g.p[this.o.touchI]); this.app.touch.calm((g.ph === PH.INTRO && g.round === 1 && g.pt < 96) || g.ph === PH.OVER || g.ph === PH.MATCH); } this.onFrame && this.onFrame(this);
  }
  // đấu online mà chuyển sang thẻ khác: một luồng phụ giữ nhịp để bạn kia không bị đứng hình
  bg() { let w = null, t = 0, acc = 0; const on = () => { if (w) { w.terminate(); w = null; } if (!document.hidden || !this.run) return; try { w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),16)'], { type: 'text/javascript' }))); } catch (e) { return; } t = performance.now(); w.onmessage = () => { if (!this.run) { w.terminate(); w = null; return; } const n = performance.now(); acc += ((n - t) / T0) * this.net.rate; t = n; if (acc > 30) acc = 30; while (acc >= 1) { acc--; if (!this.tick()) break; } this.evs.length = 0; }; }; document.addEventListener('visibilitychange', on); this.offBg = () => { document.removeEventListener('visibilitychange', on); if (w) w.terminate(); }; }
  // máy yếu thì tự giảm chất lượng hình, luật đấu vẫn đủ 60 khung
  perf(dt) { if (this.app.set.q !== 'auto' || document.hidden) return; if (++this.warm < 90) return; this.slow = (this.slow || 0) * 0.98 + (dt > 21.5 ? 1 : 0) * 0.02; if (this.slow > 0.42) { this.slow = 0; this.warm = 0; this.app.degrade(); } }
  feel(e) {
    const y = this.o.you ?? -1, app = this.app; if (!app.set.vib) return; const buzz = (ms) => { if (navigator.vibrate) try { navigator.vibrate(ms); } catch (x) { /* máy không rung được */ } }; const pad = (i, k, ms) => { const c = this.ctl[i]; if (c && c.pad >= 0) app.input.buzz(c.pad, k, ms); };
    if (e.t === EV.HIT) { const k = Math.min(1, 0.25 + e.c / 120); pad(e.p, k, 90 + e.c); pad(1 - e.p, k * 0.5, 60); if (app.touch.on && y >= 0) buzz(e.p === y ? Math.min(70, 18 + e.c * 0.5) : 10); } else if (e.t === EV.KO && app.touch.on) buzz([70, 40, 140]); else if (e.t === EV.SUPER && app.touch.on) buzz(45); else if (e.t === EV.PARRY && app.touch.on) buzz(30);
  }
  // chuẩn bị đoạn xem lại pha kết liễu
  replay() { if (!this.fin || !this.snaps.length || this.net) return null; const to = this.fin.f; let s = this.snaps[0]; for (const q of this.snaps) if (q[0] <= to - 150) s = q; return { snap: s[1], from: s[0], to, a: this.inA.slice(s[0] - this.f0), b: this.inB.slice(s[0] - this.f0) }; }
}

// Chiếu lại một đoạn đã ghi bằng chính luật đấu
export class Replay {
  constructor(app, m, r, done) { this.app = app; this.m = m; this.r = r; this.g = newState(); unpackState(this.g, r.snap); this.k = 0; this.sc = app.scene; this.prev = [{ x: 0, y: 0 }, { x: 0, y: 0 }]; this.acc = 0; this.done = done; this.loop = this.loop.bind(this); }
  start() { this.sc.reset(); this.sc.hud.hide = 1; this.run = 1; this.last = 0; this.raf = requestAnimationFrame(this.loop); }
  stop() { this.run = 0; cancelAnimationFrame(this.raf); this.sc.hud.hide = 0; }
  loop(t) {
    if (!this.run) return; this.raf = requestAnimationFrame(this.loop); if (!this.last) this.last = t - T0; const dt = Math.min(100, t - this.last); this.last = t; const g = this.g, near = this.r.to - g.f, sp = near < 70 && near > -30 ? 0.3 : 0.75; this.acc += (dt / T0) * sp; const evs = [];
    while (this.acc >= 1) { this.acc -= 1; for (let i = 0; i < 2; i++) { this.prev[i].x = g.p[i].x; this.prev[i].y = g.p[i].y; } step(g, this.r.a[this.k] | 0, this.r.b[this.k] | 0); this.k++; for (const e of g.ev) evs.push({ ...e }); }
    for (const e of evs) this.app.snd.event(g, e, -1); this.sc.update(g, (dt / T0) * sp, evs, { al: this.acc, prev: this.prev, side: 0 }); this.sc.paint(g); if (g.f > this.r.to + 95) { this.stop(); this.done(); }
  }
}

// ---------- vùng trúng đòn (chế độ tập) ----------
const U = (v) => v / 20;
function drawBoxes(sc, G, g) {
  const R = (x0, x1, y0, y1, c, a, dash) => { const X = U(x0), W = U(x1 - x0), Y = -U(y1), Hh = U(y1 - y0); G.box(X, Y, W, Hh, COL(c, a * 0.28), 2); for (const [p, q, r, s] of [[X, Y, X + W, Y], [X + W, Y, X + W, Y + Hh], [X + W, Y + Hh, X, Y + Hh], [X, Y + Hh, X, Y]]) G.line(p, q, r, s, 2.6, COL(c, a), 0, 0, dash ? 12 : 0); };
  for (let i = 0; i < 2; i++) {
    const p = g.p[i], d = CH[p.ch]; const safe = p.inv > 0 || p.st === S.DOWN || p.st === S.RISE; R(p.x - HB, p.x + HB, p.y, p.y + HH, safe ? 0xffffff : 0x3b7ddd, 0.85);
    if (p.st === S.ATK) { const n = p.mv === M.W ? d.W : p.mv === M.E ? d.E : p.mv === M.D ? d.D : p.mv === M.JW ? d.JW : p.mv === M.JE ? d.JE : null; if (n && p.mf <= n.s + n.a) { const on = p.mf > n.s, a = p.x + p.face * HB, b = a + p.face * n.rg, bk = n.both ? p.x - p.face * (HB + n.rg) : a; R(Math.min(a, b, bk), Math.max(a, b, bk), Math.max(0, p.y + n.y0), p.y + n.y1, 0xe03a2a, on ? 1 : 0.55, !on); } }
    if (p.st === S.GRAB && p.mph === 0) { const a = p.x + p.face * HB, b = a + p.face * d.thr.rg; R(Math.min(a, b), Math.max(a, b), 0, HH, 0xf0a020, p.mf > UNI.throwS && p.mf <= UNI.throwS + UNI.throwA ? 1 : 0.5, p.mf <= UNI.throwS); }
  }
  for (const o of g.o) { if (o.k === K.NOTE) R(o.x - 420, o.x + 420, 3000 - 700, 3000 + 700, 0xe03a2a, 1); else if (o.k === K.RING) R(o.x - 700, o.x + 700, 2700 - 1100, 2700 + 1100, 0xe03a2a, 1); else if (o.k === K.METEOR) R(o.x - SV.metRad, o.x + SV.metRad, 0, 4000, 0xe03a2a, o.t > 72 ? 1 : 0.4, o.t <= 72); }
}
