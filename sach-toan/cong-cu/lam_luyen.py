# -*- coding: utf-8 -*-
"""python3 lam_luyen.py <sh|ds|th|hh> <thư mục xuất> [--tex]   -> tập "Luyện kỹ năng": PDF + JSON cho trang web"""
import sys, os, json, subprocess, re, importlib, glob
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, '..', 'luyen')]
from doc_noi_dung import tex, tex_dong, htm, h_dong, ten_muc
from lam_sach import PRE, SACH, dich
import khung, zlib

BAC = ['dt', 'dt+', 'tinh', 'tinh+', 'de', 'de+', 'tb']
def bac(m, t): i = BAC.index(m); return BAC[min(len(BAC) - 1, i + (1 if t > .55 else 0))]
HRE = re.compile(r'^\s*@@(\d+)\s*$', re.M)
def tx(t, b):   # hình của bài: dòng @@0, @@1 trỏ vào b['hinh']
    o = []; v = 0
    for m in HRE.finditer(t): o += [tex(t[v:m.start()]), '\\nopagebreak\\begin{center}\n' + b['hinh'][int(m.group(1))].tikz() + '\n\\end{center}\\nopagebreak']; v = m.end()
    return '\n\n'.join(x for x in o + [tex(t[v:])] if x.strip())
def hx(t, b):
    o = []; v = 0
    for m in HRE.finditer(t): o += [htm(t[v:m.start()]), '<figure>' + b['hinh'][int(m.group(1))].svg() + '</figure>']; v = m.end()
    return ''.join(o + [htm(t[v:])])

def main():
    ma, ra = sys.argv[1], os.path.abspath(sys.argv[2]); os.makedirs(ra, exist_ok=True)
    for f in sorted(f for f in glob.glob(os.path.join(HERE, '..', 'luyen', ma + '*.py')) if re.fullmatch(ma + r'\d*\.py', os.path.basename(f))): importlib.import_module(os.path.basename(f)[:-3])
    D = khung.DS[ma]; to, nho = SACH[ma]; ten = 'l' + ma
    T = [PRE, '\\renewcommand{\\daucach}{%s. Luyện kỹ năng}\\renewcommand{\\dauphai}{Tài liệu tự học}' % nho]
    J = {'ma': ten, 'ten': nho, 'dang': []}; C = []; nb = 0
    for i, d in enumerate(D):
        stt = i + 1; B = khung.sinh(dict(d, n=d['n'] + 1), zlib.crc32((ma + d['ten']).encode())); mau = B.pop(len(B) // 2); n = len(B); nb += n
        o = ['\\chapter{%s}' % tex_dong(d['ten']), '\\renewcommand{\\dauphai}{Dạng %d. %s}' % (stt, tex_dong(d['ten'])), '\\section{Cách làm}', tex(d['cach']), '\\section{Bài mẫu}',
             '\\begin{khvd}{}%s\n\\end{khvd}\n\\begin{khcm}{Lời giải}%s\n\n\\textbf{Đáp số:} %s\n\\end{khcm}' % (tx(mau['de'], mau), tx(mau['giai'], mau), tex_dong(mau['dap'])), '\\section{Bài tập}']
        jb = []
        for k, b in enumerate(B):
            b['muc'] = bac(d['muc'], k / max(1, n - 1)); o.append('\\begin{bai}{%d.%d}%s\n\\dokho{Độ khó: %s.}\n\\end{bai}' % (stt, k + 1, tx(b['de'], b), tex_dong(ten_muc(b['muc']))))
            jb.append({'ma': 'L%s%d.%d' % (ma.upper(), stt, k + 1), 'dokho': ten_muc(b['muc']), 'de': hx(b['de'], b), 'giai': hx(b['giai'], b), 'dap': h_dong(b['dap']), **({'may': b['may']} if b.get('may') else {})})
        o.append('\\section{Lời giải}')
        for k, b in enumerate(B): o.append('\\begin{bai}{%d.%d}%s\n\\end{bai}\n\\begin{khcm}{Lời giải}%s\n\n\\textbf{Đáp số:} %s\n\\end{khcm}' % (stt, k + 1, tx(b['de'], b), tx(b['giai'], b), tex_dong(b['dap'])))
        C.append('\n\n'.join(o)); J['dang'].append({'stt': stt, 'ten': d['ten'], 'cach': htm(d['cach']), 'mau': {'de': hx(mau['de'], mau), 'giai': hx(mau['giai'], mau), 'dap': h_dong(mau['dap'])}, 'bai': jb})
    T.append('\\frontmatter\n\\begin{titlepage}\\centering\\vspace*{5.5cm}{\\Huge\\bfseries %s\\par}\\vspace{0.5cm}{\\LARGE Luyện kỹ năng\\par}\\vspace{0.8cm}{\\large %d dạng, %d bài có lời giải từng bước\\par}\\vfill{Tài liệu tự học, bản tháng 12 năm 2026\\par}\\end{titlepage}' % (to, len(D), nb))
    T.append('\\chapter*{Cách dùng tập này}\n' + tex('''Tập này để luyện tay cho thạo các kỹ thuật nền, không thay cho việc giải bài thi. Mỗi dạng gồm cách làm, một bài mẫu, khoảng ba đến bốn mươi bài xếp từ dễ đến khó và lời giải đầy đủ của mọi bài.

Các bài do chương trình máy tính sinh ra; đáp số của từng bài đã được máy tính lại bằng một cách khác (thường là vét cạn) trước khi in. Nếu thấy chỗ nào không khớp, hãy tin phép thử lại của bạn và đánh dấu bài đó.

Cách học nên theo:

1. Đọc mục Cách làm, che lời giải bài mẫu và tự làm lại bài mẫu ra giấy.
2. Làm liền $5$ bài đầu. Sai ở đâu thì ghi lỗi vào sổ: sai dấu, sót trường hợp, quên thử lại.
3. Khi $5$ bài liên tiếp đều đúng và mỗi bài dưới mười phút, nhảy tới các bài cuối của dạng.
4. Một tuần sau quay lại làm $2$ bài bất kì của dạng đó, không xem lại cách làm.'''))
    T.append('\\renewcommand{\\dauphai}{Mục lục}\\tableofcontents\n\\mainmatter'); T += C; T.append('\\end{document}')
    s = '\n\n'.join(T).replace('\\begin{document}', '\\setcounter{tocdepth}{0}\\hypersetup{bookmarksdepth=1}\\begin{document}', 1).replace('CHƯƠNG \\thechapter.', 'DẠNG \\thechapter.')
    open(os.path.join(ra, ten + '.tex'), 'w', encoding='utf-8').write(s); json.dump(J, open(os.path.join(ra, ten + '.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(ten, 'dạng', len(D), 'bài', nb)
    if '--tex' not in sys.argv: dich(ra, ten, 3)
if __name__ == '__main__': main()
