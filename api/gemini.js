// api/gemini.js — máy chủ nhỏ (Vercel) giữ khoá Gemini để trang "Vẽ hình từ đề bài" có sẵn AI,
// người dùng không phải dán khoá. Giống cách olyGeo làm: khoá nằm trên máy chủ, trình duyệt không thấy khoá.
//
//   GET  /api/gemini               → trạng thái: có dùng được không, danh sách mô hình, số lượt còn lại hôm nay
//   POST /api/gemini?model=<id>    → chuyển yêu cầu sang Gemini (streamGenerateContent, dạng SSE) và trả về nguyên luồng
//   OPTIONS                        → trả lời trình duyệt hỏi trước (CORS) khi trang mở từ GitHub Pages
//
// Biến môi trường (đặt trong Vercel → Settings → Environment Variables):
//   GEMINI_API_KEY   bắt buộc: khoá lấy ở aistudio.google.com/apikey (nên dùng khoá của dự án KHÔNG bật thanh toán)
//   LIMIT_PER_IP     số lượt mỗi máy (địa chỉ IP) mỗi ngày, mặc định 40
//   LIMIT_PER_DAY    tổng số lượt của mọi người mỗi ngày, mặc định 1000
//   ALLOWED_ORIGINS  các trang khác được gọi máy chủ này, cách nhau bằng dấu phẩy
//                    (mặc định https://trongminhn317-sketch.github.io; trang trên chính máy chủ này luôn được gọi)
//   GEMINI_MODELS    tuỳ chọn: chỉ cho dùng đúng các mô hình này (cách nhau bằng dấu phẩy), mô hình đầu là mặc định
//   UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN (hoặc KV_REST_API_URL, KV_REST_API_TOKEN)
//                    tuỳ chọn: nơi đếm lượt dùng cho chính xác. Không có thì đếm trong bộ nhớ của máy chủ (gần đúng).
// Một ngày tính theo giờ Việt Nam (UTC+7).

import { createHash } from 'node:crypto';

export const config = { maxDuration: 300 };

const API = (process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/$/, '');
const num = (v, d) => (Number.isFinite(+v) && +v > 0 ? Math.floor(+v) : d);
const PER_IP = num(process.env.LIMIT_PER_IP, 40);
const PER_DAY = num(process.env.LIMIT_PER_DAY, 1000);
const ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://trongminhn317-sketch.github.io')
  .split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean);
const FIXED = (process.env.GEMINI_MODELS || '').split(',').map(s => s.trim()).filter(Boolean);
const R_URL = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').replace(/\/$/, '');
const R_TOK = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

// Chỉ cho dùng các bản Gemini nhanh có gói miễn phí (Flash, Flash-Lite, Hydrogen): khoá có lỡ bật thanh toán
// thì người lạ cũng không gọi được mô hình đắt tiền.
const OK_ID = /^gemini-[a-z0-9.-]*(flash|hydrogen)[a-z0-9.-]*$/;
const BAD_ID = /(pro|neon|carbon|argon|image|tts|live|audio|embedding|native|computer|robotics|banana|transcribe|omni|customtools)/;
const allowedId = id => (FIXED.length ? FIXED.includes(id) : OK_ID.test(id) && !BAD_ID.test(id));
// xếp mô hình như trang: số phiên bản cao trước, bản chính (flash, hydrogen) trước bản lite, bản thử (preview) sau
const ver = id => { const m = /gemini-(\d+(?:\.\d+)?)/.exec(id); return m ? +m[1] : 0; };
const rank = id => ver(id) * 10 + (/-(flash|hydrogen)$/.test(id) ? 3 : /lite/.test(id) ? 0 : 1) - (/preview|exp/.test(id) ? 5 : 0) + (/latest/.test(id) ? -50 : 0);

const key = () => process.env.GEMINI_API_KEY || '';
const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);

