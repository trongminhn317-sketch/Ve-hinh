/* Chuyển động: độ dịch chuyển, đồ thị, hai xe, phà và mưa, tính tương đối, phanh, ABS */
(() => {
const { so, sx, tx, kep, R, eq, rad, do_, dep } = VL;

/* ---------------- quãng đường và độ dịch chuyển ---------------- */
const huongChu = (x, y) => {
  if (Math.hypot(x, y) < 1e-6) return 'về chỗ cũ';
  const g = do_(Math.atan2(y, x));
  if (Math.abs(x) < 1e-6 * Math.abs(y)) return y > 0 ? 'hướng Bắc' : 'hướng Nam';
  if (Math.abs(y) < 1e-6 * Math.abs(x)) return x > 0 ? 'hướng Đông' : 'hướng Tây';
  const e = x > 0 ? 'Đông' : 'Tây', b = y > 0 ? 'Bắc' : 'Nam', a = Math.abs(x > 0 ? g : 180 - Math.abs(g));
  return `${so(a, 1)}° ${e} – ${b}`;
};
const dai = P => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; };
const diem = (P, s) => { for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= l || i === P.length - 1) { const u = l ? Math.min(1, s / l) : 1; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u, i]; } s -= l; } return [...(P[0] || [0, 0]), 0]; };
/* đường lượn dài s0 nối hai điểm cách nhau d0 */
const luon = (s0, d0) => { const tao = A => Array.from({ length: 121 }, (_, i) => { const u = i / 120; return [u * d0, A * Math.sin(u * Math.PI * 2) * (1 + .35 * Math.sin(u * 7))]; }); let a = 0, b = s0; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; dai(tao(m)) < s0 ? a = m : b = m; } return tao(a); };
VL.sim('do-dich-chuyen', {
  ten: 'Quãng đường và độ dịch chuyển', chuong: 2, che: 'che', cao: .62, nut: 'Đi',
  mo: 'Kéo chỗ rẽ và điểm cuối, hoặc tự vẽ đường đi, rồi so hai con số.',
  phu: ['h1', 's0', 'd0', 'dv', 'tv', 'tg'],
  p: { che: ['Kiểu đường đi', 'goc', { goc: 'Rẽ một góc', ve: 'Đi rồi quay lại', cong: 'Tự vẽ đường' }], a: ['Chặng 1', 300, 0, 1000, 10, 'm'], b: ['Chặng 2', 400, 0, 1000, 10, 'm'], goc: ['Góc rẽ (rẽ trái là dương)', 90, -180, 180, 1, '°'], ve: ['Quay ngược lại', 500, 0, 1000, 10, 'm'], t1: ['Thời gian chặng 1', 300, 1, 1200, 1, 's'], t2: ['Thời gian chặng 2', 400, 1, 1200, 1, 's'] },
  an: { b: p => p.che !== 'goc', goc: p => p.che !== 'goc', ve: p => p.che !== 've', a: p => p.che === 'cong', t1: p => p.che === 'cong', t2: p => p.che === 'cong' }, anh: { t: 520 },
  khoi(S) { const p = S.p; if (p.che === 'cong' && (!S.duong || S.dg !== p.s0 + '|' + p.d0)) { S.dg = p.s0 + '|' + p.d0; S.duong = luon(p.s0 || 900, p.d0 || 600); } S.i = 0; },
  P(S) { const p = S.p; if (p.che === 'cong') return S.duong; if (p.che === 've') return [[0, 0], [p.a, 0], [p.a - p.ve, 0]]; const g = rad(p.h1 || 0), k = g + rad(p.goc), B = [p.a * Math.cos(g), p.a * Math.sin(g)]; return [[0, 0], B, [B[0] + p.b * Math.cos(k), B[1] + p.b * Math.sin(k)]]; },
  T: S => S.p.che === 'cong' ? S.p.tg || 600 : S.p.t1 + S.p.t2,
  dt: S => S.d.T(S) / 1500, tl: S => S.d.T(S) / 6,
  di(S, t) { const P = S.d.P(S), p = S.p; if (p.che === 'cong') return dai(P) * Math.min(1, t / S.d.T(S)); const a = p.a, b = p.che === 've' ? p.ve : p.b; return t <= p.t1 ? a * t / p.t1 : a + b * Math.min(1, (t - p.t1) / p.t2); },
  buoc(S, dt) { const t = S.t + dt; if (t >= S.d.T(S)) { S.het(); S.t = S.d.T(S) - dt; } },
  lua: S => S.p.che === 'cong' ? [['Xoá đường, vẽ lại từ đầu', () => { S.duong = [[0, 0]]; S.t = 0; S.xong = S.chay = false; S.noi('Kéo vòng tròn để vẽ đường đi'); }], ['Đường lượn mẫu', () => { S.dg = null; S.lai(); }]] : null || [],
  ve(S, k) {
    const p = S.p, P = S.d.P(S), xs = P.map(q => q[0]), ys = P.map(q => q[1]), co = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), dai(P) * .12, 1e-6) * .16;
    const [x0, x1, y0, y1] = k.em(S, [Math.min(...xs) - co, Math.max(...xs) + co, Math.min(...ys) - co, Math.max(...ys) + co]), dv = p.dv || 'm';
    k.khung(x0, x1, y0, y1, { le: [34, 20, 30, 24], ny: .5 }); k.luoi({ dv, xmin: 0, y0: Math.min(...ys) - co * .2 });
    const cuoi = S.t > 0 ? S.d.di(S, S.t) : dai(P), het = S.t > 0 ? diem(P, cuoi) : [...P[P.length - 1], P.length - 1], lech = p.che === 've' ? 9 : 0, v = P.slice(0, Math.max(1, het[2])).concat([[het[0], het[1]]]);
    k.n(P, { c: 'nhat', w: 1.6, dut: [5, 5] });
    const px = v.map(([x, y], i) => [k.X(x), k.Y(y) + (i >= 2 ? lech : 0)]); if (lech && v.length > 2) px.splice(2, 0, [k.X(v[1][0]), k.Y(v[1][1]) + lech]); k.pn(px, { c: 'q-v', w: 4 });
    const X = k.X(het[0]), Y = k.Y(het[1]), xO = k.X(0), yO = k.Y(0), yl = p.che === 've' ? -26 : 0; k.ten(xO, yO + yl, X, Y + yl, { c: 'q-f', w: 4 });
    if (Math.hypot(X - xO, Y - yO) > 46) { const L = Math.hypot(X - xO, Y - yO), s = p.goc >= 0 ? 1 : -1, nx = (Y - yO) / L * s, ny = -(X - xO) / L * s, ve = p.che === 've'; k.chu(k.nho || L < 190 ? 'd' : 'độ dịch chuyển d', (xO + X) / 2 + (ve ? 0 : nx * 16), (yO + Y) / 2 + yl + (ve ? -14 : ny * 16), { dam: 700, can: ve ? 'center' : nx < -.35 ? 'right' : nx > .35 ? 'left' : 'center' }); }
    k.pt(xO, yO, 6, { to: 'nen', w: 2.4 }); k.chu('O', xO - 13, yO + 13, { dam: 700 });
    if (!k.mini) { const x = k.w - 34, y = 40; k.ten(x, y + 16, x, y - 16, { w: 2, c: 'nhat' }); k.chu('B', x, y - 26, { co: 13, dam: 700, c: 'nhat' }); }
    const f = het[2] ? P[Math.min(het[2], P.length - 1)][0] < P[het[2] - 1][0] - 1e-6 : false; if (S.t > 0 || k.mini) k.dibo(X, Y + (p.che === 've' && het[2] > 1 ? lech : 0), 44, k.mini ? 1 : S.xong ? 0 : S.t / S.d.T(S) * 60, { f, m: S.xong ? 0 : 1 });
    if (p.che === 'cong') k.tay('but', k.X(P[P.length - 1][0]), k.Y(P[P.length - 1][1]), (x, y) => { const l = S.duong[S.duong.length - 1]; S.t = 0; S.xong = S.chay = false; if (Math.hypot(x - l[0], y - l[1]) * k.s > 5) { S.duong.push([x, y]); if (S.duong.length > 900) S.duong = S.duong.filter((_, i) => i % 2 === 0); } });
    else { const g = rad(p.h1 || 0), B = P[1], C = P[2]; k.tay('B', k.X(B[0]), k.Y(B[1]), (x, y) => S.dat('a', x * Math.cos(g) + y * Math.sin(g))); if (p.che === 've') k.tay('C', k.X(C[0]), k.Y(C[1]) + lech + 16, x => S.dat('ve', p.a - x)); else k.tay('C', k.X(C[0]), k.Y(C[1]), (x, y) => { S.dat('b', Math.hypot(x - B[0], y - B[1])); let q = do_(Math.atan2(y - B[1], x - B[0]) - g); q = ((q + 540) % 360) - 180; if (Math.hypot(x - B[0], y - B[1]) * k.s > 20) S.dat('goc', q); }); }
  },
  so(S) { const P = S.d.P(S), T = S.d.T(S), t = S.t > 0 ? S.t : T, s = S.t > 0 ? S.d.di(S, S.t) : dai(P), q = S.t > 0 ? diem(P, s) : P[P.length - 1]; return { s, d: Math.hypot(q[0], q[1]), q, t }; },
  doc(S) { const { s, d, q, t } = S.d.so(S), dv = S.p.dv || 'm', tv = S.p.tv || 's'; return [['Quãng đường $s$', so(s, 1), dv], ['Độ dịch chuyển $d$', so(d, 1), dv], ['Hướng của $\\vec d$', huongChu(q[0], q[1]), ''], ['Tốc độ trung bình $s/t$', so(s / t, 2), dv + '/' + tv], ['Vận tốc trung bình $d/t$', so(d / t, 2), dv + '/' + tv]]; },
  toan(S) {
    const p = S.p, P = S.d.P(S), C = P[P.length - 1], d = Math.hypot(C[0], C[1]), dv = R`\dv{${p.dv || 'm'}}`; if (p.che === 'cong') return [['Quãng đường là độ dài cả đường cong', R`s${eq(dai(P), 1)}${dv}`], ['Độ dịch chuyển là đoạn thẳng nối đầu với cuối', R`d${eq(d, 1)}${dv}\le s`]];
    if (p.che === 've') return [['Quãng đường: cộng hết', R`s=${tx(p.a)}+${tx(p.ve)}=${tx(p.a + p.ve)}${dv}`], ['Độ dịch chuyển: chỉ xét đầu và cuối', R`d=${tx(p.a)}-${tx(p.ve)}=${tx(p.a - p.ve)}${dv}`]];
    return [['Quãng đường', R`s=${tx(p.a)}+${tx(p.b)}=${tx(p.a + p.b)}${dv}`], Math.abs(Math.abs(p.goc) - 90) < .01 ? ['Hai chặng vuông góc: dùng Pythagoras', R`d=\sqrt{${tx(p.a)}^2+${tx(p.b)}^2}${eq(d, 1)}${dv}`] : ['Hai chặng lệch nhau góc rẽ $\\alpha$', R`d=\sqrt{${tx(p.a)}^2+${tx(p.b)}^2+2\cdot${tx(p.a)}\cdot${tx(p.b)}\cos(${tx(p.goc)}^\circ)}${eq(d, 1)}${dv}`]];
  },
  dothi(S) { if (!(S.t > 0)) return []; const n = 80, T = S.d.T(S), P = S.d.P(S), a = [], b = []; for (let i = 0; i <= n; i++) { const t = Math.min(S.t, T) * i / n, s = S.d.di(S, t), q = diem(P, s); a.push([t, s]); b.push([t, Math.hypot(q[0], q[1])]); } return [{ ten: 'Quãng đường và độ lớn độ dịch chuyển', x: `t (${S.p.tv || 's'})`, y: `(${S.p.dv || 'm'})`, xr: [0, T], yr: [0, dai(P) * 1.08 || 1], s: [{ ten: 'quãng đường $s$', c: 'q-v', d: a }, { ten: 'độ dịch chuyển $d$', c: 'q-f', d: b }] }]; },
  thu: [['Đi 300 m, rẽ phải góc vuông', { a: 300, b: 400, goc: -90 }, 'Quãng đường 700 m nhưng chỉ dời đi 500 m.', true], ['Đi rồi về chỗ cũ', { che: 've', a: 500, ve: 500 }, 'Quãng đường 1000 m, độ dịch chuyển bằng 0.', true], ['Khi nào $s=d$?', { a: 300, b: 400, goc: 0 }, 'Chỉ khi đi thẳng và không đổi chiều.', true], ['Đi vòng quanh', { che: 'cong' }, 'Xoá đường rồi vẽ một vòng kín, xem $d$ về gần 0.']]
});

