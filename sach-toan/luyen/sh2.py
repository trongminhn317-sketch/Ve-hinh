# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Số học, phần 2."""
from khung import *

@dang('sh', 'Số dư của luỹ thừa', n=46)
def so_du(r, t):
    r"""Tính $a^N$ theo modulo $m$ khi $\gcd(a,m)=1$:

    1. Thay $a$ bởi số dư của nó.
    2. Theo định lý Euler, $a^{\varphi(m)}\equiv 1\pmod m$ (với $m=p$ nguyên tố thì $\varphi(p)=p-1$, đó là định lý Fermat nhỏ). Viết $N=q\varphi(m)+s$ thì $a^N\equiv a^s$.
    3. Tính $a^s$ bằng cách bình phương liên tiếp.

    Với luỹ thừa tầng $a^{b^c}$, phải tính số mũ $b^c$ theo modulo $\varphi(m)$, không phải theo modulo $m$."""
    thap = t > .45 and r.random() < .55; m = r.randint(7, int(30 + 170 * t)); a = r.randint(2, 40 + int(400 * t)); f = phi(m)
    if gcd(a, m) > 1 or a % m in (0, 1) or f < 4: return
    a0 = a % m; ds = []; lb = 'Vì $%s$ là số nguyên tố và không là ước của $%s$ nên theo định lý Fermat nhỏ' % (so(m), so(a0)) if nto(m) else '$%s=%s$ nên $\\varphi(%s)=%s$. Vì $\\gcd(%s,%s)=1$ nên theo định lý Euler' % (so(m), ptt(m), so(m), so(f), so(a0), so(m))
    if a0 != a: ds.append(('Rút gọn cơ số', '$%s\\equiv %s$.' % (so(a), m_(a0, m))))
    ds.append(('Tìm số mũ cho kết quả $1$', lb + ' $%s^{%s}\\equiv 1\\pmod{%s}$.' % (so(a0), so(f), so(m))))
    if thap:
        b, c = r.randint(2, 30), r.choice([r.randint(20, 99), 2024, 2025, 2026, 2027]); 
        if gcd(b, f) == 1 and b % f == 1: return
        day = []; x = b % f
        while x not in day: day.append(x); x = x * b % f
        i0 = day.index(x); T = len(day) - i0
        if len(day) > 8: return
        s = day[i0 + (c - 1 - i0) % T]; assert s == pow(b, c, f)
        ds.append(('Tính số mũ theo mod $%s$' % so(f), 'Các luỹ thừa $%d,%d^2,%d^3,\\ldots$ chia cho $%s$ có số dư lần lượt là %s, sau đó %s lặp lại với chu kì $%d$. %sVậy $%d^{%d}\\equiv %s$.' % (b, b, b, so(f), ke(day, ', ', ', '), 'cả dãy' if i0 == 0 else 'dãy từ số hạng thứ $%d$' % (i0 + 1), T, 'Ta có $%d\\equiv %d\\pmod{%d}$. ' % (c, (c - i0 - 1) % T + i0 + 1, T) if T > 1 else '', b, c, m_(s, f))))
        if s == 0: s = f
        N = None; lt = '%s^{%d^{%d}}' % (so(a), b, c); dung = pow(a, pow(b, c, cap_mod(a, m)) + cap_mod(a, m) * 5, m)
    else:
        N = r.choice([r.randint(50, 999), 2026, 2027, r.randint(1000, 9999)]); s = N % f; lt = '%s^{%d}' % (so(a), N); dung = pow(a, N, m)
        ds.append(('Hạ số mũ', '$%d=%d\\cdot %d+%d$ nên $%s\\equiv %s$.' % (N, f, N // f, s, lt, ('%s^{%d}\\pmod{%s}' % (so(a0), s, so(m))) if s else m_(1, m))))
    if s == 0: kq = 1
    elif s == 1: kq = a0; ds.append(('Kết luận', '$%s\\equiv %s$.' % (lt, m_(a0, m)))) if thap else None
    else:
        L, kq = luythua(a0, s, m, so(a0)); ds.append(('Tính $%s^{%d}$' % (so(a0), s), can(L)))
    assert kq == dung
    return {'de': 'Tìm số dư khi chia $%s$ cho $%s$.' % (lt, so(m)), 'giai': buoc(*ds), 'dap': 'Số dư là $%s$.' % so(kq), 'may': {'hoi': 'Số dư', 'dap': [kq]}}

@dang('sh', 'Các chữ số tận cùng của luỹ thừa', 'dt', n=36)
def tan_cung(r, t):
    r"""Hai chữ số tận cùng của $A$ là số dư của $A$ khi chia cho $100=4\cdot 25$; ba chữ số tận cùng ứng với $1000=8\cdot 125$. Tính riêng theo từng modulo rồi ghép lại bằng hệ đồng dư.

    - Theo mod $4$, mod $8$: rất nhanh vì $a$ lẻ thì $a^2\equiv 1\pmod 8$, $a$ chẵn thì luỹ thừa đủ lớn chia hết cho $8$.
    - Theo mod $25$, mod $125$: dùng định lý Euler với $\varphi(25)=20$, $\varphi(125)=100$ nếu $5\nmid a$."""
    k = 2 if t < .7 else 3; M1, M2 = (4, 25) if k == 2 else (8, 125); a = r.randint(2, 99); N = r.choice([r.randint(30, 400), 2024, 2025, 2026, 2027, r.randint(1000, 9999)]); 
    if a % 5 == 0 or a % 100 == 1: return
    ds = []
    if a % 2 == 0: x1 = 0; ds.append(('Theo mod $%d$' % M1, '$%d$ chẵn và số mũ lớn hơn $%d$ nên $%d^{%d}\\equiv 0\\pmod{%d}$.' % (a, k, a, N, M1)))
    else:
        x1 = pow(a, N, M1); e = 2; ds.append(('Theo mod $%d$' % M1, '$%d$ lẻ nên $%d^2\\equiv 1\\pmod{%d}$. Số mũ $%d$ là số %s nên $%d^{%d}\\equiv %s$.' % (a, a, M1, N, 'chẵn' if N % 2 == 0 else 'lẻ', a, N, m_(x1, M1) if N % 2 == 0 else ('%d\\equiv ' % a if a >= M1 else '') + m_(a % M1, M1))))
    f = phi(M2); a0 = a % M2; s = N % f; 
    if s == 0: x2 = 1; tt = '$\\varphi(%d)=%d$ và $%d=%d\\cdot %d$ nên theo định lý Euler $%d^{%d}\\equiv 1\\pmod{%d}$.' % (M2, f, N, f, N // f, a, N, M2)
    else:
        L, x2 = luythua(a0, s, M2, so(a0)); tt = '$\\varphi(%d)=%d$ và $%d=%d\\cdot %d+%d$ nên $%d^{%d}\\equiv %d^{%d}\\pmod{%d}$.%s' % (M2, f, N, f, N // f, s, a, N, a0, s, M2, '\n' + can(L) if L else '')
        if len(L) > 7: return
    ds.append(('Theo mod $%d$' % M2, tt)); K = pow(a, N, M1 * M2); assert K % M1 == x1 and K % M2 == x2
    # ghép: x = x2 + M2*j
    j = (K - x2) // M2; ds.append(('Ghép lại', 'Gọi $x$ là số tạo bởi %s chữ số tận cùng. Từ $x\\equiv %s$ đặt $x=%d+%dj$ với $0\\le j\\le %d$. Thay vào $x\\equiv %s$ được $%s\\equiv %s$, nên $j=%d$ và $x=%d$.' % (['hai', 'ba'][k - 2], m_(x2, M2), x2, M2, M1 - 1, m_(x1, M1), da((M2 % M1, 'j')), m_((x1 - x2) % M1, M1), j, K)))
    return {'de': 'Tìm %s chữ số tận cùng của $%d^{%d}$.' % (['hai', 'ba'][k - 2], a, N), 'giai': buoc(*ds), 'dap': '$\\overline{\\ldots %s}$.' % str(K).zfill(k), 'may': {'hoi': 'Số tạo bởi %s chữ số tận cùng' % ['hai', 'ba'][k - 2], 'dap': [K]}}

XEP = [('Một đội văn nghệ xếp hàng {0} thì thừa {1} người, xếp hàng {2} thì thừa {3} người, xếp hàng {4} thì thừa {5} người. Biết đội có từ {6} đến {7} người. Hỏi đội có bao nhiêu người?'), ('Một rổ trứng, nếu xếp mỗi khay {0} quả thì thừa {1} quả, mỗi khay {2} quả thì thừa {3} quả, mỗi khay {4} quả thì thừa {5} quả. Số trứng trong khoảng từ {6} đến {7}. Hỏi rổ có bao nhiêu quả trứng?')]
@dang('sh', 'Hệ phương trình đồng dư', 'tinh', n=44)
def he_dong_du(r, t):
    r"""Giải lần lượt từng phương trình và thế dần: từ $x\equiv r\pmod M$ đặt $x=r+Mk$, thay vào phương trình kế tiếp để tìm $k$.

    - Nếu các modulo đôi một nguyên tố cùng nhau thì hệ luôn có nghiệm duy nhất theo modulo tích (định lý Trung Hoa về số dư).
    - Nếu không, hệ $x\equiv a\pmod m$, $x\equiv b\pmod n$ có nghiệm khi và chỉ khi $\gcd(m,n)\mid a-b$; nghiệm duy nhất theo modulo $\operatorname{lcm}(m,n)$.
    - Phương trình $ax\equiv b\pmod m$ phải được đưa về dạng $x\equiv c$ trước, bằng cách nhân với nghịch đảo của $a$."""
    n = 2 if t < .25 else 3; H = int(7 + 14 * t); ms = [r.randint(3, H) for _ in range(n)]
    if len(set(ms)) < n: return
    kieu = r.choice(['thuong', 'heso', 'doi', 'chung']); chung = any(gcd(ms[i], ms[j]) > 1 for i in range(n) for j in range(i))
    if kieu != 'chung' and chung: return
    if kieu == 'chung' and not chung: return
    L = math.lcm(*ms); x = r.randint(1, L - 1); rs = [x % m for m in ms]
    if len(set(rs)) == 1 or 0 in rs and kieu == 'doi': return
    sai = kieu == 'chung' and r.random() < .3
    if sai: rs[-1] = (rs[-1] + 1) % ms[-1]
    hs = [1] * n; ds = []
    if kieu == 'heso' and t > .2:
        hs = [r.choice([c for c in range(1, m) if gcd(c, m) == 1]) for m in ms]
        if all(h == 1 for h in hs): return
    vp_ = [h * q % m for h, q, m in zip(hs, rs, ms)]
    if any(h > 1 for h in hs):
        s = []
        for h, v, m, q in zip(hs, vp_, ms, rs):
            if h == 1: continue
            u = pow(h, -1, m); s.append('Vì $%d\\cdot %d\\equiv 1\\pmod{%d}$ nên $%s\\equiv %d\\pmod{%d}$ tương đương $x\\equiv %d\\cdot %d\\equiv %d\\pmod{%d}$.' % (h, u, m, da((h, 'x')), v, m, u, v, q, m))
        ds.append(('Đưa từng phương trình về dạng $x\\equiv c$', '\n\n'.join(s)))
    R, M = rs[0], ms[0]; vn = False
    for i in range(1, n):
        a, m = rs[i], ms[i]; g = gcd(M, m); d = a - R; tt = 'Đặt $x=%s$, thay vào $x\\equiv %d\\pmod{%d}$ được $%s\\equiv %d\\pmod{%d}$, tức $%s\\equiv %d\\pmod{%d}$.' % (da((R, ''), (M, 'k')), a, m, da((R, ''), (M, 'k')), a, m, da((M % m, 'k')) if M % m else '0', d % m, m)
        if d % g:
            tt += ' Vế trái luôn chia hết cho $%d$ còn $%d$ thì không, mà $%d\\mid %d$. Vô lí.' % (g, d % m, g, m); ds.append(('Thế vào phương trình thứ %s' % ['hai', 'ba'][i - 1], tt)); vn = True; break
        m2 = m // g; A, D = (M // g) % m2 if m2 > 1 else 0, (d // g) % m2 if m2 > 1 else 0
        if m2 == 1: tt += ' Điều này luôn đúng nên phương trình không cho thêm thông tin.'; ds.append(('Thế vào phương trình thứ %s' % ['hai', 'ba'][i - 1], tt)); continue
        if g > 1: tt += ' Chia cả ba số cho $%d$: $%s\\equiv %d\\pmod{%d}$.' % (g, da((A, 'k')) if A else '0', D, m2)
        k = D * pow(A, -1, m2) % m2
        if A != 1: tt += ' Vì $%d\\cdot %d\\equiv 1\\pmod{%d}$ nên $k\\equiv %d\\pmod{%d}$.' % (A, pow(A, -1, m2), m2, k, m2)
        R2, M2 = R + M * k, M * m2; tt += ' Đặt $k=%s$ thì $x=%s$, tức\n%s' % (da((k, ''), (m2, 'l')), da((R2, ''), (M2, 'l')), hien('x\\equiv %s.' % m_(R2, M2), i)); R, M = R2, M2
        ds.append(('Thế vào phương trình thứ %s' % ['hai', 'ba'][i - 1], tt))
    dung = [z for z in range(L) if all((h * z - v) % m == 0 for h, v, m in zip(hs, vp_, ms))]; assert dung == ([] if vn else [R]) and (vn or M == L)
    he = '\\begin{cases}\n' + ' \\\\\n'.join('%s\\equiv %d\\pmod{%d}' % (da((h, 'x')), v, m) for h, v, m in zip(hs, vp_, ms)) + '\n\\end{cases}'
    if vn: return {'de': 'Giải hệ phương trình đồng dư\n$$%s$$' % he, 'giai': buoc(*ds), 'dap': 'Hệ vô nghiệm.', 'may': {'hoi': 'Hệ có nghiệm không? 1 là có, 0 là không', 'dap': [0]}}
    thu = '; '.join('$%s=%d\\cdot %d+%d$' % (so(h * R) if h == 1 else '%d\\cdot %d' % (h, R), m, h * R // m, v) for h, v, m in zip(hs, vp_, ms)) + '.'
    if kieu == 'doi' and n == 3:
        lo = L * r.randint(0, 2) + r.randint(0, R); lo = max(10, lo // 10 * 10); hi = lo + L // 10 * 10; S = [z for z in range(lo, hi + 1) if z % L == R]
        if len(S) != 1: return
        ds.append(('Chọn nghiệm trong khoảng đã cho', 'Các số có dạng $%s$ với $l\\in\\mathbb N$; trong khoảng từ $%d$ đến $%d$ chỉ có $%d$.' % (da((R, ''), (L, 'l')), lo, hi, S[0])))
        ds.insert(0, ('Lập hệ', 'Gọi số cần tìm là $x$. Ta có\n$$%s$$' % he)); z = S[0]
        return {'de': r.choice(XEP).format(*['$%d$' % q for p in zip(ms, rs) for q in p], '$%d$' % lo, '$%d$' % hi), 'giai': buoc(*ds, thu='; '.join('$%d=%d\\cdot %d+%d$' % (z, m, z // m, v) for v, m in zip(rs, ms)) + '.'), 'dap': '$%d$.' % z, 'may': {'hoi': 'Số cần tìm', 'dap': [z]}}
    return {'de': 'Giải hệ phương trình đồng dư\n$$%s$$' % he, 'giai': buoc(*ds, thu='Với $x=%d$: ' % R + thu), 'dap': '$x\\equiv %s$.' % m_(R, L), 'may': {'hoi': 'Nghiệm tự nhiên nhỏ nhất', 'dap': [R]}}

@dang('sh', 'Cấp của một số theo modulo', 'tinh', n=44)
def cap_(r, t):
    r"""Cấp của $a$ theo modulo $m$ (với $\gcd(a,m)=1$) là số nguyên dương $d$ nhỏ nhất sao cho $a^d\equiv 1\pmod m$. Khi đó
    $$a^n\equiv 1\pmod m\iff d\mid n,\qquad a^i\equiv a^j\pmod m\iff i\equiv j\pmod d.$$
    Vì $d\mid\varphi(m)$ nên bắt đầu từ $\varphi(m)$ và chia bớt từng ước nguyên tố chừng nào luỹ thừa còn bằng $1$. Dừng ở $d$ khi $a^{d/q}\not\equiv 1$ với mọi ước nguyên tố $q$ của $d$."""
    m = r.randint(7, int(25 + 110 * t)); a = r.randint(2, m - 2); f = phi(m)
    if gcd(a, m) > 1 or f < 4: return
    d = cap_mod(a, m); k = r.choice(['cap', 'mu', 'mu'] if t > .3 else ['cap', 'mu'])
    if d < 3: return
    if k == 'cap':
        e = f; L = []
        for q in sorted(pt(f)):
            while e % q == 0:
                v = pow(a, e // q, m); L.append('%d^{%d/%d}=%d^{%d}&\\equiv %s' % (a, e, q, a, e // q, m_(v, m)))
                if v != 1: break
                e //= q
        assert e == d
        s1 = ('$%d$ là số nguyên tố nên $\\varphi(%d)=%d$' % (m, m, f) if nto(m) else '$\\varphi(%d)=\\varphi(%s)=%d$' % (m, ptt(m), f)) + ', và $%d=%s$. Cấp $d$ của $%d$ là ước của $%d$.' % (f, ptt(f), a, f)
        s2 = 'Mỗi lần số mũ mới vẫn cho kết quả $1$ thì thay số mũ bởi số đó, ngược lại thì giữ nguyên:\n' + can(L)
        s3 = '$%d^{%d}\\equiv 1$ nhưng %s nên $d=%d$.' % (a, d, ' và '.join('$%d^{%d}\\not\\equiv 1$' % (a, d // q) for q in sorted(pt(d))), d)
        return {'de': 'Tìm cấp của $%d$ theo modulo $%d$, từ đó tìm tất cả số nguyên dương $n$ để $%d\\mid %d^n-1$.' % (a, m, m, a), 'giai': buoc(('Tính $\\varphi$', s1), ('Chia bớt các ước nguyên tố', s2), ('Kết luận về cấp', s3), ('Các giá trị của $n$', '$%d\\mid %d^n-1$ khi và chỉ khi $%d\\mid n$.' % (m, a, d))), 'dap': 'Cấp bằng $%d$; $n=%dk$ với $k\\in\\mathbb N^*$.' % (d, d), 'may': {'hoi': 'Cấp của %d theo mod %d' % (a, m), 'dap': [d]}}
    if d > 16: return
    H = {pow(a, i, m): i for i in range(d)}; cong_ = r.random() < .4; b = r.choice(list(H)[1:]) if r.random() < .8 else r.choice([z for z in range(2, m) if gcd(z, m) == 1])
    if b == 1: return
    vt = '%d^n+%d' % (a, m - b) if cong_ else '%d^n-%d' % (a, b); de = 'Tìm tất cả số nguyên dương $n$ để $%s$ chia hết cho $%d$.' % (vt, m)
    s1 = ('Điều kiện là $%d^n\\equiv %s$. ' % (a, ('-%d\\equiv ' % (m - b) if cong_ else '') + m_(b, m))) + 'Tính lần lượt các luỹ thừa của $%d$ theo mod $%d$:\n' % (a, m) + bang([('n', list(range(1, d + 1))), ('%d^n' % a, [pow(a, i, m) for i in range(1, d + 1)])], 8) + '\n\nVậy cấp của $%d$ là $%d$, các số dư lặp lại với chu kì $%d$.' % (a, d, d)
    if b not in H: return {'de': de, 'giai': buoc(('Lập bảng luỹ thừa', s1), ('Đối chiếu', 'Số $%d$ không xuất hiện trong bảng, nên không có $n$ nào.' % b)), 'dap': 'Không tồn tại $n$.', 'may': {'hoi': 'Có n thoả mãn không? 1 là có, 0 là không', 'dap': [0]}}
    i = H[b]; assert [n for n in range(1, 60) if (pow(a, n, m) - b) % m == 0] == [n for n in range(1, 60) if n % d == i]
    return {'de': de, 'giai': buoc(('Lập bảng luỹ thừa', s1), ('Đối chiếu', 'Trong một chu kì chỉ có $n=%d$ cho số dư $%d$. Vậy $n\\equiv %d\\pmod{%d}$.' % (i, b, i, d)), thu='$n=%d$: $%d^{%d}%s=%s=%d\\cdot %s$.' % (i, a, i, ('+%d' % (m - b)) if cong_ else '-%d' % b, so(a ** i + (m - b if cong_ else -b)), m, so((a ** i + (m - b if cong_ else -b)) // m)) if a ** i < 10 ** 9 else None), 'dap': '$n\\equiv %d\\pmod{%d}$.' % (i, d), 'may': {'hoi': 'n nguyên dương nhỏ nhất', 'dap': [i]}}

@dang('sh', 'Chia hết có cả luỹ thừa và đa thức của n', 'tinh+', n=36)
def mu_da_thuc(r, t):
    r"""Muốn tìm $n$ để $p\mid a^n+bn+c$, chú ý hai chu kì khác nhau: $a^n$ phụ thuộc $n$ theo modulo $d$ (cấp của $a$ theo modulo $p$), còn $bn+c$ phụ thuộc $n$ theo modulo $p$.

    Với mỗi số dư $i$ của $n$ khi chia cho $d$, giá trị $a^n\equiv a^i$ là cố định, nên điều kiện trở thành phương trình bậc nhất theo modulo $p$. Vì $d\mid p-1$ nên $\gcd(d,p)=1$, ghép lại bằng định lý Trung Hoa được một lớp theo modulo $pd$."""
    p = r.choice([5, 7, 11, 13, 17, 19, 31] if t > .4 else [5, 7, 11, 13]); a = r.randint(2, p - 2); d = cap_mod(a, p); b, c = r.randint(1, p - 1), r.randint(-9, 9)
    if not 2 <= d <= 6 or (t < .3 and d > 4): return
    if r.random() < .5: b = -b
    P = da((1, '%d^n' % a), (b, 'n'), (c, '')); nb = pow(b, -1, p); H = []; KQ = []
    for i in range(d):
        v = pow(a, i, p); x = (-c - v) * nb % p; z = next(z for z in range(p * d) if z % d == i and z % p == x); H.append((i, v, x, z)); KQ.append(z)
    assert sorted(KQ) == [n for n in range(p * d) if (pow(a, n, p) + b * n + c) % p == 0]
    s1 = 'Cấp của $%d$ theo modulo $%d$ là $%d$ vì %s.' % (a, p, d, ', '.join('$%d^{%d}\\equiv %d$' % (a, i, pow(a, i, p)) for i in range(1, d + 1)))
    s2 = 'Điều kiện là $%s\\equiv %s\\pmod{%d}$.%s' % (da((b, 'n')), da((-c, ''), (-1, '%d^n' % a)), p, '' if b % p == 1 else ' Nhân với $%d$ (vì $%s\\cdot %d\\equiv 1$): $n\\equiv %s\\pmod{%d}$.' % (nb, ng(b), nb, '%d(%s)' % (nb, da((-c, ''), (-1, '%d^n' % a))) if c else '-%d\\cdot %d^n' % (nb, a), p)) + ' Lập bảng theo $i$ là số dư của $n$ khi chia cho $%d$:\n' % d + bang([('i', [h[0] for h in H]), ('%d^n \\bmod %d' % (a, p), [h[1] for h in H]), ('n \\bmod %d' % p, [h[2] for h in H]), ('n \\bmod %d' % (p * d), [h[3] for h in H])])
    n0 = min(z for z in KQ if z > 0); K = sorted(KQ)
    return {'de': 'Tìm tất cả số nguyên dương $n$ để $%d\\mid %s$.' % (p, P), 'giai': buoc(('Chu kì của luỹ thừa', s1), ('Giải theo từng số dư của $n$', s2), ('Ghép lại', 'Mỗi cột cho $n\\equiv i\\pmod{%d}$ và $n$ có số dư đã biết theo mod $%d$; dòng cuối là nghiệm chung theo mod $%d$.' % (d, p, p * d)), thu='$n=%d$: $%s=%s=%d\\cdot %s$.' % (n0, P.replace('^n', '^{%d}' % n0).replace('%sn' % (so(b) if abs(b) != 1 else '-' if b < 0 else ''), '%s\\cdot %d' % (so(b), n0)) if abs(b) > 1 else '%d^{%d}%s' % (a, n0, cong(b * n0) + (cong(c) if c else '')), so(a ** n0 + b * n0 + c), p, so((a ** n0 + b * n0 + c) // p)) if a ** n0 < 10 ** 9 else None),
            'dap': '$n$ chia cho $%d$ có số dư thuộc $\\{%s\\}$.' % (p * d, ';'.join(map(str, K))), 'may': {'hoi': 'n nguyên dương nhỏ nhất', 'dap': [n0]}}
