// Cảnh diễn thử: chạy một đoạn trận bằng chính luật đấu, với nút bấm soạn sẵn, lặp đi lặp lại.
import { newMatch, step } from '../core/sim.js';
import { B, PH, CELL, EMAX, S } from '../core/const.js';
import { COMBOS } from '../data/combos.js';
const f = (i, len, o = {}) => ({ in: i, len, ...o }), w = B.W, e = B.E;
const every = (n, gap, list) => Array.from({ length: n }, (_, k) => list.map(([a, l, p, m]) => [a + k * gap, l, p, m])).flat();
const combo = (c, k) => { const q = COMBOS[c][k]; return q ? { in: q.in.map(([a, l, m]) => [a, l, 0, m]), len: q.in[q.in.length - 1][0] + 110, gap: q.gap, en: 1 } : f([[0, 3, 0, w]], 60); };
// với mỗi người: nội tại, ba chiêu (bản W, bản E), chiêu cuối. x: khoảng cách giữa hai mép người, tính bằng ô
export const DEMO = [
  { opp: 2, st: 0, pas: () => combo(0, 0), s1: [f([[0, 3, 0, B.S1W]], 80, { gap: 1.6 }), f([[0, 3, 0, B.S1E]], 80, { gap: 3 })], s2: [f([[0, 3, 0, B.S2W], [46, 3, 0, B.S1E]], 130, { gap: 3.4 }), f([[0, 3, 0, B.S2W], [26, 3, 0, B.S2E], [74, 3, 0, B.S1E]], 160, { gap: 3.4 })], s3: [f([[0, 3, 0, B.S3W], [2, 3, 1, e]], 90, { gap: 1 }), f([[0, 3, 0, B.S3E], [2, 3, 1, e]], 100, { gap: 1 })], u: f([[0, 3, 0, B.ULT], [30, 60, 1, 'away']], 200, { gap: 5 }) },
  { opp: 3, st: 1, pas: () => f(every(4, 74, [[0, 3, 0, B.S1E]]), 330, { gap: 3 }), s1: [f([[0, 3, 0, B.S1W], [46, 3, 0, e]], 120, { gap: 2.4 }), f([[0, 3, 0, B.S1E], [40, 90, 1, 'to']], 170, { gap: 4 })], s2: [f([[0, 3, 0, B.S2W], [18, 3, 0, B.S1W]], 150, { gap: 5 }), f([[0, 3, 0, B.S2E]], 130, { gap: 8.6 })], s3: [f([[0, 3, 0, B.S3W], ...every(3, 40, [[36, 3, 1, w]])], 190, { gap: 0.8 }), f([[0, 3, 0, B.S3E], ...every(5, 40, [[44, 3, 1, w]])], 280, { gap: 0.8 })], u: f([[0, 3, 0, B.S2W], [40, 3, 0, B.ULT]], 270, { gap: 4.6 }) },
  { opp: 4, st: 2, pas: () => f([...every(3, 92, [[0, 3, 0, w], [13, 3, 0, w], [26, 3, 0, e]]), ...every(3, 92, [[52, 14, 0, B.R]])], 290, { gap: 0.4, keep: 0.4 }), s1: [f([[0, 3, 0, B.S1W]], 90, { cell: 4 }), f([[0, 3, 0, B.S1E]], 100, { cell: 6 })], s2: [f([[0, 3, 0, B.S2W], [30, 3, 0, 0]], 100, { gap: 3 }), f([[0, 3, 0, B.S2E], [66, 3, 0, B.S1W]], 170, { cell: 4 })], s3: [f([[0, 3, 0, B.S3W], [50, 3, 1, B.S3W]], 170, { gap: 3 }), f([[0, 3, 0, B.S3E], [44, 3, 0, B.S1W], [100, 3, 0, B.S2W]], 210, { cell: 4 })], u: f([[0, 3, 0, B.ULT]], 200, { gap: 6, pre: (g) => { g.p[0].chain = 6; g.p[0].chainT = 230; } }) },
  { opp: 0, st: 3, pas: () => f([[0, 3, 1, w], [13, 3, 1, w], [25, 3, 1, e], [44, 3, 1, B.S1E]], 150, { gap: 0.3 }), s1: [f([[0, 3, 0, B.S1W], [12, 3, 0, w], [28, 3, 0, w]], 130, { gap: 0.3 }), f([[0, 3, 0, B.S1E], [16, 3, 0, w], [34, 3, 0, B.L | w]], 130, { gap: 2 })], s2: [f([[0, 3, 0, B.S2W | B.R], [3, 3, 1, e]], 100, { gap: 0.8 }), f([[0, 3, 0, B.S2E | B.R], [6, 3, 1, e]], 100, { gap: 1.4 })], s3: [f([[0, 3, 0, B.S3W], [34, 3, 0, w], [48, 3, 0, w], [61, 3, 0, e]], 240, { gap: 0.3 }), f([[0, 3, 0, B.S3E], [36, 3, 1, w], [49, 3, 1, w], [61, 3, 1, e]], 190, { gap: 0.3 })], u: f([[0, 40, 0, B.ULT | B.L], [7, 3, 1, w]], 220, { gap: 0.3, pre: (g) => { g.p[0].hp = 420; } }) },
  { opp: 1, st: 4, pas: () => f([...every(4, 58, [[0, 3, 0, e], [30, 20, 0, B.R]]), [0, 176, 1, 'away']], 270, { gap: 0.4 }), s1: [f([[0, 3, 0, B.S1W]], 140, { gap: 3 }), f([[0, 3, 0, B.S1E]], 150, { gap: 4 })], s2: [f([[0, 3, 0, B.S2W], ...every(4, 46, [[30, 3, 1, w]])], 230, { gap: 0.5 }), f([[0, 3, 0, B.S2E], ...every(4, 50, [[44, 3, 0, w]]), [30, 260, 1, 'away']], 270, { gap: 0.4 })], s3: [f([[0, 3, 0, B.S3W], [40, 90, 1, 'to']], 200, { gap: 8 }), f([[0, 3, 0, B.S3E], [40, 90, 1, 'to']], 200, { gap: 8 })], u: f([[0, 3, 0, B.ULT], [62, 36, 1, 'to'], [110, 40, 1, 'away'], [158, 30, 1, 'to']], 300, { gap: 6 }) },
];
export const BASIC = [['W', 'Đòn W', [[0, 3, 0, w]], 0.3], ['E', 'Đòn E', [[0, 3, 0, e]], 0.6], ['D', '↓ + E', [[0, 3, 0, B.D | e]], 0.3], ['J', 'Nhảy + E', [[0, 3, 0, B.U | B.R], [31, 3, 0, e]], 3], ['X', 'Lướt', [[0, 2, 0, B.DASH]], 5], ['T', 'Vật', [[6, 3, 0, B.R | e], [0, 9, 0, B.R]], 0.2]];

