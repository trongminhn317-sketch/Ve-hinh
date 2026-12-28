// Khung của cả game: co giãn theo màn hình, chuyển trang, mở trận, tạm dừng, thông báo.
import { $, h, btn, navMove, focusables, wait, clamp } from './dom.js';
import { load, save } from './store.js';
import { Input } from '../game/input.js';
import { Touch } from '../game/touch.js';
import { Sound, IOS } from '../audio/sound.js';
import { Sketch } from './sketch.js';
import { Scene } from '../gfx/scene.js';
import { Match, Replay } from '../game/match.js';

// các nấc chất lượng khi để tự động: máy đuối thì xuống dần
const STEPS = [[2, 2], [2, 1.4], [1, 1.4], [1, 1], [0, 1], [0, 0.75]];

export class App {
  constructor(screens) {
    this.SC = screens; this.set = load(); this.root = $('#app'); this.ui = $('#ui'); this.over = $('#over'); this.cv = $('#cv'); this.stack = []; this.scr = null; this.match = null; this.scene = null; this.safe = { l: 0, r: 0, t: 0, b: 0 }; this.modals = []; this.busy = 0;
    this.isTouch = matchMedia('(pointer: coarse)').matches || /[?&]touch=1/.test(location.search); this.qi = this.isTouch ? ((navigator.deviceMemory || 4) <= 3 ? 3 : 2) : 0; this.input = new Input(this.set); this.snd = new Sound(this.set, () => (this.match || this.demo ? this.scene : null)); this.touch = new Touch($('#pad'), this);
    this.probe = h('div', { style: { position: 'fixed', visibility: 'hidden', 'pointer-events': 'none', 'padding-left': 'env(safe-area-inset-left)', 'padding-right': 'env(safe-area-inset-right)', 'padding-top': 'env(safe-area-inset-top)', 'padding-bottom': 'env(safe-area-inset-bottom)' } }); document.body.append(this.probe);
    this.sketch = new Sketch($('#bg')); this.pauseB = h('button.pauseb', { type: 'button', 'aria-label': 'Tạm dừng', on: { click: () => this.askPause() } }, h('i'), h('i')); this.root.append(this.pauseB); this.layout = this.layout.bind(this); this.wire(); this.layout(); this.loop = this.loop.bind(this); this.last = 0; requestAnimationFrame(this.loop);
  }
  save() { save(this.set); }
  // ---------- kích thước ----------
  local(x, y) { return this.rot ? [y, this.W - x] : [x, y]; }
  layout() {
    const W = (this.W = innerWidth), H = (this.H = innerHeight), rot = (this.rot = this.isTouch && H > W * 1.05 && !this.typing ? 1 : 0); this.w = rot ? H : W; this.h = rot ? W : H; const cs = getComputedStyle(this.probe), f = (k) => parseFloat(cs.getPropertyValue('padding-' + k)) || 0, L = f('left'), R = f('right'), T = f('top'), B = f('bottom'); this.safe = rot ? { l: T, r: B, t: R, b: L } : { l: L, r: R, t: T, b: B };
    const S = this.root.style; S.setProperty('--W', W + 'px'); S.setProperty('--px', this.h / 720 + 'px'); S.width = this.w + 'px'; S.height = this.h + 'px'; this.root.classList.toggle('rot', !!rot); const fs = (this.fs = clamp(Math.max(Math.min(this.w / 72, this.h / 33), Math.min(this.h / 33, this.w / 59, 11)), 9, 25)); document.documentElement.style.fontSize = fs + 'px'; for (const k of ['l', 'r', 't', 'b']) S.setProperty('--s' + k, this.safe[k] + 'px'); this.root.classList.toggle('touch', this.isTouch); this.root.classList.toggle('tall', this.w / this.h < 1.55);
    this.sketch.resize(this.w, this.h, devicePixelRatio || 1); this.sizeScene(); if (this.touch.on) this.touch.layout(); if (this.scr && this.scr.size) this.scr.size();
  }
  quality() { const q = this.set.q; if (q === 'auto') return STEPS[this.qi]; return [[0, 1], [1, 1.5], [2, 2]][+q] || [1, 1.5]; }
  sizeScene() { if (!this.scene) return; const box = this.demoBox, r = box ? [box.clientWidth, box.clientHeight] : [this.w, this.h], [q, d] = this.quality(); let dpr = Math.min(d, devicePixelRatio || 1); if (d < 1) dpr = d * Math.min(1.5, devicePixelRatio || 1); dpr = Math.min(dpr, Math.sqrt(2.4e6 / Math.max(1, r[0] * r[1]))); if (r[0] < 2 || r[1] < 2) return; const k = 720 / r[1], ph = this.isTouch && !box ? 1 : 0; this.scene.setOptions({ q, shake: this.set.shake, flash: this.set.flash, phone: ph }); this.scene.safe = box ? { l: 0, r: 0, t: 0, b: 0 } : { l: this.safe.l * k, r: this.safe.r * k, t: this.safe.t * k, b: this.safe.b * k }; this.scene.resize(r[0], r[1], dpr); this.scene.fonts = {}; }
  degrade() { if (this.qi < STEPS.length - 1) { this.qi++; this.sizeScene(); } }
  getScene() { if (!this.scene) { const [q] = this.quality(); this.scene = new Scene(this.cv, { q, shake: this.set.shake, flash: this.set.flash, phone: this.isTouch ? 1 : 0 }); this.sizeScene(); } return this.scene; }
  unlock(ev) { this.snd.unlock(ev); }

