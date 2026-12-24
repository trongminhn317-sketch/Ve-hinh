/* Bộ khung mô phỏng.
   Mỗi mô phỏng khai báo bằng VL.sim(id, {...}):
     ten, chuong, mo (một câu mô tả), gia (mô hình và giả thiết), nut (chữ nút chạy)
     p     thông số: số [nhãn, giá trị, min, max, bước, đơn vị] | chọn [nhãn, khoá, {khoá:chữ}] | bật tắt [nhãn, true/false]
     che   tên thông số hiện thành hàng nút chuyển cảnh ở trên cùng
     an    {thông số: p => true thì ẩn};  nhan {thông số: p => nhãn theo tình huống}
     khoi(S) đặt trạng thái đầu, buoc(S,dt) một bước vật lí, ve(S,k) vẽ, doc(S) số đọc, toan(S) công thức đã thay số,
     dothi(S) đồ thị, bang(S) bảng số liệu {dau:[...], hang:[[...]]}, thu [[tên, thông số, lời giải thích]] gợi ý thử
     lua(S)  nút bấm đổi theo tình huống [[chữ, việc làm, kiểu nút]];  phu  [tên thông số ẩn mà đề bài được phép đặt]
     hien  [tên thông số chỉ đổi cách hiển thị, không đặt lại mô phỏng]
     song  chạy liên tục, đổi thông số không về đầu;  tinh  cảnh tĩnh, không có thời gian
   Bút vẽ k: khung() đặt hệ toạ độ mét, X() Y() đổi sang điểm ảnh, tay() tạo chỗ kéo được. */
