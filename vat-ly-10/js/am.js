/* Âm thanh. Mọi tiếng đều tổng hợp tại chỗ bằng Web Audio, không tải tệp nào.
   VL.am.keu(ten, {to, cao, tre})     một tiếng;  to: to nhỏ (1 là vừa), cao: nhân tần số, tre: chờ bao nhiêu giây
   VL.am.nen(khoa, ten, to, cao)      tiếng kéo dài, gọi lại ở mỗi khung hình; ngừng gọi là tự tắt dần
   VL.am.tik(q)                       tiếng lách tách khi kéo thanh trượt, q trong 0..1 cho biết đang ở đâu trên thanh
   Trình duyệt chỉ cho phát tiếng sau lần chạm đầu tiên vào trang. */
(() => {
const { h, kep } = VL, AC = window.AudioContext || window.webkitAudioContext, HAIPI = Math.PI * 2;
const KHOA = 'vl10-tieng', am = VL.am = { TIENG: {}, LIEN: {}, nghe: new Set() };
let on = true; try { on = localStorage.getItem(KHOA) !== '0'; } catch { /* không có kho thì mặc định bật */ }
let ac = null, bo = null;

/* ---------- nguyên liệu: tiếng ồn trắng, hồng, nâu và tiếng vang ---------- */
const taoOn = (ac, kieu) => {
  const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let a0 = 0, a1 = 0, a2 = 0, nau = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (kieu === 'trang') d[i] = w * .6; else if (kieu === 'hong') { a0 = .99765 * a0 + w * .099046; a1 = .963 * a1 + w * .2965164; a2 = .57 * a2 + w * 1.0526913; d[i] = (a0 + a1 + a2 + w * .1848) * .16; } else { nau = (nau + .02 * w) / 1.02; d[i] = nau * 3.2; } }
  /* nối đuôi vào đầu cho khỏi lụp bụp khi lặp */
  const m = 1200; for (let i = 0; i < m; i++) { const q = i / m; d[i] = d[i] * q + d[n - m + i] * (1 - q); }
  return b;
};
/* một bộ phát: dùng cho trang thật lẫn cho lúc kiểm tra bằng OfflineAudioContext */
am.boMay = ac => {
  const nen = ac.createDynamicsCompressor(); nen.threshold.value = -15; nen.knee.value = 12; nen.ratio.value = 5; nen.attack.value = .003; nen.release.value = .2;
  const ra = ac.createGain(); ra.gain.value = .9; ra.connect(nen); nen.connect(ac.destination);
  const vg = ac.createConvolver(), n = Math.floor(ac.sampleRate * .9), b = ac.createBuffer(2, n, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { l += ((Math.random() * 2 - 1) - l) * .35; d[i] = l * Math.exp(-i / n * 6.5); } } vg.buffer = b;
  const vao = ac.createGain(); vao.gain.value = .5; vao.connect(vg); vg.connect(ra);
  return { ac, ra, vang: vao, on: { trang: taoOn(ac, 'trang'), hong: taoOn(ac, 'hong'), nau: taoOn(ac, 'nau') } };
};

/* ---------- bút viết tiếng ngắn ---------- */
const but = (B, t0, to, cao, vang) => {
  const { ac } = B, g0 = ac.createGain(); g0.gain.value = to; g0.connect(B.ra); if (vang) { const v = ac.createGain(); v.gain.value = vang; g0.connect(v); v.connect(B.vang); }
  const bao = (g, t, dinh, len, dai) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(dinh, t + len); g.gain.exponentialRampToValueAtTime(.0001, t + len + dai); };
  const s = {
    cuoi: t0,
    /* sóng: trượt từ f1 tới f2 trong d giây */
    s(f1, f2, d, a, o = {}) { const t = t0 + (o.t || 0), v = ac.createOscillator(), g = ac.createGain(); v.type = o.k || 'sine'; v.frequency.setValueAtTime(Math.max(20, f1 * cao), t); v.frequency.exponentialRampToValueAtTime(Math.max(20, f2 * cao), t + (o.truot || d)); bao(g, t, a, o.len ?? .003, d); let r = v; if (o.loc) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = o.loc * cao; v.connect(l); r = l; } r.connect(g); g.connect(g0); v.start(t); v.stop(t + d + .08); if (o.rung) { const m = ac.createOscillator(), q = ac.createGain(); m.frequency.value = o.rung[0]; q.gain.value = o.rung[1] * cao; m.connect(q); q.connect(v.frequency); m.start(t); m.stop(t + d + .08); } s.cuoi = Math.max(s.cuoi, t + d + .1); return s; },
    /* tiếng ồn qua bộ lọc trượt từ f1 tới f2 */
    o(loc, f1, f2, d, a, o = {}) { const t = t0 + (o.t || 0), v = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); v.buffer = B.on[o.m || 'trang']; v.loop = true; l.type = loc; l.Q.value = o.q ?? 1; l.frequency.setValueAtTime(kep(f1 * cao, 20, 18000), t); l.frequency.exponentialRampToValueAtTime(kep(f2 * cao, 20, 18000), t + (o.truot || d)); bao(g, t, a, o.len ?? .003, d); v.connect(l); l.connect(g); g.connect(g0); v.start(t, Math.random() * 1.5); v.stop(t + d + .08); s.cuoi = Math.max(s.cuoi, t + d + .1); return s; },
    /* chuông và kim loại: nhiều âm lẻ tắt dần [tỉ lệ, độ to, tắt sau] */
    c(f, ds, a, o = {}) { for (const [r, q, d] of ds) s.s(f * r, f * r * (o.xuong || 1), d, a * q, { ...o, k: o.k || 'sine' }); return s; }
  };
  return s;
};
const KIM = [[1, .8, .5], [2.76, .5, .34], [5.4, .3, .2], [8.93, .16, .11]], nua = () => Math.random() - .5;

