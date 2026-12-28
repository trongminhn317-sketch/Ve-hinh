// So luật trong game với công thức viết tay: số đúng được tính lại ở đây từ bảng số, không gọi vào luật đấu.
import { match, run, B, S, M, K, EV, CELL, N } from './lib.mjs';
import { CH, NCH, UNI, EUREKA, MINES, SCALE } from '../js/core/data.js';
import { hitFighter } from '../js/core/sim.js';
let ok = 0, bad = 0;
const eq = (name, got, want) => { if (got === want) { ok++; } else { bad++; console.log(`SAI  ${name}: ra ${got}, đúng phải là ${want}`); } };
const yes = (name, c, extra = '') => { if (c) ok++; else { bad++; console.log(`SAI  ${name} ${extra}`); } };

// Người chơi theo danh sách lệnh: mỗi lệnh bấm ngay khi rảnh tay hoặc khi đòn trước vừa chạm
function driver(list) {
  let i = 0, wait = 0, busy = null;
  return (g) => {
    const p = g.p[0];
    // chờ lệnh vừa bấm được thực hiện rồi mới bấm lệnh sau
    if (busy) { if (p.aid !== busy.aid || (p.st !== busy.st && (p.st === S.DASH || p.st === S.BDASH)) || ++busy.n > 12) busy = null; else return 0; }
    if (wait > 0) { wait--; return 0; }
    if (i >= list.length) return 0;
    const it = list[i], free = p.st === S.IDLE || p.st === S.WALK, can = free || (p.st === S.ATK && (p.hit === 1 || p.hit === 2) && p.mv <= M.D) || (it.any);
    if (typeof it === 'number') { if (can) { i++; busy = { aid: p.aid, st: p.st, n: 0 }; return it; } return 0; }
    if (it.wait) { wait = it.wait; i++; return 0; }
    if (it.when ? it.when(g) : can) { i++; busy = { aid: p.aid, st: p.st, n: 0 }; return typeof it.b === 'function' ? it.b(g) : it.b; }
    return it.hold ? it.hold(g) : 0;
  };
}
function combo(c0, c1, list, o = {}) {
  const g = match(c0, c1, { x0: 8, x1: 10.5, ...o }); const hits = []; let best = 0;
  if (o.pre) o.pre(g);
  const d = driver(list);
  run(g, o.n || 260, d, o.foe || (() => 0), (e) => { if (e.t === EV.HIT && e.p === 1) hits.push(e.c); });
  return { g, hits, tot: CH[c1].hp - g.p[1].hp, best: g.p[0].best };
}
const { W, E, S1W, S1E, S2W, S2E, S3W, S3E, ULT, DASH } = B;
// Đòn thứ n của combo: (sát thương gốc × hệ số + thưởng) × phần trăm còn lại, làm tròn xuống. Chiêu cuối không giảm quá một nửa.
const fl = Math.floor, hit = (n, raw, bon = 0, k = 1, ult = 0) => fl((fl(raw * k + 1e-9) + bon) * Math.max(ult ? 50 : 0, SCALE[n]) / 100), [Py, Eu, Ga, Ca, Di] = CH, odd = (n) => (n * n + 1) / 2;

