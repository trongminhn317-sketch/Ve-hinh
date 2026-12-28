// Cảnh đấu: đọc trạng thái trận (không bao giờ sửa) rồi vẽ ra. Hình chỉ chạy theo luật.
import { GL, COL } from './gl.js';
import { Atlas, TextStore } from './paper.js';
import { addChar, facePic, PAL, ALT } from './art/chars.js';
import { Rig, targetPose, TOP } from './rig.js';
import { quillOut } from './poses.js';
import { FX, cl, lerp, ez, hx, R, tint, shade } from './fx.js';
import { floorObjects, backObjects, frontObjects, selfBack, selfFront, trails } from './moves.js';
import { onEvent } from './impact.js';
import { STAGE_ART } from './stages/index.js';
import { Cine } from './cine.js';
import { Hud } from './hud.js';
import { fsprite } from './math.js';
import { S, M, K, PH, EV, CELL, GRAV } from '../core/const.js';
import { CH } from '../core/data.js';

const num = (p) => ({ m: hx(p.m), l: hx(p.l), d: hx(p.d), w: hx(p.w), name: p.name });
export const W = 1440;             // bề ngang sàn, 60 đơn vị một ô
export const INK = 0x22252b, PAPER = 0xf6f1e6;
export const F_BIG = 'Dela, "Be Vietnam Pro", sans-serif', F_UI = '"Be Vietnam Pro", sans-serif', F_MATH = 'Stix, "STIX Two Text", "Times New Roman", serif';

export class Scene {
  constructor(canvas, opt = {}) {
    this.opt = { q: 2, shake: 1, flash: 1, phone: 0, ...opt }; this.g = new GL(canvas, this.opt.q); this.g.onrestore = () => this.reupload();
    this.fx = new FX(this); this.cine = new Cine(this); this.hud = new Hud(this); this.t = 0; this.fonts = {};
    this.cam = { x: W / 2, y: -170, s: 1, tx: W / 2, ty: -170, ts: 1, lift: 0 }; this.sh = 0; this.shx = 0; this.shy = 0; this.pk = { m: 0, x: 0, y: 0, ox: 0, oy: 0, vx: 0, vy: 0 }; this.dim = 0; this.dimT = 0; this.dimC = 0x0b0d16; this.inv = 0; this.fl = { a: 0, c: 0xffffff, d: 0.12 }; this.safe = { l: 0, r: 0, t: 0, b: 0 }; this.pulse = 0;
    this.gy = 550; this.fig = [null, null]; this.key = ''; this.stageKey = -1; this.front = 0; this.mute = 0;
  }
  setOptions(o) { Object.assign(this.opt, o); if (o.q !== undefined && this.g.q !== o.q) this.g.setQuality(o.q); this.fx.max = [50, 90, 160][this.opt.q]; }
  resize(w, h, dpr) { this.g.resize(w, h, dpr); const ts = Math.max(1, Math.min(2.2, this.g.h / 720)); if (!this.text || Math.abs(ts - this.ts) > 0.12) { this.ts = ts; this.text = new TextStore(this.g, this.opt.q > 0 ? 2048 : 1024); } this.fx.max = [50, 90, 160][this.opt.q]; }
  // ---------- nạp hình ----------
  load(c0, c1, stage) {
    const res = [2, 3, 4][this.opt.q], key = c0 + ',' + c1 + ',' + res;
    if (key !== this.key) {
      this.key = key; this.chsNew = [c0, c1]; const A = (this.atlas = new Atlas(2048)); const P0 = addChar(A, c0, 'a', 0, res), P1 = addChar(A, c1, 'b', c0 === c1, res);
      for (const [k, c] of [['a', c0], ['b', c1]]) this.faces(A, k, c, res);
      if (!A.build(4096)) { A.list.forEach((s) => { s.res *= 0.7; }); A.build(4096); }
      this.g.upload('tex', A.canvas, true); this.chs = [c0, c1]; this.pal = [num(P0), { ...num(P1), name: PAL[c1].name }];
    }
    this.fig = [0, 1].map((i) => ({ rig: new Rig(this.atlas, i ? 'b' : 'a', this.chs[i], i && c0 === c1 ? ALT[c1] : PAL[this.chs[i]]), x: 0, y: 0, px: 0, py: 0, face: 1, turn: 1, fl: 0, fc: 0xffffff, sq: 0, tr: [], gh: [], ghT: 0, a: 1, hide: 0, vx: 0, vy: 0, jit: 0, rec: null }));
    if (stage !== this.stageKey) { this.stageKey = stage; const Z = STAGE_ART[stage]; const A = (this.satlas = new Atlas(2048, 2)), q = [0.8, 1.1, 1.5][this.opt.q]; this.stage = new Z(this); this.stage.pieces(A, q); if (!A.build(this.opt.q > 1 ? 4096 : 2048)) { let k = 0.85; for (let i = 0; i < 6; i++) { A.list.forEach((s) => { s.res *= k; }); if (A.build(2048)) break; } } this.g.upload('stg', A.canvas, true); this.sp = A.map; }
    this.reset();
  }
  // chân dung tròn: 0 thường, 1 giận, 2 đau, 3 cười
  faces(A, k, c, res) { const p = k === 'b' && this.chsNew[0] === this.chsNew[1] ? ALT[c] : PAL[c]; for (let i = 0; i < 4; i++) A.add(k + 'pf' + i, [-36, -36, 36, 36], (g) => facePic(g, A.map, k, c, i, p), res * 0.8); }
  // không cho chữ trong thế giới trôi lên đè bảng thông tin
  top(y, m = 140) { return Math.max(y, (m + this.safe.t - this.g.oy) / this.g.cs); }
  reupload() { if (this.atlas) this.g.upload('tex', this.atlas.canvas, true); if (this.satlas) this.g.upload('stg', this.satlas.canvas, true); if (this.text) this.text.reset(); }
  reset() { this.fx.clear(); this.cine.clear(); this.hud.reset(); this.snap = 1; this.dim = this.dimT = 0; this.sh = 0; this.g.waves.fill(0); this.inv = 0; this.fl.a = 0; Object.assign(this.pk, { m: 0, ox: 0, oy: 0, vx: 0, vy: 0 }); for (const f of this.fig) if (f) { f.tr.length = 0; f.gh.length = 0; f.fl = 0; f.rec = null; } this.stage && this.stage.reset && this.stage.reset(); }

