# Hàm số học và phần nguyên

## Lý thuyết

### Hàm nhân tính

::: dn
Hàm $f:\mathbb N^*\to\mathbb R$ không đồng nhất bằng $0$ gọi là nhân tính nếu $f(mn)=f(m)f(n)$ với mọi $m,n$ nguyên tố cùng nhau.
:::

Hàm nhân tính hoàn toàn xác định bởi giá trị tại các $p^k$. Nếu $f$ nhân tính thì $g(n)=\displaystyle\sum_{d\mid n}f(d)$ cũng nhân tính, vì mỗi ước của $mn$ khi $(m,n)=1$ viết duy nhất thành tích một ước của $m$ và một ước của $n$.

::: dl [Số ước và tổng các ước]
Cho $n=p_1^{a_1}\cdots p_k^{a_k}$. Số ước dương $\tau(n)$ và tổng các ước dương $\sigma(n)$ là
$$\tau(n)=\prod_{i=1}^k(a_i+1),\qquad\sigma(n)=\prod_{i=1}^k\left(1+p_i+\dots+p_i^{a_i}\right).$$
:::

::: dl [Đảo ngược Möbius]
Đặt $\mu(1)=1$, $\mu(n)=(-1)^k$ nếu $n$ là tích của $k$ số nguyên tố khác nhau, $\mu(n)=0$ nếu $n$ chia hết cho bình phương của một số nguyên tố. Khi đó $\displaystyle\sum_{d\mid n}\mu(d)$ bằng $1$ nếu $n=1$, bằng $0$ nếu $n>1$. Nếu $g(n)=\displaystyle\sum_{d\mid n}f(d)$ với mọi $n$ thì $f(n)=\displaystyle\sum_{d\mid n}\mu(d)\,g\left(\frac nd\right)$.
:::

::: cm
$n>1$ có $k$ ước nguyên tố: chỉ các ước là tích các số nguyên tố khác nhau có $\mu\ne0$, tổng bằng $\sum_i(-1)^i\binom ki=0$. Khi đó $\sum_{d\mid n}\mu(d)g\left(\frac nd\right)=\sum_{d\mid n}\mu(d)\sum_{e\mid\frac nd}f(e)=\sum_{e\mid n}f(e)\sum_{d\mid\frac ne}\mu(d)=f(n)$.
:::

### Phần nguyên

::: dl [Tính chất]
1. $\lfloor x+m\rfloor=\lfloor x\rfloor+m$ với $m$ nguyên; $\lfloor x\rfloor+\lfloor y\rfloor\le\lfloor x+y\rfloor\le\lfloor x\rfloor+\lfloor y\rfloor+1$.
2. $\left\lfloor\dfrac{\lfloor x\rfloor}m\right\rfloor=\left\lfloor\dfrac xm\right\rfloor$ với $m$ nguyên dương.
3. Trong $1,2,\dots,n$ có $\left\lfloor\dfrac nd\right\rfloor$ bội của $d$.
4. (Hermite) $\displaystyle\sum_{k=0}^{m-1}\left\lfloor x+\frac km\right\rfloor=\lfloor mx\rfloor$ với $m$ nguyên dương.
:::

::: cm
Ý 4: đặt $f(x)$ là hiệu hai vế. Khi thay $x$ bởi $x+\frac1m$, vế trái chuyển hạng tử $\lfloor x\rfloor$ thành $\lfloor x+1\rfloor$, tăng $1$; vế phải tăng $1$. Vậy $f$ tuần hoàn với chu kì $\frac1m$. Với $0\le x<\frac1m$ mọi hạng tử hai vế bằng $0$. Do đó $f=0$.
:::

::: bd [Đổi thứ tự cộng]
$$\sum_{k=1}^n\tau(k)=\sum_{d=1}^n\left\lfloor\frac nd\right\rfloor,\qquad\sum_{k=1}^n\sigma(k)=\sum_{d=1}^nd\left\lfloor\frac nd\right\rfloor.$$
:::

::: cm
Đếm số cặp $(d,k)$ với $d\mid k$, $1\le k\le n$: theo $k$ có $\tau(k)$ cặp, theo $d$ có $\left\lfloor\frac nd\right\rfloor$ cặp. Đẳng thức thứ hai: tính tổng các $d$ trong các cặp đó.
:::

## Ví dụ

