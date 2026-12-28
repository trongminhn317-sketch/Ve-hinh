// Các mảnh giao diện dùng lại ở nhiều màn hình: bệ nhân vật, biểu tượng chiêu, thẻ định lý, danh sách chiêu.
import { h, btn } from './dom.js';
import { Figure, C2, PAL, ALT, portrait } from '../gfx/c2d.js';
import { COL } from '../gfx/gl.js';
import { icon } from '../gfx/hud.js';
import { fsvg } from '../gfx/math.js';
import { hx, polyPts, tint, cl, ez } from '../gfx/fx.js';
import { TOP } from '../gfx/rig.js';
import { INFO, STAGE_INFO } from '../data/info.js';
import { FM } from '../data/formulas.js';
import { CH } from '../core/data.js';
import { ACT, keyName } from '../game/input.js';
void ACT;

// Số nhân vật lấy thẳng từ dữ liệu: thêm người mới vào CH và INFO là mọi màn hình tự có thêm người đó
export const NCH = INFO.length, ALL = INFO.map((_, i) => i), anyC = () => Math.floor(Math.random() * NCH), anyS = () => Math.floor(Math.random() * STAGE_INFO.length);
export const PICK = [['S1E'], ['S2W'], ['E'], ['W', 'W2', 'E'], ['S1W'], ['S1W']];   // động tác khi vừa được chọn
const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai']; export const chu = (n) => SO[n] || String(n), Chu = (n) => chu(n)[0].toUpperCase() + chu(n).slice(1);