  // ---------- chữ ----------
  st(f, s, c, o, ow, x) { const k = f + s + c + o + ow + (x || ''); return this.fonts[k] || (this.fonts[k] = { k, f: f === 'b' ? F_BIG : f === 'm' ? F_MATH : F_UI, i: f === 'm' && x !== 'n' ? 1 : 0, w: f === 'b' ? 400 : f === 'm' ? 700 : 900, s: Math.round(s * this.ts), c, o, ow: ow * this.ts }); }
  // căn: 0 giữa, -1 trái, 1 phải
  txt(str, st, x, y, size, o = {}) { const s = this.text.get(str, st); if (!s) return 0; const k = size / st.s * this.ts * (o.sx ? 1 : 1), z = k / this.ts * 1; const w = s.adv * z, dx = o.al ? -o.al * w / 2 : 0; this.g.sprite(s, x + dx, y, o.rot || 0, z * (o.sx || 1), z * (o.sy || 1), COL(o.tint ?? 0xffffff, o.a ?? 1), o.fl ? COL(o.fc ?? 0xffffff, o.fl) : 0); return w; }
  num(str, x, y, size, o) { return this.txt(str, this.st('b', 60, '#ffffff', '#22252b', 6), x, y, size, o); }
  math(str, x, y, size, o = {}) { return this.txt(str, this.st('m', 60, o.c || '#22252b', o.o || '#ffffff', o.ow ?? 6), x, y, size, o); }

