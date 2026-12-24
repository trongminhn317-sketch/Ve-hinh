/* Ném xiên, ném ngang, tìm góc xa nhất, bắn trúng đích */
(() => {
const { so, sx, tx, txx, rad, do_, kep, R } = VL;

/* vật thật: khối lượng (kg), đường kính (m), hệ số cản */
const VAT = VL.VAT = {
  ta: ['Quả tạ sắt 7,26 kg', 7.26, .12, .47, 'muc'],
  bida: ['Viên bi thép 28 g', .028, .019, .47, 'q-v'],
  da: ['Bóng đá 430 g', .43, .22, .25, 'nen'],
  ro: ['Bóng rổ 620 g', .62, .24, .5, 'q-f'],
  tennis: ['Bóng tennis 58 g', .058, .067, .55, 'q-a'],
  ban: ['Bóng bàn 2,7 g', .0027, .04, .47, 'nen'],
  cau: ['Quả cầu lông 5 g', .005, .066, .6, 'nen'],
  giay: ['Cục giấy vo 5 g', .005, .07, .6, 'giay2']
};
const G = VL.G = { 9.8: 'Trái Đất, g = 9,8', 10: 'Lấy tròn g = 10', 1.62: 'Mặt Trăng, g = 1,62', 3.71: 'Sao Hoả, g = 3,71', 24.8: 'Sao Mộc, g = 24,8' };
const RHO = 1.2;
/* hệ số cản chia khối lượng: a = b·v² */
const hsCan = (vat, m) => { const [, m0, d, C] = VAT[vat]; return .5 * RHO * C * Math.PI * d * d / 4 / (m || m0); };
VL.hsCan = hsCan;

/* một bước Runge–Kutta bậc 4 cho vật bay chịu trọng lực và lực cản tỉ lệ v², có gió w theo phương ngang */
const buocBay = VL.buocBay = (q, dt, g, b, w = 0) => {
  const f = ([, , vx, vy]) => { const ux = vx - w, u = Math.hypot(ux, vy); return [vx, vy, -b * u * ux, -g - b * u * vy]; };
  const cong = (q, k, h) => q.map((x, i) => x + k[i] * h);
  const a = f(q), c = f(cong(q, a, dt / 2)), d = f(cong(q, c, dt / 2)), e = f(cong(q, d, dt));
  return q.map((x, i) => x + dt / 6 * (a[i] + 2 * c[i] + 2 * d[i] + e[i]));
};

/* bay thử từ độ cao h tới khi chạm đất: trả về đường bay, L, T, H */
const bay = (v0, goc, h, g, b = 0) => {
  const vx = v0 * Math.cos(rad(goc)), vy = v0 * Math.sin(rad(goc)), Tk = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g; /* thời gian bay nếu không có không khí */
  if (!b) {
    const n = 60, d = []; for (let i = 0; i <= n; i++) { const t = Tk * i / n; d.push([vx * t, h + vy * t - g * t * t / 2]); }
    return { T: Tk, L: vx * Tk, H: h + (vy > 0 ? vy * vy / 2 / g : 0), d, vt: Math.hypot(vx, vy - g * Tk) };
  }
  /* bước thời gian tự co lại khi lực cản lớn, nên ném mạnh tới đâu phép tính cũng không loạn */
  const vg = Math.sqrt(g * b), lon = Math.max(1e-4, Tk / 160); let q = [0, h, vx, vy], t = 0, H = h; const d = [[0, h]];
  for (let i = 0; i < 20000; i++) {
    const dt = Math.min(lon, .12 / (b * Math.hypot(q[2], q[3]) + vg)), m = buocBay(q, dt, g, b);
    if (m[1] <= 0 && m[3] < 0) { /* dò đúng lúc chạm đất */
      let s = dt * q[1] / (q[1] - m[1] || 1), e = q; for (let j = 0; j < 4; j++) { e = buocBay(q, s, g, b); if (e[3] < 0) s = Math.min(dt, Math.max(0, s - e[1] / e[3])); }
      return { T: t + s, L: e[0], H, d: [...d, [e[0], 0]], vt: Math.hypot(e[2], e[3]) };
    }
    q = m; t += dt; H = Math.max(H, q[1]); d.push([q[0], q[1]]);
  }
  return { T: t, L: q[0], H, d, vt: 0 };
};
VL.bay = bay;

const nho = {};
/* đường tầm xa theo góc và góc xa nhất, nhớ lại để không tính nhiều lần */
const theoGoc = p => {
  const b = p.can ? hsCan(p.vat) : 0, k = [p.v0, p.h, p.g, b].join();
  if (nho.k === k) return nho;
  const d = []; let m = [45, 0];
  for (let a = 0; a <= 90; a += 1.5) { const L = bay(p.v0, a, p.h, +p.g, b).L; d.push([a, L]); if (L > m[1]) m = [a, L]; }
  let [a0] = m;
  if (!b) a0 = do_(Math.asin(p.v0 / Math.sqrt(2 * p.v0 ** 2 + 2 * p.g * p.h)));
  else for (let s = 1; s > .04; s /= 2) for (const a of [a0 - s, a0 + s]) { const L = bay(p.v0, a, p.h, +p.g, b).L; if (L > m[1]) { m = [a, L]; a0 = a; } }
  return Object.assign(nho, { k, d, a: a0, L: bay(p.v0, a0, p.h, +p.g, b).L });
};
const QUAT = [15, 30, 45, 60, 75], MAUQ = ['q-g', 'q-n', 'q-f', 'q-v', 'q-a'];

VL.sim('nem', {
  ten: 'Ném vật và góc ném xa nhất', chuong: 2, nut: 'Ném', cao: .52,
  mo: 'Kéo đầu mũi tên vận tốc để chọn góc và tốc độ, rồi ném. Mỗi lần ném được ghi lại để so xem góc nào xa nhất.',
  gia: 'Vật là chất điểm chịu trọng lực. Khi bật sức cản: $F_c=\\dfrac12 C\\rho S v^2$ với khối lượng, đường kính và hệ số cản của vật thật, không khí $\\rho=1,2\\dv{kg/m³}$, giải bằng phương pháp Runge–Kutta bậc 4 với bước 1/240 s. Vật được vẽ to hơn thật để dễ nhìn, còn người đứng cạnh vẽ đúng tỉ lệ, cao 1,7 m.',
  che: 'che', hien: ['truoc', 'vt'],
  p: {
    che: ['Kiểu ném', 'xien', { xien: 'Ném xiên', ngang: 'Ném ngang', quat: 'Năm góc cùng lúc', dich: 'Ném trúng đích' }],
    goc: ['Góc ném $\\alpha$', 35, -30, 90, 1, '°'], v0: ['Tốc độ ném $v_0$', 20, 1, 40, .5, 'm/s'], h: ['Độ cao chỗ ném $h$', 0, 0, 60, .5, 'm'],
    vat: ['Vật ném', 'ta', Object.fromEntries(Object.entries(VAT).map(([k, v]) => [k, v[0]]))], g: ['Nơi ném', '9.8', G],
    can: ['Có sức cản không khí', false], truoc: ['Vẽ trước đường bay', true], vt: ['Hiện vận tốc thành phần', true]
  },
  an: { goc: p => p.che === 'ngang' || p.che === 'quat', truoc: p => p.che === 'dich' || p.che === 'quat', vt: p => p.che === 'quat' },
  anh: { t: 1.7, p: { goc: 50, v0: 20 } },
  khoi(S) {
    const p = S.p; if (p.che === 'ngang' && p.h === 0) p.h = 20;
    S.a = p.che === 'ngang' ? 0 : p.goc; S.gg = +p.g; S.b = p.can ? hsCan(p.vat) : 0;
    const q = a => [0, p.h, p.v0 * Math.cos(rad(a)), p.v0 * Math.sin(rad(a))];
    S.q = q(S.a); S.duong = [[0, p.h]]; S.cham = []; S.vet = S.vet || []; S.H = p.h; S.kq = null;
    S.quat = p.che === 'quat' ? QUAT.map((a, i) => ({ a, q: q(a), d: [[0, p.h]], c: MAUQ[i], L: null })) : null;
    if (p.che === 'dich' && !S.dich) S.dich = Math.round(8 + Math.random() * 24);
    S.du = bay(p.v0, S.a, p.h, S.gg, S.b);
  },
  buoc(S, dt) {
    if (S.quat) {
      let con = 0;
      for (const o of S.quat) if (o.L == null) { const m = buocBay(o.q, dt, S.gg, S.b); if (m[1] <= 0 && m[3] < 0) { const f = o.q[1] / (o.q[1] - m[1]); o.L = o.q[0] + f * (m[0] - o.q[0]); o.q = [o.L, 0, 0, 0]; o.d.push([o.L, 0]); o.T = S.t; S.keu('co', { to: .8, cao: .9 + o.a / 200 }); S.ban('co', o.L, 0, { n: 5 }); } else { o.q = m; o.d.push([m[0], m[1]]); con++; } }
      if (!con) { const m = S.quat.reduce((x, y) => y.L > x.L ? y : x); S.het(`Xa nhất là góc ${m.a}°: ${so(m.L, 1)} m`, 'dat'); }
      return;
    }
    const m = buocBay(S.q, dt, S.gg, S.b), N = 1 / 240;
    if (m[1] <= 0 && m[3] < 0) {
      const f = S.q[1] / (S.q[1] - m[1]), L = S.q[0] + f * (m[0] - S.q[0]), T = S.t + f * dt; S.t = T - dt;
      S.q = [L, 0, m[2], m[3]]; S.nay_ = 0; S.duong.push([L, 0]);
      const [tc] = VL.chamCua(S.p.vat), nang = S.p.vat === 'ta', la = S.gg > 5 && S.gg < 20; if (tc) S.keu(tc); if (S.p.vat !== 'cau' && S.p.vat !== 'giay') { S.ban(la ? 'co' : 'bui', L, 0, { n: nang ? 12 : 6 }); S.ban('dat', L, 0, { n: nang ? 14 : 4 }); } if (nang) { S.rung(7); S.ban('bui', L, 0); } S.luu('vx', T, m[2]); S.luu('vy', T, m[3]);
      const truoc = S.vet[S.vet.length - 1]; S.kq = { L, T, H: S.H };
      let loi = `Rơi cách ${so(L, 1)} m sau ${so(T, 2)} s`, kieu = '';
      if (S.p.che === 'dich') { const e = L - S.dich; if (Math.abs(e) <= .75) { loi = `Trúng đích! Lệch ${so(Math.abs(e) * 100, 0)} cm`; kieu = 'dat'; S.keu('reo', { to: .7, tre: .25 }); } else { loi += e > 0 ? `, quá đích ${so(e, 1)} m` : `, còn thiếu ${so(-e, 1)} m`; kieu = 'hong'; } }
      else if (truoc && Math.abs(truoc.L - L) > .05) loi += L > truoc.L ? `. Xa hơn lần trước ${so(L - truoc.L, 1)} m` : `. Gần hơn lần trước ${so(truoc.L - L, 1)} m`;
      S.vet.push({ d: S.duong.filter((_, i) => i % 6 === 0).concat([[L, 0]]), a: S.a, L, k: [S.p.v0, S.p.h, S.p.g, S.b].join() });
      if (S.vet.length > 8) S.vet.shift();
      S.het(loi, kieu); return;
    }
    S.q = m; S.duong.push([m[0], m[1]]); S.H = Math.max(S.H, m[1]);
    if (Math.round(S.t / N) % 3 === 0) { S.luu('vx', S.t + dt, m[2]); S.luu('vy', S.t + dt, m[3]); }
    const c = S.cach || .5; if (Math.floor((S.t + dt) / c) > Math.floor(S.t / c)) S.cham.push([m[0], m[1]]);
  },
  nutThem: S => [
    ['Góc xa nhất', S => { if (S.p.che === 'ngang' || S.p.che === 'quat') S.p.che = 'xien'; const g = theoGoc(S.p); S.dat('goc', Math.round(g.a)); S.noi(`Góc xa nhất ở điều kiện này: ${so(g.a, 1)}°, xa ${so(g.L, 1)} m`, 'dat'); }],
    ['Đích mới', S => { S.p.che = 'dich'; S.dich = Math.round(6 + Math.random() * Math.max(6, theoGoc(S.p).L * .92 - 6)); S.vet = []; S.dat('v0', S.p.v0); S.d.khoi(S); S.noi(`Đích cách ${S.dich} m. Chỉnh góc và tốc độ để ném trúng`); }],
    ['Xoá vết', S => { S.vet = []; }]
  ],
  /* lúc bấm Ném: bệ phóng giật lùi, khói phụt ra ở miệng nòng */
  batDau(S) { if (S.t) return; S.keu('phong'); S.rung(3); S.ban('khoi', 'nong', { huong: S.quat ? 45 : S.a, toa: 24, n: 9, v: 2.200 }); S.ban('tia', 'nong', { huong: S.quat ? 45 : S.a, toa: 16, n: 7 }); },
  am(S, nen) { if (S.gg < 2.500) return; const v = S.quat ? 12 : Math.hypot(S.q[2], S.q[3]); nen('gio', kep(v / 34, .12, 1), .72 + v / 48); },
  ve(S, k) {
    const p = S.p, g = theoGoc(p), c = k.c;
    const Hm = p.che === 'ngang' ? p.h : p.h + (p.v0 * Math.sin(rad(p.che === 'quat' ? 75 : Math.max(S.a, 45)))) ** 2 / 2 / S.gg;
    const xa = Math.max(g.L * 1.1, S.dich && p.che === 'dich' ? S.dich * 1.15 : 0, 4);
    const e = k.em(S, [-xa * .1, xa, 0, Math.max(Hm * 1.12, xa * .3)], k.dangKeo && p.h > 0);
    k.khung(e[0], e[1], e[2], e[3], { le: [16, 14, k.mini ? 40 : p.vt && p.che !== 'quat' ? Math.max(48, k.h * .24) : 48, 14], nx: 0, ny: 0 });
    const noi = VL.canhTheoG(S.gg, 'dong'), D0 = k.Y(0), X0 = k.X(0), Y0 = k.Y(p.h), kv = Math.min(k.h, k.w * .7) / 62;
    k.canh(noi, { y: D0, xmt: .86 }); k.luoi({ day: D0, xmin: 0, boY: v => p.h > 0 && Math.abs(v - p.h) * k.s < 30 });
    let hH = null; if (p.h > 0) { k.vach(X0 + 5, Y0, D0, { noi }); const hp = p.h * k.s; k.pd(X0 + 12, D0, X0 + 12, Y0, { c: 'muc', w: 1.4, dut: [5, 4] }); const s = `h = ${so(p.h, 1)} m`, y = k.Y(p.h * (hp > 66 ? S.a < 0 ? .26 : .62 : hp > 30 ? .2 : .42)); hH = [X0 + 19, X0 + 19 + k.rongChu(s, 14, 600), y]; k.chu(s, X0 + 19, y, { can: 'left', dam: 600 }); }
    k.dat(0);
    /* người đứng cạnh bệ phóng, cao đúng tỉ lệ 1,7 m */
    const s = S.sau(), trung = S.loi?.[1] === 'dat', dn = { do_: noi === 'dong' ? 'hs' : 'ph', nu: true };
    k.nguoi(X0 - Math.max(27, 1.2 * k.s), Y0, 1.7 * k.s, S.xong && trung ? { ...dn, goc: [-4, [-150 + 14 * Math.sin(k.tg * 9), -170], [150 - 14 * Math.sin(k.tg * 9), 172], [-14, -8], [14, 8]], mat: 'vui' } : S.chay && S.t < .5 ? { ...dn, dang: 'om', mat: 'nham' } : { ...dn, dang: 'dung', mat: S.xong ? 'vui' : undefined });
    S.vet.forEach((v, i) => { const cu = S.xong && i === S.vet.length - 1; if (!cu) k.n(v.d, { c: 'nhat', w: 1.5, mo: .55 }); if (p.che !== 'dich') { k.coNho(k.X(v.L), D0, 24, cu ? 'q-f' : 'v-kl', { moc: cu ? s * 5 : 1 }); if (!cu || s > .3) k.chu(so(v.a, 0) + '°', k.X(v.L) + 5, D0 - 32, { co: 13 }); } });
    if (p.che === 'dich') { const X = k.X(S.dich); k.bia(X, D0 + 2, { r: Math.max(20, .75 * k.s), nhip: !S.chay && !S.xong }); k.chu(k.mini ? `${S.dich} m` : `đích ${S.dich} m`, kep(X, 44, k.w - 44), D0 + 37, { dam: 700 }); } /* ghi dưới bia, khỏi đè số ở đầu súng */
    const giat = S.t > 0 && S.t < .45 ? Math.exp(-S.t * 9) * Math.cos(S.t * 9) : 0, chi = S.t === 0 || S.xong, r = Math.max(7, VAT[p.vat][2] / 2 * k.s);
    if (S.quat) {
      for (const o of S.quat) k.n(o.d, { c: o.c, w: 2.4 }); k.phao(X0, Y0, 45, { giat }); k.neo('nong', X0 + 30, Y0 - 30);
      for (const o of S.quat) { const X = k.X(o.q[0]), Y = k.Y(o.q[1]); if (S.t > 0 || S.xong) { if (o.L == null) k.bong(X, D0 + 3, 7, D0 - Y); k.pt(X, Y, 7, { to: o.c, w: 1.5 }); k.pt(X - 2, Y - 2.500, 2, { to: '#ffffff', w: 0, mo: .8 }); }
        if (o.L != null) k.chu(o.a + '°', X, D0 - (o.a > 45 ? 34 : 16), { dam: 700 }); else if (!S.chay && !S.t) k.ten(X0 + Math.cos(rad(o.a)) * 18, Y0 - Math.sin(rad(o.a)) * 18, X0 + Math.cos(rad(o.a)) * 74, Y0 - Math.sin(rad(o.a)) * 74, { c: o.c, w: 2.6, nhan: o.a + '°' }); else { const cs = Math.cos(rad(o.a)), sn = Math.sin(rad(o.a)), gan = Math.hypot(X - X0, Y - Y0) < 74; k.chu(o.a + '°', gan ? X0 + cs * 87 : X + 14, gan ? Y0 - sn * 87 : Y - 12, { co: 13, dam: 700, can: gan && cs > .35 ? 'left' : 'center' }); } }
      return;
    }
    if (p.truoc && p.che !== 'dich') k.n(S.du.d, { c: 'q-v', w: 1.8, dut: [3, 6], mo: .9 });
    k.n(S.duong, { c: 'q-v', w: 2.8 });
    for (const q of S.cham) k.pt(k.X(q[0]), k.Y(q[1]), 3.4, { to: 'q-v', c: 'nen', w: 1 });
    k.phao(X0, Y0, S.a, { giat, thuoc: chi && p.che !== 'ngang' && S.a >= 0 }); k.neo('nong', X0 + Math.cos(rad(S.a)) * 42, Y0 - Math.sin(rad(S.a)) * 42);
    const [x, y, vx, vy] = S.q, [ten, nay] = VL.chamCua(p.vat);
    if (S.xong) { /* sau khi chạm đất vật còn nảy và lăn thêm */
      const [dx, dy, n] = VL.nayTiep(s, vx, vy, nay, S.gg); if (n > (S.nay_ || 0)) { S.nay_ = n; if (n < 6) S.keu(ten, { to: .6 / n }); } const X = k.X(x + dx), Y = D0 - dy * k.s - r * .8;
      k.bong(X, D0 + 2, r, dy * k.s); k.vat(p.vat, X, Y, r, S.t * 7 + dx * k.s / r, { huong: Math.atan2(vy, vx) });
    } else if (S.t > 0) {
      const X = k.X(x), Y = k.Y(y), n = S.duong.length, h = Math.atan2(vy, vx); k.bong(X, D0 + 2, r, D0 - Y);
      for (let i = 1; i <= 5; i++) { const q = S.duong[n - 1 - Math.round(i * 5)]; if (q) k.pt(k.X(q[0]), k.Y(q[1]), r * (1 - i * .13), { to: 'q-v', w: 0, mo: .2 * (1 - i / 6) }); }
      const vuong = vy <= 0, day = D0 - 9;
      if (p.vt) { k.ten(X, Y, X + vx * kv, Y, { c: 'q-n', w: 2.6 }); if (vx * kv > 16) k.chu('v_x', X + vx * kv * .55 + 6, Y + (vuong ? -13 : 15), { dam: 700 }); k.ten(X, Y, X, Y - vy * kv, { c: 'q-g', w: 2.6 }); if (Math.abs(vy * kv) > 14) k.chu('v_y', X - 9, Math.min(day, Y - vy * kv * (vuong ? .72 : .5)), { can: 'right', dam: 700 }); }
      const ax = X + vx * kv, ay = Y - vy * kv; k.ten(X, Y, ax, ay, { c: 'q-v', w: 3.2 }); k.chu(p.vt ? 'v' : `v = ${so(Math.hypot(vx, vy), 1)} m/s`, ax + (ax > k.w - 40 ? -12 : 10), vuong ? Math.min(day, ay + 2) : ay - 12, { dam: 700, can: ax > k.w - 40 ? 'right' : 'left' });
      k.vat(p.vat, X, Y, r, S.t * 7, { huong: h });
    }
    if (S.kq && p.che !== 'dich') { const Yk = D0 + 36, X1 = k.X(S.kq.L); k.ten(X0, Yk, X1, Yk, { c: 'muc', w: 1.8 }); for (const x of [X0, X1]) k.pd(x, D0 + 24, x, Yk + 7, { w: 1.4 }); k.tam(`L = ${so(S.kq.L, 1)} m`, (X0 + X1) / 2, Yk, { co: 15 }); }
    if (chi) {
      const ax = X0 + Math.cos(rad(S.a)) * p.v0 * kv, ay = Y0 - Math.sin(rad(S.a)) * p.v0 * kv, sv = `${so(p.v0, 1)} m/s`, rv = k.rongChu(sv, 14, 700), g2 = rad(S.a / 2);
      /* số đo góc, tốc độ và độ cao tìm chỗ sao cho không chạm nhau và không chạm nút kéo */
      const cham = (a, b) => a && b && a[0] < b[1] + 4 && b[0] < a[1] + 4 && Math.abs(a[2] - b[2]) < 17, gan = a => Math.hypot(Math.max(a[0] - ax, 0, ax - a[1]), Math.max(Math.abs(a[2] - ay) - 7, 0)) < 17, cho = [[ax + 16, ay - 10, 'left'], [ax, ay - 28, 'center'], [ax + 16, ay + 14, 'left'], [ax, ay + 30, 'center']], hop = ([x, y, c]) => c === 'left' ? [x, x + rv, y] : [x - rv / 2, x + rv / 2, y];
      let cachG = 20, vV = cho[0]; tim: for (const e of p.che === 'ngang' ? [0] : [20, 28, 36, 46, 60, 76, 96, Math.max(20, p.v0 * kv - 14)]) { const R = 50 + e, x = X0 + R * Math.cos(g2), y = Y0 - R * Math.sin(g2), G = e ? [x - 14, x + 14, y] : null; if (G && (gan(G) || cham(G, hH) || R < p.v0 * kv + 12 && R * Math.abs(Math.sin(g2)) < 11)) continue; for (const v of cho) { const V = hop(v); if (!cham(V, G) && !cham(V, hH) && V[0] > 2) { cachG = e; vV = v; break tim; } } }
      if (!S.xong) k.vat(p.vat, X0 + Math.cos(rad(S.a)) * 40, Y0 - Math.sin(rad(S.a)) * 40, Math.min(r, 8), 0, { huong: rad(S.a) });
      if (p.che !== 'ngang') { k.pd(X0 + 22, Y0, X0 + 74, Y0, { c: 'muc', w: 1.2, dut: [4, 4] }); k.goc(X0, Y0, 50, 0, S.a, `${so(S.a, 0)}°`, { c: 'q-f', cach: cachG }); }
      k.ten(X0 + Math.cos(rad(S.a)) * 44, Y0 - Math.sin(rad(S.a)) * 44, ax, ay, { c: 'q-f', w: 3.6 }); k.chu(sv, vV[0], vV[1], { can: vV[2], dam: 700 });
      k.tay('v', ax, ay, (_, __, px, py) => {
        const L = Math.hypot(px - X0, Y0 - py), a = Math.round(kep(do_(Math.atan2(Y0 - py, px - X0)), p.h > 0 ? -30 : 0, 90));
        if (p.che !== 'ngang' && p.goc !== a) { S.p.goc = a; VL.am?.tik(a / 90); } S.dat('v0', Math.max(1, L / kv)); if (S.p.goc !== S.a && p.che !== 'ngang') { S.t = 0; S.xong = false; S.loi = null; S.log = {}; S.d.khoi(S); }
      });
    }
    if (!S.chay && (p.h > 0 || p.che === 'ngang')) k.tay('h', X0 - 44, Y0, (_, y) => S.dat('h', y));
  },
  doc(S) {
    const p = S.p, [x, y, vx, vy] = S.q;
    if (S.quat) return S.quat.map(o => [`Góc ${o.a}°`, o.L == null ? so(o.q[0], 1) : so(o.L, 1), 'm']);
    return [['Thời gian $t$', sx(S.t, 2), 's'], ['Đi ngang $x$', sx(x, 1), 'm'], ['Độ cao $y$', sx(y, 1), 'm'], ['Tốc độ $v$', sx(Math.hypot(vx, vy), 1), 'm/s'],
      ...(p.che === 'dich' ? [['Đích cách', so(S.dich, 0), 'm']] : [['Tầm xa $L$', sx(S.du.L, 1), 'm']]), ['Cao nhất $H$', sx(p.che === 'dich' && !S.kq ? S.H : S.du.H, 1), 'm']];
  },
  toan(S) {
    const p = S.p, g = S.gg, v = p.v0, a = S.a, h = p.h, s = Math.sin(rad(a)), c = Math.cos(rad(a));
    if (S.quat) return [['Tầm xa khi ném từ mặt đất', R`L=\dfrac{v_0^2\sin2\alpha}{g}`], ['Hai góc phụ nhau có $\\sin2\\alpha$ bằng nhau nên rơi cùng chỗ', R`\sin(2\cdot30^\circ)=\sin(2\cdot60^\circ)=${tx(Math.sin(Math.PI / 3), 3)}`], ['Lớn nhất khi $\\sin2\\alpha=1$', R`\alpha=45^\circ\Rightarrow L_{max}=\dfrac{v_0^2}{g}=\dfrac{${tx(v)}^2}{${tx(g)}}=${tx(v * v / g, 1)}\dv{m}`]];
    if (p.che === 'dich' && !S.kq) return [['Đích ở xa $L$, tốc độ $v_0$. Tính góc từ', h ? R`L=v_0\cos\alpha\cdot t,\quad 0=h+v_0\sin\alpha\,t-\tfrac12gt^2` : R`\sin2\alpha=\dfrac{gL}{v_0^2}=\dfrac{${tx(g)}\cdot${S.dich}}{${tx(v)}^2}=${tx(g * S.dich / v / v, 3)}`]];
    if (S.b) { const u = Math.hypot(S.q[2], S.q[3]), [, m] = VAT[p.vat]; return [['Lực cản lúc này', R`F_c=\tfrac12C\rho Sv^2=${VL.te(S.b * m * u * u)}\dv{N}`], ['So với trọng lượng', R`\dfrac{F_c}{P}=${tx(S.b * u * u / g, 2)}`], [`Không có sức cản thì bay xa ${so(bay(v, a, h, g).L, 1)} m; có sức cản chỉ còn ${so(S.du.L, 1)} m. Góc xa nhất bây giờ là ${so(theoGoc(p).a, 1)}°`]]; }
    if (p.che === 'ngang') { const t = Math.sqrt(2 * h / g); return [['Thời gian rơi, không phụ thuộc $v_0$', R`t=\sqrt{\dfrac{2h}{g}}=\sqrt{\dfrac{2\cdot${tx(h)}}{${tx(g)}}}=${tx(t, 2)}\dv{s}`], ['Tầm xa', R`L=v_0t=${tx(v)}\cdot${tx(t, 2)}=${tx(v * t, 1)}\dv{m}`], ['Tốc độ chạm đất', R`v=\sqrt{v_0^2+2gh}=${tx(Math.sqrt(v * v + 2 * g * h), 1)}\dv{m/s}`]]; }
    const T = S.du.T, ra = [['Tách vận tốc', R`\begin{aligned}v_{0x}&=v_0\cos\alpha=${tx(v * c, 1)}\dv{m/s}\\v_{0y}&=v_0\sin\alpha=${tx(v * s, 1)}\dv{m/s}\end{aligned}`], ['Độ cao cực đại', R`H=${h ? 'h+' : ''}\dfrac{v_{0y}^2}{2g}=${tx(S.du.H, 1)}\dv{m}`]];
    if (!h) ra.push(['Tầm xa', R`L=\dfrac{v_0^2\sin2\alpha}{g}=\dfrac{${tx(v)}^2\cdot\sin${tx(2 * a)}^\circ}{${tx(g)}}=${tx(S.du.L, 1)}\dv{m}`]);
    else ra.push(['Thời gian bay', R`t=\dfrac{v_{0y}+\sqrt{v_{0y}^2+2gh}}{g}=${tx(T, 2)}\dv{s}`], ['Tầm xa', R`L=v_{0x}t=${tx(v * c, 1)}\cdot${tx(T, 2)}=${tx(S.du.L, 1)}\dv{m}`]);
    return ra;
  },
  dothi(S) {
    const p = S.p, g = theoGoc(p), k = [p.v0, p.h, p.g, S.b].join();
    const goc = p.che !== 'ngang' && p.che !== 'dich' ? { ten: `Tầm xa theo góc ném, $v_0=${so(p.v0, 1)}$ m/s`, x: 'α (°)', y: 'L (m)', s: [{ ten: 'L', c: 'q-v', d: g.d }], xr: [0, 90],
      diem: [{ x: g.a, y: g.L, c: 'q-ms', ten: `xa nhất ${so(g.a, 1)}°` }, ...S.vet.filter(v => v.k === k && v.a >= 0).map(v => ({ x: v.a, y: v.L, c: 'nhat' })), ...(S.quat ? [] : [{ x: S.a, y: S.du.L, c: 'q-f' }])] } : null;
    const vt = !S.quat && S.log.vx ? { ten: 'Vận tốc thành phần theo thời gian', x: 't (s)', y: 'v (m/s)', xr: [0, Math.max(S.du.T, S.t)], s: [{ ten: '$v_x$', c: 'q-n', d: S.log.vx }, { ten: '$v_y$', c: 'q-g', d: S.log.vy }] } : null;
    return [goc, vt];
  },
  thu: [
    ['45° có xa nhất không?', { che: 'quat', v0: 20 }, 'Năm quả cùng tốc độ, khác góc. Góc 30° và 60° rơi đúng một chỗ vì hai góc phụ nhau; góc 45° xa nhất khi chỗ ném và chỗ rơi cao bằng nhau và bỏ qua sức cản.', true],
    ['Ném từ trên cao', { goc: 45, h: 20, v0: 15 }, 'Chỗ ném cao hơn chỗ rơi thì góc xa nhất nhỏ hơn 45°. Xem chấm đỏ trên đồ thị tầm xa theo góc, rồi kéo mũi tên thử vài góc quanh đó.'],
    ['Đẩy tạ như vận động viên', { h: 2, v0: 13, goc: 42, vat: 'ta', can: true }, 'Tạ rời tay ở độ cao khoảng 2 m. Góc xa nhất khoảng 42°. Tạ nặng nên sức cản gần như không ảnh hưởng.'],
    ['Quả cầu lông', { v0: 40, goc: 45, vat: 'cau', can: true }, 'Nhẹ và cản lớn: đường bay không còn là parabol, lên thoải mà rơi gần như thẳng đứng. Tắt sức cản để so.', true],
    ['Ném trên Mặt Trăng', { g: '1.62', v0: 20, goc: 45 }, 'Trọng lực yếu hơn khoảng 6 lần nên vật bay xa và lâu hơn khoảng 6 lần.', true],
    ['Ném ngang', { che: 'ngang', h: 20, v0: 10, g: '10' }, 'Vận tốc ngang giữ nguyên, vận tốc đứng tăng đều như rơi tự do. Đổi $v_0$: thời gian rơi không đổi, chỉ tầm xa đổi.', true]
  ]
});
})();