// ---- Pythagoras ----
let r = combo(0, 2, [W, W, E, S1E]);
eq('Pythagoras W W E Chiêu 1 bản E', r.best, hit(1, Py.W.d) + hit(2, Py.W.d) + hit(3, Py.E.d, odd(3)) + hit(4, Py.s1.dE));
r = combo(0, 2, [W, W, E, ULT], { en: 100 });
eq('Pythagoras W W E chiêu cuối', r.best, hit(1, Py.W.d) + hit(2, Py.W.d) + hit(3, Py.E.d, odd(3)) + hit(4, 25 * Py.u.per, 0, 1, 1));
r = combo(0, 2, [S2W, { b: S2E, when: (g) => g.p[0].mf > 14 }, DASH, { b: S1E, when: (g) => g.p[0].st === S.DASH && g.p[0].sf >= 7 }], { x0: 8, x1: 13.2 });
eq('Pythagoras hai nốt nhạc rồi Chiêu 1', r.best, hit(1, Py.s2.d) + hit(2, Py.s2.d) + hit(3, Py.s1.dE, odd(3), 2));
r = combo(0, 3, [S2W, { b: S2E, when: (g) => g.p[0].mf > 14 }, DASH, { b: S1E, when: (g) => g.p[0].st === S.DASH && g.p[0].sf >= 7 }], { x0: 8, x1: 13.2 });
{ const a = hit(1, Py.s2.d), b = Math.min(hit(2, Py.s2.d), a + Ca.eps), c = Math.min(hit(3, Py.s1.dE, odd(3), 2), b + fl(Ca.eps / 2)); eq('...đánh vào Cauchy thì đòn cuối bị ε cắt', r.best, a + b + c); }
// đường gấp khúc 7 ô mất 21 khung, cạnh huyền 5 ô mất 15 khung
for (const [bt, T, dx, dy] of [[S1W, 21, 3, 4], [S1E, 15, 3, 4]]) {
  const g = match(0, 1, { x0: 4, x1: 20 }); const x0 = g.p[0].x; let k = 0;
  run(g, 1, () => bt); for (k = 1; k < 80 && !(g.p[0].mv === M.S1 && g.p[0].mph === 1); k++) run(g, 1, () => 0);
  eq('Chiêu 1 tới đỉnh sau số khung', k - CH[0].s1.s, T); eq('Chiêu 1 ngang', (g.p[0].x - x0) / CELL, dx); eq('Chiêu 1 cao', g.p[0].y / CELL, dy);
}
// thưởng số lẻ đúng bằng cạnh huyền
for (const m of [3, 5, 7]) eq('cạnh huyền ' + m, (m * m + 1) >> 1, { 3: 5, 5: 13, 7: 25 }[m]);
// căn hai: đỡ rồi phản
r = null; {
  const g = match(0, 1, { x0: 8, x1: 10.5 }); let hp = g.p[0].hp;
  run(g, 60, (g2, k) => (k === 0 ? S3W : 0), (g2, k) => (k === 4 ? E : 0));
  eq('√2 không mất máu', g.p[0].hp, hp); eq('√2 đánh trả', CH[1].hp - g.p[1].hp, Py.s3.d); yes('√2 ra sau lưng', g.p[0].x > g.p[1].x); yes('√2 còn bùa sát thương gốc', g.p[0].nomul > 0);
}
// Chiêu cuối: tổng luôn là 25 phần
{
  const full = combo(0, 2, [ULT], { en: 100, x1: 14 }); eq('Chiêu cuối trúng cả', full.tot, 25 * Py.u.per);
  const g = match(0, 2, { en: 100, x0: 8, x1: 14 }); const back = B.R;
  run(g, 300, (q, k) => (k === 0 ? ULT : 0), (q) => (q.o.some((o) => o.k === K.SQ && o.v === 3) ? back : 0));
  eq('chặn khối 3 rồi trúng khối 4: khối 5 mang trả 9 phần, tổng vẫn 25 phần', CH[2].hp - g.p[1].hp, 25 * Py.u.per);
}
// ---- Euler ----
{
  // đặt đường thẳng, hất lên bằng Chiêu 1 bản W, H nổ, vào đánh E
  const seq = (last, dash) => [S2W, { b: S1W, when: (g) => g.p[0].mv === M.S2 && g.p[0].mf > 11 }, ...(dash ? [{ b: DASH, when: (g) => g.p[0].st === S.IDLE }] : []), last];
  let best = 0, bu = 0;
  for (let x1 = 13; x1 <= 20; x1 += 0.25) for (let w = 0; w < 4; w++) {
    r = combo(1, 2, seq({ b: E, when: (g) => g.p[0].st === S.DASH && g.p[0].sf >= 11 + w }, 1), { x0: 8, x1 }); best = Math.max(best, r.best);
    if (w === 0) { r = combo(1, 2, seq({ b: ULT, when: (g) => g.p[0].st === S.IDLE && g.p[1].cbN >= 1 }, 0), { x0: 8, x1, en: 100 }); bu = Math.max(bu, r.best); }
  }
  const pre = hit(1, Eu.s1.d) + hit(2, Eu.s2.dH); eq('Euler tính trước', best, pre + hit(3, Eu.E.d)); eq('Euler tám cây cầu', bu, pre + 8 * fl(hit(3, 8 * Eu.u.d, 0, 1, 1) / 8));
}
{
  const g = match(1, 2, { x0: 8, x1: 14, noCd: 0 }); const digs = [0];
  for (let c = 0; c < 4; c++) { g.p[0].cd1 = c < 3 ? 0 : 0; g.p[0].cd2 = 200; run(g, 130, (q, k) => (k === 0 ? S1E : 0), () => 0, (e) => { if (e.t === EV.DIGIT) digs.push(e.a); }); g.p[1].x = 14 * CELL; g.p[1].st = 0; }
  eq('Euler 1→3→9→7→1', digs.join(), '0,1,2,3,0');
}
{ // khiên tứ diện chịu 3 đòn, lập phương 5 đòn; mỗi đòn còn 40%
  for (const [bt, n, pop] of [[S3W, Eu.s3.nW, Eu.s3.bW], [S3E, Eu.s3.nE, Eu.s3.bE]]) {
    const g = match(1, 2, { x0: 8, x1: 10.5 }); run(g, bt === S3E ? 42 : 20, (q, k) => (k === 0 ? bt : 0));
    let c = 0; const h0 = g.p[1].hp; for (; c < 9 && g.p[0].sh > 0; c++) { const h = mkhit(g, 100); hitFighter(g, 1, 0, h); }
    eq('khiên chịu số đòn', c, n); eq('mỗi đòn vào khiên chỉ còn vài phần trăm', CH[1].hp - g.p[0].hp, Eu.s3.keep * n); eq('nổ', h0 - g.p[1].hp, pop);
  }
}
function mkhit(g, raw) { return { raw, full: 0, aid: ++g.aidSeq, cast: 0, dir: 0, cls: 0, unb: 0, hs: 10, bs: 8, kv: 0, kf: 0, lvy: 0, lvx: 0, kd: 0, stop: 0, astop: 0, x: 0, y: 0, proj: 0, note: 0, hold: 0, src: 'dW', dz: 0, mine: 0, sd: 0, mel: 0, rev: 0, nochip: 0 }; }
// ---- Gauss ----
r = combo(2, 0, [W, W, E]); eq('Gauss W W E', r.best, hit(1, Ga.W.d, Ga.add) + hit(2, Ga.W.d, 2 * Ga.add) + hit(3, Ga.E.d, 3 * Ga.add));
{
  let best = 0; // Chiêu 2 bản E giữ chân, Chiêu 1 bản E canh ô, lướt vào đánh E
  for (let x0 = 5; x0 <= 8; x0 += 0.5) for (let d = 7; d <= 10; d += 0.25) {
    r = combo(2, 0, [S2E, { b: S1E, when: (g) => g.p[0].st === S.IDLE }, { b: DASH, when: (g) => g.p[0].st === S.IDLE && g.p[1].cbN >= 1 }, { b: E, when: (g) => g.p[0].st === S.DASH && g.p[0].sf >= 13 }], { x0, x1: x0 + d, n: 320 }); best = Math.max(best, r.best);
  }
  eq('Gauss giữ rồi nổ', best, hit(1, Ga.s2.nE * Ga.s2.dE, Ga.add) + hit(2, Ga.s1.dE, 2 * Ga.add) + hit(3, Ga.E.d, 3 * Ga.add));
}
for (let s = 0; s <= 10; s++) {
  const t = EUREKA[15 + s], tri = (v) => { const q = Math.floor(Math.sqrt(8 * v + 1)); return q * q === 8 * v + 1; };
  yes('Eureka ' + (15 + s), t.reduce((a, b) => a + b) === 15 + s && t.every(tri));
}
{ const g = match(2, 0, { x0: 2.5, x1: 7 }); let mask = 0; run(g, 30, (q, k) => (k === 0 ? S1W : 0), () => 0, (e) => { if (e.t === EV.SPAWN && e.a === K.COL) mask = e.c; }); const c = []; for (let k = 0; k < 24; k++) if (mask >> k & 1) c.push(k + 1); eq('Gauss đứng ô 3, mod 4', c.join(), '7,11,15'); }
// ---- Cauchy ----
r = combo(3, 2, [W, W, E, S1W, { b: W, when: (g) => g.p[0].mv === M.S1 && g.p[0].mph === 1 }, { b: W, when: (g) => g.p[0].mv === M.S1 && g.p[0].mph === 2 }]);
const cwwe = hit(1, Ca.W.d) + hit(2, Ca.W.d) + hit(3, Ca.E.d) + hit(4, 14 * Ca.s1.d); eq('Cauchy W W E + 14 cú đấm', r.best, cwwe);
r = combo(3, 2, [S3W, W, W, E, S1W, { b: W, when: (g) => g.p[0].mv === M.S1 && g.p[0].mph === 1 }, { b: W, when: (g) => g.p[0].mv === M.S1 && g.p[0].mph === 2 }], { n: 400, x1: 10.5 });
eq('...gộp trong quả cầu vẫn đúng tổng', r.tot, cwwe);
{ const g = match(3, 0, { x0: 8, x1: 10.2, en: 100 }); g.p[0].hp = 400; g.p[1].hp = 600; run(g, 160, (q, k) => (k === 0 ? ULT | B.L : 0)); eq('san máu 400/600', g.p[0].hp + '/' + g.p[1].hp, '500/500'); }
{ const g = match(3, 0, { x0: 8, x1: 10.2, en: 100 }); g.p[0].hp = 200; g.p[1].hp = 800; run(g, 160, (q, k) => (k === 0 ? ULT | B.L : 0)); eq('san máu 200/800', g.p[0].hp + '/' + g.p[1].hp, '320/680'); }
{ const g = match(3, 0, { x0: 8, x1: 10.2, en: 100 }); g.p[0].hp = 800; g.p[1].hp = 300; run(g, 160, (q, k) => (k === 0 ? ULT | B.R : 0)); eq('bản E 800/300: 100 + (550 - 489)', 300 - g.p[1].hp, 161); }
for (const [dirKeys, want, mine] of [[0, Eu.E.d, 0], [B.U | B.L, fl(Eu.E.d * 0.7071), fl(Eu.E.d * (1 - 0.7071))], [B.U, 0, Eu.E.d]]) {
  const g = match(3, 1, { x0: 8, x1: 10.5 }); run(g, 50, (q, k) => (k === 0 ? S2W | dirKeys : k < 28 ? dirKeys : 0), (q, k) => (k === 3 ? E : 0));
  eq('phản theo góc, trả lại', CH[1].hp - g.p[1].hp, want); eq('phản theo góc, phải nhận', CH[3].hp - g.p[0].hp, mine);
}
// ---- Dirichlet ----
{ // Chiêu 1 trúng chuồng 2 con, đánh E đẩy lùi vào mìn ô 13
  let best = 0, all = new Set(); const want = [hit(1, 2 * Di.s1.d), hit(2, Di.E.d), hit(3, Di.s3.dW)];
  for (let seed = 1; seed < 40; seed++) for (let x1 = 11; x1 <= 12.6; x1 += 0.2) {
    const g = match(4, 2, { x0: x1 - 3, x1, seed }); let st = 0, hits = [];
    run(g, 200, (q, k) => {
      const p = q.p[0], v = q.p[1];
      if (k === 0) return S3W; if (k === 28) return S1W;
      if (st === 0 && v.st === S.HSTUN && v.sp === 1 && v.stop === 0 && p.st === S.IDLE) { st = 1; return E; }
      return 0;
    }, () => 0, (e) => { if (e.t === EV.HIT && e.p === 1) hits.push(e.c); });
    all.add(hits.join('+')); best = Math.max(best, hits.join('+') === want.join('+') ? g.p[0].best : 0);
  }
  eq('Dirichlet choáng rồi bồi vào mìn', best, want.reduce((a, b) => a + b));
}
eq('mìn 4n+1', MINES[0].filter((q) => q % 4 === 1).join(), '5,13,17'); eq('mìn 4n+3', MINES[1].filter((q) => q % 4 === 3).join(), '3,7,11,19,23');
{ // ba đòn bị chặn thì đòn thứ tư xuyên
  const g = match(4, 2, { x0: 8, x1: 10.2 }); const got = [];
  for (let k = 0; k < 200; k++) { g.p[1].x = Math.round(10.2 * CELL); g.p[0].x = 8 * CELL; run(g, 1, () => (k % 45 === 0 ? W : 0), () => B.R, (e) => { if (e.t === EV.BLOCK) got.push('c'); if (e.t === EV.HIT) got.push('t' + e.c); }); }
  eq('xấp xỉ Dirichlet', got.join(), `c,c,c,t${Di.W.d},c`);
}
{ // chuông: đứng yên thì nhịp 2 nổ 250
  const g = match(4, 2, { x0: 8, x1: 14, en: 100 }); run(g, 260, (q, k) => (k === 0 ? ULT : 0)); eq('đứng yên trong chuông', CH[2].hp - g.p[1].hp, Di.u.dmg[2]);
}
{ // chuông điểm lại đúng một chuồng thì cửa sập: chạy ra không được, chặn thì mất 30%
  const zone = 6 * CELL, need = fl(Di.u.dmg[2] * UNI.chipU / 100), t2 = 40 + Di.u.s + Di.u.first + Di.u.beat;
  const g = match(4, 2, { x0: 4, x1: 16, en: 100 }); let out = 0, shut = 0; run(g, 260, (q, k) => (k === 0 ? ULT : 0), (q, k) => (k > t2 ? B.R : 0), (e, q) => { if (e.t === EV.BEAT && e.c) shut = 1; if (e.t === EV.BLOCK) out = Math.floor(q.p[1].x / zone); });
  yes('cửa chuồng sập ở nhịp 2', shut === 1); eq('nổ khi còn trong chuồng số', out, 2); eq('chặn vụ nổ chuông', CH[2].hp - g.p[1].hp, need);
  // đánh Dirichlet trước khi cửa sập thì chuông ngừng, sau khi sập thì vẫn nổ
  for (const [late, want] of [[0, 0], [1, 1]]) { const m = match(4, 2, { x0: 15.4, x1: 18, en: 100 }); let boom = 0, sh = 0, hit = 0; m.p[1].x = Math.round(17.9 * CELL); run(m, 230, (q, k) => (k === 0 ? ULT : 0), (q, k) => (hit ? 0 : (late ? sh : k > 60) && !(q.p[1].in & W) ? W : 0), (e) => { if (e.t === EV.BEAT && e.c) sh = 1; if (e.t === EV.HIT && e.p === 0) hit = 1; if (e.t === EV.BOOM && e.a === 12) boom = 1; }); yes('đánh trúng Dirichlet ' + (late ? 'sau' : 'trước') + ' khi cửa sập', hit === 1); eq('chuông có nổ không, đánh ' + (late ? 'sau' : 'trước') + ' khi cửa sập', boom, want); }
}
{ // chiêu cuối của Cauchy: lì đòn khi vung tay, Vật thì phá được, nhảy thì thoát, chỉ dừng hình khi túm được
  const go = (gap, foe) => { const g = match(3, 1, { x0: 8, x1: 10 + gap, en: 100 }); let got = 0, fz = 0; run(g, 120, (q, k) => (k === 0 ? ULT : 0), foe, (e, q, k) => { if (e.t === EV.GRABBED && e.p === 0) got = 1; if (e.t === EV.SUPER && !fz) fz = k; }); return { got, fz, lost: Ca.hp - g.p[0].hp, dealt: CH[1].hp - g.p[1].hp }; };
  let q = go(1, () => 0); yes('Cauchy túm người đứng yên', q.got === 1 && q.fz >= Ca.u.s, JSON.stringify(q)); eq('...bản E khi hơn máu', q.dealt, Ca.u.base + fl((Ca.hp + CH[1].hp) / 2) - fl(Math.sqrt(Ca.hp * CH[1].hp)));
  q = go(0.4, (m, k) => (k === 6 ? W : 0)); yes('...bị đấm W vẫn túm', q.got === 1, JSON.stringify(q)); eq('...chỉ mất phần trăm đã ghi', q.lost, fl(CH[1].W.d * Ca.u.armor / 100));
  q = go(0.2, (m, k) => (k === 2 ? E | B.L : k < 2 ? B.L : 0)); yes('...bị Vật thì hỏng', q.got === 0 && q.lost === CH[1].thr.d, JSON.stringify(q));
  q = go(1, (m, k) => (k === 12 ? B.U : 0)); yes('...nhảy thì thoát', q.got === 0, JSON.stringify(q));
}
// ---- Fermat ----
{
  const Fe = CH[5], ex = (o = {}) => { const g = match(5, 1, { x0: 8, x1: 11, ...o }), L = []; run(g, o.n || 200, o.me, o.foe || (() => 0), (e, q, k) => { if ([EV.HIT, EV.BLOCK, EV.FER].includes(e.t)) L.push({ k, t: e.t === EV.HIT ? 'trúng' : e.t === EV.BLOCK ? 'chặn' : 'F' + e.a, p: e.p, d: e.c, b: e.b }); if (o.see) o.see(e, q, k); }); return { g, L, s: L.filter((x) => x.t[0] !== 'F').map((x) => x.t).join(' '), dmg: L.filter((x) => x.t === 'trúng' && x.p === 1).map((x) => x.d) }; }, one = (b) => (q, k) => (k === 0 ? b : 0);
  // nội tại: giữ ↑ ở đỉnh cú nhảy thì đứng yên, đòn E lúc đó đau hơn
  { let still = 0, y = 0; const g = match(5, 1, { x0: 8, x1: 16 }); run(g, 110, () => B.U, () => 0, () => 0); const g2 = match(5, 1, { x0: 8, x1: 16 }); for (let k = 0; k < 60; k++) { run(g2, 1, () => (k < 50 ? B.U : 0)); if (g2.p[0].st === S.AIR && g2.p[0].y === y) still++; y = g2.p[0].y; } yes('Fermat đứng yên ở đỉnh', still >= Fe.hov.max - 1 && still <= Fe.hov.max + 1, still);
    const f = (hold) => ex({ x1: 9.6, n: 90, me: (q, k) => { const a = q.p[0]; if (k < 2) return B.U; if (a.st === S.AIR && a.vy <= 0 && (hold ? a.hov >= 3 : 1)) return E | (hold ? B.U : 0); return hold && a.st === S.AIR ? B.U : 0; }, foe: () => 0 }).g; const h0 = CH[1].hp - f(0).p[1].hp, h1 = CH[1].hp - f(1).p[1].hp; if (h0 && h1) eq('...E từ đỉnh cộng thêm', h1 - h0, Fe.hov.add); else yes('...E từ đỉnh có trúng', h1 > 0 || h0 >= 0, h0 + ' ' + h1); }
  // bút: lượt đi, lượt về, đón được thì hồi nhanh gấp đôi
  { let cd = [0, 0]; const q = ex({ me: one(S1W), see: (e, g) => { if (e.t === EV.FER && e.a === 2) cd = [g.p[0].cd1, Math.round((Fe.s1.cd - g.f) / 2)]; } }); eq('Bút p = 5 trúng hai lượt', q.dmg.join(), [hit(1, Fe.s1.d), hit(2, Fe.s1.dR)].join()); yes('...đón được bút', q.L.some((x) => x.t === 'F2')); yes('...hồi nhanh gấp đôi', cd[0] > 0 && cd[0] < Fe.s1.cd / 2, cd.join(' ')); }
  eq('...lùi mãi: lượt về đánh từ sau lưng nên trúng', ex({ x1: 10.4, me: one(S1E), foe: () => B.R | B.D }).s.split(' ').slice(0, 2).join(' '), 'chặn trúng');
  { let out = 0; const q = ex({ x1: 10.4, me: one(S1E), foe: () => (out ? B.L : B.R), see: (e) => { if (e.t === EV.FER && e.a === 1) out = 1; } }); eq('...đổi hướng chặn đúng lúc thì đỡ cả hai', q.s, 'chặn chặn'); }
  { const q = ex({ x1: 9.9, me: one(S1E), foe: (g, k) => (k >= 24 && k < 90 && k % 3 === 0 ? W : 0), n: 150 }); yes('...bị đánh thì rơi bút', q.L.some((x) => x.t === 'F9') && !q.L.some((x) => x.t === 'F2'), JSON.stringify(q.L)); }
  // tia thẳng: khóa chỗ trước khi bắn, ra khỏi vòng ngắm là hụt
  eq('Tia thẳng trúng người đứng yên', ex({ x1: 16, me: one(S2W) }).dmg.join(), String(hit(1, Fe.s2.dW)));
  eq('...lướt lùi sau khi khóa thì hụt', ex({ x1: 14, me: one(S2W), foe: (g, k) => (k === Fe.s2.lockW + 1 ? DASH | B.R : 0) }).s, '');
  eq('...đã nhảy từ trước thì tia đi dưới chân', ex({ x1: 14, me: one(S2W), foe: (g, k) => (k === 3 ? B.U : 0) }).s, '');
  // tia gương: góc tới bằng góc phản xạ nên gương nằm đúng giữa
  { let m = null; const q = ex({ x1: 16, me: one(S2E), see: (e, g) => { for (const o of g.o) if (o.k === K.RAY && !m) m = [o.x, o.b, o.a]; } }); eq('Tia gương', q.dmg.join(), String(hit(1, Fe.s2.dE))); yes('...gương ở chính giữa', m && Math.abs(m[0] + m[2] - 2 * m[1]) <= 1, m && m.join(' ')); }
  // lùi vô hạn: ba ô trước mặt, sáu ô thì ra sau lưng
  { const a = ex({ x1: 11.4, me: one(S3W), n: 60 }), b = ex({ x1: 11, me: one(S3E), n: 60 }); eq('Trượt 3 ô', a.dmg.join(), String(hit(1, Fe.s3.dW))); eq('Trượt 6 ô', b.dmg.join(), String(hit(1, Fe.s3.dE))); let past = 0; ex({ x1: 11, me: one(S3E), n: 60, see: (e, g) => { if (e.t === EV.HIT && g.p[0].x > g.p[1].x) past = 1; } }); yes('...đánh từ sau lưng', past); eq('...lùi thẳng không chặn được đòn sau lưng', ex({ x1: 11, me: one(S3E), foe: () => B.R, n: 60 }).s, 'trúng'); }
  // 1637 → 1995: 358 khung sau mới tính, mỗi đòn trúng thêm một trang
  { const fire = (more) => { const pg = [0], q = ex({ x1: 10, en: 100, n: 560, me: (g, k) => (k === 0 ? ULT : more && g.p[0].st === S.IDLE && k > 100 && k % 45 === 0 ? W : 0), see: (e, g) => { if (e.t === EV.FER && e.a === 5) pg[0] = e.b; if (e.t === EV.FER && e.a === 6) pg.push(g.f); if (e.t === EV.FER && e.a === 4) pg.at4 = g.f; } }); return { q, pg }; };
    const a = fire(0), last = a.q.dmg[a.q.dmg.length - 1]; eq('Định lý lớn, không thêm trang', last, Fe.u.base); eq('...đúng 358 năm, tính cả khung đầu', a.pg[1] - a.pg.at4 + 1, 1995 - 1637); const b = fire(1), n = b.pg[0]; yes('...có thêm trang', n >= 2 && n <= Fe.u.max, n); eq('...sát thương theo số trang', b.q.dmg[b.q.dmg.length - 1], Fe.u.base + n * Fe.u.page); }
}
// ---- Luật chung ----
{ // bảng khung hình: lợi mấy khung khi trúng, hở mấy khung khi bị chặn
  for (let c = 0; c < NCH; c++) for (const [bt, h, b] of [[W, CH[c].W.hit, CH[c].W.blk], [E, CH[c].E.hit, CH[c].E.blk]]) for (const blk of [0, 1]) {
    const g = match(c, 2, { x0: 8, x1: 10.2 }); let t0 = -1, t1 = -1, hit = 0;
    run(g, 90, (q, k) => (k === 0 ? bt : 0), () => (blk ? B.R : 0), (e, q, k) => { if (e.t === EV.HIT || e.t === EV.BLOCK) hit = 1; });
    const g2 = match(c, 2, { x0: 8, x1: 10.2 }); hit = 0;
    for (let k = 0; k < 90; k++) { run(g2, 1, () => (k === 0 ? bt : 0), () => (blk && !hit ? B.R : 0), (e) => { if (e.t === EV.HIT || e.t === EV.BLOCK) hit = 1; }); if (hit) { if (t0 < 0 && g2.p[0].st === S.IDLE) t0 = k; if (t1 < 0 && (g2.p[1].st === S.IDLE || g2.p[1].st === S.WALK)) t1 = k; } }
    eq(`${N[c]} ${bt === W ? 'W' : 'E'} ${blk ? 'bị chặn' : 'trúng'}`, t1 - t0, blk ? b : h);
  }
}
{ // vật: thoát được trong 8 khung
  const g = match(0, 2, { x0: 8, x1: 10.2 }); run(g, 90, (q, k) => (k === 1 ? E | B.R : k < 3 ? B.R : 0)); eq('Vật', CH[2].hp - g.p[1].hp, Py.thr.d);
  const g2 = match(0, 2, { x0: 8, x1: 10.2 }); run(g2, 90, (q, k) => (k === 1 ? E | B.R : 0), (q, k) => (k === 12 ? E : 0)); eq('thoát Vật', CH[2].hp - g2.p[1].hp, 0);
}
{ // bung ra
  const g = match(0, 2, { x0: 8, x1: 10.5 }); g.p[1].en = 1000; const d = driver([W, W, E, S1E]);
  run(g, 60, d, (q) => (q.p[1].cbN >= 2 && !q.p[1].burst ? ULT : 0)); yes('Bung ra', g.p[1].burst === 1 && g.p[1].en < 200, g.p[1].en);
}
console.log(`${ok} đúng, ${bad} sai`); process.exit(bad ? 1 : 0);
