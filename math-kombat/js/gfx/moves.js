// Mỗi chiêu trông thế nào. Ba nhịp: nét đứt báo trước, nét đậm lúc có hiệu lực, rồi tan thành giấy vụn.
// Hình vẽ khớp với vùng trúng thật trong sim.js. 1 ô = 60 đơn vị vẽ = 1200 đơn vị luật.
import { COL } from './gl.js';
import { TAU, ez, cl, lerp, R, shade, tint, strip, dash, hoop, node, danger, dangerRing, polyPts } from './fx.js';
import { S, M, K, EV, PH, NC } from '../core/const.js';
import { CH, UNI, SV, PRIMES } from '../core/data.js';
import { guardOff } from '../core/sim.js';
import { NO } from '../core/state.js';

const INK = 0x22252b, WH = 0xffffff, X = (v) => v / 20, Y = (v) => -v / 20, U = 60;
const own = (g, k, ow) => { for (let i = 0; i < NO; i++) if (g.o[i].k === k && g.o[i].ow === ow) return g.o[i]; return null; };
const each = (g, k, f) => { for (let i = 0; i < NO; i++) { const o = g.o[i]; if (o.k === k) f(o); } };
export const PEN = { m: 0, l: 0 };

// chim câu của Dirichlet
export function dove(sc, G, key, x, y, z, face, rot, flap, a = 1) {
  const m = sc.atlas.map, b = m[key + 'dvb'], w = m[key + 'dvw']; if (!b) { bird(G, x, y, z, face, flap, a); return; }
  const c = COL(WH, a); G.sprite(w, x, y - 3 * z, rot - 0.2 - flap, z * face, z, COL(0xd9cfb8, a)); G.shadow(b, x + 3, y + 5, rot, z * face, z, COL(0x12141c, 0.2 * a), 2); G.sprite(b, x, y, rot, z * face, z, c); G.sprite(w, x - 2 * face, y - 3 * z, rot + 0.3 + flap * 1.4, z * face, z, c);
}
function bird(G, x, y, z, face, flap, a) { const c = COL(0xfbf6ea, a); G.oval(x, y, 18 * z, 8 * z, 0, c); G.tri(x - 6 * z, y, x + 10 * z, y, x - 8 * face * z, y - (10 + 26 * flap) * z, c); }

