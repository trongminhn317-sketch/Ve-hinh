# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Tổ hợp, phần 6: bất biến, tô màu và phủ bảng."""
from khung import *
from itertools import permutations, combinations, product
from math import comb, perm, factorial as gth

def dayso(L): return '$%s$' % ';\\ '.join(L)

@dang('th', 'Bất biến', 'tinh', n=48)
def batbien(r, t):
    r"""**Bất biến** là đại lượng không đổi sau mỗi bước. Tính nó lúc đầu và lúc cuối: nếu khác nhau thì không làm được, nếu bài hỏi kết quả cuối cùng thì lấy ngay giá trị ban đầu.

    Các bất biến hay gặp:

    - Tổng, tích, tổng bình phương, tổng nghịch đảo, tích các $(1+x)$.
    - Tính chẵn lẻ, số dư theo một số $m$; hiệu của hai đại lượng theo mô-đun $m$.
    - Ước chung lớn nhất.
    - Số phần tử ở các vị trí được tô màu.

    Nếu câu trả lời là "được", phải chỉ ra cách làm cụ thể."""
    kieu = r.choice(['1x', '1x', 'nd', 'bp', 'tong', 'hieu', 'xu', 'xu', 'tk', 'tk', 'dau', 'gcd', 'gcd', 'dong'] if t > .3 else ['1x', 'tong', 'nd', 'hieu', 'xu', 'bp'])
    mo = 'Trên bảng viết các số %s. Mỗi bước, xoá hai số $a$, $b$ bất kì trên bảng và viết thêm số %s. Hỏi sau khi chỉ còn một số thì số đó bằng bao nhiêu?'
    if kieu in ('1x', 'nd', 'bp', 'tong'):
        n = r.randint(4, 40); k = r.randint(1, 4); D = None
        if kieu == '1x':
            th = r.choice(['n', 'nd', 'ds', 'k', 'tru'])
            if th == 'n': n = r.randint(4, 12); X = [F(i) for i in range(1, n + 1)]; cu = '$1;\\ 2;\\ \\ldots;\\ %d$' % n; ph = '$a+b+ab$'; f = lambda a, b: a + b + a * b; g = lambda x: 1 + x; KQ = F(gth(n + 1) - 1); bb = 'tích các số $1+x$ với $x$ chạy qua các số trên bảng'; vi = '$1+(a+b+ab)=(1+a)(1+b)$'; dau = '2\\cdot 3\\cdots %d=%d!' % (n + 1, n + 1); cuoi = '1+x=%d!\\Rightarrow x=%d!-1=%s' % (n + 1, n + 1, so(gth(n + 1) - 1))
            elif th == 'nd': X = [F(1, i) for i in range(1, n + 1)]; cu = '$1;\\ \\dfrac12;\\ \\dfrac13;\\ \\ldots;\\ \\dfrac1{%d}$' % n; ph = '$a+b+ab$'; f = lambda a, b: a + b + a * b; g = lambda x: 1 + x; KQ = F(n); bb = 'tích các số $1+x$ với $x$ chạy qua các số trên bảng'; vi = '$1+(a+b+ab)=(1+a)(1+b)$'; dau = '\\dfrac21\\cdot\\dfrac32\\cdots\\dfrac{%d}{%d}=%d' % (n + 1, n, n + 1); cuoi = '1+x=%d\\Rightarrow x=%d' % (n + 1, n)
            elif th == 'ds': m = r.randint(4, 6); X = [F(x) for x in sorted(r.sample(range(1, 10), m))]; cu = ke([int(x) for x in X]); ph = '$a+b+ab$'; f = lambda a, b: a + b + a * b; g = lambda x: 1 + x; P = math.prod(int(x) + 1 for x in X); KQ = F(P - 1); bb = 'tích các số $1+x$ với $x$ chạy qua các số trên bảng'; vi = '$1+(a+b+ab)=(1+a)(1+b)$'; dau = '%s=%s' % ('\\cdot '.join(str(int(x) + 1) for x in X), so(P)); cuoi = '1+x=%s\\Rightarrow x=%s' % (so(P), so(P - 1))
            elif th == 'k': k = r.randint(2, 4); m = r.randint(3, 5); X = [F(x) for x in sorted(r.sample(range(1, 8), m))]; cu = ke([int(x) for x in X]); ph = '$a+b+%dab$' % k; f = lambda a, b: a + b + k * a * b; g = lambda x: 1 + k * x; P = math.prod(k * int(x) + 1 for x in X); KQ = F(P - 1, k); bb = 'tích các số $1+%dx$ với $x$ chạy qua các số trên bảng' % k; vi = '$1+%d(a+b+%dab)=(1+%da)(1+%db)$' % (k, k, k, k); dau = '%s=%s' % ('\\cdot '.join(str(k * int(x) + 1) for x in X), so(P)); cuoi = '1+%dx=%s\\Rightarrow x=%s' % (k, so(P), so(KQ.numerator))
            else: n = r.randint(5, 10); d0 = r.choice([1, 2, 2, 2]); X = [F(i) for i in range(d0, n + 1)]; cu = '$%d;\\ %d;\\ \\ldots;\\ %d$' % (d0, d0 + 1, n); ph = '$ab-a-b+2$'; f = lambda a, b: a * b - a - b + 2; g = lambda x: x - 1; P = gth(n - 1) if d0 == 2 else 0; KQ = F(P + 1); bb = 'tích các số $x-1$ với $x$ chạy qua các số trên bảng'; vi = '$(ab-a-b+2)-1=(a-1)(b-1)$'; dau = '(1-1)(2-1)\\cdots(%d-1)=0' % n if d0 == 1 else '1\\cdot 2\\cdots %d=%d!' % (n - 1, n - 1); cuoi = 'x-1=0\\Rightarrow x=1' if d0 == 1 else 'x-1=%d!\\Rightarrow x=%d!+1=%s' % (n - 1, n - 1, so(P + 1))
            inv = lambda Y: math.prod(g(y) for y in Y)
        elif kieu == 'nd':
            c = r.randint(1, 12); X = [F(c, i) for i in range(1, n + 1)]; cu = '$%s$' % (';\\ '.join(['%d' % c] + ['\\dfrac{%d}{%d}' % (c, i) for i in (2, 3)] + ['\\ldots', '\\dfrac{%d}{%d}' % (c, n)])); ph = '$\\dfrac{ab}{a+b}$'; f = lambda a, b: a * b / (a + b); KQ = F(2 * c, n * (n + 1)); bb = 'tổng các nghịch đảo của các số trên bảng'; vi = '$\\dfrac{a+b}{ab}=\\dfrac1a+\\dfrac1b$'
            dau = '\\dfrac{1+2+\\cdots+%d}{%d}=%s' % (n, c, ps(1 / KQ)) if c > 1 else '1+2+\\cdots+%d=%s' % (n, ps(1 / KQ)); cuoi = '\\dfrac1x=%s\\Rightarrow x=%s' % (ps(1 / KQ), ps(KQ)); inv = lambda Y: sum(1 / y for y in Y)
        elif kieu == 'bp':
            n = r.choice([24, r.randint(5, 40)]); X = [F(i) for i in range(1, n + 1)]; S = n * (n + 1) * (2 * n + 1) // 6; cu = '$1;\\ 2;\\ \\ldots;\\ %d$' % n; ph = '$\\sqrt{a^2+b^2}$'; bb = 'tổng bình phương các số trên bảng'; vi = '$\\left(\\sqrt{a^2+b^2}\\right)^2=a^2+b^2$'; dau = '1^2+2^2+\\cdots+%d^2=\\dfrac{%d\\cdot %d\\cdot %d}6=%s' % (n, n, n + 1, 2 * n + 1, so(S)); k_, m_ = can2(S); KQ = None; kq = (str(k_) if k_ > 1 or m_ == 1 else '') + ('\\sqrt{%s}' % so(m_) if m_ > 1 else ''); cuoi = 'x^2=%s\\Rightarrow x=%s' % (so(S), kq); assert k_ * k_ * m_ == S
        else:
            n = r.randint(5, 60); k = r.randint(1, 5); X = [F(i) for i in range(1, n + 1)]; dau_ = r.choice([-1, 1]); f = lambda a, b: a + b + dau_ * k; S = n * (n + 1) // 2; KQ = F(S + dau_ * k * (n - 1)); cu = '$1;\\ 2;\\ \\ldots;\\ %d$' % n; ph = '$a+b%s%d$' % ('+' if dau_ > 0 else '-', k)
            G = [('Tổng thay đổi thế nào', 'Sau mỗi bước, số lượng số giảm $1$ và tổng các số %s $%d$. Vậy tổng %s $%d$ lần số lượng số là bất biến.' % ('tăng' if dau_ > 0 else 'giảm', k, 'cộng' if dau_ > 0 else 'trừ', k) if k > 1 else 'Sau mỗi bước, số lượng số giảm $1$ và tổng các số %s $1$. Vậy tổng %s số lượng số là bất biến.' % ('tăng' if dau_ > 0 else 'giảm', 'cộng' if dau_ > 0 else 'trừ')), ('Đếm số bước', 'Từ $%d$ số còn $1$ số cần $%d$ bước.' % (n, n - 1)), ('Kết quả', '$\\dfrac{%d\\cdot %d}2%s%s=%s$.' % (n, n + 1, '+' if dau_ > 0 else '-', '%d\\cdot %d' % (k, n - 1) if k > 1 else str(n - 1), so(KQ.numerator)))]
        if KQ is not None:
            for _ in range(2):
                Y = list(X)
                while len(Y) > 1: a = Y.pop(r.randrange(len(Y))); b = Y.pop(r.randrange(len(Y))); Y.append(f(a, b))
                assert Y[0] == KQ, (kieu, X, Y, KQ)
        if kieu != 'tong': G = [('Tìm bất biến', 'Xét %s. Vì %s nên đại lượng này không đổi sau mỗi bước.' % (bb, vi)), ('Giá trị ban đầu', '$%s$.' % dau), ('Số còn lại', 'Gọi số còn lại là $x$ thì $%s$. Kết quả không phụ thuộc thứ tự các bước.' % cuoi)]
        return {'de': mo % (cu, ph), 'giai': buoc(*G), 'dap': '$%s$.' % (ps(KQ) if KQ is not None else kq), 'may': {'hoi': 'Số còn lại', 'dap': [str(KQ) if KQ is not None else kq]}}
    if kieu == 'hieu':
        n = r.randint(5, 100); S = n * (n + 1) // 2; m = r.randint(0, 1); de = 'Trên bảng viết các số $1;\\ 2;\\ \\ldots;\\ %d$. Mỗi bước, xoá hai số $a$, $b$ và viết thêm số $|a-b|$. Hỏi số còn lại cuối cùng có thể bằng $%d$ hay không?' % (n, m)
        G = [('Tìm bất biến', '$|a-b|\\equiv a+b\\pmod 2$, nên tính chẵn lẻ của tổng các số trên bảng không đổi.'), ('Giá trị ban đầu', '$1+2+\\cdots+%d=\\dfrac{%d\\cdot %d}2=%d$ là số %s, nên số còn lại là số %s.' % (n, n, n + 1, S, 'chẵn' if S % 2 == 0 else 'lẻ', 'chẵn' if S % 2 == 0 else 'lẻ'))]
        if S % 2 != m: G.append(('Kết luận', '$%d$ là số %s nên không thể được.' % (m, 'chẵn' if m == 0 else 'lẻ'))); dap = 'Không.'
        else:
            q = n % 4; dau_ = {0: '', 1: 'số $1$', 2: 'hai số $1$, $2$', 3: 'ba số $1$, $2$, $3$'}[q]; cl = {0: 0, 1: 1, 2: 1, 3: 0}[q]; assert cl == m
            G.append(('Chỉ ra cách làm', 'Bốn số liên tiếp $x,x+1,x+2,x+3$ đưa được về $0$: $(x+1)-x=1$, $(x+3)-(x+2)=1$, $1-1=0$. %s Các số $0$ không làm thay đổi kết quả. Số còn lại bằng $%d$.' % ('Chia $%d$ số thành các nhóm bốn số liên tiếp.' % n if q == 0 else 'Để riêng %s%s, chia các số còn lại thành các nhóm bốn số liên tiếp.' % (dau_, {1: '', 2: ' ($2-1=1$)', 3: ' ($2-1=1$, $3-1=2$ không dùng được; lấy $3-2=1$ rồi $1-1=0$)'}[q]), m))); dap = 'Có thể.'
            G[-1] = (G[-1][0], G[-1][1].replace('$2-1=1$, $3-1=2$ không dùng được; lấy $3-2=1$ rồi $1-1=0$', '$3-2=1$, $1-1=0$'))
        return {'de': de, 'giai': buoc(*G), 'dap': dap}
    if kieu == 'xu':
        n = r.randint(5, 40); k = r.randint(2, min(n - 1, 15)); vi = r.choice([('đồng xu đều đang sấp', 'lật đúng $%d$ đồng xu', 'ngửa', 'đồng'), ('cái cốc đều đang úp', 'lật ngược đúng $%d$ cái cốc', 'ngửa', 'cốc'), ('bóng đèn đều đang tắt', 'đổi trạng thái của đúng $%d$ bóng đèn', 'sáng', 'bóng')]); duoc = k % 2 == 1 or n % 2 == 0
        if n <= 12:
            seen = {0}; q = [0]
            for u in q:
                for j in range(k + 1):
                    v = u + (k - j) - j
                    if j <= u and k - j <= n - u and v not in seen: seen.add(v); q.append(v)
            assert (n in seen) == duoc
        de = 'Có $%d$ %s. Mỗi bước %s tuỳ ý. Có thể làm cho cả $%d$ %s đều %s hay không?' % (n, vi[0], vi[1] % k, n, vi[3], vi[2])
        if not duoc: G = [('Tìm bất biến', 'Nếu trong $%d$ %s được chọn có $j$ %s đang %s thì sau bước đó số %s %s tăng thêm $%d-2j$, là số chẵn. Vậy tính chẵn lẻ của số %s %s không đổi.' % (k, vi[3], vi[3], vi[2], vi[3], vi[2], k, vi[3], vi[2])), ('Kết luận', 'Lúc đầu có $0$ %s %s (số chẵn), muốn có $%d$ (số lẻ). Không thể được.' % (vi[3], vi[2], n))]; dap = 'Không thể.'
        else:
            G = [('Đổi trạng thái của đúng hai %s' % vi[3], 'Muốn chỉ đổi $x$ và $y$: chọn $%d$ %s khác, gọi là nhóm $A$ (có đủ vì $%d+2\\le %d$). Bước một đổi $A$ và $x$, bước hai đổi $A$ và $y$. Các %s trong $A$ trở về như cũ, chỉ $x$ và $y$ thay đổi.' % (k - 1, vi[3], k - 1, n, vi[3]))]
            if n % 2 == 0: G.append(('Kết luận', '$%d$ là số chẵn: chia thành $%d$ cặp rồi đổi từng cặp.' % (n, n // 2)))
            else: G.append(('Kết luận', 'Bước đầu đổi $%d$ %s bất kì. Còn lại $%d-%d=%d$ %s, là số chẵn%s.' % (k, vi[3], n, k, n - k, vi[3], ', chia thành từng cặp rồi đổi từng cặp')))
            dap = 'Có thể.'
        return {'de': de, 'giai': buoc(*G), 'dap': dap}
    if kieu == 'tk':
        a, b, c = [r.randint(1, 25) for _ in range(3)]; T = ('xám', 'nâu', 'đỏ'); R = [x % 3 for x in (a, b, c)]; ok = len(set(R)) < 3 
        if a == b or b == c or a == c: return
        if a + b + c <= 30:
            seen = {(a, b, c)}; q = [(a, b, c)]
            for u in q:
                for i in range(3):
                    v = list(u); 
                    for j in range(3): v[j] += 2 if j == i else -1
                    if min(v) >= 0 and tuple(v) not in seen: seen.add(tuple(v)); q.append(tuple(v))
            assert ok == any(sorted(u)[1] == 0 for u in seen)
        de = 'Trên đảo có $%d$ con tắc kè màu xám, $%d$ con màu nâu và $%d$ con màu đỏ. Khi hai con khác màu gặp nhau, cả hai đổi sang màu thứ ba. Có thể xảy ra trường hợp tất cả các con tắc kè trên đảo cùng một màu hay không?' % (a, b, c); G = [('Tìm bất biến', 'Gọi $x,y,z$ là số con màu xám, nâu, đỏ. Mỗi lần gặp nhau, hai trong ba số giảm $1$, số còn lại tăng $2$. Vì $2\\equiv -1\\pmod 3$ nên cả ba số đều giảm $1$ theo mô-đun $3$. Do đó các hiệu $x-y$, $y-z$, $z-x$ không đổi theo mô-đun $3$.')]
        if not ok: G += [('Điều kiện cần', 'Khi tất cả cùng màu, hai trong ba số bằng $0$, hiệu của chúng chia hết cho $3$.'), ('Kết luận', 'Lúc đầu ba số $%d,%d,%d$ chia cho $3$ có số dư $%d,%d,%d$ đôi một khác nhau, nên không hiệu nào chia hết cho $3$. Không thể xảy ra.' % (a, b, c, *R))]; dap = 'Không thể.'
        else:
            V = [a, b, c]; i, j = next((i, j) for i, j in ((0, 1), (1, 2), (0, 2)) if R[i] == R[j]); l = 3 - i - j
            if V[i] > V[j]: i, j = j, i
            m = (V[j] - V[i]) // 3
            # mô phỏng: j gặp l thành i, m lần; nếu l hết thì cho i gặp j trước
            st = list(V); buoc_ = []; dem_ = 0
            while st[i] != st[j]:
                if st[l] > 0: st[j] -= 1; st[l] -= 1; st[i] += 2
                else: st[i] -= 1; st[j] -= 1; st[l] += 2; dem_ += 1
                assert min(st) >= 0
            if dem_: 
                if V[i] == 0: return
                cach = 'Số con màu %s và màu %s có hiệu $%d-%d=%d$ chia hết cho $3$. Mỗi lần một con màu %s gặp một con màu %s, hiệu này giảm $3$ (số con màu %s giảm $1$, màu %s tăng $2$). Khi hết con màu %s thì cho một con màu %s gặp một con màu %s: hiệu không đổi và có thêm hai con màu %s, rồi làm tiếp. Sau một số bước hai số bằng nhau.' % (T[j], T[i], V[j], V[i], V[j] - V[i], T[j], T[l], T[j], T[i], T[l], T[i], T[j], T[l])
            else: cach = 'Số con màu %s và màu %s có hiệu $%d-%d=%d$. Cho $%d$ lần, mỗi lần một con màu %s gặp một con màu %s: số con màu %s còn $%d$, số con màu %s thành $%d$.' % (T[j], T[i], V[j], V[i], V[j] - V[i], m, T[j], T[l], T[j], V[j] - m, T[i], V[i] + 2 * m)
            G += [('Nhận xét', 'Ba số $%d,%d,%d$ chia cho $3$ dư $%d,%d,%d$: có hai số cùng số dư, nên chưa có mâu thuẫn. Ta tìm cách làm.' % (a, b, c, *R)), ('Làm cho hai số bằng nhau', cach), ('Kết thúc', 'Khi số con màu %s bằng số con màu %s, cho từng con màu này gặp một con màu kia. Tất cả trở thành màu %s.' % (T[j], T[i], T[l]))]; dap = 'Có thể (tất cả thành màu %s).' % T[l]
        return {'de': de, 'giai': buoc(*G), 'dap': dap}
    if kieu == 'dau':
        a, b = r.randint(3, 10), r.randint(3, 10); x, y = r.randint(1, a), r.randint(1, b); de = 'Bảng $%d\\times %d$ có ô ở hàng $%d$, cột $%d$ ghi dấu $-$, các ô khác ghi dấu $+$. Mỗi bước, đổi dấu tất cả các ô của một hàng hoặc của một cột. Có thể đưa bảng về toàn dấu $+$ hay không?' % (a, b, x, y); x1 = x - 1 if x > 1 else x + 1; y1 = y - 1 if y > 1 else y + 1
        return {'de': de, 'giai': buoc(('Chọn bốn ô', 'Xét bốn ô nằm ở hai hàng $%d$, $%d$ và hai cột $%d$, $%d$. Trong đó có đúng một dấu $-$.' % (min(x, x1), max(x, x1), min(y, y1), max(y, y1))), ('Tìm bất biến', 'Mỗi hàng hoặc cột chứa $0$ hoặc $2$ ô trong bốn ô này, nên mỗi bước đổi dấu $0$ hoặc $2$ ô. Tích các dấu của bốn ô không đổi.'), ('Kết luận', 'Lúc đầu tích là $-$, muốn toàn dấu $+$ thì tích phải là $+$. Không thể được.')), 'dap': 'Không thể.'}
    if kieu == 'gcd':
        a, b, c, d = [r.randint(5, 120) for _ in range(4)]; g1, g2 = gcd(a, b), gcd(c, d)
        if r.random() < .55: 
            g2 = gcd(c, d); c = c // g2 * g1; d = d // g2 * g1; g2 = g1
        if max(c, d) > 300 or g1 != g2 and min(g1, g2) == max(g1, g2) or (c, d) in ((a, b), (b, a)) or a == b or c == d or min(a, b) <= 2: return
        de = 'Từ cặp số $(a;b)$ được phép chuyển sang một trong bốn cặp $(a+b;b)$, $(a;a+b)$, $(a-b;b)$, $(a;b-a)$. Xuất phát từ cặp $(%d;%d)$, có thể nhận được cặp $(%d;%d)$ sau một số bước hay không?' % (a, b, c, d); ok = g1 == g2
        G = [('Tìm bất biến', 'ƯCLN của hai số không đổi, vì $\\gcd(a\\pm b,b)=\\gcd(a,b)=\\gcd(a,b\\pm a)$.'), ('So sánh', '$\\gcd(%d,%d)=%d$ và $\\gcd(%d,%d)=%d$.' % (a, b, g1, c, d, g2))]
        if ok: G.append(('Chỉ ra cách làm', 'Theo thuật toán Euclid (chỉ dùng phép trừ), cả hai cặp đều đưa được về $(%d;0)$ hoặc $(0;%d)$. Hai cặp này đưa được về nhau: $(%d;0)\\to(%d;%d)\\to(0;%d)$ và ngược lại. Mỗi phép biến đổi đều có phép ngược lại trong bốn phép đã cho, nên từ $(%d;%d)$ đi đến $(%d;0)$ rồi đi ngược lên $(%d;%d)$ được.' % (g1, g1, g1, g1, g1, g1, a, b, g1, c, d))); dap = 'Có thể.'
        else: G.append(('Kết luận', '$%d\\ne %d$ nên không thể được.' % (g1, g2))); dap = 'Không thể.'
        return {'de': de, 'giai': buoc(*G), 'dap': dap}
    a, b, c = [r.randrange(3, 80, 2) for _ in range(3)]; le_ = lambda n: n if n % 2 else le_(n // 2)
    U = [le_(gcd(a + b, c)), le_(gcd(a + c, b)), le_(gcd(b + c, a))]
    if min(U) < 3 or len({a, b, c}) < 3: return
    de = 'Có ba đống sỏi gồm $%d$, $%d$ và $%d$ viên. Mỗi bước được gộp hai đống thành một đống, hoặc chia một đống có số viên chẵn thành hai đống bằng nhau. Có thể nhận được $%d$ đống, mỗi đống một viên hay không?' % (a, b, c, a + b + c)
    return {'de': de, 'giai': buoc(('Bước đầu tiên', 'Cả ba đống đều có số viên lẻ nên không chia được, bước đầu phải gộp hai đống. Có ba khả năng:\n- $(%d;%d)$, hai số cùng chia hết cho $%d$.\n- $(%d;%d)$, hai số cùng chia hết cho $%d$.\n- $(%d;%d)$, hai số cùng chia hết cho $%d$.' % (a + b, c, U[0], a + c, b, U[1], b + c, a, U[2])), ('Tìm bất biến', 'Nếu mọi đống đều chia hết cho một số lẻ $d>1$ thì sau khi gộp hai đống hoặc chia đôi một đống, mọi đống vẫn chia hết cho $d$.'), ('Kết luận', 'Sau bước đầu, mọi đống luôn có số viên chia hết cho một trong các số $%s$, nên không bao giờ có đống một viên. Không thể được.' % ', '.join(str(x) for x in sorted(set(U))))), 'dap': 'Không thể.'}

def lat(a, b, cac, cam=()):
    """lát bảng a cột, b hàng (trừ các ô cam) bằng các hình trong cac (danh sách tập ô); trả về danh sách quân, theo quay lui"""
    con = {(x, y) for x in range(a) for y in range(b)} - set(cam); ra = []; dem = [0]
    def f():
        if not con: return True
        dem[0] += 1
        if dem[0] > 60000: return False
        x, y = min(con, key=lambda z: (z[1], z[0]))
        for H in cac:
            Q = [(x + u, y + v) for u, v in H]
            if all(z in con for z in Q):
                for z in Q: con.discard(z)
                ra.append(Q)
                if f(): return True
                ra.pop(); con.update(Q)
        return False
    return ra if f() else None
def vebang(a, b, quan=(), cam=(), mau=None, so_=None, rong=None):
    """hình bảng a cột × b hàng; quan: các quân đã lát; cam: ô bỏ đi; mau: hàm (x,y)->độ đậm; so_: hàm (x,y)->chữ"""
    h = Hinh('bang', rong=rong or min(6.2, .55 * a + .3))
    if mau:
        for x in range(a):
            for y in range(b):
                m = mau(x, y)
                if m and (x, y) not in cam: h.o_vuong(x, y, m)
    for x, y in cam: h.o_vuong(x, y, 70)
    h.luoi(a, b, day=.25 if quan else .4)
    for Q in quan:
        S = set(Q)
        for x, y in Q:
            for (u, v), p, q in (((x - 1, y), x + y * 1j, x + (y + 1) * 1j), ((x + 1, y), x + 1 + y * 1j, x + 1 + (y + 1) * 1j), ((x, y - 1), x + y * 1j, x + 1 + y * 1j), ((x, y + 1), x + (y + 1) * 1j, x + 1 + (y + 1) * 1j)):
                if (u, v) not in S: h.doan(p, q, '', 1.1)
    if so_:
        for x in range(a):
            for y in range(b): h.viet(x + .5 + (y + .5) * 1j, so_(x, y), 'footnotesize')
    return h

@dang('th', 'Tô màu và phủ bảng', 'tinh', n=44)
def phubang(r, t):
    r"""Bảng $a\times b$ lát kín bằng các quân cho trước (được xoay), mỗi ô thuộc đúng một quân.

    1. **Kiểm tra diện tích:** số ô phải chia hết cho số ô của quân.
    2. **Tô màu** sao cho mỗi quân luôn chiếm số ô mỗi màu như nhau (hoặc cùng tính chẵn lẻ), rồi đếm số ô mỗi màu. Domino và chữ T: tô bàn cờ. Thanh $1\times k$: tô theo số dư của $i+j$ khi chia cho $k$. Quân $2\times 2$ và chữ L: tô các ô ở hàng lẻ, cột lẻ.
    3. Nếu không có mâu thuẫn thì tìm **cách lát cụ thể**: chia bảng thành các khối nhỏ dễ lát.
    4. Bài "ít nhất bao nhiêu ô": chỉ ra $m$ quân rời nhau (cần ít nhất $m$ ô), rồi chỉ ra cách chọn đúng $m$ ô."""
    kieu = r.choice(['1k', '1k', 'domino', 'domino', 'T', 'L3', 'itnhat', 'itnhat', '22'] if t > .3 else ['1k', 'domino', 'domino', 'L3']); a, b = r.randint(4, 12), r.randint(4, 12)
    if kieu == '1k':
        k = r.choice([3, 3, 4, 4, 5, 6]); a, b = r.randint(k, 15), r.randint(k, 15); de = 'Có thể lát kín bảng $%d\\times %d$ (%d hàng, %d cột) bằng các thanh $1\\times %d$ (được xoay dọc) hay không?' % (b, a, b, a, k); r1, r2 = a % k, b % k
        if a * b % k: 
            if r.random() < .7: return
            return {'de': de, 'giai': buoc(('Kiểm tra diện tích', 'Bảng có $%d\\cdot %d=%d$ ô, không chia hết cho $%d$. Không lát được.' % (b, a, a * b, k))), 'dap': 'Không.'}
        if r1 == 0 or r2 == 0:
            if r1 == 0: c = 'Mỗi hàng có $%d=%d\\cdot %d$ ô, đặt $%d$ thanh ngang. Làm như vậy với cả $%d$ hàng.' % (a, k, a // k, a // k, b)
            else: c = 'Mỗi cột có $%d=%d\\cdot %d$ ô, đặt $%d$ thanh dọc. Làm như vậy với cả $%d$ cột.' % (b, k, b // k, b // k, a)
            if r.random() < .5: return
            return {'de': de, 'giai': buoc(('Chỉ ra cách lát', c)), 'dap': 'Có.'}
        L = [sum((x + y) % k == c for x in range(a) for y in range(b)) for c in range(k)]; mx, mn = L.index(max(L)), L.index(min(L)); assert max(L) > min(L)
        return {'de': de, 'giai': buoc(('Đánh số các ô', 'Ô ở hàng $i$, cột $j$ (đếm từ $0$) được ghi số dư của $i+j$ khi chia cho $%d$. Mỗi thanh $1\\times %d$, dù ngang hay dọc, chứa đúng một ô của mỗi số $0,1,\\ldots,%d$.\n\n@@0' % (k, k, k - 1)), ('Đếm số ô', 'Nếu lát được thì số ô ghi mỗi số phải bằng nhau, bằng $\\dfrac{%d}{%d}=%d$. Nhưng đếm trên bảng thì có $%d$ ô ghi số $%d$ và $%d$ ô ghi số $%d$.' % (a * b, k, a * b // k, max(L), mx, min(L), mn)), ('Kết luận', 'Mâu thuẫn, nên không lát được (dù $%d$ chia hết cho $%d$).' % (a * b, k))), 'dap': 'Không.', 'hinh': [vebang(a, b, so_=lambda x, y: (x + y) % k, mau=lambda x, y: 20 if (x + y) % k == mx else 0, rong=min(6.6, .5 * a))]}
    if kieu == 'domino':
        a, b = r.randint(4, 9), r.randint(4, 8)
        if a * b % 2: a += 1
        A, B = [(r.randrange(a), r.randrange(b)) for _ in range(2)]
        if A == B: return
        cg_ = (sum(A) + sum(B)) % 2 == 0; 
        if cg_ and r.random() < .45: return
        ten = lambda z: 'hàng $%d$, cột $%d$' % (b - z[1], z[0] + 1)
        de = 'Từ bảng $%d\\times %d$ (%d hàng, %d cột) bỏ đi ô ở %s và ô ở %s. Có thể lát kín phần còn lại bằng các quân domino $1\\times 2$ hay không?\n\n@@0' % (b, a, b, a, ten(A), ten(B)); H0 = vebang(a, b, cam=(A, B)); H0.chu = 'Bảng bỏ đi hai ô'
        if cg_: return {'de': de, 'giai': buoc(('Tô màu bàn cờ', 'Tô đen trắng xen kẽ. Mỗi quân domino chiếm một ô đen và một ô trắng, nên nếu lát được thì số ô đen bằng số ô trắng.\n\n@@1'), ('Đếm', 'Bảng ban đầu có $%d$ ô mỗi màu. Hai ô bị bỏ cùng màu (tổng số hàng và số cột của chúng là $%d$ và $%d$, cùng tính chẵn lẻ), nên còn $%d$ ô màu này và $%d$ ô màu kia. Không lát được.' % (a * b // 2, b - A[1] + A[0] + 1, b - B[1] + B[0] + 1, a * b // 2 - 2, a * b // 2))), 'dap': 'Không.', 'hinh': [H0, vebang(a, b, cam=(A, B), mau=lambda x, y: 25 if (x + y) % 2 else 0)], 'khoa': str((a, b, A, B))}
        # chu trình Hamilton (Gomory)
        def chutrinh(a, b):
            if b % 2 == 0: 
                C = [(0, y) for y in range(b)]
                for y in range(b - 1, -1, -1): C += [(x, y) for x in (range(1, a) if (b - 1 - y) % 2 == 0 else range(a - 1, 0, -1))]
                return C
            return [(y, x) for x, y in chutrinh(b, a)]
        C = chutrinh(a, b); N = len(C); assert N == a * b == len(set(C)) and all(abs(C[i][0] - C[i - 1][0]) + abs(C[i][1] - C[i - 1][1]) == 1 for i in range(N))
        i, j = sorted((C.index(A), C.index(B))); Q = [(C[u], C[u + 1]) for u in range(i + 1, j, 2)] + [(C[u % N], C[(u + 1) % N]) for u in range(j + 1, i + N, 2)]; assert sorted(z for q in Q for z in q) == sorted(set(C) - {A, B})
        return {'de': de, 'giai': buoc(('Nhận xét', 'Tô bàn cờ thì hai ô bị bỏ khác màu, nên còn lại số ô đen bằng số ô trắng, chưa có mâu thuẫn. Ta tìm cách lát.'), ('Đi vòng quanh bảng', 'Vì bảng có một cạnh chẵn nên có đường khép kín đi qua mỗi ô đúng một lần, mỗi bước sang ô kề cạnh. Bỏ hai ô khác màu, đường này bị cắt thành hai đoạn (hoặc một đoạn), mỗi đoạn có số ô chẵn vì màu các ô xen kẽ.'), ('Lát theo đường đi', 'Đặt các quân domino nối tiếp nhau dọc theo từng đoạn. Kết quả:\n\n@@1')), 'dap': 'Có.', 'hinh': [H0, vebang(a, b, quan=Q, cam=(A, B))], 'khoa': str((a, b, A, B))}
    if kieu == 'T':
        T4 = [[(0, 0), (1, 0), (2, 0), (1, 1)], [(0, 0), (-1, 1), (0, 1), (1, 1)], [(0, 0), (0, 1), (0, 2), (1, 1)], [(0, 0), (0, 1), (0, 2), (-1, 1)]]; a, b = r.randint(4, 14), r.randint(4, 14)
        if a * b % 4: return
        de = 'Có thể lát kín bảng $%d\\times %d$ (%d hàng, %d cột) bằng các quân hình chữ T gồm $4$ ô vuông (được xoay) hay không?' % (b, a, b, a)
        if a % 4 == 0 and b % 4 == 0:
            Q = lat(4, 4, T4); H = vebang(4, 4, quan=Q); H.chu = 'Lát khối 4 × 4 bằng bốn quân chữ T'; return {'de': de, 'giai': buoc(('Lát khối $4\\times 4$', 'Bốn quân chữ T lát được khối $4\\times 4$:\n\n@@0'), ('Ghép các khối', 'Vì $%d$ và $%d$ đều chia hết cho $4$ nên chia được bảng thành $%d$ khối $4\\times 4$.' % (b, a, a * b // 16))), 'dap': 'Có.', 'hinh': [H]}
        if a * b % 8 != 4: return
        N = a * b // 4; H = vebang(5, 3, mau=lambda x, y: 25 if (x + y) % 2 else 0, quan=[[(0, 0), (1, 0), (2, 0), (1, 1)], [(2, 1), (3, 1), (4, 1), (3, 2)]]); H.chu = 'Quân chữ T trên bảng tô bàn cờ'
        return {'de': de, 'giai': buoc(('Số quân', 'Bảng có $%d$ ô nên cần $%d$ quân, là số lẻ.' % (a * b, N)), ('Tô màu bàn cờ', 'Mỗi quân chữ T chiếm $1$ hoặc $3$ ô đen, tức là một số lẻ.\n\n@@0'), ('Mâu thuẫn', 'Tổng của $%d$ (số lẻ) số lẻ là số lẻ. Nhưng số ô đen là $%d$, là số chẵn. Không lát được.' % (N, a * b // 2))), 'dap': 'Không.', 'hinh': [H]}
    if kieu == 'L3':
        a, b = r.randint(2, 14), r.randint(2, 14); L3 = [[(0, 0), (1, 0), (0, 1)], [(0, 0), (1, 0), (1, 1)], [(0, 0), (0, 1), (1, 1)], [(0, 0), (0, 1), (-1, 1)]]; de = 'Có thể lát kín bảng $%d\\times %d$ (%d hàng, %d cột) bằng các quân hình chữ L gồm $3$ ô vuông (được xoay) hay không?' % (b, a, b, a)
        if a * b % 3:
            if r.random() < .8: return
            return {'de': de, 'giai': buoc(('Kiểm tra diện tích', '$%d\\cdot %d=%d$ không chia hết cho $3$. Không lát được.' % (b, a, a * b))), 'dap': 'Không.'}
        if 3 in (a, b) and a * b % 2:
            n = a * b // 3; H = vebang(a, b, mau=lambda x, y: 35 if x % 2 == 0 and y % 2 == 0 else 0); H.chu = 'Các ô ở hàng lẻ và cột lẻ'
            return {'de': de, 'giai': buoc(('Tô màu', 'Tô các ô nằm ở hàng lẻ và cột lẻ: có $2\\cdot %d=%d$ ô.\n\n@@0' % ((n + 1) // 2, n + 1)), ('Mỗi quân chiếm nhiều nhất một ô đã tô', 'Quân chữ L nằm gọn trong một khối $2\\times 2$, mà mỗi khối $2\\times 2$ chứa đúng một ô đã tô.'), ('Mâu thuẫn', 'Cần $%d$ quân, chiếm nhiều nhất $%d$ ô đã tô, nhưng có $%d$ ô. Không lát được.' % (n, n, n + 1))), 'dap': 'Không.', 'hinh': [H]}
        # có một cạnh chẵn: chia thành khối 2x3
        if a % 2 == 0 and b % 3 == 0: kh = ('Mỗi khối gồm $3$ hàng, $2$ cột. Vì $%d$ chia hết cho $3$ và $%d$ chia hết cho $2$ nên chia được bảng thành $%d$ khối như vậy.' % (b, a, a * b // 6))
        elif b % 2 == 0 and a % 3 == 0: kh = ('Mỗi khối gồm $2$ hàng, $3$ cột. Vì $%d$ chia hết cho $2$ và $%d$ chia hết cho $3$ nên chia được bảng thành $%d$ khối như vậy.' % (b, a, a * b // 6))
        elif a % 6 == 0 or b % 6 == 0:
            m, n, tm, tn = (a, b, 'cột', 'hàng') if a % 6 == 0 else (b, a, 'hàng', 'cột')
            if n < 2 or n % 2 == 0 or n % 3 == 0: return
            q = (n - 3) // 2; kh = '$%d$ chia hết cho $6$ nên các dải rộng $2$ và dải rộng $3$ dài $%d$ đều chia được thành khối $2\\times 3$. Viết $%d=%s3$: chia $%d$ %s thành %s một dải $3$ %s.' % (m, m, n, '2\\cdot %d+' % q if q > 1 else '2+', n, tn, ('$%d$ dải $2$ %s và' % (q, tn)), tn)
        else: return
        H = vebang(3, 2, quan=[[(0, 0), (1, 0), (0, 1)], [(2, 0), (2, 1), (1, 1)]], rong=2.0); H.chu = 'Hai quân chữ L ghép thành khối 2 × 3'
        return {'de': de, 'giai': buoc(('Ghép khối $2\\times 3$', 'Hai quân chữ L ghép được thành hình chữ nhật $2\\times 3$:\n\n@@0'), ('Chia bảng thành các khối', kh)), 'dap': 'Có.', 'hinh': [H]}
    if kieu == 'itnhat':
        if r.random() < .5:
            k = r.randint(3, 6); a, b = r.randint(k, 12), r.randint(k, 12); r1, r2 = a % k, b % k
            if r1 + r2 > k or (r1 == 0 and r2 == 0 and r.random() < .5): return
            M = (a * b - r1 * r2) // k; L = [sum((x + y) % k == c for x in range(a) for y in range(b)) for c in range(k)]; c = L.index(min(L)); assert min(L) == M
            de = 'Cần tô màu ít nhất bao nhiêu ô của bảng $%d\\times %d$ (%d hàng, %d cột) để mọi thanh $1\\times %d$ (nằm ngang hoặc dọc) đều chứa ít nhất một ô được tô?' % (b, a, b, a, k)
            c1 = [('Phần gồm $%d$ cột đầu: mỗi hàng' % (a - r1) if r1 else 'Mỗi hàng') + ' đặt $%d$ thanh ngang, được $%d\\cdot %d=%d$ thanh.' % (a // k, b, a // k, b * (a // k))] + (['Phần còn lại gồm $%d$ cột: mỗi cột đặt $%d$ thanh dọc, được $%d\\cdot %d=%d$ thanh.' % (r1, b // k, r1, b // k, r1 * (b // k))] if r1 else []); assert b * (a // k) + r1 * (b // k) == M
            return {'de': de, 'giai': buoc(('Chặn dưới: đặt các thanh rời nhau', '\n'.join('- ' + z for z in c1) + '\n\nCó $%d$ thanh không chung ô nào, mỗi thanh cần ít nhất một ô được tô, nên cần ít nhất $%d$ ô.' % (M, M)), ('Cách tô $%d$ ô' % M, 'Đếm hàng, cột từ $0$, tô các ô ở hàng $i$, cột $j$ (từ dưới lên, từ trái sang) mà $i+j\\equiv %d\\pmod{%d}$. Mọi thanh $1\\times %d$ chứa đúng một ô như vậy, và có đúng $%d$ ô được tô.\n\n@@0' % (c, k, k, M))), 'dap': '$%d$ ô.' % M, 'may': {'hoi': 'Số ô ít nhất', 'dap': [M]}, 'hinh': [vebang(a, b, mau=lambda x, y: 45 if (x + y) % k == c else 0)]}
        k, l = r.choice([(2, 2), (2, 2), (3, 3), (2, 3)]); a, b = r.randint(5, 13), r.randint(5, 13)
        if k != l: return
        M = (a // k) * (b // k); H = vebang(a, b, mau=lambda x, y: 45 if x % k == k - 1 and y % k == k - 1 else 0)
        return {'de': 'Cần tô màu ít nhất bao nhiêu ô của bảng $%d\\times %d$ (%d hàng, %d cột) để mọi hình vuông $%d\\times %d$ của bảng đều chứa ít nhất một ô được tô?' % (b, a, b, a, k, k), 'giai': buoc(('Chặn dưới: đặt các hình vuông rời nhau', 'Xếp được $%d$ hình vuông $%d\\times %d$ theo chiều ngang và $%d$ hình theo chiều dọc, tất cả $%d\\cdot %d=%d$ hình không chung ô nào. Mỗi hình cần ít nhất một ô được tô, nên cần ít nhất $%d$ ô.' % (a // k, k, k, b // k, a // k, b // k, M, M)), ('Cách tô $%d$ ô' % M, 'Tô các ô có số hàng và số cột đều chia hết cho $%d$ (đếm từ $1$, hàng tính từ dưới lên). Trong $%d$ hàng liên tiếp có đúng một hàng mang số chia hết cho $%d$, cột cũng vậy, nên hình vuông $%d\\times %d$ nào cũng chứa một ô được tô.\n\n@@0' % (k, k, k, k, k))), 'dap': '$%d$ ô.' % M, 'may': {'hoi': 'Số ô ít nhất', 'dap': [M]}, 'hinh': [H]}
    a, b = r.randrange(4, 15, 2), r.randrange(4, 15, 2); w = (a // 2) * (b // 2); p = r.randint(1, w - 1)
    if (w - p) % 2 == 0 or w < 4: return
    q = (a * b - 4 * p) // 4; H = vebang(a, b, mau=lambda x, y: 35 if x % 2 == 0 and y % 2 == 0 else 0)
    return {'de': 'Có thể lát kín bảng $%d\\times %d$ (%d hàng, %d cột) bằng đúng $%d$ quân $2\\times 2$ và $%d$ quân $1\\times 4$ (được xoay dọc) hay không?' % (b, a, b, a, p, q), 'giai': buoc(('Kiểm tra diện tích', '$4\\cdot %d+4\\cdot %d=%d=%d\\cdot %d$, chưa có mâu thuẫn.' % (p, q, a * b, b, a)), ('Tô màu', 'Tô các ô ở hàng lẻ và cột lẻ: có $%d\\cdot %d=%d$ ô.\n\n@@0' % (b // 2, a // 2, w)), ('Số ô đã tô trong mỗi quân', 'Quân $2\\times 2$ luôn chứa đúng $1$ ô đã tô. Quân $1\\times 4$ chứa $0$ hoặc $2$ ô đã tô, là số chẵn.'), ('Mâu thuẫn', 'Số ô đã tô cùng tính chẵn lẻ với số quân $2\\times 2$. Nhưng $%d$ và $%d$ khác tính chẵn lẻ. Không lát được.' % (w, p))), 'dap': 'Không.', 'hinh': [H]}
