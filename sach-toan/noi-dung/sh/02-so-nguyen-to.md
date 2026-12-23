# Số nguyên tố và phân tích ra thừa số

## Lý thuyết

::: dn
Số nguyên $p>1$ gọi là **số nguyên tố** nếu nó chỉ có hai ước dương là $1$ và $p$. Số nguyên lớn hơn $1$ không phải số nguyên tố gọi là **hợp số**.
:::

::: bd [Euclid]
Nếu $p$ nguyên tố và $p\mid ab$ thì $p\mid a$ hoặc $p\mid b$.
:::

::: cm
Nếu $p\nmid a$ thì $(p,a)$ là ước của $p$ khác $p$ nên bằng $1$. Theo bổ đề Gauss, $p\mid b$.
:::

::: dl [Định lý cơ bản của số học]
Mọi số nguyên $n>1$ viết được duy nhất (không kể thứ tự) dưới dạng $n=p_1^{a_1}p_2^{a_2}\cdots p_k^{a_k}$ với $p_i$ là các số nguyên tố phân biệt, $a_i\ge1$.
:::

::: cm
*Tồn tại.* Quy nạp mạnh: $n$ nguyên tố thì xong; $n$ hợp số thì $n=ab$ với $1<a,b<n$, mỗi thừa số đã phân tích được.

*Duy nhất.* Giả sử $n$ là số nhỏ nhất có hai cách phân tích $p_1p_2\cdots=q_1q_2\cdots$. Theo bổ đề Euclid, $p_1$ chia hết một $q_j$ nào đó, mà $q_j$ nguyên tố nên $p_1=q_j$. Chia hai vế cho $p_1$ được số nhỏ hơn cũng có hai cách phân tích, vô lí.
:::

::: hq
Cho $n=p_1^{a_1}\cdots p_k^{a_k}$.

1. Các ước dương của $n$ là các số $p_1^{b_1}\cdots p_k^{b_k}$ với $0\le b_i\le a_i$. Số các ước dương là $\tau(n)=(a_1+1)\cdots(a_k+1)$.
2. Tổng các ước dương là $\sigma(n)=\displaystyle\prod_{i=1}^k\frac{p_i^{a_i+1}-1}{p_i-1}$.
3. $n$ là số chính phương khi và chỉ khi $\tau(n)$ lẻ.
4. Tích các ước dương của $n$ bằng $n^{\tau(n)/2}$.
:::

::: cm
1 và 2 là do mỗi ước ứng với đúng một bộ $(b_1,\dots,b_k)$, và
$$\sigma(n)=\prod_{i=1}^k(1+p_i+\dots+p_i^{a_i}).$$
3: $\tau(n)$ lẻ khi và chỉ khi mọi $a_i$ chẵn. 4: ghép mỗi ước $d$ với $\dfrac nd$, bình phương của tích các ước bằng $n^{\tau(n)}$.
:::

::: dl [Euclid]
Có vô hạn số nguyên tố.
:::

::: cm
Giả sử chỉ có $p_1,\dots,p_k$. Số $N=p_1p_2\cdots p_k+1>1$ có ước nguyên tố $p$. Nếu $p=p_i$ thì $p\mid N-p_1\cdots p_k=1$, vô lí.
:::

::: dl [Số nguyên tố có dạng đặc biệt]
Cho $a,n\ge2$ là các số nguyên.

1. Nếu $a^n-1$ nguyên tố thì $a=2$ và $n$ nguyên tố.
2. Nếu $a^n+1$ nguyên tố thì $a$ chẵn và $n$ là luỹ thừa của $2$.
:::

::: cm
1: $a-1\mid a^n-1$ và $a^n-1>a-1$ nên $a-1=1$. Nếu $n=uv$ với $u,v>1$ thì $2^u-1\mid2^n-1$ và $1<2^u-1<2^n-1$, vô lí.

2: $a$ lẻ thì $a^n+1$ chẵn và lớn hơn $2$. Nếu $n=uv$ với $u>1$ lẻ thì $a^v+1\mid a^n+1$ và $1<a^v+1<a^n+1$, vô lí.
:::

::: dl [Các đẳng thức phân tích hay dùng]
1. $x^4+4y^4=(x^2+2y^2+2xy)(x^2+2y^2-2xy)$ (Sophie Germain).
2. $x^4+x^2y^2+y^4=(x^2+xy+y^2)(x^2-xy+y^2)$.
3. $a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$.
:::

