// Mỗi chiêu trông thế nào. Ba nhịp: nét đứt báo trước, nét đậm lúc có hiệu lực, rồi tan thành giấy vụn.
// Hình vẽ khớp với vùng trúng thật trong sim.js. 1 ô = 60 đơn vị vẽ = 1200 đơn vị luật.
import { COL } from './gl.js';
import { TAU, ez, cl, lerp, R, shade, tint, strip, dash, hoop, node, danger, polyPts, kite, crescent } from './fx.js';
import { S, M, K, NC } from '../core/const.js';
import { CH, SV, PRIMES } from '../core/data.js';
import { guardOff } from '../core/sim.js';
import { NO } from '../core/state.js';
import { EXTRA } from './extra.js';

const INK = 0x22252b, BK = 0x1d1f29, SH = 0x12141c, WH = 0xffffff, X = (v) => v / 20, Y = (v) => -v / 20, U = 60;
export const own = (g, k, ow) => { for (let i = 0; i < NO; i++) if (g.o[i].k === k && g.o[i].ow === ow) return g.o[i]; return null; };
const each = (g, k, f) => { for (let i = 0; i < NO; i++) { const o = g.o[i]; if (o.k === k) f(o); } };
// nét đậm ba lớp: viền mực, màu chính, lõi sáng
export function bold(G, pts, w, P, a = 1, closed = false, core = 0.42) { G.path(pts.map((v, i) => v + (i & 1 ? 6 : 4)), w + 5, COL(SH, 0.22 * a), 1, 0, 0, closed); G.path(pts, w + 6, COL(BK, 0.95 * a), 1, 0, 0, closed); G.path(pts, w, COL(P.m, a), 1, 10, COL(P.m, 0.55 * a), closed); if (core) G.path(pts, w * core, COL(P.l, a), 1, 0, 0, closed); }
// đuôi sao chổi: đầu ở (x, y), bay theo hướng ang
export function comet(G, x, y, ang, L, w, P, a = 1) { const c = Math.cos(ang), s = Math.sin(ang), h = w * 0.42; kite(G, x + c * h, y + s * h, x - c * L, y - s * L, w * 1.12, COL(BK, 0.5 * a), 0.16); for (const [m, l, q, b] of [[1, 0.97, P.m, 0.8], [0.62, 0.78, P.l, 0.95], [0.26, 0.56, WH, 1]]) kite(G, x + c * h, y + s * h, x - c * L * l, y - s * L * l, w * m, COL(q, b * a), 0.16, q === P.m ? COL(P.m, 0.5 * a) : 0); }
// sóng ép phía trước vật đang lao tới
export function bow(G, x, y, ang, r, P, t, a = 1, n = 2) { for (let k = 0; k < n; k++) { const q = (t * 0.075 + k / n) % 1, b = (1 - q) * a, z = r * (0.75 + 0.75 * q), th = r * 0.34 * (1 - q) + 2, o = { b: 1 }; crescent(G, x, y, z, ang - 0.95, 1.9, th + 6, COL(BK, 0.7 * b), o); crescent(G, x, y, z, ang - 0.95, 1.9, th, COL(k ? P.l : WH, b), o, COL(P.m, 0.5 * b)); } }

// chim câu của Dirichlet
export function dove(sc, G, key, x, y, z, face, rot, flap, a = 1) {
  const m = sc.atlas.map, b = m[key + 'dvb'], w = m[key + 'dvw']; if (!b) { bird(G, x, y, z, face, flap, a); return; }
  const c = COL(WH, a); G.sprite(w, x, y - 3 * z, rot - 0.2 - flap, z * face, z, COL(0xd9cfb8, a)); G.shadow(b, x + 3, y + 5, rot, z * face, z, COL(0x12141c, 0.2 * a), 2); G.sprite(b, x, y, rot, z * face, z, c); G.sprite(w, x - 2 * face, y - 3 * z, rot + 0.3 + flap * 1.4, z * face, z, c);
}
function bird(G, x, y, z, face, flap, a) { const c = COL(0xfbf6ea, a); G.oval(x, y, 18 * z, 8 * z, 0, c); G.tri(x - 6 * z, y, x + 10 * z, y, x - 8 * face * z, y - (10 + 26 * flap) * z, c); }

// ================= TRÊN MẶT SÀN =================
export function floorObjects(sc, G, g) {
  each(g, K.BELL, (o) => bellFloor(sc, G, g, o)); each(g, K.PIG, (o) => pigFloor(sc, G, o)); each(g, K.COL, (o) => colFloor(sc, G, g, o)); each(g, K.MINE, (o) => mineFloor(sc, G, o));
  each(g, K.METEOR, (o) => { const t = o.t, x = X(o.x), a = cl(t / 12) * (t > SV.metTel ? 1 - (t - SV.metTel) / 24 : 1), hot = t / SV.metTel; sc.floorQuad(x - 30, x + 30, 0xffe9a8, 0.25 * a + 0.35 * a * hot); const c = sc.fp(x, 0.5); G.oval(c[0], c[1], 54, 20, 0, COL(0xffffff, 0.8 * a), 3); G.oval(c[0], c[1], 54 * (1 - hot * 0.75), 20 * (1 - hot * 0.75), 0, COL(0xd8772a, a), 3.5); sc.math(String(o.a), c[0], c[1] - 1, 24, { a, c: '#8a4a12' }); });
}
function colFloor(sc, G, g, o) {
  const P = sc.pal[o.ow], c = CH[2].s1, t = o.t, on = t >= c.wait, a = on ? cl(1 - (t - c.wait - c.act) / 12) : cl(t / 5);
  const base = sc.fp(o.b * U + 30, 0.5); sc.floorQuad(o.b * U, o.b * U + U, P.m, 0.5 * a); sc.math(String(o.b + 1), base[0], base[1], 25, { a, c: '#0f4030' });
  for (let q = 0; q < NC; q++) if ((o.a >> q) & 1) { const k = cl((t - Math.abs(q - o.b) * 0.6) / 5) * a; sc.floorQuad(q * U, q * U + U, P.m, (on ? 0.75 : 0.28 + 0.24 * Math.sin(t * 0.7)) * k); const p = sc.fp(q * U + 30, 0.5); sc.math(String(q + 1), p[0], p[1], 25 + (on ? 6 : 0), { a: k, c: '#0f4030' }); }
}
function pigFloor(sc, G, o) {
  const P = sc.pal[o.ow], c = CH[4].s1, t = o.t, on = t >= c.fall, a = on ? cl(1 - (t - c.fall) / 24) : cl(t / 5), w = o.c * U;
  for (let h = 0; h < o.d; h++) {
    const n = (o.b >> (3 * h)) & 7, x0 = o.a * U + h * w, x1 = x0 + w, two = n >= 2; if (x1 < -200 || x0 > 1640) continue;
    const pts = sc.floorQuad(x0 + 2, x1 - 2, two ? P.m : P.l, (n ? (two ? 0.62 : 0.4) : 0.12) * a * (on ? 1.25 : 0.75 + 0.25 * Math.sin(t * 0.6)));
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (on || !n) G.line(pts[2 * i], pts[2 * i + 1], pts[2 * j], pts[2 * j + 1], two ? 4 : 2, COL(P.d, a * (n ? 1 : 0.4))); else dash(G, pts[2 * i], pts[2 * i + 1], pts[2 * j], pts[2 * j + 1], two ? 4 : 2.4, P.d, a, t * 0.8, 13); }
    const mid = sc.fp((x0 + x1) / 2, 0.5); sc.num(String(n), mid[0], mid[1], two ? 30 : 22, { a, tint: two ? 0xffe08a : WH });
    if (!on) for (let k = 0; k < n; k++) { const s = sc.fp((x0 + x1) / 2 + (k - (n - 1) / 2) * 34, 0.5), r = 8 + 16 * (t / c.fall); G.oval(s[0], s[1], r, r * 0.4, 0, COL(0x12141c, 0.34 * (t / c.fall))); }
  }
}
function mineFloor(sc, G, o) {
  const P = sc.pal[o.ow], c = CH[4].s3, t = o.t, arm = t >= c.arm, x = X(o.x), end = c.arm + c.life, a = cl(t / 8) * cl((end - t) / 20), blink = end - t < 60 && (Math.floor(t / 5) & 1) ? 0.45 : 1;
  const pts = sc.floorQuad(x - 28, x + 28, P.m, (arm ? 0.7 : 0.3) * a * blink); if (!arm) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; dash(G, pts[2 * i], pts[2 * i + 1], pts[2 * j], pts[2 * j + 1], 2.4, P.d, a, t * 0.7, 12); } else G.path(pts, 3, COL(P.d, a * blink), 1, 0, 0, true);
  // góc giấy vểnh lên
  const k = arm ? 1 + 0.18 * Math.sin(t * 0.25 + o.a) : t / c.arm, A = sc.fp(x + 28, 0), B = sc.fp(x + 28 - 26 * k, 0), D = sc.fp(x + 28, 0.62 * k); G.tri(A[0] - 14 * k + 2, A[1] - 11 * k + 3, B[0] + 2, B[1] + 3, D[0] + 2, D[1] + 3, COL(0x12141c, 0.25 * a)); G.tri(A[0] - 16 * k, A[1] - 13 * k, B[0], B[1], D[0], D[1], COL(tint(P.l, 0.5), a));
  const y = -34 - (arm ? 3 * Math.sin(t * 0.12 + o.a) : 0) - 6 * ez.back(cl(t / 10)); card(sc, G, x, y, String(o.a), P, a * blink, arm);
}
// thẻ giấy nhỏ có số
function card(sc, G, x, y, s, P, a, hot) { G.rect(x + 3, y + 4, 38, 30, COL(0x12141c, 0.25 * a), 4); G.rect(x, y, 38, 30, COL(P.w, a), 4); G.rect(x, y, 38, 30, COL(hot ? P.d : P.m, a), 4, 2.6); sc.math(s, x, y + 1, 24, { a, c: hot ? '#7d2306' : '#22252b', o: '#ffffff', ow: 2 }); }
function bellFloor(sc, G, g, o) {
  const P = sc.pal[o.ow], t = o.t, v = g.p[1 - o.ow], vz = Math.floor(Math.max(0, Math.min(23.99, v.x / 1200)) / 6), a = cl(t / 14);
  for (let z = 0; z < 4; z++) {
    const x0 = z * 360 + 3, x1 = x0 + 354, vis = (o.a >> z) & 1, burn = o.c === z + 1; let al = vis ? 0.55 : 0.1; if (burn) al = 0.6 + 0.4 * Math.sin(o.d * 0.9); else if (z === vz) al += 0.14 + 0.08 * Math.sin(t * 0.25);
    const pts = sc.floorQuad(x0, x1, burn ? 0xff6a2a : vis ? P.m : P.l, al * a);
    if (vis && !burn) { for (let k = 0; k < 9; k++) { const A = sc.fp(x0 + 20 + k * 40, 0), B = sc.fp(x0 + k * 40, 1); G.line(A[0], A[1], B[0], B[1], 4, COL(P.d, 0.4 * a)); } const A = sc.fp(x1, 0), B = sc.fp(x1 - 60, 0), D = sc.fp(x1, 0.95); G.tri(A[0], A[1], B[0], B[1], D[0], D[1], COL(0x12141c, 0.3)); G.tri(A[0] - 38, A[1] - 26, B[0], B[1], D[0], D[1], COL(P.l, 1)); }
    if (burn) { G.path(pts, 5, COL(0xfff2c0), 1, 10, COL(0xff8a3a, 0.8), true); } else for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; G.line(pts[2 * i], pts[2 * i + 1], pts[2 * j], pts[2 * j + 1], 2.4, COL(P.d, a * 0.9)); }
    const p = sc.fp(x0 + 12, 0.8); sc.txt(burn ? 'đứng 2 lần!' : vis ? 'đã đứng' : 'trống', sc.st('u', 40, '#ffffff', burn ? '#a3260c' : '#7d5306', 5), p[0], p[1], burn ? 20 : 16, { a: a * 0.95, al: -1 });
  }
}