(() => {
const { h, md, mdi, so, kep } = VL;
VL.sims = {};
VL.dsMP = [];
const NGOAI_TROI = /^(dong|truong|lo|tren|songtren|cang|bien)$/;
VL.sim = (id, d) => { d.id = id; VL.sims[id] = d; VL.dsMP.push(id); };

/* bước chia đẹp: 1, 2, 5 × 10^n */
const dep = VL.dep = v => {
  const n = 10 ** Math.floor(Math.log10(v)), m = v / n;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * n;
};
const soVach = (v, b) => so(v, Math.max(0, Math.min(4, -Math.floor(Math.log10(b) + 1e-9))));

/* ================= BÚT VẼ ================= */
class Ve {
  constructor(cv, mini) { this.cv = cv; this.c = cv.getContext('2d'); this.mini = !!mini; this.tays = []; this.sx = this.sy = this.s = 1; this.ox = this.oy = 0; }
  bat() {
    const r = this.cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = Math.max(40, r.width), H = Math.max(30, r.height);
    const W = Math.round(w * d), HH = Math.round(H * d);
    if (this.cv.width !== W || this.cv.height !== HH) { this.cv.width = W; this.cv.height = HH; }
    let z = d;
    if (this.mini) { z = d * w / 460; this.w = 460; this.h = H * 460 / w; } else { this.w = w; this.h = H; }
    this.z = z; this.tg ??= 6; const [gx, gy] = this.lech || [0, 0];
    this.c.setTransform(z, 0, 0, z, 0, 0);
    this.c.clearRect(0, 0, this.w, this.h);
    this.c.setTransform(z, 0, 0, z, gx * z, gy * z);
    this.c.lineJoin = this.c.lineCap = 'round';
    this.M = VL.mau(); this.toi = this.M.toi_; this.coCanh = ''; this.u = 1;
    this.tays = [];
    this.nho = this.w < 520;
  }
  m(t) { return this.M[t] || t; }
  /* hệ toạ độ thật: khung nhìn [x0,x1]×[y0,y1] theo mét */
  khung(x0, x1, y0, y1, o = {}) {
    const [t, r, b, l] = o.le || [18, 18, 30, 18];
    const W = this.w - l - r, H = this.h - t - b;
    let sx = W / (x1 - x0), sy = H / (y1 - y0);
    if (o.deu !== false) sx = sy = Math.min(sx, sy);
    const nx = o.nx ?? .5, ny = o.ny ?? 0;
    this.ox = l + (W - (x1 - x0) * sx) * nx - x0 * sx;
    this.oy = this.h - b - (H - (y1 - y0) * sy) * ny + y0 * sy;
    this.sx = sx; this.sy = sy; this.s = sx;
  }
  /* khung nhìn đổi êm sang [x0,x1,y0,y1]; đang kéo thì giữ nguyên để tay không bị trượt */
  em(S, dich, giu = this.dangKeo) {
    const a = S.em_;
    if (!a || this.mini || VL.itDong) return S.em_ = dich.slice();
    if (giu) return a;
    const nguong = .003 * (Math.abs(dich[1] - dich[0]) + Math.abs(dich[3] - dich[2]));
    let xa = false;
    for (let i = 0; i < 4; i++) { const e = dich[i] - a[i]; if (Math.abs(e) > nguong) { a[i] += e * .2; xa = true; } else a[i] = dich[i]; }
    if (xa) S.yeuCau?.();
    return a;
  }
  X(x) { return this.ox + x * this.sx; }
  Y(y) { return this.oy - y * this.sy; }
  iX(p) { return (p - this.ox) / this.sx; }
  iY(p) { return (this.oy - p) / this.sy; }
  /* giấy kẻ ô: ô lớn là một bước đo, có ghi số */
  luoi(o = {}) {
    const c = this.c, bx = o.bx || dep((this.nho ? 58 : 66) / this.sx), by = o.by || (o.deu === false ? dep(44 / this.sy) : bx * (this.sy === this.sx ? 1 : 1));
    const n = o.chia || (String(bx).replace(/[0.]/g, '')[0] === '2' ? 4 : 5);
    const day = o.day ?? this.h, X0 = 0, X1 = this.w;
    const mo = this.coCanh, ke = (b, mau, rong) => {
      c.strokeStyle = mo ? this.sm(`rgba(38,28,84,${mau === 'ke' ? .055 : .15})`, `rgba(226,244,240,${mau === 'ke' ? .045 : .13})`) : this.m(mau); c.lineWidth = rong; c.beginPath();
      for (let i = Math.ceil(this.iX(X0) / b.x); i * b.x <= this.iX(X1); i++) { const p = Math.round(this.X(i * b.x)) + .5; c.moveTo(p, 0); c.lineTo(p, day); }
      for (let i = Math.ceil(this.iY(day) / b.y); i * b.y <= this.iY(0); i++) { const p = Math.round(this.Y(i * b.y)) + .5; c.moveTo(X0, p); c.lineTo(X1, p); }
      c.stroke();
    };
    if (bx / n * this.sx > 5) ke({ x: bx / n, y: by / n }, 'ke', 1);
    ke({ x: bx, y: by }, 'ke2', 1);
    if (this.mini || o.so === false) return;
    const dv = o.dv ?? 'm';
    if (o.soX !== false) {
      const y = o.yso ?? Math.min(this.h - 9, this.Y(o.y0 ?? 0) + 15);
      const a = Math.ceil(this.iX(8) / bx), z = Math.floor(this.iX(this.w - 26) / bx);
      for (let i = a; i <= z; i++) if (i * bx >= (o.xmin ?? -1e9) - 1e-9 && i * bx <= (o.xmax ?? 1e9) + 1e-9)
        this.chu(soVach(i * bx, bx) + (i === z || i * bx + bx > (o.xmax ?? 1e9) ? ' ' + dv : ''), this.X(i * bx), y, { co: 13, c: mo ? 'muc' : 'nhat', dam: mo ? 500 : 400 });
    }
    if (o.soY !== false) {
      const x = o.xso ?? 6;
      for (let i = Math.max(1, Math.ceil(this.iY(day - 6) / by)); i * by <= this.iY(14); i++) if (!o.boY?.(i * by)) /* boY: bỏ số ghi ở chỗ đã có vật khác */
        this.chu(soVach(i * by, by) + ' ' + (o.dvy ?? dv), x, this.Y(i * by) - 8, { co: 13, c: mo ? 'muc' : 'nhat', can: 'left', dam: mo ? 500 : 400 });
    }
  }
  _net(o) {
    const c = this.c;
    c.globalAlpha = o.mo ?? 1;
    if (o.to) { c.fillStyle = this.m(o.to); c.fill(); }
    if (o.w !== 0 && (o.c || !o.to || o.w)) { /* có ghi độ rộng nét là muốn có viền */
      c.strokeStyle = this.m(o.c || 'muc'); c.lineWidth = o.w ?? 1.7; c.setLineDash(o.dut || []); c.stroke(); c.setLineDash([]);
    }
    c.globalAlpha = 1;
  }
  /* --- theo điểm ảnh --- */
  pd(x1, y1, x2, y2, o = {}) { const c = this.c; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); this._net(o); }
  pn(pts, o = {}) { if (pts.length < 2) return; const c = this.c; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); if (o.kin) c.closePath(); this._net(o); }
  ph(x, y, w, H, o = {}) { const c = this.c; c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, H, o.bo ?? 3); else c.rect(x, y, w, H); this._net(o); }
  pt(x, y, r, o = {}) { const c = this.c; c.beginPath(); c.arc(x, y, Math.max(.1, r), o.a0 ?? 0, o.a1 ?? 6.2832, o.nguoc); if (o.kin) c.closePath(); this._net(o); }
  pe(x, y, a, b, o = {}) { const c = this.c; c.beginPath(); c.ellipse(x, y, Math.max(.1, a), Math.max(.1, b), o.q || 0, o.a0 ?? 0, o.a1 ?? 6.2832); this._net(o); }
  /* đường cong tự do viết bằng cú pháp SVG, đặt tại (x,y), phóng z, lật f */
  ps(d, x, y, z = 1, o = {}) {
    const c = this.c; c.save(); c.translate(x, y); if (o.q) c.rotate(o.q); c.scale(z * (o.f ? -1 : 1), z);
    const p = new Path2D(d); c.globalAlpha = o.mo ?? 1;
    if (o.to) { c.fillStyle = this.m(o.to); c.fill(p, o.luat || 'nonzero'); }
    if (o.w !== 0) { c.strokeStyle = this.m(o.c || 'muc'); c.lineWidth = (o.w ?? 1.7) / Math.abs(z); c.stroke(p); }
    c.globalAlpha = 1; c.restore();
  }
  /* --- theo mét --- */
  d(x1, y1, x2, y2, o) { this.pd(this.X(x1), this.Y(y1), this.X(x2), this.Y(y2), o); }
  n(pts, o) { this.pn(pts.map(p => [this.X(p[0]), this.Y(p[1])]), o); }
  hcn(x, y, w, H, o) { this.ph(this.X(x), this.Y(y + H), w * this.sx, H * this.sy, o); }
  tron(x, y, r, o = {}) { this.pt(this.X(x), this.Y(y), o.px ? r : r * this.s, o); }
  /* chữ trên hình: _ là chỉ số dưới, ^ là số mũ, có viền nền cho dễ đọc */
  chu(s, x, y, o = {}) {
    if (this.mini && !o.mini) return 0;
    if (this.che && !this.dangTruc) s = this.che(s, !o.kq);
    const c = this.c, co = o.co || 14, ng = o.ng ? 'italic ' : '';
    const manh = []; let i = 0; s = String(s);
    while (i < s.length) {
      const ch = s[i];
      if ((ch === '_' || ch === '^') && i + 1 < s.length) {
        let t, j;
        if (s[i + 1] === '{') { j = s.indexOf('}', i); t = s.slice(i + 2, j); j++; } else { t = s[i + 1]; j = i + 2; }
        manh.push([t, ch]); i = j;
      } else { let j = i; while (j < s.length && s[j] !== '_' && s[j] !== '^') j++; manh.push([s.slice(i, j), '']); i = j; }
    }
    const f = z => `${ng}${o.dam || 500} ${z}px "Be Vietnam Pro",system-ui,sans-serif`;
    let W = 0;
    for (const m of manh) { c.font = f(m[1] ? co * .74 : co); m[2] = c.measureText(m[0]).width; W += m[2]; }
    let px = o.can === 'left' ? x : o.can === 'right' ? x - W : x - W / 2;
    if (o.trong !== false) px = kep(px, 3, Math.max(3, this.w - W - 3));
    c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
    for (const lan of o.nen === false ? [1] : [0, 1]) {
      let q = px;
      for (const m of manh) {
        c.font = f(m[1] ? co * .74 : co);
        const dy = m[1] === '_' ? co * .3 : m[1] === '^' ? -co * .38 : 0;
        if (!lan) { c.strokeStyle = this.m(o.vien || 'nen'); c.lineWidth = 4.5; c.globalAlpha = .9; c.strokeText(m[0], q, y + dy); c.globalAlpha = 1; }
        else { c.fillStyle = this.m(o.c || 'muc'); c.fillText(m[0], q, y + dy); }
        q += m[2];
      }
    }
    return W;
  }
  /* bề rộng của một dòng chữ */
  rongChu(s, co = 14, dam = 600) { const c = this.c; c.font = `${dam} ${co}px "Be Vietnam Pro",system-ui,sans-serif`; return c.measureText(String(s).replace(/[_^{}]/g, '')).width; }
  /* chữ trên tấm nền, đọc được dù đặt đè lên hình; trả về mép trái và mép phải của tấm */
  tam(s, x, y, o = {}) {
    if (this.mini) return [x, x];
    if (this.che) s = this.che(s, true);
    const co = o.co || 14, c = this.c; c.font = `700 ${co}px "Be Vietnam Pro",system-ui,sans-serif`;
    const W = c.measureText(s).width + 16, H = co + 10, px = kep(x - W / 2, 3, Math.max(3, this.w - W - 3));
    this.ph(px, y - H / 2, W, H, { to: 'nen', c: 'ke2', w: 1.2, bo: 7 });
    this.chu(s, px + W / 2, y, { co, dam: 700, nen: false, trong: false });
    return [px, px + W];
  }
  /* mũi tên theo điểm ảnh */
  ten(x1, y1, x2, y2, o = {}) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), w = o.w ?? 3;
    if (L < 2) { if (o.nhan && o.ep) this.chu(o.nhan, x1 + 12, y1 - 12, { co: o.co || 14, dam: 600 }); return; }
    const ux = dx / L, uy = dy / L, H = Math.min(L * .75, 6 + w * 2.3), B = H * .48, c = this.c;
    this.pd(x1, y1, x2 - ux * H * .8, y2 - uy * H * .8, { c: o.c || 'q-f', w, dut: o.dut, mo: o.mo });
    c.globalAlpha = o.mo ?? 1; c.fillStyle = this.m(o.c || 'q-f'); c.beginPath(); c.moveTo(x2, y2);
    c.lineTo(x2 - ux * H - uy * B, y2 - uy * H + ux * B); c.lineTo(x2 - ux * H + uy * B, y2 - uy * H - ux * B); c.closePath(); c.fill(); c.globalAlpha = 1;
    if (o.nhan) {
      const k = o.cach ?? 13; let px = x2 + ux * k, py = y2 + uy * k;
      let ben = o.ben;
      if (ben) { px = (x1 + x2) / 2 - uy * k * ben; py = (y1 + y2) / 2 + ux * k * ben; }
      else if (px < 2 || px > this.w - 2 || py < 10 || py > this.h - 10) {
        /* ngọn ra ngoài khung hình: đặt nhãn cạnh thân, ở chỗ cuối cùng còn nhìn thấy */
        const tx = ux > 0 ? (this.w - 12 - x1) / ux : ux < 0 ? (12 - x1) / ux : 1e9, ty = uy > 0 ? (this.h - 14 - y1) / uy : uy < 0 ? (14 - y1) / uy : 1e9, s = kep(Math.min(tx, ty) - 8, 0, L);
        ben = Math.abs(uy) > .35 ? (x1 + ux * s + 30 > this.w ? 1 : -1) * Math.sign(uy) : y1 < 40 ? Math.sign(ux) : -Math.sign(ux);
        px = x1 + ux * s - uy * 14 * ben; py = y1 + uy * s + ux * 14 * ben;
      }
      const huong = ben ? -uy * ben : ux;
      this.chu(o.nhan, px, py, { co: o.co || 14, dam: 600, can: huong > .35 ? 'left' : huong < -.35 ? 'right' : 'center' });
    }
  }
  /* vectơ vật lí: gốc theo mét, thành phần theo đơn vị của nó, k = số điểm ảnh cho một đơn vị */
  vt(x, y, vx, vy, k, o) { const X = this.X(x), Y = this.Y(y); this.ten(X, Y, X + vx * k, Y - vy * k, o); }
  /* chỗ kéo được */
  tay(id, x, y, f, o = {}) {
    if (this.mini) return;
    this.tays.push({ id, x, y, f, o });
    const on = this.dangKeo === id;
    if (!on && this.moi && !VL.itDong) this.pt(x, y, 13 + 4 * Math.sin(performance.now() / 260), { c: 'tim', w: 1.5, mo: .5 });
    this.pt(x, y, on ? 11 : 9, { to: on ? 'tim' : 'nen', c: 'tim', w: 3 });
    if (!on) this.pt(x, y, 2.6, { to: 'tim', w: 0 });
  }
  /* mặt đất có gạch chéo */
  dat(y, o = {}) {
    const Y = this.Y(y), a = o.x0 != null ? this.X(o.x0) : 0, b = o.x1 != null ? this.X(o.x1) : this.w, c = this.c;
    if (this.coCanh) { this.pd(a - 16, Y, b + 16, Y, { w: 2, mo: .85 }); return; }
    c.save(); c.beginPath(); c.rect(a, Y, b - a, o.day ?? 12); c.clip();
    c.strokeStyle = this.m('nhat'); c.globalAlpha = .55; c.lineWidth = 1; c.beginPath();
    for (let x = a - 14; x < b + 14; x += 9) { c.moveTo(x + 10, Y); c.lineTo(x, Y + 11); }
    c.stroke(); c.restore();
    this.pd(a, Y, b, Y, { w: 2 });
  }
  /* mặt nước gợn sóng, tính theo điểm ảnh */
  nuoc(x0, x1, y0, y1, o = {}) {
    const c = this.c, A = o.song ?? 2.5, t = (o.t || 0) * 2;
    c.beginPath(); c.moveTo(x0, y1);
    for (let x = x0; x <= x1; x += 6) c.lineTo(x, y0 + A * Math.sin(x / 22 + t) + A * .5 * Math.sin(x / 9 - t * 1.4));
    c.lineTo(x1, y1); c.closePath(); c.fillStyle = this.m('v-nuoc'); c.globalAlpha = o.mo ?? .75; c.fill(); c.globalAlpha = 1;
    c.beginPath(); for (let x = x0; x <= x1; x += 6) { const y = y0 + A * Math.sin(x / 22 + t) + A * .5 * Math.sin(x / 9 - t * 1.4); x === x0 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.strokeStyle = this.m('q-v'); c.lineWidth = 1.8; c.stroke();
  }
  loxo(x1, y1, x2, y2, o = {}) {
    const n = o.n || 9, a = o.a || 7, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = [[x1, y1]];
    for (let i = 0; i <= n * 2; i++) { const t = .1 + .8 * i / (n * 2), s = i === 0 || i === n * 2 ? 0 : (i % 2 ? 1 : -1) * a; p.push([x1 + ux * L * t - uy * s, y1 + uy * L * t + ux * s]); }
    p.push([x2, y2]); this.pn(p, { c: o.c || 'muc', w: o.w || 1.6 });
  }
  /* lực kế treo dọc: đầu trên (x,y), dài L, kim chỉ tỉ lệ q (0..1) */
  lucke(x, y, L, q, so_, o = {}) {
    const w = o.w || 26, b = L * .74, z = 12 + kep(q, 0, 1) * (b - 34);
    this.pd(x, y - 8, x, y, {}); this.ph(x - w / 2, y, w, b, { to: 'nen', c: 'muc', bo: 6 });
    this.loxo(x, y + 2, x, y + z, { n: 7, a: w * .24 });
    for (let i = 0; i <= 5; i++) this.pd(x + w / 2 - 8, y + 12 + i * (b - 34) / 5, x + w / 2 - 2, y + 12 + i * (b - 34) / 5, { w: 1.2, c: 'nhat' });
    this.pd(x - w / 2 + 4, y + z, x + w / 2 - 4, y + z, { c: 'do', w: 3 });
    this.pd(x, y + z, x, y + L, { w: 1.8 });
    if (so_ != null) this.chu(so_, x + w / 2 + 8, y + z, { can: 'left', dam: 700, co: 15 });
    return y + L;
  }
  /* đồng hồ hiện số kiểu bảy vạch */
  led(x, y, s, H = 26, o = {}) {
    const B = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcfgd', '-': 'g' };
    const w = H * .52, gap = H * .2; let W = 0;
    for (const ch of s) W += ch === ',' || ch === '.' ? gap * 1.1 : ch === ' ' ? w * .6 : w + gap;
    const x0 = o.can === 'left' ? x : o.can === 'right' ? x - W - 18 : x - W / 2 - 9;
    this.ph(x0, y - H / 2 - 8, W + 18, H + 16, { to: '#1a0d10', c: 'muc', bo: 7 });
    let q = x0 + 9 + gap / 2; const c = this.c; c.strokeStyle = '#ff4b3e'; c.lineWidth = H * .11; c.lineCap = 'round';
    for (const ch of s) {
      if (ch === ',' || ch === '.') { c.fillStyle = '#ff4b3e'; c.beginPath(); c.arc(q + gap * .1, y + H / 2, H * .075, 0, 7); c.fill(); q += gap * 1.1; continue; }
      if (ch === ' ') { q += w * .6; continue; }
      const t = y - H / 2, g = y, b = y + H / 2, l = q, r = q + w, e = H * .07;
      const V = { a: [l + e, t, r - e, t], b: [r, t + e, r, g - e], c: [r, g + e, r, b - e], d: [l + e, b, r - e, b], e: [l, g + e, l, b - e], f: [l, t + e, l, g - e], g: [l + e, g, r - e, g] };
      for (const v of B[ch] || '') { c.beginPath(); c.moveTo(V[v][0], V[v][1]); c.lineTo(V[v][2], V[v][3]); c.stroke(); }
      q += w + gap;
    }
    return W + 18;
  }
  /* hệ trục có kẻ ô và ghi số; le = lề [trên, phải, dưới, trái]. Trả về tung độ của trục hoành */
  truc(xa, xb, ya, yb, o = {}) {
    const k = this, c = this.c, le = o.le || [24, 16, 30, 50];
    k.khung(xa, xb, ya, yb, { deu: false, le });
    const W = k.X(xb) - k.X(xa), H = k.Y(ya) - k.Y(yb), day = k.Y(ya);
    const bx = o.bx || dep((xb - xa) / kep(W / 62, 2.5, 9)), by = o.by || dep((yb - ya) / kep(H / 40, 2, 6)), nx = o.nx || 5, ny = o.ny || 5;
    /* số thứ tự các vạch nằm trong khoảng a..b, sai số tính theo bước vạch để khoảng rất nhỏ cũng không lặp mãi */
    const vach = (a, b, d) => { const i0 = Math.ceil(a / d - 1e-9), i1 = Math.floor(b / d + 1e-9); return i1 - i0 < 400 ? Array.from({ length: Math.max(0, i1 - i0 + 1) }, (_, j) => i0 + j) : []; };
    c.lineWidth = 1; c.strokeStyle = k.m('ke'); c.beginPath();
    for (const i of vach(xa, xb, bx / nx)) { const p = Math.round(k.X(i * bx / nx)) + .5; c.moveTo(p, day); c.lineTo(p, k.Y(yb)); }
    for (const i of vach(ya, yb, by / ny)) { const p = Math.round(k.Y(i * by / ny)) + .5; c.moveTo(k.X(xa), p); c.lineTo(k.X(xb), p); }
    c.stroke(); c.strokeStyle = k.m('ke2'); c.beginPath();
    const nhan = [], cx = o.x ? k.rongChu(o.x, 13, 600) + 15 : 20;
    for (const i of vach(xa, xb, bx)) { const p = Math.round(k.X(i * bx)) + .5; c.moveTo(p, day); c.lineTo(p, k.Y(yb)); const t = soVach(i * bx, bx); if (p + k.rongChu(t, 13, 400) / 2 < k.X(xb) + le[1] - cx) nhan.push([t, p, day + 15, 'center']); }
    for (const i of vach(ya, yb, by)) { const p = Math.round(k.Y(i * by)) + .5; c.moveTo(k.X(xa), p); c.lineTo(k.X(xb), p); nhan.push([soVach(i * by, by), k.X(xa) - 7, p, 'right']); }
    c.stroke();
    k.dangTruc = true; for (const [t, x, y, can] of nhan) k.chu(t, x, y, { co: 13, c: 'nhat', can, dam: 400 }); k.dangTruc = false;
    const y0 = ya <= 0 && yb >= 0 ? 0 : ya;
    k.pd(k.X(xa), k.Y(y0), k.X(xb), k.Y(y0), { w: 1.6 }); k.pd(k.X(xa), day, k.X(xa), k.Y(yb), { w: 1.6 });
    if (o.y) k.chu(o.y, Math.max(6, k.X(xa) - 44), k.Y(yb) - 15, { co: 13, can: 'left', dam: 600 });
    if (o.x) k.chu(o.x, k.X(xb) + le[1] - 8, day + 15, { co: 13, can: 'right', dam: 600 });
    return y0;
  }
  /* cung chỉ góc: tâm điểm ảnh, từ góc a đến b (độ, dương ngược kim đồng hồ) */
  goc(x, y, r, a, b, nhan, o = {}) {
    const c = this.c; c.beginPath(); c.arc(x, y, r, -a * Math.PI / 180, -b * Math.PI / 180, b > a); this._net({ c: o.c || 'nhat', w: 1.6 });
    if (nhan) { const g = (a + b) / 2 * Math.PI / 180; this.chu(nhan, x + Math.cos(g) * (r + (o.cach || 18)), y - Math.sin(g) * (r + (o.cach || 14)), { co: 14, dam: 600 }); }
  }
}
VL.Ve = Ve;