// ---------- bệ nhân vật: hình gốc bằng giấy phía sau, nhân vật thở và ra đòn thử ----------
export class Stand {
  constructor(app, o = {}) { this.app = app; this.o = { face: 1, z: 1, ...o }; this.cv = h('canvas.stand'); this.g = new C2(this.cv.getContext('2d')); this.f = null; this.ch = -1; this.t = 0; this.pop = 0; this.next = 2 + Math.random() * 3; }
  set(ch, alt = 0, seq = null) { if (ch < 0) { this.ch = -1; this.f = null; return; } if (this.ch !== ch || this.alt !== alt) { this.ch = ch; this.alt = alt; this.f = new Figure(ch, alt, this.app.isTouch ? 1.6 : 2); this.pop = 1; } if (seq) this.f.play(seq); }
  size() { const r = this.cv, w = r.clientWidth, H = r.clientHeight; if (!w) return; this.d = Math.min(2, devicePixelRatio || 1); this.w = w; this.h = H; r.width = Math.round(w * this.d); r.height = Math.round(H * this.d); }
  tick(dt) {
    if (!this.w || this.w !== this.cv.clientWidth) this.size(); if (!this.w) return; const c = this.g.c, d = this.d; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cv.width, this.cv.height); this.t += dt; if (!this.f) return; this.pop = Math.max(0, this.pop - dt * 4);
    const z = Math.min(this.h / Math.max(300, TOP[this.ch] * 1.06 + 34), this.w / 250) * this.o.z, P = this.alt ? ALT[this.ch] : PAL[this.ch], k = 1 - this.pop, f = this.o.face; this.g.cam(z * d, this.w * d / 2 - f * this.pop * 60 * d, (this.h - 26 * z) * d); shape(this.g, this.ch, P, this.t, ez.back(cl(k * 1.2)));
    const g = this.g; g.m(0, 6, 0, 1, 0.16); c.beginPath(); c.arc(0, 0, 82, 0, 7); c.fillStyle = 'rgba(18,20,28,.24)'; c.fill(); if (this.o.idle && (this.next -= dt) < 0) { this.next = 4 + Math.random() * 4; this.f.play(IDLE[this.ch][Math.floor(Math.random() * 3)]); } this.f.update(dt * 60); this.f.draw(g, f * -8, 0, f, 1.06);
  }
}
const IDLE = [[['W', 'W2', 'E'], ['D'], ['S2W']], [['W', 'E'], ['D'], ['S1W']], [['W', 'E'], ['E'], ['S2W']], [['W', 'W2', 'E'], ['D'], ['S3W']], [['W', 'E'], ['E'], ['S2W']], [['W', 'W2', 'E'], ['D'], ['S1W']]];
// cả nhóm trên một bức: vẽ hết các hình phía sau trước rồi mới tới người, để không ai che mặt ai
export class Cast {
  constructor(app, order) { this.app = app; this.cv = h('canvas.castc'); this.g = new C2(this.cv.getContext('2d')); this.t = 0; this.next = 1.6; this.F = order.map((c, i) => ({ c, f: new Figure(c, 0, app.isTouch ? 1.5 : 2), face: i < order.length / 2 ? 1 : -1, t: -0.25 - i * 0.12, hop: 0 })); }
  play(i, seq) { const q = this.F[i]; q.f.play(seq || SHOW[q.c][Math.floor(Math.random() * SHOW[q.c].length)]); q.hop = 1; }
  tick(dt) {
    const r = this.cv, w = r.clientWidth, H = r.clientHeight; if (!w) return; const d = Math.min(2, devicePixelRatio || 1); if (r.width !== Math.round(w * d) || r.height !== Math.round(H * d)) { r.width = Math.round(w * d); r.height = Math.round(H * d); } const g = this.g, c = g.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, r.width, r.height); this.t += dt; if ((this.next -= dt) < 0) { this.next = 1.4 + Math.random() * 2; this.play(Math.floor(Math.random() * this.F.length)); }
    const n = this.F.length, sw = w / n, z = Math.min(H / 316, sw / 172), at = (i) => { const q = this.F[i], k = ez.back(cl(q.t / 0.45)); g.cam(z * d, (sw * (i + 0.5)) * d, (H - 14 * z + (1 - k) * H) * d); return k; };
    this.F.forEach((q, i) => { q.t += dt; q.hop = Math.max(0, q.hop - dt * 2.4); const k = at(i); if (k > 0) shape(g, q.c, PAL[q.c], this.t + i * 2, 0.92 + 0.06 * Math.sin(q.hop * 9) * q.hop); }); this.F.forEach((q, i) => { const k = at(i); g.m(0, 4, 0, 1, 0.15); c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fillStyle = 'rgba(18,20,28,.22)'; c.fill(); q.f.update(dt * 60); if (k > 0) q.f.draw(g, q.face * -8, 0, q.face, 1.02); });
  }
}
const SHOW = [[['W', 'W2', 'E'], ['S1E'], ['S2W'], ['WIN']], [['W', 'E'], ['S1W'], ['S2W'], ['WIN']], [['W', 'E'], ['S2W'], ['S1W'], ['WIN']], [['W', 'W2', 'E'], ['S3W'], ['S1W'], ['WIN']], [['W', 'E'], ['S2W'], ['S1W'], ['WIN']], [['W', 'W2', 'E'], ['S1W'], ['D'], ['WIN']]];
// hình gốc của từng người (tam giác vuông, đường tròn, 17 cạnh, dải hẹp dần, ngăn kéo, trang sách chừa lề)
function shape(g, ch, P, t, k) {
  if (k <= 0) return; const m = hx(P.m), l = hx(P.l), sh = COL(0x12141c, 0.16), y0 = -128, W = COL(0xffffff), L = COL(tint(l, 0.2)), M = COL(m); const pl = (p, c, dx = 0, dy = 0) => g.poly(p.map((v, i) => (i & 1 ? (v - y0) * k + y0 + dy : v * k + dx)), c), s = Math.sin(t * 0.7) * 0.02;
  if (ch === 0) { const T = [-118, 4, 122, 4, 122, -262]; pl(T, sh, 7, 9); pl([-130, 10, 128, 10, 128, -276], W); pl(T, L); g.path([106, 4, 106, -12, 122, -12].map((v, i) => (i & 1 ? (v - y0) * k + y0 : v * k)), 3, M); }
  else if (ch === 1) { g.circle(7, y0 + 9, 126 * k, sh); g.circle(0, y0, 128 * k, W); g.circle(0, y0, 122 * k, L); g.circle(0, y0, 96 * k, COL(m, 0.3), 2); const a = t * 0.8; g.line(0, y0, Math.cos(a) * 96 * k, y0 + Math.sin(a) * 96 * k, 2, COL(m, 0.4)); g.circle(Math.cos(a) * 96 * k, y0 + Math.sin(a) * 96 * k, 6, M); }
  else if (ch === 2) { const q = (r, x = 0, y = 0) => polyPts(x, y0 + y, r * k, 17, -Math.PI / 2 + t * 0.05); g.poly(q(126, 7, 9), sh); g.poly(q(129), W); g.poly(q(123), L); g.path(q(98), 2, COL(m, 0.35), 1, 0, 0, true); }
  else if (ch === 3) { let x = -122, w = 118; for (let i = 0; i < 7; i++) { const H = 262; g.box(x * k + 6, (-H - 2 - y0) * k + y0 + 8, w * k, H * k, sh); g.box(x * k - 3, (-H - 5 - y0) * k + y0, (w + 6) * k, (H + 6) * k, W); g.box(x * k, (-H - 2 - y0) * k + y0, w * k, H * k, i & 1 ? COL(tint(m, 0.55)) : L); x += w + 6; w *= 0.52; } }
  else if (ch === 5) { // trang sách: lề bên trái chừa ra, đường cong có tiếp tuyến nằm ngang ở đỉnh
    const q = [-114, -262, 76, -262, 118, -220, 118, 4, -114, 4]; pl(q, sh, 7, 9); pl([-122, -270, 80, -270, 126, -224, 126, 12, -122, 12], W); pl(q, L); pl([76, -262, 76, -220, 118, -220], COL(tint(m, 0.45))); const X = (v) => v * k, Y = (v) => (v - y0) * k + y0;
    g.line(X(-66), Y(-256), X(-66), Y(-2), 2.5, COL(0xd0483a, 0.55)); for (let i = 0; i < 4; i++) g.line(X(-50), Y(-52 + i * 14), X(i === 3 ? 30 : 100), Y(-52 + i * 14), 3, COL(m, 0.22)); const c = []; for (let i = -10; i <= 10; i++) c.push(X(22 + i * 7.4), Y(-206 + i * i * 1.25)); g.path(c, 4, COL(m, 0.55)); g.line(X(-34), Y(-206), X(78), Y(-206), 2.5, M); g.circle(X(22), Y(-206), 6 + Math.sin(t * 2), M);
  }
  else { g.box(-120 * k + 7, y0 - 126 * k + 9, 240 * k, 252 * k, sh); g.box(-126 * k, y0 - 132 * k, 252 * k, 264 * k, W); for (let i = 0; i < 6; i++) { const u = i % 2, v = Math.floor(i / 2), op = Math.max(0, Math.sin(t * 0.9 + i * 1.7)) * 5; g.box((-118 + u * 120) * k, y0 + (-124 + v * 84) * k + op, 114 * k, 78 * k, i % 3 === 0 ? COL(tint(m, 0.5)) : L); g.circle((-61 + u * 120) * k, y0 + (-85 + v * 84) * k + op, 5, M); } }
  void s;
}

