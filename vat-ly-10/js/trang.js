/* Các trang: trang chủ, lý thuyết, dạng bài, mô phỏng, tìm câu, từng câu.
   Mỗi trang là một hàm VL.TRANG.ten(m, ...tham số trên đường dẫn): dựng vào m rồi trả về tên trang, trả về null nếu không có. */
(() => {
const { h, md, mdi, so, ic, kho, kep } = VL;
const T = VL.TRANG = {};
const CAU = Object.values(VL.CAU), MA_DE = Object.keys(VL.DE).filter(k => k !== 'dc');
VL.MA_DE = MA_DE;

/* ---------- mảnh dùng chung ---------- */
/* tiến độ của một nhóm câu */
const tt = VL.tienDo = ds => { let lam = 0, dung = 0, diem = 0; for (const c of ds) { const a = kho.d.a[c.id]; if (!a) continue; lam++; diem += a.k; if (a.k >= .999) dung++; } return { n: ds.length, lam, dung, diem }; };
const vach = VL.vach = (a, b) => h('span.vach', { 'aria-hidden': true }, h('i', { style: `width:${b ? kep(a / b * 100, 0, 100) : 0}%` }));
const dauTrang = VL.dauTrang = (ten, mo, ...them) => h('header.vaotrang', h('h1', { html: mdi(ten) }), mo ? h('p', { html: mdi(mo) }) : null, them);
const lui = VL.lui = (href, chu) => h('a.lui', { href }, ic('lui'), chu);
/* bỏ dấu và công thức để so chữ */
const boDau = VL.boDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const tron = s => boDau(s.replace(/\\(dv|text)\{([^}]*)\}/g, ' $2').replace(/\\[a-zA-Z]+/g, ' ')).replace(/(\d)[,.](?=\d)/g, '$1.').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/[^a-z0-9.%]+/g, ' ').trim();
/* một dòng dẫn tới câu hỏi */
const dongCau = VL.dongCau = c => {
  const t = VL.ttKho(c);
  return h('li', h('a.dong-cau', { href: '#cau-' + c.id }, h('small', VL.tenCau(c), t ? h('span.nhan-tt.' + t, { dung: 'đã đúng', sai: 'chưa đúng', motphan: 'đúng một phần' }[t]) : null), h('span.hai-dong', { html: mdi(c.q.split('$$')[0]) })));
};
const dsLink = VL.dsLink = (ds, dau = 8) => {
  const ul = h('ul.ds-cau', ds.slice(0, dau).map(dongCau));
  return h('div', ul, ds.length > dau ? h('button.nut.tran', { type: 'button', onclick: e => { ul.append(...ds.slice(dau).map(dongCau)); e.currentTarget.remove(); } }, `Xem thêm ${ds.length - dau} câu`) : null);
};

/* ảnh thu nhỏ của mô phỏng: vẽ khi sắp cuộn tới, vẽ lại khi đổi sáng tối */
const hangDoi = []; let dangVe = false;
const veTiep = () => { const x = hangDoi.shift(); if (!x) { dangVe = false; return; } if (x[0].isConnected) { try { VL.anhMP(...x); } catch (e) { console.error(x[1], e); } } setTimeout(veTiep, 0); };
const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); hangDoi.push([e.target, e.target.dataset.id]); if (!dangVe) { dangVe = true; setTimeout(veTiep, 0); } } }, { rootMargin: '400px' });
const anhMP = VL.oAnh = id => { const cv = h('canvas', { 'aria-hidden': true, 'data-id': id }); io.observe(cv); return cv; };
VL.nghe.add(() => VL.$$('canvas[data-id]').forEach(c => { io.unobserve(c); io.observe(c); }));
const oMP = id => { const d = VL.sims[id]; return h('a.o-mp', { href: '#mo-phong-' + id }, anhMP(id), h('div', h('b', d.ten), h('small', { html: mdi(d.mo) }))); };
/* lời mời mở mô phỏng nằm giữa bài: bấm thì mở ngay tại chỗ */
const moiMP = VL.moiMP = s => {
  const d = VL.sims[s[0]];
  const the = h('button.moi-mp', { type: 'button', onclick: () => { const k = VL.oMP(s, () => { k.e.replaceWith(the); the.focus(); }); the.replaceWith(k.e); k.gan(); } },
    anhMP(s[0]), h('span.chu-moi', h('b', d.ten), h('span', { html: mdi(s[2] || d.mo) }), h('span.nut.chinh', ic('thinghiem'), 'Mở mô phỏng')));
  return the;
};