/* ---------------- đồ thị kéo được ---------------- */
const DEF = { dt: [[0, 0], [20, 240], [30, 240], [50, 60]], vt: [[0, 0], [4, 12], [12, 12], [18, 0]] }, TRUC = { dt: ['t (s)', 'd (m)'], vt: ['t (s)', 'v (m/s)'] };
const noi = (P, t) => { if (t <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (t <= P[i][0]) { const [a, b] = [P[i - 1], P[i]]; return b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } return P[P.length - 1][1]; };
const doan = (P, t) => { for (let i = 1; i < P.length; i++) if (t < P[i][0] - 1e-9 || i === P.length - 1) return i; return 1; };
/* diện tích dưới đồ thị từ đầu tới t: [đại số, trị tuyệt đối] */
const dienTich = (P, t) => { let a = 0, b = 0; for (let i = 1; i < P.length; i++) { let [x0, y0] = P[i - 1], [x1, y1] = P[i]; if (t <= x0) break; if (t < x1) { y1 = y0 + (y1 - y0) * (t - x0) / (x1 - x0); x1 = t; } const s = (y0 + y1) / 2 * (x1 - x0); a += s; if (y0 * y1 < 0) { const z = x0 + (x1 - x0) * y0 / (y0 - y1); b += Math.abs(y0) * (z - x0) / 2 + Math.abs(y1) * (x1 - z) / 2; } else b += Math.abs(s); } return [a, b]; };
const donvi = s => (s.match(/\(([^)]*)\)/) || [, ''])[1];
const gocQuay = (k, x, y, r, q) => [x + Math.sin(q) * r, y - Math.cos(q) * r];
/* đồng hồ công-tơ-mét */
const dongHo = (k, x, y, r, v, vmax, vtb, dv) => {
  const q = u => (-125 + kep(u / vmax, 0, 1) * 250) * Math.PI / 180; k.pt(x, y, r, { to: 'nen', w: 2 });
  for (let i = 0; i <= 10; i++) { const a = q(vmax * i / 10), [x1, y1] = gocQuay(k, x, y, r - 3, a), [x2, y2] = gocQuay(k, x, y, r - (i % 5 ? 7 : 11), a); k.pd(x1, y1, x2, y2, { w: i % 5 ? 1 : 1.8 }); }
  if (vtb != null) { const [a, b] = gocQuay(k, x, y, r - 9, q(vtb)); k.pd(x, y, a, b, { c: 'q-v', w: 2, dut: [3, 3] }); }
  const [a, b] = gocQuay(k, x, y, r - 7, q(v)); k.pd(x, y, a, b, { c: 'do', w: 2.6 }); k.pt(x, y, 3.5, { to: 'do', w: 0 }); k.chu(so(v, 1) + ' ' + dv, x, y + r * .62, { co: 13, dam: 700 });
};
VL.dongHo = dongHo;
VL.sim('do-thi', {
  ten: 'Đồ thị kéo được', chuong: 2, che: 'che', cao: .74, caoMax: 520, nut: 'Cho chạy',
  mo: 'Kéo các chấm để đổi đồ thị, chiếc xe bên dưới chạy đúng theo đồ thị bạn vẽ.',
  phu: ['pts', 'truc', 'kia', 'vat', 'nhan'],
  p: { che: ['Loại đồ thị', 'vt', { vt: 'Đồ thị v–t', dt: 'Đồ thị d–t' }], hinh: ['Tô diện tích, vẽ độ dốc', true] }, hien: ['hinh'], anh: { t: 9 },
  khoi(S) { const p = S.p; if (!S.bo || S.nhoP !== p) { S.nhoP = p; S.bo = { [p.che]: { P: p.pts, truc: p.truc } }; const k = p.che === 'vt' ? 'dt' : 'vt'; S.bo[k] = { P: p.kia?.pts, truc: p.kia?.truc }; for (const c of ['dt', 'vt']) { S.bo[c].goc = (S.bo[c].P || DEF[c]).map(q => q.slice()); S.bo[c].P = S.bo[c].goc.map(q => q.slice()); S.bo[c].truc ||= TRUC[c]; } } },
  T: S => { const P = S.bo[S.p.che].P; return P[P.length - 1][0]; }, dt: S => S.d.T(S) / 1600, tl: S => S.d.T(S) / 8,
  buoc(S, dt) { if (S.t + dt >= S.d.T(S)) { S.het(); S.t = S.d.T(S) - dt; } },
  lua(S) {
    const b = S.bo[S.p.che], P = b.P, doi = () => { S.t = 0; S.xong = S.chay = false; };
    return [P.length < 9 && ['Thêm chấm', () => { let m = 1; for (let i = 1; i < P.length; i++) if (P[i][0] - P[i - 1][0] > P[m][0] - P[m - 1][0]) m = i; P.splice(m, 0, [(P[m][0] + P[m - 1][0]) / 2, (P[m][1] + P[m - 1][1]) / 2]); doi(); }], P.length > 2 && ['Bớt chấm', () => { P.splice(-2, 1); doi(); }], JSON.stringify(P) !== JSON.stringify(b.goc) && ['Trả đồ thị ban đầu', () => { b.P = b.goc.map(q => q.slice()); doi(); }]];
  },
  tinh_(S) {
    const vt = S.p.che === 'vt', b = S.bo[S.p.che], P = b.P, T = S.d.T(S), t = S.t > 0 ? Math.min(S.t, T) : 0, i = doan(P, t), [p0, p1] = [P[i - 1], P[i]], doc = (p1[1] - p0[1]) / (p1[0] - p0[0]), u = donvi(b.truc[0]), w = donvi(b.truc[1]);
    const vi = P.map(([x]) => vt ? dienTich(P, x)[0] : noi(P, x)), dMin = Math.min(0, ...vi), dMax = Math.max(1e-9, ...vi);
    let s, d, v; if (vt) { [d, s] = dienTich(P, t); v = noi(P, t); } else { d = noi(P, t) - P[0][1]; v = doc; s = 0; for (let j = 1; j < P.length; j++) s += Math.abs(noi(P, Math.min(t, P[j][0])) - noi(P, Math.min(t, P[j - 1][0]))); }
    let all = 0; if (!vt) for (let j = 1; j < P.length; j++) all += Math.abs(P[j][1] - P[j - 1][1]); else all = dienTich(P, T)[1];
    const uL = vt ? w.split('/')[0] : w; return { vt, P, T, t, i, p0, p1, doc, u, w, d, s, v, all, tong: vt ? dienTich(P, T)[0] : P[P.length - 1][1] - P[0][1], dMin, dMax, truc: b.truc, x: vt ? d : noi(P, t), uL, uv: vt ? w : `${w}/${u}`, ua: `${w}/${u}`.replace('/s/s', '/s²') };
  },
  ve(S, k) {
    const q = S.q = S.d.tinh_(S), { P, vt, t } = q, nho = k.h < 340, duoi = nho ? 84 : 112, xb = q.T, ys = P.map(a => a[1]), ya = Math.min(0, ...ys), yb = Math.max(...ys, 1e-6), r = nho ? 27 : 37;
    if (!k.dangKeo || !S.khung) S.khung = [xb * 1.12, ya < 0 ? ya * 1.2 : 0, yb * 1.16]; const [XB, YA, YB] = S.khung;
    k.truc(0, XB, YA, YB, { le: [28, 18, duoi + 26, 48], x: q.truc[0], y: q.truc[1] });
    if (S.p.hinh && vt) { const f = (T, mo) => { const A = [[0, 0]]; for (const a of P) if (a[0] <= T + 1e-9) A.push(a); if (T < q.T) A.push([T, noi(P, T)]); A.push([Math.min(T, q.T), 0]); k.pn(A.map(a => [k.X(a[0]), k.Y(a[1])]), { to: 'q-v', w: 0, mo, kin: true }); }; f(q.T, .1); if (t > 0) f(t, .22); }
    if (S.p.hinh && !k.mini && Math.abs(q.doc) > 1e-9) { const { p0, p1 } = q, yy = k.Y(p0[1]); k.pn([[k.X(p0[0]), yy], [k.X(p1[0]), yy], [k.X(p1[0]), k.Y(p1[1])]], { c: 'q-fa', w: 1.6, dut: [5, 4] }); k.chu(`Δ${q.truc[1][0]} = ${so(p1[1] - p0[1], 2)}`, k.X(p1[0]) + 7, (yy + k.Y(p1[1])) / 2, { co: 13, can: 'left', dam: 600 }); const satTruc = q.doc > 0 && yy + 22 > k.Y(YA), cao = Math.abs(yy - k.Y(p1[1])) > 36; k.chu(`Δt = ${so(p1[0] - p0[0], 2)}`, satTruc && cao ? k.X(p1[0]) - 7 : (k.X(p0[0]) + k.X(p1[0])) / 2, yy + (q.doc > 0 && !satTruc ? 13 : satTruc && !cao ? 27 : -11), { co: 13, dam: 600, can: satTruc && cao ? 'right' : 'center' }); }
    k.n(P, { c: vt ? 'q-ms' : 'q-v', w: 3 });
    if (t > 0 || k.mini) { const y = noi(P, t); k.d(t, YA, t, y, { c: 'nhat', w: 1.4, dut: [4, 4] }); k.pt(k.X(t), k.Y(y), 6.5, { to: 'tim', c: 'nen', w: 2 }); }
    const bx = dep(XB / 40) / 2, by = dep((YB - YA) / 30) / 2;
    P.forEach((a, i) => k.tay('d' + i, k.X(a[0]), k.Y(a[1]), (x, y) => { const lo = i ? P[i - 1][0] + bx : 0, hi = i < P.length - 1 ? P[i + 1][0] - bx : 1e9; if (i) a[0] = +kep(Math.round(x / bx) * bx, lo, hi).toFixed(6); a[1] = +kep(Math.round(y / by) * by, YA === 0 ? -YB * .02 < y ? 0 : -YB * .5 : YA * 2, YB * 1.02).toFixed(6); S.t = 0; S.xong = S.chay = false; }));
    /* đường chạy */
    const Y = k.h - 16, xa = 40, xz = k.w - r * 2 - 58, X = d => xa + (d - q.dMin) / (q.dMax - q.dMin) * (xz - xa), van = S.p.vat || 'oto'; k.pd(14, Y, k.w - r * 2 - 26, Y, { w: 2.2 });
    const b = dep((q.dMax - q.dMin) / (nho ? 3 : 5)); for (let i = Math.ceil(q.dMin / b - 1e-9); i * b <= q.dMax + 1e-9; i++) { k.pd(X(i * b), Y, X(i * b), Y + 5, {}); k.chu(so(i * b, 3) + ' ' + q.uL, X(i * b), Y + 11, { co: 12, c: 'nhat', dam: 400 }); }
    k.pd(X(q.dMin), Y - 7, X(q.x), Y - 7, { c: 'q-v', w: 0 }); const L = nho ? 46 : 58, f = q.v < -1e-9;
    if (van === 'nguoi') k.dibo(X(q.x), Y, L * .85, S.t / q.T * 50, { f, m: S.chay && Math.abs(q.v) > 1e-9 ? 1 : 0 }); else k.xe(X(q.x), Y, L, { loai: van, f, quay: q.x / (q.dMax - q.dMin) * 60, phanh: vt && q.v * q.doc < 0 && S.chay });
    const vmax = dep(Math.max(1e-9, ...(vt ? ys.map(Math.abs) : P.slice(1).map((a, i) => Math.abs((a[1] - P[i][1]) / (a[0] - P[i][0])))))); if (!k.mini) dongHo(k, k.w - r - 12, k.h - r - 10, r, Math.abs(q.v), vmax, t > 0 ? q.s / t : q.all / q.T, q.uv);
  },
  doc(S) { const q = S.q || S.d.tinh_(S), n = q.t > 0; return [['Thời điểm $t$', so(q.t, 2), q.u], q.vt ? ['Vận tốc $v$', so(q.v, 2), q.uv] : ['Vị trí $d$', so(q.x, 2), q.uL], q.vt ? ['Gia tốc $a$ (độ dốc)', so(q.doc, 3), q.ua] : ['Vận tốc $v$ (độ dốc)', so(q.doc, 3), q.uv], ['Quãng đường $s$', so(n ? q.s : q.all, 2), q.uL + (n ? '' : ' cả chuyến')], ['Độ dịch chuyển $d$', so(n ? q.d : q.tong, 2), q.uL + (n ? '' : ' cả chuyến')], ['Tốc độ trung bình', so(n ? q.s / q.t : q.all / q.T, 3), q.uv]]; },
  toan(S) {
    const q = S.q || S.d.tinh_(S), { P, p0, p1 } = q, nn = x => x < 0 ? `(${tx(x)})` : tx(x), kh = `${tx(p0[0])}\\to${tx(p1[0])}\\dv{${q.u}}`, r = [];
    r.push([(q.vt ? 'Gia tốc' : 'Vận tốc') + ` trong đoạn từ ${so(p0[0])} đến ${so(p1[0])} ${q.u}`, R`${q.vt ? 'a' : 'v'}=\dfrac{\Delta ${q.vt ? 'v' : 'd'}}{\Delta t}=\dfrac{${tx(p1[1])}-${nn(p0[1])}}{${tx(p1[0])}-${tx(p0[0])}}${eq(q.doc, 3)}\dv{${q.vt ? q.ua : q.uv}}`]);
    if (q.vt && P.length <= 7) { const S_ = P.slice(1).map((b, i) => { const a = P[i], dt = b[0] - a[0]; return a[1] === 0 && b[1] === 0 ? '0' : a[1] === b[1] ? `${nn(a[1])}\\cdot${tx(dt)}` : a[1] === 0 || b[1] === 0 ? R`\tfrac12\cdot${nn(a[1] || b[1])}\cdot${tx(dt)}` : R`\tfrac{${tx(a[1])}+${nn(b[1])}}{2}\cdot${tx(dt)}`; }); r.push(['Độ dịch chuyển cả chuyến = tổng diện tích', R`d=${S_.join('+')}${eq(q.tong, 2)}\dv{${q.uL}}`]); }
    if (!q.vt) { r.push(['Quãng đường = cộng độ dài từng chặng', R`s=${P.slice(1).map((b, i) => Math.abs(b[1] - P[i][1])).filter(x => x > 0).map(x => tx(x)).join('+') || '0'}${eq(q.all, 2)}\dv{${q.uL}}`]); r.push(['Độ dịch chuyển = vị trí cuối trừ vị trí đầu', R`d=${tx(P[P.length - 1][1])}-${nn(P[0][1])}=${tx(q.tong)}\dv{${q.uL}}`]); }
    return r;
  },
  dothi(S) {
    const { P, vt, T, uL, u, ua, uv } = S.q || S.d.tinh_(S); const bac = f => P.slice(1).flatMap((b, i) => { const a = P[i], m = f((b[1] - a[1]) / (b[0] - a[0])); return [[a[0], m], [b[0], m]]; }), d = [{ x: Math.min(S.t, T), y: 0, c: 'tim' }];
    if (!vt) { const D = bac(x => x); d[0].y = D[(doan(P, S.t) - 1) * 2][1]; return [{ ten: `Suy ra đồ thị vận tốc`, x: `t (${u})`, y: `v (${uv})`, xr: [0, T], s: [{ ten: '', c: 'q-ms', d: D }], diem: d }]; }
    const n = 90, A = Array.from({ length: n + 1 }, (_, i) => [T * i / n, dienTich(P, T * i / n)[0]]), D = bac(x => x); return [{ ten: 'Suy ra đồ thị độ dịch chuyển (diện tích tích dần)', x: `t (${u})`, y: `d (${uL})`, xr: [0, T], s: [{ ten: '', c: 'q-v', d: A }], diem: [{ ...d[0], y: dienTich(P, S.t)[0] }] }, { ten: 'Suy ra đồ thị gia tốc (độ dốc)', x: `t (${u})`, y: `a (${ua})`, xr: [0, T], s: [{ ten: '', c: 'q-fa', d: D }], diem: [{ ...d[0], y: D[(doan(P, S.t) - 1) * 2][1] }] }];
  },
  thu: [['Xe buýt giữa hai trạm', { che: 'vt', pts: [[0, 0], [5, 12], [25, 12], [30, 0]], vat: 'buyt' }, 'Diện tích hình thang chính là khoảng cách hai trạm: 300 m.', true], ['Đi rồi quay đầu', { che: 'dt', pts: [[0, 0], [4, 40], [6, 40], [12, -20]] }, 'Đồ thị $d-t$ dốc xuống: vận tốc âm, xe chạy ngược chiều dương.', true], ['Vận tốc đổi dấu', { che: 'vt', pts: [[0, 8], [4, 0], [8, -8]] }, 'Diện tích nằm dưới trục mang dấu âm: xe quay về chỗ cũ, $d=0$ nhưng $s=32\\dv{m}$.', true]]
});

