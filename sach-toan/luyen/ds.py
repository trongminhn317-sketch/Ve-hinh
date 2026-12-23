# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Đại số, phần 1."""
from khung import *

def _bac2(r, t):
    S, P = r.randint(-7 - int(6 * t), 7 + int(6 * t)), r.randint(-15, 15)
    return (S, P) if S and P and S * S - 4 * P > 0 and not cphuong(S * S - 4 * P) else None
@dang('ds', 'Biểu thức đối xứng của hai nghiệm', n=44)
def viete2(r, t):
    r"""Với phương trình $x^2-Sx+P=0$ có hai nghiệm $x_1,x_2$ thì $x_1+x_2=S$, $x_1x_2=P$. Mọi biểu thức đối xứng của $x_1,x_2$ đều viết được theo $S,P$:
    $$x_1^2+x_2^2=S^2-2P,\qquad x_1^3+x_2^3=S^3-3SP,\qquad (x_1-x_2)^2=S^2-4P.$$
    Với luỹ thừa cao, đặt $S_n=x_1^n+x_2^n$ và dùng truy hồi $S_{n+1}=S\cdot S_n-P\cdot S_{n-1}$ với $S_0=2$, $S_1=S$. Trước khi dùng định lý Viète luôn kiểm tra $\Delta\ge 0$."""
    z = _bac2(r, t)
    if not z: return
    S, P = z; k = r.choice([i for i in range(-5, 6) if i]); f = dt([P, -S, 1]); D = S * S - 4 * P; x1, x2 = (S + D ** .5) / 2, (S - D ** .5) / 2
    b1 = ('Kiểm tra nghiệm', '$\\Delta=%s=%d>0$ nên phương trình có hai nghiệm phân biệt. Theo định lý Viète, $x_1+x_2=%s$, $x_1x_2=%s$.' % ('%s^2-4\\cdot %s' % (ng(-S), ng(P)), D, so(S), so(P)))
    kieu = r.choice(['2', '3', '1/', 'x/x', '1/k', 'x2/x', 'n', 'n', 'tich', 'pt', 'pt', 'hieu'] if t > .25 else ['2', '3', '1/', 'x/x', 'hieu'])
    A2, A3 = S * S - 2 * P, S ** 3 - 3 * S * P; s2 = 'x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=%s%s=%s' % (ng(S) + '^2', cong(-2 * P), so(A2)); s3 = 'x_1^3+x_2^3=(x_1+x_2)^3-3x_1x_2(x_1+x_2)=%s%s=%s' % (ng(S) + '^3', cong(-3 * P * S), so(A3))
    if kieu == 'pt':
        lo = r.choice(['x^2', '1/x', 'x+k', 'kx+1', 'x+1/x'])
        g = {'x^2': ('x_1^2', 'x_2^2', A2, P * P, s2, 'x_1^2x_2^2=%s^2=%s' % (ng(P), so(P * P))), '1/x': ('\\dfrac1{x_1}', '\\dfrac1{x_2}', F(S, P), F(1, P), '\\dfrac1{x_1}+\\dfrac1{x_2}=\\dfrac{x_1+x_2}{x_1x_2}=%s' % ps(F(S, P)), '\\dfrac1{x_1}\\cdot\\dfrac1{x_2}=%s' % ps(F(1, P))),
             'x+k': ('x_1%s' % cong(k), 'x_2%s' % cong(k), S + 2 * k, P + k * S + k * k, '(x_1%s)+(x_2%s)=%s%s=%s' % (cong(k), cong(k), so(S), cong(2 * k), so(S + 2 * k)), '(x_1%s)(x_2%s)=x_1x_2%s(x_1+x_2)+%d=%s' % (cong(k), cong(k), '+' if k == 1 else '-' if k == -1 else cong(k), k * k, so(P + k * S + k * k))),
             'kx+1': ('%s+1' % da((k, 'x_1')), '%s+1' % da((k, 'x_2')), k * S + 2, k * k * P + k * S + 1, '(%s+1)+(%s+1)=%s(x_1+x_2)+2=%s' % (da((k, 'x_1')), da((k, 'x_2')), '' if k == 1 else '-' if k == -1 else so(k), so(k * S + 2)), '(%s+1)(%s+1)=%s%s(x_1+x_2)+1=%s' % (da((k, 'x_1')), da((k, 'x_2')), da((k * k, 'x_1x_2')), '+' if k == 1 else '-' if k == -1 else cong(k), so(k * k * P + k * S + 1))),
             'x+1/x': ('x_1+\\dfrac1{x_2}', 'x_2+\\dfrac1{x_1}', S + F(S, P), P + 2 + F(1, P), 'x_1+\\dfrac1{x_2}+x_2+\\dfrac1{x_1}=(x_1+x_2)+\\dfrac{x_1+x_2}{x_1x_2}=%s' % ps(S + F(S, P)), '\\left(x_1+\\dfrac1{x_2}\\right)\\left(x_2+\\dfrac1{x_1}\\right)=x_1x_2+2+\\dfrac1{x_1x_2}=%s' % ps(P + 2 + F(1, P)))}[lo]
        s, p = F(g[2]), F(g[3]); m = math.lcm(s.denominator, p.denominator); q = dt([int(p * m), int(-s * m), m]).replace('x', 'y'); u = {'x^2': x1 * x1, '1/x': 1 / x1, 'x+k': x1 + k, 'kx+1': k * x1 + 1, 'x+1/x': x1 + 1 / x2}[lo]; assert abs(m * u * u - float(s * m) * u + float(p * m)) < 1e-6 * (1 + u * u * m)
        return {'de': 'Gọi $x_1,x_2$ là hai nghiệm của phương trình $%s=0$. Lập phương trình bậc hai với hệ số nguyên nhận $y_1=%s$ và $y_2=%s$ làm nghiệm.' % (f, g[0], g[1]), 'giai': buoc(b1, ('Tổng hai nghiệm mới', '$%s$.' % g[4]), ('Tích hai nghiệm mới', '$%s$.' % g[5]), ('Lập phương trình', 'Theo định lý Viète đảo, $y_1,y_2$ là nghiệm của $y^2-(%s)y+(%s)=0$%s.' % (ps(s), ps(p), '' if m == 1 else ', nhân hai vế với $%d$' % m))), 'dap': '$%s=0$.' % q}
    if kieu == 'n':
        n = r.randint(4, 5 + int(3 * t)); L = [2, S]
        while len(L) <= n: L.append(S * L[-1] - P * L[-2])
        if abs(L[n]) > 10 ** 7: return
        assert abs(L[n] - (x1 ** n + x2 ** n)) < 1e-3 * (1 + abs(L[n])); rec = 'S_{n+1}=%s' % da((S, 'S_n'), (-P, 'S_{n-1}'))
        return {'de': 'Gọi $x_1,x_2$ là hai nghiệm của phương trình $%s=0$. Không giải phương trình, tính $x_1^%d+x_2^%d$.' % (f, n, n), 'giai': buoc(b1, ('Lập truy hồi', 'Đặt $S_n=x_1^n+x_2^n$. Vì $x_i^2=%s$ nên $x_i^{n+1}=%s$. Cộng lại với $i=1,2$:\n%s' % (da((S, 'x_i'), (-P, '')), da((S, 'x_i^n'), (-P, 'x_i^{n-1}')), hien(rec + '.', 1))), ('Tính dần', '$S_0=2$, $S_1=%s$, ' % so(S) + ', '.join('$S_%d=%s$' % (i, so(L[i])) for i in range(2, n + 1)) + '.')), 'dap': '$%s$.' % so(L[n]), 'may': {'hoi': 'Giá trị', 'dap': [L[n]]}}
    M = P + k * S + k * k
    if kieu == '1/k' and M == 0: return
    bt, bd, kq, so_ = {'2': ('x_1^2+x_2^2', s2, F(A2), x1 * x1 + x2 * x2), '3': ('x_1^3+x_2^3', s3, F(A3), x1 ** 3 + x2 ** 3), '1/': ('\\dfrac1{x_1}+\\dfrac1{x_2}', '\\dfrac1{x_1}+\\dfrac1{x_2}=\\dfrac{x_1+x_2}{x_1x_2}=%s' % ps(F(S, P)), F(S, P), 1 / x1 + 1 / x2),
        'x/x': ('\\dfrac{x_1}{x_2}+\\dfrac{x_2}{x_1}', '\\dfrac{x_1}{x_2}+\\dfrac{x_2}{x_1}=\\dfrac{x_1^2+x_2^2}{x_1x_2}=\\dfrac{%s^2%s}{%s}=%s' % (ng(S), cong(-2 * P), so(P), ps(F(A2, P))), F(A2, P), x1 / x2 + x2 / x1),
        '1/k': ('\\dfrac1{x_1%s}+\\dfrac1{x_2%s}' % (cong(k), cong(k)), '\\dfrac1{x_1%s}+\\dfrac1{x_2%s}=\\dfrac{x_1+x_2%s}{x_1x_2%s(x_1+x_2)+%d}=\\dfrac{%s}{%s}%s' % (cong(k), cong(k), cong(2 * k), '+' if k == 1 else '-' if k == -1 else cong(k), k * k, so(S + 2 * k), so(M), '=' + ps(F(S + 2 * k, M)) if gcd(S + 2 * k, M) > 1 or M < 0 else ''), F(S + 2 * k, M), 1 / (x1 + k) + 1 / (x2 + k)),
        'x2/x': ('\\dfrac{x_1^2}{x_2}+\\dfrac{x_2^2}{x_1}', '\\dfrac{x_1^2}{x_2}+\\dfrac{x_2^2}{x_1}=\\dfrac{x_1^3+x_2^3}{x_1x_2}=\\dfrac{%s^3%s}{%s}=%s' % (ng(S), cong(-3 * P * S), so(P), ps(F(A3, P))), F(A3, P), x1 ** 2 / x2 + x2 ** 2 / x1),
        'tich': ('(x_1^2%s)(x_2^2%s)' % (cong(k), cong(k)), '(x_1^2%s)(x_2^2%s)=x_1^2x_2^2%s(x_1^2+x_2^2)+%d=%s%s\\cdot %s+%d=%s' % (cong(k), cong(k), '+' if k == 1 else '-' if k == -1 else cong(k), k * k, so(P * P), cong(k), ng(A2), k * k, so(P * P + k * A2 + k * k)), F(P * P + k * A2 + k * k), (x1 * x1 + k) * (x2 * x2 + k)),
        'hieu': ('|x_1-x_2|', '(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2=%s^2%s=%d' % (ng(S), cong(-4 * P), D), None, abs(x1 - x2))}[kieu]
    if kq is None: return {'de': 'Gọi $x_1,x_2$ là hai nghiệm của phương trình $%s=0$. Không giải phương trình, tính $A=%s$.' % (f, bt), 'giai': buoc(b1, ('Biến đổi', '$%s$. Vì $A\\ge 0$ nên $A=%s$.' % (bd, '\\sqrt{%d}' % D if can2(D)[0] == 1 else '\\sqrt{%d}=%s' % (D, ca(D))))), 'dap': '$A=%s$.' % ca(D), 'may': {'hoi': 'Giá trị của A bình phương', 'dap': [D]}}
    assert abs(float(kq) - so_) < 1e-6 * (1 + abs(so_))
    return {'de': 'Gọi $x_1,x_2$ là hai nghiệm của phương trình $%s=0$. Không giải phương trình, tính $A=%s$.' % (f, bt), 'giai': buoc(b1, ('Biến đổi theo tổng và tích', hien(bd + '.'))), 'dap': '$A=%s$.' % ps(kq), 'may': {'hoi': 'Giá trị của A (phân số ghi dạng a/b)', 'dap': [int(kq) if kq.denominator == 1 else '%d/%d' % (kq.numerator, kq.denominator)]}}