/* ---------- sân ném ở trang chủ: kéo mũi tên, thả tay là ném ---------- */
const sanNem = () => {
  const V = 20, G = 9.8, cv = h('canvas', { tabindex: 0, role: 'img', 'aria-label': 'Sân ném: kéo đầu mũi tên để chọn góc ném, thả tay để ném. Dùng phím mũi tên lên, xuống để đổi góc, phím cách để ném.' });
  const ra = h('output'), k = new VL.Ve(cv), loi = h('p.loi-nem', { 'aria-live': 'polite' }), P = {}, [tiengCham, nay] = VL.chamCua('da'); VL.taoHat(P); k.tg = 6;
  /* bay: quả bóng đang bay; lan: đã chạm đất, còn nảy và lăn; giat: số giây từ lúc phóng; mung: số giây từ lúc ăn mừng; im: lần ném tự động lúc mở trang thì không kêu */
  let goc = 30, vet = [], bay = null, lan = null, keo = false, raf = 0, moi = true, het = false, truoc = 0, thay = true, giat = 9, mung = 99, im = false;
  const keu = (t, o) => { if (!im) VL.am?.keu(t, o); }, nhat = () => vet.reduce((a, b) => b.L > a.L ? b : a, vet[0]);
  const xoay = g => { g = kep(Math.round(g), 5, 85); moi = false; if (g === goc) return; goc = g; bay = null; VL.am?.tik((g - 5) / 80); ve(); chay(); };
  const gocO = h('input', { type: 'range', min: 5, max: 85, step: 1, value: goc, id: 'goc-nem', oninput: () => xoay(+gocO.value) });
  const nem = tuDong => {
    im = tuDong === true; bay = { ...VL.bay(V, goc, 0, G), goc, t: 0 }; lan = null; giat = 0; mung = 99; if (VL.itDong) { xong(); return; } keu('phong', { to: .85 });
    const g = VL.rad(goc), l = 44 * (k.w < 520 ? .8 : 1), x = k.X(0) + Math.cos(g) * l, y = k.Y(0) - Math.sin(g) * l; P.ban('khoi', x, y, { px: true, huong: goc, toa: 24, n: 9, v: 2.200 }); P.ban('tia', x, y, { px: true, huong: goc, toa: 16, n: 7 }); chay();
  };
  const xong = () => {
    const v = { goc: bay.goc, L: bay.L, d: bay.d, moc: 0 }, g = VL.rad(bay.goc), cu = vet.length ? nhat().L : 0; bay = null; lan = { x: v.L, vx: V * Math.cos(g), vy: -V * Math.sin(g), t: VL.itDong ? 9 : 0, n: 0 }; vet = vet.filter(x => x.goc !== v.goc); vet.push(v); if (vet.length > 9) vet.splice(vet.indexOf(vet.find(x => x !== nhat())), 1);
    keu(tiengCham); P.ban('co', v.L, 0, { n: 8 }); P.ban('dat', v.L, 0, { n: 5 });
    const n = nhat(), s = vet.find(x => x !== v && Math.abs(x.L - v.L) < .35 && Math.abs(x.goc + v.goc - 90) < 2), dinh = Math.abs(v.goc - 45) <= 1 && vet.length > 1;
    if (dinh || v === n && vet.length > 1 && v.L > cu + .05) { mung = 0; keu(dinh ? 'dat' : 'dung', { tre: .12 }); if (dinh) for (const [x, q] of [[v.L - 3, 105], [v.L + 1, 75]]) P.ban('giay', x, 1, { n: 26, huong: q, toa: 24 }); }
    loi.innerHTML = mdi(vet.length < 2 ? 'Thử một góc khác rồi so hai vệt.' : s ? `Góc ${s.goc}° và ${v.goc}° rơi cùng một chỗ, vì hai góc cộng lại bằng 90°.`
      : Math.abs(n.goc - 45) <= 1 ? `Góc ${n.goc}° đang xa nhất: ${so(n.L, 1)} m. ` : v === n ? `Kỉ lục mới: góc ${v.goc}°, xa ${so(v.L, 1)} m. Còn góc nào xa hơn không?` : `Gần hơn kỉ lục (góc ${n.goc}°) ${so(n.L - v.L, 1)} m.`);
    if (!s && vet.length > 1 && Math.abs(n.goc - 45) <= 1) loi.append(' ', h('a', { href: '#bai-nem-xien' }, 'Vì sao lại là 45°?'));
    ve();
  };
  const ve = () => {
    if (het || !cv.isConnected) return;
    k.bat(); const nho = k.w < 520, z = nho ? .8 : 1, c = k.c; k.khung(-3.4, 43.5, 0, 21.5, { le: [10, 12, nho ? 38 : 56, nho ? 24 : 18], nx: 0, ny: 0 });
    const n = nhat(), X0 = k.X(0), Y0 = Math.round(k.Y(0)), daGhi = [], sau = vet[vet.length - 1], bong_ = nho ? 6 : 9;
    k.canh('truong', { y: Y0, hat: 5, xc: .94, xt: .56 }); k.luoi({ day: Y0, xmin: 0 }); k.dat(0);
    for (const v of vet) if (v !== n) k.n(v.d, { c: 'nhat', w: 1.700, mo: .7 });
    if (n) k.n(n.d, { c: 'q-f', w: 2.600 });
    for (const v of vet) { v.moc = VL.itDong ? 1 : Math.min(1, v.moc + .08); k.coNho(k.X(v.L), Y0, v === n ? 30 : 21, v === n ? 'q-f' : 'v-kl', { moc: v.moc }); }
    for (const v of [n, ...[...vet].reverse()]) {
      if (!v) continue;
      const doi = vet.find(x => x !== v && Math.abs(x.L - v.L) < .35), chu = doi ? `${Math.min(v.goc, doi.goc)}°${nho ? ',' : ' và'} ${Math.max(v.goc, doi.goc)}°` : v.goc + '°', rong = k.rongChu(chu, 14, 700) / 2 + 3, xg = k.X(v.L); if (daGhi.some(([a, b]) => Math.abs(a - xg) < b + rong)) continue;
      daGhi.push([xg, rong]); k.chu(chu, k.X(v.L) + 4, Y0 - (v === n ? 41 : 32), { co: 14, dam: v === n ? 700 : 600 });
    }
    /* bạn học sinh đứng cạnh bệ phóng: bịt tai lúc phóng, giơ tay mừng khi lập kỉ lục */
    const vay = 14 * Math.sin(k.tg * 9); k.nguoi(X0 - (nho ? 29 : 42), Y0, nho ? 46 : 64, { nu: true, ...(mung < 3 ? { goc: [-4, [-150 + vay, -170], [150 - vay, 172], [-12, -7], [12, 7]], mat: 'vui' } : giat < .5 ? { dang: 'om', mat: 'nham' } : bay ? { goc: [-3, [-12, -6], [kep(goc + 62, 90, 150), kep(goc + 66, 94, 155)], [-7, -5], [7, 5]], mat: 'ngac' } : { dang: 'dung' }) });
    const g = VL.rad(goc), R = 9.500 * k.s, tx = X0 + Math.cos(g) * R, ty = Y0 - Math.sin(g) * R;
    if (!bay) { k.pd(X0, Y0, X0 + R * .72, Y0, { c: 'muc', w: 1.200, dut: [4, 4], mo: .6 }); k.goc(X0, Y0, nho ? 40 : 52, 0, goc, goc + '°'); }
    k.ten(X0, Y0, tx, ty, { c: 'tim', w: 3.600, mo: bay ? .35 : 1 }); k.phao(X0, Y0, goc, { s: z, giat: giat < .45 ? Math.exp(-giat * 9) * Math.cos(giat * 9) : 0, thuoc: !bay && !nho });
    if (bay) {
      const q = VL.rad(bay.goc), o = t => [V * Math.cos(q) * t, Math.max(0, V * Math.sin(q) * t - G * t * t / 2)], [x, y] = o(bay.t), X = k.X(x), Y = k.Y(y) - bong_ * .8; k.n([...bay.d.filter(p => p[0] < x), [x, y]], { c: 'q-v', w: 2.800 }); k.bong(X, Y0 + 2, bong_, Y0 - Y);
      for (let i = 1; i <= 5; i++) { const t = bay.t - i * .045; if (t > 0) { const [a, b] = o(t); k.pt(k.X(a), k.Y(b) - bong_ * .8, bong_ * (1 - i * .13), { to: 'q-v', w: 0, mo: .2 * (1 - i / 6) }); } } k.vat('da', X, Y, bong_, bay.t * 9);
    } else if (lan) {
      const [dx, dy, m] = VL.nayTiep(lan.t, lan.vx, lan.vy, nay, G); if (m > lan.n) { lan.n = m; if (m < 5) keu(tiengCham, { to: .55 / m }); } const X = k.X(lan.x + dx), Y = Y0 - dy * k.s - bong_ * .8; k.bong(X, Y0 + 2, bong_, dy * k.s); k.vat('da', X, Y, bong_, dx * k.s / bong_);
    }
    if (sau && !bay && !nho && k.X(sau.L) - X0 > 120) { const y = Y0 + 36; for (const x of [X0, k.X(sau.L)]) k.pd(x, y - 6, x, y + 6, { w: 1.600 }); k.ten(X0, y, k.X(sau.L), y, { c: 'muc', w: 1.800 }); k.tam(`L = ${so(sau.L, 1)} m`, (X0 + k.X(sau.L)) / 2, y, { co: 15 }); }
    k.moi = moi; k.dangKeo = keo ? 'dau' : null; k.tay('dau', tx, ty, () => {}); k.hat(P);
    ra.replaceChildren(`Góc ${goc}°`, h('br'), bay ? `${so(V * Math.cos(VL.rad(bay.goc)) * bay.t, 1)} m` : sau && sau.goc === goc ? `Xa ${so(sau.L, 1)} m` : `${V} m/s`);
    gocO.value = goc; gocO.style.setProperty('--pt', (goc - 5) / 80 * 100 + '%');
  };
  /* đang bay thì vẽ đủ hình; lúc nghỉ chỉ cho mây, cờ, cỏ động đậy khoảng 30 hình một giây */
  const khung = now => {
    raf = 0; if (het) return; const dong = bay || lan && lan.t < 4 || keo || P.hat_.length || mung < 3; if (!dong && now - truoc < 30) { chay(); return; }
    const dt = Math.min(.05, Math.max(0, (now - truoc) / 1000)); truoc = now; if (!VL.itDong) k.tg += dt; giat += dt; mung += dt; if (lan) lan.t += dt; P.chuyenHat(dt, k);
    if (bay) { bay.t += dt * 1.500; const v = Math.hypot(V * Math.cos(VL.rad(bay.goc)), V * Math.sin(VL.rad(bay.goc)) - G * bay.t); if (!im) VL.am?.nen('nemchu', 'gio', kep(v / 40, .12, .7), .72 + v / 48); if (bay.t >= bay.T) xong(); }
    ve(); if (dong || !VL.itDong) chay();
  };
  const chay = () => { if (!raf && !het && thay) raf = requestAnimationFrame(khung); };
  const cho = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const gan = ([x, y]) => { const t = k.tays[0]; return t && Math.hypot(x - t.x, y - t.y) < 46; };
  const ngam = ([x, y]) => xoay(VL.do_(Math.atan2(k.Y(0) - y, x - k.X(0))));
  cv.addEventListener('touchstart', e => { if (gan(cho(e.touches[0]))) e.preventDefault(); }, { passive: false });
  cv.addEventListener('pointerdown', e => { if (!gan(cho(e))) return; keo = true; moi = false; bay = null; im = false; try { cv.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ } ngam(cho(e)); ve(); chay(); });
  cv.addEventListener('pointermove', e => { if (keo) ngam(cho(e)); cv.style.cursor = keo ? 'grabbing' : gan(cho(e)) ? 'grab' : ''; });
  const tha = () => { if (keo) { keo = false; nem(); } }; cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', () => { keo = false; ve(); });
  cv.addEventListener('keydown', e => { const d = { ArrowUp: 1, ArrowDown: -1, ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { e.preventDefault(); xoay(goc + d); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); moi = false; nem(); } });
  const ro = new ResizeObserver(ve); ro.observe(cv); VL.nghe.add(ve);
  const io = new IntersectionObserver(e => { thay = e[e.length - 1].isIntersecting; if (thay) { truoc = performance.now(); if (!VL.itDong || bay) chay(); } }); io.observe(cv);
  VL.don.add(() => { het = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); VL.nghe.delete(ve); });
  setTimeout(() => { if (!het && !keo && !bay && !vet.length) nem(true); }, 700);
  return h('div.cot-nem', h('div.san-nem', cv, ra), h('div.dieu-khien', h('label', { for: 'goc-nem' }, 'Góc ném'), gocO, h('button.nut.chinh', { type: 'button', 'data-im': '', onclick: () => { moi = false; nem(); } }, ic('chay'), 'Ném'), h('button.nut', { type: 'button', onclick: () => { vet = []; bay = lan = null; mung = 99; loi.textContent = ''; ve(); } }, 'Xoá vệt')), loi);
};

