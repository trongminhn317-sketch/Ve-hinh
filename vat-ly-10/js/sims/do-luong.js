/* Đo lường và an toàn: sai số, cách đặt mắt, quấn dây, con lắc, đồ thị thực nghiệm, phòng thực hành */
(() => {
const { so, sx, tx, txx, kep, R, gauss, eq, h } = VL;
const DC = { treo: ['Đồng hồ treo tường', 1, 0], tay: ['Bấm giây bằng tay', .01, .055], cong: ['Cổng quang điện', .001, .0013] };

/* ---------------- sai số ---------------- */
const trungVi = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; };
const ngoaiLai = a => { if (a.length < 3) return a.map(() => false); const m = trungVi(a), d = trungVi(a.map(x => Math.abs(x - m))); return a.map(x => Math.abs(x - m) > Math.max(4.5 * d, .06 * m)); };
VL.sim('sai-so', {
  ten: 'Đo nhiều lần và sai số', chuong: 1, tinh: true, cao: .42,
  mo: 'Mỗi chấm là một lần đo. Xem dụng cụ, số lần đo và số liệu ngoại lai ảnh hưởng tới kết quả thế nào.',
  gia: 'Bấm tay: độ trễ ngẫu nhiên phân bố chuẩn, độ lệch chuẩn $0,055\\dv{s}$. Cổng quang: $0,0013\\dv{s}$. Đồng hồ treo tường chỉ đọc được tới $1\\dv{s}$.',
  phu: ['A', 's', 'h', 'che'],
  p: { dung: ['Dụng cụ đo', 'tay', { cong: 'Cổng quang điện', tay: 'Bấm giây bằng tay', treo: 'Đồng hồ treo tường' }], T: ['Thời gian thật', .8, .2, 5, .01, 's'], n: ['Số lần đo', 5, 1, 30, 1, 'lần'], hong: ['Lần cuối bị bấm nhầm', true], bo: ['Bỏ số liệu ngoại lai khi tính', false] },
  hien: ['bo'], an: { T: p => p.A, n: p => p.A, dung: p => p.A, hong: p => p.A },
  khoi(S) {
    const p = S.p, [, dc, sg] = DC[p.dung];
    S.do1 = () => Math.max(0, Math.round((p.T + gauss() * sg + (p.dung === 'treo' ? (Math.random() - .5) : 0)) / dc) * dc);
    S.A = p.A ? p.A.slice() : Array.from({ length: p.n }, S.do1);
    if (!p.A && p.hong && p.n > 2) S.A[p.n - 1] = +(p.T * 1.5).toFixed(3);
    const g = S.k?.tg || 0, roi = S.tha_ ?? true; S.luc_ = S.A.map((_, i) => roi ? g + i * .09 : -99); S.nhanh = true; S.tha_ = false; S.keu_ = roi ? 0 : S.A.length;
  },
  do_(S, n) { const g = S.k.tg; for (let i = 0; i < n; i++) { S.A.push(S.do1()); S.luc_.push(g + i * .09); } S.nhanh = n > 1; S.keu_ = S.A.length - n; if (S.A.length > 60) { const d = S.A.length - 60; S.A = S.A.slice(d); S.luc_ = S.luc_.slice(d); S.keu_ -= d; } S.keu(S.p.dung === 'cong' ? 'bip' : 'bam', { to: .7 }); },
  lua: S => [['Đo lại từ đầu', () => { S.p.A = null; S.tha_ = true; S.d.khoi(S); S.keu('bam'); }, 'chinh'], ['Đo thêm 1 lần', () => S.d.do_(S, 1)], ['Đo thêm 10 lần', () => S.d.do_(S, 10)]],
  tinhToan(S) {
    const p = S.p, dc = p.A ? (p.h ? .001 : .01) : DC[p.dung][1], xau = ngoaiLai(S.A), a = p.bo ? S.A.filter((_, i) => !xau[i]) : S.A, n = a.length, tb = a.reduce((x, y) => x + y, 0) / n, D = a.reduce((x, y) => x + Math.abs(y - tb), 0) / n;
    return { dc, xau, a, n, tb, D, DD: D + dc, d: (D + dc) / tb * 100, c: Math.max(2, dc < .01 ? 3 : 2) };
  },
  ve(S, k) {
    const q = S.q = S.d.tinhToan(S), A = S.A, p = S.p; S.noi(q.tb ? '' : 'Đo ra 0 s: đồng hồ này chỉ đọc tới 1 s, quá thô để đo khoảng thời gian ngắn như vậy', 'hong');
    const min = Math.min(...A, q.tb - q.DD), max = Math.max(...A, q.tb + q.DD), w = Math.max(max - min, .02) * .16, rong = k.w > 640, tr = rong ? 178 : 20, Y = k.h - 62, z = kep(k.h / 340, .8, 1.200);
    k.khung(min - w, max + w, 0, 1, { deu: false, le: [10, 20, 62, tr] });
    k.canh('tn', { y: Y, ban: true, nhat: .55, o: false, ds: rong ? ['', 'ke', 'so', 'tranh'] : ['so', 'ke'], dongho: false });
    k.luoi({ deu: false, soY: false, soX: false, by: .25, day: Y });
    /* viên bi rơi lần lượt xuống, mỗi viên là một lần đo */
    const cho = S.nhanh ? 0 : .55, bay = A.map((_, i) => k.tu(S.luc_[i]) - cho), xong = bay.every(u => u > .5), cuoi = bay.reduce((a, u, i) => u > -cho ? i : a, 0), uc = bay[cuoi] + cho;
    if (rong) { /* dụng cụ đo đứng bên trái */
      const cx = 86, H = Y - 34, dang = uc < .55, gt = sx(dang ? A[cuoi] * uc / .55 : A[cuoi], q.dc < .01 ? 3 : q.dc < 1 ? 2 : 0);
      if (p.dung === 'cong' && !p.A) {
        const y1 = Y - H * .8, y2 = Y - H * .24, u = kep((uc % 1.600) / .55, 0, 1.300), yb = u < 1 ? y1 - 16 + (y2 + 12 - y1 + 16) * u * u : Y - 9; k.ph(cx - 52, Y - 8, 104, 8, { to: k.sm('#6b6684', '#8a9a96') }); k.ph(cx - 44, Y - H, 8, H, { to: k.sm('#a49dbb', '#73857f'), bo: 2 });
        for (const y of [y1, y2]) { const cat = Math.abs(yb - y) < 13; k.ph(cx - 38, y - 8, 20, 16, { to: 'q-p' }); k.ph(cx + 26, y - 8, 16, 16, { to: 'q-p' }); k.pn([[cx - 34, y + 8], [cx - 34, y + 15], [cx + 34, y + 15], [cx + 34, y + 8]], { w: 3 }); k.pd(cx - 18, y, cat ? cx - 6 : cx + 26, y, { c: '#ff3b30', w: 1.800 }); }
        k.pd(cx + 4, Y - H - 4, cx + 4, Y - H + 6, { w: 1.300 }); k.vat('bida', cx + 4, yb, 9); k.led(cx + 6, 24, gt, 18);
      } else if (p.dung === 'treo' && !p.A) {
        const y = Y - H * .5, r = 46 * z; k.pt(cx, y, r, { to: k.sm('#ffffff', '#dfe7e4'), c: k.sm('#8d6fd0', '#a99ad6'), w: 5 }); for (let i = 0; i < 12; i++) k.pt(cx + Math.sin(i * Math.PI / 6) * r * .8, y - Math.cos(i * Math.PI / 6) * r * .8, i % 3 ? 1.300 : 2.500, { to: '#4b4560', w: 0 });
        const nac = Math.floor(k.tg), g = (nac + k.duoi(S, 'giay', nac, { w: 40, z: .4 }) - nac) * Math.PI / 30; k.pd(cx, y, cx + r * .34, y - r * .3, { c: '#2d2740', w: 4 }); k.pd(cx, y, cx - r * .1, y - r * .62, { c: '#2d2740', w: 3 }); k.pd(cx, y, cx + Math.sin(g) * r * .72, y - Math.cos(g) * r * .72, { c: '#d3322f', w: 1.800 }); k.pt(cx, y, 4, { to: '#d3322f', w: 0 }); k.tam(`${gt.trim()} s`, cx, y + r + 24, { co: 17 });
      } else {
        const y = Y - H * .42, r = 42 * z, an = kep(1 - Math.min(uc, Math.abs(uc - .55)) / .12, 0, 1); k.ph(cx - 7, y - r - 15 + 5 * an, 14, 14, { to: 'q-f', bo: 3 }); k.ph(cx - 4, y - r - 6, 8, 8, { to: k.sm('#8d99b3', '#8ea2ac'), bo: 1 }); k.ps('M-3-2L5-10L12-3L4 5Z', cx + r * .72, y - r * .84, z, { to: k.sm('#8d99b3', '#8ea2ac') });
        k.pt(cx, y, r, { to: k.sm('#ffd76a', '#d9a93a'), w: 2 }); k.pt(cx, y, r * .82, { to: k.sm('#ffffff', '#eef4f1'), w: 1.400 }); for (let i = 0; i < 12; i++) { const g = i * Math.PI / 6; k.pd(cx + Math.sin(g) * r * .66, y - Math.cos(g) * r * .66, cx + Math.sin(g) * r * .76, y - Math.cos(g) * r * .76, { c: '#4b4560', w: i % 3 ? 1 : 2 }); }
        const v = dang ? A[cuoi] * uc / .55 : A[cuoi], g = v % 1 * 2 * Math.PI; k.pd(cx, y, cx + Math.sin(g) * r * .62, y - Math.cos(g) * r * .62, { c: '#d3322f', w: 2 }); k.pt(cx, y, 3.500, { to: '#d3322f', w: 0 }); k.chu(gt, cx, y + r * .36, { co: 14, dam: 700, nen: false, c: '#2a2440' });
        /* bàn tay cầm đồng hồ, ngón cái ấn nút */
        const da = k.sm('#f3c69d', '#dba77e'); k.ps('M-52 74Q-60 36-48 8Q-44-4-36 2Q-32 12-36 30L-26 44H26Q38 34 38 10Q40-2 47 2Q56 20 50 44L40 82Z', cx, y + 4, z, { to: da }); k.ps('M-40 14Q-44-22-24-46Q-10-58-2-56Q6-52-2-44Q-20-32-24-6Z', cx, y - 6 + 5 * an, z, { to: da });
      }
    }
    const a = k.X(q.tb - q.DD), b = k.X(q.tb + q.DD), X = k.X(q.tb);
    if (xong) { k.ph(a, 34, Math.max(2, b - a), Y - 34, { to: 'q-v', w: 0, bo: 0, mo: .16 }); for (const x of [a, b]) k.pd(x, 34, x, Y, { c: 'q-v', w: 1.200, dut: [4, 4] }); k.pd(X, 32, X, Y, { c: 'tim', w: 2.600 }); }
    k.ph(tr - 14, Y + 4, k.w - tr + 40, 25, { to: k.sm('#fffdf4', '#e9efe9'), bo: 3, w: 1.500 }); const bx = VL.dep(66 / k.sx); for (let i = Math.ceil((min - w) / bx * 5); i * bx / 5 <= max + w; i++) { const x = k.X(i * bx / 5); if (x > k.w) break; k.pd(x, Y + 4, x, Y + (i % 5 ? 9 : 13), { c: '#4b4560', w: i % 5 ? 1 : 1.600 }); if (i % 5 === 0 && x > tr - 2 && x < k.w - 12) k.chu(so(i * bx / 5, 3) + (x > k.w - 90 ? ' s' : ''), x, Y + 20, { co: 13, nen: false, c: '#3a3450', dam: 600 }); }
    if (!p.A) { const t = k.X(p.T); k.pd(t, 56, t, Y, { c: 'q-fa', w: 2, dut: [6, 5] }); k.chu(`thật ${so(p.T, 2)} s`, t, 50, { co: 13, dam: 600 }); }
    const cot = {}, r = A.length > 24 ? 6 : 8.500;
    A.forEach((x, i) => {
      const u = bay[i]; if (u <= 0) return; const px = Math.round(k.X(x) / (r * 1.700)), j = cot[px] = (cot[px] || 0) + 1, y1 = Y - r - (j - 1) * r * 1.950, xx = k.X(x), T = .32, y = u < T ? y1 - (y1 + 20) * (1 - (u / T) ** 2) : y1 - Math.max(0, 260 * (u - T) - 1500 * (u - T) ** 2); if (u > T && i >= S.keu_) { S.keu_ = i + 1; S.keu('leng', { to: .3, cao: .8 + Math.random() * .4 }); }
      const xau = q.xau[i] && xong; k.cau_(xx, y, r, xau ? '#fff0ec' : '#d3e6ff', xau ? k.m('nen') : k.m('q-v'), xau ? k.m('q-ms') : k.sm('#164f9e', '#2a5f9e')); if (xau) { k.pt(xx, y, r + 2.500, { c: 'do', w: 2 }); k.chu('ngoại lai', xx, y - 22, { co: 13, dam: 600, c: 'do' }); if (p.bo) k.pd(xx - 11, y + 11, xx + 11, y - 11, { c: 'do', w: 3 }); }
    });
    if (xong) { k.tam(`trung bình ${so(q.tb, 4)} s`, X, 20); k.chu(`dải kết quả ± ${so(q.DD, 4)} s`, kep((a + b) / 2, tr + 70, k.w - 90), Y + 46, { co: 13, dam: 600 }); }
  },
  doc(S) { const q = S.q, p = S.p, r = [['Số lần dùng', q.n, 'lần'], ['Trung bình $\\overline t$', so(q.tb, 4), 's'], ['Sai số $\\Delta t$', so(q.DD, 4), 's'], ['Sai số tỉ đối', q.tb ? so(q.d, 2) : 'không tính được', q.tb ? '%' : '']]; if (p.s) r.push(['Tốc độ $s/\\overline t$', so(p.s / q.tb, 3), 'm/s']); if (p.h) r.push(['$g=2h/\\overline t^2$', so(2 * p.h / q.tb ** 2, 2), 'm/s²']); else if (!p.A) r.push(['Lệch so với thật', so(Math.abs(q.tb - p.T) / p.T * 100, 2), '%']); return r; },
  toan(S) { const q = S.q, m = q.a.slice(0, q.n > 4 ? 3 : 4); return [['Giá trị trung bình', R`\tb t=\dfrac{${m.map(x => tx(x, 3)).join('+')}${q.n > 4 ? '+\\dots' : ''}}{${q.n}}${eq(q.tb, 4)}\dv{s}`], ['Sai số ngẫu nhiên', R`\tb{\Delta t}=\dfrac{\sum|\tb t-t_i|}{n}${eq(q.D, 4)}\dv{s}`], ['Cộng sai số dụng cụ', R`\Delta t=${tx(q.D, 4)}+${tx(q.dc, 3)}${eq(q.DD, 4)}\dv{s}`], ['Kết quả', R`t=${txx(q.tb, q.c)}\pm${txx(Math.max(q.DD, 10 ** -q.c), q.c)}\dv{s}`]]; },
  thu: [['Đo tay hay cổng quang?', { dung: 'cong', T: .45, n: 12, hong: false }, 'Các chấm dồn sát nhau: dụng cụ tự động không có độ trễ của tay. Đổi sang bấm tay để so độ tản.'], ['Đo 1 lần hay 20 lần?', { dung: 'tay', T: 1.1, n: 20, hong: false }, 'Từng lần đo lệch lung tung nhưng trung bình của 20 lần thường rất gần giá trị thật.'], ['Một lần bấm nhầm', { dung: 'tay', T: .8, n: 4, hong: true }, 'Bật "Bỏ số liệu ngoại lai" rồi tắt đi: chỉ một số liệu sai cũng kéo trung bình lệch hẳn.']]
});

/* ---------------- đặt mắt, quấn dây, cân lệch số 0 ---------------- */
VL.sim('thuoc', {
  ten: 'Đọc thước cho đúng', chuong: 1, tinh: true, che: 'che', cao: .5,
  mo: 'Kéo con mắt lệch sang bên để thấy số đọc sai đi, quấn dây nhiều vòng để giảm sai số, chỉnh cân về 0.',
  p: { che: ['Tình huống', 'mat', { mat: 'Đặt mắt', quan: 'Quấn dây', can: 'Cân lệch số 0' }], x: ['Vị trí mắt', 9.5, 0, 14, .1, 'cm'], L: ['Chiều dài thật', 6.4, 2, 10, .1, 'cm'], n: ['Số vòng dây', 1, 1, 30, 1, 'vòng'], d: ['Đường kính dây thật', .8, .3, 20, .01, 'mm'], m: ['Khối lượng thật', 150, 20, 400, 5, 'g'], lech: ['Kim lệch lúc chưa đặt vật', 20, -40, 40, 5, 'g'] },
  an: { x: p => p.che !== 'mat', L: p => p.che !== 'mat', n: p => p.che !== 'quan', d: p => p.che !== 'quan', m: p => p.che !== 'can', lech: p => p.che !== 'can' },
  khoi(S) { S.ds = S.ds || []; if (S.cheCu !== S.p.che) { S.ds = []; S.luc = null; S.duoi_ = {}; S.cheCu = S.p.che; } },
  lua(S) { return S.p.che === 'mat' ? [['Đặt mắt vuông góc', () => S.dat('x', S.p.L)], ['Đọc 10 lần, mắt đặt tuỳ ý', () => { S.mat_ = Array.from({ length: 10 }, () => kep(S.p.L + gauss() * 2.4, .2, 13.8)); S.ds = S.mat_.map(x => S.p.L + (S.p.L - x) * .09); S.luc = S.k.tg; S.nghe = 0; }]] : S.p.che === 'can' ? [['Chỉnh kim về 0', () => { S.dat('lech', 0); S.keu('kep_'); }, 'chinh'], ['Cân 5 lần', () => { S.ds = Array.from({ length: 5 }, () => S.p.m + S.p.lech + gauss() * .6); S.luc = S.k.tg; S.nghe = 0; }]] : [['Quấn 20 vòng', () => S.dat('n', 20)]]; },
  ve(S, k) {
    const p = S.p, c = k.c, u = k.tu(S.luc);
    if (p.che === 'mat') {
      const s = (k.w - 40) / 14, X = x => 20 + x * s, Y = k.h * (k.h < 300 ? .7 : .74), day = k.h * .13, H = k.h * .5, e = .09 * H / (1 - .09), lan = S.ds.length && u < 10 * .32 ? Math.floor(u / .32) : 99, xm = k.duoi(S, 'mat', lan < 10 ? S.mat_[lan] : p.x, { w: lan < 10 ? 26 : 60, z: 1 });
      S.doc_ = p.L + (p.L - p.x) * e / H; const dv = p.L + (p.L - xm) * e / H, dung = Math.abs(dv - p.L) < .03;
      if (lan < 10 && S.nghe <= lan) { S.nghe = lan + 1; S.keu('tik', { cao: 1 + lan * .06 }); }
      k.canh('lop', { y: Y - 26, ban: true, nhat: .42, khau: false, quat: false, phan: false });
      k.ph(8, Y, k.w - 16, 44, { to: k.sm('#ffe3a6', '#cfa964'), bo: 4 }); k.ph(8, Y + 36, k.w - 16, 8, { to: 'rgba(120,70,20,.18)', w: 0, bo: 3 });
      for (let i = 0; i <= 140; i++) { const x = X(i / 10); k.pd(x, Y, x, Y + (i % 10 ? i % 5 ? 7 : 11 : 16), { c: '#3a2f2a', w: i % 10 ? 1 : 1.500 }); if (i % 10 === 0) k.chu(i / 10, x, Y + 28, { co: 13, nen: false, c: '#3a2f2a', dam: 600 }); }
      const yt = Y - e, d5 = day * .5, dau = X(p.L) - day * .55; k.bong(X(p.L / 2), Y + 1, X(p.L) / 2, 0, .02);
      k.ph(X(0) - 2, yt - d5, 9, d5, { to: k.sm('#f59bb0', '#c97a8d'), bo: 3 }); k.ph(X(0) + 6, yt - d5, 11, d5, { to: k.sm('#c9d1e0', '#93a3b0'), bo: 0 }); k.pn([[X(0) + 17, yt], [dau, yt], [dau, yt - d5], [X(0) + 17, yt - d5]], { to: k.sm('#ffc93c', '#d9a93a'), kin: true }); k.pd(X(0) + 17, yt - d5 * .66, dau, yt - d5 * .66, { c: 'rgba(255,255,255,.7)', w: d5 * .14 }); k.pd(X(0) + 17, yt - d5 * .33, dau, yt - d5 * .33, { c: 'rgba(120,70,20,.35)', w: 1.200 });
      k.pn([[dau, yt], [X(p.L), yt - d5 * .02], [dau, yt - d5]], { to: '#f0d3a4', kin: true }); k.pn([[X(p.L) - day * .16, yt - d5 * .01], [X(p.L), yt], [X(p.L) - day * .16, yt - d5 * .29]], { to: '#3a3344', w: 1, kin: true }); k.pd(X(0), yt, X(0), Y, { c: 'nhat', w: 1, dut: [3, 3] });
      const mx = X(xm), my = yt - H * .86, rx = X(dv);
      k.pd(X(p.L), yt, X(p.L), Y, { c: 'q-fa', w: 2, dut: [4, 4] }); c.save(); c.lineCap = 'round'; k.pd(mx, my + 14, rx, Y, { c: dung ? 'q-fa' : 'q-ms', w: 7, mo: .16 }); k.pd(mx, my + 14, rx, Y, { c: dung ? 'q-fa' : 'q-ms', w: 2, dut: [10, 7] }); c.restore(); k.pt(rx, Y, 5 + Math.sin(k.tg * 5), { to: dung ? 'q-fa' : 'q-ms', w: 1.200 });
      /* con mắt nhìn theo đầu bút chì, thỉnh thoảng chớp */
      const nham = !k.mini && k.tg % 3.700 < .14 ? .12 : 1, da = k.sm('#f7d3b1', '#d9a883'), nx = kep((p.L - xm) * .9, -7, 7); k.pe(mx, my, 34, 25, { to: da, w: 0 }); c.save(); c.translate(mx, my); c.scale(1, nham); k.ps('M-24 0Q0-21 24 0Q0 21-24 0Z', 0, 0, 1, { to: '#ffffff', w: 2 }); c.save(); c.clip(new Path2D('M-24 0Q0-21 24 0Q0 21-24 0Z')); k.pt(nx, 3, 9.500, { to: '#7a4a2c', w: 1.200 }); k.pt(nx, 3.500, 4.800, { to: '#1d1420', w: 0 }); k.pt(nx - 3, 0, 2.400, { to: '#ffffff', w: 0 }); c.restore(); c.restore(); k.ps('M-22-7L-28-13M-13-13L-17-20M0-16V-24M13-13L17-20M22-7L28-13', mx, my, 1, { w: 1.800 }); k.ps('M-26-29Q-2-41 25-28', mx, my + (dung ? -3 : 0), 1, { w: 4, c: k.sm('#33262b', '#241b22') });
      k.tam(`đọc được ${so(dv, 2)} cm`, rx, Y + 58 > k.h - 8 ? Y - 14 : Y + 60, { co: 15 }); if (dung && lan > 9) k.chu('đọc đúng', mx + 40, my, { can: mx > k.w - 110 ? 'right' : 'left', dam: 700, c: 'la' });
      S.ds.forEach((x, i) => { if (i <= lan) k.pt(X(x), Y - 6, 3.800, { to: 'q-ms', c: 'nen', w: 1 }); });
      k.tay('mat', mx, my - 46 < 14 ? my + 32 : my - 46, (_, __, px) => S.dat('x', (px - 20) / s));
    } else if (p.che === 'quan') {
      const nv = k.duoi(S, 'vong', p.n, { w: 7, z: 1, dau: Math.min(1, p.n) }), n = Math.max(1, Math.round(nv)), dang = Math.abs(nv - p.n) > .25, tong = p.n * p.d, dai = Math.max(20, tong * 1.250), s = (k.w - 40) / dai, X = x => 20 + x * s, Y = k.h * .62, L = Math.max(1, Math.round(tong)), bi = p.d >= 5; S.L = L;
      if (S.nQ !== n) { if (S.nQ != null) S.keu(bi ? 'leng' : 'tik', { to: .5, cao: .8 + n * .02 }); S.nQ = n; }
      k.canh('xuong', { y: Y - 22, ban: true, nhat: .3, xt: .3, xd: .55 }); k.ph(8, Y, k.w - 16, 46, { to: k.sm('#dfe6f0', '#b9c8d2'), bo: 4 }); const cb = dai > 90 ? 5 : 1;
      for (let i = 0; i <= dai; i += cb) { const x = X(i); k.pd(x, Y, x, Y + (i % 10 ? i % 5 ? 8 : 12 : 18), { c: '#2e2a40', w: i % 10 ? 1 : 1.500 }); if (i % 10 === 0) k.chu(i + 10 > dai ? i + ' mm' : i, x, Y + 31, { co: 13, nen: false, c: '#2e2a40', dam: 600 }); }
      const r = p.d / 2 * s, hp = Math.max(12, r * 1.500), yl = Y - r * 2 - 2;
      if (!bi) { /* bút chì nằm ngang, dây đồng quấn sát nhau */
        const xb = X(tong) + 34; k.ph(X(0) - 14, yl - hp * .2, xb - X(0) + 14, hp, { to: k.sm('#ffc93c', '#d9a93a'), bo: 3 }); k.pd(X(0) - 12, yl + hp * .1, xb, yl + hp * .1, { c: 'rgba(255,255,255,.6)', w: 2 }); k.pn([[xb, yl - hp * .2], [xb + hp * .9, yl + hp * .3], [xb, yl + hp * .8]], { to: '#f0d3a4', kin: true });
        for (let i = 0; i < n; i++) { const x = X(p.d * (i + .5)); c.save(); c.beginPath(); c.roundRect(x - r, yl - hp * .2 - r * .9, r * 2, hp + r * 1.800, r); const g = c.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#8a4a1e'); g.addColorStop(.4, '#ffbf8a'); g.addColorStop(1, '#a85c28'); c.fillStyle = g; c.fill(); c.lineWidth = r > 3 ? 1.200 : .6; c.strokeStyle = '#5b2d10'; c.stroke(); c.restore(); }
        const xc = X(p.d * (n - .5)), g = dang ? k.tg * 22 : 1.200, a = [xc + 16 + Math.sin(g) * 6, yl - 46 - Math.cos(g) * 22]; k.ps(`M${xc} ${yl - hp * .2}Q${xc + 22} ${yl - 26} ${a[0]} ${a[1]}`, 0, 0, 1, { c: '#c87137', w: Math.max(1.500, Math.min(3, r)) }); if (dang) k.ps('M-13 6Q-15-6-4-9L5-7Q12-3 8 5L0 11Z', a[0] + 6, a[1] - 5, 1.200, { to: k.sm('#f3c69d', '#dba77e') });
      } else { k.ph(X(0) - 8, Y - r * 2.600, 8, r * 2.600, { to: k.sm('#6b6684', '#8a9a96'), bo: 2 }); for (let i = 0; i < n; i++) k.vat('bida', X(p.d * (i + .5)), Y - r - 1, r); }
      const yt = Math.max(34, yl - (bi ? 20 : hp * .2 + r) - 34); k.pd(X(L), yt + 12, X(L), Y, { c: 'q-ms', w: 2, dut: [5, 4] }); k.tam(`đọc L = ${L} mm`, X(L), yt, { co: 15 });
      k.chu(`${p.n} ${bi ? 'viên' : 'vòng'} × ${so(p.d, 2)} mm`, kep(X(tong / 2), 70, k.w - 70), Y + 62 < k.h ? Y + 62 : k.h - 10, { co: 13, dam: 600 });
    } else {
      const X = k.w * .5, Y = k.h * .64, r = Math.min(k.h * .275, k.w * .25), g = v => (-135 + v / 500 * 270) * Math.PI / 180, chi = p.m + p.lech; S.chi = chi;
      /* mỗi lần cân: nhấc quả lên rồi đặt xuống, kim lắc rồi đứng yên */
      const lan = S.ds.length ? Math.floor(u / 1.150) : 99, v = u % 1.150, tren = lan < 5 ? v < .3 ? Math.sin(v / .3 * Math.PI / 2) : v < .55 ? 1 : v < .72 ? 1 - ((v - .55) / .17) ** 2 : 0 : 0, dat = lan < 5 && S.nghe <= lan && v > .72; if (dat) { S.nghe = lan + 1; S.keu('dat_', { to: .45 }); }
      const nang = lan < 5 && v < .72, kim = k.duoi(S, 'kim', nang && v > .04 ? p.lech : chi, { w: 21, z: .16 }), lun = k.duoi(S, 'lun', nang ? 0 : 1, { w: 24, z: .22 }) * 6, yd = Y - r * 1.520 + lun;
      k.canh('bep', { y: Y + r * .98, nhat: .24 }); k.bong(X, Y + r * 1.120, r * .9, 0, .1); k.ps('M-62 0L-46-26H46L62 0Q62 8 54 8H-54Q-62 8-62 0Z', X, Y + r * 1.060, r / 86, { to: k.sm('#d9482b', '#b04a34') });
      k.ps('M-70-4H70Q62 14 42 14H-42Q-62 14-70-4Z', X, yd, r / 92, { to: k.sm('#e7ecf4', '#a9bac4') }); k.pd(X, yd + 12, X, Y - r, { w: 9, c: 'muc' }); k.pd(X, yd + 12, X, Y - r, { w: 6, c: 'v-kl' }); k.pt(X, Y, r, { to: k.sm('#e2543a', '#b04a34'), w: 2.500 }); k.pt(X, Y, r * .9, { to: k.sm('#fffdf6', '#eaf0ea'), w: 1.500 });
      const R = r * .88; for (let i = 0; i <= 50; i++) { const a = g(i * 10), l = i % 5 ? 6 : 11; k.pd(X + Math.sin(a) * (R - 3), Y - Math.cos(a) * (R - 3), X + Math.sin(a) * (R - 3 - l), Y - Math.cos(a) * (R - 3 - l), { c: '#3a3450', w: i % 5 ? 1 : 1.800 }); if (i % 10 === 0) k.chu(i * 10, X + Math.sin(a) * (R - 27), Y - Math.cos(a) * (R - 27), { co: 13, nen: false, c: '#3a3450', dam: 600 }); }
      const a0 = g(p.lech), s0 = Math.sin(a0); k.pd(X, Y, X + s0 * R * .8, Y - Math.cos(a0) * R * .8, { c: '#8b849f', w: 1.800, dut: [4, 4] }); k.chu('kim lúc trống', X + s0 * (r + 8), Y - Math.cos(a0) * (r + 8), { co: 13, dam: 600, can: s0 < -.3 ? 'right' : s0 > .3 ? 'left' : 'center' });
      const a = g(kim); k.pn([[X - Math.cos(a) * 4 - Math.sin(a) * 14, Y - Math.sin(a) * 4 + Math.cos(a) * 14], [X + Math.sin(a) * R * .84, Y - Math.cos(a) * R * .84], [X + Math.cos(a) * 4 - Math.sin(a) * 14, Y + Math.sin(a) * 4 + Math.cos(a) * 14]], { to: '#d3322f', w: 1, kin: true }); k.pt(X, Y, 6, { to: '#3a3450', w: 0 });
      /* quả táo */
      const yo = yd - 3 - tren * 46, zt = kep(.72 + p.m / 700, .75, 1.300) * r / 100; k.ps('M0-52C-8-60-38-62-40-30C-41-8-22 2-10 0Q0-3 10 0C22 2 41-8 40-30C38-62 8-60 0-52Z', X, yo, zt, { to: k.sm('#e8462f', '#c8432f') }); k.ps('M-28-42Q-24-52-14-51', X, yo, zt, { c: 'rgba(255,255,255,.75)', w: 4 }); k.ps('M0-50Q0-62 7-68', X, yo, zt, { w: 3.500, c: '#6b4a2f' }); k.ps('M4-60Q18-74 28-60Q14-52 4-60Z', X, yo, zt, { to: k.sm('#6fb55a', '#4f9150') }); k.chu(`${so(p.m)} g`, X, yo - 28 * zt, { co: 14, dam: 700, nen: false, c: '#ffffff' });
      const xp = X + r + 14; if (k.w - xp > 118) k.tam(`cân chỉ ${so(chi)} g`, xp + 60, Y - r * .7, { co: 15 }); else { k.chu('cân chỉ', (X + r + k.w) / 2 + 4, Y - r * .95, { co: 13, dam: 600 }); k.chu(`${so(chi)} g`, (X + r + k.w) / 2 + 4, Y - r * .95 + 19, { dam: 700, co: 15 }); }
      S.ds.forEach((v, i) => { if (i < S.nghe || u > 6) k.chu(`lần ${i + 1}: ${so(v, 1)} g`, 14, 24 + i * 20, { can: 'left', co: 13, dam: 600 }); });
    }
  },
  doc(S) { const p = S.p; if (p.che === 'mat') return [['Số đọc', so(S.doc_, 2), 'cm'], ['Chiều dài thật', so(p.L, 2), 'cm'], ['Lệch', so(S.doc_ - p.L, 2), 'cm'], ...(S.ds.length ? [['Trung bình 10 lần', so(S.ds.reduce((a, b) => a + b, 0) / S.ds.length, 2), 'cm']] : [])]; if (p.che === 'quan') return [['Đọc trên thước', S.L, 'mm'], ['Đường kính tính ra', so(S.L / p.n, 3), 'mm'], ['Sai số $\\Delta d$', so(.5 / p.n, 3), 'mm'], ['Sai số tỉ đối', so(.5 / S.L * 100, 1), '%']]; return [['Cân chỉ', so(S.chi), 'g'], ['Khối lượng thật', so(p.m), 'g'], ['Lệch mỗi lần', so(p.lech), 'g'], ...(S.ds.length ? [['Trung bình 5 lần', so(S.ds.reduce((a, b) => a + b, 0) / 5, 1), 'g']] : [])]; },
  toan(S) { const p = S.p; if (p.che === 'mat') return [['Mắt lệch bên phải thì đọc thiếu, lệch bên trái thì đọc dư. Mỗi lần đặt mắt một khác nên số đọc tản hai phía: sai số ngẫu nhiên.', '']]; if (p.che === 'quan') return [['Đo cả cuộn rồi chia cho số vòng', R`d=\dfrac Ln=\dfrac{${S.L}}{${p.n}}${eq(S.L / p.n, 3)}\dv{mm}`], ['Sai số của thước cũng được chia ra', R`\Delta d=\dfrac{0,5}{${p.n}}${eq(.5 / p.n, 3)}\dv{mm}`], ['Sai số tỉ đối', R`\delta d=\dfrac{0,5}{${S.L}}\cdot100\%${eq(50 / S.L, 1)}\%`]]; return [['Lần cân nào cũng lệch đúng chừng đó', R`m_{\text{đọc}}=m+${p.lech < 0 ? `(${p.lech})` : p.lech}=${tx(S.chi)}\dv{g}`], ['Đây là sai số hệ thống: cân thêm bao nhiêu lần cũng không hết. Phải chỉnh kim về 0 trước khi cân, hoặc trừ đi độ lệch.', '']]; },
  thu: [['Mắt lệch', { che: 'mat', x: 13 }, 'Kéo con mắt về ngay trên đầu bút chì để số đọc đúng.'], ['Một vòng hay hai mươi vòng', { che: 'quan', n: 20, d: .8 }, 'Sai số tỉ đối giảm 20 lần so với đo một sợi.'], ['Cân chưa chỉnh về 0', { che: 'can', lech: 20 }, 'Cân 5 lần: lần nào cũng thừa 20 g. Lấy trung bình không cứu được sai số hệ thống.']]
});

/* ---------------- con lắc ---------------- */
VL.sim('con-lac', {
  ten: 'Bấm giờ con lắc', chuong: 1, song: true, cao: .56, toc: false, nut: 'Cho dao động',
  mo: 'Tự tay bấm đồng hồ cho 1 dao động rồi cho 10 dao động, xem sai số của chính bạn.',
  gia: 'Con lắc đơn dây dài $l$, thả ở góc nhỏ, giải phương trình $\\ddot\\theta=-\\dfrac gl\\sin\\theta$.',
  p: { l: ['Chiều dài dây', 1, .3, 2, .05, 'm'], n: ['Đo bao nhiêu dao động', 1, 1, 20, 1, 'lần'], g: ['Gia tốc $g$', 9.8, 1.6, 12, .1, 'm/s²'] },
  anh: { t: .3 },
  khoi(S) { S.a = .21; S.w = 0; S.dem = 0; S.do = null; S.kq = S.kq || []; S.T = 2 * Math.PI * Math.sqrt(S.p.l / S.p.g) * (1 + .21 ** 2 / 16); },
  doi(S) { S.T = 2 * Math.PI * Math.sqrt(S.p.l / S.p.g) * (1 + .21 ** 2 / 16); S.do = null; S.a = .21; S.w = 0; },
  buoc(S, dt) { const f = a => -S.p.g / S.p.l * Math.sin(a), a0 = S.a, w0 = S.w; S.w += f(a0 + w0 * dt / 2) * dt; S.a += (w0 + S.w) / 2 * dt; if (w0 > 0 && S.w <= 0 && S.do) { S.dem++; S.keu(S.dem === S.p.n ? 'bip' : 'tik', { to: S.dem === S.p.n ? .9 : .7, cao: S.dem === S.p.n ? 1.300 : 1 }); } if (a0 * S.a < 0) S.keu('nem', { to: .12, cao: 1.200 }); if (S.do) S.do.t += dt; },
  lua(S) {
    return [[S.do ? `Dừng khi đủ ${S.p.n} dao động` : 'Bấm giờ khi quả nặng ở biên phải', () => { S.bam_ = S.k.tg; S.keu('kep_', { cao: 1.400 }); if (S.do) { const T = S.do.t / S.p.n; S.kq.unshift({ n: S.p.n, t: S.do.t, T, e: Math.abs(T - S.T) / S.T * 100 }); S.kq = S.kq.slice(0, 6); S.do = null; S.noi(`T = ${so(S.kq[0].t, 2)} : ${S.p.n} = ${so(T, 3)} s, lệch ${so(S.kq[0].e, 1)}%`, S.kq[0].e < 3 ? 'dat' : ''); } else { S.do = { t: 0 }; S.dem = 0; S.noi(''); } }, 'chinh'],
      ['Máy giả làm người bấm 6 lần', () => { S.do = null; S.kq = Array.from({ length: 6 }, () => { const t = S.T * S.p.n + gauss() * .12, T = t / S.p.n; return { n: S.p.n, t, T, e: Math.abs(T - S.T) / S.T * 100 }; }); }]];
  },
  ve(S, k) {
    const D0 = k.h - 38, X = k.w * (k.nho ? .42 : .46), Y = 30, L = (D0 - Y - 40) * (.42 + .58 * S.p.l / 2), x = X + Math.sin(S.a) * L * 1.900, y = Y + Math.cos(S.a) * L, u = k.tu(S.bam_);
    k.canh('tn', { y: D0, ds: k.nho ? ['ke', '', 'so'] : ['so', '', 'tranh', 'ke'], dongho: false, hat: 5 });
    /* giá treo, thước đo góc và vệt chuyển động */
    k.ph(X - 118, D0 - 7, 96, 8, { to: k.sm('#6b6684', '#8a9a96'), bo: 3 }); k.ph(X - 76, Y - 12, 9, D0 - Y + 8, { to: k.sm('#a49dbb', '#73857f'), bo: 2 }); k.ph(X - 86, Y - 9, 108, 9, { to: k.sm('#8d99b3', '#8ea2ac'), bo: 3 }); k.ph(X - 6, Y - 4, 12, 10, { to: 'q-p', bo: 2 });
    k.pd(X, Y + 6, X, Y + L + 22, { c: 'nhat', w: 1.200, dut: [5, 5] }); const e = .21 * 1.900 * L; k.c.save(); k.c.beginPath(); for (let i = -10; i <= 10; i++) { const g = i * .021; k.c.lineTo(X + Math.sin(g) * L * 1.900, Y + Math.cos(g) * L + 21); } k.c.lineWidth = 1.500; k.c.strokeStyle = k.m('nhat'); k.c.stroke(); k.c.restore();
    for (let i = 7; i > 0; i--) { const g = S.a - S.w * i * .016; k.pt(X + Math.sin(g) * L * 1.900, Y + Math.cos(g) * L, 14 - i * .6, { to: 'q-f', w: 0, mo: .05 + .02 * (7 - i) }); }
    k.bong(x, D0 + 5, 15, D0 - y); k.pd(X, Y + 4, x, y, { w: 1.800 }); k.pt(x, y - 15, 3.500, { w: 1.600 }); k.cau_(x, y, 15, '#ffd2a8', '#e0701f', '#8f3f0c');
    const yb = Y + Math.cos(.21) * L + 24, bien = Math.abs(S.w) < .16 && S.a > .15; k.pd(X + e, yb, X + e, yb + 11, { c: 'tim', w: bien ? 5 : 2.500 }); k.chu('biên phải', X + e, Math.min(D0 - 8, yb + 24), { co: 13, dam: bien ? 700 : 500, c: bien ? 'tim' : 'muc' });
    k.chu(`l = ${so(S.p.l, 2)} m`, X - 8, Y + L * .42, { can: 'right', co: 13, dam: 600 });
    /* bạn học sinh bấm giờ, đầu gật theo quả nặng */
    const H = Math.min(k.h * (k.nho ? .5 : .62), 196), xn = k.w - (k.nho ? 44 : 92), an = u < .16 ? 1 : 0; if (k.w > 340) { const g = k.nguoi(xn, D0 + 10, H, { f: true, do_: 'hs', nu: true, dau: -S.a * 30, goc: [0, [-14, -8], [52, 132 + an * 10], [-7, -5], [7, 5]], mat: S.do ? 'ngac' : S.kq[0]?.e < 3 ? 'vui' : undefined }); const [hx, hy] = g.tay[1]; k.pt(hx - 1, hy - 7, 9.500, { to: k.sm('#ffd76a', '#d9a93a'), w: 1.600 }); k.ph(hx - 3, hy - 21 + an * 3, 5, 5, { to: 'q-f', w: 1, bo: 1 }); const v = (S.do ? S.do.t : 0) * Math.PI * 2; k.pd(hx - 1, hy - 7, hx - 1 + Math.sin(v) * 7, hy - 7 - Math.cos(v) * 7, { c: '#d3322f', w: 1.600 }); }
    k.led(k.w - 14, 36, sx(S.do ? S.do.t : S.kq[0]?.t || 0, 2), 26, { can: 'right' }); if (S.do) k.tam(`${S.dem} dao động`, k.w - 68, 76, { co: 14 });
  },
  doc: S => [['Chu kì thật', sx(S.T, 3), 's'], ['Đang đo', S.p.n, 'dao động'], ['Trễ tay 0,2 s gây sai', so(.2 / S.p.n / S.T * 100, 1), '%']],
  toan: S => [['Sai số phản xạ $\\Delta t$ như nhau, chia cho số dao động', R`\Delta T=\dfrac{\Delta t}{n}=\dfrac{0,2}{${S.p.n}}${eq(.2 / S.p.n, 3)}\dv{s}`], ['Chu kì', R`T=\dfrac tn,\qquad T_{\text{thật}}=2\pi\sqrt{\dfrac lg}=${tx(S.T, 3)}\dv{s}`]],
  bang: S => S.kq.length ? { ten: 'Các lần đo gần đây', dau: ['Số dao động', '$t$ (s)', '$T=t/n$ (s)', 'Lệch'], hang: S.kq.map(q => [q.n, sx(q.t, 2), sx(q.T, 3), so(q.e, 1) + ' %']) } : null,
  thu: [['Đo 1 dao động', { n: 1 }, 'Bấm bắt đầu và kết thúc chỉ cách nhau khoảng 2 s: tay chậm 0,2 s đã sai 10%.'], ['Đo 10 dao động', { n: 10 }, 'Tay vẫn chậm chừng ấy, nhưng chia cho 10 nên chu kì chỉ sai khoảng 1%.']]
});

/* ---------------- vẽ đường thẳng qua điểm đo ---------------- */
VL.sim('khop', {
  ten: 'Kẻ đồ thị qua các điểm đo', chuong: 1, tinh: true, cao: .6,
  mo: 'Kéo hai đầu đường thẳng cho nó đi gần mọi điểm đo nhất. Độ dốc cho biết khối lượng của xe.',
  gia: 'Số liệu tạo từ định luật II Newton $a=F/m$ với $m=0,5\\dv{kg}$, cộng nhiễu ngẫu nhiên. Tổng bình phương độ lệch càng nhỏ, đường càng khớp.',
  p: { nhieu: ['Độ nhiễu của phép đo', 1, 0, 3, .1, ''], gap: ['Nối gấp khúc', false], lech: ['Hiện độ lệch từng điểm', true] }, hien: ['gap', 'lech'],
  khoi(S) { if (!S.goc) S.goc = Array.from({ length: 7 }, gauss); S.d_ = S.goc.map((e, i) => [(i + 1) * .5, Math.max(.05, (i + 1) + e * .34 * S.p.nhieu)]); S.a0 = S.a0 ?? 1.4; S.a1 = S.a1 ?? 6.2; const n = 7, mx = S.d_.reduce((a, b) => a + b[0], 0) / n, my = S.d_.reduce((a, b) => a + b[1], 0) / n, k = S.d_.reduce((a, b) => a + (b[0] - mx) * (b[1] - my), 0) / S.d_.reduce((a, b) => a + (b[0] - mx) ** 2, 0); S.tot = [k, my - k * mx]; },
  lua: S => [['Đo lại bộ số liệu', () => { S.goc = null; S.d.khoi(S); S.luc = S.k.tg; S.nghe = 0; }], ['Đường khớp tốt nhất', () => { S.a0 = S.tot[1]; S.a1 = S.tot[0] * 4 + S.tot[1]; S.keu('loxo', { to: .8 }); }]],
  sai: (S, a, b) => S.d_.reduce((t, [x, y]) => t + (y - a * x - b) ** 2, 0),
  ve(S, k) {
    k.khung(-.35, 4.250, -.7, 9.200, { deu: false, le: [14, 14, 30, 26] }); k.luoi({ deu: false, bx: 1, by: 2, dv: 'N', dvy: 'm/s²' }); k.d(-.35, 0, 4.250, 0, {}); k.d(0, -.7, 0, 9.200, {}); k.chu('F', k.w - 14, k.Y(0) - 12, { dam: 700 }); k.chu('a', k.X(0) + 14, 14, { dam: 700 });
    const a0 = k.duoi(S, 'a0', S.a0, { w: k.dangKeo ? 90 : 13, z: k.dangKeo ? 1 : .32 }), a1 = k.duoi(S, 'a1', S.a1, { w: k.dangKeo ? 90 : 13, z: k.dangKeo ? 1 : .32 }), s = (a1 - a0) / 4, y = x => a0 + s * x, u = k.tu(S.luc);
    /* xe trên ray: kéo bằng lực 2 N, gia tốc đúng bằng độ dốc của bạn nhân 2 */
    if (!k.mini && k.w > 560) { const X0 = k.X(2.300), X1 = k.w - 78, Yr = k.Y(.62), T = Math.sqrt(2 * (X1 - X0 - 74) / kep(s * 2 * 26, 8, 400)), t = k.tg % (T + .7), d = Math.min(1, t / T) ** 2 * (X1 - X0 - 74); k.ph(X0 - 8, Yr, X1 - X0 + 14, 5, { to: 'v-kl', w: 1.200 }); k.xe(X0 + 27 + d, Yr, 46, { loai: 'xelan', to: 'q-a', quay: d / 4, bong: false }); k.pd(X0 + 50 + d, Yr - 9, X1, Yr - 9, { w: 1.300 }); k.pt(X1, Yr - 5, 5, { to: 'nen', w: 1.400 }); k.pd(X1 + 5, Yr - 5, X1 + 5, Yr + 10 + d * .08, { w: 1.300 }); k.quaCan(X1 + 5, Yr + 26 + d * .08, .5, ''); k.chu('kéo bằng 2 N', X0 + 40, Yr - 34, { co: 13, can: 'left', dam: 600 }); }
    if (S.p.gap) k.n(S.d_, { c: 'q-ms', w: 2.200 });
    const roi = S.d_.map((_, i) => kep((u - i * .1) / .3, 0, 1)); S.d_.forEach((_, i) => { if (roi[i] >= 1 && i >= (S.nghe ?? 99)) { S.nghe = i + 1; S.keu('tik', { cao: .8 + i * .08 }); } });
    /* độ lệch vẽ như lò xo nối điểm đo với đường thẳng: đường khớp nhất là đường các lò xo kéo căng ít nhất */
    if (S.p.lech) S.d_.forEach(([a, b], i) => { const Y1 = k.Y(b), Y2 = k.Y(y(a)), d = Math.abs(Y1 - Y2); if (roi[i] < 1) return; if (d > 9) k.loxo(k.X(a), Y1, k.X(a), Y2, { n: 5, a: kep(26 / Math.sqrt(d), 2.500, 6), c: 'q-ms', w: 1.700 }); else if (d > 2) k.pd(k.X(a), Y1, k.X(a), Y2, { c: 'q-ms', w: 2 }); });
    k.d(-.3, y(-.3), 4.200, y(4.200), { c: 'tim', w: 3 }); S.d_.forEach(([a, b], i) => { if (roi[i] <= 0) return; const q = roi[i], Yp = k.Y(b) - (1 - q * q) * 70; k.pt(k.X(a), Yp, 6, { to: 'q-v', c: 'nen', w: 1.800, mo: q }); });
    k.tay('a0', k.X(0), k.Y(k.dangKeo ? S.a0 : a0), (_, v) => { S.a0 = kep(v, -.6, 5); }); k.tay('a1', k.X(4), k.Y(k.dangKeo ? S.a1 : a1), (_, v) => { S.a1 = kep(v, 2, 9.100); });
  },
  doc(S) { const s = (S.a1 - S.a0) / 4; return [['Độ dốc của bạn', so(s, 2), 'm/s² mỗi N'], ['Suy ra khối lượng', so(1 / s, 3), 'kg'], ['Tổng độ lệch²', so(S.d.sai(S, s, S.a0), 2), ''], ['Nhỏ nhất có thể', so(S.d.sai(S, ...S.tot), 2), '']]; },
  toan(S) { const s = (S.a1 - S.a0) / 4; return [['Định luật II Newton là đường thẳng qua gốc', R`a=\dfrac1m\,F\Rightarrow\text{độ dốc}=\dfrac1m`], ['Khối lượng xe', R`m=\dfrac{1}{${tx(s, 2)}}=${tx(1 / s, 3)}\dv{kg}`]]; },
  thu: [['Nối gấp khúc', { gap: true, nhieu: 1.6 }, 'Đường gấp khúc nhảy theo từng sai số, không cho ra quy luật nào.'], ['Đo thật cẩn thận', { nhieu: .2 }, 'Sai số nhỏ thì các điểm gần như thẳng hàng.']]
});

/* ---------------- an toàn trong phòng thực hành ---------------- */
const BIEN = [
  ['Đeo kính bảo hộ', 'bat', 'M-20-4Q-20-10-14-10H-8Q-3-10-3-3Q-3 5-11 5Q-19 5-20-4ZM20-4Q20-10 14-10H8Q3-10 3-3Q3 5 11 5Q19 5 20-4ZM-3-4H3'], ['Đeo găng tay', 'bat', 'M-12 18V2L-16-8Q-14-13-10-9L-7-3V-16Q-4-20-2-16V-5V-19Q1-22 4-19V-5V-16Q7-19 9-15V-2V-10Q13-13 14-8V6L8 18Z'],
  ['Cấm lửa', 'cam', 'M0-18Q9-8 8 1Q12-3 11-8Q17 4 9 13Q4 17 0 17Q-6 17-10 12Q-17 3-8-6Q-7-1-4 0Q-6-10 0-18Z'], ['Cấm ăn uống', 'cam', 'M-14-16V-4M-10-16V-4M-6-16V-4Q-6 0-10 0Q-14 0-14-4M-10 0V18M8-16Q15-14 14-4L8 0V18'],
  ['Nguy hiểm điện', 'canh', 'M4-15L-7 4H1L-4 17L8-3H0Z'], ['Chất phóng xạ', 'canh', 'M0-1L-9-14A16 16 0 0 1 9-14ZM0 3L15 3A16 16 0 0 1 7 16ZM0 3L-15 3A16 16 0 0 0-7 16Z'], ['Tia laser', 'canh', 'M-16 3H4M4 3L14-9M4 3L18 3M4 3L14 14M4 3L7-13M4 3L7 17'],
  ['Lối thoát hiểm', 'chi', 'M12-18H20V18H12ZM-4-14A3.500 3.500 0 1 0-4-14.100M-6-7L-2 2L-8 9L-16 11M-2 2L4 9V17M-13-3L-6-7L2-6L7-1'], ['Tủ sơ cứu', 'chi', 'M-6-16H6V-6H16V6H6V16H-6V6H-16V-6H-6Z'], ['Bình chữa cháy', 'chua', 'M-7-6Q-7-11 0-11Q7-11 7-6V18H-7ZM-3-11V-16H8M-3-16L-12-10']
];
const NHOM = { bat: ['Bắt buộc', '#1d5fd1'], cam: ['Cấm', '#d3322f'], canh: ['Cảnh báo', '#f2c200'], chi: ['Chỉ dẫn an toàn', '#1a8a4a'], chua: ['Chữa cháy', '#d3322f'] };
const veBien = (k, b, X, Y, r) => {
  const [, n, d] = b, z = r / 30;
  if (n === 'bat') { k.pt(X, Y, r, { to: NHOM.bat[1], w: 0 }); k.ps(d, X, Y, z, { c: '#fff', to: null, w: 3 * z }); }
  else if (n === 'cam') { k.pt(X, Y, r, { to: '#fff', w: 0 }); k.ps(d, X, Y, z * .85, { c: '#111', w: 2.6 * z }); k.pt(X, Y, r * .9, { c: NHOM.cam[1], w: r * .18 }); k.pd(X - r * .62, Y - r * .62, X + r * .62, Y + r * .62, { c: NHOM.cam[1], w: r * .18 }); }
  else if (n === 'canh') { k.pn([[X, Y - r * 1.1], [X + r * 1.12, Y + r * .85], [X - r * 1.12, Y + r * .85]], { to: NHOM.canh[1], c: '#111', w: r * .12, kin: true }); k.ps(d, X, Y + r * .22, z * .78, { c: '#111', to: b[0] === 'Tia laser' ? null : '#111', w: 2.6 * z }); }
  else { k.ph(X - r, Y - r, r * 2, r * 2, { to: NHOM[n][1], w: 0, bo: 5 }); k.ps(d, X, Y, z * 1.05, { c: '#fff', to: n === 'chi' && b[0] === 'Tủ sơ cứu' ? '#fff' : null, w: 3 * z }); }
};
const VIEC = {
  chay: { mo: 'Ổ điện chập, bốc cháy nhỏ', viec: { cat: 'Ngắt cầu dao tổng', nuoc: 'Dội nước', rut: 'Rút phích bằng tay', gio: 'Mở cửa cho gió', bot: 'Phun bình $\\text{CO}_2$' } },
  mach: { mo: 'Chuẩn bị đóng mạch điện', viec: { kt: 'Kiểm tra cực và thang đo', dong: 'Đóng công tắc luôn', tay: 'Chạm tay thử có điện không', doi: 'Đổi dây khi mạch đang có điện', nho: 'Đặt điện áp nhỏ nhất rồi tăng dần' } },
  laser: { mo: 'Làm việc với đèn laser', viec: { nhin: 'Nhìn thẳng vào tia để căn', kinh: 'Đeo kính, chiếu tia thấp hơn tầm mắt', guong: 'Để đồng hồ bóng loáng cạnh tia', chan: 'Đặt tấm chắn ở cuối đường tia' } },
  hoa: { mo: 'Bình chất dễ bay hơi cạnh bếp', viec: { xa: 'Đặt xa nguồn nhiệt, đậy nắp', ngui: 'Đưa mũi sát miệng bình ngửi', cam: 'Cầm tay không bình đang nóng', bon: 'Đổ thẳng vào bồn rửa' } }
};
const KQ = {
  cat: ['Hết điện, hết nguồn sinh nhiệt và không ai bị giật. Bây giờ mới dập lửa.', 'dat'], nuoc: ['Nước dẫn điện: người dội nước bị điện giật!', 'hong'], rut: ['Chỗ chập nóng và hở điện: bị bỏng và điện giật!', 'hong'], gio: ['Gió đem thêm oxi, lửa cháy mạnh hơn!', 'hong'], bot: ['Lửa lùi rồi lại bùng lên vì dòng điện vẫn sinh nhiệt. Phải ngắt điện trước.', ''],
  kt: ['Phát hiện vôn kế mắc ngược cực. Ngắt nguồn, đấu lại đúng, rồi mới đóng mạch.', 'dat'], dong: ['Kim vôn kế giật ngược, có thể hỏng dụng cụ hoặc cháy nguồn!', 'hong'], tay: ['Không bao giờ lấy cơ thể làm dụng cụ thử điện!', 'hong'], doi: ['Tay chạm phần kim loại đang có điện, tia lửa bắn ra!', 'hong'], nho: ['Đúng: tăng dần từ nhỏ thì thấy bất thường là kịp dừng.', 'dat'],
  nhin: ['Tia laser hội tụ thành điểm rất nhỏ trên võng mạc, có thể hỏng mắt vĩnh viễn!', 'hong'], kinh: ['Đúng: tia không bao giờ ngang tầm mắt, kính chặn phần phản xạ.', 'dat'], guong: ['Mặt bóng phản xạ tia sang mắt bạn khác!', 'hong'], chan: ['Đúng: tia dừng ở tấm chắn, không lọt ra phòng.', 'dat'],
  xa: ['Đúng: hơi dễ cháy không gặp nguồn nhiệt thì không bắt lửa.', 'dat'], ngui: ['Hơi hoá chất có thể gây bỏng đường thở. Chỉ phẩy nhẹ tay cho hơi bay lại.', 'hong'], cam: ['Bỏng tay và làm rơi bình. Phải dùng kẹp hoặc găng chịu nhiệt.', 'hong'], bon: ['Hơi dễ cháy tích lại trong đường ống, có thể cháy ngược lên!', 'hong']
};
VL.sim('an-toan', {
  ten: 'An toàn trong phòng thực hành', chuong: 1, song: true, che: 'che', cao: .5, toc: false, nut: 'Chạy', moi: S => S.p.che === 'bien' ? 'Chọn nhóm của biển này ở các nút bên dưới.' : 'Chọn một cách làm bên dưới để xem điều gì xảy ra.',
  mo: 'Chọn thao tác và xem hậu quả: chập điện, đấu mạch, laser, hoá chất. Luyện nhận biển báo.',
  p: { che: ['Tình huống', 'chay', { chay: 'Cháy do chập điện', bien: 'Biển báo', mach: 'Đấu mạch điện', laser: 'Laser', hoa: 'Hoá chất' }] }, anh: { p: { che: 'bien' } },
  khoi(S) { S.lua_ = 1; S.dien = true; S.vua = null; S.bien = S.bien ?? 0; S.diem = S.diem || [0, 0]; S.gio = 0; },
  doi(S) { S.loi = null; S.duoi_ = {}; S.d.khoi(S); },
  am(S, nen) { const v = S.vua, u = S.k.tu(S.luc), c = S.p.che; if (c === 'chay') { if (S.lua_ > .1) nen('lua', S.lua_ * (S.dien ? 1 : .6)); if (v === 'gio') nen('gio', .6, .9); if ((v === 'bot' || v === 'nuoc') && u > .4 && u < 2) nen('voi', .8, v === 'bot' ? 1.500 : .9); } if (c === 'laser') nen('dien', .25, 2); if (c === 'hoa') nen('lua', v === 'bon' && u < 3 ? 1 : .22, 1.500); },
  lam(S, v) {
    let [chu, kieu] = KQ[v]; S.vua = v; S.luc = S.k?.tg; S.no_ = false;
    if (v === 'cat') S.dien = false; if (v === 'gio') S.lua_ = Math.min(2, S.lua_ + .5);
    if (!S.dien && S.p.che === 'chay') { if (v === 'bot') { S.lua_ = 0; [chu, kieu] = ['Đã ngắt điện rồi phun CO₂: lửa tắt hẳn. Báo giáo viên và giữ nguyên hiện trường.', 'dat']; } if (v === 'nuoc') { S.lua_ = .3; [chu, kieu] = ['Điện đã ngắt nên không bị giật, nhưng nước làm hỏng thiết bị. Bình CO₂ hoặc bình bột tốt hơn.', '']; } if (v === 'rut') [chu, kieu] = ['Điện đã ngắt nhưng chỗ chập còn nóng, vẫn có thể bỏng.', '']; }
    S.noi(chu, kieu);
  },
  lua(S) {
    if (S.p.che === 'bien') return Object.entries(NHOM).map(([n, [t]]) => [t, () => { const b = BIEN[S.bien], d = b[1] === n; S.diem[1]++; if (d) S.diem[0]++; S.noi(d ? `Đúng: "${b[0]}" thuộc nhóm ${NHOM[b[1]][0].toLowerCase()}` : `Chưa đúng. Nhìn lại hình dạng và màu nền của biển`, d ? 'dat' : 'hong'); if (d) { S.bien = (S.bien + 1 + Math.floor(Math.random() * (BIEN.length - 1))) % BIEN.length; S.doiBien = S.k.tg; S.keu('lat'); } else S.duoi_ && (S.duoi_.bien = { x: .3, v: 0, t: S.k.tg }); }]);
    return Object.entries(VIEC[S.p.che].viec).map(([v, t]) => [t, () => S.d.lam(S, v)]);
  },
  buoc() {},
  ve(S, k) {
    const t = k.tg, X = k.w * .5, che = S.p.che, c = k.c, z = kep(Math.min(k.w / 600, k.h / 300), .6, 1.300), v = S.vua, u = k.tu(S.luc), hong = v && KQ[v][1] === 'hong';
    if (che === 'bien') {
      if (k.mini) { BIEN.slice(0, 8).forEach((b, i) => veBien(k, b, k.w * (.15 + .233 * (i % 4)), k.h * (.3 + .44 * Math.floor(i / 4)), 38)); return; }
      const D0 = k.h - 40, r = Math.min(78, k.h * .25), yd = 18, lat = k.tu(S.doiBien), g = k.duoi(S, 'bien', 0, { w: 6, z: .12 }) + Math.sin(t * 1.300) * .012, Y = yd + 34 + r * 1.150; k.canh('tn', { y: D0, ds: k.nho ? ['', '', 'ke'] : ['so', '', '', 'ke'], dongho: false, hat: 9 });
      c.save(); c.translate(X, yd); c.rotate(g); k.pn([[-r * .72, 34], [0, 0], [r * .72, 34]], { w: 1.800 }); k.pt(0, 0, 4, { to: 'q-f', w: 1.200 }); c.translate(0, Y - yd); const s = lat < .3 ? Math.abs(Math.cos(lat / .3 * Math.PI)) : 1; c.scale(Math.max(.03, s), 1); k.ph(-r * 1.280, -r * 1.220, r * 2.560, r * 2.440, { to: k.sm('#ffffff', '#e4ece8'), bo: 8 }); veBien(k, BIEN[S.bien], 0, 0, r); c.restore();
      const H = Math.min(k.h * .55, 170), kq = S.loi?.[1]; if (k.w > 430) k.nguoi(X + r * 1.300 + 74, D0 + 12, H, { f: true, do_: 'hs', goc: kq === 'dat' ? [-3, [-150, -170], [20, 30], [-7, -5], [7, 5]] : [0, [-14, -8], [86, 124], [-7, -5], [7, 5]], mat: kq === 'dat' ? 'vui' : kq === 'hong' ? 'dau' : undefined }); if (k.w > 620) k.nguoi(X - r * 1.300 - 84, D0 + 12, H * 1.060, { do_: 'bs', nu: true, goc: [0, [100, 116], [12, 8], [-7, -5], [7, 5]], mat: 'vui' });
      if (S.diem[1]) k.tam(`đúng ${S.diem[0]} trên ${S.diem[1]} lượt`, k.w - 84, 20, { co: 13 }); k.chu('Biển này thuộc nhóm nào?', X, k.h - 15, { dam: 700 }); return;
    }
    const day = k.h - 38, B = day - 74 * z, H = 132 * z, x0 = X - 204 * z; k.canh('tn', { y: day, ds: ['so', '', che === 'chay' ? '' : 'ke'], dongho: false, hat: 3 });
    const ban = () => { k.ph(X - 156 * z, B, 312 * z, 10 * z, { to: 'v-go', w: 1.600 }); for (const a of [-140, 130]) k.ph(X + a * z, B + 10 * z, 10 * z, day - B - 10 * z + 4, { to: k.sm('#c98a4e', '#7d5a37'), bo: 1, w: 1.600 }); };
    /* người đi tới chỗ cần làm rồi mới làm */
    const dich = { cat: 172, nuoc: -96, rut: -62, bot: -116, gio: -226, tay: -176, doi: -176, dong: -30, kt: -6, nho: -178, nhin: 196, ngui: -30, cam: -18, bon: 104, xa: -128 }[v] ?? -204, xt = X + dich * z, xn = k.duoi(S, 'ng', xt, { w: 6.500, z: 1, dau: x0 }), di = xn - xt, toi = Math.abs(di) < 16 * z, vao = toi || u > 1; if (vao && v && !S.no_) { S.no_ = true; S.den_ = k.tg; }
    const e = S.no_ && v ? k.tu(S.den_) : -1, nay = !k.mini && e >= 0 && S.xu_ !== S.luc; if (nay) S.xu_ = S.luc; const sock = hong && e >= 0 && e < 1.300 && ['nuoc', 'rut', 'tay', 'doi'].includes(v) && (che !== 'chay' || S.dien), rx = sock ? Math.sin(t * 70) * 3 : 0;
    const nguoi = o => toi ? k.nguoi(xn + rx, day + 6, H, { do_: 'hs', ...o }) : k.dibo(xn, day + 6, H, xn / (11 * z), { do_: 'hs', f: di > 0, ng: 9 }), HONG = { goc: [-9, [-120, -150], [120, 150], [-16, -8], [16, 8]], mat: 'ngac' };
    if (sock) { for (let i = 0; i < 3; i++) k.ps('M0-26L-8-6L2-6L-6 20', xn + (i - 1) * 26 * z, day - H * (.5 + .2 * Math.sin(t * 40 + i * 2)), z, { c: k.sm('#e8a90c', '#ffe27a'), w: 3 }); }
    if (che === 'chay') {
      const Xc = X + 214 * z, Yc = day - 164 * z, g = k.duoi(S, 'gat', S.dien || v === 'cat' && e < 0 ? -1 : 1, { w: 26, z: .5 }), lv = k.duoi(S, 'lua', S.lua_ * (S.dien ? 1 : .7) * (v === 'bot' && S.dien && e > 0 && e < 1.600 ? .4 : 1), { w: 3.200, z: 1 });
      k.pn([[Xc, Yc + 30 * z], [Xc, B - 4 * z], [X + 40 * z, B - 4 * z]], { w: 3.500, c: k.sm('#3a3450', '#c9d5d2') }); k.ph(Xc - 23 * z, Yc - 34 * z, 46 * z, 68 * z, { to: k.sm('#e8ecf5', '#56687a'), bo: 5, w: 1.600 }); k.ph(Xc - 9 * z, Yc - 20 * z, 18 * z, 40 * z, { to: k.sm('#bfc8da', '#34444e'), bo: 3, w: 1.600 }); k.ph(Xc - 7 * z, Yc - 7 * z + g * 11 * z, 14 * z, 14 * z, { to: g < 0 ? '#e2412f' : '#2fae62', bo: 3, w: 1.600 }); k.tam(g < 0 ? 'có điện' : 'đã ngắt', Xc, Yc - 48 * z, { co: 13 });
      ban(); k.ph(X - 34 * z, B - 20 * z, 74 * z, 20 * z, { to: k.sm('#f4f6fb', '#aab8bf'), bo: 5, w: 1.600 }); for (const a of [-20, 0, 20]) { k.pt(X + (a - 4) * z, B - 10 * z, 2.400 * z, { to: '#2a2440', w: 0 }); k.pt(X + (a + 4) * z, B - 10 * z, 2.400 * z, { to: '#2a2440', w: 0 }); } k.ph(X - 10 * z, B - 30 * z, 18 * z, 14 * z, { to: k.sm('#4a4560', '#26333a'), bo: 3, w: 1.600 });
      k.khoiBay(X, B - (lv > .15 ? 60 : 24) * z, z * (.8 + .5 * lv), { mo: lv > .1 ? .45 : .28, gio: v === 'gio' ? 70 : 12 }); if (lv > .06) { c.save(); if (v === 'gio') c.transform(1, 0, -.35, 1, .35 * (B - 18 * z), 0); k.lua(X - 16 * z, B - 16 * z, .8 * z * lv, { quang: false }); k.lua(X + 17 * z, B - 16 * z, .85 * z * lv, { quang: false }); k.lua(X, B - 16 * z, 1.350 * z * lv); c.restore(); }
      if (!k.mini && S.chay && S.dien && t > (S.tiaLuc || 0)) { S.tiaLuc = t + .35 + Math.random() * .9; S.ban('tia', X + (Math.random() * 30 - 10) * z, B - 20 * z, { px: true, n: 8 }); S.keu('dien', { to: .35 }); }
      if (v === 'gio') k.vetGio(9, 40, B - 20 * z, { n: 8 });
      if (nay) { if (v === 'cat') { S.keu('cat'); S.keu('bam', { tre: .02 }); } if (sock) { S.keu('dien', { to: 1.300 }); S.rung(8); S.ban('tia', xn + 40 * z, B, { px: true, n: 26 }); } if (v === 'gio') S.keu('cua'); if (v === 'rut' && !S.dien) S.keu('xit', { to: .6 }); if (v === 'bot') S.keu('xit'); }
      if (!k.mini && e > .02 && e < 1.500 && S.chay) { if (v === 'bot') S.ban('khoi', xn + 52 * z, day - H * .52, { px: true, huong: 4, toa: 12, n: 2, v: 7, c: '#ffffff', r: .8 }); if (v === 'nuoc' && e < .7) S.ban('nuoc', xn + 44 * z, day - H * .62, { px: true, huong: 46, toa: 14, n: 6, v: 1.700 }); }
      const P = { cat: { goc: [2, [112, 138], [12, 8], [-9, -6], [9, 5]], mat: 'vui' }, bot: { goc: [10, [62, 86], [48, 70], [-20, -12], [22, 6]], do_: 'hs', mat: 'nham' }, nuoc: { goc: [12, [64, 96], [58, 92], [-22, -14], [22, 6]] }, rut: { goc: [30, [66, 78], [20, 30], [-20, -22], [28, 2]] }, gio: { goc: [0, [-90, -130], [94, 130], [-7, -5], [7, 5]] } }[v] || { goc: [-4, [-10, -4], [96, 128], [-9, -5], [9, 5]], mat: 'ngac' };
      const n = nguoi(sock ? HONG : P); if (toi && v === 'bot') { const [a, b] = n.tay[0]; k.ph(a - 24 * z, b - 6 * z, 17 * z, 44 * z, { to: '#d9342b', bo: 5, w: 1.600 }); k.ph(a - 20 * z, b - 13 * z, 9 * z, 8 * z, { to: '#2a2440', bo: 2, w: 1.600 }); k.ps(`M${a - 12 * z} ${b - 9 * z}Q${a + 6 * z} ${b - 18 * z} ${a + 14 * z} ${b}`, 0, 0, 1, { w: 3 }); k.ps('M0-3L16-7V7L0 3Z', a + 13 * z, b, z, { to: '#2a2440', w: 1.600 }); } if (toi && v === 'nuoc') { const [a, b] = n.tay[0]; k.ps('M-13-10H13L9 14H-9Z', a + 8 * z, b, z, { to: k.sm('#4a90d9', '#3f78b8'), q: e > 0 ? 1.200 : .1 }); }
    } else if (che === 'mach') {
      nguoi(sock ? HONG : { kt: { goc: [8, [66, 92], [58, 96], [-9, -6], [9, 5]], mat: 'vui' }, dong: { ...(e < .5 ? { goc: [10, [70, 86], [16, 10], [-12, -8], [14, 4]] } : HONG) }, nho: { goc: [6, [66, 86], [12, 8], [-9, -6], [9, 5]], mat: 'vui' }, tay: { goc: [14, [68, 84], [14, 10], [-14, -9], [16, 4]] }, doi: { goc: [14, [68, 90], [60, 84], [-14, -9], [16, 4]] } }[v] || {});
      ban(); const Xn = X - 96 * z, Xv = X + 88 * z, dung = v === 'kt' || v === 'nho' && S.dau_, dau = k.duoi(S, 'cuc', v === 'kt' && e > .3 ? 1 : 0, { w: 6, z: 1 }), dong = ['dong', 'nho', 'doi'].includes(v) && e >= 0, kg = k.duoi(S, 'khoa', dong ? 1 : 0, { w: 20, z: .5 }), gi = k.duoi(S, 'kim', v === 'dong' && e >= 0 ? -1.150 : v === 'nho' && e >= 0 ? -.75 + .9 * kep(e / 3, 0, 1) : v === 'doi' && e >= 0 && e < 1.400 ? -.9 + Math.sin(t * 24) * .5 : -.78, { w: 26, z: .16 });
      k.ph(Xn - 46 * z, B - 56 * z, 92 * z, 56 * z, { to: k.sm('#7d6bb8', '#5d5191'), bo: 6, w: 1.600 }); k.led(Xn, B - 40 * z, v === 'nho' && e >= 0 ? sx(1 + 5 * kep(e / 3, 0, 1), 1) : dong || v === 'kt' ? '6.0' : '0.0', 13 * z); k.pt(Xn - 28 * z, B - 13 * z, 6 * z, { to: 'q-ms', w: 1.400 }); k.pt(Xn + 28 * z, B - 13 * z, 6 * z, { to: '#2a2440', w: 1.400 }); k.chu('+', Xn - 14 * z, B - 13 * z, { dam: 700, co: 15 }); k.chu('−', Xn + 14 * z, B - 13 * z, { dam: 700, co: 15 }); k.pt(Xn, B - 13 * z, 5 * z, { to: k.sm('#ffffff', '#dfe7e4'), w: 1.200 });
      k.ph(Xv - 46 * z, B - 92 * z, 92 * z, 92 * z, { to: k.sm('#fdfdff', '#dfe7e4'), bo: 7, w: 1.600 }); k.pt(Xv, B - 34 * z, 40 * z, { a0: Math.PI * 1.150, a1: Math.PI * 1.850, w: 2, c: '#2a2440' }); for (let i = 0; i <= 8; i++) { const g = -.78 + i * .195; k.pd(Xv + Math.sin(g) * 33 * z, B - 34 * z - Math.cos(g) * 33 * z, Xv + Math.sin(g) * 39 * z, B - 34 * z - Math.cos(g) * 39 * z, { c: '#2a2440', w: 1.200 }); } k.pd(Xv, B - 34 * z, Xv + Math.sin(gi) * 37 * z, B - 34 * z - Math.cos(gi) * 37 * z, { c: '#d3322f', w: 2.500 }); k.pt(Xv, B - 34 * z, 4 * z, { to: '#2a2440', w: 0 }); k.chu('V', Xv, B - 17 * z, { dam: 700, co: 17, nen: false, c: '#2a2440' });
      const c1 = [Xv - 30 * z, B - 13 * z], c2 = [Xv + 30 * z, B - 13 * z]; k.pt(...c1, 5 * z, { to: 'q-ms', w: 1.300 }); k.pt(...c2, 5 * z, { to: '#2a2440', w: 1.300 }); k.chu('+', c1[0] + 12 * z, c1[1], { co: 14, dam: 700, nen: false, c: '#2a2440' }); k.chu('−', c2[0] - 12 * z, c2[1], { co: 14, dam: 700, nen: false, c: '#2a2440' });
      const day_ = (a, b, m, cao) => { c.beginPath(); c.moveTo(a[0], a[1]); c.bezierCurveTo(a[0], a[1] - cao * z, b[0], b[1] - cao * z, b[0], b[1]); c.lineWidth = 6; c.strokeStyle = k.m('muc'); c.stroke(); c.lineWidth = 3.500; c.strokeStyle = m; c.stroke(); }, m1 = [c2[0] + (c1[0] - c2[0]) * dau, c1[1] - Math.sin(dau * Math.PI) * 30 * z], m2 = [c1[0] + (c2[0] - c1[0]) * dau, c1[1] - Math.sin(dau * Math.PI) * 14 * z];
      day_([Xn - 28 * z, B - 13 * z], m1, k.m('q-ms'), 118); day_([Xn + 28 * z, B - 13 * z], [X - 20 * z, B - 6 * z], k.sm('#3a3450', '#93a5ad'), 26); day_([X + 16 * z, B - 6 * z], m2, k.sm('#3a3450', '#93a5ad'), 40); k.ph(X - 28 * z, B - 6 * z, 52 * z, 6 * z, { to: 'v-go', w: 1.600 }); for (const a of [-20, 16]) k.ph(X + (a - 3) * z, B - 14 * z, 6 * z, 9 * z, { to: 'v-kl', w: 1.200, bo: 1 }); const gk = -1 + kg; k.pd(X - 20 * z, B - 13 * z, X - 20 * z + Math.cos(gk) * 38 * z, B - 13 * z + Math.sin(gk) * 38 * z, { w: 4, c: k.sm('#c9863a', '#e0a458') }); k.pt(X - 20 * z + Math.cos(gk) * 40 * z, B - 13 * z + Math.sin(gk) * 40 * z, 4.500 * z, { to: '#2a2440', w: 0 });
      if (nay) { if (v === 'kt') { S.keu('kep_'); S.keu('bam', { tre: .4 }); } if (v === 'dong') { S.keu('cat'); S.keu('dien', { to: 1.100, tre: .08 }); S.rung(5); S.ban('tia', Xv, B - 60 * z, { px: true, n: 18 }); S.ban('khoi', Xv, B - 86 * z, { px: true, n: 8 }); } if (v === 'nho') S.keu('cat', { to: .6 }); if (sock) { S.keu('dien', { to: 1.300 }); S.rung(8); S.ban('tia', xn + 40 * z, B - 20 * z, { px: true, n: 26 }); } }
    } else if (che === 'laser') {
      const y = B - 23 * z, xl = X - 78 * z, tuong = X + 128 * z, chan = v === 'chan' || v === 'kinh', guong = v === 'guong', nhin = v === 'nhin' && e >= 0, xk = chan ? tuong : guong ? X + 20 * z : nhin ? X + 186 * z : k.w + 9;
      const tia = (a, b, d, f) => { k.pd(a, b, d, f, { c: 'rgba(255,60,50,.28)', w: 9 + 2 * Math.sin(t * 30) }); k.pd(a, b, d, f, { c: '#ff2f28', w: 3 }); k.pd(a, b, d, f, { c: 'rgba(255,235,230,.9)', w: 1 }); };
      const ban2 = guong ? k.nguoi(X + 214 * z, day + 6, H, { f: true, do_: 'hs', nu: true, ...(e >= 0 ? { dang: 'om', mat: 'dau' } : {}) }) : null; ban(); tia(xl, y, xk, y); if (ban2) { const d = [ban2.dau[0] - H * .05, ban2.dau[1]]; tia(X + 20 * z, y, d[0], d[1]); k.quang(d[0], d[1], 24 * z, 'rgba(255,70,50,.9)', .8); k.pt(X + 26 * z, B - 10 * z, 0.1, {}); k.ps('M-16 13H16L12 9H-12ZM-11-9A13 13 0 1 0 11-9A13 13 0 1 0-11-9Z', X + 26 * z, B - 14 * z, z, { to: k.sm('#cfe3f5', '#a9c3d4'), w: 1.600 }); k.quang(X + 20 * z, y, 22 * z, 'rgba(255,200,180,.95)', .9); }
      if (chan) { k.ph(tuong, B - 62 * z, 11 * z, 62 * z, { to: '#2a2440', bo: 2, w: 1.600 }); k.ph(tuong - 14 * z, B - 5 * z, 40 * z, 5 * z, { to: '#2a2440', bo: 2, w: 1.600 }); k.quang(tuong, y, 18 * z, 'rgba(255,80,60,.95)', .9); } if (nhin) k.quang(X + 180 * z, y, 30 * z, 'rgba(255,70,50,.95)', .7 + .3 * Math.sin(t * 22));
      k.ph(X - 154 * z, B - 36 * z, 78 * z, 26 * z, { to: k.sm('#4a4560', '#5c6b72'), bo: 5, w: 1.600 }); k.ph(X - 80 * z, B - 29 * z, 9 * z, 12 * z, { to: 'v-kl', bo: 1, w: 1.600 }); k.ps('M-10-9L0 9L10-9Z', X - 118 * z, B - 23 * z, z * .9, { to: '#ffd23f', w: 1.400, q: Math.PI }); for (const a of [-144, -92]) k.ph(X + a * z, B - 10 * z, 8 * z, 10 * z, { to: 'v-kl', w: 1.200, bo: 1 });
      if (nay) { if (v === 'nhin' || guong) { S.keu('sut', { to: .7, cao: 1.500 }); S.rung(4); } if (chan) S.keu('dat_', { to: .5 }); }
      const n = nguoi(v === 'nhin' ? { f: true, ...(e > .5 ? { dang: 'om', mat: 'dau' } : { goc: [26, [30, 50], [24, 44], [50, -34], [44, -38]], mat: 'ngac' }) } : { goc: v ? [0, [-12, -6], [78, 98], [-7, -5], [7, 5]] : undefined, mat: chan ? 'vui' : undefined }); if (v === 'kinh' && toi) { const [a, b] = n.dau, s = H / 100; k.ps('M-9-1H9M1-5H9Q10 4 5 4Q1 4 1-5Z', a + .6 * s, b, s * .95, { to: '#35c08a', w: 1.500 }); }
    } else {
      const roi = v === 'cam' && e > .45, xa = k.duoi(S, 'binh', v === 'xa' && e >= 0 ? -1 : 0, { w: 7, z: 1 }), xb = X + 26 * z + xa * 132 * z, bon = v === 'bon' && e >= 0, yb = roi ? Math.min(day, B + (e - .45) ** 2 * 1400 * z) : B, vo = roi && yb >= day; ban(); if (v === 'bon') { k.ps('M-34-3H34L28 22H-28Z', X + 146 * z, B, z, { to: k.sm('#cfd8e6', '#8fa2ac'), w: 1.600 }); if (bon) { k.lua(X + 146 * z, B, 1.200 * z * kep(e - .2, 0, 1)); k.lua(X + 130 * z, B, .7 * z * kep(e - .2, 0, 1), { quang: false }); } }
      const xd = X + 88 * z; k.ph(xd - 24 * z, B - 16 * z, 48 * z, 16 * z, { to: k.sm('#6b6684', '#5f717a'), bo: 4, w: 1.600 }); for (let i = -1; i < 2; i++) k.ps('M0-20C5-12 8-8 7-1C6 3-6 3-7-1C-8-8-4-11 0-20Z', xd + i * 14 * z, B - 15 * z, z * (.9 + .14 * Math.sin(t * 11 + i * 2)), { to: '#4a90e8', w: 0 }), k.ps('M0-12C3-7 5-4 4-1C3 2-3 2-4-1C-5-4-2-7 0-12Z', xd + i * 14 * z, B - 15 * z, z * (.9 + .14 * Math.sin(t * 11 + i * 2)), { to: '#bfe1ff', w: 0 });
      const n = nguoi(v === 'ngui' ? e > .4 ? { goc: [4, [60, 128], [20, 60], [-9, -6], [9, 5]], mat: 'dau' } : { goc: [30, [40, 60], [34, 54], [-14, -12], [16, 2]] } : v === 'cam' ? e > .4 ? HONG : { goc: [14, [70, 86], [20, 14], [-12, -8], [14, 4]] } : v === 'bon' ? { ...(e > .4 ? { goc: [-10, [-60, -90], [70, 110], [-16, -8], [16, 8]], mat: 'ngac' } : { goc: [12, [70, 86], [60, 80], [-12, -8], [14, 4]] }) } : v === 'xa' ? { goc: [6, [66, 84], [12, 8], [-9, -6], [9, 5]], mat: 'vui' } : {});
      if (!vo) { const q = bon ? 1.900 : roi ? (e - .45) * 3 : 0, X1 = bon ? xn + 40 * z : xb, Y1 = bon ? B - 46 * z : yb; k.ps('M-8-48H8V-30L24-6Q26 0 20 0H-20Q-26 0-24-6L-8-30Z', X1, Y1, z, { to: k.sm('rgba(255,255,255,.85)', 'rgba(210,230,235,.5)'), q }); if (!bon) k.ps('M-17-14H17L24-6Q26 0 20 0H-20Q-26 0-24-6Z', X1, Y1, z, { to: 'q-g', w: 0, mo: .7, q }); if (xa < -.6) k.ph(X1 - 10 * z, Y1 - 55 * z, 20 * z, 9 * z, { to: 'v-go', bo: 2, w: 1.600 }); else if (!bon) for (let i = 0; i < 6; i++) { const q = (t * .35 + i / 6) % 1; k.pt(X1 + Math.sin(q * 7 + i) * 9 * z + q * 52 * z, Y1 - (52 + q * 46) * z, (4 + q * 10) * z, { to: 'q-g', w: 0, mo: .4 * (1 - q) * Math.min(1, q * 5) }); } } else { k.pe(xb, day + 5, 44 * z * kep((e - .7) * 4, .1, 1), 6 * z, { to: 'q-g', w: 0, mo: .6 }); if (S.vo_ !== S.luc) { S.vo_ = S.luc; S.keu('thuy'); S.rung(4); S.ban('manh', xb, day, { px: true, n: 16, c: '#d9efff' }); } }
      if (nay) { if (v === 'xa') S.keu('keo', { to: .5 }); if (v === 'cam') S.keu('xit', { to: .6 }); if (v === 'ngui') S.keu('oa', { to: .5 }); if (bon) { S.keu('phong', { to: .5 }); S.rung(6); } if (v === 'xa') S.keu('bop', { tre: .5 }); }
    }
    k.chu(VIEC[che].mo, k.w / 2, k.h - 13, { co: 14, dam: 700 });
  }
});
})();
