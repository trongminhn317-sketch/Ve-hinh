# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Đại số, phần 6: dãy số."""
from khung import *

def lt(a, e): return (so(a) if a > 1 else ng(a)) + '^{%s}' % e
def tich(c, p, e):   # c * p^e
    return ('-' if c == -1 else '') + lt(p, e) if abs(c) == 1 else so(c) + '\\cdot ' + lt(p, e)

@dang('ds', 'Công thức tổng quát của dãy truy hồi tuyến tính', n=48)
def tuyentinh(r, t):
    r"""Mục tiêu luôn là tạo ra một cấp số nhân.

    - $u_{n+1}=au_n+b$ ($a\ne 1$): tìm $c$ để $u_{n+1}+c=a(u_n+c)$, tức $c=\dfrac b{a-1}$.
    - $u_{n+1}=au_n+bn+c$: tìm $\alpha,\beta$ để $u_n+\alpha n+\beta$ là cấp số nhân.
    - $u_{n+1}=au_n+kd^n$ ($d\ne a$): tìm $\gamma$ để $u_n+\gamma d^n$ là cấp số nhân. Nếu $d=a$ thì chia hai vế cho $a^{n+1}$.
    - $u_{n+2}=pu_{n+1}+qu_n$: giải $x^2=px+q$. Hai nghiệm phân biệt $x_1,x_2$ thì $u_n=Ax_1^{n-1}+Bx_2^{n-1}$; nghiệm kép $x_0$ thì $u_n=(A+Bn)x_0^{n-1}$. Tìm $A,B$ từ hai số hạng đầu."""
    kieu = r.choice(['1', '1', '2', '2', 'kep', 'n', 'd', 'da'] if t > .3 else ['1', '1', '2', 'n']); a = r.choice([2, 3, 4, 5, -1, -2, -3, 2, 3])
    def xong(de, g, kq, U, V):
        assert all(U[i] == V(i + 1) for i in range(len(U))), (de, U, [V(i + 1) for i in range(len(U))]); m = 6
        return {'de': 'Cho dãy số $(u_n)$: %s với mọi $n\\ge 1$. Tìm công thức tổng quát của $u_n$.' % de, 'giai': buoc(*g, thu='%s theo truy hồi; công thức cho cùng các giá trị này.' % ke(['u_%d=%s' % (i + 1, so(U[i])) for i in range(3)])), 'dap': '$u_n=%s$ với mọi $n\\ge 1$.' % kq, 'may': {'hoi': 'u_%d' % m, 'dap': [U[m - 1]]}}
    if kieu == '1':
        c = r.choice([i for i in range(-9, 10) if i]); b = c * (a - 1); u1 = r.randint(-5, 9); C = u1 + c
        if not C or a == 1: return
        U = [u1]; [U.append(a * U[-1] + b) for _ in range(9)]; kq = '%s%s' % (tich(C, a, 'n-1'), cong(-c))
        return xong('$u_1=%s$, $u_{n+1}=%s$' % (so(u1), da((a, 'u_n'), (b, ''))), [('Tạo cấp số nhân', 'Tìm $c$ để $u_{n+1}+c=%s(u_n+c)$: $%s=%s$, tức $c=%s$. Đặt $v_n=u_n%s$ thì $v_{n+1}=%s$.' % (so(a) if a != -1 else '-', da((a - 1, 'c')), so(b), so(c), cong(c), da((a, 'v_n')))), ('Tính $v_n$', '$v_1=%s$ nên $v_n=%s$, suy ra $u_n=%s$.' % (so(C), tich(C, a, 'n-1'), kq))], kq, U, lambda n: C * a ** (n - 1) - c)
    if kieu in ('2', 'kep'):
        x1 = r.choice([1, 2, 3, 4, 5, -1, -2]); x2 = r.choice([1, 2, 3, 4, -1, -2, -3]) if kieu == '2' else r.choice([2, 3, -2, 4, -3, 5]); x1 = x2 if kieu == 'kep' else x1; A, B = r.choice([i for i in range(-5, 6) if i]), r.choice([i for i in range(-4, 5) if i]); p, q = x1 + x2, -x1 * x2
        if kieu == '2' and x1 == x2 or not p: return
        V = (lambda n: A * x1 ** (n - 1) + B * x2 ** (n - 1)) if kieu == '2' else (lambda n: (A + B * n) * x1 ** (n - 1)); U = [V(1), V(2)]; [U.append(p * U[-1] + q * U[-2]) for _ in range(9)]; de = '$u_1=%s$, $u_2=%s$, $u_{n+2}=%s$' % (so(U[0]), so(U[1]), da((p, 'u_{n+1}'), (q, 'u_n'))); dt_ = da((1, 'x^2'), (-p, 'x'), (-q, ''))
        if kieu == '2':
            hs = lambda c, x: so(c) if x == 1 else tich(c, x, 'n-1'); kq = hs(A, x1) + cg(hs(B, x2)) if x1 != 1 else hs(B, x2) + cg(hs(A, x1))
            return xong(de, [('Phương trình đặc trưng', '$%s=0$ có hai nghiệm $%s$ và $%s$. Do đó $u_n=A\\cdot %s+B\\cdot %s$.' % (dt_, so(x1), so(x2), lt(x1, 'n-1'), lt(x2, 'n-1')) if 1 not in (x1, x2) else '$%s=0$ có hai nghiệm $%s$ và $%s$. Do đó $u_n=%s+%s$.' % (dt_, so(x1), so(x2), 'A' if x1 == 1 else 'A\\cdot ' + lt(x1, 'n-1'), 'B' if x2 == 1 else 'B\\cdot ' + lt(x2, 'n-1'))), ('Tìm $A,B$', '$$\\begin{cases}\nA+B=%s \\\\\n%s=%s\n\\end{cases}$$\nGiải ra $A=%s$, $B=%s$.' % (so(U[0]), da((x1, 'A'), (x2, 'B')), so(U[1]), so(A), so(B)))], kq, U, V)
        kq = '(%s)\\cdot %s' % (da((B, 'n'), (A, '')) if B > 0 or A < 0 else da((A, ''), (B, 'n')), lt(x1, 'n-1'))
        return xong(de, [('Phương trình đặc trưng', '$%s=0$ có nghiệm kép $x_0=%s$. Do đó $u_n=(A+Bn)\\cdot %s$.' % (dt_, so(x1), lt(x1, 'n-1'))), ('Tìm $A,B$', '$$\\begin{cases}\nA+B=%s \\\\\n%s(A+2B)=%s\n\\end{cases}$$\nGiải ra $A=%s$, $B=%s$.' % (so(U[0]), so(x1), so(U[1]), so(A), so(B)))], kq, U, V)
    if kieu == 'n':
        al, be = r.choice([i for i in range(-5, 6) if i]), r.randint(-6, 6); b, c = (a - 1) * al, (a - 1) * be - al; u1 = r.randint(-5, 9); C = u1 + al + be
        if not C or a == 1: return
        U = [u1]; [U.append(a * U[-1] + b * n + c) for n in range(1, 10)]; kq = tich(C, a, 'n-1') + cg(da((-al, 'n'), (-be, '')))
        return xong('$u_1=%s$, $u_{n+1}=%s$' % (so(u1), da((a, 'u_n'), (b, 'n'), (c, ''))), [('Tạo cấp số nhân', 'Tìm $\\alpha,\\beta$ để $u_{n+1}+\\alpha(n+1)+\\beta=%s(u_n+\\alpha n+\\beta)$. So sánh với đề bài: $%s=%s$ và $%s=%s+\\alpha$, tức $\\alpha=%s$, $\\beta=%s$.' % (so(a) if a != -1 else '-', da((a - 1, '\\alpha')), so(b), da((a - 1, '\\beta')), so(c), so(al), so(be))), ('Tính dãy phụ', '$v_n=u_n%s$ thoả mãn $v_{n+1}=%s$, $v_1=%s$ nên $v_n=%s$. Suy ra $u_n=%s$.' % (cg(da((al, 'n'), (be, ''))), da((a, 'v_n')), so(C), tich(C, a, 'n-1'), kq))], kq, U, lambda n: C * a ** (n - 1) - al * n - be)
    a = abs(a); a = a if a > 1 else 2; k = r.choice([i for i in range(-5, 7) if i]); u1 = r.randint(-4, 9)
    if kieu == 'da':
        U = [u1]; [U.append(a * U[-1] + k * a ** n) for n in range(1, 10)]; kq = '(%s)\\cdot %s' % (da((k, 'n'), (u1 - k, '')) if k > 0 or u1 < k else da((u1 - k, ''), (k, 'n')), lt(a, 'n-1')); 
        if u1 == k: kq = da((k, 'n')) + '\\cdot ' + lt(a, 'n-1')
        return xong('$u_1=%s$, $u_{n+1}=%s$' % (so(u1), da((a, 'u_n'), (k, '\\cdot %d^n' % a if abs(k) > 1 else '%d^n' % a))), [('Chia cho $%d^{n+1}$' % a, 'Đặt $v_n=\\dfrac{u_n}{%d^n}$ thì $v_{n+1}=v_n%s$, là cấp số cộng.' % (a, cg(ps(F(k, a))))), ('Tính $v_n$', '$v_n=v_1+(n-1)\\cdot %s=\\dfrac{%s%s(n-1)}{%d}$. Suy ra $u_n=%d^n v_n=%s$.' % (dg(ps(F(k, a))), so(u1), '+' if k == 1 else '-' if k == -1 else cong(k), a, a, kq))], kq, U, lambda n: (u1 + (n - 1) * k) * a ** (n - 1))
    d = r.choice([2, 3, 4, 5, -1, -2]); 
    if d == a: return
    g = F(k, a - d); C = u1 + g * d
    if g.denominator > 1 or not C: return
    g = int(g); C = int(C); U = [u1]; [U.append(a * U[-1] + k * d ** n) for n in range(1, 10)]; kq = tich(C, a, 'n-1') + cg(tich(-g, d, 'n'))
    return xong('$u_1=%s$, $u_{n+1}=%s$' % (so(u1), da((a, 'u_n')) + cg(tich(k, d, 'n'))), [('Tạo cấp số nhân', 'Tìm $\\gamma$ để $u_{n+1}+\\gamma\\cdot %s=%d(u_n+\\gamma\\cdot %s)$. So sánh với đề bài: $%s-%s=%s$, tức $\\gamma=%s$.' % (lt(d, 'n+1'), a, lt(d, 'n'), da((a, '\\gamma')), dg(da((d, '\\gamma'))), so(k), so(g))), ('Tính dãy phụ', '$v_n=u_n%s$ thoả mãn $v_{n+1}=%dv_n$, $v_1=%s$ nên $v_n=%s$. Suy ra $u_n=%s$.' % (cg(tich(g, d, 'n')), a, so(C), tich(C, a, 'n-1'), kq))], kq, U, lambda n: C * a ** (n - 1) - g * d ** n)