// ================= TRÊN MẶT SÀN =================
export function floorObjects(sc, G, g) {
  each(g, K.BELL, (o) => bellFloor(sc, G, g, o)); each(g, K.PIG, (o) => pigFloor(sc, G, o)); each(g, K.COL, (o) => colFloor(sc, G, g, o)); each(g, K.MINE, (o) => mineFloor(sc, G, o));
  each(g, K.METEOR, (o) => { const P = sc.pal[0], t = o.t, x = X(o.x), a = cl(t / 12) * (t > SV.metTel ? 1 - (t - SV.metTel) / 24 : 1), hot = t / SV.metTel; void P; sc.floorQuad(x - 30, x + 30, 0xffe9a8, 0.25 * a + 0.35 * a * hot); const c = sc.fp(x, 0.5); G.oval(c[0], c[1], 54, 20, 0, COL(0xffffff, 0.8 * a), 3); G.arc(c[0], c[1], 1, 1, 0, 0, 0); G.oval(c[0], c[1], 54 * (1 - hot * 0.75), 20 * (1 - hot * 0.75), 0, COL(0xd8772a, a), 3.5); sc.math(String(o.a), c[0], c[1] - 1, 24, { a, c: '#8a4a12' }); });
}
function colFloor(sc, G, g, o) {
  const P = sc.pal[o.ow], c = CH[2].s1, t = o.t, on = t >= c.wait, a = on ? cl(1 - (t - c.wait - c.act) / 12) : cl(t / 5), m = o.v ? 6 : 4;
  const base = sc.fp(o.b * U + 30, 0.5); sc.floorQuad(o.b * U, o.b * U + U, P.m, 0.5 * a); sc.math(String(o.b + 1), base[0], base[1], 25, { a, c: '#0f4030' });
  for (let q = 0; q < NC; q++) if ((o.a >> q) & 1) { const k = cl((t - Math.abs(q - o.b) * 0.6) / 5) * a; sc.floorQuad(q * U, q * U + U, P.m, (on ? 0.75 : 0.28 + 0.24 * Math.sin(t * 0.7)) * k); const p = sc.fp(q * U + 30, 0.5); sc.math(String(q + 1), p[0], p[1], 25 + (on ? 6 : 0), { a: k, c: '#0f4030' }); }
  void m;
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
  const k = cl(mf / s), L = 40 + 106 * ez.out3(k), gap = lerp(92, 30, ez.io(k)), y = -128, x0 = x + 34 * d, x1 = x0 + L * d, w = 15 + 5 * k, gl = COL(P.m, (0.35 + 0.5 * k) * a);
  for (const q of [-1, 1]) { G.line(x0, y + q * gap / 2, x1, y + q * gap / 2, w + 7, COL(0x2a1640, a)); G.line(x0, y + q * gap / 2, x1, y + q * gap / 2, w, COL(q < 0 ? P.l : P.m, a), 12, gl); }
  for (let q = 0; q < 3; q++) { const r = 210 * (1 - ((k * 1.6 + q / 3) % 1)); G.circle(x, -112, r + 40, COL(P.l, 0.75 * a * (1 - r / 230)), 4, 8, COL(P.m, 0.4 * a)); }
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
  each(g, K.COL, (o) => { // cột đồng dư: nét đứt báo trước, dải giấy dựng lên khi trúng
    const P = sc.pal[o.ow], c = CH[2].s1, t = o.t, m = o.v ? 6 : 4, r = (o.b + 1) % m;
    for (let q = 0; q < NC; q++) if ((o.a >> q) & 1) {
      const x = q * U + 30, dl = Math.abs(q - o.b) * 0.5;
      if (t < c.wait) { const k = cl((t - dl) / 6); for (const s of [-24, 24]) dash(G, x + s, -14, x + s, -14 - 560 * k, 2.6, P.d, 0.75, -t * 1.6, 17); const y = -70 - 30 * ez.out(k); G.circle(x + 2, y + 4, 21 * k, COL(0x12141c, 0.2)); G.circle(x, y, 21 * k, COL(P.w)); G.circle(x, y, 21 * k, COL(P.m), 3); if (k > 0.4) sc.math(String(q + 1), x, y + 1, 25, { o: '#ffffff', ow: 1 }); continue; }
      const u = t - c.wait, h = 660 * ez.out3(cl(u / 4)), f = cl(1 - (u - c.act) / 12), w = 58 * (u < c.act ? 1 + 0.08 * Math.sin(u * 2.2) : f); if (w < 1) continue; const cw = o.v ? shade(P.m, 0.82) : P.m;
      G.box(x - w / 2 + 6, -h - 12, w, h, COL(0x12141c, 0.22 * f), 3); G.box(x - w / 2, -h - 14, w, h, COL(WH, f), 3); G.box(x - w * 0.36, -h - 14, w * 0.72, h, COL(cw, f)); G.box(x - w * 0.12, -h - 14, w * 0.24, h, COL(P.l, f)); if (u < c.act) { G.blobE(x, -h / 2, 90, h * 0.7, COL(P.m, 0.55 * f), 1.4, true); }
      for (let k = 1; k < 5; k++) { const y = -14 - ((k * 140 + t * 9) % 640); if (-y < h) sc.math('≡', x, y, 26, { a: 0.9 * f, c: '#ffffff', o: null, ow: 0 }); }
    }
    if (t < c.wait + 6) { const p = sc.fig[o.ow]; sc.math(`${o.b + 1} ≡ ${r}  (mod ${m})`, p.x, -p.y - 276, 26, { a: cl(t / 5) * cl((c.wait + 6 - t) / 5) }); }
  });
}
// O, G, H thẳng hàng; H xa gấp ba và nổ gấp đôi
function ogh(sc, G, o) {
  const P = sc.pal[o.ow], c = CH[1].s2, t = o.t, x0 = X(o.x), xg = X(o.a), xh = X(o.b), y = -13, end = c.delay + c.seg, a = cl((end - t) / 18), out = o.b < 0 || o.b > NC * 1200, kg = cl(t / 4), kh = cl((t - 3) / (c.delay - 8));
  strip(G, x0, y, lerp(x0, xg, kg), y, 5, P.m, a, 4); if (t < c.delay) dash(G, xg, y, lerp(xg, xh, kh), y, 4, P.m, a, -t * 1.5, 18); else strip(G, xg, y, xh, y, 5, P.m, a, 3);
  // vạch chia: OG một phần, GH hai phần bằng nhau
  for (const [u, n] of [[(x0 + xg) / 2, 1], [(xg + xh) / 2, 1]]) for (let k = 0; k < (u === (x0 + xg) / 2 ? 1 : 2); k++) if (kh > 0.6) { const X0 = u + (k - 0.5 * (n > 1)) * 7 + (u > (x0 + xg) / 2 === xh > x0 && k ? 7 : 0); G.line(X0, y - 9, X0, y + 9, 3, COL(P.d, a)); }
  node(G, x0, y, 6, P.d, a); sc.math('O', x0, y - 26, 28, { a }); if (kg >= 1) { node(G, xg, y, 7, P.m, a); if (t > 14) sc.math('G', xg, y - 27, 28, { a }); }
  if (out) return; const R0 = 84;
  if (t < c.delay) { const q = cl((t - 6) / 10); if (q > 0) { for (let k = 0; k < 3; k++) { const yy = -60 - k * 110; G.arc(xh, yy, R0 * q, 3.4, t * 0.05 * (k & 1 ? -1 : 1), 6.2832, COL(P.d, 0.75 * (1 - k * 0.2)), 0, 0, 14, 0); } const w = 1 - (t / c.delay); G.circle(xh, -60, R0 * (0.25 + w * 0.9), COL(P.m, 0.75), 3.4, 4, COL(P.m, 0.3)); sc.math('H', xh, y - 28, 32, { a: q }); node(G, xh, y, 8, P.d, q); } } else { node(G, xh, y, 9, P.m, a); if (t > c.delay + 14) sc.math('H', xh, y - 30, 32, { a }); }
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
    const o = g.o[i]; if (o.k === 0) continue; const P = sc.pal[o.ow], x = X(o.x), y = Y(o.y);
    switch (o.k) {
      case K.NOTE: { // dây đàn rung với đúng số bụng sóng của quãng
        const n = o.v ? 4 : 3, x0 = X(o.x - o.vx * o.t), L = x - x0, N = 30, am = 13 * Math.sin(t * 1.15) * cl(o.t / 6), e = Math.max(0, 1 - o.t / 40); let px = x0, py = y;
        for (let k = 1; k <= N; k++) { const u = k / N, qx = x0 + L * u, qy = y + Math.sin(u * n * Math.PI) * am * (0.4 + u * 0.6); G.line(px, py, qx, qy, 4.6, COL(WH, 0.75 * (0.3 + 0.7 * u))); G.line(px, py, qx, qy, 2.2, COL(P.d, (0.25 + 0.75 * u))); px = qx; py = qy; }
        for (let k = 0; k < 4; k++) { const r = 12 + ((k * 13 + t * 1.5) % 52); hoop(G, x, y, r, 3.2, k & 1 ? P.l : P.m, (1 - r / 66) * 0.95, 3); } G.circle(x + 2, y + 4, 24, COL(0x12141c, 0.22)); G.circle(x, y, 24, COL(P.w)); G.circle(x, y, 24, COL(P.m), 4, 7, COL(P.m, 0.5)); sc.fm(o.v ? 'n43' : 'n32', x, y, 17, { o: null }); void e; break;
      }
      case K.RING: { // đường tròn đơn vị, kim quay 90 độ hoặc 180 độ
        const f = o.vx > 0 ? 1 : -1, r = 46, tg = o.v ? Math.PI : Math.PI / 2, q = (o.t % 22) / 22, th = tg * ez.io(cl(q * 1.25)); for (let k = 1; k < 4; k++) G.circle(x - f * k * 17, y, r - k * 5, COL(P.m, 0.3 - k * 0.07), 5);
        G.circle(x, y, r, COL(P.w, 0.45)); for (let k = 0; k < 12; k++) { const a1 = k * TAU / 12 + 0.0, a2 = Math.min(th, k * TAU / 12); if (a2 < a1 || a1 > th) break; } const seg = 10; for (let k = 0; k < seg; k++) { const a = (th * k) / seg, b = (th * (k + 1)) / seg; G.tri(x, y, x + Math.cos(-a) * r * f, y + Math.sin(-a) * r, x + Math.cos(-b) * r * f, y + Math.sin(-b) * r, COL(P.l, 0.85), 0); }
        hoop(G, x, y, r, 6, P.m, 1, 9); G.line(x - r - 10, y, x + r + 10, y, 1.8, COL(P.d, 0.8)); G.line(x, y - r - 10, x, y + r + 10, 1.8, COL(P.d, 0.8)); strip(G, x, y, x + Math.cos(-th) * r * f, y + Math.sin(-th) * r, 4.5, P.d); node(G, x + Math.cos(-th) * r * f, y + Math.sin(-th) * r, 6, o.v ? 0xd8452a : P.m); sc.fm(o.v ? 'e180' : 'e90', x, y - r - 24, 19); break;
      }
      case K.POLY: polyDraw(sc, G, g, o, P, x, y); break;
      case K.TRI: { // tam giác điểm
        const T = o.a, n = Math.round((Math.sqrt(8 * T + 1) - 1) / 2), d = 19, h = d * 0.87, f = o.vx > 0 ? 1 : -1, H = (n - 1) * h, R0 = 20 + H * 0.72; for (let k = 1; k < 5; k++) G.poly(polyPts(x - f * k * 20, y + 4, R0 * (1.18 - k * 0.12), 3, -Math.PI / 2), COL(P.m, 0.22 - k * 0.045));
        const pp = polyPts(x, y + H * 0.16, R0 * 1.3, 3, -Math.PI / 2); G.poly(polyPts(x + 5, y + 7 + H * 0.16, R0 * 1.3, 3, -Math.PI / 2), COL(0x12141c, 0.2)); G.poly(pp, COL(P.l, 0.92)); G.path(pp, 5, COL(P.m), 1, 9, COL(P.m, 0.5), true); let c = 0; for (let r = 0; r < n; r++) for (let k = 0; k <= r; k++) { const X0 = x + (k - r / 2) * d, Y0 = y - H / 2 + r * h + 4, on = o.t * 2.2 > c++; if (on) { G.circle(X0, Y0, 6.4, COL(P.d), 0, 7, COL(0xfff0a0, 0.8)); G.circle(X0 - 1.5, Y0 - 1.5, 3, COL(0xffef9a)); } } sc.num(String(T), x, y - R0 * 1.3 - 14, 26); break;
      }
      case K.SQ: square(sc, G, o, P, x); break;
      case K.PIG: { const c = CH[4].s1, w = o.c * U, key = o.ow ? 'b' : 'a'; for (let h = 0; h < o.d; h++) { const n = (o.b >> (3 * h)) & 7; for (let k = 0; k < n; k++) { const tx = o.a * U + (h + 0.5) * w + (k - (n - 1) / 2) * 34, s = ((h * 7 + k * 13) % 5) / 5; if (o.t < c.fall) { const u = cl((o.t - 2 - s * 3) / (c.fall - 2 - s * 3)); if (u <= 0) continue; const yy = lerp(-660 - s * 60, -20, u * u), xx = tx - o.e * (1 - u) * 150; dove(sc, G, key, xx, yy, 1.15, o.e, o.e * (1.15 - 0.2 * u), -0.55 + 0.1 * Math.sin(t * 1.6 + k), cl(u * 6)); G.line(xx - o.e * 10, yy - 30, xx - o.e * 34, yy - 100, 3, COL(WH, 0.4 * u)); } else { const u = (o.t - c.fall) / 26; dove(sc, G, key, tx + o.e * u * (90 + s * 60) * (k & 1 ? 1 : -0.4), -20 - ez.in(u) * 330 - u * 40, 1.05, (k & 1 ? 1 : -1) * o.e, -0.3 * o.e, 0.7 * Math.sin(o.t * 1.1 + k * 2), 1 - u * u); } } } break; }
      case K.DCAST: { const on = Math.floor(o.t / 3) & 1; if (on) hoop(G, x, y, 34, 7, P.m, 1, 9); else G.arc(x, y, 34, 7, t * 0.2, 6.2832, COL(P.d), 6, COL(P.m, 0.5), 12, 0); G.circle(x, y, 22, COL(P.w)); sc.num(on ? '1' : '0', x, y, 30, { tint: on ? 0xffe08a : 0xd0d0d8 }); break; }
      case K.GIFT: { const a = cl(o.t / 10) * cl((SV.giftT - o.t) / 20) * (SV.giftT - o.t < 70 && (Math.floor(o.t / 5) & 1) ? 0.4 : 1), yy = -44 - 6 * Math.sin(o.t * 0.09) - 40 * (1 - ez.back(cl(o.t / 14))); G.blob(x, yy, 70, COL(0xffe9a8, 0.6 * a), 1.6); G.blob(x, yy, 60, COL(0xffd36a, 0.5 * a), 1.6, true); G.rect(x + 4, yy + 6, 52, 36, COL(0x12141c, 0.25 * a), 3); G.rect(x, yy, 52, 36, COL(0xfbf3df, a), 3); G.tri(x - 26, yy - 18, x + 26, yy - 18, x, yy + 6, COL(0xeadbb8, a)); G.line(x - 26, yy - 18, x, yy + 6, 2, COL(0xb79a5a, a)); G.line(x + 26, yy - 18, x, yy + 6, 2, COL(0xb79a5a, a)); G.circle(x, yy + 5, 8, COL(0xc03a2b, a)); sc.txt('+' + SV.giftHp, sc.st('b', 40, '#2c8a4e', '#ffffff', 5), x, yy - 36, 22, { a }); break; }
      case K.METEOR: { const T = SV.metTel; if (o.t > T - 34 && o.t < T) { const u = 1 - (T - o.t) / 34, f = o.v ? 1 : -1, xx = x - f * (1 - u) * 330, yy = lerp(-760, -18, u); for (let k = 0; k < 7; k++) { const q = k / 7; G.line(xx - f * q * 90, yy - q * 200, xx - f * (q + 0.16) * 90, yy - (q + 0.16) * 200, 15 * (1 - q), COL(k < 2 ? 0xfff4c8 : 0xffc65a, 0.8 * (1 - q)), 8, COL(0xffb040, 0.5 * (1 - q))); } sstar(G, xx, yy, 24, t * 0.3, COL(0xffe27a)); G.blob(xx, yy, 60, COL(0xffc65a, 0.7), 1.6, true); } break; }
      default: break;
    }
  }
}
export function sstar(G, x, y, r, rot, c, n = 5, k = 0.45) { for (let i = 0; i < n; i++) { const a = rot + (i / n) * TAU, h = Math.PI / n; G.tri(x, y, x + Math.cos(a - h) * r * k, y + Math.sin(a - h) * r * k, x + Math.cos(a) * r, y + Math.sin(a) * r, c, 4); G.tri(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a + h) * r * k, y + Math.sin(a + h) * r * k, c, 4); } }
function polyDraw(sc, G, g, o, P, x, y) {
  const n = o.v ? 17 : 5, st = o.b === 1, t = o.t; let r = o.v ? 56 : 48; if (st) { const v = sc.fig[1 - o.ow]; x = v.x; y = -v.y - 118; r = o.v ? 104 : 92; } const rot = -Math.PI / 2 + t * (st ? 0.17 : 0.08) * (o.vx > 0 ? 1 : -1), p = polyPts(x, y, r, n, rot), k = st ? 1 : cl(t / 6);
  if (!st) { G.poly(p, COL(P.w, 0.35)); G.circle(x, y, r + 9, COL(P.d, 0.5), 1.6); for (let i = 0; i < n; i += o.v ? 1 : 1) G.line(x, y, p[2 * i], p[2 * i + 1], 1.3, COL(P.d, 0.45)); } else for (let q = 1; q < 3; q++) G.path(polyPts(x, y, r + q * 9, n, rot - q * 0.12), 3, COL(P.m, 0.3 / q), 1, 0, 0, true);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, hot = st && i === (o.c - 1) % n, dn = st && i < o.c; if (i / n > k) break; strip(G, p[2 * i], p[2 * i + 1], p[2 * j], p[2 * j + 1], hot ? 9 : 6, hot ? 0xffe27a : dn ? shade(P.m, 0.75) : P.m, 1, hot ? 14 : 6); } for (let i = 0; i < n; i++) if (i / n <= k) G.circle(p[2 * i], p[2 * i + 1], o.v ? 4 : 6, COL(P.d)); if (!st) { G.circle(x, y, 4, COL(P.d)); sc.num(String(n), x, y, 26); } else sc.num(`${Math.min(n, o.c)}/${n}`, x, y - r - 18, 24, { tint: 0xd6ffe6 });
}
// khối vuông của chiêu cuối: từng ô đơn vị một
function square(sc, G, o, P, x) {
  const n = o.v, z = 42, w = n * z, five = n === 5, tel = o.aid2 > 0 && o.t < 24, k = tel ? ez.io(o.t / 24) : 1, f = o.d, x0 = x - w / 2, tl = tel ? 0 : Math.sin(o.t * 0.5) * 0.012;
  if (!tel) for (let q = 1; q < 4; q++) G.box(x0 - f * q * 26, -w, w, w - 2, COL(P.m, 0.18 - q * 0.04)); G.box(x0 + 7, -w + 9, w, w - 9, COL(0x12141c, 0.25 * k));
  G.box(x0 - 3, -w - 3, w + 6, w + 3, COL(five ? 0x3a1009 : P.d, five ? 0.55 : 1), 3); let c = 0; const cols = [P.m, tint(P.m, 0.55, 0xf6a95a)];
  for (let r = 0; r < n; r++) for (let q = 0; q < n; q++, c++) { const on = !five || c < o.a, cx = x0 + (f > 0 ? q : n - 1 - q) * z + z / 2, cy = -z / 2 - r * z; if (!on) { G.rect(cx, cy, z - 8, z - 8, COL(P.l, 0.5 * k), 2, 1.6); continue; } let X1 = cx, Y1 = cy, rt = tl * (q - n / 2), s = z - 4; if (tel) { const h = (c * 37) % 11, u = cl(k * 1.7 - h * 0.06); X1 = lerp(cx - f * (160 + h * 26), cx, u); Y1 = lerp(cy - 90 - (h % 5) * 60, cy, u); rt = (1 - u) * 3 * (h & 1 ? 1 : -1); s *= 0.5 + 0.5 * u; } const hc = five ? cols[c < 9 ? 0 : 1] : cols[n === 3 ? 0 : 1]; G.rect(X1, Y1, s, s, COL((r + q) & 1 ? hc : shade(hc, 0.9), 1), 2, 0, rt); G.rect(X1 - 1, Y1 - s * 0.36, s * 0.8, 3, COL(WH, 0.35), 1, 0, rt); }
  if (five) { const E = [x0 - 6, 0, x0 - 6, -w - 6, x0 + w + 6, -w - 6, x0 + w + 6, 0]; if (o.a > 0) danger(G, E, sc.t, 8, false); else G.path(E, 4, COL(P.l), 1, 0, 0, false, 16, sc.t); sc.txt(o.a > 0 ? 'NHẢY!' : 'khối rỗng', sc.st('b', 50, '#ffffff', '#22252b', 6), x, -w - 34, o.a > 0 ? 30 + 4 * Math.sin(sc.t * 0.5) : 20); } else G.path([x0 - 3, 0, x0 - 3, -w - 3, x0 + w + 3, -w - 3, x0 + w + 3, 0], 4, COL(WH), 1, 8, COL(P.m, 0.5)); sc.math(n + '²', x, -w - (five ? 66 : 22), 34);
}

