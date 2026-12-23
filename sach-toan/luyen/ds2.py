# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Đại số, phần 2: đa thức."""
from khung import *

def ftu(h):
    """hệ số của nhân tử -> chuỗi trong ngoặc"""
    s = dt(h); return s if len([c for c in h if c]) == 1 and h[-1] == 1 else '(' + s + ')'
def xmu(n, m):
    """x^n mod đa thức monic m (hệ số nguyên), chỉ dùng để kiểm"""
    d = len(m) - 1; kq = [1] + [0] * (d - 1); b = chia([0, 1], m)[1] if d == 1 else [0, 1] + [0] * (d - 2)
    red = lambda v: ([F(x) for x in chia(v + [0] * max(0, d + 1 - len(v)), m)[1]] + [0] * d)[:d]
    while n:
        if n & 1: kq = red(nhan(kq, b))
        b = red(nhan(b, b)); n >>= 1
    return kq
def horner(h, a):
    c = list(reversed(h)); o = [c[0]]
    for x in c[1:]: o.append(o[-1] * a + x)
    return c, o
def bang_h(h, a): c, o = horner(h, a); f = lambda v: ' & '.join(ps(F(x)) if not isinstance(x, int) else so(x) for x in v); return '$$\\begin{array}{c|%s}\n & %s \\\\ \\hline\n%s & %s\n\\end{array}$$' % ('c' * len(c), f(c), so(a), f(o))

