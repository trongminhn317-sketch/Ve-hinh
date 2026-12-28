// Mảnh giấy của sáu nhà toán học. Đơn vị: 60 = 1 ô sàn. Mỗi mảnh có chốt ở (0, 0), người quay mặt sang phải.
// Thêm nhân vật mới: thêm một dòng vào PAL, ALT, SKEL, EYE, FACE rồi một hàm vào MAKE.
import { dot, box, path } from '../paper.js';
import { piece, pen, wash, tube, fist, meander, stud, star, ngon, looks, dk, lt, mix } from './pen.js';
export const PAL = [
  { m: '#C4502F', l: '#F0B48C', d: '#7A2A1B', w: '#F6EFE2', name: 'Pythagoras' },
  { m: '#2B5FA6', l: '#A9CBEA', d: '#16325C', w: '#F3EFE4', name: 'Euler' },
  { m: '#23795A', l: '#A8D9BE', d: '#0F4030', w: '#F1ECDF', name: 'Gauss' },
  { m: '#70489B', l: '#CDB6E3', d: '#3D2360', w: '#F3ECF6', name: 'Cauchy' },
  { m: '#D8981C', l: '#F6DC9A', d: '#7D5306', w: '#FBF6EA', name: 'Dirichlet' },
  { m: '#C2387C', l: '#F4C3DA', d: '#6E1846', w: '#FBF1F4', name: 'Fermat' },
];
// Hai người cùng nhân vật: người thứ hai đổi màu chính với màu đậm
export const ALT = [
  { m: '#7A2A1B', l: '#E9A17A', d: '#3E130B', w: '#FBE3C8' }, { m: '#1B3B69', l: '#7FB0DE', d: '#0B1C36', w: '#D6E6F5' }, { m: '#12503B', l: '#7CC09F', d: '#06251B', w: '#D9EEDF' },
  { m: '#472C6A', l: '#AF92CE', d: '#22123A', w: '#E4D6F0' }, { m: '#93650F', l: '#E8C262', d: '#4A3003', w: '#F7E7BC' }, { m: '#7B1F50', l: '#E398BD', d: '#3F0B29', w: '#F6DCE7' },
];
export const SKIN = '#EBC19A', SKIN2 = '#CF9D78', INK = '#22252B', GOLD = '#C9A24A', WOOD = '#6B4A2F';

// Khung xương: hip cao hip, T hông tới cổ, tay a1 a2, chân l1 l2, vai trước sf, vai sau sb (so với hông, theo thân), nửa hông hw
export const SKEL = [
  { hip: 92, T: 84, a1: 42, a2: 38, l1: 48, l2: 46, sf: [2, -72], sb: [10, -74], hw: 9, hr: 24, foot: 24, headY: -22 },
  { hip: 100, T: 90, a1: 42, a2: 42, l1: 52, l2: 50, sf: [-2, -78], sb: [10, -80], hw: 10, hr: 27, foot: 26, headY: -24 },
  { hip: 126, T: 96, a1: 48, a2: 48, l1: 64, l2: 64, sf: [-2, -86], sb: [10, -86], hw: 9, hr: 23, foot: 26, headY: -26 },
  { hip: 100, T: 92, a1: 46, a2: 42, l1: 52, l2: 50, sf: [-6, -76], sb: [20, -78], hw: 17, hr: 26, foot: 27, headY: -24 },
  { hip: 102, T: 90, a1: 44, a2: 44, l1: 53, l2: 51, sf: [-4, -78], sb: [10, -80], hw: 10, hr: 25, foot: 26, headY: -23 },
  { hip: 104, T: 92, a1: 44, a2: 43, l1: 54, l2: 52, sf: [-3, -80], sb: [11, -82], hw: 9, hr: 25, foot: 26, headY: -24 },
];
export const EYE = [[12, -1], [14, 4], [11, -6], [13, 0], [14, -1], [12, -2]];            // chỗ đặt mắt trên đầu
export const FACE = [[-6, 14, 0.98], [-4, 11, 0.95], [-4, 21, 0.93], [-3, 13, 0.98], [-3, 13, 0.96], [-3, 11, 0.92]]; // lệch và cỡ đầu trong khung chân dung tròn

// giày chung: đế, gót, đường chỉ, vệt sáng
function shoe(A, n, col, res, L = 34, o = {}) {
  A.add(n, [-16, -12, L + 5, 17], (g) => {
    const b = `M-9 -8L8 -8Q${L * 0.66} -1 ${L} 9Q${L + 0.6} 12 ${L - 2} 12L-10 12Q-12 2 -9 -8Z`; piece(g, b, col); wash(g, b, `M-12 -10H-3Q-5 2 -4 14H-13Z`, '#000000', 0.22);
    pen(g, b, `M9 -5Q${L * 0.6} 1 ${L - 7} 8`, '#ffffff', 2, 0.26); pen(g, b, `M${L * 0.52} -3Q${L * 0.42} 4 ${L * 0.46} 12`, dk(col, 0.7), 1.2, 0.6); piece(g, `M-11 11H${L}Q${L + 1.6} 14.6 ${L - 3} 14.6H4V15.4H-11Z`, o.sole || dk(col, 0.5), { b: 0.3 });
    if (o.buckle) { piece(g, 'M8 -8L18 -4L16 5L6 1Z', o.buckle, { sh: 0.8 }); pen(g, null, 'M10 -4.6L15 -2.6L14 1.6L9 -0.4Z', dk(o.buckle, 0.6), 1.3, 0.9); }
    if (o.lace) pen(g, b, 'M7 -6L14 -1M12 -7L9 1M13 -4L20 1M18 -5L15 3', o.lace, 1.5, 0.95);
  }, res);
}
const both = (A, n, bx, res, draw) => { A.add(n, bx, (g) => draw(g, 0), res); A.add(n + 'b', bx, (g) => draw(g, 1), res); };

