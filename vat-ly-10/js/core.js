/* Lõi dùng chung: tạo phần tử, chữ + công thức, số kiểu Việt Nam, lưu tiến độ */
(() => {
const VL = window.VL = {};
const R = VL.R = String.raw;

/* ---------- phần tử ---------- */
VL.$ = (s, r = document) => r.querySelector(s);
VL.$$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = VL.h = (ten, at, ...con) => {
  const [the, ...lop] = ten.split('.');
  const e = document.createElement(the || 'div');
  if (lop.length) e.className = lop.join(' ');
  if (at && (at.nodeType || typeof at !== 'object' || Array.isArray(at))) { con.unshift(at); at = null; }
  for (const k in at || {}) {
    const v = at[k];
    if (v == null || (v === false && !k.startsWith('aria-'))) continue;
    if (k === 'html') e.innerHTML = v;
    else if (k === 'class') e.className += (e.className ? ' ' : '') + v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') e.style.cssText = v;
    else e.setAttribute(k, v === true && !k.startsWith('aria-') ? '' : v);
  }
  return VL.them(e, ...con);
};
VL.them = (e, ...con) => { for (const c of con.flat(9)) if (c != null && c !== false) e.append(c.nodeType ? c : String(c)); return e; };

/* ---------- số kiểu Việt Nam: 1 234,5 ---------- */
const nhom = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
/* so(x, d): làm tròn tối đa d chữ số thập phân, bỏ số 0 thừa. sx: giữ đủ d chữ số */
const soc = (x, d, giu) => {
  if (!isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '?';
  let s = Math.abs(x).toFixed(d);
  if (!giu && s.includes('.')) s = s.replace(/\.?0+$/, '');
  const [a, b] = s.split('.');
  return (x < 0 && +s !== 0 ? '−' : '') + nhom(a) + (b ? ',' + b : '');
};
VL.so = (x, d = 2) => soc(x, d, false);
VL.sx = (x, d = 1) => soc(x, d, true);
/* số cho công thức LaTeX */
const latex = s => s.replace(',', '{,}').replace(/\u00a0/g, '\\,').replace('−', '-');
VL.tx = (x, d = 3) => latex(soc(x, d, false));
VL.txx = (x, d = 1) => latex(soc(x, d, true));
/* số khoa học a·10^n cho LaTeX */
VL.te = (x, d = 2) => {
  if (!x) return '0';
  const n = Math.floor(Math.log10(Math.abs(x)));
  const a = x / 10 ** n;
  const am = VL.tx(a, d);
  return am === '1' ? `10^{${n}}` : `${am}\\cdot10^{${n}}`;
};
/* "=" nếu số viết ra là đúng, "≈" nếu đã làm tròn */
VL.eq = (x, d = 2) => { const r = +x.toFixed(d); return (Math.abs(r - x) <= 1e-9 * Math.max(1, Math.abs(x)) ? '=' : '\\approx ') + VL.tx(x, d); };
/* đọc số người dùng gõ: 7,5  7.5  1 200  1,2.10^3 */
VL.docSo = s => {
  s = String(s).trim().replace(/[\s\u00a0\u202f]/g, '').replace(/−/g, '-');
  if (!s) return NaN;
  const m = s.match(/^([-+]?[\d.,]+)[.x*·×]10\^?\(?([-+]?\d+)\)?$/i);
  if (m) return VL.docSo(m[1]) * 10 ** +m[2];
  const f = s.match(/^([-+]?[\d.,]+)\/([\d.,]+)$/);
  if (f) return VL.docSo(f[1]) / VL.docSo(f[2]);
  if (/^[-+]?\d{1,3}(\.\d{3})+$/.test(s) && !s.includes(',') && s.split('.').length > 2) s = s.replace(/\./g, '');
  return /^[-+]?(\d+([.,]\d*)?|[.,]\d+)$/.test(s) ? parseFloat(s.replace(',', '.')) : NaN;
};

/* ---------- chữ có công thức ----------
   $...$ công thức trong dòng, $$...$$ công thức riêng dòng, $$...$$(1) có đánh số
   **đậm**, *nghiêng*, dòng bắt đầu bằng "- " là gạch đầu dòng, dòng trống là đoạn mới
   trong công thức cứ viết 7,5 và 25 000 như bình thường, máy tự đổi sang LaTeX */
const MACRO = { '\\tb': '\\overline{#1}', '\\dfr': '\\dfrac{#1}{#2}' };
const nhoTex = new Map();
VL.tex = (s, rieng = false) => {
  /* vài công thức đặt cạnh nhau: tách ra để màn hình hẹp tự xuống dòng */
  if (rieng && s.includes('\\qquad')) return `<div class="nhieu">${s.split(/\s*\\qquad\s*/).map(x => VL.tex(x, true)).join('')}</div>`;
  const k = (rieng ? 'D' : 'I') + s;
  let o = nhoTex.get(k);
  if (o === undefined) {
    const t = s.replace(/\\dv\{([^}]*)\}/g, (_, a) => '\\,' + a.split(/([²³·])/).map(x => x === '²' ? '^2' : x === '³' ? '^3' : x === '·' ? '\\cdot' : x && `\\text{${x}}`).join('')).replace(/(\d),(?=\d)/g, '$1{,}').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\\,');
    /* KaTeX cảnh báo thiếu số đo cho chữ có dấu tiếng Việt trong \text, chữ vẫn hiện đúng nên bỏ qua */
    const cu = console.warn; console.warn = () => {};
    try { o = katex.renderToString(t, { displayMode: rieng, throwOnError: false, strict: false, macros: { ...MACRO } }); } finally { console.warn = cu; }
    if (nhoTex.size > 4000) nhoTex.clear();
    nhoTex.set(k, o);
  }
  return o;
};
const thoat = VL.thoat = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* 25 000 N, 65 m: số không bị gãy khỏi hàng nghìn hay khỏi đơn vị ở cuối dòng */
const LIEN_SO = /(\d) (?=(?:\d{3}(?!\d)|(?:kN|N|kg|g|km|m|cm|mm|dm|s|h|J|W|Pa|lít|tấn|độ|lần|giây|phút)(?![\p{L}\d])))/gu;
const trongDong = s => thoat(s).replace(LIEN_SO, '$1\u00a0')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<i>$2</i>');
/* ước lượng độ dài công thức khi hiện ra: ngắn thì không cho gãy dòng giữa chừng */
const dai = a => (a.match(/[=+<>-]|\\(cdot|approx|to|Rightarrow|le|ge)\b/g) || []).length + a.replace(/\\d?t?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, x, y) => x.length > y.length ? x : y).replace(/\\(text|dv|sqrt|tb|vec|overline)\b/g, '').replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}\\^_\s]/g, '').length;
const nhoMd = new Map();
const dung = (s, khoi) => {
  const kho = [];
  const giu = x => `\u0001${kho.push(x) - 1}\u0001`;
  s = s.replace(/\$\$([\s\S]+?)\$\$(?:\((\w+)\))?/g, (_, a, n) =>
    '\n\n' + giu(`<div class="pt"><div class="cuon">${VL.tex(a.trim(), true)}</div>${n ? `<span class="so">(${n})</span>` : ''}</div>`) + '\n\n');
  /* dấu câu đi liền công thức để không bị rớt một mình xuống dòng dưới */
  s = s.replace(/\$([^$]+?)\$([.,;:!?)]*)/g, (_, a, c) => giu(dai(a) < 17 ? `<span class="lien">${VL.tex(a)}${c}</span>` : VL.tex(c ? `${a}\\text{${c}}` : a)));
  const tra = t => t.replace(/\u0001(\d+)\u0001/g, (_, i) => kho[i]);
  if (!khoi) return tra(trongDong(s.trim()));
  return s.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
    if (/^\u0001\d+\u0001$/.test(b) && kho[b.replace(/\u0001/g, '')].startsWith('<div')) return tra(b);
    const dong = b.split('\n').map(x => x.trim());
    let ra = '', ul = [];
    const xa = () => { if (ul.length) { ra += '<ul>' + ul.map(x => `<li>${tra(trongDong(x))}</li>`).join('') + '</ul>'; ul = []; } };
    let p = [];
    const xap = () => { if (p.length) { ra += '<p>' + p.map(x => tra(trongDong(x))).join('<br>') + '</p>'; p = []; } };
    for (const d of dong) {
      if (d.startsWith('- ')) { xap(); ul.push(d.slice(2)); } else { xa(); p.push(d); }
    }
    xap(); xa();
    return ra;
  }).join('');
};
VL.md = s => { if (s == null) return ''; let o = nhoMd.get(s); if (o === undefined) nhoMd.set(s, o = dung(String(s), true)); return o; };
VL.mdi = s => { if (s == null) return ''; const k = 'i' + s; let o = nhoMd.get(k); if (o === undefined) nhoMd.set(k, o = dung(String(s), false)); return o; };

