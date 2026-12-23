# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Số học, phần 4."""
from khung import *
import itertools

@dang('sh', 'Phương trình Pell', 'tinh+', n=32)
def pell(r, t):
    r"""Với $D$ nguyên dương không là số chính phương, phương trình $x^2-Dy^2=1$ luôn có vô số nghiệm nguyên dương. Gọi $(x_1;y_1)$ là nghiệm có $y_1$ nhỏ nhất, mọi nghiệm nguyên dương cho bởi
    $$x_n+y_n\sqrt D=(x_1+y_1\sqrt D)^n,\qquad\begin{cases}x_{n+1}=x_1x_n+Dy_1y_n\\ y_{n+1}=y_1x_n+x_1y_n.\end{cases}$$
    Tìm $(x_1;y_1)$ bằng cách thử $y=1,2,3,\ldots$ đến khi $Dy^2+1$ là số chính phương. Nếu $x^2-Dy^2=-1$ có nghiệm nhỏ nhất $(u;v)$ thì $x_1+y_1\sqrt D=(u+v\sqrt D)^2$, thường nhanh hơn nhiều."""
    D = r.choice([d for d in range(2, 30 + int(70 * t)) if not cphuong(d)]); v = next((v for v in range(1, 14) if cphuong(D * v * v - 1)), None); y = next((y for y in range(1, 13) if cphuong(D * y * y + 1)), None)
    if v and not (y and y < v): y = 2 * v * isqrt(D * v * v - 1)
    if not y: return
    x = isqrt(D * y * y + 1)
    N = [(x, y)]; am = v is not None
    for _ in range(3): a, b = N[-1]; N.append((x * a + D * y * b, y * a + x * b))
    assert all(a * a - D * b * b == 1 for a, b in N) and [z for z in range(1, min(N[1][1], 9000) + 1) if cphuong(D * z * z + 1)] == [z for _, z in N[:2] if z <= 9000]
    k = r.choice(['pt', 'cp', 'cp', 'dem']); kq = N[:3]; H = r.choice([10 ** 3, 10 ** 4, 10 ** 5, 10 ** 6])
    if k == 'dem':
        L = [z for z in N if z[1] < H]
        if len(L) not in (1, 2, 3): return
    de = {'pt': 'Tìm ba nghiệm nguyên dương nhỏ nhất của phương trình $x^2-%dy^2=1$.' % D, 'cp': 'Tìm ba số nguyên dương $n$ nhỏ nhất để $%dn^2+1$ là số chính phương.' % D, 'dem': 'Có bao nhiêu số nguyên dương $n<%s$ để $%dn^2+1$ là số chính phương?' % (so(H), D)}[k]
    ds = [] if k == 'pt' else [('Đưa về phương trình Pell', 'Đặt $%dn^2+1=x^2$, ta được $x^2-%dn^2=1$. Viết $y$ thay cho $n$.' % (D, D))]
    if am: ds.append(('Nghiệm nhỏ nhất', 'Thử $v=1,2,\\ldots$ thì $%dv^2-1$ lần đầu là số chính phương tại $v=%d$: $%d^2-%d\\cdot %d^2=-1$. Do đó\n%s\nvậy $(x_1;y_1)=%s$.' % (D, v, isqrt(D * v * v - 1), D, v, hien('(%d+%s\\sqrt{%d})^2=%s+%s\\sqrt{%d},' % (isqrt(D * v * v - 1), '' if v == 1 else v, D, so(x), so(y), D)), cap(x, y))))
    else: ds.append(('Nghiệm nhỏ nhất', ('Thử lần lượt $y$ ta có bảng:\n' + bang([('y', list(range(1, y + 1))), ('%dy^2+1' % D, [D * z * z + 1 for z in range(1, y + 1)])], 7) + '\n\nSố chính phương đầu tiên là $%s=%s^2$, ' % (so(x * x), so(x)) if y > 1 else 'Với $y=1$ thì $%d+1=%d^2$, ' % (D, x)) + 'vậy $(x_1;y_1)=%s$.' % cap(x, y)))
    ds.append(('Công thức truy hồi', hien('x_{n+1}=%s,\\qquad y_{n+1}=%s.' % (da((x, 'x_n'), (D * y, 'y_n')), da((y, 'x_n'), (x, 'y_n'))), 1)))
    ds.append(('Tính các nghiệm tiếp theo', ', '.join('$(x_%d;y_%d)=%s$' % (i + 2, i + 2, cap(*z)) for i, z in enumerate(N[1:len(L) + 1 if k == 'dem' else 3])) + '.' + (' Dãy $(y_n)$ tăng và $y_{%d}=%s\\ge %s$ nên có đúng $%d$ giá trị.' % (len(L) + 1, so(N[len(L)][1]), so(H), len(L)) if k == 'dem' else '')))
    thu = '$%s^2-%d\\cdot %s^2=%s-%s=1$.' % (so(N[1][0]), D, so(N[1][1]), so(N[1][0] ** 2), so(D * N[1][1] ** 2)) if N[1][0] < 10 ** 5 else None
    return {'de': de, 'giai': buoc(*ds, thu=thu), 'dap': {'pt': '$(x;y)$ là ' + ke([cap(*z) for z in kq], '; ', '; '), 'cp': ke([z[1] for z in kq], '; ', '; '), 'dem': '$%d$' % (len(L) if k == 'dem' else 0)}[k] + '.', 'may': {'hoi': {'pt': 'Nghiệm nhỏ nhất x, y', 'cp': 'Ba giá trị của n', 'dem': 'Số giá trị'}[k], 'dap': {'pt': [x, y], 'cp': [z[1] for z in kq], 'dem': [len(L) if k == 'dem' else 0]}[k]}}

