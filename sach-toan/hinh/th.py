# -*- coding: utf-8 -*-
"""Hình của cuốn Tổ hợp: bảng ô vuông, quân cờ, đồ thị nhỏ. Ô (hàng i, cột j) đếm từ 0, hàng 0 ở trên."""
from hinh import *
import math
def H(t, r=6.0, c=6.0): return luu(Hinh(t, r, cao=c))
def vien(h, o, n, x0=0, day=1.1, dam=None):
    """vẽ biên của một hình gồm các ô o=[(hàng, cột)], n là số hàng của bảng; tô nếu có dam"""
    S = set(o)
    if dam: [h.o_vuong(x0 + j, n - 1 - i, dam) for i, j in S]
    for i, j in S:
        x, y = x0 + j, n - 1 - i
        for (a, b), (p, q) in (((i - 1, j), ((x, y + 1), (x + 1, y + 1))), ((i + 1, j), ((x, y), (x + 1, y))), ((i, j - 1), ((x, y), (x, y + 1))), ((i, j + 1), ((x + 1, y), (x + 1, y + 1)))):
            if (a, b) not in S: h.doan(complex(*p), complex(*q), day=day)
    return h
def bang(h, m, n, x0=0, day=.3):
    for i in range(m + 1): h.doan(complex(x0, i), complex(x0 + n, i), 'xam', day)
    for j in range(n + 1): h.doan(complex(x0 + j, 0), complex(x0 + j, m), 'xam', day)
    return h
def doc(s): return [r for r in s.strip().split('\n')]
def manh(s):
    """đọc cách phủ viết bằng chữ cái -> dict chữ: các ô"""
    D = {}
    for i, r in enumerate(doc(s)):
        for j, c in enumerate(r.strip()):
            if c != '.': D.setdefault(c, []).append((i, j))
    return D

# ===== Chương 10
h = H('quan4', 7.2, 2.2); T = [(0, 0), (0, 1), (0, 2), (1, 1)]; L = [(0, 0), (1, 0), (1, 1), (1, 2)]; O4 = [(0, 0), (0, 1), (1, 0), (1, 1)]; L3 = [(0, 0), (1, 0), (1, 1)]; D2 = [(1, 0), (1, 1)]
for o, x in ((D2, 0), (L3, 3.5), (T, 7), (L, 11.5), (O4, 16)):
    for i, j in o: h.dagiac(*[complex(x + j + a, 1 - i + b) for a, b in ((0, 0), (1, 0), (1, 1), (0, 1))], day=.35)
    vien(h, o, 2, x)
# bảng 8x8 bỏ ô (2,2), lát bằng thanh 1x3
def thanh():
    h = H('thanh13', 5.0, 5.0); n = 8; bang(h, 8, 8); O = []
    O += [[(5, j), (6, j), (7, j)] for j in range(8)] + [[(i, 5), (i, 6), (i, 7)] for i in range(5)]
    O += [[(0, 0), (0, 1), (0, 2)], [(1, 0), (1, 1), (1, 2)], [(0, 3), (1, 3), (2, 3)], [(0, 4), (1, 4), (2, 4)], [(3, 2), (3, 3), (3, 4)], [(4, 2), (4, 3), (4, 4)], [(2, 0), (3, 0), (4, 0)], [(2, 1), (3, 1), (4, 1)]]
    S = [o for x in O for o in x]; assert len(S) == 63 and len(set(S)) == 63 and (2, 2) not in S
    h.o_vuong(2, 5, 70); [vien(h, x, 8, day=.9) for x in O]
thanh()
def bacmot():
    h = H('chuL8', 4.6, 4.6); bang(h, 8, 8); h.doan(4 + 0j, 4 + 8j, day=1).doan(4j, 8 + 4j, day=1); vien(h, [(i, j) for i in range(8) for j in range(8)], 8); h.o_vuong(6, 6, 75); vien(h, [(3, 3), (4, 3), (4, 4)], 8, dam=25)
bacmot()
def vong8():
    h = H('vong88', 4.8, 4.8); n = 8
    for i in range(8):
        for j in range(8):
            if (i + j) % 2: h.o_vuong(j, i, 14)
    bang(h, 8, 8); V = [(0, j) for j in range(8)]
    for i in range(1, 8): V += [(i, j) for j in (range(7, 0, -1) if i % 2 else range(1, 8))]
    V += [(i, 0) for i in range(7, 0, -1)]; assert len(set(V)) == 64
    for a, b in zip(V, V[1:] + V[:1]): assert abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1; h.doan(complex(a[1] + .5, 7.5 - a[0]), complex(b[1] + .5, 7.5 - b[0]), day=.9)
