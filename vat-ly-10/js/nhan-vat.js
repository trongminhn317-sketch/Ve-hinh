/* Nhân vật, xe cộ, đồ vật và hạt hiệu ứng (bụi, tia nước, khói, pháo giấy) vẽ thêm vào bút vẽ Ve.
   k.nguoi(x, y, H, {dang | goc, f, do_, ao, quan, toc, mu, mat})  chân chạm (x,y), cao H điểm ảnh
     goc: [ngả thân, tay gần, tay xa, chân gần, chân xa], góc đo từ phương thẳng đứng hướng xuống, dương là về phía trước
     do_: bộ quần áo hs (học sinh) | tt (thể thao) | bh (bảo hộ) | ph (phi hành gia) | bo (đồ bơi) | nd (nông dân) | bs (áo thí nghiệm) | cc (lính cứu hoả)
     mat: vui | ngac | dau | nham (nét mặt)
   k.xe(x, y, L, {loai, to, quay, phanh, nhun, lai})  điểm giữa gầm chạm đất, dài L điểm ảnh, đi sang phải */
(() => {
const P = VL.Ve.prototype, { kep } = VL, RAD = Math.PI / 180, HAIPI = Math.PI * 2;

/* chọn màu theo nền sáng (ban ngày) hay tối (ban đêm) */
P.sm = function (sang, toi) { return this.toi ? toi : sang; };

const DANG = {
  dung: [0, [-12, -6], [12, 8], [-7, -5], [7, 5]], day: [24, [78, 92], [70, 96], [-38, -30], [14, -8]], keo: [-20, [66, 84], [74, 88], [26, 8], [-6, -24]],
  nem: [-8, [-150, -100], [60, 80], [-16, -10], [20, 6]], buong: [14, [80, 95], [-40, -20], [-26, -34], [20, 4]],
  ngoi: [4, [44, 78], [38, 70], [86, 2], [80, -2]], lai: [6, [62, 84], [58, 80], [84, 14], [78, 8]], chay: [12, [-60, 20], [50, 120], [48, 4], [-26, -62]],
  roi: [0, [-140, -160], [140, 160], [-22, -12], [22, 12]], khuyu: [26, [40, 70], [34, 62], [52, -34], [46, -38]], gio: [0, [-168, -176], [168, 176], [-7, -5], [7, 5]], ngang: [0, [-90, -90], [90, 90], [-6, -4], [6, 4]],
  om: [10, [40, 100], [36, 96], [-7, -5], [7, 5]], nhao: [48, [70, 60], [60, 50], [70, 4], [64, 0]], chong: [2, [-34, 40], [34, -40], [-9, -6], [9, 6]], mung: [-4, [-150, -170], [150, 172], [-14, -8], [14, 8]]
};
VL.DANG_NGUOI = DANG;
const BO = {
  hs: { ao: ['#ffffff', '#dde6ec'], quan: ['#3b4c80', '#46609a'] }, tt: { ao: ['#ff8b5e', '#d9693c'], quan: ['#38406b', '#44538a'], dui: 1 },
  bh: { ao: ['#ff9d3c', '#dc7d22'], quan: ['#47608a', '#4d6a99'], mu: 'bh', vach: 1 }, ph: { ao: ['#f4f6fb', '#dfe5ee'], quan: ['#e6eaf4', '#cdd6e4'], mu: 'ph', dai: 1 },
  bo: { ao: null, quan: ['#2b63c9', '#3f7ddb'], dui: 1, mu: 'boi' }, nd: { ao: ['#a9713f', '#93643a'], quan: ['#3c3547', '#54506a'], mu: 'non' },
  bs: { ao: ['#ffffff', '#e2eaee'], quan: ['#5b6b8c', '#5a6f98'], dai: 1, vat: 1 }, cc: { ao: ['#d9482b', '#b83d24'], quan: ['#3c3a4a', '#4d4c63'], mu: 'cc', vach: 1, dai: 1 },
  dx: { ao: ['#18a0a0', '#138989'], quan: ['#2a2f48', '#3b4468'], dui: 1, mu: 'dx' }
};

P.nguoi = function (x, y, H, o = {}) {
  const c = this.c, D = DANG[o.dang || 'dung'], f = o.f ? -1 : 1, L = { d: H * .1, t: H * .3, a1: H * .16, a2: H * .16, l1: H * .235, l2: H * .235 };
  const [ng, a, b, p, q] = o.goc || D;
  const di = (Q, g, l) => [Q[0] + f * Math.sin(g * RAD) * l, Q[1] + Math.cos(g * RAD) * l];
  const chan = [p, q].map(v => { const g = di([0, 0], v[0], L.l1); return [g, di(g, v[1], L.l2)]; });
  const thap = Math.max(chan[0][1][1], chan[1][1][1]), hong = o.hong ? [x, y] : [x, y - thap], T = Q => [Q[0] + hong[0], Q[1] + hong[1]];
  const ngt = (ng + (o.nga || 0)) * RAD, vai = [hong[0] + f * Math.sin(ngt) * L.t, hong[1] - Math.cos(ngt) * L.t];
  const dg = (ng + (o.nga || 0) + (o.dau || 0)) * RAD, dau = [vai[0] + f * Math.sin(dg) * L.d * 1.45, vai[1] - Math.cos(dg) * L.d * 1.45];
  const co = [vai[0] + (hong[0] - vai[0]) * .08, vai[1] + (hong[1] - vai[1]) * .08], canh = [a, b].map(v => { const g = di(co, v[0], L.a1); return [co, g, di(g, v[1], L.a2)]; });

  /* quần áo */
  const bo = BO[o.do_ || (o.to ? 'tt' : 'hs')], chon = v => Array.isArray(v) ? this.sm(...v) : v && this.m(v);
  const da = chon(o.da) || this.sm('#f3c69d', '#dba77e'), ao = chon(o.ao || o.to || bo.ao) || da, quan = chon(o.quan || bo.quan), toc = chon(o.toc) || this.sm('#33262b', '#241b22'), giay = chon(o.giay) || this.sm('#584457', '#9aa5b5');
  const muc = this.m(o.c === 'nhat' || !o.c ? 'muc' : o.c), v = kep(H * .013, .75, 2.4), wa = H * .056, wl = H * .076, ro = H > 34;
  const net = (Q, w, m) => { c.beginPath(); c.moveTo(Q[0][0], Q[0][1]); for (let i = 1; i < Q.length; i++) c.lineTo(Q[i][0], Q[i][1]); c.lineWidth = w; c.strokeStyle = m; c.stroke(); };
  const ong = (Q, w, m) => { net(Q, w + 2 * v, muc); net(Q, w, m); };
  const giua = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  c.save(); c.globalAlpha = o.mo ?? 1; c.lineJoin = c.lineCap = 'round';

  const veChan = i => {
    const [g, b2] = chan[i].map(T), ung = [p, q][i][1], bay = o.hong || thap - chan[i][1][1] > H * .03;
    const mat = giua(g, b2, .9);
    if (bo.dui) { ong([hong, g, mat], wl * .86, da); ong([hong, giua(hong, g, .86)], wl * 1.06, quan); } else ong([hong, g, mat], wl, quan);
    if (o.do_ === 'bo') { ong([giua(g, b2, .84), b2], wl * .62, da); return; }
    c.save(); c.translate(b2[0], b2[1]); c.scale(f, 1); if (bay) c.rotate(-kep(ung, -70, 100) * RAD); const s = H * .01; c.beginPath();
    c.moveTo(-4.2 * s, 0); c.lineTo(-4.4 * s, -4.4 * s); c.quadraticCurveTo(0, -6.4 * s, 3.4 * s, -4.2 * s); c.quadraticCurveTo(8.8 * s, -3.4 * s, 9 * s, 0); c.closePath();
    c.fillStyle = giay; c.fill(); c.lineWidth = v; c.strokeStyle = muc; c.stroke(); c.restore();
  };
  const veTay = i => {
    const [A, B, C] = canh[i], r = wa * .62, dai = bo.dai ? .9 : 0;
    c.beginPath(); c.arc(C[0], C[1], r + v, 0, HAIPI); c.fillStyle = muc; c.fill(); ong([A, B, C], wa, ao === da || !dai ? da : ao);
    c.beginPath(); c.arc(C[0], C[1], r, 0, HAIPI); c.fillStyle = o.gang ? chon(o.gang) : da; c.fill();
    if (ao !== da && !dai) ong([A, giua(A, B, .66)], wa * 1.2, ao);
  };
  const veThan = () => {
    const u = [(vai[0] - hong[0]) / L.t, (vai[1] - hong[1]) / L.t], n = [-u[1] * f, u[0] * f]; /* n hướng về phía trước mặt */
    const Q = (doc, ngang) => [hong[0] + u[0] * doc * H + n[0] * ngang * H, hong[1] + u[1] * doc * H + n[1] * ngang * H], pt = (...a) => c.lineTo(...Q(...a)), cg = (a, b, e, g) => c.quadraticCurveTo(...Q(a, b), ...Q(e, g));
    c.lineWidth = v * 2; c.strokeStyle = muc;
    c.beginPath(); c.moveTo(...Q(-.035, .052)); cg(.03, .078, .085, .066); pt(.085, -.066); cg(.03, -.078, -.035, -.052); cg(-.055, 0, -.035, .052); c.stroke(); c.fillStyle = quan; c.fill();
    c.beginPath(); c.moveTo(...Q(bo.vat ? -.09 : .05, .068)); cg(.18, .092, .285, .062); cg(.325, 0, .285, -.066); cg(.18, -.084, bo.vat ? -.09 : .05, -.07); c.closePath(); c.stroke(); c.fillStyle = ao; c.fill();
    if (ro && ao !== da) { /* bóng đổ phía lưng, cổ áo và phù hiệu */
      c.save(); c.clip(); c.globalAlpha *= .1; c.fillStyle = '#1d1830'; c.beginPath(); c.moveTo(...Q(-.1, -.1)); pt(.34, -.1); pt(.3, -.03); pt(-.1, -.02); c.fill(); c.restore();
      if (bo.vach) { net([Q(.1, -.075), Q(.1, .08)], H * .018, '#ffe9a8'); net([Q(.16, -.08), Q(.16, .085)], H * .018, '#ffe9a8'); }
      if (o.so) { c.save(); c.translate(...Q(.17, .01)); c.rotate(ngt * f); c.fillStyle = '#fff'; c.font = `700 ${H * .1}px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.so, 0, 0); c.restore(); }
    }
    if (o.khan) { net([Q(.285, -.05), Q(.27, .06)], H * .035, this.m('q-ms')); }
    if (bo.mu === 'ph' && o.mu !== '') { c.save(); c.translate(...Q(.17, -.1)); c.rotate(ngt * f); this.ph(-H * .045, -H * .1, H * .07, H * .2, { to: '#c5cddd', c: muc, w: v, bo: H * .02 }); c.restore(); }
  };
  const veDau = () => {
    const r = H * .096, mu = o.mu ?? bo.mu;
    ong([giua(vai, dau, .05), giua(vai, dau, .5)], H * .045, da);
    c.save(); c.translate(dau[0], dau[1]); c.scale(f * r, r); c.rotate(dg); const lw = v / r; c.lineWidth = lw; c.strokeStyle = muc;
    const E = (X, Y, A, B, m) => { c.beginPath(); c.ellipse(X, Y, A, B, 0, 0, HAIPI); c.fillStyle = m; c.fill(); }, S = (d, m, vien = 1) => { const t = new Path2D(d); if (m) { c.fillStyle = m; c.fill(t); } if (vien) { c.lineWidth = lw * vien; c.stroke(t); } };
    if (mu === 'ph') { E(-.05, 0, 1.42, 1.42, '#f6f8fd'); c.beginPath(); c.ellipse(-.05, 0, 1.42, 1.42, 0, 0, HAIPI); c.stroke(); }
    const duoi = o.nu && mu !== 'boi' && mu !== 'ph' ? kep(o.bay || 0, 0, 1) * 60 + 6 * Math.sin((this.tg || 0) * 2 + x) * (o.bay ? 1.4 : .5) : null;
    if (duoi != null) { c.save(); c.translate(-.82, -.3); c.rotate(duoi * RAD); S('M.1-.15Q-.75-.15-.62.75Q-.55 1.35-.2 1.75Q-.05 1.1.02.7Q.12.35.3.2Z', toc); c.restore(); }
    c.beginPath(); c.moveTo(.93, -.3); c.quadraticCurveTo(1.12, .02, .95, .1); c.quadraticCurveTo(.98, .62, .5, .93); c.quadraticCurveTo(-.2, 1.12, -.72, .62); c.quadraticCurveTo(-1.1, 0, -.72, -.66); c.quadraticCurveTo(0, -1.3, .72, -.72); c.closePath(); c.fillStyle = da; c.fill(); c.stroke();
    if (mu !== 'boi' && mu !== 'ph') S(o.nu ? 'M.9-.38Q.62-1.24-.22-1.18Q-1.2-1.06-1.12.02Q-1.06.62-.74.86Q-.56.5-.5.1Q-.3-.34.1-.44Q.55-.36.9-.38Z' : 'M.9-.42Q.72-1.2-.18-1.17Q-1.14-1.08-1.12-.05Q-1.08.38-.8.52L-.6.12Q-.5-.36-.12-.44Q.42-.5.9-.42Z', toc);
    if (ro) {
      if (mu !== 'boi') { E(-.34, .14, .17, .22, da); c.beginPath(); c.ellipse(-.34, .14, .17, .22, 0, 2, 5.6); c.lineWidth = lw * .7; c.stroke(); }
      const mt = o.mat, nh = mt === 'nham' || (!this.mini && ((this.tg || 0) + Math.abs(x * .37)) % 4.1 < .13); c.strokeStyle = '#2a2030'; c.lineWidth = .1;
      if (nh || mt === 'dau') { c.beginPath(); c.moveTo(.3, mt === 'dau' ? -.1 : .06); c.lineTo(.62, mt === 'dau' ? .06 : .06); c.stroke(); } else E(.48, .02, mt === 'ngac' ? .11 : .09, mt === 'ngac' ? .19 : .15, '#2a2030');
      if (mt !== 'ngac') E(.36, .4, .2, .13, 'rgba(238,110,96,.32)');
      c.lineWidth = .09; c.beginPath();
      if (mt === 'ngac') { c.ellipse(.6, .52, .12, .18, 0, 0, HAIPI); c.fillStyle = '#7d2b34'; c.fill(); } else if (mt === 'dau') { c.arc(.6, .72, .2, 3.5, 5.6); c.stroke(); } else { c.arc(.56, mt === 'vui' ? .36 : .4, mt === 'vui' ? .27 : .2, .35, 2.1); c.stroke(); }
      c.strokeStyle = muc;
    }
    const M = (d, s, t) => S(d, this.sm(s, t));
    if (mu === 'non') { M('M-1.95-.32Q0 .1 1.95-.32L.1-1.85Q0-1.95-.1-1.85Z', '#f0dba6', '#cdb67c'); S('M-1.3-.62Q0-.3 1.3-.62M-.75-1.12Q0-.9.75-1.12', null, .5); }
    if (mu === 'bh') M('M-1.2-.32Q-1.25-1.42 0-1.45Q1.1-1.42 1.08-.45L1.5-.34Q1.52-.2 1.3-.2L-1.16-.2Z', '#ffd23f', '#e0b430');
    if (mu === 'cc') M('M-1.55-.16Q-1.2-.4-1.15-.5Q-1.1-1.5 0-1.5Q1.05-1.45 1.08-.55L1.5-.36Q1.5-.18 1.2-.2L-1.5-.05Z', '#e2543a', '#c5492f');
    if (mu === 'dx') { M('M-1.35-.1Q-1.3-1.36.1-1.4Q1.1-1.36 1.12-.5L.4-.55Z', '#ffcf40', '#ddb035'); S('M-.8-.95L.5-1.1M-.95-.6L.6-.78', null, .8); }
    if (mu === 'len') { S('M-1.17-.2Q-1.25-1.42.02-1.43Q1.16-1.38 1.1-.5Z', chon(o.mum || 'q-v')); S('M-1.27-.3Q-.1-.5 1.14-.76L1.2-.36Q0-.12-1.2.14Z', this.sm('#ffffff', '#d5e0e4')); E(-.05, -1.6, .33, .31, this.sm('#ffffff', '#d5e0e4')); c.beginPath(); c.ellipse(-.05, -1.6, .33, .31, 0, 0, HAIPI); c.lineWidth = lw; c.stroke(); }
    if (mu === 'kd') { M('M1.2-.22Q1.16-1.32.1-1.38Q-1.1-1.36-2.9.18Q-3.1.42-2.75.46L-.95.42Q-.5-.32 1.2-.22Z', '#e2543a', '#c5492f'); S('M.5-1.12Q-.8-1.1-2.3.14', null, .8); E(.82, -.06, .32, .24, 'rgba(40,60,110,.78)'); }
    if (mu === 'boi') { M('M.86-.5Q.6-1.2-.18-1.17Q-1.14-1.05-1.1-.05Q-1 .1-.7.05Q0-.5.86-.5Z', '#ffcf40', '#ddb035'); S('M-.9-.1L.3 0', null, 1); E(.52, .02, .24, .2, '#4a90d9'); }
    if (mu === 'ph') { c.beginPath(); c.ellipse(.3, .02, 1.02, .92, 0, 0, HAIPI); c.fillStyle = 'rgba(120,170,235,.24)'; c.fill(); c.stroke(); S('M.55-.55Q.95-.4 1.02 0', null, 0); c.beginPath(); c.moveTo(.6, -.6); c.quadraticCurveTo(1, -.4, 1.06, 0); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = .14; c.stroke(); }
    c.restore();
  };
  veTay(1); veChan(1); veChan(0); veThan(); if (o.truocMat) o.truocMat(); veDau(); if (!o.tayRieng) veTay(0);
  c.restore();
  return { dau, vai, hong, tay: canh.map(v => v[2]), chan: chan.map(v => T(v[1])), veTay: () => { c.save(); c.lineJoin = c.lineCap = 'round'; veTay(0); c.restore(); } };
};
/* hai khúc dài l1, l2 nối nhau với tới điểm lệch (dx, dy): trả về hai góc (độ, tính từ phương thẳng đứng hướng xuống, dương là ra trước).
   dau = 1: khớp giữa gập ra trước (đầu gối); dau = -1: gập ra sau (khuỷu tay) */
VL.khop = (dx, dy, l1, l2 = l1, dau = 1) => { const d = kep(Math.hypot(dx, dy), Math.abs(l1 - l2) + .01, (l1 + l2) * .999), b = Math.atan2(dx, dy), A = Math.acos(kep((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), B = Math.acos(kep((l2 * l2 + d * d - l1 * l1) / (2 * l2 * d), -1, 1)); return [(b + dau * A) / RAD, (b - dau * B) / RAD]; };
/* góc tay để bàn tay chạm điểm dich, với người vẽ bằng nguoi(x, y, H, { goc: [ng, …, …, p, q] }) */
VL.tayToi = (x, y, H, [ng, p, q], dich, f = false, dau = -1, hong = false) => {
  const s = f ? -1 : 1, l = H * .235, cao = v => (Math.cos(v[0] * RAD) + Math.cos(v[1] * RAD)) * l, hy = hong ? y : y - Math.max(cao(p), cao(q)), t = H * .276, cx = x + s * Math.sin(ng * RAD) * t, cy = hy - Math.cos(ng * RAD) * t;
  return VL.khop(s * (dich[0] - cx), dich[1] - cy, H * .16, H * .16, dau);
};
/* người đi bộ hoặc chạy: pha tính bằng radian, mỗi 2π là một bước đôi */
P.dibo = function (x, y, H, pha, o = {}) {
  const s = Math.sin(pha), t = Math.cos(pha), m = o.m ?? 1, ch = (a, b) => [26 * a * m, 26 * a * m - 30 * Math.max(0, b) * m];
  return this.nguoi(x, y, H, { goc: [o.ng ?? 5, [-30 * s * m, -30 * s * m + (o.gap ?? 22) * m], [30 * s * m, 30 * s * m + (o.gap ?? 22) * m], ch(s, t), ch(-s, -t)], ...o });
};
/* chạy nhanh: gối nâng cao, tay gập */
P.chay = function (x, y, H, pha, o = {}) {
  const s = Math.sin(pha), t = Math.cos(pha), ch = (a, b) => { const d = 6 + 44 * a; return [d, d - 18 - 74 * Math.max(0, b)]; }, nay = Math.abs(Math.cos(pha)) * H * .035;
  return this.nguoi(x, y - nay, H, { goc: [o.ng ?? 13, [-52 * s, -52 * s + 84], [52 * s, 52 * s + 84], ch(s, t), ch(-s, -t)], bay: .9, ...o });
};

/* bóng đổ dưới chân vật; càng lên cao bóng càng nhạt và rộng */
P.bong = function (x, y, r, cao = 0, det = .2) { const c = this.c; c.save(); c.globalAlpha = kep((this.toi ? .42 : .17) * (1 - cao / 420), 0, 1); c.fillStyle = this.toi ? '#000' : '#2a2440'; c.beginPath(); c.ellipse(x, y, Math.max(1, r * (1 + cao / 500)), Math.max(1, r * det), 0, 0, HAIPI); c.fill(); c.restore(); };
/* quầng sáng */
P.quang = function (x, y, r, mau, mo = .6) { const c = this.c, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, mau); g.addColorStop(1, mau.replace(/[\d.]+\)$/, '0)')); c.save(); c.globalAlpha = mo; c.globalCompositeOperation = this.toi ? 'lighter' : 'source-over'; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, HAIPI); c.fill(); c.restore(); };

/* ---------- xe cộ ---------- */
P.banhxe = function (x, y, r, q = 0, o = {}) {
  const lop = this.sm('#322e3e', '#11161c'), c = this.c, ro = r > 5; c.save(); c.translate(x, y);
  this.pt(0, 0, r, { to: lop, c: 'muc', w: Math.max(.9, r * .09) }); this.pt(0, 0, r * .62, { to: this.sm('#e3e7f0', '#8c9bab'), c: this.sm('#8f97ab', '#22303a'), w: Math.max(.6, r * .07) });
  c.rotate(q); c.lineWidth = Math.max(.9, r * .13); c.strokeStyle = this.sm('#7d879d', '#2c3b46'); c.beginPath(); for (let i = 0; i < 5; i++) { const g = i * HAIPI / 5; c.moveTo(0, 0); c.lineTo(Math.cos(g) * r * .55, Math.sin(g) * r * .55); } c.stroke();
  if (ro) { this.pt(0, 0, r * .16, { to: this.sm('#5b6478', '#e3e9ee'), w: 0 }); if (o.nam) { c.beginPath(); c.arc(0, 0, r * .8, -.5, .5); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = r * .08; c.stroke(); } }
  c.restore();
};
P.xe = function (x, y, L, o = {}) {
  const c = this.c, z = L / 100, f = o.f ? -1 : 1, k = o.loai || 'oto', q = (o.quay || 0) * f, to = o.to || 'v-xe', w = Math.max(1.1, 1.7 * Math.min(1.25, z)), kinh = this.sm('#dff0fb', '#27485c'), d3 = 'rgba(29,24,48,.15)', s3 = 'rgba(255,255,255,.42)';
  if (o.bong !== false) this.bong(x, y + 1, L * .52, 0, .085);
  c.save(); c.translate(x, y); c.scale(f, 1);
  const B = (dx, r) => this.banhxe(dx * z, -r * z, r * z, o.f ? -q : q);
  const than = ve => { c.save(); c.translate(0, -12 * z + (o.nay || 0)); c.rotate(o.nhun || 0); c.translate(0, 12 * z); ve(); c.restore(); };
  const V = (d, m, n = 1, them = {}) => this.ps(d, 0, 0, z, { to: m || undefined, w: n ? w * n : 0, ...them });
  const den = (dx, dy) => { if (o.phanh) { this.quang(dx * z, dy * z, 17 * z, 'rgba(255,60,40,.95)', .75); } };
  const pha = (dx, dy, dai = 95) => { if (!this.toi || o.den === false) return; const g = c.createLinearGradient(dx * z, 0, (dx + dai) * z, 0); g.addColorStop(0, 'rgba(255,240,180,.42)'); g.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(dx * z, dy * z); c.lineTo((dx + dai) * z, -40 * z); c.lineTo((dx + dai) * z, 0); c.closePath(); c.fill(); };
  const dau_ = (dx, dy, r, m) => { this.pt(dx * z, dy * z, r * z, { to: this.sm('#f3c69d', '#dba77e'), w: w * .7 }); this.ps('M-1.05-.1Q-1-1.15 0-1.12Q.9-1.05.92-.42Q.2-.5-.2-.3L-.5.3Z', dx * z, dy * z, r * z, { to: this.sm('#33262b', '#241b22'), w: 0 }); };
  if (k === 'oto') {
    pha(49, -20);
    than(() => {
      V('M-20-28Q-12-39-3-39L11-39Q19-38 25-28Z', kinh, .8);
      if (o.lai !== false) { c.save(); const t = new Path2D('M-20-28Q-12-39-3-39L11-39Q19-38 25-28Z'); c.scale(z, z); c.clip(t); c.scale(1 / z, 1 / z); V('M2-26Q2-31 7-31Q13-31 13-26Z', 'q-v', .6); dau_(8, -34, 3.9); c.restore(); }
      V('M-48-10Q-50-24-40-26L-26-28Q-16-43-2-43L12-43Q22-42 30-28L42-25Q50-23 49-10Z M-20-28L25-28Q19-38 11-38.500L-3-38.500Q-12-38-20-28Z', to, 1, { luat: 'evenodd' });
      V('M-49-16H49.200L49-10H-48Z', d3, 0); V('M-38-25Q-20-27 0-27H28L40-24Q20-25 0-25Z', s3, 0); V('M3-28V-38.500M3-28V-13M-22-26Q-26-18-22-13M27-26L25-13', null, .55, { mo: .55 }); V('M-6-23.500h5M14-23.500h5', null, .9, { mo: .7 });
      V('M-14-29L-7-38M7-29L13-37', null, 1.2, { c: 'rgba(255,255,255,.75)' });
      V('M42-24.500Q48-23 48.500-18.500L43-19Z', this.sm('#fff2b3', '#fff6c9'), .6); V('M-48.600-22L-44-23.500L-43.500-18H-49.300Z', o.phanh ? '#ff3b2f' : '#c9382f', .6); den(-48, -20); V('M49-13h2.500M-51.500-13h2.500', null, 1.8);
      V('M-38.500-10A10.500 10.500 0 0 1-17.500-10ZM17.500-10A10.500 10.500 0 0 1 38.500-10Z', this.sm('#3a3548', '#0d1216'), 0);
    });
    B(-28, 9.2); B(28, 9.2);
  } else if (k === 'buyt') {
    pha(49, -16);
    than(() => {
      V('M-49-8V-41Q-49-47-43-47H42Q49-47 49-39V-8Z', to); V('M-49-14H49V-8H-49Z', d3, 0); V('M-49-21H49V-18H-49Z', s3, 0);
      V('M-44-41H-26V-25H-44ZM-22-41H-4V-25H-22ZM0-41H18V-25H0ZM24-41H46V-22H24Z', kinh, .7); V('M35-41V-10M24-41V-10', null, .6, { mo: .6 }); V('M-41-26L-34-40M-19-26L-12-40M3-26L10-40', null, 1.1, { c: 'rgba(255,255,255,.7)' });
      V('M46-18h3v5h-3z', this.sm('#fff2b3', '#fff6c9'), .5); V('M-49-19h3v6h-3z', o.phanh ? '#ff3b2f' : '#c9382f', .5); den(-49, -16);
      V('M-36.500-8A8.500 8.500 0 0 1-19.500-8ZM19.500-8A8.500 8.500 0 0 1 36.500-8Z', this.sm('#3a3548', '#0d1216'), 0);
    });
    B(-28, 7.5); B(28, 7.5);
  } else if (k === 'tai') {
    pha(49, -17);
    V('M-49-13H46V-9H-49Z', this.sm('#6b7084', '#3a4752'), .7);
    than(() => {
      if (o.thung !== false) { V('M-49-15H20V-20H-49Z', 'v-kl', .9); if (o.thung) { V('M-49-20V-46H20V-20Z', o.thung === true ? '#7fb0e6' : o.thung); V('M-49-24H20V-20H-49Z', d3, 0); V('M-40-46V-20M-31-46V-20M-22-46V-20M-13-46V-20M-4-46V-20M5-46V-20M13-46V-20', null, .5, { mo: .4 }); } }
      V('M22-10V-42Q22-45 25-45H35Q41-45 43.500-37L48.500-24V-10Z', to); V('M22-16H48.500V-10H22Z', d3, 0); V('M28-40H35Q38.500-40 40-35L43-26H28Z', kinh, .7);
      if (o.lai !== false) { dau_(35, -31, 3.4); } V('M30-27L35-39', null, 1.1, { c: 'rgba(255,255,255,.7)' }); V('M25-23h4', null, .9, { mo: .7 });
      V('M45-20h4v5h-4z', this.sm('#fff2b3', '#fff6c9'), .5); V('M-50-19h3v5h-3z', o.phanh ? '#ff3b2f' : '#c9382f', .5); den(-49, -16);
    });
    B(-37, 7.5); B(-20, 7.500); B(33, 7.5);
  } else if (k === 'xemay') {
    pha(30, -30, 70);
    B(-30, 12.5); B(31, 12.5);
    than(() => {
      V('M-31-13L-12-16L-2-13M31-13L23-36', null, 2.4, { c: this.sm('#6b7084', '#93a3b0') }); V('M-14-14Q-6-20 4-15L2-9H-12Z', this.sm('#8f97ab', '#5d6d78'), .8);
      V('M-36-28Q-28-34-12-31L-2-23Q4-17 10-17L17-30L20-36L27-34L23-14Q20-9 12-10H-4Q-12-12-16-20Q-24-20-36-28Z', to); V('M-4-10Q8-16 22-14Q20-9 12-10Z', d3, 0); V('M-32-32Q-24-35-6-31Q-2-28-6-27H-28Q-34-28-32-32Z', '#3a3344', .8);
      V('M20-36L15-42M21-36L25-41', null, 1.6); V('M23-34Q29-34 28-29L23-29Z', this.sm('#fff2b3', '#fff6c9'), .6); V('M-37-28L-33-30L-32-26Z', o.phanh ? '#ff3b2f' : '#c9382f', .5); den(-36, -28);
    });
    if (o.nguoi) { const g = this.nguoi(-13 * z, -31 * z, (o.nguoi.H || 56) * z, { goc: [8, [48, 74], [44, 70], [70, 4], [66, 0]], hong: true, mu: 'dx', do_: 'tt', ...o.nguoi }); }
  } else if (k === 'xedap') {
    const T = this.m('muc');
    for (const dx of [-30, 30]) { this.pt(dx * z, -15 * z, 15 * z, { c: this.sm('#3a3548', '#d6dfe2'), w: Math.max(1.4, 2.6 * z) }); c.save(); c.translate(dx * z, -15 * z); c.rotate(o.f ? -q : q); c.lineWidth = Math.max(.5, .5 * z); c.strokeStyle = T; c.globalAlpha = .55; c.beginPath(); for (let i = 0; i < 8; i++) { const g = i * Math.PI / 4; c.moveTo(0, 0); c.lineTo(Math.cos(g) * 14 * z, Math.sin(g) * 14 * z); } c.stroke(); c.restore(); }
    V('M-30-15L-8-15L14-38L-14-38ZM-14-38L-8-15M14-38L12-44L22-46M14-38L30-15M-14-38L-16-43', null, 2.6); V('M-30-15L-8-15L14-38L-14-38ZM-14-38L-8-15M14-38L30-15', null, 1.5, { c: to === 'v-xe' ? 'q-ms' : to }); V('M-23-44Q-14-46-8-43Q-14-42-23-44Z', '#3a3344', .8);
    const g = o.dap === false ? .35 : (o.quay || 0) * .45; c.save(); c.translate(-8 * z, -15 * z); this.pt(0, 0, 4.500 * z, { to: 'v-kl', w: w * .8 }); for (const s of [0, Math.PI]) { const px = Math.cos(g + s) * 8 * z, py = Math.sin(g + s) * 8 * z; this.pd(0, 0, px, py, { w: 1.6 * z }); this.pd(px - 3 * z, py, px + 3 * z, py, { w: 2 * z }); } c.restore();
    /* người đạp: chân theo bàn đạp, tay nắm ghi đông, tính góc bằng hai cạnh */
    if (o.nguoi) {
      const H = (o.nguoi.H || 84) * z, hx = -15 * z, hy = -46 * z, nga = o.nguoi.cui ?? 34, hai = (dx, dy, l, dau) => { const d = Math.min(Math.hypot(dx, dy), l * 1.996), a = Math.acos(d / (2 * l)), b = Math.atan2(dx, dy); return [(b + dau * a) / RAD, (b - dau * a) / RAD]; };
      const chan = s => hai(-8 * z + Math.cos(g + s) * 8 * z - hx, -15 * z + Math.sin(g + s) * 8 * z - 3 * z - hy, H * .235, 1), t = H * .276, tay = hai(21 * z - hx - Math.sin(nga * RAD) * t, -47 * z - hy + Math.cos(nga * RAD) * t, H * .16, -1);
      this.nguoi(hx, hy, H, { goc: [nga, tay, tay.map(v => v - 3), chan(0), chan(Math.PI)], dau: -nga * .5, hong: true, do_: 'hs', ...o.nguoi });
    }
  } else if (k === 'toa') {
    than(() => { V('M-49-9V-41Q-49-45-45-45H45Q49-45 49-41V-9Z', to); V('M-49-15H49V-9H-49Z', d3, 0); V('M-49-21H49V-18.500H-49Z', 'rgba(255,255,255,.75)', 0); V('M-43-39H-31V-25H-43ZM-27-39H-15V-25H-27ZM-11-39H1V-25H-11ZM5-39H17V-25H5ZM21-39H33V-25H21Z', kinh, .7); V('M37-39H45V-11H37Z', d3, .6); V('M-41-26L-34-38M-25-26L-18-38M-9-26L-2-38M7-26L14-38M23-26L30-38', null, 1, { c: 'rgba(255,255,255,.7)' }); V('M-49-11h-5M49-11h5', null, 1.6); });
    B(-36, 6); B(-22, 6); B(22, 6); B(36, 6);
  } else if (k === 'dau') {
    pha(49, -14, 120);
    than(() => { V('M-49-9V-41Q-49-45-45-45H8Q34-43 48-18Q51-9 44-9Z', to); V('M-49-15H49.200Q49.500-9 44-9H-49Z', d3, 0); V('M-49-21H47L48.400-18.500H-49Z', 'rgba(255,255,255,.75)', 0); V('M14-37Q29-35 38-23H14Z', kinh, .8); V('M-41-38H-26V-25H-41ZM-20-38H-5V-25H-20Z', kinh, .7); V('M17-24L22-35M-39-26L-32-37M-18-26L-11-37', null, 1.1, { c: 'rgba(255,255,255,.7)' }); V('M43-19L48-17L48-14H43Z', this.sm('#fff2b3', '#fff6c9'), .5); });
    B(-36, 6); B(-22, 6); B(12, 6); B(26, 6);
  } else if (k === 'xelan') { V('M-46-14H46V-26H-46Z', to); V('M-46-18H46V-14H-46Z', d3, 0); B(-30, 8); B(30, 8); }
  c.restore();
};

/* ---------- máy bay, drone, trực thăng ---------- */
P.maybay = function (x, y, L, o = {}) {
  const z = L / 100, t = { f: o.f, q: o.q }, V = (d, m, n = 1, them = {}) => this.ps(d, x, y, z, { to: m || undefined, w: n ? Math.max(1.1, 1.6 * Math.min(1, z)) * n : 0, ...t, ...them });
  V('M-14-3L-30-16H-20L4-4Z', this.sm('#c9d1e0', '#5c6d78'), .9);
  V('M-46-4L-55-25H-45L-34-9L30-9Q50-7 52 0Q46 7 28 7.500H-28Q-44 5-46-4Z', o.to || this.sm('#ffffff', '#d5dee4')); V('M-45 0Q-10 3 51 1Q46 7 28 7.500H-28Q-42 5.500-45 0Z', 'rgba(29,24,48,.13)', 0);
  V('M-46-5L-55-25H-45L-36-9Z', 'q-ms', .9); V('M-49-19H-43.500L-41-15H-47.500Z', '#ffd23f', 0);
  V('M-44-1.500H48', null, 1.4, { c: 'q-ms' }); V('M34-6.500Q43-5 46-1.500H36Z', this.sm('#3f6fa8', '#17303f'), .6);
  V('M-22-5.500h0M-13-5.500h0M-4-5.500h0M5-5.500h0M14-5.500h0M23-5.500h0', null, 2.6, { c: this.sm('#4b6d96', '#1c3543') });
  V('M-4 9Q-6 5 2 5H13Q17 7 13 10H0Z', this.sm('#9aa5ba', '#46555f'), .8); V('M-8 1L-26 21H-13L14 2Z', this.sm('#dfe4ee', '#7e909b')); V('M-8 1L-26 21H-21L3 2Z', 'rgba(29,24,48,.12)', 0);
};
P.drone = function (x, y, L, q = 0, o = {}) {
  const z = L / 100, t = { q }, V = (d, m, n = 1, them = {}) => this.ps(d, x, y, z, { to: m || undefined, w: n ? 1.8 * n * Math.min(1.2, Math.max(.7, z)) : 0, ...t, ...them });
  V('M-14 6L-20 17M14 6L20 17M-27 17H-13M13 17H27', null, 1.1); V('M-41-4Q-20-10 0-8Q20-10 41-4L41-8Q20-15 0-13Q-20-15-41-8Z', this.sm('#c4cbd8', '#6b7d88'));
  V('M-43-15H-37V-5H-43ZM37-15H43V-5H37Z', this.sm('#6b7084', '#93a3b0'), .8);
  V('M-18-10Q-16-17 0-17Q16-17 18-10L15 4Q0 12-15 4Z', o.to || 'v-xe'); V('M-17-3L-15 4Q0 12 15 4L17-3Q0 4-17-3Z', 'rgba(29,24,48,.15)', 0);
  V('M5 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0', '#2b2a3a', .7); V('M9 8a1.200 1.200 0 1 0 2.400 0a1.200 1.200 0 1 0-2.400 0', '#7fc4ff', 0); V('M-9-13h0', null, 3, { c: Math.sin((this.tg || o.t || 0) * 5) > 0 ? '#3ddc6b' : '#1d6b38' });
  const s1 = Math.abs(Math.sin((o.t || this.tg || 0) * 31)), a = 26 * (.5 + .5 * s1);
  for (const s of [-40, 40]) { V(`M${s - 27}-16Q${s}-20 ${s + 27}-16Q${s}-12 ${s - 27}-16Z`, this.sm('rgba(110,120,150,.22)', 'rgba(200,220,235,.18)'), 0); V(`M${s - a}-16L${s + a}-16`, null, 1.3, { mo: .75 }); }
};

/* ---------- cây, nhà đứng trước cảnh (có viền mực) ---------- */
P.cay = function (x, y, H, o = {}) {
  const c = this.c, g = Math.sin((this.tg || 0) * 1.1 + x * .013) * .018; c.save(); c.translate(x, y); c.transform(1, 0, -g, 1, 0, 0); const z = H / 100;
  this.ps('M-4 0Q-2-22-4-48L4-48Q3-22 5 0Z', 0, 0, z, { to: this.sm('#a8794f', '#6d5238'), w: 1.3 });
  const T = [[0, -72, 26], [-19, -56, 19], [20, -57, 18], [-9, -84, 15], [11, -86, 14]], ve = (dx, dy, r, m) => { c.beginPath(); for (const [a, b, q] of T) { c.moveTo((a + dx + q * r) * z, (b + dy) * z); c.arc((a + dx) * z, (b + dy) * z, q * r * z, 0, HAIPI); } c.fillStyle = m; c.fill(); };
  c.lineWidth = 2.6; c.strokeStyle = this.sm('#2f6b3c', '#8fd29a'); c.beginPath(); for (const [a, b, q] of T) { c.moveTo((a + q) * z, b * z); c.arc(a * z, b * z, q * z, 0, HAIPI); } c.stroke();
  ve(0, 0, 1, this.sm('#6fb56b', '#2f6a41')); ve(-3, -4, .72, this.sm('#8fcb83', '#3d8052')); c.restore();
};
P.nha = function (x, y, w, H, o = {}) {
  this.ph(x, y - H, w, H, { to: o.to || 'v-da', bo: 1 }); this.ph(x - 2, y - H - 3, w + 4, 6, { to: this.sm('#b9b3c9', '#66786f'), bo: 1, w: 1.2 });
  if (o.cua === false) return;
  const nx = Math.max(1, Math.floor(w / 18)), ny = Math.max(1, Math.floor(H / 24)), dx = w / nx, dy = H / ny;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const sang = this.toi && (i * 7 + j * 13 + Math.round(w)) % 3 !== 0; this.ph(x + i * dx + dx * .24, y - H + j * dy + dy * .24, dx * .52, dy * .52, { to: this.toi ? sang ? '#ffd982' : '#22343c' : '#cfe6f8', w: .9, bo: 1 }); if (!this.toi) this.pd(x + i * dx + dx * .34, y - H + j * dy + dy * .66, x + i * dx + dx * .56, y - H + j * dy + dy * .34, { c: 'rgba(255,255,255,.9)', w: 1.4 }); }
};

/* ================= HẠT HIỆU ỨNG =================
   S.ban(kieu, x, y, {n, huong, toa, v, px, c, r}): x, y theo mét (px: true thì theo điểm ảnh) hoặc tên một chỗ neo k.neo(ten, X, Y).
   Vận tốc, trọng lực của hạt tính theo điểm ảnh nên trông như nhau ở mọi tỉ lệ. */
const HAT = {
  bui: { n: 9, v: [18, 70], toa: 70, g: -16, r: [4, 10], no: 1.5, T: [.5, 1], can: 2.4, mau: [['#cbb691', '#8d9a80'], ['#ddccac', '#6f7d68']], mo: .5 },
  dat: { n: 9, v: [90, 240], toa: 60, g: 640, r: [1.6, 3.6], T: [.45, .8], mau: [['#8d6b45', '#a58a61'], ['#6f5436', '#7d6a4b']], vuong: 1 },
  co: { n: 7, v: [80, 190], toa: 65, g: 420, r: [2, 4], T: [.5, .9], mau: [['#5fa157', '#74bd74'], ['#7dbb6c', '#4b9157']], la: 1 },
  nuoc: { n: 16, v: [90, 260], toa: 42, g: 720, r: [1.4, 3.6], T: [.45, .95], mau: [['#4a97dd', '#7cc0f2'], ['#8cc4f3', '#4f9ed8']] },
  tia: { n: 14, v: [120, 380], toa: 85, g: 260, r: [1.2, 2.2], T: [.16, .42], can: 1.5, mau: [['#f08a1c', '#ffc557'], ['#ffd25a', '#fff0b0']], vet: 1 },
  khoi: { n: 6, v: [12, 46], toa: 45, g: -34, r: [6, 13], no: 1.9, T: [.8, 1.6], can: 1.2, mau: [['#a7a5b5', '#7b8a92'], ['#c3c1cd', '#5f6e76']], mo: .38 },
  giay: { n: 34, v: [170, 430], toa: 32, g: 330, r: [3, 5.500], T: [1.5, 2.5], can: 1.5, mau: ['#5a2bb3', '#f3b52f', '#e0641c', '#1f9d68', '#1f6fd6', '#d1488a'].map(m => [m, m]), giay: 1 },
  bot: { n: 5, v: [8, 30], toa: 50, g: -70, r: [1.6, 4.200], T: [.8, 1.700], can: 1, mau: [['#ffffff', '#c4ecff']], vong: 1, mo: .85 },
  tuyet: { n: 10, v: [30, 120], toa: 65, g: 210, r: [1.6, 4], T: [.5, 1], can: 1.4, mau: [['#ffffff', '#eef6fb'], ['#dfeaf7', '#c5d9e6']] },
  manh: { n: 8, v: [80, 260], toa: 80, g: 700, r: [2, 5], T: [.5, 1], mau: [['#d8b98a', '#a88756'], ['#b78f58', '#87683d']], vuong: 1 },
  da: { n: 8, v: [70, 220], toa: 75, g: 720, r: [1.6, 4.200], T: [.5, .9], mau: [['#a5a2b3', '#8b9a98'], ['#c7c4d1', '#62726e']], vuong: 1 },
  sao: { n: 6, v: [60, 130], toa: 180, g: 0, r: [4, 7], T: [.4, .7], can: 2.500, mau: [['#f3b52f', '#ffe27a']], sao: 1 },
  la: { n: 5, v: [16, 60], toa: 90, g: 46, r: [3, 5], T: [1.6, 2.600], can: 1.2, mau: [['#7dbb6c', '#5aa060'], ['#d9a441', '#c08a35']], la: 1, luon: 1 }
};
const tron = (a, b) => a + Math.random() * (b - a);
VL.HAT = HAT;
VL.taoHat = S => {
  const ds = S.hat_ = []; let cho = [];
  S.ban = (kieu, x, y, o = {}) => {
    const h = HAT[kieu]; if (!h || ds.length > 420) return;
    if (typeof x === 'string') { cho.push([kieu, x, y || {}]); return; }
    let n = Math.round((o.n ?? h.n) * (VL.itDong ? .3 : 1)); const hg = (o.huong ?? 90) * RAD, toa = (o.toa ?? h.toa) * RAD;
    for (; n > 0; n--) { const g = hg + tron(-toa, toa), v = tron(...h.v) * (o.v ?? 1); ds.push({ h, x: x + (o.rong ? tron(-o.rong, o.rong) : 0), y, px: !!o.px, dx: o.lan ? tron(-o.lan, o.lan) : 0, dy: 0, vx: Math.cos(g) * v + (o.vx || 0), vy: -Math.sin(g) * v, r: tron(...h.r) * (o.r ?? 1), t: -(o.tre || 0) * Math.random(), T: tron(...h.T), q: tron(0, 6.3), vq: tron(-7, 7), m: o.c || h.mau[Math.floor(Math.random() * h.mau.length)] }); }
  };
  S.xoaHat = () => { ds.length = 0; cho = []; };
  S.chuyenHat = (dt, k) => {
    if (cho.length && k.neo_) { const c2 = cho; cho = []; for (const [kieu, ten, o] of c2) { const p = k.neo_[ten]; if (p) S.ban(kieu, p[0] + (o.dx || 0), p[1] + (o.dy || 0), { ...o, px: true }); } }
    if (!ds.length || !dt) return;
    let j = 0; for (const p of ds) { p.t += dt; if (p.t >= p.T) continue; if (p.t > 0) { const h = p.h, m = Math.exp(-(h.can || .2) * dt); p.vx *= m; p.vy = p.vy * m + h.g * dt; p.dx += p.vx * dt + (h.luon ? Math.sin(p.t * 5 + p.q) * 26 * dt : 0); p.dy += p.vy * dt; p.q += p.vq * dt; } ds[j++] = p; }
    ds.length = j;
  };
};
/* chỗ neo để bắn hạt vào đúng điểm trên hình khi mô phỏng tính theo điểm ảnh */
P.neo = function (ten, X, Y) { (this.neo_ ||= {})[ten] = [X, Y]; };
P.hat = function (S) {
  if (!S.hat_?.length || this.mini) return; const c = this.c; c.save();
  for (const p of S.hat_) {
    if (p.t <= 0) continue; const h = p.h, u = p.t / p.T, X = (p.px ? p.x : this.X(p.x)) + p.dx, Y = (p.px ? p.y : this.Y(p.y)) + p.dy, r = p.r * (h.no ? 1 + h.no * u : 1), m = Array.isArray(p.m) ? this.sm(...p.m) : this.m(p.m);
    c.globalAlpha = (h.mo ?? 1) * (u > .6 ? (1 - u) / .4 : 1); c.fillStyle = c.strokeStyle = m; c.beginPath();
    if (h.vet) { const v = Math.hypot(p.vx, p.vy) || 1; c.lineWidth = r; c.moveTo(X, Y); c.lineTo(X - p.vx / v * Math.min(16, v * .05), Y - p.vy / v * Math.min(16, v * .05)); c.stroke(); }
    else if (h.vong) { c.arc(X, Y, r, 0, HAIPI); c.lineWidth = 1.2; c.stroke(); }
    else if (h.giay) { c.save(); c.translate(X, Y); c.rotate(p.q); c.scale(1, Math.cos(p.q * 1.7)); c.fillRect(-r, -r * .6, r * 2, r * 1.2); c.restore(); }
    else if (h.vuong) { c.save(); c.translate(X, Y); c.rotate(p.q); c.fillRect(-r * .7, -r * .6, r * 1.4, r * 1.2); c.restore(); }
    else if (h.la) { c.ellipse(X, Y, r, r * .4, p.q, 0, HAIPI); c.fill(); }
    else if (h.sao) { for (let i = 0; i < 10; i++) { const g = p.q + i * Math.PI / 5, R = i % 2 ? r * .42 : r; c.lineTo(X + Math.cos(g) * R, Y + Math.sin(g) * R); } c.closePath(); c.fill(); }
    else { c.arc(X, Y, r, 0, HAIPI); c.fill(); }
  }
  c.restore();
};
})();
