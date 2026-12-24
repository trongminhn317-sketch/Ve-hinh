/* Bối cảnh ngoài trời. Nền sáng là ban ngày, nền tối là ban đêm.
   k.canh(ten, {y, troi, hat, nhat, ...})
     y     đường mặt đất (điểm ảnh);  troi  máy quay đã trôi bao nhiêu điểm ảnh (có thì các lớp xa gần trôi khác tốc độ)
     hat   số hạt giống, đổi thì cây cối nhà cửa xếp khác;  nhat  0..1 làm nhạt cảnh cho dễ đọc nhãn
   Lớp đứng yên được vẽ một lần vào ảnh tạm rồi dán lại, chỉ mây, chim, cỏ, nước là vẽ theo từng khung hình. */
(() => {
const { kep } = VL, P = VL.Ve.prototype, HAIPI = Math.PI * 2, LE = 16;
const CANH = VL.CANH = {}, T = VL.HOATIET = {};
/* số ngẫu nhiên lặp lại được, để cảnh không nhảy lung tung giữa hai lần vẽ */
const ngau = T.ngau = s => { let a = (s * 7919 + 13) % 2147483647 || 1; for (let i = 0; i < 3; i++) a = a * 16807 % 2147483647; return (x = 0, y = 1) => x + (y - x) * ((a = a * 16807 % 2147483647) / 2147483647); };
const cn = T.cn = (k, x, y, w, h, m) => { k.c.fillStyle = m; k.c.fillRect(x, y, w, h); };
const doc = T.doc = (k, x, y, w, h, ds) => { const g = k.c.createLinearGradient(0, y, 0, y + h); ds.forEach((m, i) => g.addColorStop(i / (ds.length - 1), m)); k.c.fillStyle = g; k.c.fillRect(x, y, w, h); };
const hinh = T.hinh = (k, d, x, y, z, m, o = {}) => k.ps(d, x, y, z, { to: m, w: 0, ...o });
/* rải đều n món dọc bề ngang; lớp cuộn thì món ở mép được vẽ lặp sang bên kia cho khít */
const rai = T.rai = (k, n, hat, ve, le = 90) => { for (let i = 0; i < n; i++) { const r = ngau(hat + i * 97), x = (i + .5 + r(-.34, .34)) * k.w / n; ve(x, ngau(hat + i * 131 + 7), i); if (k.vong) { if (x < le) ve(x + k.w, ngau(hat + i * 131 + 7), i); if (x > k.w - le) ve(x - k.w, ngau(hat + i * 131 + 7), i); } } };

/* ================= LỚP NỀN ================= */
/* một tờ ảnh tạm rộng W, vẽ bằng hàm ve(bút) */
P.to_ = function (khoa, W, le, ve, H = this.h) {
  const z = Math.min(this.z, 2), kh = [khoa, W, Math.round(H), z, this.toi ? 1 : 0].join('|'), M = this.anh_ ||= new Map(); let a = M.get(kh);
  if (a) { M.delete(kh); M.set(kh, a); return a; }
  const cv = document.createElement('canvas'); cv.width = Math.ceil((W + 2 * le) * z); cv.height = Math.ceil((H + 2 * le) * z);
  const b = new VL.Ve(cv); Object.assign(b, { w: W, h: H, M: this.M, toi: this.toi, nho: this.nho, tg: 0, z, s: 1, u: this.u, vong: !le, mini: false });
  b.c.setTransform(z, 0, 0, z, le * z, le * z); b.c.lineJoin = b.c.lineCap = 'round'; ve(b);
  a = { cv, W, H, le }; M.set(kh, a); while (M.size > 14) M.delete(M.keys().next().value);
  return a;
};
P.canh = function (ten, o = {}) {
  const d = CANH[ten]; if (!d) return; const c = this.c; this.coCanh = d.nhin || 'ngang'; this.tenCanh = ten; if (d.toiLuon && !this.toi) { this.M = VL.mau(true); this.toi = true; }
  const oo = { hat: 1, ...o, y: Math.round(o.y ?? this.h * .8) }; this.u = kep(this.h / 330, .72, 1.35);
  const khoa = ten + JSON.stringify({ ...oo, troi: 0, dong: 0 }), phu = b => { if (oo.nhat) { b.c.globalAlpha = oo.nhat; cn(b, -LE, -LE, b.w + 2 * LE, b.h + 2 * LE, b.m('nen')); b.c.globalAlpha = 1; } };
  if (this.mini) { c.save(); this.vong = false; for (const [, f] of d.lop) f(this, oo); phu(this); c.restore(); }
  else if (oo.troi == null) { const a = this.to_(khoa, Math.ceil(this.w), LE, b => { for (const [, f] of d.lop) f(b, oo); phu(b); }); c.drawImage(a.cv, -LE, -LE, a.W + 2 * LE, a.H + 2 * LE); }
  else d.lop.forEach(([tl, f], i) => {
    if (!tl) { const a = this.to_(khoa + i, Math.ceil(this.w), LE, b => f(b, oo)); c.drawImage(a.cv, -LE, -LE, a.W + 2 * LE, a.H + 2 * LE); return; }
    const W = Math.max(Math.ceil(this.w) + 40, 760), a = this.to_(khoa + i, W, 0, b => f(b, oo)); let x = -((oo.troi * tl) % W); if (x > -LE) x -= W;
    for (; x < this.w + LE; x += W) c.drawImage(a.cv, x, 0, a.W, a.H);
  });
  if (oo.dong !== false) { c.save(); d.dong?.(this, oo); c.restore(); }
};
/* một hình nhỏ vẽ sẵn (cây, thuyền…) dán vào (x,y) là giữa đáy, có thể nghiêng nhẹ theo gió */
P.dan = function (khoa, x, y, w, h, ve, o = {}) {
  const c = this.c; c.save(); c.translate(x, y); if (o.f) c.scale(-1, 1); if (o.q) c.rotate(o.q); if (o.lac) c.transform(1, 0, -o.lac, 1, 0, 0); if (o.mo != null) c.globalAlpha *= o.mo;
  if (this.mini || !this.z) { c.translate(-w / 2, -h); ve(this); } else { const a = this.to_('d' + khoa, w, 4, ve, h); c.drawImage(a.cv, -w / 2 - 4, -h - 4, w + 8, h + 8); }
  c.restore();
};

/* ================= HOẠ TIẾT ================= */
const BAU = {
  ngay: [['#a6d2f5', '#d2e8fa', '#fbf4e4'], ['#0a1727', '#12293b', '#265059']],
  cao: [['#6aa9e6', '#a6d0f4', '#e2f1fd'], ['#070f1e', '#0f2137', '#1f4058']],
  chieu: [['#a3c4ee', '#f3d9c8', '#ffe8c4'], ['#120f2c', '#2b2349', '#5d3f55']],
  bien: [['#9fd0f3', '#cfe8f8', '#fdf3dd'], ['#091526', '#10273c', '#285059']],
  tuyet: [['#b9d6f1', '#dbe9f7', '#f8fafd'], ['#0b1829', '#172d42', '#36536a']],
  hoa: [['#dfae88', '#ecc7a3', '#f8e2c6'], ['#2a1511', '#492a1d', '#7a4830']],
  moc: [['#e9cfae', '#f2dfc2', '#f0d2a8'], ['#2c1d17', '#50372a', '#7d583c']]
};
T.troi = (k, y, loai = 'ngay') => { doc(k, -LE, -LE, k.w + 2 * LE, y + LE + 4, BAU[loai][k.toi ? 1 : 0]); if (k.toi && loai !== 'moc') T.sao(k, y * .8, 1); };
T.sao = (k, y, hat = 1, day = 1) => { const r = ngau(hat + 40), n = Math.round(k.w * y / 5200 * day); for (let i = 0; i < n; i++) { k.c.globalAlpha = r(.25, .9); k.pt(r(0, k.w), r(-4, y), r(.5, 1.5), { to: r() < .2 ? '#ffe9b8' : '#e9f2ff', w: 0, mo: k.c.globalAlpha }); } k.c.globalAlpha = 1; };
T.mat = (k, x, y, r) => {
  if (!k.toi) { k.quang(x, y, r * 4.6, 'rgba(255,226,140,.85)', .7); k.pt(x, y, r, { to: '#ffe08c', w: 0 }); k.pt(x, y, r * .8, { to: '#ffeaae', w: 0 }); return; }
  k.quang(x, y, r * 4.4, 'rgba(238,232,196,.34)', .8); k.pt(x, y, r, { to: '#f3ecca', w: 0 }); for (const [a, b, q] of [[-.3, -.25, .2], [.3, .1, .26], [-.1, .45, .15], [.35, -.45, .12]]) k.pt(x + a * r, y + b * r, q * r, { to: '#ddd3a8', w: 0 });
};
const MAY = [[-34, -9, 15], [-13, -20, 21], [15, -17, 20], [37, -8, 13]];
T.may = (k, x, y, s, mo = 1) => {
  const c = k.c, ve = (dx, dy, m, q) => { c.beginPath(); for (const [a, b, r] of MAY) { c.moveTo(x + (a + r) * s + dx, y + b * s + dy); c.arc(x + a * s + dx, y + b * s + dy, r * s * q, 0, HAIPI); } c.rect(x - 34 * s + dx, y - 9 * s + dy, 71 * s, 14 * s * q); c.fillStyle = m; c.fill(); };
  c.globalAlpha = mo * (k.toi ? .5 : 1); ve(0, 3 * s, k.sm('#d9e8f7', '#22394b'), 1); c.globalAlpha = mo * (k.toi ? .62 : 1); ve(0, 0, k.sm('#ffffff', '#38566a'), .97); c.globalAlpha = 1;
};
/* mây trôi chậm; mỗi đám một tốc độ */
T.mayTroi = (k, o, n = 4, y0 = .1, y1 = .42, s0 = 1) => { const W = k.w + 240; for (let i = 0; i < n; i++) { const r = ngau(o.hat * 31 + i * 17 + 3), s = r(.5, 1.05) * s0 * k.u, x = ((r(0, W) + k.tg * r(3, 8) - (o.troi || 0) * .025) % W + W) % W - 120; T.may(k, x, k.h * .02 + o.y * r(y0, y1) + 20 * s, s, r(.75, 1)); } };
/* núi đá vôi: nhiều chóp tròn vách dựng */
T.nui = (k, y, H, m, hat, n, sang) => {
  const c = k.c, r = ngau(hat), W = k.w, D = []; for (let i = 0; i < n; i++) D.push([(i + .5 + r(-.4, .4)) * W / n, W / n * r(.42, .95), H * r(.38, 1), r(1.7, 3.2)]);
  const cao = x => { let h = 0; for (const [a, b, q, e] of D) for (const l of k.vong ? [-W, 0, W] : [0]) { const u = Math.abs((x - a - l) / b); if (u < 1) h = Math.max(h, q * (1 - u ** e) ** .62); } return h + 2.4 * Math.sin(x / W * HAIPI * 23) + 1.4 * Math.sin(x / W * HAIPI * 61) + 5; };
  const p = new Path2D(); p.moveTo(-LE, y + 4); for (let x = -LE; x <= W + LE; x += 5) p.lineTo(x, y - cao(x)); p.lineTo(W + LE, y + 4); p.closePath(); c.fillStyle = m; c.fill(p);
  if (sang) { c.save(); c.clip(p); c.fillStyle = sang; c.globalAlpha = .55; for (const [a, b, q] of D) for (const l of k.vong ? [-W, 0, W] : [0]) { c.beginPath(); c.ellipse(a + l - b * .42, y - q * .42, b * .36, q * .62, .12, 0, HAIPI); c.fill(); } c.restore(); }
};
T.doi = (k, y, H, m, hat, a = 1, b = 3) => { const c = k.c, r = ngau(hat), p1 = r(0, 6.3), p2 = r(0, 6.3); c.beginPath(); c.moveTo(-LE, y + 4); for (let x = -LE; x <= k.w + LE; x += 8) c.lineTo(x, y - H * (.52 + .3 * Math.sin(x / k.w * HAIPI * a + p1) + .18 * Math.sin(x / k.w * HAIPI * b + p2))); c.lineTo(k.w + LE, y + 4); c.closePath(); c.fillStyle = m; c.fill(); };
/* ruộng lúa nhìn xa: dải xanh vàng, bờ ruộng chụm về đường chân trời */
T.ruong = (k, y0, y1, hat = 1) => {
  const c = k.c, H = y1 - y0, mau = k.toi ? ['#264e49', '#2a5a48', '#2e6349', '#336b4c'] : ['#dbe9b2', '#c6e09b', '#b0d587', '#9dcb7b']; let y = y0;
  mau.forEach((m, i) => { const h = H * [.12, .2, .3, .38][i]; cn(k, -LE, y, k.w + 2 * LE, h + 1.5, m); if (i) k.pd(-LE, y, k.w + LE, y, { c: k.sm('#eef5cf', '#3f7a5c'), w: 1 + i * .3, mo: .8 }); y += h; });
  const r = ngau(hat + 5), n = Math.round(k.w / 88); c.save(); c.beginPath(); c.rect(-LE, y0, k.w + 2 * LE, H); c.clip();
  for (let i = -2; i <= n + 2; i++) { const x = (i + r(-.2, .2)) * k.w / n; k.pd(k.vong ? x : k.w / 2 + (x - k.w / 2) * .35, y0, x, y1, { c: k.sm('#eef5cf', '#3f7a5c'), w: 1.2, mo: k.vong ? .35 : .55 }); }
  c.strokeStyle = k.sm('#86bb69', '#3b7a55'); c.globalAlpha = .5; c.lineWidth = 1; c.beginPath(); for (let i = 0; i < k.w / 7; i++) { const x = r(0, k.w), q = r(.3, 1), yy = y0 + H * q; c.moveTo(x, yy); c.lineTo(x + 1, yy - 2 - 3 * q); } c.stroke(); c.restore();
};
T.tre = (k, x, y, H, hat, m) => {
  const c = k.c, r = ngau(hat), z = H / 100, xanh = m || k.sm('#86b877', '#2d6150'), dam = k.sm('#6ea566', '#244f45');
  for (let i = 0; i < 9; i++) { const g = (i - 4) / 4, cao = r(74, 104) * z, dx = g * r(16, 30) * z, x0 = x + g * 9 * z; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo(x0 + dx * .15, y - cao * .7, x0 + dx, y - cao); c.strokeStyle = i % 2 ? xanh : dam; c.lineWidth = Math.max(1, 1.9 * z); c.stroke();
    c.fillStyle = i % 3 ? xanh : dam; for (let j = 0; j < 7; j++) { const t = .42 + j * .095, px = x0 + dx * t * t, py = y - cao * t; c.beginPath(); c.ellipse(px + r(-9, 9) * z, py + r(-3, 3) * z, r(7, 13) * z, r(2.6, 4.6) * z, r(-.7, .7), 0, HAIPI); c.fill(); } }
};
T.dua = (k, x, y, H, hat = 1, nghieng = 1) => {
  const c = k.c, z = H / 100, tx = x + 16 * z * nghieng, ty = y - 84 * z; c.beginPath(); c.moveTo(x - 2.600 * z, y); c.quadraticCurveTo(x - 1 * z + 2 * z * nghieng, y - 50 * z, tx - 1.5 * z, ty); c.lineTo(tx + 1.5 * z, ty); c.quadraticCurveTo(x + 3 * z + 2 * z * nghieng, y - 46 * z, x + 3 * z, y); c.closePath(); c.fillStyle = k.sm('#bf9c72', '#5b4a3b'); c.fill();
  const la = [[-40, 4], [-33, -14], [-16, -25], [8, -27], [27, -18], [40, 0], [30, 16], [-28, 17]]; la.forEach(([a, b], i) => { const X = tx + a * z, Y = ty + (b + 10) * z; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + a * .5 * z, ty + (b - 13) * z, X, Y); c.quadraticCurveTo(tx + a * .52 * z, ty + (b - 3) * z, tx, ty + 3 * z); c.closePath(); c.fillStyle = i % 2 ? k.sm('#79b56a', '#2d6b4c') : k.sm('#5f9f5a', '#235743'); c.fill(); });
  for (const [a, b] of [[-3, 4], [3, 4], [0, 6]]) k.pt(tx + a * z, ty + b * z, 2.600 * z, { to: k.sm('#a9793f', '#6b5230'), w: 0 });
};
/* cây tán tròn không viền, đứng ở xa; hoa: phượng đỏ */
T.cay = (k, x, y, H, hat = 1, o = {}) => {
  const c = k.c, z = H / 100, r = ngau(hat); c.fillStyle = k.sm('#a88259', '#54442f'); c.beginPath(); c.moveTo(x - 4 * z, y); c.quadraticCurveTo(x - 1.5 * z, y - 30 * z, x - 9 * z, y - 56 * z); c.lineTo(x - 4 * z, y - 58 * z); c.lineTo(x, y - 40 * z); c.lineTo(x + 7 * z, y - 58 * z); c.lineTo(x + 11 * z, y - 56 * z); c.quadraticCurveTo(x + 2 * z, y - 26 * z, x + 4.5 * z, y); c.closePath(); c.fill();
  const D = o.hoa ? [[-34, -58, 15], [-20, -70, 18], [0, -76, 20], [21, -70, 18], [35, -58, 14], [0, -60, 18], [-16, -58, 14], [18, -58, 14]] : [[0, -76, 24], [-21, -60, 19], [21, -61, 19], [-10, -52, 15], [11, -52, 15]];
  const ve = (dx, dy, q, m) => { c.beginPath(); for (const [a, b, R] of D) { c.moveTo(x + (a + dx + R * q) * z, y + (b + dy) * z); c.arc(x + (a + dx) * z, y + (b + dy) * z, R * q * z, 0, HAIPI); } c.fillStyle = m; c.fill(); };
  ve(0, 0, 1, o.m || k.sm('#79b46e', '#285a45')); ve(-3, -5, .74, o.m2 || k.sm('#94c985', '#33704f'));
  if (o.hoa) for (let i = 0; i < 34; i++) { const [a, b, R] = D[i % D.length], g = r(0, HAIPI), q = Math.sqrt(r()) * R; k.pt(x + (a + Math.cos(g) * q) * z, y + (b + Math.sin(g) * q * .8 - 3) * z, r(2.2, 4.200) * z, { to: r() < .5 ? k.sm('#e6492f', '#b8402f') : k.sm('#f2714c', '#d15a40'), w: 0 }); }
};
T.bui = (k, x, y, s, m, m2) => { const c = k.c; for (const [dx, q, mm] of [[0, 1, m || k.sm('#83bd74', '#2b6048')], [-2, .68, m2 || k.sm('#9ed08c', '#377453')]]) { c.beginPath(); for (const [a, b, r] of [[-13, -6, 9], [0, -11, 12], [13, -6, 9]]) { c.moveTo(x + (a + dx + r * q) * s, y + b * s); c.arc(x + (a + dx) * s, y + b * s, r * q * s, 0, HAIPI); } c.rect(x - 20 * s, y - 5 * s, q === 1 ? 40 * s : 0, 5 * s); c.fillStyle = mm; c.fill(); } };
T.thong = (k, x, y, H, tuyet) => { const c = k.c, z = H / 100; cn(k, x - 3 * z, y - 16 * z, 6 * z, 16 * z, k.sm('#9a7653', '#4d3f30')); for (let i = 0; i < 4; i++) { const b = y - (12 + i * 21) * z, w = (30 - i * 6) * z; c.beginPath(); c.moveTo(x - w, b); c.quadraticCurveTo(x, b + 5 * z, x + w, b); c.lineTo(x, b - 34 * z); c.closePath(); c.fillStyle = i % 2 ? k.sm('#6aa388', '#245447') : k.sm('#5a957b', '#1f4a40'); c.fill(); if (tuyet) { c.beginPath(); c.moveTo(x - w * .55, b - 15 * z); c.quadraticCurveTo(x - w * .2, b - 10 * z, x, b - 16 * z); c.quadraticCurveTo(x + w * .3, b - 9 * z, x + w * .55, b - 15 * z); c.lineTo(x, b - 34 * z); c.closePath(); c.fillStyle = k.sm('#ffffff', '#b9ccd8'); c.fill(); } } };
/* nhà ngói ba gian ở quê */
T.nhaQue = (k, x, y, s, hat = 1) => {
  const m = k.sm('#f8ecd4', '#5a5445'); cn(k, x - 34 * s, y - 24 * s, 68 * s, 24 * s, m); cn(k, x - 34 * s, y - 24 * s, 68 * s, 5 * s, 'rgba(60,40,50,.13)');
  hinh(k, 'M-42-22L-31-42H31L42-22Z', x, y, s, k.sm('#d9745a', '#7c4236')); hinh(k, 'M-31-42H31L33-39H-33ZM-35-32H35L37-29H-37Z', x, y, s, k.sm('#c4614a', '#6b382e'));
  for (const a of [-23, 0, 23]) { const cua = a === 0; cn(k, x + (a - (cua ? 6 : 5)) * s, y - (cua ? 18 : 17) * s, (cua ? 12 : 10) * s, (cua ? 18 : 9) * s, k.toi ? '#ffd27a' : cua ? '#8a6248' : '#9cc3dc'); if (!cua) cn(k, x + a * s - .5 * s, y - 17 * s, 1.2 * s, 9 * s, m); }
  if (k.toi) k.quang(x, y - 9 * s, 34 * s, 'rgba(255,205,110,.5)', .5);
};
/* đường nhựa: y0 mép xa, y1 mép gần, vạch đứt trôi theo đường */
T.nhua = (k, y0, y1, o = {}) => {
  const H = y1 - y0; doc(k, -LE, y0, k.w + 2 * LE, H, k.toi ? ['#33414b', '#2a363f'] : ['#b9bccb', '#a6a9bb']); cn(k, -LE, y0, k.w + 2 * LE, 2, k.sm('#8f92a6', '#4b5c67')); cn(k, -LE, y1 - 2, k.w + 2 * LE, 2.500, k.sm('#8f92a6', '#1d272e'));
  const r = ngau(61); for (let i = 0; i < k.w * H / 900; i++) cn(k, r(0, k.w), r(y0 + 3, y1 - 3), r(1, 2.500), 1, k.sm('rgba(70,70,100,.16)', 'rgba(255,255,255,.06)'));
  if (o.vach !== false) { const yv = o.yv ?? y0 + H * .62, b = o.buoc || 76, n = Math.round(k.w / b); for (let i = k.vong ? 0 : -1; i <= n; i++) cn(k, i * k.w / n, yv, k.w / n * .52, Math.max(2.500, H * .07), k.sm('#ffffff', '#c9d6d4')); }
};
T.co_ = (k, y, o = {}) => {
  const c = k.c, H = k.h - y + LE; doc(k, -LE, y, k.w + 2 * LE, H, o.mau || (k.toi ? ['#2f6d4c', '#285f45', '#1f4d3a'] : ['#a4d58f', '#94cb82', '#83bf76'])); cn(k, -LE, y, k.w + 2 * LE, 2.500, k.sm('#6daa62', '#4a946a'));
  const r = ngau((o.hat || 1) + 71); c.lineWidth = 1.2; c.strokeStyle = k.sm('#6fae64', '#3f8a5f'); c.beginPath(); for (let i = 0; i < k.w * H / 1500; i++) { const x = r(0, k.w), Y = r(y + 10, k.h); for (const d of [-3, 0, 3]) { c.moveTo(x + d * .5, Y); c.lineTo(x + d, Y - r(3, 6)); } } c.stroke();
  if (o.hoa !== false) for (let i = 0; i < k.w / 60; i++) { const x = r(0, k.w), Y = r(y + 12, k.h - 3), m = r() < .5 ? k.sm('#ffffff', '#cfdccb') : k.sm('#ffd34d', '#c9a748'); for (let j = 0; j < 5; j++) { const g = j * HAIPI / 5; k.pt(x + Math.cos(g) * 1.900, Y + Math.sin(g) * 1.500, 1.3, { to: m, w: 0 }); } k.pt(x, Y, 1, { to: k.sm('#f0962e', '#8a6a2c'), w: 0 }); }
};
/* cỏ mọc sát mép đất, đung đưa theo gió */
T.coDong = (k, o, day = 13, cao = 8) => { const c = k.c, W = Math.max(k.w + 40, 760), tr = o.troi || 0, n = Math.floor((o.troi == null ? k.w : W) / day), r = ngau(o.hat + 9), L = o.troi == null ? k.w : W; c.strokeStyle = k.sm('#63a45c', '#4c9a6e'); c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i < n; i++) { const a = r(), h = r(.45, 1) * cao; let x = (i + a) * L / n; x = ((x - tr) % L + L) % L; if (x > k.w + 6) continue; const g = Math.sin(k.tg * 1.7 + x * .021) * 1.8; for (const d of [-2.500, 0, 2.500]) { c.moveTo(x + d * .5, o.y + 1); c.quadraticCurveTo(x + d * .6, o.y - h * .6, x + d + g * h / 8, o.y - h * (d ? .75 : 1)); } } c.stroke(); };
/* đàn cò bay ngang trời */
T.co = (k, o, yy = .3, n = 5, v = 13) => { const W = k.w + 420, c = k.c, x0 = ((k.tg * v + o.hat * 173 - (o.troi || 0) * .04) % W + W) % W - 210; c.strokeStyle = k.sm('#ffffff', '#cfdfe4'); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const hg = Math.ceil(i / 2), x = x0 - hg * 19, y = o.y * yy + (i % 2 ? 1 : -1) * hg * 8 + Math.sin(k.tg * .8 + i) * 2, q = Math.sin(k.tg * 5.2 + i * .9) * 5; c.lineWidth = 2.400; c.beginPath(); c.moveTo(x - 8, y - q); c.quadraticCurveTo(x - 3, y - 2 - q * .4, x, y); c.quadraticCurveTo(x + 3, y - 2 - q * .4, x + 8, y - q); c.stroke(); c.lineWidth = 1.600; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 5, y + 1.5); c.stroke(); } };
/* cánh diều */
T.dieu = (k, x, y, s = 1, neo) => { const c = k.c, g = Math.sin(k.tg * 1.3) * .16, X = x + Math.sin(k.tg * .7) * 9, Y = y + Math.sin(k.tg * 1.1) * 5; if (neo) { c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo((X + neo[0]) / 2 + 14, (Y + neo[1]) / 2 + 34, neo[0], neo[1]); c.strokeStyle = k.sm('rgba(80,80,110,.45)', 'rgba(220,235,235,.35)'); c.lineWidth = 1; c.stroke(); } c.save(); c.translate(X, Y); c.rotate(.35 + g); hinh(k, 'M0-17L12 0L0 21L-12 0Z', 0, 0, s, k.sm('#ef6b4a', '#c95a40')); hinh(k, 'M0-17L12 0H-12Z', 0, 0, s, k.sm('#ffc94d', '#cfa040')); c.beginPath(); c.moveTo(0, 21 * s); for (let i = 1; i <= 7; i++) c.lineTo(Math.sin(k.tg * 4 + i * .9) * 5 * s, (21 + i * 6) * s); c.strokeStyle = k.sm('#ef6b4a', '#c95a40'); c.lineWidth = 2 * s; c.stroke(); c.restore(); };
/* cờ đỏ sao vàng bay trên cột */
T.co_vn = (k, x, y, H, s = 1) => { const c = k.c, W = 42 * s, h = 27 * s, n = 10, p = i => Math.sin(k.tg * 4.5 - i * .75) * 2.600 * s * (i / n); k.pd(x, y, x, y - H, { c: k.sm('#a9a4bb', '#8ea2a0'), w: 2.600 * s }); k.pt(x, y - H, 2.200 * s, { to: '#ffd23f', w: 0 }); c.beginPath(); c.moveTo(x, y - H + 3); for (let i = 1; i <= n; i++) c.lineTo(x + W * i / n, y - H + 3 + p(i)); for (let i = n; i >= 0; i--) c.lineTo(x + W * i / n, y - H + 3 + h + p(i)); c.closePath(); c.fillStyle = k.sm('#da251d', '#c42a24'); c.fill(); const cx = x + W * .5, cy = y - H + 3 + h / 2 + p(5); c.beginPath(); for (let i = 0; i < 10; i++) { const g = -Math.PI / 2 + i * Math.PI / 5, R = (i % 2 ? 3.500 : 8.600) * s; c.lineTo(cx + Math.cos(g) * R, cy + Math.sin(g) * R); } c.closePath(); c.fillStyle = '#ffe04a'; c.fill(); };