vong8()
PHU7 = '''AAGFFDD
AGGFLDE
JJKLLEE
IJKKPCC
IIMMPPC
HHMNOBB
H.NNOOB'''
def phu7():
    h = H('phuL7', 4.6, 4.6); M = manh(PHU7); assert len(M) == 16 and all(len(v) == 3 for v in M.values()) and {(i, j) for i in range(7) for j in range(7) if (i + j) % 2 == 0} <= {o for v in M.values() for o in v}
    for i in range(7):
        for j in range(7):
            if (i + j) % 2 == 0: h.o_vuong(j, 6 - i, 25)
    bang(h, 7, 7); [vien(h, v, 7, day=1.1) for v in M.values()]
phu7()
def them2():
    # từ n x n (n=7) lên (n+2) x (n+2)
    n = 7; N = 9; h = H('phuL-them', 5.2, 5.2)
    for i in range(N):
        for j in range(N):
            if (i + j) % 2 == 0 and (i >= n or j >= n): h.o_vuong(j, N - 1 - i, 25)
    bang(h, N, N); vien(h, [(i, j) for i in range(n) for j in range(n)], N); K = []
    for k in range(0, n - 3, 2): K.append([(n, k), (n, k + 1), (n + 1, k), (n + 1, k + 1)])
    for k in range(0, n - 1, 2): K.append([(k, n), (k, n + 1), (k + 1, n), (k + 1, n + 1)])
    Q = []
    for o in K:
        den = [x for x in o if (x[0] + x[1]) % 2 == 0]; tr = [x for x in o if x not in den]; Q.append(den + tr[:1])
    Q += [[(n, n - 3), (n + 1, n - 3), (n + 1, n - 2)], [(n, n - 2), (n, n - 1), (n + 1, n - 1)], [(n - 1, n), (n - 1, n + 1), (n, n)], [(n, n + 1), (n + 1, n + 1), (n + 1, n)]]
    S = [x for o in Q for x in o]; assert len(S) == len(set(S)) and len(Q) == n + 2 and all((i < n and j < n) or (i, j) in S for i in range(N) for j in range(N) if (i + j) % 2 == 0)
    [vien(h, o, N, day=1) for o in Q]
them2()
def moc():
    h = H('moc', 8.4, 2.9); A = [(0, 0), (0, 1), (0, 2), (1, 0), (1, 2), (2, 0)]
    def ve(o, x, dam=None):
        for i, j in o: h.dagiac(*[complex(x + j + a, 3 - i + b) for a, b in ((0, 0), (1, 0), (1, 1), (0, 1))], day=.35)
        if dam: [h.o_vuong(x + j, 3 - i, dam) for i, j in o]
        vien(h, o, 4, x)
    ve(A, 0); ve([(0, 0), (0, 1), (0, 2), (1, 0), (1, 2), (2, 0)], 5, 16)
    B1 = [(i, j) for i in range(3) for j in range(4) if (i, j) not in A]; ve(B1, 5)
    U2 = [(0, 0), (0, 1), (0, 2), (1, 0), (1, 1), (1, 2), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3)]
    for a in (0,):
        # tìm cách tách hình thứ hai thành hai móc
        def bien(o):
            R = []
            for l in range(2):
                for q in range(4):
                    r = []
                    for x, y in o:
                        if l: y = -y
                        for _ in range(q): x, y = -y, x
                        r.append((x, y))
                    R.append(r)
            return R
        tim = None
        for o in bien(A):
            for dx_ in range(-3, 7):
                for dy_ in range(-3, 7):
                    p = {(x + dx_, y + dy_) for x, y in o}
                    if p <= set(U2):
                        q = set(U2) - p; q0 = min(q); z = {(x - q0[0], y - q0[1]) for x, y in q}
                        for o2 in bien(A):
                            m = min(o2)
                            if {(x - m[0], y - m[1]) for x, y in o2} == z: tim = (sorted(p), sorted(q))
        assert tim
    ve(tim[0], 11, 16); ve(tim[1], 11)
moc()
def moser():
    A = 0j; r = math.sqrt(3); g = math.asin(1 / (2 * r)) ; u = 1j
    def thoi(t): e = cmath.exp(1j * t); return e * cmath.exp(-1j * math.pi / 6), e * cmath.exp(1j * math.pi / 6), e * r
    B, C, D = thoi(-math.pi / 2 - g); E, F, G = thoi(-math.pi / 2 + g); [bangnhau(kc(*z), 1) for z in ((A, B), (A, C), (B, C), (B, D), (C, D), (A, E), (A, F), (E, F), (E, G), (F, G), (D, G))]
    H('moser', 4.6, 4.6).cacdoan((A, B), (A, C), (B, C), (B, D), (C, D), (A, E), (A, F), (E, F), (E, G), (F, G), (D, G)).diem(A=(A, 90), B=(B, 180), C=(C, 0), D=(D, -120), E=(E, 180), F=(F, 0), G=(G, -60))
def bangnhau(a, b): assert abs(a - b) < 1e-9, (a, b)
moser()