::: vd
Tìm tất cả các số nguyên dương $n$ sao cho $n=\tau(n)^2$.
:::
::: lg
**1. $n$ lẻ.** $n$ là số chính phương nên mọi số mũ chẵn, $\tau(n)$ lẻ, do đó $n$ lẻ.

**2. Viết theo số mũ.** $n=\displaystyle\prod p_i^{2a_i}$, $\tau(n)=\displaystyle\prod(2a_i+1)$. Điều kiện là $\displaystyle\prod\frac{p_i^{a_i}}{2a_i+1}=1$.

**3. So sánh.** $p_i\ge3$ nên $p_i^{a_i}\ge3^{a_i}\ge1+2a_i$ (Bernoulli). Mọi thừa số ít nhất bằng $1$ nên đều bằng $1$, chỉ xảy ra khi $p_i=3$, $a_i=1$. Vậy $n=1$ hoặc $n=9$.

**Thử lại.** $\tau(1)^2=1$, $\tau(9)^2=9$.

**Đáp số:** $n\in\{1,9\}$.
:::

::: vd
Cho $a,b$ nguyên dương, $(a,b)=1$. Chứng minh rằng $\displaystyle\sum_{k=1}^{b-1}\left\lfloor\frac{ka}b\right\rfloor=\frac{(a-1)(b-1)}2$.
:::
::: lg
**1. Ghép cặp.** Với $1\le k\le b-1$, $\dfrac{ka}b$ không nguyên. Có $\dfrac{(b-k)a}b=a-\dfrac{ka}b$ nên $\left\lfloor\dfrac{ka}b\right\rfloor+\left\lfloor\dfrac{(b-k)a}b\right\rfloor=a-1$.

**2. Cộng lại.** Cộng theo $k=1,\dots,b-1$: hai lần tổng cần tính bằng $(a-1)(b-1)$.
:::

::: vd [IMO 1991, Bài 2]
Cho số nguyên $n>6$, gọi $a_1<a_2<\dots<a_k$ là tất cả các số nguyên dương nhỏ hơn $n$ và nguyên tố cùng nhau với $n$. Biết $a_2-a_1=a_3-a_2=\dots=a_k-a_{k-1}>0$. Chứng minh rằng $n$ là số nguyên tố hoặc là luỹ thừa của $2$.
:::
::: lg
**1. Công sai.** $a_1=1$, $a_k=n-1$, $a_2$ là số nguyên tố $p$ nhỏ nhất không là ước của $n$. Công sai $d=p-1$. Vì $n>6$ nên $k=\varphi(n)\ge3$.

**2. $p=2$.** $d=1$, mọi số từ $1$ đến $n-1$ nguyên tố cùng nhau với $n$ nên $n$ nguyên tố.

**3. $p=3$.** $n$ chẵn, $d=2$, mọi số lẻ nhỏ hơn $n$ đều nguyên tố cùng nhau với $n$. Nếu $n$ có ước nguyên tố lẻ $q$ thì $q\le\dfrac n2<n$, vô lí. Vậy $n$ là luỹ thừa của $2$.

**4. $p\ge5$.** Khi đó $6\mid n$. Từ $n-1=1+(k-1)(p-1)$ có $p-1\mid n-2$. Mọi ước nguyên tố $q$ của $p-1$ nhỏ hơn $p$ nên là ước của $n$, do đó $q\mid2$. Vậy $p=2^m+1$. Vì $p>3$ và $3\nmid2^m=p-1$ nên $p\equiv2\pmod3$, $a_3=1+2(p-1)=2p-1\equiv0\pmod3$, trái với $(a_3,n)=1$.
:::

@bai 1 | dt | | số ước
Tìm số nguyên dương nhỏ nhất có đúng $12$ ước dương.
@goi $12=12\cdot1=6\cdot2=4\cdot3=3\cdot2\cdot2$.
@giai
**1. Các dạng phân tích.** $\tau(n)=12$ khi $n$ có dạng $p^{11}$, $p^5q$, $p^3q^2$ hoặc $p^2qr$.

**2. Giá trị nhỏ nhất của mỗi dạng.** $2^{11}=2048$; $2^5\cdot3=96$; $2^3\cdot3^2=72$; $2^2\cdot3\cdot5=60$.
@dap $60$.
@het

