// Những gì nổ ra trong chớp mắt: trúng đòn, đỡ, hất tung, lướt, ra chiêu, phát nổ.
// Chiêu nào cũng đi đủ ba nhịp: lấy đà (lực hút vào tay), nổ (nét dày, vạch tập trung, máy quay giật), dư chấn (sàn nứt, đá, bụi).
// Chỉ đọc trạng thái trận để vẽ, không bao giờ sửa.
import { COL } from './gl.js';
import { TAU, ez, cl, lerp, R, shade, tint, strip, dash, hoop, polyPts, kite, crescent } from './fx.js';
import { S, M, K, EV, NC } from '../core/const.js';
import { CH } from '../core/data.js';
import { arrow, own, GV } from './moves.js';
import { EXTRA } from './extra.js';

const INK = 0x22252b, WH = 0xffffff, GOLD = 0xffd23a, X = (v) => v / 20, Y = (v) => -v / 20, U = 60;
const ODD = { 3: '(3, 4, 5)', 5: '(5, 12, 13)', 7: '(7, 24, 25)' };
const dusty = (sc) => sc.stage.dust || 0xe8dfc8;
// góc viết cho người quay mặt sang phải, quay trái thì tự lật
export const flip = (d, a) => (d > 0 ? a : Math.PI - a);

// ================= TRÚNG ĐÒN =================
function hit(sc, F, g, e, p, f, P, Q) {
  const cls = e.d, dmg = e.c, x0 = X(e.a), y = Y(e.b), a = g.p[1 - e.p], st = sc.stage, n60 = (c, o) => sc.st('b', 60, c, o, 6);
  if (cls === 9) { f.fl = 4; f.fc = 0xffe0a0; F.hit(x0, y, Math.PI / 2, 1, { m: 0xe8a23a, l: 0xffe0a0, d: 0x7a4a10 }, P); F.num(x0, y - 30, String(dmg), n60('#ffd27a', '#5a2f06'), 30); sc.shake(5); sc.punch(0.02, x0, y, 0, 6); return; }
  if (cls === 8) { F.num(x0, y, String(dmg), n60('#ffffff', '#3d2360'), 24); return; }
  const dir = Math.sign(p.kv || p.vx || -f.face) || 1, x = Math.abs(x0 - f.x) > 46 ? f.x + Math.sign(x0 - f.x) * 46 : x0, big = dmg >= 55 || cls === 2;
  f.fl = big ? 6 : 4; f.fc = big ? WH : 0xfff2e6;
  if (cls >= 4 && cls <= 6) { // nhát cứa trong lúc bị giữ: nhỏ nhưng dồn dập
    const q = R(0, TAU); F.hit(x + R(-24, 24), y + R(-40, 40), q, 0.15, Q, P, { s: 24 }); F.slash({ x, y: -f.y - 112, r: R(40, 84), a0: q, sw: R(1.2, 1.9) * (Math.random() < 0.5 ? -1 : 1), w: 17, P: Q, life: 8 }); if (dmg > 0) F.num(x + R(-24, 24), y - 60, String(dmg), n60('#ffffff', '#22252b'), 20, { life: 26 }); sc.shake(2.5); sc.punch(0.006, x, y, R(-3, 3), R(-3, 3)); return;
  }
  const up = p.st === S.AIRHIT && p.vy > 380, dn = a.y > 0 && a.st === S.ATK && (a.mv === M.JW || a.mv === M.JE), ang = up ? -Math.PI / 2 + dir * 0.34 : flip(dir, dn ? 0.55 : -0.1), pw = cls === 2 ? 3 : Math.max(0.45, Math.min(2.3, dmg / 36));
  F.hit(x, y, ang, pw, Q, P, { c: cls === 2 ? 0xffa62a : undefined });
  if (dmg > 0 && dmg <= 12) F.num(x + R(-36, 36), y - R(20, 74), String(dmg), n60('#ffffff', '#22252b'), 21, { life: 28 }); else if (dmg > 0) F.num(x + R(-10, 10) - dir * 14, y - 40, String(dmg), sc.st('b', 60, cls === 2 ? '#ffe27a' : cls === 3 ? '#ffd0a8' : '#ffffff', cls === 2 ? '#7a1f0a' : '#22252b', 6), 27 + Math.min(36, dmg * 0.22), { life: big ? 58 : 44, vx: -dir * 0.4 });
  sc.shake(cls === 2 ? 13 : 1.2 + pw * 2.4); sc.punch(cls === 2 ? 0.075 : 0.008 + pw * 0.015, x, y, Math.cos(ang) * pw * 6, Math.sin(ang) * pw * 5); f.rec = { t: 0, d: dir, p: pw, u: up ? 1 : 0 };
  if (p.y === 0 || up) F.smoke(f.x, 2 + Math.round(pw * 2), dusty(sc), 0.6 + pw * 0.2, up ? 0 : dir);
  if (big) { F.focus(x, y, 8 + pw * 2, { c: Q.l, r: 170 + pw * 26, a: 0.5 + pw * 0.13 }); sc.dimKick(0.2 + pw * 0.1, shade(Q.d, 0.4)); F.shock(x, y, 220 + pw * 70, 0.018 + pw * 0.007); if (p.y === 0 && pw > 1.9) F.crack(f.x, pw * 0.5); }
  if (cls === 2) { sc.flash(0xfff4dc, 0.45, 0.06); sc.pulse = 1; F.rays(x, y, 60, 420, 18, 0xffd27a, 18, 12); } st.hit && st.hit(dmg / 60 + (cls === 2 ? 1 : 0), x);
}
// đỡ: tấm chắn cong bật ra trước mặt, tia lửa văng ngược về phía người đánh
function block(sc, F, e, f, P) {
  const x = X(e.a), y = Y(e.b), d = f.face, h = e.d > 0 ? 1 : 0, a0 = flip(d, -1.1), sw = d * 2.2;
  F.add(13 + h * 4, (G, t, k) => { const a = 1 - k, z = (84 + h * 8) * (1 + 0.14 * ez.out3(k)), cx = f.x + d * (14 - 16 * ez.out3(k)), cy = -f.y - 112, W = (26 + h * 10) * a, o = { b: 1 }; crescent(G, cx + 4, cy + 6, z, a0, sw, W + 8, COL(0x12141c, 0.26 * a), o); crescent(G, cx, cy, z, a0, sw, W + 7, COL(0x1d1f29, a), o); crescent(G, cx, cy, z, a0, sw, W, COL(P.m, a), o, COL(P.m, 0.6 * a)); crescent(G, cx, cy, z, a0, sw, W * 0.5, COL(WH, a), o); G.arc(cx, cy, z + 14 + k * 34, 5 * a + 0.5, d > 0 ? -0.8 : Math.PI - 0.8, 1.6, COL(P.l, a)); });
  for (let i = 0; i < 6 + h * 4; i++) { const q = flip(d, R(-1.2, 0.9)), v = R(7, 14 + h * 4); F.p(x, y, Math.cos(q) * v, Math.sin(q) * v, { k: 6, c: i & 1 ? WH : 0xffe2a0, s: R(1.8, 3), w: R(4, 7), life: R(9, 16), g: 0.3, dr: 0.87, fl: 0 }); }
  if (f.y < 2) F.smoke(f.x, 3 + h * 2, dusty(sc), 0.7, -d); if (e.c > 0) F.num(x, y - 40, String(e.c), sc.st('b', 60, '#d7d3c8', '#22252b', 6), 18, { life: 30 }); sc.shake(h ? 3 : 1.6); sc.punch(0.006 + h * 0.008, x, y, -d * (3 + h * 3), 0);
}

