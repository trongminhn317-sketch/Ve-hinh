# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Hình học, phần 5: tỉ cự, quỹ tích, cực trị, thuỷ túc, đối trung, đồng viên."""
from hinhhoc import *

def tgn(r): return complex(r.uniform(2.2, 7.2), r.uniform(6, 8.2)), 0j, 10 + 0j
def hs(k): return '' if k == 1 else '-' if k == -1 else ps(F(k))
def tong(L):
    """tổng có dấu các hạng tử LaTeX đã có dấu trừ ở đầu nếu âm"""
    s = ''
    for x in L: s += x if not s or x.startswith('-') else '+' + x
    return s

@dang('hh', 'Tâm tỉ cự và tỉ số diện tích', 'tinh', n=44)
def ticu(r, t):
    r"""- $\alpha\overrightarrow{MA}+\beta\overrightarrow{MB}+\gamma\overrightarrow{MC}=\vec 0$ với $\alpha,\beta,\gamma>0$: $M$ nằm trong tam giác, $S_{MBC}:S_{MCA}:S_{MAB}=\alpha:\beta:\gamma$. Đường thẳng $AM$ cắt $BC$ tại $D$ với $\beta\overrightarrow{DB}+\gamma\overrightarrow{DC}=\vec 0$, $\alpha\overrightarrow{MA}+(\beta+\gamma)\overrightarrow{MD}=\vec 0$.
    - $S_{AEF}=\dfrac{AE}{AC}\cdot\dfrac{AF}{AB}\cdot S_{ABC}$ với $E\in AC$, $F\in AB$.
    - Với mọi điểm $M$, nếu $K$ là tâm tỉ cự và $\sigma=\alpha+\beta+\gamma$ thì $\alpha MA^2+\beta MB^2+\gamma MC^2=\sigma MK^2+\dfrac{\beta\gamma a^2+\gamma\alpha b^2+\alpha\beta c^2}{\sigma}$.
    - Thẳng hàng: viết hai vectơ theo $\overrightarrow{AB}$, $\overrightarrow{AC}$ rồi cho cùng phương."""
    kieu = r.choice(['tam', 'def', 'def', 'thang', 'thang', 'thang', 'thang', 'thang', 'min', 'min', 'min']); A, B, C = tgn(r); h = ve(); h.dagiac(A, B, C); td3 = dict(A=(A, None), B=(B, None), C=(C, None))
    if kieu == 'tam':
        a, b, c = r.randint(1, 6), r.randint(1, 6), r.randint(1, 6)
        if gcd(gcd(a, b), c) > 1 or a == b == c: return
        M = (a * A + b * B + c * C) / (a + b + c); D = hi.giao(A, M, B, C); gan(abs(D - B) / abs(D - C), c / b); gan(abs(M - A) / abs(M - D), (b + c) / a); h.doan(A, D); h.doan(B, M); h.doan(C, M); h.diem(M=(M, None), D=(D, None), **td3)
        return xong('Cho tam giác $ABC$ và điểm $M$ thoả mãn $%s\\overrightarrow{MA}+%s\\overrightarrow{MB}+%s\\overrightarrow{MC}=\\vec 0$. Đường thẳng $AM$ cắt $BC$ tại $D$. Tính $\\dfrac{DB}{DC}$, $\\dfrac{MA}{MD}$ và $\\dfrac{S_{MBC}}{S_{ABC}}$.' % (hs(a), hs(b), hs(c)), [('Tìm $D$', 'Gọi $D_1$ thuộc đoạn $BC$ thoả $%s\\overrightarrow{D_1B}+%s\\overrightarrow{D_1C}=\\vec 0$. Khi đó $%s\\overrightarrow{MB}+%s\\overrightarrow{MC}=%d\\overrightarrow{MD_1}$, đề bài thành $%s\\overrightarrow{MA}+%d\\overrightarrow{MD_1}=\\vec 0$. Vậy $A$, $M$, $D_1$ thẳng hàng, $D_1\\equiv D$ và $\\dfrac{DB}{DC}=%s$.' % (hs(b), hs(c), hs(b), hs(c), b + c, hs(a), b + c, ps(F(c, b)))), ('Tính $\\dfrac{MA}{MD}$', '$%s\\overrightarrow{MA}=-%d\\overrightarrow{MD}$ nên $\\dfrac{MA}{MD}=%s$.' % (hs(a), b + c, ps(F(b + c, a)))), ('Tỉ số diện tích', '$\\dfrac{S_{MBC}}{S_{ABC}}=\\dfrac{MD}{AD}=\\dfrac{%d}{%d+%d}=%s$.' % (a, a, b + c, ps(F(a, a + b + c))))], h, [('\\dfrac{DB}{DC}', F(c, b)), ('\\dfrac{MA}{MD}', F(b + c, a)), ('\\dfrac{S_{MBC}}{S_{ABC}}', F(a, a + b + c))], may={'hoi': 'DB/DC; MA/MD; S(MBC)/S(ABC)', 'dap': [str(F(c, b)), str(F(b + c, a)), str(F(a, a + b + c))]})
    if kieu == 'def':
        (p, q), (u, v), (x, y) = [(r.randint(1, 5), r.randint(1, 5)) for _ in range(3)]
        if any(gcd(*k) > 1 for k in ((p, q), (u, v), (x, y))) or p == q == u == v == x == y: return
        ch = lambda X, Y, p, q: X + (Y - X) * (p / (p + q)); D, E, Fz = ch(B, C, p, q), ch(C, A, u, v), ch(A, B, x, y); s1, s2_, s3 = F(v, u + v) * F(x, x + y), F(y, x + y) * F(p, p + q), F(q, p + q) * F(u, u + v); s = 1 - s1 - s2_ - s3; gan(abs(hi.cheo(E - D, Fz - D)) / abs(hi.cheo(B - A, C - A)), float(s)); h.to(D, E, Fz, dam=18); h.dagiac(D, E, Fz); h.diem(D=(D, None), E=(E, None), F=(Fz, None), **td3); rg = lambda T, U, p, q: '\\dfrac{%s}{%s}=%s' % (T, U, ps(F(p, q)))
        return xong('Cho tam giác $ABC$ có diện tích $S$. Trên các cạnh $BC$, $CA$, $AB$ lần lượt lấy $D$, $E$, $F$ sao cho $%s$, $%s$, $%s$. Tính diện tích tam giác $DEF$ theo $S$.' % (rg('DB', 'DC', p, q), rg('EC', 'EA', u, v), rg('FA', 'FB', x, y)), [('Diện tích ba tam giác ở góc', '$S_{AEF}=\\dfrac{AE}{AC}\\cdot\\dfrac{AF}{AB}S=%s\\cdot %s\\,S=%s$; $S_{BFD}=\\dfrac{BF}{BA}\\cdot\\dfrac{BD}{BC}S=%s\\cdot %s\\,S=%s$; $S_{CDE}=\\dfrac{CD}{CB}\\cdot\\dfrac{CE}{CA}S=%s\\cdot %s\\,S=%s$.' % (ps(F(v, u + v)), ps(F(x, x + y)), ms(s1), ps(F(y, x + y)), ps(F(p, p + q)), ms(s2_), ps(F(q, p + q)), ps(F(u, u + v)), ms(s3))), ('Phần còn lại', '$S_{DEF}=S-%s-%s-%s=%s$.' % (ms(s1), ms(s2_), ms(s3), ms(s)))], h, dap='$S_{DEF}=%s$.' % ms(s), may={'hoi': 'S(DEF)/S', 'dap': [str(s)]})
    if kieu == 'thang':
        x, y = F(r.randint(1, 5), r.randint(2, 6)), F(r.randint(1, 5), r.randint(2, 6))
        if x >= 1 or y >= 1 or x + y == 1: return
        k = (1 - x) * (1 - y) / (1 - x - y)
        if k.denominator > 12 or abs(k) > 4: return
        D, E, Fz = B + (C - B) * float(x), C + (A - C) * float(y), A + (B - A) * float(k); gan(hi.cheo(E - D, Fz - D) / 60, 0); h.doan(*max(((D, E), (D, Fz), (E, Fz)), key=lambda z: abs(z[0] - z[1]))); h.doan(Fz, A if k < 0 else B); h.diem(D=(D, None), E=(E, None), F=(Fz, None), **td3); vv = lambda a, b: tong([hs(a) + '\\overrightarrow{AB}' if a else '', hs(b) + '\\overrightarrow{AC}' if b else '']) if a and b else (hs(a) + '\\overrightarrow{AB}' if a else hs(b) + '\\overrightarrow{AC}')
        return xong('Cho tam giác $ABC$. Các điểm $D$, $E$, $F$ thoả mãn $\\overrightarrow{BD}=%s\\overrightarrow{BC}$, $\\overrightarrow{CE}=%s\\overrightarrow{CA}$, $\\overrightarrow{AF}=k\\overrightarrow{AB}$. Tìm $k$ để $D$, $E$, $F$ thẳng hàng.' % (ps(x), ps(y)), [('Viết theo $\\overrightarrow{AB}$, $\\overrightarrow{AC}$', '$\\overrightarrow{AD}=%s$, $\\overrightarrow{AE}=%s\\overrightarrow{AC}$. Do đó $\\overrightarrow{DE}=%s$, $\\overrightarrow{DF}=\\left(k-%s\\right)\\overrightarrow{AB}-%s\\overrightarrow{AC}$.' % (vv(1 - x, x), ps(1 - y), vv(x - 1, 1 - x - y), ps(1 - x), ps(x))), ('Điều kiện cùng phương', '$\\left(k-%s\\right)\\cdot %s=\\left(%s\\right)\\cdot\\left(%s\\right)$, suy ra $k=%s$.' % (ps(1 - x), ps_(1 - x - y), ps(x - 1), ps(-x), ps(k)))], h, [('k', k)], thu='Menelaus: $\\dfrac{DB}{DC}\\cdot\\dfrac{EC}{EA}\\cdot\\dfrac{FA}{FB}=%s\\cdot %s\\cdot %s=1$.' % (ps(x / (1 - x)), ps(y / (1 - y)), ps(abs(k / (1 - k)))))
    a, b, c = r.randint(1, 4), r.randint(1, 4), r.randint(1, 4); P = [(r.randint(-6, 7), r.randint(-6, 7)) for _ in range(3)]; s = a + b + c
    if abs(s2(*P)) < 14: return
    K = tuple(F(a * P[0][i] + b * P[1][i] + c * P[2][i], s) for i in (0, 1)); f = lambda M: a * kc2(M, P[0]) + b * kc2(M, P[1]) + c * kc2(M, P[2]); m = f(K); assert m == F(b * c * kc2(P[1], P[2]) + c * a * kc2(P[2], P[0]) + a * b * kc2(P[0], P[1]), s); assert all(f((K[0] + x, K[1] + y)) == m + s * (x * x + y * y) for x, y in ((1, 0), (2, -3)))
    if K[0].denominator > 7: return
    Z = [z_(Q) for Q in P] + [z_(K)]; h = ve(); truc(h, Z); h.dagiac(*Z[:3]); [h.doan(Z[3], Z[i], 'dut') for i in range(3)]; h.diem(A=(Z[0], None), B=(Z[1], None), C=(Z[2], None), K=(Z[3], None))
    return xong('Cho $A%s$, $B%s$, $C%s$. Tìm điểm $M$ để $%sMA^2+%sMB^2+%sMC^2$ nhỏ nhất và tính giá trị nhỏ nhất đó.' % (*map(td, P), hs(a), hs(b), hs(c)), [('Tìm tâm tỉ cự', 'Gọi $K$ thoả $%s\\overrightarrow{KA}+%s\\overrightarrow{KB}+%s\\overrightarrow{KC}=\\vec 0$: $K=\\dfrac{%sA+%sB+%sC}{%d}=%s$.' % (hs(a), hs(b), hs(c), hs(a), hs(b), hs(c), s, td(K))), ('Rút gọn biểu thức', 'Viết $\\overrightarrow{MA}=\\overrightarrow{MK}+\\overrightarrow{KA}$ và tương tự, bình phương rồi cộng, các tích vô hướng triệt tiêu: biểu thức bằng $%dMK^2+%sKA^2+%sKB^2+%sKC^2$.' % (s, hs(a), hs(b), hs(c))), ('Kết luận', 'Nhỏ nhất khi $M\\equiv K$. $KA^2=%s$, $KB^2=%s$, $KC^2=%s$ nên giá trị nhỏ nhất bằng $%s$.' % (*[ps(kc2(K, Q)) for Q in P], ps(m)))], h, dap='$M%s$, giá trị nhỏ nhất bằng $%s$.' % (td(K), ps(m)), may={'hoi': 'M; giá trị nhỏ nhất', 'dap': [mtd(K), str(m)]})
