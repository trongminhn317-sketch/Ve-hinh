# -*- coding: utf-8 -*-
"""python3 lam_sach.py <sh|ds|th|hh> <thư mục xuất>   -> sách PDF + JSON cho trang web"""
import sys, os, json, subprocess, re, importlib
sys.path.insert(0, os.path.dirname(__file__))
from doc_noi_dung import *
GOC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SACH = {
    'sh': ('SỐ HỌC', 'Số học'),
    'ds': ('ĐẠI SỐ', 'Đại số'),
    'th': ('TỔ HỢP', 'Tổ hợp'),
    'hh': ('HÌNH HỌC', 'Hình học'),
}
PRE = r'''\documentclass[12pt,letterpaper,openany]{book}
\usepackage[utf8]{inputenc}
\usepackage[T5]{fontenc}
\usepackage[vietnamese]{babel}
\usepackage{amsmath,amssymb,mathtools}
\usepackage[left=0.95in,right=0.95in,top=1in,bottom=0.95in,headheight=16pt]{geometry}
\usepackage{enumitem,fancyhdr,titlesec,array,longtable,multicol}
\usepackage{tikz}\usetikzlibrary{calc}
\usepackage[hidelinks,bookmarksnumbered,unicode]{hyperref}
\newcommand{\N}{\mathbb N}\newcommand{\Z}{\mathbb Z}\newcommand{\Q}{\mathbb Q}\newcommand{\R}{\mathbb R}
\providecommand{\lcm}{}\renewcommand{\lcm}{\operatorname{lcm}}
\linespread{1.14}\lineskip=4pt\lineskiplimit=3pt\normallineskip=4pt\normallineskiplimit=3pt\setlength{\parindent}{0pt}\setlength{\parskip}{6pt plus 2pt minus 1pt}
\allowdisplaybreaks\raggedbottom\emergencystretch=3em\clubpenalty=10000\widowpenalty=10000
% \canho{x}: sang trang mới nếu trang còn trống ít hơn x (không kéo giãn trang như \needspace)
\makeatletter\newcommand{\canho}[1]{\par\if@nobreak\else\begingroup\dimen0=\pagegoal\advance\dimen0-\pagetotal\ifdim\dimen0<#1\endgroup\newpage\else\endgroup\fi\fi}\makeatother
\setlist{itemsep=2pt,topsep=3pt,parsep=2pt,leftmargin=1.7em}
\pagestyle{fancy}\fancyhf{}
\newcommand{\daucach}{}\newcommand{\dauphai}{}
\fancyhead[L]{\daucach}\fancyhead[R]{\dauphai}\fancyfoot[C]{\thepage}
\renewcommand{\headrulewidth}{0.4pt}
\fancypagestyle{plain}{\fancyhf{}\fancyhead[L]{\daucach}\fancyhead[R]{\dauphai}\fancyfoot[C]{\thepage}}
\titleformat{\chapter}[block]{\normalfont\Large\bfseries\raggedright}{CHƯƠNG \thechapter.}{0.4em}{\MakeUppercase}[\vspace{4pt}\titlerule]
\titlespacing*{\chapter}{0pt}{-6pt}{14pt}
\renewcommand{\thesection}{\arabic{section}}
\titleformat{\section}{\normalfont\large\bfseries}{\thesection}{0.9em}{}
\titleformat{\subsection}{\normalfont\normalsize\bfseries}{\thesection.\arabic{subsection}}{0.7em}{}
\newcounter{dl}[chapter]\newcounter{bd}[chapter]\newcounter{hq}[chapter]\newcounter{dn}[chapter]\newcounter{vd}[chapter]
\newcommand{\tenkh}[1]{\ifx\relax#1\relax\else\ (#1)\fi}
\newenvironment{khdl}[2]{\par\medskip\refstepcounter{#1}\textbf{#2 \arabic{#1}.} \itshape}{\par\medskip}
\newenvironment{khvd}[1]{\par\medskip\canho{4\baselineskip}\refstepcounter{vd}\textbf{Ví dụ \arabic{vd}.} #1}{\par}
\newenvironment{khcm}[1]{\par\textit{#1.} }{\hfill$\square$\par\medskip}
\newenvironment{khcy}{\par\medskip\textbf{Chú ý.} }{\par\medskip}
\newlength{\rongbai}
\newenvironment{bai}[1]{\settowidth{\rongbai}{\textbf{Bài #1:}}\begin{list}{\textbf{Bài #1:}}{\setlength{\labelwidth}{\rongbai}\setlength{\labelsep}{0.4em}\setlength{\leftmargin}{\dimexpr\rongbai+0.4em\relax}\setlength{\topsep}{5pt}\setlength{\parsep}{4pt plus 1pt}\setlength{\listparindent}{0pt}}\item}{\end{list}}
\newcommand{\dokho}[1]{\par\nobreak{\small\textit{#1}}}
\newenvironment{hinhbai}{\par\nobreak\vspace{2pt}\nobreak\noindent\hspace*{\fill}}{\hspace*{\fill}\par\nobreak\vspace{2pt}}
\begin{document}
'''
def dong_muc(b):
    s = 'Độ khó: ' + ten_muc(b['muc']) + '.'
    if b['nguon']: s += ' Nguồn: ' + b['nguon'] + '.'
    return s

