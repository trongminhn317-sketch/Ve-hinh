# Cấp của một số và căn nguyên thuỷ

## Lý thuyết

::: dn
Cho $(a,n)=1$, $n>1$. **Cấp** của $a$ theo mod $n$ là số nguyên dương $h$ nhỏ nhất sao cho $a^h\equiv1\pmod n$, kí hiệu $h=\operatorname{ord}_n(a)$. Theo định lý Euler, cấp luôn tồn tại.
:::

::: dl [Tính chất cơ bản]
Cho $h=\operatorname{ord}_n(a)$.

1. $a^x\equiv1\pmod n$ khi và chỉ khi $h\mid x$. Đặc biệt $h\mid\varphi(n)$; khi $n=p$ nguyên tố thì $h\mid p-1$.
2. $a^x\equiv a^y\pmod n$ khi và chỉ khi $x\equiv y\pmod h$.
3. $\operatorname{ord}_n(a^k)=\dfrac h{(h,k)}$.
4. Nếu $\operatorname{ord}_n(a)=h$, $\operatorname{ord}_n(b)=g$ và $(h,g)=1$ thì $\operatorname{ord}_n(ab)=hg$.
:::

::: cm
1\. Chia $x=hq+r$, $0\le r<h$: $a^x=(a^h)^qa^r\equiv a^r$. Do $h$ nhỏ nhất nên $a^r\equiv1$ khi và chỉ khi $r=0$.

2\. Giả sử $x\ge y$. Vì $(a,n)=1$, $a^x\equiv a^y$ tương đương $a^{x-y}\equiv1$, tức $h\mid x-y$.

3\. $(a^k)^t\equiv1$ khi và chỉ khi $h\mid kt$, tức $\dfrac h{(h,k)}\mid\dfrac k{(h,k)}t$, tương đương $\dfrac h{(h,k)}\mid t$.

4\. Gọi $t=\operatorname{ord}_n(ab)$. Rõ ràng $(ab)^{hg}\equiv1$ nên $t\mid hg$. Từ $(ab)^t\equiv1$, nâng lên luỹ thừa $h$: $b^{th}\equiv1$, nên $g\mid th$, do $(g,h)=1$ nên $g\mid t$. Tương tự $h\mid t$. Vậy $hg\mid t$.
:::

::: cy
Ba thao tác quen tay với cấp:

- Có $p\mid a^n-1$: gọi $h=\operatorname{ord}_p(a)$ thì $h\mid n$ và $h\mid p-1$, tức $h\mid(n,p-1)$.
- Có $p\mid a^n+1$, $p>2$: $h\mid2n$ nhưng $h\nmid n$. Vậy $h$ chia hết cho luỹ thừa của $2$ lớn hơn luỹ thừa của $2$ trong $n$ đúng một bậc.
- Bài có $n\mid a^n\pm1$: lấy $p$ là **ước nguyên tố nhỏ nhất** của $n$, khi đó $(n,p-1)=1$.
:::

::: bd [Ước nguyên tố của $a^q-1$]
Cho $q$ nguyên tố và $p$ là ước nguyên tố của $a^q-1$. Khi đó $p\mid a-1$ hoặc $p\equiv1\pmod q$.
:::

::: cm
$h=\operatorname{ord}_p(a)$ là ước của $q$ nên $h=1$, tức $p\mid a-1$, hoặc $h=q$, khi đó $q\mid p-1$.
:::

::: dn
Nếu $\operatorname{ord}_n(g)=\varphi(n)$ thì $g$ gọi là **căn nguyên thuỷ** theo mod $n$. Khi đó $\{1,g,g^2,\dots,g^{\varphi(n)-1}\}$ là hệ thặng dư thu gọn mod $n$.
:::

::: bd [Lagrange]
Cho $p$ nguyên tố và $P(x)$ là đa thức bậc $d\ge0$ hệ số nguyên có hệ số cao nhất không chia hết cho $p$. Phương trình $P(x)\equiv0\pmod p$ có không quá $d$ nghiệm phân biệt theo mod $p$.
:::