// ================= SỰ KIỆN =================
export function onEvent(sc, g, e) {
  const F = sc.fx, p = e.p >= 0 && e.p < 2 ? g.p[e.p] : null, f = p ? sc.fig[e.p] : null, P = p ? sc.pal[e.p] : sc.pal[0], Q = p ? sc.pal[1 - e.p] : sc.pal[1], st = sc.stage, dust = dusty(sc);
  if (p && EXTRA[p.ch] && EXTRA[p.ch].event && EXTRA[p.ch].event(sc, F, g, e, p, f, P, Q)) return;
  switch (e.t) {
    case EV.HIT: hit(sc, F, g, e, p, f, P, Q); break;
    case EV.BLOCK: block(sc, F, e, f, P); break;
    case EV.WHOOSH: whoosh(sc, F, g, e, p, f, P); break;
    case EV.CAST: cast(sc, F, g, e, p, f, P); break;
    case EV.SUPER: // dừng hình: lực dồn về người ra chiêu, sàn nứt dưới chân
      F.gather(() => [f.x, -f.y - 118], P, 30, 22, 260); F.crack(f.x, 1.6, { gl: P.m, c: shade(P.d, 0.6), life: 110 }); F.focus(f.x, -f.y - 118, 34, { c: P.l, n: 40, r: 240, a: 0.6 }); F.rubble(f.x, 9, [shade(dust, 0.72), P.d], 1.2); F.ring(f.x, 4, 30, 260, P.m, 30, 18, { flat: 0.2, layer: 0 }); F.ring(f.x, -f.y - 118, 40, 330, WH, 26, 20); sc.punch(0.06, f.x, -f.y - 118, 0, 0); break;
    case EV.LAUNCH: { const x = X(e.a); F.slam(x, 0.7, Q, dust); for (let k = 0; k < 8; k++) { const xx = x + R(-58, 58), h = R(130, 320), w = R(7, 15), c = k % 3 ? WH : Q.l; F.add(R(13, 21), (G, t, q) => { const u = ez.out3(q), b = 1 - q; kite(G, xx, -40 - h * u - 100, xx, -20 - h * u * 0.55, w * b + 3, COL(0x1d1f29, 0.4 * b), 0.3); kite(G, xx, -40 - h * u - 100, xx, -20 - h * u * 0.55, w * b, COL(c, b), 0.3); }); } sc.punch(0.02, x, -90, 0, -10); break; }
    case EV.LAND: F.smoke(X(e.a), e.b ? 9 : 3, dust, e.b ? 1 : 0.55); if (e.b) { sc.shake(4); sc.punch(0.008, X(e.a), 0, 0, 5); F.ring(X(e.a), 4, 20, 130, WH, 15, 9, { flat: 0.2, layer: 0 }); } break;
    case EV.JUMP: F.smoke(X(e.a), 4, dust, 0.7); F.ring(X(e.a), 4, 12, 64, WH, 12, 6, { flat: 0.2, layer: 0 }); break;
    case EV.DASH: dashFx(sc, F, e, p, f, P, dust); break;
    case EV.DOWN: { const x = X(e.a); F.slam(x, 0.9, P, dust); F.burst(x, -20, 6, [P.m, P.l, WH], { v0: 2, v1: 7, up: 5 }); sc.shake(7); sc.punch(0.014, x, 0, 0, 9); st.hit && st.hit(0.8, x); break; }
    case EV.PARRY: parry(sc, F, g, e, p, f, P, Q); break;
    case EV.SHIELD: if (e.b === 0) { if (e.d === 1) { F.ring(f.x, -f.y - 110, 30, 190, P.m, 20, 14); F.burst(f.x, -f.y - 110, 8, [P.l, WH], { g: 0 }); } } else { const x = X(e.c), y = Y(e.d); F.hit(x, y, flip(-f.face, 0), 0.7, P, P, { s: 28 }); F.burst(x, y, 9, [WH, P.l, P.m], { k: 1 }); F.num(x, y - 26, String(e.b), sc.st('b', 60, '#cfe4f7', '#16325c', 6), 24); F.num(f.x, -f.y - 250, 'E−1, F−1', sc.st('m', 60, '#16325c', '#ffffff', 6), 26, { rot: 0 }); sc.shake(4); sc.punch(0.01, x, y, -f.face * 5, 0); } break;
    case EV.SHIELDPOP: if (e.a === 2) F.burst(f.x, -f.y - 110, 10, [P.l, WH], { v1: 5 }); else shieldPop(sc, F, e, f, P); break;
    case EV.PHASE: F.num(f.x, -f.y - 236, 'x ∈ ℚ: xuyên qua', sc.st('m', 60, '#7d5306', '#ffffff', 6), 24, { rot: 0 }); F.ring(f.x, -f.y - 110, 60, 170, P.l, 16, 10); for (let i = 0; i < 3; i++) F.slash({ x: f.x, y: -f.y - 110, r: 70 + i * 24, a0: i * 2, sw: 1.8, w: 13, P, life: 10 + i * 2 }); break;
    case EV.GRABBED: { const x = (sc.fig[0].x + sc.fig[1].x) / 2, y = -140; F.hit(x, y, flip(f.face, 0), e.a ? 1.8 : 0.9, P, Q); if (e.a) { sc.shake(8); F.shock(x, y, 260, 0.028); sc.punch(0.05, x, y, 0, 0); } break; }
    case EV.TECH: { const x = X(e.a), y = Y(e.b); F.star(x, y, 48, 0x9ad0ff, { n: 8 }); F.rays(x, y, 20, 170, 12, WH, 14, 9); F.num(x, y - 60, 'THOÁT VẬT', sc.st('b', 60, '#ffffff', '#16325c', 6), 28, { rot: 0 }); F.smoke(sc.fig[0].x, 4, dust, 0.8); F.smoke(sc.fig[1].x, 4, dust, 0.8); sc.shake(6); sc.punch(0.02, x, y, 0, 0); break; }
    case EV.BURST: { const x = X(e.a), y = Y(e.b) - 110; F.ring(x, y, 30, 360, WH, 24, 34); F.ring(x, y, 20, 290, P.m, 26, 26); F.rays(x, y, 40, 400, 22, WH, 20, 15); F.star(x, y, 130, P.m, { n: 14, life: 20 }); F.burst(x, y, 24, [WH, P.l, P.m], { v0: 6, v1: 18 }); F.focus(x, y, 16, { c: P.l, r: 260 }); F.slam(x, 1.6, P, dust); F.shock(x, y, 480, 0.05, 28); sc.flash(WH, 0.5, 0.07); sc.dimKick(0.5, shade(P.d, 0.4)); sc.shake(13); sc.punch(0.07, x, y, 0, 0); F.num(x, y - 170, 'BUNG RA!', sc.st('b', 80, '#ffffff', '#22252b', 8), 46, { rot: -0.05, life: 60 }); st.hit && st.hit(1.6, x); break; }
    case EV.SPAWN: spawnFx(sc, F, g, e, p, f, P); break;
    case EV.BOOM: boom(sc, F, g, e, p, f, P, Q); break;
    case EV.MARK: {
      const x = f.x, y = -f.y - 250; if (e.a === 9) { F.num(x, y, `${ODD[e.b] || ''}  +${e.c}`, sc.st('m', 60, '#c4302f', '#ffffff', 6), 32, { rot: 0, life: 62 }); const o = sc.fig[1 - e.p], yy = -o.y - 120; F.add(20, (G, t, k) => { const a = 1 - k, r = 70 + 60 * ez.out3(k); G.path(polyPts(o.x, yy, r, 3, -Math.PI / 2 + k), 15 * a + 3, COL(0x1d1f29, 0.8 * a), 1, 0, 0, true); G.path(polyPts(o.x, yy, r, 3, -Math.PI / 2 + k), 10 * a + 1, COL(P.m, a), 1, 10, COL(P.m, 0.6 * a), true); }); } else if (e.a === 3) { const s = e.b === 2 ? '× 2' : `× ${e.b}/${e.c}`; F.num(x, y - 10, s, sc.st('m', 60, '#ffffff', '#7a2a1b', 7), 56, { rot: -0.06, life: 60 }); for (const [r, w] of [[190, 16], [130, 11]]) F.ring(x, y + 140, 30, r, Q.m, 20, w); F.rays(x, y + 140, 40, 210, 12, Q.l, 16, 9); sc.punch(0.03, x, y + 140, 0, 0); if (e.b === 2) F.num(x, y - 66, '3/2 · 4/3', sc.st('m', 60, '#7a2a1b', '#ffffff', 5), 26, { rot: 0, life: 60 }); } else if (e.a === 5) { F.num(x, y, e.b ? 'ĐẢO HƯỚNG!' : '(−1)·(−1) = 1', sc.st('b', 60, '#ffffff', '#16325c', 6), 26, { rot: 0, life: 56 }); for (const s of [0, Math.PI]) F.slash({ at: () => [f.x, -f.y - 118], r: 96, a0: s, sw: 3, w: 26, P: Q, life: 20 }); } else if (e.a === 7) F.num(x, y, '⌈k/n⌉ ≥ 2: choáng', sc.st('m', 60, '#7d5306', '#ffffff', 6), 26, { rot: 0, life: 50 }); else if (e.a === 11) { F.num(x, y - 6, `n = ${e.b}`, sc.st('m', 60, '#ffffff', '#3d2360', 7), 50, { rot: 0, life: 40 }); F.ring(x, y + 130, 40, 150, P.m, 14, 12); F.gather(() => [f.x + 40 * f.face, -f.y - 124], P, 8, 8, 90); } break;
    }
    case EV.DIGIT: if (!e.b) { const d = [1, 3, 9, 7][e.a]; F.num(f.x, -f.y - 262, String(d), sc.st('m', 70, '#16325c', '#ffffff', 7), 46, { rot: 0, vx: 0 }); if (e.a === 0) { F.ring(f.x, -f.y - 110, 30, 240, P.m, 26, 20); F.rays(f.x, -f.y - 110, 40, 260, 14, P.l, 18, 9); F.num(f.x, -f.y - 306, 'HỒI MỌI CHIÊU', sc.st('b', 60, '#ffffff', '#16325c', 6), 28, { rot: 0, life: 70, vx: 0 }); } } break;
    case EV.HEAL: { const x = f.x; F.num(x, -f.y - 230, e.a > 0 ? '+' + e.a : 'Đầy máu', sc.st('b', 60, '#bdf5cf', '#0f4030', 6), e.a > 0 ? 34 : 24, { rot: 0 }); for (let k = 0; k < 10; k++) F.p(x + R(-40, 40), -f.y - R(20, 180), 0, -R(1, 3), { k: 2, c: 0x6fd896, s: R(3, 6), g: -0.02, gl: 6, life: 40, fl: 0 }); if (!e.b) F.ring(x, -f.y - 100, 20, 120, 0x6fd896, 18, 8); break; }
    case EV.LINK: if (e.b >= 2) { const pl = e.b === 2; F.num((sc.fig[0].x + sc.fig[1].x) / 2, -330, pl ? `(${e.c}/${e.d}) = (${e.d}/${e.c})` : `(${e.c}/${e.d}) = −(${e.d}/${e.c})`, sc.st('m', 60, pl ? '#0f4030' : '#8a1f14', '#ffffff', 6), 32, { rot: 0, life: 76, vx: 0 }); for (const [q, c] of [[f, P.m], [sc.fig[1 - e.p], pl ? P.m : 0xc0392b]]) { F.ring(q.x, -q.y - 120, 20, 150, c, 18, 13); F.rays(q.x, -q.y - 120, 30, 150, 10, c, 14, 7); } } else if (e.b === 0) { const v = sc.fig[1 - e.p]; F.num(v.x, -v.y - 210, String(e.a), sc.st('b', 60, '#a8e6c3', '#0f4030', 6), 24); v.fl = 3; v.fc = 0x9fe8c2; F.hit(v.x, -v.y - 120, 0, 0.4, P, P); } else F.num(f.x, -f.y - 210, '+' + e.a, sc.st('b', 60, '#bdf5cf', '#0f4030', 6), 24); break;
    case EV.ORB: if (e.b === 1) { const y = -f.y - 130, q = Math.min(3, 0.8 + e.a / 90); F.hit(f.x, y, -Math.PI / 2, q, Q, P); F.star(f.x, y, 40 + Math.sqrt(e.a) * 7, Q.m, { n: 12, life: 22 }); F.ring(f.x, y, 30, 110 + Math.sqrt(e.a) * 21, WH, 22, 24); F.ring(f.x, y, 20, 90 + Math.sqrt(e.a) * 17, Q.m, 24, 18); F.focus(f.x, y, 15, { c: Q.l, r: 230 }); sc.dimKick(0.45, shade(Q.d, 0.4)); F.slam(f.x, q * 0.6, Q, dust); F.shock(f.x, y, 330, 0.03); sc.shake(6 + Math.sqrt(e.a)); sc.punch(0.02 + q * 0.018, f.x, y, 0, 6); if (e.a) F.num(f.x, y - 60, String(e.a), sc.st('b', 70, '#ffe27a', '#3d2360', 7), 40 + Math.min(30, e.a * 0.12), { life: 66, rot: 0 }); f.fl = 7; f.fc = WH; f.rec = { t: 0, d: -f.face, p: q, u: 0 }; } else if (e.b === 2) { F.ring(f.x, -f.y - 220, 90, 10, Q.m, 16, 10); F.gather(() => [f.x, -f.y - 240], Q, 16, 12, 120); } else F.burst(f.x, -f.y - 250, 3, [Q.l, WH], { v1: 4 }); break;
    case EV.SPLIT: if (e.b === 2) { F.ring(f.x, -f.y - 108, 30, 150, P.m, 20, 13); for (const s of [-1, 1]) F.slash({ at: () => [f.x + s * 10, -f.y - 108], r: 104, a0: s > 0 ? -1.5 : Math.PI + 1.5, sw: s * 3, w: 22, P, life: 16 }); } else if (e.b === 1) F.num(f.x, -f.y - 220, 'CHẶN NỬA SAU', sc.st('b', 60, '#ffffff', '#3d2360', 6), 22, { rot: 0 }); else { F.num(f.x, -f.y - 200, String(e.a), sc.st('b', 60, '#e3c8ff', '#3d2360', 6), 26); f.fl = 3; f.fc = 0xcdb6e3; F.hit(f.x, -f.y - 120, 0, 0.35, P, P); } break;
    case EV.FLICK: if (e.a === 1) F.num(f.x, -f.y - 236, 'D = 0: thủng thế chặn', sc.st('m', 60, '#7d5306', '#ffffff', 6), 24, { rot: 0 }); else if (e.a === 2) { F.num(f.x, -f.y - 236, 'q = 4: xuyên chặn!', sc.st('m', 60, '#7d2306', '#ffffff', 6), 28, { rot: 0, life: 60 }); F.ring(f.x, -f.y - 110, 20, 190, GOLD, 18, 16); F.rays(f.x, -f.y - 110, 30, 220, 12, GOLD, 14, 9); sc.punch(0.03, f.x, -f.y - 110, -f.face * 6, 0); } else F.ring(f.x, -f.y - 110, 40, 150, e.a === 3 ? Q.m : P.m, 16, 11); break;
    case EV.ENERGY: F.num(f.x, -f.y - 230, `+${e.a} năng lượng`, sc.st('b', 60, '#ffe27a', '#5a3b04', 6), 26, { rot: 0, life: 60 }); F.ring(f.x, -10, 20, 120, GOLD, 20, 8, { flat: 0.3 }); break;
    case EV.ARMOR: { const x = X(e.a), y = Y(e.b); F.hit(x, y, flip(-f.face, 0), 0.9, P, P); F.num(x, y - 30, String(e.c), sc.st('b', 60, '#e3c8ff', '#3d2360', 6), 22); f.fl = 4; f.fc = 0xcdb6e3; sc.shake(5); sc.punch(0.015, x, y, -f.face * 5, 0); break; }
    case EV.NOMUL: F.num(f.x, -f.y - 236, '√2 ∉ ℚ: không nhân được', sc.st('m', 60, '#7a2a1b', '#ffffff', 6), 24, { rot: 0 }); break;
    case EV.CLAMP: { F.num(f.x, -f.y - 236, `|xₘ − xₙ| < ε: tối đa ${e.b}`, sc.st('m', 60, '#3d2360', '#ffffff', 6), 24, { rot: 0 }); const d = f.face; F.add(14, (G, t, k) => { for (const s of [-1, 1]) strip(G, f.x + 60 * d, -f.y - 112 + s * lerp(90, 26, ez.out3(k)), f.x + 130 * d, -f.y - 112 + s * lerp(90, 26, ez.out3(k)), 9 * (1 - k) + 1, P.m, 1 - k, 6); }); break; }
    case EV.PRIME: { for (const q of [0, 1]) F.ring(sc.fig[q].x, -sc.fig[q].y - 250, 10, 40, sc.pal[e.p].m, 12, 4); break; }
    case EV.BEAT: if (g.p[e.p].ch === 1) bridgeCut(sc, F, g, e, P); else { sc.shake(3); const z = e.b; F.add(16, (g2, t, k) => { sc.floorQuad(z * 360, z * 360 + 360, WH, 0.6 * (1 - k)); }, 0); if (e.c) { let done = 0; F.add(9, (g2, t) => { if (done || t < 5) return; done = 1; sc.shake(12); sc.punch(0.02, z * 360 + 180, -60, 0, 12); for (const s of [0, 1]) { F.slam(z * 360 + s * 360, 0.8, P, 0xe8d6a8); F.burst(z * 360 + s * 360, -10, 8, [P.m, P.l, P.d], { v0: 3, v1: 9, a0: -Math.PI / 2, sp: 1.2 }); } }, 0); F.num(z * 360 + 180, -330, 'SẬP CỬA!', sc.st('b', 60, '#ffffff', '#7a3a06', 6), 34, { rot: 0, life: 44 }); } } break;
    default: break;
  }
}
// khiên vỡ: các mặt văng ra ngoài
function shieldPop(sc, F, e, f, P) {
  const y = -f.y - 110, x = f.x, n = e.a ? 6 : 4, V = []; for (let i = 0; i < n; i++) V.push([i / n * TAU + 0.4, R(0.8, 1.2), R(-0.25, 0.25)]);
  F.add(26, (G, t, k) => { const a = k > 0.5 ? (1 - k) * 2 : 1; for (const [q, m, w] of V) { const d = 60 + 250 * m * ez.out3(k), cx = x + Math.cos(q) * d, cy = y + Math.sin(q) * d, p = polyPts(cx, cy, 46 * (1 - k * 0.4), e.a ? 4 : 3, q + t * w); G.poly(p.map((v, j) => v + (j & 1 ? 8 : 5)), COL(0x12141c, 0.22 * a)); G.poly(p, COL(P.l, 0.75 * a)); G.path(p, 6, COL(P.d, a), 1, 8, COL(P.m, 0.6 * a), true); } });
  F.ring(x, y, 40, 270, P.m, 22, 26); F.ring(x, y, 20, 220, WH, 18, 18); F.rays(x, y, 50, 300, 16, P.l, 18, 12); F.burst(x, y, 20, [WH, P.l, P.m, P.d], { v0: 5, v1: 14, k: 1 }); F.slam(x, 1.3, P, dusty(sc)); F.focus(x, y, 12, { c: P.l, r: 230, a: 0.6 }); F.shock(x, y, 320, 0.03); sc.shake(11); sc.punch(0.04, x, y, 0, 0); F.num(x, y - 150, `${e.a ? 8 : 4} đỉnh × 10`, sc.st('b', 60, '#ffffff', '#16325c', 6), 28, { rot: 0, life: 56 });
}