/* ---------------- hai xe ---------------- */
VL.sim('hai-xe', {
  ten: 'Hai xe trên một đường', chuong: 2, che: 'che', cao: .74, caoMax: 520, nut: 'Cho chạy',
  mo: 'Kéo hai đường đồ thị, hai chiếc xe bên dưới chạy theo. Tìm lúc gặp nhau.', phu: ['ten1', 'ten2'],
  p: { che: ['Loại chuyển động', 'deu', { deu: 'Chạy đều (d–t)', bien: 'Biến đổi đều (v–t)' }], v1: ['Tốc độ xe A', 60, 0, 120, 1, 'km/h'], v2: ['Tốc độ xe B', 40, -120, 120, 1, 'km/h'], d0: ['Xe B xuất phát trước', 20, 0, 100, 1, 'km'], u1: ['Vận tốc đầu xe A', 4, 0, 30, .5, 'm/s'], a1: ['Gia tốc xe A', 1, -5, 5, .1, 'm/s²'], u2: ['Vận tốc đầu xe B', 16, 0, 30, .5, 'm/s'], a2: ['Gia tốc xe B', -1, -5, 5, .1, 'm/s²'] },
  an: { v1: p => p.che !== 'deu', v2: p => p.che !== 'deu', d0: p => p.che !== 'deu', u1: p => p.che === 'deu', a1: p => p.che === 'deu', u2: p => p.che === 'deu', a2: p => p.che === 'deu' }, anh: { t: 1 },
  gap: p => p.v1 - p.v2 > 1e-9 && p.d0 > 0 ? p.d0 / (p.v1 - p.v2) : null,
  T(S) { const p = S.p; if (p.che === 'bien') return 12; const g = S.d.gap(p); return g && g < 6 ? Math.max(1, dep(g * 1.6 / 4) * 4) : 2; },
  dt: S => S.d.T(S) / 1600, tl: S => S.d.T(S) / 8,
  buoc(S, dt) { const T = S.d.T(S), g = S.p.che === 'deu' ? S.d.gap(S.p) : null; if (g && S.t < g && S.t + dt >= g) S.noi(`Gặp nhau lúc t = ${so(g, 2)} h, cách gốc ${so(S.p.v1 * g, 1)} km`, 'dat'); if (S.t + dt >= T) { S.het(); S.t = T - dt; if (g && g < T) S.noi(`Đã gặp nhau lúc t = ${so(g, 2)} h`, 'dat'); } },
  bien: (u, a, t) => { const td = a < 0 ? Math.min(t, -u / a) : t; return [Math.max(0, u + a * t), u * td + a * td * td / 2]; },
  ve(S, k) {
    const p = S.p, T = S.d.T(S), t = S.t, nho = k.h < 340, deu = p.che === 'deu', n1 = p.ten1 || 'A', n2 = p.ten2 || 'B', le = [28, 40, nho ? 100 : 122, 48], Y1 = k.h - (nho ? 42 : 52), Y2 = k.h - 14;
    let x1, x2, X;
    if (deu) {
      const yb = Math.max(p.v1 * T, p.d0 + p.v2 * T, p.d0, 10) * 1.12, ya = Math.min(0, p.d0 + p.v2 * T); if (!k.dangKeo || !S.kh) S.kh = [ya, yb]; k.truc(0, T, S.kh[0], S.kh[1], { le, x: 't (h)', y: 'd (km)' });
      const g = S.d.gap(p); if (g && g <= T) { k.d(g, 0, g, p.v1 * g, { c: 'nhat', dut: [4, 4], w: 1.4 }); k.d(0, p.v1 * g, g, p.v1 * g, { c: 'nhat', dut: [4, 4], w: 1.4 }); }
      k.d(0, 0, T, p.v1 * T, { c: 'q-v', w: 3 }); k.d(0, p.d0, T, p.d0 + p.v2 * T, { c: 'q-ms', w: 3 }); k.chu(n1, k.X(T) + 9, k.Y(p.v1 * T), { can: 'left', dam: 700 }); k.chu(n2, k.X(T) + 9, k.Y(p.d0 + p.v2 * T) + (Math.abs(p.v1 * T - p.d0 - p.v2 * T) * k.sy < 18 ? 18 : 0), { can: 'left', dam: 700 });
      if (g && g <= T) { k.pt(k.X(g), k.Y(p.v1 * g), 6, { to: 'tim', c: 'nen', w: 2 }); k.chu('gặp nhau', k.X(g) - 10, k.Y(p.v1 * g) - 13, { co: 13, dam: 700, can: 'right' }); }
      if (t > 0) { k.pt(k.X(t), k.Y(p.v1 * t), 5, { to: 'q-v', c: 'nen', w: 1.6 }); k.pt(k.X(t), k.Y(p.d0 + p.v2 * t), 5, { to: 'q-ms', c: 'nen', w: 1.6 }); k.d(t, S.kh[0], t, S.kh[1], { c: 'nhat', w: 1 }); }
      const m = T * .88, m2 = T * .7; k.tay('v1', k.X(m), k.Y(p.v1 * m), (_, y) => S.dat('v1', y / m)); k.tay('v2', k.X(m2), k.Y(p.d0 + p.v2 * m2), (_, y) => S.dat('v2', (y - p.d0) / m2)); k.tay('d0', k.X(0), k.Y(p.d0), (_, y) => S.dat('d0', y));
      x1 = p.v1 * t; x2 = p.d0 + p.v2 * t; const a = Math.min(0, p.d0 + p.v2 * T), z = Math.max(p.v1 * T, p.d0 + p.v2 * T, p.d0); X = d => 44 + (d - a) / (z - a || 1) * (k.w - 100);
    } else {
      const f = (u, a) => Array.from({ length: 61 }, (_, i) => [T * i / 60, S.d.bien(u, a, T * i / 60)[0]]), A = f(p.u1, p.a1), B = f(p.u2, p.a2), yb = Math.max(...A.map(q => q[1]), ...B.map(q => q[1])) * 1.1 + 1; if (!k.dangKeo || !S.kh) S.kh = [0, yb]; k.truc(0, T, 0, S.kh[1], { le, x: 't (s)', y: 'v (m/s)' });
      k.n(A, { c: 'q-v', w: 3 }); k.n(B, { c: 'q-ms', w: 3 }); k.chu(n1, k.X(T) + 9, k.Y(A[60][1]), { can: 'left', dam: 700 }); k.chu(n2, k.X(T) + 9, k.Y(B[60][1]) + (Math.abs(A[60][1] - B[60][1]) * k.sy < 18 ? 18 : 0), { can: 'left', dam: 700 }); if (t > 0) k.d(t, 0, t, S.kh[1], { c: 'nhat', w: 1 });
      const m = 5; k.tay('u1', k.X(0), k.Y(p.u1), (_, y) => S.dat('u1', y)); k.tay('u2', k.X(0), k.Y(p.u2), (_, y) => S.dat('u2', y)); k.tay('a1', k.X(m), k.Y(Math.max(0, p.u1 + p.a1 * m)), (_, y) => S.dat('a1', (y - p.u1) / m)); k.tay('a2', k.X(m), k.Y(Math.max(0, p.u2 + p.a2 * m)), (_, y) => S.dat('a2', (y - p.u2) / m));
      x1 = S.d.bien(p.u1, p.a1, t)[1]; x2 = S.d.bien(p.u2, p.a2, t)[1]; const z = Math.max(S.d.bien(p.u1, p.a1, T)[1], S.d.bien(p.u2, p.a2, T)[1], 1); X = d => 44 + d / z * (k.w - 100);
    }
    for (const Y of [Y1, Y2]) k.pd(0, Y, k.w, Y, { w: 2, c: 'nhat' }); const L = nho ? 48 : 58; k.xe(X(x1), Y1, L, { to: 'q-v', quay: x1 * 2, f: deu && p.v1 < 0 }); k.xe(X(x2), Y2, L, { to: 'q-ms', quay: x2 * 2, f: deu && p.v2 < 0 }); k.chu(n1, 16, Y1 - 16, { dam: 700 }); k.chu(n2, 16, Y2 - 16, { dam: 700 });
  },
  doc(S) { const p = S.p, t = S.t; if (p.che === 'deu') { const g = S.d.gap(p); return [['Thời gian', so(t, 2), 'h'], ['Vị trí xe A', so(p.v1 * t, 1), 'km'], ['Vị trí xe B', so(p.d0 + p.v2 * t, 1), 'km'], ['Khoảng cách hai xe', so(Math.abs(p.d0 + (p.v2 - p.v1) * t), 1), 'km'], ['Gặp nhau sau', g ? so(g, 3) : 'không gặp', g ? 'h' : '']]; } const [a, x] = S.d.bien(p.u1, p.a1, t), [b, y] = S.d.bien(p.u2, p.a2, t); return [['Thời gian', so(t, 1), 's'], ['Tốc độ xe A', so(a, 1), 'm/s'], ['Tốc độ xe B', so(b, 1), 'm/s'], ['Xe A đi được', so(x, 1), 'm'], ['Xe B đi được', so(y, 1), 'm']]; },
  toan(S) { const p = S.p, dg = x => x < 0 ? tx(x) : '+' + tx(x); if (p.che === 'deu') { const g = S.d.gap(p); return [['Phương trình chuyển động', R`d_A=${tx(p.v1)}\,t,\qquad d_B=${tx(p.d0)}${dg(p.v2)}\,t`], g ? ['Gặp nhau khi $d_A=d_B$', R`t_0=\dfrac{d_0}{v_A-v_B}=\dfrac{${tx(p.d0)}}{${tx(p.v1)}-${p.v2 < 0 ? `(${tx(p.v2)})` : tx(p.v2)}}${eq(g, 3)}\dv{h}`] : ['Xe A không nhanh hơn xe B nên không đuổi kịp', '']]; } return [['Vận tốc theo thời gian', R`v_A=${tx(p.u1)}${dg(p.a1)}\,t,\qquad v_B=${tx(p.u2)}${dg(p.a2)}\,t`], ['Đường đi lên là nhanh dần, đi xuống là chậm dần', R`a_A=${tx(p.a1)}\dv{m/s²},\qquad a_B=${tx(p.a2)}\dv{m/s²}`]]; },
  thu: [['Xe A đuổi xe B', { v1: 60, v2: 40, d0: 20 }, 'Mỗi giờ xe A gần thêm 20 km nên sau 1 h thì đuổi kịp, ở km 40.', true], ['Chạy ngược chiều', { v1: 50, v2: -30, d0: 80 }, 'Hai xe lại gần nhau 80 km mỗi giờ.', true], ['Cùng tốc độ', { v1: 40, v2: 40, d0: 20 }, 'Hai đường song song: không bao giờ gặp.', true], ['Một nhanh dần, một chậm dần', { che: 'bien', u1: 4, a1: 1, u2: 16, a2: -1 }, 'Vận tốc cả hai đều dương: hai xe vẫn cùng chiều.', true]]
});

