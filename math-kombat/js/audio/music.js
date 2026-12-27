// Nhạc nền tự soạn, phát bằng nhạc cụ tính ra từ công thức. Mỗi sàn đấu giấu một ý toán trong nhịp hoặc hòa âm.
const EQ = Array.from({ length: 12 }, (_, i) => Math.pow(2, i / 12));
// Cung Pythagoras: mọi bậc dựng từ quãng năm 3:2
const PYT = [1, 256 / 243, 9 / 8, 32 / 27, 81 / 64, 4 / 3, 729 / 512, 3 / 2, 128 / 81, 27 / 16, 16 / 9, 243 / 128];
const NAT = { minor: [0, 2, 3, 5, 7, 8, 10], major: [0, 2, 4, 5, 7, 9, 11], phryg: [0, 1, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11] };

// Giai điệu ghi bằng bậc âm: số là bậc (0 là âm chủ), '-' ngân tiếp, '.' nghỉ, dấu ' là nâng nửa cung. Mỗi ký hiệu một ô nhịp nhỏ.
const T = {
  menu: {
    bpm: 92, step: 4, len: 16, root: 146.83, scale: NAT.major, title: 'Trang vở', bars: 8, chords: [0, 5, 3, 4, 0, 2, 3, 4],
    lead: ['flute', 0.13, ['7 - - . 6 . 4 - - - . . 2 . 4 .', '5 - - - 4 . 2 - - - . . . . . .', '3 - . 4 5 - - . 7 - 5 - 4 - - .', '4 - - - - - . . 2 . 4 . 5 . 6 .', '7 - - . 9 . 8 7 - - . . 4 . 5 .', '6 - - . 4 - - - . . . . 2 . 4 .', '5 - 4 - 3 - 4 - 5 - 7 - 8 - 6 -', '7 - - - - - - - . . . . . . . .']],
    arp: ['lyre', 0.2, [0, 2, 4, 7, 4, 2, 4, 2], 2], pad: 0.07, bass: 'x.....x.x.......', kick: 'x.........x.....', hat: '..x...x...x...x.', snare: '....w.......w..w',
  },
  // Croton: điệu 7/8 (3 + 2 + 2) của vũ khúc Hy Lạp, lên dây theo tỉ số 3:2
  stage0: {
    bpm: 128, step: 4, len: 14, root: 164.81, tune: PYT, scale: NAT.phryg, title: 'Sợi dây 3:2', bars: 8, chords: [0, 0, 5, 1, 0, 3, 1, 0],
    lead: ['reed', 0.085, ['7 - . 8 . . 7 - 6 . 4 - - .', '4 . 5 - 4 . 3 - 4 . 5 - 4 .', '5 - . 6 5 . 4 - 5 . 7 - - .', '8 - 7 - 6 . 5 - 4 . 3 - 1 .', '7 - . 8 9 . 8 - 7 . 8 - 7 .', '5 - . 6 5 . 3 - 5 . 4 - 3 .', '1 - 2 - 3 . 2 - 3 . 1 - 2 .', '0 - - - - . 4 - 0 . . . . .']],
    arp: ['lyre', 0.3, [0, 4, 7, 4, 9, 7, 4], 2], pad: 0.05, bass: 'x.....x...x...', kick: 'x.........x...', hat: '..x.x...x...xx', snare: '......t...t.t.', drum: 'dum',
  },
  // Königsberg: vòng hòa âm bảy hợp âm rồi về chỗ cũ, như đi hết bảy cây cầu
  stage1: {
    bpm: 84, step: 6, len: 12, root: 146.83, scale: NAT.minor, title: 'Bảy hợp âm, bảy cây cầu', bars: 8, chords: [0, 3, 6, 2, 5, 1, 4, 0], fix: { 4: 11 },
    lead: ['str', 0.17, ['7 - - 8 - 9 - - 8 7 - 6', '7 - - 5 - - 3 - 4 5 - 7', '8 - - 6 - 8 - - 10 9 - 8', '9 - - 8 - 7 - - 6 - - -', '7 - - 5 - 7 - - 9 8 - 7', '8 - - 7 - 5 - - 3 - 1 -', '4 - - 6\' - 8 - - 7 6\' - 4', '7 - - - - - . . . 4 5 6']],
    arp: ['harp', 0.2, [0, 2, 4, 7, 4, 2], 1], pad: 0.045, bass: 'x.....x.....', kick: 'x.....x.....', hat: '..x..x..x..x', snare: '......s..t.t',
  },
  // Göttingen: trọng âm rơi đúng các ô 1, 3, 6, 10, 15 trong 16 ô, đó là các số tam giác
  stage2: {
    bpm: 122, step: 4, len: 16, root: 110, scale: NAT.minor, title: 'Nhịp tam giác 1 3 6 10 15', bars: 8, chords: [0, 5, 2, 6, 0, 5, 3, 4], fix: { 4: 11 },
    lead: ['bell', 0.24, ['14 . 11 . . 9 . . . 11 . . . . 7 .', '12 . 11 . . 9 . . . 7 . . . . 9 .', '11 . 9 . . 13 . . . 11 . . . . 9 .', '10 . 13 . . 12 . . . 10 . . . . 8 .', '14 . 16 . . 14 . . . 11 . . . . 14 .', '12 . 14 . . 16 . . . 14 . . . . 12 .', '10 . 12 . . 14 . . . 12 . . . . 10 .', '11 . 13\' . . 15 . . . 13\' . . . . 11 .']],
    arp: ['harp', 0.11, [0, 4, 7, 9, 7, 4, 2, 4], 1], pad: 0.06, padO: 7, bass: 'x..x..x.x..x..x.', kick: 'x...x...x...x...', hat: '..x...x...x...x.', snare: 'k.k..k...s....k.',
  },
  // Paris: tiếng trống dồn theo 2 + 1 + 1/2 + 1/4 + … nhịp, tổng vừa đúng 4 nhịp
  stage3: {
    bpm: 126, step: 4, len: 16, root: 196, scale: NAT.harm, title: 'Chuỗi hội tụ 2 + 1 + 1/2 + …', bars: 8, chords: [0, 4, 0, 3, 0, 4, 5, 4],
    lead: ['reed', 0.095, ['4 - - 4 7 - - 6 7 - 8 - 9 - - .', '8 - - 7 6 - - 4 6 - - - - . 4 .', '9 - - 8 7 - - 4 7 - 9 - 11 - - .', '10 - 9 - 8 - 7 - 5 - - - - . . .', '4 - - 4 7 - - 6 7 - 8 - 9 - - .', '8 - 11 - 10 - 8 - 6 - - - - . 6 .', '7 - 5 - 9 - 7 - 12 - - 11 9 - 7 -', '8 - - - 6 - - - 4 - - - . . . .']],
    arp: ['str', 0.09, [0, 4, 2, 4, 0, 4, 2, 4], 2], pad: 0.05, bass: 'x...x...x...x.x.', kick: 'x.......x.......', hat: '....x.......x...', snare: '', roll: 1,
  },
  // Berlin: năm câu nhạc xoay vòng qua bốn bè, nên lúc nào cũng có hai câu phải chung một bè
  stage4: {
    bpm: 112, step: 4, len: 16, root: 130.81, scale: NAT.harm, title: 'Năm câu, bốn bè', bars: 20, chords: [0, 3, 4, 0], canon: ['organ', 0.075, [
      ['0 - 4 - 5 - 4 - 3 - 2 - 1 - 2 -', '3 - 5 - 7 - 5 - 3 - 4 - 5 - 3 -', '4 - 6 - 8 - 6 - 4 - 3 - 2 - 1 -', '2 - 1 - 0 - - - 0 - - - . . . .'],
      ['7 - - - 9 - - - 11 - - 10 9 - 8 -', '7 - - - 10 - - - 12 - - 11 10 - - -', '8 - - - 11 - - - 13 - 12 - 11 - 10 -', '9 - 8 - 7 - - - 7 - - - . . . .'],
      ['4 . 4 4 4 . 4 . 2 . 2 2 4 . 2 .', '5 . 5 5 5 . 5 . 3 . 3 3 5 . 3 .', '4 . 4 4 4 . 4 . 6 . 6 6 4 . 6 .', '7 . 4 . 2 . 4 . 0 . . . . . . .'],
      ['14 13 14 11 9 11 14 11 9 11 9 7 4 7 9 7', '10 9 10 12 10 7 5 7 10 7 5 3 5 7 10 12', '11 10 11 13 11 8 6 8 11 8 6 4 6 8 11 13', '14 - 11 - 9 - 11 - 7 - - - . . . .'],
      ['7 . . 6 7 . . . 4 . . . 2 . . .', '3 . . 4 5 . . . 7 . . . 5 . . .', '6 . . 7 8 . . . 6 . . . 4 . . .', '7 . . . 4 . . . 0 . . . . . . .']]],
    arp: ['harp', 0.08, [0, 2, 4, 2, 7, 4, 2, 4], 2], pad: 0.03, bass: 'x.....x.x.....x.', kick: 'x...x...x...x...', hat: '..x...x...x...x.', snare: '....s.......s...',
  },
};
for (const k in T) { const t = T[k]; const P = (s) => s.trim().split(/\s+/); if (t.lead) t.lead[2] = t.lead[2].map(P); if (t.canon) t.canon[2] = t.canon[2].map((q) => q.map(P)); }
export const TRACKS = T;

