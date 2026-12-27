// Dò combo mạnh nhất của từng nhân vật bằng cách thử rất nhiều chuỗi nút (tìm kiếm chùm).
// Đối thủ đứng yên không chặn. Dùng: node tools/combo.mjs [độ rộng chùm]
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { cpus } from 'node:os';
import { B, S, M, CELL, HB, SW, PH, EMAX } from '../js/core/const.js';
import { newMatch, step } from '../js/core/sim.js';
import { newState, copyState } from '../js/core/state.js';
import { CH } from '../js/core/data.js';

const NAME = ['Pythagoras', 'Euler', 'Gauss', 'Cauchy', 'Dirichlet'];
const ACT = { W: B.W, E: B.E, D: B.E | B.D, S1: B.S1W, 'S1*': B.S1E, S2: B.S2W, 'S2*': B.S2E, S3: B.S3W, 'S3*': B.S3E, CC: B.ULT };
const stunned = (v) => v.st === S.HSTUN || v.st === S.AIRHIT || v.st === S.HOLD || v.st === S.THROWN;

function search(job) {
  const { c0, c1, ult, corner, width, chain } = job, pool = []; let frames = 0;
  const get = () => pool.pop() || newState();
  let best = { dmg: 0, path: [] };
  // nút: {g, path, wait}
  const face = (g) => (g.p[1].x >= g.p[0].x ? 1 : -1);
  // chạy tới lúc có thể ra quyết định tiếp; trả về false nếu combo đã đứt
  function go(n, first) {
    const g = n.g, p = g.p[0], v = g.p[1]; let inp = first; const aid0 = p.aid; let started = p.best > 0;
    for (let k = 0; k < 150; k++) {
      let b = 0;
      if (k === 0) b = inp; else if (n.hold && k < n.hold.n) b = n.hold.b(g, k);
      // Cauchy tự bấm tiếp các nấc 2, 4, 8
      if (p.ch === 3 && p.st === S.ATK && p.mv === M.S1 && p.mph >= 1 && p.mph <= 3 && !(p.in & B.W) && k > 0) b |= B.W;
      step(g, b, 0); frames++;
      if (g.ph !== PH.FIGHT) { note(n); return false; }
      if (p.best > 0) started = true;
      note(n);
      if (started && !stunned(v)) return false;
      if (n.hold && k < n.hold.n) continue;
      if (p.stop > 0) continue;
      if (p.st === S.IDLE || p.st === S.WALK) return true;
      if (p.st === S.DASH && p.sf >= CH[p.ch].dash.can - 1) return true;
      if (p.st === S.ATK && p.aid !== aid0) {
        if (p.hit === 1 && p.mv <= M.D && p.buf === 0) return true;
        if (p.ch === 0 && p.mv === M.S2 && p.mf === 16 && p.ch2 > 0) return true;
        if (p.ch === 1 && p.mv === M.S2 && p.mf === 12 && p.cd1 === 0) return true;
      }
    }
    return false;
  }
  function note(n) { const d = n.g.p[0].best; if (d > best.dmg) best = { dmg: d, path: n.path.slice(), left: n.g.p[1].hp }; }
  let beam = [];
  for (const gap of corner ? [2.1, 3, 4, 5.5] : [2.1, 3, 4, 5, 6, 8]) {
    const g = newMatch({ c0, c1, seed: 777, skipIntro: 1, stage: 0, live: 0 });
    g.p[1].x = corner ? SW - HB : 14 * CELL; g.p[0].x = g.p[1].x - Math.round(gap * CELL); g.p[0].en = ult ? EMAX : 0; g.mute = 1; g.p[0].chain = chain | 0; g.p[0].chainT = chain ? 240 : 0;
    g.p[1].hp = 5000; beam.push({ g, path: [gap + ' ô:'], hold: null });
  }
  for (let depth = 0; depth < 13 && beam.length; depth++) {
    const next = new Map();
    for (const n of beam) {
      const p = n.g.p[0], v = n.g.p[1], idle = p.st === S.IDLE || p.st === S.WALK || p.st === S.DASH;
      const opts = [];
      for (const k in ACT) {
        if (k === 'CC' && p.en < EMAX) continue;
        if (k.startsWith('S1') && p.cd1) continue; if (k.startsWith('S2') && (p.ch === 0 ? !p.ch2 : p.cd2)) continue; if (k.startsWith('S3') && p.cd3 && !(p.ch === 3 && v.orbT)) continue;
        opts.push([k, () => (k === 'CC' && p.ch === 3 ? B.ULT | (face(n.g) > 0 ? B.R : B.L) : ACT[k]), null]);
      }
      if (idle) {
        const F = () => (face(n.g) > 0 ? B.R : B.L);
        if (p.st !== S.DASH) opts.push(['lướt', () => B.DASH, null]);
        opts.push(['tới', () => F(), { n: 5, b: () => F() }], ['chờ', () => 0, { n: 4, b: () => 0 }]);
        opts.push(['nhảy+E', () => B.U | F(), { n: 60, jump: 1, at: 14, k: B.E }], ['nhảy+E muộn', () => B.U | F(), { n: 60, jump: 1, at: 30, k: B.E }], ['nhảy+W', () => B.U | F(), { n: 60, jump: 1, at: 30, k: B.W }], ['nhảy lên+E', () => B.U, { n: 60, jump: 1, at: 8, k: B.E }]);
      }
      for (const [name, inp, hold] of opts) {
        const m = { g: copyState(get(), n.g), path: n.path.concat(name), hold: null }; m.g.mute = 1;
        if (hold && hold.jump) m.hold = { n: 200, b: (g, k) => { const q = g.p[0]; if (q.st !== S.AIR && q.st !== S.PREJ && q.st !== S.ATK && k > 6) m.hold.n = 0; return k === hold.at ? hold.k : k < 4 ? B.U | (g.p[1].x >= q.x ? B.R : B.L) : 0; } };
        else if (hold) m.hold = hold;
        const alive = go(m, inp()); m.hold = null;
        if (!alive) { pool.push(m.g); continue; }
        const q = m.g.p[0], w = m.g.p[1];
        const key = [q.best, q.mv, q.st, q.wc, w.st, Math.round((w.x - q.x) / 300), Math.round(w.y / 500), Math.round(w.stun / 4), q.cd1 > 0, q.cd2 > 0, q.cd3 > 0, q.en, w.cbN, w.m32 > 0, w.m43 > 0, q.dig].join();
        const old = next.get(key); if (old) { pool.push(m.g); continue; } next.set(key, m);
      }
      pool.push(n.g);
    }
    const score = (n) => { const p = n.g.p[0], v = n.g.p[1]; return p.best + (v.m32 ? 12 : 0) + (v.m43 ? 8 : 0) + Math.min(20, v.stun) * 0.5 - v.cbN * 4 + (stunned(v) ? 0 : 10); };
    let arr = [...next.values()].map((n) => [score(n), n]).sort((a, b) => b[0] - a[0]);
    for (const x of arr.slice(width)) pool.push(x[1].g);
    beam = arr.slice(0, width).map((x) => x[1]);
  }
  return { ...job, ...best, frames };
}