@bai 2 | dt | | tích các ước
Chứng minh rằng tích tất cả các ước dương của $n$ bằng $n^{\frac{\tau(n)}2}$. Tìm tất cả các số nguyên dương $n$ có tích các ước dương bằng $n^3$.
@goi Ghép ước $d$ với $\dfrac nd$.
@giai
**1. Tính tích.** Gọi tích là $T$. Khi $d$ chạy qua các ước của $n$ thì $\dfrac nd$ cũng vậy, nên $T^2=\displaystyle\prod_{d\mid n}d\cdot\frac nd=n^{\tau(n)}$.

**2. Tìm $n$.** $n=1$ thoả mãn. Với $n>1$ cần $\tau(n)=6$, tức $n=p^5$ hoặc $n=p^2q$ với $p\ne q$ nguyên tố.
@dap $n=1$, $n=p^5$, $n=p^2q$ ($p\ne q$ nguyên tố).
@het

@bai 3 | dt+ | | phương trình phần nguyên
Giải phương trình $\lfloor x\rfloor+\lfloor2x\rfloor+\lfloor4x\rfloor=2027$.
@goi Viết $x=n+t$ với $n$ nguyên, $0\le t<1$.
@giai
**1. Tách phần nguyên.** $x=n+t$, vế trái bằng $7n+\lfloor2t\rfloor+\lfloor4t\rfloor$.

**2. Giá trị của phần lẻ.** $\lfloor2t\rfloor+\lfloor4t\rfloor$ bằng $0,1,3,4$ khi $t$ lần lượt thuộc $\left[0;\frac14\right)$, $\left[\frac14;\frac12\right)$, $\left[\frac12;\frac34\right)$, $\left[\frac34;1\right)$.

**3. Kết luận.** $2027=7\cdot289+4$ nên $n=289$ và $\dfrac34\le t<1$. (Nếu $n\le288$ thì vế trái không quá $7\cdot288+4<2027$; $n\ge290$ thì vế trái ít nhất $2030$.)
@dap $289{,}75\le x<290$.
@het

@bai 4 | dt+ | | chẵn lẻ của $\sigma(n)$
Chứng minh rằng $\sigma(n)$ lẻ khi và chỉ khi $n$ là số chính phương hoặc hai lần số chính phương.
@goi $1+p+\dots+p^a$ lẻ khi nào?
@giai
**1. Xét từng thừa số.** Với $p=2$, $1+2+\dots+2^a$ luôn lẻ. Với $p$ lẻ, $1+p+\dots+p^a$ là tổng $a+1$ số lẻ, lẻ khi và chỉ khi $a$ chẵn.

**2. Kết luận.** $\sigma(n)$ lẻ khi và chỉ khi mọi ước nguyên tố lẻ của $n$ có số mũ chẵn, tức $n=2^am^2$ với $m$ lẻ. $a$ chẵn thì $n$ chính phương, $a$ lẻ thì $n$ bằng hai lần số chính phương.
@het

@bai 5 | tinh | | $\varphi(n)$ là ước của $n$
Tìm tất cả các số nguyên dương $n$ sao cho $\varphi(n)\mid n$.
@goi $\dfrac n{\varphi(n)}=\displaystyle\prod_{p\mid n}\frac p{p-1}$. So sánh số mũ của $2$ ở tử và mẫu.
@giai
**1. Viết điều kiện.** $n=1$ thoả mãn. Với $n>1$, $\dfrac n{\varphi(n)}=\displaystyle\prod_{p\mid n}\frac p{p-1}$ phải nguyên. Nếu $n$ lẻ thì tử lẻ, mẫu chẵn, vô lí. Vậy $2\mid n$.

**2. Đếm số ước nguyên tố lẻ.** Tử có đúng một thừa số $2$, mỗi ước nguyên tố lẻ $p$ góp vào mẫu số chẵn $p-1$. Vậy $n$ có nhiều nhất một ước nguyên tố lẻ $p$.

**3. Tìm $p$.** Nếu có $p$ lẻ thì $\dfrac{2p}{p-1}=2+\dfrac2{p-1}$ nguyên, $p=3$.

**Thử lại.** $n=2^a$: tỉ số $2$. $n=2^a3^b$: tỉ số $3$.
@dap $n=1$, $n=2^a$, $n=2^a3^b$ với $a,b\ge1$.
@het