/* ================= TIẾNG NGẮN ================= */
/* [cách viết, độ vang] — độ to đã cân bằng máy đo cho các tiếng cùng loại ngang nhau */
Object.assign(am.TIENG, {
  /* thao tác */
  tik: [s => s.s(1900, 1500, .02, .16, { k: 'triangle' })],
  bam: [s => { s.o('highpass', 2600, 2600, .012, .13); s.s(880, 620, .04, .1, { k: 'triangle' }); }],
  bip: [s => s.s(1320, 1320, .09, .12, { k: 'triangle' }), .1],
  lat: [s => s.o('bandpass', 1400, 3400, .1, .6, { q: .8, len: .03 })],
  /* đúng, sai, xong */
  dung: [s => { s.c(1318, [[1, 1, .42], [2, .32, .28], [3, .12, .16]], .14); s.c(1760, [[1, 1, .7], [2, .3, .4], [3, .1, .2]], .15, { t: .11 }); }, .35],
  sai: [s => { s.s(247, 233, .17, .19, { k: 'triangle', loc: 1500 }); s.s(185, 165, .32, .21, { k: 'triangle', loc: 1300, t: .17 }); }, .1],
  dat: [s => [784, 988, 1175, 1568].forEach((f, i) => s.c(f, [[1, 1, i === 3 ? .7 : .26], [2, .28, .2], [3, .1, .12]], .17, { t: i * .085 })), .35],
  hong: [s => { s.s(330, 311, .16, .2, { k: 'triangle', loc: 1600 }); s.s(294, 277, .16, .2, { k: 'triangle', loc: 1500, t: .16 }); s.s(247, 196, .42, .24, { k: 'triangle', loc: 1300, t: .32 }); }, .15],
  hoan: [s => [523, 659, 784, 1047, 1319].forEach((f, i) => { s.c(f, [[1, 1, i > 2 ? .9 : .32], [2, .3, .3], [4, .08, .1]], .15, { t: i * .11 }); }), .5],
  /* bay, ném */
  vut: [s => { s.o('bandpass', 380, 1500, .13, 1, { q: 1.1, len: .07, truot: .14 }); s.o('bandpass', 1500, 420, .22, .85, { q: 1.1, len: .02, t: .13 }); }, .1],
  phong: [s => { s.s(150, 46, .22, .7, { len: .002 }); s.o('lowpass', 2400, 260, .3, .6, { len: .002 }); }, .3],
  sung: [s => { s.o('lowpass', 7000, 420, .16, 1, { len: .001 }); s.s(190, 48, .2, .8, { len: .001 }); s.o('bandpass', 900, 300, .55, .2, { q: .6, t: .05 }); }, .6],
  phut: [s => { s.o('lowpass', 900, 240, .34, .8, { len: .03 }); for (let i = 0; i < 6; i++) s.o('bandpass', 700, 420, .05, .34 - i * .04, { t: .12 + i * .055, q: .8 }); }, .2],
  /* chạm, rơi */
  dat_: [s => { s.s(150, 52, .14, .72, { len: .002 }); s.o('lowpass', 1100, 240, .11, .7, { len: .002, m: 'hong' }); s.o('bandpass', 1300, 600, .05, .34, { len: .001 }); }, .06],
  co: [s => { s.s(110, 52, .1, .4); s.o('bandpass', 2200, 1100, .13, .34, { q: .7 }); }],
  da: [s => { s.s(210, 70, .1, .7, { len: .001 }); s.o('lowpass', 3200, 500, .09, .7, { len: .001 }); s.o('bandpass', 2600, 1800, .03, .22, { t: .07 }); }, .15],
  go: [s => { s.c(330 + 40 * nua(), [[1, 1, .09], [2.31, .5, .06], [4.1, .22, .035]], .5, { len: .001 }); s.o('bandpass', 1500, 900, .025, .4, { len: .001 }); }, .15],
  thung: [s => { s.s(120, 62, .2, .7, { len: .002 }); s.c(196, [[1, .6, .16], [1.7, .4, .12]], .4); s.o('lowpass', 1200, 300, .09, .5, { len: .001 }); }, .22],
  keng: [s => { s.c(620 + 60 * nua(), KIM, .3, { len: .001 }); s.o('highpass', 4000, 4000, .02, .22, { len: .001 }); }, .35],
  leng: [s => s.c(1650 + 160 * nua(), [[1, .8, .24], [2.7, .5, .14], [4.9, .2, .07]], .19, { len: .001 }), .25],
  thuy: [s => { for (let i = 0; i < 5; i++) s.c(2300 + 1900 * Math.random(), [[1, .8, .16], [1.7, .4, .09]], .1, { t: i * .035 * Math.random() * 2, len: .001 }); s.o('highpass', 3200, 5200, .16, .4, { len: .001 }); }, .3],
  nay: [s => { s.s(260, 128, .09, .62, { len: .001 }); s.o('lowpass', 1500, 500, .035, .34, { len: .001 }); }, .08],
  nayban: [s => { s.s(1180, 860, .045, .4, { len: .001, k: 'triangle' }); s.o('bandpass', 3200, 2400, .014, .4, { len: .001 }); }, .1],
  sut: [s => { s.s(190, 72, .13, .9, { len: .001 }); s.o('lowpass', 2200, 420, .07, .7, { len: .001 }); }, .1],
  giay: [s => { for (let i = 0; i < 4; i++) s.o('bandpass', 2400 + 1600 * Math.random(), 3200, .035, .7, { t: i * .03, q: 1.4 }); }],
  dam: [s => { s.o('lowpass', 5200, 180, .7, 1, { len: .002 }); s.s(120, 34, .5, .9, { len: .002 }); s.c(310, KIM, .3, { t: .01 }); for (let i = 0; i < 9; i++) s.c(2100 + 2600 * Math.random(), [[1, .8, .12]], .07, { t: .08 + Math.random() * .42, len: .001 }); }, .4],
  nem: [s => { s.s(90, 58, .22, .5, { len: .02 }); s.o('lowpass', 520, 200, .34, .5, { len: .03, m: 'hong' }); }],
  /* nước */
  tum: [s => { s.o('bandpass', 1500, 380, .42, .7, { q: .7, len: .006 }); s.s(170, 70, .16, .5); for (let i = 0; i < 6; i++) { const f = 380 + 520 * Math.random(); s.s(f, f * 1.9, .07, .14, { t: .16 + Math.random() * .4 }); } }, .15],
  giot: [s => { const f = 720 + 420 * Math.random(); s.s(f, f * 1.9, .05, .2, { len: .002 }); }, .25],
  bot: [s => { for (let i = 0; i < 3; i++) { const f = 300 + 420 * Math.random(); s.s(f, f * 1.7, .06, .16, { t: i * .07 * Math.random() * 2 }); } }, .2],
  /* dụng cụ */
  bua: [s => { s.c(1950 + 180 * nua(), [[1, .8, .1], [2.4, .5, .06], [3.9, .3, .035]], .26, { len: .001 }); s.s(210, 88, .09, .7, { len: .001 }); s.o('bandpass', 3600, 2200, .02, .5, { len: .001 }); }, .2],
  loxo: [s => s.s(210, 460, .34, .24, { k: 'triangle', rung: [27, 46] }), .15],
  day: [s => { s.c(196, [[1, 1, .5], [2, .5, .3], [3, .3, .2], [4.02, .16, .12]], .24, { k: 'triangle', len: .001 }); }, .2],
  dut: [s => { s.o('highpass', 1800, 3600, .035, .9, { len: .001 }); s.c(300, [[1, 1, .28], [2.1, .6, .18], [3.3, .3, .1]], .3, { k: 'triangle', len: .001, xuong: .7 }); }, .25],
  keo: [s => { const f = 300 + 60 * nua(); s.s(f, f * 1.35, .22, .13, { k: 'sawtooth', loc: 1100, rung: [31, 26], len: .04 }); }, .15],
  bop: [s => { s.s(340, 1050, .045, .7, { len: .002 }); s.o('bandpass', 1800, 900, .05, .5, { len: .001 }); s.o('highpass', 4200, 6400, .5, .16, { t: .05, len: .03 }); }, .15],
  cat: [s => { s.o('highpass', 3400, 6200, .07, .4, { len: .02 }); s.c(2700, [[1, .7, .05], [1.9, .4, .03]], .14, { t: .07, len: .001 }); }],
  kep_: [s => { s.c(1250, [[1, .8, .05], [2.6, .4, .03]], .24, { len: .001 }); s.o('highpass', 3000, 3000, .012, .24, { len: .001 }); }],
  cua: [s => { s.s(150, 82, .16, .6, { len: .002 }); s.o('lowpass', 1500, 320, .1, .6, { len: .001 }); s.c(820, [[1, .6, .05], [2.3, .3, .03]], .16, { t: .03 }); }, .25],
  chup: [s => { s.o('highpass', 2600, 2600, .018, .8, { len: .001 }); s.o('highpass', 2000, 2000, .03, .7, { t: .075, len: .001 }); }],
  dien: [s => { for (let i = 0; i < 7; i++) s.o('bandpass', 2600 + 2400 * Math.random(), 1800, .022, .6, { t: i * .035 + Math.random() * .02, len: .001, q: 1.6 }); s.s(120, 100, .26, .26, { k: 'sawtooth', loc: 900 }); }, .1],
  xit: [s => s.o('highpass', 3600, 2600, .5, .4, { len: .03 })],
  gay: [s => { for (let i = 0; i < 4; i++) s.o('bandpass', 1500 + 900 * Math.random(), 700, .03, .7 - i * .12, { t: i * .028, len: .001, q: 1.2 }); s.s(180, 80, .1, .4); }, .12],
  /* người, phương tiện */
  buoc: [s => { s.s(105 + 20 * nua(), 60, .05, .4, { len: .002 }); s.o('lowpass', 900 + 300 * nua(), 320, .05, .34, { len: .002, m: 'hong' }); }],
  buoctuyet: [s => s.o('bandpass', 1500 + 400 * nua(), 900, .1, .42, { q: .8, len: .015 })],
  truotbang: [s => s.o('bandpass', 2600, 4200, .24, .3, { q: 1.4, len: .06 }), .2],
  coi: [s => { for (const f of [415, 523]) s.s(f, f, .34, .15, { k: 'sawtooth', loc: 2200, len: .015 }); }, .2],
  coitau: [s => { for (const f of [146, 185, 220]) s.s(f * .97, f, .95, .16, { k: 'sawtooth', loc: 900, len: .1, truot: .16 }); }, .5],
  coithuyen: [s => { for (const f of [87, 131]) s.s(f, f * .98, 1.3, .24, { k: 'sawtooth', loc: 520, len: .14 }); }, .55],
  trong: [s => { s.s(118, 60, .55, .85, { len: .002 }); s.s(196, 118, .2, .3, { len: .002 }); s.o('lowpass', 1100, 170, .15, .6, { len: .001 }); }, .35],
  chuong: [s => { s.c(880, [[1, 1, .6], [2.01, .3, .3]], .2); s.c(698, [[1, 1, .95], [2.01, .3, .4]], .2, { t: .3 }); }, .35],
  ray: [s => { for (const t of [0, .11]) { s.s(150, 78, .07, .5, { t, len: .001 }); s.c(940, [[1, .5, .05], [2.7, .3, .03]], .14, { t, len: .001 }); } }, .15],
  reo: [s => { s.o('bandpass', 700, 1150, 1.3, .5, { q: .8, len: .22, m: 'hong' }); s.o('bandpass', 1700, 2200, 1.1, .3, { q: 1.1, len: .28, m: 'hong' }); for (let i = 0; i < 4; i++) s.s(1500 + 900 * Math.random(), 2300 + 600 * Math.random(), .22, .035, { t: .15 + Math.random() * .7, len: .04 }); }, .5],
  oa: [s => { s.s(520, 330, .26, .15, { k: 'triangle', loc: 1500, len: .03 }); s.s(660, 420, .24, .06, { k: 'triangle', loc: 1800, len: .03 }); }, .1],
  coitt: [s => { s.s(2350, 2350, .28, .14, { k: 'square', loc: 5200, rung: [34, 190], len: .012 }); s.o('highpass', 4200, 4200, .28, .1, { len: .012 }); }, .3],
  /* trời đêm, trời ngày */
  la: [s => { for (let i = 0; i < 6; i++) s.o('bandpass', 3000 + 2400 * Math.random(), 2300, .09, .42, { t: i * .055 + .03 * Math.random(), q: .9, len: .02 }); }],
  chim: [s => { const f = 2600 + 900 * Math.random(), n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) s.s(f * (1 + .1 * nua()), f * (1.25 + .3 * nua()), .07, .055, { t: i * .13, len: .012, rung: [26, 130] }); }, .3],
  de: [s => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s.s(4300, 4300, .022, .022, { t: i * .24 + j * .038, len: .006 }); }, .15]
});