const MAKE = [
  // ===== PYTHAGORAS =====
  (A, c, p, r) => {
    A.add(c + 'body', [-48, -98, 54, 54], (g) => {
      const b = 'M-15 -88Q2 -94 14 -87L41 42Q2 50 -38 37Z', bd = 'M1 -90L14 -87L41 42L28 44Z'; piece(g, b, p.m); wash(g, b, 'M-16 -90L-2 -92Q-12 -30 -14 50L-40 40Z', p.d, 0.34);
      pen(g, b, 'M-9 -88Q-17 -40 -25 4M-3 -88Q-9 -40 -14 4M1 -86Q0 -44 -3 4M4 -70Q8 -36 10 4', dk(p.m, 0.55), 1.5, 0.6); pen(g, b, 'M-6 -84Q-12 -44 -19 2M2 -80Q3 -44 4 2', lt(p.m, 0.55), 1.6, 0.4);
      pen(g, b, 'M-27 20Q-32 32 -33 40M-18 20Q-21 32 -21 44M-7 19Q-8 32 -6 46M5 19Q8 30 11 46M16 18Q20 30 24 44', dk(p.m, 0.6), 1.7, 0.6); pen(g, b, 'M-23 20Q-26 32 -27 42M0 20Q1 32 3 46', lt(p.m, 0.55), 1.8, 0.38);
      piece(g, bd, p.w, { in: b, sh: 1.5 }); meander(g, bd, 5.5, -84, 33, 44, -6.4, p.m, 1.3, 0.9); pen(g, b, 'M1 -90L28 44M13 -87L40 42', p.d, 1.2, 0.55);
      pen(g, b, 'M-39 33Q2 46 41 38', p.w, 3.6, 0.95); pen(g, b, 'M-39 29Q2 42 40 34', p.d, 1.1, 0.7);
      const q = 'M-34 6L39 3L41 16L-36 19Z'; piece(g, q, p.l, { in: b, sh: 1.8 }); pen(g, q, 'M-35 8.4L40 5.4M-36 16.6L41 13.6', dk(p.l, 0.5), 1, 0.7, [2.6, 2]); for (let i = 0; i < 5; i++) stud(g, -23 + i * 13.5, 11.6 - i * 0.4, 4.3, p.d);
      piece(g, 'M27 15L35 15L38 33L32 38L27 33Z', p.l, { sh: 1.4 }); pen(g, null, 'M31 19L33 31', dk(p.l, 0.5), 1, 0.7, [2, 2]); stud(g, 5, -82, 5.2, GOLD); pen(g, null, dot(5, -82, 2.8), dk(GOLD, 0.6), 1, 0.8);
    }, r);
    A.add(c + 'head', [-48, -38, 36, 64], (g) => {
      piece(g, 'M-23 -4L-41 -1L-45 8L-34 7L-24 5Z', p.d, { sh: 1 }); piece(g, 'M-23 -1Q-33 6 -39 18L-30 20Q-26 12 -21 5Z', p.m, { sh: 1 }); pen(g, null, 'M-27 1L-38 3M-26 4Q-31 10 -34 16', dk(p.m, 0.6), 1.1, 0.7);
      piece(g, 'M-7 10L9 10L8 34L-6 34Z', SKIN2); const f = dot(0, 0, 24); piece(g, f, SKIN); wash(g, f, 'M-26 -26H2Q-8 0 4 26H-26Z', dk(SKIN, 0.4), 0.2); wash(g, f, dot(11, 9.5, 6), '#d4684a', 0.32); piece(g, 'M22 -5Q27 0 31.6 6.4Q27 10 20.6 9Z', lt(SKIN, 0.1), {}); pen(g, null, 'M27.6 8.2Q25 6.4 24 9', dk(SKIN, 0.6), 1.2, 0.8);
      const h = 'M-24 4A24 24 0 0 1 22 -10L-8 -4L-10 4L-14 14A24 24 0 0 1 -24 4Z'; piece(g, h, p.w, { sh: 1 }); pen(g, h, 'M-22 2Q-20 -14 -4 -23M-19 7Q-17 -8 -6 -16M-15 11Q-14 0 -9 -5M-12 -22Q2 -26 14 -18M-8 -18Q4 -21 14 -15', '#a99f8b', 1.2, 0.8);
      piece(g, 'M-14 1Q-6 -4 -4 4Q-4 11 -10 12Q-14 9 -14 1Z', SKIN, { sh: 0.8 }); pen(g, null, 'M-11 3Q-7 1 -7 6Q-9 7 -9 9', dk(SKIN, 0.6), 1.2, 0.7);
      const m = 'M-10 8Q4 14 22 11Q24 20 20 28L21.5 30L18 38L18.5 41L15 48L13 60L8 51L5.5 51L1.5 42L-1 42L-5 30L-7.5 29Q-10 18 -10 8Z'; piece(g, m, p.w, { sh: 1.6 }); wash(g, m, 'M-12 6L2 12Q-1 32 10 58L-8 40Z', '#b3a88f', 0.42);
      pen(g, m, 'M-6 13Q-3 30 5 44M-1 14Q2 32 9 50M4 15Q7 32 12 54M9.6 15Q12 30 13.4 52M15 14.6Q16 28 15 44M19.6 13.6Q20 22 17.6 34', '#a99f8b', 1.25, 0.9);
      const bn = 'M-25 -4L22 -15L24 -7L-24 5Z'; piece(g, bn, p.m, { sh: 1.2 }); pen(g, bn, 'M-24 0.4L23 -11', p.l, 2, 0.95, [3.4, 3.4]); pen(g, bn, 'M-24 -2.6L22 -13.4M-24 3.4L24 -8.4', p.d, 0.9, 0.7); pen(g, null, 'M2 2.6L-2 1.6M2.4 5.6L-1 6.4', dk(SKIN, 0.5), 1, 0.6);
    }, r);
    both(A, c + 'arm1', [-15, -15, 15, 55], r, (g, k) => { const s = k ? SKIN2 : SKIN, b = tube(g, 10.5, 9, 42, s); pen(g, b, 'M-7 8Q0 15 7 8M7 16Q9.6 26 5 35M-6 28Q-4 34 -6 40', dk(s, 0.5), 1.4, 0.55); });
    A.add(c + 'arm2', [-14, -14, 14, 53], (g) => { tube(g, 9, 7.5, 36, SKIN, { j: 1 }); fist(g, 0, 40, 10, SKIN); const w = 'M-9.4 21L9.4 21L8.8 31L-8.8 31Z'; piece(g, w, p.d, { sh: 0.9 }); pen(g, w, 'M-10 24H10M-10 28H10', p.l, 1.1, 0.8, [2, 2]); }, r); A.add(c + 'arm2b', [-14, -14, 14, 53], (g) => { tube(g, 9, 7.5, 36, SKIN2, { j: 1 }); fist(g, 0, 40, 10, SKIN2); const w = 'M-9.4 21L9.4 21L8.8 31L-8.8 31Z'; piece(g, w, dk(p.d, 0.2), { sh: 0.9 }); pen(g, w, 'M-10 24H10M-10 28H10', p.l, 1.1, 0.5, [2, 2]); }, r);
    both(A, c + 'leg1', [-17, -17, 17, 63], r, (g, k) => { const s = k ? SKIN2 : SKIN, b = tube(g, 12.5, 10, 48, s); wash(g, b, 'M-16 -16H16V6Q0 15 -16 8Z', dk(s, 0.7), 0.26); pen(g, b, 'M6 16Q8 30 3 42M-3 43Q2 48 7 44', dk(s, 0.5), 1.4, 0.5); });
    both(A, c + 'leg2', [-15, -15, 15, 60], r, (g, k) => { const s = k ? SKIN2 : SKIN, b = tube(g, 10, 7.5, 46, s, { j: 1 }), q = k ? dk(p.d, 0.25) : p.d; pen(g, b, 'M-7 6Q-10 16 -5 24', dk(s, 0.5), 1.4, 0.55); pen(g, b, 'M-11 20L9 29M11 20L-9 29M-10 31L8 40M10 31L-8 40M-9 42L8 49M9 42L-8 49', q, 2.6, 0.95); piece(g, 'M-9.6 16L9.6 16L9.4 20.4L-9.4 20.4Z', q, { sh: 0.6 }); });
    A.add(c + 'foot', [-16, -12, 36, 17], (g) => { const b = 'M-8 -8L7 -8Q19 -1 28 7Q31 11.6 27 12L-10 12Q-12 2 -8 -8Z'; piece(g, b, SKIN); wash(g, b, 'M-12 -10H-3Q-5 2 -3 14H-13Z', dk(SKIN, 0.5), 0.28); pen(g, b, 'M22.6 12Q21.4 8.4 23 5.6M26 12Q25 9.6 26 7.6', dk(SKIN, 0.6), 1.1, 0.7); pen(g, b, 'M-10 1Q0 4 9 -9M3 12Q8 2 15 -4M12 12Q16 6 21 1', p.d, 3.4, 1); piece(g, 'M-11 11H29Q31 15 27 15H-11Z', p.d, { b: 0.3 }); }, r);
    A.add(c + 'prop', [-16, -44, 78, 36], (g) => {
      const q = new Path2D(); q.addPath(path('M-8 24L68 24L-8 -34Z')); q.addPath(path('M8 12L8 -9L36 12Z')); piece(g, q, mix(p.w, '#e2bd7e', 0.42), { ew: 1.6 }); wash(g, q, 'M-8 -34L-3 -30L-3 24H-8Z', WOOD, 0.3); pen(g, q, 'M-2 -22Q0 0 -2 20M2 -24Q4 -6 3 18M12 18Q34 16 58 20', WOOD, 0.9, 0.4);
      let d = ''; for (let i = 1; i < 15; i++) d += `M${-8 + i * 4.8} 24V${i % 5 === 0 ? 15.6 : i % 5 === 3 ? 19 : 20.6}`; for (let i = 1; i < 10; i++) d += `M-8 ${24 - i * 5}H${i % 5 === 0 ? 0 : -4.4}`; pen(g, q, d, p.d, 1.2, 0.95); pen(g, q, 'M-8 17H-1V24', p.m, 1.6, 0.9); pen(g, q, 'M-5 -28L62 22', p.m, 1.8, 0.7); stud(g, 1, -12, 2.6, p.d);
    }, r);
    looks(A, c, r, { skin: SKIN, brow: '#F4EDDD', be: '#8b8170', bw: 5, by: -7.6, hair: '#a99f8b', m: [3, 18], ms: 0.82, iris: '#6b4326' });
  },
  // ===== EULER =====
  (A, c, p, r) => {
    A.add(c + 'cl0', [-81, -81, 81, 81], (g) => { const b = dot(0, 0, 76); piece(g, b, p.d); pen(g, null, dot(0, 0, 71), p.l, 1.3, 0.55); let d = '', e = ''; for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36, q = i % 6 === 0 ? 60 : i % 2 === 0 ? 65.5 : 67.5; d += `M${Math.cos(a) * 71} ${Math.sin(a) * 71}L${Math.cos(a) * q} ${Math.sin(a) * q}`; } pen(g, null, d, p.l, 1.1, 0.7); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8; e += star(Math.cos(a) * 57, Math.sin(a) * 57, 3.4, 4, 0.35); } wash(g, null, e, GOLD, 0.9); pen(g, null, dot(0, 0, 74.6), GOLD, 1.6, 0.8); }, r);
    A.add(c + 'cl1', [-55, -55, 55, 55], (g) => { const b = dot(0, 0, 50); piece(g, b, p.m, { sh: 1.6 }); pen(g, null, dot(0, 0, 46), p.l, 1.2, 0.75); let d = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; d += `M${Math.cos(a) * 46} ${Math.sin(a) * 46}L${Math.cos(a) * (i % 3 ? 40 : 33)} ${Math.sin(a) * (i % 3 ? 40 : 33)}`; } pen(g, null, d, p.l, 1.6, 0.85); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; stud(g, Math.cos(a) * 46, Math.sin(a) * 46, 3.6, GOLD); } let w = 'M-38 0'; for (let x = -38; x <= 38; x += 2) w += `L${x} ${(-Math.sin(x / 38 * Math.PI) * 9).toFixed(2)}`; pen(g, null, w, lt(p.m, 0.6), 1.8, 0.6); }, r);
    A.add(c + 'cl2', [-32, -32, 32, 32], (g) => { piece(g, dot(0, 0, 27), p.d, { sh: 1.4 }); piece(g, star(0, 0, 22, 8, 0.42), p.l, { sh: 0.8, b: 0.3 }); wash(g, null, star(0, 0, 22, 8, 0.2), p.d, 0.35); stud(g, 0, 0, 4.4, GOLD); }, r);
    A.add(c + 'body', [-52, -102, 52, 64], (g) => {
      const b = 'M-20 -90Q2 -96 22 -88L30 0L38 44Q-2 62 -44 46L-30 -2Z'; piece(g, b, p.m); wash(g, b, 'M-22 -92L-7 -94Q-18 -44 -14 0Q-20 30 -22 58L-46 48L-30 -2Z', p.d, 0.42);
      pen(g, b, 'M-12 -84Q-10 -40 -20 -4M-2 -70Q0 -30 -6 0M-30 -3Q-14 5 2 1M-26 4Q-32 26 -37 46M-16 6Q-20 28 -22 52M-5 6Q-6 30 -5 54', dk(p.m, 0.55), 1.6, 0.6); pen(g, b, 'M-7 -80Q-4 -42 -12 -4M-10 6Q-13 30 -13 52', lt(p.m, 0.5), 1.8, 0.38);
      const u = 'M6 -84L25 -80L27 28L6 28Z'; piece(g, u, p.l, { in: b, sh: 1.4 }); wash(g, u, 'M5 -86L11 -84V30H5Z', p.m, 0.3); let d = ''; for (let i = 0; i < 7; i++) { const y = -58 + i * 13; d += `M12 ${y + 5}Q9 ${y - 1} 14 ${y - 2}Q18 ${y - 1} 16.4 ${y + 2.4}Q14.4 ${y + 4} 14 ${y + 1.2}`; } pen(g, u, d, p.m, 1.3, 0.8); pen(g, b, 'M6 -84V28', GOLD, 1.8, 0.9);
      for (let i = 0; i < 4; i++) { const x = 23 + i * 1.2, y = -52 + i * 22; pen(g, b, `M${x - 9} ${y}H${x}`, GOLD, 1.8, 0.85); stud(g, x, y, 4.2, p.d); }
      pen(g, b, 'M-43 39Q-3 55 37 37', GOLD, 2, 0.85); pen(g, b, 'M-42 35Q-3 51 36 33', p.l, 1.1, 0.6);
      const k = 'M-29 9L-3 12L-4 23Q-17 26 -31 20Z'; piece(g, k, p.m, { sh: 1.5 }); pen(g, k, 'M-29 17Q-16 23 -5 20', GOLD, 1.4, 0.85); stud(g, -16.6, 17, 2.8, GOLD);
      piece(g, 'M2 -76Q8 -72 13 -74Q18 -71 23 -75L22 -57Q17 -52 13 -56Q8 -53 5 -59Z', p.w, { sh: 1.2 }); pen(g, null, 'M8 -72L8.6 -58M13 -72L13 -58M18 -72L17 -58', '#9aa3b2', 1.1, 0.7); piece(g, 'M-4 -96L24 -94L18 -72L10 -80L2 -72Z', p.w, { sh: 1 }); pen(g, null, 'M2 -92L6 -80M12 -92L11 -82M20 -91L16 -79', '#9aa3b2', 1.1, 0.7); stud(g, 11, -78, 3.6, p.m);
    }, r);
    A.add(c + 'head', [-46, -48, 40, 42], (g) => {
      piece(g, 'M-7 14L9 14L8 38L-6 38Z', SKIN2); const f = dot(0, 2, 27); piece(g, f, SKIN); wash(g, f, 'M-29 -27H0Q-12 6 2 31H-29Z', dk(SKIN, 0.4), 0.18); wash(g, f, dot(10, 15, 7), '#dd6650', 0.4); piece(g, 'M24.6 0Q32 3 35.4 9Q32 14.6 23.6 14Z', lt(SKIN, 0.08), {}); wash(g, null, dot(31, 9, 3.4), '#dd6650', 0.3); pen(g, null, 'M30.4 13Q27.6 10.6 26 13.6', dk(SKIN, 0.6), 1.2, 0.8); pen(g, f, 'M-2 27Q8 32 18 26M6 24Q3 21 4 17', dk(SKIN, 0.5), 1.3, 0.6);
      for (const [x, y, q] of [[-21, 9, 8.4], [-17, 21, 7.4]]) { piece(g, dot(x, y, q), p.w, { sh: 1 }); pen(g, dot(x, y, q), `M${x - q * 0.6} ${y}a${q * 0.6} ${q * 0.6} 0 1 1 ${q * 0.62} ${q * 0.56}a${q * 0.3} ${q * 0.3} 0 0 1 ${-q * 0.24} ${-q * 0.56}`, '#9aa3b2', 1.3, 0.85); }
      piece(g, 'M-14 5Q-6 0 -4.4 8Q-4.6 16 -10 16.6Q-14 13 -14 5Z', SKIN, { sh: 0.8 }); pen(g, null, 'M-11 7.4Q-7 5 -7 10Q-9 11 -9 13', dk(SKIN, 0.6), 1.2, 0.7);
      const pm = 'M-23 -39L-18 -41L-16 -37L-11 -36L-12 -31L-9 -27L-12 -23L-12 -18L-17 -16L-20 -12L-24 -14L-29 -13L-31 -18L-36 -20L-35 -25L-38 -29L-34 -33L-33 -38L-28 -38Z'; piece(g, pm, p.w, { sh: 1.2 }); pen(g, pm, 'M-23 -26L-23 -36M-23 -26L-14 -32M-23 -26L-13 -22M-23 -26L-20 -16M-23 -26L-30 -17M-23 -26L-34 -25M-23 -26L-31 -34', '#9aa3b2', 1.2, 0.75);
      const h = 'M-29 0A29 29 0 0 1 28 -8L-12 6Q-22 8 -29 0Z'; piece(g, h, p.w, { sh: 1.2 }); wash(g, h, 'M-31 -4Q-22 -26 -4 -29L-31 -29Z', '#8b95a8', 0.28); pen(g, h, 'M-27 -7Q-12 -26 18 -21M-25 -2Q-8 -20 24 -14M-19 -18Q-6 -30 8 -28M-15 0Q0 -12 20 -11', '#9aa3b2', 1.3, 0.8);
      const bn = 'M-30 0L29 -13L30 -3L-29 10Z'; piece(g, bn, p.m, { sh: 1.2 }); pen(g, bn, 'M-30 2.4L30 -10.6M-29 7.6L30 -5.4', GOLD, 1.2, 0.85); pen(g, bn, 'M-28 5L30 -8', p.l, 2.2, 0.9, [2.2, 4.4]);
    }, r);
    both(A, c + 'arm1', [-18, -18, 18, 59], r, (g, k) => { const q = k ? dk(p.m, 0.32) : p.m, b = tube(g, 13, 11, 42, q, { f: 1 }); pen(g, b, 'M-14 -2Q-2 8 14 0', lt(q, 0.5), 1.4, 0.5); });
    both(A, c + 'arm2', [-16, -15, 16, 59], r, (g, k) => {
      const q = k ? dk(p.m, 0.32) : p.m, w = k ? dk(p.w, 0.16) : p.w; fist(g, 0, 44, 10.5, k ? SKIN2 : SKIN); tube(g, 11, 9.5, 32, q, { f: 2, j: 1 });
      piece(g, 'M-12 30Q-9 40 -6.4 36Q-4 42 -1 37Q2 42 4.6 36.6Q8 41 12 30Z', w, { sh: 1 }); pen(g, null, 'M-7 31L-6.6 36M-1 31L-1 37M5 31L4.8 36', '#9aa3b2', 1, 0.8); piece(g, 'M-12.4 23L12.4 23L12 31.4L-12 31.4Z', q, { sh: 0.8 }); pen(g, null, 'M-11.6 29.4H11.6', GOLD, 1.5, 0.9); stud(g, 5.6, 26.4, 2.3, GOLD);
    });
    both(A, c + 'leg1', [-18, -18, 18, 69], r, (g, k) => { const q = k ? '#CFC9BA' : p.w, b = tube(g, 13, 10, 52, q, { f: 1, s: 0.2 }); pen(g, b, 'M-12 6Q0 16 12 6', dk(q, 0.4), 1.4, 0.45); });
    both(A, c + 'leg2', [-15, -15, 15, 64], r, (g, k) => { const q = k ? '#CFC9BA' : p.w, b = tube(g, 10, 8, 50, q, { s: 0.2, j: 1 }); pen(g, b, 'M-7 10Q-11 20 -6 30', dk(q, 0.4), 1.4, 0.5); pen(g, b, 'M3 34L1 46M3 34L5.4 46M3 30V26', p.m, 1.2, 0.7); piece(g, 'M-10.8 4L10.8 4L10.4 11.4L-10.4 11.4Z', k ? dk(p.m, 0.32) : p.m, { sh: 0.8 }); piece(g, 'M4 4.4H10V11H4Z', GOLD, { sh: 0.5 }); });
    shoe(A, c + 'foot', '#2A2D36', r, 34, { buckle: GOLD, sole: p.m });
    A.add(c + 'prop', [-24, -110, 36, 28], (g) => {
      const q = 'M0 14Q-11 0 -14 -16L-8.6 -17L-15.4 -24Q-16.6 -42 -9 -58L-4.6 -57L-7 -64Q4 -90 27 -104Q32 -80 26.4 -58L20.6 -59L24 -50Q18 -20 3 12Z'; piece(g, q, p.w, { ew: 1.5 }); wash(g, q, 'M-20 -108H16Q-2 -56 0 16H-22Z', p.l, 0.45); wash(g, q, 'M-22 20V-8Q0 -20 24 -12V20Z', p.m, 0.24);
      let d = ''; for (let i = 0; i < 15; i++) { const y = 2 - i * 6.4, x = 0.2 + i * 1.44; d += `M${x} ${y}Q${x - 7} ${y - 4} ${x - 14} ${y - 12}M${x} ${y}Q${x + 7} ${y - 6} ${x + 13} ${y - 13}`; } pen(g, q, d, p.d, 1, 0.42); pen(g, null, 'M-3 23Q0 -30 23 -95', p.d, 3.2, 1); pen(g, null, 'M-3 20Q0 -30 22 -91', p.l, 1, 0.6); piece(g, 'M-5.4 14L-0.6 13.6L-2.2 26.4Z', INK, { b: 0 });
    }, r);
    looks(A, c, r, { skin: SKIN, brow: '#7a6a58', bw: 2.8, by: -10, m: [2, 15.5], ms: 0.94, iris: '#3f74b4', r: 6.4 });
  },
  // ===== GAUSS =====
  (A, c, p, r) => {
    A.add(c + 'body', [-36, -108, 38, 24], (g) => {
      const b = 'M-21 -94Q0 -101 20 -93L25 14L-24 14Z'; piece(g, b, p.m); wash(g, b, 'M-23 -96L-8 -98Q-14 -40 -10 16H-26Z', p.d, 0.42); pen(g, b, 'M-9 -92Q-13 -40 -10 14M-22 -2Q-10 6 2 1M-22 6Q-12 12 0 9M-19 -70Q-13 -62 -14 -50', dk(p.m, 0.6), 1.5, 0.6); pen(g, b, 'M-4 -86Q-8 -40 -5 8', lt(p.m, 0.5), 1.8, 0.35);
      const v = 'M6 -96L21 -93L24 14L12 14Z'; piece(g, v, p.l, { in: b, sh: 1 }); pen(g, v, 'M19 -52L20 -40M19.4 -34L20.4 -22M20 -16L21 -4', dk(p.l, 0.5), 1.2, 0.6); for (let i = 0; i < 4; i++) stud(g, 17.6 + i * 1.4, -46 + i * 16, 2.6, GOLD);
      piece(g, 'M6 -96L20 -93L15 -46Z', p.w, { in: b, sh: 1 }); pen(g, null, 'M11 -84L14 -56M16 -84L15.4 -60', '#97a79d', 1, 0.7); piece(g, 'M2 -97L8 -96L18 -40L14 14L6 14L10 -36Z', p.d, { in: b, sh: 1.4 }); pen(g, b, 'M4 -92L13.4 -40L9.4 12', lt(p.d, 0.4), 1.1, 0.7, [2.6, 2.2]);
      piece(g, 'M2 -98L13 -92L22 -98L21 -86L13.6 -89L4 -85Z', p.w, { sh: 1.1 }); pen(g, null, 'M6 -94L10 -90M19 -94L16 -90.6', '#97a79d', 1, 0.8); stud(g, 13, -91, 3, p.m); piece(g, 'M-15 -58L-10 -70L-7.4 -62L-3.4 -69L-2 -59Z', p.w, { sh: 0.6 }); piece(g, 'M-17 -59L-1 -61L-1 -56L-17 -54Z', p.d, { sh: 0.8 }); piece(g, 'M-13 -101Q4 -104 16 -99L13 -90Q0 -95 -14 -91Z', p.d, { sh: 1.2 });
      pen(g, b, 'M-24 11.6H25', GOLD, 1.4, 0.7);
    }, r);
    A.add(c + 'skf', [-24, -12, 54, 98], (g) => { const b = 'M-14 -4L22 -4Q30 44 46 84Q18 94 -10 88Z'; piece(g, b, p.m); wash(g, b, 'M-16 -6H-2Q0 40 2 94H-14Z', p.d, 0.3); pen(g, b, 'M2 0Q8 44 16 90M12 0Q20 44 32 88M-6 0Q-5 40 -4 90', dk(p.m, 0.6), 1.6, 0.55); pen(g, b, 'M7 2Q13 46 24 90', lt(p.m, 0.5), 2, 0.35); piece(g, 'M16 -6L24 -6Q32 42 49 84L40 88Q24 44 16 -6Z', p.d, { in: b, sh: 1 }); pen(g, b, 'M-12 82Q18 88 42 80', GOLD, 1.7, 0.8); }, r);
    A.add(c + 'skb', [-62, -12, 28, 98], (g) => {
      const b = 'M-24 -4L20 -4L18 88Q-18 94 -54 84Q-34 42 -24 -4Z'; piece(g, b, p.m); wash(g, b, 'M-26 -6H-15Q-22 44 -36 94L-58 88Z', p.d, 0.4); pen(g, b, 'M-16 0Q-24 46 -38 88M-2 0Q-4 20 -6 16M2 56Q2 74 4 92M10 0Q11 46 12 92M-22 60Q-26 76 -28 92', dk(p.m, 0.6), 1.6, 0.55); pen(g, b, 'M15 0V90', lt(p.m, 0.5), 1.8, 0.35); pen(g, b, 'M-54 79Q-18 89 20 83', GOLD, 1.7, 0.8);
      const x = -10, y = 34; piece(g, dot(x, y, 19), GOLD, { sh: 1.4 }); piece(g, ngon(x, y, 16, 17), p.l, { sh: 0.7 }); let d = ''; for (let i = 0; i < 17; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 17, e = a + 7 * 2 * Math.PI / 17; d += `M${x + Math.cos(a) * 15} ${y + Math.sin(a) * 15}L${x + Math.cos(e) * 15} ${y + Math.sin(e) * 15}`; } pen(g, null, d, p.m, 0.9, 0.85); stud(g, x, y, 3.2, p.d);
    }, r);
    A.add(c + 'head', [-36, -62, 36, 44], (g) => {
      piece(g, 'M-6 14L9 14L10 40L-6 40Z', SKIN2); const f = 'M-20 -22L18 -22L20 12Q12 26 2 24Q-18 20 -20 -2Z'; piece(g, f, SKIN); wash(g, f, 'M-22 -24H-2Q-6 6 2 28H-22Z', dk(SKIN, 0.4), 0.2); wash(g, f, dot(9, 5, 5), '#d4684a', 0.22); piece(g, 'M18.6 -9Q23 -3 29 5Q25 9 18.6 8.6Z', lt(SKIN, 0.08), {}); pen(g, null, 'M25.6 7.6Q23 5.6 21.6 8.4', dk(SKIN, 0.6), 1.2, 0.8); pen(g, f, 'M3 0Q1 6 4 11M0 -8L-4 -9M0 -4L-4 -3', dk(SKIN, 0.55), 1.1, 0.6);
      const w = 'M-23 -20L-5 -20L-6 -6L-3 2L-6 6L-3 14L-7 17L-6 25L-12 23L-16 24L-18 18L-23 16L-22 8L-25 0L-22 -6Z'; piece(g, w, p.w, { sh: 1.3 }); pen(g, w, 'M-18 -18Q-20 0 -15 20M-13 -18Q-15 0 -10 20M-9 -16Q-10 0 -6 14M-21 -10Q-22 0 -19 12', '#9aa79c', 1.2, 0.85); piece(g, 'M-13 -8Q-5 -12 -4 -4Q-4 4 -9.6 4.4Q-13 1 -13 -8Z', SKIN, { sh: 0.8 }); pen(g, null, 'M-10 -6Q-6.6 -8 -6.6 -3Q-8.6 -2 -8.6 0.6', dk(SKIN, 0.6), 1.1, 0.7);
      const m = 'M7 12Q14 6.6 22 6L21 12L22.4 15L18 20L17.4 24L12 26L8 29L3 26.6Q0.6 18 7 12Z'; piece(g, m, p.w, { sh: 1 }); pen(g, m, 'M10 12Q7 18 7 25M14 10Q12 18 11.6 25M18.6 9Q17 15 16 21', '#9aa79c', 1.1, 0.85);
      const h = 'M-26 -20L25 -24L18 -56Q-4 -60 -19 -54Z'; piece(g, h, p.d, { sh: 1.8 }); wash(g, h, 'M-28 -18L-20 -56H-8Q-12 -40 -13 -18Z', '#000000', 0.25); pen(g, h, 'M-6 -55Q-4 -40 -5 -24M8 -56Q12 -40 13 -26', lt(p.d, 0.35), 1.5, 0.5); pen(g, h, 'M-16 -53Q0 -57 16 -54', lt(p.d, 0.5), 1.6, 0.55); piece(g, 'M-25 -29L23 -33L24.6 -25L-26 -21Z', p.m, { in: h, sh: 0.6 }); pen(g, h, 'M-25 -27.6L24 -31.6M-26 -22.6L25 -26.4', GOLD, 1.1, 0.9); piece(g, 'M9 -35L17 -35.8L18 -23.6L10 -23Z', GOLD, { sh: 0.8 }); pen(g, null, 'M11.4 -32.4L15.4 -32.8L15.8 -26L11.8 -25.6Z', dk(GOLD, 0.6), 1.2, 0.9);
      const e = 'M-29 -21L28 -25.4L29 -18.6L-29 -14Z'; piece(g, e, p.d, { sh: 1.2 }); pen(g, e, 'M-28 -19.4L28 -23.6', lt(p.d, 0.5), 1.2, 0.6);
    }, r);
    both(A, c + 'arm1', [-16, -16, 16, 63], r, (g, k) => { const q = k ? dk(p.m, 0.34) : p.m; tube(g, 11.5, 10, 48, q, { f: 1 }); });
    both(A, c + 'arm2', [-15, -14, 15, 63], r, (g, k) => { const q = k ? dk(p.m, 0.34) : p.m; fist(g, 0, 49, 9.5, k ? SKIN2 : SKIN); tube(g, 10, 8.5, 38, q, { f: 2, j: 1 }); piece(g, 'M-9.4 36L9.4 36L9 42L-9 42Z', k ? dk(p.w, 0.16) : p.w, { sh: 0.8 }); piece(g, 'M-11 25L11 25L10.6 37.6L-10.6 37.6Z', k ? dk(p.d, 0.2) : p.d, { sh: 0.8 }); stud(g, 5, 29, 1.9, GOLD); stud(g, 5, 34, 1.9, GOLD); });
    both(A, c + 'leg1', [-15, -15, 15, 79], r, (g, k) => { const q = k ? '#20232B' : '#30343F'; const b = tube(g, 10.5, 8.5, 64, q, { f: 1, h: 0.2 }); pen(g, b, 'M2 2L1.4 62', lt(q, 0.4), 1.1, 0.5); });
    both(A, c + 'leg2', [-13, -13, 13, 75], r, (g, k) => { const q = k ? '#20232B' : '#30343F'; const b = tube(g, 8.5, 7, 64, q, { h: 0.2, j: 1 }); pen(g, b, 'M1.6 0L0.6 50', lt(q, 0.4), 1.1, 0.5); piece(g, 'M-8.4 50L8.4 50L9 66L-9 66Z', k ? dk(p.w, 0.2) : p.w, { sh: 0.8 }); pen(g, null, 'M5 53V65', dk(p.w, 0.5), 1.2, 0.8, [1.4, 2.6]); });
    shoe(A, c + 'foot', '#2B2E37', r, 34, { lace: '#8f949f' });
    A.add(c + 'prop', [-28, -20, 28, 20], (g) => { const b = 'M-22 -10L22 -12L22 12L-22 10Z'; piece(g, b, '#7b4a2a'); pen(g, b, 'M-20 -10L-8 10M-12 -11L0 11M-4 -11L8 11M4 -12L16 12M-8 -11L-20 10M0 -11L-12 11M8 -12L-4 11M16 -12L4 12', '#4e2c17', 1.2, 0.6); pen(g, b, 'M-20 -6.4L20 -8', '#e0b68c', 2, 0.4); piece(g, 'M-25 -12L-17 -12L-17 12L-25 12Z', GOLD); piece(g, 'M17 -13.4L24 -13.4L24 13.4L17 13.4Z', GOLD); pen(g, null, 'M-23 -8H-19M19 -9H22.4', '#fff3c9', 2, 0.7); }, r); // ống ngoài
    A.add(c + 'prop2', [-8, -20, 64, 20], (g) => { const b = 'M-4 -9L56 -11L56 11L-4 9Z'; piece(g, b, GOLD); wash(g, b, 'M-5 3L57 4V13H-5Z', '#6b4a12', 0.36); pen(g, b, 'M-3 -5L55 -6.4', '#fff3c9', 2.6, 0.75); pen(g, b, 'M8 -10V10M12 -10V10', '#6b4a12', 1.1, 0.6); let d = ''; for (let i = 0; i < 6; i++) d += `M${19 + i * 5} 8V${i % 2 ? 4 : 2}`; pen(g, b, d, '#6b4a12', 1, 0.7); piece(g, 'M47 -13.4L56 -13.4L56 13.4L47 13.4Z', '#A8842F'); pen(g, null, 'M50 -10H54', '#fff3c9', 2, 0.6); }, r); // ống kéo dài
    A.add(c + 'prop3', [-22, -24, 26, 24], (g) => { piece(g, 'M-18 -13L0 -18L0 18L-18 13Z', GOLD); pen(g, null, 'M-14 -9L-3 -12', '#fff3c9', 2.4, 0.6); piece(g, dot(2, 0, 19), GOLD); piece(g, dot(3, 0, 16), p.d, { sh: 0.6 }); const q = dot(4, 0, 12.5); piece(g, q, lt(p.l, 0.3), { sh: 0.8 }); wash(g, q, 'M-10 2Q4 12 18 0V16H-10Z', p.m, 0.35); pen(g, q, 'M4 -13V13M-9 0H17', p.m, 0.9, 0.6); wash(g, q, 'M-4 -3Q-2 -10 5 -10Q-1 -6 -1 0Z', '#ffffff', 0.9); }, r);
    looks(A, c, r, { skin: SKIN, brow: '#F1ECDF', be: '#7f897f', bw: 4.2, by: -7.4, hair: '#9aa79c', m: [2.6, 20], ms: 0.72, iris: '#3c7a5c', r: 5.6, lid: 0.16 });
  },
  // ===== CAUCHY =====
  (A, c, p, r) => {
    const b = 'M-39 -84L41 -84L43 0L41 46L-40 46L-42 0Z';
    A.add(c + 'body', [-50, -94, 50, 56], (g) => {
      piece(g, b, p.m); let y = -62; for (const [h, gap] of [[23, 9], [13, 8], [8, 7], [5, 6], [3, 5], [1.8, 0]]) { const q = `M-37 ${y}L38 ${y}L38 ${y + h}L-37 ${y + h}Z`; piece(g, q, p.l, { in: b, sh: 1.1, w: Math.min(1.3, h / 3), ew: Math.min(1.2, h / 4) }); if (h > 7) pen(g, q, `M-36 ${y + 2.6}H37M-36 ${y + h - 2.6}H37`, p.m, 0.9, 0.7, [3, 2.4]); y += h + gap; }
      wash(g, b, 'M-40 -86H-20Q-28 -20 -24 48H-44Z', p.d, 0.42); wash(g, b, 'M30 -86H44V48H34Q38 -20 30 -86Z', p.d, 0.18); pen(g, b, 'M-34 -80Q-22 -66 -26 -46M-30 -40Q-22 -20 -28 6M-20 -84Q-10 -74 6 -74M30 -80Q26 -66 32 -50', dk(p.m, 0.6), 1.6, 0.55);
      const l = 'M4 -86L22 -86L34 -58L20 -38L24 -56L12 -60Z'; piece(g, l, p.d, { in: b, sh: 1.4 }); pen(g, b, 'M7 -84L15 -62L26 -58L22 -44', lt(p.d, 0.4), 1.1, 0.7, [2.6, 2.2]);
      piece(g, 'M-24 -58L-16 -58L-14 -38L-20 -33L-26 -38Z', '#C4382F', { sh: 0.8 }); pen(g, null, 'M-20 -57V-37', '#F6EFE2', 1.8, 0.9); piece(g, star(-20, -27, 9.4, 5, 0.5), GOLD, { sh: 1 }); stud(g, -20, -27, 2.8, p.d);
      for (let i = 0; i < 4; i++) stud(g, 36.4 + (i > 1 ? 0.8 : 0), -34 + i * 22, 3, GOLD); pen(g, b, 'M14 -2Q24 14 37 10', GOLD, 1.8, 0.95, [2.4, 1.6]); pen(g, b, 'M-42 42.6H43', GOLD, 1.6, 0.75);
    }, r);
    A.add(c + 'collar', [-36, -32, 42, 26], (g) => { piece(g, 'M-6 12L4 -14L20 -12L28 12L18 22L8 18Z', p.w, { sh: 1 }); pen(g, null, 'M4 -8L6 14M11 -10L12 16M18 -8L18 16', '#a79bb5', 1.1, 0.75); stud(g, 12, 4, 3.4, '#C4382F'); const q = 'M-26 14L-12 -24L2 -12L-2 2L6 14L-4 18Z', w = 'M36 14L30 -18L20 -8L22 4L16 14L26 18Z'; piece(g, q, p.d, { sh: 1.2 }); piece(g, w, p.d, { sh: 1.2 }); pen(g, null, 'M-21 11L-10 -18M31 10L27 -11', lt(p.d, 0.45), 1.2, 0.7); }, r);
    A.add(c + 'head', [-38, -48, 42, 40], (g) => {
      piece(g, 'M-10 10L14 10L14 36L-10 36Z', SKIN2); const f = 'M-20 -24L22 -26L26 14L14 28L-14 24L-22 8Z'; piece(g, f, SKIN); wash(g, f, 'M-24 -26H-4Q-8 6 -2 30H-24Z', dk(SKIN, 0.4), 0.2); wash(g, f, 'M-14 14Q4 18 27 9L16 30H-14Z', '#6d6a86', 0.26); let s = ''; for (let i = 0; i < 17; i++) s += dot(-6 + (i * 37 % 29), 18 + (i * 23 % 8), 0.7); wash(g, f, s, '#3b3450', 0.55);
      piece(g, 'M23.6 -5L28 0L33.6 8Q30 12 23.6 11.4Z', lt(SKIN, 0.06), {}); pen(g, null, 'M29.6 10.4Q27 8 25.4 11', dk(SKIN, 0.6), 1.2, 0.8); pen(g, f, 'M16 27L16.6 22M-10 22Q0 27 10 26', dk(SKIN, 0.6), 1.4, 0.7);
      g.save(); g.translate(27, 1.6); g.rotate(0.95); piece(g, box(-6, -2.7, 12, 5.4, 2), '#F0D3A6', { sh: 0.5, ew: 1 }); wash(g, null, box(-1.8, -1.6, 3.6, 3.2, 0.6), '#cfa671', 0.9); g.restore();
      const h = 'M-28 -34L-20 -40L4 -43L16 -45Q25 -43 31 -33Q30 -26 26 -22L10 -21L-5 -17L-6 -4L-9 4L-8 17L-15 19L-18 16L-25 17Q-30 -8 -28 -34Z'; piece(g, h, '#2A2733', { sh: 1.6 }); pen(g, h, 'M-24 -34Q-4 -42 18 -40Q26 -38 28 -32M-25 -28Q-4 -36 26 -30M-24 -22Q-10 -28 4 -26', '#8f86ad', 1.7, 0.7); pen(g, h, 'M-22 -14Q-24 2 -21 14M-17 -14Q-19 2 -16 15M-12 -14Q-14 0 -11 13', '#8f86ad', 1.2, 0.5); pen(g, h, 'M-26 -31Q-6 -39 22 -36', '#ffffff', 1.6, 0.3);
      piece(g, 'M-14 -4Q-5 -9 -3.6 0Q-3.6 9 -10 9.6Q-14 6 -14 -4Z', SKIN, { sh: 0.8 }); pen(g, null, 'M-10.6 -1.4Q-6.6 -3.6 -6.6 2Q-8.8 3 -8.8 5.6', dk(SKIN, 0.6), 1.2, 0.7);
    }, r);
    both(A, c + 'arm1', [-23, -23, 23, 65], r, (g, k) => { const q = k ? dk(p.m, 0.34) : p.m, t = tube(g, 18, 14.5, 46, q, { f: 1 }); pen(g, t, 'M-18 0Q-2 15 18 2M11 14Q15 26 9 38', dk(q, 0.6), 1.6, 0.55); pen(g, t, 'M-17 -6Q0 8 17 -5', lt(q, 0.5), 1.4, 0.4); });
    both(A, c + 'arm2', [-21, -19, 21, 66], r, (g, k) => {
      const q = k ? dk(p.m, 0.34) : p.m, s = k ? SKIN2 : SKIN, w = k ? dk(p.w, 0.14) : p.w; fist(g, 0, 46, 16, s); const h = dot(0, 46, 16); piece(g, 'M-17 38Q0 33 17 37L17 47Q0 43 -17 48Z', w, { in: h, sh: 1 }); pen(g, h, 'M-17 41.6Q0 36.6 17 40.6M-17 45Q0 40 17 44', '#a79bb5', 1.1, 0.8); tube(g, 14.5, 13, 32, q, { f: 2, j: 1 }); piece(g, 'M-15.6 24L15.6 24L15 34.6L-15 34.6Z', k ? dk(p.l, 0.24) : p.l, { sh: 1 }); pen(g, null, 'M-14.6 32H14.6', p.m, 1.2, 0.8, [2.6, 2]); stud(g, 8, 28, 2.4, GOLD);
    });
    both(A, c + 'leg1', [-23, -23, 23, 71], r, (g, k) => { const q = k ? dk(p.d, 0.34) : lt(p.d, 0.08), t = tube(g, 17, 14, 52, q, { f: 1, h: 0.2 }); pen(g, t, 'M3 -4L2 50', lt(q, 0.4), 1.2, 0.45); });
    both(A, c + 'leg2', [-19, -19, 19, 66], r, (g, k) => { const q = k ? dk(p.d, 0.34) : lt(p.d, 0.08), t = tube(g, 14, 11, 50, q, { h: 0.2, j: 1 }); pen(g, t, 'M-13 6Q-3 12 5 7', dk(q, 0.6), 1.4, 0.6); piece(g, 'M-13.6 30L13.6 30L12.6 52L-12.6 52Z', '#2C2A35', { sh: 1 }); piece(g, 'M-14.2 28L14.2 28L13.8 34L-13.8 34Z', '#4a4458', { sh: 0.7 }); pen(g, null, 'M3 37L10 40M10 37L3 40M3 43L10 46M10 43L3 46', '#cdb6e3', 1.4, 0.8); });
    shoe(A, c + 'foot', '#2C2A35', r, 34, { lace: '#cdb6e3' });
    looks(A, c, r, { skin: SKIN, brow: '#26232e', bw: 5, by: -9, m: [1.4, 17.5], ms: 0.98, iris: '#6b4b8f', r: 6 });
  },
  // ===== DIRICHLET =====
  (A, c, p, r) => {
    A.add(c + 'cab', [-46, -72, 46, 66], (g) => {
      piece(g, 'M-22 -58L-16 -70L-8 -66L-10 -58Z', '#FBF6EA', { sh: 0.6 }); piece(g, 'M4 -58L10 -69L22 -65L18 -58Z', '#FBF6EA', { sh: 0.6 }); const b = box(-36, -58, 72, 116, 3); piece(g, b, p.d, { ew: 1.8 }); pen(g, b, 'M-34 -57V57M34 -57V57', lt(p.d, 0.5), 1.4, 0.5);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = -31 + j * 32, y = -53 + i * 27.4, q = box(x, y, 30, 24, 1.5); piece(g, q, p.l, { sh: 0.9 }); wash(g, q, `M${x} ${y + 18}H${x + 30}V${y + 25}H${x}Z`, p.d, 0.22); pen(g, q, `M${x + 1} ${y + 5}Q${x + 14} ${y + 2} ${x + 29} ${y + 6}M${x + 1} ${y + 19}Q${x + 12} ${y + 22} ${x + 29} ${y + 18}M${x + 1} ${y + 9}Q${x + 9} ${y + 8} ${x + 10} ${y + 12}`, p.d, 0.9, 0.42); piece(g, box(x + 8.4, y + 3.4, 13.2, 6, 0.8), '#FFFDF4', { sh: 0.3, ew: 0.9 }); pen(g, null, `M${x + 10.6} ${y + 6.4}H${x + 19.4}`, p.d, 1.1, 0.7); stud(g, x + 15, y + 15.6, 3.2, GOLD); }
      piece(g, 'M0 27L20 26L23 34L3 35Z', '#FFFDF4', { sh: 0.8 }); pen(g, null, 'M5 29.6H17M6 32H19', '#8b877e', 0.9, 0.8); for (const [x, y] of [[-36, -58], [28, -58], [-36, 50], [28, 50]]) { piece(g, box(x, y, 8, 8, 1), GOLD, { sh: 0.4 }); wash(g, null, dot(x + 4, y + 4, 1.4), dk(GOLD, 0.6), 0.9); }
    }, r);
    A.add(c + 'drw', [-20, -18, 46, 18], (g) => { const q = box(-16, -12, 34, 24, 1.5); piece(g, q, p.d); pen(g, q, 'M-15 -5Q0 -8 17 -4M-15 4Q2 7 17 3', lt(p.d, 0.5), 1.1, 0.5); piece(g, 'M-6 -12L2 -16L12 -12Z', '#FFFDF4', { sh: 0.4 }); piece(g, box(16, -14, 9, 28, 1.5), p.l, { sh: 0.8 }); pen(g, null, 'M18.4 -11V11', p.d, 1, 0.5); stud(g, 28, 0, 4.4, GOLD); }, r);
    A.add(c + 'body', [-44, -102, 46, 58], (g) => {
      const b = 'M-24 -88Q0 -95 24 -88L30 0L35 46L-36 46L-30 0Z'; piece(g, b, p.m); wash(g, b, 'M-26 -90L-9 -93Q-18 -30 -14 48H-38Z', p.d, 0.36); pen(g, b, 'M-13 -84Q-10 -40 -18 0M-3 -60Q-2 -30 -6 0M14 -58Q17 -30 14 0M-30 -1Q-16 6 -2 2M30 -1Q18 5 6 2M-22 30Q-24 38 -25 46M22 28Q23 38 25 46', dk(p.m, 0.55), 1.5, 0.55); pen(g, b, 'M-8 -80Q-6 -40 -12 0M20 -70Q22 -36 20 -4', lt(p.m, 0.6), 1.8, 0.45);
      pen(g, b, 'M5 -86L2 47', p.d, 2.4, 0.9); for (let i = 0; i < 4; i++) stud(g, 7.6 - i * 0.6, -52 + i * 21, 3.2, p.d);
      const l = 'M-15 -92L-1 -90L6 -60L-3 -66L-16 -70Z', m = 'M22 -91L14 -90L6 -60L15 -68L24 -72Z'; piece(g, 'M-4 -94L20 -93L12 -66L4 -80Z', p.w, { sh: 1 }); piece(g, 'M4 -82L12 -83L13 -70L9 -58L5 -70Z', '#6d4a7a', { sh: 0.7 }); pen(g, null, 'M6 -76L11 -72M6 -70L11 -66', '#d9c2e4', 1.2, 0.8); piece(g, l, mix(p.m, p.d, 0.22), { sh: 1.2 }); piece(g, m, mix(p.m, p.d, 0.22), { sh: 1.2 }); pen(g, null, 'M-14 -73L-4 -68.6L3 -65M22 -74.4L15 -70.6L9.4 -66', p.d, 1, 0.7, [2.4, 2]);
      const s = 'M-21 -89L-12 -91L-20 12L-31 10Z'; piece(g, s, WOOD, { in: b, sh: 1.4 }); pen(g, b, 'M-18.4 -88L-28 10M-14.4 -89L-23 11', '#c9a077', 1, 0.75, [2.6, 2.2]); piece(g, 'M-26 -44L-14 -43L-15 -33L-27 -34Z', GOLD, { sh: 0.8 }); pen(g, null, 'M-23.4 -41.4L-17 -41L-17.6 -35.6L-24 -36Z', dk(GOLD, 0.6), 1.2, 0.9);
      for (const x of [-28, 8]) { const k = `M${x} 10L${x + 21} 9L${x + 22} 30Q${x + 11} 33 ${x} 31Z`; piece(g, k, mix(p.m, p.d, 0.1), { sh: 1 }); pen(g, k, `M${x + 2} 28.6Q${x + 11} 30.6 ${x + 20} 27.6`, p.d, 1, 0.7, [2.4, 2]); piece(g, `M${x - 1} 8L${x + 22} 7L${x + 21} 15Q${x + 11} 18 ${x} 16Z`, p.m, { sh: 0.9 }); stud(g, x + 10.6, 13, 2.4, p.d); }
      piece(g, 'M24 -4L15 -3L16 8L25 7Z', '#6f8f5a', { sh: 0.8 }); pen(g, null, 'M16.6 -1.6L23 -2.4M17.4 6.2L24 5.4M15.6 0L16.4 5M24.4 -2L25 4', '#F6EFE2', 1.2, 0.9, [2, 1.8]); piece(g, 'M12 9L14.6 -2L17 -1.6L16 10Z', '#FFFDF4', { sh: 0.4 }); pen(g, b, 'M-37 42.6H36', p.d, 1.2, 0.7, [3, 2.4]);
    }, r);
    A.add(c + 'head', [-42, -46, 38, 42], (g) => {
      piece(g, 'M-7 12L9 12L8 38L-6 38Z', SKIN2); const f = dot(0, 0, 25); piece(g, f, SKIN); wash(g, f, 'M-27 -27H0Q-10 0 2 27H-27Z', dk(SKIN, 0.4), 0.18); wash(g, f, dot(11, 9, 5.4), '#d4684a', 0.26); piece(g, 'M22.6 -4Q28 0 32.6 6.4Q28 10 22.4 9.4Z', lt(SKIN, 0.08), {}); pen(g, null, 'M29 8.6Q26.4 6.4 25 9.4', dk(SKIN, 0.6), 1.2, 0.8);
      const m = 'M-6 8L2 11L10 8L18 10L25 7L24 15L25.4 18L21 23L20 27L14 28L10 32L5 29L0 29L-2 23L-6 20L-5 14Z'; piece(g, m, WOOD, { sh: 1.2 }); pen(g, m, 'M0 13Q0 21 5 28M6 13Q6 22 10 30M12 12Q13 20 14 27M18 12Q18.6 18 18 25', '#b98a5e', 1.2, 0.75);
      const h = 'M-26 8L-32 2L-28 -3L-35 -9L-28 -13L-33 -22L-24 -22L-26 -32L-16 -28L-14 -39L-5 -31L2 -41L7 -31L17 -37L17 -27L26 -27L23 -19L28 -13L12 -14L4 -8L-4 -10L-6 0L-8 8L-13 16L-20 14Z'; piece(g, h, WOOD, { sh: 1.5 }); wash(g, h, 'M-36 -24L-12 -36Q-20 -8 -14 18L-34 10Z', '#2f1d10', 0.28); pen(g, h, 'M-26 -8Q-16 -20 -22 -28M-21 2Q-16 -14 -12 -32M-14 6Q-12 -12 0 -34M-8 -10Q2 -20 12 -30M4 -12Q14 -18 21 -22', '#b98a5e', 1.4, 0.7);
      piece(g, 'M-14 0Q-6 -5 -4.6 3.4Q-4.6 11 -10 11.4Q-14 8 -14 0Z', SKIN, { sh: 0.8 }); pen(g, null, 'M-10.8 2.4Q-7 0 -7 5Q-9 6 -9 8.4', dk(SKIN, 0.6), 1.2, 0.7);
      g.save(); g.translate(-9, -4); g.rotate(-0.3); piece(g, 'M-15 -2.2L9 -2.2L14 0L9 2.2L-15 2.2Z', '#E0A33A', { sh: 0.8 }); piece(g, 'M9 -2.2L14 0L9 2.2Z', '#F3DDB8', { sh: 0 }); wash(g, null, 'M12.4 -0.8L14.4 0L12.4 0.8Z', INK, 1); piece(g, 'M-18.6 -2.2H-14.4V2.2H-18.6Z', '#D66A6A', { sh: 0 }); g.restore();
    }, r);
    both(A, c + 'arm1', [-17, -17, 17, 61], r, (g, k) => { const q = k ? dk(p.m, 0.3) : p.m, t = tube(g, 12.5, 11, 44, q, { f: 1 }); pen(g, t, 'M-13 -1Q0 9 13 0', dk(q, 0.6), 1.2, 0.6, [2.6, 2.2]); piece(g, 'M-12 36Q-2 32 4 38Q5 48 -3 52Q-12 50 -12 36Z', k ? dk(p.d, 0.2) : p.d, { in: t, sh: 0.8 }); });
    both(A, c + 'arm2', [-16, -15, 16, 60], r, (g, k) => { const q = k ? dk(p.m, 0.3) : p.m; fist(g, 0, 46, 10.5, k ? SKIN2 : SKIN); tube(g, 11, 9.5, 35, q, { f: 2, j: 1 }); piece(g, 'M-10.4 34L10.4 34L10 40L-10 40Z', k ? dk(p.w, 0.16) : p.w, { sh: 0.7 }); piece(g, 'M-12 25L12 25L11.4 36L-11.4 36Z', mix(q, p.d, 0.24), { sh: 0.8 }); pen(g, null, 'M-11 33.6H11', p.d, 1, 0.7, [2.4, 2]); stud(g, 6, 29.6, 2.2, p.d); });
    both(A, c + 'leg1', [-18, -18, 18, 69], r, (g, k) => { const q = k ? dk(p.d, 0.36) : p.d; tube(g, 13, 10.5, 53, q, { f: 1, h: 0.24 }); });
    both(A, c + 'leg2', [-15, -15, 15, 66], r, (g, k) => { const q = k ? dk(p.d, 0.36) : p.d, t = tube(g, 10.5, 8.5, 51, q, { h: 0.24, j: 1 }); pen(g, t, 'M-10 8Q-2 14 5 9M-9 40Q0 45 9 40', dk(q, 0.6), 1.3, 0.6); piece(g, 'M-3 16L7 15L8 25L-2 26Z', '#6f8f5a', { sh: 0.6 }); pen(g, null, 'M-1.4 17.6L5.8 16.8M-0.6 24.4L6.6 23.6M-1.6 19L-1 23M6.8 18L7.4 22', '#F6EFE2', 1.1, 0.9, [2, 1.8]); pen(g, null, 'M-9 50H9', k ? '#a33b36' : '#D2554E', 4.4, 1); });
    shoe(A, c + 'foot', '#5B3A24', r, 34, { lace: '#F6DC9A' });
    looks(A, c, r, { skin: SKIN, brow: '#5a3c24', bw: 3.6, by: -12, m: [1, 16.5], ms: 0.8, iris: '#6a5a2a', r: 5.4, lid: 0.2 });
    // kính tròn vẽ đè lên mắt
    A.add(c + 'gls', [-32, -12, 14, 12], (g) => { pen(g, null, 'M-8.6 -1L-24 -4.6', '#3b2b1c', 2.4, 1); wash(g, null, dot(0, 0, 9), '#dff1ff', 0.2); pen(g, null, dot(0, 0, 9.2), '#3b2b1c', 2.9, 1); pen(g, null, dot(0, 0, 9.2), GOLD, 1.2, 1); pen(g, null, 'M-5 -3.6Q-2.6 -6.4 1 -6.4', '#ffffff', 1.9, 0.9); pen(g, null, 'M9 -1.4Q11 -3 12.6 -1.6', '#3b2b1c', 2.2, 1); }, r);
  },
  // ===== FERMAT =====
  (A, c, p, r) => {
    const HAIR = '#4A2C21', HL = '#A8714F', LACE = '#B78FA3';
    A.add(c + 'body', [-52, -102, 50, 60], (g) => {
      const b = 'M-21 -90Q0 -98 21 -90L29 0L36 48Q0 58 -40 48L-29 0Z', o = 'M7 -92L20 -90L28 0L30 52L6 54L9 0Z'; piece(g, b, p.m); wash(g, b, 'M-23 -92L-8 -95Q-17 -40 -13 0L-18 56L-42 50L-29 0Z', p.d, 0.4); pen(g, b, 'M-13 -86Q-10 -40 -19 0M-4 -80Q-2 -36 -7 0M-28 -2Q-14 5 4 1M-24 6Q-28 30 -30 50M-13 6Q-16 30 -16 54M-3 6Q-4 30 -3 55', dk(p.m, 0.55), 1.6, 0.6); pen(g, b, 'M-8 -84Q-6 -40 -13 0M-8 8Q-10 32 -9 54', lt(p.m, 0.55), 1.9, 0.4);
      piece(g, o, '#3A2A3B', { in: b, sh: 1.4 }); let d = ''; for (let i = 0; i < 9; i++) d += `M8 ${-80 + i * 14}Q18 ${-76 + i * 14} 30 ${-81 + i * 14}`; pen(g, o, d, '#7d5b7c', 1.1, 0.55); for (let i = 0; i < 9; i++) stud(g, 19.6 + i * 0.9, -76 + i * 13.4, 2.5, GOLD); pen(g, b, 'M7 -92L9 0L6 54', GOLD, 2, 0.95);
      const w = 'M-31 -5L31 -7L32 4L-32 6Z'; piece(g, w, p.d, { in: b, sh: 1.4 }); pen(g, w, 'M-31 -2.4L31 -4.4M-32 3.4L32 1.4', p.l, 0.9, 0.7, [2.6, 2.2]); piece(g, 'M10 -9L22 -9.4L22.6 6L10.6 6.4Z', GOLD, { sh: 0.9 }); pen(g, null, 'M13 -5.6L19.4 -5.8L19.8 2.8L13.4 3Z', dk(GOLD, 0.6), 1.3, 0.9);
      const e = 'M-15 -90L-5 -92L-10 20L-22 19Z'; piece(g, e, p.d, { sh: 1.4 }); pen(g, e, 'M-12.4 -88L-19 18M-7.4 -88L-12.6 18', lt(p.d, 0.4), 1, 0.6); // dải lông chồn của quan tòa: viền xù, mỗi dải một đốm đuôi đen
      for (const [y, x, k] of [[2, -16.4, 1], [12, -17.2, 1.04], [-32, -12.6, 0.92]]) { const w = 7.4 * k, f = `M${x - w} ${y}L${x + w - 1} ${y + 1}L${x + w - 0.4} ${y + 8}L${x + w * 0.6} ${y + 10.4}L${x + w * 0.36} ${y + 8.6}L${x + w * 0.05} ${y + 11}L${x - w * 0.3} ${y + 8.6}L${x - w * 0.62} ${y + 10.2}L${x - w - 0.6} ${y + 7.4}Z`; piece(g, f, '#FBF7EE', { sh: 0.9 }); pen(g, f, `M${x - 0.4} ${y + 2.6}Q${x + 1.2} ${y + 5} ${x - 0.2} ${y + 8}`, INK, 2.4, 0.9); }
      pen(g, b, 'M-41 44Q-2 55 37 44', GOLD, 2, 0.85); pen(g, b, 'M-40 40Q-2 51 36 40', p.l, 1.1, 0.6);
    }, r);
    A.add(c + 'skb', [-52, -14, 30, 78], (g) => { const b = 'M-24 -6L18 -6Q22 32 20 62Q-10 74 -44 60Q-32 30 -24 -6Z'; piece(g, b, dk(p.m, 0.2)); wash(g, b, 'M-26 -8H-12Q-18 32 -28 74L-48 64Z', p.d, 0.4); pen(g, b, 'M-14 -4Q-20 34 -28 66M0 -4Q-2 34 -6 68M10 -4Q12 34 10 66', dk(p.m, 0.62), 1.7, 0.6); pen(g, b, 'M-44 55Q-10 69 21 57', GOLD, 2, 0.8); }, r);
    A.add(c + 'collar', [-36, -22, 40, 34], (g) => { const q = 'M-26 -6Q-4 -16 20 -8L31 10Q29 16 24 14Q22 20 16 17Q13 23 7 19.6Q3 25 -3 20Q-8 24.6 -13 19Q-18 22 -22 16Q-29 17 -30 10Z'; piece(g, q, p.w, { sh: 1.8 }); pen(g, q, 'M-29 7Q-2 17 30 7', LACE, 1.2, 0.85); let d = ''; for (let i = 0; i < 8; i++) d += dot(-24 + i * 7, 13 + Math.sin(i / 7 * Math.PI) * 2.6 - Math.abs(i - 3.5) * 0.5, 1.5); pen(g, q, d, LACE, 1, 0.9); pen(g, q, 'M-18 -7L-20 8M-6 -10L-7 11M8 -10L8 11M17 -8L21 7', LACE, 1, 0.45); pen(g, null, 'M10 4Q8 14 9 24M13 4Q15 14 15 23', p.w, 1.8, 1); for (const [x, y] of [[9, 26], [15, 25]]) { piece(g, `M${x - 3} ${y - 3}H${x + 3}L${x + 3.8} ${y + 5}H${x - 3.8}Z`, p.w, { sh: 0.7, ew: 1 }); pen(g, null, `M${x - 1.4} ${y}V${y + 4.6}M${x + 1.4} ${y}V${y + 4.6}`, LACE, 0.9, 0.9); } }, r);
    // tóc xoăn dài phía sau, đung đưa riêng
    A.add(c + 'hb', [-46, -30, 14, 62], (g) => { const q = 'M-6 -24Q-28 -24 -31 -6Q-39 2 -34 12Q-42 20 -35 30Q-41 40 -32 46Q-30 56 -20 52Q-12 58 -6 49Q3 48 1 38Q8 30 2 20L4 -10Z'; piece(g, q, dk(HAIR, 0.22), { sh: 1.4 }); pen(g, q, 'M-24 -12Q-32 2 -25 12Q-33 24 -26 32Q-32 42 -22 48M-14 -14Q-22 2 -15 14Q-22 28 -14 38Q-18 46 -10 50M-5 -10Q-11 6 -4 18Q-10 32 -3 42', HL, 1.7, 0.6); }, r);
    A.add(c + 'head', [-42, -46, 38, 42], (g) => {
      piece(g, 'M-7 12L9 12L8 38L-6 38Z', SKIN2); const f = 'M-20 -20Q0 -30 21 -20Q25 -4 23 10Q18 24 10 27Q-14 26 -21 8Z'; piece(g, f, SKIN); wash(g, f, 'M-24 -28H-2Q-9 0 2 30H-24Z', dk(SKIN, 0.4), 0.18); wash(g, f, dot(10, 7.4, 5), '#d4684a', 0.26); piece(g, 'M21.6 -7Q27 -1 32.4 6Q27.6 9.6 21.6 8.6Z', lt(SKIN, 0.08), {}); pen(g, null, 'M28.8 8.2Q26 6 24.6 8.8', dk(SKIN, 0.6), 1.2, 0.8);
      piece(g, 'M11 24Q15 21 20 23.6Q20 31 15.4 37Q11 31 11 24Z', HAIR, { sh: 0.8 }); pen(g, null, 'M14 26L15 33M17 26L16 33', HL, 1, 0.7); piece(g, 'M6 14.6Q12 9 20 11.6Q27 10.4 33 5Q32.6 13 24.6 15.6Q17.6 16.6 12.6 16Q7.6 18.6 3 13.4Q5.6 15.4 6 14.6Z', HAIR, { sh: 0.8 }); pen(g, null, 'M10 13.6Q18 13 26 13', HL, 1, 0.7);
      const h = 'M27 -17Q22 -30 6 -35Q-8 -40 -20 -33Q-34 -28 -34 -14Q-40 -6 -34 3Q-39 13 -30 19Q-28 29 -18 25Q-10 27 -8 18Q-1 14 -5 5Q-1 -4 -7 -8Q3 -8 8 -14Q18 -12 27 -17Z'; piece(g, h, HAIR, { sh: 1.6 }); wash(g, h, 'M-40 -30L-18 -36Q-30 -8 -20 28L-40 24Z', '#1c0f0a', 0.3); pen(g, h, 'M6 -34Q-6 -30 -14 -20Q-26 -12 -20 -2Q-28 8 -20 16M-6 -37Q-24 -30 -26 -16Q-32 -6 -26 4Q-32 14 -24 20M18 -29Q4 -28 -6 -18Q-16 -10 -11 0Q-17 10 -11 20M24 -20Q12 -22 2 -14', HL, 1.6, 0.75); pen(g, h, 'M2 -33Q10 -30 20 -26', '#ffffff', 1.6, 0.25);
    }, r);
    both(A, c + 'arm1', [-20, -18, 20, 61], r, (g, k) => { const q = k ? dk(p.m, 0.32) : p.m, b = 'M-14 -2A14 14 0 0 1 14 -2Q19 12 13 24L11 44A11 11 0 0 1 -11 44L-13 24Q-19 12 -14 -2Z', s = 'M-3 -14Q-7 8 -5 26M5 -14Q9 8 6 26'; piece(g, b, q); wash(g, b, 'M-20 -16H-7Q-9 20 -5 58H-20Z', p.d, 0.36); pen(g, b, s, k ? dk(p.l, 0.3) : p.l, 4, 0.95); pen(g, b, 'M-5.4 -14Q-9.4 8 -7.4 26M-0.6 -14Q-4.6 8 -2.6 26M2.8 -14Q6.8 8 3.8 26M7.4 -14Q11.4 8 8.4 26', dk(q, 0.6), 1, 0.7); piece(g, 'M-14 22L14 22L13 29L-13 29Z', GOLD, { sh: 0.9 }); pen(g, b, 'M-12 40Q-2 46 5 41M12 36Q4 40 -1 37', dk(q, 0.6), 1.3, 0.6); });
    both(A, c + 'arm2', [-18, -15, 18, 60], r, (g, k) => { const q = k ? dk(p.m, 0.32) : p.m, w = k ? dk(p.w, 0.14) : p.w; fist(g, 0, 45, 10.4, k ? SKIN2 : SKIN); tube(g, 11, 10.4, 32, q, { f: 2, j: 1 }); const l = 'M-12 27Q-15 36 -14 41Q-10 45 -7.6 41Q-4.6 45.6 -1.6 41.4Q2 46 4.6 41.4Q8 45.4 10.6 41Q14.6 42.6 14 36L12 27Z'; piece(g, l, w, { sh: 1 }); pen(g, l, 'M-13 37.4Q0 41 13.4 37M-8 28L-9.4 37M-1 28V38M6 28L8 37', LACE, 1, 0.8); piece(g, 'M-12.8 22L12.8 22L12.4 29L-12.4 29Z', k ? dk(p.d, 0.2) : p.d, { sh: 0.8 }); pen(g, null, 'M-12 27.4H12', GOLD, 1.4, 0.9); });
    both(A, c + 'leg1', [-18, -18, 18, 71], r, (g, k) => { const q = k ? '#2A1E2C' : '#40303F', t = tube(g, 13, 10.4, 54, q, { f: 1, h: 0.24 }); pen(g, t, 'M-12 8Q0 17 12 8', dk(q, 0.6), 1.4, 0.6); });
    both(A, c + 'leg2', [-16, -15, 16, 67], r, (g, k) => { const q = k ? '#594556' : '#7A6076', t = tube(g, 10, 7.8, 52, q, { h: 0.34, j: 1 }); pen(g, t, 'M-7 12Q-11 21 -6 30', dk(q, 0.5), 1.4, 0.6); pen(g, t, 'M3 30V46', lt(q, 0.5), 1, 0.6, [2, 2]); piece(g, 'M-11 3.6L11 3.6L10.6 11L-10.6 11Z', k ? dk(p.m, 0.32) : p.m, { sh: 0.8 }); piece(g, 'M7 7.4L15 1.6L14 12.6Z', p.m, { sh: 0.4 }); piece(g, 'M7 7.4L1 1.4L1.6 13Z', p.m, { sh: 0.4 }); stud(g, 7, 7.4, 2.2, GOLD); });
    shoe(A, c + 'foot', '#33242F', r, 34, { buckle: p.m, sole: p.d });
    // sách Số học của Diophantus: gáy ở tay cầm, khổ sách hướng ra trước
    A.add(c + 'prop', [-16, -42, 72, 34], (g) => {
      const b = 'M-8 -34L62 -34L62 24L-8 24Z'; piece(g, 'M-4 20L64 20L64 28L-4 28Z', '#F3E6C8', { sh: 1 }); pen(g, null, 'M0 22.4H63M0 24.6H63M0 26.6H63', '#a58c5f', 0.8, 0.7); piece(g, 'M-8 26L-8 31L64 31L64 27.6Z', p.d, { sh: 0.6 }); piece(g, b, p.d, { ew: 1.8, sh: 1 }); wash(g, b, 'M-9 -36H2V26H-9Z', '#000000', 0.26); pen(g, b, 'M2 -34V24', lt(p.d, 0.4), 1.4, 0.6); pen(g, b, 'M7 -29H57V19H7Z', GOLD, 1.5, 0.95); pen(g, b, 'M10 -26H54V16H10Z', GOLD, 0.8, 0.7);
      piece(g, dot(32, -5, 13), p.m, { sh: 0.8 }); pen(g, null, dot(32, -5, 10.4), GOLD, 1.2, 0.9); pen(g, null, 'M27.6 -10.6L36.4 0.6M36.4 -10.6L27.6 0.6', p.w, 2.6, 1); for (const q of ['M62 -34L49 -34Q51 -23 62 -21Z', 'M62 24L49 24Q51 13 62 11Z']) piece(g, q, GOLD, { sh: 0.6 }); pen(g, b, 'M-8 -22H2M-8 -6H2M-8 10H2', GOLD, 2.4, 0.9); piece(g, 'M44 24L51 24L50.6 33L47.6 30L44.6 33.4Z', p.l, { sh: 0.4 });
    }, r);
    // bút lông ở tay sau
    A.add(c + 'prop2', [-22, -76, 28, 26], (g) => { const q = 'M0 8Q-11 -4 -11 -20L-7 -21L-11 -32Q-8 -48 1 -58L4 -55L6 -62Q12 -68 20 -71Q23 -56 19 -42L15 -43L17 -33Q13 -14 3 6Z'; piece(g, q, p.w, { ew: 1.4 }); wash(g, q, 'M-20 -74H12Q-2 -34 0 12H-20Z', p.l, 0.6); let d = ''; for (let i = 0; i < 10; i++) { const y = -2 - i * 6, x = 0.4 + i * 1.6; d += `M${x} ${y}Q${x - 6} ${y - 4} ${x - 11} ${y - 10}M${x} ${y}Q${x + 5} ${y - 5} ${x + 9} ${y - 11}`; } pen(g, q, d, p.d, 0.9, 0.45); pen(g, null, 'M-3 20Q0 -20 17 -64', p.d, 2.8, 1); piece(g, 'M-5 11L-0.6 10.6L-2.4 23.4Z', INK, { b: 0 }); }, r);
    looks(A, c, r, { skin: SKIN, brow: HAIR, bw: 3, by: -9.4, m: [2.4, 20], ms: 0.7, iris: '#7a3f22', r: 5.8, lid: 0.22, lift: 2.6, sly: 1 });
  },
];
// Bồ câu dùng chung cho Dirichlet: thân và hai cánh
export function dove(A, n, p, r) {
  A.add(n + 'b', [-28, -18, 36, 20], (g) => { const w = p.w || '#FBF6EA', b = 'M-22 1Q-8 -10 8 -8Q18 -14 26 -4L25 3Q14 13 -2 10L-24 13L-20 8L-26 6L-18 4Z'; pen(g, null, 'M2 9L1 16M7 8.6L7 15.6M-1.6 16H4M4.4 15.8H10', '#d9743a', 1.7, 1); piece(g, b, w); wash(g, b, 'M-26 4Q4 6 26 0V16H-28Z', '#9c9484', 0.24); pen(g, b, 'M-21 6L-10 4M-20 10L-8 7.6M8 5Q14 6 18 2', '#8b8474', 1, 0.7); piece(g, 'M25 -4.4L33.6 -0.6L25 1.8Z', '#E08A3A', { sh: 0 }); wash(g, null, dot(20, -4.4, 2.1), INK, 1); wash(g, null, dot(20.6, -5.2, 0.7), '#ffffff', 1); }, r);
  A.add(n + 'w', [-28, -36, 18, 10], (g) => { const b = 'M8 4Q12 -14 -3 -31L-6 -24L-12 -27L-12 -20L-20 -21L-18 -14L-23 -11L-17 -6Q-6 5 8 4Z'; piece(g, b, '#EDE4D0'); pen(g, b, 'M6 0Q4 -14 -4 -26M1 1Q-4 -12 -12 -21M-5 0Q-10 -8 -19 -14', '#8b8474', 1.1, 0.7); }, r);
}
export function addChar(A, ch, key, alt, res) { const p = alt ? ALT[ch] : PAL[ch]; MAKE[ch](A, key, p, res); if (ch === 4) dove(A, key + 'dv', p, res); return p; }
// chân dung tròn bán kính 34 quanh (0, 0): vai, cổ áo, tóc sau, đầu, nét mặt
export function facePic(g, map, key, c, ex, p) {
  const K = SKEL[c], F = FACE[c], E = EYE[c], put = (n, x, y) => { const s = map[key + n]; if (!s) return; g.save(); g.translate(x, y); s.draw(g); g.restore(); };
  g.save(); g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fillStyle = p.l; g.fill(); g.clip(); wash(g, null, 'M-36 36L-36 6L36 -30L36 36Z', p.m, 0.35);
  g.translate(F[0], F[1]); g.scale(F[2], F[2]); put('hb', 0, 0); put('body', -4, K.T - K.headY); put('collar', -2, -K.headY + 10); put('head', 0, 0); put('eye' + ex, E[0], E[1]); put('gls', E[0], E[1]); g.restore();
  g.beginPath(); g.arc(0, 0, 32.4, 0, 7); g.lineWidth = 3.6; g.strokeStyle = p.m; g.stroke();
}