/* ---------------- phà qua sông, mưa và gió ---------------- */
VL.sim('song', {
  ten: 'Phà qua sông, mưa trong gió', chuong: 2, che: 'che', cao: .62, nut: 'Cho đi',
  mo: 'Hai vận tốc cộng lại theo quy tắc vectơ. Kéo mũi phà để đi thẳng sang bờ, kéo cán ô để che mưa.',
  p: { che: ['Tình huống', 'pha', { pha: 'Phà qua sông', mua: 'Mưa và gió' }], vt: ['Tốc độ phà so với nước', 5, .5, 12, .1, 'm/s'], vn: ['Tốc độ dòng nước', 3, 0, 8, .1, 'm/s'], goc: ['Mũi phà chếch về thượng lưu', 0, -60, 80, .5, '°'], rong: ['Bề rộng sông', 100, 20, 300, 5, 'm'], vm: ['Tốc độ hạt mưa rơi thẳng', 10, 2, 15, .5, 'm/s'], vg: ['Tốc độ gió ngang', 10, 0, 20, .5, 'm/s'], vx: ['Tốc độ xe chạy ngược gió', 0, 0, 20, .5, 'm/s'], o: ['Góc nghiêng cán ô', 0, -10, 80, 1, '°'] },
  an: { vt: p => p.che !== 'pha', vn: p => p.che !== 'pha', goc: p => p.che !== 'pha', rong: p => p.che !== 'pha', vm: p => p.che !== 'mua', vg: p => p.che !== 'mua', vx: p => p.che !== 'mua', o: p => p.che !== 'mua' || p.vx > 0 },
  anh: { t: 9, p: { goc: 20 } }, tl: S => S.p.che === 'pha' ? S.p.rong / Math.max(.5, S.p.vt * Math.cos(rad(S.p.goc))) / 6 : 1, dt: S => S.p.che === 'pha' ? S.d.tl(S) / 240 : 1 / 240,
  khoi(S) { S.x = 0; S.y = 0; S.vet = [[0, 0]]; S.giot = null; S.uot = 0; },
  doi(S, key) { if (S.p.che === 'mua') { if (key === 'che') { S.lai(); S.chay = true; } return; } const c = S.chay; S.lai(); S.chay = c && key !== 'che'; },
  lua: S => S.p.che === 'pha' ? [S.p.vn < S.p.vt && ['Chỉnh mũi để đi thẳng sang bờ', () => S.dat('goc', do_(Math.asin(S.p.vn / S.p.vt)))], ['Mũi vuông góc với bờ', () => S.dat('goc', 0)]] : S.p.vx > 0 ? [['Đứng lại', () => S.dat('vx', 0)]] : [['Nghiêng ô theo hướng mưa', () => S.dat('o', do_(Math.atan(S.p.vg / S.p.vm)))], ['Lên xe máy chạy 10 m/s', () => S.dat('vx', 10)]],
  batDau(S) { if (S.p.che === 'pha' && S.y >= S.p.rong) S.lai(); },
  buoc(S, dt) {
    const p = S.p; if (p.che === 'mua') { S.pha = (S.pha || 0) + p.vx * dt; return; }
    const g = rad(p.goc); S.x += (p.vn - p.vt * Math.sin(g)) * dt; S.y += p.vt * Math.cos(g) * dt; if (Math.hypot(S.x - S.vet[S.vet.length - 1][0], S.y - S.vet[S.vet.length - 1][1]) > p.rong / 90) S.vet.push([S.x, S.y]);
    if (S.y >= p.rong) { S.y = p.rong; S.vet.push([S.x, S.y]); const l = Math.abs(S.x) < p.rong * .012; S.het(l ? `Sang tới bờ sau ${so(S.t + dt, 1)} s, đúng ngay điểm đối diện` : `Sang tới bờ sau ${so(S.t + dt, 1)} s, trôi về ${S.x > 0 ? 'hạ lưu' : 'thượng lưu'} ${so(Math.abs(S.x), 1)} m`, l ? 'dat' : ''); }
  },
  ve(S, k) {
    const p = S.p, t = S.t;
    if (p.che === 'pha') {
      const g = rad(p.goc), T = p.rong / (p.vt * Math.cos(g)), xE = (p.vn - p.vt * Math.sin(g)) * T, a = Math.min(-p.rong * .45, xE - p.rong * .25), z = Math.max(p.rong * .55, xE + p.rong * .3); const [x0, x1] = k.em(S, [a, z, 0, p.rong]); const bo = 40; k.khung(x0, x1, 0, p.rong, { le: [bo, 10, bo, 10], ny: .5 });
      k.ph(0, 0, k.w, k.h, { to: 'v-co', w: 0, bo: 0 }); const yT = k.Y(p.rong), yB = k.Y(0); k.ph(0, yT, k.w, yB - yT, { to: 'v-nuoc', w: 0, bo: 0 });
      const c = k.c; c.strokeStyle = k.m('q-v'); c.globalAlpha = .4; c.lineWidth = 1.6; const dx = (S.chay || !S.xong ? performance.now() / 1000 : 0) * p.vn * 14 % 90; for (let j = 0; j < 7; j++) for (let x = -90 + dx + (j % 2) * 45; x < k.w + 20; x += 90) { const y = yT + (yB - yT) * (j + .7) / 7.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 11, y - 5, x + 22, y); c.stroke(); } c.globalAlpha = 1;
      k.pd(0, yT, k.w, yT, { w: 2.4 }); k.pd(0, yB, k.w, yB, { w: 2.4 }); k.ten(14, yT + 18, 14 + 26 + p.vn * 5, yT + 18, { c: 'q-v', w: 3 }); k.chu('nước chảy', 14, yT + 36, { can: 'left', co: 13, dam: 600, vien: 'v-nuoc' });
      k.pd(k.X(0), yB, k.X(0), yT, { c: 'muc', w: 1.4, dut: [6, 6], mo: .6 }); k.pt(k.X(0), yT - 12, 6, { to: 'do', w: 0 }); k.chu('điểm đối diện', k.X(0) + 12, yT - 13, { can: 'left', co: 13, dam: 600, vien: 'v-co' });
      if (S.vet.length > 1) k.n(S.vet, { c: 'q-f', w: 3 }); else k.d(0, 0, xE, p.rong, { c: 'q-f', w: 2, dut: [3, 7] });
      const X = k.X(S.x), Y = k.Y(S.y), u = Math.min(16, k.w / 40); k.ps('M0-26Q12-12 10 18Q0 24-10 18Q-12-12 0-26ZM-6 2H6V12H-6Z', X, S.xong ? Y + 26 : Y, 1, { to: 'nen', q: S.xong ? 0 : -g });
      if (!k.mini) k.chu(`rộng ${so(p.rong)} m`, k.w - 12, (yT + yB) / 2, { can: 'right', co: 13, dam: 600, vien: 'v-nuoc' });
      if (S.xong) { if (Math.abs(X - k.X(0)) > 30) { const y = yT + 66; k.ten(k.X(0), y, X, y, { c: 'do', w: 2.4 }); k.chu(`trôi ${so(Math.abs(S.x), 1)} m`, (k.X(0) + X) / 2, y + 15, { dam: 700, vien: 'v-nuoc' }); } return; }
      const ax = -Math.sin(g) * p.vt * u, ay = -Math.cos(g) * p.vt * u, bx = p.vn * u; k.ten(X, Y, X + bx, Y, { c: 'q-v', nhan: 'v_n' }); k.pd(X + bx, Y, X + ax + bx, Y + ay, { c: 'nhat', dut: [4, 4], w: 1.3 }); k.pd(X + ax, Y + ay, X + ax + bx, Y + ay, { c: 'nhat', dut: [4, 4], w: 1.3 }); k.ten(X, Y, X + ax + bx, Y + ay, { c: 'q-f', w: 4, nhan: 'v' }); k.ten(X, Y, X + ax, Y + ay, { c: 'q-fa', nhan: k.mini ? '' : 'v_t', cach: 24 });
      k.tay('mui', X + ax, Y + ay, (_, __, px, py) => { const q = do_(Math.atan2(X - px, Y - py)); S.dat('goc', q); });
      return;
    }
    const Y = k.h - 24, X = k.w * .55, xe = p.vx > 0, vr = p.vg + p.vx, g = Math.atan(vr / p.vm), H = Math.min(150, k.h * .44); k.ph(0, 0, k.w, k.h, { to: 'v-troi', w: 0, bo: 0, mo: .5 }); k.ph(0, Y, k.w, 24, { to: 'v-dat', w: 0, bo: 0 }); k.pd(0, Y, k.w, Y, { w: 2 });
    if (xe) { const q = ((S.pha || 0) * 22) % 120; for (let x = k.w + 60 - q; x > -60; x -= 120) k.pd(x, Y + 12, x + 40, Y + 12, { c: 'nen', w: 3 }); k.cay(k.w + 80 - ((S.pha || 0) * 9) % (k.w + 200), Y, 80); } else k.cay(k.w * .9, Y, 84);
    /* mưa: người đi sang phải, gió thổi sang trái */
    const tan = Math.tan(g), n = Math.round(k.w / 3.4); if (!S.giot || S.giot.length !== n) S.giot = Array.from({ length: n }, () => [Math.random(), Math.random()]); const go = rad(p.o), hx = X - (xe ? 0 : 2), oR = H * .52, hy = Y - H * .97, ox = hx + Math.sin(go) * H * .52, oy = Y - H * .66 - Math.cos(go) * H * .58;
    const tt = performance.now() / 1000 * p.vm * .13; let uot = 0; const c = k.c; c.strokeStyle = k.m('q-v'); c.lineWidth = 1.5; c.globalAlpha = .75; c.beginPath();
    for (const [a, b] of S.giot) { const y = ((b + tt) % 1) * (Y + 30) - 20, xt = a * (k.w + Y * tan) , x = xt - y * tan, L = 17, dx = -Math.sin(g) * L, dy = Math.cos(g) * L; if (!xe) { /* giọt có bị tán ô chặn trước đó không */ const nx = Math.sin(go), ny = -Math.cos(go), den = -Math.sin(g) * nx + Math.cos(g) * ny, s = ((x - ox) * nx + (y - oy) * ny) / -den, qx = x - Math.sin(g) * s - ox, qy = y + Math.cos(g) * s - oy; if (s <= 0 && den < 0 && Math.abs(qx * Math.cos(go) + qy * Math.sin(go)) < oR) continue; } c.moveTo(x, y); c.lineTo(x + dx, y + dy); }
    c.stroke(); c.globalAlpha = 1;
    /* phần thân người bị ướt: quét chùm tia mưa song song */
    if (!xe) { let u = 0; for (let i = 0; i < 24; i++) { const bx = hx, by = Y - H * i / 24, nx = Math.sin(go), ny = -Math.cos(go), dx = Math.sin(g), dy = -Math.cos(g), den = dx * nx + dy * ny, s = ((ox - bx) * nx + (oy - by) * ny) / den, qx = bx + dx * s - ox, qy = by + dy * s - oy; if (!(s > 0 && Math.abs(qx * Math.cos(go) + qy * Math.sin(go)) < oR)) u++; } S.uot = u / 24 * 100; } else S.uot = null;
    if (xe) { k.xe(X, Y, 128, { loai: 'xemay', quay: (S.pha || 0) * 3 }); k.nguoi(X - 6, Y - 40, H * .8, { goc: [10, [58, 78], [54, 74], [62, 8], [58, 4]], hong: 1, to: 'q-a' }); }
    else { const o = k.nguoi(hx, Y, H, { goc: [0, [-14, -6], [-14, -6], [-6, -4], [6, 4]] }), ta = [hx + 13 + Math.sin(go) * H * .12, Y - H * .6 - Math.cos(go) * H * .12], kh = [hx + 19, o.vai[1] + 27]; k.pn([[o.vai[0], o.vai[1] + 4], kh, ta], { w: H * .05 }); k.pd(ta[0] - Math.sin(go) * 14, ta[1] + Math.cos(go) * 14, ox, oy, { w: 2.6 }); const A = [ox - Math.cos(go) * oR, oy - Math.sin(go) * oR], B = [ox + Math.cos(go) * oR, oy + Math.sin(go) * oR]; c.beginPath(); c.moveTo(...A); c.quadraticCurveTo(ox + Math.sin(go) * oR * .95, oy - Math.cos(go) * oR * .95, ...B); c.closePath(); c.fillStyle = k.m('q-ms'); c.fill(); c.strokeStyle = k.m('muc'); c.lineWidth = 1.8; c.stroke(); k.tay('o', ox + Math.sin(go) * oR * .47, oy - Math.cos(go) * oR * .47, (_, __, px, py) => S.dat('o', do_(Math.atan2(px - hx, Y - H * .6 - py)))); }
    const u = Math.min(8, k.w / 80), vx = k.w * .16 + vr * u * .5, vy = 40; k.ten(vx, vy, vx, vy + p.vm * u, { c: 'q-v', nhan: 'v_m', ben: -1 }); k.ten(vx, vy, vx - vr * u, vy, { c: 'q-fa', nhan: xe ? 'gió + xe' : 'v_g', ben: 1, cach: 14 }); k.pd(vx - vr * u, vy, vx - vr * u, vy + p.vm * u, { c: 'nhat', dut: [4, 4], w: 1.2 }); k.pd(vx, vy + p.vm * u, vx - vr * u, vy + p.vm * u, { c: 'nhat', dut: [4, 4], w: 1.2 }); k.ten(vx, vy, vx - vr * u, vy + p.vm * u, { c: 'q-f', w: 4, nhan: 'v' });
    if (vr > .3 && !k.mini) k.goc(vx, vy, 30, -90, -90 - do_(g), so(do_(g), 0) + '°', { cach: 17 });
    if (!S.chay && !k.mini) { S.chay = true; }
  },
  doc(S) { const p = S.p; if (p.che === 'pha') { const g = rad(p.goc), vx = p.vn - p.vt * Math.sin(g), vy = p.vt * Math.cos(g); return [['Vận tốc so với bờ', so(Math.hypot(vx, vy), 2), 'm/s'], ['Thời gian sang sông', so(p.rong / vy, 1), 's'], ['Bị trôi', so(Math.abs(vx * p.rong / vy), 1), vx >= 0 ? 'm về hạ lưu' : 'm về thượng lưu'], ['Lệch khỏi phương vuông góc', so(Math.abs(do_(Math.atan2(vx, vy))), 1), '°']]; } const vr = p.vg + p.vx; return [['Vận tốc hạt mưa so với bạn', so(Math.hypot(vr, p.vm), 1), 'm/s'], ['Góc với phương thẳng đứng', so(do_(Math.atan(vr / p.vm)), 1), '°'], S.uot == null ? ['Mưa tạt vào mặt nhanh gấp', so(Math.hypot(vr, p.vm) / p.vm, 2), 'lần lúc lặng gió'] : ['Thân người bị ướt', so(S.uot, 0), '%']]; },
  toan(S) { const p = S.p; if (p.che === 'pha') { const g = rad(p.goc), vx = p.vn - p.vt * Math.sin(g), vy = p.vt * Math.cos(g); return [['Cộng vận tốc', R`\vec v=\vec v_t+\vec v_n`], Math.abs(p.goc) < .01 ? ['Mũi vuông góc với bờ', R`v=\sqrt{v_t^2+v_n^2}=\sqrt{${tx(p.vt)}^2+${tx(p.vn)}^2}${eq(Math.hypot(vx, vy))}\dv{m/s}`] : ['Phần dọc sông còn lại', R`v_x=v_n-v_t\sin\alpha=${tx(p.vn)}-${tx(p.vt)}\sin${tx(p.goc)}^\circ${eq(vx)}\dv{m/s}`], ['Thời gian chỉ phụ thuộc phần vuông góc với bờ', R`t=\dfrac{b}{v_t\cos\alpha}=\dfrac{${tx(p.rong)}}{${tx(vy)}}${eq(p.rong / vy, 1)}\dv{s}`], p.vn < p.vt ? ['Muốn đi thẳng sang bờ', R`\sin\alpha=\dfrac{v_n}{v_t}=\dfrac{${tx(p.vn)}}{${tx(p.vt)}}\Rightarrow\alpha${eq(do_(Math.asin(p.vn / p.vt)), 1)}^\circ`] : ['Nước chảy nhanh hơn phà nên không thể đi thẳng sang bờ', '']]; } const vr = p.vg + p.vx; return [['Hai vận tốc vuông góc', R`v=\sqrt{v_m^2+${p.vx ? '(v_g+v_x)' : 'v_g'}^2}=\sqrt{${tx(p.vm)}^2+${tx(vr)}^2}${eq(Math.hypot(vr, p.vm))}\dv{m/s}`], ['Góc lệch', R`\tan\alpha=\dfrac{${tx(vr)}}{${tx(p.vm)}}\Rightarrow\alpha${eq(do_(Math.atan(vr / p.vm)), 1)}^\circ`]]; },
  thu: [['Mũi vuông góc với bờ', { vt: 5, vn: 3, goc: 0 }, 'Nhanh sang bờ nhất nhưng bị trôi về hạ lưu.', true], ['Chếch lên thượng lưu', { vt: 5, vn: 3, goc: 37 }, 'Phần chếch lên bù đúng dòng nước, phà đi thẳng sang bờ.', true], ['Nước chảy quá xiết', { vt: 3, vn: 5, goc: 37 }, 'Có chếch thế nào cũng vẫn bị trôi.', true], ['Che ô trong gió', { che: 'mua', vm: 10, vg: 10, o: 0 }, 'Kéo cán ô nghiêng tới khi người khô: đúng bằng góc của mưa, 45°.'], ['Đi xe máy ngược gió', { che: 'mua', vm: 10, vg: 5, vx: 15 }, 'Xe chạy càng nhanh, mưa càng tạt ngang vào mặt.']]
});