// Cauchy vung tay: hai vạch của dấu "=" vươn ra rồi khép dần, tới lúc chập lại là túm
function equalArms(sc, G, x, d, mf, s, a, P) {
  const k = cl(mf / s), L = 46 + 118 * ez.out3(k), gap = lerp(118, 40, ez.io(k)), y = -126, x0 = x + 30 * d, w = 19 + 13 * k, jit = k > 0.6 ? Math.sin(mf * 2.4) * 6 * (k - 0.6) : 0, xl = d > 0 ? x0 : x0 - L;
  for (let q = 0; q < 9; q++) { const u = (k * 2.4 + ((q * 0.37) % 1)) % 1, an = (q / 9 - 0.5) * 2.6, r = 300 * (1 - u) + 40, c = Math.cos(an) * d, n = Math.sin(an), X0 = x0 + L * 0.5 * d; kite(G, X0 + c * r, y + n * r, X0 + c * (r + 74 * (1 - u) + 14), y + n * (r + 74 * (1 - u) + 14), 13, COL(q & 1 ? P.l : P.m, a * u), 0.3, COL(P.m, 0.5 * a * u)); }
  for (const q of [-1, 1]) { const yy = y + q * gap / 2 + jit * q; G.box(xl + 6, yy - w / 2 + 9, L, w, COL(SH, 0.25 * a), 4); G.box(xl - 4, yy - w / 2 - 4, L + 8, w + 8, COL(BK, a), 6); G.box(xl, yy - w / 2, L, w, COL(q < 0 ? P.l : P.m, a), 4); G.box(xl + 4, yy - w / 2 + 3, L - 8, w * 0.24, COL(WH, 0.8 * a), 2); if (k > 0.5) G.blobE(x0 + L * 0.5 * d, yy, L * 0.7, w * 1.6, COL(P.m, 0.55 * (k - 0.5) * 2 * a), 1.4, true); }
}
// Cửa chuồng sập: cả khung song gỗ úp xuống. Song sau lưng và hai cột trong vẽ sau nhân vật, hai cột ngoài vẽ trước mặt
function gates(sc, G, o, front) {
  if (!o.c) return; const P = sc.pal[o.ow], H = 276, d = o.d, off = d < 5 ? -(H + 130) * (1 - (d / 5) ** 2) : d < 11 ? -9 * Math.sin((d - 5) / 6 * Math.PI) : 0, left = CH[4].u.burn - d, jit = left < 9 ? Math.sin(d * 2.6) * 3 : 0, x0 = (o.c - 1) * 360, x1 = x0 + 360;
  const post = (x, v, w, hi) => { const p = sc.fp(x, v), X0 = p[0] + jit; G.box(X0 - w / 2 + 5, p[1] - H + off + 7, w, H, COL(0x12141c, 0.24), 2); G.box(X0 - w / 2, p[1] - H + off, w, H, COL(P.d, 1), 2); G.box(X0 - w / 2 + 2, p[1] - H + off + 2, w * hi, H - 4, COL(P.m, 1), 1); };
  const rail = (xa, va, xb, vb, h, w) => { const A = sc.fp(xa, va), B = sc.fp(xb, vb), y = off - h; G.line(A[0] + jit + 4, A[1] + y + 6, B[0] + jit + 4, B[1] + y + 6, w, COL(0x12141c, 0.22)); G.line(A[0] + jit, A[1] + y, B[0] + jit, B[1] + y, w, COL(P.d, 1)); G.line(A[0] + jit, A[1] + y - 2, B[0] + jit, B[1] + y - 2, w * 0.5, COL(P.m, 1)); };
  if (!front) { for (let k = 1; k < 9; k++) post(x0 + k * 40, -0.3, 8, 0.5); for (const x of [x0, x1]) post(x, -0.3, 14, 0.6); rail(x0, -0.3, x1, -0.3, H - 10, 17); rail(x0, -0.3, x1, -0.3, H * 0.5, 11); for (const x of [x0, x1]) { rail(x, -0.3, x, 1.15, H - 10, 15); post(x, 0.3, 10, 0.55); } } else for (const x of [x0, x1]) { post(x, 1.15, 15, 0.6); rail(x, 0.5, x, 1.15, H - 10, 15); }
}

