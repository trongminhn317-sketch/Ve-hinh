# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Hình học, phần 2: phương pháp toạ độ."""
from hinhhoc import *

def diem3(r, lo=-6, hi=8, dt=12):
    """ba điểm nguyên không quá dẹt"""
    while True:
        P = [(r.randint(lo, hi), r.randint(lo, hi)) for _ in range(3)]; S = abs(s2(*P))
        if S < dt: continue
        d = sorted(kc2(P[i], P[j]) for i in range(3) for j in range(i))
        if S * S > .22 * d[2] * d[1]: return P
def ve_tg(A, B, C, *them, truc_=True, **k):
    h = ve(**k); Z = [z_(A), z_(B), z_(C)] + list(them)
    if truc_: truc(h, Z)
    h.dagiac(*Z[:3]); return h, Z
def trongt(A, B, C): return tuple(F(A[i] + B[i] + C[i], 3) for i in (0, 1))
def tructamq(A, B, C): O = tamO(A, B, C); return tuple(A[i] + B[i] + C[i] - 2 * O[i] for i in (0, 1))
def vt(A, B): return '\\overrightarrow{%s}' % (A + B)

@dang('hh', 'Trọng tâm, trực tâm, tâm ngoại tiếp bằng toạ độ', 'dt', n=40)
def tamgoh(r, t):
    r"""- $G=\left(\dfrac{x_A+x_B+x_C}3;\dfrac{y_A+y_B+y_C}3\right)$.
    - Trực tâm $H(x;y)$: giải hệ $\overrightarrow{AH}\cdot\overrightarrow{BC}=0$, $\overrightarrow{BH}\cdot\overrightarrow{CA}=0$.
    - Tâm ngoại tiếp $O(x;y)$: giải hệ $OA^2=OB^2$, $OA^2=OC^2$ (hai phương trình bậc nhất).
    - Kiểm tra bằng đường thẳng Euler: $\overrightarrow{OH}=3\overrightarrow{OG}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$."""
    A, B, C = diem3(r, -4 if t < .5 else -6, 6 if t < .5 else 9); O = tamO(A, B, C); H = tructamq(A, B, C); G_ = trongt(A, B, C)
    if O[0].denominator > (4 if t < .5 else 9) or H in (A, B, C): return
    kieu = r.choice(['H', 'O', 'OH']); X, Y, Z = z_(A), z_(B), z_(C); gan(abs(hi.tructam(X, Y, Z) - z_(H)), 0); gan(abs(hi.tamngoai(X, Y, Z) - z_(O)), 0); mo = 'Cho tam giác $ABC$ với $A%s$, $B%s$, $C%s$. ' % (td(A), td(B), td(C)); h = ve(); them = [z_(H)] if kieu != 'O' else []; them += [z_(O)] if kieu != 'H' else []; truc(h, [X, Y, Z] + them); h.dagiac(X, Y, Z)
    u, v = tru2(C, B), tru2(A, C); e1, e2 = gon(u[0], u[1], -vh(u, A)), gon(v[0], v[1], -vh(v, B)); assert giaod(e1, e2) == H
    BH = ('Tìm trực tâm $H(x;y)$', '$\\overrightarrow{BC}=%s$, $\\overrightarrow{CA}=%s$. Từ $\\overrightarrow{AH}\\cdot\\overrightarrow{BC}=0$ và $\\overrightarrow{BH}\\cdot\\overrightarrow{CA}=0$ được hệ\n%s\nGiải ra $H%s$.' % (td(u), td(v), '$$\\begin{cases}%s\\\\ %s\\end{cases}$$' % (tdt(e1), tdt(e2)), td(H)))
    f = lambda P, Q: gon(2 * (Q[0] - P[0]), 2 * (Q[1] - P[1]), kc2(P, (0, 0)) - kc2(Q, (0, 0))); g1, g2 = f(A, B), f(A, C); assert giaod(g1, g2) == O
    BO = ('Tìm tâm ngoại tiếp $O(x;y)$', '$OA^2=OB^2$ và $OA^2=OC^2$ cho hệ\n%s\nGiải ra $O%s$, $OA^2=%s$.' % ('$$\\begin{cases}%s\\\\ %s\\end{cases}$$' % (tdt(g1), tdt(g2)), td(O), ps(kc2(O, A))))
    BG = ('Trọng tâm', '$G%s$.' % td(G_)); eu = 'Theo đường thẳng Euler phải có $\\overrightarrow{OH}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$, tức $H=A+B+C-2O$: '
    if kieu == 'H': h.doan(X, hi.chan(X, Y, Z), 'dut'); h.doan(Y, hi.chan(Y, Z, X), 'dut'); h.diem(A=(X, None), B=(Y, None), C=(Z, None), H=(z_(H), None)); return xong(mo + 'Tìm toạ độ trọng tâm $G$ và trực tâm $H$.', [BG, BH], h, dap='$G%s$, $H%s$.' % (td(G_), td(H)), may={'hoi': 'G; H', 'dap': [mtd(G_), mtd(H)]}, thu='$\\overrightarrow{CH}\\cdot\\overrightarrow{AB}=%s=0$.' % ('%s\\cdot %s+%s\\cdot %s' % (ps_(H[0] - C[0]), ng(B[0] - A[0]), ps_(H[1] - C[1]), ng(B[1] - A[1]))))
    if kieu == 'O': h.tron(z_(O), abs(z_(O) - X), 'xam'); h.diem(A=(X, None), B=(Y, None), C=(Z, None), O=(z_(O), None)); return xong(mo + 'Tìm tâm và bán kính đường tròn ngoại tiếp tam giác.', [BO, ('Bán kính', '$R=%s$.' % cn(kc2(O, A)))], h, dap='$O%s$, $R=%s$.' % (td(O), cn(kc2(O, A))), may={'hoi': 'O; R', 'dap': [mtd(O), mcn(kc2(O, A))]}, thu='$OB^2=%s$, $OC^2=%s$.' % (ps(kc2(O, B)), ps(kc2(O, C))))
    h.doan(z_(O), z_(H), 'dut'); h.diem(A=(X, None), B=(Y, None), C=(Z, None), H=(z_(H), None), O=(z_(O), None), G=(z_(G_), None)); return xong(mo + 'Tìm toạ độ trọng tâm $G$, trực tâm $H$, tâm ngoại tiếp $O$ rồi kiểm tra ba điểm đó thẳng hàng.', [BG, BH, BO, ('Kiểm tra', '$\\overrightarrow{OG}=%s$, $\\overrightarrow{OH}=%s=3\\overrightarrow{OG}$ nên $O$, $G$, $H$ thẳng hàng.' % (td(tru2(G_, O)), td(tru2(H, O))) if O != G_ else 'Ba điểm trùng nhau.')], h, dap='$G%s$, $H%s$, $O%s$.' % (td(G_), td(H), td(O)), may={'hoi': 'G; H; O', 'dap': [mtd(G_), mtd(H), mtd(O)]})