// ================= ĐÒN THƯỜNG =================
function whoosh(sc, F, g, e, p, f, P) {
  const d = f.face, mv = e.a, c = CH[p.ch], at = (dx, dy) => () => [f.x + dx * d, -f.y - dy];
  if (mv === 20) { const j = R(-26, 26); F.thrust({ at: at(0, 126 + j), d, x0: 46, len: 104, w: 34, P, life: 8 }); return; }   // từng cú đấm trong chuỗi của Cauchy
  if (mv === M.T) { F.thrust({ at: at(0, 120), d, x0: 30, len: 76, w: 18, P, life: 9 }); return; }
  const n = mv === M.W ? c.W : mv === M.E ? c.E : mv === M.D ? c.D : mv === M.JW ? c.JW : mv === M.JE ? c.JE : null; if (!n) return;
  const on = () => p.st === S.ATK && p.mv === mv, delay = Math.max(0, n.s - 2), rc = 60 + n.rg / 20, hv = mv === M.E || mv === M.D || mv === M.JE;
  const sl = (o) => F.slash({ P, delay, on, ...o, a0: flip(d, o.a0), sw: d * o.sw }), th = (o) => F.thrust({ P, delay, on, d, ...o }), late = (fn, dl = delay, layer = 0) => { const q = F.add(2, () => { if (!q.z && on()) { q.z = 1; fn(); } }, layer); q.t = -dl; };
  if (hv && p.y === 0) late(() => F.smoke(f.x - 24 * d, 4, dusty(sc), 0.8, -d));
  if (EXTRA[p.ch] && EXTRA[p.ch].whoosh) { EXTRA[p.ch].whoosh({ sc, F, p, f, P, d, mv, n, at, sl, th, late, rc, delay, on }); return; }
  if (mv === M.JW) { sl({ at: at(16, 92), r: rc - 34, a0: -0.9, sw: 2.1, w: 24, life: 10 }); return; }
  if (mv === M.JE) { sl({ at: at(8, 98), r: rc - 26, a0: -1.9, sw: 3.0, w: p.ch === 3 ? 52 : 42, life: 15 }); if (p.ch === 3) late(() => F.add(10, (G, t, k) => { for (let q = -1; q < 2; q++) kite(G, f.x + (30 + q * 24) * d, -f.y + 6, f.x + (30 + q * 24) * d, -f.y - 120 - 40 * k, 12 * (1 - k), COL(q ? P.l : WH, 1 - k), 0.2); })); return; }
  switch (p.ch) {
    case 0: // ê ke chém thành cung có vạch chia độ
      if (mv === M.W) sl({ at: at(30, 126), r: 92, a0: -1.3, sw: 1.9, w: 24, life: 10 }); else if (mv === M.E) sl({ at: at(18, 106), r: rc - 30, a0: -1.5, sw: 2.25, w: 48, life: 16, more: (G, x, y, A, r, W, a) => { for (let q = 1; q < 9; q++) { const h = A - d * q * 0.2; G.line(x + Math.cos(h) * (r + 16), y + Math.sin(h) * (r + 16), x + Math.cos(h) * (r + (q % 3 ? 26 : 36)), y + Math.sin(h) * (r + (q % 3 ? 26 : 36)), 3, COL(P.d, a * (1 - q / 9))); } } });
      else { sl({ at: at(66, 120), r: 122, a0: 1.5, sw: -2.9, w: 44, ex: 0.78, ey: 1.4, life: 16 }); late(() => F.add(16, (G, t, k) => { const a = 1 - k, u = ez.out3(cl(k * 1.8)), x = f.x, y = -f.y; const q = [x + 34 * d, y - 12, x + 128 * d, y - 12, x + 74 * d, y - 12 - 268 * u]; G.poly(q, COL(P.l, 0.4 * a)); G.path(q, 13 * a + 1, COL(0x1d1f29, 0.8 * a), 1, 0, 0, true); G.path(q, 8 * a + 1, COL(P.m, a), 1, 8, COL(P.m, 0.5 * a), true); }), delay, 1); } break;
    case 1: { // mực xanh quét thành vòng xoáy
      const ink = (m, r0, r1) => late(() => { for (let q = 0; q < m; q++) F.p(f.x + R(r0, r1) * d, -f.y - R(70, 170), R(2, 8) * d, R(-6, 1), { k: 2, c: q & 1 ? P.d : P.m, s: R(3, 8), g: 0.42, life: 28 }); }, delay + 1, 1);
      if (mv === M.W) { sl({ at: at(22, 118), r: rc - 34, a0: -1.4, sw: 2.2, w: 22, life: 10 }); ink(4, 80, 130); } else if (mv === M.E) { sl({ at: at(20, 108), r: rc - 36, a0: -2.7, sw: 4.6, w: 46, ey: 0.62, life: 18 }); sl({ at: at(20, 108), r: rc - 84, a0: 0.4, sw: 4.4, w: 30, ey: 0.62, life: 17, delay: delay + 1 }); ink(9, 90, 170); } else for (let q = 0; q < 3; q++) { sl({ at: at(0, 40 + q * 78), r: rc - 26 - q * 8, a0: q * 1.6, sw: 5.2, w: 34 - q * 4, ey: 0.34, life: 17, delay: delay + q * 2 }); } break; }
    case 2: // thước và kính viễn vọng: một đường đâm thẳng có vạch đo
      if (mv === M.W) th({ at: at(0, 205), x0: 62, len: rc - 58, w: 24, life: 10 }); else if (mv === M.E) { th({ at: at(0, 208), x0: 52, len: rc - 40, w: 46, life: 16 }); late(() => F.add(16, (G, t, k) => { const a = 1 - k, y0 = -f.y - 208, u = ez.out3(cl(k * 3)); for (let q = 0; q <= 8 * u; q++) { const x = f.x + (66 + (rc - 60) * q / 8) * d; G.line(x, y0 + 26, x, y0 + (q % 4 ? 38 : 50), 3.4, COL(P.d, a)); } const tx = f.x + rc * d; for (const [r, w] of [[60, 5], [38, 7]]) G.circle(tx, y0, r * (0.5 + u), COL(P.l, a), w * a, 8, COL(P.m, 0.6 * a)); }), delay, 1); } else sl({ at: at(26, 140), r: rc - 34, a0: 1.1, sw: -2.7, w: 46, life: 17 }); break;
    case 3: // nắm đấm: khối lực đặc, vòng ép không khí
      if (mv === M.W) { th({ at: at(0, 122), x0: 34, len: rc - 24, w: 44, life: 11 }); sl({ at: at(46, 122), r: 84, a0: -0.95, sw: 1.9, w: 22, b: 1, life: 10, delay: delay + 1 }); } else if (mv === M.E) { th({ at: at(0, 116), x0: 10, len: rc, w: 96, life: 16 }); for (let q = 0; q < 2; q++) sl({ at: at(54 + q * 46, 114), r: 124 - q * 14, a0: -1.05, sw: 2.1, w: 40 - q * 10, b: 1, life: 15, delay: delay + 1 + q * 2 }); late(() => { F.smoke(f.x, 6, dusty(sc), 1.1, -d); sc.punch(0.01, f.x, -110, d * 5, 0); }, delay + 1); } else sl({ at: at(54, 124), r: 126, a0: 1.6, sw: -3.1, w: 54, ex: 0.76, ey: 1.45, life: 17 }); break;
    default: // tay áo hất, ngăn kéo phóng ra
      if (mv === M.W) sl({ at: at(28, 122), r: rc - 44, a0: 1.05, sw: -2.2, w: 26, life: 10 }); else if (mv === M.E) { th({ at: at(0, 118), x0: 34, len: rc - 30, w: 66, life: 15 }); late(() => F.add(15, (G, t, k) => { const a = 1 - k, z = 70 + 60 * ez.out3(k), x = f.x + (rc - 26) * d, y = -f.y - 118; G.rect(x, y, z, z, COL(0x1d1f29, 0.8 * a), 5, 15 * a + 2); G.rect(x, y, z, z, COL(P.m, a), 5, 10 * a + 1); G.rect(x, y, z * 0.62, z * 0.62, COL(WH, a), 4, 5 * a + 1); }), delay + 1, 1); } else { th({ at: at(0, 26), x0: 30, len: rc - 24, w: 52, life: 16 }); late(() => { for (let q = 0; q < 4; q++) F.smoke(f.x + (90 + q * 40) * d, 2, dusty(sc), 0.8, d); }, delay + 1); } break;
  }
}