  // công thức đã dựng sẵn; size: 1 em
  fm(k, x, y, size, o = {}) { const s = fsprite(this.text, k, Math.round((o.res || 44) * this.ts), o.c || '#22252b', o.o === undefined ? '#ffffff' : o.o, (o.ow ?? 4) * this.ts); if (!s) return 0; const z = Math.min(size / s.px * (o.z || 1), o.mh ? o.mh / s.h : 99), w = s.w * z; this.g.sprite(s, x + (o.al ? -o.al * w / 2 : 0), y, o.rot || 0, z, z, COL(0xffffff, o.a ?? 1), o.fl ? COL(o.fc ?? 0xffffff, o.fl) : 0); return w; }
  // nhãn giấy nhỏ mang công thức: đọc được trên mọi nền
  tag(k, x, y, size, hex, o = {}) { const G = this.g, s = fsprite(this.text, k, Math.round(44 * this.ts), '#22252b', null, 0); if (!s) return; const z = size / s.px, w = s.w * z + 18, h = Math.max(size * 1.35, s.h * z + 8), a = o.a ?? 1, r = o.rot || 0; G.rect(x + 3, y + 5, w + 4, h + 4, COL(0x12141c, 0.26 * a), 5, 0, r); G.rect(x, y, w + 5, h + 5, COL(0xffffff, a), 6, 0, r); G.rect(x, y, w, h, COL(0xfbf7ec, a), 4, 0, r); G.rect(x - Math.sin(r) * (h / 2 - 2), y + Math.cos(r) * (h / 2 - 2), w, 4, COL(hex, a), 1, 0, r); G.sprite(s, x, y - 1, r, z, z, COL(0xffffff, a), 0); }
  // điểm trên mặt sàn: v = 0 mép sau, 1 mép trước (có phối cảnh nhẹ)
  fp(x, v) { const c = this.cam.x; return [c + (x - c) * (0.965 + 0.085 * v), -16 + 50 * v]; }
  floorQuad(x0, x1, hex, a, v0 = 0, v1 = 1) { const A = this.fp(x0, v0), B = this.fp(x1, v0), C = this.fp(x1, v1), D = this.fp(x0, v1); this.g.poly([A[0], A[1], B[0], B[1], C[0], C[1], D[0], D[1]], COL(hex, a)); return [A[0], A[1], B[0], B[1], C[0], C[1], D[0], D[1]]; }

  // ---------- rung, nháy, tối nền ----------
  shake(v) { if (this.opt.shake) this.sh = Math.min(26, Math.max(this.sh, v)); }
  // máy quay giật theo cú đánh: phóng nhẹ vào đúng điểm chạm rồi đàn hồi về; dx, dy: hướng đòn
  punch(v, x, y, dx = 0, dy = 0) { if (!this.opt.shake) return; const k = this.pk; if (v >= k.m) { k.m = Math.min(0.09, v); k.x = x; k.y = y; } k.vx = Math.max(-14, Math.min(14, k.vx - dx * 0.5)); k.vy = Math.max(-14, Math.min(14, k.vy - dy * 0.5)); }
  // tối nền chớp nhoáng để cú đánh nổi lên
  dimKick(a, c) { if (!this.opt.flash) a *= 0.5; if (a > this.dim) { this.dim = a; if (this.dimT < 0.05) this.dimC = c; } }
  flash(c, a, d = 0.12) { if (!this.opt.flash) a *= 0.25; if (a > this.fl.a) this.fl = { a, c: hx(c), d }; }
  invert(n) { if (this.opt.flash) this.inv = n; }

