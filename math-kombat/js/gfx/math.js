// Vẽ công thức: ra Path2D cho canvas, hoặc ra thẻ SVG cho trang.
import { GL, FM } from '../data/formulas.js';
const P = new Map(); let G2 = null;
export function fpath(k) {
  let p = P.get(k); if (p) return p; const f = FM[k]; if (!f) return null; G2 = G2 || GL.map((d) => new Path2D(d)); const q = new Path2D();
  for (const [i, a, d, x, y] of f[1]) q.addPath(G2[i], new DOMMatrix([a, 0, 0, d, x, y])); const [x, y, w, h] = f[0]; p = { p: q, x, y, w, h }; P.set(k, p); return p;
}
export const fsvg = (k, cls = '') => { const f = FM[k]; if (!f) return ''; const [x, y, w, h] = f[0]; return `<svg class="fm ${cls}" viewBox="${x - 30} ${y - 30} ${w + 60} ${h + 60}" style="height:${((h + 60) / 1000).toFixed(3)}em;width:${((w + 60) / 1000).toFixed(3)}em" aria-hidden="true">${f[1].map(([i, a, d, X, Y]) => `<path d="${GL[i]}" transform="matrix(${a} 0 0 ${d} ${X} ${Y})"/>`).join('')}</svg>`; };
// đưa công thức vào kho chữ: size là cỡ 1 em theo điểm ảnh
export function fsprite(store, k, size, c, o, ow) {
  const key = 'F' + k + '|' + size + c + (o || ''), s = store.map.get(key); if (s) return s; const f = fpath(k); if (!f) return null; const z = size / 1000, m = (ow || 0) + 2, w = Math.ceil(f.w * z + m * 2), h = Math.ceil(f.h * z + m * 2);
  return store.paint(key, w, h, size, (g) => { g.translate(m - f.x * z, m - f.y * z); g.scale(z, z); if (o) { g.strokeStyle = o; g.lineWidth = (ow * 2) / z; g.lineJoin = 'round'; g.stroke(f.p); } g.fillStyle = c; g.fill(f.p); });
}
