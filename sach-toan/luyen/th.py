# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Tổ hợp, phần 1: đếm trực tiếp, chia kẹo, bù trừ, hoán vị có điều kiện."""
from khung import *
from itertools import permutations, combinations, product
from math import comb, perm, factorial as gth


@dang('th', 'Đếm số tự nhiên theo điều kiện của chữ số', n=48)
def chuso(r, t):
    r"""Đếm bằng quy tắc nhân, chọn trước vị trí có nhiều ràng buộc nhất (thường là chữ số hàng đơn vị), rồi đến chữ số đầu tiên (khác $0$), cuối cùng là các vị trí còn lại.

    - Nếu chữ số $0$ làm số cách chọn ở bước sau thay đổi thì tách trường hợp "chữ số cuối bằng $0$" và "chữ số cuối khác $0$".
    - Chữ số tăng dần hoặc giảm dần: mỗi tập chữ số cho đúng một số, nên đếm tập con.
    - "Có mặt chữ số $a$": lấy tổng số trừ đi các số không có $a$."""
    kieu = r.choice(['kn', 'kn', 'kn', 'td', 'cm', 'b3', 'ke', 'tong'] if t > .25 else ['kn', 'kn', 'td', 'cm'])
    if kieu == 'kn':
        m = r.randint(5, 8); X = sorted(r.sample(range(10), m)); k = r.randint(3, min(5, m - 1)); dk = r.choice(['', 'chẵn', 'lẻ', '5'])
        if dk == '5' and not (0 in X and 5 in X): return
        L = X if not dk else [x for x in X if (x % 2 == 0 if dk == 'chẵn' else x % 2 if dk == 'lẻ' else x % 5 == 0)]
        if not L or len(L) == m and dk: return
        dem = sum(1 for p in permutations(X, k) if p[0] and p[-1] in L) if perm(m, k) < 7000 else None
        ten = {'': '', 'chẵn': 'chẵn ', 'lẻ': 'lẻ ', '5': ''}[dk]; de = 'Cho tập hợp $X=%s$. Có bao nhiêu số tự nhiên %sgồm $%d$ chữ số đôi một khác nhau lấy từ $X$%s?' % (lap(X), ten, k, ' và chia hết cho $5$' if dk == '5' else '')
        if 0 not in X:
            N = len(L) * perm(m - 1, k - 1); G = [('Chữ số hàng đơn vị', 'Phải thuộc $%s$, có $%d$ cách chọn.' % (lap(L), len(L))) if dk else ('Chữ số đầu', 'Tập $X$ không chứa $0$ nên có $%d$ cách chọn.' % m), ('Các chữ số còn lại', 'Chọn có thứ tự $%d$ chữ số từ $%d$ chữ số còn lại: $%s=%s$ cách.' % (k - 1, m - 1, A_(m - 1, k - 1), so(perm(m - 1, k - 1)))), ('Kết quả', '$%d\\cdot %s=%s$.' % (len(L), so(perm(m - 1, k - 1)), so(N)))]
        elif not dk:
            N = (m - 1) * perm(m - 1, k - 1); G = [('Chữ số đầu', 'Khác $0$ nên có $%d$ cách chọn.' % (m - 1)), ('Các chữ số còn lại', 'Chọn có thứ tự $%d$ chữ số từ $%d$ chữ số còn lại (kể cả $0$): $%s=%s$ cách.' % (k - 1, m - 1, A_(m - 1, k - 1), so(perm(m - 1, k - 1)))), ('Kết quả', '$%d\\cdot %s=%s$.' % (m - 1, so(perm(m - 1, k - 1)), so(N)))]
        else:
            e = [x for x in L if x]; N1 = perm(m - 1, k - 1) if 0 in L else 0; N2 = len(e) * (m - 2) * perm(m - 2, k - 2); N = N1 + N2; G = []
            if N1: G.append(('Chữ số hàng đơn vị là $0$', 'Các chữ số còn lại chọn tuỳ ý từ $%d$ chữ số khác $0$: $%s=%s$ số.' % (m - 1, A_(m - 1, k - 1), so(N1))))
            G.append(('Chữ số hàng đơn vị khác $0$' if N1 else 'Chữ số hàng đơn vị', 'Thuộc $%s$: $%d$ cách. Chữ số đầu khác $0$ và khác chữ số cuối: $%d$ cách. $%d$ chữ số còn lại: $%s=%s$ cách. Có $%d\\cdot %d\\cdot %s=%s$ số.' % (lap(e), len(e), m - 2, k - 2, A_(m - 2, k - 2), so(perm(m - 2, k - 2)), len(e), m - 2, so(perm(m - 2, k - 2)), so(N2))))
            if N1: G.append(('Kết quả', '$%s+%s=%s$.' % (so(N1), so(N2), so(N))))
        assert dem is None or dem == N, (de, dem, N)
    elif kieu == 'td':
        k = r.randint(3, 7); tang = r.random() < .5; a = r.randint(0, 9) if t > .5 else None; n = 9 if tang else 10
        if a == 0 and tang: return
        N = comb(n, k) if a is None else comb(n - 1, k - 1); S = range(1, 10) if tang else range(10); assert N == sum(1 for c in combinations(S, k) if a is None or a in c)
        de = 'Có bao nhiêu số tự nhiên gồm $%d$ chữ số, trong đó các chữ số %s dần từ trái sang phải%s?' % (k, 'tăng' if tang else 'giảm', '' if a is None else ' và có mặt chữ số $%d$' % a)
        G = [('Quy về đếm tập con', ('Chữ số đầu khác $0$ và nhỏ nhất nên các chữ số đều thuộc $\\{1;2;\\ldots;9\\}$.' if tang else 'Các chữ số thuộc $\\{0;1;\\ldots;9\\}$; chữ số đầu lớn nhất nên tự động khác $0$.') + ' Mỗi tập gồm $%d$ chữ số xếp %s dần cho đúng một số, và ngược lại.' % (k, 'tăng' if tang else 'giảm')), ('Đếm', 'Số tập con $%d$ phần tử của tập $%d$ phần tử là $%s=%s$.' % (k, n, C_(n, k), so(N)) if a is None else 'Tập phải chứa $%d$, còn lại chọn $%d$ trong $%d$ chữ số: $%s=%s$.' % (a, k - 1, n - 1, C_(n - 1, k - 1), so(N)))]
    elif kieu == 'cm':
        k = r.randint(3, 6); a = r.randint(0, 9); T = 9 * 10 ** (k - 1); K = 9 ** k if a == 0 else 8 * 9 ** (k - 1); N = T - K
        if k <= 4: assert N == sum(1 for x in range(10 ** (k - 1), 10 ** k) if str(a) in str(x))
        de = 'Có bao nhiêu số tự nhiên có $%d$ chữ số mà trong đó chữ số $%d$ xuất hiện ít nhất một lần?' % (k, a)
        G = [('Tổng số', 'Có $9\\cdot 10^{%d}=%s$ số có $%d$ chữ số.' % (k - 1, so(T), k)), ('Số không chứa chữ số $%d$' % a, 'Mỗi vị trí có $9$ cách chọn (chữ số đầu cũng chỉ cần khác $0$): $9^{%d}=%s$ số.' % (k, so(K)) if a == 0 else 'Chữ số đầu khác $0$ và $%d$: $8$ cách. Mỗi vị trí sau: $9$ cách. Có $8\\cdot 9^{%d}=%s$ số.' % (a, k - 1, so(K))), ('Kết quả', '$%s-%s=%s$.' % (so(T), so(K), so(N)))]
    elif kieu == 'b3':
        m = r.randint(5, 7); X = sorted(r.sample(range(10), m)); B = [c for c in combinations(X, 3) if sum(c) % 3 == 0]; c0 = [c for c in B if 0 in c]; c1 = [c for c in B if 0 not in c]; N = 4 * len(c0) + 6 * len(c1)
        if not c0 or not c1 or len(B) > 14: return
        assert N == sum(1 for p in permutations(X, 3) if p[0] and sum(p) % 3 == 0); lk = lambda B: ', '.join('$\\{%s\\}$' % ';'.join(map(str, c)) for c in B)
        de = 'Cho tập hợp $X=%s$. Có bao nhiêu số tự nhiên có $3$ chữ số đôi một khác nhau lấy từ $X$ và chia hết cho $3$?' % lap(X)
        G = [('Các bộ ba chữ số có tổng chia hết cho $3$', 'Không chứa $0$: %s, có $%d$ bộ.\n\nChứa $0$: %s, có $%d$ bộ.' % (lk(c1), len(c1), lk(c0), len(c0))), ('Đếm số lập được từ mỗi bộ', 'Bộ không chứa $0$ cho $3!=6$ số. Bộ chứa $0$ cho $2\\cdot 2\\cdot 1=4$ số (chữ số đầu khác $0$).'), ('Kết quả', '$6\\cdot %d+4\\cdot %d=%d$.' % (len(c1), len(c0), N))]
    elif kieu == 'ke':
        k = r.randint(3, 6); e = r.choice(['', 'chẵn', 'lẻ']); N = 9 ** k
        # đếm số chẵn/lẻ có hai chữ số kề nhau khác nhau bằng truy hồi theo số có chữ số cuối bằng 0
        T = [0] + [1] * 9
        for _ in range(k - 1): T = [sum(T) - T[d] for d in range(10)]
        assert sum(T) == N
        if e and k > 5: return
        z = T[0]; o = (N - z) // 9; assert all(x == o for x in T[1:]); 
        de = 'Có bao nhiêu số tự nhiên %scó $%d$ chữ số mà hai chữ số kề nhau luôn khác nhau?' % (e + ' ' if e else '', k)
        if not e: G = [('Chọn từ trái sang phải', 'Chữ số đầu khác $0$: $9$ cách. Mỗi chữ số sau khác chữ số ngay trước nó: $9$ cách.'), ('Kết quả', '$9^{%d}=%s$.' % (k, so(N)))]
        else:
            zz = [0]; 
            for i in range(2, k + 1): zz.append(9 ** (i - 1) - zz[-1])
            assert zz[-1] == z; N2 = z + 4 * o if e == 'chẵn' else 5 * o
            G = [('Tổng số', 'Chọn từ trái sang phải, mỗi vị trí có $9$ cách: có $9^{i}$ số gồm $i$ chữ số thoả mãn.'), ('Số có tận cùng là $0$', 'Gọi $z_i$ là số các số gồm $i$ chữ số thoả mãn và tận cùng là $0$. Bỏ chữ số $0$ cuối ta được số gồm $i-1$ chữ số không tận cùng là $0$, nên $z_i=9^{i-1}-z_{i-1}$, $z_1=0$. Tính được %s.' % ke(['z_{%d}=%s' % (i + 1, so(v)) for i, v in enumerate(zz) if i])), ('Chia đều cho chín chữ số khác $0$', 'Vai trò các chữ số $1,2,\\ldots,9$ như nhau nên mỗi chữ số tận cùng khác $0$ ứng với $\\dfrac{%s-%s}9=%s$ số.' % (so(N), so(z), so(o))), ('Kết quả', '$%s+4\\cdot %s=%s$.' % (so(z), so(o), so(N2)) if e == 'chẵn' else '$5\\cdot %s=%s$.' % (so(o), so(N2)))]; N = N2
            if k <= 4: assert N == sum(1 for x in range(10 ** (k - 1), 10 ** k) if x % 2 == (0 if e == 'chẵn' else 1) and all(p != q for p, q in zip(str(x), str(x)[1:])))
    else:
        k = r.randint(3, 7); m, ten = r.choice([(2, 'là số chẵn'), (2, 'là số lẻ'), (5, 'chia hết cho $5$'), (5, 'chia cho $5$ dư $%d$' % r.randint(1, 4))]); N = 9 * 10 ** (k - 1) // m
        de = 'Có bao nhiêu số tự nhiên có $%d$ chữ số mà tổng các chữ số %s?' % (k, ten); d = 10 // m
        s0 = 1 if 'lẻ' in ten else int(ten.split('$')[3]) if 'dư' in ten else 0
        if k <= 4: assert N == sum(1 for x in range(10 ** (k - 1), 10 ** k) if sum(map(int, str(x))) % m == s0)
        G = [('Chọn tự do $%d$ chữ số đầu' % (k - 1), 'Có $9\\cdot 10^{%d}=%s$ cách.' % (k - 2, so(9 * 10 ** (k - 2)))), ('Chữ số cuối', 'Khi $%d$ chữ số đầu đã cố định, chữ số cuối phải có số dư xác định khi chia cho $%d$. Trong $10$ chữ số có đúng $%d$ chữ số như vậy.' % (k - 1, m, d)), ('Kết quả', '$%s\\cdot %d=%s$.' % (so(9 * 10 ** (k - 2)), d, so(N)))]
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ số.' % so(N), 'may': {'hoi': 'Số các số cần đếm', 'dap': [N]}}

