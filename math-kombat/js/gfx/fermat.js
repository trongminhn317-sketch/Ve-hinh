// Toàn bộ phần hình của Fermat: bút lông bay đi rồi về, tia sáng dội gương, lùi vô hạn, trang sách "lề này hẹp quá".
// Mỗi nhân vật thêm mới chỉ cần một tệp như thế này rồi ghi tên vào EXTRA (extra.js).
import { COL } from './gl.js';
import { TAU, ez, cl, lerp, R, shade, dash, polyPts, kite, crescent, own } from './fx.js';
import { S, M, K, EV } from '../core/const.js';
import { CH } from '../core/data.js';
import { TOP } from './rig.js';

const WH = 0xffffff, INK = 0x1d1f29, SH = 0x12141c, X = (v) => v / 20, Y = (v) => -v / 20, C = CH[5], SUP = ['', '', '²', '³', '⁴', '⁵', '⁶', '⁷'], GOLD = 0xffd23a;
const flip = (d, a) => (d > 0 ? a : Math.PI - a);

// tờ giấy có lề: dùng cho chiêu cuối và giấy bay
export function leaf(G, x, y, z, rot, a = 1, o = {}) {
  const w = 62, h = 82, c = Math.cos(rot), s = Math.sin(rot), f = o.f ?? 1, at = (u, v) => [x + (u * f * c - v * s) * z, y + (u * f * s + v * c) * z], W = Math.max(3, Math.abs(w * f)) * z, H = h * z;
  G.rect(x + 5 * z, y + 8 * z, W, H, COL(SH, 0.26 * a), 3, 0, rot); G.rect(x, y, W + 5, H + 5, COL(INK, a), 4, 0, rot); G.rect(x, y, W, H, COL(o.c ?? 0xfdf6e6, a), 3, 0, rot); if (o.plain || Math.abs(f) < 0.3) return;
  const l = (u0, v0, u1, v1, ww, cc) => { const A = at(u0, v0), B = at(u1, v1); G.line(A[0], A[1], B[0], B[1], ww * z, cc); }; l(-15, -37, -15, 37, 1.8, COL(o.m ?? 0xc2387c, 0.85 * a)); for (let i = 0; i < 6; i++) l(-9, -29 + i * 11, 25 - (i * 7) % 13, -29 + i * 11, 2.2, COL(0x6b5a66, 0.72 * a)); for (let i = 0; i < 3; i++) l(-27, -20 + i * 7, -19, -20 + i * 7, 1.8, COL(0x6e1846, 0.9 * a));
}
// vài tờ giấy tung lên rồi rơi lả tả
function leaves(F, x, y, n, pw = 1, up = 1) { for (let i = 0; i < n; i++) { const vx = R(-7, 7) * pw, vy = -R(3, 12) * pw * up, r0 = R(0, 6), vr = R(-0.16, 0.16), z = R(0.34, 0.6), ph = R(0, 6), life = R(46, 78); let px = x, py = y, vX = vx, vY = vy, pt = 0; F.add(life, (G, t, k) => { for (; pt < t; pt++) { vY = Math.min(2.6, vY + 0.4); vX *= 0.965; px += vX + Math.sin(pt * 0.16 + ph) * 1.6; py = Math.min(0, py + vY); } leaf(G, px, py, z, r0 + vr * t * (py < 0 ? 1 : 0), k > 0.75 ? (1 - k) * 4 : 1, { f: py < 0 ? Math.cos(t * 0.17 + ph) : 1 }); }); } }

