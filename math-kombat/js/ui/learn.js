// Học chơi: danh sách bài của từng nhân vật, thẻ bài có mẫu chạy bên cạnh, rồi tập với dải nhắc và nút sáng lên cho tới khi làm được.
import { h, btn } from './dom.js';
import { Stand, face, fm, vars, moveIcon, keycap, ALL, PICK } from './parts.js';
import { INFO } from '../data/info.js';
import { lessonsOf, GROUPS, FOE, HALL } from '../data/lessons.js';
import { fresh, play, passed, Foe, Watch, gapOf } from '../game/lesson.js';
import { startAI } from './screens.js';
import { S, PH } from '../core/const.js';
import { keyName } from '../game/input.js';

const done = (app, L) => !!app.set.learn[L.key];
const mark = (app, L) => { if (!done(app, L)) { app.set.learn[L.key] = 1; app.save(); } };
const own = (c) => lessonsOf(c).filter((L) => L.grp > 0);
export const progress = (app, c) => { const L = own(c); return [L.filter((q) => done(app, q)).length, L.length]; };
// bài nên học tiếp: phần cơ bản trước (trừ khi đã bảo bỏ qua), rồi tới bài đầu tiên chưa xong
const nextOf = (app, c) => { const L = lessonsOf(c), i = L.findIndex((q) => !done(app, q) && (q.grp > 0 || !app.set.learn['b.skip'])); return i < 0 ? L.length - 1 : i; };

// ---------- phím cần bấm ----------
const side = (g) => (g && g.p[1].x < g.p[0].x ? 1 : 0);   // 1: đối thủ đang ở bên trái
const DIR = { F: ['R', 'L'], B: ['L', 'R'], U: ['U', 'U'], D: ['D', 'D'] };
// Trên điện thoại, phím vẽ giống hệt nút tròn trên màn hình để nhìn là biết bấm nút nào. Trên máy tính là phím thật.
function cap(app, c, x) {
  if (!app.isTouch) return keycap(app, /^S\dW$/.test(x) ? x.slice(0, 2) : x);
  if (/^[LRUD]$/.test(x)) return h('span.pb.js', { cls: 'j' + x }, h('b')); if (/^S\d/.test(x)) return h('span.pb.sk', { cls: x[2] === 'E' ? 'up' : '' }, moveIcon(c, x[1] - 1, 34), h('em', null, x[1]));
  return h('span.pb', { cls: { W: 'k', E: 'k', DASH: 'da', ULT: 'ul', BURST: 'ul' }[x] || '' }, { DASH: 'LƯỚT', ULT: 'CHIÊU CUỐI', BURST: 'BUNG RA' }[x] || x);
}
function keyEl(app, c, k, sw) { const q = k.split('+'); return h('span.lk', null, q.flatMap((x, i) => [i ? h('i', null, '+') : null, cap(app, c, DIR[x] ? DIR[x][sw] : x)])); }
const raw = (k, sw) => k.split('+').map((x) => (DIR[x] ? DIR[x][sw] : x));
// một câu ngắn nói cách bấm của phím này trên máy đang dùng
function how(app, L) {
  const K = L.keys || (L.steps ? L.steps.flatMap((q) => q.keys) : []), has = (r) => K.some((k) => r.test(k)), m = app.set.keys.solo; if (L.combo || L.grp === 0) return null;
  if (app.isTouch) return has(/S\dE/) ? 'Bản E: quẹt nhanh từ nút lên trên.' : has(/S\dW/) ? 'Bản W: chạm nhẹ vào nút, đừng quẹt.' : has(/ULT/) ? 'Nút chiêu cuối hiện ra khi đầy năng lượng.' : null;
  return has(/S\dE/) ? `Bản E: giữ ${keyName(m.MOD)} rồi bấm phím chiêu.` : null;
}
const say = (v) => (v && v.touch !== undefined ? v : null);
const text = (app, v) => (say(v) ? (app.isTouch ? v.touch : v.key) : v);

