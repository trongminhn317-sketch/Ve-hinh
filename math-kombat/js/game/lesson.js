// Lõi của chế độ Học chơi, không dính tới giao diện: dựng chỗ đứng, điều khiển đối thủ tập, chấm bài và nói sai ở đâu.
import { newMatch, step } from '../core/sim.js';
import { CH } from '../core/data.js';
import { B, S, M, PH, EV, K, HB, CELL, EMAX } from '../core/const.js';

const SRC = ['dW', 'dE', 'dD', 'dJ', 'd1', 'd2', 'd3', 'dU', 'dT', 'dX'];
const hurt = (p) => p.st === S.HSTUN || p.st === S.AIRHIT || p.st === S.HOLD || p.st === S.THROWN || p.st === S.DOWN || p.st === S.RISE;
const free = (p) => p.st === S.IDLE || p.st === S.WALK;
export const gapOf = (g) => (Math.abs(g.p[0].x - g.p[1].x) - 2 * HB) / CELL;
export const BEAT = 30;                         // một nhịp đếm của đối thủ, tính bằng khung

// ---------- dựng bài ----------
export function stand(g, at) {
  let a, b; const d = 2 * HB + (at.gap ?? 2) * CELL; if (at.cell) { a = Math.round(8.5 * CELL); b = a + at.cell * CELL; } else if (at.x0) { a = at.x0 * CELL; b = Math.round(a + d); } else { a = Math.round(12 * CELL - d / 2); b = Math.round(12 * CELL + d / 2); }   // x0: bài có mìn thì phải đứng đúng ô
  g.p[0].x = a; g.p[1].x = b; if (at.pre) at.pre(g);
}
export function build(L, c, foe, stage, seed, demo) {
  const at = demo ? L.demo : L.at, g = newMatch({ c0: c, c1: foe, stage, live: 0, seed, wins: 2, train: 1, skipIntro: 1, infEn: L.en ? 1 : 0, noCd: L.cd && !demo ? 0 : 1, regen: at.pre ? 0 : 1, noTime: 1 });
  let n = 0; while (g.ph !== PH.FIGHT && n++ < 300) step(g, 0, 0); stand(g, at); if (L.en) g.p[0].en = EMAX; if (at.pre) at.pre(g); return g;
}
// Bồ câu của Dirichlet rơi ngẫu nhiên: chọn hạt giống nào mà làm đúng theo mẫu thì trúng, để người học không bị oan
export function fresh(L, c, foe, stage, seed, demo) {
  if (c !== 4 || !(L.k === 0 || L.combo)) return build(L, c, foe, stage, seed, demo);
  for (let i = 0; i < 60; i++) if (tryDemo(L, c, foe, stage, seed + i * 7919).n > 0) return build(L, c, foe, stage, seed + i * 7919, demo); return build(L, c, foe, stage, seed, demo);
}
// nút bấm theo kịch bản: 'to' là hướng về phía đối thủ, 'away' là hướng lùi. Cảnh có foe thì đối thủ tự xử lý (ví dụ luôn chặn)
export function play(s, g, i, t) {
  let v = 0; const me = g.p[i], to = g.p[1 - i].x > me.x ? B.R : B.L; for (const [a, l, p, m] of s.in) if (p === i && t >= a && t < a + l) v |= m === 'to' ? to : m === 'away' ? to ^ 3 : m; if (i === 1 && s.foe) { if (t === 0 || !s.f) s.f = new Foe(s.foe); v |= s.f.bits(g); } return v;
}
// máy tự bấm theo mẫu rồi chấm: dùng để chọn hạt giống và để kiểm tra mọi bài đều làm được
export function tryDemo(L, c, foe, stage, seed) {
  const g = build(L, c, foe, stage, seed, 1), w = new Watch(L, g); let n = 0; for (let t = 0; t < L.demo.len + 60; t++) { step(g, play(L.demo, g, 0, t), play(L.demo, g, 1, t)); if (w.tick(g, g.ev) === 'ok') n++; } return { n, step: w.step, done: w.done, g };
}

