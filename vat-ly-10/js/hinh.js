/* Đồ thị kèm đề, vẽ bằng SVG trên nền ô li.
   { x, y: tên trục, xt, yt: số ghi trên trục (số, hoặc [giá trị, chữ]), dg: [{ p, m, dut, ten }], net: [[x, y]], ten }
   Rê chuột hoặc chạm vào hình để đọc toạ độ. */
(() => {
const { h, mdi, so } = VL;
const NS = 'http://www.w3.org/2000/svg';
const s = (t, a, ...con) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); for (const c of con) e.append(c); return e; };
/* "v (m/s)" -> tên nghiêng + đơn vị */
const tenTruc = (t, a) => { const [, n, d] = t.match(/^(\S+)\s*(.*)$/); return s('text', { ...a, fill: 'var(--muc)', 'font-size': 15 }, s('tspan', { 'font-style': 'italic', 'font-weight': 600 }, n), d ? ' ' + d : ''); };
const ve = (g, doc) => {
  const W = 380, H = 250, tr = 46, ph = 44, tn = 30, du = 34, id = 'n' + Math.random().toString(36).slice(2, 8);
  const diem = g.dg.flatMap(d => d.p), gt = a => a.map(v => Array.isArray(v) ? v : [v, so(v, 3)]);
  const xt = gt(g.xt), yt = gt(g.yt);
  const X1 = Math.max(...diem.map(p => p[0]), ...xt.map(v => v[0])), Y1 = Math.max(...diem.map(p => p[1]), ...yt.map(v => v[0]));
  const X = x => tr + x / X1 * (W - tr - ph), Y = y => H - du - y / Y1 * (H - tn - du);
  const e = s('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Đồ thị ${g.y} theo ${g.x}: ` + g.dg.map(d => (d.ten ? d.ten + ' ' : '') + 'qua các điểm ' + d.p.map(p => `(${so(p[0], 2)}; ${so(p[1], 2)})`).join(', ')).join('. ') });
  const them = (...a) => e.append(...a);
  for (const [v] of xt) if (v) them(s('path', { d: `M${X(v)} ${tn}V${H - du}`, stroke: 'var(--ke)', 'stroke-width': 1 }));
  for (const [v] of yt) them(s('path', { d: `M${tr} ${Y(v)}H${W - ph}`, stroke: 'var(--ke)', 'stroke-width': 1 }));
  /* nét đứt chiếu các điểm gãy xuống trục */
  const net = [...(g.net || [])];
  for (const d of g.dg) for (const p of d.p) if (p[0] && p[1] && d.p.length > 2) net.push(p);
  const daVe = new Set();
  for (const [x, y] of net) for (const d of [`M${X(x)} ${Y(y)}V${H - du}`, `M${X(x)} ${Y(y)}H${tr}`]) if (!daVe.has(d)) { daVe.add(d); them(s('path', { d, stroke: 'var(--nhat)', 'stroke-width': 1, 'stroke-dasharray': '4 4' })); }
  them(s('defs', {}, s('marker', { id, viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto-start-reverse' }, s('path', { d: 'M0 1L9 5L0 9Z', fill: 'var(--muc)' }))));
  them(s('path', { d: `M${tr} ${H - du}H${W - 12}`, stroke: 'var(--muc)', 'stroke-width': 1.5, 'marker-end': `url(#${id})` }), s('path', { d: `M${tr} ${H - du}V10`, stroke: 'var(--muc)', 'stroke-width': 1.5, 'marker-end': `url(#${id})` }));
  for (const d of g.dg) {
    them(s('path', { d: 'M' + d.p.map(p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('L'), fill: 'none', stroke: `var(--${d.m || 'q-v'})`, 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...(d.dut ? { 'stroke-dasharray': '8 6' } : {}) }));
    if (d.ten) { const p = d.p[d.p.length - 1]; them(s('text', { x: X(p[0]) + 6, y: Y(p[1]) + 5, fill: 'var(--muc)', 'font-size': 14, 'font-weight': 600 }, d.ten)); }
  }
  for (const [x, y] of g.net || []) them(s('circle', { cx: X(x), cy: Y(y), r: 4, fill: `var(--${g.dg[0].m || 'q-v'})`, stroke: 'var(--nen)', 'stroke-width': 2 }));
  let cuoi = -99;
  for (const [v, t] of xt) if (v) them(s('text', { x: X(v), y: H - du + 18, 'text-anchor': 'middle', fill: 'var(--muc)', 'font-size': 14 }, t));
  /* hai số sát nhau trên trục đứng thì đẩy số trên lên một chút */
  for (const [v, t] of [...yt].sort((a, b) => a[0] - b[0])) { let y = Y(v) + 5; if (cuoi !== -99 && cuoi - y < 14) y = cuoi - 14; cuoi = y; them(s('text', { x: tr - 7, y, 'text-anchor': 'end', fill: 'var(--muc)', 'font-size': 14 }, t)); }
  them(s('text', { x: tr - 7, y: H - du + 16, 'text-anchor': 'end', fill: 'var(--muc)', 'font-size': 14 }, '0'), tenTruc(g.y, { x: tr + 10, y: 17 }), tenTruc(g.x, { x: W - 4, y: H - du - 10, 'text-anchor': 'end' }));
  if (doc) {
    const keo = s('path', { stroke: 'var(--tim)', 'stroke-width': 1, 'pointer-events': 'none' }), cham = g.dg.map(d => s('circle', { r: 4.5, fill: `var(--${d.m || 'q-v'})`, stroke: 'var(--nen)', 'stroke-width': 2 })), chu = s('text', { 'font-size': 14, 'font-weight': 600, fill: 'var(--muc)', stroke: 'var(--nen)', 'stroke-width': 5, 'paint-order': 'stroke' }), lop = s('g', { 'pointer-events': 'none', visibility: 'hidden' }, keo, ...cham, chu);
    them(lop);
    const dv = t => (t.match(/\((.*)\)/) || ['', ''])[1], kx = g.x.split(' ')[0], ky = g.y.split(' ')[0];
    const chi = ev => {
      const r = e.getBoundingClientRect(), x = VL.kep(((ev.clientX - r.left) / r.width * W - tr) / (W - tr - ph) * X1, 0, X1), ra = [];
      g.dg.forEach((d, i) => { const k = d.p.findIndex((p, j) => j && x <= p[0] + 1e-9 && x >= d.p[j - 1][0]); cham[i].setAttribute('visibility', k < 1 ? 'hidden' : 'inherit'); if (k < 1) return; const [a, b] = [d.p[k - 1], d.p[k]], y = a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); cham[i].setAttribute('cx', X(x)); cham[i].setAttribute('cy', Y(y)); ra.push((d.ten ? d.ten + ': ' : '') + `${ky} ≈ ${so(y, Y1 < 5 ? 2 : 1)} ${dv(g.y)}`); });
      keo.setAttribute('d', `M${X(x)} ${tn}V${H - du}`);
      chu.replaceChildren(...[`${kx} ≈ ${so(x, X1 < 2 ? 2 : 1)} ${dv(g.x)}`, ...ra].map((t, i) => s('tspan', { x: X(x) > W / 2 ? X(x) - 8 : X(x) + 8, dy: i ? 18 : 0 }, t)));
      chu.setAttribute('y', H - du - 12 - 18 * ra.length); chu.setAttribute('text-anchor', X(x) > W / 2 ? 'end' : 'start'); lop.setAttribute('visibility', 'visible');
    };
    e.addEventListener('pointermove', chi); e.addEventListener('pointerdown', chi); e.addEventListener('pointerleave', () => lop.setAttribute('visibility', 'hidden'));
  }
  return e;
};
/* hình đề cương câu Đ/S 3: hai xe trên cùng một trục toạ độ */
const HAI_XE = [{ x: 't', y: 'd', xt: [[1, 't₀']], yt: [[20, 'd₀']], dg: [{ p: [[0, 0], [1.5, 60]], m: 'q-v', ten: 'Xe A' }, { p: [[0, 20], [1.5, 50]], m: 'q-f', ten: 'Xe B' }], net: [[1, 40]], ten: '', chiXuong: true }];
VL.hinh = (a, doc = true) => {
  const ds = a === 'hai-xe' ? HAI_XE : a;
  return h('div.hinh', ds.map(g => h('figure', ve(g, doc && a !== 'hai-xe'), g.ten ? h('figcaption', { html: mdi(g.ten) }) : null)));
};
VL.veBang = b => h('div.cuon', h('table.bang', h('tbody', b.map(r => h('tr', r.map((x, i) => h(i ? 'td' : 'th', { scope: i ? null : 'row', html: mdi(String(x)) })))))));
})();
