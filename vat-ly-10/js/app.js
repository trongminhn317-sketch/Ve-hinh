/* Điều hướng: mỗi trang một đường dẫn dạng #ten-trang */
(() => {
const { h, $, $$, kho } = VL, T = VL.TRANG, m = $('#chinh');
const DUONG = [
  [/^trang-chu$/, 'chu', 'trang-chu'], [/^ly-thuyet(?:-([123]))?$/, 'lyThuyet', 'ly-thuyet'], [/^bai-(.+)$/, 'bai', 'ly-thuyet'], [/^cong-thuc$/, 'congThuc', 'ly-thuyet'],
  [/^dang(?:-(.+))?$/, 'dang', 'dang'], [/^mo-phong(?:-(.+))?$/, 'moPhong', 'mo-phong'], [/^de-cuong(?:-(tn|ds|tln|tl))?$/, 'deCuong', 'de-cuong'],
  [/^de$/, 'de', 'de'], [/^de-(\d\d|tron)(?:-(thi|kq))?(?:-(\d+))?$/, 'motDe', 'de'], [/^on-lai(?:-(sai|danh-dau|ke-hoach))?$/, 'onLai', 'on-lai'], [/^the-nho(?:-([123]))?$/, 'theNho', 'on-lai'],
  [/^cong-cu(?:-(.+))?$/, 'congCu', 'cong-cu'], [/^cau-(.+)$/, 'cau', ''], [/^tim$/, 'tim', '']
];
try { history.scrollRestoration = 'manual'; } catch { /* bỏ qua */ }
const cho = new Map(); let khoa = 0, dem = 0, dau = true, tenCu = '';
const trangThai = () => { try { return history.state?.vl; } catch { return null; } };
const ghiCho = k => { try { history.replaceState({ ...history.state, vl: k }, ''); } catch { /* bỏ qua */ } };

const di = VL.di = () => {
  let s = ''; try { s = decodeURIComponent(location.hash.slice(1)); } catch { /* đường dẫn hỏng */ }
  s ||= 'trang-chu';
  cho.set(khoa, scrollY);
  const cu = trangThai(); khoa = cu ?? ++dem; if (cu == null) ghiCho(khoa); dem = Math.max(dem, khoa);
  /* đang ở đúng chương rồi thì chỉ cuộn tới bài */
  const bai = s.match(/^bai-(.+)$/), coSan = bai && document.getElementById('b-' + bai[1]);
  VL.toiCho = null;
  let ten = null, muc = '';
  if (coSan) { ten = VL.BAI[bai[1]].ten; muc = 'ly-thuyet'; VL.toiCho = () => coSan; }
  else {
    for (const f of VL.don) { try { f(); } catch (e) { console.error(e); } }
    VL.don.clear(); m.replaceChildren(); m.className = s === 'trang-chu' ? 'bia-trang' : 'khung';
    for (const [re, ham, nav] of DUONG) { const x = s.match(re); if (x) { ten = T[ham](m, ...x.slice(1)); muc = nav; break; } }
    if (ten == null) { m.replaceChildren(VL.dauTrang('Không có trang này', 'Đường dẫn bị sai hoặc trang đã đổi tên.'), h('a.nut.chinh', { href: '#trang-chu' }, 'Về trang chủ')); ten = 'Không có trang này'; }
  }
  document.title = s === 'trang-chu' ? 'Ôn Vật lí 10' : `${ten} | Ôn Vật lí 10`;
  $$('[data-nav]').forEach(a => { if (a.dataset.nav === muc) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const y = cu != null ? cho.get(khoa) : null;
  if (VL.toiCho && y == null) VL.cuonToi(VL.toiCho());
  else if (y) { let n = 0; const cuon = () => { scrollTo(0, y); if (Math.abs(scrollY - y) > 4 && n++ < 40) setTimeout(cuon, 40); }; cuon(); } /* danh sách dài dựng dần nên chờ tới khi đủ chiều cao */
  else if (!dau || tenCu) scrollTo(0, 0);
  if (!dau && !VL.toiCho) m.focus({ preventScroll: true });
  if (!dau && !coSan && !VL.itDong && y == null) m.animate?.([{ opacity: .15, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 240, easing: 'ease-out' });
  dau = false; tenCu = s;
};
addEventListener('hashchange', di);
$('#cho-am')?.replaceWith(VL.am.nut('.nut-am-dau'));
/* bấm lại đúng trang đang mở thì lên đầu trang */
document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#trang-chu') && !e.ctrlKey && !e.metaKey) { e.preventDefault(); scrollTo({ top: 0, behavior: VL.itDong ? 'auto' : 'smooth' }); } });
/* tiến độ từ máy khác về tới: vẽ lại các trang tổng hợp; trang khác thì chỉ vẽ lại khi người học chưa chạm vào gì */
let daCham = false;
for (const x of ['pointerdown', 'keydown']) addEventListener(x, () => { daCham = true; }, { capture: true, once: true });
kho.cbs.add(() => { if (!dau && (!daCham || /^(trang-chu|de|dang|on-lai.*|ly-thuyet)$/.test(tenCu))) { const y = scrollY; di(); scrollTo(0, y); } });

const hot = window.claude?.hot, batDau = s => { if (s?.d) kho.d = kho.gop(s.d, kho.d); di(); };
hot?.snapshot?.(() => ({ d: kho.d }));
if (hot?.ready) hot.ready(batDau); else batDau(hot?.data);
})();
