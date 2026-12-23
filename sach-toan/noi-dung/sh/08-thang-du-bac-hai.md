# Thặng dư bậc hai

Trong chương này $p$, $q$ là các số nguyên tố lẻ.

## Lý thuyết

::: dn
Cho $p\nmid a$. Số $a$ gọi là *thặng dư bậc hai* theo mod $p$ nếu phương trình $x^2\equiv a\pmod p$ có nghiệm. Kí hiệu Legendre: $\left(\dfrac ap\right)=1$ nếu $a$ là thặng dư bậc hai, $\left(\dfrac ap\right)=-1$ nếu $p\nmid a$ và $a$ không là thặng dư bậc hai, $\left(\dfrac ap\right)=0$ nếu $p\mid a$.
:::

::: dl [Số lượng]
Trong các số $1,2,\dots,p-1$ có đúng $\dfrac{p-1}2$ thặng dư bậc hai. Chúng là số dư của $1^2,2^2,\dots,\left(\dfrac{p-1}2\right)^2$.
:::

::: cm
$x^2\equiv y^2\pmod p$ khi và chỉ khi $x\equiv\pm y$. Vậy $1^2,\dots,\left(\frac{p-1}2\right)^2$ đôi một không đồng dư, còn $(p-x)^2\equiv x^2$.
:::

::: dl [Tiêu chuẩn Euler]
$\left(\dfrac ap\right)\equiv a^{\frac{p-1}2}\pmod p$. Từ đó
$$\left(\frac{ab}p\right)=\left(\frac ap\right)\left(\frac bp\right),\qquad\left(\frac{-1}p\right)=(-1)^{\frac{p-1}2}.$$
:::

::: cm
Xét $p\nmid a$. Theo Fermat $\big(a^{\frac{p-1}2}\big)^2\equiv1$ nên $a^{\frac{p-1}2}\equiv\pm1$. Nếu $a\equiv x^2$ thì $a^{\frac{p-1}2}\equiv x^{p-1}\equiv1$. Đa thức $x^{\frac{p-1}2}-1$ có không quá $\dfrac{p-1}2$ nghiệm theo mod $p$ (Lagrange, chương 5), nên các nghiệm đúng bằng các thặng dư bậc hai; các số còn lại cho $-1$.
:::

::: bd [Gauss]
Cho $p\nmid a$, $P=\dfrac{p-1}2$. Gọi $m$ là số các số trong $a,2a,\dots,Pa$ có số dư khi chia cho $p$ lớn hơn $\dfrac p2$. Khi đó $\left(\dfrac ap\right)=(-1)^m$.
:::

::: cm
Viết $ka\equiv\varepsilon_kr_k$ với $1\le r_k\le P$, $\varepsilon_k=\pm1$; $\varepsilon_k=-1$ đúng khi số dư của $ka$ lớn hơn $\frac p2$. Nếu $r_i=r_j$ thì $i\equiv\pm j$, mà $2\le i+j\le p-1$ nên $i=j$. Vậy $r_1,\dots,r_P$ là một hoán vị của $1,\dots,P$. Nhân tất cả lại: $a^PP!\equiv(-1)^mP!$, tức $a^P\equiv(-1)^m$. Dùng tiêu chuẩn Euler.
:::

::: dl
$\left(\dfrac2p\right)=1$ khi và chỉ khi $p\equiv\pm1\pmod8$.
:::

::: cm
Các số $2,4,\dots,2P=p-1$ đều nhỏ hơn $p$. $2k>\frac p2$ khi $k>\frac p4$ nên $m=P-\left\lfloor\frac p4\right\rfloor$. Với $p=8t+1,8t+3,8t+5,8t+7$ thì $m$ lần lượt là $2t,2t+1,2t+1,2t+2$.
:::

::: dl [Luật tương hỗ Gauss]
Cho $p\ne q$. Khi đó $\left(\dfrac pq\right)\left(\dfrac qp\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}$. Nói cách khác, $\left(\dfrac pq\right)=\left(\dfrac qp\right)$ trừ khi $p\equiv q\equiv3\pmod4$, khi đó hai kí hiệu trái dấu.
:::