::: cm
Quy nạp theo $d$. $d=0$: không có nghiệm. Với $d\ge1$, nếu có nghiệm $x_0$ thì $P(x)-P(x_0)=(x-x_0)Q(x)$ với $Q$ bậc $d-1$, cùng hệ số cao nhất. Nghiệm $x\not\equiv x_0$ phải là nghiệm của $Q$ (vì $p$ nguyên tố), có không quá $d-1$ nghiệm.
:::

::: dl [Tồn tại căn nguyên thuỷ mod $p$]
Với mọi số nguyên tố $p$ tồn tại căn nguyên thuỷ mod $p$. Chính xác hơn, với mỗi ước $d$ của $p-1$ có đúng $\varphi(d)$ số dư có cấp $d$.
:::

::: cm
Gọi $\psi(d)$ là số các số dư có cấp $d$. Nếu có $a$ cấp $d$ thì $1,a,\dots,a^{d-1}$ là $d$ nghiệm phân biệt của $x^d\equiv1$, theo Lagrange đó là tất cả các nghiệm. Mọi số cấp $d$ đều là nghiệm nên có dạng $a^k$, và $a^k$ có cấp $d$ khi và chỉ khi $(k,d)=1$. Vậy $\psi(d)=0$ hoặc $\psi(d)=\varphi(d)$.

Mỗi số dư khác $0$ có một cấp là ước của $p-1$ nên $\sum_{d\mid p-1}\psi(d)=p-1=\sum_{d\mid p-1}\varphi(d)$. Vì $\psi(d)\le\varphi(d)$ nên dấu bằng xảy ra với mọi $d$. Lấy $d=p-1$ ta có $\varphi(p-1)\ge1$ căn nguyên thuỷ.
:::

::: dl
Căn nguyên thuỷ mod $n$ ($n>1$) tồn tại khi và chỉ khi $n\in\{2,4,p^k,2p^k\}$ với $p$ nguyên tố lẻ, $k\ge1$.
:::

Định lý cuối dùng mà không chứng minh trong sách này. Trong phần bài tập chỉ cần trường hợp $n=p$.

## Ví dụ

::: vd
Tìm tất cả các số nguyên dương $n$ sao cho $37\mid2^n+1$.
:::
::: lg
**1. Tính cấp của 2 theo mod 37.** Cấp $h$ là ước của $36$. Tính: $2^4=16$, $2^6=64\equiv27\equiv-10$, $2^9=512\equiv512-481=31\equiv-6$, $2^{12}\equiv100\equiv26$, $2^{18}\equiv36\equiv-1$. Vậy $h\nmid18$, $h\nmid12$. Các ước của $36$ không chia hết $18$ và không chia hết $12$ chỉ có $36$. Do đó $h=36$.

**2. Tìm $n$.** $2^n\equiv-1\equiv2^{18}\pmod{37}$ khi và chỉ khi $n\equiv18\pmod{36}$.

**Đáp số:** $n=36k+18$ với $k\ge0$.
:::

::: vd
Cho $n\ge1$. Chứng minh rằng mọi ước nguyên tố của số Fermat $F_n=2^{2^n}+1$ có dạng $k\cdot2^{n+1}+1$.
:::
::: lg
**1. Tính cấp của 2.** Gọi $p$ là ước nguyên tố của $F_n$, $p$ lẻ. $2^{2^n}\equiv-1$ nên $2^{2^{n+1}}\equiv1\pmod p$. Vậy cấp $h$ của $2$ chia hết $2^{n+1}$ nhưng không chia hết $2^n$, do đó $h=2^{n+1}$.

**2. Kết luận.** $h\mid p-1$ nên $p=k\cdot2^{n+1}+1$.
:::

::: vd
Cho $a\ge2$, $n\ge1$. Chứng minh rằng $n\mid\varphi(a^n-1)$.
:::
::: lg
**1. Trường hợp $a^n-1=1$.** Khi đó $a=2,n=1$, hiển nhiên đúng.

**2. Tính cấp của $a$ theo mod $a^n-1$.** Đặt $m=a^n-1>1$, $(a,m)=1$. Có $a^n\equiv1\pmod m$. Với $0<k<n$ thì $0<a^k-1<m$ nên $a^k\not\equiv1$. Vậy $\operatorname{ord}_m(a)=n$.

