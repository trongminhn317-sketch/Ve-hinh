# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Hình học, phần 1: tính toán trong tam giác và tứ giác nội tiếp."""
from hinhhoc import *

def bacanh(r, lo=3, hi=20):
    while True:
        a, b, c = [r.randint(lo, hi) for _ in range(3)]
        if a + b > c and b + c > a and c + a > b: return a, b, c
def heron(a, b, c):
    """16S^2, rồi S = c*sqrt(m)"""
    K = (a + b + c) * (-a + b + c) * (a - b + c) * (a + b - c); k, m = can2(K); return K, F(k, 4), m
def hinhtg(a, b, c, **k):
    A, B, C = tg_canh(a, b, c); h = ve(**k); h.dagiac(A, B, C); return h, A, B, C

@dang('hh', 'Tam giác biết ba cạnh', 'dt', n=44)
def bacanh_(r, t):
    r"""Kí hiệu $BC=a$, $CA=b$, $AB=c$, $p=\dfrac{a+b+c}2$.

    - Góc: $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$. Góc lớn nhất đối diện cạnh lớn nhất.
    - Diện tích (Heron): $S=\sqrt{p(p-a)(p-b)(p-c)}$. Suy ra $r=\dfrac Sp$, $R=\dfrac{abc}{4S}$, $h_a=\dfrac{2S}a$.
    - Trung tuyến: $m_a^2=\dfrac{2b^2+2c^2-a^2}4$.
    - Phân giác trong $AD$: $BD=\dfrac{ac}{b+c}$, $DC=\dfrac{ab}{b+c}$, $AD^2=bc-BD\cdot DC$."""
    kieu = r.choice(['S', 'S', 'ma', 'la', 'cos', 'ha']); a, b, c = bacanh(r, 3, 12 if t < .4 else 20); K, s, m = heron(a, b, c); p = F(a + b + c, 2); mo = 'Cho tam giác $ABC$ có $BC=%d$, $CA=%d$, $AB=%d$. ' % (a, b, c)
    if len({a, b, c}) < 2 or m > 200: return
    h, A, B, C = hinhtg(a, b, c); X = [ps(p - x) for x in (a, b, c)]; bs = ('Tính diện tích', '$p=%s$, $S=\\sqrt{%s\\cdot %s\\cdot %s\\cdot %s}=%s$.' % (ps(p), ps(p), *X, tc(s, m))); gan(fl(s, m), abs(hi.cheo(B - A, C - A)) / 2)
    if kieu == 'S':
        Rc = ct(F(a * b * c) ** 2 / (16 * s * s * m)); rc = (s / p, m); gan(fl(*Rc), abs(hi.tamngoai(A, B, C) - A)); I = hi.tamnoi(A, B, C); gan(fl(*rc), I.imag); O = hi.tamngoai(A, B, C)
        h.tron(O, abs(O - A), 'xam'); h.tron(I, I.imag); h.diem(A=(A, None), B=(B, None), C=(C, None), O=(O, None), I=(I, None)); G = [bs, ('Bán kính đường tròn nội tiếp', '$r=\\dfrac Sp=%s$.' % tc(*rc)), ('Bán kính đường tròn ngoại tiếp', '$R=\\dfrac{abc}{4S}=\\dfrac{%s}{%s}=%s$.' % (so(a * b * c), tc(4 * s, m), tc(*Rc)))]
        de = mo + 'Tính diện tích $S$, bán kính đường tròn nội tiếp $r$ và bán kính đường tròn ngoại tiếp $R$.'; dap = '$S=%s$, $r=%s$, $R=%s$.' % (tc(s, m), tc(*rc), tc(*Rc)); may = {'hoi': 'S; r; R', 'dap': [mc(s, m), mc(*rc), mc(*Rc)]}
    elif kieu == 'ma':
        q = F(2 * b * b + 2 * c * c - a * a, 4); M = C / 2; gan(float(q), abs(A - M) ** 2); h.doan(A, M); h.vach(B, M); h.vach(M, C); h.diem(A=(A, None), B=(B, None), C=(C, None), M=(M, None)); G = [('Dùng công thức trung tuyến', '$AM^2=\\dfrac{2\\cdot %d^2+2\\cdot %d^2-%d^2}4=\\dfrac{%d}4$.' % (b, c, a, 4 * q)), ('Kết quả', '$AM=%s$.' % cn(q))]; de = mo + 'Tính độ dài đường trung tuyến $AM$.'; dap = '$AM=%s$.' % cn(q); may = {'hoi': 'AM', 'dap': [mcn(q)]}
    elif kieu == 'la':
        if b == c: return
        u, v = F(a * c, b + c), F(a * b, b + c); q = b * c - u * v; Dd = complex(float(u), 0); gan(float(q), abs(A - Dd) ** 2); h.doan(A, Dd); h.gocdau(B, A, Dd, .5); h.gocdau(Dd, A, C, .62); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(Dd, None))
        G = [('Tính $BD$, $DC$', '$\\dfrac{BD}{DC}=\\dfrac{AB}{AC}=\\dfrac{%d}{%d}$ và $BD+DC=%d$ nên $BD=%s$, $DC=%s$.' % (c, b, a, ps(u), ps(v))), ('Tính $AD$', '$AD^2=AB\\cdot AC-BD\\cdot DC=%d-%s=%s$, $AD=%s$.' % (b * c, ps(u * v), ps(q), cn(q)))]; de = mo + 'Đường phân giác trong góc $A$ cắt $BC$ tại $D$. Tính $BD$, $DC$ và $AD$.'; dap = '$BD=%s$, $DC=%s$, $AD=%s$.' % (ps(u), ps(v), cn(q)); may = {'hoi': 'BD; DC; AD', 'dap': [str(u), str(v), mcn(q)]}
    elif kieu == 'cos':
        L = sorted([(a, 'A', b, c), (b, 'B', c, a), (c, 'C', a, b)], reverse=True); 
        if L[0][0] == L[1][0]: return
        x, T, y, z = L[0]; co = F(y * y + z * z - x * x, 2 * y * z); h.diem(A=(A, None), B=(B, None), C=(C, None)); G = [('Tìm góc lớn nhất', 'Cạnh lớn nhất là $%s=%d$ nên góc lớn nhất là góc $%s$.' % ({'A': 'BC', 'B': 'CA', 'C': 'AB'}[T], x, T)), ('Tính côsin', '$\\cos %s=\\dfrac{%d^2+%d^2-%d^2}{2\\cdot %d\\cdot %d}=%s$.' % (T, y, z, x, y, z, ps(co))), ('Kết luận', ('$\\cos %s>0$ nên góc lớn nhất nhọn, tam giác nhọn.' if co > 0 else '$\\cos %s<0$ nên tam giác tù.' if co < 0 else '$\\cos %s=0$ nên tam giác vuông tại $'+T+'$.') % T)]
        de = mo + 'Tính côsin của góc lớn nhất. Tam giác nhọn, vuông hay tù?'; dap = '$\\cos %s=%s$, tam giác %s.' % (T, ps(co), 'nhọn' if co > 0 else 'tù' if co < 0 else 'vuông'); may = {'hoi': 'Côsin của góc lớn nhất', 'dap': [str(co)]}
    else:
        ds = [(F(2) * s / x, m) for x in (a, b, c)]; H = hi.chan(A, B, C); keo(h, B, C, .12, .12, kieu='xam', day=.4) if not (0 <= H.real <= a) else None; h.doan(A, H); h.vg(A, H, C if abs(H - C) > 1e-9 else B); h.diem(A=(A, None), B=(B, None), C=(C, None), H=(H, None)); G = [bs, ('Tính các đường cao', '$h_a=\\dfrac{2S}{BC}=%s$, $h_b=\\dfrac{2S}{CA}=%s$, $h_c=\\dfrac{2S}{AB}=%s$.' % tuple(tc(*x) for x in ds))]
        de = mo + 'Tính độ dài ba đường cao.'; dap = '$h_a=%s$, $h_b=%s$, $h_c=%s$.' % tuple(tc(*x) for x in ds); may = {'hoi': 'h_a; h_b; h_c', 'dap': [mc(*x) for x in ds]}
    return {'de': de, 'giai': '@@0\n\n' + buoc(*G), 'dap': dap, 'may': may, 'hinh': [h]}

