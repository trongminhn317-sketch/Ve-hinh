// Thử nút chạm trên trang giả, không cần trình duyệt: node tools/test-touch.mjs
// Mỗi sự kiện gửi kèm danh sách ngón còn trên màn hình như điện thoại thật, kể cả lúc máy quên báo một ngón đã nhấc.
const cls = () => { const s = new Set(); return { add: (...a) => a.forEach((x) => s.add(x)), remove: (...a) => a.forEach((x) => s.delete(x)), toggle: (x, v = !s.has(x)) => (v ? s.add(x) : s.delete(x)), contains: (x) => s.has(x) }; };
const sty = () => ({ setProperty(k, v) { this[k] = v; } });
const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => ({ addColorStop() {}, width: 0 })), set: (o, k, v) => { o[k] = v; return true; } });
const el = (k) => { const kids = {}; return { dataset: { k }, classList: cls(), style: sty(), getContext: () => ctx, querySelector: (q) => (kids[q] = kids[q] || el()) }; };
const mkRoot = () => { const L = {}, stick = el(), knob = el(); let tb = []; return { classList: cls(), style: sty(), L, set innerHTML(v) { tb = [...v.matchAll(/data-k="(\w+)"/g)].map((m) => el(m[1])); }, querySelector: (q) => (q === '.stick' ? stick : knob), querySelectorAll: () => tb, addEventListener: (n, f) => (L[n] = L[n] || []).push(f), setPointerCapture() {}, stick, knob }; };
globalThis.window = { ontouchstart: null, addEventListener() {} }; globalThis.document = globalThis.document || { createElement: () => el() };

const { Touch } = await import(process.env.TOUCH || '../js/game/touch.js'); const { B } = await import('../js/core/const.js');
let ok = 0, bad = 0; const eq = (ten, a, b) => { if (a === b) ok++; else { bad++; console.log('  SAI:', ten, '| được', a, '| cần', b); } };

function may(rot = 0) {
  const app = { w: 670, h: 393, W: rot ? 393 : 670, safe: { l: 0, r: 0, t: 0, b: 0 }, set: { pad: { size: 1, op: 0.85, swap: false } }, local(x, y) { return this.rot ? [y, this.W - x] : [x, y]; }, rot }, root = mkRoot(), t = new Touch(root, app), on = new Map();
  const scr = (x, y) => (app.rot ? [app.W - y, x] : [x, y]), fire = (n, e) => { for (const f of root.L[n] || []) f({ type: n, preventDefault() {}, ...e }); };
  // mat: 'quen' = máy không báo gì; 'ma' = không báo và vẫn để ngón đó trong danh sách
  const ev = (n, id, x, y, mat) => { const old = on.get(id), [cx, cy] = x === undefined ? [old.clientX, old.clientY] : scr(x, y), p = { identifier: id, clientX: cx, clientY: cy }; if (n === 'touchend' || n === 'touchcancel') { if (mat !== 'ma') on.delete(id); } else on.set(id, p); if (mat) return; const pt = { touchstart: 'pointerdown', touchmove: 'pointermove', touchend: 'pointerup', touchcancel: 'pointercancel' }[n]; fire(pt, { pointerId: 50 + id, pointerType: 'touch', clientX: cx, clientY: cy }); fire(n, { touches: [...on.values()], changedTouches: [p] }); };
  t.show(1, 2, 0); return { t, app, root, fire, on, cham: (id, x, y) => ev('touchstart', id, x, y), keo: (id, x, y) => ev('touchmove', id, x, y), nha: (id, mat) => ev('touchend', id, undefined, undefined, mat), huy: (id) => ev('touchcancel', id), chay: (n = 1) => { let v = 0; for (let i = 0; i < n; i++) v |= t.poll(); return v; }, nut: (k) => t.pos[k], num: () => t.knob.style.transform };
}
const LR = B.L | B.R;

