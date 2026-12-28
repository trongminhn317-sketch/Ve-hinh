// Phòng chơi với bạn bè: tạo phòng, gửi đường dẫn, chọn người cùng nhau, đấu, đấu lại.
import { h, btn, clamp } from './dom.js';
import { Stand, face, seg, toggle, vars, moveCard, NCH, ALL, PICK, anyC, anyS } from './parts.js';
import { INFO, STAGE_INFO } from '../data/info.js';
import { VER } from '../core/const.js';
import { Room, ABC, canPlay } from '../net/room.js';
import { Rollback, rulesHash } from '../net/rollback.js';
import { qrSvg } from '../net/qr.js';
import { summary, basics } from './screens.js';

const SAY = ['Chào nhé!', 'Hay quá!', 'Để nghĩ đã…', 'Nhầm dấu rồi', 'Đấu lại đi', 'Q.E.D.'];
const link = (code) => location.origin + location.pathname.replace(/index\.html$/, '') + '#' + code;
const forget = () => { try { sessionStorage.removeItem('mkroom'); } catch (e) { /* không sao */ } };
export const lastRoom = () => { try { const r = JSON.parse(sessionStorage.getItem('mkroom')); return r && Date.now() - r.at < 20 * 60e3 && /^[A-Z2-9]{5}$/.test(r.code) ? r : null; } catch (e) { return null; } };
const quality = (ms) => (ms < 60 ? ['Rất tốt', '#23795a'] : ms < 120 ? ['Tốt', '#23795a'] : ms < 200 ? ['Tạm được', '#b87a10'] : ['Chậm', '#c9382a']);

