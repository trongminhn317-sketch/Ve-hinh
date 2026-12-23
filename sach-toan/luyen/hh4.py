# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Hình học, phần 4: số phức, cộng góc, góc với đường tròn."""
from hinhhoc import *

# số phức hữu tỉ: cặp (x, y) Fraction
def cng(z, w): return (z[0] + w[0], z[1] + w[1])
def tr_(z, w): return (F(z[0]) - w[0], F(z[1]) - w[1])
def nhn(z, w): return (F(z[0]) * w[0] - F(z[1]) * w[1], F(z[0]) * w[1] + F(z[1]) * w[0])
def cia(z, w): n = F(w[0]) ** 2 + F(w[1]) ** 2; return nhn(z, (F(w[0]) / n, -F(w[1]) / n))
def sp(z, ngoac=False):
    """viết số phức x+yi"""
    x, y = F(z[0]), F(z[1])
    if y == 0: s = ps(x)
    else: im = ('' if abs(y) == 1 else ps(abs(y))) + 'i'; s = (ps(x) if x else '') + (('+' if x else '') if y > 0 else '-') + im
    return '\\left(%s\\right)' % s if ngoac and (y != 0 and x != 0 or s.startswith('-')) and '\\dfrac' in s else '(%s)' % s if ngoac and (y != 0 and x != 0 or s.startswith('-')) else s
def xk3(x, y): return da_c([(F(x), 1), (F(y), 3)])     # x + y*sqrt3
def mk3(x, y): return (str(F(x)) if x or not y else '') + ('' if not y else ('+' if y > 0 and x else '') + mc(y, 3))
def msp(z): x, y = F(z[0]), F(z[1]); return (str(x) if x or not y else '') + ('' if not y else ('+' if y > 0 and x else '') + ('' if y == 1 else '-' if y == -1 else str(y)) + 'i')
def da_c(L):
    s = ''
    for c, m in L:
        if c == 0: continue
        u = tc(c, m); s += u if not s or u.startswith('-') else '+' + u
    return s or '0'