@dang('ds', 'Tổng luỹ thừa của ba số', 'tinh', n=36)
def newton3(r, t):
    r"""Đặt $p=a+b+c$, $q=ab+bc+ca$, $r=abc$ và $S_n=a^n+b^n+c^n$. Vì $a,b,c$ là nghiệm của $x^3-px^2+qx-r=0$ nên
    $$S_1=p,\qquad S_2=p^2-2q,\qquad S_3=pS_2-qS_1+3r,\qquad S_{n+3}=pS_{n+2}-qS_{n+1}+rS_n.$$
    Nếu đề cho $S_1,S_2,S_3$ thì tính ngược ra $p,q,r$ trước, rồi mới tính $S_4,S_5,\ldots$"""
    p, q, rr = r.randint(-5, 6), r.randint(-12, 8), r.randint(-9, 9)
    if p * p * q * q - 4 * q ** 3 - 4 * p ** 3 * rr + 18 * p * q * rr - 27 * rr * rr <= 0 or not rr or not q: return
    if any((x ** 3 - p * x * x + q * x - rr) == 0 for x in range(-12, 13)): return
    n = r.randint(4, 5 + int(2 * t)); S = [3, p, p * p - 2 * q]
    while len(S) <= n: S.append(p * S[-1] - q * S[-2] + rr * S[-3])
    if abs(S[n]) > 10 ** 6: return
    tr = 'S_{n+3}=%s' % da((p, 'S_{n+2}'), (-q, 'S_{n+1}'), (rr, 'S_n')); s3 = 'S_3=pS_2-qS_1+3r=%s' % so(S[3]); xu = r.random() < .5
    kd = '$a,b,c$ là ba nghiệm của $%s=0$ nên với mỗi số ta có $x^{n+3}=%s$. Cộng ba đẳng thức:\n%s' % (dt([-rr, q, -p, 1]), da((p, 'x^{n+2}'), (-q, 'x^{n+1}'), (rr, 'x^n')), hien(tr + '.', 1)); tinh = '$S_1=%s$, $S_2=%s$, $S_3=%s$, ' % (so(p), so(S[2]), so(S[3])) + ', '.join('$S_%d=%s$' % (i, so(S[i])) for i in range(4, n + 1)) + '.'
    if xu:
        if (p * p - S[2]) % 2 or (S[3] - p * S[2] + q * p) % 3: return
        return {'de': 'Cho ba số thực $a,b,c$ thoả mãn $a+b+c=%s$, $a^2+b^2+c^2=%s$, $a^3+b^3+c^3=%s$. Tính $a^%d+b^%d+c^%d$.' % (so(p), so(S[2]), so(S[3]), n, n, n), 'giai': buoc(('Tính $q=ab+bc+ca$', '$q=\\dfrac{(a+b+c)^2-(a^2+b^2+c^2)}2=\\dfrac{%d-%s}2=%s$.' % (p * p, ng(S[2]), so(q))), ('Tính $r=abc$', 'Từ $S_3=pS_2-qS_1+3r$ có $3r=%s-%s\\cdot %s+%s\\cdot %s=%s$, nên $r=%s$.' % (so(S[3]), ng(p), ng(S[2]), ng(q), ng(p), so(3 * rr), so(rr))), ('Lập truy hồi', kd), ('Tính dần', tinh)), 'dap': '$%s$.' % so(S[n]), 'may': {'hoi': 'Giá trị', 'dap': [S[n]]}}
    return {'de': 'Cho ba số thực $a,b,c$ thoả mãn $a+b+c=%s$, $ab+bc+ca=%s$, $abc=%s$. Tính $a^%d+b^%d+c^%d$.' % (so(p), so(q), so(rr), n, n, n), 'giai': buoc(('Các tổng đầu', '$S_1=%s$; $S_2=%s^2-2\\cdot %s=%s$; $S_3=%s\\cdot %s-%s\\cdot %s+3\\cdot %s=%s$.' % (so(p), ng(p), ng(q), so(S[2]), ng(p), ng(S[2]), ng(q), ng(p), ng(rr), so(S[3]))), ('Lập truy hồi', kd), ('Tính dần', tinh)), 'dap': '$%s$.' % so(S[n]), 'may': {'hoi': 'Giá trị', 'dap': [S[n]]}}