@dang('hh', 'Hình chiếu, điểm đối xứng, khoảng cách', 'dt', n=40)
def hinhchieu(r, t):
    r"""Đường thẳng $d:ax+by+c=0$, điểm $M(x_0;y_0)$:

    - Khoảng cách: $\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.
    - Hình chiếu $H=M-k(a;b)$ với $k=\dfrac{ax_0+by_0+c}{a^2+b^2}$; điểm đối xứng $M'=M-2k(a;b)$.
    - Trong tam giác: chân đường cao là hình chiếu của đỉnh; điểm đối xứng của trực tâm qua cạnh nằm trên đường tròn ngoại tiếp.
    - Tổng $MA+MB$ nhỏ nhất với $M\in d$ và $A$, $B$ cùng phía: lấy $A'$ đối xứng với $A$, $M=A'B\cap d$."""
    kieu = r.choice(['chan', 'dx', 'min', 'min', 'max'])
    if kieu in ('chan',):
        A, B, C = diem3(r); d = qua2(B, C); H = chanv(A, d)
        if H[0].denominator > 13 or H in (B, C): return
        X, Y, Z = map(z_, (A, B, C)); Hz = z_(H); h = ve(); truc(h, [X, Y, Z, Hz]); h.dagiac(X, Y, Z); h.doan(X, Hz); h.vg(X, Hz, Y if abs(Y - Hz) > abs(Z - Hz) else Z)
        if hi.tich(Y - Hz, Z - Hz) > 0: h.doan(Hz, min((Y, Z), key=lambda z: abs(z - Hz)), 'xam', .4)
        h.diem(A=(X, None), B=(Y, None), C=(Z, None), H=(Hz, None)); u = tru2(C, B); w = d[0] * A[0] + d[1] * A[1] + d[2]; n2 = d[0] ** 2 + d[1] ** 2; k = F(w, n2); S = F(abs(s2(A, B, C)), 2)
        return xong('Cho tam giác $ABC$ với $A%s$, $B%s$, $C%s$. Tìm chân đường cao $H$ kẻ từ $A$, độ dài $AH$ và diện tích tam giác.' % (td(A), td(B), td(C)), [('Phương trình $BC$', '$\\overrightarrow{BC}=%s$ nên $BC:\\ %s$.' % (td(u), tdt(d))), ('Chân đường cao', '$k=\\dfrac{%s}{%s}$, $H=A-k%s=%s$.' % (so(w), so(n2), td(d[:2]), td(H))), ('Độ dài và diện tích', '$AH=\\dfrac{%s}{\\sqrt{%s}}=%s$, $BC=%s$, $S=\\dfrac12AH\\cdot BC=%s$.' % (so(abs(w)), so(n2), cn(F(w * w, n2)), cn(kc2(B, C)), ps(S)))], h, dap='$H%s$, $AH=%s$, $S=%s$.' % (td(H), cn(F(w * w, n2)), ps(S)), may={'hoi': 'H; AH; S', 'dap': [mtd(H), mcn(F(w * w, n2)), str(S)]}, thu='$\\overrightarrow{AH}\\cdot\\overrightarrow{BC}=0$ và diện tích tính bằng toạ độ cũng bằng $%s$.' % ps(S))
    a, b = r.choice([(1, 1), (1, -1), (1, 2), (2, 1), (1, -2), (2, -1), (3, 1), (1, 3), (3, -1), (1, -3), (3, 4), (3, -4), (4, 3)]); n2 = a * a + b * b; P0 = (r.randint(-4, 4), r.randint(-4, 4)); c = -(a * P0[0] + b * P0[1]); d = gon(a, b, c)
    A = (r.randint(-6, 7), r.randint(-6, 7)); wa = d[0] * A[0] + d[1] * A[1] + d[2]
    if wa == 0: return
    k = F(wa, n2); A1 = (A[0] - 2 * k * d[0], A[1] - 2 * k * d[1]); H = (A[0] - k * d[0], A[1] - k * d[1])
    if kieu == 'dx':
        if A1[0].denominator > 5: return
        X, Hz, Y = z_(A), z_(H), z_(A1); q = (z_((-d[1], d[0]))) / math.sqrt(n2) * abs(X - Y) * .55; h = ve(); truc(h, [X, Y, Hz + q, Hz - q]); h.doan(Hz - q, Hz + q, 'dam'); h.doan(X, Y, 'dut'); h.vg(X, Hz, Hz + q); h.vach(X, Hz); h.vach(Hz, Y); h.diem(A=(X, None), H=(Hz, None), **{"A'": (Y, None)})
        return xong('Cho đường thẳng $d:\\ %s$ và điểm $A%s$. Tìm hình chiếu $H$ của $A$ trên $d$ và điểm $A\'$ đối xứng với $A$ qua $d$.' % (tdt(d), td(A)), [('Tính $k$', 'Thay toạ độ $A$ vào vế trái: $%s$. $k=\\dfrac{%s}{%s}%s$.' % (so(wa), so(wa), so(n2), '=' + ps(k) if ps(k) != '\\dfrac{%s}{%s}' % (so(wa), so(n2)) else '')), ('Tìm $H$ và $A\'$', '$H=A-k%s=%s$, $A\'=2H-A=%s$.' % (td(d[:2]), td(H), td(A1)))], h, dap='$H%s$, $A\'%s$.' % (td(H), td(A1)), may={'hoi': "H; A'", 'dap': [mtd(H), mtd(A1)]}, thu='$H$ thuộc $d$: $%s=0$. $\\overrightarrow{AH}=%s$ cùng phương với $%s$.' % (da_so(d, H), td(tru2(H, A)), td(d[:2])))
    B = (r.randint(-6, 7), r.randint(-6, 7)); wb = d[0] * B[0] + d[1] * B[1] + d[2]
    if kieu == 'min':
        if wa * wb <= 0 or A == B: return
        e = qua2(A1, B); M = giaod(d, e)
        if M is None or M[0].denominator > 9 or M[1].denominator > 9: return
        q2 = kc2(A1, B); X, Y, Mz, Y1 = z_(A), z_(B), z_(M), z_(A1); gan(abs(X - Mz) + abs(Y - Mz), abs(Y1 - Y)); D = dt_hop(d, [X, Y, Mz, Y1]); h = ve(); truc(h, [X, Y, Mz, Y1]); h.doan(*D, 'dam'); h.doan(X, Mz); h.doan(Mz, Y); h.doan(X, Y1, 'dut'); h.doan(Y1, Mz, 'dut'); h.diem(A=(X, None), B=(Y, None), M=(Mz, None), **{"A'": (Y1, None)})
        return xong('Cho đường thẳng $d:\\ %s$ và hai điểm $A%s$, $B%s$. Tìm điểm $M$ trên $d$ để $MA+MB$ nhỏ nhất. Tính giá trị nhỏ nhất đó.' % (tdt(d), td(A), td(B)), [('Xét vị trí', 'Thay toạ độ $A$, $B$ vào vế trái được $%s$ và $%s$, cùng dấu. Vậy $A$, $B$ cùng phía đối với $d$.' % (so(int(wa)), so(int(wb)))), ('Lấy đối xứng', 'Gọi $A\'$ đối xứng với $A$ qua $d$: $A\'=A-2\\cdot\\dfrac{%s}{%s}%s=%s$.' % (so(int(wa)), so(n2), td(d[:2]), td(A1))), ('Đánh giá', '$MA+MB=MA\'+MB\\ge A\'B=%s$. Dấu bằng khi $M=A\'B\\cap d$.' % cn(q2)), ('Tìm $M$', '$A\'B:\\ %s$. Giao với $d$: $M%s$.' % (tdt(e), td(M)))], h, dap='$M%s$, giá trị nhỏ nhất bằng $%s$.' % (td(M), cn(q2)), may={'hoi': 'M; giá trị nhỏ nhất', 'dap': [mtd(M), mcn(q2)]}, thu='$MA=%s$, $MB=%s$, tổng bằng $%s$.' % (cn(kc2(M, A)), cn(kc2(M, B)), cn(q2)))
    # |MA-MB| lớn nhất
    if wa == wb or wb == 0 or A == B: return
    cung = wa * wb > 0; P = A if cung else A1; e = qua2(P, B) if P != B else None
    if e is None: return
    M = giaod(d, e)
    if M is None or M[0].denominator > 9 or M[1].denominator > 9 or abs(z_(M) - z_(B)) > 30: return
    q2 = kc2(P, B); X, Y, Mz = z_(A), z_(B), z_(M); gan(abs(abs(X - Mz) - abs(Y - Mz)), math.sqrt(q2)); L = [X, Y, Mz] + ([] if cung else [z_(A1)]); D = dt_hop(d, L); h = ve(); truc(h, L); h.doan(*D, 'dam'); h.doan(max((X if cung else z_(A1), Y), key=lambda z: abs(z - Mz)), Mz); lbl = dict(A=(X, None), B=(Y, None), M=(Mz, None))
    if not cung: h.doan(X, z_(A1), 'dut'); h.doan(X, Mz, 'dut'); lbl["A'"] = (z_(A1), None)
    h.diem(**lbl); G = [('Xét vị trí', 'Thay toạ độ $A$, $B$ vào vế trái được $%s$ và $%s$, %s dấu nên $A$, $B$ nằm %s phía đối với $d$.' % (so(int(wa)), so(int(wb)), 'cùng' if cung else 'trái', 'cùng' if cung else 'khác'))]
    if not cung: G.append(('Lấy đối xứng', 'Gọi $A\'$ đối xứng với $A$ qua $d$: $A\'=A-2\\cdot\\dfrac{%s}{%s}%s=%s$.' % (so(int(wa)), so(n2), td(d[:2]), td(A1))))
    G += [('Đánh giá', '$|MA-MB|%s\\le %s=%s$. Dấu bằng khi $M=%s\\cap d$.' % ('' if cung else '=|MA\'-MB|', 'AB' if cung else "A'B", cn(q2), 'AB' if cung else "A'B")), ('Tìm $M$', '$%s:\\ %s$. Giao với $d$: $M%s$.' % ('AB' if cung else "A'B", tdt(e), td(M)))]
    return xong('Cho đường thẳng $d:\\ %s$ và hai điểm $A%s$, $B%s$. Tìm điểm $M$ trên $d$ để $|MA-MB|$ lớn nhất. Tính giá trị lớn nhất đó.' % (tdt(d), td(A), td(B)), G, h, dap='$M%s$, giá trị lớn nhất bằng $%s$.' % (td(M), cn(q2)), may={'hoi': 'M; giá trị lớn nhất', 'dap': [mtd(M), mcn(q2)]})