/* ---------------- chuyển động tương đối ---------------- */
const NHIN = { tau: { dat: 'mặt đất', ban: 'tàu của bạn', kia: 'tàu bên cạnh' }, cuon: { dat: 'mặt đất', ban: 'bậc thang' }, thuyen: { dat: 'bờ sông', ban: 'người chèo thuyền', kia: 'dòng nước' } };
VL.sim('tuong-doi', {
  ten: 'Ai đang chuyển động?', chuong: 2, che: 'che', song: true, cao: .56,
  mo: 'Đổi vật làm mốc và xem cùng một cảnh: thứ đứng yên và thứ chạy đổi chỗ cho nhau.',
  p: { che: ['Tình huống', 'tau', { tau: 'Hai đoàn tàu', cuon: 'Thang cuốn', thuyen: 'Chèo thuyền' }], nhin: ['Vật làm mốc', 'dat', { dat: 'Mặt đất (bờ)', ban: 'Tàu bạn (bậc thang, thuyền)', kia: 'Tàu bên cạnh (nước)' }], a: ['Tốc độ của bạn', 0, -10, 10, .5, 'm/s'], b: ['Tốc độ tàu bên cạnh (thang, nước)', 6, -10, 10, .5, 'm/s'] },
  khoi(S) { S.x1 = S.x2 = 0; S.cam = 0; },
  doi(S, key) { if (key === 'che') { S.x1 = S.x2 = S.cam = 0; const m = { tau: [0, 6], cuon: [0, 1], thuyen: [3, -1] }[S.p.che]; S.dat('a', m[0]); S.dat('b', m[1]); if (S.p.che === 'cuon' && S.p.nhin === 'kia') S.p.nhin = 'dat'; } },
  v(S) { const { a, b, che } = S.p; return che === 'tau' ? { ban: a, kia: b, dat: 0 } : che === 'cuon' ? { ban: b, kia: b, dat: 0, nguoi: a + b } : { ban: a + b, kia: b, dat: 0 }; },
  buoc(S, dt) { const v = S.d.v(S); S.x1 += (S.p.che === 'cuon' ? v.nguoi : v.ban) * dt; S.x2 += v.kia * dt; S.cam += v[S.p.nhin] * dt; },
  ve(S, k) {
    const { che, nhin } = S.p, v = S.d.v(S), m = v[nhin], u = che === 'cuon' ? 60 : 16, c = k.c, W = k.w, H = k.h, x = S.cam * u, bao = (px, r) => ((px % r) + r) % r, tl = (che === 'thuyen' ? 22 : 8) * (k.nho ? .55 : 1), mt = (X, Y, vv, mau, ten) => { const e = vv - m, dung = Math.abs(e) < 1e-6, [a, b] = k.tam(ten + (dung ? ': đứng yên' : `: ${so(Math.abs(e), 1)} m/s`), X, Y); if (dung || k.mini) return; const z = Math.max(18, Math.min(Math.abs(e) * tl, (e > 0 ? W - b : a) - 8)); if (e > 0) k.ten(b + 2, Y, b + 2 + z, Y, { c: mau, w: 4 }); else k.ten(a - 2, Y, a - 2 - z, Y, { c: mau, w: 4 }); };
    if (che === 'cuon') {
      const g = 27 * Math.PI / 180, Y0 = H - 24, xa = 40, L = Math.min(W * .8, (H - 130) / Math.sin(g)), P = s => [xa + s * Math.cos(g), Y0 - s * Math.sin(g)]; k.ph(0, 0, W, H, { to: 'giay', w: 0 });
      const lx = nhin === 'ban' ? -x : 0; for (let i = -2; i < 14; i++) { const px = i * 90 + bao(lx * Math.cos(g), 90); k.ph(px, H * .12 + bao(lx * -Math.sin(g), 60) * 0, 46, 34, { to: 'nen', c: 'ke2' }); } k.pd(0, Y0, W, Y0, { w: 2 }); const [ex, ey] = P(L); k.pn([[ex, ey], [W, ey]], { w: 3 }); k.chu('Tầng 2', W - 8, ey - 14, { can: 'right', co: 13, dam: 600 }); k.chu('Tầng trệt', 8, Y0 + 12, { can: 'left', co: 13, dam: 600 });
      k.pn([P(0), P(L), [ex, ey + 26], [xa, Y0 + 0]], { to: 'v-kl', kin: true, w: 1.6 }); const b = 30, q = bao(S.x2 * u, b); for (let s = q; s < L; s += b) { const [px, py] = P(s); k.pn([[px, py + b * Math.sin(g)], [px, py], [px + b * Math.cos(g), py]], { w: 1.8 }); } const [rx, ry] = P(L); k.pn([[xa, Y0 - 8], [xa, Y0 - 58], [rx, ry - 58], [rx, ry - 6]], { to: 'v-nuoc', w: 0, mo: .45, kin: true }); k.pn([[xa, Y0 - 58], [rx, ry - 58]], { w: 5, c: 'muc' });
      const sN = bao(S.x1 * u, L * .86) + 20, [nx, ny] = P(sN), cn = k.nho ? 74 : 92, e = v.nguoi - m; k.dibo(nx + 8, ny, cn, S.x1 * 5, { m: S.p.a ? 1 : 0, to: 'q-a' }); if (!k.mini) { if (Math.abs(e) > 1e-6) { const z = Math.sign(e) * kep(Math.abs(e) * (k.nho ? 26 : 40), 22, k.nho ? 60 : 110); k.ten(nx + 20, ny - cn * .5, nx + 20 + z * Math.cos(g), ny - cn * .5 - z * Math.sin(g), { c: 'q-f', w: 4 }); } k.tam(Math.abs(e) > 1e-6 ? `Bạn: ${so(Math.abs(e), 1)} m/s` : 'Bạn: đứng yên', nx + 8, ny - cn - 16); } k.chu(`Mốc: ${NHIN.cuon[nhin === 'kia' ? 'ban' : nhin]}`, 12, 18, { dam: 700, co: 15, can: 'left' });
      if (nhin !== 'dat' && Math.abs(m) > 1e-6) k.chu(`Sàn nhà lùi lại ${so(Math.abs(m), 1)} m/s`, W - 10, Y0 + 12, { co: 13, dam: 600, can: 'right' });
      return;
    }
    if (che === 'thuyen') {
      const Yb = H * .34, Yn = H * .62; k.ph(0, 0, W, Yb, { to: 'v-troi', w: 0, mo: .6, bo: 0 }); k.ph(0, Yb, W, Yn - Yb, { to: 'v-co', w: 0, bo: 0 }); k.ph(0, Yn, W, H - Yn, { to: 'v-nuoc', w: 0, bo: 0 }); k.pd(0, Yn, W, Yn, { w: 2 });
      for (let i = -1; i < 7; i++) { const px = bao(i * 190 - x, 1140) - 120; k.cay(px, Yn - 6, 76 + (i % 3) * 14); if (i % 3 === 0) k.nha(px + 66, Yn - 4, 52, 44); } const w = bao(S.x2 * u - x, 80); c.strokeStyle = k.m('q-v'); c.lineWidth = 2; for (let j = 0; j < 5; j++) for (let px = -80 + w + j * 27 % 80; px < W + 20; px += 80) { const y = Yn + 20 + j * (H - Yn - 26) / 5; c.beginPath(); c.moveTo(px, y); c.quadraticCurveTo(px + 9, y - 6, px + 18, y); c.stroke(); }
      const X = nhin === 'ban' ? W / 2 : bao(S.x1 * u - x + W / 2, W + 160) - 80, Y = Yn + (H - Yn) * .42; k.ps('M-62-12H62Q46 14 34 14H-38Q-52 12-62-12Z', X, Y, 1, { to: 'v-go' }); const s = Math.sin(S.x1 * 1.4 + performance.now() / 260 * (S.p.a ? 1 : 0)); k.nguoi(X - 6, Y - 10, 84, { goc: [8 + s * 14, [70 + s * 18, 84], [66 + s * 18, 80], [84, 14], [78, 8]], hong: 1, to: 'q-a' }); k.pd(X + 14, Y - 40, X + 14 - s * 34 + 10, Y + 26, { w: 4, c: 'muc' });
      mt(W / 2, 46, 0, 'q-fa', 'Cây trên bờ'); mt(kep(X, 110, W - 110), Y - 103, v.ban, 'q-f', 'Thuyền'); mt(W / 2, H - 16, v.kia, 'q-v', 'Nước'); k.chu(`Mốc: ${NHIN.thuyen[nhin]}`, W / 2, 18, { dam: 700, co: 15 }); return;
    }
    const y1 = H - 18, y2 = H * .56; k.ph(0, 0, W, H * .3, { to: 'v-troi', w: 0, mo: .6, bo: 0 }); for (let i = 0; i < 6; i++) { const px = bao(i * 230 - x * .8, 1380) - 160; k.nha(px, H * .3, 84, 48 + (i % 3) * 12); k.cay(px + 128, H * .3, 60); } k.ph(0, H * .3, W, H * .7, { to: 'v-dat', w: 0, bo: 0, mo: .55 });
    const ray = Y => { k.pd(0, Y, W, Y, { w: 2.6 }); for (let px = -bao(x, 28); px < W; px += 28) k.pd(px, Y + 3, px + 12, Y + 3, { w: 3, c: 'v-go' }); }; const tau = (pos, Y, z, mau, ban) => { const L = 150 * z, off = bao(pos, L); for (let px = -L + off - L; px < W + L; px += L) k.xe(px + L / 2, Y, L * .96, { loai: 'toa', to: mau, quay: pos / (6 * z) }); };
    ray(y2); tau(S.x2 * u - x, y2, .8, 'q-ms'); ray(y1); const px = nhin === 'ban' ? W * .5 : bao(S.x1 * u - x + W / 2 + 200, W + 400) - 200; const z = k.nho ? .76 : 1; for (const i of [-1, 0]) k.xe(px + i * 212 * z, y1, 206 * z, { loai: 'toa', to: 'q-v', quay: (S.x1 * u) / 12 }); k.pt(px - 6 * z, y1 - 64 * z, 11 * z, { to: 'q-a', w: 2 }); if (px > 10 && px < W) k.chu('bạn', px - 6 * z, y1 - 40 * z, { co: 13, dam: 700 });
    if (nhin !== 'dat') mt(W / 2, 44, 0, 'q-fa', 'Nhà ga'); mt(W / 2, y2 - 64, v.kia, 'q-ms', 'Tàu bên cạnh'); mt(W / 2, (y2 + 6 + y1 - 90 * z) / 2, v.ban, 'q-v', 'Tàu của bạn'); k.chu(`Mốc: ${NHIN.tau[nhin]}`, W / 2, 18, { dam: 700, co: 15 });
  },
  doc(S) { const v = S.d.v(S), m = v[S.p.nhin], che = S.p.che, d = x => so(x - m, 1); return che === 'tau' ? [['Tàu của bạn', d(v.ban), 'm/s'], ['Tàu bên cạnh', d(v.kia), 'm/s'], ['Nhà ga', d(0), 'm/s']] : che === 'cuon' ? [['Bạn', d(v.nguoi), 'm/s'], ['Bậc thang', d(v.ban), 'm/s'], ['Sàn nhà', d(0), 'm/s']] : [['Thuyền', d(v.ban), 'm/s'], ['Nước', d(v.kia), 'm/s'], ['Bờ sông', d(0), 'm/s']]; },
  toan(S) { const v = S.d.v(S), { che, nhin, a, b } = S.p, m = v[nhin], n = x => x < 0 ? `(${tx(x)})` : tx(x); if (che === 'tau') return [['Vận tốc so với vật mốc', R`\vec v_{\text{vật/mốc}}=\vec v_{\text{vật/đất}}-\vec v_{\text{mốc/đất}}`], ['Tàu bên cạnh', R`v=${n(v.kia)}-${n(m)}=${tx(v.kia - m)}\dv{m/s}`], ['Tàu của bạn', R`v=${n(v.ban)}-${n(m)}=${tx(v.ban - m)}\dv{m/s}`]]; if (che === 'cuon') return [['Vận tốc của bạn so với đất', R`v_{\text{bạn/đất}}=v_{\text{bạn/thang}}+v_{\text{thang/đất}}=${n(a)}+${n(b)}=${tx(a + b)}\dv{m/s}`], a === 0 ? ['Đứng im trên bậc thì bạn đứng yên so với bậc thang', ''] : null]; return [['Thuyền so với bờ', R`v_{\text{thuyền/bờ}}=v_{\text{thuyền/nước}}+v_{\text{nước/bờ}}=${n(a)}+${n(b)}=${tx(a + b)}\dv{m/s}`]]; },
  thu: [['Tàu nào đang chạy?', { che: 'tau', a: 0, b: 6, nhin: 'ban' }, 'Từ trong tàu chỉ thấy tàu bên cạnh trôi. Phải nhìn nhà ga mới biết tàu nào chạy.'], ['Lấy tàu bên cạnh làm mốc', { che: 'tau', a: 0, b: 6, nhin: 'kia' }, 'Bây giờ tàu của bạn và cả nhà ga cùng lùi 6 m/s.'], ['Đứng yên trên thang cuốn', { che: 'cuon', a: 0, b: 1, nhin: 'ban' }, 'So với bậc thang bạn đứng yên, so với sàn nhà bạn chuyển động.'], ['Bờ sông lùi lại', { che: 'thuyen', a: 3, b: -1, nhin: 'ban' }, 'Lấy thuyền làm mốc thì cây trên bờ chạy lùi.']]
});