// ---------- danh sách bài ----------
const SIGN = { move: 'M3 12h18M7 7l-5 5 5 5M17 7l5 5-5 5', up: 'M12 21V4M5 11l7-7 7 7', dash: 'M4 5l7 7-7 7M13 5l7 7-7 7', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9.500-4.500-1.500-8-4.500-8-9.500V6z', throw: 'M4 17C4 7 18 4 20 13M20 13l-4.500-2M20 13l2-4.500M3 21h18', burst: 'M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.500 3.500M15.500 15.500L19 19M19 5l-3.500 3.500M8.500 15.500L5 19' };
function sign(k) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'sgn'); p.setAttribute('d', SIGN[k]); s.append(p); return s; }
function badge(c, L, px = 34) { return L.k !== undefined && L.k >= 0 ? moveIcon(c, L.k, px) : h('span.pasi', null, L.grp === 2 ? '∑' : SIGN[L.sign] ? sign(L.sign) : L.sign || '★'); }
export function learn(app, q) {
  let c = q.ch ?? Math.max(0, app.set.last[0]); if (!(c >= 0)) c = 0; const st = new Stand(app, { face: 1, idle: 1 }), tabs = ALL.map((i) => h('button.tab', { type: 'button', style: vars(i), 'data-snd': 'page', 'aria-label': INFO[i].name, on: { click: () => { c = i; paint(1); } } }, face(i, 40), h('span', null, INFO[i].name)));
  const left = h('div.lhl'), list = h('div.lhr'), foot = h('footer.lhf'); const el = h('section', null, h('header.top', null, btn('‹', () => app.back(), 'round', { 'aria-label': 'Quay lại', 'data-snd': 'back' }), h('h2', null, 'Luyện tập'), h('div.tabs', null, tabs)), h('div.lh', null, left, list), foot);
  function paint(pop) {
    q.ch = c; const I = INFO[c], L = lessonsOf(c), [a, n] = progress(app, c), nx = nextOf(app, c); tabs.forEach((t, i) => t.classList.toggle('on', i === c)); for (const [k, v] of Object.entries(vars(c))) el.style.setProperty(k, v); app.sketch.show(c); st.set(c, 0, pop ? PICK[c].slice(0, 2) : null);
    left.replaceChildren(st.cv, h('div.lhn', null, h('b', null, I.name), h('small', null, I.style)), h('p', null, I.how));
    list.replaceChildren(...GROUPS.slice(0, 3).map((t, k) => { const Q = L.map((x, i) => [x, i]).filter(([x]) => x.grp === k), d = Q.filter(([x]) => done(app, x)).length; return h('div.lhg', { cls: 'g' + k }, h('h4', null, k === 1 ? `Chiêu của ${I.name}` : t, h('small', null, `${d}/${Q.length}`)), h('div.lhi', null, Q.map(([x, i]) => h('button.bi', { type: 'button', 'data-snd': 'page', cls: (done(app, x) ? 'ok ' : '') + (i === nx ? 'nx' : ''), on: { click: () => startLesson(app, c, i) } }, h('i.bdg', null, badge(c, x), done(app, x) ? h('em', null, '✓') : null), h('span', null, h('b', null, x.t), h('small', null, x.s)))))); }));
    const N = L[nx], go = btn(a === n ? 'Đấu thử lần nữa ›' : a || L.some((x) => x.grp === 0 && done(app, x)) ? `Học tiếp: ${N.t} ›` : 'Bắt đầu học ›', () => startLesson(app, c, nx), 'main def big'); foot.replaceChildren(...[h('div.lhp', null, h('b', null, `${I.name}: ${a}/${n} bài`), h('i', null, h('u', { style: { width: (100 * a) / n + '%' } }))), h('div.sp'), btn('Tập tự do', () => app.go('pick', { mode: 'train', sel: [c, app.set.last[1] >= 0 ? app.set.last[1] : 0] })), nx === L.length - 1 ? null : btn('Đấu thử', () => spar(app, c)), go].filter(Boolean));
  }
  paint(1); return { el, a: 0.06, sk: c, tick: (dt) => st.tick(dt), enter: () => { const d = foot.querySelector('.def'); d && d.focus({ preventScroll: true }); const x = list.querySelector('.nx'); if (x && x.offsetTop > list.clientHeight - 60) list.scrollTop = x.offsetTop - list.clientHeight / 2; } };
}
export const home = (app, c) => app.leaveMatch('learn', { ch: c }, { root: 1 }).then(() => { if (app.stack[0] && app.stack[0].name !== 'title') app.stack.unshift({ name: 'title', params: {} }); });

