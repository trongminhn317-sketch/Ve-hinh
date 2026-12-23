# Định lý Fermat, Euler, Wilson

## Lý thuyết

::: dl [Fermat nhỏ]
Cho $p$ là số nguyên tố.

1. Nếu $p\nmid a$ thì $a^{p-1}\equiv1\pmod p$.
2. Với mọi số nguyên $a$ thì $a^p\equiv a\pmod p$.
:::

::: cm
Nếu $p\nmid a$ thì $a,2a,\dots,(p-1)a$ là hệ thặng dư thu gọn mod $p$, nên tích của chúng đồng dư với $1\cdot2\cdots(p-1)$:
$$a^{p-1}(p-1)!\equiv(p-1)!\pmod p.$$
Vì $(p,(p-1)!)=1$ nên $a^{p-1}\equiv1$. Nhân với $a$ được ý 2, còn khi $p\mid a$ thì ý 2 hiển nhiên.
:::

::: dn [Hàm Euler]
$\varphi(n)$ là số các số nguyên thuộc $\{1,2,\dots,n\}$ nguyên tố cùng nhau với $n$.
:::

::: dl [Euler]
Nếu $(a,n)=1$ thì $a^{\varphi(n)}\equiv1\pmod n$.
:::

::: cm
Gọi $\{y_1,\dots,y_k\}$ là hệ thặng dư thu gọn mod $n$, $k=\varphi(n)$. Hệ $\{ay_1,\dots,ay_k\}$ cũng là hệ thu gọn nên $a^ky_1\cdots y_k\equiv y_1\cdots y_k\pmod n$. Rút gọn cho $y_1\cdots y_k$, vốn nguyên tố cùng nhau với $n$, ta được điều phải chứng minh.
:::

::: dl [Tính chất của hàm Euler]
1. Nếu $(m,n)=1$ thì $\varphi(mn)=\varphi(m)\varphi(n)$.
2. $\varphi(p^k)=p^k-p^{k-1}$. Tổng quát $\varphi(n)=n\displaystyle\prod_{p\mid n}\left(1-\frac1p\right)$.
3. $\displaystyle\sum_{d\mid n}\varphi(d)=n$.
:::

::: cm
1\. Theo định lý Trung Hoa, ánh xạ $x\mapsto(x\bmod m,\ x\bmod n)$ là song ánh từ các số dư mod $mn$ tới các cặp số dư. $(x,mn)=1$ khi và chỉ khi $(x,m)=1$ và $(x,n)=1$, nên số lượng bằng $\varphi(m)\varphi(n)$.

2\. Trong $\{1,\dots,p^k\}$ có $p^{k-1}$ bội của $p$. Công thức tổng quát suy từ 1.

3\. Xếp các số $x\in\{1,\dots,n\}$ theo $g=(x,n)$. Với $g$ cho trước, viết $x=gy$ thì $(y,\frac ng)=1$, $y\le\frac ng$, có $\varphi\left(\frac ng\right)$ số. Cộng theo mọi ước $g$ được $n=\sum_{g\mid n}\varphi\left(\frac ng\right)=\sum_{d\mid n}\varphi(d)$.
:::

::: dl [Wilson]
Số nguyên $p>1$ là số nguyên tố khi và chỉ khi $(p-1)!\equiv-1\pmod p$.
:::

::: cm
Nếu $p$ nguyên tố, ghép mỗi số $a\in\{1,\dots,p-1\}$ với nghịch đảo của nó. $a=a^{-1}$ khi và chỉ khi $p\mid(a-1)(a+1)$, tức $a=1$ hoặc $a=p-1$. Các số còn lại chia thành cặp có tích bằng $1$ nên $(p-1)!\equiv1\cdot(p-1)=-1$.

Nếu $p$ là hợp số, $p$ có ước $d$ với $1<d<p$. Khi đó $d\mid(p-1)!$ nên $d\nmid(p-1)!+1$, do đó $p\nmid(p-1)!+1$.
:::