/* ---------- tìm ---------- */
let chiMuc = null;
const timCau = s => {
  chiMuc ||= CAU.map(c => ({ c, q: ' ' + tron(c.q) + ' ', x: ' ' + tron([...(c.pa || []), ...(c.y || []).map(y => y[0]), VL.DANG[c.dang]?.ten || ''].join(' ')) + ' ' }));
  const t = tron(s), tu = t.split(' ').filter(Boolean); if (!tu.length) return [];
  const ra = [];
  for (const m of chiMuc) { let d = 0; for (const w of tu) { if (m.q.includes(' ' + w)) d += 2; else if (m.x.includes(' ' + w)) d += 1; else { d = -1; break; } } if (d > 0) ra.push([d + (m.q.includes(' ' + t) ? 6 : m.x.includes(' ' + t) ? 3 : 0), m.c]); }
  return ra.sort((a, b) => b[0] - a[0]).map(x => x[1]);
};
const timKhac = s => {
  const tu = tron(s).split(' ').filter(Boolean), hop = x => { const k = ' ' + tron(x); return tu.length && tu.every(w => k.includes(' ' + w)); };
  return [...Object.values(VL.BAI).filter(b => hop(b.ten)).map(b => ['#bai-' + b.id, 'Lý thuyết', b.ten]), ...Object.entries(VL.DANG).filter(([, d]) => hop(d.ten)).map(([i, d]) => ['#dang-' + i, 'Dạng bài', d.ten]), ...VL.dsMP.filter(i => hop(VL.sims[i].ten + ' ' + VL.sims[i].mo)).map(i => ['#mo-phong-' + i, 'Mô phỏng', VL.sims[i].ten])];
};
/* ô tìm: gõ tới đâu hiện tới đó */
const GO_THU = ['thang máy', 'ném ngang', 'phanh gấp', 'hai dây cáp', 'đồ thị', 'sai số', 'xà beng', 'tàu ngầm'];
const oTim = (gioiHan, dau = '') => {
  const kq = h('div', { 'aria-live': 'polite' });
  const thu = () => gioiHan === Infinity ? [h('p.nhat', 'Gõ thử'), h('div.hang', GO_THU.map(t => h('button.nut', { type: 'button', onclick: () => { i.value = t; tim(); i.focus(); } }, t)))] : [];
  const i = h('input.nhap', { type: 'search', id: 'o-tim', placeholder: 'Ví dụ: xe tải phanh gấp', autocomplete: 'off', value: dau, oninput: () => { clearTimeout(hen); hen = setTimeout(tim, 120); } });
  let hen = 0;
  const tim = () => {
    const s = i.value.trim(); if (gioiHan === Infinity) VL.nhoTim = s; if (tron(s).length < 2) { kq.replaceChildren(...thu()); return; }
    const a = timCau(s), b = timKhac(s).slice(0, 5);
    kq.replaceChildren(...[b.length ? h('ul.ds', b.map(([u, l, t]) => h('li', h('a', { href: u, style: 'grid-template-columns:1fr' }, h('span', h('small', l), t))))) : null, a.length ? h('p.nhat', `${a.length} câu có những chữ này`) : null, a.length ? dsLink(a, gioiHan === Infinity ? 20 : gioiHan) : null, !a.length && !b.length ? h('p', 'Không thấy câu nào. Thử ít chữ hơn, hoặc gõ một con số trong đề.') : null].filter(Boolean));
  };
  if (dau || gioiHan === Infinity) setTimeout(tim, 0);
  return h('form.tim', { role: 'search', onsubmit: e => { e.preventDefault(); tim(); } }, h('label', { for: 'o-tim' }, 'Tìm câu trong đề: gõ vài chữ, không cần dấu'), i, kq);
};
T.tim = m => { VL.them(m, dauTrang('Tìm câu hỏi', 'Tìm trong 295 câu của đề cương và 11 đề, cả bài lý thuyết và mô phỏng.'), oTim(Infinity, VL.nhoTim || '')); return 'Tìm câu hỏi'; };

