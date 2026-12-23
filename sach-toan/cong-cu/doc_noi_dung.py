# -*- coding: utf-8 -*-
"""Đọc các tệp nội dung (*.md, quy ước riêng) thành cấu trúc dữ liệu,
rồi xuất ra LaTeX (sách PDF) hoặc HTML (trang web, công thức vẫn để $...$).

Quy ước:
  # Tên chương / ## mục / ### tiểu mục
  ::: dl|bd|hq|dn|cy|cm|vd|lg [Tên]     ... kết thúc bằng dòng  :::
  @bai <số> | <mức> | <nguồn> | <chủ đề>   đề bài
  @goi  một gợi ý (có thể nhiều dòng, nhiều gợi ý)
  @giai lời giải
  @dap  đáp số
  @het
  @hinh tên-hình
"""
import re, sys, os, glob, json, html

MUC = {
    'dt': 'câu đại trà',
    'tinh': 'mức HSG tỉnh',
    'de': 'câu dễ, cỡ Bài 1, 5',
    'tb': 'câu trung bình, cỡ Bài 2, 3, 6',
    'kho': 'câu khó, cỡ Bài 4, 7',
    'tst': 'mức TST, IMO',
    'tren': 'trên mức IMO',
}
def ten_muc(m):
    m = m.strip()
    cong = m.endswith('+')
    k = m.rstrip('+')
    t = MUC[k]
    if cong:
        if ',' in t and k in ('de', 'tb', 'kho'):
            a, b = t.split(',', 1)
            return a + '+,' + b
        return t + '+'
    return t

LOAI = {'dl': 'Định lý', 'bd': 'Bổ đề', 'hq': 'Hệ quả', 'dn': 'Định nghĩa',
        'cy': 'Chú ý', 'cm': 'Chứng minh', 'vd': 'Ví dụ', 'lg': 'Lời giải'}

def doc_tep(path):
    """Trả về dict chương: ten, khoi=[...]"""
    lines = open(path, encoding='utf-8').read().split('\n')
    ch = {'ten': '', 'khoi': [], 'tep': os.path.basename(path)}
    i = 0
    buf = []
    def day_van():
        nonlocal buf
        t = '\n'.join(buf).strip()
        if t:
            ch['khoi'].append({'loai': 'van', 'nd': t})
        buf = []
    while i < len(lines):
        L = lines[i]
        s = L.strip()
        if s.startswith('# '):
            day_van(); ch['ten'] = s[2:].strip()
        elif s.startswith('### '):
            day_van(); ch['khoi'].append({'loai': 'tieumuc', 'nd': s[4:].strip()})
        elif s.startswith('## '):
            day_van(); ch['khoi'].append({'loai': 'muc', 'nd': s[3:].strip()})
        elif s.startswith('::: '):
            day_van()
            m = re.match(r':::\s+(\w+)\s*(?:\[(.*)\])?\s*$', s)
            if not m or m.group(1) not in LOAI:
                raise SystemExit(f'{path}:{i+1}: khối lạ: {s}')
            body = []
            i += 1
            st = i
            while i < len(lines) and lines[i].strip() != ':::':
                if lines[i].strip().startswith(('::: ', '@bai')):
                    raise SystemExit(f'{path}:{st}: khối chưa đóng trước dòng {i+1}')
                body.append(lines[i]); i += 1
            if i >= len(lines):
                raise SystemExit(f'{path}:{st}: khối chưa đóng')
            ch['khoi'].append({'loai': m.group(1), 'ten': (m.group(2) or '').strip(), 'nd': '\n'.join(body).strip()})
        elif s.startswith('@hinh '):
            day_van(); ch['khoi'].append({'loai': 'hinh', 'nd': s[6:].strip()})
        elif s.startswith('@bai '):
            day_van()
            p = [x.strip() for x in s[5:].split('|')]
            while len(p) < 4: p.append('')
            b = {'loai': 'bai', 'so': p[0], 'muc': p[1], 'nguon': p[2], 'chude': p[3],
                 'de': '', 'goi': [], 'giai': '', 'dap': ''}
            cur = ['de']; acc = []
            def dong():
                t = '\n'.join(acc).strip()
                if cur[0] == 'goi': b['goi'].append(t)
                else: b[cur[0]] = t
            i += 1; st = i
            while i < len(lines) and lines[i].strip() != '@het':
                u = lines[i]; us = u.strip()
                if us.startswith('@bai ') or us.startswith('# '):
                    raise SystemExit(f'{path}:{st}: bài chưa @het trước dòng {i+1}')
                mm = re.match(r'@(goi|giai|dap)\b\s*(.*)$', us)
                if mm:
                    dong(); acc.clear(); cur[0] = mm.group(1)
                    if mm.group(2): acc.append(mm.group(2))
                else:
                    acc.append(u)
                i += 1
            if i >= len(lines): raise SystemExit(f'{path}:{st}: bài chưa @het')
            dong()
            ten_muc(b['muc'])
            ch['khoi'].append(b)
        else:
            buf.append(L)
        i += 1
    day_van()
    return ch

# ---------- tách công thức ----------
TOAN = re.compile(r'(\$\$.*?\$\$|\$[^$]*?\$)', re.S)
def tach(t):
    """list (la_toan, chuoi)"""
    out = []
    for k, seg in enumerate(TOAN.split(t)):
        if seg == '': continue
        out.append((k % 2 == 1, seg))
    return out