::: bd [Ước nguyên tố của tổng hai bình phương]
Cho $p$ là số nguyên tố dạng $4k+3$. Nếu $p\mid a^2+b^2$ thì $p\mid a$ và $p\mid b$.
:::

::: cm
Giả sử $p\nmid a$, khi đó $p\nmid b$. Từ $a^2\equiv-b^2$, nâng lên luỹ thừa $\dfrac{p-1}2=2k+1$ (lẻ):
$$a^{p-1}\equiv-b^{p-1}\pmod p.$$
Theo Fermat, $1\equiv-1\pmod p$, vô lí vì $p>2$.
:::

::: bd [Căn bậc hai của $-1$]
Với $p$ nguyên tố lẻ, phương trình $x^2\equiv-1\pmod p$ có nghiệm khi và chỉ khi $p\equiv1\pmod4$.
:::

::: cm
Nếu có nghiệm thì $p\mid x^2+1^2$, theo bổ đề trên $p\not\equiv3\pmod4$. Nếu $p=4k+1$, trong $(p-1)!$ thay $p-i\equiv-i$ với $i=1,\dots,2k$:
$$-1\equiv(p-1)!\equiv(-1)^{2k}\big((2k)!\big)^2=\big((2k)!\big)^2\pmod p,$$
vậy $x=(2k)!$ là nghiệm.
:::

::: cy
Khi gặp $a^n$ theo mod $p$: đổi số mũ theo mod $p-1$. Khi gặp $a^n$ theo mod $m$ bất kì với $(a,m)=1$: đổi số mũ theo mod $\varphi(m)$. Tháp luỹ thừa thì đi từ trên xuống: muốn biết $a^{b^c}$ theo mod $m$ phải biết $b^c$ theo mod $\varphi(m)$.
:::

## Ví dụ

::: vd
Tìm hai chữ số tận cùng của $7^{7^7}$.
:::
::: lg
**1. Chu kì của $7^n$ theo mod 100.** $7^2=49$, $7^4=2401\equiv1\pmod{100}$. Vậy chỉ cần $7^7$ theo mod $4$.

**2. Tính số mũ.** $7^7\equiv(-1)^7=-1\equiv3\pmod4$.

**3. Kết luận.** $7^{7^7}\equiv7^3=343\equiv43\pmod{100}$.

**Đáp số:** $43$.
:::

::: vd [IMO 2005, Bài 4]
Xét dãy $a_n=2^n+3^n+6^n-1$, $n=1,2,\dots$ Tìm tất cả các số nguyên dương nguyên tố cùng nhau với mọi số hạng của dãy.
:::
::: lg
**1. Ý tưởng.** Ta chứng minh mọi số nguyên tố $p$ đều là ước của một số hạng nào đó. Khi đó chỉ có số $1$ thoả mãn.

**2. $p=2$ và $p=3$.** $a_2=4+9+36-1=48$ chia hết cho cả $2$ và $3$.

**3. $p\ge5$.** Chọn $n=p-2$. Theo Fermat, $2^{p-1}\equiv3^{p-1}\equiv6^{p-1}\equiv1\pmod p$ nên
$$6a_{p-2}=3\cdot2^{p-1}+2\cdot3^{p-1}+6^{p-1}-6\equiv3+2+1-6=0\pmod p.$$
Vì $(6,p)=1$ nên $p\mid a_{p-2}$.

**Đáp số:** chỉ có số $1$.
:::

::: vd
Chứng minh rằng $561\mid a^{561}-a$ với mọi số nguyên $a$, dù $561$ là hợp số.
:::
::: lg
**1. Phân tích.** $561=3\cdot11\cdot17$ và $560$ chia hết cho $2$, $10$, $16$.