// ================= SAU LƯNG NHÂN VẬT =================
export function backObjects(sc, G, g) {
  each(g, K.OGH, (o) => ogh(sc, G, o)); each(g, K.BELL, (o) => { bell(sc, G, g, o); gates(sc, G, o, 0); });
  each(g, K.COL, (o) => { // cột đồng dư: nét đứt báo trước, cột sáng phụt lên khi trúng
    const P = sc.pal[o.ow], c = CH[2].s1, t = o.t, m = o.v ? 6 : 4, r = (o.b + 1) % m;
    for (let q = 0; q < NC; q++) if ((o.a >> q) & 1) {
      const x = q * U + 30, dl = Math.abs(q - o.b) * 0.5;
      if (t < c.wait) { const k = cl((t - dl) / 6), z = t / c.wait; for (const s of [-24, 24]) dash(G, x + s, -14, x + s, -14 - 560 * k, 3.4, P.d, 0.8, -t * 1.6, 17); for (let j = 0; j < 2; j++) { const u = (t * 0.075 + j / 2) % 1; kite(G, x + (j ? 13 : -13), -10 - 150 * u, x + (j ? 13 : -13), 6 - 90 * u, 9, COL(P.m, z * (1 - u)), 0.3); } const y = -70 - 30 * ez.out(k); G.circle(x + 3, y + 5, 24 * k, COL(SH, 0.22)); G.circle(x, y, 24 * k, COL(BK)); G.circle(x, y, 21 * k, COL(P.m)); G.circle(x, y, 16.5 * k, COL(P.w)); if (k > 0.4) sc.math(String(q + 1), x, y + 1, 25, { o: '#ffffff', ow: 1 }); continue; }
      const u = t - c.wait, h = 690 * ez.out3(cl((u + 1) / 4)), f = cl(1 - (u - c.act) / 12), w = 56 * (u < c.act ? 1 + 0.1 * Math.sin(u * 2.2) : f); if (w < 1) continue; const cw = o.v ? shade(P.m, 0.82) : P.m;
      for (const [z, col, b] of [[1.32, BK, 0.95], [1.1, cw, 1], [0.7, P.l, 1], [0.3, WH, 1]]) { G.box(x - w * z / 2, -h - 8, w * z, h + 16, COL(col, b * f), 2); G.tri(x - w * z / 2, -h - 7, x + w * z / 2, -h - 7, x, -h - 8 - w * z * 1.15, COL(col, b * f), 5); }
      if (u < c.act) G.blobE(x, -h / 2, 104, h * 0.7, COL(P.m, 0.6 * f), 1.4, true); const v = cl(u / 13); if (v < 1) for (let j = 0; j < 6; j++) { const s = j & 1 ? 1 : -1, l = 0.6 + ((j * 7 + q * 5) % 5) * 0.16, X0 = x + s * w * 0.42, X1 = x + s * (w * 0.5 + (34 + 58 * l) * ez.out3(v)), Y1 = -(46 + 150 * l) * ez.out3(v); kite(G, X0, 6, X1, Y1, 21 * (1 - v) + 3, COL(BK, 0.8 * (1 - v)), 0.35); kite(G, X0, 6, X1, Y1, 16 * (1 - v), COL(j % 3 ? P.m : WH, 1 - v), 0.35); }
      for (let k = 1; k < 5; k++) { const y = -14 - ((k * 140 + t * 13) % 640); if (-y < h) sc.math('≡', x, y, 30, { a: 0.95 * f, c: '#0f4030', o: null, ow: 0 }); }
    }
    if (t < c.wait + 6) { const p = sc.fig[o.ow]; sc.math(`${o.b + 1} ≡ ${r}  (mod ${m})`, p.x, sc.top(-p.y - 276, 200), 26, { a: cl(t / 5) * cl((c.wait + 6 - t) / 5) }); }
  });
}
// O, G, H thẳng hàng; H xa gấp ba và nổ gấp đôi
function ogh(sc, G, o) {
  const P = sc.pal[o.ow], c = CH[1].s2, t = o.t, x0 = X(o.x), xg = X(o.a), xh = X(o.b), y = -13, end = c.delay + c.seg, a = cl((end - t) / 18), out = o.b < 0 || o.b > NC * 1200, kg = cl(t / 4), kh = cl((t - 3) / (c.delay - 8));
  bold(G, [x0, y, lerp(x0, xg, kg), y], 8, P, a); if (t < c.delay) dash(G, xg, y, lerp(xg, xh, kh), y, 5.5, P.m, a, -t * 2.2, 18); else bold(G, [xg, y, xh, y], 8, P, a);
  // vạch chia: OG một phần, GH hai phần bằng nhau
  for (const [u, n] of [[(x0 + xg) / 2, 1], [(xg + xh) / 2, 1]]) for (let k = 0; k < (u === (x0 + xg) / 2 ? 1 : 2); k++) if (kh > 0.6) { const X0 = u + (k - 0.5 * (n > 1)) * 7 + (u > (x0 + xg) / 2 === xh > x0 && k ? 7 : 0); G.line(X0, y - 9, X0, y + 9, 3, COL(P.d, a)); }
  node(G, x0, y, 8, P.d, a); sc.math('O', x0, y - 28, 30, { a }); if (kg >= 1) { node(G, xg, y, 9, P.m, a); if (t > 14) sc.math('G', xg, y - 29, 30, { a }); }
  if (out) return; const R0 = 84;
  if (t < c.delay) { const q = cl((t - 6) / 10); if (q > 0) { const z = t / c.delay, w = 1 - z, jx = z > 0.7 ? Math.sin(t * 2.7) * 4 * (z - 0.7) * 3 : 0; for (let k = 0; k < 3; k++) { const yy = -60 - k * 110; G.arc(xh, yy, R0 * q, 4.4, t * 0.07 * (k & 1 ? -1 : 1), 6.2832, COL(P.d, 0.8 * (1 - k * 0.2)), 0, 0, 14, 0); } for (let k = 0; k < 8; k++) { const u = (z * 2.6 + k * 0.29) % 1, an = k * TAU / 8 + 0.3, r = 170 * (1 - u) + 22, cx = Math.cos(an), sy = Math.sin(an) * 0.8; kite(G, xh + cx * r, -60 + sy * r, xh + cx * (r + 44 * (1 - u) + 10), -60 + sy * (r + 44 * (1 - u) + 10), 10, COL(k & 1 ? P.l : P.m, u * q), 0.3); } for (const [m, c1] of [[7, BK], [0, P.m]]) G.circle(xh + jx, -60, R0 * (0.25 + w * 0.9), COL(c1, 0.9), 6 + m, m ? 0 : 6, COL(P.m, 0.5)); G.circle(xh + jx, -60, 8 + 26 * z * z, COL(WH, 0.85 * q), 0, 12, COL(P.m, 0.8 * q)); sc.math('H', xh, y - 30, 34, { a: q }); node(G, xh, y, 9, P.d, q); } } else { node(G, xh, y, 9, P.m, a); if (t > c.delay + 14) sc.math('H', xh, y - 30, 32, { a }); }
}
function bell(sc, G, g, o) {
  const P = sc.pal[o.ow], q = o.t - CH[4].u.first, bt = CH[4].u.beat, a = cl(o.t / 16), ph = q < 0 ? 99 : q % bt, sw = (q < 0 ? 0.12 * Math.sin(o.t * 0.2) : Math.sin(ph * 0.3) * 0.55 * Math.exp(-ph * 0.045)) * (o.c ? 1.4 : 1), x = lerp(sc.cam.x, 720, 0.3), z = 0.86, y = sc.top(-452, 206) + (1 - ez.back(a)) * -200;
  const co = Math.cos(sw), si = Math.sin(sw), T = (u, v) => [x + (u * co - v * si) * z, y + (u * si + v * co) * z]; const po = (L, c, dx = 0, dy = 0) => { const q2 = []; for (const [u, v] of L) { const p = T(u, v); q2.push(p[0] + dx, p[1] + dy); } G.poly(q2, c); };
  const A = T(0, -60); G.line(x, y - 260, A[0], A[1], 4, COL(P.d, a)); const c1 = T(0, 74); G.circle(c1[0], c1[1], 11, COL(P.d, a)); const L = [[-20, -52], [20, -52], [36, -10], [44, 40], [60, 62], [-60, 62], [-44, 40], [-36, -10]]; po(L, COL(0x12141c, 0.25 * a), 6, 9); po(L, COL(P.m, a)); po([[-60, 62], [60, 62], [54, 50], [-54, 50]], COL(P.d, a)); po([[-14, -48], [-2, -48], [-14, 48], [-34, 48]], COL(P.l, 0.75 * a));
  if (ph < 14 && q >= 0) for (let k = 0; k < 2; k++) G.circle(x, y + 20, 70 + ph * 9 + k * 24, COL(P.m, 0.6 * (1 - ph / 14)), 4, 6, COL(P.m, 0.4 * (1 - ph / 14)));
  const N = T(6, 8); sc.num(o.c ? '!' : String(Math.max(0, o.b)), N[0], N[1], 40, { rot: sw, a, tint: o.c ? 0xffd0a0 : WH }); for (let k = 0; k < 5; k++) G.circle(x - 48 + k * 24, y + 92, 7, COL(k < o.b ? P.m : 0xffffff, a * (k < o.b ? 1 : 0.7)), k < o.b ? 0 : 3);
}