def da_so(d, P):
    """viết a*x0+b*y0+c với số cụ thể"""
    o = ''
    for c, x in ((d[0], P[0]), (d[1], P[1])):
        if c: s = ('' if c == 1 else '-' if c == -1 else so(c) + '\\cdot ') + ps_(x) if c not in (1,) or o else ps(x); o += s if (not o or s.startswith('-')) else '+' + s
    return o + (cong(d[2]) if d[2] else '')

def tkq(P):   # vế trái x^2+y^2+ax+by+c dưới dạng (a,b,c)
    pass
def ttq(I, R2):
    """x^2+y^2+Dx+Ey+F = 0"""
    a, b, c = -2 * F(I[0]), -2 * F(I[1]), kc2(I, (0, 0)) - R2; return 'x^2+y^2' + ''.join('' if x == 0 else ('+' if x > 0 else '') + mono(x, v) for x, v in ((a, 'x'), (b, 'y'), (c, ''))) + '=0', (a, b, c)

@dang('hh', 'Phương trình đường tròn', 'dt', n=40)
def ptdt(r, t):
    r"""- $(x-a)^2+(y-b)^2=R^2$ có tâm $(a;b)$, bán kính $R$. Dạng $x^2+y^2+Dx+Ey+F=0$ có tâm $\left(-\dfrac D2;-\dfrac E2\right)$, $R^2=\dfrac{D^2+E^2}4-F$.
    - Qua ba điểm: thay toạ độ vào dạng khai triển, giải hệ ba ẩn $D$, $E$, $F$.
    - Tiếp xúc đường thẳng: khoảng cách từ tâm đến đường thẳng bằng $R$.
    - Đường kính $AB$: $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$."""
    kieu = r.choice(['ba', 'ba', 'tx', 'haid', 'kt'])
    if kieu == 'ba':
        A, B, C = diem3(r, -5, 8); O = tamO(A, B, C); R2 = kc2(O, A)
        if O[0].denominator > 2 or O[1].denominator > 2 or 0 in (kc2(A, (0, 0)),): return
        s, (D, E, F_) = ttq(O, R2); h, Z = ve_tg(A, B, C, z_(O)); h.tron(z_(O), math.sqrt(R2)); h.diem(A=(Z[0], None), B=(Z[1], None), C=(Z[2], None), I=(z_(O), None)); hg = lambda P: '%s+F=%s' % (da((P[0], 'D'), (P[1], 'E')) if any(P) else '0', so(-P[0] ** 2 - P[1] ** 2))
        return xong('Viết phương trình đường tròn đi qua ba điểm $A%s$, $B%s$, $C%s$. Tìm tâm và bán kính.' % (td(A), td(B), td(C)), [('Lập hệ', 'Gọi phương trình là $x^2+y^2+Dx+Ey+F=0$. Thay toạ độ ba điểm:\n$$\\begin{cases}%s\\\\ %s\\\\ %s\\end{cases}$$' % (hg(A), hg(B), hg(C))), ('Giải hệ', '$D=%s$, $E=%s$, $F=%s$.' % (ps(D), ps(E), ps(F_))), ('Tâm và bán kính', 'Tâm $I%s$, $R^2=\\dfrac{D^2+E^2}4-F=%s$, $R=%s$.' % (td(O), ps(R2), cn(R2)))], h, dap='$%s$, tâm $%s$, bán kính $%s$.' % (s, td(O), cn(R2)), may={'hoi': 'Tâm; bán kính', 'dap': [mtd(O), mcn(R2)]}, thu='$IA^2=%s$, $IB^2=%s$, $IC^2=%s$.' % tuple(ps(kc2(O, P)) for P in (A, B, C)))
    if kieu == 'tx':
        a, b, c = r.choice([(3, 4), (3, -4), (4, 3), (4, -3), (1, 1), (1, -1), (5, 12), (2, 1), (1, 2)]) + (r.randint(-12, 12),); I = (r.randint(-5, 6), r.randint(-5, 6)); d = gon(a, b, c); w = d[0] * I[0] + d[1] * I[1] + d[2]; R2 = F(w * w, a * a + b * b); H = chanv(I, d)
        if w == 0 or R2 > 60 or R2 < 1: return
        Iz, R = z_(I), math.sqrt(R2); L = [Iz + R * u for u in (1, -1, 1j, -1j)]; h = ve(); truc(h, L); h.tron(Iz, R); q = z_((-d[1], d[0])) / math.hypot(a, b) * R * 1.3; h.doan(z_(H) - q, z_(H) + q, 'dam'); h.doan(Iz, z_(H), 'dut'); h.vg(Iz, z_(H), z_(H) + q); h.diem(I=(Iz, None), H=(z_(H), None))
        return xong('Viết phương trình đường tròn tâm $I%s$ tiếp xúc với đường thẳng $d:\\ %s$. Tìm tiếp điểm.' % (td(I), tdt(d)), [('Bán kính', '$R=\\dfrac{|%s|}{\\sqrt{%d}}=%s$.' % (da_so(d, I), a * a + b * b, cn(R2))), ('Phương trình', '$%s$.' % tdtr(I, R2)), ('Tiếp điểm', 'Là hình chiếu của $I$ trên $d$: $H=I-\\dfrac{%s}{%s}%s=%s$.' % (so(int(w)), a * a + b * b, td(d[:2]), td(H)))], h, dap='$%s$, tiếp điểm $%s$.' % (tdtr(I, R2), td(H)), may={'hoi': 'R; tiếp điểm', 'dap': [mcn(R2), mtd(H)]}, thu='$IH^2=%s=R^2$.' % ps(kc2(I, H)))
    if kieu == 'haid':   # qua hai điểm, tâm thuộc đường thẳng
        I = (r.randint(-4, 5), r.randint(-4, 5)); k = r.choice([(1, 2), (2, 3), (1, 4), (1, 7), (3, 4), (1, 3), (2, 1), (5, 5), (0, 5)]); V = sorted({(x * sx, y * sy) for x, y in (k, k[::-1], (0, 5), (5, 0), (1, 7), (7, 1)) for sx in (1, -1) for sy in (1, -1) if x * x + y * y == k[0] ** 2 + k[1] ** 2}); u, v = r.sample(V, 2); A, B = (I[0] + u[0], I[1] + u[1]), (I[0] + v[0], I[1] + v[1]); a, b = r.choice([(1, 1), (1, -1), (2, 1), (1, 2), (3, -1), (1, -3), (2, -3), (1, 0), (0, 1)]); d = gon(a, b, -(a * I[0] + b * I[1])); tr = gon(2 * (B[0] - A[0]), 2 * (B[1] - A[1]), kc2(A, (0, 0)) - kc2(B, (0, 0)))
        if giaod(d, tr) is None: return
        assert giaod(d, tr) == I; R2 = kc2(I, A); R = math.sqrt(R2); Iz = z_(I); h = ve(); L = [Iz + R * x for x in (1, -1, 1j, -1j)]; truc(h, L); h.tron(Iz, R); h.doan(*dt_hop(d, L, .1), 'dam'); h.doan(z_(A), z_(B)); h.diem(I=(Iz, None), A=(z_(A), None), B=(z_(B), None))
        return xong('Viết phương trình đường tròn đi qua $A%s$, $B%s$ và có tâm thuộc đường thẳng $d:\\ %s$.' % (td(A), td(B), tdt(d)), [('Tìm tâm', 'Tâm $I(x;y)$ thuộc trung trực của $AB$: $IA^2=IB^2$ rút gọn thành $%s$. Giải hệ với $d$ được $I%s$.' % (tdt(tr), td(I))), ('Bán kính', '$R^2=IA^2=%s$.' % ps(R2))], h, dap='$%s$.' % tdtr(I, R2), may={'hoi': 'Tâm; R^2', 'dap': [mtd(I), str(R2)]}, thu='$IB^2=%s$.' % ps(kc2(I, B)))
    A, B = (r.randint(-6, 7), r.randint(-6, 7)), (r.randint(-6, 7), r.randint(-6, 7)); Mx = r.randint(-6, 7); I = (F(A[0] + B[0], 2), F(A[1] + B[1], 2)); R2 = kc2(A, B) / 4   # đường kính AB và giao với trục
    if kc2(A, B) < 10: return
    truc_x = r.random() < .5; h0 = I[1] if truc_x else I[0]; q = R2 - h0 * h0
    if q <= 0: return
    e = ct(q)
    if e[1] != 1: return
    m = I[0] if truc_x else I[1]; K = [m - e[0], m + e[0]]; PP = [((x, F(0)) if truc_x else (F(0), x)) for x in K]
    if any(P in (A, B) for P in PP): return
    R = math.sqrt(R2); Iz = z_(I); h = ve(); truc(h, [Iz + R * x for x in (1, -1, 1j, -1j)]); h.tron(Iz, R); h.doan(z_(A), z_(B)); h.diem(A=(z_(A), None), B=(z_(B), None), M1=(z_(PP[0]), None), M2=(z_(PP[1]), None)); h.vg(z_(A), z_(PP[0]), z_(B)); T = 'x' if truc_x else 'y'; s, _ = ttq(I, R2)
    for P in PP: assert vh(tru2(P, A), tru2(P, B)) == 0
    return xong('Cho $A%s$, $B%s$. Tìm các điểm $M$ trên trục $%s$ sao cho $\\angle AMB=90^\\circ$.' % (td(A), td(B), 'Ox' if truc_x else 'Oy'), [('Quỹ tích', '$\\angle AMB=90^\\circ$ khi $M$ thuộc đường tròn đường kính $AB$: tâm $%s$, $R^2=\\dfrac{AB^2}4=%s$, phương trình $%s$.' % (td(I), ps(R2), s)), ('Giao với trục', 'Cho $%s=0$: $%s=0$, $%s=%s$ hoặc $%s=%s$.' % ('y' if truc_x else 'x', da((F(1), T + '^2'), (-2 * m, T), (m * m - e[0] ** 2, '')), T, ps(K[0]), T, ps(K[1])))], h, dap='$M%s$ hoặc $M%s$.' % (td(PP[0]), td(PP[1])), may={'hoi': 'Hai điểm M', 'dap': [mtd(P) for P in PP]}, thu='$\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ với cả hai điểm.')

