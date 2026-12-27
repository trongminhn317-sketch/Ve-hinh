// Hiệu ứng tạm thời: giấy vụn bay, sao va chạm, nét dựng hình, chữ số bay lên.
import { COL } from './gl.js';
export const TAU = Math.PI * 2;
export const ez = { out: (t) => 1 - (1 - t) * (1 - t), out3: (t) => 1 - Math.pow(1 - t, 3), io: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2), back: (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2), in: (t) => t * t, el: (t) => (t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * TAU / 3) + 1) };
export const cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const R = (a, b) => a + Math.random() * (b - a);
const INK = 0x22252b;

export class FX {
  constructor(sc) { this.sc = sc; this.L = []; this.P = []; this.max = 150; this.w = 0; }
  clear() { this.L.length = 0; this.P.length = 0; }
  // draw(g, t khung đã qua, k = t / life); lớp 0: sau người, 1: trước người, 2: theo màn hình
  add(life, draw, layer = 1) { const e = { t: 0, life, draw, layer, on: true }; this.L.push(e); return e; }
  update(dt) {
    for (let i = this.L.length - 1; i >= 0; i--) { const e = this.L[i]; e.t += dt; if (e.t >= e.life || !e.on) this.L.splice(i, 1); }
    const P = this.P; for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; if (p.t >= p.life) { P[i] = P[P.length - 1]; P.pop(); continue; } p.vy += p.g * dt; const f = Math.pow(p.dr, dt); p.vx *= f; p.vy *= f; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.ph += p.vp * dt; if (p.fl && p.y > 6 && p.vy > 0) { p.y = 6; p.vy *= -0.25; p.vx *= 0.6; p.vr *= 0.5; p.vp *= 0.3; } }
  }
  draw(layer) { const g = this.sc.g; for (const e of this.L) if (e.layer === layer && e.t >= 0) e.draw(g, e.t, Math.min(1, e.t / e.life)); if (layer === 1) this.scraps(g); }
  // kind 0 tam giác giấy, 1 mảnh chữ nhật, 2 chấm, 3 vệt sáng, 4 cụm bụi
  p(x, y, vx, vy, o = {}) { if (this.P.length >= this.max) { if (Math.random() < 0.5) return; this.P.shift(); } this.P.push({ x, y, vx, vy, t: 0, life: o.life || 40, s: o.s || 7, c: o.c ?? 0xffffff, k: o.k || 0, g: o.g ?? 0.32, dr: o.dr ?? 0.965, r: o.r ?? R(0, 6.28), vr: o.vr ?? R(-0.2, 0.2), ph: R(0, 6.28), vp: o.vp ?? R(0.1, 0.35), fl: o.fl ?? 1, gl: o.gl || 0, a: o.a ?? 1 }); }
  scraps(g) {
    for (const p of this.P) {
      const k = p.t / p.life, a = p.a * (k > 0.65 ? (1 - k) / 0.35 : 1);
      if (p.k === 2) { g.circle(p.x, p.y, p.s * (1 - k * 0.6), COL(p.c, a), 0, p.gl, COL(p.c, a * 0.5)); continue; }
      if (p.k === 3) { const l = p.s * (1 - k); g.line(p.x, p.y, p.x - p.vx * l * 0.5, p.y - p.vy * l * 0.5, 2.4 * (1 - k) + 0.6, COL(p.c, a), p.gl, COL(p.c, a * 0.45)); continue; }
      if (p.k === 4) { const s = p.s * (0.5 + k * 1.1); g.circle(p.x + 2, p.y + 3, s, COL(0x12141c, a * 0.1)); g.circle(p.x, p.y, s, COL(p.c, a * (1 - k))); continue; }
      const co = Math.cos(p.r), si = Math.sin(p.r), f = Math.cos(p.ph), s = p.s, c = COL(f > 0 ? p.c : shade(p.c, 0.72), a);
      const q = (u, v) => [p.x + co * u - si * v * f, p.y + si * u + co * v * f];
      if (p.k === 0) { const A = q(-s, -s * 0.6), B = q(s, -s * 0.4), C = q(0, s); g.tri(A[0] + 2, A[1] + 3, B[0] + 2, B[1] + 3, C[0] + 2, C[1] + 3, COL(0x12141c, a * 0.15)); g.tri(A[0], A[1], B[0], B[1], C[0], C[1], c); } else { const A = q(-s, -s * 0.45), B = q(s, -s * 0.45), C = q(s, s * 0.45), D = q(-s, s * 0.45); g.poly([A[0], A[1], B[0], B[1], C[0], C[1], D[0], D[1]], c); }
    }
  }
  burst(x, y, n, hexs, o = {}) { for (let i = 0; i < n; i++) { const a = o.a0 !== undefined ? o.a0 + R(-1, 1) * (o.sp ?? 0.8) : R(0, TAU), v = R(o.v0 ?? 2, o.v1 ?? 9); this.p(x + R(-8, 8), y + R(-8, 8), Math.cos(a) * v, Math.sin(a) * v - (o.up ?? 1.5), { c: hexs[(Math.random() * hexs.length) | 0], s: R(o.s0 ?? 4, o.s1 ?? 9), life: R(o.l0 ?? 26, o.l1 ?? 52), k: o.k ?? (Math.random() < 0.6 ? 0 : 1), g: o.g, gl: o.gl, dr: o.dr, fl: o.fl }); } }
  dust(x, dir, n, hex) { for (let i = 0; i < n; i++) this.p(x + R(-10, 10), R(-6, 4), dir * R(1, 4.5) + R(-0.8, 0.8), R(-1.6, -0.2), { k: 4, c: hex, s: R(7, 15), life: R(16, 30), g: -0.02, dr: 0.9, fl: 0, a: 0.75 }); }

  // ngôi sao giấy khi trúng đòn
  star(x, y, r, hex, o = {}) {
    const n = o.n || 9, rot = R(0, 6), J = []; for (let i = 0; i < n * 2; i++) J.push(i & 1 ? R(0.36, 0.5) : R(0.78, 1.15));
    const shape = (g, s, c, dx, dy, glow) => { for (let i = 0; i < n * 2; i += 2) { const a = (q) => rot + (q / (n * 2)) * TAU, i0 = (i + n * 2 - 1) % (n * 2), i2 = i + 1; g.tri(x + dx, y + dy, x + dx + Math.cos(a(i - 1)) * J[i0] * s, y + dy + Math.sin(a(i - 1)) * J[i0] * s, x + dx + Math.cos(a(i)) * J[i] * s * 1.0, y + dy + Math.sin(a(i)) * J[i] * s, c, 4, glow); g.tri(x + dx, y + dy, x + dx + Math.cos(a(i)) * J[i] * s, y + dy + Math.sin(a(i)) * J[i] * s, x + dx + Math.cos(a(i2)) * J[i2] * s, y + dy + Math.sin(a(i2)) * J[i2] * s, c, 4, glow); } };
    this.add(o.life || 13, (g, t, k) => {
      const s = r * (t < 3 ? 0.55 + t * 0.2 : 1.15 - (k - 0.2) * 0.5), a = k > 0.6 ? (1 - k) / 0.4 : 1;
      shape(g, s * 1.28, COL(0x12141c, 0.22 * a), 4, 6); shape(g, s * 1.28, COL(hex, a), 0, 0); shape(g, s * 0.88, COL(o.in ?? 0xffffff, a), 0, 0); if (t < 5) { shape(g, s * 0.4, COL(o.core ?? 0xffe38a, a), 0, 0); g.blob(x, y, r * 2.6, COL(o.gl ?? hex, 0.5 * (1 - t / 5)), 1.6, true); }
    });
  }
  // tia toả ra
  rays(x, y, r0, r1, n, hex, life = 12, w = 5, a0 = 0, sp = TAU) { const A = []; for (let i = 0; i < n; i++) A.push([a0 + (sp === TAU ? i / n : (i + 0.5) / n - 0.5) * sp + R(-0.12, 0.12), R(0.7, 1.2), R(0.6, 1.3)]); this.add(life, (g, t, k) => { const e = ez.out3(k); for (const [a, l, q] of A) { const c = Math.cos(a), s = Math.sin(a), u = lerp(r0, r1 * l, e), v = lerp(r0, r1 * l, cl(e * 1.5 - 0.6)); g.line(x + c * v, y + s * v, x + c * u, y + s * u, w * q * (1 - k) + 0.5, COL(hex, 1 - k * 0.4), 5, COL(hex, 0.35 * (1 - k))); } }); }
  ring(x, y, r0, r1, hex, life = 16, w = 8, o = {}) { this.add(life, (g, t, k) => { const r = lerp(r0, r1, ez.out3(k)), W = w * (1 - k) + 0.6; if (o.flat) { g.oval(x, y, r, r * o.flat, 0, COL(hex, (1 - k) * (o.a ?? 1)), W); return; } g.circle(x, y, r, COL(hex, (1 - k) * (o.a ?? 1)), W, o.gl ?? 8, COL(hex, 0.4 * (1 - k))); }, o.layer ?? 1); }
  num(x, y, str, st, size, o = {}) { const vx = o.vx ?? R(-0.6, 0.6), rot = o.rot ?? R(-0.12, 0.12); return this.add(o.life || 46, (g, t, k) => { const s = size * (t < 4 ? 1.7 - t * 0.175 : 1) * (k > 0.8 ? 1 - (k - 0.8) * 2 : 1), a = k > 0.75 ? (1 - k) * 4 : 1; const Y = y - 52 * ez.out3(k) * (o.up ?? 1); this.sc.txt(str, st, x + vx * t, (o.layer ?? 1) < 2 ? this.sc.top(Y, o.m) : Y, s, { rot, a }); }, o.layer ?? 1); }
  // sóng méo màn hình
  shock(x, y, r1, s, life = 22) { if (this.sc.g.q < 1) return; const i = this.w = (this.w + 1) & 3; this.add(life, (g, t, k) => { this.sc.useWave = 1; g.wave(i, x, y, r1 * ez.out(k), s * 0.62 * (1 - k)); if (k >= 0.99) g.waves[i * 4 + 3] = 0; }); }
}
export function shade(n, k) { const f = (s) => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * k))); return (f(16) << 16) | (f(8) << 8) | f(0); }
export function tint(n, t, to = 0xffffff) { const f = (s) => Math.round(((n >> s) & 255) * (1 - t) + ((to >> s) & 255) * t); return (f(16) << 16) | (f(8) << 8) | f(0); }
export const hx = (s) => (typeof s === 'string' ? parseInt(s.slice(1), 16) : s);

