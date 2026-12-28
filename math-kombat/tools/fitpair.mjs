// Độ nhạy riêng từng cặp (có kéo về mức chung) và gợi ý chỉnh nhỏ nhất. Dùng: node tools/fitpair.mjs <tệp>
import { readFileSync } from 'node:fs';
import { KNOB } from './sense.mjs';
import { CH, NCH } from '../js/core/data.js';
const NM = CH.map((c) => c.name.slice(0, 2)), nk = KNOB.length, pi = []; for (let a = 0; a < NCH; a++) for (let b = a + 1; b < NCH; b++) pi.push([a, b]); const pid = (a, b) => pi.findIndex((p) => p[0] === a && p[1] === b);
const rows = readFileSync(process.argv[2], 'utf8').trim().split('\n').map((l) => JSON.parse(l));
// tham số: mỗi cặp 2 cấp, nk chung cho mỗi người, 2×nk riêng cho mỗi cặp
const nP = pi.length, o1 = 2 * nP, o2 = o1 + NCH * nk, P = o2 + 2 * nP * nk, D = [];
for (const [a, b, L, w0, w1, xa, xb] of rows) { if (L < 1) continue; const sw = a > b, i = sw ? b : a, j = sw ? a : b, q = pid(i, j), xi = sw ? xb : xa, xj = sw ? xa : xb, I = [q * 2 + L - 1], V = [1]; for (let k = 0; k < nk; k++) { I.push(o1 + i * nk + k, o1 + j * nk + k, o2 + (q * 2) * nk + k, o2 + (q * 2 + 1) * nk + k); V.push(xi[k], -xj[k], xi[k], -xj[k]); } D.push([I, V, sw ? w1 : w0, w0 + w1]); }
const th = new Float64Array(P), lam = (k) => (k < o1 ? 0.05 : k < o2 ? 0.5 : +(process.argv[3] || 6)), sig = (z) => 1 / (1 + Math.exp(-z));
function chol(A, b) { const n = b.length; for (let i = 0; i < n; i++) { for (let j = 0; j <= i; j++) { let s = A[i][j]; for (let k = 0; k < j; k++) s -= A[i][k] * A[j][k]; A[i][j] = i === j ? Math.sqrt(s) : s / A[j][j]; } } for (let i = 0; i < n; i++) { let s = b[i]; for (let k = 0; k < i; k++) s -= A[i][k] * b[k]; b[i] = s / A[i][i]; } for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let k = i + 1; k < n; k++) s -= A[k][i] * b[k]; b[i] = s / A[i][i]; } return b; }
for (let it = 0; it < 7; it++) { const H = Array.from({ length: P }, () => new Float64Array(P)), g = new Float64Array(P); for (const [I, V, y, n] of D) { let z = 0; for (let k = 0; k < I.length; k++) z += th[I[k]] * V[k]; const p = sig(z), w = n * p * (1 - p), e = y - n * p; for (let a = 0; a < I.length; a++) { g[I[a]] += e * V[a]; for (let b = 0; b < I.length; b++) if (I[b] <= I[a]) H[I[a]][I[b]] += w * V[a] * V[b]; } } for (let k = 0; k < P; k++) { g[k] -= lam(k) * th[k]; H[k][k] += lam(k); } const d = chol(H, g); let m = 0; for (let k = 0; k < P; k++) { th[k] += d[k]; m = Math.max(m, Math.abs(d[k])); } if (m < 1e-5) break; }
const pt = (v) => (v * Math.log(1.1) * 25).toFixed(1); // điểm phần trăm khi tăng 10%
for (let q = 0; q < nP; q++) { const [a, b] = pi[q]; const T = []; for (let k = 0; k < nk; k++) { T.push([`${NM[a]}.${KNOB[k]}`, th[o1 + a * nk + k] + th[o2 + 2 * q * nk + k]]); T.push([`${NM[b]}.${KNOB[k]}`, -(th[o1 + b * nk + k] + th[o2 + (2 * q + 1) * nk + k])]); } T.sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])); console.log(`${NM[a]}–${NM[b]} L1 ${(100 * sig(th[q * 2])).toFixed(0)} L2 ${(100 * sig(th[q * 2 + 1])).toFixed(0)} | ` + T.slice(0, 11).map((x) => `${x[0]} ${pt(x[1])}`).join('  ')); }

