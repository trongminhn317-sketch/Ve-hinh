/* Đề cương, luyện đề, thi thử tính giờ, đề trộn, ôn lại, lịch ôn */
(() => {
const { h, md, mdi, so, ic, kho, kep, dauTrang, lui, tienDo, vach } = VL;
const T = VL.TRANG, CAU = Object.values(VL.CAU);
const LOAI = ['tn', 'ds', 'tln', 'tl'], HE = { tn: .25, ds: 1, tln: .5, tl: 1 };
const TEN = { tn: 'Trắc nghiệm', ds: 'Đúng – sai', tln: 'Trả lời ngắn', tl: 'Tự luận' };
const dauPhan = k => h('header.phan-de', h('h2', VL.PHAN[k][0]), h('p', VL.PHAN[k][1]));
const chon = (nhan, muc, dang) => h('nav.phan.cuon', { 'aria-label': nhan }, muc.map(([u, t]) => h('a', { href: u, 'aria-current': u === dang ? 'page' : null }, t)));

/* ---------- đề cương ---------- */
T.deCuong = (m, phan) => {
  const d = VL.DE.dc, ds = phan ? d.phan[phan] : d.cau, s = tienDo(ds), vung = h('div');
  VL.them(m, dauTrang('Đề cương ôn tập học kì 1', `${d.cau.length} câu. Làm ngay trên trang, sai thì xem vì sao sai rồi thử lại, bí thì bấm Gợi ý.`),
    h('div.hang', chon('Phần của đề cương', [['#de-cuong', 'Cả đề cương'], ...LOAI.map(k => ['#de-cuong-' + k, `${TEN[k]} (${d.phan[k].length})`])], '#de-cuong' + (phan ? '-' + phan : '')), oLoc(ds, vung, phan)), vung);
  return phan ? `Đề cương: ${TEN[phan].toLowerCase()}` : 'Đề cương ôn tập';
};
/* lọc câu: tất cả, chưa làm, chưa đúng, đánh dấu */
const oLoc = (ds, vung, motPhan) => {
  const LOC = { het: ['Mọi câu', () => true], chua: ['Chưa làm', c => !kho.d.a[c.id]], sai: ['Chưa đúng', c => kho.d.a[c.id] && kho.d.a[c.id].k < .999], sao: ['Đã đánh dấu', c => kho.coSao(c.id)] };
  const ve = k => {
    const a = ds.filter(LOC[k][1]); vung.replaceChildren();
    if (!a.length) vung.append(h('p.trong-rong', { chua: 'Đã làm hết các câu ở đây.', sai: 'Không có câu nào đang sai.', sao: 'Chưa đánh dấu câu nào. Bấm ngôi sao ở góc câu hỏi để đánh dấu.' }[k] || 'Không có câu nào.'));
    else VL.dsCau(vung, a, { dau: (c, i) => !motPhan && (!i || a[i - 1].loai !== c.loai) ? dauPhan(c.loai) : null });
  };
  const s = h('select', { id: 'loc', onchange: () => ve(s.value) }, Object.entries(LOC).map(([k, [t]]) => h('option', { value: k }, t)));
  ve('het');
  return h('label.loc', { for: 'loc' }, h('span', 'Hiện'), s);
};

/* ---------- danh sách đề ---------- */
T.de = m => {
  VL.them(m, dauTrang('Luyện đề', 'Mỗi đề 21 câu, 10 điểm, làm trong 45 phút. Chọn luyện tập để biết đúng sai ngay từng câu, hoặc thi thử để tính giờ và chấm cuối bài.'),
    h('div.luoi-de', VL.MA_DE.map(VL.oDe), h('a.o-de', { href: '#de-tron' }, h('b', 'Đề trộn'), h('small', 'Lấy câu bất kì từ mọi đề, mỗi lần một khác'))),
    h('section.muc', h('h2', { style: 'margin-bottom:12px' }, 'Cách tính điểm'), h('div.cuon', h('table.bang.chu', h('thead', h('tr', ['Phần', 'Số câu', 'Điểm mỗi câu', 'Tổng'].map(x => h('th', { scope: 'col' }, x)))), h('tbody', [
      ['I. Trắc nghiệm', '12', '0,25', '3'], ['II. Đúng – sai', '2', 'Đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1', '2'], ['III. Trả lời ngắn', '4', '0,5', '2'], ['IV. Tự luận', '3', '1 (từng ý 0,25)', '3']].map(r => h('tr', r.map((x, i) => h(i ? 'td' : 'th', { scope: i ? null : 'row' }, x)))))))),
    lichSu());
  return 'Luyện đề';
};
const lichSu = VL.lichSu = () => {
  const e = kho.d.e.filter(x => x.k); if (!e.length) return null;
  const f = h('figure.do-diem', h('figcaption', 'Điểm các lần thi thử (đã tính tự luận)')), cv = h('canvas', { role: 'img', 'aria-label': 'Đồ thị điểm các lần thi thử: ' + e.map(x => so(VL.tongDiem(x).tong, 2)).join('; ') }), day = e.filter(x => VL.tongDiem(x).du);
  if (day.length > 1) {
    f.append(cv); const k = new VL.Ve(cv), d = day.map((x, i) => [i + 1, VL.tongDiem(x).tong]); let chi = null;
    const ve = () => { if (!cv.isConnected) return; k.bat(); VL.doThi(k, { ten: '', x: 'lần', y: 'điểm', xr: [.5, day.length + .5], yr: [0, 10], bx: Math.max(1, Math.ceil(day.length / 9)), nx: 1, s: [{ c: 'tim', d }, { c: 'tim', cham: true, d }].slice(0, chi == null ? 2 : 1) }, chi); };
    cv.onpointermove = cv.onpointerdown = e => { chi = e.offsetX; ve(); }; cv.onpointerleave = () => { chi = null; ve(); };
    setTimeout(ve, 0); VL.nghe.add(ve); addEventListener('resize', ve); VL.don.add(() => { VL.nghe.delete(ve); removeEventListener('resize', ve); });
  }
  return h('section.muc', h('h2', 'Các lần thi thử'), day.length > 1 ? f : null, h('ul.ds', [...e].reverse().slice(0, 12).map(x => { const d = VL.tongDiem(x); return h('li', h('a', { href: `#de-${x.id === 'tron' ? 'tron' : x.id.slice(1)}-kq-${x.t}` }, h('span', VL.tenDe(x.id), h('small', ngay(x.t))), h('b', { style: 'text-align:right;color:var(--do)' }, `${so(d.tong, 2)}/${d.toiDa}`))); })));
};
const ngay = t => new Date(t).toLocaleString('vi-VN', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });

/* ---------- một đề ---------- */
/* câu của một lần thi: đề có sẵn, hoặc danh sách mã câu của đề trộn */
const cauCua = (id, ids) => { const a = (ids || (id === 'tron' ? kho.lay('tron')?.ids : null) || VL.DE[id]?.cau.map(c => c.id) || []).map(i => VL.CAU[i]).filter(Boolean); return a; };
VL.tongDiem = e => { let tong = 0, toiDa = 0, du = true; for (const [id, k] of Object.entries(e.k || {})) { const c = VL.CAU[id]; if (!c) continue; if (k == null) { du = false; continue; } tong += k * HE[c.loai]; toiDa += HE[c.loai]; } return { tong: +tong.toFixed(2), toiDa: +toiDa.toFixed(2), du }; };
VL.tenDe = (cu => de => de === 'tron' ? 'Đề trộn' : cu(de))(VL.tenDe);

T.motDe = (m, so_, che, t) => {
  const id = so_ === 'tron' ? 'tron' : 'd' + so_; if (id !== 'tron' && !VL.DE[id]) return null;
  const ten = VL.tenDe(id), goc = '#de-' + so_, luot = kho.d.e.filter(e => e.id === id && e.k);
  if (id === 'tron' && !che) return deTron(m);
  const cau = cauCua(id); if (!cau.length) { location.replace('#de-tron'); return ten; }
  VL.them(m, lui('#de', 'Luyện đề'), dauTrang(ten, null, h('div.hang', chon('Cách làm', [id === 'tron' ? ['#de-tron', 'Tạo đề khác'] : [goc, 'Luyện tập'], [goc + '-thi', 'Thi thử'], luot.length ? [goc + '-kq', 'Kết quả'] : null].filter(Boolean), goc + (che ? '-' + che : '')))));
  if (che === 'thi') trangThi(m, id, cau, goc);
  else if (che === 'kq') { const e = t ? luot.find(x => x.t === +t) : luot[luot.length - 1]; if (!e) VL.them(m, h('p.trong-rong', 'Chưa có lần thi nào của đề này. ', h('a', { href: goc + '-thi' }, 'Thi thử ngay'))); else ketQua(m, e, luot, goc); }
  else { const vung = h('div'); VL.them(m, vung); VL.dsCau(vung, cau, { dau: (c, i) => !i || cau[i - 1].loai !== c.loai ? dauPhan(c.loai) : null }); }
  return ten + ({ thi: ': thi thử', kq: ': kết quả' }[che] || '');
};

/* ---------- thi thử ---------- */
const gioPhut = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const trangThi = (m, id, cau, goc) => {
  const K = 'thi-' + id, vung = h('div'); VL.them(m, vung);
  const st = kho.lay(K);
  if (!st) {
    let phut = 45; const nut = [45, 60, 0].map(p => h('button', { type: 'button', 'aria-pressed': p === 45, onclick: () => { phut = p; nut.forEach((b, i) => b.setAttribute('aria-pressed', [45, 60, 0][i] === p)); } }, p ? p + ' phút' : 'Không giới hạn'));
    vung.append(h('div.bat-dau', h('ul.cach', h('li', `${cau.length} câu, bài làm được lưu liên tục. Lỡ tắt trang thì mở lại làm tiếp, đồng hồ vẫn chạy.`), h('li', 'Trong lúc thi không có gợi ý, không báo đúng sai. Nộp bài xong mới xem lời giải.'), h('li', 'Phần tự luận: làm ra giấy hoặc gõ vào ô, nộp xong tự chấm theo thang điểm.')),
      h('div.hang', h('span', 'Thời gian'), h('div.phan', { role: 'group', 'aria-label': 'Thời gian làm bài' }, nut)),
      h('button.nut.chinh.to', { type: 'button', 'data-im': '', onclick: () => { kho.dat(K, { bd: Date.now(), phut, tra: {}, ids: cau.map(c => c.id) }); for (const t of [0, .36, .72]) VL.am?.keu('trong', { tre: t, dan: 0 }); vung.replaceChildren(); lam(vung, kho.lay(K)); scrollTo(0, 0); } }, ic('dongho'), 'Bắt đầu làm bài')));
  } else lam(vung, st);

  function lam(cho, st) {
    const ds = cauCua(id, st.ids); ds.dem = id === 'tron';
    const thi = { tra: st.tra, doi() { ph.cap(); dem(); kho.dat(K, st); } };
    const trai = h('div.trai'), dh = h('div.dongho', { role: 'timer' }), con = h('span.nhat'), xn = h('div.xac-nhan', { hidden: true });
    ds.forEach((c, i) => { if (!i || ds[i - 1].loai !== c.loai) trai.append(dauPhan(c.loai)); trai.append(VL.veCau(c, { thi, ten: ds.dem ? `Câu ${i + 1}` : null })); });
    const ph = VL.phieu(ds, c => st.tra[c.id] === undefined ? '' : 'co', c => { ben.classList.remove('mo'); VL.cuonToi(document.getElementById('c-' + c.id)); });
    const lamRoi = () => ds.filter(c => st.tra[c.id] !== undefined).length;
    const dem = () => { con.textContent = `Đã trả lời ${lamRoi()}/${ds.length}`; };
    const nop = () => {
      const k = {}, tra = {};
      for (const c of ds) {
        const v = st.tra[c.id], x = c.loai === 'tln' ? VL.docSo(v ?? '') : v;
        k[c.id] = c.loai === 'tl' ? (v == null ? 0 : null) : v == null ? 0 : c.loai === 'tn' ? +VL.dungTN(c, v) : c.loai === 'ds' ? VL.diemDS(v.filter((y, i) => y === c.y[i][1]).length) : isFinite(x) && VL.dungSo(c, x) ? 1 : 0;
        if (v !== undefined) tra[c.id] = c.loai === 'tl' ? String(v).slice(0, 4000) : v;
        if (k[c.id] != null && (v != null || !kho.d.a[c.id])) /* câu bỏ trống không xoá kết quả đã có */ kho.traLoi(c.id, c.loai === 'tln' && isFinite(x) ? x : c.loai === 'tl' ? null : v ?? null, k[c.id]);
      }
      const e = { id, t: Date.now(), giay: Math.round((Date.now() - st.bd) / 1000), k, tra, ...(id === 'tron' ? { ids: st.ids } : {}) };
      kho.d.e.push(e); for (const c of kho.d.e.slice(0, -14)) delete c.tra; /* bài cũ chỉ giữ điểm cho nhẹ */
      kho.dat(K, null); VL.vuaNop = e.t; VL.am?.keu('trong'); location.replace(goc + '-kq');
    };
    const nutNop = h('button.nut.chinh', { type: 'button', onclick: () => { const c = ds.length - lamRoi(); xn.hidden = false; xn.replaceChildren(h('p', c ? `Còn ${c} câu chưa trả lời. Nộp bài luôn?` : 'Đã trả lời đủ. Nộp bài?'), h('div.hang', h('button.nut.chinh', { type: 'button', 'data-im': '', onclick: nop }, 'Nộp bài'), h('button.nut', { type: 'button', onclick: () => { xn.hidden = true; nutNop.focus(); } }, 'Làm tiếp'))); xn.querySelector('button').focus(); } }, 'Nộp bài');
    const nutMo = h('button.nut.tran.chi-nho', { type: 'button', 'aria-expanded': false, onclick: () => nutMo.setAttribute('aria-expanded', ben.classList.toggle('mo')) }, 'Phiếu');
    const ben = h('aside.ben', { 'aria-label': 'Đồng hồ và phiếu trả lời' }, h('div.thanh-thi', dh, con, nutMo, nutNop), xn, ph.e);
    cho.append(h('div.lam-de', ben, trai)); dem();
    let cu = Infinity; /* trống báo lúc còn 5 phút và 1 phút, mười giây cuối thì gõ từng nhịp */
    const chay = () => { const da = (Date.now() - st.bd) / 1000; if (!st.phut) { dh.textContent = gioPhut(da); return; } const cl = st.phut * 60 - da; dh.textContent = gioPhut(cl); dh.classList.toggle('gap', cl < 300); for (const m of [300, 60]) if (cu > m && cl <= m && cu < Infinity) { VL.am?.keu('trong'); VL.am?.keu('trong', { tre: .34 }); } if (cl < 10.500 && Math.ceil(cl) < Math.ceil(cu)) VL.am?.keu('tik', { to: 1.300 }); cu = cl; if (cl <= 0) { clearInterval(hen); nop(); } };
    const hen = setInterval(chay, 500); VL.don.add(() => clearInterval(hen)); chay();
  }
};

/* ---------- kết quả ---------- */
const loiPhe = (e, ds, d) => {
  const p = d.tong / d.toiDa, tl = LOAI.map(k => { const c = ds.filter(x => x.loai === k && e.k[x.id] != null); const max = c.length * HE[k], dat = c.reduce((a, x) => a + e.k[x.id] * HE[k], 0); return [k, max - dat]; }).sort((a, b) => b[1] - a[1])[0];
  const dau = p >= .95 ? 'Xuất sắc.' : p >= .8 ? 'Giỏi, nắm chắc bài.' : p >= .65 ? 'Khá, còn vài chỗ hổng.' : p >= .5 ? 'Đạt, cần luyện thêm.' : 'Chưa đạt, ôn lại từ lý thuyết.';
  return dau + (tl[1] >= .25 ? ` Mất nhiều điểm nhất ở phần ${TEN[tl[0]].toLowerCase()}.` : d.toiDa - d.tong > .001 ? ' Chỉ mất chút điểm ở bước trình bày.' : ' Không mất điểm nào.');
};
const ketQua = (m, e, luot, goc) => {
  const ds = cauCua(e.id, e.ids || Object.keys(e.k)); ds.dem = e.id === 'tron';
  const oD = h('div.d'), oP = h('div.p'), ghi = h('p.nhat'), ct = h('div.chi-tiet'), yeu = h('div');
  const cap = () => {
    const d = VL.tongDiem(e); oD.textContent = so(d.tong, 2); oP.textContent = loiPhe(e, ds, d);
    ghi.textContent = `${d.du ? '' : `Mới tính ${so(d.toiDa)} điểm, chưa có phần tự luận: kéo xuống phần IV để tự chấm. `}Làm trong ${gioPhut(e.giay)}, nộp lúc ${ngay(e.t)}.`;
    ct.replaceChildren(...LOAI.map(k => { const c = ds.filter(x => x.loai === k); if (!c.length) return ''; const co = c.filter(x => e.k[x.id] != null), dat = co.reduce((a, x) => a + e.k[x.id] * HE[k], 0), max = c.length * HE[k]; return h('div.r', h('span', TEN[k]), vach(dat, max), h('span', co.length < c.length ? 'chưa chấm' : `${so(dat, 2)}/${so(max)}`)); }));
    const theo = {}; for (const c of ds) if (e.k[c.id] != null) { const x = theo[c.dang] ||= [0, 0]; x[0] += (1 - e.k[c.id]) * HE[c.loai]; x[1]++; }
    const y = Object.entries(theo).filter(x => x[1][0] > .1).sort((a, b) => b[1][0] - a[1][0]).slice(0, 4);
    yeu.replaceChildren(...(y.length ? [h('h2', 'Nên ôn lại'), h('ul.ds', y.map(([k, [mat]]) => h('li', h('a', { href: '#dang-' + k }, h('span', VL.DANG[k].ten), h('small', { style: 'text-align:right' }, `mất ${so(mat, 2)} điểm`)))))] : []));
  };
  const xem = { tra: e.tra || {}, diem: e.k, cham(c, k) { e.k[c.id] = k; e.s = Date.now(); kho.traLoi(c.id, null, k); kho.luu(); cap(); ph.cap(); } };
  const trai = h('div.trai'), toi = c => { ben.classList.remove('mo'); VL.cuonToi(document.getElementById('c-' + c.id)); };
  const ph = VL.phieu(ds, c => { const k = e.k[c.id]; return k == null ? 'co' : k >= .999 ? 'dung' : k > 0 ? 'motphan' : 'sai'; }, toi);
  const nutMo = h('button.nut.tran.chi-nho', { type: 'button', 'aria-expanded': false, onclick: () => nutMo.setAttribute('aria-expanded', ben.classList.toggle('mo')) }, 'Phiếu chấm');
  const ben = h('aside.ben', { 'aria-label': 'Phiếu chấm' }, h('div.thanh-thi', h('span.nhat', 'Xanh: đúng. Đỏ: sai.'), nutMo), ph.e);
  VL.them(m, h('div.o-diem', h('div', h('h3', 'Điểm'), oD), h('div', h('h3', 'Lời phê'), oP)), ghi, ct,
    h('div.hang', h('a.nut', { href: goc + '-thi' }, ic('lai'), 'Thi lại đề này'), luot.length > 1 ? h('label.loc', { for: 'lan' }, h('span', 'Xem lần'), h('select', { id: 'lan', onchange: ev => { location.hash = `${goc}-kq-${ev.target.value}`; } }, [...luot].reverse().map(x => h('option', { value: x.t, selected: x === e }, `${ngay(x.t)}: ${so(VL.tongDiem(x).tong, 2)} điểm`)))) : null),
    h('section.muc', yeu), h('section.muc', h('h2', 'Chữa từng câu')));
  /* vừa nộp xong: điểm chạy từ 0 lên, rồi mừng theo mức điểm */
  const mung = () => {
    const d = VL.tongDiem(e), q = d.toiDa ? d.tong / d.toiDa : 0, xong = () => { oD.textContent = so(d.tong, 2); VL.am?.keu(q >= .8 ? 'hoan' : q >= .5 ? 'dat' : 'bip'); if (q >= .5) { VL.tungGiay(oD, q >= .8 ? 70 : 34); if (q >= .8) VL.am?.keu('reo', { to: .6, tre: .3 }); } };
    if (VL.itDong) { xong(); return; } const t0 = performance.now(); let het = false, ghi = null; VL.don.add(() => { het = true; });
    /* người học tự chấm phần tự luận trong lúc điểm đang chạy thì thôi, để số mới */
    const chay = now => { if (het || ghi != null && oD.textContent !== ghi) return; const u = Math.min(1, (now - t0 - 250) / 1100); if (u >= 1) { xong(); return; } if (u > 0) VL.am?.tik(u); oD.textContent = ghi = so(d.tong * (1 - (1 - Math.max(0, u)) ** 2), 2); requestAnimationFrame(chay); }; requestAnimationFrame(chay);
  };
  if (VL.vuaNop === e.t) { VL.vuaNop = 0; setTimeout(mung, 0); }
  if (!e.tra) { VL.them(m, h('p.trong-rong', 'Bài làm lần này đã cũ nên chỉ còn điểm. Lời giải các câu vẫn xem được ở phần luyện tập.')); cap(); return; }
  VL.them(m, h('div.lam-de', ben, trai));
  ds.forEach((c, i) => { if (!i || ds[i - 1].loai !== c.loai) trai.append(dauPhan(c.loai)); trai.append(VL.veCau(c, { xem, ten: ds.dem ? `Câu ${i + 1}` : null })); });
  cap();
};

/* ---------- đề trộn ---------- */
const deTron = m => {
  const st = kho.lay('tron-chon', { ch: [1, 2, 3], yeu: false }), dangLam = kho.lay('thi-tron'), bao = h('div.phan-hoi', { 'aria-live': 'polite' });
  const tao = () => {
    if (!st.ch.length) { bao.replaceChildren(h('div.goi', 'Chọn ít nhất một chương.')); return; }
    kho.dat('tron-chon', st);
    const kq = [], da = new Set();
    for (const [k, n] of [['tn', 12], ['ds', 2], ['tln', 4], ['tl', 3]]) {
      let a = CAU.filter(c => c.loai === k && !c.nhu && st.ch.includes(VL.DANG[c.dang].chuong));
      const diem = c => Math.random() + (st.yeu ? (kho.d.a[c.id] ? 1 - kho.d.a[c.id].k : .35) : 0);
      a = a.map(c => [diem(c), c]).sort((x, y) => y[0] - x[0]).map(x => x[1]);
      const lay = [], dem = {}; /* mỗi dạng lấy ít câu trước để đề trải đều */
      for (let muc = 1; lay.length < n && muc < 9; muc++) for (const c of a) { if (lay.length >= n) break; if (da.has(c.id) || (dem[c.dang] || 0) >= muc) continue; da.add(c.id); dem[c.dang] = (dem[c.dang] || 0) + 1; lay.push(c); }
      kq.push(...lay.sort((x, y) => VL.DANG[x.dang].chuong - VL.DANG[y.dang].chuong));
    }
    kho.dat('thi-tron', null); kho.dat('tron', { ids: kq.map(c => c.id) }); location.hash = '#de-tron-thi';
  };
  VL.them(m, lui('#de', 'Luyện đề'), dauTrang('Đề trộn', 'Lấy câu từ đề cương và 11 đề, đủ bốn phần như đề thật: 12 trắc nghiệm, 2 đúng – sai, 4 trả lời ngắn, 3 tự luận.'),
    h('div.bat-dau', h('fieldset', h('legend', 'Lấy câu trong'), h('div.hang', [1, 2, 3].map(c => h('label.bat', h('input', { type: 'checkbox', checked: st.ch.includes(c), onchange: e => { st.ch = e.target.checked ? [...st.ch, c].sort() : st.ch.filter(x => x !== c); } }), h('span', `Chương ${c}`))))),
      h('label.bat', h('input', { type: 'checkbox', checked: st.yeu, onchange: e => { st.yeu = e.target.checked; } }), h('span', 'Ưu tiên câu từng làm sai và câu chưa làm')), bao,
      h('div.hang', h('button.nut.chinh.to', { type: 'button', onclick: tao }, 'Tạo đề'), dangLam ? h('a.nut', { href: '#de-tron-thi' }, 'Làm tiếp đề đang dở') : null, kho.d.e.some(e => e.id === 'tron') ? h('a.nut', { href: '#de-tron-kq' }, 'Kết quả lần trước') : null)));
  return 'Đề trộn';
};

/* ---------- ôn lại ---------- */
const canLam = () => CAU.filter(c => kho.d.a[c.id] && kho.d.a[c.id].k < .999).sort((a, b) => kho.d.a[a.id].t - kho.d.a[b.id].t);
T.onLai = (m, muc) => {
  const sai = canLam(), sao = CAU.filter(c => kho.coSao(c.id));
  const tab = chon('Ôn lại', [['#on-lai', 'Tổng quan'], ['#on-lai-sai', `Câu cần làm lại (${sai.length})`], ['#on-lai-danh-dau', `Đã đánh dấu (${sao.length})`], ['#on-lai-ke-hoach', 'Lịch ôn']], '#on-lai' + (muc ? '-' + muc : ''));
  const ds = (ten, mo, a, rong) => { VL.them(m, dauTrang(ten, mo, h('div.hang', tab))); if (!a.length) { VL.them(m, h('p.trong-rong', rong)); return; } const v = h('div'); a.dem = true; VL.them(m, v); VL.dsCau(v, a, { cau: (c, i) => ({ ten: `Câu ${i + 1}`, phu: VL.tenCau(c) }) }); };
  if (muc === 'sai') { ds('Câu cần làm lại', 'Những câu lần làm gần nhất chưa đúng, câu lâu nhất đứng trước. Làm đúng thì câu rời khỏi danh sách.', sai, 'Không còn câu nào sai. Làm thêm đề mới để tìm chỗ còn yếu.'); return 'Câu cần làm lại'; }
  if (muc === 'danh-dau') { ds('Câu đã đánh dấu', 'Bấm lại ngôi sao để bỏ đánh dấu.', sao, 'Chưa đánh dấu câu nào. Bấm ngôi sao ở góc câu hỏi để đánh dấu.'); return 'Câu đã đánh dấu'; }
  if (muc === 'ke-hoach') { VL.them(m, dauTrang('Lịch ôn', 'Chọn ngày thi và số phút mỗi ngày, trang chia bài cho từng ngày. Làm xong việc nào thì việc đó tự đánh dấu.', h('div.hang', tab)), lichOn()); return 'Lịch ôn'; }
  const s = tienDo(CAU), yeu = Object.keys(VL.DANG).map(k => [k, tienDo(VL.cauDang(k))]).filter(([, x]) => x.lam > 1 && x.diem / x.lam < .85).sort((a, b) => a[1].diem / a[1].lam - b[1].diem / b[1].lam).slice(0, 6), den = theDen();
  VL.them(m, dauTrang('Ôn lại', null, h('div.hang', tab)),
    s.lam ? h('div.chi-tiet', VL.LY.map(c => { const x = tienDo(CAU.filter(q => VL.DANG[q.dang].chuong === c.so)); return h('div.r', h('span', `Chương ${c.so}. ${c.ten}`), vach(x.dung, x.n), h('span', `đúng ${x.dung}/${x.n}`)); })) : h('p.trong-rong', 'Chưa có gì để ôn lại. Làm vài câu trước đã: ', h('a', { href: '#de-cuong' }, 'mở đề cương'), '.'),
    h('div.hang', sai.length ? h('a.nut.chinh', { href: '#on-lai-sai' }, `Làm lại ${sai.length} câu chưa đúng`) : null, h('a.nut', { href: '#the-nho' }, den ? `Ôn ${den} thẻ nhớ hôm nay` : 'Thẻ nhớ')),
    yeu.length ? h('section.muc', h('h2', 'Dạng còn yếu'), h('ul.ds', yeu.map(([k, x]) => h('li', h('a', { href: '#dang-' + k }, h('span', VL.DANG[k].ten, h('small', `đúng ${x.dung}/${x.lam} câu đã làm`)), vach(x.diem, x.lam)))))) : null,
    lichSu(), xoaHet());
  return 'Ôn lại';
};
const theDen = () => VL.THE.filter(t => { const f = kho.d.f[t.id]; return !f || f.den <= Date.now(); }).length;
const xoaHet = () => {
  const o = h('div.hang');
  const dau = () => o.replaceChildren(h('button.nut.tran', { type: 'button', onclick: () => o.replaceChildren(h('span', 'Xoá mọi câu trả lời, điểm thi, thẻ nhớ và đánh dấu? Không lấy lại được.'), h('button.nut', { type: 'button', onclick: () => { kho.xoaHet(); VL.di(); } }, 'Xoá hết'), h('button.nut', { type: 'button', onclick: dau }, 'Giữ lại')) }, 'Xoá toàn bộ tiến độ'));
  dau();
  const p = h('p.nhat', { style: 'font-size:14px' }), cap = () => { p.textContent = kho.trangThai === 'dongbo' ? 'Tiến độ được lưu vào tài khoản Claude của bạn, mở trên máy khác vẫn còn.' : 'Tiến độ được lưu ngay trong trình duyệt này.'; };
  cap(); kho.khiNoi.add(cap); VL.don.add(() => kho.khiNoi.delete(cap));
  return h('section.muc', p, o);
};

/* ---------- lịch ôn ---------- */
const lichOn = () => {
  const luu = kho.lay('lich', { ngay: '', phut: 60 }), ra = h('div'), homNay = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }, iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const iN = h('input.nhap', { type: 'date', id: 'ngay-thi', value: luu.ngay, min: iso(new Date(+homNay() + 864e5)), onchange: () => lap(true) }), sP = h('select', { id: 'phut', onchange: () => lap(true) }, [30, 45, 60, 90, 120, 180].map(p => h('option', { value: p, selected: p === luu.phut }, p + ' phút')));
  /* việc cần làm: mỗi dạng một lượt (lý thuyết + câu trong đề cương), rồi tới các đề */
  const viec = () => {
    const daBai = new Set(), a = [];
    for (const [k, d] of Object.entries(VL.DANG)) { const cau = VL.DE.dc.cau.filter(c => c.dang === k), moi = !daBai.has(d.ly); daBai.add(d.ly); a.push({ ten: `${d.ten}`, phu: `${moi ? 'đọc lý thuyết, ' : ''}${cau.length ? `làm ${cau.length} câu trong đề cương` : 'làm 3 câu cùng dạng'}`, u: '#dang-' + k, phut: (moi ? 12 : 0) + (cau.length || 3) * 2.5, nang: VL.cauDang(k).length, ch: d.chuong, xong: () => { const x = tienDo(cau.length ? cau : VL.cauDang(k)); return x.lam >= (cau.length || 3); } }); }
    return a;
  };
  const viecDe = () => VL.MA_DE.map(id => ({ ten: `${VL.tenDe(id)}: thi thử rồi chữa bài`, phu: '45 phút làm, 20 phút chữa', u: `#de-${id.slice(1)}-thi`, phut: 65, xong: () => kho.d.e.some(e => e.id === id) || tienDo(VL.DE[id].cau).lam >= 18 }));
  const lap = moi => {
    if (moi) kho.dat('lich', { ngay: iN.value, phut: +sP.value, tu: iso(homNay()) });
    const l = kho.lay('lich'); if (!l?.ngay) { ra.replaceChildren(h('p.trong-rong', 'Chọn ngày thi để lập lịch.')); return; }
    const tu = new Date((l.tu || iso(homNay())) + 'T00:00:00'), thi = new Date(l.ngay + 'T00:00:00'), so_ = Math.round((thi - tu) / 864e5);
    if (!(so_ > 0)) { ra.replaceChildren(h('p.trong-rong', 'Ngày thi đã qua. Chọn ngày khác.')); return; }
    const quy = so_ * l.phut; let a = viec(), d = viecDe(), bo = 0;
    /* thiếu thời gian: giữ các dạng hay gặp nhất, chừa khoảng ba phần mười thời gian để thi thử */
    const tong = x => x.reduce((s, v) => s + v.phut, 0), chua = quy >= 180 ? Math.max(1, Math.floor(quy * .3 / 65)) * 65 : 0;
    while (a.length > 1 && tong(a) + 30 + chua > quy) { a.splice(a.indexOf(a.reduce((x, y) => y.nang < x.nang ? y : x)), 1); bo++; }
    const soDe = kep(Math.floor((quy - tong(a) - 30) / 65), 0, 11); d = d.slice(0, soDe);
    const het = [...a, ...d, { ten: 'Xem lại câu sai, đọc bảng công thức', phu: 'ngủ sớm', u: '#on-lai-sai', phut: 30, xong: () => false }];
    const ngayCo = Array.from({ length: Math.min(so_, het.length) }, () => []), moiNgay = tong(het) / ngayCo.length; let i = 0, dem = 0;
    het.forEach((v, j) => { const con = het.length - j, cho = ngayCo.length - 1 - i; if (ngayCo[i].length && i < ngayCo.length - 1 && (dem + v.phut / 2 > moiNgay * (i + 1) || con <= cho)) i++; ngayCo[i].push(v); dem += v.phut; });
    const nay = +homNay(), buoc = so_ > het.length ? so_ / het.length : 1, TH = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
    ra.replaceChildren(h('p', { style: 'margin-bottom:12px' }, `Còn ${Math.max(0, Math.round((thi - nay) / 864e5))} ngày. ${bo ? `Thời gian ít nên lịch chỉ giữ ${a.length} dạng hay gặp nhất` : 'Lịch có đủ 25 dạng'}${soDe ? ` và ${soDe} đề thi thử` : ''}, khoảng ${Math.round(moiNgay)} phút mỗi ngày học.`),
      h('ol.lich', ngayCo.map((x, j) => { const n = new Date(+tu + Math.floor(j * buoc) * 864e5), t = +n - nay; return h('li', { class: Math.abs(t) < 36e5 * 2 ? 'nay' : t < 0 ? 'qua' : '' }, h('b', Math.abs(t) < 36e5 * 2 ? 'Hôm nay' : `${TH[n.getDay()]} ${n.getDate()}/${n.getMonth() + 1}`), h('ul', x.map(v => { const ok = v.xong(); return h('li', { class: ok ? 'xong' : '' }, h('a', { href: v.u }, v.ten), h('small', ok ? 'đã xong' : v.phu)); }))); })));
  };
  setTimeout(() => lap(false), 0);
  return h('div', h('div.hang.o-lich', h('label', { for: 'ngay-thi' }, h('span', 'Ngày thi'), iN), h('label', { for: 'phut' }, h('span', 'Mỗi ngày học'), sP)), ra);
};
})();
