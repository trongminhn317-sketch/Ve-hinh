# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Tổ hợp, phần 2: lưới, truy hồi, tổng tổ hợp, đếm nghiệm, đếm theo số dư."""
from khung import *
from itertools import permutations, combinations, product
from math import comb, perm, factorial as gth
from functools import lru_cache

def tongs(L): return '+'.join(so(x) for x in L)

@dang('th', 'Đường đi trên lưới ô vuông', 'dt+', n=44)
def luoi(r, t):
    r"""Đường đi từ $(0;0)$ đến $(a;b)$, mỗi bước sang phải hoặc lên trên một đơn vị, ứng với một dãy gồm $a$ chữ P và $b$ chữ L, nên có $C_{a+b}^{a}$ đường.

    - Bắt buộc qua điểm $C$: nhân số đường từ $A$ đến $C$ với số đường từ $C$ đến $B$.
    - Không được qua $C$: lấy phần bù; nhiều điểm cấm thì dùng bù trừ.
    - Không vượt lên trên đường chéo $y=x$ (với $a\ge b$): số đường vi phạm bằng số đường từ $(-1;1)$ đến $(a;b)$ (đối xứng đoạn đầu qua đường thẳng $y=x+1$), nên kết quả là $C_{a+b}^{b}-C_{a+b}^{b-1}$."""
    a, b = r.randint(4, 9), r.randint(3, 7); kieu = r.choice(['qua', 'tranh', 'canh', 'tranh2', 'cheo', 'phieu', 'phieu2'] if t > .3 else ['qua', 'tranh', 'qua', 'canh']); f = lambda x, y: comb(x + y, x) if x >= 0 and y >= 0 else 0
    def dem(cam=(), canh=None, dk=None):
        T = {}
        for x in range(a + 1):
            for y in range(b + 1):
                if (x, y) in cam or dk and not dk(x, y): T[x, y] = 0
                elif x + y == 0: T[x, y] = 1
                else: T[x, y] = (T[x - 1, y] if x and canh != (x - 1, y) else 0) + (T[x, y - 1] if y else 0)
        return T[a, b]
    def ve(**diem):
        h = Hinh('luoi', rong=min(6.4, .62 * a + .6)); h.chu = 'Lưới ô vuông %d × %d' % (a, b)
        for x in range(a + 1): h.doan(x, x + b * 1j, day=.35)
        for y in range(b + 1): h.doan(y * 1j, a + y * 1j, day=.35)
        if kieu == 'cheo': h.doan(0, min(a, b) * (1 + 1j), 'dut', .9)
        if kieu == 'canh': h.doan(complex(*C), complex(C[0] + 1, C[1]), 'dam', 1.6)
        h.diem(A=(0, 225), B=(a + b * 1j, 45), **diem); return h
    C = (r.randint(1, a - 1), r.randint(1, b - 1)); mo = 'Trên lưới ô vuông, một người đi từ $A(0;0)$ đến $B(%d;%d)$, mỗi bước đi sang phải hoặc lên trên một đơn vị.' % (a, b); T = f(a, b); H = None
    if kieu == 'qua':
        p, q = f(*C), f(a - C[0], b - C[1]); N = p * q; assert N == T - dem(cam=[C]); de = mo + ' Có bao nhiêu đường đi qua điểm $C(%d;%d)$?\n\n@@0' % C; H = ve(C=(complex(*C), 135))
        G = [('Từ $A$ đến $C$', 'Gồm $%d$ bước sang phải và $%d$ bước lên trên: $%s$ đường.' % (*C, vc(sum(C), C[0]))), ('Từ $C$ đến $B$', 'Gồm $%d$ bước sang phải và $%d$ bước lên trên: $%s$ đường.' % (a - C[0], b - C[1], vc(a + b - sum(C), a - C[0]))), ('Kết quả', '$%s\\cdot %s=%s$.' % (so(p), so(q), so(N)))]
    elif kieu == 'tranh':
        p, q = f(*C), f(a - C[0], b - C[1]); N = T - p * q; assert N == dem(cam=[C]); de = mo + ' Có bao nhiêu đường đi không qua điểm $C(%d;%d)$?\n\n@@0' % C; H = ve(C=(complex(*C), 135))
        G = [('Tổng số đường đi', '$%s$.' % vc(a + b, a)), ('Số đường qua $C$', '$%s\\cdot %s=%s\\cdot %s=%s$.' % (C_(sum(C), C[0]), C_(a + b - sum(C), a - C[0]), so(p), so(q), so(p * q))), ('Kết quả', '$%s-%s=%s$.' % (so(T), so(p * q), so(N)))]
    elif kieu == 'canh':
        D = (C[0] + 1, C[1]); p, q = f(*C), f(a - D[0], b - D[1]); N = T - p * q; assert N == dem(canh=C); de = mo + ' Đoạn đường từ $C(%d;%d)$ đến $D(%d;%d)$ đang sửa, không đi được (vẫn được đi qua $C$ hoặc $D$ theo hướng khác). Có bao nhiêu đường đi?\n\n@@0' % (C + D); H = ve(C=(complex(*C), 135), D=(complex(*D), 45))
        G = [('Tổng số đường đi', '$%s$.' % vc(a + b, a)), ('Số đường chứa đoạn $CD$', 'Đi từ $A$ đến $C$, qua đoạn $CD$, rồi từ $D$ đến $B$: $%s\\cdot %s=%s\\cdot %s=%s$.' % (C_(sum(C), C[0]), C_(a + b - sum(D), a - D[0]), so(p), so(q), so(p * q))), ('Kết quả', '$%s-%s=%s$.' % (so(T), so(p * q), so(N)))]
    elif kieu == 'tranh2':
        D = (r.randint(C[0], a), r.randint(C[1], b))
        if D in (C, (a, b)): return
        p, q = f(*C) * f(a - C[0], b - C[1]), f(*D) * f(a - D[0], b - D[1]); s = f(*C) * f(D[0] - C[0], D[1] - C[1]) * f(a - D[0], b - D[1]); N = T - p - q + s; assert N == dem(cam=[C, D]); de = mo + ' Có bao nhiêu đường đi không qua điểm nào trong hai điểm $C(%d;%d)$, $D(%d;%d)$?\n\n@@0' % (C + D); H = ve(C=(complex(*C), 135), D=(complex(*D), 135))
        nh = lambda *z: '\\cdot '.join(so(f(*x)) for x in z)
        G = [('Tổng số đường đi', '$%s$.' % vc(a + b, a)), ('Đếm các đường vi phạm', '- Qua $C$: $%s=%s$.\n- Qua $D$: $%s=%s$.\n- Qua cả $C$ và $D$: $%s=%s$.' % (nh(C, (a - C[0], b - C[1])), so(p), nh(D, (a - D[0], b - D[1])), so(q), nh(C, (D[0] - C[0], D[1] - C[1]), (a - D[0], b - D[1])), so(s))), ('Bù trừ', '$%s-%s-%s+%s=%s$.' % (so(T), so(p), so(q), so(s), so(N)))]
    elif kieu == 'cheo':
        if a < b: a, b = b, a
        N = comb(a + b, b) - comb(a + b, b - 1); assert N == dem(dk=lambda x, y: y <= x); de = 'Trên lưới ô vuông, một người đi từ $A(0;0)$ đến $B(%d;%d)$, mỗi bước đi sang phải hoặc lên trên một đơn vị. Có bao nhiêu đường đi không vượt lên phía trên đường thẳng $y=x$?\n\n@@0' % (a, b); H = ve()
        G = [('Tổng số đường đi', '$%s$.' % vc(a + b, b)), ('Đếm đường vi phạm', 'Đường vi phạm phải chạm đường thẳng $y=x+1$. Xét điểm chạm đầu tiên và lấy đối xứng đoạn đường trước nó qua $y=x+1$: điểm $A(0;0)$ thành $A\'(-1;1)$. Ta được một song ánh giữa các đường vi phạm và mọi đường đi từ $A\'$ đến $B$ (vì $A\'$, $B$ nằm khác phía đối với $y=x+1$, đường nào cũng phải cắt). Từ $A\'$ đến $B$ có $%d$ bước sang phải, $%d$ bước lên trên: $%s$ đường.' % (a + 1, b - 1, vc(a + b, b - 1))), ('Kết quả', '$%s-%s=%s$.' % (so(comb(a + b, b)), so(comb(a + b, b - 1)), so(N)))]
    else:
        a, b = r.randint(5, 10), r.randint(3, 8)
        if a <= b: return
        ngat = kieu == 'phieu2'; N = comb(a + b - 1, b) - comb(a + b - 1, b - 1) if ngat else comb(a + b, b) - comb(a + b, b - 1); assert N == dem(dk=lambda x, y: x + y == 0 or (y < x if ngat else y <= x)); ten = r.choice([('An', 'Bình'), ('ứng cử viên A', 'ứng cử viên B'), ('đội Xanh', 'đội Đỏ')]); T1 = ten[0][0].upper() + ten[0][1:]
        de = '%s được $%d$ phiếu, %s được $%d$ phiếu. Có bao nhiêu thứ tự kiểm phiếu (chỉ quan tâm mỗi phiếu bầu cho ai) sao cho trong suốt quá trình kiểm, %s luôn %s %s?' % (T1, a, ten[1], b, ten[0], 'nhiều phiếu hơn hẳn' if ngat else 'không ít phiếu hơn', ten[1])
        G = [('Quy về đường đi trên lưới', 'Mỗi phiếu cho %s là một bước sang phải, mỗi phiếu cho %s là một bước lên trên. Ta đếm đường đi từ $(0;0)$ đến $(%d;%d)$ sao cho %s.' % (ten[0], ten[1], a, b, 'sau bước đầu luôn có $y<x$' if ngat else 'luôn có $y\\le x$'))]
        if ngat: G += [('Bước đầu tiên', 'Bước đầu phải sang phải, đến $(1;0)$. Sau đó đường không được chạm đường thẳng $y=x$. Từ $(1;0)$ đến $(%d;%d)$ có $%s$ đường.' % (a, b, vc(a + b - 1, b))), ('Đếm đường vi phạm', 'Đối xứng đoạn trước lần chạm đầu tiên qua $y=x$: điểm $(1;0)$ thành $(0;1)$. Số đường vi phạm bằng số đường từ $(0;1)$ đến $(%d;%d)$: $%s$.' % (a, b, vc(a + b - 1, b - 1))), ('Kết quả', '$%s-%s=%s$.' % (so(comb(a + b - 1, b)), so(comb(a + b - 1, b - 1)), so(N)))]
        else: G += [('Tổng số đường đi', '$%s$.' % vc(a + b, b)), ('Đếm đường vi phạm', 'Đường vi phạm chạm đường thẳng $y=x+1$. Đối xứng đoạn trước lần chạm đầu tiên qua đường thẳng này, điểm $(0;0)$ thành $(-1;1)$. Số đường vi phạm bằng số đường từ $(-1;1)$ đến $(%d;%d)$: $%s$.' % (a, b, vc(a + b, b - 1))), ('Kết quả', '$%s-%s=%s$.' % (so(comb(a + b, b)), so(comb(a + b, b - 1)), so(N)))]
        return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ thứ tự.' % so(N), 'may': {'hoi': 'Số thứ tự', 'dap': [N]}}
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ đường đi.' % so(N), 'may': {'hoi': 'Số đường đi', 'dap': [N]}, 'hinh': [H]}

