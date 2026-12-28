// Bộ tạo tiếng: mọi âm thanh trong game đều được tính ra bằng công thức, không dùng tệp ghi âm nào.
const TAU = Math.PI * 2;
let seed = 12345; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2147483648 - 1; };

export class Synth {
  // old: bộ tiếng cũ, nếu có thì dùng lại các tiếng đã tính sẵn cho khỏi phải tính lần nữa
  constructor(ctx, old) {
    const c = (this.c = ctx), sr = (this.sr = ctx.sampleRate); const cu = old && old.sr === sr ? old : null; this.cache = cu ? cu.cache : new Map(); this.live = 0;
    const G = (v, to) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -12; lim.knee.value = 10; lim.ratio.value = 8; lim.attack.value = 0.003; lim.release.value = 0.16; lim.connect(c.destination);
    this.out = G(0.9, lim); this.sfx = G(0.8, this.out); this.duckG = G(1, this.out); this.mus = G(0.5, this.duckG);
    // tiếng vang của một căn phòng nhỏ
    const n = Math.floor(sr * 1.5), ir = (this.ir = cu ? cu.ir : c.createBuffer(2, n, sr)); if (!cu) for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let lp = 0; for (let i = 0; i < n; i++) { const e = Math.pow(1 - i / n, 2.6); lp += (rnd() - lp) * (0.55 * e + 0.12); d[i] = lp * e * (i < 200 ? i / 200 : 1); } }
    const cv = c.createConvolver(); cv.buffer = ir; const back = G(0.55, this.out); cv.connect(back); this.revS = G(1, cv); this.revM = G(1, cv);
    if (cu) { for (const k of ['white', 'pink', 'paper', 'rip']) this[k] = cu[k]; return; }
    this.white = this.noise(2, 0); this.pink = this.noise(2, 1); this.paper = this.crackle(1.6, 900); this.rip = this.crackle(1.2, 5200);
  }
  buf(n, f) { const b = this.c.createBuffer(1, Math.max(1, Math.floor(n)), this.sr); f(b.getChannelData(0), this.sr); return b; }
  noise(d, pink) { return this.buf(this.sr * d, (o) => { let a = 0, b = 0, c = 0; for (let i = 0; i < o.length; i++) { const w = rnd(); if (pink) { a = 0.997 * a + w * 0.029; b = 0.985 * b + w * 0.032; c = 0.95 * c + w * 0.048; o[i] = (a + b + c + w * 0.05) * 1.9; } else o[i] = w; } }); }
  // sột soạt của giấy: nhiều tiếng nổ lách tách ngẫu nhiên
  crackle(d, rate) { return this.buf(this.sr * d, (o, sr) => { let e = 0, lp = 0, hp = 0; const p = rate / sr; for (let i = 0; i < o.length; i++) { if ((rnd() + 1) / 2 < p) e = 0.4 + 0.6 * Math.abs(rnd()); e *= 0.965; const w = rnd() * e; lp += (w - lp) * 0.62; hp += (lp - hp) * 0.06; o[i] = (lp - hp) * 1.7; } }); }

  // ---------- phát ----------
  pan(node, p, to) { if (p && this.c.createStereoPanner) { const s = this.c.createStereoPanner(); s.pan.value = Math.max(-1, Math.min(1, p)); node.connect(s); s.connect(to); return s; } node.connect(to); return node; }
  env(t, g, a, d, hold = 0) { const e = this.c.createGain(), v = e.gain; v.setValueAtTime(0.0001, t); v.linearRampToValueAtTime(g, t + Math.max(0.002, a)); if (hold) v.setValueAtTime(g, t + a + hold); v.exponentialRampToValueAtTime(0.0001, t + a + hold + d); return e; }
  end(src) { this.live++; src.onended = () => { this.live--; src.disconnect(); }; }
  // tiếng ồn qua bộ lọc trượt từ f tới f1
  nz(o) { const c = this.c, t = o.t || c.currentTime, s = c.createBufferSource(), a = o.a ?? 0.003, d = o.d ?? 0.1; s.buffer = o.b || this.white; s.loop = true; s.playbackRate.value = o.rate || 1; const q = c.createBiquadFilter(); q.type = o.type || 'bandpass'; q.Q.value = o.q ?? 1; q.frequency.setValueAtTime(o.f, t); if (o.f1) q.frequency.exponentialRampToValueAtTime(Math.max(30, o.f1), t + a + d); const e = this.env(t, o.g, a, d, o.hold || 0); s.connect(q); q.connect(e); const z = this.pan(e, o.pan, o.bus || this.sfx); if (o.rev) { const r = c.createGain(); r.gain.value = o.rev; z.connect(r); r.connect(o.bus === this.mus ? this.revM : this.revS); } s.start(t, Math.random() * 1.2); s.stop(t + a + d + (o.hold || 0) + 0.03); this.end(s); }
  // âm sắc đơn, tần số trượt từ f tới f1
  tone(o) { const c = this.c, t = o.t || c.currentTime, s = c.createOscillator(), a = o.a ?? 0.003, d = o.d ?? 0.15; s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f, t); if (o.f1) s.frequency.exponentialRampToValueAtTime(Math.max(20, o.f1), t + (o.sw ?? a + d)); const e = this.env(t, o.g, a, d, o.hold || 0); let n = s; if (o.lp) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = o.lp; s.connect(q); n = q; } n.connect(e); const z = this.pan(e, o.pan, o.bus || this.sfx); if (o.rev) { const r = c.createGain(); r.gain.value = o.rev; z.connect(r); r.connect(o.bus === this.mus ? this.revM : this.revS); } s.start(t); s.stop(t + a + d + (o.hold || 0) + 0.03); this.end(s); }
  // nhạc cụ đã tính sẵn; d: ngân bao lâu rồi tắt (bỏ trống thì để tự tắt)
  note(inst, f, o = {}) {
    const c = this.c, t = o.t || c.currentTime, q = this.sample(inst, f), s = c.createBufferSource(); s.buffer = q.b; const r = f / q.f; s.playbackRate.value = r; const e = c.createGain(), g = (o.g ?? 0.5) * (q.g || 1), L = q.b.duration / r, a = o.a || 0; if (a) { e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(g, t + a); } else e.gain.setValueAtTime(g, t);
    let end = L; if (o.d && o.d < L) { const rl = o.r ?? 0.09; e.gain.setValueAtTime(g, t + Math.max(a, o.d)); e.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(a, o.d) + rl); end = Math.max(a, o.d) + rl + 0.02; }
    let n = s; if (o.lp) { const l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = o.lp; s.connect(l); n = l; } n.connect(e); const z = this.pan(e, o.pan, o.bus || this.sfx); if (o.rev) { const v = c.createGain(); v.gain.value = o.rev; z.connect(v); v.connect(o.bus === this.mus ? this.revM : this.revS); } s.start(t); s.stop(t + end); this.end(s);
  }
  sample(inst, f) { const k = Math.round(Math.log2(f / 55) * 12 / 4), key = inst + k; let q = this.cache.get(key); if (!q) { const f0 = 55 * Math.pow(2, (k * 4) / 12); q = MAKE[inst](this, f0); this.cache.set(key, q); } return q; }
  drum(k, o = {}) { let q = this.cache.get('dr' + k); if (!q) { q = { b: DRUM[k](this) }; this.cache.set('dr' + k, q); } const c = this.c, t = o.t || c.currentTime, s = c.createBufferSource(); s.buffer = q.b; s.playbackRate.value = o.rate || 1; const e = c.createGain(); e.gain.value = o.g ?? 0.6; s.connect(e); const z = this.pan(e, o.pan, o.bus || this.sfx); if (o.rev) { const v = c.createGain(); v.gain.value = o.rev; z.connect(v); v.connect(o.bus === this.mus ? this.revM : this.revS); } s.start(t); this.end(s); }
}