GD = {30: (F(1, 2), 1, F(1, 2), 3), 45: (F(1, 2), 2, F(1, 2), 2), 60: (F(1, 2), 3, F(1, 2), 1), 90: (F(1), 1, F(0), 1), 120: (F(1, 2), 3, F(-1, 2), 1), 135: (F(1, 2), 2, F(-1, 2), 2), 150: (F(1, 2), 1, F(-1, 2), 3)}   # sin = c1*sqrt(m1), cos = c2*sqrt(m2)
def nhan_c(x, y): c, m = ct(x[1] * y[1]); return x[0] * y[0] * c, m
def chia_c(x, y): return nhan_c(x, (1 / (y[0] * y[1]), y[1]))

@dang('hh', 'Định lí côsin và định lí sin với góc đặc biệt', 'dt', n=44)
def sincos(r, t):
    r"""- Biết hai cạnh và góc xen giữa: $a^2=b^2+c^2-2bc\cos A$, $S=\dfrac12bc\sin A$.
    - Biết ba cạnh: tính $\cos A$ rồi suy ra góc. Nếu $a^2=b^2+c^2-bc$ thì $A=60^\circ$; nếu $a^2=b^2+c^2+bc$ thì $A=120^\circ$.
    - Biết một cạnh và các góc: $\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}=2R$.
    - $\sin 30^\circ=\dfrac12$, $\sin 45^\circ=\dfrac{\sqrt2}2$, $\sin 60^\circ=\dfrac{\sqrt3}2$; $\sin(180^\circ-x)=\sin x$, $\cos(180^\circ-x)=-\cos x$."""
    kieu = r.choice(['cgc', 'cgc', 'gcg', 'R', 'goc', 'canh3'] if t > .3 else ['cgc', 'cgc', 'gcg', 'R', 'goc'])
    if kieu == 'cgc':
        g = r.choice([60, 120, 45, 135, 30, 150]); b, k = r.randint(2, 12), r.randint(1, 9); mm = GD[g][3]; c = (F(k), mm); sn, cs = GD[g][:2], GD[g][2:]; a2 = b * b + k * k * mm - 2 * b * nhan_c(c, cs)[0]; assert nhan_c(c, cs)[1] == 1; a = ct(a2); S = nhan_c(nhan_c((F(b, 2), 1), c), sn); R = chia_c(a, (2 * sn[0], sn[1]))
        if a2 <= 0 or a[1] > 100: return
        B = 0j; A = None; Az = 0j; Bz = complex(fl(*c), 0); Cz = b * cmath.exp(1j * math.radians(g)); gan(abs(Bz - Cz), fl(*a)); gan(abs(hi.tamngoai(Az, Bz, Cz)), fl(*R)); h = ve(); h.dagiac(Az, Bz, Cz); h.gocdau(Bz, Az, Cz, .5); h.diem(A=(Az, None), B=(Bz, None), C=(Cz, None))
        de = 'Cho tam giác $ABC$ có $AB=%s$, $AC=%d$, $\\angle A=%d^\\circ$. Tính $BC$, diện tích $S$ và bán kính đường tròn ngoại tiếp $R$.' % (tc(*c), b, g)
        G = [('Tính $BC$', '$BC^2=%s+%d-2\\cdot %s\\cdot %d\\cdot %s=%s$, $BC=%s$.' % (ps(F(k * k * mm)), b * b, tc(*c), b, ('\\left(%s\\right)' if cs[0] < 0 else '%s') % tc(*cs), ps(F(a2)), tc(*a))), ('Tính diện tích', '$S=\\dfrac12\\cdot %s\\cdot %d\\cdot \\sin %d^\\circ=%s$.' % (tc(*c), b, g, tc(*S))), ('Tính $R$', '$R=\\dfrac{BC}{2\\sin A}=%s$.' % tc(*R))]; dap = '$BC=%s$, $S=%s$, $R=%s$.' % (tc(*a), tc(*S), tc(*R)); may = {'hoi': 'BC; S; R', 'dap': [mc(*a), mc(*S), mc(*R)]}
    elif kieu == 'gcg':
        A, B = r.sample([30, 45, 60, 90, 120, 135], 2); C = 180 - A - B
        if C <= 0: return
        a = (F(r.randint(1, 12)), r.choice([1, 1, 2, 3])); b = chia_c(nhan_c(a, GD[B][:2]), GD[A][:2]); R = chia_c(a, (2 * GD[A][0], GD[A][1])); O = cmath.exp(0j); P = [cmath.exp(1j * math.radians(x)) for x in (90 + 2 * B - 180, 0, 0)]
        Bz = 0j; Cz = complex(fl(*a), 0); cc = fl(*a) * math.sin(math.radians(C)) / math.sin(math.radians(A)); Az = cc * cmath.exp(1j * math.radians(B)); gan(abs(Az - Cz), fl(*b)); h = ve(); h.dagiac(Az, Bz, Cz); h.gocdau(Cz, Bz, Az, .5); h.gocdau(Bz, Az, Cz, .4, 2); h.diem(A=(Az, None), B=(Bz, None), C=(Cz, None))
        de = 'Cho tam giác $ABC$ có $BC=%s$, $\\angle A=%d^\\circ$, $\\angle B=%d^\\circ$. Tính $AC$ và bán kính đường tròn ngoại tiếp $R$.' % (tc(*a), A, B); G = [('Tính $R$', '$2R=\\dfrac{BC}{\\sin A}=%s$ nên $R=%s$.' % (tc(2 * R[0], R[1]), tc(*R))), ('Tính $AC$', '$AC=2R\\sin B=%s\\cdot %s=%s$.' % (tc(2 * R[0], R[1]), tc(*GD[B][:2]), tc(*b)))]; dap = '$AC=%s$, $R=%s$.' % (tc(*b), tc(*R)); may = {'hoi': 'AC; R', 'dap': [mc(*b), mc(*R)]}
    elif kieu == 'R':
        g = r.choice([30, 45, 60, 120, 135, 150]); R = r.randint(2, 15); a = (2 * R * GD[g][0], GD[g][1]); O = 0j; Bz = R * cmath.exp(1j * math.radians(270 - g)) if g < 90 else R * cmath.exp(1j * math.radians(270 - g)); Cz = R * cmath.exp(1j * math.radians(270 + g)); Az = R * cmath.exp(1j * math.radians(75)); 
        if g > 90: Az = R * cmath.exp(1j * math.radians(90 + r.randint(-10, 10)))
        gan(abs(Bz - Cz), fl(*a)); gan(math.degrees(hi.goc(Bz, Az, Cz)), g); h = ve(); h.tron(O, R); h.dagiac(Az, Bz, Cz); h.diem(A=(Az, None), B=(Bz, None), C=(Cz, None), O=(O, 60)); M = (Bz + Cz) / 2; h.doan(O, Bz, 'dut'); h.doan(O, Cz, 'dut')
        de = 'Cho tam giác $ABC$ nội tiếp đường tròn $(O)$ bán kính $%d$, $\\angle A=%d^\\circ$. Tính $BC$ và khoảng cách từ $O$ đến đường thẳng $BC$.' % (R, g); d = (abs(R * GD[g][2]), GD[g][3]); gan(abs(M), fl(*d)); G = [('Tính $BC$', '$BC=2R\\sin A=2\\cdot %d\\cdot %s=%s$.' % (R, tc(*GD[g][:2]), tc(*a))), ('Khoảng cách từ $O$ đến $BC$', 'Gọi $M$ là trung điểm $BC$ thì $OM\\perp BC$ và $OM^2=R^2-\\dfrac{BC^2}4=%d-%s=%s$, $OM=%s$. (Cũng có thể dùng $OM=R|\\cos A|$.)' % (R * R, ps(a[0] ** 2 * a[1] / 4), ps(d[0] ** 2 * d[1]), tc(*d)))]; dap = '$BC=%s$, khoảng cách bằng $%s$.' % (tc(*a), tc(*d)); may = {'hoi': 'BC; khoảng cách', 'dap': [mc(*a), mc(*d)]}
    elif kieu == 'goc':
        L = [(a, b, c, 1) for a in range(3, 40) for b in range(2, 40) for c in range(2, b) if a * a == b * b + c * c - b * c and b != c] + [(a, b, c, -1) for a in range(3, 40) for b in range(2, 40) for c in range(2, b) if a * a == b * b + c * c + b * c]; a, b, c, d = r.choice(L); g = 60 if d == 1 else 120; T = r.choice('ABC'); ten = {'A': ('BC', 'CA', 'AB'), 'B': ('CA', 'AB', 'BC'), 'C': ('AB', 'BC', 'CA')}[T]; V = dict(zip(ten, (a, b, c))); Az, Bz, Cz = tg_canh(V['BC'], V['CA'], V['AB']); P = {'A': (Bz, Az, Cz), 'B': (Cz, Bz, Az), 'C': (Az, Cz, Bz)}[T]; gan(math.degrees(hi.goc(*P)), g); h = ve(); h.dagiac(Az, Bz, Cz); h.gocdau(*P, .5); h.diem(A=(Az, None), B=(Bz, None), C=(Cz, None)); S = nhan_c((F(b * c, 2), 1), GD[g][:2])
        de = 'Cho tam giác $ABC$ có $BC=%d$, $CA=%d$, $AB=%d$. Tính góc $%s$ và diện tích tam giác.' % (V['BC'], V['CA'], V['AB'], T); G = [('Tính góc $%s$' % T, '$\\cos %s=\\dfrac{%d^2+%d^2-%d^2}{2\\cdot %d\\cdot %d}=\\dfrac{%d}{%d}=%s$ nên $\\angle %s=%d^\\circ$.' % (T, b, c, a, b, c, b * b + c * c - a * a, 2 * b * c, ps(F(d, 2)), T, g)), ('Tính diện tích', '$S=\\dfrac12\\cdot %d\\cdot %d\\cdot\\sin %d^\\circ=%s$.' % (b, c, g, tc(*S)))]; dap = '$\\angle %s=%d^\\circ$, $S=%s$.' % (T, g, tc(*S)); may = {'hoi': 'Góc (độ); S', 'dap': [g, mc(*S)]}
    else:   # biết a, góc A=60 hoặc 120 và b+c hoặc bc
        g = r.choice([60, 120]); b, c = r.randint(2, 12), r.randint(2, 12); e = 1 if g == 60 else -1; a2 = b * b + c * c - e * b * c; s = b + c; q = b * c
        if b == c: return
        de = 'Cho tam giác $ABC$ có $BC=%s$, $\\angle A=%d^\\circ$ và $AB+AC=%d$, $AB<AC$. Tính $AB$, $AC$.' % (cn(a2), g, s); c, b = min(b, c), max(b, c); Az = 0j; Bz = complex(c, 0); Cz = b * cmath.exp(1j * math.radians(g)); h = ve(); h.dagiac(Az, Bz, Cz); h.gocdau(Bz, Az, Cz, .5); h.diem(A=(Az, None), B=(Bz, None), C=(Cz, None)); k = 3 if g == 60 else 1
        G = [('Tính tích $AB\\cdot AC$', '$BC^2=AB^2+AC^2-2AB\\cdot AC\\cos %d^\\circ=(AB+AC)^2-%sAB\\cdot AC$. Do đó $%d=%d-%sAB\\cdot AC$, $AB\\cdot AC=%d$.' % (g, '3' if k == 3 else '', a2, s * s, '3' if k == 3 else '', q)), ('Tìm hai cạnh', 'Hai cạnh là nghiệm của $x^2-%dx+%d=0$, tức $x=%d$ hoặc $x=%d$. Vì $AB<AC$ nên $AB=%d$, $AC=%d$.' % (s, q, c, b, c, b))]; assert (s * s - a2) == k * q; dap = '$AB=%d$, $AC=%d$.' % (c, b); may = {'hoi': 'AB; AC', 'dap': [c, b]}
    return {'de': de, 'giai': '@@0\n\n' + buoc(*G), 'dap': dap, 'may': may, 'hinh': [h]}

