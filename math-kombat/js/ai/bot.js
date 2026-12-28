// Máy đấu. Mỗi lần phải quyết định, máy thử trước nhiều cách đi bằng chính luật đấu thật, với nhiều cách đối thủ
// có thể đáp lại, rồi giải bảng được-mất đó như một trò chơi (kiểu kéo búa bao) để chọn cách đi khó bị bắt bài.
// Máy chỉ thấy đối thủ trễ vài khung như mắt người, và không đọc nút người chơi đang bấm.
import { B, S, M, K, PH, HB, CELL, SW, NC, EMAX, EU, DIRS, ROUND_T } from '../core/const.js';
import { CH, UNI, MINES } from '../core/data.js';
import { newState, copyState, copyFighter, NO } from '../core/state.js';
import { step, guardOff } from '../core/sim.js';

export const A = {
  WAIT: 0, BACK: 1, FWD: 2, DASH: 3, BDASH: 4, JFE: 5, JFW: 6, JNE: 7, JB: 8, JF0: 9, W: 10, E: 11, D: 12, THR: 13,
  S1W: 14, S1E: 15, S2W: 16, S2E: 17, S3W: 18, S3E: 19, ULT: 20, ULTB: 21, DW: 22, DE: 23, DT: 24, FW: 25, FT: 26, AD: 27, BACKL: 28, DD: 29, FE: 30, IAD: 31, MASH: 32, HOV: 33,
};
export const ANAME = Object.keys(A);
const BITS = { [A.S1W]: B.S1W, [A.S1E]: B.S1E, [A.S2W]: B.S2W, [A.S2E]: B.S2E, [A.S3W]: B.S3W, [A.S3E]: B.S3E };
const abs = Math.abs, min = Math.min, max = Math.max;

// Mỗi người một thói quen: khoảng cách ưa thích (số ô giữa hai mép người) và độ gắn với khoảng cách đó
export const STYLE = [
  { pref: 2.0, k: 2.0, corner: 5, idle: 0 },   // Pythagoras: áp sát, ra vào liên tục
  { pref: 3.0, k: 1.6, corner: 5, idle: 0 },   // Euler: tầm trung, đặt đường thẳng rồi lao vào
  { pref: 4.5, k: 3.0, corner: 6, idle: 0 },   // Gauss: tầm xa
  { pref: 0.8, k: 3.0, corner: 4, idle: 0 },   // Cauchy: dính sát
  { pref: 4.0, k: 1.4, corner: 5, idle: 0, en: 0.5 },   // Dirichlet: khống chế ô đất, rung chuông không tiếc năng lượng
  { pref: 2.8, k: 1.6, corner: 5, idle: 0, en: 0.6 },   // Fermat: tầm vừa, ném bút rồi lao vào kẹp hai đầu
];
// learn: độ tin vào thói quen của đối thủ mà máy đã đếm được.
// turn: tỉ lệ kịp đổi hướng chặn khi bút của Fermat bay về từ sau lưng.
// phản xạ (khung), tỉ lệ đi bừa, số cách đi và cách đáp trả được xét, tỉ lệ thoát Vật, tỉ lệ nhớ Bung ra
export const LEVELS = [
  { name: 'Dễ', delay: 24, rnd: 0.42, rows: 8, cols: 2, tech: 0.08, burst: 0.1, lazy: 16, combo: 0.35, learn: 0, turn: 0.1 },
  { name: 'Vừa', delay: 16, rnd: 0.14, rows: 12, cols: 4, tech: 0.22, burst: 0.4, lazy: 5, combo: 0.8, learn: 0.6, turn: 0.45 },
  { name: 'Khó', delay: 10, rnd: 0.02, rows: 18, cols: 5, tech: 0.4, burst: 0.85, lazy: 0, combo: 1, learn: 0.7, turn: 0.75 },
];
// Đối thủ cứ lặp đúng một hai trò thì máy mức Vừa bắt được bài và tập trung hẳn lên; hết lặp thì trở về như cũ
const SHARP = { delay: 11, rnd: 0.04, rows: 18, cols: 5, lazy: 0, combo: 1, learn: 0.8 };

const free = (p) => p.st === S.IDLE || p.st === S.WALK;
const hurt = (p) => p.st === S.HSTUN || p.st === S.AIRHIT || p.st === S.HOLD || p.st === S.THROWN;
const gapOf = (p, o) => abs(o.x - p.x) - 2 * HB;
const toward = (p, o) => (o.x > p.x || (o.x === p.x && p.face > 0) ? B.R : B.L);
const flip = (d) => (d === B.R ? B.L : B.R);

