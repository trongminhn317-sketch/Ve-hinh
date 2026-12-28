// Tiếng động của trận đấu. Nhiều âm lấy đúng tỉ số của định lý: quãng năm 3:2, quãng bốn 4:3, quãng √2 của Chiêu 3 Pythagoras…
import { EV, K, M, S } from '../core/const.js';
const PENT = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24], st = (n) => Math.pow(2, n / 12);
const R = (a, b) => a + Math.random() * (b - a);

export class Sfx {
  constructor(S0) { this.s = S0; this.last = {}; }
  // cùng một tiếng không lặp lại dày hơn gap giây
  ok(k, gap) { const t = this.s.c.currentTime; if (t - (this.last[k] ?? -9) < gap) return false; this.last[k] = t; return this.s.live < 70; }
  // ----- khối âm cơ bản -----
  thump(f0, f1, d, g, pan) { this.s.tone({ f: f0, f1, d: d * 1.5, g: g * 1.45, pan, sw: d * 0.8 }); }
  // cú nện có tiếng trầm rung dưới ngực, k: 0..1 độ nặng
  boomy(k, pan) { const s = this.s; s.tone({ f: 92 - 22 * k, f1: 31, d: 0.2 + 0.3 * k, g: 0.34 + 0.5 * k, pan: pan * 0.4 }); s.drum('kick', { g: 0.4 + 0.55 * k, rate: 0.95 - 0.25 * k, pan: pan * 0.4 }); if (k > 0.55) s.nz({ b: s.pink, f: 240, f1: 70, q: 0.5, d: 0.28 + 0.3 * k, g: 1.1 * k, pan: pan * 0.4 }); }
  slap(f, d, g, pan, q = 0.7) { this.s.nz({ f, f1: f * 0.5, q, d: d * 1.35, g: g * 1.9, pan }); }
  paper(g, d, pan, f = 2600, rate = 1) { this.s.nz({ b: this.s.paper, type: 'bandpass', f, q: 0.5, d, g: g * 2, pan, rate }); }
  tear(g, d, pan, f = 1800) { this.s.nz({ b: this.s.rip, type: 'bandpass', f, f1: f * 2.4, q: 0.6, d, g: g * 1.7, pan, a: 0.02 }); }
  whoosh(f0, f1, d, g, pan) { this.s.nz({ b: this.s.pink, f: f0, f1, q: 1.2, a: d * 0.35, d: d * 0.8, g: g * 2.6, pan }); }
  ping(f, g, pan, o = {}) { this.s.note('bell', f, { g, pan, rev: 0.25, ...o }); }
  harp(f, g, pan, o = {}) { this.s.note('lyre', f, { g, pan, rev: 0.3, ...o }); }
  arp(inst, fs, gap, g, pan, o = {}) { const t = this.s.c.currentTime; fs.forEach((f, i) => this.s.note(inst, f, { t: t + i * gap, g: g * (o.up ? 0.7 + (0.3 * i) / fs.length : 1), pan, rev: 0.3, ...o })); }

