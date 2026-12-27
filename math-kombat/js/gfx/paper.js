// Kho mảnh giấy: vẽ từng mảnh bằng Canvas 2D một lần duy nhất (tô phẳng + vân giấy + mép giấy sáng tối) rồi gửi lên card đồ họa.
let GRAIN = null;
function grain() {
  if (GRAIN) return GRAIN;
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), im = x.createImageData(n, n), d = im.data; let s = 91;
  const R = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const base = new Float32Array(n * n); for (let i = 0; i < n * n; i++) base[i] = R();
  for (let y = 0; y < n; y++) for (let q = 0; q < n; q++) { // trộn hạt mịn với đốm to
    const a = base[y * n + q], b = (base[((y >> 1) * n + (q >> 1)) % (n * n)] + base[((y >> 2) * n + (q >> 3) + 777) % (n * n)]) / 2, v = a * 0.5 + b * 0.5, i = (y * n + q) * 4, k = v > 0.5 ? 255 : 0; d[i] = d[i + 1] = d[i + 2] = k; d[i + 3] = Math.abs(v - 0.5) * 70; }
  x.putImageData(im, 0, 0);
  x.lineWidth = 0.7; for (let i = 0; i < 90; i++) { const px = R() * n, py = R() * n, a = R() * 6.28, l = 6 + R() * 16; x.strokeStyle = R() < 0.5 ? 'rgba(255,255,255,.10)' : 'rgba(60,40,20,.08)'; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a) * l, py + Math.sin(a) * l, px + Math.cos(a + 0.5) * l * 1.7, py + Math.sin(a + 0.5) * l * 1.7); x.stroke(); }
  return (GRAIN = c);
}
const P2 = new Map();
export const path = (d) => { if (typeof d !== 'string') return d; let p = P2.get(d); if (!p) P2.set(d, (p = new Path2D(d))); return p; };

