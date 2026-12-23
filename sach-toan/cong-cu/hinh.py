# -*- coding: utf-8 -*-
"""Dựng hình bằng toạ độ (số phức) và xuất ra TikZ + SVG từ cùng một mô tả.
Các hàm kiểm (thang, dongvien, vuong, ...) dùng để kiểm số tính chất trước khi in."""
import cmath, math, os
EPS = 1e-7
def P(x, y): return complex(x, y)
def kc(a, b): return abs(a - b)
def tich(a, b): return (a.conjugate() * b).real       # vô hướng
def cheo(a, b): return (a.conjugate() * b).imag       # có hướng
def tdiem(a, b): return (a + b) / 2
def chia(a, b, t): return a + (b - a) * t
def giao(a, b, c, d):
    u, v = b - a, d - c
    k = cheo(u, v)
    if abs(k) < 1e-12: raise ValueError('hai đường song song')
    return a + u * (cheo(c - a, v) / k)
def chan(p, a, b):
    u = b - a
    return a + u * (tich(u, p - a) / tich(u, u))
def dx(p, a, b): return 2 * chan(p, a, b) - p            # đối xứng qua đường
def dxd(p, o): return 2 * o - p
def tamngoai(a, b, c):
    m, n = tdiem(a, b), tdiem(a, c)
    return giao(m, m + (b - a) * 1j, n, n + (c - a) * 1j)
def tructam(a, b, c): return giao(a, a + (c - b) * 1j, b, b + (c - a) * 1j)
def trongtam(a, b, c): return (a + b + c) / 3
def tamnoi(a, b, c):
    x, y, z = kc(b, c), kc(c, a), kc(a, b)
    return (x * a + y * b + z * c) / (x + y + z)
def tambang(a, b, c):   # đối diện a
    x, y, z = kc(b, c), kc(c, a), kc(a, b)
    return (-x * a + y * b + z * c) / (-x + y + z)
def phangiac(a, b, c):   # chân phân giác trong từ a trên bc
    y, z = kc(c, a), kc(a, b)
    return (y * b + z * c) / (y + z)
def dt_tron(a, b, o, r):   # giao đường ab với đường tròn (o,r): hai điểm theo chiều a->b
    h = chan(o, a, b); d = kc(h, o)
    if d > r + 1e-9: raise ValueError('không cắt')
    t = math.sqrt(max(0, r * r - d * d)); u = (b - a) / abs(b - a)
    return h - t * u, h + t * u
def giao2(a, p, o):   # đường qua a (thuộc (o)) và p cắt lại (o)
    h = chan(o, a, p); return 2 * h - a
def tron_tron(o1, r1, o2, r2):
    d = kc(o1, o2); x = (d * d + r1 * r1 - r2 * r2) / (2 * d)
    h = math.sqrt(max(0, r1 * r1 - x * x)); u = (o2 - o1) / d
    m = o1 + x * u
    return m + h * u * 1j, m - h * u * 1j
def tieptuyen(p, o, r):  # hai tiếp điểm kẻ từ p
    d = kc(p, o); L = math.sqrt(d * d - r * r)
    return tron_tron(o, r, p, L)
def nghichdao(p, o, r): return o + (p - o) * (r * r / abs(p - o) ** 2)
def goc(a, o, b): return abs(cmath.phase((a - o) / (b - o)))   # radian
def do(x): return x * 180 / math.pi
def cungtron(o, r, deg): return o + r * cmath.exp(1j * math.radians(deg))
# ---- kiểm
def _ok(v, ten, s=1.0):
    if abs(v) > 1e-6 * max(1.0, s): raise AssertionError(f'{ten}: sai số {v}')
def thang(a, b, c, ten='thẳng hàng'): _ok(cheo(b - a, c - a), ten, kc(a, b) * kc(a, c))
def dongvien(a, b, c, d, ten='đồng viên'):
    q = ((a - c) / (b - c)) / ((a - d) / (b - d)); _ok(q.imag, ten, abs(q))
def vuong(a, b, c, d, ten='vuông góc'): _ok(tich(b - a, d - c), ten, kc(a, b) * kc(c, d))
def songsong(a, b, c, d, ten='song song'): _ok(cheo(b - a, d - c), ten, kc(a, b) * kc(c, d))
def bang(x, y, ten='bằng nhau'): _ok(x - y, ten, abs(x) + abs(y))
def dongquy(a, b, c, d, e, f, ten='đồng quy'):
    k = giao(a, b, c, d); thang(e, f, k, ten)

