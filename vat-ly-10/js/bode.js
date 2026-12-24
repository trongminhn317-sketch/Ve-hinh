/* Kho câu hỏi. Mỗi câu: { id, de, phan, so, loai:'tn'|'ds'|'tln'|'tl', dang, q, ..., giai, sim }
   tn  (dạng, đề bài, [A,B,C,D], 'C', lời giải, [vì sao từng phương án sai] hoặc null để tự suy từ mẫu, [mô phỏng, thông số, nên xem gì], thêm)
   ds  (dạng, đề bài, [[ý, đúng?, vì sao]], mô phỏng, thêm)
   tln (dạng, đề bài, đáp số, đơn vị, lời giải, mô phỏng, thêm)      thêm.sai = sai số cho phép
   tl  (dạng, đề bài, lời giải, [[điểm, ý chấm]], mô phỏng, thêm)
   thêm.hinh = đồ thị kèm đề (xem js/hinh.js), thêm.bang = bảng số liệu, thêm.goi = gợi ý riêng
   lời giải: chuỗi giải thích, hoặc { biet, tim, buoc, thu, dap, goi, sai, nham } do VL.giai tạo ra */
(() => {
VL.DE = {}; VL.CAU = {};
const PHAN = VL.PHAN = {
  tn: ['Phần I. Trắc nghiệm nhiều phương án lựa chọn', 'Mỗi câu chọn một phương án đúng nhất.'],
  ds: ['Phần II. Trắc nghiệm đúng – sai', 'Trong mỗi ý a), b), c), d) chọn đúng hoặc sai.'],
  tln: ['Phần III. Trắc nghiệm trả lời ngắn', 'Tính rồi điền kết quả bằng số.'],
  tl: ['Phần IV. Tự luận', 'Trình bày lời giải, rồi đối chiếu thang điểm.']
};
/* phương án là con số: tự tìm lí do sai từ mẫu lời giải (nhầm lẫn quen thuộc, nếu không thì tính ngược ra mâu thuẫn) */
const soDau = s => +(String(s).replace(/[$\\,]*\\,/g, ' ').match(/[-−]?\d[\d\s,.]*/) || ['x'])[0].replace(/\s/g, '').replace('−', '-').replace(',', '.');
const tuVi = (pa, d, g) => pa.map((s, i) => { if (i === d) return ''; const x = soDau(s), n = (g.nham || []).find(([v]) => VL.gan_(v, x, .004)); return n ? n[1] : g.sai ? g.sai(x) : ''; });
VL.B = {
  tn: (dang, q, pa, dap, giai, vi, sim, o = {}) => { const d = 'ABCD'.indexOf(dap); return { loai: 'tn', dang, q, pa, dap: d, giai, vi: vi || tuVi(pa, d, giai), sim, ...o }; },
  ds: (dang, q, y, sim, o = {}) => ({ loai: 'ds', dang, q, y, sim, ...o }),
  tln: (dang, q, dap, dv, giai, sim, o = {}) => ({ loai: 'tln', dang, q, dap, dv, giai, sim, ...o }),
  tl: (dang, q, giai, thang, sim, o = {}) => ({ loai: 'tl', dang, q, giai, thang, sim, ...o })
};
VL.themDe = (id, ten, phan) => {
  const d = VL.DE[id] = { id, ten, phan: {}, cau: [] };
  for (const k of ['tn', 'ds', 'tln', 'tl']) d.phan[k] = (phan[k] || []).map((c, i) => { c.id = `${id}-${k}-${i + 1}`; c.de = id; c.so = i + 1; d.cau.push(c); return VL.CAU[c.id] = c; });
  return d;
};
/* chấm: trả về điểm 0..1 */
VL.dungSo = (c, x) => { const e = c.sai ?? Math.max(1e-9, Math.abs(c.dap) * .006); return [c.dap, ...(c.dap2 || [])].some(d => Math.abs(x - d) <= e + 1e-9); };
VL.dungTN = (c, i) => i === c.dap || (c.dap2 || []).includes(i);
VL.diemDS = n => [0, .1, .25, .5, 1][n];
})();