@dang('hh', 'Hệ thức lượng trong tam giác vuông', 'dt', n=36)
def tgvuong(r, t):
    r"""Tam giác $ABC$ vuông tại $A$, đường cao $AH$:

    $$AB^2=BH\cdot BC,\quad AC^2=CH\cdot BC,\quad AH^2=BH\cdot CH,\quad AH\cdot BC=AB\cdot AC,\quad \dfrac1{AH^2}=\dfrac1{AB^2}+\dfrac1{AC^2}.$$

    Biết hai độ dài thì tính được tất cả: đưa về tìm $BH$ và $CH$ trước."""
    kieu = r.choice(['hh', 'cc', 'ah', 'ch', 'abh', 'ahbc'] if t > .3 else ['hh', 'cc', 'ah', 'ch']); p, q, m = r.randint(1, 7), r.randint(1, 7), r.choice([1, 1, 1, 2, 3, F(1, 2)]); x, y = F(m) * p * p, F(m) * q * q
    if p == q or gcd(p, q) > 1 or x + y > 200 or kieu != 'cc' and x.denominator > 1: return
    if kieu == 'cc': u, v, w = r.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), (4, 3, 5), (12, 5, 13), (15, 8, 17)]); k = r.randint(1, 4); x, y = F(u * u * k, w), F(v * v * k, w)
    if kieu in ('ah', 'ch', 'abh') and r.random() < .35: x, y = F(r.randint(1, 12)), F(r.randint(1, 12))
    if x == y: return
    n = x + y; AB, AC, AH = ct(x * n), ct(y * n), ct(x * y); B, C, H = 0j, complex(float(n), 0), complex(float(x), 0); A = complex(float(x), fl(*AH)); gan(abs(hi.tich(B - A, C - A)), 0); gan(abs(A - B), fl(*AB)); h = ve(); h.dagiac(A, B, C); h.doan(A, H); h.vg(B, A, C); h.vg(A, H, C); h.diem(A=(A, None), B=(B, None), C=(C, None), H=(H, None)); mo = 'Cho tam giác $ABC$ vuông tại $A$, đường cao $AH$. Biết '
    if kieu == 'hh': de = mo + '$BH=%s$, $CH=%s$. Tính $AH$, $AB$, $AC$.' % (ps(x), ps(y)); G = [('Tính $AH$', '$AH^2=BH\\cdot CH=%s$, $AH=%s$.' % (ps(x * y), tc(*AH))), ('Tính $AB$, $AC$', '$BC=%s$. $AB^2=BH\\cdot BC=%s$, $AB=%s$. $AC^2=CH\\cdot BC=%s$, $AC=%s$.' % (ps(n), ps(x * n), tc(*AB), ps(y * n), tc(*AC)))]; kq = [('AH', AH), ('AB', AB), ('AC', AC)]
    elif kieu == 'cc': de = mo + '$AB=%s$, $AC=%s$. Tính $BC$, $AH$, $BH$, $CH$.' % (tc(*AB), tc(*AC)); G = [('Tính $BC$', '$BC^2=AB^2+AC^2=%s+%s=%s$, $BC=%s$.' % (ps(x * n), ps(y * n), ps(n * n), ps(n))), ('Tính $AH$', '$AH=\\dfrac{AB\\cdot AC}{BC}=%s$.' % tc(*AH)), ('Tính $BH$, $CH$', '$BH=\\dfrac{AB^2}{BC}=%s$, $CH=\\dfrac{AC^2}{BC}=%s$.' % (ps(x), ps(y)))]; kq = [('BC', (n, 1)), ('AH', AH), ('BH', (x, 1)), ('CH', (y, 1))]
    elif kieu == 'ah': de = mo + '$AH=%s$, $BH=%s$. Tính $CH$, $AB$, $AC$.' % (tc(*AH), ps(x)); G = [('Tính $CH$', '$CH=\\dfrac{AH^2}{BH}=\\dfrac{%s}{%s}=%s$, $BC=%s$.' % (ps(x * y), ps(x), ps(y), ps(n))), ('Tính $AB$, $AC$', '$AB^2=BH\\cdot BC=%s$, $AB=%s$. $AC^2=CH\\cdot BC=%s$, $AC=%s$.' % (ps(x * n), tc(*AB), ps(y * n), tc(*AC)))]; kq = [('CH', (y, 1)), ('AB', AB), ('AC', AC)]
    elif kieu == 'ch': de = mo + '$BC=%s$, $CH=%s$. Tính $AB$, $AC$, $AH$.' % (ps(n), ps(y)); G = [('Tính $BH$', '$BH=%s-%s=%s$.' % (ps(n), ps(y), ps(x))), ('Tính các độ dài khác', '$AB^2=BH\\cdot BC=%s$, $AB=%s$. $AC^2=CH\\cdot BC=%s$, $AC=%s$. $AH^2=BH\\cdot CH=%s$, $AH=%s$.' % (ps(x * n), tc(*AB), ps(y * n), tc(*AC), ps(x * y), tc(*AH)))]; kq = [('AB', AB), ('AC', AC), ('AH', AH)]
    elif kieu == 'abh':
        de = mo + '$AB=%s$, $CH=%s$. Tính $BH$, $AH$, $AC$.' % (tc(*AB), ps(y)); G = [('Lập phương trình ẩn $BH=x>0$', '$AB^2=BH\\cdot BC$ nên $x(x+%s)=%s$, tức $x^2+%sx-%s=0$. Nghiệm dương: $x=%s$.' % (ps(y), ps(x * n), ps(y) if y != 1 else '', ps(x * n), ps(x))), ('Tính các độ dài khác', '$BC=%s$. $AH^2=BH\\cdot CH=%s$, $AH=%s$. $AC^2=CH\\cdot BC=%s$, $AC=%s$.' % (ps(n), ps(x * y), tc(*AH), ps(y * n), tc(*AC)))]; kq = [('BH', (x, 1)), ('AH', AH), ('AC', AC)]
    else:
        x, y = min(x, y), max(x, y); AB, AC = ct(x * n), ct(y * n); H = complex(float(x), 0); A = complex(float(x), fl(*AH)); h = ve(); h.dagiac(A, B, C); h.doan(A, H); h.vg(B, A, C); h.vg(A, H, C); h.diem(A=(A, None), B=(B, None), C=(C, None), H=(H, None)); de = mo + '$AH=%s$, $BC=%s$ và $AB<AC$. Tính $AB$, $AC$.' % (tc(*AH), ps(n)); G = [('Tìm $BH$, $CH$', '$BH+CH=%s$ và $BH\\cdot CH=AH^2=%s$, nên $BH$, $CH$ là nghiệm của $x^2-%sx+%s=0$: $x=%s$ hoặc $x=%s$. Vì $AB<AC$ nên $BH=%s$, $CH=%s$.' % (ps(n), ps(x * y), ps(n), ps(x * y), ps(x), ps(y), ps(x), ps(y))), ('Tính $AB$, $AC$', '$AB^2=BH\\cdot BC=%s$, $AB=%s$. $AC^2=CH\\cdot BC=%s$, $AC=%s$.' % (ps(x * n), tc(*AB), ps(y * n), tc(*AC)))]; kq = [('AB', AB), ('AC', AC)]
    return {'de': de, 'giai': '@@0\n\n' + buoc(*G), 'dap': ', '.join('$%s=%s$' % (u, tc(*v)) for u, v in kq) + '.', 'may': {'hoi': '; '.join(u for u, _ in kq), 'dap': [mc(*v) for _, v in kq]}, 'hinh': [h]}

