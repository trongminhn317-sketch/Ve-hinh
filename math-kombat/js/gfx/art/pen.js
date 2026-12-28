// Bút thêm chi tiết cho nhân vật: viền mực, nếp vải, đường chỉ, bàn tay, mặt mũi. Vẽ một lần lúc dựng kho hình nên thêm bao nhiêu nét cũng không làm chậm trận đấu.
import { paper, path, dot, limb } from '../paper.js';

const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const dk = (c, t = 0.45) => mix(c, '#1b1420', t), lt = (c, t = 0.4) => mix(c, '#fff6e4', t);

// một miếng giấy có viền mực cùng tông. o.e: độ đậm viền, o.ew: độ dày viền
export function piece(g, d, fill, o = {}) {
  paper(g, d, fill, { b: 0.5, w: 1.2, ...o }); const e = o.e ?? 1; if (e <= 0) return;
  g.save(); if (o.in) g.clip(path(o.in)); g.strokeStyle = o.ec || dk(fill, 0.62); g.globalAlpha = 0.8 * e; g.lineWidth = o.ew || 1.3; g.lineJoin = 'round'; g.stroke(path(d)); g.restore();
}
// nét bút, chỉ hiện trong miếng b (null: vẽ tự do)
export function pen(g, b, d, c, w = 1.3, a = 0.6, dash) { g.save(); if (b) g.clip(path(b)); g.strokeStyle = c; g.globalAlpha = a; g.lineWidth = w; g.lineCap = dash ? 'butt' : 'round'; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.stroke(path(d)); g.restore(); }
// mảng màu loang trong miếng b: bóng, má hồng, vệt sáng
export function wash(g, b, d, c, a = 0.22) { g.save(); if (b) g.clip(path(b)); g.globalAlpha = a; g.fillStyle = c; g.fill(path(d)); g.restore(); }

// ống tay, ống chân: bóng phía sau, vệt sáng phía trước, nếp gấp gần khớp. o.f: 0 không nếp, 1 nếp ở cuối ống, 2 nếp ở đầu ống. o.j: đầu trên nối liền với đoạn trước, không viền tròn
export function tube(g, r0, r1, L, col, o = {}) {
  const b = limb(r0, r1, L), D = dk(col, 0.62); if (o.j) { paper(g, b, col, { b: 0 }); pen(g, null, `M${-r0} ${r0 * 0.25}L${-r1} ${L}A${r1} ${r1} 0 0 0 ${r1} ${L}L${r0} ${r0 * 0.25}`, D, 1.3, 0.8); } else piece(g, b, col, o.p);
  wash(g, b, `M${-r0 - 2} ${-r0 - 2}H${-r0 * 0.3}Q${r1 * 0.1} ${L * 0.5} ${-r1 * 0.25} ${L + r1 + 2}H${-r1 - 4}Z`, D, o.s ?? 0.24);
  pen(g, b, `M${r0 * 0.5} ${-r0 * 0.2}Q${r0 * 0.66} ${L * 0.45} ${r1 * 0.52} ${L * 0.86}`, lt(col, 0.75), 1.9, o.h ?? 0.32);
  if (o.f === 1) pen(g, b, `M${-r1 - 1} ${L - 13}Q0 ${L - 6} ${r1 * 0.45} ${L - 12}M${-r1 - 1} ${L - 5}Q-1 ${L + 1} ${r1 * 0.3} ${L - 4}M${r1 + 1} ${L - 17}Q${r1 * 0.3} ${L - 13} ${-r1 * 0.1} ${L - 16}`, D, 1.3, 0.6);
  if (o.f === 2) pen(g, b, `M${-r0 - 1} ${r0 * 0.4}Q0 ${r0 * 1.1} ${r0 * 0.5} ${r0 * 0.5}M${r0 + 1} ${r0 * 0.9}Q${r0 * 0.2} ${r0 * 1.6} ${-r0 * 0.4} ${r0 * 1.2}M${-r0 - 1} ${r0 * 1.7}Q${-r0 * 0.2} ${r0 * 2.2} ${r0 * 0.3} ${r0 * 1.8}`, D, 1.3, 0.55);
  return b;
}
// nắm tay: ba khe ngón và ngón cái vắt ngang
export function fist(g, x, y, r, col) {
  const b = dot(x, y, r), q = dk(col, 0.6); piece(g, b, col); wash(g, b, `M${x - r - 1} ${y - r}H${x - r * 0.25}Q${x + r * 0.05} ${y} ${x - r * 0.3} ${y + r + 1}H${x - r - 1}Z`, q, 0.18);
  let d = ''; for (let i = -1; i < 2; i++) d += `M${x + i * r * 0.44 - r * 0.06} ${y + r * 0.34}Q${x + i * r * 0.5} ${y + r * 0.66} ${x + i * r * 0.46} ${y + r * 1.02}`; pen(g, b, d, q, Math.max(1.2, r * 0.11), 0.75);
  const t = `M${x - r * 0.12} ${y - r * 0.5}Q${x + r * 0.72} ${y - r * 0.72} ${x + r * 0.92} ${y - r * 0.06}Q${x + r * 0.9} ${y + r * 0.36} ${x + r * 0.42} ${y + r * 0.3}Q${x + r * 0.3} ${y - r * 0.06} ${x - r * 0.12} ${y - r * 0.5}Z`; piece(g, t, lt(col, 0.16), { sh: 0.5, b: 0.3 });
}
// hoa văn hồi Hi Lạp chạy từ (x0, y0) tới (x1, y1), cao h
export function meander(g, b, x0, y0, x1, y1, h, c, w = 1.3, a = 0.85) {
  const L = Math.hypot(x1 - x0, y1 - y0), u = h * 1.2, n = Math.max(1, Math.round(L / u)), k = L / n; let d = `M0 ${h}H${L}`; for (let i = 0; i < n; i++) { const x = i * k; d += `M${x + k * 0.14} ${h}V0H${x + k * 0.82}V${h * 0.68}H${x + k * 0.44}V${h * 0.36}`; }
  g.save(); if (b) g.clip(path(b)); g.translate(x0, y0); g.rotate(Math.atan2(y1 - y0, x1 - x0)); g.strokeStyle = c; g.globalAlpha = a; g.lineWidth = w; g.lineJoin = 'miter'; g.stroke(path(d)); g.restore();
}
// khuy có viền và chấm sáng
export function stud(g, x, y, r, c) { piece(g, dot(x, y, r), c, { sh: 0.7, b: 0.4 }); wash(g, null, dot(x - r * 0.3, y - r * 0.34, r * 0.3), '#ffffff', 0.7); }
// sao nhiều cánh, đa giác đều
export const star = (x, y, r, n, k = 0.45, a0 = -Math.PI / 2) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = a0 + i * Math.PI / n, q = i & 1 ? r * k : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(2) + ' ' + (y + Math.sin(a) * q).toFixed(2); } return d + 'Z'; };
export const ngon = (x, y, r, n, a0 = -Math.PI / 2) => { let d = ''; for (let i = 0; i < n; i++) { const a = a0 + i * 2 * Math.PI / n; d += (i ? 'L' : 'M') + (x + Math.cos(a) * r).toFixed(2) + ' ' + (y + Math.sin(a) * r).toFixed(2); } return d + 'Z'; };