## Ví dụ

::: vd
Tìm tất cả các số nguyên tố $p$ sao cho $p^2+2$ cũng là số nguyên tố.
:::
::: lg
**1. Xét $p=3$.** $p^2+2=11$ nguyên tố, thoả mãn.

**2. Xét $p\ne3$.** Khi đó $p^2\equiv1\pmod3$ nên $3\mid p^2+2$, mà $p^2+2>3$, vậy $p^2+2$ là hợp số.

**Đáp số:** $p=3$.
:::

::: vd
Chứng minh rằng có vô hạn số nguyên tố dạng $4k+3$.
:::
::: lg
**1. Phản chứng.** Giả sử chỉ có hữu hạn số nguyên tố dạng đó là $p_1,\dots,p_m$. Xét $N=4p_1p_2\cdots p_m-1$.

**2. Tìm ước dạng $4k+3$.** $N$ lẻ, $N>1$, $N\equiv3\pmod4$. Nếu mọi ước nguyên tố của $N$ đều dạng $4k+1$ thì $N\equiv1\pmod4$, vô lí. Vậy $N$ có ước nguyên tố $p$ dạng $4k+3$.

**3. Mâu thuẫn.** $p$ phải là một trong các $p_i$, khi đó $p\mid4p_1\cdots p_m-N=1$, vô lí.
:::

::: vd
Tìm tất cả các cặp số nguyên tố $(p,q)$ sao cho $p^q+q^p$ là số nguyên tố.
:::
::: lg
**1. Tính chẵn lẻ.** Nếu $p,q$ cùng lẻ thì $p^q+q^p$ chẵn và lớn hơn $2$; nếu $p=q=2$ thì tổng bằng $8$. Vậy có đúng một số bằng $2$. Giả sử $p=2$, $q$ lẻ, số cần xét là $2^q+q^2$.

**2. Xét theo mod 3.** Nếu $q\ne3$ thì $q^2\equiv1$, còn $2^q\equiv-1\pmod3$ vì $q$ lẻ. Vậy $3\mid2^q+q^2>3$, là hợp số. Nếu $q=3$: $2^3+3^2=17$ nguyên tố.

**Đáp số:** $(2,3)$ và $(3,2)$.
:::

::: vd
Tìm tất cả các số nguyên dương $n$ sao cho $n=\tau(n)^2$.
:::
::: lg
**1. $n$ là số chính phương lẻ.** Vì $n=\tau(n)^2$ là số chính phương nên $\tau(n)$ lẻ, do đó $n$ lẻ.

**2. So sánh từng thừa số.** Nếu $n>1$, viết $n=\prod p_i^{2b_i}$ với $p_i\ge3$. Điều kiện thành
$$\prod_{i} \frac{p_i^{b_i}}{2b_i+1}=1.$$
Theo Bernoulli, $p_i^{b_i}\ge3^{b_i}=(1+2)^{b_i}\ge1+2b_i$, dấu bằng khi và chỉ khi $p_i=3$, $b_i=1$. Vậy mỗi thừa số đều phải bằng $1$, tức $n=3^2=9$.

**Thử lại.** $\tau(1)=1$, $\tau(9)=3$, đều đúng.

**Đáp số:** $n\in\{1;9\}$.
:::

::: cy
Kĩ thuật ở ví dụ trên dùng được cho mọi phương trình có $\tau(n)$: viết $\dfrac{n}{\tau(n)}$ thành tích các số $\dfrac{p^a}{a+1}$ rồi đánh giá từng thừa số.
:::

@bai 1 | dt | | số nguyên tố
Tìm tất cả các số nguyên tố $p$ sao cho $p+10$ và $p+14$ đều là số nguyên tố.
@goi Ba số $p,\ p+10,\ p+14$ khi chia cho $3$ dư thế nào?
@giai
**1. Xét theo mod 3.** Có $p+10\equiv p+1$ và $p+14\equiv p+2\pmod3$. Vậy ba số $p,p+10,p+14$ cho ba số dư khác nhau khi chia cho $3$, đúng một số chia hết cho $3$, số đó phải bằng $3$.

**2. Kết luận.** Vì $p+10>3$, $p+14>3$ nên $p=3$.

**Thử lại.** $3,13,17$ đều nguyên tố.
@dap $p=3$.
@het