@dang('hh', 'Độ dài gắn với đường tròn nội tiếp, bàng tiếp', 'tinh', n=40)
def noitiep(r, t):
    r"""Kí hiệu $BC=a$, $CA=b$, $AB=c$, $p$ là nửa chu vi, $(I)$ tiếp xúc $BC$, $CA$, $AB$ tại $D$, $E$, $F$; đường tròn bàng tiếp góc $A$ tiếp xúc $BC$ tại $D'$.

    - $AE=AF=p-a$, $BD=BF=p-b$, $CD=CE=p-c$; $BD'=p-c$, $CD'=p-b$ nên $D$, $D'$ đối xứng nhau qua trung điểm $BC$ và $DD'=|b-c|$.
    - $r=\dfrac Sp$, $r_a=\dfrac S{p-a}$.
    - $AI^2=\dfrac{bc(p-a)}p$, $AI\cdot AI_a=bc$.
    - Công thức Euler: $OI^2=R^2-2Rr$."""
    kieu = r.choice(['tx', 'tx', 'bt', 'ai', 'oi', 'pg']); a, b, c = bacanh(r, 4, 13 if t < .5 else 21); K, s, m = heron(a, b, c); p = F(a + b + c, 2)
    if b == c or m > 150: return
    A, B, C = tg_canh(a, b, c); I = hi.tamnoi(A, B, C); h = ve(); h.dagiac(A, B, C); mo = 'Cho tam giác $ABC$ có $BC=%d$, $CA=%d$, $AB=%d$. ' % (a, b, c); Dd, E, Ff = hi.chan(I, B, C), hi.chan(I, C, A), hi.chan(I, A, B); P0 = ('Nửa chu vi', '$p=\\dfrac{%d+%d+%d}2=%s$.' % (a, b, c, ps(p)))
    if kieu == 'tx':
        h.tron(I, I.imag); M = C / 2; x, y, z = p - a, p - b, p - c; gan(abs(A - E), float(x)); gan(abs(B - Dd), float(y)); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(Dd, None), E=(E, None), F=(Ff, None), M=(M, -90)); de = mo + 'Đường tròn nội tiếp tiếp xúc $BC$, $CA$, $AB$ tại $D$, $E$, $F$. Tính $AE$, $BD$, $CD$ và khoảng cách từ $D$ đến trung điểm $M$ của $BC$.'
        G = [P0, ('Độ dài các đoạn tiếp tuyến', '$AE=p-BC=%s$, $BD=p-CA=%s$, $CD=p-AB=%s$.' % (ps(x), ps(y), ps(z))), ('Tính $DM$', '$DM=\\left|BD-\\dfrac{BC}2\\right|=\\left|%s-%s\\right|=%s$ (bằng $\\dfrac{|AC-AB|}2$).' % (ps(y), ps(F(a, 2)), ps(F(abs(b - c), 2))))]; kq = [('AE', (x, 1)), ('BD', (y, 1)), ('CD', (z, 1)), ('DM', (F(abs(b - c), 2), 1))]
    elif kieu == 'bt':
        J = hi.tambang(A, B, C); D1 = hi.chan(J, B, C); ra = (s / (p - a), m); gan(abs(J - D1), fl(*ra)); gan(abs(B - D1), float(p - c)); h = ve(rong=5.6, cao=5.6); h.dagiac(A, B, C); keo(h, A, B, 0, max(.1, float((p - c) / c) * 1.15), kieu='xam', day=.4); keo(h, A, C, 0, max(.1, float((p - b) / b) * 1.15), kieu='xam', day=.4); h.tron(J, abs(J - D1)); h.diem(A=(A, None), B=(B, None), C=(C, None), I1=(J, -60), D=(D1, 90)); de = mo + 'Đường tròn bàng tiếp góc $A$ có tâm $I_1$, tiếp xúc $BC$ tại $D$. Tính $BD$, $CD$ và bán kính của đường tròn này.'
        G = [P0, ('Tính $BD$, $CD$', 'Hai tiếp tuyến kẻ từ $A$ dài $p=%s$. Vì vậy $BD=p-AB=%s$, $CD=p-AC=%s$.' % (ps(p), ps(p - c), ps(p - b))), ('Tính bán kính', '$S=%s$ (Heron), $r_a=\\dfrac S{p-BC}=S:%s=%s$.' % (tc(s, m), ps(p - a), tc(*ra)))]; kq = [('BD', (p - c, 1)), ('CD', (p - b, 1)), ('r_a', ra)]
    elif kieu == 'ai':
        q = b * c * (p - a) / p; gan(float(q), abs(A - I) ** 2); h.tron(I, I.imag); h.doan(A, I); h.doan(I, E, 'dut'); h.vg(A, E, I); h.diem(A=(A, None), B=(B, None), C=(C, None), I=(I, None), E=(E, None)); co = F(b * b + c * c - a * a, 2 * b * c); c2_ = (1 + co) / 2
        de = mo + 'Gọi $I$ là tâm đường tròn nội tiếp. Tính $AI$.'; G = [('Đoạn tiếp tuyến từ $A$', '$p=%s$ nên $AE=p-BC=%s$ với $E$ là tiếp điểm trên $AC$.' % (ps(p), ps(p - a))), ('Tính $\\cos^2\\dfrac A2$', '$\\cos A=\\dfrac{%d^2+%d^2-%d^2}{2\\cdot %d\\cdot %d}=%s$, $\\cos^2\\dfrac A2=\\dfrac{1+\\cos A}2=%s$.' % (b, c, a, b, c, ps(co), ps(c2_))), ('Tính $AI$', '$AI^2=\\dfrac{AE^2}{\\cos^2\\frac A2}=%s$, $AI=%s$.' % (ps(q), cn(q)))]; assert (p - a) ** 2 / c2_ == q; kq = [('AI', ct(q))]
    elif kieu == 'oi':
        R2 = F(a * b * c) ** 2 / (16 * s * s * m); Rr = F(a * b * c) / (4 * p); q = R2 - 2 * Rr; O = hi.tamngoai(A, B, C); gan(float(q), abs(O - I) ** 2)
        if q <= 0 or q.denominator > 400: return
        h.tron(O, abs(O - A)); h.tron(I, I.imag); h.doan(O, I); h.diem(A=(A, None), B=(B, None), C=(C, None), O=(O, None), I=(I, None)); de = mo + 'Gọi $O$, $I$ là tâm đường tròn ngoại tiếp và nội tiếp. Tính $OI$.'
        G = [('Tính $Rr$', '$R=\\dfrac{abc}{4S}$, $r=\\dfrac Sp$ nên $Rr=\\dfrac{abc}{4p}=\\dfrac{%s}{%s}=%s$.' % (so(a * b * c), ps(4 * p), ps(Rr))), ('Tính $R^2$', '$S^2=p(p-a)(p-b)(p-c)=%s$, $R^2=\\dfrac{(abc)^2}{16S^2}=%s$.' % (ps(s * s * m), ps(R2))), ('Dùng công thức Euler', '$OI^2=R^2-2Rr=%s-%s=%s$, $OI=%s$.' % (ps(R2), ps(2 * Rr), ps(q), cn(q)))]; kq = [('OI', ct(q))]
    else:   # I chia phân giác
        D_ = hi.phangiac(A, B, C); u = F(b + c, a); gan(abs(A - I) / abs(I - D_), float(u)); h.tron(I, I.imag, 'xam'); h.doan(A, D_); h.doan(B, I, 'dut'); h.diem(A=(A, None), B=(B, None), C=(C, None), I=(I, None), D=(D_, None)); de = mo + 'Phân giác trong góc $A$ cắt $BC$ tại $D$, $I$ là tâm đường tròn nội tiếp. Tính $BD$ và tỉ số $\\dfrac{AI}{ID}$.'
        G = [('Tính $BD$', '$\\dfrac{BD}{DC}=\\dfrac{AB}{AC}=\\dfrac{%d}{%d}$ nên $BD=\\dfrac{%d}{%d}\\cdot %d=%s$.' % (c, b, c, b + c, a, ps(F(a * c, b + c)))), ('Tính $\\dfrac{AI}{ID}$', '$BI$ là phân giác của tam giác $ABD$ nên $\\dfrac{AI}{ID}=\\dfrac{AB}{BD}=%d:%s=%s$ (bằng $\\dfrac{AB+AC}{BC}$).' % (c, ps(F(a * c, b + c)), ps(u)))]; kq = [('BD', (F(a * c, b + c), 1)), ('AI/ID', (u, 1))]
    tx = lambda u: '\\dfrac{AI}{ID}' if u == 'AI/ID' else u
    return {'de': de, 'giai': '@@0\n\n' + buoc(*G), 'dap': ', '.join('$%s=%s$' % (tx(u), tc(*v)) for u, v in kq) + '.', 'may': {'hoi': '; '.join(u for u, _ in kq), 'dap': [mc(*v) for _, v in kq]}, 'hinh': [h]}

