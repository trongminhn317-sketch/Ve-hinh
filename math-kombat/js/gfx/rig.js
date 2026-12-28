// Bộ xương giấy: từ tư thế tính vị trí từng mảnh, rồi vẽ bóng đổ trước, mảnh giấy sau.
import { COL } from './gl.js';
import { SKEL, EYE } from './art/chars.js';
import { KEYS, targetPose, STANCE } from './poses.js';
import { S, M } from '../core/const.js';

// đỉnh đầu (kể cả mũ, tóc) cao bao nhiêu khi đứng thủ
export const TOP = [255, 288, 328, 268, 268, 262];
const IK = { r1: 0, r2: 0, x: 0, y: 0, hx: 0, hy: 0, st: 1 };
function ik(jx, jy, tx, ty, l1, l2, bend) {
  let dx = tx - jx, dy = ty - jy, d = Math.hypot(dx, dy) || 0.01; const mx = (l1 + l2) * 0.998, st = d > mx ? Math.min(1.4, d / mx) : 1, a = l1 * st, b = l2 * st;
  const dd = Math.max(Math.abs(a - b) + 0.5, Math.min(a + b - 0.01, d)), t = Math.atan2(dy, dx), k = Math.acos(Math.max(-1, Math.min(1, (a * a + dd * dd - b * b) / (2 * a * dd)))) * bend, a1 = t + k;
  const ex = jx + Math.cos(a1) * a, ey = jy + Math.sin(a1) * a, hx = jx + (dx / d) * dd, hy = jy + (dy / d) * dd;
  IK.r1 = a1 - Math.PI / 2; IK.r2 = Math.atan2(hy - ey, hx - ex) - Math.PI / 2; IK.x = ex; IK.y = ey; IK.hx = hx; IK.hy = hy; IK.st = st; return IK;
}