@dang('hh', 'Phương tích, trục đẳng phương, tâm đẳng phương', 'tinh', n=44)
def phuongtich(r, t):
    r"""Đường tròn $(C):x^2+y^2+Dx+Ey+F=0$, điểm $M$:

    - Phương tích $\mathcal P_{M/(C)}=MI^2-R^2$, bằng giá trị của vế trái khi thay toạ độ $M$. Dương thì $M$ ở ngoài, âm thì ở trong.
    - Cát tuyến qua $M$ cắt $(C)$ tại $A$, $B$: $\overline{MA}\cdot\overline{MB}=\mathcal P_{M/(C)}$. Độ dài tiếp tuyến bằng $\sqrt{\mathcal P}$.
    - Trục đẳng phương của hai đường tròn: trừ hai phương trình, vuông góc với đường nối tâm.
    - Ba trục đẳng phương của ba đường tròn (tâm không thẳng hàng) đồng quy tại tâm đẳng phương."""
    kieu = r.choice(['pt', 'truc', 'truc', 'tam', 'tam', 'chung'])
    def dtr(): I = (r.randint(-5, 6), r.randint(-5, 6)); return I, F(r.randint(2, 30))
    if kieu == 'pt':
        I, R2 = dtr(); M = (r.randint(-8, 9), r.randint(-8, 9)); p = kc2(M, I) - R2; s, _ = ttq(I, R2)
        if p == 0 or M == I: return
        R = math.sqrt(R2); Iz, Mz = z_(I), z_(M); h = ve(); h.tron(Iz, R)
        if p > 0: T1, T2 = hi.tieptuyen(Mz, Iz, R); h.doan(Mz, T1); h.doan(Iz, T1, 'dut'); h.vg(Mz, T1, Iz); h.diem(M=(Mz, None), I=(Iz, None), T=(T1, None)); gan(abs(Mz - T1) ** 2, float(p)); G = [('Tính phương tích', 'Thay toạ độ $M$ vào vế trái: $\\mathcal P=%s$.' % ps(p)), ('Kết luận', '$\\mathcal P>0$ nên $M$ nằm ngoài. Độ dài tiếp tuyến $MT=\\sqrt{\\mathcal P}=%s$.' % cn(p))]; return xong('Cho đường tròn $(C):\\ %s$ và điểm $M%s$. Tính phương tích của $M$ đối với $(C)$. $M$ nằm trong hay ngoài $(C)$? Nếu nằm ngoài, tính độ dài tiếp tuyến kẻ từ $M$; nếu nằm trong, tính độ dài dây ngắn nhất qua $M$.' % (s, td(M)), G, h, dap='$\\mathcal P=%s$, $M$ nằm ngoài, tiếp tuyến dài $%s$.' % (ps(p), cn(p)), may={'hoi': 'Phương tích; độ dài', 'dap': [str(p), mcn(p)]})
        q = (Mz - Iz) / abs(Mz - Iz) * 1j * math.sqrt(-p); h.doan(Mz - q, Mz + q); h.doan(Iz, Mz, 'dut'); h.vg(Iz, Mz, Mz + q); h.diem(M=(Mz, None), I=(Iz, None), A=(Mz + q, None), B=(Mz - q, None)); G = [('Tính phương tích', 'Thay toạ độ $M$ vào vế trái: $\\mathcal P=%s$.' % ps(p)), ('Dây ngắn nhất', '$\\mathcal P<0$ nên $M$ nằm trong. Với dây $AB$ qua $M$: $MA\\cdot MB=%s$ nên $AB=MA+MB\\ge 2\\sqrt{%s}=%s$, dấu bằng khi $M$ là trung điểm, tức $AB\\perp IM$.' % (ps(-p), ps(-p), cn(-4 * p)))]
        return xong('Cho đường tròn $(C):\\ %s$ và điểm $M%s$. Tính phương tích của $M$ đối với $(C)$. $M$ nằm trong hay ngoài $(C)$? Nếu nằm ngoài, tính độ dài tiếp tuyến kẻ từ $M$; nếu nằm trong, tính độ dài dây ngắn nhất qua $M$.' % (s, td(M)), G, h, dap='$\\mathcal P=%s$, $M$ nằm trong, dây ngắn nhất dài $%s$.' % (ps(p), cn(-4 * p)), may={'hoi': 'Phương tích; độ dài', 'dap': [str(p), mcn(-4 * p)]})
    I, R1 = dtr(); J, R2 = dtr(); (s1, c1), (s2_, c2) = ttq(I, R1), ttq(J, R2)
    if I == J or kc2(I, J) < 4: return
    d = gon(*(x - y for x, y in zip(c1, c2))); rr = math.sqrt(R1), math.sqrt(R2); Z1, Z2 = z_(I), z_(J)
    def cat(): return abs(rr[0] - rr[1]) < abs(Z1 - Z2) - 1e-9 and abs(Z1 - Z2) < rr[0] + rr[1] - 1e-9
    L = [z + q * u for z, q in ((Z1, rr[0]), (Z2, rr[1])) for u in (1, -1, 1j, -1j)]
    if kieu == 'chung':
        if not cat(): return
        w = d[0] * I[0] + d[1] * I[1] + d[2]; d2 = F(w * w, d[0] ** 2 + d[1] ** 2); q = 4 * (R1 - d2); P, Q = hi.tron_tron(Z1, rr[0], Z2, rr[1]); gan(abs(P - Q) ** 2, float(q)); h = ve(); h.tron(Z1, rr[0]); h.tron(Z2, rr[1]); keo(h, P, Q, .15, .15); h.doan(Z1, Z2, 'dut'); h.diem(I=(Z1, None), J=(Z2, None), A=(P, None), B=(Q, None))
        return xong('Cho hai đường tròn $(I):\\ %s$ và $(J):\\ %s$ cắt nhau tại $A$, $B$. Viết phương trình đường thẳng $AB$ và tính độ dài $AB$.' % (s1, s2_), [('Phương trình $AB$', '$A$, $B$ thoả cả hai phương trình. Trừ vế: $AB:\\ %s$.' % tdt(d)), ('Khoảng cách từ tâm', '$I%s$, $R_1^2=%s$. Khoảng cách từ $I$ đến $AB$: $h=\\dfrac{|%s|}{\\sqrt{%d}}$, $h^2=%s$.' % (td(I), ps(R1), so(int(w)), d[0] ** 2 + d[1] ** 2, ps(d2)) if w else '$I%s$ thoả phương trình của $AB$ nên $h=0$, $AB$ là đường kính của $(I)$; $R_1^2=%s$.' % (td(I), ps(R1))), ('Độ dài dây', '$AB=2\\sqrt{R_1^2-h^2}=2\\sqrt{%s}=%s$.' % (ps(R1 - d2), cn(q)))], h, dap='$AB:\\ %s$, $AB=%s$.' % (tdt(d), cn(q)), may={'hoi': 'Đường thẳng AB; độ dài AB', 'dap': [tdt(d), mcn(q)]})
    if kieu == 'truc':
        D = dt_hop(d, L); 
        if D is None: return
        h = ve(); h.tron(Z1, rr[0]); h.tron(Z2, rr[1]); h.doan(*D, 'dam'); h.doan(Z1, Z2, 'dut'); N = giaod(d, qua2(I, J)); lbl = dict(I=(Z1, None), J=(Z2, None))
        M = None
        a, b = r.choice([(1, 0), (0, 1), (1, 1), (1, -1), (2, 1), (1, 2)]); c = r.randint(-5, 5); e = gon(a, b, c); M = giaod(d, e)
        if M is None or M[0].denominator > 6 or M[1].denominator > 6: return
        p = kc2(M, I) - R1; assert p == kc2(M, J) - R2
        if p <= 0 or abs(z_(M) - Z1) > 25: return
        h.diem(M=(z_(M), None), **lbl); h.doan(*[z_(M), hi.tieptuyen(z_(M), Z1, rr[0])[0]], 'xam'); h.doan(z_(M), hi.tieptuyen(z_(M), Z2, rr[1])[0], 'xam')
        return xong('Cho hai đường tròn $(I):\\ %s$ và $(J):\\ %s$. Tìm điểm $M$ trên đường thẳng $\\Delta:\\ %s$ sao cho các tiếp tuyến kẻ từ $M$ đến hai đường tròn dài bằng nhau.' % (s1, s2_, tdt(e)), [('Trục đẳng phương', 'Tiếp tuyến bằng nhau khi $M$ có cùng phương tích với hai đường tròn. Trừ vế hai phương trình, $M$ thuộc trục đẳng phương $%s$.' % tdt(d)), ('Giao với $\\Delta$', 'Giải hệ được $M%s$.' % td(M)), ('Kiểm tra $M$ nằm ngoài', 'Phương tích của $M$ đối với hai đường tròn là $%s>0$, tiếp tuyến dài $%s$.' % (ps(p), cn(p)))], h, dap='$M%s$, tiếp tuyến dài $%s$.' % (td(M), cn(p)), may={'hoi': 'M; độ dài tiếp tuyến', 'dap': [mtd(M), mcn(p)]})
    K, R3 = dtr(); s3, c3 = ttq(K, R3)
    if s2(I, J, K) == 0: return
    e = gon(*(x - y for x, y in zip(c1, c3))); f = gon(*(x - y for x, y in zip(c2, c3))); M = giaod(d, e)
    if M is None or M[0].denominator > 6 or M[1].denominator > 6 or max(abs(M[0]), abs(M[1])) > 14: return
    assert f[0] * M[0] + f[1] * M[1] + f[2] == 0; p = kc2(M, I) - R1; assert p == kc2(M, J) - R2 == kc2(M, K) - R3; Z3, r3 = z_(K), math.sqrt(R3); L += [Z3 + r3 * u for u in (1, -1, 1j, -1j)] + [z_(M)]; h = ve(cao=5.2); h.tron(Z1, rr[0]); h.tron(Z2, rr[1]); h.tron(Z3, r3)
    for x in (d, e, f):
        D = dt_hop(x, L)
        if D: h.doan(*D, 'dut')
    h.diem(I=(Z1, None), J=(Z2, None), K=(Z3, None), M=(z_(M), None)); return xong('Tìm tâm đẳng phương của ba đường tròn $(I):\\ %s$; $(J):\\ %s$; $(K):\\ %s$.' % (s1, s2_, s3), [('Hai trục đẳng phương', 'Trừ phương trình của $(I)$ cho $(J)$ và cho $(K)$:\n$$\\begin{cases}%s\\\\ %s\\end{cases}$$' % (tdt(d), tdt(e))), ('Giao điểm', 'Giải hệ được $M%s$.' % td(M))], h, dap='$M%s$.' % td(M), may={'hoi': 'M', 'dap': [mtd(M)]}, thu='Phương tích của $M$ đối với cả ba đường tròn đều bằng $%s$.' % ps(p))

