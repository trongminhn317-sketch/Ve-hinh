# Định giá p-adic và bổ đề nâng luỹ thừa

## Lý thuyết

::: dn
Cho $p$ nguyên tố và số nguyên $n\ne0$. Số mũ của $p$ trong phân tích của $n$ kí hiệu là $v_p(n)$: đó là số $k$ lớn nhất sao cho $p^k\mid n$. Với số hữu tỉ $r=\dfrac uv\ne0$, đặt $v_p(r)=v_p(u)-v_p(v)$.
:::

::: dl [Tính chất]
Với $x,y$ là các số hữu tỉ khác $0$:

1. $v_p(xy)=v_p(x)+v_p(y)$, $v_p(x^k)=kv_p(x)$.
2. $v_p(x+y)\ge\min\{v_p(x),v_p(y)\}$ (khi $x+y\ne0$); nếu $v_p(x)\ne v_p(y)$ thì dấu bằng xảy ra.
3. Với $a,b$ nguyên khác $0$: $a\mid b$ khi và chỉ khi $v_p(a)\le v_p(b)$ với mọi $p$.
4. Với $a,b$ nguyên dương: $v_p((a,b))=\min\{v_p(a),v_p(b)\}$, $v_p([a,b])=\max\{v_p(a),v_p(b)\}$.
5. Số nguyên dương $n$ là luỹ thừa bậc $k$ khi và chỉ khi $k\mid v_p(n)$ với mọi $p$.
:::

::: cm
Chỉ cần chứng minh ý 2, các ý khác suy từ phân tích ra thừa số nguyên tố. Viết $x=p^\alpha s$, $y=p^\beta t$ với $\alpha\le\beta$ và $s,t$ là các số hữu tỉ có tử, mẫu không chia hết cho $p$. Khi đó $x+y=p^\alpha(s+p^{\beta-\alpha}t)$, mẫu của số trong ngoặc không chia hết cho $p$ nên $v_p(x+y)\ge\alpha$. Nếu $\alpha<\beta$ thì tử của số trong ngoặc không chia hết cho $p$, nên $v_p(x+y)=\alpha$.
:::

::: dl [Legendre]
Cho $n$ nguyên dương, $s_p(n)$ là tổng các chữ số của $n$ viết trong hệ cơ số $p$. Khi đó
$$v_p(n!)=\sum_{i\ge1}\left\lfloor\frac n{p^i}\right\rfloor=\frac{n-s_p(n)}{p-1}.$$
:::

::: cm
Trong $1,2,\dots,n$ có $\left\lfloor\dfrac n{p^i}\right\rfloor$ bội của $p^i$. Số $m$ có $v_p(m)=k$ được đếm đúng $k$ lần (với $i=1,\dots,k$), cộng lại được vế đầu.

Viết $n=\sum_{j=0}^dc_jp^j$ thì $\left\lfloor\dfrac n{p^i}\right\rfloor=\sum_{j\ge i}c_jp^{j-i}$. Vậy
$$\sum_{i\ge1}\left\lfloor\frac n{p^i}\right\rfloor=\sum_{j\ge1}c_j(1+p+\dots+p^{j-1})=\sum_{j\ge0}c_j\frac{p^j-1}{p-1}=\frac{n-s_p(n)}{p-1}.$$
:::

::: dl [Bổ đề nâng luỹ thừa, LTE]
Cho $a,b$ là các số nguyên, $n$ nguyên dương.

1. $p$ lẻ, $p\mid a-b$, $p\nmid ab$: $\quad v_p(a^n-b^n)=v_p(a-b)+v_p(n)$.
2. $p$ lẻ, $p\mid a+b$, $p\nmid ab$, $n$ lẻ: $\quad v_p(a^n+b^n)=v_p(a+b)+v_p(n)$.
3. $p=2$, $a,b$ lẻ, $n$ chẵn: $\quad v_2(a^n-b^n)=v_2(a-b)+v_2(a+b)+v_2(n)-1$.
4. $p=2$, $a,b$ lẻ, $n$ lẻ: $\quad v_2(a^n-b^n)=v_2(a-b)$.
:::

::: cm
*Ý 1, bước nền: $p\nmid n$.* Có $a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\dots+b^{n-1})$, thừa số thứ hai đồng dư $na^{n-1}\not\equiv0\pmod p$.

