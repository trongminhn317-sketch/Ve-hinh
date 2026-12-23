# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Hình học, phần 3: tỉ số, tỉ số kép, phép biến hình, cộng góc."""
from hinhhoc import *

def tgn(r): return complex(r.uniform(2.2, 7.2), r.uniform(6, 8.2)), 0j, 10 + 0j
def tl(a, b): return '\\dfrac{%s}{%s}' % (a, b)
def bang_(t, u, v): return '%s=%s' % (tl(t, u), ps(v))      # tỉ số = giá trị

@dang('hh', 'Menelaus và Ceva với tỉ số cụ thể', 'dt', n=44)
def menceva(r, t):
    r"""- **Ceva.** $D$, $E$, $F$ thuộc ba cạnh $BC$, $CA$, $AB$; $AD$, $BE$, $CF$ đồng quy khi và chỉ khi $\dfrac{DB}{DC}\cdot\dfrac{EC}{EA}\cdot\dfrac{FA}{FB}=1$.
    - **Menelaus.** Đường thẳng cắt ba đường thẳng $BC$, $CA$, $AB$ tại $D$, $E$, $F$ thì cũng có $\dfrac{DB}{DC}\cdot\dfrac{EC}{EA}\cdot\dfrac{FA}{FB}=1$.
    - Muốn tính tỉ số trên đoạn $AD$ do $BE$ chia: chọn tam giác có cạnh chứa $A$, $D$ (tam giác $ADC$) và cát tuyến là đường thẳng $BE$.
    - Tỉ số diện tích: hai tam giác chung đáy thì tỉ số diện tích bằng tỉ số chiều cao."""
    kieu = r.choice(['ceva', 'ceva', 'giua', 'giua', 'men', 'dt'] if t < .6 else ['men', 'dt', 'routh', 'routh', 'giua']); A, B, C = tgn(r); p, q, u, v = [r.randint(1, 5 if t < .5 else 7) for _ in range(4)]
    if gcd(p, q) > 1 or gcd(u, v) > 1 or p == q == u == v: return
    D = chia_(B, C, p, q); E = chia_(C, A, u, v); h = ve(); h.dagiac(A, B, C); mo = 'Cho tam giác $ABC$. Điểm $D$ thuộc cạnh $BC$, $%s$; điểm $E$ thuộc cạnh $CA$, $%s$. ' % (bang_('DB', 'DC', F(p, q)), bang_('EC', 'EA', F(u, v)))
    if kieu == 'ceva':
        P = hi.giao(A, D, B, E); Fz = hi.giao(C, P, A, B); x, y, z = F(q * v, p * u), F((p + q) * v, p * u), F((u + v) * p, v * q); gan(abs(A - Fz) / abs(Fz - B), float(x)); gan(abs(A - P) / abs(P - D), float(y)); gan(abs(B - P) / abs(P - E), float(z)); h.doan(A, D); h.doan(B, E); h.doan(C, Fz); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D, None), E=(E, None), F=(Fz, None), P=(P, None))
        return xong(mo + '$AD$ cắt $BE$ tại $P$, $CP$ cắt $AB$ tại $F$. Tính $\\dfrac{FA}{FB}$, $\\dfrac{PA}{PD}$, $\\dfrac{PB}{PE}$.', [('Dùng Ceva', '$%s\\cdot %s\\cdot %s=1$ nên $%s=%s$.' % (tl('DB', 'DC'), tl('EC', 'EA'), tl('FA', 'FB'), tl('FA', 'FB'), '%s=%s' % ('%s\\cdot %s' % (ps(F(q, p)), ps(F(v, u))), ps(x)))), ('Tính $\\dfrac{PA}{PD}$', 'Menelaus cho tam giác $ADC$, cát tuyến $B$, $P$, $E$: $\\dfrac{PA}{PD}\\cdot\\dfrac{BD}{BC}\\cdot\\dfrac{EC}{EA}=1$. Suy ra $\\dfrac{PA}{PD}=%s\\cdot %s=%s$.' % (ps(F(p + q, p)), ps(F(v, u)), ps(y))), ('Tính $\\dfrac{PB}{PE}$', 'Menelaus cho tam giác $BEC$, cát tuyến $A$, $P$, $D$: $\\dfrac{PB}{PE}\\cdot\\dfrac{AE}{AC}\\cdot\\dfrac{DC}{DB}=1$. Suy ra $\\dfrac{PB}{PE}=%s\\cdot %s=%s$.' % (ps(F(u + v, v)), ps(F(p, q)), ps(z)))], h, [('\\dfrac{FA}{FB}', x), ('\\dfrac{PA}{PD}', y), ('\\dfrac{PB}{PE}', z)], may={'hoi': 'FA/FB; PA/PD; PB/PE', 'dap': [str(x), str(y), str(z)]}, thu='Phải có $\\dfrac{PA}{PD}=\\dfrac{FA}{FB}+\\dfrac{EA}{EC}$: $%s+%s=%s$, đúng.' % (ps(x), ps(F(v, u)), ps(y)))
    if kieu == 'giua':
        M = chia_(A, D, u, v); E = hi.giao(B, M, A, C); x = F(p * u, (p + q) * v); y = (1 + x) / x * F(p, q); gan(abs(A - E) / abs(E - C), float(x)); gan(abs(B - M) / abs(M - E), float(y)); h.doan(A, D); h.doan(B, E); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D, None), E=(E, None), M=(M, None)); tm = 'trung điểm của $AD$' if u == v else 'điểm thuộc đoạn $AD$, $%s$' % bang_('MA', 'MD', F(u, v)); td_ = 'Gọi $D$ là trung điểm $BC$' if p == q else 'Điểm $D$ thuộc cạnh $BC$, $%s$' % bang_('DB', 'DC', F(p, q))
        return xong('Cho tam giác $ABC$. %s; $M$ là %s. Đường thẳng $BM$ cắt $AC$ tại $E$. Tính $\\dfrac{EA}{EC}$ và $\\dfrac{MB}{ME}$.' % (td_, tm), [('Tính $\\dfrac{EA}{EC}$', 'Menelaus cho tam giác $ADC$, cát tuyến $B$, $M$, $E$: $\\dfrac{EA}{EC}\\cdot\\dfrac{BC}{BD}\\cdot\\dfrac{MD}{MA}=1$. Suy ra $\\dfrac{EA}{EC}=\\dfrac{BD}{BC}\\cdot\\dfrac{MA}{MD}=%s\\cdot %s=%s$.' % (ps(F(p, p + q)), ps(F(u, v)), ps(x))), ('Tính $\\dfrac{MB}{ME}$', 'Menelaus cho tam giác $BEC$, cát tuyến $A$, $M$, $D$: $\\dfrac{MB}{ME}\\cdot\\dfrac{AE}{AC}\\cdot\\dfrac{DC}{DB}=1$, với $\\dfrac{AE}{AC}=%s$. Suy ra $\\dfrac{MB}{ME}=%s\\cdot %s=%s$.' % (ps(x / (1 + x)), ps((1 + x) / x), ps(F(p, q)), ps(y)))], h, [('\\dfrac{EA}{EC}', x), ('\\dfrac{MB}{ME}', y)], may={'hoi': 'EA/EC; MB/ME', 'dap': [str(x), str(y)]})
    if kieu == 'men':
        k = F(q * v, p * u)
        if k == 1 or k > 4 or k < F(1, 4): return
        Fz = hi.giao(D, E, A, B); w = abs(1 - k) / k * F(q, p + q); gan(abs(Fz - A) / abs(Fz - B), float(k)); gan(abs(E - D) / abs(E - Fz), float(w)); h.doan(Fz, max((A, B), key=lambda z: abs(z - Fz))); h.doan(Fz, D if k < 1 else E); h.doan(D, E); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D, None), E=(E, None), F=(Fz, None))
        return xong(mo + 'Đường thẳng $DE$ cắt đường thẳng $AB$ tại $F$. Tính $\\dfrac{FA}{FB}$ và $\\dfrac{ED}{EF}$.', [('Tính $\\dfrac{FA}{FB}$', 'Menelaus cho tam giác $ABC$, cát tuyến $D$, $E$, $F$: $\\dfrac{FA}{FB}\\cdot\\dfrac{DB}{DC}\\cdot\\dfrac{EC}{EA}=1$. Suy ra $\\dfrac{FA}{FB}=%s\\cdot %s=%s$. Vì tỉ số %s nên $F$ nằm trên tia đối của tia $%s$.' % (ps(F(q, p)), ps(F(v, u)), ps(k), 'nhỏ hơn 1' if k < 1 else 'lớn hơn 1', 'AB' if k < 1 else 'BA')), ('Tính $\\dfrac{ED}{EF}$', 'Menelaus cho tam giác $FBD$, cát tuyến $A$, $E$, $C$: $\\dfrac{AF}{AB}\\cdot\\dfrac{CB}{CD}\\cdot\\dfrac{ED}{EF}=1$. Ở đây $\\dfrac{AB}{AF}=\\dfrac{|FB-FA|}{FA}=%s$, $\\dfrac{CD}{CB}=%s$. Suy ra $\\dfrac{ED}{EF}=%s$.' % (ps(abs(1 - k) / k), ps(F(q, p + q)), ps(w)))], h, [('\\dfrac{FA}{FB}', k), ('\\dfrac{ED}{EF}', w)], may={'hoi': 'FA/FB; ED/EF', 'dap': [str(k), str(w)]})
    if kieu == 'dt':
        P = hi.giao(A, D, B, E); n = p * u + (p + q) * v; m = F(r.choice([1, 2, 3])); S = n * m   # S(PBC)/S = PD/AD = pu/n
        a, b = F(p * u) * m, None; y = F((p + q) * v, p * u); z = F((u + v) * p, v * q); b = S / (1 + z); c = S - a - b; T = abs(hi.cheo(B - A, C - A)); gan(abs(hi.cheo(B - P, C - P)) / T, float(a / S)); gan(abs(hi.cheo(C - P, A - P)) / T, float(b / S)); g = a * F(q, p + q) + b * F(u, u + v); gan((abs(hi.cheo(D - P, C - P)) + abs(hi.cheo(E - P, C - P))) / T, float(g / S)); h.dagiac(P, D, C, E, kieu='xam', day=.3, to=True) if False else None; h.to(P, D, C, E, dam=18); h.doan(A, D); h.doan(B, E); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D, None), E=(E, None), P=(P, None))
        return xong(mo + '$AD$ cắt $BE$ tại $P$. Biết diện tích tam giác $ABC$ bằng $%s$. Tính diện tích tam giác $PBC$, tam giác $PCA$ và tứ giác $PDCE$.' % ps(S), [('Hai tỉ số trên $AD$, $BE$', 'Menelaus cho tam giác $ADC$ (cát tuyến $B$, $P$, $E$) và tam giác $BEC$ (cát tuyến $A$, $P$, $D$): $\\dfrac{PA}{PD}=\\dfrac{BC}{BD}\\cdot\\dfrac{EA}{EC}=%s$, $\\dfrac{PB}{PE}=\\dfrac{AC}{AE}\\cdot\\dfrac{DB}{DC}=%s$.' % (ps(y), ps(z))), ('Diện tích hai tam giác', 'Hai tam giác $PBC$, $ABC$ chung đáy $BC$: $\\dfrac{S_{PBC}}{S_{ABC}}=\\dfrac{PD}{AD}=%s$, $S_{PBC}=%s$. Tương tự $\\dfrac{S_{PCA}}{S_{ABC}}=\\dfrac{PE}{BE}=%s$, $S_{PCA}=%s$.' % (ps(a / S), ps(a), ps(b / S), ps(b))), ('Diện tích tứ giác', '$S_{PDCE}=S_{PDC}+S_{PEC}=\\dfrac{DC}{BC}S_{PBC}+\\dfrac{EC}{AC}S_{PCA}=%s\\cdot %s+%s\\cdot %s=%s$.' % (ps(F(q, p + q)), ps(a), ps(F(u, u + v)), ps(b), ps(g)))], h, [('S_{PBC}', a), ('S_{PCA}', b), ('S_{PDCE}', g)], may={'hoi': 'S(PBC); S(PCA); S(PDCE)', 'dap': [str(a), str(b), str(g)]})
    x, y, z = [F(r.randint(1, 5), r.randint(1, 3)) for _ in range(3)]
    if x * y * z == 1: return
    D, E, Fz = B + (C - B) * float(x / (1 + x)), C + (A - C) * float(y / (1 + y)), A + (B - A) * float(z / (1 + z)); R_, P, Q = hi.giao(A, D, B, E), hi.giao(B, E, C, Fz), hi.giao(C, Fz, A, D); s1, s2_, s3 = x / (x * y + x + 1), y / (y * z + y + 1), z / (z * x + z + 1); s = 1 - s1 - s2_ - s3; T = abs(hi.cheo(B - A, C - A)); gan(abs(hi.cheo(Q - P, R_ - P)) / T, float(s), 1e-6); assert s == (x * y * z - 1) ** 2 / ((x * y + x + 1) * (y * z + y + 1) * (z * x + z + 1))
    if s < F(1, 60) or s.denominator > 9000: return
    h.to(P, Q, R_, dam=22); h.doan(A, D); h.doan(B, E); h.doan(C, Fz); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D, None), E=(E, None), F=(Fz, None), P=(P, None), Q=(Q, None), R=(R_, None)); a1 = (x + 1) / x / y
    return xong('Trên các cạnh $BC$, $CA$, $AB$ của tam giác $ABC$ lấy $D$, $E$, $F$ sao cho $%s$, $%s$, $%s$. Các đường thẳng $AD$, $BE$, $CF$ cắt nhau tạo thành tam giác $PQR$ với $P=BE\\cap CF$, $Q=CF\\cap AD$, $R=AD\\cap BE$. Tính $\\dfrac{S_{PQR}}{S_{ABC}}$.' % (bang_('DB', 'DC', x), bang_('EC', 'EA', y), bang_('FA', 'FB', z)), [('Diện tích $ABR$', 'Menelaus cho tam giác $ADC$, cát tuyến $B$, $R$, $E$: $\\dfrac{RA}{RD}=\\dfrac{BC}{BD}\\cdot\\dfrac{EA}{EC}=%s$ nên $\\dfrac{AR}{AD}=%s$. Vậy $\\dfrac{S_{ABR}}{S_{ABC}}=\\dfrac{AR}{AD}\\cdot\\dfrac{BD}{BC}=%s\\cdot %s=%s$.' % (ps(a1), ps(a1 / (1 + a1)), ps(a1 / (1 + a1)), ps(x / (1 + x)), ps(s1))), ('Hai diện tích tương tự', '$\\dfrac{S_{BCP}}{S_{ABC}}=\\dfrac{BP}{BE}\\cdot\\dfrac{CE}{CA}=%s$, $\\dfrac{S_{CAQ}}{S_{ABC}}=\\dfrac{CQ}{CF}\\cdot\\dfrac{AF}{AB}=%s$.' % (ps(s2_), ps(s3))), ('Phần còn lại', '$\\dfrac{S_{PQR}}{S_{ABC}}=1-%s-%s-%s=%s$.' % (ps(s1), ps(s2_), ps(s3), ps(s)))], h, dap='$\\dfrac{S_{PQR}}{S_{ABC}}=%s$.' % ps(s), may={'hoi': 'S(PQR)/S(ABC)', 'dap': [str(s)]}, thu='Định lí Routh với $x=%s$, $y=%s$, $z=%s$: $\\dfrac{(xyz-1)^2}{(xy+x+1)(yz+y+1)(zx+z+1)}=%s$.' % (ps(x), ps(y), ps(z), ps(s)))
