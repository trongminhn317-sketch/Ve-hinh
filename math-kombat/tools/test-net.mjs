// Hai máy ảo đấu qua đường truyền giả lập: trễ, giật và mất gói. Kiểm tra hai bên luôn ra cùng một trận.
// Dùng: node tools/test-net.mjs [số trận mỗi mức]
import { Rollback, rulesHash } from '../js/net/rollback.js';
import { Bot } from '../js/ai/bot.js';
import { packState, unpackState } from '../js/core/state.js';
import { newMatch } from '../js/core/sim.js';
import { NCH } from '../js/core/data.js';
import { EV } from '../js/core/const.js';
let T = 0; Object.defineProperty(globalThis, 'performance', { value: { now: () => T }, configurable: true });
const N = +(process.argv[2] || 2); const NETS = [['LAN', 4, 1, 0], ['Cùng nước', 25, 6, 0.01], ['4G', 55, 25, 0.03], ['Xa', 110, 20, 0.03], ['Rất xấu', 150, 70, 0.12]]; let fail = 0; console.log('Mã luật', rulesHash());
for (const [name, lag, jit, loss] of NETS) {
  const tot = { rb: 0, deep: 0, stall: 0, desync: 0, plant: 0, fixed: 0, ko: [0, 0], ev: [0, 0], frames: 0, ms: 0, gap: 0 }; for (let n = 0; n < N; n++) {
    let seed = 77 + n * 13 + lag; const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; const Q = [[], []], par = { c0: n % NCH, c1: (n * 2 + 1) % NCH, stage: n % 5, live: 1, seed: 1000 + n, wins: 1 }; T = n * 1e6 + 5; const S = [];
    for (let i = 0; i < 2; i++) S[i] = new Rollback({ params: par, me: i, delay: lag < 20 ? 2 : lag < 60 ? 3 : 4, bin: (b) => { if (rnd() >= loss) Q[1 - i].push([T + lag + rnd() * jit, 0, b]); }, json: (o) => Q[1 - i].push([T + lag + rnd() * jit + (rnd() < loss ? lag * 2 : 0), 1, JSON.stringify(o)]) });
    const bots = [new Bot(0, 1, 5 + n), new Bot(1, 1, 9 + n)], acc = [0, 0], start = [0, 90 + rnd() * 120], ko = [0, 0], t0 = T; let guard = 0; const drift = [1, 1.004];
    while (guard++ < 60 * 100 * 2 && (S[0].g.ph < 6 || S[1].g.ph < 6)) {
      T += 1000 / 60; for (let i = 0; i < 2; i++) { const q = Q[i], due = q.filter((m) => m[0] <= T).sort((a, b) => a[0] - b[0]); Q[i] = q.filter((m) => m[0] > T); for (const m of due) if (m[1]) { const o = JSON.parse(m[2]); if (o.t === 'h') S[i].onHash(o); else if (o.t === 's') S[i].onState(o); } else S[i].recv(m[2]); if (T - t0 < start[i]) continue; acc[i] += S[i].rate * drift[i]; while (acc[i] >= 1) { acc[i] -= 1; const e = S[i].advance(() => bots[i].input(S[i].g)); if (!e) { acc[i] = 0; tot.gap++; break; } for (const x of e) { tot.ev[i]++; if (x.t === EV.KO) ko[i]++; } } }
      if (n === 1 && guard === 900) { const q = S[1], tmp = newMatch(par); q.g.p[0].hp -= 7; for (const a of q.sn) { unpackState(tmp, a); tmp.p[0].hp -= 7; packState(tmp, a); } } // cố tình làm lệch một lần, sửa cả các bản lưu để tua lùi không xóa mất
    }
    for (let k = 0; k < 40; k++) { T += 16.7; for (let i = 0; i < 2; i++) { for (const m of Q[i]) if (m[1]) { const o = JSON.parse(m[2]); if (o.t === 'h') S[i].onHash(o); else if (o.t === 's') S[i].onState(o); } else S[i].recv(m[2]); Q[i] = []; S[i].advance(() => 0); } }
    const f = Math.min(S[0].okF || 0, S[1].okF || 0), last = Math.min(S[0].f, S[1].f); const good = last - f < 200 && S[0].g.winner === S[1].g.winner && ko[0] === ko[1] && ko[0] >= 1 && (n === 1 ? S[0].st.desync > 0 : !S[0].st.desync && !S[1].st.desync); if (n === 1) { tot.plant++; if (good) tot.fixed++; } if (!good) { fail++; console.log('  SAI', name, n, { f, last, w: [S[0].g.winner, S[1].g.winner], ko, ds: [S[0].st.desync, S[1].st.desync], ph: [S[0].g.ph, S[1].g.ph] }); }
    for (let i = 0; i < 2; i++) { tot.rb += S[i].st.rb; tot.deep = Math.max(tot.deep, S[i].st.deep); tot.stall += S[i].st.stall; if (n !== 1) tot.desync += S[i].st.desync; tot.ko[i] += ko[i]; tot.frames += S[i].f; } tot.ms += T - t0;
  }
  console.log(`${name.padEnd(10)} trễ ${lag}±${jit} ms, mất ${loss * 100}%: quay lại ${(tot.rb / tot.frames * 60).toFixed(1)} lần/giây, sâu nhất ${tot.deep}, chờ ${(100 * tot.stall / tot.frames).toFixed(2)}%, tự lệch ${tot.desync} lần, cố tình làm lệch ${tot.plant} lần thì tự khớp lại ${tot.fixed}, hạ gục ${tot.ko}, sự kiện ${tot.ev}, nhịp ${(tot.frames / 2 / (tot.ms / 1000)).toFixed(1)} khung/giây`);
}
console.log(fail ? `CÓ ${fail} LỖI` : 'Tất cả trận đều khớp'); process.exit(fail ? 1 : 0);
