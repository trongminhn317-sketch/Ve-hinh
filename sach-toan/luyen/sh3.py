# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Số học, phần 3."""
from khung import *

def vgt(n, p):
    k = 0
    while n: n //= p; k += n
    return k
def _leg(n, p):
    """dòng tính v_p(n!)"""
    q = p; L = []; V = []
    while q <= n: L.append('\\left\\lfloor\\frac{%s}{%s}\\right\\rfloor' % (so(n), so(q))); V.append(n // q); q *= p
    if not V: return 'v_{%d}(%s!)=0' % (p, so(n)), 0
    if len(L) > 5: L = L[:2] + ['\\cdots', L[-1]]
    return 'v_{%d}(%s!)=%s=%s' % (p, so(n), '+'.join(L), '+'.join(map(so, V)) + ('=' + so(sum(V)) if len(V) > 1 else '')), sum(V)
@dang('sh', 'Số mũ của p trong giai thừa', n=44)
def giai_thua(r, t):
    r"""Công thức Legendre: với $p$ nguyên tố,
    $$v_p(n!)=\left\lfloor\frac np\right\rfloor+\left\lfloor\frac n{p^2}\right\rfloor+\left\lfloor\frac n{p^3}\right\rfloor+\cdots=\frac{n-s_p(n)}{p-1},$$
    trong đó $s_p(n)$ là tổng các chữ số của $n$ viết trong hệ cơ số $p$.

    - $n!$ tận cùng bằng đúng $v_5(n!)$ chữ số $0$, vì $v_2(n!)\ge v_5(n!)$.
    - Định lý Kummer: $v_p\left(\dbinom nk\right)$ bằng số lần nhớ khi cộng $k$ và $n-k$ trong hệ cơ số $p$.
    - Muốn tìm $n$ nhỏ nhất để $p^k\mid n!$, ước lượng $n\approx k(p-1)$ rồi thử các bội của $p$ gần đó."""
    k = r.choice(['tc', 'tohop', 'nho', 'boi', 'legendre'])
    if k == 'legendre':
        p, n = r.choice([2, 3, 5, 7, 11, 13]), r.randint(30, 200 + int(2500 * t)); s, v = _leg(n, p); 
        if n < p * p: return
        return {'de': 'Tìm số mũ của $%d$ trong phân tích tiêu chuẩn của $%s!$.' % (p, so(n)), 'giai': buoc(('Áp dụng công thức Legendre', hien(s + '.')), ('Kiểm tra bằng tổng chữ số', 'Viết $%s$ trong hệ cơ số $%d$, tổng các chữ số là $%d$. Công thức thứ hai cho $\\dfrac{%s-%d}{%d}=%d$, khớp.' % (so(n), p, n - v * (p - 1), so(n), n - v * (p - 1), p - 1, v))), 'dap': '$%d$.' % v, 'may': {'hoi': 'Số mũ', 'dap': [v]}}
    if k == 'tc':
        n = r.randint(30, 300 + int(4000 * t)); s, v = _leg(n, 5); s2, v2 = _leg(n, 2)
        return {'de': 'Số $%s!$ tận cùng bằng bao nhiêu chữ số $0$?' % so(n), 'giai': buoc(('Chuyển về số mũ', 'Số chữ số $0$ tận cùng là số $k$ lớn nhất để $10^k\\mid %s!$, tức $k=\\min\\{v_2(%s!);v_5(%s!)\\}$. Vì cứ $5$ số liên tiếp có ít nhất $2$ số chẵn nên $v_2\\ge v_5$, vậy $k=v_5(%s!)$.' % ((so(n),) * 4)), ('Tính $v_5$', hien(s + '.'))), 'dap': '$%d$ chữ số $0$.' % v, 'may': {'hoi': 'Số chữ số 0 tận cùng', 'dap': [v]}}
    if k == 'tohop':
        p, n = r.choice([2, 3, 5, 7]), r.randint(20, 60 + int(250 * t)); a = r.randint(8, n // 2); v = vgt(n, p) - vgt(a, p) - vgt(n - a, p); assert v == vp(math.comb(n, a), p)
        if v == 0 and r.random() < .6: return
        L = [_leg(x, p)[0] for x in (n, a, n - a)]
        return {'de': 'Tìm số mũ của $%d$ trong phân tích tiêu chuẩn của $\\dbinom{%d}{%d}$.' % (p, n, a), 'giai': buoc(('Viết theo giai thừa', '$\\dbinom{%d}{%d}=\\dfrac{%d!}{%d!\\,%d!}$ nên số mũ cần tìm là $v_{%d}(%d!)-v_{%d}(%d!)-v_{%d}(%d!)$.' % (n, a, n, a, n - a, p, n, p, a, p, n - a)), ('Tính từng số mũ', '$$\\begin{aligned}\n' + ' \\\\\n'.join(x.replace('=', '&=', 1) for x in L) + '\n\\end{aligned}$$'), ('Kết luận', 'Số mũ cần tìm là $%d-%d-%d=%d$. Theo định lý Kummer, khi cộng $%d$ và $%d$ trong hệ cơ số $%d$ có đúng $%d$ lần nhớ.' % (vgt(n, p), vgt(a, p), vgt(n - a, p), v, a, n - a, p, v))), 'dap': '$%d$.' % v, 'may': {'hoi': 'Số mũ', 'dap': [v]}}
    if k == 'nho':
        p, e = r.choice([2, 3, 5, 7]), r.randint(5, 20 + int(120 * t)); n = p
        while vgt(n, p) < e: n += p
        v, w = vgt(n, p), vgt(n - p, p)
        return {'de': 'Tìm số nguyên dương $n$ nhỏ nhất để $%d^{%d}\\mid n!$.' % (p, e), 'giai': buoc(('Nhận xét', 'Hàm $v_{%d}(n!)$ không giảm và chỉ tăng khi $n$ là bội của $%d$, nên số cần tìm là bội của $%d$. Vì $v_{%d}(n!)<\\dfrac n{%s}$ nên cần $n>%s$.' % (p, p, p, p, p - 1 if p > 2 else 1, so(e * (p - 1))) if p > 2 else 'Hàm $v_2(n!)$ không giảm và chỉ tăng khi $n$ chẵn, nên số cần tìm là số chẵn. Vì $v_2(n!)<n$ nên cần $n>%d$.' % e), ('Thử các bội của $%d$' % p, '$$\\begin{aligned}\n%s \\\\\n%s\n\\end{aligned}$$' % (_leg(n - p, p)[0].replace('=', '&=', 1) + '<%d,' % e, _leg(n, p)[0].replace('=', '&=', 1) + '\\ge %d.' % e) if n > p else hien(_leg(n, p)[0])), ('Kết luận', 'Bội liền trước là $%d$ chưa đủ, còn $%d$ đã đủ.' % (n - p, n))), 'dap': '$n=%d$.' % n, 'may': {'hoi': 'n nhỏ nhất', 'dap': [n]}}
    m, n = r.choice([6, 12, 15, 18, 20, 24, 28, 36, 45, 48, 72, 75, 98, 100]), r.randint(30, 100 + int(600 * t)); P = sorted(pt(m).items()); V = [(p, e, vgt(n, p)) for p, e in P]; kq = min(v // e for _, e, v in V); assert math.factorial(n) % m ** kq == 0 and math.factorial(n) % m ** (kq + 1)
    return {'de': 'Tìm số nguyên dương $k$ lớn nhất để $%d^k\\mid %d!$.' % (m, n), 'giai': buoc(('Phân tích', '$%s$ nên %s.' % ('%d=%s' % (m, ptt(m)), ' và '.join('cần $%sk\\le v_{%d}(%d!)$' % ('' if e == 1 else e, p, n) for p, e in P))), ('Tính các số mũ', '$$\\begin{aligned}\n' + ' \\\\\n'.join(_leg(n, p)[0].replace('=', '&=', 1) for p, _ in P) + '\n\\end{aligned}$$'), ('So sánh', ' và '.join('$k\\le %s=%d$' % ('\\left\\lfloor\\frac{%d}{%d}\\right\\rfloor' % (v, e) if e > 1 else 'v_{%d}(%d!)' % (p, n), v // e) for p, e, v in V) + '. Vậy $k$ lớn nhất là $%d$.' % kq)), 'dap': '$k=%d$.' % kq, 'may': {'hoi': 'k lớn nhất', 'dap': [kq]}}

@dang('sh', 'Bổ đề nâng số mũ', 'tinh+', n=46)
def lte(r, t):
    r"""Cho $p$ nguyên tố, $a,b$ nguyên không chia hết cho $p$.

    - $p$ lẻ, $p\mid a-b$: $v_p(a^n-b^n)=v_p(a-b)+v_p(n)$.
    - $p$ lẻ, $p\mid a+b$, $n$ lẻ: $v_p(a^n+b^n)=v_p(a+b)+v_p(n)$.
    - $p=2$, $n$ chẵn: $v_2(a^n-b^n)=v_2(a-b)+v_2(a+b)+v_2(n)-1$.

    Nếu $p\nmid a-b$ thì chưa dùng được: tìm số mũ nhỏ nhất $d$ để $p\mid a^d-b^d$, viết $n=dm$ rồi áp dụng cho $A=a^d$, $B=b^d$. Trước khi dùng luôn ghi rõ điều kiện đã kiểm tra."""
    k = r.choice(['tru', 'cong', 'hai', 'cap', 'nho', 'nho'] if t > .25 else ['tru', 'cong', 'hai'])
    p = 2 if k == 'hai' else r.choice([3, 5, 7, 11, 13] if t > .3 else [3, 5, 7]); H = 15 + int(40 * t)
    if k in ('tru', 'cong', 'hai'):
        a, b = r.randint(2, H), r.randint(1, H); sg = '+' if k == 'cong' else '-'; x = a + b if k == 'cong' else a - b
        n = r.choice([1, 2, 3, 4, 5, 7]) * p ** r.randint(1, 4 if p < 7 else 2)
        if a <= b or a % p == 0 or b % p == 0 or x % p or gcd(a, b) > 1 or (k == 'cong' and n % 2 == 0) or n < 5 or n > 700: return
        v = vp(pow(a, n) - pow(b, n) if k != 'cong' else a ** n + b ** n, p); bt = '%d^{%d}%s%s' % (a, n, sg, '%d^{%d}' % (b, n) if b > 1 else '1')
        if k == 'hai':
            f = [vp(a - b, 2), vp(a + b, 2), vp(n, 2)]; assert v == sum(f) - 1
            g = buoc(('Kiểm tra điều kiện', '$%d$ và $%d$ đều lẻ, $n=%d$ chẵn, nên\n%s' % (a, b, n, hien('v_2(%s)=v_2(%d-%d)+v_2(%d+%d)+v_2(%d)-1.' % (bt, a, b, a, b, n), 1))), ('Tính từng số mũ', ', '.join('$%d=%s$' % (z, ptt(z)) for z in (a - b, a + b, n)) + ' nên các số mũ của $2$ lần lượt là $%d$, $%d$, $%d$.' % tuple(f)), ('Kết luận', 'Thay vào (1): $%d+%d+%d-1=%d$.' % (*f, v)))
        else:
            f = [vp(x, p), vp(n, p)]; assert v == sum(f)
            g = buoc(('Kiểm tra điều kiện', '$%d$ là số nguyên tố lẻ, không là ước của $%d$ và $%d$, và $%d\\mid %d%s%d=%d$%s. Theo bổ đề nâng số mũ\n%s' % (p, a, b, p, a, sg, b, x, '; số mũ $%d$ lẻ' % n if k == 'cong' else '', hien('v_{%d}(%s)=v_{%d}(%d)+v_{%d}(%d).' % (p, bt, p, x, p, n), 1))), ('Tính', '$%d=%s$ và $%d=%s$ nên số mũ cần tìm là $%d+%d=%d$.' % (x, ptt(x), n, ptt(n), *f, v)))
        return {'de': 'Tìm số mũ của $%d$ trong phân tích tiêu chuẩn của $%s$.' % (p, bt), 'giai': g, 'dap': '$%d$.' % v, 'may': {'hoi': 'Số mũ', 'dap': [v]}}
    a = r.randint(2, H); 
    if a % p in (0, 1): return
    d = cap_mod(a, p); u = vp(a ** d - 1, p)
    if d < 2: return
    c = d % 2 == 0 and r.random() < .5   # a^e = -1
    bl = '$' + ',\\ '.join('%d^{%d}\\equiv %d' % (a, i, pow(a, i, p)) for i in range(1, d + 1)) + '\\pmod{%d}$' % p
    if d > 6: return
    if k == 'cap':
        n = d * r.choice([1, 2, 3, 5]) * p ** r.randint(1, 3 if p < 7 else 2); v = u + vp(n, p); assert v == vp(pow(a, n) - 1, p) if n < 3000 else True
        if n > 3000: return
        return {'de': 'Tìm số mũ của $%d$ trong phân tích tiêu chuẩn của $%d^{%d}-1$.' % (p, a, n), 'giai': buoc(('Tìm số mũ nhỏ nhất', '$%d\\nmid %d-1$ nên chưa dùng ngay được bổ đề nâng số mũ. Ta có %s, vậy cấp của $%d$ theo modulo $%d$ là $%d$.' % (p, a, bl, a, p, d)), ('Đổi cơ số', 'Đặt $A=%d^{%d}=%s$ thì $%d^{%d}=A^{%d}$, $%d\\mid A-1$ và $%d\\nmid A$. Bổ đề nâng số mũ cho\n%s' % (a, d, so(a ** d), a, n, n // d, p, p, hien('v_{%d}(A^{%d}-1)=v_{%d}(A-1)+v_{%d}(%d).' % (p, n // d, p, p, n // d), 1))), ('Tính', '$A-1=%s=%s$ có số mũ $%d$; $%d$ có số mũ $%d$. Tổng là $%d$.' % (so(a ** d - 1), ptt(a ** d - 1), u, n // d, vp(n, p), v))), 'dap': '$%d$.' % v, 'may': {'hoi': 'Số mũ', 'dap': [v]}}
    e = r.randint(u + 1, u + 3 + int(97 * t * t)); n = (d // 2 if c else d) * p ** (e - u); dd = d // 2 if c else d
    if len(ptt(a ** dd + (1 if c else -1))) > 60: return
    A = a ** dd; X = A + 1 if c else A - 1
    if vp(X, p) != u: return
    if n < 2000: assert vp(a ** n + (1 if c else -1), p) == e and all(vp(a ** j + (1 if c else -1), p) < e for j in range(1, n))
    kq = '%s%s' % ('' if dd == 1 else '%d\\cdot ' % dd, mu(p, e - u))
    s1 = '%s, vậy cấp của $%d$ theo modulo $%d$ là $%d$.' % (bl, a, p, d) + (' Do đó $%d\\mid %d^n+1$ khi và chỉ khi $n\\equiv %d\\pmod{%d}$, tức $n=%s$ với $m$ lẻ.' % (p, a, dd, d, 'm' if dd == 1 else '%dm' % dd) if c else ' Do đó $%d\\mid %d^n-1$ khi và chỉ khi $n=%dm$.' % (p, a, d))
    s2 = 'Đặt $A=%d%s$. Vì $%d\\mid A%s$, $%d\\nmid A$%s nên\n%s' % (a, '^{%d}=%s' % (dd, so(A)) if dd > 1 else '', p, '+1' if c else '-1', p, ' và $m$ lẻ' if c else '', hien('v_{%d}(A^m%s)=v_{%d}(%s)+v_{%d}(m)=%d+v_{%d}(m).' % (p, '+1' if c else '-1', p, so(X), p, u, p), 1))
    s3 = 'Cần $%d+v_{%d}(m)\\ge %d$, tức $%s\\mid m$. Nhỏ nhất là $m=%s$%s, khi đó $n=%s$.' % (u, p, e, mu(p, e - u), mu(p, e - u), ' (đây là số lẻ)' if c else '', kq)
    return {'de': 'Tìm số nguyên dương $n$ nhỏ nhất để $%d^{%d}\\mid %d^n%s1$.' % (p, e, a, '+' if c else '-'), 'giai': buoc(('Tìm các $n$ để có ước $%d$' % p, s1), ('Áp dụng bổ đề nâng số mũ', s2), ('Tìm $n$ nhỏ nhất', s3)), 'dap': '$n=%s$.' % kq, **({'may': {'hoi': 'n nhỏ nhất', 'dap': [n]}} if n < 10 ** 7 else {})}

@dang('sh', 'Các hàm số học', n=40)
def ham_so_hoc(r, t):
    r"""Với $n=p_1^{a_1}p_2^{a_2}\cdots p_k^{a_k}$:
    $$\tau(n)=\prod(a_i+1),\qquad \sigma(n)=\prod\frac{p_i^{a_i+1}-1}{p_i-1},\qquad \varphi(n)=n\prod\left(1-\frac1{p_i}\right).$$

    - Tích tất cả các ước dương của $n$ là $n^{\tau(n)/2}$.
    - Số ước dương là số chính phương: mỗi số mũ chọn chẵn, có $\prod\left(\left\lfloor\frac{a_i}2\right\rfloor+1\right)$ ước.
    - Số ước dương chia hết cho $d$ bằng $\tau(n/d)$ khi $d\mid n$."""
    k = r.choice(['tinh', 'dem', 'dem', 'nguoc', 'nguoc2']); 
    if k in ('tinh', 'dem'):
        P = sorted(r.sample([2, 3, 5, 7, 11, 13], r.choice([2, 3, 3, 4]))); E = [r.randint(1, 5 if p < 5 else 2 if p < 11 else 1) for p in P]; n = math.prod(p ** e for p, e in zip(P, E))
        if n < 100 or n > 10 ** 6 * (1 + 9 * t): return
        U = uoc(n) if n < 10 ** 9 else []; T = math.prod(e + 1 for e in E); assert T == len(U); ps_ = ptt(n)
        if k == 'tinh':
            S = math.prod((p ** (e + 1) - 1) // (p - 1) for p, e in zip(P, E)); assert S == sum(U); f = phi(n)
            return {'de': 'Cho $n=%s$. Tính số ước dương, tổng các ước dương của $n$ và số các số nguyên dương không vượt quá $n$ nguyên tố cùng nhau với $n$.' % so(n), 'giai': buoc(('Phân tích', '$n=%s$.' % ps_), ('Số ước', '$\\tau(n)=%s=%d$.' % (''.join('(%d+1)' % e for e in E), T)), ('Tổng các ước', '$\\sigma(n)=%s=%s=%s$.' % ('\\cdot '.join('\\dfrac{%d^{%d}-1}{%d}' % (p, e + 1, p - 1) for p, e in zip(P, E)), '\\cdot '.join(so((p ** (e + 1) - 1) // (p - 1)) for p, e in zip(P, E)), so(S))), ('Hàm Euler', '$\\varphi(n)=%s=%s$.' % ('\\cdot '.join('%d%s(%d-1)' % (p, '^{%d}' % (e - 1) if e > 2 else '', p) if e > 1 else '(%d-1)' % p for p, e in zip(P, E)), so(f)))), 'dap': '$\\tau(n)=%d$, $\\sigma(n)=%s$, $\\varphi(n)=%s$.' % (T, so(S), so(f)), 'may': {'hoi': 'Lần lượt số ước, tổng ước, phi(n)', 'dap': [T, S, f]}}
        kieu = r.choice(['cp', 'le', 'boi']); d = r.choice([z for z in U if 1 < z < 200])
        if kieu == 'cp': kq = math.prod(e // 2 + 1 for e in E); hoi = 'là số chính phương'; g = 'Ước chính phương có dạng $%s$ với các số mũ chẵn. Số cách chọn số mũ lần lượt là %s.' % (''.join('%d^{x_%d}' % (p, i + 1) for i, p in enumerate(P)), ke([e // 2 + 1 for e in E])); assert kq == sum(cphuong(u) for u in U); tich = '\\cdot '.join(str(e // 2 + 1) for e in E)
        elif kieu == 'le':
            if P[0] != 2: return
            kq = T // (E[0] + 1); hoi = 'là số lẻ'; g = 'Ước lẻ không chứa thừa số $2$, nên là ước của $%s$.' % ptt(n // 2 ** E[0]); assert kq == sum(u % 2 for u in U); tich = '\\cdot '.join('(%d+1)' % e for e in E[1:])
        else: kq = len(uoc(n // d)); hoi = 'chia hết cho $%d$' % d; g = 'Ước $%d$-bội có dạng $%dm$ với $m\\mid %s$. Ta có $%s=%s$.' % (d, d, so(n // d), so(n // d), ptt(n // d)); g = g.replace('Ước $%d$-bội' % d, 'Ước chia hết cho $%d$' % d); assert kq == sum(u % d == 0 for u in U); tich = '\\cdot '.join('(%d+1)' % e for _, e in sorted(pt(n // d).items())) or '1'
        return {'de': 'Số $%s$ có bao nhiêu ước dương %s?' % (so(n), hoi), 'giai': buoc(('Phân tích', '$%s=%s$.' % (so(n), ps_)), ('Mô tả các ước cần đếm', g), ('Đếm', 'Theo quy tắc nhân có $%s%s$ ước.' % (tich, '' if tich == str(kq) else '=%d' % kq))), 'dap': '$%d$.' % kq, 'may': {'hoi': 'Số ước', 'dap': [kq]}}
    if k == 'nguoc':
        T = r.choice([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24]); 
        def pt_nhan(T, mx):
            if T == 1: return [[]]
            return [[f] + s for f in range(min(T, mx), 1, -1) if T % f == 0 for s in pt_nhan(T // f, f)]
        C = []
        for f in pt_nhan(T, T): v = math.prod(p ** (x - 1) for p, x in zip([2, 3, 5, 7, 11], f)); C.append((v, f))
        kq = min(C)[0]; assert kq == next(n for n in range(1, 10 ** 6) if len(uoc(n)) == T) if kq < 20000 else True
        return {'de': 'Tìm số nguyên dương nhỏ nhất có đúng $%d$ ước dương.' % T, 'giai': buoc(('Các dạng phân tích', 'Nếu $n=\\prod p_i^{a_i}$ thì $\\prod(a_i+1)=%d$. Để $n$ nhỏ nhất, dùng các số nguyên tố nhỏ nhất và gán số mũ lớn cho số nguyên tố nhỏ.' % T), ('Xét từng cách viết $%d$ thành tích' % T, can(['%d&=%s: \\quad n=%s=%s' % (T, '\\cdot '.join(map(str, f)), '\\cdot '.join('%d%s' % (p, '^{%d}' % (x - 1) if x > 2 else '') for p, x in zip([2, 3, 5, 7, 11], f)), so(v)) for v, f in C])), ('So sánh', 'Số nhỏ nhất là $%s$.' % so(kq))), 'dap': '$%s$.' % so(kq), 'may': {'hoi': 'Số nhỏ nhất', 'dap': [kq]}}
    m = r.choice([z for z in range(4, 74, 2) if z not in (14, 26, 34, 38, 50, 62, 68)]); S = [n for n in range(1, 400) if phi(n) == m]
    if not S: return
    PP = [d + 1 for d in uoc(m) if nto(d + 1)]
    return {'de': 'Tìm tất cả số nguyên dương $n$ thoả mãn $\\varphi(n)=%d$.' % m, 'giai': buoc(('Giới hạn các ước nguyên tố', 'Nếu số nguyên tố $p$ là ước của $n$ thì $p-1\\mid \\varphi(n)=%d$. Các ước của $%d$ là %s, cộng $1$ và chỉ giữ số nguyên tố: $p\\in\\{%s\\}$.' % (m, m, ke(uoc(m)), ';'.join(map(str, PP)))), ('Xét theo ước nguyên tố lớn nhất', '\n'.join('- Ước nguyên tố lớn nhất là $%d$: %s.' % (p, ke(['%d=%s' % (n, ptt(n)) if not nto(n) else str(n) for n in S if max(pt(n)) == p], '; ', '; ') if any(max(pt(n)) == p for n in S) else 'không có $n$ nào') for p in reversed(PP))),
        thu='Với từng số vừa tìm, $\\varphi$ đều bằng $%d$; chẳng hạn $\\varphi(%d)=%d$.' % (m, S[0], m)), 'dap': tap('n', S) + '.', 'may': {'hoi': 'Số giá trị của n', 'dap': [len(S)]}}

def jac(a, n, L):
    """kí hiệu Jacobi, ghi các bước vào L"""
    goc = '\\left(\\frac{%d}{%d}\\right)' % (a, n); kq = 1; a %= n; con = lambda: '%s\\left(\\frac{%d}{%d}\\right)' % ('-' if kq < 0 else '', a, n)
    while a:
        k = 0
        while a % 2 == 0: a //= 2; k += 1
        if k:
            if k % 2 and n % 8 in (3, 5): kq = -kq
            L.append('$%d\\equiv %d\\pmod 8$ nên $\\left(\\frac 2{%d}\\right)=%d$. Tách $2%s$: $%s=%s$.' % (n, n % 8, n, 1 if n % 8 in (1, 7) else -1, '^{%d}' % k if k > 1 else '', goc, con() if a > 1 else so(kq)))
        if a == 1: return kq
        doi = a % 4 == 3 and n % 4 == 3; kq = -kq if doi else kq; d = '$%d$ và $%d$ %s' % (a, n, 'cùng chia $4$ dư $3$ nên đổi chỗ phải đổi dấu' if doi else 'không cùng chia $4$ dư $3$ nên đổi chỗ được'); a, n = n, a; g = con(); a %= n
        L.append(d + ': $%s=%s%s$.' % (goc, g, '=' + (con() if a > 1 else so(kq)) if a > 0 else ''))
        if a == 1: return kq
    return kq if n == 1 else 0
@dang('sh', 'Kí hiệu Legendre và phương trình bậc hai theo modulo p', 'tinh+', n=44)
def legendre(r, t):
    r"""Với $p$ nguyên tố lẻ và $p\nmid a$, đặt $\left(\frac ap\right)=1$ nếu $x^2\equiv a\pmod p$ có nghiệm, $=-1$ nếu vô nghiệm.

    - Tiêu chuẩn Euler: $\left(\frac ap\right)\equiv a^{(p-1)/2}\pmod p$. Riêng $\left(\frac{-1}p\right)=1$ khi và chỉ khi $p\equiv 1\pmod 4$; $\left(\frac 2p\right)=1$ khi và chỉ khi $p\equiv\pm1\pmod 8$.
    - Luật thuận nghịch: $\left(\frac pq\right)=\left(\frac qp\right)$, trừ khi cả hai số cùng chia $4$ dư $3$ thì đổi dấu. Khi hạ bậc có thể dùng như kí hiệu Jacobi, nên không cần phân tích số lẻ thành thừa số.
    - Phương trình $ax^2+bx+c\equiv 0\pmod p$: nhân với $4a$ được $(2ax+b)^2\equiv b^2-4ac$."""
    if r.random() < .5:
        p = r.choice([q for q in NT if 20 < q < 60 + 800 * t]); a = r.randint(2, p - 1)
        if cphuong(a): return
        L = []; k = jac(a, p, L); assert (pow(a, (p - 1) // 2, p) == 1) == (k == 1)
        if not 2 <= len(L) <= 7: return
        n = sum(x * x % p == a for x in range(p)); assert (n == 2) == (k == 1)
        return {'de': 'Phương trình $x^2\\equiv %d\\pmod{%d}$ có nghiệm hay không?' % (a, p), 'giai': buoc(('Đưa về kí hiệu Legendre', '$%d$ là số nguyên tố, cần tính $\\left(\\frac{%d}{%d}\\right)$.' % (p, a, p)), ('Tính bằng luật thuận nghịch', '\n'.join('- ' + z for z in L)), ('Kết luận', '$\\left(\\frac{%d}{%d}\\right)=%d$ nên phương trình %s.' % (a, p, k, 'có đúng hai nghiệm theo modulo $%d$' % p if k == 1 else 'vô nghiệm'))), 'dap': 'Có nghiệm.' if k == 1 else 'Vô nghiệm.', 'may': {'hoi': 'Có nghiệm không? 1 là có, 0 là không', 'dap': [1 if k == 1 else 0]}}
    p = r.choice([q for q in NT if 7 <= q < 25 + 90 * t]); a, b, c = r.randint(1, min(p - 1, 1 if t < .3 else 6)), r.randint(1, 12), r.randint(-12, 12)
    if not c or b % p == 0: return
    D = (b * b - 4 * a * c); d = D % p; S = [x for x in range(p) if (a * x * x + b * x + c) % p == 0]; f = da((a, 'x^2'), (b, 'x'), (c, ''))
    if d == 0: return
    if len(S) == 0 and r.random() < .5: return
    i2 = pow(2 * a, -1, p); de = 'Giải phương trình $%s\\equiv 0\\pmod{%d}$.' % (f, p); s1 = 'Nhân hai vế với $%d$ (nguyên tố cùng nhau với $%d$) rồi tách bình phương:\n%s' % (4 * a, p, hien('(%s)^2\\equiv %d^2-4\\cdot %s=%s\\equiv %s.' % (da((2 * a, 'x'), (b, '')), b, '%d\\cdot %s' % (a, ng(c)) if a > 1 else ng(c), so(D), m_(d, p)), 1))
    if not S: assert pow(d, (p - 1) // 2, p) == p - 1; L = []; jac(d, p, L); return {'de': de, 'giai': buoc(('Đưa về bình phương', s1), ('Xét $%d$ có là thặng dư bậc hai' % d, 'Theo tiêu chuẩn Euler, tính $%d^{%d}\\pmod{%d}$:\n%s' % (d, (p - 1) // 2, p, can(luythua(d, (p - 1) // 2, p, str(d))[0])) + '\n\nKết quả là $-1$ nên $%d$ không là số chính phương theo modulo $%d$.' % (d, p))), 'dap': 'Phương trình vô nghiệm.', 'may': {'hoi': 'Số nghiệm theo mod %d' % p, 'dap': [0]}}
    s = next(x for x in range(1, p) if x * x % p == d); x1, x2 = (s - b) * i2 % p, (-s - b) * i2 % p; assert sorted({x1, x2}) == S
    s2 = '$%d^2=%d\\equiv %d$ nên (1) tương đương $%s\\equiv \\pm %d\\pmod{%d}$.' % (s, s * s, d, da((2 * a, 'x'), (b, '')), s, p); s3 = 'Nghịch đảo của $%d$ theo modulo $%d$ là $%d$. Vậy\n%s' % (2 * a, p, i2, can(['x&\\equiv %d(%d-%d)\\equiv %s' % (i2, s, b, m_(x1, p)), 'x&\\equiv %d(-%d-%d)\\equiv %s' % (i2, s, b, m_(x2, p))]))
    x = S[0]; return {'de': de, 'giai': buoc(('Đưa về bình phương', s1), ('Lấy căn', s2), ('Giải phương trình bậc nhất', s3), thu='$x=%d$: $%s=%d=%s%d\\cdot %d$.' % (x, '+'.join(z for z in ['%d\\cdot %d^2' % (a, x) if a > 1 else '%d^2' % x, '%d\\cdot %d' % (b, x), ng(c)]), a * x * x + b * x + c, '', p, (a * x * x + b * x + c) // p)), 'dap': '$x\\equiv %s$ hoặc $x\\equiv %s$.' % (m_(S[0], p), m_(S[1], p)), 'may': {'hoi': 'Hai nghiệm trong đoạn từ 0 đến %d' % (p - 1), 'dap': S}}