@dang('th', 'Chọn người và xếp chỗ', n=48)
def chonxep(r, t):
    r"""Quyết định trước: có kể thứ tự không (chỉnh hợp, hoán vị) hay không (tổ hợp).

    - "Ít nhất", "không cùng có mặt": so sánh cách chia trường hợp với cách lấy phần bù, chọn cách ngắn hơn.
    - "Đứng liền nhau": coi nhóm đó là một khối, xếp khối rồi hoán vị bên trong.
    - "Không có hai người nào kề nhau": xếp nhóm còn lại trước, rồi đặt vào các khoảng trống.
    - Bàn tròn $n$ chỗ, hai cách xếp như nhau nếu xoay được sang nhau: $(n-1)!$ cách.
    - Chia thành các nhóm có số người bằng nhau và không phân biệt nhóm: phải chia cho giai thừa của số nhóm."""
    kieu = r.choice(['doi', 'doi', 'doi2', 'khoi', 'ktrong', 'tron', 'nhom', 'haing']); a, b = r.randint(4, 9), r.randint(3, 7); may = 'Số cách'
    if kieu == 'doi':
        k = r.randint(3, 6); i = r.randint(1, 2); n = a + b; TH = [(j, k - j) for j in range(0, k + 1) if j <= b and k - j <= a]
        it = [x for x in TH if x[0] >= i]; bu = [x for x in TH if x[0] < i]; f = lambda x: comb(b, x[0]) * comb(a, x[1]); N = sum(map(f, it)); assert N == comb(n, k) - sum(map(f, bu))
        if not bu or len(it) < 2: return
        de = 'Một đội tuyển có $%d$ nam và $%d$ nữ. Có bao nhiêu cách chọn $%d$ người đi thi sao cho có ít nhất $%d$ nữ?' % (a, b, k, i)
        vt = lambda x: '$%s\\cdot %s=%s$' % (C_(b, x[0]), C_(a, x[1]), so(f(x)))
        if len(bu) <= len(it): G = [('Tổng số cách', 'Chọn $%d$ người từ $%d$ người: $%s=%s$.' % (k, n, C_(n, k), so(comb(n, k)))), ('Trường hợp không thoả mãn', '\n'.join('- Có đúng $%d$ nữ: %s.' % (x[0], vt(x)) for x in bu)), ('Kết quả', '$%s-%s=%s$.' % (so(comb(n, k)), '-'.join(so(f(x)) for x in bu), so(N)))]
        else: G = [('Chia theo số nữ', '\n'.join('- $%d$ nữ, $%d$ nam: %s.' % (x[0], x[1], vt(x)) for x in it)), ('Kết quả', '$%s=%s$.' % ('+'.join(so(f(x)) for x in it), so(N)))]
    elif kieu == 'doi2':
        n = a + b; k = r.randint(3, 5); c = r.choice(['tp', 'gioi']); 
        if c == 'tp': N = n * (n - 1) * comb(n - 2, k - 2); assert N == comb(n, k) * k * (k - 1); de = 'Một lớp chuyên có $%d$ học sinh. Có bao nhiêu cách chọn một nhóm $%d$ người, trong đó có một nhóm trưởng và một nhóm phó?' % (n, k); G = [('Chọn hai vị trí có vai trò', 'Nhóm trưởng: $%d$ cách, nhóm phó: $%d$ cách.' % (n, n - 1)), ('Chọn thành viên', '$%d$ người còn lại không phân biệt vai trò: $%s=%s$ cách.' % (k - 2, C_(n - 2, k - 2), so(comb(n - 2, k - 2)))), ('Kết quả', '$%d\\cdot %d\\cdot %s=%s$.' % (n, n - 1, so(comb(n - 2, k - 2)), so(N)))]
        else:
            N = a * b * comb(n - 2, k - 2); assert N == sum(comb(a, i) * comb(b, k - i) * i * (k - i) for i in range(1, k)); de = 'Từ $%d$ nam và $%d$ nữ, cần lập một nhóm $%d$ người gồm một nhóm trưởng là nam, một nhóm phó là nữ và các thành viên. Có bao nhiêu cách?' % (a, b, k); G = [('Nhóm trưởng và nhóm phó', '$%d\\cdot %d=%d$ cách.' % (a, b, a * b)), ('Các thành viên', 'Chọn $%d$ người trong $%d$ người còn lại: $%s=%s$ cách.' % (k - 2, n - 2, C_(n - 2, k - 2), so(comb(n - 2, k - 2)))), ('Kết quả', '$%d\\cdot %s=%s$.' % (a * b, so(comb(n - 2, k - 2)), so(N)))]
    elif kieu in ('khoi', 'ktrong'):
        a, b = r.randint(3, 6), r.randint(2, 4)
        if kieu == 'ktrong' and b > a + 1: return
        def mau(f): return sum(1 for s in combinations(range(a + b), b) if f(s)) * gth(a) * gth(b)
        if kieu == 'khoi':
            N = gth(a + 1) * gth(b); assert N == mau(lambda s: s[-1] - s[0] == b - 1); de = 'Xếp $%d$ học sinh nam và $%d$ học sinh nữ thành một hàng ngang. Có bao nhiêu cách xếp sao cho các bạn nữ đứng liền nhau?' % (a, b)
            G = [('Gộp thành khối', 'Coi $%d$ bạn nữ là một khối. Xếp khối này cùng $%d$ bạn nam: $%d!=%s$ cách.' % (b, a, a + 1, so(gth(a + 1)))), ('Xếp trong khối', '$%d!=%d$ cách.' % (b, gth(b))), ('Kết quả', '$%s\\cdot %d=%s$.' % (so(gth(a + 1)), gth(b), so(N)))]
        else:
            N = gth(a) * perm(a + 1, b); assert N == mau(lambda s: all(y - x > 1 for x, y in zip(s, s[1:]))); de = 'Xếp $%d$ học sinh nam và $%d$ học sinh nữ thành một hàng ngang. Có bao nhiêu cách xếp sao cho không có hai bạn nữ nào đứng cạnh nhau?' % (a, b)
            G = [('Xếp các bạn nam', '$%d!=%s$ cách. Khi đó có $%d$ khoảng trống (kể cả hai đầu).' % (a, so(gth(a)), a + 1)), ('Đặt các bạn nữ vào khoảng trống', 'Mỗi khoảng trống nhiều nhất một bạn: $%s=%s$ cách.' % (A_(a + 1, b), so(perm(a + 1, b)))), ('Kết quả', '$%s\\cdot %s=%s$.' % (so(gth(a)), so(perm(a + 1, b)), so(N)))]
    elif kieu == 'tron':
        n = r.randint(5, 9); c = r.choice(['ke', 'kke', 'nn'])
        def dem(f): return sum(1 for p in permutations(range(1, n)) if f((0,) + p)) if n <= 8 else None
        kn = lambda p: (p.index(1) - p.index(0)) % n in (1, n - 1)
        if c == 'ke': N = 2 * gth(n - 2); d = dem(kn); de = 'Xếp $%d$ người, trong đó có An và Bình, ngồi quanh một bàn tròn. Có bao nhiêu cách xếp để An và Bình ngồi cạnh nhau? (Hai cách xếp xoay được sang nhau coi là một.)' % n; G = [('Gộp thành khối', 'Coi An và Bình là một khối, còn lại $%d$ đối tượng quanh bàn tròn: $%d!=%s$ cách.' % (n - 1, n - 2, so(gth(n - 2)))), ('Xếp trong khối', '$2$ cách.'), ('Kết quả', '$2\\cdot %s=%s$.' % (so(gth(n - 2)), so(N)))]
        elif c == 'kke': N = gth(n - 1) - 2 * gth(n - 2); d = dem(lambda p: not kn(p)); de = 'Xếp $%d$ người, trong đó có An và Bình, ngồi quanh một bàn tròn. Có bao nhiêu cách xếp để An và Bình không ngồi cạnh nhau? (Hai cách xếp xoay được sang nhau coi là một.)' % n; G = [('Tổng số cách', '$%d!=%s$.' % (n - 1, so(gth(n - 1)))), ('An và Bình cạnh nhau', 'Gộp thành khối: $2\\cdot %d!=%s$ cách.' % (n - 2, so(2 * gth(n - 2)))), ('Kết quả', '$%s-%s=%s$.' % (so(gth(n - 1)), so(2 * gth(n - 2)), so(N)))]
        else:
            m = r.randint(3, 6); N = gth(m - 1) * gth(m); d = sum(1 for p in permutations(range(1, 2 * m)) if all(((0,) + p)[i] % 2 == i % 2 for i in range(2 * m))) if m <= 4 else None
            de = 'Có $%d$ nam và $%d$ nữ ngồi quanh một bàn tròn $%d$ chỗ. Có bao nhiêu cách xếp để nam và nữ ngồi xen kẽ? (Hai cách xếp xoay được sang nhau coi là một.)' % (m, m, 2 * m); G = [('Xếp nam quanh bàn', 'Các bạn nam ngồi cách chỗ quanh bàn tròn: $%d!=%s$ cách.' % (m - 1, so(gth(m - 1)))), ('Xếp nữ vào các chỗ xen giữa', 'Lúc này $%d$ chỗ trống đã phân biệt: $%d!=%s$ cách.' % (m, m, so(gth(m)))), ('Kết quả', '$%s\\cdot %s=%s$.' % (so(gth(m - 1)), so(gth(m)), so(N)))]
        assert d is None or d == N, (de, d, N)
    elif kieu == 'nhom':
        s, g = r.choice([(2, 3), (2, 4), (3, 3), (4, 3), (3, 4), (4, 2), (5, 2), (5, 3), (2, 5), (6, 2)]); n = s * g; pb = r.random() < .5; T = gth(n) // gth(s) ** g; N = T if pb else T // gth(g)
        def ch(m): return 1 if m == 0 else comb(m - 1, s - 1) * ch(m - s)
        assert T // gth(g) == ch(n); de = 'Có bao nhiêu cách chia $%d$ học sinh thành $%d$ nhóm, mỗi nhóm $%d$ người%s?' % (n, g, s, ', để làm $%d$ đề tài khác nhau' % g if pb else ' (không phân biệt thứ tự các nhóm)')
        G = [('Chọn lần lượt từng nhóm', '$%s=%s$ cách.' % ('\\cdot '.join(C_(n - i * s, s) for i in range(g)), so(T))), ('Phân biệt hay không', 'Các nhóm làm những đề tài khác nhau nên thứ tự nhóm có ý nghĩa, không phải chia thêm.' if pb else 'Mỗi cách chia bị đếm $%d!=%d$ lần do hoán vị các nhóm, nên số cách là $%s:%d=%s$.' % (g, gth(g), so(T), gth(g), so(N)))]
    else:
        n, k = r.randint(8, 14), r.randint(3, 6); c = r.choice(['kc', 'ct', 'it']); A2, A1, A0 = comb(n - 2, k - 2), 2 * comb(n - 2, k - 1), comb(n - 2, k); assert A2 + A1 + A0 == comb(n, k)
        if c == 'kc': N = A1 + A0; de = 'Từ $%d$ học sinh, trong đó có An và Bình, chọn $%d$ người sao cho An và Bình không cùng được chọn. Có bao nhiêu cách?' % (n, k); G = [('Tổng số cách', '$%s=%s$.' % (C_(n, k), so(comb(n, k)))), ('An và Bình cùng được chọn', 'Chọn thêm $%d$ người từ $%d$ người còn lại: $%s=%s$ cách.' % (k - 2, n - 2, C_(n - 2, k - 2), so(A2))), ('Kết quả', '$%s-%s=%s$.' % (so(comb(n, k)), so(A2), so(N)))]
        elif c == 'ct': N = A2 + A0; de = 'Từ $%d$ học sinh, trong đó có An và Bình, chọn $%d$ người sao cho An và Bình hoặc cùng được chọn, hoặc cùng không được chọn. Có bao nhiêu cách?' % (n, k); G = [('Cùng được chọn', 'Chọn thêm $%d$ người: $%s=%s$ cách.' % (k - 2, C_(n - 2, k - 2), so(A2))), ('Cùng không được chọn', 'Chọn $%d$ người từ $%d$ người khác: $%s=%s$ cách.' % (k, n - 2, C_(n - 2, k), so(A0))), ('Kết quả', '$%s+%s=%s$.' % (so(A2), so(A0), so(N)))]
        else: N = A2 + A1; de = 'Từ $%d$ học sinh, trong đó có An và Bình, chọn $%d$ người sao cho có ít nhất một trong hai bạn An, Bình. Có bao nhiêu cách?' % (n, k); G = [('Tổng số cách', '$%s=%s$.' % (C_(n, k), so(comb(n, k)))), ('Không có cả hai bạn', '$%s=%s$ cách.' % (C_(n - 2, k), so(A0))), ('Kết quả', '$%s-%s=%s$.' % (so(comb(n, k)), so(A0), so(N)))]
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ cách.' % so(N), 'may': {'hoi': may, 'dap': [N]}}

