// Cho máy đấu với máy trên cả 10 cặp nhân vật rồi tính tỉ lệ thắng và cách chơi của từng người.
// Dùng: node tools/balance.mjs [số trận mỗi cặp] [cấp máy 0-2] [bản đồ sống 0/1] [tệp ghi kết quả]
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { newMatch, step, PROBE } from '../js/core/sim.js';
import { PH, HB, CELL, S, M, EV } from '../js/core/const.js';
import { Bot, ANAME, A, STYLE } from '../js/ai/bot.js';
import { CH, NCH } from '../js/core/data.js';
export const NAME = CH.map((c) => c.name);

export function play(c0, c1, l0, l1, seed, live, stage, o0 = null, o1 = null, wins = 2) {
  const g = newMatch({ c0, c1, stage, live, seed, wins, skipIntro: 1 }), a = new Bot(0, l0, seed * 2 + 1, o0), b = new Bot(1, l1, seed * 2 + 2, o1);
  const st = [0, 1].map(() => ({ w: 0, dW: 0, dE: 0, dD: 0, dJ: 0, d1: 0, d2: 0, d3: 0, dU: 0, dT: 0, dX: 0, act: {}, best: 0, hits: 0, nU: 0, air: 0, move: 0, back: 0, blk: 0, bur: 0, first: 0 }));
  // theo dõi từng lần ra đòn: dùng mấy lần, trúng, bị chặn, sát thương
  const mv = [{}, {}], cur = [{}, {}]; const M0 = (i, k) => (mv[i][k] ||= [0, 0, 0, 0]);
  PROBE.hit = (g, ai, h, r) => { const k = cur[ai][h.src]; if (!k) return; const q = M0(ai, k.k); if (r === 1 && !k.h) { k.h = 1; q[1]++; } else if (r === 2 && !k.h && !k.b) { k.b = 1; q[2]++; } };
  const tot = [0, 0]; let dist = 0, n = 0, rounds = 0, len = 0, to = 0, env = 0;
  a.log = (g, m) => { st[0].act[m] = (st[0].act[m] || 0) + 1; }; b.log = (g, m) => { st[1].act[m] = (st[1].act[m] || 0) + 1; };
  while (g.ph !== PH.MATCH && g.f < 60000) {
    step(g, a.input(g), b.input(g));
    for (const e of g.ev) { if ((e.t === EV.CAST || (e.t === EV.WHOOSH && e.a <= 10))) { const q = st[e.p], ga = Math.max(0, Math.abs(g.p[0].x - g.p[1].x) - 2 * HB) / CELL; q.rs = (q.rs || 0) + ga; q.rn = (q.rn || 0) + 1; if (ga > 3) q.rf = (q.rf || 0) + 1; } if (e.t === EV.CAST) { const k = 'd' + (e.a === 9 ? 'U' : e.a - 5), nm = (e.a === 9 ? 'cuối' : 'S' + (e.a - 5)) + (e.b ? '*' : ''); cur[e.p][k] = { k: nm }; M0(e.p, nm)[0]++; } else if (e.t === EV.WHOOSH && e.a <= 5) { const k = ['', 'dW', 'dE', 'dD', 'dJ', 'dJ'][e.a], nm = ['', 'W', 'E', '↓E', 'nW', 'nE'][e.a]; cur[e.p][k] = { k: nm }; M0(e.p, nm)[0]++; } else if (e.t === EV.WHOOSH && e.a === 10) { cur[e.p].dT = { k: 'vật' }; M0(e.p, 'vật')[0]++; } else if (e.t === EV.GRABBED && e.a === 0) M0(e.p, 'vật')[1]++; else if (e.t === EV.KO) { rounds++; len += (5400 - g.time) / 60; if (e.a === 1) to++; if (e.p >= 0) st[e.p].w++; } else if (e.t === EV.HIT && e.b === 0 && e.d === 9) env += e.c; else if (e.t === EV.BURST) st[e.p].bur++; else if (e.t === EV.BLOCK) st[e.p].blk++; }
    if (g.ph === PH.FIGHT) { const A0 = g.p[0].st, A1 = g.p[1].st, ne = (x) => x <= S.BDASH; if (ne(A0) && ne(A1)) { n++; dist += Math.max(0, Math.abs(g.p[0].x - g.p[1].x) - 2 * HB); } for (let i = 0; i < 2; i++) { const p = g.p[i]; tot[i]++; if (p.y > 0) st[i].air++; if (p.st === S.WALK || p.st === S.DASH) st[i].move++; } }
  }
  PROBE.hit = null; st[0].mv = mv[0]; st[1].mv = mv[1];
  for (let i = 0; i < 2; i++) { const p = g.p[i]; for (const k of ['dW', 'dE', 'dD', 'dJ', 'd1', 'd2', 'd3', 'dU', 'dT', 'dX', 'best', 'hits', 'nU']) st[i][k] = p[k]; }
  return { c0, c1, st, dist: dist / n / CELL, n, N: tot[0], rounds, len, to, win: g.winner };
}