@dang('ds', 'Lập đa thức bậc ba từ nghiệm của đa thức khác', 'tinh', n=36)
def bac3moi(r, t):
    r"""Cho $x_1,x_2,x_3$ là nghiệm của $x^3+ax^2+bx+c$. Có hai cách lập đa thức nhận $y_i=g(x_i)$ làm nghiệm:

    - Nếu giải được $x$ theo $y$ (chẳng hạn $y=x+k$, $y=\frac1x$, $y=kx$) thì thay vào đa thức đã cho rồi thu gọn.
    - Nếu không, tính ba tổng đối xứng $y_1+y_2+y_3$, $y_1y_2+y_2y_3+y_3y_1$, $y_1y_2y_3$ theo $p,q,r$ rồi dùng định lý Viète đảo.

    Mẹo hay gặp: $x_1+x_2=p-x_3$ và $x_1x_2=\dfrac r{x_3}$, nên thực ra $y$ vẫn chỉ phụ thuộc một nghiệm."""
    a, b, c = r.randint(-5, 5), r.randint(-9, 6), r.choice([i for i in range(-7, 8) if i]); P = [c, b, a, 1]; p, q, rr = -a, b, -c
    if a * a * b * b - 4 * b ** 3 - 4 * a ** 3 * c + 18 * a * b * c - 27 * c * c <= 0 or not b: return
    if any(gt(P, x) == 0 for x in range(-10, 11)): return
    k = r.choice([i for i in range(-4, 5) if i]); kieu = r.choice(['+k', '1/x', 'x2', 'x2', 'tong', 'tich', 'kx+m']); f = dt(P); de = 'Gọi $x_1,x_2,x_3$ là ba nghiệm của đa thức $P(x)=%s$. Tìm đa thức bậc ba với hệ số nguyên, nhận %s làm nghiệm.'
    v0 = '$x_1+x_2+x_3=%s$, $x_1x_2+x_2x_3+x_3x_1=%s$, $x_1x_2x_3=%s$' % (so(p), so(q), so(rr))
    if kieu in ('+k', 'kx+m'):
        h = 1 if kieu == '+k' else r.choice([2, 3, -2]); Q = hop(P, [F(-k, h), F(1, h)]); m = math.lcm(*[F(x).denominator for x in Q]); Q = [int(x * m) for x in Q]; y = da((h, 'x_i'), (k, '')); 
        if Q[-1] < 0: Q = [-x for x in Q]
        thay_ = '\\left(%s\\right)' % ('y%s' % cong(-k) if h == 1 else '\\dfrac{y%s}{%s}' % (cong(-k), so(h)))
        g = buoc(('Giải $x$ theo $y$', 'Đặt $y=%s$ thì $x=%s$.' % (y.replace('x_i', 'x'), thay_[6:-7])), ('Thay vào $P$', '$P(x_i)=0$ nên $y_i$ là nghiệm của\n%s' % hien('%s^3%s%s=0.' % (thay_, cg(da((a, thay_ + '^2'))) if a else '', cg(da((b, thay_), (c, '')))), 1)), ('Khai triển', 'Khai triển vế trái của (1)%s được $%s$.' % (' rồi nhân với $%d$' % m if m > 1 else '', dt(Q, 'y')))); ds_ = 'các số $y_i=%s$ ($i=1,2,3$)' % y
        fu = lambda x: h * x + k
    elif kieu == '1/x': Q = [1, a, b, c]; Q = [-x for x in Q] if c < 0 else Q; ds_ = 'các số $y_i=\\dfrac1{x_i}$ ($i=1,2,3$)'; fu = lambda x: 1 / x; g = buoc(('Giải $x$ theo $y$', '$P(0)=%s\\ne 0$ nên $x_i\\ne 0$. Đặt $y=\\dfrac1x$ thì $x=\\dfrac1y$.' % so(c)), ('Thay vào $P$', '$\\dfrac1{y^3}%s%s=0$. Nhân với $y^3$%s được $%s=0$.' % (cg(da((a, '\\cdot\\dfrac1{y^2}'))) if a else '', cg(da((b, '\\cdot\\dfrac1y'), (c, ''))), ' rồi đổi dấu' if c < 0 else '', dt(Q, 'y'))))
    elif kieu == 'x2':
        e1, e2, e3 = p * p - 2 * q, q * q - 2 * p * rr, rr * rr; Q = [-e3, e2, -e1, 1]; ds_ = 'các số $x_1^2,x_2^2,x_3^2$'; fu = lambda x: x * x
        g = buoc(('Định lý Viète', v0 + '.'), ('Ba tổng đối xứng mới', can(['x_1^2+x_2^2+x_3^2&=%s^2-2\\cdot %s=%s' % (ng(p), ng(q), so(e1)), 'x_1^2x_2^2+x_2^2x_3^2+x_3^2x_1^2&=%s^2-2\\cdot %s\\cdot %s=%s' % (ng(q), ng(p), ng(rr), so(e2)), 'x_1^2x_2^2x_3^2&=%s^2=%s' % (ng(rr), so(e3))]) + '\n\nDòng thứ hai dùng $\\left(\\sum x_1x_2\\right)^2=\\sum x_1^2x_2^2+2x_1x_2x_3(x_1+x_2+x_3)$.'), ('Kết luận', 'Theo định lý Viète đảo, đa thức cần tìm là $%s$.' % dt(Q, 'y')))
    elif kieu == 'tong': Q = hop(P, [p, -1]); Q = [-x for x in Q]; ds_ = 'các số $x_1+x_2,\\ x_2+x_3,\\ x_3+x_1$'; fu = lambda x: p - x; g = buoc(('Đưa về một nghiệm', 'Vì $x_1+x_2+x_3=%s$ nên $x_1+x_2=%s$, tương tự cho hai tổng còn lại. Vậy mỗi số cần tìm có dạng $y=%s$ với $x$ là một nghiệm của $P$.' % (so(p), da((p, ''), (-1, 'x_3')), da((p, ''), (-1, 'x')))), ('Thay $x=%s$ vào $P$' % da((p, ''), (-1, 'y')), '$P\\left(%s\\right)=%s$. Đổi dấu được đa thức có hệ số cao nhất bằng $1$.' % (da((p, ''), (-1, 'y')), dt([-x for x in Q], 'y'))))
    else:
        Q = [-rr * rr, p * rr, -q, 1]; ds_ = 'các số $x_1x_2,\\ x_2x_3,\\ x_3x_1$'; fu = lambda x: rr / x; g = buoc(('Định lý Viète', v0 + '.'), ('Ba tổng đối xứng mới', 'Tổng ba số là $%s$. Tổng các tích đôi một là $x_1x_2x_3(x_1+x_2+x_3)=%s\\cdot %s=%s$. Tích ba số là $(x_1x_2x_3)^2=%s$.' % (so(q), so(rr), ng(p), so(p * rr), so(rr * rr))), ('Kết luận', 'Theo định lý Viète đảo, đa thức cần tìm là $%s$.' % dt(Q, 'y')))
    # kiểm bằng nghiệm gần đúng
    lo = -30.0; ng2 = []
    xs = [lo + i * .01 for i in range(6001)]
    for u, v in zip(xs, xs[1:]):
        if gt(P, u) * gt(P, v) < 0:
            for _ in range(60):
                m2 = (u + v) / 2
                if gt(P, u) * gt(P, m2) <= 0: v = m2
                else: u = m2
            ng2.append(u)
    if len(ng2) != 3 or min(map(abs, ng2)) < 1e-3: return
    for x in ng2: y = fu(x); assert abs(gt(Q, y)) < 1e-5 * (1 + abs(y)) ** 3 * max(map(abs, Q)), (kieu, P, Q, x)
    if max(map(abs, Q)) > 3000: return
    return {'de': de % (f, ds_), 'giai': g, 'dap': '$%s$.' % dt(Q, 'x')}

