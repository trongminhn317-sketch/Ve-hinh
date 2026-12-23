# -*- coding: utf-8 -*-
"""Khung cho phần luyện kỹ năng: mỗi dạng là một hàm sinh bài có lời giải từng bước.
Hàm nhận (r, t): r là random.Random, t từ 0 đến 1 là mức khó tăng dần; trả về dict
  de, giai, dap (văn bản theo quy ước của doc_noi_dung.py), may (đáp số cho máy so, có thể bỏ),
  khoa (chuỗi để nhận ra bài trùng, mặc định là đề; cần khi các đề chỉ khác nhau ở hình)
hoặc None nếu bộ số không hợp. Mỗi hàm tự kiểm đáp số bằng cách tính khác rồi mới trả về.
Chuỗi mô tả của hàm là mục "Cách làm"."""
import random, math, re, os, sys
sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'cong-cu'))
from hinh import Hinh
from fractions import Fraction as F
from math import gcd, isqrt

DS = {'sh': [], 'ds': [], 'th': [], 'hh': []}

def dang(ma, ten, muc='dt', n=40):
    def w(f):
        DS[ma].append({'ten': ten, 'muc': muc, 'n': n, 'cach': re.sub(r'\n[ \t]+', '\n', (f.__doc__ or '').strip()), 'f': f}); return f
    return w

def sinh(d, hat):
    """sinh đủ d['n'] bài khác nhau, khó dần"""
    r = random.Random(hat); ra = []; da_co = set(); n = d['n']; hong = 0
    while len(ra) < n:
        t = len(ra) / max(1, n - 1); b = d['f'](r, t)
        if b is None or b.get('khoa', b['de']) in da_co:
            hong += 1
            if hong > 40000: raise SystemExit('không sinh đủ: %s (%d/%d)' % (d['ten'], len(ra), n))
            continue
        da_co.add(b.get('khoa', b['de'])); ra.append(b)
    return ra

# ---------- số và chữ ----------
def so(n):
    s = str(abs(n))
    if len(s) > 4:
        k = len(s) % 3; s = '\\,'.join(([s[:k]] if k else []) + [s[i:i + 3] for i in range(k, len(s), 3)])
    return ('-' if n < 0 else '') + s
def ng(n): return '(' + so(n) + ')' if n < 0 else so(n)
def mono(c, v):
    if v == '': return so(c) if not isinstance(c, F) else ps(c)
    if c == 1: return v
    if c == -1: return '-' + v
    return (so(c) if not isinstance(c, F) else ps(c)) + v
def da(*ts):
    """da((3,'x'),(-5,'y'),(7,'')) -> 3x-5y+7"""
    s = ''
    for c, v in ts:
        if c == 0: continue
        m = mono(c, v); s += m if (not s or m.startswith('-')) else '+' + m
    return s or '0'
def ps(q, d=True):
    q = F(q)
    if q.denominator == 1: return so(q.numerator)
    return ('-' if q < 0 else '') + ('\\dfrac' if d else '\\frac') + '{%s}{%s}' % (so(abs(q.numerator)), so(q.denominator))
def tru(a): return ' - ' + so(a) if a >= 0 else ' + ' + so(-a)
def cong(a): return '+' + so(a) if a >= 0 else so(a)
def ke(ds, noi=', ', va=' và '):
    """liệt kê các công thức ngắn, mỗi cái một cặp $ để tự xuống dòng"""
    ds = ['$%s$' % (x if isinstance(x, str) else so(x)) for x in ds]
    return ds[0] if len(ds) == 1 else noi.join(ds[:-1]) + (va if va else noi) + ds[-1]
def cap(*x): return '(' + ';'.join(so(v) if isinstance(v, int) else v for v in x) + ')'
def hien(s, so_=None): return '$$' + s + ('\\tag{%s}' % so_ if so_ else '') + '$$'
def can(ds, so_=None): return '$$\\begin{aligned}\n' + ' \\\\\n'.join(ds) + '\n\\end{aligned}' + ('\\tag{%s}' % so_ if so_ else '') + '$$'
def bang(hang, cot=9):
    """hang: [(nhãn, [giá trị])]; tự cắt thành nhiều bảng nếu nhiều cột"""
    n = len(hang[0][1]); ra = []
    for i in range(0, n, cot):
        d = [ [h[0]] + [so(x) if isinstance(x, int) else x for x in h[1][i:i + cot]] for h in hang ]
        ra.append('$$\\begin{array}{c|%s}\n' % ('c' * (len(d[0]) - 1)) + ' \\\\ \\hline\n'.join(' & '.join(x) for x in d) + '\n\\end{array}$$')
    return '\n\n'.join(ra)
def buoc(*ds, thu=None):
    """(tiêu đề, nội dung) -> các bước đánh số"""
    o = ['**%d\\. %s.**%s%s' % (i + 1, a, '\n' if b.startswith('- ') else ' ', b) for i, (a, b) in enumerate(ds)]
    if thu: o.append('**Thử lại.** ' + thu)
    return '\n\n'.join(o)

# ---------- tổ hợp ----------
def C_(n, k): return 'C_{%d}^{%d}' % (n, k)
def A_(n, k): return 'A_{%d}^{%d}' % (n, k)
def lap(X): return '\\{%s\\}' % ';'.join(map(so, X))
def vc(n, k): return '%s=%s' % (C_(n, k), so(math.comb(n, k)))

