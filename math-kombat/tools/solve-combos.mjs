// Tìm nhịp bấm cho các combo mẫu ghi trong js/data/info.js rồi lưu ra js/data/combos.js.
// Số thứ ba trong combo (nếu có) là khoảng cách tối thiểu lúc bắt đầu. Combo nào không còn nối được sau khi chỉnh số liệu thì báo lỗi. Dùng: node tools/solve-combos.mjs [--save]
import { writeFileSync } from 'node:fs';
import { newMatch, step } from '../js/core/sim.js';
import { newState, copyState } from '../js/core/state.js';
import { B, M, EV, HB, CELL, EMAX } from '../js/core/const.js';
import { INFO } from '../js/data/info.js';
import { NCH } from '../js/core/data.js';
const BIT = { W: B.W, E: B.E, D: B.D | B.E, S1W: B.S1W, S1E: B.S1E, S2W: B.S2W, S2E: B.S2E, S3W: B.S3W, S3E: B.S3E, U: B.ULT, '→': B.DASH, J: B.U | B.R, JE: B.E, JW: B.W };
const FREE0 = new Set(['→', 'J', 'S3W', 'S3E']), FREE5 = new Set(['→', 'J']); let FREE = FREE0; // các bước không cần trúng ngay; Chiêu 3 của Fermat là đòn đánh nên phải trúng
// Mỗi nút phải thật sự ra đúng động tác của nó, nếu không người học bấm theo sẽ bị báo sai
const TOK = { W: [EV.WHOOSH, M.W], E: [EV.WHOOSH, M.E], D: [EV.WHOOSH, M.D], JW: [EV.WHOOSH, M.JW], JE: [EV.WHOOSH, M.JE], J: [EV.JUMP], '→': [EV.DASH, 1], U: [EV.CAST, M.U], S1W: [EV.CAST, M.S1, 0], S1E: [EV.CAST, M.S1, 1], S2W: [EV.CAST, M.S2, 0], S2E: [EV.CAST, M.S2, 1], S3W: [EV.CAST, M.S3, 0], S3E: [EV.CAST, M.S3, 1], '+W': [EV.MARK, 11] };
const isTok = (t, e) => { const k = TOK[t]; return e.p === 0 && e.t === k[0] && (k[1] === undefined || e.a === k[1]) && (k[2] === undefined || e.b === k[2]); };
const parse = (s) => s.split(' ').flatMap((t) => (t.includes('+') ? t.split('+').map((q, i) => (i ? '+' + q : q)) : [t]));
const cp = (g) => { const h = newState(); copyState(h, g); return h; };

export function solve(ch, seq, opp = 1, gaps = [0.3, 0.8, 1.4, 2, 3, 4, 5, 6, 7]) {
  const T = parse(seq); let best = null; FREE = ch === 5 ? FREE5 : FREE0;
  for (const gap of gaps) {
    const g = newMatch({ c0: ch, c1: opp, stage: 0, live: 0, seed: 3, wins: 2, skipIntro: 1 }); g.p[0].x = 9 * CELL; g.p[1].x = Math.round(9 * CELL + 2 * HB + gap * CELL); g.p[0].en = EMAX; if (ch === 3 && /U$/.test(seq)) g.p[0].hp = 600; for (let i = 0; i < 5; i++) step(g, 0, 0);
    const r = dfs(g, T, 0, [], 0); if (r) { let k = 0; const h = cp(g); let mx = 0, dmg = 0; const hp0 = h.p[1].hp; for (let f = 0; f < r.len + 200; f++) { let m = 0; for (const [a, l, b] of r.in) if (f >= a && f < a + l) m |= b; step(h, m, 0); mx = Math.max(mx, h.p[1].cbN); k = f; } dmg = hp0 - h.p[1].hp; void k; const q = { gap, in: r.in, n: mx, dmg, len: r.len }; if (!best || q.dmg > best.dmg) best = q; }
  }
  return best;
}
let nodes = 0;
function dfs(g, T, i, inp, f0) {
  if (i === 0) nodes = 0; if (i === T.length) return { in: inp, len: f0 }; if (++nodes > 4000) return null; const t = T[i], plus = t[0] === '+', bit = BIT[plus ? t.slice(1) : t]; let tries = 0;
  const lim = plus ? 40 : i === 0 ? 1 : 64; const h = cp(g); let alive = true;
  for (let d = 0; d < lim && alive; d++) {
    // thử bấm sau d khung
    const q = cp(h), was = q.p[1].cbN, hit0 = q.p[1].cbHits; let ok = false, f = 0, out = false; const lead = q.p[1].cbN;
    for (; f < 100; f++) {
      step(q, f < 3 ? bit : 0, 0); const v = q.p[1]; for (const e of q.ev) if (isTok(t, e)) out = true; if (f > 14 && !out) break; if (i > 0 && lead > 0 && v.cbN < was && !FREE.has(t)) break; // combo đứt
      if (FREE.has(t)) { if (out && f >= 3) { ok = true; break; } } else if (v.cbHits > hit0 && v.cbN >= was && out) { ok = v.cbN > was || plus || v.cbHits > hit0; break; }
    }
    if (ok && (i === 0 || FREE.has(t) || q.p[1].cbN > was || plus)) { // giữ các khung trống để nút kịp nhả
      const r = dfs(q, T, i + 1, [...inp, [f0 + d, 3, bit]], f0 + d + f + 1); if (r) return r; if (++tries > (t === 'JE' || t === 'JW' ? 30 : 7)) return null;
    }
    step(h, 0, 0); if (i > 0 && g.p[1].cbN > 0 && h.p[1].cbN < g.p[1].cbN) alive = false;
  }
  return null;
}
if (process.argv[1].endsWith('solve-combos.mjs')) {
  const out = [], bad = []; for (let c = 0; c < NCH; c++) out.push(INFO[c].combos.map(([n, s, far = 0]) => { const r = solve(c, s, 1, [0.3, 0.8, 1.4, 2, 3, 4, 5, 6, 7].filter((v) => v >= far)); console.log(INFO[c].name.padEnd(11), n.padEnd(18), s.padEnd(20), r ? `${r.n} đòn, ${r.dmg} sát thương, đứng cách ${r.gap} ô, ${r.len} khung` : 'KHÔNG NỐI ĐƯỢC'); if (!r) bad.push(n); return r ? { n, s, gap: r.gap, dmg: r.dmg, hits: r.n, in: r.in } : null; }));
  if (process.argv.includes('--save')) writeFileSync(new URL('../js/data/combos.js', import.meta.url), '// Tạo bởi tools/solve-combos.mjs. in: [khung bấm, số khung giữ, nút]\nexport const COMBOS = ' + JSON.stringify(out) + ';\n'); process.exit(bad.length ? 1 : 0);
}