@dang('hh', 'Phép quay và số phức', 'tinh', n=44)
def sophuc(r, t):
    r"""Coi điểm $M(x;y)$ là số phức $m=x+yi$.

    - Quay tâm $I$ góc $\varphi$: $m'=i_0+(m-i_0)(\cos\varphi+i\sin\varphi)$ với $i_0$ là số phức của $I$. Quay $90^\circ$ là nhân với $i$: vectơ $(x;y)$ thành $(-y;x)$.
    - $ABCD$ là hình vuông vẽ ngược chiều kim đồng hồ: $d=a+i(b-a)$, $c=b+i(b-a)$.
    - $ABC$ đều, ngược chiều kim đồng hồ: $c=a+(b-a)\left(\dfrac12+\dfrac{\sqrt3}2i\right)$.
    - Phép đồng dạng biến $A\to C$, $B\to D$: tỉ số và góc quay đọc từ $k=\dfrac{d-c}{b-a}$, tâm $s=\dfrac{c-ka}{1-k}$.
    - Tam giác $ABC$: xét $\dfrac{c-a}{b-a}$. Bằng $\pm i$ thì vuông cân tại $A$, thuần ảo thì vuông tại $A$, môđun 1 thì cân tại $A$."""
    kieu = r.choice(['vuong', 'vuong', 'deu', 'quay', 'tam', 'tam', 'dang', 'vecten', 'vecten']); R_ = lambda a=-5, b=6: (r.randint(a, b), r.randint(a, b)); A, B = R_(), R_()
    if A == B or kc2(A, B) < 5: return
    u = tr_(B, A)
    if kieu == 'vuong':
        ng_ = r.random() < .6; iu = nhn((0, 1 if ng_ else -1), u); C, D = cng(B, iu), cng(A, iu); Z = [z_(P) for P in (A, B, C, D)]; assert kc2(A, B) == kc2(B, C) == kc2(C, D) and vh(tru2(B, A), tru2(D, A)) == 0; h = ve(); truc(h, Z); h.dagiac(*Z); h.vg(Z[3], Z[0], Z[1]); h.diem(A=(Z[0], None), B=(Z[1], None), C=(Z[2], None), D=(Z[3], None)); I = tuple(F(A[i] + C[i], 2) for i in (0, 1))
        return xong('Cho $A%s$, $B%s$. Tìm $C$, $D$ và tâm $I$ của hình vuông $ABCD$ có các đỉnh $A$, $B$, $C$, $D$ theo %s chiều kim đồng hồ.' % (td(A), td(B), 'ngược' if ng_ else 'cùng'), [('Quay $\\overrightarrow{AB}$', '$\\overrightarrow{AB}=%s$. Quay $%s90^\\circ$ (nhân với $%s$): $\\overrightarrow{AD}=\\overrightarrow{BC}=%s$.' % (td(u), '' if ng_ else '-', 'i' if ng_ else '-i', td(iu))), ('Tìm $C$, $D$', '$C=B+%s=%s$, $D=A+%s=%s$.' % (td(iu), td(C), td(iu), td(D))), ('Tìm $I$', '$I$ là trung điểm $AC$: $I%s$.' % td(I))], h, dap='$C%s$, $D%s$, $I%s$.' % (td(C), td(D), td(I)), may={'hoi': 'C; D; I', 'dap': [mtd(C), mtd(D), mtd(I)]}, thu='Trung điểm $BD$ cũng là $%s$.' % td(tuple(F(B[i] + D[i], 2) for i in (0, 1))))
    if kieu == 'deu':
        ng_ = r.random() < .6; e = 1 if ng_ else -1; x = (A[0] + F(u[0], 2), -e * F(u[1], 2)); y = (A[1] + F(u[1], 2), e * F(u[0], 2)); Cz = complex(float(x[0]) + float(x[1]) * 3 ** .5, float(y[0]) + float(y[1]) * 3 ** .5); Az, Bz = z_(A), z_(B); gan(abs(Cz - Az), abs(Az - Bz)); gan(abs(Cz - Bz), abs(Az - Bz)); h = ve(); truc(h, [Az, Bz, Cz]); h.dagiac(Az, Bz, Cz); h.diem(A=(Az, None), B=(Bz, None), C=(Cz, None))
        return xong('Cho $A%s$, $B%s$. Tìm $C$ để tam giác $ABC$ đều và $A$, $B$, $C$ theo %s chiều kim đồng hồ.' % (td(A), td(B), 'ngược' if ng_ else 'cùng'), [('Viết bằng số phức', '$b-a=%s$, $c=a+(b-a)\\left(\\dfrac12%s\\dfrac{\\sqrt3}2i\\right)$.' % (sp(u), '+' if ng_ else '-')), ('Tính', 'Phần thực: $%s$. Phần ảo: $%s$.' % (xk3(*x), xk3(*y)))], h, dap='$C\\left(%s;%s\\right)$.' % (xk3(*x), xk3(*y)), may={'hoi': 'x_C; y_C', 'dap': [mk3(*x), mk3(*y)]}, thu='Độ dài $AB=%s$; $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=%s=\\dfrac12AB^2$.' % (cn(kc2(A, B)), ps(F(kc2(A, B), 2))))
    if kieu == 'quay':
        co, si, ten = r.choice([(F(0), F(1), '90^\\circ'), (F(0), F(-1), '-90^\\circ'), (F(3, 5), F(4, 5), None), (F(4, 5), F(3, 5), None), (F(-3, 5), F(4, 5), None), (F(3, 5), F(-4, 5), None), (F(5, 13), F(12, 13), None)]); w = (co, si); M1 = cng(A, nhn(u, w)); Z = [z_(A), z_(B), z_(M1)]; h = ve(); truc(h, Z); h.doan(Z[0], Z[1]); h.doan(Z[0], Z[2]); h.tron(Z[0], abs(Z[1] - Z[0]), 'xam'); h.gocdau(Z[1], Z[0], Z[2], .5); h.diem(I=(Z[0], None), M=(Z[1], None), **{"M'": (Z[2], None)}); g = '$%s$' % ten if ten else '$\\varphi$ với $\\cos\\varphi=%s$, $\\sin\\varphi=%s$' % (ps(co), ps(si))
        return xong('Tìm ảnh $M\'$ của điểm $M%s$ qua phép quay tâm $I%s$ góc %s.' % (td(B), td(A), g), [('Viết bằng số phức', '$\\overrightarrow{IM}$ ứng với $%s$. Nhân với $%s$.' % (sp(u), sp(w))), ('Tính', '$%s\\cdot %s=%s$ nên $\\overrightarrow{IM\'}=%s$, $M\'%s$.' % (sp(u, True), sp(w, True), sp(nhn(u, w)), td(nhn(u, w)), td(M1)))], h, dap='$M\'%s$.' % td(M1), may={'hoi': "M'", 'dap': [mtd(M1)]}, thu='$IM^2=%s$, $IM\'^2=%s$.' % (ps(kc2(A, B)), ps(kc2(A, M1))))
    if kieu == 'tam':
        k = r.choice([(0, 1), (0, -1), (1, 1), (1, -1), (0, 2), (0, -2), (F(1, 2), F(1, 2)), (F(1, 2), F(-1, 2)), (1, 2), (-1, 1), (2, 1), (F(3, 5), F(4, 5)), (F(4, 5), F(-3, 5))]); k = (F(k[0]), F(k[1])); C = R_(); D = cng(C, nhn(u, k)); S = cia(tr_(C, nhn(k, A)), tr_((1, 0), k)); assert cng(S, nhn(k, tr_(A, S))) == C and cng(S, nhn(k, tr_(B, S))) == D
        if max(S[0].denominator, S[1].denominator) > 5 or S in (A, B, C, D) or max(abs(S[0]), abs(S[1])) > 14 or any(x.denominator > 1 for x in D) or abs(hi.cheo(z_(B) - z_(A), z_(C) - z_(A))) < 1e-9: return
        Z = [z_(P) for P in (A, B, C, D, S)]; n2 = k[0] ** 2 + k[1] ** 2; h = ve(); h.doan(Z[0], Z[1]); h.doan(Z[2], Z[3]); [h.doan(Z[4], Z[i], 'xam') for i in range(4)]; h.gocdau(Z[0], Z[4], Z[2], .5); h.gocdau(Z[1], Z[4], Z[3], .7); h.diem(A=(Z[0], None), B=(Z[1], None), C=(Z[2], None), D=(Z[3], None), S=(Z[4], None)); g = {(0, 1): '90^\\circ', (0, -1): '-90^\\circ', (1, 1): '45^\\circ', (1, -1): '-45^\\circ', (-1, 1): '135^\\circ'}; m = max(abs(k[0]), abs(k[1])); gk = g.get((int(k[0] / m), int(k[1] / m))) if (k[0] / m).denominator == (k[1] / m).denominator == 1 else None
        return xong('Cho $A%s$, $B%s$, $C%s$, $D%s$. Tìm tâm $S$ và tỉ số của phép đồng dạng thuận (vị tự quay) biến $A$ thành $C$, $B$ thành $D$.' % (td(A), td(B), td(C), td(D)), [('Tìm hệ số $k$', '$k=\\dfrac{d-c}{b-a}=\\dfrac{%s}{%s}=%s$. Tỉ số bằng $|k|=%s$%s.' % (sp(tr_(D, C)), sp(u), sp(k), cn(n2), ', góc quay $%s$' % gk if gk else '')), ('Tìm tâm', '$s$ thoả $c-s=k(a-s)$ nên $s=\\dfrac{c-ka}{1-k}=\\dfrac{%s}{%s}=%s$.' % (sp(tr_(C, nhn(k, A))), sp(tr_((1, 0), k)), sp(S)))], h, dap='$S%s$, tỉ số $%s$.' % (td(S), cn(n2)), may={'hoi': 'S; tỉ số', 'dap': [mtd(S), mcn(n2)]}, thu='$\\dfrac{SC^2}{SA^2}=\\dfrac{%s}{%s}$, $\\dfrac{SD^2}{SB^2}=\\dfrac{%s}{%s}$, đều bằng $%s$.' % (ps(kc2(S, C), d=False), ps(kc2(S, A), d=False), ps(kc2(S, D), d=False), ps(kc2(S, B), d=False), ps(n2)))
    if kieu == 'dang':
        w = r.choice([(0, 1), (0, -1), (0, 2), (0, F(1, 2)), (F(3, 5), F(4, 5)), (F(-3, 5), F(4, 5)), (F(4, 5), F(3, 5)), (0, -3), (0, F(3, 2)), (1, 1), (F(1, 2), F(1, 2))]); C = cng(A, nhn(u, w))
        if any(x.denominator > 1 for x in C): return
        Z = [z_(P) for P in (A, B, C)]; h, _ = ve_tg_(Z); h.diem(A=(Z[0], None), B=(Z[1], None), C=(Z[2], None)); w = (F(w[0]), F(w[1])); n2 = w[0] ** 2 + w[1] ** 2
        if w[0] == 0: kl = 'vuông cân tại $A$' if n2 == 1 else 'vuông tại $A$, $AC=%s$' % (('%sAB' % ps(abs(w[1]))) if abs(w[1]) > 1 and F(w[1]).denominator == 1 else '\\dfrac{%sAB}{%s}' % ('' if abs(w[1]).numerator == 1 else abs(w[1]).numerator, abs(w[1]).denominator)); ly = 'thuần ảo nên $\\angle A=90^\\circ$, môđun $%s$' % cn(n2)
        elif n2 == 1: kl = 'cân tại $A$, $\\cos A=%s$' % ps(w[0]); ly = 'có môđun 1 nên $AB=AC$, phần thực là $\\cos A=%s$' % ps(w[0])
        elif w == (1, 1): kl = 'vuông cân tại $B$'; ly = 'bằng $\\sqrt2(\\cos45^\\circ+i\\sin45^\\circ)$ nên $\\angle A=45^\\circ$, $AC=\\sqrt2AB$, tam giác vuông cân tại $B$'
        else: kl = 'vuông cân tại $C$'; ly = 'bằng $\\dfrac1{\\sqrt2}(\\cos45^\\circ+i\\sin45^\\circ)$ nên $\\angle A=45^\\circ$, $AB=\\sqrt2AC$, tam giác vuông cân tại $C$'
        return xong('Cho $A%s$, $B%s$, $C%s$. Dùng số phức xác định dạng của tam giác $ABC$.' % (td(A), td(B), td(C)), [('Lập tỉ số', '$\\dfrac{c-a}{b-a}=\\dfrac{%s}{%s}=%s$.' % (sp(tr_(C, A)), sp(u), sp(w))), ('Kết luận', 'Số này %s.' % ly)], h, dap='Tam giác $ABC$ %s.' % kl, may={'hoi': '(c-a)/(b-a)', 'dap': [msp(w)]}, thu='$AB^2=%s$, $AC^2=%s$, $BC^2=%s$.' % (ps(kc2(A, B)), ps(kc2(A, C)), ps(kc2(B, C))))
    C = R_()
    if s2(A, B, C) <= 6: return   # ngược chiều kim đồng hồ
    v = tr_(C, A); E = cng(A, nhn((0, -1), u)); G_ = cng(A, nhn((0, 1), v)); D1 = cng(B, nhn((0, -1), u)); F1 = cng(C, nhn((0, 1), v)); M = tuple(F(B[i] + C[i], 2) for i in (0, 1)); p, q = tr_(M, A), tr_(G_, E); assert vh(p, q) == 0 and vh(q, q) == 4 * vh(p, p); Z = {k: z_(P) for k, P in dict(A=A, B=B, C=C, E=E, G=G_, D=D1, F=F1, M=M).items()}; h = ve(cao=5.4); h.dagiac(Z['A'], Z['B'], Z['C']); h.dagiac(Z['A'], Z['B'], Z['D'], Z['E']); h.dagiac(Z['A'], Z['C'], Z['F'], Z['G']); h.doan(Z['E'], Z['G'], 'dut'); h.doan(Z['A'], Z['M'], 'dut'); h.diem(**{k: (z, None) for k, z in Z.items()})
    return xong('Cho tam giác $ABC$ với $A%s$, $B%s$, $C%s$. Dựng ra phía ngoài tam giác các hình vuông $ABDE$ và $ACFG$. Gọi $M$ là trung điểm $BC$. Tìm toạ độ $E$, $G$ rồi kiểm tra $AM\\perp EG$ và $EG=2AM$.' % (td(A), td(B), td(C)), [('Hướng quay', '$A$, $B$, $C$ theo ngược chiều kim đồng hồ nên $\\overrightarrow{AE}$ là $\\overrightarrow{AB}$ quay $-90^\\circ$, $\\overrightarrow{AG}$ là $\\overrightarrow{AC}$ quay $90^\\circ$.'), ('Tìm $E$, $G$', '$\\overrightarrow{AB}=%s$, $\\overrightarrow{AE}=%s$, $E%s$. $\\overrightarrow{AC}=%s$, $\\overrightarrow{AG}=%s$, $G%s$.' % (td(u), td(nhn((0, -1), u)), td(E), td(v), td(nhn((0, 1), v)), td(G_))), ('Kiểm tra', '$M%s$, $\\overrightarrow{AM}=%s$, $\\overrightarrow{EG}=%s$. $\\overrightarrow{AM}\\cdot\\overrightarrow{EG}=0$, $EG^2=%s=4AM^2$.' % (td(M), td(p), td(q), ps(vh(q, q)))), ('Nhận xét', 'Với mọi tam giác, $g-e=i(c-a)+i(b-a)=2i(m-a)$ nên hai kết luận luôn đúng.')], h, dap='$E%s$, $G%s$, $EG=%s$, $AM=%s$.' % (td(E), td(G_), cn(vh(q, q)), cn(vh(p, p))), may={'hoi': 'E; G; EG', 'dap': [mtd(E), mtd(G_), mcn(vh(q, q))]})