// Một miếng giấy. o.sh: bóng đổ nhỏ lên miếng bên dưới, o.b: độ đậm mép giấy, o.in: chỉ hiện trong miếng này
export function paper(c, d, fill, o = {}) {
  const p = path(d), R = c._res || 1; c.save(); if (o.in) c.clip(path(o.in));
  c.save(); if (o.sh) { c.shadowColor = `rgba(18,20,28,${o.sa ?? 0.28})`; c.shadowOffsetX = o.sh * R * (c._fx || 1); c.shadowOffsetY = o.sh * 1.3 * R; c.shadowBlur = o.sh * 0.6 * R; } c.fillStyle = fill; c.fill(p); c.restore();
  const b = o.b ?? 1; c.save(); c.clip(p);
  c.globalAlpha = 0.9; c.fillStyle = c.createPattern(grain(), 'repeat'); c.save(); c.scale(0.55, 0.55); c.fillRect(-1200, -1200, 2400, 2400); c.restore(); c.globalAlpha = 1;
  if (b > 0) { const w = o.w ?? 1.5; c.lineWidth = w * 1.5; c.lineJoin = 'round'; c.strokeStyle = `rgba(255,255,255,${0.42 * b})`; c.translate(w * 0.5, w * 0.55); c.stroke(p); c.translate(-w, -w * 1.1); c.strokeStyle = `rgba(12,14,24,${0.2 * b})`; c.stroke(p); }
  c.restore(); c.restore();
}
export const dot = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
export const box = (x, y, w, h, r = 0) => (r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z` : `M${x} ${y}h${w}v${h}h${-w}Z`);
// chi: hình thon từ bán kính r0 ở (0,0) tới r1 ở (0,L)
export const limb = (r0, r1, L) => `M${-r0} 0A${r0} ${r0} 0 0 1 ${r0} 0L${r1} ${L}A${r1} ${r1} 0 0 1 ${-r1} ${L}Z`;

export class Atlas {
  constructor(width = 2048, unit = 0) { this.w = width; this.t = unit; this.list = []; this.map = {}; this.h = 0; }
  // hộp [x0, y0, x1, y1] quanh chốt (0, 0); vẽ bằng đơn vị thế giới
  add(name, b, draw, res) { const s = { name, w: b[2] - b[0], h: b[3] - b[1], ox: b[0], oy: b[1], draw, res, u0: 0, v0: 0, u1: 0, v1: 0, du: 0, dv: 0, t: this.t }; this.list.push(s); this.map[name] = s; return s; }
  build(maxH = 4096) {
    const pad = 7, W = this.w, L = this.list.slice().sort((a, b) => b.h * b.res - a.h * a.res); let x = pad, y = pad, row = 0;
    for (const s of L) { s.pw = Math.ceil(s.w * s.res); s.ph = Math.ceil(s.h * s.res); if (x + s.pw + pad > W) { x = pad; y += row + pad; row = 0; } s.px = x; s.py = y; x += s.pw + pad; row = Math.max(row, s.ph); }
    let H = 256; while (H < y + row + pad) H *= 2; this.full = y + row + pad; if (H > maxH) return false; this.h = H;
    const c = (this.canvas = document.createElement('canvas')); c.width = W; c.height = H; const g = c.getContext('2d');
    for (const s of L) {
      g.save(); g.beginPath(); g.rect(s.px - 2, s.py - 2, s.pw + 4, s.ph + 4); g.clip(); g.translate(s.px, s.py); g.scale(s.res, s.res); g.translate(-s.ox, -s.oy); g._res = s.res; s.draw(g); g.restore();
      s.u0 = s.px / W; s.v0 = s.py / H; s.u1 = (s.px + s.pw) / W; s.v1 = (s.py + s.ph) / H; s.du = 1 / W; s.dv = 1 / H;
    }
    return true;
  }
}

// Kho chữ: mỗi chuỗi vẽ một lần rồi nhớ lại
export class TextStore {
  constructor(gl, size = 1024) { this.gl = gl; this.size = size; this.cv = document.createElement('canvas'); this.g = this.cv.getContext('2d', { willReadFrequently: true }); this.reset(); }
  reset() { this.map = new Map(); this.x = 2; this.y = 2; this.row = 0; const c = document.createElement('canvas'); c.width = c.height = this.size; this.gl.upload('txt', c); }
  // st: {f: phông, s: cỡ điểm ảnh, c: màu, o: màu viền, ow: độ dày viền, i: nghiêng, w: đậm}
  get(str, st) {
    const key = st.k + '|' + str; let s = this.map.get(key); if (s) return s;
    const g = this.g, font = `${st.i ? 'italic ' : ''}${st.w || 400} ${st.s}px ${st.f}`; g.font = font; const m = g.measureText(str), ow = st.ow || 0, w = Math.ceil(m.width + ow * 2 + st.s * 0.24), h = Math.ceil(st.s * 1.36 + ow * 2);
    if (w > this.size || h > this.size) return null; this.cv.width = w; this.cv.height = h; g.font = font; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; const by = ow + st.s * 1.02;
    if (ow) { if (st.sh) { g.save(); g.translate(st.s * 0.05, st.s * 0.07); g.strokeStyle = st.sh; g.lineWidth = ow * 2; g.strokeText(str, w / 2, by); g.restore(); } g.strokeStyle = st.o; g.lineWidth = ow * 2; g.strokeText(str, w / 2, by); }
    g.fillStyle = st.c; g.fillText(str, w / 2, by);
    if (this.x + w + 3 > this.size) { this.x = 2; this.y += this.row + 3; this.row = 0; }
    if (this.y + h + 3 > this.size) { this.gl.flush(); this.reset(); return this.get(str, st); }
    this.gl.uploadPart('txt', this.cv, this.x, this.y); const Z = this.size;
    s = { w, h, ox: -w / 2, oy: -(ow + st.s * 0.68), u0: this.x / Z, v0: this.y / Z, u1: (this.x + w) / Z, v1: (this.y + h) / Z, t: 1, px: st.s, adv: m.width }; this.map.set(key, s); this.x += w + 3; this.row = Math.max(this.row, h); return s;
  }
  // chừa chỗ rồi tự vẽ (công thức, hình lạ)
  paint(key, w, h, px, draw) {
    let s = this.map.get(key); if (s) return s; if (w > this.size || h > this.size) return null; if (this.x + w + 3 > this.size) { this.x = 2; this.y += this.row + 3; this.row = 0; } if (this.y + h + 3 > this.size) { this.gl.flush(); this.reset(); }
    this.cv.width = w; this.cv.height = h; this.g.save(); draw(this.g); this.g.restore(); this.gl.uploadPart('txt', this.cv, this.x, this.y); const Z = this.size;
    s = { w, h, ox: -w / 2, oy: -h / 2, u0: this.x / Z, v0: this.y / Z, u1: (this.x + w) / Z, v1: (this.y + h) / Z, t: 1, px, adv: w }; this.map.set(key, s); this.x += w + 3; this.row = Math.max(this.row, h); return s;
  }
}
