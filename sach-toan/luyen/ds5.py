# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Đại số, phần 5: phương trình hàm."""
from khung import *

def khu(p, q): return 'Nhân (1) với $%d$, nhân (2) với $%s$ rồi trừ' % (p, so(q)) if p > 1 and q != 1 else 'Nhân (1) với $%d$ rồi trừ đi (2)' % p if p > 1 else 'Nhân (2) với $%s$ rồi lấy (1) trừ đi' % so(q) if q != 1 else 'Lấy (1) trừ (2)'
def pq_(c, s):   # hệ số trước f
    return s if c == 1 else '-' + s if c == -1 else so(c) + s

@dang('ds', 'Phương trình hàm: thế biến để lập hệ', 'tinh', n=44)
def hethe(r, t):
    r"""Khi phương trình chỉ chứa $f(x)$ và $f(\varphi(x))$ với $\varphi$ lặp lại về ban đầu sau vài lần ($-x$, $a-x$, $\dfrac1x$, $\dfrac1{1-x}$...), thay $x$ bởi $\varphi(x)$ để có thêm phương trình rồi giải hệ bậc nhất theo $f(x)$, $f(\varphi(x))$.

    Luôn kiểm tra $\varphi$ biến tập xác định thành chính nó, và thử lại hàm tìm được."""
    kieu = r.choice(['-x', 'a-x', '1/x', '1/x', 'k/x', '3']) if t > .2 else r.choice(['-x', 'a-x', '1/x']); p, q = r.randint(1, 5), r.choice([i for i in range(-4, 5) if i])
    if p * p == q * q: return
    D = p * p - q * q
    if kieu in ('-x', 'a-x'):
        c = 0 if kieu == '-x' else r.randint(1, 5); f = [F(r.randint(-5, 5)) for _ in range(r.choice([2, 3, 3, 4]))]
        if f[-1] == 0 or not any(f[1:]) : return
        phi_ = [c, -1]; g = [p * x + q * y for x, y in zip(f, hop(f, phi_) + [0] * 9)]; g2 = hop(g, phi_); 
        while g and g[-1] == 0: g.pop()
        while g2 and g2[-1] == 0: g2.pop()
        if len(g) < 2 or max(map(abs, g)) > 60 or max(map(abs, g2)) > 200: return
        gi = lambda h: dt([int(x) for x in h]); ph = '-x' if not c else '%d-x' % c
        num = [p * x for x in g] + [0] * 9; n2 = [q * x for x in g2] + [0] * 9; kq = [F(a - b, D) for a, b in zip(num, n2)][:len(f)]; assert kq == f
        return {'de': 'Tìm tất cả các hàm số $f:\\R\\to\\R$ thoả mãn $%s%s=%s$ với mọi $x\\in\\R$.' % (pq_(p, 'f(x)'), cg(pq_(q, 'f(%s)' % ph)), gi(g)), 'giai': buoc(('Thay $x$ bởi $%s$' % ph, 'Đặt phương trình đã cho là\n%s\nThay $x$ bởi $%s$:\n%s' % (hien('%s%s=%s.' % (pq_(p, 'f(x)'), cg(pq_(q, 'f(%s)' % ph)), gi(g)), 1), ph, hien('%s%s=%s.' % (pq_(p, 'f(%s)' % ph), cg(pq_(q, 'f(x)')), gi(g2)), 2))), ('Khử $f(%s)$' % ph, '%s:\n%s\nVậy $f(x)=%s$.' % (khu(p, q), hien('%s=%s.' % (pq_(D, 'f(x)'), gi([int(D * x) for x in f]))), dt(f))), thu='Với $f(x)=%s$ thì $f(%s)=%s$, vế trái của (1) bằng $%s$, đúng.' % (dt(f), ph, dt(hop(f, phi_)), gi(g))), 'dap': '$f(x)=%s$.' % dt(f), 'may': {'hoi': 'f(2)', 'dap': [str(gt(f, 2))]}}
    if kieu in ('1/x', 'k/x'):
        k = 1 if kieu == '1/x' else r.randint(2, 4); a, b, c = r.randint(-4, 4), r.randint(-3, 3), r.randint(-4, 4); u = r.choice([1, 1, 2])   # f = a x^u + b + c/x^u
        if not a and not c: return
        ku = k ** u; G = (p * a + F(q * c, ku), (p + q) * b, p * c + q * a * ku); G2 = (p * F(c, ku) + q * a, (p + q) * b, p * a * ku + q * c)
        if any(F(x).denominator > 1 for x in G + G2) or max(abs(x) for x in G) > 60: return
        hx = 'x' if u == 1 else 'x^2'; bt = lambda h: (lambda s: s or '0')(''.join(z if not i else cg(z) for i, z in enumerate([z for z in [mono(int(h[0]), hx) if h[0] else '', so(int(h[1])) if h[1] else '', ('-' if h[2] < 0 else '') + '\\dfrac{%s}{%s}' % (so(abs(int(h[2]))), hx) if h[2] else ''] if z]))); ph = '\\dfrac1x' if k == 1 else '\\dfrac{%d}x' % k; fp = 'f\\left(%s\\right)' % ph; ff = (a, b, c); val = lambda x: a * x ** u + b + F(c) / F(x) ** u
        for x in (F(1), F(2), F(-3), F(5, 7)): assert p * val(x) + q * val(k / x) == G[0] * x ** u + G[1] + G[2] / x ** u
        return {'de': 'Tìm tất cả các hàm số $f:\\R\\setminus\\{0\\}\\to\\R$ thoả mãn $%s%s=%s$ với mọi $x\\ne 0$.' % (pq_(p, 'f(x)'), cg(pq_(q, fp)), bt(G)), 'giai': buoc(('Thay $x$ bởi $%s$' % ph, 'Đặt phương trình đã cho là\n%s\nVới $x\\ne 0$ thì $%s\\ne 0$. Thay $x$ bởi $%s$:\n%s' % (hien('%s%s=%s.' % (pq_(p, 'f(x)'), cg(pq_(q, fp)), bt(G)), 1), ph, ph, hien('%s%s=%s.' % (pq_(p, fp), cg(pq_(q, 'f(x)')), bt(G2)), 2))), ('Khử $%s$' % fp, '%s:\n%s\nVậy $f(x)=%s$.' % (khu(p, q), hien('%s=%s.' % (pq_(D, 'f(x)'), bt([D * x for x in ff]))), bt(ff))), thu='Với $f(x)=%s$ thì $%s=%s$, vế trái của (1) bằng $%s$, đúng.' % (bt(ff), fp, bt((F(c, ku), b, a * ku)), bt(G))), 'dap': '$f(x)=%s$ với $x\\ne 0$.' % bt(ff), 'may': {'hoi': 'f(1)', 'dap': [a + b + c]}}
    a, b = r.randint(-6, 6), r.randint(-9, 9); e = r.choice([0, 1])   # f(x)+f(phi x)=ax+b, phi = 1/(1-x) hoặc (x-1)/x
    if not a: return
    ph, ph2 = [('\\dfrac1{1-x}', '\\dfrac{x-1}x'), ('\\dfrac{x-1}x', '\\dfrac1{1-x}')][e]; f1, f2 = [(lambda x: 1 / (1 - x), lambda x: (x - 1) / x), (lambda x: (x - 1) / x, lambda x: 1 / (1 - x))][e]; g = lambda x: a * x + b; val = lambda x: (g(x) - g(f1(x)) + g(f2(x))) / 2
    for x in (F(2), F(-3), F(5, 7), F(1, 3)): assert val(x) + val(f1(x)) == g(x)
    sf = lambda s: 'f\\left(%s\\right)' % s; gx = da((a, 'x'), (b, '')); th = lambda s: (da((a, s)) if abs(a) == 1 else so(a) + '\\cdot ' + s) + (cong(b) if b else '')
    fin = '%s\\dfrac{%d}2\\left(x-%s+%s\\right)%s' % ('-' if a < 0 else '', abs(a), ph, ph2, cg(ps(F(b, 2))) if b else ''); 
    if a % 2 == 0: fin = da((a // 2, '\\left(x-%s+%s\\right)' % (ph, ph2))) + (cg(ps(F(b, 2))) if b else '')
    x = F(2); return {'de': 'Tìm tất cả các hàm số $f:\\R\\setminus\\{0;1\\}\\to\\R$ thoả mãn $f(x)+%s=%s$ với mọi $x\\ne 0$, $x\\ne 1$.' % (sf(ph), gx), 'giai': buoc(('Phép thế lặp lại sau ba lần', 'Đặt $\\varphi(x)=%s$. Khi đó $\\varphi(\\varphi(x))=%s$ và $\\varphi(\\varphi(\\varphi(x)))=x$; các giá trị này đều khác $0$ và $1$.' % (ph, ph2)), ('Lập hệ ba phương trình', 'Thay $x$ lần lượt bởi $x$, $\\varphi(x)$, $\\varphi(\\varphi(x))$:\n%s' % can(['f(x)+%s&=%s, \\quad(1)' % (sf(ph), gx), '%s+%s&=%s, \\quad(2)' % (sf(ph), sf(ph2), th(ph)), '%s+f(x)&=%s. \\quad(3)' % (sf(ph2), th(ph2))])), ('Giải hệ', 'Lấy (1) trừ (2) cộng (3) được $2f(x)$, nên\n%s' % hien('f(x)=%s.' % fin)), thu='Hệ trên là hệ bậc nhất có đúng một nghiệm, và ba giá trị $f(x)$, $f(\\varphi(x))$, $f(\\varphi(\\varphi(x)))$ tính theo công thức vừa tìm thoả mãn (1), (2), (3).'), 'dap': '$f(x)=%s$.' % fin, 'may': {'hoi': 'f(2) (phân số ghi dạng a/b)', 'dap': [str(val(x))]}}

@dang('ds', 'Phương trình hàm quy về hàm cộng tính trên tập số hữu tỉ', 'tinh', n=40)
def congtinh(r, t):
    r"""Hàm $g:\Q\to\Q$ thoả mãn $g(x+y)=g(x)+g(y)$ với mọi $x,y$ thì $g(x)=xg(1)$:

    1. $y=0$ cho $g(0)=0$; $y=-x$ cho $g(-x)=-g(x)$.
    2. Quy nạp: $g(nx)=ng(x)$ với $n$ nguyên.
    3. Với $x=\dfrac mn$: $ng(x)=g(m)=mg(1)$.

    Nhiều phương trình trở thành cộng tính sau khi trừ đi một đa thức thích hợp: gặp số hạng $axy$ thì xét $f(x)-\dfrac a2x^2$; gặp $axy(x+y)$ thì xét $f(x)-\dfrac a3x^3$; gặp hằng số $c$ thì xét $f(x)+c$."""
    kieu = r.choice(['c', 'xy', 'xy', 'xyc', 'xy3', 'jen', 'hbh', 'truc'] if t > .2 else ['c', 'xy', 'jen']); a = r.choice([i for i in range(-6, 7) if i]); c = r.randint(-7, 7); K = r.randint(-9, 12)
    GT = lambda g, v: '$g$ cộng tính trên $\\Q$ nên $g(x)=xg(1)$ với mọi $x\\in\\Q$. ' + v
    def ket(de, dk, bien, gf, g1, F_, ys):
        """F_: danh sách hệ số của f"""
        return {'de': 'Tìm tất cả các hàm số $f:\\Q\\to\\Q$ thoả mãn $%s$ và $%s$ với mọi $x,y\\in\\Q$.' % (dk, de), 'giai': buoc(*bien, ('Dùng tính cộng tính', GT(0, gf)), thu=ys), 'dap': '$f(x)=%s$.' % dt(F_), 'may': {'hoi': 'f(3) (phân số ghi dạng a/b)', 'dap': [str(gt(F_, 3))]}}
    if kieu == 'c':
        if not c: return
        f = [-c, K + c]; kt = lambda x, y: gt(f, x + y) == gt(f, x) + gt(f, y) + c; assert all(kt(F(x, 3), F(y, 2)) for x in range(-4, 5) for y in range(-4, 5)) and gt(f, 1) == K
        return ket('f(x+y)=f(x)+f(y)%s' % cong(c), 'f(1)=%s' % so(K), [('Đưa về cộng tính', 'Đặt $g(x)=f(x)%s$. Cộng $%s$ vào hai vế của phương trình được $g(x+y)=g(x)+g(y)$.' % (cong(c), so(c)))], '$g(1)=f(1)%s=%s$, vậy $f(x)=%s$.' % (cong(c), so(K + c), dt(f)), 0, f, '$f(x+y)=%s$ và $f(x)+f(y)%s=%s$, đúng.' % (da((K + c, '(x+y)'), (-c, '')), cong(c), da((K + c, '(x+y)'), (-c, ''))))
    if kieu in ('xy', 'xyc'):
        c = c if kieu == 'xyc' else 0; A = F(a, 2); f = [F(-c), K + c - A, A]; kt = lambda x, y: gt(f, x + y) == gt(f, x) + gt(f, y) + a * x * y + c; assert all(kt(F(x, 3), F(y, 2)) for x in range(-4, 5) for y in range(-4, 5)) and gt(f, 1) == K
        if kieu == 'xyc' and not c: return
        g = '$g(x)=f(x)%s%s$' % (cg(da((-A, 'x^2'))), cong(c) if c else '')
        return ket('f(x+y)=f(x)+f(y)%s%s' % (cg(da((a, 'xy'))), cong(c) if c else ''), 'f(1)=%s' % so(K), [('Khử số hạng $%s$' % da((a, 'xy')), 'Vì $%s=%s$ nên đặt %s. Phương trình trở thành $g(x+y)=g(x)+g(y)$.' % (da((a, 'xy')), da((A, '\\left[(x+y)^2-x^2-y^2\\right]')), g))], '$g(1)=%s%s%s=%s$, vậy $f(x)=%s$.' % (so(K), cg(ps(-A)), cong(c) if c else '', ps(f[1]), dt(f)), 0, f, '$f(x+y)-f(x)-f(y)=%s%s$, đúng.' % (da((A, '\\left[(x+y)^2-x^2-y^2\\right]')), cong(c) if c else '') + (' Ở đây dùng $f(0)=%s$.' % so(-c) if False else ''))
    if kieu == 'xy3':
        a = 3 * r.choice([i for i in range(-4, 5) if i]); A = a // 3; f = [0, K - A, 0, A]; assert all(gt(f, F(x, 3) + F(y, 2)) == gt(f, F(x, 3)) + gt(f, F(y, 2)) + a * F(x, 3) * F(y, 2) * (F(x, 3) + F(y, 2)) for x in range(-4, 5) for y in range(-4, 5))
        return ket('f(x+y)=f(x)+f(y)%s' % cg(da((a, 'xy(x+y)'))), 'f(1)=%s' % so(K), [('Khử số hạng $%s$' % da((a, 'xy(x+y)')), 'Vì $(x+y)^3-x^3-y^3=3xy(x+y)$ nên đặt $g(x)=f(x)%s$. Phương trình trở thành $g(x+y)=g(x)+g(y)$.' % cg(da((-A, 'x^3'))))], '$g(1)=%s$, vậy $f(x)=%s$.' % (so(K - A), dt(f)), 0, f, '$f(x+y)-f(x)-f(y)=%s=%s$, đúng.' % (da((A, '\\left[(x+y)^3-x^3-y^3\\right]')), da((a, 'xy(x+y)'))))
    if kieu == 'jen':
        b = r.randint(-9, 9); m = K - b
        if not m: return
        f = [b, m]; return ket('f\\left(\\dfrac{x+y}2\\right)=\\dfrac{f(x)+f(y)}2', 'f(0)=%s$, $f(1)=%s' % (so(b), so(K)), [('Đưa về cộng tính', 'Đặt $g(x)=f(x)%s$ thì $g(0)=0$ và $g\\left(\\dfrac{x+y}2\\right)=\\dfrac{g(x)+g(y)}2$. Cho $y=0$: $g\\left(\\dfrac x2\\right)=\\dfrac{g(x)}2$. Thay $x$ bởi $x+y$: $g\\left(\\dfrac{x+y}2\\right)=\\dfrac{g(x+y)}2$. So sánh được $g(x+y)=g(x)+g(y)$.' % (cong(-b) if b else ''))], '$g(1)=%s$, vậy $f(x)=%s$.' % (so(m), dt(f)), 0, f, 'Hai vế cùng bằng $%s$.' % da((m, '\\dfrac{x+y}2'), (b, '')))
    if kieu == 'hbh':
        k = K if K else 3; f = [0, 0, k]
        return {'de': 'Tìm tất cả các hàm số $f:\\Q\\to\\Q$ thoả mãn $f(1)=%s$ và $f(x+y)+f(x-y)=2f(x)+2f(y)$ với mọi $x,y\\in\\Q$.' % so(k), 'giai': buoc(('Các giá trị đầu', '$x=y=0$ cho $f(0)=0$. $x=0$ cho $f(-y)=f(y)$. $y=x$ cho $f(2x)=4f(x)$.'), ('Quy nạp $f(nx)=n^2f(x)$', 'Đúng với $n=0,1,2$. Giả sử đúng đến $n$. Thay $(x;y)$ bởi $(nx;x)$: $f((n+1)x)=2f(nx)+2f(x)-f((n-1)x)=\\left[2n^2+2-(n-1)^2\\right]f(x)=(n+1)^2f(x)$. Vì $f$ chẵn nên đẳng thức đúng với mọi $n$ nguyên.'), ('Mở rộng sang số hữu tỉ', 'Với $x=\\dfrac mn$ ($n>0$): $n^2f(x)=f(nx)=f(m)=m^2f(1)$, nên $f(x)=%s$.' % dt(f)), thu='$%s=%s$, đúng.' % (da((k, '(x+y)^2'), (k, '(x-y)^2')), da((2 * k, 'x^2'), (2 * k, 'y^2')))), 'dap': '$f(x)=%s$.' % dt(f), 'may': {'hoi': 'f(3)', 'dap': [9 * k]}}
    p, q = r.randint(1, 4), r.randint(1, 4)
    if p == 1 and q == 1: return
    m = K if K else 5; f = [0, m]
    return ket('f(%s)=%s' % (da((p, 'x'), (q, 'y')), pq_(p, 'f(x)') + '+' + pq_(q, 'f(y)')), 'f(0)=0$, $f(1)=%s' % so(m), [('Đưa về cộng tính', 'Cho $y=0$: $%s=%s$. Cho $x=0$: $%s=%s$. Do đó phương trình thành $%s=%s$. Khi $x,y$ chạy khắp $\\Q$ thì $u=%s$, $v=%s$ chạy khắp $\\Q$, nên $f(u+v)=f(u)+f(v)$ với mọi $u,v\\in\\Q$. Đặt $g=f$.' % ('f(%s)' % da((p, 'x')), pq_(p, 'f(x)'), 'f(%s)' % da((q, 'y')), pq_(q, 'f(y)'), 'f(%s)' % da((p, 'x'), (q, 'y')), 'f(%s)+f(%s)' % (da((p, 'x')), da((q, 'y'))), da((p, 'x')), da((q, 'y'))))], '$g(1)=%s$, vậy $f(x)=%s$.' % (so(m), dt(f)), 0, f, 'Hai vế cùng bằng $%s$.' % da((m * p, 'x'), (m * q, 'y')))

@dang('ds', 'Phương trình hàm đa thức', 'tinh', n=40)
def pthdt(r, t):
    r"""Ba hướng chính:

    - **So bậc và đồng nhất hệ số:** phương trình tuyến tính như $P(x+1)-P(x)=q(x)$. Vế trái giảm đúng một bậc nên $\deg P=\deg q+1$.
    - **Tìm nghiệm bằng cách thay giá trị đặc biệt:** với $xP(x-a)=(x-b)P(x)$, thay $x=0$, $x=a$, $x=2a$... được một dãy nghiệm, rồi viết $P(x)=(\text{tích})\cdot Q(x)$.
    - **Đa thức tuần hoàn là hằng số:** $Q(x+a)=Q(x)$ với mọi $x$, $a\ne 0$ thì $Q(x)-Q(0)$ có vô số nghiệm, nên $Q$ là hằng."""
    kieu = r.choice(['hieu', 'hieu', 'tich', 'tich', 'dx']); a = r.choice([1, 1, 2, -1, 3])
    if kieu == 'hieu':
        n = r.choice([2, 2, 3]) if t < .6 else r.choice([3, 4]); P = [0] + [F(r.randint(-6, 6), r.choice([1, 1, 2])) for _ in range(n)]
        if P[-1] == 0: return
        q = [x - y for x, y in zip(hop(P, [a, 1]), P)]
        while q and q[-1] == 0: q.pop()
        if len(q) != n or any(F(x).denominator > 1 for x in q) or max(map(abs, q)) > 60: return
        q = [int(x) for x in q]; ch = 'abcde'[:n]; dk = r.random() < .5; P0 = r.randint(-9, 9); ptq = '+'.join((c + ('x^%d' % (n - i) if n - i > 1 else 'x')) for i, c in enumerate(ch)); L = []
        # hệ số của x^k ở vế trái: sum_j p_j C(j,k) a^(j-k)
        for k in range(n - 1, -1, -1):
            ts = [(math.comb(j, k) * a ** (j - k), ch[n - j]) for j in range(k + 1, n + 1)]; L.append('- Hệ số của $%s$: $%s=%s$, nên $%s=%s$.' % ('x^%d' % k if k > 1 else 'x' if k else 'x^0', da(*reversed(ts)), so(q[k]), ch[n - k - 1], ps(P[k + 1])))
        full = [P0 if dk else 0] + P[1:]
        return {'de': 'Tìm tất cả các đa thức $P(x)$ hệ số thực thoả mãn %s$P(x%s)-P(x)=%s$ với mọi $x$.' % ('$P(0)=%s$ và ' % so(P0) if dk else '', cong(a), dt(q)), 'giai': buoc(('Xác định bậc', 'Nếu $\\deg P=k\\ge 1$ thì $P(x%s)-P(x)$ có bậc $k-1$. Vế phải có bậc $%d$ nên $k=%d$. Đặt $P(x)=%s+P(0)$.' % (cong(a), n - 1, n, ptq)), ('Đồng nhất hệ số', '\n'.join(L)), ('Kết luận', '$P(x)=%s%s$%s.' % (dt(P), '+C' if not dk else cong(P0) if P0 else '', ' với $C$ là hằng số tuỳ ý' if not dk else ''))), 'dap': '$P(x)=%s$%s.' % (dt(P) + '+C' if not dk else dt(full), ', $C$ là hằng số tuỳ ý' if not dk else ''), 'may': {'hoi': 'P(%s) − P(0) (phân số ghi dạng a/b)' % 2, 'dap': [str(gt(P, 2))]}}
    if kieu == 'tich':
        n = r.randint(2, 3 + int(2 * t)); c = r.choice([0, 0, 1, -1, 2, -2]); N = [c + i * a for i in range(n)]; b = c + n * a; dk = r.random() < .5; f = lambda x0: 'x' if not x0 else '(x%s)' % cong(-x0); tich = ''.join(f(z) for z in N); R = [1]
        for z in N: R = nhan(R, [-z, 1])
        assert nhan([-c, 1], hop(R, [-a, 1])) == nhan([-b, 1], R); x1 = next(z for z in range(1, 40) if z not in N); C0 = r.randint(1, 5); v = C0 * gt(R, x1)
        if abs(v) > 3000: return
        L = ['Thay $x=%s$: $0=%s$ nên $P(%s)=0$.' % (so(c), pq_(c - b, 'P(%s)' % so(c)), so(c))] + ['Thay $x=%s$: $%s=%s$ nên $P(%s)=0$.' % (so(z), pq_(z - c, 'P(%s)' % so(z - a)), pq_(z - b, 'P(%s)' % so(z)), so(z)) for z in N[1:]]
        return {'de': 'Tìm tất cả các đa thức $P(x)$ hệ số thực thoả mãn %s$%sP(x%s)=%sP(x)$ với mọi $x$.' % ('$P(%d)=%s$ và ' % (x1, so(v)) if dk else '', f(c), cong(-a), f(b)), 'giai': buoc(('Tìm nghiệm của $P$', '\n\n'.join(L)), ('Tách các nghiệm', 'Viết $P(x)=%s\\,Q(x)$. Thay vào phương trình, hai vế có chung nhân tử $%s%s$, giản ước được $Q(x%s)=Q(x)$ với vô số giá trị $x$, nên với mọi $x$.' % (tich, tich, f(b), cong(-a))), ('Kết luận', '$Q$ là đa thức tuần hoàn nên $Q(x)=C$.%s' % (' Từ $P(%d)=%s$ và $%s=%s$ tại $x=%d$ suy ra $C=%d$.' % (x1, so(v), tich, so(gt(R, x1)), x1, C0) if dk else '')), thu='$%s\\cdot %s=%s%s$, đúng.' % (f(c), ''.join(f(z + a) for z in N), f(b), tich)), 'dap': '$P(x)=%s%s$%s.' % ('C\\,' if not dk else '' if C0 == 1 else C0, tich, ', $C$ là hằng số tuỳ ý' if not dk else ''), 'may': {'hoi': 'Số nghiệm (phân biệt) của P khi P khác 0', 'dap': [n]}}
    a = r.choice([1, 2, 3]); k = r.choice([2 * a * a * i for i in range(-4, 5) if i]); A = k // (2 * a * a); u, v = r.randint(-7, 7), r.randint(-9, 9); f = [v, u, A]; dk = r.random() < .6
    assert [x + y - 2 * z for x, y, z in zip(hop(f, [a, 1]), hop(f, [-a, 1]), f)][:1] == [k]
    return {'de': 'Tìm tất cả các đa thức $P(x)$ hệ số thực thoả mãn %s$P(x+%d)+P(x-%d)=2P(x)%s$ với mọi $x$.' % ('$P(0)=%s$, $P(1)=%s$ và ' % (so(v), so(gt(f, 1))) if dk else '', a, a, cong(k)), 'giai': buoc(('Khử hằng số', 'Đa thức $%s$ thoả mãn $%s$. Đặt $Q(x)=P(x)%s$ thì $Q(x+%d)+Q(x-%d)=2Q(x)$.' % (da((A, 'x^2')), '%s%s-2\\cdot %s=%s' % (da((A, '(x+%d)^2' % a)), cg(da((A, '(x-%d)^2' % a))), dg(da((A, 'x^2'))) if A < 0 else da((A, 'x^2')), so(k)), cg(da((-A, 'x^2'))), a, a)), ('Hiệu là hằng số', 'Viết lại thành $Q(x+%d)-Q(x)=Q(x)-Q(x-%d)$. Đa thức $R(x)=Q(x)-Q(x-%d)$ thoả mãn $R(x+%d)=R(x)$ nên $R$ là hằng số.' % (a, a, a, a)), ('Bậc của $Q$', 'Nếu $\\deg Q=k\\ge 2$ thì $\\deg R=k-1\\ge 1$, mâu thuẫn. Vậy $Q(x)=ux+v$ và $P(x)=%s+ux+v$.%s' % (da((A, 'x^2')), ' Từ $P(0)=%s$ có $v=%s$; từ $P(1)=%s$ có $u=%s$.' % (so(v), so(v), so(gt(f, 1)), so(u)) if dk else '')), thu='$P(x+%d)+P(x-%d)-2P(x)=%s=%s$, đúng.' % (a, a, so(A) + '\\cdot 2\\cdot %d' % (a * a), so(k))), 'dap': '$P(x)=%s$.' % dt(f) if dk else '$P(x)=%s+ux+v$ với $u,v$ là hằng số tuỳ ý.' % da((A, 'x^2')), 'may': {'hoi': 'Hệ số của x² trong P', 'dap': [A]}}