/* ================= ĐỒ THỊ ================= */
/* g = {ten, x:'t (s)', y:'v (m/s)', s:[{ten, c, d:[[x,y]...], to, dut}], diem:[{x,y,c,ten}], doc:[{x,ten}], ngang:[{y,ten}], xr, yr} */
const doThi = (k, g, chi) => {
  const c = k.c;
  let xa = g.xr?.[0] ?? 0, xb = g.xr?.[1] ?? -1e99, ya = g.yr?.[0] ?? 0, yb = g.yr?.[1] ?? -1e99;
  if (!g.xr || !g.yr) for (const s of g.s) for (const [x, y] of s.d) {
    if (!g.xr) { xb = Math.max(xb, x); xa = Math.min(xa, x); }
    if (!g.yr && isFinite(y)) { yb = Math.max(yb, y); ya = Math.min(ya, y); }
  }
  if (!g.yr) for (const n of g.ngang || []) { yb = Math.max(yb, n.y); ya = Math.min(ya, n.y); }
  if (!(xb - xa > 1e-9)) xb = xa + 1;
  if (!(yb - ya > 1e-9)) { ya = Math.min(ya, 0); yb = ya + 1; }
  if (!g.yr) { yb += (yb - ya) * .08; if (ya < 0) ya -= (yb - ya) * .06; }
  const y0 = k.truc(xa, xb, ya, yb, { x: g.x, y: g.y, bx: g.bx, nx: g.nx });
  c.save(); c.beginPath(); c.rect(k.X(xa) - 2, k.Y(yb) - 8, k.X(xb) - k.X(xa) + 10, k.Y(ya) - k.Y(yb) + 12); c.clip();
  for (const s of g.s) {
    if (s.d.length < 2) continue;
    if (s.to) { const p = s.d.map(([x, y]) => [k.X(x), k.Y(y)]); k.pn([[p[0][0], k.Y(y0)], ...p, [p[p.length - 1][0], k.Y(y0)]], { to: s.c, w: 0, mo: .16, kin: true }); }
    if (s.cham) for (const [x, y] of s.d) k.pt(k.X(x), k.Y(y), 4.5, { to: s.c, c: 'nen', w: 1.5 });
    else k.n(s.d, { c: s.c, w: 2.2, dut: s.dut });
  }
  for (const n of g.ngang || []) k.pd(k.X(xa), k.Y(n.y), k.X(xb), k.Y(n.y), { c: n.c || 'do', w: 1.4, dut: [6, 5] });
  for (const n of g.doc || []) k.pd(k.X(n.x), k.Y(ya), k.X(n.x), k.Y(yb), { c: n.c || 'nhat', w: 1.4, dut: [6, 5] });
  c.restore();
  for (const n of g.ngang || []) if (n.ten) k.chu(n.ten, k.X(xb) - 4, k.Y(n.y) - 9, { co: 13, can: 'right' });
  for (const n of g.doc || []) if (n.ten) k.chu(n.ten, k.X(n.x) + 5, k.Y(yb) + 10, { co: 13, can: 'left' });
  for (const p of g.diem || []) { if (p.x < xa || p.x > xb) continue; k.pt(k.X(p.x), k.Y(p.y), 5.5, { to: p.c || 'tim', c: 'nen', w: 2 }); if (p.ten) k.chu(p.ten, k.X(p.x) + (p.x > (xa + xb) / 2 ? -9 : 9), k.Y(p.y) - 12, { co: 13, dam: 600, kq: true, can: p.x > (xa + xb) / 2 ? 'right' : 'left' }); }
  /* di chuột hoặc chạm để đọc số */
  if (chi != null && !k.mini) {
    const x = kep(k.iX(chi), xa, xb); let y = 34; const ra = [];
    for (const s of g.s) { let b = null, m = 1e99; for (const q of s.d) { const e = Math.abs(q[0] - x); if (e < m) { m = e; b = q; } } if (b) ra.push([s, b]); }
    if (ra.length) {
      const X = k.X(ra[0][1][0]); k.pd(X, k.Y(ya), X, k.Y(yb), { c: 'nhat', w: 1 });
      const phai = X < k.w / 2; k.chu(`${g.x.split(' ')[0]} = ${so(ra[0][1][0], 2)}`, X + (phai ? 9 : -9), y - 12, { co: 13, dam: 600, can: phai ? 'left' : 'right' });
      for (const [s, b] of ra) { k.pt(k.X(b[0]), k.Y(b[1]), 4.5, { to: s.c, c: 'nen', w: 2 }); y += 17; k.chu(`${s.ten ? s.ten + ': ' : ''}${so(b[1], 2)}`, X + (phai ? 9 : -9), y - 12, { co: 13, can: phai ? 'left' : 'right' }); }
    }
  }
};
VL.doThi = doThi;