@dang('sh', 'Chứng minh vô nghiệm bằng cách xét số dư', 'tinh', n=50)
def vo_nghiem(r, t):
    r"""Tìm một modulo $m$ sao cho hai vế không thể cùng số dư. Các tập số dư nên thuộc:

    - $x^2\bmod 3\in\{0;1\}$; $x^2\bmod 4\in\{0;1\}$; $x^2\bmod 5\in\{0;1;4\}$; $x^2\bmod 7\in\{0;1;2;4\}$; $x^2\bmod 8\in\{0;1;4\}$; $x^2\bmod 16\in\{0;1;4;9\}$.
    - $x^3\bmod 7\in\{0;1;6\}$; $x^3\bmod 9\in\{0;1;8\}$.
    - $x^4\bmod 5\in\{0;1\}$; $x^4\bmod 16\in\{0;1\}$.

    Chọn $m$: có bình phương thì thử $3,4,5,8$; có lập phương thì thử $7,9$; có luỹ thừa bậc bốn thì thử $5,16$. Ước của một hệ số cũng là modulo tốt, vì số hạng đó biến mất."""
    k = r.choice(['2', '2', '3', '3', '222', '4', '23']); c = r.randint(2, 60 + int(200 * t))
    mu_ = {'2': (2, 2), '3': (3, 3), '222': (2, 2, 2), '4': (4, 4, 4) if r.random() < .5 else (4, 4), '23': (2, 3)}[k]; hs = [1 if i == 0 and r.random() < .6 else r.randint(1, 9) for i in range(len(mu_))]
    if k in ('2', '3') and r.random() < .75: hs[1] = -hs[1]
    if k == '23': hs[1] = -r.randint(1, 9)
    if hs[0] == 1 and hs[1] == -1 and k == '2': return
    if gcd(gcd(*[abs(h) for h in hs[:2]]), c) > 1 or r.random() < .3 and all(h == 1 for h in hs): return
    if all(h > 0 for h in hs) and 3 not in mu_:
        c = r.randint(60, 400) if k != '4' else r.randint(300, 2000)
        if gcd(gcd(*hs[:2]), c) > 1: return
    chon = [m for m in ([3, 4, 5, 7, 8, 11, 13, 16] if 3 not in mu_ else [7, 9, 13, 4, 8]) if c % m not in {sum(h * x ** e for h, x, e in zip(hs, xs, mu_)) % m for xs in itertools.product(range(m), repeat=len(mu_))}]
    if not chon: return
    m = chon[0]; an = 'xyz'[:len(mu_)]; P = lambda e, m: sorted({x ** e % m for x in range(m)}); vt = da(*[(h, '%s^%d' % (v, e)) for h, v, e in zip(hs, an, mu_)]); tp = lambda S: '\\{%s\\}' % ';'.join(map(str, S))
    if any(abs(h) % m == 0 for h in hs) and len(P(mu_[0], m)) > 5: return
    s1 = 'Xét hai vế theo modulo $%d$. ' % m + ' '.join('Với mọi số nguyên $a$, $a^%d$ chia cho $%d$ có số dư thuộc $%s$.' % (e, m, tp(P(e, m))) for e in sorted(set(mu_)))
    T = {0}; tung = []
    for h, v, e in zip(hs, an, mu_):
        Sx = sorted({h * x ** e % m for x in range(m)}); tung.append((h, v, e, Sx)); T = {(a + b) % m for a in T for b in Sx}
    s2 = 'Suy ra ' + ', '.join('$%s\\bmod %d\\in %s$' % (da((h, '%s^%d' % (v, e))), m, tp(S)) if h % m else '$%s\\equiv 0\\pmod{%d}$' % (da((h, '%s^%d' % (v, e))), m) for h, v, e, S in tung) + '. Cộng lại theo mọi cách, vế trái có số dư thuộc\n%s' % hien(tp(sorted(T)) + '.', 1)
    assert c % m not in T; ns = [xs for xs in itertools.product(range(-25, 26), repeat=len(mu_)) if len(mu_) < 3 and sum(h * x ** e for h, x, e in zip(hs, xs, mu_)) == c]; assert not ns
    return {'de': 'Chứng minh rằng phương trình $%s=%d$ không có nghiệm nguyên.' % (vt, c), 'giai': buoc(('Chọn modulo', s1), ('Các số dư của vế trái', s2), ('So với vế phải', '$%s$, không thuộc tập (1). Vậy phương trình không có nghiệm nguyên.' % (m_(c % m, m) if c < m else '%d\\equiv %s' % (c, m_(c % m, m))) if c >= m else 'Vế phải là $%d$, không thuộc tập (1). Vậy phương trình không có nghiệm nguyên.' % c)), 'dap': 'Dùng modulo $%d$.' % m, 'may': {'hoi': 'Một modulo cho mâu thuẫn (số nhỏ nhất trong 3, 4, 5, 7, 8, 9, 11, 13, 16)', 'dap': [min(chon)]} if min(chon) == m else None}

