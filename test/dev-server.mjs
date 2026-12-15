// Máy chủ thử: phục vụ thư mục repo như Vercel (file tĩnh + /api/gemini)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const ROOT = process.env.ROOT || path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const PORT = +process.env.PORT || 7800;
const { default: handler } = await import(path.join(ROOT, 'api/gemini.js'));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json' };
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/api/gemini') {
    req.query = Object.fromEntries(u.searchParams);
    return handler(req, res);
  }
  const f = path.join(ROOT, u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log('dev server on', PORT));