*Ý 1, bước nền: $n=p$.* Viết $a=b+p^kc$ với $k\ge1$, $p\nmid c$. Khi đó
$$a^p-b^p=\binom p1b^{p-1}p^kc+\binom p2b^{p-2}p^{2k}c^2+\dots+p^{pk}c^p.$$
Hạng tử đầu có $v_p$ bằng $k+1$. Với $2\le i\le p-1$, hạng tử thứ $i$ có $v_p\ge1+2k\ge k+2$; hạng tử cuối có $v_p\geq pk\ge3k\ge k+2$. Vậy $v_p(a^p-b^p)=k+1$.

*Ý 1, tổng quát.* Viết $n=p^sm$, $p\nmid m$, áp dụng bước $n=p$ đúng $s$ lần rồi bước $p\nmid m$ một lần.

*Ý 2.* Thay $b$ bởi $-b$ trong ý 1.

*Ý 4.* $a^{n-1}+\dots+b^{n-1}$ là tổng của $n$ số lẻ, $n$ lẻ nên là số lẻ.

*Ý 3.* Viết $n=2^sm$ với $m$ lẻ, $s\ge1$. Đặt $A=a^m,B=b^m$:
$$a^n-b^n=(A-B)(A+B)(A^2+B^2)\cdots\big(A^{2^{s-1}}+B^{2^{s-1}}\big).$$
Mỗi thừa số $A^{2^i}+B^{2^i}$ với $i\ge1$ đồng dư $2$ theo mod $4$, có $s-1$ thừa số như thế. Còn $v_2(A-B)=v_2(a-b)$ và $v_2(A+B)=v_2(a+b)$ theo ý 4. Cộng lại được điều phải chứng minh.
:::

::: cy
Hay sai ở ba chỗ: quên điều kiện $p\mid a-b$; dùng ý 1 cho $p=2$; dùng ý 2 khi $n$ chẵn. Nếu chưa có $p\mid a-b$, tính cấp $h$ của $ab^{-1}$ theo mod $p$ rồi áp dụng LTE cho $a^h$, $b^h$.
:::

## Ví dụ

::: vd
Chứng minh rằng $\dfrac11+\dfrac12+\dfrac13+\dots+\dfrac1n$ không là số nguyên với mọi $n\ge2$.
:::
::: lg
**1. Hạng tử có $v_2$ nhỏ nhất.** Gọi $2^k$ là luỹ thừa lớn nhất của $2$ không vượt quá $n$, $k\ge1$. Trong $1,\dots,n$ chỉ có $2^k$ chia hết cho $2^k$, vì số tiếp theo là $2\cdot2^k>n$. Vậy $v_2\left(\dfrac1{2^k}\right)=-k$, còn mọi hạng tử khác có $v_2>-k$.

**2. Kết luận.** Theo tính chất 2, tổng có $v_2=-k<0$, không là số nguyên.
:::

::: vd [IMO 1990, Bài 3]
Tìm tất cả các số nguyên $n>1$ sao cho $\dfrac{2^n+1}{n^2}$ là số nguyên.
:::
::: lg
**1. Ước nguyên tố nhỏ nhất là 3.** $n$ lẻ. Gọi $p$ là ước nguyên tố nhỏ nhất của $n$. $2^{2n}\equiv1\pmod p$ nên cấp của $2$ là ước của $(2n,p-1)$, bằng $2$ vì $(n,p-1)=1$. Vậy $p\mid2^2-1$, $p=3$.

**2. Số mũ của 3.** Viết $n=3^km$, $3\nmid m$, $k\ge1$. Theo LTE (ý 2) $v_3(2^n+1)=v_3(3)+v_3(n)=1+k$. Điều kiện $n^2\mid2^n+1$ cho $2k\le k+1$, nên $k=1$.

**3. Chứng minh $m=1$.** Giả sử $m>1$, gọi $q$ là ước nguyên tố nhỏ nhất của $m$, $q\ge5$. Cấp $h$ của $2$ theo mod $q$ là ước của $(2n,q-1)=(6m,q-1)=(6,q-1)$ nên $h\mid6$. Vậy $q\mid2^6-1=63$, $q=7$. Nhưng $2^n$ theo mod $7$ chỉ nhận $1,2,4$ nên $7\nmid2^n+1$, vô lí.

**Thử lại.** $n=3$: $\dfrac{2^3+1}9=1$.

**Đáp số:** $n=3$.
:::

