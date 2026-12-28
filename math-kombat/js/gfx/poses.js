// Tư thế của từng nhân vật theo trạng thái và khung hình của luật đấu.
// Tay: đích của bàn tay so với vai (x tới trước, y xuống dưới). Chân: đích của bàn chân so với chỗ đứng (y âm là nhấc lên).
import { S, M, B, K, CELL } from '../core/const.js';
import { CH, UNI } from '../core/data.js';

// hx hy: hông lệch; ta: nghiêng thân; hd: nghiêng đầu; f/b: tay trước, tay sau; f1 f2, g1 g2: chân trước, chân sau; a1 a2: góc bàn chân
// pa: góc đồ cầm tay; px: độ kéo dài đồ; rr: xoay cả người quanh hông; sx sy: co giãn; ex: nét mặt; cl: áo choàng/tủ; rate: tốc độ hòa vào tư thế này
const Z = { hx: 0, hy: 0, ta: 0, hd: 0, fx: 40, fy: 20, bx: 30, by: 20, f1: 24, f2: 0, g1: -28, g2: 0, a1: 0, a2: 0, pa: 0, px: 0, rr: 0, sx: 1, sy: 1, cl: 0, ex: 0, rate: 0.3 };
export const KEYS = ['hx', 'hy', 'ta', 'hd', 'fx', 'fy', 'bx', 'by', 'f1', 'f2', 'g1', 'g2', 'a1', 'a2', 'pa', 'px', 'rr', 'sx', 'sy', 'cl'];
const ST = [
  { ...Z, hy: 9, ta: 0.2, hd: -0.12, fx: 42, fy: 30, bx: 50, by: -14, f1: 32, g1: -44, pa: 0.08, a2: 0.12 },
  { ...Z, hy: 2, ta: 0.05, hd: 0, fx: 60, fy: -2, bx: -20, by: 60, f1: 28, g1: -32, pa: 0.62 },
  { ...Z, hy: 0, ta: 0.02, hd: 0.02, fx: 62, fy: -10, bx: -12, by: 74, f1: 20, g1: -20, pa: -0.42, px: 10 },
  { ...Z, hy: 12, ta: 0.1, hd: 0.02, fx: 50, fy: -2, bx: 54, by: -14, f1: 34, g1: -40 },
  { ...Z, hy: 3, ta: 0.05, hd: 0, fx: 56, fy: 40, bx: 32, by: -52, f1: 26, g1: -34 },
  { ...Z, hy: 5, ta: 0.07, hd: 0, fx: 40, fy: 34, bx: 40, by: -38, f1: 27, g1: -36, pa: -0.34, px: 0.5 },   // px của Fermat: góc bút lông ở tay sau
];
export const STANCE = ST;
const D = (c, o) => ({ ...ST[c], ...o });