@dang('ds', 'Hệ phương trình đối xứng loại một', 'tinh', n=40)
def he1(r, t):
    r"""Hệ không đổi khi đổi chỗ $x,y$: đặt $S=x+y$, $P=xy$, giải hệ theo $S,P$, rồi $x,y$ là hai nghiệm của $X^2-SX+P=0$. Nghiệm thực chỉ có khi $S^2\ge 4P$.

    Các đẳng thức hay dùng: $x^2+y^2=S^2-2P$, $x^3+y^3=S^3-3SP$, $x^2+y^2-xy=S^2-3P$, $x^4+y^4=(S^2-2P)^2-2P^2$. Có thể phải đặt $y=-z$ để đưa hệ về đối xứng."""
    x0, y0 = r.randint(-6, 7), r.randint(-6, 7); S, P = x0 + y0, x0 * y0; k = r.choice('ABCDEF'); 
    if x0 == y0 or not x0 or not y0: return
    v = {'A': ('x+y+xy', S + P, 'x^2+y^2', S * S - 2 * P), 'B': ('x+y', S, 'x^3+y^3', S ** 3 - 3 * S * P), 'C': ('x^2+y^2+xy', S * S - P, 'x+y+xy', S + P), 'D': ('xy(x+y)', S * P, 'x+y+xy', S + P), 'E': ('x^2+y^2', S * S - 2 * P, 'xy', P), 'F': ('x+y-xy', S - P, 'x^2+y^2-xy', S * S - 3 * P)}[k]; m, n = v[1], v[3]
    if k == 'B' and S == 0: return
    if k == 'A': e = [1, 2, -(n + 2 * m)]; hs = ['S+P=%s' % so(m), 'S^2-2P=%s' % so(n)]; tt = 'Từ phương trình đầu $P=%s$. Thay vào phương trình sau:' % da((m, ''), (-1, 'S')); Pf = lambda s: m - s
    elif k == 'C': e = [1, 1, -(m + n)]; hs = ['S^2-P=%s' % so(m), 'S+P=%s' % so(n)]; tt = 'Cộng hai phương trình:'; Pf = lambda s: n - s
    elif k == 'D': e = [1, -n, m]; hs = ['SP=%s' % so(m), 'S+P=%s' % so(n)]; tt = '$S,P$ là hai nghiệm của'; Pf = lambda s: n - s
    elif k == 'E': e = [1, 0, -(m + 2 * n)]; hs = ['S^2-2P=%s' % so(m), 'P=%s' % so(n)]; tt = 'Thay $P$ vào:'; Pf = lambda s: n
    elif k == 'F': e = [1, -3, 3 * m - n]; hs = ['S-P=%s' % so(m), 'S^2-3P=%s' % so(n)]; tt = 'Từ phương trình đầu $P=%s$. Thay vào phương trình sau:' % da((1, 'S'), (-m, '')); Pf = lambda s: s - m
    if k == 'B': SP = [(S, P)]; b2 = '$S=%s$ và $S^3-3SP=%s$, tức $%s%s=%s$, suy ra $P=%s$.' % (so(S), so(n), so(S ** 3), da((-3 * S, 'P')) if S > 0 else '+' + da((-3 * S, 'P')), so(n), so(P)); hs = ['S=%s' % so(m), 'S^3-3SP=%s' % so(n)]
    else:
        ns = nghiem(*e); 
        if any(not isinstance(z[0], F) or z[0].denominator > 1 for z in ns): return
        SP = [(int(z[0]), int(Pf(int(z[0])))) for z in ns]; b2 = tt + '\n%s\nGiải được %s, ứng với %s.' % (hien(da((e[0], 'S^2'), (e[1], 'S'), (e[2], '')) + '=0.', 1), ke(['S=%s' % so(s) for s, _ in SP]), ke(['(S;P)=%s' % cap(s, p) for s, p in SP]))
    L = []; KQ = []
    for s, p in SP:
        D = s * s - 4 * p; e2 = da((1, 'X^2'), (-s, 'X'), (p, ''))
        if D < 0: L.append('- $(S;P)=%s$: $S^2-4P=%s<0$, loại.' % (cap(s, p), so(D)))
        else:
            ns = nghiem(1, -s, p); L.append('- $(S;P)=%s$: $X^2%s=0$ có nghiệm %s.' % (cap(s, p), cg(da((-s, 'X'), (p, ''))) if s or p else '', ke([z[1] for z in ns]))); KQ += [(ns[0], ns[-1]), (ns[-1], ns[0])] if len(ns) > 1 else [(ns[0], ns[0])]
    for (u, _), (w, _) in KQ:
        u, w = float(u), float(w); vv = lambda st: eval(st.replace('xy(x+y)', 'x*y*(x+y)').replace('xy', 'x*y').replace('^', '**'), {'x': u, 'y': w}); assert abs(vv(v[0]) - m) < 1e-6 and abs(vv(v[2]) - n) < 1e-6
    return {'de': 'Giải hệ phương trình trên tập số thực\n$$\\begin{cases}\n%s=%s \\\\\n%s=%s\n\\end{cases}$$' % (v[0], so(m), v[2], so(n)), 'giai': buoc(('Đặt ẩn phụ', 'Đặt $S=x+y$, $P=xy$. Hệ trở thành\n$$\\begin{cases}\n%s \\\\\n%s\n\\end{cases}$$' % tuple(hs)), ('Giải theo $S,P$', b2), ('Tìm $x,y$', 'Với mỗi cặp, $x,y$ là nghiệm của $X^2-SX+P=0$.\n' + '\n'.join(L)), thu='Với $(x;y)=%s$: $%s=%s$ và $%s=%s$.' % (cap(x0, y0), v[0], so(m), v[2], so(n))), 'dap': '$(x;y)$ là ' + ke(['\\left(%s;%s\\right)' % (z[0][1], z[1][1]) for z in KQ], '; ', '; ') + '.', 'may': {'hoi': 'Số nghiệm thực (x; y)', 'dap': [len(KQ)]}}