  // ---------- sự kiện chung ----------
  wire() {
    addEventListener('resize', this.layout); addEventListener('orientationchange', () => setTimeout(this.layout, 250)); for (const n of ['pointerdown', 'keydown', 'touchend', 'click']) addEventListener(n, () => this.unlock(n), { capture: true }); addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('dblclick', (e) => e.preventDefault());
    addEventListener('touchstart', () => { if (!this.isTouch) { this.isTouch = true; this.layout(); } const m = this.match; if (m && !m.paused && !m.over && !this.rep && !this.modals.length && !this.touch.on) this.showPad(1); }, { passive: true }); // đang mở thẻ bài hay bảng kết quả thì chạm vào đâu cũng không gọi nút ra
    this.root.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; const b = e.target.closest && e.target.closest('.btn,.card,.snd'); if (b && b !== this.hov && !b.disabled) this.snd.ui('move'); this.hov = b; });
    this.root.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button,a'); if (b && !b.dataset.mute) this.snd.ui(b.dataset.snd || 'ok'); }, true);
    addEventListener('keydown', (e) => this.key(e)); addEventListener('popstate', () => { if (this.skipPop) { this.skipPop = 0; return; } this.backKey(true); }); document.addEventListener('visibilitychange', () => { if (!document.hidden) { this.veLai(); return; } if (this.match && !this.match.net && !this.match.paused && !this.match.over) { const n = this.modals.length; this.askPause(); this.tuDung = this.modals.length > n ? this.modals[n] : null; } }); history.replaceState({ d: 0 }, ''); this.guard();
    for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, () => setTimeout(this.layout, 120));
  }
  // giữ một bước lịch sử để nút Quay lại của điện thoại không thoát khỏi game
  guard() { if (!history.state || !history.state.g) history.pushState({ g: 1 }, ''); }
  backKey(pop) { if (pop) this.guard(); if (this.modals.length) { const m = this.modals[this.modals.length - 1]; if (m.close) m.close(); return; } if (this.match) { if (!this.match.over) this.askPause(); return; } if (this.stack.length > 1) { this.snd.ui('back'); this.back(); } }
  key(e) {
    if (this.input.listen || /INPUT|TEXTAREA/.test(e.target.tagName) && e.key !== 'Escape' && e.key !== 'Enter') return; const c = e.code; if (this.isTouch && this.match && this.input.on && this.touch.on && this.input.used(c)) this.showPad(0);
    if (c === 'Escape' || (c === 'KeyP' && this.match && !this.match.paused && !this.input.used('KeyP'))) { e.preventDefault(); this.backKey(); return; } const top = this.top(); if (this.match && this.input.on && !this.modals.length) { this.match.key && this.match.key(e); return; }
    if (top && top.key && top.key(e)) { e.preventDefault(); return; } const d = { ArrowLeft: 0, ArrowRight: 1, ArrowUp: 2, ArrowDown: 3 }[c]; if (d !== undefined && !(e.target.tagName === 'INPUT' && (d < 2 || e.target.type !== 'range'))) { e.preventDefault(); if (navMove(top ? top.el : this.ui, d)) this.snd.ui('move'); }
  }
  top() { return this.modals.length ? this.modals[this.modals.length - 1] : this.scr; }
  // tay cầm điều khiển bảng chọn
  padNav() {
    const P = this.input.pads(); let v = 0; for (const p of P) { const b = (i) => p.buttons[i] && p.buttons[i].pressed, x = p.axes[0] || 0, y = p.axes[1] || 0; if (x < -0.6 || b(14)) v |= 1; if (x > 0.6 || b(15)) v |= 2; if (y < -0.6 || b(12)) v |= 4; if (y > 0.6 || b(13)) v |= 8; if (b(0)) v |= 16; if (b(1)) v |= 32; if (b(9)) v |= 64; } const dn = v & ~(this.pv || 0); this.pv = v; if (!dn) return; const t = this.top(); if (!t) return; for (let i = 0; i < 4; i++) if (dn & (1 << i)) { if (!(t.key && t.key({ code: ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'][i], pad: 1, preventDefault() {} }))) navMove(t.el, i); this.snd.ui('move'); }
    if (dn & 16) { this.unlock(); const a = document.activeElement; if (a && t.el.contains(a)) a.click(); else navMove(t.el, 3); } if (dn & 32) this.backKey(); if (dn & 64 && this.modals.length && this.modals[this.modals.length - 1].pause) this.backKey();
  }
  // giữ màn hình điện thoại sáng khi đang đấu hoặc đang chờ bạn vào phòng
  async awake() {
    if (!navigator.wakeLock || this.wlb) return; const need = !document.hidden && !!(this.match || this.net); if (need === !!this.wl || (need && this.wlf > 3)) return; this.wlb = 1;
    try { if (need) { const w = await navigator.wakeLock.request('screen'); this.wl = w; this.wlf = 0; w.addEventListener('release', () => { if (this.wl === w) this.wl = null; }); } else { const w = this.wl; this.wl = null; await w.release(); } } catch (e) { this.wlf = (this.wlf || 0) + 1; } this.wlb = 0;
  }
  loop(t) { requestAnimationFrame(this.loop); const dt = Math.min(0.1, (t - (this.last || t)) / 1000); this.last = t; if ((this.wt = (this.wt || 0) + dt) > 1) { this.wt = 0; this.awake(); } const inG = this.match && !this.match.paused && !this.modals.length, end = !!(this.match && (this.match.over || this.rep)); if (end !== this.wasEnd) { this.wasEnd = end; this.root.classList.toggle('ended', end); } if (!inG) this.padNav(); if (!this.match && !document.hidden) { this.sketch.draw(dt); if (this.scr && this.scr.tick) this.scr.tick(dt, t / 1000); } if (this.modals.length) { const m = this.modals[this.modals.length - 1]; if (m.tick) m.tick(dt, t / 1000); } }

  // ---------- chuyển trang ----------
  async go(name, params = {}, o = {}) {
    if (this.busy) return; this.busy = 1; const cur = this.scr, first = !cur; if (!o.back) { if (o.root) this.stack.length = 0; if (o.replace) this.stack.pop(); this.stack.push({ name, params }); } if (!first && !o.fast) { this.snd.ui('page'); this.root.classList.add('turn'); await wait(170); } if (cur) { cur.leave && cur.leave(); cur.el.remove(); }
    let s; try { s = this.SC[name](this, params); } catch (e) { console.error(e); this.busy = 0; this.root.classList.remove('turn'); throw e; } s.name = name; this.scr = s; s.el.classList.add('screen', 's-' + name); this.ui.append(s.el); this.ui.hidden = false; this.root.classList.toggle('menu', !this.match); this.sketch.at = s.at || [0.5, 0.5, 1]; this.sketch.a = s.a ?? 0.32; this.sketch.show(s.sk ?? -1); if (s.enter) s.enter(); if (s.music !== undefined ? s.music : !this.match) this.snd.music(s.music || 'menu'); if (s.size) s.size();
    this.busy = 0; if (!first && !o.fast) { await wait(30); this.root.classList.add('turned'); await wait(200); this.root.classList.remove('turn', 'turned'); } return s;
  }
  back(n = 1) { if (this.stack.length <= n) return this.go('title', {}, { root: 1 }); for (let i = 0; i < n; i++) this.stack.pop(); const s = this.stack[this.stack.length - 1]; return this.go(s.name, s.params, { back: 1 }); }
  hideUi() { if (this.scr) { this.scr.leave && this.scr.leave(); this.scr.el.remove(); this.scr = null; } this.ui.hidden = true; this.root.classList.remove('menu'); }

  // ---------- hộp nổi ----------
  modal(el, o = {}) { const w = h('div.modal', { cls: o.cls || '' }, el), m = { el: w, close: null, pause: o.pause, key: o.key, tick: o.tick }; this.over.append(w); this.modals.push(m); const prev = document.activeElement; m.close = (v) => { const i = this.modals.indexOf(m); if (i < 0) return; this.modals.splice(i, 1); w.classList.add('out'); setTimeout(() => w.remove(), 160); if (prev && prev.isConnected && prev.focus) prev.focus({ preventScroll: true }); o.onClose && o.onClose(v); }; if (o.dismiss) el.prepend(h('button.mx', { type: 'button', 'aria-label': 'Đóng', 'data-snd': 'back', on: { click: () => m.close() } }, '×')); if (o.dismiss) w.addEventListener('pointerdown', (e) => { if (e.target === w) { this.snd.ui('back'); m.close(); } }); const d = focusables(w).find((e) => e.classList.contains('def')); if (d) d.focus({ preventScroll: true }); return m; }
  ask(title, text, yes, no = 'Thôi') { return new Promise((ok) => { let m; const fin = (v) => { m.close(); ok(v); }; m = this.modal(h('div.paper.ask', null, h('h3', null, title), text ? h('p', null, text) : null, h('div.row', null, btn(no, () => fin(false), '', { 'data-snd': 'back' }), btn(yes, () => fin(true), 'main def')))); m.el.addEventListener('close', () => ok(false)); }); }
  toast(s, ms = 2600) { const e = h('div.toast', null, s); this.over.append(e); setTimeout(() => e.classList.add('out'), ms); setTimeout(() => e.remove(), ms + 300); return e; }

  // ---------- toàn màn hình ----------
  get canFull() { const d = document.documentElement; return !!(d.requestFullscreen || d.webkitRequestFullscreen); }
  get isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  async full(on = !this.isFull) { const d = document.documentElement; try { if (on && !this.isFull) { await (d.requestFullscreen ? d.requestFullscreen({ navigationUI: 'hide' }) : d.webkitRequestFullscreen()); if (this.isTouch && screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape').catch(() => {}); } else if (!on && this.isFull) await (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen()); } catch (e) { /* trình duyệt từ chối thì thôi */ } }

  // ---------- trận đấu ----------
  showPad(on) { const m = this.match, i = m ? m.o.touchI : undefined; if (i === undefined) { this.touch.show(0); return; } const same = m.o.c[0] === m.o.c[1]; this.touch.show(on, m.o.c[i], same && i === 1); }
  async startMatch(o) {
    if (this.busy) return null; this.busy = 2; if (this.isTouch && !this.set.nofull) this.full(true); this.snd.ui('page'); this.root.classList.add('turn', 'loadm'); await wait(200); this.endMatch(); this.hideUi(); this.demoBox = null; this.root.insertBefore(this.cv, this.root.firstChild); try { this.getScene(); } catch (e) { this.busy = 0; this.root.classList.remove('turn', 'loadm'); console.error(e); this.go('nogl', {}, { root: 1 }); return null; }
    this.sizeScene(); const m = (this.match = new Match(this, o)); this.last0 = o; m.start(); this.root.classList.add('ingame'); this.showPad(this.isTouch ? 1 : 0); await wait(60); this.root.classList.add('turned'); this.busy = 0; await wait(220); this.root.classList.remove('turn', 'turned', 'loadm'); return this.match === m ? m : null; // trận đã bị bỏ ngay lúc lật trang thì thôi
  }
  endMatch() { if (this.match) { this.match.stop(); this.match = null; } this.root.classList.remove('ingame', 'training'); this.touch.show(0); }
  async leaveMatch(name = 'title', params = {}, o = { root: 1 }) {
    const k = (this.lv = (this.lv || 0) + 1); while (this.modals.length) this.modals[this.modals.length - 1].close(); while (this.busy === 2) await wait(30); // trận đang dựng dở thì đợi xong rồi mới rời, không thì màn hình trống trơn
    if (k !== this.lv) return; this.endMatch(); // hộp vừa đóng đã tự rời trận thì khỏi lật trang hai lần
    await this.go(name, params, o);
  }
  // iPhone hay mất tiếng sau khi rời trang: quay lại thì hiện bảng Tạm dừng có nút bật lại tiếng. Đang chơi online thì chỉ hiện nút nhỏ, vì trận không dừng được.
  veLai() {
    if (!IOS || !this.snd.s || !(this.set.sfx > 0 || this.set.mus > 0) || this.over.querySelector('.velai')) return; const cuu = () => { this.snd.cuu(); this.save(); };
    if (this.net || (this.match && this.match.net)) { const b = h('button.btn.small.velai.noi', { type: 'button', on: { click: () => { cuu(); b.remove(); } } }, 'Mất tiếng? Bật lại'); this.over.append(b); setTimeout(() => b.remove(), 9000); return; }
    const nen = this.tuDung; this.tuDung = null; if (nen) nen.el.classList.add('hid'); let lan = 0; const nut = btn('Mất tiếng? Bật lại', () => { if (lan++) { location.reload(); return; } cuu(); loi.textContent = 'Đã bật lại, chờ một chút. Nghe thấy nhạc chưa?'; nut.textContent = 'Vẫn câm? Tải lại game'; }, ''), loi = h('p', null, 'Vào lại mà không nghe thấy gì thì bấm nút dưới.');
    const M = this.modal(h('div.paper.ask.velai', null, h('h3', null, 'Tạm dừng'), h('div.col', null, btn('Chơi tiếp', () => M.close(), 'main def'), loi, nut)), { cls: 'dim', onClose: () => { if (!nen) return; nen.el.classList.remove('hid'); if (this.modals.includes(nen)) nen.close(); } });
  }
  askPause() { const m = this.match; if (!m || m.over || this.modals.length || this.root.classList.contains('turn')) return; /* đang lật trang thì khoan */ if (m.onPause) { m.onPause(); return; } m.pause(1); this.touch.show(0); this.snd.ui('page'); this.SC.pause(this, m, () => { m.pause(0); this.showPad(this.isTouch ? 1 : 0); }); }
  replay(m, done) { const r = m.replay(); if (!r) return false; m.run = 0; cancelAnimationFrame(m.raf); const p = new Replay(this, m, r, () => { this.rep = null; m.run = 1; m.last = 0; this.scene.reset(); m.raf = requestAnimationFrame(m.loop); done(); }); this.rep = p; p.start(); return true; }
}
