# -*- coding: utf-8 -*-
"""Hàm dùng chung cho các dạng Hình học: căn thức, điểm toạ độ hữu tỉ, đường thẳng, đường tròn, vẽ hình.
Tệp này không đăng kí dạng nào nên các tệp hh*.py được phép import."""
from khung import *
import hinh as hi
import cmath

# ----- căn thức: số dạng c*sqrt(m), c hữu tỉ, m không có ước chính phương -----
def ct(x):
    """căn bậc hai của số hữu tỉ x >= 0, trả về (c, m)"""
    x = F(x)
    if x == 0: return F(0), 1
    k, m = can2(x.numerator * x.denominator); return F(k, x.denominator), m
def tc(c, m=1):
    c = F(c)
    if c == 0: return '0'
    if m == 1: return ps(c)
    s = '-' if c < 0 else ''; p, q = abs(c.numerator), c.denominator; t = ('' if p == 1 else so(p)) + '\\sqrt{%s}' % so(m)
    return s + ('\\dfrac{%s}{%s}' % (t, so(q)) if q > 1 else t)
def mc(c, m=1):
    c = F(c)
    return str(c) if m == 1 or c == 0 else ('' if c == 1 else '-' if c == -1 else '%s*' % c) + 'sqrt(%d)' % m
def cn(x): return tc(*ct(x))          # LaTeX của căn x
def mcn(x): return mc(*ct(x))         # cho máy
def fl(c, m=1): return float(c) * math.sqrt(m)
def gan(x, y, e=1e-7): assert abs(x - y) < e * max(1, abs(x), abs(y)), (x, y)
def ps_(x): x = F(x); return '\\left(%s\\right)' % ps(x) if x < 0 and x.denominator > 1 else '(%s)' % ps(x) if x < 0 else ps(x)

# ----- điểm, đường thẳng, đường tròn -----
def td(P): return '(%s;%s)' % (ps(F(P[0])), ps(F(P[1]))) if all(F(t).denominator == 1 for t in P) else '\\left(%s;%s\\right)' % (ps(F(P[0])), ps(F(P[1])))
def mtd(P): return '(%s;%s)' % (F(P[0]), F(P[1]))
def z_(P): return complex(float(P[0]), float(P[1]))
def tru2(P, Q): return (F(P[0]) - F(Q[0]), F(P[1]) - F(Q[1]))
def vh(u, v): return u[0] * v[0] + u[1] * v[1]
def kc2(P, Q): u = tru2(P, Q); return vh(u, u)
def gon(a, b, c):
    """đưa ax+by+c=0 về hệ số nguyên tố cùng nhau, hệ số đầu dương"""
    a, b, c = F(a), F(b), F(c); m = math.lcm(a.denominator, b.denominator, c.denominator); a, b, c = int(a * m), int(b * m), int(c * m); g = gcd(gcd(a, b), c) or 1
    if a < 0 or a == 0 and b < 0: g = -g
    return a // g, b // g, c // g
def qua2(P, Q): return gon(Q[1] - P[1], P[0] - Q[0], -(P[0] * (Q[1] - P[1]) + P[1] * (P[0] - Q[0])))
def tdt(d): return da((d[0], 'x'), (d[1], 'y'), (d[2], '')) + '=0'
def giaod(d, e):
    D = d[0] * e[1] - d[1] * e[0]
    return None if D == 0 else (F(d[1] * e[2] - e[1] * d[2], D), F(d[2] * e[0] - e[2] * d[0], D))
def chanv(P, d): t = F(d[0] * P[0] + d[1] * P[1] + d[2], d[0] ** 2 + d[1] ** 2); return (P[0] - t * d[0], P[1] - t * d[1])
def bp1(v, h): h = F(h); return v + '^2' if h == 0 else '(%s%s%s)^2' % (v, '-' if h > 0 else '+', ps(abs(h))) if h.denominator == 1 else '\\left(%s%s%s\\right)^2' % (v, '-' if h > 0 else '+', ps(abs(h)))
def tdtr(I, R2): return '%s+%s=%s' % (bp1('x', I[0]), bp1('y', I[1]), ps(F(R2)))
def tamO(A, B, C):
    a, b, c = kc2(A, (0, 0)), kc2(B, (0, 0)), kc2(C, (0, 0)); d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]))
    return (F(a * (B[1] - C[1]) + b * (C[1] - A[1]) + c * (A[1] - B[1]), d), F(a * (C[0] - B[0]) + b * (A[0] - C[0]) + c * (B[0] - A[0]), d))