/* ================= TIẾNG KÉO DÀI ================= */
/* mỗi hàm dựng mạch trên B, nối vào g, trả về [các nguồn phát, hàm chỉnh độ cao theo cao, t] */
const on_ = (B, m, loc, f, q, g, a = 1) => { const v = B.ac.createBufferSource(), l = B.ac.createBiquadFilter(), k = B.ac.createGain(); v.buffer = B.on[m]; v.loop = true; v.loopStart = .03; l.type = loc; l.frequency.value = f; l.Q.value = q; k.gain.value = a; v.connect(l); l.connect(k); k.connect(g); return { v, l, k, f }; };
const song = (B, kieu, f, g, a, loc) => { const v = B.ac.createOscillator(), k = B.ac.createGain(); v.type = kieu; v.frequency.value = f; k.gain.value = a; let r = v; if (loc) { const l = B.ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = loc; v.connect(l); r = l; } r.connect(k); k.connect(g); return { v, k, f }; };
/* dao động chậm lên một tham số */
const dao = (B, p, f, a, kieu = 'sine') => { const v = B.ac.createOscillator(), k = B.ac.createGain(); v.type = kieu; v.frequency.value = f; k.gain.value = a; v.connect(k); k.connect(p); return { v, f }; };
const chinh = (ds, dd = []) => (cao, t) => { for (const x of ds) (x.l ? x.l.frequency : x.v.frequency).setTargetAtTime(kep(x.f * cao, 18, 17000), t, .06); for (const x of dd) x.v.frequency.setTargetAtTime(x.f * cao, t, .06); };
Object.assign(am.LIEN, {
  gio(B, g) { const a = on_(B, 'hong', 'bandpass', 420, .7, g, 1.7), b = on_(B, 'hong', 'bandpass', 1100, 1.6, g, .5), d1 = dao(B, a.k.gain, .23, .5), d2 = dao(B, b.k.gain, .41, .3); return [[a, b, d1, d2], chinh([a, b])]; },
  may(B, g) { const a = song(B, 'sawtooth', 62, g, .5, 420), b = song(B, 'square', 31, g, .3, 260), c = on_(B, 'nau', 'lowpass', 300, .5, g, .55), d = dao(B, a.k.gain, 15.5, .2); return [[a, b, c, d], chinh([a, b], [d])]; },
  xemay(B, g) { const a = song(B, 'sawtooth', 96, g, .42, 900), b = song(B, 'square', 48, g, .3, 500), c = on_(B, 'hong', 'bandpass', 700, .8, g, .3), d = dao(B, a.k.gain, 24, .3, 'square'); return [[a, b, c, d], chinh([a, b], [d])]; },
  maybay(B, g) { const a = on_(B, 'hong', 'lowpass', 900, .4, g, .9), b = song(B, 'sawtooth', 110, g, .16, 700), c = song(B, 'sine', 1480, g, .025), d = dao(B, a.k.gain, .6, .15); return [[a, b, c, d], chinh([a, b, c])]; },
  drone(B, g) { const a = song(B, 'sawtooth', 205, g, .2, 1500), b = song(B, 'sawtooth', 213, g, .2, 1500), c = on_(B, 'trang', 'bandpass', 2600, .8, g, .14), d = dao(B, c.k.gain, 34, .06); return [[a, b, c, d], chinh([a, b, c], [d])]; },
  dien(B, g) { const a = song(B, 'triangle', 118, g, .5, 900), b = song(B, 'sine', 236, g, .16), c = song(B, 'sine', 472, g, .05), d = on_(B, 'nau', 'lowpass', 240, .5, g, .35); return [[a, b, c, d], chinh([a, b, c])]; },
  lan(B, g) { const a = on_(B, 'nau', 'bandpass', 190, .7, g, 2.6), b = on_(B, 'hong', 'bandpass', 640, 1, g, .4), d = dao(B, a.k.gain, 7, .9); return [[a, b, d], chinh([a, b], [d])]; },
  co(B, g) { const a = on_(B, 'hong', 'bandpass', 760, 1.1, g, 1.5), b = on_(B, 'trang', 'bandpass', 2100, 1.6, g, .22), d = dao(B, a.k.gain, 19, .6, 'triangle'), e = dao(B, a.k.gain, 7.3, .4); return [[a, b, d, e], chinh([a, b], [d])]; },
  rit(B, g) { const a = song(B, 'sawtooth', 870, g, .15, 3200), b = song(B, 'sawtooth', 1306, g, .08, 3600), c = on_(B, 'trang', 'bandpass', 1900, 5, g, .7), d = dao(B, a.v.frequency, 11, 24), e = dao(B, b.v.frequency, 13, 31); return [[a, b, c, d, e], chinh([a, b, c])]; },
  nuoc(B, g) { const a = on_(B, 'hong', 'bandpass', 760, .6, g, 1), b = on_(B, 'trang', 'highpass', 3000, .5, g, .1), c = on_(B, 'hong', 'bandpass', 1500, 6, g, .8), d = dao(B, c.l.frequency, 3.1, 420), e = dao(B, a.k.gain, .9, .2); return [[a, b, c, d, e], chinh([a])]; },
  voi(B, g) { const a = on_(B, 'trang', 'bandpass', 2700, .7, g, .5), b = on_(B, 'hong', 'bandpass', 900, .8, g, .5), d = dao(B, a.k.gain, 9, .08); return [[a, b, d], chinh([a, b])]; },
  song_(B, g) { const a = on_(B, 'hong', 'lowpass', 620, .4, g, 1.1), b = on_(B, 'trang', 'bandpass', 2100, .6, g, .12), d = dao(B, a.k.gain, .17, .7), e = dao(B, b.k.gain, .17, .1); return [[a, b, d, e], chinh([a, b])]; },
  mua(B, g) { const a = on_(B, 'trang', 'highpass', 2100, .4, g, .34), b = on_(B, 'hong', 'bandpass', 900, .5, g, .34), d = dao(B, a.k.gain, .5, .05); return [[a, b, d], chinh([a, b])]; },
  lua(B, g) { const a = on_(B, 'nau', 'lowpass', 520, .5, g, 1.4), b = on_(B, 'trang', 'bandpass', 3000, .8, g, .1), d = dao(B, a.k.gain, 5.3, .7), e = dao(B, b.k.gain, 13, .1, 'square'); return [[a, b, d, e], chinh([a, b])]; },
  quat(B, g) { const a = on_(B, 'hong', 'bandpass', 520, .7, g, 1.1), b = song(B, 'triangle', 92, g, .28, 500), d = dao(B, a.k.gain, 13, .6); return [[a, b, d], chinh([a, b], [d])]; },
  ion(B, g) { const a = song(B, 'sine', 74, g, .6), b = song(B, 'triangle', 148, g, .14, 600), c = on_(B, 'trang', 'bandpass', 3400, 1.4, g, .16), d = dao(B, a.k.gain, 1.7, .16); return [[a, b, c, d], chinh([a, b, c])]; },
  sau(B, g) { const a = on_(B, 'nau', 'lowpass', 210, .6, g, 2), b = song(B, 'sine', 52, g, .42), d = dao(B, a.k.gain, .21, .6); return [[a, b, d], chinh([a, b])]; },
  tau(B, g) { const a = on_(B, 'nau', 'lowpass', 340, .5, g, 1.7), b = song(B, 'triangle', 88, g, .22, 600), d = dao(B, a.k.gain, 3.4, .6); return [[a, b, d], chinh([a, b], [d])]; },
  dam(B, g) { const a = on_(B, 'hong', 'bandpass', 640, .7, g, .8), b = on_(B, 'hong', 'bandpass', 1500, 1.4, g, .4), d = dao(B, a.k.gain, 2.3, .25), e = dao(B, b.k.gain, 3.7, .2); return [[a, b, d, e], chinh([a, b])]; },
  bang(B, g) { const a = on_(B, 'nau', 'bandpass', 130, .8, g, 2), b = song(B, 'square', 50, g, .12, 260), c = on_(B, 'hong', 'bandpass', 900, 1.2, g, .16), d = dao(B, a.k.gain, 9, .8, 'triangle'); return [[a, b, c, d], chinh([a, b], [d])]; }
});
/* phát thử một tiếng trên bộ máy bất kì */
am.phat = (B, ten, t, to = 1, cao = 1, vang) => { const x = am.TIENG[ten]; if (!x) return 0; const s = but(B, t, to, cao, vang ?? x[1] ?? 0); x[0](s); return s.cuoi; };
am.dung_ = (B, ten) => { const g = B.ac.createGain(); g.gain.value = 0; g.connect(B.ra); const [ds, dat] = am.LIEN[ten](B, g); for (const x of ds) x.v.start(); return { g, ds, dat }; };

