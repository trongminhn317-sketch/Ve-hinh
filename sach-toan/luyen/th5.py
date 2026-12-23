# -*- coding: utf-8 -*-
"""Các dạng luyện kỹ năng Tổ hợp, phần 5: đồ thị, trò chơi, bất biến, phủ bảng."""
from khung import *
from itertools import permutations, combinations, product
from math import comb, perm, factorial as gth
import cmath

def tron_dinh(n, ban=2.0):
    return [ban * cmath.exp(1j * (math.pi / 2 - 2 * math.pi * i / n)) for i in range(n)]
def ve_dt(n, canh, chu, tam=False):
    m = n - 1 if tam else n; Z = tron_dinh(m) + ([0j] if tam else []); h = Hinh('dt', rong=4.6); h.chu = chu
    for i, j in canh: h.doan(Z[i], Z[j], day=.7)
    for i in range(n): h.diem(**{'ABCDEFGHI'[i]: (Z[i], None if tam and i == n - 1 else math.degrees(cmath.phase(Z[i])))})
    return h
def havel(d):
    """d: danh sách bậc. Trả về (các dãy trung gian, danh sách cạnh) hoặc None"""
    con = [[x, i] for i, x in enumerate(d)]; day = []; canh = []
    while True:
        con.sort(key=lambda z: (-z[0], z[1])); day.append([z[0] for z in con])
        if not con or con[0][0] == 0: return day, canh
        x, i = con.pop(0)
        if x > len(con): return None
        for z in con[:x]:
            z[0] -= 1; canh.append((min(i, z[1]), max(i, z[1])))
            if z[0] < 0: return None

