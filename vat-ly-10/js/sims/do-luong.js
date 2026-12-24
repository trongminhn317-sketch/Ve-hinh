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
  },
  lua: S => [['Đo lại từ đầu', () => { S.p.A = null; S.d.khoi(S); }, 'chinh'], ['Đo thêm 1 lần', () => { S.A.push(S.do1()); }], ['Đo thêm 10 lần', () => { for (let i = 0; i < 10; i++) S.A.push(S.do1()); if (S.A.length > 60) S.A = S.A.slice(-60); }]],
  tinhToan(S) {
    const p = S.p, dc = p.A ? (p.h ? .001 : .01) : DC[p.dung][1], xau = ngoaiLai(S.A), a = p.bo ? S.A.filter((_, i) => !xau[i]) : S.A, n = a.length, tb = a.reduce((x, y) => x + y, 0) / n, D = a.reduce((x, y) => x + Math.abs(y - tb), 0) / n;
    return { dc, xau, a, n, tb, D, DD: D + dc, d: (D + dc) / tb * 100, c: Math.max(2, dc < .01 ? 3 : 2) };
  },
  ve(S, k) {
    const q = S.q = S.d.tinhToan(S), A = S.A; S.noi(q.tb ? '' : 'Đo ra 0 s: đồng hồ này chỉ đọc tới 1 s, quá thô để đo khoảng thời gian ngắn như vậy', 'hong');
    const min = Math.min(...A, q.tb - q.DD), max = Math.max(...A, q.tb + q.DD), w = Math.max(max - min, .02) * .16, Y = k.h - 52;
    k.khung(min - w, max + w, 0, 1, { deu: false, le: [10, 20, 52, 20] });
    k.luoi({ deu: false, soY: false, by: .25, day: Y, dv: 's', y0: 0, yso: k.h - 14 });
    k.pd(0, Y, k.w, Y, { w: 2 });
    const a = k.X(q.tb - q.DD), b = k.X(q.tb + q.DD), X = k.X(q.tb);
    k.ph(a, 8, Math.max(2, b - a), Y - 8, { to: 'giay2', w: 0, bo: 0, mo: .75 });
    k.pd(X, 8, X, Y, { c: 'tim', w: 2.6 }); k.chu(`trung bình ${so(q.tb, 4)} s`, X, 20, { dam: 700 });
    if (!S.p.A) { const t = k.X(S.p.T); k.pd(t, 34, t, Y, { c: 'q-fa', w: 2, dut: [6, 5] }); k.chu(`thật ${so(S.p.T, 2)} s`, t, 42, { co: 13, dam: 600 }); }
    const cot = {}, r = A.length > 24 ? 5.5 : 7.5;
    A.forEach((x, i) => { const px = Math.round(k.X(x) / (r * 1.7)), j = cot[px] = (cot[px] || 0) + 1, y = Y - 10 - (j - 1) * r * 2.15, xx = k.X(x); k.pt(xx, y, r, { to: q.xau[i] ? 'nen' : 'q-v', c: q.xau[i] ? 'do' : 'nen', w: q.xau[i] ? 2.5 : 1.5 }); if (q.xau[i]) { k.chu('ngoại lai', xx, y - 20, { co: 13, dam: 600, c: 'do' }); if (S.p.bo) k.pd(xx - 9, y + 9, xx + 9, y - 9, { c: 'do', w: 2.5 }); } });
    k.chu(`dải kết quả ± ${so(q.DD, 4)} s`, (a + b) / 2, Y + 16, { co: 13, c: 'nhat' });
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
  khoi(S) { S.ds = S.ds || []; if (S.cheCu !== S.p.che) { S.ds = []; S.cheCu = S.p.che; } },
  lua(S) { return S.p.che === 'mat' ? [['Đặt mắt vuông góc', () => S.dat('x', S.p.L)], ['Đọc 10 lần, mắt đặt tuỳ ý', () => { S.ds = Array.from({ length: 10 }, () => S.p.L + (S.p.L - (S.p.L + gauss() * 2.4)) * .09); }]] : S.p.che === 'can' ? [['Chỉnh kim về 0', () => S.dat('lech', 0), 'chinh'], ['Cân 5 lần', () => { S.ds = Array.from({ length: 5 }, () => S.p.m + S.p.lech + gauss() * .6); }]] : [['Quấn 20 vòng', () => S.dat('n', 20)]]; },
  ve(S, k) {
    const p = S.p, c = k.c;
    if (p.che === 'mat') {
      const u = (k.w - 40) / 14, X = x => 20 + x * u, Y = k.h * (k.h < 300 ? .7 : .74), day = k.h * .13, H = k.h * .5, e = .09 * H / (1 - .09);
      S.doc_ = p.L + (p.L - p.x) * e / H;
      k.ph(8, Y, k.w - 16, 44, { to: 'v-go', bo: 4 });
      for (let i = 0; i <= 140; i++) { const x = X(i / 10); k.pd(x, Y, x, Y + (i % 10 ? i % 5 ? 7 : 11 : 16), { w: i % 10 ? 1 : 1.5 }); if (i % 10 === 0) k.chu(i / 10, x, Y + 28, { co: 13, nen: false }); }
      const yt = Y - e; k.pn([[X(0), yt], [X(p.L) - day * .55, yt], [X(p.L), yt], [X(p.L) - day * .55, yt - day * .5], [X(0), yt - day * .5]], { to: 'q-a', kin: true, mo: .85 }); k.pd(X(0), yt, X(0), Y, { c: 'nhat', w: 1, dut: [3, 3] });
      const mx = X(p.x), my = yt - H * .86, rx = X(S.doc_);
      k.pd(X(p.L), yt, X(p.L), Y, { c: 'q-fa', w: 1.6, dut: [4, 4] }); k.pd(mx, my + 8, rx, Y, { c: 'q-ms', w: 1.8 }); k.pt(rx, Y, 4, { to: 'q-ms', w: 0 });
      k.ps('M-19 0Q0-16 19 0Q0 16-19 0Z', mx, my, 1, { to: 'nen', w: 2 }); k.pt(mx + (p.L - p.x) * .5, my + 2, 6.5, { to: 'muc', w: 0 });
      k.chu(`đọc được ${so(S.doc_, 2)} cm`, rx, Y + 58 > k.h - 8 ? Y - 12 : Y + 56, { dam: 700, co: 15, c: Math.abs(S.doc_ - p.L) < .03 ? 'la' : 'do' });
      for (const x of S.ds) k.pt(X(x), Y - 6, 3.4, { to: 'q-ms', w: 0, mo: .7 });
      k.tay('mat', mx, my - 24, (_, __, px) => S.dat('x', (px - 20) / u));
    } else if (p.che === 'quan') {
      const tong = p.n * p.d, dai = Math.max(20, tong * 1.25), u = (k.w - 40) / dai, X = x => 20 + x * u, Y = k.h * .62, L = Math.max(1, Math.round(tong)); S.L = L;
      k.ph(8, Y, k.w - 16, 46, { to: 'v-go', bo: 4 }); const cb = dai > 90 ? 5 : 1;
      for (let i = 0; i <= dai; i += cb) { const x = X(i); k.pd(x, Y, x, Y + (i % 10 ? i % 5 ? 8 : 12 : 18), { w: i % 10 ? 1 : 1.5 }); if (i % 10 === 0) k.chu(i + 10 > dai ? i + ' mm' : i, x, Y + 31, { co: 13, nen: false }); }
      const r = p.d / 2 * u; if (p.d < 5) k.ph(X(0) - 6, Y - 2 - r * 2 - Math.max(10, r * 1.4), tong * u + 12, Math.max(10, r * 1.4), { to: 'v-da', bo: 3 });
      for (let i = 0; i < p.n; i++) k.pt(X(p.d * (i + .5)), Y - r - 1, r, { to: p.d < 5 ? 'q-f' : 'v-kl', w: r > 3 ? 1.4 : .6 });
      k.pd(X(L), Y - r * 2 - 40, X(L), Y, { c: 'q-ms', w: 1.8, dut: [5, 4] }); k.chu(`đọc L = ${L} mm`, X(L), Y - r * 2 - 50, { dam: 700, co: 15 });
      k.chu(`${p.n} vòng × ${so(p.d, 2)} mm`, X(tong / 2), Y + 62 < k.h ? Y + 62 : k.h - 10, { co: 13, c: 'nhat' });
    } else {
      const X = k.w * .5, Y = k.h * .64, r = Math.min(k.h * .31, k.w * .26), g = v => (-135 + v / 500 * 270) * Math.PI / 180, chi = p.m + p.lech; S.chi = chi;
      k.ph(X - r * .75, Y - r * 1.52, r * 1.5, 9, { to: 'v-kl' }); k.pd(X, Y - r * 1.5 + 9, X, Y - r, { w: 6, c: 'v-kl' }); k.pt(X, Y, r, { to: 'nen', w: 3 });
      for (let i = 0; i <= 50; i++) { const a = g(i * 10), l = i % 5 ? 7 : 13; k.pd(X + Math.sin(a) * (r - 4), Y - Math.cos(a) * (r - 4), X + Math.sin(a) * (r - 4 - l), Y - Math.cos(a) * (r - 4 - l), { w: i % 5 ? 1 : 1.8 }); if (i % 10 === 0) k.chu(i * 10, X + Math.sin(a) * (r - 32), Y - Math.cos(a) * (r - 32), { co: 13 }); }
      const a = g(chi); k.pd(X, Y, X + Math.sin(a) * r * .8, Y - Math.cos(a) * r * .8, { c: 'do', w: 3 }); k.pt(X, Y, 6, { to: 'do', w: 0 });
      const a0 = g(p.lech), s0 = Math.sin(a0); k.pd(X, Y, X + s0 * r * .8, Y - Math.cos(a0) * r * .8, { c: 'nhat', w: 1.6, dut: [4, 4] }); k.chu('kim lúc trống', X + s0 * (r + 8), Y - Math.cos(a0) * (r + 8), { co: 13, c: 'nhat', can: s0 < -.3 ? 'right' : s0 > .3 ? 'left' : 'center' });
      k.ps('M-20 0V-22Q-20-30-8-30H8Q20-30 20-22V0Z', X, Y - r * 1.52, 1, { to: 'q-a' }); k.chu(`${so(p.m)} g`, X, Y - r * 1.52 - 13, { co: 13, dam: 600, nen: false }); const xp = X + r + 14; if (k.w - xp > 118) k.chu(`cân chỉ ${so(chi)} g`, xp, Y - r * .7, { dam: 700, co: 15, can: 'left' }); else { k.chu('cân chỉ', (X + r + k.w) / 2 + 4, Y - r * .95, { co: 13 }); k.chu(`${so(chi)} g`, (X + r + k.w) / 2 + 4, Y - r * .95 + 19, { dam: 700, co: 15 }); }
      S.ds.forEach((v, i) => k.chu(`lần ${i + 1}: ${so(v, 1)} g`, 14, 24 + i * 20, { can: 'left', co: 13 }));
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
  buoc(S, dt) { const f = a => -S.p.g / S.p.l * Math.sin(a), a0 = S.a, w0 = S.w; S.w += f(a0 + w0 * dt / 2) * dt; S.a += (w0 + S.w) / 2 * dt; if (w0 > 0 && S.w <= 0 && S.do) S.dem++; if (S.do) S.do.t += dt; },
  lua(S) {
    return [[S.do ? `Dừng khi đủ ${S.p.n} dao động` : 'Bấm giờ khi quả nặng ở biên phải', () => { if (S.do) { const T = S.do.t / S.p.n; S.kq.unshift({ n: S.p.n, t: S.do.t, T, e: Math.abs(T - S.T) / S.T * 100 }); S.kq = S.kq.slice(0, 6); S.do = null; S.noi(`T = ${so(S.kq[0].t, 2)} : ${S.p.n} = ${so(T, 3)} s, lệch ${so(S.kq[0].e, 1)}%`, S.kq[0].e < 3 ? 'dat' : ''); } else { S.do = { t: 0 }; S.dem = 0; S.noi(''); } }, 'chinh'],
      ['Máy giả làm người bấm 6 lần', () => { S.do = null; S.kq = Array.from({ length: 6 }, () => { const t = S.T * S.p.n + gauss() * .12, T = t / S.p.n; return { n: S.p.n, t, T, e: Math.abs(T - S.T) / S.T * 100 }; }); }]];
  },
  ve(S, k) {
    const X = k.w * .5, Y = 26, L = (k.h - 86) * (.45 + .55 * S.p.l / 2), x = X + Math.sin(S.a) * L * 1.9, y = Y + Math.cos(S.a) * L;
    k.pd(X - 60, Y, X + 60, Y, { w: 3 }); for (let i = -5; i < 6; i++) k.pd(X + i * 11, Y, X + i * 11 + 7, Y - 8, { w: 1.2, c: 'nhat' }); k.pd(X, Y, X, Y + L + 20, { c: 'nhat', w: 1.2, dut: [5, 5] });
    k.pd(X, Y, x, y, { w: 1.8 }); k.pt(x, y, 15, { to: 'q-f', w: 2 }); k.led(k.w - 14, 34, sx(S.do ? S.do.t : S.kq[0]?.t || 0, 2), 26, { can: 'right' });
    if (S.do) k.chu(`${S.dem} dao động`, k.w - 18, 74, { can: 'right', dam: 700, co: 16 });
    k.chu(`l = ${so(S.p.l, 2)} m`, X + 12, Y + L * .4, { can: 'left', co: 13 }); const e = .21 * 1.9 * L; const yb = Y + Math.cos(.21) * L + 22; k.pd(X + e, yb, X + e, yb + 11, { c: 'tim', w: 2.5 }); k.chu('biên phải', X + e, Math.min(k.h - 10, yb + 24), { co: 13, c: 'nhat' });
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
  lua: S => [['Đo lại bộ số liệu', () => { S.goc = null; S.d.khoi(S); }], ['Đường khớp tốt nhất', () => { S.a0 = S.tot[1]; S.a1 = S.tot[0] * 4 + S.tot[1]; }]],
  sai: (S, a, b) => S.d_.reduce((t, [x, y]) => t + (y - a * x - b) ** 2, 0),
  ve(S, k) {
    k.khung(-.35, 4.25, -.7, 9.2, { deu: false, le: [14, 14, 30, 26] }); k.luoi({ deu: false, bx: 1, by: 2, dv: 'N', dvy: 'm/s²' }); k.d(-.35, 0, 4.25, 0, {}); k.d(0, -.7, 0, 9.2, {}); k.chu('F', k.w - 14, k.Y(0) - 12, { dam: 700 }); k.chu('a', k.X(0) + 14, 14, { dam: 700 });
    const s = (S.a1 - S.a0) / 4, y = x => S.a0 + s * x;
    if (S.p.gap) k.n(S.d_, { c: 'q-ms', w: 2.2 });
    if (S.p.lech) for (const [a, b] of S.d_) k.d(a, b, a, y(a), { c: 'q-ms', w: 1.6, dut: [3, 3] });
    k.d(-.3, y(-.3), 4.2, y(4.2), { c: 'tim', w: 2.8 }); for (const [a, b] of S.d_) k.pt(k.X(a), k.Y(b), 5.5, { to: 'q-v', c: 'nen', w: 1.6 });
    k.tay('a0', k.X(0), k.Y(S.a0), (_, v) => { S.a0 = kep(v, -.6, 5); }); k.tay('a1', k.X(4), k.Y(S.a1), (_, v) => { S.a1 = kep(v, 2, 9.1); });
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
  doi(S) { S.loi = null; S.d.khoi(S); },
  lam(S, v) {
    let [chu, kieu] = KQ[v]; S.vua = v;
    if (v === 'cat') S.dien = false; if (v === 'gio') S.lua_ = Math.min(2, S.lua_ + .5);
    if (!S.dien && S.p.che === 'chay') { if (v === 'bot') { S.lua_ = 0; [chu, kieu] = ['Đã ngắt điện rồi phun CO₂: lửa tắt hẳn. Báo giáo viên và giữ nguyên hiện trường.', 'dat']; } if (v === 'nuoc') { S.lua_ = .3; [chu, kieu] = ['Điện đã ngắt nên không bị giật, nhưng nước làm hỏng thiết bị. Bình CO₂ hoặc bình bột tốt hơn.', '']; } if (v === 'rut') [chu, kieu] = ['Điện đã ngắt nhưng chỗ chập còn nóng, vẫn có thể bỏng.', '']; }
    S.noi(chu, kieu);
  },
  lua(S) {
    if (S.p.che === 'bien') return Object.entries(NHOM).map(([n, [t]]) => [t, () => { const b = BIEN[S.bien], d = b[1] === n; S.diem[1]++; if (d) S.diem[0]++; S.noi(d ? `Đúng: "${b[0]}" thuộc nhóm ${NHOM[b[1]][0].toLowerCase()}` : `Chưa đúng. Nhìn lại hình dạng và màu nền của biển`, d ? 'dat' : 'hong'); if (d) S.bien = (S.bien + 1 + Math.floor(Math.random() * (BIEN.length - 1))) % BIEN.length; }]);
    return Object.entries(VIEC[S.p.che].viec).map(([v, t]) => [t, () => S.d.lam(S, v)]);
  },
  buoc() {},
  ve(S, k) {
    const t = performance.now() / 1000, X = k.w * .5, Y = k.h * .5, day = k.h - 26, che = S.p.che;
    if (che === 'bien') { if (k.mini) { BIEN.slice(0, 8).forEach((b, i) => veBien(k, b, k.w * (.15 + .233 * (i % 4)), k.h * (.3 + .44 * Math.floor(i / 4)), 38)); return; } veBien(k, BIEN[S.bien], X, k.h * .52, Math.min(84, k.h * .3)); if (S.diem[1]) k.chu(`đúng ${S.diem[0]} trên ${S.diem[1]} lượt`, k.w - 14, 20, { can: 'right', co: 13, c: 'nhat' }); k.chu('Biển này thuộc nhóm nào?', X, k.h - 16, { dam: 600 }); return; }
    k.pd(0, day, k.w, day, { w: 2 }); k.ph(X - 170, day - 70, 340, 10, { to: 'v-go' }); k.pd(X - 150, day - 60, X - 150, day, { w: 5, c: 'v-go' }); k.pd(X + 150, day - 60, X + 150, day, { w: 5, c: 'v-go' });
    const B = day - 70; k.nguoi(X - 215, day, 130, { dang: S.vua && KQ[S.vua][1] === 'hong' ? 'om' : S.vua ? 'day' : 'dung' });
    if (che === 'chay') {
      k.ph(X + 210 > k.w - 50 ? k.w - 60 : X + 200, day - 200, 48, 66, { to: 'v-da', bo: 4 }); const Xc = (X + 210 > k.w - 50 ? k.w - 60 : X + 200) + 24; k.pd(Xc, day - 167, Xc + (S.dien ? 0 : 14), day - 167 + (S.dien ? -20 : 18), { w: 7, c: S.dien ? 'q-ms' : 'q-fa' }); k.chu(S.dien ? 'có điện' : 'đã ngắt', Xc, day - 212, { co: 13, dam: 600 });
      k.pn([[Xc, day - 134], [Xc, B - 6], [X + 40, B - 6]], { w: 2 }); k.ph(X - 30, B - 26, 64, 26, { to: 'v-da', bo: 5 }); k.pt(X - 12, B - 13, 5, { to: 'muc', w: 0 }); k.pt(X + 14, B - 13, 5, { to: 'muc', w: 0 });
      const f = S.lua_ * (S.dien ? 1 : .75); if (f > .1) for (const [dx, z, m] of [[0, 1.5, 'q-ms'], [-16, 1, 'q-f'], [15, 1.1, 'q-f'], [0, .8, 'v-xe']]) k.ps('M0-40C12-24 20-16 18-4C16 6-16 6-18-4C-19-16-8-20 0-40Z', X + dx, B - 20, z * f * (1 + .09 * Math.sin(t * 11 + dx)), { to: m, w: 0, mo: .92 });
      if (S.dien && Math.sin(t * 17) > .5) k.ps('M-20-10L-8-4L-14 2L0 8', X + 24, B - 20, 1, { c: 'q-a', w: 2.5 });
    } else if (che === 'mach') {
      k.ph(X - 110, B - 52, 78, 52, { to: 'v-da', bo: 5 }); k.chu('nguồn', X - 71, B - 38, { co: 13 }); k.pt(X - 92, B - 14, 6, { to: 'q-ms', w: 1.4 }); k.pt(X - 50, B - 14, 6, { to: 'muc', w: 1.4 }); k.chu('+', X - 80, B - 15, { dam: 700 }); k.chu('−', X - 62, B - 15, { dam: 700 });
      k.ph(X + 30, B - 84, 96, 84, { to: 'nen', bo: 7 }); const g = S.vua === 'dong' || S.vua === 'doi' ? -1.15 + .1 * Math.sin(t * 40) : S.vua === 'kt' || S.vua === 'nho' ? .35 : -.8; k.pt(X + 78, B - 30, 38, { a0: Math.PI * 1.15, a1: Math.PI * 1.85, w: 1.6 }); k.pd(X + 78, B - 30, X + 78 + Math.sin(g) * 36, B - 30 - Math.cos(g) * 36, { c: 'do', w: 2.5 }); k.chu('V', X + 78, B - 18, { dam: 700, co: 16 });
      const dung = S.vua === 'kt'; k.pn([[X - 92, B - 14], [X - 92, B - 76], [dung ? X + 50 : X + 106, B - 100], [dung ? X + 50 : X + 106, B - 84]], { c: 'q-ms', w: 2.5 }); k.pn([[X - 50, B - 14], [X - 50, B - 60], [dung ? X + 106 : X + 50, B - 92], [dung ? X + 106 : X + 50, B - 84]], { c: 'muc', w: 2.5 }); k.chu('+', X + 50, B - 74, { dam: 700, co: 13 }); k.chu('−', X + 106, B - 74, { dam: 700, co: 13 });
      if (S.vua === 'dong' || S.vua === 'doi' || S.vua === 'tay') k.ps('M-18-12L-4-3L-12 4L6 12M6-14L12 0L20-4', X - 70, B - 66, 1.3, { c: 'q-a', w: 3 });
    } else if (che === 'laser') {
      k.ph(X - 150, B - 34, 70, 22, { to: 'v-kl', bo: 4 }); const v = S.vua, y = B - 23, xk = v === 'chan' || v === 'kinh' ? X + 130 : v === 'nhin' ? X - 190 : k.w; if (v === 'nhin') { k.pd(X - 150, y, X - 196, day - 118, { c: '#ff2a2a', w: 3 }); } else { k.pd(X - 80, y, v === 'guong' ? X + 40 : xk, y, { c: '#ff2a2a', w: 3 }); } if (v === 'chan' || v === 'kinh') k.ph(X + 130, B - 60, 10, 60, { to: 'muc', bo: 2 }); if (v === 'guong') { k.ps('M-14 0H14M-9-9H9V9H-9Z', X + 40, y, 1.2, { to: 'v-nuoc' }); k.pd(X + 40, y, X - 210, day - 120, { c: '#ff2a2a', w: 3 }); }
      if (v === 'kinh') { k.ps('M-10 0H10M-9-4H-1V4H-9ZM2-4H10V4H2Z', X - 213, day - 117, 1, { to: 'q-fa', w: 1.6 }); }
    } else {
      const xa = S.vua === 'xa', xb = xa ? X - 120 : X + 34; k.ph(X + 78, B - 20, 64, 20, { to: 'v-da', bo: 4 }); for (let i = 0; i < 3; i++) k.ps('M0-16C5-9 8-6 7-1C6 3-6 3-7-1C-8-6-3-8 0-16Z', X + 92 + i * 18, B - 20, 1 + .1 * Math.sin(t * 9 + i), { to: 'q-v', w: 0 });
      k.ps('M-8-48H8V-30L24-6Q26 0 20 0H-20Q-26 0-24-6L-8-30Z', xb, B, 1, { to: 'nen' }); k.ps('M-17-14H17L24-6Q26 0 20 0H-20Q-26 0-24-6Z', xb, B, 1, { to: 'q-g', w: 0, mo: .6 }); if (xa) k.ph(xb - 10, B - 54, 20, 8, { to: 'muc' }); else for (let i = 0; i < 4; i++) { const u = (t * .4 + i / 4) % 1; k.pt(xb + Math.sin(u * 7 + i) * 9 + u * 40, B - 52 - u * 44, 4 + u * 8, { c: 'q-g', w: 1.4, mo: 1 - u }); }
      if (S.vua === 'bon' || S.vua === 'ngui' || S.vua === 'cam') k.chu('✕', xb, B - 74, { c: 'do', co: 26, dam: 700 });
    }
    k.chu(VIEC[che].mo, k.w / 2, k.h - 11, { co: 13, c: 'nhat' });
  }
});
})();