@dang('ds', 'Số dư của phép chia đa thức', n=44)
def du(r, t):
    r"""Viết $P(x)=D(x)Q(x)+R(x)$ với $\deg R<\deg D$ rồi chọn $x$ để $D(x)=0$:

    - $D=(x-a)(x-b)$: $R(x)=ux+v$ với $ua+v=P(a)$, $ub+v=P(b)$.
    - $D=(x-a)^2$: lấy thêm đạo hàm, $R(a)=P(a)$ và $R'(a)=P'(a)$.
    - $D=x^2+1$: thay $x^2$ bởi $-1$. $D=x^2+x+1$: vì $x^3-1$ chia hết cho $D$ nên thay $x^3$ bởi $1$. $D=x^2-x+1$: thay $x^3$ bởi $-1$."""
    kieu = r.choice(['hai', 'hai', 'kep', 'i', 'w', 'w-', 'cho'] if t > .2 else ['hai', 'cho', 'i'])
    if kieu == 'cho':
        a, b = r.sample(range(-5, 6), 2); u, v = r.randint(-6, 6), r.randint(-9, 9)
        if not u: return
        A, B = u * a + v, u * b + v
        return {'de': 'Đa thức $P(x)$ chia cho $%s$ dư $%s$, chia cho $%s$ dư $%s$. Tìm số dư khi chia $P(x)$ cho $%s%s$.' % (dt([-a, 1]), so(A), dt([-b, 1]), so(B), ftu([-a, 1]), ftu([-b, 1])), 'giai': buoc(('Dạng của số dư', 'Viết $P(x)=%s%s\\,Q(x)+ux+v$. Theo định lý Bézout, $P(%s)=%s$ và $P(%s)=%s$.' % (ftu([-a, 1]), ftu([-b, 1]), so(a), so(A), so(b), so(B))), ('Lập hệ', '$$\\begin{cases}\n%s=%s \\\\\n%s=%s\n\\end{cases}$$\nTrừ vế với vế: $%s=%s$, nên $u=%s$, $v=%s$.' % (da((a, 'u'), (1, 'v')), so(A), da((b, 'u'), (1, 'v')), so(B), da((a - b, 'u')), so(A - B), so(u), so(v)))), 'dap': '$%s$.' % dt([v, u]), 'may': {'hoi': 'u và v trong số dư ux + v, cách nhau dấu phẩy', 'dap': [u, v]}}
    e1 = r.choice([r.randint(5, 12), r.randint(20, 99), r.choice([2025, 2026, 2027])]) if t > .15 else r.randint(5, 9); e2 = r.randint(2, max(3, min(e1 - 1, 40))); c1, c2, c3, c4 = 1, r.choice([-3, -2, -1, 1, 2, 3]), r.randint(-4, 4), r.randint(-6, 6)
    if e2 >= e1: return
    T = [(c1, e1), (c2, e2), (c3, 1), (c4, 0)]; P = da(*[(c, 'x^{%d}' % e if e > 1 else 'x' if e else '') for c, e in T]); V = lambda x: sum(c * x ** e for c, e in T)
    if kieu in ('hai', 'kep'):
        if kieu == 'hai':
            a, b = r.sample([-1, 0, 1] if e1 > 9 else [-2, -1, 0, 1, 2], 2); D = nhan([-a, 1], [-b, 1]); A, B = V(a), V(b); u = F(A - B, a - b); v = A - u * a; assert u.denominator == 1; u, v = int(u), int(v); td = ftu([-a, 1]) + ftu([-b, 1])
            if a == 0 or b == 0: td = dt(D)
            g = buoc(('Dạng của số dư', 'Viết $P(x)=(%s)Q(x)+ux+v$.' % dt(D) if td == dt(D) else 'Viết $P(x)=%s\\,Q(x)+ux+v$.' % td), ('Thay hai nghiệm của số chia', 'Thay $x=%s$: $%s=P(%s)=%s$.\n\nThay $x=%s$: $%s=P(%s)=%s$.' % (so(a), da((a, 'u'), (1, 'v')), so(a), so(A), so(b), da((b, 'u'), (1, 'v')), so(b), so(B))), ('Giải hệ', '$u=%s$, $v=%s$.' % (so(u), so(v))))
        else:
            a = r.choice([1, -1]); D = nhan([-a, 1], [-a, 1]); dP = lambda x: sum(c * e * x ** (e - 1) for c, e in T if e); A, B = V(a), dP(a); u, v = B, A - B * a; td = ftu([-a, 1]) + '^2'
            g = buoc(('Dạng của số dư', 'Viết $P(x)=%s\\,Q(x)+ux+v$.' % td), ('Thay $x=%s$' % so(a), '$%s=P(%s)=%s$.' % (da((a, 'u'), (1, 'v')), so(a), so(A))), ('Lấy đạo hàm', "$P'(x)=2%sQ(x)+%sQ'(x)+u$. Thay $x=%s$: $u=P'(%s)$, mà $P'(x)=%s$ nên $u=%s$." % (ftu([-a, 1]), td, so(a), so(a), da(*[(c * e, 'x^{%d}' % (e - 1) if e > 2 else 'x' if e == 2 else '') for c, e in T if e]), so(B))), ('Kết luận', '$v=%s$.' % so(v)))
    else:
        D, chu, dau = {'i': ([1, 0, 1], 2, -1), 'w': ([1, 1, 1], 3, 1), 'w-': ([1, -1, 1], 3, -1)}[kieu]; td = dt(D); L = []; R = [0, 0, 0]
        for c, e in T:
            if not c: continue
            q, s = divmod(e, chu); R[s] += c * dau ** q
            if e >= chu: L.append('- $x^{%d}=%sx^{%d}%s\\equiv %s$' % (e, '', chu * q, '' if not s else '\\cdot x' if s == 1 else '\\cdot x^2', da((dau ** q, 'x^%d' % s if s > 1 else 'x' if s else ''))))
        if chu == 3: r2 = R[2]; R1 = [R[0] - r2 * D[0], R[1] - r2 * D[1]]; them = ' Thay tiếp $x^2\\equiv %s$, được $%s$.' % (dt([-D[0], -D[1]]), dt(R1)) if r2 else ''
        else: R1 = [R[0], R[1]]; them = ''
        u, v = R1[1], R1[0]; ly = {'i': '$x^2=(x^2+1)-1$ nên theo modulo $x^2+1$ ta có $x^2\\equiv -1$.', 'w': '$x^3-1=(x-1)(x^2+x+1)$ nên theo modulo $x^2+x+1$ ta có $x^3\\equiv 1$.', 'w-': '$x^3+1=(x+1)(x^2-x+1)$ nên theo modulo $x^2-x+1$ ta có $x^3\\equiv -1$.'}[kieu]
        g = buoc(('Rút gọn luỹ thừa', ly), ('Thay vào từng hạng tử', '\n'.join(L)), ('Cộng lại', '$P(x)\\equiv %s$.%s' % (dt(R[:chu]), them)))
    X = [0, 0]
    for c, e in T: z = xmu(e, D); X = [X[i] + c * z[i] for i in (0, 1)]
    assert X == [v, u], (kieu, T, X, u, v)
    if abs(u) > 10 ** 6: return
    return {'de': 'Tìm số dư khi chia $P(x)=%s$ cho $%s$.' % (P, td), 'giai': g, 'dap': '$%s$.' % dt([v, u]), 'may': {'hoi': 'u và v trong số dư ux + v, cách nhau dấu phẩy', 'dap': [u, v]}}