// ================= TRƯỚC MẶT NHÂN VẬT =================
export function frontObjects(sc, G, g) {
  const t = sc.t; each(g, K.BELL, (o) => gates(sc, G, o, 1));
  for (let i = 0; i < NO; i++) {
    const o = g.o[i]; if (o.k === 0) continue; const P = sc.pal[o.ow], x = X(o.x), y = Y(o.y), E = EXTRA[g.p[o.ow] ? g.p[o.ow].ch : -1]; if (E && E.front && E.front(sc, G, g, o, P, x, y)) continue;
    switch (o.k) {
      case K.NOTE: { // dây đàn rung với đúng số bụng sóng của quãng, sóng âm dồn thành từng lớp phía trước
        const n = o.v ? 4 : 3, f = o.vx > 0 ? 1 : -1, x0 = X(o.x - o.vx * o.t), L = x - x0, N = 26, am = 19 * Math.sin(t * 1.15) * cl(o.t / 6), W = []; for (let k = 0; k <= N; k++) { const u = k / N; W.push(x0 + L * u, y + Math.sin(u * n * Math.PI) * am * (0.35 + u * 0.65)); } G.path(W, 9, COL(BK, 0.75)); G.path(W, 5, COL(P.m, 0.95), 1, 6, COL(P.m, 0.4)); G.path(W, 1.8, COL(WH, 0.9));
        comet(G, x, y, f > 0 ? 0 : Math.PI, 175, 62, P); bow(G, x + 6 * f, y, f > 0 ? 0 : Math.PI, 58, P, t, 1, 3); const z = 1 + 0.07 * Math.sin(t * 1.2); G.circle(x + 3, y + 6, 31 * z, COL(SH, 0.26)); G.circle(x, y, 32 * z, COL(BK)); G.circle(x, y, 28 * z, COL(P.m), 0, 14, COL(P.m, 0.6)); G.circle(x, y, 20.5 * z, COL(P.w)); sc.fm(o.v ? 'n43' : 'n32', x, y, 19, { o: null }); break;
      }
      case K.RING: { // đường tròn đơn vị lăn như bánh xe cưa, kim quay 90 độ hoặc 180 độ
        const f = o.vx > 0 ? 1 : -1, r = 48, tg = o.v ? Math.PI : Math.PI / 2, q = (o.t % 22) / 22, th = tg * ez.io(cl(q * 1.25)), sp = t * 0.3 * f; comet(G, x, y, f > 0 ? 0 : Math.PI, 190, 96, P, 0.9);
        for (const [m, c] of [[1.3, BK], [1, P.m]]) for (let k = 0; k < 10; k++) { const a = sp + k * TAU / 10, b = a - 0.42 * f; G.tri(x + Math.cos(a) * r * 0.96, y + Math.sin(a) * r * 0.96, x + Math.cos(b) * r * 0.96, y + Math.sin(b) * r * 0.96, x + Math.cos(a + 0.05 * f) * (r + 17 * m), y + Math.sin(a + 0.05 * f) * (r + 17 * m), COL(c), 5); }
        G.circle(x + 4, y + 7, r + 4, COL(SH, 0.22)); G.circle(x, y, r + 7, COL(BK)); G.circle(x, y, r + 1, COL(P.m), 0, 14, COL(P.m, 0.6)); G.circle(x, y, r - 9, COL(P.w)); for (let k = 0; k < 10; k++) { const a = (th * k) / 10, b = (th * (k + 1)) / 10; G.tri(x, y, x + Math.cos(-a) * (r - 10) * f, y + Math.sin(-a) * (r - 10), x + Math.cos(-b) * (r - 10) * f, y + Math.sin(-b) * (r - 10), COL(P.l), 0); }
        G.line(x - r + 9, y, x + r - 9, y, 2.2, COL(P.d, 0.85)); G.line(x, y - r + 9, x, y + r - 9, 2.2, COL(P.d, 0.85)); strip(G, x, y, x + Math.cos(-th) * (r - 6) * f, y + Math.sin(-th) * (r - 6), 6, P.d); node(G, x + Math.cos(-th) * (r - 4) * f, y + Math.sin(-th) * (r - 4), 7, o.v ? 0xd8452a : 0xffd23a); node(G, x, y, 5, P.d); bow(G, x, y, f > 0 ? 0 : Math.PI, r + 18, P, t, 0.9, 2); sc.fm(o.v ? 'e180' : 'e90', x, y - r - 34, 20); break;
      }
      case K.POLY: polyDraw(sc, G, g, o, P, x, y); break;
      case K.TRI: { // tam giác điểm lao đi như sao chổi
        const T = o.a, n = Math.round((Math.sqrt(8 * T + 1) - 1) / 2), d = 19, h = d * 0.87, f = o.vx > 0 ? 1 : -1, H = (n - 1) * h, R0 = 20 + H * 0.72, yc = y + H * 0.16, tri = (r) => polyPts(x, yc, r, 3, -Math.PI / 2); comet(G, x, y + 4, f > 0 ? 0 : Math.PI, 190 + R0 * 1.6, R0 * 2.1 + 24, P); for (let k = 1; k < 4; k++) G.path(polyPts(x - f * k * 34, yc, R0 * (1.35 - k * 0.12), 3, -Math.PI / 2), 6, COL(k & 1 ? WH : P.l, 0.6 - k * 0.15), 1, 0, 0, true);
        G.poly(polyPts(x + 5, yc + 9, R0 * 1.42, 3, -Math.PI / 2), COL(SH, 0.24)); G.poly(tri(R0 * 1.56), COL(BK)); G.poly(tri(R0 * 1.42), COL(P.m)); G.path(tri(R0 * 1.42), 4, COL(P.m), 1, 16, COL(P.m, 0.7), true); G.poly(tri(R0 * 1.2), COL(P.l)); let c = 0; for (let r = 0; r < n; r++) for (let k = 0; k <= r; k++) { const X0 = x + (k - r / 2) * d, Y0 = y - H / 2 + r * h + 4, on = o.t * 2.2 > c++; if (on) { G.circle(X0, Y0, 7, COL(P.d), 0, 7, COL(0xfff0a0, 0.8)); G.circle(X0 - 1.5, Y0 - 1.5, 3.4, COL(0xffef9a)); } } bow(G, x, y, f > 0 ? 0 : Math.PI, R0 * 1.3 + 14, P, t, 0.9, 2); sc.num(String(T), x, y - R0 * 1.42 - 18, 30); break;
      }
      case K.SQ: square(sc, G, o, P, x); break;
      case K.PIG: { const c = CH[4].s1, w = o.c * U, key = o.ow ? 'b' : 'a'; for (let h = 0; h < o.d; h++) { const n = (o.b >> (3 * h)) & 7; for (let k = 0; k < n; k++) { const tx = o.a * U + (h + 0.5) * w + (k - (n - 1) / 2) * 34, s = ((h * 7 + k * 13) % 5) / 5; if (o.t < c.fall) { const u = cl((o.t - 2 - s * 3) / (c.fall - 2 - s * 3)); if (u <= 0) continue; const yy = lerp(-660 - s * 60, -20, u * u), xx = tx - o.e * (1 - u) * 150, an = Math.atan2(1280 * u, 150 * o.e); comet(G, xx, yy, an, 70 + 190 * u, 40, P, 0.9 * u); dove(sc, G, key, xx, yy, 1.4, o.e, o.e * (1.15 - 0.2 * u), -0.55 + 0.1 * Math.sin(t * 1.6 + k), cl(u * 6)); } else { const u = (o.t - c.fall) / 26; dove(sc, G, key, tx + o.e * u * (90 + s * 60) * (k & 1 ? 1 : -0.4), -20 - ez.in(u) * 330 - u * 40, 1.25, (k & 1 ? 1 : -1) * o.e, -0.3 * o.e, 0.7 * Math.sin(o.t * 1.1 + k * 2), 1 - u * u); } } } break; }
      case K.DCAST: { const on = Math.floor(o.t / 3) & 1; if (on) hoop(G, x, y, 34, 7, P.m, 1, 9); else G.arc(x, y, 34, 7, t * 0.2, 6.2832, COL(P.d), 6, COL(P.m, 0.5), 12, 0); G.circle(x, y, 22, COL(P.w)); sc.num(on ? '1' : '0', x, y, 30, { tint: on ? 0xffe08a : 0xd0d0d8 }); break; }
      case K.GIFT: { const a = cl(o.t / 10) * cl((SV.giftT - o.t) / 20) * (SV.giftT - o.t < 70 && (Math.floor(o.t / 5) & 1) ? 0.4 : 1), yy = -44 - 6 * Math.sin(o.t * 0.09) - 40 * (1 - ez.back(cl(o.t / 14))); G.blob(x, yy, 70, COL(0xffe9a8, 0.6 * a), 1.6); G.blob(x, yy, 60, COL(0xffd36a, 0.5 * a), 1.6, true); G.rect(x + 4, yy + 6, 52, 36, COL(0x12141c, 0.25 * a), 3); G.rect(x, yy, 52, 36, COL(0xfbf3df, a), 3); G.tri(x - 26, yy - 18, x + 26, yy - 18, x, yy + 6, COL(0xeadbb8, a)); G.line(x - 26, yy - 18, x, yy + 6, 2, COL(0xb79a5a, a)); G.line(x + 26, yy - 18, x, yy + 6, 2, COL(0xb79a5a, a)); G.circle(x, yy + 5, 8, COL(0xc03a2b, a)); sc.txt('+' + SV.giftHp, sc.st('b', 40, '#2c8a4e', '#ffffff', 5), x, yy - 36, 22, { a }); break; }
      case K.METEOR: { const T = SV.metTel; if (o.t > T - 34 && o.t < T) { const u = 1 - (T - o.t) / 34, f = o.v ? 1 : -1, xx = x - f * (1 - u) * 330, yy = lerp(-760, -18, u); comet(G, xx, yy, Math.atan2(742, 330 * f), 230, 66, { m: 0xff9a3a, l: 0xffd98a }); sstar(G, xx, yy, 36, t * 0.3, COL(BK)); sstar(G, xx, yy, 29, t * 0.3, COL(0xffe27a)); G.blob(xx, yy, 60, COL(0xffc65a, 0.7), 1.6, true); } break; }
      default: break;
    }
  }
}
export function sstar(G, x, y, r, rot, c, n = 5, k = 0.45) { for (let i = 0; i < n; i++) { const a = rot + (i / n) * TAU, h = Math.PI / n; G.tri(x, y, x + Math.cos(a - h) * r * k, y + Math.sin(a - h) * r * k, x + Math.cos(a) * r, y + Math.sin(a) * r, c, 4); G.tri(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a + h) * r * k, y + Math.sin(a + h) * r * k, c, 4); } }
function polyDraw(sc, G, g, o, P, x, y) { // lưỡi cưa đa giác đều: bám vào ai thì cứa từng cạnh
  const n = o.v ? 17 : 5, st = o.b === 1, t = o.t, f = o.vx > 0 ? 1 : -1; let r = o.v ? 58 : 50; if (st) { const v = sc.fig[1 - o.ow]; x = v.x; y = -v.y - 118; r = o.v ? 106 : 94; } const rot = -Math.PI / 2 + t * (st ? 0.24 : 0.13) * f, k = st ? 1 : cl(t / 6), p = polyPts(x, y, r, n, rot), N = o.v ? 17 : 10, tooth = (m, c, a) => { for (let i = 0; i < N; i++) { const q = rot + i * TAU / N, w = TAU / N * 0.4, e = r * (n === 5 && i & 1 ? 0.83 : 0.97); G.tri(x + Math.cos(q - w * f) * e, y + Math.sin(q - w * f) * e, x + Math.cos(q + w * f) * e, y + Math.sin(q + w * f) * e, x + Math.cos(q + w * f * 1.5) * (r + 21 * m), y + Math.sin(q + w * f * 1.5) * (r + 21 * m), COL(c, a), 5); } };
  if (!st) comet(G, x, y, f > 0 ? 0 : Math.PI, 190, r * 1.9, P, 0.9); if (k >= 1) { tooth(1.32, BK, 0.95); tooth(1, P.m, 1); tooth(0.55, P.l, 1); }
  if (!st) { G.poly(polyPts(x + 4, y + 7, r + 3, n, rot), COL(SH, 0.22)); G.poly(p, COL(P.w, 0.95)); for (let i = 0; i < n; i++) G.line(x, y, p[2 * i], p[2 * i + 1], 2, COL(P.d, 0.55)); } else for (let q = 1; q < 4; q++) G.path(polyPts(x, y, r - q * 11, n, rot - q * 0.16 * f), 4, COL(q & 1 ? P.l : P.m, 0.55 / q), 1, 0, 0, true);
  G.path(p, 15, COL(BK, 0.95), k, 0, 0, true); for (let i = 0; i < n; i++) { const j = (i + 1) % n, hot = st && i === (o.c - 1) % n, dn = st && i < o.c; if (i / n > k) break; G.line(p[2 * i], p[2 * i + 1], p[2 * j], p[2 * j + 1], hot ? 14 : 9, COL(hot ? 0xffe27a : dn ? shade(P.m, 0.72) : P.m), hot ? 18 : 9, COL(hot ? 0xffe27a : P.m, 0.6)); G.line(p[2 * i], p[2 * i + 1], p[2 * j], p[2 * j + 1], hot ? 6 : 3, COL(hot ? WH : P.l)); } for (let i = 0; i < n; i++) if (i / n <= k) G.circle(p[2 * i], p[2 * i + 1], o.v ? 5 : 7.5, COL(P.d));
  if (!st) { G.circle(x, y, 17, COL(BK)); G.circle(x, y, 14, COL(P.m)); sc.num(String(n), x, y, 26); } else sc.num(`${Math.min(n, o.c)}/${n}`, x, sc.top(y - r - 30, 160), 28, { tint: 0xd6ffe6 });
}
// khối vuông của chiêu cuối: từng ô đơn vị một
function square(sc, G, o, P, x) {
  const n = o.v, z = 42, w = n * z, five = n === 5, tel = o.aid2 > 0 && o.t < 24, k = tel ? ez.io(o.t / 24) : 1, f = o.d, x0 = x - w / 2, tl = tel ? 0 : Math.sin(o.t * 0.5) * 0.012;
  if (!tel) { const bx = f > 0 ? x0 : x0 + w; for (let q = 0; q < n + 1; q++) { const yy = -w * (q + 0.5) / (n + 1), l = 120 + ((q * 53 + o.t * 7) % 110), h = w / (n + 1); kite(G, bx + 20 * f, yy, bx - l * f, yy, h * 1.15, COL(BK, 0.42), 0.14); kite(G, bx + 20 * f, yy, bx - l * 0.92 * f, yy, h * 0.86, COL(q & 1 ? P.l : P.m, 0.9), 0.14, COL(P.m, 0.4)); kite(G, bx + 20 * f, yy, bx - l * 0.6 * f, yy, h * 0.3, COL(WH, 0.95), 0.14); } bow(G, x0 + w / 2, -w / 2, f > 0 ? 0 : Math.PI, w * 0.72, P, sc.t, 0.85, 2); } G.box(x0 + 8, -w + 10, w, w - 9, COL(SH, 0.25 * k));
  G.box(x0 - 8, -w - 8, w + 16, w + 8, COL(BK, five ? 0.6 : 1), 5); G.box(x0 - 3, -w - 3, w + 6, w + 3, COL(five ? 0x3a1009 : P.d, five ? 0.55 : 1), 3); let c = 0; const cols = [P.m, tint(P.m, 0.55, 0xf6a95a)];
  for (let r = 0; r < n; r++) for (let q = 0; q < n; q++, c++) { const on = !five || c < o.a, cx = x0 + (f > 0 ? q : n - 1 - q) * z + z / 2, cy = -z / 2 - r * z; if (!on) { G.rect(cx, cy, z - 8, z - 8, COL(P.l, 0.5 * k), 2, 1.6); continue; } let X1 = cx, Y1 = cy, rt = tl * (q - n / 2), s = z - 4; if (tel) { const h = (c * 37) % 11, u = cl(k * 1.7 - h * 0.06); X1 = lerp(cx - f * (160 + h * 26), cx, u); Y1 = lerp(cy - 90 - (h % 5) * 60, cy, u); rt = (1 - u) * 3 * (h & 1 ? 1 : -1); s *= 0.5 + 0.5 * u; } const hc = five ? cols[c < 9 ? 0 : 1] : cols[n === 3 ? 0 : 1]; G.rect(X1, Y1, s, s, COL((r + q) & 1 ? hc : shade(hc, 0.9), 1), 2, 0, rt); G.rect(X1 - 1, Y1 - s * 0.36, s * 0.8, 3, COL(WH, 0.35), 1, 0, rt); }
  if (five) { const E = [x0 - 6, 0, x0 - 6, -w - 6, x0 + w + 6, -w - 6, x0 + w + 6, 0]; if (o.a > 0) danger(G, E, sc.t, 8, false); else G.path(E, 4, COL(P.l), 1, 0, 0, false, 16, sc.t); sc.txt(o.a > 0 ? 'NHẢY!' : 'khối rỗng', sc.st('b', 50, '#ffffff', '#22252b', 6), x, -w - 34, o.a > 0 ? 30 + 4 * Math.sin(sc.t * 0.5) : 20); } else G.path([x0 - 3, 0, x0 - 3, -w - 3, x0 + w + 3, -w - 3, x0 + w + 3, 0], 4, COL(WH), 1, 8, COL(P.m, 0.5)); sc.math(n + '²', x, -w - (five ? 66 : 22), 34);
}

