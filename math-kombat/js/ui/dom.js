// Vài hàm nhỏ để dựng trang và di chuyển lựa chọn bằng phím hoặc tay cầm.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export function h(tag, at, ...kids) {
  const m = tag.split(/(?=[.#])/), e = document.createElement(m[0]); for (const q of m.slice(1)) if (q[0] === '.') e.classList.add(q.slice(1)); else e.id = q.slice(1);
  if (at) for (const k in at) { const v = at[k]; if (v === undefined || v === null || v === false) continue; if (k === 'on') for (const n in v) e.addEventListener(n, v[n]); else if (k === 'style' && typeof v === 'object') for (const n in v) e.style.setProperty(n, v[n]); else if (k === 'html') e.innerHTML = v; else if (k === 'cls') e.classList.add(...v.split(' ').filter(Boolean)); else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) e.append(c.nodeType ? c : String(c)); return e;
}
export const btn = (label, fn, cls = '', at = {}) => h('button.btn', { type: 'button', cls, on: { click: fn }, ...at }, ...(Array.isArray(label) ? label : [label]));

const seen = (e) => { if (e.disabled || e.closest('[hidden]')) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden'; };
export const focusables = (root) => $$('button,a[href],input,select,[tabindex="0"]', root).filter(seen);
// dir: 0 trái, 1 phải, 2 lên, 3 xuống
export function navMove(root, dir) {
  const L = focusables(root); if (!L.length) return null; const cur = L.includes(document.activeElement) ? document.activeElement : null; if (!cur) { const d = L.find((e) => e.classList.contains('def')) || L[0]; d.focus({ focusVisible: true }); return d; }
  const a = cur.getBoundingClientRect(), ax = (a.left + a.right) / 2, ay = (a.top + a.bottom) / 2; let best = null, bs = 1e9; for (const e of L) { if (e === cur) continue; const b = e.getBoundingClientRect(), bx = (b.left + b.right) / 2, by = (b.top + b.bottom) / 2, dx = bx - ax, dy = by - ay; let p, q; if (dir < 2) { p = dir ? b.left - a.right + a.width * 0.5 : a.left - b.right + a.width * 0.5; if (dir ? dx <= 2 : dx >= -2) continue; q = Math.max(0, Math.max(b.top - a.bottom, a.top - b.bottom)) * 4 + Math.abs(dy) * 0.6; } else { p = dir === 3 ? b.top - a.bottom + a.height * 0.5 : a.top - b.bottom + a.height * 0.5; if (dir === 3 ? dy <= 2 : dy >= -2) continue; q = Math.max(0, Math.max(b.left - a.right, a.left - b.right)) * 4 + Math.abs(dx) * 0.6; } const s = Math.max(0, p) + q; if (s < bs) { bs = s; best = e; } }
  if (best) { best.focus({ focusVisible: true }); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } return best;
}
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