/* ---------- danh sách dạng, danh sách đề ---------- */
const cauDang = VL.cauDang = id => CAU.filter(c => c.dang === id);
const cotDang = () => h('div.cot-chuong', VL.LY.map(c => h('div', h('h3', `Chương ${c.so}. ${c.ten}`), h('ul.ds', Object.entries(VL.DANG).filter(([, d]) => d.chuong === c.so).map(([id, d]) => { const s = tt(cauDang(id)); return h('li', h('a', { href: '#dang-' + id }, h('span', d.ten, h('small', s.lam ? `đúng ${s.dung}/${s.n} câu` : `${s.n} câu`)), vach(s.dung, s.n))); })))));
const oDe = VL.oDe = id => {
  const d = VL.DE[id], s = tt(d.cau), e = kho.d.e.filter(x => x.id === id), diem = e.length ? Math.max(...e.map(x => VL.tongDiem(x).tong)) : null, do_ = kho.lay('thi-' + id);
  return h('a.o-de', { href: id === 'dc' ? '#de-cuong' : '#de-' + id.slice(1) + (do_ ? '-thi' : '') }, h('b', VL.tenDe(id)), h('small', do_ ? 'Đang thi dở' : s.lam ? `Đã làm ${s.lam}/${s.n} câu` : `${s.n} câu`), vach(s.lam, s.n), diem != null ? h('span.diemso', { title: 'Điểm thi thử cao nhất' }, so(diem, 2)) : null);
};