// ---------- đối thủ tập ----------
const MEL = [[M.S1], [M.U], [], [M.S1, M.U], [], [M.S3]];   // chiêu đánh bằng thân người, không có vật bay ra
// Người luôn chặn: chỉ giữ hướng lùi khi đòn sắp chạm, để đứng lại đỡ chứ không lùi dần ra ngoài tầm
export function guard(g, i) {
  const p = g.p[i], o = g.p[1 - i], bk = o.x > p.x ? B.L : B.R, gap = (Math.abs(o.x - p.x) - 2 * HB) / CELL; if (p.st === S.BSTUN || p.st === S.HSTUN) return bk;
  for (const b of g.o) {
    if (!b.k || b.ow === i || b.k === K.MINE || b.k === K.GIFT) continue; if (b.k === K.LEM) { if (b.t > CH[5].u.years - 8) return bk; continue; }
    if (b.k === K.QUILL && b.a === 1 && b.d < 3 && (b.x - p.x) * (o.x - p.x) < 0) { if (Math.abs(b.x - p.x) < 3.2 * CELL) return bk ^ 3; continue; }   // bút bay về từ sau lưng thì đổi hướng
    if (b.k === K.OGH || b.k === K.PIG || b.k === K.COL || b.k === K.BELL || b.k === K.RAY || Math.abs(b.x - p.x) < 3 * CELL) return bk;
  }
  if (o.st !== S.ATK) return 0; const d = CH[o.ch], n = { [M.W]: d.W, [M.E]: d.E, [M.D]: d.D, [M.JW]: d.JW, [M.JE]: d.JE }[o.mv]; if (!n) return MEL[o.ch].includes(o.mv) && gap < 4 ? bk : 0; return o.mf >= n.s - 2 && o.mf <= n.s + n.a + 1 && gap < n.rg / CELL + 1.5 ? bk : 0;
}
export class Foe {
  constructor(q) { this.q = q || { t: 'stand' }; this.reset(); }
  reset() { this.n = 0; this.run = -1; this.rest = 24; this.say = -1; }
  bits(g) {
    const q = this.q, p = g.p[1], o = g.p[0], to = o.x > p.x ? B.R : B.L, gap = gapOf(g); this.say = -1;
    if (q.t === 'come') { if (q.mine && !g.o.some((b) => b.k === K.MINE)) return 0; if (this.rest > 0) { this.rest--; return 0; } return gap > 0.5 ? to : 0; }
    if (q.t === 'block') return guard(g, 1);
    if (q.t !== 'strike') return 0;
    if (this.run >= 0) {
      const t = this.run++, last = q.seq[q.seq.length - 1]; if (hurt(p) || t > last[0] + last[1] + 4) { this.run = -1; this.n = 0; this.rest = q.rest ?? 70; return 0; }
      let v = 0; for (const [a, l, m] of q.seq) if (t >= a && t < a + l) v |= m; return v;
    }
    if (hurt(p) || hurt(o) || p.st === S.BSTUN) { this.n = 0; return 0; } if (this.rest > 0) { this.rest--; return 0; }
    if (!free(p)) return 0; if (gap > q.near + 1.5 && this.n < BEAT) { this.n = 0; return to; }   // xa quá thì đi lại gần đã, đếm rồi thì vừa đếm vừa bám theo
    const n = this.n++; if (n >= 3 * BEAT - 1) { this.run = 0; return 0; } this.say = n % BEAT === 0 ? 3 - n / BEAT : -1; return gap > q.near + 0.1 ? to : 0;
  }
}

// ---------- từng nút của combo ----------
const TOK = { W: [EV.WHOOSH, M.W], E: [EV.WHOOSH, M.E], D: [EV.WHOOSH, M.D], JW: [EV.WHOOSH, M.JW], JE: [EV.WHOOSH, M.JE], J: [EV.JUMP], '→': [EV.DASH, 1], U: [EV.CAST, M.U], S1W: [EV.CAST, M.S1, 0], S1E: [EV.CAST, M.S1, 1], S2W: [EV.CAST, M.S2, 0], S2E: [EV.CAST, M.S2, 1], S3W: [EV.CAST, M.S3, 0], S3E: [EV.CAST, M.S3, 1] };
const BIT = { W: B.W, E: B.E, D: B.E, JW: B.W, JE: B.E, J: B.U, '→': B.DASH, U: B.ULT, S1W: B.S1W, S1E: B.S1E, S2W: B.S2W, S2E: B.S2E, S3W: B.S3W, S3E: B.S3E };
const same = (t, e) => { const q = TOK[t]; return q[0] === e.t && (q[1] === undefined || q[1] === e.a) && (q[2] === undefined || q[2] === e.b); };
const acts = (e) => e.p === 0 && (e.t === EV.CAST || e.t === EV.JUMP || (e.t === EV.WHOOSH && e.a !== 20) || (e.t === EV.DASH && e.a === 1));