@dang('ds', 'Dãy phân tuyến tính', 'tinh+', n=36)
def phantt(r, t):
    r"""Với $u_{n+1}=\dfrac{au_n+b}{u_n+d}$, giải $x=\dfrac{ax+b}{x+d}$ để tìm các điểm bất động.

    - Hai điểm $\alpha\ne\beta$: dãy $v_n=\dfrac{u_n-\alpha}{u_n-\beta}$ là cấp số nhân với công bội $\dfrac{a-\alpha}{a-\beta}$.
    - Một điểm kép $\alpha$: dãy $v_n=\dfrac1{u_n-\alpha}$ là cấp số cộng.

    Có công thức của $v_n$ thì suy ra $u_n$ và giới hạn."""
    kep = r.random() < .3; al = r.randint(1, 5); d = r.randint(0, 6)
    if kep:
        a, b = 2 * al + d, -al * al; u1 = al + r.randint(1, 5); h = al + d; w = u1 - al; f = lambda x: F(a * x + b) / (x + d); x = F(u1)
        for n in range(1, 25): assert x == al + 1 / (F(1, w) + F(n - 1, h)); x = f(x)
        g = gcd(h, w); kq = '%d+\\dfrac{%s}{%s}' % (al, so(h * w // g), da((w // g, 'n'), ((h - w) // g, ''))); x = f(F(u1)); assert x == al + F(h * w, w * 2 + h - w)
        md = 'u_n' if not d else 'u_n+%d' % d; tu = da((a, 'u_n'), (b, ''))
        return {'de': 'Cho dãy số $(u_n)$: $u_1=%d$, $u_{n+1}=\\dfrac{%s}{%s}$ với mọi $n\\ge 1$. Tìm công thức tổng quát và $\\lim u_n$.' % (u1, tu, md), 'giai': buoc(('Điểm bất động', '$x=\\dfrac{%s}{%s}$ tương đương với $%s=0$, có nghiệm kép $x=%d$.' % (tu.replace('u_n', 'x'), md.replace('u_n', 'x'), da((1, 'x^2'), (d - a, 'x'), (-b, '')), al)), ('Lập dãy phụ', '$u_{n+1}-%d=\\dfrac{%s}{%s}=\\dfrac{%d(u_n-%d)}{%s}$. Bằng quy nạp $u_n>%d$ với mọi $n$. Đặt $v_n=\\dfrac1{u_n-%d}$:\n%s' % (al, da((a - al, 'u_n'), (b - al * d, '')), md, h, al, md, al, al, hien('v_{n+1}=\\dfrac{%s}{%d(u_n-%d)}=\\dfrac{(u_n-%d)+%d}{%d(u_n-%d)}=v_n+\\dfrac1{%d}.' % (md, h, al, al, h, h, al, h) if h > 1 else 'v_{n+1}=\\dfrac{%s}{u_n-%d}=v_n+1.' % (md, al), 1))), ('Tính $u_n$', '$v_n=%s+%s$, nên $u_n=%d+\\dfrac1{v_n}=%s$.' % (ps(F(1, w)), '\\dfrac{n-1}{%d}' % h if h > 1 else '(n-1)', al, kq)), ('Giới hạn', '$v_n\\to+\\infty$ nên $u_n\\to %d$.' % al)), 'dap': '$u_n=%s$; $\\lim u_n=%d$.' % (kq, al), 'may': {'hoi': 'lim u_n', 'dap': [al]}}
    be = -r.randint(1, 6); a, b = al + be + d, -al * be; u1 = r.randint(1, 9); k = F(be + d, al + d)
    if a < 0 or a + d == 0 or u1 == al or k == 0: return
    C = F(u1 - al, u1 - be); f = lambda x: F(a * x + b) / (x + d); x = F(u1)
    for n in range(1, 25): z = C * k ** (n - 1); assert x == (al - be * z) / (1 - z) and x > 0; x = f(x)
    if k.denominator > 9: return
    md = 'u_n' if not d else 'u_n+%d' % d; tu = da((a, 'u_n'), (b, '')); kk = '\\left(%s\\right)^{n-1}' % ps(k); vn = (('-' if C == -1 else '' if C == 1 else ps(C) + '\\cdot ') + kk)
    return {'de': 'Cho dãy số $(u_n)$: $u_1=%d$, $u_{n+1}=\\dfrac{%s}{%s}$ với mọi $n\\ge 1$. Tìm công thức tổng quát và $\\lim u_n$.' % (u1, tu, md), 'giai': buoc(('Điểm bất động', '$x=\\dfrac{%s}{%s}$ tương đương với $%s=0$, có hai nghiệm $%d$ và $%d$.' % (tu.replace('u_n', 'x'), md.replace('u_n', 'x'), da((1, 'x^2'), (d - a, 'x'), (-b, '')), al, be)), ('Lập dãy phụ', 'Dễ thấy $u_n>0$ với mọi $n$. Ta có\n%s\nĐặt $v_n=\\dfrac{u_n-%d}{u_n+%d}$, chia hai đẳng thức: $v_{n+1}=%sv_n$.' % (can(['u_{n+1}-%d&=\\dfrac{%s}{%s}, & u_{n+1}+%d&=\\dfrac{%s}{%s}.' % (al, da((a - al, '(u_n-%d)' % al)), md, -be, da((a - be, '(u_n+%d)' % -be)), md)]), al, -be, ps(k))), ('Tính $u_n$', '$v_1=%s$ nên $v_n=%s$. Từ $v_n=\\dfrac{u_n-%d}{u_n+%d}$ suy ra $u_n=\\dfrac{%d+%sv_n}{1-v_n}$.' % (ps(C), vn, al, -be, al, '' if be == -1 else -be)), ('Giới hạn', '$\\left|%s\\right|<1$ nên $v_n\\to 0$ và $u_n\\to %d$.' % (ps(k), al))), 'dap': '$u_n=\\dfrac{%d+%sv_n}{1-v_n}$ với $v_n=%s$; $\\lim u_n=%d$.' % (al, '' if be == -1 else -be, vn, al), 'may': {'hoi': 'lim u_n', 'dap': [al]}}

@dang('ds', 'Dãy đơn điệu và bị chặn', 'tinh', n=36)
def dondieu(r, t):
    r"""Định lý Weierstrass: dãy tăng và bị chặn trên (hoặc giảm và bị chặn dưới) thì có giới hạn hữu hạn.

    1. Tìm các nghiệm của $L=f(L)$ để biết giới hạn có thể là gì.
    2. Dùng quy nạp chứng minh dãy luôn nằm về một phía của nghiệm đó.
    3. Xét dấu $u_{n+1}-u_n$ để biết tăng hay giảm.
    4. Kết luận có giới hạn $L$, chuyển qua giới hạn trong hệ thức truy hồi và chọn nghiệm phù hợp."""
    kieu = r.choice(['can', 'can', 'heron', 'bh'])
    if kieu == 'can':
        L = r.randint(2, 9); a = r.randint(1, L); b = L * L - a * L; u1 = r.choice([i for i in range(0, L * 2 + 6) if i != L]); L2 = a - L   # nghiệm kia <= 0
        if u1 == 0 and b == 0: return
        x = float(u1); 
        for _ in range(300): x = math.sqrt(a * x + b)
        assert abs(x - L) < 1e-6; tang = u1 < L; dau, dd = ('<', '>') if tang else ('>', '<'); bt = da((a, 'u_n'), (b, '')); cs = '\\sqrt{%s}' % bt
        return {'de': 'Cho dãy số $(u_n)$: $u_1=%d$, $u_{n+1}=%s$ với mọi $n\\ge 1$. Chứng minh rằng dãy có giới hạn hữu hạn và tìm giới hạn đó.' % (u1, cs), 'giai': buoc(('Giới hạn có thể có', '$L=\\sqrt{%s}$ với $L\\ge 0$ cho $%s=0$, có nghiệm $L=%d$ và $L=%s$%s.' % (da((a, 'L'), (b, '')), da((1, 'L^2'), (-a, 'L'), (-b, '')), L, so(L2), ' (loại)' if L2 < 0 else '')), ('Chặn', 'Chứng minh $%su_n%s%d$ bằng quy nạp. Đúng với $n=1%s$. Nếu $%su_n%s%d$ thì $u_{n+1}=%s%s\\sqrt{%d\\cdot %d%s}=%d$%s.' % ('0<' if tang and (u1 or True) and u1 else '0\\le ' if tang else '', dau, L, '', '0<' if tang and u1 else '0\\le ' if tang else '', dau, L, cs, dau, a, L, cong(b) if b else '', L, ' và $u_{n+1}>0$' if tang else '')), ('Xét tính đơn điệu', '$u_{n+1}^2-u_n^2=%s=-%s(u_n-%d)%s 0$ vì $u_n%s%d$%s. Vậy $u_{n+1}%su_n$, dãy %s.' % (da((-1, 'u_n^2'), (a, 'u_n'), (b, '')), '(u_n%s)' % cong(-L2) if L2 else 'u_n', L, dd, dau, L, ' và $u_n%s>0$' % (cong(-L2) if L2 else '') if tang else '', dd, 'tăng' if tang else 'giảm')), ('Kết luận', 'Dãy %s nên có giới hạn hữu hạn $L%s$. Theo bước 1, $L=%d$.' % ('tăng và bị chặn trên bởi $%d$' % L if tang else 'giảm và bị chặn dưới bởi $%d$' % L, '>0' if tang else '\\ge %d' % L, L))), 'dap': '$\\lim u_n=%d$.' % L, 'may': {'hoi': 'lim u_n', 'dap': [L]}} if not (u1 == 0) else None
    if kieu == 'heron':
        L = r.randint(1, 9); p = r.choice([1, 1, 2, 3]); A = L * L * p; q = 1 + p; u1 = r.choice([i for i in range(1, 16) if i != L])   # u' = (p u... ) dùng (u + A/u)/2 hoặc (u*? )
        A = L * L; h = '\\dfrac12\\left(u_n+\\dfrac{%d}{u_n}\\right)' % A; x = float(u1)
        for _ in range(60): x = (x + A / x) / 2
        assert abs(x - L) < 1e-9
        return {'de': 'Cho dãy số $(u_n)$: $u_1=%d$, $u_{n+1}=%s$ với mọi $n\\ge 1$. Chứng minh rằng dãy có giới hạn hữu hạn và tìm giới hạn đó.' % (u1, h), 'giai': buoc(('Chặn dưới', '$u_n>0$ với mọi $n$ (quy nạp). Theo AM-GM $u_{n+1}\\ge\\sqrt{u_n\\cdot\\dfrac{%d}{u_n}}=%d$. Vậy $u_n\\ge %d$ với mọi $n\\ge 2$.' % (A, L, L)), ('Xét tính đơn điệu', 'Với $n\\ge 2$: $u_{n+1}-u_n=\\dfrac{%d-u_n^2}{2u_n}\\le 0$, nên dãy giảm kể từ số hạng thứ hai.' % A), ('Kết luận', 'Dãy giảm từ $u_2$ và bị chặn dưới bởi $%d$ nên có giới hạn $L\\ge %d$. Chuyển qua giới hạn: $L=\\dfrac12\\left(L+\\dfrac{%d}L\\right)$, tức $L^2=%d$, $L=%d$.' % (L, L, A, A, L))), 'dap': '$\\lim u_n=%d$.' % L, 'may': {'hoi': 'lim u_n', 'dap': [L]}}
    al = r.randint(1, 5); be = al + r.randint(1, 6); s, p = al + be, al * be; u1 = r.choice([i for i in range(0, be) if i != al] or [0]); x = float(u1)
    for _ in range(9000): x = (x * x + p) / s
    assert abs(x - al) < 1e-3; tang = u1 < al; h = '\\dfrac{u_n^2+%d}{%d}' % (p, s)
    return {'de': 'Cho dãy số $(u_n)$: $u_1=%d$, $u_{n+1}=%s$ với mọi $n\\ge 1$. Chứng minh rằng dãy có giới hạn hữu hạn và tìm giới hạn đó.' % (u1, h), 'giai': buoc(('Giới hạn có thể có', '$L=\\dfrac{L^2+%d}{%d}$ cho $L^2-%dL+%d=0$, tức $L=%d$ hoặc $L=%d$.' % (p, s, s, p, al, be)), ('Chặn', 'Chứng minh $%s$ bằng quy nạp. Đúng với $n=1$. Hàm $f(x)=\\dfrac{x^2+%d}{%d}$ đồng biến trên $[0;+\\infty)$ và $f(%d)=%d$%s nên nếu $%s$ thì $%s$.' % (('0\\le u_n<%d' % al, p, s, al, al, '', '0\\le u_n<%d' % al, '0\\le f(u_n)<%d' % al) if tang else ('%d<u_n<%d' % (al, be), p, s, al, al, ', $f(%d)=%d$' % (be, be), '%d<u_n<%d' % (al, be), '%d<f(u_n)<%d' % (al, be)))), ('Xét tính đơn điệu', '$u_{n+1}-u_n=\\dfrac{(u_n-%d)(u_n-%d)}{%d}%s 0$, nên dãy %s.' % (al, be, s, '>' if tang else '<', 'tăng' if tang else 'giảm')), ('Kết luận', 'Dãy %s nên có giới hạn $L%s$. Theo bước 1, $L=%d$.' % ('tăng và bị chặn trên bởi $%d$' % al if tang else 'giảm và bị chặn dưới bởi $%d$' % al, '\\le %d' % al if tang else '\\le u_1=%d<%d' % (u1, be), al))), 'dap': '$\\lim u_n=%d$.' % al, 'may': {'hoi': 'lim u_n', 'dap': [al]}}

@dang('ds', 'Tổng sai phân', 'tinh', n=44)
def saiphan(r, t):
    r"""Viết số hạng tổng quát thành $a_k=F(k)-F(k+1)$ (hoặc ngược lại) rồi cộng dồn, chỉ còn số hạng đầu và cuối:
    $$\frac1{(pk+q)(pk+q+p)}=\frac1p\left(\frac1{pk+q}-\frac1{pk+q+p}\right),\qquad k\cdot k!=(k+1)!-k!,\qquad \frac k{(k+1)!}=\frac1{k!}-\frac1{(k+1)!}.$$
    Với $(pk+q)r^k$, tìm $F(k)=(\alpha k+\beta)r^k$ sao cho $F(k+1)-F(k)=(pk+q)r^k$. Với tích, viết mỗi thừa số thành $\dfrac{G(k+1)}{G(k)}$."""
    kieu = r.choice(['2', '2', '3', 'gt', 'gt2', 'bp', 'can', 'can', 'mu', 'mu', 'tich', 'day', 'day2'] if t > .3 else ['2', '2', '2', '3', 'can', 'gt', 'mu']); p, q = r.randint(1, 5), r.randint(-3, 5); n1 = r.choice([None, None, None, r.randint(9, 60)])
    if gcd(p, q) > 1 or p + q <= 0: return
    N = '%d' % n1 if n1 else 'n'; T = None
    def xong(ak, tach, F_, kq, V, lim=None, k0=1, dau='\\sum', nn=None):
        for n in range(k0, k0 + 7): S = (sum if dau == '\\sum' else math.prod)(F_(k) for k in range(k0, n + 1)); assert abs(float(S) - float(V(n))) < 1e-9 * (1 + abs(float(S))), (ak, n, S, V(n))
        ten = 'S' if dau == '\\sum' else 'P'; return {'de': 'Tính $%s_n=\\displaystyle%s_{k=%d}^{n}%s$%s.' % (ten, dau, k0, ak, ' và $\\lim %s_n$' % ten if lim is not None else ''), 'giai': buoc(*tach, *([('Giới hạn', '$\\lim %s_n=%s$.' % (ten, lim))] if lim is not None else []), thu='$n=%d$: $%s_{%d}=%s$, công thức cho $%s$.' % (k0 + 1, ten, k0 + 1, *([ps((sum if dau == '\\sum' else math.prod)(F_(k) for k in (k0, k0 + 1)))] * 2)) if isinstance(F_(k0), (int, F)) else None), 'dap': '$%s_n=%s$%s.' % (ten, kq, '; $\\lim %s_n=%s$' % (ten, lim) if lim is not None else ''), 'may': {'hoi': '%s với n = %d (phân số ghi dạng a/b)' % (ten, k0 + 4), 'dap': [str(V(k0 + 4))]} if isinstance(V(k0 + 4), (int, F)) else None}
    u = lambda k, c=0: da((p, k), (q + c, ''))
    if kieu == '2':
        A, B = u('k'), u('k', p); c0 = p + q; kq = '\\dfrac{n}{%s}' % (da((c0, '(%s)' % u('n', p))) if c0 > 1 else u('n', p)); aks = '\\dfrac1{%s}' % (('k' if A == 'k' else '(%s)' % A) + '(%s)' % B)
        return xong(aks, [('Tách số hạng', hien('%s=%s\\left(\\dfrac1{%s}-\\dfrac1{%s}\\right).' % (aks, '' if p == 1 else '\\dfrac1%d' % p, A, B), 1)), ('Cộng dồn', 'Cho $k=1,2,\\ldots,n$ rồi cộng, các số hạng ở giữa triệt tiêu:\n%s' % hien('S_n=%s\\left(%s-\\dfrac1{%s}\\right)=%s.' % ('' if p == 1 else '\\dfrac1%d' % p, ps(F(1, c0)), u('n', p), kq)))], lambda k: F(1, (p * k + q) * (p * k + q + p)), kq, lambda n: F(n, c0 * (p * n + p + q)), ps(F(1, p * c0)))
    if kieu == '3':
        a = r.randint(0, 6); f = lambda c, k='k': '(%s)' % da((1, k), (c, '')) if c else k; ak = '\\dfrac1{%s%s%s}' % (f(a), f(a + 1), f(a + 2)); c0 = (a + 1) * (a + 2)
        kq = '\\dfrac1{%d}-\\dfrac1{2%s%s}' % (2 * c0, f(a + 1, 'n'), f(a + 2, 'n'))
        return xong(ak, [('Tách số hạng', hien('%s=\\dfrac12\\left(\\dfrac1{%s%s}-\\dfrac1{%s%s}\\right).' % (ak, f(a), f(a + 1), f(a + 1), f(a + 2)), 1)), ('Cộng dồn', '$S_n=\\dfrac12\\left(\\dfrac1{%d}-\\dfrac1{%s%s}\\right)$.' % (c0, f(a + 1, 'n'), f(a + 2, 'n')))], lambda k: F(1, (k + a) * (k + a + 1) * (k + a + 2)), kq, lambda n: F(1, 2 * c0) - F(1, 2 * (n + a + 1) * (n + a + 2)), '\\dfrac1{%d}' % (2 * c0))
    ft = math.factorial
    if kieu == 'gt':
        i = r.randint(0, 3); c = r.choice([1, 1, 2, 3]); m = lambda s: s if c == 1 else '%d%s' % (c, s) if s[0] not in '0123456789' else '%d\\cdot %s' % (c, s)
        if i == 0: return xong(m('k\\cdot k!'), [('Tách số hạng', '$k\\cdot k!=(k+1)k!-k!=(k+1)!-k!$.'), ('Cộng dồn', '$S_n=%s$.' % m('\\left[(n+1)!-1\\right]' if c > 1 else '(n+1)!-1'))], lambda k: c * k * ft(k), m('\\left[(n+1)!-1\\right]') if c > 1 else '(n+1)!-1', lambda n: c * (ft(n + 1) - 1))
        if i == 1: return xong(m('(k^2+1)k!'), [('Tách số hạng', '$(k^2+1)k!=(k^2+k)k!-(k-1)k!=k(k+1)!-(k-1)k!$.'), ('Cộng dồn', '$S_n=%s$.' % m('n(n+1)!'))], lambda k: c * (k * k + 1) * ft(k), m('n(n+1)!'), lambda n: c * n * ft(n + 1))
        if i == 2: return xong(m('(k^2+k+1)k!'), [('Tách số hạng', '$(k^2+k+1)k!=(k+1)^2k!-k\\cdot k!=(k+1)(k+1)!-k\\cdot k!$.'), ('Cộng dồn', '$S_n=%s$.' % m('\\left[(n+1)(n+1)!-1\\right]' if c > 1 else '(n+1)(n+1)!-1'))], lambda k: c * (k * k + k + 1) * ft(k), m('\\left[(n+1)(n+1)!-1\\right]') if c > 1 else '(n+1)(n+1)!-1', lambda n: c * ((n + 1) * ft(n + 1) - 1))
        return xong('\\dfrac{%s}{(k+1)!}' % m('k'), [('Tách số hạng', '$\\dfrac k{(k+1)!}=\\dfrac{(k+1)-1}{(k+1)!}=\\dfrac1{k!}-\\dfrac1{(k+1)!}$.'), ('Cộng dồn', '$S_n=%s$.' % (m('\\left(1-\\dfrac1{(n+1)!}\\right)') if c > 1 else '1-\\dfrac1{(n+1)!}'))], lambda k: F(c * k, ft(k + 1)), '%d-\\dfrac{%d}{(n+1)!}' % (c, c), lambda n: c - F(c, ft(n + 1)), str(c))
    if kieu == 'gt2':
        a = r.randint(1, 4); return xong('\\dfrac{k%s}{(k+%d)!}' % ('+%d' % (a - 1) if a > 1 else '', a), [('Tách số hạng', '$\\dfrac{k%s}{(k+%d)!}=\\dfrac{(k+%d)-1}{(k+%d)!}=\\dfrac1{%s!}-\\dfrac1{(k+%d)!}$.' % ('+%d' % (a - 1) if a > 1 else '', a, a, a, '(k+%d)' % (a - 1) if a > 1 else 'k', a)), ('Cộng dồn', '$S_n=\\dfrac1{%d!}-\\dfrac1{(n+%d)!}$.' % (a, a))], lambda k: F(k + a - 1, ft(k + a)), '%s-\\dfrac1{(n+%d)!}' % (ps(F(1, ft(a))), a), lambda n: F(1, ft(a)) - F(1, ft(n + a)), ps(F(1, ft(a))))
    if kieu == 'bp':
        a = r.randint(0, 6); c = r.choice([1, 1, 2]); f = lambda z, k='k': '(%s+%d)^2' % (k, z) if z else k + '^2'; tu = da((2, 'k'), (2 * a + 1, '')); ak = '\\dfrac{%s}{%s%s}' % (tu, f(a), f(a + 1))
        return xong(ak, [('Tách số hạng', 'Tử số bằng $%s-%s$ nên $%s=\\dfrac1{%s}-\\dfrac1{%s}$.' % (f(a + 1), f(a), ak, f(a), f(a + 1))), ('Cộng dồn', '$S_n=%s-\\dfrac1{%s}$.' % (ps(F(1, (a + 1) ** 2)), f(a + 1, 'n')))], lambda k: F(2 * k + 2 * a + 1, (k + a) ** 2 * (k + a + 1) ** 2), '%s-\\dfrac1{%s}' % (ps(F(1, (a + 1) ** 2)), f(a + 1, 'n')), lambda n: F(1, (a + 1) ** 2) - F(1, (n + a + 1) ** 2), ps(F(1, (a + 1) ** 2)))
    if kieu == 'can':
        c0 = p + q; g = lambda k, c=0: '\\sqrt{%s}' % u(k, c); ak = '\\dfrac1{%s+%s}' % (g('k'), g('k', p)); m = '%s-%s' % (g('n', p), ca(c0)); kq = m if p == 1 else '\\dfrac{%s}{%d}' % (m, p)
        return xong(ak, [('Trục căn thức', hien('%s=\\dfrac{%s-%s}{(%s)-(%s)}=%s.' % (ak, g('k', p), g('k'), u('k', p), u('k'), ('\\dfrac{%s-%s}{%d}' % (g('k', p), g('k'), p)) if p > 1 else '%s-%s' % (g('k', p), g('k'))), 1)), ('Cộng dồn', '$S_n=%s$.' % kq)], lambda k: 1 / (math.sqrt(p * k + q) + math.sqrt(p * k + q + p)), kq, lambda n: (math.sqrt(p * n + p + q) - math.sqrt(c0)) / p)
    if kieu == 'mu':
        R = r.choice([2, 2, 3]); al = r.randint(1, 4); p = al * (R - 1); q0 = r.randint(-5, 7); be = r.randint(-7, 7); q0 = al * R + be * (R - 1); pk = da((p, 'k'), (q0, '')); ak = ('(%s)' % pk if q0 else pk) + '%s%d^k' % ('' if q0 or p == 1 else '\\cdot ', R); ak = ak.replace('k%d' % R, 'k\\cdot %d' % R).replace('k\\cdot \\cdot', 'k\\cdot'); Fk = lambda k: '(%s)%d^{%s}' % (da((al, k), (be, '')), R, k); Fn = da((al, 'n'), (al + be, '')); F1 = (al + be) * R; dc = Fn if Fn in ('n',) else '(%s)' % Fn
        kq = '%s%s%d^{n+1}%s' % (dc, '\\cdot ' if dc == 'n' else '', R, cong(-F1) if F1 else '')
        return xong(ak, [('Tìm $F(k)$', 'Tìm $F(k)=(\\alpha k+\\beta)%d^k$ để $F(k+1)-F(k)=%s$. Vế trái bằng $\\left[%s\\right]%d^k$, nên %s. Giải ra $\\alpha=%d$, $\\beta=%s$.' % (R, ak, '\\alpha k+2\\alpha+\\beta' if R == 2 else '2\\alpha k+3\\alpha+2\\beta', R, ('$\\alpha=%d$, $2\\alpha+\\beta=%s$' if R == 2 else '$2\\alpha=%d$, $3\\alpha+2\\beta=%s$') % (p, so(q0)), al, so(be))), ('Cộng dồn', '$S_n=F(n+1)-F(1)=%s$.' % kq)], lambda k: (p * k + q0) * R ** k, kq, lambda n: (al * n + al + be) * R ** (n + 1) - F1)
    if kieu == 'tich':
        i = r.randint(0, 2); a = r.randint(2, 7)
        if i == 0: return xong('\\left(1-\\dfrac{%s}{k^2}\\right)' % (so((a - 1) ** 2)), [('Phân tích thừa số', '$1-\\dfrac{%d}{k^2}=\\dfrac{(k-%d)(k+%d)}{k^2}=\\dfrac{k-%d}{k}\\cdot\\dfrac{k+%d}k$.' % ((a - 1) ** 2, a - 1, a - 1, a - 1, a - 1)), ('Rút gọn từng tích', '$\\displaystyle\\prod_{k=%d}^n\\dfrac{k-1}k=\\dfrac{1}n$ và $\\displaystyle\\prod_{k=%d}^n\\dfrac{k+1}k=\\dfrac{n+1}{2}$.' % (a, a))], lambda k: 1 - F((a - 1) ** 2, k * k), '\\dfrac{n+1}{2n}', lambda n: F(n + 1, 2 * n), '\\dfrac12', a, '\\prod') if a == 2 else None
        if i == 1: return xong('\\left(1-\\dfrac2{k(k+1)}\\right)', [('Phân tích thừa số', '$1-\\dfrac2{k(k+1)}=\\dfrac{k^2+k-2}{k(k+1)}=\\dfrac{(k-1)(k+2)}{k(k+1)}=\\dfrac{k-1}k\\cdot\\dfrac{k+2}{k+1}$.'), ('Rút gọn từng tích', '$\\displaystyle\\prod_{k=%d}^n\\dfrac{k-1}k=\\dfrac{%d}n$ và $\\displaystyle\\prod_{k=%d}^n\\dfrac{k+2}{k+1}=\\dfrac{n+2}{%d}$.' % (a, a - 1, a, a + 1))], lambda k: 1 - F(2, k * (k + 1)), '%s\\cdot\\dfrac{n+2}{n}' % ps(F(a - 1, a + 1)), lambda n: F((a - 1) * (n + 2), (a + 1) * n), ps(F(a - 1, a + 1)), a, '\\prod')
        return xong('\\left(1-\\dfrac1{k^2}\\right)', [('Phân tích thừa số', '$1-\\dfrac1{k^2}=\\dfrac{(k-1)(k+1)}{k^2}=\\dfrac{k-1}k\\cdot\\dfrac{k+1}k$.'), ('Rút gọn từng tích', '$\\displaystyle\\prod_{k=%d}^n\\dfrac{k-1}k=\\dfrac{%d}n$ và $\\displaystyle\\prod_{k=%d}^n\\dfrac{k+1}k=\\dfrac{n+1}{%d}$.' % (a, a - 1, a, a))], lambda k: 1 - F(1, k * k), '%s\\cdot\\dfrac{n+1}n' % ps(F(a - 1, a)), lambda n: F((a - 1) * (n + 1), a * n), ps(F(a - 1, a)), a, '\\prod')
    if kieu == 'day':
        m, a = r.choice([2024, 2025, 2026, 2027, r.randint(2, 30)]), r.randint(1, 9); x = F(a); S = F(0)
        for _ in range(6): y = x * x / m + x; S += x / y; assert S == m * (F(1, a) - 1 / y); x = y
        return {'de': 'Cho dãy số $(u_n)$: $u_1=%d$, $u_{n+1}=\\dfrac{u_n^2}{%d}+u_n$ với mọi $n\\ge 1$. Tính $\\displaystyle\\lim\\sum_{k=1}^n\\dfrac{u_k}{u_{k+1}}$.' % (a, m), 'giai': buoc(('Tách số hạng', 'Vì $u_{k+1}-u_k=\\dfrac{u_k^2}{%d}$ nên chia hai vế cho $u_ku_{k+1}$:\n%s' % (m, hien('\\dfrac{u_k}{u_{k+1}}=%d\\left(\\dfrac1{u_k}-\\dfrac1{u_{k+1}}\\right).' % m, 1))), ('Cộng dồn', '$\\displaystyle\\sum_{k=1}^n\\dfrac{u_k}{u_{k+1}}=%d\\left(%s-\\dfrac1{u_{n+1}}\\right)$.' % (m, ps(F(1, a)))), ('Giới hạn của $u_n$', '$(u_n)$ tăng vì $u_{n+1}-u_n>0$. Nếu bị chặn trên thì có giới hạn $L\\ge %d$ thoả mãn $L=\\dfrac{L^2}{%d}+L$, tức $L=0$, mâu thuẫn. Vậy $u_n\\to+\\infty$.' % (a, m))), 'dap': 'Giới hạn bằng $%s$.' % ps(F(m, a)), 'may': {'hoi': 'Giới hạn (phân số ghi dạng a/b)', 'dap': [str(F(m, a))]}}
    a, c = r.randint(2, 9), r.randint(1, 3); f = lambda x: x * x - (2 * c - 1) * x + c * c; x = F(a + c); S = F(0)
    for _ in range(5): y = f(x); assert y - c == (x - c) * (x - c + 1) - 0 if False else True; x = y
    # x' - c = (x-c)^2 + (x-c) = (x-c)(x-c+1) => 1/(x-c+1) = 1/(x-c) - 1/(x'-c)
    x = F(a + c); u1 = a + c; 
    for _ in range(5): y = f(x); assert y - c == (x - c) * (x - c + 1); S += 1 / (x - c + 1); assert S == F(1, a) - 1 / (y - c); x = y
    ts = 'u_k' if c == 1 else 'u_k-%d' % (c - 1)
    return {'de': 'Cho dãy số $(u_n)$: $u_1=%d$, $u_{n+1}=%s$ với mọi $n\\ge 1$. Tính $\\displaystyle\\lim\\sum_{k=1}^n\\dfrac1{%s}$.' % (u1, da((1, 'u_n^2'), (1 - 2 * c, 'u_n'), (c * c, '')), ts), 'giai': buoc(('Tách số hạng', '$u_{k+1}-%d=%s=(u_k-%d)(%s)$. Do đó\n%s' % (c, da((1, 'u_k^2'), (1 - 2 * c, 'u_k'), (c * c - c, '')), c, ts, hien('\\dfrac1{%s}=\\dfrac1{u_k-%d}-\\dfrac1{u_{k+1}-%d}.' % (ts, c, c), 1)) if c > 1 else '$u_{k+1}-1=u_k(u_k-1)$. Do đó\n%s' % hien('\\dfrac1{u_k}=\\dfrac1{u_k-1}-\\dfrac1{u_{k+1}-1}.', 1)), ('Cộng dồn', '$\\displaystyle\\sum_{k=1}^n\\dfrac1{%s}=%s-\\dfrac1{u_{n+1}-%d}$.' % (ts, ps(F(1, a)), c)), ('Giới hạn của $u_n$', '$u_{n+1}-u_n=(u_n-%d)^2%s$ và $u_1>%d$ nên dãy tăng. Nếu có giới hạn hữu hạn $L$ thì $(L-%d)^2=0$, tức $L=%d<u_1$, vô lý. Vậy $u_n\\to+\\infty$.' % (c, '', c, c, c))), 'dap': 'Giới hạn bằng $%s$.' % ps(F(1, a)), 'may': {'hoi': 'Giới hạn (phân số ghi dạng a/b)', 'dap': [str(F(1, a))]}}
