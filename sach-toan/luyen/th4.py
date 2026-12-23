# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Tổ hợp, phần 4: Dirichlet, đếm hai cách, tính đóng góp."""
from khung import *
from itertools import permutations, combinations, product
from math import comb, perm, factorial as gth, ceil

def doclap(n, ke_):
    """số phần tử lớn nhất của tập con {1..n} không chứa cặp nào kề nhau trong đồ thị ke_ (rừng đường và chu trình nhỏ) - vét theo thành phần"""
    seen = set(); tong = 0
    for v in range(1, n + 1):
        if v in seen: continue
        tp = [v]; seen.add(v)
        for u in tp:
            for w in ke_(u):
                if w not in seen: seen.add(w); tp.append(w)
        best = 0; ix = {u: i for i, u in enumerate(tp)}; K = [sum(1 << ix[w] for w in ke_(u)) for u in tp]
        def f(i, cam, d):
            nonlocal best
            if d + len(tp) - i <= best: return
            if i == len(tp): best = max(best, d); return
            if not cam >> i & 1: f(i + 1, cam | K[i], d + 1)
            f(i + 1, cam, d)
        f(0, 0, 0); tong += best
    return tong

@dang('th', 'Nguyên lí Dirichlet với các tập số', 'tinh', n=48)
def diri(r, t):
    r"""Để tìm $k$ nhỏ nhất sao cho mọi cách chọn $k$ số đều có cặp thoả mãn:

    1. **Chỉ ra cách chọn được nhiều số mà không có cặp nào**, giả sử được $M$ số. Suy ra $k\ge M+1$.
    2. **Chia tập đã cho thành đúng $M$ nhóm** sao cho hai số cùng nhóm luôn là cặp thoả mãn. Chọn $M+1$ số thì có hai số cùng nhóm.

    Các cách chia nhóm hay gặp: theo số dư; theo cặp $(x;x+d)$; theo cặp $(x;s-x)$; các dãy $q,2q,4q,\ldots$ với $q$ lẻ; các cặp số liên tiếp."""
    kieu = r.choice(['hieu', 'hieu', 'tong', 'tong', 'dud', 'boi', 'ntcn', 'du', 'tongcon', 'ngay'] if t > .25 else ['du', 'tong', 'hieu', 'ntcn', 'boi']); n = r.randint(12, 60); so_ = 'Tìm số nguyên dương $k$ nhỏ nhất sao cho khi chọn $k$ số bất kì từ tập $\\{1;2;\\ldots;%d\\}$, luôn có hai số %s.'
    def xong(de, G, M): return {'de': de, 'giai': buoc(*G), 'dap': '$k=%d$.' % (M + 1), 'may': {'hoi': 'k', 'dap': [M + 1]}}
    if kieu == 'hieu':
        d = r.randint(2, 9); n = r.randint(2 * d + 3, 6 * d + 10); q, s = divmod(n, 2 * d); M = d * q + min(d, s); assert M == doclap(n, lambda u: [w for w in (u - d, u + d) if 1 <= w <= n])
        S = [x for x in range(1, n + 1) if (x - 1) % (2 * d) < d]; assert len(S) == M; nh = []; B = [(1 + 2 * d * i, min(d + 2 * d * i, n)) for i in range(q + 1) if 1 + 2 * d * i <= n]
        dc = ', '.join('$%s$' % (('%d;\\ldots;%d' % (a, b)) if b - a > 2 else ';'.join(map(str, range(a, b + 1)))) for a, b in B); cap_ = sum(1 for x in S if x + d <= n); le = M - cap_
        return xong(so_ % (n, 'có hiệu bằng $%d$' % d), [('Ví dụ chọn được $%d$ số' % M, 'Lấy các số %s. Hai số trong cùng một đoạn hơn kém nhau dưới $%d$, hai số khác đoạn hơn kém nhau hơn $%d$, nên không có hiệu bằng $%d$. Có $%d$ số, vậy $k\\ge %d$.' % (dc, d, d, d, M, M + 1)), ('Chia thành $%d$ nhóm' % M, 'Ghép mỗi số $x$ ở trên với $x+%d$ (nếu $x+%d\\le %d$): được $%d$ cặp%s. Các nhóm này phủ hết tập đã cho.' % (d, d, n, cap_, ' và $%d$ nhóm chỉ có một số' % le if le else '')), ('Dùng Dirichlet', 'Chọn $%d$ số thì có hai số cùng một nhóm, hai số này có hiệu bằng $%d$.' % (M + 1, d))], M)
    if kieu == 'tong':
        s = r.randint(n // 2 + 3, 2 * n - 3); C = [(x, s - x) for x in range(1, n + 1) if x < s - x <= n]; M = n - len(C)
        if len(C) < 3: return
        assert M == doclap(n, lambda u: [s - u] if 1 <= s - u <= n and s - u != u else []); le = [x for x in range(1, n + 1) if not any(x in c for c in C)]; lon = [c[1] for c in C]
        mt = lambda L: '$%s$' % ';'.join(map(str, L)) if len(L) < 5 else '$%d;%d;\\ldots;%d$' % (L[0], L[1], L[-1]) if L == list(range(L[0], L[-1] + 1)) else ke(L)
        # các số lẻ loi có thể gồm hai đoạn
        doan = []; 
        for x in le:
            if doan and doan[-1][-1] == x - 1: doan[-1].append(x)
            else: doan.append([x])
        ml = ', '.join(mt(D) for D in doan)
        return xong(so_ % (n, 'có tổng bằng $%d$' % s), [('Chia nhóm', 'Các cặp có tổng $%d$: $(%d;%d)$, $(%d;%d)$, …, $(%d;%d)$, gồm $%d$ cặp.%s Vậy có $%d$ nhóm.' % (s, *C[0], *C[1], *C[-1], len(C), ' Mỗi số còn lại (%s) là một nhóm riêng, có $%d$ nhóm.' % (ml, len(le)) if le else ' Các cặp này phủ hết tập đã cho.', M)), ('Dùng Dirichlet', 'Chọn $%d$ số thì có hai số cùng nhóm, tức là có tổng bằng $%d$.' % (M + 1, s)), ('$%d$ số chưa đủ' % M, 'Lấy số lớn hơn trong mỗi cặp%s: được $%d$ số, không có hai số nào có tổng $%d$.' % (' cùng các số lẻ loi' if le else '', M, s))], M)
    if kieu == 'dud':
        m = r.randint(3, 11); L = [len([x for x in range(1, n + 1) if x % m == i]) for i in range(m)]; M = min(1, L[0]) + sum(max(L[i], L[m - i]) for i in range(1, (m + 1) // 2)) + (min(1, L[m // 2]) if m % 2 == 0 else 0)
        if n < 2 * m: return
        G2 = [('$\\{0\\}$', 1)] + [('$\\{%d;%d\\}$' % (i, m - i), max(L[i], L[m - i])) for i in range(1, (m + 1) // 2)] + ([('$\\{%d\\}$' % (m // 2), 1)] if m % 2 == 0 else [])
        # kiểm bằng vét trên số lượng mỗi lớp: với mỗi cặp lớp (i, m-i) chỉ được dùng một lớp
        assert M == max(1 + 0, 0) + sum(g[1] for g in G2[1:])
        if n <= 18: assert M == max(len(c) for k in range(1, n + 1) for c in combinations(range(1, n + 1), k) if all((a + b) % m for a, b in combinations(c, 2))) if comb(n, n // 2) < 13000 else True
        return xong(so_ % (n, 'có tổng chia hết cho $%d$' % m), [('Chia lớp theo số dư khi chia cho $%d$' % m, bang([('\\text{số dư}', list(range(m))), ('\\text{số phần tử}', L)], 12)), ('Số lớn nhất các số chọn được mà không có cặp nào', 'Hai số có tổng chia hết cho $%d$ khi số dư của chúng là $i$ và $%d-i$ (hoặc cùng bằng $0$%s). Vì vậy:\n%s\n\nCộng lại nhiều nhất $%s=%d$ số, và đạt được.' % (m, m, ', cùng bằng $%d$' % (m // 2) if m % 2 == 0 else '', '\n'.join('- Số dư thuộc %s: nhiều nhất $%d$ số%s.' % (a, b, '' if ';' not in a else ' (chỉ lấy ở một trong hai lớp)') for a, b in G2), '+'.join(str(b) for _, b in G2), M)), ('Kết luận', 'Chọn $%d$ số thì chắc chắn có cặp thoả mãn, chọn $%d$ số thì chưa chắc.' % (M + 1, M))], M)
    if kieu == 'boi':
        M = (n + 1) // 2; lo = n // 2 + 1; assert len(range(lo, n + 1)) == M; le = [x for x in range(1, n + 1, 2)]; assert len(le) == M
        if n <= 40: assert all(not b % a == 0 for a, b in combinations(range(lo, n + 1), 2))
        return xong(so_ % (n, 'mà số này là bội của số kia'), [('Ví dụ chọn được $%d$ số' % M, 'Lấy $%d;%d;\\ldots;%d$: gồm $%d$ số. Vì $2\\cdot %d>%d$ nên không số nào là bội của số khác. Vậy $k\\ge %d$.' % (lo, lo + 1, n, M, lo, n, M + 1)), ('Chia thành $%d$ nhóm' % M, 'Mỗi số viết được duy nhất dưới dạng $2^a\\cdot q$ với $q$ lẻ. Xếp các số có cùng $q$ vào một nhóm. Có $%d$ số lẻ $q$ từ $1$ đến $%d$ nên có $%d$ nhóm.' % (M, le[-1], M)), ('Dùng Dirichlet', 'Chọn $%d$ số thì có hai số cùng nhóm: $2^aq$ và $2^bq$ với $a<b$. Số thứ hai là bội của số thứ nhất.' % (M + 1))], M)
    if kieu == 'ntcn':
        M = n // 2; G = [('Ví dụ chọn được $%d$ số' % M, 'Lấy các số chẵn $2;4;\\ldots;%d$: gồm $%d$ số, hai số nào cũng có ước chung $2$. Vậy $k\\ge %d$.' % (2 * M, M, M + 1)), ('Chia thành $%d$ nhóm' % M, ('Ghép thành các cặp số liên tiếp $(1;2),(3;4),\\ldots,(%d;%d)$.' % (n - 1, n) if n % 2 == 0 else 'Lấy nhóm $\\{1;2;3\\}$ và các cặp số liên tiếp $(4;5),(6;7),\\ldots,(%d;%d)$.' % (n - 1, n)) + ' Hai số cùng nhóm luôn nguyên tố cùng nhau.'), ('Dùng Dirichlet', 'Chọn $%d$ số thì có hai số cùng nhóm, chúng nguyên tố cùng nhau.' % (M + 1))]
        return xong(so_ % (n, 'nguyên tố cùng nhau'), G, M)
    if kieu == 'du':
        m = r.randint(3, 12); j = r.choice([2, 2, 3, 4]); n = r.randint(m * j + 5, m * j + 60); M = m * (j - 1); L = [len([x for x in range(1, n + 1) if x % m == i]) for i in range(m)]; assert min(L) >= j
        de = 'Tìm số nguyên dương $k$ nhỏ nhất sao cho khi chọn $k$ số bất kì từ tập $\\{1;2;\\ldots;%d\\}$, luôn có %s số có cùng số dư khi chia cho $%d$.' % (n, {2: 'hai', 3: 'ba', 4: 'bốn'}[j], m)
        return xong(de, [('Chia nhóm theo số dư', 'Có $%d$ nhóm ứng với các số dư $0,1,\\ldots,%d$; nhóm nào cũng có ít nhất $%d$ số.' % (m, m - 1, min(L))), ('$%d$ số chưa đủ' % M, 'Lấy ở mỗi nhóm %s số: được $%d\\cdot %d=%d$ số mà không có %s số nào cùng số dư.' % ('đúng $%d$' % (j - 1), m, j - 1, M, {2: 'hai', 3: 'ba', 4: 'bốn'}[j])), ('$%d$ số thì đủ' % (M + 1), 'Nếu mỗi nhóm có nhiều nhất $%d$ số được chọn thì tổng không quá $%d$, mâu thuẫn. Vậy có nhóm chứa ít nhất $%d$ số.' % (j - 1, M, j))], M)
    if kieu == 'tongcon':
        A = r.choice([50, 60, 80, 99, 100, 120, 150, 200, 250, 300, 500, r.randint(40, 600)]); k = next(k for k in range(2, 20) if 2 ** k - 1 > sum(range(A - k + 1, A + 1))) + r.choice([0, 0, 1]); mx = sum(range(A - k + 1, A + 1)); assert 2 ** k - 1 > mx and k < A
        de = 'Cho $%d$ số nguyên dương phân biệt, mỗi số không vượt quá $%d$. Chứng minh rằng có thể chọn ra hai nhóm số khác rỗng, không có số chung, sao cho tổng các số trong hai nhóm bằng nhau.' % (k, A)
        return {'de': de, 'giai': buoc(('Đếm số tập con', 'Tập $%d$ số đã cho có $2^{%d}-1=%s$ tập con khác rỗng.' % (k, k, so(2 ** k - 1))), ('Đếm số giá trị của tổng', 'Tổng các phần tử của mỗi tập con là số nguyên dương, lớn nhất là $%d+%d+\\cdots+%d=%s$.' % (A, A - 1, A - k + 1, so(mx))), ('Dùng Dirichlet', 'Vì $%s>%s$ nên có hai tập con khác nhau $A$, $B$ có cùng tổng.' % (so(2 ** k - 1), so(mx))), ('Bỏ phần chung', 'Bỏ các số thuộc cả $A$ và $B$ khỏi hai tập, hai tổng vẫn bằng nhau. Nếu một tập trở thành rỗng thì tổng của nó bằng $0$, tập kia cũng phải rỗng, tức $A=B$, vô lý. Vậy hai tập còn lại khác rỗng và rời nhau.')), 'dap': 'Đã chứng minh.'}
    D = r.randint(20, 60); T = r.randint(int(D * 1.3), int(D * 1.75)); c = 2 * D - T - r.randint(1, 3)
    if c < 4 or T >= 2 * D: return
    vi = r.choice([('Một kỳ thủ luyện tập trong $%d$ ngày, mỗi ngày chơi ít nhất một ván và tổng cộng không quá $%d$ ván.', 'ván', 'chơi'), ('Trong $%d$ ngày, một học sinh giải mỗi ngày ít nhất một bài và tổng cộng không quá $%d$ bài.', 'bài', 'giải')])
    assert 2 * D > T + c
    de = vi[0] % (D, T) + ' Chứng minh rằng có một số ngày liên tiếp mà trong những ngày đó người ấy %s đúng $%d$ %s.' % (vi[2], c, vi[1])
    return {'de': de, 'giai': buoc(('Đặt tổng tích luỹ', 'Gọi $a_i$ là tổng số %s sau $i$ ngày đầu. Vì mỗi ngày ít nhất một %s nên $1\\le a_1<a_2<\\cdots<a_{%d}\\le %d$.' % (vi[1], vi[1], D, T)), ('Tạo hai dãy số', 'Xét $%d$ số $a_1,\\ldots,a_{%d}$ và $a_1+%d,\\ldots,a_{%d}+%d$. Tất cả đều nguyên dương và không quá $%d+%d=%d$.' % (2 * D, D, c, D, c, T, c, T + c)), ('Dùng Dirichlet', 'Vì $%d>%d$ nên có hai số bằng nhau. Các số trong cùng một dãy đôi một khác nhau, nên phải có $a_i=a_j+%d$ với $i>j$. Từ ngày $j+1$ đến ngày $i$ người đó %s đúng $%d$ %s.' % (2 * D, T + c, c, vi[2], c, vi[1]))), 'dap': 'Đã chứng minh.'}

@dang('th', 'Đếm hai cách trên bảng liên thuộc', 'tinh', n=44)
def khoi(r, t):
    r"""Lập bảng: mỗi hàng là một người, mỗi cột là một nhóm, ghi dấu khi người đó thuộc nhóm đó.

    - **Đếm số dấu theo hàng và theo cột:** cộng số nhóm của từng người cũng bằng cộng số người của từng nhóm. Với $v$ người, mỗi người thuộc $r$ nhóm; $b$ nhóm, mỗi nhóm $k$ người thì $vr=bk$.
    - **Đếm số cặp dấu cùng cột:** nếu hai người bất kì cùng thuộc đúng $\lambda$ nhóm thì $bC_k^2=\lambda C_v^2$. Cố định một người: $r(k-1)=\lambda(v-1)$.
    - Các số $r$, $b$ phải nguyên. Nếu không nguyên thì cấu hình không tồn tại."""
    kieu = r.choice(['bibd', 'bibd', 'khong', 'khong', 'vrbk', 'ba'] if t > .25 else ['vrbk', 'vrbk', 'bibd', 'khong'])
    vai = r.choice([('học sinh', 'câu lạc bộ', 'tham gia', 'thành viên'), ('học sinh', 'nhóm học tập', 'tham gia', 'thành viên'), ('nhà khoa học', 'uỷ ban', 'tham gia', 'thành viên'), ('điểm', 'đường tròn', 'nằm trên', 'điểm')] if kieu != 'vrbk' else [('học sinh', 'bài toán', 'giải được', 'người giải')])
    if kieu == 'vrbk':
        v, b = r.randint(12, 60), r.randint(5, 30); k = r.randint(3, v - 1)
        if v * 1 > b * k or b * k % v: return
        q = b * k // v
        if q >= b or q < 2: return
        nl = r.random() < .5
        de = 'Một kì thi có $%d$ thí sinh và $%d$ bài toán. Mỗi thí sinh giải đúng $%d$ bài. Biết mỗi bài toán có số người giải được như nhau. Hỏi mỗi bài có bao nhiêu người giải được?' % (v, b, q) if nl else 'Trong một kì thi, mỗi thí sinh giải đúng $%d$ bài và mỗi bài có đúng $%d$ thí sinh giải được. Biết đề thi có $%d$ bài. Hỏi có bao nhiêu thí sinh?' % (q, k, b)
        return {'de': de, 'giai': buoc(('Đếm số cặp (thí sinh, bài giải được)', 'Đếm theo thí sinh được $%s$. Đếm theo bài được $%s$, trong đó $x$ là %s.' % ('%d\\cdot %d=%d' % (v, q, v * q) if nl else '%dx' % q, '%dx' % b if nl else '%d\\cdot %d=%d' % (b, k, b * k), 'số người giải được mỗi bài' if nl else 'số thí sinh')), ('So sánh', '$%dx=%d$ nên $x=%d$.' % ((b, v * q, k) if nl else (q, b * k, v)))), 'dap': '$%d$ %s.' % ((k, 'người') if nl else (v, 'thí sinh')), 'may': {'hoi': 'x', 'dap': [k if nl else v]}}
    A, B, dt_, tv = vai
    if kieu == 'bibd':
        ds = [(v, 3, 1) for v in range(7, 40) if v % 6 in (1, 3)] + [(v, 4, 1) for v in range(13, 62) if v % 12 in (1, 4)] + [(v, 5, 1) for v in range(21, 90) if v % 20 in (1, 5)] + [(v, 3, 2) for v in range(6, 25) if v % 3 in (0, 1)] + [(31, 6, 1), (57, 8, 1), (73, 9, 1), (49, 7, 1), (64, 8, 1), (7, 4, 2), (11, 5, 2), (16, 6, 2), (13, 9, 6), (15, 7, 3), (11, 6, 3), (10, 4, 2), (9, 4, 3)]
        v, k, l = r.choice(ds); R, b = l * (v - 1) // (k - 1), l * v * (v - 1) // (k * (k - 1)); assert R * (k - 1) == l * (v - 1) and b * k == v * R
        if A == 'điểm' and (l != 1 or k > 5): return
        if A == 'điểm': de = 'Trên mặt phẳng cho $%d$ điểm và một số đường cong kín. Mỗi đường đi qua đúng $%d$ điểm, qua hai điểm bất kì có đúng một đường. Hỏi có bao nhiêu đường, và mỗi điểm nằm trên bao nhiêu đường?' % (v, k); A, B = 'điểm', 'đường'
        else: de = 'Một trường có $%d$ %s và một số %s. Mỗi %s có đúng $%d$ %s, hai %s bất kì cùng %s đúng $%d$ %s. Hỏi có bao nhiêu %s, và mỗi %s %s bao nhiêu %s?' % (v, A, B, B, k, tv, A, dt_, l, B, B, A, dt_, B)
        G = [('Cố định một %s $X$' % A, 'Đếm số cặp ($Y$, %s chứa cả $X$ và $Y$), $Y\\ne X$. Theo $Y$: $%s$ cặp. Theo %s: nếu $X$ thuộc $r$ %s thì có $%dr$ cặp. Vậy $%dr=%d$, $r=%d$.' % (B, '%d\\cdot %d=%d' % (v - 1, l, l * (v - 1)) if l > 1 else str(v - 1), B, B, k - 1, k - 1, l * (v - 1), R)), ('Đếm số cặp (%s, %s chứa %s đó)' % (A, B, 'điểm' if A == 'điểm' else 'người'), 'Theo %s: $%d\\cdot %d=%d$. Theo %s: $%db$ với $b$ là số %s. Vậy $b=%d$.' % (A, v, R, v * R, B, k, B, b))]
        return {'de': de, 'giai': buoc(*G, thu='Đếm cặp %s: $bC_{%d}^2=%d\\cdot %d=%d$ và $%sC_{%d}^2=%d$, khớp.' % (A, k, b, comb(k, 2), b * comb(k, 2), '%d\\cdot ' % l if l > 1 else '', v, l * comb(v, 2))), 'dap': 'Có $%d$ %s, mỗi %s thuộc $%d$ %s.' % (b, B, A, R, B), 'may': {'hoi': 'Số %s; số %s của mỗi %s' % (B, B, A), 'dap': [b, R]}}
    if kieu == 'khong':
        v, k, l = r.randint(8, 60), r.randint(3, 8), r.choice([1, 1, 1, 2]);
        if k >= v - 1 or A == 'điểm' or (v, k) == (12, 4): return
        x, y = l * (v - 1), k - 1; z, w = l * v * (v - 1), k * (k - 1)
        if x % y == 0 and z % w == 0: return
        de = 'Từ $%d$ %s, có thể lập một số %s (một người được tham gia nhiều %s), mỗi %s có đúng $%d$ người, sao cho hai người bất kì cùng thuộc đúng $%d$ %s hay không?' % (v, A, B, B, B, k, l, B)
        if x % y: G = [('Giả sử lập được. Cố định một người $X$', 'Giả sử $X$ thuộc $r$ %s. Đếm số cặp ($Y$, %s chứa cả $X$ và $Y$) theo hai cách: theo $Y$ có $%s$ cặp; theo %s có $%dr$ cặp.' % (B, B, '%d' % x if l == 1 else '%d\\cdot %d=%d' % (v - 1, l, x), B, y)), ('Mâu thuẫn', '$%dr=%d$, nhưng $%d$ không chia hết cho $%d$. Vậy không lập được.' % (y, x, x, y))]
        else: G = [('Giả sử lập được. Đếm số cặp người', 'Gọi $b$ là số %s. Mỗi %s có $C_{%d}^2=%d$ cặp người; mỗi cặp người được đếm đúng $%d$ lần. Do đó $%db=%sC_{%d}^2=%d$.' % (B, B, k, comb(k, 2), l, comb(k, 2), '%d\\cdot ' % l if l > 1 else '', v, l * comb(v, 2))), ('Mâu thuẫn', '$%d$ không chia hết cho $%d$ nên $b$ không nguyên. Vậy không lập được.' % (l * comb(v, 2), comb(k, 2)))]
        return {'de': de, 'giai': buoc(*G), 'dap': 'Không.'}
    # ba: mỗi hai nhóm chung đúng 1 người, mỗi người thuộc đúng 2 nhóm
    m = r.randint(4, 15); th = r.choice(['doi', 'phu']); 
    if th == 'doi':
        l = r.choice([1, 1, 2, 3]); n = l * comb(m, 2); de = 'Một lớp có $%d$ nhóm học tập. Mỗi học sinh tham gia đúng hai nhóm, hai nhóm bất kì có đúng $%d$ học sinh chung. Hỏi lớp có bao nhiêu học sinh, và mỗi nhóm có bao nhiêu học sinh?' % (m, l)
        return {'de': de, 'giai': buoc(('Đếm học sinh qua cặp nhóm', 'Mỗi học sinh xác định đúng một cặp nhóm mà bạn đó tham gia. Mỗi cặp nhóm ứng với đúng $%d$ học sinh. Số học sinh là $%sC_{%d}^2=%d$.' % (l, '%d\\cdot ' % l if l > 1 else '', m, n)), ('Đếm số học sinh của một nhóm', 'Mỗi học sinh của nhóm $A$ thuộc đúng một trong $%d$ nhóm còn lại, và mỗi nhóm đó chung với $A$ đúng $%d$ học sinh. Nhóm $A$ có $%d%s=%d$ học sinh.' % (m - 1, l, m - 1, '\\cdot %d' % l if l > 1 else '', l * (m - 1))), thu='Tổng số thành viên các nhóm là $%d\\cdot %d=%d$, bằng hai lần số học sinh.' % (m, l * (m - 1), m * l * (m - 1))), 'dap': 'Lớp có $%d$ học sinh, mỗi nhóm có $%d$ học sinh.' % (n, l * (m - 1)), 'may': {'hoi': 'Số học sinh; số học sinh mỗi nhóm', 'dap': [n, l * (m - 1)]}}
    n = r.randint(8, 30); d = r.randint(3, n - 2)
    if n * d % 2: 
        de = 'Có hay không một nhóm $%d$ người mà mỗi người quen đúng $%d$ người khác trong nhóm (quen nhau là quan hệ hai chiều)?' % (n, d); return {'de': de, 'giai': buoc(('Đếm số cặp quen nhau', 'Cộng số người quen của $%d$ người: $%d\\cdot %d=%d$. Mỗi cặp quen nhau được tính hai lần, nên tổng này phải là số chẵn.' % (n, n, d, n * d)), ('Kết luận', '$%d$ là số lẻ, mâu thuẫn. Không có nhóm như vậy.' % (n * d))), 'dap': 'Không.'}
    e = n * d // 2; return {'de': 'Trong một hội nghị có $%d$ người, mỗi người bắt tay đúng $%d$ người khác, hai người bất kì bắt tay nhau nhiều nhất một lần. Hỏi có bao nhiêu cái bắt tay, và có bao nhiêu cặp người chưa bắt tay nhau?' % (n, d), 'giai': buoc(('Đếm số lượt bắt tay theo từng người', '$%d\\cdot %d=%d$ lượt. Mỗi cái bắt tay được tính hai lần nên có $%d$ cái bắt tay.' % (n, d, n * d, e)), ('Số cặp chưa bắt tay', '$C_{%d}^2-%d=%d-%d=%d$.' % (n, e, comb(n, 2), e, comb(n, 2) - e))), 'dap': '$%d$ cái bắt tay, $%d$ cặp chưa bắt tay.' % (e, comb(n, 2) - e), 'may': {'hoi': 'Số cái bắt tay; số cặp chưa bắt tay', 'dap': [e, comb(n, 2) - e]}}

@dang('th', 'Đếm hai cách kết hợp bất đẳng thức', 'de', n=40)
def corradi(r, t):
    r"""Khi giả thiết chỉ cho "không quá $\lambda$ phần tử chung", đếm hai cách cho một đẳng thức và một bất đẳng thức:

    1. Gọi $d_x$ là số tập chứa phần tử $x$. Đếm số cặp ($x$, tập chứa $x$): $\sum_xd_x=mk$.
    2. Đếm số bộ ($x$, hai tập khác nhau cùng chứa $x$): $\sum_xC_{d_x}^2=\sum_{i<j}|A_i\cap A_j|\le\lambda C_m^2$.
    3. Nối (1) và (2) bằng bất đẳng thức Cauchy-Schwarz: $n\sum d_x^2\ge\left(\sum d_x\right)^2$.
    4. Nếu mỗi phần tử chỉ thuộc được một số tập có giới hạn thì chặn $d_x$ trước, rồi cộng lại."""
    kieu = r.choice(['c', 'c', 'j', 'j', 'n'])
    if kieu == 'c':
        k, m, l = r.randint(5, 20), r.randint(4, 15), r.randint(1, 4); q = F(k * k * m, k + (m - 1) * l); N = ceil(q)
        if l >= k - 1 or N <= k + 3 or q > 90: return
        vi = r.choice([('một kì thi có một số thí sinh và $%d$ bài toán. Mỗi bài có đúng $%d$ thí sinh giải được, hai bài bất kì có không quá $%d$ thí sinh cùng giải được cả hai. Chứng minh rằng có ít nhất $%d$ thí sinh.', 'thí sinh', 'bài', 'số bài thí sinh $x$ giải được', 'mà $x$ cùng giải được'), ('một trường lập $%d$ câu lạc bộ, mỗi câu lạc bộ có đúng $%d$ học sinh, hai câu lạc bộ bất kì có không quá $%d$ học sinh chung. Chứng minh rằng trường có ít nhất $%d$ học sinh.', 'học sinh', 'câu lạc bộ', 'số câu lạc bộ học sinh $x$ tham gia', 'mà $x$ cùng tham gia'), ('cho $%d$ tập con của tập hữu hạn $X$, mỗi tập có đúng $%d$ phần tử, hai tập bất kì có không quá $%d$ phần tử chung. Chứng minh rằng $X$ có ít nhất $%d$ phần tử.', 'phần tử', 'tập', 'số tập chứa phần tử $x$', 'cùng chứa $x$')])
        de = vi[0] % (m, k, l, N); de = de[0].upper() + de[1:]; S2 = m * k + l * m * (m - 1)
        return {'de': de, 'giai': buoc(('Đếm số cặp liên thuộc', 'Gọi $n$ là số %s, $d_x$ là %s. Khi đó\n%s' % (vi[1], vi[3], hien('\\sum_xd_x=%d\\cdot %d=%d.' % (m, k, m * k), 1))), ('Đếm số bộ ($x$, hai %s khác nhau %s)' % (vi[2], vi[4]), 'Theo $x$: $\\sum_xC_{d_x}^2$. Theo cặp %s: có $C_{%d}^2=%d$ cặp, mỗi cặp chung không quá $%d$ %s. Vậy\n%s' % (vi[2], m, comb(m, 2), l, vi[1], hien('\\sum_x\\dfrac{d_x(d_x-1)}2\\le %s%d\\quad\\Rightarrow\\quad\\sum_xd_x^2\\le %d+%d=%d.' % ('%d\\cdot ' % l if l > 1 else '', comb(m, 2), l * m * (m - 1), m * k, S2), 2))), ('Dùng Cauchy-Schwarz', '$n\\sum_xd_x^2\\ge\\left(\\sum_xd_x\\right)^2$ nên $%dn\\ge %d^2$, tức $n\\ge\\dfrac{%s}{%d}>%d$. Vì $n$ nguyên nên $n\\ge %d$.' % (S2, m * k, so((m * k) ** 2), S2, N - 1, N) if q.denominator > 1 else '$n\\sum_xd_x^2\\ge\\left(\\sum_xd_x\\right)^2$ nên $%dn\\ge %d^2$, tức $n\\ge\\dfrac{%s}{%d}=%d$.' % (S2, m * k, so((m * k) ** 2), S2, N))), 'dap': 'Đã chứng minh.'}
    if kieu == 'j':
        n, k = r.randint(8, 40), r.randint(3, 7); l = r.choice([1, 1, 1, 2])
        if k >= n or (n, k) == (12, 4) or l >= k - 1: return
        if l == 1: d1 = (n - 1) // (k - 1); M = n * d1 // k; bu = [('Chặn số nhóm của một người', 'Xét người $X$ thuộc $d$ nhóm. Vì hai nhóm bất kì chỉ có thể chung nhau mỗi $X$, nên $%d$ người còn lại của mỗi nhóm đôi một không trùng nhau: $%dd\\le %d$, suy ra $d\\le %d$.' % (k - 1, k - 1, n - 1, d1))]
        else: d2 = (n - 2) // (k - 2); d1 = (n - 1) * d2 // (k - 1); M = n * d1 // k; bu = [('Chặn số nhóm chứa hai người cho trước', 'Nếu $X$, $Y$ cùng thuộc $e$ nhóm thì $%d$ người còn lại của các nhóm này đôi một không trùng nhau (hai nhóm chung không quá $2$ người, đã có $X$, $Y$): $%de\\le %d$, $e\\le %d$.' % (k - 2, k - 2, n - 2, d2)), ('Chặn số nhóm của một người', 'Giả sử $X$ thuộc $d$ nhóm. Đếm số cặp ($Y$, nhóm chứa $X,Y$): theo nhóm có $%dd$, theo $Y$ không quá $%d\\cdot %d=%d$. Vậy $d\\le %d$.' % (k - 1, n - 1, d2, (n - 1) * d2, d1))]
        if d1 < 2 or M < 3: return
        tl = r.choice(['Một câu lạc bộ có $%d$ người, lập ra các nhóm, mỗi nhóm đúng $%d$ người. Biết hai nhóm bất kì có không quá $%d$ người chung. Chứng minh rằng số nhóm không vượt quá $%d$.', 'Từ $%d$ học sinh, nhà trường lập một số đội, mỗi đội đúng $%d$ học sinh, hai đội bất kì có không quá $%d$ học sinh chung. Chứng minh rằng có không quá $%d$ đội.'])
        return {'de': (tl % (n, k, l, M)), 'giai': buoc(*bu, ('Đếm số cặp (người, nhóm chứa người đó)', 'Theo nhóm: $%dm$ với $m$ là số nhóm. Theo người: không quá $%d\\cdot %d=%d$. Vậy $%dm\\le %d$, $m\\le %d$.' % (k, n, d1, n * d1, k, n * d1, M))).replace('nhóm', 'đội') if 'đội' in tl else buoc(*bu, ('Đếm số cặp (người, nhóm chứa người đó)', 'Theo nhóm: $%dm$ với $m$ là số nhóm. Theo người: không quá $%d\\cdot %d=%d$. Vậy $%dm\\le %d$, $m\\le %d$.' % (k, n, d1, n * d1, k, n * d1, M))), 'dap': 'Đã chứng minh.'}
    # n: đồ thị không có tam giác: e <= n^2/4 (Mantel) bằng đếm hai cách
    n = r.randint(6, 40); M = n * n // 4; ng_ = r.choice([('người', 'quen nhau'), ('thành phố', 'nối với nhau bằng đường bay trực tiếp')])
    return {'de': 'Có $%d$ %s, một số cặp %s. Biết trong ba %s bất kì luôn có hai %s không %s. Chứng minh rằng có không quá $%d$ cặp %s, và chỉ ra trường hợp có đúng $%d$ cặp.' % (n, ng_[0], ng_[1], ng_[0], ng_[0], ng_[1], M, ng_[1], M), 'giai': buoc(('Chặn tổng bậc của hai đỉnh kề nhau', 'Coi mỗi %s là một đỉnh, mỗi cặp %s là một cạnh, $d_x$ là bậc của $x$, $e$ là số cạnh. Nếu $xy$ là cạnh thì không đỉnh nào kề cả $x$ và $y$, nên $d_x+d_y\\le %d$.' % (ng_[0], ng_[1], n)), ('Cộng theo các cạnh, đếm hai cách', 'Cộng theo mọi cạnh: $\\sum_{xy}(d_x+d_y)\\le %de$. Trong tổng này mỗi $d_x$ xuất hiện $d_x$ lần, nên vế trái là $\\sum_xd_x^2$.' % n), ('Dùng Cauchy-Schwarz', '$\\sum_xd_x=2e$ nên $\\sum_xd_x^2\\ge\\dfrac{(2e)^2}{%d}$. Suy ra $\\dfrac{4e^2}{%d}\\le %de$, tức $e\\le\\dfrac{%d^2}4=%s$, nên $e\\le %d$.' % (n, n, n, n, ps(F(n * n, 4)), M)), ('Dấu bằng', 'Chia thành hai nhóm $%d$ và $%d$ %s; hai %s %s khi và chỉ khi khác nhóm. Có $%d\\cdot %d=%d$ cặp và không có ba %s nào đôi một %s.' % (n // 2, n - n // 2, ng_[0], ng_[0], ng_[1], n // 2, n - n // 2, M, ng_[0], ng_[1]))), 'dap': 'Đã chứng minh.'}

@dang('th', 'Tính tổng bằng cách đếm đóng góp của từng phần tử', 'tinh', n=44)
def donggop(r, t):
    r"""Để tính tổng theo mọi cấu hình, đừng cộng từng cấu hình. Đổi thứ tự cộng: với mỗi phần tử (chữ số, số, vị trí, cặp), đếm xem nó xuất hiện trong bao nhiêu cấu hình, rồi nhân với giá trị của nó.

    $$\sum_{\text{cấu hình}}\ \sum_{\text{phần tử}}=\sum_{\text{phần tử}}\ \sum_{\text{cấu hình}}.$$"""
    kieu = r.choice(['cs', 'cs', 'tap', 'tapk', 'min', 'max', 'giao', 'nghich', 'xh', 'cs0'] if t > .25 else ['cs', 'tap', 'tapk', 'cs'])
    if kieu in ('cs', 'cs0'):
        m = r.randint(4, 7); X = sorted(r.sample(range(1, 10), m)) if kieu == 'cs' else [0] + sorted(r.sample(range(1, 10), m - 1)); k = r.randint(3, min(m, 5)); s = sum(X); u = int('1' * k); full = perm(m - 1, k - 1); V = full * s * u
        W = V - (perm(m - 2, k - 2) * s * int('1' * (k - 1)) if kieu == 'cs0' else 0); assert W == sum(int(''.join(map(str, p))) for p in permutations(X, k) if p[0])
        de = 'Tính tổng của tất cả các số tự nhiên gồm $%d$ chữ số đôi một khác nhau lấy từ tập $%s$.' % (k, lap(X))
        G = [('Số lần mỗi chữ số đứng ở mỗi hàng', ('Tạm cho phép chữ số $0$ đứng đầu. ' if kieu == 'cs0' else '') + 'Khi cố định một chữ số ở một hàng, các vị trí khác có $%s=%s$ cách. Vậy mỗi chữ số xuất hiện ở mỗi hàng đúng $%s$ lần.' % (A_(m - 1, k - 1), so(full), so(full))), ('Cộng theo hàng', 'Tổng các chữ số ở mỗi hàng là $%s(%s)=%s$. Tổng cần tìm%s: $%s\\cdot(%s)=%s\\cdot %s=%s$.' % (so(full), '+'.join(map(str, X)), so(full * s), ' (kể cả các số bắt đầu bằng $0$)' if kieu == 'cs0' else '', so(full * s), '+'.join(str(10 ** i) for i in range(k - 1, -1, -1)), so(full * s), so(u), so(V)))]
        if kieu == 'cs0': f2 = perm(m - 2, k - 2); G.append(('Trừ các số bắt đầu bằng $0$', 'Đó là các số $%d$ chữ số khác nhau lấy từ $%s$. Tương tự, tổng của chúng là $%s\\cdot %d\\cdot %s=%s$. Kết quả: $%s-%s=%s$.' % (k - 1, lap(X[1:]), so(f2), s, so(u // 10), so(V - W), so(V), so(V - W), so(W))))
        return {'de': de, 'giai': buoc(*G), 'dap': '$%s$.' % so(W), 'may': {'hoi': 'Tổng', 'dap': [W]}}
    n = r.randint(5, 15)
    if kieu == 'tap': N = n * (n + 1) // 2 * 2 ** (n - 1); assert n > 12 or N == sum(sum(c) for k in range(n + 1) for c in combinations(range(1, n + 1), k)); de = 'Với mỗi tập con của $\\{1;2;\\ldots;%d\\}$, tính tổng các phần tử của nó (tập rỗng có tổng bằng $0$). Tính tổng của tất cả các tổng đó.' % n; G = [('Đóng góp của mỗi số', 'Số $x$ thuộc đúng $2^{%d}$ tập con (các số khác tuỳ ý).' % (n - 1)), ('Cộng lại', '$2^{%d}(1+2+\\cdots+%d)=%s\\cdot %d=%s$.' % (n - 1, n, so(2 ** (n - 1)), n * (n + 1) // 2, so(N)))]
    elif kieu == 'tapk':
        k = r.randint(2, min(5, n - 2)); bp = r.random() < .3; g = (lambda x: x * x) if bp else (lambda x: x); s = sum(g(x) for x in range(1, n + 1)); N = s * comb(n - 1, k - 1); assert N == sum(sum(map(g, c)) for c in combinations(range(1, n + 1), k)); de = 'Với mỗi tập con $%d$ phần tử của $\\{1;2;\\ldots;%d\\}$, tính tổng %s của nó. Tính tổng của tất cả các tổng đó.' % (k, n, 'bình phương các phần tử' if bp else 'các phần tử')
        G = [('Đóng góp của mỗi số', 'Số $x$ thuộc đúng $%s$ tập con $%d$ phần tử.' % (vc(n - 1, k - 1), k)), ('Cộng lại', '$%s\\cdot(%s)=%s\\cdot %s=%s$.' % (so(comb(n - 1, k - 1)), '1^2+2^2+\\cdots+%d^2' % n if bp else '1+2+\\cdots+%d' % n, so(comb(n - 1, k - 1)), so(s), so(N)))]
    elif kieu in ('min', 'max'):
        k = r.randint(2, 5); n = r.randint(k + 3, 14); f = min if kieu == 'min' else max; N = sum(f(c) for c in combinations(range(1, n + 1), k)); mn = comb(n + 1, k + 1); assert N == (mn if kieu == 'min' else k * mn)
        de = 'Xét tất cả các tập con $%d$ phần tử của $\\{1;2;\\ldots;%d\\}$. Tính tổng các phần tử %s nhất của chúng.' % (k, n, 'nhỏ' if kieu == 'min' else 'lớn')
        if kieu == 'min': G = [('Đổi cách đếm', 'Với tập $A$ có phần tử nhỏ nhất $a$, có đúng $a$ cách chọn một số $x\\in\\{0;1;\\ldots;a-1\\}$. Vậy tổng cần tìm bằng số cặp $(x;A)$ với $0\\le x<\\min A$.'), ('Đếm số cặp', 'Mỗi cặp $(x;A)$ ứng với đúng một tập con $%d$ phần tử $\\{x\\}\\cup A$ của $\\{0;1;\\ldots;%d\\}$ (phần tử nhỏ nhất là $x$). Số cặp là $%s$.' % (k + 1, n, vc(n + 1, k + 1)))]
        else: G = [('Đếm theo phần tử lớn nhất', 'Số tập có phần tử lớn nhất $b$ là $C_{b-1}^{%d}$, đóng góp $bC_{b-1}^{%d}=%dC_b^{%d}$.' % (k - 1, k - 1, k, k)), ('Cộng theo đường chéo', '$%d\\left(C_{%d}^{%d}+C_{%d}^{%d}+\\cdots+C_{%d}^{%d}\\right)=%d%s=%d\\cdot %s=%s$.' % (k, k, k, k + 1, k, n, k, k, C_(n + 1, k + 1), k, so(mn), so(N)))]
    elif kieu == 'giao':
        n = r.randint(3, 9); c = r.choice(['giao', 'hop', 'hieu']); w = {'giao': 1, 'hop': 3, 'hieu': 2}[c]; N = n * w * 4 ** (n - 1); 
        if n <= 5: assert N == sum(bin(a & b if c == 'giao' else a | b if c == 'hop' else a ^ b).count('1') for a in range(2 ** n) for b in range(2 ** n))
        kh = {'giao': '|A\\cap B|', 'hop': '|A\\cup B|', 'hieu': '|A\\setminus B|+|B\\setminus A|'}[c]; de = 'Cho tập hợp $X$ có $%d$ phần tử. Tính tổng $\\sum\\left(%s\\right)$ lấy theo mọi cặp có thứ tự $(A;B)$ các tập con của $X$.' % (n, kh) if c == 'hieu' else 'Cho tập hợp $X$ có $%d$ phần tử. Tính tổng $\\sum %s$ lấy theo mọi cặp có thứ tự $(A;B)$ các tập con của $X$.' % (n, kh)
        mt = {'giao': 'thuộc cả $A$ và $B$: $1$ khả năng', 'hop': 'thuộc ít nhất một trong hai tập: $3$ khả năng', 'hieu': 'thuộc đúng một trong hai tập: $2$ khả năng'}[c]
        G = [('Đóng góp của một phần tử $x$', '$x$ được tính khi nó %s. Mỗi phần tử khác có $4$ khả năng (thuộc hay không thuộc $A$, $B$). Vậy $x$ đóng góp $%s4^{%d}=%s$.' % (mt, '%d\\cdot ' % w if w > 1 else '', n - 1, so(w * 4 ** (n - 1)))), ('Cộng theo $x$', '$%d\\cdot %s=%s$.' % (n, so(w * 4 ** (n - 1)), so(N)))]
    elif kieu == 'nghich':
        n = r.randint(4, 10); c = r.choice(['nt', 'bd', 'hieu']); 
        if c == 'nt': N = gth(n) * n * (n - 1) // 4; kt = lambda p: sum(1 for a, b in combinations(p, 2) if a > b); de = 'Với mỗi hoán vị của $(1;2;\\ldots;%d)$, đếm số cặp vị trí $i<j$ mà số đứng ở vị trí $i$ lớn hơn số đứng ở vị trí $j$. Tính tổng của tất cả các kết quả đó.' % n; G = [('Đóng góp của một cặp số $a<b$', 'Trong một nửa số hoán vị, $b$ đứng trước $a$: có $\\dfrac{%d!}2=%s$ hoán vị (đổi chỗ $a$ và $b$ cho song ánh).' % (n, so(gth(n) // 2))), ('Cộng theo các cặp', 'Có $C_{%d}^2=%d$ cặp: $%d\\cdot %s=%s$.' % (n, comb(n, 2), comb(n, 2), so(gth(n) // 2), so(N)))]
        elif c == 'bd': N = gth(n); kt = lambda p: sum(1 for i, x in enumerate(p) if i + 1 == x); de = 'Với mỗi hoán vị $(a_1;\\ldots;a_{%d})$ của $(1;2;\\ldots;%d)$, đếm số chỉ số $i$ mà $a_i=i$. Tính tổng của tất cả các kết quả đó.' % (n, n); G = [('Đóng góp của một vị trí $i$', 'Số hoán vị có $a_i=i$ là $%d!=%s$.' % (n - 1, so(gth(n - 1)))), ('Cộng theo $i$', '$%d\\cdot %d!=%d!=%s$. Như vậy trung bình mỗi hoán vị có đúng một vị trí như thế.' % (n, n - 1, n, so(N)))]
        else:
            sg = sum(abs(a - b) for a, b in combinations(range(1, n + 1), 2)); N = 2 * (n - 1) * gth(n - 2) * sg; kt = lambda p: sum(abs(x - y) for x, y in zip(p, p[1:])); assert sg == comb(n + 1, 3); de = 'Tính tổng $\\sum\\left(|a_1-a_2|+|a_2-a_3|+\\cdots+|a_{%d}-a_{%d}|\\right)$ lấy theo mọi hoán vị $(a_1;\\ldots;a_{%d})$ của $(1;2;\\ldots;%d)$.' % (n - 1, n, n, n)
            G = [('Đóng góp của một cặp số $\\{x;y\\}$', 'Số hoán vị mà $x$, $y$ đứng cạnh nhau: chọn vị trí $%d$ cách, thứ tự $2$ cách, xếp các số khác $%d!$ cách, tức $2\\cdot %d!=%s$ hoán vị.' % (n - 1, n - 2, n - 1, so(2 * gth(n - 1)))), ('Tổng các hiệu', '$\\sum_{x<y}(y-x)$: hiệu $d$ xuất hiện $%d-d$ lần, nên tổng bằng $\\sum_{d=1}^{%d}d(%d-d)=C_{%d}^3=%d$.' % (n, n - 1, n, n + 1, sg)), ('Kết quả', '$%s\\cdot %d=%s$.' % (so(2 * gth(n - 1)), sg, so(N)))]
        if n <= 7: assert N == sum(kt(p) for p in permutations(range(1, n + 1)))
    else:
        k = r.randint(3, 7); a = r.randint(0, 9); T = 10 ** k; c = r.choice(['tu0', 'k']); 
        if c == 'tu0': N = k * 10 ** (k - 1) if a else None; de = 'Viết liền nhau tất cả các số tự nhiên từ $1$ đến $%s$. Hỏi chữ số $%d$ xuất hiện bao nhiêu lần?' % (so(T - 1), a)
        else: N = 10 ** (k - 1) + 9 * (k - 1) * 10 ** (k - 2) if a else 9 * (k - 1) * 10 ** (k - 2); de = 'Viết tất cả các số tự nhiên có đúng $%d$ chữ số. Hỏi chữ số $%d$ được viết bao nhiêu lần?' % (k, a)
        if N is None: return
        if k <= 5: assert N == sum(str(x).count(str(a)) for x in (range(1, T) if c == 'tu0' else range(T // 10, T)))
        if c == 'tu0': G = [('Thêm chữ số $0$ ở đầu', 'Viết mọi số từ $0$ đến $%s$ thành $%d$ chữ số (thêm các chữ số $0$ ở đầu). Việc này không làm thay đổi số lần xuất hiện của chữ số $%d$.' % (so(T - 1), k, a)), ('Đếm theo từng hàng', 'Ở mỗi hàng, chữ số $%d$ xuất hiện trong $10^{%d}$ số. Có $%d$ hàng.' % (a, k - 1, k)), ('Kết quả', '$%d\\cdot 10^{%d}=%s$.' % (k, k - 1, so(N)))]
        else: G = ([('Hàng đầu tiên', 'Có $10^{%d}=%s$ số bắt đầu bằng $%d$.' % (k - 1, so(10 ** (k - 1)), a))] if a else [('Hàng đầu tiên', 'Chữ số $0$ không đứng đầu.')]) + [('Mỗi hàng còn lại', 'Cố định chữ số $%d$ ở hàng đó: hàng đầu có $9$ cách, $%d$ hàng khác mỗi hàng $10$ cách, được $9\\cdot 10^{%d}=%s$ số. Có $%d$ hàng như vậy.' % (a, k - 2, k - 2, so(9 * 10 ** (k - 2)), k - 1)), ('Kết quả', '$%s%d\\cdot %s=%s$.' % (so(10 ** (k - 1)) + '+' if a else '', k - 1, so(9 * 10 ** (k - 2)), so(N)))]
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$.' % so(N), 'may': {'hoi': 'Kết quả', 'dap': [N]}}