/* ---------- trang chủ ---------- */
T.chu = m => {
  const lam = Object.entries(kho.d.a).filter(([id]) => VL.CAU[id]).sort((a, b) => b[1].t - a[1].t), s = tt(CAU);
  let tiep = null;
  if (lam.length) { const c = VL.CAU[lam[0][0]], ds = VL.DE[c.de].cau, i = ds.indexOf(c); chua = x => !kho.d.a[x.id]; tiep = [...ds.slice(i + 1), ...ds.slice(0, i)].find(chua); const thu = ['dc', ...MA_DE], j = thu.indexOf(c.de); for (let n = 1; !tiep && n < thu.length; n++) tiep = VL.DE[thu[(j + n) % thu.length]].cau.find(chua); }
  const dangThi = [...MA_DE, 'tron'].find(id => kho.lay('thi-' + id));
  VL.them(m, 
    h('section.bia', h('div.khung', h('div.loi', h('h1', 'Ném góc nào thì xa nhất?'), h('p', 'Kéo đầu mũi tên rồi thả tay. Mỗi lần ném để lại một vệt, so các vệt là thấy câu trả lời.'),
      h('p', 'Cả 295 câu của đề cương và 11 đề tự luyện đều có lời giải từng bước, công thức và một mô phỏng kéo thử được như thế này.'),
      h('div.hang', dangThi ? h('a.nut.chinh', { href: `#de-${dangThi.replace('d', '')}-thi` }, `Làm tiếp ${VL.tenDe(dangThi)} đang thi`) : tiep ? h('a.nut.chinh', { href: '#cau-' + tiep.id }, `Làm tiếp ${VL.tenCau(tiep)}`) : h('a.nut.chinh', { href: '#ly-thuyet' }, 'Bắt đầu từ lý thuyết'), h('a.nut', { href: '#mo-phong-nem' }, 'Đổi tốc độ, độ cao, sức gió')),
      s.lam ? h('p.nhat', { style: 'font-size:15px' }, `Bạn đã làm ${s.lam}/${s.n} câu, đúng ${s.dung}.`) : null), sanNem())),
    h('div.khung',
      h('section.muc', oTim(5)),
      h('section.muc', h('header', h('h2', 'Đề cương và 11 đề'), h('a', { href: '#de' }, 'Thi thử 45 phút, đề trộn')), h('div.luoi-de', ['dc', ...MA_DE].map(oDe))),
      h('section.muc', h('header', h('h2', 'Ôn theo dạng bài'), h('span.nhat', 'Vạch màu là phần đã làm đúng')), cotDang()),
      h('section.muc', h('header', h('h2', 'Mô phỏng'), h('a', { href: '#mo-phong' }, `Xem cả ${VL.dsMP.length} mô phỏng`)), h('div.luoi-mp', ['nem', 'song', 'phanh', 'ma-sat', 'thang-may', 'don-bay', 'tau-ngam', 'newton3'].map(oMP))),
      h('section.muc', h('header', h('h2', 'Đồ dùng khác')), h('ul.ds.hai-cot', [['#the-nho', 'Thẻ nhớ công thức', `${VL.THE.length} thẻ, thẻ nào quên sẽ gặp lại sớm hơn`], ['#cong-thuc', 'Bảng công thức', 'Tất cả công thức của ba chương trên một trang'], ['#cong-cu', 'Máy giải theo số của bạn', 'Nhập số, nhận lời giải từng bước'], ['#on-lai', 'Câu cần làm lại', 'Câu sai, câu đánh dấu, dạng còn yếu'], ['#on-lai-ke-hoach', 'Lịch ôn tới ngày thi', 'Chọn ngày thi, chia bài cho từng ngày'], ['#de-tron', 'Đề trộn', 'Lấy câu bất kì từ mọi đề thành đề mới']].map(([u, a, b]) => h('li', h('a', { href: u, style: 'grid-template-columns:1fr' }, h('span', a, h('small', b)))))))));
  return 'Trang chủ';
};

