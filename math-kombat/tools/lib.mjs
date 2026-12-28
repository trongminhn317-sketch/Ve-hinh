// Tiện ích thử nghiệm: chạy một kịch bản nút bấm trên luật đấu thật.
import { B, S, M, PH, CELL, K, EV } from '../js/core/const.js';
import { newMatch, step } from '../js/core/sim.js';
export { B, S, M, PH, CELL, K, EV };
export const N = ['Pythagoras', 'Euler', 'Gauss', 'Cauchy', 'Dirichlet', 'Fermat'];
export function match(c0, c1, o = {}) {
  const g = newMatch({ c0, c1, seed: o.seed || 12345, skipIntro: 1, stage: 0, live: 0, ...o });
  g.p[0].x = Math.round((o.x0 ?? 8) * CELL); g.p[1].x = Math.round((o.x1 ?? 12) * CELL);
  if (o.en !== undefined) { g.p[0].en = o.en * 20; }
  return g;
}
// script: hàm (g, khung) → nút bấm của người 1; foe tương tự
export function run(g, n, script, foe = () => 0, log = null) {
  for (let k = 0; k < n; k++) {
    step(g, script(g, k) | 0, foe(g, k) | 0);
    if (log) for (const e of g.ev) log(e, g, k);
  }
  return g;
}