def ms(q): q = F(q); return ('' if q.numerator == 1 and q.denominator == 1 else ps(q)) + 'S' if q.denominator == 1 else '\\dfrac{%sS}{%s}' % ('' if q.numerator == 1 else so(q.numerator), so(q.denominator))

@dang('hh', 'Quỹ tích cho bởi hệ thức độ dài', 'tinh', n=40)
def quytich(r, t):
    r"""- $MA=kMB$ ($k>0$, $k\ne1$): đường tròn Apollonius, đường kính $CD$ với $C$, $D$ chia $AB$ trong và ngoài theo tỉ số $k$; bán kính $\dfrac{k\cdot AB}{|k^2-1|}$. Khi $k=1$ là trung trực.
    - $MA^2+MB^2=c$: đường tròn tâm $I$ là trung điểm $AB$, $R^2=\dfrac c2-\dfrac{AB^2}4$.
    - $MA^2-MB^2=c$: đường thẳng vuông góc với $AB$.
    - $\alpha MA^2+\beta MB^2=c$ ($\alpha+\beta\ne0$): đường tròn có tâm là tâm tỉ cự của $A$, $B$ (có thể suy biến).
    - Cách chung: gọi $M(x;y)$ rồi rút gọn."""
    kieu = r.choice(['ap', 'ap', 'ap', 'tong', 'hieu', 'hieu', 'tq']); A, B = (r.randint(-6, 7), r.randint(-6, 7)), (r.randint(-6, 7), r.randint(-6, 7)); d2 = kc2(A, B)
    if d2 < 8: return
    Az, Bz = z_(A), z_(B)
    if kieu == 'hieu':
        c = r.randint(-20, 20); d = gon(2 * (B[0] - A[0]), 2 * (B[1] - A[1]), kc2(A, (0, 0)) - kc2(B, (0, 0)) - c); H = giaod(d, qua2(A, B)); 
        if c == 0 or H[0].denominator > 20 or abs(z_(H) - Az) > 2.2 * abs(Az - Bz): return
        assert kc2(H, A) - kc2(H, B) == c; q = (Bz - Az) * 1j * .6; h = ve(); truc(h, [Az, Bz, z_(H) + q, z_(H) - q]); h.doan(*(lambda L: (L[0], L[-1]))(sorted([Az, Bz, z_(H)], key=lambda z: (z.real, z.imag)))); h.doan(z_(H) - q, z_(H) + q, 'dam'); h.vg(Az if abs(Az - z_(H)) > 1e-9 else Bz, z_(H), z_(H) + q); h.diem(A=(Az, None), B=(Bz, None), H=(z_(H), None))
        return xong('Cho $A%s$, $B%s$. Tìm tập hợp các điểm $M$ thoả mãn $MA^2-MB^2=%d$.' % (td(A), td(B), c), [('Gọi $M(x;y)$', '$MA^2-MB^2=%s-%s-%s-%s$, các số hạng $x^2$, $y^2$ triệt tiêu.' % (bp1('x', A[0]), bp1('x', B[0]), bp1('y', B[1]), '') if False else '$MA^2=%s+%s$, $MB^2=%s+%s$. Trừ vế, $x^2$ và $y^2$ triệt tiêu.' % (bp1('x', A[0]), bp1('y', A[1]), bp1('x', B[0]), bp1('y', B[1]))), ('Rút gọn', '$%s$. Đây là đường thẳng vuông góc với $AB$ vì $%s$ cùng phương với $\\overrightarrow{AB}=%s$.' % (tdt(d), td(d[:2]), td(tru2(B, A))))], h, dap='Đường thẳng $%s$.' % tdt(d), may={'hoi': 'Phương trình', 'dap': [tdt(d)]}, thu='Giao với $AB$: $H%s$, $HA^2-HB^2=%s-%s=%d$.' % (td(H), ps(kc2(H, A)), ps(kc2(H, B)), c))
    if kieu == 'tong': al, be, c = 1, 1, r.randint(int(d2 / 2) + 1, int(d2 / 2) + 60)
    elif kieu == 'tq': al, be = r.choice([(1, 2), (2, 1), (1, 3), (3, 2), (2, 3), (3, 1)]); c = r.randint(1, 60) + int(F(al * be, al + be) * d2)
    else: k = r.choice([2, 3, 2, F(1, 2), F(1, 3), F(3, 2), F(2, 3)]); k = F(k); al, be, c = k.denominator ** 2, -k.numerator ** 2, 0
    s = al + be; I = tuple(F(al * A[i] + be * B[i], s) for i in (0, 1)); R2 = F(c, s) - F(al * be * d2, s * s)
    if R2 <= 0 or max(I[0].denominator, I[1].denominator) > 5 or R2 > 150: return
    for u in ((F(3, 5), F(4, 5)), (F(-5, 13), F(12, 13))): M = (float(I[0]) + math.sqrt(R2) * float(u[0]), float(I[1]) + math.sqrt(R2) * float(u[1])); gan(al * abs(complex(*M) - Az) ** 2 + be * abs(complex(*M) - Bz) ** 2 - c + 1, 1, 1e-6)
    R = math.sqrt(R2); h = ve(); h.tron(z_(I), R, 'dam'); L = sorted([Az, Bz, z_(I)], key=lambda z: (z.real, z.imag)); h.doan(L[0], L[2], 'dut'); h.diem(A=(Az, None), B=(Bz, None), I=(z_(I), None)); s_, _ = ttq5(I, R2)
    if kieu == 'ap':
        de = 'Cho $A%s$, $B%s$. Tìm tập hợp các điểm $M$ thoả mãn $%sMA=%sMB$.' % (td(A), td(B), hs(k.denominator), hs(k.numerator)); kt = F(k * k * d2) / (k * k - 1) ** 2; assert kt == R2
        G = [('Bình phương', 'Gọi $M(x;y)$. $%sMA^2=%sMB^2$:\n%s' % (hs(al), hs(-be), hien('%s\\left[%s+%s\\right]=%s\\left[%s+%s\\right].' % (hs(al), bp1('x', A[0]), bp1('y', A[1]), hs(-be), bp1('x', B[0]), bp1('y', B[1])), 1))), ('Rút gọn', '(1) thành $%s$, tức $%s$.' % (s_, tdtr(I, R2)))]; thu = 'Công thức $R=\\dfrac{k\\cdot AB}{|k^2-1|}$ với $k=%s$, $AB=%s$ cho $R=%s$.' % (ps(k), cn(d2), cn(R2))
    else:
        de = 'Cho $A%s$, $B%s$. Tìm tập hợp các điểm $M$ thoả mãn $%sMA^2+%sMB^2=%d$.' % (td(A), td(B), hs(al), hs(be), c); ten = 'trung điểm của $AB$' if al == be else 'điểm thoả $%s\\overrightarrow{IA}+%s\\overrightarrow{IB}=\\vec 0$' % (hs(al), hs(be)); vt_ = al * kc2(I, A) + be * kc2(I, B); assert F(c - vt_, s) == R2
        G = [('Chọn $I$', 'Gọi $I$ là %s: $I%s$.' % (ten, td(I))), ('Rút gọn', '$%sMA^2+%sMB^2=%dMI^2+%sIA^2+%sIB^2=%dMI^2+%s$. Vậy $MI^2=\\dfrac{%s}{%d}=%s$.' % (hs(al), hs(be), s, hs(al), hs(be), s, ps(vt_), so(c) + '-' + ps(vt_), s, ps(R2)))]; thu = None
    return xong(de, G, h, dap='Đường tròn tâm $%s$, bán kính $%s$: $%s$.' % (td(I), cn(R2), tdtr(I, R2)), may={'hoi': 'Tâm; bán kính', 'dap': [mtd(I), mcn(R2)]}, thu=thu)