/* ---------- lý thuyết ---------- */
const bang = r => h('div.cuon', h('table.bang.chu', h('thead', h('tr', r[0].map(x => h('th', { scope: 'col', html: mdi(x) })))), h('tbody', r.slice(1).map(d => h('tr', d.map((x, i) => h(i ? 'td' : 'th', { scope: i ? null : 'row', html: mdi(x) })))))));
const bangCT = VL.bangCT = ct => h('div.ct', ct.map(([f, s]) => h('div', h('div.cuon', { html: VL.tex(f, true) }), h('small', { html: mdi(s) }))));
const khoi = t => typeof t === 'string' ? h('div.doan', { html: md(t) }) : t.ct ? bangCT(t.ct) : t.bang ? bang(t.bang) : t.sim ? moiMP(t.sim)
  : t.bay ? h('div.bay', h('b.t', 'Dễ nhầm'), h('div', { html: md(t.bay) })) : h('div.vidu', h('b', 'Ví dụ'), h('div', { html: md(t.vd[0]) }), h('b', 'Giải'), h('div', { html: md(t.vd[1]) }));
const daHoc = id => !!kho.lay('hoc-' + id);
T.lyThuyet = (m, n) => {
  if (!n) {
    VL.them(m, dauTrang('Lý thuyết', 'Ba chương theo đúng phần chuẩn kiến thức của đề cương. Mỗi bài có công thức, chỗ dễ nhầm, ví dụ có lời giải và mô phỏng.', h('div.hang', h('a.nut', { href: '#cong-thuc' }, 'Bảng công thức'), h('a.nut', { href: '#the-nho' }, 'Thẻ nhớ'))),
      h('div.cot-chuong', VL.LY.map(c => h('div', h('h3', h('a', { href: '#ly-thuyet-' + c.so }, `Chương ${c.so}. ${c.ten}`)), h('p.nhat', { style: 'padding:8px 0 4px;font-size:15px' }, c.gon), h('ul.ds', c.bai.map(b => h('li', h('a', { href: '#bai-' + b.id }, h('span', b.ten), daHoc(b.id) ? h('small', { style: 'text-align:right;color:var(--la)' }, 'đã học') : null))))))));
    return 'Lý thuyết';
  }
  const c = VL.LY[n - 1]; if (!c) return null;
  const muc = h('nav.ly-muc', { 'aria-label': 'Các bài trong chương' }, c.bai.map(b => h('a', { href: '#bai-' + b.id }, b.ten)));
  VL.them(m, lui('#ly-thuyet', 'Lý thuyết'), dauTrang(`Chương ${c.so}. ${c.ten}`, c.gon + '.'),
    h('div.ly-khung', muc, h('div.ly', c.bai.map(b => h('section.bai', { id: 'b-' + b.id, tabindex: -1 }, h('h2', b.ten), b.than.map(khoi),
      h('div.hang', h('label.bat', h('input', { type: 'checkbox', checked: daHoc(b.id), onchange: e => { kho.dat('hoc-' + b.id, e.target.checked ? 1 : 0); if (e.target.checked) { VL.am?.keu('dung', { to: .7 }); VL.tungGiay(e.target, 18); } else VL.am?.keu('bam'); } }), h('span', 'Đã học bài này')), b.dang.map(d => h('a.nut', { href: '#dang-' + d }, `Luyện: ${VL.DANG[d].ten}`))))))),
    h('nav.truoc-sau', { 'aria-label': 'Chương trước, chương sau' }, c.so > 1 ? h('a.nut', { href: '#ly-thuyet-' + (c.so - 1) }, ic('lui'), `Chương ${c.so - 1}`) : h('span'), c.so < 3 ? h('a.nut', { href: '#ly-thuyet-' + (c.so + 1) }, `Chương ${c.so + 1}`, ic('toi')) : null));
  /* mục đang đọc sáng lên ở cột trái */
  const o = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { const id = e.target.id.slice(2); VL.$$('a', muc).forEach(a => { const b = a.hash === '#bai-' + id; if (b) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); if (b && muc.scrollWidth > muc.clientWidth) muc.scrollTo({ left: a.offsetLeft - 16 }); }); } }, { rootMargin: '-90px 0px -70% 0px' });
  VL.$$('.bai', m).forEach(e => o.observe(e)); VL.don.add(() => o.disconnect());
  return `Chương ${c.so}. ${c.ten}`;
};
T.bai = (m, id) => {
  const b = VL.BAI[id]; if (!b) return null;
  if (!document.getElementById('b-' + id)) T.lyThuyet(m, b.chuong);
  VL.toiCho = () => document.getElementById('b-' + id);
  return b.ten;
};
T.congThuc = m => {
  VL.them(m, lui('#ly-thuyet', 'Lý thuyết'), dauTrang('Bảng công thức', 'Đọc lại trước khi vào phòng thi. Bấm tên bài để xem giải thích và ví dụ.'),
    ...VL.LY.map(c => h('section.muc', h('h2', `Chương ${c.so}. ${c.ten}`), c.bai.filter(b => b.than.some(t => t.ct)).map(b => h('div.nhom-ct', h('h3', h('a', { href: '#bai-' + b.id }, b.ten)), b.than.filter(t => t.ct).map(t => bangCT(t.ct)))))));
  return 'Bảng công thức';
};

