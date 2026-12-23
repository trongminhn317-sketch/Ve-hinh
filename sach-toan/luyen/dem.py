# đo thời gian từng dạng, chạy song song: python3 dem.py sh sh2 ...
import sys, time, importlib, os, multiprocessing as mp
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import khung
def mot(z):
    tep, i = z; importlib.import_module(tep); ma = tep.rstrip('0123456789'); d = khung.DS[ma][i]; t = time.time()
    try: B = khung.sinh(d, '%s-%s' % (ma, d['ten'])); return '%s %d %s: %d bài %.1fs' % (tep, i, d['ten'], len(B), time.time() - t)
    except BaseException as e: import traceback; return '%s %d %s: LỖI %s' % (tep, i, d['ten'], traceback.format_exc()[-600:])
if __name__ == '__main__':
    V = []
    for tep in sys.argv[1:]:
        r = os.popen("grep -c '^@dang' %s" % os.path.join(os.path.dirname(os.path.abspath(__file__)), tep + '.py')).read(); V += [(tep, i) for i in range(int(r))]
    with mp.Pool(8, maxtasksperchild=1) as P:
        for x in P.imap(mot, V, chunksize=1): print(x, flush=True)
