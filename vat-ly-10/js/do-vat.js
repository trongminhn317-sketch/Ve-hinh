/* Đồ vật có khối và chuyển động riêng, dùng chung cho các mô phỏng.
   k.vat(loai, x, y, r, q, {huong})   bóng, tạ, cầu lông, viên phấn…; q là góc xoay (rad), huong là hướng bay (rad, dương lên trên)
   k.thung(x, y, w, h, {nhan, to})    thùng gỗ, (x,y) là giữa đáy
   Các hình động dùng đồng hồ nền k.tg nên vẫn sống khi mô phỏng đang dừng. */
(() => {
const P = VL.Ve.prototype, { kep } = VL, T = VL.HOATIET, HAIPI = Math.PI * 2, { cn, doc, ngau } = T;

/* quả cầu có khối, sáng ở góc trên bên trái */
P.cau_ = function (x, y, r, sang, giua, toi, w) { const c = this.c, g = c.createRadialGradient(x - r * .38, y - r * .42, r * .06, x, y, r * 1.06); g.addColorStop(0, sang); g.addColorStop(.46, giua); g.addColorStop(1, toi); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, HAIPI); c.fill(); c.lineWidth = w ?? kep(r * .13, 1, 1.900); c.strokeStyle = this.m('muc'); c.stroke(); };
const DOI = { bi: 'bida', bd: 'da', bong: 'ban', vo: 'giay' };
P.vat = function (loai, x, y, r, q = 0, o = {}) {
  const c = this.c, z = r / 10, V = (d, m, w, them = {}) => this.ps(d, x, y, z, { q, to: m || undefined, w: w ?? kep(r * .1, .9, 1.700), ...them }); loai = DOI[loai] || loai;
  if (loai === 'ta') { this.cau_(x, y, r, '#a3a8bd', '#565a70', '#25263a'); return; }
  if (loai === 'bida') { this.cau_(x, y, r, '#ffffff', '#b4bfd4', '#606c86'); return; }
  if (loai === 'ban') { this.cau_(x, y, r, '#ffffff', '#fff3dd', '#dfc49a'); this.ps('M-7-5Q0 0-6 7', x, y, z, { q, w: 1, c: 'rgba(150,110,60,.5)' }); return; }
  if (loai === 'tennis') { this.cau_(x, y, r, '#f7ffb4', '#cde145', '#93a826'); V('M-8.500-5Q-1 0-8.500 5M8.500-5Q1 0 8.500 5', null, kep(r * .16, 1, 2.200), { c: '#ffffff' }); return; }
  if (loai === 'ro') { this.cau_(x, y, r, '#ffc487', '#ea7d2f', '#ad4d17'); V('M-10 0H10M0-10V10M-7-7Q-1 0-7 7M7-7Q1 0 7 7', null, kep(r * .1, .9, 1.700), { c: '#5b2a12' }); return; }
  if (loai === 'da') {
    this.cau_(x, y, r, '#ffffff', '#f3f5fb', '#b9c0d3', 0); c.save(); c.beginPath(); c.arc(x, y, r, 0, HAIPI); c.clip(); V('M0-4.200L4-1.300L2.500 3.400H-2.500L-4-1.300Z', '#26243a', 0);
    for (let i = 0; i < 5; i++) { const g = i * HAIPI / 5; this.ps('M-3.300-10L-2.400-7.400H2.400L3.300-10L0-13Z', x, y, z, { q: q + g + Math.PI / 5 * 0, to: '#26243a', w: 0 }); this.ps('M0-4.200V-7.500', x, y, z, { q: q + g, w: kep(r * .08, .7, 1.300), c: '#5a586f' }); this.ps('M-2.400-7.400L-5.600-6.200', x, y, z, { q: q + g, w: kep(r * .08, .7, 1.300), c: '#5a586f' }); }
    c.restore(); this.pt(x, y, r, { w: kep(r * .12, 1, 1.800) }); return;
  }
  if (loai === 'cau') { /* quả cầu lông: đầu lie luôn đi trước */
    const g = -(o.huong ?? 0), D = (d, m, w, them) => this.ps(d, x, y, z * 1.15, { q: g, to: m || undefined, w: w ?? 1.200, ...them }); D('M3-4.500L-15-10.500Q-18 0-15 10.500L3 4.500Z', this.sm('#ffffff', '#eef4f2')); D('M2-3L-15.500-6.500M2-1L-16.500-2M2 1L-16.500 2M2 3L-15.500 6.500M-6-7.200Q-8 0-6 7.200', null, .8, { c: '#8d93a8' }); D('M3-4.700H5.500V4.700H3Z', '#d9412f', .8); D('M5.500-4.700Q13-4.700 13 0Q13 4.700 5.500 4.700Z', '#f3e3c4'); return;
  }
  if (loai === 'giay') { V('M-10-2L-7-8.500L0-9.500L7-8L10-1L8 6.500L1 9.500L-7 8Z', this.sm('#fbf8ee', '#e3e6de')); V('M-7-8.500L-2-2L7-8M-2-2L-10-2M-2-2L1 9.500M-2-2L8 1.500L10-1M8 1.500L8 6.500', null, .9, { c: '#9a93a8' }); V('M-2-2L1 9.500L8 6.500L8 1.500Z', 'rgba(80,70,110,.13)', 0); return; }
  if (loai === 'phan') { V('M-4.500-11Q-4.500-12.500-3-12.500H3Q4.500-12.500 4.500-11V11Q4.500 12.500 3 12.500H-3Q-4.500 12.500-4.500 11Z', this.sm('#ffffff', '#f1f5f2')); V('M1.500-12V12H4.500V-12Z', 'rgba(80,70,110,.14)', 0); return; }
  if (loai === 'to') { V('M-20-1Q-10-5 0-1Q10 3 20-1L18 3Q9 6.500 0 3Q-9-1-18 3Z', this.sm('#ffffff', '#eef3ef')); V('M-14 0Q-7-2 0 1.500Q8 4 14 1', null, .8, { c: '#8fb1df' }); return; }
  if (loai === 'long') { V('M-18 6Q-12-9 4-10Q16-10 20-4Q14 6-2 8Q-12 9-18 6Z', this.sm('#e6f3ef', '#cfe3df')); V('M-24 9Q-4 3 19-4', null, 1.400, { c: 'q-n' }); V('M-10 7L-6-4M-2 6L3-6M7 3L12-7M-6-4L-9-5M3-6L0-8', null, .8, { c: '#5fa595' }); return; }
  if (loai === 'hd') { V('M-10 2L-8-6L-1-10L6-8L10-2L9 6L3 10L-6 9Z', this.sm('#a9a5b8', '#8b9a98')); V('M-8-6L-2-3L6-8M-2-3L0 4L9 6M0 4L-6 9', null, .9, { c: this.sm('#6d697f', '#4c5a58') }); V('M-8-6L-1-10L6-8L-2-3Z', 'rgba(255,255,255,.35)', 0); return; }
  this.cau_(x, y, r, '#ffffff', o.to ? this.m(o.to) : '#c4b6ea', '#6f55b5');
};
/* tiếng khi vật chạm đất, độ nảy và màu bụi của từng loại */
VL.CHAM = { ta: ['dat_', .06], bida: ['leng', .45], da: ['nay', .6], ro: ['nay', .72], tennis: ['nay', .62], ban: ['nayban', .74], cau: ['nayban', .08], giay: ['giay', .12], phan: ['gay', .16], to: ['giay', 0], long: ['', 0], hd: ['da', .12] };
VL.chamCua = l => VL.CHAM[DOI[l] || l] || ['dat_', .1];
/* chuyển động nảy rồi lăn sau khi chạm đất u giây: trả về [đi thêm, độ cao, lần nảy] */
VL.nayTiep = (u, vx, vy, e, g) => { let v = Math.abs(vy) * e, x = 0, n = 0; vx *= .5 + .4 * e; while (v > .35 && n < 12) { const t = 2 * v / g; if (u < t) return [x + vx * u, v * u - g * u * u / 2, n]; u -= t; x += vx * t; v *= e; vx *= .74; n++; } const m = 1.600 + 3 * (1 - e); return [x + vx * (1 - Math.exp(-m * u)) / m, 0, n]; };

/* ---------- thùng gỗ, kiện hàng ---------- */
P.thung = function (x, y, w, h, o = {}) {
  const c = this.c, m = o.to || this.sm('#dcae74', '#a88250'), v = kep(w * .03, 1, 1.900); c.save(); c.translate(x, y); if (o.q) c.rotate(o.q); this.ph(-w / 2, -h, w, h, { to: m, w: v, bo: 2 });
  c.save(); c.beginPath(); c.rect(-w / 2, -h, w, h); c.clip(); const b = Math.max(3, Math.min(w, h) * .13), d = 'rgba(80,45,20,.55)'; cn(this, -w / 2, -h, w, b, 'rgba(255,255,255,.28)'); cn(this, w / 2 - b, -h, b, h, 'rgba(70,35,20,.13)');
  if (o.cheo !== false && w > 22 && h > 18) { c.lineWidth = b; c.strokeStyle = this.sm('#c9975a', '#8f6c40'); c.beginPath(); c.moveTo(-w / 2 + b, -b); c.lineTo(w / 2 - b, -h + b); c.stroke(); }
  c.lineWidth = Math.max(.8, v * .7); c.strokeStyle = d; c.beginPath(); for (const y1 of [-h + b, -b]) { c.moveTo(-w / 2, y1); c.lineTo(w / 2, y1); } for (const x1 of [-w / 2 + b, w / 2 - b]) { c.moveTo(x1, -h); c.lineTo(x1, 0); } c.stroke(); c.restore();
  if (o.day) { this.pd(0, -h, 0, 0, { c: '#d9412f', w: Math.max(2, w * .1) }); this.pd(-w / 2, -h / 2, w / 2, -h / 2, { c: '#d9412f', w: Math.max(2, w * .1) }); this.ph(-w / 2, -h, w, h, { w: v, bo: 2 }); }
  if (o.nhan) this.chu(o.nhan, 0, -h / 2, { co: o.co || kep(h * .34, 13, 17), dam: 700, trong: false }); c.restore();
};
/* quả cân có móc hoặc quả nặng hình trụ */
P.quaCan = function (x, y, s, nhan, o = {}) { const V = (d, m, w = 1.500) => this.ps(d, x, y, s, { to: m || undefined, w }); V('M-3-26a3 3 0 1 1 6 0', null, 2); V('M-4-22H4V-19H-4Z', this.sm('#c9a13f', '#a8873a')); V('M-12-19H12Q14-19 14-17V-2Q14 0 12 0H-12Q-14 0-14-2V-17Q-14-19-12-19Z', o.to || this.sm('#e6bd57', '#bd9843')); V('M-11-17H-7V-2H-11Z', 'rgba(255,255,255,.45)', 0); if (nhan) this.chu(nhan, x, y - 9.500 * s, { co: o.co || kep(9 * s, 13, 16), dam: 700, trong: false, vien: this.sm('#f3d68b', '#d9b666'), c: '#2a2030' }); };

/* ---------- vách đá bên trái: x mép phải, y0 đỉnh, y1 chân ---------- */
P.vach = function (x, y0, y1, o = {}) {
  const noi = o.noi || 'dong', H = y1 - y0; if (H < 2) return; const m = noi === 'trang' ? this.sm(['#a4a7ba', '#8a8da2', '#bfc1d0', '#75788f'], ['#5a6178', '#454b61', '#707890', '#343a4e']) : noi === 'hoa' ? this.sm(['#c98a62', '#b0714b', '#dba27c', '#8e5637'], ['#7d4a34', '#643827', '#955b41', '#4a281c']) : noi === 'moc' ? this.sm(['#cfa274', '#b98a5c', '#e2bb8c', '#96693f'], ['#75563c', '#5b3f30', '#8f6b4b', '#432e22']) : this.sm(['#b9b2a8', '#a29a90', '#d0cac0', '#837b72'], ['#56635f', '#46524e', '#687671', '#333d3a']);
  const c = this.c, r = ngau(o.hat || 4), n = Math.max(2, Math.round(H / 26)), Q = [[x, y0]]; for (let i = 1; i < n; i++) Q.push([x - r(1, 6) - 6 * i / n, y0 + H * (i + r(-.25, .25)) / n]); Q.push([x - 8, y1 + 3]);
  c.save(); c.beginPath(); c.moveTo(-20, y0); for (const [a, b] of Q) c.lineTo(a, b); c.lineTo(-20, y1 + 3); c.closePath(); c.fillStyle = m[0]; c.fill(); c.save(); c.clip();
  for (let i = 0; i < n * 3; i++) { const a = r(-20, x), b = r(y0, y1), w = r(16, 46), h = r(8, 22); c.beginPath(); c.moveTo(a, b); c.lineTo(a + w * .5, b - h * .4); c.lineTo(a + w, b + h * .2); c.lineTo(a + w * .8, b + h); c.lineTo(a + w * .2, b + h * .8); c.closePath(); c.fillStyle = m[1 + i % 2]; c.globalAlpha = .55; c.fill(); }
  c.globalAlpha = .8; c.lineWidth = 1.300; c.strokeStyle = m[3]; c.beginPath(); for (let i = 1; i < n; i++) { const b = y0 + H * i / n; let a = -20; c.moveTo(a, b + r(-4, 4)); while (a < x) { a += r(18, 44); c.lineTo(a, b + r(-5, 5)); } } c.stroke(); c.globalAlpha = 1; const g = c.createLinearGradient(x - 34, 0, x, 0); g.addColorStop(0, 'rgba(30,20,50,0)'); g.addColorStop(1, 'rgba(30,20,50,.22)'); c.fillStyle = g; c.fillRect(x - 34, y0, 40, H + 4); c.restore();
  c.beginPath(); c.moveTo(Q[0][0], Q[0][1]); for (const [a, b] of Q) c.lineTo(a, b); c.lineWidth = 1.900; c.strokeStyle = this.m('muc'); c.stroke();
  if (noi === 'dong') { /* mép cỏ rủ xuống */ c.fillStyle = this.sm('#84c274', '#2f7150'); c.beginPath(); c.moveTo(-20, y0 - 1); c.lineTo(x + 2, y0 - 1); let a = x + 2; while (a > -20) { const w = r(7, 14); c.quadraticCurveTo(a - w / 2, y0 + r(7, 13), a - w, y0 + 3); a -= w; } c.closePath(); c.fill(); }
  c.beginPath(); c.moveTo(-20, y0); c.lineTo(x, y0); c.lineWidth = 2; c.strokeStyle = this.m('muc'); c.stroke(); c.restore();
};
/* ---------- bệ phóng xoay được, có thước đo góc ---------- */
P.phao = function (x, y, a, o = {}) {
  const c = this.c, s = o.s || 1, giat = o.giat || 0; if (o.thuoc) { for (let g = 0; g <= 90; g += 15) { const u = g * Math.PI / 180, r1 = 57 * s, r2 = (g % 45 ? 62 : 67) * s; this.pd(x + Math.cos(u) * r1, y - Math.sin(u) * r1, x + Math.cos(u) * r2, y - Math.sin(u) * r2, { c: 'muc', w: g % 45 ? 1.100 : 1.800, mo: .65 }); } }
  c.save(); c.translate(x, y); c.rotate(-a * Math.PI / 180); c.translate(-giat * 9 * s, 0); const L = 40 * s, R = 9 * s, g = c.createLinearGradient(0, -R, 0, R); for (const [t, m] of this.sm([[0, '#8d97ad'], [.3, '#f1f4fa'], [.62, '#b3bdd0'], [1, '#6d778e']], [[0, '#5d6f7a'], [.3, '#cfdce0'], [.62, '#8b9ea8'], [1, '#43535d']])) g.addColorStop(t, m);
  c.beginPath(); c.moveTo(-10 * s, -R * .9); c.lineTo(L - 6 * s, -R * .82); c.lineTo(L - 6 * s, -R * 1.120); c.lineTo(L, -R * 1.120); c.lineTo(L, R * 1.120); c.lineTo(L - 6 * s, R * 1.120); c.lineTo(L - 6 * s, R * .82); c.lineTo(-10 * s, R * .9); c.quadraticCurveTo(-17 * s, 0, -10 * s, -R * .9); c.closePath(); c.fillStyle = g; c.fill(); c.lineWidth = 1.700; c.strokeStyle = this.m('muc'); c.stroke();
  for (const d of [4, 9]) this.pd(d * s, -R * .85, d * s, R * .85, { w: 1.300, mo: .55 }); this.ph(14 * s, -R * .85, 7 * s, R * 1.700, { to: 'q-f', w: 1.100, bo: 0 }); c.restore();
  this.ps('M-17 1Q-17-15 0-15Q17-15 17 1Z', x, y, s, { to: this.sm('#6b5aa8', '#8a78c4'), w: 1.700 }); this.pt(x, y - 4 * s, 4 * s, { to: this.sm('#ffd977', '#ffd977'), w: 1.300 }); this.ph(x - 21 * s, y - 2 * s, 42 * s, 5 * s, { to: this.sm('#4d4470', '#5e5388'), w: 1.400, bo: 2 });
};
/* cờ nhỏ cắm xuống đất */
P.coNho = function (x, y, H, m, o = {}) { const g = Math.sin(this.tg * 5 + x) * 2, W = o.w || 19, h = o.h || 12, d = kep(o.moc ?? 1, 0, 1); H *= d; this.pd(x, y, x, y - H, { w: 1.800 }); const c = this.c; c.beginPath(); c.moveTo(x, y - H); c.quadraticCurveTo(x + W * .5, y - H + g, x + W, y - H + h * .42 - g * .5); c.quadraticCurveTo(x + W * .5, y - H + h * .8 + g, x, y - H + h); c.closePath(); c.fillStyle = this.m(m); c.fill(); c.lineWidth = 1.100; c.strokeStyle = this.m('muc'); c.stroke(); };
/* bia tròn trên mặt đất, có cờ */
P.bia = function (x, y, o = {}) { const n = o.nhip ? 1 + .06 * Math.sin(this.tg * 4) : 1, R = (o.r || 24) * n; for (const [q, m] of [[1, 'q-ms'], [.68, '#ffffff'], [.36, 'q-ms']]) this.pe(x, y, R * q, R * q * .3, { to: m, w: q === 1 ? 1.300 : 0 }); if (o.co !== false) this.coNho(x, y, o.H || 46, 'q-ms', { w: 24, h: 15 }); };

/* ---------- lửa, khói, tia nước ---------- */
P.lua = function (x, y, s, o = {}) {
  const c = this.c, t = this.tg * 7 + x * .3, f = (a, h, m, d) => { const l = Math.sin(t + d) * .16 * a, u = 1 + .13 * Math.sin(t * 1.300 + d * 2); c.beginPath(); c.moveTo(x - a * s, y); c.bezierCurveTo(x - a * 1.250 * s, y - h * .45 * s, x - a * .3 * s + l * s, y - h * .5 * s, x + l * 2.200 * s, y - h * u * s); c.bezierCurveTo(x + a * .35 * s + l * s, y - h * .55 * s, x + a * 1.250 * s, y - h * .4 * s, x + a * s, y); c.closePath(); c.fillStyle = m; c.fill(); };
  if (o.quang !== false) this.quang(x, y - 18 * s, 56 * s, 'rgba(255,150,50,.75)', this.toi ? .6 : .34); f(17, 46, '#e2492b', 0); f(12, 33, '#f58a2a', 1.300); f(7, 20, '#ffd257', 2.500);
};
/* cột khói cuộn lên không dứt */
P.khoiBay = function (x, y, s, o = {}) { const n = o.n || 7, m = o.m || this.sm('#8f8c9e', '#6d7a80'); for (let i = 0; i < n; i++) { const u = (this.tg * (o.v || .28) + i / n) % 1; this.pt(x + Math.sin(u * 5 + i * 2) * 7 * s + u * (o.gio || 0), y - u * 76 * s, (4 + 15 * u) * s, { to: m, w: 0, mo: (o.mo || .42) * (1 - u) * Math.min(1, u * 6) }); } };
P.tiaNuoc = function (Q, w = 7) { if (Q.length < 2) return; const c = this.c; c.save(); c.lineJoin = c.lineCap = 'round'; const ve = (rong, m, dut, d = 0) => { c.beginPath(); c.moveTo(Q[0][0], Q[0][1]); for (const [a, b] of Q) c.lineTo(a, b); c.lineWidth = rong; c.strokeStyle = m; c.setLineDash(dut || []); c.lineDashOffset = d; c.stroke(); }; ve(w * 1.600, 'rgba(120,190,240,.32)'); ve(w, this.sm('#7dbdf0', '#5aa5dd')); ve(w * .5, this.sm('#d9f0ff', '#bfe4fb'), [14, 9], -this.tg * 230); c.restore(); };

/* ---------- công trình ---------- */
/* tháp nghiêng nhiều tầng vòm, nơi kể chuyện Ga-li-lê thả hai vật */
P.thap = function (x, y, H, o = {}) {
  const c = this.c, n = 8, w = o.w || kep(H * .24, 30, 92), h = H / (n + .35), da = this.sm('#fdf6e8', '#c9c3b2'), toi = this.sm('#c9bba0', '#7d7a6c'), hom = this.sm('#8f7f68', '#3a3d38'); c.save(); c.translate(x, y); c.rotate((o.nghieng ?? 2.500) * Math.PI / 180);
  this.ph(-w * .6, -h * .3, w * 1.200, h * .3, { to: toi, w: 1.300, bo: 1 }); for (let i = 0; i < n; i++) { const b = -h * .3 - i * h, q = i === n - 1 ? .74 : 1, W = w * q; this.ph(-W / 2, b - h, W, h, { to: da, w: 1.300, bo: 0 }); const m = i === 0 ? 5 : 7; for (let j = 0; j < m; j++) { const a = W * .84 / m, X = -W * .42 + (j + .5) * a, r = a * .34, T1 = h * .56; c.beginPath(); c.moveTo(X - r, b - h * .14); c.lineTo(X - r, b - T1); c.arc(X, b - T1, r, Math.PI, 0); c.lineTo(X + r, b - h * .14); c.closePath(); c.fillStyle = this.toi && (i * 3 + j) % 4 === 0 ? '#ffd27a' : hom; c.globalAlpha = .75; c.fill(); c.globalAlpha = 1; } this.ph(-W / 2 - 2.500, b - h, W + 5, h * .13, { to: toi, w: 1, bo: 0 }); }
  c.save(); const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(.45, 'rgba(60,40,70,0)'); g.addColorStop(1, 'rgba(60,40,70,.24)'); c.fillStyle = g; c.fillRect(-w / 2, -H * .985, w, H * .985); c.restore(); this.coNho(0, -h * (n + .3), h * .9, 'q-ms', { w: h * .7, h: h * .4 }); c.restore();
};
/* máy ảnh trên giá ba chân; loe 0..1 là độ loé của đèn, quay mặt sang trái */
P.mayAnh = function (x, y, s, loe = 0) {
  this.ps('M0-34L-15 0M0-34L15 0M0-34V-4', x, y, s, { w: 2.400, c: this.sm('#5b5670', '#a5b4b0') }); this.ps('M-17-58H13Q16-58 16-55V-37Q16-34 13-34H-14Q-17-34-17-37Z', x, y, s, { to: this.sm('#4a4560', '#5c6b72') }); this.ps('M-8-64H6V-58H-8Z', x, y, s, { to: this.sm('#6b6684', '#7b8b92') }); this.pt(x - 17 * s, y - 46 * s, 8 * s, { to: this.sm('#8fb7dd', '#79b0d8') }); this.pt(x - 19 * s, y - 48 * s, 3 * s, { to: '#ffffff', w: 0 });
  if (loe > .02) { this.quang(x - 4 * s, y - 62 * s, 90 * s * loe + 10, 'rgba(255,250,215,.95)', loe); for (let i = 0; i < 8; i++) { const g = i * HAIPI / 8, r = 26 * s * loe; this.pd(x - 4 * s + Math.cos(g) * 8 * s, y - 62 * s + Math.sin(g) * 8 * s, x - 4 * s + Math.cos(g) * (8 * s + r), y - 62 * s + Math.sin(g) * (8 * s + r), { c: '#fff6c9', w: 2, mo: loe }); } }
};
/* giá trị đuổi theo đích như gắn lò xo: w nhanh chậm, z < 1 thì vọt qua rồi rung tắt dần, z = 1 thì đuổi êm.
   Dùng cho kim đồng hồ, cần gạt, người bước tới… Ảnh nhỏ và chế độ ít chuyển động thì tới đích luôn. */
P.duoi = function (S, ten, dich, o = {}) {
  const a = S.duoi_ ||= {}, q = a[ten] ||= { x: o.dau ?? dich, v: 0, t: this.tg }; if (this.mini || VL.itDong) { q.v = 0; return q.x = dich; }
  const w = o.w || 12, z = o.z ?? .3, h = kep(this.tg - q.t, 0, .06) / 6; q.t = this.tg; for (let i = 0; i < 6; i++) { q.v += (w * w * (dich - q.x) - 2 * z * w * q.v) * h; q.x += q.v * h; } return q.x;
};
/* đã bao lâu kể từ mốc t0 (giây); không có chuyển động thì coi như đã xong từ lâu */
P.tu = function (t0) { return t0 == null || this.mini || VL.itDong ? 99 : this.tg - t0; };
/* giá đỡ có kẹp nhả vật: mo 0..1 là độ mở */
P.kepTha = function (x, y, mo = 0, s = 1) { const g = .18 + .75 * mo; this.ph(x - 9 * s, y - 13 * s, 18 * s, 10 * s, { to: this.sm('#8d6fd0', '#8a78c4'), w: 1.500 }); this.pt(x, y - 8 * s, 2.200 * s, { to: mo > .4 ? '#3ddc6b' : '#ff5a4a', w: 0 }); for (const f of [-1, 1]) { const a = x + f * 6 * s, b = y - 4 * s, u = a + f * Math.sin(g) * 13 * s, v = b + Math.cos(g) * 11 * s; this.pn([[a, b], [u, v], [u - f * 5 * s * (1 - mo * .4), v + 6 * s]], { w: 2.600, c: this.sm('#6b6684', '#b9c6c2') }); } };
/* vệt gió bay ngang: v > 0 sang phải */
P.vetGio = function (v, y0, y1, o = {}) { const n = o.n || 9, r = ngau(o.hat || 12), W = this.w + 160, c = this.c, a = kep(Math.abs(v) / 14, .15, 1); c.save(); c.lineCap = 'round'; c.strokeStyle = o.m || this.sm('#ffffff', '#cfe3e6'); for (let i = 0; i < n; i++) { const s = r(.7, 1.300), x = ((r(0, W) + this.tg * v * 26 * s) % W + W) % W - 80, y = y0 + (y1 - y0) * (i + r()) / n, L = (22 + 46 * a) * s * Math.sign(v); c.globalAlpha = (o.mo || .8) * (.35 + .65 * a); c.lineWidth = 1.500 + a; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + L * .5, y - 5, x + L, y); if (i % 3 === 0) c.arc(x + L, y - 5, 5, Math.PI / 2, v > 0 ? -Math.PI : Math.PI * 2, v > 0); c.stroke(); } c.restore(); };
})();
