// Dàn cảnh: giới thiệu, hô hiệp, cắt cảnh chiêu cuối, hạ gục, lật trang giữa các hiệp.
import { COL } from './gl.js';
import { TAU, ez, cl, lerp, R, shade, tint, polyPts } from './fx.js';
import { Rig, targetPose } from './rig.js';
import { S, M, PH, EV, NC } from '../core/const.js';
import { CH, UNI } from '../core/data.js';
import { leaf } from './fermat.js';

const WH = 0xffffff, INK = 0x22252b;
export const ULT = [
  { a: 'HÌNH VUÔNG TRÊN', b: 'CẠNH HUYỀN', f: 'p345' }, { a: 'BẢY CÂY CẦU', b: 'KÖNIGSBERG', f: 'eulU' }, { a: 'EUREKA!', b: 'BA SỐ TAM GIÁC', f: 'eur' }, { a: 'DẤU BẰNG', b: 'XẢY RA', f: 'amgm' }, { a: 'NĂM NHỊP', b: 'BỐN CHUỒNG', f: 'dirU' }, { a: '“LỀ NÀY', b: 'HẸP QUÁ!”', f: 'fmtU' },
];
export const EPI = ['Vạn vật là số', 'Bậc thầy của tất cả chúng ta', 'Hoàng tử toán học', 'Người đặt nền cho sự chặt chẽ', 'Người giữ chuồng bồ câu', 'Ông hoàng nghiệp dư'];