@dang('ds', 'Tìm tham số để đa thức chia hết', n=36)
def thamso(r, t):
    r"""Muốn $P(x)$ chia hết cho $D(x)$ thì phần dư phải bằng $0$ với mọi $x$.

    - Nếu $D$ có nghiệm đẹp: thay từng nghiệm vào $P$, được hệ phương trình theo tham số. Nghiệm bội $a$ thì cần cả $P(a)=0$ và $P'(a)=0$.
    - Nếu $D$ không có nghiệm đẹp: viết $P=D\cdot(\text{đa thức chưa biết hệ số})$ rồi đồng nhất hệ số."""
    kieu = r.choice(['nghiem', 'kep', 'dongnhat'])
    if kieu == 'nghiem':
        x1, x2 = r.sample([-3, -2, -1, 1, 2, 3], 2); n = r.choice([3, 4]); a, b = r.randint(-7, 7), r.randint(-12, 12); vt = r.sample(range(0, n), 2); vt.sort(reverse=True); H = [r.randint(-6, 6) if i not in vt else 0 for i in range(n)] + [1]
        i, j = vt; M = [[x1 ** i, x1 ** j], [x2 ** i, x2 ** j]]; det = M[0][0] * M[1][1] - M[0][1] * M[1][0]
        if not det or not a: return
        # chỉnh hai hệ số còn lại để đẹp: giải ra a,b nguyên
        A, B = -gt(H, x1), -gt(H, x2); a_ = F(A * M[1][1] - B * M[0][1], det); b_ = F(M[0][0] * B - M[1][0] * A, det)
        if a_.denominator > 1 or b_.denominator > 1 or abs(a_) > 30 or abs(b_) > 60: return
        a, b = int(a_), int(b_); ch = {i: 'a', j: 'b'}; P = da(*[(1, ch[k] + ('x^%d' % k if k > 1 else 'x' if k else '')) if k in ch else (H[k], 'x^%d' % k if k > 1 else 'x' if k else '') for k in range(n, -1, -1)]); D = nhan([-x1, 1], [-x2, 1]); full = [a if k == i else b if k == j else H[k] for k in range(n + 1)]; q, du_ = chia(full, D); assert not any(du_)
        eq = lambda x, C: '%s=%s' % (da((x ** i, 'a'), (x ** j, 'b')), so(C)); 
        return {'de': 'Tìm $a,b$ để $P(x)=%s$ chia hết cho $%s$.' % (P, dt(D)), 'giai': buoc(('Nghiệm của số chia', '$%s=%s%s$ có hai nghiệm $%s$ và $%s$. $P(x)$ chia hết cho số chia khi và chỉ khi $P(%s)=P(%s)=0$.' % (dt(D), ftu([-x1, 1]), ftu([-x2, 1]), so(x1), so(x2), so(x1), so(x2))), ('Lập hệ', '$$\\begin{cases}\n%s \\\\\n%s\n\\end{cases}$$' % (eq(x1, A), eq(x2, B))), ('Giải hệ', '$a=%s$, $b=%s$.' % (so(a), so(b))), thu='$%s=(%s)(%s)$.' % (dt(full), dt(D), dt(q))), 'dap': '$a=%s$, $b=%s$.' % (so(a), so(b)), 'may': {'hoi': 'a, b', 'dap': [a, b]}}
    if kieu == 'kep':
        x0 = r.choice([1, 1, -1, 2, -2]); n = r.randint(3, 4 + int(8 * t)) if abs(x0) == 1 else r.choice([3, 4]); c = r.choice([0, 0, r.randint(-4, 4)]) if n > 3 else 0
        # x^n + c x^2 + a x + b chia hết cho (x-x0)^2
        a = -(n * x0 ** (n - 1) + 2 * c * x0); b = -(x0 ** n + c * x0 ** 2 + a * x0); full = [b, a, c] + [0] * (n - 3) + [1]; q, du_ = chia(full, nhan([-x0, 1], [-x0, 1])); assert not any(du_); P = da((1, 'x^{%d}' % n), (c, 'x^2'), (1, 'ax'), (1, 'b'))
        return {'de': 'Tìm $a,b$ để $P(x)=%s$ chia hết cho $%s^2$.' % (P, ftu([-x0, 1])), 'giai': buoc(('Điều kiện', "$P(x)$ chia hết cho $%s^2$ khi và chỉ khi $P(%s)=0$ và $P'(%s)=0$, trong đó $P'(x)=%s$." % (ftu([-x0, 1]), so(x0), so(x0), da((n, 'x^{%d}' % (n - 1)), (2 * c, 'x'), (1, 'a')))), ("Dùng $P'(%s)=0$" % so(x0), '$%s=0$ nên $a=%s$.' % (da((n * x0 ** (n - 1) + 2 * c * x0, ''), (1, 'a')), so(a))), ('Dùng $P(%s)=0$' % so(x0), '$%s=0$ nên $b=%s$.' % (da((x0 ** n + c * x0 ** 2, ''), (x0, 'a'), (1, 'b')), so(b))), thu='$P(x)=%s^2(%s)$.' % (ftu([-x0, 1]), dt(q)) if n < 8 else None), 'dap': '$a=%s$, $b=%s$.' % (so(a), so(b)), 'may': {'hoi': 'a, b', 'dap': [a, b]}}
    p, q = r.choice([i for i in range(-4, 5) if i]), r.randint(-4, 5); u = r.randint(-4, 4); D = [q, p, 1]
    if p * p - 4 * q >= 0 and cphuong(p * p - 4 * q) or not q: return
    # x^4 + c3 x^3 + a x^2 + c1 x + b = (x^2+px+q)(x^2+ux+v)
    v = r.randint(-5, 5); c3 = p + u; c1 = p * v + q * u; a = q + v + p * u; b = q * v; P = da((1, 'x^4'), (c3, 'x^3'), (1, 'ax^2'), (c1, 'x'), (1, 'b')); full = nhan(D, [v, u, 1]); assert full == [b, c1, a, c3, 1]
    return {'de': 'Tìm $a,b$ để $P(x)=%s$ chia hết cho $%s$.' % (P, dt(D)), 'giai': buoc(('Viết thương với hệ số chưa biết', 'Số chia không có nghiệm hữu tỉ nên dùng đồng nhất hệ số. Đặt\n%s' % hien('%s=(%s)(x^2+ux+v).' % (P, dt(D)), 1)), ('Đồng nhất hệ số', '- $x^3$: $%s=%s$, nên $u=%s$.\n- $x$: $%s=%s$, nên $v=%s$.\n- $x^2$: $a=%s$.\n- Hệ số tự do: $b=%s$.' % (da((1, 'u'), (p, '')), so(c3), so(u), da((p, 'v'), (q, 'u')), so(c1), so(v), da((1, 'v'), (p, 'u'), (q, '')) + '=' + so(a), da((q, 'v')) + '=' + so(b))), thu='$%s=(%s)(%s)$.' % (dt(full), dt(D), dt([v, u, 1]))), 'dap': '$a=%s$, $b=%s$.' % (so(a), so(b)), 'may': {'hoi': 'a, b', 'dap': [a, b]}}