def chia_(X, Y, p, q): return X + (Y - X) * (p / (p + q))

def tsk(a, b, c, d): return F(a - c, 1) / F(b - c, 1) / (F(a - d, 1) / F(b - d, 1))
def hv(l, w):   # tỉ số kép của hoán vị w khi (ABCD)=l
    v = {'A': F(0), 'C': None, 'B': None, 'D': None}
    # chọn A=0, B=1, D=vô cực thay bằng số lớn không tiện: lấy D=2, giải C
    a, b, d = F(0), F(1), F(3); k = l * (a - d) / (b - d); c = (a - k * b) / (1 - k) if k != 1 else None
    if c is None: d = F(5); k = l * (a - d) / (b - d); c = (a - k * b) / (1 - k)
    P = {'A': a, 'B': b, 'C': c, 'D': d}; return tsk(*[P[x] for x in w])
def vesoc(h, ds, doan=None):
    """trục số nằm ngang với các điểm (tên, toạ độ)"""
    xs = [float(x) for _, x in ds]; m = (max(xs) - min(xs)) * .08; h.doan(complex(min(xs) - m, 0), complex(max(xs) + m, 0)); h.diem(**{n: (complex(float(x), 0), 90) for n, x in ds}); return h

@dang('hh', 'Tỉ số kép và hàng điểm điều hoà', 'tinh', n=44)
def tisokep(r, t):
    r"""$$(ABCD)=\dfrac{\overline{CA}}{\overline{CB}}:\dfrac{\overline{DA}}{\overline{DB}}.$$

    - Đổi chỗ $A$, $B$ (hoặc $C$, $D$): thành nghịch đảo. Đổi chỗ $B$, $C$ (hoặc $A$, $D$): thành $1$ trừ đi. Đổi đồng thời hai cặp: không đổi.
    - Điều hoà: $(ABCD)=-1$. Gọi $M$ là trung điểm $AB$, $N$ là trung điểm $CD$: $MA^2=\overline{MC}\cdot\overline{MD}$ (Newton), $\overline{CA}\cdot\overline{CB}=\overline{CM}\cdot\overline{CD}$ (Maclaurin).
    - Chùm bốn đường thẳng: cắt bằng một đường thẳng bất kì rồi tính trên đường đó.
    - Chân phân giác trong $D$ và ngoài $E$ của góc $A$: $(BCDE)=-1$."""
    kieu = r.choice(['tinh', 'tim', 'tim', 'pg', 'pg', 'chum', 'chum', 'hv', 'newton'])
    if kieu in ('tinh', 'tim'):
        a, b, c, d = r.sample(range(-8, 13), 4)
        if kieu == 'tinh':
            l = tsk(a, b, c, d); m = tsk(a, c, b, d); assert l + m == 1
            if l.denominator > 60: return
            h = vesoc(ve(rong=8, cao=2), [('A', a), ('B', b), ('C', c), ('D', d)]); return xong('Trên trục số cho $A$, $B$, $C$, $D$ có toạ độ lần lượt là $%d$; $%d$; $%d$; $%d$. Tính $(ABCD)$ và $(ACBD)$.' % (a, b, c, d), [('Tính $(ABCD)$', '$(ABCD)=\\dfrac{\\overline{CA}}{\\overline{CB}}:\\dfrac{\\overline{DA}}{\\overline{DB}}=\\dfrac{%d}{%d}:\\dfrac{%d}{%d}=%s$.' % (a - c, b - c, a - d, b - d, ps(l))), ('Tính $(ACBD)$', 'Đổi chỗ hai điểm giữa: $(ACBD)=1-(ABCD)=%s$.' % ps(m))], h, dap='$(ABCD)=%s$, $(ACBD)=%s$.' % (ps(l), ps(m)), may={'hoi': '(ABCD); (ACBD)', 'dap': [str(l), str(m)]}, thu='Tính trực tiếp $(ACBD)=\\dfrac{\\overline{BA}}{\\overline{BC}}:\\dfrac{\\overline{DA}}{\\overline{DC}}=\\dfrac{%d}{%d}:\\dfrac{%d}{%d}=%s$.' % (a - b, c - b, a - d, c - d, ps(m)))
        l = F(-1) if r.random() < .6 else r.choice([F(2), F(-2), F(1, 2), F(3), F(-3), F(-1, 2), F(4, 3), F(3, 2)]); s = F(a - c, b - c); k = s / l
        if k == 1: return
        x = (a - k * b) / (1 - k)
        if x.denominator > 7 or abs(x) > 40 or x in (a, b, c): return
        assert tsk(a, b, c, x) == l; h = vesoc(ve(rong=8, cao=2), [('A', a), ('B', b), ('C', c), ('D', x)]); return xong('Trên trục số cho $A$, $B$, $C$ có toạ độ lần lượt là $%d$; $%d$; $%d$. Tìm toạ độ điểm $D$ sao cho %s.' % (a, b, c, '$A$, $B$, $C$, $D$ là hàng điểm điều hoà, tức $(ABCD)=-1$' if l == -1 else '$(ABCD)=%s$' % ps(l)), [('Lập phương trình', 'Gọi $x$ là toạ độ $D$. $\\dfrac{\\overline{CA}}{\\overline{CB}}=\\dfrac{%d}{%d}=%s$ nên $\\dfrac{\\overline{DA}}{\\overline{DB}}=\\dfrac{%s-x}{%s-x}=%s$.' % (a - c, b - c, ps(s), so(a), so(b), ps(k))), ('Giải', '$%s-x=%s$, $x=%s$.' % (so(a), ('%s(%s-x)' % ('' if k == 1 else '-' if k == -1 else ps(k), so(b))), ps(x)))], h, dap='$x=%s$.' % ps(x), may={'hoi': 'Toạ độ D', 'dap': [str(x)]}, thu=('Newton: trung điểm $AB$ có toạ độ $%s$, $MA^2=%s$, $\\overline{MC}\\cdot\\overline{MD}=%s\\cdot %s=%s$.' % (ps(F(a + b, 2)), ps(F(a - b, 2) ** 2), ps_(c - F(a + b, 2)), ps_(x - F(a + b, 2)), ps(F(a - b, 2) ** 2))) if l == -1 else None)
    if kieu == 'hv':
        l = r.choice([F(p, q) for p in range(-6, 8) for q in range(1, 6) if gcd(abs(p), q) == 1 and F(p, q) not in (0, 1)]); W = r.sample(['ABDC', 'BACD', 'ACBD', 'DBCA', 'ACDB', 'ADBC', 'ADCB', 'BCAD', 'CDBA', 'BADC', 'CDAB', 'DCBA'], 3); lg = {'ABDC': 'đổi chỗ $C$, $D$: $\\dfrac1{(ABCD)}$', 'BACD': 'đổi chỗ $A$, $B$: $\\dfrac1{(ABCD)}$', 'ACBD': 'đổi chỗ $B$, $C$: $1-(ABCD)$', 'DBCA': 'đổi chỗ $A$, $D$: $1-(ABCD)$', 'ACDB': 'là nghịch đảo của $(ACBD)$, mà $(ACBD)=1-(ABCD)$', 'ADBC': 'bằng $1-(ABDC)$, mà $(ABDC)=\\dfrac1{(ABCD)}$', 'ADCB': 'là nghịch đảo của $(ADBC)$, mà $(ADBC)=1-(ABDC)=1-\\dfrac1{(ABCD)}$', 'BCAD': 'bằng $1-(BACD)$, mà $(BACD)=\\dfrac1{(ABCD)}$', 'CDBA': 'đổi chỗ hai điểm cuối của $(CDAB)=(ABCD)$: $\\dfrac1{(ABCD)}$', 'BADC': 'đổi đồng thời hai cặp nên bằng $(ABCD)$', 'CDAB': 'đổi chỗ hai cặp nên bằng $(ABCD)$', 'DCBA': 'đảo ngược thứ tự nên bằng $(ABCD)$'}; V = [hv(l, w) for w in W]
        if len(set(V)) < 3: return
        return xong('Cho bốn điểm thẳng hàng có $(ABCD)=%s$. Tính $(%s)$, $(%s)$, $(%s)$.' % (ps(l), *W), [('Tính $(%s)$' % w, 'Nhận xét: $(%s)$ %s. Vậy $(%s)=%s$.' % (w, lg[w], w, ps(v))) for w, v in zip(W, V)], None, [('(%s)' % w, v) for w, v in zip(W, V)])
    if kieu == 'newton':
        m, c = r.randint(2, 12), None; c = r.randint(1, m - 1) if r.random() < .8 else None
        if c is None: return
        d = F(m * m, c); assert tsk(-m, m, c, d) == -1; h = vesoc(ve(rong=8, cao=2), [('A', -m), ('B', m), ('M', 0), ('C', c), ('D', d)]); return xong('Cho đoạn thẳng $AB=%d$, điểm $C$ thuộc đoạn $AB$ sao cho $CA=%d$. Điểm $D$ thuộc đường thẳng $AB$ sao cho $(ABCD)=-1$. Tính $DB$ và $CD$.' % (2 * m, m + c), [('Dùng hệ thức Newton', 'Gọi $M$ là trung điểm $AB$: $MA=%d$, $MC=%d$. $MA^2=\\overline{MC}\\cdot\\overline{MD}$ nên $MD=\\dfrac{%d}{%d}=%s$, $D$ cùng phía với $C$ đối với $M$.' % (m, c, m * m, c, ps(d))), ('Kết quả', '$DB=MD-MB=%s$, $CD=MD-MC=%s$.' % (ps(d - m), ps(d - c)))], h, [('DB', d - m), ('CD', d - c)], thu='$\\dfrac{CA}{CB}=\\dfrac{%d}{%d}$, $\\dfrac{DA}{DB}=%s:%s=%s$, bằng nhau.' % (m + c, m - c, ps(d + m), ps(d - m), ps(F(m + c, m - c))))
    if kieu == 'chum':
        m = [F(x) for x in r.sample(range(-5, 7), 4)]; l = tsk(*m)
        if r.random() < .5:
            if l.denominator > 40: return
            h = ve(); L = [complex(1, float(x)) / abs(complex(1, float(x))) for x in m]; [h.doan(-z * .5, z * 1.1) for z in L]; h.diem(O=(0j, -150), a=(L[0] * 1.1, None), b=(L[1] * 1.1, None), c=(L[2] * 1.1, None), d=(L[3] * 1.1, None)); dg = lambda x: 'y=%s' % (mono(x, 'x') if x else '0'); return xong('Cho chùm bốn đường thẳng $a:%s$; $b:%s$; $c:%s$; $d:%s$. Tính tỉ số kép $(abcd)$.' % tuple(dg(x) for x in m), [('Chọn cát tuyến', 'Cắt chùm bằng đường thẳng $x=1$, được $A$, $B$, $C$, $D$ có tung độ lần lượt là $%s$; $%s$; $%s$; $%s$.' % tuple(ps(x) for x in m)), ('Tính', '$(abcd)=(ABCD)=\\dfrac{%s}{%s}:\\dfrac{%s}{%s}=%s$.' % (ps(m[0] - m[2]), ps(m[1] - m[2]), ps(m[0] - m[3]), ps(m[1] - m[3]), ps(l)))], h, dap='$(abcd)=%s$.' % ps(l), may={'hoi': '(abcd)', 'dap': [str(l)]}, thu='Cắt bằng đường thẳng $x=2$, các tung độ đều gấp đôi nên tỉ số kép không đổi.')
        a, b, c = m[:3]; s = F(a - c) / (b - c); k = -s
        if k == 1: return
        x = (a - k * b) / (1 - k)
        if x.denominator > 7: return
        assert tsk(a, b, c, x) == -1; h = ve(); L = [complex(1, float(y)) / abs(complex(1, float(y))) for y in (a, b, c, x)]; [h.doan(-z * .5, z * 1.1, 'dam' if i == 3 else '') for i, z in enumerate(L)]; h.diem(O=(0j, -150), a=(L[0] * 1.1, None), b=(L[1] * 1.1, None), c=(L[2] * 1.1, None), d=(L[3] * 1.1, None)); dg = lambda x: 'y=%s' % (mono(x, 'x') if x else '0')
        return xong('Cho ba đường thẳng $a:%s$; $b:%s$; $c:%s$. Tìm đường thẳng $d$ qua gốc toạ độ sao cho chùm $(abcd)$ điều hoà.' % tuple(dg(y) for y in (a, b, c)), [('Chọn cát tuyến', 'Cắt bằng đường thẳng $x=1$: $A$, $B$, $C$ có tung độ $%s$; $%s$; $%s$. Gọi $m$ là tung độ của $D$, cũng là hệ số góc của $d$.' % (ps(a), ps(b), ps(c))), ('Lập phương trình', '$\\dfrac{\\overline{CA}}{\\overline{CB}}=%s$ nên $\\dfrac{\\overline{DA}}{\\overline{DB}}=\\dfrac{%s-m}{%s-m}=%s$. Giải ra $m=%s$.' % (ps(s), ps(a), ps(b), ps(k), ps(x)))], h, dap='$d:%s$.' % dg(x), may={'hoi': 'Hệ số góc của d', 'dap': [str(x)]}, thu='$(ABCD)=\\dfrac{%s}{%s}:\\left(%s\\right)=-1$.' % (ps(a - c), ps(b - c), '%s:%s' % (ps_(a - x), ps_(b - x))))
    from_ = None; a, b, c = r.randint(3, 14), r.randint(2, 14), r.randint(2, 14)   # phân giác
    if b == c or not abs(b - c) < a < b + c: return
    BD, BE = F(a * c, b + c), F(a * c, abs(b - c)); A, B, C = tg_canh(a, b, c); s = 1 if c > b else -1; Dz = complex(float(BD), 0); Ez = complex(float(BE) * s, 0)
    if abs(Ez) > 3.2 * a: return
    gan(abs(A - B) / abs(A - C), abs(Ez - B) / abs(Ez - C)); gan(hi.tich(A - Dz, A - Ez), 0); DE = abs(BE * s - BD); M = F(a, 2); assert (BD - M) * (BE * s - M) == M * M; h = ve(rong=7.4); h.dagiac(A, B, C); h.doan(A, Dz); h.doan(A, Ez, 'dut'); h.doan(min((B, C), key=lambda z: abs(z - Ez)), Ez); h.tron((Dz + Ez) / 2, abs(Dz - Ez) / 2, 'xam'); h.diem(A=(A, 95), B=(B, None), C=(C, None), D=(Dz, None), E=(Ez, None))
    return xong('Cho tam giác $ABC$ có $BC=%d$, $CA=%d$, $AB=%d$. Phân giác trong và phân giác ngoài của góc $A$ cắt đường thẳng $BC$ tại $D$ và $E$. Tính $BD$, $BE$, $DE$ và bán kính đường tròn ngoại tiếp tam giác $ADE$.' % (a, b, c), [('Tính $BD$', '$\\dfrac{DB}{DC}=\\dfrac{AB}{AC}=\\dfrac{%d}{%d}$, $BD=\\dfrac{%d}{%d}\\cdot %d=%s$.' % (c, b, c, b + c, a, ps(BD))), ('Tính $BE$', '$\\dfrac{EB}{EC}=\\dfrac{%d}{%d}$ và $|EB-EC|=BC=%d$ nên $BE=\\dfrac{%d}{%d}\\cdot %d=%s$; $E$ nằm ngoài đoạn $BC$, về phía $%s$.' % (c, b, a, c, abs(b - c), a, ps(BE), 'C' if s > 0 else 'B')), ('Tính $DE$ và bán kính', '$DE=%s$. Hai phân giác vuông góc nên $\\angle DAE=90^\\circ$, bán kính bằng $\\dfrac{DE}2=%s$ (đường tròn Apollonius).' % (ps(DE), ps(DE / 2)))], h, [('BD', BD), ('BE', BE), ('DE', DE), ('R', DE / 2)], thu='$(BCDE)=-1$: với $M$ là trung điểm $BC$, $\\overline{MD}\\cdot\\overline{ME}=%s=MB^2$.' % ps(M * M))