/* ================= GẮN MÔ PHỎNG VÀO TRANG ================= */
/* rieng(p): số mặc định riêng của tình huống p[che]; số được đưa sẵn (dat) luôn thắng */
const macDinh = (d, dat = {}) => { const p = {}; for (const k in d.p) p[k] = d.p[k][1]; return { ...p, ...d.rieng?.({ ...p, ...dat }), ...dat }; };
const taoS = d => {
  const S = { p: macDinh(d), mien() {}, ban() {}, rung() {}, keu() {}, sau: () => 0, t: 0, chay: false, xong: false, toc: 1, log: {}, d, loi: null };
  S.luu = (k, x, y) => { const a = S.log[k] || (S.log[k] = []); a.push([x, y]); if (a.length > 2400) S.log[k] = a.filter((_, i) => i % 2 === 0 || i === a.length - 1); };
  S.noi = (chu, kieu = '') => { S.loi = chu ? [chu, kieu] : null; };
  S.lai = () => veLai(S);
  S.het = (chu, kieu) => { S.chay = false; S.xong = true; if (chu) S.noi(chu, kieu); };
  return S;
};
/* đặt lại từ đầu, giữ thông số đang có */
const veLai = S => { S.t = 0; S.xong = false; S.log = {}; S.loi = null; S.no = 0; S.xoaHat?.(); S.d.khoi?.(S); };