::: cm
Đặt $P=\frac{p-1}2$, $Q=\frac{q-1}2$.

*Bước 1. $\left(\frac qp\right)=(-1)^S$ với $S=\sum_{k=1}^P\left\lfloor\frac{kq}p\right\rfloor$.* Trong bổ đề Gauss với $a=q$, số dư của $kq$ bằng $r_k$ hoặc $p-r_k$, trường hợp sau xảy ra $m$ lần. Vì $p$ lẻ nên $p-r_k\equiv r_k+1\pmod2$. Cộng các đẳng thức $kq=p\left\lfloor\frac{kq}p\right\rfloor+(\text{số dư})$ theo mod $2$: $q\sum k\equiv S+\sum r_k+m$. Mà $\sum r_k=\sum k$ và $q$ lẻ nên $S\equiv m$.

*Bước 2. Đếm điểm nguyên.* Xét các điểm $(k,l)$ nguyên với $1\le k\le P$, $1\le l\le Q$. Không điểm nào thuộc đường thẳng $pl=qk$ vì $p\nmid qk$. Số điểm có $pl<qk$ là $\sum_{k=1}^P\left\lfloor\frac{kq}p\right\rfloor$, số điểm có $pl>qk$ là $\sum_{l=1}^Q\left\lfloor\frac{lp}q\right\rfloor$. Tổng hai số này bằng $PQ$. Kết hợp bước 1 cho cả hai kí hiệu.
:::

::: hq
1. Với $p>3$: $\left(\dfrac{-3}p\right)=1$ khi và chỉ khi $p\equiv1\pmod3$; $\left(\dfrac3p\right)=1$ khi và chỉ khi $p\equiv\pm1\pmod{12}$.
2. Với $p\ne5$: $\left(\dfrac5p\right)=1$ khi và chỉ khi $p\equiv\pm1\pmod5$.
:::

::: cm
1\. $\left(\frac{-3}p\right)=(-1)^{\frac{p-1}2}\left(\frac3p\right)=(-1)^{\frac{p-1}2}(-1)^{\frac{p-1}2}\left(\frac p3\right)=\left(\frac p3\right)$. Nhân thêm $\left(\frac{-1}p\right)$ được kết quả cho $3$.

2\. $5\equiv1\pmod4$ nên $\left(\frac5p\right)=\left(\frac p5\right)$; các thặng dư bậc hai theo mod $5$ là $1,4$.
:::

::: dl [Fermat, tổng hai bình phương]
Mọi số nguyên tố $p\equiv1\pmod4$ viết được dưới dạng $x^2+y^2$ với $x,y$ nguyên.
:::

::: cm
Có $s$ để $s^2\equiv-1\pmod p$. Đặt $k=\lfloor\sqrt p\rfloor$. Có $(k+1)^2>p$ cặp $(u,v)$ với $0\le u,v\le k$, nên có hai cặp khác nhau mà $u-sv\equiv u'-sv'\pmod p$. Đặt $x=u-u'$, $y=v-v'$ thì $x\equiv sy$, $x^2+y^2\equiv(s^2+1)y^2\equiv0\pmod p$. Vì $|x|,|y|\le k<\sqrt p$ và không cùng bằng $0$ nên $0<x^2+y^2<2p$, do đó $x^2+y^2=p$.
:::

::: cy
Hai cách dùng hay gặp nhất:

- Từ một đẳng thức suy ra $a$ là bình phương theo mod $p$ với mọi ước nguyên tố $p$ của một số $N$. Khi đó mọi ước nguyên tố của $N$ chỉ thuộc vài lớp dư, nên $N$ cũng vậy. So với số dư thật của $N$ để có mâu thuẫn.
- Muốn chọn số nguyên tố $p$ mà $a$ không là thặng dư bậc hai theo mod $p$: dùng luật tương hỗ đổi điều kiện về lớp dư của $p$ theo mod $4a$, rồi dùng định lý Dirichlet về số nguyên tố trong cấp số cộng.
:::

## Ví dụ

::: vd
Chứng minh rằng phương trình $x^2-2027y=5$ không có nghiệm nguyên.
:::
::: lg
**1. Đổi sang kí hiệu Legendre.** $2027$ là số nguyên tố. Phương trình có nghiệm khi và chỉ khi $\left(\dfrac5{2027}\right)=1$.