/* ---------- dạng bài ---------- */
T.dang = (m, id) => {
  if (!id) { VL.them(m, dauTrang('Dạng bài', '25 dạng gặp trong đề cương và 11 đề. Mỗi dạng có cách nhận ra, các bước làm, máy giải theo số của bạn và mọi câu cùng dạng.'), cotDang()); return 'Dạng bài'; }
  const d = VL.DANG[id]; if (!d) return null;
  const ds = cauDang(id), hop = new Map(); /* câu lặp lại ở nhiều đề thì chỉ hiện một lần */
  for (const c of ds) { const k = c.nhu || c.id; hop.has(k) ? hop.get(k).push(c) : hop.set(k, [c]); }
  const rieng = [...hop.values()].map(a => a.find(c => c.de === 'dc') || a[0]);
  const vung = h('div'), mp = VL.oMP(d.sim);
  VL.them(m, lui('#dang', 'Dạng bài'), dauTrang(d.ten, `Nhận ra: ${d.nhan}`),
    h('div.hai-cot-chu', h('section', h('h2', 'Cách làm'), h('ol.cach', d.cach.map(x => h('li', { html: mdi(x) })))), h('section', h('h2', 'Hay sai ở đâu'), h('ul.cach', d.bay.map(x => h('li', { html: mdi(x) }))), h('p', h('a.nut', { href: '#bai-' + d.ly }, ic('sach'), 'Đọc lý thuyết: ' + VL.BAI[d.ly].ten)))),
    h('section.muc', mp.e),
    d.mau.length ? h('section.muc', h('header', h('h2', 'Máy giải theo số của bạn')), VL.mayGiai(d.mau)) : null,
    h('section.muc', h('header', h('h2', `Câu cùng dạng trong đề`), h('span.nhat', rieng.length < ds.length ? `${rieng.length} câu khác nhau, có câu gặp ở nhiều đề` : `${rieng.length} câu`)), vung));
  mp.gan(); rieng.dem = true;
  VL.dsCau(vung, rieng, { cau: (c, i) => { const cung = hop.get(c.nhu || c.id).filter(x => x !== c); return { ten: `Câu ${i + 1}`, anDang: true, phu: VL.tenCau(c) + (cung.length ? '; có lại ở ' + cung.map(x => VL.tenDe(x.de).toLowerCase()).join(', ') : '') }; } });
  return d.ten;
};
/* máy giải: nhập số của mình, lời giải viết lại theo số đó */
VL.mayGiai = (dsMau, chonDau) => {
  let id = chonDau || dsMau[0];
  const e = h('div.may-giai'), tuDo = {};
  const dung = () => {
    const mau = VL.MAU[id], p = tuDo[id] ||= Object.fromEntries(mau.nhap.map(n => [n[0], n[3]])), ra = h('div'), bao = h('div.phan-hoi', { 'aria-live': 'polite' });
    const tinh = () => {
      try { const g = VL.giai(id, p); if (Object.values(g.kq).some(x => typeof x === 'number' && !isFinite(x)) || /NaN|undefined|Infinity|∞/.test(JSON.stringify(g.buoc) + g.dap)) throw 0; ra.replaceChildren(VL.veGiai({ loai: 'tln', giai: g })); bao.replaceChildren(); } catch { bao.replaceChildren(h('div.goi', 'Bộ số này không tính được. Kiểm tra lại: số phải lớn hơn 0 và hợp với tình huống.')); }
    };
    const o = mau.nhap.map(([k, nhan, dv]) => { const kieu = typeof mau.nhap.find(n => n[0] === k)[3], i = h('input.nhap', { type: 'text', inputmode: kieu === 'number' ? 'decimal' : null, autocomplete: 'off', value: kieu === 'number' ? so(p[k], 6).replace(/\u00a0/g, ' ') : p[k], oninput: () => { const v = kieu === 'number' ? VL.docSo(i.value) : i.value; if (kieu === 'number' && !isFinite(v)) { i.classList.add('sai'); return; } i.classList.remove('sai'); p[k] = v; tinh(); } }); return h('label', { class: kieu === 'number' ? '' : 'rong' }, h('span', { html: mdi(nhan) + (dv ? ` (${mdi(dv)})` : '') }), i); });
    const s = mau.sim(p);
    e.replaceChildren(dsMau.length > 1 ? h('label.chon-mau', h('span', 'Bài toán'), h('select', { onchange: ev => { id = ev.target.value; dung(); } }, dsMau.map(x => h('option', { value: x, selected: x === id }, VL.MAU[x].ten)))) : h('h3', mau.ten),
      h('div.luoi-nhap', o), bao, ra, h('div.hang', s ? h('button.nut', { type: 'button', onclick: () => { const t = mau.sim(p); VL.mangTheo = { id: t[0], p: t[1] || {} }; location.hash = '#mo-phong-' + t[0]; } }, ic('thinghiem'), 'Xem mô phỏng với số này') : null));
    e.append(h('div', { style: 'margin-top:4px' }, VL.veDoiSo(id).e));
    tinh();
  };
  dung();
  return e;
};

