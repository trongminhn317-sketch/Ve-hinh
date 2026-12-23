# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Đại số, phần 3: cực trị, bất đẳng thức, phương trình."""
from khung import *

def nho_nhat(f, a, b, n=4000):
    """giá trị nhỏ nhất gần đúng của f trên [a;b]"""
    xs = [a + (b - a) * i / n for i in range(n + 1)]; i = min(range(n + 1), key=lambda i: f(xs[i])); u, v = xs[max(0, i - 1)], xs[min(n, i + 1)]
    for _ in range(80):
        p, q = u + (v - u) / 3, v - (v - u) / 3
        if f(p) < f(q): v = q
        else: u = p
    return f((u + v) / 2)
def gan(a, b): return abs(float(a) - float(b)) < 1e-5 * (1 + abs(float(b)))

@dang('ds', 'AM-GM và chọn điểm rơi', n=48)
def diemroi(r, t):
    r"""Muốn dùng AM-GM để tìm giá trị nhỏ nhất, phải tách sao cho hai việc cùng xảy ra: tích các số hạng là hằng số, và dấu bằng đạt được tại một điểm thoả mãn giả thiết.

    1. Đoán điểm rơi (thường là khi các biến bằng nhau hoặc ở đầu mút của điều kiện).
    2. Tách các số hạng để tại điểm rơi chúng bằng nhau.
    3. Áp dụng AM-GM cho đúng số lượng số hạng, rồi kiểm tra lại dấu bằng."""
    kieu = r.choice(['x+1/x', 'x+1/x2', 'x2+1/x', 'dk', 'dk', 'tich', 'tich', 'xyz', 'ab', 'xy2'] if t > .25 else ['x+1/x', 'x+1/x2', 'x2+1/x', 'dk', 'tich'])
    if kieu == 'x+1/x':
        a, x0 = r.randint(1, 9), r.randint(1, 6); h = r.choice([0, 0, r.randint(1, 5)]); b = a * x0 * x0; x1 = x0 + h; m = 2 * a * x0 + a * h; assert gan(nho_nhat(lambda x: a * x + b / (x - h), h + .01, h + 40), m); bt = '%s+\\dfrac{%d}{%s}' % (da((a, 'x')), b, 'x' if not h else 'x-%d' % h)
        g = buoc(('Áp dụng AM-GM', ('' if not h else '$x-%d>0$. Viết $A=%s+\\dfrac{%d}{x-%d}+%d$.\n' % (h, da((a, '(x-%d)' % h)), b, h, a * h)) + hien('A\\ge 2\\sqrt{%s\\cdot\\dfrac{%d}{%s}}%s=%d.' % (da((a, 'x' if not h else '(x-%d)' % h)), b, 'x' if not h else 'x-%d' % h, '' if not h else '+%d' % (a * h), m), 1)), ('Dấu bằng', 'Xảy ra khi $%s=\\dfrac{%d}{%s}$, tức $x=%d$ (thoả mãn).' % (da((a, 'x' if not h else '(x-%d)' % h)), b, 'x' if not h else 'x-%d' % h, x1)))
        return {'de': 'Cho $x>%d$. Tìm giá trị nhỏ nhất của $A=%s$.' % (h, bt), 'giai': g, 'dap': '$\\min A=%d$, đạt tại $x=%d$.' % (m, x1), 'may': {'hoi': 'Giá trị nhỏ nhất của A', 'dap': [m]}}
    if kieu == 'x+1/x2':
        c, x0 = r.randint(1, 5), r.randint(1, 5); a = 2 * c; b = c * x0 ** 3; m = 3 * c * x0; assert gan(nho_nhat(lambda x: a * x + b / x ** 2, .05, 40), m)
        return {'de': 'Cho $x>0$. Tìm giá trị nhỏ nhất của $A=%s+\\dfrac{%d}{x^2}$.' % (da((a, 'x')), b), 'giai': buoc(('Tách số hạng', 'Mẫu có $x^2$ nên cần hai số hạng chứa $x$: $A=%s+%s+\\dfrac{%d}{x^2}$.' % (da((c, 'x')), da((c, 'x')), b)), ('Áp dụng AM-GM cho ba số', hien('A\\ge 3\\sqrt[3]{%s\\cdot %s\\cdot\\dfrac{%d}{x^2}}=3\\sqrt[3]{%s}=%d.' % (da((c, 'x')), da((c, 'x')), b, so(c * c * b), m), 1)), ('Dấu bằng', 'Xảy ra khi $%s=\\dfrac{%d}{x^2}$, tức $x^3=%d$, $x=%d$.' % (da((c, 'x')), b, x0 ** 3, x0))), 'dap': '$\\min A=%d$, đạt tại $x=%d$.' % (m, x0), 'may': {'hoi': 'Giá trị nhỏ nhất của A', 'dap': [m]}}
    if kieu == 'x2+1/x':
        a, x0 = r.randint(1, 4), r.randint(1, 5); b = 2 * a * x0 ** 3; m = 3 * a * x0 * x0; assert gan(nho_nhat(lambda x: a * x * x + b / x, .05, 40), m)
        return {'de': 'Cho $x>0$. Tìm giá trị nhỏ nhất của $A=%s+\\dfrac{%d}x$.' % (da((a, 'x^2')), b), 'giai': buoc(('Tách số hạng', 'Tử có $x^2$ nên cần hai số hạng chứa $\\dfrac1x$: $A=%s+\\dfrac{%d}x+\\dfrac{%d}x$.' % (da((a, 'x^2')), b // 2, b // 2)), ('Áp dụng AM-GM cho ba số', hien('A\\ge 3\\sqrt[3]{%s\\cdot\\dfrac{%d}x\\cdot\\dfrac{%d}x}=3\\sqrt[3]{%s}=%d.' % (da((a, 'x^2')), b // 2, b // 2, so(a * b * b // 4), m), 1)), ('Dấu bằng', 'Xảy ra khi $%s=\\dfrac{%d}x$, tức $x^3=%d$, $x=%d$.' % (da((a, 'x^2')), b // 2, x0 ** 3, x0))), 'dap': '$\\min A=%d$, đạt tại $x=%d$.' % (m, x0), 'may': {'hoi': 'Giá trị nhỏ nhất của A', 'dap': [m]}}
    if kieu == 'dk':
        k = r.randint(2, 7); c = r.randint(1, k * k - 1); a = r.randint(1, 4); c = c * a if r.random() < .5 else c   # a x + c/x, x>=k, k^2 a > c
        if a * k * k <= c: return
        m = a * k + F(c, k); u = F(c, k * k); v = a - u; assert gan(nho_nhat(lambda x: a * x + c / x, k, k + 40), m)
        return {'de': 'Cho $x\\ge %d$. Tìm giá trị nhỏ nhất của $A=%s+\\dfrac{%d}x$.' % (k, da((a, 'x')), c), 'giai': buoc(('Chọn điểm rơi', 'Nếu dùng ngay $%s+\\dfrac{%d}x\\ge 2\\sqrt{%d}$ thì dấu bằng cần $x^2=%s$, trái với $x\\ge %d$. Dự đoán giá trị nhỏ nhất đạt tại $x=%d$, khi đó $\\dfrac{%d}x=%s$.' % (da((a, 'x')), c, a * c, ps(F(c, a)), k, k, c, ps(F(c, k)))), ('Tách theo điểm rơi', 'Cần $\\alpha x=\\dfrac{%d}x$ tại $x=%d$, tức $\\alpha=%s$. Viết\n%s' % (c, k, ps(u), hien('A=\\left(%s+\\dfrac{%d}x\\right)+%s.' % (da((u, 'x')), c, da((v, 'x'))), 1))), ('Đánh giá từng phần', 'Theo AM-GM $%s+\\dfrac{%d}x\\ge 2\\sqrt{%s}=%s$; còn $%s\\ge %s$ vì $x\\ge %d$. Cộng lại $A\\ge %s$.' % (da((u, 'x')), c, ps(u * c), ps(2 * F(c, k)), da((v, 'x')), ps(v * k), k, ps(m))), ('Dấu bằng', 'Xảy ra khi $x=%d$.' % k)), 'dap': '$\\min A=%s$, đạt tại $x=%d$.' % (ps(m), k), 'may': {'hoi': 'Giá trị nhỏ nhất của A (phân số ghi dạng a/b)', 'dap': [str(m)]}}
    if kieu == 'tich':
        m, n = r.choice([(1, 2), (2, 1), (1, 3), (3, 1), (2, 2), (2, 3), (3, 2)]); u = r.randint(1, 4); S = u * (m + n); p, q = r.choice([(1, 1), (1, 1), (2, 1), (1, 2), (3, 1)])   # p x + q y = S
        x0, y0 = F(u * m, p), F(u * n, q); M = x0 ** m * y0 ** n; assert gan(-nho_nhat(lambda x: -(x ** m) * ((S - p * x) / q) ** n, 0, S / p), M); hx = 'x^%d' % m if m > 1 else 'x'; hy = 'y^%d' % n if n > 1 else 'y'; X = da((F(p, m), 'x')); Y = da((F(q, n), 'y'))
        return {'de': 'Cho $x,y>0$ thoả mãn $%s=%d$. Tìm giá trị lớn nhất của $A=%s%s$.' % (da((p, 'x'), (q, 'y')), S, hx, hy), 'giai': buoc(('Tách giả thiết', 'Trong $A$ có $%d$ thừa số $x$ và $%d$ thừa số $y$, nên viết $%s$ thành tổng của %s và %s.' % (m, n, da((p, 'x'), (q, 'y')), '$%d$ số $%s$' % (m, X) if m > 1 else '$%s$' % X, '$%d$ số $%s$' % (n, Y) if n > 1 else '$%s$' % Y)), ('Áp dụng AM-GM', hien('%d=%s\\ge %d\\sqrt[%d]{%s%s}.' % (S, da((p, 'x'), (q, 'y')), m + n, m + n, '\\left(%s\\right)^%d' % (X, m) if m > 1 else '%s\\cdot ' % X, '\\left(%s\\right)^%d' % (Y, n) if n > 1 else ('\\cdot ' if m > 1 else '') + Y), 1).replace('\\sqrt[2]', '\\sqrt') + '\nSuy ra $%s\\cdot %s%s\\le %d^%d=%d$, nên $A\\le %s$.' % (ps(F(p, m) ** m * F(q, n) ** n), hx, hy, u, m + n, u ** (m + n), ps(M))), ('Dấu bằng', 'Xảy ra khi $%s=%s=%d$, tức $x=%s$, $y=%s$.' % (X, Y, u, ps(x0), ps(y0)))), 'dap': '$\\max A=%s$, đạt tại $x=%s$, $y=%s$.' % (ps(M), ps(x0), ps(y0)), 'may': {'hoi': 'Giá trị lớn nhất của A (phân số ghi dạng a/b)', 'dap': [str(M)]}}
    if kieu == 'xyz':
        x0, y0, z0 = [r.randint(1, 5) for _ in range(3)]; u = math.lcm(x0, y0, z0) * r.choice([1, 1, 2]); a, b, c = u // x0, u // y0, u // z0; P = x0 * y0 * z0; m = 3 * u
        if u > 24 or len({x0, y0, z0}) == 1: return
        return {'de': 'Cho $x,y,z>0$ thoả mãn $xyz=%d$. Tìm giá trị nhỏ nhất của $A=%s$.' % (P, da((a, 'x'), (b, 'y'), (c, 'z'))), 'giai': buoc(('Áp dụng AM-GM', hien('A\\ge 3\\sqrt[3]{%s}=3\\sqrt[3]{%s\\cdot %d}=3\\sqrt[3]{%s}=%d.' % ('\\cdot '.join([da((a, 'x')), da((b, 'y')), da((c, 'z'))]), so(a * b * c), P, so(u ** 3), m), 1)), ('Dấu bằng', 'Xảy ra khi $%s=%s=%s=%d$, tức $(x;y;z)=%s$. Khi đó $xyz=%d$, thoả mãn.' % (da((a, 'x')), da((b, 'y')), da((c, 'z')), u, cap(x0, y0, z0), P))), 'dap': '$\\min A=%d$, đạt tại $(x;y;z)=%s$.' % (m, cap(x0, y0, z0)), 'may': {'hoi': 'Giá trị nhỏ nhất của A', 'dap': [m]}}
    if kieu == 'ab':
        s = 2 * r.randint(1, 4); q = s * s // 4; return _ab(s, q, q * q + r.randint(1, 3 * q * q + 3))
    # x y^2 với x + y >= ..., dạng: x,y>0, xy^2 = P -> min ax+by
    x0, y0 = r.randint(1, 6), r.randint(1, 6); c = r.randint(1, 3); u = math.lcm(x0, y0) * c; a, b = u // x0, 2 * u // y0; P = x0 * y0 * y0; m = 3 * u
    if u > 30: return
    assert gan(nho_nhat(lambda y: a * P / y ** 2 + b * y, .05, 60), m); hy = da((F(b, 2), 'y'))
    return {'de': 'Cho $x,y>0$ thoả mãn $xy^2=%d$. Tìm giá trị nhỏ nhất của $A=%s$.' % (P, da((a, 'x'), (b, 'y'))), 'giai': buoc(('Tách số hạng', 'Giả thiết có $y^2$ nên tách $%s$ thành hai phần bằng nhau: $A=%s+%s+%s$.' % (da((b, 'y')), da((a, 'x')), hy, hy)), ('Áp dụng AM-GM cho ba số', hien('A\\ge 3\\sqrt[3]{%s\\cdot xy^2}=3\\sqrt[3]{%s}=%d.' % (ps(F(a * b * b, 4)), so(u ** 3), m), 1)), ('Dấu bằng', 'Xảy ra khi $%s=%s=%d$, tức $x=%d$, $y=%d$. Khi đó $xy^2=%d$, thoả mãn.' % (da((a, 'x')), hy, u, x0, y0, P))), 'dap': '$\\min A=%d$, đạt tại $x=%d$, $y=%d$.' % (m, x0, y0), 'may': {'hoi': 'Giá trị nhỏ nhất của A', 'dap': [m]}}
def _ab(s, q, k):
    # ab + k/(ab) với k > q^2 thì hàm giảm trên (0;q], điểm rơi v = q
    m = F(k, q) + q
    assert gan(nho_nhat(lambda v: v + k / v, .001, q), m)
    return {'de': 'Cho $a,b>0$ thoả mãn $a+b\\le %d$. Tìm giá trị nhỏ nhất của $A=ab+\\dfrac{%d}{ab}$.' % (s, k), 'giai': buoc(('Chặn $ab$', 'Đặt $v=ab$. Theo AM-GM $0<v\\le\\left(\\dfrac{a+b}2\\right)^2\\le %d$.' % q), ('Tách theo điểm rơi', 'Dự đoán giá trị nhỏ nhất đạt tại $v=%d$. Cần $v=\\dfrac{\\beta}v$ tại $v=%d$, tức $\\beta=%d$. Viết\n%s' % (q, q, q * q, hien('A=\\left(v+\\dfrac{%d}v\\right)+\\dfrac{%d}v.' % (q * q, k - q * q), 1))), ('Đánh giá từng phần', '$v+\\dfrac{%d}v\\ge 2\\sqrt{%d}=%d$ và $\\dfrac{%d}v\\ge\\dfrac{%d}{%d}=%s$ vì $v\\le %d$. Cộng lại $A\\ge %s$.' % (q * q, q * q, 2 * q, k - q * q, k - q * q, q, ps(F(k - q * q, q)), q, ps(m))), ('Dấu bằng', 'Xảy ra khi $ab=%d$ và $a+b=%d$, tức $a=b=%d$.' % (q, s, s // 2))), 'dap': '$\\min A=%s$, đạt tại $a=b=%d$.' % (ps(m), s // 2), 'may': {'hoi': 'Giá trị nhỏ nhất của A', 'dap': [str(m)]}}

@dang('ds', 'Cauchy-Schwarz tìm cực trị', 'tinh', n=44)
def cs(r, t):
    r"""Hai dạng hay dùng:
    $$(a_1^2+\cdots+a_n^2)(b_1^2+\cdots+b_n^2)\ge(a_1b_1+\cdots+a_nb_n)^2,\qquad \frac{a_1^2}{b_1}+\cdots+\frac{a_n^2}{b_n}\ge\frac{(a_1+\cdots+a_n)^2}{b_1+\cdots+b_n}\ (b_i>0).$$
    Chọn hai bộ số sao cho một tổng là giả thiết, tổng kia là hằng số. Dấu bằng: hai bộ tỉ lệ, rồi giải ra giá trị cụ thể của các biến."""
    kieu = r.choice(['duong', 'tron', 'engel', 'can', 'tam', 'pq'])
    if kieu in ('duong', 'pq'):
        k = r.choice([2, 3]); A = [r.choice([i for i in range(-5, 6) if i]) for _ in range(k)]; W = [1] * k if kieu == 'duong' else [r.randint(1, 5) for _ in range(k)]; T = sum(F(a * a, w) for a, w in zip(A, W)); u = r.choice([1, 2, 3]); c = u * T
        if T.denominator > 1 or c > 90 or (kieu == 'pq' and len(set(W)) == 1) or gcd(*A) > 1: return
        c = int(c); X = [F(u * a, w) for a, w in zip(A, W)]; m = F(c * c) / T; v = 'xyz'[:k]; assert sum(w * x * x for w, x in zip(W, X)) == m and sum(a * x for a, x in zip(A, X)) == c
        for _ in range(300):   # thử ngẫu nhiên
            Y = [random.Random(_ * 31 + i).uniform(-9, 9) for i in range(k)]; Y[-1] = (c - sum(a * y for a, y in zip(A[:-1], Y))) / A[-1]; assert sum(w * y * y for w, y in zip(W, Y)) >= float(m) - 1e-6
        f = da(*[(w, x + '^2') for w, x in zip(W, v)]); g = da(*zip(A, v)); ngo = '+'.join(('%s^2' % ng(a) if w == 1 else ps(F(a * a, w))) for a, w in zip(A, W))
        return {'de': 'Cho các số thực $%s$ thoả mãn $%s=%d$. Tìm giá trị nhỏ nhất của $A=%s$.' % (','.join(v), g, c, f), 'giai': buoc(('Áp dụng Cauchy-Schwarz', hien('\\left(%s\\right)\\left(%s\\right)\\ge\\left(%s\\right)^2=%s.' % (ngo, f, g, so(c * c)), 1) + '\nVế trái là $%d\\cdot A$, nên $A\\ge %s$.' % (T, ps(m))), ('Dấu bằng', 'Xảy ra khi $%s$. Đặt tỉ số chung là $k$ rồi thay vào giả thiết: $%dk=%d$, $k=%d$. Vậy $(%s)=%s$.' % ('='.join('\\dfrac{%s}{%s}' % (da((w, x)), so(a)) for w, x, a in zip(W, v, A)), T, c, u, ';'.join(v), '\\left(' + ';'.join(ps(x) for x in X) + '\\right)'))), 'dap': '$\\min A=%s$, đạt tại $(%s)=\\left(%s\\right)$.' % (ps(m), ';'.join(v), ';'.join(ps(x) for x in X)), 'may': {'hoi': 'Giá trị nhỏ nhất của A (phân số ghi dạng a/b)', 'dap': [str(m)]}}
    if kieu in ('tron', 'tam'):
        a, b = r.choice([(3, 4), (4, 3), (5, 12), (12, 5), (1, 1), (1, 2), (2, 1), (1, 3), (2, 3), (8, 15)]); a *= r.choice([1, -1]); b *= r.choice([1, -1]); R2 = r.choice([1, 4, 9, 16, 25, 2, 5, 10, 13]); p, q = (0, 0) if kieu == 'tron' else (r.randint(-4, 4), r.randint(-4, 4)); T = (a * a + b * b) * R2; k0 = a * p + b * q
        if kieu == 'tam' and (p, q) == (0, 0): return
        f = da((a, 'x'), (b, 'y')); M = [k0 + e * math.sqrt(T) for e in (-1, 1)]; th = [a * (p + math.sqrt(R2) * math.cos(i / 500)) + b * (q + math.sqrt(R2) * math.sin(i / 500)) for i in range(3200)]; assert abs(max(th) - M[1]) < 1e-3 and abs(min(th) - M[0]) < 1e-3; cT = ca(T); nguyen = cphuong(T)
        gx = ['x-p', 'y-q']; sx = 'x' if not p else 'x%s' % cong(-p); sy = 'y' if not q else 'y%s' % cong(-q); tr = lambda s: s if s in 'xy' else '(%s)' % s; dk = '%s^2+%s^2=%d' % (tr(sx), tr(sy), R2); kq = [so(k0 + e * isqrt(T)) if nguyen else ((so(k0) if k0 else '') + ('-' if e < 0 else '+' if k0 else '') + cT) for e in (-1, 1)]
        s1 = hien('(%s)^2\\le(%s^2+%s^2)\\left(%s^2+%s^2\\right)=%d\\cdot %d=%d.' % (da((a, tr(sx)), (b, tr(sy))), ng(a), ng(b), tr(sx), tr(sy), a * a + b * b, R2, T), 1)
        s0 = '' if not (p or q) else 'Viết $A=%s%s$.\n' % (da((a, tr(sx)), (b, tr(sy))), cong(k0) if k0 else '')
        dbg = [(ps(p + F(e * a * R2, isqrt(T))), ps(q + F(e * b * R2, isqrt(T)))) for e in (-1, 1)] if nguyen else None
        return {'de': 'Cho các số thực $x,y$ thoả mãn $%s$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của $A=%s$.' % (dk, f), 'giai': buoc(('Áp dụng Cauchy-Schwarz', s0 + s1 + '\nSuy ra $%s\\le A\\le %s$.' % (kq[0], kq[1])), ('Dấu bằng', 'Xảy ra khi $\\dfrac{%s}{%s}=\\dfrac{%s}{%s}$. ' % (sx, so(a), sy, so(b)) + ('Kết hợp giả thiết: giá trị lớn nhất tại $(x;y)=\\left(%s;%s\\right)$, giá trị nhỏ nhất tại $\\left(%s;%s\\right)$.' % (dbg[1] + dbg[0]) if nguyen else 'Kết hợp giả thiết, tỉ số chung $k$ thoả mãn $%dk^2=%d$, có hai giá trị trái dấu, ứng với giá trị lớn nhất ($k>0$) và nhỏ nhất ($k<0$).' % (a * a + b * b, R2)))), 'dap': '$\\max A=%s$; $\\min A=%s$.' % (kq[1], kq[0]), 'may': {'hoi': 'Giá trị lớn nhất, giá trị nhỏ nhất của A', 'dap': [k0 + isqrt(T), k0 - isqrt(T)]} if nguyen else None}
    if kieu == 'engel':
        k = r.choice([2, 3]); P = [r.randint(1, 5) for _ in range(k)]; W = [r.choice([1, 1, 2, 3]) for _ in range(k)] if t > .4 else [1] * k; S = r.randint(1, 12); v = 'xyz'[:k]; C = [p * p * w for p, w in zip(P, W)]   # sum c_i/x_i với sum w_i x_i = S : c/x = (pw)^2/(wx)
        s = sum(p * w for p, w in zip(P, W)); m = F(s * s, S); X = [F(p * S, s) for p in P]; assert sum(c / x for c, x in zip(C, X)) == m and sum(w * x for w, x in zip(W, X)) == S
        if m.denominator > 9: return
        return {'de': 'Cho $%s>0$ thoả mãn $%s=%d$. Tìm giá trị nhỏ nhất của $A=%s$.' % (','.join(v), da(*zip(W, v)), S, '+'.join('\\dfrac{%d}{%s}' % (c, x) for c, x in zip(C, v))), 'giai': buoc(('Đưa về dạng cộng mẫu', '$A=%s$, tổng các mẫu đúng bằng giả thiết.' % '+'.join('\\dfrac{%d^2}{%s}' % (p * w, da((w, x))) for p, w, x in zip(P, W, v))), ('Áp dụng Cauchy-Schwarz', hien('A\\ge\\dfrac{(%s)^2}{%s}=\\dfrac{%d}{%d}%s.' % ('+'.join(str(p * w) for p, w in zip(P, W)), da(*zip(W, v)), s * s, S, '=' + ps(m) if gcd(s * s, S) > 1 else ''), 1)), ('Dấu bằng', 'Xảy ra khi $%s=\\dfrac{%d}{%d}$, tức $(%s)=\\left(%s\\right)$.' % ('='.join('\\dfrac{%d}{%s}' % (p * w, da((w, x))) for p, w, x in zip(P, W, v)), s, S, ';'.join(v), ';'.join(ps(x) for x in X)))), 'dap': '$\\min A=%s$, đạt tại $(%s)=\\left(%s\\right)$.' % (ps(m), ';'.join(v), ';'.join(ps(x) for x in X)), 'may': {'hoi': 'Giá trị nhỏ nhất của A (phân số ghi dạng a/b)', 'dap': [str(m)]}}
    a = r.choice([1, 2, 3, 4]); B = [r.randint(0, 6) for _ in range(3)]; S = r.randint(3, 15); T = a * S + sum(B); X = [(F(T, 3) - b) / a for b in B]
    if min(X) < 0 or 3 * T > 400 or (not any(B) and a == 1): return
    f = lambda x, b: '\\sqrt{%s}' % da((a, x), (b, '')); M = ca(3 * T)
    return {'de': 'Cho $x,y,z\\ge 0$ thoả mãn $x+y+z=%d$. Tìm giá trị lớn nhất của $A=%s$.' % (S, '+'.join(f(x, b) for x, b in zip('xyz', B))), 'giai': buoc(('Áp dụng Cauchy-Schwarz', hien('A^2\\le(1+1+1)\\left[%s\\right]=3\\left(%s\\right)=%d.' % ('+'.join('(%s)' % da((a, x), (b, '')) if b else da((a, x)) for x, b in zip('xyz', B)), '%s%s' % ('%d\\cdot %d' % (a, S) if a > 1 else S, '+%d' % sum(B) if sum(B) else ''), 3 * T), 1) + '\nVì $A\\ge 0$ nên $A\\le %s$.' % ('\\sqrt{%d}' % (3 * T) + ('=' + M if M != '\\sqrt{%d}' % (3 * T) else ''))), ('Dấu bằng', 'Xảy ra khi $%s=%s$, tức $(x;y;z)=\\left(%s\\right)$, thoả mãn $x,y,z\\ge 0$.' % ('='.join(da((a, x), (b, '')) for x, b in zip('xyz', B)), ps(F(T, 3)), ';'.join(ps(x) for x in X)))), 'dap': '$\\max A=%s$, đạt tại $(x;y;z)=\\left(%s\\right)$.' % (M, ';'.join(ps(x) for x in X)), 'may': {'hoi': 'Bình phương của giá trị lớn nhất', 'dap': [3 * T]}}

@dang('ds', 'Phương pháp tiếp tuyến', 'tinh', n=40)
def tieptuyen(r, t):
    r"""Khi giả thiết là $a+b+c=s$ và vế trái tách được thành $f(a)+f(b)+f(c)$, dấu bằng dự đoán tại $a=b=c=x_0$ với $x_0=\frac s3$:

    1. Tìm $m,n$ để $y=mx+n$ là tiếp tuyến của $y=f(x)$ tại $x_0$: $m=f'(x_0)$, $n=f(x_0)-mx_0$.
    2. Chứng minh $f(x)\ge mx+n$ với mọi $x$ trong miền xác định. Hiệu $f(x)-(mx+n)$ luôn có thừa số $(x-x_0)^2$.
    3. Cộng ba bất đẳng thức, phần $m(a+b+c)$ là hằng số."""
    x0 = r.choice([1, 1, 1, 2]) if t > .3 else 1; s = 3 * x0; N = [r.randint(-3, 6), r.randint(-3, 6), r.randint(0, 4)]; D = r.choice([[r.randint(1, 6), 0, 1], [r.randint(1, 5), 1], [r.randint(1, 5), r.randint(1, 3), 1], [1]])
    if D == [1]: N = [0, r.randint(-5, 5), r.randint(-4, 6), r.choice([1, 2]), r.choice([0, 0, 1])]
    while N[-1] == 0:
        N.pop()
        if not N: return
    if len(N) < 2 and len(D) < 2 or (len(N) == len(D) == 2) and False: return
    Nx, Dx = gt(N, x0), gt(D, x0); dN = sum(i * c * x0 ** (i - 1) for i, c in enumerate(N) if i); dD = sum(i * c * x0 ** (i - 1) for i, c in enumerate(D) if i); m = F(dN * Dx - Nx * dD, Dx * Dx); n0 = F(Nx, Dx) - m * x0
    L = nhan([n0, m], D); H = [(N[i] if i < len(N) else 0) - (L[i] if i < len(L) else 0) for i in range(max(len(N), len(L)))]
    while H and H[-1] == 0: H.pop()
    if len(H) < 3 or m == 0: return
    q, du_ = chia(H, nhan([-x0, 1], [-x0, 1])); assert not any(du_); k = math.lcm(*[F(x).denominator for x in q]); qz = [int(x * k) for x in q]; g = gcd(*qz); qz = [x // g for x in qz]; he = F(g, k)
    if max(map(abs, qz)) > 30 or he.denominator > 40: return
    G = [gt(qz, s * i / 400) for i in range(401)]
    if min(G) >= 0: chieu = 1
    elif max(G) <= 0: chieu = -1; qz = [-x for x in qz]
    else: return
    mm = 3 * F(Nx, Dx); fr = lambda x: '\\dfrac{%s}{%s}' % (dt(N, x), dt(D, x)) if D != [1] else dt(N, x); fv = lambda x: gt(N, x) / gt(D, x)
    for i in range(0, 41):
        for j in range(0, 41 - i): a, b = s * i / 40, s * j / 40; T = fv(a) + fv(b) + fv(s - a - b); assert chieu * (T - float(mm)) > -1e-9
    tt = da((m, 'x'), (n0, '')); ds_ = '\\ge' if chieu > 0 else '\\le'; qs = dt(qz)
    if len(qz) == 1: ly = 'luôn đúng'; qs = '' if qz == [1] else qs
    elif all(c >= 0 for c in qz): ly = 'đúng vì $0<x<%d$' % s
    elif len(qz) == 2: ly = 'đúng vì với $0<x<%d$ thì $%s$ nằm giữa $%s$ và $%s$, đều không âm' % (s, qs, so(gt(qz, 0)), so(gt(qz, s)))
    elif len(qz) == 3 and qz[1] ** 2 - 4 * qz[0] * qz[2] < 0 and qz[2] > 0: ly = 'đúng vì $%s$ có $\\Delta=%s<0$ nên luôn dương' % (qs, so(qz[1] ** 2 - 4 * qz[0] * qz[2]))
    else: return
    tu = '%s(%s)^2%s' % ('' if he == 1 else '', dt([-x0, 1]), '(%s)' % qs if len(qz) > 1 else ''); c_ = he * (qz[0] if len(qz) == 1 else 1); bieu = ('' if chieu > 0 else '-') + ('\\dfrac{%s%s}{%s}' % ('' if c_.numerator == 1 else c_.numerator, tu, (str(c_.denominator) if c_.denominator > 1 else '') + ('(' + dt(D) + ')' if c_.denominator > 1 and D != [1] else dt(D) if D != [1] else '')) if D != [1] or c_.denominator > 1 else ('' if c_ == 1 else ps(c_)) + tu)
    ve = lambda x: fr(x); Tt = '+'.join(ve(x) if D != [1] else '(%s)' % dt(N, x) for x in 'abc') if D != [1] or r.random() < .3 else None
    if Tt is None:
        parts = [da((c, '(%s)' % '+'.join('%s^%d' % (x, i) if i > 1 else x for x in 'abc'))) for i, c in reversed(list(enumerate(N))) if c and i]; Tt = parts[0] + ''.join(cg(p) for p in parts[1:])
    return {'de': 'Cho $a,b,c>0$ thoả mãn $a+b+c=%d$. Chứng minh rằng $%s%s %s$.' % (s, Tt, ds_, ps(mm)), 'giai': buoc(('Tìm tiếp tuyến', 'Xét $f(x)=%s$ với $0<x<%d$. Ta có $f(%d)=%s$, $f\'(%d)=%s$ nên tiếp tuyến tại $x=%d$ là $y=%s$.' % (fr('x'), s, x0, ps(F(Nx, Dx)), x0, ps(m), x0, tt)), ('Chứng minh $f(x)%s %s$' % (ds_, tt), 'Tính hiệu:\n%s\nBất đẳng thức (1) %s.' % (hien('f(x)-\\left(%s\\right)=%s %s 0.' % (tt, bieu, ds_), 1), ly)), ('Cộng lại', 'Áp dụng (1) cho $a,b,c$ rồi cộng: $f(a)+f(b)+f(c)%s %s(a+b+c)%s=%s$.' % (ds_, '' if m == 1 else '-' if m == -1 else ps(m), ('+' if n0 > 0 else '') + ps(3 * n0) if n0 else '', ps(mm))), ('Dấu bằng', 'Xảy ra khi $a=b=c=%d$.' % x0)), 'dap': 'Đã chứng minh; dấu bằng khi $a=b=c=%d$.' % x0, 'may': {'hoi': 'Hệ số góc m của tiếp tuyến (phân số ghi dạng a/b)', 'dap': [str(m)]}}