// ---------- hình nhỏ ----------
export function moveIcon(ch, k, px, alt = 0) { const c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1), P = alt ? ALT[ch] : PAL[ch]; c.width = c.height = Math.round(px * d); c.className = 'mic'; const g = new C2(c.getContext('2d')); g.cam((px * d) / 100, 0, 0); if (k < 3) icon(g, ch, k, 50, 50, 30, 0xffffff); else ULTI(g, ch); c.style.background = P.m; return c; }
function ULTI(g, ch) { const W = 0xffffffff, w = 6; if (ch === 0) { g.path([26, 62, 74, 62, 74, 26], w, W, 1, 0, 0, true); g.box(20, 68, 60, 14, W, 0, 5); } else if (ch === 1) { for (let i = 0; i < 3; i++) g.arc(50, 78 - i * 4, 14 + i * 13, 5, Math.PI, Math.PI, W); g.line(14, 80, 86, 80, 6, W); } else if (ch === 2) { [[50, 26], [36, 50], [64, 50], [22, 74], [50, 74], [78, 74]].forEach(([x, y]) => g.circle(x, y, 9, W)); } else if (ch === 3) { g.box(20, 36, 60, 10, W); g.box(20, 56, 60, 10, W); } else if (ch === 5) { g.path([24, 18, 76, 18, 76, 82, 24, 82], 5, W, 1, 0, 0, true); g.line(38, 18, 38, 82, 4, W); for (let i = 0; i < 4; i++) g.line(46, 32 + i * 11, i === 3 ? 56 : 68, 32 + i * 11, 4, W); g.line(31, 30, 31, 60, 4, W); } else { g.path([26, 66, 32, 34, 50, 22, 68, 34, 74, 66], w, W, 1, 0, 0, true); g.circle(50, 78, 7, W); } }
const PORT = new Map(); export function face(ch, px, ex = 0, alt = 0) { const k = [ch, px, ex, alt].join(); let c = PORT.get(k); if (!c) PORT.set(k, (c = portrait(ch, Math.round(px * Math.min(2, devicePixelRatio || 1)), ex, alt))); const e = document.createElement('canvas'); e.width = c.width; e.height = c.height; e.getContext('2d').drawImage(c, 0, 0); e.className = 'face'; return e; }
// công thức: chiều rộng tự co nếu khung hẹp
export const fm = (k, cls = '') => { const f = FM[k]; if (!f) return h('span'); const s = h('span.fmx', { cls, html: fsvg(k) }), v = s.firstChild; const [, , w, H] = f[0]; v.style.height = 'auto'; v.style.width = ((w + 60) / 1000).toFixed(2) + 'em'; v.style.maxWidth = '100%'; v.style.aspectRatio = `${w + 60} / ${H + 60}`; return s; };
export const FMK = [['pyt0', 'pyt1', 'pyt2', 'pyt3', 'pytU'], ['eul0', 'eul1', 'eul2', 'eul3', 'eulU'], ['gau0', 'gau1', 'gau2', 'gau3', 'gauU'], ['cau0', 'cau1', 'cau2', 'cau3', 'cauU'], ['dir0', 'dir1', 'dir2', 'dir3', 'dirU'], ['fmt0', 'fmt1', 'fmt2', 'fmt3', 'fmtU']];