**3. Kết luận.** Cấp chia hết $\varphi(m)$ nên $n\mid\varphi(a^n-1)$.
:::

::: vd
Tìm tất cả các số nguyên dương lẻ $n$ sao cho $n\mid3^n+1$.
:::
::: lg
**1. Lấy ước nguyên tố nhỏ nhất.** Giả sử $n>1$, gọi $p$ là ước nguyên tố nhỏ nhất của $n$. $p$ lẻ và $p\ne3$ (vì $3\nmid3^n+1$).

**2. Tính cấp.** $3^{2n}\equiv1\pmod p$ nên $h=\operatorname{ord}_p(3)$ là ước của $(2n,p-1)$. Các ước nguyên tố của $n$ đều không nhỏ hơn $p$ nên $(n,p-1)=1$, suy ra $(2n,p-1)\mid 2$. Vậy $h\mid2$ và $p\mid3^2-1=8$, vô lí vì $p$ lẻ.

**3. Kết luận.** $n=1$, thử lại $1\mid4$ đúng.

**Đáp số:** $n=1$.
:::

@bai 1 | dt | | tính cấp
Tính cấp của $3$ theo mod $7$, của $2$ theo mod $11$, của $2$ theo mod $17$ và của $3$ theo mod $100$.
@goi Cấp là ước của $\varphi(n)$, nên chỉ cần thử các ước đó.
@giai
**1. $\operatorname{ord}_7(3)$.** Là ước của $6$. $3^2=9\equiv2$, $3^3\equiv6\equiv-1$. Vậy cấp là $6$.

**2. $\operatorname{ord}_{11}(2)$.** Là ước của $10$. $2^2=4$, $2^5=32\equiv-1$. Vậy cấp là $10$.

**3. $\operatorname{ord}_{17}(2)$.** Là ước của $16$. $2^4=16\equiv-1$, $2^8\equiv1$. Vậy cấp là $8$.

**4. $\operatorname{ord}_{100}(3)$.** Là ước của $40$. $3^4=81$, $3^5=243\equiv43$, $3^{10}\equiv43^2=1849\equiv49$, $3^{20}\equiv49^2=2401\equiv1$. Cấp là ước của $20$, không chia hết $10$ và không chia hết $4$. Các ước của $20$ là $1,2,4,5,10,20$, nên cấp là $20$.
@dap $6;\ 10;\ 8;\ 20$.
@het

@bai 2 | dt+ | IMO 1964, Bài 1 | cấp
a) Tìm tất cả các số nguyên dương $n$ sao cho $7\mid2^n-1$.

b) Chứng minh rằng không có số nguyên dương $n$ nào để $7\mid2^n+1$.
@goi Cấp của $2$ theo mod $7$ là bao nhiêu?
@giai
**1. Cấp của 2.** $2^1=2$, $2^2=4$, $2^3=8\equiv1\pmod7$. Vậy cấp là $3$.

**2. Phần a.** $7\mid2^n-1$ khi và chỉ khi $3\mid n$.

**3. Phần b.** $2^n$ theo mod $7$ chỉ nhận $1,2,4$, không nhận $-1\equiv6$. Vậy không có $n$.
@dap a) $n$ là bội của $3$.
@het

@bai 3 | dt+ | | cấp, số thập phân
Cho số nguyên tố $p\ne2,5$. Chứng minh rằng $\dfrac1p$ viết được dưới dạng số thập phân tuần hoàn ngay sau dấu phẩy, với chu kì ngắn nhất có độ dài bằng cấp của $10$ theo mod $p$. Tìm độ dài chu kì của $\dfrac17$, $\dfrac1{13}$, $\dfrac1{37}$.
@goi $\dfrac1p=0,(c_1c_2\ldots c_k)$ tương đương $\dfrac1p=\dfrac C{10^k-1}$ với $C=\overline{c_1c_2\ldots c_k}$.
@giai
**1. Viết lại điều kiện.** $\dfrac1p=0,(c_1\ldots c_k)$ khi và chỉ khi $\dfrac1p=\dfrac C{10^k-1}$ với $C=\overline{c_1\ldots c_k}$, tức $10^k-1=pC$.