**2. Luật tương hỗ.** $5\equiv1\pmod4$ nên $\left(\dfrac5{2027}\right)=\left(\dfrac{2027}5\right)=\left(\dfrac25\right)=-1$. Phương trình vô nghiệm.
:::

::: vd
Chứng minh rằng có vô số số nguyên tố dạng $8k+7$.
:::
::: lg
**1. Lập số $N$.** Giả sử chỉ có hữu hạn số nguyên tố như vậy: $p_1,\dots,p_m$. Đặt $x=4p_1p_2\cdots p_m$ và $N=x^2-2$. Khi đó $\dfrac N2=\dfrac{x^2}2-1\equiv-1\pmod8$.

**2. Ước nguyên tố của $\dfrac N2$.** Mỗi ước nguyên tố $p$ của $\dfrac N2$ là số lẻ và $x^2\equiv2\pmod p$ nên $p\equiv\pm1\pmod8$. Vì $\dfrac N2\equiv-1\pmod8$ nên có ít nhất một ước $p\equiv-1\pmod8$.

**3. Kết luận.** $p$ là một trong các $p_i$, suy ra $p\mid x$, $p\mid 2$, vô lí.
:::

::: vd
Chứng minh rằng với mọi $n>1$, số $3^n-1$ không chia hết cho $2^n-1$.
:::
::: lg
Giả sử $2^n-1\mid3^n-1$.

**1. $n$ chẵn.** Khi đó $3\mid2^n-1$ nhưng $3\nmid3^n-1$, vô lí.

**2. $n$ lẻ, $n\ge3$.** Với mỗi ước nguyên tố $p$ của $2^n-1$ có $3^n\equiv1$, nhân với $3$: $\left(3^{\frac{n+1}2}\right)^2\equiv3\pmod p$. Vậy $\left(\dfrac3p\right)=1$ ($p\ne3$ vì $n$ lẻ), $p\equiv\pm1\pmod{12}$. Tích các số như thế cũng đồng dư $\pm1$, nên $2^n-1\equiv\pm1\pmod{12}$.

**3. Mâu thuẫn.** Với $n\ge3$ lẻ, $2^n\equiv0\pmod4$ và $2^n\equiv2\pmod3$ nên $2^n\equiv8\pmod{12}$, $2^n-1\equiv7\pmod{12}$, vô lí.
:::

@bai 1 | dt | | liệt kê
Liệt kê các thặng dư bậc hai theo mod $13$. Giải các phương trình $x^2\equiv10\pmod{13}$ và $x^2+4x\equiv8\pmod{13}$.
@goi Tính $1^2,2^2,\dots,6^2$.
@giai
**1. Liệt kê.** $1,4,9,16\equiv3,25\equiv12,36\equiv10$. Các thặng dư bậc hai là $1,3,4,9,10,12$.

**2. Phương trình thứ nhất.** $x\equiv\pm6$, tức $x\equiv6$ hoặc $7\pmod{13}$.

**3. Phương trình thứ hai.** $(x+2)^2\equiv12\equiv5^2$, nên $x+2\equiv\pm5$, $x\equiv3$ hoặc $x\equiv6\pmod{13}$.

**Thử lại.** $9+12=21\equiv8$, $36+24=60\equiv8$.
@dap $x\equiv6,7$; $x\equiv3,6\pmod{13}$.
@het

@bai 2 | dt | | luật tương hỗ
Mỗi phương trình sau có nghiệm hay không?

a) $x^2\equiv31\pmod{73}$;

b) $x^2\equiv21\pmod{101}$.
@goi $73$ và $101$ là số nguyên tố dạng $4k+1$.
@giai
**1. Câu a.** $73\equiv1\pmod4$ nên $\left(\dfrac{31}{73}\right)=\left(\dfrac{73}{31}\right)=\left(\dfrac{11}{31}\right)$. Hai số $11$, $31$ cùng dạng $4k+3$ nên $\left(\dfrac{11}{31}\right)=-\left(\dfrac{31}{11}\right)=-\left(\dfrac9{11}\right)=-1$. Vô nghiệm.