def s2(A, B, C): return (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])   # hai lần diện tích có dấu
def heso(x, v):   # 3x, -x, x ; để viết tổ hợp
    return mono(F(x), v)

# ----- vẽ -----
def ve(rong=5.4, cao=4.8, chu=''): return Hinh('h', rong=rong, cao=cao, chu=chu)
def truc(h, P, le=.8):
    """kẻ hai trục toạ độ mờ phủ vùng chứa các điểm P (số phức)"""
    xs = [z.real for z in P] + [0]; ys = [z.imag for z in P] + [0]; d = max(max(xs) - min(xs), max(ys) - min(ys)) * .06 * le
    h.doan(complex(min(xs) - d, 0), complex(max(xs) + d, 0), 'xam', .3); h.doan(complex(0, min(ys) - d), complex(0, max(ys) + d), 'xam', .3); return h
def keo(h, a, b, t0=.12, t1=.12, **k): return h.doan(a + (a - b) * t0, b + (b - a) * t1, **k)
def dt_hop(d, P, le=.05):
    """đoạn của đường thẳng d (hệ số) nằm trong hộp chứa các điểm P"""
    xs = [z.real for z in P]; ys = [z.imag for z in P]; w = max(max(xs) - min(xs), max(ys) - min(ys)) * le; x0, x1, y0, y1 = min(xs) - w, max(xs) + w, min(ys) - w, max(ys) + w; a, b, c = map(float, d); R = []
    if b: R += [complex(x, -(a * x + c) / b) for x in (x0, x1)]
    if a: R += [complex(-(b * y + c) / a, y) for y in (y0, y1)]
    R = [z for z in R if x0 - 1e-9 <= z.real <= x1 + 1e-9 and y0 - 1e-9 <= z.imag <= y1 + 1e-9]; R.sort(key=lambda z: (z.real, z.imag))
    if len(R) < 2 or abs(R[0] - R[-1]) < 1e-9: return None
    L, D = abs(R[0] - R[-1]), abs(complex(x1 - x0, y1 - y0)); m, v = (R[0] + R[-1]) / 2, (R[-1] - R[0]) / L; return (R[0], R[-1]) if L > .45 * D else (m - v * .225 * D, m + v * .225 * D)
def tg_canh(a, b, c):
    """dựng tam giác từ ba cạnh BC=a, CA=b, AB=c: B=0, C=a, A phía trên"""
    x = (a * a + c * c - b * b) / (2 * a); return complex(x, math.sqrt(max(0, c * c - x * x))), 0j, complex(a, 0)

def xong(de, G, h=None, kq=None, dap=None, may=None, thu=None, khoa=None):
    """gói một bài: hình đứng đầu lời giải, đáp số từ kq = [(tên, (c, m) hoặc số)]"""
    if h and h.sat(): return
    if kq is not None:
        kq = [(u, v if isinstance(v, tuple) else (F(v), 1)) for u, v in kq]; dap = dap or ', '.join('$%s=%s$' % (u, tc(*v)) for u, v in kq) + '.'; may = may or {'hoi': '; '.join(u.replace('\\dfrac{AI}{ID}', 'AI/ID').replace('\\', '') for u, _ in kq), 'dap': [mc(*v) for _, v in kq]}
    b = {'de': de, 'giai': ('@@0\n\n' if h else '') + buoc(*G, thu=thu), 'dap': dap}
    if may: b['may'] = may
    if h: b['hinh'] = [h]
    if khoa: b['khoa'] = khoa
    return b