def ttq5(I, R2):
    a, b, c = -2 * F(I[0]), -2 * F(I[1]), kc2(I, (0, 0)) - R2; return 'x^2+y^2' + ''.join('' if x == 0 else ('+' if x > 0 else '') + mono(x, v) for x, v in ((a, 'x'), (b, 'y'), (c, ''))) + '=0', (a, b, c)

@dang('hh', 'Cực trị hình học', 'tinh+', n=44)
def cuctri(r, t):
    r"""- $M$ chạy trên đường tròn $(I,R)$: $|IA-R|\le MA\le IA+R$, dấu bằng khi $M$ thuộc đường thẳng $IA$.
    - $MA^2+MB^2=2MK^2+\dfrac{AB^2}2$ với $K$ là trung điểm $AB$; đưa về bài trên hoặc hình chiếu của $K$.
    - $|\alpha\overrightarrow{MA}+\beta\overrightarrow{MB}|=|\alpha+\beta|\cdot MK$ với $K$ là tâm tỉ cự.
    - Đường gấp khúc: lấy đối xứng để đưa về đoạn thẳng. Điểm $A$ trong góc $xOy$ nhọn, $M\in Ox$, $N\in Oy$: chu vi $AMN$ nhỏ nhất bằng $2OA\sin\angle xOy$."""
    kieu = r.choice(['tron', 'tron', 'tong', 'goc', 'dt', 'dt', 'vt'])
    if kieu in ('tron', 'tong'):
        I = (r.randint(-3, 4), r.randint(-3, 4)); u = r.choice([(3, 4, 5), (4, 3, 5), (-3, 4, 5), (4, -3, 5), (-4, -3, 5), (1, 0, 1), (0, -1, 1), (5, 12, 13), (3, -4, 5)]); R = r.choice([1, 2, 5, 5, 10, 3, 4]) if u[2] == 5 else r.randint(1, 7); m = r.randint(1, 2); dK = u[2] * m
        if u[2] == 1: dK = r.randint(2, 9); m = dK
        if u[2] == 13: m = 1; dK = 13
        K = (I[0] + u[0] * m, I[1] + u[1] * m)
        if R == dK: return
        M1, M2 = [tuple(I[i] + s * F(R * u[i], u[2]) for i in (0, 1)) for s in (1, -1)]; assert kc2(M1, K) == (dK - R) ** 2 and kc2(M2, K) == (dK + R) ** 2; Iz, Kz = z_(I), z_(K); h = ve(); h.tron(Iz, R); Ld = sorted([Kz, z_(M1), z_(M2)], key=lambda z: (z.real, z.imag)); h.doan(Ld[0], Ld[2])
        ptc = tdtr(I, R * R)
        if kieu == 'tron':
            w = Iz + R * cmath.exp(1j * (cmath.phase(Kz - Iz) + 1.25)); h.doan(Kz, w, 'dut'); h.doan(Iz, w, 'dut'); h.diem(I=(Iz, None), A=(Kz, None), P=(z_(M1), None), Q=(z_(M2), None), M=(w, None))
            return xong('Cho đường tròn $(C):\\ %s$ và điểm $A%s$. Tìm giá trị lớn nhất, nhỏ nhất của $MA$ khi $M$ chạy trên $(C)$ và các vị trí tương ứng của $M$.' % (ptc, td(K)), [('Tâm và khoảng cách', '$I%s$, $R=%d$, $IA=%d$.' % (td(I), R, dK)), ('Đánh giá', '$|IA-IM|\\le MA\\le IA+IM$ nên $%d\\le MA\\le %d$.' % (abs(dK - R), dK + R)), ('Dấu bằng', 'Xảy ra khi $M$ thuộc đường thẳng $IA$. Nhỏ nhất: $\\overrightarrow{IM}=\\dfrac{R}{IA}\\overrightarrow{IA}=%s$, $M%s$. Lớn nhất: $\\overrightarrow{IM}=%s$, $M%s$.' % (td(tru2(M1, I)), td(M1), td(tru2(M2, I)), td(M2)))], h, dap='Nhỏ nhất $%d$ tại $%s$; lớn nhất $%d$ tại $%s$.' % (abs(dK - R), td(M1), dK + R, td(M2)), may={'hoi': 'Nhỏ nhất; M; lớn nhất; M', 'dap': [str(abs(dK - R)), mtd(M1), str(dK + R), mtd(M2)]})
        e = (r.randint(-4, 4), r.randint(-4, 4))
        if e == (0, 0) or r.random() > .9: return
        A, B = (K[0] + e[0], K[1] + e[1]), (K[0] - e[0], K[1] - e[1]); q = kc2(A, B); lo, hi_ = 2 * (dK - R) ** 2 + q / 2, 2 * (dK + R) ** 2 + q / 2; assert kc2(M1, A) + kc2(M1, B) == lo and kc2(M2, A) + kc2(M2, B) == hi_; h.doan(z_(A), z_(B)); h.diem(I=(Iz, None), A=(z_(A), None), B=(z_(B), None), K=(Kz, None), P=(z_(M1), None), Q=(z_(M2), None))
        return xong('Cho đường tròn $(C):\\ %s$ và hai điểm $A%s$, $B%s$. Tìm giá trị lớn nhất, nhỏ nhất của $MA^2+MB^2$ khi $M$ chạy trên $(C)$.' % (ptc, td(A), td(B)), [('Đưa về một điểm', 'Gọi $K%s$ là trung điểm $AB$. $MA^2+MB^2=2MK^2+\\dfrac{AB^2}2=2MK^2+%s$.' % (td(K), ps(q / 2))), ('Khoảng cách', '$I%s$, $R=%d$, $IK=%d$ nên $%d\\le MK\\le %d$.' % (td(I), R, dK, abs(dK - R), dK + R)), ('Kết luận', 'Nhỏ nhất: $2\\cdot %d+%s=%s$ tại $M%s$. Lớn nhất: $2\\cdot %d+%s=%s$ tại $M%s$.' % ((dK - R) ** 2, ps(q / 2), ps(lo), td(M1), (dK + R) ** 2, ps(q / 2), ps(hi_), td(M2)))], h, dap='Nhỏ nhất $%s$ tại $%s$; lớn nhất $%s$ tại $%s$.' % (ps(lo), td(M1), ps(hi_), td(M2)), may={'hoi': 'Nhỏ nhất; lớn nhất', 'dap': [str(lo), str(hi_)]})
    if kieu == 'goc':
        g, (c0, m0) = r.choice([(30, (F(1), 1)), (45, (F(1), 2)), (60, (F(1), 3))]); a = r.randint(2, 20)
        v = (c0 * a, m0); ph = r.uniform(.3, .7) * g; A = a * cmath.exp(1j * math.radians(ph)); w = cmath.exp(1j * math.radians(g)); A1, A2 = A.conjugate(), w * w * A.conjugate(); M, N = hi.giao(A1, A2, 0j, 1 + 0j), hi.giao(A1, A2, 0j, w); gan(abs(A1 - A2), fl(*v)); gan(abs(A - M) + abs(M - N) + abs(N - A), fl(*v)); h = ve(rong=6, cao=5.4); h.doan(0j, a * 1.15 + 0j); h.doan(0j, a * 1.15 * w); h.dagiac(A, M, N); h.doan(A1, A2, 'dut'); h.doan(0j, A, 'xam'); h.doan(A, A1, 'dut'); h.doan(A, A2, 'dut'); h.diem(O=(0j, None), A=(A, None), M=(M, None), N=(N, None), A1=(A1, None), A2=(A2, None)) 
        return xong('Cho góc $xOy$ bằng $%d^\\circ$ và điểm $A$ nằm trong góc đó, $OA=%d$. Điểm $M$ thay đổi trên tia $Ox$, điểm $N$ thay đổi trên tia $Oy$. Tìm giá trị nhỏ nhất của chu vi tam giác $AMN$.' % (g, a), [('Lấy đối xứng', 'Gọi $A_1$, $A_2$ đối xứng với $A$ qua $Ox$, $Oy$. $AM=A_1M$, $AN=A_2N$ nên chu vi bằng $A_1M+MN+NA_2\\ge A_1A_2$.'), ('Tính $A_1A_2$', '$OA_1=OA_2=OA=%d$, $\\angle A_1OA_2=2\\cdot %d^\\circ=%d^\\circ$. Vậy $A_1A_2=2\\cdot %d\\cdot\\sin %d^\\circ=%s$.' % (a, g, 2 * g, a, g, tc(*v))), ('Dấu bằng', '$\\angle A_1OA_2<180^\\circ$ nên đoạn $A_1A_2$ cắt hai tia $Ox$, $Oy$; $M$, $N$ là các giao điểm đó.')], h, dap='Chu vi nhỏ nhất bằng $%s$.' % tc(*v), may={'hoi': 'Giá trị nhỏ nhất', 'dap': [mc(*v)]})
    a, b = r.choice([(1, 1), (1, -1), (2, 1), (1, 2), (1, -2), (2, -1), (3, 1), (1, -3), (1, 0), (0, 1), (3, 4)]); d = gon(a, b, r.randint(-8, 8)); A, B = (r.randint(-6, 7), r.randint(-6, 7)), (r.randint(-6, 7), r.randint(-6, 7))
    if A == B: return
    al, be = (1, 1) if kieu == 'dt' else r.choice([(2, 1), (1, 2), (3, 1), (1, 3), (2, 3), (1, 1), (3, -1), (2, -1)]); s = al + be; K = tuple(F(al * A[i] + be * B[i], s) for i in (0, 1)); M = chanv(K, d); w = d[0] * K[0] + d[1] * K[1] + d[2]
    if w == 0 or M[0].denominator > 10 or M[1].denominator > 10 or K[0].denominator > 5: return
    L = [z_(P) for P in (A, B, K, M)]; h = ve(); truc(h, L); D = dt_hop(d, L)
    if D is None: return
    h.doan(*D, 'dam'); e = sorted(L[:3], key=lambda z: (z.real, z.imag)); h.doan(e[0], e[2]); h.doan(L[2], L[3], 'dut'); h.vg(L[2], L[3], D[0] if abs(D[0] - L[3]) > abs(D[1] - L[3]) else D[1]); h.diem(A=(L[0], None), B=(L[1], None), K=(L[2], None), M=(L[3], None)); n2 = d[0] ** 2 + d[1] ** 2
    if kieu == 'dt':
        q = kc2(A, B); m = 2 * kc2(M, K) + q / 2; assert m == kc2(M, A) + kc2(M, B); return xong('Cho đường thẳng $d:\\ %s$ và hai điểm $A%s$, $B%s$. Tìm điểm $M$ trên $d$ để $MA^2+MB^2$ nhỏ nhất và tính giá trị nhỏ nhất đó.' % (tdt(d), td(A), td(B)), [('Đưa về một điểm', 'Gọi $K%s$ là trung điểm $AB$. $MA^2+MB^2=2MK^2+\\dfrac{AB^2}2=2MK^2+%s$.' % (td(K), ps(q / 2))), ('Tìm $M$', '$MK$ nhỏ nhất khi $M$ là hình chiếu của $K$ trên $d$: $M=K%s%s%s=%s$.' % ('-' if w > 0 else '+', hs(abs(F(w) / n2)), td(d[:2]), td(M)) if w.denominator == 1 else '$MK$ nhỏ nhất khi $M$ là hình chiếu của $K$ trên $d$: $M%s$.' % td(M)), ('Giá trị', '$MK^2=%s$ nên giá trị nhỏ nhất bằng $%s$.' % (ps(kc2(M, K)), ps(m)))], h, dap='$M%s$, giá trị nhỏ nhất bằng $%s$.' % (td(M), ps(m)), may={'hoi': 'M; giá trị nhỏ nhất', 'dap': [mtd(M), str(m)]}, thu='$MA^2=%s$, $MB^2=%s$.' % (ps(kc2(M, A)), ps(kc2(M, B))))
    v2 = s * s * kc2(M, K); bt = '%s\\overrightarrow{MA}%s\\overrightarrow{MB}' % (hs(al), ('+' + hs(be)) if be > 0 else '-' + hs(-be)); return xong('Cho đường thẳng $d:\\ %s$ và hai điểm $A%s$, $B%s$. Tìm điểm $M$ trên $d$ để $\\left|%s\\right|$ nhỏ nhất.' % (tdt(d), td(A), td(B), bt), [('Thu gọn vectơ', 'Gọi $K$ thoả $%s=\\vec 0$: $K%s$. Khi đó $%s=%s\\overrightarrow{MK}$.' % (bt.replace('M', 'K'), td(K), bt, hs(s))), ('Tìm $M$', 'Biểu thức bằng $%sMK$, nhỏ nhất khi $M$ là hình chiếu của $K$ trên $d$: $M%s$.' % (hs(abs(s)), td(M))), ('Giá trị', '$MK=%s$, giá trị nhỏ nhất bằng $%s$.' % (cn(kc2(M, K)), cn(v2)))], h, dap='$M%s$, giá trị nhỏ nhất bằng $%s$.' % (td(M), cn(v2)), may={'hoi': 'M; giá trị nhỏ nhất', 'dap': [mtd(M), mcn(v2)]})