@dang('ds', 'Nghiệm hữu tỉ và phân tích thành nhân tử', n=40)
def huuti(r, t):
    r"""Nếu phân số tối giản $\dfrac pq$ là nghiệm của $a_nx^n+\cdots+a_1x+a_0$ (hệ số nguyên) thì $p\mid a_0$ và $q\mid a_n$. Hệ số cao nhất bằng $1$ thì nghiệm hữu tỉ phải là số nguyên.

    1. Liệt kê các ứng viên, thử từ số nhỏ. Tổng các hệ số bằng $0$ thì $1$ là nghiệm; tổng hệ số bậc chẵn bằng tổng hệ số bậc lẻ thì $-1$ là nghiệm.
    2. Tìm được nghiệm $a$ thì chia cho $x-a$ bằng sơ đồ Horner, rồi lặp lại với đa thức thương.
    3. Thừa số bậc hai còn lại xét $\Delta$."""
    k = r.choice([1, 1, 2]) if t < .5 else r.choice([2, 2, 3]); N = []
    for _ in range(k): q = r.choice([1, 1, 1, 2, 3] if t > .3 else [1]); p = r.choice([i for i in range(-5, 6) if i and gcd(i, q) == 1]); N.append((p, q))
    b, c = r.randint(-4, 4), r.randint(-5, 7)
    if b * b - 4 * c >= 0 and cphuong(b * b - 4 * c) or not c: return
    P = [c, b, 1]
    for p, q in N: P = nhan(P, [-p, q])
    if len({F(p, q) for p, q in N}) < k or max(map(abs, P)) > 150 or gcd(*P) > 1: return
    a0, an = P[0], P[-1]; U = [F(p, q) for q in uoc(an) for p in uoc2(a0) if gcd(p, q) == 1]; U = sorted(set(U), key=lambda x: (x.denominator, abs(x), -x)); assert all(F(p, q) in U for p, q in N)
    NG = [x for x in U if gt(P, x) == 0]; assert NG == sorted((F(p, q) for p, q in N), key=lambda x: (x.denominator, abs(x), -x)); ds = [('Các ứng viên', ('Hệ số tự do là $%s$, hệ số cao nhất là $%d$. ' % (so(a0), an) + ('Nghiệm hữu tỉ nếu có phải thuộc $\\{%s\\}$.' % ';\\,'.join('\\pm %s' % ps(x, False) for x in sorted({abs(x) for x in U}, key=lambda x: (x.denominator, x))) if len({abs(x) for x in U}) <= 14 else 'Nghiệm hữu tỉ nếu có phải có dạng $\\dfrac pq$ với $p$ là ước của $%d$ và $q\\in\\{%s\\}$.' % (abs(a0), ';'.join(map(str, uoc(an)))))))]
    Q = P[:]
    for x in NG:
        bh = [y for y in U if (y.denominator, abs(y), -y) < (x.denominator, abs(x), -x)]; s = 'Thử được $P(%s)=0$.' % ps(x) if Q == P else 'Tiếp tục với thương $%s$: $%s$ là nghiệm.' % (dt(Q), ps(x)); c_, o_ = horner(Q, x); assert o_[-1] == 0; Q2 = list(reversed([int(y) if F(y).denominator == 1 else y for y in o_[:-1]])); f = lambda v: ' & '.join(ps(F(y)) for y in v)
        bg = '$$\\begin{array}{c|%s}\n & %s \\\\ \\hline\n%s & %s\n\\end{array}$$' % ('c' * len(c_), f(c_), ps(x), f(o_)); g = x.denominator; Q3 = [int(F(y) / g) for y in Q2]; assert nhan(Q3, [-x.numerator, g]) == Q
        ds.append(('Nghiệm $%s$' % ps(x), s + ' Sơ đồ Horner:\n' + bg + '\nVậy $%s=%s(%s)$.' % (dt(Q), ftu([-x.numerator, g]), dt(Q3)))); Q = Q3
    n2 = nghiem(1, b, c); assert Q == [c, b, 1]; ds.append(('Thừa số bậc hai', '$%s$ có $\\Delta=%s$%s' % (dt(Q), so(b * b - 4 * c), '$<0$, vô nghiệm thực.'.replace('$<0$', '<0$', 1) if not n2 else '$, không là số chính phương nên không phân tích được trên $\\Q$; hai nghiệm thực là %s.' % ke([z[1] for z in n2]))))
    ds[-1] = (ds[-1][0], ds[-1][1].replace('$<0$,', '<0$,').replace('$$', '$')); nt = ''.join(ftu([-x.numerator, x.denominator]) for x in NG) + '(' + dt(Q) + ')'; tat = sorted([(float(x), ps(x)) for x in NG] + [(float(z[0]), z[1]) for z in n2])
    return {'de': 'Phân tích $P(x)=%s$ thành nhân tử với hệ số nguyên rồi giải phương trình $P(x)=0$ trên tập số thực.' % dt(P), 'giai': buoc(*ds), 'dap': '$P(x)=%s$; nghiệm là %s.' % (nt, ke(['x=' + z[1] for z in tat])), 'may': {'hoi': 'Số nghiệm thực phân biệt', 'dap': [len(tat)]}}

