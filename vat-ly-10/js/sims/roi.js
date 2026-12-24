/* Rơi tự do, nhảy dù, máy bay thả hàng và vòi phun nước ngang */
(() => {
const { so, sx, tx, kep, R, buocBay } = VL;

/* vật thả: hệ số b trong a_cản = b·v² */
const VATROI = {
  bi: ['Viên bi thép', .0028, 'q-v'], phan: ['Viên phấn', .096, 'nen'], giay: ['Tờ giấy phẳng', 9, 'nen'], vo: ['Giấy vo tròn', .28, 'giay2'],
  long: ['Lông chim', 12, 'q-n'], bong: ['Quả bóng bàn', .131, 'q-f'], ro: ['Quả bóng rổ', .021, 'q-f'],
  bd: ['Quả bóng đá', .025, 'nen'], hd: ['Hòn đá cỡ quả bóng đá', .0008, 'v-da'], ta: ['Quả tạ 5 kg', .0006, 'muc']
};
const veVat = (k, loai, X, Y, t, roi) => {
  const c = VATROI[loai][2];
  if (loai === 'giay') { const q = roi ? Math.sin(t * 3.2) * .5 : 0; k.ps('M-17-2L17-2L17 1L-17 1Z', X + (roi ? Math.sin(t * 3.2 + 1.5) * 9 : 0), Y, 1, { to: 'nen', q }); }
  else if (loai === 'long') { const q = roi ? Math.sin(t * 3) * .7 : .2; k.ps('M-16 6Q-6-8 14-8Q8 4-10 6M-20 9L10-6', X + (roi ? Math.sin(t * 3 + 1.5) * 10 : 0), Y - 2, 1, { to: 'v-nuoc', c: 'q-n', q }); }
  else if (loai === 'phan') k.ps('M-4-10H4V10H-4Z', X, Y, 1, { to: 'nen', q: .25 });
  else if (loai === 'vo') { k.ps('M-8-3L-3-9L4-8L9-2L7 6L0 9L-7 6Z', X, Y, 1, { to: 'giay2' }); k.ps('M-3-9L0-1L9-2M0-1L-7 6', X, Y, 1, { w: 1 }); }
  else if (loai === 'hd') { k.ps('M-15 2L-11-9L-2-15L9-12L15-3L13 8L4 15L-8 13Z', X, Y, 1, { to: c }); k.ps('M-11-9L-3-4L9-12M-3-4L0 6L13 8M0 6L-8 13', X, Y, 1, { w: 1 }); }
  else {
    k.pt(X, Y, { ta: 13, bong: 9, ro: 16, bd: 15 }[loai] || 8, { to: c, w: 1.6 });
    if (loai === 'ro') k.ps('M-16 0H16M0-16V16M-11-11Q-3 0-11 11M11-11Q3 0 11 11', X, Y, 1, { w: 1.1 });
    if (loai === 'bd') { k.ps('M0-5L5-1L3 5H-3L-5-1Z', X, Y, 1, { to: 'muc', w: 1 }); k.ps('M0-5V-15M5-1L14-5M3 5L9 12M-3 5L-9 12M-5-1L-14-5', X, Y, 1, { w: 1.1 }); }
  }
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
      if (s >= p.h) { o.t = S.t + dt * (p.h - o.s) / (s - o.s || 1); o.s = p.h; } else o.s = s;
      if (Math.floor(tt / .01) > Math.floor(S.t / .01)) { S.luu('v' + i, tt, o.v); S.luu('s' + i, tt, o.s); }
    });
    const n = S.anh_.length; if (p.che === 'chup' && tt >= n * p.dt - 1e-9 && S.v[0].t == null) S.anh_.push([n * p.dt, S.v[0].s, S.v[0].v]);
    if (S.v.every(o => o.t != null)) {
      const [x, y] = S.v;
      if (!y) S.het(`Chạm đất sau ${so(x.t, 3)} s, tốc độ ${so(x.v, 2)} m/s`);
      else { const e = Math.abs(x.t - y.t); S.het(e < .004 ? `Chạm đất cùng lúc sau ${so(x.t, 2)} s` : `${VATROI[(x.t < y.t ? x : y).l][0]} chạm đất trước ${so(e, 2)} s`, e < .004 ? 'dat' : ''); }
    }
  },
  ve(S, k) {
    const p = S.p, e = k.em(S, [-1, 1, 0, p.h * 1.12]);
    const tren = k.nho ? 46 : 30; k.khung(-1, 1, 0, e[3], { deu: false, le: [tren, 10, 30, 10] });
    const by = VL.dep(44 / k.sy), cot = p.che === 'chup' ? [.0] : [-.32, .32];
    k.luoi({ deu: false, by, bx: 2 / 12, soX: false, day: k.Y(0) });
    if (!p.kk) { const a = k.w / 2 - Math.min(170, k.w * .4), b = k.w - 2 * a; k.ph(a, 8, b, k.Y(0) - 8, { to: 'v-troi', c: 'nhat', bo: 26, mo: .55, w: 2.5 }); k.chu('Ống hút hết không khí', k.w / 2, 24, { c: 'nhat', co: 13 }); }
    k.dat(0);
    k.pd(k.w / 2 - 150, k.Y(p.h), k.w / 2 + 150, k.Y(p.h), { w: 1.3, dut: [6, 5], c: 'nhat' }); k.chu(`h = ${so(p.h, 2)} m`, k.w / 2 + 156, k.Y(p.h), { can: 'left' });
    const kv = Math.min(90, k.h * .2) / Math.sqrt(2 * p.g * p.h);
    S.v.forEach((o, i) => {
      const X = k.X(cot[i]), Y = k.Y(p.h - o.s) - (o.t != null ? 8 : 0);
      if (p.che === 'chup') { S.anh_.forEach(([t, s, v], j) => { const y = k.Y(p.h - s); k.pt(X, y, 6, { c: 'q-v', w: 1.5, mo: .7 }); if (j && (S.anh_.length < 12 || j % 2 === 0)) { k.chu(`t = ${so(t, 2)} s`, X - 20, y, { can: 'right', co: 13 }); k.chu(`s = ${so(s, 3)} m`, X + 20, y, { can: 'left', co: 13 }); } }); }
      veVat(k, o.l, X, Y, S.t, S.chay && p.kk && o.t == null);
      if (S.t > 0 && o.t == null) k.ten(X + (i ? 26 : -26), Y, X + (i ? 26 : -26), Y + o.v * kv, { c: 'q-v', nhan: p.che === 'chup' ? '' : `${so(o.v, 1)} m/s` });
      if (o.t != null && p.che !== 'chup') k.chu(`${so(o.t, 2)} s`, X, k.Y(0) - 34, { dam: 700, co: 16 });
      if (p.che !== 'chup') k.chu(VATROI[o.l][0], X, k.h - 12, { co: 13 });
    });
    k.led(k.w - 12, 30, sx(S.t, 2), 20, { can: 'right' });
    if (!S.chay) k.tay('h', k.w / 2, k.Y(p.h), (_, __, ___, py) => { const ty = (k.h - 30 - py) / (k.h - 30 - tren) * S.em_[3]; S.dat('h', +Math.max(.2, ty).toPrecision(2)); });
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
  buoc(S, dt) {
    const p = S.p; if (S.y <= p.hm && S.mo < 1) S.mo = Math.min(1, S.mo + dt / 2);
    const cs = .7 + S.mo * S.mo * 1.4 * p.S, F = .6 * cs * S.v * S.v; S.F = F; S.cs = cs; S.v += (p.g - F / p.m) * dt; S.y -= S.v * dt;
    if (Math.floor((S.t + dt) * 5) > Math.floor(S.t * 5)) { S.luu('v', S.t, S.v); S.luu('F', S.t, F); S.luu('P', S.t, p.m * p.g); }
    if (S.y <= 0) { S.y = 0; S.het(S.v < 7 ? `Tiếp đất ở ${so(S.v, 1)} m/s, như nhảy từ độ cao ${so(S.v * S.v / 2 / p.g, 1)} m` : `Chạm đất ở ${so(S.v, 1)} m/s: quá nhanh, dù quá nhỏ hoặc mở quá muộn`, S.v < 7 ? 'dat' : 'hong'); }
  },
  ve(S, k) {
    const c = k.c, X = k.w * .5, Y = k.h * .56, s = 6, day = Y + S.y * s;
    k.ph(0, 0, k.w, k.h, { to: 'v-troi', w: 0, bo: 0 });
    for (let i = 0; i < 9; i++) { const yy = ((i * 137 + (2500 - S.y) * -s * .5) % (k.h + 160) + k.h + 160) % (k.h + 160) - 60, xx = (i * 211) % k.w; if (S.y > k.h / s) { k.pe(xx, yy, 40, 11, { to: 'nen', w: 0, mo: .9 }); k.pe(xx + 22, yy - 7, 24, 9, { to: 'nen', w: 0, mo: .9 }); } }
    if (day < k.h + 40) { k.ph(-5, day + 2, k.w + 10, k.h, { to: 'v-co', w: 0, bo: 0 }); k.pd(0, day + 2, k.w, day + 2, { w: 2 }); for (let i = 0; i < 5; i++) k.cay(k.w * (.08 + i * .21), day + 2, 42); }
    const mo = S.mo * S.mo;
    if (mo > .02) { const r = 18 + 58 * mo * Math.sqrt(S.p.S / 25); const cy = Y - 74 - r * .25; for (const a of [-1, -.5, 0, .5, 1]) k.pd(X + a * r, cy, X, Y - 26, { c: 'nhat', w: 1 }); k.ps(`M${-r} 0Q${-r} ${-r * 1.05} 0 ${-r * 1.05}Q${r} ${-r * 1.05} ${r} 0Q${r * .75} ${-r * .16} ${r * .5} 0Q${r * .25} ${-r * .16} 0 0Q${-r * .25} ${-r * .16} ${-r * .5} 0Q${-r * .75} ${-r * .16} ${-r} 0Z`, X, cy, 1, { to: 'v-xe' }); }
    k.nguoi(X, Y + (mo > .02 ? 20 : 0), 50, mo > .02 ? { dang: 'gio' } : S.t > 0 ? { goc: [90, [150, 100], [60, 30], [-100, -140], [-80, -130]], hong: true } : { dang: 'dung' });
    const P = S.p.m * S.p.g, kF = 84 / P, Y1 = Y + 6, Xf = X + Math.min(110, k.w * .24);
    k.ten(Xf, Y1, Xf, Y1 + P * kF, { c: 'q-p', nhan: `P = ${so(P, 0)} N` });
    if (S.F > 3) k.ten(Xf, Y1, Xf, Y1 - Math.min(S.F * kF, 190), { c: 'q-ms', nhan: `F_c = ${so(S.F, 0)} N` });
    /* thước độ cao */
    k.ph(14, 20, 12, k.h - 40, { to: 'nen', c: 'nhat', bo: 6 }); const yq = v => 20 + (k.h - 40) * (1 - v / 2500); for (let i = 0; i <= 5; i++) k.chu(`${so(i * 500, 0)} m`, 34, yq(i * 500) + (i === 5 ? 6 : i ? 0 : -6), { can: 'left', co: 13, c: 'nhat' });
    k.pn([[26, yq(S.y)], [38, yq(S.y) - 7], [38, yq(S.y) + 7]], { to: 'q-f', w: 0, kin: true }); k.pd(12, yq(S.p.hm), 28, yq(S.p.hm), { c: 'do', w: 3 });
    if (!S.chay) k.tay('hm', 20, yq(S.p.hm), (_, __, ___, py) => S.dat('hm', (1 - (py - 20) / (k.h - 40)) * 2500));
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
    const p = S.p; S.T = Math.sqrt(2 * p.h / p.g); S.L = p.v0 * S.T; S.v = []; S.roi = []; S.x = p.che === 'lien' ? 0 : -Math.max(p.xa, S.L) * 1.12; S.daTha = 0; S.tia = 0;
    S.b = p.gio ? .012 : 0; if (p.che === 'voi') { const m = [[0, p.h]]; let q = [0, p.h, p.v0, 0]; for (let i = 0; i < 4000 && q[1] > 0; i++) { q = buocBay(q, 1 / 120, p.g, S.b, p.gio); m.push([q[0], Math.max(0, q[1])]); } S.duong = m; S.Lg = q[0]; }
  },
  buoc(S, dt) {
    const p = S.p, t = S.t + dt;
    if (p.che === 'voi') { S.tia += dt; if (S.tia > .035) { S.tia = 0; S.v.push([0, p.h, p.v0 * (1 + (Math.random() - .5) * .03), (Math.random() - .5) * .25]); } S.v = S.v.map(q => buocBay(q, dt, p.g, S.b, p.gio)).filter(q => q[1] > 0); return; }
    S.x += p.v0 * dt;
    if (p.che === 'may' ? !S.daTha && S.x >= -p.xa : S.daTha < 7 && t >= S.daTha * p.dt) { S.v.push([S.x, p.h, p.v0, 0, S.x]); S.daTha++; }
    for (const q of S.v) if (q[1] > 0) { q[0] += q[2] * dt; q[1] -= q[3] * dt + .5 * p.g * dt * dt; q[3] += p.g * dt; if (q[1] <= 0) { q[1] = 0; q[0] = q[4] + S.L; S.roi.push(q[0]); } }
    if (p.che === 'may' && S.roi.length) { const e = S.roi[0]; const tr = Math.abs(e) <= Math.max(1.5, S.L * .015); S.het(tr ? `Trúng mục tiêu! Thả trước ${so(p.xa, 0)} m` : e > 0 ? `Quá mục tiêu ${so(e, 1)} m: phải thả sớm hơn` : `Rơi trước mục tiêu ${so(-e, 1)} m: thả sớm quá`, tr ? 'dat' : 'hong'); }
    if (p.che === 'lien' && S.roi.length >= 7) S.het(`Hai điểm rơi liên tiếp cách nhau đúng ${so(p.v0 * p.dt, 2)} m`, 'dat');
  },
  ve(S, k) {
    const p = S.p, voi = p.che === 'voi', x0 = voi ? -2 : p.che === 'lien' ? -S.L * .06 - 3 : -Math.max(p.xa, S.L) * 1.15, x1 = voi ? Math.max(S.L, p.cach, S.Lg || 0) * 1.12 + 1 : p.che === 'lien' ? S.L + p.v0 * p.dt * 6.6 : Math.max(S.L - p.xa, 0) + S.L * .16 + 6;
    const e = k.em(S, [x0, x1, 0, p.h * (voi ? 1.5 : 1.22)]);
    k.khung(...e, { le: [14, 12, 34, 12], nx: 0, ny: 0 }); 
    k.luoi({ day: k.Y(0), dv: 'm' });
    k.dat(0);
    const Y = k.Y(p.h);
    if (voi) {
      const X = k.X(0), D = k.X(p.cach);
      k.n(S.duong, { c: 'q-v', w: 1.5, dut: [3, 6], mo: .8 });
      if (p.gio) { for (let i = 0; i < 6; i++) { const yy = 26 + i * 22, d = (performance.now() / 14 * Math.sign(p.gio) + i * 131) % k.w; const xx = (d + k.w) % k.w; k.ten(xx, yy, xx + p.gio * 3, yy, { c: 'q-g', w: 1.6, mo: .55 }); } k.chu(p.gio < 0 ? 'gió ngược' : 'gió xuôi', k.w / 2, 16, { dam: 600, c: 'muc' }); }
      if (p.h > 2.4 * 1.4) k.ph(X - 26, Y + 4, 22, k.Y(0) - Y - 4, { to: 'v-da', bo: 1 }); else k.nguoi(X - 14, k.Y(0), Math.max(36, 1.7 * k.s), { dang: 'day' });
      k.ph(X - 20, Y - 5, 24, 10, { to: 'v-kl', bo: 2 });
      for (const q of S.v) k.pt(k.X(q[0]), k.Y(q[1]), 2.6, { to: 'q-v', w: 0, mo: .85 });
      /* đám cháy */
      const f = 1 + (S.chay ? .12 * Math.sin(performance.now() / 70) : 0), tat = S.chay && S.t > S.T && Math.abs((S.b ? S.Lg : S.L) - p.cach) < .5;
      if (!tat) for (const [a, b, m] of [[1, 0, 'q-ms'], [.66, 1, 'q-f'], [.36, 2, 'v-xe']]) k.ps('M0-34C10-20 17-14 15-4C14 4-14 4-15-4C-16-13-7-17 0-34Z', D, k.Y(0), a * f, { to: m, w: 0 }); else k.chu('Đã dập được', D, k.Y(0) - 30, { dam: 700, c: 'la' });
      k.pd(D, k.Y(0) + 2, D, k.Y(0) + 10, { w: 2 });
      const L = S.b ? S.Lg : S.L; k.ten(X, k.Y(0) - 14, k.X(L), k.Y(0) - 14, { w: 1.4, c: 'muc' }); k.chu(`tới ${so(L, 1)} m`, (X + k.X(L)) / 2, k.Y(0) - 26, { dam: 700 });
      if (S.chay) k.nuoc; k.tay('c', D, k.Y(0) - 8, x => S.dat('cach', x), { r: 6 }); k.tay('h', X - 8, Y, (_, y) => S.dat('h', y));
      return;
    }
    if (p.che === 'may') { const X = k.X(0), Y0 = k.Y(0); for (const [r, m] of [[24, 'q-ms'], [15, 'nen'], [7, 'q-ms']]) k.pe(X, Y0, r, r * .28, { to: m, w: 0 }); k.chu('Mục tiêu', X - 30, Y0 - 10, { dam: 600, can: 'right' }); const Xt = k.X(-p.xa), sat = Xt < 72; if (!S.daTha) { k.pd(Xt, Y, Xt, Y0, { c: 'tim', w: 1.4, dut: [6, 5] }); k.chu('chỗ thả', Xt + (sat ? 7 : -7), Y + 24, { co: 13, can: sat ? 'left' : 'right' }); } if (X - Xt > 34) { k.ten(X, Y0 - 34, Xt, Y0 - 34, { c: 'muc', w: 1.3 }); k.chu(`${so(p.xa, 0)} m`, (X + Xt) / 2, Y0 - 46, { dam: 700 }); } }
    /* vết bay */
    for (const q of S.v) { const d = []; for (let i = 0; i <= 40; i++) { const x = q[4] + (q[0] - q[4]) * i / 40, t = (x - q[4]) / p.v0; d.push([x, Math.max(0, p.h - p.g * t * t / 2)]); } k.n(d, { c: 'q-v', w: 1.8, mo: .75 }); }
    for (const q of S.v) { const X = k.X(q[0]), y = k.Y(q[1]); if (q[1] > 0 && p.che === 'may') { k.pd(k.X(S.x), Y + 8, X, y, { c: 'nhat', w: 1, dut: [3, 4] }); const kv = 62 / Math.hypot(p.v0, p.g * S.T); k.ten(X, y, X + q[2] * kv, y, { c: 'q-n', w: 2.2, nhan: 'v_x' }); k.ten(X, y, X, y + q[3] * kv, { c: 'q-g', w: 2.2, nhan: 'v_y' }); } k.ph(X - 6, y - 7, 12, 11, { to: 'v-xe', bo: 2 }); }
    if (p.che === 'lien') for (let i = 1; i < S.roi.length; i++) { const a = k.X(S.roi[i - 1]), b = k.X(S.roi[i]); k.pd(a, k.Y(0) - 18, b, k.Y(0) - 18, { w: 1.3 }); k.pd(a, k.Y(0) - 23, a, k.Y(0) - 13, { w: 1.3 }); k.pd(b, k.Y(0) - 23, b, k.Y(0) - 13, { w: 1.3 }); if (b - a > 34) k.chu(so(S.roi[i] - S.roi[i - 1], 1) + (b - a > 50 ? ' m' : ''), (a + b) / 2, k.Y(0) - 30, { dam: 600, co: 13 }); }
    const Xm = k.X(S.x); p.v0 > 30 ? k.maybay(Xm, Y - 9, Math.min(110, k.w * .16)) : k.drone(Xm, Y - 14, Math.min(74, k.w * .13), .1, { t: S.t });
    k.chu(`${so(p.v0, 1)} m/s`, Xm, Y - 38, { dam: 600 });
    if (!S.chay && !S.daTha) { if (p.che === 'may') k.tay('xa', k.X(-p.xa), Y, (x, y) => { S.p.h = Math.max(1, Math.round(y)); S.dat('xa', Math.max(0, -x)); S.d.khoi(S); }); else k.tay('h', Xm, Y, (_, y) => S.dat('h', y)); }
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