export class Demo {
  constructor(app, box) { this.app = app; this.box = box; this.on = 0; }
  mount() { const a = this.app; a.getScene(); this.box.prepend(a.cv); a.demoBox = this.box; a.sizeScene(); this.sc = a.scene; this.on = 1; }
  unmount() { const a = this.app; if (!this.on) return; this.on = 0; a.root.insertBefore(a.cv, a.root.firstChild); a.demoBox = null; a.demo = 0; }
  // k: 'pas', 0..2, 3 (chiêu cuối), { basic }, { combo }
  play(c, k, v = 0) { const D = DEMO[c]; let s; if (k === -1) s = D.pas(); else if (k === 3) s = D.u; else if (typeof k === 'number') s = D['s' + (k + 1)][v]; else if (k.combo !== undefined) s = combo(c, k.combo); else s = f(k.basic[2], 70, { gap: k.basic[3] }); this.c = c; this.s = s; this.D = D; this.hold = 0; this.again(1); this.app.demo = 1; }
  again(first) {
    const { c, s, D, sc } = this, g = newMatch({ c0: c, c1: D.opp, stage: D.st, live: 0, seed: 7 + (this.k = (this.k || 0) + 1), wins: 2, train: 1, skipIntro: 1, infEn: s.en || k3(s) ? 1 : 0, noCd: 1, regen: 0, noTime: 1 }); if (first) sc.load(c, D.opp, D.st); else sc.reset(); sc.hud.hide = 1;
    let n = 0; while (g.ph !== PH.FIGHT && n++ < 300) step(g, 0, 0); const gap = s.gap ?? 2, HB = 1200; let a, b; if (s.cell) { a = Math.round(8.5 * CELL); b = a + s.cell * CELL; } else { const mid = 12 * CELL, d = 2 * HB + gap * CELL; a = Math.round(mid - d / 2); b = Math.round(mid + d / 2); } g.p[0].x = a; g.p[1].x = b; if (s === D.u) g.p[0].en = EMAX; if (s.pre) s.pre(g); for (let i = 0; i < 24; i++) { step(g, 0, 0); sc.update(g, 1, g.ev, {}); } this.g = g; this.t = 0; this.acc = 0; this.wait = 0.25;
  }
  tick(dt) {
    if (!this.on || !this.g) return; const g = this.g, sc = this.sc; if (this.wait > 0) { this.wait -= dt; sc.update(g, dt * 60, [], {}); sc.paint(g); return; } this.acc += dt * 60 * (this.slow ? 0.35 : 1); const ev = []; let n = 0;
    while (this.acc >= 1 && n++ < 5) { this.acc -= 1; const I = [0, 0]; for (const [a, l, p, m] of this.s.in) if (this.t >= a && this.t < a + l) { const me = g.p[p], ot = g.p[1 - p], to = ot.x > me.x ? B.R : B.L; I[p] |= m === 'to' ? to : m === 'away' ? (to === B.R ? B.L : B.R) : m; } step(g, I[0], I[1]); this.t++; for (const q of g.ev) ev.push({ ...q }); }
    if (this.acc > 3) this.acc = 0; for (const q of ev) if (this.app.set.bookSnd !== 0) this.app.snd.event(g, q, -1); sc.update(g, dt * 60 * (this.slow ? 0.35 : 1), ev, {}); sc.paint(g); if (this.t > this.s.len && (g.p[0].st === S.IDLE || this.t > this.s.len + 200)) this.again(0);
  }
}
const k3 = (s) => DEMO.some((d) => d.u === s);