@dang('hh', 'Tiếp tuyến và đường đối cực', 'tinh', n=40)
def doicuc(r, t):
    r"""Đường tròn $(C):(x-a)^2+(y-b)^2=R^2$, điểm $M(x_0;y_0)$:

    - $M\in(C)$: tiếp tuyến tại $M$ là $(x_0-a)(x-a)+(y_0-b)(y-b)=R^2$ (công thức tách đôi).
    - $M$ ở ngoài: cũng công thức đó cho đường thẳng nối hai tiếp điểm, chính là **đường đối cực** của $M$.
    - $M\ne I$ bất kì: đường đối cực của $M$ vuông góc với $IM$ tại $M'$ mà $\overline{IM}\cdot\overline{IM'}=R^2$.
    - La Hire: $N$ thuộc đối cực của $M$ khi và chỉ khi $M$ thuộc đối cực của $N$. Cực của đường thẳng $d$ là giao của các đối cực của hai điểm trên $d$."""
    kieu = r.choice(['tai', 'ngoai', 'ngoai', 'cuc', 'cuc', 'laHire']); I = (r.randint(-3, 4), r.randint(-3, 4)) if t > .25 else (0, 0); R2 = r.choice([5, 8, 10, 13, 17, 18, 20, 25, 25, 26, 9, 16, 4]); Iz, R = z_(I), math.sqrt(R2); xx, yy = bp1('x', I[0])[:-2], bp1('y', I[1])[:-2]; pt_ = '%s+%s=%d' % (bp1('x', I[0]), bp1('y', I[1]), R2)
    def doi(M): u = tru2(M, I); return gon(u[0], u[1], -(u[0] * I[0] + u[1] * I[1]) - R2)
    def cthuc(M): u = tru2(M, I); f = lambda c, v: None if c == 0 else (mono(c, v) if v[0] != '(' or abs(c) != 1 else ('' if c > 0 else '-') + v[1:-1] if c > 0 else '-' + v); L = [f(F(c), v) for c, v in zip(u, (xx, yy))]; L = [x for x in L if x]; return L[0] + (('' if L[1].startswith('-') else '+') + L[1] if len(L) > 1 else '') + '=%d' % R2
    if kieu == 'tai':
        V = [(x, y) for x in range(-5, 6) for y in range(-5, 6) if x * x + y * y == R2]
        if not V: return
        u = r.choice(V); M = (I[0] + u[0], I[1] + u[1]); d = doi(M); q = z_((-u[1], u[0])); h = ve(); L = [Iz + R * x for x in (1, -1, 1j, -1j)] + [z_(M) + q, z_(M) - q]; truc(h, L); h.tron(Iz, R); h.doan(z_(M) - q, z_(M) + q, 'dam'); h.doan(Iz, z_(M), 'dut'); h.vg(Iz, z_(M), z_(M) + q); h.diem(I=(Iz, None), M=(z_(M), None))
        k = r.choice([None, 1]); return xong('Viết phương trình tiếp tuyến của đường tròn $(C):\\ %s$ tại điểm $M%s$.' % (pt_, td(M)), [('Kiểm tra', 'Tâm $I%s$, $\\overrightarrow{IM}=%s$, $IM^2=%d=R^2$ nên $M\\in(C)$.' % (td(I), td(u), R2)), ('Công thức tách đôi', '$%s$, tức $%s$.' % (cthuc(M), tdt(d)))], h, dap='$%s$.' % tdt(d), may={'hoi': 'Phương trình tiếp tuyến', 'dap': [tdt(d)]}, thu='Khoảng cách từ $I$ đến đường thẳng này bằng $%s=R$.' % cn(R2))
    if kieu == 'ngoai':
        M = (r.randint(-9, 10), r.randint(-9, 10)); p = kc2(M, I) - R2
        if p <= 0 or p > 90: return
        d = doi(M); n2 = kc2(M, I); q = F(4 * R2 * p, n2); T1, T2 = hi.tieptuyen(z_(M), Iz, R); gan(abs(T1 - T2) ** 2, float(q)); h = ve(); h.tron(Iz, R); h.doan(z_(M), T1); h.doan(z_(M), T2); keo(h, T1, T2, .2, .2, kieu='dam'); h.doan(z_(M), Iz, 'dut'); h.vg(z_(M), T1, Iz); h.diem(M=(z_(M), None), I=(Iz, None), A=(T1, None), B=(T2, None))
        return xong('Cho đường tròn $(C):\\ %s$ và điểm $M%s$. Kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là tiếp điểm). Viết phương trình $AB$ và tính độ dài $AB$.' % (pt_, td(M)), [('Phương trình $AB$', '$AB$ là đường đối cực của $M$: $%s$, tức $%s$.' % (cthuc(M), tdt(d))), ('Độ dài', '$IM^2=%s$, $MA^2=IM^2-R^2=%s$. Trong tam giác vuông $IAM$, khoảng cách từ $A$ đến $IM$ bằng $\\dfrac{IA\\cdot MA}{IM}$ nên $AB=\\dfrac{2\\cdot IA\\cdot MA}{IM}=2\\sqrt{\\dfrac{%d\\cdot %s}{%s}}=%s$.' % (ps(n2), ps(p), R2, ps(p), ps(n2), cn(q)))], h, dap='$AB:\\ %s$, $AB=%s$.' % (tdt(d), cn(q)), may={'hoi': 'Phương trình AB; độ dài AB', 'dap': [tdt(d), mcn(q)]})
    if kieu == 'cuc':
        P = (r.randint(-7, 8), r.randint(-7, 8)); n2 = kc2(P, I)
        if n2 == 0 or n2 == R2: return
        d = doi(P); H = chanv(I, d); assert kc2(H, I) * n2 == R2 * R2; L = [Iz + R * x for x in (1, -1, 1j, -1j)] + [z_(P), z_(H)]; D = dt_hop(d, L)
        if D is None or abs(z_(H) - Iz) > 14: return
        h = ve(); truc(h, L); h.tron(Iz, R); h.doan(*D, 'dam'); h.doan(Iz, max((z_(P), z_(H)), key=lambda z: abs(z - Iz)), 'dut'); h.vg(Iz, z_(H), D[0] if abs(D[0] - z_(H)) > abs(D[1] - z_(H)) else D[1]); h.diem(I=(Iz, None), P=(z_(P), None), H=(z_(H), None)); w = d[0] * I[0] + d[1] * I[1] + d[2]; k = F(-R2, w)
        assert (I[0] + k * d[0], I[1] + k * d[1]) == P
        return xong('Cho đường tròn $(C):\\ %s$ và đường thẳng $d:\\ %s$. Tìm cực $P$ của $d$ đối với $(C)$.' % (pt_, tdt(d)), [('Lập phương trình đối cực', 'Gọi $P(x_0;y_0)$, tâm $I%s$. $IP\\perp d$ nên $\\overrightarrow{IP}=k%s$. Đối cực của $P$ là $k\\left(%s\\right)=%d$, tức $%s=\\dfrac{%d}k$.' % (td(I), td(d[:2]), (lambda A_, B_: (A_ or '') + (('' if B_.startswith('-') or not A_ else '+') + B_ if B_ else ''))(mono(d[0], xx) if d[0] else '', mono(d[1], yy) if d[1] else ''), R2, da((d[0], 'x'), (d[1], 'y'), (-(d[0] * I[0] + d[1] * I[1]), '')), R2)), ('So với $d$', '$d:\\ %s=%s$ nên $\\dfrac{%d}k=%s$, $k=%s$.' % (da((d[0], 'x'), (d[1], 'y'), (-(d[0] * I[0] + d[1] * I[1]), '')), ps(F(-w)), R2, ps(F(-w)), ps(k))), ('Kết quả', '$P=I+k%s=%s$.' % (td(d[:2]), td(P)))], h, dap='$P%s$.' % td(P), may={'hoi': 'P', 'dap': [mtd(P)]}, thu='Khoảng cách từ $I$ đến $d$ là $%s$, $IP=%s$, tích bằng $%d=R^2$.' % (cn(kc2(H, I)), cn(n2), R2))
    M, N = (r.randint(-7, 8), r.randint(-7, 8)), (r.randint(-7, 8), r.randint(-7, 8)); 
    if I in (M, N) or M == N or s2(I, M, N) == 0 or not (kc2(M, I) > R2 and kc2(N, I) > R2): return
    d, e = doi(M), doi(N); P = giaod(d, e); f = qua2(M, N)
    if P is None or P[0].denominator > 8 or P[1].denominator > 8 or abs(z_(P) - Iz) > 14: return
    dp = doi(P); assert dp == f; L = [Iz + R * x for x in (1, -1, 1j, -1j)] + [z_(M), z_(N), z_(P)]; h = ve(cao=5.0); h.tron(Iz, R); [h.doan(*dt_hop(x, L), k) for x, k in ((d, 'dut'), (e, 'dut'), (f, 'dam'))]; h.diem(I=(Iz, None), M=(z_(M), None), N=(z_(N), None), P=(z_(P), None))
    return xong('Cho đường tròn $(C):\\ %s$ và hai điểm $M%s$, $N%s$. Tìm giao điểm $P$ của đường đối cực của $M$ và đường đối cực của $N$ rồi kiểm tra đường đối cực của $P$ là $MN$.' % (pt_, td(M), td(N)), [('Đối cực của $M$', '$%s$, tức $%s$.' % (cthuc(M), tdt(d))), ('Đối cực của $N$', '$%s$, tức $%s$.' % (cthuc(N), tdt(e))), ('Giao điểm', 'Giải hệ được $P%s$.' % td(P)), ('Kiểm tra', 'Đối cực của $P$: $%s$, tức $%s$. Thay toạ độ $M$, $N$ đều thoả nên đó là đường thẳng $MN$ (đúng theo định lí La Hire).' % (cthuc(P), tdt(f)))], h, dap='$P%s$, đối cực của $P$ là $MN:\\ %s$.' % (td(P), tdt(f)), may={'hoi': 'P', 'dap': [mtd(P)]})