export class Cine {
  constructor(sc) { this.sc = sc; this.clear(); }
  clear() { this.rk = -1; this.intro = 0; this.focus = null; this.sup = null; this.ko = null; this.txt = []; this.ab = 0; this.gray = 0; this.page = 0; }
  // dòng chữ lớn: từng chữ rơi xuống như giấy cắt
  say(str, o = {}) { this.txt.push({ str, t: -(o.delay || 0), life: o.life || 70, y: o.y ?? 300, s: o.s || 104, c: o.c || '#ffffff', o: o.o || '#22252b', sub: o.sub, box: o.box, tilt: o.tilt ?? 0, keep: o.keep }); }
  event(g, e) {
    const sc = this.sc; switch (e.t) {
      case EV.FIGHT: this.say('CHỨNG MINH!', { life: 46, s: 128, c: '#ffe27a', o: '#7a1f0a', slam: 1 }); sc.shake(10); sc.fx.shock((sc.fig[0].x + sc.fig[1].x) / 2, -170, 420, 0.03, 26); break;
      case EV.SUPER: this.sup = { i: e.p, t: 0, v: e.a, rig: null }; this.mkPortrait(g, e.p); sc.flash(WH, 0.55, 0.09); break;
      case EV.KO: { const why = e.a, w = e.p; this.ko = { t: 0, w, why }; if (!why) { sc.invert(5); sc.shake(24); const v = w >= 0 ? sc.fig[1 - w] : sc.fig[0]; sc.fx.shock(v.x, -v.y - 120, 620, 0.06, 40); sc.fx.rays(v.x, -v.y - 120, 60, 620, 26, WH, 30, 12); }
        const pf = w >= 0 && g.p[w].hp >= CH[g.p[w].ch].hp; const d = why ? 26 : 62; if (why) this.say('HẾT GIỜ LÀM BÀI!', { life: 60, s: 84 }); if (w < 0) this.say('HÒA!', { delay: d + 50, life: 80, sub: 'Hai lời giải đều đúng' }); else if (pf) this.say('LỜI GIẢI ĐẸP!', { delay: why ? 88 : d, life: 96, s: 104, c: '#ffe27a', o: '#7a1f0a', sub: 'Thắng mà không mất máu' }); else this.say('ĐPCM', { delay: why ? 88 : d, life: 96, s: 150, box: 1, sub: 'Điều phải chứng minh' }); break; }
      default: break;
    }
  }
  mkPortrait(g, i) { const sc = this.sc, f = sc.fig[i], r = new Rig(sc.atlas, i ? 'b' : 'a', sc.chs[i], f.rig.pal); const T = targetPose({ ...g.p[i], st: S.WIN }, g.p[1 - i], g, 30, i); T.ex = 1; r.update(T, 1, 0, 0, true); this.sup.rig = r; }
  // vào hiệp: nhìn thẳng vào trạng thái trận, vì sự kiện đầu trận có thể xảy ra trước khi có khung hình đầu tiên
  roundStart(g) { const first = g.round === 1, last = g.w0 === g.maxW - 1 && g.w1 === g.maxW - 1; this.intro = first ? 1 : 0; this.say(last ? 'HIỆP CUỐI' : 'HIỆP ' + g.round, { delay: first ? 92 : 58, life: 50, s: 112 }); }
  update(g, dt) {
    if (g.ph === PH.INTRO && this.rk !== g.round) { this.rk = g.round; if (g.pt < 30) this.roundStart(g); }
    const sc = this.sc; this.focus = null; this.ab = 0; this.gray = 0; let dim = 0;
    for (let i = this.txt.length - 1; i >= 0; i--) { const t = this.txt[i]; t.t += dt; if (t.t > t.life && !t.keep) this.txt.splice(i, 1); }
    if (this.sup) { const s = this.sup; s.t += dt; const f = sc.fig[s.i], P = sc.pal[s.i]; if (s.t < UNI.freeze + 2) { this.focus = { x: f.x + f.face * 40, s: 1.42, lift: -6, k: 0.2 }; dim = 0.86; sc.dimC = shade(P.d, 0.42); } else dim = 0.3 * cl(1 - (s.t - UNI.freeze) / 90); this.ab = s.t < 30 ? 0.006 : 0; if (s.t > 130) this.sup = null; if (s.rig) { s.rig.spin += dt * 0.05; s.rig.solve(); } }
    // chiêu cuối kéo dài: nền tối suốt chiêu
    for (let i = 0; i < 2; i++) { const p = g.p[i]; if (p.st === S.ATK && p.mv === M.U && !(this.sup && this.sup.t < UNI.freeze)) { if (p.ch === 1 && p.mph === 2) { dim = 0.8; sc.dimC = shade(sc.pal[i].d, 0.5); const v = sc.fig[1 - i]; this.focus = { x: v.x, s: 1.3, k: 0.14, lift: -16 }; } if (p.ch === 3 && p.mph === 0 && p.mf <= CH[3].u.s + 4) { dim = Math.max(dim, 0.42 * cl(p.mf / 8)); sc.dimC = shade(sc.pal[i].d, 0.5); } if (p.ch === 3 && p.mph === 1) { dim = 0.84; sc.dimC = shade(sc.pal[i].d, 0.5); this.focus = { x: (sc.fig[0].x + sc.fig[1].x) / 2, s: 1.36, k: 0.16, lift: -20 }; } } }
    if (this.ko) { const k = this.ko; k.t += dt; if (!k.why && k.t < 62) { const v = k.w >= 0 ? sc.fig[1 - k.w] : sc.fig[0]; this.focus = { x: v.x, s: 1.36, lift: -v.y * 0.35, k: 0.12 }; dim = Math.max(dim, 0.55 * cl(1 - k.t / 62)); if (k.t < 40) sc.dimC = 0x0b0d16; } else if (k.t >= 78 && k.w >= 0) { const v = sc.fig[k.w]; this.focus = { x: v.x, s: 1.5, k: 0.05, who: k.w }; } if (g.ph === PH.INTRO || g.ph === PH.FIGHT) this.ko = null; }
    if (g.ph === PH.INTRO && this.intro) { const t = g.pt; if (t < 46) this.focus = { x: sc.fig[0].x + 60, s: 1.55, k: 0.1, who: 0 }; else if (t < 92) this.focus = { x: sc.fig[1].x - 60, s: 1.55, k: 0.12, who: 1 }; }
    if (g.ph === PH.MATCH) { const w = Math.max(0, g.winner - 1); this.focus = { x: sc.fig[w].x + (sc.info.side || 0), s: 1.5, k: 0.05, who: w }; }
    sc.dimT = dim; this.page = g.ph === PH.KO && g.pt > 192 && g.w0 < g.maxW && g.w1 < g.maxW && g.round < 5 ? (g.pt - 192) / 18 : g.ph === PH.INTRO && g.pt < 18 && g.round > 1 ? 1 + (g.pt / 18) : 0;
  }
  // phía sau người chơi, trên nền tối
  behind(G, g) {
    const sc = this.sc, s = this.sup, w = G.vw, h = G.vh; let i = -1, t = sc.t, a = sc.dim; if (s && s.t < UNI.freeze + 30) i = s.i; for (let q = 0; q < 2; q++) { const p = g.p[q]; if (p.st === S.ATK && p.mv === M.U && ((p.ch === 1 && p.mph === 2) || (p.ch === 3 && p.mph === 1))) i = q; } if (i < 0) return;
    const P = sc.pal[i], c = sc.chs[i], sp = sc.world() || G.toScreen(sc.fig[i].x, -sc.fig[i].y - 110); G.screen(); const x = sp[0], y = sp[1], A = (v) => v * a;
    const p = g.p[i]; if (c === 1 && p.st === S.ATK && p.mv === M.U && p.mph === 2) { bridges(sc, G, g, i, a); return; } if (c === 3 && p.st === S.ATK && p.mv === M.U && p.mph === 1) { equal(sc, G, g, i, a); return; }
    if (c === 0) for (let k = 0; k < 7; k++) { const r = ((k * 150 + t * 7) % 1050) + 20; G.path(polyPts(x, y, r, 3, -Math.PI / 2 + t * 0.004 * (k & 1 ? 1 : -1)), 14 * (1 - r / 1080) + 2, COL(k & 1 ? P.l : P.m, A(0.75 * (1 - r / 1070))), 1, 8, COL(P.m, A(0.4)), true); }
    else if (c === 1) for (let k = 0; k < 9; k++) { const r = ((k * 110 + t * 7) % 990) + 10; G.circle(x, y, r, COL(k & 1 ? P.l : P.m, A(0.7 * (1 - r / 1000))), 16 * (1 - r / 1000) + 2, 8, COL(P.m, A(0.35))); }
    else if (c === 2) for (let k = 0; k < 6; k++) { const r = 70 + k * 120 + (t * 3) % 120; const q = polyPts(x, y, r, 17, t * 0.006 * (k & 1 ? 1 : -1)); G.path(q, 5, COL(k & 1 ? P.l : P.m, A(0.8 * (1 - r / 860))), 1, 8, COL(P.m, A(0.35)), true); if (k < 3) for (let j = 0; j < 17; j++) G.line(x, y, q[2 * j], q[2 * j + 1], 1.4, COL(P.l, A(0.14))); }
    else if (c === 3) { let H = 150, o = -((t * 5) % 300); for (let k = 0; k < 12; k++) { G.box(0, o, w, H, COL(k & 1 ? P.m : P.l, A(k & 1 ? 0.5 : 0.26))); o += H + 12; H = Math.max(3, H * 0.66); if (o > h) break; } for (let k = 0; k < 18; k++) { const an = k / 18 * TAU + t * 0.004; G.line(x + Math.cos(an) * 90, y + Math.sin(an) * 90, x + Math.cos(an) * 900, y + Math.sin(an) * 900, 5, COL(P.l, A(0.2))); } } else if (c === 5) { for (let k = 0; k < 16; k++) { const an = k / 16 * TAU + t * 0.003; G.line(x + Math.cos(an) * 80, y + Math.sin(an) * 80, x + Math.cos(an) * 950, y + Math.sin(an) * 950, 7, COL(P.l, A(0.16))); } for (let k = 0; k < 26; k++) { const s2 = 0.7 + ((k * 37) % 10) * 0.09, X0 = ((k * 211 + t * (3 + k % 4)) % (w + 240)) - 120, Y0 = ((k * 137 + t * (2 + k % 3) * 1.4) % (h + 240)) - 120; leaf(G, X0, Y0, s2, t * 0.02 * (k & 1 ? 1 : -1) + k, A(0.75), { f: Math.cos(t * 0.05 + k), m: P.m }); } } else { const z = 118; for (let r = 0; r * z < h; r++) for (let q = 0; q * z < w + z; q++) { const on = (Math.sin(r * 12.9 + q * 78.2 + Math.floor(t / 7) * 3.1) * 43758) % 1, k = on > 0.72 ? 1 : 0; G.rect(q * z + 50, r * z + 60, z - 16, z - 16, COL(k ? P.l : P.m, A(k ? 0.42 : 0.2)), 5); G.circle(q * z + 50, r * z + 60, 8, COL(P.d, A(0.8))); } }
    sc.fm(ULT[c].f, w / 2, h * 0.86, 62, { a: A(0.0), c: '#ffffff', o: null });
  }
  draw(G, g) {
    const sc = this.sc; G.screen(); if (this.sup && this.sup.t < 60) this.cutin(G, this.sup); if (g.ph === PH.INTRO && this.intro) this.plates(G, g);
    for (const t of this.txt) if (t.t >= 0) this.big(G, t); if (this.page > 0) this.sheet(G, this.page); void sc;
  }
  cutin(G, s) {
    const sc = this.sc, P = sc.pal[s.i], c = sc.chs[s.i], w = G.vw, L = sc.fig[s.i].x < sc.fig[1 - s.i].x || (sc.fig[s.i].x === sc.fig[1 - s.i].x && s.i === 0) ? 1 : -1, t = s.t, k = t < 7 ? ez.out3(t / 7) : t > 38 ? 1 - ez.in(cl((t - 38) / 12)) : 1; if (k <= 0) return;
    const cy = 214, H = 104 * k, sl = 46 * L, x0 = -20, x1 = w + 20, B = (o, h0, col, a = 1) => G.poly([x0, cy + o - h0 + sl, x1, cy + o - h0 - sl, x1, cy + o + h0 - sl, x0, cy + o + h0 + sl], COL(col, a));
    B(12, H + 14, 0x05060a, 0.35); B(0, H + 12, WH); B(0, H + 5, P.d); B(0, H - 4, P.m); // dải giấy chéo
    for (let q = 0; q < 14; q++) { const x = ((q * 173 + t * 34 * L) % (w + 300) + w + 300) % (w + 300) - 150, y = cy + ((q * 61) % 150) - 75 + sl * (1 - 2 * x / w); if (Math.abs(((q * 61) % 150) - 75) < H - 14) G.line(x, y, x + 150, y - (2 * sl * 150) / w, 3 + (q % 3) * 2, COL(q & 1 ? P.l : WH, 0.22)); }
    const px = L > 0 ? lerp(-260, w * 0.2, ez.out3(cl(t / 9))) + t * 0.8 : lerp(w + 260, w * 0.8, ez.out3(cl(t / 9))) - t * 0.8, by = cy + H + 2 + sl * (1 - 2 * px / w); G.clip(0, 0, w, Math.max(1, by)); const r = s.rig, z = 2.35; r.scale = 1; r.solve(); r.draw(G, px, cy + 372 + (c === 2 ? 66 : 0) + (c === 0 ? -14 : 0), L, { z, out: 0xffffff, outW: 6, shadow: 0.3 }); G.clip();
    G.poly([x0, cy + H - 1 + sl, x1, cy + H - 1 - sl, x1, cy + H + 12 - sl, x0, cy + H + 12 + sl], COL(P.d)); G.poly([x0, cy + H + 4 + sl, x1, cy + H + 4 - sl, x1, cy + H + 12 - sl, x0, cy + H + 12 + sl], COL(WH));
    const tx = L > 0 ? w * 0.6 : w * 0.4, u = ez.out3(cl((t - 5) / 9)), an = -Math.atan2(2 * sl, w), off = (1 - u) * 340 * L, Z = Math.min(1, w / 1280); const U = ULT[c];
    sc.txt(U.a, sc.st('b', 92, '#ffffff', '#16181f', 9), tx + off, cy - 34, 62 * Z, { rot: an, a: u }); sc.txt(U.b, sc.st('b', 92, '#ffe27a', '#16181f', 9), tx - off * 0.6, cy + 36, 62 * Z, { rot: an, a: u }); sc.fm(U.f, tx, cy + H + 58, 40, { a: u * k, c: '#ffffff', o: '#16181f', ow: 5 });
  }
  plates(G, g) { const sc = this.sc, t = g.pt; for (const i of [0, 1]) { const u = t - i * 46, a = u < 10 ? ez.out3(cl(u / 10)) : cl((46 - u) / 6); if (u < 0 || a <= 0) continue; const P = sc.pal[i], L = i ? -1 : 1, x = i ? G.vw - 60 : 60, w = 560, y = 480, X0 = x + (1 - a) * -500 * L; G.poly([X0 - 90 * L, y - 52, X0 + w * L, y - 52, X0 + (w - 60) * L, y + 62, X0 - 90 * L, y + 62], COL(0x05060a, 0.3)); G.poly([X0 - 100 * L, y - 62, X0 + (w - 10) * L, y - 62, X0 + (w - 70) * L, y + 52, X0 - 100 * L, y + 52], COL(P.m)); G.poly([X0 - 100 * L, y + 40, X0 + (w - 64) * L, y + 40, X0 + (w - 70) * L, y + 52, X0 - 100 * L, y + 52], COL(P.l)); sc.txt(sc.pal[i].name.toUpperCase(), sc.st('b', 80, '#ffffff', '#16181f', 7), X0, y - 18, 56, { al: -L }); sc.txt(EPI[sc.chs[i]], sc.st('u', 40, '#ffffff', '#16181f', 3), X0, y + 21, 22, { al: -L }); } }
  big(G, T) {
    const sc = this.sc, st = sc.st('b', 118, T.c, T.o, 11), w = G.vw, Z = Math.min(1, w / 1150), size = T.s * Z, t = T.t, out = cl((t - T.life + 10) / 10); let W = 0; const C = [...T.str], ad = C.map((c) => { const s = c === ' ' ? { adv: st.s * 0.34 } : sc.text.get(c, st); const v = s.adv / st.s * size; W += v; return v; }); const bx = T.box ? size * 0.74 : 0; W += bx; let x = w / 2 - W / 2;
    G.poly([0, T.y - size * 0.72, w, T.y - size * 0.8, w, T.y + size * 0.6, 0, T.y + size * 0.68], COL(0x0b0d16, 0.34 * cl(t / 5) * (1 - out)));
    C.forEach((c, i) => { const u = cl((t - i * 1.3) / 8), e = ez.back(u), a = cl(u * 3) * (1 - out), dx = out * out * 700 * (i - C.length / 2) / C.length, rot = (1 - e) * (i & 1 ? 0.9 : -0.9) + ((i * 37) % 7 - 3) * 0.012 + out * (i & 1 ? 1 : -1) * 0.7; if (c !== ' ') sc.txt(c, st, x + ad[i] / 2 + dx, T.y - (1 - e) * 170 + ((i * 53) % 5 - 2) * 2 + out * out * 240, size * lerp(1.9, 1, e), { rot, a }); x += ad[i]; });
    if (T.box) { const u = cl((t - C.length * 1.3 - 5) / 9), e = ez.back(u), a = cl(u * 3) * (1 - out), z = size * 0.46 * lerp(2.4, 1, e); G.rect(x + bx * 0.62 + 5, T.y + 9, z, z, COL(0x0b0d16, 0.4 * a), 3); G.rect(x + bx * 0.62, T.y, z + 14, z + 14, COL(INK, a), 4); G.rect(x + bx * 0.62, T.y, z, z, COL(WH, a), 2); if (u > 0.3 && u < 0.6 && !T.hit) { T.hit = 1; sc.shake(12); } }
    if (T.sub) sc.txt(T.sub, sc.st('u', 48, '#ffffff', '#16181f', 6), w / 2, T.y + size * 0.86, 28, { a: cl((t - 16) / 8) * (1 - out) });
  }
  // tờ giấy kẻ ô lật qua màn hình
  sheet(G, k) { const w = G.vw, h = G.vh, e = k < 1 ? ez.io(k) : 1 + ez.io(k - 1), x0 = k < 1 ? w * (1 - e) * 1.12 : 0, x1 = k < 1 ? w * 1.2 : w * (2 - e) * 1.12, sk = 70; G.poly([x0 - 30, 0, x1 - 30, 0, x1 - 30 - sk, h, x0 - 30 - sk, h], COL(0x05060a, 0.3)); G.poly([x0, 0, x1, 0, x1 - sk, h, x0 - sk, h], COL(0xf6f1e6)); for (let x = Math.ceil(x0 / 40) * 40; x < x1 - sk; x += 40) if (x > x0) G.line(x, 0, x, h, 1.2, COL(0x9db8d8, 0.6)); for (let y = 20; y < h; y += 40) G.line(Math.max(0, x0 - sk * y / h), y, Math.min(w, x1 - sk * y / h), y, 1.2, COL(0x9db8d8, 0.6)); if (x0 < 120 && x1 > 120) G.line(120, 0, 120, h, 2.4, COL(0xd8452a, 0.6)); }
}
// bản đồ bảy cầu: 4 vùng đất, 7 cầu, cầu nào đi rồi thì gãy
const LAND = [[0.5, 0.2], [0.5, 0.52], [0.5, 0.84], [0.82, 0.52]], BR = [[0, 1, -0.13], [0, 1, 0.06], [1, 2, -0.13], [1, 2, 0.06], [0, 3, 0], [2, 3, 0], [1, 3, 0], [0, 2, -0.36]], DEG = [3, 5, 3, 3];
function bridges(sc, G, g, i, a) {
  const p = g.p[i], P = sc.pal[i], w = G.vw, h = G.vh, n = p.auy || 6, done = n - p.sp, W = Math.min(w, 1150), ox = (w - W) / 2, at = (q) => [ox + q[0] * W - W * 0.06, q[1] * h * 0.86 + 20]; for (let y = 60; y < h; y += 46) for (let k = 0; k < 7; k++) G.line(((k * 260 + y * 3 + sc.t * 2) % (w + 200)) - 100, y, ((k * 260 + y * 3 + sc.t * 2) % (w + 200)) - 20, y, 3, COL(P.l, 0.16 * a));
  BR.slice(0, n > 6 ? 8 : 7).forEach(([u, v, d], k) => { const A = at(LAND[u]), B = at(LAND[v]), dx = d * W, used = k < done, cur = k === done - 1; const x0 = A[0] + dx, y0 = A[1], x1 = B[0] + dx, y1 = B[1]; if (used && !cur) { for (const [s0, s1, r] of [[0, 0.38, 14], [0.62, 1, -14]]) G.line(lerp(x0, x1, s0), lerp(y0, y1, s0) + (s0 ? r : 0), lerp(x0, x1, s1), lerp(y0, y1, s1) + (s0 ? 0 : r), 11, COL(P.m, 0.55 * a)); return; } G.line(x0, y0, x1, y1, 22, COL(P.d, a)); G.line(x0, y0, x1, y1, 15, COL(cur ? 0xffe27a : P.l, a), cur ? 18 : 0, COL(0xffe27a, a)); for (let q = 1; q < 8; q++) { const xx = lerp(x0, x1, q / 8), yy = lerp(y0, y1, q / 8), L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L; G.line(xx - nx * 8, yy - ny * 8, xx + nx * 8, yy + ny * 8, 2, COL(P.d, 0.7 * a)); } });
  LAND.forEach((q, k) => { const c = at(q), rx = k === 1 ? 190 : k === 3 ? 110 : 330, ry = k === 1 ? 66 : k === 3 ? 100 : 48; G.oval(c[0] + 6, c[1] + 10, rx, ry, 0, COL(0x05060a, 0.35 * a)); G.oval(c[0], c[1], rx, ry, 0, COL(shade(P.m, 0.92), a)); G.oval(c[0], c[1], rx, ry, 0, COL(P.l, a), 4); sc.math('deg = ' + (DEG[k] + (n > 6 && (k === 0 || k === 2) ? 1 : 0)), c[0] + rx * 0.55, c[1] - 6, 30, { a, c: '#ffffff', o: '#16325c' }); });
  sc.num(`${Math.min(done, n)} / ${n}`, w / 2, 120, 58, { a }); if (n > 6) sc.math('OH = cầu thứ 8', w / 2, 168, 28, { a, c: '#ffffff', o: '#16325c' });
}
// hai thanh máu bay ra giữa rồi bị kéo về vạch trung bình
function equal(sc, G, g, i, a) {
  const p = g.p[i], o = g.p[1 - i], P = sc.pal[i], Q = sc.pal[1 - i], w = G.vw, t = p.mf, X = p.aux, Y = p.auy, mx = Math.max(CH[p.ch].hp, CH[o.ch].hp), base = 610, H = 430, u = ez.out3(cl(t / 12)), v = ez.io(cl((t - 14) / 19)), lo = p.mvv === 0; const x0 = lerp(-120, w * 0.2, u), x1 = lerp(w + 120, w * 0.8, u); const hx = lerp(X, lo ? Math.min(X + 120, Math.floor((X + Y) / 2)) : X, v), hy = lerp(Y, lo ? Math.max(Y - 120, Math.ceil((X + Y) / 2)) : Y, v), am = (X + Y) / 2, gm = Math.sqrt(X * Y);
  for (const [x, val, c, nm] of [[x0, hx, P, 'x'], [x1, hy, Q, 'y']]) { G.box(x - 52 + 7, base - H + 10, 104, H, COL(0x05060a, 0.4 * a), 4); G.box(x - 52, base - H, 104, H, COL(0xe7dfcd, a), 4); const hh = H * val / mx; G.box(x - 46, base - hh, 92, hh, COL(c.m, a), 3); for (let k = 1; k < 10; k++) G.line(x - 46, base - H * k / 10, x + 46, base - H * k / 10, 1.6, COL(WH, 0.6 * a)); sc.math(`${nm} = ${Math.round(val)}`, x, base - H - 26, 36, { a, c: '#ffffff', o: '#22123a' }); }
  const ya = base - H * am / mx, yg = base - H * gm / mx; G.line(w * 0.12, ya, lerp(w * 0.12, w * 0.88, u), ya, 5, COL(0xffe27a, a), 10, COL(0xffe27a, 0.6 * a), 22, sc.t); sc.math('(x + y)/2 = ' + Math.round(am) + (lo ? '' : '  ≥  √(xy) = ' + Math.round(gm)), w / 2, 148, Math.min(32, (w * 0.6 - 160) / 14.5), { a, c: '#ffe27a', o: '#22123a' }); if (!lo) { G.line(w * 0.12, yg, lerp(w * 0.12, w * 0.88, u), yg, 5, COL(P.l, a), 10, COL(P.l, 0.5 * a), 22, -sc.t); if (Math.abs(ya - yg) > 12) G.box(w * 0.46, Math.min(ya, yg), w * 0.08, Math.abs(ya - yg), COL(P.l, 0.35 * a * v)); }
}
export { R, tint, NC };
