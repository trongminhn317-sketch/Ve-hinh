// Phần chung của mọi sàn đấu: lớp giấy có chiều sâu, giờ trong ngày đổi theo hiệp, sàn 24 ô có số, khán giả giấy.
import { COL } from '../gl.js';
import { ez, cl, lerp, R, shade, tint } from '../fx.js';
import { paper, dot, box } from '../paper.js';
export { COL, ez, cl, lerp, R, shade, tint, paper, dot, box };
export const TAU = Math.PI * 2, WH = 0xffffff, SH = 0x12141c;
export const mul = (a, b) => ((Math.round(((a >> 16) & 255) * ((b >> 16) & 255) / 255) << 16) | (Math.round(((a >> 8) & 255) * ((b >> 8) & 255) / 255) << 8) | Math.round((a & 255) * (b & 255) / 255));
export const hexs = (n) => '#' + n.toString(16).padStart(6, '0');
// số giả ngẫu nhiên cố định theo chỉ số, để cảnh lần nào cũng như nhau
export const rn = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

export class Base {
  constructor(sc) { this.sc = sc; this.t = 0; this.jolt = 0; this.jx = 720; this.cheer = 0; this.tod = 0; this.bits = []; this.dust = 0xe8dfc8; }
  reset() { this.jolt = 0; this.cheer = 0; this.bits.length = 0; }
  update(g, dt) { this.t += dt; this.jolt *= Math.pow(0.93, dt); this.cheer *= Math.pow(0.972, dt); this.tod = Math.max(0, g.round - 1) % 3; for (let i = this.bits.length - 1; i >= 0; i--) { const b = this.bits[i]; b.t += dt; if (b.t > b.life) this.bits.splice(i, 1); } this.tick && this.tick(g, dt); }
  hit(v, x) { this.jolt = Math.min(2.4, Math.max(this.jolt, v)); this.jx = x; if (v > 0.9) this.cheer = Math.min(1.6, this.cheer + v * 0.5); }
  // màu theo giờ trong ngày
  c(hex, k = 1) { const T = this.tints[this.tod]; return mul(hex, k === 1 ? T : tint(T, 1 - k)); }
  get tn() { return this.tints[this.tod]; }
  layer(p) { this.p = p; this.sc.world(p); }
  // mảnh giấy có bóng đổ lên lớp sau
  s(n, x, y, o = {}) {
    const G = this.sc.g, q = this.sc.sp[n]; if (!q) return; const sx = (o.sx ?? 1) * (o.z ?? 1), sy = (o.sy ?? 1) * (o.z ?? 1), r = o.r || 0, hw = Math.max(Math.abs(q.ox), Math.abs(q.ox + q.w)) * Math.abs(sx) + 30, X = x * G.cs + G.ox; if (X + hw * G.cs < 0 || X - hw * G.cs > G.vw) return;
    if (o.sh !== 0 && this.sc.opt.q > 0) G.shadow(q, x + (o.dx ?? 7), y + (o.dy ?? 9), r, sx, sy, COL(SH, (o.sa ?? 0.17) * (o.a ?? 1)), o.bl ?? 5); G.sprite(q, x, y, r, sx, sy, COL(o.tint ?? this.tn, o.a ?? 1), o.fl ? COL(o.fc ?? WH, o.fl) : 0);
  }
  sky(G, top, bot, h = 0.86) { G.screen(); G.grad(0, 0, G.vw, G.vh * h, COL(top), COL(bot)); G.box(0, G.vh * h - 1, G.vw, G.vh, COL(bot)); }
  // dải giấy lượn sóng (biển, sông, đồi)
  waves(G, y, amp, len, ph, c, h = 400, x0 = -500, x1 = 1940, st = 0) { const N = Math.max(8, Math.ceil((x1 - x0) / (len / 4))), w = (x1 - x0) / N; let px = x0, py = y + Math.sin((x0 / len) * TAU + ph) * amp; for (let i = 1; i <= N; i++) { const x = x0 + w * i, yy = y + Math.sin((x / len) * TAU + ph) * amp; G.poly([px, py, x, yy, x, y + h, px, y + h], c); if (st) G.line(px, py, x, yy, st, COL(WH, 0.55)); px = x; py = yy; } }
  // mây giấy
  clouds(G, list, tn = WH) { for (const [x, y, z, v, n] of list) { const X = ((x + this.t * v + 700) % 2900 + 2900) % 2900 - 700; this.s(n, X, y, { z, tint: tn, sa: 0.1, dx: 5, dy: 8 }); } }
  addClouds(A, res) { A.add('cl0', [-130, -70, 130, 32], (c) => paper(c, 'M-120 24C-140 -6 -104 -28 -78 -18C-76 -54 -28 -66 -8 -40C12 -66 62 -58 62 -22C92 -34 130 -8 116 24Z', '#ffffff', { b: 0.7, w: 2 }), res); A.add('cl1', [-95, -46, 95, 26], (c) => paper(c, 'M-86 18C-100 -8 -66 -24 -48 -14C-40 -42 4 -44 14 -18C36 -34 78 -18 80 18Z', '#ffffff', { b: 0.7, w: 2 }), res); }
  // khán giả giấy: đầu, thân, đổi màu áo
  addCrowd(A, res, cols, hat) { cols.forEach(([body, skin, hair], i) => A.add('pp' + i, [-22, -74, 22, 4], (c) => { paper(c, 'M-18 2C-20 -26 -14 -40 0 -41C14 -40 20 -26 18 2Z', body, { b: 0.8 }); paper(c, dot(0, -52, 11.5), skin, { sh: 1.5, b: 0.7 }); if (hat) hat(c, i, hair); else paper(c, 'M-12 -52A12 12.5 0 0 1 12 -52C8 -58 -4 -60 -12 -52Z', hair, { b: 0.6 }); }, res)); }
  crowd(G, x0, n, gap, y, z = 1, seed = 0, kinds = 4) { for (let i = 0; i < n; i++) { const r = rn(i, seed), x = x0 + i * gap + (r - 0.5) * gap * 0.35, up = Math.max(0, Math.sin(this.t * (0.28 + r * 0.12) + r * 9)) * 26 * Math.min(1, this.cheer) + Math.sin(this.t * 0.04 + r * 7) * 1.2; this.s('pp' + (Math.floor(r * 97) % kinds), x, y - up, { z: z * (0.92 + r * 0.16), r: Math.sin(this.t * 0.03 + r * 20) * 0.03 + Math.sin(this.t * 0.4 + r * 9) * 0.08 * Math.min(1, this.cheer), sx: r > 0.5 ? 1 : -1, sa: 0.13, dx: 4, dy: 5 }); } }