::: vd [IMO 1999, Bài 4]
Tìm tất cả các cặp số nguyên dương $(n,p)$ với $p$ nguyên tố, $n\le2p$ và $n^{p-1}\mid(p-1)^n+1$.
:::
::: lg
**1. Trường hợp dễ.** $n=1$ luôn thoả mãn. $p=2$: $n\mid2$, $n\in\{1,2\}$. Xét $p\ge3$, $n>1$. Khi đó $(p-1)^n+1$ lẻ nên $n$ lẻ, $n<2p$.

**2. Ước nguyên tố nhỏ nhất.** Gọi $q$ là ước nguyên tố nhỏ nhất của $n$. $(p-1)^{2n}\equiv1\pmod q$, $q \nmid p-1$, nên cấp của $p-1$ là ước của $(2n,q-1)=2$. Vậy $q\mid(p-1)^2-1=p(p-2)$. Nếu $q\mid p-2$ thì $(p-1)^n+1\equiv1+1=2\pmod q$, vô lí vì $q$ lẻ. Vậy $q=p$, tức $p\mid n$. Mà $n<2p$ nên $n=p$.

**3. Dùng LTE.** $v_p\big((p-1)^p+1\big)=v_p(p)+v_p(p)=2$. Cần $p-1\le2$, nên $p=3$.

**Thử lại.** $n=p=3$: $3^2\mid2^3+1=9$, đúng.

**Đáp số:** $(1,p)$ với $p$ nguyên tố bất kì, $(2,2)$, $(3,3)$.
:::

::: vd
Cho $n$ nguyên dương. Chứng minh rằng $n!\mid\displaystyle\prod_{k=0}^{n-1}(2^n-2^k)$.
:::
::: lg
Gọi tích là $T$. Cần chứng minh $v_p(n!)\le v_p(T)$ với mọi $p$ nguyên tố.

**1. $p=2$.** $v_2(T)=0+1+\dots+(n-1)=\dfrac{n(n-1)}2$ và $v_2(n!)=n-s_2(n)\le n-1\le\dfrac{n(n-1)}2$ khi $n\ge2$; $n=1$ hiển nhiên.

**2. $p$ lẻ.** Bỏ các luỹ thừa của $2$: $v_p(T)=\sum_{i=1}^nv_p(2^i-1)$. Theo Fermat, $p\mid2^{(p-1)j}-1$, và theo LTE
$$v_p\big(2^{(p-1)j}-1\big)=v_p\big(2^{p-1}-1\big)+v_p(j)\ge1+v_p(j).$$
Vậy $v_p(T)\ge\sum_{j=1}^{t}(1+v_p(j))=t+v_p(t!)=v_p\big((pt)!\big)$ với $t=\left\lfloor\dfrac n{p-1}\right\rfloor$. Vì $pt\ge p\left\lfloor\dfrac np\right\rfloor$ nên $v_p\big((pt)!\big)\ge v_p(n!)$.
:::

@bai 1 | dt | | Legendre
Số $2026!$ tận cùng bằng bao nhiêu chữ số $0$? Tìm số mũ của $2$ trong $2026!$.
@goi Số chữ số $0$ tận cùng bằng $\min\{v_2,v_5\}$.
@giai
**1. Số mũ của 5.** $v_5(2026!)=405+81+16+3=505$.

**2. Số mũ của 2.** $2026=11111101010_2$ có $8$ chữ số $1$, nên $v_2(2026!)=2026-8=2018$.

**3. Kết luận.** Số chữ số $0$ tận cùng là $\min\{2018,505\}=505$.
@dap $505$ chữ số $0$; $v_2(2026!)=2018$.
@het

@bai 2 | dt | | LTE
Tính $v_3(4^{81}-1)$, $v_5(7^{100}-2^{100})$, $v_2(3^{48}-1)$.
@goi Kiểm tra điều kiện của từng ý trong LTE trước khi dùng.
@giai
**1.** $3\mid4-1$: $v_3(4^{81}-1)=v_3(3)+v_3(81)=1+4=5$.

**2.** $5\mid7-2$: $v_5(7^{100}-2^{100})=v_5(5)+v_5(100)=1+2=3$.

**3.** $n=48$ chẵn: $v_2(3^{48}-1)=v_2(2)+v_2(4)+v_2(48)-1=1+2+4-1=6$.
@dap $5;\ 3;\ 6$.
@het

