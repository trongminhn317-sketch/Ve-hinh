// Vượt ải: gặp hết những người còn lại, rồi bản sao của mình, rồi một ẩn số; máy khôn dần. Trước mỗi trận có một mẹo toán học về đối thủ sắp gặp.
import { h, btn } from './dom.js';
import { Stand, face, fm, vars, NCH, ALL, anyC, anyS, chu, Chu } from './parts.js';
import { INFO, STAGE_INFO } from '../data/info.js';
import { summary } from './screens.js';

// cách đối phó, suy thẳng từ định lý của họ
const TIP = [
  'Đòn thứ 3, 5, 7 của Pythagoras được cộng 5, 13, 25. Cắt nhịp trước đòn thứ ba, và đừng để dính cả hai nốt đàn.',
  'Euler đặt G ở đâu thì H nổ ở chỗ xa gấp ba theo cùng hướng. Thấy vòng G là biết ngay chỗ phải tránh.',
  'Cột sáng của Gauss mọc ở các ô cùng số dư với ô ông đang đứng. Đứng lệch 1, 2 hoặc 3 ô là an toàn, và đánh trúng ông một cái thì chuỗi còn một nửa.',
  'Mỗi lần trúng sau của Cauchy bị cắt ngọn, nên dùng nhiều đòn ngắn thay vì một combo dài. Ông thủ thế ngang thì hãy nhảy đánh chéo.',
  'Mìn của Dirichlet nằm ở các ô nguyên tố dạng 4n + 1 hoặc 4n + 3. Đừng chỉ biết chặn: lần thứ tư chắc chắn xuyên qua.',
  'Bút của Fermat bay đi rồi bay về. Lượt về tới từ sau lưng, nên phải giữ hướng ngược lại mới chặn được. Lỡ dính trang sách thì tránh để trúng thêm đòn.',
];
const N = NCH + 1;   // số trận của một lượt
// trận thứ i: hai trận đầu dễ, hai trận cuối khó, ở giữa là vừa; trận cuối của mỗi mức nhỉnh hơn một chút
const levelOf = (i) => (i < 2 ? 0 : i < N - 2 ? 1 : 2), LV = ['dễ', 'vừa', 'khó'], extra = (i) => (i === N - 1 ? { delay: 8, rnd: 0 } : i === 1 ? { rnd: 0.3 } : i === N - 3 ? { rnd: 0.08 } : undefined);
const mix = (o) => { for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
export function newRun(ch) { const st = []; while (st.length < N) st.push(...mix([0, 1, 2, 3, 4])); void anyS; return { ch, foes: [...mix(ALL.filter((i) => i !== ch)), ch, anyC()], at: 0, lose: 0, t: 0, st: st.slice(0, N) }; }
export function arcade(app, q) {
  const set = app.set; if (q.run && q.ch !== undefined) { app.run = newRun(q.ch); q.run = 0; } const R = app.run;
  if (!R) { const done = Object.keys(set.arc).length; const el = h('section', null, h('header.top', null, btn('‹', () => app.back(), 'round', { 'aria-label': 'Quay lại', 'data-snd': 'back' }), h('h2', null, 'Vượt ải')), h('div.arc0', null, h('div.paper', null, h('h3', null, `${Chu(N)} bài toán, một lời giải`), h('p', null, `Hạ ${chu(NCH - 1)} nhà toán học còn lại, rồi chính bản sao của mình, rồi một ẩn số. Máy khôn dần: hai trận đầu dễ, hai trận cuối khó. Thua thì đấu lại, nhưng bằng khen sẽ ghi số lần thua.`), h('div.arcf', null, ALL.map((i) => h('div', { style: vars(i), cls: set.arc[i] ? 'ok' : '' }, face(i, 60, set.arc[i] ? 3 : 0), h('b', null, INFO[i].name), h('small', null, set.arc[i] ? `Đã xong, thua ${set.arc[i].l} trận` : 'Chưa xong')))), h('p.y', null, done >= NCH ? `Bạn đã xong cả ${chu(NCH)} người. Chứng minh hoàn tất.` : `Đã xong ${done}/${NCH} người.`), btn('Chọn người', () => app.go('pick', { mode: 'arcade' }), 'main def big'))));
    return { el, a: 0.12, enter: () => el.querySelector('.def').focus({ preventScroll: true }) }; }
  const i = R.at, foe = R.foes[i], S0 = new Stand(app, { face: 1, idle: 1 }), S1 = new Stand(app, { face: -1, idle: 1 }); S0.set(R.ch); S1.set(foe, foe === R.ch ? 1 : 0); const unk = i === N - 1, lvl = levelOf(i);
  const go = () => app.startMatch({ mode: 'arcade', c: [R.ch, foe], stage: R.st[i], live: set.live, wins: 2, level: lvl, you: 0, touchI: 0, ctl: [{ t: 'me', keys: 'solo', pad: 0, touch: 1 }, { t: 'ai', level: lvl, over: extra(i) }], names: ['Bạn', unk ? 'Ẩn số' : i === N - 2 ? 'Bản sao' : `Trận ${i + 1}`], onEnd: (m) => arcadeEnd(app, m) });
  const el = h('section', null, h('header.top', null, btn('‹', async () => { if (await app.ask('Bỏ lượt vượt ải này?', 'Tiến độ của lượt này sẽ mất.', 'Bỏ lượt')) { app.run = null; app.back(); } }, 'round', { 'aria-label': 'Quay lại' }), h('h2', null, `Trận ${i + 1} trên ${N}`), h('div.lad', null, R.foes.map((f, k) => h('span', { cls: k < i ? 'done' : k === i ? 'now' : '', style: vars(f) }, k === N - 1 && !unk ? h('b.qq', null, '?') : face(f, 40, k < i ? 2 : 0, f === R.ch ? 1 : 0))))), h('div.vs', null, h('div.side.l', { style: vars(R.ch) }, h('div.slot', null, S0.cv, h('div.nm', null, h('b', null, INFO[R.ch].name), h('small', null, 'Bạn')))), h('div.vsm', null, h('div.vst', null, 'VS'), h('p', null, h('b', null, STAGE_INFO[R.st[i]].n), ` · máy ${LV[lvl]}`), h('div.paper.tip', { style: vars(foe) }, h('small', null, `Nội tại của ${INFO[foe].name}: ${INFO[foe].pas.n}`), h('div.mvf', null, fm(INFO[foe].pas.fk)), h('p', null, TIP[foe])), btn('VÀO TRẬN', go, 'main def big')), h('div.side.r', { style: vars(foe, foe === R.ch) }, h('div.slot', null, S1.cv, h('div.nm', null, h('b', null, INFO[foe].name), h('small', null, i === N - 2 ? 'Bản sao của chính bạn' : unk ? 'Ẩn số đã lộ diện' : INFO[foe].epi))))));
  return { el, a: 0.12, tick: (dt) => { S0.tick(dt); S1.tick(dt); }, enter: () => el.querySelector('.def').focus({ preventScroll: true }) };
}
export function arcadeEnd(app, m) {
  const R = app.run, win = m.g.winner === 1, s = summary(app, m), last = R.at >= N - 1; app.touch.show(0); m.sc.hud.hide = 1; let M; const cl = (f) => () => { M.close(); f(); }; if (win) { R.at++; if (last) { const o = app.set.arc[R.ch]; if (!o || o.l > R.lose) app.set.arc[R.ch] = { l: R.lose }; app.save(); } } else R.lose++;
  const next = () => app.leaveMatch('arcade', {}, { root: 1 }).then(() => { app.stack.unshift({ name: 'title', params: {} }); });
  if (win && last) { M = app.modal(h('div.paper.cert', { style: vars(R.ch) }, h('small', null, 'Bằng khen'), h('h3', null, INFO[R.ch].name), h('p', null, `đã giải xong ${chu(N)} bài toán khó`, R.lose ? `, làm lại ${R.lose} lần` : ' mà không sai bài nào'), face(R.ch, 130, 3), h('div.mvf', null, fm(INFO[R.ch].mv[3].fk)), h('p.y', null, INFO[R.ch].mv[3].th), h('b.qed', null, 'Q.E.D.'), h('div.row', null, btn('Nhận bằng', cl(() => { app.run = null; next(); }), 'main def'))), { cls: 'dim' }); app.snd.ui('win'); app.confetti && app.confetti(); return; }
  M = app.modal(h('div.paper.res', null, h('h3', { cls: win ? 'win' : 'lose' }, win ? `Xong trận ${R.at}!` : 'Thua trận này'), h('p.sub', null, win ? `Còn ${N - R.at} trận nữa` : TIP[m.o.c[1]]), h('div.resb', null, s.stats, s.th), h('div.row', null, win ? btn('Trận tiếp theo ›', cl(next), 'main def') : btn('Đấu lại trận này', cl(() => { m.again({ seed: 0 }); m.sc.hud.hide = 0; app.showPad(app.isTouch ? 1 : 0); }), 'main def'), m.fin && m.fin.src ? btn('Xem lại pha kết liễu', () => { M.el.classList.add('hid'); if (!app.replay(m, () => { M.el.classList.remove('hid'); m.sc.hud.hide = 1; })) M.el.classList.remove('hid'); }) : null, btn('Dừng lại', cl(() => { app.run = null; app.leaveMatch(); }), '', { 'data-snd': 'back' }))), { cls: 'side' });
}