@dang('ds', 'Hệ phương trình đối xứng loại hai', 'tinh', n=36)
def he2(r, t):
    r"""Đổi chỗ $x,y$ thì hai phương trình đổi chỗ cho nhau. Trừ vế với vế luôn xuất hiện thừa số $x-y$:

    1. Trường hợp $x=y$: thay vào một phương trình, được phương trình một ẩn.
    2. Trường hợp thừa số còn lại bằng $0$: hoặc rút $y$ theo $x$, hoặc chứng tỏ thừa số đó luôn dương."""
    if r.random() < .6:
        a, b = r.choice([i for i in range(-8, 9) if i]), r.randint(-15, 24); n1, n2 = nghiem(1, -a, -b), nghiem(1, a, a * a - b)
        if not n1 or not b or (t < .4 and any(not isinstance(z[0], F) for z in n1)): return
        KQ = [(z, z) for z in n1]; ph = '- $y=%s$' % da((-a, ''), (-1, 'x'))
        if n2:
            for z in n2:
                w = next((q for q in n2 if abs(float(q[0]) + float(z[0]) + a) < 1e-9), None); assert w; 
                if all(abs(float(z[0]) - float(o[0][0])) > 1e-9 or abs(float(w[0]) - float(o[1][0])) > 1e-9 for o in KQ): KQ.append((z, w))
        for (u, _), (w, _) in KQ: assert abs(float(u) ** 2 - a * float(w) - b) < 1e-6 and abs(float(w) ** 2 - a * float(u) - b) < 1e-6
        R1, R2 = da((a, 'y'), (b, '')), da((a, 'x'), (b, '')); D2 = a * a - 4 * (a * a - b)
        b3 = 'Thay $y=%s$ vào phương trình đầu: $%s=0$, $\\Delta=%s$. ' % (da((-a, ''), (-1, 'x')), da((1, 'x^2'), (a, 'x'), (a * a - b, '')), so(D2)) + ('Phương trình vô nghiệm.' if not n2 else 'Nghiệm là %s; giá trị $y$ tương ứng lần lượt là %s.' % (ke(['x=' + z[1] for z in n2]), ke([next(q for q in n2 if abs(float(q[0]) + float(z[0]) + a) < 1e-9)[1] for z in n2])) + (' Nghiệm này trùng với trường hợp trước.' if len(n2) == 1 else ''))
        return {'de': 'Giải hệ phương trình trên tập số thực\n$$\\begin{cases}\nx^2=%s \\\\\ny^2=%s\n\\end{cases}$$' % (R1, R2), 'giai': buoc(('Trừ vế với vế', '$x^2-y^2=%s(y-x)$, tức\n%s' % ('' if a == 1 else '-' if a == -1 else so(a), hien('(x-y)(x+y%s)=0.' % cong(a), 1))), ('Trường hợp $x=y$', 'Phương trình trở thành $%s=0$, nghiệm là %s.' % (da((1, 'x^2'), (-a, 'x'), (-b, '')), ke(['x=' + z[1] for z in n1]))), ('Trường hợp $x+y=%s$' % so(-a), b3)), 'dap': '$(x;y)$ là ' + ke(['\\left(%s;%s\\right)' % (u[1], w[1]) for u, w in KQ], '; ', '; ') + '.', 'may': {'hoi': 'Số nghiệm thực (x; y)', 'dap': [len(KQ)]}}
    x0 = r.choice([i for i in range(-5, 6) if i]); k = r.randint(1, 12); b = x0 ** 3 + k * x0   # x^3 = -k y + b  -> x^3 + k y = b
    q = [x0 * x0 + k, x0, 1]
    if x0 * x0 - 4 * (x0 * x0 + k) >= 0: return
    return {'de': 'Giải hệ phương trình trên tập số thực\n$$\\begin{cases}\nx^3+%s=%s \\\\\ny^3+%s=%s\n\\end{cases}$$' % (da((k, 'x')), so(b), da((k, 'y')), so(b)) if False else 'Giải hệ phương trình trên tập số thực\n$$\\begin{cases}\nx^3=%s \\\\\ny^3=%s\n\\end{cases}$$' % (da((2 * k, 'x'), (-k, 'y'), (x0 ** 3 - k * x0, '')), da((2 * k, 'y'), (-k, 'x'), (x0 ** 3 - k * x0, ''))),
        'giai': None} if False else _he2b(r, x0, k)
