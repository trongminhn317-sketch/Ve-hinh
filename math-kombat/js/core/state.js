// Trạng thái trận đấu: toàn số nguyên, khai báo đủ trong các danh sách dưới đây.
// Đối tượng bị "niêm phong" nên quên khai báo một biến là báo lỗi ngay, không thể lưu thiếu.

export const F_KEYS = [
  'ch', 'x', 'y', 'vx', 'vy', 'face', 'hp', 'en',
  'st', 'sf', 'mv', 'mvv', 'mf', 'mph', 'sp', 'hit', 'hph', 'aid', 'wc', 'airUsed', 'adash', 'cdir',
  'stop', 'stun', 'kv', 'kf', 'inv', 'tinv', 'cd1', 'cd2', 'cd3', 'ch2', 'ch2t', 'burst', 'aux', 'auy',
  // combo đang phải chịu
  'cbN', 'cbAid', 'cbAid2', 'cbRaw', 'cbDealt', 'cbPrev', 'cbTot', 'cbNum', 'cbDen', 'cbBon', 'cbHits', 'jug', 'lau', 'mined', 'cbMul', 'kd', 'kmel',
  // khi chặn chiêu nhiều nhịp
  'chAid', 'chRaw', 'chDealt',
  // nút bấm
  'in', 'tL', 'tR', 'tU', 'tD', 'tL2', 'tR2', 'tD2', 'tW', 'tE', 'buf', 'bufT', 'eT',
  // dấu do đối thủ đặt lên người này
  'm32', 'm43', 'rev', 'revImm', 'tog', 'orbT', 'orb',
  // nội tại và chiêu của chính mình
  'nomul', 'sh', 'shT', 'shV', 'shAid', 'dig', 'digAid', 'chain', 'chainT', 'prime', 'linkT', 'linkS',
  'splitT', 'flick', 'flickN', 'flkAid', 'blk', 'blkAid', 'sqm', 'hov',
  'pT0', 'pD0', 'pT1', 'pD1', 'pT2', 'pD2', 'pT3', 'pD3',
  // thống kê để cân bằng và hiện bảng kết quả
  'dW', 'dE', 'dD', 'dJ', 'd1', 'd2', 'd3', 'dU', 'dT', 'dX', 'best', 'hits', 'nU',
];

export const O_KEYS = ['k', 'ow', 'v', 'x', 'y', 'vx', 'vy', 't', 'a', 'b', 'c', 'd', 'aid', 'aid2', 'e'];
export const NO = 28;

export const G_KEYS = [
  'f', 'ph', 'pt', 'time', 'round', 'w0', 'w1', 'swap', 'rng', 'fz', 'fzBy', 'aidSeq', 'winner', 'lastWin',
  'stage', 'live', 'evT', 'evK', 'evA', 'evB', 'evC', 'evN', 'wl', 'wr', 'wlT', 'draws',
  // cờ chế độ tập luyện
  'train', 'infEn', 'noCd', 'regen', 'noTime', 'maxW',
];

function mk(keys) { const o = {}; for (const k of keys) o[k] = 0; return Object.seal(o); }

export function newState() {
  const g = {};
  for (const k of G_KEYS) g[k] = 0;
  g.p = [mk(F_KEYS), mk(F_KEYS)];
  g.o = []; for (let i = 0; i < NO; i++) g.o.push(mk(O_KEYS));
  g.ev = [];        // sự kiện của khung hiện tại, KHÔNG thuộc trạng thái
  g.mute = 0;       // 1: không ghi sự kiện (máy tính thử trước)
  return Object.seal(g);
}

// Hàm chép nhanh: tự sinh mã khi trình duyệt cho phép, nếu không thì lặp thường
let cpF, cpG, cpO;
try {
  cpF = new Function('d', 's', F_KEYS.map((k) => `d.${k}=s.${k};`).join(''));
  cpG = new Function('d', 's', G_KEYS.map((k) => `d.${k}=s.${k};`).join(''));
  cpO = new Function('d', 's', O_KEYS.map((k) => `d.${k}=s.${k};`).join(''));
} catch (e) {
  cpF = (d, s) => { for (const k of F_KEYS) d[k] = s[k]; };
  cpG = (d, s) => { for (const k of G_KEYS) d[k] = s[k]; };
  cpO = (d, s) => { for (const k of O_KEYS) d[k] = s[k]; };
}
export const copyFighter = cpF;

export function copyState(d, s) {
  cpG(d, s); cpF(d.p[0], s.p[0]); cpF(d.p[1], s.p[1]);
  const a = d.o, b = s.o;
  for (let i = 0; i < NO; i++) {
    if (b[i].k !== 0) cpO(a[i], b[i]);
    else if (a[i].k !== 0) clearObj(a[i]);
  }
  return d;
}

export function clearObj(o) {
  o.k = 0; o.ow = 0; o.v = 0; o.x = 0; o.y = 0; o.vx = 0; o.vy = 0; o.t = 0;
  o.a = 0; o.b = 0; o.c = 0; o.d = 0; o.aid = 0; o.aid2 = 0; o.e = 0;
}

export const STATE_LEN = G_KEYS.length + 2 * F_KEYS.length + NO * O_KEYS.length;

export function packState(g, out) {
  const a = out || new Int32Array(STATE_LEN); let i = 0;
  for (const k of G_KEYS) a[i++] = g[k];
  for (let j = 0; j < 2; j++) { const p = g.p[j]; for (const k of F_KEYS) a[i++] = p[k]; }
  for (let j = 0; j < NO; j++) { const o = g.o[j]; for (const k of O_KEYS) a[i++] = o[k]; }
  return a;
}
export function unpackState(g, a) {
  let i = 0;
  for (const k of G_KEYS) g[k] = a[i++];
  for (let j = 0; j < 2; j++) { const p = g.p[j]; for (const k of F_KEYS) p[k] = a[i++]; }
  for (let j = 0; j < NO; j++) { const o = g.o[j]; for (const k of O_KEYS) o[k] = a[i++]; }
  return g;
}

// Mã tóm tắt trạng thái, dùng để hai máy so xem có lệch nhau không
export function hashState(g) {
  let h = 0x811c9dc5 | 0;
  const m = (v) => { h = Math.imul(h ^ (v | 0), 0x01000193); h ^= h >>> 15; };
  for (const k of G_KEYS) m(g[k]);
  for (let j = 0; j < 2; j++) { const p = g.p[j]; for (const k of F_KEYS) m(p[k]); }
  for (let j = 0; j < NO; j++) { const o = g.o[j]; if (o.k !== 0) { m(j); for (const k of O_KEYS) m(o[k]); } }
  return h | 0;
}

// Kiểm tra mọi ô nhớ đều là số nguyên 32 bit (dùng khi thử nghiệm)
export function assertInts(g) {
  const bad = [];
  const c = (n, v) => { if ((v | 0) !== v) bad.push(n + '=' + v); };
  for (const k of G_KEYS) c('g.' + k, g[k]);
  for (let j = 0; j < 2; j++) for (const k of F_KEYS) c('p' + j + '.' + k, g.p[j][k]);
  for (let j = 0; j < NO; j++) for (const k of O_KEYS) c('o' + j + '.' + k, g.o[j][k]);
  if (bad.length) throw new Error('Không phải số nguyên: ' + bad.join(', '));
}