export const vars = (ch, alt = 0) => { const P = alt ? ALT[ch] : PAL[ch]; return { '--m': P.m, '--l': P.l, '--d': P.d }; };
export function bars(ch) { const B = INFO[ch].bars; return h('div.bars', { style: vars(ch) }, Object.keys(B).map((k) => h('div.barr', null, h('span', null, k), h('i', null, ...[1, 2, 3, 4, 5].map((n) => h('b', { cls: n <= B[k] ? 'on' : '' })))))); }
export const seg = (opts, val, fn, cls = '') => { const e = h('div.seg', { cls, role: 'radiogroup' }); const put = (v) => { [...e.children].forEach((b, i) => b.classList.toggle('on', opts[i][0] === v)); }; for (const [v, label] of opts) e.append(h('button', { type: 'button', 'data-snd': 'tick', on: { click: () => { put(v); fn(v); } } }, label)); put(val); e.put = put; return e; };
export const toggle = (label, val, fn) => { let v = !!val; const b = h('button.tog', { type: 'button', 'data-snd': 'tick', cls: v ? 'on' : '', 'aria-pressed': v, on: { click: () => { v = !v; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); fn(v ? 1 : 0); } } }, h('i'), h('span', null, label)); return b; };
export const slider = (label, val, fn, end) => { const r = h('input', { type: 'range', min: '0', max: '100', step: '5', value: String(Math.round(val * 100)), 'aria-label': label, on: { input: () => { r.style.setProperty('--v', r.value + '%'); fn(r.value / 100); }, change: () => end && end() } }); r.style.setProperty('--v', r.value + '%'); return h('label.sld', null, h('span', null, label), r); };

// ---------- cách bấm chiêu theo thiết bị ----------
export function keycap(app, k, lay = 'solo') {
  if (app.isTouch) { const T = { L: '←', R: '→', U: '↑', D: '↓', W: 'W', E: 'E', S1: '①', S2: '②', S3: '③', S1E: '①↑', S2E: '②↑', S3E: '③↑', ULT: 'CHIÊU CUỐI', DASH: 'LƯỚT', BURST: 'BUNG RA' }; return h('kbd', null, T[k] || k); } const m = app.set.keys[lay]; if (k === 'BURST') k = 'ULT'; if (/^S\dE$/.test(k) && !m[k]) return h('span', null, h('kbd', null, keyName(m.MOD)), ' + ', h('kbd', null, keyName(m[k.slice(0, 2)]))); return h('kbd', null, keyName(m[k]));
}
// một chiêu trong bảng: biểu tượng, tên, công thức, tác dụng, lý do toán học
export function moveCard(app, ch, k, o = {}) {
  const I = INFO[ch], m = k < 0 ? I.pas : I.mv[k], lay = o.lay || 'solo', cd = k >= 0 && k < 3 ? [CH[ch].s1.cd, CH[ch].s2.cd, CH[ch].s3.cd][k] : 0; const head = h('div.mvh', null, k < 0 ? h('span.pasi', null, '★') : moveIcon(ch, k, 44), h('div', null, h('b', null, m.n), h('small', null, k < 0 ? 'Nội tại, luôn có tác dụng' : k === 3 ? ['Chiêu cuối · cần 100 năng lượng · ', keycap(app, 'ULT', lay)] : [`Chiêu ${k + 1} · hồi ${String(Math.round(cd / 6) / 10).replace('.', ',')} giây`]))); const ver = (v, key) => v && v[0] ? h('li', null, keycap(app, key, lay), ' ', h('b', null, v[0] + '. '), v[1] ? v[1]() : '') : null;
  const e = h('article.mv', { style: vars(ch), cls: o.cls || '' }, head, h('div.mvf', null, fm(m.fk)), h('p', null, m.t()), k >= 0 && k < 3 && (m.w[0] || m.w[1]) ? h('ul', null, ver(m.w, 'S' + (k + 1)), ver(m.e, `S${k + 1}E`)) : null, o.short ? null : h('div.why', null, h('p', null, h('b', null, 'Định lý. '), m.th), h('p', null, h('b', null, 'Vì sao thành chiêu này. '), m.w && k < 0 ? m.w : m.y), m.x ? h('p.hist', null, m.x) : null)); if (o.demo) e.append(h('div.row', null, btn('▶ Xem thử', () => o.demo(ch, k), 'small'))); return e;
}
// thẻ định lý gọn: dùng cuối trận và khi tập
export function thCard(ch, k, title) { const I = INFO[ch], m = k < 0 ? I.pas : I.mv[k]; return h('div.thc', { style: vars(ch) }, h('small', null, title || I.name), h('b', null, m.n), h('div.mvf', null, fm(m.fk)), h('p', null, m.th), h('p.y', null, k < 0 ? m.w : m.y)); }
