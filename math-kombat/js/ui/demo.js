// Cảnh diễn thử: chạy một đoạn trận bằng chính luật đấu, với nút bấm soạn sẵn, lặp đi lặp lại.
import { newMatch, step } from '../core/sim.js';
import { PH, EMAX, S } from '../core/const.js';
import { stand, play } from '../game/lesson.js';
import { DEMO, combo, f } from '../data/scenes.js';
export { DEMO, BASIC } from '../data/scenes.js';
export class Demo {
  constructor(app, box) { this.app = app; this.box = box; this.on = 0; }
  mount() { const a = this.app; a.getScene(); this.box.prepend(a.cv); a.demoBox = this.box; a.sizeScene(); this.sc = a.scene; this.on = 1; }
  unmount() { const a = this.app; if (!this.on) return; this.on = 0; a.root.insertBefore(a.cv, a.root.firstChild); a.demoBox = null; a.demo = 0; }
  // k: 'pas', 0..2, 3 (chiêu cuối), { basic }, { combo }
  play(c, k, v = 0) { const D = DEMO[c]; let s; if (k === -1) s = D.pas(); else if (k === 3) s = D.u; else if (typeof k === 'number') s = D['s' + (k + 1)][v]; else if (k.combo !== undefined) s = combo(c, k.combo); else s = f(k.basic[2], 70, { gap: k.basic[3] }); this.c = c; this.s = s; this.D = D; this.hold = 0; this.again(1); this.app.demo = 1; }
  again(first) {
    const { c, s, D, sc } = this, g = newMatch({ c0: c, c1: D.opp, stage: D.st, live: 0, seed: 7 + (this.k = (this.k || 0) + 1), wins: 2, train: 1, skipIntro: 1, infEn: s.en || k3(s) ? 1 : 0, noCd: 1, regen: 0, noTime: 1 }); if (first) sc.load(c, D.opp, D.st); else sc.reset(); sc.hud.hide = 1;
    let n = 0; while (g.ph !== PH.FIGHT && n++ < 300) step(g, 0, 0); stand(g, s); if (s === D.u) g.p[0].en = EMAX; for (let i = 0; i < 24; i++) { step(g, 0, 0); sc.update(g, 1, g.ev, {}); } this.g = g; this.t = 0; this.acc = 0; this.wait = 0.25;
  }
  tick(dt) {
    if (!this.on || !this.g) return; const g = this.g, sc = this.sc; if (this.wait > 0) { this.wait -= dt; sc.update(g, dt * 60, [], {}); sc.paint(g); return; } this.acc += dt * 60 * (this.slow ? 0.35 : 1); const ev = []; let n = 0;
    while (this.acc >= 1 && n++ < 5) { this.acc -= 1; step(g, play(this.s, g, 0, this.t), play(this.s, g, 1, this.t)); this.t++; for (const q of g.ev) ev.push({ ...q }); }
    if (this.acc > 3) this.acc = 0; for (const q of ev) if (this.app.set.bookSnd !== 0) this.app.snd.event(g, q, -1); sc.update(g, dt * 60 * (this.slow ? 0.35 : 1), ev, {}); sc.paint(g); if (this.t > this.s.len && (g.p[0].st === S.IDLE || this.t > this.s.len + 200)) this.again(0);
  }
}
const k3 = (s) => DEMO.some((d) => d.u === s);
