// Nút chạm cho điện thoại: cần di chuyển nổi bên trái, cụm nút xếp vòng cung bên phải.
// Chạm nút chiêu ra bản W, vuốt lên ra bản E. Nút chiêu cuối chỉ hiện khi dùng được, lúc bị đánh thì đổi thành Bung ra.
import { B, S, EMAX, M } from '../core/const.js';
import { CH } from '../core/data.js';
import { C2, PAL, ALT } from '../gfx/c2d.js';
import { icon } from '../gfx/hud.js';
import { hx } from '../gfx/fx.js';

// tâm nút tính từ góc dưới bên phải, đơn vị là điểm ảnh của màn hình cao 375
const SPOT = { W: [64, 58, 39], E: [149, 46, 34], S1: [218, 66, 28], S2: [156, 122, 28], S3: [82, 146, 28], ULT: [42, 216, 31], DASH: [226, 130, 23] };
const BIT = { W: B.W, E: B.E, DASH: B.DASH };
const inHurt = (p) => p.st === S.HSTUN || p.st === S.AIRHIT || p.st === S.HOLD;

export class Touch {
  constructor(root, app) {
    this.root = root; this.app = app; this.f = 0; this.ptr = new Map(); this.held = {}; this.pulse = 0; this.pulseT = 0; this.dirT = 0; this.dirB = 0; this.dir = 0; this.u = 1; this.vis = {}; this.ch = -1; this.on = 0;
    root.innerHTML = '<div class="stick"><i></i><b></b></div>' + Object.keys(SPOT).map((k) => `<div class="tb t-${k}" data-k="${k}"><canvas></canvas><span></span><em></em></div>`).join('');
    this.stick = root.querySelector('.stick'); this.knob = root.querySelector('.stick b'); this.btn = {}; root.querySelectorAll('.tb').forEach((e) => { this.btn[e.dataset.k] = e; });
    const o = { passive: false }; root.addEventListener('pointerdown', (e) => this.down(e), o); root.addEventListener('pointermove', (e) => this.move(e), o); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) root.addEventListener(n, (e) => this.up(e), o); root.addEventListener('contextmenu', (e) => e.preventDefault());
    for (const n of ['touchstart', 'touchmove', 'touchend']) root.addEventListener(n, (e) => e.preventDefault(), o);
  }
  show(on, ch, alt) { this.on = on; this.root.classList.toggle('on', !!on); if (on) { this.setChar(ch, alt); this.layout(); } else this.release(); }
  release() { this.ptr.clear(); this.held = {}; this.dir = 0; this.pulse = 0; this.dirT = 0; this.stick.classList.remove('act'); for (const k in this.btn) this.btn[k].classList.remove('dn'); }
  setChar(ch, alt) {
    this.ch = ch; const P = alt ? ALT[ch] : PAL[ch]; this.root.style.setProperty('--m', P.m); this.root.style.setProperty('--d', P.d); this.root.style.setProperty('--l', P.l);
    ['S1', 'S2', 'S3'].forEach((k, i) => { const c = this.btn[k].querySelector('canvas'), z = 96; c.width = c.height = z; const g = new C2(c.getContext('2d')); g.cam(1, 0, 0); icon(g, ch, i, z / 2, z / 2, z * 0.27, 0xffffff); this.btn[k].querySelector('em').textContent = i + 1; });
    this.btn.W.querySelector('span').textContent = 'W'; this.btn.E.querySelector('span').textContent = 'E'; this.btn.DASH.querySelector('span').textContent = 'LƯỚT'; this.vis = {};
  }
  layout() {
    const a = this.app, W = a.w, H = a.h, s = a.safe, set = a.set.pad, u = (this.u = Math.min(1.5, Math.min(H / 375, W / 640)) * (set.size || 1)); this.W = W; this.H = H; this.root.style.setProperty('--u', u + 'px'); this.root.style.setProperty('--op', set.op);
    const sw = set.swap ? 1 : 0; this.sw = sw; for (const k in SPOT) { const [x, y, r] = SPOT[k], e = this.btn[k], X = sw ? s.l + x * u : W - s.r - x * u, Y = H - Math.max(0, s.b - 8) - y * u; this.pos = this.pos || {}; this.pos[k] = [X, Y, r * u]; e.style.width = e.style.height = 2 * r * u + 'px'; e.style.left = X - r * u + 'px'; e.style.top = Y - r * u + 'px'; }
    this.home = [sw ? W - s.r - 104 * u : s.l + 104 * u, H - Math.max(0, s.b - 8) - 96 * u]; this.R = 54 * u; this.place(this.home[0], this.home[1], 0, 0);
  }
  place(x, y, dx, dy) { this.stick.style.transform = `translate(${x}px,${y}px)`; this.knob.style.transform = `translate(${dx}px,${dy}px)`; }
  hitBtn(x, y, slack = 1.16) { let best = null, bd = 1e9; for (const k in this.pos) { if (k === 'ULT' && !this.ultOn) continue; const [X, Y, r] = this.pos[k], d = Math.hypot(x - X, y - Y) / (r * slack); if (d < 1 && d < bd) { bd = d; best = k; } } return best; }
  down(e) {
    e.preventDefault(); this.app.unlock && this.app.unlock(); const [x, y] = this.app.local(e.clientX, e.clientY); try { this.root.setPointerCapture(e.pointerId); } catch (_) { /* ngón tay đã nhấc */ }
    const k = this.hitBtn(x, y); if (k) { this.press(e.pointerId, k, x, y); return; }
    const left = this.sw ? x > this.W * 0.54 : x < this.W * 0.46; if (left && y > this.H * 0.22 && ![...this.ptr.values()].some((p) => p.t === 'stick')) { const m = this.R * 0.9, ox = Math.max(m, Math.min(this.W - m, x)), oy = Math.max(m, Math.min(this.H - m * 0.7, y)); this.ptr.set(e.pointerId, { t: 'stick', ox, oy }); this.stick.classList.add('act'); this.steer(this.ptr.get(e.pointerId), x, y); return; }
    const n = this.hitBtn(x, y, 1.6); if (n) this.press(e.pointerId, n, x, y); // chạm hơi lệch vẫn tính
  }
  press(id, k, x, y) {
    const r = { t: 'btn', k, x, y, f: this.f, done: 0 }; this.ptr.set(id, r); this.btn[k].classList.add('dn'); this.app.tick && this.app.tick(); if (BIT[k]) this.held[id] = BIT[k];
    else if (k === 'ULT' && !(this.ch === 3 && !this.hurt)) { this.fire(B.ULT); r.done = 1; }
  }
  fire(bit, dir = 0) { this.pulse |= bit; this.pulseT = 2; if (dir) { this.dirB = dir; this.dirT = 14; } }
  move(e) {
    const r = this.ptr.get(e.pointerId); if (!r) return; e.preventDefault(); const [x, y] = this.app.local(e.clientX, e.clientY); if (r.t === 'stick') { this.steer(r, x, y); return; }
    const u = this.u; if (r.k[0] === 'S' && !r.done) { r.lift = r.y - y; if (r.lift > 15 * u) { this.fire({ S1: B.S1E, S2: B.S2E, S3: B.S3E }[r.k]); r.done = 1; this.btn[r.k].classList.add('up'); } return; }
    if (r.k === 'ULT' && !r.done) { if (Math.abs(x - r.x) > 15 * u) { this.fire(B.ULT, x > r.x ? B.R : B.L); r.done = 1; } return; }
    if (BIT[r.k]) { const n = this.hitBtn(x, y, 1); if (n && n !== r.k && BIT[n]) { this.btn[r.k].classList.remove('dn'); r.k = n; this.btn[n].classList.add('dn'); this.held[e.pointerId] = BIT[n]; this.fire(BIT[n]); } }
  }
  up(e) {
    const r = this.ptr.get(e.pointerId); if (!r) return; this.ptr.delete(e.pointerId); delete this.held[e.pointerId];
    if (r.t === 'stick') { this.dir = 0; this.stick.classList.remove('act'); this.place(this.home[0], this.home[1], 0, 0); return; }
    this.btn[r.k].classList.remove('dn', 'up'); if (r.k[0] === 'S' && !r.done) this.fire({ S1: B.S1W, S2: B.S2W, S3: B.S3W }[r.k]); if (r.k === 'ULT' && !r.done) this.fire(B.ULT); if (BIT[r.k] && r.f === this.f) this.fire(BIT[r.k]);
  }
  steer(r, x, y) {
    let dx = x - r.ox, dy = y - r.oy; const d = Math.hypot(dx, dy), R = this.R, u = this.u; if (d > R * 1.25) { const k = (d - R * 1.25) / d; r.ox += dx * k; r.oy += dy * k; dx = x - r.ox; dy = y - r.oy; } // tâm cần đi theo ngón tay để đổi hướng nhanh
    const a = Math.atan2(-dy, Math.abs(dx)) * 57.3; let v = 0; if (d > 11 * u) { if (a > 34 && d > 25 * u) v |= B.U; if (a < -34 && d > 20 * u) v |= B.D; if (Math.abs(a) < 67) v |= dx > 0 ? B.R : B.L; }
    this.dir = v; const m = Math.min(1, R / Math.max(1, Math.hypot(dx, dy))); this.place(r.ox, r.oy, dx * m, dy * m);
  }
  // gọi đúng một lần mỗi khung luật
  poll() {
    this.f++; for (const [, r] of this.ptr) if (r.t === 'btn' && !r.done && this.f - r.f >= 6) { if (r.k[0] === 'S') { if (r.lift > 4 * this.u && this.f - r.f < 13) continue; // ngón tay đang vuốt lên thì chờ thêm chút
        this.fire({ S1: B.S1W, S2: B.S2W, S3: B.S3W }[r.k]); r.done = 1; } else if (r.k === 'ULT' && this.f - r.f >= 9) { this.fire(B.ULT); r.done = 1; } }
    let v = this.dir; if (this.dirT > 0) { this.dirT--; v = (v & ~(B.L | B.R)) | this.dirB; } for (const k in this.held) v |= this.held[k]; if (this.pulseT > 0) { v |= this.pulse; if (--this.pulseT === 0) this.pulse = 0; } return v;
  }
  // cập nhật hồi chiêu, năng lượng lên nút (chỉ ghi khi có thay đổi)
  // đang giới thiệu hai bên thì nút ẩn đi cho khỏi che bảng tên, chạm vào vẫn ăn
  calm(v) { if (this.quiet !== v) { this.quiet = v; this.root.classList.toggle('calm', v); } }
  refresh(p) {
    const c = CH[p.ch], set = (k, key, v, f) => { const id = k + key; if (this.vis[id] !== v) { this.vis[id] = v; f(this.btn[k], v); } };
    const cd = [[p.cd1, c.s1.cd], [p.ch === 0 ? (p.ch2 > 0 ? 0 : p.ch2t) : p.cd2, c.s2.cd], [p.cd3, c.s3.cd]];
    cd.forEach(([v, m], i) => { const k = 'S' + (i + 1); set(k, 'cd', Math.ceil((v / m) * 40), (e, q) => { e.style.setProperty('--cd', (q / 40) * 360 + 'deg'); e.classList.toggle('wait', q > 0); }); set(k, 's', v > 0 ? Math.ceil(v / 60) : 0, (e, q) => { e.querySelector('span').textContent = q || ''; }); });
    const hurt = inHurt(p) && p.burst === 0 && p.en >= EMAX / 2, full = p.en >= EMAX && !(p.st === S.ATK && p.mv === M.U); this.hurt = hurt; const m = hurt ? 2 : full && !inHurt(p) ? 1 : 0; this.ultOn = m > 0;
    set('ULT', 'm', m, (e, q) => { e.classList.toggle('show', q > 0); e.classList.toggle('burst', q === 2); e.querySelector('span').textContent = q === 2 ? 'BUNG RA' : 'CHIÊU CUỐI'; e.querySelector('em').textContent = q === 1 && p.ch === 3 ? '← →' : ''; });
  }
}
