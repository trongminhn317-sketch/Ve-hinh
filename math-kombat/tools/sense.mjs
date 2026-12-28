// Đo độ nhạy: mỗi trận nhân ngẫu nhiên từng chỉ số của hai nhân vật rồi ghi lại ai thắng.
// Sau đó tools/fit.mjs hồi quy để biết chỉnh chỉ số nào thì tỉ lệ thắng đổi bao nhiêu.
// Dùng: node tools/sense.mjs <tệp ghi> <số phút> [số luồng]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { appendFileSync, readFileSync } from 'node:fs';
import { CH, NCH } from '../js/core/data.js';
import { play } from './balance.mjs';

export const KNOB = ['hp', 'W', 'E', 'D', 's1d', 's1cd', 's2d', 's2cd', 's3d', 's3cd', 'u', 'spd', 'dash', 'thr', 'arm'];
export const SPAN = [0.1, 0.22, 0.22, 0.22, 0.22, 0.3, 0.22, 0.3, 0.22, 0.3, 0.22, 0.12, 0.2, 0.25, 0];
const BASE = JSON.parse(JSON.stringify(CH));
const put = (o, k, m) => { if (o && typeof o[k] === 'number') o[k] = Math.max(1, Math.round(o[k] * m)); };
export function apply(c, x) { // x: log của hệ số nhân
  const d = CH[c], b = JSON.parse(JSON.stringify(BASE[c])); for (const k in b) d[k] = b[k];
  const m = x.map(Math.exp);
  d.hp = Math.round(d.hp * m[0] / 10) * 10; put(d.W, 'd', m[1]); put(d.JW, 'd', m[1]); put(d.E, 'd', m[2]); put(d.JE, 'd', m[2]); put(d.D, 'd', m[3]);
  for (const k of ['d', 'dW', 'dE']) put(d.s1, k, m[4]); put(d.s1, 'cd', m[5]);
  for (const k of ['d', 'dW', 'dE', 'dG', 'dH', 'cap']) put(d.s2, k, m[6]); put(d.s2, 'cd', m[7]);
  if (c === 4) d.s2.dur = Math.round(d.s2.dur * m[6]);
  for (const k of ['d', 'dW', 'dE', 'bW', 'bE', 'pct', 'orb', 'split']) put(d.s3, k, m[8]); put(d.s3, 'cd', m[9]);
  for (const k of ['per', 'd', 'cap', 'base']) if (typeof d.u[k] === 'number') d.u[k] = k === 'per' ? Math.max(4, Math.round(d.u[k] * m[10])) : Math.round(d.u[k] * m[10]); if (d.u.dmg) d.u.dmg = d.u.dmg.map((v) => Math.round(v * m[10]));
  d.spd = Math.round(d.spd * 20 * m[11]) / 20; const q = Math.round((m[12] - 1) * 18); d.dash.dur += q; d.dash.can += q; d.thr.d = Math.round(d.thr.d * m[13]); if (d.dash.armor && x[14] !== undefined) d.dash.armor = Math.round(d.dash.armor * m[14]);
}
if (!isMainThread) {
  const { id, until, mid = null, k = 1, lv = [0, 1, 2] } = workerData; let s = 7919 * (id + 1) + Date.now() % 100000; const R = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
  let n = 0; while (Date.now() < until) {
    const a = Math.floor(R() * NCH), b = (a + 1 + Math.floor(R() * (NCH - 1))) % NCH, L = lv[Math.floor(R() * lv.length)], X = (c) => SPAN.map((v, i) => (mid ? mid[c][i] || 0 : 0) + (R() * 2 - 1) * v * k), xa = X(a), xb = X(b);
    apply(a, xa); apply(b, xb); const r = play(a, b, L, L, Math.floor(R() * 1e9), 0, 0);
    parentPort.postMessage([a, b, L, r.st[0].w, r.st[1].w, xa.map((v) => +v.toFixed(3)), xb.map((v) => +v.toFixed(3)), r.rounds, Math.round(r.len)]); n++;
  }
} else if (process.argv[1].endsWith('sense.mjs')) {
  const file = process.argv[2], until = Date.now() + +(process.argv[3] || 1) * 60000, nW = +(process.argv[4] || 3), opt = process.argv[5] ? JSON.parse(readFileSync(process.argv[5], 'utf8')) : {}; let n = 0, buf = '';
  setInterval(() => { if (buf) { appendFileSync(file, buf); buf = ''; } }, 2000).unref();
  await Promise.all(Array.from({ length: nW }, (_, id) => new Promise((ok) => { const w = new Worker(new URL(import.meta.url), { workerData: { id, until, ...opt } }); w.on('message', (m) => { buf += JSON.stringify(m) + '\n'; n++; }); w.on('exit', ok); })));
  if (buf) appendFileSync(file, buf); console.log(n + ' trận');
}