  // ----- giao diện -----
  ui(k) {
    const s = this.s; switch (k) {
      case 'move': if (this.ok('m', 0.035)) { s.drum('wood', { g: 0.22, rate: R(1.25, 1.4) }); } break;
      case 'ok': s.drum('tek', { g: 0.3, rate: 0.9 }); this.paper(0.26, 0.12); this.harp(392, 0.22); this.harp(587.3, 0.2, 0, { t: s.c.currentTime + 0.05 }); break;
      case 'pick': s.drum('dum', { g: 0.5, rate: 1.3 }); this.paper(0.4, 0.16); this.arp('lyre', [293.7, 440, 587.3], 0.045, 0.26); break;
      case 'back': this.paper(0.3, 0.14, 0, 1500); s.drum('wood', { g: 0.2, rate: 0.7 }); break;
      case 'page': this.whoosh(500, 2600, 0.26, 0.24); this.paper(0.34, 0.3, 0, 3200); break;
      case 'stamp': s.drum('dum', { g: 0.8 }); this.slap(700, 0.09, 0.4); this.paper(0.3, 0.12); break;
      case 'err': s.tone({ f: 170, f1: 120, type: 'square', lp: 700, d: 0.13, g: 0.16 }); break;
      case 'tick': s.drum('wood', { g: 0.16, rate: 1.7 }); break;
      case 'join': this.arp('bell', [440, 554.4, 659.3, 880], 0.07, 0.2); break;
      case 'pencil': if (this.ok('pc', 0.05)) s.nz({ b: s.pink, f: R(2400, 3600), q: 2.2, d: R(0.05, 0.12), g: 0.07 }); break;
      case 'drop': s.drum('dum', { g: 0.42, rate: R(0.95, 1.25) }); this.paper(0.22, 0.1); break;
      case 'win': this.fanfare(0); break;
      default: break;
    }
  }
  fanfare(ch, pan = 0) { const root = [293.7, 311.1, 329.6, 261.6, 349.2, 277.2][ch], s = this.s, t = s.c.currentTime; const q = [[0, 0], [4, 0.13], [7, 0.26], [12, 0.39], [7, 0.62], [12, 0.75]]; for (const [n, d] of q) { s.note('reed', root * st(n), { t: t + d, d: n === 12 && d > 0.7 ? 0.9 : 0.12, g: 0.16, pan, rev: 0.3, r: 0.2 }); s.note('lyre', root * st(n) * 2, { t: t + d, g: 0.2, pan, rev: 0.3 }); } s.drum('crash', { t: t + 0.75, g: 0.3, rev: 0.2 }); s.drum('dum', { t, g: 0.6 }); s.drum('dum', { t: t + 0.39, g: 0.6 }); s.drum('dum', { t: t + 0.75, g: 0.8, rate: 0.8 }); }

