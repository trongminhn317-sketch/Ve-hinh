/* Thẻ nhớ và công cụ: máy giải, đổi đơn vị, biến đổi đều biết 3 tìm 2 */
(() => {
const { h, mdi, md, so, tx, eq, ic, kho, dauTrang, lui } = VL;
const T = VL.TRANG;

/* ---------- thẻ nhớ: quên thì gặp lại ngay, nhớ thì lần sau cách xa hơn ---------- */
const CACH = [0, 1, 3, 7, 14, 30]; /* số ngày chờ theo hộp */
T.theNho = (m, ch) => {
  const bo = VL.THE.filter(t => !ch || VL.DANG[t.dang].chuong === +ch), nay = Date.now();
  let hang = bo.filter(t => !kho.d.f[t.id] || kho.d.f[t.id].den <= nay), i = 0, lat = false, dung = 0;
  hang.sort((a, b) => (kho.d.f[a.id]?.h ?? 1) - (kho.d.f[b.id]?.h ?? 1));
  const the = h('button.the', { type: 'button', 'data-im': '', onclick: () => lat_(!lat) }), nut = h('div.hang.giua'), con = h('p.nhat', { style: 'text-align:center', 'aria-live': 'polite' });
  /* lật thẻ và đổi thẻ có chuyển động riêng */
  const dien = lop => { the.classList.remove('lat', 'den'); void the.offsetWidth; the.classList.add(lop); }, lat_ = v => { lat = v; VL.am?.keu('lat'); ve(); dien('lat'); };
  const cham = nho => {
    const t = hang[i], c = kho.d.f[t.id], hop = nho ? Math.min(5, (c?.h || 0) + 1) : 0;
    kho.d.f[t.id] = { h: hop, den: nho ? Date.now() + CACH[hop] * 864e5 : Date.now(), t: Date.now() }; kho.luu();
    if (nho) dung++; else hang.push(t); /* chưa nhớ thì quay lại cuối lượt này */
    i++; lat = false; ve(); VL.am?.keu(hang[i] ? nho ? 'dung' : 'giay' : 'hoan', { to: hang[i] && nho ? .6 : 1 }); if (hang[i]) dien('den'); else VL.tungGiay(con, 60); the.focus({ preventScroll: true });
  };
  const ve = () => {
    const t = hang[i];
    if (!t) {
      the.hidden = true; const nhoCa = bo.filter(x => (kho.d.f[x.id]?.h || 0) >= 3).length;
      con.textContent = `${dung ? `Xong ${dung} thẻ. ` : 'Hôm nay không còn thẻ nào tới hạn. '}Đã nhớ lâu ${nhoCa}/${bo.length} thẻ.`;
      nut.replaceChildren(h('button.nut', { type: 'button', onclick: () => { hang = [...bo].sort(() => Math.random() - .5); i = dung = 0; the.hidden = false; ve(); } }, `Ôn lại cả ${bo.length} thẻ`), h('a.nut', { href: '#cong-thuc' }, 'Bảng công thức')); return;
    }
    the.replaceChildren(h('span.mat', lat ? 'Mặt sau' : VL.DANG[t.dang].ten), h('span.noi-dung', { html: md(lat ? t.d : t.h) }));
    the.setAttribute('aria-label', lat ? 'Mặt sau, bấm để lật lại' : 'Mặt trước, bấm để xem đáp án');
    con.textContent = `Còn ${hang.length - i} thẻ`;
    nut.replaceChildren(...(lat ? [h('button.nut', { type: 'button', 'data-im': '', onclick: () => cham(false) }, 'Chưa nhớ'), h('button.nut.chinh', { type: 'button', 'data-im': '', onclick: () => cham(true) }, 'Nhớ rồi')] : [h('button.nut.chinh', { type: 'button', 'data-im': '', onclick: () => lat_(true) }, 'Lật thẻ')]));
  };
  const phim = e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !hang[i]) return; if (lat && (e.key === 'ArrowRight' || e.key === '2')) cham(true); else if (lat && (e.key === 'ArrowLeft' || e.key === '1')) cham(false); };
  addEventListener('keydown', phim); VL.don.add(() => removeEventListener('keydown', phim));
  VL.them(m, dauTrang('Thẻ nhớ', 'Nghĩ câu trả lời trước rồi mới lật. Thẻ nhớ rồi sẽ quay lại sau 1, 3, 7, 14, 30 ngày; thẻ chưa nhớ quay lại ngay trong lượt này.', h('div.hang', h('nav.phan.cuon', { 'aria-label': 'Chọn chương' }, [['', 'Cả ba chương'], ...VL.LY.map(c => [String(c.so), `Chương ${c.so}`])].map(([k, t]) => h('a', { href: '#the-nho' + (k ? '-' + k : ''), 'aria-current': (ch || '') === k ? 'page' : null }, t))))),
    h('div.the-hoc', con, the, nut, h('p.nhat.phim', 'Bàn phím: phím cách để lật, mũi tên phải là nhớ rồi, mũi tên trái là chưa nhớ.')));
  ve();
  return 'Thẻ nhớ';
};