// ---------- vào bài ----------
// mép dưới của dải nhắc, tính theo màn cao 720, để nhãn trên đầu nhân vật không chui xuống dưới nó
const below = (app, strip) => ((strip.offsetTop + strip.offsetHeight) * 720) / app.h || 0;
const me = () => ({ t: 'me', keys: 'solo', pad: 0, touch: 1 });
export function startLesson(app, c, i) {
  const L = lessonsOf(c)[i]; if (L.spar) return spar(app, c); if (c !== app.set.last[0]) { app.set.last[0] = c; app.save(); }
  return app.startMatch({ mode: 'learn', c: [c, FOE(c)], stage: HALL(c), live: 0, you: 0, touchI: 0, train: { inf: 0, nocd: 1, regen: 1, dummy: 'stand' }, ctl: [{ t: 'none' }, { t: 'none' }], names: null }).then((m) => { if (m) room(app, m, c, i); return m; });
}

function room(app, m, c, i0) {
  const LS = lessonsOf(c), foe = FOE(c), hall = HALL(c), root = h('div.lrn', { style: vars(c) }), strip = h('div.lrs'), okB = h('div.lrok'), root2 = app.root; root.append(strip, okB); root2.append(root); root2.classList.add('learning'); let i = i0, L, W, F, mode = 'card', M = null, t = 0, wait = 0, after = null, seed = 1 + Math.floor(Math.random() * 1e6), keys = [], j = 0, sw = 0, slow = 0, idle = 0, hintT = 0;
  const speed = () => { m.speed = slow ? 0.5 : 1; };
  const put = (demo) => { m.adopt(fresh(L, c, foe, hall, (seed += 13), demo)); t = 0; wait = 0; after = null; j = 0; idle = 0; };

  // ----- thẻ bài, mẫu chạy bên cạnh -----
  function card() {
    mode = 'card'; root2.classList.add('lcon'); L = LS[i]; if (L.spar) { last(); return; } app.touch.show(0); app.touch.hint(null); m.sc.hud.hide = 1; m.pad = { l: app.w / app.h > 1.5 ? 0.46 : 0.5, r: 0 }; strip.hidden = true; m.ctl = [0, 1].map((p) => ({ t: 'script', f: (_, g) => play(L.demo, g, p, t) })); app.input.on = 0; put(1); m.paused = 0; speed();
    keys = L.steps ? L.steps.flatMap((q) => q.keys) : L.keys; const K = h('div.lck', null, keys.map((k) => keyEl(app, c, k, 0))), n = LS.filter((q) => q.grp === L.grp).length, at = LS.filter((q) => q.grp === L.grp).indexOf(L) + 1, sl = h('button.tog', { type: 'button', 'data-snd': 'tick', cls: slow ? 'on' : '', on: { click: () => { slow = slow ? 0 : 1; sl.classList.toggle('on', !!slow); speed(); } } }, h('i'), h('span', null, 'Chậm')), hw = how(app, L);
    const el = h('article.lcard', { style: vars(c) }, h('header', null, badge(c, L, 44), h('div', null, h('small', null, `${GROUPS[L.grp]} ${at}/${n} · ${L.s[0].toLowerCase() + L.s.slice(1)}`), h('h3', null, L.t)), h('button.lx', { type: 'button', 'aria-label': 'Về danh sách bài', 'data-snd': 'back', on: { click: () => leave() } }, '×')),
      h('div.lcb', null, L.fk ? h('div.mvf', null, fm(L.fk)) : null, h('p', null, h('b', null, 'Tác dụng. '), text(app, L.what)), h('p', null, h('b', null, L.combo ? 'Kết quả. ' : 'Dùng khi nào. '), L.use), keys.length ? h('div.lcw', null, h('b', null, 'Cách bấm'), K, hw ? h('small', null, hw) : null) : null),
      h('footer', null, sl, h('div.sp'), L.grp === 0 ? btn('Bỏ qua phần này', () => { app.set.learn['b.skip'] = 1; app.save(); jump(nextOf(app, c)); }, 'small') : btn('Để sau', () => jump(i + 1), 'small'), btn('Tập ngay ›', () => { M.go = 1; M.close(); practice(); }, 'main def')));
    lit = K; M = app.modal(el, { cls: 'lcm', onClose: () => { if (!M.go) leave(); } });
  }
  // bài cuối: đánh thật một hiệp với máy mức dễ
  function last() {
    const I = INFO[c]; app.touch.show(0); app.touch.hint(null); strip.hidden = true; lit = null; app.input.on = 0; m.sc.hud.hide = 1; m.pad = { l: app.w / app.h > 1.5 ? 0.46 : 0.5, r: 0 }; m.ctl = [{ t: 'none' }, { t: 'none' }]; keys = []; m.adopt(fresh({ ...LS[7], demo: { gap: 3, in: [], len: 1e9 } }, c, foe, hall, seed, 1)); t = 0; m.paused = 0; m.speed = 1;
    const el = h('article.lcard', { style: vars(c) }, h('header', null, badge(c, L, 44), h('div', null, h('small', null, 'Bài cuối · đánh một hiệp với máy mức dễ'), h('h3', null, L.t)), h('button.lx', { type: 'button', 'aria-label': 'Về danh sách bài', 'data-snd': 'back', on: { click: () => leave() } }, '×')), h('div.lcb', null, h('p', null, h('b', null, `Cách chơi ${I.name}. `), I.how), h('ul.lct', null, I.tips.map((s) => h('li', null, s)))), h('footer', null, h('div.sp'), btn('Để sau', () => leave(), 'small'), btn('Vào trận ›', () => { M.go = 1; M.close(); spar(app, c); }, 'main def')));
    M = app.modal(el, { cls: 'lcm', onClose: () => { if (!M.go) leave(); } });
  }
  let lit = null;
  const jump = (k) => { if (M && !M.go) { M.go = 1; M.close(); } i = Math.min(k, LS.length - 1); card(); };
  const leave = () => { if (M) { M.go = 1; M.close(); } home(app, c); };

  // ----- tập -----
  function practice() {
    mode = 'try'; root2.classList.remove('lcon'); m.pad = null; m.top = 74; m.sc.hud.hide = 0; m.sc.hud.study = 1; m.ctl = [me(), { t: 'script', f: (_, g) => foeBits(g) }]; app.input.on = 1; app.input.clear(); app.input.layouts = ['solo']; F = new Foe(L.foe); put(0); W = new Watch(L, m.g); F.reset(); app.showPad(app.isTouch ? 1 : 0); if (!L.combo) slow = 0; speed(); strip.hidden = false; draw();
  }
  function foeBits(g) { const v = F.bits(g); if (F.say > 0) { const f = m.sc.fig[1]; m.sc.fx.num(f.x, -f.y - 176, String(F.say), m.sc.st('b', 80, '#ffd23f', '#22252b', 9), 84, { tag: 'cd', rot: 0, vx: 0, up: 0.1, life: 29 }); app.snd.ui('tick'); } return v; }
  // dải nhắc phía trên: phím cần bấm, câu nhắc, số lần đã đạt
  let dots, msg, row, slB;
  function draw() {
    const q = W.cur; sw = side(m.g); keys = q.keys || L.keys; j = L.combo ? W.step : 0; row = h('div.lrk', null, keys.map((k) => keyEl(app, c, k, sw))); lit = row; dots = h('span.lrd', { 'aria-label': `${W.done}/${W.total}` }, Array.from({ length: W.total }, (_, k) => h('i', { cls: k < W.done ? 'on' : '' }))); msg = h('p', null, text(app, q.tip || L.tip)); slB = L.combo ? h('button.tb2', { type: 'button', 'data-snd': 'tick', tabindex: '-1', cls: slow ? 'on' : '', on: { click: (e) => { slow = slow ? 0 : 1; slB.classList.toggle('on', !!slow); speed(); e.currentTarget.blur(); } } }, 'Chậm') : null;
    const T = (s, fn, cls = '') => h('button.tb2', { type: 'button', 'data-snd': 'page', tabindex: '-1', cls, on: { click: (e) => { e.currentTarget.blur(); fn(); } } }, s); strip.replaceChildren(h('div.lrt', null, h('div.lrh', null, h('b', null, L.combo ? `Combo: ${L.t}` : L.grp === 1 && L.k >= 0 && L.k < 3 ? L.s : L.t), row, dots), msg), h('div.lrb', null, slB, T('Xem mẫu', () => card()), T('Bỏ qua ›', () => jump(i + 1)))); hintT = 0; light();
    m.sc.hud.under = below(app, strip);
  }
  // sáng phím kế tiếp trên dải nhắc và trên nút chạm
  function light() {
    if (!lit) return; const E = [...lit.children], cur = L.combo && mode === 'try' ? W.step : j; E.forEach((e, k) => { e.classList.toggle('on', k < cur); e.classList.toggle('go', k === cur); }); const rd = mode === 'try' && L.combo && W.ready; if (E[cur]) E[cur].classList.toggle('hit', !!rd); if (mode === 'try' && app.touch.on) app.touch.hint(keys[cur] ? raw(keys[cur], sw) : null);
  }
  const hint = (s, bad) => { msg.replaceChildren(...[].concat(s)); strip.classList.toggle('bad', !!bad); hintT = bad ? 200 : 0; };
  // vì sao hỏng, nói bằng phím của máy đang dùng
  function reason(w) {
    const K = (n) => keyEl(app, c, L.keys[n], sw), q = W.cur; if (w.k === 'text') return text(app, q.miss || L.miss); if (w.k === 'ver') return app.isTouch ? (/E$/.test(L.id) ? 'Đó là bản W. Quẹt thật nhanh từ nút lên trên, đừng giữ tay.' : 'Đó là bản E. Bản W chỉ cần chạm nhẹ, đừng quẹt.') : /E$/.test(L.id) ? 'Đó là bản W. Giữ thêm phím bản E rồi bấm.' : 'Đó là bản E. Thả phím bản E ra rồi bấm.';
    if (w.k === 'early') return ['Bấm ', K(w.at), ' sớm quá. Đợi cú trước chạm người rồi hãy bấm.']; if (w.k === 'late') return ['Chậm mất một nhịp ở ', K(w.at), '. Cú trước vừa chạm là bấm ngay.']; if (w.k === 'wrong') return ['Tới lượt ', K(w.at), ' mà ra đòn khác. Làm lại từ đầu nhé.']; if (w.k === 'grab') return 'Thành đòn Vật rồi. Thả hướng tới ra trước khi bấm E.'; if (w.k === 'far') return 'Đòn đầu chưa chạm. Vào đúng tầm rồi bắt đầu lại.'; return 'Đủ nút rồi mà hụt một cú. Bấm liền tay hơn chút nữa.';
  }
  const praise = (s) => { okB.textContent = s; okB.classList.remove('on'); void okB.offsetWidth; okB.classList.add('on'); };
  const GOOD = ['Đúng rồi!', 'Hay lắm!', 'Chuẩn!', 'Tuyệt!'];

  m.onTick = (g, evs) => {
    t++; if (mode === 'card') { if (L.spar) return; if (j < keys.length && passed(keys[j], g, evs)) { j++; light(); } if (wait > 0) { if (--wait === 0) { put(1); light(); } } else if (t > L.demo.len && (g.p[0].st === S.IDLE || t > L.demo.len + 160)) wait = 30; return; }
    if (mode !== 'try') return; if (wait > 0) { if (--wait === 0) { const f = after; after = null; f && f(); } return; }
    if (!L.combo && j < keys.length && passed(keys[j], g, evs)) { if (++j >= keys.length) j = 0; }
    const r = W.tick(g, evs);
    if (r === 'ok') {
      idle = 0; app.snd.ui(W.done >= W.total ? 'win' : 'pick'); if (navigator.vibrate && app.set.vib && app.touch.on) try { navigator.vibrate(25); } catch (e) { /* máy không rung */ } praise(W.done >= W.total ? 'Xong bài!' : GOOD[W.done % GOOD.length]); strip.classList.remove('bad');
      if (W.done >= W.total) { mark(app, L); draw(); app.touch.hint(null); wait = 78; after = () => jump(i + 1); return; } draw(); if (L.stay || L.steps) { wait = 0; return; } wait = 54; after = again; return;
    }
    if (r === 'miss') { hint(reason(W.last), 1); app.snd.ui('back'); if (!L.stay && !(L.foe && L.foe.t === 'strike' && gapOf(g) < 2.5)) { wait = 40; after = again; } j = 0; }
    if (hintT > 0 && --hintT === 0) hint(text(app, W.cur.tip || L.tip));
    // đứng lệch chỗ quá lâu thì đưa về đúng khoảng cách của bài
    const calm = (p) => p.st === S.IDLE || p.st === S.WALK, want = L.at.cell ? L.at.cell - 2 : L.at.gap, off = Math.abs(gapOf(g) - want); if (calm(g.p[0]) && calm(g.p[1]) && !g.p[0].in && !g.o.some((b) => b.k)) { if (++idle > (off > (L.tol ?? 3) ? 70 : 1e9)) again(); } else idle = 0;
  };
  function again() { put(0); W.begin(m.g); F.reset(); hintT = Math.min(hintT, 150); light(); }
  m.onFrame = () => { if (mode === 'try' && W) { const s2 = side(m.g); if (s2 !== sw && (keys.some((k) => /[FB]/.test(k.split('+')[0]) || /\+F/.test(k)))) { const bad = strip.classList.contains('bad'), s = [...msg.childNodes]; draw(); if (bad) hint(s, 1); } light(); } };
  // tạm dừng
  m.onPause = () => { if (mode !== 'try' || app.modals.length) return; m.pause(1); app.touch.show(0); app.snd.ui('page'); let P; const cl = (f) => () => { P.go = 1; P.close(); f(); }; P = app.modal(h('div.paper.ask.lpz', null, h('h3', null, 'Tạm dừng'), h('p', null, L.combo ? `Combo: ${L.t}` : L.grp === 1 ? `${L.s}: ${L.t}` : L.t), h('div.col', null, btn('Tập tiếp', () => P.close(), 'main def'), btn('Xem lại mẫu', cl(() => { m.pause(0); card(); })), btn('Danh sách bài', cl(() => home(app, c))), btn('Về trang đầu', cl(() => app.leaveMatch()), '', { 'data-snd': 'back' }))), { pause: 1, cls: 'dim', onClose: () => { if (!P.go) { m.pause(0); app.showPad(app.isTouch ? 1 : 0); } } }); };
  const st = m.stop.bind(m); m.stop = () => { m.sc.hud.study = m.sc.hud.under = 0; m.sc.hud.hide = 0; m.pad = null; app.touch.hint(null); root.remove(); root2.classList.remove('learning', 'lcon'); st(); };
  m.room = { get mode() { return mode; }, get L() { return L; }, get W() { return W; }, get F() { return F; }, get t() { return t; }, card, practice, jump, get i() { return i; } }; card();
}