export class Rig {
  constructor(atlas, key, ch, pal, scale = 1) {
    this.m = atlas.map; this.k = key; this.ch = ch; this.pal = pal; this.sk = SKEL[ch]; this.scale = scale; this.P = { ...STANCE[ch] }; this.n = 0; this.parts = []; for (let i = 0; i < 40; i++) this.parts.push({ s: null, x: 0, y: 0, r: 0, sx: 1, sy: 1, k: 0 });
    this.lag = 0; this.lagV = 0; this.flare = 0; this.flareV = 0; this.lx = null; this.tipX = 0; this.tipY = 0; this.hand = [0, 0]; this.ghosts = []; this.spin = 0; this.ex = 0; this.blink = 100; this.headAt = [0, 0]; this.chest = [0, 0];
  }
  s(n) { return this.m[this.k + n]; }
  // hòa dần tới tư thế đích; snap: nhảy thẳng tới
  update(T, dt, vx, vy, snap) {
    const P = this.P, r = snap ? 1 : 1 - Math.pow(1 - (T.rate ?? 0.3), dt);
    for (const k of KEYS) P[k] += (T[k] - P[k]) * r; this.ex = T.ex | 0;
    // áo choàng, vạt áo: lò xo tắt dần kéo ngược chiều chuyển động
    const goal = Math.max(-1.1, Math.min(1.1, -vx * 0.055)); this.lagV += ((goal - this.lag) * 0.09 - this.lagV * 0.22) * dt; this.lag += this.lagV * dt;
    const g2 = Math.max(-0.6, Math.min(1.3, vy * 0.05)); this.flareV += ((g2 - this.flare) * 0.12 - this.flareV * 0.24) * dt; this.flare += this.flareV * dt;
    this.spin += dt * (0.01 + Math.abs(P.cl) * 0.12); if ((this.blink -= dt) < -7) this.blink = 90 + Math.random() * 160;
  }
  part(n, x, y, r, sx = 1, sy = 1, k = 0) { const s = this.s(n); if (!s) return; const p = this.parts[this.n++]; p.s = s; p.x = x; p.y = y; p.r = r; p.sx = sx; p.sy = sy; p.k = k; }
  solve() {
    const P = this.P, K = this.sk, c = this.ch; this.n = 0;
    const hx = P.hx, hy = -K.hip + P.hy, ct = Math.cos(P.ta), sn = Math.sin(P.ta), at = (x, y) => [hx + x * ct - y * sn, hy + x * sn + y * ct];
    const [sfx, sfy] = at(K.sf[0], K.sf[1]), [sbx, sby] = at(K.sb[0], K.sb[1]), [nx, ny] = at(2, -K.T); this.chest = at(6, -K.T * 0.62);
    // đồ sau lưng
    if (c === 0) { const [cx, cy] = at(-6, -K.T + 4); this.cape = [cx, cy]; }
    if (c === 1) { const [cx, cy] = at(-20, -K.T * 0.46); const s = 1 + P.cl; this.part('cl0', cx - this.lag * 12, cy + 4, 0, s, s); this.part('cl1', cx - this.lag * 16, cy + 3 - this.flare * 4, this.spin, s, s); this.part('cl2', cx - this.lag * 20, cy + 2 - this.flare * 8, 0, s, s); this.cloak = [cx, cy, 76 * s]; }
    if (c === 5) { const [cx, cy] = at(-2, -2); this.part('skb', cx, cy, P.ta * 0.5 + this.lag * 0.34 + this.flare * 0.14); }
    if (c === 4) { const [cx, cy] = at(-40, -K.T * 0.5); this.part('cab', cx, cy, P.ta * 0.9 + this.lag * 0.12 + (P.cl > 0.6 ? 0.1 : 0)); this.cab = [cx, cy]; }
    // tay sau
    let q = ik(sbx, sby, sbx + P.bx, sby + P.by, K.a1, K.a2, 1); const ba = [q.r1, q.r2, q.x, q.y, q.st, q.hx, q.hy]; this.back = [q.hx, q.hy];
    this.part('arm1b', sbx, sby, ba[0], 1, ba[4]); this.part('arm2b', ba[2], ba[3], ba[1], 1, ba[4]);
    if (c === 5) { if (!this.noq) this.part('prop2', q.hx, q.hy, P.px); this.nib = [q.hx - Math.sin(P.px) * 23, q.hy + Math.cos(P.px) * 23]; }   // noq: bút đang bay ngoài sân
    if (c === 4 && this.dove !== 0) this.dovePart(q.hx, q.hy);
    // chân
    const lb = ik(hx - K.hw, hy, P.g1, P.g2 - 10, K.l1, K.l2, -1); this.part('leg1b', hx - K.hw, hy, lb.r1, 1, lb.st); this.part('leg2b', lb.x, lb.y, lb.r2, 1, lb.st); this.part('foot', lb.hx, lb.hy, P.a2, 1, 1, 1);
    const lf = ik(hx + K.hw, hy, P.f1, P.f2 - 10, K.l1, K.l2, -1);
    this.part('leg1', hx + K.hw, hy, lf.r1, 1, lf.st); this.part('leg2', lf.x, lf.y, lf.r2, 1, lf.st); this.part('foot', lf.hx, lf.hy, P.a1);
    // thân
    if (c === 2) { const f = this.flare * 0.5; this.part('skb', hx - 2, hy - 2, P.ta * 0.4 + this.lag * 0.34 + 0.03 + f * 0.3, 1 + Math.max(0, f) * 0.25, 1); this.part('skf', hx + 2, hy - 2, P.ta * 0.35 + this.lag * 0.2 - f * 0.2, 1, 1); }
    const [ex, ey] = at(4, -K.T + K.headY), hr = P.ta * 0.45 + P.hd; if (c === 5) this.part('hb', ex, ey, hr + this.lag * 0.3 + this.flare * 0.08);
    this.part('body', hx, hy, P.ta); if (c === 3 || c === 5) this.part('collar', nx, ny + 10, P.ta);
    // đầu
    this.part('head', ex, ey, hr); this.headAt = [ex, ey];
    const E = EYE[c], ch = Math.cos(hr), sh = Math.sin(hr); const vx = ex + E[0] * ch - E[1] * sh, vy = ey + E[0] * sh + E[1] * ch; this.part('eye' + (this.ex === 0 && this.blink < 0 ? 4 : this.ex), vx, vy, hr, 1, 1, 2); if (c === 4) this.part('gls', vx, vy, hr, 1, 1, 2);
    // ngăn tủ phóng ra
    if (c === 4 && P.px > 6) { const low = P.cl > 0.55, y = low ? -16 : hy - K.T * 0.4, L = P.px; this.drw = [hx + 6, y, L + 60]; const n = 3; for (let i = 0; i < n; i++) this.part('drw', hx + 20 + (L + 30) * (i / (n - 1)), y, 0, 1.15 - i * 0.08, low ? 1.1 : 1.25); } else this.drw = null;
    // tay trước và đồ cầm
    q = ik(sfx, sfy, sfx + P.fx, sfy + P.fy, K.a1, K.a2, 1); const fa = [q.r1, q.r2, q.x, q.y, q.st]; this.hand = [q.hx, q.hy];
    const pa = P.pa, cp = Math.cos(pa), sp = Math.sin(pa), hX = q.hx, hY = q.hy;
    if (c === 0) { this.part('prop', hX, hY, pa); this.tip = [hX + cp * 64 - sp * 12, hY + sp * 64 + cp * 12]; } else if (c === 1) { this.part('prop', hX, hY, pa); this.tip = [hX + Math.sin(pa) * 98 + cp * 16, hY - Math.cos(pa) * 98 + sp * 16]; } else if (c === 2) {
      const L = P.px, seg = L > 60 ? 3 : 1; for (let i = seg - 1; i >= 0; i--) { const off = 14 + (L * i) / seg; this.part('prop2', hX + cp * off, hY + sp * off, pa, Math.max(0.35, (L / seg + 16) / 56), 1 - i * 0.14); }
      const e = 14 + L + 14; this.part('prop3', hX + cp * e, hY + sp * e, pa, 1, 1); this.part('prop', hX, hY, pa); this.tip = [hX + cp * (e + 14), hY + sp * (e + 14)];
    } else if (c === 5) { this.part('prop', hX, hY, pa); this.tip = [hX + cp * 62 + sp * 6, hY + sp * 62 - cp * 6]; } else if (c === 3) this.tip = [hX + 12, hY]; else this.tip = [hX + 8, hY];
    this.part('arm1', sfx, sfy, fa[0], 1, fa[4]); this.part('arm2', fa[2], fa[3], fa[1], 1, fa[4]);
    // xoay cả người quanh hông
    if (P.rr !== 0 || P.sx !== 1 || P.sy !== 1) {
      const cr = Math.cos(P.rr), sr = Math.sin(P.rr), X = hx, Y = hy; const tr = (x, y) => { let u = (x - X) * cr - (y - Y) * sr + X, v = (x - X) * sr + (y - Y) * cr + Y; return [u * P.sx, v * P.sy]; };
      for (let i = 0; i < this.n; i++) { const p = this.parts[i], a = tr(p.x, p.y); p.x = a[0]; p.y = a[1]; p.r += P.rr; }
      this.hand = tr(...this.hand); this.back = tr(...this.back); this.tip = tr(...this.tip); if (this.nib) this.nib = tr(...this.nib); this.headAt = tr(...this.headAt); this.chest = tr(...this.chest); if (this.cape) this.cape = tr(...this.cape);
    }
  }
  dovePart(x, y) { const s = this.k; this.k = s + 'dv'; const f = Math.sin(this.spin * 14) * 0.25 + (this.flap || 0); this.part('w', x + 6, y - 14, -0.2 - f, 0.8, 0.8); this.part('b', x + 6, y - 12, 0, 0.8, 0.8); this.part('w', x + 4, y - 14, 0.35 + f, 0.8, 0.8); this.k = s; }
  // vẽ tại (X, Y) thế giới; face ±1. kx, ky: bóp ngang, kéo dọc lúc trúng đòn
  draw(g, X, Y, face, o = {}) {
    const kx = o.kx || 1, ky = o.ky || 1, sq = kx !== 1 || ky !== 1, z = this.scale * (o.z || 1), fl = o.flash || 0, a = o.a ?? 1, tint = COL(o.tint || 0xffffff, a), c2 = fl > 0 ? COL(o.fc ?? 0xffffff, fl) : 0, sh = o.shadow ?? 0.24, L = o.lift || 0;
    if (o.out) this.outline(g, X, Y, face, z, o.out, o.outA ?? 1, o.outW || 3);
    if (this.ch === 0 && this.cape) this.capeDraw(g, X, Y, face, z, a, fl, o);
    for (let i = 0; i < this.n; i++) {
      const p = this.parts[i], x = X + p.x * z * face * kx, y = Y + p.y * z * ky, r = p.r * face; let sx = p.sx * z * face, sy = p.sy * z; if (sq) { const c = Math.abs(Math.cos(r)), n = Math.abs(Math.sin(r)); sx *= (c * kx + n * ky) / (c + n); sy *= (n * kx + c * ky) / (c + n); }
      if (sh > 0 && p.k !== 2) g.shadow(p.s, x + 5 * z + L, y + 7 * z + L, r, sx, sy, COL(0x12141c, sh * a), 2.4);
      g.sprite(p.s, x, y, r, sx, sy, tint, c2);
    }
  }
  solid(g, X, Y, face, hex, a, z = 1) { const c = COL(0xffffff, a), c2 = COL(hex, 1); z *= this.scale; if (this.ch === 0 && this.cape) this.capeDraw(g, X, Y, face, z, a, 1, { fc: hex, shadow: 0 }); for (let i = 0; i < this.n; i++) { const p = this.parts[i]; if (p.k === 2) continue; g.sprite(p.s, X + p.x * z * face, Y + p.y * z, p.r * face, p.sx * z * face, p.sy * z, c, c2); } }
  outline(g, X, Y, face, z, hex, a, w) { z /= this.scale; for (const [dx, dy] of [[w, 0], [-w, 0], [0, w], [0, -w], [w * 0.7, w * 0.7], [-w * 0.7, w * 0.7], [w * 0.7, -w * 0.7], [-w * 0.7, -w * 0.7]]) this.solid(g, X + dx, Y + dy, face, hex, a, z); }
  capeDraw(g, X, Y, face, z, a, fl, o) {
    const [cx, cy] = this.cape, P = this.P, w = this.lag, u = this.flare, h = 118, bx = cx - 74 + w * 60 - Math.abs(w) * 10, by = Math.min(-6, cy + h + 20 - Math.abs(w) * 40 + u * -46), mx = cx + 6 + w * 34, my = Math.min(-8, cy + h + 14 - u * 30);
    const f = (x, y) => [X + x * z * face * (o.kx || 1), Y + y * z * (o.ky || 1)]; const A = f(cx + 16, cy), B1 = f(cx - 12, cy - 2), C = f(bx, by), D = f(mx, my), hex = fl > 0 ? (o.fc ?? 0xffffff) : this.pal.d, sh = o.shadow ?? 0.24; void P;
    if (sh > 0) g.poly([A[0] + 5, A[1] + 7, B1[0] + 5, B1[1] + 7, C[0] + 5, C[1] + 7, D[0] + 5, D[1] + 7], COL(0x12141c, sh * a));
    g.poly([A[0], A[1], B1[0], B1[1], C[0], C[1], D[0], D[1]], COL(hex, a)); if (fl > 0) return;
    // u: 0 mép trước, 1 mép sau; v: 0 vai, 1 gấu áo
    const at = (q, v) => { const x0 = A[0] + (B1[0] - A[0]) * q, y0 = A[1] + (B1[1] - A[1]) * q, x1 = D[0] + (C[0] - D[0]) * q, y1 = D[1] + (C[1] - D[1]) * q; return [x0 + (x1 - x0) * v, y0 + (y1 - y0) * v]; };
    const band = (v0, v1, h, k) => { const p = at(0, v0), q = at(1, v0), r = at(1, v1), s = at(0, v1); g.poly([p[0], p[1], q[0], q[1], r[0], r[1], s[0], s[1]], COL(h, k * a)); }, sway = Math.sin(this.spin * 9) * 0.02;
    for (const [q0, q1, k] of [[0.12, 0.3, 0.16], [0.46, 0.6, 0.2], [0.78, 0.92, 0.16]]) { const p = at((q0 + q1) / 2, 0.02), r = at(q1 + sway, 0.99), s = at(q0 + sway, 0.99); g.tri(p[0], p[1], r[0], r[1], s[0], s[1], COL(0x000000, k * a), 0); const e = at(q1 + 0.02 + sway, 0.98); g.line(p[0], p[1], e[0], e[1], 1.2 * z, COL(0xffffff, 0.16 * a)); }
    band(0.86, 1, 0x000000, 0.18); band(0.875, 0.905, 0xe2b84f, 0.95); band(0.965, 0.985, 0xe2b84f, 0.8);
    for (let i = 0; i < 7; i++) { const p = at((i + 0.5) / 7, 0.935); g.circle(p[0], p[1], 2.1 * z, COL(0xe2b84f, 0.95 * a)); }
    g.line(B1[0], B1[1], C[0], C[1], 1.8 * z, COL(0xffffff, 0.3 * a)); g.line(A[0], A[1], D[0], D[1], 1.6 * z, COL(0x000000, 0.25 * a));
  }
}
export { targetPose, S, M };