@bai 6 | tinh | IMO 1968, Bài 6 | đẳng thức Hermite
Với $n$ nguyên dương, tính tổng $\displaystyle\sum_{k=0}^\infty\left\lfloor\frac{n+2^k}{2^{k+1}}\right\rfloor$.
@goi Đẳng thức Hermite với $m=2$: $\left\lfloor x+\dfrac12\right\rfloor=\lfloor2x\rfloor-\lfloor x\rfloor$.
@giai
**1. Dùng Hermite.** Với $x=\dfrac n{2^{k+1}}$:
$$\left\lfloor\frac{n+2^k}{2^{k+1}}\right\rfloor=\left\lfloor x+\frac12\right\rfloor=\lfloor2x\rfloor-\lfloor x\rfloor=\left\lfloor\frac n{2^k}\right\rfloor-\left\lfloor\frac n{2^{k+1}}\right\rfloor.$$

**2. Cộng lại.** Tổng $K$ số hạng đầu bằng $n-\left\lfloor\dfrac n{2^K}\right\rfloor$, bằng $n$ khi $2^K>n$.
@dap $n$.
@het

@bai 7 | tinh | | chẵn lẻ của $\tau(k)$
Chứng minh rằng với mọi $n\ge1$, số $\left\lfloor\dfrac n1\right\rfloor+\left\lfloor\dfrac n2\right\rfloor+\dots+\left\lfloor\dfrac nn\right\rfloor+\left\lfloor\sqrt n\right\rfloor$ là số chẵn.
@goi Tổng các phần nguyên bằng $\tau(1)+\tau(2)+\dots+\tau(n)$.
@giai
**1. Đổi thứ tự cộng.** $\displaystyle\sum_{d=1}^n\left\lfloor\frac nd\right\rfloor=\sum_{k=1}^n\tau(k)$.

**2. Xét chẵn lẻ.** Ghép ước $d$ với $\dfrac kd$, $\tau(k)$ lẻ khi và chỉ khi $k$ là số chính phương. Từ $1$ đến $n$ có $\lfloor\sqrt n\rfloor$ số chính phương. Vậy $\displaystyle\sum\tau(k)\equiv\lfloor\sqrt n\rfloor\pmod2$.
@het

@bai 8 | tinh+ | | $\varphi$ và $\sigma$
Chứng minh rằng với mọi $n>1$: $\dfrac{n^2}2<\varphi(n)\sigma(n)<n^2$.
@goi Tính $\dfrac{\varphi(n)\sigma(n)}{n^2}$ theo các ước nguyên tố.
@giai
**1. Tính tỉ số.** Với $n=\prod p_i^{a_i}$:
$$\frac{\varphi(n)\sigma(n)}{n^2}=\prod_i\frac{p_i^{a_i-1}(p_i-1)}{p_i^{a_i}}\cdot\frac{p_i^{a_i+1}-1}{(p_i-1)p_i^{a_i}}=\prod_i\left(1-\frac1{p_i^{a_i+1}}\right)<1.$$

**2. Chặn dưới.** $a_i\ge1$ nên tích trên ít nhất bằng $\displaystyle\prod_i\left(1-\frac1{p_i^2}\right)$. Gọi $N$ là ước nguyên tố lớn nhất của $n$:
$$\prod_i\left(1-\frac1{p_i^2}\right)\ge\prod_{k=2}^N\frac{(k-1)(k+1)}{k^2}=\frac{N+1}{2N}>\frac12.$$
@het

@bai 9 | tinh+ | | $\dfrac{\sigma(n)}n$ không bị chặn
Đặt $f(n)=\dfrac{\sigma(n)}n$.

a) Chứng minh rằng $f(n)$ không bị chặn trên.

b) Chứng minh rằng có vô số số nguyên dương $n$ sao cho $f(n)>f(k)$ với mọi $k=1,2,\dots,n-1$.
@goi $\dfrac{\sigma(n)}n=\displaystyle\sum_{d\mid n}\frac1d$.
@giai
**1. Câu a.** $f(n)=\displaystyle\sum_{d\mid n}\frac{n/d}n=\sum_{d\mid n}\frac1d$. Với $n=m!$ thì $f(n)\ge1+\dfrac12+\dots+\dfrac1m$, lớn tuỳ ý.

**2. Câu b.** Giả sử chỉ có hữu hạn $n$ như vậy, $N$ là số lớn nhất. Ta chứng minh $f(k)\le f(N)$ với mọi $k$. Với $k\le N$ đúng theo cách chọn. Với $k>N$, giả sử đúng cho các số nhỏ hơn $k$; vì $k$ không có tính chất đã nêu nên có $j<k$ mà $f(k)\le f(j)\le f(N)$. Vậy $f$ bị chặn, trái câu a.
@het