export class Music {
  constructor(S) { this.s = S; this.k = ''; this.on = 0; this.hot = 0; this.next = 0; this.i = 0; this.gate = null; }
  freq(t, deg, sharp = 0) { const n = t.scale.length, o = Math.floor(deg / n), d = ((deg % n) + n) % n, s = t.scale[d] + sharp, q = t.tune || EQ; return t.root * q[((s % 12) + 12) % 12] * Math.pow(2, o + Math.floor(s / 12)); }
  play(k) {
    if (k === this.k && this.on) return; this.k = k; const S = this.s, c = S.c; if (this.gate) { const g = this.gate; g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(0.0001, c.currentTime, 0.18); setTimeout(() => g.disconnect(), 1600); } this.gate = null; if (!k || !T[k]) { this.on = 0; clearInterval(this.tm); this.tm = 0; return; }
    this.gate = c.createGain(); this.gate.gain.value = 1; this.gate.connect(S.mus); this.t = T[k]; this.i = 0; this.on = 1; this.next = c.currentTime + 0.25; if (!this.tm) this.tm = setInterval(() => this.pump(), 40);
  }
  stop() { this.play(''); }
  // 0 bình thường, 1 dồn dập (hiệp cuối, máu thấp)
  heat(v) { this.hot = v; }
  pump() { if (!this.on) return; const c = this.s.c; if (c.state !== 'running') { this.next = Math.max(this.next, c.currentTime + 0.1); return; } if (this.next < c.currentTime - 0.3) this.next = c.currentTime + 0.05; const t = this.t; while (this.next < c.currentTime + 0.22) { const d = 60 / (t.bpm * (1 + 0.06 * this.hot)) / t.step; this.step(t, this.i, this.next, d); this.next += d; this.i++; } }
  tok(b, j) { const s = b[j]; if (s === undefined || s === '.' || s === '-') return null; let n = 1; while (b[j + n] === '-') n++; const up = s.endsWith("'"); return [parseInt(s, 10), up ? 1 : 0, n]; }
  step(t, i, at, d) {
    const S = this.s, L = t.len, bar = Math.floor(i / L), j = i % L, B = bar % t.bars, cyc = Math.floor(bar / t.bars), o = { bus: this.gate, t: at }, ch = t.chords[B % t.chords.length], hot = this.hot; if (S.live > 90) return;
    const fx = (deg) => (t.fix && t.fix[ch] && ((deg % 7) + 7) % 7 === 6 ? 1 : 0); // hợp âm át dùng âm dẫn nâng nửa cung
    if (t.lead && !(cyc % 4 === 3 && B < 4)) { const q = this.tok(t.lead[2][B], j); if (q) { const f = this.freq(t, q[0], q[1]); S.note(t.lead[0], f, { ...o, g: t.lead[1] * 1.5, d: q[2] * d * 0.94, rev: 0.32, pan: 0.12, a: t.lead[0] === 'reed' || t.lead[0] === 'flute' ? 0.018 : 0, r: 0.12 }); if (cyc % 2 === 1 && (t.lead[0] === 'reed' || t.lead[0] === 'str')) S.note(t.lead[0], this.freq(t, q[0] - 2, 0), { ...o, g: t.lead[1] * 0.7, d: q[2] * d * 0.9, rev: 0.32, pan: -0.25, a: 0.02 }); } }
    if (t.canon) { const Q = t.canon[2]; for (let v = 0; v < 4; v++) { const ph = Math.floor(bar / 4) - v; if (ph < 0) continue; const q = this.tok(Q[((ph % 5) + 5) % 5][bar % 4], j); if (q) S.note(v === 3 ? 'reed' : v === 2 ? 'harp' : 'organ', this.freq(t, q[0], q[1]), { ...o, g: t.canon[1] * [1.5, 1.35, 3, 0.9][v], d: q[2] * d * 0.92, rev: 0.3, pan: [-0.35, 0.35, 0.1, -0.1][v], a: 0.008, r: 0.08 }); } }
    if (t.arp) { const [inst, g, pat, ev] = t.arp; if (j % ev === 0) { const n = pat[Math.floor(j / ev) % pat.length], deg = ch + n; S.note(inst, this.freq(t, deg, fx(deg)), { ...o, g: g * (j === 0 ? 1.15 : 0.82), rev: 0.22, pan: (Math.floor(j / ev) & 1 ? 1 : -1) * 0.22, d: inst === 'str' ? d * 1.4 : 0 }); } }
    if (t.pad && j === 0) for (const n of [0, 2, 4]) { const deg = ch + n + (t.padO || 0); S.note('pad', this.freq(t, deg, fx(deg)), { ...o, g: t.pad * 1.5, d: L * d * 0.96, r: 0.4, rev: 0.3, pan: (n - 2) * 0.2 }); }
    if (t.bass && t.bass[j] === 'x') { const alt = j > 0 && t.bass.slice(0, j).includes('x') && j >= L / 2 ? 4 : 0, deg = ch + (alt && j % 4 === 2 ? 2 : alt); S.note('bass', this.freq(t, deg, fx(deg)) / 2, { ...o, g: 0.42, d: d * 3.2 }); }
    if (t.kick && t.kick[j] === 'x') S.drum(t.drum || 'kick', { ...o, g: 0.44 });
    const s = t.snare && t.snare[j]; if (s === 's') S.drum('snare', { ...o, g: 0.24, rev: 0.15 }); else if (s === 't') S.drum('tek', { ...o, g: 0.26, pan: 0.2 }); else if (s === 'w') S.drum('wood', { ...o, g: 0.12, pan: 0.2 }); else if (s === 'k') S.drum('tek', { ...o, g: 0.16, rate: 1.4, pan: -0.2 });
    if (t.hat && t.hat[j] === 'x') S.drum('hat', { ...o, g: 0.13, pan: -0.15 }); if (hot && j % 2 === 0) S.drum('shake', { ...o, g: 0.16 + (j % 4 === 0 ? 0.08 : 0), pan: 0.3 }); if (hot && j % 8 === 4) S.drum('snare', { ...o, g: 0.16 });
    if (t.roll) this.roll(t, bar % 4, j, o, L);
    if (B === 0 && j === 0 && cyc > 0) S.drum('crash', { ...o, g: 0.13, rev: 0.2 });
  }
  // trống của Paris: khoảng cách giữa hai tiếng giảm nửa sau mỗi chặng 2, 1, 1/2, 1/4… nhịp
  roll(t, b, j, o, L) { const x = b + j / L; let from = 0, len = 2, gap = 8; while (x >= from + len - 1e-9 && len > 0.05) { from += len; len /= 2; gap = Math.max(1, gap / 2); } if (j % gap === 0) this.s.drum('snare', { ...o, g: 0.12 + 0.16 * Math.min(1, x / 4), rate: 1.1, pan: 0.1 }); if (gap === 1 && len < 0.2) this.s.drum('snare', { ...o, t: o.t + (60 / t.bpm / t.step) / 2, g: 0.2, rate: 1.1 }); }
}
