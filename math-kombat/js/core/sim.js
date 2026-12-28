// Luật đấu. Hàm step(g, nút người 1, nút người 2) đẩy trận đi đúng một khung hình (1/60 giây).
// Không dùng Math.random, Math.sin hay số lẻ: cùng nút bấm thì lúc nào, máy nào cũng ra cùng kết quả.
import { CELL, NC, SW, HB, HH, GRAV, JUMP_V, EU, EMAX, ROUND_T, B, S, M, C, K, PH, EV } from './const.js';
import { CH, UNI, MINES, PRIMES, EUREKA, scaleOf, stunLoss, STAGES, SV } from './data.js';
import { newState, clearObj, NO } from './state.js';

// ---------- tiện ích ----------
export function rnd(g, n) {
  let s = g.rng | 0; if (s === 0) s = 0x1234567;
  s ^= s << 13; s ^= s >>> 17; s ^= s << 5; g.rng = s | 0;
  return (s >>> 0) % n;
}
export function isqrt(n) {
  let r = Math.floor(Math.sqrt(n));
  while (r * r > n) r--;
  while ((r + 1) * (r + 1) <= n) r++;
  return r;
}
const abs = (v) => (v < 0 ? -v : v);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
function ev(g, t, p, a, b, c, d) { if (g.mute === 0) g.ev.push({ t, f: g.f, p, a: a | 0, b: b | 0, c: c | 0, d: d | 0 }); }

export const cellOf = (x) => clamp(Math.floor(x / CELL), 0, NC - 1); // số thứ tự ô, tính từ 0 (ô ghi số k có thứ tự k-1)
const cellFace = (p) => (p.face > 0 ? clamp(Math.floor(p.x / CELL), 0, NC - 1) : clamp(Math.ceil(p.x / CELL) - 1, 0, NC - 1));
const cellMid = (k) => k * CELL + CELL / 2;
export const isMinus = (p, q) => PRIMES[p.prime] % 4 === 3 && PRIMES[q.prime] % 4 === 3;
// Fermat đang "lùi vô hạn": người nhỏ lại nên đòn cao bay qua đầu
export const small = (v) => v.ch === 5 && v.st === S.ATK && v.mv === M.S3 && v.mph === 0 && v.mf >= 3;
export const tall = (v) => (small(v) ? CH[5].s3.h : HH);
export const guardOff = (v) => v.tog > 0 && ((Math.floor((CH[4].s2.dur - v.tog) / CH[4].s2.half) & 1) === 1);

// ---------- mô tả một cú đánh ----------
function mkH() {
  return { raw: 0, full: 0, aid: 0, cast: 0, dir: 0, cls: 0, unb: 0, hs: 0, bs: 0, kv: 0, kf: 0, lvy: 0, lvx: 0, kd: 0,
    stop: 0, astop: 0, x: 0, y: 0, proj: 0, note: 0, hold: 0, src: 'dW', dz: 0, mine: 0, sd: 0, mel: 0, rev: 0, nochip: 0, spread: 0, cont: 0, fin: 0, bkv: 0, rear: 0 };
}
let lastTotal = 0;   // tổng sát thương của chiêu nhiều nhịp, tính ngay ở nhịp đầu
const HM = [mkH(), mkH()], HO = mkH();
function rst(h, raw, cls, src, aid) {
  h.raw = raw; h.full = 0; h.aid = aid; h.cast = aid; h.dir = 0; h.cls = cls; h.unb = 0; h.hs = 18; h.bs = 12; h.kv = 60; h.kf = 8;
  h.lvy = 0; h.lvx = 0; h.kd = 0; h.stop = 8; h.astop = 0; h.x = 0; h.y = 0; h.proj = 0; h.note = 0; h.hold = 0; h.src = src;
  h.dz = 0; h.mine = 0; h.sd = 0; h.mel = 0; h.rev = 0; h.nochip = 0; h.spread = 0; h.cont = 0; h.fin = 0; h.bkv = 0; h.rear = 0;
  return h;
}
// Vùng đánh của tay chân trong khung này
const MB = [{ on: 0, x0: 0, x1: 0, y0: 0, y1: 0, ph: 0 }, { on: 0, x0: 0, x1: 0, y0: 0, y1: 0, ph: 0 }];
function box(i, p, rg, y0, y1, both, ph) {
  const m = MB[i]; m.on = 1; m.ph = ph | 0;
  const front = HB + rg;
  if (both) { m.x0 = p.x - front; m.x1 = p.x + front; } else if (p.face > 0) { m.x0 = p.x - 300; m.x1 = p.x + front; } else { m.x0 = p.x - front; m.x1 = p.x + 300; }
  m.y0 = p.y + y0; m.y1 = p.y + y1;
}

function spawn(g, k, ow, x, y) {
  for (let i = 0; i < NO; i++) {
    const o = g.o[i];
    if (o.k === 0) { clearObj(o); o.k = k; o.ow = ow; o.x = x; o.y = y; return o; }
  }
  // hết chỗ: thay vật thể cũ nhất
  let bi = 0; for (let i = 1; i < NO; i++) if (g.o[i].t > g.o[bi].t) bi = i;
  const o = g.o[bi]; clearObj(o); o.k = k; o.ow = ow; o.x = x; o.y = y; return o;
}
function killOwn(g, ow, kind) { for (let i = 0; i < NO; i++) { const o = g.o[i]; if (o.k === kind && o.ow === ow) clearObj(o); } }

// ---------- mất máu, năng lượng, chặn ----------
function gainEn(p, v) { p.en = Math.min(EMAX, p.en + v); }

function loseHp(g, vi, amt, ai, src) {
  const v = g.p[vi], a = g.p[ai];
  if (amt <= 0) return 0;
  if (amt > v.hp) amt = v.hp;
  v.hp -= amt;
  gainEn(a, amt * 2); gainEn(v, amt);
  if (src) a[src] += amt;
  const c = CH[2].s3;
  if (v.ch === 2 && v.linkT > 0 && v.linkS === 0) {         // dấu +: Gauss mất máu thì đối thủ cũng mất
    const x = Math.min(Math.floor(amt * c.pct / 100), a.hp - 1);
    if (x > 0) { a.hp -= x; v.d3 += x; ev(g, EV.LINK, ai, x, 0); }
  }
  if (a.ch === 2 && a.linkT > 0 && a.linkS === 1) {         // dấu -: Gauss gây sát thương thì hồi máu
    const x = Math.min(Math.floor(amt * c.pct / 100), CH[a.ch].hp - a.hp);
    if (x > 0) { a.hp += x; a.d3 += x; ev(g, EV.LINK, ai, x, 1); }
  }
  return amt;
}

export function holdsBack(v, o, rear = 0) {   // rear: đòn tới từ sau lưng, phải giữ hướng ngược lại mới chặn được
  const h = v.in & (B.L | B.R);
  if (v.rev > 0) return h !== 0;
  const away = v.x < o.x ? B.L : v.x > o.x ? B.R : (v.face > 0 ? B.L : B.R);
  return rear === 0 ? h === away : h !== 0 && h !== away;
}
function canBlock(v, o, rear = 0) {
  if (v.y > 0) return false;
  if (v.st === S.BSTUN) return true;
  if (v.st !== S.IDLE && v.st !== S.WALK && v.st !== S.LAND) return false;
  return holdsBack(v, o, rear);
}

function endCombo(g, p) {
  if (p.cbN > 1) ev(g, EV.COMBOEND, p === g.p[0] ? 0 : 1, p.cbN, p.cbTot);
  p.cbN = 0; p.cbAid = 0; p.cbAid2 = 0; p.cbRaw = 0; p.cbDealt = 0; p.cbPrev = 0; p.cbTot = 0; p.jug = 0; p.lau = 0; p.mined = 0; p.cbMul = 0; p.kd = 0; p.cbHits = 0;
}

// Euler: mỗi chiêu chạm đối thủ nhân chữ số với 3, về lại 1 thì mọi chiêu hồi xong
function eulerTick(g, i, a, cast) {
  if (a.ch !== 1 || a.digAid === cast) return;
  a.digAid = cast; a.dig = (a.dig + 1) & 3;
  if (a.dig === 0) { a.cd1 = 0; a.cd2 = 0; a.cd3 = 0; }
  ev(g, EV.DIGIT, i, a.dig);
}
function interrupt(g, vi, v) {
  v.mv = 0; v.mf = 0; v.mph = 0; v.hit = 0; v.vx = 0;
  if (v.ch === 4) for (let k = 0; k < NO; k++) { const b = g.o[k]; if (b.k === K.BELL && b.ow === vi && b.c === 0) clearObj(b); }   // cửa chuồng đã sập thì không dừng được nữa
  if (v.ch === 5) for (let k = 0; k < NO; k++) { const b = g.o[k]; if (b.k === K.QUILL && b.ow === vi) { ev(g, EV.FER, vi, 9, b.x, b.y); clearObj(b); } }   // bị đánh trúng thì rơi bút
}

