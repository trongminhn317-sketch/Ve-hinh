// Kiểm tra: cùng nút bấm thì ra cùng kết quả; lưu rồi khôi phục không lệch; tua lùi như khi đấu online không lệch;
// và hai phía sân có được đối xử như nhau không.
import { newMatch, step } from '../js/core/sim.js';
import { newState, copyState, packState, unpackState, hashState, assertInts, STATE_LEN } from '../js/core/state.js';
import { B, SW } from '../js/core/const.js';
import { NCH } from '../js/core/data.js';

let seed = 1;
const R = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
const BTN = [B.W, B.E, B.S1W, B.S1E, B.S2W, B.S2E, B.S3W, B.S3E, B.ULT, B.DASH];
function pad() { let dir = 0, left = 0; return () => { if (--left <= 0) { left = 3 + Math.floor(R() * 24); const q = R(); dir = q < 0.3 ? B.L : q < 0.6 ? B.R : q < 0.68 ? B.U | (R() < 0.5 ? B.L : B.R) : q < 0.75 ? B.D : 0; } return dir | (R() < 0.16 ? BTN[Math.floor(R() * BTN.length)] : 0); }; }
function tape(n) { const a = pad(), b = pad(), t = []; for (let k = 0; k < n; k++) t.push([a(), b()]); return t; }
const mk = (c0, c1, stage, s) => newMatch({ c0, c1, stage, live: 1, seed: s, wins: 9, skipIntro: 1 });
const t0 = Date.now(); let frames = 0, bad = 0;
const say = (ok, name, extra = '') => { if (!ok) bad++; console.log((ok ? 'ĐÚNG ' : 'SAI  ') + name + (extra ? '  ' + extra : '')); };

// 1 + 2 + 3
let e1 = 0, e2 = 0, e3 = 0;
for (let c0 = 0; c0 < NCH; c0++) for (let c1 = 0; c1 < NCH; c1++) {
  seed = 777 + c0 * 31 + c1 * 7;
  const N = 6000, t = tape(N), g = mk(c0, c1, (c0 + c1) % 5, 99 + c0), h = mk(c0, c1, (c0 + c1) % 5, 99 + c0);
  g.p[0].en = g.p[1].en = h.p[0].en = h.p[1].en = 2000;
  const marks = [];
  for (let k = 0; k < N; k++) { step(g, t[k][0], t[k][1]); if (k % 50 === 0) marks.push(hashState(g)); if (k % 997 === 0) assertInts(g); }
  // phát lại với sự kiện bị tắt, thỉnh thoảng chuyển sang một đối tượng khác qua gói 32 bit
  let cur = h; const box = new Int32Array(STATE_LEN); cur.mute = 1;
  for (let k = 0; k < N; k++) {
    step(cur, t[k][0], t[k][1]);
    if (k % 50 === 0 && hashState(cur) !== marks[k / 50]) { e1++; break; }
    if (k % 333 === 0) { packState(cur, box); const n = newState(); unpackState(n, box); n.mute = 1; if (hashState(n) !== hashState(cur)) e2++; cur = n; }
  }
  // tua lùi: đoán sai nút của đối thủ rồi quay lại tính lại
  const r = mk(c0, c1, (c0 + c1) % 5, 99 + c0); r.p[0].en = r.p[1].en = 2000;
  const save = newState();
  for (let k = 0; k < N;) {
    const n = Math.min(1 + Math.floor(R() * 8), N - k);
    copyState(save, r); const keep = t[Math.max(0, k - 1)][1];
    for (let j = 0; j < n; j++) step(r, t[k + j][0], keep);      // đoán: đối thủ giữ nguyên nút cũ
    copyState(r, save);
    for (let j = 0; j < n; j++) { step(r, t[k + j][0], t[k + j][1]); if ((k + j) % 50 === 0 && hashState(r) !== marks[(k + j) / 50]) { e3++; k = N; break; } }
    k += n;
  }
  frames += N * 4;
}
say(e1 === 0, `Phát lại ${NCH * NCH} cặp, mỗi cặp 6.000 khung: trùng từng khung`, e1 ? e1 + ' cặp lệch' : '');
say(e2 === 0, 'Lưu trạng thái vào gói 32 bit rồi mở lại: không mất gì', e2 ? e2 + ' lần lệch' : '');
say(e3 === 0, 'Đoán sai rồi tua lùi 1–8 khung: kết quả không đổi', e3 ? e3 + ' cặp lệch' : '');

// 4. đổi chỗ hai người (và soi gương sân): kết quả phải soi gương theo
const mir = (b) => (b & ~3) | ((b & 1) << 1) | ((b >> 1) & 1);
let same = 0, tot = 0, first = '';
const MIR = Array.from({ length: NCH }, (_, c) => c).filter((c) => c !== 4);
for (const c0 of MIR) for (const c1 of MIR) for (let q = 0; q < 12; q++) {   // Dirichlet đặt mìn ở số ô cố định nên không soi gương được
  seed = 4242 + c0 * 131 + c1 * 17 + q * 1009; const N = 1500, t = tape(N);
  const g = newMatch({ c0, c1, stage: 0, live: 0, seed: 5, wins: 9, skipIntro: 1 }), h = newMatch({ c0: c1, c1: c0, stage: 0, live: 0, seed: 5, wins: 9, skipIntro: 1 });
  const pr = [g.p[0].prime, g.p[1].prime]; h.p[1].prime = pr[0]; h.p[0].prime = pr[1];
  let ok = 1;
  for (let k = 0; k < N; k++) {
    step(g, t[k][0], t[k][1]); step(h, mir(t[k][1]), mir(t[k][0]));
    const a = g.p[0], b = h.p[1], c = g.p[1], d = h.p[0];
    if (g.ph !== 1) break;
    if (a.hp !== b.hp || c.hp !== d.hp || a.x !== SW - b.x || c.x !== SW - d.x) { ok = 0; if (!first) first = `${c0}-${c1} khung ${k}: máu ${a.hp}/${b.hp} ${c.hp}/${d.hp}, x ${a.x}/${SW - b.x} ${c.x}/${SW - d.x}, st ${a.st}/${b.st} ${c.st}/${d.st} mv ${a.mv}/${b.mv} ${c.mv}/${d.mv}`; break; }
  }
  tot++; same += ok; frames += N * 2;
}
say(same / tot > 0.9, `Đổi bên và soi gương sân: ${same}/${tot} trận trùng khít`, first ? 'lệch đầu tiên ' + first : '');
console.log(`${frames} khung trong ${Date.now() - t0} ms, ${bad} lỗi`);
process.exit(bad ? 1 : 0);