// phím thứ j của bài đã bấm xong chưa: dùng để sáng nút kế tiếp. 'F' tới, 'B' lùi, 'U' lên, 'D' xuống, có thể ghép bằng dấu +
export function passed(k, g, evs) {
  const p = g.p[0], q = k.split('+'), a = q[q.length - 1], to = g.p[1].x > p.x ? B.R : B.L, D = { F: to, B: to ^ 3, U: B.U, D: B.D, L: B.L, R: B.R };
  if (k === 'F+U') return evs.some((e) => e.p === 0 && e.t === EV.JUMP); if (a in D) return q.every((x) => p.in & D[x]); if (k === 'F+E') return evs.some((e) => e.p === 0 && e.t === EV.WHOOSH && e.a === M.T); if (a === 'BURST') return evs.some((e) => e.p === 0 && e.t === EV.BURST);
  if (a === 'DASH') return evs.some((e) => e.p === 0 && e.t === EV.DASH && e.a === (q[0] === 'B' ? 0 : 1)); if (a === 'ULT') return evs.some((e) => e.p === 0 && e.t === EV.CAST && e.a === M.U); if (k === 'D+E') return evs.some((e) => e.p === 0 && same('D', e));
  if (a === 'W' && p.ch === 3 && p.mv === M.S1) return evs.some((e) => e.p === 0 && ((e.t === EV.MARK && e.a === 11) || (e.t === EV.DASH && e.a === 2))); if (a === 'S3W' && p.ch === 3) return evs.some((e) => (e.t === EV.CAST && e.p === 0 && e.a === M.S3) || (e.t === EV.ORB && e.b === 1));
  return evs.some((e) => e.p === 0 && ((a === 'E' && same('JE', e)) || (a === 'W' && same('JW', e)) || same(a, e)));
}

