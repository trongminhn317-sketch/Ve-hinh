// Hiệu ứng tạm thời: giấy vụn bay, sao va chạm, nét dựng hình, chữ số bay lên.
import { NO } from '../core/state.js';
import { COL } from './gl.js';
// vật thể loại k mà người ow đang có trên sàn
export const own = (g, k, ow) => { for (let i = 0; i < NO; i++) if (g.o[i].k === k && g.o[i].ow === ow) return g.o[i]; return null; };
export const TAU = Math.PI * 2;
export const ez = { out: (t) => 1 - (1 - t) * (1 - t), out3: (t) => 1 - Math.pow(1 - t, 3), io: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2), back: (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2), in: (t) => t * t, el: (t) => (t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * TAU / 3) + 1) };
export const cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const R = (a, b) => a + Math.random() * (b - a);
const INK = 0x22252b;

// ----- hình nhọn dùng cho nét lực -----
// hình thoi hai đầu nhọn, bụng rộng w ở tỉ lệ m tính từ (x0, y0)
export function kite(g, x0, y0, x1, y1, w, c, m = 0.35, gc = 0) {
  const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2, mx = x0 + dx * m, my = y0 + dy * m;
  g.tri(x0, y0, x1, y1, mx + nx, my + ny, c, 5); g.tri(x0, y0, x1, y1, mx - nx, my - ny, c, 5); if (gc && g.q > 0) { g.tri(x0, y0, x1, y1, mx + nx * 2.2, my + ny * 2.2, gc, 0, true); g.tri(x0, y0, x1, y1, mx - nx * 2.2, my - ny * 2.2, gc, 0, true); }
}
// trăng khuyết: cung bán kính r từ góc a0 quét sw, dày nhất th ở gần đầu quét tới; ex, ey: ép dẹt; rot: xoay cả hình
export function crescent(g, x, y, r, a0, sw, th, c, o = {}, gc = 0) {
  const n = Math.max(5, Math.min(22, Math.ceil(Math.abs(sw) * 6.5))), b = o.b ?? 1.8, ex = o.ex ?? 1, ey = o.ey ?? 1, cr = Math.cos(o.rot || 0), sr = Math.sin(o.rot || 0); let ax = 0, ay = 0, bx = 0, by = 0;
  for (let i = 0; i <= n; i++) {
    const t = i / n, h = th * Math.pow(Math.sin(Math.PI * Math.pow(t, b)), 0.75) || 0, a = a0 + sw * t, ca = Math.cos(a), sa = Math.sin(a), R0 = r + h * 0.36, R1 = r - h * 0.64, u0 = ca * R0 * ex, v0 = sa * R0 * ey, u1 = ca * R1 * ex, v1 = sa * R1 * ey, cx = x + u0 * cr - v0 * sr, cy = y + u0 * sr + v0 * cr, dx = x + u1 * cr - v1 * sr, dy = y + u1 * sr + v1 * cr;
    if (i) { g.tri(ax, ay, bx, by, cx, cy, c, 1); g.tri(dx, dy, cx, cy, bx, by, c, 1); if (gc && g.q > 0) { g.tri(ax, ay, bx, by, cx, cy, gc, 0, true); g.tri(dx, dy, cx, cy, bx, by, gc, 0, true); } } ax = cx; ay = cy; bx = dx; by = dy;
  }
}

