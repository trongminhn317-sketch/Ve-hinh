// Bút vẽ Canvas 2D mang cùng tên hàm với bộ vẽ WebGL. Dùng cho màn hình chọn, nút bấm và hình minh họa ngoài trận.
import { Atlas } from './paper.js';
import { addChar, PAL, ALT, SKEL } from './art/chars.js';
import { Rig, targetPose } from './rig.js';
import { newState } from '../core/state.js';
import { S, M, B } from '../core/const.js';
import { CH } from '../core/data.js';

const css = (c) => `rgba(${c & 255},${(c >> 8) & 255},${(c >> 16) & 255},${((c >>> 24) / 255).toFixed(3)})`;
export class C2 {
  constructor(ctx) { this.c = ctx; this.img = null; this.dark = null; this.cs = 1; this.ox = 0; this.oy = 0; this.k = 1; }
  // k: tỉ lệ điểm ảnh; mọi tọa độ sau đó tính theo đơn vị của người gọi
  cam(k, ox, oy) { this.k = k; this.ox = ox; this.oy = oy; return this; }
  m(x = 0, y = 0, rot = 0, sx = 1, sy = 1) { const k = this.k, c = Math.cos(rot), s = Math.sin(rot); this.c.setTransform(k * c * sx, k * s * sx, -k * s * sy, k * c * sy, this.ox + x * k, this.oy + y * k); }
  sprite(s, x, y, rot, sx, sy, c = 0xffffffff) { if (!this.img) return; this.m(x, y, rot, sx, sy); this.c.globalAlpha = (c >>> 24) / 255; this.c.drawImage(this.img, s.px, s.py, s.pw, s.ph, s.ox, s.oy, s.w, s.h); this.c.globalAlpha = 1; }
  shadow(s, x, y, rot, sx, sy, c) { if (!this.dark) return; this.m(x, y, rot, sx, sy); this.c.globalAlpha = (c >>> 24) / 255; this.c.drawImage(this.dark, s.px, s.py, s.pw, s.ph, s.ox, s.oy, s.w, s.h); this.c.globalAlpha = 1; }
  st(w, c) { const g = this.c; g.lineWidth = w; g.strokeStyle = css(c); g.lineCap = 'round'; g.lineJoin = 'round'; }
  line(x0, y0, x1, y1, w, c, gw, gc, dash = 0, phase = 0, duty = 0.6) { this.m(); const g = this.c; this.st(w, c); if (dash) { g.setLineDash([dash * duty, dash * (1 - duty)]); g.lineCap = 'butt'; g.lineDashOffset = -phase; } g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); if (dash) g.setLineDash([]); }
  gline() {}
  circle(x, y, r, c, w = 0) { if (r <= 0) return; this.m(); const g = this.c; g.beginPath(); g.arc(x, y, r, 0, 6.2832); if (w > 0) { this.st(w, c); g.stroke(); } else { g.fillStyle = css(c); g.fill(); } }
  arc(x, y, r, w, a0, sw, c) { if (r <= 0 || sw <= 0) return; this.m(); this.st(w, c); this.c.lineCap = 'butt'; this.c.beginPath(); this.c.arc(x, y, r, a0, a0 + sw); this.c.stroke(); }
  rect(x, y, w, h, c, r = 0, lw = 0, rot = 0) { this.m(x, y, rot); const g = this.c; g.beginPath(); if (r > 0 && g.roundRect) g.roundRect(-w / 2, -h / 2, w, h, r); else g.rect(-w / 2, -h / 2, w, h); if (lw > 0) { this.st(lw, c); g.lineJoin = 'miter'; g.stroke(); } else { g.fillStyle = css(c); g.fill(); } }
  box(x, y, w, h, c, r = 0, lw = 0) { this.rect(x + w / 2, y + h / 2, w, h, c, r, lw); }
  poly(p, c) { this.m(); const g = this.c; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fillStyle = css(c); g.fill(); }
  tri(a, b, d, e, f, h, c) { this.poly([a, b, d, e, f, h], c); }
  path(p, w, c, k = 1, gw, gc, closed = false, dash = 0, phase = 0) {
    this.m(); const g = this.c; this.st(w, c); g.lineJoin = 'miter'; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); if (closed) g.closePath();
    if (k < 1) { let L = 0; const n = p.length / 2; for (let i = 1; i < n + (closed ? 1 : 0); i++) { const a = (i - 1) % n, b = i % n; L += Math.hypot(p[2 * b] - p[2 * a], p[2 * b + 1] - p[2 * a + 1]); } g.setLineDash([L * k, L]); g.lineCap = 'butt'; } else if (dash) { g.setLineDash([dash * 0.6, dash * 0.4]); g.lineDashOffset = -phase; g.lineCap = 'butt'; }
    g.stroke(); g.setLineDash([]);
  }
}