// ---------- vào trận thử ----------
export function spar(app, c) {
  const I = INFO[c], L = lessonsOf(c), me0 = L.length - 1; return app.startMatch({ mode: 'learn', c: [c, FOE(c)], stage: HALL(c), live: 0, wins: 1, level: 0, you: 0, touchI: 0, ctl: [me(), { t: 'ai', level: 0 }], names: ['Bạn', 'Máy (dễ)'], onEnd: (m) => fin(m) }).then((m) => {
    if (!m) return m; const root = h('div.lrn', { style: vars(c) }), msg = h('p'), strip = h('div.lrs.sp1', null, h('div.lrt', null, h('b', null, `Cách chơi ${I.name}`), msg)); root.append(strip); app.root.append(root); app.root.classList.add('learning'); m.sc.hud.capY = app.isTouch ? 46 : 64; m.sc.hud.under = below(app, strip); const T = [I.how, ...I.tips]; let k = -1, f = 0; const turn = () => { k = (k + 1) % T.length; msg.textContent = T[k]; }; turn(); m.onTick = (g) => { if (g.ph === PH.FIGHT && ++f % 480 === 0) turn(); if (g.ph === PH.MATCH) strip.hidden = true; };
    m.onPause = () => { if (app.modals.length) return; m.pause(1); app.touch.show(0); app.snd.ui('page'); let P; const cl = (g) => () => { P.go = 1; P.close(); g(); }; P = app.modal(h('div.paper.ask.lpz', null, h('h3', null, 'Tạm dừng'), h('div.col', null, btn('Đấu tiếp', () => P.close(), 'main def'), btn('Danh sách bài', cl(() => home(app, c))), btn('Về trang đầu', cl(() => app.leaveMatch()), '', { 'data-snd': 'back' }))), { pause: 1, cls: 'dim', onClose: () => { if (!P.go) { m.pause(0); app.showPad(app.isTouch ? 1 : 0); } } }); };
    const st = m.stop.bind(m); m.stop = () => { m.sc.hud.capY = m.sc.hud.under = 0; root.remove(); app.root.classList.remove('learning'); st(); }; m.top = 60; m.room = { mode: 'spar', L: L[me0] }; return m;
  });
  function fin(m) {
    mark(app, L[me0]); app.touch.show(0); const win = m.g.winner === 1, [a, n] = progress(app, c), full = a === n; let M; const cl = (f) => () => { M.close(); f(); }; app.snd.ui(win ? 'win' : 'back');
    M = app.modal(h('div.paper.ask.lfin', { style: vars(c) }, face(c, 88, win ? 3 : 0), h('h3', null, full ? `Đã học xong ${I.name}!` : win ? 'Bạn thắng!' : 'Thua hiệp này, không sao'), h('p', null, full ? 'Bạn đã nắm hết chiêu và combo của người này. Ra đấu thật thôi.' : `Đã xong ${a}/${n} bài. ${win ? 'Học nốt mấy bài còn lại để nối combo dài hơn.' : 'Xem lại vài chiêu rồi thử lần nữa.'}`), h('div.row', null, btn('Đấu lại', cl(() => { m.again({ seed: 0 }); app.showPad(app.isTouch ? 1 : 0); })), btn('Danh sách bài', cl(() => home(app, c)), full ? '' : 'main def'), full ? btn('Đấu với máy ›', cl(() => startAI(app, [c, FOE(c)], HALL(c), app.set.level)), 'main def') : null)), { cls: 'dim' });
  }
}
