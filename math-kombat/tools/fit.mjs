// Đọc kết quả của sense.mjs, hồi quy logistic: thắng hiệp ~ cặp × cấp + độ nhạy của từng chỉ số, rồi đề xuất mức chỉnh.
// Dùng: node tools/fit.mjs <tệp> [trọng số cấp 0,1,2]
import { readFileSync } from 'node:fs';
import { KNOB, SPAN } from './sense.mjs';
import { NAME } from './balance.mjs';
import { NCH } from '../js/core/data.js';
const rows = readFileSync(process.argv[2], 'utf8').trim().split('\n').map((l) => JSON.parse(l)), wl = (process.argv[3] || '0.7,1,1').split(',').map(Number);
const nk = KNOB.length, pi = []; for (let a = 0; a < NCH; a++) for (let b = a + 1; b < NCH; b++) pi.push([a, b]);
const pid = (a, b) => pi.findIndex((p) => p[0] === a && p[1] === b), B0 = 3 * pi.length, P = B0 + NCH * nk; // mỗi cặp 3 cấp, rồi tới độ nhạy của từng người
const X = [], Y = [], T = []; let R = 0, Len = 0;
for (const [a, b, L, w0, w1, xa, xb, rounds, len] of rows) {
  const sw = a > b, i = sw ? b : a, j = sw ? a : b, x = new Float64Array(P); x[pid(i, j) * 3 + L] = 1;
  const xi = sw ? xb : xa, xj = sw ? xa : xb; for (let k = 0; k < nk; k++) { x[B0 + i * nk + k] = xi[k]; x[B0 + j * nk + k] = -xj[k]; }
  X.push(x); Y.push(sw ? w1 : w0); T.push(w0 + w1); R += rounds; Len += len;
}
const th = new Float64Array(P), lam = (k) => (k < B0 ? 0.05 : 0.6);
function solve(A, b) { const n = b.length; for (let i = 0; i < n; i++) { let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]]; for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; if (f) { for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; } } } const x = new Float64Array(n); for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c]; x[i] = s / A[i][i]; } return x; }
let H; for (let it = 0; it < 12; it++) {
  H = Array.from({ length: P }, () => new Float64Array(P)); const g = new Float64Array(P);
  for (let r = 0; r < X.length; r++) { let z = 0; const x = X[r], nz = []; for (let k = 0; k < P; k++) if (x[k]) { z += x[k] * th[k]; nz.push(k); } const p = 1 / (1 + Math.exp(-z)), w = T[r] * p * (1 - p), e = Y[r] - T[r] * p; for (const k of nz) { g[k] += e * x[k]; for (const q of nz) H[k][q] += w * x[k] * x[q]; } }
  for (let k = 0; k < P; k++) { g[k] -= lam(k) * th[k]; H[k][k] += lam(k); }
  const d = solve(H.map((r) => Float64Array.from(r)), Float64Array.from(g)); let m = 0; for (let k = 0; k < P; k++) { th[k] += d[k]; m = Math.max(m, Math.abs(d[k])); } if (m < 1e-6) break;
}
const sig = (z) => 1 / (1 + Math.exp(-z)), pc = (v) => (100 * v).toFixed(0) + '%';
console.log(`${rows.length} trận, ${R} hiệp, dài trung bình ${(Len / R).toFixed(1)} giây`);
for (let L = 0; L < 3; L++) { console.log(`\nCấp ${L} (theo chỉ số gốc)`); for (let a = 0; a < NCH; a++) { let s = 0; const row = NAME.map((_, b) => { if (a === b) return '     ·'; const w = a < b ? sig(th[pid(a, b) * 3 + L]) : 1 - sig(th[pid(b, a) * 3 + L]); s += w; return pc(w).padStart(6); }); console.log(NAME[a].padEnd(11) + row.join('') + '   ' + pc(s / (NCH - 1))); } }
console.log('\nTăng chỉ số 10% thì tỉ lệ thắng đổi bao nhiêu điểm (hồi chiêu: tăng là chậm hơn)'); console.log(''.padEnd(11) + KNOB.map((k) => k.padStart(6)).join(''));
for (let c = 0; c < NCH; c++) console.log(NAME[c].padEnd(11) + KNOB.map((_, k) => ((th[B0 + c * nk + k] * Math.log(1.1)) * 25).toFixed(1).padStart(6)).join(''));