// ---------------- Đếm lượt ----------------
const mem = new Map(); // dự phòng khi chưa có Redis: đếm trong bộ nhớ (mất khi máy chủ khởi động lại)
async function redis(cmds) {
  const r = await fetch(R_URL + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + R_TOK, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  return r.json();
}
// cộng by (âm để trả lại lượt) vào các khoá, trả về số đếm mới của từng khoá
async function bump(keys, by) {
  if (R_URL && R_TOK) {
    try {
      const out = await redis(keys.flatMap(k => [['INCRBY', k, String(by)], ['EXPIRE', k, '172800']]));
      return keys.map((_, i) => Number(out[i * 2] && out[i * 2].result) || 0);
    } catch (e) { /* Redis trục trặc: đếm trong bộ nhớ */ }
  }
  const d = today();
  for (const k of [...mem.keys()]) if (!k.includes(d)) mem.delete(k);
  return keys.map(k => { const v = Math.max(0, (mem.get(k) || 0) + by); mem.set(k, v); return v; });
}
async function peek(keys) {
  if (R_URL && R_TOK) {
    try {
      const out = await redis(keys.map(k => ['GET', k]));
      return keys.map((_, i) => Number(out[i] && out[i].result) || 0);
    } catch (e) { /* đếm trong bộ nhớ */ }
  }
  return keys.map(k => mem.get(k) || 0);
}
function clientIp(req) {
  const h = req.headers || {};
  const raw = String(h['x-vercel-forwarded-for'] || h['x-forwarded-for'] || h['x-real-ip'] || (req.socket && req.socket.remoteAddress) || '');
  return raw.split(',')[0].trim() || 'unknown';
}
// không lưu IP thật: chỉ lưu mã băm của IP kèm ngày
const ipKey = ip => 'vehinh:ip:' + today() + ':' + createHash('sha256').update(today() + '|' + ip).digest('hex').slice(0, 24);
const dayKey = () => 'vehinh:all:' + today();

// ---------------- Trả lời ----------------
function cors(req, res) {
  const origin = String((req.headers && req.headers.origin) || '').replace(/\/$/, '');
  const host = String((req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || '');
  const same = origin === 'https://' + host || origin === 'http://' + host;
  const local = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const ok = !origin || same || local || ORIGINS.includes(origin);
  if (origin && ok) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Expose-Headers', 'X-Left, X-Model');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
  return { ok, origin };
}
function send(res, status, obj) {
  if (res.headersSent) { try { res.end(); } catch (e) { /* đã đóng */ } return; }
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}
const errBody = (code, message) => ({ error: { code, message, status: code } });

// ---------------- Danh sách mô hình (lưu tạm 1 giờ) ----------------
let models = null, modelsAt = 0;
async function listModels() {
  if (models && Date.now() - modelsAt < 3600e3) return models;
  if (FIXED.length) { models = FIXED.map(id => ({ id, label: id })); modelsAt = Date.now(); return models; }
  const r = await fetch(`${API}/models?pageSize=200`, { headers: { 'x-goog-api-key': key() } });
  if (!r.ok) {
    const t = await r.text().catch(() => '');
    const e = new Error('models ' + r.status); e.status = r.status; e.body = t; throw e;
  }
  const j = await r.json();
  models = (j.models || [])
    .filter(m => /^models\/gemini-/.test(m.name || '') && (m.supportedGenerationMethods || []).includes('generateContent'))
    .map(m => ({ id: m.name.replace(/^models\//, ''), label: m.displayName || m.name.replace(/^models\//, '') }))
    .filter(m => allowedId(m.id))
    .sort((a, b) => rank(b.id) - rank(a.id));
  if (!models.length) models = [{ id: 'gemini-flash-latest', label: 'Gemini Flash Latest' }];
  modelsAt = Date.now();
  return models;
}

// ---------------- Kiểm tra yêu cầu ----------------
class Bad extends Error {}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function cleanBody(body) {
  if (!body || typeof body !== 'object') throw new Bad('Yêu cầu không đúng dạng.');
  const contents = body.contents;
  if (!Array.isArray(contents) || !contents.length || contents.length > 6) throw new Bad('Yêu cầu không đúng dạng (contents).');
  let chars = 0, imgs = 0, bytes = 0;
  const out = contents.map(c => {
    const parts = (c && Array.isArray(c.parts) ? c.parts : []).map(p => {
      if (p && typeof p.text === 'string') { chars += p.text.length; return { text: p.text }; }
      const d = p && (p.inline_data || p.inlineData);
      if (d && typeof d.data === 'string') {
        const mt = String(d.mime_type || d.mimeType || '');
        if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(mt)) throw new Bad('Chỉ nhận ảnh JPG, PNG hoặc WebP.');
        imgs++; bytes += d.data.length;
        return { inline_data: { mime_type: mt, data: d.data } };
      }
      throw new Bad('Yêu cầu có phần không nhận được.');
    });
    if (!parts.length) throw new Bad('Yêu cầu trống.');
    return { role: c.role === 'model' ? 'model' : 'user', parts };
  });
  if (chars > 300000) throw new Bad('Đề và yêu cầu quá dài.');
  if (imgs > 2) throw new Bad('Mỗi lần chỉ gửi được tối đa 2 ảnh.');
  if (bytes > 4.2e6) throw new Bad('Ảnh quá lớn. Hãy chụp lại hoặc cắt bớt ảnh.');
  const g = (body.generationConfig && typeof body.generationConfig === 'object') ? body.generationConfig : {}, cfg = {};
  if (Number.isFinite(g.temperature)) cfg.temperature = clamp(g.temperature, 0, 1);
  if (Number.isFinite(g.maxOutputTokens)) cfg.maxOutputTokens = clamp(Math.floor(g.maxOutputTokens), 1, 65536);
  const t = g.thinkingConfig;
  if (t && typeof t === 'object') {
    if (['minimal', 'low', 'medium', 'high'].includes(t.thinkingLevel)) cfg.thinkingConfig = { thinkingLevel: t.thinkingLevel };
    else if (Number.isInteger(t.thinkingBudget)) cfg.thinkingConfig = { thinkingBudget: clamp(t.thinkingBudget, -1, 16384) };
  }
  return { contents: out, generationConfig: cfg };
}
async function readBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  if (Buffer.isBuffer(req.body)) return JSON.parse(req.body.toString('utf8'));
  const chunks = [];
  let n = 0;
  for await (const ch of req) { n += ch.length; if (n > 6e6) throw new Bad('Yêu cầu quá lớn.'); chunks.push(ch); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || 'null');
}

// ---------------- Xử lý ----------------
export default async function handler(req, res) {
  const c = cors(req, res);
  if (req.method === 'OPTIONS') { res.statusCode = c.ok ? 204 : 403; return res.end(); }
  if (!c.ok) return send(res, 403, errBody('origin', 'Trang này không được dùng máy chủ AI này.'));
  const ip = clientIp(req), keys = [ipKey(ip), dayKey()];

  if (req.method === 'GET') {
    if (!key()) return send(res, 200, { ok: false, reason: 'no_key' });
    const [mine, all] = await peek(keys);
    let list = [];
    try { list = await listModels(); } catch (e) {
      return send(res, 200, { ok: false, reason: e.status === 400 || e.status === 401 || e.status === 403 ? 'bad_key' : 'google_error' });
    }
    return send(res, 200, {
      ok: true, models: list, model: list[0] && list[0].id,
      perIp: PER_IP, left: Math.max(0, Math.min(PER_IP - mine, PER_DAY - all)), store: R_URL && R_TOK ? 'redis' : 'memory',
    });
  }
  if (req.method !== 'POST') return send(res, 405, errBody('method', 'Chỉ nhận GET hoặc POST.'));
  if (!key()) return send(res, 503, errBody('server_off', 'Máy chủ chưa có khoá Gemini (biến GEMINI_API_KEY).'));

  let body;
  try { body = cleanBody(await readBody(req)); } catch (e) {
    return send(res, 400, errBody('bad_request', e instanceof Bad ? e.message : 'Yêu cầu không đúng dạng JSON.'));
  }
  // mô hình: chỉ các bản được phép; không có trong danh sách thì dùng bản mặc định
  let model = String((req.query && req.query.model) || new URL(req.url || '/', 'http://x').searchParams.get('model') || '');
  if (!allowedId(model)) {
    try { model = (await listModels())[0].id; } catch (e) { model = FIXED[0] || 'gemini-flash-latest'; }
  }

  // đếm lượt trước khi gọi; quá hạn mức thì trả lại lượt vừa cộng và báo hết lượt
  const [mine, all] = await bump(keys, 1);
  if (mine > PER_IP || all > PER_DAY) {
    await bump(keys, -1);
    const msg = mine > PER_IP
      ? `Hôm nay máy này đã dùng hết ${PER_IP} lượt AI có sẵn của trang (daily limit). Sáng mai sẽ có lượt mới; muốn dùng tiếp ngay thì dán khoá Gemini riêng (miễn phí) trong “Cài đặt Gemini”.`
      : 'Hôm nay AI có sẵn của trang đã hết lượt chung cho mọi người (daily limit). Sáng mai sẽ có lượt mới; muốn dùng tiếp ngay thì dán khoá Gemini riêng (miễn phí) trong “Cài đặt Gemini”.';
    res.setHeader('X-Left', '0');
    return send(res, 429, errBody('server_quota', msg));
  }
  const left = Math.max(0, Math.min(PER_IP - mine, PER_DAY - all));
  let refunded = false;
  const refund = async () => { if (!refunded) { refunded = true; await bump(keys, -1); } };

  const ac = new AbortController();
  res.on('close', () => { if (!res.writableEnded) ac.abort(); }); // người dùng bấm Dừng hoặc đóng trang
  let up;
  try {
    up = await fetch(`${API}/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key() },
      body: JSON.stringify(body),
      signal: ac.signal,
    });
  } catch (e) {
    await refund();
    return send(res, 502, errBody('upstream_error', 'Máy chủ không kết nối được tới Google. Thử lại sau ít phút.'));
  }
  if (!up.ok) {
    await refund(); // Google báo lỗi (quá tải, hết lượt phút này…): không tính lượt
    const text = await up.text().catch(() => '');
    let j = null;
    try { j = JSON.parse(text); } catch (e) { /* không phải JSON */ }
    const m = String((j && j.error && j.error.message) || '');
    if (up.status === 401 || up.status === 403 || (up.status === 400 && /api.?key/i.test(m))) {
      return send(res, 502, errBody('server_key', 'Khoá Gemini của máy chủ không dùng được (sai, bị xoá hoặc chưa bật Gemini API). Báo người quản lý trang, hoặc dán khoá Gemini riêng trong “Cài đặt Gemini”.'));
    }
    res.statusCode = up.status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('X-Model', model);
    return res.end(j ? JSON.stringify(j) : JSON.stringify(errBody('upstream_error', m || 'Gemini báo lỗi ' + up.status)));
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('X-Accel-Buffering', 'no');
  res.setHeader('X-Left', String(left));
  res.setHeader('X-Model', model);
  if (typeof res.flushHeaders === 'function') res.flushHeaders();
  const rd = up.body.getReader();
  try {
    for (;;) {
      const { value, done } = await rd.read();
      if (done) break;
      if (ac.signal.aborted) break;
      if (!res.write(Buffer.from(value))) await new Promise(ok => { res.once('drain', ok); res.once('close', ok); });
    }
  } catch (e) { /* người dùng ngắt giữa chừng hoặc Google ngắt */ }
  res.end();
}