@bai 2 | dt | | số nguyên tố
Cho $p$ và $8p^2+1$ là hai số nguyên tố. Chứng minh rằng $8p^2+2p+1$ cũng là số nguyên tố.
@goi Tìm $p$ trước.
@giai
**1. Tìm $p$.** Nếu $p\ne3$ thì $p^2\equiv1\pmod3$ nên $8p^2+1\equiv9\equiv0\pmod3$, mà $8p^2+1>3$, vô lí. Vậy $p=3$.

**2. Kết luận.** Khi đó $8p^2+1=73$ nguyên tố và $8p^2+2p+1=79$ là số nguyên tố.
@het

@bai 3 | dt+ | | phân tích
Tìm tất cả các số nguyên dương $n$ sao cho $n^4+n^2+1$ là số nguyên tố.
@goi Thêm bớt để được hiệu hai bình phương.
@giai
**1. Phân tích.** $n^4+n^2+1=(n^2+1)^2-n^2=(n^2+n+1)(n^2-n+1)$.

**2. Kết luận.** Vì $n^2+n+1\ge3$ nên phải có $n^2-n+1=1$, tức $n=1$.

**Thử lại.** $n=1$: $1+1+1=3$ nguyên tố.
@dap $n=1$.
@het

@bai 4 | dt+ | | phương trình nguyên tố
Tìm tất cả các cặp số nguyên tố $(p,q)$ sao cho $p^2-2q^2=1$.
@goi Xét tính chẵn lẻ của $p$, rồi tính chia hết cho $8$.
@giai
**1. $p$ lẻ.** Vì $p^2=2q^2+1$ lẻ nên $p$ lẻ, do đó $8\mid p^2-1=2q^2$.

**2. $q$ chẵn.** Suy ra $4\mid q^2$, $q$ chẵn, $q=2$. Khi đó $p^2=9$, $p=3$.

**Thử lại.** $9-8=1$, đúng.
@dap $(p,q)=(3,2)$.
@het

@bai 5 | tinh | | phân tích Sophie Germain
Tìm tất cả các số nguyên dương $n$ sao cho $n^4+4^n$ là số nguyên tố.
@goi $n$ chẵn thì sao?
@goi $n=2k+1$: viết $4^n=4\cdot(2^k)^4$ rồi dùng đẳng thức Sophie Germain.
@giai
**1. Trường hợp $n$ chẵn.** $n^4+4^n$ chẵn và lớn hơn $2$ nên là hợp số.

**2. Trường hợp $n=2k+1$.** $4^n=4\cdot4^{2k}=4\cdot(2^k)^4$. Đặt $y=2^k$:
$$n^4+4y^4=(n^2+2y^2+2ny)(n^2+2y^2-2ny).$$
Thừa số nhỏ bằng $(n-y)^2+y^2$. Nó bằng $1$ khi và chỉ khi $y=1$, $n=y=1$ (vì $y\ge1$). Với $k\ge1$ thì $y\ge2$ nên thừa số nhỏ ít nhất bằng $4$, tổng là hợp số.

**3. Trường hợp $n=1$.** $1+4=5$ nguyên tố.
@dap $n=1$.
@het

@bai 6 | tinh | | số nguyên tố, mod 3
Tìm tất cả các số nguyên tố $p$ sao cho $2^p+p^2$ là số nguyên tố.
@goi Thử $p=2,3,5,7$. Các giá trị hỏng có ước chung nào?
@giai
**1. Thử giá trị nhỏ.** $p=2$: $8$ là hợp số. $p=3$: $17$ nguyên tố.

**2. Xét $p\ge5$.** $p$ lẻ nên $2^p\equiv-1\pmod3$; $3\nmid p$ nên $p^2\equiv1\pmod3$. Vậy $3\mid2^p+p^2>3$, là hợp số.
@dap $p=3$.
@het

@bai 7 | tinh | | số nguyên tố dạng đặc biệt
Chứng minh rằng có vô hạn số nguyên tố dạng $6k+5$.
@goi Bắt chước cách chứng minh có vô hạn số nguyên tố dạng $4k+3$: chọn $N$ dư $5$ khi chia cho $6$.
@giai
**1. Phản chứng.** Giả sử chỉ có hữu hạn số nguyên tố dạng $6k+5$ là $p_1,\dots,p_m$. Xét $N=6p_1p_2\cdots p_m-1$, có $N\equiv5\pmod6$, $N>1$.