BO4 = []   # (a, b, c, d) mà phương trình tìm BD có nghiệm hữu tỉ và có nghiệm trong đoạn BC
for a_ in range(4, 17):
    for b_ in range(3, 17):
        for c_ in range(abs(a_ - b_) + 1, min(17, a_ + b_)):
            for d_ in range(3, max(b_, c_)):
                k_ = c_ * c_ + a_ * a_ - b_ * b_; D_ = k_ * k_ - 4 * a_ * a_ * (c_ * c_ - d_ * d_)   # nhân với a^2
                if b_ != c_ and D_ > 0 and cphuong(D_) and any(0 < k_ + e_ * isqrt(D_) < 2 * a_ * a_ for e_ in (1, -1)): BO4.append((a_, b_, c_, d_))

@dang('hh', 'Định lí Stewart', 'tinh', n=36)
def stewart(r, t):
    r"""Điểm $D$ thuộc cạnh $BC$, $BD=m$, $DC=n$, $a=m+n$:

    $$b^2m+c^2n=a\left(AD^2+mn\right),\qquad AD^2=\dfrac{m\cdot AC^2+n\cdot AB^2}{m+n}-mn.$$

    Cách nhớ và cách chứng minh: viết định lí côsin cho hai tam giác $ABD$, $ACD$ rồi khử côsin, vì $\angle ADB+\angle ADC=180^\circ$. Trung tuyến và phân giác là hai trường hợp riêng."""
    kieu = r.choice(['AD'] * 5 + ['can'] + ['canh'] * 9 + ['tile'] * 3); b, c, m, n = r.randint(3, 16), r.randint(3, 16), r.randint(1, 10), r.randint(1, 10); a = m + n
    if not (abs(b - c) < a < b + c): return
    q = F(m * b * b + n * c * c, a) - m * n; A, B, C = tg_canh(a, b, c); Dd = complex(m, 0); gan(float(q), abs(A - Dd) ** 2); h = ve(); h.dagiac(A, B, C); h.doan(A, Dd); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(Dd, None))
    if kieu == 'AD':
        if b == c or q.denominator > 30: return
        de = 'Cho tam giác $ABC$ có $AB=%d$, $AC=%d$, $BC=%d$. Điểm $D$ thuộc cạnh $BC$ sao cho $BD=%d$. Tính $AD$.' % (c, b, a, m); co = F(c * c + a * a - b * b, 2 * a * c); G = [('Dùng định lí Stewart', '$DC=%d$. $AD^2=\\dfrac{BD\\cdot AC^2+DC\\cdot AB^2}{BC}-BD\\cdot DC=\\dfrac{%d\\cdot %d+%d\\cdot %d}{%d}-%d=%s$.' % (n, m, b * b, n, c * c, a, m * n, ps(q))), ('Kết quả', '$AD=%s$.' % cn(q))]; thu = 'Dùng định lí côsin: $\\cos B=\\dfrac{%d+%d-%d}{2\\cdot %d\\cdot %d}=%s$, $AD^2=%d+%d-2\\cdot %d\\cdot %d\\cdot %s=%s$, khớp.' % (c * c, a * a, b * b, c, a, ps(co), c * c, m * m, c, m, ps_(co), ps(q)); assert c * c + m * m - 2 * c * m * co == q; kq = [('AD', ct(q))]
    elif kieu == 'can':
        b = c; q = F(c * c - m * n)
        if q <= 0 or m == n or a >= 2 * c: return
        A, B, C = tg_canh(a, b, c); gan(float(q), abs(A - Dd) ** 2); h = ve(); h.dagiac(A, B, C); h.doan(A, Dd); h.vach(A, B); h.vach(A, C); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(Dd, None)); de = 'Cho tam giác $ABC$ cân tại $A$ có $AB=AC=%d$. Điểm $D$ thuộc cạnh $BC$ sao cho $BD=%d$, $DC=%d$. Tính $AD$.' % (c, m, n); G = [('Rút gọn Stewart khi $AB=AC$', '$AD^2=\\dfrac{(BD+DC)AB^2}{BC}-BD\\cdot DC=AB^2-BD\\cdot DC$.'), ('Kết quả', '$AD^2=%d-%d=%d$, $AD=%s$.' % (c * c, m * n, q, cn(q)))]; G.append(('Cách khác', 'Xét phương tích của $D$ đối với đường tròn tâm $A$ bán kính $AB$ (đi qua $B$, $C$): $BD\\cdot DC=AB^2-AD^2$, được cùng kết quả.')); thu = None; kq = [('AD', ct(q))]
    elif kieu == 'canh':   # biết AB, AD, BD, DC tìm AC
        d = r.randint(3, 14); b2 = F(a * (d * d + m * n) - n * c * c, m)
        if b2 <= 0 or not (abs(d - m) < c < d + m) or b2.denominator > 6: return
        A = tg_canh(m, d, c)[0]; B, C, Dd = 0j, complex(a, 0), complex(m, 0); gan(abs(A - C) ** 2, float(b2)); h = ve(); h.dagiac(A, B, C); h.doan(A, Dd); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(Dd, None)); de = 'Cho tam giác $ABC$ và điểm $D$ thuộc cạnh $BC$ sao cho $BD=%d$, $DC=%d$. Biết $AB=%d$, $AD=%d$. Tính $AC$.' % (m, n, c, d)
        G = [('Dùng định lí Stewart', '$BD\\cdot AC^2+DC\\cdot AB^2=BC(AD^2+BD\\cdot DC)$ với $BC=%d$:\n%s' % (a, hien('%sAC^2+%d\\cdot %d=%d(%d+%d).' % (m if m > 1 else '', n, c * c, a, d * d, m * n), 1))), ('Kết quả', 'Từ (1): $AC^2=%s$, $AC=%s$.' % (ps(b2), cn(b2)))]; thu = None; kq = [('AC', ct(b2))]
    else:   # tìm vị trí D để AD = d
        a, b, c, d = r.choice(BO4); A, B, C = tg_canh(a, b, c); k = F(c * c + a * a - b * b, a)   # x^2 - kx + c^2 - d^2 = 0
        D2 = k * k - 4 * (c * c - d * d)
        if D2 <= 0: return
        e = ct(D2)
        if e[1] != 1 or b == c: return
        N = sorted({(k - e[0]) / 2, (k + e[0]) / 2}); N0 = [x for x in N if 0 < x < a]
        if not N0 or len(N) < 2: return
        h = ve(); h.dagiac(A, B, C)
        for i, x in enumerate(N0): z = complex(float(x), 0); gan(abs(A - z), d); h.doan(A, z); h.diem(**{('D' if len(N0) == 1 else 'D%d' % (i + 1)): (z, None)})
        h.diem(A=(A, None), B=(B, None), C=(C, None)); de = 'Cho tam giác $ABC$ có $AB=%d$, $AC=%d$, $BC=%d$. Tìm vị trí của điểm $D$ trên cạnh $BC$ sao cho $AD=%d$.' % (c, b, a, d); co = k / (2 * c); G = [('Lập phương trình ẩn $BD=x$ ($0<x<%d$)' % a, 'Theo Stewart: $x\\cdot %d+(%d-x)\\cdot %d=%d\\left(%d+x(%d-x)\\right)$. Rút gọn:\n%s' % (b * b, a, c * c, a, d * d, a, hien('%s=0.' % da((a, 'x^2'), (int(-k * a), 'x'), (a * (c * c - d * d), '')), 1))), ('Giải', '(1) có nghiệm %s. %s' % (', '.join('$x=%s$' % ps(x) for x in N), 'Cả hai đều nhận.' if len(N0) == 2 else 'Loại $x=%s$.' % ps([x for x in N if x not in N0][0])))]; thu = None
        return {'de': de, 'giai': '@@0\n\n' + buoc(*G), 'dap': ' hoặc '.join('$BD=%s$' % ps(x) for x in N0) + '.', 'may': {'hoi': 'BD (mọi giá trị)', 'dap': [str(x) for x in N0]}, 'hinh': [h]}
    return {'de': de, 'giai': '@@0\n\n' + buoc(*G, thu=thu), 'dap': ', '.join('$%s=%s$' % (u, tc(*v)) for u, v in kq) + '.', 'may': {'hoi': '; '.join(u for u, _ in kq), 'dap': [mc(*v) for _, v in kq]}, 'hinh': [h]}

