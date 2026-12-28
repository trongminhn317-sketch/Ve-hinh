// Lối đánh lười: người chơi giả chỉ lặp một chiêu, xem có lối nào thắng được máy hay không.
// Dùng: node tools/spam.mjs [số trận mỗi cặp] [cấp máy] [ngưỡng % để in chi tiết] [lọc: vd "3:lướt rồi W|4:S2 bản W", số là nhân vật 0–5]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { cpus } from 'node:os';
import { newMatch, step } from '../js/core/sim.js';
import { PH, HB, CELL, S, B } from '../js/core/const.js';
import { Bot } from '../js/ai/bot.js';
import { CH, NCH } from '../js/core/data.js';
const NAME = CH.map((c) => c.name);
const gapOf = (g, i) => Math.max(0, Math.abs(g.p[0].x - g.p[1].x) - 2 * HB) / CELL;
const to = (g, i) => (g.p[1 - i].x > g.p[i].x ? B.R : B.L), away = (g, i) => (g.p[1 - i].x > g.p[i].x ? B.L : B.R);
const tap = (g, bit, n = 6) => (g.f % n < 2 ? bit : 0);
const near = (r, bit, dn = 0) => (g, i) => (gapOf(g, i) > r ? to(g, i) : dn | tap(g, bit));
// dùng chiêu mỗi khi hồi xong, còn lại đứng xa và chặn
const zone = (k, bit, far = 5) => (g, i) => { const p = g.p[i], d = gapOf(g, i); if (p['cd' + k] === 0 && d > 1) return tap(g, bit, 4); return away(g, i) | (d < 1.4 ? tap(g, B.W) : 0); };
export const LAZY = {
  'lặp W': near(1.1, B.W), 'lặp E': near(2, B.E), 'lặp ↓E': near(1, B.E, B.D),
  'nhảy vào đá': (g, i) => { const p = g.p[i], d = gapOf(g, i); return p.y > 0 ? to(g, i) | (p.vy < 0 && d < 2 ? tap(g, B.E, 4) : 0) : d > 5 ? to(g, i) : to(g, i) | tap(g, B.U, 4); },
  'lướt rồi vật': (g, i) => { const d = gapOf(g, i); return d > 1 ? to(g, i) | tap(g, B.DASH, 20) : to(g, i) | tap(g, B.E, 10); },
  'lướt rồi W W E': (g, i) => { const d = gapOf(g, i); return d > 1.6 ? to(g, i) | tap(g, B.DASH, 20) : g.f % 24 < 14 ? tap(g, B.W, 5) : tap(g, B.E, 5); },
  'chỉ S1 bản W': zone(1, B.S1W), 'chỉ S1 bản E': zone(1, B.S1E), 'chỉ S2 bản W': zone(2, B.S2W), 'chỉ S2 bản E': zone(2, B.S2E), 'chỉ S3 bản W': zone(3, B.S3W), 'chỉ S3 bản E': zone(3, B.S3E),
  'mọi chiêu từ xa': (g, i) => { const p = g.p[i], d = gapOf(g, i); if (p.en >= 2000) return tap(g, B.ULT, 6); if (p.cd1 === 0) return tap(g, B.S1W, 4); if (p.cd2 === 0) return tap(g, B.S2W, 4); return away(g, i) | (d < 1.4 ? tap(g, B.W) : 0); },
  'trúng một đòn rồi chạy': (g, i) => { const p = g.p[i], q = g.p[1 - i], d = gapOf(g, i); if (p.hp > q.hp) return away(g, i) | (d < 3 ? tap(g, B.DASH, 24) : 0); return p.cd1 === 0 ? tap(g, B.S1W, 4) : d > 1.2 ? to(g, i) : tap(g, B.W); },
  'chỉ đứng chặn': (g, i) => away(g, i),
};
function play(name, me, foe, L, seed) {
  const side = seed & 1, g = newMatch({ c0: side ? foe : me, c1: side ? me : foe, stage: seed % 5, live: 0, seed, wins: 2, skipIntro: 1 }), bot = new Bot(1 - side, L, seed * 3 + 1), F = LAZY[name]; let w, r, k = 0;
  while (g.ph !== PH.MATCH && k++ < 40000) { const a = F(g, side), b = bot.input(g); step(g, side ? b : a, side ? a : b); }
  w = side ? g.w1 : g.w0; r = side ? g.w0 : g.w1;
  return [name, me, foe, w, r];
}
if (!isMainThread) { parentPort.on('message', (j) => { if (!j) process.exit(0); parentPort.postMessage(play(...j)); }); parentPort.postMessage(null); }
else {
  const N = +(process.argv[2] || 2), L = +(process.argv[3] ?? 1), lim = +(process.argv[4] || 45), jobs = [], only = (process.argv[5] || '').split('|').filter(Boolean).map((q) => q.split(':')), use = (n, a) => !only.length || only.some(([c, t]) => +c === a && n.includes(t)); for (const n in LAZY) for (let a = 0; a < NCH; a++) if (use(n, a)) for (let b = 0; b < NCH; b++) if (a !== b) for (let k = 0; k < N; k++) jobs.push([n, a, b, L, 100 + k * 31 + a * 5 + b]);
  const T = {}; let at = 0; const t0 = Date.now();
  await Promise.all(Array.from({ length: +process.env.MK_T || Math.min(4, cpus().length) }, () => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url)); w.on('message', (m) => { if (m) { const [n, a, b, x, y] = m, q = ((T[n] ||= {})[a] ||= {}); q[b] = [(q[b] || [0, 0])[0] + x, (q[b] || [0, 0])[1] + y]; } w.postMessage(at < jobs.length ? jobs[at++] : null); }); w.on('error', no); w.on('exit', ok); })));
  console.log(`Tỉ lệ thắng hiệp (%) của lối đánh lười trước máy cấp ${L}, ${N} trận mỗi cặp (${((Date.now() - t0) / 1000).toFixed(0)} giây)`); console.log(''.padEnd(24) + NAME.map((n) => n.slice(0, 7).padStart(9)).join('')); const bad = [];
  for (const n in LAZY) if (T[n]) console.log(n.padEnd(24) + NAME.map((_, a) => { if (!T[n][a]) return ''.padStart(9); let x = 0, y = 0; for (const b in T[n][a]) { x += T[n][a][b][0]; y += T[n][a][b][1]; } const v = 100 * x / (x + y || 1); if (v > lim) bad.push(`${NAME[a]} ${n}: ${v.toFixed(0)}% (${Object.entries(T[n][a]).map(([b, q]) => NAME[b].slice(0, 2) + ' ' + q.join('-')).join(', ')})`); return v.toFixed(0).padStart(9); }).join(''));
  console.log('Vượt ' + lim + '%: ' + (bad.join('\n  ') || 'không có'));
}