/* ---------- công cụ ---------- */
T.congCu = (m, mau) => {
  if (mau && !VL.MAU[mau]) return null;
  VL.them(m, dauTrang('Công cụ', 'Máy giải viết lời giải từng bước theo số bạn nhập. Dùng để kiểm tra bài mình tự làm.'),
    h('section.muc', { style: 'padding-top:0' }, h('header', h('h2', 'Máy giải')), VL.mayGiai(Object.keys(VL.MAU), mau || 'nem-xien')),
    h('section.muc', h('div.congcu', bienDoi(), donVi())),
    h('section.muc', h('ul.ds', [['#cong-thuc', 'Bảng công thức'], ['#the-nho', 'Thẻ nhớ công thức'], ['#mo-phong', 'Tất cả mô phỏng']].map(([u, t]) => h('li', h('a', { href: u, style: 'grid-template-columns:1fr' }, t))))));
  return 'Công cụ';
};
const chuSo = v => so(v, 4).replace(/\u00a0/g, ' ');

/* biến đổi đều: nhập ba đại lượng bất kì, tìm hai đại lượng còn lại */
const bienDoi = () => {
  const DL = [['v0', 'v_0', 'm/s', 'Vận tốc đầu'], ['v', 'v', 'm/s', 'Vận tốc cuối'], ['a', 'a', 'm/s²', 'Gia tốc'], ['t', 't', 's', 'Thời gian'], ['s', 's', 'm', 'Quãng đường']];
  const o = {}, ra = h('div', { 'aria-live': 'polite' });
  const tinh = () => {
    const p = {}; for (const [k] of DL) { const x = VL.docSo(o[k].value); if (isFinite(x)) p[k] = x; o[k].classList.toggle('sai', !!o[k].value.trim() && !isFinite(x)); }
    const n = Object.keys(p).length;
    if (n !== 3) { ra.replaceChildren(h('p.nhat', n < 3 ? `Nhập thêm ${3 - n} đại lượng.` : 'Chỉ nhập đúng 3 đại lượng, để trống 2 ô cần tìm.')); return; }
    const g = giai(p); ra.replaceChildren(g.loi ? h('div.phan-hoi', h('div.hong', { html: mdi(g.loi) })) : VL.veGiai({ loai: 'tln', giai: g }));
  };
  const giai = q => {
    let { v0, v, a, t, s } = q; const b = [], co = k => q[k] !== undefined, E = x => tx(x, 4), them = (ten, ct, thay, x, dv, ghi = '') => b.push([ten, `$$${ct}=${thay}${eq(x, 3)}\\dv{${dv}}$$(${b.length + 1})${ghi}`]);
    if (co('t') && t <= 0) return { loi: 'Thời gian phải lớn hơn 0.' };
    if (!co('v') && !co('s')) { v = v0 + a * t; s = v0 * t + a * t * t / 2; them('Tính vận tốc cuối', 'v=v_0+at', `${E(v0)}+(${E(a)})\\cdot${E(t)}`, v, 'm/s'); them('Tính quãng đường', 's=v_0t+\\tfrac12at^2', `${E(v0)}\\cdot${E(t)}+\\tfrac12\\cdot(${E(a)})\\cdot${E(t)}^2`, s, 'm'); }
    else if (!co('a') && !co('s')) { a = (v - v0) / t; s = (v0 + v) / 2 * t; them('Tính gia tốc', 'a=\\dfrac{v-v_0}{t}', `\\dfrac{${E(v)}-${E(v0)}}{${E(t)}}`, a, 'm/s²'); them('Tính quãng đường', 's=\\dfrac{v_0+v}{2}\\,t', `\\dfrac{${E(v0)}+${E(v)}}{2}\\cdot${E(t)}`, s, 'm'); }
    else if (!co('a') && !co('v')) { a = 2 * (s - v0 * t) / t ** 2; v = v0 + a * t; them('Tính gia tốc', 'a=\\dfrac{2(s-v_0t)}{t^2}', `\\dfrac{2(${E(s)}-${E(v0)}\\cdot${E(t)})}{${E(t)}^2}`, a, 'm/s²'); them('Tính vận tốc cuối', 'v=v_0+at', `${E(v0)}+(${E(a)})\\cdot${E(t)}`, v, 'm/s'); }
    else if (!co('v0') && !co('s')) { v0 = v - a * t; s = v0 * t + a * t * t / 2; them('Tính vận tốc đầu', 'v_0=v-at', `${E(v)}-(${E(a)})\\cdot${E(t)}`, v0, 'm/s'); them('Tính quãng đường', 's=v_0t+\\tfrac12at^2', `${E(v0)}\\cdot${E(t)}+\\tfrac12\\cdot(${E(a)})\\cdot${E(t)}^2`, s, 'm'); }
    else if (!co('v0') && !co('v')) { v0 = s / t - a * t / 2; v = v0 + a * t; them('Tính vận tốc đầu', 'v_0=\\dfrac st-\\dfrac{at}{2}', `\\dfrac{${E(s)}}{${E(t)}}-\\dfrac{(${E(a)})\\cdot${E(t)}}{2}`, v0, 'm/s'); them('Tính vận tốc cuối', 'v=v_0+at', `${E(v0)}+(${E(a)})\\cdot${E(t)}`, v, 'm/s'); }
    else if (!co('v0') && !co('a')) { v0 = 2 * s / t - v; a = (v - v0) / t; them('Tính vận tốc đầu', 'v_0=\\dfrac{2s}{t}-v', `\\dfrac{2\\cdot${E(s)}}{${E(t)}}-${E(v)}`, v0, 'm/s'); them('Tính gia tốc', 'a=\\dfrac{v-v_0}{t}', `\\dfrac{${E(v)}-(${E(v0)})}{${E(t)}}`, a, 'm/s²'); }
    else if (!co('t') && !co('a')) { if (!s || v + v0 === 0) return { loi: 'Quãng đường và tổng hai vận tốc phải khác 0.' }; a = (v * v - v0 * v0) / 2 / s; t = 2 * s / (v + v0); if (t <= 0) return { loi: 'Bộ số này cho thời gian âm. Kiểm tra dấu của quãng đường và vận tốc.' }; them('Tính gia tốc', 'a=\\dfrac{v^2-v_0^2}{2s}', `\\dfrac{${E(v)}^2-${E(v0)}^2}{2\\cdot${E(s)}}`, a, 'm/s²'); them('Tính thời gian', 't=\\dfrac{2s}{v_0+v}', `\\dfrac{2\\cdot${E(s)}}{${E(v0)}+${E(v)}}`, t, 's'); }
    else if (!co('t') && !co('s')) { if (!a) return { loi: 'Gia tốc bằng 0 thì vận tốc không đổi, không tính được thời gian.' }; t = (v - v0) / a; if (t <= 0) return { loi: `Từ $${E(v0)}$ tới $${E(v)}\\dv{m/s}$ với $a=${E(a)}\\dv{m/s²}$ sẽ cần thời gian âm. Chậm dần thì $a$ phải âm.` }; s = (v * v - v0 * v0) / 2 / a; them('Tính thời gian', 't=\\dfrac{v-v_0}{a}', `\\dfrac{${E(v)}-${E(v0)}}{${E(a)}}`, t, 's'); them('Tính quãng đường', 's=\\dfrac{v^2-v_0^2}{2a}', `\\dfrac{${E(v)}^2-${E(v0)}^2}{2\\cdot(${E(a)})}`, s, 'm'); }
    else { /* biết a, s và một vận tốc */
      if (co('v0')) { const D = v0 * v0 + 2 * a * s; if (D < 0) return { loi: `$v^2=v_0^2+2as=${E(D)}<0$: xe dừng lại trước khi đi hết $${E(s)}\\dv{m}$.` }; v = Math.sqrt(D); if (!a) { if (!v0) return { loi: 'Vật đứng yên, không đi được quãng đường này.' }; t = s / v0; } else t = (v - v0) / a; if (t <= 0) return { loi: 'Bộ số này cho thời gian không dương. Kiểm tra dấu của gia tốc và quãng đường.' }; them('Tính vận tốc cuối', 'v=\\sqrt{v_0^2+2as}', `\\sqrt{${E(v0)}^2+2\\cdot(${E(a)})\\cdot${E(s)}}`, v, 'm/s'); them('Tính thời gian', a ? 't=\\dfrac{v-v_0}{a}' : 't=\\dfrac{s}{v_0}', a ? `\\dfrac{${E(v)}-${E(v0)}}{${E(a)}}` : `\\dfrac{${E(s)}}{${E(v0)}}`, t, 's'); }
      else { const D = v * v - 2 * a * s; if (D < 0) return { loi: `$v_0^2=v^2-2as=${E(D)}<0$: không có vận tốc đầu nào cho kết quả này.` }; v0 = Math.sqrt(D); if (!a) { if (!v) return { loi: 'Vật đứng yên, không đi được quãng đường này.' }; t = s / v; } else t = (v - v0) / a; if (t <= 0) return { loi: 'Bộ số này cho thời gian không dương. Kiểm tra dấu của gia tốc và quãng đường.' }; them('Tính vận tốc đầu', 'v_0=\\sqrt{v^2-2as}', `\\sqrt{${E(v)}^2-2\\cdot(${E(a)})\\cdot${E(s)}}`, v0, 'm/s'); them('Tính thời gian', a ? 't=\\dfrac{v-v_0}{a}' : 't=\\dfrac{s}{v}', a ? `\\dfrac{${E(v)}-${E(v0)}}{${E(a)}}` : `\\dfrac{${E(s)}}{${E(v)}}`, t, 's'); }
    }
    const R = { v0, v, a, t, s }, tim = DL.filter(([k]) => !co(k));
    const ch = (v0 + v) / 2 * t;
    return { biet: DL.filter(([k]) => co(k)).map(([k, n, dv]) => `$${n}=${E(q[k])}\\dv{${dv}}$`), tim: tim.map(x => `$${x[1]}$`).join(' và '), buoc: b, thu: `$\\dfrac{v_0+v}{2}\\,t=\\dfrac{${E(v0)}+(${E(v)})}{2}\\cdot${E(t)}${eq(ch, 2)}\\dv{m}$, ${Math.abs(ch - s) < 1e-6 * Math.max(1, Math.abs(s)) ? `đúng bằng $s$` : `khớp $s=${E(s)}\\dv{m}$`}.${v * v0 < 0 ? ' Vận tốc đổi dấu: vật dừng rồi quay lại, nên đây là độ dịch chuyển, không phải quãng đường.' : ''}`, dap: tim.map(([k, n, dv]) => `$${n}${eq(R[k], 3)}\\dv{${dv}}$`).join('; ') };
  };
  const e = h('div.cc', h('h2', 'Biến đổi đều: biết 3, tìm 2'), h('p.nhat', 'Điền đúng ba ô. Chậm dần thì gia tốc ghi dấu trừ.'), h('div.luoi-nhap', DL.map(([k, n, dv, ten]) => h('label', h('span', { html: `${ten} ${mdi(`$${n}$ (${dv})`)}` }), o[k] = h('input.nhap', { type: 'text', inputmode: 'text', autocomplete: 'off', oninput: tinh })))), ra);
  o.v0.value = '0'; o.a.value = '2'; o.t.value = '5'; tinh();
  return e;
};