/* ---------------- phanh xe ---------------- */
const DUONG = { kho: ['Khô', 7, 'q-a'], uot: ['Ướt', 4, 'q-v'], cat: ['Có cát', 3, 'v-go'], mon: ['Ướt, lốp mòn', 1.5, 'q-v'], bang: ['Đóng băng', 1, 'v-nuoc'] };
VL.sim('phanh', {
  ten: 'Phanh kịp hay không?', chuong: 2, che: 'che', cao: .5, nut: 'Cho xe chạy',
  mo: 'Tài xế thấy vật cản, phản ứng rồi mới phanh. Kéo vật cản, đổi tốc độ và mặt đường.',
  gia: 'Trong thời gian phản ứng xe chạy đều, sau đó giảm tốc đều với gia tốc $a$. Gia tốc phanh theo mặt đường là số tham khảo: khô 7, ướt 4, cát 3, lốp mòn trên đường ướt 1,5, băng 1 m/s².',
  phu: ['h'],
  p: { che: ['Bài toán', 'dung', { dung: 'Khoảng cách dừng', luc: 'Lực hãm' }], v: ['Tốc độ xe', 54, 5, 130, 1, 'km/h'], t: ['Thời gian phản ứng', .5, .1, 3, .05, 's'], duong: ['Mặt đường', 'kho', Object.fromEntries(Object.entries(DUONG).map(([a, b]) => [a, b[0]]))], a: ['Độ lớn gia tốc phanh', 6, .5, 10, .1, 'm/s²'], D: ['Khoảng cách tới vật cản', 40, 5, 200, 1, 'm'], m: ['Khối lượng xe', 1200, 100, 60000, 50, 'kg'], Fh: ['Lực phanh', 3000, 100, 80000, 100, 'N'], Fc: ['Lực cản không khí và ma sát lăn', 600, 0, 20000, 50, 'N'], xe: ['Loại xe', 'oto', { oto: 'Ô tô', xemay: 'Xe máy', tai: 'Xe tải', buyt: 'Xe buýt', dau: 'Tàu điện' }], dt: ['Đang nghe điện thoại', false], suong: ['Sương mù dày', false] },
  an: { t: p => p.che === 'luc', duong: p => p.che === 'luc', a: p => p.che === 'luc', D: p => p.che === 'luc', dt: p => p.che === 'luc', suong: p => p.che === 'luc', m: p => p.che !== 'luc', Fh: p => p.che !== 'luc', Fc: p => p.che !== 'luc' }, anh: { t: 3.1, p: { v: 60, D: 44 } }, hien: ['xe'],
  doi(S, key) { if (key === 'duong') S.p.a = DUONG[S.p.duong][1]; if (key === 'dt') S.p.t = +(S.p.dt ? S.p.t + 1 : Math.max(.3, S.p.t - 1)).toFixed(2); S.lai(); S.chay = false; },
  gt(p) { const v = p.v / 3.6, a = p.che === 'luc' ? (p.Fh + p.Fc) / p.m : p.a, t = p.che === 'luc' ? 0 : p.t, s1 = v * t, s2 = v * v / 2 / a; return { v, a, t, s1, s2, s: s1 + s2, T: t + v / a, D: p.che === 'luc' ? 1e9 : p.D }; },
  khoi(S) { const q = S.q = S.d.gt(S.p); const luc = S.p.che === 'luc'; S.tr = luc ? 0 : Math.min(1.1, 26 / q.v); S.x = -q.v * S.tr; S.vv = q.v; S.gd = luc ? 2 : 0; }, dt: 1 / 240,
  tl: S => Math.max(1, S.q.T / 7),
  buoc(S, dt) {
    const q = S.q, t = S.t + dt - S.tr; if (t <= q.t) { S.x = q.v * t; S.vv = q.v; S.gd = t < 0 ? 0 : 1; } else { const u = Math.min(t - q.t, q.v / q.a); S.x = q.s1 + q.v * u - q.a * u * u / 2; S.vv = q.v - q.a * u; S.gd = 2; }
    S.luu('v', Math.max(0, t), S.vv); if (S.x >= q.D) { S.x = q.D; const vk = S.vv * 3.6; S.het(`Đâm vào vật cản khi còn chạy ${so(vk, 0)} km/h!`, 'hong'); S.vo = true; return; } S.vo = false;
    if (t >= q.T) { S.vv = 0; S.het(S.p.che === 'luc' ? `Dừng sau ${so(q.T, 2)} s, đi thêm ${so(q.s, 1)} m` : `Dừng kịp, còn cách ${so(q.D - q.s, 1)} m`, 'dat'); }
  },
  ve(S, k) {
    const p = S.p, q = S.q, luc = p.che === 'luc', L0 = { oto: 4.2, xemay: 2, tai: 8, buyt: 9, dau: 14 }[p.xe], cuoi = luc ? q.s : Math.max(q.s, Math.min(p.D, q.s * 3)), Y = k.h * (k.h < 300 && !luc ? .5 : .56), LP = kep(k.w * .13, 54, 92) * (p.xe === 'xemay' ? .72 : p.xe === 'oto' ? 1 : 1.35), x0 = LP + (luc ? 96 : 22), u = (k.w - x0 - 58) / cuoi, X = x => x0 + x * u;
    const mua = p.duong === 'uot' || p.duong === 'mon'; if (!luc) k.ph(0, Y, k.w, 24, { to: p.duong === 'bang' ? 'v-nuoc' : p.duong === 'cat' ? 'v-dat' : 'v-kl', w: 0, bo: 0, mo: .8 }); else k.ph(0, Y, k.w, 24, { to: 'v-kl', w: 0, bo: 0, mo: .8 }); k.pd(0, Y, k.w, Y, { w: 2.4 });
    if (mua && !k.mini) { const c = k.c, t = performance.now() / 500; c.strokeStyle = k.m('q-v'); c.globalAlpha = .35; c.lineWidth = 1.3; c.beginPath(); for (let i = 0; i < 40; i++) { const x = (i * 97) % k.w, y = ((i * 53 + t * 140) % (Y - 6)); c.moveTo(x, y); c.lineTo(x - 2, y + 11); } c.stroke(); c.globalAlpha = 1; for (let i = 0; i < 4; i++) k.pe(k.w * (.2 + i * .22), Y + 11, 30, 4, { to: 'v-nuoc', w: 0 }); if (S.chay) S.yeuCau(); }
    if (p.duong === 'cat') for (let i = 0; i < 60; i++) k.pt((i * 71) % k.w, Y + 5 + (i * 13) % 16, 1.6, { to: 'v-go', w: 0 });
    for (let i = 0; i <= cuoi / dep(cuoi / 6); i++) { const b = dep(cuoi / 6), x = X(i * b); k.pd(x, Y + 24, x, Y + 30, { w: 1.4 }); k.chu(so(i * b) + (i ? '' : ' m'), x, Y + 40, { co: 13, c: 'nhat', dam: 400 }); }
    /* hai đoạn đường */
    const yS = Y + 62, hS = 20, d1 = Math.min(q.s1, S.t > 0 && !S.xong ? Math.max(0, S.x) : q.s1), d2 = S.t > 0 && !S.xong ? kep(S.x - q.s1, 0, q.s2) : Math.min(q.s2, Math.max(0, q.D - q.s1)); if (q.s1 > 0) { k.ph(X(0), yS, Math.max(1, d1 * u), hS, { to: 'q-f', w: 0, bo: 2 }); if (q.s1 * u > 60 || S.xong || !S.t) k.chu(`phản ứng ${so(q.s1, 1)} m`, X(q.s1 / 2), yS + hS + 13, { co: 13, dam: 600 }); }
    k.ph(X(q.s1) + 2, yS, Math.max(1, d2 * u - 2), hS, { to: 'q-ms', w: 0, bo: 2 }); if (!(S.t > 0) || S.gd === 2) k.chu(`phanh ${so(q.s2, 1)} m`, X(q.s1 + q.s2 / 2), yS + hS + (q.s1 > 0 && Math.min(q.s1, q.s2) * u < 90 ? 30 : 13), { co: 13, dam: 600 });
    if (!luc && (q.s > q.D)) { k.pd(X(q.D), yS - 4, X(q.D), yS + hS + 4, { c: 'do', w: 2.4 }); }
    /* vật cản */
    if (!luc) { const xD = X(Math.min(p.D, cuoi * 1.02)), an = p.suong && S.x < q.D * .02 && S.t > 0 && S.gd === 0; k.pd(xD, Y - 82, xD, yS + hS, { c: 'nhat', w: 1.2, dut: [4, 4] }); if (!an) { k.ps('M0 0V-54H44V0M0-54L44-28M0-28L44-54M0-28H44M22-54V0', xD + 2, Y, .82, { c: 'do', w: 2.6 }); } if (p.suong) { const g = k.c.createLinearGradient(X(S.x + p.D * .35), 0, X(S.x + p.D * 1.02), 0); g.addColorStop(0, 'rgba(190,196,204,0)'); g.addColorStop(1, 'rgba(190,196,204,.96)'); k.c.fillStyle = g; k.c.fillRect(X(S.x + p.D * .35), 0, k.w, Y); if (!k.mini) k.chu(`tầm nhìn ${so(p.D)} m`, k.w - 12, 24, { can: 'right', co: 13, dam: 700 }); } k.tay('D', xD, Math.max(k.nho ? 48 : 14, Y - 92), x => 0, {}); const h = k.tays[k.tays.length - 1]; if (h) h.f = (_, __, px) => S.dat('D', (px - x0) / u); }
    if (S.gd === 2 && !k.mini) k.pd(X(q.s1) - LP * .75, Y + 3, X(S.x) - LP * .75, Y + 3, { w: 4, mo: .55 });
    const xx = X(S.x) - LP / 2, nh = S.vo && S.xong ? 4 : 0; k.xe(xx, Y, LP, { loai: p.xe, quay: S.gd === 2 && p.duong !== 'kho' ? 0 : S.x * u / 9, phanh: S.gd === 2 });
    if (p.xe === 'xemay') k.nguoi(xx - LP * .04, Y - LP * .33, LP * .9, { goc: [12, [58, 80], [54, 76], [64, 8], [60, 4]], hong: 1, to: 'q-a' }); if (nh) k.ps('M0-22L6-8L20-14L12 0L22 10L7 8L0 22L-6 8L-20 12L-12 0L-20-12L-6-8Z', X(q.D), Y - 24, 1.3, { to: 'q-a', c: 'do' });
    if (luc && !k.mini && !S.xong) { const f = 80 / Math.max(p.Fh, p.Fc, 1), xs = xx - LP * .5 - 2, d1 = Math.max(12, p.Fh * f), d2 = Math.max(10, p.Fc * f), yc = Y - Math.max(20, LP * .3); k.ten(xs, Y - 7, xs - d1, Y - 7, { c: 'q-ms' }); k.chu(`F_h = ${so(p.Fh)} N`, xs - 2, Y + 13, { co: 13, dam: 600, can: 'right', vien: 'v-kl' }); if (p.Fc) { k.ten(xs, yc, xs - d2, yc, { c: 'q-fa' }); k.chu(`F_c = ${so(p.Fc)} N`, xs - 2, yc - 14, { co: 13, dam: 600, can: 'right' }); } } if (S.vv > 0 && !k.mini) k.ten(X(S.x) + 4, Y - LP * .24, X(S.x) + 4 + S.vv * 2.6, Y - LP * .24, { c: 'q-v', nhan: 'v', w: 3.4 });
    if (!k.mini) { VL.dongHo(k, 46, 48, 35, S.vv * 3.6, dep(q.v * 3.6), null, 'km/h'); const chu = S.xong ? '' : luc ? 'đạp phanh' : S.t > 0 ? ['đang chạy đều', k.nho ? p.dt ? 'đang nghe máy, chưa phanh' : 'thấy vật cản, chưa phanh' : p.dt ? 'đang nghe điện thoại, chưa kịp phanh' : 'thấy vật cản, chưa kịp phanh', 'đang phanh'][S.gd] : ''; if (chu) k.chu(chu, 92, k.nho ? 22 : 34, { can: 'left', dam: 700, co: 15 }); }
  },
  doc(S) { const q = S.q, p = S.p, r = [['Tốc độ', so(p.v / 3.6, 2), 'm/s'], ['Đang chạy', so(S.vv * 3.6, 0), 'km/h']]; if (p.che === 'luc') return [...r, ['Gia tốc', so(-q.a, 3), 'm/s²'], ['Dừng sau', so(q.T, 2), 's'], ['Quãng đường hãm', so(q.s2, 1), 'm']]; return [...r, ['Quãng đường phản ứng $s_1$', so(q.s1, 2), 'm'], ['Quãng đường phanh $s_2$', so(q.s2, 2), 'm'], ['Tổng $s$', so(q.s, 2), 'm'], [q.s <= p.D ? 'Còn dư' : 'Thiếu', so(Math.abs(p.D - q.s), 2), 'm']]; },
  toan(S) { const q = S.q, p = S.p, v = tx(q.v, 2); if (p.che === 'luc') return [['Chọn chiều dương là chiều chuyển động, hai lực cản đều ngược chiều', R`-F_h-F_c=ma`], ['Gia tốc', R`a=-\dfrac{F_h+F_c}{m}=-\dfrac{${tx(p.Fh)}+${tx(p.Fc)}}{${tx(p.m)}}${eq(-q.a, 3)}\dv{m/s²}`]]; return [['Trong lúc phản ứng, xe chạy đều', R`s_1=v\,t=${v}\cdot${tx(p.t)}${eq(q.s1)}\dv{m}`], ['Từ lúc phanh tới khi dừng', R`s_2=\dfrac{v^2}{2a}=\dfrac{${v}^2}{2\cdot${tx(p.a)}}${eq(q.s2)}\dv{m}`], ['So với khoảng cách', R`s=s_1+s_2${eq(q.s)}\dv{m}${q.s <= p.D ? R`\le` : '>'}${tx(p.D)}\dv{m}`]]; },
  dothi(S) { const q = S.q, p = S.p, V = [[0, q.v], [q.t, q.v], [q.T, 0]], A = Array.from({ length: 53 }, (_, i) => { const v = i * 2.5 / 3.6; return [i * 2.5, v * q.t + v * v / 2 / q.a]; }); return [{ ten: 'Tốc độ theo thời gian (diện tích là quãng đường)', x: 't (s)', y: 'v (m/s)', s: [{ ten: 'phản ứng', c: 'q-f', d: V.slice(0, 2), to: true }, { ten: 'phanh', c: 'q-ms', d: V.slice(1), to: true }], diem: S.t > S.tr ? [{ x: Math.min(S.t - S.tr, q.T), y: S.vv }] : [] }, p.che === 'dung' && { ten: 'Quãng đường dừng theo tốc độ', x: 'v (km/h)', y: 's (m)', xr: [0, 130], s: [{ ten: '', c: 'q-n', d: A }], diem: [{ x: p.v, y: q.s, ten: so(q.s, 1) + ' m' }], ngang: [{ y: p.D, ten: 'khoảng cách có sẵn' }] }]; },
  thu: [['Nhìn điện thoại 1,5 s', { v: 60, t: 1.5, a: 6, D: 45, dt: true }, 'Chưa kịp phanh xe đã chạy mất 25 m.', true], ['Tốc độ gấp đôi', { v: 72, t: .5, a: 5, D: 60 }, 'So với 36 km/h: quãng đường phanh tăng gấp 4 vì tỉ lệ với $v^2$.', true], ['Đường khô và đường ướt', { v: 72, t: .7, duong: 'uot', a: 4, D: 60 }, 'Đổi sang mặt đường khô rồi chạy lại.', true], ['Sương mù 20 m', { v: 40, t: 1, a: 5, D: 20, suong: true }, 'Giảm tốc độ cho tới khi dừng kịp trong tầm nhìn.', true]]
});

