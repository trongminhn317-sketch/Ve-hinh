/* Rơi tự do, nhảy dù, máy bay thả hàng và vòi phun nước ngang */
(() => {
const { so, sx, tx, kep, R, buocBay } = VL;

/* vật thả: hệ số b trong a_cản = b·v² */
const VATROI = {
  bi: ['Viên bi thép', .0028, 'q-v'], phan: ['Viên phấn', .096, 'nen'], giay: ['Tờ giấy phẳng', 9, 'nen'], vo: ['Giấy vo tròn', .28, 'giay2'],
  long: ['Lông chim', 12, 'q-n'], bong: ['Quả bóng bàn', .131, 'q-f'], ro: ['Quả bóng rổ', .021, 'q-f'],
  bd: ['Quả bóng đá', .025, 'nen'], hd: ['Hòn đá cỡ quả bóng đá', .0008, 'v-da'], ta: ['Quả tạ 5 kg', .0006, 'muc']
};
const VAT_VE = { bi: ['bida', 9], phan: ['phan', 9], giay: ['to', 10], vo: ['giay', 10], long: ['long', 10], bong: ['ban', 9], ro: ['ro', 17], bd: ['da', 16], hd: ['hd', 16], ta: ['ta', 14] };
/* giấy phẳng và lông chim lượn qua lại khi có không khí, vật khác rơi thẳng */
const veVat = (k, loai, X, Y, t, roi) => {
  const [v, r] = VAT_VE[loai], lac = roi && (loai === 'giay' || loai === 'long'), q = lac ? Math.sin(t * 3.200) * .55 : loai === 'phan' ? .25 : 0;
  k.vat(v, X + (lac ? Math.sin(t * 3.200 + 1.500) * 11 : 0), Y, r, q); return r;
};

VL.sim('roi', {
  ten: 'Rơi tự do và ống Newton', chuong: 2, nut: 'Thả',
  mo: 'Thả hai vật cùng lúc, có không khí hoặc trong chân không. Chụp vị trí theo từng khoảng thời gian đều để tự tìm ra g.',
  gia: 'Trong không khí: $a=g-bv^2$ với $b=\\dfrac{C\\rho S}{2m}$ của vật thật. Trong chân không hoặc khi bỏ qua sức cản: $a=g$.',
  che: 'che', cao: .62,
  p: {
    che: ['Thí nghiệm', 'dua', { dua: 'Thả hai vật', chup: 'Chụp vị trí đều đặn' }],
    a: ['Vật thứ nhất', 'phan', Object.fromEntries(Object.entries(VATROI).map(([k, v]) => [k, v[0]]))], b: ['Vật thứ hai', 'giay', Object.fromEntries(Object.entries(VATROI).map(([k, v]) => [k, v[0]]))],
    h: ['Độ cao thả $h$', 2, .2, 100, .1, 'm'], kk: ['Có không khí', true], g: ['Nơi thả', '9.8', VL.G], dt: ['Chụp mỗi', .1, .05, .5, .05, 's']
  },
  an: { b: p => p.che === 'chup', dt: p => p.che !== 'chup' },
  anh: { t: .55 }, dt: S => S.p.h > 20 ? 1 / 240 : 1 / 960,
  khoi(S) { const p = S.p; S.v = (p.che === 'chup' ? ['a'] : ['a', 'b']).map(k => ({ l: p[k], s: 0, v: 0, t: null, b: p.kk ? VATROI[p[k]][1] : 0 })); S.anh_ = [[0, 0, 0]]; },
  buoc(S, dt) {
    const p = S.p, g = +p.g, tt = S.t + dt;
    S.v.forEach((o, i) => {
      if (o.t != null) return;
      const f = v => g - o.b * v * v, a = f(o.v), b = f(o.v + a * dt / 2); const v0 = o.v; o.v += b * dt; const s = o.s + (v0 + o.v) / 2 * dt;
      if (s >= p.h) { o.t = S.t + dt * (p.h - o.s) / (s - o.s || 1); o.s = p.h; const [ten] = VL.chamCua(VAT_VE[o.l][0]), nang = o.l === 'ta' || o.l === 'hd'; if (ten) S.keu(ten, { to: kep(o.v / 6, .35, 1.200) * (p.kk ? 1 : .55) }); S.ban('bui', 'cham' + i, { n: nang ? 9 : o.b > 1 ? 2 : 4, toa: 85 }); if (o.l === 'phan') S.ban('manh', 'cham' + i, { n: 7, c: '#ffffff', v: .6 }); if (nang) S.rung(kep(o.v * .8, 2, 9)); } else o.s = s;
      if (Math.floor(tt / .01) > Math.floor(S.t / .01)) { S.luu('v' + i, tt, o.v); S.luu('s' + i, tt, o.s); }
    });
    const n = S.anh_.length; if (p.che === 'chup' && tt >= n * p.dt - 1e-9 && S.v[0].t == null) { S.anh_.push([n * p.dt, S.v[0].s, S.v[0].v]); S.keu('chup', { to: .8, dan: .06 }); }
    if (S.v.every(o => o.t != null)) {
      const [x, y] = S.v;
      if (!y) S.het(`Chạm đất sau ${so(x.t, 3)} s, tốc độ ${so(x.v, 2)} m/s`);
      else { const e = Math.abs(x.t - y.t); S.het(e < .004 ? `Chạm đất cùng lúc sau ${so(x.t, 2)} s` : `${VATROI[(x.t < y.t ? x : y).l][0]} chạm đất trước ${so(e, 2)} s`, e < .004 ? 'dat' : ''); }
    }
  },
  batDau(S) { if (!S.t) { S.keu('kep_'); S.nay_ = {}; } },
  am(S, nen) { const v = Math.max(...S.v.map(o => o.t == null ? o.v : 0)); if (S.p.kk && v > 4) nen('gio', kep(v / 40, .05, 1), .8 + v / 50); },
  ve(S, k) {
    const p = S.p, g = +p.g, e = k.em(S, [-1, 1, 0, p.h * 1.12]), tren = k.nho ? 46 : 34;
    k.khung(-1, 1, 0, e[3], { deu: false, le: [tren, 10, k.mini ? 34 : 48, 10] });
    const D0 = k.Y(0), Yh = k.Y(p.h), M = k.w / 2, trong = p.h <= 3.600, noi = VL.canhTheoG(g, trong ? 'tn' : 'dong'), by = VL.dep(44 / k.sy), hai = Math.min(66, k.w * .15), cot = p.che === 'chup' ? [0] : [-hai, hai], co = Math.min(150, k.w * .36), dat = noi === 'tn' || noi === 'dong';
    k.canh(noi, { y: D0, ds: k.w > 620 ? ['so', '', '', 'ke'] : ['so', '', 'ke'], dongho: false, xmt: .8, dieu: false }); 
    const Xt = Math.max(k.nho ? 62 : 74, M - co - (trong ? 20 : 34)), cao = D0 - Yh, Hn = 1.650 * k.sy, dung = Hn > 120 && Hn < k.h * .86 && Xt - Math.min(52, Hn * .2) - Hn * .16 < 48; /* người đứng che cột số thì bỏ các số sau lưng */
    k.luoi({ deu: false, by, bx: 2 / 12, soX: false, day: D0, boY: v => dung && v < 1.8 }); k.dat(0);
    /* giá thả: trong phòng là cột có tay đòn, ngoài trời là tháp; người đứng cạnh cao đúng tỉ lệ */
    if (trong) { k.ph(Xt - 26, D0 - 6, 52, 7, { to: k.sm('#6b6684', '#8a9a96'), bo: 3 }); k.ph(Xt - 4, Yh - 14, 8, cao + 9, { to: k.sm('#a49dbb', '#73857f'), bo: 2 }); for (let i = 1; i * by * k.sy < cao; i++) k.pd(Xt - 4, D0 - i * by * k.sy, Xt + 4, D0 - i * by * k.sy, { w: 1.300 }); k.ph(Xt - 8, Yh - 20, M + cot.at(-1) + 18 - Xt + 8, 8, { to: k.sm('#a49dbb', '#73857f'), bo: 3 }); }
    else { k.thap(Xt - 14, D0, cao + 6, { w: kep(cao * .24, 34, Math.min(96, Xt * .9)) }); k.ph(Xt - 20, Yh - 20, M + cot.at(-1) + 18 - Xt + 20, 6, { to: k.sm('#8a6a4c', '#a98a63'), bo: 2 }); }
    if (Hn > 12 && Hn < k.h * .86 && !(k.nho && p.che === 'chup')) k.nguoi(Hn > 120 ? Xt - Math.min(52, Hn * .2) : Xt + 26, D0 + (Hn > 120 ? 12 : 3), Hn, { do_: dat ? noi === 'tn' ? 'bs' : 'hs' : 'ph', nu: true, goc: S.t && !S.xong ? [2, [70, 120], [20, 40], [-7, -5], [7, 5]] : [0, S.xong ? [-14, -8] : [96, 132], [12, 8], [-7, -5], [7, 5]], mat: S.loi?.[1] === 'dat' ? 'vui' : S.chay ? 'ngac' : undefined, dau: S.chay ? 0 : -6 });
    if (!p.kk && noi !== 'trang') { /* ống thuỷ tinh đã hút hết không khí và máy bơm */
      const a = M - Math.min(96, k.w * .27) - 16, b = k.w - 2 * a, c = k.c, G = c.createLinearGradient(a, 0, a + b, 0); for (const [t, m] of [[0, .5], [.1, .1], [.5, .02], [.86, .12], [1, .42]]) G.addColorStop(t, `rgba(${k.toi ? '170,215,235' : '120,165,215'},${m})`); k.ph(a, 6, b, D0 - 4, { to: 'rgba(0,0,0,0)', c: k.sm('#6b8fc0', '#9cc3d8'), w: 2.400, bo: 30 }); c.fillStyle = G; c.beginPath(); c.roundRect(a, 6, b, D0 - 4, 30); c.fill(); k.ps(`M${a + 13} 48V${D0 - 40}M${a + 21} 44V${90}`, 0, 0, 1, { c: 'rgba(255,255,255,.75)', w: 3.400 }); k.ph(a - 6, D0 - 8, b + 12, 11, { to: k.sm('#8d99b3', '#5d707a'), bo: 3 });
      const f = k.nho && p.che === 'chup' ? -1 : 1, X = f < 0 ? a - 32 : a + b + 32; if (X < k.w - 20) { k.pn([[f < 0 ? a : a + b, D0 - 16], [X - 12 * f, D0 - 16]], { w: 5, c: k.sm('#6b6684', '#8a9a96') }); k.ph(X - 17, D0 - 32, 36, 32, { to: 'q-p', bo: 5 }); k.pt(X + 1, D0 - 18, 9, { to: 'nen', w: 1.300 }); k.pd(X + 1, D0 - 18, X - 5, D0 - 13, { c: 'do', w: 2 }); }
      k.chu('Ống hút hết không khí', M, D0 + 38, { co: 13, dam: 600 });
    } else if (!p.kk) k.chu('Mặt Trăng không có không khí', M, D0 + 38, { co: 13, dam: 600 });
    const X2 = M + co; k.pd(M - co, Yh, X2, Yh, { w: 1.500, dut: [6, 5], c: 'muc' }); k.chu(`h = ${so(p.h, 2)} m`, ...(!k.nho ? [X2 + (p.che === 'chup' ? 20 : 8), Yh] : p.che === 'chup' ? [M + 27, Yh - 12] : [k.w - 8, Yh + 17]), { can: k.nho && p.che !== 'chup' ? 'right' : 'left', dam: 700 });
    const kv = Math.min(90, k.h * .2) / Math.sqrt(2 * g * p.h), mo = kep(S.t * 9, 0, 1);
    if (p.che === 'chup') { const n = S.anh_.length, t0 = (n - 1) * p.dt; k.mayAnh(k.w - (k.nho ? 40 : 66), D0 + 10, k.nho ? .8 : 1.050, S.t > 0 && S.v[0].t == null && n > 1 ? kep(1 - (S.t - t0) / Math.min(.09, p.dt * .8), 0, 1) : 0); }
    S.v.forEach((o, i) => {
      const X = M + cot[i], r = VAT_VE[o.l][1], ct = o.l === 'giay' || o.l === 'long' ? 4 : o.l === 'phan' ? 11 : r, [ten, nay] = VL.chamCua(VAT_VE[o.l][0]);
      k.neo('cham' + i, X, D0 - 2); k.kepTha(X, Yh - 8 - ct, S.t || S.xong ? mo : 0);
      let Y = k.Y(p.h - o.s); if (o.t != null) { const [, dy, n] = VL.nayTiep(S.t - o.t + S.sau(), 0, o.v, nay * (p.kk || o.l !== 'long' ? 1 : 0), g); Y = D0 - ct - dy * k.sy; if (n > ((S.nay_ ||= {})[i] || 0)) { S.nay_[i] = n; if (n < 6 && ten) S.keu(ten, { to: .55 / n }); } } else Y = Math.min(Y, D0 - ct);
      k.bong(X, D0 + 2, r * .95, Math.min(300, D0 - Y));
      let yc = Yh - 4; if (p.che === 'chup') S.anh_.forEach(([t, s, v], j) => { const y = k.Y(p.h - s); k.pt(X, y, 6.500, { c: 'q-v', to: j ? k.sm('rgba(31,111,214,.2)', 'rgba(120,180,250,.24)') : undefined, w: 1.700 }); if (j && y - yc >= 14) { yc = y; k.chu(`t = ${so(t, 2)} s`, X - 22, y, { can: 'right', co: 13, dam: 600 }); k.chu(`s = ${so(s, 3)} m`, X + 22, y, { can: 'left', co: 13, dam: 600 }); } });
      if (S.t > 0 && o.t == null && o.v > 1.500) for (const d of [-.6, 0, .6]) k.pd(X + d * r, Y - r - 5, X + d * r, Y - r - 5 - Math.min(46, o.v * kv * (d ? .5 : .8)), { c: k.sm('#ffffff', '#cfe3e6'), w: 2, mo: .75 });
      veVat(k, o.l, X, Y, S.t, S.chay && p.kk && o.t == null);
      if (S.t > 0 && o.t == null) { const f = i ? 1 : -1, d = o.v * kv; k.ten(X + f * 28, Y, X + f * 28, Y + d, { c: 'q-v' }); if (p.che !== 'chup' && d > 10) k.chu(`${so(o.v, 1)} m/s`, X + f * 38, Math.max(k.nho && i ? Yh + 34 : 0, Math.min(D0 - 12, Y + d * .55)), { can: i ? 'left' : 'right', dam: 700 }); }
      if (o.t != null && p.che !== 'chup') k.tam(`${so(o.t, 2)} s`, X, D0 - 62, { co: 16 });
      if (p.che !== 'chup') k.chu(VATROI[o.l][0], X, D0 + 18, { co: 13, dam: 600 });
    });
    k.led(k.w - 12, 30, sx(S.t, 2), 20, { can: 'right' });
    if (!S.chay) k.tay('h', p.che === 'chup' ? X2 : M, Yh, (_, __, ___, py) => { const day = k.h - 48, ty = (day - py) / (day - tren) * S.em_[3]; S.dat('h', +Math.max(.2, ty).toPrecision(2)); });
  },
  doc(S) { const [x, y] = S.v, r = [['Thời gian $t$', sx(S.t, 2), 's'], [y ? VATROI[x.l][0] + ', đã rơi' : 'Đã rơi $s$', so(x.s, 3), 'm'], ['Tốc độ $v$', so(x.v, 2), 'm/s']]; if (y) r.push([VATROI[y.l][0] + ', đã rơi', so(y.s, 3), 'm'], ['Tốc độ $v$', so(y.v, 2), 'm/s']); return r; },
  toan(S) {
    const p = S.p, g = +p.g, t = Math.sqrt(2 * p.h / g);
    if (p.kk && S.v.some(o => o.b > .02)) return [['Có không khí, hợp lực giảm dần', R`a=\dfrac{P-F_c}{m}<g`], ...S.v.map(o => [`${VATROI[o.l][0]} rơi nhanh nhất tới`, R`v_{gh}=\sqrt{\dfrac{g}{b}}=${tx(Math.sqrt(g / o.b), 1)}\dv{m/s}`]), ['Nếu trong chân không, cả hai chạm đất sau', R`t=\sqrt{\dfrac{2h}{g}}=${tx(t, 2)}\dv{s}`]];
    return [['Thời gian rơi', R`t=\sqrt{\dfrac{2h}{g}}=\sqrt{\dfrac{2\cdot${tx(p.h)}}{${tx(g)}}}=${tx(t, 2)}\dv{s}`], ['Tốc độ chạm đất', R`v=gt=\sqrt{2gh}=${tx(Math.sqrt(2 * g * p.h), 2)}\dv{m/s}`], ['Quãng đường rơi sau $t$', R`s=\tfrac12gt^2`]];
  },
  bang(S) { return S.p.che === 'chup' && S.anh_.length > 1 ? { ten: 'Số đo được từ ảnh', dau: ['$t$ (s)', ...S.anh_.slice(0, 9).map(a => so(a[0], 2))], hang: [['$s$ (m)', ...S.anh_.slice(0, 9).map(a => so(a[1], 3))], ['$v$ (m/s)', ...S.anh_.slice(0, 9).map(a => so(a[2], 2))], ['$2s/t^2$', ...S.anh_.slice(0, 9).map(a => a[0] ? so(2 * a[1] / a[0] ** 2, 2) : '')]] } : null; },
  dothi(S) {
    const t = Math.max(S.t, Math.sqrt(2 * S.p.h / S.p.g)), n = i => VATROI[S.v[i].l][0];
    if (!S.log.v0) return [];
    return [{ ten: 'Tốc độ theo thời gian', x: 't (s)', y: 'v (m/s)', xr: [0, t], s: S.v.map((o, i) => ({ ten: n(i), c: i ? 'q-f' : 'q-v', d: S.log['v' + i] || [] })) }, { ten: 'Quãng đường rơi theo thời gian', x: 't (s)', y: 's (m)', xr: [0, t], s: S.v.map((o, i) => ({ ten: n(i), c: i ? 'q-f' : 'q-v', d: S.log['s' + i] || [] })) }];
  },
  thu: [
    ['Giấy phẳng và viên phấn', { a: 'phan', b: 'giay', kk: true, h: 2 }, 'Tờ giấy có diện tích lớn mà nhẹ nên lực cản nhanh chóng cân bằng trọng lực: rơi chậm và đều.', true],
    ['Vo tròn tờ giấy', { a: 'phan', b: 'vo', kk: true, h: 2 }, 'Cùng tờ giấy ấy, chỉ cần vo lại: khối lượng không đổi mà lực cản giảm hẳn, rơi gần như cùng lúc với viên phấn.', true],
    ['Rút hết không khí', { a: 'bi', b: 'long', kk: false, h: 2 }, 'Lông chim và bi thép rơi như nhau. Gia tốc rơi tự do không phụ thuộc khối lượng.', true],
    ['Tìm g từ bảng số liệu', { che: 'chup', a: 'bi', kk: false, h: 1.3, dt: .1 }, 'Lấy một cột bất kì tính $2s/t^2$: lúc nào cũng ra $g$. Đó là cách suy ra gia tốc từ bảng quãng đường – thời gian.', true],
    ['Trên Mặt Trăng', { a: 'ta', b: 'long', kk: false, g: '1.62', h: 2 }, 'Năm 1971 phi hành gia David Scott thả búa và lông chim trên Mặt Trăng, hai vật chạm đất cùng lúc.', true]
  ]
});

/* ---------------- nhảy dù ---------------- */
VL.sim('du', {
  ten: 'Nhảy dù và tốc độ giới hạn', chuong: 3, nut: 'Nhảy', song: false,
  mo: 'Vì sao rơi mãi mà không nhanh thêm? Xem lực cản lớn dần đến khi cân bằng trọng lực, rồi bật dù.',
  gia: 'Lực cản $F_c=\\dfrac12C\\rho Sv^2$, $\\rho=1,2\\dv{kg/m³}$. Người nằm sấp $CS=0,7\\dv{m²}$; dù mở dần trong 2 s tới diện tích đã chọn với $C=1,4$.',
  tl: 2, cao: .66,
  p: { m: ['Khối lượng người và dù $m$', 80, 40, 130, 5, 'kg'], hm: ['Mở dù ở độ cao', 900, 100, 2500, 50, 'm'], S: ['Diện tích dù', 25, 5, 60, 1, 'm²'], g: ['Gia tốc rơi tự do', 9.8, 1.6, 12, .1, 'm/s²'] },
  anh: { t: 20, p: { hm: 2300 } },
  khoi(S) { S.y = 2500; S.v = 0; S.mo = 0; S.F = 0; },
  batDau(S) { if (!S.t) S.keu('vut'); },
  am(S, nen) { const g = S.mo > .5 ? .12 : 1; nen('gio', kep(S.v / 52, .06, 1.200) * (S.mo > .5 ? 1.600 : 1), .6 + S.v / 48 * g + .1); if (S.t < 9) nen('maybay', .9 * Math.exp(-S.t / 2.500), 1 - .02 * S.t); },
  buoc(S, dt) {
    const p = S.p; if (S.y <= p.hm && S.mo < 1) { if (!S.mo) { S.keu('phut'); S.rung(5); } S.mo = Math.min(1, S.mo + dt / 2); }
    const cs = .7 + S.mo * S.mo * 1.4 * p.S, F = .6 * cs * S.v * S.v; S.F = F; S.cs = cs; S.v += (p.g - F / p.m) * dt; S.y -= S.v * dt;
    if (Math.floor((S.t + dt) * 5) > Math.floor(S.t * 5)) { S.luu('v', S.t, S.v); S.luu('F', S.t, F); S.luu('P', S.t, p.m * p.g); }
    if (S.y <= 0) { S.y = 0; S.keu(S.v < 7 ? 'co' : 'dat_', { to: S.v < 7 ? .8 : 1.300 }); S.ban('co', 'chan', { n: 9 }); S.ban('bui', 'chan', { n: S.v < 7 ? 5 : 16 }); if (S.v >= 7) S.rung(11); S.het(S.v < 7 ? `Tiếp đất ở ${so(S.v, 1)} m/s, như nhảy từ độ cao ${so(S.v * S.v / 2 / p.g, 1)} m` : `Chạm đất ở ${so(S.v, 1)} m/s: quá nhanh, dù quá nhỏ hoặc mở quá muộn`, S.v < 7 ? 'dat' : 'hong'); }
  },
  ve(S, k) {
    const c = k.c, T = VL.HOATIET, X = k.w * .5, Y = k.h * .56, s = 6, mo = S.mo * S.mo, chan = Y + 24, day = chan + S.y * s, u = S.sau(), roi = 2500 - S.y;
    /* trời cao, mặt đất xa xa lớn dần, rồi tới cánh đồng thật khi xuống thấp */
    k.canh('cao', { may: false, xmt: .84 });
    const gan = kep((150 - S.y) / 50, 0, 1);
    if (gan < 1) {
      const h0 = k.h * .7, H = k.h - h0, q = 1 - S.y / 2500, o = 16 + 90 * q * q; c.save(); c.beginPath(); c.rect(-20, h0, k.w + 40, H + 20); c.clip(); T.doc(k, -20, h0, k.w + 40, H + 20, k.toi ? ['#1b3a48', '#24523f'] : ['#cfe6ee', '#a9d491']);
      for (let j = 0, y = h0, a = 3 + 7 * q; y < k.h + 16; j++) { for (let i = -9; i < 9; i++) { const m = [['#b9dc98', '#2c5f49'], ['#d9e39a', '#4b6a46'], ['#93c97f', '#255440'], ['#e6cf8f', '#5f6a45'], ['#8fc4a2', '#2b6352']][(i * 7 + j * 3 + 90) % 5], w0 = o * (1 + j * .9), w1 = o * (1 + (j + 1) * .9); c.beginPath(); c.moveTo(X + i * w0, y); c.lineTo(X + (i + .97) * w0, y); c.lineTo(X + (i + .97) * w1, y + a - .8); c.lineTo(X + i * w1, y + a - .8); c.closePath(); c.fillStyle = k.sm(...m); c.globalAlpha = .4 + .5 * q; c.fill(); } y += a; a *= 1.500; } c.globalAlpha = 1; c.restore();
      const g = c.createLinearGradient(0, h0 - 26, 0, h0 + H * .6); g.addColorStop(0, k.toi ? 'rgba(20,46,66,0)' : 'rgba(226,241,253,0)'); g.addColorStop(.28, k.toi ? 'rgba(26,56,74,.95)' : 'rgba(226,241,253,.95)'); g.addColorStop(1, k.toi ? 'rgba(20,46,66,0)' : 'rgba(226,241,253,0)'); c.fillStyle = g; c.fillRect(-20, h0 - 26, k.w + 40, H * .6 + 26);
      for (let i = 0; i < 9; i++) { const r = T.ngau(i * i * 37 + i * 211 + 5), W = k.h + 240, yy = ((r(0, W) - roi * s * (.12 + .2 * r()) - k.tg * 2) % W + W) % W - 110; T.may(k, r(0, k.w), yy, r(.45, 1.150) * k.u, .95); }
    }
    if (gan > 0) { const dy = day - chan; c.save(); c.globalAlpha = gan; T.cn(k, -20, -20, k.w + 40, dy + 22, k.sm('#a6d2f5', '#0a1727')); c.translate(0, dy); k.canh('dong', { y: chan, dieu: false }); c.restore(); c.globalAlpha = 1; }
    /* vệt gió lao ngược lên khi đang rơi nhanh */
    if (S.chay && S.v > 9) { const r = T.ngau(5); for (let i = 0; i < 16; i++) { const W = k.h + 120, x = r(0, k.w), y = W - ((r(0, W) + roi * s * r(.7, 1.200)) % W) - 60; k.pd(x, y, x, y + S.v * .9, { c: k.sm('#ffffff', '#bcd6e0'), w: 1.800, mo: .6 }); } }
    if (roi < 120) { const x = X + S.t * 90 - 24, y = Y - 6 - roi * s * .9; k.maybay(x, y, Math.min(330, k.w * .62)); k.ph(x - 16, y - 13, 24, 34, { to: k.sm('#4a4560', '#0d1216'), bo: 4 }); }
    c.save(); c.translate(X, chan); c.rotate((S.xong ? 0 : Math.sin(k.tg * 1.300) * .075 * mo)); const zz = kep(k.h / 420, .62, 1); c.scale(zz, zz); c.translate(-X, -chan); k.neo('chan', X, chan);
    if (mo > .02) { /* dù nhiều múi, chạm đất thì xẹp xuống một bên */
      const r = 18 + 58 * mo * Math.sqrt(S.p.S / 25), cy = Y - 74 - r * .25, xep = S.v < 7 || S.xong ? kep(u * .9, 0, 1) : 0; c.save(); if (xep) { c.translate(X + 30 * xep, chan); c.rotate(1.350 * xep); c.scale(1, 1 - .45 * xep); c.translate(-X, -chan); }
      for (const a of [-1, -.62, -.25, .25, .62, 1]) k.pd(X + a * r, cy, X + a * 5, Y - 22, { c: 'muc', w: 1, mo: .7 }); const n = 7, rung = S.chay ? Math.sin(k.tg * 9) * .02 : 0;
      for (let i = 0; i < n; i++) { const a = -Math.cos(Math.PI * i / n) * r, b = -Math.cos(Math.PI * (i + 1) / n) * r, d = -r * (1.050 + rung); c.beginPath(); c.moveTo(X + a, cy); c.quadraticCurveTo(X + a * .98, cy + d * .82, X, cy + d); c.quadraticCurveTo(X + b * .98, cy + d * .82, X + b, cy); c.quadraticCurveTo(X + (a + b) / 2, cy - r * .16, X + a, cy); c.closePath(); c.fillStyle = [k.sm('#e2543a', '#c94f38'), k.sm('#ffffff', '#dfe7e4'), k.sm('#ffc93c', '#d9a93a')][i % 3]; c.fill(); c.lineWidth = 1.300; c.strokeStyle = k.m('muc'); c.stroke(); }
      c.restore();
    }
    const f = S.chay ? Math.sin(k.tg * 26) * 3 : 0, tot = S.loi?.[1] === 'dat', H = 52;
    k.nguoi(X, S.xong || mo > .02 ? chan : Y, H, S.xong ? tot ? { do_: 'dx', dang: u > .4 ? 'mung' : 'khuyu', mat: 'vui' } : { do_: 'dx', dang: 'khuyu', mat: 'dau' } : mo > .02 ? { do_: 'dx', goc: [0, [-160, -172], [160, 172], [16 + f, 4], [-4 - f, -14]] } : S.t > 0 ? { do_: 'dx', goc: [84, [146 + f, 96 - f], [58 - f, 28], [-98 + f, -142], [-80 - f, -130]], hong: true, mat: 'ngac' } : { do_: 'dx', dang: 'nhao', hong: true });
    c.restore();
    const P = S.p.m * S.p.g, kF = 84 / P, Y1 = Y + 6, Xf = X + Math.min(118, k.w * .27);
    if (!S.xong) k.ten(Xf, Y1, Xf, Y1 + P * kF, { c: 'q-p', w: 3.600, nhan: `P = ${so(P, 0)} N` });
    if (S.F > 3 && !S.xong) k.ten(Xf, Y1, Xf, Y1 - Math.min(S.F * kF, 190), { c: 'q-ms', w: 3.600, nhan: `F_c = ${so(S.F, 0)} N` });
    /* thước độ cao */
    k.ph(14, 20, 12, k.h - 40, { to: 'nen', c: 'muc', bo: 6, w: 1.400 }); const yq = v => 20 + (k.h - 40) * (1 - v / 2500); k.ph(15.500, yq(S.y), 9, k.h - 21.500 - yq(S.y), { to: 'q-f', w: 0, bo: 4, mo: .55 }); for (let i = 0; i <= 5; i++) k.chu(`${so(i * 500, 0)} m`, 42, yq(i * 500) + (i === 5 ? 6 : i ? 0 : -6), { can: 'left', co: 13, dam: 600 });
    k.pn([[26, yq(S.y)], [38, yq(S.y) - 7], [38, yq(S.y) + 7]], { to: 'q-f', w: 1, kin: true }); k.pd(12, yq(S.p.hm), 28, yq(S.p.hm), { c: 'do', w: 3 });
    if (!S.chay) { k.tay('hm', 20, yq(S.p.hm), (_, __, ___, py) => S.dat('hm', (1 - (py - 20) / (k.h - 40)) * 2500)); if (!S.t && !k.dangKeo && !k.nho) k.chu('mở dù ở đây', 92, yq(S.p.hm) - 1 + (Math.abs(S.p.hm % 500 - 250) > 170 ? -20 : 0), { can: 'left', co: 13, c: 'do', dam: 600 }); }
  },
  doc(S) { return [['Thời gian', sx(S.t, 1), 's'], ['Độ cao', so(S.y, 0), 'm'], ['Tốc độ', sx(S.v, 1), 'm/s'], ['', so(S.v * 3.6, 0), 'km/h'], ['Hợp lực $P-F_c$', so(S.p.m * S.p.g - S.F, 0), 'N']]; },
  toan(S) { const p = S.p, cs = S.cs || .7, a = p.g - S.F / p.m; return [['Gia tốc lúc này', R`a=\dfrac{P-F_c}{m}=\dfrac{${tx(p.m * p.g, 0)}-${tx(S.F, 0)}}{${tx(p.m)}}=${tx(a, 2)}\dv{m/s²}`], ['Rơi đều khi $F_c=P$, tức là', R`v_{gh}=\sqrt{\dfrac{2mg}{C\rho S}}=${tx(Math.sqrt(p.m * p.g / .6 / cs), 1)}\dv{m/s}`]]; },
  dothi(S) { return S.log.v ? [{ ten: 'Tốc độ rơi', x: 't (s)', y: 'v (m/s)', s: [{ c: 'q-v', d: S.log.v }] }, { ten: 'Lực cản và trọng lực', x: 't (s)', y: 'F (N)', yr: [0, S.p.m * S.p.g * 2.4], s: [{ ten: '$F_c$', c: 'q-ms', d: S.log.F }, { ten: '$P$', c: 'q-p', d: S.log.P }] }] : []; },
  nutThem: () => [['Mở dù ngay', S => { S.p.hm = Math.round(S.y); }]],
  thu: [['Người nặng hơn', { m: 120 }, 'Trọng lực lớn hơn nên phải rơi nhanh hơn lực cản mới đuổi kịp: tốc độ giới hạn tăng theo $\\sqrt m$.', true], ['Dù nhỏ', { S: 8 }, 'Diện tích dù nhỏ, lực cản chỉ cân bằng trọng lực khi tốc độ còn lớn, tiếp đất nguy hiểm.', true], ['Mở dù quá muộn', { hm: 100 }, 'Dù cần khoảng 2 s để căng và vài chục mét để hãm lại.', true]]
});

/* ---------------- ném ngang trong đời sống ---------------- */
VL.sim('tha-hang', {
  ten: 'Thả hàng từ máy bay, vòi phun nước', chuong: 2, nut: 'Bắt đầu', cao: .54,
  mo: 'Phải thả gói hàng trước mục tiêu bao xa? Đứng cách đám cháy bao nhiêu để nước tới đúng chỗ, có gió thì sao?',
  gia: 'Bỏ qua sức cản khi không có gió. Khi có gió, tia nước chịu lực cản theo vận tốc tương đối với không khí, hệ số cản hiệu dụng $b=0,012\\dv{1/m}$.',
  che: 'che',
  p: {
    che: ['Tình huống', 'may', { may: 'Máy bay thả hàng', lien: 'Thả liên tiếp', voi: 'Vòi phun ngang' }],
    v0: ['Tốc độ ngang $v_0$', 40, 1, 120, .5, 'm/s'], h: ['Độ cao $h$', 45, .5, 500, .5, 'm'], xa: ['Thả trước mục tiêu', 80, 0, 600, 1, 'm'],
    dt: ['Thả cách nhau $\\Delta t$', 1, .1, 5, .05, 's'], gio: ['Gió (âm là ngược chiều phun)', 0, -15, 15, .5, 'm/s'], cach: ['Đứng cách đám cháy', 14, 1, 40, .5, 'm'], g: ['Gia tốc rơi tự do $g$', 10, 1, 25, .1, 'm/s²']
  },
  an: { xa: p => p.che !== 'may', dt: p => p.che !== 'lien', gio: p => p.che !== 'voi', cach: p => p.che !== 'voi' },
  anh: { t: 4.2, p: { xa: 120 } }, dt: 1 / 240,
  doi(S, key) { if (key === 'che') Object.assign(S.p, { may: { v0: 40, h: 45 }, lien: { v0: 12, h: 45, dt: .75 }, voi: { v0: 20, h: 3.2 } }[S.p.che]); const voi = S.p.che === 'voi', c = S.chay; S.t = 0; S.xong = false; S.log = {}; S.loi = null; S.chay = voi && c; S.d.khoi(S); },
  khoi(S) {
    const p = S.p; S.T = Math.sqrt(2 * p.h / p.g); S.L = p.v0 * S.T; S.v = []; S.roi = []; S.x = p.che === 'lien' ? 0 : -Math.max(p.xa, S.L) * 1.12; S.daTha = 0; S.tia = 0; S.tat = 0;
    S.b = p.gio ? .012 : 0; if (p.che === 'voi') { const m = [[0, p.h]]; let q = [0, p.h, p.v0, 0]; for (let i = 0; i < 4000 && q[1] > 0; i++) { q = buocBay(q, 1 / 120, p.g, S.b, p.gio); m.push([q[0], Math.max(0, q[1])]); } S.duong = m; S.Lg = q[0]; }
  },
  buoc(S, dt) {
    const p = S.p, t = S.t + dt;
    if (p.che === 'voi') { S.tia += dt; if (S.tia > .035) { S.tia = 0; S.v.push([0, p.h, p.v0 * (1 + (Math.random() - .5) * .03), (Math.random() - .5) * .25]); } S.v = S.v.map(q => buocBay(q, dt, p.g, S.b, p.gio)).filter(q => { if (q[1] > 0) return true; if (Math.random() < .5) S.ban('nuoc', q[0], 0, { n: 2, v: .6, toa: 60 }); return false; }); const tr = S.t > S.T && Math.abs((S.b ? S.Lg : S.L) - p.cach) < .5; if (tr && !S.tat) { S.keu('xit'); S.noi('Nước tới đúng chỗ, lửa đang tắt', 'dat'); } S.tat = kep((S.tat || 0) + (tr ? dt * .55 : -dt * .8), 0, 1); return; }
    S.x += p.v0 * dt;
    if (p.che === 'may' ? !S.daTha && S.x >= -p.xa : S.daTha < 7 && t >= S.daTha * p.dt) { S.v.push([S.x, p.h, p.v0, 0, S.x]); S.daTha++; S.keu('kep_', { to: .8 }); }
    for (const q of S.v) if (q[1] > 0) { q[0] += q[2] * dt; q[1] -= q[3] * dt + .5 * p.g * dt * dt; q[3] += p.g * dt; if (q[1] <= 0) { q[1] = 0; q[0] = q[4] + S.L; S.roi.push(q[0]); S.keu('thung', { to: p.che === 'may' ? 1.200 : .8 }); S.ban('bui', q[0], 0, { n: 9 }); S.ban('dat', q[0], 0, { n: 6 }); if (p.che === 'may') S.rung(5); } }
    if (p.che === 'may' && S.roi.length) { const e = S.roi[0]; const tr = Math.abs(e) <= Math.max(1.5, S.L * .015); S.het(tr ? `Trúng mục tiêu! Thả trước ${so(p.xa, 0)} m` : e > 0 ? `Quá mục tiêu ${so(e, 1)} m: phải thả sớm hơn` : `Rơi trước mục tiêu ${so(-e, 1)} m: thả sớm quá`, tr ? 'dat' : 'hong'); }
    if (p.che === 'lien' && S.roi.length >= 7) S.het(`Hai điểm rơi liên tiếp cách nhau đúng ${so(p.v0 * p.dt, 2)} m`, 'dat');
  },
  am(S, nen) { const p = S.p; if (p.che === 'voi') { nen('voi', .9); nen('lua', .9 * (1 - S.tat)); if (p.gio) nen('gio', Math.abs(p.gio) / 14, .9); return; } if (p.v0 > 30) nen('maybay', 1, .85 + p.v0 / 260); else nen('drone', .9, .85 + p.v0 / 90); if (S.v.some(q => q[1] > 0)) nen('gio', kep(Math.max(...S.v.map(q => q[1] > 0 ? q[3] : 0)) / 45, .05, .8), 1.100); },
  ve(S, k) {
    const p = S.p, voi = p.che === 'voi', x0 = voi ? -Math.max(3.200, p.h * .5) : p.che === 'lien' ? -S.L * .06 - 3 : -Math.max(p.xa, S.L) * 1.150, x1 = voi ? Math.max(S.L, p.cach, S.Lg || 0) * 1.120 + 2.500 : p.che === 'lien' ? S.L + p.v0 * p.dt * 6.600 : Math.max(S.L - p.xa, 0) + S.L * .16 + 6;
    const e = k.em(S, [x0, x1, 0, p.h * (voi ? 1.500 : 1.220)]);
    k.khung(...e, { le: [14, 12, k.mini ? 30 : voi ? 56 : 44, 12], nx: 0, ny: 0 });
    const Y = k.Y(p.h), D0 = k.Y(0), u = S.sau();
    if (voi) {
      k.canh('pho', { y: D0, hat: 3, yv: D0 + 34, xmt: .2 }); k.luoi({ day: D0, dv: 'm', soX: false, soY: false }); k.dat(0);
      const X = k.X(0), D = k.X(p.cach), z = kep(k.h / 330, .75, 1.250), L = S.b ? S.Lg : S.L, tat = S.tat || 0;
      if (p.gio) { k.vetGio(p.gio, 20, D0 - 40, { n: 10 }); k.tam(p.gio < 0 ? `gió ngược ${so(-p.gio, 1)} m/s` : `gió xuôi ${so(p.gio, 1)} m/s`, k.w / 2, 20); }
      /* ngôi nhà đang cháy */
      k.ph(D - 44 * z, D0 - 58 * z, 88 * z, 58 * z, { to: k.sm('#f3dcc0', '#6b5a48'), bo: 1 }); k.ps('M-52-58L0-92L52-58Z', D, D0, z, { to: k.sm('#c4614a', '#7a4335') }); for (const a of [-26, 26]) k.ph(D + (a - 9) * z, D0 - 46 * z, 18 * z, 20 * z, { to: tat < .9 ? '#ffb347' : k.sm('#5c5570', '#1c2a30'), w: 1.300, bo: 1 }); k.ph(D - 9 * z, D0 - 34 * z, 18 * z, 34 * z, { to: k.sm('#7a5238', '#4e3a2a'), w: 1.300, bo: 1 });
      k.khoiBay(D + 4, D0 - 84 * z, 1.500 * z, { m: tat > .5 ? k.sm('#f4f6fa', '#c9d5da') : k.sm('#7c788c', '#586469'), gio: 20 + p.gio * 6, mo: .5 }); if (tat < .97) { const q = (1 - tat) * z; k.lua(D - 25 * z, D0 - 40 * z, .82 * q); k.lua(D + 26 * z, D0 - 40 * z, .9 * q, { quang: false }); k.lua(D, D0 - 78 * z, 1.150 * q); k.lua(D + 2, D0, 1.250 * q); }
      /* xe chữa cháy, thang nâng và người cầm vòi */
      const ms = 1.700 * k.s, H = Math.max(34, ms), chan = Math.min(D0, Y + H * .56), xe = Math.min(150, Math.max(64, X - 6)); if (chan < D0 - 8) { const Xc = X - 16; k.xe(X - xe * .5 - 4, D0 + 6, xe, { loai: 'tai', to: k.sm('#d9402b', '#b83a28'), thung: k.sm('#c93622', '#a13222'), lai: false }); k.pd(Xc - 20, D0 - xe * .3, Xc - 4, chan, { w: 5, c: k.sm('#8d99b3', '#8ea2ac') }); k.pd(Xc - 6, D0 - xe * .3, Xc + 8, chan, { w: 5, c: k.sm('#8d99b3', '#8ea2ac') }); for (let i = 1; i < 9; i++) { const t = i / 9, y = D0 - xe * .3 + (chan - D0 + xe * .3) * t; k.pd(Xc - 20 + 16 * t, y, Xc - 6 + 14 * t, y, { w: 2, c: k.sm('#8d99b3', '#8ea2ac') }); } k.ph(X - 34, chan - 2, 46, 6, { to: k.sm('#6b6684', '#8a9a96'), bo: 2 }); } else k.xe(X - xe * .62 - H * .3, D0 + 6, xe, { loai: 'tai', to: k.sm('#d9402b', '#b83a28'), thung: k.sm('#c93622', '#a13222'), lai: false });
      const giat = S.chay ? Math.sin(k.tg * 31) * .8 : 0; k.nguoi(X - H * .3 + giat, chan, H, { do_: 'cc', goc: [8, [62, 88], [40, 82], [-22, -14], [26, 8]], mat: tat > .9 ? 'vui' : 'nham' });
      k.n(S.duong, { c: 'q-v', w: 1.800, dut: [3, 6], mo: .8 });
      if (S.chay) { const Q = S.v.filter((_, i, a) => i % 2 === 0 || i === a.length - 1).sort((a, b) => b[0] - a[0]).map(q => [k.X(q[0]), k.Y(q[1])]); Q.push([X + 6, Y]); k.tiaNuoc(Q, kep(.16 * k.s, 5, 9)); for (const q of S.v) if (q[0] > L * .35) k.pt(k.X(q[0]), k.Y(q[1]) + Math.sin(q[0] * 9) * 5, 1.800, { to: k.sm('#d9f0ff', '#cfeafc'), w: 0 }); }
      k.ph(X - 16, Y - 4, 24, 8, { to: 'v-kl', bo: 2 });
      const yd = D0 + 27; k.ten(X, yd, k.X(L), yd, { w: 1.800, c: 'muc' }); for (const x of [X, k.X(L)]) k.pd(x, yd - 8, x, yd + 8, { w: 1.400 }); k.tam(`tới ${so(L, 1)} m`, (X + k.X(L)) / 2, yd);
      k.tay('c', D, D0 - 4, x => S.dat('cach', x), { r: 6 }); k.tay('h', X - H * .3 - 24, Y, (_, y) => S.dat('h', y));
      return;
    }
    k.canh('dong', { y: D0, dieu: false, hat: p.che === 'lien' ? 4 : 2, xmt: .84 }); k.luoi({ day: D0, dv: 'm', boY: v => p.che !== 'voi' && Math.abs(v - p.h) * k.s < 40 }); k.dat(0);
    const nem = p.v0 > 30, Xm = nem && S.xong ? k.X(S.x) + u * p.v0 * k.s : k.X(S.x), bay = nem ? Math.sin(k.tg * 1.900) * 1.500 : Math.sin(k.tg * 3) * 1.500;
    if (p.che === 'may') {
      const X = k.X(0); k.bia(X, D0 + 2, { r: 26, nhip: !S.xong }); k.chu('Mục tiêu', X, D0 + 34, { dam: 700 }); const trung = S.loi?.[1] === 'dat'; [[-46, 1], [44, 0], [62, 1]].forEach(([d, nu], i) => { const v = Math.sin(k.tg * 7 + i * 2) * 16; if (X + d < k.w - 8) k.nguoi(X + d, D0 + 5, 34, { do_: i === 1 ? 'nd' : 'hs', nu: !!nu, f: d > 0, goc: S.xong && !trung ? [0, [-12, -6], [12, 8], [-7, -5], [7, 5]] : [0, [-150 + v, -170 + v], trung ? [150 - v, 172] : [12, 8], [-9, -5], [9, 5]], mat: trung ? 'vui' : S.xong ? 'ngac' : undefined }); });
      const Xt = k.X(-p.xa), sat = Xt < 76; if (!S.daTha) { k.pd(Xt, Y, Xt, D0, { c: 'tim', w: 1.600, dut: [6, 5] }); k.chu('chỗ thả', Xt + (sat ? 8 : -8), Y + 26, { co: 13, can: sat ? 'left' : 'right', dam: 600 }); } if (X - Xt > 34) { const yd = D0 - 62; k.ten(X, yd, Xt, yd, { c: 'muc', w: 1.600 }); k.tam(`${so(p.xa, 0)} m`, (X + Xt) / 2, yd); }
    }
    /* vết bay và gói hàng */
    for (const q of S.v) { const d = []; for (let i = 0; i <= 40; i++) { const x = q[4] + (q[0] - q[4]) * i / 40, t = (x - q[4]) / p.v0; d.push([x, Math.max(0, p.h - p.g * t * t / 2)]); } k.n(d, { c: 'q-v', w: 2, mo: .8 }); }
    for (const q of S.v) { const X = k.X(q[0]), y = k.Y(q[1]), a = nem ? 19 : 14; k.bong(X, D0 + 2, a * .7, D0 - y); if (q[1] > 0 && p.che === 'may') { k.pd(Xm, Y + 8, X, y, { c: 'muc', w: 1.200, dut: [3, 4], mo: .7 }); const kv = 62 / Math.hypot(p.v0, p.g * S.T); k.ten(X, y, X + q[2] * kv, y, { c: 'q-n', w: 2.600 }); k.chu('v_x', X + q[2] * kv * .7 + 6, y - 13, { dam: 700 }); k.ten(X, y, X, y + q[3] * kv, { c: 'q-g', w: 2.600 }); if (q[3] * kv > 16) k.chu('v_y', X - 9, Math.min(D0 - 10, y + q[3] * kv * .75), { can: 'right', dam: 700 }); } k.thung(X, q[1] > 0 ? y + a * .5 : D0 + 1, a, a * .86, { q: q[1] > 0 ? Math.sin(q[1] * .3) * .12 : 0, cheo: false, day: true }); }
    if (p.che === 'lien') for (let i = 1; i < S.roi.length; i++) { const a = k.X(S.roi[i - 1]), b = k.X(S.roi[i]), yd = D0 - 28; k.pd(a, yd, b, yd, { w: 1.500 }); k.pd(a, yd - 5, a, yd + 5, { w: 1.500 }); k.pd(b, yd - 5, b, yd + 5, { w: 1.500 }); if (b - a > 34) k.chu(so(S.roi[i] - S.roi[i - 1], 1) + (b - a > 50 ? ' m' : ''), (a + b) / 2, yd - 13, { dam: 700, co: 13 }); }
    if (Xm < k.w + 90) { nem ? k.maybay(Xm, Y - 12 + bay, Math.min(120, k.w * .2)) : k.drone(Xm, Y - 17 + bay, Math.min(84, k.w * .17), S.chay ? .1 : 0, { t: k.tg }); if (!S.xong) k.chu(`${so(p.v0, 1)} m/s`, Xm, Y - (nem ? 50 : 46), { dam: 700 }); }
    if (!S.chay && !S.daTha) { if (p.che === 'may') k.tay('xa', k.X(-p.xa), Y, (x, y) => { S.p.h = Math.max(1, Math.round(y)); S.dat('xa', Math.max(0, -x)); S.d.khoi(S); }); else k.tay('h', Xm, Y + 14, (_, y) => S.dat('h', y)); }
  },
  doc(S) { const p = S.p, q = S.v[S.v.length - 1]; if (p.che === 'voi') return [['Thời gian nước bay', sx(S.T, 2), 's'], ['Không gió tới', sx(S.L, 1), 'm'], ['Có gió tới', sx(p.gio ? S.Lg : S.L, 1), 'm'], ['Cần đứng cách', sx(p.gio ? S.Lg : S.L, 1), 'm']]; return [['Thời gian', sx(S.t, 2), 's'], ['Độ cao hàng', sx(q ? q[1] : p.h, 1), 'm'], ['Tốc độ hàng', sx(q ? Math.hypot(q[2], q[3]) : p.v0, 1), 'm/s'], ['Thời gian rơi', sx(S.T, 2), 's'], ['Đi ngang khi rơi', sx(S.L, 1), 'm']]; },
  toan(S) { const p = S.p; return [['Thời gian rơi chỉ do độ cao quyết định', R`t=\sqrt{\dfrac{2h}{g}}=\sqrt{\dfrac{2\cdot${tx(p.h)}}{${tx(p.g)}}}=${tx(S.T, 2)}\dv{s}`], [p.che === 'voi' ? 'Nước tới được' : 'Trong lúc rơi, hàng vẫn đi ngang', R`L=v_0t=${tx(p.v0)}\cdot${tx(S.T, 2)}=${tx(S.L, 1)}\dv{m}`], p.che === 'lien' && ['Hai điểm rơi liên tiếp cách nhau', R`\Delta x=v_0\,\Delta t=${tx(p.v0)}\cdot${tx(p.dt)}=${tx(p.v0 * p.dt, 2)}\dv{m}`], p.che === 'voi' && p.gio && [p.gio < 0 ? 'Gió ngược làm nước tới gần hơn, phải tiến lại gần đám cháy' : 'Gió xuôi đẩy nước xa hơn, phải lùi lại', R`L'\approx${tx(S.Lg, 1)}\dv{m}`]]; },
  thu: [
    ['Thả ngay trên đầu mục tiêu', { che: 'may', xa: 0, v0: 40, h: 45 }, 'Gói hàng rời máy bay vẫn mang vận tốc ngang của máy bay, nên bay quá mục tiêu.', true],
    ['Thả trước 120 m', { che: 'may', xa: 120, v0: 40, h: 45 }, 'Rơi 3 s, trong 3 s đó đi ngang $40\\cdot3=120$ m. Để ý: máy bay luôn ở ngay phía trên gói hàng.', true],
    ['Thả liên tiếp', { che: 'lien', v0: 12, h: 45, dt: .75 }, 'Các gói rơi trong thời gian bằng nhau nên khoảng cách hai điểm rơi đúng bằng quãng máy bay đi giữa hai lần thả.', true],
    ['Vòi nước gặp gió ngược', { che: 'voi', v0: 20, h: 3.2, gio: -8, cach: 16 }, 'Đang đứng cách 16 m là vừa tới. Có gió ngược, nước hụt lại: phải tiến gần hơn.', true]
  ]
});
})();