// ---------- chấm bài ----------
// tick() trả về 'ok' khi vừa làm đúng một lần, 'miss' khi vừa hỏng (lý do ở .why), còn lại là null
export class Watch {
  constructor(L, g) { this.L = L; this.toks = L.combo ? L.combo.s.split(/[ +]/) : null; this.steps = L.steps || [L]; this.at = 0; this.n = 0; this.total = this.steps.reduce((a, q) => a + (q.n || 1), 0); this.done = 0; this.begin(g); }
  get cur() { return this.steps[Math.min(this.at, this.steps.length - 1)]; }
  begin(g) { this.x = { g, p: g.p[0], o: g.p[1], ev: [], dmg: {}, last: {}, m: {} }; this.sum = SRC.map((k) => g.p[0][k]); this.t = 0; this.cast = -1; this.beat = 0; this.bad = null; this.why = null; this.step = 0; this.live = 0; this.press = -99; this.in = 0; this.off = -1; this.fin = 0; }
  tick(g, evs) {
    const x = this.x, L = this.L, q = this.cur; this.t++; x.g = g; x.p = g.p[0]; x.o = g.p[1]; x.ev = evs; SRC.forEach((k, i) => { x.dmg[k] = g.p[0][k] - this.sum[i]; this.sum[i] = g.p[0][k]; });
    for (const e of evs) {
      if (e.p === 0 && e.t === EV.CAST) x.last[e.a] = e.b;
      // ra đúng chiêu nhưng nhầm bản W với bản E thì nói ngay, khỏi đợi hụt
      if (acts(e) && !this.toks && !L.any && L.k >= 0 && L.k < 3 && e.t === EV.CAST && e.a === M.S1 + L.k && !L.keys.includes(`S${L.k + 1}${e.b ? 'E' : 'W'}`)) this.bad = 'ver'; else if (acts(e) && this.mine(e)) { this.cast = this.t; this.bad = null; }
      if (e.t === EV.HIT && e.p === 0 && L.foe && L.foe.t === 'strike') this.beat = this.t;
    }
    if (this.toks) this.chain(g, evs);
    if (this.done >= this.total) return null;
    if (q.ok(x)) { this.n++; this.done++; this.cast = -1; this.beat = 0; this.bad = null; if (this.n >= (q.n || 1)) { this.n = 0; this.at++; x.m = {}; } return 'ok'; }
    // hỏng: ra chiêu rồi mà mãi không được, hoặc bị đánh trúng trong bài đỡ đòn
    if (this.why) { const w = this.why; this.why = null; this.last = w; return 'miss'; }
    if (this.toks) return null;
    if (this.bad === 'ver') { this.bad = null; this.last = { k: 'ver' }; return 'miss'; }
    if (this.beat && this.t - this.beat > 34 && L.id !== 'burst') { this.beat = 0; this.cast = -1; if (q.miss || L.miss) { this.last = { k: 'text' }; return 'miss'; } }
    if (this.beat && L.id === 'burst' && this.t - this.beat > 60) { this.beat = 0; this.last = { k: 'text' }; return 'miss'; }
    if (this.cast >= 0 && this.t - this.cast > (L.long || 110) && !hurt(x.p) && !(L.foe && L.foe.t === 'strike')) { this.cast = -1; if (L.miss || q.miss) { this.last = { k: 'text' }; return 'miss'; } }
    return null;
  }
  // sự kiện này có phải động tác chính của bài không
  mine(e) { const L = this.L; if (L.k >= 0) return e.t === EV.CAST && e.a === M.S1 + L.k; const k = this.cur.keys || L.keys || []; if (L.id === 'throw') return e.t === EV.WHOOSH && e.a <= M.E; return k.some((t) => t in TOK && same(t, e)); }
  // theo dõi combo: nút nào đã ra, đứt ở đâu, vì bấm sớm, bấm muộn hay bấm nhầm
  chain(g, evs) {
    const p = g.p[0], o = g.p[1], T = this.toks, want = T[this.step], dn = p.in & ~this.in; this.in = p.in; if (want && dn & BIT[want]) this.press = this.t; if (this.fin && --this.fin === 0) this.step = 0; if (this.fin) return;
    for (const e of evs) {
      const w = T[this.step]; if (!w) break;
      if (e.p === 0 && ((p.ch === 3 && e.t === EV.MARK && e.a === 11 && w === 'W') || (acts(e) && same(w, e)))) { this.step++; this.off = -1; this.press = -99; continue; }
      if (acts(e) && this.step > 0 && !(p.ch === 3 && w === 'W' && e.a === 20)) { if (e.t === EV.JUMP || (e.t === EV.DASH && e.a === 1)) { if (this.step > 1 || o.cbN > 0) this.fail('wrong', e); } else if (e.a === M.T && w === 'E') this.fail('grab', e); else this.fail('wrong', e); if (acts(e) && same(T[0], e)) { this.step = 1; this.why = null; } }
    }
    if (o.cbN > 0) { this.live = Math.max(this.live, o.cbN); this.off = -1; }
    else if (this.live > 0 && this.step > 0) { if (this.off < 0) this.off = this.t; const near = T[this.step] === undefined; if (this.t - this.off > (near ? 26 : 8)) this.fail(near ? 'range' : this.t - this.press < 40 ? 'early' : 'late'); }
    else if (this.step > 0 && this.live === 0 && free(p) && free(o) && !g.o.some((b) => b.k && b.ow === 0)) { if (this.off < 0) this.off = this.t; if (this.t - this.off > 75) this.fail(T[this.step] === undefined || this.step === 1 ? 'far' : 'late'); } else if (this.live === 0) this.off = -1;
  }
  fail(k, e) { if (this.done >= this.total) return; this.why = { k, at: Math.min(this.step, this.toks.length - 1), n: this.live, e }; this.step = 0; this.live = 0; this.off = -1; this.press = -99; }
  // đã tới lúc bấm nút kế tiếp chưa: đòn trước vừa chạm, vừa lướt tới nơi, hoặc đang rảnh tay
  get ready() { const p = this.x.p, o = this.x.o, T = this.toks; if (!T || !T[this.step]) return false; if (this.step === 0) return free(p); if (T[this.step] === 'JE' || T[this.step] === 'JW') return p.y > 0 && p.vy < 0 && p.y < 5200; if (p.st === S.ATK) return p.hit === 1 || (p.ch === 3 && p.mv === M.S1 && p.mph >= 1); if (p.st === S.DASH) return p.sf > 6; return free(p) || o.cbN > 0; }
}