@dang('th', 'Bài toán chia kẹo có điều kiện', 'dt+', n=48)
def keo(r, t):
    r"""Số nghiệm nguyên không âm của $x_1+x_2+\cdots+x_k=n$ là $C_{n+k-1}^{k-1}$ (xếp $n$ viên kẹo và $k-1$ vách ngăn).

    - Điều kiện $x_i\ge a_i$: đặt $y_i=x_i-a_i\ge 0$, tổng giảm đi $\sum a_i$.
    - Bất phương trình $x_1+\cdots+x_k\le n$: thêm ẩn $x_{k+1}\ge 0$ để thành phương trình.
    - Điều kiện $x_i\le b$: đếm phần bù $x_i\ge b+1$; nếu nhiều ẩn bị chặn trên thì dùng bù trừ."""
    k = r.randint(3, 5); kieu = r.choice(['duoi', 'duoi', 'bpt', 'tren1', 'tren', 'tren'] if t > .3 else ['duoi', 'duong', 'bpt', 'duoi']); n = r.randint(8, 24); X = ['x_%d' % (i + 1) for i in range(k)]; tong = '+'.join(X)
    def dp(n, B):   # số nghiệm với lo<=x<=hi
        f = [1] + [0] * n
        for lo, hi in B: f = [sum(f[s - x] for x in range(lo, min(hi, s) + 1)) for s in range(n + 1)]
        return f[n]
    H = lambda n, k: comb(n + k - 1, k - 1) if n >= 0 else 0; vh = lambda n, k: '%s=%s' % (C_(n + k - 1, k - 1), so(H(n, k)))
    if kieu in ('duoi', 'duong'):
        a = [r.randint(0, 4) for _ in range(k)] if kieu == 'duoi' else [1] * k; m = n - sum(a)
        if m < 2 or not any(a): return
        N = H(m, k); assert N == dp(n, [(x, n) for x in a]); dk = 'x_1,\\ldots,x_%d\\ge 1' % k if kieu == 'duong' else ',\\ '.join('%s\\ge %d' % z for z in zip(X, a))
        if kieu == 'duong' and r.random() < .5: de = 'Có bao nhiêu cách chia $%d$ chiếc kẹo giống nhau cho $%d$ em nhỏ sao cho em nào cũng có kẹo?' % (n, k)
        else: de = 'Phương trình $%s=%d$ có bao nhiêu nghiệm nguyên thoả mãn $%s$?' % (tong, n, dk)
        G = [('Khử chặn dưới', ('Gọi $x_i\\ge 1$ là số kẹo của em thứ $i$, $%s=%d$. ' % (tong, n) if 'kẹo' in de else '') + 'Đặt %s thì $y_i\\ge 0$ và\n%s' % ('$y_i=x_i-1$' if kieu == 'duong' else ke(['y_%d=%s' % (i + 1, X[i] + (cong(-a[i]) if a[i] else '')) for i in range(k)]), hien('%s=%d.' % ('+'.join('y_%d' % (i + 1) for i in range(k)), m), 1))), ('Đếm nghiệm của (1)', 'Xếp $%d$ viên kẹo và $%d$ vách ngăn: $%s$.' % (m, k - 1, vh(m, k)))]
    elif kieu == 'bpt':
        a = r.choice([0, 0, 1]); m = n - a * k
        if m < 2: return
        N = H(m, k + 1); assert N == sum(dp(s, [(a, n)] * k) for s in range(n + 1)); de = 'Bất phương trình $%s\\le %d$ có bao nhiêu nghiệm nguyên %s?' % (tong, n, 'dương' if a else 'không âm')
        G = [('Thêm ẩn phụ', 'Đặt $x_{%d}=%d-(%s)\\ge 0$. Mỗi nghiệm của bất phương trình ứng với đúng một nghiệm của $%s+x_{%d}=%d$.' % (k + 1, n, tong, tong, k + 1, n) + (' Đặt $y_i=x_i-1$ với $i\\le %d$, tổng còn $%d$.' % (k, m) if a else '')), ('Đếm', 'Phương trình có $%d$ ẩn không âm, tổng $%d$: $%s$.' % (k + 1, m, vh(m, k + 1)))]
    elif kieu == 'tren1':
        b = r.randint(2, 7); m = n - b - 1
        if m < 1: return
        N = H(n, k) - H(m, k); assert N == dp(n, [(0, b)] + [(0, n)] * (k - 1)); de = 'Phương trình $%s=%d$ có bao nhiêu nghiệm nguyên không âm thoả mãn $x_1\\le %d$?' % (tong, n, b)
        G = [('Bỏ điều kiện chặn trên', 'Số nghiệm nguyên không âm: $%s$.' % vh(n, k)), ('Đếm nghiệm có $x_1\\ge %d$' % (b + 1), 'Đặt $x_1=y+%d$, tổng còn $%d$: $%s$.' % (b + 1, m, vh(m, k))), ('Kết quả', '$%s-%s=%s$.' % (so(H(n, k)), so(H(m, k)), so(N)))]
    else:
        k = r.randint(3, 4); X = X[:k]; tong = '+'.join(X); b = r.randint(3, 9); lo = r.choice([0, 0, 1]); n = r.randint(b + 2, min(k * b - 1, 3 * b + 4)); m0 = n - lo * k; b0 = b - lo; q = b0 + 1; T = [(-1) ** i * comb(k, i) * H(m0 - i * q, k) for i in range(k + 1) if m0 - i * q >= 0]
        if m0 < q: return
        N = sum(T); assert N == dp(n, [(lo, b)] * k); vd = lo == 1 and b == 6
        de = ('Gieo $%d$ con xúc xắc khác nhau. Có bao nhiêu kết quả để tổng số chấm bằng $%d$?' % (k, n)) if vd else 'Phương trình $%s=%d$ có bao nhiêu nghiệm nguyên thoả mãn $%d\\le x_i\\le %d$ với mọi $i$?' % (tong, n, lo, b)
        G = ([('Lập phương trình', ('Gọi $x_i$ là số chấm trên con thứ $i$: $%s=%d$, $1\\le x_i\\le 6$. ' % (tong, n) if vd else '') + 'Đặt $y_i=x_i-1$: $%s=%d$ với $0\\le y_i\\le %d$.' % ('+'.join('y_%d' % (i + 1) for i in range(k)), m0, b0))] if lo else []) + [('Bỏ chặn trên', 'Số nghiệm nguyên không âm: $%s$.' % vh(m0, k)), ('Bù trừ', 'Gọi $A_i$ là tập nghiệm có $%s_i\\ge %d$.\n%s' % ('y' if lo else 'x', q, '\n'.join('- $%d$ ẩn vượt chặn: $%s$ cách chọn ẩn, trừ $%d$ vào tổng còn $%d$, mỗi cách cho $%s$ nghiệm.' % (i, '%s=%d' % (C_(k, i), comb(k, i)), i * q, m0 - i * q, vh(m0 - i * q, k)) for i in range(1, len(T))) + ('\n\nNếu $%d$ ẩn vượt chặn thì tổng ít nhất $%d>%d$, không xảy ra.' % (len(T), len(T) * q, m0) if len(T) <= k else ''))), ('Kết quả', '$%s=%s$.' % (so(T[0]) + ''.join(('-' if v < 0 else '+') + '%d\\cdot %s' % (comb(k, i), so(H(m0 - i * q, k))) for i, v in enumerate(T) if i), so(N)))]
    dv = 'kết quả' if 'xúc xắc' in de else 'cách' if 'kẹo' in de else 'nghiệm'
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ %s.' % (so(N), dv), 'may': {'hoi': 'Số ' + dv, 'dap': [N]}}