**2. Câu b.** $\left(\dfrac{21}{101}\right)=\left(\dfrac{101}3\right)\left(\dfrac{101}7\right)=\left(\dfrac23\right)\left(\dfrac37\right)=(-1)\cdot(-1)=1$, vì $\left(\dfrac37\right)=-\left(\dfrac73\right)=-1$. Có nghiệm.
@dap a) Không; b) Có.
@het

@bai 3 | dt+ | | tam thức bậc hai
Tìm tất cả các số nguyên tố $p$ sao cho có số nguyên $n$ để $p\mid n^2+n+1$.
@goi Nhân với $4$.
@giai
**1. Trường hợp riêng.** $n^2+n+1$ luôn lẻ nên $p\ne2$. $p=3$: $n=1$ thoả mãn.

**2. $p>3$.** $p\mid n^2+n+1$ khi và chỉ khi $(2n+1)^2\equiv-3\pmod p$. Vì $2n+1$ nhận mọi số dư nên điều kiện là $\left(\dfrac{-3}p\right)=1$, tức $p\equiv1\pmod3$.
@dap $p=3$ và các số nguyên tố $p\equiv1\pmod3$.
@het

@bai 4 | dt+ | | thặng dư bậc bốn
Cho $p\equiv3\pmod4$. Chứng minh rằng

a) với mọi $a$ không chia hết cho $p$, đúng một trong hai số $a$, $-a$ là thặng dư bậc hai theo mod $p$;

b) nếu $a$ là thặng dư bậc hai theo mod $p$ thì phương trình $x^4\equiv a\pmod p$ có nghiệm.
@goi b) $a\equiv b^2\equiv(-b)^2$. Dùng câu a cho $b$.
@giai
**1. Câu a.** $\left(\dfrac{-a}p\right)=\left(\dfrac{-1}p\right)\left(\dfrac ap\right)=-\left(\dfrac ap\right)$.

**2. Câu b.** $a\equiv b^2$. Theo câu a, một trong hai số $b,-b$ là thặng dư bậc hai, gọi là $c\equiv x^2$. Khi đó $x^4\equiv c^2=b^2\equiv a$.
@het

@bai 5 | tinh | | đếm nghiệm
Cho $p\nmid a$.

a) Tính số cặp $(x,y)$, $0\le x,y\le p-1$, thoả mãn $x^2-y^2\equiv a\pmod p$.

b) Chứng minh rằng $\displaystyle\sum_{y=0}^{p-1}\left(\frac{y^2+a}p\right)=-1$.
@goi a) $x^2-y^2=(x-y)(x+y)$.
@goi b) Với $y$ cho trước, số $x$ thoả mãn $x^2\equiv y^2+a$ là $1+\left(\dfrac{y^2+a}p\right)$.
@giai
**1. Câu a.** Đặt $u=x-y$, $v=x+y$. Vì $p$ lẻ, mỗi cặp $(u,v)$ theo mod $p$ ứng với đúng một cặp $(x,y)$. Phương trình $uv\equiv a$ có $p-1$ nghiệm: $u$ là số bất kì khác $0$, $v\equiv au^{-1}$.

**2. Câu b.** Phương trình $x^2\equiv t$ có $1+\left(\dfrac tp\right)$ nghiệm (đúng cả khi $t\equiv0$). Cộng theo $y$: $p-1=\displaystyle\sum_{y=0}^{p-1}\left(1+\left(\frac{y^2+a}p\right)\right)=p+\sum_{y=0}^{p-1}\left(\frac{y^2+a}p\right)$.
@dap a) $p-1$.
@het

@bai 6 | tinh | | tính nhân của kí hiệu Legendre
Chứng minh rằng với mọi số nguyên tố $p$ có số nguyên $x$ sao cho $p\mid(x^2-2)(x^2-3)(x^2-6)$.
@goi Trong ba số $2,3,6$ có ít nhất một thặng dư bậc hai.
@giai
**1. $p=2$, $p=3$.** Lấy $x=0$.