**2. Xét từng số nguyên tố.** Với $p\in\{3,11,17\}$: nếu $p\mid a$ thì $p\mid a^{561}-a$. Nếu $p\nmid a$ thì $a^{p-1}\equiv1$, mà $p-1\mid560$ nên $a^{560}\equiv1$, $a^{561}\equiv a\pmod p$.

**3. Kết luận.** Ba số $3,11,17$ đôi một nguyên tố cùng nhau nên $561\mid a^{561}-a$.

Số như vậy gọi là *số Carmichael*: chiều ngược của định lý Fermat không đúng.
:::

::: vd
Tìm tất cả các số nguyên $x,y$ thoả mãn $x^2+5=y^3$.
:::
::: lg
**1. Tính chẵn lẻ.** Nếu $x$ lẻ thì $y^3=x^2+5\equiv6\pmod8$, nhưng khi đó $y$ chẵn nên $8\mid y^3$, vô lí. Vậy $x$ chẵn, $y$ lẻ và $y^3\equiv5\equiv1\pmod4$, suy ra $y\equiv1\pmod4$.

**2. Phân tích.** $x^2+4=y^3-1=(y-1)(y^2+y+1)$, với $y^2+y+1\equiv3\pmod4$ và dương.

**3. Mâu thuẫn.** $y^2+y+1$ có ước nguyên tố $p\equiv3\pmod4$. Khi đó $p\mid x^2+2^2$, suy ra $p\mid2$, vô lí.

**Đáp số:** phương trình không có nghiệm nguyên.
:::

@bai 1 | dt | | Euler
Tìm hai chữ số tận cùng của $17^{2026}$.
@goi $\varphi(100)=40$.
@giai
**1. Hạ số mũ.** $(17,100)=1$, $\varphi(100)=40$, $2026=40\cdot50+26$ nên $17^{2026}\equiv17^{26}\pmod{100}$.

**2. Tính dần.** $17^2=289\equiv89\equiv-11$; $17^4\equiv121\equiv21$; $17^8\equiv441\equiv41$; $17^{16}\equiv1681\equiv81$. Vậy $17^{24}=17^{16}\cdot17^8\equiv81\cdot41=3321\equiv21$ và $17^{26}\equiv21\cdot(-11)=-231\equiv69$.
@dap $69$.
@het

@bai 2 | dt | | Fermat
Chứng minh rằng $42\mid n^7-n$ với mọi số nguyên $n$.
@goi $42=2\cdot3\cdot7$.
@giai
**1. Chia hết cho 7.** Theo Fermat, $n^7\equiv n\pmod7$.

**2. Chia hết cho 2 và 3.** $n^7-n=n(n^6-1)$ chia hết cho $n(n^2-1)=(n-1)n(n+1)$, tích ba số nguyên liên tiếp, chia hết cho $6$.

**3. Kết luận.** $(6,7)=1$ nên $42\mid n^7-n$.
@het

@bai 3 | dt+ | | Fermat
Tìm số nguyên dương lớn nhất $m$ sao cho $m\mid n^{13}-n$ với mọi số nguyên $n$.
@goi Số nguyên tố $p$ thoả mãn $p-1\mid12$ thì sao?
@goi Có thể $p^2\mid m$ không? Thử $n=p$.
@giai
**1. $m$ không chia hết cho bình phương số nguyên tố.** Nếu $p^2\mid m$, lấy $n=p$: $p^{13}-p=p(p^{12}-1)$ chỉ chia hết cho $p$, vô lí. Vậy $m$ là tích các số nguyên tố phân biệt.

**2. Tìm các số nguyên tố.** Nếu $p-1\mid12$ thì $n^{13}\equiv n\pmod p$ với mọi $n$ (theo Fermat). Các $p$ đó là $2,3,5,7,13$.

**3. Không còn số nguyên tố khác.** Với $n=2$: $2^{13}-2=8190=2\cdot3^2\cdot5\cdot7\cdot13$, các ước nguyên tố chỉ có $2,3,5,7,13$.