/* ---------- nhà phố ---------- */
const MAT = [['#fbe2b4', '#55492f'], ['#cfe6d9', '#2f4c45'], ['#f6cfc1', '#573c38'], ['#d3ddf5', '#354162'], ['#efdff3', '#483a53'], ['#fdf2da', '#514a3a'], ['#c9e4ee', '#2c4a58']];
const BIEN = [['PHỞ', '#d9412f'], ['CƠM', '#1f8a57'], ['CÀ PHÊ', '#7a4a2c'], ['SÁCH', '#2f62c4'], ['BÁNH MÌ', '#d98a1c'], ['TRÀ SỮA', '#b0488c'], ['THUỐC', '#1b8f8f'], ['XE ĐẠP', '#4d57b8']];
T.nhaOng = (k, x, y, w, tang, hat, u = 1) => {
  const c = k.c, r = ngau(hat), T1 = 31 * u, H = T1 * tang + 5 * u, m = k.sm(...MAT[Math.floor(r(0, MAT.length))]), sang = () => k.toi ? r() < .62 ? '#ffd681' : '#223640' : '#a9d0ea', vien = 'rgba(60,45,80,.16)';
  cn(k, x, y - H, w, H, m); cn(k, x, y - H, 3 * u, H, 'rgba(255,255,255,.22)'); cn(k, x + w - 3 * u, y - H, 3 * u, H, vien); cn(k, x - 1.5 * u, y - H - 4 * u, w + 3 * u, 5 * u, k.sm('#ffffff', '#6f7f7a'));
  const mai = r(); if (mai < .33) hinh(k, `M${-w / 2 - 3 * u} 0L0 ${-15 * u}L${w / 2 + 3 * u} 0Z`, x + w / 2, y - H - 3 * u, 1, k.sm('#d9745a', '#74402f')); else if (mai < .66) { cn(k, x + w * .56, y - H - 17 * u, 13 * u, 11 * u, k.sm('#b9c6d6', '#5b6c76')); cn(k, x + w * .56 + 2 * u, y - H - 6 * u, 2 * u, 4 * u, '#8894a6'); cn(k, x + w * .56 + 9 * u, y - H - 6 * u, 2 * u, 4 * u, '#8894a6'); } else for (let i = 0; i < 3; i++) T.bui(k, x + w * (.25 + i * .24), y - H - 4 * u, .3 * u);
  for (let t = 1; t < tang; t++) {
    const Y = y - T1 * t - 5 * u; cn(k, x, Y + 1 * u, w, 2 * u, vien); const kieu = r();
    if (kieu < .5) { for (const a of [.27, .73]) { cn(k, x + w * a - 6.500 * u, Y - 22 * u, 13 * u, 16 * u, k.sm('#ffffff', '#7b8c88')); cn(k, x + w * a - 5 * u, Y - 20.500 * u, 10 * u, 13 * u, sang()); cn(k, x + w * a - .6 * u, Y - 20.500 * u, 1.200 * u, 13 * u, k.sm('#ffffff', '#7b8c88')); } }
    else { cn(k, x + w * .5 - 9 * u, Y - 24 * u, 18 * u, 24 * u, k.sm('#ffffff', '#7b8c88')); cn(k, x + w * .5 - 7.500 * u, Y - 22.500 * u, 15 * u, 22 * u, sang()); cn(k, x + 3 * u, Y - 10 * u, w - 6 * u, 1.600 * u, k.sm('#7d7793', '#a3b3ae')); c.strokeStyle = k.sm('#7d7793', '#a3b3ae'); c.lineWidth = 1 * u; c.beginPath(); for (let i = 0; i <= 8; i++) { c.moveTo(x + 4 * u + i * (w - 8 * u) / 8, Y - 10 * u); c.lineTo(x + 4 * u + i * (w - 8 * u) / 8, Y); } c.stroke(); if (r() < .6) T.bui(k, x + w * r(.2, .8), Y - 9 * u, .24 * u); }
  }
  /* tầng trệt: cửa hàng, mái hiên sọc, biển hiệu */
  cn(k, x + 4 * u, y - 21 * u, w - 8 * u, 21 * u, k.toi ? '#ffcf78' : '#7e8ea6'); cn(k, x + 4 * u, y - 21 * u, (w - 8 * u) * .42, 21 * u, k.toi ? '#f2b45c' : '#94a4ba'); const [chu, mb] = BIEN[Math.floor(r(0, BIEN.length))], so = Math.max(4, Math.round(w / (8 * u))), b = (w + 4 * u) / so;
  for (let i = 0; i < so; i++) hinh(k, `M0 0H${b + .4}V${6 * u}Q${b / 2} ${9.500 * u} 0 ${6 * u}Z`, x - 2 * u + i * b, y - 24 * u, 1, i % 2 ? k.sm('#ffffff', '#b8c4bd') : k.sm(mb, mb), { mo: k.toi ? .85 : 1 });
  cn(k, x + 3 * u, y - 34 * u, w - 6 * u, 9.500 * u, mb); c.fillStyle = '#fff'; c.font = `700 ${7.200 * u}px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(chu, x + w / 2, y - 29 * u, w - 8 * u);
};
T.dayPho = (k, y, hat, u) => { const r = ngau(hat); let x = k.vong ? 0 : -r(10, 40), i = 0; const W = k.w, ds = []; while (x < W + (k.vong ? 0 : 30)) { const w = r(44, 66) * u; ds.push([x, w, Math.round(r(1.6, 4.200)), hat * 13 + i * 7]); x += w; i++; } const tl = k.vong ? W / x : 1; for (const [a, w, t, h] of ds) T.nhaOng(k, a * tl, y, w * tl + .6, t, h, u); };
/* thành phố ở xa */
T.nhaXa = (k, y, H, hat, m, cua = true) => { const r = ngau(hat), n = Math.round(k.w / 34); for (let i = 0; i < n; i++) { const w = k.w / n * r(.75, 1.2), h = H * r(.25, 1), x = i * k.w / n; cn(k, x, y - h, w, h + 3, m); if (r() < .3) cn(k, x + w * .45, y - h - 9, 2, 9, m); if (cua) for (let a = 5; a < w - 5; a += 8) for (let b = 7; b < h - 5; b += 10) if (r() < (k.toi ? .42 : .5)) cn(k, x + a, y - h + b, 3.200, 4.600, k.toi ? 'rgba(255,214,130,.75)' : 'rgba(255,255,255,.5)'); } };
T.cotDen = (k, x, y, H, f = 1) => { const c = k.c; c.strokeStyle = k.sm('#7f7a95', '#8ea2a0'); c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - H + 8); c.quadraticCurveTo(x, y - H, x + 9 * f, y - H); c.lineTo(x + 20 * f, y - H + 2); c.stroke(); hinh(k, 'M8-2H25L22 4H11Z', x, y - H + 2, 1, k.sm('#6b6783', '#c9d5cf'), { f: f < 0 }); if (k.toi) { k.quang(x + 17 * f, y - H + 8, 46, 'rgba(255,220,140,.75)', .6); const g = c.createLinearGradient(0, y - H, 0, y); g.addColorStop(0, 'rgba(255,224,150,.30)'); g.addColorStop(1, 'rgba(255,224,150,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x + 10 * f, y - H + 6); c.lineTo(x + 23 * f, y - H + 6); c.lineTo(x + 52 * f, y); c.lineTo(x - 20 * f, y); c.closePath(); c.fill(); } };
T.cotDien = (k, y, H, n, m) => { const c = k.c, d = k.w / n, X = i => (i + .5) * d, cao = [0, 5, 10]; c.strokeStyle = m; c.lineWidth = 1; c.beginPath(); for (let i = -1; i <= n; i++) for (const a of cao) { c.moveTo(X(i), y - H + 6 + a); c.quadraticCurveTo(X(i) + d / 2, y - H + 6 + a + 15, X(i) + d, y - H + 6 + a); } c.globalAlpha = .7; c.stroke(); c.globalAlpha = 1; for (let i = -1; i <= n; i++) { cn(k, X(i) - 2, y - H, 4, H, m); cn(k, X(i) - 11, y - H + 5, 22, 3, m); } };

/* ================= CẢNH ================= */
/* đồng lúa, núi đá vôi, luỹ tre */
CANH.dong = {
  lop: [
    [0, (k, o) => { T.troi(k, o.y); T.mat(k, k.w * (o.xmt ?? .8), o.y * .2 + 6, 17 * k.u); }],
    [.05, (k, o) => { T.nui(k, o.y - o.y * .06, o.y * .42, k.sm('#c5d6ea', '#1d3a4c'), o.hat + 3, Math.max(4, Math.round(k.w / 130)), k.sm('#d6e3f2', '#244759')); }],
    [.1, (k, o) => { T.nui(k, o.y - o.y * .055, o.y * .27, k.sm('#a9cbc6', '#1c4448'), o.hat + 8, Math.max(4, Math.round(k.w / 105)), k.sm('#bcd9d0', '#235255')); }],
    [.2, (k, o) => { const y0 = o.y - Math.max(16, o.y * .085); T.ruong(k, y0, o.y + 2, o.hat); }],
    [.45, (k, o) => { const u = k.u, y = o.y - o.y * .035; rai(k, Math.max(2, Math.round(k.w / 210)), o.hat + 20, (x, r, i) => { if (o.nha !== false && i % 2 === 0) { T.dua(k, x + 40 * u, y, r(48, 62) * u, 1, 1); T.nhaQue(k, x, y, r(.62, .8) * u); T.cay(k, x - 36 * u, y + 1, r(30, 40) * u, i + 3); } else T.tre(k, x, y + 1, r(46, 66) * u, o.hat + i * 5); }); rai(k, Math.round(k.w / 90), o.hat + 50, (x, r) => T.bui(k, x, y + 3, r(.45, .8) * u)); }],
    [1, (k, o) => T.co_(k, o.y, { hat: o.hat })]
  ],
  dong(k, o) { T.mayTroi(k, o, 4); T.co(k, o, .26); if (o.dieu !== false && !k.nho) T.dieu(k, k.w * .56, o.y * .3, .85 * k.u, [k.w * .48, o.y - 10]); T.coDong(k, o); }
};
/* sân trường: dãy lớp học, cột cờ, phượng nở */
CANH.truong = {
  lop: [
    [0, (k, o) => { T.troi(k, o.y); T.mat(k, k.w * (o.xmt ?? .86), o.y * .18 + 6, 16 * k.u); T.nhaXa(k, o.y - 6, o.y * .22, o.hat + 4, k.sm('#d5e3f2', '#1b3344')); T.doi(k, o.y - 4, o.y * .1, k.sm('#bcdcb4', '#214c40'), 5, 2, 5); }],
    [.5, (k, o) => {
      const u = k.u, H = kep(o.y * .4, 50, 132) , W = Math.min(k.w * .62, 430 * u), x = k.w * (o.xt ?? .52) - W / 2, y = o.y - 5, n = Math.max(4, Math.round(W / (52 * u))), b = W / n, tang = H > 84 ? 3 : 2, h = H / tang;
      cn(k, x, y - H, W, H, k.sm('#fbe6ae', '#5c5236')); hinh(k, `M-8 0L10-16H${W - 10}L${W + 8} 0Z`, x, y - H, 1, k.sm('#d9745a', '#74402f'));
      for (let t = 0; t < tang; t++) { const Y = y - t * h; cn(k, x, Y - h, W, 3, k.sm('#ffffff', '#7e8b86')); for (let i = 0; i < n; i++) { const X = x + i * b, cua = i % 3 === 1; cn(k, X + b * .2, Y - h * (cua ? .74 : .72), b * .6, h * (cua ? .74 : .44), k.toi ? (i * 5 + t * 3) % 4 ? '#ffd681' : '#2a3a40' : cua ? '#7fa58d' : '#a9d0ea'); cn(k, X + b * .485, Y - h * .72, b * .03, h * .44, k.sm('#ffffff', '#7e8b86')); } cn(k, x, Y - h * .24, W, 2, k.sm('#c4a35c', '#8a7c55')); for (let i = 0; i <= n; i++) cn(k, x + i * b - 2, Y - h, 4, h, k.sm('#fff4d6', '#6f6648')); }
      const g = x + W / 2; hinh(k, `M${-b * .8} 0L0-20L${b * .8} 0Z`, g, y - H - 2, 1, k.sm('#fbe6ae', '#5c5236')); k.pt(g, y - H - 8, 5, { to: k.sm('#ffffff', '#ffd681'), w: 0 });
      rai(k, Math.max(2, Math.round(k.w / 240)), o.hat + 30, (X, r, i) => T.cay(k, X, o.y, r(74, 96) * u, i + o.hat, { hoa: i % 2 === 0 })); rai(k, Math.round(k.w / 70), o.hat + 60, (X, r) => T.bui(k, X, o.y + 1, r(.4, .62) * u));
    }],
    [1, (k, o) => { if (o.nen === 'gach') { doc(k, -LE, o.y, k.w + 2 * LE, k.h - o.y + LE, k.toi ? ['#4b4a42', '#3b3c37'] : ['#ecdfca', '#dccbb0']); const c = k.c; c.strokeStyle = k.sm('rgba(140,110,80,.32)', 'rgba(255,255,255,.1)'); c.lineWidth = 1; c.beginPath(); for (let i = 1, Y = o.y; Y < k.h + 6; i++) { Y += 5 + i * 3; c.moveTo(-LE, Y); c.lineTo(k.w + LE, Y); } for (let i = -20; i < 40; i++) { const X = k.w / 2 + (i - 10) * 30; c.moveTo(X, o.y); c.lineTo(k.w / 2 + (X - k.w / 2) * 1.9, k.h + LE); } c.stroke(); cn(k, -LE, o.y, k.w + 2 * LE, 2.500, k.sm('#b99f78', '#7c776a')); } else T.co_(k, o.y, { hat: o.hat }); }]
  ],
  dong(k, o) { T.mayTroi(k, o, 4, .05, .32); T.co_vn(k, k.w * (o.xc ?? .14), o.y, Math.min(o.y * .56, 150 * k.u), kep(k.u, .7, 1)); if (o.nen !== 'gach') T.coDong(k, o); }
};
/* phố nhà ống, vỉa hè, lòng đường */
CANH.pho = {
  lop: [
    [0, (k, o) => { T.troi(k, o.y); T.mat(k, k.w * (o.xmt ?? .84), o.y * .16 + 6, 15 * k.u); }],
    [.08, (k, o) => T.nhaXa(k, o.y - 14, o.y * .5, o.hat + 2, k.sm('#cadbee', '#172e3f'))],
    [.42, (k, o) => { const y = o.y - 17 * k.u; T.dayPho(k, y, o.hat, k.u * (o.co_ || .92)); }],
    [.62, (k, o) => { const u = k.u, y = o.y - 13 * u; cn(k, -LE, y - 5 * u, k.w + 2 * LE, 9 * u, k.sm('#e6e1ea', '#48555c')); T.cotDien(k, y, 118 * u, Math.max(2, Math.round(k.w / 300)), k.sm('#9c96ad', '#6b7c7f')); rai(k, Math.max(2, Math.round(k.w / 190)), o.hat + 11, (x, r, i) => { T.cay(k, x, y + 1, r(58, 78) * u, i + 9, { hoa: (i + o.hat) % 3 === 0 }); cn(k, x - 9 * u, y - 1, 18 * u, 4 * u, k.sm('#cbb9a2', '#5f564a')); }); rai(k, Math.max(1, Math.round(k.w / 330)), o.hat + 5, x => T.cotDen(k, x + 60, y + 2, 96 * u)); }],
    [1, (k, o) => { const u = k.u, y0 = o.y - 11 * u; cn(k, -LE, y0 - 4 * u, k.w + 2 * LE, 5 * u, k.sm('#f4f1f6', '#5c6a70')); const n = Math.round(k.w / 30); for (let i = 0; i < n; i++) cn(k, i * k.w / n, y0 - 4 * u, 1, 5 * u, k.sm('#c9c3d4', '#3c484e')); const gan = Math.min(k.h + LE, o.y + Math.max(34, (k.h - o.y) * (o.day ?? 1))); T.nhua(k, y0, gan, { yv: o.yv ?? o.y + (gan - o.y) * .42 }); if (gan < k.h) T.co_(k, gan, { hoa: false }); }]
  ],
  dong(k, o) { T.mayTroi(k, o, 3, .02, .2, .85); }
};
/* đường ngoài thành phố: đồi, rừng cây, lan can */
CANH.lo = {
  lop: [
    [0, (k, o) => { T.troi(k, o.y); T.mat(k, k.w * (o.xmt ?? .82), o.y * .2 + 4, 16 * k.u); }],
    [.05, (k, o) => T.nui(k, o.y - 18 * k.u, o.y * .4, k.sm('#c3d5ea', '#1c394b'), o.hat + 3, Math.max(4, Math.round(k.w / 140)), k.sm('#d5e2f2', '#234658'))],
    [.12, (k, o) => { T.doi(k, o.y - 14 * k.u, o.y * .25, k.sm('#b9dcb0', '#1f4a41'), o.hat + 5, 1, 3); T.doi(k, o.y - 12 * k.u, o.y * .14, k.sm('#a4d099', '#265745'), o.hat + 6, 2, 5); }],
    [.4, (k, o) => { const u = k.u, y = o.y - 11 * u; cn(k, -LE, y - 5 * u, k.w + 2 * LE, 8 * u, k.sm('#98ca86', '#2c6349')); rai(k, Math.max(3, Math.round(k.w / 130)), o.hat + 11, (x, r, i) => i % 3 === 2 ? T.nhaQue(k, x, y, r(.6, .8) * u) : i % 3 ? T.cay(k, x, y, r(44, 70) * u, i + 9) : T.tre(k, x, y, r(48, 66) * u, i + 4)); rai(k, Math.round(k.w / 60), o.hat + 31, (x, r) => T.bui(k, x, y + 2, r(.4, .8) * u)); }],
    [1, (k, o) => { const u = k.u, y0 = o.y - 9 * u, gan = Math.min(k.h + LE, o.y + Math.max(30, (k.h - o.y) * (o.day ?? 1))); if (o.lancan !== false) { const n = Math.round(k.w / 52); for (let i = 0; i < n; i++) cn(k, (i + .5) * k.w / n - 1.500, y0 - 14 * u, 3, 15 * u, k.sm('#9aa0b4', '#61727a')); cn(k, -LE, y0 - 15 * u, k.w + 2 * LE, 6 * u, k.sm('#dfe4ee', '#7f9199')); cn(k, -LE, y0 - 12.500 * u, k.w + 2 * LE, 1.500, k.sm('#a8afc2', '#526269')); } T.nhua(k, y0, gan, { yv: o.yv ?? o.y + (gan - o.y) * .42, vach: o.vach }); if (gan < k.h) T.co_(k, gan, { hoa: false }); }]
  ],
  dong(k, o) { T.mayTroi(k, o, 4, .04, .34); T.co(k, o, .22, 5, 11); }
};
/* bầu trời trên cao, chỉ có mây */
CANH.cao = { lop: [[0, (k, o) => { doc(k, -LE, -LE, k.w + 2 * LE, k.h + 2 * LE, BAU.cao[k.toi ? 1 : 0]); if (k.toi) T.sao(k, k.h, 3); T.mat(k, k.w * (o.xmt ?? .82), k.h * .16, 18 * k.u); }]], dong(k, o) { if (o.may !== false) T.mayTroi(k, { ...o, y: k.h }, 5, .04, .9); } };
/* vịnh biển nhiều đảo đá, y là mặt nước */
T.bien = (k, y, y1, o = {}) => { const c = k.c; doc(k, -LE, y, k.w + 2 * LE, y1 - y + LE, k.toi ? ['#2a5b6c', '#1c4759', '#123547'] : ['#a9d9ef', '#7fc0e4', '#5aa6d6']); cn(k, -LE, y, k.w + 2 * LE, 1.500, k.sm('#ffffff', '#6fa3ac')); const r = ngau(83), xs = k.w * (o.xmt ?? .72); for (let i = 0; i < 26; i++) { const q = i / 26, Y = y + 3 + (y1 - y) * q * q * .8; k.pe(xs + r(-1, 1) * (8 + 46 * q), Y, r(5, 17), 1 + q, { to: k.sm('#fff6d6', '#e9e2bb'), w: 0, mo: .5 }); } c.globalAlpha = .4; for (let i = 0; i < k.w * (y1 - y) / 2600; i++) { const Y = r(y + 6, y1), q = (Y - y) / (y1 - y); k.pe(r(0, k.w), Y, r(8, 20) * (.5 + q), .8 + q, { to: k.sm('#ffffff', '#79b3bd'), w: 0, mo: .4 }); } c.globalAlpha = 1; };
T.dao = (k, x, y, w, h, hat, m, s) => { const c = k.c, r = ngau(hat), n = 3, D = []; for (let i = 0; i < n; i++) D.push([x + (i - 1) * w * .3 + r(-4, 4), w * r(.26, .4), h * (i === 1 ? 1 : r(.5, .8)), r(1.9, 3)]); const cao = X => { let q = 0; for (const [a, b, H, e] of D) { const u = Math.abs((X - a) / b); if (u < 1) q = Math.max(q, H * (1 - u ** e) ** .6); } return q; }; const p = new Path2D(); p.moveTo(x - w * .7, y); for (let X = x - w * .7; X <= x + w * .7; X += 3) p.lineTo(X, y - cao(X)); p.lineTo(x + w * .7, y); p.closePath(); c.fillStyle = m; c.fill(p); c.save(); c.clip(p); c.globalAlpha = .6; c.fillStyle = s; for (const [a, b, H] of D) { c.beginPath(); c.ellipse(a - b * .4, y - H * .55, b * .36, H * .5, .1, 0, HAIPI); c.fill(); } c.globalAlpha = .5; cn(k, x - w, y - 4, w * 2, 4, k.sm('#8c9a9a', '#2b4a50')); c.restore(); c.save(); c.globalAlpha = .22; c.translate(0, 2 * y); c.scale(1, -1); c.beginPath(); c.rect(x - w, y - h * .5, w * 2, h * .5); c.clip(); c.fillStyle = m; c.fill(p); c.restore(); };
CANH.bien = {
  lop: [
    [0, (k, o) => { T.troi(k, o.y, 'bien'); T.mat(k, k.w * (o.xmt ?? .74), o.y * .34, 17 * k.u); T.bien(k, o.y - 1, o.day ?? k.h, { xmt: o.xmt ?? .74 }); }],
    [.05, (k, o) => rai(k, Math.max(3, Math.round(k.w / 150)), o.hat + 3, (x, r, i) => T.dao(k, x, o.y, r(56, 100) * k.u, o.y * r(.18, .34), i + o.hat, k.sm('#bcd2dc', '#1f4353'), k.sm('#cddfe6', '#275263')))],
    [.1, (k, o) => rai(k, Math.max(2, Math.round(k.w / 260)), o.hat + 9, (x, r, i) => T.dao(k, x, o.y + 1, r(70, 130) * k.u, o.y * r(.24, .46), i + o.hat + 5, k.sm('#8fbca6', '#23524d'), k.sm('#a9cfb4', '#2d6659')))]
  ],
  dong(k, o) { T.mayTroi(k, o, 4, .02, .4); T.co(k, o, .3, 5, 12); if (o.thuyen !== false) T.thuyen(k, ((k.tg * 5 + k.w * .3 - (o.troi || 0) * .1) % (k.w + 160) + k.w + 160) % (k.w + 160) - 80, o.y + 5 + Math.sin(k.tg * 1.4) * 1.2, .8 * k.u); }
};
/* thuyền buồm cánh dơi */
T.thuyen = (k, x, y, s) => k.dan('thuyen', x, y, 76, 74, b => { const n = b.sm; hinh(b, 'M8 58H68L60 72H16Z', 0, 0, 1, b.sm('#8a5a3c', '#5c4030')); hinh(b, 'M8 58H68L66.500 61H9.500Z', 0, 0, 1, b.sm('#b57a50', '#7a583f')); cn(b, 36, 6, 2, 52, b.sm('#6e4a34', '#8a7560')); cn(b, 19, 18, 1.600, 40, b.sm('#6e4a34', '#8a7560')); hinh(b, 'M39 8Q62 22 58 54H39Z', 0, 0, 1, b.sm('#d9714a', '#a3573d')); hinh(b, 'M35 12Q22 28 23 54H35Z', 0, 0, 1, b.sm('#e88a5c', '#b5664a')); b.ps('M39 20Q52 22 57 28M39 32Q52 33 59 38M39 44Q52 44 59 47M35 24L27 30M35 36L24 40M35 46L23 48', 0, 0, 1, { c: 'rgba(90,40,30,.4)', w: 1.200 }); }, { q: Math.sin(k.tg * 1.2) * .03, mo: 1 }) || s;
/* bến cảng: cần cẩu, thùng hàng, hải đăng */
CANH.cang = {
  lop: [
    [0, (k, o) => { T.troi(k, o.y, 'bien'); T.mat(k, k.w * (o.xmt ?? .16), o.y * .3, 16 * k.u); }],
    [.06, (k, o) => { T.nui(k, o.y - 4, o.y * .2, k.sm('#c3d5e6', '#1d3a4b'), o.hat + 3, 7, k.sm('#d3e0ee', '#24465a')); rai(k, Math.max(2, Math.round(k.w / 190)), o.hat + 4, (x, r, i) => { const s = r(.8, 1.200) * k.u, m = k.sm('#9fb4cb', '#2c4c5c'), c = k.c; c.strokeStyle = m; c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x - 16 * s, o.y); c.lineTo(x - 11 * s, o.y - 78 * s); c.moveTo(x + 16 * s, o.y); c.lineTo(x + 11 * s, o.y - 78 * s); c.moveTo(x - 34 * s, o.y - 78 * s); c.lineTo(x + 62 * s, o.y - 82 * s); c.moveTo(x, o.y - 78 * s); c.lineTo(x + 2 * s, o.y - 112 * s); c.lineTo(x + 58 * s, o.y - 82 * s); c.moveTo(x + 2 * s, o.y - 112 * s); c.lineTo(x - 30 * s, o.y - 78 * s); c.stroke(); c.lineWidth = 1.500; c.beginPath(); c.moveTo(x + 40 * s, o.y - 80 * s); c.lineTo(x + 40 * s, o.y - 52 * s); c.stroke(); cn(k, x + 31 * s, o.y - 52 * s, 18 * s, 9 * s, k.sm('#d98a6a', '#7a4a3a')); }); rai(k, Math.round(k.w / 26), o.hat + 6, (x, r) => { const t = Math.floor(r(1, 4)); for (let j = 0; j < t; j++) cn(k, x - 13, o.y - 9 * (j + 1), 25, 8.400, k.sm(...[['#e0a58f', '#6b4336'], ['#a9c4e0', '#2f4d66'], ['#b5d6bf', '#2f5a4a'], ['#ead3a0', '#6a5a36']][Math.floor(r(0, 4))])); }); }],
    [.02, (k, o) => { if (o.nuoc !== false) T.bien(k, o.y - 1, o.day ?? k.h, { xmt: o.xmt ?? .16 }); }]
  ],
  dong(k, o) { T.mayTroi(k, o, 4, .02, .36); T.co(k, o, .34, 5, 14); }
};
/* trong lòng nước: y là mặt nước, sáng dần tắt theo chiều sâu */
CANH.duoinuoc = {
  lop: [[0, (k, o) => {
    const c = k.c; if (o.y > 0) { T.troi(k, o.y, 'bien'); T.mat(k, k.w * .8, o.y * .4, 13 * k.u); rai(k, Math.max(2, Math.round(k.w / 200)), o.hat + 3, (x, r, i) => T.dao(k, x, o.y, r(50, 90) * k.u, o.y * r(.3, .6), i + 2, k.sm('#a9c9c4', '#214a50'), k.sm('#bfd9d0', '#2a5a5e'))); }
    doc(k, -LE, o.y, k.w + 2 * LE, k.h - o.y + LE, k.toi ? ['#1f5566', '#123a4d', '#0a2234'] : ['#b5e2f3', '#6fb7dc', '#3b84b8']); c.save(); c.globalAlpha = k.toi ? .07 : .22; c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { const x = k.w * (i + .3) / 6; c.beginPath(); c.moveTo(x, o.y); c.lineTo(x + 26, o.y); c.lineTo(x - 40, k.h + LE); c.lineTo(x - 110, k.h + LE); c.closePath(); c.fill(); } c.restore();
    if (o.cat !== false) { const y = k.h - 20 * k.u; c.beginPath(); c.moveTo(-LE, k.h + LE); for (let x = -LE; x <= k.w + LE; x += 10) c.lineTo(x, y + 5 * Math.sin(x / 70) + 2 * Math.sin(x / 23)); c.lineTo(k.w + LE, k.h + LE); c.closePath(); c.fillStyle = k.sm('#e9d8ad', '#35505a'); c.fill(); rai(k, Math.round(k.w / 95), o.hat + 12, (x, r) => { const s = r(.7, 1.200) * k.u, m = k.sm(...[['#e98a7a', '#7d4a50'], ['#f0b36c', '#7d6248'], ['#c58bd0', '#5f4a72']][Math.floor(r(0, 3))]); c.strokeStyle = m; c.lineWidth = 5 * s; c.beginPath(); for (const [a, b] of [[-12, -16], [-4, -25], [6, -22], [13, -14]]) { c.moveTo(x, y + 8); c.quadraticCurveTo(x + a * .3 * s, y - 4 * s, x + a * s, y + 6 + b * s); } c.stroke(); }); }
  }]],
  dong(k, o) { T.rong(k, o); T.ca(k, o); T.bot(k, o); }
};
T.rong = (k, o) => { if (o.cat === false) return; const c = k.c, r = ngau(o.hat + 5), n = Math.round(k.w / 120); for (let i = 0; i < n; i++) { const x = (i + r(.15, .85)) * k.w / n, H = r(26, 54) * k.u, y = k.h - 12 * k.u; for (const d of [-7, 0, 7]) { c.beginPath(); c.moveTo(x + d, y); for (let j = 1; j <= 6; j++) c.lineTo(x + d + Math.sin(k.tg * 1.3 + j * .7 + i + d) * j * 1.500, y - H * (d ? .72 : 1) * j / 6); c.strokeStyle = d ? k.sm('#4d9a6b', '#2f6a57') : k.sm('#67b07c', '#3d8068'); c.lineWidth = 4 * k.u; c.stroke(); } } };
T.motCa = (k, x, y, s, f, m) => { const c = k.c, v = Math.sin(k.tg * 7 + x * .05) * .35; c.save(); c.translate(x, y); c.scale(f * s, s); c.fillStyle = m; c.beginPath(); c.moveTo(-9, 0); c.lineTo(-17, -6 + v * 6); c.lineTo(-14, 0); c.lineTo(-17, 6 + v * 6); c.closePath(); c.fill(); c.beginPath(); c.ellipse(0, 0, 11, 5.500, 0, 0, HAIPI); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-2, -5, 2.500, 10); c.fillStyle = '#1d1830'; c.beginPath(); c.arc(6.500, -1.200, 1.200, 0, HAIPI); c.fill(); c.restore(); };
T.ca = (k, o, n = 9) => { const y0 = o.y + 26, H = k.h - y0 - 34; if (H < 30) return; const r = ngau(o.hat + 77); for (let i = 0; i < n; i++) { const f = i % 3 ? 1 : -1, v = r(9, 24), W = k.w + 80, x = ((r(0, W) + f * k.tg * v) % W + W) % W - 40, y = y0 + r(0, H) + Math.sin(k.tg * .9 + i) * 4; T.motCa(k, x, y, r(.55, 1.050) * k.u, f, k.sm(...[['#f08a4c', '#b56a45'], ['#f4c542', '#b3954a'], ['#5f7fd9', '#4d6bb0'], ['#e4687c', '#a35566']][i % 4])); } };
T.bot = (k, o, n = 14) => { const c = k.c, H = k.h - o.y; if (H < 20) return; const r = ngau(o.hat + 91); c.strokeStyle = k.sm('rgba(255,255,255,.85)', 'rgba(170,220,235,.5)'); c.lineWidth = 1.200; for (let i = 0; i < n; i++) { const v = r(10, 26), y = k.h - ((r(0, H) + k.tg * v) % H), x = r(0, k.w) + Math.sin(k.tg * 1.600 + i) * 4; c.beginPath(); c.arc(x, y, r(1.200, 3.400), 0, HAIPI); c.stroke(); } };
/* núi tuyết */
CANH.tuyet = {
  lop: [[0, (k, o) => {
    T.troi(k, o.y, 'tuyet'); T.mat(k, k.w * (o.xmt ?? .8), o.y * .22, 15 * k.u); const c = k.c, r = ngau(o.hat + 3); for (const [H, m, s, n] of [[.62, k.sm('#b7cbe2', '#233f55'), k.sm('#f4f8fd', '#7f9db3'), 4], [.4, k.sm('#9fbad6', '#1d3a50'), k.sm('#ffffff', '#93b0c2'), 6]]) for (let i = 0; i < n; i++) { const x = (i + r(.2, .8)) * k.w / n, h = o.y * H * r(.7, 1), w = h * r(.85, 1.200); c.beginPath(); c.moveTo(x - w, o.y); c.lineTo(x, o.y - h); c.lineTo(x + w, o.y); c.closePath(); c.fillStyle = m; c.fill(); c.beginPath(); c.moveTo(x, o.y - h); c.lineTo(x + w * .34, o.y - h * .66); c.lineTo(x + w * .16, o.y - h * .72); c.lineTo(x + w * .03, o.y - h * .58); c.lineTo(x - w * .12, o.y - h * .7); c.lineTo(x - w * .33, o.y - h * .67); c.closePath(); c.fillStyle = s; c.fill(); }
    T.doi(k, o.y + 2, o.y * .12, k.sm('#e7f0f9', '#3a5a6e'), o.hat + 5, 1, 3); rai(k, Math.round(k.w / 62), o.hat + 8, (x, q) => T.thong(k, x, o.y + 1, q(34, 66) * k.u, true)); doc(k, -LE, o.y, k.w + 2 * LE, k.h - o.y + LE, k.toi ? ['#8fabbc', '#6b8a9d'] : ['#ffffff', '#e4eef8']);
  }]],
  dong(k, o) { const c = k.c, r = ngau(5); c.fillStyle = k.sm('#ffffff', '#dfeaf2'); for (let i = 0; i < Math.round(k.w * k.h / 5200); i++) { const v = r(16, 38), x = ((r(0, k.w) + Math.sin(k.tg * .7 + i) * 9 + k.tg * 6) % k.w + k.w) % k.w, y = (r(0, k.h) + k.tg * v) % k.h; c.globalAlpha = r(.45, .95); c.beginPath(); c.arc(x, y, r(1, 2.500), 0, HAIPI); c.fill(); } }
};
/* mặt đất ở thiên thể khác: Mặt Trăng, Sao Hoả, Sao Mộc */
T.hoLom = (k, x, y, a, m, s) => { k.pe(x, y, a, a * .26, { to: m, w: 0 }); k.pe(x, y + a * .05, a * .82, a * .17, { to: s, w: 0 }); };
CANH.trang = {
  lop: [[0, (k, o) => {
    doc(k, -LE, -LE, k.w + 2 * LE, k.h + 2 * LE, k.toi ? ['#05070f', '#0b1020', '#161d30'] : ['#1a2038', '#2a3152', '#454d73']); T.sao(k, o.y, 9, 1.700); const x = k.w * .84, y = o.y * .24, r = 23 * k.u; if (o.mattroi) { k.quang(x, y, r * 4, 'rgba(255,214,130,.8)', .8); k.pt(x, y, r * 1.200, { to: '#fff6da', w: 0 }); } else { k.quang(x, y, r * 2.600, 'rgba(110,170,255,.55)', .7); k.pt(x, y, r, { to: '#3f86dc', w: 0 }); k.c.save(); k.c.beginPath(); k.c.arc(x, y, r, 0, HAIPI); k.c.clip(); for (const [a, b, p, q, m] of [[-.4, -.3, .5, .32, '#66b56a'], [.35, .2, .42, .5, '#66b56a'], [-.1, .6, .4, .18, '#7cc07c'], [0, -.75, .9, .1, '#fff'], [-.3, .1, .8, .1, 'rgba(255,255,255,.75)'], [.4, -.35, .5, .08, 'rgba(255,255,255,.7)']]) k.pe(x + a * r, y + b * r, p * r, q * r, { to: m, w: 0 }); k.pt(x + r * .55, y + r * .35, r * 1.300, { to: 'rgba(4,8,22,.34)', w: 0 }); k.c.restore(); }
    T.doi(k, o.y + 2, o.y * .16, k.sm('#8b8ea3', '#3a4056'), 4, 1, 4); T.doi(k, o.y + 3, o.y * .08, k.sm('#a3a6b8', '#474e66'), 7, 2, 5); doc(k, -LE, o.y, k.w + 2 * LE, k.h - o.y + LE, k.toi ? ['#6a7188', '#4b5268'] : ['#c9cbd8', '#a9acbf']); const q = ngau(o.hat + 5), H = k.h - o.y; for (let i = 0; i < k.w / 70; i++) { const v = q(); T.hoLom(k, q(0, k.w), o.y + H * (.24 + .7 * v), q(9, 26) * (.5 + v), k.sm('#8f93a8', '#3b4157'), k.sm('#b9bccb', '#565d75')); }
  }]],
  dong(k, o) { const c = k.c, r = ngau(17); for (let i = 0; i < 12; i++) { const x = r(0, k.w), y = r(4, o.y * .8); k.pt(x, y, 1.500, { to: '#fff', w: 0, mo: .35 + .6 * Math.abs(Math.sin(k.tg * r(.6, 1.700) + i)) }); } }, toiLuon: true
};
CANH.hoa = { lop: [[0, (k, o) => { T.troi(k, o.y, 'hoa'); k.pt(k.w * .8, o.y * .2, 11 * k.u, { to: k.sm('#fff3da', '#ffe3bb'), w: 0 }); k.quang(k.w * .8, o.y * .2, 50 * k.u, 'rgba(255,240,215,.8)', .6); T.nui(k, o.y, o.y * .34, k.sm('#d39a72', '#5b3021'), 6, 5, k.sm('#deab84', '#6c3a28')); T.doi(k, o.y + 2, o.y * .13, k.sm('#c4845c', '#6b3a27'), 9, 1, 4); doc(k, -LE, o.y, k.w + 2 * LE, k.h - o.y + LE, k.toi ? ['#8a4e33', '#6a3826'] : ['#cf8d62', '#b9744c']); const q = ngau(4), H = k.h - o.y; for (let i = 0; i < k.w / 40; i++) { const v = q(); k.pe(q(0, k.w), o.y + H * (.2 + .75 * v), q(3, 9) * (.5 + v), q(2, 5) * (.5 + v), { to: k.sm('#a5633f', '#4f2a1c'), w: 0 }); } }]], dong(k, o) { const c = k.c, r = ngau(3); c.strokeStyle = k.sm('rgba(200,130,90,.4)', 'rgba(220,150,110,.25)'); c.lineWidth = 2; for (let i = 0; i < 7; i++) { const W = k.w + 160, x = (r(0, W) + k.tg * r(20, 50)) % W - 80, y = o.y - r(4, 60); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 26, y - 6, x + 60, y + 1); c.stroke(); } } };
CANH.moc = { lop: [[0, (k, o) => { T.troi(k, o.y, 'moc'); const c = k.c, m = k.toi ? ['#6a4a35', '#7f5d42', '#5b3f30', '#8f6b4b', '#6a4a35', '#a07a55'] : ['#e8c79c', '#f6e6cc', '#dcae7e', '#f3d9b4', '#e2bb8c', '#fbf0de']; const n = 11, H = o.y / n; for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(-LE, i * H); for (let x = -LE; x <= k.w + LE; x += 10) c.lineTo(x, i * H + 4 * Math.sin(x / 55 + i * 1.700) + 2 * Math.sin(x / 21 + i)); c.lineTo(k.w + LE, (i + 1) * H + 8); c.lineTo(-LE, (i + 1) * H + 8); c.closePath(); c.globalAlpha = .8; c.fillStyle = m[i % m.length]; c.fill(); } c.globalAlpha = 1; k.pe(k.w * .74, o.y * .6, 42 * k.u, 20 * k.u, { to: k.sm('#d98a5c', '#96543a'), w: 0 }); k.pe(k.w * .74, o.y * .6, 28 * k.u, 12 * k.u, { to: k.sm('#e6a478', '#ad6a4a'), w: 0 }); doc(k, -LE, o.y, k.w + 2 * LE, k.h - o.y + LE, k.toi ? ['#7f5d42', '#5b3f30'] : ['#e2bb8c', '#cf9f6e']); }]] };
/* công trường: cần trục tháp, nhà đang xây có giàn giáo, nền đất, đống gạch */
T.canTruc = (k, x, y, H, f = 1) => {
  const c = k.c, b = H * .03, Y = y - H, L = H * .7 * f, l = -H * .25 * f, h = H * .045, D = Y - H * .13; c.strokeStyle = k.sm('#e2a740', '#80683c'); c.lineWidth = Math.max(1.1, H * .009); c.beginPath();
  for (const s of [-1, 1]) { c.moveTo(x + s * b, y); c.lineTo(x + s * b, Y); c.lineTo(x, D); } for (let i = 0; i < 16; i++) { const a = y - i * H / 16, e = a - H / 16; c.moveTo(x - b, a); c.lineTo(x + b, e); c.moveTo(x + b, a); c.lineTo(x - b, e); }
  c.moveTo(x + l, Y); c.lineTo(x + L, Y); c.lineTo(x + L * .93, Y - h); c.lineTo(x + l, Y - h); for (let i = 0; i < 18; i++) { c.moveTo(x + L * i / 18, Y); c.lineTo(x + L * (i + .5) / 18, Y - h); c.lineTo(x + L * (i + 1) / 18, Y); } c.moveTo(x + L * .66, Y - h); c.lineTo(x, D); c.lineTo(x + l * .9, Y - h); c.stroke();
  cn(k, x + l * .82 - H * .045, Y - 1, H * .09, H * .07, k.sm('#a3adc0', '#465660')); cn(k, x + (f > 0 ? b : -b - H * .06), Y + 1, H * .06, H * .06, k.sm('#ffffff', '#6c8089'));
  c.strokeStyle = k.sm('#7b7690', '#7f929a'); c.lineWidth = 1; c.beginPath(); const xm = x + L * .6; c.moveTo(xm, Y); c.lineTo(xm, Y + H * .26); c.moveTo(xm, Y + H * .26); c.lineTo(xm - H * .05, Y + H * .31); c.moveTo(xm, Y + H * .26); c.lineTo(xm + H * .05, Y + H * .31); c.stroke(); cn(k, xm - H * .065, Y + H * .31, H * .13, H * .03, k.sm('#d98a6a', '#7a4a3a'));
};
T.nhaXay = (k, x, y, tang, hat) => {
  const u = k.u, c = k.c, r = ngau(hat), w = 158 * u, h = 40 * u, bt = k.sm('#c3c8d4', '#4c5b64'), dam = k.sm('#aab0bf', '#3d4a52'), B = w / 3;
  for (let j = 0; j < tang; j++) {
    const Y = y - (j + 1) * h; for (let a = 0; a < 3; a++) { const q = r(); if (j < tang - 1 && q < .62) { const x0 = x - w / 2 + a * B, cao = h * r(.55, 1); cn(k, x0, Y + h - cao, B, cao, k.sm('#d99176', '#7c4c3e')); c.strokeStyle = k.sm('rgba(255,255,255,.5)', 'rgba(0,0,0,.25)'); c.lineWidth = .8; c.beginPath(); for (let v = 5 * u; v < cao; v += 5 * u) { c.moveTo(x0, Y + h - v); c.lineTo(x0 + B, Y + h - v); } c.stroke(); if (q < .3 && cao > h * .8) cn(k, x0 + B * .28, Y + h * .3, B * .44, h * .38, k.sm('#8fa3bd', '#22323b')); } }
    for (let a = 0; a <= 3; a++) cn(k, x - w / 2 + a * B - 3.500 * u, Y, 7 * u, h, dam); cn(k, x - w / 2 - 8 * u, Y - 2 * u, w + 16 * u, 6 * u, bt);
  }
  const top = y - tang * h; for (let a = 0; a <= 3; a++) for (const d of [-2.500, 0, 2.500]) cn(k, x - w / 2 + a * B + d * u - .6, top - r(9, 15) * u, 1.200, 14 * u, k.sm('#b0673f', '#7a5038'));
  /* giàn giáo ống thép */
  c.strokeStyle = k.sm('#6f8fc4', '#4d6a8f'); c.lineWidth = 1.600 * u; c.beginPath(); const g0 = x + w / 2 - 6 * u, g1 = x + w / 2 + 26 * u; for (const X of [g0, g1]) { c.moveTo(X, y); c.lineTo(X, top - 10 * u); } for (let j = 0; j <= tang; j++) { const Y = y - j * h - 8 * u; c.moveTo(g0 - 3 * u, Y); c.lineTo(g1 + 3 * u, Y); if (j) { c.moveTo(g0, Y); c.lineTo(g1, Y + h); } } c.stroke(); for (let j = 1; j <= tang; j++) cn(k, g0 - 4 * u, y - j * h - 11 * u, 40 * u, 3 * u, k.sm('#d9b277', '#6e5637'));
};
CANH.congtruong = {
  lop: [
    [0, (k, o) => { T.troi(k, o.y); T.mat(k, k.w * (o.xmt ?? .84), o.y * .19 + 5, 16 * k.u); }],
    [.05, (k, o) => { T.nhaXa(k, o.y, o.y * .4, o.hat + 3, k.sm('#c4d7ea', '#1b3649')); if (o.truc !== false) rai(k, Math.max(1, Math.round(k.w / 460)), o.hat + 31, (x, r, i) => T.canTruc(k, x, o.y, o.y * r(.68, .8), i % 2 ? -1 : 1), 260); }],
    [.35, (k, o) => { if (o.nha !== false) rai(k, Math.max(1, Math.round(k.w / 360)), o.hat + 12, (x, r, i) => T.nhaXay(k, x, o.y - 5, r() < .5 ? 2 : 3, i * 7 + o.hat), 200); }],
    [1, (k, o) => {
      doc(k, -LE, o.y - 6, k.w + 2 * LE, k.h - o.y + LE + 6, k.toi ? ['#5d4c3b', '#4b3d30', '#3a3027'] : ['#e3c79d', '#d6b586', '#c5a06f']); cn(k, -LE, o.y - 6, k.w + 2 * LE, 2, k.sm('#b99566', '#7a6650')); const r = ngau(o.hat + 61);
      for (let i = 0; i < k.w * (k.h - o.y) / 700; i++) { const x = r(0, k.w), y = r(o.y + 4, k.h); k.pe(x, y, r(1.500, 5), r(1, 2.500), { to: k.sm(...(r() < .5 ? ['#b48f61', '#2f271f'] : ['#ecd7b4', '#6d5a46'])), w: 0 }); }
      rai(k, Math.max(1, Math.round(k.w / 330)), o.hat + 44, (x, q) => { const s = 9 * k.u; for (let j = 0; j < 4; j++) for (let a = 0; a < 6 - j; a++) cn(k, x + (a - (6 - j) / 2) * s * 1.050, o.y - 3 - (j + 1) * s * .56, s, s * .5, k.sm(...(q() < .5 ? ['#d47d60', '#80493a'] : ['#c96f53', '#743f32']))); }, 60);
    }]
  ],
  dong(k, o) { T.mayTroi(k, o, 3, .03, .3, .85); T.co(k, o, .2, 4, 12); }
};
/* chọn cảnh theo gia tốc rơi tự do */
VL.canhTheoG = (g, macDinh) => g < 2.500 ? 'trang' : g < 5 ? 'hoa' : g > 20 ? 'moc' : macDinh;
})();