**2. Độ dài chu kì.** Nếu có cách viết với chu kì $k$ thì $p\mid10^k-1$, nên $k$ là bội của $h=\operatorname{ord}_p(10)$. Ngược lại với $k=h$, số $C=\dfrac{10^h-1}p$ nguyên dương, nhỏ hơn $10^h-1$ nên viết được bằng $h$ chữ số (thêm số $0$ ở đầu nếu cần) và cho chu kì độ dài $h$. Vậy chu kì ngắn nhất là $h$.

**3. Tính.** Mod $7$: $10\equiv3$ có cấp $6$. Mod $13$: $10\equiv-3$, $(-3)^2=9$, $(-3)^3=-27\equiv-1$, cấp $6$. Mod $37$: $10^3-1=999=27\cdot37$, $10\not\equiv1$, cấp $3$.

**Thử lại.** $\dfrac17=0,(142857)$; $\dfrac1{13}=0,(076923)$; $\dfrac1{37}=0,(027)$.
@dap $6;\ 6;\ 3$.
@het

@bai 4 | tinh | | căn nguyên thuỷ
Tìm tất cả các căn nguyên thuỷ mod $11$ và giải phương trình $x^4\equiv5\pmod{11}$.
@goi $2$ là căn nguyên thuỷ mod $11$. Khi nào $2^k$ cũng là căn nguyên thuỷ?
@goi Viết $x\equiv2^y$, $5\equiv2^?$ rồi giải phương trình theo số mũ.
@giai
**1. Bảng luỹ thừa của 2.** $2^1,\dots,2^{10}$ theo mod $11$ lần lượt là $2,4,8,5,10,9,7,3,6,1$. Vậy $2$ là căn nguyên thuỷ.

**2. Tất cả căn nguyên thuỷ.** $2^k$ có cấp $\dfrac{10}{(10,k)}$, bằng $10$ khi $(k,10)=1$, tức $k\in\{1,3,7,9\}$: được $2,8,7,6$.

**3. Giải $x^4\equiv5$.** Đặt $x\equiv2^y$. $2^{4y}\equiv2^4$ khi và chỉ khi $4y\equiv4\pmod{10}$, tức $2y\equiv2\pmod5$, $y\equiv1\pmod5$. Vậy $y\in\{1,6\}$, $x\equiv2$ hoặc $x\equiv9$.

**Thử lại.** $2^4=16\equiv5$; $9^4\equiv(-2)^4=16\equiv5$.
@dap Căn nguyên thuỷ: $2,6,7,8$. Nghiệm: $x\equiv2,9\pmod{11}$.
@het

@bai 5 | tinh | | tổng luỹ thừa
Cho $p$ nguyên tố và $k$ nguyên dương. Đặt $S_k=1^k+2^k+\dots+(p-1)^k$. Chứng minh rằng $S_k\equiv-1\pmod p$ nếu $p-1\mid k$ và $S_k\equiv0\pmod p$ nếu $p-1\nmid k$.
@goi Gọi $g$ là căn nguyên thuỷ. So sánh $S_k$ với $g^kS_k$.
@giai
**1. Trường hợp $p-1\mid k$.** Theo Fermat mỗi hạng tử đồng dư $1$, nên $S_k\equiv p-1\equiv-1$.

**2. Trường hợp $p-1\nmid k$.** Gọi $g$ là căn nguyên thuỷ mod $p$. Các số $g,2g,\dots,(p-1)g$ là hệ thặng dư thu gọn nên
$$g^kS_k=\sum_{i=1}^{p-1}(ig)^k\equiv S_k,\qquad\text{tức } (g^k-1)S_k\equiv0\pmod p.$$
Vì $p-1\nmid k$ nên $g^k\not\equiv1$, vậy $p\mid S_k$.
@het

@bai 6 | tinh+ | | ước nguyên tố nhỏ nhất
Tìm tất cả các cặp số nguyên dương $(a,n)$ sao cho $n\mid(a+1)^n-a^n$.
@goi Lấy $p$ là ước nguyên tố nhỏ nhất của $n$. $p$ có thể chia hết $a$ không?
@goi Gọi $b$ là nghịch đảo của $a$ theo mod $p$, xét cấp của $(a+1)b$.
@giai
**1. Trường hợp $n=1$.** Luôn thoả mãn.