**2. $p>3$.** Nếu $\left(\dfrac2p\right)=\left(\dfrac3p\right)=-1$ thì $\left(\dfrac6p\right)=1$. Vậy trong ba số $2,3,6$ có ít nhất một thặng dư bậc hai, phương trình tương ứng có nghiệm.
@het

@bai 7 | tinh+ | Lucas | số Fermat
Cho $n\ge2$. Chứng minh rằng mọi ước nguyên tố của $F_n=2^{2^n}+1$ có dạng $k\cdot2^{n+2}+1$.
@goi Ở chương 5 đã có $p\equiv1\pmod{2^{n+1}}$. Khi đó $\left(\dfrac2p\right)$ bằng bao nhiêu?
@giai
**1. $2$ là thặng dư bậc hai.** Theo ví dụ ở chương 5, $p\equiv1\pmod{2^{n+1}}$, mà $n\ge2$ nên $p\equiv1\pmod8$. Vậy có $s$ để $s^2\equiv2\pmod p$.

**2. Tính cấp của $s$.** $s^{2^{n+1}}=2^{2^n}\equiv-1$, nên $s^{2^{n+2}}\equiv1$. Cấp của $s$ là ước của $2^{n+2}$ nhưng không là ước của $2^{n+1}$, do đó bằng $2^{n+2}$. Vậy $2^{n+2}\mid p-1$.
@het

@bai 8 | tinh+ | Lebesgue | ước dạng $4k+3$
Chứng minh rằng phương trình $y^2=x^3+7$ không có nghiệm nguyên.
@goi Cộng $1$ vào hai vế.
@goi $x$ lẻ. Xét $x^2-2x+4$ theo mod $4$.
@giai
**1. $x$ lẻ.** Nếu $x$ chẵn thì $y^2\equiv7\pmod8$, vô lí.

**2. Phân tích.** $y^2+1=x^3+8=(x+2)(x^2-2x+4)$ và $x^2-2x+4=(x-1)^2+3\equiv3\pmod4$.

**3. Mâu thuẫn.** Số nguyên dương $(x-1)^2+3\equiv3\pmod4$ có ước nguyên tố $p\equiv3\pmod4$. Khi đó $p\mid y^2+1$, trái với bổ đề về ước nguyên tố của tổng hai bình phương (chương 4).
@het

@bai 9 | tinh+ | | đưa về tổng hai bình phương
Chứng minh rằng với mọi $m,n$ nguyên dương, số $4mn-m-n$ không là số chính phương.
@goi Nhân với $4$ rồi cộng $1$.
@giai
**1. Phân tích.** Giả sử $4mn-m-n=k^2$. Nhân với $4$ và cộng $1$: $(4m-1)(4n-1)=4k^2+1$.

**2. Mâu thuẫn.** $4m-1\ge3$ và $4m-1\equiv3\pmod4$ nên có ước nguyên tố $p\equiv3\pmod4$. $p\mid(2k)^2+1^2$ nên $p\mid1$, vô lí.
@het

@bai 10 | de | IMO 1996, Bài 4 | thặng dư bậc hai theo mod $13$, $37$
Các số nguyên dương $a,b$ sao cho $15a+16b$ và $16a-15b$ đều là bình phương của các số nguyên dương. Tìm giá trị nhỏ nhất có thể của số nhỏ hơn trong hai bình phương này.
@goi Biểu diễn $481a$, $481b$ theo hai bình phương. $481=13\cdot37$.
@giai
**1. Lập hệ.** Đặt $15a+16b=r^2$, $16a-15b=s^2$. Khi đó
$$481a=15r^2+16s^2,\qquad481b=16r^2-15s^2.\tag{1}$$

**2. Mod $13$.** Từ (1): $15r^2+16s^2\equiv2r^2+3s^2\equiv0\pmod{13}$, nhân với $7$: $r^2\equiv-21s^2\equiv5s^2$. Nếu $13\nmid s$ thì $5$ là thặng dư bậc hai theo mod $13$, vô lí vì $\left(\dfrac5{13}\right)=\left(\dfrac{13}5\right)=\left(\dfrac35\right)=-1$. Vậy $13\mid s$, $13\mid r$.