if (!isMainThread) { for (const j of workerData) parentPort.postMessage(search(j)); } else {
  const width = +(process.argv[2] || 260), jobs = [];
  for (let c0 = 0; c0 < 5; c0++) for (const c1 of [1, 3]) for (const ult of [0, 1]) for (const corner of [0, 1]) jobs.push({ c0, c1, ult, corner, width });
  jobs.push({ c0: 2, c1: 1, ult: 0, corner: 0, width, chain: 10 }, { c0: 2, c1: 1, ult: 1, corner: 0, width, chain: 10 });
  const n = Math.max(1, Math.min(4, cpus().length)), parts = Array.from({ length: n }, () => []); jobs.forEach((j, k) => parts[k % n].push(j));
  const out = []; const t0 = Date.now();
  await Promise.all(parts.map((p) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: p }); w.on('message', (m) => out.push(m)); w.on('error', no); w.on('exit', ok); })));
  out.sort((a, b) => a.c0 - b.c0 || (a.chain | 0) - (b.chain | 0) || a.ult - b.ult || a.c1 - b.c1 || a.corner - b.corner);
  let bad = 0;
  for (const r of out) { const lim = r.chain ? (r.ult ? 400 : 340) : r.ult ? 380 : 278, over = r.dmg > lim; bad += over; console.log(`${over ? 'QUÁ ' : 'được'} ${NAME[r.c0].padEnd(10)} ${r.c1 === 3 ? 'gặp Cauchy' : '          '} ${r.ult ? 'có chiêu cuối ' : 'không cuối    '} ${r.corner ? 'góc ' : 'giữa'} ${r.chain ? 'cộng dồn 10' : ''} ${String(r.dmg).padStart(4)}  ${r.path.join(' ')}`); }
  console.log(`${out.reduce((a, r) => a + r.frames, 0)} khung, ${((Date.now() - t0) / 1000).toFixed(1)} giây, ${bad} combo quá mức`);
}