class Hinh:
    def __init__(s, ten, rong=7.0, chu=None, cao=9.0):
        s.ten = ten; s.rong = rong; s.cao = cao; s.obj = []; s.nhan = []; s.chu = chu or ''; s.khung = []
    def _k(s, *z): s.khung += list(z)
    def doan(s, a, b, kieu='', day=0.6): s.obj.append(('L', [a, b], kieu, day)); s._k(a, b); return s
    def cacdoan(s, *cap, kieu='', day=0.6):
        for a, b in cap: s.doan(a, b, kieu, day)
        return s
    def dagiac(s, *p, kieu='', day=0.9, to=None): s.obj.append(('G', list(p), kieu, day, to)); s._k(*p); return s
    def to(s, *p, dam=22): s.obj.append(('F', list(p), dam)); s._k(*p); return s   # tô đa giác, dam: 0..100
    def o_vuong(s, x, y, dam=22): return s.to(x + y * 1j, x + 1 + y * 1j, x + 1 + (y + 1) * 1j, x + (y + 1) * 1j, dam=dam)
    def viet(s, z, chu, co='small'): s.obj.append(('X', z, str(chu), co)); s._k(z); return s   # chữ đặt tại z, không có chấm
    def luoi(s, a, b, day=.35, kieu=''):
        for x in range(a + 1): s.doan(complex(x, 0), complex(x, b), kieu, day)
        for y in range(b + 1): s.doan(complex(0, y), complex(a, y), kieu, day)
        return s
    def duong(s, a, b, t0=0.15, t1=0.15, kieu='', day=0.6):
        return s.doan(a - (b - a) * t0, b + (b - a) * t1, kieu, day)
    def tron(s, o, r, kieu='', day=0.7, tinh=True):
        s.obj.append(('C', o, r, kieu, day))
        if tinh: s._k(o + r, o - r, o + 1j * r, o - 1j * r)
        return s
    def tron3(s, a, b, c, **k):
        o = tamngoai(a, b, c); return s.tron(o, kc(o, a), **k)
    def cung(s, o, r, d0, d1, kieu='', day=0.7):
        s.obj.append(('A', o, r, d0, d1, kieu, day)); return s
    def vg(s, a, o, b, c=0.22):   # kí hiệu góc vuông tại o
        s.obj.append(('V', a, o, b, c)); return s
    def gocdau(s, a, o, b, r=0.5, n=1):
        p0 = cmath.phase(a - o); p1 = cmath.phase(b - o)
        d = (p1 - p0) % (2 * math.pi)
        if d > math.pi: p0, p1 = p1, p0; d = 2 * math.pi - d
        for i in range(n): s.obj.append(('A', o, ('px', r + 0.09 * i), math.degrees(p0), math.degrees(p0 + d), '', 0.5))
        return s
    def vach(s, a, b, n=1):
        s.obj.append(('T', a, b, n)); return s
    def diem(s, **kw):
        """tên=(điểm, hướng độ hoặc None)"""
        for k, v in kw.items():
            if isinstance(v, tuple): z, h = v
            else: z, h = v, None
            s.nhan.append((k, z, h)); s._k(z)
        return s
    # ------- xuất
    def _ty(s):
        xs = [z.real for z in s.khung]; ys = [z.imag for z in s.khung]
        w = max(xs) - min(xs) or 1
        h = max(ys) - min(ys) or 1
        k = min(s.rong / w, s.cao / h)
        return min(xs), min(ys), max(xs), max(ys), k
    @staticmethod
    def _ten(k):
        k = k.replace('_p', "'")
        base = k.rstrip("'0123456789"); so = ''.join(c for c in k[len(base):] if c.isdigit()); ph = "'" * k.count("'")
        gr = {'omega': r'\omega', 'Gamma': r'\Gamma', 'gamma': r'\gamma'}
        b = gr.get(base, base)
        return b, so, ph
    def _huong(s, z, h, k):
        if h is not None: return h
        # tránh các nét đi qua điểm: chọn hướng cách xa mọi hướng nét nhất
        hs = []
        for o in s.obj:
            if o[0] in ('L', 'G'):
                p = o[1]; m = len(p)
                for i in range(m if o[0] == 'G' else m - 1):
                    a, b = p[i], p[(i + 1) % m]
                    if abs(b - a) < 1e-9: continue
                    t = tich(b - a, z - a) / abs(b - a) ** 2
                    if -1e-6 <= t <= 1 + 1e-6 and abs(a + (b - a) * t - z) < 1e-6 * max(1, abs(b - a)):
                        if t > 1e-6: hs.append(do(cmath.phase(a - z)))
                        if t < 1 - 1e-6: hs.append(do(cmath.phase(b - z)))
            elif o[0] == 'C':
                c, r = o[1], o[2]
                if abs(abs(z - c) - r) < 1e-6 * max(1, r):
                    g = do(cmath.phase(z - c)); hs += [g + 90, g - 90, g + 180]
        if not hs: return 45
        hs = sorted(x % 360 for x in hs); best = (-1, 45)
        for i in range(len(hs)):
            a, b = hs[i], hs[(i + 1) % len(hs)] + (360 if i == len(hs) - 1 else 0)
            if b - a > best[0]: best = (b - a, (a + b) / 2)
        return best[1]
    def sat(s, r=0.27):
        """True nếu hai tên điểm (hoặc tên điểm và chấm khác) chồng lên nhau trên hình in"""
        k = s._ty()[4]; P = [(z * k, z * k + 0.30 * cmath.exp(1j * math.radians(s._huong(z, h, k)))) for _, z, h in s.nhan]
        for i, (a, x) in enumerate(P):
            for b, y in P[:i]:
                if abs(x - y) < r or abs(a - y) < .17 or abs(b - x) < .17 or abs(a - b) < .15: return True
        return False
    def tikz(s):
        x0, y0, x1, y1, k = s._ty()
        f = lambda z: '(%.3f,%.3f)' % ((z.real - x0) * k, (z.imag - y0) * k)
        st = {'': '', 'dut': 'dashed,', 'cham': 'dotted,', 'dam': 'line width=1.1pt,', 'xam': 'gray,'}
        o = ['\\begin{tikzpicture}[line cap=round,line join=round]']
        lx, ly = (0.75, 0.65) if s.nhan else (0.1, 0.1)   # không có tên điểm thì không cần lề
        o.append('\\clip (-%.2f,-%.2f) rectangle (%.3f,%.3f);' % (lx, ly, (x1 - x0) * k + lx, (y1 - y0) * k + ly))
        for q in s.obj:
            if q[0] == 'L': o.append('\\draw[%sline width=%.1fpt] %s -- %s;' % (st[q[2]], q[3], f(q[1][0]), f(q[1][1])))
            elif q[0] == 'G':
                o.append('\\draw[%sline width=%.1fpt%s] %s -- cycle;' % (st[q[2]], q[3], ',fill=black!8' if q[4] else '', ' -- '.join(map(f, q[1]))))
            elif q[0] == 'F': o.append('\\fill[black!%d] %s -- cycle;' % (q[2], ' -- '.join(map(f, q[1]))))
            elif q[0] == 'X': o.append('\\node[inner sep=0pt] at %s {\\%s$%s$};' % (f(q[1]), q[3], q[2]))
            elif q[0] == 'C': o.append('\\draw[%sline width=%.1fpt] %s circle (%.3f);' % (st[q[3]], q[4], f(q[1]), q[2] * k))
            elif q[0] == 'A':
                r = q[2][1] if isinstance(q[2], tuple) else q[2] * k
                a0 = math.radians(q[3]); c = f(q[1])
                zx = (q[1].real - x0) * k + r * math.cos(a0); zy = (q[1].imag - y0) * k + r * math.sin(a0)
                o.append('\\draw[%sline width=%.1fpt] (%.3f,%.3f) arc (%.2f:%.2f:%.3f);' % (st[q[5]], q[6], zx, zy, q[3], q[4], r))
            elif q[0] == 'V':
                a, c, b, d = q[1:]; u = (a - c) / abs(a - c) * d / k; v = (b - c) / abs(b - c) * d / k
                o.append('\\draw[line width=0.5pt] %s -- %s -- %s;' % (f(c + u), f(c + u + v), f(c + v)))
            elif q[0] == 'T':
                a, b, n = q[1:]; m = (a + b) / 2; u = (b - a) / abs(b - a) / k; w = u * 1j * 0.11
                for i in range(n):
                    t = m + u * 0.08 * (i - (n - 1) / 2)
                    o.append('\\draw[line width=0.6pt] %s -- %s;' % (f(t - w), f(t + w)))
        for ten, z, h in s.nhan:
            g = s._huong(z, h, k); b, so, ph = s._ten(ten)
            lab = '$' + b + ('_{%s}' % so if so else '') + ph + '$'
            o.append('\\fill %s circle (1.3pt);' % f(z))
            o.append('\\node at ($%s+(%.1f:0.30)$) {\\small %s};' % (f(z), g, lab))
        o.append('\\end{tikzpicture}')
        return '\n'.join(o)
    def svg(s):
        x0, y0, x1, y1, k = s._ty(); k *= 46; p = 34 if s.nhan else 6
        X = lambda z: (z.real - x0) * k + p
        Y = lambda z: (y1 - z.imag) * k + p
        W, Hh = (x1 - x0) * k + 2 * p, (y1 - y0) * k + 2 * p
        st = {'': '', 'dut': ' stroke-dasharray="6 5"', 'cham': ' stroke-dasharray="1.5 4"', 'dam': '', 'xam': ' opacity=".55"'}
        o = ['<svg class="hinh" viewBox="0 0 %.0f %.0f" role="img" aria-label="%s" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' % (W, Hh, s.chu or 'Hình vẽ')]
        for q in s.obj:
            if q[0] == 'L': o.append('<path d="M%.1f %.1fL%.1f %.1f" stroke-width="%.1f"%s/>' % (X(q[1][0]), Y(q[1][0]), X(q[1][1]), Y(q[1][1]), q[3] * 2.1, st[q[2]]))
            elif q[0] == 'G': o.append('<path d="M%sZ" stroke-width="%.1f"%s%s/>' % ('L'.join('%.1f %.1f' % (X(z), Y(z)) for z in q[1]), q[3] * 2.1, st[q[2]], ' fill="currentColor" fill-opacity=".07"' if q[4] else ''))
            elif q[0] == 'F': o.append('<path d="M%sZ" stroke="none" fill="currentColor" fill-opacity="%.2f"/>' % ('L'.join('%.1f %.1f' % (X(z), Y(z)) for z in q[1]), q[2] / 100))
            elif q[0] == 'X': o.append('<text x="%.1f" y="%.1f" stroke="none" fill="currentColor" font-family="KaTeX_Main,Times New Roman,serif" font-size="%d" text-anchor="middle" dominant-baseline="central">%s</text>' % (X(q[1]), Y(q[1]), {'small': 17, 'footnotesize': 15, 'scriptsize': 13, 'normalsize': 19}[q[3]], q[2].replace('-', '−')))
            elif q[0] == 'C': o.append('<circle cx="%.1f" cy="%.1f" r="%.1f" stroke-width="%.1f"%s/>' % (X(q[1]), Y(q[1]), q[2] * k, q[4] * 2.1, st[q[3]]))
            elif q[0] == 'A':
                r = q[2][1] * 46 if isinstance(q[2], tuple) else q[2] * k
                a0, a1 = math.radians(q[3]), math.radians(q[4]); cx, cy = X(q[1]), Y(q[1])
                o.append('<path d="M%.1f %.1fA%.1f %.1f 0 %d 0 %.1f %.1f" stroke-width="%.1f"%s/>' % (cx + r * math.cos(a0), cy - r * math.sin(a0), r, r, 1 if (q[4] - q[3]) % 360 > 180 else 0, cx + r * math.cos(a1), cy - r * math.sin(a1), q[6] * 2.1, st[q[5]]))
            elif q[0] == 'V':
                a, c, b, d = q[1:]; u = (a - c) / abs(a - c) * d * 46 / k; v = (b - c) / abs(b - c) * d * 46 / k
                o.append('<path d="M%.1f %.1fL%.1f %.1fL%.1f %.1f" stroke-width="1.1"/>' % (X(c + u), Y(c + u), X(c + u + v), Y(c + u + v), X(c + v), Y(c + v)))
            elif q[0] == 'T':
                a, b, n = q[1:]; m = (a + b) / 2; u = (b - a) / abs(b - a) * 46 / k; w = u * 1j * 0.11
                for i in range(n):
                    t = m + u * 0.08 * (i - (n - 1) / 2)
                    o.append('<path d="M%.1f %.1fL%.1f %.1f" stroke-width="1.3"/>' % (X(t - w), Y(t - w), X(t + w), Y(t + w)))
        o.append('</g><g fill="currentColor" font-family="KaTeX_Math,KaTeX_Main,Times New Roman,serif" font-style="italic" font-size="19" text-anchor="middle">')
        for ten, z, h in s.nhan:
            g = math.radians(s._huong(z, h, k)); b, so, ph = s._ten(ten)
            gr = {r'\omega': 'ω', r'\Gamma': 'Γ', r'\gamma': 'γ'}
            x, y = X(z) + 16 * math.cos(g), Y(z) - 16 * math.sin(g) + 6
            o.append('<circle cx="%.1f" cy="%.1f" r="2.7"/>' % (X(z), Y(z)))
            o.append('<text x="%.1f" y="%.1f">%s%s%s</text>' % (x, y, gr.get(b, b), ph.replace("'", '′'), '<tspan font-size="13" dy="4" font-style="normal">%s</tspan>' % so if so else ''))
        o.append('</g></svg>')
        return ''.join(o)
KHO = {}
def luu(h): KHO[h.ten] = h; return h
