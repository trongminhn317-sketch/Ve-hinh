// Paris: giảng đường École Polytechnique. Bảng phấn tự viết rồi tự lau, sinh viên reo hò, hai bức tường tiến vào theo chuỗi hội tụ.
import { Base, COL, paper, dot, box, cl, lerp, ez, R, tint, shade, rn, WH, SH, TAU } from './base.js';
import { PH } from '../../core/const.js';
import { SV } from '../../core/data.js';
import { fsprite } from '../math.js';

const BD = ['bd1', 'bd2', 'bd3', 'bd4', 'bd5', 'bd6', 'bd7', 'bd8'];
export class Paris extends Base {
  constructor(sc) { super(sc); this.tints = [0xffffff, 0xffe0bd, 0xa3abd8]; this.dust = 0xe6dfd0; this.bg = 0xe7e1d2; this.slots = [0, 1, 2, 3].map((i) => ({ k: i * 2, t: -40 - i * 150, st: 0 })); this.sw = [0, 0, 0]; this.sv = [0, 0, 0]; }
  pieces(A, q) {
    const f = q * 0.8; this.addClouds(A, f * 0.8);
    A.add('pan', [-420, -300, 420, 14], (c) => { for (let i = 0; i < 18; i++) { const x = -415 + i * 46, h = 40 + rn(i, 11) * 60; paper(c, `M${x} 12V${-h}H${x + 44}V12Z`, i % 2 ? '#c2cbd8' : '#cdd5e0', { b: 0.5 }); paper(c, `M${x - 2} ${-h}L${x + 6} ${-h - 24}H${x + 38}L${x + 46} ${-h}Z`, '#a5b1c4', { b: 0.5 }); } paper(c, box(-90, -140, 180, 152), '#d9dfe8', { sh: 2, b: 0.6 }); paper(c, 'M-100 -140L0 -182L100 -140Z', '#e6eaf1', { sh: 1.5, b: 0.6 }); paper(c, box(-46, -214, 92, 40), '#ccd4e0', { sh: 1, b: 0.6 }); paper(c, 'M-52 -214C-52 -262 -24 -284 0 -284C24 -284 52 -262 52 -214Z', '#b1bdd0', { sh: 1.5, b: 0.7, w: 2 }); paper(c, box(-5, -298, 10, 18), '#a5b1c4', { b: 0.5 }); for (let i = 0; i < 6; i++) paper(c, box(-80 + i * 30, -132, 9, 112), '#f1f4f8', { b: 0.4 }); }, f);
    // tường có cửa sổ vòm (khoét lỗ thật để thấy trời)
    A.add('bay', [-232, -640, 232, 8], (c) => {
      const hole = 'M-104 -150V-430C-104 -540 104 -540 104 -430V-150Z', o = 'M-230 -638V6H230V-638ZM-104 -150H104V-430C104 -540 -104 -540 -104 -430V-150Z'; void hole; paper(c, o, '#efe7d6', { b: 0.6, w: 2 });
      paper(c, 'M-122 -132V-430C-122 -562 122 -562 122 -430V-132H104V-430C104 -540 -104 -540 -104 -430V-132Z', '#fbf7ec', { sh: 3, b: 0.9, w: 2 }); paper(c, box(-134, -146, 268, 20), '#fbf7ec', { sh: 3, b: 0.9 }); paper(c, 'M-4 -146V-512H4V-146ZM-104 -262H104V-255H-104ZM-104 -372H104V-365H-104Z', '#fbf7ec', { sh: 1.5, b: 0.6 });
      paper(c, box(-230, -108, 460, 116), '#d9cdb4', { sh: 2, b: 0.8, w: 2 }); for (const x of [-214, -66, 82]) { paper(c, box(x, -92, 132, 78), '#e6dcc7', { b: 0.9, w: 2.4 }); } paper(c, box(-230, -118, 460, 14), '#f3ecdc', { sh: 2, b: 0.8 }); for (const x of [-190, 172]) { paper(c, box(x - 16, -620, 34, 506), '#f6f0e2', { sh: 2.5, b: 0.9, w: 2 }); paper(c, box(x - 22, -632, 46, 20), '#fbf7ec', { sh: 1.5, b: 0.8 }); }
    }, f);
    A.add('mid', [-420, -640, 420, 8], (c) => { paper(c, box(-418, -638, 836, 644), '#ebe2cf', { b: 0.6, w: 2 }); paper(c, box(-418, -108, 836, 116), '#d9cdb4', { sh: 2, b: 0.8, w: 2 }); for (let i = 0; i < 6; i++) paper(c, box(-408 + i * 138, -92, 126, 78), '#e6dcc7', { b: 0.9, w: 2.4 }); paper(c, box(-418, -118, 836, 14), '#f3ecdc', { sh: 2, b: 0.8 }); paper(c, box(-418, -604, 836, 22), '#f6f0e2', { sh: 2, b: 0.8 }); }, f * 0.7);
    A.add('board', [-376, -190, 376, 196], (c) => { paper(c, box(-372, -186, 744, 368, 4), '#8a6238', { b: 1, w: 3 }); paper(c, box(-356, -170, 712, 336, 2), '#2f4a42', { sh: 2, b: 0.5, w: 2 }); c.globalAlpha = 0.09; for (let i = 0; i < 26; i++) { c.save(); c.translate(-320 + rn(i) * 640, -140 + rn(i, 1) * 280); c.rotate(-0.3 + rn(i, 2) * 0.5); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 0, 70 + rn(i, 3) * 60, 12 + rn(i, 4) * 14, 0, 0, 7); c.fill(); c.restore(); } c.globalAlpha = 1; paper(c, box(-372, 174, 744, 16), '#a87a48', { sh: 3, b: 1 }); for (const [x, k] of [[-300, '#fff'], [-272, '#ffe27a'], [240, '#fff']]) paper(c, box(x, 168, 22, 7, 3), k, { sh: 1, b: 0.5 }); }, q);
    A.add('sponge', [-30, -18, 30, 18], (c) => { paper(c, box(-28, -15, 56, 16, 3), '#a87a48', { b: 0.9 }); paper(c, box(-27, 0, 54, 15, 3), '#e9e2d2', { b: 0.9 }); }, q);
    A.add('lampc', [-46, -30, 46, 34], (c) => { paper(c, 'M-42 14C-38 -16 -18 -26 0 -26C18 -26 38 -16 42 14Z', '#4f6a5e', { b: 1, w: 2.4 }); paper(c, 'M-34 14C-24 26 24 26 34 14Z', '#fff3c8', { b: 0.6 }); }, q);
    A.add('bust', [-50, -236, 50, 6], (c) => { paper(c, box(-34, -112, 68, 116), '#cfc6b2', { b: 1, w: 2.4 }); paper(c, box(-42, -124, 84, 16), '#e6dfce', { sh: 2, b: 0.9 }); paper(c, 'M-30 -124C-30 -150 -14 -156 -12 -166L12 -166C14 -156 30 -150 30 -124Z', '#f6f2e8', { sh: 2, b: 1 }); paper(c, 'M-20 -192C-22 -222 20 -226 21 -196L26 -186L20 -182C20 -166 8 -158 -4 -160C-16 -162 -20 -174 -20 -192Z', '#f6f2e8', { sh: 1.5, b: 1 }); paper(c, 'M-23 -190C-28 -222 6 -236 20 -214C8 -212 -4 -206 -8 -188C-14 -184 -20 -184 -23 -190Z', '#ddd6c6', { sh: 1, b: 0.8 }); }, q);
    A.add('desk', [-210, -84, 210, 6], (c) => { paper(c, box(-204, -66, 408, 70), '#a87447', { b: 1, w: 2.6 }); for (let i = 0; i < 4; i++) paper(c, box(-192 + i * 98, -54, 88, 46), '#bb8757', { b: 0.9, w: 2 }); paper(c, box(-210, -78, 420, 15), '#c99a68', { sh: 2.5, b: 1 }); for (let i = 0; i < 6; i++) paper(c, box(-180 + i * 66, -84, 30, 7), i % 2 ? '#fbf7ec' : '#9db3cc', { b: 0.5 }); }, q);
    this.addCrowd(A, q, [['#3f5a86', '#ecc8a4', '#4a3326'], ['#7a3f3a', '#e6b894', '#2f2a28'], ['#4d6a56', '#ecc8a4', '#8a6238'], ['#5b4c7e', '#dcae88', '#3a2a20']]);
  }
  back(G, g) {
    const T = this.tod, sc = this.sc, sk = [[0xb4d3e6, 0xf6f0da], [0xe08a62, 0xffe2ac], [0x1f2a58, 0x7080b8]][T]; this.sky(G, sk[0], sk[1]); this.layer(0.08); if (T === 2) for (let i = 0; i < 40; i++) G.circle(rn(i) * 1500, -560 + rn(i, 1) * 320, 1.4 + rn(i, 2) * 1.6, COL(0xfff6d8, 0.5 + 0.4 * Math.sin(this.t * 0.05 + i))); this.clouds(G, [[100, -430, 0.9, 0.16, 'cl0'], [1300, -380, 0.8, 0.14, 'cl1']], [0xffffff, 0xffdcbc, 0x7783ba][T]); this.layer(0.16); this.s('pan', 300, -96, { sa: 0.1 }); this.s('pan', 1150, -96, { sx: -1, sa: 0.1 });
    this.layer(0.34); for (const x of [-120, 330, 1110, 1560]) this.s('bay', x, 0, { sh: 0 }); this.s('mid', 720, 0, { sh: 0 }); if (T < 2) for (const x of [-120, 330, 1110, 1560]) G.quadGrad(x - 104, -160, x + 104, -160, x - 104 + 150, 10, COL(T ? 0xffc88a : 0xfff6d8, 0.3), COL(0xfff6d8, 0)); else for (const x of [-120, 330, 1110, 1560]) G.blobE(x, -300, 160, 240, COL(0x8fa8ff, 0.12), 1.4, true);
    // bảng phấn
    this.layer(0.46); const bx = 720, by = -330, jr = this.jolt > 0.6 ? Math.sin(this.t * 2.1) * this.jolt * 0.004 : 0; this.s('board', bx, by, { r: jr, sa: 0.24, bl: 7 }); this.chalk(G, bx, by); void sc;
    // đèn treo đung đưa
    this.layer(0.6); [250, 720, 1190].forEach((x, i) => { const a = this.sw[i], L = 150, X = x + Math.sin(a) * L, Y = -620 + Math.cos(a) * L; G.line(x, -760, X, Y - 24, 2.6, COL(this.c(0x3a3f44))); this.s('lampc', X, Y, { r: -a, z: 1.05 }); G.blobE(X, Y + 46, T === 2 ? 190 : 120, T === 2 ? 150 : 90, COL(0xffdf9a, T === 2 ? 0.55 : 0.3), 1.6, true); });
    // sinh viên hai bên
    this.layer(0.74); this.crowd(G, -40, 5, 84, -84, 0.92, 21); this.crowd(G, 1140, 5, 84, -84, 0.92, 33); this.s('desk', 120, -34, { z: 0.98 }); this.s('desk', 1320, -34, { z: 0.98 }); this.crowd(G, -80, 5, 92, -30, 1.02, 42); this.crowd(G, 1170, 5, 92, -30, 1.02, 55); this.s('desk', 60, 6, { z: 1.1 }); this.s('desk', 1380, 6, { z: 1.1 }); this.s('bust', 356, 0, { z: 1.08 }); this.s('bust', 1084, 0, { z: 1.08, sx: -1 }); void g; void PH;
  }
  // bốn chỗ trên bảng, mỗi chỗ tự viết, để đó, rồi lau
  chalk(G, bx, by) {
    const sc = this.sc, P = [[-176, -98], [178, -98], [-176, 40], [178, 40]]; this.slots.forEach((s, i) => { if (s.t < 0) return; const k = BD[s.k], sp = fsprite(sc.text, k, Math.round(38 * sc.ts), '#f3f7ef', null, 0); if (!sp) return; const z = Math.min(1, 318 / (sp.w / sp.px * 38)) * 38 / sp.px, x = bx + P[i][0], y = by + P[i][1], w = sp.w * z, W0 = 100, H0 = 330, E0 = 60; let a = 0, b = 1; if (s.t < W0) b = s.t / W0; else if (s.t > W0 + H0) a = (s.t - W0 - H0) / E0; G.spriteH(sp, x, y, z, z, a, b, COL(this.c(0xf6faf2), 0.93)); const X = x - w / 2; if (s.t < W0) { const cx = X + w * b, cy = y + Math.sin(s.t * 0.9) * sp.h * z * 0.32; G.line(cx, cy, cx + 13, cy + 17, 5, COL(0xffffff)); if (Math.random() < 0.25) this.bits.push({ x: cx, y: cy, vx: R(-0.3, 0.3), t: 0, life: 34 }); } else if (a > 0) { this.s('sponge', X + w * a, y + Math.sin(s.t * 0.7) * 16, { r: Math.sin(s.t * 0.7) * 0.2, sa: 0.2, z: 0.95 }); } }); for (const b of this.bits) G.circle(b.x + b.vx * b.t, b.y + b.t * 0.9, 1.6, COL(0xffffff, 0.7 * (1 - b.t / b.life)));
  }
  floor(G, g) {
    this.floorBase(G, g, { base: 0xc79a66, face: 0x6d4a2c, tile: (q, inn) => { const x = q * 60, C = [0xd6ab76, 0xc99a63, 0xdcb482, 0xbd8e58]; for (let r = 0; r < 4; r++) { const o = (r & 1 ? 30 : 0) + (r * 17) % 60 - 20; this.quad(G, x + o + 0.8, x + o + 59.2, r * 0.25 + 0.012, r * 0.25 + 0.238, C[(q * 3 + r * 5) & 3]); } this.seam(G, x, 0.9, 1, 1.4, 0x6d4a2c, inn ? 0.6 : 0.3); } });
    if (this.tod < 2) for (const x of [330, 1110]) { const X = this.sc.cam.x + (x - 720 - (this.sc.cam.x - 720) * 0.34) * 1.1, a = this.sc.fp(X - 40, 0), b = this.sc.fp(X + 100, 0); G.poly([a[0], a[1], b[0], b[1], b[0] + 70, 34, a[0] + 70, 34], COL(0xfff2c8, 0.2)); }
  }
  // tường 2, 1, 1/2, 1/4 ô: các dải mỏng dần như chuỗi hội tụ
  front(G, g) {
    if (!g.live) return; const sc = this.sc, W = [2, 1, 0.5, 0.25], LB = ['2', '1', '1/2', '1/4'], C = [0xcdb6e3, 0x70489b, 0xe3d4f0, 0x3d2360];
    for (const s of [0, 1]) { const w = (s ? g.wr : g.wl) / 20, d = s ? -1 : 1, X = (u) => (s ? 1440 - u : u); if (w > 0) { G.box(s ? 1440 - w : -900, -900, s ? 900 + w : 900 + w, 940, COL(SH, 0)); const e = X(w); G.poly([e, -900, e + 26 * d, -900, e + 26 * d, 34, e, 34], COL(SH, 0.16)); let u = w; for (let k = 3; k >= 0; k--) { const bw = W[k] * 60, st = this.stepOf(g, k); if (!st) continue; const u1 = u, u0 = u - bw; G.box(Math.min(X(u0), X(u1)), -900, bw, 934, COL(this.c(C[k]))); G.line(X(u1) - d, -900, X(u1) - d, 34, 2.4, COL(WH, 0.7)); const sz = [34, 30, 24, 17][k]; if (bw > 12) sc.math(LB[k], X((u0 + u1) / 2), -230, sz, { c: k & 1 ? '#ffffff' : '#3d2360', o: k & 1 ? '#22123a' : '#ffffff' }); u = u0; } if (u > -900) G.box(s ? X(u) : -900, -900, 900 + Math.max(0, u), 934, COL(this.c(0x8f6fb4))); }
      for (let k = 0; k < 4; k++) { const left = g.time - SV.wallAt[k] * 60; if (left > 0 && left < 200 && g.ph === PH.FIGHT) { const t = SV.wallTo[k] / 20, a = cl((200 - left) / 30) * (0.6 + 0.4 * Math.sin(this.t * 0.3)); for (let y = 34; y > -620; y -= 34) G.line(X(t), y, X(t), y - 18, 4, COL(0x70489b, a), 5, COL(0xb58ae0, 0.5 * a)); const A = X(w), B2 = X(t); sc.floorQuad(Math.min(A, B2), Math.max(A, B2), 0x70489b, 0.3 * a); sc.math('+' + LB[k], X((w + t) / 2), -150, 30, { a }); } } }
  }
  stepOf(g, k) { const w = Math.max(g.wl, g.wr); return w > (k ? SV.wallTo[k - 1] : 0); }
  tick(g, dt) {
    for (const s of this.slots) { s.t += dt; if (s.t > 540) { s.t = -20 - Math.random() * 120; s.k = (s.k + 3) % 8; } } for (let i = 0; i < 3; i++) { this.sv[i] += (-this.sw[i] * 0.011 - this.sv[i] * 0.018 + (Math.random() - 0.5) * 0.0006) * dt; this.sw[i] += this.sv[i] * dt; } void g;
  }
  hit(v, x) { super.hit(v, x); [250, 720, 1190].forEach((X, i) => { this.sv[i] += (X > x ? 1 : -1) * Math.min(0.03, v * 0.012); }); }
}
export { dot, box, lerp, ez, tint, shade, TAU };