// Đòn thường: w lấy đà, h trúng, r thu (nếu có)
const N = [
  { // Pythagoras
    W: [[{ fx: 6, fy: 14, ta: 0.02, hx: -4, pa: -0.1 }, { fx: 84, fy: -4, ta: 0.42, hx: 12, pa: 0, f1: 44, bx: -20, by: 30 }], [{ bx: -14, by: 6, ta: 0.05, fx: 24 }, { bx: 88, by: -2, ta: 0.5, hx: 16, fx: -12, fy: 30, f1: 46 }]],
    E: [{ fx: -26, fy: -46, pa: -2.2, ta: -0.2, hx: -8, bx: 46, by: 6 }, { fx: 82, fy: 30, pa: 0.5, ta: 0.62, hx: 22, f1: 62, g1: -56, bx: -40, by: -10 }],
    D: [{ hy: 32, ta: 0.6, fx: 18, fy: 62, pa: 0.6, bx: -30, by: 20 }, { fx: 34, fy: -78, pa: -1.35, ta: -0.12, hy: -8, hx: 10, f1: 30, g1: -24, a2: 0.6, bx: -40, by: 30 }],
    JW: [{ fx: 10, fy: 0, pa: 0, f1: 20, f2: -30, g1: -20, g2: -34 }, { fx: 72, fy: 40, pa: 0.6, ta: 0.4, f1: 26, f2: -34, g1: -34, g2: -26 }],
    JE: [{ fx: -20, fy: -60, pa: -2, ta: -0.3, f1: 20, f2: -34, g1: -30, g2: -34 }, { fx: 62, fy: 66, pa: 1.0, ta: 0.7, rr: 0.25, f1: 10, f2: -30, g1: -52, g2: -30, bx: -40, by: -30 }],
  },
  { // Euler
    W: [[{ fx: 22, fy: 6, pa: 1.3, ta: -0.04 }, { fx: 86, fy: 0, pa: 1.57, ta: 0.26, hx: 10, f1: 40 }], [{ fx: 40, fy: 50, pa: 2.4, ta: 0.1 }, { fx: 76, fy: -36, pa: 0.8, ta: 0.12, hx: 12, f1: 42, bx: -46, by: 30 }]],
    E: [{ fx: -14, fy: -66, pa: -1.2, ta: -0.26, hx: -8 }, { fx: 82, fy: 34, pa: 2.15, ta: 0.5, hx: 20, f1: 58, g1: -46, bx: -50, by: -20 }],
    D: [{ hy: 28, ta: 0.4, fx: 30, fy: 50, pa: 2.4, cl: -0.3 }, { fx: 22, fy: -80, pa: 0.1, bx: -30, by: -74, ta: -0.06, hy: -8, cl: 0.55, f1: 18, g1: -18 }],
    JW: [{ fx: 20, fy: -10, pa: 1.2, f1: 22, f2: -34, g1: -16, g2: -40 }, { fx: 64, fy: 48, pa: 2.4, ta: 0.35, f1: 26, f2: -32, g1: -26, g2: -40 }],
    JE: [{ fx: 0, fy: -70, pa: -0.6, ta: -0.2, f1: 10, f2: -40, g1: -20, g2: -40 }, { ta: -0.5, rr: 0.15, f1: 74, f2: -46, a1: -0.3, g1: -16, g2: -56, fx: -30, fy: -40, pa: -0.6, bx: -50, by: -20, cl: 0.25 }],
  },
  { // Gauss
    W: [[{ fx: 30, fy: 4, pa: -0.1, ta: -0.05 }, { fx: 80, fy: 2, pa: 0.02, px: 4, ta: 0.24, hx: 10, f1: 34 }], [{ fx: 20, fy: -40, pa: -1.2 }, { fx: 74, fy: 24, pa: 0.5, px: 6, ta: 0.3, hx: 12, f1: 36 }]],
    E: [{ fx: 6, fy: -2, pa: 0, px: 0, ta: -0.16, hx: -10 }, { fx: 92, fy: 0, pa: 0.02, px: 144, ta: 0.3, hx: 16, f1: 48, g1: -40, bx: -50, by: 40 }],
    D: [{ hy: 24, ta: 0.3, fx: 52, fy: 56, pa: 0.9, px: 20 }, { fx: 46, fy: -76, pa: -0.95, px: 96, ta: -0.16, hy: -4, bx: -40, by: 40 }],
    JW: [{ fx: 30, fy: 0, pa: 0.2, f1: 16, f2: -40, g1: -10, g2: -46 }, { fx: 66, fy: 40, pa: 0.8, px: 10, ta: 0.3, f1: 20, f2: -36, g1: -24, g2: -44 }],
    JE: [{ fx: -10, fy: -76, pa: -2.2, px: 10, ta: -0.2, f1: 12, f2: -44, g1: -14, g2: -48 }, { fx: 66, fy: 52, pa: 0.95, px: 64, ta: 0.45, f1: 14, f2: -36, g1: -40, g2: -40 }],
  },
  { // Cauchy
    W: [[{ bx: 24, by: 0, ta: 0, fx: 44 }, { bx: 94, by: -6, ta: 0.24, hx: 12, fx: 30, fy: 2, f1: 44 }], [{ fx: 14, fy: 4, ta: -0.02 }, { fx: 92, fy: -8, ta: 0.42, hx: 18, bx: 24, by: 6, f1: 48 }]],
    E: [{ fx: -34, fy: 12, ta: -0.34, hx: -14, bx: 60, by: -10 }, { fx: 100, fy: -2, ta: 0.58, hx: 32, f1: 72, g1: -50, bx: 0, by: 20, sx: 1.05 }],
    D: [{ hy: 40, ta: 0.55, fx: 18, fy: 58, bx: 40, by: 0 }, { fx: 40, fy: -84, ta: -0.2, hy: -10, hx: 12, bx: 10, by: 30, f1: 30, g1: -26, a2: 0.6 }],
    JW: [{ fx: 20, fy: 0, f1: 30, f2: -36, g1: -16, g2: -44 }, { fx: 62, fy: 44, ta: 0.45, f1: 30, f2: -34, g1: -30, g2: -40 }],
    JE: [{ fx: -10, fy: -84, bx: -16, by: -84, ta: -0.4, f1: 26, f2: -40, g1: -20, g2: -44 }, { fx: 60, fy: 70, bx: 52, by: 72, ta: 0.75, f1: 14, f2: -32, g1: -44, g2: -34 }],
  },
  { // Dirichlet
    W: [[{ fx: 20, fy: 10, ta: -0.02 }, { fx: 86, fy: 0, ta: 0.26, hx: 10, f1: 42 }], [{ bx: 0, by: -30, ta: 0 }, { bx: 88, by: -8, ta: 0.36, hx: 14, fx: 10, fy: 40, f1: 44 }]],
    E: [{ fx: 0, fy: 20, ta: -0.2, hx: -8, cl: -0.1, px: 0 }, { fx: 74, fy: 22, ta: 0.34, hx: 10, f1: 50, cl: 0.3, px: 96, bx: -10, by: 30 }],
    D: [{ hy: 30, ta: 0.4, fx: 30, fy: 60, px: 0 }, { hy: 40, ta: 0.62, fx: 66, fy: 72, f1: 50, g1: -46, cl: 0.7, px: 112, bx: -30, by: -30 }],
    JW: [{ fx: 20, fy: 0, f1: 22, f2: -34, g1: -14, g2: -42 }, { fx: 68, fy: 42, ta: 0.35, f1: 24, f2: -32, g1: -28, g2: -40 }],
    JE: [{ ta: -0.3, fx: 10, fy: -60, bx: 0, by: -70, f1: 20, f2: -40, g1: -16, g2: -44 }, { rr: 0.7, ta: 0.5, fx: 50, fy: 60, bx: 40, by: 50, f1: -6, f2: -36, g1: -46, g2: -50, cl: 0.9 }],
  },
  { // Fermat
    W: [[{ bx: -14, by: -26, px: -1.3, ta: -0.08, hx: -6 }, { bx: 96, by: -6, px: -1.5, ta: 0.42, hx: 16, fx: 12, fy: 40, pa: 0.4, f1: 50 }], [{ bx: 24, by: -56, px: -0.5, ta: 0.02 }, { bx: 82, by: 6, px: 1.55, ta: 0.36, hx: 16, fx: 8, fy: 38, pa: 0.3, f1: 50 }]],
    E: [{ fx: -26, fy: -50, pa: -2.3, ta: -0.28, hx: -12, bx: 44, by: -14, px: 0.4 }, { fx: 80, fy: 28, pa: 0.36, ta: 0.56, hx: 22, f1: 64, g1: -54, bx: -52, by: -22, px: 1.1 }],
    D: [{ hy: 34, ta: 0.56, fx: 22, fy: 62, pa: 0.8, bx: -34, by: 10, px: 0.9 }, { fx: 38, fy: -78, pa: -1.15, ta: -0.16, hy: -8, hx: 10, f1: 30, g1: -24, a2: 0.6, bx: -50, by: 30, px: 1.6 }],
    JW: [{ bx: 0, by: -30, px: -1.1, f1: 20, f2: -34, g1: -18, g2: -40 }, { bx: 72, by: 46, px: -0.9, ta: 0.42, f1: 26, f2: -32, g1: -32, g2: -36, fx: 10, fy: 30 }],
    JE: [{ fx: -10, fy: -76, pa: -1.9, bx: 6, by: -70, px: 0.2, ta: -0.3, f1: 18, f2: -42, g1: -18, g2: -46 }, { fx: 58, fy: 64, pa: 0.95, ta: 0.72, rr: 0.15, f1: 12, f2: -34, g1: -46, g2: -38, bx: -48, by: -38, px: 1.4 }],
  },
];