**3. Mod $37$.** Từ (1): $16r^2\equiv15s^2\pmod{37}$. Nếu $37\nmid s$ thì $\left(\dfrac{15}{37}\right)=1$. Nhưng $\left(\dfrac{15}{37}\right)=\left(\dfrac{37}3\right)\left(\dfrac{37}5\right)=\left(\dfrac13\right)\left(\dfrac25\right)=-1$, vô lí. Vậy $37\mid s$, $37\mid r$.

**4. Kết luận.** $481\mid r$, $481\mid s$ nên hai bình phương đều ít nhất $481^2$. Với $a=481\cdot31$, $b=481$: $15a+16b=481(465+16)=481^2$, $16a-15b=481(496-15)=481^2$.
@dap $481^2$.
@het

@bai 11 | de | | tích theo mod $p$
Cho $p\equiv3\pmod4$. Tìm số dư của $\displaystyle\prod_{x=1}^{p-1}(x^2+1)$ khi chia cho $p$.
@goi Khi $x$ chạy từ $1$ đến $p-1$, $x^2$ nhận mỗi thặng dư bậc hai mấy lần?
@goi Các thặng dư bậc hai là tất cả các nghiệm của $t^{\frac{p-1}2}-1$.
@giai
Đặt $P=\dfrac{p-1}2$, $P$ lẻ. Gọi $r_1,\dots,r_P$ là các thặng dư bậc hai.

**1. Đa thức có nghiệm $r_i$.** Theo tiêu chuẩn Euler và Lagrange, $(t-r_1)\cdots(t-r_P)\equiv t^P-1\pmod p$ với mọi $t$ (hiệu hai vế có bậc nhỏ hơn $P$ và có $P$ nghiệm nên mọi hệ số chia hết cho $p$).

**2. Thay $t=-1$.** $(-1)^P\displaystyle\prod(1+r_i)\equiv(-1)^P-1=-2$, nên $\displaystyle\prod(1+r_i)\equiv2$.

**3. Kết luận.** Khi $x$ chạy từ $1$ đến $p-1$, mỗi $r_i$ xuất hiện đúng hai lần. Tích cần tìm đồng dư $2^2=4$.

**Thử lại.** $p=7$: $2\cdot5\cdot10\cdot17\cdot26\cdot37\equiv2\cdot5\cdot3\cdot3\cdot5\cdot2=900\equiv4\pmod7$.
@dap $4$ (với $p=3$ số dư là $1$).
@het

@bai 12 | tb | | ước nguyên tố dạng $8k+3$
Chứng minh rằng với mọi $n\ge1$, số $2^{3^n}+1$ có ít nhất $n$ ước nguyên tố khác nhau dạng $8k+3$.
@goi Phân tích liên tiếp theo $x^3+1=(x+1)(x^2-x+1)$.
@goi Mỗi ước nguyên tố của các thừa số có $-2$ là thặng dư bậc hai.
@giai
**1. Phân tích.** Đặt $x_i=2^{3^i}$, $A_i=x_i^2-x_i+1$. Vì $x_{i+1}+1=(x_i+1)A_i$ nên $2^{3^n}+1=3A_0A_1\cdots A_{n-1}$ với $A_0=3$.

**2. Ước nguyên tố của $A_i$.** Cho $p\mid A_i$. Khi đó $2^{3^{i+1}}\equiv-1\pmod p$, nhân với $2$: $\left(2^{\frac{3^{i+1}+1}2}\right)^2\equiv-2$. Vậy $\left(\dfrac{-2}p\right)=1$. Từ các công thức cho $-1$ và $2$, điều này xảy ra khi và chỉ khi $p\equiv1$ hoặc $3\pmod8$.

**3. Mỗi $A_i$ $(i\ge1)$ cho một ước dạng $8k+3$.** $x_i\equiv-1\pmod3$; viết $x_i=3t-1$ thì $A_i=9t^2-9t+3$, nên $3\mid A_i$, $9\nmid A_i$. Với $i\ge1$, $8\mid x_i$ nên $A_i\equiv1\pmod8$, suy ra $B_i=\dfrac{A_i}3\equiv3\pmod8$. Mọi ước nguyên tố của $B_i$ đồng dư $1$ hoặc $3$, nên phải có ước nguyên tố $p_i\equiv3\pmod8$, $p_i\ne3$.