@dang('th', 'Dãy bậc của đồ thị', 'tinh', n=40)
def daybac(r, t):
    r"""Đồ thị đơn: hai đỉnh nối nhau bằng nhiều nhất một cạnh, không có cạnh nối một đỉnh với chính nó. Để biết dãy $d_1\ge d_2\ge\cdots\ge d_n$ có là dãy bậc của một đồ thị đơn hay không:

    - **Loại nhanh:** tổng các bậc phải chẵn; không bậc nào vượt quá $n-1$; không thể vừa có đỉnh bậc $n-1$ vừa có đỉnh bậc $0$.
    - **Thuật toán Havel–Hakimi:** bỏ $d_1$, giảm $d_1$ số tiếp theo đi $1$, sắp xếp lại. Dãy cũ là dãy bậc khi và chỉ khi dãy mới là dãy bậc. Lặp lại đến khi toàn số $0$ (được) hoặc có số âm (không được).
    - **Chứng minh không tồn tại:** xét $k$ đỉnh bậc lớn nhất, tổng bậc của chúng không quá $k(k-1)+\sum_{i>k}\min(d_i,k)$."""
    n = r.randint(5, 8); co = r.random() < .5
    if co:
        E = [e for e in combinations(range(n), 2) if r.random() < r.uniform(.35, .75)]; d = sorted([sum(i in e for e in E) for i in range(n)], reverse=True)
        if d[-1] == 0 or len(set(d)) < 3: return
    else:
        d = sorted([r.randint(1, n - 1) for _ in range(n)], reverse=True)
        if sum(d) % 2 and r.random() < .75 or len(set(d)) < 3: return
    kq = havel(d); EG = [k for k in range(1, n + 1) if sum(d[:k]) > k * (k - 1) + sum(min(x, k) for x in d[k:])]; assert (kq is not None) == (sum(d) % 2 == 0 and not EG)
    if co != (kq is not None): return
    ng_ = r.random() < .5; ds = ', '.join('$%d$' % x for x in d[:-1]) + ' và $%d$' % d[-1]
    de = 'Có hay không một nhóm $%d$ người mà số người quen trong nhóm của từng người lần lượt là %s (quen nhau là quan hệ hai chiều)?' % (n, ds) if ng_ else 'Có hay không một đồ thị đơn $%d$ đỉnh có bậc các đỉnh lần lượt là %s?' % (n, ds)
    day_ = lambda x: '(%s)' % ';'.join(map(str, x))
    if co:
        D, E = kq; deg = [sum(i in e for e in E) for i in range(n)]; assert deg == d and len(set(E)) == len(E); T = 'ABCDEFGH'
        G = [('Dùng thuật toán Havel–Hakimi', 'Mỗi bước bỏ số lớn nhất $d$, giảm $d$ số lớn tiếp theo đi $1$ rồi sắp xếp lại:\n%s\nDãy cuối gồm toàn số $0$ nên dãy ban đầu là dãy bậc.' % can([('&' if i == 0 else '&\\to ') + day_(x) for i, x in enumerate(D)])), ('Dựng đồ thị', 'Đi ngược các bước, được đồ thị với các đỉnh $%s$ (theo thứ tự bậc đã cho) và các cạnh %s.\n\n@@0' % (', '.join(T[:n]), ', '.join('$%s%s$' % (T[i], T[j]) for i, j in sorted(E))))]
        return {'de': de, 'giai': buoc(*G), 'dap': 'Có.', 'hinh': [ve_dt(n, E, 'Đồ thị có dãy bậc đã cho')]}
    if sum(d) % 2: G = [('Tổng các bậc', '$%s=%d$ là số lẻ. Nhưng mỗi cạnh được tính hai lần trong tổng các bậc nên tổng này phải chẵn, mâu thuẫn.' % ('+'.join(map(str, d)), sum(d)))]
    else:
        k = EG[0]; S = sum(d[:k]); mn = [min(x, k) for x in d[k:]]
        if k == 1: G = [('Xét đỉnh bậc $%d$' % d[0], 'Đỉnh này phải nối với $%d$ đỉnh khác có bậc dương, nhưng chỉ có $%d$ đỉnh khác. Mâu thuẫn.' % (d[0], n - 1))]
        else: G = [('Xét $%d$ đỉnh có bậc lớn nhất' % k, 'Tổng bậc của chúng là $%s=%d$.' % ('+'.join(map(str, d[:k])), S)), ('Chặn trên tổng này', 'Các cạnh nối $%d$ đỉnh đó với nhau đóng góp nhiều nhất $%d\\cdot %d=%d$. Mỗi đỉnh còn lại, có bậc $d_i$, nối với nhiều nhất $\\min(d_i,%d)$ đỉnh trong số đó, đóng góp tổng cộng nhiều nhất $%s=%d$.' % (k, k, k - 1, k * (k - 1), k, '+'.join(map(str, mn)), sum(mn))), ('Mâu thuẫn', '$%d>%d+%d=%d$. Không tồn tại.' % (S, k * (k - 1), sum(mn), k * (k - 1) + sum(mn)))]
    return {'de': de, 'giai': buoc(*G), 'dap': 'Không.'}

def euler(n, E, a):
    """đường đi Euler từ a (Hierholzer), E là danh sách cạnh"""
    K = {i: [] for i in range(n)}; dung = [False] * len(E)
    for k, (i, j) in enumerate(E): K[i].append((j, k)); K[j].append((i, k))
    st = [a]; ra = []
    while st:
        u = st[-1]
        while K[u] and dung[K[u][-1][1]]: K[u].pop()
        if not K[u]: ra.append(st.pop())
        else: v, k = K[u].pop(); dung[k] = True; st.append(v)
    return ra[::-1]