@bai 3 | dt+ | | định giá
Cho $a,b$ là các số nguyên dương thoả mãn $a^n\mid b^{n+1}$ và $b^n\mid a^{n+1}$ với mọi số nguyên dương $n$. Chứng minh rằng $a=b$.
@goi So sánh $v_p(a)$ và $v_p(b)$ với mỗi số nguyên tố $p$.
@giai
**1. Chuyển sang số mũ.** Với mỗi $p$, đặt $\alpha=v_p(a)$, $\beta=v_p(b)$. Từ $a^n\mid b^{n+1}$ ta có $n\alpha\le(n+1)\beta$, tức $\alpha\le\left(1+\dfrac1n\right)\beta$ với mọi $n$.

**2. Cho $n$ lớn.** Lấy $n>\beta$: $\alpha\le\beta+\dfrac\beta n<\beta+1$, nên $\alpha\le\beta$. Tương tự $\beta\le\alpha$.

**3. Kết luận.** $v_p(a)=v_p(b)$ với mọi $p$ nên $a=b$.
@het

@bai 4 | tinh | | định giá, căn thức
a) Chứng minh rằng nếu số nguyên dương $m$ không là số chính phương thì $\sqrt m$ là số vô tỉ.

b) Có tồn tại hay không các số nguyên dương $a,b$ sao cho $a\sqrt2+b\sqrt3$ là số hữu tỉ?
@goi Nếu $\sqrt m=\dfrac uv$ thì $v_p(m)$ chẵn với mọi $p$.
@giai
**1. $\sqrt m$ vô tỉ.** Nếu $\sqrt m=\dfrac uv$ thì $mv^2=u^2$, nên $v_p(m)=2v_p(u)-2v_p(v)$ chẵn với mọi $p$, $m$ là số chính phương, vô lí.

**2. Số $a\sqrt2+b\sqrt3$.** Nếu $a\sqrt2+b\sqrt3=r$ hữu tỉ thì $r^2=2a^2+3b^2+2ab\sqrt6$, suy ra $\sqrt6=\dfrac{r^2-2a^2-3b^2}{2ab}$ hữu tỉ, trái với bước 1 vì $6$ không là số chính phương.
@dap b) Không tồn tại.
@het

@bai 5 | tinh | | LTE, phương trình
Tìm tất cả các số nguyên dương $n$ sao cho $3^n-1$ chia hết cho $2^n$.
@goi $n$ lẻ thì $v_2(3^n-1)=1$. Còn $n$ chẵn thì dùng LTE.
@giai
**1. $n$ lẻ.** $v_2(3^n-1)=v_2(3-1)=1$, cần $n\le1$, được $n=1$.

**2. $n$ chẵn.** $v_2(3^n-1)=1+2+v_2(n)-1=2+v_2(n)$. Cần $n\le2+v_2(n)$. Vì $2^{v_2(n)}\le n$ nên $v_2(n)\le\log_2n$, điều kiện $n\le2+\log_2n$ chỉ đúng khi $n\le4$. Thử $n=2$: $2\le3$ đúng; $n=4$: $4\le4$ đúng.

**Thử lại.** $2\mid2$; $4\mid8$; $16\mid80$, đều đúng.
@dap $n\in\{1;2;4\}$.
@het

@bai 6 | tinh+ | | LTE, luỹ thừa
Tìm tất cả các bộ số nguyên dương $(x,y,p)$ với $p$ nguyên tố sao cho $p^x-1=2^y$ hoặc $p^x+1=2^y$, trong đó $x\ge2$.
@goi Phân tích theo $x$ chẵn hay lẻ. Với $x$ lẻ, thừa số $p^{x-1}\pm\dots$ chẵn hay lẻ?
@giai
$p$ lẻ vì $p=2$ cho $2^x-1=2^y$ và $2^x+1=2^y$ đều vô lí khi $x\ge2$.

**1. $x$ lẻ.** $p^x\mp1=(p\mp1)(p^{x-1}\pm p^{x-2}+\dots+1)$. Thừa số thứ hai là tổng của $x$ số lẻ nên lẻ, và lớn hơn $1$ khi $x\ge3$. Vậy không thể là ước của $2^y$, loại.

**2. $x=2k$ chẵn, $p^x+1=2^y$.** $p^{2k}+1\equiv2\pmod4$ nên $y=1$, $p^{2k}=1$, loại.