// ----- nét dựng hình bằng giấy: bóng, viền sáng, lõi màu -----
export function strip(g, x0, y0, x1, y1, w, hex, a = 1, glow = 0, casing = 0xffffff) { g.line(x0 + 3, y0 + 4, x1 + 3, y1 + 4, w + 2, COL(0x12141c, 0.2 * a)); if (casing !== null) g.line(x0, y0, x1, y1, w + 3.4, COL(casing, 0.92 * a)); g.line(x0, y0, x1, y1, w, COL(hex, a), glow, COL(hex, 0.5 * a)); }
export function dash(g, x0, y0, x1, y1, w, hex, a = 1, ph = 0, P = 15) { g.line(x0, y0, x1, y1, w + 2.6, COL(0xffffff, 0.7 * a), 0, 0, P, ph + 1.3, 0.62); g.line(x0, y0, x1, y1, w, COL(hex, a), 0, 0, P, ph, 0.56); }
export function hoop(g, x, y, r, w, hex, a = 1, glow = 0, casing = 0xffffff) { g.circle(x + 3, y + 4, r + 1, COL(0x12141c, 0.18 * a), w + 2); if (casing !== null) g.circle(x, y, r + 1.7, COL(casing, 0.92 * a), w + 3.4); g.circle(x, y, r, COL(hex, a), w, glow, COL(hex, 0.5 * a)); }
export function node(g, x, y, r, hex, a = 1) { g.circle(x + 2, y + 3, r + 1.5, COL(0x12141c, 0.22 * a)); g.circle(x, y, r + 2, COL(0xffffff, a)); g.circle(x, y, r, COL(hex, a)); }
// viền sọc đen trắng nhấp nháy: chỉ dành cho thứ KHÔNG CHẶN ĐƯỢC
export function danger(g, pts, t, w = 7, closed = true) { const n = pts.length / 2; g.path(pts, w + 3, COL(INK, 1), 1, 0, 0, closed); g.path(pts, w, COL(0xffffff, 1), 1, 6, COL(0xffffff, 0.35 + 0.25 * Math.sin(t * 0.6)), closed); g.path(pts, w, COL(INK, 1), 1, 0, 0, closed, 26, t * 1.5); void n; }
export function dangerRing(g, x, y, r, t, w = 7) { g.circle(x, y, r + 1.5, COL(INK, 1), w + 3); g.circle(x, y, r, COL(0xffffff, 1), w, 6, COL(0xffffff, 0.4)); g.arc(x, y, r, w, 0, 6.2832, COL(INK, 1), 0, 0, Math.max(6, Math.round(r / 8)), t * 0.04); }
export function polyPts(x, y, r, n, rot) { const p = []; for (let i = 0; i < n; i++) { const a = rot + (i / n) * TAU; p.push(x + Math.cos(a) * r, y + Math.sin(a) * r); } return p; }