  // ---------- mỗi khung ----------
  // g: trạng thái trận; dt: số khung 1/60 giây đã qua từ lần vẽ trước; evs: sự kiện mới; al: phần lẻ giữa hai khung luật
  render(g, dt, evs, info = {}) { this.update(g, dt, evs, info); this.paint(g); }
  update(g, dt, evs, info = {}) {
    dt = Math.min(dt, 4); this.t += dt; this.info = info; this.state = g; const fz = g.fz > 0 ? 0.12 : 1;
    for (const e of evs) { onEvent(this, g, e); this.cine.event(g, e); this.hud.event(g, e); this.stage.event && this.stage.event(g, e); }
    this.figures(g, dt, fz); this.camera(g, dt); if (g.fz === 0) trails(this, g, dt); this.fx.update(dt * (g.fz > 0 ? 0.35 : 1)); this.cine.update(g, dt); this.hud.update(g, dt); this.stage.update(g, dt);
    // rung và nháy
    this.sh *= Math.pow(0.86, dt); if (this.sh < 0.3) this.sh = 0; const a = this.t * 1.7; this.shx = Math.sin(a * 1.9) * this.sh; this.shy = Math.cos(a * 2.6) * this.sh * 0.8;
    const k = this.pk; k.m *= Math.pow(0.84, dt); if (k.m < 0.0008) k.m = 0; for (let n = dt; n > 0; n -= 1) { const h = Math.min(1, n); k.vx += (-k.ox * 0.2 - k.vx * 0.34) * h; k.vy += (-k.oy * 0.2 - k.vy * 0.34) * h; k.ox += k.vx * h; k.oy += k.vy * h; }
    this.dim += (this.dimT - this.dim) * (1 - Math.pow(0.8, dt)); if (this.fl.a > 0) this.fl.a = Math.max(0, this.fl.a - this.fl.d * dt); if (this.inv > 0) this.inv -= dt;
  }
  // ----- vẽ -----
  paint(g) {
    const G = this.g;
    const Z = this.stage, bg = Z.bg || 0xdfe4ec; G.begin(((bg >> 16) & 255) / 255, ((bg >> 8) & 255) / 255, (bg & 255) / 255);
    this.useWave = 0; Z.back(G, g); if (this.dim > 0.01) { G.screen(); G.box(0, 0, G.vw, G.vh, COL(this.dimC, this.dim)); this.cine.behind(G, g); }
    this.world(); Z.floor(G, g); if (this.dim > 0.01) { G.box(-900, -16, W + 1800, 400, COL(this.dimC, this.dim * 0.55)); }
    Z.live && Z.live(G, g); floorObjects(this, G, g);
    // bóng người trên sàn
    for (let i = 0; i < 2; i++) { const f = this.fig[i]; if (!f || f.a <= 0.02) continue; const h = Math.max(0, f.y), k = 1 / (1 + h / 160); const w = [62, 74, 66, 78, 76, 72][this.chs[i]] * (f.z ?? 1); G.blobE(f.x + 4, 6, w * (0.6 + 0.6 * k), 11 * (0.5 + 0.5 * k), COL(0x10121a, 0.42 * k * f.a), 1.1); }
    this.fx.draw(0); backObjects(this, G, g); for (let i = 0; i < 2; i++) selfBack(this, G, g, i);
    const o = this.front, order = [1 - o, o]; for (const i of order) this.fighter(G, g, i);
    for (let i = 0; i < 2; i++) selfFront(this, G, g, i); frontObjects(this, G, g); this.fx.draw(1); if (this.info.boxes) this.info.boxes(this, G, g);
    Z.front && Z.front(G, g); G.screen(); if (Z.air) Z.air(G, g); G.screen(); if (G.q < 1 && this.fl.a > 0.01) G.box(0, 0, G.vw, G.vh, COL(this.fl.c, this.fl.a));
    // chỉnh màu cuối
    const X = G.fx; X.vig = 0.3 + this.dim * 0.35; X.ab = Math.min(0.02, this.sh * 0.0007) + (this.cine.ab || 0); X.inv = this.inv > 0 ? 1 : 0; X.gray = this.cine.gray || 0; X.glow = 0.95; X.grain = this.opt.q > 1 ? 0.028 : 0.018; const h = Z.grade ? Z.grade(g) : null;
    G.grade[0] = h ? h[0] : 1; G.grade[1] = h ? h[1] : 1; G.grade[2] = h ? h[2] : 1; G.grade[3] = h ? 1 : 0; const c = this.fl.c; G.flash[0] = ((c >> 16) & 255) / 255; G.flash[1] = ((c >> 8) & 255) / 255; G.flash[2] = (c & 255) / 255; G.flash[3] = this.fl.a;
    if (!this.useWave) G.waves.fill(0); this.snap = 0; G.end(this.t); this.hud.draw(G, g); this.cine.draw(G, g); G.screen(); this.fx.draw(2); G.finish();
  }
  world(p = 1) {
    const c = this.cam, k = this.pk, z = 1 + k.m * p; if (p === 1) { this.g.cam(k.x - (k.x - c.x) / z, k.y - (k.y - c.y) / z, c.s * z, this.shx + k.ox, this.shy + k.oy); return; }
    const S0 = 1.0, s = S0 * Math.pow(c.s / S0, p) * z, gy = this.groundY(); this.g.cam(W / 2 + (c.x - W / 2) * p, -(gy - this.g.vh / 2) / s + c.lift * p, s, (this.shx + k.ox) * p, (this.shy + k.oy) * p);
  }
  // mặt đất nằm ở đâu trên khung cao 720. Có nút chạm thì cao hơn để nút không che người, lúc cắt cảnh hạ về chỗ cũ
  groundY() { return this.gy; }

