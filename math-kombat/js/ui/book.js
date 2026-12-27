// Sổ định lý: mỗi chiêu một trang, có công thức, lời giải thích và cảnh diễn thử chạy bằng luật đấu thật.
import { h, btn } from './dom.js';
import { seg, face, fm, moveIcon, vars, keycap } from './parts.js';
import { INFO } from '../data/info.js';
import { CH } from '../core/data.js';
import { Demo, BASIC } from './demo.js';
import { COMBOS } from '../data/combos.js';

export const seqView = (app, s, lay = 'solo') => h('span.seq', null, s.split(' ').map((t) => t.split('+')).flatMap((g, i) => [i ? h('i', null, '›') : null, ...g.map((q, k) => [k ? '' : '', ({ J: () => keycap(app, 'U', lay), JE: () => h('span', null, 'trên không ', keycap(app, 'E', lay)), JW: () => h('span', null, 'trên không ', keycap(app, 'W', lay)), D: () => h('span', null, keycap(app, 'D', lay), '+', keycap(app, 'E', lay)), U: () => keycap(app, 'ULT', lay), '→': () => keycap(app, 'DASH', lay) }[q] || (() => keycap(app, /^S\dW$/.test(q) ? q.slice(0, 2) : q, lay)))()])]));

export function book(app, q) {
  let c = q.ch || 0, k = q.k ?? -1, v = 0; const tabs = [0, 1, 2, 3, 4].map((i) => h('button.tab', { type: 'button', style: vars(i), 'data-snd': 'page', on: { click: () => { c = i; if (typeof k === 'object') k = -1; v = 0; paint(1); } } }, face(i, 40), h('span', null, INFO[i].name)));
  const list = h('nav.bl'), page = h('div.bp'), stage = h('div.demo'), cap = h('div.dcap'), demo = new Demo(app, stage), slow = h('button.tog', { type: 'button', 'data-snd': 'tick', on: { click: () => { demo.slow = demo.slow ? 0 : 1; slow.classList.toggle('on', !!demo.slow); } } }, h('i'), h('span', null, 'Quay chậm'));
  const el = h('section', null, h('header.top', null, btn('‹', () => app.back(), 'round', { 'aria-label': 'Quay lại', 'data-snd': 'back' }), h('h2', null, 'Sổ định lý'), h('div.tabs', null, tabs)), h('div.bk', null, list, h('div.bd', null, stage, h('div.dctl', null, cap, h('div.sp'), slow)), page));
  const item = (key, ic, t, sub) => h('button.bi', { type: 'button', 'data-snd': 'page', cls: same(k, key) ? 'on' : '', on: { click: () => { k = key; v = 0; paint(); } } }, ic, h('span', null, h('b', null, t), h('small', null, sub))); const same = (a, b) => (typeof a === 'object' && typeof b === 'object' ? Object.keys(a)[0] === Object.keys(b)[0] : a === b);
  function paint() {
    q.ch = c; q.k = k; const I = INFO[c]; tabs.forEach((t, i) => t.classList.toggle('on', i === c)); for (const [a, b] of Object.entries(vars(c))) el.style.setProperty(a, b); list.replaceChildren(item(-1, h('span.pasi', null, '★'), I.pas.n, 'Nội tại'), ...I.mv.map((m, i) => item(i, moveIcon(c, i, 40), m.n, i === 3 ? 'Chiêu cuối' : 'Chiêu ' + (i + 1))), item({ basic: 1 }, h('span.pasi', null, 'W'), 'Đòn thường', 'Đánh, nhảy, lướt'), item({ combo: 1 }, h('span.pasi', null, '∑'), 'Combo mẫu', `${COMBOS[c].filter(Boolean).length} bài`));
    page.scrollTop = 0; app.sketch.show(c); let body; cap.replaceChildren();
    if (typeof k === 'number') {
      const m = k < 0 ? I.pas : I.mv[k], two = k >= 0 && k < 3; const cd = two ? [CH[c].s1.cd, CH[c].s2.cd, CH[c].s3.cd][k] : 0; if (two) cap.append(seg([[0, ['Bản W', m.w[0] ? ': ' + m.w[0] : '']], [1, ['Bản E', m.e[0] ? ': ' + m.e[0] : '']]].map(([a, b]) => [a, h('span', null, b)]), v, (x) => { v = x; demo.play(c, k, v); txt(); })); const sub = h('p.vsl'); const txt = () => { const x = two ? (v ? m.e : m.w) : null; sub.replaceChildren(...(x && x[1] ? [keycap(app, `S${k + 1}${v ? 'E' : ''}`), ' ', h('b', null, x[0] + '. '), x[1]()] : [])); };
      body = [h('h3', null, m.n), h('small', null, k < 0 ? 'Nội tại, luôn có tác dụng' : k === 3 ? h('span', null, 'Chiêu cuối, cần 100 năng lượng ', keycap(app, 'ULT')) : `Chiêu ${k + 1}, hồi ${String(Math.round(cd / 6) / 10).replace('.', ',')} giây`), h('div.big', null, fm(m.fk)), h('p', null, h('b', null, 'Định lý. '), m.th), h('p', null, h('b', null, 'Trong game. '), m.t()), sub, h('p.y', null, h('b', null, 'Vì sao thành chiêu này. '), k < 0 ? m.w : m.y), m.x ? h('p.hist', null, m.x) : null]; txt(); demo.play(c, k, v);
    } else if (k.basic) {
      const T = { W: I.W, E: I.E, D: I.D, J: I.air, X: I.dash, T: 'Đứng sát, giữ hướng tới rồi bấm E. Không chặn được.' }; body = [h('h3', null, 'Đòn thường'), h('small', null, 'Bấm vào từng đòn để xem'), h('div.bb', null, BASIC.map((b, i) => h('button.bi', { type: 'button', 'data-snd': 'tick', cls: i ? '' : 'on', on: { click: (e) => { page.querySelectorAll('.bi').forEach((x) => x.classList.remove('on')); e.currentTarget.classList.add('on'); demo.play(c, { basic: b }); } } }, h('span', null, h('b', null, b[1]), h('small', null, T[b[0]])))))]; demo.play(c, { basic: BASIC[0] });
    } else {
      body = [h('h3', null, 'Combo mẫu'), h('small', null, 'Bấm vào từng bài để xem. Muốn tập thì vào Luyện tập.'), h('div.bb', null, COMBOS[c].map((b, i) => b && h('button.bi', { type: 'button', 'data-snd': 'tick', cls: i ? '' : 'on', on: { click: (e) => { page.querySelectorAll('.bi').forEach((x) => x.classList.remove('on')); e.currentTarget.classList.add('on'); demo.play(c, { combo: i }); } } }, h('span', null, h('b', null, `${b.n}: ${b.hits} đòn, ${b.dmg} sát thương`), h('small', null, seqView(app, b.s)))))), h('p', null, h('b', null, 'Mẹo. ')), h('ul', null, I.tips.map((t) => h('li', null, t)))]; demo.play(c, { combo: 0 });
    }
    page.replaceChildren(h('div', null, body));
  }
  return { el, a: 0.06, sk: c, enter: () => { try { demo.mount(); } catch (e) { console.error(e); app.go('nogl', {}, { replace: 1 }); return; } paint(); }, size: () => demo.on && app.sizeScene(), tick: (dt) => demo.tick(dt), leave: () => demo.unmount() };
}