// ================= VẬT THỂ =================
function quill(sc, G, o, P, x, y) {
  const n = o.v ? 7 : 5, d = o.e, t = sc.t, s = sc.atlas.map[(o.ow ? 'b' : 'a') + 'prop2'], turned = o.a === 1, dir = turned && o.d === 0 ? (o.vx > 0 ? 1 : -1) : d, x0 = turned ? X(o.c) - d * (n - 1) * 60 : x - d * ((n - 1) * 60 - o.c / 20), gone = turned ? (n - 1) : Math.floor(Math.abs(x - x0) / 60 + 0.05);
  // số mũ đếm trên sàn: a, a², … Tới aᵖ thì đúng bằng a nên bút trở về chỗ cũ
  for (let i = 0; i < n; i++) { const on = i <= gone, q = sc.fp(x0 + d * i * 60, 0.5), end = turned && (i === 0 || i === n - 1), r = end ? 17 + 2 * Math.sin(t * 0.3) : 14; if (i) { const b = sc.fp(x0 + d * (i - 1) * 60, 0.5); G.line(b[0] + d * 15, b[1], q[0] - d * 15, q[1], 3, COL(P.m, on ? 0.9 : 0.25), 0, 0, on ? 0 : 9, 0); } G.circle(q[0], q[1], r + 2.5, COL(INK, on ? 0.9 : 0.3)); G.circle(q[0], q[1], r, COL(end ? 0xffe27a : on ? P.w : 0xffffff, on ? 1 : 0.45)); sc.math('a' + SUP[i + 1], q[0], q[1] + 1, end ? 21 : 18, { a: on ? 1 : 0.5, c: '#6e1846', o: null, ow: 0 }); }
  const sp = t * 0.62 * d; // vệt mực phía sau và hai lưỡi mực xoáy quanh bút
  if (o.a === 0 || o.d === 0) for (const [w, L, c, a] of [[44, 190, P.m, 0.42], [26, 140, P.l, 0.75], [10, 100, WH, 0.95]]) kite(G, x + dir * 22, y, x - dir * L, y + Math.sin(t * 0.7) * 5, w, COL(c, a), 0.16);
  for (const q of [0, Math.PI]) { const o2 = { b: 1.6 }; crescent(G, x + 3, y + 5, 46, sp + q, 2.5 * d, 28, COL(SH, 0.24), o2); crescent(G, x, y, 46, sp + q, 2.5 * d, 27, COL(INK, 0.95), o2); crescent(G, x, y, 46, sp + q, 2.5 * d, 20, COL(P.m), o2, COL(P.m, 0.6)); crescent(G, x, y, 47, sp + q, 2.5 * d, 10, COL(P.l), o2); }
  if (s) { G.shadow(s, x + 4, y + 7, sp, 1.35, 1.35, COL(SH, 0.3), 2.4); G.sprite(s, x, y, sp, 1.35, 1.35, COL(WH), 0); }
}
// đường đi của tia: thẳng, hoặc lên gương rồi xuống; góc tới bằng góc phản xạ
const TOPY = -C.s2.top / 20;
// tia ngang dừng ngay sau chỗ đã khóa: ai lùi kịp khỏi vòng ngắm thì thấy rõ tia hụt
const path = (v, x0, y0, xm, xt, d) => (v ? [[x0, y0, xm, TOPY], [xm, TOPY, xt, 6]] : [[x0, y0, x0 + d * Math.max(60, d * (xt - x0) + C.s2.over / 20), y0]]);
function mirror(sc, G, P, x0, xm, xt, a, big) {
  G.box(xm - 74 + 5, TOPY - 21, 148, 18, COL(SH, 0.25 * a), 3); G.box(xm - 76, TOPY - 27, 152, 22, COL(INK, a), 4); G.box(xm - 72, TOPY - 23, 144, 14, COL(0xbfe6f5, a), 3); G.box(xm - 72, TOPY - 23, 144, 5, COL(WH, 0.9 * a), 2); for (let i = 0; i < 8; i++) G.line(xm - 64 + i * 18, TOPY - 28, xm - 54 + i * 18, TOPY - 40, 3, COL(INK, 0.8 * a));
  dash(G, xm, TOPY, xm, TOPY + 130, 2.6, P.d, 0.8 * a, 0, 12); if (Math.abs(xt - x0) < 50) return; for (const [tx, ty] of [[x0, -150], [xt, 6]]) { const q = Math.atan2(ty - TOPY, tx - xm), b = Math.PI / 2, lo = Math.min(q, b), sw = Math.abs(q - b); G.arc(xm, TOPY, 58, 6, lo, sw, COL(INK, a)); G.arc(xm, TOPY, 57, 3.4, lo, sw, COL(GOLD, a)); const m = (q + b) / 2; sc.math(tx === x0 ? 'θ₁' : 'θ₂', xm + Math.cos(m) * 84, TOPY + Math.sin(m) * 84, 24, { a }); } if (big) sc.fm('fth', xm, TOPY + 158, 26, { a });
}
function ray(sc, G, o, P) {
  const t = o.t, d = o.vx, x0 = X(o.x), y0 = Y(o.y), on = t <= C.s2.act, w = on ? 1 + 0.14 * Math.sin(t * 3) : Math.pow(cl(1 - (t - C.s2.act) / 15), 1.5), a = cl(1.2 - t / 20), xm = X(o.b), xt = X(o.a), seg = path(o.v, x0, y0, xm, xt, d); if (o.v) mirror(sc, G, P, x0, xm, xt, a, 1); if (w < 0.03) return;
  for (const [m, c, gw] of [[58, INK, 0], [47, P.m, 20], [31, P.l, 0], [15, WH, 10]]) for (const [a0, b0, a1, b1] of seg) G.line(a0, b0, a1, b1, m * w, COL(c, a), gw * w, COL(c === WH ? P.l : P.m, 0.75 * a));
  if (on) { G.blob(x0, y0, 120, COL(P.l, 0.9), 1.4, true); for (let q = 0; q < 6; q++) { const h = R(0, TAU), l = R(50, 110); kite(G, x0, y0, x0 + Math.cos(h) * l, y0 + Math.sin(h) * l, 14, COL(WH, 0.9), 0.2); } }
}
function page(sc, G, o, P, x, y) {
  const d = o.vx > 0 ? 1 : -1, t = o.t; for (const [w, L, c, a] of [[92, 270, P.m, 0.42], [54, 210, P.l, 0.7], [20, 150, WH, 0.95]]) kite(G, x + d * 34, y, x - d * L, y, w, COL(c, a), 0.14); for (let k = 3; k > 0; k--) leaf(G, x - d * k * 40, y + Math.sin(t * 0.8 + k) * 8, 0.86 - k * 0.14, (t - k * 2) * 0.24 * d, 0.5 - k * 0.1, { f: Math.cos(t * 0.5 - k * 0.6), plain: 1 });
  G.blob(x, y, 110, COL(P.m, 0.5), 1.5, true); leaf(G, x, y, 1.18, 0.16 * Math.sin(t * 0.6) + 0.1 * d, 1, { f: 0.72 + 0.28 * Math.cos(t * 0.5) }); sc.fm('fnt', x, y - 78, 25);
}
// lời ghi bên lề dán trên người đối thủ: đồng hồ chạy từ năm 1637 tới 1995, mỗi đòn trúng thêm một trang
function lem(sc, G, g, o, P) {
  const f = sc.fig[1 - o.ow], ch = g.p[1 - o.ow].ch, Tm = C.u.years, t = Math.min(Tm, o.t), left = Tm - t, hot = left < 100, pl = hot ? 0.5 + 0.5 * Math.sin(sc.t * (left < 45 ? 0.9 : 0.5)) : 0, x = f.x, y = -f.y, z = 1 + (hot ? 0.12 * pl : 0), a = cl(o.t / 8), n = o.a;
  if (hot) { G.blob(x, y - 116, 170, COL(0xff5a4a, 0.4 * pl), 1.4, true); G.circle(x, y - 116, 128 - 34 * (1 - left / 100), COL(0xd8322a, 0.5 + 0.5 * pl), 6, 8, COL(0xff5a4a, 0.6 * pl)); }
  for (let i = 0; i < n; i++) { const q = sc.t * 0.045 + i * TAU / n, v = Math.sin(q); leaf(G, x + Math.cos(q) * 82, y - 118 + v * 20, 0.34 + 0.05 * v, Math.cos(q) * 0.3, a * (v > -0.2 ? 1 : 0.55), { m: P.m }); }
  leaf(G, x + 10 * f.face, y - 124, 0.72 * z, 0.09 + 0.04 * Math.sin(sc.t * 0.1), a, { m: P.m }); G.circle(x + 10 * f.face, y - 124 - 28 * z, 5, COL(0xd8322a, a));
  const Y0 = sc.top(y - TOP[ch] - 46, 158), W = 128 * z, H = 40 * z; G.box(x - W / 2 + 4, Y0 - H / 2 + 6, W, H, COL(SH, 0.28 * a), 6); G.box(x - W / 2 - 3, Y0 - H / 2 - 3, W + 6, H + 6, COL(INK, a), 8); G.box(x - W / 2, Y0 - H / 2, W, H, COL(hot ? 0xb5281e : P.d, a), 6); G.box(x - W / 2 + 3, Y0 + H / 2 - 9, (W - 6) * t / Tm, 6, COL(GOLD, a), 2); sc.num(String(1637 + Math.min(358, t)), x - 14 * z, Y0 - 4, 29 * z, { a }); sc.txt('+' + n, sc.st('b', 40, '#ffe27a', '#22252b', 5), x + 45 * z, Y0 - 4, 19 * z, { a });
}

