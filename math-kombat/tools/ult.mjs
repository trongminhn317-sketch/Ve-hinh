// Chiêu cuối đáng giá bao nhiêu máu: lấy chênh lệch máu trong 5,5 giây sau khi bấm, trừ đi chênh lệch trong một quãng 5,5 giây bất kỳ.
// Dùng: node tools/ult.mjs [cấp máy 0-2] [số trận mỗi cặp] [số giây tối đa]
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { cpus } from 'node:os';
import { newMatch, step } from '../js/core/sim.js';
import { PH, S, M } from '../js/core/const.js';
import { Bot } from '../js/ai/bot.js';
import { NCH } from '../js/core/data.js';
import { N as NAME } from './lib.mjs';
const W = 330;   // 5,5 giây

function play(a, b, L, seed) {
  const g = newMatch({ c0: a, c1: b, stage: seed % 5, live: 0, seed, wins: 2, skipIntro: 1 }), B = [new Bot(0, L, seed * 2 + 1), new Bot(1, L, seed * 2 + 2)], H = [[], []], U = [], out = [], was = [0, 0];
  const flush = () => {
    const m = H[0].length;
    for (const [i, f] of U) { const e = Math.min(m - 1, f + W); out.push([i, 1, H[1 - i][f] - H[1 - i][e], H[i][f] - H[i][e]]); }
    for (let f = 60; f + W < m; f += W) for (const i of [0, 1]) out.push([i, 0, H[1 - i][f] - H[1 - i][f + W], H[i][f] - H[i][f + W]]);
    H[0].length = H[1].length = U.length = 0;
  };
  for (let n = 0; g.ph !== PH.MATCH && n < 40000; n++) {
    const x = B[0].input(g), y = B[1].input(g); step(g, x, y);
    if (g.ph !== PH.FIGHT) { if (H[0].length) flush(); continue; }
    for (const i of [0, 1]) { const p = g.p[i], on = p.st === S.ATK && p.mv === M.U ? 1 : 0; H[i].push(p.hp); if (on && !was[i]) U.push([i, H[i].length - 1]); was[i] = on; }
  }
  flush(); return out;
}

if (!isMainThread) { parentPort.on('message', (j) => { if (!j) process.exit(0); parentPort.postMessage([j[0], j[1], play(...j)]); }); parentPort.postMessage(null); } else {
  const L = +(process.argv[2] || 1), N = +(process.argv[3] || 16), T0 = Date.now(), lim = +(process.argv[4] || 600) * 1000, jobs = [], T = NAME.map(() => [[0, 0, 0], [0, 0, 0]]); let at = 0;
  for (let k = 0; k < N; k++) for (let a = 0; a < NCH; a++) for (let b = a + 1; b < NCH; b++) jobs.push(k & 1 ? [b, a, L, 900 + k * 13] : [a, b, L, 900 + k * 13]);
  await Promise.all(Array.from({ length: Math.min(8, cpus().length) }, () => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url)); w.on('error', no); w.on('exit', ok); w.on('message', (m) => { if (m) for (const [i, u, d, l] of m[2]) { const q = T[m[i]][u]; q[0]++; q[1] += d; q[2] += l; } w.postMessage(at < jobs.length && Date.now() - T0 < lim ? jobs[at++] : null); }); })));
  console.log(`máy cấp ${L}, ${at} trận`); const f = (q) => `gây ${(q[1] / q[0]).toFixed(0)}, mất ${(q[2] / q[0]).toFixed(0)}`;
  NAME.forEach((n, i) => { const [b, u] = T[i]; console.log(`${n.padEnd(11)} bấm ${String(u[0]).padStart(3)} lần: ${f(u)} | quãng thường: ${f(b)} | lợi thêm ${((u[1] - u[2]) / u[0] - (b[1] - b[2]) / b[0]).toFixed(0)} máu`); });
}