  figures(g, dt, fz) {
    const al = this.info.al ?? 1;
    for (let i = 0; i < 2; i++) {
      const f = this.fig[i], p = g.p[i], o = g.p[1 - i], pv = this.info.prev && !this.snap ? this.info.prev[i] : null; let x = p.x, y = p.y; if (pv && Math.abs(pv.x - p.x) < 1100 && Math.abs(pv.y - p.y) < 1100) { x = lerp(pv.x, p.x, al); y = lerp(pv.y, p.y, al); }
      const nx = x / 20, ny = y / 20; f.vx = this.snap ? 0 : lerp(f.vx, (nx - f.x) / Math.max(0.25, dt), 0.5); f.vy = this.snap ? 0 : lerp(f.vy, (f.y - ny) / Math.max(0.25, dt), 0.5); f.x = nx; f.y = ny; if (this.snap) { f.turn = p.face; }
      if (f.face !== p.face) { f.face = p.face; } f.turn += (p.face - f.turn) * (1 - Math.pow(0.55, dt)); if (Math.abs(f.turn - p.face) < 0.05) f.turn = p.face;
      const T = targetPose(p, o, g, this.t, i), r = f.rig; r.dove = this.chs[i] === 4 && !(p.st === S.ATK && (p.mv === M.S1 || p.mv === M.U)) ? 1 : 0; r.noq = this.chs[i] === 5 && quillOut(g, i) ? 1 : 0;
      if (this.chs[i] === 5) f.z = this.shrink(f, p, dt); r.flap = p.st === S.AIR || p.st === S.AIRHIT || p.st === S.WIN ? 0.5 : 0;
      r.update(T, p.stop > 0 && p.st !== S.ATK ? dt * 0.35 : dt * fz, f.vx * p.face, f.vy, this.snap); r.solve();
      if (f.fl > 0) f.fl = Math.max(0, f.fl - dt); if (f.eq > 0) f.eq = Math.max(0, f.eq - dt); const rc = f.rec; f.kx = f.ky = 1; let push = 0; if (rc) { rc.t += dt; const q = Math.exp(-rc.t / (3.5 + rc.p)), w = Math.cos(rc.t * 0.62) * q * Math.min(2.2, rc.p); f.kx = 1 - (rc.u ? 0.09 : 0.12) * w; f.ky = 1 + (rc.u ? 0.14 : 0.07) * w; push = rc.d * 7 * q * Math.min(2.4, rc.p); if (rc.t > 26) f.rec = null; }
      f.jit = push + (p.stop > 0 && (p.st === S.HSTUN || p.st === S.AIRHIT || p.st === S.HOLD || p.st === S.BSTUN) ? (Math.round(this.t) & 1 ? 1 : -1) * (p.st === S.BSTUN ? 1.6 : 2.6 + (rc ? Math.min(4.5, rc.p * 2) : 0)) : 0);
      if (p.st === S.ATK && p.mf <= 2) this.front = i;
      // mờ dần khi trốn trong ngăn kéo
      const hid = p.ch === 4 && p.st === S.DASH && p.sf >= 4 && p.sf <= 15; f.a += ((hid ? 0 : 1) - f.a) * (1 - Math.pow(0.45, dt)); if (hid !== !!f.hid) { f.hid = hid; }
      this.trail(f, p, dt); this.ghost(f, p, dt);
    }
  }
  // Fermat "lùi vô hạn": nhỏ dần 1, 1/2, 1/4, lúc đánh thì phồng vụt lên quá cỡ rồi về như cũ
  shrink(f, p, dt) {
    const on = p.st === S.ATK && p.mv === M.S3, go = on && p.mph === 0 ? Math.max(0.28, Math.pow(0.5, Math.max(0, Math.floor((p.mf - 1) / 2)))) : on && p.mph === 1 && p.mf <= 8 ? 1.16 : 1;
    return lerp(f.z ?? 1, go, 1 - Math.pow(go > 1 ? 0.35 : 0.5, dt));
  }
  // vệt theo mũi đồ cầm khi ra đòn
  trail(f, p, dt) {
    const r = f.rig, d = CH[p.ch]; let on = 0; if (p.st === S.ATK) { const n = p.mv === M.W ? d.W : p.mv === M.E ? d.E : p.mv === M.D ? d.D : p.mv === M.JW ? d.JW : p.mv === M.JE ? d.JE : null; if (n) on = p.mf >= n.s - 3 && p.mf <= n.s + n.a + 3; else if (p.mv === M.S1 && p.ch === 0) on = p.mph === 0 && p.mf > 5; else if (p.mv === M.S3 && p.ch === 0) on = p.mph === 1 && p.mf > 7 && p.mf < 16; else if (p.mv === M.U && p.ch === 1) on = p.mph === 2; }
    for (let i = f.tr.length - 1; i >= 0; i--) { f.tr[i].t += dt; if (f.tr[i].t > 9) f.tr.splice(i, 1); }
    if (on && r.tip) { const m = p.face, tip = p.ch === 3 && p.mv === M.W && p.wc !== 2 ? r.back : p.ch === 4 && r.drw && p.mv !== M.W ? [r.drw[0] + r.drw[2], r.drw[1]] : p.ch === 4 && p.mv === M.W && p.wc === 2 ? r.back : p.ch === 0 && p.mv === M.W && p.wc === 2 ? r.back : p.ch === 5 && (p.mv === M.W || p.mv === M.JW) ? r.nib : r.tip, c = r.chest; f.tr.push({ x: f.x + tip[0] * m, y: -f.y + tip[1], x1: f.x + lerp(c[0], tip[0], 0.45) * m, y1: -f.y + lerp(c[1], tip[1], 0.45), t: 0 }); }
  }
  ghost(f, p, dt) {
    const fast = p.st === S.DASH || p.st === S.ADASH || (p.st === S.ATK && ((p.ch === 0 && (p.mv === M.S1 || p.mv === M.S3) && p.mph <= 1 && p.mf > 4) || (p.ch === 1 && p.mv === M.U && p.mph >= 1 && p.mph <= 2) || (p.ch === 3 && p.mv === M.U && p.mph === 0 && p.mf > CH[3].u.s - 6) || (p.ch === 5 && p.mv === M.S3 && p.mph === 0)));
    for (let i = f.gh.length - 1; i >= 0; i--) { f.gh[i].t += dt; if (f.gh[i].t > 14) f.gh.splice(i, 1); }
    f.ghT -= dt; if (fast && f.ghT <= 0 && f.a > 0.5) { f.ghT = this.opt.q > 0 ? 3 : 5; const r = f.rig, n = r.n, P = new Array(n); for (let i = 0; i < n; i++) { const q = r.parts[i]; P[i] = [q.s, q.x, q.y, q.r, q.sx, q.sy, q.k]; } f.gh.push({ x: f.x, y: f.y, face: p.face, P, t: 0, z: f.z ?? 1 }); }
  }
  fighter(G, g, i) {
    const f = this.fig[i], p = g.p[i], P = this.pal[i], r = f.rig;
    for (const h of f.gh) { const a = 0.34 * (1 - h.t / 14), c = COL(0xffffff, a), c2 = COL(h.t < 4 ? P.l : P.m, 1); for (const q of h.P) if (q[6] !== 2) G.sprite(q[0], h.x + q[1] * h.face * h.z, -h.y + q[2] * h.z, q[3] * h.face, q[4] * h.face * h.z, q[5] * h.z, c, c2); }
    // vệt chém
    const T = f.tr; for (let k = 1; k < T.length; k++) { const a = T[k - 1], b = T[k], al = 0.8 * (1 - b.t / 9), w = 1 - b.t / 11; if (Math.hypot(a.x - b.x, a.y - b.y) > 170) continue; const ax = lerp(a.x, a.x1, 1 - w), ay = lerp(a.y, a.y1, 1 - w); G.tri(a.x, a.y, b.x, b.y, a.x1, a.y1, COL(P.l, al * 0.85), 0); G.tri(b.x, b.y, b.x1, b.y1, a.x1, a.y1, COL(P.l, al * 0.5), 0); G.line(a.x, a.y, b.x, b.y, 7 * w, COL(0xffffff, al), 8, COL(P.m, al * 0.7)); void ax; void ay; }
    if (f.a < 0.03) return;
    const same = i === 1 && this.chs[0] === this.chs[1]; let fl = 0, fc = 0xffffff; if (f.fl > 0) { fl = Math.min(1, f.fl / 4); fc = f.fc; } else if (p.inv > 0 && p.st !== S.ATK && p.st !== S.WIN && (Math.floor(this.t / 3) & 1)) fl = 0.3; else if (this.dim > 0.4 && g.fz > 0 && g.fzBy !== i) { fl = 0.45; fc = this.dimC; }
    if (p.linkT > 0 && p.linkS === 1 && fl === 0) { fl = 0.12; fc = 0x9fe8c2; } if (p.st === S.HSTUN && p.sp === 1 && fl === 0) { fl = 0.16; fc = 0xf6dc9a; }
    let a = f.a; if (p.flick > 0) { const pass = ((p.flickN + 1) & 1) === 1; a *= pass ? 0.5 + 0.16 * Math.sin(this.t * 0.9) : 1; }
    r.draw(G, f.x + f.jit, -f.y, f.turn, { flash: fl, fc, a, z: f.z ?? 1, kx: f.kx, ky: f.ky, out: same ? 0xffffff : p.st === S.ATK && p.mv === M.U && p.ch === 3 && p.mph === 0 ? 0xffffff : null, outA: a, outW: 2.2 });
  }
  // Hai người lúc nào cũng nằm trọn giữa bảng máu và mép dưới. Đứng sát nhau thì chỉ phóng vừa phải (SMAX) để còn chỗ thấy chiêu;
  // có người nhảy hay bị hất lên thì tính luôn đỉnh cú bay, hạ mặt sàn xuống một chút trước, thiếu nữa mới lùi máy ra xa
  camera(g, dt) {
    const c = this.cam, G = this.g, A = this.fig[0], B = this.fig[1], ph = this.opt.phone, low = this.info.low || 0, F = this.info.pad ? null : this.cine.focus, gT = low && !F ? Math.max(440, Math.min(548, 720 - low)) : ph ? 548 : 550, smax = 1.1, smin = Math.max(0.6, Math.min(0.96, G.vw / (W + 120))), vmin = Math.min(0.76, smin * 0.94), Pd = this.info.pad, pl = Pd ? Pd.l * G.vw : 0, pr = Pd ? Pd.r * G.vw : 0, hud = Pd ? 24 : (ph ? 120 : 104) + this.safe.t + (this.info.top || 0);
    const T = (i) => TOP[this.chs[i]], ap = (i) => { const v = g.p[i].vy; return this.fig[i].y + (v > 0 ? v * v / GRAV / 44 : 0); }, dx = Math.abs(A.x - B.x), need = Math.max(ap(0) + T(0), ap(1) + T(1)) + 20, drop = low ? 84 : 64; let s = Pd ? Math.max(0.5, Math.min(1.05, (G.vw - pl - pr) / (dx + 420))) : Math.max(smin, Math.min(smax, G.vw / (dx + 620)));
    let gd = Math.max(0, Math.min(drop, need * s - (gT - hud))); s = Math.min(s, Math.max(Pd ? 0.5 : this.info.top ? vmin * 0.9 : vmin, (gT + gd - hud) / need)); let x = (A.x + B.x) / 2 - (pl - pr) / 2 / s, lift = -gd / s, k = need > 330 ? 0.12 : 0.075, kx = 0.13;
    if (F) { s = F.s; x = F.x; lift = F.lift || 0; k = F.k || 0.16; kx = k; if (F.who !== undefined) s = Math.min(s, (gT - 104) / T(F.who)); } // F.who: người đứng thẳng cần thấy trọn từ đầu tới chân
    const e = 1 - Math.pow(1 - k, dt), ex = 1 - Math.pow(1 - kx, dt); if (this.snap) { c.s = s; c.x = x; c.lift = lift; this.gy = gT; } this.gy += (gT - this.gy) * e; const gy = this.gy; c.s += (s - c.s) * e; c.lift += (lift - c.lift) * e; const half = G.vw / 2 / c.s, m = 70, lo = half - m - pl / c.s, hi = W - half + m + pr / c.s + (F && this.info.side ? 320 : 0); const t = lo > hi ? W / 2 : Math.max(lo, Math.min(hi, x)); c.x += (t - c.x) * ex; c.y = -(gy - G.vh / 2) / c.s + c.lift;
  }
}
export { cl, lerp, ez, R, tint, shade, K, PH, EV, S, M, CELL };