// ================= GẮN VỚI NGƯỜI =================
const TET = { v: [[0, 1.05, 0], [0.98, -0.55, 0], [-0.49, -0.55, 0.85], [-0.49, -0.55, -0.85]], e: [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]] }, CUB = { v: [], e: [] };
for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) CUB.v.push([a * 0.66, b * 0.78, c * 0.66]); for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) CUB.e.push([i, i | b]);
const BRK = { 0: [5, 3, 4], 1: [0, 5, 7, 10, 3] };
function shield(sc, G, p, f, P, back) {
  const Q = p.shV ? CUB : TET, nmax = p.shV ? 5 : 3, lost = nmax - p.sh, a = sc.t * 0.035, z = 128, cy = -f.y - 112, V = Q.v.map(([x, y, w]) => { const X1 = x * Math.cos(a) + w * Math.sin(a), Z1 = -x * Math.sin(a) + w * Math.cos(a), Y1 = y * 0.97 - Z1 * 0.22, Z2 = Z1 * 0.97 + y * 0.22; return [f.x + X1 * z * (1 + Z2 * 0.12), cy - Y1 * z * (1 + Z2 * 0.12), Z2]; });
  const low = p.shT < 40 && (Math.floor(p.shT / 4) & 1), al = low ? 0.4 : 1, gone = new Set(BRK[p.shV].slice(0, lost)); if (back) { G.blob(f.x, cy, 175, COL(P.m, 0.3 * al), 1.4); G.circle(f.x, cy, z * 1.06 + 3 * Math.sin(sc.t * 0.12), COL(P.l, 0.5 * al), 5, 12, COL(P.m, 0.5 * al)); }
  Q.e.forEach(([i, j], k) => { const A = V[i], B = V[j], zz = A[2] + B[2]; if ((zz < 0) !== back) return; if (gone.has(k)) { dash(G, A[0], A[1], B[0], B[1], 2, P.l, 0.55 * al, 0, 12); return; } if (back) { G.line(A[0], A[1], B[0], B[1], 9, COL(BK, 0.6 * al)); G.line(A[0], A[1], B[0], B[1], 5, COL(P.l, al)); } else { G.line(A[0] + 3, A[1] + 5, B[0] + 3, B[1] + 5, 13, COL(SH, 0.22 * al)); G.line(A[0], A[1], B[0], B[1], 14, COL(BK, 0.95 * al)); G.line(A[0], A[1], B[0], B[1], 9, COL(P.m, al), 10, COL(P.m, 0.6 * al)); G.line(A[0], A[1], B[0], B[1], 3.6, COL(WH, al)); } });
  V.forEach((A) => { if ((A[2] < 0) === back) node(G, A[0], A[1], back ? 5 : 9, P.d, al); }); if (!back) sc.math(`V−E+F = ${p.shV ? 8 : 4}−${(p.shV ? 12 : 6) - lost}+${(p.shV ? 6 : 4) - lost} = 2`, f.x, sc.top(cy - z - 40, 146), 21, { a: 0.95 * al });
}
export function selfBack(sc, G, g, i) {
  const p = g.p[i], f = sc.fig[i], P = sc.pal[i], y = -f.y; if (p.sh > 0) shield(sc, G, p, f, P, true);
  if (p.flick > 0) aura(sc, G, f, P, ((p.flickN + 1) & 1) === 1, p.flick, false); if (p.tog > 0) aura(sc, G, f, sc.pal[1 - i], guardOff(p), p.tog, true);
  if (p.nomul > 0) { const a = cl(p.nomul / 20), r = 66 + 4 * Math.sin(sc.t * 0.1); G.rect(f.x, y - 104, r * 2, r * 2, COL(P.m, 0.55 * a), 2, 3, sc.t * 0.012); const c = Math.cos(sc.t * 0.012 + 0.785), s = Math.sin(sc.t * 0.012 + 0.785); dash(G, f.x - c * r * 1.41, y - 104 - s * r * 1.41, f.x + c * r * 1.41, y - 104 + s * r * 1.41, 3, P.m, 0.8 * a, sc.t, 14); }
  if (p.st === S.ATK && p.ch === 0 && p.mv === M.S1) tri345(sc, G, p, f, P);
}
function aura(sc, G, f, P, off, left, guard) { const y = -f.y - 110, a = cl(left / 14) * 0.95, r = 104; G.blob(f.x, y, 150, COL(P.m, off ? 0.1 : 0.26), 1.4); if (!off) { G.circle(f.x, y, r, COL(BK, 0.75 * a), 14); G.circle(f.x, y, r, COL(P.m, a), 9, 14, COL(P.m, 0.6 * a)); G.circle(f.x, y, r + 3, COL(P.l, a), 2.6); for (let k = 0; k < 6; k++) { const q = sc.t * 0.05 + k * TAU / 6; kite(G, f.x + Math.cos(q) * (r + 6), y + Math.sin(q) * (r + 6), f.x + Math.cos(q) * (r + 30), y + Math.sin(q) * (r + 30), 13, COL(P.m, a), 0.25); } } else G.arc(f.x, y, r, 6, sc.t * 0.04, 6.2832, COL(P.d, a), 0, 0, 22, 0); sc.math(guard ? (off ? 'D = 0' : 'D = 1') : off ? 'x ∈ ℚ' : 'x ∉ ℚ', f.x, y - r - 20, 24, { a, c: off ? '#7a7a86' : '#7d5306' }); }
// tam giác 3, 4, 5 dưới đường bay
function tri345(sc, G, p, f, P) {
  const s = CH[0].s1.s, x0 = X(p.aux), fc = p.face, A = [x0, -14], B = [x0 + 180 * fc, -14], C = [x0 + 180 * fc, -254], k = cl(p.mf / s), live = p.mph === 0 ? p.mf - s : 99, fade = p.mph === 0 ? 1 : p.mph === 1 ? cl(1 - p.mf / 22) : 0; if (fade <= 0) return;
  G.poly([...A, ...B, ...C], COL(P.l, 0.45 * fade)); for (const [a, b, q] of [[A, B, 0], [B, C, 0.25], [A, C, 0.45]]) { const u = cl((k - q) / 0.5); dash(G, a[0], a[1], lerp(a[0], b[0], u), lerp(a[1], b[1], u), 4.4, P.d, 0.95 * fade, 0, 14); }
  G.path([B[0] - 18 * fc, B[1], B[0] - 18 * fc, B[1] - 18, B[0], B[1] - 18], 3, COL(P.d, fade));
  if (live > 0) { if (p.mvv) { const u = cl(live / 15); bold(G, [A[0], A[1], lerp(A[0], C[0], u), lerp(A[1], C[1], u)], 17, P, fade); } else { const u = cl(live / 9), v = cl((live - 9) / 12); bold(G, v > 0 ? [A[0], A[1], B[0], B[1], B[0], lerp(B[1], C[1], v)] : [A[0], A[1], lerp(A[0], B[0], u), A[1]], 17, P, fade); } }
  const h = (n, x, y, on) => sc.math(n, x, y, on ? 58 : 30, { a: fade * cl(k * 2 - 0.6), c: on ? '#c4302f' : '#22252b' }); h('3', (A[0] + B[0]) / 2, 14, !p.mvv && live > 0 && live <= 9); h('4', B[0] + 26 * fc, (B[1] + C[1]) / 2, !p.mvv && live > 9 && live < 40); h('5', (A[0] + C[0]) / 2 - 26 * fc, (A[1] + C[1]) / 2 - 14, p.mvv && live > 0 && live < 40);
}
const arrow = (G, x0, y0, x1, y1, w, hex, a = 1, gl = 6) => { const d = Math.hypot(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / d, v = (y1 - y0) / d, h = w * 2.6, ex = x1 - u * h, ey = y1 - v * h; strip(G, x0, y0, ex, ey, w, hex, a, gl); G.tri(x1 + 3, y1 + 4, ex - v * h * 0.72 + 3, ey + u * h * 0.72 + 4, ex + v * h * 0.72 + 3, ey - u * h * 0.72 + 4, COL(0x12141c, 0.2 * a)); G.tri(x1 + u * 5, y1 + v * 5, ex - v * h * 0.9 - u * 3, ey + u * h * 0.9 - v * 3, ex + v * h * 0.9 - u * 3, ey - u * h * 0.9 - v * 3, COL(WH, a)); G.tri(x1, y1, ex - v * h * 0.66, ey + u * h * 0.66, ex + v * h * 0.66, ey - u * h * 0.66, COL(hex, a)); };
export { arrow };
export function selfFront(sc, G, g, i) {
  const p = g.p[i], o = g.p[1 - i], f = sc.fig[i], P = sc.pal[i], Q = sc.pal[1 - i], fc = p.face, y = -f.y, hy = y + f.rig.headAt[1] - (p.ch === 2 ? 92 : 44), t = sc.t; if (p.sh > 0) shield(sc, G, p, f, P, false); if (EXTRA[p.ch] && EXTRA[p.ch].self) EXTRA[p.ch].self(sc, G, g, i, p, f, P);
  if (p.st === S.ATK) {
    if (p.ch === 0 && p.mv === M.S1 && p.mph === 0 && p.mf > CH[0].s1.s) { const lv = p.mf - CH[0].s1.s, v = p.mvv ? Math.atan2(-240, 180 * fc) : lv <= 9 ? (fc > 0 ? 0 : Math.PI) : -Math.PI / 2, cx = f.x, cy = y - 112, ux = Math.cos(v), uy = Math.sin(v); for (const [h, l, w] of [[-62, 170, 22], [0, 240, 40], [58, 190, 24]]) comet(G, cx - uy * h - ux * 26, cy + ux * h - uy * 26, v, l, w, P, 0.85); bow(G, cx + ux * 14, cy + uy * 14, v, 104, P, t, 1, 2); } // sao chổi bay theo cạnh tam giác
    if (p.ch === 0 && p.mv === M.S3 && p.mph === 0) { const c = CH[0].s3, on = p.mf >= 2 && p.mf < 2 + c.act, a = on ? 1 : cl(1 - (p.mf - 2 - c.act) / 10) * 0.6, r = 92, x0 = f.x - r, y0 = y - 104 - r; if (a > 0) { if (on) { const q = [x0, y0, x0 + 2 * r, y0, x0 + 2 * r, y0 + 2 * r, x0, y0 + 2 * r]; G.poly(q, COL(P.l, 0.28)); bold(G, q, 13, P, 1, true); } dash(G, x0, y0 + 2 * r, x0 + 2 * r, y0, 5, P.d, a, t, 15); sc.math('1', f.x, y0 + 2 * r + 20, 24, { a }); sc.math('1', x0 - 16, y - 104, 24, { a }); sc.fm('rt2', f.x + 18, y - 136, 26, { a }); } }
    if (p.ch === 2 && p.mv === M.S2) { const s = p.mvv ? CH[2].s2.sE : CH[2].s2.sW, n = p.mvv ? 17 : 5; if (p.mf < s) { const k = p.mf / s, x = f.x + 95 * fc, yy = y - 130, r = p.mvv ? 56 : 48; G.arc(x, yy, r + 9, 2, -Math.PI / 2, 6.2832 * cl(k * 1.6), COL(P.d, 0.7)); const pp = polyPts(x, yy, r, n, -Math.PI / 2); G.path(pp, 13, COL(BK), cl(k * 1.5 - 0.4), 0, 0, true); G.path(pp, 8, COL(P.m), cl(k * 1.5 - 0.4), 10, COL(P.m, 0.5), true); const a = -Math.PI / 2 + 6.2832 * cl(k * 1.6), tx = x + Math.cos(a) * (r + 8), ty = yy + Math.sin(a) * (r + 8), ax = (x + tx) / 2 + 10, ay = Math.min(yy, ty) - 74; strip(G, ax, ay, x, yy, 4, 0xc9a24a); strip(G, ax, ay, tx, ty, 4, 0xc9a24a); node(G, ax, ay, 6, P.d); } }
    if (p.ch === 3 && p.mv === M.S2 && p.mph === 0) guardVec(sc, G, p, f, P, y);
    if (p.ch === 3 && p.mv === M.S1 && p.mph >= 1 && p.mph <= 3) { const n = 1 << p.mph, gap = p.mph === 1 ? 4 : 3, k = Math.floor((p.mf - 1) / gap), x = f.x + 66 * fc; for (let q = 0; q < Math.min(n, 8); q++) { const age = k - q; if (age < 0 || age > 3) continue; const yy = y - 128 + (((q * 37) % 5) * 9 - 22), xx = x + 34 * fc - age * 6 * fc, a = 0.95 - age * 0.24, z = 27 - age * 3; kite(G, xx + 20 * fc, yy, xx - (120 - age * 14) * fc, yy, 40 * a, COL(BK, 0.55 * a), 0.18); kite(G, xx + 20 * fc, yy, xx - (112 - age * 14) * fc, yy, 28 * a, COL(P.l, a), 0.18, COL(P.m, 0.5 * a)); G.circle(xx, yy, z + 4, COL(BK, a)); G.circle(xx, yy, z, COL(q & 1 ? P.m : P.l, a)); for (let j = 0; j < 3; j++) G.line(xx + 6 * fc, yy - 11 + j * 11, xx + (z - 5) * fc, yy - 11 + j * 11, 3.4, COL(P.d, a)); } sc.math(`${Math.min(k + 1, n)} / ${n}`, x + 6 * fc, sc.top(y - 300, 170), 38, { c: '#3d2360' }); }
    if (p.ch === 3 && p.mv === M.U && p.mph === 0) { const c = CH[3].u, k = cl(p.mf / c.s), a = p.mf > c.s + 4 ? cl(1 - (p.mf - c.s - 4) / 10) : 1; if (a > 0) equalArms(sc, G, f.x, fc, p.mf, c.s, a, P); if (a > 0) danger(G, [f.x + 50 * fc, -14, f.x + 180 * fc * k + 50 * fc * (1 - k), -14, f.x + 180 * fc * k + 50 * fc * (1 - k), -226, f.x + 50 * fc, -226], t, 6); }
  }
  if (p.st === S.DASH && p.ch === 3 && p.mph === 0 && p.sf >= 3) { bow(G, f.x + 12 * fc, y - 112, fc > 0 ? 0 : Math.PI, 92, P, t, 1, 2); }
  if (p.ch === 4 && p.st === S.DASH) { const x0 = X(p.aux), k = p.sf; if (k < 14) drawer(G, x0, P, cl(k / 4) * cl((14 - k) / 5)); if (k > 11) drawer(G, f.x, P, cl((k - 11) / 4) * cl((24 - k) / 6)); }
  if (p.ch === 4 && p.blk >= CH[4].sure) { const h = f.rig.hand, x = f.x + h[0] * f.turn, yy = y + h[1]; G.blob(x, yy, 46 + 8 * Math.sin(t * 0.3), COL(0xffe08a, 0.75), 1.4); G.blob(x, yy, 54, COL(0xffc23a, 0.8), 1.4, true); sstar(G, x, yy, 17, t * 0.06, COL(WH), 4, 0.3); }
  // dấu trên người đối thủ
  let tag = 0; const put = (k, a) => { const x = f.x + (tag * 50 - (p.m32 > 0 && p.m43 > 0 ? 25 : 0)), yy = hy - 26 - 3 * Math.sin(t * 0.13 + tag); G.circle(x + 2, yy + 4, 21, COL(0x12141c, 0.22 * a)); G.circle(x, yy, 21, COL(Q.w, a)); G.circle(x, yy, 21, COL(Q.m, a), 3, 5, COL(Q.m, 0.4 * a)); sc.fm(k, x, yy, 15, { o: null, a }); tag++; }; if (p.m32 > 0) put('n32', p.m32 < 30 && (p.m32 >> 2) & 1 ? 0.35 : 1); if (p.m43 > 0) put('n43', p.m43 < 30 && (p.m43 >> 2) & 1 ? 0.35 : 1);
  if (p.rev > 0) { const yy = hy + 8, a = cl(p.rev / 12); for (let k = 0; k < 2; k++) { const an = t * 0.12 + k * Math.PI; G.oval(f.x, yy, 48, 15, 0, COL(Q.m, 0.7 * a), 3); const x = f.x + Math.cos(an) * 48, z = Math.sin(an) * 15; G.tri(x - 9, yy + z - 8, x - 9, yy + z + 8, x + 9 * -Math.sign(Math.sin(an) || 1), yy + z, COL(Q.d, a)); } sc.math('×(−1)', f.x, yy - 30, 24, { a, c: '#16325c' }); }
  if (p.orbT > 0) { const k = p.orbT / CH[3].s3.orb, r = 20 + Math.sqrt(p.orb) * 2.4, yy = hy - 40 - r * 0.6 + 4 * Math.sin(t * 0.1), pl = 1 + (p.orbT < 30 ? 0.1 * Math.sin(t) : 0); G.line(f.x, yy + r, f.x, y - 120, 2, COL(Q.d, 0.6)); G.circle(f.x + 5, yy + 8, r * pl, COL(0x12141c, 0.25)); G.circle(f.x, yy, r * pl + 5, COL(BK)); G.circle(f.x, yy, r * pl, COL(Q.m), 0, 18, COL(Q.m, 0.65)); for (const s of [-0.62, 0, 0.62]) G.oval(f.x, yy, Math.max(1.5, r * pl * Math.abs(Math.sin(t * 0.02 + s * 2.4))), r * pl, 0, COL(Q.l, 0.5), 2); G.arc(f.x, yy, r * pl + 11, 10, -Math.PI / 2, 6.2832 * k, COL(BK)); G.arc(f.x, yy, r * pl + 11, 6, -Math.PI / 2, 6.2832 * k, COL(p.orbT < 60 ? 0xffd23a : WH)); sc.num(String(p.orb), f.x, yy, 22 + Math.min(16, p.orb * 0.08)); }
  if (p.splitT > 0) { const a = cl(p.splitT / 16); for (const s of [-1, 1]) { G.arc(f.x + s * 6, y - 108, 102, 12, s > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI, COL(BK, 0.7 * a)); G.arc(f.x + s * 6, y - 108, 102, 7, s > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI, COL(P.m, a), 9, COL(P.m, 0.5 * a)); } dash(G, f.x, y - 214, f.x, y - 8, 2.4, P.d, 0.7 * a, t, 14); }
  let q = 0; const due = [0, 1, 2, 3].filter((k) => p['pD' + k] > 0); for (const k of due) { const d = p['pD' + k], T = p['pT' + k], x = f.x + (q - (due.length - 1) / 2) * 50, yy = hy - 20; G.circle(x + 2, yy + 3, 21, COL(0x12141c, 0.25)); G.circle(x, yy, 21, COL(P.w)); G.arc(x, yy, 21, 5, -Math.PI / 2, 6.2832 * T / CH[3].s3.split, COL(T < 40 ? 0xd8452a : P.m)); sc.num(String(d), x, yy, d > 99 ? 16 : 20); q++; }
  if (p.st === S.HSTUN && p.sp === 1) for (let k = 0; k < 3; k++) { const a = t * 0.11 + k * TAU / 3; sstar(G, f.x + Math.cos(a) * 36, hy + 18 + Math.sin(a) * 10, 9, t * 0.1, COL(0xffd23a)); }
  if (p.ch === 2 && p.linkT > 0) link(sc, G, p, o, f, sc.fig[1 - i], P);
  if (g.p[0].ch === 2 || g.p[1].ch === 2) primeTag(sc, G, p, f, hy, tag || p.rev || p.orbT || q);
}
function drawer(G, x, P, k) { const h = 74 * ez.back(k); G.box(x - 46 + 5, -h - 4, 92, h + 8, COL(0x12141c, 0.25 * k), 3); G.box(x - 46, -h - 12, 92, h, COL(P.d, 1), 3); G.box(x - 40, -h - 6, 80, Math.max(0, h - 14), COL(P.l, 1), 2); if (h > 34) { G.circle(x, -h / 2 - 10, 7, COL(P.d)); } }
function primeTag(sc, G, p, f, hy, up) { const v = PRIMES[p.prime], one = v % 4 === 1, side = p.ch === 2 ? -p.face * 74 : 0, X = f.x + side, y = side ? hy + 86 : hy - (up ? 62 : 14), c = one ? 0xd8772a : 0x2b5fa6; G.line(X, y + 13, X, y + 26, 2, COL(INK, 0.5)); G.rect(X + 2, y + 4, 34, 26, COL(0x12141c, 0.2), 5); G.rect(X, y, 34, 26, COL(WH), 5); G.rect(X, y, 34, 26, COL(c), 5, 2.6); sc.math(String(v), X, y + 1, 21, { o: null, ow: 0 }); }
function link(sc, G, p, o, a, b, P) { // dấu + dây liền, dấu − dây chéo nhau
  const k = cl(p.linkT / 14), t = sc.t, A = [a.x, -a.y - 130], B = [b.x, -b.y - 130], N = 18; const S1 = (s, hex, w) => { let px = A[0], py = A[1]; for (let i = 1; i <= N; i++) { const u = i / N, x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u) + Math.sin(u * Math.PI * (p.linkS ? 3 : 1) + (p.linkS ? 0 : 0)) * (p.linkS ? 26 * s : 34 + 5 * Math.sin(t * 0.14)) ; G.line(px + 2, py + 4, x + 2, y + 4, w, COL(0x12141c, 0.16 * k)); G.line(px, py, x, y, w + 6, COL(BK, 0.8 * k)); G.line(px, py, x, y, w + 1, COL(hex, k), 9, COL(hex, 0.55 * k)); px = x; py = y; } };
  if (p.linkS) { S1(1, P.m, 4); S1(-1, 0xc0392b, 4); } else S1(1, P.m, 5); const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 + (p.linkS ? 0 : 36), u = (t * 0.03) % 1; G.circle(mx + 2, my + 4, 24, COL(0x12141c, 0.22 * k)); G.circle(mx, my, 27, COL(BK, k)); G.circle(mx, my, 24, COL(P.w, k)); G.circle(mx, my, 24, COL(p.linkS ? 0xc0392b : P.m, k), 5); sc.num(p.linkS ? '−' : '+', mx, my, 34, { a: k }); G.circle(lerp(A[0], B[0], u), lerp(A[1], B[1], u) + (p.linkS ? Math.sin(u * Math.PI * 3) * 26 : Math.sin(u * Math.PI) * 34), 6, COL(0xffe27a, k), 0, 10, COL(0xffe27a, 0.7 * k)); G.arc(mx, my, 31, 4, -Math.PI / 2, 6.2832 * p.linkT / CH[2].s3.dur, COL(P.d, k)); void o;
}
export const GV = [[1, 0], [0.707, -0.707], [0, -1]];
function guardVec(sc, G, p, f, P, y) { // tấm chắn vectơ: xoay về hướng đòn đánh tới
  const c = CH[3].s2, on = p.mf >= 2 && p.mf < 2 + c.act, a = on ? 1 : cl(1 - (p.mf - 2 - c.act) / 12) * 0.5; if (a <= 0) return; const v = GV[p.sp] || GV[0], cx = f.x + 26 * p.face, cy = y - 122, an = Math.atan2(v[1], v[0] * p.face), o = { b: 1 }, z = 1 + 0.03 * Math.sin(sc.t * 0.8);
  crescent(G, cx + 4, cy + 7, 96 * z, an - 0.95, 1.9, 40, COL(SH, 0.24 * a), o); crescent(G, cx, cy, 96 * z, an - 0.95, 1.9, 42, COL(BK, 0.95 * a), o); crescent(G, cx, cy, 96 * z, an - 0.95, 1.9, 33, COL(P.m, a), o, COL(P.m, 0.6 * a)); crescent(G, cx, cy, 98 * z, an - 0.95, 1.9, 19, COL(P.l, a), o); crescent(G, cx, cy, 101 * z, an - 0.95, 1.9, 8, COL(WH, a), o);
  if (on) arrow(G, cx, cy, cx + v[0] * 128 * p.face, cy + v[1] * 128, 11, P.m, 1, 11); sc.fm('cs', f.x - 20 * p.face, cy - 162, 18, { a });
}