// Bút của Fermat bay về từ sau lưng thì phải chặn ngược lại; ngoài lúc đó cứ lùi ra xa đối thủ
function guard(g, i, Bk) {
  if (g.p[1 - i].ch !== 5) return Bk; const v = g.p[i], a = g.p[1 - i];
  for (let k = 0; k < NO; k++) { const b = g.o[k]; if (b.k === K.QUILL && b.ow !== i && b.a === 1 && b.d < 3 && !(b.b & 2) && (b.x - v.x) * (a.x - v.x) < 0 && abs(b.x - v.x) < HB + CH[5].s1.rx + 5 * CH[5].s1.v) return flip(Bk); }
  return Bk;
}
// ---------- dịch cách đi thành nút bấm ----------
// t: số khung đã đi; trả về -1 khi xong
function drive(g, i, m, t) {
  const p = g.p[i], o = g.p[1 - i], F = toward(p, o), Bk = flip(F), rv = p.rev > 0 && p.rev < CH[1].s1.rev - 18, f = rv ? Bk : F, b = rv ? F : Bk;
  const press = (bit, dir = 0) => (t === 0 ? bit | dir : -1);
  switch (m) {
    case A.WAIT: return t < 6 ? 0 : -1;
    case A.BACK: return t < 9 ? guard(g, i, b) : -1;
    case A.BACKL: return t < 24 ? guard(g, i, b) : -1;
    case A.FWD: return t < 9 ? f : -1;
    case A.DASH: if (t === 0) return B.DASH | (rv ? Bk : 0); return p.st === S.DASH && p.sf < CH[p.ch].dash.can ? 0 : t < 3 ? 0 : -1;
    case A.BDASH: if (t === 0) return B.DASH | (rv ? 0 : Bk); return p.st === S.BDASH ? b : t < 3 ? b : -1;
    case A.JFE: case A.JFW: case A.JNE: case A.JB: case A.JF0: case A.AD: case A.IAD: {
      const dir = m === A.JNE ? 0 : m === A.JB ? b : f;
      if (t < 5) return B.U | dir;
      if (p.st === S.PREJ) return dir;
      if (p.st !== S.AIR && p.st !== S.ADASH) return p.st === S.ATK && p.y > 0 ? 0 : -1;
      if (m === A.AD || m === A.IAD) {
        if (!p.adash && ((m === A.IAD && p.sf >= 5) || p.vy < 60)) return p.in & B.DASH ? f : B.DASH | f;
        if (p.st === S.ADASH && gapOf(p, o) < 2600 && p.sf > 5) return p.in & B.E ? 0 : B.E;
        return 0;
      }
      if (m === A.JF0 || m === A.JB || p.airUsed) return 0;
      const near = gapOf(p, o) < 2400;
      if (m === A.JFW) return near && p.y > 600 && abs(p.y - o.y) < 3600 && !(p.in & B.W) ? B.W : 0;
      if (m === A.JNE) return p.vy < 260 && near && !(p.in & B.E) ? B.E : 0;
      return p.vy < 0 && near && p.y < 4300 + o.y && !(p.in & B.E) ? B.E : 0;
    }
    case A.HOV: {                                  // Fermat: nhảy tới, giữ ↑ cho lơ lửng, đợi đối thủ hết đỡ trên không rồi mới bổ
      if (t < 5) return B.U | f; if (p.st === S.PREJ) return f | B.U; if (p.st !== S.AIR) return p.st === S.ATK && p.y > 0 ? 0 : -1;
      if (p.airUsed) return 0; if (p.vy > 0) return B.U;
      const near = gapOf(p, o) < 2300; if (p.hov >= 1 && p.hov < CH[5].hov.max - 1) return near && p.hov > 8 && !(p.in & B.E) ? B.E | B.U : B.U;
      return near && p.y < 4300 + o.y && !(p.in & B.E) ? B.E : 0;
    }
    case A.W: return press(B.W);
    case A.MASH: return t < 44 && gapOf(p, o) < 2 * CELL ? (t % 5 === 0 ? B.W : 0) : -1; // bấm W liên tục
    case A.E: return press(B.E);
    case A.D: return press(B.D | B.E);
    case A.THR: return press(B.E, F);
    case A.ULT: return press(B.ULT, p.ch === 3 ? F : 0);
    case A.ULTB: return press(B.ULT, Bk);
    case A.DW: case A.DE: case A.DT: case A.DD: {
      if (t === 0) return B.DASH | (rv ? Bk : 0);
      if (p.st === S.DASH) return p.sf >= CH[p.ch].dash.can - 1 ? (m === A.DW ? B.W : m === A.DE ? B.E : m === A.DD ? B.E | B.D : B.E | F) : 0;
      return t < 3 ? 0 : -1;
    }
    case A.FW: case A.FT: case A.FE: {
      const need = m === A.FW ? CH[p.ch].W.rg - 250 : m === A.FE ? CH[p.ch].E.rg - 250 : CH[p.ch].thr.rg - 60;
      if (!free(p) && p.st !== S.LAND) return -1;
      if (gapOf(p, o) <= need) return m === A.FW ? B.W : m === A.FE ? B.E : B.E | F;
      return t < 26 ? f : -1;
    }
    default: return press(BITS[m]);
  }
}

// Còn bao nhiêu khung nữa thì người này mới cử động lại được (0: đang rảnh hoặc không rõ)
export function busy(p) {
  if (p.st === S.LAND) return max(0, p.sp - p.sf); if (p.st === S.BDASH) return 18 - p.sf;
  if (p.st === S.GRAB) return p.mph === 0 && p.mf > UNI.throwS + UNI.throwA ? UNI.throwS + UNI.throwA + UNI.throwR - p.mf : 0;
  if (p.st !== S.ATK) return 0;
  const d = CH[p.ch], f = p.mf;
  const nm = (n) => (f > n.s + n.a || p.hit === 2 ? n.s + n.a + n.r - f : 0);
  switch (p.mv) {
    case M.W: return nm(d.W); case M.E: return nm(d.E); case M.D: return nm(d.D);
    case M.S1: switch (p.ch) {
      case 0: return p.mph === 2 ? (p.hit === 1 ? d.s1.hit : p.hit === 0 ? d.s1.miss : d.s1.blk) - f : 0;
      case 1: return f > d.s1.s ? d.s1.s + d.s1.r - f : 0; case 2: return d.s1.s + d.s1.r - f;
      case 3: return p.mph === 8 ? (p.hit === 0 ? 22 : d.s1.blk) - f : 0; case 5: return f > d.s1.s ? d.s1.s + d.s1.r - f : 0; default: return d.s1.s + d.s1.r - f;
    }
    case M.S2: switch (p.ch) {
      case 0: return f > d.s2.s ? d.s2.s + d.s2.r - f : 0; case 1: return f > d.s2.s ? d.s2.s + d.s2.r - f : 0;
      case 2: return (p.mvv ? d.s2.sE : d.s2.sW) + d.s2.r - f; case 3: return p.mph === 0 && f >= 26 ? 44 - f : 0; case 5: { const s = p.mvv ? d.s2.sE : d.s2.sW; return f > s ? s + d.s2.r - f : 0; } default: return d.s2.s + d.s2.r - f;
    }
    case M.S3: switch (p.ch) {
      case 0: return p.mph === 0 && f >= 26 ? 46 - f : 0; case 1: return (p.mvv ? d.s3.sE : d.s3.sW) + d.s3.r - f; case 5: return p.mph === 1 && f > d.s3.g + d.s3.a ? d.s3.g + d.s3.a + (p.hit === 0 ? d.s3.miss : d.s3.blk) - f : 0; default: return d.s3.s + d.s3.r - f;
    }
    case M.U: switch (p.ch) {
      case 0: return f > d.u.s + 16 ? d.u.s + 16 + d.u.r - f : 0; case 1: return p.mph === 4 ? d.u.miss - f : p.mph === 3 ? d.u.r - f : 0;
      case 2: return f > d.u.s + 32 ? d.u.s + 32 + d.u.r - f : 0; case 3: return p.mph === 0 && f > d.u.s + 4 ? d.u.s + 4 + d.u.miss - f : 0; case 5: return f > d.u.s ? d.u.s + d.u.r - f : 0; default: return d.u.s + d.u.r - f;
    }
    default: return 0;
  }
}