@bai 10 | de | IMO 2024, Bài 1 | tổng các phần nguyên
Tìm tất cả các số thực $\alpha$ sao cho với mọi số nguyên dương $n$, số $\lfloor\alpha\rfloor+\lfloor2\alpha\rfloor+\dots+\lfloor n\alpha\rfloor$ là bội của $n$.
@goi Trừ $\alpha$ đi một số nguyên chẵn thì điều kiện không đổi.
@goi Với $0<\varepsilon<1$, xét số $n$ nhỏ nhất mà $n\varepsilon\ge1$.
@giai
**1. Đưa về khoảng nhỏ.** Viết $\alpha=k+\varepsilon$ với $k$ nguyên chẵn, $-1<\varepsilon\le1$. Tổng đã cho bằng $k\cdot\dfrac{n(n+1)}2+S_n$ với $S_n=\displaystyle\sum_{i=1}^n\lfloor i\varepsilon\rfloor$. Vì $k$ chẵn nên điều kiện tương đương $n\mid S_n$ với mọi $n$.

**2. $\varepsilon=1$.** $S_2=3$ không chia hết cho $2$.

**3. $0<\varepsilon<1$.** Gọi $n$ là số nhỏ nhất có $n\varepsilon\ge1$, $n\ge2$. Khi đó $\lfloor i\varepsilon\rfloor=0$ với $i<n$ và $1\le n\varepsilon<1+\varepsilon<2$ nên $S_n=1$, không chia hết cho $n$.

**4. $-1<\varepsilon<0$.** Gọi $n$ là số nhỏ nhất có $n\varepsilon<-1$, $n\ge2$. Với $i<n$, $-1\le i\varepsilon<0$ nên $\lfloor i\varepsilon\rfloor=-1$; $-2<\varepsilon-1\le n\varepsilon<-1$ nên $\lfloor n\varepsilon\rfloor=-2$. $S_n=-(n-1)-2=-n-1$, không chia hết cho $n$.

**5. Kết luận.** $\varepsilon=0$, khi đó $S_n=0$, thoả mãn.
@dap $\alpha$ là số nguyên chẵn.
@het

@bai 11 | de+ | IMO Shortlist 2004, N2 | hàm Pillai
Với $n$ nguyên dương đặt $\psi(n)=\displaystyle\sum_{k=1}^n(k,n)$, trong đó $(k,n)$ là ước chung lớn nhất.

a) Chứng minh rằng $\psi(mn)=\psi(m)\psi(n)$ nếu $(m,n)=1$.

b) Chứng minh rằng với mỗi số nguyên dương $a$, phương trình $\psi(x)=ax$ có nghiệm nguyên dương.

c) Tìm tất cả $a$ để phương trình $\psi(x)=ax$ có đúng một nghiệm nguyên dương.
@goi a) Số các $k$ có $(k,n)=d$ là $\varphi\left(\dfrac nd\right)$.
@goi b) Tính $\psi(p^k)$; thử $x=2^k$.
@giai
**1. Câu a.** $\psi(n)=\displaystyle\sum_{d\mid n}d\,\varphi\left(\frac nd\right)$. Khi $(m,n)=1$, mỗi ước của $mn$ là $de$ với $d\mid m$, $e\mid n$, nên $\psi(mn)=\displaystyle\sum_{d,e}de\,\varphi\left(\frac md\right)\varphi\left(\frac ne\right)=\psi(m)\psi(n)$.

**2. Tính $\psi(p^k)$.** $\psi(p^k)=p^k+\displaystyle\sum_{i=0}^{k-1}p^i(p^{k-i}-p^{k-i-1})=p^k+k(p^k-p^{k-1})$, nên
$$\frac{\psi(p^k)}{p^k}=1+\frac{k(p-1)}p.\tag{1}$$

**3. Câu b.** Với $p=2$: $\dfrac{\psi(2^k)}{2^k}=\dfrac{k+2}2$. Chọn $k=2a-2$ thì $\psi(x)=ax$ với $x=2^{2a-2}$.

**4. Câu c, $a$ có ước nguyên tố lẻ $p$.** Viết $a=pa'$. Từ (1), $\psi(p^p)=p\cdot p^p$. Vậy $x=p^p\cdot2^{2a'-2}$ cũng là nghiệm, khác nghiệm $2^{2a-2}$.