DTR = {n: [(x, y) for x in range(-11, 12) for y in range(-11, 12) if x * x + y * y == n] for n in (25, 50, 65, 85, 10, 13, 20, 26)}
@dang('hh', 'Tam giác thuỷ túc và đường thẳng Simson', 'tinh+', n=40)
def thuytuc(r, t):
    r"""$D$, $E$, $F$ là hình chiếu của $P$ trên $BC$, $CA$, $AB$; $O$, $R$ là tâm và bán kính đường tròn ngoại tiếp tam giác $ABC$.

    - $D$, $E$, $F$ thẳng hàng khi và chỉ khi $P\in(O)$ (đường thẳng Simson).
    - $\dfrac{S_{DEF}}{S_{ABC}}=\dfrac{|R^2-OP^2|}{4R^2}$ (Euler).
    - $EF=PA\sin A=\dfrac{PA\cdot BC}{2R}$ vì $A$, $E$, $P$, $F$ thuộc đường tròn đường kính $PA$.
    - $P\in(O)$, $H$ là trực tâm: đường thẳng Simson đi qua trung điểm $PH$."""
    n = r.choice([25, 50, 65, 25, 50]); V = DTR[n]; A, B, C = r.sample(V, 3)
    if abs(s2(A, B, C)) < 24: return
    kieu = r.choice(['simson', 'dientich', 'dientich', 'canh']); a, b, c = qua2(B, C), qua2(C, A), qua2(A, B); H = (A[0] + B[0] + C[0], A[1] + B[1] + C[1])
    if kieu == 'simson':
        P = r.choice(V)
        if P in (A, B, C): return
        D, E, Fq = chanv(P, a), chanv(P, b), chanv(P, c)
        if max(x.denominator for x in D + E + Fq) > 26 or D == E: return
        d = qua2(D, E); assert d[0] * Fq[0] + d[1] * Fq[1] + d[2] == 0; N = (F(P[0] + H[0], 2), F(P[1] + H[1], 2)); assert d[0] * N[0] + d[1] * N[1] + d[2] == 0; Z = {k: z_(v) for k, v in dict(A=A, B=B, C=C, P=P, D=D, E=E, F=Fq).items()}; h = ve(cao=5.4); h.tron(0j, math.sqrt(n)); h.dagiac(Z['A'], Z['B'], Z['C']); e = sorted((Z['D'], Z['E'], Z['F']), key=lambda z: (z.real, z.imag)); keo(h, e[0], e[2], .15, .15, kieu='dam')
        for k, (X, Y) in (('D', ('B', 'C')), ('E', ('C', 'A')), ('F', ('A', 'B'))): h.doan(Z['P'], Z[k], 'dut'); h.doan(Z[k], min((Z[X], Z[Y]), key=lambda z: abs(z - Z[k])), 'xam')
        h.diem(**{k: (z, None) for k, z in Z.items()})
        return xong('Cho tam giác $ABC$ với $A%s$, $B%s$, $C%s$ và điểm $P%s$. Tìm hình chiếu $D$, $E$, $F$ của $P$ trên $BC$, $CA$, $AB$, kiểm tra chúng thẳng hàng và viết phương trình đường thẳng đó.' % (td(A), td(B), td(C), td(P)), [('Đường tròn ngoại tiếp', '$A$, $B$, $C$, $P$ đều thoả $x^2+y^2=%d$ nên $P$ thuộc đường tròn ngoại tiếp.' % n), ('Ba hình chiếu', '$BC:\\ %s$, $D%s$. $CA:\\ %s$, $E%s$. $AB:\\ %s$, $F%s$.' % (tdt(a), td(D), tdt(b), td(E), tdt(c), td(Fq))), ('Đường thẳng Simson', '$DE:\\ %s$. Thay toạ độ $F$ thấy đúng, vậy $D$, $E$, $F$ thẳng hàng.' % tdt(d))], h, dap='$D%s$, $E%s$, $F%s$; đường thẳng $%s$.' % (td(D), td(E), td(Fq), tdt(d)), may={'hoi': 'D; E; F; phương trình', 'dap': [mtd(D), mtd(E), mtd(Fq), tdt(d)]}, thu='Trực tâm $H%s$, trung điểm $PH$ là $%s$ cũng thuộc đường thẳng này.' % (td(H), td(N)))
    P = (r.randint(-7, 7), r.randint(-7, 7)); op = kc2(P, (0, 0))
    if op == n or P in (A, B, C): return
    D, E, Fq = chanv(P, a), chanv(P, b), chanv(P, c); S = F(abs(s2(A, B, C)), 2); S1 = abs(s2(D, E, Fq)) / 2; assert S1 / S == F(abs(n - op), 4 * n); Z = {k: z_(v) for k, v in dict(A=A, B=B, C=C, P=P, D=D, E=E, F=Fq, O=(0, 0)).items()}; h = ve(cao=5.4); h.tron(0j, math.sqrt(n)); h.dagiac(Z['A'], Z['B'], Z['C']); h.to(Z['D'], Z['E'], Z['F'], dam=14); h.dagiac(Z['D'], Z['E'], Z['F'])
    for k, (X, Y) in (('D', ('B', 'C')), ('E', ('C', 'A')), ('F', ('A', 'B'))):
        h.doan(Z['P'], Z[k], 'dut')
        if hi.tich(Z[X] - Z[k], Z[Y] - Z[k]) > 0: h.doan(Z[k], min((Z[X], Z[Y]), key=lambda z: abs(z - Z[k])), 'xam')
    if P == (0, 0): Z.pop('P')
    h.diem(**{k: (z, None) for k, z in Z.items()})
    if kieu == 'dientich':
        return xong('Cho tam giác $ABC$ với $A%s$, $B%s$, $C%s$ và điểm $P%s$. Gọi $D$, $E$, $F$ là hình chiếu của $P$ trên $BC$, $CA$, $AB$. Tính diện tích tam giác $DEF$ mà không cần tìm toạ độ $D$, $E$, $F$.' % (td(A), td(B), td(C), td(P)), [('Đường tròn ngoại tiếp', '$OA^2=OB^2=OC^2=%d$ với $O(0;0)$ nên $O$ là tâm ngoại tiếp, $R^2=%d$. $OP^2=%d$.' % (n, n, op)), ('Diện tích $ABC$', '$\\overrightarrow{AB}=%s$, $\\overrightarrow{AC}=%s$, $S_{ABC}=\\dfrac12\\bigl|%s\\cdot %s-%s\\cdot %s\\bigr|=%s$.' % (td(tru2(B, A)), td(tru2(C, A)), ng(B[0] - A[0]), ng(C[1] - A[1]), ng(B[1] - A[1]), ng(C[0] - A[0]), ps(S))), ('Công thức Euler', '$S_{DEF}=\\dfrac{|R^2-OP^2|}{4R^2}S_{ABC}=\\dfrac{%d}{%d}\\cdot %s=%s$.' % (abs(n - op), 4 * n, ps(S), ps(S1)))], h, [('S_{DEF}', S1)], thu='Tính trực tiếp: $D%s$, $E%s$, $F%s$, diện tích cũng bằng $%s$.' % (td(D), td(E), td(Fq), ps(S1)))
    ef = kc2(E, Fq); assert ef == F(kc2(P, A) * kc2(B, C), 4 * n); return xong('Cho tam giác $ABC$ với $A%s$, $B%s$, $C%s$ và điểm $P%s$. Gọi $D$, $E$, $F$ là hình chiếu của $P$ trên $BC$, $CA$, $AB$. Tính độ dài $EF$, $FD$, $DE$.' % (td(A), td(B), td(C), td(P)), [('Bán kính', '$OA^2=OB^2=OC^2=%d$ với $O(0;0)$ nên $R=%s$.' % (n, cn(n))), ('Công thức', '$A$, $E$, $P$, $F$ thuộc đường tròn đường kính $PA$ nên $EF=PA\\sin A=\\dfrac{PA\\cdot BC}{2R}$. Tương tự $FD=\\dfrac{PB\\cdot CA}{2R}$, $DE=\\dfrac{PC\\cdot AB}{2R}$.'), ('Thay số', '$PA^2=%s$, $PB^2=%s$, $PC^2=%s$; $BC^2=%s$, $CA^2=%s$, $AB^2=%s$. Suy ra $EF^2=%s$, $FD^2=%s$, $DE^2=%s$.' % (*[ps(x) for x in (kc2(P, A), kc2(P, B), kc2(P, C), kc2(B, C), kc2(C, A), kc2(A, B), ef, kc2(Fq, D), kc2(D, E))],))], h, [('EF', ct(ef)), ('FD', ct(kc2(Fq, D))), ('DE', ct(kc2(D, E)))])