/* ---------- mô phỏng ---------- */
T.moPhong = (m, id) => {
  if (!id) {
    VL.them(m, dauTrang('Mô phỏng', 'Thấy vòng tròn có chấm ở giữa là kéo được. Số liệu, lực và công thức đều tính theo đúng định luật, đổi thông số nào thì công thức thay số theo.'), ...VL.LY.map(c => h('section.muc', h('header', h('h2', `Chương ${c.so}. ${c.ten}`)), h('div.luoi-mp', VL.dsMP.filter(i => VL.sims[i].chuong === c.so).map(oMP)))));
    return 'Mô phỏng';
  }
  const d = VL.sims[id]; if (!d) return null;
  const cho = h('div'), i = VL.dsMP.indexOf(id), tr = VL.dsMP[i - 1], sa = VL.dsMP[i + 1], p = VL.mangTheo?.id === id ? VL.mangTheo.p : {}; VL.mangTheo = null;
  const cau = CAU.filter(c => c.sim?.[0] === id || c.sim2?.[0] === id), bai = Object.values(VL.BAI).find(b => b.than.some(t => t.sim?.[0] === id)) || VL.BAI[VL.DANG[cau[0]?.dang]?.ly];
  VL.them(m, lui('#mo-phong', 'Mô phỏng'), dauTrang(d.ten, d.mo), cho,
    h('div.hai-cot-chu', { style: 'margin-top:32px' }, cau.length ? h('section', h('h2', 'Câu trong đề dùng mô phỏng này'), dsLink(cau, 6)) : null, bai ? h('section', h('h2', 'Đọc thêm'), h('ul.ds', h('li', h('a', { href: '#bai-' + bai.id, style: 'grid-template-columns:1fr' }, h('span', h('small', 'Lý thuyết'), bai.ten))), [...new Set(cau.map(c => c.dang))].slice(0, 4).map(x => h('li', h('a', { href: '#dang-' + x, style: 'grid-template-columns:1fr' }, h('span', h('small', 'Dạng bài'), VL.DANG[x].ten)))))) : null),
    h('nav.truoc-sau', { 'aria-label': 'Mô phỏng khác' }, tr ? h('a.nut', { href: '#mo-phong-' + tr }, ic('lui'), VL.sims[tr].ten) : h('span'), sa ? h('a.nut', { href: '#mo-phong-' + sa }, VL.sims[sa].ten, ic('toi')) : null));
  const g = VL.gan(cho, id, p); VL.don.add(() => g.huy());
  return d.ten;
};

/* ---------- một câu ---------- */
T.cau = (m, id) => {
  const c = VL.CAU[id]; if (!c) return null;
  const ds = VL.DE[c.de].cau, i = ds.indexOf(c), goc = c.nhu || c.id, giong = CAU.filter(x => x !== c && (x.id === goc || x.nhu === goc)), cung = CAU.filter(x => x.dang === c.dang && x !== c && !giong.includes(x) && !x.nhu).slice(0, 12);
  VL.them(m, lui(c.de === 'dc' ? '#de-cuong' : '#de-' + c.de.slice(1), VL.tenDe(c.de)), h('h1.vh', VL.tenCau(c)), VL.veCau(c, { ten: VL.tenCau(c) }),
    h('nav.truoc-sau', { 'aria-label': 'Câu trước, câu sau' }, i ? h('a.nut', { href: '#cau-' + ds[i - 1].id }, ic('lui'), 'Câu trước') : h('span'), ds[i + 1] ? h('a.nut.chinh', { href: '#cau-' + ds[i + 1].id }, 'Câu sau', ic('toi')) : null),
    giong.length ? h('p.nhat', { style: 'margin-top:20px' }, 'Câu này gặp lại ở: ', giong.flatMap((x, j) => [j ? '; ' : '', h('a', { href: '#cau-' + x.id }, VL.tenCau(x))]), '.') : null,
    cung.length ? h('section.muc', h('h2', 'Câu cùng dạng'), dsLink(cung, 4)) : null);
  return VL.tenCau(c);
};
})();