/* ================= PHÁT TRÊN TRANG ================= */
const mo = () => {
  if (!on || !AC) return; try { if (!ac) { ac = new AC({ latencyHint: 'interactive' }); bo = am.boMay(ac); } if (ac.state !== 'running' && !document.hidden) ac.resume?.()?.catch?.(() => {}); } catch { ac = null; }
};
for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, mo, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend?.()?.catch?.(() => {}); else if (on) ac.resume?.()?.catch?.(() => {}); });
const san = () => on && ac && ac.state === 'running', lanCuoi = {};
am.keu = (ten, o = {}) => {
  if (!san() || !am.TIENG[ten]) return; const t = ac.currentTime + (o.tre || 0); if (t - (lanCuoi[ten] ?? -1) < (o.dan ?? .03)) return; lanCuoi[ten] = t;
  const to = kep(o.to ?? 1, 0, 1.6); if (to > .02) am.phat(bo, ten, t + .004, to, kep((o.cao || 1) * (1 + .03 * nua()), .25, 4), o.vang);
};
/* cân độ to giữa các tiếng kéo dài (đo bằng máy, có bù cho tai và loa điện thoại kém nghe tiếng trầm) */
const CAN = { gio: .42, may: .42, xemay: .38, maybay: .38, drone: .5, dien: .42, lan: .42, co: .5, rit: .75, nuoc: .55, voi: .8, song_: .32, mua: .6, lua: .36, quat: .45, ion: .34, sau: .34, tau: .4, dam: .6, bang: .42 };
const dang = new Map(); let don = 0;
am.nen = (khoa, ten, to = 1, cao = 1) => {
  if (!san() || !am.LIEN[ten]) return; const t = ac.currentTime; to = kep(isFinite(to) ? to : 0, 0, 1.4) * .5 * CAN[ten]; let v = dang.get(khoa);
  if (!v) { if (to < .003 || dang.size > 9) return; v = am.dung_(bo, ten); dang.set(khoa, v); if (!don) don = setInterval(donDep, 700); }
  v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(to, t, .06); v.g.gain.setTargetAtTime(0, t + .26, .08); v.dat(kep(cao || 1, .3, 3.5), t); v.cuoi = t;
};
const donDep = () => { for (const [k, v] of dang) if (!ac || ac.currentTime - v.cuoi > 1.2) { for (const x of v.ds) try { x.v.stop(); } catch { /* đã dừng */ } v.g.disconnect(); dang.delete(k); } if (!dang.size) { clearInterval(don); don = 0; } };
let tikCuoi = 0; am.tik = q => { const n = performance.now(); if (n - tikCuoi < 45) return; tikCuoi = n; am.keu('tik', { cao: .75 + .6 * kep(q || 0, 0, 1), to: .55, dan: 0 }); };
am.dangBat = () => on; am.trangThai = () => ({ on, ac: ac?.state, dang: dang.size });
am.bat = v => { on = v; try { localStorage.setItem(KHOA, v ? '1' : '0'); } catch { /* bỏ qua */ } if (!v) ac?.suspend?.()?.catch?.(() => {}); else { mo(); setTimeout(() => am.keu('bam'), 60); } for (const f of am.nghe) f(); };
/* nút loa: bật tắt tiếng cho cả trang, các nút tự đổi theo nhau */
am.nut = (lop = '') => {
  const b = h('button.nut.nut-am' + lop, { type: 'button', onclick: () => am.bat(!on) });
  const cap = () => { if (!b.isConnected && b.dataset.co) { am.nghe.delete(cap); return; } if (b.isConnected) b.dataset.co = 1; b.replaceChildren(VL.ic(on ? 'loa' : 'loatat')); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Đang bật tiếng, bấm để tắt' : 'Đang tắt tiếng, bấm để bật'); b.title = on ? 'Tắt tiếng' : 'Bật tiếng'; };
  am.nghe.add(cap); cap(); return b;
};
/* tiếng lách tách khi bấm các nút khác trong trang */
document.addEventListener('click', e => { const b = e.target.closest?.('button,summary,a.nut'); if (b && !b.matches('.nut-am,[data-im]')) am.keu('bam', { to: .6 }); }, true);
})();