const lerp = (a, b, t) => a + (b - a) * t, cl01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const mixP = (a, b, t) => { const o = { ...b }; for (const k of KEYS) o[k] = lerp(a[k], b[k], t); return o; };
function strike(c, f, n, pair) { // f khung, n số liệu đòn
  const w = D(c, pair[0]), h = D(c, pair[1]);
  if (f < n.s * 0.62) return { ...w, rate: 0.45, ex: 1 };
  if (f <= n.s + n.a + n.r * 0.34) return { ...h, rate: 0.8, ex: 1 };
  return { ...ST[c], rate: 0.24 };
}
const wob = (t, s, a) => Math.sin(t * s) * a;

// ----- chiêu riêng: trả về tư thế theo khung -----
const SP = [
  { // PYTHAGORAS
    1(p, f, d) {
      const c = d.s1;
      if (p.mph === 0) {
        if (f <= c.s) return D(0, { hy: 30, ta: 0.55, hx: -14, fx: -10, fy: 30, pa: 0.2, bx: 40, by: 10, ex: 1, rate: 0.5 });
        if (p.mvv) return D(0, { rr: -0.2, ta: 0.42, fx: 66, fy: -62, pa: -0.93, bx: -50, by: 34, f1: -8, f2: 4, g1: -52, g2: 16, a1: 0.7, a2: 0.9, ex: 1, rate: 0.8 });
        if (f - c.s <= 9) return D(0, { hy: 24, ta: 0.86, hx: 10, fx: 78, fy: 0, pa: 0, bx: -46, by: 10, f1: 58, g1: -76, g2: -4, a2: 0.7, ex: 1, rate: 0.8 });
        return D(0, { ta: 0.05, fx: 24, fy: -80, pa: -1.57, bx: -34, by: 46, f1: 14, f2: -16, g1: -14, g2: 10, a1: 0.5, a2: 0.9, ex: 1, rate: 0.7, sy: 1.05 });
      }
      if (p.mph === 1) return D(0, { ta: 0.12, fx: 40, fy: -44, pa: -0.7, bx: -40, by: -40, f1: 24, f2: -18, g1: -24, g2: -30, rate: 0.2 });
      return D(0, { hy: 30, ta: 0.5, fx: 34, fy: 52, bx: 10, by: 46, rate: 0.5 });
    },
    2(p, f, d) { const s = d.s2.s; if (f < s - 3) return D(0, { ta: -0.05, fx: 44, fy: -6, pa: -0.6, bx: 20, by: -40, rate: 0.35 }); return D(0, { ta: 0.16, fx: 56, fy: -14, pa: -0.3, bx: 74, by: 8 + (f - s) * 1.6, hx: 6, ex: 1, rate: 0.7 }); },
    3(p, f) {
      if (p.mph === 0) return D(0, { ta: -0.12, hy: 14, fx: 46, fy: -26, pa: -0.79, bx: 34, by: -20, ex: 1, rate: 0.5 });
      if (p.mph === 2) return ST[0]; if (f < 9) return D(0, { ta: 0.9, hy: 26, fx: 60, fy: 10, bx: -40, by: 20, f1: 50, g1: -70, rate: 0.8 });
      return D(0, { ...N[0].E[1], ex: 1, rate: 0.85 });
    },
    9(p, f, d) { const s = d.u.s; if (f < s) return D(0, { hy: 18, ta: 0.3, fx: 10, fy: 50, bx: 10, by: 50, rate: 0.4 }); if (f < s + 16) return D(0, { ta: 0.36, fx: 80, fy: -8, bx: 80, by: 6, hx: 14, f1: 52, pa: -0.4, ex: 1, rate: 0.7 }); return D(0, { ta: 0.44, fx: 84, fy: -20, bx: 84, by: 0, hx: 20, f1: 58, pa: -0.6, ex: 1, rate: 0.7 }); },
  },
  { // EULER
    1(p, f, d) { const s = d.s1.s; if (f < s - 3) return D(1, { ta: -0.24, hx: -8, fx: -34, fy: -14, pa: -1, cl: -0.25, bx: 40, by: 10, rate: 0.35 }); return D(1, { ta: 0.34, hx: 14, fx: 86, fy: -10, pa: 1.4, f1: 48, cl: -0.4, bx: -50, by: 10, ex: 1, rate: 0.75 }); },
    2(p, f, d) { const s = d.s2.s; if (f < s - 3) return D(1, { fx: 24, fy: -78, pa: 2.6, ta: -0.12, rate: 0.45 }); return D(1, { hy: 26, ta: 0.56, fx: 56, fy: 74, pa: 2.75, f1: 50, g1: -44, bx: -50, by: -10, ex: 1, rate: 0.75 }); },
    3(p, f, d) { const s = p.mvv ? d.s3.sE : d.s3.sW; if (f < s) return D(1, { hy: 10, ta: 0.14, fx: 30, fy: 10 + wob(f, 0.9, 6), pa: 1.0 + f * 0.3, bx: 26, by: 10, rate: 0.35 }); return D(1, { fx: 40, fy: -70, bx: -50, by: -60, pa: 0.4, ta: -0.06, hy: -4, cl: 0.2, ex: 1, rate: 0.7 }); },
    9(p, f, d) {
      if (p.mph === 0) return D(1, { hy: 24, ta: 0.5, hx: -12, fx: -30, fy: 24, pa: -1.7, rate: 0.4 }); if (p.mph === 1) return D(1, { hy: 20, ta: 0.95, hx: 14, fx: 70, fy: 4, pa: 1.7, f1: 56, g1: -78, cl: -0.2, bx: -56, by: -6, ex: 1, rate: 0.85 });
      if (p.mph === 2) { const k = Math.floor(f / d.u.gap) & 1; return k ? D(1, { ta: 0.6, fx: 80, fy: 36, pa: 2.2, hx: 14, f1: 56, bx: -50, by: -20, ex: 1, rate: 0.75 }) : D(1, { ta: 0.15, fx: 60, fy: -64, pa: 0.5, hx: 10, f1: 50, bx: -44, by: 20, ex: 1, rate: 0.75 }); }
      return D(1, { hy: 20, ta: 0.45, fx: 70, fy: 50, pa: 2.4, rate: 0.35 });
    },
  },
  { // GAUSS
    1(p, f, d) { const s = d.s1.s; if (f < s) return D(2, { ta: -0.1, fx: 22, fy: -82, pa: -1.45, px: 60, bx: -30, by: 60, hd: -0.3, rate: 0.35 }); return D(2, { ta: 0.2, hx: 6, fx: 76, fy: 20, pa: 0.55, px: 40, bx: -40, by: 40, ex: 1, rate: 0.6 }); },
    2(p, f, d) { const s = p.mvv ? d.s2.sE : d.s2.sW, a = f / s * 6.28 * (p.mvv ? 2 : 1); if (f < s) return D(2, { fx: 58 + Math.cos(a) * 18, fy: -14 + Math.sin(a) * 26, pa: -0.2 + Math.sin(a) * 0.4, px: 30, ta: 0.04, rate: 0.6 }); return D(2, { fx: 90, fy: -4, pa: 0, px: 50, ta: 0.24, hx: 10, f1: 40, ex: 1, rate: 0.75 }); },
    3() { return D(2, { ta: -0.04, fx: 78, fy: -34, pa: -0.6, px: 20, bx: -76, by: -30, hy: -2, ex: 1, rate: 0.4 }); },
    9(p, f, d) { const k = f - d.u.s; if (k < 0) return D(2, { ta: -0.16, hx: -8, fx: 30, fy: -10, pa: -0.1, px: 0, rate: 0.4 }); const q = k % d.u.gap; return D(2, { ta: q < 5 ? 0.02 : 0.2, hx: q < 5 ? -6 : 8, fx: q < 5 ? 62 : 88, fy: -4, pa: q < 5 ? -0.16 : 0, px: q < 5 ? 40 : 80, f1: 42, bx: 60, by: 8, ex: 1, rate: 0.6 }); },
  },
  { // CAUCHY
    1(p, f, d) {
      if (p.mph === 0) return D(3, { hy: 20, ta: 0.3, hx: p.mvv ? 10 : -6, fx: 10, fy: 10, bx: 16, by: 0, ex: 1, rate: 0.45 }); if (p.mph === 9) return D(3, { ta: -0.3, hy: 10, f1: 30, f2: -20, g1: -30, g2: -26, fx: 60, fy: -6, bx: 60, by: -14, rate: 0.6 }); if (p.mph === 8) return D(3, { hy: 18, ta: 0.3, fx: 40, fy: 30, bx: 34, by: 24, rate: 0.25 });
      const gap = p.mph === 1 ? 4 : 3, k = Math.floor((f - 1) / gap), v = ((k * 37) % 5) * 9 - 22; return k & 1 ? D(3, { fx: 98, fy: v, bx: 10, by: 0, ta: 0.4, hx: 18, f1: 52, ex: 1, rate: 0.95 }) : D(3, { bx: 98, by: v, fx: 6, fy: 0, ta: 0.32, hx: 14, f1: 52, ex: 1, rate: 0.95 });
    },
    2(p) { if (p.mph === 1) return D(3, { fx: 96, fy: -10, bx: 92, by: -2, ta: 0.44, hx: 22, f1: 58, ex: 1, rate: 0.9 }); const y = p.sp === 2 ? -72 : p.sp === 1 ? -42 : -8; return D(3, { fx: 62 - Math.abs(y) * 0.2, fy: y, bx: 60 - Math.abs(y) * 0.2, by: y - 14, ta: -0.08, hy: 16, ex: 1, rate: 0.5 }); },
    3(p, f, d) { if (f < d.s3.s) return D(3, { fx: 20, fy: 0, bx: 24, by: -6, ta: -0.1, rate: 0.45 }); return p.mvv ? D(3, { fx: 70, fy: -10, bx: -70, by: -10, ta: 0, ex: 1, rate: 0.6 }) : D(3, { fx: 86, fy: -14, bx: 82, by: -4, ta: 0.3, hx: 10, ex: 1, rate: 0.6 }); },
    9(p, f, d) {
      if (p.mph === 0) return f <= d.u.s - 4 ? D(3, { hy: 22, ta: -0.2, hx: -14, fx: -20, fy: -40, bx: -14, by: -48, ex: 1, rate: 0.35 }) : D(3, { ta: 0.55, hx: 26, fx: 92, fy: 0, bx: 92, by: -12, f1: 66, ex: 1, rate: 0.8 });
      if (p.mph === 1) return f < 34 ? D(3, { ta: 0.05, hx: 8, fx: 66 + wob(f, 1.4, 3), fy: -52, bx: 62, by: -62, f1: 44, ex: 1, rate: 0.5 }) : D(3, { ta: 0.6, hx: 30, fx: 100, fy: 0, bx: 96, by: -10, f1: 70, ex: 1, rate: 0.9 }); return D(3, { ta: 0.5, hy: 20, fx: 70, fy: 40, bx: 60, by: 40, rate: 0.3 });
    },
  },
  { // DIRICHLET
    1(p, f, d) { const s = d.s1.s; if (f < s) return D(4, { hy: 14, ta: 0.24, fx: 20, fy: 40, bx: 20, by: 20, rate: 0.4 }); return D(4, { ta: -0.12, hd: -0.25, fx: 40, fy: -76, bx: 10, by: -84, hy: -4, cl: -0.15, ex: 1, rate: 0.7 }); },
    2(p, f, d) { if (f < d.s2.s) return D(4, { fx: 30, fy: 10, bx: 34, by: 0, ta: 0.06, rate: 0.5 }); return p.mvv ? D(4, { fx: 86, fy: -16, ta: 0.24, hx: 8, f1: 40, ex: 1, rate: 0.7 }) : D(4, { fx: 34, fy: -60, bx: 40, by: -40, ta: -0.08, ex: 1, rate: 0.6 }); },
    3(p, f, d) { if (f < d.s3.s) return D(4, { f1: 34, f2: -44, a1: -0.3, ta: -0.12, fx: 40, fy: -30, bx: -30, by: -30, rate: 0.45 }); return D(4, { hy: 22, ta: 0.4, f1: 42, fx: 56, fy: 62, bx: -40, by: 0, cl: 0.15, ex: 1, rate: 0.8 }); },
    9(p, f, d) { const s = d.u.s; if (f < s) return D(4, { fx: 30, fy: -40, bx: 20, by: -60, rate: 0.4 }); return D(4, { fx: 26 + wob(f, 0.7, 14), fy: -88, bx: -40, by: 20, ta: -0.06 + wob(f, 0.7, 0.05), hd: -0.2, ex: 1, rate: 0.6 }); },
  },
  { // FERMAT
    1(p, f, d) { const s = d.s1.s; if (f < s - 2) return D(5, { ta: -0.26, hx: -12, bx: -52, by: -40, px: -1.35, fx: 56, fy: 6, pa: -0.6, f1: 34, ex: 1, rate: 0.42 }); return D(5, { ta: 0.46, hx: 18, bx: 96, by: -10, px: -1.57, fx: -6, fy: 40, pa: 0.5, f1: 58, g1: -48, ex: 1, rate: 0.85 }); },
    2(p, f, d) {
      const s = p.mvv ? d.s2.sE : d.s2.sW; if (p.mvv) return f < s ? D(5, { ta: -0.1, hd: -0.3, bx: 50, by: -70, px: -2.45, fx: 34, fy: 36, ex: 1, rate: 0.4 }) : D(5, { ta: -0.26, hx: -12, hd: -0.3, bx: 40, by: -76, px: -2.6, fx: 40, fy: 20, f1: 40, g1: -46, ex: 1, rate: 0.85 });
      return f < s ? D(5, { ta: 0.04, hy: 12, bx: 74, by: -14, px: -1.57, fx: 34, fy: 36, f1: 34, ex: 1, rate: 0.4 }) : D(5, { ta: -0.16, hx: -12, hy: 10, bx: 82, by: -22, px: -1.75, fx: 30, fy: 24, f1: 44, g1: -50, ex: 1, rate: 0.85 });
    },
    3(p, f, d, t) {
      if (p.mph === 0) return D(5, { hy: 26, ta: 0.72, hx: 4, fx: 14, fy: 44, pa: 0.7, bx: -30, by: 10, px: 1.3, f1: 24 + Math.cos(t * 1.1) * 40, f2: Math.min(0, Math.sin(t * 1.1) * -20), g1: -24 - Math.cos(t * 1.1) * 40, g2: Math.min(0, Math.sin(t * 1.1) * 20), ex: 1, rate: 0.7 });
      if (f <= d.s3.g) return D(5, { hy: 34, ta: 0.5, fx: 18, fy: 58, pa: 0.8, rate: 0.8 });
      return p.mvv ? D(5, { fx: 86, fy: 8, pa: 0.1, ta: 0.52, hx: 22, f1: 62, g1: -54, bx: -52, by: -10, px: 1.2, ex: 1, rate: f > 18 ? 0.2 : 0.85 }) : D(5, { fx: 36, fy: -84, pa: -1.35, ta: -0.14, hy: -16, hx: 10, f1: 26, f2: -12, g1: -20, g2: 6, a2: 0.7, bx: -50, by: 24, px: 1.7, ex: 1, rate: f > 18 ? 0.2 : 0.85 });
    },
    9(p, f, d, t) { const s = d.u.s; if (f < s - 3) return D(5, { ta: 0.1, hd: 0.22, fx: 46, fy: -4, pa: -0.5, bx: 66 + wob(t, 0.9, 9), by: -22 + wob(t, 1.3, 4), px: 0.35 + wob(t, 0.9, 0.12), rate: 0.5 }); return f < s + 9 ? D(5, { ta: 0.5, hx: 20, fx: 90, fy: -12, pa: -0.1, f1: 60, g1: -50, bx: -46, by: 6, px: 1.3, ex: 1, rate: 0.85 }) : D(5, { ta: 0.1, fx: 60, fy: 10, bx: -30, by: 30, px: 1.2, ex: 3, rate: 0.2 }); },
  },
];
// Fermat đang chờ bút quay về thì tay sau giơ sẵn ra đón
export const quillOut = (g, i) => { for (const b of g.o) if (b.k === K.QUILL && b.ow === i) return b.a === 0 ? 1 : 2; return 0; };
const WIN = [
  (t) => D(0, { ta: -0.08, hy: 0, fx: 26, fy: -84, pa: -0.9 + wob(t, 0.08, 0.1), bx: -26, by: 44, f1: 20, g1: -22, ex: 3 }),
  (t) => D(1, { fx: 50 + Math.cos(t * 0.1) * 22, fy: -40 + Math.sin(t * 0.1) * 22, pa: 0.4 + wob(t, 0.1, 0.3), cl: 0.12, f1: 18, g1: -20, ex: 3 }),
  (t) => D(2, { fx: 34, fy: -44, pa: -0.75, px: 40 + wob(t, 0.05, 14), hd: -0.28, ta: -0.08, bx: -26, by: 40, ex: 3 }),
  (t) => D(3, { fx: 28, fy: 6, bx: 26, by: 2, ta: -0.06, hy: 0, f1: 26, g1: -26, hd: wob(t, 0.09, 0.05), ex: 3 }),
  (t) => D(4, { fx: 44, fy: -46 + wob(t, 0.12, 4), bx: 30, by: 30, hd: -0.12, f1: 18, g1: -22, ex: 3 }),
  (t) => D(5, { fx: 50, fy: 2, pa: -0.55, bx: 68 + wob(t, 0.36, 8), by: -22 + wob(t, 0.52, 4), px: 0.36 + wob(t, 0.36, 0.12), hd: 0.06 + wob(t, 0.07, 0.07), ta: 0, f1: 18, g1: -20, ex: 3 }),
];