**4. Kết luận.** $m=2\cdot3\cdot5\cdot7\cdot13=2730$.
@dap $m=2730$.
@het

@bai 4 | dt+ | | Fermat
Cho $p>5$ là số nguyên tố. Chứng minh rằng số $\underbrace{11\ldots1}_{p-1}$ chia hết cho $p$.
@goi Viết số đó dưới dạng $\dfrac{10^{p-1}-1}9$.
@giai
**1. Viết lại.** $N=\underbrace{11\ldots1}_{p-1}=\dfrac{10^{p-1}-1}9$, tức $9N=10^{p-1}-1$.

**2. Kết luận.** $p\nmid10$ nên theo Fermat $p\mid10^{p-1}-1=9N$. Vì $(p,9)=1$ nên $p\mid N$.
@het

@bai 5 | tinh | | số nguyên tố dạng $4k+3$
Tìm tất cả các số nguyên $x,y,z$ thoả mãn $x^2+y^2=3z^2$.
@goi Dùng bổ đề về ước nguyên tố dạng $4k+3$.
@goi Lùi vô hạn: chia cả ba số cho $3$.
@giai
**1. Chia hết cho 3.** $3\mid x^2+y^2$, mà $3\equiv3\pmod4$ nên $3\mid x$ và $3\mid y$. Khi đó $9\mid3z^2$, suy ra $3\mid z$.

**2. Lùi vô hạn.** Đặt $x=3x_1,y=3y_1,z=3z_1$ thì $x_1^2+y_1^2=3z_1^2$. Lặp lại, $x,y,z$ chia hết cho $3^k$ với mọi $k$. Vậy $x=y=z=0$.

**Thử lại.** Đúng.
@dap $x=y=z=0$.
@het

@bai 6 | tinh | | tổng các số nguyên tố cùng nhau
Cho $n>1$. Chứng minh rằng tổng các số nguyên dương nhỏ hơn $n$ và nguyên tố cùng nhau với $n$ bằng $\dfrac{n\varphi(n)}2$.
@goi Ghép $k$ với $n-k$.
@giai
**1. Ghép cặp.** $(k,n)=1$ khi và chỉ khi $(n-k,n)=1$. Vậy ánh xạ $k\mapsto n-k$ là song ánh từ tập $A$ các số cần xét vào chính nó.

**2. Tính tổng.** Gọi tổng là $S$. Khi đó
$$2S=\sum_{k\in A}\big(k+(n-k)\big)=n\varphi(n).$$
Vậy $S=\dfrac{n\varphi(n)}2$.
@het

@bai 7 | tinh | | hàm Euler
Tìm tất cả các số nguyên dương $n$ sao cho $\varphi(n)\mid n$.
@goi Viết $\dfrac n{\varphi(n)}=\prod\dfrac p{p-1}$. Đếm số mũ của $2$ ở tử và ở mẫu.
@giai
**1. Viết thương.** $\dfrac n{\varphi(n)}=\prod_{p\mid n}\dfrac p{p-1}=k$ nguyên dương. $n=1$ thoả mãn. Xét $n>1$.

**2. Đếm số mũ của 2.** $\prod p=k\prod(p-1)$. Vế trái là tích các số nguyên tố phân biệt nên chia hết cho $2$ nhiều nhất một lần. Mỗi ước nguyên tố lẻ $p$ góp một thừa số chẵn $p-1$ ở vế phải, nên $n$ có nhiều nhất một ước nguyên tố lẻ.

**3. $n$ chẵn.** Nếu $n>1$ lẻ thì $\dfrac p{p-1}$ nguyên với $p$ lẻ, vô lí. Vậy $2\mid n$.

**4. Tìm $p$ lẻ.** Nếu $n=2^a$: thương bằng $2$, đúng. Nếu $n=2^ap^b$: $\dfrac{2p}{p-1}=2+\dfrac2{p-1}$ nguyên nên $p=3$, thương bằng $3$.
@dap $n=1$, $n=2^a$ ($a\ge1$), $n=2^a3^b$ ($a,b\ge1$).
@het

