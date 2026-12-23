# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Tổ hợp, phần 3: tổng tổ hợp, đếm nghiệm có hệ số, đếm theo số dư, chọn không kề nhau."""
from khung import *
from itertools import permutations, combinations, product, combinations_with_replacement as cwr
from math import comb, perm, factorial as gth

SIG = '\\displaystyle\\sum_{k=%s}^{%s}'
@dang('th', 'Tính tổng chứa hệ số tổ hợp', 'tinh', n=44)
def tongth(r, t):
    r"""Bốn công cụ:

    - Nhị thức Newton: $\sum_{k=0}^nC_n^kx^k=(1+x)^n$.
    - Đồng nhất thức hút: $kC_n^k=nC_{n-1}^{k-1}$ và $\dfrac1{k+1}C_n^k=\dfrac1{n+1}C_{n+1}^{k+1}$.
    - Cộng theo đường chéo: $C_m^m+C_{m+1}^m+\cdots+C_n^m=C_{n+1}^{m+1}$.
    - Vandermonde: $\sum_kC_a^kC_b^{p-k}=C_{a+b}^p$.

    Mỗi đẳng thức đều chứng minh được bằng đếm hai cách: chỉ ra một tập hợp, rồi đếm nó theo hai thứ tự khác nhau. Nên tập viết cả cách này."""
    kieu = r.choice(['tt', 'tt', 'mu', 'kmu', 'k2', 'chia', 'cheo', 'vdm', 'chan', 'long', 'timn'] if t > .25 else ['tt', 'mu', 'cheo', 'vdm', 'timn', 'chan']); K0 = lambda f, n: sum(f(k) * comb(n, k) for k in range(n + 1))
    def tq(de, G, kq, f, V, n0=1):
        for n in range(max(2, n0), 11): assert f(n) == V(n), (de, n, f(n), V(n))
        return {'de': de, 'giai': buoc(*G, thu='Với $n=2$: tổng bằng $%s$, công thức cho $%s$.' % (ps(f(2)), ps(V(2)))), 'dap': '$S=%s$.' % kq, 'may': {'hoi': 'Giá trị của S khi n = 5', 'dap': [str(V(5))]}}
    if kieu == 'tt':
        a, b = r.choice([i for i in range(-3, 7) if i]), r.randint(-4, 7); h = da((a, 'k'), (b, ''))
        if a == 1 and b == 0 and r.random() < .5: return
        hh = '(%s)' % h if b else h; kqs = ('(%s)\\cdot 2^{n-1}' % da((a, 'n'), (2 * b, '')) if a % 2 else '(%s)\\cdot 2^n' % da((a // 2, 'n'), (b, ''))) if b else (da((a, 'n')) + '\\cdot 2^{n-1}' if a % 2 else da((a // 2, 'n')) + '\\cdot 2^n')
        return tq('Tính $S=%s%s\\,C_n^k$ theo $n$ ($n\\ge 1$).' % (SIG % (0, 'n'), hh), [('Tổng $\\sum kC_n^k$ bằng đếm hai cách', 'Đếm số cách chọn một nhóm (số người tuỳ ý) từ $n$ người và một nhóm trưởng trong nhóm.\n- Chọn nhóm $k$ người trước rồi chọn nhóm trưởng: $\\sum_{k=0}^n kC_n^k$.\n- Chọn nhóm trưởng trước, mỗi người khác có thể vào nhóm hoặc không: $n\\cdot 2^{n-1}$.\n\nVậy $\\sum_{k=0}^n kC_n^k=n2^{n-1}$.')] + ([('Tổng $\\sum C_n^k$', '$\\sum_{k=0}^nC_n^k=2^n$.')] if b else []) + [('Kết quả', '$S=%s%s=%s$.' % (da((a, 'n\\cdot 2^{n-1}')), cg(da((b, '\\cdot 2^n' if abs(b) > 1 else '2^n'))) if b else '', kqs))], kqs, lambda n: K0(lambda k: a * k + b, n), lambda n: (a * n + 2 * b) * 2 ** (n - 1))
    if kieu in ('mu', 'timn'):
        c = r.choice([2, 3, 4, 5, -2, -3, -4]); q = r.choice([0, 0, 1])
        if kieu == 'mu':
            f = lambda n: K0(lambda k: F(c) ** (k + q) , n) if q else K0(lambda k: c ** k, n); vt = 'C_n^0-%sC_n^1+%s^2C_n^2-%s^3C_n^3+\\cdots+(%s)^nC_n^n' % (so(-c), so(-c), so(-c), so(c)) if c < 0 else 'C_n^0+%dC_n^1+%d^2C_n^2+\\cdots+%d^nC_n^n' % (c, c, c)
            kq = '%s^n' % (so(1 + c) if c > 0 else '(%s)' % so(1 + c)) if c != -2 else '(-1)^n'
            return tq('Tính $S=%s$ theo $n$.' % vt, [('Nhận ra khai triển Newton', 'Số hạng tổng quát là $C_n^k(%s)^k$, nên $S$ là khai triển của $(1+x)^n$ tại $x=%s$.' % (so(c), so(c))), ('Kết quả', '$S=(1%s)^n=%s$.' % (cong(c), kq))], kq, lambda n: K0(lambda k: c ** k, n), lambda n: (1 + c) ** n)
        c = r.randint(1, 4); n = r.randint(4, 9 if c < 3 else 6); V = (1 + c) ** n; vt = 'C_n^0+C_n^1+C_n^2+\\cdots+C_n^n' if c == 1 else 'C_n^0+%dC_n^1+%d^2C_n^2+\\cdots+%d^nC_n^n' % (c, c, c); sm = r.random() < .5 and c > 1
        if c == 1: V -= 1; vt = 'C_n^1+C_n^2+\\cdots+C_n^n'
        assert sum(c ** k * comb(n, k) for k in range(1 if c == 1 else 0, n + 1)) == V
        return {'de': 'Tìm số nguyên dương $n$ thoả mãn $%s=%s$.' % (vt, so(V)), 'giai': buoc(('Thu gọn vế trái', 'Theo khai triển Newton, vế trái bằng $%s$.' % ('2^n-1' if c == 1 else '(1+%d)^n=%d^n' % (c, c + 1))), ('Giải phương trình', '$%s$ nên $%d^n=%s=%d^{%d}$, suy ra $n=%d$.' % (('2^n-1=%s' % so(V)) if c == 1 else '%d^n=%s' % (c + 1, so(V)), c + 1, so((1 + c) ** n), c + 1, n, n))), 'dap': '$n=%d$.' % n, 'may': {'hoi': 'n', 'dap': [n]}}
    if kieu == 'kmu':
        c = r.choice([2, 3, 4, -2, -3]); a = r.choice([1, 1, 2, 3]); kq = '%sn\\cdot %s^{n-1}' % (so(a * c) if a * c != 1 else '', so(1 + c) if c > 0 else '(%s)' % so(1 + c))
        return tq('Tính $S=%s %s\\cdot %s^{k}\\,C_n^k$ theo $n$ ($n\\ge 1$).' % (SIG % (1, 'n'), 'k' if a == 1 else '%dk' % a, ng(c)), [('Hút hệ số $k$', '$kC_n^k=nC_{n-1}^{k-1}$ (vì $k\\cdot\\dfrac{n!}{k!(n-k)!}=n\\cdot\\dfrac{(n-1)!}{(k-1)!(n-k)!}$).'), ('Đưa về khai triển Newton', hien('S=%sn\\sum_{k=1}^nC_{n-1}^{k-1}%s^{k}=%sn\\sum_{j=0}^{n-1}C_{n-1}^{j}%s^{j}=%sn(1%s)^{n-1}.' % ('' if a == 1 else a, ng(c), so(a * c), ng(c), so(a * c), cong(c))))], kq, lambda n: K0(lambda k: a * k * c ** k, n), lambda n: a * c * n * (1 + c) ** (n - 1))
    if kieu == 'k2':
        a, b, c = r.choice([1, 1, 2, 3, -1]), r.randint(-3, 5), r.randint(-3, 4); h = da((a, 'k^2'), (b, 'k'), (c, '')); hh = '(%s)' % h if b or c else h
        V = lambda n: a * n * (n + 1) * F(2) ** (n - 2) + b * n * 2 ** (n - 1) + c * 2 ** n; P = [4 * c, a + 2 * b, a]; ds = dt(P, 'n'); kq = '(%s)\\cdot 2^{n-2}' % ds if len([x for x in P if x]) > 1 else ds + '\\cdot 2^{n-2}'
        return tq('Tính $S=%s%s\\,C_n^k$ theo $n$ ($n\\ge 2$).' % (SIG % (0, 'n'), hh), [('Hai tổng cơ bản', '$\\sum C_n^k=2^n$ và $\\sum kC_n^k=n2^{n-1}$ (vì $kC_n^k=nC_{n-1}^{k-1}$).'), ('Tổng $\\sum k^2C_n^k$', '$k(k-1)C_n^k=n(n-1)C_{n-2}^{k-2}$ nên $\\sum k(k-1)C_n^k=n(n-1)2^{n-2}$. Do đó $\\sum k^2C_n^k=n(n-1)2^{n-2}+n2^{n-1}=n(n+1)2^{n-2}$.'), ('Kết quả', '$S=%s%s%s=%s$.' % (da((a, 'n(n+1)2^{n-2}')), cg(da((b, 'n2^{n-1}'))) if b else '', cg(da((c, '\\cdot 2^n' if abs(c) > 1 else '2^n'))) if c else '', kq))], kq, lambda n: K0(lambda k: a * k * k + b * k + c, n), V)
    if kieu == 'chia':
        c = r.choice([1, 1, 2, 3, -1, -2]); hs = '' if c == 1 else '(-1)^k' if c == -1 else '%s^k' % ng(c); V = lambda n: F((1 + c) ** (n + 1) - 1, c * (n + 1)); kq = {1: '\\dfrac{2^{n+1}-1}{n+1}', -1: '\\dfrac1{n+1}'}.get(c) or ('\\dfrac{%d^{n+1}-1}{%d(n+1)}' % (1 + c, c) if c > 0 else '\\dfrac{1-(%s)^{n+1}}{%d(n+1)}' % (so(1 + c), -c))
        return tq('Tính $S=%s\\dfrac{%s}{k+1}\\,C_n^k$ theo $n$.' % (SIG % (0, 'n'), hs or '1'), [('Hút mẫu số', '$\\dfrac1{k+1}C_n^k=\\dfrac1{n+1}C_{n+1}^{k+1}$ (viết các giai thừa ra là thấy).'), ('Đưa về khai triển Newton', (hien('S=\\dfrac1{n+1}\\sum_{k=0}^nC_{n+1}^{k+1}=\\dfrac1{n+1}\\left(2^{n+1}-C_{n+1}^0\\right).') if c == 1 else hien('S=\\dfrac1{%s(n+1)}\\sum_{k=0}^nC_{n+1}^{k+1}(%s)^{k+1}=\\dfrac1{%s(n+1)}\\left[(1%s)^{n+1}-1\\right].' % (so(c) if c != -1 else '-', so(c), so(c) if c != -1 else '-', cong(c)))) + '\nVậy $S=%s$.' % kq)], kq, lambda n: K0(lambda k: F(c ** k, k + 1), n), V)
    if kieu == 'cheo':
        m, N = r.randint(2, 6), r.randint(9, 20); V = comb(N + 1, m + 1); assert V == sum(comb(k, m) for k in range(m, N + 1)); vt = '%s+%s+%s+\\cdots+%s' % (C_(m, m), C_(m + 1, m), C_(m + 2, m), C_(N, m))
        return {'de': 'Tính $S=%s$.' % vt, 'giai': buoc(('Tìm tập hợp để đếm hai cách', 'Đếm số tập con $%d$ phần tử của $\\{1;2;\\ldots;%d\\}$ theo phần tử lớn nhất.' % (m + 1, N + 1)), ('Đếm theo phần tử lớn nhất', 'Nếu phần tử lớn nhất là $k+1$ thì $%d$ phần tử còn lại chọn trong $\\{1;\\ldots;k\\}$, có $C_k^{%d}$ cách, với $k=%d,%d,\\ldots,%d$. Cộng lại đúng bằng $S$.' % (m, m, m, m + 1, N)), ('Đếm trực tiếp', '$S=%s$.' % vc(N + 1, m + 1))), 'dap': '$S=%s$.' % so(V), 'may': {'hoi': 'S', 'dap': [V]}}
    if kieu == 'vdm':
        a, b = r.randint(4, 9), r.randint(4, 9); p = r.randint(3, min(a, b)); V = comb(a + b, p); assert V == sum(comb(a, k) * comb(b, p - k) for k in range(p + 1)); vt = '+'.join('%s%s' % (C_(a, k), C_(b, p - k)) for k in range(p + 1)) if p < 5 else '%s%s+%s%s+\\cdots+%s%s' % (C_(a, 0), C_(b, p), C_(a, 1), C_(b, p - 1), C_(a, p), C_(b, 0))
        return {'de': 'Tính $S=%s$.' % vt, 'giai': buoc(('Tìm tập hợp để đếm hai cách', 'Đếm số cách chọn $%d$ người từ $%d$ nam và $%d$ nữ.' % (p, a, b)), ('Đếm theo số nam', 'Nếu có $k$ nam thì có $%d-k$ nữ: $C_{%d}^kC_{%d}^{%d-k}$ cách. Cộng theo $k=0,1,\\ldots,%d$ được $S$.' % (p, a, b, p, p)), ('Đếm trực tiếp', 'Chọn $%d$ người từ $%d$ người: $S=%s$.' % (p, a + b, vc(a + b, p)))), 'dap': '$S=%s$.' % so(V), 'may': {'hoi': 'S', 'dap': [V]}}
    if kieu == 'chan':
        n = r.randint(7, 14); le = r.random() < .5; V = 2 ** (n - 1); ds = [k for k in range(n + 1) if k % 2 == le]; bot = r.random() < .5; vt = '+'.join(C_(n, k) for k in ds[:3]) + '+\\cdots+' + C_(n, ds[-1]); W = V
        if not le and bot: vt = '+'.join(C_(n, k) for k in ds[1:4]) + '+\\cdots+' + C_(n, ds[-1]); W = V - 1; ds = ds[1:]
        assert W == sum(comb(n, k) for k in ds)
        return {'de': 'Tính $S=%s$.' % vt, 'giai': buoc(('Hai khai triển', '$(1+1)^{%d}=%s+%s+%s+\\cdots=2^{%d}$ và $(1-1)^{%d}=%s-%s+%s-\\cdots=0$.' % (n, C_(n, 0), C_(n, 1), C_(n, 2), n, n, C_(n, 0), C_(n, 1), C_(n, 2))), ('Cộng hoặc trừ', 'Tổng các hệ số có chỉ số chẵn bằng tổng các hệ số có chỉ số lẻ, cùng bằng $2^{%d}=%s$.%s' % (n - 1, so(V), ' Tổng đã cho thiếu $%s=1$ nên $S=%s-1$.' % (C_(n, 0), so(V)) if W != V else ''))), 'dap': '$S=%s$.' % so(W), 'may': {'hoi': 'S', 'dap': [W]}}
    m = r.randint(2, 5); c = r.choice([1, 1, 2, 3]); V = lambda n: comb(n, m) * (1 + c) ** (n - m) if n >= m else 0; mu_ = '' if c == 1 else '%d^{k-%d}' % (c, m); kq = 'C_n^{%d}\\cdot %d^{n-%d}' % (m, 1 + c, m); sm = '\\sum_{k=%d}^n' % m
    for n in range(m, 11): assert V(n) == sum(comb(n, k) * comb(k, m) * c ** (k - m) for k in range(m, n + 1))
    tk = {1: 'vào nhóm hoặc không: $2$ cách', 2: 'không vào nhóm, vào nhóm và mặc áo đỏ, hoặc vào nhóm và mặc áo xanh: $3$ cách', 3: 'không vào nhóm, hoặc vào nhóm và mặc áo một trong ba màu: $4$ cách'}[c]
    return {'de': 'Tính $S=\\displaystyle%s C_n^kC_k^{%d}%s$ theo $n$ ($n\\ge %d$).' % (sm, m, '\\cdot ' + mu_ if mu_ else '', m), 'giai': buoc(('Tìm tập hợp để đếm hai cách', 'Đếm số cách chọn từ $n$ người một nhóm, trong nhóm chọn ban cán sự $%d$ người%s.' % (m, '' if c == 1 else ', mỗi thành viên không thuộc ban cán sự mặc áo một trong $%d$ màu' % c)), ('Chọn nhóm trước', 'Nhóm $k$ người: $C_n^k$ cách, ban cán sự: $C_k^{%d}$ cách%s. Cộng theo $k$ được $S$.' % (m, '' if c == 1 else ', chọn màu áo: $%s$ cách' % mu_)), ('Chọn ban cán sự trước', 'Có $C_n^{%d}$ cách. Mỗi người trong $n-%d$ người còn lại %s. Vậy $S=%s$.' % (m, m, tk, kq)), thu='Với $n=%d$: tổng bằng $1$, công thức cho $%s\\cdot %d^0=1$.' % (m, C_(m, m), 1 + c)), 'dap': '$S=%s$.' % kq, 'may': {'hoi': 'Giá trị của S khi n = %d' % (m + 3), 'dap': [V(m + 3)]}}

@dang('th', 'Đếm nghiệm của phương trình có hệ số khác một', 'dt+', n=36)
def heso(r, t):
    r"""Với $x+ay+bz=n$: cố định ẩn có hệ số lớn nhất trước. Khi $z$ đã cố định, $x$ được xác định bởi $y$, nên chỉ cần đếm số giá trị của $y$: $\left\lfloor\dfrac{n-bz}a\right\rfloor+1$ (với nghiệm không âm). Sau đó cộng theo $z$.

    Nếu yêu cầu nghiệm nguyên dương thì thay $x=x'+1$, $y=y'+1$, $z=z'+1$ trước."""
    a, b = r.choice([(2, 3), (2, 5), (2, 4), (3, 4), (3, 5), (2, 6), (3, 7), (2, 7), (5, 10), (4, 5), (2, 10), (3, 6)]); duong = r.random() < .35; m = r.randint(b + 3, min(12 * b, 60)); n = m + (1 + a + b if duong else 0); bc = not duong and (a, b) in ((2, 5), (5, 10), (2, 10)) and r.random() < .7
    Z = list(range(m // b + 1)); S = [(m - b * z) // a + 1 for z in Z]; N = sum(S); lo = 1 if duong else 0; assert N == sum(1 for z in range(lo, n // b + 1) for y in range(lo, n // a + 1) if n - a * y - b * z >= lo)
    if len(Z) < 3: return
    pt_ = 'x+%dy+%dz=%d' % (a, b, n); de = 'Có bao nhiêu cách trả đúng $%d$ nghìn đồng bằng các tờ $1$ nghìn, $%d$ nghìn và $%d$ nghìn (số tờ mỗi loại không hạn chế, có thể không dùng)?' % (n, a, b) if bc else 'Phương trình $%s$ có bao nhiêu nghiệm nguyên %s?' % (pt_, 'dương' if duong else 'không âm')
    G = []
    if bc: G.append(('Lập phương trình', 'Gọi $x,y,z$ là số tờ mỗi loại: $%s$ với $x,y,z\\ge 0$.' % pt_))
    if duong: G.append(('Khử điều kiện dương', "Đặt $x=x'+1$, $y=y'+1$, $z=z'+1$: $x'+%dy'+%dz'=%d$ với $x',y',z'\\ge 0$. Để gọn, bỏ dấu phẩy." % (a, b, m)))
    G += [('Cố định $z$', '$%dz\\le %d$ nên $0\\le z\\le %d$. Với mỗi $z$, $y$ chạy từ $0$ đến $\\left\\lfloor\\dfrac{%d-%dz}{%d}\\right\\rfloor$ và $x$ xác định duy nhất.\n%s' % (b, m, Z[-1], m, b, a, bang([('z', Z), ('%d-%dz' % (m, b), [m - b * z for z in Z]), ('\\text{số } y', S)], 8))), ('Cộng lại', '$%s=%s$.' % ('+'.join(map(str, S)), so(N)))]
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ %s.' % (so(N), 'cách' if bc else 'nghiệm'), 'may': {'hoi': 'Số cách' if bc else 'Số nghiệm', 'dap': [N]}}

@dang('th', 'Đếm bộ số theo số dư', 'dt+', n=44)
def sodu(r, t):
    r"""1. Chia $\{1;2;\ldots;n\}$ thành các lớp theo số dư khi chia cho $m$ và ghi số phần tử mỗi lớp.
    2. Tìm mọi tổ hợp số dư làm cho tổng (hoặc tích, tổng bình phương) thoả mãn.
    3. Với mỗi tổ hợp số dư, đếm bằng quy tắc nhân. Các phần tử cùng lớp thì dùng $C_a^2$, $C_a^3$; khác lớp thì nhân."""
    kieu = r.choice(['bo2', 'bo3', 'bo3', 'binh', 'tich', 'tich4'] if t > .25 else ['bo2', 'bo2', 'bo3', 'tich']); n = r.randint(12, 42)
    lop = lambda m, n: [len([x for x in range(1, n + 1) if x % m == i]) for i in range(m)]; bg = lambda m, L: bang([('\\text{số dư}', list(range(m))), ('\\text{số phần tử}', L)], 8)
    if kieu in ('bo2', 'bo3'):
        k = int(kieu[2]); m = r.choice([3, 4, 5, 6, 7]) if k == 2 else r.choice([2, 3, 3, 4] + [5] * (t > .6)); d = 0 if r.random() < .75 else r.randint(1, m - 1); L = lop(m, n); TH = []
        for c in cwr(range(m), k):
            if sum(c) % m != d: continue
            v = 1; s = []
            for x in sorted(set(c)): e = c.count(x); v *= comb(L[x], e); s.append(so(L[x]) if e == 1 else C_(L[x], e))
            TH.append((c, v, '\\cdot '.join(s)))
        N = sum(x[1] for x in TH); assert N == sum(1 for c in combinations(range(1, n + 1), k) if sum(c) % m == d)
        de = 'Có bao nhiêu cách chọn $%d$ số khác nhau từ tập $\\{1;2;\\ldots;%d\\}$ sao cho tổng của chúng %s?' % (k, n, ('chia hết cho $%d$' % m if m > 2 or r.random() < .5 else 'là số chẵn') if not d else ('chia cho $%d$ dư $%d$' % (m, d) if m > 2 else 'là số lẻ'))
        G = [('Chia lớp theo số dư khi chia cho $%d$' % m, bg(m, L)), ('Các bộ số dư thoả mãn', '\n'.join('- $(%s)$: %s$%s$ cách.' % (';'.join(map(str, c)), '', s if s == so(v) else s + '=' + so(v)) for c, v, s in TH)), ('Cộng lại', '$%s=%s$.' % ('+'.join(so(x[1]) for x in TH), so(N)))]
        return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ cách.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}
    if kieu == 'binh':
        p = r.choice([3, 5, 5, 7, 8, 10, 13, 4]); n = r.randint(p + 3, 70); L = lop(p, n); lt_ = [(i, j) for i in range(p) for j in range(p) if (i * i + j * j) % p == 0]; N = sum(L[i] * L[j] for i, j in lt_); assert N == sum(1 for a in range(1, n + 1) for b in range(1, n + 1) if (a * a + b * b) % p == 0)
        de = 'Có bao nhiêu cặp số nguyên $(a;b)$ với $1\\le a,b\\le %d$ sao cho $a^2+b^2$ chia hết cho $%d$?' % (n, p); bp = [i * i % p for i in range(p)]; cap2 = {}
        for i, j in lt_: cap2.setdefault(tuple(sorted((bp[i], bp[j]))), []).append((i, j))
        G = [('Số dư của bình phương', bang([('a\\bmod %d' % p, list(range(p))), ('a^2\\bmod %d' % p, bp), ('\\text{số phần tử}', L)], 7))]
        if len(lt_) == 1: G += [('Các cặp số dư thoả mãn', 'Tổng hai số trong $%s$ chia hết cho $%d$ chỉ khi cả hai bằng $0$. Vậy $a$, $b$ cùng chia hết cho $%d$.' % (lap(sorted(set(bp))), p, p)), ('Kết quả', '$%d\\cdot %d=%s$.' % (L[0], L[0], so(N)))]
        else:
            nh = []; 
            for (u, v), ds in sorted(cap2.items()):
                A = [i for i in range(p) if bp[i] == u]; B = [i for i in range(p) if bp[i] == v]; sa, sb = sum(L[i] for i in A), sum(L[i] for i in B); w = sa * sb * (1 if u == v else 2); nh.append((u, v, sa, sb, w))
            assert sum(x[4] for x in nh) == N
            G += [('Các trường hợp', '\n'.join('- $a^2\\equiv b^2\\equiv %d$: có $%d$ số $a$ và $%d$ số $b$, được $%d^2=%s$ cặp.' % (u, sa, sb, sa, so(w)) if u == v else '- Một số có bình phương dư $%d$ ($%d$ số), số kia dư $%d$ ($%d$ số): $2\\cdot %d\\cdot %d=%s$ cặp.' % (u, sa, v, sb, sa, sb, so(w)) for u, v, sa, sb, w in nh)), ('Cộng lại', '$%s=%s$.' % ('+'.join(so(x[4]) for x in nh), so(N)) if len(nh) > 1 else 'Có $%s$ cặp.' % so(N))]
        return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ cặp.' % so(N), 'may': {'hoi': 'Số cặp', 'dap': [N]}}
    k = r.randint(2, 4)
    if kieu == 'tich':
        p = r.choice([2, 3, 5, 7, 11]); q = n // p; N = comb(n, k) - comb(n - q, k)
        if q < 1 or n - q < k: return
        assert n > 30 and k > 3 or N == sum(1 for c in combinations(range(1, n + 1), k) if math.prod(c) % p == 0)
        G = [('Lấy phần bù', 'Vì $%d$ là số nguyên tố nên tích không chia hết cho $%d$ khi và chỉ khi không số nào chia hết cho $%d$.' % (p, p, p) if p > 2 else 'Tích là số lẻ khi và chỉ khi mọi thừa số đều lẻ.'), ('Đếm', 'Tổng số cách: $%s$. ' % vc(n, k) + ('Trong tập có $%d$ số chia hết cho $%d$, còn $%d$ số không chia hết: $%s$ cách chọn vi phạm.' % (q, p, n - q, vc(n - q, k)) if p > 2 else 'Trong tập có $%d$ số lẻ: $%s$ cách chọn vi phạm.' % (n - q, vc(n - q, k)))), ('Kết quả', '$%s-%s=%s$.' % (so(comb(n, k)), so(comb(n - q, k)), so(N)))]
        de = 'Có bao nhiêu cách chọn $%d$ số khác nhau từ tập $\\{1;2;\\ldots;%d\\}$ sao cho tích của chúng %s?' % (k, n, 'chia hết cho $%d$' % p if p > 2 else 'là số chẵn')
    else:
        p = r.choice([2, 2, 3]); pp = p * p; n = r.randint(12, 34); q1 = n // p - n // pp; q0 = n - n // p; x0, x1 = comb(q0, k), q1 * comb(q0, k - 1); N = comb(n, k) - x0 - x1; assert N == sum(1 for c in combinations(range(1, n + 1), k) if math.prod(c) % pp == 0) if comb(n, k) < 60000 else True
        de = 'Có bao nhiêu cách chọn $%d$ số khác nhau từ tập $\\{1;2;\\ldots;%d\\}$ sao cho tích của chúng chia hết cho $%d$?' % (k, n, pp)
        G = [('Phân loại', 'Trong tập có $%d$ số không chia hết cho $%d$; $%d$ số chia hết cho $%d$ nhưng không chia hết cho $%d$; $%d$ số chia hết cho $%d$.' % (q0, p, q1, p, pp, n // pp, pp)), ('Đếm phần bù', 'Tích không chia hết cho $%d$ trong hai trường hợp:\n- Không số nào chia hết cho $%d$: $%s$ cách.\n- Đúng một số chia hết cho $%d$ và số đó không chia hết cho $%d$: $%d\\cdot %s=%s$ cách.' % (pp, p, vc(q0, k), p, pp, q1, C_(q0, k - 1), so(x1))), ('Kết quả', '$%s-%s-%s=%s$, trong đó $%s$ là tổng số cách chọn.' % (so(comb(n, k)), so(x0), so(x1), so(N), vc(n, k)))]
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ cách.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}

@dang('th', 'Chọn các phần tử không kề nhau', 'dt+', n=40)
def khongke(r, t):
    r"""- Chọn $k$ số từ $\{1;2;\ldots;n\}$, không có hai số liên tiếp: $C_{n-k+1}^k$. Lí do: nếu $a_1<a_2<\cdots<a_k$ thì $b_i=a_i-(i-1)$ là $k$ số phân biệt tuỳ ý trong $\{1;\ldots;n-k+1\}$.
    - Hai số bất kì hơn kém nhau ít nhất $d$: đặt $b_i=a_i-(i-1)(d-1)$, được $C_{n-(k-1)(d-1)}^k$.
    - Trên đường tròn: xét một phần tử cố định có được chọn hay không, mỗi trường hợp đưa về hàng thẳng."""
    kieu = r.choice(['hang', 'cach', 'tron', 'tron', 'tap', 'trong'] if t > .3 else ['hang', 'hang', 'cach', 'tron']); n = r.randint(8, 18); k = r.randint(2, 5)
    H = lambda n, k: comb(n - k + 1, k) if n - k + 1 >= k else 0
    if kieu == 'hang':
        if 2 * k - 1 >= n: return
        N = H(n, k); assert N == sum(1 for c in combinations(range(n), k) if all(y - x > 1 for x, y in zip(c, c[1:])))
        de = r.choice(['Có bao nhiêu cách chọn $%d$ số từ tập $\\{1;2;\\ldots;%d\\}$ sao cho không có hai số nào liên tiếp?' % (k, n), 'Trên một dãy $%d$ ghế xếp thẳng hàng, chọn $%d$ ghế để đặt biển số sao cho không có hai ghế nào được chọn đứng cạnh nhau. Có bao nhiêu cách chọn?' % (n, k)])
        G = [('Song ánh', 'Đánh số từ $1$ đến $%d$, gọi các số được chọn là $a_1<\\cdots<a_{%d}$ với $a_{i+1}\\ge a_i+2$. Đặt $b_i=a_i-(i-1)$ thì $1\\le b_1<b_2<\\cdots<b_{%d}\\le %d$. Từ bộ $b_i$ tìm lại được duy nhất bộ $a_i$.' % (n, k, k, n - k + 1)), ('Đếm', '$%s$.' % vc(n - k + 1, k))]
    elif kieu == 'cach':
        d = r.randint(3, 5); k = r.randint(2, 4); n = r.randint((k - 1) * d + 4, (k - 1) * d + 14); M = n - (k - 1) * (d - 1); N = comb(M, k); assert N == sum(1 for c in combinations(range(n), k) if all(y - x >= d for x, y in zip(c, c[1:])))
        de = 'Có bao nhiêu cách chọn $%d$ số từ tập $\\{1;2;\\ldots;%d\\}$ sao cho hai số bất kì trong đó hơn kém nhau ít nhất $%d$ đơn vị?' % (k, n, d)
        G = [('Song ánh', 'Gọi các số được chọn là $a_1<\\cdots<a_{%d}$ với $a_{i+1}-a_i\\ge %d$. Đặt $b_i=a_i-%d(i-1)$ thì $1\\le b_1<\\cdots<b_{%d}\\le %d-%d\\cdot %d=%d$, và tương ứng này là song ánh.' % (k, d, d - 1, k, n, k - 1, d - 1, M)), ('Đếm', '$%s$.' % vc(M, k))]
    elif kieu == 'tron':
        if 2 * k > n: return
        x, y = H(n - 3, k - 1) if k > 1 else 1, H(n - 1, k); N = x + y; assert N == sum(1 for c in combinations(range(n), k) if all((q - p) % n > 1 and (p - q) % n > 1 for p, q in combinations(c, 2)))
        de = r.choice(['Có $%d$ người ngồi quanh một bàn tròn. Có bao nhiêu cách chọn ra $%d$ người sao cho không có hai người nào ngồi cạnh nhau?' % (n, k), 'Cho đa giác đều $%d$ đỉnh. Có bao nhiêu cách chọn $%d$ đỉnh sao cho không có hai đỉnh nào kề nhau?' % (n, k)]); vat = 'người' if 'người' in de else 'đỉnh'
        G = [('Cố định một %s $X$' % vat, 'Dùng kết quả: chọn $k$ phần tử không kề nhau từ $n$ phần tử xếp thẳng hàng có $C_{n-k+1}^k$ cách.'), ('$X$ được chọn', 'Hai %s cạnh $X$ không được chọn. Còn $%d$ %s xếp thành hàng, chọn thêm $%d$: $%s$ cách.' % (vat, n - 3, vat, k - 1, vc(n - 3 - (k - 1) + 1, k - 1))), ('$X$ không được chọn', 'Còn $%d$ %s xếp thành hàng, chọn $%d$: $%s$ cách.' % (n - 1, vat, k, vc(n - 1 - k + 1, k))), ('Kết quả', '$%s+%s=%s$.' % (so(x), so(y), so(N)))]
    elif kieu == 'tap':
        n = r.randint(6, 14); d = r.choice([2, 2, 3]); a = [1, 2] if d == 2 else [1, 2, 3]
        while len(a) <= n: a.append(a[-1] + a[-d])
        N = a[n]; assert N == sum(1 for k in range(n + 1) for c in combinations(range(n), k) if all(y - x >= d for x, y in zip(c, c[1:])))
        de = 'Có bao nhiêu tập con (kể cả tập rỗng) của $\\{1;2;\\ldots;%d\\}$ %s?' % (n, 'không chứa hai số liên tiếp nào' if d == 2 else 'mà hai phần tử bất kì hơn kém nhau ít nhất $3$')
        G = [('Lập hệ thức', 'Gọi $a_n$ là số tập con thoả mãn của $\\{1;\\ldots;n\\}$, $a_0=1$.\n- Tập không chứa $n$: $a_{n-1}$ tập.\n- Tập chứa $n$: không chứa %s, phần còn lại là tập con thoả mãn của $\\{1;\\ldots;n-%d\\}$: $a_{n-%d}$ tập.\n%s' % ('$n-1$' if d == 2 else '$n-1$, $n-2$', d, d, hien('a_n=a_{n-1}+a_{n-%d}.' % d, 1))), ('Tính dần', '%s.' % ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(1, n + 1)]))]
        return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ tập con.' % so(N), 'may': {'hoi': 'Số tập con', 'dap': [N]}}
    else:
        n = r.randint(7, 13); k = r.randint(2, (n + 1) // 2); cs = 2 * k - n   # n ghế, k người ngồi không kề
        if n - k + 1 < k or k > 5: return
        N = comb(n - k + 1, k) * gth(k); de = 'Có $%d$ thí sinh vào một phòng thi có một dãy $%d$ ghế thẳng hàng. Có bao nhiêu cách xếp chỗ để không có hai thí sinh nào ngồi cạnh nhau?' % (k, n)
        G = [('Đặt ghế trống trước', 'Có $%d$ ghế trống giống nhau, tạo ra $%d$ khoảng (kể cả hai đầu). Mỗi khoảng xếp nhiều nhất một thí sinh.' % (n - k, n - k + 1)), ('Chọn khoảng và xếp người', 'Chọn $%d$ khoảng: $%s$ cách; xếp $%d$ thí sinh vào: $%d!=%d$ cách.' % (k, vc(n - k + 1, k), k, k, gth(k))), ('Kết quả', '$%s\\cdot %d=%s$.' % (so(comb(n - k + 1, k)), gth(k), so(N)))]
        assert comb(n - k + 1, k) == sum(1 for c in combinations(range(n), k) if all(y - x > 1 for x, y in zip(c, c[1:])))
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ cách.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}
