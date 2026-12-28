// Nền của các màn hình chọn: thước và compa tự dựng lần lượt hình của từng nhà toán học trên giấy kẻ ô.
import { C2, PAL } from '../gfx/c2d.js';
import { COL } from '../gfx/gl.js';
import { polyPts, cl, ez, hx, TAU } from '../gfx/fx.js';
const seg = (t, a, d) => ez.io(cl((t - a) / d));   // tiến độ của một nét bắt đầu lúc a, kéo dài d giây

const DRAW = [
  (g, t, c, l) => { // định lý Pythagoras: ba hình vuông trên ba cạnh
    const u = 46, A = [-60, 60], B = [A[0] + 4 * u, A[1]], C = [A[0], A[1] - 3 * u], ln = (p, q, k, w, col) => k > 0 && g.line(p[0], p[1], p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, w, col);
    ln(A, B, seg(t, 0, 0.6), 4, c); ln(A, C, seg(t, 0.4, 0.6), 4, c); ln(C, B, seg(t, 0.9, 0.7), 4, c); const sq = (P, Q, n, at) => { const dx = (Q[0] - P[0]) / n, dy = (Q[1] - P[1]) / n; for (let i = 0; i <= n; i++) { const k = seg(t, at + i * 0.1, 0.5), w = i === 0 || i === n ? 3 : 1.3; ln([P[0] + dx * i, P[1] + dy * i], [P[0] + dx * i + dy * n, P[1] + dy * i - dx * n], k, w, w > 2 ? c : l); ln([P[0] + dy * i, P[1] - dx * i], [P[0] + dy * i + dx * n, P[1] - dx * i + dy * n], k, w, w > 2 ? c : l); } };
    sq(B, A, 4, 1.7); sq(A, C, 3, 2.1); sq(C, B, 5, 2.6);
  },
  (g, t, c, l) => { // đường thẳng Euler
    const A = [-190, 120], B = [210, 120], C = [-60, -170], ln = (p, q, k, w, col, d) => k > 0 && g.line(p[0], p[1], p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, w, col, 0, 0, d); const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    ln(A, B, seg(t, 0, 0.6), 4, c); ln(B, C, seg(t, 0.4, 0.6), 4, c); ln(C, A, seg(t, 0.8, 0.6), 4, c); const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])), s = (p) => p[0] * p[0] + p[1] * p[1], O = [(s(A) * (B[1] - C[1]) + s(B) * (C[1] - A[1]) + s(C) * (A[1] - B[1])) / d, (s(A) * (C[0] - B[0]) + s(B) * (A[0] - C[0]) + s(C) * (B[0] - A[0])) / d], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], H = [3 * G[0] - 2 * O[0], 3 * G[1] - 2 * O[1]];
    const R = Math.hypot(A[0] - O[0], A[1] - O[1]), k = seg(t, 1.3, 1.3); if (k > 0) g.arc(O[0], O[1], R, 1.6, -1.2, TAU * k, l); for (const [p, q] of [[A, mid(B, C)], [B, mid(A, C)], [C, mid(A, B)]]) ln(p, q, seg(t, 2.2, 0.8), 1.4, l); ln(C, [C[0], A[1]], seg(t, 2.7, 0.7), 1.4, l, 12); ln(H, A, seg(t, 2.7, 0.7), 1.4, l, 12); const e = seg(t, 3.4, 0.8), X = [O[0] - (H[0] - O[0]) * 0.4, O[1] - (H[1] - O[1]) * 0.4], Y = [H[0] + (H[0] - O[0]) * 0.4, H[1] + (H[1] - O[1]) * 0.4]; ln(X, Y, e, 5, c); [O, G, H].forEach((p, i) => { const q = seg(t, 3.7 + i * 0.2, 0.3); if (q > 0) { g.circle(p[0], p[1], 10 * q, 0xffffffff); g.circle(p[0], p[1], 7 * q, c); } });
  },
  (g, t, c, l) => { // đa giác đều 17 cạnh
    const R = 190, k0 = seg(t, 0, 1.2); if (k0 > 0) g.arc(0, 0, R, 1.6, -Math.PI / 2, TAU * k0, l); const p = polyPts(0, 0, R, 17, -Math.PI / 2); for (let i = 0; i < 17; i++) { const j = (i + 1) % 17, k = seg(t, 1 + i * 0.11, 0.3); if (k > 0) { g.line(p[2 * i], p[2 * i + 1], p[2 * i] + (p[2 * j] - p[2 * i]) * k, p[2 * i + 1] + (p[2 * j + 1] - p[2 * i + 1]) * k, 4, c); g.circle(p[2 * i], p[2 * i + 1], 4.5, c); } const m = (i * 5) % 17, n = (m + 5) % 17, q = seg(t, 2.8 + i * 0.07, 0.3); if (q > 0) g.line(p[2 * m], p[2 * m + 1], p[2 * m] + (p[2 * n] - p[2 * m]) * q, p[2 * m + 1] + (p[2 * n + 1] - p[2 * m + 1]) * q, 1.2, l); }
  },
  (g, t, c, l) => { // tổng 1/2 + 1/4 + 1/8 + … lấp dần hình vuông
    let x = -180, y = -180, w = 360, H = 360; const k0 = seg(t, 0, 1); g.path([x, y, x + w, y, x + w, y + H, x, y + H], 4, c, k0, 0, 0, true); for (let i = 0; i < 9; i++) { const k = seg(t, 0.8 + i * 0.36, 0.36); if (k <= 0) break; if (i & 1) { const q = H / 2; g.box(x, y + H - q * k, w, q * k, i % 4 === 1 ? l : c); H = q; } else { const q = w / 2; g.box(x, y, q * k, H, i % 4 === 0 ? c : l); x += q; w = q; } }
  },
  (g, t, c, l) => { // năm chim, bốn chuồng
    for (let i = 0; i < 4; i++) { const k = seg(t, i * 0.25, 0.6), x = -190 + i * 97; g.path([x, 60, x + 88, 60, x + 88, 170, x, 170], 4, c, k, 0, 0, true); } const at = [0, 2, 1, 3, 2]; at.forEach((b, i) => { const q = cl((t - 1.4 - i * 0.55) / 0.7), up = at.slice(0, i).filter((v) => v === b).length; if (q <= 0) return; const e = 1 - Math.abs(Math.cos(q * 4.7)) * (1 - q), x = -146 + b * 97, y = -190 + (320 - up * 42) * e; g.circle(x, y, 19, c); g.tri(x + 14, y - 5, x + 30, y, x + 14, y + 5, c); g.circle(x + 6, y - 5, 3, 0xffffffff); g.poly([x - 6, y - 4, x - 34, y - 16 - 10 * Math.sin(t * 16) * (1 - q), x - 14, y + 9], l); }); const k = seg(t, 4.6, 0.4); if (k > 0) g.path([-190 + 194 - 6, 54, -190 + 194 + 94, 54, -190 + 194 + 94, 176, -190 + 194 - 6, 176], 6, l, k, 0, 0, true);
  },
  (g, t, c, l) => { // tia sáng dội gương đi đường ngắn nhất: lấy đối xứng của B qua gương rồi kẻ thẳng
    const A = [-190, -130], B = [170, -70], M = 90, B1 = [B[0], 2 * M - B[1]], ln = (p, q, k, w, col, d) => k > 0 && g.line(p[0], p[1], p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, w, col, 0, 0, d), u = (M - A[1]) / (B1[1] - A[1]), P = [A[0] + (B1[0] - A[0]) * u, M];
    ln([-250, M], [250, M], seg(t, 0, 0.8), 5, c); for (let i = 0; i < 20; i++) ln([-240 + i * 25, M + 4], [-252 + i * 25, M + 18], seg(t, 0.3 + i * 0.03, 0.2), 1.4, l); ln(B, B1, seg(t, 1.2, 0.7), 1.6, l, 12); ln(A, B1, seg(t, 2, 1), 2, l, 12);
    ln(A, P, seg(t, 3.2, 0.6), 5, c); ln(P, B, seg(t, 3.8, 0.6), 5, c); const k = seg(t, 4.5, 0.6), a = Math.atan2(M - A[1], P[0] - A[0]); if (k > 0) { g.arc(P[0], P[1], 46, 3, Math.PI, a * k, c); g.arc(P[0], P[1], 46, 3, 0, -a * k, c); ln(P, [P[0], P[1] - 150], k, 1.6, l, 12); }
    [[A, 0.6], [B, 0.8], [B1, 1.9], [P, 3]].forEach(([p, at]) => { const q = seg(t, at, 0.3); if (q > 0) { g.circle(p[0], p[1], 10 * q, 0xffffffff); g.circle(p[0], p[1], 7 * q, c); } });
  },
];
export class Sketch {
  constructor(cv) { this.cv = cv; this.g = new C2(cv.getContext('2d')); this.t = 0; this.i = Math.floor(Math.random() * DRAW.length); this.at = [0.34, 0.42, 1]; this.a = 0.5; this.only = -1; }
  resize(w, h, dpr) { this.w = w; this.h = h; this.d = Math.min(1.5, dpr); this.cv.width = Math.round(w * this.d); this.cv.height = Math.round(h * this.d); }
  show(ch) { if (this.only !== ch) { this.only = ch; if (ch >= 0) { this.i = ch; this.t = 0; } } }
  draw(dt) {
    this.t += dt; const L = 8.4; if (this.t > L) { this.t = 0; if (this.only < 0) this.i = (this.i + 1) % DRAW.length; } const c = this.g.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cv.width, this.cv.height); const al = this.a * cl((L - this.t) / 1), z = Math.min(this.h / 470, this.w / 900) * this.at[2] * this.d, P = PAL[this.i]; if (al <= 0) return;
    this.g.cam(z, this.w * this.at[0] * this.d, this.h * this.at[1] * this.d); DRAW[this.i](this.g, this.t, COL(hx(P.m), al), COL(hx(P.m), al * 0.55));
  }
}