// ---------- phản xạ mặc định trong lúc thử trước ----------
function chase(p, o, gap) { // nối đòn khi vừa đánh trúng
  const d = CH[p.ch];
  switch (p.ch) {
    case 0: if (p.cd1 === 0 && gap < 2600) return B.S1E; if (p.ch2 > 0) return B.S2W; return 0;
    case 1: if (p.cd2 === 0 && gap < 3000) return B.S2W; if (p.cd1 === 0) return B.S1W; return 0;
    case 2: if (p.cd2 === 0) return B.S2W; if (p.cd1 === 0) return B.S1W; return 0;
    case 5: if (p.cd3 === 0 && gap < 3 * CELL && o.lau === 0) return B.S3W; if (p.cd2 === 0) return B.S2W; if (p.cd1 === 0) return B.S1W; return 0;
    case 3: if (p.cd3 === 0 && o.orbT === 0) return B.S3W; if (p.cd1 === 0 && gap < d.s1.rg) return B.S1W; return 0;
    default: if (p.cd2 === 0) return B.S2W; return 0;
  }
}
function auto(g, i) {
  const p = g.p[i], o = g.p[1 - i], F = toward(p, o), Bk = flip(F), gap = gapOf(p, o), d = CH[p.ch];
  if (p.st === S.ATK) {
    if (p.stop > 0 && p.buf !== 0) return 0;
    if (p.mv <= M.D && p.hit === 1 && p.buf === 0) {
      if (p.mv === M.W) { if (p.wc < 2 && gap < d.W.rg - 300 && o.y === 0) return p.in & B.W ? 0 : B.W; if (gap < d.E.rg - 200) return p.in & B.E ? 0 : B.E; }
      if (p.mv !== M.W || gap >= d.E.rg - 200) { const c = chase(p, o, gap); return c && !(p.in & c) ? c : 0; }
    }
    if (p.ch === 3 && p.mv === M.S1 && p.mph >= 1 && p.mph <= 2) { if (p.hit === 1) return p.in & B.W ? 0 : B.W; if (p.hit === 2) return p.in & B.W ? Bk : B.W | Bk; }
    if (p.ch === 1 && p.mv === M.S2 && p.mf > 12 && p.cd1 === 0 && (o.st === S.HSTUN || o.st === S.AIRHIT)) return p.in & B.S1W ? 0 : B.S1W;
    return Bk;
  }
  if (p.y > 0) return 0;
  if (free(p) || p.st === S.LAND) {
    if (o.st === S.HSTUN && o.stun > d.W.s + 1 && gap < d.W.rg) return p.in & B.W ? 0 : B.W;
    if (o.st === S.AIRHIT && o.jug < UNI.jugMax && gap < d.E.rg && o.y > 0) {
      const t = d.W.s + 1, y = o.y + o.vy * t - 12 * t * t; // chỗ đối thủ rơi tới khi đòn chạm
      if (y > 0 && y < d.W.y1 && gap < d.W.rg) return p.in & B.W ? 0 : B.W;
    }
    if (o.y === 0 && o.inv === 0) {                        // đối thủ đang hở: phạt ngay
      const n = busy(o) + (o.stop > 0 ? o.stop : 0);
      if (n > d.E.s + 1 && gap < d.E.rg - 100) return p.in & B.E ? 0 : B.E;
      if (n > d.W.s && gap < d.W.rg - 100) return p.in & B.W ? 0 : B.W;
      if (n > d.dash.can + d.W.s + 1 && gap > d.E.rg && gap < 4 * CELL) return p.in & B.DASH ? 0 : B.DASH;
    }
    if (o.st === S.HOLD || (o.st === S.HSTUN && o.sp === 1 && o.stun > 20)) return gap < d.E.rg - 200 ? (p.in & B.E ? 0 : B.E) : F;
  }
  return guard(g, i, Bk);
}