// Phiên chơi sống qua nhiều màn hình: phòng, trận, kết quả
class Session {
  constructor(app) { this.app = app; this.me = { c: app.set.last[0], ready: 0, name: app.set.name || '' }; this.you = { c: 0, ready: 0, name: '' }; this.cfg = { stage: 0, live: 1, wins: 2 }; this.score = [0, 0]; this.view = null; this.rb = null; this.hello = 0; this.n = 0; this.room = new Room((t, d) => this.on(t, d)); this.fp = rulesHash(); }
  host(code, tok) { this.isHost = 1; this.room.host(code, tok); } join(code, sid) { this.isHost = 0; this.room.join(code, sid); this.keep(); }
  // nhớ phòng trong thẻ này: điện thoại hay tự tải lại trang khi chuyển sang ứng dụng khác
  keep() { const r = this.room; try { sessionStorage.setItem('mkroom', JSON.stringify({ code: r.code, host: this.isHost ? 1 : 0, key: this.isHost ? r.tok : r.sid, at: Date.now() })); } catch (e) { /* chế độ ẩn danh */ } }
  get idx() { return this.isHost ? 0 : 1; } get open() { return this.room.state === 'open'; }
  send(o) { return this.room.json(o); }
  push() { this.send({ t: 'me', c: this.me.c, r: this.me.ready, n: this.me.name }); if (this.isHost) this.send({ t: 'cfg', ...this.cfg }); }
  on(t, d) {
    const V = this.view; if (t === 'code') this.keep(); if (t === 'link') { this.keep(); this.send({ t: 'hi', v: VER, h: this.fp, n: this.me.name, m: this.rb ? this.n : 0, k: this.n, s: this.score }); this.push(); if (!this.rb) this.app.snd.ui('join'); } else if (t === 'bin') { if (this.rb) this.rb.recv(d); return; } else if (t === 'msg') { this.msg(d); return; } if (V) V(t, d); if (t === 'state' && this.over && (d === 'left' || d === 'lost')) this.over(d);
  }
  msg(m) {
    switch (m.t) {
      case 'hi': this.hello = 1; if (!this.isHost) this.n = Math.min(this.n, m.k | 0); if (Array.isArray(m.s) && !(this.score[0] + this.score[1])) this.score = [m.s[1] | 0, m.s[0] | 0]; if (this.rb && !m.m && this.app.match && !this.app.match.over && this.live) { this.lost(this.app.match, 'Bạn kia vừa vào lại phòng'); } if (m.v !== VER || m.h !== this.fp) this.diff = 1; this.you.name = String(m.n || '').slice(0, 16); break;
      case 'me': { const c = m.c | 0; this.you.c = c >= -2 && c < NCH ? c : 0; this.you.ready = m.r ? 1 : 0; this.you.name = String(m.n || '').slice(0, 16); break; }
      case 'cfg': if (!this.isHost) this.cfg = { stage: clamp(m.stage | 0, -1, 4), live: m.live ? 1 : 0, wins: clamp(m.wins | 0, 1, 3) }; break;
      case 'say': this.said = { i: clamp(m.i | 0, 0, SAY.length - 1), at: performance.now() }; if (this.bub) this.bub(SAY[this.said.i], 1); this.app.snd.ui('tick'); return;
      case 'go': if (!this.isHost && m.n > this.n) { this.n = m.n; this.start(m); } return;
      case 'h': if (this.rb) this.rb.onHash(m); return; case 's': if (this.rb) this.rb.onState(m); return;
      case 're': this.wantYou = 1; if (this.again) this.again(); this.maybe(); return; case 'lb': this.toLobby(1); return; case 'bye': this.you.ready = 0; if (this.view) this.view('state', 'left'); if (this.over) this.over('left'); else if (this.live && this.app.match && !this.app.match.over) this.lost(this.app.match, 'Bạn kia đã rời phòng', 1); return; default: return;
    }
    if (this.view) this.view('msg', m); this.try();
  }
  // chủ phòng cho bắt đầu khi cả hai sẵn sàng
  try() { if (this.isHost && this.open && !this.rb && !this.diff && this.me.ready && this.you.ready && !this.busy) this.go(); }
  go() { const R = (v) => (v >= 0 ? v : anyC()), rtt = this.room.rtt || 60; this.busy = 1; const m = { t: 'go', n: ++this.n, c: [R(this.me.c), R(this.you.c)], stage: this.cfg.stage >= 0 ? this.cfg.stage : anyS(), live: this.cfg.live, wins: this.cfg.wins, seed: 1 + Math.floor(Math.random() * 2e9), delay: rtt < 45 ? 2 : rtt < 115 ? 3 : 4 }; this.send(m); this.start(m); }
  maybe() { if (this.isHost && this.want && this.wantYou && this.open && !this.busy) this.go(); }
  async start(m) {
    this.want = this.wantYou = 0; this.me.ready = this.you.ready = 0; this.over = null; this.view = null; const app = this.app, i = this.idx, nm = [this.isHost ? this.me.name : this.you.name, this.isHost ? this.you.name : this.me.name].map((s, k) => s || (k === i ? 'Bạn' : 'Bạn kia')); while (app.modals.length) app.modals[app.modals.length - 1].close();
    const rb = (this.rb = new Rollback({ params: { c0: m.c[0], c1: m.c[1], stage: m.stage, live: m.live, seed: m.seed, wins: m.wins }, me: i, delay: m.delay, rtt: this.room.rtt, bin: (b) => this.room.bin(b), json: (o) => this.room.json(o) })); while (app.busy) await new Promise((r) => setTimeout(r, 30)); if (this.rb !== rb) return;
    const ctl = [{ t: 'none' }, { t: 'none' }]; ctl[i] = { t: 'me', keys: 'solo', pad: 0, touch: 1 }; const M = await app.startMatch({ mode: 'net', c: m.c, stage: m.stage, live: m.live, wins: m.wins, you: i, touchI: i, ctl, names: nm, net: rb, onEnd: (x) => this.end(x) }); this.busy = 0; if (!M) return; rb.last = performance.now(); this.live = performance.now(); this.watch(M, rb); M.onPause = () => this.menu(M);
  }
  // theo dõi đường truyền trong trận
  watch(M, rb) {
    const app = this.app, tag = h('div.ping', null, h('i'), h('span')), box = h('div.waitb', null, h('b'), h('small')); box.hidden = true; app.root.append(tag, box); let left = 0, t = 0; const stop = M.stop.bind(M); M.stop = () => { tag.remove(); box.remove(); stop(); if (this.rb === rb) this.rb = null; this.live = 0; };
    M.onFrame = () => { if (++t % 15) return; const s = rb.silent, [q, c] = quality(rb.rtt || this.room.rtt); void q; tag.firstChild.style.background = c; tag.lastChild.textContent = Math.round(rb.rtt || this.room.rtt) + ' ms'; const bad = s > 1100 && !M.over; box.hidden = !bad; if (bad) { left = Math.ceil((14000 - s) / 1000); box.firstChild.textContent = 'Đang chờ bạn kia…'; box.lastChild.textContent = this.room.state === 'open' ? 'Mạng đang chập chờn' : `Đang nối lại, còn ${Math.max(0, left)} giây`; if (left <= 0 && !M.gone) { M.gone = 1; this.lost(M); } } };
  }
  lost(M, why, bye) {
    const app = this.app; if (app.match !== M || this.told === M) return; this.told = M; M.pause(1); const alone = bye && !this.isHost; let did = 0; const act = (home) => { if (did) return; did = 1; m.close(); if (home || alone) this.quit(); else this.toLobby(0); };
    const m = app.modal(h('div.paper.ask', null, h('h3', null, why || 'Mất kết nối với bạn kia'), h('p', null, alone ? 'Trận này không tính. Chủ phòng đi rồi nên phòng cũng đóng.' : bye ? 'Trận này không tính. Phòng vẫn mở, ai có đường dẫn đều vào được.' : 'Trận này không tính. Bạn có thể ở lại phòng để chờ bạn vào lại.'), h('div.row', null, alone ? null : btn('Về trang đầu', () => act(1)), btn(alone ? 'Về trang đầu' : 'Về phòng', () => act(0), 'main def'))), { cls: 'dim', onClose: () => act(0) });
  }
  menu(M) { const app = this.app; app.input.on = 0; app.input.clear(); app.touch.show(0); app.snd.ui('page'); const c = M.o.c[M.o.you]; const m = app.modal(h('div.paper.pause', null, h('div.pcol', null, h('h3', null, 'Đang đấu online'), h('p', null, 'Trận vẫn chạy trong lúc bảng này mở.'), btn('Đấu tiếp', () => m.close(), 'main def'), btn('Rời phòng', async () => { m.close(); this.quit(); }, '', { 'data-snd': 'back' })), h('div.pmv', null, h('div.pl', null, basics(app, c), [-1, 0, 1, 2, 3].map((k) => moveCard(app, c, k, { short: 1 }))))), { pause: 1, cls: 'dim', onClose: () => { if (app.match === M && !M.over) { app.input.on = 1; app.showPad(app.isTouch ? 1 : 0); } } }); }
  end(M) {
    const app = this.app, s = summary(app, M), i = this.idx, w = M.g.winner - 1; if (w >= 0) this.score[w === i ? 0 : 1]++; app.touch.show(0); M.sc.hud.hide = 1; M.side = 190; const note = h('p.note'), rb = btn('Đấu lại', () => { this.want = 1; this.send({ t: 're' }); rb.disabled = true; upd(); this.maybe(); }, 'main def'); let box;
    const upd = () => { note.textContent = this.gone ? 'Bạn kia đã rời phòng.' : this.want ? 'Đang chờ bạn kia bấm Đấu lại…' : this.wantYou ? 'Bạn kia muốn đấu lại!' : `Tỉ số ${this.score[0]} : ${this.score[1]}`; }; this.gone = 0; this.again = upd; this.over = () => { this.gone = 1; rb.disabled = true; upd(); };
    const W = w === i; box = app.modal(h('div.paper.res', null, h('h3', { cls: W ? 'win' : w < 0 ? '' : 'lose' }, s.head), h('p.sub', null, s.sub), h('div.resb', null, s.stats, s.th), note, h('div.row.says', null, this.says()), h('div.row', null, rb, btn('Đổi nhân vật', () => { box.close(); this.send({ t: 'lb' }); this.toLobby(0); }), btn('Rời phòng', () => { box.close(); this.quit(); }, '', { 'data-snd': 'back' }))), { cls: 'side' }); this.bub = (t) => app.toast(`${this.you.name || 'Bạn kia'}: ${t}`); upd();
  }
  says() { return SAY.map((s, i) => btn(s, () => { this.send({ t: 'say', i }); if (this.bubMe) this.bubMe(s); }, 'small', { 'data-snd': 'tick' })); }
  toLobby() { this.want = this.wantYou = 0; this.me.ready = 0; this.busy = 0; this.over = null; this.again = null; this.rb = null; const app = this.app; if (app.match) app.leaveMatch('online', { s: this }).then(() => { app.stack.unshift({ name: 'title', params: {} }); this.push(); }); else { this.push(); if (this.view) this.view('msg', {}); } }
  quit() { this.room.close(); forget(); this.app.net = null; if (this.app.match) this.app.leaveMatch(); else this.app.go('title', {}, { root: 1 }); }
}

