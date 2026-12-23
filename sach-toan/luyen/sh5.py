# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Số học, phần 5."""
from khung import *

@dang('sh', 'Dãy truy hồi theo modulo', 'tinh', n=36)
def day_mod(r, t):
    r"""Dãy số nguyên cho bởi $u_{n+2}=au_{n+1}+bu_n$ xét theo modulo $m$ luôn tuần hoàn kể từ một chỗ nào đó, vì chỉ có $m^2$ cặp số dư $(u_n;u_{n+1})$. Nếu $\gcd(b,m)=1$ thì tính ngược được, nên dãy tuần hoàn ngay từ đầu.

    Cách làm: tính số dư đến khi gặp lại cặp $(u_1;u_2)$, đọc ra chu kì $T$, rồi lấy chỉ số chia cho $T$."""
    m = r.randint(3, 7 + int(14 * t)); a, b = r.randint(1, 7), r.choice([i for i in range(-7, 8) if i]); u1, u2 = r.randint(0, 5), r.randint(1, 6)
    if gcd(b, m) > 1 or (a + b) % m == 1 and u1 == u2: return
    S = [u1 % m, u2 % m]
    while True:
        S.append((a * S[-1] + b * S[-2]) % m)
        if S[-2:] == S[:2]: break
        if len(S) > 40: return
    T = len(S) - 2
    if not 4 <= T <= 26 or len(set(S)) < 3: return
    kieu = r.choice(['du', 'chia']); N = r.choice([2025, 2026, 2027, r.randint(100, 999), 10 ** r.randint(3, 6)]); i = (N - 1) % T; tr = 'u_{n+2}=%s' % da((a, 'u_{n+1}'), (b, 'u_n'))
    x, y = u1, u2; 
    for _ in range(N - 1 if N < 10 ** 4 else 0): x, y = y, (a * y + b * x) % m
    if N < 10 ** 4: assert x % m == S[i]
    s1 = 'Theo modulo $%d$, dãy tuần hoàn ngay từ đầu vì $\\gcd(%d,%d)=1$. Tính lần lượt các số dư:\n' % (m, abs(b), m) + bang([('n', list(range(1, T + 3))), ('u_n', S[:T + 2])], 10) + '\n\nCặp $(u_{%d};u_{%d})$ trùng với cặp $(u_1;u_2)$ nên chu kì là $T=%d$.' % (T + 1, T + 2, T)
    if kieu == 'du': return {'de': 'Cho dãy $(u_n)$ với $u_1=%d$, $u_2=%d$, $%s$ với mọi $n\\ge 1$. Tìm số dư khi chia $u_{%d}$ cho $%d$.' % (u1, u2, tr, N, m), 'giai': buoc(('Tìm chu kì', s1), ('Quy về chỉ số nhỏ', '$%s\\equiv %d\\pmod{%d}$ nên $u_{%d}\\equiv u_{%d}\\equiv %s$.' % (so(N), i + 1, T, N, i + 1, m_(S[i], m)))), 'dap': 'Số dư là $%d$.' % S[i], 'may': {'hoi': 'Số dư', 'dap': [S[i]]}}
    Z = [j + 1 for j in range(T) if S[j] == 0]
    if len(Z) > 4: return
    return {'de': 'Cho dãy $(u_n)$ với $u_1=%d$, $u_2=%d$, $%s$ với mọi $n\\ge 1$. Tìm tất cả $n$ để $%d\\mid u_n$.' % (u1, u2, tr, m), 'giai': buoc(('Tìm chu kì', s1), ('Đọc bảng', 'Trong một chu kì, số dư $0$ xuất hiện tại %s.' % ke(['n=%d' % z for z in Z]) if Z else 'Trong một chu kì không có số dư $0$, nên không có $n$ nào.')), 'dap': ('$n$ chia cho $%d$ có số dư thuộc $\\{%s\\}$.' % (T, ';'.join(str(z % T) for z in Z)) if len(Z) > 1 else '$n\\equiv %d\\pmod{%d}$.' % (Z[0] % T, T)) if Z else 'Không có $n$ nào.', 'may': {'hoi': 'Chu kì của dãy số dư', 'dap': [T]}}