@bai 8 | tinh+ | | số giả nguyên tố
Chứng minh rằng có vô hạn hợp số $n$ sao cho $n\mid2^n-2$.
@goi Bắt đầu với $341=11\cdot31$.
@goi Nếu $n$ là hợp số lẻ thoả mãn thì $2^n-1$ cũng vậy.
@giai
**1. Số đầu tiên.** $341=11\cdot31$ và $2^{10}-1=1023=3\cdot341$. Vậy $2^{340}\equiv1\pmod{341}$ và $341\mid2^{341}-2$.

**2. Tạo số mới.** Giả sử $n$ là hợp số lẻ, $n\mid2^n-2$. Đặt $N=2^n-1$, lẻ và lớn hơn $n$. $N$ là hợp số vì $n$ là hợp số. Có $N-1=2^n-2=nk$ nên
$$2^{N-1}-1=(2^n)^k-1\ \vdots\ 2^n-1=N.$$
Vậy $N\mid2^N-2$.

**3. Kết luận.** Lặp lại từ $341$ được dãy tăng vô hạn các hợp số thoả mãn.
@het

@bai 9 | tinh+ | | Fermat, chọn số mũ
Cho $p$ là số nguyên tố lẻ. Chứng minh rằng tồn tại vô hạn số nguyên dương $n$ sao cho $p\mid n\cdot2^n+1$.
@goi Chọn $n$ theo mod $p$ và theo mod $p-1$ một cách độc lập.
@giai
**1. Hai điều kiện.** Nếu $n\equiv0\pmod{p-1}$ thì $2^n\equiv1\pmod p$. Khi đó cần thêm $n\equiv-1\pmod p$.

**2. Dùng định lý Trung Hoa.** Vì $(p,p-1)=1$ nên hệ $n\equiv0\pmod{p-1}$, $n\equiv-1\pmod p$ có vô hạn nghiệm nguyên dương, ví dụ $n=(p-1)(kp+1)$ với $k\ge0$.

**Thử lại.** $n=(p-1)(kp+1)\equiv-1\pmod p$ và $2^n\equiv1$, nên $n\cdot2^n+1\equiv-1+1=0$.
@het

@bai 10 | de | IMO 1971, Bài 3 | Euler, dãy số
Chứng minh rằng dãy $2^n-3$ ($n=2,3,4,\dots$) chứa một dãy con vô hạn gồm các số đôi một nguyên tố cùng nhau.
@goi Xây dựng dần: đã có $a_1,\dots,a_k$ đôi một nguyên tố cùng nhau, tìm số tiếp theo nguyên tố cùng nhau với tích của chúng.
@goi Đặt $P=a_1\cdots a_k$ (lẻ). Chọn $n$ để $2^n\equiv1\pmod P$ thì $2^n-3\equiv-2$.
@giai
**1. Bắt đầu.** Lấy $a_1=2^3-3=5$.

**2. Thêm một số.** Giả sử đã có $a_1,\dots,a_k$ đôi một nguyên tố cùng nhau thuộc dãy. Đặt $P=a_1a_2\cdots a_k$, $P$ lẻ. Lấy $n=t\varphi(P)$ với $t$ đủ lớn để $2^n-3>P$. Theo Euler $2^n\equiv1\pmod P$ nên
$$a_{k+1}=2^n-3\equiv-2\pmod P.$$
Ước chung của $a_{k+1}$ và $P$ chia hết $2$, mà $P$ lẻ nên bằng $1$.

**3. Kết luận.** Lặp lại vô hạn lần được dãy con cần tìm.
@het