@dang('th', 'Nguyên lí bù trừ với tính chia hết', n=40)
def butru(r, t):
    r"""Với các tập hữu hạn:
    $$|A\cup B|=|A|+|B|-|A\cap B|,$$
    $$|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|B\cap C|-|C\cap A|+|A\cap B\cap C|.$$
    Trong $\{1;2;\ldots;N\}$ có $\left\lfloor\dfrac Na\right\rfloor$ số chia hết cho $a$. Số chia hết đồng thời cho $a$ và $b$ là số chia hết cho $[a,b]$ (bội chung nhỏ nhất, không phải lúc nào cũng là $ab$)."""
    ba = r.random() < .3 + .6 * t; N = r.choice([100, 200, 300, 500, 1000, 2000, r.randint(100, 3000)]); S = sorted(r.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15], 3 if ba else 2)); lcm = lambda *x: math.lcm(*x)
    if any(y % x == 0 for x, y in combinations(S, 2)): return
    f = lambda d: N // d; hoi = r.choice(['it', 'kh', 'dung1'] if t > .3 else ['it', 'kh'])
    D = {c: f(lcm(*c)) for i in range(1, len(S) + 1) for c in combinations(S, i)}; hop_ = sum((-1) ** (len(c) + 1) * v for c, v in D.items()); assert hop_ == sum(1 for x in range(1, N + 1) if any(x % s == 0 for s in S))
    ten = dict(zip(S, 'ABC')); tl = ', '.join('$%d$' % s for s in S[:-1]) + (' và ' if hoi != 'it' else ' hoặc ') + '$%d$' % S[-1]
    dl = '\n'.join('- Chia hết cho %s%s: $\\left\\lfloor\\dfrac{%s}{%d}\\right\\rfloor=%s$ số.' % (' và '.join('$%d$' % s for s in c) if len(c) < 3 else 'cả ba số', ', tức chia hết cho $%d$' % lcm(*c) if len(c) > 1 else '', so(N), lcm(*c), so(v)) for c, v in D.items())
    pt_ = '+'.join(so(D[(s,)]) for s in S) + ''.join('-' + so(D[c]) for c in combinations(S, 2)) + ('+' + so(D[tuple(S)]) if ba else '')
    if hoi == 'dung1':
        s1 = sum(D[(s,)] for s in S); s2 = sum(D[c] for c in combinations(S, 2)); s3 = D[tuple(S)] if ba else 0; K = s1 - 2 * s2 + 3 * s3; assert K == sum(1 for x in range(1, N + 1) if sum(x % s == 0 for s in S) == 1)
        de = 'Trong các số nguyên từ $1$ đến $%s$ có bao nhiêu số chia hết cho đúng một trong %s số %s?' % (so(N), 'ba' if ba else 'hai', tl); G = [('Đếm từng loại', dl), ('Số lần được đếm', 'Trong tổng $%s$, số chia hết cho đúng hai trong các số đã cho được đếm $2$ lần%s.' % ('+'.join(so(D[(s,)]) for s in S), ', số chia hết cho cả ba được đếm $3$ lần' if ba else '') + (' Trừ hai lần tổng các giao đôi: số thuộc đúng hai tập còn $2-2=0$ lần, số thuộc cả ba tập còn $3-2\\cdot 3=-3$ lần, nên phải cộng lại $3$ lần giao ba.' if ba else ' Vậy phải trừ hai lần giao.')), ('Kết quả', '$%s-2%s%s=%s$.' % ('+'.join(so(D[(s,)]) for s in S), '(%s)' % '+'.join(so(D[c]) for c in combinations(S, 2)) if ba else '\\cdot ' + so(D[tuple(S)]), '+3\\cdot %s' % so(s3) if ba else '', so(K)))]
    else:
        K = hop_ if hoi == 'it' else N - hop_; de = 'Trong các số nguyên từ $1$ đến $%s$ có bao nhiêu số chia hết cho ít nhất một trong %s số %s?' % (so(N), 'ba' if ba else 'hai', tl.replace(' hoặc ', ', ')) if hoi == 'it' else 'Trong các số nguyên từ $1$ đến $%s$ có bao nhiêu số không chia hết cho số nào trong %s số %s?' % (so(N), 'ba' if ba else 'hai', tl.replace(' và ', ', '))
        G = [('Đếm từng loại', dl), ('Bù trừ', 'Số các số chia hết cho ít nhất một trong các số đã cho: $%s=%s$.' % (pt_, so(hop_)))] + ([('Lấy phần bù', '$%s-%s=%s$.' % (so(N), so(hop_), so(K)))] if hoi == 'kh' else [])
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ số.' % so(K), 'may': {'hoi': 'Số các số cần đếm', 'dap': [K]}}