**2. Tìm ước dạng $6k+5$.** $N$ không chia hết cho $2$, cho $3$ nên mọi ước nguyên tố của $N$ có dạng $6k+1$ hoặc $6k+5$. Nếu tất cả đều dạng $6k+1$ thì $N\equiv1\pmod6$, vô lí. Vậy $N$ có ước nguyên tố $p$ dạng $6k+5$.

**3. Mâu thuẫn.** $p=p_i$ với $i$ nào đó nên $p\mid6p_1\cdots p_m-N=1$, vô lí.
@het

@bai 8 | tinh | | số nguyên tố, số chính phương
Gọi $p_1<p_2<\dots<p_n$ là $n$ số nguyên tố đầu tiên, $n\ge2$. Chứng minh rằng $p_1p_2\cdots p_n+1$ và $p_1p_2\cdots p_n-1$ đều không phải số chính phương.
@goi Số chính phương chia cho $4$ dư mấy? Chia cho $3$ dư mấy?
@giai
Đặt $N=p_1p_2\cdots p_n$, $n\ge2$ nên $6\mid N$, và $N$ không chia hết cho $4$.

**1. Số $N+1$.** $N\equiv2\pmod4$ nên $N+1\equiv3\pmod4$. Số chính phương chia cho $4$ chỉ dư $0$ hoặc $1$, vậy $N+1$ không là số chính phương.

**2. Số $N-1$.** $3\mid N$ nên $N-1\equiv2\pmod3$. Số chính phương chia cho $3$ chỉ dư $0$ hoặc $1$, vậy $N-1$ không là số chính phương.
@het

@bai 9 | tinh+ | | hàm số ước
Tìm tất cả các số nguyên dương $n$ sao cho $n=3\tau(n)$.
@goi Viết $\dfrac n{\tau(n)}=\prod\dfrac{p^a}{a+1}$. Mỗi thừa số ít nhất bằng bao nhiêu?
@goi Chứng minh không có thừa số nguyên tố nào lớn hơn $3$.
@giai
**1. Viết thành tích.** Với $n=\prod p^{a}$, đặt $f(p,a)=\dfrac{p^a}{a+1}$. Điều kiện là $\prod f(p,a)=3$. Vì $p^a\ge2^a\ge a+1$ nên mọi thừa số đều không nhỏ hơn $1$. Với $p$ cố định, $\dfrac{f(p,a+1)}{f(p,a)}=\dfrac{p(a+1)}{a+2}\ge1$ nên $f(p,a)$ không giảm theo $a$.

**2. Loại $p\ge7$.** $f(p,1)\ge\dfrac72>3$, loại.

**3. Loại $p=5$.** $f(5,2)=\dfrac{25}3>3$ nên số mũ của $5$ chỉ có thể là $1$, $f(5,1)=\dfrac52$. Tích các thừa số còn lại bằng $\dfrac65$. Nhưng $f(3,a)\ge\dfrac32$, còn $f(2,a)\in\left\{1,1,\dfrac43,2,\dots\right\}$ với $a=0,1,2,3,\dots$, không có giá trị $\dfrac65$. Loại.

**4. Trường hợp $n=2^a3^b$.** $f(3,b)$ nhận các giá trị $1,\dfrac32,3,\dfrac{27}4,\dots$ với $b=0,1,2,3,\dots$; $f(2,a)$ nhận các giá trị $1,1,\dfrac43,2,\dfrac{16}5,\dots$

- $b=0$: cần $f(2,a)=3$, không có.
- $b=1$: cần $f(2,a)=2$, $a=3$, $n=24$.
- $b=2$: cần $f(2,a)=1$, $a\in\{0,1\}$, $n\in\{9,18\}$.

**Thử lại.** $\tau(9)=3$, $\tau(18)=6$, $\tau(24)=8$, đều đúng.
@dap $n\in\{9;18;24\}$.
@het

@bai 10 | tinh+ | | phân tích, ước nguyên tố
Chứng minh rằng với mọi số nguyên dương $n$, số $2^{2^n}+2^{2^{n-1}}+1$ có ít nhất $n$ ước nguyên tố phân biệt.
@goi Đặt $x=2^{2^{n-2}}$ rồi phân tích $x^4+x^2+1$.
@goi Hai thừa số vừa có nguyên tố cùng nhau không? Dùng quy nạp.
@giai
Đặt $A_n=2^{2^n}+2^{2^{n-1}}+1$. Ta chứng minh bằng quy nạp.