/* ---------------- phanh ABS ---------------- */
const MAT = { kho: ['Khô', .85, .65], uot: ['Ướt', .5, .32], cat: ['Cát mịn', .4, .3], bang: ['Đóng băng', .15, .08] };
VL.sim('abs', {
  ten: 'Phanh bó cứng và phanh ABS', chuong: 3, cao: .6, nut: 'Đạp phanh gấp',
  mo: 'Hai xe giống nhau cùng đạp phanh hết cỡ và đánh lái tránh vật cản. Nhìn từ trên xuống.',
  gia: 'Bánh bó cứng: ma sát trượt $F=\\mu_t N$, ngược chiều vận tốc nên xe không đổi hướng được. Có ABS: bánh vẫn lăn, tổng lực phanh và lực lái dùng tối đa 90% ma sát nghỉ cực đại.',
  p: { v: ['Tốc độ lúc phanh', 60, 20, 110, 1, 'km/h'], duong: ['Mặt đường', 'uot', Object.fromEntries(Object.entries(MAT).map(([a, b]) => [a, b[0]]))], lai: ['Đánh lái', 14, -30, 30, 1, '°'], D: ['Vật cản cách', 26, 8, 80, 1, 'm'] }, anh: { t: 1.7 }, tl: .8,
  khoi(S) { const v = S.p.v / 3.6; S.A = { x: 0, y: 0, vx: v, vy: 0, vet: [], n: 'ABS' }; S.B = { x: 0, y: 0, vx: v, vy: 0, vet: [] }; S.om = v; S.chu = 0; },
  buoc(S, dt) {
    const [, mn, mt] = MAT[S.p.duong], g = 9.8, l = S.p.lai / 30, F = .9 * mn * g;
    for (const [q, abs] of [[S.A, true], [S.B, false]]) {
      const v = Math.hypot(q.vx, q.vy); if (v < .08 || q.dam) { q.vx = q.vy = 0; continue; } const ux = q.vx / v, uy = q.vy / v; let a = abs ? F * Math.sqrt(1 - (.62 * l) ** 2) : mt * g, n = abs ? F * .62 * l : 0; if (abs) { const h = Math.atan2(q.vy, q.vx), gh = rad(S.p.lai) * .9; if (Math.abs(q.y) > 3.1 && Math.sign(q.y) === Math.sign(l) || Math.abs(h) > Math.abs(gh)) n = -Math.sign(h) * Math.min(F * .5, Math.abs(h) * v / dt / 60); }
      q.vx += (-a * ux - n * uy) * dt; q.vy += (-a * uy + n * ux) * dt; if (q.vx < 0) q.vx = q.vy = 0; q.x += q.vx * dt; q.y += q.vy * dt; const c = q.vet[q.vet.length - 1]; if (!c || q.x - c[0] > .4) q.vet.push([q.x, q.y]);
      if (!q.dam && q.x > S.p.D - 2.2 && q.x < S.p.D + 2 && Math.abs(q.y) < 1.9) { q.dam = Math.hypot(q.vx, q.vy); q.vx = q.vy = 0; }
    }
    const vA = Math.hypot(S.A.vx, S.A.vy), vB = Math.hypot(S.B.vx, S.B.vy); S.chu += dt; const f = (S.chu * 9) % 1; S.om = vA * (f < .45 ? 1 - .42 * f / .45 : .58 + .42 * (f - .45) / .55); if (Math.floor(S.t * 80) !== Math.floor((S.t + dt) * 80)) { S.luu('va', S.t, vA); S.luu('vb', S.t, vB); S.luu('om', S.t, S.om); }
    if (vA < .1 && vB < .1) S.het(`Có ABS: ${S.A.dam ? 'vẫn va chạm' : 'tránh được'}. Không ABS: ${S.B.dam ? `trượt thẳng, đâm ở ${so(S.B.dam * 3.6, 0)} km/h` : `dừng cách ${so(S.p.D - S.B.x, 1)} m`}`, S.B.dam && !S.A.dam ? 'dat' : '');
  },
  ve(S, k) {
    const p = S.p, dai_ = Math.max(p.D + 9, S.A.x + 6, S.B.x + 6, 30), [x0, x1] = k.em(S, [-5, dai_, 0, 1]), nua = (k.h - 8) / 2;
    [[S.A, k.nho ? 'Có ABS: còn lái được' : 'Có ABS: bánh vẫn lăn, còn lái được', 0], [S.B, k.nho ? 'Không ABS: trượt thẳng' : 'Không có ABS: bánh bó cứng, xe trượt thẳng', 1]].forEach(([q, ten, i]) => {
      const Y = i * (nua + 8), sx = (k.w - 20) / (x1 - x0), X = x => 10 + (x - x0) * sx, sy = nua / 12.5, YY = y => Y + nua * .66 - y * sy, L = 4.3 * Math.max(sx, 9), W = L * .45; k.ph(0, Y, k.w, nua, { to: 'v-kl', w: 0, bo: 0, mo: .7 }); for (let x = Math.ceil(x0 / 8) * 8; x < x1; x += 8) k.ph(X(x), YY(3.1) - 2, 3.4 * sx, 4, { to: 'nen', w: 0, bo: 1 });
      if (p.duong === 'uot') for (let j = 0; j < 5; j++) k.pe(k.w * (.14 + j * .2), YY(-1.6 + (j % 3) * 2.6), 34, 7, { to: 'v-nuoc', w: 0, mo: .8 }); if (p.duong === 'cat') for (let j = 0; j < 90; j++) k.pt((j * 73) % k.w, Y + 8 + (j * 29) % (nua - 12), 1.5, { to: 'v-go', w: 0 }); if (p.duong === 'bang') k.ph(0, Y, k.w, nua, { to: 'v-nuoc', w: 0, bo: 0, mo: .6 });
      const g = Math.atan2(q.vy, q.vx || 1e-9); if (q.vx > .1) q.h = i ? 0 : g; const hd = q.h || 0;
      for (const s of [-1, 1]) if (q.vet.length > 1) k.pn(q.vet.map(([x, y]) => [X(x), YY(y) + s * W * .36]), { c: 'muc', w: i ? 4.5 : 1.6, dut: i ? null : [5, 6], mo: i ? .7 : .5 });
      const xD = X(p.D); k.ps('M-16-22H16V22H-16ZM-16-22L16 22M16-22L-16 22', xD, YY(0), Math.min(1, W / 34), { to: 'q-a', c: 'do', w: 2.6 });
      const c = k.c; c.save(); c.translate(X(q.x), YY(q.y)); c.rotate(-hd); const wx = L * .3, wy = W * .5; for (const [a, b, t] of [[wx, -wy, 1], [wx, wy, 1], [-wx, -wy, 0], [-wx, wy, 0]]) { c.save(); c.translate(a, b); if (t) c.rotate(-rad(p.lai)); k.ph(-L * .09, -W * .1, L * .18, W * .2, { to: i ? 'do' : 'muc', w: 0, bo: 2 }); if (!i && S.chay) { const m = (S.t * 26 + a) % 1; k.pd(-L * .07 + m * L * .14, -W * .1, -L * .07 + m * L * .14, W * .1, { c: 'nen', w: 1.4 }); } c.restore(); } k.ph(-L / 2, -W / 2, L, W, { to: i ? 'q-ms' : 'q-v', bo: 8 }); k.ph(L * .06, -W * .38, L * .16, W * .76, { to: 'nen', bo: 3, w: 1.2 }); k.ph(-L * .34, -W * .34, L * .12, W * .68, { to: 'nen', bo: 3, w: 1.2 }); c.restore(); if (q.dam) k.ps('M0-22L6-8L20-14L12 0L22 10L7 8L0 22L-6 8L-20 12L-12 0L-20-12L-6-8Z', xD - 14, YY(0), 1.1, { to: 'q-a', c: 'do' });
      k.chu(ten, 12, Y + 16, { can: 'left', dam: 700, co: 14, vien: 'v-kl' }); k.chu(`${so(Math.hypot(q.vx, q.vy) * 3.6, 0)} km/h`, k.w - 12, Y + 16, { can: 'right', dam: 700, vien: 'v-kl' });
      if (!S.t && !i) k.tay('lai', X(6.4), YY(6.4 * Math.tan(rad(p.lai))), (_, __, px, py) => S.dat('lai', do_(Math.atan2(YY(0) - py, px - X(0)))));
    });
  },
  doc(S) { const [, mn, mt] = MAT[S.p.duong], v = S.p.v / 3.6; return [['Hệ số ma sát nghỉ $\\mu_n$', so(mn, 2), ''], ['Hệ số ma sát trượt $\\mu_t$', so(mt, 2), ''], ['Xe ABS đã đi', so(S.A.x, 1), 'm'], ['Xe bó cứng đã đi', so(S.B.x, 1), 'm'], ['Phanh thẳng, ABS', so(v * v / 2 / (.9 * mn * 9.8), 1), 'm'], ['Phanh thẳng, bó cứng', so(v * v / 2 / (mt * 9.8), 1), 'm']]; },
  toan(S) { const [, mn, mt] = MAT[S.p.duong], v = S.p.v / 3.6; return [['Bánh bó cứng: chỉ còn ma sát trượt', R`a=\mu_t g=${tx(mt)}\cdot9,8${eq(mt * 9.8)}\dv{m/s²}`], ['Bánh còn lăn: dùng được ma sát nghỉ, lớn hơn', R`a\approx0,9\,\mu_n g=0,9\cdot${tx(mn)}\cdot9,8${eq(.9 * mn * 9.8)}\dv{m/s²}`], ['Quãng đường trượt khi bó cứng', R`s=\dfrac{v^2}{2\mu_t g}=\dfrac{${tx(v, 2)}^2}{2\cdot${tx(mt)}\cdot9,8}${eq(v * v / 2 / mt / 9.8, 1)}\dv{m}`]]; },
  dothi: S => S.log.va ? [{ ten: 'Tốc độ xe và tốc độ vành bánh', x: 't (s)', y: 'v (m/s)', s: [{ ten: 'xe có ABS', c: 'q-v', d: S.log.va }, { ten: 'vành bánh của xe ABS', c: 'q-fa', d: S.log.om }, { ten: 'xe bó cứng (bánh đứng yên)', c: 'q-ms', d: S.log.vb }] }] : [],
  thu: [['Đường khô', { duong: 'kho', v: 60, D: 24 }, 'Ma sát lớn nên cả hai dừng nhanh, nhưng chỉ xe ABS lách được.', true], ['Phanh gấp trên cát', { duong: 'cat', v: 40, D: 18, lai: 0 }, 'Bánh khoá cứng cày thành vệt dài: đó là ma sát trượt.', true], ['Đường đóng băng', { duong: 'bang', v: 40, D: 30 }, 'Ma sát quá nhỏ, có ABS cũng không cứu được tốc độ cao.', true]]
});
})();