@lru_cache(None)
def _vet(m, n, ten, *z):
    """đếm xâu độ dài n trên bảng chữ 0..m-1 bằng vét cạn"""
    f = {'s': lambda w: all(not (x < z[0] and y < z[0]) for x, y in zip(w, w[1:])), '3': lambda w: all(not (x == y == u == 0) for x, y, u in zip(w, w[1:], w[2:])), 'c': lambda w: w.count(0) % 2 == 0, 'v': lambda w: all(x != y for x, y in zip(w, w[1:] + w[:1])), '1': lambda w: all(abs(x - y) <= 1 for x, y in zip(w, w[1:])), 'ab': lambda w: all(not (x == 0 and y == 1) for x, y in zip(w, w[1:]))}[ten]
    return sum(1 for w in product(range(m), repeat=n) if f(w))

@dang('th', 'Đếm xâu kí tự bằng hệ thức truy hồi', 'tinh', n=44)
def xau(r, t):
    r"""1. Gọi $a_n$ là số xâu độ dài $n$ thoả mãn đề bài.
    2. Xét chữ cuối cùng (hoặc vài chữ cuối). Bỏ phần cuối đi phải còn lại một xâu thoả mãn, ngắn hơn, và ngược lại mỗi xâu ngắn hơn ghép thêm được đúng bao nhiêu cách.
    3. Nếu không ghép trực tiếp được, đặt thêm ẩn phụ (số xâu kết thúc bằng một chữ xác định) hoặc đếm phần bù: tổng số cách ghép trừ số cách vi phạm.
    4. Tính các giá trị đầu bằng tay, rồi tính dần đến $n$ cần tìm."""
    k = r.choice(['s', 's', 's', 'ab', '3', 'c', 'v', 'v', '1'] if t > .2 else ['s', 's', 'v', 'ab']); n = r.randint(6, 9 + int(3 * t))
    if k in ('s', 'c', '3', 'ab'): m = r.randint(2, 5)
    elif k == 'v': m = r.randint(3, 6)
    else: m = 3
    chu = 'ABCDEF'[:m]; bc = r.random() < .5
    if k == 's':
        s = r.randint(1, m - 1); a = [1, m, m * m - s * s]; [a.append((m - s) * a[-1] + s * (m - s) * a[-2]) for _ in range(n)]; dau = [a[1], a[2]]
        ds = ' hoặc '.join(chu[:s]) if s > 1 else chu[0]
        if s == 1 and bc:
            mon = {2: 'chạy bộ, nghỉ', 3: 'bơi, chạy bộ, đạp xe', 4: 'bơi, chạy bộ, đạp xe, cầu lông', 5: 'bơi, chạy bộ, đạp xe, cầu lông, bóng bàn'}[m]; dau_ = mon.split(',')[0]
            de = 'Lập kế hoạch cho $%d$ ngày, mỗi ngày chọn đúng một việc trong $%d$ việc: %s. Có bao nhiêu kế hoạch mà không có hai ngày liên tiếp nào cùng chọn "%s"?' % (n, m, mon, dau_); X = 'kế hoạch'; ki = '"%s"' % dau_; cuoi = 'ngày cuối'
        else: de = 'Xét các xâu gồm $%d$ chữ cái, mỗi chữ cái thuộc $\\{%s\\}$. Có bao nhiêu xâu mà không có hai chữ cái đứng liền nhau nào cùng thuộc $\\{%s\\}$?' % (n, ';'.join(chu), ';'.join(chu[:s])) if s > 1 else 'Có bao nhiêu xâu gồm $%d$ chữ cái thuộc $\\{%s\\}$ mà không có hai chữ A đứng liền nhau?' % (n, ';'.join(chu)); X = 'xâu'; ki = ds; cuoi = 'chữ cuối'
        G = [('Lập hệ thức', 'Gọi $a_n$ là số %s thoả mãn có độ dài $n$. Với $n\\ge 3$, xét %s.\n- %s khác %s: có $%d$ cách chọn, phần trước tuỳ ý thoả mãn, được $%sa_{n-1}$.\n- %s là %s: phần tử ngay trước phải khác %s. Hai vị trí cuối có $%d\\cdot %d$ cách, được $%sa_{n-2}$.\n%s' % (X, cuoi, cuoi.capitalize(), ki, m - s, '' if m - s == 1 else m - s, cuoi.capitalize(), ki, ki, m - s, s, '' if s * (m - s) == 1 else s * (m - s), hien('a_n=%s.' % da((m - s, 'a_{n-1}'), (s * (m - s), 'a_{n-2}')), 1))), ('Giá trị đầu', '$a_1=%d$, $a_2=%d^2-%s=%d$.' % (m, m, '%d^2' % s if s > 1 else '1', m * m - s * s))]
        for i in range(1, 6): assert a[i] == _vet(m, i, 's', s)
    elif k == 'ab':
        a = [1, m]; [a.append(m * a[-1] - a[-2]) for _ in range(n)]; de = 'Có bao nhiêu xâu gồm $%d$ chữ cái thuộc $\\{%s\\}$ mà không có chữ A nào đứng ngay trước chữ B?' % (n, ';'.join(chu))
        G = [('Lập hệ thức', 'Gọi $a_n$ là số xâu thoả mãn có độ dài $n$, quy ước $a_0=1$. Ghép thêm một chữ vào cuối xâu thoả mãn độ dài $n-1$: có $%da_{n-1}$ cách. Trong đó cách ghép vi phạm là những xâu tận cùng bằng AB; bỏ AB đi còn xâu thoả mãn độ dài $n-2$ bất kì, có $a_{n-2}$ cách. Vậy\n%s' % (m, hien('a_n=%da_{n-1}-a_{n-2}.' % m, 1))), ('Giá trị đầu', '$a_0=1$, $a_1=%d$.' % m)]
        for i in range(1, 6): assert a[i] == _vet(m, i, 'ab')
    elif k == '3':
        a = [1, m, m * m, m ** 3 - 1]; [a.append((m - 1) * (a[-1] + a[-2] + a[-3])) for _ in range(n)]; de = ('Tung một đồng xu $%d$ lần liên tiếp. Có bao nhiêu dãy kết quả không có ba lần sấp liên tiếp?' % n) if m == 2 and bc else 'Có bao nhiêu xâu gồm $%d$ chữ cái thuộc $\\{%s\\}$ mà không có ba chữ A đứng liền nhau?' % (n, ';'.join(chu)); A_ch = 'S (sấp)' if 'xu' in de else 'A'; hs = '' if m == 2 else m - 1
        G = [('Lập hệ thức', 'Gọi $a_n$ là số %s thoả mãn có độ dài $n$. Với $n\\ge 4$, xét số chữ %s ở cuối: $0$, $1$ hoặc $2$ chữ. Ngay trước các chữ này là một chữ khác %s ($%d$ cách), trước nữa là một %s thoả mãn bất kì. Vậy\n%s' % ('dãy' if 'xu' in de else 'xâu', A_ch, A_ch[0], m - 1, 'dãy' if 'xu' in de else 'xâu', hien('a_n=%s.' % ('a_{n-1}+a_{n-2}+a_{n-3}' if m == 2 else '%d(a_{n-1}+a_{n-2}+a_{n-3})' % (m - 1)), 1))), ('Giá trị đầu', '$a_1=%d$, $a_2=%d$, $a_3=%d^3-1=%d$.' % (m, m * m, m, m ** 3 - 1))]
        for i in range(1, 6): assert a[i] == _vet(m, i, '3')
    elif k == 'c':
        if m == 2: return
        a = [1, m - 1]; [a.append((m - 2) * a[-1] + m ** len(a[1:])) for _ in range(n)]
        for i in range(1, 6): assert a[i] == _vet(m, i, 'c') == (m ** i + (m - 2) ** i) // 2
        de = 'Có bao nhiêu xâu gồm $%d$ chữ cái thuộc $\\{%s\\}$ mà số chữ A là số chẵn (có thể bằng $0$)?' % (n, ';'.join(chu)); N = a[n]
        G = [('Lập hệ thức', 'Gọi $a_n$ là số xâu độ dài $n$ có số chữ A chẵn; số xâu còn lại (số chữ A lẻ) là $%d^n-a_n$. Xét chữ cuối:\n- Khác A: $%d$ cách, phần trước có số chữ A chẵn, được $%da_{n-1}$.\n- Là A: phần trước có số chữ A lẻ, được $%d^{n-1}-a_{n-1}$.\n%s' % (m, m - 1, m - 1, m, hien('a_n=%s+%d^{n-1}.' % (da((m - 2, 'a_{n-1}')), m), 1))), ('Tìm công thức', 'Đặt $b_n=a_n-\\dfrac{%d^n}2$, từ (1) có $b_n=%s$ và $b_1=%d-\\dfrac{%d}2=%s$. Suy ra $b_n=\\dfrac{%s}2$ và $a_n=\\dfrac{%d^n+%s}2$.' % (m, da((m - 2, 'b_{n-1}')), m - 1, m, ps(F(m - 2, 2)), '%d^n' % (m - 2) if m > 3 else '1', m, '%d^n' % (m - 2) if m > 3 else '1')), ('Kết quả', '$a_{%d}=\\dfrac{%s+%s}2=%s$.' % (n, so(m ** n), so((m - 2) ** n), so(N)))]
        return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ xâu.' % so(N), 'may': {'hoi': 'Số xâu', 'dap': [N]}}
    elif k == 'v':
        n = r.randint(5, 10); a = {2: m * (m - 1)}; 
        for i in range(3, n + 1): a[i] = m * (m - 1) ** (i - 1) - a[i - 1]
        for i in range(3, 7): assert i > n or m ** i > 50000 or a[i] == _vet(m, i, 'v')
        assert a[n] == (m - 1) ** n + (-1) ** n * (m - 1); de = r.choice(['Có bao nhiêu cách tô $%d$ đỉnh của một đa giác lồi $%d$ cạnh (các đỉnh phân biệt) bằng $%d$ màu sao cho hai đỉnh kề nhau luôn khác màu?' % (n, n, m), 'Một hình tròn chia thành $%d$ hình quạt đánh số từ $1$ đến $%d$. Có bao nhiêu cách tô mỗi hình quạt bằng một trong $%d$ màu sao cho hai hình quạt kề nhau luôn khác màu?' % (n, n, m)]); N = a[n]; vat = 'đỉnh' if 'đỉnh' in de else 'hình quạt'
        G = [('Lập hệ thức', 'Gọi $a_n$ là số cách tô với $n$ %s. Tô lần lượt từ %s thứ nhất, mỗi %s sau khác màu với cái ngay trước nó, chưa để ý đến cặp cuối và đầu: có $%d\\cdot %d^{n-1}$ cách. Trong đó:\n- %s cuối khác màu %s đầu: có $a_n$ cách.\n- %s cuối cùng màu %s đầu: gộp hai cái lại thành một, được cách tô với $n-1$ %s, có $a_{n-1}$ cách.\n%s' % (vat, vat, vat, m, m - 1, vat.capitalize(), vat, vat.capitalize(), vat, vat, hien('a_n=%d\\cdot %d^{n-1}-a_{n-1}\\quad(n\\ge 3).' % (m, m - 1), 1))), ('Giá trị đầu', '$a_2=%d\\cdot %d=%d$.' % (m, m - 1, a[2])), ('Tính dần', '%s.' % ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(3, n + 1)]))]
        return {'de': de, 'giai': buoc(*G, thu='Công thức tổng quát $a_n=%s+(-1)^n\\cdot %d$ cho $a_{%d}=%s$.' % ('%d^n' % (m - 1), m - 1, n, so(N))), 'dap': '$%s$ cách.' % so(N), 'may': {'hoi': 'Số cách tô', 'dap': [N]}}
    else:
        m = r.choice([3, 3, 4]); 
        if m == 3:
            a = [1, 3, 7]; [a.append(2 * a[-1] + a[-2]) for _ in range(n)]
            for i in range(1, 7): assert a[i] == _vet(3, i, '1')
            de = 'Có bao nhiêu dãy gồm $%d$ số thuộc $\\{1;2;3\\}$ mà hai số đứng liền nhau hơn kém nhau không quá $1$?' % n
            G = [('Lập hệ thức', 'Gọi $a_n$ là số dãy thoả mãn có độ dài $n$, $c_n$ là số dãy trong đó tận cùng bằng $2$. Sau số $2$ ghép được $3$ số, sau số $1$ hoặc $3$ ghép được $2$ số nên $a_{n+1}=2a_n+c_n$. Trước số $2$ cuối cùng có thể là số bất kì nên $c_n=a_{n-1}$. Vậy\n%s' % hien('a_{n+1}=2a_n+a_{n-1}.', 1)), ('Giá trị đầu', '$a_1=3$, $a_2=3^2-2=7$ (bỏ hai dãy $(1;3)$ và $(3;1)$).')]
        else:
            u, v = [2], [2]; 
            for _ in range(n): u.append(u[-1] + v[-1]); v.append(u[-2] + 2 * v[-1])
            a = [1] + [x + y for x, y in zip(u, v)]
            for i in range(1, 6): assert a[i] == _vet(4, i, '1')
            de = 'Có bao nhiêu dãy gồm $%d$ số thuộc $\\{1;2;3;4\\}$ mà hai số đứng liền nhau hơn kém nhau không quá $1$?' % n; N = a[n]
            G = [('Đặt ẩn phụ', 'Gọi $u_n$ là số dãy độ dài $n$ tận cùng bằng $1$ hoặc $4$, $v_n$ là số dãy tận cùng bằng $2$ hoặc $3$. Sau $1$ ghép được $1$, $2$; sau $2$ ghép được $1$, $2$, $3$ (tương tự với $4$ và $3$). Do đó\n%s' % hien('u_{n+1}=u_n+v_n,\\qquad v_{n+1}=u_n+2v_n.', 1)), ('Giá trị đầu', '$u_1=2$, $v_1=2$.'), ('Tính dần', bang([('n', list(range(1, n + 1))), ('u_n', u[:n]), ('v_n', v[:n])], 7)), ('Kết quả', '$a_{%d}=u_{%d}+v_{%d}=%s$.' % (n, n, n, so(N)))]
            return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ dãy.' % so(N), 'may': {'hoi': 'Số dãy', 'dap': [N]}}
    N = a[n]; G.append(('Tính dần theo (1)', '%s.' % ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(2 if k == 'ab' else 4 if k == '3' else 3, n + 1)])))
    dv = 'kế hoạch' if 'kế hoạch' in de else 'dãy' if 'dãy' in de else 'xâu'
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ %s.' % (so(N), dv), 'may': {'hoi': 'Số ' + dv, 'dap': [N]}}