@dang('hh', 'Tứ giác nội tiếp và định lí Ptolemy', 'tinh+', n=40)
def ptolemy(r, t):
    r"""Tứ giác $ABCD$ nội tiếp, $AB=a$, $BC=b$, $CD=c$, $DA=d$:

    - Ptolemy: $AC\cdot BD=ac+bd$.
    - Tính $AC$: viết định lí côsin cho hai tam giác $ABC$, $ACD$ với $\cos D=-\cos B$, khử $\cos B$ được $AC^2=\dfrac{(ac+bd)(ad+bc)}{ab+cd}$.
    - Diện tích (Brahmagupta): $S=\sqrt{(p-a)(p-b)(p-c)(p-d)}$, $p$ là nửa chu vi.
    - Tam giác $ABC$ đều, $P$ thuộc cung $BC$ không chứa $A$: $PA=PB+PC$."""
    kieu = r.choice(['4'] * 14 + ['S'] * 12 + ['deu', 'deu2'] + ['vuong'] * 5)
    if kieu in ('4', 'S'):
        a, b, c, d = [r.randint(1, 14) for _ in range(4)]; p = F(a + b + c + d, 2)
        if max(a, b, c, d) >= p or len({a, b, c, d}) < 3: return
        co = F(a * a + b * b - c * c - d * d, 2 * (a * b + c * d)); x2 = a * a + b * b - 2 * a * b * co; X = ct(x2); Y = chia_c((F(a * c + b * d), 1), X); S2 = (p - a) * (p - b) * (p - c) * (p - d); S = ct(S2)
        if X[1] > 60 or x2.denominator > 25 or kieu == 'S' and S[1] > 60: return
        assert x2 == F((a * c + b * d) * (a * d + b * c), a * b + c * d)
        # dựng hình
        A, B = 0j, complex(a, 0); g = math.acos(float(co)); C = B + b * cmath.exp(1j * (math.pi - g)); AC = fl(*X); gan(abs(A - C), AC); O = hi.tamngoai(A, B, C); R = abs(O); u = math.acos((d * d + AC * AC - c * c) / (2 * d * AC)); D_ = d * cmath.exp(1j * (cmath.phase(C) + u)); gan(abs(D_ - O), R); gan(abs(B - D_), fl(*Y)); gan(abs(hi.cheo(C - A, D_ - B)) / 2, fl(*S)); h = ve(cao=4.6); h.tron(O, R); h.dagiac(A, B, C, D_); h.doan(A, C); h.doan(B, D_); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D_, None)); mo = 'Cho tứ giác $ABCD$ nội tiếp có $AB=%d$, $BC=%d$, $CD=%d$, $DA=%d$. ' % (a, b, c, d)
        if kieu == '4':
            de = mo + 'Tính hai đường chéo $AC$, $BD$.'; G = [('Tính $\\cos B$', '$AC^2=%d+%d-%d\\cos B=%d+%d+%d\\cos B$ (vì $\\cos D=-\\cos B$). Suy ra $\\cos B=\\dfrac{%d}{%d}%s$.' % (a * a, b * b, 2 * a * b, c * c, d * d, 2 * c * d, a * a + b * b - c * c - d * d, 2 * (a * b + c * d), '=' + ps(co) if ps(co) != '\\dfrac{%d}{%d}' % (a * a + b * b - c * c - d * d, 2 * (a * b + c * d)) else '')), ('Tính $AC$', '$AC^2=%d-%d\\cdot %s=%s$, $AC=%s$.' % (a * a + b * b, 2 * a * b, ps_(co), ps(x2), tc(*X))), ('Tính $BD$', 'Theo Ptolemy: $AC\\cdot BD=%d\\cdot %d+%d\\cdot %d=%d$ nên $BD=%s$.' % (a, c, b, d, a * c + b * d, tc(*Y)))]; kq = [('AC', X), ('BD', Y)]
        else:
            de = mo + 'Tính diện tích tứ giác.'; s2_ = 1 - co * co; sn = ct(s2_); G = [('Tính $\\cos B$', 'Viết $AC^2$ theo hai tam giác $ABC$, $ACD$, chú ý $\\cos D=-\\cos B$: $%d-%d\\cos B=%d+%d\\cos B$. Suy ra $\\cos B=%s$, $\\sin B=%s$.' % (a * a + b * b, 2 * a * b, c * c + d * d, 2 * c * d, ps(co), tc(*sn))), ('Tính diện tích', '$S=\\dfrac12(AB\\cdot BC+CD\\cdot DA)\\sin B=\\dfrac12(%d+%d)\\cdot %s=%s$.' % (a * b, c * d, tc(*sn), tc(*S)))]; assert (F(a * b + c * d, 2) * sn[0], sn[1]) == S; kq = [('S', S)]
            return {'de': de, 'giai': '@@0\n\n' + buoc(*G, thu='Công thức Brahmagupta: $p=%s$, $S^2=%s$, khớp.' % (ps(p), ps(S2))), 'dap': '$S=%s$.' % tc(*S), 'may': {'hoi': 'S', 'dap': [mc(*S)]}, 'hinh': [h]}
    elif kieu in ('deu', 'deu2'):
        x, y = r.randint(1, 15), r.randint(1, 15)
        if x == y or kieu == 'deu2' and x > y: return
        q = F(x * x + y * y + x * y); e = ct(q); P, B, C = 0j, complex(x, 0), y * cmath.exp(1j * math.radians(120)); gan(abs(B - C), fl(*e)); A = (x + y) * cmath.exp(1j * math.radians(60)); gan(abs(A - B), fl(*e)); gan(abs(A - C), fl(*e)); O = (A + B + C) / 3; quay = cmath.exp(1j * (math.pi / 2 - cmath.phase(A - O))); A, B, C, P = [(z - O) * quay for z in (A, B, C, P)]; h = ve(cao=4.4); h.tron(0j, abs(A)); h.dagiac(A, B, C); h.doan(P, A); h.doan(P, B); h.doan(P, C); h.diem(A=(A, None), B=(B, None), C=(C, None), P=(P, None)); de = 'Cho tam giác đều $ABC$ nội tiếp đường tròn $(O)$, điểm $P$ thuộc cung $BC$ không chứa $A$ sao cho $PB=%d$, $PC=%d$. Tính $PA$, cạnh của tam giác và bán kính của $(O)$.' % (x, y)
        R = chia_c(e, (F(1), 3)); gan(abs(A), fl(*R))
        if kieu == 'deu2': return xong('Cho tam giác đều $ABC$ cạnh $%s$ nội tiếp đường tròn $(O)$, điểm $P$ thuộc cung $BC$ không chứa $A$ sao cho $PB<PC$ và $PA=%d$. Tính $PB$, $PC$.' % (tc(*e), x + y), [('Tổng $PB+PC$', 'Ptolemy cho tứ giác $ABPC$ (ba cạnh của tam giác bằng nhau): $PB+PC=PA=%d$.' % (x + y)), ('Tích $PB\\cdot PC$', '$\\angle BPC=120^\\circ$ nên $BC^2=PB^2+PC^2+PB\\cdot PC=(PB+PC)^2-PB\\cdot PC$. Suy ra $PB\\cdot PC=%d-%d=%d$.' % ((x + y) ** 2, q, x * y)), ('Tìm $PB$, $PC$', '$PB$, $PC$ là nghiệm của $x^2-%dx+%d=0$: $x=%d$ hoặc $x=%d$. Vì $PB<PC$ nên $PB=%d$, $PC=%d$.' % (x + y, x * y, x, y, x, y))], h, [('PB', x), ('PC', y)])
        G = [('Tính $PA$', 'Ptolemy cho tứ giác $ABPC$: $PA\\cdot BC=PB\\cdot AC+PC\\cdot AB$. Vì ba cạnh bằng nhau nên $PA=PB+PC=%d$.' % (x + y)), ('Tính cạnh', '$\\angle BPC=180^\\circ-\\angle A=120^\\circ$ nên $BC^2=%d+%d+%d\\cdot %d=%s$, $BC=%s$.' % (x * x, y * y, x, y, ps(q), tc(*e))), ('Tính bán kính', '$R=\\dfrac{BC}{\\sqrt3}=%s$.' % tc(*R))]; kq = [('PA', (F(x + y), 1)), ('BC', e), ('R', R)]
    else:   # AC là đường kính
        T = r.sample([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), (6, 8, 10), (9, 12, 15), (12, 16, 20), (15, 20, 25), (10, 24, 26), (16, 30, 34)], 2); n = math.lcm(T[0][2], T[1][2])
        if n > 90: return
        (a, b, _), (c, d, _) = [tuple(x * (n // u[2]) for x in u) for u in T]
        if r.random() < .5: a, b = b, a
        if r.random() < .5: c, d = d, c
        k = gcd(gcd(a, b), gcd(gcd(c, d), n)); a, b, c, d, n = [x // k for x in (a, b, c, d, n)]; Y = F(a * c + b * d, n); A, C = 0j, complex(n, 0); B = tg_canh(n, b, a)[0]; D_ = tg_canh(n, c, d)[0].conjugate(); gan(abs(B - D_), float(Y)); h = ve(cao=4.6); h.tron(C / 2, n / 2); h.dagiac(A, B, C, D_); h.doan(A, C); h.doan(B, D_); h.vg(A, B, C); h.vg(A, D_, C); h.diem(A=(A, None), B=(B, None), C=(C, None), D=(D_, None)); de = 'Cho tứ giác $ABCD$ nội tiếp đường tròn đường kính $AC=%d$, $AB=%d$, $AD=%d$. Tính $BD$.' % (n, a, d)
        G = [('Tính $BC$, $CD$', '$\\angle ABC=\\angle ADC=90^\\circ$ nên $BC=\\sqrt{%d^2-%d^2}=%d$, $CD=\\sqrt{%d^2-%d^2}=%d$.' % (n, a, b, n, d, c)), ('Dùng định lí Ptolemy', '$AC\\cdot BD=AB\\cdot CD+BC\\cdot AD$, tức $%dBD=%d\\cdot %d+%d\\cdot %d=%d$. Vậy $BD=%s$.' % (n, a, c, b, d, a * c + b * d, ps(Y)))]; kq = [('BD', (Y, 1))]
    return {'de': de, 'giai': '@@0\n\n' + buoc(*G), 'dap': ', '.join('$%s=%s$' % (u, tc(*v)) for u, v in kq) + '.', 'may': {'hoi': '; '.join(u for u, _ in kq), 'dap': [mc(*v) for _, v in kq]}, 'hinh': [h]}