**5. Câu c, $a=2^m$.** Cho $\psi(x)=2^mx$, viết $x=2^sy$ với $y$ lẻ. Vì $\psi(2^s)=2^{s-1}(s+2)$ nên $(s+2)\psi(y)=2^{m+1}y$. Theo (1), $\psi(p^k)=p^{k-1}(p+k(p-1))$ lẻ khi $p$ lẻ, nên $\psi(y)$ lẻ, do đó $2^{m+1}\mid s+2$. Suy ra $s+2\ge2^{m+1}$, kết hợp $\psi(y)\ge y$ (bằng khi và chỉ khi $y=1$), phải có $y=1$, $s=2^{m+1}-2$. Nghiệm duy nhất.
@dap c) $a=2^m$ với $m\ge0$.
@het

@bai 12 | tb | USAMO 1981, Bài 5 | quy nạp với tổng
Chứng minh rằng với mọi $x\ge0$ và mọi $n$ nguyên dương: $\displaystyle\lfloor nx\rfloor\ge\frac{\lfloor x\rfloor}1+\frac{\lfloor2x\rfloor}2+\dots+\frac{\lfloor nx\rfloor}n$.
@goi Đặt $a_k=\lfloor kx\rfloor$. Có $a_k+a_{n-k}\le a_n$.
@goi Gọi vế phải là $S_n$. Tính $nS_n-(n-1)S_{n-1}$ rồi cộng lại.
@giai
Đặt $a_k=\lfloor kx\rfloor$, $S_k=\displaystyle\sum_{i=1}^k\frac{a_i}i$, $S_0=0$. Chứng minh $S_n\le a_n$ bằng quy nạp mạnh; $n=1$ đúng.

**1. Tính $nS_n$.** Từ $S_k=S_{k-1}+\dfrac{a_k}k$ có $kS_k-(k-1)S_{k-1}=S_{k-1}+a_k$. Cộng với $k=1,\dots,n$:
$$nS_n=(S_1+\dots+S_{n-1})+(a_1+\dots+a_n).$$

**2. Dùng giả thiết quy nạp.** $S_k\le a_k$ với $k<n$ nên
$$nS_n\le2(a_1+\dots+a_{n-1})+a_n=\sum_{k=1}^{n-1}(a_k+a_{n-k})+a_n.$$

**3. Kết luận.** $a_k+a_{n-k}\le a_n$ nên $nS_n\le(n-1)a_n+a_n=na_n$.
@het

@bai 13 | tb+ | IMO 1998, Bài 3 | tích các phân số
Với mỗi số nguyên dương $n$, gọi $d(n)$ là số ước dương của $n$. Tìm tất cả các số nguyên dương $k$ sao cho $\dfrac{d(n^2)}{d(n)}=k$ với một số nguyên dương $n$ nào đó.
@goi Cần viết $k$ thành tích các phân số dạng $\dfrac{2a+1}{a+1}$.
@goi $k$ phải lẻ. Quy nạp: viết $k+1=2^st$ với $t$ lẻ.
@giai
**1. Điều kiện cần.** Với $n=\prod p_i^{a_i}$, $k=\displaystyle\prod\frac{2a_i+1}{a_i+1}$. Từ $k\prod(a_i+1)=\prod(2a_i+1)$, vế phải lẻ nên $k$ lẻ.

**2. Điều kiện đủ.** Gọi $k$ là *tốt* nếu viết được thành tích các phân số $\dfrac{2a+1}{a+1}$ (có thể lấy các số nguyên tố khác nhau cho từng thừa số). $1$ tốt. Cho $k>1$ lẻ, giả sử mọi số lẻ nhỏ hơn $k$ đều tốt. Viết $k+1=2^st$, $t$ lẻ, $s\ge1$; $t<k$ nên $t$ tốt.

Đặt $a_0=(2^s-1)t-1$, $a_{i+1}=2a_i$ với $i=0,\dots,s-1$. Tích các phân số
$$\prod_{i=0}^{s-1}\frac{2a_i+1}{a_i+1}=\prod_{i=0}^{s-1}\frac{a_{i+1}+1}{a_i+1}=\frac{2^sa_0+1}{a_0+1}=\frac{2^s(2^s-1)t-(2^s-1)}{(2^s-1)t}=\frac{2^st-1}t=\frac kt.$$
($a_0\ge0$ vì $s,t\ge1$.) Nhân với cách viết của $t$ được cách viết của $k$.
@dap Tất cả các số nguyên dương lẻ.
@het