TU = {'TOANHOC': 'TOANHOC', 'TOHOP': 'TOHOP', 'SOHOC': 'SOHOC', 'DAISO': 'DAISO', 'HINHHOC': 'HINHHOC', 'DANANG': 'DANANG', 'NHATRANG': 'NHATRANG', 'THANHHOA': 'THANHHOA', 'NAMDINH': 'NAMDINH', 'NINHBINH': 'NINHBINH', 'HAIPHONG': 'HAIPHONG', 'KHANHHOA': 'KHANHHOA', 'HAGIANG': 'HAGIANG', 'CAOBANG': 'CAOBANG', 'QUANGNAM': 'QUANGNAM', 'BENTRE': 'BENTRE', 'CANTHO': 'CANTHO', 'LONGAN': 'LONGAN', 'TAYNINH': 'TAYNINH', 'LAOCAI': 'LAOCAI', 'NGHEAN': 'NGHEAN', 'HATINH': 'HATINH', 'HOABINH': 'HOABINH', 'SONLA': 'SONLA', 'VINHLONG': 'VINHLONG'}
def demtu(w, cam=None):
    """số hoán vị phân biệt của chữ trong w; cam: chữ không được đứng liền nhau"""
    from functools import lru_cache
    from collections import Counter
    c = Counter(w); K = sorted(c)
    @lru_cache(None)
    def f(s, cuoi): return 1 if not sum(s) else sum(f(s[:i] + (s[i] - 1,) + s[i + 1:], i if K[i] == cam else -1) for i in range(len(K)) if s[i] and not (K[i] == cam and cuoi == i))
    return f(tuple(c[k] for k in K), -1)