**3. $x=2k$ chẵn, $p^x-1=2^y$.** $(p^k-1)(p^k+1)=2^y$. Hai luỹ thừa của $2$ hơn kém nhau $2$ đơn vị là $2$ và $4$. Vậy $p^k=3$, $p=3$, $k=1$, $x=2$, $y=3$.

**Thử lại.** $3^2-1=8=2^3$.
@dap $(x,y,p)=(2,3,3)$, ứng với $p^x-1=2^y$.
@het

@bai 7 | tinh+ | IMO 1972, Bài 3 | Legendre, phần nguyên
Chứng minh rằng $\dfrac{(2m)!\,(2n)!}{m!\,n!\,(m+n)!}$ là số nguyên với mọi số nguyên dương $m,n$.
@goi Dùng công thức Legendre, đưa về bất đẳng thức $\lfloor2x\rfloor+\lfloor2y\rfloor\ge\lfloor x\rfloor+\lfloor y\rfloor+\lfloor x+y\rfloor$.
@giai
**1. Đưa về phần nguyên.** Theo Legendre, chỉ cần chứng minh với mọi $x,y\ge0$:
$$\lfloor2x\rfloor+\lfloor2y\rfloor\ge\lfloor x\rfloor+\lfloor y\rfloor+\lfloor x+y\rfloor, \tag{1}$$
rồi cho $x=\dfrac m{p^i}$, $y=\dfrac n{p^i}$ và cộng theo $i$.

**2. Rút gọn (1).** Viết $x=\lfloor x\rfloor+u$, $y=\lfloor y\rfloor+w$, $0\le u,w<1$. Trừ phần nguyên, (1) thành $\lfloor2u\rfloor+\lfloor2w\rfloor\ge\lfloor u+w\rfloor$.

**3. Chứng minh.** Nếu $u+w<1$ thì vế phải bằng $0$. Nếu $u+w\ge1$ thì $\max\{u,w\}\ge\dfrac12$, vế trái ít nhất bằng $1$, vế phải bằng $1$.
@het

@bai 8 | de | | LTE, cấp
Tính $v_2(5^n-3^n)$ theo $n$ nguyên dương. Từ đó tìm tất cả các số $n$ sao cho $2^n\mid5^n-3^n$.
@goi Tách $n$ lẻ và $n$ chẵn.
@giai
**1. $n$ lẻ.** $v_2(5^n-3^n)=v_2(5-3)=1$. Cần $n\le1$: $n=1$.

**2. $n$ chẵn.** $v_2(5^n-3^n)=v_2(2)+v_2(8)+v_2(n)-1=3+v_2(n)$. Cần $n\le3+v_2(n)$. Với $n=2$: $2\le4$ đúng; $n=4$: $4\le5$ đúng; $n=6$: $6\le4$ sai; $n\ge8$: $v_2(n)\le\log_2n\le n-5$, sai.

**Thử lại.** $5-3=2$; $25-9=16$ chia hết cho $4$; $625-81=544=32\cdot17$ chia hết cho $16$.
@dap $n\in\{1;2;4\}$; $v_2(5^n-3^n)=1$ khi $n$ lẻ, bằng $3+v_2(n)$ khi $n$ chẵn.
@het

@bai 9 | de+ | | LTE, phương trình mũ
Tìm tất cả các số nguyên tố $p$ và các số nguyên dương $a,n$ sao cho $2^p+3^p=a^n$ với $n\ge2$.
@goi $p=2$ xét riêng. Với $p$ lẻ, $5\mid2^p+3^p$.
@goi Tính $v_5(2^p+3^p)$ bằng LTE.
@giai
**1. $p=2$.** $4+9=13$ không là luỹ thừa bậc $n\ge2$.

**2. $p$ lẻ.** $5\mid2+3$ và $p$ lẻ nên $v_5(2^p+3^p)=1+v_5(p)$.

**3. $p\ne5$.** $v_5(a^n)=1$ nhưng $v_5(a^n)$ chia hết cho $n\ge2$, vô lí.

**4. $p=5$.** $2^5+3^5=275=5^2\cdot11$, không là luỹ thừa bậc $n\ge2$.
@dap Không có bộ số nào.
@het