/* ---------- màu đã tính cho canvas ---------- */
const TEN_MAU = ['nen', 'giay', 'giay2', 'ke', 'ke2', 'vien', 'muc', 'nhat', 'tim', 'tren', 'do', 'la', 'q-v', 'q-f', 'q-n', 'q-a', 'q-g', 'q-fa', 'q-p', 'q-ms',
  'v-go', 'v-nuoc', 'v-da', 'v-kl', 'v-dat', 'v-xe', 'v-co', 'v-troi'];
let bang = null;
let bangToi = null;
/* bảng màu theo nền đang dùng; toi = true thì lấy bảng màu nền tối, cho các cảnh lúc nào cũng tối như vũ trụ */
VL.mau = toi => {
  if (toi ? bangToi : bang) return toi ? bangToi : bang;
  const d = document.createElement('i');
  d.style.display = 'none'; if (toi) d.style.colorScheme = 'dark';
  document.body.append(d);
  const b = {};
  for (const t of TEN_MAU) { d.style.color = `var(--${t})`; b[t] = getComputedStyle(d).color; }
  d.remove();
  const q = b.nen.match(/[\d.]+/g).slice(0, 3).map(Number); b.toi_ = q[0] * .3 + q[1] * .59 + q[2] * .11 < (Math.max(...q) > 1 ? 128 : .5); /* đang ở nền tối */
  return toi ? bangToi = b : bang = b;
};
VL.nghe = new Set();
const doiMau = () => { bang = bangToi = null; for (const f of VL.nghe) f(); };
new MutationObserver(doiMau).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', doiMau);