**2. Trường hợp $n>1$.** Gọi $p$ là ước nguyên tố nhỏ nhất của $n$. $(a+1)^n\equiv a^n\pmod p$. Nếu $p\mid a$ thì $p\mid a+1$, vô lí. Vậy $p\nmid a$, có $b$ để $ab\equiv1\pmod p$.

**3. Tính cấp.** $\big((a+1)b\big)^n\equiv1\pmod p$. Cấp $h$ của $(a+1)b$ là ước của $(n,p-1)$. Mọi ước nguyên tố của $n$ không nhỏ hơn $p$ nên $(n,p-1)=1$, $h=1$. Vậy $(a+1)b\equiv1$, nhân với $a$: $a+1\equiv a\pmod p$, vô lí.
@dap $n=1$, $a$ là số nguyên dương bất kì.
@het

@bai 7 | tinh+ | | cấp theo mod $n$
Tìm tất cả các số nguyên $n\ge2$ sao cho $a^2\equiv1\pmod n$ với mọi số nguyên $a$ nguyên tố cùng nhau với $n$.
@goi Nếu $5\nmid n$ thì chọn $a$ bằng bao nhiêu? Nếu $5\mid n$ thì sao?
@goi Tách $n=2^\alpha3^\beta$, xét riêng từng luỹ thừa.
@giai
**1. Nhận xét.** Nếu $n$ thoả mãn và $d\mid n$, $d\geq 2$ thì $d$ cũng thoả mãn: với $(a,d)=1$, theo định lý Trung Hoa chọn được $a'\equiv a\pmod d$ mà $(a',n)=1$ (cho $a'\equiv1$ theo mod các số nguyên tố chia hết $n$ mà không chia hết $d$).

**2. Ước nguyên tố của $n$.** Nếu số nguyên tố $p\ge5$ chia hết $n$ thì với $a=2$: $p\mid2^2-1=3$, vô lí. Vậy $n=2^\alpha3^\beta$.

**3. Chặn số mũ.** $16$ không thoả mãn vì $3^2=9\not\equiv1\pmod{16}$, nên $\alpha\le3$. $9$ không thoả mãn vì $2^2=4\not\equiv1\pmod9$, nên $\beta\le1$. Vậy $n\mid24$.

**Thử lại.** Nếu $(a,24)=1$ thì $8\mid a^2-1$ và $3\mid a^2-1$ nên $24\mid a^2-1$. Theo nhận xét ở bước 1 mọi ước lớn hơn $1$ của $24$ đều thoả mãn.
@dap $n\in\{2;3;4;6;8;12;24\}$.
@het

@bai 8 | de | | cấp, chia hết
Tìm tất cả các cặp số nguyên dương $(m,n)$ sao cho $2^m-1$ chia hết cho $3^n$ và $m\mid2\cdot3^{n}$.
@goi Tìm cấp của $2$ theo mod $3^n$: chứng minh bằng quy nạp $3^n\,\|\,2^{2\cdot3^{n-1}}-1$.
@giai
Kí hiệu $3^k\,\|\,N$ nghĩa là $3^k\mid N$ nhưng $3^{k+1}\nmid N$.

**1. Bổ đề: $3^n\,\|\,4^{3^{n-1}}-1$.** Với $n=1$: $4-1=3$. Nếu $4^{3^{n-1}}=1+3^nc$, $3\nmid c$ thì
$$4^{3^n}=(1+3^nc)^3=1+3^{n+1}c+3^{2n+1}c^2+3^{3n}c^3\equiv1+3^{n+1}c\pmod{3^{n+2}},$$
nên $3^{n+1}\,\|\,4^{3^n}-1$.

**2. Cấp của 2 theo mod $3^n$.** Theo bước 1, cấp $h$ là ước của $2\cdot3^{n-1}$. Vì $2^h\equiv1\pmod3$ nên $h$ chẵn, $h=2\cdot3^j$ với $j\le n-1$. Theo bổ đề, $3^n\mid4^{3^j}-1$ khi và chỉ khi $j+1\ge n$. Vậy $h=2\cdot3^{n-1}$.

**3. Tìm $m$.** $2\cdot3^{n-1}\mid m$ và $m\mid2\cdot3^n$, nên $m=2\cdot3^{n-1}$ hoặc $m=2\cdot3^n$.

**Thử lại.** Cả hai đều là bội của $h$ và là ước của $2\cdot3^n$, đúng.
@dap $(m,n)=(2\cdot3^{n-1},n)$ và $(2\cdot3^n,n)$ với $n$ nguyên dương.
@het

@bai 9 | de+ | | cấp, luỹ thừa của 2
Tìm tất cả các cặp số nguyên tố $(p,q)$ sao cho $pq\mid5^p+5^q$.
@goi Xét riêng trường hợp có số bằng $2$, có số bằng $5$.
@goi Khi $p,q\notin\{2,5\}$: chứng minh $5^{q-1}\equiv-1\pmod p$ và $5^{p-1}\equiv-1\pmod q$.
@goi So sánh số mũ của $2$ trong $p-1$ và $q-1$.
@giai
Do tính đối xứng, ta tìm các cặp rồi hoán vị.

**1. Có số bằng 2.** $p=2$: $q\mid25+5^q$. $q=2$: $4\nmid50$, loại. $q$ lẻ: $5^q\equiv5\pmod q$ nên $q\mid30$, $q\in\{3,5\}$. Thử: $6\mid25+125=150$ và $10\mid25+3125=3150$, đúng.

**2. Có số bằng 5.** $p=5$, $q\ne2$. $q=5$: $25\mid2\cdot5^5$, đúng. $q\ne5$: $5^q\equiv5$ nên $q\mid5^5+5=3130=2\cdot5\cdot313$, $q=313$. Khi đó $5\mid5^5+5^{313}$, đúng.

**3. $p,q\notin\{2,5\}$.** Theo Fermat $5^p\equiv5\pmod p$ nên $5+5^q\equiv0$, tức $5^{q-1}\equiv-1\pmod p$. Gọi $h=\operatorname{ord}_p(5)$ thì $h\mid2(q-1)$, $h\nmid q-1$. Gọi $v(m)$ là số mũ của $2$ trong $m$, ta có $v(h)=v(q-1)+1$. Mà $h\mid p-1$ nên
$$v(p-1)\ge v(q-1)+1.$$
Đổi vai trò $p,q$: $v(q-1)\ge v(p-1)+1$. Hai điều này mâu thuẫn.
@dap $(2,3),(3,2),(2,5),(5,2),(5,5),(5,313),(313,5)$.
@het

@bai 10 | tb | | cấp, ước nguyên tố nhỏ nhất
Tìm tất cả các số nguyên dương $n$ sao cho $n\mid2^{n-1}+1$.
@goi Với mỗi ước nguyên tố $p$ của $n$ ($n$ lẻ), so sánh số mũ của $2$ trong $n-1$ và $p-1$.
@goi Gọi $v$ là số mũ của $2$ trong $n-1$. Chứng minh $p\equiv1\pmod{2^{v+1}}$ với mọi ước nguyên tố $p$ của $n$.
@giai
**1. Trường hợp $n=1$.** $1\mid2$, thoả mãn. Xét $n>1$; vì $2^{n-1}+1$ lẻ nên $n$ lẻ.

**2. Cấp của 2.** Viết $n-1=2^vm$ với $m$ lẻ, $v\ge1$. Lấy ước nguyên tố $p$ bất kì của $n$. $2^{n-1}\equiv-1\pmod p$, nên $h=\operatorname{ord}_p(2)$ là ước của $2(n-1)$ mà không là ước của $n-1$. Vậy $2^{v+1}\mid h$, suy ra $2^{v+1}\mid p-1$.

**3. Mâu thuẫn.** Mọi ước nguyên tố của $n$ đều đồng dư $1$ theo mod $2^{v+1}$ nên $n\equiv1\pmod{2^{v+1}}$, trái với định nghĩa của $v$.
@dap $n=1$.
@het

@bai 11 | tb | | cấp, số nguyên tố
Cho số nguyên tố $p\ge3$. Chứng minh rằng mọi ước nguyên tố của $\dfrac{2^p+1}3$ đều lớn hơn $p$ hoặc bằng $3$.
@goi Gọi $q$ là ước nguyên tố, tính cấp của $2$ theo mod $q$.
@giai
**1. Tính cấp.** Gọi $q\ne3$ là ước nguyên tố của $\dfrac{2^p+1}3$; $q$ lẻ. $2^{2p}\equiv1\pmod q$ nên $h=\operatorname{ord}_q(2)\in\{1,2,p,2p\}$.

**2. Loại dần.** $h=1$: $q\mid1$, loại. $h=2$: $q\mid3$, loại vì $q\ne3$. $h=p$: $2^p\equiv1$ nhưng $2^p\equiv-1$, loại vì $q$ lẻ. Vậy $h=2p$.

**3. Kết luận.** $2p\mid q-1$ nên $q\ge2p+1>p$.
@het

@bai 12 | tb+ | IMO Shortlist 2001, N4 | Fermat, mod $p^2$
Cho số nguyên tố $p\ge5$. Chứng minh rằng tồn tại số nguyên $a$ với $1\le a\le p-2$ sao cho cả $a^{p-1}-1$ và $(a+1)^{p-1}-1$ đều không chia hết cho $p^2$.
@goi Gọi $S$ là tập các $a\in\{1,\dots,p-1\}$ có $a^{p-1}\not\equiv1\pmod{p^2}$. So sánh $a$ và $p-a$.
@goi Trong hai số $a$, $p-a$ có ít nhất một số thuộc $S$. Vậy $|S|\ge\dfrac{p-1}2$, mà $1\notin S$.
@goi Nếu không có hai số liên tiếp thuộc $S$ thì $S$ phải là $\{2,4,\dots,p-1\}$. Xét $p-2$ và $p-4$.
@giai
Đặt $S=\{a:1\le a\le p-1,\ a^{p-1}\not\equiv1\pmod{p^2}\}$. Cần tìm hai số liên tiếp thuộc $S$.

**1. So sánh $a$ và $p-a$.** Khai triển, bỏ các hạng tử chia hết cho $p^2$ ($p-1$ chẵn):
$$(p-a)^{p-1}\equiv a^{p-1}-(p-1)p\,a^{p-2}\equiv a^{p-1}+p\,a^{p-2}\pmod{p^2}. \tag{1}$$
Vì $p\nmid a$ nên hai số này không đồng dư, do đó $a$ và $p-a$ có ít nhất một số thuộc $S$. Vậy $|S|\ge\dfrac{p-1}2$. Ngoài ra $1\notin S$ nên $p-1\in S$.

**2. Phản chứng.** Giả sử $S$ không chứa hai số liên tiếp. Chia $\{2,3,\dots,p-1\}$ thành $\dfrac{p-3}2$ cặp $\{2,3\},\{4,5\},\dots,\{p-3,p-2\}$ và số $p-1$. Mỗi cặp có nhiều nhất một số thuộc $S$, nên $|S|\le\dfrac{p-3}2+1=\dfrac{p-1}2$. Vậy dấu bằng xảy ra, mỗi cặp có đúng một số thuộc $S$. Vì $p-1\in S$ nên $p-2\notin S$, suy ra $p-3\in S$, $p-4\notin S$, cứ thế: $S$ gồm đúng các số chẵn $2,4,\dots,p-1$.

**3. Mâu thuẫn khi $p\ge7$.** $p-2\notin S$ và $p-4\notin S$. Theo (1) với $a=2$ và $a=4$:
$$1\equiv2^{p-1}+p\,2^{p-2},\qquad1\equiv4^{p-1}+p\,4^{p-2}\pmod{p^2}.$$
Bình phương đồng dư thứ nhất: $1\equiv4^{p-1}+2p\cdot2^{p-1}2^{p-2}=4^{p-1}+p\,4^{p-1}\pmod{p^2}$. So với đồng dư thứ hai: $p\,4^{p-1}\equiv p\,4^{p-2}$, tức $4\equiv1\pmod p$, vô lí vì $p\ge7$.

**4. Trường hợp $p=5$.** $2^4-1=15$ và $3^4-1=80$ đều không chia hết cho $25$, lấy $a=2$.
@het