def ve_tg_(Z):
    h = ve(); truc(h, Z); h.dagiac(*Z); return h, Z

def dg_(x): return '%s^\\circ' % (ps(F(x)) if F(x).denominator == 1 else str(float(x)).replace('.', '{,}'))

@dang('hh', 'Cộng góc trong tam giác', 'dt', n=44)
def conggoc(r, t):
    r"""Tam giác $ABC$ nhọn, $O$, $H$, $I$, $I_a$ là tâm ngoại tiếp, trực tâm, tâm nội tiếp, tâm bàng tiếp góc $A$; $D$, $E$, $F$ là chân các đường cao.

    - $\angle BOC=2A$, $\angle BHC=180^\circ-A$, $\angle BIC=90^\circ+\dfrac A2$, $\angle BI_aC=90^\circ-\dfrac A2$.
    - $\angle BAH=\angle OAC=90^\circ-B$, $\angle HAO=|B-C|$, $\angle HAI=\angle IAO=\dfrac{|B-C|}2$.
    - Tam giác thuỷ túc $DEF$ có các góc $180^\circ-2A$, $180^\circ-2B$, $180^\circ-2C$ và nhận $H$ làm tâm nội tiếp.
    - Trung điểm $M$ của $BC$: $ME=MF=MB$, $\angle EMF=180^\circ-2A$.
    - Tam giác tiếp điểm có các góc $90^\circ-\dfrac A2$, $90^\circ-\dfrac B2$, $90^\circ-\dfrac C2$."""
    B, C = r.randint(35, 85), r.randint(35, 85); A = 180 - B - C
    if not 30 < A < 88 or abs(B - C) < 6 or max(B, C) > 86: return
    Az = cmath.exp(1j * math.radians(90 + 0)); Bz = cmath.exp(1j * math.radians(270 - A)); Cz = cmath.exp(1j * math.radians(270 + A)); Az = cmath.exp(1j * math.radians(270 - A - 2 * C + 0)) if False else Bz * cmath.exp(-2j * math.radians(C)); X, Y, Z = Az, Bz, Cz; gan(math.degrees(hi.goc(Y, X, Z)), A); gan(math.degrees(hi.goc(X, Y, Z)), B); O = 0j; H = X + Y + Z; I = hi.tamnoi(X, Y, Z); J = hi.tambang(X, Y, Z); D, E, Fz = hi.chan(X, Y, Z), hi.chan(Y, Z, X), hi.chan(Z, X, Y); M = (Y + Z) / 2; T = X * 1j; K = hi.phangiac(X, Y, Z); D1, E1, F1 = hi.chan(I, Y, Z), hi.chan(I, Z, X), hi.chan(I, X, Y); N = -1j
    g = lambda a, o, b: math.degrees(hi.goc(a, o, b)); L = {
        'BOC': ('\\angle BOC', 2 * F(A), g(Y, O, Z), 'O', 'Góc ở tâm gấp đôi góc nội tiếp cùng chắn cung $BC$: $\\angle BOC=2\\angle A=%s$.'),
        'BHC': ('\\angle BHC', F(180 - A), g(Y, H, Z), 'H', '$\\angle HBC=90^\\circ-\\angle C$, $\\angle HCB=90^\\circ-\\angle B$ nên $\\angle BHC=\\angle B+\\angle C=%s$.'),
        'BIC': ('\\angle BIC', 90 + F(A, 2), g(Y, I, Z), 'I', '$\\angle BIC=180^\\circ-\\dfrac{\\angle B+\\angle C}2=90^\\circ+\\dfrac{\\angle A}2=%s$.'),
        'HAO': ('\\angle HAO', F(abs(B - C)), g(H, X, O), 'HO', '$\\angle BAH=90^\\circ-\\angle B$, $\\angle OAC=\\dfrac{180^\\circ-\\angle AOC}2=90^\\circ-\\angle B$. Vậy $\\angle HAO=|\\angle A-2(90^\\circ-\\angle B)|=|\\angle B-\\angle C|=%s$.'),
        'HAI': ('\\angle HAI', F(abs(B - C), 2), g(H, X, I), 'HI', '$\\angle BAH=90^\\circ-\\angle B$, $\\angle BAI=\\dfrac{\\angle A}2$ nên $\\angle HAI=\\left|\\dfrac{\\angle A}2-90^\\circ+\\angle B\\right|=\\dfrac{|\\angle B-\\angle C|}2=%s$.'),
        'EDF': ('\\angle EDF', F(180 - 2 * A), g(E, D, Fz), 'H', '$BFHD$ và $CEHD$ nội tiếp nên $\\angle HDF=\\angle HBF=90^\\circ-\\angle A$, $\\angle HDE=\\angle HCE=90^\\circ-\\angle A$. Vậy $\\angle EDF=180^\\circ-2\\angle A=%s$.'),
        'EMF': ('\\angle EMF', F(180 - 2 * A), g(E, M, Fz), 'HM', '$M$ là tâm đường tròn đường kính $BC$ đi qua $E$, $F$; $\\angle EBF=90^\\circ-\\angle A$ nên $\\angle EMF=2\\angle EBF=180^\\circ-2\\angle A=%s$.'),
        'ADB': ('\\angle AKB', C + F(A, 2), g(X, K, Y), 'K', '$\\angle AKB$ là góc ngoài của tam giác $AKC$: $\\angle AKB=\\angle C+\\dfrac{\\angle A}2=%s$.'),
        'NBC': ('\\angle NBI', F(A + B, 2), g(N, Y, I), 'IN', '$\\angle NBI=\\angle NBC+\\angle CBI=\\dfrac{\\angle A}2+\\dfrac{\\angle B}2=%s$ (và $\\angle NIB$ cũng bằng thế nên $NB=NI$).'),
        'BJC': ('\\angle BI_aC', 90 - F(A, 2), g(Y, J, Z), 'J', '$BI_a\\perp BI$, $CI_a\\perp CI$ nên $BICI_a$ nội tiếp: $\\angle BI_aC=180^\\circ-\\angle BIC=90^\\circ-\\dfrac{\\angle A}2=%s$.'),
        'TX': ('\\angle QPR', 90 - F(A, 2), g(E1, D1, F1), 'P', '$\\angle QIR=180^\\circ-\\angle A$ (tứ giác $AQIR$ có hai góc vuông) nên $\\angle QPR=\\dfrac12\\angle QIR=90^\\circ-\\dfrac{\\angle A}2=%s$.')}
    k = r.randint(0, 2); nhom = [['BOC', 'BHC', 'BIC', 'HAO', 'HAI'], ['BIC', 'BJC', 'NBC', 'ADB', 'TX'], ['BHC', 'EDF', 'EMF', 'HAO', 'BOC']][k]; W = r.sample(nhom, 3); W.sort(key=nhom.index); 
    for w in W: gan(float(L[w][1]), L[w][2], 1e-6)
    can_ = ''.join(L[w][3] for w in W); gt = []; pts = dict(A=(X, None), B=(Y, None), C=(Z, None)); h = ve(cao=5.2); h.dagiac(X, Y, Z)
    if 'O' in can_ or 'N' in can_: h.tron(O, 1, 'xam')
    if 'O' in can_: gt.append('$O$ là tâm đường tròn ngoại tiếp'); pts['O'] = (O, None); h.doan(X, O); 
    if 'BOC' in W: h.doan(Y, O); h.doan(Z, O)
    if 'H' in can_: gt.append('các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$'); pts.update(D=(D, None), E=(E, None), F=(Fz, None), H=(H, None)); h.doan(X, D); h.doan(Y, E); h.doan(Z, Fz)
    if 'EDF' in W: h.dagiac(D, E, Fz)
    if 'M' in can_: gt.append('$M$ là trung điểm $BC$'); pts['M'] = (M, None); h.doan(E, M); h.doan(Fz, M)
    if 'I' in can_ or 'J' in can_ or 'P' in can_: gt.append('$I$ là tâm đường tròn nội tiếp'); pts['I'] = (I, None); h.doan(X, I); h.doan(Y, I); h.doan(Z, I) if 'BIC' in W or 'BJC' in W else None
    if 'J' in can_: gt.append('$I_a$ là tâm đường tròn bàng tiếp góc $A$'); pts['I_a'] = (J, None); h.doan(Y, J); h.doan(Z, J)
    if 'K' in can_: gt.append('phân giác trong góc $A$ cắt $BC$ tại $K$'); pts['K'] = (K, None); h.doan(X, K)
    if 'N' in can_: gt.append('$N$ là điểm chính giữa cung $BC$ không chứa $A$ của đường tròn ngoại tiếp'); pts['N'] = (N, None); h.doan(X, N); h.doan(Y, N)
    if 'P' in can_: gt.append('đường tròn nội tiếp tiếp xúc $BC$, $CA$, $AB$ tại $P$, $Q$, $R$'); pts.update(P=(D1, None), Q=(E1, None), R=(F1, None)); h.tron(I, abs(D1 - I), 'xam'); h.dagiac(D1, E1, F1)
    h.diem(**pts); return xong('Cho tam giác $ABC$ nhọn có $\\angle B=%d^\\circ$, $\\angle C=%d^\\circ$; %s. Tính %s.' % (B, C, '; '.join(gt), ke([L[w][0] for w in W])), [('Tính $%s$' % L[w][0], ('$\\angle A=%d^\\circ$. ' % A if i == 0 else '') + L[w][4] % dg_(L[w][1])) for i, w in enumerate(W)], h, dap=', '.join('$%s=%s$' % (L[w][0], dg_(L[w][1])) for w in W) + '.', may={'hoi': '; '.join(L[w][0].replace('\\angle ', 'góc ') for w in W) + ' (độ)', 'dap': [str(float(L[w][1])).rstrip('0').rstrip('.') for w in W]})