@dang('th', 'Vẽ một nét: đường đi Euler', 'tinh', n=36)
def motnet(r, t):
    r"""Hình vẽ liền (đồ thị liên thông) có $2m$ đỉnh bậc lẻ (số đỉnh bậc lẻ luôn chẵn):

    - $m=0$: vẽ được một nét và trở về điểm xuất phát.
    - $m=1$: vẽ được một nét, bắt đầu và kết thúc ở hai đỉnh bậc lẻ.
    - $m\ge 2$: cần ít nhất $m$ nét, và $m$ nét là đủ.

    Lí do cần: mỗi nét đi qua một đỉnh ở giữa đường dùng hai cạnh, nên mỗi đỉnh bậc lẻ phải là đầu mút của một nét."""
    tam = r.random() < .5; n = r.randint(5, 8); m = n - 1 if tam else n; co = [(i, (i + 1) % m) for i in range(m)]; xa = [(i, j) for i, j in combinations(range(m), 2) if (j - i) % m not in (1, m - 1)] if m > 3 else []
    if tam: xa = [(i, n - 1) for i in range(m)] + (xa if r.random() < .3 else [])
    E = [e for e in co if r.random() < .9] + r.sample(xa, r.randint(1, min(len(xa), 3 + int(5 * t)))); E = sorted({(min(e), max(e)) for e in E})
    if tam and m % 2 == 0 and any((i, i + m // 2) in E for i in range(m // 2)): return
    d = [sum(i in e for e in E) for i in range(n)]
    if min(d) == 0: return
    seen = {0}; q = [0]
    for u in q:
        for e in E:
            if u in e:
                v = sum(e) - u
                if v not in seen: seen.add(v); q.append(v)
    if len(seen) < n: return
    le = [i for i in range(n) if d[i] % 2]; T = 'ABCDEFGHI'; H = ve_dt(n, E, 'Hình cần vẽ', tam); G = [('Bậc các đỉnh', bang([('\\text{đỉnh}', list(T[:n])), ('\\text{bậc}', d)], 9))]; net = max(1, len(le) // 2)
    if len(le) > 6: return
    P = E + [(le[2 * i + 1], le[2 * i + 2]) for i in range(len(le) // 2 - 1)]; W = euler(n, P, le[0] if le else 0); assert len(W) == len(P) + 1
    # tách tại các cạnh thêm
    them = [tuple(sorted(e)) for e in P[len(E):]]; con = {}
    for e in E: con[e] = con.get(e, 0) + 1
    L = [[W[0]]]; dem_ = dict(con); th = {}
    for e in them: th[e] = th.get(e, 0) + 1
    for u, v in zip(W, W[1:]):
        e = (min(u, v), max(u, v))
        if th.get(e, 0) > 0: th[e] -= 1; L.append([v])
        else: dem_[e] -= 1; L[-1].append(v)
    L = [x for x in L if len(x) > 1]; assert len(L) == net and sorted(tuple(sorted(z)) for x in L for z in zip(x, x[1:])) == sorted(E), (L, E, net)
    vet = lambda x: '$' + '\\to '.join(T[i] for i in x) + '$'
    if len(le) == 0: G += [('Số đỉnh bậc lẻ', 'Không có đỉnh bậc lẻ nên vẽ được một nét, trở về điểm xuất phát.'), ('Chỉ ra cách vẽ', '%s.' % vet(L[0]))]; dap = 'Vẽ được một nét, chẳng hạn %s.' % vet(L[0])
    elif len(le) == 2: G += [('Số đỉnh bậc lẻ', 'Có hai đỉnh bậc lẻ là $%s$, $%s$ nên vẽ được một nét, bắt đầu ở một trong hai đỉnh này và kết thúc ở đỉnh kia.' % (T[le[0]], T[le[1]])), ('Chỉ ra cách vẽ', '%s.' % vet(L[0]))]; dap = 'Vẽ được một nét, chẳng hạn %s.' % vet(L[0])
    else: G += [('Số đỉnh bậc lẻ', 'Có $%d$ đỉnh bậc lẻ: %s. Mỗi đỉnh bậc lẻ là đầu mút của ít nhất một nét, mỗi nét có hai đầu mút, nên cần ít nhất $%d$ nét. Không vẽ được một nét.' % (len(le), ', '.join('$%s$' % T[i] for i in le), net)), ('Vẽ bằng $%d$ nét' % net, '; '.join(vet(x) for x in L) + '.')]; dap = 'Không vẽ được một nét; cần ít nhất $%d$ nét.' % net
    return {'de': 'Hình dưới đây có vẽ được bằng một nét liền (không nhấc bút, không tô lại đoạn nào) hay không? Nếu không, cần ít nhất bao nhiêu nét? Chỗ hai đoạn cắt nhau mà không ghi tên thì không phải là đỉnh.\n\n@@0', 'giai': buoc(*G), 'dap': dap, 'hinh': [H], 'may': {'hoi': 'Số nét ít nhất', 'dap': [net]}, 'khoa': str((n, tam, E))}

@dang('th', 'Trò chơi lấy sỏi', 'tinh', n=44)
def soi(r, t):
    r"""Gọi một vị trí là **thắng** nếu người sắp đi có cách thắng, là **thua** nếu người sắp đi chắc chắn thua khi đối thủ chơi đúng.

    1. Từ vị trí kết thúc, xét dần: vị trí thắng là vị trí có ít nhất một nước đi tới vị trí thua; vị trí thua là vị trí mà mọi nước đi đều tới vị trí thắng.
    2. Nhận ra quy luật tuần hoàn. Nếu mỗi lượt lấy từ $1$ đến $m$ viên thì chu kì là $m+1$.
    3. Trình bày chiến lược: người có lợi luôn đưa đối thủ về vị trí thua."""
    kieu = r.choice(['m', 'm', 'mis', 'S', 'S', 'cong', 'hai', 'xe'] if t > .25 else ['m', 'm', 'mis', 'cong', 'hai']); m = r.randint(3, 9); N = r.randint(25, 150)
    if kieu == 'S' : S = sorted(r.sample(range(1, 9), r.randint(2, 3)))
    if kieu in ('m', 'cong'):
        if kieu == 'm': n, a = N, 0; de = 'Có một đống $%d$ viên sỏi. Hai người luân phiên lấy, mỗi lượt lấy từ $1$ đến $%d$ viên. Ai lấy được viên cuối cùng thì thắng. Người đi trước hay người đi sau có chiến lược thắng? Nêu rõ chiến lược đó.' % (N, m)
        else: a = r.randint(0, 9); n = N - a; de = 'Trên bảng viết số $%d$. Hai người luân phiên, mỗi lượt cộng thêm vào số trên bảng một số nguyên từ $1$ đến $%d$ rồi thay số cũ bằng kết quả. Ai viết được số $%d$ thì thắng (không được viết số lớn hơn $%d$). Ai có chiến lược thắng? Nêu rõ chiến lược đó.' % (a, m, N, N)
        L = [False] * (n + 1)
        for i in range(1, n + 1): L[i] = any(not L[i - s] for s in range(1, m + 1) if s <= i)
        q = n % (m + 1); assert L[n] == (q != 0); v = 'viên' if kieu == 'm' else 'đơn vị'
        G = [] if kieu == 'm' else [('Quy về lấy sỏi', 'Khoảng cách từ số trên bảng đến $%d$ lúc đầu là $%d$, mỗi lượt giảm từ $1$ đến $%d$. Người làm khoảng cách bằng $0$ thắng.' % (N, n, m))]
        G.append(('Vị trí thua', 'Khi còn $%dk$ %s: dù đối thủ bớt $x$ ($1\\le x\\le %d$), ta bớt tiếp $%d-x$ (cũng từ $1$ đến $%d$), số còn lại vẫn là bội của $%d$. Cuối cùng ta đưa về $0$. Vậy bội của $%d$ là vị trí thua của người sắp đi.' % (m + 1, v, m, m + 1, m, m + 1, m + 1)))
        if q: G.append(('Chiến lược', '$%d=%d\\cdot %d+%d$. Người đi trước %s, còn lại $%d$ là bội của $%d$. Sau đó, mỗi khi đối thủ bớt $x$ thì bớt $%d-x$.' % (n, m + 1, n // (m + 1), q, 'lấy $%d$ viên' % q if kieu == 'm' else 'cộng thêm $%d$, viết số $%d$' % (q, a + q), n - q, m + 1, m + 1))); dap = 'Người đi trước thắng; lượt đầu %s.' % ('lấy $%d$ viên' % q if kieu == 'm' else 'viết số $%d$' % (a + q))
        else: G.append(('Chiến lược', '$%d=%d\\cdot %d$ là vị trí thua của người đi trước. Người đi sau thắng: mỗi khi đối thủ bớt $x$ thì bớt $%d-x$.' % (n, m + 1, n // (m + 1), m + 1))); dap = 'Người đi sau thắng.'
        return {'de': de, 'giai': buoc(*G), 'dap': dap, 'may': {'hoi': 'Lượt đầu %s (ghi 0 nếu người đi sau thắng)' % ('lấy bao nhiêu viên' if kieu == 'm' else 'cộng thêm bao nhiêu'), 'dap': [q]}}
    if kieu == 'mis':
        L = [True] + [None] * N   # hết sỏi: người vừa lấy viên cuối thua nên người sắp đi thắng
        for i in range(1, N + 1): L[i] = any(not L[i - s] for s in range(1, m + 1) if s <= i)
        q = (N - 1) % (m + 1); assert L[N] == (q != 0); de = 'Có một đống $%d$ viên sỏi. Hai người luân phiên lấy, mỗi lượt lấy từ $1$ đến $%d$ viên. Ai phải lấy viên cuối cùng thì **thua**. Ai có chiến lược thắng? Nêu rõ chiến lược đó.' % (N, m)
        G = [('Vị trí thua', 'Còn $1$ viên thì người sắp đi thua. Còn $%dk+1$ viên: đối thủ lấy $x$ viên thì ta lấy $%d-x$ viên, còn lại $%d(k-1)+1$ viên. Lặp lại đến khi đối thủ đối mặt với $1$ viên. Vậy các số dạng $%dk+1$ là vị trí thua của người sắp đi.' % ((m + 1,) * 4))]
        if q: G.append(('Chiến lược', '$%d=%d\\cdot %d+1+%d$. Người đi trước lấy $%d$ viên, còn $%d$ viên, rồi luôn lấy $%d-x$ khi đối thủ lấy $x$.' % (N, m + 1, (N - 1) // (m + 1), q, q, N - q, m + 1))); dap = 'Người đi trước thắng; lượt đầu lấy $%d$ viên.' % q
        else: G.append(('Chiến lược', '$%d=%d\\cdot %d+1$ là vị trí thua của người đi trước. Người đi sau thắng bằng cách lấy $%d-x$ khi đối thủ lấy $x$.' % (N, m + 1, (N - 1) // (m + 1), m + 1))); dap = 'Người đi sau thắng.'
        return {'de': de, 'giai': buoc(*G), 'dap': dap, 'may': {'hoi': 'Lượt đầu lấy bao nhiêu viên (ghi 0 nếu người đi sau thắng)', 'dap': [q]}}
    if kieu == 'S':
        L = [False]; M = max(S)
        if math.gcd(*S) > 1: return
        for i in range(1, 700): L.append(any(not L[i - s] for s in S if s <= i))
        p = next((p for p in range(1, 60) if all(L[i] == L[i + p] for i in range(600))), None)
        if p is None or p + M > 26: return
        de = 'Có một đống $%d$ viên sỏi. Hai người luân phiên, mỗi lượt lấy %s viên. Ai không đi được nữa thì thua. Ai có chiến lược thắng? Nếu là người đi trước, hãy tìm mọi nước đi đầu tiên đúng.' % (N, ', '.join('$%d$' % s for s in S[:-1]) + ' hoặc $%d$' % S[-1]); R = [i for i in range(p) if not L[i]]; q = N % p; dung = [s for s in S if N >= s and not L[N - s]]; assert bool(dung) == L[N]
        G = [('Lập bảng thắng thua', 'Ghi T nếu người sắp đi thắng, B nếu thua. Vị trí $n$ là T khi và chỉ khi có một trong các vị trí %s là B.\n%s' % (', '.join('$n-%d$' % s for s in S), bang([('n', list(range(p + M))), ('', ['\\text{%s}' % ('T' if L[i] else 'B') for i in range(p + M)])], 14))), ('Quy luật', 'Kết quả tại $n$ chỉ phụ thuộc $%d$ kết quả ngay trước. Đoạn $n=%d,\\ldots,%d$ trùng với đoạn $n=0,\\ldots,%d$ nên bảng lặp lại với chu kì $%d$. Vị trí thua là các số chia cho $%d$ dư %s.' % (M, p, p + M - 1, M - 1, p, p, ', '.join('$%d$' % x for x in R)))]
        if dung: G.append(('Kết luận', '$%d$ chia cho $%d$ dư $%d$, là vị trí thắng. %s.' % (N, p, q, '; '.join('Lấy $%d$ viên thì còn $%d$ viên, chia cho $%d$ dư $%d$, là vị trí thua của đối thủ' % (s, N - s, p, (N - s) % p) for s in dung)))); dap = 'Người đi trước thắng; lượt đầu lấy %s viên.' % ' hoặc '.join('$%d$' % s for s in dung)
        else: G.append(('Kết luận', '$%d$ chia cho $%d$ dư $%d$, là vị trí thua. Người đi sau thắng: mỗi lượt chọn nước đưa đối thủ về một vị trí thua.' % (N, p, q))); dap = 'Người đi sau thắng.'
        return {'de': de, 'giai': buoc(*G), 'dap': dap, 'may': {'hoi': 'Mọi số viên có thể lấy ở lượt đầu (ghi 0 nếu người đi sau thắng)', 'dap': dung or [0]}}
    a, b = r.randint(3, 40), r.randint(3, 40)
    if r.random() < .2: b = a
    if kieu == 'xe':
        a, b = r.randint(2, 12), r.randint(2, 12); de = 'Trên bàn cờ $%d\\times %d$ có một quân cờ ở ô góc trên bên phải. Hai người luân phiên di chuyển quân cờ, mỗi lượt đi sang trái hoặc xuống dưới một số ô tuỳ ý (ít nhất một ô). Ai đưa được quân cờ về ô góc dưới bên trái thì thắng. Ai có chiến lược thắng? (Bàn cờ có $%d$ hàng và $%d$ cột.)' % (a, b, a, b); a -= 1; b -= 1
    else: de = 'Có hai đống sỏi, một đống $%d$ viên và một đống $%d$ viên. Hai người luân phiên, mỗi lượt chọn một đống và lấy tuỳ ý ít nhất một viên từ đống đó. Ai lấy được viên cuối cùng thì thắng. Ai có chiến lược thắng? Nêu rõ chiến lược đó.' % (a, b)
    G = ([('Quy về hai đống sỏi', 'Quân cờ cách cột trái $%d$ ô và cách hàng dưới $%d$ ô. Mỗi lượt giảm đúng một trong hai số này. Người đưa cả hai về $0$ thắng.' % (b, a))] if kieu == 'xe' else []) + [('Vị trí thua', 'Khi hai số bằng nhau, đối thủ giảm một số đi $x$ thì ta giảm số kia đi đúng $x$. Hai số lại bằng nhau, và ta là người đưa cả hai về $0$. Vậy hai số bằng nhau là vị trí thua của người sắp đi.')]
    if a != b: G.append(('Chiến lược', ('Người đi trước %s, sau đó luôn làm cho hai số bằng nhau.' % ('đi %s $%d$ ô' % ('sang trái' if b > a else 'xuống dưới', abs(a - b)) if kieu == 'xe' else 'lấy $%d$ viên ở đống $%d$ viên' % (abs(a - b), max(a, b)))))); dap = 'Người đi trước thắng; lượt đầu %s.' % ('đi %s $%d$ ô' % ('sang trái' if b > a else 'xuống dưới', abs(a - b)) if kieu == 'xe' else 'lấy $%d$ viên ở đống nhiều hơn' % abs(a - b))
    else: G.append(('Chiến lược', 'Lúc đầu hai số bằng nhau nên người đi sau thắng bằng cách lặp lại nước đi của đối thủ ở phía kia.')); dap = 'Người đi sau thắng.'
    return {'de': de, 'giai': buoc(*G), 'dap': dap, 'may': {'hoi': 'Lượt đầu %s (ghi 0 nếu người đi sau thắng)' % ('đi mấy ô' if kieu == 'xe' else 'lấy bao nhiêu viên'), 'dap': [abs(a - b)]}}

@dang('th', 'Trò chơi Nim', 'tinh+', n=32)
def nim(r, t):
    r"""Có vài đống sỏi; mỗi lượt chọn một đống và lấy tuỳ ý ít nhất một viên; ai lấy viên cuối cùng thì thắng.

    1. Viết số sỏi mỗi đống trong hệ nhị phân, cộng theo từng cột không nhớ (cột có số chữ số $1$ lẻ ghi $1$, chẵn ghi $0$). Kết quả $s$ gọi là tổng Nim.
    2. $s=0$: người sắp đi thua. Vì lấy sỏi ở một đống làm thay đổi ít nhất một cột nên tổng khác $0$.
    3. $s\ne 0$: người sắp đi thắng. Chọn đống $a$ có chữ số $1$ ở cột cao nhất của $s$, thay $a$ bởi tổng Nim của $a$ và $s$ (số này nhỏ hơn $a$). Khi đó tổng Nim của các đống bằng $0$."""
    k = 3 if t < .6 else r.choice([3, 4]); A = [r.randint(1, 15 if t < .5 else 31) for _ in range(k)]
    if r.random() < .22:
        x = 0
        for a in A[:-1]: x ^= a
        A[-1] = x
    if min(A) < 1 or len(set(A)) < k: return
    s = 0
    for a in A: s ^= a
    w = max(A).bit_length(); G = [('Tính tổng Nim', '$$\\begin{array}{r|%s}\n%s \\\\ \\hline\ns & %s\n\\end{array}$$\n%s' % ('c' * w, ' \\\\\n'.join('%d & %s' % (a, ' & '.join(format(a, '0%db' % w))) for a in A), ' & '.join(format(s, '0%db' % w)), 'Tổng Nim $s=%d$%s.' % (s, ' (viết nhị phân là $%s$)' % format(s, 'b') if s else '')))]
    nuoc = [(a, a ^ s) for a in A if a ^ s < a]
    if k == 3 and max(A) <= 15:   # kiểm bằng quy hoạch động
        from functools import lru_cache
        @lru_cache(None)
        def W(p): return any(not W(tuple(sorted(p[:i] + (x,) + p[i + 1:]))) for i in range(3) for x in range(p[i]))
        assert W(tuple(sorted(A))) == (s != 0); assert sorted((a, x) for i, a in enumerate(A) for x in range(a) if not W(tuple(sorted(A[:i] + [x] + A[i + 1:])))) == sorted(nuoc)
    if s: G += [('Tìm nước đi đưa tổng Nim về $0$', 'Cột cao nhất của $s$ ứng với $%d$. Các đống có chữ số $1$ ở cột này:\n%s' % (1 << s.bit_length() - 1, '\n'.join('- Đống $%d$: tổng Nim của $%d$ và $%d$ là $%d$, cần lấy $%d$ viên.' % (a, a, s, b, a - b) for a, b in nuoc))), ('Chiến lược', 'Sau nước đi đó, tổng Nim bằng $0$. Đối thủ đi kiểu gì tổng Nim cũng khác $0$, và ta lại đưa về $0$. Số sỏi giảm dần nên ta lấy được viên cuối cùng.')]; dap = 'Người đi trước thắng; lượt đầu %s.' % ' hoặc '.join('lấy $%d$ viên ở đống $%d$' % (a - b, a) for a, b in nuoc)
    else: G += [('Kết luận', 'Tổng Nim bằng $0$ nên người đi trước thua. Sau mỗi nước của người đi trước, tổng Nim khác $0$, người đi sau luôn đưa được về $0$ và lấy được viên cuối cùng.')]; dap = 'Người đi sau thắng.'
    return {'de': 'Có $%d$ đống sỏi gồm %s viên. Hai người luân phiên, mỗi lượt chọn một đống và lấy tuỳ ý ít nhất một viên từ đống đó. Ai lấy được viên cuối cùng thì thắng. Ai có chiến lược thắng? Nếu là người đi trước, hãy tìm mọi nước đi đầu tiên đúng.' % (k, ke(A)), 'giai': buoc(*G), 'dap': dap, 'may': {'hoi': 'Tổng Nim', 'dap': [s]}}
