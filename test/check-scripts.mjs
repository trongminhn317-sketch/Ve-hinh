// Kiểm tra cú pháp từng khối <script> trong index.html bằng `node --check`.
// Chạy:  node test/check-scripts.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 've-hinh-'));
let bad = 0;
blocks.forEach((code, i) => {
  const name = (/\/\*\s*([\w.-]+\.js)/.exec(code) || [])[1] || `script-${i}.js`;
  const f = path.join(dir, `${i}-${name}`);
  fs.writeFileSync(f, code);
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); console.log('OK  ', name); }
  catch (e) { bad++; console.log('LỖI ', name, '\n' + String(e.stderr || e.message)); }
});
execFileSync(process.execPath, ['--check', path.join(root, 'api/gemini.js')]);
console.log('OK   api/gemini.js');
process.exit(bad ? 1 : 0);