**1. $n=1$.** $A_1=4+2+1=7$ có một ước nguyên tố.

**2. Phân tích.** Với $n\ge2$ đặt $x=2^{2^{n-2}}$ thì
$$A_n=x^4+x^2+1=(x^2+x+1)(x^2-x+1)=A_{n-1}\cdot B,\qquad B=x^2-x+1.$$

**3. Hai thừa số nguyên tố cùng nhau.** Ước chung $d$ của chúng lẻ (vì $x^2+x+1$ lẻ) và chia hết hiệu $2x$. Vì $x$ là luỹ thừa của $2$ nên $d=1$.

**4. Bước quy nạp.** $B=x(x-1)+1\ge3$ nên $B$ có ước nguyên tố, ước này không chia hết $A_{n-1}$. $A_{n-1}$ có ít nhất $n-1$ ước nguyên tố nên $A_n$ có ít nhất $n$ ước nguyên tố.
@het

@bai 11 | de | | phương trình nguyên tố
Tìm tất cả các bộ ba số nguyên tố $(p,q,r)$ sao cho $p(p+1)+q(q+1)=r(r+1)$.
@goi Chuyển vế: $p(p+1)=(r-q)(r+q+1)$. Số nguyên tố $p$ chia hết thừa số nào?
@goi Đặt $r+q+1=kp$, $p+1=k(r-q)$ rồi khử $r$.
@goi Thu được $(k+1)\big((k-1)p-1\big)=2kq$. Vì $(k,k+1)=1$ nên $k+1\mid2q$.
@giai
**1. Phân tích.** Phương trình tương đương
$$p(p+1)=(r-q)(r+q+1),\qquad r>q. \tag{1}$$

**2. $p\mid r+q+1$.** Nếu $p\mid r-q$ thì $r-q\ge p$, từ (1) suy ra $r+q+1\le p+1\le r-q+1$, vô lí. Vậy $r+q+1=kp$ và $p+1=k(r-q)$ với $k$ nguyên dương. Nếu $k=1$ thì $r+q=p-1<p+1=r-q$, vô lí. Vậy $k\ge2$.

**3. Khử $r$.** $2q=(r+q)-(r-q)=kp-1-\dfrac{p+1}k$. Nhân với $k$:
$$2kq=(k^2-1)p-(k+1)=(k+1)\big((k-1)p-1\big). \tag{2}$$
Vì $(k,k+1)=1$ nên $k+1\mid2q$, mà $k+1\ge3$ nên $k+1=q$ hoặc $k+1=2q$.

**4. Trường hợp $k+1=q$.** (2) thành $(k-1)p=2k+1=2(k-1)+3$, nên $k-1\mid3$. $k=2$: $p=5$, $q=3$, $r=q+\dfrac{p+1}k=6$, loại. $k=4$: $p=3$, $q=5$, $r=6$, loại.

**5. Trường hợp $k+1=2q$.** (2) thành $(k-1)p=k+1=(k-1)+2$, nên $k-1\mid2$. $k=2$: $2q=3$, loại. $k=3$: $p=2$, $q=2$, $r=2+1=3$.

**Thử lại.** $2\cdot3+2\cdot3=12=3\cdot4$, đúng.
@dap $(p,q,r)=(2,2,3)$.
@het

@bai 12 | de+ | | phương trình nguyên tố
Tìm tất cả các số nguyên tố $p$ sao cho $p^2-p+1$ là lập phương của một số nguyên.
@goi Đặt $p^2-p+1=n^3$ và viết $p(p-1)=(n-1)(n^2+n+1)$. So sánh $p$ với $n$.
@goi Suy ra $n^2+n+1=kp$, $p-1=k(n-1)$. Khử $p$ rồi xét theo mod $n-1$.
@giai
**1. Phân tích.** Đặt $p^2-p+1=n^3$, rõ ràng $n\ge2$. Có
$$p(p-1)=(n-1)(n^2+n+1). \tag{1}$$
Vì $n^3<p^2<p^3$ nên $n<p$, do đó $p\nmid n-1$. Vậy $p\mid n^2+n+1$.

**2. Đặt $n^2+n+1=kp$.** Từ (1), $p-1=k(n-1)$. Khử $p$:
$$n^2+n+1=k^2(n-1)+k. \tag{2}$$
Theo mod $n-1$: $3\equiv k$, tức $n-1\mid k-3$.

