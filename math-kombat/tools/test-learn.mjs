// Kiểm tra chế độ Học chơi: bấm đúng theo mẫu thì bài nào cũng đạt, đứng yên thì không bài nào tự đạt.
import { lessonsOf, FOE, HALL } from '../js/data/lessons.js';
import { build, fresh, play, tryDemo, Foe, Watch } from '../js/game/lesson.js';
import { step } from '../js/core/sim.js';
import { CH } from '../js/core/data.js';
const only = process.argv[2] === undefined ? -1 : +process.argv[2], loud = process.argv.includes('-v'); let good = 0, bad = 0; const say = (ok, s) => { if (ok) { good++; if (loud) console.log('  được  ' + s); } else { bad++; console.log('  SAI   ' + s); } };
for (let c = 0; c < CH.length; c++) {
  if (only >= 0 && only !== c) continue; const foe = FOE(c), hall = HALL(c); if (loud) console.log(CH[c].name);
  for (const L of lessonsOf(c)) {
    if (L.spar) continue; const nm = `${CH[c].name} · ${L.s} · ${L.t}`;
    // 1. xem mẫu: máy bấm theo kịch bản thì đạt ít nhất một lần
    if (!L.steps) { const g0 = fresh(L, c, foe, hall, 77, 1), w0 = new Watch(L, g0); let n = 0, miss = null; for (let t = 0; t < L.demo.len + 60; t++) { step(g0, play(L.demo, g0, 0, t), play(L.demo, g0, 1, t)); const r = w0.tick(g0, g0.ev); if (r === 'ok') n++; else if (r === 'miss' && !n && !miss) miss = `khung ${t}, ${w0.last.k} ở nút ${w0.last.at}`; } say(n > 0 && !(L.combo && miss), `${nm}: mẫu (${n} lần)${miss ? ', bị nhắc sai: ' + miss : ''}`); }
    // 2. đứng yên trong 12 giây thì không được tự đạt (trừ bài chỉ cần đứng xem)
    const g = fresh(L, c, foe, hall, 78, 0), w = new Watch(L, g), f = new Foe(L.foe); let z = 0; for (let t = 0; t < 720; t++) { step(g, 0, f.bits(g)); if (w.tick(g, g.ev) === 'ok') z++; } say(L.keys && !L.keys.length ? z > 0 : z === 0, `${nm}: đứng yên (${z})`);
  }
}
void build; void tryDemo; console.log(`${good} đúng, ${bad} sai`); process.exit(bad ? 1 : 0);