def tex_hinh(ten, kho):
    if ten not in kho: raise SystemExit('chưa có hình ' + ten)
    return '\\begin{hinhbai}\n' + kho[ten].tikz() + '\n\\end{hinhbai}'

HINHRE = re.compile(r'^\s*@@(\S+)\s*$', re.M)   # hình nằm trong lời giải:  @@ten
def tex_co_hinh(t, kho):
    out = []; vt = 0
    for m in HINHRE.finditer(t):
        out.append(tex(t[vt:m.start()])); out.append(tex_hinh(m.group(1), kho)); vt = m.end()
    out.append(tex(t[vt:]))
    return '\n\n'.join(x for x in out if x.strip())
def htm_co_hinh(t, kho):
    out = []; vt = 0
    for m in HINHRE.finditer(t):
        out.append(htm(t[vt:m.start()])); out.append('<figure>' + kho[m.group(1)].svg() + '</figure>'); vt = m.end()
    out.append(htm(t[vt:]))
    return ''.join(out)

def chuong_tex(ch, stt, kho, ma):
    o = ['\\chapter{%s}' % tex_dong(ch['ten']), '\\renewcommand{\\dauphai}{Chương %d. %s}' % (stt, tex_dong(ch['ten']))]
    bais = [k for k in ch['khoi'] if k['loai'] == 'bai']
    for k in ch['khoi']:
        L = k['loai']
        if L == 'van': o.append(tex_co_hinh(k['nd'], kho))
        elif L == 'muc': o.append('\\section{%s}' % tex_dong(k['nd']))
        elif L == 'tieumuc': o.append('\\subsection{%s}' % tex_dong(k['nd']))
        elif L == 'hinh': o.append(tex_hinh(k['nd'], kho))
        elif L in ('dl', 'bd', 'hq', 'dn'):
            ten = ' ' if not k['ten'] else '\\textup{(%s)} ' % tex_dong(k['ten'])
            o.append('\\begin{khdl}{%s}{%s}%s%s\n\\end{khdl}' % (L, LOAI[L], ten, tex_co_hinh(k['nd'], kho)))
        elif L == 'cy': o.append('\\begin{khcy}%s\n\\end{khcy}' % tex_co_hinh(k['nd'], kho))
        elif L == 'cm': o.append('\\begin{khcm}{%s}%s\n\\end{khcm}' % (tex_dong(k['ten'] or 'Chứng minh'), tex_co_hinh(k['nd'], kho)))
        elif L == 'vd':
            ng = '\\textbf{(%s)} ' % tex_dong(k['ten']) if k['ten'] else ''
            o.append('\\begin{khvd}{%s}%s\n\\end{khvd}' % (ng, tex_co_hinh(k['nd'], kho)))
        elif L == 'lg': o.append('\\begin{khcm}{%s}%s\n\\end{khcm}' % (tex_dong(k['ten'] or 'Lời giải'), tex_co_hinh(k['nd'], kho)))
    if bais:
        o.append('\\section{Bài tập}')
        for b in bais:
            o.append('\\begin{bai}{%d.%s}%s\n\\dokho{%s}\n\\end{bai}' % (stt, b['so'], tex_co_hinh(b['de'], kho), tex_dong(dong_muc(b))))
        o.append('\\section{Gợi ý}')
        o.append('Mỗi gợi ý chỉ mở thêm một bước. Ngồi tự nghĩ trước, bí hẳn mới đọc gợi ý thứ nhất, làm tiếp, rồi mới đọc gợi ý sau.')
        for b in bais:
            if not b['goi']: continue
            o.append('\\begin{bai}{%d.%s}%s\n\\end{bai}' % (stt, b['so'], '\n\n'.join('\\textbf{%d)} ' % (i + 1) + tex(goi_y(g)) for i, g in enumerate(b['goi']))))
        o.append('\\section{Lời giải}')
        for b in bais:
            s = '\\begin{bai}{%d.%s}%s\n\\end{bai}\n\\begin{khcm}{Lời giải}%s' % (stt, b['so'], tex_co_hinh(b['de'], kho), tex_co_hinh(b['giai'], kho))
            if b['dap']: s += '\n\n\\textbf{Đáp số:} ' + tex_dong(b['dap'])
            o.append(s + '\n\\end{khcm}')
    return '\n\n'.join(o)