// ================= RA CHIÊU =================
// nhãn công thức nhỏ hiện cạnh người ra chiêu
export const CAP = [
  { 6: ['p345', 'c0b'], 7: ['n32', 'n43'], 8: ['r2', 'r2'] }, { 6: ['e90', 'e180'], 7: ['ogh', 'ogh'], 8: ['tet', 'cub'] }, { 7: ['fer5', 'fer17'] }, { 6: ['ind', 'ind'], 8: ['fsum', 'fspl'] }, { 6: ['ph3', 'ph4'], 8: ['ap1', 'ap3'] }, { 6: ['fw5', 'fw7'], 7: ['ftm', 'fth'], 8: ['fdn', 'fdn'] },
];
// số khung khởi động của chiêu, để nét lấy đà khép lại đúng lúc chiêu bung ra
const startup = (p, mv, v) => { const c = CH[p.ch], q = mv === M.S1 ? c.s1 : mv === M.S2 ? c.s2 : mv === M.S3 ? c.s3 : c.u; return q.s ?? (v ? q.sE : q.sW) ?? 8; };
function cast(sc, F, g, e, p, f, P) {
  const k = CAP[p.ch][e.a], y = -f.y, d = f.face, s = startup(p, e.a, e.b); if (e.a !== M.U && k && !(p.ch === 1 && e.a === M.S3)) { const key = k[e.b]; F.add(46, (G, t, q) => { const a = q < 0.12 ? q / 0.12 : q > 0.75 ? (1 - q) / 0.25 : 1; sc.tag(key, f.x - 104 * d, sc.top(y - 236 - 12 * ez.out3(q), 222), 21, P.m, { a, rot: -0.05 * d }); }); }
  if (s >= 6) F.gather(() => [f.x + f.rig.hand[0] * f.turn, -f.y + f.rig.hand[1]], P, s, 10, 126);
  if (p.y === 0) { F.ring(f.x, 6, 18, 128, P.m, 17, 14, { flat: 0.2, layer: 0 }); F.smoke(f.x, 5, dusty(sc), 0.75); F.crack(f.x, 0.35, { life: 50 }); } sc.punch(0.012, f.x, y - 110, 0, 3);
  // hình gốc của người ra chiêu lóe lên sau lưng: nét dày có viền mực
  F.add(20, (G, t, q) => { const r = 44 + 88 * ez.out3(q), a = 1 - q, x = f.x, yy = -f.y - 108, w = 15 * a + 1; if (p.ch === 1) { for (const [m, ww, c] of [[1, w + 6, 0x1d1f29], [1, w, P.m], [0.68, w * 0.6, P.l]]) G.circle(x, yy, r * m, COL(c, a), ww); return; } if (p.ch === 3) { let h = 15, o = -r; for (let i = 0; i < 6; i++) { G.rect(x, yy + o, r * 1.9, h * a + 5, COL(0x1d1f29, 0.8 * a), 2); G.rect(x, yy + o, r * 1.9, h * a + 0.5, COL(i & 1 ? P.l : P.m, a), 2); o += h + 13; h *= 0.64; } return; } if (p.ch === 4) { for (let i = 0; i < 4; i++) for (const [ww, c] of [[w * 0.7 + 5, 0x1d1f29], [w * 0.7, P.m]]) G.rect(x + (i & 1 ? 1 : -1) * r * 0.52, yy + (i & 2 ? 1 : -1) * r * 0.52, r * 0.86, r * 0.86, COL(c, a), 3, ww); return; } const pts = p.ch === 0 ? polyPts(x, yy, r * 1.3, 3, -Math.PI / 2 + q) : p.ch === 2 ? polyPts(x, yy, r * 1.05, 17, q * 2) : polyPts(x, yy, r * 1.05, 4, q * 0.6); G.path(pts, w + 6, COL(0x1d1f29, 0.85 * a), 1, 0, 0, true); G.path(pts, w, COL(P.m, a), 1, 10, COL(P.m, 0.5 * a), true); G.path(pts, w * 0.4, COL(P.l, a), 1, 0, 0, true); }, 0);
  if (EXTRA[p.ch] && EXTRA[p.ch].cast) EXTRA[p.ch].cast(sc, F, g, e, p, f, P);
}
// lướt: cú đạp đất, vệt gió nhọn chạy theo người
function dashFx(sc, F, e, p, f, P, dust) {
  const x = X(e.b), d = e.c, fwd = e.a === 1; if (e.a === 3) { for (const s of [0, Math.PI]) F.slash({ at: () => [f.x, -f.y - 100], r: 84, a0: s, sw: 3.4, w: 24, P, life: 15 }); F.ring(x, -f.y - 100, 50, 120, P.m, 16, 10); return; }
  F.smoke(x, fwd ? 7 : 4, dust, fwd ? 1 : 0.8, -d); if (fwd) { F.rubble(x, 3, [shade(dust, 0.75)], 0.6); F.ring(x, 5, 16, 84, WH, 13, 8, { flat: 0.2, layer: 0 }); }
  const L = []; for (let i = 0; i < (fwd ? 8 : 4); i++) L.push([R(24, 230), R(0.6, 1.25), R(5, 12), R(0, 0.3), i % 3]); F.add(fwd ? 17 : 12, (G, t, k) => { for (const [h, m, w, q, c] of L) { const u = cl((k - q) / (1 - q)); if (u <= 0 || u >= 1) continue; const x1 = f.x - d * (26 + 60 * u), x0 = x1 - d * (fwd ? 230 : 120) * m * (1 - u * 0.5); kite(G, x1, -f.y - h, x0, -f.y - h, w * (1 - u), COL(c === 0 ? WH : c === 1 ? P.l : P.m, 0.85 * (1 - u)), 0.25); } }, 0);
  if (!fwd) return; if (EXTRA[p.ch] && EXTRA[p.ch].dash) { EXTRA[p.ch].dash(sc, F, e, p, f, P, dust); return; }
  if (p.ch === 0) F.add(18, (G, t, k) => { const u = ez.out3(k), a = 1 - k; G.poly([x, -6, x + 230 * d * u, -6, x + 230 * d * u, -6 - 54 * a], COL(P.m, 0.85 * a)); G.poly([x + 60 * d * u, -6, x + 230 * d * u, -6, x + 230 * d * u, -6 - 30 * a], COL(P.l, a)); }, 0); else if (p.ch === 1) F.add(20, (G, t, k) => { for (let q = 0; q < 4; q++) { const r = 46 * (1 - k * 0.5), xx = x + d * q * 62 * ez.out3(k), a = 0.9 * (1 - k); G.circle(xx, -58, r, COL(0x1d1f29, 0.5 * a), 10 * (1 - k) + 2); G.circle(xx, -58, r, COL(q & 1 ? P.l : P.m, a), 7 * (1 - k) + 1); } }, 0); else if (p.ch === 2) F.add(28, (G, t, k) => { const a = k > 0.6 ? (1 - k) / 0.4 : 1, u = cl(k * 2.6); G.box(Math.min(x, x + d * 250 * u), -7, 250 * u, 7, COL(P.d, a), 2); for (let q = 0; q <= 8 * u; q++) G.line(x + d * q * 30, -8, x + d * q * 30, -8 - (q & 1 ? 14 : 26), 4, COL(P.d, a)); }, 0); else if (p.ch === 3) F.slash({ at: () => [f.x + 26 * d, -f.y - 110], r: 104, a0: flip(d, -1.1), sw: d * 2.2, w: 34, b: 1, P, life: 17 });
}
// đỡ rồi trả đòn
function parry(sc, F, g, e, p, f, P, Q) {
  if (e.a === 0) {
    const x = X(e.c), y = Y(e.d); F.star(x, y - 110, 86, P.m, { n: 4, life: 18 }); F.ring(x, y - 110, 30, 250, WH, 22, 18); F.focus(x, y - 110, 14, { c: P.l, r: 220 }); sc.dimKick(0.45, shade(P.d, 0.4)); F.shock(x, y - 110, 300, 0.03); sc.flash(0xfff0e0, 0.32, 0.05); sc.shake(8); sc.punch(0.05, x, y - 110, 0, 0); const D = g.p[1 - e.p].x >= p.x ? 1 : -1;
    F.add(34, (G, t, k) => { const a = 1 - k, s = 210, u = cl(k * 4), x1 = lerp(x, x + s * D, u), y1 = lerp(y - 10, y - 10 - s, u); G.path([x, y - 10, x + s * D, y - 10, x + s * D, y - 10 - s, x, y - 10 - s], 6, COL(P.d, a * 0.85), 1, 0, 0, true); for (const [w, c] of [[60, 0x1d1f29], [48, P.m], [26, P.l], [11, WH]]) kite(G, x - 60 * D, y + 50, x1 + 60 * D * u, y1 - 60 * u, w * a, COL(c, a), 0.55, c === P.m ? COL(P.m, 0.6 * a) : 0); sc.fm('rt2', x + s * 0.5 * D - 44 * D, y - 10 - s * 0.5 - 40, 44, { a }); }, 0);
    F.num(x, y - 268, e.b ? 'PHẢN ĐÒN!' : 'ĐỠ ĐƯỢC', sc.st('b', 60, '#ffffff', '#7a2a1b', 6), 34, { rot: 0, life: 56 }); return;
  }
  const v = GV[e.c] || GV[0], cx = f.x + 20 * f.face, cy = -f.y - 122, d = f.face, q = e.b ? 1 : 2.2, an = Math.atan2(v[1], v[0] * d); F.hit(cx + 70 * v[0] * d, cy + 70 * v[1], an, q, P, Q); F.ring(cx, cy, 40, e.b ? 170 : 290, WH, 20, e.b ? 11 : 22); sc.shake(e.b ? 5 : 10); sc.punch(e.b ? 0.02 : 0.055, cx, cy, v[0] * d * 9, v[1] * 9);
  for (let i = 0; i < 3; i++) { const e2 = F.slash({ x: cx, y: cy, r: 84 + i * 30, a0: an - 1.0, sw: 2.0, w: 30 - i * 7, b: 1, P, life: 14 }); e2.t = -i * 2; }
  if (!e.b) { sc.flash(0xf0e4ff, 0.34, 0.05); sc.dimKick(0.5, shade(P.d, 0.4)); F.focus(cx, cy, 15, { c: P.l, r: 230 }); F.shock(cx, cy, 320, 0.032); F.slam(f.x, 1, P, dusty(sc)); }
  F.add(40, (G, t, k) => { const a = k > 0.6 ? (1 - k) / 0.4 : 1, u = ez.out3(cl(k * 3)); let w = v; if (e.b) { const s = e.c === 1 ? 0 : 1; w = GV[s]; } arrow(G, cx + w[0] * 250 * d, cy + w[1] * 210 - 18, cx + w[0] * 70 * d, cy + w[1] * 70 - 18, 10, 0xd8452a, a * cl(1.4 - k * 1.4)); arrow(G, cx, cy, cx + v[0] * (80 + 230 * u) * d, cy + v[1] * (80 + 230 * u), 18, P.d, a, 14); });
  F.add(54, (G, t, k) => sc.fm(e.b ? 'cos45' : 'cos0', f.x, cy - 176 - 14 * k, 32, { a: k > 0.7 ? (1 - k) / 0.3 : cl(k * 8) }));
}

