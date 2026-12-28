// Dựng công thức LaTeX thành nét vẽ vector (một đường path cho mỗi công thức) rồi ghi ra js/data/formulas.js.
// Chỉ chạy khi sửa công thức. Cần: npm i mathjax-full@3 rồi  node tools/formulas.mjs <thư mục có node_modules>
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const req = createRequire(path.resolve(process.argv[2] || '.', 'x.js')), M = (p) => req('mathjax-full/js/' + p);
const { mathjax } = M('mathjax.js'), { TeX } = M('input/tex.js'), { SVG } = M('output/svg.js'), { liteAdaptor } = M('adaptors/liteAdaptor.js'), { RegisterHTMLHandler } = M('handlers/html.js'), { AllPackages } = M('input/tex/AllPackages.js');
const ad = liteAdaptor(); RegisterHTMLHandler(ad);
const doc = mathjax.document('', { InputJax: new TeX({ packages: AllPackages }), OutputJax: new SVG({ fontCache: 'none' }) });
const F = {
  // định lý trong kế hoạch
  pyt0: 'm^2+\\left(\\frac{m^2-1}{2}\\right)^2=\\left(\\frac{m^2+1}{2}\\right)^2', pyt1: 'a^2+b^2=c^2', pyt2: '\\frac{3}{2}\\times\\frac{4}{3}=\\frac{2}{1}', pyt3: '\\sqrt{2}\\ne\\frac{p}{q}', pytU: '9+16=25', p345: '3^2+4^2=5^2',
  eul0: 'a^{\\varphi(n)}\\equiv 1 \\pmod n', eul1: 'e^{i\\theta}=\\cos\\theta+i\\sin\\theta', eul2: '\\overrightarrow{OH}=3\\,\\overrightarrow{OG}', eul3: 'V-E+F=2', eulU: '(5,3,3,3)\\ \\longrightarrow\\ (5,4,4,3)',
  gau0: '1+2+\\dots+n=\\frac{n(n+1)}{2}', gau1: 'a\\equiv b \\pmod m\\iff m\\mid a-b', gau2: 'n=2^k p_1p_2\\cdots p_r', gau3: '\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right)=(-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}', gauU: 'n=\\frac{x(x+1)}{2}+\\frac{y(y+1)}{2}+\\frac{z(z+1)}{2}',
  cau0: '\\forall\\varepsilon>0\\ \\exists N:\\ m,n\\ge N\\ \\Rightarrow\\ |x_m-x_n|<\\varepsilon', cau1: '\\frac{x_1+x_2+\\dots+x_n}{n}\\ge\\sqrt[n]{x_1x_2\\cdots x_n}', cau2: '(a_1b_1+\\dots+a_nb_n)^2\\le(a_1^2+\\dots+a_n^2)(b_1^2+\\dots+b_n^2)', cau3: 'f(x+y)=f(x)+f(y)', cauU: '\\frac{x+y}{2}-\\sqrt{xy}=\\frac{(\\sqrt{x}-\\sqrt{y})^2}{2}\\ge 0', amgm: '\\frac{x+y}{2}\\ge\\sqrt{xy}',
  dir0: '|q\\alpha-p|\\le\\frac{1}{N+1}', dir1: '\\left\\lceil\\frac{k}{n}\\right\\rceil', dir2: 'D(x)=\\begin{cases}1,&x\\in\\mathbb{Q}\\\\0,&x\\notin\\mathbb{Q}\\end{cases}', dir3: 'a,\\ a+d,\\ a+2d,\\ a+3d,\\dots', dirU: '\\left\\lceil\\frac{5}{4}\\right\\rceil=2',
  fmt0: "f'(x_0)=0", fmt1: 'a^p\\equiv a \\pmod p', fmt2: '\\theta_1=\\theta_2', fmt3: 'n_0>n_1>n_2>\\dots', fmtU: 'x^n+y^n\\ne z^n,\\ n\\ge 3',
  // nhãn ngắn hiện trong trận
  fw5: 'a^5\\equiv a\\pmod 5', fw7: 'a^7\\equiv a\\pmod 7', ftm: 't=\\min', fth: '\\theta_1=\\theta_2', fdn: 'n_0>n_1>n_2', fnt: 'x^n+y^n=z^n', fd0: "f'(x_0)=0",
  c0a: '3+4=7', c0b: '\\sqrt{3^2+4^2}=5', n32: '\\frac{3}{2}', n43: '\\frac{4}{3}', n21: '\\frac{3}{2}\\cdot\\frac{4}{3}=2', r2: '\\sqrt{2}\\notin\\mathbb{Q}', rt2: '\\sqrt{2}',
  e90: 'e^{i\\pi/2}=i', e180: 'e^{i\\pi}=-1', ogh: 'OH=3\\,OG', tet: '4-6+4=2', cub: '8-12+6=2', p34: '3^4\\equiv 1\\pmod{10}',
  mod4: 'k\\equiv r\\pmod 4', mod6: 'k\\equiv r\\pmod 6', fer5: '5=2^2+1', fer17: '17=2^4+1', qrp: '\\left(\\frac{p}{q}\\right)=\\left(\\frac{q}{p}\\right)', qrm: '\\left(\\frac{p}{q}\\right)=-\\left(\\frac{q}{p}\\right)', eur: 'n=\\triangle+\\triangle+\\triangle',
  ind: 'P(n)\\Rightarrow P(2n)', bck: 'P(n)\\Rightarrow P(n-1)', cs: '\\cos\\theta=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}', cos0: '\\cos 0^\\circ=1', cos45: '\\cos 45^\\circ\\approx 0{,}7', cos90: '\\cos 90^\\circ=0', fsum: 'f(x)+f(y)=f(x+y)', fspl: 'f(x+y)=f(x)+f(y)', am: 'x=y=\\frac{x+y}{2}', gm: '\\frac{x+y}{2}-\\sqrt{xy}',
  ph3: '4>3', ph4: '5>4', dq: 'x\\in\\mathbb{Q}\\,?', ap1: '4n+1', ap3: '4n+3', eps: '\\le\\varepsilon', ser: '2+1+\\frac12+\\frac14+\\dots=4', sat: '\\sqrt{2}', qed: '\\blacksquare',
  // trang trí nền
  bd1: '\\int_a^b f(x)\\,dx=F(b)-F(a)', bd2: '\\lim_{n\\to\\infty}\\left(1+\\frac1n\\right)^n=e', bd3: '\\oint_{\\gamma}f(z)\\,dz=0', bd4: '\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}=e^x', bd5: '\\forall\\varepsilon\\ \\exists\\delta', bd6: '\\det(A-\\lambda I)=0', bd7: '\\frac{\\partial u}{\\partial x}=\\frac{\\partial v}{\\partial y}', bd8: 'f(a)=\\frac{1}{2\\pi i}\\oint\\frac{f(z)}{z-a}\\,dz', zet: '\\sum_{n=1}^{\\infty}\\frac{1}{n^2}=\\frac{\\pi^2}{6}', ide: 'e^{i\\pi}+1=0', gss: '\\int_{-\\infty}^{\\infty}e^{-x^2}dx=\\sqrt{\\pi}', dls: 'L(s,\\chi)=\\sum\\frac{\\chi(n)}{n^s}',
};
// Mỗi con chữ chỉ lưu nét vẽ một lần (bảng GL); công thức là danh sách [số thứ tự nét, phóng ngang, phóng dọc, x, y]
function mul(a, b) { return [a[0] * b[0], a[1] * b[1], a[0] * b[2] + a[2], a[1] * b[3] + a[3]]; }
function tf(s) { let m = [1, 1, 0, 0]; for (const q of (s || '').matchAll(/(\w+)\(([^)]*)\)/g)) { const v = q[2].split(/[\s,]+/).map(Number); if (q[1] === 'translate') m = mul(m, [1, 1, v[0], v[1] || 0]); else if (q[1] === 'scale') m = mul(m, [v[0], v.length > 1 ? v[1] : v[0], 0, 0]); else throw new Error(q[1]); } return m; }
const GL = [], ID = new Map(), out = {}; const gid = (d) => { if (!ID.has(d)) { ID.set(d, GL.length); GL.push(d); } return ID.get(d); };
const r2 = (v) => Math.round(v * 1000) / 1000;
for (const [k, tex] of Object.entries(F)) {
  const node = doc.convert(tex, { display: true, em: 16, ex: 8, containerWidth: 2000 }), svg = ad.firstChild(node), vb = ad.getAttribute(svg, 'viewBox').split(' ').map(Number), g = [];
  const add = (d, m) => { if (d) g.push([gid(d), r2(m[0]), r2(m[1]), Math.round(m[2]), Math.round(m[3])]); };
  const walk = (n, m) => { const kd = ad.kind(n); if (kd === '#text') return; const t = ad.getAttribute(n, 'transform'), M2 = t ? mul(m, tf(t)) : m, A = (q) => Number(ad.getAttribute(n, q) || 0);
    if (kd === 'path') add(ad.getAttribute(n, 'd'), M2); else if (kd === 'rect') add('M0 0H1V1H0Z', mul(M2, [A('width'), A('height'), A('x'), A('y')])); else if (kd === 'text') throw new Error('chữ thường trong công thức ' + k);
    if (kd === 'svg' && n !== svg) { const v = ad.getAttribute(n, 'viewBox').split(' ').map(Number), w = A('width'), h = A('height'); const m3 = mul(M2, [w / v[2], h / v[3], A('x') - v[0] * w / v[2], A('y') - v[1] * h / v[3]]); for (const c of ad.childNodes(n)) walk(c, m3); return; }
    for (const c of ad.childNodes(n)) walk(c, M2); };
  for (const c of ad.childNodes(svg)) walk(c, [1, 1, 0, 0]);
  out[k] = [vb.map(Math.round), g];
}
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../js/data'); fs.mkdirSync(dir, { recursive: true });
const txt = '// Tự sinh bởi tools/formulas.mjs. GL: nét của từng con chữ. FM: [khung nhìn, [[nét, phóng ngang, phóng dọc, x, y], ...]], đơn vị 1/1000 em.\nexport const GL = [\n' + GL.map((d) => `'${d}'`).join(',\n') + '\n];\nexport const FM = {\n' + Object.entries(out).map(([k, v]) => `${k}:${JSON.stringify(v)}`).join(',\n') + '\n};\n';
fs.writeFileSync(path.join(dir, 'formulas.js'), txt); console.log(Object.keys(out).length, 'công thức,', GL.length, 'nét,', Math.round(txt.length / 1024), 'KB');