export const PROBE = { hit: null };   // chỉ dùng khi đo cân bằng
// Kết quả: 0 hụt, 1 trúng, 2 bị chặn, 3 bị phản, 4 vào khiên, 5 xuyên qua
export function hitFighter(g, ai, vi, h) {
  const r = hitCore(g, ai, vi, h);
  if (PROBE.hit !== null && g.mute === 0 && r !== 0) PROBE.hit(g, ai, h, r);
  return r;
}
function hitCore(g, ai, vi, h) {
  const a = g.p[ai], v = g.p[vi], st = v.st;
  if (g.ph !== PH.FIGHT) return 0;
  if (st === S.DOWN || st === S.RISE || st === S.THROWN || st === S.KO || st === S.BURST || st === S.TECH) return 0;
  if (v.inv > 0) return 0;
  const inCombo = st === S.HSTUN || st === S.AIRHIT || st === S.HOLD;
  const newInst = !inCombo || (h.cont === 0 && v.cbAid !== h.aid && v.cbAid2 !== h.aid);
  if (st === S.AIRHIT && newInst && v.jug >= UNI.jugMax) return 0;
  if (h.mine && inCombo && v.mined) return 0;
  if (h.sd === 0) h.sd = v.x >= a.x ? 1 : -1;
  if (h.x === 0) { h.x = v.x - h.sd * 700; h.y = v.y + 3000; }

  // Hàm Dirichlet: đòn lẻ xuyên qua, đòn chẵn trúng
  if (v.flick > 0) {
    if (v.flkAid !== h.aid) { v.flkAid = h.aid; v.flickN++; }
    if (v.flickN & 1) { ev(g, EV.PHASE, vi, v.x, v.y); return 5; }
  }
  const full = h.full > 0 ? h.full : h.raw;

  // Căn hai vô tỉ: đỡ được mọi đòn trừ Vật, lướt chéo ra sau lưng rồi đánh trả
  if (v.ch === 0 && st === S.ATK && v.mv === M.S3 && v.mph === 0 && v.mf >= 2 && v.mf < 2 + CH[0].s3.act) {
    const near = abs(v.x - a.x) - 2 * HB <= CH[0].s3.reach;
    v.mph = near ? 1 : 2; v.mf = 0; v.inv = near ? 16 : 10; v.nomul = CH[0].s3.buff; v.stop = 0;
    if (near && a.st !== S.THROWN) a.stop = Math.max(a.stop, 13);
    eulerTick(g, ai, a, h.cls > 0 ? h.cast : a.digAid);
    ev(g, EV.PARRY, vi, 0, near ? 1 : 0, v.x, v.y);
    return 3;
  }
  // Tích vô hướng: trả lại theo cos của góc lệch
  if (v.ch === 3 && st === S.ATK && v.mv === M.S2 && v.mph === 0 && v.mf >= 2 && v.mf < 2 + CH[3].s2.act) {
    const dd = abs(v.sp - h.dir);
    if (dd < 2) {
      const c = CH[3].s2, back = Math.min(c.cap, Math.floor(full * (dd === 0 ? 100 : 70) / 100)), keep = dd === 0 ? 0 : Math.floor(full * 30 / 100);
      v.mph = 1; v.mf = 0; v.inv = 14; v.stop = 8;
      ev(g, EV.PARRY, vi, 1, dd, v.sp, back);
      if (keep > 0) { loseHp(g, vi, keep, ai, h.src); ev(g, EV.HIT, vi, h.x, h.y, keep, 8); }
      if (a.st !== S.DOWN && a.st !== S.RISE && a.inv === 0) {
        const k = HO2; rst(k, back, 1, 'd2', ++g.aidSeq); k.hs = h.proj ? 16 : c.hs; k.kv = h.proj ? 0 : 110; k.kf = 10; k.stop = 8; k.unb = 1; k.sd = a.x >= v.x ? 1 : -1; k.proj = 1;
        const sh = a.sh, fl = a.flick; a.sh = 0; a.flick = 0;  // mũi tên phản không bị khiên của chính người đánh cản
        hitFighter(g, vi, ai, k); a.sh = sh; a.flick = fl;
      }
      return 3;
    }
  }

  // Chặn
  if (canBlock(v, a, h.rear)) {
    let ok = h.unb === 0;
    if (ok && guardOff(v)) { ok = false; ev(g, EV.FLICK, vi, 1); }
    if (ok && a.ch === 4 && a.blk >= CH[4].sure && a.blkAid !== h.aid) { ok = false; ev(g, EV.FLICK, vi, 2); }
    if (ok) {
      if (v.chAid !== h.aid) { v.chAid = h.aid; v.chRaw = 0; v.chDealt = 0; }
      v.chRaw += h.raw;
      const pc = h.nochip ? 0 : h.cls === 0 ? 0 : h.cls === 1 ? UNI.chipS : UNI.chipU;
      const tot = Math.floor(v.chRaw * pc / 100), chip = tot - v.chDealt; v.chDealt = tot;
      if (chip > 0) loseHp(g, vi, chip, ai, h.src);
      v.st = S.BSTUN; v.sf = 0; v.stun = h.bs; v.kv = h.sd * (h.bkv || h.kv); v.kf = h.kf; v.kmel = h.mel; v.stop = h.hold ? 2 : Math.max(3, h.stop - 2); v.vx = 0;
      v.face = a.x >= v.x ? 1 : -1;
      if (h.mel) a.stop = v.stop;
      if (a.ch === 4 && a.blkAid !== h.aid) { a.blkAid = h.aid; a.blk = Math.min(CH[4].sure, a.blk + 1); ev(g, EV.CHAIN, ai, a.blk, 1); }
      if (h.cls > 0) eulerTick(g, ai, a, h.cast);
      ev(g, EV.BLOCK, vi, h.x, h.y, chip, h.cls);
      return 2;
    }
  }

  // Khiên đa diện
  if (v.sh > 0) {
    const c = CH[1].s3, dmg = Math.floor(full * c.keep / 100);
    if (v.shAid !== h.aid) { v.shAid = h.aid; v.sh--; }
    loseHp(g, vi, dmg, ai, h.src);
    v.stop = 4; if (h.mel) a.stop = 6;
    ev(g, EV.SHIELD, vi, v.sh, dmg, h.x, h.y);
    if (v.sh === 0) shieldPop(g, vi, ai);
    return 4;
  }
  // Húc vai: một đòn không làm Cauchy khựng
  if (v.ch === 3 && st === S.DASH && v.mph === 0 && v.sf >= 3 && h.cls < 2 && !h.hold) {
    v.mph = 1;
    const dmg = loseHp(g, vi, Math.floor(full * CH[3].dash.armor / 100), ai, h.src);
    v.stop = 5; if (h.mel) a.stop = 7;
    ev(g, EV.ARMOR, vi, h.x, h.y, dmg);
    return 4;
  }
  // Chiêu cuối của Cauchy: đã vung tay túm thì đòn thường và chiêu không làm khựng, chỉ Vật, bị giữ chân hoặc chiêu cuối khác mới phá được
  if (v.ch === 3 && st === S.ATK && v.mv === M.U && v.mph === 0 && v.mf <= CH[3].u.s + 4 && h.cls < 2 && !h.hold) {
    const dmg = loseHp(g, vi, Math.floor(h.raw * CH[3].u.armor / 100), ai, h.src);
    v.stop = 4; if (h.mel) a.stop = 7;
    ev(g, EV.ARMOR, vi, h.x, h.y, dmg);
    return 4;
  }

  // ----- trúng đòn -----
  if (!inCombo) endCombo(g, v);
  if (newInst) {
    v.cbPrev = v.cbN > 0 ? v.cbDealt : 0;
    v.cbN++; v.cbAid2 = v.cbAid; v.cbAid = h.aid; v.cbRaw = 0; v.cbDealt = 0; v.cbNum = 1; v.cbDen = 1; v.cbBon = 0;
    if (a.ch === 2) { a.chain = Math.min(CH[2].max, a.chain + 1); a.chainT = CH[2].fade; ev(g, EV.CHAIN, ai, a.chain, 0); }
    if (v.ch === 2 && v.chain > 0) { v.chain >>= 1; ev(g, EV.CHAIN, vi, v.chain, 0); }
    if (v.nomul > 0) { ev(g, EV.NOMUL, vi); } else {
      if (a.ch === 0 && (v.cbN & 1) && v.cbN >= 3 && v.cbN <= 7) { v.cbBon = (v.cbN * v.cbN + 1) >> 1; ev(g, EV.MARK, ai, 9, v.cbN, v.cbBon); }
      if (a.ch === 2 && v.cbN <= CH[2].bonHits) v.cbBon = CH[2].add * a.chain;
      if (h.note === 0 && h.cls < 2 && v.cbMul === 0 && (v.m32 > 0 || v.m43 > 0)) {   // mỗi combo chỉ được nhân tỉ số một lần
        v.cbMul = 1;
        if (v.m32 > 0 && v.m43 > 0) { v.cbNum = 2; v.cbDen = 1; } else if (v.m32 > 0) { v.cbNum = 3; v.cbDen = 2; } else { v.cbNum = 4; v.cbDen = 3; }
        ev(g, EV.MARK, vi, 3, v.cbNum, v.cbDen); v.m32 = 0; v.m43 = 0;
      }
    }
    if (a.ch === 4) { a.blk = 0; a.blkAid = 0; }
    if (a.ch === 5 && h.cls < 2) addPage(g, ai);
    a.hits++;
  }
  v.cbHits++;
  let sc = scaleOf(v.cbN); if (h.cls === 2 && sc < 50) sc = 50;
  let dmg;
  if (h.cont) dmg = h.raw;                                    // nhịp sau của chiêu đã tính tổng từ nhịp đầu
  else if (!newInst && v.cbAid !== h.aid) dmg = Math.floor(h.raw * sc / 100);
  else {
    v.cbRaw += h.spread ? h.full : h.raw;
    let tot = Math.floor((Math.floor(v.cbRaw * v.cbNum / v.cbDen) + v.cbBon) * sc / 100);
    if (v.ch === 3 && v.cbN >= 2) {                           // dãy Cauchy: lần mất máu sau không vượt lần trước quá ε
      const lim = v.cbPrev + Math.floor(CH[3].eps / (v.cbN - 1));
      if (tot > lim) { tot = lim; if (v.cbDealt < lim) ev(g, EV.CLAMP, vi, v.cbN, lim); }
    }
    dmg = Math.max(0, tot - v.cbDealt); v.cbDealt = Math.max(v.cbDealt, tot);
    if (h.spread) { lastTotal = dmg; dmg = Math.floor(dmg / h.spread); }
  }
  v.cbTot += dmg; if (v.cbTot > a.best) a.best = v.cbTot;

  if (a.ch === 3 && v.orbT > 0 && h.src !== 'dX') { v.orb += dmg; ev(g, EV.ORB, vi, v.orb, 0); } else if (v.ch === 3 && v.splitT > 0) {
    const later = dmg >> 1; loseHp(g, vi, dmg - later, ai, h.src); pend(v, later);
  } else loseHp(g, vi, dmg, ai, h.src);

  if (h.cls > 0) eulerTick(g, ai, a, h.cast);
  if (h.note === 1) v.m32 = CH[0].s2.mark; else if (h.note === 2) v.m43 = CH[0].s2.mark;
  if (h.rev) {                                               // quay 180°: hai lần thì trở lại như cũ
    if (v.rev > 0) { v.rev = 0; ev(g, EV.MARK, vi, 5, 0); } else if (v.revImm === 0) { v.rev = CH[1].s1.rev; v.revImm = CH[1].s1.rev + CH[1].s1.imm; ev(g, EV.MARK, vi, 5, 1); }
  }

  if (h.cont && h.hold === 1 && st !== S.HOLD) { ev(g, EV.HIT, vi, h.x, h.y, dmg, h.cls + 4); return 1; }
  interrupt(g, vi, v);
  v.stop = h.stop; if (h.mel) a.stop = h.astop > 0 ? h.astop : h.stop;
  if (v.y === 0) v.face = -h.sd;
  v.sf = 0; v.sp = 0; v.kf = 0;
  const air = v.y > 0 || st === S.AIRHIT;
  if (h.mine) v.mined = 1;
  if (h.hold) { v.st = S.HOLD; v.stun = h.hs; v.sp = h.hold === 2 ? 1 : 0; v.vy = 0; if (air && newInst) v.jug = Math.min(UNI.jugMax, v.jug + 2); } else if (h.lvy > 0 && v.lau === 0) {
    v.st = S.AIRHIT; v.vy = h.lvy; v.vx = h.sd * h.lvx; v.lau = 1; v.jug = h.fin ? UNI.jugMax : UNI.jugAt[Math.min(4, v.cbN)]; if (v.y === 0) v.y = 1; v.kd = h.kd;
    ev(g, EV.LAUNCH, vi, v.x, v.y);
  } else if (air) {
    v.st = S.AIRHIT; if (h.kd) v.jug = UNI.jugMax; else if (newInst) v.jug++;
    v.vy = h.kd ? 200 : Math.max(120, 300 - 45 * v.jug); v.vx = h.sd * (h.kd ? 110 : 55); if (v.y === 0) v.y = 1;
  } else if (h.kd || h.lvy > 0) {
    v.st = S.AIRHIT; v.vy = 300; v.vx = h.sd * 100; v.y = 1; v.jug = UNI.jugMax;
  } else {
    v.st = S.HSTUN; v.stun = Math.max(8, (h.dz ? h.dz : h.hs) - stunLoss(v.cbN)); v.sp = h.dz ? 1 : 0; v.kv = h.sd * h.kv; v.kf = h.kf; v.kmel = h.mel;
  }
  ev(g, EV.HIT, vi, h.x, h.y, dmg, h.cls + (h.hold ? 4 : 0));
  if (h.dz) ev(g, EV.MARK, vi, 7, 1);
  return 1;
}
const HO2 = mkH();
function addPage(g, i) { for (let k = 0; k < NO; k++) { const b = g.o[k]; if (b.k === K.LEM && b.ow === i && b.a < CH[5].u.max && b.t < CH[5].u.years) { b.a++; ev(g, EV.FER, i, 5, b.a, g.p[1 - i].x); return; } } }

function pend(v, d) {
  if (d <= 0) return;
  const T = CH[3].s3.split;
  if (v.pD3 > 0 && v.pT3 > T - 20) { v.pD3 += d; return; }
  if (v.pD0 > 0) { v.pD1 += v.pD0; if (v.pT1 === 0) v.pT1 = v.pT0; }
  v.pT0 = v.pT1; v.pD0 = v.pD1; v.pT1 = v.pT2; v.pD1 = v.pD2; v.pT2 = v.pT3; v.pD2 = v.pD3; v.pT3 = T; v.pD3 = d;
}
function pendTick(g, vi, v) {
  for (let k = 0; k < 4; k++) {
    const T = 'pT' + k, D = 'pD' + k;
    if (v[T] > 0 && --v[T] === 0 && v[D] > 0) {
      const d = v[D]; v[D] = 0;
      if (canBlock(v, g.p[1 - vi])) ev(g, EV.SPLIT, vi, d, 1);
      else { loseHp(g, vi, d, 1 - vi, 'dX'); ev(g, EV.SPLIT, vi, d, 0); }
    }
  }
}

function shieldPop(g, vi, ai) {
  const c = CH[1].s3, v = g.p[vi], a = g.p[ai];
  v.shT = 0; v.sh = 0;
  ev(g, EV.SHIELDPOP, vi, v.shV);
  if (abs(a.x - v.x) <= HB + c.rad && abs(a.y - v.y) < HH) {
    const h = HO3; rst(h, v.shV ? c.bE : c.bW, 1, 'd3', ++g.aidSeq); h.hs = 26; h.bs = 16; h.kv = 200; h.kf = 12; h.stop = 6; h.cast = v.digAid; h.dir = 0; h.proj = 1;
    hitFighter(g, vi, ai, h);
  }
}
const HO3 = mkH();

// ---------- đọc nút bấm ----------
function readInput(g, p, o, inp) {
  const dn = inp & ~p.in, f = g.f; p.in = inp;
  if (dn & B.L) { p.tL2 = p.tL; p.tL = f; }
  if (dn & B.R) { p.tR2 = p.tR; p.tR = f; }
  if (dn & B.U) p.tU = f;
  if (dn & B.D) { p.tD2 = p.tD; p.tD = f; }
  if (dn & B.E) p.eT = f;
  let c = 0;
  const right = o.x > p.x || (o.x === p.x && p.face > 0);
  if (dn & B.ULT) c = C.ULT;
  else if (dn & B.S1W) c = C.S1W; else if (dn & B.S1E) c = C.S1E;
  else if (dn & B.S2W) c = C.S2W; else if (dn & B.S2E) c = C.S2E;
  else if (dn & B.S3W) c = C.S3W; else if (dn & B.S3E) c = C.S3E;
  else if (dn & (B.W | B.E)) {
    const w = dn & B.W, e = dn & B.E;
    if ((w && e) || (w && f - p.tE <= 3 && p.tE > 0) || (e && f - p.tW <= 3 && p.tW > 0)) c = C.ULT;
    else {
      const tf = right ? p.tR : p.tL, tb = right ? p.tL : p.tR, ve = e ? 1 : 0;
      if (p.tD > 0 && p.tD2 > 0 && f - p.tD <= 14 && p.tD - p.tD2 <= 16 && p.tD >= tf && p.tD >= tb && p.cd3 === 0) { c = C.S3W + ve; p.tD = 0; p.tD2 = 0; } else if (p.tD > 0 && tf >= p.tD && tf > tb && f - tf <= 14 && tf - p.tD <= 16 && p.cd1 === 0) { c = C.S1W + ve; p.tD = 0; } else if (p.tD > 0 && tb >= p.tD && tb > tf && f - tb <= 14 && tb - p.tD <= 16 && ready2(p)) { c = C.S2W + ve; p.tD = 0; } else if (e && (inp & B.D)) c = C.D;
      else c = e ? C.E : C.W;
    }
    if (w) p.tW = f; if (e) p.tE = f;
  } else if (dn & B.DASH) {
    const bk = right ? B.L : B.R; c = (inp & bk) ? C.BDASH : C.DASH;
  } else if (dn & (B.L | B.R)) {
    const d2 = dn & B.R ? p.tR2 : p.tL2;
    if (d2 > 0 && f - d2 <= 14) {
      const toward = ((dn & B.R) !== 0) === right; c = toward ? C.DASH : C.BDASH; p.tL2 = 0; p.tR2 = 0;
    }
  }
  if (c !== 0) { p.buf = c; p.bufT = UNI.cdBuf; }
}
const ready2 = (p) => (p.ch === 0 ? p.ch2 > 0 : p.cd2 === 0);