def chuong_json(ch, stt, kho, ma):
    r = {'stt': stt, 'ten': ch['ten'], 'khoi': [], 'bai': []}
    dem = {}
    for k in ch['khoi']:
        L = k['loai']
        if L == 'van': r['khoi'].append(['van', '', htm_co_hinh(k['nd'], kho)])
        elif L in ('muc', 'tieumuc'): r['khoi'].append([L, '', h_dong(k['nd'])])
        elif L == 'hinh': r['khoi'].append(['van', '', '<figure>' + kho[k['nd']].svg() + '</figure>'])
        elif L == 'bai':
            r['bai'].append({'ma': '%s%d.%s' % (ma.upper(), stt, b_so(k)), 'muc': k['muc'], 'dokho': ten_muc(k['muc']), 'nguon': k['nguon'],
                             'chude': k['chude'], 'de': htm_co_hinh(k['de'], kho), 'goi': [htm(goi_y(g)) for g in k['goi']],
                             'giai': htm_co_hinh(k['giai'], kho), 'dap': h_dong(k['dap']) if k['dap'] else ''})
        else:
            if L in ('dl', 'bd', 'hq', 'dn', 'vd'):
                dem[L] = dem.get(L, 0) + 1; nhan = '%s %d' % (LOAI[L], dem[L])
            else: nhan = LOAI[L]
            r['khoi'].append([L, nhan + (' (' + h_dong(k['ten']) + ')' if k['ten'] and L != 'cm' else ''), htm_co_hinh(k['nd'], kho)])
    return r
def b_so(k): return k['so']

def dich(ra, ma, lan_):
    for lan in range(lan_):
        r = subprocess.run(['pdflatex', '-interaction=nonstopmode', '-halt-on-error', ma + '.tex'], cwd=ra, capture_output=True, text=True, errors='replace')
        if r.returncode:
            lg = r.stdout; k = lg.find('\n!'); print(lg[k:k + 1500]); sys.exit(1)
    m = re.search(r'Output written on .*?\((\d+) pages', r.stdout.replace('\n', ' ')); print('số trang:', m and m.group(1))
    ov = re.findall(r'Overfull \\hbox \((\d+\.\d+)pt[^\n]*lines (\d+)', r.stdout); big = sorted((float(x), int(d)) for x, d in ov if float(x) > 12)
    print('tràn dòng >12pt:', len(big), big[-6:])

def main():
    ma, ra = sys.argv[1], os.path.abspath(sys.argv[2]); os.makedirs(ra, exist_ok=True)
    chi = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    kho = {}
    if os.path.exists(os.path.join(GOC, 'hinh', ma + '.py')):
        sys.path.insert(0, os.path.join(GOC, 'hinh'))
        import hinh; importlib.import_module(ma); kho = hinh.KHO
    chs = doc_sach(os.path.join(GOC, 'noi-dung', ma))
    to, nho = SACH[ma]
    T = [PRE, '\\renewcommand{\\daucach}{%s}\\renewcommand{\\dauphai}{Tài liệu tự học}' % nho]
    T.append('\\frontmatter\n\\begin{titlepage}\\centering\\vspace*{5.5cm}{\\Huge\\bfseries %s\\par}\\vspace{0.8cm}{\\large Lý thuyết, ví dụ và bài tập có gợi ý, lời giải\\par}\\vfill{Tài liệu tự học, bản tháng 12 năm 2026\\par}\\end{titlepage}' % to)
    mo = os.path.join(GOC, 'noi-dung', ma, 'mo-dau.txt')
    if os.path.exists(mo): T.append('\\renewcommand{\\dauphai}{Cách dùng sách}\\chapter*{Cách dùng sách}\n' + tex(open(mo, encoding='utf-8').read()) + '\n\\clearpage')
    T.append('\\renewcommand{\\dauphai}{Mục lục}\\tableofcontents\n\\mainmatter')
    J = {'ma': ma, 'ten': nho, 'chuong': []}
    for i, ch in enumerate(chs):
        stt = ch['stt']
        if chi and stt not in chi: continue
        T.append('\\setcounter{chapter}{%d}' % (stt - 1)); T.append(chuong_tex(ch, stt, kho, ma)); J['chuong'].append(chuong_json(ch, stt, kho, ma))
    T.append('\\end{document}')
    tep = os.path.join(ra, ma + '.tex')
    open(tep, 'w', encoding='utf-8').write('\n\n'.join(T))
    json.dump(J, open(os.path.join(ra, ma + '.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    nb = sum(len(c['bai']) for c in J['chuong']); print(ma, 'chương', len(J['chuong']), 'bài', nb)
    if '--tex' in sys.argv: return
    dich(ra, ma, 2 if chi else 3)
if __name__ == '__main__': main()