// ---------- chấm điểm một thế trận ----------
const HOT = [{}, {}], PREF = [null, null];   // thói quen riêng của từng bên khi đo thử
function side(g, i) {
  const p = g.p[i], o = g.p[1 - i], d = CH[p.ch]; let v = p.hp * 1000 / d.hp;
  if (p.orbT > 0) v -= p.orb * 0.95;
  v -= (p.pD0 + p.pD1 + p.pD2 + p.pD3) * 0.6;
  v += p.en / EU * (STYLE[p.ch].en || 0.85) + (p.en >= EMAX ? 6 : 0);
  if (!p.burst) v += 8;
  if (p.ch !== 0) v -= 9 * p.cd1 / d.s1.cd + 10 * p.cd2 / d.s2.cd + 9 * p.cd3 / d.s3.cd; else v += p.ch2 * 6 - 9 * p.cd1 / d.s1.cd - 9 * p.cd3 / d.s3.cd;
  if (p.m32 > 0) v -= 13; if (p.m43 > 0) v -= 8; if (p.rev > 0) v -= 9; if (p.tog > 0) v -= 14;
  switch (p.ch) {
    case 1: v += p.dig * 9 + p.sh * 9; break;
    case 2: v += p.chain * 4 + (p.linkT > 0 ? 12 : 0); break;
    case 3: if (p.splitT > 0) v += 10; break;
    case 4: v += p.blk * 6 + (p.flick > 0 ? 12 : 0); break;
    default: if (p.nomul > 0) v += 3;
  }
  if (p.st === S.DOWN || p.st === S.RISE) v -= 14; else if (p.st === S.AIRHIT) v -= 18; else if (p.st === S.HSTUN) v -= 6 + p.stun * 0.5;
  const st = PREF[i] || STYLE[p.ch], gap = abs(gapOf(p, o)) / CELL;
  v -= abs(gap - st.pref) * st.k;
  const w = min(p.x - g.wl, SW - g.wr - p.x) / CELL - 1; if (w < 4) v -= (4 - w) * st.corner * 0.5;
  return v;
}
function value(g, i) {
  const p = g.p[i], o = g.p[1 - i];
  if (p.hp <= 0 && o.hp <= 0) return 0; if (o.hp <= 0) return 1000; if (p.hp <= 0) return -1000;
  let d = side(g, i) - side(g, 1 - i);
  for (let k = 0; k < NO; k++) {                    // đồ đang nằm trên sàn
    const b = g.o[k]; if (b.k === 0) continue; const s = b.ow === i ? 1 : -1, v = g.p[1 - b.ow];
    if (b.k === K.MINE) d += s * (abs(b.x - v.x) < 3 * CELL ? 8 : 3);
    else if (b.k === K.LEM) d += s * (0.85 * (CH[5].u.base + CH[5].u.page * b.a) * 1000 / CH[v.ch].hp);   // lời ghi bên lề: sớm muộn cũng nổ
    else if (b.k === K.BELL && b.c === 0) { const z = min(3, Math.floor(v.x / (6 * CELL))); d += s * ((b.a >> z) & 1 ? 70 : 22); }
  }
  const T = 260 + 700 * g.time / ROUND_T;             // gần hết giờ thì chênh lệch máu quý hơn
  return 1000 * d / (T + abs(d));
}
function calm(g) {
  for (let i = 0; i < 2; i++) { const s = g.p[i].st; if (s !== S.IDLE && s !== S.WALK && s !== S.DOWN && s !== S.RISE && s !== S.LAND) return false; }
  for (let k = 0; k < NO; k++) {
    const b = g.o[k]; if (b.k === 0 || b.k === K.MINE || b.k === K.VEC || b.k === K.GIFT || b.k === K.SQC || (b.k === K.LEM && b.t < CH[5].u.years - 40)) continue;
    if (b.k === K.OGH && b.t > 44) continue; if (b.k === K.PIG && b.t > 31) continue; if (b.k === K.COL && b.t > 33) continue;
    if (b.k === K.BELL && b.c === 0 && (b.t - CH[4].u.first + 480) % CH[4].u.beat < 26) continue;
    return false;
  }
  return true;
}

const SIM = newState(), EST = newState(); SIM.mute = 1; EST.mute = 1;
export const COUNT = { roll: 0, frames: 0 };
function rollout(base, i, a, b, H) {
  copyState(SIM, base); SIM.mute = 1;
  let ta = 0, tb = 0, da = a < 0, db = b < 0, k = 0; COUNT.roll++;
  for (; k < H; k++) {
    let x = -1, y = -1;
    if (!da) { if (SIM.p[i].stop > 0 && ta === 0) x = 0; else { x = hurt(SIM.p[i]) ? -1 : drive(SIM, i, a, ta); if (x === -1) da = true; else ta++; } }
    if (!db) { if (SIM.p[1 - i].stop > 0 && tb === 0) y = 0; else { y = hurt(SIM.p[1 - i]) ? -1 : drive(SIM, 1 - i, b, tb); if (y === -1) db = true; else tb++; } }
    if (x === -1) x = auto(SIM, i); if (y === -1) y = auto(SIM, 1 - i);
    if (i === 0) step(SIM, x, y); else step(SIM, y, x);
    if (SIM.ph !== PH.FIGHT) break;
    if (k >= 12 && da && db && calm(SIM)) break;
    if (k >= 70 && !hurt(SIM.p[0]) && !hurt(SIM.p[1])) break;
  }
  COUNT.frames += k;
  return value(SIM, i);
}