export function online(app, q) {
  let S = q.s || app.net || null; const body = h('div.onb'), head = h('div.onh'), el = h('section', null, h('header.top', null, btn('‹', async () => { if (S) { if (S.open && !(await app.ask('Rời phòng?', 'Bạn kia sẽ thấy bạn đã rời đi.', 'Rời phòng'))) return; S.quit(); } else app.back(); }, 'round', { 'aria-label': 'Quay lại', 'data-snd': 'back' }), h('h2', null, 'Chơi với bạn bè'), h('div.sp'), head), body); const A = new Stand(app, { face: 1, idle: 1 }), D = new Stand(app, { face: -1, idle: 1 }); let live = 0; const T = { tick: null };
  const name = () => { if (app.isTouch) return btn([h('small', null, 'Tên: '), h('b', null, app.set.name || 'chưa đặt'), ' ✎'], (e) => { const v = prompt('Tên của bạn (tối đa 16 chữ)', app.set.name || ''); if (v !== null) { put(v); e.currentTarget && (e.currentTarget.querySelector('b').textContent = app.set.name || 'chưa đặt'); view(); } }, 'small'); return h('label.nmi', null, h('span', null, 'Tên của bạn'), h('input', { type: 'text', maxlength: '16', value: app.set.name || '', placeholder: 'chưa đặt', on: { change: (e) => put(e.target.value) } })); }; const put = (v) => { app.set.name = v.trim().slice(0, 16); app.save(); if (S) { S.me.name = app.set.name; S.push(); } };
  const begin = (f) => { S = app.net = new Session(app); S.view = onEv; f(S); view(); };
  function onEv(t, d) { if (t === 'state' && d === 'open' && live) { live = 0; } view(t, d); }
  // ---------- chưa có phòng ----------
  function entry(msg) {
    live = 0; T.tick = null; let code = ''; const cells = h('div.cells', null, [0, 1, 2, 3, 4].map(() => h('span'))), go = btn('Vào phòng', () => { if (code.length === 5) begin((s) => s.join(code)); }, 'main'); const show = () => { [...cells.children].forEach((c, i) => { c.textContent = code[i] || ''; c.classList.toggle('on', i === code.length); }); go.disabled = code.length < 5; }; const add = (c) => { if (c === '⌫') code = code.slice(0, -1); else if (code.length < 5) { code += c; if (code.length === 5) go.disabled = false; } show(); }; show(); T.key = (e) => { const c = (e.key || '').toUpperCase(); if (e.target.tagName === 'INPUT') return false; if (c === 'BACKSPACE') { add('⌫'); app.snd.ui('tick'); return true; } if (c.length === 1 && ABC.includes(c) && !e.ctrlKey && !e.metaKey) { add(c); app.snd.ui('tick'); return true; } if (c === 'ENTER' && code.length === 5) { go.click(); return true; } return false; };
    const paste = (ev) => { const m = (ev.clipboardData.getData('text') || '').toUpperCase().match(/#?([A-Z2-9]{5})\s*$/); if (m) { code = ''; [...m[1]].forEach((c) => ABC.includes(c) && add(c)); } }; T.paste = paste;
    body.replaceChildren(h('div.on2', null, h('div.paper.ona', null, h('h3', null, 'Mời bạn bè'), h('p', null, 'Tạo phòng rồi gửi đường dẫn qua Zalo hay Messenger. Bạn kia bấm vào là đấu được ngay, không cần cài gì, không cần tài khoản.'), h('div.onf', null, ALL.map((c) => h('span', { style: vars(c) }, face(c, 54)))), btn('Tạo phòng', () => begin((s) => s.host()), 'main big def'), name()), h('div.paper.ona', null, h('h3', null, 'Có mã phòng rồi'), cells, h('div.keys', null, [...ABC].map((c) => h('button', { type: 'button', 'data-snd': 'tick', on: { click: () => add(c) } }, c)), h('button', { type: 'button', 'data-snd': 'back', 'aria-label': 'Xóa', on: { click: () => add('⌫') } }, '⌫')), go)), ...(msg ? [h('p.note.onm', null, msg)] : [])); head.replaceChildren(); if (!canPlay()) body.append(h('p.note', null, 'Trình duyệt này không hỗ trợ nối thẳng hai máy. Hãy mở bằng Chrome, Edge, Firefox hoặc Safari.'));
  }
  // ---------- đang chờ ----------
  function waiting() {
    live = 0; T.key = null; const c = S.room.code, u = link(c), st = S.room.state; if (S.isHost) {
      const copy = btn('Chép đường dẫn', async () => { try { await navigator.clipboard.writeText(u); app.toast('Đã chép. Dán vào Zalo hoặc Messenger để gửi.'); } catch (e) { prompt('Chép đường dẫn này:', u); } }, navigator.share && app.isTouch ? '' : 'main def'); const share = navigator.share ? btn('Gửi cho bạn', () => navigator.share({ title: 'Math Kombat', text: `Vào đấu Math Kombat với mình! Mã phòng ${c}`, url: u }).catch(() => {}), 'main def') : null;
      body.replaceChildren(h('div.on2.w', null, h('div.paper.ona', null, h('small', null, 'Mã phòng của bạn'), h('div.code', null, [...c].map((x, i) => h('span', { style: { '--c': ['#c4502f', '#2b5fa6', '#23795a', '#70489b', '#d8981c'][i] } }, x))), h('p.lnk', null, u), h('div.row', null, share, copy), h('p.dots', null, st === 'opening' ? 'Đang mở phòng' : st === 'linking' ? 'Bạn đang vào, đợi chút' : st === 'left' || st === 'lost' ? 'Bạn kia đã rời đi. Vẫn đang chờ' : 'Đang chờ bạn vào', h('i'), h('i'), h('i')), h('p', null, h('small', null, 'Giữ trang này mở. Bạn kia bấm vào đường dẫn, quét mã, hoặc gõ năm ký tự.'))), h('div.paper.qrb', { html: qrSvg(u) })));
    } else { const bad = { full: 'Phòng này đã đủ hai người.', failed: 'Không nối được hai máy. Thử đổi mạng: nếu cả hai cùng dùng 4G thì một bên chuyển sang wifi thường sẽ được.', left: 'Chủ phòng đã rời đi.' }[st]; if (bad) { const s = S; S = app.net = null; s.room.close(); forget(); entry(bad); return; } body.replaceChildren(h('div.paper.ona.mid1', null, h('small', null, 'Đang vào phòng'), h('div.code', null, [...c].map((x) => h('span', { style: { '--c': '#2b5fa6' } }, x))), h('p.dots', null, st === 'nobody' ? 'Đang chờ chủ phòng' : st === 'opening' ? 'Đang tìm phòng' : st === 'lost' ? 'Rớt mạng, đang nối lại' : 'Đang nối hai máy', h('i'), h('i'), h('i')), st === 'nobody' ? h('p.nob', null, 'Chưa thấy chủ phòng. Nhắc bạn ấy quay lại trang game, máy sẽ tự nối. Nếu gõ mã bằng tay thì xem lại năm ký tự.') : null, btn('Thôi', () => S.quit(), '', { 'data-snd': 'back' }))); }
  }
  // ---------- trong phòng ----------
  let R = {};
  function lobby() {
    live = 1; T.key = null; const cards = [...ALL, -2].map((c) => h('button.card', { type: 'button', 'data-mute': 1, style: c >= 0 ? vars(c) : {}, cls: c < 0 ? 'q' : '', on: { click: () => { if (S.me.ready) return; S.me.c = c; if (c >= 0) { app.set.last[0] = c; app.save(); } app.snd.ui('pick'); S.push(); up(); if (c >= 0) A.set(c, 0, PICK[c]); } } }, c >= 0 ? face(c, 96) : h('span.qq', null, '?'), h('b', null, c >= 0 ? INFO[c].name : 'Ngẫu nhiên')));
    const slot = (s, i) => h('div.side', { cls: i ? 'r' : 'l' }, h('div.slot', null, h('em'), s.cv, h('div.bubble', { hidden: true }), h('div.nm', null, h('b'), h('small')))); const L = slot(A, 0), Rr = slot(D, 1), rd = btn('Sẵn sàng', () => { S.me.ready = S.me.ready ? 0 : 1; S.push(); up(); S.try(); }, 'main big def'); const cfg = h('div.cfg'), info = h('div.detail');
    const bub = (e) => (t) => { const b = e.querySelector('.bubble'); b.textContent = t; b.hidden = false; clearTimeout(b.t); b.t = setTimeout(() => { b.hidden = true; }, 2600); }; S.bub = bub(Rr); S.bubMe = bub(L);
    body.replaceChildren(h('div.pk.lob', null, L, h('div.mid', null, h('div.cards', null, cards), info, cfg, h('div.row.rdy', null, h('div.says', null, S.says()), h('div.sp'), rd)), Rr)); R = { cards, L, Rr, rd, cfg, info, cf: '' }; up();
  }
  function up() {
    const { cards, L, Rr, rd, cfg, info } = R; [[A, L, S.me, 'Bạn'], [D, Rr, S.you, 'Bạn kia']].forEach(([s, e, p, w], i) => { const v = p.c, al = i === 1 && S.me.c === S.you.c ? 1 : 0; s.set(v < 0 ? -1 : v, al); e.classList.toggle('rand', v < 0); for (const [k, x] of Object.entries(v >= 0 ? vars(v, al) : { '--m': '#5b5f6b', '--l': '#d6d2c6', '--d': '#22252b' })) e.style.setProperty(k, x); e.querySelector('em').textContent = p.name || w; e.querySelector('.nm b').textContent = v >= 0 ? INFO[v].name : 'Ngẫu nhiên'; e.querySelector('.nm small').textContent = p.ready ? '✔ Sẵn sàng' : 'Đang chọn'; e.classList.toggle('on', !!p.ready); });
    cards.forEach((c, i) => { const v = i < NCH ? i : -2; c.classList.toggle('p1', S.me.c === v); c.classList.toggle('p2', S.you.c === v); }); rd.textContent = S.me.ready ? 'Chưa sẵn sàng' : 'Sẵn sàng'; rd.classList.toggle('main', !S.me.ready); const C = S.cfg, key = JSON.stringify(C) + S.isHost; if (R.cf !== key) { R.cf = key; const set = (k) => (v) => { S.cfg[k] = v; S.push(); up(); }; const opts = [[-1, 'Ngẫu nhiên'], ...STAGE_INFO.map((s, i) => [i, s.n])]; cfg.replaceChildren(...(S.isHost ? [h('div.lab', null, h('span', null, 'Sàn'), seg(opts, C.stage, set('stage'))), h('div.row', null, toggle('Bản đồ sống', C.live, set('live')), h('div.lab', null, h('span', null, 'Thắng trước'), seg([[1, '1 hiệp'], [2, '2 hiệp'], [3, '3 hiệp']], C.wins, set('wins'))))] : [h('p', null, h('b', null, 'Sàn: '), C.stage < 0 ? 'ngẫu nhiên' : STAGE_INFO[C.stage].n, h('b', null, ' · Bản đồ sống: '), C.live ? 'có' : 'không', h('b', null, ' · Thắng trước '), C.wins + ' hiệp. Chủ phòng chọn phần này.')])); }
    const v = S.me.c >= 0 ? S.me.c : 0; info.style.setProperty('--m', vars(v)['--m']); info.replaceChildren(...(S.diff ? [h('b', null, 'Hai máy đang chạy hai bản game khác nhau'), h('p', null, 'Cả hai hãy tải lại trang rồi vào phòng lại, vì chỉ cần lệch một con số là hai trận sẽ khác nhau.'), btn('Tải lại', () => location.reload(), 'main')] : [h('div.dh', null, h('b', null, INFO[v].name), h('small', null, INFO[v].style)), h('p', null, INFO[v].how)])); rd.disabled = !!S.diff; body.firstChild.classList.toggle('diff', !!S.diff);
    head.replaceChildren(h('span.score', null, `Tỉ số ${S.score[0]} : ${S.score[1]}`), h('span.pingt', null, h('i', { style: { background: quality(S.room.rtt)[1] } }), S.room.rtt ? ` ${Math.round(S.room.rtt)} ms, ${quality(S.room.rtt)[0].toLowerCase()}` : ' đang đo'), h('span.codes', null, 'Mã ' + S.room.code));
  }
  function view() { if (!S) { entry(q.msg); q.msg = ''; return; } if (S.open) { if (!live) lobby(); else up(); } else waiting(); }
  let pt = 0; const onp = (e) => T.paste && !S && T.paste(e);
  return { el, a: 0.14, at: [0.5, 0.5, 1], music: 'menu', key: (e) => (!S && T.key ? T.key(e) : false), tick: (dt) => { if (live) { A.tick(dt); D.tick(dt); if ((pt += dt) > 1) { pt = 0; up(); } } }, enter: () => { addEventListener('paste', onp); if (S) S.view = onEv; if (q.room && !S) { const r = q.room; q.room = null; begin((s) => (r.host ? s.host(r.code, r.key) : s.join(r.code, r.key))); } else if (q.code && !S) { const c = q.code; q.code = ''; history.replaceState(history.state, '', location.pathname + location.search); begin((s) => s.join(c)); } else view(); const d = el.querySelector('.def'); if (d) d.focus({ preventScroll: true }); }, leave: () => { removeEventListener('paste', onp); if (S && S.view === onEv) S.view = null; } };
}