// ================= GẮN VỚI NGƯỜI =================
const TET = { v: [[0, 1.05, 0], [0.98, -0.55, 0], [-0.49, -0.55, 0.85], [-0.49, -0.55, -0.85]], e: [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]] }, CUB = { v: [], e: [] };
for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) CUB.v.push([a * 0.66, b * 0.78, c * 0.66]); for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) CUB.e.push([i, i | b]);
const BRK = { 0: [5, 3, 4], 1: [0, 5, 7, 10, 3] };
function shield(sc, G, p, f, P, back) {
  const Q = p.shV ? CUB : TET, nmax = p.shV ? 5 : 3, lost = nmax - p.sh, a = sc.t * 0.035, z = 128, cy = -f.y - 112, V = Q.v.map(([x, y, w]) => { const X1 = x * Math.cos(a) + w * Math.sin(a), Z1 = -x * Math.sin(a) + w * Math.cos(a), Y1 = y * 0.97 - Z1 * 0.22, Z2 = Z1 * 0.97 + y * 0.22; return [f.x + X1 * z * (1 + Z2 * 0.12), cy - Y1 * z * (1 + Z2 * 0.12), Z2]; });
  const low = p.shT < 40 && (Math.floor(p.shT / 4) & 1), al = low ? 0.4 : 1, gone = new Set(BRK[p.shV].slice(0, lost)); if (back) G.blob(f.x, cy, 160, COL(P.m, 0.16 * al), 1.5);
  Q.e.forEach(([i, j], k) => { const A = V[i], B = V[j], zz = A[2] + B[2]; if ((zz < 0) !== back) return; if (gone.has(k)) { dash(G, A[0], A[1], B[0], B[1], 2, P.l, 0.55 * al, 0, 12); return; } strip(G, A[0], A[1], B[0], B[1], back ? 4 : 7, back ? P.l : WH, al, back ? 0 : 7, P.m); });
  V.forEach((A) => { if ((A[2] < 0) === back) node(G, A[0], A[1], back ? 5 : 7, P.d, al); }); if (!back) sc.math(`V−E+F = ${p.shV ? 8 : 4}−${(p.shV ? 12 : 6) - lost}+${(p.shV ? 6 : 4) - lost} = 2`, f.x, sc.top(cy - z - 40, 146), 21, { a: 0.95 * al });
}
export function selfBack(sc, G, g, i) {
  const p = g.p[i], f = sc.fig[i], P = sc.pal[i], y = -f.y, o = g.p[1 - i]; if (p.sh > 0) shield(sc, G, p, f, P, true);
  if (p.flick > 0) aura(sc, G, f, P, ((p.flickN + 1) & 1) === 1, p.flick, false); if (p.tog > 0) aura(sc, G, f, sc.pal[1 - i], guardOff(p), p.tog, true);
  if (p.nomul > 0) { const a = cl(p.nomul / 20), r = 66 + 4 * Math.sin(sc.t * 0.1); G.rect(f.x, y - 104, r * 2, r * 2, COL(P.m, 0.55 * a), 2, 3, sc.t * 0.012); const c = Math.cos(sc.t * 0.012 + 0.785), s = Math.sin(sc.t * 0.012 + 0.785); dash(G, f.x - c * r * 1.41, y - 104 - s * r * 1.41, f.x + c * r * 1.41, y - 104 + s * r * 1.41, 3, P.m, 0.8 * a, sc.t, 14); }
  if (p.st === S.ATK && p.ch === 0 && p.mv === M.S1) tri345(sc, G, p, f, P); void o; void UNI;
}
function aura(sc, G, f, P, off, left, guard) { const y = -f.y - 110, a = cl(left / 14) * 0.95, r = 104; G.blob(f.x, y, 150, COL(P.m, off ? 0.1 : 0.26), 1.4); if (!off) hoop(G, f.x, y, r, 6, P.m, a, 8); else G.arc(f.x, y, r, 6, sc.t * 0.04, 6.2832, COL(P.d, a), 0, 0, 22, 0); sc.math(guard ? (off ? 'D = 0' : 'D = 1') : off ? 'x ∈ ℚ' : 'x ∉ ℚ', f.x, y - r - 20, 24, { a, c: off ? '#7a7a86' : '#7d5306' }); }
// tam giác 3, 4, 5 dưới đường bay
function tri345(sc, G, p, f, P) {
  const s = CH[0].s1.s, x0 = X(p.aux), fc = p.face, A = [x0, -14], B = [x0 + 180 * fc, -14], C = [x0 + 180 * fc, -254], k = cl(p.mf / s), live = p.mph === 0 ? p.mf - s : 99, fade = p.mph === 0 ? 1 : p.mph === 1 ? cl(1 - p.mf / 22) : 0; if (fade <= 0) return;
  G.poly([...A, ...B, ...C], COL(P.l, 0.34 * fade)); for (const [a, b, q] of [[A, B, 0], [B, C, 0.25], [A, C, 0.45]]) { const u = cl((k - q) / 0.5); dash(G, a[0], a[1], lerp(a[0], b[0], u), lerp(a[1], b[1], u), 3, P.d, 0.9 * fade, 0, 14); }
  G.path([B[0] - 18 * fc, B[1], B[0] - 18 * fc, B[1] - 18, B[0], B[1] - 18], 3, COL(P.d, fade));
  if (live > 0) { if (p.mvv) { const u = cl(live / 15); strip(G, A[0], A[1], lerp(A[0], C[0], u), lerp(A[1], C[1], u), 9, P.m, fade, 12); } else { const u = cl(live / 9), v = cl((live - 9) / 12); strip(G, A[0], A[1], lerp(A[0], B[0], u), A[1], 9, P.m, fade, 12); if (v > 0) strip(G, B[0], B[1], B[0], lerp(B[1], C[1], v), 9, P.m, fade, 12); } }
  const h = (n, x, y, on) => sc.math(n, x, y, on ? 40 : 28, { a: fade * cl(k * 2 - 0.6), c: on ? '#c4302f' : '#22252b' }); h('3', (A[0] + B[0]) / 2, 14, !p.mvv && live > 0 && live <= 9); h('4', B[0] + 26 * fc, (B[1] + C[1]) / 2, !p.mvv && live > 9 && live < 40); h('5', (A[0] + C[0]) / 2 - 26 * fc, (A[1] + C[1]) / 2 - 14, p.mvv && live > 0 && live < 40);
}
const arrow = (G, x0, y0, x1, y1, w, hex, a = 1, gl = 6) => { const d = Math.hypot(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / d, v = (y1 - y0) / d, h = w * 2.6, ex = x1 - u * h, ey = y1 - v * h; strip(G, x0, y0, ex, ey, w, hex, a, gl); G.tri(x1 + 3, y1 + 4, ex - v * h * 0.72 + 3, ey + u * h * 0.72 + 4, ex + v * h * 0.72 + 3, ey - u * h * 0.72 + 4, COL(0x12141c, 0.2 * a)); G.tri(x1 + u * 5, y1 + v * 5, ex - v * h * 0.9 - u * 3, ey + u * h * 0.9 - v * 3, ex + v * h * 0.9 - u * 3, ey - u * h * 0.9 - v * 3, COL(WH, a)); G.tri(x1, y1, ex - v * h * 0.66, ey + u * h * 0.66, ex + v * h * 0.66, ey - u * h * 0.66, COL(hex, a)); };
export { arrow };
export function selfFront(sc, G, g, i) {
  const p = g.p[i], o = g.p[1 - i], f = sc.fig[i], P = sc.pal[i], Q = sc.pal[1 - i], fc = p.face, y = -f.y, hy = y + f.rig.headAt[1] - (p.ch === 2 ? 92 : 44), t = sc.t; if (p.sh > 0) shield(sc, G, p, f, P, false);
  if (p.st === S.ATK) {
    if (p.ch === 0 && p.mv === M.S3 && p.mph === 0) { const c = CH[0].s3, on = p.mf >= 2 && p.mf < 2 + c.act, a = on ? 1 : cl(1 - (p.mf - 2 - c.act) / 10) * 0.6, r = 92, x0 = f.x - r, y0 = y - 104 - r; if (a > 0) { if (on) { for (const [a0, b0, a1, b1] of [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]]) strip(G, x0 + a0 * 2 * r, y0 + b0 * 2 * r, x0 + a1 * 2 * r, y0 + b1 * 2 * r, 6, P.m, 1, 9); } dash(G, x0, y0 + 2 * r, x0 + 2 * r, y0, 3.4, P.d, a, t, 15); sc.math('1', f.x, y0 + 2 * r + 20, 24, { a }); sc.math('1', x0 - 16, y - 104, 24, { a }); sc.fm('rt2', f.x + 18, y - 136, 26, { a }); } }
    if (p.ch === 2 && p.mv === M.S2) { const s = p.mvv ? CH[2].s2.sE : CH[2].s2.sW, n = p.mvv ? 17 : 5; if (p.mf < s) { const k = p.mf / s, x = f.x + 95 * fc, yy = y - 130, r = p.mvv ? 56 : 48; G.arc(x, yy, r + 9, 2, -Math.PI / 2, 6.2832 * cl(k * 1.6), COL(P.d, 0.7)); const pp = polyPts(x, yy, r, n, -Math.PI / 2); G.path(pp, 5, COL(P.m), cl(k * 1.5 - 0.4), 6, COL(P.m, 0.4), true); const a = -Math.PI / 2 + 6.2832 * cl(k * 1.6), tx = x + Math.cos(a) * (r + 8), ty = yy + Math.sin(a) * (r + 8), ax = (x + tx) / 2 + 10, ay = Math.min(yy, ty) - 74; strip(G, ax, ay, x, yy, 4, 0xc9a24a); strip(G, ax, ay, tx, ty, 4, 0xc9a24a); node(G, ax, ay, 6, P.d); } }
    if (p.ch === 3 && p.mv === M.S2 && p.mph === 0) guardVec(sc, G, p, f, P, y);
    if (p.ch === 3 && p.mv === M.S1 && p.mph >= 1 && p.mph <= 3) { const n = 1 << p.mph, gap = p.mph === 1 ? 4 : 3, k = Math.floor((p.mf - 1) / gap), x = f.x + 66 * fc; for (let q = 0; q < Math.min(n, 8); q++) { const age = k - q; if (age < 0 || age > 3) continue; const yy = y - 128 + (((q * 37) % 5) * 9 - 22), xx = x + 34 * fc - age * 6 * fc, a = 0.85 - age * 0.24; G.circle(xx, yy, 18, COL(P.l, a)); G.circle(xx, yy, 18, COL(P.d, a), 3); G.line(xx - 40 * fc, yy, xx - 18 * fc, yy, 9 * a, COL(WH, a * 0.8)); } sc.math(`${Math.min(k + 1, n)} / ${n}`, x + 6 * fc, sc.top(y - 300, 170), 30, { c: '#3d2360' }); }
    if (p.ch === 3 && p.mv === M.U && p.mph === 0) { const c = CH[3].u, k = cl(p.mf / c.s), rx = f.x + (60 + 120 * 0.5) * fc, a = p.mf > c.s + 4 ? cl(1 - (p.mf - c.s - 4) / 10) : 1; if (a > 0) equalArms(sc, G, f.x, fc, p.mf, c.s, a, P); if (a > 0) danger(G, [f.x + 50 * fc, -14, f.x + 180 * fc * k + 50 * fc * (1 - k), -14, f.x + 180 * fc * k + 50 * fc * (1 - k), -226, f.x + 50 * fc, -226], t, 6); void rx; }
  }
  if (p.st === S.DASH && p.ch === 3 && p.mph === 0 && p.sf >= 3) { G.arc(f.x + 20 * fc, y - 110, 92, 9, fc > 0 ? -1 : Math.PI - 1, 2, COL(P.l, 0.9), 10, COL(P.m, 0.6)); }
  if (p.ch === 4 && p.st === S.DASH) { const x0 = X(p.aux), k = p.sf; if (k < 14) drawer(G, x0, P, cl(k / 4) * cl((14 - k) / 5)); if (k > 11) drawer(G, f.x, P, cl((k - 11) / 4) * cl((24 - k) / 6)); }
  if (p.ch === 4 && p.blk >= CH[4].sure) { const h = f.rig.hand, x = f.x + h[0] * f.turn, yy = y + h[1]; G.blob(x, yy, 46 + 8 * Math.sin(t * 0.3), COL(0xffe08a, 0.75), 1.4); G.blob(x, yy, 54, COL(0xffc23a, 0.8), 1.4, true); sstar(G, x, yy, 17, t * 0.06, COL(WH), 4, 0.3); }
  // dấu trên người đối thủ
  let tag = 0; const put = (k, a) => { const x = f.x + (tag * 50 - (p.m32 > 0 && p.m43 > 0 ? 25 : 0)), yy = hy - 26 - 3 * Math.sin(t * 0.13 + tag); G.circle(x + 2, yy + 4, 21, COL(0x12141c, 0.22 * a)); G.circle(x, yy, 21, COL(Q.w, a)); G.circle(x, yy, 21, COL(Q.m, a), 3, 5, COL(Q.m, 0.4 * a)); sc.fm(k, x, yy, 15, { o: null, a }); tag++; }; if (p.m32 > 0) put('n32', p.m32 < 30 && (p.m32 >> 2) & 1 ? 0.35 : 1); if (p.m43 > 0) put('n43', p.m43 < 30 && (p.m43 >> 2) & 1 ? 0.35 : 1);
  if (p.rev > 0) { const yy = hy + 8, a = cl(p.rev / 12); for (let k = 0; k < 2; k++) { const an = t * 0.12 + k * Math.PI; G.oval(f.x, yy, 48, 15, 0, COL(Q.m, 0.7 * a), 3); const x = f.x + Math.cos(an) * 48, z = Math.sin(an) * 15; G.tri(x - 9, yy + z - 8, x - 9, yy + z + 8, x + 9 * -Math.sign(Math.sin(an) || 1), yy + z, COL(Q.d, a)); } sc.math('×(−1)', f.x, yy - 30, 24, { a, c: '#16325c' }); }
  if (p.orbT > 0) { const k = p.orbT / CH[3].s3.orb, r = 20 + Math.sqrt(p.orb) * 2.4, yy = hy - 40 - r * 0.6 + 4 * Math.sin(t * 0.1), pl = 1 + (p.orbT < 30 ? 0.1 * Math.sin(t) : 0); G.line(f.x, yy + r, f.x, y - 120, 2, COL(Q.d, 0.6)); G.circle(f.x + 5, yy + 8, r * pl, COL(0x12141c, 0.25)); G.circle(f.x, yy, r * pl, COL(Q.m), 0, 12, COL(Q.m, 0.45)); for (const s of [-0.62, 0, 0.62]) G.oval(f.x, yy, Math.max(1.5, r * pl * Math.abs(Math.sin(t * 0.02 + s * 2.4))), r * pl, 0, COL(Q.l, 0.5), 2); G.arc(f.x, yy, r * pl + 8, 5, -Math.PI / 2, 6.2832 * k, COL(WH)); sc.num(String(p.orb), f.x, yy, 22 + Math.min(16, p.orb * 0.08)); }
  if (p.splitT > 0) { const a = cl(p.splitT / 16); for (const s of [-1, 1]) G.arc(f.x + s * 6, y - 108, 100, 5, s > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI, COL(P.m, 0.9 * a), 6, COL(P.m, 0.35 * a)); dash(G, f.x, y - 214, f.x, y - 8, 2.4, P.d, 0.7 * a, t, 14); }
  let q = 0; const due = [0, 1, 2, 3].filter((k) => p['pD' + k] > 0); for (const k of due) { const d = p['pD' + k], T = p['pT' + k], x = f.x + (q - (due.length - 1) / 2) * 50, yy = hy - 20; G.circle(x + 2, yy + 3, 21, COL(0x12141c, 0.25)); G.circle(x, yy, 21, COL(P.w)); G.arc(x, yy, 21, 5, -Math.PI / 2, 6.2832 * T / CH[3].s3.split, COL(T < 40 ? 0xd8452a : P.m)); sc.num(String(d), x, yy, d > 99 ? 16 : 20); q++; }
  if (p.st === S.HSTUN && p.sp === 1) for (let k = 0; k < 3; k++) { const a = t * 0.11 + k * TAU / 3; sstar(G, f.x + Math.cos(a) * 36, hy + 18 + Math.sin(a) * 10, 9, t * 0.1, COL(0xffd23a)); }
  if (p.ch === 2 && p.linkT > 0) link(sc, G, p, o, f, sc.fig[1 - i], P);
  if (g.p[0].ch === 2 || g.p[1].ch === 2) primeTag(sc, G, p, f, hy, tag || p.rev || p.orbT || q);
}
function drawer(G, x, P, k) { const h = 74 * ez.back(k); G.box(x - 46 + 5, -h - 4, 92, h + 8, COL(0x12141c, 0.25 * k), 3); G.box(x - 46, -h - 12, 92, h, COL(P.d, 1), 3); G.box(x - 40, -h - 6, 80, Math.max(0, h - 14), COL(P.l, 1), 2); if (h > 34) { G.circle(x, -h / 2 - 10, 7, COL(P.d)); } }
function primeTag(sc, G, p, f, hy, up) { const v = PRIMES[p.prime], one = v % 4 === 1, side = p.ch === 2 ? -p.face * 74 : 0, X = f.x + side, y = side ? hy + 86 : hy - (up ? 62 : 14), c = one ? 0xd8772a : 0x2b5fa6; G.line(X, y + 13, X, y + 26, 2, COL(INK, 0.5)); G.rect(X + 2, y + 4, 34, 26, COL(0x12141c, 0.2), 5); G.rect(X, y, 34, 26, COL(WH), 5); G.rect(X, y, 34, 26, COL(c), 5, 2.6); sc.math(String(v), X, y + 1, 21, { o: null, ow: 0 }); }
function link(sc, G, p, o, a, b, P) { // dấu + dây liền, dấu − dây chéo nhau
  const k = cl(p.linkT / 14), t = sc.t, A = [a.x, -a.y - 130], B = [b.x, -b.y - 130], N = 18; const S1 = (s, hex, w) => { let px = A[0], py = A[1]; for (let i = 1; i <= N; i++) { const u = i / N, x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u) + Math.sin(u * Math.PI * (p.linkS ? 3 : 1) + (p.linkS ? 0 : 0)) * (p.linkS ? 26 * s : 34 + 5 * Math.sin(t * 0.14)) ; G.line(px + 2, py + 4, x + 2, y + 4, w, COL(0x12141c, 0.16 * k)); G.line(px, py, x, y, w + 3, COL(WH, 0.85 * k)); G.line(px, py, x, y, w, COL(hex, k), 6, COL(hex, 0.4 * k)); px = x; py = y; } };
  if (p.linkS) { S1(1, P.m, 4); S1(-1, 0xc0392b, 4); } else S1(1, P.m, 5); const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 + (p.linkS ? 0 : 36), u = (t * 0.03) % 1; G.circle(mx + 2, my + 4, 24, COL(0x12141c, 0.22 * k)); G.circle(mx, my, 24, COL(P.w, k)); G.circle(mx, my, 24, COL(p.linkS ? 0xc0392b : P.m, k), 4); sc.num(p.linkS ? '−' : '+', mx, my, 34, { a: k }); G.circle(lerp(A[0], B[0], u), lerp(A[1], B[1], u) + (p.linkS ? Math.sin(u * Math.PI * 3) * 26 : Math.sin(u * Math.PI) * 34), 6, COL(0xffe27a, k), 0, 10, COL(0xffe27a, 0.7 * k)); G.arc(mx, my, 31, 4, -Math.PI / 2, 6.2832 * p.linkT / CH[2].s3.dur, COL(P.d, k)); void o;
}
const GV = [[1, 0], [0.707, -0.707], [0, -1]];
function guardVec(sc, G, p, f, P, y) { const c = CH[3].s2, on = p.mf >= 2 && p.mf < 2 + c.act, a = on ? 1 : cl(1 - (p.mf - 2 - c.act) / 12) * 0.5; if (a <= 0) return; const v = GV[p.sp] || GV[0], cx = f.x + 26 * p.face, cy = y - 122; for (let k = 0; k < 3; k++) { const an = Math.atan2(v[1], v[0] * p.face) - 0.7; G.arc(cx, cy, 78 + k * 13, 5 - k, an, 1.4, COL(k ? P.l : WH, (0.95 - k * 0.25) * a), 6, COL(P.m, 0.5 * a)); } if (on) arrow(G, cx, cy, cx + v[0] * 112 * p.face, cy + v[1] * 112, 8, P.m, 1, 9); sc.fm('cs', f.x - 20 * p.face, cy - 150, 17, { a }); }