@dang('hh', 'Tâm vị tự và tiếp tuyến chung', 'dt', n=40)
def vitu(r, t):
    r"""- Phép vị tự $V_{(S,k)}$: $\overrightarrow{SM'}=k\overrightarrow{SM}$. Biến đường tròn $(I,R)$ thành $(I',|k|R)$ với $\overrightarrow{SI'}=k\overrightarrow{SI}$; biến đường thẳng thành đường thẳng song song hoặc trùng.
    - Hai đường tròn $(I,R_1)$, $(J,R_2)$, $R_1\ne R_2$: tâm vị tự ngoài $S=\dfrac{R_1J-R_2I}{R_1-R_2}$, tâm vị tự trong $S'=\dfrac{R_1J+R_2I}{R_1+R_2}$, và $(IJSS')=-1$.
    - Tiếp tuyến chung ngoài đi qua $S$, tiếp tuyến chung trong đi qua $S'$. Độ dài: $\sqrt{d^2-(R_1-R_2)^2}$ và $\sqrt{d^2-(R_1+R_2)^2}$ với $d=IJ$."""
    kieu = r.choice(['tam', 'tam', 'dodai', 'anh', 'anhd', 'pt', 'pt'])
    if kieu in ('tam', 'dodai'):
        I, J = (r.randint(-6, 6), r.randint(-6, 6)), (r.randint(-6, 8), r.randint(-6, 8)); R1, R2 = r.randint(1, 6), r.randint(1, 6); d2 = kc2(I, J)
        if R1 == R2 or d2 <= (R1 + R2) ** 2: return
        if R1 < R2: I, J, R1, R2 = J, I, R2, R1
        S = tuple(F(R1 * J[i] - R2 * I[i], R1 - R2) for i in (0, 1)); T = tuple(F(R1 * J[i] + R2 * I[i], R1 + R2) for i in (0, 1)); Iz, Jz, Sz, Tz = map(z_, (I, J, S, T))
        if abs(Sz - Iz) > 26 or S[0].denominator > 5: return
        gan(abs(Sz - Iz) * R2, abs(Sz - Jz) * R1); h = ve(rong=7.4, cao=4.8); h.tron(Iz, R1); h.tron(Jz, R2); h.doan(Iz, Sz, 'dut')
        if kieu == 'tam':
            for T_ in hi.tieptuyen(Sz, Iz, R1): h.doan(Sz, T_)
            for P in hi.tieptuyen(Tz, Iz, R1): h.doan(P, hi.chan(Jz, P, Tz), 'xam')
            h.diem(I=(Iz, None), J=(Jz, None), S=(Sz, None), T=(Tz, None)); return xong('Cho đường tròn tâm $I%s$ bán kính $%d$ và đường tròn tâm $J%s$ bán kính $%d$. Tìm tâm vị tự ngoài $S$ và tâm vị tự trong $T$ của hai đường tròn.' % (td(I), R1, td(J), R2), [('Tâm vị tự ngoài', '$\\overrightarrow{SJ}=%s\\overrightarrow{SI}$ nên $S=\\dfrac{%sJ-%sI}{%d}=%s$.' % (ps(F(R2, R1)), R1 if R1 > 1 else '', R2 if R2 > 1 else '', R1 - R2, td(S)) if R1 - R2 > 1 else '$\\overrightarrow{SJ}=%s\\overrightarrow{SI}$ nên $S=%sJ-%sI=%s$.' % (ps(F(R2, R1)), R1 if R1 > 1 else '', R2 if R2 > 1 else '', td(S))), ('Tâm vị tự trong', '$\\overrightarrow{TJ}=-%s\\overrightarrow{TI}$ nên $T=\\dfrac{%sJ+%sI}{%d}=%s$.' % (ps(F(R2, R1)), R1 if R1 > 1 else '', R2 if R2 > 1 else '', R1 + R2, td(T)))], h, dap='$S%s$, $T%s$.' % (td(S), td(T)), may={'hoi': 'S; T', 'dap': [mtd(S), mtd(T)]}, thu='$\\dfrac{SI}{SJ}=\\dfrac{TI}{TJ}=\\dfrac{%d}{%d}$: $SI^2=%s$, $SJ^2=%s$, $TI^2=%s$, $TJ^2=%s$.' % (R1, R2, *[ps(x) for x in (kc2(S, I), kc2(S, J), kc2(T, I), kc2(T, J))]))
        a, b = d2 - (R1 - R2) ** 2, d2 - (R1 + R2) ** 2; n = (Jz - Iz) / abs(Jz - Iz); co = (R1 - R2) / abs(Jz - Iz); w = n * complex(co, math.sqrt(1 - co * co)); A_, B_ = Iz + R1 * w, Jz + R2 * w; gan(abs(A_ - B_) ** 2, float(a)); co = (R1 + R2) / abs(Jz - Iz); w = n * complex(co, -math.sqrt(1 - co * co)); C_, D_ = Iz + R1 * w, Jz - R2 * w; gan(abs(C_ - D_) ** 2, float(b)); h = ve(rong=7, cao=4.8); h.tron(Iz, R1); h.tron(Jz, R2); h.doan(Iz, Jz, 'dut'); h.doan(A_, B_); h.doan(C_, D_); h.doan(Iz, A_, 'xam'); h.doan(Jz, B_, 'xam'); h.diem(I=(Iz, None), J=(Jz, None), A=(A_, None), B=(B_, None), C=(C_, None), D=(D_, None))
        return xong('Cho đường tròn tâm $I%s$ bán kính $%d$ và đường tròn tâm $J%s$ bán kính $%d$. Tính độ dài tiếp tuyến chung ngoài $AB$ và tiếp tuyến chung trong $CD$.' % (td(I), R1, td(J), R2), [('Khoảng cách tâm', '$IJ^2=%s>%d=(%d+%d)^2$ nên hai đường tròn ngoài nhau.' % (ps(d2), (R1 + R2) ** 2, R1, R2)), ('Tiếp tuyến chung ngoài', 'Kẻ $JK\\perp IA$ thì $JK=AB$, $IK=%d$. $AB=\\sqrt{%s-%d}=%s$.' % (R1 - R2, ps(d2), (R1 - R2) ** 2, cn(a))), ('Tiếp tuyến chung trong', 'Kẻ $JL\\perp IC$ thì $JL=CD$, $IL=%d$. $CD=\\sqrt{%s-%d}=%s$.' % (R1 + R2, ps(d2), (R1 + R2) ** 2, cn(b)))], h, [('AB', ct(a)), ('CD', ct(b))])
    S = (r.randint(-4, 4), r.randint(-4, 4)); k = r.choice([F(2), F(-1), F(-2), F(3), F(1, 2), F(-1, 2), F(3, 2), F(-3, 2), F(-3)]); vt_ = lambda P: tuple(S[i] + k * (P[i] - S[i]) for i in (0, 1))
    if kieu == 'anh':
        I = (r.randint(-6, 6), r.randint(-6, 6)); R2 = r.choice([1, 2, 4, 5, 8, 9, 10, 13, 16]); I1 = vt_(I); R12 = k * k * R2
        if I == S: return
        Iz, I1z, Sz = z_(I), z_(I1), z_(S); h = ve(rong=7, cao=4.8); h.tron(Iz, math.sqrt(R2)); h.tron(I1z, math.sqrt(R12), 'dam'); h.doan(Sz, Iz if k > 0 and k < 1 else I1z, 'dut')
        if k < 0: h.doan(Sz, Iz, 'dut')
        w = complex(math.cos(1.1), math.sin(1.1)); M = Iz + math.sqrt(R2) * w; M1 = Sz + float(k) * (M - Sz); h.doan(Iz, M); h.doan(I1z, M1); h.doan(M, M1, 'xam'); h.diem(I=(Iz, None), S=(Sz, None), **{"I'": (I1z, None)}); return xong('Tìm ảnh của đường tròn $(C):\\ %s$ qua phép vị tự tâm $S%s$ tỉ số $%s$.' % (tdtr(I, R2), td(S), ps(k)), [('Ảnh của tâm', '$(C)$ có tâm $I%s$, bán kính $%s$. $\\overrightarrow{SI\'}=%s\\overrightarrow{SI}=%s$ nên $I\'%s$.' % (td(I), cn(R2), '-' if k == -1 else ps(k), td(tru2(I1, S)), td(I1))), ('Bán kính', '$R\'=|k|R=%s\\cdot %s=%s$, $R\'^2=%s$.' % (ps(abs(k)), cn(R2), cn(R12), ps(R12)))], h, dap='$%s$.' % tdtr(I1, R12), may={'hoi': "Tâm; R'^2", 'dap': [mtd(I1), str(R12)]})
    if kieu == 'anhd':
        a, b = r.choice([(1, 1), (1, -1), (2, 1), (1, 2), (3, 1), (2, -3), (3, -2), (1, -2), (3, 4)]); c = r.randint(-9, 9); d = gon(a, b, c); w = d[0] * S[0] + d[1] * S[1] + d[2]; e = gon(d[0], d[1], k * w - d[0] * S[0] - d[1] * S[1])
        if w == 0: return
        M0 = next(((F(x), F(-d[2] - d[0] * x, d[1])) for x in (0, 1, -1, 2, -2, 3, -3, 4, -4) if (d[2] + d[0] * x) % d[1] == 0), None)
        if M0 is None: return
        M1 = vt_(M0); M2 = (M0[0] + d[1], M0[1] - d[0]); assert all(e[0] * P[0] + e[1] * P[1] + e[2] == 0 for P in (M1, vt_(M2))); Z = [z_(S), z_(M0), z_(M1)]; h = ve(rong=6.4, cao=4.8); truc(h, Z); q = z_((-d[1], d[0])); q = q / abs(q) * max(abs(Z[1] - Z[2]), 3) * .6; h.doan(Z[1] - q, Z[1] + q); h.doan(Z[2] - q, Z[2] + q, 'dam'); h.doan(Z[0], Z[2] if abs(k) > 1 else Z[1], 'dut'); 
        if k < 0: h.doan(Z[1], Z[2], 'dut')
        h.diem(S=(Z[0], None), M=(Z[1], None), **{"M'": (Z[2], None)}); return xong('Tìm ảnh của đường thẳng $d:\\ %s$ qua phép vị tự tâm $S%s$ tỉ số $%s$.' % (tdt(d), td(S), ps(k)), [('Lấy một điểm', '$M%s\\in d$. $\\overrightarrow{SM\'}=%s\\overrightarrow{SM}$ nên $M\'=%s$.' % (td(M0), '-' if k == -1 else ps(k), td(M1))), ('Viết phương trình', 'Ảnh $d\'$ song song hoặc trùng với $d$ và đi qua $M\'$: $%s$.' % tdt(e))], h, dap='$%s$.' % tdt(e), may={'hoi': 'Phương trình ảnh', 'dap': [tdt(e)]}, thu='Lấy thêm $N%s\\in d$: ảnh là $N\'%s$, thay vào phương trình của $d\'$ thấy đúng.' % (td(M2), td(vt_(M2))))
    n3 = r.choice([(3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17)]); s_, c_, hh_ = n3; g = [x for x in range(1, 5)]; m, n = r.sample(g, 2) if hh_ == 5 else r.sample([1, 2, 3], 2)   # SI = hh*m, R1 = s*m
    if m < n: m, n = n, m
    ng_ = r.random() < .5; ch = r.choice([1, -1]); vec = (ch, 0) if ng_ else (0, ch); I, J = tuple(S[i] + hh_ * m * vec[i] for i in (0, 1)), tuple(S[i] + hh_ * n * vec[i] for i in (0, 1)); R1, R2 = s_ * m, s_ * n
    L = [gon(s_, c_, -(s_ * S[0] + c_ * S[1])), gon(s_, -c_, -(s_ * S[0] - c_ * S[1]))] if ng_ else [gon(c_, s_, -(c_ * S[0] + s_ * S[1])), gon(c_, -s_, -(c_ * S[0] - s_ * S[1]))]
    for x in L:
        for P, R in ((I, R1), (J, R2)): assert F((x[0] * P[0] + x[1] * P[1] + x[2]) ** 2, x[0] ** 2 + x[1] ** 2) == R * R
    Iz, Jz, Sz = z_(I), z_(J), z_(S); h = ve(rong=7, cao=5); h.tron(Iz, R1); h.tron(Jz, R2); [h.doan(Sz, T_ + (T_ - Sz) * .25) for T_ in hi.tieptuyen(Sz, Iz, R1)]; h.doan(Sz, Iz, 'dut'); h.diem(I=(Iz, None), J=(Jz, None), S=(Sz, None)); ax = gon(0, 1, -S[1]) if ng_ else gon(1, 0, -S[0])
    return xong('Viết phương trình các tiếp tuyến chung ngoài của đường tròn tâm $I%s$ bán kính $%d$ và đường tròn tâm $J%s$ bán kính $%d$.' % (td(I), R1, td(J), R2), [('Tâm vị tự ngoài', '$\\dfrac{SI}{SJ}=\\dfrac{%d}{%d}$ nên $S=\\dfrac{%dJ-%dI}{%d}=%s$. Hai tiếp tuyến chung ngoài đi qua $S$.' % (R1, R2, R1, R2, R1 - R2, td(S))), ('Tiếp tuyến qua $S$', 'Đường thẳng $a(x%s)+b(y%s)=0$ tiếp xúc $(I)$ khi $\\dfrac{%d|%s|}{\\sqrt{a^2+b^2}}=%d$, tức $%d%s^2=%d(a^2+b^2)$, $%d%s^2=%d%s^2$, $%s$.' % (cong(-S[0]) if S[0] else '', cong(-S[1]) if S[1] else '', hh_ * m, 'a' if ng_ else 'b', R1, hh_ ** 2, 'a' if ng_ else 'b', s_ ** 2, c_ ** 2, 'a' if ng_ else 'b', s_ ** 2, 'b' if ng_ else 'a', ('\\dfrac ab=\\pm\\dfrac{%d}{%d}' if ng_ else '\\dfrac ba=\\pm\\dfrac{%d}{%d}') % (s_, c_))), ('Kết quả', '$%s$ và $%s$.' % (tdt(L[0]), tdt(L[1])))], h, dap='$%s$ và $%s$.' % (tdt(L[0]), tdt(L[1])), may={'hoi': 'Hai phương trình', 'dap': [tdt(x) for x in L]}, thu='Khoảng cách từ $J$ đến hai đường thẳng này đều bằng $%d$.' % R2)