@dang('hh', 'Khoảng cách giữa các tâm của tam giác', 'tinh', n=36)
def khoangtam(r, t):
    r"""Biết ba cạnh $a$, $b$, $c$, tính $R^2=\dfrac{a^2b^2c^2}{16S^2}$ với $16S^2=2(a^2b^2+b^2c^2+c^2a^2)-(a^4+b^4+c^4)$. Sau đó:

    - $OH^2=9R^2-(a^2+b^2+c^2)$, $OG^2=\dfrac19OH^2$, $GH^2=\dfrac49OH^2$.
    - $AH^2=4R^2-a^2$ (vì $AH=2\cdot OM$, $M$ là trung điểm $BC$).
    - Đường tròn Euler có tâm là trung điểm $OH$, bán kính $\dfrac R2$.
    - $OI^2=R^2-2Rr$."""
    a, b, c = sorted((r.randint(3, 15) for _ in range(3)), reverse=True); a, b, c = r.sample((a, b, c), 3)
    if not (a + b > c and b + c > a and c + a > b) or a == b == c: return
    K = (a + b + c) * (-a + b + c) * (a - b + c) * (a + b - c); R2 = F(a * b * c) ** 2 / K; q = a * a + b * b + c * c; oh = 9 * R2 - q
    if R2.denominator > 64 or oh <= 0 or max(ct(oh)[1], ct(R2)[1]) > 900: return
    A, B, C = tg_canh(a, b, c); O, H = hi.tamngoai(A, B, C), hi.tructam(A, B, C); G_ = (A + B + C) / 3; gan(abs(O - A) ** 2, float(R2)); gan(abs(O - H) ** 2, float(oh)); M = C / 2; h = ve(cao=5); h.tron(O, abs(O - A), 'xam'); h.dagiac(A, B, C); kieu = r.choice(['OH', 'AH', 'GH']); ah = 4 * R2 - a * a; gan(abs(A - H) ** 2, float(ah)); mo = 'Cho tam giác $ABC$ có $BC=%d$, $CA=%d$, $AB=%d$. Gọi $O$, $H$, $G$ là tâm ngoại tiếp, trực tâm, trọng tâm. ' % (a, b, c); S2 = F(K, 16); p = F(a + b + c, 2); bR = ('Tính $R^2$', '$S^2=%s\\cdot %s\\cdot %s\\cdot %s=%s$, $R^2=\\dfrac{(%d\\cdot %d\\cdot %d)^2}{16S^2}=%s$.' % (ps(p), ps(p - a), ps(p - b), ps(p - c), ps(S2), a, b, c, ps(R2))); pts = dict(A=(A, None), B=(B, None), C=(C, None), O=(O, None), H=(H, None))
    if kieu == 'OH': h.doan(O, H); pts['G'] = (G_, None); h.diem(**pts); return xong(mo + 'Tính $OH$ và $OG$.', [bR, ('Tính $OH$', '$\\overrightarrow{OH}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$. Bình phương, dùng $2\\overrightarrow{OA}\\cdot\\overrightarrow{OB}=2R^2-AB^2$: $OH^2=9R^2-(a^2+b^2+c^2)=%s-%d=%s$, $OH=%s$.' % (ps(9 * R2), q, ps(oh), cn(oh))), ('Tính $OG$', '$OG=\\dfrac13OH=%s$.' % cn(oh / 9))], h, [('OH', ct(oh)), ('OG', ct(oh / 9))])
    if kieu == 'AH':
        if ah == 0: return
        h.doan(A, H); h.doan(O, M, 'dut'); h.vg(O, M, C) if abs(O - M) > .05 * a else None; pts['M'] = (M, None); h.diem(**pts); return xong(mo + 'Tính $AH$ và khoảng cách từ $O$ đến $BC$.', [bR, ('Khoảng cách từ $O$ đến $BC$', 'Gọi $M$ là trung điểm $BC$: $OM^2=R^2-\\dfrac{BC^2}4=%s-%s=%s$, $OM=%s$.' % (ps(R2), ps(F(a * a, 4)), ps(ah / 4), cn(ah / 4))), ('Tính $AH$', '$AH=2OM=%s$.' % cn(ah))], h, [('AH', ct(ah)), ('OM', ct(ah / 4))])
    ga = F(2 * b * b + 2 * c * c - a * a, 9); gan(abs(G_ - A) ** 2, float(ga)); og = R2 - F(q, 9); assert og * 9 == oh; h.doan(O, H); h.doan(A, M); pts.update(G=(G_, None), M=(M, None)); h.diem(**pts); return xong(mo + 'Tính $GA$, $GH$ và bán kính đường tròn Euler.', [bR, ('Tính $GA$', '$GA=\\dfrac23AM$ nên $GA^2=\\dfrac49\\cdot\\dfrac{2\\cdot %d+2\\cdot %d-%d}4=%s$, $GA=%s$.' % (b * b, c * c, a * a, ps(ga), cn(ga))), ('Tính $GH$', '$GH=\\dfrac23OH$, $OH^2=9R^2-(a^2+b^2+c^2)=%s$ nên $GH^2=%s$, $GH=%s$.' % (ps(oh), ps(4 * oh / 9), cn(4 * oh / 9))), ('Đường tròn Euler', 'Bán kính bằng $\\dfrac R2=%s$.' % cn(R2 / 4))], h, [('GA', ct(ga)), ('GH', ct(4 * oh / 9)), ('R_E', ct(R2 / 4))])

