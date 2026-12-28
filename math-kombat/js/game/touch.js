// Nút chạm cho điện thoại: cần di chuyển nổi bên trái, cụm nút xếp vòng cung bên phải.
// Chạm nút chiêu ra bản W, vuốt lên ra bản E. Nút chiêu cuối chỉ hiện khi dùng được, lúc bị đánh thì đổi thành Bung ra.
import { B, S, EMAX, M } from '../core/const.js';
import { CH } from '../core/data.js';
import { C2, PAL, ALT } from '../gfx/c2d.js';
import { icon } from '../gfx/hud.js';
import { hx } from '../gfx/fx.js';

// tâm nút tính từ góc dưới bên phải, đơn vị là điểm ảnh của màn hình cao 375
const SPOT = { W: [60, 54, 38], E: [141, 43, 33], S1: [209, 58, 27], S2: [151, 111, 27], S3: [86, 123, 27], ULT: [274, 66, 30], DASH: [214, 118, 23] };
const BIT = { W: B.W, E: B.E, DASH: B.DASH };
const inHurt = (p) => p.st === S.HSTUN || p.st === S.AIRHIT || p.st === S.HOLD;

export class Touch {
  constructor(root, app) {
    this.root = root; this.app = app; this.f = 0; this.ptr = new Map(); this.held = {}; this.pulse = 0; this.pulseT = 0; this.dirT = 0; this.dirB = 0; this.dir = 0; this.u = 1; this.strip = 0; this.vis = {}; this.ch = -1; this.on = 0; this.own = null; this.gap = 0;
    root.innerHTML = '<div class="stick"><i></i><b></b></div>' + Object.keys(SPOT).map((k) => `<div class="tb t-${k}" data-k="${k}"><canvas></canvas><span></span><em></em></div>`).join('');
    this.stick = root.querySelector('.stick'); this.knob = root.querySelector('.stick b'); this.btn = {}; root.querySelectorAll('.tb').forEach((e) => { this.btn[e.dataset.k] = e; });
    const o = { passive: false }, T = 'ontouchstart' in window, on = (n, f) => root.addEventListener(n, f, o); on('contextmenu', (e) => e.preventDefault());
    for (const n of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) on(n, (e) => this.touch(e));
    // chuột, bút và máy không có sự kiện chạm thì đi đường này
    const P = (f) => (e) => { if (T && e.pointerType === 'touch') return; e.preventDefault(); f('p' + e.pointerId, ...app.local(e.clientX, e.clientY), e); };
    on('pointerdown', P((id, x, y, e) => { try { root.setPointerCapture(e.pointerId); } catch (_) { /* đã nhả */ } this.down(id, x, y); })); on('pointermove', P((id, x, y) => { if (this.ptr.has(id)) this.move(id, x, y); }));
    on('pointerup', P((id, x, y) => this.end(id, 0, y))); for (const n of ['pointercancel', 'lostpointercapture']) on(n, P((id) => this.end(id, 1)));
    for (const n of ['blur', 'pagehide']) window.addEventListener(n, () => this.release());
  }
  // iPhone có lúc không báo khi một ngón rời màn hình. Mỗi sự kiện chạm đều kèm danh sách ngón còn đặt trên màn hình nên lần nào cũng đối chiếu, ngón nào đã mất thì bỏ.
  touch(e) {
    if (e.cancelable) e.preventDefault(); const L = e.changedTouches, A = e.touches, n = e.type, live = new Set(); for (let i = 0; i < A.length; i++) live.add(A[i].identifier); for (let i = 0; i < L.length; i++) live.add(L[i].identifier);
    for (const id of [...this.ptr.keys()]) if (typeof id === 'number' && !live.has(id)) this.end(id, 1);
    for (let i = 0; i < L.length; i++) {
      const id = L[i].identifier, [x, y] = this.app.local(L[i].clientX, L[i].clientY); if (n === 'touchend' || n === 'touchcancel') { this.end(id, n === 'touchcancel' ? 1 : 0, y); continue; } if (!this.on) continue; if (n === 'touchmove') { this.move(id, x, y); continue; }
      for (const [q, r] of [...this.ptr]) if (typeof q === 'string' && Math.hypot(r.x - x, r.y - y) < 3) this.end(q, 1); // bút cảm ứng gửi cả hai loại sự kiện
      this.down(id, x, y);
    }
  }
  show(on, ch, alt) {
    if (!on) { this.on = 0; this.root.classList.remove('on'); this.release(); return; }
    if (this.on && ch === this.ch && !alt === !this.alt) return; // đang hiện sẵn thì để yên, không thì mỗi lần chạm cần lại nhảy về giữa
    this.on = 1; this.alt = alt; this.root.classList.add('on'); this.setChar(ch, alt); this.layout();
  }
  release() { this.ptr.clear(); this.held = {}; this.pulse = 0; this.gap = 0; this.dirT = 0; if (this.home) this.rest(); for (const k in this.btn) this.btn[k].classList.remove('dn', 'up'); }
  setChar(ch, alt) {
    this.ch = ch; const P = alt ? ALT[ch] : PAL[ch]; this.root.style.setProperty('--m', P.m); this.root.style.setProperty('--d', P.d); this.root.style.setProperty('--l', P.l);
    ['S1', 'S2', 'S3'].forEach((k, i) => { const c = this.btn[k].querySelector('canvas'), z = 96; c.width = c.height = z; const g = new C2(c.getContext('2d')); g.cam(1, 0, 0); icon(g, ch, i, z / 2, z / 2, z * 0.27, 0xffffff); this.btn[k].querySelector('em').textContent = i + 1; });
    this.btn.W.querySelector('span').textContent = 'W'; this.btn.E.querySelector('span').textContent = 'E'; this.btn.DASH.querySelector('span').textContent = 'LƯỚT'; this.vis = {};
  }
  layout() {
    const a = this.app, W = a.w, H = a.h, s = a.safe, set = a.set.pad, u = (this.u = Math.min(1.5, Math.min(H / 375, W / 640)) * (set.size || 1)); this.W = W; this.H = H; this.root.style.setProperty('--u', u + 'px'); this.root.style.setProperty('--op', set.op);
    const sw = set.swap ? 1 : 0; this.sw = sw; for (const k in SPOT) { const [x, y, r] = SPOT[k], e = this.btn[k], X = sw ? s.l + x * u : W - s.r - x * u, Y = H - Math.max(0, s.b - 8) - y * u; this.pos = this.pos || {}; this.pos[k] = [X, Y, r * u]; e.style.width = e.style.height = 2 * r * u + 'px'; e.style.left = X - r * u + 'px'; e.style.top = Y - r * u + 'px'; }
    this.home = [sw ? W - s.r - 102 * u : s.l + 102 * u, H - Math.max(0, s.b - 8) - 86 * u]; this.R = 54 * u;
    // dải nút ở đáy cao bấy nhiêu (khung cao 720), mặt đất nằm trên dải này. --pl, --pr: khoảng trống giữa cần và cụm nút
    this.strip = ((131 * u + Math.max(0, s.b - 8)) * 720) / H; if (a.root) { a.root.style.setProperty('--pl', s.l + (sw ? 308 : 162) * u + 'px'); a.root.style.setProperty('--pr', s.r + (sw ? 162 : 308) * u + 'px'); }
    const r = this.ptr.get(this.own); if (r) this.steer(r, r.x, r.y); else this.place(this.home[0], this.home[1], 0, 0); for (const [, q] of this.ptr) q.re = 1;
  }
  // chế độ Học chơi: sáng nút cần bấm. 'S1W' chạm, 'S1E' vuốt lên, 'L' 'R' 'U' 'D' là hướng đẩy cần
  hint(list) {
    const key = list ? list.join() : ''; if (key === this.hk) return; this.hk = key; for (const k in this.btn) this.btn[k].classList.remove('gl', 'gu'); this.stick.classList.remove('gl', 'gL', 'gR', 'gU', 'gD');
    for (const k of list || []) { if (/^[LRUD]$/.test(k)) { this.stick.classList.add('gl', 'g' + k); continue; } const b = this.btn[k === 'BURST' ? 'ULT' : k.slice(0, k[0] === 'S' ? 2 : 9)]; if (b) b.classList.add('gl', ...(/^S\dE$/.test(k) ? ['gu'] : [])); }
  }
  place(x, y, dx, dy) { this.stick.style.transform = `translate(${x}px,${y}px)`; this.knob.style.transform = `translate(${dx}px,${dy}px)`; }
  hitBtn(x, y, slack = 1.16) { let best = null, bd = 1e9; for (const k in this.pos) { if (k === 'ULT' && !this.ultOn) continue; const [X, Y, r] = this.pos[k], d = Math.hypot(x - X, y - Y) / (r * slack); if (d < 1 && d < bd) { bd = d; best = k; } } return best; }
  // only: ngón đang trượt mà chưa có chủ, chỉ cho làm cần
  down(id, x, y, only) {
    this.end(id, 1); const u = this.u, k = only ? null : this.hitBtn(x, y); if (k) { this.press(id, k, x, y); return; }
    if ((this.sw ? x > this.W * 0.54 : x < this.W * 0.46) && y > this.H * 0.22) {
      const m = this.R * 0.9, r = { t: 'stick', ox: Math.max(m, Math.min(this.W - m, x)), oy: Math.max(m, Math.min(this.H - m * 0.7, y)), x, y, sx: x, sy: y, at: performance.now(), dx: 0, dy: 0 }; this.ptr.set(id, r);
      if ((this.sw ? this.W - x : x) > 15 * u) this.take(id, r); return; // sát mép thường là lòng bàn tay, chờ nó nhúc nhích mới tính
    }
    const n = only ? null : this.hitBtn(x, y, 1.6); if (n) this.press(id, n, x, y); // chạm hơi lệch vẫn tính
  }
  // cần thuộc về ngón vừa chạm hoặc vừa trượt gần nhất, nên một ngón cũ không bao giờ giữ cần mãi được
  take(id, r) { const q = this.ptr.get(this.own); if (q && q !== r) { q.sx = q.x; q.sy = q.y; q.at = performance.now(); } this.own = id; this.stick.classList.add('act'); this.steer(r, r.x, r.y); }
  rest() { this.own = null; this.dir = 0; this.stick.classList.remove('act'); this.place(this.home[0], this.home[1], 0, 0); }
  press(id, k, x, y) {
    for (const [q, o] of [...this.ptr]) if (o.k === k) { this.end(q, 1); this.gap |= BIT[k] || 0; } // ngón khác đang giữ nút này (hoặc bị kẹt) thì nhả ra, lần chạm mới vẫn là một lần bấm
    const r = { t: 'btn', k, x, y, f: this.f, done: 0 }; this.ptr.set(id, r); this.btn[k].classList.add('dn'); this.app.tick && this.app.tick(); if (BIT[k]) this.held[id] = BIT[k];
    else if (k === 'ULT' && !(this.ch === 3 && !this.hurt)) { this.fire(B.ULT); r.done = 1; }
  }
  fire(bit, dir = 0) { this.pulse |= bit; this.pulseT = 2; if (dir) { this.dirB = dir; this.dirT = 14; } }
  move(id, x, y) {
    const r = this.ptr.get(id); if (!r) { this.down(id, x, y, 1); return; }
    if (r.t === 'stick') {
      r.x = x; r.y = y; if (this.own === id) { this.steer(r, x, y); return; } const t = performance.now(); // ngón không giữ cần phải trượt dứt khoát mới giành lại được
      if (Math.hypot(x - r.sx, y - r.sy) > 12 * this.u) this.take(id, r); else if (t - r.at > 250) { r.sx = x; r.sy = y; r.at = t; } return;
    }
    const u = this.u; if (r.k[0] === 'S' && !r.done) { r.lift = r.y - y; if (r.lift > 15 * u) { this.fire({ S1: B.S1E, S2: B.S2E, S3: B.S3E }[r.k]); r.done = 1; this.btn[r.k].classList.add('up'); } return; }
    if (r.k === 'ULT' && !r.done) { if (Math.abs(x - r.x) > 15 * u) { this.fire(B.ULT, x > r.x ? B.R : B.L); r.done = 1; } return; }
    if (BIT[r.k]) { const n = this.hitBtn(x, y, 1); if (n && n !== r.k && BIT[n]) { this.btn[r.k].classList.remove('dn'); r.k = n; this.btn[n].classList.add('dn'); this.held[id] = BIT[n]; this.fire(BIT[n]); } }
  }
  // lost: ngón bị máy hủy hoặc đã mất dấu, chỉ nhả chứ không ra chiêu
  // y: chỗ ngón tay rời màn hình. Máy chậm có khi nuốt mất đoạn vuốt, nên lúc nhấc tay vẫn xem lại đã vuốt lên chưa
  end(id, lost, y) {
    const r = this.ptr.get(id); if (!r) return; this.ptr.delete(id); delete this.held[id]; if (r.t === 'stick') { if (this.own === id) this.rest(); return; }
    this.btn[r.k].classList.remove('dn', 'up'); if (lost) return; if (r.k[0] === 'S' && !r.done) this.fire((r.y - y > 15 * this.u ? { S1: B.S1E, S2: B.S2E, S3: B.S3E } : { S1: B.S1W, S2: B.S2W, S3: B.S3W })[r.k]); if (r.k === 'ULT' && !r.done) this.fire(B.ULT); if (BIT[r.k] && r.f === this.f) this.fire(BIT[r.k]);
  }
  steer(r, x, y) {
    if (r.re) { r.re = 0; r.ox = x - r.dx; r.oy = y - r.dy; } // khung hình vừa đổi cỡ thì giữ nguyên hướng đang đẩy
    let dx = x - r.ox, dy = y - r.oy; const d = Math.hypot(dx, dy), R = this.R, u = this.u; if (d > R * 1.25) { const k = (d - R * 1.25) / d; r.ox += dx * k; r.oy += dy * k; dx = x - r.ox; dy = y - r.oy; } // tâm cần đi theo ngón tay để đổi hướng nhanh
    r.dx = dx; r.dy = dy; const a = Math.atan2(-dy, Math.abs(dx)) * 57.3; let v = 0; if (d > 11 * u) { if (a > 34 && d > 25 * u) v |= B.U; if (a < -34 && d > 20 * u) v |= B.D; if (Math.abs(a) < 67) v |= dx > 0 ? B.R : B.L; }
    this.dir = v; const m = Math.min(1, R / Math.max(1, Math.hypot(dx, dy))); this.place(r.ox, r.oy, dx * m, dy * m);
  }
  // gọi đúng một lần mỗi khung luật
  poll() {
    this.f++; for (const [, r] of this.ptr) if (r.t === 'btn' && !r.done && this.f - r.f >= (r.k[0] === 'S' ? 8 : 6)) { if (r.k[0] === 'S') { if (r.lift > 3 * this.u && this.f - r.f < 15) continue; // ngón tay đang vuốt lên thì chờ thêm chút
        this.fire({ S1: B.S1W, S2: B.S2W, S3: B.S3W }[r.k]); r.done = 1; } else if (r.k === 'ULT' && this.f - r.f >= 9) { this.fire(B.ULT); r.done = 1; } }
    let v = this.dir; if (this.dirT > 0) { this.dirT--; v = (v & ~(B.L | B.R)) | this.dirB; } for (const k in this.held) v |= this.held[k]; if (this.gap) { v &= ~this.gap; this.gap = 0; } if (this.pulseT > 0) { v |= this.pulse; if (--this.pulseT === 0) this.pulse = 0; } return v;
  }
  // cập nhật hồi chiêu, năng lượng lên nút (chỉ ghi khi có thay đổi)
  // đang giới thiệu hai bên hoặc người thắng đang tạo dáng thì nút ẩn đi cho khỏi che, chạm vào vẫn ăn
  calm(v) { if (this.quiet !== v) { this.quiet = v; this.root.classList.toggle('calm', v); } }
  refresh(p) {
    const c = CH[p.ch], set = (k, key, v, f) => { const id = k + key; if (this.vis[id] !== v) { this.vis[id] = v; f(this.btn[k], v); } };
    const cd = [[p.cd1, c.s1.cd], [p.ch === 0 ? (p.ch2 > 0 ? 0 : p.ch2t) : p.cd2, c.s2.cd], [p.cd3, c.s3.cd]];
    cd.forEach(([v, m], i) => { const k = 'S' + (i + 1); set(k, 'cd', Math.ceil((v / m) * 40), (e, q) => { e.style.setProperty('--cd', (q / 40) * 360 + 'deg'); e.classList.toggle('wait', q > 0); }); set(k, 's', v > 0 ? Math.ceil(v / 60) : 0, (e, q) => { e.querySelector('span').textContent = q || ''; }); });
    const hurt = inHurt(p) && p.burst === 0 && p.en >= EMAX / 2, full = p.en >= EMAX && !(p.st === S.ATK && p.mv === M.U); this.hurt = hurt; const m = hurt ? 2 : full && !inHurt(p) ? 1 : 0; this.ultOn = m > 0;
    set('ULT', 'm', m, (e, q) => { e.classList.toggle('show', q > 0); e.classList.toggle('burst', q === 2); e.querySelector('span').textContent = q === 2 ? 'BUNG RA' : 'CHIÊU CUỐI'; e.querySelector('em').textContent = q === 1 && p.ch === 3 ? '← →' : ''; });
  }
}