@dang('ds', 'Tiêu chuẩn Eisenstein', 'tinh', n=36)
def eis(r, t):
    r"""Cho $P(x)=a_nx^n+\cdots+a_1x+a_0$ có hệ số nguyên. Nếu có số nguyên tố $p$ sao cho $p\nmid a_n$, $p\mid a_{n-1},\ldots,a_1,a_0$ và $p^2\nmid a_0$ thì $P(x)$ bất khả quy trên $\Q$.

    Khi chưa dùng được ngay, đặt $x=y+h$: nếu $P(y+h)$ bất khả quy thì $P(x)$ cũng bất khả quy, vì $P(x)=A(x)B(x)$ kéo theo $P(y+h)=A(y+h)B(y+h)$ với cùng bậc. Nên thử $h=\pm 1$ trước. Đa thức bậc hai, bậc ba chỉ cần chứng tỏ không có nghiệm hữu tỉ."""
    n = r.choice([3, 4, 5]) if t < .7 else r.choice([4, 5, 6]); p = r.choice([2, 3, 5, 7] if t > .25 else [2, 3, 5]); kieu = 'dich' if r.random() < .2 + .7 * t else 'thang'
    c0 = r.choice([i for i in range(-7, 8) if i % p]); Q = [p * c0] + [p * r.choice([0, 0, r.randint(-6, 6)]) for _ in range(1, n)] + [r.choice([1, 1, 1, 2, 3, 5]) if kieu == 'thang' else 1]
    if Q[-1] % p == 0 or not any(Q[1:-1]): return
    kt = lambda H: '%s; hệ số cao nhất là $%s$ không chia hết cho $%d$; hệ số tự do là $%s$ không chia hết cho $%d$.' % ('Các hệ số còn lại ' + ke(sorted({c for c in H[:-1] if c}), ', ', ', ') + (' (và $0$)' if 0 in H[1:-1] else '') + ' đều chia hết cho $%d$' % p, so(H[-1]), p, so(H[0]), p * p)
    if kieu == 'thang': return {'de': 'Chứng minh rằng đa thức $P(x)=%s$ bất khả quy trên $\\Q$.' % dt(Q), 'giai': buoc(('Chọn số nguyên tố', 'Xét $p=%d$. %s' % (p, kt(Q))), ('Kết luận', 'Theo tiêu chuẩn Eisenstein với $p=%d$, $P(x)$ bất khả quy trên $\\Q$.' % p)), 'dap': 'Đã chứng minh ($p=%d$).' % p, 'may': {'hoi': 'Số nguyên tố dùng trong tiêu chuẩn', 'dap': [q for q in NT[:12] if Q[-1] % q and all(c % q == 0 for c in Q[:-1]) and Q[0] % (q * q)]}}
    h = r.choice([1, -1, 1, -1, 2]); P = hop(Q, [-h, 1]); 
    if max(map(abs, P)) > 120 or any(P[-1] % q and all(c % q == 0 for c in P[:-1]) and P[0] % (q * q) for q in NT[:20]): return
    assert hop(P, [h, 1]) == Q; tr = '\\left(y%s\\right)' % cong(h); K = []
    kh = da(*[(c, ('(y%s)^%d' % (cong(h), i) if i > 1 else '(y%s)' % cong(h)) if i else '') for i, c in reversed(list(enumerate(P)))])
    return {'de': 'Chứng minh rằng đa thức $P(x)=%s$ bất khả quy trên $\\Q$.' % dt(P), 'giai': buoc(('Đổi biến', 'Các hệ số của $P$ không thoả mãn ngay tiêu chuẩn Eisenstein. Đặt $x=y%s$:\n%s' % (cong(h), can(['P(y%s)&=%s' % (cong(h), kh), '&=%s' % dt(Q, 'y')], 1))), ('Kiểm tra điều kiện', 'Xét đa thức ở (1) với $p=%d$. %s Theo tiêu chuẩn Eisenstein, $P(y%s)$ bất khả quy trên $\\Q$.' % (p, kt(Q), cong(h))), ('Kết luận', 'Nếu $P(x)=A(x)B(x)$ với $A,B$ hệ số hữu tỉ, bậc dương thì $P(y%s)=A(y%s)B(y%s)$, trái với bước 2. Vậy $P(x)$ bất khả quy trên $\\Q$.' % ((cong(h),) * 3))), 'dap': 'Đã chứng minh ($x=y%s$, $p=%d$).' % (cong(h), p), 'may': {'hoi': 'Số nguyên tố dùng sau khi đặt x = y %s %d' % ('+' if h > 0 else '−', abs(h)), 'dap': [q for q in NT[:12] if all(c % q == 0 for c in Q[:-1]) and Q[0] % (q * q)]}}