export class FX {
  constructor(sc) { this.sc = sc; this.L = []; this.P = []; this.T = new Map(); this.max = 150; this.w = 0; }
  clear() { this.L.length = 0; this.P.length = 0; this.T.clear(); }
  // draw(g, t khung đã qua, k = t / life); lớp 0: sau người, 1: trước người, 2: theo màn hình
  add(life, draw, layer = 1) { const e = { t: 0, life, draw, layer, on: true }; this.L.push(e); return e; }
  update(dt) {
    for (let i = this.L.length - 1; i >= 0; i--) { const e = this.L[i]; e.t += dt; if (e.t >= e.life || !e.on) this.L.splice(i, 1); }
    const P = this.P; for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; if (p.t >= p.life) { P[i] = P[P.length - 1]; P.pop(); continue; } p.vy += p.g * dt; const f = Math.pow(p.dr, dt); p.vx *= f; p.vy *= f; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.ph += p.vp * dt; if (p.fl && p.y > 6 && p.vy > 0) { p.y = 6; p.vy *= -p.bn; p.vx *= 0.6; p.vr *= 0.5; p.vp *= 0.3; } }
  }
  draw(layer) { const g = this.sc.g; for (const e of this.L) if (e.layer === layer && e.t >= 0) e.draw(g, e.t, Math.min(1, e.t / e.life)); if (layer === 1) this.scraps(g); }
  // kind 0 tam giác giấy, 1 mảnh chữ nhật, 2 chấm, 3 vệt sáng, 4 cụm bụi, 5 cục đá nảy, 6 vệt nhọn bay nhanh
  p(x, y, vx, vy, o = {}) { if (this.P.length >= this.max) { if (Math.random() < 0.5) return; this.P.shift(); } this.P.push({ x, y, vx, vy, t: 0, life: o.life || 40, s: o.s || 7, c: o.c ?? 0xffffff, k: o.k || 0, g: o.g ?? 0.32, dr: o.dr ?? 0.965, r: o.r ?? R(0, 6.28), vr: o.vr ?? R(-0.2, 0.2), ph: R(0, 6.28), vp: o.vp ?? R(0.1, 0.35), fl: o.fl ?? 1, gl: o.gl || 0, a: o.a ?? 1, w: o.w || 6, sd: (Math.random() * 97) | 0, bn: o.bn ?? 0.25 }); }
  scraps(g) {
    for (const p of this.P) {
      const k = p.t / p.life, a = p.a * (k > 0.65 ? (1 - k) / 0.35 : 1);
      if (p.k === 2) { g.circle(p.x, p.y, p.s * (1 - k * 0.6), COL(p.c, a), 0, p.gl, COL(p.c, a * 0.5)); continue; }
      if (p.k === 3) { const l = p.s * (1 - k); g.line(p.x, p.y, p.x - p.vx * l * 0.5, p.y - p.vy * l * 0.5, 2.4 * (1 - k) + 0.6, COL(p.c, a), p.gl, COL(p.c, a * 0.45)); continue; }
      if (p.k === 4) { const s = p.s * (0.5 + k * 1.1); g.circle(p.x + 2, p.y + 3, s, COL(0x12141c, a * 0.1)); g.circle(p.x, p.y, s, COL(p.c, a * (1 - k))); continue; }
      if (p.k === 5) { const n = 5, s = p.s, V = []; for (let i = 0; i < n; i++) { const q = p.r + i / n * TAU, h = s * (0.72 + 0.4 * (((i * 7 + p.sd) % 5) / 4)); V.push(p.x + Math.cos(q) * h, p.y - s * 0.4 + Math.sin(q) * h); } const D = V.map((v, i) => v + (i & 1 ? 3.5 : 2)); g.poly(D, COL(shade(p.c, 0.45), a)); g.poly(V, COL(p.c, a)); g.tri(V[0], V[1], V[2], V[3], p.x, p.y - s * 0.4, COL(tint(p.c, 0.35), a), 0); continue; }
      if (p.k === 6) { const v = Math.hypot(p.vx, p.vy) || 1, l = p.s * (2 + v * 0.9), ux = p.vx / v, uy = p.vy / v, w = p.w * (1 - k * 0.8); kite(g, p.x + ux * l * 0.3, p.y + uy * l * 0.3, p.x - ux * l, p.y - uy * l, w + 3, COL(0x1a1c26, a * 0.55), 0.25); kite(g, p.x + ux * l * 0.3, p.y + uy * l * 0.3, p.x - ux * l, p.y - uy * l, w, COL(p.c, a), 0.25, COL(p.c, a * 0.5)); continue; }
      const co = Math.cos(p.r), si = Math.sin(p.r), f = Math.cos(p.ph), s = p.s, c = COL(f > 0 ? p.c : shade(p.c, 0.72), a);
      const q = (u, v) => [p.x + co * u - si * v * f, p.y + si * u + co * v * f];
      if (p.k === 0) { const A = q(-s, -s * 0.6), B = q(s, -s * 0.4), C = q(0, s); g.tri(A[0] + 2, A[1] + 3, B[0] + 2, B[1] + 3, C[0] + 2, C[1] + 3, COL(0x12141c, a * 0.15)); g.tri(A[0], A[1], B[0], B[1], C[0], C[1], c); } else { const A = q(-s, -s * 0.45), B = q(s, -s * 0.45), C = q(s, s * 0.45), D = q(-s, s * 0.45); g.poly([A[0], A[1], B[0], B[1], C[0], C[1], D[0], D[1]], c); }
    }
  }
  burst(x, y, n, hexs, o = {}) { for (let i = 0; i < n; i++) { const a = o.a0 !== undefined ? o.a0 + R(-1, 1) * (o.sp ?? 0.8) : R(0, TAU), v = R(o.v0 ?? 2, o.v1 ?? 9); this.p(x + R(-8, 8), y + R(-8, 8), Math.cos(a) * v, Math.sin(a) * v - (o.up ?? 1.5), { c: hexs[(Math.random() * hexs.length) | 0], s: R(o.s0 ?? 4, o.s1 ?? 9), life: R(o.l0 ?? 26, o.l1 ?? 52), k: o.k ?? (Math.random() < 0.6 ? 0 : 1), g: o.g, gl: o.gl, dr: o.dr, fl: o.fl }); } }
  dust(x, dir, n, hex) { for (let i = 0; i < n; i++) this.p(x + R(-10, 10), R(-6, 4), dir * R(1, 4.5) + R(-0.8, 0.8), R(-1.6, -0.2), { k: 4, c: hex, s: R(7, 15), life: R(16, 30), g: -0.02, dr: 0.9, fl: 0, a: 0.75 }); }

  // ngôi sao giấy: gai dài ngắn xen kẽ, có viền mực
  star(x, y, r, hex, o = {}) {
    const n = o.n || 9, rot = R(0, 6), J = []; for (let i = 0; i < n * 2; i++) J.push(i & 1 ? R(0.34, 0.46) : (i % 4 === 0 ? R(1.02, 1.32) : R(0.66, 0.92)));
    const shape = (g, s, c, dx, dy) => { for (let i = 0; i < n * 2; i += 2) { const a = (q) => rot + (q / (n * 2)) * TAU, i0 = (i + n * 2 - 1) % (n * 2), i2 = i + 1; g.tri(x + dx, y + dy, x + dx + Math.cos(a(i - 1)) * J[i0] * s, y + dy + Math.sin(a(i - 1)) * J[i0] * s, x + dx + Math.cos(a(i)) * J[i] * s, y + dy + Math.sin(a(i)) * J[i] * s, c, 4); g.tri(x + dx, y + dy, x + dx + Math.cos(a(i)) * J[i] * s, y + dy + Math.sin(a(i)) * J[i] * s, x + dx + Math.cos(a(i2)) * J[i2] * s, y + dy + Math.sin(a(i2)) * J[i2] * s, c, 4); } };
    this.add(o.life || 13, (g, t, k) => {
      const s = r * (t < 3 ? 0.6 + t * 0.24 : 1.32 - (k - 0.2) * 0.6), a = k > 0.6 ? (1 - k) / 0.4 : 1;
      shape(g, s * 1.36, COL(0x12141c, 0.24 * a), 5, 7); shape(g, s * 1.38, COL(o.ink ?? 0x1d1f29, 0.95 * a), 0, 0); shape(g, s * 1.24, COL(hex, a), 0, 0); shape(g, s * 0.86, COL(o.in ?? 0xffffff, a), 0, 0); if (t < 5) { shape(g, s * 0.42, COL(o.core ?? 0xffe38a, a), 0, 0); g.blob(x, y, r * 3, COL(o.gl ?? hex, 0.65 * (1 - t / 5)), 1.5, true); }
    });
  }
  // tia toả ra: nhọn hai đầu
  rays(x, y, r0, r1, n, hex, life = 12, w = 5, a0 = 0, sp = TAU) { const A = []; for (let i = 0; i < n; i++) A.push([a0 + (sp === TAU ? i / n : (i + 0.5) / n - 0.5) * sp + R(-0.12, 0.12), R(0.7, 1.2), R(0.7, 1.5)]); this.add(life, (g, t, k) => { const e = ez.out3(k); for (const [a, l, q] of A) { const c = Math.cos(a), s = Math.sin(a), u = lerp(r0, r1 * l, e), v = lerp(r0, r1 * l, cl(e * 1.5 - 0.75)); kite(g, x + c * u, y + s * u, x + c * v, y + s * v, w * q * 1.9 * (1 - k * 0.8), COL(hex, 1 - k * 0.5), 0.3, COL(hex, 0.45 * (1 - k))); } }); }
  ring(x, y, r0, r1, hex, life = 16, w = 8, o = {}) { this.add(life, (g, t, k) => { const r = lerp(r0, r1, ez.out3(k)), W = w * (1 - k) + 0.6; if (o.flat) { g.oval(x, y, r, r * o.flat, 0, COL(hex, (1 - k) * (o.a ?? 1)), W); return; } g.circle(x, y, r, COL(hex, (1 - k) * (o.a ?? 1)), W, o.gl ?? 8, COL(hex, 0.4 * (1 - k))); }, o.layer ?? 1); }
  // số và chữ bay lên. tag: cùng một chỗ thì số mới hiện là số cũ bị đẩy lên rồi mờ đi, không đè nhau
  num(x, y, str, st, size, o = {}) {
    const vx = o.vx ?? R(-0.6, 0.6), rot = o.rot ?? R(-0.12, 0.12), top = (o.layer ?? 1) < 2;
    const e = this.add(o.life || 46, (g, t, k) => {
      const q = e.out ? cl((t - e.out) / 9) : 0; if (q >= 1) { e.on = false; return; } const pop = e.pop ?? 0, s = e.size * (t - pop < 4 ? 1.7 - (t - pop) * 0.175 : 1) * (k > 0.8 ? 1 - (k - 0.8) * 2 : 1) * (1 - 0.3 * q), a = (k > 0.75 ? (1 - k) * 4 : 1) * (1 - q), Y = e.y - 52 * ez.out3(k) * (o.up ?? 1) - 44 * ez.out(q);
      this.sc.txt(e.str, st, e.x + vx * t, top ? this.sc.top(Y, o.m) : Y, s, { rot, a });
    }, o.layer ?? 1); Object.assign(e, { x, y, str, size }); this.tag(o.tag, e); return e;
  }
  tag(k, e) { if (!k) return; const p = this.T.get(k); if (p && p !== e && !p.out) p.out = Math.max(0.01, p.t); this.T.set(k, e); }
  // đòn liên hoàn: cộng dồn vào một con số đang nảy, không rải ra thành nhiều số nhỏ
  sum(tag, x, y, v, st, size, o = {}) {
    const p = this.T.get(tag); if (p && p.v && p.on && !p.out && p.t < p.life) { p.v += v; p.str = String(p.v); p.size = Math.min(size * 1.9, p.size + 1.6); p.t = 0; return p; }
    const e = this.num(x, y, String(v), st, size, { rot: 0, vx: 0, up: 0.35, life: 30, ...o, tag }); e.v = v; return e;
  }
  // ---------- nét lực ----------
  // lưỡi chém trăng khuyết: đầu quét nhanh, đuôi đuổi theo rồi tan. at(): tâm chạy theo người
  slash(o) {
    const { r, a0, sw, w, P, life = 13, layer = 1 } = o, at = o.at || (() => [o.x, o.y]), op = { ex: o.ex, ey: o.ey, rot: o.rot, b: o.b };
    let S0 = 0; const e = this.add(life, (g, t, k) => {
      if (!S0) { S0 = 1; if (o.on && !o.on()) { e.on = false; return; } } // đòn đã bị ngắt trước khi vung ra thì thôi
      const [x, y] = at(), u = ez.out3(cl(k * 2.6)), v = ez.in(cl(k * 1.35 - 0.3)), A = a0 + sw * v, Z = sw * (u - v); if (Math.abs(Z) < 0.03) return; const W = w * (1 - k * k * 0.7), a = k > 0.72 ? (1 - k) / 0.28 : 1, q = r * (1 + k * 0.05);
      crescent(g, x + 4, y + 6, q, A, Z, W + 7, COL(0x12141c, 0.26 * a), op); crescent(g, x, y, q, A, Z, W + 6, COL(o.ink ?? 0x1d1f29, 0.9 * a), op); crescent(g, x, y, q, A, Z, W, COL(P.m, a), op, COL(P.m, 0.6 * a)); crescent(g, x, y, q + W * 0.08, A, Z, W * 0.62, COL(P.l, a), op); crescent(g, x, y, q + W * 0.16, A, Z, W * 0.3, COL(0xffffff, a), op);
      if (o.more) o.more(g, x, y, A + Z, q, W, a, k);
    }, layer); if (o.delay) e.t = -o.delay; return e;
  }
  // cú đâm: mũi nhọn phóng dài rồi co đuôi. x0: cách người bao xa, len: tầm, w: bề dày
  thrust(o) {
    const { d, x0, len, w, P, life = 12, layer = 1 } = o, J = []; for (let i = 0; i < 4; i++) J.push([R(-0.62, 0.62), R(0.3, 0.8), R(0, 0.3)]);
    let S0 = 0; const e = this.add(life, (g, t, k) => {
      if (!S0) { S0 = 1; if (o.on && !o.on()) { e.on = false; return; } }
      const [x, y] = o.at(), u = ez.out3(cl(k * 3 + 0.25)), v = ez.in(cl(k * 1.4 - 0.35)), a = k > 0.7 ? (1 - k) / 0.3 : 1, tx = x + (x0 + len * u + 12 * k) * d, bx = x + (x0 + len * v * 0.8) * d, W = w * (1 - k * 0.55);
      for (const [m, c, al, q] of [[1.12, 0x12141c, 0.24, 5], [1, 0x1d1f29, 0.92, 0], [0.8, P.m, 1, 0], [0.5, P.l, 1, 0], [0.22, 0xffffff, 1, 0]]) kite(g, tx + (m >= 1 ? 6 : 0) * d + q, y + q, bx - (m >= 1 ? 6 : 0) * d + q, y + q, W * m, COL(c, al * a), 0.24, c === P.m ? COL(P.m, 0.55 * a) : 0);
      for (const [h, l, q] of J) { const z = cl((k - q) * 1.9); if (z <= 0 || z >= 1) continue; const X1 = x + (x0 + len * (0.35 + 0.8 * z)) * d; kite(g, X1, y + h * w, X1 - len * l * (1 - z) * d, y + h * w, 8 * (1 - z), COL(0xffffff, 0.9 * (1 - z)), 0.25); }
      if (k < 0.6) { const q = k / 0.6; g.oval(tx - 8 * d, y, 9 + w * 0.3 * q, w * (0.34 + 0.5 * q), 0, COL(0x1d1f29, 0.6 * (1 - q)), 9 * (1 - q) + 3); g.oval(tx - 8 * d, y, 9 + w * 0.3 * q, w * (0.34 + 0.5 * q), 0, COL(0xffffff, 1 - q), 6 * (1 - q) + 1); }
    }, layer); if (o.delay) e.t = -o.delay; return e;
  }
  // va chạm: ang là hướng đòn (0 sang phải, âm là lên), pw độ mạnh 0..3
  hit(x, y, ang, pw, P, Q, o = {}) {
    const s = (o.s || 34) * (0.8 + pw * 0.42), n = 9 + Math.round(pw * 3), life = 11 + pw * 4, S = []; for (let i = 0; i < n; i++) { const a = (i + R(-0.32, 0.32)) / n * TAU, c = Math.cos(a); S.push([ang + a, (0.62 + 0.75 * Math.max(0, c) ** 1.4) * R(0.75, 1.3), R(0.2, 0.34)]); }
    this.add(life, (g, t, k) => {
      const z = t < 2 ? 0.62 + t * 0.32 : 1.26 - (k - 0.12) * 0.75, a = k > 0.55 ? (1 - k) / 0.45 : 1, ux = Math.cos(ang), uy = Math.sin(ang), X = x + ux * s * k * 0.7, Y = y + uy * s * k * 0.7;
      for (const [m, w, c, dx] of [[1.62, 1.5, COL(0x12141c, 0.28 * a), 5], [1.62, 1.42, COL(0x1d1f29, a), 0], [1.4, 1.1, COL(o.c ?? P.m, a), 0], [0.98, 0.95, COL(0xffffff, a), 0]]) for (const [q, l, h] of S) { const L = s * l * m * z * 1.55, cx = X + dx - Math.cos(q) * s * 0.18, cy = Y + dx * 1.3 - Math.sin(q) * s * 0.18; kite(g, cx, cy, cx + Math.cos(q) * L, cy + Math.sin(q) * L, s * h * w * 2.1 * (1 - k * 0.55), c, 0.24); }
      if (t < 6) { const f = 1 - t / 6; g.circle(X, Y, s * 0.62 * z, COL(o.core ?? 0xfff3b8, f)); g.blob(X, Y, s * 3.4, COL(o.c ?? P.m, 0.75 * f), 1.5, true); g.blob(X, Y, s * 1.7, COL(0xffffff, 0.8 * f), 1.4, true); }
      if (t < 9 && pw >= 0.8) { const f = 1 - t / 9, L = s * (3.2 + pw) * ez.out3(cl(t / 4 + 0.35)); for (const [q, m] of [[ang, 1], [ang + Math.PI / 2, 0.62]]) for (const d of [1, -1]) kite(g, X, Y, X + Math.cos(q) * L * m * d, Y + Math.sin(q) * L * m * d, s * 0.34 * f, COL(0xffffff, 0.95 * f), 0.12, COL(o.c ?? P.l, 0.7 * f)); }
    });
    // đĩa sóng vuông góc với hướng đòn
    if (pw >= 0.6) { const rr = s * (1.6 + pw * 0.55); this.add(13 + pw * 2, (g, t, k) => { const e = ez.out3(k), r = rr * (0.4 + e), X = x + Math.cos(ang) * s * 1.1 * e, Y = y + Math.sin(ang) * s * 1.1 * e, w = (7 + pw * 3) * (1 - k) + 0.5; g.oval(X, Y, r * 0.42, r, ang, COL(0x1d1f29, 0.5 * (1 - k)), w + 3); g.oval(X, Y, r * 0.42, r, ang, COL(0xffffff, 1 - k), w); }); }
    // vệt nhọn và giấy vụn văng theo hướng đòn
    const m = Math.round((3 + pw * 4) * (this.sc.opt.q > 0 ? 1 : 0.5)), C = [P.m, P.l, 0xffffff, Q ? Q.l : P.l]; for (let i = 0; i < m; i++) { const a = ang + R(-0.85, 0.85) + (i % 4 === 3 ? Math.PI : 0), v = R(9, 17 + pw * 6); this.p(x, y, Math.cos(a) * v, Math.sin(a) * v, { k: 6, c: C[i % 3], s: R(2.2, 3.6 + pw * 0.6), w: R(5, 8 + pw * 2), life: R(11, 18 + pw * 3), g: 0.12, dr: 0.87, fl: 0 }); }
    this.burst(x, y, Math.round(3 + pw * 4), C, { a0: ang, sp: 1.1, v0: 4, v1: 9 + pw * 4 });
  }
  // vạch tập trung kiểu truyện tranh, nằm sau lưng người
  focus(x, y, life = 10, o = {}) {
    const n = o.n || 30, A = []; for (let i = 0; i < n; i++) A.push([(i + R(-0.35, 0.35)) / n * TAU, R(0.85, 1.25), R(0.012, 0.045), i % 3]);
    this.add(life, (g, t, k) => { const r0 = (o.r || 210) * (1 + k * 0.5), al = (o.a ?? 0.85) * (1 - k) * cl(t / 1.5 + 0.5); for (const [a, m, w, q] of A) { const c = Math.cos(a), s = Math.sin(a), c1 = Math.cos(a - w), s1 = Math.sin(a - w), c2 = Math.cos(a + w), s2 = Math.sin(a + w); g.tri(x + c * r0 * m, y + s * r0 * m, x + c1 * 1500, y + s1 * 1500, x + c2 * 1500, y + s2 * 1500, COL(q === 0 ? (o.c ?? 0xffffff) : q === 1 ? 0xffffff : (o.d ?? 0x1d1f29), al)); } }, 0);
  }
  // sàn nứt: các nhánh gãy khúc tỏa ra, ép dẹt theo mặt sàn, ở lại một lúc rồi mờ
  crack(x, pw = 1, o = {}) {
    const n = Math.round(5 + pw * 2.5), B = []; for (let i = 0; i < n; i++) { const a0 = (i + R(-0.3, 0.3)) / n * TAU, L = (38 + pw * 42) * R(0.6, 1.25), pts = [[0, 0]]; let a = a0, r = 0; const m = 3 + (i & 1); for (let q = 1; q <= m; q++) { a += R(-0.5, 0.5); r = L * q / m; pts.push([Math.cos(a0 + (a - a0) * 0.6) * r, Math.sin(a0 + (a - a0) * 0.6) * r]); } B.push(pts); }
    const c = o.c ?? 0x2a2320, lim = (v) => Math.max(-20, Math.min(24, v)); this.add(o.life || 84, (g, t, k) => { const u = cl(t / 4), a = k > 0.55 ? (1 - k) / 0.45 : 1; g.oval(x, 9, (24 + pw * 16) * u, (7 + pw * 3) * u, 0, COL(c, 0.34 * a)); for (const p of B) for (let i = 1; i < p.length; i++) { const f = i / p.length; if (f > u + 0.05) break; const w = (6 + pw * 1.6) * (1 - f) + 1, x0 = x + p[i - 1][0], y0 = 9 + lim(p[i - 1][1] * 0.24), x1 = x + p[i][0], y1 = 9 + lim(p[i][1] * 0.24); g.line(x0, y0 + 2.4, x1, y1 + 2.4, w, COL(0xffffff, 0.3 * a)); g.line(x0, y0, x1, y1, w, COL(c, 0.85 * a), o.gl ? 5 : 0, COL(o.gl || 0, 0.6 * a * (1 - k))); } }, 0);
  }
  // đất đá bật lên
  rubble(x, n, hexs, pw = 1) { for (let i = 0; i < n; i++) this.p(x + R(-30, 30) * pw, R(-8, 2), R(-5, 5) * (0.6 + pw * 0.4), -R(5, 11) * (0.6 + pw * 0.35), { k: 5, c: hexs[(Math.random() * hexs.length) | 0], s: R(4, 7 + pw * 3), life: R(38, 64), g: 0.62, dr: 0.985, vr: R(-0.3, 0.3), bn: 0.42 }); }
  // khói bụi lớn bốc hai bên
  smoke(x, n, hex, pw = 1, dir = 0) { for (let i = 0; i < n; i++) { const d = dir || (i & 1 ? 1 : -1); this.p(x + R(-14, 14), R(-10, 6), d * R(2, 7) * pw, R(-3, -0.4) * pw, { k: 4, c: hex, s: R(11, 19) * (0.7 + pw * 0.3), life: R(20, 38), g: -0.03, dr: 0.89, fl: 0, a: 0.85 }); } }
  // cú dậm: nứt, đá, bụi, sóng tròn trên sàn
  slam(x, pw, P, dust = 0xe8dfc8, o = {}) { this.crack(x, pw, o); this.rubble(x, Math.round(4 + pw * 4), [shade(dust, 0.72), shade(dust, 0.88), P.d], pw); this.smoke(x, Math.round(6 + pw * 4), dust, pw); this.ring(x, 4, 24, 110 + pw * 70, 0xffffff, 18, 10 + pw * 3, { flat: 0.2, layer: 0 }); this.ring(x, 4, 14, 70 + pw * 50, P.m, 22, 12, { flat: 0.2, layer: 0 }); }
  // dồn lực: vệt nhọn hút vào một điểm
  gather(at, P, life = 12, n = 10, r = 130) { const A = []; for (let i = 0; i < n; i++) A.push([i / n * TAU + R(-0.2, 0.2), R(0.7, 1.2), R(0, 0.35)]); this.add(life, (g, t, k) => { const [x, y] = at(); for (const [a, m, d] of A) { const q = cl((k - d) / (1 - d)); if (q <= 0 || q >= 1) continue; const r0 = r * m * (1 - ez.in(q)), r1 = r0 + 34 * (1 - q) + 8, c = Math.cos(a), s = Math.sin(a); kite(g, x + c * r0, y + s * r0, x + c * r1, y + s * r1, 6, COL(a > 3 ? P.l : P.m, q), 0.3, COL(P.m, 0.5 * q)); } g.circle(x, y, 4 + 13 * ez.in(k), COL(0xffffff, 0.9 * k), 0, 12, COL(P.m, 0.8 * k)); }); }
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
