# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Tổ hợp, phần 7: xác suất, đếm ánh xạ, đếm có đối xứng, đếm hình."""
from khung import *
from itertools import permutations, combinations, product
from math import comb, perm, factorial as gth
import cmath

@dang('th', 'Xác suất cổ điển', 'dt+', n=44)
def xacsuat(r, t):
    r"""Khi mọi kết quả đồng khả năng: $P(A)=\dfrac{n(A)}{n(\Omega)}$.

    1. Nói rõ một kết quả là gì (chọn có thứ tự hay không), tính $n(\Omega)$. Tử số phải đếm theo cùng một cách.
    2. Đếm $n(A)$ trực tiếp, hoặc đếm phần bù: $P(A)=1-P(\overline A)$. Từ khoá "ít nhất một" thường dùng phần bù.
    3. Rút gọn và kiểm tra $0\le P\le 1$."""
    kieu = r.choice(['bi', 'bi', 'xx', 'xx', 'the', 'the', 'so', 'hang', 'chia', 'xu'] if t > .25 else ['bi', 'bi', 'xx', 'the', 'xu']); G = []
    if kieu == 'bi':
        D = [r.randint(3, 9) for _ in range(r.choice([2, 3, 3]))]; mau = ['đỏ', 'xanh', 'vàng'][:len(D)]; n = sum(D); k = r.randint(2, 4); c = r.choice(['du', 'cung', 'it1', 'dung', 'nhieu']); T = comb(n, k); tk = lambda f: sum(math.prod(comb(d, x) for d, x in zip(D, z)) for z in product(range(k + 1), repeat=len(D)) if sum(z) == k and f(z))
        mo = 'Một hộp có %s. Lấy ngẫu nhiên đồng thời $%d$ viên bi. Tính xác suất để trong các viên lấy ra ' % (', '.join('$%d$ viên bi %s' % (d, m) for d, m in zip(D[:-1], mau)) + ' và $%d$ viên bi %s' % (D[-1], mau[-1]), k)
        if c == 'du':
            if k < len(D) or k > len(D) + 1: return
            N = tk(lambda z: min(z) >= 1); de = mo + 'có đủ %s màu.' % {2: 'hai', 3: 'ba'}[len(D)]
            if k == len(D): dem_ = [('Đếm kết quả thuận lợi', 'Mỗi màu đúng một viên: $%s=%d$ cách.' % ('\\cdot '.join(map(str, D)), N))]
            else:
                ds = []; 
                for i in range(len(D)):
                    v = math.prod(comb(d, 2 if j == i else 1) for j, d in enumerate(D)); ds.append((i, v))
                dem_ = [('Đếm kết quả thuận lợi', 'Một màu có hai viên, các màu khác mỗi màu một viên:\n%s\n\nTổng cộng $%s=%s$ cách.' % ('\n'.join('- Hai viên %s: $%s=%d$.' % (mau[i], '\\cdot '.join(C_(d, 2) if j == i else str(d) for j, d in enumerate(D)), v) for i, v in ds), '+'.join(str(v) for _, v in ds), so(N)))]
        elif c == 'cung': N = tk(lambda z: max(z) == k); de = mo + 'chỉ có một màu.'; dem_ = [('Đếm kết quả thuận lợi', 'Chọn cả $%d$ viên trong cùng một màu: $%s=%s=%d$ cách.' % (k, '+'.join(C_(d, k) for d in D), '+'.join(str(comb(d, k)) for d in D), N))]
        elif c == 'it1':
            i = r.randrange(len(D)); B = comb(n - D[i], k); N = T - B; de = mo + 'có ít nhất một viên %s.' % mau[i]; dem_ = [('Đếm phần bù', 'Không có viên %s nào: chọn $%d$ viên trong $%d$ viên còn lại, $%s$ cách.' % (mau[i], k, n - D[i], vc(n - D[i], k))), ('Số kết quả thuận lợi', '$%s-%s=%s$.' % (so(T), so(B), so(N)))]; assert N == tk(lambda z: z[i] >= 1)
        elif c == 'dung':
            i = r.randrange(len(D)); m = r.randint(1, k - 1); N = comb(D[i], m) * comb(n - D[i], k - m); de = mo + 'có đúng $%d$ viên %s.' % (m, mau[i]); dem_ = [('Đếm kết quả thuận lợi', 'Chọn $%d$ viên %s và $%d$ viên màu khác: $%s\\cdot %s=%d\\cdot %d=%s$ cách.' % (m, mau[i], k - m, C_(D[i], m), C_(n - D[i], k - m), comb(D[i], m), comb(n - D[i], k - m), so(N)))]; assert N == tk(lambda z: z[i] == m)
        else:
            if len(D) != 2: return
            i = r.randrange(2); j = 1 - i; L = [(x, k - x) for x in range(k // 2 + 1, k + 1)]; N = sum(comb(D[i], x) * comb(D[j], y) for x, y in L); de = mo + 'số viên %s nhiều hơn số viên %s.' % (mau[i], mau[j]); assert N == tk(lambda z: z[i] > z[j])
            dem_ = [('Đếm kết quả thuận lợi', '\n'.join('- $%d$ viên %s, $%d$ viên %s: $%s=%d$ cách.' % (x, mau[i], y, mau[j], '%s\\cdot %s' % (C_(D[i], x), C_(D[j], y)) if y else C_(D[i], x), comb(D[i], x) * comb(D[j], y)) for x, y in L) + ('\n\nTổng cộng $%d$ cách.' % N if len(L) > 1 else ''))]
        if any(d < k for d in D) and c == 'cung': return
        G = [('Số kết quả có thể', 'Chọn $%d$ trong $%d$ viên, không kể thứ tự: $n(\\Omega)=%s$.' % (k, n, vc(n, k)))] + dem_
    elif kieu == 'xx':
        m = r.choice([2, 2, 3]); T = 6 ** m; c = r.choice(['tong', 'tong', 'it', 'max', 'tich', 'khac'] if m == 2 or t > .5 else ['tong', 'khac', 'max']); O = list(product(range(1, 7), repeat=m)); de = 'Gieo %s con xúc xắc cân đối và đồng chất. Tính xác suất để ' % {2: 'hai', 3: 'ba'}[m]
        if c == 'tong':
            s = r.randint(m + 2, 6 * m - 2); L = [z for z in O if sum(z) == s]; N = len(L); de += 'tổng số chấm bằng $%d$.' % s
            bo = {}
            for z in L: bo.setdefault(tuple(sorted(z)), []).append(z)
            dem_ = [('Đếm kết quả thuận lợi', 'Các bộ số có tổng $%d$ và số cách sắp thứ tự:\n%s\n\nTổng cộng $%d$ kết quả.' % (s, '\n'.join('- $\\{%s\\}$: $%d$ cách.' % (';'.join(map(str, b)), len(v)) for b, v in sorted(bo.items())), N))]
        elif c == 'it': q = r.randint(1, 6); N = T - 5 ** m; de += 'có ít nhất một con xuất hiện mặt $%d$ chấm.' % q; dem_ = [('Đếm phần bù', 'Không con nào ra mặt $%d$ chấm: mỗi con có $5$ khả năng, $5^%d=%d$ kết quả.' % (q, m, 5 ** m)), ('Số kết quả thuận lợi', '$%d-%d=%d$.' % (T, 5 ** m, N))]
        elif c == 'max': q = r.randint(2, 5); N = q ** m - (q - 1) ** m; de += 'số chấm lớn nhất xuất hiện bằng $%d$.' % q; assert N == sum(max(z) == q for z in O); dem_ = [('Đếm kết quả thuận lợi', 'Mọi con đều không quá $%d$ chấm: $%d^%d=%d$ kết quả. Mọi con đều không quá $%d$ chấm: $%d^%d=%d$ kết quả. Số lớn nhất đúng bằng $%d$: $%d-%d=%d$ kết quả.' % (q, q, m, q ** m, q - 1, q - 1, m, (q - 1) ** m, q, q ** m, (q - 1) ** m, N))]
        elif c == 'tich': N = T - 3 ** m; de += 'tích số chấm là số chẵn.'; assert N == sum(math.prod(z) % 2 == 0 for z in O); dem_ = [('Đếm phần bù', 'Tích lẻ khi mọi con đều ra số lẻ: $3^%d=%d$ kết quả.' % (m, 3 ** m)), ('Số kết quả thuận lợi', '$%d-%d=%d$.' % (T, 3 ** m, N))]
        else: N = perm(6, m); de += 'số chấm trên các con đôi một khác nhau.'; dem_ = [('Đếm kết quả thuận lợi', '$%s=%d$ kết quả.' % ('\\cdot '.join(str(6 - i) for i in range(m)), N))]
        G = [('Số kết quả có thể', 'Coi các con xúc xắc là phân biệt: $n(\\Omega)=6^%d=%d$.' % (m, T))] + dem_
    elif kieu == 'the':
        n = r.randint(10, 40); k = r.choice([2, 2, 3]); m = r.choice([2, 2, 3]); T = comb(n, k); L = [len([x for x in range(1, n + 1) if x % m == i]) for i in range(m)]; c = r.choice(['tong', 'tich', 'tich']); de = 'Có $%d$ thẻ đánh số từ $1$ đến $%d$. Rút ngẫu nhiên đồng thời $%d$ thẻ. Tính xác suất để %s các số ghi trên $%d$ thẻ %s.' % (n, n, k, 'tích' if c == 'tich' else 'tổng', k, 'chia hết cho $%d$' % m if m > 2 else 'là số chẵn')
        ch = [('Chia các số theo số dư khi chia cho $%d$' % m, ', '.join('$%d$ số dư $%d$' % (x, i) for i, x in enumerate(L)) + '.')] if m > 2 else [('Phân loại các số', 'Có $%d$ số chẵn và $%d$ số lẻ.' % (L[0], L[1]))]
        if c == 'tich': B = comb(n - L[0], k); N = T - B; dem_ = ch + [('Đếm phần bù', 'Tích không chia hết cho $%d$ khi không số nào chia hết cho $%d$: $%s$ cách.' % (m, m, vc(n - L[0], k)) if m > 2 else 'Tích lẻ khi mọi số đều lẻ: $%s$ cách.' % vc(L[1], k)), ('Số kết quả thuận lợi', '$%s-%s=%s$.' % (so(T), so(B), so(N)))]
        else:
            truong = [z for z in combinations([i for i in range(m) for _ in range(k)], k)]; truong = sorted({tuple(sorted(z)) for z in truong if sum(z) % m == 0}); ds = []
            for z in truong:
                v = 1; tx = []
                for i in range(m):
                    q = z.count(i)
                    if q: v *= comb(L[i], q); tx.append(C_(L[i], q) if q > 1 else str(L[i]))
                ds.append((z, v, tx))
            N = sum(v for _, v, _ in ds); dem_ = ch + [('Đếm kết quả thuận lợi', '%s:\n%s\n\nTổng cộng $%s$ cách.' % ('Tổng chia hết cho $%d$ khi các số dư là' % m if m > 2 else 'Tổng chẵn khi số các số lẻ là số chẵn. Xét theo số dư khi chia cho $2$', '\n'.join('- $%s$: $%s$ cách.' % (';\\ '.join(map(str, z)), '%s=%s' % ('\\cdot '.join(tx), so(v))) for z, v, tx in ds), so(N)))]
        assert N == sum((sum(z) if c == 'tong' else math.prod(z)) % m == 0 for z in combinations(range(1, n + 1), k)); G = [('Số kết quả có thể', '$n(\\Omega)=%s$.' % vc(n, k))] + dem_
    elif kieu == 'so':
        k = r.randint(3, 5); c = r.choice(['chan', '5', 'tang', 'x']); T = 9 * perm(9, k - 1); S = [z for z in permutations(range(10), k) if z[0]] if k < 5 else None; de = 'Chọn ngẫu nhiên một số tự nhiên có $%d$ chữ số đôi một khác nhau. Tính xác suất để số được chọn ' % k
        if c == 'chan': a = perm(9, k - 1); b = 4 * 8 * perm(8, k - 2); N = a + b; de += 'là số chẵn.'; f = lambda z: z[-1] % 2 == 0; dem_ = [('Đếm kết quả thuận lợi', '- Tận cùng là $0$: $%s=%s$ số.\n- Tận cùng là $2,4,6,8$: $4$ cách chọn chữ số cuối, $8$ cách chọn chữ số đầu, $%s$ cách chọn các chữ số còn lại, được $%s$ số.\n\nTổng cộng $%s$ số.' % (A_(9, k - 1), so(a), A_(8, k - 2), so(b), so(N)))]
        elif c == '5': a = perm(9, k - 1); b = 8 * perm(8, k - 2); N = a + b; de += 'chia hết cho $5$.'; f = lambda z: z[-1] % 5 == 0; dem_ = [('Đếm kết quả thuận lợi', '- Tận cùng là $0$: $%s=%s$ số.\n- Tận cùng là $5$: $8$ cách chọn chữ số đầu, $%s$ cách chọn các chữ số còn lại, được $%s$ số.\n\nTổng cộng $%s$ số.' % (A_(9, k - 1), so(a), A_(8, k - 2), so(b), so(N)))]
        elif c == 'tang': N = comb(9, k); de += 'có các chữ số tăng dần từ trái sang phải.'; f = lambda z: list(z) == sorted(z); dem_ = [('Đếm kết quả thuận lợi', 'Chữ số đầu nhỏ nhất và khác $0$ nên không có chữ số $0$. Chọn $%d$ trong $9$ chữ số $1,\\ldots,9$ rồi xếp tăng dần (một cách): $%s$ số.' % (k, vc(9, k)))]
        else: x = r.randint(1, 9); B = 8 * perm(8, k - 1); N = T - B; de += 'có mặt chữ số $%d$.' % x; f = lambda z: x in z; dem_ = [('Đếm phần bù', 'Không có chữ số $%d$: chữ số đầu có $8$ cách, các chữ số sau $%s$ cách, được $%s$ số.' % (x, A_(8, k - 1), so(B))), ('Số kết quả thuận lợi', '$%s-%s=%s$.' % (so(T), so(B), so(N)))]
        if S: assert len(S) == T and N == sum(map(f, S))
        G = [('Số kết quả có thể', 'Chữ số đầu có $9$ cách, các chữ số sau $%s$ cách: $n(\\Omega)=%s$.' % (A_(9, k - 1), so(T)))] + dem_
    elif kieu == 'hang':
        a, b = r.randint(2, 5), r.randint(2, 5); n = a + b; T = gth(n); c = r.choice(['ke', 'khongke', 'xenke', 'dau']); de = 'Xếp ngẫu nhiên $%d$ học sinh nam và $%d$ học sinh nữ thành một hàng dọc. Tính xác suất để ' % (a, b); W = [z for z in product('NM', repeat=n) if z.count('N') == b]; hs = gth(a) * gth(b)
        if c == 'ke': N = gth(a + 1) * gth(b); de += 'các học sinh nữ đứng cạnh nhau.'; f = lambda z: 'N' * b in ''.join(z); dem_ = [('Đếm kết quả thuận lợi', 'Coi các bạn nữ là một khối: xếp $%d$ nam và một khối có $%d!$ cách, đổi chỗ trong khối $%d!$ cách. Được $%s$ cách.' % (a, a + 1, b, so(N)))]
        elif c == 'khongke':
            if b > a + 1: return
            N = gth(a) * perm(a + 1, b); de += 'không có hai học sinh nữ nào đứng cạnh nhau.'; f = lambda z: 'NN' not in ''.join(z); dem_ = [('Đếm kết quả thuận lợi', 'Xếp $%d$ nam: $%d!$ cách. Có $%d$ chỗ trống giữa và hai đầu, xếp $%d$ nữ vào các chỗ khác nhau: $%s$ cách. Được $%s$ cách.' % (a, a, a + 1, b, A_(a + 1, b), so(N)))]
        elif c == 'xenke':
            if abs(a - b) > 1: return
            q = 2 if a == b else 1; N = q * hs; de += 'nam và nữ đứng xen kẽ nhau.'; f = lambda z: 'NN' not in ''.join(z) and 'MM' not in ''.join(z); dem_ = [('Đếm kết quả thuận lợi', ('Người đứng đầu là nam hoặc nữ ($2$ cách), khi đó vị trí của nam và nữ đã xác định. Xếp nam $%d!$ cách, xếp nữ $%d!$ cách. Được $2\\cdot %d!\\cdot %d!=%s$ cách.' % (a, b, a, b, so(N))) if q == 2 else 'Hàng phải bắt đầu và kết thúc bằng học sinh %s. Xếp nam $%d!$ cách, xếp nữ $%d!$ cách. Được $%s$ cách.' % ('nam' if a > b else 'nữ', a, b, so(N)))]
        else: N = a * (a - 1) * gth(n - 2); de += 'người đứng đầu hàng và người đứng cuối hàng đều là nam.'; f = lambda z: z[0] == z[-1] == 'M'; dem_ = [('Đếm kết quả thuận lợi', 'Chọn người đứng đầu $%d$ cách, người đứng cuối $%d$ cách, xếp $%d$ người còn lại $%d!$ cách. Được $%s$ cách.' % (a, a - 1, n - 2, n - 2, so(N)))]
        assert N == hs * sum(map(f, W)); G = [('Số kết quả có thể', '$n(\\Omega)=%d!=%s$.' % (n, so(T)))] + dem_
    elif kieu == 'chia':
        n = r.choice([6, 8, 10, 12]); g = 2; k = n // 2; T = comb(n, k); c = r.choice(['cung', 'khac']); nm = r.choice(['An và Bình', 'Mai và Lan']); N = 2 * comb(n - 2, k - 2) if c == 'cung' else 2 * comb(n - 2, k - 1); assert 2 * comb(n - 2, k - 2) + 2 * comb(n - 2, k - 1) == T
        de = 'Chia ngẫu nhiên $%d$ học sinh, trong đó có %s, thành hai đội A và B, mỗi đội $%d$ người. Tính xác suất để %s ở %s.' % (n, nm, k, nm, 'cùng một đội' if c == 'cung' else 'hai đội khác nhau')
        G = [('Số kết quả có thể', 'Chọn $%d$ người vào đội A, còn lại vào đội B: $n(\\Omega)=%s$.' % (k, vc(n, k)))] + [('Đếm kết quả thuận lợi', ('Hai bạn cùng ở đội A: chọn thêm $%d$ trong $%d$ người, $%s$ cách. Cùng ở đội B: cũng $%d$ cách. Tổng cộng $%d$ cách.' % (k - 2, n - 2, vc(n - 2, k - 2), comb(n - 2, k - 2), N)) if c == 'cung' else 'Chọn bạn nào ở đội A: $2$ cách. Chọn thêm $%d$ trong $%d$ người còn lại vào đội A: $%s$ cách. Tổng cộng $%d$ cách.' % (k - 1, n - 2, vc(n - 2, k - 1), N))]
    else:
        n = r.randint(3, 9); T = 2 ** n; c = r.choice(['dung', 'itnhat', 'khonglt']); de = 'Gieo một đồng xu cân đối $%d$ lần. Tính xác suất để ' % n
        if c == 'dung': m = r.randint(1, n - 1); N = comb(n, m); de += 'có đúng $%d$ lần ra mặt ngửa.' % m; dem_ = [('Đếm kết quả thuận lợi', 'Chọn $%d$ trong $%d$ lần ra mặt ngửa: $%s$ cách.' % (m, n, vc(n, m)))]
        elif c == 'itnhat': m = r.randint(1, 2); N = T - sum(comb(n, i) for i in range(m)); de += 'có ít nhất $%d$ lần ra mặt ngửa.' % m; dem_ = [('Đếm phần bù', '%s: $%s$ kết quả.' % ('Không có lần nào ngửa' if m == 1 else 'Có $0$ hoặc $1$ lần ngửa', '1' if m == 1 else '1+%d=%d' % (n, n + 1))), ('Số kết quả thuận lợi', '$%d-%d=%d$.' % (T, T - N, N))]
        else:
            a = [1, 2]; 
            while len(a) <= n: a.append(a[-1] + a[-2])
            N = a[n]; de += 'không có hai lần liên tiếp nào cùng ra mặt ngửa.'; dem_ = [('Lập hệ thức truy hồi', 'Gọi $a_k$ là số dãy $k$ lần gieo thoả mãn. Dãy kết thúc bằng mặt sấp: $a_{k-1}$ dãy; kết thúc bằng mặt ngửa thì lần trước đó phải sấp: $a_{k-2}$ dãy. Vậy $a_k=a_{k-1}+a_{k-2}$ với $a_0=1$, $a_1=2$.'), ('Tính', '$%s$. Có $%d$ dãy.' % (',\\ '.join('a_{%d}=%d' % (i, a[i]) for i in range(2, n + 1)), N))]
        assert N == sum({'dung': lambda z: sum(z) == m if c == 'dung' else 0, 'itnhat': lambda z: sum(z) >= m if c == 'itnhat' else 0, 'khonglt': lambda z: not any(x and y for x, y in zip(z, z[1:]))}[c](z) for z in product((0, 1), repeat=n)); G = [('Số kết quả có thể', '$n(\\Omega)=2^{%d}=%d$.' % (n, T))] + dem_
    P = F(N, T)
    if not 0 < P < 1: return
    G.append(('Xác suất', '$P=\\dfrac{%s}{%s}%s\\approx %s$.' % (so(N), so(T), '=' + ps(P) if P.denominator != T else '', ('%.3f' % float(P)).replace('.', '{,}')))); return {'de': de, 'giai': buoc(*G), 'dap': '$%s$.' % ps(P), 'may': {'hoi': 'Xác suất', 'dap': [str(P)]}}

@dang('th', 'Đếm ánh xạ', 'tinh', n=40)
def anhxa(r, t):
    r"""Với $|X|=k$, $|Y|=n$, số ánh xạ $f:X\to Y$ là $n^k$ (mỗi phần tử của $X$ có $n$ cách chọn ảnh).

    - Đơn ánh: $A_n^k$ (khi $k\le n$).
    - Toàn ánh: bù trừ theo số phần tử của $Y$ không là ảnh, $\sum_{i=0}^{n}(-1)^iC_n^i(n-i)^k$.
    - Tăng ngặt giữa hai tập số: chọn $k$ giá trị rồi xếp, $C_n^k$. Không giảm: $C_{n+k-1}^k$ (đặt $g(i)=f(i)+i-1$ để thành tăng ngặt).
    - Điều kiện dạng $f(f(x))=\ldots$: xét cấu trúc các mũi tên $x\to f(x)$."""
    kieu = r.choice(['toan', 'toan', 'don', 'tang', 'kgiam', 'dk', 'invol', 'luydang', 'khongco', 'tong'] if t > .25 else ['tat', 'don', 'tang', 'dk']); k, n = r.randint(3, 7), r.randint(3, 7); X = lambda m: '\\{1;2;\\ldots;%d\\}' % m if m > 5 else '\\{%s\\}' % ';'.join(map(str, range(1, m + 1))); mo = 'Có bao nhiêu ánh xạ $f:%s\\to %s$ ' % (X(k), X(n)); f = None
    if kieu == 'tat':
        c = r.randint(1, 2); a = r.sample(range(1, k + 1), c); N = n ** (k - c); de = mo + 'thoả mãn %s?' % ' và '.join('$f(%d)=%d$' % (x, y) for x, y in [(x, r.randint(1, n)) for x in a]); G = [('Đếm', 'Mỗi số trong $%d$ số còn lại có $%d$ cách chọn ảnh: $%d^{%d}=%s$.' % (k - c, n, n, k - c, so(N)))]
    elif kieu == 'don':
        if k > n: k, n = n, k
        mo = 'Có bao nhiêu ánh xạ $f:%s\\to %s$ ' % (X(k), X(n)); c = r.choice([0, 1]) if k < n else 1; N = perm(n, k) - (perm(n - 1, k - 1) if c else 0); f = lambda z: len(set(z)) == k and (not c or z[0] != 1); de = mo + ('là đơn ánh?' if not c else 'là đơn ánh và $f(1)\\ne 1$?'); G = [('Chọn ảnh lần lượt', 'Các ảnh đôi một khác nhau: $%s=%s$.' % (A_(n, k), so(N)))] if not c else [('Chọn $f(1)$', '$f(1)\\ne 1$: có $%d$ cách.' % (n - 1)), ('Chọn các ảnh còn lại', '$%d$ ảnh khác nhau và khác $f(1)$: $%s=%s$ cách.' % (k - 1, A_(n - 1, k - 1), so(perm(n - 1, k - 1)))), ('Kết quả', '$%d\\cdot %s=%s$.' % (n - 1, so(perm(n - 1, k - 1)), so(N)))]
    elif kieu == 'toan':
        if n >= k: n, k = k, n
        if n == k or n > 5: return
        mo = 'Có bao nhiêu ánh xạ $f:%s\\to %s$ ' % (X(k), X(n)); N = sum((-1) ** i * comb(n, i) * (n - i) ** k for i in range(n + 1)); f = lambda z: len(set(z)) == n; de = mo + 'là toàn ánh?' if r.random() < .6 else 'Có bao nhiêu cách phát $%d$ món quà khác nhau cho $%d$ học sinh sao cho ai cũng có quà?' % (k, n)
        G = [('Dùng bù trừ', 'Gọi $A_i$ là tập các cách mà %s. Giao của $j$ tập như vậy có $(%d-j)^{%d}$ phần tử.' % ('$i$ không là ảnh của phần tử nào' if 'toàn' in de else 'học sinh thứ $i$ không có quà', n, k)), ('Tính', '$$%s.$$' % ''.join(('' if i == 0 else '-' if i % 2 else '+') + ('%d^{%d}' % (n, k) if i == 0 else '%s\\cdot %d^{%d}' % (C_(n, i), n - i, k)) for i in range(n)) ), ('Kết quả', '$%s=%s$.' % (''.join(('' if i == 0 else '-' if i % 2 else '+') + so(comb(n, i) * (n - i) ** k) for i in range(n)), so(N)))]
    elif kieu == 'tang':
        if k > n: k, n = n, k
        n += r.randint(1, 5); mo = 'Có bao nhiêu ánh xạ $f:%s\\to %s$ ' % (X(k), X(n)); c = r.choice(['', 'cd']); 
        if c == '': N = comb(n, k); f = lambda z: all(x < y for x, y in zip(z, z[1:])); de = mo + 'thoả mãn $f(1)<f(2)<\\cdots<f(%d)$?' % k; G = [('Chuyển về chọn tập con', 'Mỗi ánh xạ tăng ngặt ứng với đúng một tập $%d$ giá trị (xếp tăng dần): $%s$.' % (k, vc(n, k)))]
        else:
            i = r.randint(2, k - 1); v = r.randint(i, n - k + i); N = comb(v - 1, i - 1) * comb(n - v, k - i); f = lambda z: all(x < y for x, y in zip(z, z[1:])) and z[i - 1] == v; de = mo + 'thoả mãn $f(1)<f(2)<\\cdots<f(%d)$ và $f(%d)=%d$?' % (k, i, v)
            if N < 2: return
            G = [('Chọn các giá trị nhỏ hơn $%d$' % v, 'Có $%d$ số đứng trước, lấy từ $%d$ số nhỏ hơn $%d$: $%s$ cách.' % (i - 1, v - 1, v, vc(v - 1, i - 1))), ('Chọn các giá trị lớn hơn $%d$' % v, 'Có $%d$ số đứng sau, lấy từ $%d$ số lớn hơn $%d$: $%s$ cách.' % (k - i, n - v, v, vc(n - v, k - i))), ('Kết quả', '$%d\\cdot %d=%d$.' % (comb(v - 1, i - 1), comb(n - v, k - i), N))]
    elif kieu == 'kgiam': N = comb(n + k - 1, k); f = lambda z: all(x <= y for x, y in zip(z, z[1:])); de = mo + 'thoả mãn $f(1)\\le f(2)\\le\\cdots\\le f(%d)$?' % k; G = [('Đưa về tăng ngặt', 'Đặt $g(i)=f(i)+i-1$. Khi đó $f(i)\\le f(i+1)$ tương đương $g(i)<g(i+1)$, và $g$ nhận giá trị từ $1$ đến $%d+%d-1=%d$.' % (n, k, n + k - 1)), ('Đếm', 'Mỗi $g$ tăng ngặt ứng với một tập $%d$ số trong $%d$ số: $%s$.' % (k, n + k - 1, vc(n + k - 1, k)))]
    elif kieu == 'dk':
        c = r.choice(['khac', 'chan', 'tongchan'])
        if c == 'khac': N = n * (n - 1) ** (k - 1); f = lambda z: all(x != y for x, y in zip(z, z[1:])); de = mo + 'thoả mãn $f(i)\\ne f(i+1)$ với mọi $i=1,2,\\ldots,%d$?' % (k - 1); G = [('Chọn lần lượt', '$f(1)$ có $%d$ cách; mỗi $f(i+1)$ khác $f(i)$ nên có $%d$ cách.' % (n, n - 1)), ('Kết quả', '$%d\\cdot %d^{%d}=%s$.' % (n, n - 1, k - 1, so(N)))]
        elif c == 'chan': c0, l0 = n // 2, n - n // 2; kc, kl = k // 2, k - k // 2; N = c0 ** kc * l0 ** kl; f = lambda z: all((x - i - 1) % 2 == 0 for i, x in enumerate(z)); de = mo + 'sao cho $f(x)$ và $x$ cùng tính chẵn lẻ với mọi $x$?'; G = [('Chia theo tính chẵn lẻ', 'Tập nguồn có $%d$ số chẵn, $%d$ số lẻ; tập đích có $%d$ số chẵn, $%d$ số lẻ.' % (kc, kl, c0, l0)), ('Kết quả', '$%d^{%d}\\cdot %d^{%d}=%s$.' % (c0, kc, l0, kl, so(N)))]
        else:
            c0, l0 = n // 2, n - n // 2; N = (n ** k + (c0 - l0) ** k) // 2; f = lambda z: sum(z) % 2 == 0; de = mo + 'sao cho $f(1)+f(2)+\\cdots+f(%d)$ là số chẵn?' % k
            if c0 == l0: G = [('Chọn các ảnh trước', 'Chọn tuỳ ý $f(1),\\ldots,f(%d)$: $%d^{%d}$ cách. Khi đó tính chẵn lẻ của $f(%d)$ đã xác định, có $%d$ cách chọn.' % (k - 1, n, k - 1, k, c0)), ('Kết quả', '$%d\\cdot %d^{%d}=%s$.' % (c0, n, k - 1, so(N)))]
            else: G = [('Đặt hai ẩn', 'Gọi $c$, $l$ là số ánh xạ có tổng chẵn, tổng lẻ. Khi đó $c+l=%d^{%d}=%s$.' % (n, k, so(n ** k))), ('Tính $c-l$', 'Tập đích có $%d$ số chẵn và $%d$ số lẻ. Mỗi ánh xạ góp $(-1)^{f(1)+\\cdots+f(%d)}$, nên $c-l=\\left((-1)^1+(-1)^2+\\cdots+(-1)^{%d}\\right)^{%d}=(%d)^{%d}=%d$.' % (c0, l0, k, n, k, c0 - l0, k, (c0 - l0) ** k)), ('Kết quả', '$c=\\dfrac{%s%s}2=%s$.' % (so(n ** k), '%+d' % (c0 - l0) ** k, so(N)))]
    elif kieu == 'invol':
        n = k = r.randint(4, 9); a = [1, 1]
        while len(a) <= n: a.append(a[-1] + (len(a) - 1) * a[-2])
        N = a[n]; mo = 'Có bao nhiêu ánh xạ $f:%s\\to %s$ ' % (X(n), X(n)); f = lambda z: all(z[z[i] - 1] == i + 1 for i in range(n)); de = mo + 'thoả mãn $f(f(x))=x$ với mọi $x$?'; G = [('Cấu trúc của $f$', 'Nếu $f(x)=y$ thì $f(y)=x$. Vậy tập được chia thành các điểm cố định và các cặp $\\{x;y\\}$ đổi chỗ cho nhau.'), ('Lập hệ thức truy hồi', 'Gọi $a_n$ là số ánh xạ với tập $n$ phần tử. Phần tử $n$ hoặc cố định ($a_{n-1}$ cách), hoặc ghép với một trong $n-1$ phần tử khác ($(n-1)a_{n-2}$ cách):\n%s' % hien('a_n=a_{n-1}+(n-1)a_{n-2},\\quad a_0=a_1=1.', 1)), ('Tính', '$%s$.' % ',\\ '.join('a_{%d}=%s' % (i, so(a[i])) for i in range(2, n + 1)))]
    elif kieu == 'luydang':
        n = k = r.randint(4, 7); N = sum(comb(n, i) * i ** (n - i) for i in range(1, n + 1)); mo = 'Có bao nhiêu ánh xạ $f:%s\\to %s$ ' % (X(n), X(n)); f = lambda z: all(z[z[i] - 1] == z[i] for i in range(n)); de = mo + 'thoả mãn $f(f(x))=f(x)$ với mọi $x$?'; G = [('Cấu trúc của $f$', 'Điều kiện nghĩa là mọi giá trị của $f$ đều là điểm cố định. Gọi $T$ là tập giá trị, $|T|=i$: các phần tử của $T$ cố định, mỗi phần tử ngoài $T$ có ảnh tuỳ ý trong $T$.'), ('Đếm theo $i$', 'Có $C_{%d}^i\\cdot i^{%d-i}$ ánh xạ. Cộng lại:\n%s' % (n, n, hien('+'.join('%s' % ('%s\\cdot %d^{%d}' % (C_(n, i), i, n - i)) for i in range(1, n + 1))))), ('Kết quả', '$%s=%s$.' % ('+'.join(so(comb(n, i) * i ** (n - i)) for i in range(1, n + 1)), so(N)))]
    elif kieu == 'khongco':
        n = k = r.randint(4, 7); N = (n - 1) ** n; c = r.choice([0, 1]); mo = 'Có bao nhiêu ánh xạ $f:%s\\to %s$ ' % (X(n), X(n))
        if c == 0: f = lambda z: all(z[i] != i + 1 for i in range(n)); de = mo + 'sao cho $f(x)\\ne x$ với mọi $x$?'; G = [('Đếm', 'Mỗi $x$ có $%d$ cách chọn ảnh khác $x$: $%d^{%d}=%s$.' % (n - 1, n - 1, n, so(N)))]
        else: m = r.randint(1, n - 1); N = comb(n, m) * (n - 1) ** (n - m); f = lambda z: sum(z[i] == i + 1 for i in range(n)) == m; de = mo + 'có đúng $%d$ giá trị $x$ thoả mãn $f(x)=x$?' % m; G = [('Chọn các điểm cố định', '$%s$ cách.' % vc(n, m)), ('Các phần tử còn lại', 'Mỗi phần tử trong $%d$ phần tử còn lại có $%d$ cách chọn ảnh khác chính nó: $%d^{%d}=%s$.' % (n - m, n - 1, n - 1, n - m, so((n - 1) ** (n - m)))), ('Kết quả', '$%d\\cdot %s=%s$.' % (comb(n, m), so((n - 1) ** (n - m)), so(N)))]
    else:
        n = 3 if r.random() < .5 else 4; k = r.randint(4, 8); s = r.randint(k + 2, 2 * k + 1); a = {k: 1}; mo = 'Có bao nhiêu ánh xạ $f:%s\\to %s$ ' % (X(k), X(n)); N = sum((-1) ** i * comb(k, i) * comb(s - n * i - 1, k - 1) for i in range(k + 1) if s - n * i >= k); f = lambda z: sum(z) == s; de = mo + 'thoả mãn $f(1)+f(2)+\\cdots+f(%d)=%d$?' % (k, s)
        ds = [(i, comb(k, i), comb(s - n * i - 1, k - 1)) for i in range(k + 1) if s - n * i >= k]; G = [('Đưa về chia kẹo', 'Đặt $x_i=f(i)-1\\ge 0$ thì $x_1+\\cdots+x_{%d}=%d$ và $x_i\\le %d$. Bỏ điều kiện chặn trên, số nghiệm là $%s$.' % (k, s - k, n - 1, vc(s - 1, k - 1))), ('Bù trừ theo số ẩn vượt quá $%d$' % (n - 1), 'Có $j$ ẩn không nhỏ hơn $%d$: trừ $%d$ ở mỗi ẩn đó, còn $%s$ nghiệm. Vậy số nghiệm cần tìm là\n%s' % (n, n, 'C_{%d-%dj}^{%d}' % (s - 1, n, k - 1), hien(''.join(('' if i == 0 else '-' if i % 2 else '+') + (C_(k, i) + '\\cdot ' if i else '') + C_(s - n * i - 1, k - 1) for i, _, _ in ds)))), ('Kết quả', '$%s=%s$.' % (''.join(('' if i == 0 else '-' if i % 2 else '+') + so(u * v) for i, u, v in ds), so(N)))]
        if len(ds) < 2: return
    if f and n ** k <= 60000: assert N == sum(map(f, product(range(1, n + 1), repeat=k))), (de, N)
    if N < 1: return
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$.' % so(N), 'may': {'hoi': 'Số ánh xạ', 'dap': [N]}}

@dang('th', 'Đếm khi các hình xoay được coi là một', 'de', n=36)
def burnside(r, t):
    r"""Khi hai cách tô được coi là như nhau nếu biến thành nhau qua một phép xoay (hoặc lật), dùng **bổ đề Burnside**: số cách khác nhau bằng trung bình cộng số cách tô không đổi qua từng phép biến đổi.

    Với đa giác đều $n$ đỉnh tô bởi $m$ màu:

    - Phép xoay $\dfrac{360^\circ}{n}\cdot j$ chia các đỉnh thành $d=\gcd(n,j)$ chu trình; cách tô không đổi khi mỗi chu trình cùng màu: $m^d$ cách.
    - Nếu coi cả phép lật (đối xứng trục) là như nhau thì thêm $n$ phép: $n$ lẻ, mỗi phép $m^{(n+1)/2}$; $n$ chẵn, một nửa $m^{n/2}$, một nửa $m^{n/2+1}$.
    - Khi $n$ là số nguyên tố, chỉ xoay: $\dfrac{m^n-m}n+m$."""
    kieu = r.choice(['xoay', 'xoay', 'lat', 'lat', 'so', 'bang', 'ld']); n = r.randint(3, 10); m = r.randint(2, 5)
    if kieu in ('xoay', 'lat'):
        if m ** n > 100000: return
        fx = [m ** gcd(n, j) for j in range(n)]; vat = r.choice(['vong', 'dagiac', 'banh'] if kieu == 'xoay' else ['vong']); nd = 1 if kieu == 'xoay' else 2
        fl = [m ** ((n + 1) // 2)] * n if n % 2 else [m ** (n // 2)] * (n // 2) + [m ** (n // 2 + 1)] * (n // 2); S = sum(fx) + (sum(fl) if nd == 2 else 0); N = S // (nd * n); assert S % (nd * n) == 0
        if m ** n <= 70000:
            seen = set(); dem_ = 0
            for z in product(range(m), repeat=n):
                if z in seen: continue
                dem_ += 1
                for y in ([z, z[::-1]] if nd == 2 else [z]):
                    for j in range(n): seen.add(y[j:] + y[:j])
            assert dem_ == N, (n, m, kieu, dem_, N)
        de = {'vong': 'Xâu $%d$ hạt thành một vòng tròn, mỗi hạt một trong $%d$ màu. Hai vòng là như nhau nếu %s. Hỏi có bao nhiêu vòng khác nhau?' % (n, m, 'xoay vòng này được vòng kia' if nd == 1 else 'xoay hoặc lật vòng này được vòng kia'), 'dagiac': 'Tô mỗi đỉnh của đa giác đều $%d$ đỉnh bằng một trong $%d$ màu. Hai cách tô là như nhau nếu biến thành nhau qua một phép quay quanh tâm. Hỏi có bao nhiêu cách tô khác nhau?' % (n, m), 'banh': 'Một chiếc bánh xe chia thành $%d$ hình quạt bằng nhau, mỗi hình quạt được sơn một trong $%d$ màu. Hai cách sơn là như nhau nếu quay bánh xe thì trùng nhau. Hỏi có bao nhiêu cách sơn khác nhau?' % (n, m)}[vat]
        nh = {}
        for j in range(n): nh.setdefault(gcd(n, j), []).append(j)
        G = [('Đếm cách tô không đổi qua từng phép xoay', 'Phép xoay ứng với $j$ bước ($j=0,1,\\ldots,%d$) có $\\gcd(%d,j)$ chu trình.\n%s' % (n - 1, n, '\n'.join('- $j%s$: $%d$ chu trình, $%d^{%d}=%s$ cách.' % ('=0' if d == n else '\\in\\{%s\\}' % ';'.join(map(str, v)) if len(v) > 1 else '=%d' % v[0], d, m, d, so(m ** d)) for d, v in sorted(nh.items(), reverse=True))))]
        if nd == 2: G.append(('Đếm cách tô không đổi qua từng phép lật', 'Có $%d$ trục đối xứng. ' % n + ('Mỗi trục đi qua một hạt, các hạt khác chia thành $%d$ cặp: $%d^{%d}=%s$ cách.' % ((n - 1) // 2, m, (n + 1) // 2, so(m ** ((n + 1) // 2))) if n % 2 else '$%d$ trục đi qua hai hạt đối diện: $%d^{%d}=%s$ cách. $%d$ trục không đi qua hạt nào: $%d^{%d}=%s$ cách.' % (n // 2, m, n // 2 + 1, so(m ** (n // 2 + 1)), n // 2, m, n // 2, so(m ** (n // 2))))))
        tg = '+'.join(('%d\\cdot %s' % (len(v), so(m ** d)) if len(v) > 1 else so(m ** d)) for d, v in sorted(nh.items(), reverse=True)); 
        if nd == 2: tg += '+%d\\cdot %s' % (n, so(m ** ((n + 1) // 2))) if n % 2 else '+%d\\cdot %s+%d\\cdot %s' % (n // 2, so(m ** (n // 2 + 1)), n // 2, so(m ** (n // 2)))
        G.append(('Dùng bổ đề Burnside', '$$\\dfrac{%s}{%d}=\\dfrac{%s}{%d}=%s.$$' % (tg, nd * n, so(S), nd * n, so(N))))
        return {'de': de, 'giai': buoc(*G), 'dap': '$%s$.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}
    if kieu == 'so':   # đúng a hạt đỏ b hạt xanh, chỉ xoay
        a, b = r.randint(2, 6), r.randint(2, 6); n = a + b; ds = []; S = 0
        for j in range(n):
            d = gcd(n, j); l = n // d; v = comb(d, a // l) if a % l == 0 and b % l == 0 else 0; ds.append(v); S += v
        N = S // n; assert S % n == 0; seen = set(); dem_ = 0
        for c in combinations(range(n), a):
            z = tuple(1 if i in c else 0 for i in range(n))
            if z in seen: continue
            dem_ += 1
            for j in range(n): seen.add(z[j:] + z[:j])
        assert dem_ == N; g = gcd(a, b); nh = {}
        for j in range(n): nh.setdefault(n // gcd(n, j), []).append(j)
        de = 'Có bao nhiêu cách xếp $%d$ hạt đỏ và $%d$ hạt xanh (các hạt cùng màu giống nhau) quanh một vòng tròn, nếu hai cách xếp được coi là như nhau khi xoay cách này được cách kia?' % (a, b); ds2 = sorted((l, v) for l, v in nh.items() if g % l == 0)
        G = [('Khi nào một cách xếp không đổi', 'Phép xoay $j$ bước chia $%d$ vị trí thành các chu trình có cùng độ dài $l=\\dfrac{%d}{\\gcd(%d,j)}$. Cách xếp không đổi khi mỗi chu trình cùng màu, nên $l$ phải là ước chung của $%d$ và $%d$.' % (n, n, n, a, b)), ('Đếm theo $l$', '\n'.join('- $l=%d$ ($%d$ phép xoay): $%d$ chu trình, chọn $%d$ chu trình màu đỏ, $%s$ cách.' % (l, len(v), n // l, a // l, vc(n // l, a // l)) for l, v in ds2) + ('\n- Các phép xoay khác: không có cách nào.' if sum(len(v) for _, v in ds2) < n else '')), ('Dùng bổ đề Burnside', '$\\dfrac{%s}{%d}=%s$.' % ('+'.join(('%d\\cdot %d' % (len(v), comb(n // l, a // l)) if len(v) > 1 else str(comb(n // l, a // l))) for l, v in ds2), n, so(N)))]
        return {'de': de, 'giai': buoc(*G), 'dap': '$%s$.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}
    if kieu == 'bang':
        q = r.choice([2, 3, 3, 4]); 
        if m ** (q * q) > 3 * 10 ** 7: return
        c4 = {2: 1, 3: 3, 4: 4}[q]; c2 = {2: 2, 3: 5, 4: 8}[q]; S = m ** (q * q) + 2 * m ** c4 + m ** c2; N = S // 4; assert S % 4 == 0
        if m ** (q * q) <= 20000:
            seen = set(); dem_ = 0
            for z in product(range(m), repeat=q * q):
                if z in seen: continue
                dem_ += 1; y = z
                for _ in range(4): seen.add(y); y = tuple(y[(q - 1 - j) * q + i] for i in range(q) for j in range(q))
            assert dem_ == N
        return {'de': 'Tô mỗi ô của bảng $%d\\times %d$ bằng một trong $%d$ màu. Hai cách tô là như nhau nếu xoay bảng thì trùng nhau. Hỏi có bao nhiêu cách tô khác nhau?' % (q, q, m), 'giai': buoc(('Các phép xoay', 'Có bốn phép xoay: $0^\\circ$, $90^\\circ$, $180^\\circ$, $270^\\circ$.'), ('Số cách tô không đổi', '- $0^\\circ$: $%d^{%d}=%s$ cách.\n- $90^\\circ$ và $270^\\circ$: %s được $%d$ chu trình, mỗi phép $%d^{%d}=%s$ cách.\n- $180^\\circ$: $%d$ chu trình, $%d^{%d}=%s$ cách.' % (m, q * q, so(m ** (q * q)), 'các ô chia thành từng nhóm bốn ô' + (' và ô ở tâm,' if q % 2 else ','), c4, m, c4, so(m ** c4), c2, m, c2, so(m ** c2))), ('Dùng bổ đề Burnside', '$\\dfrac{%s+2\\cdot %s+%s}4=%s$.' % (so(m ** (q * q)), so(m ** c4), so(m ** c2), so(N)))), 'dap': '$%s$.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}
    c = r.choice(['mat', 'dinh', 'tudien']); m = r.randint(2, 6)
    if c == 'tudien': S, D, ten = m ** 4 + 8 * m ** 2 + 3 * m ** 2, 12, 'mỗi mặt của một tứ diện đều'; tx = '- Phép đồng nhất: $%d^4=%s$.\n- $8$ phép xoay $\\pm120^\\circ$ quanh trục qua một đỉnh và tâm mặt đối diện: $2$ chu trình, mỗi phép $%d^2=%d$.\n- $3$ phép xoay $180^\\circ$ quanh trục qua trung điểm hai cạnh đối: $2$ chu trình, mỗi phép $%d^2=%d$.' % (m, so(m ** 4), m, m * m, m, m * m); tg = '%s+8\\cdot %d+3\\cdot %d' % (so(m ** 4), m * m, m * m)
    elif c == 'mat': S, D, ten = m ** 6 + 6 * m ** 3 + 3 * m ** 4 + 6 * m ** 3 + 8 * m ** 2, 24, 'mỗi mặt của một khối lập phương'; tx = '- Phép đồng nhất: $%d^6=%s$.\n- $6$ phép xoay $\\pm90^\\circ$ quanh trục qua tâm hai mặt đối: $3$ chu trình, mỗi phép $%d^3=%s$.\n- $3$ phép xoay $180^\\circ$ quanh trục đó: $4$ chu trình, mỗi phép $%d^4=%s$.\n- $6$ phép xoay $180^\\circ$ quanh trục qua trung điểm hai cạnh đối: $3$ chu trình, mỗi phép $%d^3=%s$.\n- $8$ phép xoay $\\pm120^\\circ$ quanh đường chéo: $2$ chu trình, mỗi phép $%d^2=%d$.' % (m, so(m ** 6), m, so(m ** 3), m, so(m ** 4), m, so(m ** 3), m, m * m); tg = '%s+6\\cdot %s+3\\cdot %s+6\\cdot %s+8\\cdot %d' % (so(m ** 6), so(m ** 3), so(m ** 4), so(m ** 3), m * m)
    else: S, D, ten = m ** 8 + 6 * m ** 2 + 3 * m ** 4 + 6 * m ** 4 + 8 * m ** 4, 24, 'mỗi đỉnh của một khối lập phương'; tx = '- Phép đồng nhất: $%d^8=%s$.\n- $6$ phép xoay $\\pm90^\\circ$ quanh trục qua tâm hai mặt đối: $2$ chu trình, mỗi phép $%d^2=%d$.\n- $3$ phép xoay $180^\\circ$ quanh trục đó, $6$ phép xoay $180^\\circ$ quanh trục qua trung điểm hai cạnh đối và $8$ phép xoay $\\pm120^\\circ$ quanh đường chéo: đều có $4$ chu trình, mỗi phép $%d^4=%s$.' % (m, so(m ** 8), m, m * m, m, so(m ** 4)); tg = '%s+6\\cdot %d+17\\cdot %s' % (so(m ** 8), m * m, so(m ** 4))
    N = S // D; assert S % D == 0
    # kiểm bằng sinh nhóm xoay
    DD = [(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]; quay = []
    for p in permutations(range(3)):
        for sg in product((1, -1), repeat=3):
            sgn = (1 if p in ((0, 1, 2), (1, 2, 0), (2, 0, 1)) else -1) * sg[0] * sg[1] * sg[2]
            if sgn == 1: quay.append((p, sg))
    ap = lambda g, v: tuple(g[1][i] * v[g[0][i]] for i in range(3)); V = {'mat': [tuple(s if i == j else 0 for j in range(3)) for i in range(3) for s in (1, -1)], 'dinh': DD, 'tudien': [v for v in DD if v[0] * v[1] * v[2] == 1]}[c]; tong = 0; Q = [g for g in quay if all(ap(g, v) in V for v in V)]; assert len(Q) == D
    for g in Q:
        con = set(V); ct = 0
        while con:
            v = con.pop(); ct += 1; u = ap(g, v)
            while u != v: con.discard(u); u = ap(g, u)
        tong += m ** ct
    assert tong == S
    return {'de': 'Tô %s bằng một trong $%d$ màu. Hai cách tô là như nhau nếu xoay khối thì trùng nhau. Hỏi có bao nhiêu cách tô khác nhau?' % (ten, m), 'giai': buoc(('Các phép xoay của khối và số cách tô không đổi', 'Có $%d$ phép xoay:\n%s' % (D, tx)), ('Dùng bổ đề Burnside', '$$\\dfrac{%s}{%d}=\\dfrac{%s}{%d}=%s.$$' % (tg, D, so(S), D, so(N)))), 'dap': '$%s$.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}

@dang('th', 'Đếm hình', 'dt+', n=40)
def demhinh(r, t):
    r"""- Hình chữ nhật có cạnh nằm trên lưới $a\times b$: chọn hai đường dọc, hai đường ngang, $C_{a+1}^2C_{b+1}^2$.
    - Hình vuông có cạnh nằm trên lưới: cộng theo cạnh $k$: $\sum_k(a-k+1)(b-k+1)$.
    - Tam giác, đa giác tạo bởi các điểm: chọn bộ điểm rồi trừ các bộ thẳng hàng.
    - Đa giác lồi $n$ đỉnh: $\dfrac{n(n-3)}2$ đường chéo; nếu không có ba đường chéo nào đồng quy bên trong thì chúng cắt nhau tại $C_n^4$ điểm trong (mỗi bốn đỉnh cho đúng một giao điểm), chia đa giác thành $1+C_n^2-n+C_n^4$ miền.
    - Tam giác có đỉnh là đỉnh của đa giác đều $n$ đỉnh: đếm theo độ dài các cung giữa ba đỉnh."""
    kieu = r.choice(['cn', 'cn2', 'vuong', 'tg', 'cheo', 'cheo2', 'daday', 'deu', 'deu', 'sl', 'dt'] if t > .25 else ['cn', 'vuong', 'tg', 'cheo', 'daday']); H = []; a, b = r.randint(3, 9), r.randint(3, 8); hd = lambda **d: None
    def ve(mau=None):
        h = Hinh('luoi', rong=min(5.2, .55 * a + .3)); h.chu = 'Lưới %d × %d' % (b, a)
        for x, y in mau or (): h.o_vuong(x, y, 35)
        return h.luoi(a, b)
    if kieu == 'cn': N = comb(a + 1, 2) * comb(b + 1, 2); assert N == sum(1 for x in range(a) for u in range(x + 1, a + 1) for y in range(b) for v in range(y + 1, b + 1)); de = 'Hình bên dưới là lưới gồm $%d$ hàng và $%d$ cột ô vuông. Hỏi có bao nhiêu hình chữ nhật có các cạnh nằm trên các đường kẻ của lưới?\n\n@@0' % (b, a); H = [ve()]; G = [('Chọn các đường chứa cạnh', 'Có $%d$ đường dọc và $%d$ đường ngang. Mỗi hình chữ nhật ứng với một cách chọn hai đường dọc và hai đường ngang.' % (a + 1, b + 1)), ('Kết quả', '$%s\\cdot %s=%d\\cdot %d=%d$.' % (C_(a + 1, 2), C_(b + 1, 2), comb(a + 1, 2), comb(b + 1, 2), N))]
    elif kieu == 'cn2':
        x, y = r.randrange(a), r.randrange(b); c = r.choice(['co', 'khong']); p = (x + 1) * (a - x); q = (y + 1) * (b - y); T = comb(a + 1, 2) * comb(b + 1, 2); N = p * q if c == 'co' else T - p * q; assert p * q == sum(1 for i in range(a) for u in range(i + 1, a + 1) for j in range(b) for v in range(j + 1, b + 1) if i <= x < u and j <= y < v)
        de = 'Trong lưới gồm $%d$ hàng và $%d$ cột ô vuông có một ô được tô màu như hình. Hỏi có bao nhiêu hình chữ nhật có các cạnh nằm trên các đường kẻ của lưới mà %schứa ô được tô?\n\n@@0' % (b, a, '' if c == 'co' else 'không '); H = [ve([(x, y)])]
        G = [('Hình chữ nhật chứa ô được tô', 'Cạnh trái nằm ở một trong $%d$ đường dọc bên trái ô, cạnh phải ở một trong $%d$ đường bên phải; cạnh dưới có $%d$ cách, cạnh trên có $%d$ cách. Số hình là $%d\\cdot %d\\cdot %d\\cdot %d=%d$.' % (x + 1, a - x, y + 1, b - y, x + 1, a - x, y + 1, b - y, p * q))] + ([('Lấy phần bù', 'Tất cả có $%s\\cdot %s=%d$ hình chữ nhật, nên còn $%d-%d=%d$ hình.' % (C_(a + 1, 2), C_(b + 1, 2), T, T, p * q, N))] if c != 'co' else []); return {'de': de, 'giai': buoc(*G), 'dap': '$%d$.' % N, 'may': {'hoi': 'Số hình', 'dap': [N]}, 'hinh': H, 'khoa': str((a, b, x, y, c))}
    elif kieu == 'vuong':
        m = min(a, b); xien = r.random() < .4 and m <= 6; Dg = [(k, (a - k + 1) * (b - k + 1)) for k in range(1, m + 1)]; N = sum((k if xien else 1) * v for k, v in Dg); L = [(x, y) for x in range(a + 1) for y in range(b + 1)]; SL = set(L)
        dem_ = sum(1 for (x, y) in L for dx in range(1, a + 1) for dy in range(0, b + 1) if (xien or dy == 0) and all(z in SL for z in ((x + dx, y + dy), (x + dx - dy, y + dy + dx), (x - dy, y + dx)))); assert dem_ == N
        de = ('Cho lưới gồm $%d$ hàng và $%d$ cột ô vuông. Hỏi có bao nhiêu hình vuông có các cạnh nằm trên các đường kẻ của lưới?\n\n@@0' if not xien else 'Cho lưới gồm $%d$ hàng và $%d$ cột ô vuông. Hỏi có bao nhiêu hình vuông có bốn đỉnh là đỉnh của các ô (cạnh có thể nằm xiên)?\n\n@@0') % (b, a); H = [ve()]
        G = [('Đếm theo cạnh $k$', 'Hình vuông cạnh $k$ có cạnh nằm trên lưới có $(%d-k)(%d-k)$ vị trí.\n%s' % (a + 1, b + 1, '\n'.join('- $k=%d$: $%d\\cdot %d=%d$.' % (k, a - k + 1, b - k + 1, v) for k, v in Dg)))]
        if xien: G.append(('Tính cả hình vuông xiên', 'Mỗi hình vuông xiên nội tiếp đúng một hình vuông cạnh $k$ nằm trên lưới. Trong mỗi hình vuông cạnh $k$ có đúng $k$ hình vuông nội tiếp có đỉnh ở nút lưới (kể cả chính nó), ứng với vị trí của đỉnh trên một cạnh.')); G.append(('Kết quả', '$%s=%d$.' % ('+'.join('%d\\cdot %d' % (k, v) if k > 1 else str(v) for k, v in Dg), N)))
        else: G.append(('Kết quả', '$%s=%d$.' % ('+'.join(str(v) for _, v in Dg), N)))
    elif kieu == 'tg':
        p, q = r.randint(3, 9), r.randint(3, 9); c = r.choice(['tg', 'ht']); 
        if c == 'tg': N = comb(p, 2) * q + p * comb(q, 2); de = 'Cho hai đường thẳng song song. Trên đường thứ nhất lấy $%d$ điểm, trên đường thứ hai lấy $%d$ điểm. Hỏi có bao nhiêu tam giác có đỉnh là các điểm đã cho?' % (p, q); G = [('Chia trường hợp', '- Hai đỉnh trên đường thứ nhất: $%s\\cdot %d=%d$.\n- Hai đỉnh trên đường thứ hai: $%d\\cdot %s=%d$.' % (C_(p, 2), q, comb(p, 2) * q, p, C_(q, 2), p * comb(q, 2))), ('Kết quả', '$%d+%d=%d$.' % (comb(p, 2) * q, p * comb(q, 2), N))]; assert N == comb(p + q, 3) - comb(p, 3) - comb(q, 3)
        else: N = comb(p, 2) * comb(q, 2); de = 'Cho hai họ đường thẳng: họ thứ nhất gồm $%d$ đường song song với nhau, họ thứ hai gồm $%d$ đường song song với nhau và cắt họ thứ nhất. Hỏi có bao nhiêu hình bình hành được tạo thành?' % (p, q); G = [('Chọn các đường chứa cạnh', 'Hai đường của họ thứ nhất: $%s=%d$ cách. Hai đường của họ thứ hai: $%s=%d$ cách.' % (C_(p, 2), comb(p, 2), C_(q, 2), comb(q, 2))), ('Kết quả', '$%d\\cdot %d=%d$.' % (comb(p, 2), comb(q, 2), N))]
    elif kieu == 'daday':
        n = r.randint(9, 20); k = r.randint(4, n - 3); c = r.choice(['duong', 'tg']); 
        if c == 'duong': N = comb(n, 2) - comb(k, 2) + 1; de = 'Cho $%d$ điểm trong mặt phẳng, trong đó có đúng $%d$ điểm thẳng hàng, ngoài ra không có ba điểm nào khác thẳng hàng. Hỏi có bao nhiêu đường thẳng đi qua ít nhất hai điểm đã cho?' % (n, k); G = [('Đếm số cặp điểm', '$%s$ cặp.' % vc(n, 2)), ('Trừ phần trùng nhau', '$%d$ điểm thẳng hàng có $%s$ cặp nhưng chỉ xác định một đường.' % (k, vc(k, 2))), ('Kết quả', '$%d-%d+1=%d$.' % (comb(n, 2), comb(k, 2), N))]
        else: N = comb(n, 3) - comb(k, 3); de = 'Cho $%d$ điểm trong mặt phẳng, trong đó có đúng $%d$ điểm thẳng hàng, ngoài ra không có ba điểm nào khác thẳng hàng. Hỏi có bao nhiêu tam giác có đỉnh là các điểm đã cho?' % (n, k); G = [('Đếm số bộ ba điểm', '$%s$ bộ.' % vc(n, 3)), ('Trừ các bộ thẳng hàng', '$%s$ bộ.' % vc(k, 3)), ('Kết quả', '$%d-%d=%d$.' % (comb(n, 3), comb(k, 3), N))]
    elif kieu == 'cheo':
        n = r.randint(6, 25); c = r.choice(['so', 'giao', 'nguoc']); 
        if c == 'so': N = n * (n - 3) // 2; de = 'Một đa giác lồi có $%d$ đỉnh. Hỏi đa giác có bao nhiêu đường chéo?' % n; G = [('Đếm', 'Có $%s$ đoạn nối hai đỉnh, trong đó $%d$ đoạn là cạnh: $%d-%d=%d$.' % (vc(n, 2), n, comb(n, 2), n, N))]
        elif c == 'giao': N = comb(n, 4); de = 'Cho đa giác lồi $%d$ đỉnh, không có ba đường chéo nào đồng quy tại một điểm bên trong. Hỏi các đường chéo cắt nhau tại bao nhiêu điểm nằm bên trong đa giác?' % n; G = [('Ứng mỗi giao điểm với bốn đỉnh', 'Mỗi giao điểm trong là giao của đúng hai đường chéo, bốn đầu mút của chúng là bốn đỉnh. Ngược lại, bốn đỉnh tạo thành một tứ giác lồi, có đúng một giao điểm của hai đường chéo.'), ('Kết quả', '$%s$.' % vc(n, 4))]
        else: k = n * (n - 3) // 2; N = n; de = 'Một đa giác lồi có $%d$ đường chéo. Hỏi đa giác có bao nhiêu đỉnh?' % k; G = [('Lập phương trình', 'Gọi số đỉnh là $n\\ge 3$: $\\dfrac{n(n-3)}2=%d\\Leftrightarrow n^2-3n-%d=0$.' % (k, 2 * k)), ('Giải', '$n=%d$ hoặc $n=%d$ (loại).' % (n, 3 - n))]
    elif kieu == 'cheo2':
        n = r.randint(5, 14); N = 1 + comb(n, 2) - n + comb(n, 4); de = 'Cho đa giác lồi $%d$ đỉnh, không có ba đường chéo nào đồng quy tại một điểm bên trong. Hỏi các đường chéo chia đa giác thành bao nhiêu miền?' % n; d = n * (n - 3) // 2; G = [('Số miền tăng thêm khi vẽ từng đường chéo', 'Vẽ lần lượt các đường chéo. Đường chéo mới bị các đường đã vẽ cắt tại $s$ điểm trong thì chia thành $s+1$ đoạn, mỗi đoạn cắt một miền thành hai, nên số miền tăng thêm $s+1$.'), ('Cộng lại', 'Tổng số miền bằng $1+(\\text{số đường chéo})+(\\text{số giao điểm trong})$, vì mỗi giao điểm được tính đúng một lần, khi vẽ đường chéo thứ hai đi qua nó.'), ('Kết quả', 'Có $\\dfrac{%d\\cdot %d}2=%d$ đường chéo và $%s$ giao điểm. Số miền: $1+%d+%d=%d$.' % (n, n - 3, d, vc(n, 4), d, comb(n, 4), N))]
    elif kieu == 'deu':
        n = r.randrange(6, 31, 2) if r.random() < .8 else r.randint(6, 30); c = r.choice(['vuong', 'tu', 'nhon', 'can', 'cn', 'khongcanh']); S = list(combinations(range(n), 3)); cg_ = lambda z: sorted((z[1] - z[0], z[2] - z[1], n - z[2] + z[0])); mo = 'Cho đa giác đều $%d$ đỉnh nội tiếp đường tròn $(O)$. ' % n; h = n // 2
        if c in ('vuong', 'cn') and n % 2: return
        if c == 'vuong': N = h * (n - 2); de = mo + 'Hỏi có bao nhiêu tam giác vuông có ba đỉnh là đỉnh của đa giác?'; assert N == sum(max(cg_(z)) * 2 == n for z in S); G = [('Tam giác vuông có cạnh huyền là đường kính', 'Đa giác có $%d$ đường kính nối hai đỉnh đối nhau. Đỉnh góc vuông là một trong $%d$ đỉnh còn lại.' % (h, n - 2)), ('Kết quả', '$%d\\cdot %d=%d$.' % (h, n - 2, N))]
        elif c == 'cn': N = comb(h, 2); de = mo + 'Hỏi có bao nhiêu hình chữ nhật có bốn đỉnh là đỉnh của đa giác?'; G = [('Hai đường chéo là hai đường kính', 'Hình chữ nhật nội tiếp có hai đường chéo là đường kính, và hai đường kính khác nhau luôn cho một hình chữ nhật.'), ('Kết quả', 'Có $%d$ đường kính: $%s$.' % (h, vc(h, 2)))]
        elif c in ('tu', 'nhon'):
            q = (n - 1) // 2 if n % 2 else h - 1; tu = n * comb(q, 2); vu = h * (n - 2) if n % 2 == 0 else 0; T = comb(n, 3); assert tu == sum(max(cg_(z)) * 2 > n for z in S); N = tu if c == 'tu' else T - tu - vu; assert c == 'tu' or N == sum(max(cg_(z)) * 2 < n for z in S)
            de = mo + 'Hỏi có bao nhiêu tam giác %s có ba đỉnh là đỉnh của đa giác?' % ('tù' if c == 'tu' else 'nhọn'); G = [('Đếm tam giác tù', 'Tam giác tù có ba đỉnh nằm trên một nửa đường tròn (không chứa hai đầu một đường kính). Gọi $A$ là đỉnh đầu tiên theo chiều kim đồng hồ: có $%d$ cách. Hai đỉnh còn lại nằm trong $%d$ đỉnh tiếp theo: $%s$ cách. Có $%d\\cdot %d=%d$ tam giác tù.' % (n, q, vc(q, 2), n, comb(q, 2), tu))]
            if c == 'nhon': G += ([('Đếm tam giác vuông', 'Cạnh huyền là một trong $%d$ đường kính, đỉnh góc vuông có $%d$ cách: $%d$ tam giác.' % (h, n - 2, vu))] if vu else [('Tam giác vuông', 'Vì $%d$ lẻ nên không có hai đỉnh đối nhau, không có tam giác vuông.' % n)]) + [('Lấy phần bù', '$%s-%d%s=%d-%d%s=%d$.' % (C_(n, 3), tu, '-%d' % vu if vu else '', T, tu, '-%d' % vu if vu else '', N))]
        elif c == 'can':
            q = (n - 1) // 2; e = n // 3 if n % 3 == 0 else 0; N = n * q - 2 * e; assert N == sum(len(set(cg_(z))) < 3 for z in S); de = mo + 'Hỏi có bao nhiêu tam giác cân (kể cả đều) có ba đỉnh là đỉnh của đa giác?'; G = [('Đếm theo đỉnh cân', 'Với mỗi đỉnh $A$, hai đỉnh đáy đối xứng nhau qua $OA$: có $%d$ cặp. Được $%d\\cdot %d=%d$ cách tính.' % (q, n, q, n * q)), ('Trừ phần tính trùng', ('Tam giác đều được tính ba lần. Có $\\dfrac{%d}3=%d$ tam giác đều, nên phải trừ đi $2\\cdot %d=%d$.' % (n, e, e, 2 * e)) if e else '$%d$ không chia hết cho $3$ nên không có tam giác đều, mỗi tam giác cân được tính đúng một lần.' % n), ('Kết quả', '$%s%d$.' % ('%d-%d=' % (n * q, 2 * e) if e else '', N))]
        else: N = n * (n - 4) * (n - 5) // 6; assert N == sum(min(cg_(z)) > 1 for z in S); de = mo + 'Hỏi có bao nhiêu tam giác có ba đỉnh là đỉnh của đa giác mà không cạnh nào là cạnh của đa giác?'; G = [('Tất cả các tam giác', '$%s$.' % vc(n, 3)), ('Tam giác có đúng hai cạnh là cạnh đa giác', 'Ba đỉnh liên tiếp: $%d$ tam giác.' % n), ('Tam giác có đúng một cạnh là cạnh đa giác', 'Chọn cạnh $%d$ cách, đỉnh thứ ba không kề với hai đầu cạnh đó: $%d-4=%d$ cách. Có $%d$ tam giác.' % (n, n, n - 4, n * (n - 4))), ('Kết quả', '$%d-%d-%d=%d$.' % (comb(n, 3), n, n * (n - 4), N))]
    elif kieu == 'sl':
        n = r.randint(4, 30); c = r.choice(['duong', 'tron', 'doi']); 
        if c == 'duong': N = 1 + n + comb(n, 2); de = 'Trên mặt phẳng có $%d$ đường thẳng, đôi một cắt nhau và không có ba đường nào đồng quy. Hỏi chúng chia mặt phẳng thành bao nhiêu miền?' % n; G = [('Hệ thức truy hồi', 'Đường thứ $k$ bị $k-1$ đường trước cắt tại $k-1$ điểm khác nhau, chia thành $k$ phần, mỗi phần cắt một miền thành hai. Do đó $S_k=S_{k-1}+k$, $S_0=1$.'), ('Cộng lại', '$S_{%d}=1+(1+2+\\cdots+%d)=1+\\dfrac{%d\\cdot %d}2=%d$.' % (n, n, n, n + 1, N))]
        elif c == 'tron': N = n * (n - 1) + 2; de = 'Trên mặt phẳng có $%d$ đường tròn, hai đường bất kì cắt nhau tại hai điểm và không có ba đường nào cùng đi qua một điểm. Hỏi chúng chia mặt phẳng thành bao nhiêu miền?' % n; G = [('Hệ thức truy hồi', 'Đường tròn thứ $k$ ($k\\ge 2$) bị $k-1$ đường trước cắt tại $2(k-1)$ điểm, chia thành $2(k-1)$ cung, mỗi cung cắt một miền thành hai. Do đó $S_k=S_{k-1}+2(k-1)$, $S_1=2$.'), ('Cộng lại', '$S_{%d}=2+2(1+2+\\cdots+%d)=2+%d\\cdot %d=%d$.' % (n, n - 1, n, n - 1, N))]
        else: k = r.randint(2, n - 2); N = 1 + n + comb(n, 2) - comb(k, 2); de = 'Trên mặt phẳng có $%d$ đường thẳng, trong đó có đúng $%d$ đường song song với nhau, ngoài ra không có hai đường nào khác song song và không có ba đường nào đồng quy. Hỏi chúng chia mặt phẳng thành bao nhiêu miền?' % (n, k); G = [('Công thức chung', 'Khi vẽ thêm một đường thẳng, số miền tăng thêm bằng số giao điểm trên đường đó cộng $1$. Cộng lại, số miền bằng $1+(\\text{số đường})+(\\text{số giao điểm})$.'), ('Số giao điểm', '$%s-%s=%d-%d=%d$ (trừ các cặp song song).' % (C_(n, 2), C_(k, 2), comb(n, 2), comb(k, 2), comb(n, 2) - comb(k, 2))), ('Kết quả', '$1+%d+%d=%d$.' % (n, comb(n, 2) - comb(k, 2), N))]
    else:
        n = r.randint(3, 12); N = n * (n + 2) * (2 * n + 1) // 8; xuoi = n * (n + 1) * (n + 2) // 6; nguoc = N - xuoi; assert nguoc == sum(comb(n - 2 * k + 2, 2) for k in range(1, n // 2 + 1)); de = 'Chia mỗi cạnh của một tam giác đều thành $%d$ phần bằng nhau, rồi kẻ các đường thẳng qua các điểm chia và song song với các cạnh. Hỏi trong hình có tất cả bao nhiêu tam giác đều?\n\n@@0' % n; h = Hinh('tg', rong=4.2); w = cmath.exp(1j * math.pi / 3); h.chu = 'Tam giác đều chia %d phần mỗi cạnh' % n
        for i in range(n): h.doan(i * w, i * w + (n - i), day=.5); h.doan(complex(i), i + (n - i) * w, day=.5); h.doan(complex(n - i), (n - i) * w, day=.5)
        H = [h]; G = [('Tam giác cùng chiều với tam giác lớn', 'Có cạnh $k$ ($1\\le k\\le %d$): $1+2+\\cdots+(%d-k)=C_{%d-k}^2$ tam giác. Tổng cộng $C_{%d}^2+\\cdots+C_2^2=%s$.' % (n, n + 1, n + 2, n + 1, vc(n + 2, 3))), ('Tam giác ngược chiều', 'Có cạnh $k$ thì phải có $2k\\le %d$, và có $C_{%d-2k}^2$ tam giác: $%s=%d$.' % (n, n + 2, '+'.join(C_(n + 2 - 2 * k, 2) for k in range(1, n // 2 + 1)), nguoc)), ('Kết quả', '$%d+%d=%d$.' % (xuoi, nguoc, N))]
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$.' % so(N), 'may': {'hoi': 'Kết quả', 'dap': [N]}, 'hinh': H}