@dang('sh', 'Tổng hai bình phương', 'tinh+', n=36)
def hai_bp(r, t):
    r"""Số nguyên dương $n$ viết được thành $x^2+y^2$ khi và chỉ khi mọi ước nguyên tố dạng $4k+3$ của $n$ đều có số mũ chẵn.

    Để tìm hết các cách viết, dùng đồng nhất thức
    $$(a^2+b^2)(c^2+d^2)=(ac+bd)^2+(ad-bc)^2=(ac-bd)^2+(ad+bc)^2,$$
    ghép dần các thừa số nguyên tố dạng $4k+1$. Số cặp $(x;y)$ nguyên (tính cả dấu và thứ tự) bằng $4\prod(e_i+1)$, lấy theo các ước nguyên tố $p_i\equiv 1\pmod 4$ với số mũ $e_i$; nhờ công thức này biết đã tìm đủ hay chưa."""
    n = r.choice([lambda: r.randint(20, 300 + int(3000 * t)), lambda: 5 * r.randint(5, 60 + int(400 * t)), lambda: 65 * r.randint(1, 5 + int(40 * t)), lambda: 13 * r.randint(3, 100)])(); f = pt(n)
    if nto(n) and n > 300 or len(f) < 2 and n > 100: return
    bad = [p for p, e in f.items() if p % 4 == 3 and e % 2]; S = [(x, isqrt(n - x * x)) for x in range(isqrt(n // 2) + 1) if cphuong(n - x * x)]; assert bool(bad) == (not S)
    if bad and r.random() < .7: return
    de = 'Số $%s$ có viết được thành tổng hai bình phương của hai số tự nhiên không? Nếu có, tìm tất cả các cách viết (không kể thứ tự).' % so(n)
    if bad: p = bad[0]; return {'de': de, 'giai': buoc(('Phân tích', '$%s=%s$.' % (so(n), ptt(n))), ('Xét ước $%d$' % p, '$%d\\equiv 3\\pmod 4$ và có số mũ $%d$ là số lẻ. Nếu $n=x^2+y^2$ thì $%d\\mid x^2+y^2$ kéo theo $%d\\mid x$ và $%d\\mid y$, do đó $%d\\mid n$; chia cả hai vế cho $%d^2$ rồi lặp lại%s, cuối cùng gặp một số chia hết cho $%d$ mà không chia hết cho $%d$. Mâu thuẫn.' % (p, f[p], p, p, p, p * p, p, '' if f[p] > 1 else ' (ở đây mâu thuẫn ngay vì $%d\\nmid %s$)' % (p * p, so(n)), p, p * p) if f[p] > 1 else '$%d\\equiv 3\\pmod 4$ và có số mũ lẻ. Nếu $n=x^2+y^2$ thì $%d\\mid x^2+y^2$ kéo theo $%d\\mid x$ và $%d\\mid y$, do đó $%d\\mid n$. Nhưng $%d\\nmid %s$, mâu thuẫn.' % (p, p, p, p, p * p, p * p, so(n)))), 'dap': 'Không viết được.', 'may': {'hoi': 'Số cách viết', 'dap': [0]}}
    P1 = [(p, e) for p, e in sorted(f.items()) if p % 4 == 1]; r2 = 4 * math.prod(e + 1 for _, e in P1); assert r2 == sum(8 if 0 < x < y else 4 for x, y in S), (n, S, r2)
    if len(S) > 6: return
    goc = {p: next((x, isqrt(p - x * x)) for x in range(1, p) if cphuong(p - x * x)) for p, _ in P1}; c = math.prod(p ** (e // 2) for p, e in f.items() if p % 4 == 3); L = []
    L.append('; '.join('$%d=%d^2+%d^2$' % (p, *goc[p]) for p in goc) + ('; $2=1^2+1^2$' if 2 in f and goc else '$2=1^2+1^2$' if 2 in f else ''))
    X = {(0, 1)}; dung = 1; 
    for p, g in [(2, (1, 1))] * f.get(2, 0) + [(p, goc[p]) for p, e in P1 for _ in range(e)]:
        Y = set()
        for a, b in X:
            for u, v in ((g[0], g[1]), (g[1], g[0])): Y.add(tuple(sorted((abs(a * u + b * v), abs(a * v - b * u))))); Y.add(tuple(sorted((abs(a * u - b * v), abs(a * v + b * u)))))
        dung *= p; 
        if dung > p: L.append('$%s=%s$' % (so(dung), '='.join('%s^2+%s^2' % (so(a), so(b)) for a, b in sorted(Y))))
        X = Y
    L = [z for z in L if z]
    if c > 1: L.append('Nhân thêm $%d^2$: $%s=%s$' % (c, so(n), '='.join('%s^2+%s^2' % (so(a * c), so(b * c)) for a, b in sorted(X)))); X = {(a * c, b * c) for a, b in X}
    assert sorted(X) == S, (n, X, S)
    return {'de': de, 'giai': buoc(('Phân tích', '$%s=%s$. %s nên viết được.' % (so(n), ptt(n), 'Mọi ước nguyên tố dạng $4k+3$ đều có số mũ chẵn' if any(p % 4 == 3 for p in f) else 'Không có ước nguyên tố dạng $4k+3$')), ('Ghép dần các thừa số', '\n'.join('- ' + z + '.' for z in L)), ('Kiểm tra đã đủ', 'Số cặp nguyên $(x;y)$ kể cả dấu và thứ tự là $4%s=%d$. Các cách viết trên cho đúng $%d$ cặp nên đã đủ.' % (''.join('\\cdot %d' % (e + 1) for _, e in P1), r2, r2))), 'dap': '$%s=%s$.' % (so(n), '='.join('%s^2+%s^2' % (so(a), so(b)) for a, b in S)), 'may': {'hoi': 'Số cách viết', 'dap': [len(S)]}}

@dang('sh', 'Phương trình đồng dư theo luỹ thừa của số nguyên tố', 'tinh+', n=36)
def hensel(r, t):
    r"""Giải $f(x)\equiv 0\pmod{p^k}$ bằng cách nâng dần nghiệm:

    1. Giải theo modulo $p$ (thử trực tiếp).
    2. Với mỗi nghiệm $x_0$ theo modulo $p^i$, đặt $x=x_0+p^is$. Vì $f(x_0+p^is)\equiv f(x_0)+p^is\,f'(x_0)\pmod{p^{i+1}}$ nên $s$ là nghiệm của phương trình bậc nhất
    $$\frac{f(x_0)}{p^i}+f'(x_0)s\equiv 0\pmod p.$$

    Khi $p\nmid f'(x_0)$, mỗi nghiệm theo modulo $p$ nâng lên thành đúng một nghiệm theo modulo $p^k$ (bổ đề Hensel)."""
    p = r.choice([3, 5, 7, 11, 13, 17]); k = 2 if t < .5 else r.choice([2, 3]); bac3 = r.random() < .25 and p < 12
    if bac3: h = [r.randint(-9, 20), r.randint(-6, 6), 0, 1]
    else: h = [r.randint(-60, 60), r.choice([0, 0, r.randint(-8, 8)]), 1]
    fx = lambda x: sum(c * x ** i for i, c in enumerate(h)); dx = lambda x: sum(i * c * x ** (i - 1) for i, c in enumerate(h) if i); q = p ** k
    if h[0] == 0 or (h[1] == 0 and h[0] < 0 and cphuong(-h[0])): return
    N1 = [x for x in range(p) if fx(x) % p == 0]
    if not N1 or any(dx(x) % p == 0 for x in N1) or len(N1) > 2: return
    f = da(*[(c, 'x^%d' % i if i > 1 else 'x' if i else '') for i, c in reversed(list(enumerate(h)))]); f1 = da(*[(i * c, 'x^%d' % (i - 1) if i > 2 else 'x' if i == 2 else '') for i, c in reversed(list(enumerate(h))) if i])
    ds = [('Giải theo modulo $%d$' % p, 'Thử $x=0,1,\\ldots,%d$, %s. Đặt $f(x)=%s$ thì $f\'(x)=%s$.' % (p - 1, 'nghiệm là ' + ke(['x\\equiv %d' % x for x in N1]), f, f1))]; KQ = []
    for x0 in N1:
        x = x0; L = []
        for i in range(1, k):
            P = p ** i; A = fx(x) // P % p; B = dx(x) % p; s = -A * pow(B, -1, p) % p
            L.append('Đặt $x=%d+%ds$. Ta có $f(%d)=%s=%d\\cdot %s$ và $f\'(%d)=%s\\equiv %d$, nên $%s%s\\equiv 0\\pmod{%d}$, suy ra $s\\equiv %d$ và $x\\equiv %s$.' % (x, P, x, so(fx(x)), P, ng(fx(x) // P), x, so(dx(x)), B, so(A), ('+' + da((B, 's'))), p, s, m_(x + P * s, P * p))); x += P * s
        KQ.append(x); ds.append(('Nâng nghiệm $x\\equiv %d$' % x0, '\n\n'.join(L)))
    assert sorted(KQ) == [x for x in range(q) if fx(x) % q == 0]; z = KQ[0]
    return {'de': 'Giải phương trình $%s\\equiv 0\\pmod{%d}$.' % (f, q), 'giai': buoc(*ds, thu='$f(%d)=%s=%d\\cdot %s$.' % (z, so(fx(z)), q, ng(fx(z) // q))), 'dap': ' hoặc '.join('$x\\equiv %s$' % m_(x, q) for x in sorted(KQ)) + '.', 'may': {'hoi': 'Các nghiệm trong đoạn từ 0 đến %d' % (q - 1), 'dap': sorted(KQ)}}

@dang('sh', 'Tìm chữ số theo dấu hiệu chia hết', n=30)
def chu_so(r, t):
    r"""Tách số chia thành các thừa số nguyên tố cùng nhau có dấu hiệu quen thuộc: $2,4,8,5,25$ (xét các chữ số cuối), $3,9$ (tổng các chữ số), $11$ (tổng đan dấu, tính từ hàng đơn vị), $7,13$ (chia trực tiếp). Xử lý dấu hiệu về chữ số cuối trước vì nó cho ít khả năng nhất."""
    M, tp_ = r.choice([(36, (4, 9)), (45, (5, 9)), (72, (8, 9)), (99, (9, 11)), (88, (8, 11)), (55, (5, 11)), (44, (4, 11)), (225, (25, 9)), (66, (2, 3, 11)), (132, (4, 3, 11)), (33, (3, 11))])
    n = r.choice([5, 6, 7]); cs = [r.randint(1, 9)] + [r.randint(0, 9) for _ in range(n - 1)]; i, j = sorted(r.sample(range(1, n), 2)); T = ''.join('x' if a == i else 'y' if a == j else str(c) for a, c in enumerate(cs)); S = [(x, y) for x in range(10) for y in range(10) if int(T.replace('x', str(x)).replace('y', str(y))) % M == 0]
    if not S or len(S) > 4: return
    if (4 in tp_ or 8 in tp_ or 5 in tp_ or 25 in tp_ or 2 in tp_) and j < n - (3 if 8 in tp_ else 2 if 4 in tp_ or 25 in tp_ else 1): return
    ds = []; C = [(x, y) for x in range(10) for y in range(10)]; nn = '\\overline{%s}' % T
    v = lambda x, y: int(T.replace('x', str(x)).replace('y', str(y)))
    for m in sorted(tp_, key=lambda m: (m in (3, 9, 11), m)):
        C2 = [z for z in C if v(*z) % m == 0]; kc = {2: 1, 5: 1, 4: 2, 25: 2, 8: 3}
        if m in kc:
            d = T[-kc[m]:]; cx = 'x' in d; s = 'Số chia hết cho $%d$ khi và chỉ khi %s chia hết cho $%d$, %s.' % (m, 'chữ số tận cùng $%s$' % d if kc[m] == 1 else 'số $\\overline{%s}$ chia hết cho $%d$' % (d, m) if False else 'số tạo bởi %s chữ số cuối $\\overline{%s}$' % (['', 'hai', 'ba'][kc[m] - 1], d), m, 'tức $y\\in\\{%s\\}$' % ';'.join(map(str, sorted({y for _, y in C2}))) if not cx else 'tức $(x;y)$ thuộc các cặp ' + ke([cap(*z) for z in C2], ', ', ', '))
        elif m in (3, 9):
            t0 = sum(int(c) for c in T if c.isdigit()); s = 'Tổng các chữ số là $%d+x+y$, phải chia hết cho $%d$ nên $x+y\\in\\{%s\\}$.' % (t0, m, ';'.join(map(str, sorted({x + y for x in range(10) for y in range(10) if (t0 + x + y) % m == 0}))))
        else:
            c0 = sum(int(c) * (-1) ** (n - 1 - a) for a, c in enumerate(T) if c.isdigit()); sx, sy = (-1) ** (n - 1 - i), (-1) ** (n - 1 - j); s = 'Tổng đan dấu tính từ hàng đơn vị là $%s$, phải chia hết cho $11$.' % da((c0, ''), (sx, 'x'), (sy, 'y'))
        C = C2; ds.append(('Chia hết cho $%d$' % m, s + (' Kết hợp với các điều kiện trước, còn lại $(x;y)$ là %s.' % ke([cap(*z) for z in C], '; ', '; ') if ds and len(C) <= 12 else '')))
    assert C == S
    return {'de': 'Tìm tất cả các cặp chữ số $x,y$ để số $%s$ chia hết cho $%d$.' % (nn, M), 'giai': buoc(('Tách số chia', '$%d=%s$, các thừa số đôi một nguyên tố cùng nhau. Số đã cho chia hết cho $%d$ khi và chỉ khi chia hết cho từng thừa số.' % (M, '\\cdot '.join(map(str, tp_)), M)), *ds, thu='$%s=%d\\cdot %s$.' % (so(v(*S[0])), M, so(v(*S[0]) // M))), 'dap': '$(x;y)$ là ' + ke([cap(*z) for z in S], '; ', '; ') + '.', 'may': {'hoi': 'Số cặp (x; y)', 'dap': [len(S)]}}

@dang('sh', 'Dạng toàn phương xác định dương', 'tinh', n=40)
def toan_phuong(r, t):
    r"""Phương trình $ax^2+bxy+cy^2=k$ với $b^2-4ac<0$ chỉ có hữu hạn nghiệm. Nhân với $4a$ rồi tách bình phương:
    $$(2ax+by)^2+(4ac-b^2)y^2=4ak.$$
    Suy ra $y^2\le\dfrac{4ak}{4ac-b^2}$, chỉ còn vài giá trị $y$ phải thử."""
    a, b, c = r.randint(1, 4), r.randint(-5, 5), r.randint(1, 6); D = 4 * a * c - b * b; k = r.randint(5, 40 + int(160 * t)); tn = r.random() < .3
    if D <= 0 or b == 0 or gcd(gcd(a, b), c) > 1: return
    Y = isqrt(4 * a * k // D); 
    if not 1 <= Y <= 8: return
    H = []; KQ = []
    for y in range(Y + 1):
        q = 4 * a * k - D * y * y; ok = cphuong(q); H.append((y, q, ok))
        if ok:
            for s in (1, -1):
                for e in (1, -1):
                    yy = s * y; z = e * isqrt(q) - b * yy
                    if z % (2 * a) == 0: KQ.append((z // (2 * a), yy))
    KQ = sorted(set(KQ)); assert KQ == [(x, y) for x in range(-150, 151) for y in range(-Y - 3, Y + 4) if a * x * x + b * x * y + c * y * y == k]
    S = [z for z in KQ if min(z) >= 0] if tn else KQ
    if not S or len(S) > 12: return
    f = da((a, 'x^2'), (b, 'xy'), (c, 'y^2')); U = da((2 * a, 'x'), (b, 'y')); ds = [('Tách bình phương', 'Nhân hai vế với $%d$:\n%s' % (4 * a, hien('(%s)^2+%s=%s.' % (U, da((D, 'y^2')), so(4 * a * k)), 1))), ('Chặn $y$', 'Từ (1) có $%s\\le %d$ nên $|y|\\le %d$. Tính $%d-%s$:\n' % (da((D, 'y^2')), 4 * a * k, Y, 4 * a * k, da((D, 'y^2'))) + bang([('|y|', [h[0] for h in H]), ('(%s)^2' % U, [h[1] for h in H])]))]
    G = [h for h in H if h[2]]; L = []
    for y, q, _ in G:
        for yy in ([y, -y] if y else [0]):
            xs = sorted({(e * isqrt(q) - b * yy) / (2 * a) for e in (1, -1)}); nh = [int(x) for x in xs if x == int(x)]; L.append('$y=%d$: $%s=%s%d$, %s.' % (yy, da((2 * a, 'x'), (b * yy, '')), '\\pm ' if q else '', isqrt(q), ('được ' + ke(['x=%s' % so(x) for x in nh])) if nh else 'không cho $x$ nguyên'))
    ds.append(('Giải từng trường hợp', ('Chỉ ' + ke(['|y|=%d' % g[0] for g in G]) + ' cho số chính phương.\n') + '\n'.join('- ' + z for z in L)))
    if tn: ds.append(('Chọn nghiệm tự nhiên', 'Giữ các cặp có $x\\ge 0$, $y\\ge 0$.'))
    x, y = S[-1]; return {'de': 'Tìm tất cả các cặp số %s $(x;y)$ thoả mãn $%s=%d$.' % ('tự nhiên' if tn else 'nguyên', f, k), 'giai': buoc(*ds, thu='Với $%s$: $%d%s%s=%d$.' % (cap(x, y), a * x * x, cong(b * x * y), cong(c * y * y), k)), 'dap': '$(x;y)$ là ' + ke([cap(*z) for z in S], '; ', '; ') + '.', 'may': {'hoi': 'Số cặp (x; y)', 'dap': [len(S)]}}

@dang('sh', 'Kẹp giữa hai bình phương liên tiếp', 'tinh+', n=36)
def kep(r, t):
    r"""Phương trình $y^2=P(n)$ với $P$ bậc bốn, hệ số cao nhất là $1$: chọn tam thức $Q(n)=n^2+an+e$ sao cho $Q^2<P<(Q+1)^2$ khi $|n|$ đủ lớn. Giữa hai bình phương liên tiếp không có số chính phương nào, nên chỉ còn phải thử hữu hạn $n$.

    Cách tìm $Q$: $a$ bằng nửa hệ số của $n^3$, còn $e$ là phần nguyên của nửa (hệ số của $n^2$ trừ $a^2$)."""
    a = r.randint(-3, 3); e = r.randint(-3, 4); b = a * a + 2 * e + 1; c, d = r.randint(-6, 9), r.randint(-9, 25 + int(30 * t)); tn = r.random() < .4
    P = lambda n: n ** 4 + 2 * a * n ** 3 + b * n * n + c * n + d; Q = lambda n: n * n + a * n + e
    A = lambda n: P(n) - Q(n) ** 2; B = lambda n: (Q(n) + 1) ** 2 - P(n)   # đều là n^2+...
    a1, a0 = c - 2 * a * e, d - e * e; b1, b0 = 2 * a * (e + 1) - c, (e + 1) ** 2 - d
    assert all(A(n) == n * n + a1 * n + a0 and B(n) == n * n + b1 * n + b0 for n in range(-5, 6))
    X = [n for n in range(-60, 61) if A(n) <= 0 or B(n) <= 0 or Q(n) < 0]
    if not X or len(X) > 13 or max(map(abs, X)) > 20: return
    lo, hi = min(X), max(X); X = list(range(lo, hi + 1)); S = [n for n in range(-300, 301) if cphuong(P(n))]; assert all(lo <= n <= hi for n in S)
    if tn: X = [n for n in X if n >= 0]; S = [n for n in S if n >= 0]
    if not S or not X or not (c or d): return
    f = da((1, 'n^4'), (2 * a, 'n^3'), (b, 'n^2'), (c, 'n'), (d, '')); q = da((1, 'n^2'), (a, 'n'), (e, '')); q1 = da((1, 'n^2'), (a, 'n'), (e + 1, '')); ng_ = ('n>%d' % hi if tn else 'n<%d$ hoặc $n>%d' % (lo, hi))
    s1 = 'Đặt $P=%s$, $Q=%s$. Khai triển được\n%s' % (f, q, '$$\\begin{aligned}\nP-Q^2&=%s, \\\\\n(Q+1)^2-P&=%s.\n\\end{aligned}\\tag{1}$$' % (da((1, 'n^2'), (a1, 'n'), (a0, '')), da((1, 'n^2'), (b1, 'n'), (b0, ''))))
    s2 = 'Giải các bất phương trình bậc hai: với $%s$, hai biểu thức ở (1) đều dương và $Q\\ge 0$. Khi đó $Q^2<P<(Q+1)^2$ nên $P$ không là số chính phương.' % ng_
    s3 = 'Còn lại $%s\\le n\\le %s$:\n' % (so(X[0]), so(hi)) + bang([('n', X), ('P', [P(n) for n in X])], 7) + '\n\nCác số chính phương trong bảng ứng với %s.' % ke(['n=%s' % so(n) for n in S])
    n = S[-1]; return {'de': 'Tìm tất cả số %s $n$ để $%s$ là số chính phương.' % ('tự nhiên' if tn else 'nguyên', f), 'giai': buoc(('Chọn tam thức để kẹp', s1), ('Loại các $n$ lớn', s2), ('Thử các giá trị còn lại', s3), thu='$n=%s$ cho $P=%s=%d^2$.' % (so(n), so(P(n)), isqrt(P(n)))), 'dap': tap('n', S) + '.', 'may': {'hoi': 'Các giá trị của n, cách nhau dấu phẩy', 'dap': S}}

@dang('sh', 'Tổng và hiệu hai lập phương', 'tinh', n=30)
def lap_phuong(r, t):
    r"""Với $x^3-y^3=k$, đặt $d=x-y$ thì $k=d(x^2+xy+y^2)$. Thay $x=y+d$:
    $$3y^2+3dy+d^2=\frac kd,$$
    trong đó $d$ là ước của $k$, cùng dấu với $k$ và $d^3\equiv k\pmod 3$. Vì $x^2+xy+y^2\ge\dfrac{d^2}4$ nên $|d|^3\le 4|k|$, giảm được nhiều trường hợp. Với $x^3+y^3$ thì thay $y$ bởi $-y$."""
    s = r.choice([1, -1]); x, y = r.randint(-9, 12), r.randint(-9, 12); k = x ** 3 + s * y ** 3 if r.random() < .85 else r.randint(5, 400)
    if not 5 <= k <= 200 + 1800 * t: return
    U = [d for d in uoc(k) if d ** 3 <= 4 * k]; KQ = []; L = []
    if len(U) > 8: return
    for d in U:
        if (d - k) % 3: L.append('- $%s=%d$: loại vì $%d^3\\not\\equiv %d\\pmod 3$.' % ('x-y' if s < 0 else 'x+y', d, d, k)); continue
        m = k // d; dl = 9 * d * d - 12 * (d * d - m)   # 3y^2 -+ 3dy + d^2 - m = 0
        eq = '3y^2%s%s' % (da((1 if s < 0 else -1, 'Z')).replace('Z', '%dy' % (3 * d)) if s > 0 else '+%dy' % (3 * d), cong(d * d - m) if d * d != m else ''); 
        if (d * d - m) % 3: L.append('- $%s=%d$: $%s=0$, hệ số tự do $%s$ không chia hết cho $3$, loại.' % ('x-y' if s < 0 else 'x+y', d, eq, so(d * d - m))); continue
        b0 = d if s < 0 else -d; c0 = (d * d - m) // 3; D = b0 * b0 - 4 * c0; e2 = da((1, 'y^2'), (b0, 'y'), (c0, '')); ten = 'x-y' if s < 0 else 'x+y'
        if not cphuong(D): L.append('- $%s=%d$: $%s=0$ có $\\Delta=%s$, không là số chính phương, loại.' % (ten, d, e2, so(D))); continue
        ys = sorted({(-b0 + e * isqrt(D)) // 2 for e in (1, -1)}); nh = [((yy + d) if s < 0 else d - yy, yy) for yy in ys]; assert all(X ** 3 + s * Y ** 3 == k for X, Y in nh); KQ += nh
        L.append('- $%s=%d$: $%s=0$ có $\\Delta=%d$, được %s, ứng với $(x;y)$ là %s.' % (ten, d, e2, D, ke(['y=%s' % so(v) for v in ys]), ke([cap(*z) for z in nh])))
    KQ = sorted(set(KQ)); assert KQ == sorted((X, Y) for X in range(-60, 61) for Y in range(-60, 61) if X ** 3 + s * Y ** 3 == k)
    if not KQ and r.random() < .7: return
    f = 'x^3%sy^3' % ('+' if s > 0 else '-'); g = '(x+y)(x^2-xy+y^2)' if s > 0 else '(x-y)(x^2+xy+y^2)'; ten = 'x-y' if s < 0 else 'x+y'
    s1 = '$%s=%s$. Thừa số thứ hai không âm nên $d=%s$ là ước dương của $%d$. Hơn nữa %s nên $d^3\\le 4\\cdot %d=%d$. Vậy $d\\in\\{%s\\}$.' % (f, g, ten, k, '$x^2-xy+y^2\\ge\\dfrac{(x+y)^2}4$' if s > 0 else '$x^2+xy+y^2\\ge\\dfrac{(x-y)^2}4$', k, 4 * k, ';'.join(map(str, U)))
    return {'de': 'Tìm tất cả các cặp số nguyên $(x;y)$ thoả mãn $%s=%d$.' % (f, k), 'giai': buoc(('Phân tích và chặn', s1), ('Xét từng ước', 'Thay $x=%s$ vào thừa số thứ hai được $3y^2%s+d^2=\\dfrac{%d}d$.\n' % ('d-y' if s > 0 else 'y+d', '-3dy' if s > 0 else '+3dy', k) + '\n'.join(L)), thu='$%s%s=%d$.' % (so(KQ[0][0] ** 3), cong(s * KQ[0][1] ** 3), k) if KQ else None), 'dap': ('$(x;y)$ là ' + ke([cap(*z) for z in KQ], '; ', '; ') if KQ else 'Không có cặp nào') + '.', 'may': {'hoi': 'Số cặp (x; y)', 'dap': [len(KQ)]}}