// ================= VẬT THỂ XUẤT HIỆN =================
function spawnFx(sc, F, g, e, p, f, P) {
  const dust = dusty(sc), d = f.face; switch (e.a) {
    case K.NOTE: F.ring(X(e.c), Y(e.d), 8, 96, P.m, 14, 12); F.hit(X(e.c), Y(e.d), flip(d, 0), 0.5, P, P, { s: 26 }); sc.punch(0.01, X(e.c), Y(e.d), -d * 4, 0); break;
    case K.RING: F.ring(X(e.c), Y(e.d), 10, 120, P.m, 14, 13); F.hit(X(e.c), Y(e.d), flip(d, 0), 0.7, P, P, { s: 28 }); sc.punch(0.012, X(e.c), Y(e.d), -d * 5, 0); break;
    case K.OGH: { const x = X(e.c); F.star(x, -70, 60, P.m, { n: 10 }); F.ring(x, -62, 14, 104, P.m, 16, 16); F.slam(x, 0.7, P, dust); F.burst(x, -50, 7, [P.m, P.l, WH], { up: 4 }); sc.shake(4); sc.punch(0.012, x, -40, 0, 6); break; }
    case K.POLY: F.ring(X(e.c), Y(e.d), 20, 140, P.m, 14, 12); F.rays(X(e.c), Y(e.d), 40, 150, 10, P.l, 12, 8); sc.punch(0.012, X(e.c), Y(e.d), -d * 5, 0); break;
    case K.TRI: F.hit(X(e.d), -135, flip(d, 0), 1.2, P, P); F.burst(X(e.d), -135, 8, [0xffe27a, P.l], { v0: 3, v1: 9 }); sc.shake(5); sc.punch(0.02, X(e.d), -135, -d * 9, 0); break;
    case K.PIG: F.burst(f.x, -f.y - 200, 12, [P.w, 0xe6dcc6], { k: 1, v1: 7, up: 5 }); F.rays(f.x, -f.y - 210, 30, 150, 9, P.l, 13, 7, -Math.PI / 2, 2); break;
    case K.SQ: { const n = e.b, x = f.x + 80 * d; sc.shake(n === 5 ? 9 : 7); F.slam(x, n * 0.32, P, dust); sc.punch(0.02 + n * 0.006, x, -90, d * n * 1.6, 0); if (n !== 5) { F.ring(x, -90, 30, 200, P.m, 18, 18); F.burst(f.x + 60 * d, -60, 10, [P.m, P.l, WH], {}); } else { F.focus(x, -110, 16, { c: P.l, r: 260 }); sc.dimKick(0.4, shade(P.d, 0.4)); } break; }
    case K.MINE: F.slam(f.x + 30 * d, 0.5, P, dust); sc.shake(3); sc.punch(0.01, f.x, 0, 0, 5); break; case K.BELL: sc.shake(5); break; default: break;
  }
}
function boom(sc, F, g, e, p, f, P, Q) {
  const st = sc.stage, dust = dusty(sc); switch (e.a) {
    case 5: { const x = X(e.b); F.burst(x, -100, 14, [P.m, P.l, WH], { v1: 12 }); F.slam(x, 1.6, P, dust); sc.shake(9); sc.punch(0.03, x, -60, 0, 8); F.shock(x, -100, 240, 0.02); break; }
    case 6: { // điểm H: cột sáng phụt lên
      const x = X(e.b); sc.shake(8); sc.punch(0.03, x, -110, 0, -8); F.star(x, -84, 80, P.m, { n: 13, life: 20 }); F.slam(x, 1.7, P, dust); F.shock(x, -110, 280, 0.026); F.burst(x, -60, 18, [P.m, P.l, WH, P.d], { v0: 5, v1: 14, a0: -Math.PI / 2, sp: 0.7 }); st.hit && st.hit(1, x);
      F.add(26, (G, t, k) => { const a = 1 - k, u = ez.out3(cl(k * 3)), w = 150 * (1 - ez.in(k)); for (const [m, c] of [[1.16, 0x1d1f29], [1, P.m], [0.66, P.l], [0.32, WH]]) kite(G, x, 14, x, 14 - 520 * u, w * m, COL(c, a * (c === 0x1d1f29 ? 0.75 : 1)), 0.22, c === P.m ? COL(P.m, 0.7 * a) : 0); for (let q = 0; q < 4; q++) { const v = cl(k * 1.5 - q * 0.1), b = (1 - v) * (v > 0 ? 1 : 0); G.oval(x, -44 - 320 * ez.out(v) * (q + 1) / 4, 92 * (0.7 + 0.45 * v), 30, 0, COL(0x1d1f29, 0.7 * b), 15 * b + 3); G.oval(x, -44 - 320 * ez.out(v) * (q + 1) / 4, 92 * (0.7 + 0.45 * v), 30, 0, COL(q & 1 ? P.l : P.m, b), 11 * b + 1); } });
      F.num(x, -330, 'GH = 2·OG', sc.st('m', 60, '#16325c', '#ffffff', 6), 30, { rot: 0, life: 54 }); break; }
    case 7: { sc.shake(8); sc.punch(0.014, sc.cam.x, 0, 0, -9); for (let q = 0; q < NC; q++) if ((e.b >> q) & 1) { const x = q * U + 30; F.crack(x, 0.55, { c: shade(P.d, 0.7), life: 60 }); F.rubble(x, 3, [shade(dust, 0.75), P.d], 0.9); F.ring(x, 4, 14, 96, WH, 15, 10, { flat: 0.2, layer: 0 }); F.burst(x, -20, 5, [P.m, P.l, WH], { a0: -Math.PI / 2, sp: 0.5, v0: 6, v1: 17 }); } st.hit && st.hit(0.7, 720); break; }
    case 9: { let any = 0; const v = p.mvv, w = (own(g, K.PIG, e.p) || { c: v ? 2 : 3, d: v ? 4 : 3 }), W = w.c * U; for (let h = 0; h < w.d; h++) { const n = (e.c >> (3 * h)) & 7; if (!n) continue; any = Math.max(any, n); const x = e.b * U + (h + 0.5) * W; F.ring(x, 4, 20, W * 0.6 + n * 12, n > 1 ? GOLD : WH, 16, 8 + n * 3, { flat: 0.2, layer: 0 }); F.smoke(x, 3 + n * 2, dust, 0.7 + n * 0.15); F.burst(x, -20, 4 + n * 3, [P.w, 0xe6dcc6, P.l], { k: 1, up: 4, v1: 9 }); if (n > 1) { F.crack(x, 0.4 + n * 0.25); F.star(x, -30, 44 + n * 9, P.m, { n: 9 }); F.num(x, -80, `${n} con!`, sc.st('b', 60, '#ffe08a', '#5a3b04', 6), 28, { rot: 0 }); } } if (any) { sc.shake(4 + any * 2); sc.punch(0.006 * any, sc.cam.x, 0, 0, any * 4); } break; }
    case 11: { const x = X(e.b); F.star(x, -50, 80, P.m, { n: 11 }); F.rays(x, -10, 20, 280, 12, P.l, 18, 14, -Math.PI / 2, 1.7); F.burst(x, -20, 16, [P.m, P.l, P.w], { a0: -Math.PI / 2, sp: 0.8, v0: 6, v1: 16 }); F.slam(x, 1.3, P, dust); sc.shake(8); sc.punch(0.026, x, -40, 0, -9); F.shock(x, -40, 200, 0.022); break; }
    case 12: { const x = e.b * 360 + 180; sc.shake(18); sc.flash(0xffe0b0, 0.5, 0.05); sc.punch(0.08, x, -120, 0, 10); F.shock(x, -140, 480, 0.045, 30); F.focus(x, -130, 20, { c: 0xffd27a, r: 300, n: 38 }); sc.dimKick(0.55, 0x2a1206); F.ring(x, -120, 40, 440, GOLD, 28, 32); F.ring(x, -120, 20, 350, WH, 24, 22); for (let q = 0; q < 3; q++) { F.star(x + (q - 1) * 110, -110 - (q & 1) * 60, 104, q & 1 ? 0xff7a2a : 0xffb52a, { n: 12, life: 22 + q * 3 }); F.slam(x + (q - 1) * 120, 1.7, P, 0xe8d6a8, { c: 0x3a1a08, gl: 0xff7a2a }); } F.burst(x, -60, 34, [P.m, P.l, 0xff7a2a, WH], { v0: 6, v1: 20, a0: -Math.PI / 2, sp: 1.2 }); F.add(30, (G, t, k) => { for (let q = 0; q < 9; q++) { const xx = e.b * 360 + 20 + q * 40, h = (260 + ((q * 53) % 7) * 36) * ez.out3(cl(k * 2.4)) * (1 - cl(k * 1.6 - 0.6)), sw = Math.sin(sc.t * 0.4 + q) * 16; kite(G, xx, 8, xx + sw, -8 - h - 12, 66, COL(0x5a1a06, 0.85), 0.2); kite(G, xx, 6, xx + sw, -8 - h, 54, COL(q & 1 ? 0xff7a2a : 0xffc23a, 0.96), 0.2); kite(G, xx, 4, xx, -8 - h * 0.62, 26, COL(0xfff0b0, 1), 0.2); } G.blobE(x, -100, 260, 240, COL(0xff9a3a, 0.8 * (1 - k)), 1.3, true); }); st.hit && st.hit(2, x); break; }
    case 15: { const x = X(e.b); F.star(x, -26, 72, 0xffb52a, { n: 10 }); F.slam(x, 1, { m: 0xffb52a, d: 0x7a4a10 }, dust); F.burst(x, -20, 12, [0xffe27a, WH, 0xffb52a], { a0: -Math.PI / 2, sp: 1, v0: 4, v1: 11 }); sc.shake(5); sc.punch(0.01, x, 0, 0, 7); break; }
    case 30: { const a = sc.fig[0], b = sc.fig[1], x = (a.x + b.x) / 2; F.star(x, -130, 150, P.m, { n: 14, life: 26 }); F.ring(x, -130, 40, 420, WH, 28, 32); F.rays(x, -130, 60, 460, 22, P.l, 24, 16); F.burst(x, -130, 30, [P.m, P.l, WH, P.d], { v0: 6, v1: 20 }); F.slam(x, 2.6, P, dust); F.focus(x, -130, 22, { c: P.l, r: 280, n: 40 }); F.shock(x, -130, 460, 0.045, 30); sc.shake(17); sc.punch(0.09, x, -130, 0, 12); sc.flash(0xf4e8ff, 0.5, 0.05); st.hit && st.hit(2, x); break; }
    default: break;
  } void Q; void hoop; void dash; void INK; void tint;
}
// bảy cây cầu: mỗi nhát chém là một vệt lớn, để lại ván cầu gãy
function bridgeCut(sc, F, g, e, P) {
  const v = sc.fig[1 - e.p], x = v.x, y = -v.y - 118, n = e.a, q0 = [-0.5, 0.55, -0.15, 1.0, -0.95, 0.25, -0.7, 0.75][n % 8], last = e.b === 1 && n > 1, c = Math.cos(q0), s = Math.sin(q0);
  F.add(20, (G, t, k) => { const u = ez.out3(cl(k * 3.4)), w = ez.in(cl(k * 1.5 - 0.5)), a = 1 - k, L = 330, x0 = x - c * L * (1 - 2 * w), y0 = y - s * L * (1 - 2 * w), x1 = x - c * L + 2 * c * L * u, y1 = y - s * L + 2 * s * L * u; for (const [m, h] of [[64, 0x1d1f29], [50, P.m], [30, P.l], [13, WH]]) kite(G, x0, y0, x1, y1, m * a, COL(h, a), 0.6, h === P.m ? COL(P.m, 0.7 * a) : 0); for (let q = -4; q <= 4; q++) { const px = x + c * q * 56, py = y + s * q * 56; G.line(px + s * 20, py - c * 20, px - s * 20, py + c * 20, 5, COL(P.d, 0.85 * a)); } });
  F.burst(x, y, 8, [P.l, WH, P.m, P.d], { v0: 5, v1: 14, a0: q0, sp: 0.5, k: 1 }); sc.shake(last ? 14 : 4.5); sc.punch(last ? 0.08 : 0.018, x, y, c * (last ? 14 : 7), s * (last ? 14 : 7)); if (last) { F.star(x, y, 150, P.m, { n: 14, life: 24 }); F.ring(x, y, 30, 380, WH, 26, 28); F.focus(x, y, 20, { c: P.l, r: 260, n: 38 }); F.slam(x, 2, P, dusty(sc)); F.shock(x, y, 420, 0.04, 28); }
}