@dang('hh', 'Đường đối trung và tứ giác điều hoà', 'tinh+', n=40)
def doitrung(r, t):
    r"""Đường đối trung của góc $A$ đối xứng với trung tuyến $AM$ qua phân giác góc $A$. Nó cắt $BC$ tại $K$, cắt lại đường tròn ngoại tiếp tại $N$.

    - $\dfrac{KB}{KC}=\dfrac{AB^2}{AC^2}$ và nó đi qua giao điểm hai tiếp tuyến tại $B$, $C$.
    - $\triangle ABN\sim\triangle AMC$ nên $AN=\dfrac{AB\cdot AC}{AM}$, $BN=\dfrac{AB\cdot MC}{AM}$, $CN=\dfrac{AC\cdot MB}{AM}$.
    - $ABNC$ là tứ giác điều hoà: $AB\cdot NC=AC\cdot NB=\dfrac12AN\cdot BC$."""
    if r.random() < .8 and r.random() < .75: return dieuhoa(r)
    a, b, c = [r.randint(3, 15) for _ in range(3)]
    if not (a + b > c and b + c > a and c + a > b) or b == c: return
    m2 = F(2 * b * b + 2 * c * c - a * a, 4); kb, kc_ = F(a * c * c, b * b + c * c), F(a * b * b, b * b + c * c); ak = ct(F(b * c) ** 2 * 4 * m2 / (b * b + c * c) ** 2); m = ct(m2)
    if m[1] > 80 or kb.denominator > 150: return
    A, B, C = tg_canh(a, b, c); M = C / 2; O = hi.tamngoai(A, B, C); R = abs(O - A); K = complex(float(kb), 0); N = hi.giao2(A, K, O); gan(abs(A - K), fl(*ak)); u = lambda X, Y: abs(X - Y); an, bn, cn_ = chia6(b * c, m), chia6(F(c * a, 2), m), chia6(F(b * a, 2), m); gan(u(A, N), fl(*an)); gan(u(B, N), fl(*bn)); gan(u(C, N), fl(*cn_)); h = ve(cao=5.2); h.tron(O, R); h.dagiac(A, B, C); h.doan(A, N); h.doan(A, M, 'dut'); kieu = r.choice(['K', 'N']); mo = 'Cho tam giác $ABC$ có $BC=%d$, $CA=%d$, $AB=%d$, $M$ là trung điểm $BC$. ' % (a, b, c); bm = ('Tính $AM$', '$AM^2=\\dfrac{2\\cdot %d+2\\cdot %d-%d}4=%s$, $AM=%s$.' % (b * b, c * c, a * a, ps(m2), tc(*m)))
    if kieu == 'K':
        h.diem(A=(A, None), B=(B, None), C=(C, None), M=(M, None), K=(K, None)); return xong(mo + 'Đường đối trung của góc $A$ cắt $BC$ tại $K$. Tính $KB$, $KC$, $AK$.', [('Tính $KB$, $KC$', '$\\dfrac{KB}{KC}=\\dfrac{AB^2}{AC^2}=\\dfrac{%d}{%d}$ và $KB+KC=%d$ nên $KB=%s$, $KC=%s$.' % (c * c, b * b, a, ps(kb), ps(kc_))), ('Tính $AK$', 'Stewart: $AK^2=\\dfrac{KB\\cdot AC^2+KC\\cdot AB^2}{BC}-KB\\cdot KC=\\dfrac{2AB^2\\cdot AC^2}{AB^2+AC^2}-KB\\cdot KC=%s-%s=%s$, $AK=%s$.' % (ps(F(2 * b * b * c * c, b * b + c * c)), ps(kb * kc_), ps(ak[0] ** 2 * ak[1]), tc(*ak)))], h, [('KB', kb), ('KC', kc_), ('AK', ak)])
    if kieu == 'N':
        h.dagiac(A, B, N, C); h.diem(A=(A, None), B=(B, None), C=(C, None), M=(M, None), N=(N, None)); return xong(mo + 'Đường đối trung của góc $A$ cắt lại đường tròn ngoại tiếp tại $N$. Tính $AN$, $BN$, $CN$.', [bm, ('Hai tam giác đồng dạng', '$\\angle BAN=\\angle MAC$ (đối trung) và $\\angle ANB=\\angle ACB=\\angle ACM$ nên $\\triangle ABN\\sim\\triangle AMC$. Suy ra $\\dfrac{AB}{AM}=\\dfrac{BN}{MC}=\\dfrac{AN}{AC}$.'), ('Kết quả', '$AN=\\dfrac{AB\\cdot AC}{AM}=%s$, $BN=\\dfrac{AB\\cdot MC}{AM}=%s$. Tương tự $CN=\\dfrac{AC\\cdot MB}{AM}=%s$.' % (tc(*an), tc(*bn), tc(*cn_)))], h, [('AN', an), ('BN', bn), ('CN', cn_)], thu='Ptolemy cho $ABNC$: $AN\\cdot BC=AB\\cdot NC+AC\\cdot BN$, cả hai vế bằng $%s$.' % tc(an[0] * a, an[1]))