// Mỗi nhân vật một tấm hình, dựng khi cần tới
const SHEET = new Map();
export function sheet(ch, alt = 0, res = 2) {
  const key = ch + '|' + (alt ? 1 : 0); let q = SHEET.get(key); if (q && q.res >= res) return q;
  const A = new Atlas(1024); addChar(A, ch, 'a', alt, res); let k = 1; while (!A.build(2048) && k > 0.4) { k *= 0.8; A.list.forEach((s) => { s.res *= 0.8; }); }
  const d = document.createElement('canvas'); d.width = A.canvas.width; d.height = A.canvas.height; const g = d.getContext('2d'); g.drawImage(A.canvas, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#12141c'; g.fillRect(0, 0, d.width, d.height);
  q = { map: A.map, img: A.canvas, dark: d, res }; SHEET.set(key, q); return q;
}

const NONE = newState();
// Một nhân vật đứng ngoài trận: thở, ra đòn thử, ăn mừng
export class Figure {
  constructor(ch, alt = 0, res = 2) { this.res = res; this.t = Math.random() * 200; this.set(ch, alt); }
  set(ch, alt = 0) {
    this.ch = ch; this.alt = alt; const s = sheet(ch, alt, this.res); this.sh = s; this.rig = new Rig({ map: s.map }, 'a', ch, alt ? ALT[ch] : PAL[ch]); this.pal = alt ? ALT[ch] : PAL[ch];
    this.p = Object.assign({}, NONE.p[0]); this.o = Object.assign({}, NONE.p[1]); const p = this.p; p.ch = ch; p.st = S.IDLE; p.face = 1; p.hp = CH[ch].hp; this.o.x = 6000; this.q = []; this.hold = 0; this.first = 1; this.f = 0;
  }
  // dãy động tác: 'W','E','D','S1W'…, 'U', 'WIN', 'HURT', 'JUMP'
  play(seq) { this.q = Array.isArray(seq) ? seq.slice() : [seq]; this.next(); }
  next() {
    const p = this.p, a = this.q.shift(); this.f = 0; p.mph = 0; p.wc = 0; p.y = 0; p.vy = 0; p.mvv = 0; p.hit = 0; if (!a) { p.st = S.IDLE; p.mv = 0; return; }
    const d = CH[this.ch], n = { W: [M.W, d.W], W2: [M.W, d.W], E: [M.E, d.E], D: [M.D, d.D] }[a]; if (a === 'WIN') { p.st = S.WIN; this.len = 1e9; return; } if (a === 'HURT') { p.st = S.HSTUN; p.cbHits = 1; this.len = 24; return; }
    p.st = S.ATK; p.mf = 0; if (n) { p.mv = n[0]; p.wc = a === 'W2' ? 2 : 1; this.len = n[1].s + n[1].a + n[1].r; } else { p.mv = a[0] === 'U' ? M.U : [M.S1, M.S2, M.S3][+a[1] - 1]; p.mvv = a[2] === 'E' ? 1 : 0; this.len = [46, 40, 44][+a[1] - 1] || 60; }
  }
  update(dt) {
    this.t += dt; const p = this.p; if (p.st !== S.IDLE) { this.f += dt; p.mf = Math.floor(this.f); p.sf = p.mf; if (this.f >= this.len) this.next(); }
    const T = targetPose(p, this.o, NONE, this.t, 0), r = this.rig; r.dove = this.ch === 4 && !(p.st === S.ATK && (p.mv === M.S1 || p.mv === M.U)) ? 1 : 0; r.flap = p.st === S.WIN ? 0.5 : 0; r.update(T, dt, 0, 0, this.first); this.first = 0; r.solve();
  }
  // (x, y): chỗ bàn chân đứng, theo đơn vị của C2
  draw(g, x, y, face = 1, z = 1, o = {}) { g.img = this.sh.img; g.dark = this.sh.dark; this.rig.draw(g, x, y, face, { z, shadow: o.shadow ?? 0.22, a: o.a ?? 1 }); }
}

// Chân dung tròn thành ảnh dùng cho thẻ chọn
export function portrait(ch, size, ex = 0, alt = 0) {
  const s = sheet(ch, alt), c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), g = new C2(x); g.img = s.img; g.dark = s.dark; const k = size / 72, P = alt ? ALT[ch] : PAL[ch];
  x.beginPath(); x.arc(size / 2, size / 2, 34 * k, 0, 7); x.fillStyle = P.l; x.fill(); x.save(); x.clip(); const at = [[-6, 16], [-4, 12], [-4, 22], [-3, 14], [-4, 14]][ch], E = [[12, -1], [14, 4], [11, -6], [13, 0], [14, -1]][ch];
  g.cam(k, size / 2, size / 2); const H = s.map.ahead, e = s.map['aeye' + ex]; g.shadow(H, at[0] + 3, at[1] + 4, 0, 1, 1, 0x38000000); g.sprite(H, at[0], at[1], 0, 1, 1); if (e) g.sprite(e, at[0] + E[0], at[1] + E[1], 0, 1, 1); x.restore(); x.setTransform(1, 0, 0, 1, 0, 0);
  x.beginPath(); x.arc(size / 2, size / 2, 32.4 * k, 0, 7); x.lineWidth = 3.6 * k; x.strokeStyle = P.m; x.stroke(); return c;
}
export { PAL, ALT, SKEL, B };