// Vị trí hai người ở đầu khung: ai cũng nhìn đối thủ ở cùng một thời điểm nên đứng bên nào cũng như nhau
const OX = [0, 0], OT = [0, 0];
// Việc tác động lên đối thủ được dời tới sau khi cả hai đã cập nhật
const LATE = [0, 0], POP = [0, 0];

// ---------- ra đòn ----------
function toIdle(p) { p.st = S.IDLE; p.sf = 0; p.mv = 0; p.mf = 0; p.mph = 0; p.vx = 0; p.hit = 0; p.wc = 0; p.sp = 0; }

function startMove(g, i, p, o, mv, v) {
  const wc = mv === M.W ? p.wc + 1 : 0;
  // lướt rồi đánh thì còn đà trượt thêm một chút
  if (p.st === S.DASH && mv <= M.D) { p.kv = p.cdir * 130; p.kf = 7; } else p.kf = 0;
  p.st = S.ATK; p.sf = 0; p.mv = mv; p.mvv = v; p.mf = 1; p.mph = 0; p.hit = 0; p.hph = 0; p.sp = 0; p.wc = wc; p.aid = ++g.aidSeq;
  if (p.y === 0) { p.vx = 0; const ox = OX[1 - i]; if (ox !== p.x) p.face = ox > p.x ? 1 : -1; }
  p.buf = 0; p.aux = p.x; p.auy = p.y;
  if (mv >= M.S1) {
    ev(g, EV.CAST, i, mv, v);
    const d = CH[p.ch];
    if (g.noCd === 0) {
      if (mv === M.S1) p.cd1 = d.s1.cd; else if (mv === M.S3) p.cd3 = d.s3.cd;
      else if (mv === M.S2) { if (p.ch === 0) { p.ch2--; if (p.ch2t === 0) p.ch2t = d.s2.cd; } else p.cd2 = d.s2.cd; }
    }
    if (mv === M.U) {
      if (g.infEn === 0) p.en = 0;
      p.nU++; if (p.ch !== 3) superFlash(g, i, v);           // Cauchy: chỉ dừng hình khi túm được
      if (p.ch === 4) killOwn(g, i, K.MINE);
    }
  } else ev(g, EV.WHOOSH, i, mv, p.wc);
}

function superFlash(g, i, v) { g.fz = UNI.freeze; g.fzBy = i; ev(g, EV.SUPER, i, v); }

const throwable = (o) => o.y === 0 && o.inv === 0 && o.tinv === 0 && (o.st === S.IDLE || o.st === S.WALK || o.st === S.LAND || o.st === S.ATK || o.st === S.DASH || o.st === S.BDASH || o.st === S.GRAB);

// ctx 0: đang rảnh, 1: nối từ đòn đang trúng
function tryCmd(g, i, p, o, ctx) {
  const c = p.buf;
  switch (c) {
    case C.ULT: {
      if (p.en < EMAX) { p.buf = 0; if (ctx === 0) ev(g, EV.NOPE, i, 1); return false; }
      let v = 0;
      if (p.ch === 3) {
        const h = p.in & (B.L | B.R), fw = p.face > 0 ? B.R : B.L;
        v = h === fw ? 1 : h !== 0 ? 0 : (p.hp < o.hp ? 0 : 1);
        if (v === 0 && p.hp >= o.hp) v = 1;
      }
      startMove(g, i, p, o, M.U, v); return true;
    }
    case C.S1W: case C.S1E:
      if (p.cd1 > 0) { p.buf = 0; if (ctx === 0) ev(g, EV.NOPE, i, 0); return false; }
      startMove(g, i, p, o, M.S1, c - C.S1W); return true;
    case C.S2W: case C.S2E:
      if (!ready2(p)) { p.buf = 0; if (ctx === 0) ev(g, EV.NOPE, i, 0); return false; }
      startMove(g, i, p, o, M.S2, c - C.S2W); return true;
    case C.S3W: case C.S3E:
      if (p.ch === 3 && o.orbT > 0) { p.buf = 0; POP[i] = 1; return false; }
      if (p.cd3 > 0) { p.buf = 0; if (ctx === 0) ev(g, EV.NOPE, i, 0); return false; }
      startMove(g, i, p, o, M.S3, c - C.S3W); return true;
    case C.D: startMove(g, i, p, o, M.D, 0); return true;
    case C.E: {
      const ox = OX[1 - i], fw = ox > p.x || (ox === p.x && p.face > 0) ? B.R : B.L, gap = abs(ox - p.x) - 2 * HB;
      if (ctx === 0 && (p.in & fw) && gap <= CH[p.ch].thr.rg && OT[1 - i]) {
        p.st = S.GRAB; p.sf = 0; p.mv = M.T; p.mvv = 0; p.mf = 1; p.mph = 0; p.vx = 0; p.hit = 0; p.wc = 0; p.buf = 0; p.aid = ++g.aidSeq;
        ev(g, EV.WHOOSH, i, M.T, 0); return true;
      }
      startMove(g, i, p, o, M.E, 0); return true;
    }
    case C.W: startMove(g, i, p, o, M.W, 0); return true;
    case C.DASH: case C.BDASH: {
      if (ctx !== 0) return false;
      let fwd = c === C.DASH; if (p.rev > 0) fwd = !fwd;
      p.st = fwd ? S.DASH : S.BDASH; p.sf = 0; p.mph = 0; p.vx = 0; p.buf = 0; p.cdir = fwd ? p.face : -p.face; p.aux = p.x;
      const d = CH[p.ch]; if (!fwd) p.inv = d.bdash.inv;
      ev(g, EV.DASH, i, fwd ? 1 : 0, p.x, p.cdir); return true;
    }
    default: return false;
  }
}

function tryCancel(g, i, p, o) {
  if (p.buf === 0 || (p.hit !== 1 && p.hit !== 2)) return false;
  const c = p.buf, mv = p.mv;
  if (c === C.DASH || c === C.BDASH) return false;
  if (mv === M.W) { if (c === C.W && p.wc >= UNI.wMax) return false; } else if (mv === M.E || mv === M.D) { if (c <= C.D) return false; } else return false;
  return tryCmd(g, i, p, o, 1);
}

// Cauchy cho quả cầu nổ: cả tổng thành một đòn duy nhất
function popOrb(g, vi, ai) {
  const v = g.p[vi], dmg = v.orb; v.orbT = 0; v.orb = 0;
  ev(g, EV.ORB, vi, dmg, 1);
  if (dmg <= 0) return;
  const got = loseHp(g, vi, dmg, ai, 'd3');
  if (v.st === S.DOWN || v.st === S.RISE || v.st === S.THROWN || v.st === S.BURST || v.st === S.KO) return;
  const air = v.y > 0;
  const inCombo = v.st === S.HSTUN || v.st === S.AIRHIT || v.st === S.HOLD;
  if (!inCombo) endCombo(g, v); else if (v.cbN > 0) v.cbN++;   // quả cầu nổ cũng tính là một đòn trong combo
  interrupt(g, vi, v); v.sf = 0; v.sp = 0; v.stop = 9; v.kf = 0;
  if (air) { v.st = S.AIRHIT; v.vy = 260; v.vx = 0; v.jug++; } else { v.st = S.HSTUN; v.stun = CH[3].s3.hs; }
  ev(g, EV.BOOM, ai, 27, v.x, v.y + 2600, got);
}

function slide(p, len, dur, f) { return Math.floor(len * f / dur) - Math.floor(len * (f - 1) / dur); }

// ---------- từng chiêu ----------
function normalTick(g, i, p, o, n, src) {
  const f = p.mf;
  if (p.kf > 0) { p.kf--; p.x += p.kv; }
  if (f > n.s && f <= n.s + n.a && p.hit === 0) {
    const h = rst(HM[i], n.d, 0, src, p.aid);
    h.hs = n.a + n.r - 1 + n.hit; h.bs = n.a + n.r - 1 + n.blk; h.kv = n.kv; h.bkv = n.bkv; h.kf = n.kf; h.stop = n.stop; h.dir = n.dir; h.mel = 1;
    if (n.lvy) { h.lvy = n.lvy; h.lvx = n.lvx; }
    box(i, p, n.rg, n.y0, n.y1, n.both, 0);
  }
  if (tryCancel(g, i, p, o)) return;
  if (f >= n.s + n.a + n.r) toIdle(p);
}
function airNormal(g, i, p, n) {
  const f = p.mf;
  if (f > n.s && f <= n.s + n.a && p.hit === 0) {
    const h = rst(HM[i], n.d + (p.ch === 5 && p.mvv ? CH[5].hov.add : 0), 0, 'dJ', p.aid);
    h.hs = n.hs; h.bs = n.bs; h.kv = n.kv; h.kf = n.kf; h.stop = n.stop; h.dir = n.dir; h.mel = 1;
    box(i, p, n.rg, n.y0, n.y1, 0, 0);
  }
}
function fall(p) { p.vy -= GRAV; p.y += p.vy; p.x += p.vx; if (p.y <= 0) { p.y = 0; p.vy = 0; p.vx = 0; return true; } return false; }