def dieuhoa(r):
    # tứ giác điều hoà: cho AB, BN, NC -> tính AC, rồi AN
    x, y, z = r.randint(2, 12), r.randint(2, 12), r.randint(2, 12); w = F(x * z, y)   # AB=x, BN=y, NC=z, CA=w : AB*NC = CA*BN
    if w.denominator > 2 or x == y or y == z or max(x, y, z, w) >= F(x + y + z) + w - max(x, y, z, w) or w > 24: return
    co = (x * x + y * y - z * z - w * w) / (2 * (x * y + z * w)); an2 = x * x + y * y - 2 * x * y * co; an = ct(an2)
    if an2.denominator > 40 or an[1] > 400: return
    X, Y, Z_ = tg_canh(math.sqrt(an2), y, x)[0], 0j, complex(math.sqrt(an2), 0)   # B, A, N
    A, N, B = Y, Z_, X; C = tg_canh(math.sqrt(an2), z, float(w))[0].conjugate(); O = hi.tamngoai(A, N, B); gan(abs(C - O), abs(A - O)); bc = chia6(2 * x * z, an); gan(abs(B - C), fl(*bc)); q = cmath.exp(1j * (math.pi / 2 - cmath.phase(A - O))); A, B, N, C = [(P - O) * q for P in (A, B, N, C)]; h = ve(cao=5); h.tron(0j, abs(A)); h.dagiac(A, B, N, C); h.doan(A, N); h.doan(B, C); h.diem(A=(A, None), B=(B, None), N=(N, None), C=(C, None))
    return xong('Tứ giác $ABNC$ nội tiếp là tứ giác điều hoà ($AB\\cdot NC=AC\\cdot NB$), có $AB=%d$, $BN=%d$, $NC=%d$. Tính $AC$, $AN$, $BC$.' % (x, y, z), [('Tính $AC$', '$AC=\\dfrac{AB\\cdot NC}{NB}=\\dfrac{%d\\cdot %d}{%d}=%s$.' % (x, z, y, ps(w))), ('Tính $AN$', 'Đặt $\\angle ABN=\\beta$ thì $\\angle ACN=180^\\circ-\\beta$. $%d-%d\\cos\\beta=%s+%s\\cos\\beta$ nên $\\cos\\beta=%s$, $AN^2=%s$, $AN=%s$.' % (x * x + y * y, 2 * x * y, ps(z * z + w * w), ps(2 * z * w), ps(co), ps(an2), tc(*an))), ('Tính $BC$', 'Ptolemy: $AN\\cdot BC=AB\\cdot NC+AC\\cdot NB=%d$ nên $BC=%s$.' % (2 * x * z, tc(*bc)))], h, [('AC', w), ('AN', an), ('BC', bc)])
def chia6(x, m): return (F(x) / (m[0] * m[1]), m[1])