/* đổi đơn vị */
const DV = {
  'Tốc độ': [['m/s', 1], ['km/h', 1 / 3.6], ['cm/s', .01]], 'Chiều dài': [['m', 1], ['km', 1e3], ['dm', .1], ['cm', .01], ['mm', .001], ['µm', 1e-6]], 'Khối lượng': [['kg', 1], ['g', .001], ['tấn', 1e3], ['tạ', 100]],
  'Thời gian': [['s', 1], ['phút', 60], ['giờ', 3600], ['ngày', 86400], ['ms', .001]], 'Diện tích': [['m²', 1], ['dm²', .01], ['cm²', 1e-4], ['mm²', 1e-6]], 'Thể tích': [['m³', 1], ['dm³ (lít)', .001], ['cm³ (ml)', 1e-6]],
  'Lực': [['N', 1], ['kN', 1e3], ['mN', .001]], 'Áp suất': [['Pa', 1], ['kPa', 1e3], ['atm', 101325], ['bar', 1e5]], 'Khối lượng riêng': [['kg/m³', 1], ['g/cm³', 1e3]], 'Góc': [['độ', 1], ['rad', 180 / Math.PI]]
};
const donVi = () => {
  let loai = 'Tốc độ', tu = 'km/h', x = 72; const ra = h('div.ketqua', { 'aria-live': 'polite' }), sT = h('select', { id: 'dv-tu', onchange: () => { tu = sT.value; ve(); } }), i = h('input.nhap', { type: 'text', inputmode: 'decimal', value: '72', oninput: () => { x = VL.docSo(i.value); ve(); } });
  const doc = v => { const a = Math.abs(v); if (a && (a < 1e-3 || a >= 1e7)) return `$${VL.te(v, 4)}$`; return `$${tx(v, 6)}$`; };
  const ve = () => { if (!isFinite(x)) { ra.replaceChildren(h('p', 'Gõ một con số.')); return; } const k = DV[loai].find(d => d[0] === tu)[1]; ra.replaceChildren(...DV[loai].filter(d => d[0] !== tu).map(d => h('div', { html: `${mdi(doc(x * k / d[1]))} ${d[0]}` }))); if (loai === 'Tốc độ' && tu !== 'cm/s') ra.append(h('p.nhat', { html: mdi(tu === 'km/h' ? `$${tx(x, 4)}:3,6${eq(x / 3.6, 4)}\\dv{m/s}$` : `$${tx(x, 4)}\\cdot3,6${eq(x * 3.6, 4)}\\dv{km/h}$`) })); };
  const dungTu = () => { sT.replaceChildren(...DV[loai].map(d => h('option', { value: d[0], selected: d[0] === tu }, d[0]))); };
  const sL = h('select', { onchange: () => { loai = sL.value; tu = DV[loai][Math.min(1, DV[loai].length - 1)][0]; dungTu(); ve(); } }, Object.keys(DV).map(k => h('option', k)));
  dungTu(); ve();
  return h('div.cc', h('h2', 'Đổi đơn vị'), h('div.luoi-nhap', h('label', h('span', 'Đại lượng'), sL), h('label', h('span', 'Giá trị'), i), h('label', { for: 'dv-tu' }, h('span', 'Đơn vị đang có'), sT)), ra);
};
})();