@dang('ds', 'Nội suy và tính giá trị của đa thức', 'tinh', n=40)
def noisuy(r, t):
    r"""Đa thức bậc không quá $n$ được xác định bởi $n+1$ giá trị. Để tính một giá trị khác:

    - **Bảng sai phân:** biết $P(0),P(1),\ldots,P(n)$, lập các hàng hiệu liên tiếp; hàng thứ $n$ là hằng số, cộng ngược lại được $P(n+1)$.
    - **Đa thức phụ:** nếu các giá trị theo quy luật thì tạo $Q(x)$ nhận các điểm đã cho làm nghiệm. Chẳng hạn $P(k)=\frac{1}{k}$ thì lấy $Q(x)=xP(x)-1$.
    - **Quy luật mũ:** $P(k)=a^k$ với $k=0,\ldots,n$ thì $P(x)=\sum_{i=0}^{n}\binom xi(a-1)^i$."""
    kieu = r.choice(['bang', 'bang', 'monic', 'monic', '1/k', 'k/k+1', 'mu'] if t > .3 else ['bang', 'bang', 'monic'])
    if kieu == 'bang':
        n = r.choice([2, 3]) if t < .5 else r.choice([3, 4]); V = [r.randint(-9, 12) for _ in range(n + 1)]; H = [V[:]]
        while len(H[-1]) > 1: H.append([b - a for a, b in zip(H[-1], H[-1][1:])])
        if H[-1][0] == 0: return
        G = [h[:] for h in H]; G[-1].append(G[-1][0])
        for i in range(n - 1, -1, -1): G[i].append(G[i][-1] + G[i + 1][-1])
        kq = G[0][-1]; L = sum(V[i] * math.prod(F(n + 1 - j, i - j) for j in range(n + 1) if j != i) for i in range(n + 1)); assert L == kq
        ten = ['P(k)'] + ['\\Delta^%d' % i if i > 1 else '\\Delta' for i in range(1, n + 1)]
        bg = lambda X, m: '$$\\begin{array}{c|%s}\nk & %s \\\\ \\hline\n%s\n\\end{array}$$' % ('c' * m, ' & '.join(map(str, range(m))), ' \\\\\n'.join('%s & %s' % (a, ' & '.join([so(x) for x in h] + [''] * (m - len(h)))) for a, h in zip(ten, X)))
        return {'de': 'Đa thức $P(x)$ có bậc không quá $%d$ và %s. Tính $P(%d)$.' % (n, ke(['P(%d)=%s' % (i, so(v)) for i, v in enumerate(V)]), n + 1), 'giai': buoc(('Lập bảng sai phân', 'Mỗi hàng là hiệu của hai số liền nhau ở hàng trên.\n' + bg(H, n + 1)), ('Kéo dài bảng', 'Vì $\\deg P\\le %d$ nên hàng cuối là hằng số $%s$. Cộng ngược từ dưới lên:\n%s' % (n, so(H[-1][0]), bg(G, n + 2)))), 'dap': '$P(%d)=%s$.' % (n + 1, so(kq)), 'may': {'hoi': 'P(%d)' % (n + 1), 'dap': [kq]}}
    if kieu == 'monic':
        n = r.choice([3, 4]) if t < .6 else r.choice([4, 5]); L = r.choice([[r.randint(-5, 5), r.choice([i for i in range(-6, 7) if i])], [r.randint(-3, 3), 0, r.choice([1, 2, -1])], [r.randint(-3, 5), r.randint(-3, 3), 1]]); gtr = [gt(L, k) for k in range(1, n + 1)]; m = r.choice([n + 1, 0, n + 2, -1]); T = math.prod(m - k for k in range(1, n + 1)); kq = T + gt(L, m); q = dt(L)
        return {'de': 'Đa thức $P(x)$ bậc $%d$, hệ số cao nhất bằng $1$, thoả mãn %s. Tính $P(%s)$.' % (n, ke(['P(%d)=%s' % (k + 1, so(v)) for k, v in enumerate(gtr)]), so(m)), 'giai': buoc(('Tìm quy luật', 'Các giá trị đã cho trùng với giá trị của $%s$ tại $x=%s$.' % (q, ','.join(map(str, range(1, n + 1))))), ('Lập đa thức phụ', '$Q(x)=P(x)-(%s)$ có bậc $%d$, hệ số cao nhất bằng $1$ và nhận $%s$ làm nghiệm. Vậy\n%s' % (q, n, ','.join(map(str, range(1, n + 1))), hien('P(x)=%s%s.' % (''.join('(x-%d)' % k for k in range(1, n + 1)), cg(q) if not q.startswith('-') else q), 1))), ('Thay $x=%s$' % so(m), '$P(%s)=%s%s=%s$.' % (so(m), '\\cdot '.join(ng(m - k) for k in range(1, n + 1)), cong(gt(L, m)), so(kq)))), 'dap': '$P(%s)=%s$.' % (so(m), so(kq)), 'may': {'hoi': 'P(%s)' % m, 'dap': [kq]}}
    n = r.randint(3, 12)
    if kieu == 'mu':
        a = r.choice([2, 2, 3, 4]); n = r.randint(3, 9 if a == 2 else 5); kq = a ** (n + 1) - (a - 1) ** (n + 1); L = sum(a ** i * math.prod(F(n + 1 - j, i - j) for j in range(n + 1) if j != i) for i in range(n + 1)); assert L == kq
        return {'de': 'Đa thức $P(x)$ có bậc không quá $%d$ và $P(k)=%d^k$ với $k=0,1,\\ldots,%d$. Tính $P(%d)$.' % (n, a, n, n + 1), 'giai': buoc(('Viết công thức của $P$', 'Theo nhị thức Newton, với $k=0,\\ldots,%d$:\n%s\nVế phải là đa thức theo $k$ có bậc không quá $%d$ và trùng với $P$ tại $%d$ điểm, nên $P(x)=\\sum_{i=0}^{%d}\\binom xi%s$.' % (n, hien('%d^k=(1+%d)^k=\\sum_{i=0}^{%d}\\binom ki%s.' % (a, a - 1, n, '%d^i' % (a - 1) if a > 2 else ''), 1), n, n + 1, n, '%d^i' % (a - 1) if a > 2 else '')), ('Thay $x=%d$' % (n + 1), '$P(%d)=\\sum_{i=0}^{%d}\\binom{%d}i%s=(1+%d)^{%d}-%s=%s-%s=%s$.' % (n + 1, n, n + 1, '%d^i' % (a - 1) if a > 2 else '', a - 1, n + 1, '%d^{%d}' % (a - 1, n + 1) if a > 2 else '1', so(a ** (n + 1)), so((a - 1) ** (n + 1)), so(kq)))), 'dap': '$P(%d)=%s$.' % (n + 1, so(kq)), 'may': {'hoi': 'P(%d)' % (n + 1), 'dap': [kq]}}
    if kieu == '1/k':
        m = n + r.choice([1, 2]); kq = F(1 + (-1) ** (n + 1) * F(math.factorial(m - 1), math.factorial(m - 1 - n) * math.factorial(n)), m); L = sum(F(1, i) * math.prod(F(m - j, i - j) for j in range(1, n + 1) if j != i) for i in range(1, n + 1)); assert L == kq
        return {'de': 'Đa thức $P(x)$ có bậc không quá $%d$ và $P(k)=\\dfrac1k$ với $k=1,2,\\ldots,%d$. Tính $P(%d)$.' % (n - 1, n, m), 'giai': buoc(('Đa thức phụ', '$Q(x)=xP(x)-1$ có bậc không quá $%d$ và nhận $1,2,\\ldots,%d$ làm nghiệm, nên\n%s' % (n, n, hien('Q(x)=c(x-1)(x-2)\\cdots(x-%d).' % n, 1))), ('Tìm $c$', 'Thay $x=0$ vào (1): $-1=c\\cdot %s%d!$, nên $c=%s\\dfrac1{%d!}$.' % ('(-1)^{%d}\\cdot ' % n, n, '' if n % 2 else '-', n)), ('Thay $x=%d$' % m, '$%dP(%d)-1=c\\cdot %s=%s$, suy ra $P(%d)=%s$.' % (m, m, '%d!' % n if m == n + 1 else '%d!' % (n + 1), so((-1) ** (n + 1) * (1 if m == n + 1 else n + 1)), m, ps(kq)))), 'dap': '$P(%d)=%s$.' % (m, ps(kq)), 'may': {'hoi': 'P(%d) (phân số ghi dạng a/b)' % m, 'dap': [str(kq)]}}
    kq = F((-1) ** (n + 1) + n + 1, n + 2); L = sum(F(i, i + 1) * math.prod(F(n + 1 - j, i - j) for j in range(n + 1) if j != i) for i in range(n + 1)); assert L == kq
    return {'de': 'Đa thức $P(x)$ có bậc không quá $%d$ và $P(k)=\\dfrac k{k+1}$ với $k=0,1,\\ldots,%d$. Tính $P(%d)$.' % (n, n, n + 1), 'giai': buoc(('Đa thức phụ', '$Q(x)=(x+1)P(x)-x$ có bậc không quá $%d$ và nhận $0,1,\\ldots,%d$ làm nghiệm, nên\n%s' % (n + 1, n, hien('Q(x)=cx(x-1)\\cdots(x-%d).' % n, 1))), ('Tìm $c$', 'Thay $x=-1$ vào (1): $1=c\\cdot(-1)^{%d}\\cdot %d!$, nên $c=%s\\dfrac1{%d!}$.' % (n + 1, n + 1, '' if n % 2 else '-', n + 1)), ('Thay $x=%d$' % (n + 1), '$%dP(%d)-%d=c\\cdot %d!=%s$, suy ra $P(%d)=%s$.' % (n + 2, n + 1, n + 1, n + 1, so((-1) ** (n + 1)), n + 1, ps(kq)))), 'dap': '$P(%d)=%s$.' % (n + 1, ps(kq)), 'may': {'hoi': 'P(%d) (phân số ghi dạng a/b)' % (n + 1), 'dap': [str(kq)]}}