@dang('th', 'Hoán vị lặp và hoán vị bị cấm vị trí', 'dt+', n=44)
def hoanvi(r, t):
    r"""- **Hoán vị lặp.** Số cách xếp $n$ chữ trong đó có các chữ giống nhau lặp $a,b,\ldots$ lần: $\dfrac{n!}{a!\,b!\cdots}$.
    - **Hoán vị không có điểm bất động** (không số nào đứng đúng vị trí của mình):
    $$D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\cdots+\frac{(-1)^n}{n!}\right),\qquad D_n=nD_{n-1}+(-1)^n.$$
    Các giá trị đầu: $D_1=0$, $D_2=1$, $D_3=2$, $D_4=9$, $D_5=44$, $D_6=265$, $D_7=1854$.
    - **Cấm một số vị trí hoặc cấm đứng cạnh nhau:** bù trừ theo tập các điều cấm bị vi phạm."""
    D = [1, 0]; [D.append(n * D[-1] + (-1) ** n) for n in range(2, 12)]; kieu = r.choice(['tu', 'tu', 'tuk', 'bd', 'bd', 'cap', 'dc'] if t > .25 else ['tu', 'tu', 'bd'])
    if kieu in ('tu', 'tuk'):
        from collections import Counter
        w = r.choice(list(TU)); c = Counter(w); lap_ = [(k, v) for k, v in c.items() if v > 1]; n = len(w)
        if not lap_: return
        T = gth(n) // math.prod(gth(v) for _, v in lap_); assert T == demtu(w); mt = 'Từ có $%d$ chữ cái, trong đó %s.' % (n, ', '.join('%s xuất hiện $%d$ lần' % z for z in lap_)); ms = '\\cdot '.join('%d!' % v for _, v in lap_)
        if kieu == 'tu': N = T; de = 'Có bao nhiêu cách sắp xếp các chữ cái của từ %s (không kể dấu) thành một dãy?' % w; G = [('Đếm số lần lặp', mt), ('Kết quả', '$\\dfrac{%d!}{%s}=%s$.' % (n, ms, so(N)))]
        else:
            k, v = r.choice(lap_)
            if v != 2 and not (v == 3): return
            kl = n - v; Tk = gth(kl) // math.prod(gth(x) for y, x in lap_ if y != k); N = Tk * comb(kl + 1, v); assert N == demtu(w, k)
            ms2 = '\\cdot '.join('%d!' % x for y, x in lap_ if y != k); de = 'Có bao nhiêu cách sắp xếp các chữ cái của từ %s (không kể dấu) thành một dãy sao cho không có hai chữ %s nào đứng cạnh nhau?' % (w, k)
            G = [('Xếp các chữ khác %s' % k, 'Còn $%d$ chữ cái%s: $%s=%s$ cách.' % (kl, ', có chữ lặp' if ms2 else ' khác nhau', '\\dfrac{%d!}{%s}' % (kl, ms2) if ms2 else '%d!' % kl, so(Tk))), ('Đặt các chữ %s' % k, 'Có $%d$ khoảng trống, chọn $%d$ khoảng khác nhau: $%s=%s$ cách.' % (kl + 1, v, C_(kl + 1, v), so(comb(kl + 1, v)))), ('Kết quả', '$%s\\cdot %s=%s$.' % (so(Tk), so(comb(kl + 1, v)), so(N)))]
    elif kieu == 'bd':
        n = r.randint(4, 9); k = r.randint(0, n - 2); N = comb(n, k) * D[n - k]
        if n <= 7: assert N == sum(1 for p in permutations(range(n)) if sum(i == x for i, x in enumerate(p)) == k)
        bc = r.random() < .6; de = ('Có $%d$ bức thư và $%d$ phong bì ghi sẵn địa chỉ. Bỏ ngẫu nhiên mỗi thư vào một phong bì. Có bao nhiêu cách bỏ để %s?' % (n, n, 'không thư nào đúng địa chỉ' if not k else 'đúng $%d$ thư đúng địa chỉ' % k)) if bc else 'Có bao nhiêu hoán vị $(a_1;a_2;\\ldots;a_{%d})$ của $(1;2;\\ldots;%d)$ sao cho %s?' % (n, n, '$a_i\\ne i$ với mọi $i$' if not k else 'có đúng $%d$ chỉ số $i$ để $a_i=i$' % k)
        G = ([('Chọn các vị trí đúng', '$%s=%s$ cách.' % (C_(n, k), so(comb(n, k))))] if k else []) + [('Các vị trí còn lại đều sai' if k else 'Dùng công thức hoán vị không có điểm bất động', 'Còn $%d$ phần tử phải lệch hết vị trí: ' % (n - k) * bool(k) + ('$D_{%d}=%s=%s$.' if n - k < 5 else '\n$$D_{%d}=%s=%s.$$') % (n - k, '%d!\\left(%s\\right)' % (n - k, ('1-1+' if n - k > 1 else '1-1') + ''.join(('' if i == 2 else '+' if i % 2 == 0 else '-') + '\\frac1{%d!}' % i for i in range(2, n - k + 1))), so(D[n - k])))] + ([('Kết quả', '$%s\\cdot %s=%s$.' % (so(comb(n, k)), so(D[n - k]), so(N)))] if k else [])
    elif kieu == 'cap':
        k = r.randint(2, 5); T = [(-1) ** i * comb(k, i) * 2 ** i * gth(2 * k - i) for i in range(k + 1)]; N = sum(T)
        if k <= 4: assert N == sum(1 for p in permutations(range(2 * k)) if all(x // 2 != y // 2 for x, y in zip(p, p[1:])))
        ds = r.choice(['đôi vợ chồng', 'cặp song sinh', 'cặp bạn thân']); ng2 = {'đôi vợ chồng': 'hai vợ chồng nào', 'cặp song sinh': 'hai người song sinh nào', 'cặp bạn thân': 'hai người của cùng một cặp nào'}[ds]; de = 'Có $%d$ %s ngồi vào một hàng ghế dài $%d$ chỗ. Có bao nhiêu cách xếp sao cho không có %s ngồi cạnh nhau?' % (k, ds, 2 * k, ng2)
        G = [('Đặt các tập cần loại', 'Gọi $A_i$ là tập các cách xếp mà cặp thứ $i$ ngồi cạnh nhau. Nếu $j$ cặp cho trước ngồi cạnh nhau, coi mỗi cặp là một khối: còn $%d-j$ đối tượng và mỗi khối có $2$ cách đổi chỗ, được $2^j(%d-j)!$ cách.' % (2 * k, 2 * k)), ('Bù trừ', hien('N=%s=%s.' % (''.join(('' if not i else '-' if i % 2 else '+') + ('%d!' % (2 * k) if not i else '%s\\cdot %s%d!' % (C_(k, i), '2\\cdot ' if i == 1 else '2^%d\\cdot ' % i, 2 * k - i)) for i in range(k + 1)), so(N)))), ('Tính toán', '$%s=%s$.' % (''.join((('+' if v > 0 else '-') if i else '') + so(abs(v)) for i, v in enumerate(T)), so(N)))]
    else:
        n = r.randint(5, 9); c = r.randint(2, 3); N = sum((-1) ** i * comb(c, i) * gth(n - i) for i in range(c + 1)); vt = r.sample(range(1, n + 1), c); vt.sort()
        if n <= 7: assert N == sum(1 for p in permutations(range(1, n + 1)) if all(p[v - 1] != v for v in vt))
        de = 'Có bao nhiêu cách xếp $%d$ người đánh số từ $1$ đến $%d$ vào $%d$ ghế đánh số từ $1$ đến $%d$ sao cho %s?' % (n, n, n, n, ', '.join('người số $%d$ không ngồi ghế số $%d$' % (v, v) for v in vt))
        G = [('Tổng số cách', '$%d!=%s$.' % (n, so(gth(n)))), ('Bù trừ theo số điều cấm bị vi phạm', '\n'.join('- $%d$ người cho trước ngồi đúng ghế cấm: $%d!=%s$ cách; có $%s=%d$ cách chọn $%d$ người đó.' % (i, n - i, so(gth(n - i)), C_(c, i), comb(c, i), i) for i in range(1, c + 1))), ('Kết quả', '$%s=%s$.' % (so(gth(n)) + ''.join(('-' if i % 2 else '+') + ('%d\\cdot ' % comb(c, i) if comb(c, i) > 1 else '') + so(gth(n - i)) for i in range(1, c + 1)), so(N)))]
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ cách.' % so(N) if 'cách' in de else '$%s$ hoán vị.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}