for (const rot of [0, 1]) {
  const h = rot ? 'dựng đứng: ' : 'nằm ngang: ', ca = (ten, f) => { const m = may(rot), [x, y] = m.t.home; f(m, x, y, (n, a, b) => eq(h + ten + ', ' + n, a, b)); };
  ca('dùng cần bình thường', (m, x, y, k) => { m.cham(1, x, y); k('mới chạm', m.chay(), 0); m.keo(1, x - 45, y); k('trái', m.chay(), B.L); m.keo(1, x + 45, y); k('phải', m.chay(), B.R); m.keo(1, x, y - 50); k('nhảy', m.chay(), B.U); m.keo(1, x, y + 45); k('ngồi', m.chay(), B.D); m.nha(1); k('nhả', m.chay(), 0); k('hết sáng', m.t.stick.classList.contains('act'), false); });
  ca('máy quên báo nhấc ngón', (m, x, y, k) => { m.cham(1, x, y); m.keo(1, x - 45, y); m.nha(1, 'quen'); m.cham(2, ...m.nut('S2')); k('chạm nút khác là hết đi lùi', m.chay() & LR, 0); m.nha(2); m.chay(20); m.cham(3, x, y); m.keo(3, x + 45, y); k('ngón mới điều khiển được', m.chay(), B.R); m.nha(3); k('nhả là đứng', m.chay(), 0); });
  ca('máy vẫn tính ngón đã nhấc', (m, x, y, k) => { m.cham(1, x, y); m.keo(1, x - 45, y); m.nha(1, 'ma'); m.cham(3, x, y); k('ngón mới giành cần', m.chay() & LR, 0); m.keo(3, x + 45, y); k('đi phải', m.chay(), B.R); m.nha(3); k('nhả là đứng', m.chay(), 0); });
  ca('lòng bàn tay tì mép', (m, x, y, k) => { m.cham(1, 6, 360); k('tì mép không tự đi', m.chay(), 0); m.cham(2, x, y); m.keo(2, x + 45, y); k('ngón cái vẫn dùng được cần', m.chay(), B.R); m.keo(1, 8, 358); k('mép rung nhẹ không cướp cần', m.chay(), B.R); m.nha(2); k('nhả ngón cái là đứng', m.chay(), 0); });
  ca('vừa đi vừa đánh', (m, x, y, k) => { m.cham(1, x, y); m.keo(1, x + 45, y); m.t.show(1, 2, 0); k('chạm thêm không kéo cần về giữa', m.num() !== 'translate(0px,0px)', true); m.cham(2, ...m.nut('W')); k('đi và W', m.chay(), B.R | B.W); m.nha(2); k('còn đi', m.chay(3), B.R); });
  ca('thanh công cụ của trình duyệt ẩn hiện', (m, x, y, k) => { m.cham(1, x, y); m.keo(1, x - 40, y); m.app.w = 720; m.t.layout(); k('còn lùi', m.chay(), B.L); m.keo(1, x + 12, y); k('khung dời 50 điểm vẫn lùi', m.chay(), B.L); m.keo(1, x + 90, y); k('đẩy sang phải thì sang phải', m.chay(), B.R); });
  ca('chiêu', (m, x, y, k) => { const [a, b] = m.nut('S1'); m.cham(1, a, b); m.nha(1); k('chạm ra bản W', m.chay(3), B.S1W); m.cham(1, a, b); m.keo(1, a, b - 30); k('vuốt lên ra bản E', m.chay(3), B.S1E); m.nha(1); k('không ra thêm lần nữa', m.chay(20), 0); m.cham(2, a, b); m.huy(2); k('máy hủy thì không ra chiêu', m.chay(20), 0); m.cham(3, a, b); k('giữ lâu vẫn ra bản W', m.chay(20), B.S1W); });
  ca('nút đánh', (m, x, y, k) => { const W = m.nut('W'); m.cham(1, ...W); m.nha(1); k('chạm rất nhanh vẫn ra W', m.chay(2) & B.W, B.W); m.chay(3); m.cham(2, ...W); m.chay(5); m.nha(2, 'quen'); m.cham(3, x, y); k('W bị quên được nhả', m.chay(), 0); m.nha(3); m.cham(4, ...W); m.chay(5); m.nha(4, 'ma'); m.cham(5, ...W); k('ngón cũ kẹt trên W: nhả một khung', m.chay(), 0); k('rồi bấm lại', m.chay(), B.W); });
  ca('dùng lại số của ngón bị quên', (m, x, y, k) => { m.cham(0, x, y); m.keo(0, x - 45, y); m.nha(0, 'quen'); m.cham(0, ...m.nut('E')); k('chỉ còn E', m.chay(), B.E); m.nha(0); k('nhả', m.chay(3), 0); });
  ca('tạm dừng rồi chơi tiếp', (m, x, y, k) => { m.cham(1, x, y); m.keo(1, x - 45, y); m.t.release(); m.t.show(0); k('dừng là thôi đi', m.chay(), 0); m.keo(1, x - 44, y); k('nút ẩn thì trượt không tính', m.chay(), 0); m.t.show(1, 2, 0); m.keo(1, x - 20, y); m.keo(1, x + 40, y); k('ngón chưa nhấc trượt tiếp là đi được', m.chay(), B.R); });
}
{ const m = may(), [x, y] = m.t.home, P = (n, a, b) => m.fire(n, { pointerId: 1, pointerType: 'mouse', clientX: a, clientY: b }); P('pointermove', x, y); eq('chuột rê qua không đi', m.chay(), 0); P('pointerdown', x, y); P('pointermove', x + 45, y); eq('chuột kéo cần', m.chay(), B.R); P('pointerup', x + 45, y); eq('chuột nhả', m.chay(), 0); }
console.log(`nút chạm: ${ok} đúng, ${bad} sai`); if (bad) process.exitCode = 1;