# ---------- LaTeX ----------
def tex_chu(t):
    t = t.replace('\\.', '.').replace('\\', '\\textbackslash{}')
    for a, b in (('%', r'\%'), ('&', r'\&'), ('#', r'\#'), ('_', r'\_')):
        t = t.replace(a, b)
    t = t.replace('…', r'\ldots{}')
    return t

def tex_dong(t):
    """một đoạn văn: giữ công thức, đổi ** và *"""
    parts = tach(t)
    # thay công thức bằng dấu giữ chỗ để ** có thể bao quanh công thức
    kho = []
    s = ''
    for la, seg in parts:
        if la:
            kho.append(seg); s += f'\x00{len(kho)-1}\x01'
        else:
            s += tex_chu(seg)
    s = re.sub(r'\*\*(.+?)\*\*', r'\\textbf{\1}', s, flags=re.S)
    s = re.sub(r'(?<!\*)\*(?!\s)(.+?)(?<!\s)\*(?!\*)', r'\\emph{\1}', s, flags=re.S)
    s = re.sub(r'"([^"\n]+)"', r"``\1''", s)
    def tra(m):
        seg = kho[int(m.group(1))]
        if seg.startswith('$$'):
            body = seg[2:-2].strip()
            return '\\[' + body + '\\]'
        return seg
    return re.sub('\x00(\\d+)\x01', tra, s)

LI = re.compile(r'^(\s*)(-|\d+[.)]|[a-z]\))\s+(.*)$')
def khoi_van(t):
    """tách văn bản thành khối: ('p',text) | ('ul',[..]) | ('ol',[..]) | ('al',[..]); danh sách có thêm số thứ tự bắt đầu"""
    # gom công thức nhiều dòng thành một dòng logic
    giu = []
    def cat(m):
        giu.append(m.group(0)); return f'\x02{len(giu)-1}\x03'
    s = re.sub(r'\$\$.*?\$\$', cat, t, flags=re.S)
    tra = lambda x: re.sub('\x02(\\d+)\x03', lambda m: giu[int(m.group(1))], x)
    out = []; para = []
    def dong():
        if para:
            out.append(('p', tra('\n'.join(para)))); para.clear()
    for L in s.split('\n'):
        if not L.strip():
            dong(); 
            if out and out[-1][0] in ('ul', 'ol', 'al'): out.append(('ngat', ''))
            continue
        m = LI.match(L)
        if m:
            k = 'ul' if m.group(2) == '-' else ('al' if re.match(r'[a-z]\)', m.group(2)) else 'ol')
            dong()
            if out and out[-1][0] == 'ngat' and len(out) > 1 and out[-2][0] == k: out.pop()
            if out and out[-1][0] == k: out[-1][1].append(tra(m.group(3)))
            else: out.append((k, [tra(m.group(3))], 1 if k == 'ul' else (ord(m.group(2)[0]) - 96 if k == 'al' else int(m.group(2)[:-1]))))
        elif out and out[-1][0] in ('ul', 'ol', 'al') and not para and L.startswith((' ', '\t')):
            out[-1][1][-1] += '\n' + tra(L.strip())
        else:
            para.append(L)
    dong()
    return [o for o in out if o[0] != 'ngat']

def tex(t):
    out = []
    for k, v, *bd in khoi_van(t):
        if k == 'p': out.append(tex_dong(v))
        else:
            env = 'itemize' if k == 'ul' else 'enumerate'
            opt = ','.join((['label=\\alph*)'] if k == 'al' else []) + ([f'start={bd[0]}'] if bd[0] != 1 else []))
            opt = f'[{opt}]' if opt else ''
            out.append('\\begin{%s}%s\n' % (env, opt) + '\n'.join('\\item ' + tex_dong(x) for x in v) + '\n\\end{%s}' % env)
    return '\n\n'.join(out)

# ---------- HTML ----------
def h_dong(t):
    kho = []; s = ''
    for la, seg in tach(t):
        if la: kho.append(html.escape(seg, quote=False)); s += f'\x00{len(kho)-1}\x01'
        else: s += html.escape(seg.replace('\\.', '.'), quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s, flags=re.S)
    s = re.sub(r'(?<!\*)\*(?!\s)(.+?)(?<!\s)\*(?!\*)', r'<i>\1</i>', s, flags=re.S)
    return re.sub('\x00(\\d+)\x01', lambda m: kho[int(m.group(1))], s)
def htm(t):
    out = []
    for k, v, *bd in khoi_van(t):
        if k == 'p': out.append('<p>' + h_dong(v) + '</p>')
        else:
            tag = 'ul' if k == 'ul' else 'ol'
            a = (' type="a"' if k == 'al' else '') + (f' start="{bd[0]}"' if bd[0] != 1 else '')
            out.append(f'<{tag}{a}>' + ''.join('<li>' + h_dong(x) + '</li>' for x in v) + f'</{tag}>')
    return ''.join(out)

def goi_y(t):
    """gợi ý mở đầu bằng "b) …" là chỉ dẫn cho ý b, không phải một danh sách mới"""
    return re.sub(r'^([a-z])\) ', '*Ý \\1.* ', t.strip())

def doc_sach(thu_muc):
    """số chương lấy theo hai chữ số đầu tên tệp, để mã bài không đổi khi thêm chương"""
    return [dict(doc_tep(p), stt=int(os.path.basename(p)[:2])) for p in sorted(glob.glob(os.path.join(thu_muc, '*.md')))]