@dang('hh', 'Kiểm tra bốn điểm đồng viên bằng số', 'dt', n=40)
def dongvien_(r, t):
    r"""- $AB$ cắt $CD$ tại $P$: $A$, $B$, $C$, $D$ đồng viên khi và chỉ khi $\overline{PA}\cdot\overline{PB}=\overline{PC}\cdot\overline{PD}$.
    - $PT$ tiếp xúc đường tròn $(TAB)$ khi và chỉ khi $PT^2=\overline{PA}\cdot\overline{PB}$ ($P$ thuộc đường thẳng $AB$, $T$ không thuộc $AB$).
    - Bằng toạ độ: tìm tâm của $(ABC)$ rồi so sánh khoảng cách đến $D$.
    - Ptolemy: $AC\cdot BD\le AB\cdot CD+BC\cdot DA$, dấu bằng khi và chỉ khi $ABCD$ là tứ giác nội tiếp."""
    kieu = r.choice(['do', 'do', 'toado', 'toado', 'tim', 'tim', 'tiep'])
    if kieu in ('do', 'tiep'):
        trong = r.random() < .5 and kieu == 'do'; a, b = r.randint(2, 12), r.randint(2, 15)
        if a >= b: return
        g = math.radians(r.randint(50, 85))
        if kieu == 'tiep':
            q = F(a * b); e = ct(q); P = 0j; A, B = complex(a, 0), complex(b, 0); T = fl(*e) * cmath.exp(1j * g * .7); O = hi.tamngoai(A, B, T); gan(hi.tich(T, T - O) / 50, 0); h = ve(); h.tron(O, abs(O - A)); h.doan(P, B); h.doan(P, T); h.doan(T, A); h.doan(T, B); h.diem(P=(P, None), A=(A, None), B=(B, None), T=(T, None))
            return xong('Trên tia $Px$ lấy $A$, $B$ sao cho $PA=%d$, $PB=%d$. Trên tia $Py$ (không cùng nằm trên một đường thẳng với $Px$) lấy $T$. Tính $PT$ để đường thẳng $PT$ tiếp xúc với đường tròn $(TAB)$. Khi đó tính tỉ số $\\dfrac{TA}{TB}$.' % (a, b), [('Điều kiện tiếp xúc', '$PT$ là tiếp tuyến khi $PT^2=PA\\cdot PB=%d$, $PT=%s$.' % (q, tc(*e))), ('Tỉ số', '$\\triangle PTA\\sim\\triangle PBT$ nên $\\dfrac{TA}{TB}=\\dfrac{PA}{PT}=%s$.' % tc(*chia6(a, e)))], h, [('PT', e), ('\\dfrac{TA}{TB}', chia6(a, e))], may={'hoi': 'PT; TA/TB', 'dap': [mc(*e), mc(*chia6(a, e))]})
        U = [d for d in uoc(a * b) if d not in (a, b) and d <= 30 and a * b // d <= 30]
        if not U: return
        c = r.choice(U); d = a * b // c; dung = r.random() < .6
        if not dung: d += r.choice([1, -1, 2])
        if d <= 0 or c == d or not trong and c > d: c, d = min(c, d), max(c, d)
        if c == d or d <= 0 or c <= 0: return
        A, B, C, D = [complex(x, 0) for x in ((a, -b) if trong else (a, b))] + [x * cmath.exp(1j * g) for x in ((c, -d) if trong else (c, d))]; O = hi.tamngoai(A, B, C); assert (abs(abs(D - O) - abs(A - O)) < 1e-7) == (a * b == c * d); h = ve(); h.tron(O, abs(O - A)); h.doan(*((A, B) if trong else (0j, B))); h.doan(*((C, D) if trong else (0j, D))); h.diem(P=(0j, None), A=(A, None), B=(B, None), C=(C, None), D=(D, None)); vt_ = '$P$ nằm giữa $A$ và $B$, giữa $C$ và $D$' if trong else '$P$ nằm ngoài các đoạn $AB$, $CD$'
        return xong('Hai đường thẳng $AB$, $CD$ cắt nhau tại $P$; %s. Biết $PA=%d$, $PB=%d$, $PC=%d$, $PD=%d$. Bốn điểm $A$, $B$, $C$, $D$ có đồng viên không? Nếu không, phải thay $PD$ bằng bao nhiêu (giữ nguyên ba độ dài kia) để đồng viên?' % (vt_, a, b, c, d), [('So sánh hai tích', '$PA\\cdot PB=%d$, $PC\\cdot PD=%d$.' % (a * b, c * d)), ('Kết luận', 'Hai tích bằng nhau và %s nên bốn điểm đồng viên.' % ('$P$ nằm trong cả hai đoạn' if trong else '$P$ nằm ngoài cả hai đoạn') if a * b == c * d else 'Hai tích khác nhau nên bốn điểm không đồng viên. Cần $PD=\\dfrac{%d}{%d}=%s$.' % (a * b, c, ps(F(a * b, c))))], h, dap='Đồng viên.' if a * b == c * d else 'Không đồng viên; cần $PD=%s$.' % ps(F(a * b, c)), may={'hoi': 'Độ dài PD để đồng viên', 'dap': [str(F(a * b, c))]})
    n = r.choice([25, 50, 65, 85, 10, 13]); V = DTR[n]; I = (r.randint(-3, 4), r.randint(-3, 4)); 
    if len(V) < 5: return
    Q = r.sample(V, 4); Q.sort(key=lambda v: math.atan2(v[1], v[0])); A, B, C, D = [(I[0] + v[0], I[1] + v[1]) for v in Q]
    if min(kc2(X, Y) for X, Y in ((A, B), (B, C), (C, D), (D, A))) < n / 6: return
    if kieu == 'toado':
        dung = r.random() < .6; D0 = D
        if not dung: D = (D[0] + r.choice([-1, 1]), D[1] + r.choice([-1, 0, 1]))
        ok = kc2(D, I) == n; f = lambda P, Q: gon(2 * (Q[0] - P[0]), 2 * (Q[1] - P[1]), kc2(P, (0, 0)) - kc2(Q, (0, 0))); g1, g2 = f(A, B), f(B, C); assert giaod(g1, g2) == I; Z = [z_(P) for P in (A, B, C, D)]; h = ve(); h.tron(z_(I), math.sqrt(n)); h.dagiac(*Z); h.diem(A=(Z[0], None), B=(Z[1], None), C=(Z[2], None), D=(Z[3], None), I=(z_(I), None))
        return xong('Cho $A%s$, $B%s$, $C%s$, $D%s$. Bốn điểm này có đồng viên không?' % tuple(map(td, (A, B, C, D))), [('Tâm của $(ABC)$', 'Từ $IA^2=IB^2$, $IB^2=IC^2$ được hệ\n$$\\begin{cases}%s\\\\ %s\\end{cases}$$\nGiải ra $I%s$, $IA^2=%d$.' % (tdt(g1), tdt(g2), td(I), n)), ('Kiểm tra $D$', '$ID^2=%s%s$ nên $D$ %s.' % (ps(kc2(D, I)), '=IA^2' if ok else '\\ne %d' % n, 'thuộc $(ABC)$' if ok else 'không thuộc $(ABC)$'))], h, dap='%s' % ('Đồng viên, cùng thuộc đường tròn tâm $%s$, bán kính $%s$.' % (td(I), cn(n)) if ok else 'Không đồng viên.'), may={'hoi': 'Tâm của (ABC); đồng viên? (có/không)', 'dap': [mtd(I), 'có' if ok else 'không']})
    P = giaod(qua2(A, C), qua2(B, D))   # tìm D trên đường thẳng BP
    if P is None or P[0].denominator > 3 or P[1].denominator > 3: return
    pw = vh(tru2(A, P), tru2(C, P)); pb = tru2(B, P); k = pw / vh(pb, pb); assert (P[0] + k * pb[0], P[1] + k * pb[1]) == D; Z = [z_(X) for X in (A, B, C, D, P)]; h = ve(); h.tron(z_(I), math.sqrt(n)); h.doan(Z[0], Z[2]); h.doan(Z[1], Z[3]); h.dagiac(*Z[:4], kieu='xam'); h.diem(A=(Z[0], None), B=(Z[1], None), C=(Z[2], None), D=(Z[3], None), P=(Z[4], None))
    return xong('Cho $A%s$, $C%s$, $B%s$ và điểm $P%s$ thuộc đoạn $AC$. Tìm điểm $D$ trên đường thẳng $BP$, khác $B$, sao cho $A$, $B$, $C$, $D$ đồng viên.' % tuple(map(td, (A, C, B, P))), [('Phương tích của $P$', '$\\overline{PA}\\cdot\\overline{PC}=\\overrightarrow{PA}\\cdot\\overrightarrow{PC}=%s$.' % ps(pw)), ('Tìm $D$', '$\\overrightarrow{PB}=%s$, $PB^2=%s$. Đặt $\\overrightarrow{PD}=k\\overrightarrow{PB}$ thì $\\overline{PB}\\cdot\\overline{PD}=kPB^2=%s$, $k=%s$. Vậy $D%s$.' % (td(pb), ps(vh(pb, pb)), ps(pw), ps(k), td(D)))], h, dap='$D%s$.' % td(D), may={'hoi': 'D', 'dap': [mtd(D)]}, thu='Cả bốn điểm cách đều $I%s$: bình phương khoảng cách bằng $%d$.' % (td(I), n))
