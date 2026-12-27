// Mảnh giấy của năm nhà toán học. Đơn vị: 60 = 1 ô sàn. Mỗi mảnh có chốt ở (0, 0), người quay mặt sang phải.
import { paper, dot, box, limb, path } from '../paper.js';
export const PAL = [
  { m: '#C4502F', l: '#F0B48C', d: '#7A2A1B', w: '#F6EFE2', name: 'Pythagoras' },
  { m: '#2B5FA6', l: '#A9CBEA', d: '#16325C', w: '#F3EFE4', name: 'Euler' },
  { m: '#23795A', l: '#A8D9BE', d: '#0F4030', w: '#F1ECDF', name: 'Gauss' },
  { m: '#70489B', l: '#CDB6E3', d: '#3D2360', w: '#F3ECF6', name: 'Cauchy' },
  { m: '#D8981C', l: '#F6DC9A', d: '#7D5306', w: '#FBF6EA', name: 'Dirichlet' },
];
// Hai người cùng nhân vật: người thứ hai đổi màu chính với màu đậm
export const ALT = [
  { m: '#7A2A1B', l: '#E9A17A', d: '#3E130B', w: '#FBE3C8' }, { m: '#1B3B69', l: '#7FB0DE', d: '#0B1C36', w: '#D6E6F5' }, { m: '#12503B', l: '#7CC09F', d: '#06251B', w: '#D9EEDF' },
  { m: '#472C6A', l: '#AF92CE', d: '#22123A', w: '#E4D6F0' }, { m: '#93650F', l: '#E8C262', d: '#4A3003', w: '#F7E7BC' },
];
export const SKIN = '#EBC19A', SKIN2 = '#CF9D78', INK = '#22252B', GOLD = '#C9A24A', WOOD = '#6B4A2F';

// Khung xương: hip cao hip, T hông tới cổ, tay a1 a2, chân l1 l2, vai trước sf, vai sau sb (so với hông, theo thân), nửa hông hw
export const SKEL = [
  { hip: 92, T: 84, a1: 42, a2: 38, l1: 48, l2: 46, sf: [2, -72], sb: [10, -74], hw: 9, hr: 24, foot: 24, headY: -22 },
  { hip: 100, T: 90, a1: 42, a2: 42, l1: 52, l2: 50, sf: [-2, -78], sb: [10, -80], hw: 10, hr: 27, foot: 26, headY: -24 },
  { hip: 126, T: 96, a1: 48, a2: 48, l1: 64, l2: 64, sf: [-2, -86], sb: [10, -86], hw: 9, hr: 23, foot: 26, headY: -26 },
  { hip: 100, T: 92, a1: 46, a2: 42, l1: 52, l2: 50, sf: [-6, -76], sb: [20, -78], hw: 17, hr: 26, foot: 27, headY: -24 },
  { hip: 102, T: 90, a1: 44, a2: 44, l1: 53, l2: 51, sf: [-4, -78], sb: [10, -80], hw: 10, hr: 25, foot: 26, headY: -23 },
];

function eyes(A, c, x, y, res) { // mắt rời để đổi nét mặt
  A.add(c + 'eye0', [-12, -10, 12, 10], (g) => { g.fillStyle = INK; g.beginPath(); g.ellipse(x * 0, 0, 6.5, 2.6, 0.16, 0, 7); g.fill(); }, res);
  A.add(c + 'eye1', [-14, -14, 14, 12], (g) => { g.fillStyle = INK; g.beginPath(); g.ellipse(0, 1.5, 6, 3, 0.1, 0, 7); g.fill(); g.lineWidth = 3.4; g.lineCap = 'round'; g.strokeStyle = INK; g.beginPath(); g.moveTo(-8, -8); g.lineTo(8, -4); g.stroke(); }, res);
  A.add(c + 'eye2', [-12, -10, 12, 10], (g) => { g.lineWidth = 3.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.beginPath(); g.moveTo(-6, -5); g.lineTo(5, 0); g.lineTo(-6, 5); g.stroke(); }, res);
  A.add(c + 'eye3', [-12, -10, 12, 10], (g) => { g.lineWidth = 3; g.lineCap = 'round'; g.strokeStyle = INK; g.beginPath(); g.arc(0, 3, 6, 3.5, 5.9); g.stroke(); }, res);
}
function shoe(A, n, col, res, L = 34) { A.add(n, [-14, -10, L + 4, 15], (g) => paper(g, `M-9 -7L8 -7Q${L * 0.7} 0 ${L} 10Q${L} 12 ${L - 2} 12L-10 12Q-12 2 -9 -7Z`, col), res); }