@dang('hh', 'Góc với đường tròn', 'dt', n=40)
def goctron(r, t):
    r"""$A$, $B$, $C$, $D$ theo thứ tự trên đường tròn:

    - Góc nội tiếp bằng nửa số đo cung bị chắn; góc giữa tiếp tuyến và dây cũng vậy.
    - Góc có đỉnh ở trong ($P=AC\cap BD$): $\angle APB=\dfrac12(\text{sđ}\,AB+\text{sđ}\,CD)$.
    - Góc có đỉnh ở ngoài ($Q=AD\cap BC$): $\angle AQB=\dfrac12|\text{sđ}\,AB-\text{sđ}\,CD|$.
    - Hai tiếp tuyến tại $A$, $C$ cắt nhau tại $T$: $\angle ATC=180^\circ-\text{sđ}\,AC$ (cung nhỏ)."""
    kieu = r.choice(['cung', 'cung', 'cung', 'goc', 'tt', 'tt']); x = [2 * r.randint(15, 75) for _ in range(3)]; w = 360 - sum(x)
    if w < 30 or w > 170: return
    a, b, c = x; d = w; th = 200 + r.randint(0, 40); g0 = [th, th - a, th - a - b, th - a - b - c]; A, B, C, D = [cmath.exp(1j * math.radians(v)) for v in g0]; P = hi.giao(A, C, B, D); g = lambda p, o, q: math.degrees(hi.goc(p, o, q)); apb = F(a + c, 2); gan(g(A, P, B), float(apb)); h = ve(cao=5.2); h.tron(0j, 1)
    if kieu == 'cung':
        if abs(a - c) < 24 or abs(b - d) < 24: return
        Q, S = hi.giao(A, D, B, C), hi.giao(A, B, C, D); q, s = F(abs(a - c), 2), F(abs(b - d), 2); gan(g(A, Q, B), float(q)); gan(g(A, S, D), float(s))
        if max(abs(Q), abs(S)) > 3.6: return
        h.dagiac(A, B, C, D); h.doan(A, C); h.doan(B, D); h.doan(Q, min((A, D), key=lambda z: abs(z - Q))); h.doan(Q, min((B, C), key=lambda z: abs(z - Q))); h.doan(S, min((A, B), key=lambda z: abs(z - S))); h.doan(S, min((C, D), key=lambda z: abs(z - S))); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D, None), P=(P, None), Q=(Q, None), S=(S, None))
        return xong('Trên đường tròn lấy bốn điểm theo thứ tự $A$, $B$, $C$, $D$ sao cho số đo các cung $AB$, $BC$, $CD$ lần lượt là $%d^\\circ$, $%d^\\circ$, $%d^\\circ$. $AC$ cắt $BD$ tại $P$, $AD$ cắt $BC$ tại $Q$, $AB$ cắt $CD$ tại $S$. Tính $\\angle APB$, $\\angle AQB$, $\\angle ASD$.' % (a, b, c), [('Cung còn lại', 'Cung $DA$ có số đo $360^\\circ-%d^\\circ-%d^\\circ-%d^\\circ=%d^\\circ$.' % (a, b, c, d)), ('Góc có đỉnh ở trong', '$\\angle APB=\\dfrac12(%d^\\circ+%d^\\circ)=%s$.' % (a, c, dg_(apb))), ('Góc có đỉnh ở ngoài', '$\\angle AQB=\\dfrac12|%d^\\circ-%d^\\circ|=%s$, $\\angle ASD=\\dfrac12|%d^\\circ-%d^\\circ|=%s$.' % (a, c, dg_(q), d, b, dg_(s)))], h, dap='$\\angle APB=%s$, $\\angle AQB=%s$, $\\angle ASD=%s$.' % (dg_(apb), dg_(q), dg_(s)), may={'hoi': 'APB; AQB; ASD (độ)', 'dap': [str(apb), str(q), str(s)]})
    if kieu == 'goc':
        al, be, ga = a // 2, b // 2, d // 2   # ADB = a/2, BAC = b/2, ABD = d/2
        h.dagiac(A, B, C, D); h.doan(A, C); h.doan(B, D); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D, None), P=(P, None)); de_ = c // 2; gan(g(A, D, B), al); gan(g(B, A, C), be); gan(g(A, B, D), ga); G = [('Bốn góc nội tiếp', '$\\angle ACB=\\angle ADB=%d^\\circ$, $\\angle BDC=\\angle BAC=%d^\\circ$, $\\angle ACD=\\angle ABD=%d^\\circ$. Tổng bốn góc chắn bốn cung bằng $180^\\circ$ nên $\\angle CAD=\\angle CBD=180^\\circ-%d^\\circ-%d^\\circ-%d^\\circ=%d^\\circ$.' % (al, be, ga, al, be, ga, de_)), ('Các góc của tứ giác', '$\\angle BAD=%d^\\circ+%d^\\circ=%d^\\circ$, $\\angle ABC=%d^\\circ+%d^\\circ=%d^\\circ$.' % (be, de_, be + de_, ga, de_, ga + de_)), ('Góc giữa hai đường chéo', '$\\angle APB=180^\\circ-\\angle BAC-\\angle ABD=%d^\\circ$.' % (180 - be - ga))]; assert 180 - be - ga == apb; gan(g(B, A, D), be + de_); gan(g(A, B, C), ga + de_)
        return xong('Cho tứ giác $ABCD$ nội tiếp có $\\angle ADB=%d^\\circ$, $\\angle BAC=%d^\\circ$, $\\angle ABD=%d^\\circ$. Hai đường chéo cắt nhau tại $P$. Tính $\\angle BAD$, $\\angle ABC$ và $\\angle APB$.' % (al, be, ga), G, h, dap='$\\angle BAD=%d^\\circ$, $\\angle ABC=%d^\\circ$, $\\angle APB=%d^\\circ$.' % (be + de_, ga + de_, apb), may={'hoi': 'BAD; ABC; APB (độ)', 'dap': [be + de_, ga + de_, int(apb)]}, thu='$\\angle BCD=%d^\\circ+%d^\\circ=%d^\\circ=180^\\circ-\\angle BAD$.' % (al, ga, al + ga))
    s = a   # tiếp tuyến tại A, B cắt nhau tại T; C thuộc cung lớn
    if a > 140: return
    T = hi.giao(A, A + A * 1j, B, B + B * 1j); gan(g(A, T, B), 180 - a)
    if abs(T) > 3.2: return
    h.dagiac(A, B, C); h.doan(T, A); h.doan(T, B); h.diem(A=(A, None), B=(B, None), C=(C, None), T=(T, None), O=(0j, None)); acb = F(a, 2); cab, abc = F(b, 2), F(c + d, 2); gan(g(C, A, B), float(cab)); gan(g(T, A, C), float(acb + cab))
    return xong('Tam giác $ABC$ nội tiếp đường tròn $(O)$, các tiếp tuyến tại $A$ và $B$ cắt nhau tại $T$. Biết $\\angle ATB=%d^\\circ$, $\\angle CAB=%s$ và $C$ thuộc cung lớn $AB$. Tính $\\angle ACB$, $\\angle TAC$, $\\angle ABC$.' % (180 - a, dg_(cab)), [('Tính $\\angle ACB$', '$TA=TB$ nên $\\angle TAB=\\dfrac{180^\\circ-%d^\\circ}2=%s$. Góc giữa tiếp tuyến và dây: $\\angle ACB=\\angle TAB=%s$.' % (180 - a, dg_(acb), dg_(acb))), ('Tính $\\angle TAC$', '$T$ và $C$ nằm khác phía đối với $AB$ nên $\\angle TAC=\\angle TAB+\\angle CAB=%s$.' % dg_(acb + cab)), ('Tính $\\angle ABC$', '$\\angle ABC=180^\\circ-%s-%s=%s$.' % (dg_(acb), dg_(cab), dg_(abc)))], h, dap='$\\angle ACB=%s$, $\\angle TAC=%s$, $\\angle ABC=%s$.' % (dg_(acb), dg_(acb + cab), dg_(abc)), may={'hoi': 'ACB; TAC; ABC (độ)', 'dap': [str(acb), str(acb + cab), str(abc)]})