  // ----- sự kiện trong trận: g trạng thái, e sự kiện, x: vị trí trái phải -1..1 -----
  event(g, e, pan) {
    const s = this.s, P = pan * 0.7, p = e.p, now = s.c.currentTime; switch (e.t) {
      case EV.HIT: {
        const d = e.c, cls = e.d, v = g.p[p]; if (cls === 4) { if (this.ok('tk', 0.03)) { s.drum('tek', { g: 0.3, pan: P, rate: 1.1 + (v.cbHits % 9) * 0.05 }); this.slap(1500, 0.04, 0.2, P); } break; } if (cls === 8) { this.ping(880, 0.2, P); this.slap(900, 0.06, 0.25, P); break; }
        const k = Math.min(1, d / 90); this.thump(150 + 60 * k, 44, 0.1 + 0.12 * k, 0.5 + 0.35 * k, P); this.slap(cls >= 1 ? 850 : 1700, 0.05 + 0.07 * k, 0.42 + 0.2 * k, P); this.paper(0.2 + 0.3 * k, 0.08 + 0.16 * k, P, 2000 + 900 * (1 - k)); if (d >= 40) { s.drum('snare', { g: 0.22 + 0.26 * k, pan: P, rate: 0.8 }); this.boomy(cls === 2 ? 1 : Math.min(0.9, (d - 25) / 75), P); } if (d >= 75 || cls === 2) this.tear(0.24, 0.24, P); if (cls === 2) s.drum('crash', { g: 0.34, rate: 0.8, pan: P });
        if (v.cbN >= 2) this.harp(392 * st(PENT[Math.min(PENT.length - 1, v.cbN - 2)]), 0.2, P); break; // combo dài thì tiếng đàn leo dần
      }
      case EV.BLOCK: if (this.ok('bk' + p, 0.03)) { this.thump(230, 110, 0.09, 0.42, P); s.drum('wood', { g: 0.5, pan: P, rate: R(0.5, 0.56) }); s.nz({ b: s.pink, f: 520, q: 0.8, d: 0.12, g: 0.9, pan: P }); if (e.d > 0) this.thump(130, 60, 0.16, 0.4, P); } break;
      case EV.WHOOSH: if (e.a === 20) { this.whoosh(700, 2000, 0.08, 0.16, P); break; } if (e.a === M.E || e.a === M.JE) this.whoosh(360, 1300, 0.2, 0.32, P); else if (e.a === M.D) this.whoosh(420, 2400, 0.2, 0.28, P); else if (e.a === M.T) this.whoosh(300, 700, 0.12, 0.2, P); else this.whoosh(800, 2300, 0.1, 0.22, P); break;
      case EV.CAST: this.cast(g, g.p[p].ch, e.a, e.b, P); break;
      case EV.SUPER: { s.nz({ f: 200, f1: 5200, q: 0.7, a: 0.5, d: 0.12, g: 0.34 }); s.tone({ f: 55, f1: 110, d: 0.6, a: 0.3, g: 0.4 }); s.drum('crash', { g: 0.4, rev: 0.3 }); s.drum('school', { g: 0.75, rate: 0.75, rev: 0.3 }); const c = g.p[p].ch, root = [146.8, 155.6, 164.8, 130.8, 174.6, 138.6][c]; this.arp(c === 3 ? 'reed' : 'bell', [root, root * st(7), root * 2, root * 2 * st(4), root * 2 * st(7), root * 4], 0.06, 0.24, 0, c === 3 ? { d: 0.2 } : {}); break; }
      case EV.LAUNCH: this.whoosh(300, 2600, 0.3, 0.3, P); s.tone({ f: 220, f1: 700, d: 0.22, g: 0.12, pan: P, type: 'triangle' }); break;
      case EV.LAND: this.thump(110, 50, 0.08, 0.3, P); this.paper(0.12, 0.07, P, 1400); break;
      case EV.JUMP: this.whoosh(500, 1500, 0.14, 0.14, P); break;
      case EV.DASH: { const c = g.p[p].ch; this.whoosh(e.a ? 500 : 1500, e.a ? 2100 : 600, 0.17, 0.24, P); if (c === 4 && e.a === 1) { s.drum('wood', { g: 0.3, rate: 0.6, pan: P }); this.paper(0.24, 0.14, P, 1000); } else if (c === 3 && e.a === 1) s.drum('dum', { g: 0.3, rate: 0.7, pan: P }); else if (c === 1) s.tone({ f: 420, f1: 840, d: 0.16, g: 0.06, pan: P }); else if (c === 5) this.paper(0.2, 0.18, P, 2200); break; }
      case EV.PARRY: if (e.a === 0) { this.arp('bell', [440, 440 * Math.SQRT2, 880], 0.05, 0.4, P); this.whoosh(3000, 700, 0.24, 0.24, P); } else { const f = e.b === 0 ? [660, 990, 1320] : e.b === 1 ? [520, 735] : [240, 252]; this.arp('bell', f, 0.03, 0.42, P); if (e.b < 2) s.drum('crash', { g: 0.24, rate: 1.5, pan: P }); } s.drum('snare', { g: 0.25, rate: 1.5, pan: P }); break;
      case EV.SHIELD: if (e.b === 0) this.arp('bell', [523, 659, 784, 1046], 0.035, 0.2, P); else { this.ping(500 + e.a * 130, 0.34, P); s.drum('wood', { g: 0.3, rate: 1.3, pan: P }); } break;
      case EV.SHIELDPOP: this.arp('bell', [1568, 1318, 1046, 784, 622], 0.022, 0.22, P); this.tear(0.36, 0.3, P); if (e.a === 1) { this.thump(120, 40, 0.3, 0.6, P); } break;
      case EV.PHASE: s.tone({ f: 900, f1: 1500, d: 0.09, g: 0.12, pan: P }); s.tone({ f: 700, f1: 300, d: 0.12, g: 0.08, pan: P, type: 'triangle' }); break;
      case EV.GRABBED: s.drum('dum', { g: 0.5, rate: 0.8, pan: P }); this.paper(0.4, 0.2, P, 1200); if (e.a === 1) s.note('gong', 98, { g: 0.55, rev: 0.4 }); break;
      case EV.TECH: s.drum('snare', { g: 0.4, rate: 1.3, pan: P }); this.ping(784, 0.3, P); this.ping(1175, 0.2, P); break;
      case EV.THROWDMG: this.thump(120, 38, 0.24, 0.7, P); this.slap(500, 0.12, 0.5, P); this.paper(0.5, 0.26, P, 1500); break;
      case EV.BURST: s.nz({ f: 300, f1: 6000, q: 0.5, a: 0.02, d: 0.4, g: 0.6 }); s.drum('kick', { g: 1 }); s.drum('crash', { g: 0.5 }); this.arp('bell', [392, 587, 784, 1175], 0.035, 0.3, P); break;
      case EV.KO: if (!e.a) { s.drum('kick', { g: 1, rate: 0.7 }); s.drum('school', { g: 1, rate: 0.62, rev: 0.6 }); this.tear(0.7, 0.8, 0, 1200); s.drum('crash', { g: 0.6, rev: 0.5 }); s.tone({ f: 200, f1: 32, d: 0.9, g: 0.6 }); s.note('gong', 73.4, { t: now + 0.12, g: 0.5, rev: 0.5 }); } break;
      case EV.TIMEUP: [0, 0.32, 0.64].forEach((d) => s.drum('school', { t: now + d, g: 0.85, rev: 0.4 })); break;
      case EV.ROUND: this.ui('page'); s.drum('school', { t: now + 0.25, g: 0.5, rev: 0.3 }); break;
      case EV.FIGHT: s.drum('kick', { g: 1 }); s.drum('school', { g: 0.9, rate: 1.1, rev: 0.4 }); s.drum('crash', { g: 0.45 }); for (const f of [196, 294, 392]) s.note('reed', f, { g: 0.12, d: 0.28, rev: 0.4, r: 0.2 }); break;
      case EV.MATCH: if (p >= 0) this.fanfare(g.p[p].ch); else this.arp('reed', [294, 370, 440], 0.12, 0.14, 0, { d: 0.5 }); break;
      case EV.SPAWN: this.spawn(g, e, P); break;
      case EV.BOOM: this.boom(e, P); break;
      case EV.MARK: if (e.a === 9) { this.arp('lyre', [587, 740, 880], 0.03, 0.3, P); } else if (e.a === 3) { this.harp(587 * (e.b / Math.max(1, e.c)), 0.3, P); } else if (e.a === 5) { s.tone({ f: 600, f1: 300, d: 0.14, g: 0.16, pan: P, type: 'triangle' }); s.tone({ t: now + 0.13, f: 300, f1: 600, d: 0.14, g: 0.16, pan: P, type: 'triangle' }); } else if (e.a === 7) this.arp('bell', [1046, 988, 1046, 988, 1046], 0.07, 0.12, P); else if (e.a === 11) s.drum('dum', { g: 0.5, rate: 0.9 + e.b * 0.05, pan: P }); break;
      case EV.DIGIT: { const f = [523.3, 659.3, 784, 987.8][e.a & 3]; this.ping(f, 0.28, P); if (e.b) this.arp('bell', [523, 659, 784, 988, 1046], 0.05, 0.24, P); break; }
      case EV.CHAIN: if (e.b === 0) this.ping(392 * st(PENT[Math.min(10, e.a)]), 0.16, P); else if (e.a === 3) this.arp('bell', [784, 1046, 1318], 0.05, 0.2, P); break;
      case EV.HEAL: if (this.ok('hl', 0.12)) this.arp('flute', [523, 659, 784, 1046], 0.07, 0.12, P, { d: 0.12 }); break;
      case EV.LINK: this.arp('str', e.b >= 1 ? [330, 415, 494] : [330, 392, 494], 0.05, 0.16, P, { d: 0.25 }); break;
      case EV.ORB: if (e.b === 1) { s.nz({ f: 200, f1: 3000, q: 0.5, d: 0.3, g: 0.5, pan: P }); this.thump(160, 36, 0.4, 0.8, P); this.tear(0.4, 0.3, P); } else if (e.b === 2) s.tone({ f: 130, f1: 260, d: 0.4, a: 0.05, g: 0.16, pan: P, type: 'triangle' }); else if (this.ok('ob', 0.06)) s.tone({ f: 160 + Math.min(500, e.a * 1.6), f1: 220 + Math.min(700, e.a * 2), d: 0.12, g: 0.16, pan: P, type: 'triangle' }); break;
      case EV.SPLIT: this.tear(0.3, 0.14, P, 2600); if (e.b === 0) this.thump(140, 70, 0.08, 0.3, P); break;
      case EV.FLICK: { const h = e.a & 1; s.tone({ f: h ? 660 : 990, d: 0.05, g: 0.12, pan: P, type: 'square', lp: 2200 }); if (e.a === 2) this.arp('bell', [990, 1320], 0.05, 0.26, P); break; }
      case EV.BEAT: if (g.p[p].ch === 1) { s.drum('wood', { g: 0.5, rate: 0.8 + (e.a > 1 ? (e.a - 2) * 0.07 : 0), pan: P }); this.harp(294 * st(PENT[Math.min(10, Math.max(0, e.a - 1))]), 0.3, P); } else { s.note('gong', 196 * st([0, 2, 4, 5, 7][Math.max(0, e.a - 1) % 5]), { g: 0.4, pan: P, rev: 0.4 }); if (e.c) { s.drum('school', { g: 0.5 }); const t = s.c.currentTime + 0.08; s.drum('wood', { t, g: 0.9, rate: 0.5, pan: P }); s.drum('kick', { t, g: 0.7 }); this.ping(196, 0.2, P); } } break;
      case EV.FER: this.fermat(e, P); break;
      case EV.STAGE: this.stage(e, P); break;
      case EV.ENERGY: this.arp('lyre', [440, 660, 880], 0.05, 0.3, P); break;
      case EV.NOPE: if (this.ok('no', 0.15)) this.ui('err'); break;
      case EV.ARMOR: s.drum('dum', { g: 0.6, rate: 1.2, pan: P }); this.ping(330, 0.24, P); break;
      case EV.NOMUL: this.ping(440 * Math.SQRT2, 0.14, P); break;
      case EV.CLAMP: this.slap(420, 0.07, 0.24, P); this.ping(262, 0.16, P); break;
      case EV.COMBOEND: if (e.a >= 5) { s.drum('dum', { t: now + 0.04, g: 0.6 }); this.paper(0.3, 0.12, P); } break;
      case EV.DOWN: this.thump(100, 40, 0.16, 0.5, P); this.boomy(0.35, P); this.paper(0.34, 0.2, P, 1300); break;
      case EV.BIGHIT: s.drum('kick', { g: 0.7 }); break;
      case EV.PREWARN: this.ui('tick'); break;
      default: break;
    }
  }
  cast(g, ch, mv, v, P) {
    const s = this.s, k = mv - M.S1, id = ch * 3 + k; if (mv === M.U) { if (ch === 3) { s.nz({ f: 180, f1: 3000, q: 1, a: 0.32, d: 0.1, g: 0.34, pan: P }); s.tone({ f: 131, f1: 262, d: 0.4, a: 0.05, g: 0.24, pan: P, type: 'triangle' }); s.tone({ f: 98, f1: 262, d: 0.4, a: 0.05, g: 0.2, pan: P, type: 'triangle' }); s.drum('school', { g: 0.6, rate: 0.8 }); } return; } switch (id) {   // Cauchy: hai nốt khác nhau trượt về cùng một cao độ
      case 0: this.arp('lyre', v ? [500, 1000] : [300, 400, 500], v ? 0.03 : 0.07, 0.3, P); this.whoosh(500, 2600, 0.24, 0.3, P); break;                    // 3, 4, 5
      case 1: this.harp(220, 0.4, P); this.harp(v ? 220 * 4 / 3 : 330, 0.42, P, { t: s.c.currentTime + 0.06 }); break;                                        // quãng năm hoặc quãng bốn
      case 2: s.note('bell', 311.1, { g: 0.2, pan: P, rev: 0.4 }); s.note('bell', 311.1 * Math.SQRT2, { g: 0.2, pan: P, rev: 0.4 }); break;                     // hai âm cách nhau đúng √2
      case 3: s.tone({ f: 330, f1: v ? 660 : 495, d: 0.3, a: 0.05, g: 0.16, pan: P, type: 'triangle' }); this.whoosh(700, 1900, 0.3, 0.2, P); break;
      case 4: this.ping(330, 0.2, P); break;
      case 5: this.arp('bell', v ? [392, 523, 659, 784, 988, 1175] : [523, 659, 784, 1046], 0.05, 0.13, P); break;
      case 6: this.arp('bell', [262, 262 * st(v ? 6 : 4), 262 * st(v ? 12 : 8), 262 * st(v ? 18 : 12)], 0.06, 0.2, P); break;                                  // các bậc cách đều nhau 4 hoặc 6 nửa cung
      case 7: s.nz({ b: s.pink, f: 2600, f1: 3800, q: 3, a: 0.05, d: v ? 0.42 : 0.2, g: 0.2, pan: P }); break;
      case 8: this.arp('str', [220, 330], 0.1, 0.2, P, { d: 0.3 }); break;
      case 9: this.whoosh(300, 900, 0.12, 0.3, P); break;
      case 10: s.tone({ f: 1100, f1: 1400, d: 0.16, g: 0.08, pan: P }); s.nz({ f: 3800, q: 4, d: 0.12, g: 0.1, pan: P }); break;
      case 11: if (v) this.tear(0.26, 0.2, P); else s.tone({ f: 110, f1: 220, d: 0.34, a: 0.06, g: 0.22, pan: P, type: 'triangle' }); break;
      case 12: s.drum('wood', { g: 0.4, rate: 0.6, pan: P }); this.flap(P); break;
      case 13: for (let i = 0; i < 5; i++) s.tone({ t: s.c.currentTime + i * 0.05, f: i & 1 ? 660 : 990, d: 0.035, g: 0.11, pan: P, type: 'square', lp: 2400 }); break;
      case 14: this.arp('lyre', v ? [330, 370, 415] : [294, 330, 392], 0.06, 0.2, P); break;
      case 15: this.arp('lyre', (v ? [294, 330, 370, 440, 494, 587, 294] : [294, 370, 440, 587, 294]), 0.045, 0.24, P); this.whoosh(900, 2600, 0.2, 0.3, P); break;   // p nốt, nốt cuối trở về đúng nốt đầu: aᵖ ≡ a
      case 16: s.tone({ f: 880, f1: v ? 1760 : 1320, d: 0.3, a: 0.12, g: 0.1, pan: P }); s.nz({ f: 2600, f1: 5200, q: 3, a: 0.18, d: 0.1, g: 0.12, pan: P }); break;
      case 17: this.arp('bell', [1046, 523, 261.6, 130.8], 0.05, 0.2, P); break;                                                                                         // mỗi nốt bằng nửa nốt trước
      default: break;
    }
  }
  // tiếng riêng của Fermat
  fermat(e, P) {
    const s = this.s, now = s.c.currentTime; switch (e.a) {
      case 0: this.ping(1175, 0.16, P); s.tone({ f: 587, f1: 587, d: 0.3, a: 0.05, g: 0.08, pan: P }); break;
      case 1: this.whoosh(2400, 700, 0.18, 0.3, P); this.ping(587, 0.16, P); break;
      case 2: s.drum('wood', { g: 0.5, rate: 1.2, pan: P }); this.arp('lyre', [587, 880], 0.05, 0.3, P); break;
      case 3: s.drum('tek', { g: 0.3, rate: 1.7, pan: P }); this.ping(1760, 0.12, P); break;
      case 4: this.ui('stamp'); this.boomy(0.6, P); this.paper(0.5, 0.3, P); break;
      case 5: this.paper(0.24, 0.12, P); this.ping(440 * st(PENT[Math.min(10, e.b * 2)]), 0.24, P); break;
      case 6: this.boomy(1, 0); s.nz({ f: 260, f1: 6200, q: 0.5, a: 0.02, d: 0.5, g: 0.6 }); s.drum('crash', { g: 0.6, rev: 0.4 }); s.drum('school', { g: 0.8, rate: 0.7, rev: 0.5 }); this.tear(0.6, 0.5, 0, 1300); this.arp('bell', [277.2, 415.3, 554.4, 830.6, 1108.7], 0.05, 0.3, 0); s.note('gong', 69.3, { t: now + 0.05, g: 0.6, rev: 0.5 }); break;
      case 7: s.tone({ f: 700, f1: 175, d: 0.22, g: 0.12, pan: P, type: 'triangle' }); break;
      case 8: s.tone({ f: 150, f1: 620, d: 0.16, g: 0.2, pan: P, type: 'triangle' }); this.whoosh(300, 2000, 0.18, 0.4, P); break;
      case 9: s.drum('wood', { g: 0.24, rate: 1.5, pan: P }); this.paper(0.14, 0.1, P); break;
      default: break;
    }
  }
  flap(P, n = 7) { const t = this.s.c.currentTime; for (let i = 0; i < n; i++) this.s.nz({ t: t + i * 0.055, b: this.s.pink, f: 900 + i * 60, f1: 500, q: 1.1, a: 0.012, d: 0.04, g: 0.3 * (1 - i / (n + 3)), pan: P }); }
  spawn(g, e, P) {
    const s = this.s; switch (e.a) {
      case K.OGH: this.ping(440, 0.28, P); s.nz({ b: s.pink, f: 2000, f1: 4200, q: 3, a: 0.02, d: 0.5, g: 0.08, pan: P }); break; case K.COL: for (let i = 0; i < 3; i++) s.drum('wood', { t: s.c.currentTime + i * 0.05, g: 0.2, rate: 1.1 + i * 0.12, pan: P }); break;
      case K.PIG: this.flap(P, 9); break; case K.POLY: this.ping(587, 0.14, P); break; case K.MINE: if (this.ok('mi', 0.05)) this.paper(0.18, 0.08, P); break; case K.SQ: s.drum('dum', { g: 0.5, rate: 0.7, pan: P }); this.whoosh(200, 700, 0.3, 0.3, P); break; case K.TRI: this.arp('bell', [523, 659, 784], 0.03, 0.2, P); break; case K.QUILL: this.whoosh(700, 3000, 0.22, 0.3, P); break; case K.RAY: s.tone({ f: 2400, f1: 300, d: 0.24, g: 0.2, pan: P, type: 'sawtooth', lp: 3200 }); s.nz({ f: 5200, f1: 900, q: 0.8, d: 0.22, g: 0.34, pan: P }); this.ping(e.b ? 1760 : 1320, 0.26, P); if (e.b) this.ping(1760, 0.24, P, { t: s.c.currentTime + 0.06 }); this.boomy(0.35, P); break; case K.PAGE: this.tear(0.34, 0.24, P, 1500); this.whoosh(300, 1800, 0.3, 0.44, P); this.paper(0.4, 0.3, P); break; default: break;
    }
  }
  boom(e, P) {
    const s = this.s, a = e.a; switch (a) {
      case 5: s.drum('school', { g: 0.8, rate: 0.8 }); this.whoosh(150, 900, 0.5, 0.5, P); break; case 6: this.boomy(0.8, P); this.thump(200, 40, 0.34, 0.75, P); this.ping(1320, 0.34, P); this.ping(440, 0.3, P); this.tear(0.24, 0.24, P); break;
      case 7: this.boomy(0.5, P); this.thump(130, 50, 0.24, 0.6, P); s.nz({ f: 400, f1: 2600, q: 0.7, a: 0.02, d: 0.26, g: 0.4, pan: P }); this.paper(0.4, 0.2, P); break; case 9: for (let i = 0; i < 4; i++) s.drum('tek', { t: s.c.currentTime + i * 0.03, g: 0.34, rate: R(0.7, 1), pan: P }); this.paper(0.34, 0.2, P); break;
      case 11: this.boomy(0.6, P); this.thump(170, 45, 0.26, 0.7, P); this.tear(0.36, 0.2, P); break; case 12: this.boomy(1, P); this.thump(150, 36, 0.4, 0.85, P); s.note('gong', 130.8, { g: 0.4, pan: P }); this.tear(0.36, 0.3, P); break;
      case 15: this.thump(190, 40, 0.3, 0.6, P); s.nz({ f: 2400, f1: 300, q: 0.6, d: 0.3, g: 0.4, pan: P }); break; case 30: this.boomy(1, 0); s.note('gong', 65.4, { g: 0.8, rev: 0.5 }); this.thump(140, 30, 0.6, 0.9); s.drum('crash', { g: 0.5 }); break; default: this.thump(150, 45, 0.24, 0.5, P); break;
    }
  }
  stage(e, P) {
    const s = this.s, t = s.c.currentTime; switch (e.p) {
      case 0: if (e.a === 0) this.harp(110, 0.4); else this.arp('lyre', [110, 220, 330, 440, 550, 660], 0.045, 0.34, 0); break;
      case 1: if (e.a === 0) s.nz({ b: s.pink, f: 300, f1: 900, q: 0.6, a: 0.7, d: 0.5, g: 0.3 }); else if (e.a === 1) s.nz({ b: s.pink, f: 700, f1: 420, q: 0.5, a: 0.3, hold: 1.4, d: 0.8, g: 0.4 }); break;
      case 2: this.arp('bell', [1568, 1175, 988, 784], 0.07, 0.16, 0); break;
      case 3: s.nz({ b: s.rip, f: 260, q: 0.8, a: 0.1, hold: 0.5, d: 0.5, g: 0.7 }); s.drum('school', { g: 0.5, rate: 0.7 }); break;
      case 4: if (e.a === 0) this.paper(0.3, 0.3, 0); else if (e.a === 1) { s.drum('wood', { g: 0.34, rate: 0.7, pan: P }); this.paper(0.24, 0.12, P); } else this.arp('bell', [659, 784, 988, 1318], 0.06, 0.24, P); break;
      default: break;
    } void t;
  }
}
void S;