@dang('sh', 'Luỹ thừa cộng hằng số là số chính phương', 'tinh+', n=44)
def mu_cp(r, t):
    r"""Phương trình $a^x+c=y^2$ với $x,y\in\mathbb N$ thường giải trọn bằng hai ý:

    1. Dùng modulo để chứng tỏ $x$ phải chẵn (thử $3,4,5,7,8,\ldots$; để ý $a^x$ với $x$ lẻ chỉ nhận vài số dư).
    2. Khi $x=2k$ thì $c=y^2-(a^k)^2=(y-a^k)(y+a^k)$, vế trái là hằng số nên chỉ có hữu hạn trường hợp.

    Nhớ xét riêng $x=0$ và các $x$ nhỏ nếu modulo chỉ dùng được khi $x$ đủ lớn."""
    a = r.choice([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17] if t > .2 else [2, 3, 5, 7]); c = r.randint(-60, 100 + int(300 * t))
    if c in (0, 1) or a in (4, 9, 16) or len(uoc(c)) > 12: return
    M = []
    for m in [3, 4, 5, 7, 8, 9, 11, 13, 16, 17, 19]:
        Q = {x * x % m for x in range(m)}; O_ = [pow(a, i, m) for i in range(1, 80, 2)]; S = {(v + c) % m for v in O_[2:]}
        if S & Q: continue
        x0 = 1 if not ({(v + c) % m for v in O_} & Q) else 3 if not ({(v + c) % m for v in O_[1:]} & Q) else 5; M.append((x0, len({v for v in O_[(x0 - 1) // 2:]}), m))
    if not M: return
    x0, _, m = min(M); S = sorted({pow(a, i, m) for i in range(x0, 60, 2)}); Q = sorted({x * x % m for x in range(m)}); le = [x for x in range(1, x0, 2) if cphuong(a ** x + c)]
    if len(S) > 5: return
    KQ = [(x, isqrt(a ** x + c)) for x in range(0, 24) if cphuong(a ** x + c)]; P = [(c // v, v) for v in uoc(c) if v > c // v and v + c // v >= 0]
    if not KQ and r.random() < .75: return
    hang = []; ng_ = []
    for u, v in P:
        d = v - u; ok = '\\text{loại}'
        if d % 2 == 0:
            q = d // 2; k = 0
            while a ** k < q: k += 1
            if a ** k == q: ok = 'k=%d' % k; ng_.append((2 * k, (u + v) // 2))
        hang.append((u, v, ps(F(v - u, 2), False), ok))
    assert sorted(ng_ + [(x, isqrt(a ** x + c)) for x in le]) == KQ, (a, c, ng_, KQ)
    f = '%d^x%s' % (a, cong(c)); s1 = 'Giả sử $x$ lẻ%s. Theo modulo $%d$, $%d^x$ có số dư thuộc $\\{%s\\}$, nên $%s$ có số dư thuộc $\\{%s\\}$. Trong khi đó $y^2$ chỉ có số dư thuộc $\\{%s\\}$. Mâu thuẫn, vậy $x$ chẵn%s.' % (', $x\\ge %d$' % x0 if x0 > 1 else '', m, a, ';'.join(map(str, S)), f, ';'.join(map(str, sorted({(v + c) % m for v in S}))), ';'.join(map(str, Q)), ' hoặc $x<%d$' % x0 if x0 > 1 else '')
    ds = [('Trường hợp $x$ lẻ', s1)]
    if x0 > 1: ds.append(('Thử $x$ lẻ nhỏ', ' '.join('$x=%d$: $%d^{%d}%s=%s$ %s.' % (x, a, x, cong(c), so(a ** x + c), 'là số chính phương, $y=%d$' % isqrt(a ** x + c) if cphuong(a ** x + c) else 'không là số chính phương') for x in range(1, x0, 2))))
    ds.append(('Trường hợp $x=2k$', 'Phương trình trở thành\n%s\nHai thừa số có tổng $2y\\ge 0$ và thừa số thứ hai lớn hơn. Đặt $u=y-%d^k$, $v=y+%d^k$ thì $%d^k=\\dfrac{v-u}2$:\n%s' % (hien('(y-%d^k)(y+%d^k)=%s.' % (a, a, so(c)), 1), a, a, a, bang([('u', [h[0] for h in hang]), ('v', [h[1] for h in hang]), ('\\frac{v-u}2', [h[2] for h in hang]), ('k', [h[3] for h in hang])], 7)) if hang else 'Phương trình trở thành $(y-%d^k)(y+%d^k)=%s$; không có cặp ước nào thoả mãn.' % (a, a, so(c))))
    if any(h[3] == 'k=0' for h in hang): ds[-1] = (ds[-1][0], ds[-1][1] + '\n\nLưu ý $k=0$ vẫn được tính vì $%d^0=1$.' % a)
    thu = ', '.join('$%d^{%d}%s=%s=%d^2$' % (a, x, cong(c), so(y * y), y) for x, y in KQ) + '.' if KQ else None
    return {'de': 'Tìm tất cả các cặp số tự nhiên $(x;y)$ thoả mãn $%s=y^2$.' % f, 'giai': buoc(*ds, thu=thu), 'dap': ('$(x;y)$ là ' + ke([cap(*z) for z in KQ], '; ', '; ') if KQ else 'Không có cặp nào') + '.', 'may': {'hoi': 'Số cặp (x; y)', 'dap': [len(KQ)]}}

@dang('sh', 'Chia hết với mọi n', 'tinh', n=40)
def moi_n(r, t):
    r"""Muốn chứng minh $N\mid f(n)$ với mọi $n$ nguyên, phân tích $N$ thành tích các luỹ thừa nguyên tố $p^e$ rồi chứng minh từng cái.

    - Với $f(n)=n^a-n^b$: nếu $p\mid n$ thì $p^b\mid f(n)$; nếu $p\nmid n$ thì theo định lý Euler $n^{\varphi(p^e)}\equiv 1$, dùng được khi $\varphi(p^e)\mid a-b$. Riêng $p=2$ nhớ rằng $n$ lẻ thì $n^2\equiv 1\pmod 8$, $n^4\equiv 1\pmod{16}$.
    - Với $f(n)=a^n+bn+c$: khai triển nhị thức $a^n=(1+m)^n\equiv 1+mn\pmod{m^2}$."""
    if r.random() < .62:
        d = r.choice([2, 4, 6, 8, 10, 12, 16, 18, 20, 24, 30, 36]); b = r.randint(1, 2 + int(3 * t)); a = b + d; N = 1; pp = []
        for p in NT[:12]:
            e = 0
            while e < b and all((n ** a - n ** b) % p ** (e + 1) == 0 for n in range(p ** (e + 1) if p ** (e + 1) < 700 else 700)): e += 1
            if p > 2:
                while e and d % phi(p ** e): e -= 1
            else: e = min(e, 4 if d % 4 == 0 else 3)
            if e: pp.append((p, e))
        if len(pp) < 2: return
        while len(pp) > 4 or (len(pp) > 2 and r.random() < .4): pp.pop(r.randrange(len(pp)))
        N = math.prod(p ** e for p, e in pp); assert all((pow(n, a, N) - pow(n, b, N)) % N == 0 for n in range(min(N, 5000)))
        ds = [('Phân tích', '$%s$. Đặt $f(n)=n^{%d}-%s=%s(n^{%d}-1)$. Các thừa số đôi một nguyên tố cùng nhau nên chỉ cần chứng minh $f(n)$ chia hết cho %s.' % ('%s=%s' % (so(N), ptt(N)), a, 'n^{%d}' % b if b > 1 else 'n', 'n^{%d}' % b if b > 1 else 'n', d, ke([mu(p, e) for p, e in pp])))]
        for p, e in pp:
            q = p ** e; s = 'Nếu $%d\\mid n$ thì $%s\\mid %s$. ' % (p, mu(p, b), 'n^{%d}' % b) if b > 1 else 'Nếu $%d\\mid n$ thì rõ ràng $%d\\mid f(n)$. ' % (p, p)
            f = phi(q)
            if p == 2 and e >= 3: s += 'Nếu $n$ lẻ thì $n^2\\equiv 1\\pmod 8$%s, mà $%d\\mid %d$ nên $n^{%d}\\equiv 1\\pmod{%d}$.' % (' và do đó $n^4\\equiv 1\\pmod{16}$' if e == 4 else '', 4 if e == 4 else 2, d, d, q)
            elif q == 2: s += 'Nếu $n$ lẻ thì $n^{%d}-1$ chẵn.' % d
            else: s += 'Nếu $%d\\nmid n$ thì theo định lý %s $n^{%d}\\equiv 1\\pmod{%d}$, mà $%d\\mid %d$ nên $n^{%d}\\equiv 1\\pmod{%d}$.' % (p, 'Fermat nhỏ' if e == 1 else 'Euler', f, q, f, d, d, q)
            ds.append(('Chia hết cho $%s$' % mu(p, e), s + ' Cả hai trường hợp đều có $%s\\mid f(n)$.' % mu(p, e)))
        return {'de': 'Chứng minh rằng $n^{%d}-%s$ chia hết cho $%s$ với mọi số nguyên $n$.' % (a, 'n^{%d}' % b if b > 1 else 'n', so(N)), 'giai': buoc(*ds, thu='$n=2$: $2^{%d}-%d=%s=%s\\cdot %s$.' % (a, 2 ** b, so(2 ** a - 2 ** b), so(N), so((2 ** a - 2 ** b) // N))), 'dap': 'Đã chứng minh.'}
    m = r.randint(2, 12 + int(15 * t)); a = m + 1; k, h = r.choice([1, 1, 2, 3, 4, 5]), r.randint(-4, 5); N = m * m; b0, c0 = -k * m + h * N, -k
    if abs(b0) > 400 or not b0: return
    f = da((k, '\\cdot %d^n' % a) if k > 1 else (1, '%d^n' % a), (b0, 'n'), (c0, '')); assert all((k * pow(a, n, N) + b0 * n + c0) % N == 0 for n in range(60))
    s1 = 'Viết $%d=1+%d$. Theo nhị thức Newton\n%s\nMọi số hạng từ $\\binom n2%d^2$ trở đi đều chia hết cho $%d^2=%d$ nên\n%s' % (a, m, hien('%d^n=(1+%d)^n=1+%dn+\\binom n2%d^2+\\cdots+%d^n.' % (a, m, m, m, m)), m, m, N, hien('%d^n\\equiv 1+%dn\\pmod{%d}.' % (a, m, N), 1))
    s2 = 'Từ (1): $%s\\equiv %s%s=%s$.' % (f, ('%d(1+%dn)' % (k, m) if k > 1 else '1+%dn' % m), da((b0, 'n'), (c0, '')) if b0 < 0 else '+' + da((b0, 'n'), (c0, '')), '%dn' % (k * m + b0) if k * m + b0 else '0') + (' Số này chia hết cho $%d$ vì $%s=%s\\cdot %d$.' % (N, so(k * m + b0), so(h), N) if h else '')
    return {'de': 'Chứng minh rằng $%s$ chia hết cho $%d$ với mọi số tự nhiên $n$.' % (f, N), 'giai': buoc(('Khai triển nhị thức', s1), ('Thay vào', s2), thu='$n=2$: $%s=%s=%d\\cdot %s$.' % (('%d\\cdot ' % k if k > 1 else '') + '%d^2%s%s' % (a, cong(2 * b0), cong(c0)), so(k * a * a + 2 * b0 + c0), N, so((k * a * a + 2 * b0 + c0) // N))), 'dap': 'Đã chứng minh.'}
