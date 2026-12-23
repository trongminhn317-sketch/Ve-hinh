// Google Gemini giả để kiểm thử: trả lời SSE theo kịch bản trong đề
import http from 'node:http';
const PORT = +process.env.PORT || 7801;
export const log = [];
const NORMAL = `@DE_BAI
Cho tam giác ABC nhọn, đường cao AH. Gọi M là trung điểm BC. Chứng minh MB = MC.
@PHAN_TICH
A, B, C tự do. H là chân đường cao từ A, M là trung điểm BC.
@KE_HOACH
1. Lấy A, B, C tự do, nối ba cạnh.
2. Dựng H, M.
@LENH
A = (1, 4)
B = (-3, 0)
C = (4, 0)
s1 = Segment(A, B) ## main
s2 = Segment(B, C) ## main
s3 = Segment(C, A) ## main
H = ClosestPoint(Line(B, C), A)
s4 = Segment(A, H)
g1 = Angle(A, H, C)
M = Midpoint(B, C)
@KIEM_TRA
GT: ArePerpendicular(Line(A, H), Line(B, C)) | AH là đường cao
GT: M = Midpoint(B, C) | M là trung điểm BC
KL: Distance(M, B) = Distance(M, C) | MB = MC
@HET`;
const HINH = `@DE_BAI
Cho tam giác ABC, D thuộc đường thẳng BC sao cho DB = 2DC. TEST_HINH
@PHAN_TICH
Đề không nói D nằm trong hay ngoài đoạn BC nên có hai hình.
@HINH Trường hợp D nằm trong đoạn BC
@KE_HOACH
1. Lấy A, B, C tự do.
2. D chia trong BC theo tỉ số 2 : 1.
@LENH
A = (0, 4)
B = (-3, 0)
C = (3, 0)
s1 = Segment(A, B) ## main
s2 = Segment(B, C) ## main
s3 = Segment(C, A) ## main
D = Dilate(C, 2/3, B)
s4 = Segment(A, D)
@KIEM_TRA
GT: Distance(D, B) = 2 * Distance(D, C) | DB = 2DC
@HINH Trường hợp D nằm ngoài đoạn BC
@KE_HOACH
1. Lấy A, B, C tự do.
2. D chia ngoài BC theo tỉ số 2 : 1 (C là trung điểm BD).
@LENH
A = (-2, 4)
B = (-4, 0)
C = (0, 0)
s1 = Segment(A, B) ## main
s2 = Segment(B, C) ## main
s3 = Segment(C, A) ## main
D = Dilate(B, -1, C)
s4 = Segment(C, D)
s5 = Segment(A, D)
@KIEM_TRA
GT: Distance(D, B) = 2 * Distance(D, C) | DB = 2DC
@HET`;
const HOI = `@DE_BAI
Cho tam giác ABC, điểm E trên cạnh … (ảnh mờ). TEST_HOI
@PHAN_TICH
Ảnh bị mờ đúng chỗ ghi E nằm trên cạnh nào nên chưa vẽ được.
@HOI
Điểm E nằm trên cạnh AB hay cạnh AC?
@LENH
@KIEM_TRA
@HET`;
function pick(prompt) {
  if (/TEST_HOI/.test(prompt) && !/TRẢ LỜI CỦA NGƯỜI DÙNG/.test(prompt)) return HOI;
  if (/TEST_HINH/.test(prompt)) return HINH;
  if (/TEST_SLOW/.test(prompt)) return NORMAL;
  return NORMAL;
}
const srv = http.createServer(async (req, res) => {
  const chunks = []; for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8');
  log.push({ method: req.method, url: req.url, key: req.headers['x-goog-api-key'], len: raw.length });
  if (req.method === 'GET' && req.url.startsWith('/models')) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ models: [
      { name: 'models/gemini-4-hydrogen', displayName: 'Gemini 4 Hydrogen', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-4-carbon', displayName: 'Gemini 4 Carbon', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-3.8-flash', displayName: 'Gemini 3.8 Flash', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-3.5-flash-lite', displayName: 'Gemini 3.5 Flash-Lite', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-3-pro', displayName: 'Gemini 3 Pro', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-flash-latest', displayName: 'Gemini Flash Latest', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/text-embedding-004', displayName: 'Embedding', supportedGenerationMethods: ['embedContent'] },
    ] }));
  }
  if (req.headers['x-goog-api-key'] !== 'test-key') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: { code: 400, message: 'API key not valid. Please pass a valid API key.', status: 'INVALID_ARGUMENT' } }));
  }
  let body; try { body = JSON.parse(raw); } catch (e) { body = {}; }
  const prompt = ((body.contents || [])[0]?.parts || []).filter(p => p.text).map(p => p.text).join('\n');
  if (/TEST_503/.test(prompt)) { res.writeHead(503, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ error: { code: 503, message: 'The model is overloaded.', status: 'UNAVAILABLE' } })); }
  const text = pick(prompt);
  res.writeHead(200, { 'Content-Type': 'text/event-stream' });
  const parts = text.match(/[\s\S]{1,160}/g);
  for (const p of parts) {
    res.write('data: ' + JSON.stringify({ candidates: [{ content: { parts: [{ text: p }] } }] }) + '\r\n\r\n');
    await new Promise(r => setTimeout(r, 15));
  }
  res.write('data: ' + JSON.stringify({ candidates: [{ content: { parts: [{ text: '' }] }, finishReason: 'STOP' }] }) + '\r\n\r\n');
  res.end();
});
srv.listen(PORT, () => console.log('fake google on', PORT));