@bai 11 | tinh+ | | Wilson
Cho $p$ là số nguyên tố và $0\le k\le p-1$. Chứng minh rằng
$$k!\,(p-1-k)!\equiv(-1)^{k+1}\pmod p.$$
@goi Trong $(p-1)!$, viết các thừa số $p-1,p-2,\dots,p-k$ theo mod $p$.
@giai
**1. Tách giai thừa.** $(p-1)!=(p-1-k)!\cdot(p-k)(p-k+1)\cdots(p-1)$.

**2. Đổi dấu.** $p-i\equiv-i\pmod p$ với $i=1,\dots,k$ nên $(p-k)\cdots(p-1)\equiv(-1)^kk!$.

**3. Kết luận.** Theo Wilson, $-1\equiv(-1)^kk!(p-1-k)!$. Nhân hai vế với $(-1)^k$ được điều phải chứng minh.
@het

@bai 12 | tb | | Wolstenholme
Cho $p>3$ là số nguyên tố. Viết $1+\dfrac12+\dfrac13+\dots+\dfrac1{p-1}=\dfrac ab$ với $a,b$ nguyên dương nguyên tố cùng nhau. Chứng minh rằng $p^2\mid a$.
@goi Ghép $\dfrac1k+\dfrac1{p-k}$ để tách ra một thừa số $p$.
@goi Còn phải chứng minh $\sum\dfrac{1}{k(p-k)}\equiv-\sum k^{-2}\equiv0\pmod p$.
@goi Khi $k$ chạy qua $1,\dots,p-1$ thì $k^{-1}$ cũng chạy qua $1,\dots,p-1$.
@giai
**1. Ghép cặp.** Gọi tổng là $H$. Có
$$2H=\sum_{k=1}^{p-1}\left(\frac1k+\frac1{p-k}\right)=p\sum_{k=1}^{p-1}\frac1{k(p-k)}. \tag{1}$$

**2. Đưa về số nguyên.** Đặt $M=\big((p-1)!\big)^2$, $p\nmid M$. Số $T=\sum_{k=1}^{p-1}\dfrac M{k(p-k)}$ nguyên vì $k(p-k)\mid M$. Theo mod $p$, $\dfrac M{k(p-k)}\equiv M\cdot(-k^2)^{-1}$, nên
$$T\equiv-M\sum_{k=1}^{p-1}(k^{-1})^2\pmod p.$$

**3. Tổng bình phương nghịch đảo.** Khi $k$ chạy qua $1,\dots,p-1$ thì $k^{-1}$ cũng chạy qua tất cả các số dư đó, nên
$$\sum(k^{-1})^2\equiv\sum_{k=1}^{p-1}k^2=\frac{(p-1)p(2p-1)}6\equiv0\pmod p,$$
vì $p>3$ nên $(6,p)=1$. Vậy $p\mid T$.

**4. Kết luận.** Từ (1), $2MH=pT$ chia hết cho $p^2$. Mà $2MH=\dfrac{2Ma}b$ nên $p^2\mid2Ma$ (vì $2Ma=b\cdot pT$). Do $(2M,p)=1$, $p^2\mid a$.
@het

@bai 13 | tb | | Fermat, đếm nghiệm
Cho $p$ là số nguyên tố dạng $3k+2$. Chứng minh rằng với mọi số nguyên $a$, phương trình $x^3\equiv a\pmod p$ có đúng một nghiệm theo mod $p$. Từ đó tìm số các cặp $(x,y)$ với $0\le x,y\le p-1$ sao cho $p\mid y^2-x^3-1$.
@goi Chứng minh $x\mapsto x^3$ là đơn ánh trên các số dư mod $p$. Từ $x^3\equiv y^3$, nâng lên luỹ thừa $k$.
@goi Với mỗi $y$ có bao nhiêu $x$?
@giai
**1. Đơn ánh.** Giả sử $x^3\equiv y^3\pmod p$. Nếu $p\mid x$ thì $p\mid y$. Nếu $p\nmid x$, $p\nmid y$: nâng lên luỹ thừa $k$ được $x^{3k}\equiv y^{3k}$, tức $x^{p-2}\equiv y^{p-2}$. Theo Fermat $x^{p-1}\equiv y^{p-1}\equiv1$, nhân vế đầu: $x\cdot x^{p-2}\equiv1$ và $y\cdot y^{p-2}\equiv1$, nên $x\equiv(x^{p-2})^{-1}\equiv(y^{p-2})^{-1}\equiv y$.