/* ---------- biểu tượng ---------- */
const HINH = {
  nha: '<path d="M4 11l8-7 8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.500a.5.5 0 0 1-.5-.5z"/>',
  sach: '<path d="M12 6.500C10 5 7.500 4.500 4 4.500v14c3.500 0 6 .5 8 2 2-1.500 4.500-2 8-2v-14c-3.500 0-6 .5-8 2zM12 6.500v14"/>',
  thinghiem: '<path d="M9 3.500h6M10 3.500V10l-5.200 8.300A1.500 1.500 0 0 0 6 20.600h12a1.500 1.500 0 0 0 1.200-2.300L14 10V3.500M7.500 15h9"/>',
  de: '<path d="M6 3.500h9l4 4v13H6zM15 3.500v4h4M9 12h7M9 16h5"/>',
  on: '<path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.700 5.600L4 15.500M4 20v-4.500h4.500"/>',
  sao: '<path d="M12 3.800l2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/>',
  loa: '<path d="M4 9.500v5h3.500L12.500 19V5L7.500 9.500zM16 9a4.200 4.200 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',
  loatat: '<path d="M4 9.500v5h3.500L12.500 19V5L7.500 9.500zM16.500 9.500l5 5M21.500 9.500l-5 5"/>',
  chay: '<path d="M7.500 4.500v15l12-7.500z" fill="currentColor"/>',
  dung: '<path d="M7 5v14M17 5v14" stroke-width="4"/>',
  lai: '<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400L4.500 9M4.500 4.500V9H9"/>',
  lui: '<path d="M14.500 5.500L8 12l6.500 6.500"/>',
  toi: '<path d="M9.500 5.500L16 12l-6.500 6.500"/>',
  bong: '<path d="M9.500 18h5M10.500 21h3M12 3a6.500 6.500 0 0 0-4 11.600c.8.700 1.300 1.500 1.500 2.400h5c.2-.9.7-1.700 1.500-2.400A6.500 6.500 0 0 0 12 3z"/>',
  dongho: '<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 2M9.500 2.500h5"/>',
  anh: '<path d="M4 8h3.500L9 5.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.500"/>'
};
VL.ic = (t, co) => { const e = document.createElement('span'); e.innerHTML = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"${co ? ` style="width:${co}px;height:${co}px"` : ''}>${HINH[t]}</svg>`; return e.firstChild; };

/* ---------- kho lưu tiến độ ----------
   a: câu trả lời {v giá trị, k điểm 0..1, k1 điểm lần đầu, n số lần, t lúc}
   s: câu đánh dấu, e: các lần thi thử, f: hộp flashcard, n: nháp tự luận, x: cài đặt nhỏ
   Luôn lưu trong máy; mở trong Claude thì chép thêm vào kho riêng của người dùng để đồng bộ giữa các máy.
   Mọi mục đều mang giờ sửa t. Hai bản khác nhau thì gộp từng mục, mục sửa sau được giữ. Muốn bỏ một mục
   thì ghi giá trị null chứ không xoá, để bản cũ ở máy khác không làm nó sống lại. */
const KHOA = 'vl10-v1', NGAN = ['a', 's', 'f', 'n', 'x'];
const rong = () => ({ a: {}, s: {}, e: [], f: {}, n: {}, x: {} });
const kho = VL.kho = { d: rong(), cbs: new Set(), khiNoi: new Set(), trangThai: 'may' };
try { const c = JSON.parse(localStorage.getItem(KHOA)); if (c) kho.d = { ...rong(), ...c }; } catch { /* trình duyệt chặn lưu */ }
const luuMay = () => { try { localStorage.setItem(KHOA, JSON.stringify(kho.d)); } catch { /* bỏ qua */ } };
const maThi = e => e.id + '.' + e.t, sua = e => e.s || e.t; /* bài thi được chấm thêm phần tự luận thì có giờ sửa s */
/* gộp hai bản; bằng giờ nhau thì giữ bản x (bản trong máy này) */
const gop = (x, y) => {
  const z = rong(), moc = Math.max(x.x?.xoa?.v || 0, y.x?.xoa?.v || 0); /* lần bấm "Xoá toàn bộ" gần nhất */
  for (const k of NGAN) for (const o of [x[k], y[k]]) for (const i in o || {}) {
    const m = o[i];
    if ((m?.t || 0) > moc || i === 'xoa' || (!moc && m)) if (!z[k][i] || (m.t || 0) > (z[k][i].t || 0)) z[k][i] = m;
  }
  const thi = new Map();
  for (const e of [...(x.e || []), ...(y.e || [])]) if (e.t > moc) { const c = thi.get(maThi(e)); if (!c || sua(e) > sua(c)) thi.set(maThi(e), e); }
  z.e = [...thi.values()].sort((p, q) => p.t - q.t).slice(-200);
  return z;
};
/* bản x có gì mới hơn bản y không */
const moiHon = (x, y) => NGAN.some(k => Object.entries(x[k]).some(([i, m]) => (m.t || 0) > (y[k]?.[i]?.t ?? -1))) || x.e.some(e => { const c = (y.e || []).find(o => maThi(o) === maThi(e)); return !c || sua(e) > sua(c); });
/* bản gọn để gửi đi: một tài liệu chỉ chứa được 256 KiB */
const banGon = () => {
  const d = JSON.parse(JSON.stringify(kho.d)), nang = () => new TextEncoder().encode(JSON.stringify(d)).length > 230e3;
  for (const e of d.e) { if (!nang()) return d; delete e.tra; }
  for (const i in d.n) { if (!nang()) return d; d.n[i].v = String(d.n[i].v ?? '').slice(0, 1200); }
  return d;
};
let hen = 0, henXa = 0, xa = null, dangGhi = false, conGhi = false, soLai = 0;
const noi = t => { if (kho.trangThai !== t) { kho.trangThai = t; for (const f of kho.khiNoi) f(); } };
const ghiXa = async () => {
  clearTimeout(henXa); henXa = 0;
  if (!xa) return;
  if (dangGhi) { conGhi = true; return; }
  dangGhi = true;
  try { await xa.set(banGon()); soLai = 0; noi('dongbo'); }
  catch (e) {
    if (['unavailable', 'resource_exhausted'].includes(e?.code)) { if (soLai++ < 2) henXa = setTimeout(ghiXa, 15e3 + Math.random() * 15e3); } /* trục trặc tạm thời: thử lại sau */
    else { xa = null; noi('may'); }
  }
  dangGhi = false;
  if (conGhi) { conGhi = false; ghiXa(); }
};
const henGhi = ms => { clearTimeout(henXa); henXa = setTimeout(ghiXa, ms); };
kho.luu = () => {
  clearTimeout(hen); hen = setTimeout(luuMay, 200);
  soLai = 0; henGhi(2500);
};
kho.traLoi = (id, v, k) => {
  const c = kho.d.a[id];
  kho.d.a[id] = { v, k, k1: c ? c.k1 ?? c.k : k, n: (c?.n || 0) + 1, t: Date.now() };
  kho.luu();
};
kho.danhDau = id => { const c = kho.d.s[id]; kho.d.s[id] = { b: c?.b ? 0 : 1, t: Date.now() }; kho.luu(); return !!kho.d.s[id].b; };
kho.gop = gop;
kho.coSao = id => !!kho.d.s[id]?.b;
kho.dat = (k, v) => { kho.d.x[k] = { v, t: Date.now() }; kho.luu(); };
kho.lay = (k, md) => kho.d.x[k]?.v ?? md;
kho.xoaHet = () => { const t = Date.now(); kho.d = rong(); kho.d.x.xoa = { v: t, t }; kho.luu(); };
addEventListener('pagehide', luuMay);
/* chuyển sang ứng dụng khác thì gửi luôn, khỏi chờ */
document.addEventListener('visibilitychange', () => { if (document.hidden) { luuMay(); if (henXa) ghiXa(); } });
/* nối kho riêng khi trang chạy trong Claude; không có thì thôi */
(async () => {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const uid = await user?.id();
    if (!db || !uid) return;
    const doc = db.doc(`data/users/${uid}/tien-do`);
    doc.onSnapshot(s => {
      if (s.metadata?.hasPendingWrites) return; /* bản do chính trang này vừa ghi */
      const kia = { ...rong(), ...(s.exists ? JSON.parse(JSON.stringify(s.data())) : {}) };
      if (moiHon(kia, kho.d)) { kho.d = gop(kho.d, kia); luuMay(); for (const f of kho.cbs) f(); }
      if (s.metadata?.fromCache) return; /* chưa chắc là bản mới nhất nên chưa được ghi đè */
      xa = doc; noi('dongbo');
      if (moiHon(kho.d, kia)) henGhi(1500);
    }, () => { xa = null; noi('may'); });
  } catch { /* không có kho riêng thì lưu trong máy */ }
})();
/* Claude trả lời ngay trong trang (chấm tự luận, giải thích thêm); ngoài Claude thì ẩn */
VL.hoi = null;
VL.hoiSan = (async () => { try { VL.hoi = window.claude?.use ? await claude.use('sample') : null; } catch { VL.hoi = null; } return VL.hoi; })();

/* ---------- linh tinh ---------- */
VL.kep = (x, a, b) => Math.min(b, Math.max(a, x));
VL.rad = d => d * Math.PI / 180;
VL.do_ = r => r * 180 / Math.PI;
VL.ngau = (a, b) => a + Math.random() * (b - a);
VL.chonNgau = a => a[Math.floor(Math.random() * a.length)];
/* nhiễu chuẩn (Box–Muller) cho các phép đo có sai số */
VL.gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
VL.itDong = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* cuộn tới một phần tử: gần thì cuộn êm, xa thì nhảy thẳng cho khỏi chờ */
VL.cuonToi = e => { if (!e) return; const xa = Math.abs(e.getBoundingClientRect().top) > innerHeight * 2.5; e.scrollIntoView({ behavior: xa || VL.itDong ? 'auto' : 'smooth', block: 'start' }); e.focus({ preventScroll: true }); };
})();
