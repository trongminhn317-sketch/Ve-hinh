# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Số học, phần 1."""
from khung import *

@dang('sh', 'Thuật toán Euclid và hệ thức Bézout', n=40)
def euclid(r, t):
    r"""Với $a,b$ nguyên dương, chia liên tiếp $a=bq+r$ rồi thay cặp $(a;b)$ bởi $(b;r)$. Vì $\gcd(a,b)=\gcd(b,r)$ nên số dư khác $0$ cuối cùng chính là $\gcd(a,b)$.

    Muốn tìm $x,y$ thoả mãn $ax+by=\gcd(a,b)$, viết lần lượt từng số dư dưới dạng $ua+vb$: số dư mới bằng số dư đứng trước nó hai bước trừ đi $q$ lần số dư đứng ngay trước nó. Cách này không phải thế ngược nên ít nhầm dấu hơn."""
    L = int(60 + 2500 * t ** 1.5); a = r.randint(L // 2, L); b = r.randint(L // 5, a - 1); g = gcd(a, b)
    if a % b == 0 or (r.random() < .6 and g == 1): return
    x0, x1, y0, y1, u, v = 1, 0, 0, 1, a, b; chia = []; the = []; 
    while v:
        q = u // v; s = u - q * v; chia.append('%s&=%s\\cdot %s+%s' % (so(u), so(q), so(v), so(s)))
        X, Y = x0 - q * x1, y0 - q * y1
        if s: the.append('%s&=%s-%s\\cdot %s=%s' % (so(s), so(u), so(q), so(v), da((X, 'a'), (Y, 'b'))))
        x0, x1, y0, y1, u, v = x1, X, y1, Y, v, s
    if not 3 <= len(chia) <= 9: return
    assert u == g and a * x0 + b * y0 == g
    return {'de': 'Tìm $d=\\gcd(%s,%s)$ và một cặp số nguyên $(x;y)$ thoả mãn $%s=d$.' % (so(a), so(b), da((a, 'x'), (b, 'y'))),
        'giai': buoc(('Chia liên tiếp', can(chia) + '\n\nSố dư khác $0$ cuối cùng là $%s$, vậy $d=%s$.' % (so(g), so(g))),
                     ('Viết các số dư theo $a=%s$ và $b=%s$' % (so(a), so(b)), can(the)),
                     thu='$%s\\cdot %s+%s\\cdot %s=%s%s=%s$.' % (so(a), ng(x0), so(b), ng(y0), so(a * x0), cong(b * y0), so(g))),
        'dap': '$d=%s$; một cặp thoả mãn là $(x;y)=%s$.' % (so(g), cap(x0, y0)), 'may': {'hoi': 'gcd(%d, %d)' % (a, b), 'dap': [g]}}

LOI = [('Một cửa hàng xếp hết {c} quyển vở vào các thùng, mỗi thùng lớn chứa đúng {a} quyển, mỗi thùng nhỏ chứa đúng {b} quyển.', 'số thùng lớn', 'số thùng nhỏ'),
       ('Một sợi dây dài {c} cm được cắt hết thành các đoạn dài {a} cm và các đoạn dài {b} cm.', 'số đoạn dài ${a}$ cm', 'số đoạn dài ${b}$ cm'),
       ('Một đoàn {c} người đi thuyền, mỗi thuyền to chở đúng {a} người, mỗi thuyền con chở đúng {b} người, không thuyền nào thừa chỗ.', 'số thuyền to', 'số thuyền con'),
       ('Bạn An trả đúng {c} nghìn đồng bằng các phiếu loại {a} nghìn và loại {b} nghìn.', 'số phiếu loại ${a}$ nghìn', 'số phiếu loại ${b}$ nghìn')]
def _rieng(a, b, c):
    """nghiệm riêng của ax+by=c, gcd=1: xét theo mod |b|; trả về (x0, y0, lời)"""
    m = abs(b)
    if m == 1: return 0, c // b, 'Thấy ngay $x_0=0$, $y_0=%s$.' % so(c // b)
    a1, c1 = a % m, c % m; u = pow(a1, -1, m); x = u * c1 % m; y = (c - a * x) // b
    s = 'Xét (1) theo mod $%s$: $%s\\equiv %s$. ' % (so(m), da((a1, 'x')), m_(c1, m))
    s += 'Suy ra $x\\equiv %s$. ' % m_(x, m) if a1 == 1 else 'Vì $%s\\cdot %s=%s\\equiv 1\\pmod{%s}$ nên $x\\equiv %s\\cdot %s\\equiv %s$. ' % (so(a1), so(u), so(a1 * u), so(m), so(u), so(c1), m_(x, m))
    return x, y, s + 'Lấy $x_0=%s$ thì $y_0=%s$.' % (so(x), so(y))
@dang('sh', 'Phương trình bậc nhất hai ẩn', n=48)
def bac_nhat(r, t):
    r"""Phương trình $ax+by=c$ có nghiệm nguyên khi và chỉ khi $\gcd(a,b)\mid c$. Khi đó chia hai vế cho $\gcd(a,b)$ để được $\gcd(a,b)=1$, tìm một nghiệm riêng $(x_0;y_0)$ rồi trừ vế với vế:
    $$a(x-x_0)=-b(y-y_0).$$
    Vì $\gcd(a,b)=1$ nên $b\mid x-x_0$, từ đó $x=x_0+bk$, $y=y_0-ak$ với $k\in\mathbb Z$. Nếu đề đòi nghiệm tự nhiên thì giải thêm $x\ge 0$, $y\ge 0$ theo $k$.

    Nghiệm riêng tìm nhanh nhất bằng cách xét phương trình theo modulo hệ số nhỏ hơn."""
    k = r.choice(['ng', 'ng', 'tn', 'tn', 'loi']); H = int(9 + 70 * t)
    a, b = r.randint(3, H), r.randint(2, H)
    if a == b: return
    g = gcd(a, b)
    if k == 'ng':
        if r.random() < .5: b = -b
        c = r.randint(-6 * H, 6 * H)
        if c == 0 or abs(c) in (abs(a), abs(b)): return
        if c % g:
            if r.random() < .75: return
            de = 'Tìm tất cả nghiệm nguyên của phương trình $%s=%s$.' % (da((a, 'x'), (b, 'y')), so(c))
            return {'de': de, 'giai': buoc(('Xét ước chung của các hệ số', 'Ta có $\\gcd(%s,%s)=%s$ nên với mọi $x,y$ nguyên, vế trái chia hết cho $%s$. Vế phải $%s$ chia cho $%s$ dư $%s$, không chia hết. Hai vế không thể bằng nhau.' % (so(a), so(abs(b)), so(g), so(g), so(c), so(g), so(c % g)))), 'dap': 'Phương trình không có nghiệm nguyên.', 'may': {'hoi': 'Phương trình có nghiệm nguyên không? 1 là có, 0 là không', 'dap': [0]}}
    else:
        x, y = r.randint(0, 5 + int(8 * t)), r.randint(0, 5 + int(8 * t)); c = a * x + b * y
        if c < a + b: return
    A, B, C = a // g, b // g, c // g
    if abs(B) > A and r.random() < .5: a, b, A, B = (b, a, B, A) if b > 0 else (a, b, A, B)
    x0, y0, loi = _rieng(A, B, C); mm = abs(B); sg = 1 if B > 0 else -1
    pt_ = da((A, 'x'), (B, 'y')) + '=' + so(C); ds = []
    if g > 1: ds.append(('Rút gọn', '$\\gcd(%s,%s)=%s$ và $%s\\mid %s$. Chia hai vế cho $%s$:\n%s' % (so(a), so(abs(b)), so(g), so(g), so(c), so(g), hien(pt_, 1))))
    else: ds.append(('Điều kiện có nghiệm', '$\\gcd(%s,%s)=1$ nên phương trình\n%s\ncó nghiệm nguyên.' % (so(a), so(abs(b)), hien(pt_, 1))))
    ds.append(('Một nghiệm riêng', loi))
    xt, yt = da((x0, ''), (mm, 'k')), da((y0, ''), (-sg * A, 'k'))
    ds.append(('Nghiệm tổng quát', 'Trừ (1) cho $%s\\cdot %s%s\\cdot %s=%s$ được $%s(x%s)=%s(y%s)$. Vì $\\gcd(%s,%s)=1$ nên $%s\\mid x%s$. Đặt $x=%s$, thay vào được $y=%s$, với $k\\in\\mathbb Z$.' % (
        so(A), ng(x0), ('+' + so(B)) if B > 0 else so(B), ng(y0), so(C), '' if A == 1 else so(A), tru(x0), '-' if -B == -1 else '' if -B == 1 else so(-B), tru(y0), so(A), so(mm), so(mm), tru(x0), xt, yt)))
    for q in range(-6, 7): assert A * (x0 + mm * q) + B * (y0 - sg * A * q) == C
    if k == 'ng':
        S = {(x, (C - A * x) // B) for x in range(-150, 151) if (C - A * x) % B == 0}; T = {(x0 + mm * q, y0 - sg * A * q) for q in range(-400, 401)}; assert S == {z for z in T if abs(z[0]) <= 150}
        return {'de': 'Tìm tất cả nghiệm nguyên của phương trình $%s=%s$.' % (da((a, 'x'), (b, 'y')), so(c)), 'giai': buoc(*ds, thu='$%s(%s)%s(%s)=%s%s=%s$.' % (so(a), xt, ('+' + so(b)) if b > 0 else so(b), yt, so(a * x0), cong(b * y0), so(c))),
                'dap': '$(x;y)=(%s;\\,%s)$ với $k\\in\\mathbb Z$.' % (xt, yt), 'may': {'hoi': 'Nghiệm có x nguyên không âm nhỏ nhất: nhập x, y', 'dap': [x0 % mm, (C - A * (x0 % mm)) // B]}}
    lo, hi = math.ceil(F(-x0, mm)), math.floor(F(y0, A)); N = [(x0 + mm * q, y0 - A * q) for q in range(lo, hi + 1)]
    assert N == sorted((x, (C - A * x) // B) for x in range(0, C // A + 1) if (C - A * x) % B == 0)
    if not 1 <= len(N) <= 7: return
    ds.append(('Chọn nghiệm không âm', '$x\\ge 0$ và $y\\ge 0$ tương đương $%s\\ge 0$ và $%s\\ge 0$, chỉ có $k=%s$ thoả mãn.' % (xt, yt, so(lo)) if lo == hi else '$x\\ge 0$ và $y\\ge 0$ tương đương $%s\\ge 0$ và $%s\\ge 0$, tức $%s\\le k\\le %s$. Thay lần lượt được %d nghiệm.' % (xt, yt, so(lo), so(hi), len(N))))
    thu = 'với $%s$: $%s\\cdot %s+%s\\cdot %s=%s$.' % (cap(*N[0]), so(a), so(N[0][0]), so(b), so(N[0][1]), so(c)); nghiem = ke([cap(*z) for z in N], '; ', '; ')
    if k == 'tn': return {'de': 'Tìm tất cả các cặp số tự nhiên $(x;y)$ thoả mãn $%s=%s$.' % (da((a, 'x'), (b, 'y')), so(c)), 'giai': buoc(*ds, thu='Chẳng hạn ' + thu), 'dap': '$(x;y)$ là ' + nghiem + '.', 'may': {'hoi': 'Số cặp (x; y)', 'dap': [len(N)]}}
    m, tx, ty = r.choice(LOI); m, tx, ty = [z.replace('${a}$', '$%s$' % so(a)).replace('${b}$', '$%s$' % so(b)).replace('{a}', '$%s$' % so(a)).replace('{b}', '$%s$' % so(b)).replace('{c}', '$%s$' % so(c)) for z in (m, tx, ty)]
    ds.insert(0, ('Lập phương trình', 'Gọi $x$ là %s, $y$ là %s, $x,y\\in\\mathbb N$. Ta có $%s=%s$.' % (tx, ty, da((a, 'x'), (b, 'y')), so(c))))
    return {'de': m + ' Tìm %s và %s trong mọi trường hợp có thể (cho phép bằng $0$).' % (tx, ty), 'giai': buoc(*ds, thu='Chẳng hạn ' + thu), 'dap': '(%s; %s) là ' % (tx, ty) + nghiem + '.', 'may': {'hoi': 'Số trường hợp', 'dap': [len(N)]}}

@dang('sh', 'Phân số rút gọn được', 'tinh', n=36)
def rut_gon(r, t):
    r"""Muốn biết khi nào $an+b$ và $cn+d$ có ước chung lớn hơn $1$, gọi $p$ là một ước nguyên tố chung rồi khử $n$:
    $$p\mid c(an+b)-a(cn+d)=bc-ad.$$
    Số $bc-ad$ không phụ thuộc $n$ nên chỉ có vài giá trị $p$ phải xét. Với mỗi $p$, giải $an+b\equiv 0\pmod p$ rồi kiểm tra luôn $cn+d\equiv 0\pmod p$."""
    H = int(5 + 14 * t); a, c = r.randint(2, H), r.randint(2, H); b, d = r.randint(-H, H), r.randint(-H, H)
    K = b * c - a * d
    if not b or not d or a == c or d % c == 0 or abs(K) < 3 or gcd(gcd(a, b), gcd(c, d)) > 1 or gcd(a, b) > 1 or gcd(c, d) > 1: return
    P = sorted(pt(K))
    if len(P) > 3 or P[-1] > 60 or (t > .5 and len(P) < 2): return
    lop = []; ds = []
    for p in P:
        if a % p: x = -b * pow(a, -1, p) % p
        elif b % p: ds.append((p, '$%s$ chia hết cho $%d$ còn $%s$ thì không, nên $%s$ không bao giờ chia hết cho $%d$. Loại.' % (so(a) + 'n', p, so(b), da((a, 'n'), (b, '')), p))); continue
        else: return
        assert (c * x + d) % p == 0; lop.append((x, p))
        a1, b1 = a % p, -b % p; s = '$%s\\equiv 0\\pmod{%d}$ tương đương $%s\\equiv %d\\pmod{%d}$' % (da((a, 'n'), (b, '')), p, da((a1, 'n')), b1, p)
        if a1 != 1: s += ', tức $n\\equiv %d\\pmod{%d}$' % (x, p)
        ds.append((p, s + '. Khi đó $%s\\equiv %s=%s\\equiv 0\\pmod{%d}$, thoả mãn.' % (da((c, 'n'), (d, '')), so(c) + '\\cdot %d%s' % (x, cong(d)), so(c * x + d), p)))
    if not lop: return
    for n in range(-300, 300): assert (gcd(a * n + b, c * n + d) > 1) == any((n - x) % p == 0 for x, p in lop)
    A, B = da((a, 'n'), (b, '')), da((c, 'n'), (d, ''))
    return {'de': 'Tìm tất cả số nguyên $n$ để phân số $\\dfrac{%s}{%s}$ rút gọn được.' % (A, B),
        'giai': buoc(('Khử $n$', 'Phân số rút gọn được khi và chỉ khi có số nguyên tố $p$ là ước chung của tử và mẫu. Khi đó\n%s\nVì %s nên %s.' % (hien('p\\mid %s(%s)-%s(%s)=%s.' % (so(c), A, so(a), B, so(K)), 1), '$%s$ là số nguyên tố' % so(abs(K)) if nto(abs(K)) else ptn(K), '$p=%d$' % P[0] if len(P) == 1 else '$p\\in\\{%s\\}$' % ';'.join(map(str, P)))), *[('Trường hợp $p=%d$' % p, s) for p, s in ds],
                     thu='$n=%d$ cho $\\dfrac{%s}{%s}$, cả tử và mẫu chia hết cho $%d$.' % (lop[0][0], so(a * lop[0][0] + b), so(c * lop[0][0] + d), lop[0][1])),
        'dap': ' hoặc '.join('$n\\equiv %d\\pmod{%d}$' % z for z in lop) + '.', 'may': {'hoi': 'Số nguyên dương n nhỏ nhất để phân số rút gọn được', 'dap': [next(n for n in range(1, 99) if gcd(a * n + b, c * n + d) > 1)]}}

@dang('sh', 'Tìm n để biểu thức nhận giá trị nguyên', 'tinh', n=48)
def gia_tri_nguyen(r, t):
    r"""Mục tiêu luôn là đưa về "mẫu là ước của một hằng số".

    - Mẫu là $n+d$: chia đa thức, số dư là hằng số $R$, vậy $n+d\mid R$.
    - Mẫu là $cn+d$ với $c>1$: nhân tử với $c$ để khử $n$, được $cn+d\mid bc-ad$. Đây chỉ là điều kiện cần, phải thử lại.
    - Mẫu là $n^2+k$: chia đa thức được dư $rn+s$, nhân thêm $rn-s$ để có $n^2+k\mid r^2k+s^2$. Cũng chỉ là điều kiện cần, phải thử lại."""
    k = 1 if t < .3 else r.choice([1, 2, 2, 3, 3])
    if k == 1:
        a, b, c, d = r.randint(1, 5), r.randint(-9, 9), r.randint(-20, 20), r.choice([i for i in range(-7, 8) if i]); R = a * d * d - b * d + c
        if abs(R) < 3 or len(uoc(R)) > 6 or not b: return
        T, M = da((a, 'n^2'), (b, 'n'), (c, '')), da((1, 'n'), (d, '')); N = sorted(u - d for u in uoc2(R)); th = da((a, 'n'), (b - a * d, ''))
        assert N == [n for n in range(-500, 500) if n + d and (a * n * n + b * n + c) % (n + d) == 0]
        n0 = N[-1]; v = (a * n0 * n0 + b * n0 + c) // (n0 + d)
        g = buoc(('Chia đa thức', hien('%s=(%s)(%s)%s' % (T, M, th, cong(R)), 1)), ('Điều kiện', 'Vì $%s$ nguyên với mọi $n$ nguyên nên $A$ nguyên khi và chỉ khi $%s\\mid %s$, tức $%s$ nhận các giá trị %s.' % (th, M, so(abs(R)), M, ke(['\\pm %s' % so(x) for x in uoc(R)]))), ('Tính $n$', bang([(M, uoc2(R)), ('n', [u - d for u in uoc2(R)])])), thu='$n=%s$ cho $A=\\dfrac{%s}{%s}=%s$.' % (so(n0), so(a * n0 * n0 + b * n0 + c), so(n0 + d), so(v)))
        de = 'Tìm tất cả số nguyên $n$ để $A=\\dfrac{%s}{%s}$ là số nguyên.' % (T, M)
    elif k == 2:
        a, c, b, d = r.randint(2, 9), r.randint(2, 7), r.randint(-15, 15), r.randint(-9, 9); K = b * c - a * d
        if not b or gcd(c, d) > 1 or abs(K) < 6 or len(uoc(K)) > 8 or gcd(a, b) > 1 or a % c == 0: return
        T, M = da((a, 'n'), (b, '')), da((c, 'n'), (d, '')); U = [u for u in uoc2(K) if (u - d) % c == 0]; C = [(u - d) // c for u in U]; N = sorted(n for n in C if (a * n + b) % (c * n + d) == 0)
        assert N == [n for n in range(-900, 900) if (a * n + b) % (c * n + d) == 0]
        if not N: return
        g = buoc(('Khử $n$', 'Nếu $A$ nguyên thì $%s$ là ước của $%s(%s)-%s(%s)=%s$, tức\n%s' % (M, so(c), T, so(a), M, so(K), hien('%s\\mid %s.' % (M, so(abs(K))), 1))), ('Các giá trị có thể', 'Các ước của $%s$ là %s. Mẫu $%s$ chia cho $%d$ dư $%d$, nên chỉ giữ %s, ứng với %s.' % (so(abs(K)), ke(['\\pm %s' % so(x) for x in uoc(K)]), M, c, d % c, ke(U), ke(['n=%s' % so(n) for n in C]))),
                 ('Thử từng giá trị', 'Điều kiện (1) chỉ là cần. Tính trực tiếp:\n' + bang([('n', C), ('A', [ps(F(a * n + b, c * n + d), False) for n in C])], 8))); de = 'Tìm tất cả số nguyên $n$ để $A=\\dfrac{%s}{%s}$ là số nguyên.' % (T, M)
    else:
        q, a, b, c = r.randint(1, 5), r.randint(-4, 4), r.randint(-8, 8), r.randint(-9, 9); rr, s = b - q, c - a * q; K = rr * rr * q + s * s
        if abs(rr) < 2 or not s or K > 600 or len(uoc(K)) > 12: return
        f = lambda n: n ** 3 + a * n * n + b * n + c; T, M = da((1, 'n^3'), (a, 'n^2'), (b, 'n'), (c, '')), 'n^2+%d' % q; du = da((rr, 'n'), (s, ''))
        U = [u for u in uoc(K) if u >= q and cphuong(u - q)]; C = sorted({e * isqrt(u - q) for u in U for e in (1, -1)}); N = [n for n in C if f(n) % (n * n + q) == 0]
        assert N == [n for n in range(-700, 700) if f(n) % (n * n + q) == 0]
        if not N or len(C) > 8: return
        g = buoc(('Chia đa thức', hien('%s=(%s)(%s)%s' % (T, M, da((1, 'n'), (a, '')), du if du.startswith('-') else '+' + du), 1) + '\n\nVậy cần $%s\\mid %s$.' % (M, du)), ('Đưa về hằng số', 'Nhân thêm $%s$: $%s$ là ước của $(%s)(%s)=%s$. Mặt khác $%s=%s(%s)-%s$ nên\n%s' % (da((rr, 'n'), (-s, '')), M, du, da((rr, 'n'), (-s, '')), da((rr * rr, 'n^2'), (-s * s, '')), da((rr * rr, 'n^2'), (-s * s, '')), so(rr * rr), M, so(K), hien('%s\\mid %s.' % (M, so(K)), 2))),
                 ('Các giá trị có thể', 'Trong các ước dương của %s, số có dạng $%s$ là %s. Vậy %s.' % (ptn(K), M, ke(U), tap('n', C))), ('Thử từng giá trị', bang([('n', C), (T, [f(n) for n in C]), (M, [n * n + q for n in C]), ('A', [ps(F(f(n), n * n + q), False) for n in C])], 7)))
        de = 'Tìm tất cả số nguyên $n$ để $A=\\dfrac{%s}{%s}$ là số nguyên.' % (T, M)
    return {'de': de, 'giai': g, 'dap': tap('n', N) + '.', 'may': {'hoi': 'Các giá trị của n, cách nhau dấu phẩy', 'dap': N}}

@dang('sh', 'Đưa về phương trình tích', 'tinh', n=48)
def pt_tich(r, t):
    r"""Phương trình $xy+ax+by=c$: cộng $ab$ vào hai vế được $(x+b)(y+a)=c+ab$, rồi lấy từng cặp ước.

    Nếu hệ số của $xy$ là $m>1$: nhân hai vế với $m$ trước, được $(mx+b)(my+a)=mc+ab$. Lúc này phải loại những cặp ước không cho $x,y$ nguyên."""
    m = 1 if t < .45 else r.randint(2, 5); a, b = r.choice([i for i in range(-9, 10) if i]), r.choice([i for i in range(-9, 10) if i]); c = r.randint(-40, 60); K = m * c + a * b
    if not c or K == 0 or not 2 <= len(uoc(K)) <= (6 if m == 1 else 9) or abs(K) < 5 or gcd(gcd(m, a), gcd(b, c)) > 1: return
    if m > 1 and (gcd(m, a) > 1 or gcd(m, b) > 1): return
    duong = r.random() < .35; U = uoc2(K); P = [(u, K // u) for u in U]; N = sorted(((u - b) // m, (v - a) // m) for u, v in P if (u - b) % m == 0 and (v - a) % m == 0)
    assert N == sorted((x, (c - a * x) // (m * x + b)) for x in range(-3000, 3000) if m * x + b and (c - a * x) % (m * x + b) == 0)
    S = [z for z in N if min(z) > 0] if duong else N
    if not S: return
    f = lambda q, x: da((q, x)); V = da((m, 'xy'), (a, 'x'), (b, 'y')); X, Y = da((m, 'x'), (b, '')), da((m, 'y'), (a, ''))
    b1 = ('Cộng $%s$ vào hai vế:\n' % ng(a * b) if m == 1 else 'Nhân hai vế với $%d$ rồi cộng $%s$:\n' % (m, ng(a * b))) + hien('(%s)(%s)=%s.' % (X, Y, so(K)), 1)
    if m == 1: b2 = '$%s$ và $%s$ là hai số nguyên có tích $%s$:\n' % (X, Y, so(K)) + bang([(X, U), (Y, [K // u for u in U]), ('x', [u - b for u in U]), ('y', [K // u - a for u in U])])
    else:
        G = [(u, v) for u, v in P if (u - b) % m == 0 and (v - a) % m == 0]; b2 = '$%s$ chia $%d$ dư $%d$ và $%s$ chia $%d$ dư $%d$. Trong các cách viết $%s$ thành tích hai số nguyên, chỉ các cặp sau thoả mãn:\n' % (X, m, b % m, Y, m, a % m, so(K)) + bang([(X, [g[0] for g in G]), (Y, [g[1] for g in G]), ('x', [(g[0] - b) // m for g in G]), ('y', [(g[1] - a) // m for g in G])])
    ds = [('Phân tích thành tích', b1), ('Xét các cặp ước', b2)]
    if duong: ds.append(('Chọn nghiệm nguyên dương', 'Trong bảng, chỉ giữ các cột có $x>0$ và $y>0$.'))
    x, y = S[-1]; return {'de': 'Tìm tất cả các cặp số nguyên%s $(x;y)$ thoả mãn $%s=%s$.' % (' dương' if duong else '', V, so(c)), 'giai': buoc(*ds, thu='Với $%s$: $%s=%s$.' % (cap(x, y), '+'.join(z for z in [('%d\\cdot ' % m if m > 1 else '') + ng(x) + '\\cdot ' + ng(y), ng(a) + '\\cdot ' + ng(x), ng(b) + '\\cdot ' + ng(y)]), so(c))), 'dap': '$(x;y)$ là ' + ke([cap(*z) for z in S], '; ', '; ') + '.', 'may': {'hoi': 'Số cặp (x; y)', 'dap': [len(S)]}}

@dang('sh', 'Tổng hai phân số đơn vị', 'tinh', n=36)
def phan_so_don_vi(r, t):
    r"""Với $\dfrac1x+\dfrac1y=\dfrac pq$ ($x,y$ nguyên dương), quy đồng được $q(x+y)=pxy$. Nhân với $p$ rồi cộng $q^2$:
    $$(px-q)(py-q)=q^2.$$
    Vì $\dfrac1x<\dfrac pq$ nên $px-q>0$, tương tự $py-q>0$. Vậy chỉ phải xét các ước dương của $q^2$. Có thể giả sử $x\le y$ để giảm một nửa số trường hợp."""
    p = 1 if t < .4 else r.randint(2, 6); q = r.randint(4, 40 + int(40 * t))
    if gcd(p, q) > 1 or p >= q or len(uoc(q * q)) > 27: return
    P = [(u, q * q // u) for u in uoc(q * q) if u <= q]; G = [(u, v) for u, v in P if (u + q) % p == 0 and (v + q) % p == 0]; N = [((u + q) // p, (v + q) // p) for u, v in G]
    if not N: return
    assert sorted(N) == sorted((x, y) for x in range(1, 2 * q // p + 1) for y in [F(p, q) - F(1, x)] if y > 0 and y.numerator == 1 for y in [y.denominator] if y >= x)
    X, Y = da((p, 'x'), (-q, '')), da((p, 'y'), (-q, ''))
    d1 = 'Quy đồng: $%s=%s$. ' % (da((q, '(x+y)')), da((p, 'xy'))) + ('' if p == 1 else 'Nhân hai vế với $%d$. ' % p) + 'Chuyển vế và cộng $%d^2$:\n' % q + hien('(%s)(%s)=%s.' % (X, Y, so(q * q)), 1)
    d2 = 'Vì $\\frac1x<\\frac{%d}{%d}$ nên $%s>0$, tương tự $%s>0$. Do $x\\le y$ nên $%s\\le %d$.' % (p, q, X, Y, X, q)
    d3 = ('Các ước dương không quá $%d$ của $%s=%s$ là %s. ' % (q, so(q * q), ptt(q * q), ke([u for u, _ in P]))) + ('' if p == 1 else 'Cần $%d\\mid %s+%d$ và $%d\\mid %s+%d$; các cặp thoả mãn:' % (p, 'u', q, p, 'v', q)).replace('u+', '(%s)+' % X).replace('v+', '(%s)+' % Y) + '\n' + bang([(X, [g[0] for g in G]), (Y, [g[1] for g in G]), ('x', [z[0] for z in N]), ('y', [z[1] for z in N])], 7)
    x, y = N[0]; return {'de': 'Tìm tất cả các cặp số nguyên dương $(x;y)$ với $x\\le y$ thoả mãn $\\dfrac1x+\\dfrac1y=\\dfrac{%d}{%d}$.' % (p, q), 'giai': buoc(('Đưa về phương trình tích', d1), ('Chặn', d2), ('Xét các ước', d3), thu='$\\frac1{%s}+\\frac1{%s}=\\frac{%d}{%d}$.' % (so(x), so(y), p, q)), 'dap': '$(x;y)$ là ' + ke([cap(*z) for z in N], '; ', '; ') + '.', 'may': {'hoi': 'Số cặp (x; y) với x ≤ y', 'dap': [len(N)]}}

@dang('sh', 'Tam thức là số chính phương', 'tinh', n=44)
def tam_thuc_cp(r, t):
    r"""Đặt $n^2+kn+m=t^2$ với $t\in\mathbb N$ rồi tách bình phương.

    - $k$ chẵn: $t^2-\left(n+\frac k2\right)^2=m-\frac{k^2}4$.
    - $k$ lẻ: nhân $4$, được $(2t)^2-(2n+k)^2=4m-k^2$.

    Vế trái là hiệu hai bình phương nên phân tích thành tích, vế phải là hằng số. Hai thừa số có tổng dương và cùng tính chẵn lẻ, nhờ đó loại được nhiều trường hợp."""
    k, m = r.randint(-15, 15), r.randint(-60, 90 + int(200 * t)); tn = r.random() < .5
    if not k or not m: return
    chan = k % 2 == 0; M = m - k * k // 4 if chan else 4 * m - k * k
    if M == 0 or len(uoc(M)) > 10 or abs(M) < 5: return
    P = []
    for v in uoc(M):   # v > 0 là thừa số lớn hơn: t+N, u = M/v = t-N hoặc ngược lại
        u = M // v
        if u + v < 0 or abs(u) > v: continue
        P.append((u, v))
    G = [(u, v) for u, v in P if (u + v) % 2 == 0]
    if chan: Tt = lambda u, v: (u + v) // 2; Nn = lambda u, v: [(v - u) // 2 - k // 2, (u - v) // 2 - k // 2]
    else: Tt = lambda u, v: (u + v) // 4; Nn = lambda u, v: [((v - u) // 2 - k) // 2, ((u - v) // 2 - k) // 2]
    KQ = sorted({(n, Tt(u, v)) for u, v in G for n in Nn(u, v)}); S = sorted({n for n, _ in KQ if not tn or n >= 0})
    dung = [n for n in range(-6000, 6001) if cphuong(n * n + k * n + m) and (not tn or n >= 0)]; assert S == dung, (k, m, S, dung)
    if not S or len(S) > 10: return
    f = da((1, 'n^2'), (k, 'n'), (m, '')); N = da((1, 'n'), (k // 2, '')) if chan else da((2, 'n'), (k, '')); T = 't' if chan else '2t'
    b1 = 'Đặt $%s=t^2$, $t\\in\\mathbb N$. ' % f + ('' if chan else 'Nhân hai vế với $4$. ') + 'Ta được\n' + hien((('%s' if chan else '(%s)') + '^2-(%s)^2=%s,\\quad\\text{tức}\\quad (%s-|N|)(%s+|N|)=%s,') % (T, N, so(M), T, T, so(M)), 1) + '\n\ntrong đó $N=%s$.' % N
    b2 = 'Đặt $u=%s-|N|$, $v=%s+|N|$ thì $uv=%s$, $v\\ge |u|$ và $u+v=%s$ là số chẵn. ' % (T, T, so(M), '2t' if chan else '4t')
    bo = [z for z in P if z not in G]
    if bo: b2 += 'Các cặp %s bị loại vì khác tính chẵn lẻ. ' % ke([cap(*z) for z in bo])
    hang = [('u', [g[0] for g in G]), ('v', [g[1] for g in G]), ('|N|', [(g[1] - g[0]) // 2 for g in G]), ('n', ['%s;\\ %s' % tuple(so(x) for x in Nn(*g)) if g[0] != g[1] else so(Nn(*g)[0]) for g in G])]
    b2 += 'Còn lại:\n' + bang(hang, 6); ds = [('Đưa về hiệu hai bình phương', b1), ('Xét các cặp ước', b2)]
    if tn: ds.append(('Chọn $n$ tự nhiên', 'Trong các giá trị trên, giữ %s.' % ke(S)))
    n = S[-1]; return {'de': 'Tìm tất cả %s $n$ để $%s$ là số chính phương.' % ('số tự nhiên' if tn else 'số nguyên', f), 'giai': buoc(*ds, thu='$n=%s$ cho $%s=%s^2$.' % (so(n), so(n * n + k * n + m), so(isqrt(n * n + k * n + m)))), 'dap': tap('n', S) + '.', 'may': {'hoi': 'Các giá trị của n, cách nhau dấu phẩy', 'dap': S}}