// ---------- những cách đi đáng xét ----------
function options(g, i, out) {
  const p = g.p[i], o = g.p[1 - i], d = CH[p.ch], gap = gapOf(p, o), c = gap / CELL, T = g.noCd; out.length = 0;
  const low = p.st === S.BSTUN || p.st === S.RISE; // vừa đỡ xong hoặc vừa ngồi dậy
  if (hurt(o)) { // đối thủ đang choáng: nối hoặc bày trận
    if (c < 2.6) out.push(A.W, A.E); if (c < 2) out.push(A.D);
    if (c > 1) out.push(A.DW, A.DE); if (c > 2 && c < 7) out.push(A.JFE);
    out.push(A.BACK, A.FWD);
  } else {
    out.push(A.BACK);
    if (c < 1.6) out.push(A.W, A.THR); if (c < 2.8) out.push(A.E);
    if (c >= 1.2 && c < 3.4) out.push(A.FW); if (c >= 0.8 && c < 2.6) out.push(A.FT); if (c >= 2 && c < 4.4) out.push(A.FE);
    if (c > 2 && c < 7) out.push(A.DW, A.DT); if (c > 3 && c < 7) out.push(A.DE);
    if (o.y > 0 && c < 3.4) out.push(A.D, A.JNE); else if (c < 1.4) out.push(A.D);
    if (c > 1.5 && c < 7.5) out.push(A.JFE); if (c < 6) out.push(A.BDASH);
    out.push(A.FWD); if (c > 5) out.push(A.DASH);
    if (c < 2.4 && !low) out.push(A.JB); if (o.y > 0 && c < 4) out.push(A.JFW); if (p.ch === 1 && c > 4 && c < 10) out.push(A.AD, A.IAD); if (p.ch === 5 && c > 2 && c < 9) out.push(A.HOV);
    if (c > 4) out.push(A.WAIT); if (c < 1.8) out.push(A.JF0);
  }
  if (p.cd1 === 0) out.push(A.S1W, A.S1E);
  if (p.ch === 0 ? p.ch2 > 0 : p.cd2 === 0) out.push(A.S2W, A.S2E);
  if (p.cd3 === 0 || (p.ch === 3 && o.orbT > 0)) out.push(A.S3W, A.S3E);
  if (p.en >= EMAX) { out.push(A.ULT); if (p.ch === 3 && p.hp < o.hp) out.push(A.ULTB); }
  return out;
}
// cách đáp trả mà người đánh giỏi sẽ nghĩ tới
function replies(g, i, out, n, r) {
  const p = g.p[i], o = g.p[1 - i], c = gapOf(p, o) / CELL; out.length = 0;
  if (hurt(p) || p.st === S.DOWN) { out.push(-1); if (p.en >= UNI.burstCost && !p.burst && n > 3) out.push(A.ULT); return out; }
  if (p.st === S.ATK || p.st === S.GRAB || p.y > 0) { out.push(-1); if (p.st === S.ATK && p.mv <= M.D && n > 3) out.push(p.cd1 === 0 ? A.S1W : A.BACK); return out; }
  out.push(A.BACK);
  const more = [];
  if (c < 1.6) more.push(A.W, A.THR); else if (c < 3.4) more.push(A.FW, A.E); else if (c < 7) more.push(A.DW, A.JFE); else more.push(A.FWD);
  if (c < 3.4) more.push(A.JFE); if (o.y > 0 && c < 3.4) more.unshift(A.D);
  if (p.cd1 === 0) more.push(r() < 0.5 ? A.S1W : A.S1E); if (p.ch === 0 ? p.ch2 > 0 : p.cd2 === 0) more.push(r() < 0.5 ? A.S2W : A.S2E);
  if (p.cd3 === 0 && (p.ch === 0 || p.ch === 3)) more.push(A.S3W);
  if (p.en >= EMAX) more.push(A.ULT);
  while (more.length > n - 1) more.splice(Math.floor(r() * more.length), 1);
  for (const m of more) out.push(m);
  return out;
}
// khi đòn vừa chạm: những chiêu có thể hủy sang
function cancels(g, i, out) {
  const p = g.p[i], o = g.p[1 - i], c = gapOf(p, o) / CELL; out.length = 0; out.push(-2);
  if (p.mv === M.W) { if (p.wc < 2 && c < 1.7) out.push(A.W); if (c < 2.8) out.push(A.E); if (c < 1.7) out.push(A.D); }
  if (p.cd1 === 0) out.push(A.S1W, A.S1E); if (p.ch === 0 ? p.ch2 > 0 : p.cd2 === 0) out.push(A.S2W, A.S2E);
  if (p.cd3 === 0 || (p.ch === 3 && o.orbT > 0)) out.push(A.S3W, A.S3E);
  if (p.en >= EMAX) { out.push(A.ULT); if (p.ch === 3 && p.hp < o.hp) out.push(A.ULTB); }
  return out;
}

// Giải bảng được-mất bằng cách cho hai bên tự sửa sai nhiều lượt (regret matching)
const RX = new Float64Array(40), RY = new Float64Array(12), SX = new Float64Array(40), PX = new Float64Array(40), PY = new Float64Array(12);
function solve(mat, n, m, iters) {
  RX.fill(0); RY.fill(0); SX.fill(0);
  for (let t = 0; t < iters; t++) {
    let sx = 0, sy = 0;
    for (let a = 0; a < n; a++) { PX[a] = RX[a] > 0 ? RX[a] : 0; sx += PX[a]; } for (let b = 0; b < m; b++) { PY[b] = RY[b] > 0 ? RY[b] : 0; sy += PY[b]; }
    for (let a = 0; a < n; a++) PX[a] = sx > 0 ? PX[a] / sx : 1 / n; for (let b = 0; b < m; b++) PY[b] = sy > 0 ? PY[b] / sy : 1 / m;
    let ev = 0;
    for (let a = 0; a < n; a++) { let u = 0; for (let b = 0; b < m; b++) u += PY[b] * mat[a * 12 + b]; SX[a] += PX[a] * (t + 1); ev += PX[a] * u; RY[a] = RY[a]; UX[a] = u; }
    for (let b = 0; b < m; b++) { let u = 0; for (let a = 0; a < n; a++) u -= PX[a] * mat[a * 12 + b]; RY[b] = max(0, RY[b] + u + ev); }
    for (let a = 0; a < n; a++) RX[a] = max(0, RX[a] + UX[a] - ev);
  }
  let s = 0; for (let a = 0; a < n; a++) s += SX[a]; for (let a = 0; a < n; a++) SX[a] /= s;
  return SX;
}
const UX = new Float64Array(40), MAT = new Float64Array(40 * 12);