const SPEC = [
  // ===== PYTHAGORAS =====
  {
    s1(g, i, p, o, d) {
      const c = d.s1, f = p.mf - c.s;
      if (p.mph === 0) {
        if (f < 1) return;
        if (p.mvv === 0) {                    // hai cạnh góc vuông: 3 ô ngang (9 khung) rồi 4 ô lên (12 khung)
          if (f <= 9) {
            p.x += p.face * 400;
            if (!(p.hph & 1)) { const h = rst(HM[i], c.dW, 1, 'd1', p.aid); h.full = c.dW * 2; h.hs = 26; h.bs = 18; h.kv = 30; h.kf = 5; h.stop = 5; h.mel = 1; box(i, p, c.rgW, 600, 4400, 0, 1); }
          } else {
            p.y += 400; if (p.y > 0 && f === 10) p.y = 400;
            if (!(p.hph & 2)) { const h = rst(HM[i], c.dW, 1, 'd1', p.aid); h.full = c.dW * 2; h.dir = 1; h.hs = 26; h.bs = 18; h.kv = 40; h.kf = 6; h.stop = 8; h.lvy = c.lvy; h.lvx = c.lvx; h.mel = 1; box(i, p, c.rgE, -600, 5000, 0, 2); }
          }
          if (f >= 21) { p.mph = 1; p.vx = p.face * 40; p.vy = 0; }
        } else {                              // cạnh huyền: 5 ô trong 15 khung
          p.x += p.face * 240; p.y += 320;
          if (p.hph === 0) { const h = rst(HM[i], c.dE, 1, 'd1', p.aid); h.dir = 1; h.hs = 26; h.bs = 18; h.kv = 70; h.kf = 8; h.stop = 9; h.lvy = c.lvy; h.lvx = c.lvx; h.mel = 1; box(i, p, c.rgE, 300, 5000, 0, 1); }
          if (f >= 15) { p.mph = 1; p.vx = p.face * 60; p.vy = 60; }
        }
      } else if (p.mph === 1) {
        if (fall(p)) { p.mph = 2; p.mf = 0; ev(g, EV.LAND, i, p.x, 1); }
      } else if (p.mf >= (p.hit === 1 ? c.hit : p.hit === 0 ? c.miss : c.blk)) toIdle(p);
    },
    s2(g, i, p, o, d) {
      const c = d.s2;
      if (p.mf === c.s) {
        const n = spawn(g, K.NOTE, i, p.x + p.face * 1700, 3000); n.v = p.mvv; n.vx = p.face * c.v; n.aid = p.aid; ev(g, EV.SPAWN, i, K.NOTE, p.mvv, n.x, n.y);
      }
      if (p.mf > c.s && p.buf === C.S2W + (p.mvv ^ 1) && p.ch2 > 0) { startMove(g, i, p, o, M.S2, p.buf - C.S2W); return; }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    s3(g, i, p, o, d) {
      const c = d.s3;
      if (p.mph === 0) { if (p.mf >= 2 + c.act + c.r) toIdle(p); return; }
      if (p.mph === 2) { if (p.mf >= 8) toIdle(p); return; }
      if (p.mf === 1) { p.aux = p.x; p.auy = p.y; }
      if (p.mf === 6) {                       // sang phía sau lưng theo đường chéo
        const sd = o.x >= p.x ? 1 : -1, tx = o.x + sd * (2 * HB + 200);
        p.x = clamp(tx, g.wl + HB, SW - g.wr - HB); p.y = p.mvv ? 3000 : 0;
        if (abs(p.x - o.x) < 2 * HB) o.x = clamp(p.x - sd * (2 * HB), g.wl + HB, SW - g.wr - HB);
        p.face = -sd;
      }
      if (p.mf > 6 && p.y > 0) p.y = Math.max(0, p.y - 500);
      if (p.mf === 11) {
        const h = rst(HM[i], c.d, 1, 'd3', p.aid); h.hs = c.hs; h.bs = 16; h.kv = 60; h.kf = 8; h.stop = 9; h.mel = 1;
        if (p.mvv) { h.dir = 2; h.lvy = 400; h.lvx = 40; }
        box(i, p, 1800, 0, 5000, 0, 1);
      }
      if (p.mf >= 22) { p.y = 0; toIdle(p); }
    },
    u(g, i, p, o, d) {
      const c = d.u;
      if (p.mf === c.s) { p.sqm = 0; const q = spawn(g, K.SQC, i, p.x, 0); q.aid = p.aid; sq(g, i, p, 3); }
      if (p.mf === c.s + 16) sq(g, i, p, 4);
      if (p.mf >= c.s + 16 + c.r) toIdle(p);
    },
  },
  // ===== EULER =====
  {
    s1(g, i, p, o, d) {
      const c = d.s1;
      if (p.mf === c.s) { const n = spawn(g, K.RING, i, p.x + p.face * 1700, 2700); n.v = p.mvv; n.vx = p.face * c.v; n.aid = p.aid; ev(g, EV.SPAWN, i, K.RING, p.mvv, n.x, n.y); }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    s2(g, i, p, o, d) {
      const c = d.s2;
      if (p.mf === c.s) {
        const n = spawn(g, K.OGH, i, p.x, 0); n.v = p.mvv; n.a = p.x + p.face * c.gap[p.mvv]; n.b = p.x + p.face * 3 * c.gap[p.mvv]; n.d = p.face; n.aid = p.aid; n.aid2 = ++g.aidSeq;
        ev(g, EV.SPAWN, i, K.OGH, p.mvv, n.a, n.b);
      }
      // đặt đường thẳng xong có thể bắn ngay vòng quay
      if (p.mf > c.s + 1 && (p.buf === C.S1W || p.buf === C.S1E) && p.cd1 === 0) { startMove(g, i, p, o, M.S1, p.buf - C.S1W); return; }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    s3(g, i, p, o, d) {
      const c = d.s3, s = p.mvv ? c.sE : c.sW;
      if (p.mf === s) { p.sh = p.mvv ? c.nE : c.nW; p.shT = p.mvv ? c.tE : c.tW; p.shV = p.mvv; p.shAid = 0; ev(g, EV.SHIELD, i, p.sh, 0, 0, 1); }
      if (p.mf >= s + c.r) toIdle(p);
    },
    u(g, i, p, o, d) {
      const c = d.u;
      if (p.mph === 0) { if (p.mf >= c.s) { p.mph = 1; p.mf = 0; } return; }
      if (p.mph === 1) {
        p.x = clamp(p.x + p.face * c.v, g.wl + HB, SW - g.wr - HB);
        if (abs(o.x - p.x) < 2 * HB + 300 && o.y < 4200) {
          const n = hasSeg(g, i) ? 8 : 6;
          const h = rst(HO, c.d, 2, 'dU', p.aid); h.full = c.d * n; h.spread = n; h.hold = 2; h.hs = 40; h.bs = c.gap + 8; h.kv = 0; h.stop = 6; h.kf = 0;
          const r = hitFighter(g, i, 1 - i, h);
          if (r === 1 || r === 2) { p.mph = 2; p.mf = 0; p.sp = n - 1; p.hit = r; p.inv = 8; p.aux = r === 1 ? lastTotal : 0; p.auy = n; p.stop = 6; ev(g, EV.BEAT, i, 1, n); return; }
          if (r === 3 || r === 4) { if (p.st === S.ATK) { p.mph = 3; p.mf = 0; } return; }
        }
        if (p.mf >= c.dur) { p.mph = 4; p.mf = 0; }
        return;
      }
      if (p.mph === 2) {                      // mỗi cây cầu một nhát, qua lại hai bên
        p.inv = 4;
        const k = Math.floor(p.mf / c.gap);
        if (p.mf % c.gap === 4) { const sd = (k & 1) ? -p.face : p.face; p.x = clamp(o.x + sd * 2900, g.wl + HB, SW - g.wr - HB); }
        if (p.mf % c.gap === 0) {
          p.sp--;
          const last = p.sp <= 0, h = rst(HO, c.d, 2, 'dU', p.aid); h.hold = last ? 0 : 2; h.hs = 40; h.bs = last ? 20 : c.gap + 8; h.kv = last ? 150 : 0; h.kf = last ? 10 : 0; h.stop = last ? 12 : 3; h.kd = last ? 1 : 0; h.sd = p.x < o.x ? 1 : -1;
          if (p.aux > 0) { const n = p.auy, q = n - 1 - p.sp; h.cont = 1; h.raw = Math.floor(p.aux * (q + 1) / n) - Math.floor(p.aux * q / n); }
          hitFighter(g, i, 1 - i, h); ev(g, EV.BEAT, i, 2 + k, last ? 1 : 0);
          if (last) { p.mph = 3; p.mf = 0; p.stop = 10; }
        }
        return;
      }
      p.inv = 0;
      if (p.mf >= (p.mph === 4 ? c.miss : c.r)) toIdle(p);
    },
  },
  // ===== GAUSS =====
  {
    s1(g, i, p, o, d) {
      const c = d.s1;
      if (p.mf === c.s) {
        const c0 = cellFace(p), m = p.mvv ? 6 : 4; let mask = 0;
        for (let k = c0 + p.face * m; k >= 0 && k < NC && abs(k - c0) <= c.reach; k += p.face * m) mask |= 1 << k;
        const n = spawn(g, K.COL, i, p.x, 0); n.v = p.mvv; n.a = mask; n.b = c0; n.aid = p.aid; ev(g, EV.SPAWN, i, K.COL, p.mvv, mask, c0);
        reroll(g, p, o, i);
      }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    s2(g, i, p, o, d) {
      const c = d.s2, s = p.mvv ? c.sE : c.sW;
      if (p.mf === s) {
        const n = spawn(g, K.POLY, i, p.x + p.face * 1900, 2600); n.v = p.mvv; n.vx = p.face * (p.mvv ? c.vE : c.vW); n.aid = p.aid; ev(g, EV.SPAWN, i, K.POLY, p.mvv, n.x, n.y);
        reroll(g, p, o, i);
      }
      if (p.mf >= s + c.r) toIdle(p);
    },
    s3(g, i, p, o, d) {
      const c = d.s3;
      if (p.mf === c.s) { p.linkT = c.dur; p.linkS = isMinus(p, o) ? 1 : 0; ev(g, EV.LINK, i, 0, 2 + p.linkS, PRIMES[p.prime], PRIMES[o.prime]); }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    u(g, i, p, o, d) {
      const c = d.u, k = p.mf - c.s;
      if (k === 0) { p.sp = 15 + p.chain; p.chain = 0; p.chainT = 0; ev(g, EV.CHAIN, i, 0, 0); }
      if (k >= 0 && k <= 2 * c.gap && k % c.gap === 0) {
        const q = k / c.gap, T = EUREKA[p.sp][q];
        if (T > 0) { const n = spawn(g, K.TRI, i, p.x + p.face * 1900, 2700); n.v = q; n.a = T; n.vx = p.face * c.v; n.aid = p.aid; ev(g, EV.SPAWN, i, K.TRI, T, n.x, n.y); }
      }
      if (k >= 2 * c.gap + c.r) toIdle(p);
    },
  },
  // ===== CAUCHY =====
  {
    s1(g, i, p, o, d) {
      const c = d.s1;
      if (p.mph === 0) {
        const s = p.mvv ? c.sE : c.sW;
        if (p.mvv && p.mf >= 4 && p.mf < 14) p.x += p.face * slide(p, c.step, 10, p.mf - 3);
        if (p.mf >= s) { p.mph = 1; p.mf = 0; p.hit = 0; p.sp = 0; }
        return;
      }
      if (p.mph === 9) {                      // lùi về n - 1: nhảy ra sau 3 ô
        if (p.mf <= 14) p.x -= p.face * slide(p, c.hop, 14, p.mf);
        if (p.mf >= 18) toIdle(p); return;
      }
      if (p.mph === 8) { if (p.mf >= (p.hit === 1 ? c.r : p.hit === 0 ? 22 : c.blk)) toIdle(p); return; }
      const n = 1 << p.mph, gap = p.mph === 1 ? 4 : 3, k = Math.floor((p.mf - 1) / gap);   // 2, 4, 8 cú
      const back = p.face > 0 ? B.L : B.R;
      if (abs(OX[1 - i] - p.x) > 2 * HB + 400) p.x += p.face * 45;   // vừa đấm vừa bước tới
      if (p.buf === C.W || p.buf === C.S1W || p.buf === C.S1E) { p.sp |= (p.in & back) ? 2 : 1; p.buf = 0; }
      if ((p.mf - 1) % gap === 0 && k < n) {
        if ((p.sp & 2) && k === n - 1) { p.mph = 9; p.mf = 0; p.inv = 12; ev(g, EV.DASH, i, 2, p.x, -p.face); return; }
        const last = p.mph === 3 && k === n - 1, h = rst(HM[i], c.d, 1, 'd1', p.aid);
        h.full = c.d * 14; h.hs = last ? 30 : 22; h.bs = 13; h.kv = last ? 160 : 0; h.kf = last ? 10 : 0; h.stop = last ? 10 : 2; h.mel = 1; h.kd = last ? 1 : 0;
        p.hph = 0; box(i, p, c.rg, 1600, 4400, 0, 1);
        ev(g, EV.WHOOSH, i, 20, k);
      }
      if (p.mf > n * gap) {
        if (p.sp & 2) { p.mph = 9; p.mf = 0; p.inv = 12; ev(g, EV.DASH, i, 2, p.x, -p.face); return; }
        if ((p.sp & 1) && p.mph < 3 && p.hit === 1) { p.mph++; p.mf = 0; p.sp = 0; ev(g, EV.MARK, i, 11, 1 << p.mph); return; }
        if (p.mph === 3 || p.hit !== 1 || p.mf > n * gap + c.win) { p.mph = 8; p.mf = 0; }
      }
    },
    s2(g, i, p, o, d) {
      const c = d.s2;
      if (p.mph === 1) { if (p.mf >= 12) toIdle(p); return; }
      if (p.mf < 2 + c.act) {                 // hướng đỡ: 0 ngang, 1 chéo, 2 thẳng đứng
        const h = (p.in & (B.L | B.R)) !== 0, u = (p.in & (B.U | B.D)) !== 0; p.sp = u ? (h ? 1 : 2) : 0;
      }
      if (p.mvv && p.mf >= 2 && p.mf < 10) p.x += p.face * slide(p, c.step, 8, p.mf - 1);
      if (p.mf >= 2 + c.act + c.r) toIdle(p);
    },
    s3(g, i, p, o, d) {
      const c = d.s3;
      if (p.mf === c.s) { if (p.mvv) { p.splitT = c.split; ev(g, EV.SPLIT, i, 0, 2); } else { o.orbT = c.orb; o.orb = 0; ev(g, EV.ORB, 1 - i, 0, 2); } }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    u(g, i, p, o, d) {
      const c = d.u;
      if (p.mph === 0) {
        if (p.mf > c.s && p.mf <= c.s + 4 && abs(o.x - p.x) - 2 * HB <= c.rg && o.y === 0 && o.inv === 0 && (o.x - p.x) * p.face > -HB && o.st !== S.DOWN && o.st !== S.RISE && o.st !== S.THROWN && o.st !== S.BURST) {
          if (o.flick > 0) { if (o.flkAid !== p.aid) { o.flkAid = p.aid; o.flickN++; } if (o.flickN & 1) { ev(g, EV.PHASE, 1 - i, o.x, o.y); p.mph = 2; p.mf = 0; return; } }
          if (!(o.st === S.HSTUN || o.st === S.HOLD || o.st === S.AIRHIT)) endCombo(g, o);
          superFlash(g, i, p.mvv); p.mph = 1; p.mf = 0; p.hit = 1; p.inv = 60; interrupt(g, 1 - i, o); o.st = S.THROWN; o.sf = 0; o.sp = 9; o.vx = 0; o.kf = 0; p.aux = p.hp; p.auy = o.hp;
          ev(g, EV.GRABBED, i, 1, p.mvv); return;
        }
        if (p.mf >= c.s + 4 + c.miss) toIdle(p);
        return;
      }
      if (p.mph === 1) {
        p.inv = 4;
        if (p.mf === 34) {
          let dmg;
          if (p.mvv === 0) {
            const mid = Math.floor((p.hp + o.hp) / 2), t = clamp(mid - p.hp, 0, c.cap); dmg = t; const up = Math.min(t, CH[p.ch].hp - p.hp);
            p.hp += up; p.dU += up; ev(g, EV.HEAL, i, up, 1);
          } else {
            const gm = isqrt(p.hp * o.hp), am = Math.floor((p.hp + o.hp) / 2); dmg = Math.min(c.max, c.base + am - gm);
            if (o.cbN > 0) dmg = Math.floor(dmg * Math.max(50, scaleOf(o.cbN + 1)) / 100);
          }
          const got = loseHp(g, 1 - i, dmg, i, 'dU'); o.cbN++; o.cbTot += got; if (o.cbTot > p.best) p.best = o.cbTot;
          o.st = S.AIRHIT; o.sf = 0; o.vy = 360; o.vx = p.face * 130; o.y = 1; o.jug = UNI.jugMax; o.stop = 14; p.stop = 14; o.lau = 1;
          ev(g, EV.HIT, 1 - i, o.x, 3000, got, 2); ev(g, EV.BOOM, i, 30, p.mvv, dmg);
        }
        if (p.mf >= 50) toIdle(p);
        return;
      }
      if (p.mf >= c.miss) toIdle(p);
    },
  },
  // ===== DIRICHLET =====
  {
    s1(g, i, p, o, d) {
      const c = d.s1;
      if (p.mf === c.s) {
        const w = p.mvv ? 2 : 3, nh = p.mvv ? 4 : 3, np = nh + 1;
        // chuồng đầu tiên bắt đầu ngay ô nằm trọn phía trước mặt
        const c0 = p.face > 0 ? Math.ceil((p.x + HB) / CELL) : Math.floor((p.x - HB) / CELL) - w * nh;
        let pk = 0; for (let k = 0; k < np; k++) { const r = rnd(g, nh); pk += 1 << (3 * (p.face > 0 ? r : nh - 1 - r)); }
        const n = spawn(g, K.PIG, i, p.x, 0); n.v = p.mvv; n.a = c0; n.b = pk; n.c = w; n.d = nh; n.aid = p.aid; n.e = p.face;
        ev(g, EV.SPAWN, i, K.PIG, p.mvv, c0, pk);
      }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    s2(g, i, p, o, d) {
      const c = d.s2;
      if (p.mf === c.s) {
        if (p.mvv === 0) { p.flick = c.dur; p.flickN = 0; p.flkAid = 0; ev(g, EV.FLICK, i, 0); } else { const n = spawn(g, K.DCAST, i, p.x + p.face * 1500, 2600); n.vx = p.face * c.v; n.aid = p.aid; ev(g, EV.SPAWN, i, K.DCAST, 1, n.x, n.y); }
      }
      if (p.mf >= c.s + c.r + (p.mvv ? 6 : 0)) toIdle(p);
    },
    s3(g, i, p, o, d) {
      const c = d.s3;
      if (p.mf === c.s) {
        killOwn(g, i, K.MINE);
        for (const q of MINES[p.mvv]) { const n = spawn(g, K.MINE, i, cellMid(q - 1), 0); n.v = p.mvv; n.a = q; n.aid = ++g.aidSeq; n.aid2 = p.aid; }
        ev(g, EV.SPAWN, i, K.MINE, p.mvv, 0, 0);
      }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    u(g, i, p, o, d) {
      const c = d.u;
      if (p.mf === c.s) { killOwn(g, i, K.BELL); const n = spawn(g, K.BELL, i, 0, 0); n.aid = p.aid; ev(g, EV.SPAWN, i, K.BELL, 0, 0, 0); }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
  },
  // ===== FERMAT =====
  {
    s1(g, i, p, o, d) {                       // định lý nhỏ: đi p - 1 ô rồi trở về đúng chỗ cũ, p = 5 hoặc 7
      const c = d.s1;
      if (p.mf === c.s) {
        const n = spawn(g, K.QUILL, i, p.x + p.face * 1500, 2800); n.v = p.mvv; n.vx = p.face * c.v; n.c = (p.mvv ? 6 : 4) * CELL; n.aid = p.aid; n.aid2 = ++g.aidSeq; n.e = p.face;
        ev(g, EV.SPAWN, i, K.QUILL, p.mvv, n.x, n.y);
      }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
    s2(g, i, p, o, d) {                       // ánh sáng đi đường nhanh nhất: bắn thẳng, hoặc dội gương với góc tới bằng góc phản xạ
      const c = d.s2, s = p.mvv ? c.sE : c.sW;
      if (p.mf === (p.mvv ? c.lockE : c.lockW)) { p.aux = clamp(OX[1 - i], HB, SW - HB); ev(g, EV.FER, i, 3, p.mvv, p.aux, p.x + p.face * 1300); }
      if (p.mf === s) {
        const n = spawn(g, K.RAY, i, p.x + p.face * 1300, 3000); n.v = p.mvv; n.vx = p.face; n.a = p.aux; n.b = (n.x + n.a) >> 1; n.aid = p.aid;
        ev(g, EV.SPAWN, i, K.RAY, p.mvv, n.x, n.a);
      }
      if (p.mf >= s + c.r) toIdle(p);
    },
    s3(g, i, p, o, d) {                       // lùi vô hạn: 1, 1/2, 1/4, ... chui sát đất rồi lớn vụt lên
      const c = d.s3, T = p.mvv ? c.tE : c.tW;
      if (p.mph === 0) {
        if (p.mf === 3) ev(g, EV.FER, i, 7, p.mvv, p.x);
        const f = p.mf - c.s; if (f > 0 && f <= T) p.x += p.face * slide(p, p.mvv ? c.lE : c.lW, T, f);
        if (f >= T) { p.mph = 1; p.mf = 0; if (OX[1 - i] !== p.x) p.face = OX[1 - i] > p.x ? 1 : -1; ev(g, EV.FER, i, 8, p.mvv, p.x); }
        return;
      }
      if (p.mf > c.g && p.mf <= c.g + c.a && p.hit === 0) {
        const h = rst(HM[i], p.mvv ? c.dE : c.dW, 1, 'd3', p.aid); h.bs = 15; h.stop = 9; h.mel = 1;
        if (p.mvv) { h.hs = c.hsE; h.kv = 40; h.kf = 6; box(i, p, c.rgE, 600, 4600, 0, 0); } else { h.dir = 1; h.hs = 26; h.kv = 50; h.lvy = c.lvy; h.lvx = c.lvx; box(i, p, c.rgW, 0, 6400, 0, 0); }
      }
      if (p.mf >= c.g + c.a + (p.hit === 1 ? c.r : p.hit === 0 ? c.miss : c.blk)) toIdle(p);
    },
    u(g, i, p, o, d) {                        // định lý lớn: ném trang sách có lời ghi bên lề
      const c = d.u;
      if (p.mf === c.s) { const n = spawn(g, K.PAGE, i, p.x + p.face * 1700, 2700); n.vx = p.face * c.v; n.aid = p.aid; ev(g, EV.SPAWN, i, K.PAGE, 0, n.x, n.y); }
      if (p.mf >= c.s + c.r) toIdle(p);
    },
  },
];

function hasSeg(g, ow) { for (let k = 0; k < NO; k++) { const o = g.o[k]; if (o.k === K.OGH && o.ow === ow) return true; } return false; }
function sq(g, i, p, n) {
  const w = n * 840, q = spawn(g, K.SQ, i, p.x + p.face * (HB + (w >> 1) - 300), 0);
  q.v = n; q.a = n === 5 ? p.sqm : n * n; q.c = w; q.vx = p.face * CH[0].u.v; q.aid = p.aid; q.d = p.face; if (n === 5) q.aid2 = 1;
  ev(g, EV.SPAWN, i, K.SQ, n, q.x, q.a);
}
function reroll(g, p, o, i) {
  p.prime = rnd(g, 5); o.prime = (p.prime + 1 + rnd(g, 4)) % 5;
  ev(g, EV.PRIME, i, PRIMES[p.prime], PRIMES[o.prime]);
}

// ---------- cập nhật từng người ----------
function updateFighter(g, i) {
  const p = g.p[i], o = g.p[1 - i], d = CH[p.ch];
  p.sf++;
  switch (p.st) {
    case S.IDLE: case S.WALK: {
      const ox = OX[1 - i]; if (ox !== p.x) p.face = ox > p.x ? 1 : -1;
      if (p.buf !== 0 && tryCmd(g, i, p, o, 0)) return;
      let mx = (p.in & B.R ? 1 : 0) - (p.in & B.L ? 1 : 0); if (p.rev > 0) mx = -mx;
      if (p.in & B.U) { p.st = S.PREJ; p.sf = 0; p.cdir = mx; p.vx = 0; return; }
      if (mx === 0) { if (p.st !== S.IDLE) { p.st = S.IDLE; p.sf = 0; } p.vx = 0; } else {
        if (p.st !== S.WALK) { p.st = S.WALK; p.sf = 0; }
        p.vx = mx === p.face ? mx * d.spd * 20 : mx * Math.floor(d.spd * 20 * UNI.back / 100); p.x += p.vx;
      }
      return;
    }
    case S.PREJ:
      if (p.sf >= 4) {
        p.st = S.AIR; p.sf = 0; p.vy = JUMP_V; p.y = 1; p.airUsed = 0; p.adash = 0; p.hov = 0;
        p.vx = p.cdir * Math.floor(d.spd * 20 * (p.cdir === p.face ? 108 : 92) / 100); ev(g, EV.JUMP, i, p.x);
      }
      return;
    case S.AIR:
      if (p.ch === 5 && p.vy <= 0 && p.vy > -GRAV && p.hov < d.hov.max && !p.airUsed && (p.in & B.U)) {   // f'(x₀) = 0: giữ ↑ ở đỉnh cú nhảy thì đứng yên trên không
        if (p.hov++ === 0) ev(g, EV.FER, i, 0, p.x, p.y);
        if (p.buf === C.W || p.buf === C.E || p.buf === C.D) { const e = p.buf !== C.W; p.airUsed = 1; startMove(g, i, p, o, e ? M.JE : M.JW, 1); fall(p); return; }
        p.vy = 0; p.x += (p.vx / 2) | 0; return;
      }
      if (p.buf !== 0) {
        if ((p.buf === C.W || p.buf === C.E || p.buf === C.D) && !p.airUsed) { const e = p.buf !== C.W; p.airUsed = 1; startMove(g, i, p, o, e ? M.JE : M.JW, 0); fall(p); return; }
        if (p.buf === C.DASH && d.dash.air && !p.adash && p.y > 900) {
          p.st = S.ADASH; p.sf = 0; p.adash = 1; p.buf = 0; p.vy = 0; const mx = (p.in & B.R ? 1 : 0) - (p.in & B.L ? 1 : 0); p.cdir = mx !== 0 ? mx : p.face; ev(g, EV.DASH, i, 3, p.x, p.cdir); return;
        }
      }
      if (fall(p)) land(g, i, p, 3);
      return;
    case S.ADASH:
      p.x += p.cdir * 300;
      if (p.buf !== 0 && (p.buf === C.W || p.buf === C.E) && !p.airUsed && p.sf > 4) { const e = p.buf === C.E; p.airUsed = 1; p.vx = p.cdir * 150; startMove(g, i, p, o, e ? M.JE : M.JW, 0); return; }
      if (p.sf >= 11) { p.st = S.AIR; p.sf = 0; p.vx = p.cdir * 130; p.vy = 0; }
      return;
    case S.LAND: if (p.sf >= p.sp) toIdle(p); return;
    case S.DASH: {
      const c = d.dash;
      if (p.sf <= c.dur) p.x += p.cdir * slide(p, c.len, c.dur, p.sf);
      if (c.hide) { if (p.sf >= 5 && p.sf <= 15) p.inv = 2; if (p.sf === 16 && OX[1 - i] !== p.x) p.face = OX[1 - i] > p.x ? 1 : -1; }
      if (p.sf >= c.can && p.buf !== 0 && p.buf !== C.DASH && p.buf !== C.BDASH && tryCmd(g, i, p, o, 0)) return;
      if (p.sf >= c.can && (p.in & B.U)) { p.st = S.PREJ; p.sf = 0; p.cdir = p.cdir * 1; return; }
      if (p.sf >= c.dur + 2) toIdle(p);
      return;
    }
    case S.BDASH: {
      const c = d.bdash;
      if (p.sf <= c.dur) p.x += p.cdir * slide(p, c.len, c.dur, p.sf);
      if (p.sf >= c.dur + 4) toIdle(p);
      return;
    }
    case S.ATK: {
      p.mf++;
      switch (p.mv) {
        case M.W: if (p.mf <= 4 && p.buf === C.ULT && p.en >= EMAX) { tryCmd(g, i, p, o, 1); return; } normalTick(g, i, p, o, d.W, 'dW'); return;
        case M.E: if (p.mf <= 4 && p.buf === C.ULT && p.en >= EMAX) { tryCmd(g, i, p, o, 1); return; } normalTick(g, i, p, o, d.E, 'dE'); return;
        case M.D: normalTick(g, i, p, o, d.D, 'dD'); return;
        case M.JW: case M.JE: { const n = p.mv === M.JW ? d.JW : d.JE; airNormal(g, i, p, n); if (fall(p)) land(g, i, p, p.mv === M.JW ? 4 : 6); return; }
        case M.S1: SPEC[p.ch].s1(g, i, p, o, d); return;
        case M.S2: SPEC[p.ch].s2(g, i, p, o, d); return;
        case M.S3: if (p.ch === 0 && p.mph === 1) { LATE[i] = 1; return; } SPEC[p.ch].s3(g, i, p, o, d); return;
        case M.U: if (p.ch === 1 || p.ch === 3) { LATE[i] = 1; return; } SPEC[p.ch].u(g, i, p, o, d); return;
        default: toIdle(p); return;
      }
    }
    case S.BSTUN: case S.HSTUN: {
      knock(g, p, o);
      if (--p.stun <= 0) { const wasHit = p.st === S.HSTUN; toIdle(p); if (wasHit) endCombo(g, p); }
      return;
    }
    case S.HOLD:
      if (--p.stun <= 0) { if (p.y > 0) { p.st = S.AIRHIT; p.sf = 0; p.vy = 0; p.vx = 0; } else { toIdle(p); endCombo(g, p); } }
      return;
    case S.AIRHIT:
      p.vy -= GRAV; p.y += p.vy; p.x += p.vx;
      if (p.y <= 0) {
        p.y = 0; p.vy = 0; p.vx = 0; p.st = S.DOWN; p.sf = 0; ev(g, EV.DOWN, i, p.x); endCombo(g, p);
        if (p.ch === 1 && p.dig !== 0) { p.dig = 0; ev(g, EV.DIGIT, i, 0, 1); }
      }
      return;
    case S.DOWN: if (p.sf >= UNI.down && (p.hp > 0 || g.ph === PH.FIGHT)) { p.st = S.RISE; p.sf = 0; } return;   // hết máu thì nằm luôn
    case S.RISE: if (p.sf >= UNI.rise) { toIdle(p); p.inv = UNI.wakeInv; p.tinv = UNI.wakeInv; } return;
    case S.GRAB: {
      p.mf++;
      if (p.mph === 0) { if (p.mf >= UNI.throwS + UNI.throwA + UNI.throwR) toIdle(p); return; }
      LATE[i] = 1; return;
    }
    case S.THROWN: { const n = p.sf; if (n > 90) toIdle(p); return; }
    case S.TECH: { if (p.sf <= 10) p.x += p.kv; if (p.sf >= 16) toIdle(p); return; }
    case S.BURST: {
      if (p.sf > 10 && p.y > 0) { p.vy -= GRAV; p.y = Math.max(0, p.y + p.vy); }
      if (p.sf >= 22 && p.y === 0) toIdle(p);
      return;
    }
    default: return;
  }
}
// Phần làm sau khi cả hai đã cập nhật: vật, chiêu cuối của Euler và Cauchy, phản đòn của Pythagoras, cho cầu nổ
function late(g, i) {
  const p = g.p[i], o = g.p[1 - i], d = CH[p.ch];
  if (POP[i]) { POP[i] = 0; if (o.orbT > 0) popOrb(g, 1 - i, i); }
  if (!LATE[i]) return;
  LATE[i] = 0;
  if (p.st === S.ATK) { if (p.mv === M.U) SPEC[p.ch].u(g, i, p, o, d); else if (p.mv === M.S3) SPEC[p.ch].s3(g, i, p, o, d); return; }
  if (p.st !== S.GRAB || p.mph !== 1) return;
  // đang nắm: 8 khung đầu đối thủ còn thoát được
  if (p.mf <= UNI.tech && o.eT > g.f - p.mf - 1) { tech(g, i, p, o); return; }
  if (p.mf === UNI.tech + 14) {
    o.st = S.AIRHIT; endCombo(g, o); o.cbN = 1; o.sf = 0; o.vy = 300; o.vx = p.face * 138; o.y = 1; o.jug = UNI.jugMax; o.lau = 1;
    let dm = CH[p.ch].thr.d;                   // Vật xuyên qua khiên nên không bị giảm
    if (p.ch === 2) { p.chain = Math.min(CH[2].max, p.chain + 1); p.chainT = CH[2].fade; dm += CH[2].add * p.chain; ev(g, EV.CHAIN, i, p.chain, 0); }
    if (o.ch === 2 && o.chain > 0) { o.chain >>= 1; ev(g, EV.CHAIN, 1 - i, o.chain, 0); }
    if (p.ch === 4) { p.blk = 0; p.blkAid = 0; }
    let got;
    if (p.ch === 3 && o.orbT > 0) { o.orb += dm; got = dm; ev(g, EV.ORB, 1 - i, o.orb, 0); } else if (o.ch === 3 && o.splitT > 0) { const l = dm >> 1; got = loseHp(g, 1 - i, dm - l, i, 'dT'); pend(o, l); } else got = loseHp(g, 1 - i, dm, i, 'dT');
    o.cbTot = got; if (got > p.best) p.best = got; o.stop = 8; p.stop = 8;
    ev(g, EV.HIT, 1 - i, o.x, 2600, got, 3);
  }
  if (p.mf >= UNI.tech + 30) toIdle(p);
  return;
}
function land(g, i, p, rec) { p.st = S.LAND; p.sf = 0; p.sp = rec; p.mv = 0; p.hit = 0; ev(g, EV.LAND, i, p.x, 0); }

function knock(g, p, o) {
  if (p.kf <= 0) return;
  p.kf--;
  const nx = p.x + p.kv, lo = g.wl + HB, hi = SW - g.wr - HB, cx = clamp(nx, lo, hi);
  p.x = cx;
  if (cx !== nx && p.kmel && o.y === 0 && abs(o.x - p.x) < 6 * CELL) o.x = clamp(o.x - (nx - cx), lo, hi); // dồn góc: người đánh bị đẩy lùi thay
}
function tech(g, i, p, o) {
  const sd = p.x <= o.x ? -1 : 1;
  for (const q of [p, o]) { q.st = S.TECH; q.sf = 0; q.mv = 0; q.mf = 0; q.mph = 0; q.vx = 0; q.inv = 10; q.tinv = 24; }
  p.kv = sd * 180; o.kv = -sd * 180;
  ev(g, EV.TECH, i, (p.x + o.x) >> 1, 3000);
}

function doBurst(g, i, p, o) {
  p.en -= UNI.burstCost; p.burst = 1; endCombo(g, p);
  p.st = S.BURST; p.sf = 0; p.inv = 24; p.mv = 0; p.vx = 0; p.vy = 0; p.kf = 0; p.stop = 0; p.buf = 0; p.rev = 0;
  for (let k = 0; k < NO; k++) { const q = g.o[k]; if (q.k === K.POLY && q.ow !== i && q.b === 1) clearObj(q); }
  ev(g, EV.BURST, i, p.x, p.y);
  if (abs(o.x - p.x) < 7 * CELL && !(o.st === S.DOWN || o.st === S.RISE || o.st === S.KO)) {
    interrupt(g, 1 - i, o); o.y = 0; o.vy = 0; o.st = S.HSTUN; o.sf = 0; o.sp = 0; o.stun = 26; o.stop = 6; o.kv = (o.x >= p.x ? 1 : -1) * 400; o.kf = 15; o.kmel = 0;
  }
}

// ---------- hai người không đi xuyên nhau ----------
function ghost(p) {
  if (p.st === S.DASH && CH[p.ch].dash.hide && p.sf >= 4 && p.sf <= 16) return true;
  if (p.st === S.ATK) { if (p.ch === 0 && p.mv === M.S3 && p.mph === 1) return true; if (p.ch === 5 && p.mv === M.S3 && p.mph === 0 && p.mvv === 1) return true; if (p.ch === 1 && p.mv === M.U && p.mph >= 1 && p.mph <= 2) return true; }
  if (p.st === S.DOWN || p.st === S.RISE) return p.st === S.DOWN;
  return p.st === S.AIRHIT && p.y > 1500;
}
// Mỗi người được đứng từ đâu tới đâu. Chuông điểm lại đúng một chuồng thì cửa chuồng sập, người bên trong không chạy ra được nữa
const LO = [0, 0], HI = [0, 0];
function room(g) {
  LO[0] = LO[1] = g.wl + HB; HI[0] = HI[1] = SW - g.wr - HB;
  for (let i = 0; i < 2; i++) if (g.p[i].ch === 4) for (let k = 0; k < NO; k++) {
    const b = g.o[k]; if (b.k !== K.BELL || b.ow !== i || b.c === 0) continue;
    const v = 1 - i, m = clamp(b.d * 60, 1, CH[4].u.shut), x0 = (b.c - 1) * 6 * CELL;
    LO[v] = Math.max(LO[v], x0 + m); HI[v] = Math.min(HI[v], x0 + 6 * CELL - m);
  }
}
function bodies(g) {
  room(g); const p = g.p[0], q = g.p[1], l0 = LO[0], h0 = HI[0], l1 = LO[1], h1 = HI[1];
  p.x = clamp(p.x, l0, h0); q.x = clamp(q.x, l1, h1);
  if (ghost(p) || ghost(q)) return;
  if (abs(p.y - q.y) >= 3000) return;
  const dx = q.x - p.x, ov = 2 * HB - abs(dx);
  if (ov <= 0) return;
  const sd = dx > 0 ? 1 : dx < 0 ? -1 : (p.face > 0 ? 1 : -1), mv = Math.min((ov + 1) & ~1, 440), a = mv >> 1, b = a;
  p.x = clamp(p.x - sd * a, l0, h0); q.x = clamp(q.x + sd * b, l1, h1);
  const left = Math.min(2 * HB - abs(q.x - p.x), mv);
  if (left > 0) { if (p.x === l0 || p.x === h0) q.x = clamp(q.x + sd * left, l1, h1); else if (q.x === l1 || q.x === h1) p.x = clamp(p.x - sd * left, l0, h0); }
}

// ---------- vật thể ----------
const inY = (v, y0, y1) => v.y <= y1 && v.y + tall(v) >= y0;
function objTick(g, k) {
  const b = g.o[k], i = b.ow, vi = 1 - i, v = g.p[vi], a = g.p[i], h = HO; b.t++;
  switch (b.k) {
    case K.NOTE: {
      const c = CH[0].s2; b.x += b.vx;
      if (abs(b.x - v.x) < HB + 420 && inY(v, b.y - 700, b.y + 700)) {
        rst(h, c.d, 1, 'd2', b.aid); h.hs = c.hs; h.bs = c.bs; h.kv = 40; h.kf = 6; h.stop = 6; h.proj = 1; h.note = b.v + 1; h.sd = b.vx > 0 ? 1 : -1; h.x = b.x; h.y = b.y;
        if (hitFighter(g, i, vi, h) !== 0) { clearObj(b); return; }
      }
      if (b.t >= c.life || b.x < -CELL || b.x > SW + CELL) clearObj(b);
      return;
    }
    case K.SQ: {
      const c = CH[0].u;
      if (b.aid2 > 0) { if (b.t < 24) return; if (b.t === 24) ev(g, EV.BOOM, i, 5, b.x, 0); }
      b.x += b.vx;
      if (abs(b.x - v.x) < HB + (b.c >> 1) - 200 && v.y < b.c - 200) {
        rst(h, b.a * c.per, 2, 'dU', b.aid); h.full = b.a * c.per; h.hs = 34; h.bs = 22; h.kv = 90; h.kf = 8; h.stop = 9; h.proj = 1; h.sd = b.vx > 0 ? 1 : -1; h.nochip = 1; h.x = b.x; h.y = b.c >> 1;
        if (b.v === 5) { h.unb = 1; h.kd = 1; h.nochip = 0; } else if (b.v === 4 && a.sqm === 0) h.kd = 1;
        const r = hitFighter(g, i, vi, h);
        if (r !== 0) { sqDone(g, i, b, r === 1 || r === 4 || r === 3); clearObj(b); return; }
      }
      if (b.x < -3 * CELL || b.x > SW + 3 * CELL) { sqDone(g, i, b, false); clearObj(b); }
      return;
    }
    case K.SQC: {
      if (b.a >= 2) { if (g.ph === PH.FIGHT) sq(g, i, a, 5); clearObj(b); } else if (b.t > 400) clearObj(b);
      return;
    }
    case K.RING: {
      const c = CH[1].s1; b.x += b.vx;
      if (abs(b.x - v.x) < HB + 700 && inY(v, b.y - 1100, b.y + 1100)) {
        rst(h, c.d, 1, 'd1', b.aid); h.hs = c.hs; h.bs = c.bs; h.kv = 50; h.kf = 6; h.stop = 8; h.proj = 1; h.sd = b.vx > 0 ? 1 : -1; h.x = b.x; h.y = b.y;
        if (b.v === 0) { h.lvy = c.lvy; h.lvx = c.lvx; h.dir = 1; } else h.rev = 1;
        if (hitFighter(g, i, vi, h) !== 0) { clearObj(b); return; }
      }
      if (b.t >= c.life || b.x < -CELL || b.x > SW + CELL) clearObj(b);
      return;
    }
    case K.OGH: {
      const c = CH[1].s2;
      if (b.t <= 5 && !(b.c & 1) && abs(b.a - v.x) < HB + c.rG && v.y < c.hG) {
        rst(h, c.dG, 1, 'd2', b.aid); h.cast = b.aid; h.hs = 22; h.bs = c.bs; h.kv = 50; h.kf = 6; h.stop = 7; h.proj = 1; h.sd = b.d; h.dir = 2; h.x = b.a; h.y = 1500;
        if (hitFighter(g, i, vi, h) !== 0) b.c |= 1;
      }
      if (b.b < 0 || b.b > SW) { if (b.t >= 40) { clearObj(b); } return; } // H rơi ra ngoài sàn: không có vụ nổ, đoạn OH không nằm lại
      if (b.t === c.delay) ev(g, EV.BOOM, i, 6, b.b, b.v);
      if (b.t >= c.delay && b.t < c.delay + 7 && !(b.c & 2) && abs(b.b - v.x) < HB + c.rH && v.y < c.hH) {
        rst(h, c.dH, 1, 'd2', b.aid2); h.cast = b.aid; h.hs = c.hs; h.bs = c.bs; h.kv = 80; h.kf = 8; h.stop = 10; h.proj = 1; h.sd = v.x >= b.b ? 1 : -1; h.dir = 2; h.lvy = c.lvy; h.lvx = c.lvx; h.x = b.b; h.y = 2000;
        if (hitFighter(g, i, vi, h) !== 0) b.c |= 2;
      }
      if (b.t >= c.delay + c.seg) clearObj(b);
      return;
    }
    case K.COL: {
      const c = CH[2].s1;
      if (b.t === c.wait) ev(g, EV.BOOM, i, 7, b.a, b.v);
      if (b.t >= c.wait && b.t < c.wait + c.act && b.c === 0) {
        for (let q = 0; q < NC; q++) {
          if ((b.a >> q) & 1 && abs(v.x - cellMid(q)) < 1680) {
            rst(h, b.v ? c.dE : c.dW, 1, 'd1', b.aid); h.hs = c.hs; h.bs = c.bs; h.kv = 0; h.kf = 0; h.stop = 8; h.proj = 1; h.dir = 2; h.sd = b.x <= v.x ? 1 : -1; h.x = cellMid(q); h.y = 2400;
            if (hitFighter(g, i, vi, h) !== 0) b.c = 1;
            break;
          }
        }
      }
      if (b.t >= c.wait + c.act + 12) clearObj(b);
      return;
    }
    case K.POLY: {
      const c = CH[2].s2, n = b.v ? c.nE : c.nW, d1 = b.v ? c.dE : c.dW, gap = b.v ? c.eE : c.eW;
      if (b.b === 0) {
        b.x += b.vx;
        if (abs(b.x - v.x) < HB + 700 && inY(v, b.y - 1200, b.y + 1200)) {
          rst(h, d1, 1, 'd2', b.aid); h.full = d1 * n; h.spread = n; polyHit(h, b, gap, false, c);
          const r = hitFighter(g, i, vi, h);
          if (r === 1) b.e = lastTotal;
          if (r === 1 || r === 2) { b.b = 1; b.c = 1; b.d = gap; b.vx = b.vx > 0 ? 1 : -1; b.x = v.x; } else if (r >= 3) { clearObj(b); return; }
        }
        if (b.t * (b.v ? c.vE : c.vW) >= c.len || b.x < -CELL || b.x > SW + CELL) if (b.b === 0) clearObj(b);
        return;
      }
      if (--b.d <= 0) {
        const last = b.c >= n - 1; rst(h, d1, 1, 'd2', b.aid); polyHit(h, b, gap, last, c); h.y = v.y + 2600;
        if (b.e > 0) { h.cont = 1; h.raw = Math.floor(b.e * (b.c + 1) / n) - Math.floor(b.e * b.c / n); }
        const r = hitFighter(g, i, vi, h); b.c++; b.d = gap; b.x = v.x;
        if (last || r === 0 || r >= 3) clearObj(b);
      }
      return;
    }
    case K.TRI: {
      const c = CH[2].u; b.x += b.vx;
      if (abs(b.x - v.x) < HB + 500 + b.a * 30 && inY(v, b.y - 900 - b.a * 30, b.y + 900 + b.a * 30)) {
        rst(h, b.a * c.per, 2, 'dU', b.aid); h.full = b.a * c.per; h.hs = 32; h.bs = 20; h.kv = 40; h.kf = 6; h.stop = 8; h.proj = 1; h.sd = b.vx > 0 ? 1 : -1; h.x = b.x; h.y = b.y; if (b.v === 2) h.kd = 1;
        if (hitFighter(g, i, vi, h) !== 0) { clearObj(b); return; }
      }
      if (b.x < -2 * CELL || b.x > SW + 2 * CELL) clearObj(b);
      return;
    }
    case K.PIG: {
      const c = CH[4].s1;
      if (b.t === c.fall) {
        ev(g, EV.BOOM, i, 9, b.a, b.b);
        const q = Math.floor((v.x - b.a * CELL) / (b.c * CELL));
        if (q >= 0 && q < b.d && v.x >= b.a * CELL) {
          const n = (b.b >> (3 * q)) & 7;
          if (n > 0) {
            rst(h, c.d * n, 1, 'd1', b.aid); h.hs = c.hs; h.bs = c.bs; h.kv = 20; h.kf = 4; h.stop = 8; h.proj = 1; h.dir = 2; h.sd = b.e; h.x = v.x; h.y = v.y + 4200; if (n >= 2) h.dz = c.stun;
            hitFighter(g, i, vi, h);
          }
        }
      }
      if (b.t >= c.fall + 26) clearObj(b);
      return;
    }
    case K.DCAST: {
      const c = CH[4].s2; b.x += b.vx;
      if (abs(b.x - v.x) < HB + 400 && inY(v, b.y - 900, b.y + 900) && v.inv === 0 && v.st !== S.DOWN && v.st !== S.RISE) {
        v.tog = c.dur; ev(g, EV.FLICK, vi, 3); eulerTick(g, i, a, b.aid); clearObj(b); return;
      }
      if (b.t * c.v >= c.reach) clearObj(b);
      return;
    }
    case K.MINE: {
      const c = CH[4].s3;
      if (b.t >= c.arm && v.y === 0 && abs(v.x - b.x) < c.rad) {
        rst(h, b.v ? c.dE : c.dW, 1, 'd3', b.aid); h.cast = b.aid2; h.hs = 26; h.bs = 16; h.kv = 40; h.kf = 6; h.stop = 9; h.proj = 1; h.dir = 2; h.lvy = c.lvy; h.lvx = 10; h.mine = 1; h.x = b.x; h.y = 700; h.sd = v.x >= b.x ? 1 : -1;
        const r = hitFighter(g, i, vi, h);
        if (r !== 0) { ev(g, EV.BOOM, i, 11, b.x, b.v); clearObj(b); return; }
      }
      if (b.t >= c.arm + c.life) clearObj(b);
      return;
    }
    case K.BELL: {
      const c = CH[4].u;
      if (b.c > 0) {
        if (++b.d >= c.burn) {
          const z = b.c - 1; ev(g, EV.BOOM, i, 12, z, b.b);
          if (Math.floor(clamp(v.x, 0, SW - 1) / (6 * CELL)) === z) {
            rst(h, c.dmg[b.b], 2, 'dU', b.aid); h.hs = 34; h.bs = 22; h.kv = 60; h.kf = 8; h.stop = 14; h.proj = 1; h.dir = 2; h.lvy = 520; h.lvx = 30; h.kd = 1; h.fin = 1; h.x = v.x; h.y = v.y + 2000;
            hitFighter(g, i, vi, h);
          }
          clearObj(b);
        }
        return;
      }
      const q = b.t - c.first;
      if (q >= 0 && q % c.beat === 0) {
        b.b = q / c.beat + 1;
        const z = Math.floor(clamp(v.x, 0, SW - 1) / (6 * CELL));
        ev(g, EV.BEAT, i, b.b, z, (b.a >> z) & 1);
        if ((b.a >> z) & 1) { b.c = z + 1; b.d = 0; } else b.a |= 1 << z;
      }
      return;
    }
    case K.QUILL: {
      const c = CH[5].s1;
      if (b.a === 0) {                        // bay ra
        b.x += b.vx; b.c -= c.v; if (b.c <= 0 || b.x < 0 || b.x > SW) { b.a = 1; b.d = c.turn; ev(g, EV.FER, i, 1, b.x, b.y); }
      } else if (b.d > 0) b.d--;              // xoay tại chỗ một nhịp
      else {                                  // quay về tay Fermat
        const dx = a.x - b.x;
        if (abs(dx) <= 1000) { a.cd1 >>= 1; ev(g, EV.FER, i, 2, b.x, b.y); clearObj(b); return; }
        b.vx = dx > 0 ? c.v : -c.v; b.x += b.vx; b.y += clamp(a.y + 2800 - b.y, -300, 300);
      }
      const q = b.a === 0 || b.d > 0 ? 1 : 2;
      if (!(b.b & q) && abs(b.x - v.x) < HB + c.rx && inY(v, b.y - c.ry, b.y + c.ry)) {
        rst(h, q === 1 ? c.d : c.dR, 1, 'd1', q === 1 ? b.aid : b.aid2); h.cast = b.aid; h.stop = 6; h.proj = 1; h.sd = b.vx > 0 ? 1 : -1; h.x = b.x; h.y = b.y;
        if (q === 1) { h.hs = c.hs; h.bs = c.bs; h.kv = 40; h.kf = 6; } else { h.hs = c.hsR; h.bs = c.bsR; h.kv = c.pull; h.kf = 8; h.rear = (b.x - v.x) * b.vx < 0 ? 1 : 0; }   // lượt về kéo đối thủ lại gần; tới từ sau lưng thì phải đổi hướng chặn
        const r = hitFighter(g, i, vi, h);
        if (r === 3) { clearObj(b); return; } if (r !== 0) b.b |= q;
      }
      if (b.t >= 240) clearObj(b);
      return;
    }
    case K.RAY: {
      const c = CH[5].s2;
      if (b.t <= c.act && b.c === 0 && (b.v === 0 ? (v.x - b.x) * b.vx > -HB - 900 && (v.x - b.a) * b.vx < HB + c.over && inY(v, b.y - c.ry, b.y + c.ry) : cross(v, b.x, b.y, b.b, c.top) || cross(v, b.b, c.top, b.a, 0))) {
        rst(h, b.v ? c.dE : c.dW, 1, 'd2', b.aid); h.hs = b.v ? c.hsE : c.hsW; h.bs = c.bs; h.kv = b.v ? 30 : 80; h.kf = 7; h.stop = 9; h.proj = 1; h.dir = b.v ? 2 : 0; h.sd = b.vx; h.x = v.x - b.vx * 500; h.y = b.v ? v.y + 3800 : b.y;
        if (hitFighter(g, i, vi, h) !== 0) b.c = 1;
      }
      if (b.t >= 20) clearObj(b);
      return;
    }
    case K.PAGE: {
      const c = CH[5].u; b.x += b.vx;
      if (abs(b.x - v.x) < HB + 500 && inY(v, b.y - 800, b.y + 800)) {
        rst(h, c.d, 2, 'dU', b.aid); h.hs = 30; h.bs = 18; h.kv = 70; h.kf = 8; h.stop = 10; h.proj = 1; h.sd = b.vx > 0 ? 1 : -1; h.x = b.x; h.y = b.y;
        const r = hitFighter(g, i, vi, h);
        if (r === 1 || r === 2 || r === 4) { killOwn(g, i, K.LEM); const n = spawn(g, K.LEM, i, v.x, 0); n.aid = ++g.aidSeq; ev(g, EV.FER, i, 4, v.x, v.y); }
        if (r !== 0) { clearObj(b); return; }
      }
      if (b.t >= c.life || b.x < -CELL || b.x > SW + CELL) clearObj(b);
      return;
    }
    case K.LEM: {
      const c = CH[5].u; b.x = v.x; b.y = v.y;
      if (b.t < c.years || g.ph !== PH.FIGHT) return;
      if ((v.inv > 0 || v.st === S.DOWN || v.st === S.RISE || v.st === S.THROWN || v.st === S.TECH || v.st === S.BURST) && b.t < c.years + 120) return;   // chờ đứng dậy hẳn: ai cũng có cơ hội chặn
      rst(h, c.base + c.page * b.a, 2, 'dU', b.aid); h.hs = 34; h.bs = 24; h.kv = 0; h.kf = 0; h.stop = 14; h.proj = 1; h.lvy = 500; h.lvx = 40; h.kd = 1; h.fin = 1; h.x = v.x; h.y = v.y + 2700; h.sd = v.x >= a.x ? 1 : -1;
      ev(g, EV.FER, i, 6, v.x, v.y, b.a); hitFighter(g, i, vi, h); clearObj(b);
      return;
    }
    case K.GIFT: {
      for (let q = 0; q < 2; q++) {
        const p = g.p[q];
        if (b.t > 12 && abs(p.x - b.x) < SV.giftRad && p.y < 3000 && p.st !== S.DOWN && p.st !== S.AIRHIT && p.st !== S.HSTUN && p.st !== S.THROWN) {
          const o2 = g.p[1 - q];
          if (abs(o2.x - b.x) < SV.giftRad && abs(o2.x - b.x) < abs(p.x - b.x)) continue; // ai gần hơn người đó được
          const up = Math.min(SV.giftHp, CH[p.ch].hp - p.hp); p.hp += up; ev(g, EV.HEAL, q, up, 0, b.x); clearObj(b); return;
        }
      }
      if (b.t >= SV.giftT) clearObj(b);
      return;
    }
    case K.METEOR: {
      if (b.t === SV.metTel) {
        ev(g, EV.BOOM, 0, 15, b.x);
        for (let q = 0; q < 2; q++) envHit(g, q, SV.metD, b.x, SV.metRad);
      }
      if (b.t >= SV.metTel + 24) clearObj(b);
      return;
    }
    default: return;
  }
}
// đoạn thẳng (x0, y0) - (x1, y1) có đi qua thân người không
function cross(v, x0, y0, x1, y1) {
  const lo = Math.max(Math.min(y0, y1), v.y), hi = Math.min(Math.max(y0, y1), v.y + tall(v)); if (lo > hi) return false;
  const p = x0 + Math.floor((x1 - x0) * (lo - y0) / (y1 - y0)), q = x0 + Math.floor((x1 - x0) * (hi - y0) / (y1 - y0));
  return Math.max(p, q) > v.x - HB - 150 && Math.min(p, q) < v.x + HB + 150;
}
function polyHit(h, b, gap, last, c) {
  h.hs = last ? (b.v ? c.endE : c.endW) : gap + 8; h.bs = last ? 14 : gap + 8; h.kv = last ? 60 : 0; h.kf = last ? 6 : 0; h.stop = last ? 7 : 1; h.hold = last ? 0 : 1; h.proj = 1; h.sd = b.vx > 0 ? 1 : -1; h.x = b.x; h.y = b.y;
}
function sqDone(g, i, b, hit) {
  if (b.v === 5) return;
  const p = g.p[i]; if (!hit) p.sqm += b.a;
  for (let k = 0; k < NO; k++) { const q = g.o[k]; if (q.k === K.SQC && q.ow === i) { q.a++; return; } }
}
// Sát thương của bản đồ: chặn được, không giết được ai, không cho năng lượng
function envHit(g, q, dmg, x, rad) {
  const v = g.p[q], o = g.p[1 - q];
  if (abs(v.x - x) >= HB + rad - 900 || v.inv > 0 || v.st === S.DOWN || v.st === S.RISE || v.st === S.THROWN || v.st === S.KO || v.st === S.BURST) return;
  if (v.st === S.ATK && v.mv === M.U) return;
  if (canBlock(v, o)) { ev(g, EV.BLOCK, q, x, 2600, 0, 1); v.st = S.BSTUN; v.sf = 0; v.stun = 10; v.kf = 0; v.stop = 3; return; }
  const d = Math.min(dmg, v.hp - 1); if (d <= 0) return;
  v.hp -= d; ev(g, EV.HIT, q, v.x, v.y + 3600, d, 9);
  if (v.sh > 0 || v.st === S.HSTUN || v.st === S.AIRHIT || v.st === S.HOLD || v.st === S.GRAB) return;
  interrupt(g, q, v); v.sf = 0; v.sp = 0; v.kf = 0; v.stop = 5;
  if (v.y > 0) { v.st = S.AIRHIT; v.vy = 150; v.vx = 0; v.jug = UNI.jugMax; } else { v.st = S.HSTUN; v.stun = 16; }
}

// ---------- bản đồ sống ----------
function stageTick(g) {
  if (g.live === 0) return;
  const st = STAGES[g.stage], el = ROUND_T - g.time; // số khung đã trôi qua trong hiệp
  if (g.stage === 3) {                                // Paris: tường tiến vào theo dãy hội tụ
    let to = 0; for (let k = 0; k < 4; k++) if (g.time <= SV.wallAt[k] * 60) { to = SV.wallTo[k]; if (g.evN <= k) { g.evN = k + 1; ev(g, EV.STAGE, 3, k + 1, to); } }
    if (g.wl < to) { g.wl = Math.min(to, g.wl + SV.wallV); g.wr = g.wl; }
    return;
  }
  if (g.evK === 0) {
    if (el >= st.first && (el - st.first) % st.every === 0 && g.time > 300) {
      g.evK = 1; g.evT = 0; g.evN++;
      if (g.stage === 1) g.evA = rnd(g, 2) ? 1 : -1;
      if (g.stage === 2) g.evA = g.evN & 1;           // lần lẻ: 1, 3, 6, 10, 15, 21; lần chẵn: soi gương qua giữa sàn
      if (g.stage === 4) { g.evA = 0; g.evB = 0; g.evC = 0; }
      ev(g, EV.STAGE, g.stage, 0, g.evA);
    }
    return;
  }
  g.evT++;
  switch (g.stage) {
    case 0:
      if (g.evT === SV.nodeTel) {
        ev(g, EV.STAGE, 0, 1);
        for (let q = 0; q < 2; q++) {
          const p = g.p[q]; if (p.y > 0 || p.st === S.DOWN || p.st === S.THROWN) continue;
          for (const [c, e] of SV.nodes) if (abs(p.x - c * CELL) < SV.nodeRad) { gainEn(p, e * EU); ev(g, EV.ENERGY, q, e, c); break; }
        }
      }
      if (g.evT >= SV.nodeTel + 30) g.evK = 0;
      return;
    case 1:
      if (g.evT === SV.flowTel) ev(g, EV.STAGE, 1, 1, g.evA);
      if (g.evT > SV.flowTel && g.evT <= SV.flowTel + SV.flowDur) for (let q = 0; q < 2; q++) { const p = g.p[q]; if (p.y === 0 && p.st !== S.THROWN && p.st !== S.GRAB && p.stop === 0) p.x += g.evA * SV.flowV; }
      if (g.evT >= SV.flowTel + SV.flowDur) { g.evK = 0; ev(g, EV.STAGE, 1, 2); }
      return;
    case 2:
      if (g.evT % 9 === 1 && g.evT < 9 * 6) { const q = Math.floor(g.evT / 9), n = SV.tri[q], c = g.evA ? n - 1 : NC - n; const b = spawn(g, K.METEOR, 0, cellMid(c), 0); b.a = n; b.v = g.evA; }
      if (g.evT >= 150) g.evK = 0;
      return;
    case 4:
      if (g.evT % SV.letter === 0) {
        const z = rnd(g, 4); g.evB++; ev(g, EV.STAGE, 4, 1, z, g.evB);
        if ((g.evA >> z) & 1) { spawn(g, K.GIFT, 0, z * 6 * CELL + 3 * CELL, 0); ev(g, EV.STAGE, 4, 2, z); g.evK = 0; g.evC = z + 1; } else g.evA |= 1 << z;
      }
      return;
    default: g.evK = 0;
  }
}

// ---------- đồng hồ riêng của từng người ----------
function timers(g, i) {
  const p = g.p[i], o = g.p[1 - i];
  if (p.cd1 > 0) p.cd1--; if (p.cd2 > 0) p.cd2--; if (p.cd3 > 0) p.cd3--;
  if (p.ch === 0 && p.ch2 < 2) { if (p.ch2t > 0) p.ch2t--; if (p.ch2t === 0) { p.ch2++; p.ch2t = p.ch2 < 2 ? CH[0].s2.cd : 0; } }
  if (p.bufT > 0 && p.stop === 0) { if (--p.bufT === 0) p.buf = 0; }
  if (p.inv > 0) p.inv--; if (p.tinv > 0) p.tinv--;
  if (p.m32 > 0) p.m32--; if (p.m43 > 0) p.m43--;
  if (p.rev > 0) p.rev--; if (p.revImm > 0) p.revImm--;
  if (p.tog > 0) p.tog--; if (p.nomul > 0) p.nomul--; if (p.flick > 0) p.flick--;
  if (p.linkT > 0) p.linkT--; if (p.splitT > 0) p.splitT--;
  if (p.chainT > 0 && --p.chainT === 0 && p.chain > 0) { p.chain = 0; ev(g, EV.CHAIN, i, 0, 0); }
  if (p.shT > 0 && --p.shT === 0 && p.sh > 0) { p.sh = 0; ev(g, EV.SHIELDPOP, i, 2); }
  if (p.orbT > 0 && --p.orbT === 0) popOrb(g, i, 1 - i);
  if (p.ch === 3) pendTick(g, i, p);
  if (g.infEn) p.en = EMAX;
  if (g.regen && p.cbN === 0 && p.st !== S.HSTUN && p.st !== S.AIRHIT && p.st !== S.DOWN && p.orbT === 0 && p.sf > 40 && o.st !== S.ATK) p.hp = Math.min(CH[p.ch].hp, p.hp + 10);
}

// ---------- khởi tạo ----------
export function newMatch(o) {
  const g = newState();
  g.stage = o.stage | 0; g.live = o.live ? 1 : 0; g.rng = (o.seed | 0) || 20260327; g.maxW = o.wins || 2;
  g.train = o.train ? 1 : 0; g.infEn = o.infEn ? 1 : 0; g.noCd = o.noCd ? 1 : 0; g.regen = o.regen ? 1 : 0; g.noTime = o.noTime ? 1 : 0;
  g.p[0].ch = o.c0 | 0; g.p[1].ch = o.c1 | 0; g.round = 0;
  startRound(g, 1); if (o.skipIntro) { g.ph = PH.FIGHT; g.pt = 0; g.p[0].st = 0; g.p[1].st = 0; }
  return g;
}
const KEEP = ['ch', 'en', 'in', 'dW', 'dE', 'dD', 'dJ', 'd1', 'd2', 'd3', 'dU', 'dT', 'dX', 'best', 'hits', 'nU'];
export function startRound(g, first) {
  g.round++; g.ph = PH.INTRO; g.pt = 0; g.time = ROUND_T; g.fz = 0; g.winner = 0;
  g.evT = 0; g.evK = 0; g.evA = 0; g.evB = 0; g.evC = 0; g.evN = 0; g.wl = 0; g.wr = 0; g.wlT = 0;
  // Hết mỗi hiệp hai người đổi bên; bên ở hiệp ba lấy từ số ngẫu nhiên chung
  g.swap = g.round === 1 ? 0 : g.round === 2 ? 1 : rnd(g, 2);
  for (let k = 0; k < NO; k++) clearObj(g.o[k]);
  const pr = rnd(g, 5), pr2 = (pr + 1 + rnd(g, 4)) % 5;
  for (let i = 0; i < 2; i++) {
    const p = g.p[i], keep = KEEP.map((k) => p[k]);
    for (const k in p) p[k] = 0;
    KEEP.forEach((k, n) => { p[k] = keep[n]; });
    if (first) for (const k of KEEP) if (k !== 'ch' && k !== 'in') p[k] = 0;
    const left = (i === 0) === (g.swap === 0);
    p.x = left ? 7 * CELL + CELL / 2 : 16 * CELL + CELL / 2; p.face = left ? 1 : -1; p.hp = CH[p.ch].hp; p.ch2 = p.ch === 0 ? 2 : 0; p.st = S.INTRO;
    p.prime = i === 0 ? pr : pr2;
    if (g.infEn) p.en = EMAX;
  }
  ev(g, EV.ROUND, 0, g.round);
}

function finishRound(g, w, why) {
  g.ph = PH.KO; g.pt = 0; g.winner = w; g.lastWin = why;
  if (w === 1) g.w0++; else if (w === 2) g.w1++; else g.draws++;
  ev(g, EV.KO, w - 1, why);
}

// ---------- một khung hình ----------
export function step(g, i0, i1) {
  g.ev.length = 0; g.f++;
  const p = g.p[0], q = g.p[1];
  readInput(g, p, q, i0 | 0); readInput(g, q, p, i1 | 0);
  if (g.fz > 0) { g.fz--; return g; }
  if (g.ph === PH.MATCH) { g.pt++; return g; }
  if (g.ph === PH.INTRO) {
    g.pt++; const L = g.round === 1 ? 150 : 120;
    if (g.pt >= L) { g.ph = PH.FIGHT; g.pt = 0; toIdle(p); toIdle(q); p.buf = 0; q.buf = 0; ev(g, EV.FIGHT, 0); }
    return g;
  }
  g.pt++;
  if (g.ph === PH.FIGHT) {
    if (!g.noTime && g.time > 0) g.time--;
    // Bung ra: chỉ khi đang bị đánh
    for (let i = 0; i < 2; i++) {
      const v = g.p[i], o = g.p[1 - i];
      if (v.buf === C.ULT && !v.burst && v.en >= UNI.burstCost && (v.st === S.HSTUN || v.st === S.AIRHIT || (v.st === S.HOLD && v.sp === 0)) && v.sf >= 1) doBurst(g, i, v, o);
    }
  }
  MB[0].on = 0; MB[1].on = 0;
  OX[0] = p.x; OX[1] = q.x; OT[0] = throwable(p) ? 1 : 0; OT[1] = throwable(q) ? 1 : 0; LATE[0] = LATE[1] = POP[0] = POP[1] = 0;
  if (p.stop > 0) p.stop--; else updateFighter(g, 0);
  if (q.stop > 0) q.stop--; else updateFighter(g, 1);
  late(g, 0); late(g, 1);
  bodies(g);
  for (let k = 0; k < NO; k++) if (g.o[k].k !== 0) objTick(g, k);
  // Đòn tay chân: xét cả hai người trên cùng một khung rồi mới áp, nên hai đòn cùng lúc thì cùng trúng
  const c0 = touch(0, p, q), c1 = touch(1, q, p);
  if (c0) melee(g, 0, 1);
  if (c1) melee(g, 1, 0);
  if (c0 && c1) p.stop = q.stop = Math.max(p.stop, q.stop, HM[0].stop, HM[1].stop);   // hai đòn đổi nhau: cùng khựng như nhau
  throws(g);
  if (g.ph === PH.FIGHT) stageTick(g);
  bodies(g);
  timers(g, 0); timers(g, 1);
  if (g.ph === PH.FIGHT) {
    if (g.train) { if (p.hp <= 0) p.hp = 1; if (q.hp <= 0) q.hp = 1; }
    if (p.hp <= 0 || q.hp <= 0) {
      const w = p.hp <= 0 && q.hp <= 0 ? 0 : p.hp <= 0 ? 2 : 1;
      for (const v of [p, q]) if (v.hp <= 0) { interrupt(g, v === p ? 0 : 1, v); v.st = S.AIRHIT; v.sf = 0; v.vy = Math.max(v.vy, 380); v.vx = v === p ? (p.x <= q.x ? -90 : 90) : (q.x <= p.x ? -90 : 90); if (v.y === 0) v.y = 1; v.stop = 0; v.lau = 1; v.jug = 9; }
      finishRound(g, w, 0);
    } else if (g.time <= 0) {
      const a = p.hp * CH[q.ch].hp, b = q.hp * CH[p.ch].hp;
      ev(g, EV.TIMEUP, 0); finishRound(g, a > b ? 1 : b > a ? 2 : 0, 1);
    }
  } else if (g.ph === PH.KO) {
    const need = g.maxW, T = 210;
    if (g.pt === 70) for (let i = 0; i < 2; i++) { const v = g.p[i]; if (g.winner === i + 1 && v.y === 0 && v.st !== S.AIRHIT && v.st !== S.DOWN) { toIdle(v); v.st = S.WIN; } else if (g.lastWin === 1 && g.winner !== i + 1 && v.y === 0) { toIdle(v); v.st = S.LOSE; } }
    if (g.pt >= T) {
      if (g.w0 >= need || g.w1 >= need || g.round >= 5) { g.ph = PH.MATCH; g.pt = 0; g.winner = g.w0 > g.w1 ? 1 : g.w1 > g.w0 ? 2 : 0; ev(g, EV.MATCH, g.winner - 1); } else startRound(g, 0);
    }
  }
  return g;
}

function touch(i, a, v) {
  const m = MB[i];
  return m.on === 1 && v.x + HB > m.x0 && v.x - HB < m.x1 && v.y <= m.y1 && v.y + tall(v) >= m.y0;
}
function melee(g, i, vi) {
  const a = g.p[i], h = HM[i];
  if (h.sd === 0) h.sd = a.x === g.p[vi].x ? a.face : (g.p[vi].x > a.x ? 1 : -1);
  const v = g.p[vi]; h.x = clamp(a.x + a.face * (HB + 900), Math.min(a.x, v.x - 600), Math.max(a.x, v.x + 600)); h.y = clamp(a.y + 2900, v.y + 900, v.y + HH - 400);
  const r = hitFighter(g, i, vi, h);
  if (r === 0) return;
  if (r === 5) { a.hph |= MB[i].ph || 1; if (MB[i].ph === 0) a.hit = 3; return; }
  if (a.st === S.ATK) { a.hph |= MB[i].ph; a.hit = r === 1 ? 1 : a.hit === 1 ? 1 : r; }
}

function throws(g) {
  if (g.ph !== PH.FIGHT) return;
  const ok = (i) => { const p = g.p[i], o = g.p[1 - i]; return p.st === S.GRAB && p.mph === 0 && p.stop === 0 && p.mf > UNI.throwS && p.mf <= UNI.throwS + UNI.throwA && abs(o.x - p.x) - 2 * HB <= CH[p.ch].thr.rg && throwable(o) && (o.x - p.x) * p.face >= 0; };
  const a = ok(0), b = ok(1);
  if (a && b) { tech(g, 0, g.p[0], g.p[1]); return; }
  if (!a && !b) return;
  const i = a ? 0 : 1, p = g.p[i], o = g.p[1 - i];
  if (o.st === S.GRAB && o.mf <= UNI.throwS + UNI.throwA) { tech(g, i, p, o); return; } // cả hai cùng túm
  p.mph = 1; p.mf = 0; p.hit = 1; interrupt(g, 1 - i, o); o.st = S.THROWN; o.sf = 0; o.sp = 0; o.kf = 0; o.eT = 0; o.face = -p.face; p.inv = 40;
  o.x = clamp(p.x + p.face * 2 * HB, g.wl + HB, SW - g.wr - HB);
  ev(g, EV.GRABBED, i, 0, o.x);
}
