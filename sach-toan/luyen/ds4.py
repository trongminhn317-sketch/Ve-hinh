# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Đại số, phần 4: phương trình và tham số."""
from khung import *

def khoang(R, S):
    """R: các mốc tăng dần (Fraction), S: danh sách đoạn con được nhận [(i, mở/đóng trái, phải)] -> chuỗi"""
    return ' \\cup '.join(S)

@dang('ds', 'Tam thức bậc hai không đổi dấu', n=40)
def tamthuc(r, t):
    r"""Với $f(x)=ax^2+bx+c$, $a\ne 0$, $\Delta=b^2-4ac$ (hoặc $\Delta'=b'^2-ac$ khi $b=2b'$):

    - $f(x)>0$ với mọi $x$ khi và chỉ khi $a>0$ và $\Delta<0$.
    - $f(x)\ge 0$ với mọi $x$ khi và chỉ khi $a>0$ và $\Delta\le 0$. Đổi dấu $a$ cho hai trường hợp $f(x)<0$, $f(x)\le 0$.

    Nếu hệ số $a$ chứa tham số thì phải xét riêng trường hợp $a=0$."""
    k = r.choice([0, 0, 1, 1, 2]) if t > .25 else 0; m0 = r.randint(-4, 4); p1, p0 = r.randint(-3, 3), r.randint(-5, 5); q1, q0 = r.randint(-4, 5), r.randint(-6, 9)
    A = [1 if k == 0 else -k * m0, 0 if k == 0 else k]   # a(m)=k(m-m0)
    if p1 == 0 and q1 == 0: return
    B = [p0, p1]; C = [q0, q1]; D = [x - y for x, y in zip(nhan(B, B), nhan(A, C) + [0, 0, 0])]
    while len(D) > 1 and D[-1] == 0: D.pop()
    dau = r.choice(['>', '\\ge']) if k == 0 else r.choice(['>', '\\ge', '<', '\\le']); chieu = 1 if dau in ('>', '\\ge') else -1; chat = dau in '><'
    if len(D) < 3: return
    ng_ = nghiem(D[2], D[1], D[0])
    if len(ng_) != 2 or any(not isinstance(z[0], F) for z in ng_) or D[2] == 0: return
    u, v = ng_[0][0], ng_[1][0]; f = lambda m, x: gt(A, m) * x * x + 2 * gt(B, m) * x + gt(C, m)
    def dung(m):
        a, b, c = gt(A, m), gt(B, m), gt(C, m); d = b * b - a * c
        if a == 0: return b == 0 and (c * chieu > 0 if chat else c * chieu >= 0)
        return a * chieu > 0 and (d < 0 if chat else d <= 0)
    # tập nghiệm trên trục m: các mốc u, v, m0
    M = sorted({u, v} | ({F(m0)} if k else set())); diem = [M[0] - 1] + [x for a, b in zip(M, M[1:]) for x in (a, (a + b) / 2)] + [M[-1], M[-1] + 1]; ok = [dung(x) for x in diem]; kq = []; i = 0; ten = lambda j: '-\\infty' if j < 0 else '+\\infty' if j >= len(M) else ps(M[j])
    while i < len(diem):
        if not ok[i]: i += 1; continue
        j = i
        while j + 1 < len(diem) and ok[j + 1]: j += 1
        if i == j and i % 2: kq.append('\\{%s\\}' % ten((i - 1) // 2))
        else: kq.append('%s%s;%s%s' % ('\\left[' if i % 2 else '\\left(', ten((i - 1) // 2) if i % 2 else ten(i // 2 - 1), ten((j - 1) // 2) if j % 2 else ten(j // 2), '\\right]' if j % 2 else '\\right)'))
        i = j + 1
    if len(kq) != 1 and not (not kq and r.random() < .25): return
    for z in range(-60, 61):
        m = F(z, 4); d = dung(m); a4, b4, c4 = [chieu * (H[0] * 4 + H[1] * z) for H in (A, B, C)]; vals = [a4 * x * x + 6 * b4 * x + 9 * c4 for x in range(-90, 91)]   # f nhân 36, x = x/3
        if d: assert all(w > 0 if chat else w >= 0 for w in vals)
    a_ = da((k, 'm'), (-k * m0, '')) if k else '1'; b_ = lambda h: da((h * p1, 'm'), (h * p0, '')); c_ = da((q1, 'm'), (q0, '')); hx = ('(%s)x^2' % a_ if m0 else da((k, 'mx^2'))) if k else 'x^2'
    bx = da((2 * p0, 'x')) if not p1 else da((2 * p1, 'mx')) if not p0 else (lambda g: da((2 * g, '(%s)x' % da((p1 // g, 'm'), (p0 // g, '')))))(gcd(p1, p0) * (1 if p1 > 0 else -1))
    fx = hx + (cg(bx) if p1 or p0 else '') + (cg(c_) if c_ != '0' else ''); dm = dt(D, 'm'); ds = []
    if k:
        b0, c0 = gt(B, m0), gt(C, m0); ds.append(('Trường hợp $m=%d$' % m0, 'Bất phương trình trở thành $%s %s 0$, %s.' % (da((2 * b0, 'x'), (c0, '')), dau, ('đúng với mọi $x$, nhận $m=%d$' % m0) if dung(m0) else 'không đúng với mọi $x$, loại')))
    nua = '%s\\le m\\le %s' % (ps(u), ps(v)) if not chat else '%s<m<%s' % (ps(u), ps(v)); ngoai = 'm%s %s$ hoặc $m%s %s' % ('<' if chat else '\\le', ps(u), '>' if chat else '\\ge', ps(v)); dk = nua if D[2] > 0 else ngoai
    ds.append(('Điều kiện' if not k else 'Trường hợp $m\\ne %d$' % m0, 'Yêu cầu tương đương với $%s\\Delta\'%s 0$, trong đó\n%s' % ('%s %s 0$ và $' % (a_, '>' if chieu > 0 else '<') if k else '', '<' if chat else '\\le', hien("\\Delta'=%s-%s=%s." % ('(%s)^2' % b_(1) if p1 and p0 or p1 not in (0, 1) else '%s^2' % (ng(p0) if not p1 else 'm'), ('(%s)(%s)' % (a_, c_) if m0 else '%s(%s)' % (a_, c_)) if k else '(%s)' % c_ if q1 and q0 or c_.startswith('-') else c_, dm), 1))))
    ds.append(('Giải theo $m$', "$\\Delta'%s 0$ khi và chỉ khi $%s$.%s" % ('<' if chat else '\\le', dk, ' Kết hợp $%s %s 0$, tức $m%s %d$%s.' % (a_, '>' if chieu > 0 else '<', '>' if chieu > 0 else '<', m0, ', và trường hợp $m=%d$' % m0 if dung(m0) else '') if k else '')))
    return {'de': 'Tìm tất cả các giá trị của tham số $m$ để $%s %s 0$ với mọi số thực $x$.' % (fx, dau), 'giai': buoc(*ds), 'dap': '$m\\in %s$.' % kq[0] if kq else 'Không có giá trị $m$ nào.', 'may': {'hoi': "Hai nghiệm m của Δ' = 0, từ bé đến lớn", 'dap': [str(u), str(v)]}}

@dang('ds', 'Phương trình bậc bốn quy về bậc hai', 'tinh', n=44)
def bac4(r, t):
    r"""Các dạng quen thuộc:

    - $(x+a)(x+b)(x+c)(x+d)=k$ với $a+d=b+c$: nhân $(x+a)(x+d)$ và $(x+b)(x+c)$, đặt $t=x^2+(a+d)x$.
    - $ax^4+bx^3+cx^2\pm bx+a=0$ (hồi quy): chia cho $x^2$, đặt $t=x\pm\frac1x$, khi đó $x^2+\frac1{x^2}=t^2\mp 2$.
    - $(x+a)^4+(x+b)^4=c$: đặt $y=x+\frac{a+b}2$ để mất bậc lẻ.
    - $x^4=ax^2+bx+c$: thêm $2mx^2+m^2$ vào hai vế để vế phải thành bình phương."""
    kieu = r.choice(['tich', 'tich', 'hoi', 'hoi', 'tong', 'ferrari'] if t > .3 else ['tich', 'tich', 'hoi', 'tong'])
    if kieu == 'tich':
        a, b, c = r.randint(-6, 6), r.randint(-6, 6), r.randint(-6, 6); d = b + c - a
        if len({a, b, c, d}) < 4 or abs(d) > 8: return
        s = a + d; p, q = a * d, b * c; t1 = r.randint(-12, 24); k = (t1 + p) * (t1 + q); t2 = -(p + q) - t1
        if k == 0 or t1 == t2 or abs(k) > 1500: return
        T = sorted({t1, t2}); L = []; X = []
        for u in T: n = nghiem(1, s, -u); L.append('- $t=%s$: $%s=0$, %s.' % (so(u), da((1, 'x^2'), (s, 'x'), (-u, '')), 'được %s' % ke(['x=' + z[1] for z in n]) if n else '$\\Delta=%s<0$, vô nghiệm' % so(s * s + 4 * u))); X += n
        if not X: return
        f = lambda h: '(x%s)' % cong(h) if h else 'x'; X.sort(key=lambda z: float(z[0])); V = lambda x: (x + a) * (x + b) * (x + c) * (x + d) - k
        for z in X: assert abs(V(float(z[0]))) < 1e-5 * (1 + abs(k))
        th = sorted([a, b, c, d]); tx = lambda h: 't%s' % cong(h) if h else 't'
        g = buoc(('Ghép cặp', 'Vì $%s+%s=%s+%s=%s$ nên viết phương trình thành\n%s' % (ng(a), ng(d), ng(b), ng(c), so(s), hien('(%s)(%s)=%s.' % (da((1, 'x^2'), (s, 'x'), (p, '')), da((1, 'x^2'), (s, 'x'), (q, '')), so(k)), 1))), ('Đặt ẩn phụ', 'Đặt $t=%s$: $%s%s=%s$, tức $%s=0$, được %s.' % (da((1, 'x^2'), (s, 'x')), *sorted([tx(p) if not p else '(%s)' % tx(p), tx(q) if not q else '(%s)' % tx(q)], key=len), so(k), da((1, 't^2'), (p + q, 't'), (p * q - k, '')), ke(['t=%s' % so(u) for u in T]))), ('Tìm $x$', '\n'.join(L))); de = '%s=%s' % (''.join(sorted((f(h) for h in th), key=len)), so(k))
    elif kieu == 'hoi':
        a = r.choice([1, 1, 2, 3, 6]); e = r.choice([1, -1]); t1, t2 = F(r.randint(-10, 10), r.choice([1, 2, 3])), F(r.randint(-10, 10), r.choice([1, 1, 2])); b, c0 = -a * (t1 + t2), a * t1 * t2; c = c0 + 2 * a * e   # a(t^2-2e)+bt+c=0 -> a t^2+bt+(c-2ae)=0
        if b.denominator > 1 or c.denominator > 1 or t1 == t2 or b == 0 or gcd(gcd(a, int(b)), int(c)) > 1: return
        b, c = int(b), int(c); P = [a, e * b, c, b, a]; L = []; X = []
        for u in sorted((t1, t2)):
            dn = u.denominator; n = nghiem(dn, -u.numerator, e * dn); pt2 = da((dn, 'x^2'), (-u.numerator, 'x'), (e * dn, '')); L.append('- $t=%s$: $%s=0$, %s.' % (ps(u), pt2, 'được %s' % ke(['x=' + z[1] for z in n]) if n else '$\\Delta<0$, vô nghiệm')); X += n
        if not X: return
        X = sorted({z[1]: z for z in X}.values(), key=lambda z: float(z[0])); de = dt(P) + '=0'; tt = 'x%s\\dfrac1x' % ('+' if e > 0 else '-')
        for z in X: assert abs(gt(P, float(z[0]))) < 1e-5 * (1 + abs(float(z[0]))) ** 4 * 60
        g = buoc(('Chia cho $x^2$', '$x=0$ không là nghiệm. Chia hai vế cho $x^2$ rồi nhóm:\n%s' % hien('%s%s%s=0.' % (da((a, '\\left(x^2+\\dfrac1{x^2}\\right)')), cg(da((b, '\\left(%s\\right)' % tt))), cong(c) if c else ''), 1)), ('Đặt ẩn phụ', 'Đặt $t=%s$ thì $x^2+\\dfrac1{x^2}=t^2%s2$. Phương trình thành $%s=0$, được %s.' % (tt, '-' if e > 0 else '+', da((a, 't^2'), (b, 't'), (c - 2 * a * e, '')), ke(['t=' + ps(u) for u in sorted((t1, t2))]))), ('Tìm $x$', '\n'.join(L)))
    elif kieu == 'tong':
        a = r.randint(-7, 7); h = r.randint(1, 3); b = a + 2 * h; m = a + h; y = r.randint(1, 5); k = 2 * (y ** 4 + 6 * h * h * y * y + h ** 4); de = '(x%s)^4+(x%s)^4=%s' % (cong(a), cong(b), so(k))
        if not a or not b: return
        X = nghiem(1, 2 * m, m * m - y * y); assert all((z[0] + a) ** 4 + (z[0] + b) ** 4 == k for z in X); u2 = -(y * y + 6 * h * h); ym = 'x%s' % cong(m) if m else 'x'
        g = buoc(('Đặt ẩn phụ', 'Trung bình cộng của $%s$ và $%s$ là $%s$. Đặt $y=%s$ thì phương trình là $(y%s)^4+(y%s)^4=%s$.' % (so(a), so(b), so(m), ym, cong(-h), cong(h), so(k))), ('Khai triển', 'Các bậc lẻ triệt tiêu:\n%s\nRút gọn: $%s=0$.' % (hien('%s=%s.' % (da((2, 'y^4'), (12 * h * h, 'y^2'), (2 * h ** 4, '')), so(k)), 1), da((1, 'y^4'), (6 * h * h, 'y^2'), (h ** 4 - k // 2, '')))), ('Giải theo $y^2$', '$y^2=%d$ hoặc $y^2=%s$ (loại). Vậy $y=\\pm %d$, %s.' % (y * y, so(u2), y, ke(['x=' + z[1] for z in X]))))
    else:
        m, p, q = r.randint(-5, 5), r.randint(1, 3), r.choice([i for i in range(-5, 6) if i]); A, B, C = p * p - 2 * m, 2 * p * q, q * q - m * m   # (x^2+m)^2=(px+q)^2
        if not m: return
        X = nghiem(1, -p, m - q) + nghiem(1, p, m + q)
        if not X or not A: return
        X = sorted({z[1]: z for z in X}.values(), key=lambda z: float(z[0])); de = 'x^4=%s' % da((A, 'x^2'), (B, 'x'), (C, '')); n1, n2 = nghiem(1, -p, m - q), nghiem(1, p, m + q)
        for z in X: x = float(z[0]); assert abs(x ** 4 - A * x * x - B * x - C) < 1e-6 * (1 + abs(x)) ** 4 * 50
        w = lambda n, D: 'được %s' % ke(['x=' + z[1] for z in n]) if n else '$\\Delta=%s<0$, vô nghiệm' % so(D); xm = 'x^2%s' % cong(m); pq = da((p, 'x'), (q, ''))
        g = buoc(('Thêm số hạng để thành bình phương', 'Cộng $%s$ vào hai vế:\n%s' % (da((2 * m, 'x^2'), (m * m, '')), hien('(%s)^2=%s=(%s)^2.' % (xm, da((p * p, 'x^2'), (B, 'x'), (q * q, '')), pq), 1))), ('Tách thành hai phương trình', '- $%s=%s$, tức $%s=0$: %s.\n- $%s=-(%s)$, tức $%s=0$: %s.' % (xm, pq, da((1, 'x^2'), (-p, 'x'), (m - q, '')), w(n1, p * p - 4 * (m - q)), xm, pq, da((1, 'x^2'), (p, 'x'), (m + q, '')), w(n2, p * p - 4 * (m + q)))))
    return {'de': 'Giải phương trình $%s$ trên tập số thực.' % de, 'giai': g, 'dap': ke(['x=' + z[1] for z in X], '; ', '; ') + '.', 'may': {'hoi': 'Số nghiệm thực phân biệt', 'dap': [len(X)]}}

@dang('ds', 'Phương trình vô tỉ', 'tinh', n=44)
def voti(r, t):
    r"""Các hướng thường dùng, luôn viết điều kiện trước và thử lại sau:

    - $\sqrt{A}=B$ tương đương với $B\ge 0$ và $A=B^2$.
    - $\sqrt A\pm\sqrt B=C$: chuyển vế rồi bình phương, hoặc nhân liên hợp để lập thêm một phương trình bậc nhất theo $\sqrt A,\sqrt B$.
    - Biểu thức dưới căn lặp lại ở ngoài: đặt căn đó làm ẩn phụ.
    - Nhẩm được nghiệm $x_0$: tách để xuất hiện $x-x_0$ bằng liên hợp, rồi chứng tỏ nhân tử còn lại khác $0$."""
    kieu = r.choice(['mot', 'mot', 'hai', 'hieu', 'an', 'an'])
    if kieu == 'mot':
        c, d, x0 = r.choice([1, 1, 2, -1]), r.randint(-7, 7), r.randint(-6, 12); y0 = c * x0 + d
        if y0 < 0: return
        a = r.choice([1, 2, 3, 4, 5, 6, 7, -1, -2, -3]); b = y0 * y0 - a * x0; e = [d * d - b, 2 * c * d - a, c * c]; ns = nghiem(e[2], e[1], e[0])
        if any(not isinstance(z[0], F) for z in ns) or len(ns) < 2 or (not b and not d): return
        ok = [z for z in ns if c * z[0] + d >= 0]; bad = [z for z in ns if c * z[0] + d < 0]; vt, vp_ = '\\sqrt{%s}' % da((a, 'x'), (b, '')), da((c, 'x'), (d, ''))
        for z in ok: assert a * z[0] + b == (c * z[0] + d) ** 2
        g = buoc(('Bình phương có điều kiện', '$%s=%s$ tương đương với\n$$\\begin{cases}\n%s\\ge 0 \\\\\n%s=(%s)^2\n\\end{cases}$$' % (vt, vp_, vp_, da((a, 'x'), (b, '')), vp_)), ('Giải phương trình', 'Rút gọn phương trình sau: $%s=0$, được %s.' % (dt(e), ke(['x=' + z[1] for z in ns]))), ('Đối chiếu điều kiện', '\n'.join('- $x=%s$: $%s=%s$, %s.' % (z[1], vp_, ps(c * z[0] + d), 'nhận' if c * z[0] + d >= 0 else 'loại') for z in ns))); de = '%s=%s' % (vt, vp_); X = ok
    elif kieu in ('hai', 'hieu'):
        a, b, x0 = r.randint(1, 5), r.randint(1, 5), r.randint(-3, 10); u, v = r.randint(1, 7), r.randint(0, 6); p, q = u * u - a * x0, v * v - b * x0; s = 1 if kieu == 'hai' else -1; C = u + s * v
        if a == b and p == q or C <= 0 or max(abs(p), abs(q)) > 60: return
        A, B = da((a, 'x'), (p, '')), da((b, 'x'), (q, ''))   # sqrt A + s sqrt B = C -> A = C^2 - 2 s C sqrtB + B
        # (a-b)x + p-q-C^2 = -2sC sqrtB
        k, l = a - b, p - q - C * C; e = [l * l - 4 * C * C * q, 2 * k * l - 4 * C * C * b, k * k]; ns = nghiem(e[2], e[1], e[0]) if k else [(F(-e[0], e[1]), ps(F(-e[0], e[1])))]
        if any(not isinstance(z[0], F) for z in ns) or max(map(abs, e)) > 9000: return
        kt = lambda x: a * x + p >= 0 and b * x + q >= 0 and abs(math.sqrt(a * x + p) + s * math.sqrt(b * x + q) - C) < 1e-9; X = [z for z in ns if kt(z[0])]; vp_ = da((k, 'x'), (l, '')) if k else so(l); h = -2 * s * C
        g = buoc(('Điều kiện và chuyển vế', 'Điều kiện $%s\\ge 0$, $%s\\ge 0$. Viết $\\sqrt{%s}=%d%s\\sqrt{%s}$ rồi bình phương%s:\n%s' % (A, B, A, C, '-' if s > 0 else '+', B, ', với điều kiện $\\sqrt{%s}\\le %d$' % (B, C) if s > 0 else '', hien('%s=%s\\sqrt{%s}.' % (vp_, so(h), B), 1))), ('Bình phương lần hai', 'Từ (1) suy ra $(%s)^2=%d(%s)$, tức $%s=0$, được %s.' % (vp_, h * h, B, dt(e) if k else da((e[1], 'x'), (e[0], '')), ke(['x=' + z[1] for z in ns]))), ('Thử vào phương trình đầu', '\n'.join('- $x=%s$: %s.' % (z[1], 'vế trái bằng $%s%s%s=%d$, nhận' % (ca2(a * z[0] + p), '+' if s > 0 else '-', ca2(b * z[0] + q), C) if kt(z[0]) else 'loại' + (' vì vế trái bằng $%s%s%s$' % (ca2(a * z[0] + p), '+' if s > 0 else '-', ca2(b * z[0] + q)) if a * z[0] + p >= 0 and b * z[0] + q >= 0 else ' vì vi phạm điều kiện')) for z in ns))); de = '\\sqrt{%s}%s\\sqrt{%s}=%d' % (A, '+' if s > 0 else '-', B, C)
    else:
        p, h = r.randint(-7, 7), r.randint(-6, 14); y1, y2 = r.randint(0, 7), r.randint(-6, 7); k = y1 + y2; c = h + y1 * y2   # y^2 - k y + y1y2 = 0, y^2 = x^2+px+h -> x^2+px+c = k y
        if y1 == y2 or not k or not p or c == h: return
        Y = sorted({y1, y2}); L = []; X = []
        for y in Y:
            if y < 0: L.append('- $y=%d$: loại vì $y\\ge 0$.' % y); continue
            n = nghiem(1, p, h - y * y); L.append('- $y=%d$: $%s=0$, %s.' % (y, da((1, 'x^2'), (p, 'x'), (h - y * y, '')), 'được %s' % ke(['x=' + z[1] for z in n]) if n else '$\\Delta=%s<0$, vô nghiệm' % so(p * p - 4 * (h - y * y)))); X += n
        if not X: return
        can_ = '\\sqrt{%s}' % da((1, 'x^2'), (p, 'x'), (h, '')); de = '%s=%s' % (da((1, 'x^2'), (p, 'x'), (c, '')), da((k, can_))); X.sort(key=lambda z: float(z[0]))
        for z in X: x = float(z[0]); w = x * x + p * x + h; assert w > -1e-9 and abs(x * x + p * x + c - k * math.sqrt(max(0, w))) < 1e-6 * (1 + x * x)
        g = buoc(('Đặt ẩn phụ', 'Đặt $y=%s\\ge 0$ thì $%s=y^2%s$. Phương trình thành\n%s' % (can_, da((1, 'x^2'), (p, 'x'), (c, '')), cong(c - h), hien('%s=0.' % da((1, 'y^2'), (-k, 'y'), (c - h, '')), 1))), ('Giải theo $y$', '(1) có nghiệm %s.' % ke(['y=%d' % y for y in Y])), ('Tìm $x$', '\n'.join(L)))
    if not X and r.random() < .6: return
    return {'de': 'Giải phương trình $%s$ trên tập số thực.' % de, 'giai': g, 'dap': ke(['x=' + z[1] for z in X], '; ', '; ') + '.' if X else 'Phương trình vô nghiệm.', 'may': {'hoi': 'Số nghiệm thực phân biệt', 'dap': [len(X)]}}
def ca2(q):
    q = F(q); 
    if cphuong(q.numerator) and cphuong(q.denominator): return ps(F(isqrt(q.numerator), isqrt(q.denominator)), False)
    return '\\sqrt{%s}' % ps(q, False)