**3. Xét $k$.**

- $k>3$: $k\ge n+2$ nên vế phải của (2) lớn hơn $(n+2)^2(n-1)\ge(n+2)^2>n^2+n+1$, vô lí.
- $k=3$: $n^2-8n+7=0$, $n=7$ (vì $n\ge2$), $p=1+3\cdot6=19$.
- $k=2$: $n-1\mid1$, $n=2$, (2) thành $7=6$, loại.
- $k=1$: (2) thành $n^2+1=0$, loại.

**Thử lại.** $19^2-19+1=343=7^3$, đúng.
@dap $p=19$.
@het

@bai 13 | tb | IMO 2002, Bài 4 | ước số
Cho số nguyên $n>1$ có các ước dương là $1=d_1<d_2<\dots<d_k=n$. Đặt $D=d_1d_2+d_2d_3+\dots+d_{k-1}d_k$.

a) Chứng minh rằng $D<n^2$.
b) Tìm tất cả các số $n$ sao cho $D\mid n^2$.
@goi a) So sánh $d_{k-i}$ với $\dfrac{n}{i+1}$.
@goi b) Gọi $p$ là ước nguyên tố nhỏ nhất của $n$. Hạng tử lớn nhất của $D$ là bao nhiêu theo $n$ và $p$?
@goi So sánh $\dfrac{n^2}D$ với $p$.
@giai
**1. Phần a.** Các số $\dfrac n{d_k}<\dfrac n{d_{k-1}}<\dots$ là các ước của $n$ xếp tăng dần nên $\dfrac n{d_{k-i}}\ge i+1$, tức $d_{k-i}\le\dfrac n{i+1}$. Vậy
$$D\le n^2\left(\frac1{1\cdot2}+\frac1{2\cdot3}+\dots+\frac1{(k-1)k}\right)=n^2\left(1-\frac1k\right)<n^2.$$

**2. Phần b, $n$ nguyên tố.** $D=n\mid n^2$, thoả mãn.

**3. Phần b, $n$ hợp số.** Gọi $p$ là ước nguyên tố nhỏ nhất của $n$ thì $d_{k-1}=\dfrac np$. Vì $k\ge3$ nên
$$D>d_{k-1}d_k=\frac{n^2}p,\qquad\text{suy ra } 1<\frac{n^2}D<p.$$
Nếu $D\mid n^2$ thì $\dfrac{n^2}D$ là ước lớn hơn $1$ của $n^2$, có ước nguyên tố không nhỏ hơn $p$, vô lí.
@dap b) $n$ là số nguyên tố.
@het

@bai 14 | tst | IMO 2001, Bài 6 | hợp số
Cho các số nguyên dương $a>b>c>d$ thoả mãn
$$ac+bd=(b+d+a-c)(b+d-a+c).$$
Chứng minh rằng $ab+cd$ không phải số nguyên tố.
@goi Khai triển để được $a^2-ac+c^2=b^2+bd+d^2$.
@goi Tìm một đẳng thức chứa cả ba tích $ab+cd$, $ac+bd$, $ad+bc$.
@goi So sánh $ab+cd>ac+bd>ad+bc$.
@giai
**1. Biến đổi giả thiết.** Vế phải bằng $(b+d)^2-(a-c)^2$ nên giả thiết tương đương
$$a^2-ac+c^2=b^2+bd+d^2. \tag{1}$$

**2. Đẳng thức then chốt.** Ta có
$$(ab+cd)(ad+bc)=ac(b^2+d^2)+bd(a^2+c^2).$$
Gọi $T$ là giá trị chung ở (1): $b^2+d^2=T-bd$, $a^2+c^2=T+ac$. Vậy
$$(ab+cd)(ad+bc)=ac(T-bd)+bd(T+ac)=T(ac+bd). \tag{2}$$

**3. So sánh.** Có $(ab+cd)-(ac+bd)=(a-d)(b-c)>0$ và $(ac+bd)-(ad+bc)=(a-b)(c-d)>0$, tức
$$ab+cd>ac+bd>ad+bc.$$

**4. Kết luận.** Giả sử $ab+cd$ nguyên tố. Vì $0<ac+bd<ab+cd$ nên $(ab+cd,ac+bd)=1$. Từ (2), $ac+bd\mid(ab+cd)(ad+bc)$ nên $ac+bd\mid ad+bc$, vô lí vì $0<ad+bc<ac+bd$.
@het