// ================= HẠT BAY THEO CHIÊU =================
// gọi mỗi khung vẽ: tia lửa, mực, bụi rơi lại sau những thứ đang bay hay đang trượt
export function trails(sc, g, dt) {
  const F = sc.fx, on = (r) => Math.random() < r * dt * (sc.opt.q > 0 ? 1 : 0.45), dust = sc.stage.dust || 0xe8dfc8;
  for (let i = 0; i < NO; i++) {
    const o = g.o[i]; if (!o.k) continue; const P = sc.pal[o.ow], x = X(o.x), y = Y(o.y), d = o.vx > 0 ? 1 : -1, E = EXTRA[g.p[o.ow] ? g.p[o.ow].ch : -1]; if (E && E.tick) E.tick(sc, g, o, P);
    if ((o.k === K.NOTE || o.k === K.RING || o.k === K.TRI || (o.k === K.POLY && o.b !== 1)) && on(0.7)) F.p(x - d * R(10, 40), y + R(-26, 26), -d * R(2, 7), R(-2, 2), { k: 6, c: Math.random() < 0.5 ? P.l : P.m, s: R(2, 3.4), w: R(5, 9), life: R(10, 18), g: 0, dr: 0.92, fl: 0 });
    if (o.k === K.POLY && o.b === 1 && on(0.9)) { const v = sc.fig[1 - o.ow], q = R(0, TAU), r = o.v ? 104 : 92, a = q + 1.6 * d, s = R(8, 15); F.p(v.x + Math.cos(q) * r, -v.y - 118 + Math.sin(q) * r, Math.cos(a) * s, Math.sin(a) * s, { k: 6, c: Math.random() < 0.6 ? 0xffe27a : P.l, s: R(2, 3), w: R(4, 7), life: R(9, 16), g: 0.3, dr: 0.9, fl: 0 }); }
    if (o.k === K.SQ && !(o.aid2 > 0 && o.t < 24)) { const f = o.d, bx = x - f * o.v * 21; if (on(0.8)) F.smoke(bx, 1, dust, 0.9, -f); if (on(0.22)) F.rubble(bx + f * o.v * 30, 1, [shade(dust, 0.72), P.d], 0.8); if (on(0.09)) F.crack(bx + f * 30, 0.5, { life: 60 }); }
  }
  for (let i = 0; i < 2; i++) { // bị đẩy lùi hay đang trượt trên sàn thì tóe bụi dưới gót
    const p = g.p[i], f = sc.fig[i]; if (!f || p.y > 0 || p.stop > 0) continue; const v = Math.abs(f.vx); if ((p.st === S.HSTUN || p.st === S.BSTUN) && v > 1.6 && on(0.5)) F.smoke(f.x, 1, dust, 0.5 + Math.min(0.6, v * 0.05), Math.sign(f.vx)); else if ((p.st === S.DASH || (p.st === S.ATK && v > 7)) && on(0.45)) F.smoke(f.x - Math.sign(f.vx) * 26, 1, dust, 0.8, -Math.sign(f.vx));
  }
}