@dang('hh', 'Phép nghịch đảo', 'tinh+', n=40)
def nghichdao_(r, t):
    r"""Phép nghịch đảo tâm $O$, phương tích $k$: $\overline{OM}\cdot\overline{OM'}=k$, $M'$ thuộc đường thẳng $OM$.

    - $A'B'=\dfrac{|k|\cdot AB}{OA\cdot OB}$.
    - Đường thẳng qua $O$ biến thành chính nó. Đường thẳng $d$ không qua $O$ biến thành đường tròn qua $O$ có đường kính $OH'$, với $H$ là hình chiếu của $O$ trên $d$.
    - Đường tròn qua $O$ biến thành đường thẳng vuông góc với $OI$.
    - Đường tròn $(I,R)$ không qua $O$ biến thành đường tròn: đó là ảnh của $(I,R)$ qua phép vị tự tâm $O$ tỉ số $\dfrac kp$ với $p=OI^2-R^2$, bán kính $\dfrac{|k|R}{|p|}$."""
    kieu = r.choice(['diem', 'dt', 'dt', 'tron', 'tron', 'tronO', 'dodai']); O = (0, 0); k = r.choice([4, 9, 16, 25, 5, 10, 20, 12, 8, 1, 6]); rk = math.sqrt(k); nd = lambda P: tuple(F(k * x) / kc2(P, O) for x in P)
    if kieu == 'diem':
        A, B = (r.randint(-6, 6), r.randint(-6, 6)), (r.randint(-6, 6), r.randint(-6, 6))
        if O in (A, B) or s2(O, A, B) == 0: return
        A1, B1 = nd(A), nd(B)
        if max(A1[0].denominator, B1[0].denominator, A1[1].denominator, B1[1].denominator) > 13: return
        q = kc2(A1, B1); assert q == F(k * k * kc2(A, B)) / (kc2(A, O) * kc2(B, O)); Z = [z_(P) for P in (A, B, A1, B1)]; h = ve(); h.tron(0j, rk, 'dut'); h.doan(0j, max(Z[0], Z[2], key=abs)); h.doan(0j, max(Z[1], Z[3], key=abs)); h.doan(Z[0], Z[1]); h.doan(Z[2], Z[3]); h.diem(O=(0j, None), A=(Z[0], None), B=(Z[1], None), **{"A'": (Z[2], None), "B'": (Z[3], None)})
        return xong('Phép nghịch đảo tâm $O(0;0)$, phương tích $%d$ biến $A%s$, $B%s$ thành $A\'$, $B\'$. Tìm toạ độ $A\'$, $B\'$ và tính $A\'B\'$.' % (k, td(A), td(B)), [('Tìm $A\'$, $B\'$', '$\\overrightarrow{OA\'}=\\dfrac{%d}{OA^2}\\overrightarrow{OA}=%s\\overrightarrow{OA}$ nên $A\'%s$; $\\overrightarrow{OB\'}=%s\\overrightarrow{OB}$ nên $B\'%s$.' % (k, ps(F(k) / kc2(A, O)), td(A1), ps(F(k) / kc2(B, O)), td(B1))), ('Tính $A\'B\'$', '$A\'B\'=\\dfrac{%d\\cdot AB}{OA\\cdot OB}=\\dfrac{%d\\cdot %s}{%s\\cdot %s}=%s$.' % (k, k, cn(kc2(A, B)), cn(kc2(A, O)), cn(kc2(B, O)), cn(q)))], h, dap='$A\'%s$, $B\'%s$, $A\'B\'=%s$.' % (td(A1), td(B1), cn(q)), may={'hoi': "A'; B'; A'B'", 'dap': [mtd(A1), mtd(B1), mcn(q)]}, thu='Tính trực tiếp từ toạ độ: $A\'B\'^2=%s$.' % ps(q))
    if kieu == 'dt':
        a, b = r.choice([(1, 0), (0, 1), (1, 1), (1, -1), (2, 1), (1, 2), (1, -2), (2, -1), (3, 4), (3, -4), (1, 3), (3, 1), (1, -3)]); c = r.choice([x for x in range(-12, 13) if x]); d = gon(a, b, c); I = (F(-k * d[0], 2 * d[2]), F(-k * d[1], 2 * d[2])); R2 = kc2(I, O)   # x^2+y^2 + (k/c)(ax+by) = 0
        if max(I[0].denominator, I[1].denominator) > 6 or R2 > 80: return
        H = chanv(O, d); H1 = nd(H); assert H1 == (2 * I[0], 2 * I[1]); n = math.hypot(*d[:2]); q = z_((-d[1], d[0])) / n; w = max(math.sqrt(R2), rk) * 1.15; h = ve(); h.tron(0j, rk, 'dut'); h.tron(z_(I), math.sqrt(R2), 'dam'); h.doan(z_(H) - q * w, z_(H) + q * w); h.doan(0j, max(z_(H), z_(H1), key=abs), 'xam'); h.vg(0j, z_(H), z_(H) + q); h.diem(O=(0j, None), H=(z_(H), None), **{"H'": (z_(H1), None)}) if abs(z_(H) - z_(H1)) > .2 else h.diem(O=(0j, None), H=(z_(H), None))
        return xong('Tìm ảnh của đường thẳng $d:\\ %s$ qua phép nghịch đảo tâm $O(0;0)$, phương tích $%d$.' % (tdt(d), k), [('Hình chiếu của $O$', 'Hình chiếu của $O$ trên $d$ là $H%s$, $OH^2=%s$.' % (td(H), ps(kc2(H, O)))), ('Ảnh của $H$', '$\\overrightarrow{OH\'}=\\dfrac{%d}{OH^2}\\overrightarrow{OH}$ nên $H\'%s$.' % (k, td(H1))), ('Kết luận', 'Ảnh của $d$ là đường tròn đường kính $OH\'$ (bỏ $O$): tâm $%s$, $%s$.' % (td(I), ttq(I, R2)))], h, dap='Đường tròn $%s$ (trừ điểm $O$).' % ttq(I, R2), may={'hoi': 'Tâm; bán kính', 'dap': [mtd(I), mcn(R2)]}, thu=thu_dt(d, nd, I, R2))
    if kieu == 'tron':
        I = (r.randint(-6, 6), r.randint(-6, 6)); R2 = r.choice([1, 2, 4, 5, 9, 10, 8, 13, 16, 3]); p = kc2(I, O) - R2
        if p == 0 or I == O: return
        g = F(k) / p; I1 = (g * I[0], g * I[1]); R12 = g * g * R2
        if max(I1[0].denominator, I1[1].denominator) > 6 or R12 > 90 or R12 < F(1, 6): return
        for u in ((3, 4, 5), (-3, 4, 5), (5, -12, 13)): M = tuple(x / 1 for x in (float(I[0]) + math.sqrt(R2) * u[0] / u[2], float(I[1]) + math.sqrt(R2) * u[1] / u[2])); q = k / (M[0] ** 2 + M[1] ** 2); gan(math.hypot(q * M[0] - float(I1[0]), q * M[1] - float(I1[1])), math.sqrt(R12))
        h = ve(rong=6.4); h.tron(0j, rk, 'dut'); h.tron(z_(I), math.sqrt(R2)); h.tron(z_(I1), math.sqrt(R12), 'dam'); h.doan(0j, z_(I), 'xam'); h.doan(0j, z_(I1), 'xam'); h.diem(O=(0j, None), I=(z_(I), None), J=(z_(I1), None)) if abs(z_(I) - z_(I1)) > .2 else h.diem(O=(0j, None), I=(z_(I), None))
        return xong('Tìm ảnh của đường tròn $(C):\\ %s$ qua phép nghịch đảo tâm $O(0;0)$, phương tích $%d$.' % (tdtr(I, R2), k), [('Phương tích của $O$', '$p=OI^2-R^2=%s-%d=%s\\ne 0$ nên $(C)$ không qua $O$, ảnh là đường tròn.' % (ps(kc2(I, O)), R2, ps(p))), ('Dùng phép vị tự', 'Đường thẳng $OM$ cắt lại $(C)$ tại $N$: $\\overline{OM}\\cdot\\overline{ON}=%s$, $\\overline{OM}\\cdot\\overline{OM\'}=%d$ nên $\\overrightarrow{OM\'}=%s\\overrightarrow{ON}$. Ảnh của $(C)$ là ảnh của $(C)$ qua phép vị tự tâm $O$ tỉ số $%s$.' % (ps(p), k, '' if g == 1 else '-' if g == -1 else ps(g), ps(g))), ('Kết quả', 'Tâm $J%s$, bán kính $%s\\cdot %s=%s$.' % (td(I1), ps(abs(g)), cn(R2), cn(R12)))], h, dap='$%s$.' % tdtr(I1, R12), may={'hoi': 'Tâm; bán kính', 'dap': [mtd(I1), mcn(R12)]})
    if kieu == 'tronO':
        I = (r.randint(-5, 5), r.randint(-5, 5)); R2 = kc2(I, O)
        if I == O or R2 > 34: return
        d = gon(2 * I[0], 2 * I[1], -k); H = chanv(O, d); D_ = (2 * I[0], 2 * I[1]); assert nd(D_) == H; n = math.hypot(*d[:2]); q = z_((-d[1], d[0])) / n * max(math.sqrt(R2), rk) * 1.15; h = ve(); h.tron(0j, rk, 'dut'); h.tron(z_(I), math.sqrt(R2)); h.doan(z_(H) - q, z_(H) + q, 'dam'); h.doan(0j, max(z_(D_), z_(H), key=abs), 'xam'); h.vg(0j, z_(H), z_(H) + q); h.diem(O=(0j, None), I=(z_(I), None), D=(z_(D_), None), **{"D'": (z_(H), None)}) if min(abs(z_(H) - z_(D_)), abs(z_(H) - z_(I))) > .3 else h.diem(O=(0j, None), I=(z_(I), None))
        return xong('Tìm ảnh của đường tròn $(C):\\ %s$ qua phép nghịch đảo tâm $O(0;0)$, phương tích $%d$.' % (ttq(I, R2), k), [('Nhận xét', '$O\\in(C)$ nên ảnh của $(C)$ (bỏ $O$) là một đường thẳng vuông góc với $OI$. $(C)$ có tâm $I%s$, đường kính $OD$ với $D%s$.' % (td(I), td(D_))), ('Ảnh của $D$', '$\\overrightarrow{OD\'}=\\dfrac{%d}{OD^2}\\overrightarrow{OD}=%s$ nên $D\'%s$.' % (k, td(H), td(H))), ('Kết quả', 'Đường thẳng qua $D\'$ nhận $%s$ làm vectơ pháp tuyến: $%s$.' % (td(I), tdt(d)))], h, dap='Đường thẳng $%s$.' % tdt(d), may={'hoi': 'Phương trình ảnh', 'dap': [tdt(d)]}, thu='Nếu $M(x;y)\\in(C)$, $M\'=\\dfrac{%d}{x^2+y^2}(x;y)$, thay vào phương trình đường thẳng rồi quy đồng thì được lại phương trình $(C)$.' % k)
    # độ dài: OA, OB, góc
    a, b = r.randint(2, 9), r.randint(2, 9); g = r.choice([60, 90, 120]); A, B = complex(a, 0), b * cmath.exp(1j * math.radians(g)); q = F(a * a + b * b - {60: 1, 90: 0, 120: -1}[g] * a * b); A1, B1 = A * k / a ** 2, B * k / b ** 2; q1 = q * k * k / (a * a * b * b); gan(abs(A1 - B1) ** 2, float(q1))
    if a == b: return
    h = ve(); h.tron(0j, rk, 'dut'); h.doan(0j, max(A, A1, key=abs)); h.doan(0j, max(B, B1, key=abs)); h.doan(A, B); h.doan(A1, B1); h.diem(O=(0j, None), A=(A, None), B=(B, None), **{"A'": (A1, None), "B'": (B1, None)}); return xong('Cho $OA=%d$, $OB=%d$, $\\angle AOB=%d^\\circ$. Phép nghịch đảo tâm $O$, phương tích $%d$ biến $A$, $B$ thành $A\'$, $B\'$. Tính $AB$, $A\'B\'$ và chứng tỏ $A$, $B$, $B\'$, $A\'$ đồng viên%s.' % (a, b, g, k, ''), [('Tính $AB$', '$AB^2=%d+%d-2\\cdot %d\\cdot %d\\cos %d^\\circ=%s$, $AB=%s$.' % (a * a, b * b, a, b, g, ps(q), cn(q))), ('Hai tam giác đồng dạng', '$OA\\cdot OA\'=OB\\cdot OB\'=%d$ nên $\\triangle OAB\\sim\\triangle OB\'A\'$. Do đó $\\angle OAB=\\angle OB\'A\'$ và $A$, $B$, $B\'$, $A\'$ đồng viên.' % k), ('Tính $A\'B\'$', '$\\dfrac{A\'B\'}{AB}=\\dfrac{OB\'}{OA}=\\dfrac{%d}{OA\\cdot OB}=%s$ nên $A\'B\'=%s$.' % (k, ps(F(k, a * b)), cn(q1)))], h, [('AB', ct(q)), ("A'B'", ct(q1))])
def thu_dt(d, nd, I, R2):
    for x in range(-6, 7):
        if d[1] and (d[2] + d[0] * x) % d[1] == 0 or not d[1] and d[2] % d[0] == 0:
            M = (F(x), F(-d[2] - d[0] * x, d[1])) if d[1] else (F(-d[2], d[0]), F(x)); M1 = nd(M); assert kc2(M1, I) == R2
            if M1[0].denominator < 40: return '$M%s\\in d$ có ảnh $M\'%s$, khoảng cách bình phương từ $M\'$ đến tâm bằng $%s=R^2$.' % (td(M), td(M1), ps(R2))
    return None
def ttq(I, R2):
    a, b, c = -2 * F(I[0]), -2 * F(I[1]), kc2(I, (0, 0)) - R2; return 'x^2+y^2' + ''.join('' if x == 0 else ('+' if x > 0 else '') + mono(x, v) for x, v in ((a, 'x'), (b, 'y'), (c, ''))) + '=0'