// ---------- nhạc cụ ----------
// dây gảy theo thuật toán Karplus–Strong: một đoạn nhiễu chạy vòng quanh sợi dây rồi mềm dần
function pluck(S, f, d, bright, keep) {
  const L = Math.max(8, Math.round(S.sr / f)), b = S.buf(S.sr * d, (o) => { const q = new Float32Array(L); let lp = 0; for (let i = 0; i < L; i++) { lp += (rnd() - lp) * bright; q[i] = lp; } let m = 0; for (let i = 0; i < L; i++) m += q[i] / L; for (let i = 0; i < L; i++) q[i] -= m; const pk = Math.floor(L * 0.22), z = q.slice(); for (let i = 0; i < L; i++) q[i] = z[i] - 0.6 * z[(i + pk) % L]; let i0 = 0; for (let i = 0; i < o.length; i++) { const j = (i0 + 1) % L, v = q[i0]; o[i] = v; q[i0] = keep * (0.5 * v + 0.5 * q[j]); i0 = j; } norm(o, 0.9); fade(o, 0.03, S.sr); }); return { b, f: S.sr / (L + 0.5) };
}
function norm(o, p) { let m = 0; for (let i = 0; i < o.length; i++) m = Math.max(m, Math.abs(o[i])); if (m > 0) for (let i = 0; i < o.length; i++) o[i] *= p / m; }
function fade(o, s, sr) { const n = Math.min(o.length, Math.floor(s * sr)); for (let i = 0; i < n; i++) o[o.length - 1 - i] *= i / n; }
function add(S, f, d, parts, env, vib = 0) { return { f, b: S.buf(S.sr * d, (o, sr) => { for (const [h, a, det = 0] of parts) { const w = (TAU * f * h * (1 + det)) / sr, p0 = Math.random() * 6; if (f * h > sr * 0.45) continue; for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] += a * Math.sin(w * i + p0 + vib * Math.sin(TAU * 5.2 * t)); } } for (let i = 0; i < o.length; i++) o[i] *= env(i / sr); norm(o, 0.8); fade(o, 0.04, sr); }) }; }
const MAKE = {
  lyre: (S, f) => pluck(S, f, 1.7, 0.5, 0.996),
  harp: (S, f) => { const a = pluck(S, f, 1.3, 0.95, 0.994), b = pluck(S, f * 2, 1.3, 0.95, 0.99), x = a.b.getChannelData(0), y = b.b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = x[i] * 0.72 + (y[i] || 0) * 0.3; return a; },
  bass: (S, f) => ({ f, b: S.buf(S.sr * 0.9, (o, sr) => { let lp = 0, l2 = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, p = (f * t) % 1, w = (p * 2 - 1) * 0.55 + Math.sin(TAU * f * t) * 0.8, k = 0.05 + 0.3 * Math.exp(-t * 14); lp += (w - lp) * k; l2 += (lp - l2) * k; o[i] = l2 * Math.exp(-t * 3.4) * Math.min(1, t * 260); } norm(o, 0.9); fade(o, 0.05, sr); }) }),
  bell: (S, f) => ({ f, b: S.buf(S.sr * 1.6, (o, sr) => { for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = (Math.sin(TAU * f * t + 1.9 * Math.exp(-t * 9) * Math.sin(TAU * f * 4 * t)) + 0.28 * Math.sin(TAU * f * 3 * t) * Math.exp(-t * 7)) * Math.exp(-t * 3.6) * Math.min(1, t * 900); } norm(o, 0.7); fade(o, 0.1, sr); }) }),
  gong: (S, f) => ({ f, b: S.buf(S.sr * 3, (o, sr) => { const P = [[1, 1, 1.1], [1.52, 0.7, 1.4], [2.07, 0.62, 1.8], [2.71, 0.5, 2.4], [3.43, 0.34, 3.2], [4.6, 0.22, 4.5], [5.9, 0.14, 6]]; for (const [h, a, k] of P) { const w = (TAU * f * h) / sr; for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] += a * Math.sin(w * i + 0.4 * Math.sin(t * 9)) * Math.exp(-t * k); } } for (let i = 0; i < 60; i++) o[i] *= i / 60; norm(o, 0.85); fade(o, 0.2, sr); }) }),
  reed: (S, f) => { const P = []; for (let h = 1; h < 14; h++) P.push([h, (h & 1 ? 1 : 0.62) / Math.pow(h, 1.08)], [h, 0.5 / Math.pow(h, 1.1), 0.0042]); return add(S, f, 2.2, P, (t) => Math.min(1, t * 30) * (0.92 + 0.08 * Math.sin(t * 34)), 0.02); },
  flute: (S, f) => add(S, f, 2.0, [[1, 1], [2, 0.34], [3, 0.12], [4, 0.05]], (t) => Math.min(1, t * 26) * (1 + 0.1 * Math.sin(t * 33)), 0.05),
  organ: (S, f) => add(S, f, 2.6, [[1, 1], [2, 0.7], [3, 0.36], [4, 0.42], [6, 0.18], [8, 0.2], [1, 0.3, 0.002]], (t) => Math.min(1, t * 60)),
  pad: (S, f) => { const P = []; for (let h = 1; h < 8; h++) for (const q of [-0.004, 0, 0.0045]) P.push([h, 1 / Math.pow(h, 1.7), q]); return add(S, f, 4.4, P, (t) => Math.min(1, t * 2.2) * Math.min(1, (4.4 - t) * 1.1)); },
  str: (S, f) => { const P = []; for (let h = 1; h < 11; h++) for (const q of [-0.003, 0.0032]) P.push([h, 1 / Math.pow(h, 1.25), q]); return add(S, f, 1.6, P, (t) => Math.min(1, t * 40) * Math.exp(-t * 1.3), 0.03); },
};
// ---------- trống ----------
const DRUM = {
  kick: (S) => S.buf(S.sr * 0.34, (o, sr) => { let p = 0; for (let i = 0; i < o.length; i++) { const t = i / sr; p += (TAU * (44 + 120 * Math.exp(-t * 34))) / sr; o[i] = Math.sin(p) * Math.exp(-t * 11) + (t < 0.004 ? rnd() * 0.3 : 0); } norm(o, 0.95); }),
  snare: (S) => S.buf(S.sr * 0.24, (o, sr) => { let h = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, w = rnd(); h += (w - h) * 0.35; o[i] = (w - h) * Math.exp(-t * 20) * 0.8 + Math.sin(TAU * 186 * t) * Math.exp(-t * 26) * 0.6; } norm(o, 0.8); }),
  hat: (S) => S.buf(S.sr * 0.07, (o, sr) => { let h = 0; for (let i = 0; i < o.length; i++) { const w = rnd(); h += (w - h) * 0.7; o[i] = (w - h) * Math.exp(-(i / sr) * 70); } norm(o, 0.6); }),
  open: (S) => S.buf(S.sr * 0.3, (o, sr) => { let h = 0; for (let i = 0; i < o.length; i++) { const w = rnd(); h += (w - h) * 0.7; o[i] = (w - h) * Math.exp(-(i / sr) * 13); } norm(o, 0.55); }),
  dum: (S) => S.buf(S.sr * 0.5, (o, sr) => { let p = 0; for (let i = 0; i < o.length; i++) { const t = i / sr; p += (TAU * (78 + 40 * Math.exp(-t * 40))) / sr; o[i] = (Math.sin(p) + 0.3 * Math.sin(p * 1.59)) * Math.exp(-t * 8.5) + rnd() * 0.16 * Math.exp(-t * 60); } norm(o, 0.95); }),
  tek: (S) => S.buf(S.sr * 0.12, (o, sr) => { for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = (Math.sin(TAU * 560 * t) * 0.5 + Math.sin(TAU * 903 * t) * 0.35 + rnd() * 0.5) * Math.exp(-t * 46); } norm(o, 0.7); }),
  wood: (S) => S.buf(S.sr * 0.1, (o, sr) => { for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = (Math.sin(TAU * 1180 * t) + 0.6 * Math.sin(TAU * 1760 * t)) * Math.exp(-t * 62); } norm(o, 0.7); }),
  shake: (S) => S.buf(S.sr * 0.1, (o, sr) => { let h = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, w = rnd(); h += (w - h) * 0.6; o[i] = (w - h) * Math.min(1, t * 90) * Math.exp(-t * 34); } norm(o, 0.5); }),
  // trống trường
  school: (S) => S.buf(S.sr * 1.1, (o, sr) => { let p = 0; for (let i = 0; i < o.length; i++) { const t = i / sr; p += (TAU * (92 + 60 * Math.exp(-t * 26))) / sr; o[i] = (Math.sin(p) + 0.42 * Math.sin(p * 1.594) * Math.exp(-t * 6) + 0.25 * Math.sin(p * 2.14) * Math.exp(-t * 9)) * Math.exp(-t * 4.6) + rnd() * 0.34 * Math.exp(-t * 80); } norm(o, 0.95); }),
  crash: (S) => S.buf(S.sr * 1.6, (o, sr) => { let h = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, w = rnd(); h += (w - h) * 0.55; o[i] = (w - h) * Math.exp(-t * 3.4) * (0.8 + 0.2 * Math.sin(t * 5000)); } norm(o, 0.6); }),
};
