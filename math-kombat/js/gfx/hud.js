// Bảng thông tin trong trận: thanh máu, đồng hồ, năng lượng, hồi chiêu, dấu nội tại, đếm combo, tên chiêu kèm công thức.
import { COL } from './gl.js';
import { ez, cl, lerp, R, shade, tint, polyPts } from './fx.js';
import { S, M, PH, EV, EMAX, NC } from '../core/const.js';
import { CH, SV } from '../core/data.js';
import { INFO } from '../data/info.js';
import { CAP } from './impact.js';
import { TOP } from './rig.js';

const WH = 0xffffff, INK = 0x22252b, GOLD = 0xe8a92a;
const RANK = [[3, 'Bổ đề'], [5, 'Mệnh đề'], [7, 'Định lý'], [9, 'Định lý lớn'], [12, 'Kiệt tác']];
const rank = (n) => { let r = ''; for (const [k, s] of RANK) if (n >= k) r = s; return r; };
const fmtPow = [['Quãng tám', '1/2'], ['Quãng năm', '1/3'], ['Quãng năm', '2/3'], ['', '1/4'], ['Quãng bốn', '3/4']]; void fmtPow;

export class Hud {
  constructor(sc) { this.sc = sc; this.names = null; this.you = -1; this.keys = null; this.hide = 0; this.study = 0; this.under = 0; this.reset(); }
  reset() { this.lag = [-1, -1]; this.wait = [0, 0]; this.fall = []; this.cap = [null, null]; this.combo = [null, null]; this.shk = [0, 0]; this.nope = [0, 0]; this.nopeK = [0, 0]; this.note = null; this.enF = [0, 0]; this.enV = [-1, -1]; this.t = 0; this.tick = 0; this.cdF = [[0, 0, 0], [0, 0, 0]]; this.cdP = [[0, 0, 0], [0, 0, 0]]; this.passF = [0, 0]; }
  say(s, sub, life = 170) { this.note = { s, sub, t: 0, life }; }
  event(g, e) {
    const p = e.p; switch (e.t) {
      case EV.CAST: case EV.SUPER: { const k = e.t === EV.SUPER ? 3 : e.a - M.S1; if (e.t === EV.SUPER && g.p[p].ch === 3) break; if (k < 0 || k > 3 || (e.t === EV.CAST && e.a === M.U && g.p[p].ch !== 3)) break; const I = INFO[g.p[p].ch].mv[k], v = k === 3 ? null : (e.b ? I.e : I.w); const fk = (CAP[g.p[p].ch][M.S1 + k] || [])[e.b] || I.c; this.cap[p] = { n: I.n, v: v && v[0] && fk !== 'ap1' && fk !== 'ap3' ? v[0] : '', f: fk, t: 0, k }; break; }
      case EV.HIT: if (e.d !== 8) { this.wait[p] = 26; this.shk[p] = Math.max(this.shk[p], Math.min(12, 2 + e.c * 0.09)); } break;
      case EV.NOPE: this.nope[p] = 16; this.nopeK[p] = e.a; break;
      case EV.COMBOEND: { const c = this.combo[1 - p]; if (c) { c.end = 1; c.t = 0; c.n = Math.max(c.n, e.a); c.d = Math.max(c.d, e.b); } break; }
      case EV.DIGIT: case EV.CHAIN: this.passF[p] = 14; break;
      case EV.ENERGY: this.enF[p] = 20; break;
      case EV.STAGE: this.stageNote(g, e); break;
      case EV.ROUND: this.lag = [-1, -1]; this.fall.length = 0; this.combo = [null, null]; this.note = null; break;
      default: break;
    }
  }
  stageNote(g, e) {
    const s = e.p; if (s === 0 && e.a === 0) this.say('Dây đàn sắp rung!', 'Đứng ở 1/2, 1/3, 2/3, 1/4, 3/4 dây để lấy năng lượng'); else if (s === 1 && e.a === 0) this.say(e.b > 0 ? 'Nước sắp dâng sang phải →' : '← Nước sắp dâng sang trái', 'Nhảy lên thì không bị cuốn'); else if (s === 2 && e.a === 0) this.say('Sao băng!', e.b ? 'Rơi vào các ô 1, 3, 6, 10, 15, 21' : 'Rơi vào các ô 24, 22, 19, 15, 10, 4'); else if (s === 3) { const w = ['2', '2 + 1 = 3', '2 + 1 + 1/2 = 3,5', '2 + 1 + 1/2 + 1/4 = 3,75'][e.a - 1]; this.say('Tường tiến vào ' + w + ' ô', 'Chuỗi hội tụ: không bao giờ quá 4 ô'); } else if (s === 4 && e.a === 0) this.say('Năm lá thư, bốn ngăn', 'Ngăn nào có hai thư trước thì hiện quà'); else if (s === 4 && e.a === 2) this.say('Ngăn có hai thư: quà!', `Ai tới trước được hồi ${SV.giftHp} máu`, 110);
  }
  update(g, dt) {
    this.t += dt; const sc = this.sc;
    for (let i = 0; i < 2; i++) {
      const p = g.p[i], mx = CH[p.ch].hp; if (this.lag[i] < 0) this.lag[i] = p.hp; if (p.hp > this.lag[i]) this.lag[i] = p.hp; const st = p.st, inC = st === S.HSTUN || st === S.AIRHIT || st === S.HOLD || st === S.THROWN; if (inC && p.hp > 0) this.wait[i] = Math.max(this.wait[i], 14); if (this.wait[i] > 0) this.wait[i] -= dt; else if (this.lag[i] > p.hp + 0.5) { const n = Math.max(1, Math.min(6, Math.round((this.lag[i] - p.hp) / mx * 12))); for (let k = 0; k < n; k++) this.fall.push({ i, a: lerp(p.hp, this.lag[i], k / n) / mx, b: lerp(p.hp, this.lag[i], (k + 1) / n) / mx, t: -k * 1.4, vx: R(-0.7, 0.7), vr: R(-0.05, 0.05) }); this.lag[i] = p.hp; }
      this.shk[i] *= Math.pow(0.82, dt); if (this.nope[i] > 0) this.nope[i] -= dt; if (this.enF[i] > 0) this.enF[i] -= dt; if (this.passF[i] > 0) this.passF[i] -= dt; if (this.enV[i] < 0) this.enV[i] = p.en; const was = this.enV[i]; this.enV[i] += (p.en - this.enV[i]) * (1 - Math.pow(0.8, dt)); if (was < EMAX - 10 && this.enV[i] >= EMAX - 10) this.enF[i] = 30;
      const cd = [p.cd1, p.cd2, p.cd3]; for (let k = 0; k < 3; k++) { if (this.cdP[i][k] > 0 && cd[k] === 0) this.cdF[i][k] = 14; this.cdP[i][k] = cd[k]; if (this.cdF[i][k] > 0) this.cdF[i][k] -= dt; }
      if (this.cap[i] && (this.cap[i].t += dt) > 82) this.cap[i] = null;
      // combo do người i đang đánh
      const v = g.p[1 - i]; let c = this.combo[i]; if (v.cbN >= 2) { if (!c || c.end) c = this.combo[i] = { n: 0, d: 0, h: 0, t: 0, pop: 0, end: 0 }; if (v.cbHits > c.h) { c.pop = 6; c.h = v.cbHits; } if (v.cbN > c.n) { c.n = v.cbN; c.pop = 9; } c.d = v.cbTot; c.t = 0; } if (c) { if (c.pop > 0) c.pop -= dt; c.t += dt; if (c.t > (c.end ? 58 : 90)) this.combo[i] = null; }
    }
    for (let k = this.fall.length - 1; k >= 0; k--) { const f = this.fall[k]; f.t += dt; if (f.t > 42) this.fall.splice(k, 1); } if (this.note && (this.note.t += dt) > this.note.life) this.note = null; void sc;
  }
  // khung chung của hai bên: trả về hàm đổi tọa độ (0 = mép ngoài)
  lay() { const G = this.sc.g, s = this.sc.safe, ph = this.sc.opt.phone, z = ph ? 1.2 : 1, w = G.vw / z, L = Math.max(16, s.l) / z, Rr = Math.max(16, s.r) / z, hw = Math.min(480, w / 2 - (ph ? 126 : 150) - Math.max(L, Rr)); return { w, ph, hw, z, top: (ph ? 12 : 20) + s.t / z, X: (i, u) => (i ? w - Rr - u : L + u), b: (G.vh - Math.max(14, s.b)) / z }; }
  draw(G, g) {
    if (this.hide || !this.sc.pal) return; const Z = this.lay(), sc = this.sc; G.screen(); G.cs = Z.z;
    for (let i = 0; i < 2; i++) { this.bar(G, g, i, Z); this.energy(G, g, i, Z); this.caption(G, i, Z); this.count(G, g, i, Z); } this.clock(G, g, Z); this.pieces(G, Z); if (this.note) this.noteDraw(G, Z);
    if (this.you >= 0 && (g.ph === PH.INTRO || (g.ph === PH.FIGHT && g.pt < 100))) this.mark(G, g, Z);
  }
  // mũi tên "BẠN" trên đầu mình lúc vào hiệp, đợi giới thiệu tên xong mới hiện. Có thẻ số nguyên tố trên đầu thì nhường chỗ, hết chỗ dưới bảng thông tin thì ẩn, ra tới mép màn hình cũng mờ đi
  mark(G, g, Z) {
    const sc = this.sc, f = sc.fig[this.you], P = sc.pal[this.you]; sc.world(); const ch = g.p[this.you].ch, card = ch !== 2 && g.p[1 - this.you].ch === 2 ? 40 : 0, p = G.toScreen(f.x, -f.y - TOP[ch] - card), x = p[0], y0 = Math.max((Z.top + (Z.ph ? 92 : 66)) * Z.z, this.under) + 16; G.screen(); const a = cl((p[1] - y0 + 46) / 16) * cl(Math.min(x, G.vw - x) / 60) * (g.ph === PH.INTRO && g.round === 1 ? cl((g.pt - 92) / 14) : 1); if (a <= 0) return;
    const y = Math.max(p[1], y0) + 5 * Math.sin(this.t * 0.16); G.tri(x - 13, y + 14, x + 13, y + 14, x, y + 32, COL(WH, a)); G.tri(x - 9, y + 15, x + 9, y + 15, x, y + 27, COL(P.m, a)); sc.txt('BẠN', sc.st('b', 50, '#ffffff', '#22252b', 6), x, y, 26, { a });
  }
  paper(G, x, y, w, h, c, a = 1, r = 5) { G.box(x + 3, y + 5, w, h, COL(0x12141c, 0.28 * a), r); G.box(x - 2.5, y - 2.5, w + 5, h + 5, COL(WH, a), r + 2); G.box(x, y, w, h, COL(c, a), r); }
  bar(G, g, i, Z) {
    const sc = this.sc, p = g.p[i], P = sc.pal[i], mx = CH[p.ch].hp, H = 28, sh = this.shk[i], dx = Math.sin(this.t * 2.7) * sh, dy = Math.cos(this.t * 3.4) * sh * 0.7, y = Z.top + 8 + dy, d = i ? -1 : 1, x0 = Z.X(i, 74) + dx, x1 = x0 + d * Z.hw, bx = Math.min(x0, x1), low = p.hp / mx <= 0.25 && p.hp > 0;
    this.paper(G, bx, y, Z.hw, H, 0x2b2e38, 1, 5); const at = (f) => x1 - d * f * (Z.hw - 6) - d * 3, seg = (a, b, c, al = 1) => { const u = at(a), v = at(b); if (Math.abs(u - v) > 0.4) G.box(Math.min(u, v), y + 3, Math.abs(u - v), H - 6, COL(c, al), 2); };
    const f = p.hp / mx, lg = Math.max(f, this.lag[i] / mx); seg(f, lg, tint(P.l, 0.35)); const pend = p.pD0 + p.pD1 + p.pD2 + p.pD3; const col = low ? tint(0xd8322a, 0.25 + 0.25 * Math.sin(this.t * 0.22)) : P.m; seg(0, f, col); if (f > 0) { const u = at(0), v = at(f); G.box(Math.min(u, v), y + 3, Math.abs(u - v), 7, COL(WH, 0.24), 2); G.box(Math.min(u, v), y + H - 9, Math.abs(u - v), 6, COL(0x000000, 0.12), 2); }
    if (pend > 0) { const q = Math.min(p.hp, pend) / mx; seg(f - q, f, 0xffffff, 0.35 + 0.2 * Math.sin(this.t * 0.3)); }
    for (let k = 1; k < 10; k++) { const u = at(k / 10); G.box(u - 0.8, y + 3, 1.6, k === 5 ? H - 6 : 9, COL(k / 10 < f ? WH : 0xffffff, k / 10 < f ? 0.65 : 0.22)); } if (low) { G.rect((x0 + x1) / 2, y + H / 2, Z.hw + 6, H + 6, COL(0xff5a4a, 0.4 + 0.3 * Math.sin(this.t * 0.22)), 7, 3); }
    sc.txt(String(p.hp), sc.st('b', 40, '#ffffff', '#22252b', 5), x1 - d * 12, y + H / 2 + 1, 18, { al: i ? -1 : 1, a: 0.95 });
    // chân dung
    const cx = Z.X(i, 34) + dx, cy = Z.top + 30 + dy, pf = sc.atlas.map[(i ? 'b' : 'a') + 'pf' + (p.hp === 0 || p.st === S.HSTUN || p.st === S.AIRHIT || p.st === S.HOLD || p.st === S.THROWN ? 2 : p.st === S.WIN ? 3 : low || p.st === S.ATK ? 1 : 0)]; G.circle(cx + 3, cy + 5, 36, COL(0x12141c, 0.28)); G.circle(cx, cy, 37, COL(WH)); if (pf) G.sprite(pf, cx, cy, 0, d * 1.02, 1.02, COL(WH), this.shk[i] > 3 ? COL(WH, 0.35) : 0);
    // tên và dấu nội tại
    const ny = y + H + 18, nm = (this.names && this.names[i]) || P.name, w = sc.txt(nm, sc.st('b', 40, '#ffffff', '#22252b', 6), x0, ny, 20, { al: i ? 1 : -1 }); this.passive(G, g, i, x0 + d * (w + 16), ny + 1, d);
    // vòng thắng hiệp
    const n = g.maxW, wn = i ? g.w1 : g.w0; if (!g.train) for (let k = 0; k < n; k++) { const x = x1 - d * (10 + k * 26), yy = y + H + 19; G.circle(x + 1.5, yy + 3, 9, COL(0x12141c, 0.25)); G.circle(x, yy, 10, COL(WH)); G.circle(x, yy, 7.5, COL(k < wn ? GOLD : 0xcfc9bb)); if (k < wn) sc.txt('✓', sc.st('u', 40, '#ffffff', '#7d5306', 3), x, yy + 1, 14); }
  }
  passive(G, g, i, x, y, d) {
    const sc = this.sc, p = g.p[i], v = g.p[1 - i], P = sc.pal[i], hot = this.passF[i] > 0 ? 1 + this.passF[i] * 0.03 : 1; const chip = (X, s, on, z = 1, c = P.m) => { G.circle(X + 1, y + 2.5, 11 * z, COL(0x12141c, 0.22)); G.circle(X, y, 11.5 * z, COL(WH)); G.circle(X, y, 9.6 * z, COL(on ? c : 0xd9d3c6)); sc.txt(s, sc.st('m', 44, on ? '#ffffff' : '#8b877e', '#22252b', 0, 'n'), X, y + 0.5, 16 * z); };
    if (p.ch === 0) [3, 5, 7].forEach((m, k) => { const on = v.cbN >= m, nx = v.cbN >= m - 2 && v.cbN < m && v.cbN > 0; const X = x + d * (12 + k * 26); if (nx) G.circle(X, y, 14 + Math.sin(this.t * 0.4), COL(0xffd23a, 0.9), 3); chip(X, String(m), on, on && v.cbN === m ? 1.15 : 1); }); else if (p.ch === 1) [1, 3, 9, 7].forEach((m, k) => chip(x + d * (12 + k * 26), String(m), k === p.dig, k === p.dig ? 1.12 * hot : 0.92)); else if (p.ch === 2) { const n = p.chain; for (let k = 0; k < 10; k++) { const X = x + d * (5 + k * 10); G.box(X - 4, y - 8 - (k < n ? k * 0.5 : 0), 8, 16 + (k < n ? k * 0.5 : 0), COL(WH), 2); G.box(X - 3, y - 7 - (k < n ? k * 0.5 : 0), 6, 14 + (k < n ? k * 0.5 : 0), COL(k < n ? P.m : 0xd9d3c6), 1.5); } sc.txt(n ? `+${2 * n}` : 'n = 0', sc.st('m', 44, n ? '#a8e6c3' : '#ffffff', '#0f4030', 5, 'n'), x + d * 108, y, 20 * hot, { al: i ? 1 : -1 }); if (n && p.chainT < 90) G.box(Math.min(x, x + d * 100), y + 11, 100 * p.chainT / 90, 3, COL(0xd8452a)); } else if (p.ch === 3) { for (let k = 0; k < 6; k++) { const X = x + d * (7 + k * 13), h = 18 * Math.pow(0.72, k), on = p.cbN > k; G.box(X - 5, y + 9 - h - 1, 10, h + 2, COL(WH), 1.5); G.box(X - 4, y + 9 - h, 8, h, COL(on ? P.m : 0xd9d3c6), 1); } if (p.cbN >= 1) { const cap = p.cbDealt + Math.floor(CH[3].eps / p.cbN); sc.txt('≤ ' + cap, sc.st('m', 44, '#e3c8ff', '#3d2360', 5, 'n'), x + d * 86, y, 19, { al: i ? 1 : -1 }); } else sc.math('ε', x + d * 92, y, 20); } else if (p.ch === 5) { // cung nhảy với tiếp tuyến nằm ngang ở đỉnh, thanh là thời gian đứng yên còn lại
      const on = p.st === S.AIR && p.vy === 0 && p.hov > 0, left = 1 - p.hov / CH[5].hov.max, X = x + d * 20; let px = 0, py = 0; for (let k = -6; k <= 6; k++) { const a = X + k * 2.7, b = y - 6 + k * k * 0.46; if (k > -6) { G.line(px, py, a, b, 6, COL(WH)); G.line(px, py, a, b, 3, COL(P.m)); } px = a; py = b; } G.line(X - 15, y - 7, X + 15, y - 7, 3, COL(on ? 0xffd23a : P.d)); G.circle(X, y - 7, 4, COL(on ? 0xffd23a : P.d));
      const bw = 64, bx = Math.min(x + d * 46, x + d * (46 + bw)); G.box(bx - 2, y - 7, bw + 4, 14, COL(WH), 4); G.box(bx, y - 5, bw, 10, COL(0xd9d3c6), 3); G.box(d > 0 ? bx : bx + bw * (1 - left), y - 5, bw * left, 10, COL(on ? 0xffd23a : P.m), 3); if (on) sc.txt('+' + CH[5].hov.add, sc.st('m', 44, '#ffe08a', '#6e1846', 5, 'n'), x + d * 118, y, 20, { al: i ? 1 : -1 });
    } else { const n = p.blk; for (let k = 0; k < 3; k++) { const X = x + d * (12 + k * 26); if (n >= 3) G.rect(X, y, 28, 28, COL(0xffd23a, 0.7 + 0.3 * Math.sin(this.t * 0.3)), 5, 3); G.rect(X + 1, y + 2.5, 21, 21, COL(0x12141c, 0.22), 3); G.rect(X, y, 22, 22, COL(WH), 4); G.rect(X, y, 18, 18, COL(k < n ? P.m : 0xd9d3c6), 3); G.circle(X, y, 2.6, COL(k < n ? P.d : 0xa8a296)); } if (n >= 3) sc.txt('q = 4!', sc.st('m', 44, '#ffe08a', '#7d2306', 5, 'n'), x + d * 88, y, 20, { al: i ? 1 : -1 }); }
  }
  energy(G, g, i, Z) {
    const sc = this.sc, p = g.p[i], P = sc.pal[i], d = i ? -1 : 1, ph = Z.ph, w = ph ? Z.hw * 0.62 : Math.min(320, Z.hw), h = ph ? 11 : 17, y = ph ? Z.top + 72 : Z.b - h - 8, nx = this.nope[i] > 0 && this.nopeK[i] === 1 ? Math.sin(this.t * 2.2) * 5 : 0, x0 = Z.X(i, ph ? 74 : 8) + nx, X = i ? x0 - w : x0, f = this.enV[i] / EMAX, full = p.en >= EMAX; this.paper(G, X, y, w, h, 0x2b2e38, 1, 4);
    const W = (w - 4) * f; G.box(i ? X + w - 2 - W : X + 2, y + 2, W, h - 4, COL(full ? tint(GOLD, 0.35 + 0.3 * Math.sin(this.t * 0.2)) : f >= 0.5 ? GOLD : 0xc98a3a), 2.5); G.box(i ? X + w - 2 - W : X + 2, y + 2, W, (h - 4) * 0.4, COL(WH, 0.3), 2); const m = i ? X + w / 2 : X + w / 2; G.box(m - 1.5, y - 3, 3, h + 6, COL(p.en >= EMAX / 2 ? WH : 0xbdb7a8)); if (this.enF[i] > 0) G.rect(X + w / 2, y + h / 2, w + 10, h + 10, COL(0xffe27a, this.enF[i] / 30), 6, 4);
    if (full) G.rect(X + w / 2, y + h / 2, w + 7, h + 7, COL(0xffc23a, 0.55 + 0.35 * Math.sin(this.t * 0.2)), 6, 3); const inC = p.burst === 0 && (p.st === S.HSTUN || p.st === S.AIRHIT || p.st === S.HOLD) && p.en >= EMAX / 2;
    const lb = this.study && ph ? '' : inC ? 'BUNG RA!' : full ? 'CHIÊU CUỐI' : ''; if (!ph) { const ty = y - 15; if (lb) sc.txt(lb, sc.st('b', 40, inC ? '#ffffff' : '#ffe27a', '#5a2f06', 6), i ? x0 : x0, ty, 21 + (inC ? 2 * Math.sin(this.t * 0.6) : 0), { al: i ? 1 : -1 }); this.cds(G, g, i, i ? X - 24 : X + w + 24, y + h - 20, d, 38, P); } else { if (lb) sc.txt(lb, sc.st('b', 40, inC ? '#ffffff' : '#ffe27a', '#5a2f06', 6), x0, y + 27, 17, { al: i ? 1 : -1 }); this.cds(G, g, i, x0 + d * (w + 18), y + 5, d, 21, P); }
  }
  cds(G, g, i, x, y, d, z, P) {
    const sc = this.sc, p = g.p[i], C = CH[p.ch], cd = [p.cd1, p.cd2, p.cd3], mx = [C.s1.cd, C.s2.cd, C.s3.cd]; for (let k = 0; k < 3; k++) { const X = x + d * k * (z + 7), f = cl(cd[k] / mx[k]), nx = this.nope[i] > 0 && this.nopeK[i] === 0 ? Math.sin(this.t * 2.2) * 3 : 0, fl = this.cdF[i][k] > 0 ? this.cdF[i][k] / 14 : 0; G.rect(X + 2 + nx, y + 3, z, z, COL(0x12141c, 0.25), z * 0.16); G.rect(X + nx, y, z + 4, z + 4, COL(WH), z * 0.2); G.rect(X + nx, y, z, z, COL(f > 0 ? shade(P.m, 0.55) : P.m), z * 0.14); if (f > 0) G.box(X + nx - z / 2, y - z / 2 + z * f, z, z * (1 - f), COL(P.m, 0.85), 2); if (z > 30) { icon(G, p.ch, k, X + nx, y, z * 0.34, f > 0 ? tint(P.l, 0, 0) : 0xffffff, f > 0 ? 0.5 : 1); if (f > 0) sc.txt((cd[k] / 60).toFixed(cd[k] < 60 ? 1 : 0).replace('.', ','), sc.st('b', 40, '#ffffff', '#22252b', 6), X + nx, y + 1, cd[k] < 60 ? 15 : 19); if (this.keys && this.keys[i]) sc.txt(this.keys[i][k], sc.st('u', 40, '#22252b', '#ffffff', 6), X - z * 0.42, y - z * 0.46, 14); } else icon(G, p.ch, k, X + nx, y, z * 0.32, 0xffffff, f > 0 ? 0.45 : 1); if (fl) G.rect(X, y, z + 14 * (1 - fl) + 6, z + 14 * (1 - fl) + 6, COL(0xffe27a, fl), z * 0.24, 4); }
  }
  caption(G, i, Z) {
    const c = this.cap[i]; if (!c || this.study) return; const sc = this.sc, P = sc.pal[i], t = c.t, a = t < 7 ? ez.out3(t / 7) : t > 68 ? 1 - ez.in((t - 68) / 14) : 1, d = i ? -1 : 1, y = Z.top + (Z.ph ? 122 : 108) + (this.capY || 0), W = 268, H = c.k === 3 ? 0 : 66; if (H === 0) return; const x0 = Z.X(i, 0) - d * (1 - a) * 340, X = i ? x0 - W : x0; G.poly([X + 4, y + 6, X + W + 4, y + 6, X + W + 4 - (i ? 0 : 18), y + H + 6, X + 4 + (i ? 18 : 0), y + H + 6], COL(0x12141c, 0.25 * a)); G.poly([X, y, X + W, y, X + W - (i ? 0 : 18), y + H, X + (i ? 18 : 0), y + H], COL(0xfbf7ec, a)); G.box(i ? X + W - 7 : X, y, 7, H, COL(P.m, a));
    const tx = i ? X + W - 18 : X + 18, al = i ? 1 : -1; sc.txt(c.n, sc.st('u', 40, '#22252b', '#ffffff', 0), tx, y + 18, c.n.length > 22 ? 18 : 20, { al, a }); const w = c.v ? sc.txt(c.v, sc.st('u', 36, '#7a746a', '#ffffff', 0), tx, y + 47, 15, { al, a }) : 0; sc.fm(c.f, tx - al * (w ? w + 14 : 0), y + 47, 19, { al, a, o: null, ow: 0, c: '#22252b', mh: 32 });
  }
  count(G, g, i, Z) {
    const c = this.combo[i]; if (!c || c.n < 2) return; const sc = this.sc, P = sc.pal[i], al = i ? 1 : -1, d = i ? -1 : 1, x = Z.X(i, 26), y = Z.top + (Z.ph ? 268 : 264), k = c.end ? cl((c.t - 40) / 18) : 0, a = 1 - k, z = 1 + Math.max(0, c.pop) * 0.055, ox = d * -k * 90, r = rank(c.n), hx = '#' + P.d.toString(16).padStart(6, '0');
    const w = sc.txt(String(c.n), sc.st('b', 100, '#ffffff', hx, 9), x + ox, y, 76 * z, { al, a, rot: -0.05 * d }); sc.txt('ĐÒN', sc.st('b', 60, '#ffe27a', hx, 7), x + ox + d * (w + 8), y + 14, 30, { al, a, rot: -0.05 * d }); sc.txt(`${c.d} sát thương`, sc.st('u', 40, '#ffffff', '#22252b', 6), x + ox, y + 54, 22, { al, a }); if (r) sc.txt(r, sc.st('b', 60, '#ffffff', '#c0392b', 7), x + ox, y - 56, 28 + Math.max(0, c.pop), { al, a, rot: -0.05 * d });
  }
  clock(G, g, Z) {
    const sc = this.sc, x = Z.w / 2, y = Z.top + 30, s = Math.max(0, Math.ceil(g.time / 60)), low = s <= 10 && g.ph === PH.FIGHT, b = low ? 1 + 0.08 * Math.max(0, 1 - (g.time % 60 < 50 ? 1 : 0)) : 1, r = 38 * b, f = g.time / 5400; if (low && s !== this.tick) { this.tick = s; } G.circle(x + 3, y + 5, r + 1, COL(0x12141c, 0.3)); G.circle(x, y, r + 3, COL(WH)); G.circle(x, y, r, COL(low ? 0xb5281e : INK)); if (!g.noTime) G.arc(x, y, r - 5, 4, -Math.PI / 2, 6.2832 * f, COL(low ? 0xffd0c0 : GOLD)); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; G.line(x + Math.cos(a) * (r - 11), y + Math.sin(a) * (r - 11), x + Math.cos(a) * (r - (k % 3 ? 13 : 15)), y + Math.sin(a) * (r - (k % 3 ? 13 : 15)), 1.6, COL(WH, 0.4)); } sc.txt(g.noTime ? '∞' : String(s), sc.st(g.noTime ? 'm' : 'b', 70, '#ffffff', '#22252b', 0, 'n'), x, y + 1, g.noTime ? 48 : 36 * b); if (!g.train) sc.txt('Hiệp ' + Math.max(1, g.round), sc.st('u', 40, '#22252b', '#ffffff', 6), x, y + 55, 16);
  }
  pieces(G, Z) { const sc = this.sc; for (const f of this.fall) { if (f.t < 0) f.t += 0; const d = f.i ? -1 : 1, P = sc.pal[f.i], x1 = Z.X(f.i, 74) + d * Z.hw, at = (q) => x1 - d * q * (Z.hw - 6) - d * 3, a = at(f.a), b = at(f.b), t = Math.max(0, f.t), k = t / 42, y = Z.top + 22 + t * t * 0.16 - t * 0.4; G.rect((a + b) / 2 + f.vx * t, y, Math.abs(a - b), 21, COL(tint(P.l, 0.35), 1 - k), 2, 0, f.vr * t); } }
  noteDraw(G, Z) { const sc = this.sc, n = this.note, a = n.t < 10 ? ez.out3(n.t / 10) : n.t > n.life - 14 ? cl((n.life - n.t) / 14) : 1, x = Z.w / 2, y = Z.top + 126 - (1 - a) * 30, st = sc.st('b', 44, '#22252b', '#ffffff', 0), s2 = sc.st('u', 36, '#5b564d', '#ffffff', 0), A = sc.text.get(n.s, st), B2 = n.sub ? sc.text.get(n.sub, s2) : null; const w = Math.max((A ? A.adv / st.s : 0) * 22, (B2 ? B2.adv / s2.s : 0) * 15) + 40, h = n.sub ? 58 : 38; G.box(x - w / 2 + 4, y - h / 2 + 6, w, h, COL(0x12141c, 0.25 * a), 5); G.box(x - w / 2, y - h / 2, w, h, COL(0xfbf7ec, a), 5); G.rect(x, y, w - 8, h - 8, COL(GOLD, a), 4, 2); sc.txt(n.s, st, x, y - (n.sub ? 10 : 0), 22, { a }); if (n.sub) sc.txt(n.sub, s2, x, y + 15, 15, { a }); }
}
// biểu tượng nhỏ của từng chiêu, dùng chung cho màn hình máy tính
export function icon(G, ch, k, x, y, r, hex, a = 1) {
  const c = COL(hex, a), L = (x0, y0, x1, y1, w = 0.17) => G.line(x + x0 * r, y + y0 * r, x + x1 * r, y + y1 * r, w * r, c), O = (u, v, q, w = 0.17) => G.circle(x + u * r, y + v * r, q * r, c, w ? w * r : 0);
  const id = ch * 3 + k; switch (id) {
    case 0: G.path([x - 0.95 * r, y + 0.8 * r, x + 0.75 * r, y + 0.8 * r, x + 0.75 * r, y - 1.0 * r], 0.2 * r, c, 1, 0, 0, true); break;
    case 1: L(-0.7, -0.9, -0.7, 0.9); L(0.7, -0.9, 0.7, 0.9); L(-0.7, 0.9, 0.7, 0.9, 0.24); for (const u of [-0.25, 0.2]) L(u, -0.6, u, 0.9, 0.1); L(-0.9, -0.6, 0.9, -0.6); break;
    case 2: G.rect(x, y, 1.6 * r, 1.6 * r, c, 0, 0.18 * r); L(-0.8, 0.8, 0.8, -0.8, 0.22); break;
    case 3: O(0, 0, 0.92); L(0, 0, 0.92, 0, 0.13); L(0, 0, 0, -0.92, 0.22); break;
    case 4: L(-1, 0.5, 1, -0.4, 0.13); O(-0.9, 0.45, 0.17, 0); O(-0.3, 0.18, 0.2, 0); O(0.85, -0.33, 0.36); break;
    case 5: G.path(polyPts(x, y, r, 6, -Math.PI / 2), 0.16 * r, c, 1, 0, 0, true); L(0, 0, 0, 1, 0.13); L(0, 0, 0.86, -0.5, 0.13); L(0, 0, -0.86, -0.5, 0.13); break;
    case 6: for (const u of [-0.8, 0, 0.8]) L(u, 0.95, u, u === 0 ? -0.95 : -0.35, 0.36); break;
    case 7: G.path(polyPts(x, y, r, 5, -Math.PI / 2), 0.2 * r, c, 1, 0, 0, true); break;
    case 8: O(-0.55, 0, 0.42); O(0.55, 0, 0.42); L(-0.16, 0, 0.16, 0, 0.16); break;
    case 9: for (let q = 0; q < 3; q++) G.box(x + (-0.95 + q * 0.62) * r, y + (0.9 - (q + 1) * 0.58) * r, 0.5 * r, (q + 1) * 0.58 * r, c, 1); break;
    case 10: L(-0.8, 0.8, 0.8, 0.5, 0.16); L(-0.8, 0.8, 0.4, -0.7, 0.2); G.arc(x - 0.8 * r, y + 0.8 * r, 0.9 * r, 0.12 * r, -0.95, 0.75, c); break;
    case 11: O(0, 0, 0.9); L(0, -0.9, 0, 0.9, 0.14); L(-0.45, -0.25, -0.45, 0.25, 0.14); L(0.45, -0.25, 0.45, 0.25, 0.14); break;
    case 12: for (const u of [-1, 0, 1]) G.rect(x + u * 0.64 * r, y + 0.45 * r, 0.56 * r, 0.8 * r, c, 0, 0.13 * r); O(-0.18, -0.5, 0.24, 0); O(0.22, -0.62, 0.24, 0); break;
    case 13: L(-0.95, 0.55, -0.2, 0.55, 0.22); L(-0.2, -0.55, 0.45, -0.55, 0.22); L(0.45, 0.55, 0.95, 0.55, 0.22); break;
    case 14: G.rect(x, y + 0.35 * r, 1.7 * r, 0.8 * r, c, 0, 0.15 * r); G.tri(x - 0.3 * r, y - 0.05 * r, x + 0.3 * r, y - 0.05 * r, x, y - 0.95 * r, c); break;
    case 15: L(-0.85, 0.95, 0.1, -0.05, 0.16); G.tri(x - 0.42 * r, y + 0.42 * r, x + 0.95 * r, y - 0.95 * r, x - 0.35 * r, y - 0.42 * r, c); G.tri(x - 0.42 * r, y + 0.42 * r, x + 0.95 * r, y - 0.95 * r, x + 0.42 * r, y + 0.3 * r, c); break;
    case 16: L(-0.75, -0.8, 0.75, -0.8, 0.22); L(-0.85, 0.85, 0, -0.68, 0.17); L(0, -0.68, 0.8, 0.75, 0.17); G.tri(x + 0.95 * r, y + 1.0 * r, x + 0.42 * r, y + 0.62 * r, x + 0.95 * r, y + 0.36 * r, c); break;
    case 17: G.rect(x, y, 1.75 * r, 1.75 * r, c, 0, 0.16 * r); G.rect(x + 0.3 * r, y + 0.3 * r, 0.98 * r, 0.98 * r, c, 0, 0.15 * r); G.rect(x + 0.47 * r, y + 0.47 * r, 0.42 * r, 0.42 * r, c); break;
    default: break;
  }
}
export { NC };