export function targetPose(p, o, g, t, i) {
  const c = p.ch, d = CH[c], f = p.mf, st = p.st;
  const breathe = Math.sin(t * 0.075 + i * 2) * 2.2;
  switch (st) {
    case S.IDLE: case S.INTRO: { const a = c === 5 && g && quillOut(g, i) === 2 ? D(5, { bx: 74, by: -44 }) : ST[c]; return { ...a, hy: a.hy + breathe, fy: a.fy + breathe * 0.9, by: a.by - breathe * 0.7, ta: a.ta + breathe * 0.006, rate: 0.22 }; }
    case S.WALK: return walk(c, p, t);
    case S.PREJ: return D(c, { hy: ST[c].hy + 30, ta: 0.3, fx: 10, fy: 50, bx: -20, by: 50, rate: 0.6, sy: 0.94, sx: 1.05 });
    case S.LAND: return D(c, { hy: ST[c].hy + 28, ta: 0.3, fx: 34, fy: 46, bx: -10, by: 46, rate: 0.7, sy: 0.93, sx: 1.06 });
    case S.AIR: { const up = p.vy > 0; if (c === 5 && p.hov > 0 && p.vy === 0) return D(5, { ta: -0.06, hy: wob(t, 0.3, 4), f1: 16, f2: -30, g1: -16, g2: -38, a1: 0.5, a2: 0.6, fx: 58, fy: -26 + wob(t, 0.3, 4), pa: -0.5, bx: -54, by: -38 - wob(t, 0.3, 5), px: 0.9, ex: 1, rate: 0.4 }); return up ? D(c, { ta: 0.12, f1: 26, f2: -40, g1: -18, g2: -14, a2: 0.7, fx: 40, fy: -16, bx: -30, by: 10, rate: 0.3 }) : D(c, { ta: 0.05, f1: 20, f2: -14, g1: -26, g2: -30, a1: 0.3, a2: 0.5, fx: 48, fy: -34, bx: -44, by: -30, rate: 0.22 }); }
    case S.ADASH: return D(c, { rr: 0.35 * p.cdir * p.face, ta: 0.5, fx: 60, fy: 0, pa: 1.5, f1: -20, f2: -20, g1: -60, g2: -26, a1: 0.8, a2: 0.9, cl: 0.3, bx: -50, by: -10, rate: 0.7 });
    case S.DASH: {
      const fw = p.cdir === p.face;
      if (c === 3) return D(3, { hy: 22, ta: 0.8, hx: 12, fx: 30, fy: -6, bx: 20, by: 20, f1: 50 + Math.cos(t * 0.9) * 20, g1: -60 - Math.cos(t * 0.9) * 20, a2: 0.6, ex: 1, rate: 0.7 });
      if (c === 4) return D(4, { hy: 34, ta: 0.4, sx: 0.6, sy: 0.8, fx: 20, fy: 20, bx: 10, by: 10, rate: 0.5 });
      return D(c, { hy: ST[c].hy + 14, ta: fw ? 0.62 : -0.2, hx: 8, f1: 46 + Math.cos(t * 0.85) * 26, f2: Math.min(0, Math.sin(t * 0.85) * -16), g1: -58 - Math.cos(t * 0.85) * 20, g2: Math.min(0, Math.sin(t * 0.85) * 16), a2: 0.6, fx: ST[c].fx + 10, bx: -40, by: 20, rate: 0.6 });
    }
    case S.BDASH: return D(c, { ta: -0.3, hy: ST[c].hy + 8, hx: -6, f1: 44, f2: -10, g1: -16, g2: -18, fx: 50, fy: 0, bx: 44, by: -6, rate: 0.6 });
    case S.BSTUN: return D(c, { ta: -0.16, hy: ST[c].hy + 10, hx: -6, hd: 0.1, fx: 36, fy: -30, bx: 40, by: -22, pa: c === 1 ? 0.1 : c === 2 ? -1.3 : c === 5 ? -1.2 : -0.8, f1: 28, g1: -46, ex: 1, rate: 0.7, cl: 0.1 });
    case S.HSTUN: { const hi = p.cbHits & 1, k = p.sp === 1 ? wob(t, 0.12, 0.1) : 0; return D(c, { ta: (hi ? -0.42 : 0.4) + k, hd: (hi ? -0.35 : 0.3) + k * 2, hx: hi ? -14 : -18, hy: ST[c].hy + (hi ? 6 : 18), fx: hi ? 54 : 34, fy: hi ? 8 : 40, bx: hi ? 40 : 20, by: hi ? -20 : 40, f1: 24, g1: -50, ex: p.sp === 1 ? 3 : 2, rate: 0.65 }); }
    case S.HOLD: return D(c, { ta: -0.3 + wob(t, 1.7, 0.05), hd: -0.3, fx: 48, fy: -20, bx: -44, by: -20, f1: 20, f2: p.y > 0 ? -10 : 0, g1: -30, ex: 2, rate: 0.5 });
    case S.AIRHIT: { const v = p.vy; const r = v > 200 ? -0.55 : v > 0 ? -0.95 : -1.32; return D(c, { rr: r, ta: 0.24, hd: -0.3, fx: 40, fy: -44, bx: 20, by: -56, f1: 34, f2: -16, g1: 0, g2: 4, a1: 0.4, a2: 0.6, ex: 2, rate: 0.28 }); }
    case S.DOWN: { const L = lay(c); return D(c, { rr: -1.55, hy: L, hx: 0, ta: 0.05, hd: 0, fx: 20, fy: -40, bx: 30, by: 30, f1: 30, f2: 0, g1: -8, g2: 2, a1: 0.2, ex: 2, rate: 0.5 }); }
    case S.RISE: { const k = cl01(p.sf / UNI.rise); return D(c, { rr: lerp(-1.1, 0, Math.min(1, k * 1.4)), hy: lerp(lay(c), ST[c].hy + 20, k), ta: 0.4 * (1 - k) + ST[c].ta, fx: 40, fy: 50, bx: 20, by: 56, rate: 0.5 }); }
    case S.THROWN: return p.sp === 9 ? D(c, { hy: -8, ta: -0.2, hd: -0.3, fx: 40, fy: -30, bx: 34, by: -34, f1: 10, f2: -14, g1: -18, g2: -10, ex: 2, rate: 0.5 }) : D(c, { rr: -0.5, hy: -6, ta: -0.2, hd: -0.3, fx: 34, fy: -40, bx: -40, by: -34, f1: 30, f2: -20, g1: -10, g2: -16, ex: 2, rate: 0.4 });
    case S.GRAB: if (p.mph === 0) return D(c, { ta: 0.3, hx: 10, fx: p.mf > 5 ? 82 : 20, fy: -6, bx: p.mf > 5 ? 84 : 20, by: 6, f1: 46, pa: 0, ex: 1, rate: 0.65 }); return p.mf < UNI.tech + 12 ? D(c, { ta: -0.1, hx: 4, fx: 60, fy: -46, bx: 56, by: -40, f1: 40, pa: -0.6, ex: 1, rate: 0.4 }) : D(c, { ta: 0.6, hx: 20, fx: 86, fy: 26, bx: 80, by: 30, f1: 56, pa: 0.4, ex: 1, rate: 0.8 });
    case S.TECH: return D(c, { ta: -0.24, hx: -8, fx: 66, fy: -10, bx: 66, by: 4, f1: 34, g1: -46, ex: 1, rate: 0.7 });
    case S.BURST: return D(c, { ta: 0, hy: p.y > 0 ? -4 : -10, hd: -0.2, fx: 78, fy: -44, bx: -78, by: -44, f1: 40, f2: -8, g1: -40, g2: -8, ex: 1, rate: 0.85, sx: 1.06, sy: 1.06, cl: 0.3 });
    case S.WIN: return { ...WIN[c](t), rate: 0.16 };
    case S.LOSE: return D(c, { hy: ST[c].hy + 40, ta: 0.55, hd: 0.5, fx: 20, fy: 70, bx: 10, by: 70, f1: 36, g1: -34, ex: 2, rate: 0.14 });
    case S.ATK: {
      const n = N[c];
      switch (p.mv) {
        case M.W: return strike(c, f, d.W, n.W[p.wc === 2 ? 1 : 0]); case M.E: return strike(c, f, d.E, n.E); case M.D: return strike(c, f, d.D, n.D);
        case M.JW: return { ...D(c, f < d.JW.s ? n.JW[0] : n.JW[1]), ex: 1, rate: f < d.JW.s ? 0.5 : 0.8 }; case M.JE: return { ...D(c, f < d.JE.s ? n.JE[0] : n.JE[1]), ex: 1, rate: f < d.JE.s ? 0.4 : 0.8 };
        case M.S1: return SP[c][1](p, f, d); case M.S2: return SP[c][2](p, f, d); case M.S3: return SP[c][3](p, f, d, t); case M.U: return SP[c][9](p, f, d, t);
        default: return ST[c];
      }
    }
    default: return ST[c];
  }
}
const lay = (c) => [74, 82, 108, 78, 84, 86][c];
function walk(c, p, t) {
  const a = ST[c], fw = p.vx * p.face > 0 ? 1 : -1, sp = [0.21, 0.2, 0.15, 0.17, 0.19, 0.2][c], ph = t * sp * fw, st = [36, 32, 34, 30, 32, 34][c], lf = [14, 13, 11, 10, 13, 13][c];
  const c1 = Math.cos(ph), s1 = Math.sin(ph);
  return { ...a, hy: a.hy + Math.abs(c1) * 3 - 1, ta: a.ta + fw * 0.05 + s1 * 0.02, f1: 4 + c1 * st, f2: Math.min(0, s1 * -lf), g1: -4 - c1 * st, g2: Math.min(0, s1 * lf), a1: s1 > 0 ? -c1 * 0.3 : 0, a2: s1 < 0 ? c1 * 0.3 : 0, fy: a.fy + c1 * 3, bx: a.bx - c1 * 8, fx: a.fx + c1 * 5, rate: 0.45 };
}