if (!isMainThread && !(workerData && workerData.until)) {
  const scale = (o, m) => { for (const k in o) if (typeof o[k] === 'object' && !Array.isArray(o[k])) scale(o[k], m); else if (/^(d|dW|dE|dG|dH|dmg|cap|base|max|bW|bE)$/.test(k) && k !== 'max') o[k] = Array.isArray(o[k]) ? o[k].map((v) => Math.round(v * m)) : Math.round(o[k] * m); };
  if (workerData && workerData.pow) workerData.pow.forEach((m, c) => { if (m !== 1) scale(CH[c], m); });
  if (workerData && workerData.ov) for (const [k, v] of workerData.ov) { const q = k.split('.'), f = q.pop(); let t = CH; for (const n of q) t = t[n]; if (t[f] === undefined) throw new Error('Không có ' + k); t[f] = v; }
  parentPort.on('message', (j) => { if (!j) process.exit(0); const r = play(...j), o = j[7] || j[8]; if (o && o.style) { const me = j[7] ? 0 : 1; r.tag = j[me] + '|' + o.style.pref + '|' + o.style.k; r.tw = r.st[me].w; } parentPort.postMessage(r); });
  parentPort.postMessage(null);
} else if (process.argv[1].endsWith('balance.mjs')) {
  const N = +(process.argv[2] || 16), L = +(process.argv[3] ?? 2), live = +(process.argv[4] ?? 1), file = process.argv[5];
  const res = await run(N, L, live); report(res, N, L, live); if (file) writeFileSync(file, JSON.stringify(res.map((r) => ({ c0: r.c0, c1: r.c1, w: [r.st[0].w, r.st[1].w], win: r.win, rounds: r.rounds }))));
}
export async function run(N, L, live, base = 1000, pairs = null, data = null) {
  const jobs = [];
  for (let k = 0; k < N; k++) for (let a = 0; a < NCH; a++) for (let b = a + 1; b < NCH; b++) { if (pairs && !pairs(a, b)) continue; const s = base + k * 36 + a * 6 + b; jobs.push(k & 1 ? [b, a, L, L, s, live, (k + a + b) % 5] : [a, b, L, L, s, live, (k + a + b) % 5]); }
  return pool(jobs, data);
}
export function pool(jobs, data = null) {
  const out = []; let at = 0; const nW = +process.env.MK_T || Math.min(4, cpus().length);
  return Promise.all(Array.from({ length: nW }, () => new Promise((ok, no) => {
    const w = new Worker(new URL('./balance.mjs', import.meta.url), { workerData: data });
    w.on('message', (m) => { if (m) out.push(m); w.postMessage(at < jobs.length ? jobs[at++] : null); }); w.on('error', no); w.on('exit', ok);
  }))).then(() => out);
}
export function table(res) {
  const W = Array.from({ length: NCH }, () => new Float64Array(NCH)), T = Array.from({ length: NCH }, () => new Float64Array(NCH));
  for (const r of res) { W[r.c0][r.c1] += r.st[0].w; W[r.c1][r.c0] += r.st[1].w; T[r.c0][r.c1] += r.st[0].w + r.st[1].w; T[r.c1][r.c0] += r.st[0].w + r.st[1].w; }
  return { W, T, all: W.map((w, i) => w.reduce((a, b) => a + b, 0) / T[i].reduce((a, b) => a + b, 0)) };
}
export function report(res, N, L, live) {
  const { W, T, all } = table(res), pc = (x) => (100 * x).toFixed(0).padStart(4);
  console.log(`\nTỉ lệ thắng hiệp (%), hàng gặp cột. ${N} trận mỗi cặp, máy cấp ${L}, bản đồ sống ${live ? 'bật' : 'tắt'}`);
  console.log(''.padEnd(11) + NAME.map((n) => n.slice(0, 6).padStart(7)).join('') + '    chung');
  for (let a = 0; a < NCH; a++) console.log(NAME[a].padEnd(11) + NAME.map((_, b) => (a === b ? '      ·' : '   ' + pc(W[a][b] / T[a][b]))).join('') + '    ' + pc(all[a]));
  const worst = []; for (let a = 0; a < NCH; a++) for (let b = 0; b < NCH; b++) if (W[a][b] / T[a][b] > 0.6) worst.push(`${NAME[a]}–${NAME[b]} ${pc(W[a][b] / T[a][b]).trim()}%`);
  const R = res.reduce((a, r) => a + r.rounds, 0);
  console.log(`Vượt 60%: ${worst.join(', ') || 'không có'}   |  ${R} hiệp, dài trung bình ${(res.reduce((a, r) => a + r.len, 0) / R).toFixed(1)} giây, hết giờ ${(100 * res.reduce((a, r) => a + r.to, 0) / R).toFixed(1)}%`);
  console.log('\nCách chơi     cách nhau  tầm ra đòn  xa>3ô  trên ko  di chuyển W    E   ↓E  nhảy   S1   S2   S3  cuối  vật  khác | combo TB  cuối/hiệp  bung/hiệp  chặn/hiệp');
  for (let c = 0; c < NCH; c++) {
    let d = 0, n = 0, NN = 0, rs = 0, rn = 0, rf = 0, air = 0, mv = 0, rr = 0, sum = 0, best = 0, nb = 0, nu = 0, bur = 0, blk = 0; const K = ['dW', 'dE', 'dD', 'dJ', 'd1', 'd2', 'd3', 'dU', 'dT', 'dX'], q = {}; for (const k of K) q[k] = 0;
    for (const r of res) for (let i = 0; i < 2; i++) if ((i ? r.c1 : r.c0) === c) { const s = r.st[i]; d += r.dist * r.n; n += r.n; NN += r.N; rs += s.rs || 0; rn += s.rn || 0; rf += s.rf || 0; air += s.air; mv += s.move; rr += r.rounds; for (const k of K) { q[k] += s[k]; sum += s[k]; } best += s.best; nb++; nu += s.nU; bur += s.bur; blk += s.blk; }
    console.log(NAME[c].padEnd(12) + (d / n).toFixed(1).padStart(8) + ' ô' + (rs / rn).toFixed(1).padStart(8) + ' ô' + (100 * rf / rn).toFixed(0).padStart(6) + '%' + (100 * air / NN).toFixed(0).padStart(8) + '%' + (100 * mv / NN).toFixed(0).padStart(8) + '%  ' + K.map((k) => (100 * q[k] / sum).toFixed(0).padStart(4)).join(' ') + (best / nb).toFixed(0).padStart(10) + (nu / rr).toFixed(2).padStart(10) + (bur / rr).toFixed(2).padStart(11) + (blk / rr).toFixed(1).padStart(10));
  }
  const DD = Array.from({ length: NCH }, () => new Float64Array(NCH)), DN = Array.from({ length: NCH }, () => new Float64Array(NCH)); for (const r of res) { DD[r.c0][r.c1] += r.dist * r.n; DD[r.c1][r.c0] += r.dist * r.n; DN[r.c0][r.c1] += r.n; DN[r.c1][r.c0] += r.n; }
  console.log('\nKhoảng cách trung bình của từng cặp (ô): ' + NAME.map((n, a) => n.slice(0, 5) + ' ' + NAME.map((_, b) => (a === b ? '·' : (DD[a][b] / DN[a][b]).toFixed(1))).join(' ')).join('  |  '));
  console.log('\nTừng chiêu: số lần mỗi hiệp / trúng % / bị chặn %');
  for (let c = 0; c < NCH; c++) {
    const q = {}; let rr = 0; for (const r of res) for (let i = 0; i < 2; i++) if ((i ? r.c1 : r.c0) === c) { rr += r.rounds; for (const k in r.st[i].mv) { const a = r.st[i].mv[k], b = (q[k] ||= [0, 0, 0, 0]); for (let z = 0; z < 4; z++) b[z] += a[z]; } }
    console.log(NAME[c].padEnd(11) + ['W', 'E', '↓E', 'nW', 'nE', 'vật', 'S1', 'S1*', 'S2', 'S2*', 'S3', 'S3*', 'cuối', 'cuối*'].filter((k) => q[k]).map((k) => `${k} ${(q[k][0] / rr).toFixed(1)}/${(100 * q[k][1] / q[k][0]).toFixed(0)}/${(100 * q[k][2] / q[k][0]).toFixed(0)}`).join('  '));
  }
}
