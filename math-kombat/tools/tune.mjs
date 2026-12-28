// Tự dò: mỗi nhân vật cần nhân sát thương với bao nhiêu để thắng đúng một nửa số hiệp.
// Dùng: node tools/tune.mjs [số vòng] [số trận mỗi cặp mỗi cấp]
import { run, table, NAME } from './balance.mjs';
import { NCH } from '../js/core/data.js';
const it = +(process.argv[2] || 4), N = +(process.argv[3] || 4), pow = process.argv[4] ? process.argv[4].split(',').map(Number) : new Array(NCH).fill(1);
const acc = Array.from({ length: NCH }, () => new Float64Array(NCH)), acT = Array.from({ length: NCH }, () => new Float64Array(NCH));
for (let k = 0; k < it; k++) {
  const r = [...await run(N, 2, 0, 9000 + k * 400, null, { pow }), ...await run(N, 1, 0, 9200 + k * 400, null, { pow })], t = table(r);
  console.log(`vòng ${k}: nhân ${pow.map((p) => p.toFixed(2)).join(' ')} → thắng ${t.all.map((w) => (100 * w).toFixed(0) + '%').join(' ')}`);
  if (k >= it / 2) for (let a = 0; a < NCH; a++) for (let b = 0; b < NCH; b++) { acc[a][b] += t.W[a][b]; acT[a][b] += t.T[a][b]; }
  const g = 0.45 / (1 + k * 0.35); for (let c = 0; c < NCH; c++) pow[c] = Math.max(0.6, Math.min(1.6, pow[c] * (1 - g * (t.all[c] - 0.5) * 1.4)));
  const m = pow.reduce((a, b) => a * b, 1) ** (1 / NCH); for (let c = 0; c < NCH; c++) pow[c] /= m;
}
console.log('hệ số cần: ' + NAME.map((n, i) => n + ' ' + pow[i].toFixed(2)).join(', '));
for (let a = 0; a < NCH; a++) console.log(NAME[a].padEnd(11) + acc[a].reduce((s, w, b) => s + (a === b ? '     ·' : ((100 * w / acT[a][b]).toFixed(0) + '%').padStart(6)), ''));
