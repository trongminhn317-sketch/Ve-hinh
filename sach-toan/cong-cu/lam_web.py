# -*- coding: utf-8 -*-
"""lam_web.py <thư mục JSON của lam_sach> <thư mục web>: chia JSON của sách thành các tệp nhỏ cho trang Phòng học Toán."""
import json, sys, os
vao, ra = sys.argv[1], os.path.join(sys.argv[2], 'kho'); os.makedirs(ra, exist_ok=True)
ghi = lambda ten, d: open(os.path.join(ra, ten), 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
TEN = {'dl': 'Định lý', 'bd': 'Bổ đề', 'hq': 'Hệ quả', 'dn': 'Định nghĩa'}
import re
rut = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s)).strip()
muc, the = [], []
for ma in ('sh', 'ds', 'th', 'hh'):
    p = os.path.join(vao, ma + '.json')
    if not os.path.exists(p): continue
    d = json.load(open(p, encoding='utf-8')); chuong = []
    for c in d['chuong']:
        ghi('%s-%02d.json' % (ma, c['stt']), {'khoi': c['khoi'], 'bai': [{k: b[k] for k in ('ma', 'de', 'goi', 'giai', 'dap')} for b in c['bai']]})
        chuong.append({'stt': c['stt'], 'ten': c['ten'], 'bai': [{'ma': b['ma'], 'muc': b['muc'], 'nguon': b['nguon'] or '', 'chude': b['chude'] or ''} for b in c['bai']]})
        dem = 0
        for i, k in enumerate(c['khoi']):
            if k[0] not in TEN: continue
            dem += 1; nhan = rut(k[1]); m = re.search(r'\((.*)\)\s*$', nhan); cm = c['khoi'][i + 1][2] if i + 1 < len(c['khoi']) and c['khoi'][i + 1][0] == 'cm' else ''
            ten = m.group(1) if m else ''
            if not ten:
                b = re.search(r'<b>(.*?)</b>', k[2]); ten = rut(b.group(1)) if b else ''
                ten = ten[:1].upper() + ten[1:] or 'Phát biểu lại kết quả này'
            the.append({'id': '%s%d-%s%d' % (ma, c['stt'], k[0], dem), 'mon': ma, 'chuong': c['stt'], 'loai': TEN[k[0]], 'ten': ten, 'phat': k[2], 'cm': cm})
    muc.append({'ma': ma, 'ten': d['ten'], 'chuong': chuong})
ghi('muc-luc.json', muc); ghi('the.json', the)
print('môn', len(muc), 'bài', sum(len(c['bai']) for m in muc for c in m['chuong']), 'thẻ', len(the), 'thẻ không tên', sum(1 for t in the if not t['ten']))