@bai 10 | tb | | định giá, tổng nghịch đảo
Cho $a,b,c$ là các số nguyên khác $0$ sao cho $\dfrac ab+\dfrac bc+\dfrac ca$ là số nguyên. Chứng minh rằng $abc$ là lập phương của một số nguyên.
@goi Có thể giả sử $(a,b,c)=1$. Đặt tổng bằng $k$ rồi quy đồng: $a^2c+b^2a+c^2b=k\,abc$.
@goi Với mỗi ước nguyên tố $p$ của $abc$, chứng minh $p$ chia hết đúng hai trong ba số.
@goi Giả sử $p\nmid c$, $\alpha=v_p(a),\beta=v_p(b)$. Tính $v_p$ của từng hạng tử.
@giai
**1. Đưa về $(a,b,c)=1$.** Chia cả ba số cho ước chung $d$ thì giả thiết không đổi, $abc$ chia cho $d^3$. Vậy giả sử $(a,b,c)=1$. Đặt tổng đã cho bằng $k\in\Z$ và quy đồng:
$$a^2c+b^2a+c^2b=k\,abc. \tag{1}$$

**2. Mỗi ước nguyên tố chia hết đúng hai số.** Cho $p\mid abc$, giả sử $p\mid a$ (hoán vị vòng quanh). Từ (1), $p\mid c^2b$ nên $p\mid b$ hoặc $p\mid c$, không cùng xảy ra vì $(a,b,c)=1$.

**3. So sánh số mũ.** Xét $p\mid a,b$, $p\nmid c$; đặt $\alpha=v_p(a)\ge1$, $\beta=v_p(b)\ge1$. Các hạng tử của (1) có $v_p$ là
$$v_p(a^2c)=2\alpha,\quad v_p(b^2a)=2\beta+\alpha,\quad v_p(c^2b)=\beta,\quad v_p(k\,abc)\ge\alpha+\beta$$
(nếu $k=0$ thì coi $v_p(0)=+\infty$).
Vì $2\beta+\alpha>\beta$ và $\alpha+\beta>\beta$, nếu $2\alpha\ne\beta$ thì: khi $\beta<2\alpha$, hạng tử $c^2b$ là hạng tử duy nhất có $v_p$ nhỏ nhất, vô lí; khi $\beta>2\alpha$, có $2\alpha<\beta$, nên $a^2c$ là hạng tử duy nhất có $v_p$ nhỏ nhất, vô lí. Vậy $\beta=2\alpha$.

**4. Kết luận.** $v_p(abc)=\alpha+\beta=3\alpha$ chia hết cho $3$. Trường hợp $p\mid a,c$ hoặc $p\mid b,c$ nhận được bằng hoán vị vòng quanh. Vậy $abc$ là lập phương.
@het

@bai 11 | tb | | LTE, tồn tại
Chứng minh rằng với mọi số nguyên dương $k$, tồn tại số nguyên dương $n$ sao cho $n\mid2^n+1$ và $n$ có đúng $k$ ước nguyên tố phân biệt.
@goi Nếu $n\mid2^n+1$ và $p$ là số nguyên tố với $p\mid2^n+1$, $p\nmid n$ thì $np\mid2^{np}+1$.
@goi Cần tìm một ước nguyên tố mới. So sánh độ lớn của $2^{3n}+1$ với phần chỉ gồm các ước nguyên tố của $2^n+1$.
@giai
**1. Bắt đầu.** $n=9$: $9\mid2^9+1=513=27\cdot19$, có một ước nguyên tố là $3$.

**2. Nhân thêm một số nguyên tố.** Giả sử $n$ lẻ, $n\mid2^n+1$, $9\mid n$ và $p$ là số nguyên tố với $p\mid2^n+1$, $p\nmid n$. Vì $p$ lẻ nên $2^n+1\mid2^{np}+1$, do đó $n$ và $p$ đều chia hết $2^{np}+1$. Vì $(n,p)=1$ nên $np\mid2^{np}+1$.

**3. Có thể tạo ước nguyên tố mới.** Giả sử mọi ước nguyên tố của $2^n+1$ đều chia hết $n$. Thay $n$ bởi $3n$: $3n\mid2^{3n}+1$ vì $v_3(2^{3n}+1)=1+v_3(3n)$ và $2^n+1\mid2^{3n}+1$. Số $3n$ có cùng tập ước nguyên tố với $n$. Đặt $x=2^n$, ta có
$$2^{3n}+1=(x+1)(x^2-x+1),\qquad(x+1,x^2-x+1)=(x+1,3)=3.$$
Vì $x+1\equiv0\pmod9$ nên $x^2-x+1=(x+1)^2-3x\equiv-3x\equiv3\pmod9$. Vậy $x^2-x+1=3c$ với $3\nmid c$, $c>1$ và $(c,x+1)=1$. Ước nguyên tố $p$ của $c$ không chia hết $2^n+1$, nên không chia hết $n$ (vì $n\mid2^n+1$), do đó $p\nmid3n$. Áp dụng bước 2 cho $3n$ và $p$.