const MAKE = [
  // ===== PYTHAGORAS =====
  (A, c, p, r) => {
    A.add(c + 'body', [-46, -96, 52, 50], (g) => {
      const b = 'M-15 -88Q2 -94 14 -87L41 42Q2 50 -38 37Z'; paper(g, b, p.m);
      paper(g, 'M2 -90L14 -87L41 42L30 44Z', p.w, { in: b, sh: 1.5 }); paper(g, 'M-15 -88L-5 -91L-22 40L-38 37Z', p.d, { in: b, b: 0.5 });
      paper(g, 'M-34 6L39 3L41 16L-36 19Z', p.l, { in: b, sh: 1.5 }); for (let i = 0; i < 5; i++) paper(g, dot(-23 + i * 13.5, 11.6 - i * 0.4, 4.4), p.d, { w: 0.8 });
    }, r);
    A.add(c + 'head', [-34, -36, 34, 62], (g) => {
      paper(g, 'M-7 10L9 10L8 34L-6 34Z', SKIN2); paper(g, dot(0, 0, 24), SKIN); paper(g, 'M22 -4L31 6L21 9Z', SKIN);
      paper(g, 'M-24 4A24 24 0 0 1 22 -10L-8 -4L-14 14A24 24 0 0 1 -24 4Z', p.w, { sh: 1 });          // tóc bạc
      paper(g, 'M-9 8L22 12L13 58Q-2 34 -9 8Z', p.w, { sh: 1.6 });                                       // râu tam giác
      paper(g, 'M-25 -4L22 -15L24 -7L-24 5Z', p.m, { sh: 1 });
    }, r);
    A.add(c + 'arm1', [-14, -14, 14, 54], (g) => paper(g, limb(10.5, 9, 42), SKIN), r); A.add(c + 'arm1b', [-14, -14, 14, 54], (g) => paper(g, limb(10.5, 9, 42), SKIN2), r);
    A.add(c + 'arm2', [-13, -13, 13, 52], (g) => { paper(g, limb(9, 7.5, 36), SKIN); paper(g, dot(0, 40, 10), SKIN); paper(g, 'M-9 24L9 24L8.6 31L-8.6 31Z', p.d, { sh: 0.8 }); }, r); A.add(c + 'arm2b', [-13, -13, 13, 52], (g) => { paper(g, limb(9, 7.5, 36), SKIN2); paper(g, dot(0, 40, 10), SKIN2); }, r);
    A.add(c + 'leg1', [-16, -16, 16, 62], (g) => paper(g, limb(12.5, 10, 48), SKIN), r); A.add(c + 'leg1b', [-16, -16, 16, 62], (g) => paper(g, limb(12.5, 10, 48), SKIN2), r);
    A.add(c + 'leg2', [-14, -14, 14, 58], (g) => paper(g, limb(10, 7.5, 46), SKIN), r); A.add(c + 'leg2b', [-14, -14, 14, 58], (g) => paper(g, limb(10, 7.5, 46), SKIN2), r);
    shoe(A, c + 'foot', p.d, r, 30);
    A.add(c + 'prop', [-14, -42, 76, 34], (g) => { const t = 'M-8 24L68 24L-8 -34Z', h = 'M8 12L36 12L8 -9Z'; const q = new Path2D(); q.addPath(path(t)); q.addPath(path('M8 12L8 -9L36 12Z')); paper(g, q, p.w); g.strokeStyle = p.d; g.lineWidth = 1.2; g.beginPath(); for (let i = 1; i < 9; i++) { g.moveTo(-8 + i * 7.4, 24); g.lineTo(-8 + i * 7.4, i % 2 ? 20.5 : 18); } g.stroke(); void h; }, r);
    eyes(A, c, 9, 1, r);
  },
  // ===== EULER =====
  (A, c, p, r) => {
    A.add(c + 'cl0', [-80, -80, 80, 80], (g) => paper(g, dot(0, 0, 76), p.d), r); A.add(c + 'cl1', [-54, -54, 54, 54], (g) => { paper(g, dot(0, 0, 50), p.m); g.strokeStyle = p.l; g.globalAlpha = 0.5; g.lineWidth = 1.4; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.moveTo(Math.cos(a) * 44, Math.sin(a) * 44); g.lineTo(Math.cos(a) * 49, Math.sin(a) * 49); } g.stroke(); g.globalAlpha = 1; }, r); A.add(c + 'cl2', [-32, -32, 32, 32], (g) => paper(g, dot(0, 0, 27), p.d), r);
    A.add(c + 'body', [-50, -100, 50, 62], (g) => {
      const b = 'M-20 -90Q2 -96 22 -88L30 0L38 44Q-2 62 -44 46L-30 -2Z'; paper(g, b, p.m); paper(g, 'M6 -84L25 -80L27 28L6 28Z', p.l, { in: b, sh: 1.2 }); paper(g, 'M-4 -96L24 -94L18 -72L10 -84L2 -72Z', p.w, { sh: 1 });
      for (let i = 0; i < 4; i++) paper(g, dot(23 + i * 1.2, -52 + i * 22, 4.2), p.d, { w: 0.8 }); g.strokeStyle = p.d; g.globalAlpha = 0.35; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-32, 4); g.lineTo(5, 7); g.stroke(); g.globalAlpha = 1;
    }, r);
    A.add(c + 'head', [-44, -46, 38, 40], (g) => {
      paper(g, 'M-7 14L9 14L8 38L-6 38Z', SKIN2); paper(g, dot(0, 2, 27), SKIN); paper(g, 'M25 0L35 9L24 14Z', SKIN);
      paper(g, dot(-23, -26, 13), p.w, { sh: 1.2 }); paper(g, 'M-29 0A29 29 0 0 1 28 -8L-12 6Q-22 8 -29 0Z', p.w, { sh: 1.2 }); paper(g, 'M-30 0L29 -13L30 -3L-29 10Z', p.m, { sh: 1 }); paper(g, 'M4 20Q14 22 20 17L18 22Q12 27 5 24Z', '#C98F6B', { b: 0 });
    }, r);
    A.add(c + 'arm1', [-17, -17, 17, 58], (g) => paper(g, limb(13, 11, 42), p.m), r); A.add(c + 'arm1b', [-17, -17, 17, 58], (g) => paper(g, limb(13, 11, 42), p.d), r);
    A.add(c + 'arm2', [-15, -14, 15, 58], (g) => { paper(g, dot(0, 44, 10.5), SKIN); paper(g, limb(11, 9.5, 32), p.m); paper(g, 'M-11 28L11 28L10.5 37L-10.5 37Z', p.w, { sh: 0.8 }); }, r); A.add(c + 'arm2b', [-15, -14, 15, 58], (g) => { paper(g, dot(0, 44, 10.5), SKIN2); paper(g, limb(11, 9.5, 32), p.d); paper(g, 'M-11 28L11 28L10.5 37L-10.5 37Z', p.w, { sh: 0.8 }); }, r);
    A.add(c + 'leg1', [-17, -17, 17, 68], (g) => paper(g, limb(13, 10, 52), p.w), r); A.add(c + 'leg1b', [-17, -17, 17, 68], (g) => paper(g, limb(13, 10, 52), '#CFC9BA'), r);
    A.add(c + 'leg2', [-14, -14, 14, 62], (g) => paper(g, limb(10, 8, 50), p.w), r); A.add(c + 'leg2b', [-14, -14, 14, 62], (g) => paper(g, limb(10, 8, 50), '#CFC9BA'), r); shoe(A, c + 'foot', INK, r, 34);
    A.add(c + 'prop', [-22, -108, 34, 26], (g) => { paper(g, 'M0 14Q-18 -22 -8 -56Q0 -86 26 -102Q30 -66 20 -34Q12 -8 3 12Z', p.w); g.strokeStyle = p.d; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-3, 22); g.quadraticCurveTo(0, -30, 22, -92); g.stroke(); g.lineWidth = 1; g.globalAlpha = 0.4; g.beginPath(); for (let i = 0; i < 7; i++) { const y = -10 - i * 11; g.moveTo(1 + i * 2.2, y); g.lineTo(-11 + i * 3.4, y - 9); g.moveTo(1 + i * 2.2, y); g.lineTo(17 + i * 1.4, y - 12); } g.stroke(); g.globalAlpha = 1; }, r);
    eyes(A, c, 11, 5, r);
  },
  // ===== GAUSS =====
  (A, c, p, r) => {
    A.add(c + 'body', [-34, -106, 36, 22], (g) => { const b = 'M-21 -94Q0 -101 20 -93L25 14L-24 14Z'; paper(g, b, p.m); paper(g, 'M6 -96L20 -93L15 -46Z', p.w, { in: b, sh: 1 }); paper(g, 'M2 -97L8 -96L18 -40L14 14L6 14L10 -36Z', p.d, { in: b, sh: 1.2, b: 0.6 }); }, r);
    A.add(c + 'skf', [-22, -10, 52, 96], (g) => { const b = 'M-14 -4L22 -4Q30 44 46 84Q18 94 -10 88Z'; paper(g, b, p.m); }, r);
    A.add(c + 'skb', [-60, -10, 26, 96], (g) => {
      const b = 'M-24 -4L20 -4L18 88Q-18 94 -54 84Q-34 42 -24 -4Z'; paper(g, b, p.m); const x = -10, y = 34, R = 17; paper(g, dot(x, y, R), p.l, { sh: 1 }); g.strokeStyle = p.m; g.lineWidth = 1.3; g.beginPath(); for (let i = 0; i < 17; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 17; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (R - 1), y + Math.sin(a) * (R - 1)); } g.stroke(); paper(g, dot(x, y, 3), p.d, { b: 0 });
    }, r);
    A.add(c + 'head', [-34, -60, 34, 42], (g) => {
      paper(g, 'M-6 14L9 14L10 40L-6 40Z', SKIN2); paper(g, 'M-20 -22L18 -22L20 12Q12 26 2 24Q-18 20 -20 -2Z', SKIN); paper(g, 'M19 -8L28 5L19 8Z', SKIN);
      paper(g, 'M-22 -20L-6 -20L-8 6L-10 24Q-22 18 -23 0Z', p.w, { sh: 1.2 }); paper(g, 'M8 11Q18 8 21 5L20 16Q12 30 3 27Q2 18 8 11Z', p.w, { sh: 1 });
      paper(g, 'M-26 -20L25 -24L18 -56Q-4 -60 -19 -54Z', p.d, { sh: 1.8 }); paper(g, 'M-27 -21L26 -25L27 -18L-27 -14Z', p.d, { sh: 1 });
    }, r);
    A.add(c + 'arm1', [-15, -15, 15, 62], (g) => paper(g, limb(11.5, 10, 48), p.m), r); A.add(c + 'arm1b', [-15, -15, 15, 62], (g) => paper(g, limb(11.5, 10, 48), p.d), r);
    A.add(c + 'arm2', [-14, -13, 14, 62], (g) => { paper(g, dot(0, 49, 9.5), SKIN); paper(g, limb(10, 8.5, 38), p.m); }, r); A.add(c + 'arm2b', [-14, -13, 14, 62], (g) => { paper(g, dot(0, 49, 9.5), SKIN2); paper(g, limb(10, 8.5, 38), p.d); }, r);
    A.add(c + 'leg1', [-14, -14, 14, 78], (g) => paper(g, limb(10.5, 8.5, 64), INK), r); A.add(c + 'leg1b', [-14, -14, 14, 78], (g) => paper(g, limb(10.5, 8.5, 64), '#17191E'), r);
    A.add(c + 'leg2', [-12, -12, 12, 74], (g) => paper(g, limb(8.5, 7, 64), INK), r); A.add(c + 'leg2b', [-12, -12, 12, 74], (g) => paper(g, limb(8.5, 7, 64), '#17191E'), r); shoe(A, c + 'foot', INK, r, 34);
    A.add(c + 'prop', [-26, -20, 26, 20], (g) => { paper(g, 'M-22 -10L22 -12L22 12L-22 10Z', '#A8842F'); paper(g, 'M-24 -12L-16 -12L-16 12L-24 12Z', p.d); }, r); // ống ngoài
    A.add(c + 'prop2', [-8, -20, 64, 20], (g) => { paper(g, 'M-4 -9L56 -11L56 11L-4 9Z', GOLD); paper(g, 'M48 -13L56 -13L56 13L48 13Z', '#A8842F'); }, r); // ống kéo dài
    A.add(c + 'prop3', [-22, -24, 24, 24], (g) => { paper(g, 'M-18 -13L0 -18L0 18L-18 13Z', GOLD); paper(g, dot(2, 0, 19), p.d); paper(g, dot(4, 0, 12.5), p.l, { sh: 0.8 }); g.fillStyle = 'rgba(255,255,255,.65)'; g.beginPath(); g.ellipse(0, -5, 4, 2.4, -0.6, 0, 7); g.fill(); }, r);
    eyes(A, c, 11, -5, r);
  },
  // ===== CAUCHY =====
  (A, c, p, r) => {
    const b = 'M-39 -84L41 -84L43 0L41 46L-40 46L-42 0Z';
    A.add(c + 'body', [-48, -92, 48, 54], (g) => { paper(g, b, p.m); let y = -62; for (const [h, gap] of [[23, 9], [13, 8], [8, 7], [5, 6], [3, 5], [1.8, 0]]) { paper(g, `M-37 ${y}L38 ${y}L38 ${y + h}L-37 ${y + h}Z`, p.l, { in: b, sh: 1, w: Math.min(1.4, h / 3) }); y += h + gap; } }, r);
    A.add(c + 'collar', [-34, -30, 40, 22], (g) => paper(g, 'M-26 14L-12 -24L6 -10L14 -4L30 -16L36 14Z', p.d), r);
    A.add(c + 'head', [-36, -46, 40, 38], (g) => {
      paper(g, 'M-10 10L14 10L14 36L-10 36Z', SKIN2); paper(g, 'M-20 -24L22 -26L26 14L14 28L-14 24L-22 8Z', SKIN); paper(g, 'M24 -4L33 8L25 11Z', SKIN);
      paper(g, 'M-27 -36L16 -41Q26 -38 27 -24L-6 -18L-9 16L-24 16Q-29 -10 -27 -36Z', INK, { sh: 1.6 });
    }, r);
    A.add(c + 'arm1', [-22, -22, 22, 64], (g) => paper(g, limb(18, 14.5, 46), p.m), r); A.add(c + 'arm1b', [-22, -22, 22, 64], (g) => paper(g, limb(18, 14.5, 46), p.d), r);
    A.add(c + 'arm2', [-20, -18, 20, 64], (g) => { paper(g, dot(0, 46, 16), SKIN); g.strokeStyle = '#B98660'; g.lineWidth = 1.4; g.beginPath(); for (let i = -1; i < 2; i++) { g.moveTo(i * 6, 54); g.lineTo(i * 6, 61); } g.stroke(); paper(g, limb(14.5, 13, 32), p.m); }, r);
    A.add(c + 'arm2b', [-20, -18, 20, 64], (g) => { paper(g, dot(0, 46, 16), SKIN2); paper(g, limb(14.5, 13, 32), p.d); }, r);
    A.add(c + 'leg1', [-22, -22, 22, 70], (g) => paper(g, limb(17, 14, 52), p.d), r); A.add(c + 'leg1b', [-22, -22, 22, 70], (g) => paper(g, limb(17, 14, 52), '#2A1744'), r);
    A.add(c + 'leg2', [-18, -18, 18, 64], (g) => paper(g, limb(14, 11, 50), p.d), r); A.add(c + 'leg2b', [-18, -18, 18, 64], (g) => paper(g, limb(14, 11, 50), '#2A1744'), r); shoe(A, c + 'foot', INK, r, 34);
    eyes(A, c, 12, 0, r);
  },
  // ===== DIRICHLET =====
  (A, c, p, r) => {
    A.add(c + 'cab', [-40, -62, 40, 62], (g) => { const b = box(-36, -58, 72, 116, 3); paper(g, b, p.d); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = -31 + j * 32, y = -53 + i * 27.4; paper(g, box(x, y, 30, 24, 1.5), p.l, { sh: 0.9 }); paper(g, dot(x + 15, y + 12, 3.4), p.d, { w: 0.6 }); } }, r);
    A.add(c + 'drw', [-20, -16, 46, 16], (g) => { paper(g, box(-16, -12, 34, 24, 1.5), p.d); paper(g, box(16, -13, 9, 26, 1.5), p.l, { sh: 0.8 }); paper(g, dot(28, 0, 4), p.d, { w: 0.6 }); }, r);
    A.add(c + 'body', [-42, -100, 44, 56], (g) => {
      const b = 'M-24 -88Q0 -95 24 -88L30 0L35 46L-36 46L-30 0Z'; paper(g, b, p.m); g.strokeStyle = p.d; g.lineWidth = 2.6; g.beginPath(); g.moveTo(5, -86); g.lineTo(2, 45); g.stroke(); g.beginPath(); g.moveTo(-31, 4); g.lineTo(31, 4); g.stroke(); paper(g, 'M-4 -93L20 -92L12 -66L4 -82Z', p.w, { sh: 1 });
      paper(g, dot(-15, 25, 4.4), p.d, { w: 0.8 }); paper(g, dot(19, 25, 4.4), p.d, { w: 0.8 }); paper(g, box(-26, 10, 20, 3, 1), p.d, { b: 0 }); paper(g, box(9, 10, 20, 3, 1), p.d, { b: 0 });
    }, r);
    A.add(c + 'head', [-34, -36, 36, 40], (g) => {
      paper(g, 'M-7 12L9 12L8 38L-6 38Z', SKIN2); paper(g, dot(0, 0, 25), SKIN); paper(g, 'M23 -4L32 6L23 9Z', SKIN); paper(g, 'M-4 9L24 7Q24 26 8 30Q-4 26 -4 9Z', WOOD, { sh: 1.2 }); paper(g, 'M-26 6A27 27 0 0 1 25 -12L-4 -9L-8 8L-14 16Q-24 16 -26 6Z', WOOD, { sh: 1.4 });
      g.strokeStyle = INK; g.lineWidth = 2.6; g.beginPath(); g.arc(13, -1, 8.5, 0, 7); g.moveTo(4.5, -2); g.lineTo(-14, -5); g.stroke(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(13, -1, 7, 0, 7); g.fill();
    }, r);
    A.add(c + 'arm1', [-16, -16, 16, 60], (g) => paper(g, limb(12.5, 11, 44), p.m), r); A.add(c + 'arm1b', [-16, -16, 16, 60], (g) => paper(g, limb(12.5, 11, 44), p.d), r);
    A.add(c + 'arm2', [-15, -14, 15, 58], (g) => { paper(g, dot(0, 46, 10.5), SKIN); paper(g, limb(11, 9.5, 35), p.m); }, r); A.add(c + 'arm2b', [-15, -14, 15, 58], (g) => { paper(g, dot(0, 46, 10.5), SKIN2); paper(g, limb(11, 9.5, 35), p.d); }, r);
    A.add(c + 'leg1', [-17, -17, 17, 68], (g) => paper(g, limb(13, 10.5, 53), p.d), r); A.add(c + 'leg1b', [-17, -17, 17, 68], (g) => paper(g, limb(13, 10.5, 53), '#5A3B04'), r);
    A.add(c + 'leg2', [-14, -14, 14, 64], (g) => paper(g, limb(10.5, 8.5, 51), p.d), r); A.add(c + 'leg2b', [-14, -14, 14, 64], (g) => paper(g, limb(10.5, 8.5, 51), '#5A3B04'), r); shoe(A, c + 'foot', INK, r, 34);
    eyes(A, c, 13, -1, r);
  },
];
// Bồ câu dùng chung cho Dirichlet: thân và hai cánh
export function dove(A, n, p, r) {
  A.add(n + 'b', [-24, -16, 34, 16], (g) => { paper(g, 'M-20 2Q-8 -10 8 -8Q18 -14 26 -4L33 -1L25 3Q14 13 -2 10L-22 12L-14 5Z', p.w || '#FBF6EA'); g.fillStyle = INK; g.beginPath(); g.arc(20, -4, 1.7, 0, 7); g.fill(); }, r);
  A.add(n + 'w', [-26, -34, 16, 8], (g) => paper(g, 'M8 4Q10 -14 -4 -30Q-10 -20 -22 -20Q-14 -12 -18 -4Q-6 4 8 4Z', '#E6DCC6'), r);
}
export function addChar(A, ch, key, alt, res) { const p = alt ? ALT[ch] : PAL[ch]; MAKE[ch](A, key, p, res); if (ch === 4) dove(A, key + 'dv', p, res); return p; }
