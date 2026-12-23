# -*- coding: utf-8 -*-
"""python3 lam_tu_sach.py <thư mục có PDF+JSON> <thư mục trang Tủ sách>  -> pdf/*.pdf, sach.json (mục lục kèm trang), tim.json (chỉ mục tìm bài)"""
import sys, os, json, re, shutil, subprocess, html
from pypdf import PdfReader
ra, web = map(os.path.abspath, sys.argv[1:3]); os.makedirs(os.path.join(web, 'pdf'), exist_ok=True)
MON = {'sh': 'Số học', 'ds': 'Đại số', 'th': 'Tổ hợp', 'hh': 'Hình học'}
chu = lambda h: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<svg.*?</svg>|<[^>]+>', ' ', h, flags=re.S))).strip()
S, T = [], []
for ma in ['sh', 'ds', 'th', 'hh', 'lsh', 'lds', 'lth', 'lhh']:
    p = os.path.join(ra, ma + '.pdf')
    if not os.path.exists(p): continue
    J = json.load(open(os.path.join(ra, ma + '.json'), encoding='utf-8')); R = PdfReader(p); n = len(R.pages); luyen = ma[0] == 'l' and len(ma) == 3
    ml = [(re.sub(r'^\s*(CHƯƠNG|DẠNG)?\s*\d+\.?\s*', '', o.title), R.get_destination_page_number(o) + 1) for o in R.outline if not isinstance(o, list)]
    phan = J['dang'] if luyen else J['chuong']; tr = {t.strip(): q for t, q in ml}
    ch = []
    for i, c in enumerate(phan):
        q = tr.get(c['ten']) or next((q for t, q in ml if t[:18] == c['ten'][:18]), None)
        assert q, (ma, c['ten'], ml[:4]); ch.append({'stt': c['stt'], 'ten': c['ten'], 'trang': q, 'bai': len(c['bai'])})
    trang = subprocess.run(['pdftotext', '-layout', p, '-'], capture_output=True, text=True).stdout.split('\f'); vt = {}
    for i, t in enumerate(trang):
        for m in re.finditer(r'Bài (\d+\.\d+):', t): vt.setdefault(m.group(1), i + 1)
    for c in phan:
        for k, b in enumerate(c['bai']):
            so = '%d.%d' % (c['stt'], k + 1); d = chu(b['de']); d = d if len(d) < (150 if luyen else 420) else d[:150 if luyen else 420].rsplit(' ', 1)[0] + ' …'
            if d.count('$') % 2: d = re.sub(r'\$[^$]*$', '…', d)
            if luyen and k % 4: continue      # tập luyện: chỉ mục lấy một phần tư số bài cho nhẹ
            T.append([ma, so, vt.get(so, c['trang'] if 'trang' in c else next(x['trang'] for x in ch if x['stt'] == c['stt'])), b.get('nguon', '') or '', b.get('chude', '') or c['ten'], b['dokho'], d])
    q = os.path.join(web, 'pdf', ma + '.pdf'); shutil.copy(p, q)
    S.append({'ma': ma, 'mon': MON[ma[-2:]], 'luyen': luyen, 'trang': n, 'bai': sum(c['bai'] for c in ch), 'byte': os.path.getsize(q), 'phan': ch})
json.dump(S, open(os.path.join(web, 'sach.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
open(os.path.join(web, 'tim.json'), 'w', encoding='utf-8').write('[\n' + ',\n'.join(json.dumps(t, ensure_ascii=False) for t in T) + '\n]')
for s in S: print(s['ma'], s['trang'], 'trang', s['bai'], 'bài', round(s['byte'] / 1e6, 2), 'MB', [c['trang'] for c in s['phan']][:6])
print('tổng', sum(s['trang'] for s in S), 'trang', sum(s['bai'] for s in S), 'bài; chỉ mục', len(T), 'bài')