**4. Các ước khác nhau.** Nếu $p\mid A_i$ và $p\mid A_j$ với $i<j$ thì $x_{i+1}\equiv-1$, do đó $x_j\equiv-1$, $A_j\equiv3\pmod p$, nên $p=3$. Vậy $p_1,\dots,p_{n-1}$ và $3$ là $n$ ước nguyên tố khác nhau dạng $8k+3$.
@het

@bai 13 | tb+ | | số chính phương theo mọi mod $p$
Cho số nguyên dương $a$ sao cho với mọi số nguyên tố $p$, phương trình $x^2\equiv a\pmod p$ có nghiệm. Chứng minh rằng $a$ là số chính phương.

(Được dùng định lý Dirichlet: nếu $(m,r)=1$ thì có vô số số nguyên tố $p\equiv r\pmod m$.)
@goi Giả sử trái lại, viết $a=m^2q_1q_2\cdots q_k$ với $q_i$ là các số nguyên tố khác nhau.
@goi Chọn $p$ theo định lý Trung Hoa sao cho đúng một trong các $q_i$ không là thặng dư bậc hai theo mod $p$.
@giai
Giả sử $a$ không chính phương, $a=m^2q_1\cdots q_k$, $k\ge1$, các $q_i$ nguyên tố khác nhau. Chỉ xét $p\nmid 2a$, khi đó $\left(\dfrac ap\right)=\displaystyle\prod_i\left(\frac{q_i}p\right)$.

**1. $a=2m^2$.** Chọn $p\equiv3\pmod8$, $p\nmid a$: $\left(\dfrac ap\right)=\left(\dfrac2p\right)=-1$, vô lí.

**2. Có $q_1$ lẻ.** Lấy $r$ không là thặng dư bậc hai theo mod $q_1$. Theo định lý Trung Hoa và định lý Dirichlet có số nguyên tố $p\nmid2a$ thoả mãn
$$p\equiv1\pmod8,\quad p\equiv r\pmod{q_1},\quad p\equiv1\pmod{q_i}\text{ với các }q_i\text{ lẻ còn lại}.$$
Vì $p\equiv1\pmod4$ nên $\left(\dfrac{q_i}p\right)=\left(\dfrac p{q_i}\right)$ với $q_i$ lẻ. Do đó $\left(\dfrac{q_1}p\right)=\left(\dfrac r{q_1}\right)=-1$, các kí hiệu còn lại bằng $1$, kể cả $\left(\dfrac2p\right)$. Vậy $\left(\dfrac ap\right)=-1$, vô lí.
@het

@bai 14 | kho | IMO 2008, Bài 3 | nghiệm nhỏ của $n^2\equiv-1$
Chứng minh rằng có vô số số nguyên dương $n$ sao cho $n^2+1$ có ước nguyên tố lớn hơn $2n+\sqrt{2n}$.
@goi Bắt đầu từ $p\equiv1\pmod4$. Chọn $n$ thế nào để $n$ nhỏ so với $p$?
@goi Đặt $p=2n+k$. Theo mod $p$, $k^2+4$ bằng bao nhiêu?
@giai
**1. Chọn $n$.** Lấy số nguyên tố $p\equiv1\pmod4$, $p>20$. Phương trình $x^2\equiv-1\pmod p$ có hai nghiệm đối nhau, gọi $n$ là nghiệm thoả mãn $1\le n\le\dfrac{p-1}2$. Đặt $k=p-2n\ge1$.

**2. Chặn $k$.** Theo mod $p$, $k\equiv-2n$ nên $k^2+4\equiv4(n^2+1)\equiv0$. Vậy $k^2+4\ge p$, $k\ge\sqrt{p-4}>4$.

**3. Kết luận.** $k^2\ge p-4=2n+k-4>2n$ nên $k>\sqrt{2n}$, tức $p=2n+k>2n+\sqrt{2n}$, và $p\mid n^2+1$.

**4. Có vô số $n$.** $n^2+1\ge p$ và $p$ lớn tuỳ ý nên có vô số $n$ như vậy.
@het