// Nét mặt rời đặt tại mắt: 0 thường, 1 giận, 2 đau, 3 cười, 4 chớp mắt.
// o: skin; iris; brow màu mày; bw độ dày mày; by độ cao mày; m [x, y] chỗ miệng so với mắt; ms cỡ miệng; lid mí sụp 0..1; lift mày nhướng; lash màu mí
export function looks(A, key, res, o) {
  const I = '#231f28', skin = o.skin, bw = o.bw || 3, by = o.by || -9.5, bc = o.brow || I, [mx, my] = o.m, z = o.ms || 1, R = o.r || 6, box = [-17, -22, Math.max(17, mx + 13 * z), my + 13 * z];
  const L = (g, d, c, w, a = 1) => pen(g, null, d, c, w, a), white = (g, ry) => { const e = `M${-R - 0.6} 0.6Q${-R * 0.5} ${-ry} ${R * 0.35} ${-ry}Q${R} ${-ry * 0.75} ${R + 0.4} 0.4Q${R * 0.7} ${ry * 0.8} 0 ${ry * 0.86}Q${-R * 0.7} ${ry * 0.8} ${-R - 0.6} 0.6Z`; piece(g, e, '#fffdf6', { b: 0, ec: I, ew: 1.1, e: 0.9 }); return e; };
  const pupil = (g, e, x, y, r) => { wash(g, e, dot(x, y, r), o.iris || '#5b4030', 1); wash(g, e, dot(x + 0.3, y, r * 0.62), I, 1); wash(g, e, dot(x + r * 0.42, y - r * 0.45, r * 0.32), '#ffffff', 1); };
  const lid = (g, e, d) => { wash(g, e, d, dk(skin, 0.14), 1); };
  const brow = (g, x0, y0, xm, ym, x1, y1, w = bw) => { const n = `M${x0} ${y0 + w * 0.3}Q${xm} ${ym - w * 0.55} ${x1} ${y1 - w * 0.1}Q${x1 + 1} ${y1 + w * 0.5} ${x1 - 0.6} ${y1 + w * 0.6}Q${xm} ${ym + w * 0.75} ${x0 + 0.5} ${y0 + w * 0.7}Z`; piece(g, n, bc, { b: 0.2, ec: o.be || dk(bc, 0.5), ew: 1 }); if (o.hair) pen(g, n, `M${x0 + 3} ${y0 + 2}l3 -3M${xm - 1} ${ym + 2}l3 -3.4M${x1 - 4} ${y1 + 2}l3 -3`, o.hair, 0.9, 0.7); };
  const mouth = (g, k) => {
    g.save(); g.translate(mx, my); g.scale(z, z);
    if (k === 0) { L(g, o.sly ? 'M-6 1.5Q1 3.5 7 -2.5' : 'M-5.5 0Q1 3.6 6.5 -0.8', I, 1.9); L(g, o.sly ? 'M6.4 -4Q8 -2.6 7.4 -0.8' : 'M6 -2.2Q7.4 -1 6.8 0.6', I, 1.3, 0.7); }
    if (k === 1) { const m = 'M-6.5 -2.6Q1 -6.4 8 -4.6Q9.4 1.6 5.4 6Q-0.4 8.4 -5 4.6Q-7.4 1.2 -6.5 -2.6Z'; piece(g, m, '#6d1f22', { b: 0, ec: I, ew: 1.5, e: 1.1 }); wash(g, m, 'M-8 -6H10V-1.4Q2 0.4 -8 0.6Z', '#fffaf0', 1); pen(g, m, 'M-2.8 -5V0.4M1.4 -6V0M5.4 -6V-0.8', '#b9ab9b', 0.8, 0.9); wash(g, m, 'M-4 6.6Q1 1.6 6.4 5.4L4 9H-3Z', '#d8636a', 1); }
    if (k === 2) { const m = 'M-6.5 -2Q0 -4.8 7.4 -3Q8.6 1.2 6.4 3.6Q0 5.4 -6 3.4Q-7.6 0.6 -6.5 -2Z'; piece(g, m, '#fffaf0', { b: 0, ec: I, ew: 1.5, e: 1.1 }); pen(g, m, 'M-8 0.7Q0 -0.6 9 0.4M-3.2 -5V5M0.6 -5V6M4.4 -5V5', '#4a3a3c', 0.95, 0.8); }
    if (k === 3) { const m = 'M-7 -2.6Q1 0 8.4 -4.4Q8.6 4 2.6 7Q-4.6 6.6 -7 -2.6Z'; piece(g, m, '#6d1f22', { b: 0, ec: I, ew: 1.5, e: 1.1 }); wash(g, m, 'M-8 -5H10V-1.8Q2 1.8 -8 0Z', '#fffaf0', 1); wash(g, m, 'M-4 6.6Q1 2 6.6 4L4 9H-3Z', '#d8636a', 1); }
    g.restore();
  };
  const up = o.lift || 0;
  A.add(key + 'eye0', box, (g) => { const e = white(g, 5.2); pupil(g, e, 1.9, 0.1, 3.1); if (o.lid) lid(g, e, `M-9 -9H9V${-5 + o.lid * 6}Q0 ${-6.4 + o.lid * 6} -9 ${-4 + o.lid * 7}Z`); if (o.lid) L(g, `M-6.6 ${-3.6 + o.lid * 6}Q0 ${-6 + o.lid * 6} 6.6 ${-4.4 + o.lid * 6}`, I, 1.7); else L(g, 'M-6.8 0Q-3.4 -5.4 1.8 -5.4Q6 -4.6 6.6 -0.6', I, 1.8); brow(g, -8, by + 2.4, 0, by - 1.6 - up, 8.4, by + 0.8 - up * 1.2); mouth(g, 0); }, res);
  A.add(key + 'eye1', box, (g) => { const e = white(g, 5); pupil(g, e, 2.3, 0.7, 2.7); lid(g, e, 'M-9 -9H9V-0.6L-9 -4.4Z'); L(g, 'M-7 -4L7.2 -0.8', I, 2.2); brow(g, -8.6, by + 1, 0, by + 3.4, 9, by + 6.8, bw * 1.18); L(g, 'M8.6 -7.4L10 -11M5.6 -8.8L6 -12.4', dk(skin, 0.5), 1.1, 0.7); mouth(g, 1); }, res);
  A.add(key + 'eye2', box, (g) => { L(g, 'M-6 -4.6L4.8 0L-6 4.4', I, 2.5); L(g, 'M-8 1.4L-10.6 2.6M-7.6 -1.6L-10.4 -2', dk(skin, 0.5), 1.1, 0.7); brow(g, -8.4, by + 5, 0, by + 1.6, 8.2, by - 1.2); mouth(g, 2); }, res);
  A.add(key + 'eye3', box, (g) => { L(g, 'M-6.4 2Q-0.4 -6 6 1.6', I, 2.5); L(g, 'M-7 4.4Q-0.4 6.6 5.6 4.4', dk(skin, 0.45), 1.1, 0.55); brow(g, -8, by + 0.8, 0, by - 3.4, 8.2, by - 1); mouth(g, 3); }, res);
  A.add(key + 'eye4', box, (g) => { L(g, 'M-6.4 0Q0 3.8 6.2 0.2', I, 2.2); brow(g, -8, by + 2.8, 0, by - 0.8 - up, 8.4, by + 1.4 - up * 1.2); mouth(g, 0); }, res);
}
