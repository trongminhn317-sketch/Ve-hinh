// Ghi danh sách tệp cần tải trước vào index.html để trình duyệt tải song song thay vì lần theo từng lệnh import.
// Dùng: node tools/preload.mjs (chạy lại mỗi khi thêm hay bớt tệp js)
import { readFileSync, writeFileSync } from 'node:fs'; import { dirname, join, normalize } from 'node:path'; import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), seen = new Set(), order = [];
const walk = (f) => { if (seen.has(f)) return; seen.add(f); const s = readFileSync(join(root, f), 'utf8'); for (const m of s.matchAll(/(?:^|[\s;])(?:import|export)\s[^'"();]*?from\s*['"](\.[^'"]+)['"]|(?:^|[\s;])import\s*['"](\.[^'"]+)['"]/g)) walk(normalize(join(dirname(f), m[1] || m[2])).replace(/\\/g, '/')); order.push(f); };
walk('js/main.js'); const list = order.filter((f) => f !== 'js/main.js'), p = join(root, 'index.html'); let h = readFileSync(p, 'utf8');
const block = '<!--preload-->\n' + list.map((f) => `<link rel="modulepreload" href="${f}">`).join('\n') + '\n<!--/preload-->'; h = h.includes('<!--/preload-->') ? h.replace(/<!--preload-->[\s\S]*?<!--\/preload-->/, block) : h.replace('<!--preload-->', block); writeFileSync(p, h); console.log(list.length + ' tệp:', list.join(' '));