  // ----- sàn: hàng gạch, mép trước ghi số ô, tờ giấy kẻ ô bên dưới -----
  floorBase(G, g, o) {
    const sc = this.sc, x0 = -14, x1 = 38, gy = 34, k = this.c(WH); G.box(-900, -18, 3240, 54, COL(this.c(o.base))); for (let q = x0; q < x1; q++) { const inn = q >= 0 && q < 24; o.tile(q, inn); } void k;
    // mép sau và mép trước
    G.line(-900, -16, 2340, -16, 2.4, COL(this.c(shade(o.base, 0.7)), 0.6)); G.box(-900, gy, 3240, 32, COL(this.c(o.face))); G.box(-900, gy, 3240, 4, COL(WH, 0.45)); G.box(-900, gy + 29, 3240, 5, COL(SH, 0.25));
    // tờ giấy kẻ ô đặt dưới mô hình
    const py = gy + 33; G.box(-900, py, 3240, 260, COL(this.c(0xf3eee0))); G.box(-900, py, 3240, 12, COL(SH, 0.16)); G.box(-900, py, 3240, 26, COL(SH, 0.07)); const lc = COL(this.c(0x8fb0d6), 0.5); for (let x = -900; x < 2340; x += 30) G.line(x, py, x, py + 220, 1, lc); for (let y = py + 18; y < py + 220; y += 30) G.line(-900, y, 2340, y, 1, lc);
    // ngoài sàn tối đi
    for (const [a, b] of [[-900, 0], [1440, 2340]]) { const A = sc.fp(a, 0), B = sc.fp(b, 0), C = sc.fp(b, 1), D = sc.fp(a, 1); G.poly([A[0], A[1], B[0], B[1], C[0], C[1], D[0], D[1]], COL(SH, 0.22)); }
    // số ô: mờ, ô có người đứng thì sáng
    const c0 = Math.min(23, Math.floor(g.p[0].x / 1200)), c1 = Math.min(23, Math.floor(g.p[1].x / 1200)); for (let q = 0; q < 24; q++) { const p = sc.fp(q * 60 + 30, 1), a = sc.fp(q * 60, 1); G.line(a[0], gy + 2, a[0], gy + (q % 6 ? 12 : 22), q % 6 ? 1.6 : 2.6, COL(WH, 0.55)); const on = q === c0 ? 0 : q === c1 ? 1 : -1; if (on >= 0) { G.circle(p[0], gy + 17, 13, COL(sc.pal[on].m)); G.circle(p[0], gy + 17, 13, COL(WH, 0.9), 2); } sc.txt(String(q + 1), sc.st('m', 44, '#ffffff', '#22252b', 0, 'n'), p[0], gy + 17.5, on >= 0 ? 19 : 18, { a: on >= 0 ? 1 : 0.72 }); }
    const e = sc.fp(1440, 1); G.line(e[0], gy + 2, e[0], gy + 22, 2.6, COL(WH, 0.55));
  }
  quad(G, a, b, v0, v1, hex, al = 1) { const f = this.sc, A = f.fp(a, v0), B = f.fp(b, v0), C = f.fp(b, v1), D = f.fp(a, v1); G.poly([A[0], A[1], B[0], B[1], C[0], C[1], D[0], D[1]], COL(this.c(hex), al)); }
  triq(G, a, b, c, hex, al = 1) { const f = this.sc, A = f.fp(a[0], a[1]), B = f.fp(b[0], b[1]), C = f.fp(c[0], c[1]); G.tri(A[0], A[1], B[0], B[1], C[0], C[1], COL(this.c(hex), al)); }
  seam(G, x, v0, v1, w, hex, al) { const A = this.sc.fp(x, v0), B = this.sc.fp(x, v1); G.line(A[0], A[1], B[0], B[1], w, COL(this.c(hex), al)); }
}