@lru_cache(None)
def latvet(h, n, ten):
    """đếm số cách lát bảng h×n bằng các viên cho trước, vét cạn theo ô trống đầu tiên"""
    V = {'d': [((0, 0), (0, 1)), ((0, 0), (1, 0))], 'v': [((0, 0), (0, 1), (1, 0), (1, 1))], 'l': [((0, 0), (0, 1), (1, 0)), ((0, 0), (0, 1), (1, 1)), ((0, 0), (1, 0), (1, 1)), ((0, 0), (1, -1), (1, 0))]}; T = [v for c in ten for v in V[c]]   # (cột, hàng), quét theo cột
    @lru_cache(None)
    def f(m):
        i = 0
        while i < h * n and m >> i & 1: i += 1
        if i == h * n: return 1
        c, hg = divmod(i, h); s = 0
        for v in T:
            b = 0
            for dc, dh in v:
                y, x = hg + dh, c + dc
                if not (0 <= y < h and x < n) or m >> (x * h + y) & 1: break
                b |= 1 << (x * h + y)
            else: s += f(m | b)
        return s
    return f(0)

@dang('th', 'Đếm cách lát gạch, cách bước bằng truy hồi', 'tinh', n=40)
def latgach(r, t):
    r"""Xét viên gạch (hoặc bước) cuối cùng. Mỗi khả năng để lại một bài toán cùng loại với độ dài nhỏ hơn.

    - Dải $1\times n$ với $c_i$ loại gạch dài $i$: $a_n=c_1a_{n-1}+c_2a_{n-2}+\cdots$, quy ước $a_0=1$.
    - Bảng $2\times n$: xét cột cuối, tách thành phần "không cắt được bằng đường thẳng đứng" ngắn nhất ở cuối.
    - Có chỗ cấm: đặt giá trị tại chỗ cấm bằng $0$ rồi vẫn dùng hệ thức cũ."""
    k = r.choice(['1', '1', '1', '2', 'kk', 'hong', '3', 'l'] if t > .25 else ['1', '1', '2', 'hong']); n = r.randint(6, 10 + int(3 * t))
    if k == '1':
        L = sorted(r.sample([1, 2, 3, 4], r.choice([2, 2, 3]))); c = {l: r.choice([1, 1, 2, 3]) for l in L}
        if 1 not in L and n > 9 and r.random() < .5: return
        kieu = r.choice(['thang', 'gach']); a = [1]
        if kieu == 'thang': c = {l: 1 for l in L}
        for i in range(1, n + 1): a.append(sum(c[l] * a[i - l] for l in L if i >= l))
        de = 'Một cầu thang có $%d$ bậc. Mỗi bước có thể lên %s bậc. Có bao nhiêu cách lên hết cầu thang?' % (n, ', '.join('$%d$' % l for l in L[:-1]) + ' hoặc $%d$' % L[-1]) if kieu == 'thang' else 'Có bao nhiêu cách lát kín một dải $1\\times %d$ bằng các viên %s?' % (n, ', '.join('$1\\times %d$%s' % (l, ' (có $%d$ màu)' % c[l] if c[l] > 1 else '') for l in L))
        def vet(n): return 1 if n == 0 else sum(c[l] * vet(n - l) for l in L if n >= l)
        assert vet(n) == a[n]; hs = lambda x: '' if x == 1 else x
        G = [('Lập hệ thức', 'Gọi $a_n$ là số cách với độ dài $n$, quy ước $a_0=1$ và $a_i=0$ khi $i<0$. Xét %s cuối cùng: %s. Vậy\n%s' % ('bước' if kieu == 'thang' else 'viên gạch', '; '.join('dài $%d$ thì phần còn lại có $a_{n-%d}$ cách%s' % (l, l, ', nhân với $%d$ màu' % c[l] if c[l] > 1 else '') for l in L), hien('a_n=%s.' % '+'.join('%sa_{n-%d}' % (hs(c[l]), l) for l in L), 1))), ('Tính dần', '%s.' % ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(1, n + 1)]))]; N = a[n]
        if not N: return
    elif k == '2':
        s = r.choice([0, 1, 1, 2]); a = [1, 1]; [a.append(a[-1] + (1 + s) * a[-2]) for _ in range(n)]; N = a[n]
        if s < 2:
            assert all(a[i] == latvet(2, i, 'd' + ('v' if s else '')) for i in range(1, 7))
        de = 'Có bao nhiêu cách lát kín bảng $2\\times %d$ bằng các viên $1\\times 2$ (xoay được)%s?' % (n, '' if not s else ' và các viên $2\\times 2$' + (' có hai màu' if s == 2 else ''))
        G = [('Lập hệ thức', 'Gọi $a_n$ là số cách lát bảng $2\\times n$. Xét cột cuối.\n- Cột cuối là một viên $1\\times 2$ dựng đứng: còn $a_{n-1}$ cách.\n- Hai ô cột cuối thuộc hai viên nằm ngang: chúng phủ kín hai cột cuối, còn $a_{n-2}$ cách.%s\n%s' % ('' if not s else '\n- Hai cột cuối là một viên $2\\times 2$%s: còn $%sa_{n-2}$ cách.' % (' ($2$ màu)' if s == 2 else '', '2' if s == 2 else ''), hien('a_n=a_{n-1}+%sa_{n-2}.' % ('' if not s else 1 + s), 1))), ('Tính dần', '$a_1=1$, $a_2=%d$, %s.' % (a[2], ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(3, n + 1)])))]
    elif k == 'kk':
        a = [1, 1, 2]; [a.append(a[-1] + a[-3]) for _ in range(n)]
        def vet(n, c2=False): return 1 if n == 0 else vet(n - 1) + (vet(n - 2, True) if n >= 2 and not c2 else 0)
        assert vet(n) == a[n]; N = a[n]; de = r.choice(['Một cầu thang có $%d$ bậc. Mỗi bước lên $1$ hoặc $2$ bậc, nhưng không được bước $2$ bậc hai lần liên tiếp. Có bao nhiêu cách lên hết cầu thang?', 'Có bao nhiêu cách lát kín dải $1\\times %d$ bằng các viên $1\\times 1$ và $1\\times 2$ sao cho không có hai viên $1\\times 2$ nào nằm cạnh nhau?']) % n; b = 'bước' if 'thang' in de else 'viên'
        G = [('Lập hệ thức', 'Gọi $a_n$ là số cách với độ dài $n$, $a_0=1$. Xét %s cuối.\n- Dài $1$: phần trước tuỳ ý, có $a_{n-1}$ cách.\n- Dài $2$: %s ngay trước phải dài $1$ (khi $n\\ge 3$), phần trước đó tuỳ ý, có $a_{n-3}$ cách.\n%s' % (b, b, hien('a_n=a_{n-1}+a_{n-3}\\quad(n\\ge 3).', 1))), ('Tính dần', '$a_0=1$, $a_1=1$, $a_2=2$, %s.' % ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(3, n + 1)]))]
    elif k == 'hong':
        L = r.choice([(1, 2), (1, 2), (1, 2, 3)]); h = r.randint(3, n - 2); a = [1]
        for i in range(1, n + 1): a.append(0 if i == h else sum(a[i - l] for l in L if i >= l))
        N = a[n]; de = 'Một cầu thang có $%d$ bậc, bậc thứ $%d$ bị hỏng không đặt chân lên được. Mỗi bước lên %s bậc. Có bao nhiêu cách lên đến bậc thứ $%d$?' % (n, h, '$1$ hoặc $2$' if len(L) == 2 else '$1$, $2$ hoặc $3$', n)
        assert N == sum(1 for q in range(n + 1) for w in product(L, repeat=q) if sum(w) == n and h not in [sum(w[:i]) for i in range(1, q)]) if n <= 9 else True
        G = [('Lập hệ thức', 'Gọi $a_i$ là số cách đến bậc thứ $i$, $a_0=1$. Với $i\\ne %d$: $a_i=%s$ (số hạng có chỉ số âm coi là $0$). Bậc hỏng: $a_{%d}=0$.' % (h, '+'.join('a_{i-%d}' % l for l in L), h)), ('Tính dần', '%s.' % ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(1, n + 1)]))]
    elif k == '3':
        m = r.randint(3, 7); a = [1, 3]; [a.append(4 * a[-1] - a[-2]) for _ in range(m)]; assert all(a[i] == latvet(3, 2 * i, 'd') for i in range(1, 4)); N = a[m]; n = 2 * m
        de = 'Có bao nhiêu cách lát kín bảng $3\\times %d$ bằng các viên $1\\times 2$ (xoay được)?' % n
        G = [('Tách khối cuối', 'Gọi $a_m$ là số cách lát bảng $3\\times 2m$, $a_0=1$. Xét khối cuối cùng ngắn nhất mà đường thẳng đứng bên trái nó không cắt viên nào. Khối dài $2$ cột có $3$ cách lát. Khối dài $2j$ cột với $j\\ge 2$ có đúng $2$ cách lát (một hàng biên gồm toàn viên nằm ngang, hai đầu khối có viên dựng đứng ở hai hàng kia). Do đó\n%s' % hien('a_m=3a_{m-1}+2(a_{m-2}+a_{m-3}+\\cdots+a_0).', 1)), ('Rút gọn', 'Viết (1) cho $m-1$: $a_{m-1}=3a_{m-2}+2(a_{m-3}+\\cdots+a_0)$. Trừ hai đẳng thức: $a_m=4a_{m-1}-a_{m-2}$.'), ('Tính dần', '$a_0=1$, $a_1=3$, %s.' % ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(2, m + 1)]))]
    else:
        a = [1, 1, 2]; [a.append(2 * a[-1] + a[-3]) for _ in range(n)]; assert all(a[i] == latvet(2, i, 'dl') for i in range(1, 8)); N = a[n]; de = 'Có bao nhiêu cách lát kín bảng $2\\times %d$ bằng các viên $1\\times 2$ và các viên hình chữ L gồm $3$ ô (các viên đều xoay được)?' % n
        G = [('Tách khối cuối', 'Gọi $a_n$ là số cách lát bảng $2\\times n$, $a_0=1$. Xét khối cuối cùng ngắn nhất mà đường thẳng đứng bên trái nó không cắt viên nào.\n- Khối $1$ cột: một viên dựng đứng, $1$ cách.\n- Khối $2$ cột: hai viên nằm ngang, $1$ cách.\n- Khối $j\\ge 3$ cột: hai đầu là hai viên chữ L, ở giữa là các viên nằm ngang so le, $2$ cách.\n%s' % hien('a_n=a_{n-1}+a_{n-2}+2(a_{n-3}+\\cdots+a_0).', 1)), ('Rút gọn', 'Trừ (1) viết cho $n$ và cho $n-1$: $a_n=2a_{n-1}+a_{n-3}$ với $n\\ge 3$.'), ('Tính dần', '$a_0=1$, $a_1=1$, $a_2=2$, %s.' % ke(['a_{%d}=%s' % (i, so(a[i])) for i in range(3, n + 1)]))]
    return {'de': de, 'giai': buoc(*G), 'dap': '$%s$ cách.' % so(N), 'may': {'hoi': 'Số cách', 'dap': [N]}}
