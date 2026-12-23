import sys, time, importlib, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import khung
from khung import DS
tep, tu, xem = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 0, int(sys.argv[3]) if len(sys.argv) > 3 else 2
importlib.import_module(tep); ma = tep.rstrip('0123456789')
for i, d in enumerate(DS[ma]):
    if i < tu: continue
    t = time.time(); B = khung.sinh(d, '%s%d' % (ma, i)); print('=' * 20, i, d['ten'], len(B), '%.1fs' % (time.time() - t))
    for j in range(xem):
        b = B[int((j + .5) / xem * len(B))]; print(b['de']); print(b['giai']); print('ĐS:', b['dap'], b.get('may')); print('-' * 40)