export const FERMAT = {
  // vật thể vẽ trước mặt người. Trả về true nếu đã vẽ
  front(sc, G, g, o, P, x, y) { switch (o.k) { case K.QUILL: quill(sc, G, o, P, x, y); return true; case K.RAY: ray(sc, G, o, P); return true; case K.PAGE: page(sc, G, o, P, x, y); return true; case K.LEM: lem(sc, G, g, o, P); return true; default: return false; } },
  // báo trước đường tia sáng: trước khi khóa thì chạy theo đối thủ, khóa rồi thì đứng yên và nháy
  self(sc, G, g, i, p, f, P) {
    const t = sc.t, fc = p.face; if (p.st === S.ATK && p.mv === M.S2) {
      const s = p.mvv ? C.s2.sE : C.s2.sW, lk = p.mvv ? C.s2.lockE : C.s2.lockW; if (p.mf < s) {
        const k = p.mf / s, on = p.mf >= lk, xt = on ? X(p.aux) : sc.fig[1 - i].x, x0 = f.x + 65 * fc, y0 = -150, xm = (x0 + xt) / 2, a = cl(k * 3) * (on ? 0.75 + 0.25 * Math.sin(t * 1.4) : 0.55); if (p.mvv) mirror(sc, G, P, x0, xm, xt, a * 0.9, 0);
        for (const [a0, b0, a1, b1] of path(p.mvv, x0, y0, xm, xt, fc)) { dash(G, a0, b0, a1, b1, on ? 6 : 3.4, on ? P.m : P.d, a, -t * 3, 20); if (on) G.line(a0, b0, a1, b1, 14 + 20 * k, COL(P.l, 0.22 * a), 10, COL(P.m, 0.4 * a)); }
        const q = p.mvv ? sc.fp(xt, 0.5) : [xt, y0], r = 44 * (1.5 - 0.7 * k); if (p.mvv) { G.oval(q[0], q[1], r * 1.3, 18, 0, COL(INK, 0.7 * a), 8); G.oval(q[0], q[1], r * 1.3, 18, 0, COL(on ? 0xffe27a : P.m, a), 5); } else { G.circle(q[0], q[1], r, COL(INK, 0.7 * a), 8); G.circle(q[0], q[1], r, COL(on ? 0xffe27a : P.m, a), 5); for (let j = 0; j < 4; j++) { const h = j * Math.PI / 2 + t * 0.05; G.line(q[0] + Math.cos(h) * r * 0.7, q[1] + Math.sin(h) * r * 0.7, q[0] + Math.cos(h) * r * 1.3, q[1] + Math.sin(h) * r * 1.3, 5, COL(INK, a)); } }
        G.circle(x0, y0, 10 + 26 * k, COL(P.m, 0.9), 0, 16, COL(P.m, 0.8)); G.circle(x0, y0, 5 + 17 * k, COL(WH));
      }
    }
    // đứng yên ở đỉnh cú nhảy: tiếp tuyến nằm ngang, vòng thời gian còn lại
    if (p.st === S.AIR && p.vy === 0 && p.hov > 0 && p.hov < C.hov.max) { const y = -f.y + 14, a = cl(p.hov / 5), L = 130 * ez.out(cl(p.hov / 8)); G.line(f.x - L, y, f.x + L, y, 10, COL(INK, 0.8 * a)); G.line(f.x - L, y, f.x + L, y, 5.5, COL(GOLD, a), 10, COL(GOLD, 0.6 * a)); G.arc(f.x, y, 17, 6, -Math.PI / 2, TAU * (1 - p.hov / C.hov.max), COL(INK, a)); G.circle(f.x, y, 9, COL(P.m, a)); sc.fm('fd0', f.x, y + 40, 25, { a }); }
  },
  whoosh({ F, f, P, d, mv, at, sl, th, late, rc, delay, sc }) {
    const ink = (m) => late(() => { for (let q = 0; q < m; q++) F.p(f.x + R(70, 140) * d, -f.y - R(90, 180), R(2, 8) * d, R(-6, 1), { k: 2, c: q & 1 ? P.d : P.m, s: R(3, 7), g: 0.42, life: 26 }); }, delay + 1, 1), stamp = (x, y, z0) => late(() => F.add(15, (G, t, k) => { const a = 1 - k, z = z0 + 66 * ez.out3(k), X0 = f.x + x * d, Y0 = -f.y - y; G.rect(X0, Y0, z * 0.8, z, COL(INK, 0.85 * a), 5, 17 * a + 2, 0.12 * d); G.rect(X0, Y0, z * 0.8, z, COL(P.m, a), 5, 11 * a + 1, 0.12 * d); G.line(X0 - z * 0.16, Y0 - z * 0.16, X0 + z * 0.16, Y0 + z * 0.16, 9 * a, COL(WH, a)); G.line(X0 + z * 0.16, Y0 - z * 0.16, X0 - z * 0.16, Y0 + z * 0.16, 9 * a, COL(WH, a)); }), delay + 1, 1);
    if (mv === M.W) { sl({ at: at(34, 132), r: rc - 52, a0: -1.25, sw: 2.1, w: 22, life: 10 }); ink(4); } else if (mv === M.JW) { sl({ at: at(16, 92), r: rc - 34, a0: -0.9, sw: 2.1, w: 24, life: 10 }); ink(3); } else if (mv === M.E) { th({ at: at(0, 114), x0: 26, len: rc - 26, w: 74, life: 15 }); stamp(rc - 24, 114, 66); late(() => leaves(F, f.x + (rc - 10) * d, -114, 2, 0.8), delay + 2); } else if (mv === M.D) { sl({ at: at(48, 122), r: 122, a0: 1.5, sw: -2.95, w: 48, ex: 0.8, ey: 1.4, life: 17 }); late(() => leaves(F, f.x + 80 * d, -210, 3, 1), delay + 3); } else { sl({ at: at(8, 98), r: rc - 26, a0: -1.9, sw: 3.0, w: 46, life: 15 }); late(() => leaves(F, f.x + 80 * d, -f.y - 60, 2, 0.7), delay + 3); } void sc;
  },
  dash(sc, F, e, p, f, P) { const x = X(e.b), d = e.c; F.add(20, (G, t, k) => { const u = ez.out3(cl(k * 1.6)), a = 1 - k; for (let q = 0; q < 5; q++) { const w = 60 * Math.pow(0.72, q), xx = x + d * 300 * u * (q / 4); G.rect(xx, -64, w * 1.5, w * 1.5, COL(INK, 0.6 * a), 3, 12 * a, 0.785); G.rect(xx, -64, w * 1.5, w * 1.5, COL(q & 1 ? P.l : P.m, a), 3, 8 * a, 0.785); } }, 0); },
  // trả về true nếu đã xử lý xong sự kiện này
  event(sc, F, g, e, p, f, P, Q) {
    const d = f.face, dust = sc.stage.dust || 0xe8dfc8;
    if (e.t === EV.SPAWN) {
      const x = X(e.c), y = Y(e.d); if (e.a === K.QUILL) { F.hit(x, y, flip(d, 0), 0.7, P, P, { s: 26 }); F.ring(x, y, 10, 110, P.m, 14, 13); sc.punch(0.012, x, y, -d * 5, 0); return true; }
      if (e.a === K.PAGE) { F.hit(x, y, flip(d, 0), 1.4, P, P); F.ring(x, y, 20, 200, WH, 18, 18); leaves(F, f.x + 40 * d, -f.y - 140, 6, 1.1); sc.shake(6); sc.punch(0.03, x, y, -d * 9, 0); return true; }
      if (e.a === K.RAY) { const x1 = X(e.d); sc.shake(7); sc.flash(P.l, 0.2, 0.04); sc.dimKick(0.42, shade(P.d, 0.4)); F.ring(x, -150, 14, 150, WH, 16, 16); sc.punch(0.022, x, -150, -d * 12, 0); if (e.b) { const xm = (x + x1) / 2; F.star(xm, TOPY, 54, 0xbfe6f5, { n: 10 }); F.rays(xm, TOPY, 20, 170, 12, WH, 14, 9); F.slam(x1, 1.1, P, dust); F.star(x1, -10, 60, P.m, { n: 9 }); } else { const xe = x + d * Math.max(60, d * (x1 - x) + C.s2.over / 20); F.rays(x, -150, 30, 150, 10, P.l, 12, 8); F.star(xe, -150, 66, P.m, { n: 9, life: 16 }); F.rays(xe, -150, 24, 130, 10, WH, 13, 8); } return true; }
      return false;
    }
    if (e.t !== EV.FER) return false;
    const x = X(e.b), y = Y(e.c), m = (s, c, o) => sc.st('m', 60, c, o, 6); switch (e.a) {
      case 0: { const X0 = X(e.b), Y0 = -X(e.c); F.add(34, (G, t, k) => { const a = 1 - k, u = ez.out3(cl(k * 3)); let px = null, py = 0; for (let q = -12; q <= 12; q++) { const v = q / 12 * u, xx = X0 + v * 210, yy = Y0 + 14 + v * v * 190; if (px !== null) { G.line(px, py, xx, yy, 8, COL(INK, 0.6 * a)); G.line(px, py, xx, yy, 4.5, COL(P.m, a), 6, COL(P.m, 0.4 * a)); } px = xx; py = yy; } }, 0); F.ring(X0, Y0 - 90, 30, 130, P.m, 18, 10); break; }
      case 1: F.ring(x, y, 20, 130, WH, 16, 13); F.slash({ x, y, r: 66, a0: 0, sw: 4.6 * d, w: 26, P, life: 15 }); { const q = own(g, K.QUILL, e.p); F.num(x, y - 96, q && q.v ? 'a⁷ ≡ a' : 'a⁵ ≡ a', m(0, '#ffffff', '#6e1846'), 34, { rot: 0, vx: 0, life: 38, tag: 'h' + e.p }); } break;
      case 2: { const h = () => [f.x + f.rig.back[0] * f.turn, -f.y + f.rig.back[1]], q = h(); F.ring(q[0], q[1], 60, 12, P.m, 14, 12); F.rays(q[0], q[1], 16, 90, 9, P.l, 12, 7); F.num(f.x, -f.y - 262, 'đón được bút!', sc.st('b', 60, '#ffffff', '#6e1846', 6), 22, { rot: 0, vx: 0, life: 34, tag: 'h' + e.p }); break; }
      case 3: { const x1 = X(e.c), v = e.b, yy = v ? 6 : -150; F.add(12, (G, t, k) => { const r = 120 * (1 - ez.out3(k)) + 26; if (v) { G.oval(x1, yy, r * 1.3, r * 0.26, 0, COL(INK, 0.8), 9); G.oval(x1, yy, r * 1.3, r * 0.26, 0, COL(0xffe27a), 5); } else { G.circle(x1, yy, r, COL(INK, 0.8), 9); G.circle(x1, yy, r, COL(0xffe27a), 5); } }); break; }
      case 4: { const v = sc.fig[1 - e.p]; F.star(v.x, -v.y - 120, 78, P.m, { n: 11, life: 18 }); leaves(F, v.x, -v.y - 130, 5, 1); F.num(f.x, -f.y - 290, '“Lề này hẹp quá!”', sc.st('b', 60, '#ffffff', '#6e1846', 6), 32, { rot: -0.03, vx: 0, life: 90 }); break; }
      case 5: { const v = sc.fig[1 - e.p], y0 = -v.y - 130; F.num(v.x + 118, sc.top(-v.y - TOP[g.p[1 - e.p].ch] - 32, 172), '+1 trang', sc.st('b', 60, '#ffe27a', '#6e1846', 6), 22, { rot: 0, vx: 0, up: 0.3, life: 34, tag: 'pg' }); const a0 = R(0, TAU); F.add(16, (G, t, k) => { const r = 170 * (1 - ez.in(k)); leaf(G, v.x + Math.cos(a0) * r, y0 + Math.sin(a0) * r, 0.5, k * 6, cl(k * 4)); }); break; }
      case 6: { // năm 1995: Wiles chứng minh xong, mọi trang giấy nổ tung
        const Y0 = y - 130, n = e.d; sc.shake(18); sc.flash(0xffe6f2, 0.5, 0.05); sc.punch(0.085, x, Y0, 0, -10); sc.dimKick(0.6, shade(P.d, 0.4)); F.focus(x, Y0, 24, { c: P.l, r: 280, n: 42 }); F.star(x, Y0, 150 + n * 8, P.m, { n: 15, life: 26 }); F.ring(x, Y0, 40, 430, WH, 28, 32); F.ring(x, Y0, 20, 340, P.m, 26, 24); F.rays(x, Y0, 60, 460, 22, P.l, 24, 16); F.slam(x, 2.3 + n * 0.1, P, dust, { gl: P.m }); leaves(F, x, Y0, 9 + n * 2, 1.9, 1.1); F.shock(x, Y0, 460, 0.045, 30); F.num(x, Y0 - 190, '1995', sc.st('b', 100, '#ffe27a', '#6e1846', 9), 84, { rot: -0.04, vx: 0, life: 76 });
        sc.stage.hit && sc.stage.hit(2, x); break; }
      case 7: { const X0 = f.x, Y0 = -f.y - 110; F.add(20, (G, t, k) => { for (let q = 0; q < 5; q++) { const u = cl(k * 1.8 - q * 0.14), z = 240 * Math.pow(0.5, q) * (1 - u * 0.5), a = (1 - u); if (a <= 0) continue; const yy = lerp(Y0, -30, u); G.rect(X0, yy, z, z, COL(INK, 0.8 * a), 4, 15 * a + 3, k * 0.8 * d); G.rect(X0, yy, z, z, COL(q & 1 ? P.l : P.m, a), 4, 10 * a + 1, k * 0.8 * d); } }, 0); F.smoke(X0, 7, dust, 1); break; }
      case 8: { const X0 = f.x, v = e.b, D = p.face; F.add(18, (G, t, k) => { for (let q = 0; q < 4; q++) { const u = cl(k * 1.7 - q * 0.1), z = lerp(26, 260 * Math.pow(0.8, q), ez.out3(u)), a = 1 - u; if (a <= 0) continue; G.rect(X0, -110, z, z, COL(INK, 0.8 * a), 4, 15 * a + 2, -k * 0.7 * d); G.rect(X0, -110, z, z, COL(q & 1 ? P.l : P.m, a), 4, 10 * a + 1, -k * 0.7 * d); } }, 0); F.slam(X0, 1, P, dust); sc.punch(0.018, X0, -110, D * 4, v ? 0 : -6); const at = () => [f.x + (v ? 18 : 46) * D, -f.y - 118]; F.slash(v ? { at, r: 158, a0: flip(D, -1.7), sw: D * 2.7, w: 56, P, life: 17, delay: 1 } : { at, r: 122, a0: flip(D, 1.12), sw: -D * 2.65, w: 56, ex: 0.85, ey: 1.4, P, life: 17, delay: 1 }); break; }
      case 9: { const s = sc.atlas.map[(e.p ? 'b' : 'a') + 'prop2'], vx = -d * R(1.5, 3); if (s) F.add(50, (G, t, k) => G.sprite(s, x + vx * t, Math.min(-6, y - 7 * t + 0.32 * t * t), t * 0.3, 1.2, 1.2, COL(WH, k > 0.7 ? (1 - k) / 0.3 : 1), 0)); break; }
      default: break;
    } void Q; void polyPts; return true;
  },
  // mực nhỏ giọt, giấy vụn: gọi mỗi khung luật
  tick(sc, g, o, P) { if (o.k === K.QUILL && (o.t & 1)) sc.fx.p(X(o.x) + R(-14, 14), Y(o.y) + R(-14, 14), R(-2, 2), R(-2, 1), { k: 2, c: Math.random() < 0.5 ? P.m : P.d, s: R(2.5, 6), g: 0.3, life: 24 }); else if (o.k === K.PAGE && o.t % 3 === 0) sc.fx.p(X(o.x), Y(o.y) + R(-30, 30), -o.vx / 60 + R(-2, 2), R(-3, 2), { k: 1, c: 0xfdf6e6, s: R(5, 10), life: 34, g: 0.14 }); },
};