// Tìm mức chỉnh ít nhất (phạt theo trị tuyệt đối) để mọi cặp ở cả hai cấp nằm trong 50 ± bề rộng cho phép
if (+process.argv[4]) {
  const W = +process.argv[4], lim = { hp: 0.09, spd: 0.05, dash: 0.12, thr: 0.15, arm: 0.7 }, cost = { hp: 1.3, dash: 1.2, spd: 2.5, arm: 0.3 }, x = Array.from({ length: NCH }, () => new Float64Array(nk));
  const zOf = (q, L) => { const [a, b] = pi[q]; let z = th[q * 2 + L]; for (let k = 0; k < nk; k++) z += (th[o1 + a * nk + k] + th[o2 + 2 * q * nk + k]) * x[a][k] - (th[o1 + b * nk + k] + th[o2 + (2 * q + 1) * nk + k]) * x[b][k]; return z; };
  const wz = Math.log((0.5 + W) / (0.5 - W)), mu = +(process.argv[5] || 0.12); for (let it = 0; it < 60000; it++) { const lr = 0.0006 / (1 + it / 20000), G = x.map(() => new Float64Array(nk)); for (let q = 0; q < nP; q++) for (let L = 0; L < 2; L++) { const [a, b] = pi[q], z = zOf(q, L), e = Math.abs(z) > wz ? Math.sign(z) * (Math.abs(z) - wz) * 2 : z * 0.12; for (let k = 0; k < nk; k++) { G[a][k] += e * (th[o1 + a * nk + k] + th[o2 + 2 * q * nk + k]); G[b][k] -= e * (th[o1 + b * nk + k] + th[o2 + (2 * q + 1) * nk + k]); } } for (let c = 0; c < NCH; c++) for (let k = 0; k < nk; k++) { let v = x[c][k] - lr * G[c][k]; const t = lr * mu * (cost[KNOB[k]] || 1); v = Math.sign(v) * Math.max(0, Math.abs(v) - t); const m = lim[KNOB[k]] ?? 0.2; x[c][k] = Math.max(-m, Math.min(m, v)); } }
  console.log('\nGợi ý chỉnh:'); for (let c = 0; c < NCH; c++) console.log(NM[c], KNOB.map((k, i) => [k, Math.exp(x[c][i])]).filter((v) => Math.abs(v[1] - 1) > 0.012).map((v) => `${v[0]} ×${v[1].toFixed(2)}`).join('  '));
  for (let q = 0; q < nP; q++) console.log(`${NM[pi[q][0]]}–${NM[pi[q][1]]} L1 ${(100 * sig(th[q * 2])).toFixed(0)}→${(100 * sig(zOf(q, 0))).toFixed(0)}  L2 ${(100 * sig(th[q * 2 + 1])).toFixed(0)}→${(100 * sig(zOf(q, 1))).toFixed(0)}`);
}

// Ước lượng cho một bộ chỉnh cụ thể: node tools/fitpair.mjs <tệp> 6 0 0 "Py.W=1.08 Ga.hp=.95"
if (process.argv[6]) {
  const x = Array.from({ length: NCH }, () => new Float64Array(nk)); for (const t of process.argv[6].split(/\s+/)) { const m = /^(\w\w)\.(\w+)=([\d.]+)$/.exec(t); x[NM.indexOf(m[1])][KNOB.indexOf(m[2])] = Math.log(+m[3]); }
  console.log('Bộ chỉnh: ' + process.argv[6]); let s = ''; for (let q = 0; q < nP; q++) { const [a, b] = pi[q]; s += `${NM[a]}–${NM[b]} `; for (let L = 0; L < 2; L++) { let z = th[q * 2 + L]; const z0 = z; for (let k = 0; k < nk; k++) z += (th[o1 + a * nk + k] + th[o2 + 2 * q * nk + k]) * x[a][k] - (th[o1 + b * nk + k] + th[o2 + (2 * q + 1) * nk + k]) * x[b][k]; s += `${(100 * sig(z0)).toFixed(0)}→${(100 * sig(z)).toFixed(0)}${L ? '\n' : '  '}`; } } console.log(s);
}