// ---------- bộ điều khiển ----------
const RING = 40, NA = 34;
// Thói quen: ở mỗi tầm (sát, vừa, xa, rất xa) đối thủ hay ra gì
const zoneOf = (c) => (c < 1.6 ? 0 : c < 3.4 ? 1 : c < 6.5 ? 2 : 3);
function actOf(q, c) { // đổi việc đối thủ vừa làm thành một cách đi
  if (q.st === S.GRAB) return A.THR; if (q.st !== S.ATK) return -1;
  switch (q.mv) {
    case M.W: return c < 1.8 ? A.MASH : A.W; case M.E: return A.E; case M.D: return A.D; case M.JW: return A.JFW; case M.JE: return A.JFE;
    case M.S1: return q.mvv ? A.S1E : A.S1W; case M.S2: return q.mvv ? A.S2E : A.S2W; case M.S3: return q.mvv ? A.S3E : A.S3W; case M.U: return A.ULT; default: return -1;
  }
}
export class Bot {
  constructor(i, level = 2, seed = 1, over = null) {
    this.i = i; this.lo = this.lv = { ...LEVELS[level], ...(over || {}) }; this.hi = this.lo.learn > 0 && this.lo.delay > SHARP.delay ? { ...this.lo, ...SHARP } : null; this.s = (seed * 2654435761) | 0 || 7;
    this.ring = []; for (let k = 0; k < RING; k++) this.ring.push(null);
    this.mine = new Int32Array(RING); this.hab = new Float64Array(4 * NA); this.hsum = new Float64Array(4); this.hkey = 0; this.hz = -1; this.reset(); this.log = null; this.slice = 0;
  }
  reset() { this.m = -1; this.t = 0; this.seen = -1; this.aid = 0; this.tech = 0; this.last = -99; this.burstAt = -1; this.pressed = 0; this.job = null; this.cbSeen = 0; this.qa = -1; this.qok = false; this.start = -1; this.dry = 0; this.ohp = -1; }
  r() { let s = this.s; s ^= s << 13; s ^= s >>> 17; s ^= s << 5; this.s = s | 0; return (s >>> 0) / 4294967296; }

  // ghi lại đối thủ vừa ra gì, theo hình ảnh trễ; chuyện cũ nhạt dần
  note(g) {
    const s = this.ring[(g.f - this.lv.delay + 4 * RING) % RING]; if (!s || s.f !== g.f - this.lv.delay || g.f - this.lv.delay < this.start) return;
    const q = s.p[1 - this.i], key = q.st === S.ATK ? 8 + q.aid * 32 + q.mv : q.st === S.GRAB ? 1 : q.st === S.DASH ? 2 : 0; if (key === this.hkey) return; this.hkey = key; if (key === 0) return;
    const c = max(0, gapOf(q, s.p[this.i])) / CELL; if (key === 2) { this.hz = zoneOf(c); return; }   // lướt: chờ xem sau đó ra đòn gì
    const a = actOf(q, c); if (a < 0) return; const w = this.hz; this.hz = -1;
    if (w > 0) this.count(w, a === A.MASH || a === A.W ? A.DW : a === A.E ? A.DE : a === A.D ? A.DD : a === A.THR ? A.DT : a); this.count(zoneOf(c), a);
  }
  count(z, a) { const h = this.hab; for (let k = 0; k < NA; k++) h[z * NA + k] *= 0.88; this.hsum[z] = this.hsum[z] * 0.88 + 1; h[z * NA + a] += 1; }

  // thêm những thói quen rõ rệt vào danh sách đáp trả, kèm mức tin
  expect(g, reps, W) {
    const p = g.p[this.i], o = g.p[1 - this.i], z = zoneOf(max(0, gapOf(o, p)) / CELL), n = this.hsum[z]; W.fill(0); if (!(this.lv.learn > 0) || n < 2 || reps[0] === -1) return 0;
    let tot = 0; for (let a = 0; a < NA; a++) { const w = this.hab[z * NA + a] / n; if (w < 0.2 || !ready(o, p, a)) continue; let k = reps.indexOf(a); if (k < 0) { if (reps.length >= 8) continue; k = reps.length; reps.push(a); } W[k] = w; tot += w; }
    return tot > 0.3 ? min(1, n / 5) * min(1, tot * 1.2) : 0;
  }

  onto() { for (let z = 0; z < 3; z++) { const n = this.hsum[z]; if (n < 4) continue; let x = 0, y = 0; for (let a = 0; a < NA; a++) { const v = this.hab[z * NA + a]; if (v > x) { y = x; x = v; } else if (v > y) y = v; } if (x > 0.8 * n || (n > 6 && x + y > 0.95 * n)) return true; } return false; }