/* ảnh thu nhỏ: chạy thử vài giây rồi vẽ một khung */
VL.anhMP = (cv, id) => {
  const d = VL.sims[id], S = taoS(d), k = new Ve(cv, true);
  S.p = macDinh(d, d.anh?.p); veLai(S);
  const T = d.anh?.t || 0, dt = typeof d.dt === 'function' ? d.dt(S) : d.dt || 1 / 240;
  if (d.buoc) { S.chay = true; for (let t = 0, i = 0; t < T && S.chay && i < 60000; t += dt, i++) { d.buoc(S, dt); S.t += dt; } }
  k.bat(); d.ve(S, k);
};

/* một con số trong dòng chữ: 1 500 hoặc 7,5 hoặc 2,00·10⁻⁴ */
const SO = /(?<![\d,.])[-−]?(?:\d{1,3}(?:[\u00a0\u202f ]\d{3})+|\d+)(?:,\d+)?(?:·10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/g, MU = '⁰¹²³⁴⁵⁶⁷⁸⁹', DON_VI = /(?<!\p{L})(?:km\/h|m\/s²?|N·m|kg\/m³|kg|km|cm|mm|ms|kN|MN|giờ|phút)(?!\p{L})/gu;
const doc1 = s => { const [a, b] = s.split('·10'); return VL.docSo(a) * (b ? 10 ** +b.replace('⁻', '-').replace(/[^-]/g, x => MU.indexOf(x)) : 1); };

/* o.gon: nằm trong một câu hỏi hay một dạng bài. o.kin: câu chưa làm xong, nên bảng tính đóng sẵn và số nào trùng đáp án (o.dap) hiện thành "?"
   tới khi bấm "Hiện số", làm được trong mô phỏng, hoặc trả lời đúng câu hỏi */
VL.gan = (cho, id, dat = {}, o = {}) => {
  const d = VL.sims[id], S = taoS(d);
  const cv = h('canvas', { role: 'img', 'aria-label': `Mô phỏng ${d.ten}. ${d.mo}`, tabindex: 0 });
  const k = new Ve(cv); k.moi = true; S.k = k;
  /* hạt bụi, tia nước, pháo giấy; rung hình khi va chạm; tiếng động */
  VL.taoHat(S); let rung = 0, keuCuoi = 0;
  S.rung = m => { if (!VL.itDong) rung = Math.min(14, Math.max(rung, m)); };
  S.keu = (ten, x = {}) => { if (trongManHinh) VL.am?.keu(ten, { ...x, cao: (x.cao || 1) * S.toc ** .3 }); };
  const noiGoc = S.noi, hetGoc = S.het;
  S.noi = (chu, kieu = '') => { const moi = chu && S.loi?.[0] !== chu, gio = performance.now(); noiGoc(chu, kieu); if (moi && kieu && gio - keuCuoi > 1200) { keuCuoi = gio; S.keu(kieu, { tre: .12 }); } };
  let luc = 0; S.sau = () => S.xong ? k.tg - luc : 0; /* đã xong được bao nhiêu giây, để vật nảy, lăn, người vẫy tay sau khi mô phỏng dừng */
  S.het = (chu, kieu) => { hetGoc(chu, kieu); luc = k.tg; if (kieu === 'dat') for (const [x, g] of [[.12, 62], [.88, 118]]) S.ban('giay', x * k.w, k.h * .74, { px: true, huong: g, n: 24 }); };
  /* dòng trạng thái dưới hình: có sẵn chỗ từ đầu nếu mô phỏng này có lúc báo kết quả */
  const coBao = !!d.moi || !d.tinh && Object.values(d).some(f => typeof f === 'function' && /S\.(noi|het)\((?!\))/.test(f));
  const bao = h('p.mp-bao', { 'aria-live': 'polite' });
  const san = h('div.mp-san', cv, bao);
  const thanh = h('div.mp-thanh'), doc = h('dl.mp-doc'), chinh = h('div.mp-chinh'), toan = h('div.mp-toan'), vung = h('div.mp-do'), thu = h('div.mp-thu');
  const uid = 'mp' + Math.random().toString(36).slice(2, 7);
  /* che số đề hỏi */
  let dap = o.kin && o.dap?.length ? o.dap : null, coChe = false, daDung = false, baoDau = '';
  const giau = (s, hinh, dv = '') => {
    s = String(s); if (!dap) return s;
    /* số đứng một mình trên hình (vạch thước, mốc đường) thì để nguyên, trừ số lớn ghi cạnh đồ thị */
    if (hinh && !/[=±≈]|\p{L}{2}/u.test(s.replace(DON_VI, ' ')) && !/^\s*\d{1,3}([\u00a0\u202f ]\d{3})+\s*$/.test(s)) return s;
    return s.replace(SO, (m, vt) => { const x = doc1(m), u = dv.split(' ')[0] || s.slice(vt + m.length).match(/^[\u00a0\u202f ]?([\p{L}°%][\p{L}°%·/²³]*)/u)?.[1]; return dap.some(([y, w]) => Math.abs(x - y) <= Math.abs(y) * 1e-6 && (!u || !w || u === w)) ? '?' : m; });
  };
  /* số đứng yên mới che, số đang chạy lướt qua đáp án thì để nguyên cho khỏi nháy. so_khung đếm số lần vẽ: h là hình, d là ô số, g là đồ thị */
  const lau = new Map(), so_khung = { h: 0, d: 0, g: 0 };
  const cheLau = (loai, khoa, s, hinh, dv) => {
    const moi = giau(s, hinh, dv); s = String(s); if (moi === s) return s;
    const f = so_khung[loai]; let a = lau.get(loai + khoa);
    if (!a || a.f < f - 1 || a.s !== s) lau.set(loai + khoa, a = { s, n: 0, che: false }); else if (a.f !== f) a.n++;
    a.f = f; if (!S.chay || a.n > 8 || f < 4) a.che = coChe = true;
    return a.che ? moi : s;
  };
  k.che = dap && ((s, hinh) => cheLau('h', s, s, hinh));
  const hien = () => { if (!dap) return; dap = k.che = null; oChe.hidden = true; for (const x of cacDo) x.k.che = null; ve(); yeuCau(); };
  const oChe = h('p.mp-che', { hidden: true }, h('span', { html: 'Dấu <b>?</b> là số đề hỏi, đang che để bạn tự tính trước.' }), h('button.nut', { type: 'button', onclick: hien }, 'Hiện số'));
  let moToan = !o.kin;
  const nToan = moToan ? null : h('button.nut', { type: 'button', 'aria-expanded': false, onclick: () => { moToan = !moToan; toan.hidden = !moToan; nToan.setAttribute('aria-expanded', moToan); } }, 'Cách tính với số này');
  let raf = 0, truoc = 0, het = false;

  /* --- thông số --- */
  const o_ = {};
  const dongBo = () => {
    for (const key in o_) {
      const r = o_[key]; r.cap(S.p[key]); r.e.hidden = !!d.an?.[key]?.(S.p);
      const t = !r.e.hidden && d.nhan?.[key]?.(S.p); if (t && r.ten !== t) { r.e.querySelector('label').innerHTML = mdi(r.ten = t); }
    }
  };
  const doi = (key, v) => {
    S.p[key] = v;
    if (d.hien?.includes(key)) { /* chỉ đổi cách hiển thị */ } else if (d.doi) d.doi(S, key); else if (!d.song) { const c = S.chay; veLai(S); S.chay = false; if (c && d.giuChay) S.chay = true; }
    if (key === d.che) datCao();
    dongBo(); nutChay(); ve();
  };
  S.dat = (key, v) => { const c = d.p[key]; if (typeof v === 'number' && c.length > 3) { v = kep(v, o_[key]?.min ?? c[2], o_[key]?.max ?? c[3]); const b = S.bd[key] || c[4]; v = kep(Math.round(v / b) * b, Math.min(v, o_[key]?.min ?? c[2]), Math.max(v, o_[key]?.max ?? c[3])); v = +v.toFixed(6); } if (S.p[key] !== v) { if (typeof v === 'number') VL.am?.tik((v - (o_[key]?.min ?? c[2])) / ((o_[key]?.max ?? c[3]) - (o_[key]?.min ?? c[2]) || 1)); doi(key, v); } };
  S.mien = (key, mn, mx, b) => { const r = o_[key]; if (!r?.sl) return; r.goc = [mn, mx]; r.min = mn; r.max = mx; r.sl.min = mn; r.sl.max = mx; if (b) { r.sl.step = b; S.bd[key] = b; } };
  S.bd = {};
  const themO = key => {
    const c = d.p[key], id_ = `${uid}-${key}`;
    if (typeof c[1] === 'boolean') {
      const i = h('input', { type: 'checkbox', id: id_, onchange: () => doi(key, i.checked) });
      return { e: h('label.bat', { for: id_ }, i, h('span', { html: mdi(c[0]) })), cap: v => { i.checked = v; } };
    }
    if (typeof c[2] === 'object') {
      if (key === d.che) {
        const nut = Object.entries(c[2]).map(([v, t]) => h('button', { type: 'button', onclick: () => doi(key, v), 'data-v': v }, t));
        const hang = h('div.phan.cuon.rong', { role: 'group', 'aria-label': c[0] }, nut); let cu = null;
        /* màn hình hẹp thì hàng thẻ dài hơn khung: tự cuộn ngang cho thấy thẻ đang chọn */
        const toi = () => { const b = nut.find(b => b.dataset.v === cu); if (b && hang.scrollWidth > hang.clientWidth + 2) { const dich = b.offsetLeft - hang.offsetLeft - (hang.clientWidth - b.offsetWidth) / 2; hang.scrollTo({ left: Math.max(0, dich), behavior: VL.itDong ? 'auto' : 'smooth' }); } };
        const xem = new ResizeObserver(() => toi()); xem.observe(hang); xem.observe(nut.at(-1)); /* đổi bề rộng, hay phông chữ vừa tải xong */
        return { e: hang, cap: v => { nut.forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); if (v !== cu) { cu = v; toi(); } } };
      }
      const s = h('select', { id: id_, onchange: () => doi(key, s.value) }, Object.entries(c[2]).map(([v, t]) => h('option', { value: v }, t)));
      return { e: h('div.o', h('label', { for: id_, html: mdi(c[0]) }), s), cap: v => { s.value = v; } };
    }
    const [nhan, , mn, mx, b, dv] = c;
    /* số gõ tay được vượt thanh trượt tới 10 lần; góc, phần trăm và số lần đếm thì giữ trong khoảng cho phép */
    const dem = dv === 'lần' || dv === 'vòng', chat = dem || dv === '°' || dv === '%';
    const r = { min: mn, max: mx, goc: [mn, mx] };
    const goTay = v => { const [a, z] = r.goc; return kep(dem ? Math.round(v) : v, chat ? a : a < 0 ? a * 10 : a / 10, chat ? z : z * 10); };
    const sl = h('input', { type: 'range', min: mn, max: mx, step: b, id: id_, oninput: () => { VL.am?.tik((sl.value - r.min) / (r.max - r.min || 1)); doi(key, +sl.value); } });
    const tk = v => { sl.style.setProperty('--pt', (v - r.min) / (r.max - r.min) * 100 + '%'); };
    const n = h('input', { type: 'text', inputmode: 'decimal', id: id_ + '-so', 'aria-label': nhan.replace(/\$|\\/g, ''), onchange: () => { let v = VL.docSo(n.value); if (isFinite(v)) { v = goTay(v); r.min = Math.min(r.min, v); r.max = Math.max(r.max, v); sl.min = r.min; sl.max = r.max; doi(key, v); } n.value = so(S.p[key], 4); } });
    const e = h('div.o', h('label', { for: id_, html: mdi(nhan) }), h('span.gt', n, dv ? h('span', { html: mdi(dv) }) : null), sl);
    r.e = e; r.sl = sl;
    r.cap = v => { if (v < r.min || v > r.max) { r.min = Math.min(r.min, v); r.max = Math.max(r.max, v); sl.min = r.min; sl.max = r.max; } sl.value = v; tk(v); if (document.activeElement !== n) n.value = so(v, 4); n.style.width = Math.max(4.6, n.value.length + 2) + 'ch'; };
    return r;
  };
  let che = null;
  for (const key in d.p) { o_[key] = themO(key); if (key === d.che) che = o_[key].e; else chinh.append(o_[key].e); }

  /* --- thanh điều khiển --- */
  const nC = h('button.nut.chinh', { type: 'button', onclick: () => { if (S.xong) { veLai(S); S.chay = true; } else S.chay = !S.chay; if (S.chay) d.batDau?.(S); nutChay(); yeuCau(); } });
  const nL = h('button.nut', { type: 'button', onclick: () => { veLai(S); S.chay = !!d.song; nutChay(); ve(); yeuCau(); } }, VL.ic('lai'), 'Đặt lại');
  const nutChay = () => { nC.replaceChildren(VL.ic(S.chay ? 'dung' : S.xong ? 'lai' : 'chay'), S.chay ? 'Dừng' : S.xong ? (d.nut || 'Chạy') + ' lại' : S.t > 0 ? 'Tiếp tục' : d.nut || 'Chạy'); };
  if (!d.tinh) {
    thanh.append(nC, nL);
    if (d.toc !== false) {
      const muc = d.toc || [.1, .25, .5, 1, 2];
      const nut = muc.map(v => h('button', { type: 'button', 'aria-pressed': v === 1, onclick: () => { S.toc = v; nut.forEach((b, i) => b.setAttribute('aria-pressed', muc[i] === v)); } }, so(v) + '×'));
      thanh.append(h('div.phan', { role: 'group', 'aria-label': 'Tốc độ thời gian' }, nut));
    }
  }
  if (VL.am) thanh.append(VL.am.nut());
  for (const [ten, f] of d.nutThem?.(S) || []) thanh.append(h('button.nut', { type: 'button', onclick: () => { f(S); dongBo(); nutChay(); ve(); yeuCau(); } }, ten));

  /* --- lựa chọn thay đổi theo tình huống: lua(S) trả về [[chữ, việc làm]] --- */
  const oLua = h('div.hang', { hidden: true }); let luaCu = '';
  const capLua = () => {
    if (!d.lua) return;
    const a = d.lua(S).filter(Boolean), s = a.map(x => x[0] + (x[2] || '')).join('|'); oLua.hidden = !a.length;
    if (s === luaCu) return; luaCu = s;
    oLua.replaceChildren(...a.map((x, i) => h('button.nut' + (x[2] ? '.' + x[2] : ''), { type: 'button', onclick: () => { d.lua(S).filter(Boolean)[i]?.[1](); dongBo(); nutChay(); ve(); yeuCau(); } }, h('span', { html: mdi(x[0]) }))));
  };
  /* --- số đọc, công thức, đồ thị --- */
  const oBang = h('div.cuon', { hidden: true }); let bangCu = '';
  const capBang = () => {
    const b = d.bang?.(S); oBang.hidden = !b; if (!b) return;
    const s = `<table class="bang">${b.ten ? `<caption>${mdi(b.ten)}</caption>` : ''}<thead><tr>${b.dau.map(x => `<th scope="col">${mdi(String(x))}</th>`).join('')}</tr></thead><tbody>${b.hang.map(r => `<tr>${r.map((x, i) => i ? `<td>${mdi(String(x))}</td>` : `<th scope="row">${mdi(String(x))}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (s !== bangCu) oBang.innerHTML = bangCu = s;
  };
  const oDoc = [];
  const capDoc = () => {
    const a = d.doc?.(S) || []; so_khung.d++;
    while (oDoc.length < a.length) { const t = h('dt'), v = h('dd'), s = h('small'); const so_ = document.createTextNode(''); v.append(so_, ' ', s); const e = h('div', t, v); doc.append(e); oDoc.push({ e, t, so_, s, c: [] }); }
    oDoc.forEach((x, i) => {
      x.e.hidden = i >= a.length; if (i >= a.length) return;
      const [t, v, dv = ''] = a[i];
      if (x.c[0] !== t) x.t.innerHTML = mdi(x.c[0] = t);
      const v2 = cheLau('d', i, v, false, dv); if (x.c[1] !== v2) x.so_.nodeValue = x.c[1] = v2;
      if (x.c[2] !== dv) x.s.textContent = x.c[2] = dv;
    });
    doc.hidden = !a.length;
  };
  let toanCu = '', toanLuc = 0, toanHen = 0;
  const capToan = () => {
    const a = (d.toan?.(S) || []).filter(Boolean), s = JSON.stringify(a);
    if (s === toanCu) return;
    const now = performance.now();
    if (now - toanLuc < 90) { clearTimeout(toanHen); toanHen = setTimeout(capToan, 100); return; }
    toanCu = s; toanLuc = now;
    toan.innerHTML = a.map(([n, f]) => `<div class="dong"><span>${mdi(n)}</span>${f ? `<div class="cuon">${VL.tex(f, true)}</div>` : ''}</div>`).join('');
    toan.hidden = !a.length || !moToan; if (nToan) nToan.hidden = !a.length;
  };
  const cacDo = [];
  const capDo = () => {
    const a = (d.dothi?.(S) || []).filter(Boolean);
    while (cacDo.length < a.length) {
      const i_ = cacDo.length + ':';
      const c2 = h('canvas'), cap = h('figcaption'), f = h('figure', cap, c2), x = { f, cap, k: new Ve(c2), chi: null, c: '' }; x.k.che = dap && ((s, hinh) => cheLau('g', i_ + s, s, hinh));
      c2.addEventListener('pointermove', e => { x.chi = e.offsetX; if (!raf) veDo(); });
      c2.addEventListener('pointerdown', e => { x.chi = e.offsetX; if (!raf) veDo(); });
      c2.addEventListener('pointerleave', () => { x.chi = null; if (!raf) veDo(); });
      vung.append(f); cacDo.push(x);
    }
    cacDo.forEach((x, i) => {
      x.f.hidden = i >= a.length; if (i >= a.length) return;
      const g = a[i], co = g.ten + (g.s.length > 1 ? g.s.map(s => s.ten + s.c).join() : '');
      if (co !== x.c) { x.c = co; x.cap.replaceChildren(h('span', { html: mdi(g.ten) }), ...(g.s.length > 1 ? g.s.filter(s => s.ten).map(s => h('i', { style: `--m:var(--${s.c})` }, h('span', { html: mdi(s.ten) }))) : [])); x.k.cv.setAttribute('aria-label', g.ten); }
      x.g = g;
    });
    vung.hidden = !a.length;
    veDo();
  };
  const veDo = () => { so_khung.g++; for (const x of cacDo) if (!x.f.hidden && x.g) { x.k.bat(); doThi(x.k, x.g, x.chi); } };
  let baoCu = null;
  const capBao = () => {
    const l = S.loi, moi = typeof d.moi === 'function' ? d.moi(S) : d.moi;
    const t = l ? l[0] : !coBao ? '' : d.tinh || d.song ? moi || '' : S.chay ? 'Đang chạy…' : S.xong ? 'Đã chạy xong.' : S.t > 0 ? 'Đang dừng. Bấm “Tiếp tục” để chạy nốt.' : moi || `Bấm “${d.nut || 'Chạy'}” để xem kết quả.`;
    const kieu = l ? 'mp-bao ' + (l[1] || 'tin') : 'mp-bao'; if (!daDung) baoDau = t;
    if (dap && l?.[1] === 'dat' && t !== baoDau) { hien(); return; } /* làm được trong mô phỏng thì thôi che */
    if (baoCu === kieu + t) return; baoCu = kieu + t;
    const t2 = giau(t); if (t2 !== String(t)) coChe = true; bao.className = kieu; bao.innerHTML = mdi(t2); bao.hidden = !coBao && !l;
  };

  /* --- vòng lặp --- */
  const veHinh = () => { so_khung.h++; k.lech = rung > .3 ? [rung * Math.sin(k.tg * 71), rung * Math.cos(k.tg * 57)] : null; k.bat(); k.daHat = false; d.ve(S, k); if (!k.daHat) k.hat(S); };
  const ve = () => {
    if (het || !cv.isConnected) return;
    veHinh(); capDoc(); capBao(); capToan(); capBang(); capLua(); capDo(); oChe.hidden = !dap || !coChe;
  };
  const khungHinh = now => {
    raf = 0; if (het) return;
    /* không chạy thì cảnh nền vẫn sống (mây, cỏ, chim) nhưng chỉ cần khoảng 30 hình một giây */
    const ranh = !S.chay && !k.dangKeo && !S.hat_.length && rung < .3 && !canVe;
    if (ranh && now - truoc < 30) { raf = requestAnimationFrame(khungHinh); return; }
    const thuc = Math.min(.05, Math.max(0, (now - truoc) / 1000)); truoc = now; canVe = false;
    if (!VL.itDong) k.tg += thuc * (S.chay ? Math.min(1, S.toc * 1.4) : 1);
    rung *= Math.exp(-thuc * 9); S.chuyenHat(thuc * (S.chay ? Math.min(1.5, S.toc) : S.xong || d.tinh || k.dangKeo || !S.t ? 1 : 0), k);
    if (S.chay && d.buoc) {
      /* S.no: thời gian thật chưa dùng tới; tl: một giây thật ứng với mấy giây trong mô phỏng */
      S.no = (S.no || 0) + thuc * S.toc; let n = 0;
      for (; n < 5000; n++) { const dt = typeof d.dt === 'function' ? d.dt(S) : d.dt || 1 / 240, gia = dt / (typeof d.tl === 'function' ? d.tl(S) : d.tl || 1); if (S.no < gia) break; d.buoc(S, dt); S.t += dt; S.no -= gia; if (!S.chay) { S.no = 0; break; } }
      if (n >= 5000) S.no = 0;
      if (!S.chay) nutChay();
    }
    if (S.chay && trongManHinh) { d.am?.(S, nenAm); if (!d.song) tiengCanh(thuc); }
    if (ranh) { if (cv.isConnected) veHinh(); } else ve();
    if (S.chay || k.dangKeo || S.hat_.length || rung > .3 || (!VL.itDong && trongManHinh && (k.coCanh || k.moi && k.tays.length))) { if (!raf) raf = requestAnimationFrame(khungHinh); }
  };
  /* tiếng kéo dài (gió, động cơ, nước chảy): khai báo lại ở mỗi khung hình, ngừng khai báo là tự tắt */
  const nenAm = (ten, to = 1, cao = 1) => VL.am?.nen(uid + ten, ten, to, cao * S.toc ** .3);
  /* cảnh ngoài trời: thỉnh thoảng chim kêu ban ngày, dế kêu ban đêm */
  let choKeu = 1 + Math.random() * 3; const tiengCanh = dt => { if (!NGOAI_TROI.test(k.tenCanh) || (choKeu -= dt) > 0) return; choKeu = (k.toi ? 2 : 4) + Math.random() * 4; VL.am?.keu(k.toi ? 'de' : 'chim', { to: .55 }); };
  let canVe = false;
  const yeuCau = () => { canVe = true; if (!raf && !het) { raf = requestAnimationFrame(khungHinh); } };
  S.yeuCau = yeuCau;
  let trongManHinh = true;
  const io = new IntersectionObserver(e => { trongManHinh = e[e.length - 1].isIntersecting; if (trongManHinh) { truoc = performance.now(); yeuCau(); } });
  io.observe(cv);

  /* --- kéo trên hình --- */
  const tim = (x, y) => { let b = null, m = 34; for (const t of k.tays) { const e = Math.hypot(t.x - x, t.y - y) - (t.o.r || 0); if (e < m) { m = e; b = t; } } return b; };
  const viTri = e => { const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return [p.clientX - r.left, p.clientY - r.top]; };
  cv.addEventListener('touchstart', e => { if (tim(...viTri(e))) e.preventDefault(); }, { passive: false });
  cv.addEventListener('pointerdown', e => {
    const [x, y] = viTri(e), t = tim(x, y);
    if (!t) { d.cham?.(S, k, x, y); ve(); yeuCau(); return; }
    k.dangKeo = t.id; k.moi = false; try { cv.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ }
    t.f(k.iX(x), k.iY(y), x, y); dongBo(); yeuCau();
  });
  cv.addEventListener('pointermove', e => {
    const [x, y] = viTri(e);
    if (!k.dangKeo) { cv.style.cursor = tim(x, y) ? 'grab' : d.cham ? 'pointer' : ''; return; }
    const t = k.tays.find(t => t.id === k.dangKeo); if (t) { cv.style.cursor = 'grabbing'; t.f(k.iX(x), k.iY(y), x, y); dongBo(); yeuCau(); }
  });
  const tha = () => { if (k.dangKeo) { const id2 = k.dangKeo; k.dangKeo = null; cv.style.cursor = ''; d.tha?.(S, id2); nutChay(); ve(); yeuCau(); } };
  cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
  cv.addEventListener('keydown', e => { if (e.key === ' ' && !d.tinh) { e.preventDefault(); nC.click(); } else if (d.phim?.(S, e.key, true)) { e.preventDefault(); nutChay(); yeuCau(); } });
  if (d.phim) for (const e of ['keyup', 'blur']) cv.addEventListener(e, v => { d.phim(S, v.key, false); });

  /* --- gợi ý thử --- */
  if (!o.gon && d.thu?.length) {
    const loi = h('p', { hidden: true });
    const dau = Object.keys(dat).length ? [['Về số ban đầu', dat, '']] : []; /* mở từ một câu hỏi thì có nút quay lại số của câu ấy */
    thu.append(h('b', 'Thử xem'), h('div.hang', [...d.thu, ...dau].map(([ten, p, vi, chay]) => h('button.nut', { type: 'button', onclick: () => { nap(p); loi.innerHTML = mdi(vi || ''); loi.hidden = !vi; if (chay) { S.chay = true; d.batDau?.(S); nutChay(); yeuCau(); } } }, h('span', { html: mdi(ten) })))), loi);
  }
  /* mỗi tình huống thử là một bộ số trọn vẹn, không mang theo số của câu hỏi đang mở */
  const nap = p => { S.p = macDinh(d, p); veLai(S); datCao(); S.chay = !!d.song; dongBo(); nutChay(); ve(); yeuCau(); };

  const motNut = thanh.children.length === 1; /* chỉ có nút loa thì để chung hàng với các lựa chọn */
  const than = h('div.mp-than', che,
    h('div.mp-trai', san, motNut ? h('div.mp-cung', oLua, thanh) : [oLua, thanh.children.length ? thanh : null], doc, oChe, oBang, vung),
    h('div.mp-phai', chinh, nToan, toan),
    thu.childNodes.length ? h('div.rong', thu) : null,
    d.gia && !o.gon ? h('p.rong.nhat', { style: 'font-size:14px;max-width:86ch', html: '<b>Mô hình.</b> ' + mdi(d.gia) }) : null);
  for (const e of ['pointerdown', 'keydown', 'input']) than.addEventListener(e, () => { daDung = true; }, true);
  cho.append(h('div.mp', than));
  function datCao() { const W = san.clientWidth || 600; cv.style.height = Math.round(kep(W * (typeof d.cao === 'function' ? d.cao(S, W) : d.cao || .58), 250, d.caoMax || 470)) + 'px'; }
  const ro = new ResizeObserver(() => { datCao(); ve(); }); ro.observe(san);
  VL.nghe.add(ve);
  S.p = macDinh(d, dat); datCao(); veLai(S); S.chay = !!d.song; dongBo(); nutChay();
  ve(); truoc = performance.now(); yeuCau();
  return { S, nap, ve, hien, huy() { het = true; cancelAnimationFrame(raf); clearTimeout(toanHen); ro.disconnect(); io.disconnect(); VL.nghe.delete(ve); d.huy?.(S); } };
};
})();