def _he2b(r, x0, k):
    b = x0 ** 3 - k * x0; q = [x0 * x0 - k, x0, 1]; n2 = nghiem(1, x0, x0 * x0 - k)   # x^3 = kx + b khi x=y
    if not b: return
    # hệ x^3 = m x - (m-k) y + b với thừa số còn lại x^2+xy+y^2 - (2m-k): chọn 2m-k < 0 để luôn dương
    m = r.randint(-6, 0); e = 2 * m - k
    if e >= 0: return
    n1 = [(F(x0), so(x0))] + [z for z in n2 if abs(float(z[0]) - x0) > 1e-9]; n1.sort(key=lambda z: float(z[0])); c = -(m - k)
    for z in n1: u = float(z[0]); assert abs(u ** 3 - m * u - c * u - b) < 1e-6
    pt3 = da((1, 'x^3'), (-k, 'x'), (-b, ''))
    return {'de': 'Giải hệ phương trình trên tập số thực\n$$\\begin{cases}\nx^3=%s \\\\\ny^3=%s\n\\end{cases}$$' % (da((m, 'x'), (c, 'y'), (b, '')), da((m, 'y'), (c, 'x'), (b, ''))), 'giai': buoc(('Trừ vế với vế', '$x^3-y^3=%s$, tức\n%s' % (da((m - c, '(x-y)')), hien('(x-y)(x^2+xy+y^2+%d)=0.' % (c - m), 1))), ('Loại thừa số thứ hai', '$x^2+xy+y^2=\\left(x+\\dfrac y2\\right)^2+\\dfrac{3y^2}4\\ge 0$ nên $x^2+xy+y^2+%d>0$. Vậy $x=y$.' % (c - m)), ('Giải phương trình một ẩn', 'Thay $y=x$: $%s=0$. Nhẩm được nghiệm $x=%s$, phân tích thành $(x%s)(%s)=0$. ' % (pt3, so(x0), cong(-x0), da((1, 'x^2'), (x0, 'x'), (x0 * x0 - k, ''))) + ('Thừa số bậc hai có $\\Delta=%s<0$ nên vô nghiệm.' % so(x0 * x0 - 4 * (x0 * x0 - k)) if not n2 else 'Thừa số bậc hai cho %s.' % ke(['x=' + z[1] for z in n2])))), 'dap': '$(x;y)$ là ' + ke(['\\left(%s;%s\\right)' % (z[1], z[1]) for z in n1], '; ', '; ') + '.', 'may': {'hoi': 'Số nghiệm thực (x; y)', 'dap': [len(n1)]}}