**4. Kết luận.** Từ số có $k$ ước nguyên tố, sau bước 3 (nếu cần) và bước 2 ta được số có đúng $k+1$ ước nguyên tố. Theo quy nạp có điều phải chứng minh.
@het

@bai 12 | kho | IMO 2018, Bài 5 | định giá, dãy số
Cho dãy vô hạn các số nguyên dương $a_1,a_2,\dots$ Biết rằng có số nguyên $N>1$ sao cho với mỗi $n\ge N$, số
$$\frac{a_1}{a_2}+\frac{a_2}{a_3}+\dots+\frac{a_{n-1}}{a_n}+\frac{a_n}{a_1}$$
là số nguyên. Chứng minh rằng có số nguyên dương $M$ sao cho $a_m=a_{m+1}$ với mọi $m\ge M$.
@goi Trừ hai tổng liên tiếp để có điều kiện chỉ chứa $a_1,a_n,a_{n+1}$.
@goi Với mỗi số nguyên tố $p$, so sánh $v_p(a_n)$, $v_p(a_{n+1})$ và $v_p(a_1)$.
@goi Chứng minh $v_p(a_n)$ từ lúc nào đó không đổi, và chỉ có hữu hạn $p$ cần xét.
@giai
**1. Trừ hai tổng liên tiếp.** Với $n\ge N$, số
$$\frac{a_n}{a_{n+1}}+\frac{a_{n+1}}{a_1}-\frac{a_n}{a_1} \tag{1}$$
là số nguyên.

**2. Xét một số nguyên tố $p$.** Đặt $x_n=v_p(a_n)$, $c=v_p(a_1)$. Ta chứng minh với $n\ge N$:

- Nếu $x_n\ge c$ thì $c\le x_{n+1}\le x_n$. Thật vậy, $\dfrac{a_n}{a_1}$ có $v_p\ge0$, nên $\dfrac{a_n}{a_{n+1}}+\dfrac{a_{n+1}}{a_1}$ có $v_p\ge0$. Hai số hạng có $v_p$ lần lượt là $x_n-x_{n+1}$ và $x_{n+1}-c$. Nếu $x_{n+1}<c$ thì số thứ hai có $v_p$ âm, số thứ nhất có $v_p>0$, tổng có $v_p$ âm, vô lí. Nếu $x_{n+1}>x_n$ thì số thứ nhất có $v_p$ âm, số thứ hai có $v_p>0$, vô lí.
- Nếu $x_n<c$ thì $x_{n+1}\ge x_n$, và $x_{n+1}\le c$. Thật vậy, nếu $x_{n+1}<x_n$ thì trong (1) các số hạng có $v_p$ là $x_n-x_{n+1}>0$, $x_{n+1}-c$, $x_n-c$; số nhỏ nhất $x_{n+1}-c<0$ là duy nhất, vô lí. Nếu $x_{n+1}>c$ thì $x_n-x_{n+1}<x_n-c<0<x_{n+1}-c$, số nhỏ nhất là duy nhất, vô lí.

**3. $x_n$ không đổi từ lúc nào đó.** Nếu có $n\ge N$ với $x_n\ge c$ thì từ đó dãy $(x_n)$ không tăng và bị chặn dưới bởi $c$, nên không đổi từ lúc nào đó. Nếu $x_n<c$ với mọi $n\ge N$ thì dãy không giảm và bị chặn trên, cũng không đổi từ lúc nào đó.

**4. Chỉ có hữu hạn $p$.** Nếu $p\nmid a_1$ và $p\nmid a_N$ thì $c=0$, $x_N=0$, theo ý đầu $x_n=0$ với mọi $n\ge N$. Vậy chỉ cần xét các ước nguyên tố của $a_1a_N$, có hữu hạn số. Lấy $M$ đủ lớn để mọi dãy $v_p(a_n)$ đều không đổi khi $n\ge M$, ta có $a_n=a_M$ với mọi $n\ge M$.
@het