// ================= SỰ KIỆN =================
const ODD = { 3: '(3, 4, 5)', 5: '(5, 12, 13)', 7: '(7, 24, 25)' };
export function onEvent(sc, g, e) {
  const F = sc.fx, G = sc.g, p = e.p >= 0 && e.p < 2 ? g.p[e.p] : null, f = p ? sc.fig[e.p] : null, P = p ? sc.pal[e.p] : sc.pal[0], Q = p ? sc.pal[1 - e.p] : sc.pal[1], st = sc.stage;
  switch (e.t) {
    case EV.HIT: {
      const cls = e.d, dmg = e.c, x = X(e.a), y = Y(e.b), hold = cls >= 4 && cls <= 6, big = dmg >= 55 || cls === 2; if (cls === 9) { f.fl = 4; f.fc = 0xffe0a0; F.star(x, y, 40, 0xe8a23a); F.num(x, y - 30, String(dmg), sc.st('b', 60, '#ffd27a', '#5a2f06', 6), 30); sc.shake(6); break; } if (cls === 8) { F.num(x, y, String(dmg), sc.st('b', 60, '#ffffff', '#3d2360', 6), 24); break; }
      f.fl = big ? 6 : 4; f.fc = big ? 0xffffff : 0xfff2e6; if (hold) { F.star(x + R(-26, 26), y + R(-40, 40), 17, Q.m, { life: 8, n: 6 }); F.burst(x, y, 2, [Q.l, Q.m, WH], { v0: 3, v1: 8 }); if (dmg > 0) F.num(x + R(-20, 20), y - 60, String(dmg), sc.st('b', 60, '#ffffff', '#22252b', 6), 19, { life: 26 }); sc.shake(2); break; }
      const s = 30 + Math.min(70, dmg * 0.55); F.star(x, y, s, cls === 2 ? 0xffb52a : Q.m, { n: big ? 11 : 8, life: big ? 18 : 13 }); F.rays(x, y, s * 0.7, s * (big ? 3 : 2.1), big ? 14 : 8, cls ? Q.l : WH, big ? 15 : 10, big ? 8 : 5); F.burst(x, y, Math.round(5 + dmg * 0.13), [P.m, P.l, WH, Q.l], { v1: 6 + dmg * 0.06 }); if (cls >= 1) F.ring(x, y, s * 0.6, s * 2.6, Q.m, 16, 9);
      if (dmg > 0 && dmg <= 12) F.num(x + R(-36, 36), y - R(20, 74), String(dmg), sc.st('b', 60, '#ffffff', '#22252b', 6), 21, { life: 28 }); else if (dmg > 0) F.num(x + R(-12, 12), y - 34, String(dmg), sc.st('b', 60, cls === 2 ? '#ffe27a' : cls === 3 ? '#ffd0a8' : '#ffffff', cls === 2 ? '#7a1f0a' : '#22252b', 6), 27 + Math.min(34, dmg * 0.2), { life: big ? 58 : 44 });
      sc.shake(cls === 2 ? 15 : 2.5 + dmg * 0.09); if (big) { F.shock(x, y, 260, 0.022); G.blob(x, y, 10, 0); } if (cls === 2) { sc.flash(0xfff4dc, 0.42, 0.06); sc.pulse = 1; } st.hit && st.hit(dmg / 60 + (cls === 2 ? 1 : 0), x); break;
    }
    case EV.BLOCK: { const x = X(e.a), y = Y(e.b), d = f.face, cx = f.x + d * 8; F.add(13, (g2, t, k) => { for (let q = 0; q < 3; q++) g2.arc(cx, -f.y - 112, 74 + q * 12 + k * 16, 7 - q * 2, d > 0 ? -0.95 : Math.PI - 0.95, 1.9, COL(q === 0 ? WH : P.l, (1 - k) * (1 - q * 0.25)), 5, COL(P.m, 0.5 * (1 - k))); }); F.burst(x, y, 4, [WH, P.l, 0xc9c4b8], { v0: 2, v1: 6, a0: d > 0 ? 0 : Math.PI, sp: 1.1, l1: 34 }); if (e.c > 0) F.num(x, y - 40, String(e.c), sc.st('b', 60, '#d7d3c8', '#22252b', 6), 18, { life: 30 }); sc.shake(e.d ? 3 : 1.6); break; }
    case EV.WHOOSH: whoosh(sc, F, g, e, p, f, P); break;
    case EV.CAST: cast(sc, F, e, p, f, P); break;
    case EV.LAUNCH: { const x = X(e.a); F.ring(x, -8, 20, 130, WH, 18, 9, { flat: 0.24, layer: 0 }); F.dust(x, 1, 4, st.dust || 0xe8dfc8); F.dust(x, -1, 4, st.dust || 0xe8dfc8); for (let k = 0; k < 5; k++) { const xx = x + R(-50, 50), h = R(80, 220); F.add(R(12, 20), (g2, t, q) => g2.line(xx, -20 - h * q, xx, -20 - h * q - 70 * (1 - q), 3.4 * (1 - q), COL(WH, 0.85 * (1 - q)))); } break; }
    case EV.LAND: F.dust(X(e.a), 1, e.b ? 6 : 2, st.dust || 0xe8dfc8); F.dust(X(e.a), -1, e.b ? 6 : 2, st.dust || 0xe8dfc8); if (e.b) { sc.shake(4); F.ring(X(e.a), -6, 20, 110, WH, 15, 7, { flat: 0.24, layer: 0 }); } break;
    case EV.JUMP: F.dust(X(e.a), 1, 2, st.dust || 0xe8dfc8); F.dust(X(e.a), -1, 2, st.dust || 0xe8dfc8); break;
    case EV.DASH: dashFx(sc, F, e, p, f, P, st); break;
    case EV.DOWN: { const x = X(e.a); F.dust(x, 1, 6, st.dust || 0xe8dfc8); F.dust(x, -1, 6, st.dust || 0xe8dfc8); F.ring(x, -6, 24, 150, WH, 18, 9, { flat: 0.22, layer: 0 }); F.burst(x, -20, 5, [P.m, P.l, WH], { v0: 2, v1: 6, up: 4 }); sc.shake(6); st.hit && st.hit(0.8, x); break; }
    case EV.PARRY: parry(sc, F, g, e, p, f, P, Q); break;
    case EV.SHIELD: if (e.b === 0) { if (e.d === 1) { F.ring(f.x, -f.y - 110, 30, 170, P.m, 20, 9); F.burst(f.x, -f.y - 110, 8, [P.l, WH], { g: 0 }); } } else { const x = X(e.c), y = Y(e.d); F.star(x, y, 34, P.l, { n: 6 }); F.burst(x, y, 9, [WH, P.l, P.m], { k: 1 }); F.num(x, y - 26, String(e.b), sc.st('b', 60, '#cfe4f7', '#16325c', 6), 24); F.num(f.x, -f.y - 250, 'E−1, F−1', sc.st('m', 60, '#16325c', '#ffffff', 6), 26, { rot: 0 }); sc.shake(4); } break;
    case EV.SHIELDPOP: if (e.a === 2) { F.burst(f.x, -f.y - 110, 10, [P.l, WH], { v1: 5 }); } else { const y = -f.y - 110; F.ring(f.x, y, 40, 230, P.m, 22, 18); F.ring(f.x, y, 20, 190, WH, 18, 12); F.rays(f.x, y, 50, 250, 16, P.l, 18, 8); F.burst(f.x, y, 26, [WH, P.l, P.m, P.d], { v0: 5, v1: 14, k: 1 }); F.shock(f.x, y, 320, 0.03); sc.shake(11); F.num(f.x, y - 150, `${e.a ? 8 : 4} đỉnh × 10`, sc.st('b', 60, '#ffffff', '#16325c', 6), 28, { rot: 0, life: 56 }); } break;
    case EV.PHASE: F.num(f.x, -f.y - 236, 'x ∈ ℚ: xuyên qua', sc.st('m', 60, '#7d5306', '#ffffff', 6), 24, { rot: 0 }); F.ring(f.x, -f.y - 110, 60, 150, P.l, 16, 6); break;
    case EV.GRABBED: { const x = (sc.fig[0].x + sc.fig[1].x) / 2, y = -140; F.star(x, y, e.a ? 70 : 38, e.a ? P.m : WH, { n: 8 }); if (e.a) { sc.shake(8); F.shock(x, y, 240, 0.024); } break; }
    case EV.TECH: { const x = X(e.a), y = Y(e.b); F.star(x, y, 44, 0x9ad0ff, { n: 8 }); F.rays(x, y, 20, 130, 10, WH, 14, 6); F.num(x, y - 60, 'THOÁT VẬT', sc.st('b', 60, '#ffffff', '#16325c', 6), 28, { rot: 0 }); sc.shake(5); break; }
    case EV.BURST: { const x = X(e.a), y = Y(e.b) - 110; F.ring(x, y, 30, 330, WH, 24, 26); F.ring(x, y, 20, 270, P.m, 26, 18); F.rays(x, y, 40, 330, 20, WH, 20, 10); F.burst(x, y, 24, [WH, P.l, P.m], { v0: 6, v1: 16 }); F.shock(x, y, 460, 0.045, 28); sc.flash(WH, 0.5, 0.07); sc.shake(13); F.num(x, y - 170, 'BUNG RA!', sc.st('b', 80, '#ffffff', '#22252b', 8), 46, { rot: -0.05, life: 60 }); st.hit && st.hit(1.6, x); break; }
    case EV.SPAWN: spawnFx(sc, F, g, e, p, f, P); break;
    case EV.BOOM: boom(sc, F, g, e, p, f, P, Q); break;
    case EV.MARK: {
      const x = f.x, y = -f.y - 250; if (e.a === 9) F.num(x, y, `${ODD[e.b] || ''}  +${e.c}`, sc.st('m', 60, '#c4302f', '#ffffff', 6), 32, { rot: 0, life: 62 }); else if (e.a === 3) { const s = e.b === 2 ? '× 2' : `× ${e.b}/${e.c}`; F.num(x, y - 10, s, sc.st('m', 60, '#ffffff', '#7a2a1b', 7), 52, { rot: -0.06, life: 60 }); F.ring(x, y + 140, 30, 150, Q.m, 18, 9); if (e.b === 2) F.num(x, y - 62, '3/2 · 4/3', sc.st('m', 60, '#7a2a1b', '#ffffff', 5), 26, { rot: 0, life: 60 }); } else if (e.a === 5) F.num(x, y, e.b ? 'ĐẢO HƯỚNG!' : '(−1)·(−1) = 1', sc.st('b', 60, '#ffffff', '#16325c', 6), 26, { rot: 0, life: 56 }); else if (e.a === 7) F.num(x, y, '⌈k/n⌉ ≥ 2: choáng', sc.st('m', 60, '#7d5306', '#ffffff', 6), 26, { rot: 0, life: 50 }); else if (e.a === 11) { F.num(x, y - 6, `n = ${e.b}`, sc.st('m', 60, '#ffffff', '#3d2360', 7), 46, { rot: 0, life: 40 }); F.ring(x, y + 130, 40, 130, P.m, 14, 7); } break;
    }
    case EV.DIGIT: if (!e.b) { const d = [1, 3, 9, 7][e.a]; F.num(f.x, -f.y - 262, String(d), sc.st('m', 70, '#16325c', '#ffffff', 7), 46, { rot: 0, vx: 0 }); if (e.a === 0) { F.ring(f.x, -f.y - 110, 30, 220, P.m, 26, 14); F.rays(f.x, -f.y - 110, 40, 220, 12, P.l, 18, 6); F.num(f.x, -f.y - 306, 'HỒI MỌI CHIÊU', sc.st('b', 60, '#ffffff', '#16325c', 6), 28, { rot: 0, life: 70, vx: 0 }); } } break;
    case EV.HEAL: { const x = f.x; F.num(x, -f.y - 230, e.a > 0 ? '+' + e.a : 'Đầy máu', sc.st('b', 60, '#bdf5cf', '#0f4030', 6), e.a > 0 ? 34 : 24, { rot: 0 }); for (let k = 0; k < 10; k++) F.p(x + R(-40, 40), -f.y - R(20, 180), 0, -R(1, 3), { k: 2, c: 0x6fd896, s: R(3, 6), g: -0.02, gl: 6, life: 40, fl: 0 }); if (!e.b) F.ring(x, -f.y - 100, 20, 120, 0x6fd896, 18, 8); break; }
    case EV.LINK: if (e.b >= 2) { const pl = e.b === 2; F.num((sc.fig[0].x + sc.fig[1].x) / 2, -330, pl ? `(${e.c}/${e.d}) = (${e.d}/${e.c})` : `(${e.c}/${e.d}) = −(${e.d}/${e.c})`, sc.st('m', 60, pl ? '#0f4030' : '#8a1f14', '#ffffff', 6), 32, { rot: 0, life: 76, vx: 0 }); F.ring(f.x, -f.y - 120, 20, 120, P.m, 18, 8); F.ring(sc.fig[1 - e.p].x, -sc.fig[1 - e.p].y - 120, 20, 120, pl ? P.m : 0xc0392b, 18, 8); } else if (e.b === 0) { const v = sc.fig[1 - e.p]; F.num(v.x, -v.y - 210, String(e.a), sc.st('b', 60, '#a8e6c3', '#0f4030', 6), 24); v.fl = 3; v.fc = 0x9fe8c2; } else F.num(f.x, -f.y - 210, '+' + e.a, sc.st('b', 60, '#bdf5cf', '#0f4030', 6), 24); break;
    case EV.ORB: if (e.b === 1) { const y = -f.y - 130, s = 40 + Math.sqrt(e.a) * 8; F.star(f.x, y, s, Q.m, { n: 12, life: 22 }); F.ring(f.x, y, 30, s * 2.6, WH, 22, 18); F.ring(f.x, y, 20, s * 2.1, Q.m, 24, 12); F.rays(f.x, y, 40, s * 3, 16, Q.l, 20, 9); F.burst(f.x, y, 20, [Q.m, Q.l, WH], { v0: 4, v1: 13 }); F.shock(f.x, y, 330, 0.03); sc.shake(6 + Math.sqrt(e.a)); if (e.a) F.num(f.x, y - 60, String(e.a), sc.st('b', 70, '#ffe27a', '#3d2360', 7), 40 + Math.min(30, e.a * 0.12), { life: 66, rot: 0 }); f.fl = 7; f.fc = WH; } else if (e.b === 2) F.ring(f.x, -f.y - 220, 90, 10, Q.m, 16, 6); else F.burst(f.x, -f.y - 250, 3, [Q.l, WH], { v1: 4 }); break;
    case EV.SPLIT: if (e.b === 2) { F.ring(f.x, -f.y - 108, 30, 130, P.m, 20, 8); } else if (e.b === 1) F.num(f.x, -f.y - 220, 'CHẶN NỬA SAU', sc.st('b', 60, '#ffffff', '#3d2360', 6), 22, { rot: 0 }); else { F.num(f.x, -f.y - 200, String(e.a), sc.st('b', 60, '#e3c8ff', '#3d2360', 6), 26); f.fl = 3; f.fc = 0xcdb6e3; } break;
    case EV.FLICK: if (e.a === 1) F.num(f.x, -f.y - 236, 'D = 0: thủng thế chặn', sc.st('m', 60, '#7d5306', '#ffffff', 6), 24, { rot: 0 }); else if (e.a === 2) { F.num(f.x, -f.y - 236, 'q = 4: xuyên chặn!', sc.st('m', 60, '#7d2306', '#ffffff', 6), 28, { rot: 0, life: 60 }); F.ring(f.x, -f.y - 110, 20, 160, 0xffd23a, 18, 10); } else F.ring(f.x, -f.y - 110, 40, 140, e.a === 3 ? Q.m : P.m, 16, 7); break;
    case EV.ENERGY: F.num(f.x, -f.y - 230, `+${e.a} năng lượng`, sc.st('b', 60, '#ffe27a', '#5a3b04', 6), 26, { rot: 0, life: 60 }); F.ring(f.x, -10, 20, 120, 0xffd23a, 20, 8, { flat: 0.3 }); break;
    case EV.ARMOR: { const x = X(e.a), y = Y(e.b); F.star(x, y, 40, P.l, { n: 7 }); F.num(x, y - 30, String(e.c), sc.st('b', 60, '#e3c8ff', '#3d2360', 6), 22); f.fl = 4; f.fc = 0xcdb6e3; sc.shake(5); break; }
    case EV.NOMUL: F.num(f.x, -f.y - 236, '√2 ∉ ℚ: không nhân được', sc.st('m', 60, '#7a2a1b', '#ffffff', 6), 24, { rot: 0 }); break;
    case EV.CLAMP: F.num(f.x, -f.y - 236, `|xₘ − xₙ| < ε: tối đa ${e.b}`, sc.st('m', 60, '#3d2360', '#ffffff', 6), 24, { rot: 0 }); break;
    case EV.PRIME: { for (const q of [0, 1]) F.ring(sc.fig[q].x, -sc.fig[q].y - 250, 10, 40, sc.pal[e.p].m, 12, 4); break; }
    case EV.BEAT: if (g.p[e.p].ch === 1) bridgeCut(sc, F, g, e, P); else { sc.shake(3); const z = e.b; F.add(16, (g2, t, k) => { sc.floorQuad(z * 360, z * 360 + 360, WH, 0.6 * (1 - k)); }, 0); if (e.c) { let hit = 0; F.add(9, (g2, t) => { if (hit || t < 5) return; hit = 1; sc.shake(12); for (const s of [0, 1]) { F.dust(z * 360 + s * 360, 0, 9, 0xe8d6a8); F.burst(z * 360 + s * 360, -10, 8, [P.m, P.l, P.d], { v0: 3, v1: 9, a0: -Math.PI / 2, sp: 1.2 }); } }, 0); F.num(z * 360 + 180, -330, 'SẬP CỬA!', sc.st('b', 60, '#ffffff', '#7a3a06', 6), 34, { rot: 0, life: 44 }); } } break;
    default: break;
  }
}
function whoosh(sc, F, g, e, p, f, P) {
  const d = f.face, mv = e.a, y = -f.y; if (mv === 20) { F.add(7, (g2, t, k) => { const yy = y - 128 + R(-8, 8); for (let q = -1; q < 2; q++) g2.line(f.x + (60 + k * 70) * d, yy + q * 13, f.x + (118 + k * 64) * d, yy + q * 13, 3 * (1 - k), COL(q ? P.l : WH, 0.9 * (1 - k))); }); return; }
  if (mv === M.T) return; const c = CH[p.ch], n = mv === M.W ? c.W : mv === M.E ? c.E : mv === M.D ? c.D : null; if (!n) return; const e2 = F.add(12, () => {}); e2.t = -n.s; const go = (life, fn, layer) => { const q = F.add(life, (G, t, k) => { if (p.st !== S.ATK && t < 1) { q.on = false; return; } fn(G, k, f.x, -f.y); }, layer); q.t = -(n.s - 1); };
  if (p.ch === 0) { if (mv === M.E) go(14, (G, k, x, yy) => { const a0 = d > 0 ? -1.4 : Math.PI + 1.4, sw = 1.6 * ez.out3(cl(k * 1.6)), a = 1 - k; G.arc(x + 10 * d, yy - 96, 172, 13 * a, d > 0 ? a0 : a0 - sw, sw, COL(P.l, a * 0.9), 10, COL(P.m, 0.5 * a)); for (let q = 0; q <= 9; q++) { const an = a0 + (d * 1.6 * q) / 9; if (q / 9 > ez.out3(cl(k * 1.6))) break; G.line(x + 10 * d + Math.cos(an) * 178, yy - 96 + Math.sin(an) * 178, x + 10 * d + Math.cos(an) * (q % 3 ? 190 : 200), yy - 96 + Math.sin(an) * (q % 3 ? 190 : 200), 2.6, COL(P.d, a)); } }); else if (mv === M.D) go(14, (G, k, x, yy) => { const a = 1 - k, u = ez.out3(cl(k * 1.8)); G.path([x + 30 * d, yy - 16, x + 110 * d, yy - 16, x + 60 * d, yy - 16 - 250 * u], 6 * a + 1, COL(P.m, a), 1, 8, COL(P.m, 0.4 * a), true); }); else go(8, (G, k, x, yy) => { const a = 1 - k, x1 = x + (120 + k * 24) * d; G.path([x1 - 26 * d, yy - 140, x1, yy - 140, x1, yy - 114], 5 * a, COL(WH, a), 1, 6, COL(P.m, 0.5 * a)); }); } else if (p.ch === 1) {
    if (mv === M.D) go(16, (G, k, x, yy) => { const a = 1 - k; for (let q = 0; q < 3; q++) G.circle(x, yy - 130, (90 + q * 34) * (0.6 + 0.5 * ez.out3(k)), COL(q & 1 ? P.l : P.m, a), 10 * a, 6, COL(P.m, 0.35 * a)); }); else go(mv === M.E ? 14 : 9, (G, k, x, yy) => { const a = 1 - k, r = mv === M.E ? 150 : 96, sw = 2.3 * ez.out3(cl(k * 1.8)); G.arc(x + 20 * d, yy - 110, r, (mv === M.E ? 16 : 9) * a, d > 0 ? -1.5 : Math.PI + 1.5 - sw, sw, COL(P.d, a * 0.9)); G.arc(x + 20 * d, yy - 110, r - 9, 5 * a, d > 0 ? -1.4 : Math.PI + 1.4 - sw, sw, COL(P.l, a), 6, COL(P.m, 0.4 * a)); });
    if (mv === M.E) for (let q = 0; q < 6; q++) { const pp = () => F.p(f.x + R(90, 150) * d, -f.y - R(70, 150), R(1, 5) * d, R(-4, 1), { k: 2, c: P.d, s: R(3, 7), g: 0.4, life: 26 }); F.add(1, pp).t = -n.s; }
  } else if (p.ch === 2) { if (mv === M.E) go(13, (G, k, x, yy) => { const a = 1 - k, y0 = yy - 208, len = c.E.rg / 20, x0 = x + 60 * d, x1 = x0 + len * d; G.line(x0, y0, lerp(x0, x1, ez.out3(cl(k * 3))), y0, 14 * a, COL(P.l, 0.8 * a), 12, COL(P.m, 0.5 * a)); for (let q = 0; q <= 5; q++) G.line(x0 + q * len / 5 * d, y0 + 14, x0 + q * len / 5 * d, y0 + (q % 5 ? 24 : 32), 3, COL(P.d, a)); }); else go(9, (G, k, x, yy) => { const a = 1 - k; G.line(x + 90 * d, yy - 205, x + (150 + 30 * k) * d, yy - 205, 6 * a, COL(WH, a), 6, COL(P.m, 0.5 * a)); }); } else if (p.ch === 3) go(mv === M.E ? 13 : 9, (G, k, x, yy) => { const a = 1 - k, x1 = x + (mv === M.E ? 160 : 122) * d; let w = mv === M.E ? 15 : 9, off = 0; for (let q = 0; q < 5; q++) { G.arc(x1 - (off + k * 40) * d, yy - 116, (mv === M.E ? 74 : 44) - q * 5, w * a, d > 0 ? -1 : Math.PI - 1, 2, COL(q & 1 ? P.m : P.l, a * (1 - q * 0.15)), q ? 0 : 8, COL(P.m, 0.5 * a)); off += w + 6; w *= 0.62; } }); else go(mv === M.W ? 9 : 14, (G, k, x, yy) => { const a = 1 - k; if (mv === M.D) { G.oval(x + 130 * d, yy - 8, 120 * ez.out3(k) + 30, 20, 0, COL(P.l, a), 6 * a); } else G.rect(x + (mv === M.E ? 178 : 126) * d, yy - 128, (mv === M.E ? 74 : 40) * (1 + k * 0.6), (mv === M.E ? 74 : 40) * (1 + k * 0.6), COL(mv === M.E ? P.m : WH, a), 4, 7 * a); });
}
// nhãn công thức nhỏ hiện cạnh người ra chiêu
export const CAP = [
  { 6: ['p345', 'c0b'], 7: ['n32', 'n43'], 8: ['r2', 'r2'] }, { 6: ['e90', 'e180'], 7: ['ogh', 'ogh'], 8: ['tet', 'cub'] }, { 7: ['fer5', 'fer17'] }, { 6: ['ind', 'ind'], 8: ['fsum', 'fspl'] }, { 6: ['ph3', 'ph4'], 8: ['ap1', 'ap3'] },
];
function cast(sc, F, e, p, f, P) {
  const k = CAP[p.ch][e.a], y = -f.y, d = f.face; if (e.a !== M.U && k && !(p.ch === 1 && e.a === M.S3)) { const key = k[e.b]; F.add(46, (g, t, q) => { const a = q < 0.12 ? q / 0.12 : q > 0.75 ? (1 - q) / 0.25 : 1; sc.tag(key, f.x - 104 * d, sc.top(y - 236 - 12 * ez.out3(q), 222), 21, P.m, { a, rot: -0.05 * d }); }); }
  // hình gốc của người ra chiêu lóe lên ở chân
  F.add(18, (g, t, q) => { const r = 40 + 74 * ez.out3(q), a = 1 - q, x = f.x, yy = -f.y - 104; if (p.ch === 0) g.path(polyPts(x, yy, r * 1.25, 3, -Math.PI / 2 + q), 6 * a + 0.5, COL(P.m, a), 1, 9, COL(P.m, 0.45 * a), true); else if (p.ch === 1) { g.circle(x, yy, r, COL(P.m, a), 7 * a + 0.5, 9, COL(P.m, 0.45 * a)); g.circle(x, yy, r * 0.7, COL(P.l, a), 4 * a + 0.5); } else if (p.ch === 2) g.path(polyPts(x, yy, r, 17, q * 2), 6 * a + 0.5, COL(P.m, a), 1, 9, COL(P.m, 0.45 * a), true); else if (p.ch === 3) { let h = 12, o = -r; for (let i = 0; i < 6; i++) { g.rect(x, yy + o, r * 1.7, h * a + 0.5, COL(i & 1 ? P.l : P.m, a), 1); o += h + 12; h *= 0.62; } } else for (let i = 0; i < 4; i++) g.rect(x + (i & 1 ? 1 : -1) * r * 0.5, yy + (i & 2 ? 1 : -1) * r * 0.5, r * 0.8, r * 0.8, COL(P.m, a), 3, 5 * a + 0.5); }, 0);
}
function dashFx(sc, F, e, p, f, P, st) {
  const x = X(e.b), d = e.c, fwd = e.a === 1, c = st.dust || 0xe8dfc8; F.dust(x, -d, fwd ? 5 : 3, c); if (e.a === 3) { F.add(16, (g, t, k) => { const r = 60 + 30 * k; g.circle(x, -f.y - 100, r, COL(P.m, 1 - k), 8 * (1 - k), 8, COL(P.m, 0.4 * (1 - k))); g.circle(x, -f.y - 100, r * 0.66, COL(P.l, 1 - k), 5 * (1 - k)); }); return; } if (!fwd) return;
  if (p.ch === 0) F.add(16, (g, t, k) => g.poly([x, -12, x + 190 * d * ez.out3(k), -12, x + 190 * d * ez.out3(k), -12 - 30 * (1 - k)], COL(P.l, 0.8 * (1 - k))), 0); else if (p.ch === 1) F.add(18, (g, t, k) => { for (let q = 0; q < 3; q++) g.circle(x + d * q * 66 * ez.out3(k), -60, 40 * (1 - k * 0.4), COL(P.l, 0.8 * (1 - k)), 4); }, 0); else if (p.ch === 2) F.add(26, (g, t, k) => { const a = k > 0.6 ? (1 - k) / 0.4 : 1; for (let q = 0; q <= 8 * cl(k * 2.4); q++) g.line(x + d * q * 30, -8, x + d * q * 30, -8 - (q & 1 ? 9 : 17), 3, COL(P.d, a)); g.line(x, -8, x + d * 240 * cl(k * 2.4), -8, 3, COL(P.d, a)); }, 0);
}
function parry(sc, F, g, e, p, f, P, Q) {
  if (e.a === 0) { const x = X(e.c), y = Y(e.d); F.star(x, y - 110, 74, P.m, { n: 4, life: 18 }); F.ring(x, y - 110, 30, 220, WH, 22, 12); F.shock(x, y - 110, 300, 0.03); sc.flash(0xfff0e0, 0.32, 0.05); sc.shake(8); const D = g.p[1 - e.p].x >= p.x ? 1 : -1; F.add(34, (G, t, k) => { const a = 1 - k, s = 200; G.path([x, y - 10, x + s * D, y - 10, x + s * D, y - 10 - s, x, y - 10 - s], 4, COL(P.d, a * 0.8), 1, 0, 0, true); strip(G, x, y - 10, lerp(x, x + s * D, cl(k * 4)), lerp(y - 10, y - 10 - s, cl(k * 4)), 10 * a + 1, P.m, a, 14); sc.fm('rt2', x + s * 0.5 * D - 30 * D, y - 10 - s * 0.5 - 26, 40, { a }); }, 0); F.num(x, y - 268, e.b ? 'PHẢN ĐÒN!' : 'ĐỠ ĐƯỢC', sc.st('b', 60, '#ffffff', '#7a2a1b', 6), 32, { rot: 0, life: 56 }); return; }
  const v = GV[e.c] || GV[0], cx = f.x + 20 * f.face, cy = -f.y - 122, d = f.face; F.star(cx + 70 * v[0] * d, cy + 70 * v[1], e.b ? 40 : 66, P.m, { n: 10 }); F.ring(cx, cy, 40, e.b ? 150 : 250, WH, 20, e.b ? 8 : 15); sc.shake(e.b ? 5 : 10); if (!e.b) { sc.flash(0xf0e4ff, 0.34, 0.05); F.shock(cx, cy, 320, 0.032); }
  F.add(40, (G, t, k) => { const a = k > 0.6 ? (1 - k) / 0.4 : 1, u = ez.out3(cl(k * 3)); let w = v; if (e.b) { const s = e.c === 1 ? 0 : 1; w = GV[s]; } arrow(G, cx + w[0] * 250 * d, cy + w[1] * 210 - 18, cx + w[0] * 70 * d, cy + w[1] * 70 - 18, 8, 0xd8452a, a * cl(1.4 - k * 1.4)); arrow(G, cx, cy, cx + v[0] * (70 + 210 * u) * d, cy + v[1] * (70 + 210 * u), 11, P.d, a, 12); });
  F.add(54, (G, t, k) => sc.fm(e.b ? 'cos45' : 'cos0', f.x, cy - 176 - 14 * k, 32, { a: k > 0.7 ? (1 - k) / 0.3 : cl(k * 8) }));
}
function spawnFx(sc, F, g, e, p, f, P) {
  switch (e.a) {
    case K.NOTE: F.ring(X(e.c), Y(e.d), 8, 70, P.m, 14, 6); break; case K.RING: F.ring(X(e.c), Y(e.d), 10, 90, P.m, 14, 8); break;
    case K.OGH: { const x = X(e.c); F.star(x, -70, 54, P.m, { n: 10 }); F.ring(x, -62, 14, 78, P.m, 16, 10); F.ring(x, -62, 6, 54, WH, 14, 6); F.burst(x, -50, 7, [P.m, P.l, WH], { up: 4 }); sc.shake(3.5); break; }
    case K.POLY: F.ring(X(e.c), Y(e.d), 20, 110, P.m, 14, 7); break; case K.TRI: F.star(X(e.d), -135, 44, P.m, { n: 6 }); F.burst(X(e.d), -135, 8, [0xffe27a, P.l], { v0: 3, v1: 9 }); sc.shake(5); break;
    case K.PIG: F.burst(f.x, -f.y - 200, 9, [P.w, 0xe6dcc6], { k: 1, v1: 6, up: 5 }); break; case K.SQ: sc.shake(e.b === 5 ? 6 : 8); if (e.b !== 5) { F.ring(f.x + 80 * f.face, -90, 30, 180, P.m, 18, 12); F.burst(f.x + 60 * f.face, -60, 10, [P.m, P.l, WH], {}); } break;
    case K.MINE: F.ring(f.x + 40 * f.face, -8, 20, 130, P.m, 16, 8, { flat: 0.24 }); sc.shake(3); break; case K.BELL: sc.shake(5); break; default: break;
  }
}
function boom(sc, F, g, e, p, f, P, Q) {
  const st = sc.stage; switch (e.a) {
    case 5: { const x = X(e.b); F.burst(x, -100, 14, [P.m, P.l, WH], { v1: 12 }); sc.shake(9); F.shock(x, -100, 240, 0.02); break; }
    case 6: { const x = X(e.b); sc.shake(8); F.star(x, -84, 92, P.m, { n: 13, life: 20 }); F.shock(x, -110, 280, 0.026); F.burst(x, -60, 18, [P.m, P.l, WH, P.d], { v0: 5, v1: 14, a0: -Math.PI / 2, sp: 0.7 }); st.hit && st.hit(1, x); F.add(26, (G, t, k) => { for (let q = 0; q < 4; q++) { const u = cl(k * 1.5 - q * 0.1), a = (1 - u) * (u > 0 ? 1 : 0); hoop(G, x, -44 - 300 * ez.out(u) * (q + 1) / 4 - 20, 84 * (0.7 + 0.35 * u), 11 * a + 1, q & 1 ? P.l : P.m, a, 12); } G.blobE(x, -190, 100, 230, COL(P.l, 0.55 * (1 - k)), 1.3, true); }); F.num(x, -330, 'GH = 2·OG', sc.st('m', 60, '#16325c', '#ffffff', 6), 30, { rot: 0, life: 54 }); break; }
    case 7: { sc.shake(8); for (let q = 0; q < NC; q++) if ((e.b >> q) & 1) { const x = q * U + 30; F.ring(x, -10, 16, 90, WH, 14, 8, { flat: 0.25 }); F.burst(x, -20, 5, [P.m, P.l, WH], { a0: -Math.PI / 2, sp: 0.5, v0: 6, v1: 15 }); } st.hit && st.hit(0.7, 720); break; }
    case 9: { let any = 0; const v = p.mvv, w = (own(g, K.PIG, e.p) || { c: v ? 2 : 3, d: v ? 4 : 3 }), W = w.c * U; for (let h = 0; h < w.d; h++) { const n = (e.c >> (3 * h)) & 7; if (!n) continue; any = 1; const x = e.b * U + (h + 0.5) * W; F.ring(x, -8, 20, W * 0.6 + n * 10, n > 1 ? 0xffd23a : WH, 16, 6 + n * 2, { flat: 0.26 }); F.burst(x, -20, 4 + n * 3, [P.w, 0xe6dcc6, P.l], { k: 1, up: 3, v1: 8 }); if (n > 1) { F.star(x, -30, 40 + n * 8, P.m, { n: 9 }); F.num(x, -80, `${n} con!`, sc.st('b', 60, '#ffe08a', '#5a3b04', 6), 28, { rot: 0 }); } } if (any) sc.shake(6); break; }
    case 11: { const x = X(e.b); F.star(x, -50, 72, P.m, { n: 11 }); F.rays(x, -10, 20, 230, 11, P.l, 18, 9, -Math.PI / 2, 1.6); F.burst(x, -20, 16, [P.m, P.l, P.w], { a0: -Math.PI / 2, sp: 0.8, v0: 6, v1: 15 }); F.ring(x, -8, 20, 130, WH, 18, 10, { flat: 0.25 }); sc.shake(8); F.shock(x, -40, 200, 0.022); break; }
    case 12: { const x = e.b * 360 + 180; sc.shake(18); sc.flash(0xffe0b0, 0.5, 0.05); F.shock(x, -140, 480, 0.045, 30); F.ring(x, -120, 40, 420, 0xffd23a, 28, 24); F.ring(x, -120, 20, 330, WH, 24, 16); for (let q = 0; q < 3; q++) F.star(x + (q - 1) * 110, -110 - (q & 1) * 60, 96, q & 1 ? 0xff7a2a : 0xffb52a, { n: 12, life: 22 + q * 3 }); F.burst(x, -60, 40, [P.m, P.l, 0xff7a2a, WH], { v0: 6, v1: 20, a0: -Math.PI / 2, sp: 1.2 }); F.add(30, (G, t, k) => { for (let q = 0; q < 9; q++) { const xx = e.b * 360 + 20 + q * 40, h = (240 + ((q * 53) % 7) * 34) * ez.out3(cl(k * 2.4)) * (1 - cl(k * 1.6 - 0.6)); G.tri(xx - 24, -8, xx + 24, -8, xx + Math.sin(sc.t * 0.4 + q) * 14, -8 - h, COL(q & 1 ? 0xff7a2a : 0xffc23a, 0.9)); G.tri(xx - 12, -8, xx + 12, -8, xx, -8 - h * 0.6, COL(0xfff0b0, 0.95)); } G.blobE(x, -100, 240, 220, COL(0xff9a3a, 0.7 * (1 - k)), 1.3, true); }); st.hit && st.hit(2, x); break; }
    case 15: { const x = X(e.b); F.star(x, -26, 66, 0xffb52a, { n: 10 }); F.ring(x, -8, 16, 120, WH, 18, 9, { flat: 0.25 }); F.burst(x, -20, 12, [0xffe27a, WH, 0xffb52a], { a0: -Math.PI / 2, sp: 1, v0: 4, v1: 11 }); sc.shake(5); break; }
    case 30: { const a = sc.fig[0], b = sc.fig[1], x = (a.x + b.x) / 2; F.star(x, -130, 130, P.m, { n: 14, life: 26 }); F.ring(x, -130, 40, 380, WH, 28, 24); F.rays(x, -130, 60, 420, 22, P.l, 24, 11); F.burst(x, -130, 32, [P.m, P.l, WH, P.d], { v0: 6, v1: 18 }); F.shock(x, -130, 460, 0.045, 30); sc.shake(17); sc.flash(0xf4e8ff, 0.5, 0.05); st.hit && st.hit(2, x); break; }
    default: break;
  }
}
// bảy cây cầu: mỗi nhát chém để lại một cây cầu gãy
function bridgeCut(sc, F, g, e, P) {
  const v = sc.fig[1 - e.p], x = v.x, y = -v.y - 118, n = e.a, an = [-0.5, 0.55, -0.15, 1.0, -0.95, 0.25, -0.7, 0.75][n % 8], last = e.b === 1 && n > 1; const c = Math.cos(an), s = Math.sin(an);
  F.add(18, (G, t, k) => { const u = ez.out3(cl(k * 3)), a = 1 - k, L = 290, x0 = x - c * L, y0 = y - s * L, x1 = lerp(x0, x + c * L, u), y1 = lerp(y0, y + s * L, u); G.line(x0, y0, x1, y1, 22 * a, COL(P.l, 0.9 * a), 16, COL(P.m, 0.6 * a)); G.line(x0, y0, x1, y1, 9 * a, COL(WH, a)); for (let q = -4; q <= 4; q++) { const px = x + c * q * 56, py = y + s * q * 56; G.line(px - s * -13, py + c * -13, px - s * 13, py + c * 13, 3, COL(P.d, 0.8 * a)); } });
  F.burst(x, y, 6, [P.l, WH, P.m], { v0: 4, v1: 12, a0: an, sp: 0.5 }); sc.shake(last ? 14 : 4.5); if (last) { F.star(x, y, 130, P.m, { n: 14, life: 24 }); F.ring(x, y, 30, 330, WH, 26, 20); F.shock(x, y, 420, 0.04, 28); }
}