  // Thế trận mà máy "thấy": hình ảnh cũ vài khung, tự đoán phần còn lại
  look(g) {
    const f = g.f, d = min(this.lv.delay, f - this.start), src = this.ring[(f - d) % RING], i = this.i;
    if (d <= 0 || !src || src.f !== f - d) { copyState(EST, g); EST.mute = 1; return EST; }
    copyState(EST, src); EST.mute = 1;
    const keep = EST.p[1 - i].in & DIRS, mash = this.lv.learn > 0 && this.hsum[0] > 3 && this.hab[A.MASH] > 0.7 * this.hsum[0] && gapOf(EST.p[0], EST.p[1]) < 1.8 * CELL && this.r() < 0.5;   // người này cứ sát là đấm: đoán họ đang đấm tiếp
    for (let k = f - d; k < f; k++) { const my = this.mine[(k + 1) % RING], he = mash && k % 3 === 0 ? keep | B.W : keep; if (i === 0) step(EST, my, he); else step(EST, he, my); if (EST.ph !== PH.FIGHT) break; }
    copyFighter(EST.p[i], g.p[i]); EST.fz = 0;   // thân mình thì biết rõ
    return EST;
  }

  pick(g, opts, reps, trust = 0) {
    const n = opts.length, m = reps.length, i = this.i, H = 100;
    for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) MAT[a * 12 + b] = rollout(g, i, opts[a] === -2 ? -1 : opts[a], reps[b], H);
    if (n === 1) return opts[0];
    if (this.r() < this.lv.rnd) return opts[Math.floor(this.r() * n)];
    if (m === 1) { let bi = 0; for (let a = 1; a < n; a++) if (MAT[a * 12] > MAT[bi * 12]) bi = a; return opts[bi]; }
    if (trust > 0 && this.r() < trust * this.lv.learn) { // đã quen bài: chọn cách ăn được nhiều nhất trước thói quen đó
      let sw = 0, bi = 0, bv = -1e9; for (let b = 0; b < m; b++) sw += HABW[b]; const rest = max(0, 1 - sw) / m;
      for (let a = 0; a < n; a++) { let u = 0; for (let b = 0; b < m; b++) u += (HABW[b] + rest) * MAT[a * 12 + b]; u += this.r() * 6; if (u > bv) { bv = u; bi = a; } } return opts[bi];
    }
    const mix = solve(MAT, n, m, 90); let q = this.r(), a = 0;
    // bỏ những lựa chọn gần như không bao giờ dùng
    let tot = 0; for (let k = 0; k < n; k++) { if (mix[k] < 0.04) mix[k] = 0; tot += mix[k]; } q *= tot;
    for (; a < n - 1; a++) { q -= mix[a]; if (q <= 0) break; }
    return opts[a];
  }

  trim(list, n) { while (list.length > n) list.splice(1 + Math.floor(this.r() * (list.length - 1)), 1); return list; }

  decide(g, kind) {
    const e = this.look(g), i = this.i, L = this.lv; this.last = g.f;
    if (kind === 1) { const o = cancels(e, i, OPT); this.trim(o, L.rows); return this.pick(e, o, replies(e, 1 - i, REP, min(3, L.cols), () => this.r())); }
    const o = options(e, i, OPT); this.trim(o, L.rows);
    const q = replies(e, 1 - i, REP, L.cols, () => this.r()), trust = this.expect(e, q, HABW); return this.pick(e, o, q, trust);
  }

  // gọi mỗi khung TRƯỚC khi đẩy luật đấu; trả về nút bấm
  input(g) {
    const k = g.f % RING, i = this.i, p = g.p[i], o = g.p[1 - i];
    if (g.ph !== PH.FIGHT) { this.reset(); this.start = g.f + 1; return 0; }
    this.mood(p, o);
    if (this.start < 0) this.start = g.f;
    if (!this.ring[k]) this.ring[k] = newState(); copyState(this.ring[k], g); if (this.lv.learn > 0) { this.note(g); if (this.hi) this.lv = this.onto() ? this.hi : this.lo; }
    let x = this.think(g, p, o); if (x < 0) x = 0;
    if (o.ch === 5 && p.y === 0 && (x & ~DIRS) === 0) {   // có kịp đổi hướng chặn hay không: quyết một lần cho mỗi cây bút
      const Bk = flip(toward(p, o)), G = guard(g, i, Bk); if (G !== Bk) { if (this.qa !== o.aid) { this.qa = o.aid; this.qok = this.r() < this.lv.turn; } if (x === Bk || x === G) x = this.qok ? G : Bk; }
    }
    this.mine[(g.f + 1) % RING] = x; return x;
  }

  // Lâu quá chưa đánh trúng ai thì sốt ruột: thôi tính xem đối thủ thích đứng đâu, tự tìm về tầm của mình.
  // Không có đoạn này thì gặp người cứ đứng góc sân, máy cũng đứng xa nhìn tới hết giờ
  mood(p, o) {
    if (o.hp < this.ohp) this.dry = 0; else if (gapOf(p, o) > 6.5 * CELL) this.dry++; this.ohp = o.hp; const i = this.i, me = this.lv.style || STYLE[p.ch], he = STYLE[o.ch], h = min(1, max(0, (this.dry - 150) / 200));
    if (h === 0) { PREF[i] = me; PREF[1 - i] = he; return; } HOT[0].pref = me.pref; HOT[0].k = me.k * (1 + h); HOT[0].corner = me.corner; HOT[1].pref = he.pref; HOT[1].k = he.k * (1 - h); HOT[1].corner = he.corner; PREF[i] = HOT[0]; PREF[1 - i] = HOT[1];
  }

  think(g, p, o) {
    const i = this.i, L = this.lv, F = toward(p, o), Bk = flip(F);
    if (g.fz > 0) return this.mine[g.f % RING] & DIRS;
    // bị vật: thoát theo linh cảm
    if (p.st === S.THROWN) { if (this.tech === 0) this.tech = this.r() < L.tech ? 1 + Math.floor(this.r() * 5) : -1; this.m = -1; if (this.tech > 0 && p.sf >= this.tech && !(p.in & B.E)) { this.tech = -1; return B.E; } return 0; }
    this.tech = 0;
    if (hurt(p)) {
      this.m = -1;
      if (p.en >= UNI.burstCost && !p.burst && p.st !== S.HOLD && p.cbN >= 1 && p.cbN !== this.cbSeen) {
        this.cbSeen = p.cbN;
        if (this.r() < L.burst) { const e = this.look(g), a = rollout(e, i, -1, -1, 90); const b = rolloutBurst(e, i); if (b > a + (L.burstAt || 34)) return B.ULT; }
      }
      return Bk;
    }
    this.cbSeen = 0;
    if (p.st === S.DOWN || p.st === S.TECH || p.st === S.BURST || p.st === S.WIN || p.st === S.LOSE || p.st === S.KO) { this.m = -1; return Bk; }
    if (p.st === S.RISE) { if (p.sf === UNI.rise - 3 && this.m < 0) { this.m = this.decide(g, 0); this.t = 0; } if (this.m < 0) return Bk; }
    if (p.st === S.BSTUN) {
      if (p.stop === 0 && p.stun <= 4 && this.m < 0) { this.m = this.decide(g, 0); this.t = 0; }
      if (this.m < 0 || p.stun > 3 || this.m === A.BACK) { if (this.m === A.BACK) this.m = -1; return Bk; }
    }
    if (p.st === S.ATK && this.m < 0) {
      if (p.mv <= M.D && p.hit >= 1 && p.hit <= 2 && this.aid !== p.aid && p.buf === 0) {
        this.aid = p.aid; if (this.r() < L.combo) { const c = this.decide(g, 1); if (c !== -2) { this.m = c; this.t = 0; } }
      } else if (p.ch === 3 && p.mv === M.S1) { if (this.r() < L.combo || p.mph === 1) return auto(g, i); return 0; } else if (p.ch === 0 && p.mv === M.S2 && p.mf === CH[0].s2.s + 2 && p.ch2 > 0 && this.aid !== p.aid) {
        this.aid = p.aid; const e = this.look(g), q = p.mvv ? A.S2W : A.S2E; if (this.pick(e, [-2, q], [-1]) === q) { this.m = q; this.t = 0; }
      } else if (p.ch === 1 && p.mv === M.S2 && p.mf === CH[1].s2.s + 2 && p.cd1 === 0 && this.aid !== p.aid) {
        this.aid = p.aid; const e = this.look(g), c = this.pick(e, [-2, A.S1W, A.S1E], replies(e, 1 - i, REP, min(3, L.cols), () => this.r())); if (c !== -2) { this.m = c; this.t = 0; }
      }
      if (this.m < 0) return p.y > 0 ? 0 : Bk;
    }
    if (free(p) || (p.st === S.DASH && p.sf >= CH[p.ch].dash.can - 1 && this.m < 0) || (p.st === S.LAND && p.sf >= p.sp - 1)) {
      const hold = this.m === A.BACK || this.m === A.BACKL || this.m === A.FWD || this.m === A.WAIT || this.m === A.FW || this.m === A.FT || this.m === A.FE;
      let redo = this.m < 0;
      if (hold && g.f - this.last >= 5) {            // đang đi mà thấy đối thủ đổi ý thì nghĩ lại
        const s = this.ring[(g.f - min(L.delay, g.f - this.start)) % RING];
        if (s) { const q = s.p[1 - i], key = q.st * 100 + q.mv + (q.aid & 1023) * 10000 + objSig(s, 1 - i) * 7; if (key !== this.seen) { this.seen = key; redo = true; } }
      }
      if (redo && (L.lazy === 0 || g.f - this.last > L.lazy || this.r() < 0.05)) { this.m = this.decide(g, 0); this.t = 0; if (this.log) this.log(g, this.m); }
      if (this.m < 0) return this.r() < 0.6 ? Bk : 0;
    }
    if (this.m >= 0) {
      if (p.stop > 0 && this.t === 0 && this.m >= A.W) { // gửi sớm, trò chơi nhớ nút 8 khung
        if (p.stop > 6) return 0;
      }
      const x = drive(g, i, this.m, this.t);
      if (x === -1) { this.m = -1; return p.st === S.ATK || p.y > 0 ? 0 : Bk; }
      const pressBits = x & ~DIRS;
      if (this.t === 0 && pressBits && (p.in & pressBits)) return x & DIRS; // nhả nút ra đã
      this.t++; return x;
    }
    return p.y > 0 ? 0 : Bk;
  }
}
const OPT = [], REP = [], HABW = new Float64Array(12);
function ready(o, p, a) { // chiêu trong thói quen đã hồi xong chưa
  switch (a) { case A.S1W: case A.S1E: return o.cd1 === 0; case A.S2W: case A.S2E: return o.ch === 0 ? o.ch2 > 0 : o.cd2 === 0; case A.S3W: case A.S3E: return o.cd3 === 0; case A.ULT: return o.en >= EMAX; default: return true; }
}
function objSig(g, ow) { let n = 0; for (let k = 0; k < NO; k++) { const b = g.o[k]; if (b.k !== 0 && b.ow === ow) n = (n * 31 + b.k + (b.aid & 255)) & 0xffff; } return n; }
function rolloutBurst(base, i) {
  copyState(SIM, base); SIM.mute = 1; let k = 0; COUNT.roll++;
  for (; k < 90; k++) { const x = k === 0 ? B.ULT : k < 12 && !SIM.p[i].burst ? (k & 1 ? 0 : B.ULT) : auto(SIM, i), y = auto(SIM, 1 - i); if (i === 0) step(SIM, x, y); else step(SIM, y, x); if (SIM.ph !== PH.FIGHT) break; if (k > 30 && calm(SIM)) break; }
  COUNT.frames += k; return value(SIM, i) - 6;
}