**2. Song ánh.** Ánh xạ $x\mapsto x^3$ từ $p$ số dư vào $p$ số dư là đơn ánh nên là song ánh. Vậy $x^3\equiv a$ có đúng một nghiệm.

**3. Đếm cặp.** Với mỗi $y$ trong $p$ giá trị, phương trình $x^3\equiv y^2-1$ có đúng một nghiệm $x$. Vậy có $p$ cặp.
@dap Có $p$ cặp.
@het

@bai 14 | kho | Định lý Erdős–Ginzburg–Ziv | Fermat, đếm
Chứng minh rằng trong $2n-1$ số nguyên bất kì luôn chọn được $n$ số có tổng chia hết cho $n$.
@goi Bước 1: nếu đúng với $m$ và với $n$ thì đúng với $mn$. Chọn dần từng nhóm $m$ số.
@goi Bước 2: với $n=p$ nguyên tố, giả sử không có nhóm nào. Khi đó $S^{p-1}\equiv1$ với mọi tổng $S$ của $p$ số.
@goi Cộng $S^{p-1}$ theo mọi cách chọn. Mỗi đơn thức xuất hiện bao nhiêu lần?
@giai
**1. Tính nhân.** Giả sử khẳng định đúng với $m$ và $n$. Cho $2mn-1$ số. Khi còn ít nhất $2m-1$ số thì còn chọn được $m$ số có tổng chia hết cho $m$; bỏ nhóm đó ra rồi tiếp tục. Sau khi chọn $2n-2$ nhóm vẫn còn $2mn-1-m(2n-2)=2m-1$ số, nên chọn được ít nhất $2n-1$ nhóm, tổng lần lượt là $mb_1,\dots,mb_{2n-1}$. Trong $b_1,\dots,b_{2n-1}$ có $n$ số có tổng chia hết cho $n$. Gộp $n$ nhóm tương ứng được $mn$ số có tổng chia hết cho $mn$. Vậy chỉ cần chứng minh với $n=p$ nguyên tố.

**2. Phản chứng với $n=p$.** Cho các số $a_1,\dots,a_{2p-1}$ và giả sử không có $p$ số nào có tổng chia hết cho $p$. Theo Fermat, với mọi tập $I$ gồm $p$ chỉ số, $S_I=\sum_{i\in I}a_i$ thoả mãn $S_I^{p-1}\equiv1$. Vậy
$$\sum_IS_I^{p-1}\equiv\binom{2p-1}p\pmod p. \tag{1}$$
Có $\dbinom{2p-1}p=\dfrac{(2p-1)(2p-2)\cdots(p+1)}{(p-1)!}\equiv1\pmod p$, vì theo mod $p$ tử số đồng dư $(p-1)!$.

**3. Tính vế trái.** Khai triển $S_I^{p-1}$, mỗi đơn thức chứa đúng $j$ biến khác nhau với $1\le j\le p-1$. Đơn thức đó xuất hiện trong $S_I^{p-1}$ với cùng một hệ số cho mọi $I$ chứa $j$ biến ấy, số tập $I$ như vậy là
$$\binom{2p-1-j}{p-j}=\frac{(2p-1-j)(2p-2-j)\cdots p}{(p-j)!}.$$
Tử số chứa thừa số $p$, mẫu không chia hết cho $p$, nên số này chia hết cho $p$. Vậy vế trái (1) đồng dư $0$, mâu thuẫn với vế phải đồng dư $1$.
@het