# ---------- số học ----------
def uoc(n):
    n = abs(n); r = [d for d in range(1, isqrt(n) + 1) if n % d == 0]; return sorted(set(r + [n // d for d in r]))
def uoc2(n): u = uoc(n); return [-x for x in reversed(u)] + u
def pt(n):
    n = abs(n); d = {}; p = 2
    while p * p <= n:
        while n % p == 0: d[p] = d.get(p, 0) + 1; n //= p
        p += 1 if p == 2 else 2
    if n > 1: d[n] = d.get(n, 0) + 1
    return d
def ptt(n):
    d = pt(n); return '\\cdot '.join(so(p) + ('^{%d}' % e if e > 1 else '') for p, e in sorted(d.items())) if d else '1'
def ptn(n):
    n = abs(n); return '$%s$' % so(n) if n == 1 or nto(n) else '$%s=%s$' % (so(n), ptt(n))
def tap(x, S): return '$%s=%s$' % (x, so(S[0])) if len(S) == 1 else '$%s\\in\\{%s\\}$' % (x, ';'.join(map(so, S)))
def mu(p, e): return so(p) + ('^{%d}' % e if e != 1 else '')
def phi(n):
    for p in pt(n): n = n // p * (p - 1)
    return n
def nto(n): return n > 1 and all(n % d for d in range(2, isqrt(n) + 1))
NT = [p for p in range(2, 1000) if nto(p)]
def cap_mod(a, m):
    if m == 1: return 1
    k = 1; x = a % m
    while x != 1: x = x * a % m; k += 1
    return k
def vp(n, p):
    n = abs(n); k = 0
    while n and n % p == 0: n //= p; k += 1
    return k
def cphuong(n): return n >= 0 and isqrt(n) ** 2 == n
def m_(a, m): return '%s\\pmod{%s}' % (so(a), so(m))
def luythua(a, k, m, ten=None):
    """tính a^k mod m bằng bình phương liên tiếp; trả về (danh sách dòng, kết quả)"""
    ten = ten or ng(a); ds = []; x = a % m; e = 1; kq = None; giu = []
    while e <= k:
        if e == 1: pass
        else: x = x * x % m; ds.append('%s^{%d}&\\equiv %s' % (ten, e, m_(x, m)))
        if k & e: giu.append((e, x)); kq = x if kq is None else kq * x % m
        e *= 2
    if len(giu) > 1:
        giu = giu[::-1]; ds.append('%s^{%d}&=%s\\equiv %s\\equiv %s' % (ten, k, '\\cdot '.join('%s^{%d}' % (ten, e) if e > 1 else ten for e, _ in giu), '\\cdot '.join(so(v) for _, v in giu), m_(kq, m)))
    assert kq == pow(a, k, m); return ds, kq

# ---------- đại số ----------
def can2(D):
    """D = k^2*m, m không có ước chính phương"""
    k = 1; m = D; p = 2
    while p * p <= m:
        while m % (p * p) == 0: m //= p * p; k *= p
        p += 1
    return k, m
def ca(D):
    k, m = can2(D); return so(k) if m == 1 else ('' if k == 1 else so(k)) + '\\sqrt{%s}' % so(m)
def nghiem(a, b, c):
    """nghiệm thực của ax^2+bx+c=0 (hệ số nguyên): [(giá trị, chuỗi)] tăng dần"""
    if a < 0: a, b, c = -a, -b, -c
    D = b * b - 4 * a * c
    if D < 0: return []
    if D == 0: return [(F(-b, 2 * a), ps(F(-b, 2 * a)))]
    k, m = can2(D)
    if m == 1: return [(F(-b + e * k, 2 * a), ps(F(-b + e * k, 2 * a))) for e in (-1, 1)]
    g = gcd(gcd(abs(b), k), 2 * a); B, K, M = -b // g, k // g, 2 * a // g; r = ('' if K == 1 else so(K)) + '\\sqrt{%s}' % so(m); o = []
    for e in (-1, 1):
        if B: t = so(B) + ('+' if e > 0 else '-') + r
        else: t = ('' if e > 0 else '-') + r
        o.append((( -b + e * math.sqrt(D)) / (2 * a), t if M == 1 else ('-' if not B and e < 0 else '') + '\\dfrac{%s}{%s}' % (t.lstrip('-') if not B else t, so(M))))
    return o
def dt(h, x='x'):
    """đa thức từ hệ số [a0, a1, ...]"""
    return da(*[(c, '%s^{%d}' % (x, i) if i > 9 else '%s^%d' % (x, i) if i > 1 else x if i else '') for i, c in reversed(list(enumerate(h)))])
def gt(h, x):
    v = 0
    for c in reversed(h): v = v * x + c
    return v
def nhan(a, b):
    r = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b): r[i + j] += x * y
    return r
def chia(a, b):
    a = [F(x) for x in a]; q = [F(0)] * max(1, len(a) - len(b) + 1)
    for i in range(len(a) - len(b), -1, -1):
        q[i] = a[i + len(b) - 1] / b[-1]
        for j, y in enumerate(b): a[i + j] -= q[i] * y
    r = a[:len(b) - 1]
    f = lambda v: [int(x) if x.denominator == 1 else x for x in v]
    return f(q), f(r)
def hop(a, b):   # a(b(x))
    r = [0]
    for c in reversed(a): r = nhan(r, b); r[0] += c
    while len(r) > 1 and r[-1] == 0: r.pop()
    return r
def dg(s): return s if not (('+' in s[1:]) or ('-' in s[1:]) or s.startswith('-')) else '(' + s + ')'
def cg(s): return s if s.startswith('-') else '+' + s
