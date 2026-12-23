# Bất đẳng thức AM-GM

## Lý thuyết

::: dl [AM-GM]
Với $a_1,a_2,\dots,a_n\ge0$ ta có
$$\frac{a_1+a_2+\dots+a_n}n\ge\sqrt[n]{a_1a_2\cdots a_n}.$$
Dấu bằng xảy ra khi và chỉ khi $a_1=a_2=\dots=a_n$.
:::

::: cm
Đặt $A=\dfrac{a_1+\dots+a_n}n$. Nếu các số không bằng nhau thì có $a_i<A<a_j$. Thay $a_i,a_j$ bởi $A$ và $a_i+a_j-A$: tổng không đổi, còn tích hai số tăng thực sự hoặc giữ bằng $0$ ở vế trái vì
$$A(a_i+a_j-A)-a_ia_j=(A-a_i)(a_j-A)>0.$$
Mỗi lần thay có thêm ít nhất một số bằng $A$, nên sau không quá $n-1$ lần thì mọi số đều bằng $A$ và tích bằng $A^n$. Vậy $a_1a_2\cdots a_n\le A^n$, và nhỏ hơn thực sự nếu ban đầu các số không bằng nhau.
:::

::: hq [Các dạng phải thuộc]
Với $x,y,z>0$:

1. $x^2+y^2+z^2\ge xy+yz+zx$ và $(x+y+z)^2\ge3(xy+yz+zx)$ (đúng với mọi số thực).
2. $x^3+y^3\ge xy(x+y)$.
3. $(x+y+z)\left(\dfrac1x+\dfrac1y+\dfrac1z\right)\ge9$; $\quad\dfrac1x+\dfrac1y\ge\dfrac4{x+y}$.
4. $9(x+y)(y+z)(z+x)\ge8(x+y+z)(xy+yz+zx)$.

Dấu bằng ở mỗi bất đẳng thức xảy ra khi và chỉ khi các biến bằng nhau.
:::

::: cm
1\. $2(x^2+y^2+z^2-xy-yz-zx)=(x-y)^2+(y-z)^2+(z-x)^2\ge0$. Bất đẳng thức thứ hai tương đương với bất đẳng thức thứ nhất.

2\. $x^3+y^3-xy(x+y)=(x+y)(x-y)^2\ge0$.

3\. $x+y+z\ge3\sqrt[3]{xyz}$ và $\dfrac1x+\dfrac1y+\dfrac1z\ge\dfrac3{\sqrt[3]{xyz}}$, nhân lại. Bất đẳng thức hai biến tương đương $(x+y)^2\ge4xy$.

4\. $(x+y)(y+z)(z+x)=(x+y+z)(xy+yz+zx)-xyz$ và $xyz\le\dfrac19(x+y+z)(xy+yz+zx)$ theo ý 3.
:::

::: dl [AM-GM suy rộng]
Cho $a_1,\dots,a_n>0$ và các số dương $w_1,\dots,w_n$ có tổng bằng $1$. Khi đó
$$w_1a_1+w_2a_2+\dots+w_na_n\ge a_1^{w_1}a_2^{w_2}\cdots a_n^{w_n}.$$
Dấu bằng xảy ra khi và chỉ khi $a_1=\dots=a_n$.
:::

::: cm
Đặt $S=\sum w_ia_i$. Hàm $f(t)=t-1-\ln t$ có $f'(t)=1-\dfrac1t$ nên đạt giá trị nhỏ nhất tại $t=1$, tức $\ln t\le t-1$. Áp dụng với $t=\dfrac{a_i}S$, nhân với $w_i$ rồi cộng:
$$\sum w_i\ln\frac{a_i}S\le\sum w_i\frac{a_i}S-\sum w_i=0.$$
Vậy $\sum w_i\ln a_i\le\ln S$, là điều phải chứng minh.
:::

## Bốn cách dùng

### Chọn điểm rơi

Đoán dấu bằng trước, rồi tách các hạng tử sao cho khi dấu bằng xảy ra thì các số đem dùng AM-GM **bằng nhau**. Nếu bất đẳng thức đối xứng thì thử dấu bằng tại các biến bằng nhau trước.

### Thêm bớt để triệt tiêu mẫu

Với $\dfrac{x^2}y$ thì cộng thêm $y$; với $\dfrac{x^3}{yz}$ thì cộng thêm $y+z$. Hệ số của lượng thêm vào được chọn theo điểm rơi.

### AM-GM ngược dấu

Khi $\dfrac{A}{1+b^2}$ không đánh giá được theo chiều cần, viết
$$\frac A{1+b^2}=A-\frac{Ab^2}{1+b^2}\ge A-\frac{Ab}2.$$
Mẫu số được đánh giá đúng chiều vì đã có dấu trừ phía trước.

### Đưa mẫu về tích

Dùng giả thiết để viết $1$ (hoặc một hằng số) theo các biến, khi đó mẫu thường phân tích được. Ví dụ $ab+bc+ca=1$ thì $a^2+1=(a+b)(a+c)$; $a+b+c=1$ thì $a+bc=(a+b)(a+c)$.

## Ví dụ

::: vd
Cho $x\ge3$. Tìm giá trị nhỏ nhất của $S=x+\dfrac1x$.
:::
::: lg
**1. Chọn điểm rơi.** Nếu dùng ngay $x+\dfrac1x\ge2$ thì dấu bằng tại $x=1$, không thuộc miền $x\ge3$. Ta đoán giá trị nhỏ nhất đạt tại $x=3$. Khi đó $\dfrac1x=\dfrac13$ và cần tách $x$ thành $\dfrac x9$ (bằng $\dfrac13$ khi $x=3$) và $\dfrac{8x}9$.

**2. Đánh giá.** $S=\left(\dfrac x9+\dfrac1x\right)+\dfrac{8x}9\ge\dfrac23+\dfrac83=\dfrac{10}3$.

**3. Dấu bằng.** $\dfrac x9=\dfrac1x$ và $x=3$, thoả mãn.

**Đáp số:** $\dfrac{10}3$, đạt khi $x=3$.
:::

::: vd
Cho $a,b,c>0$. Chứng minh rằng $\dfrac{a^2}b+\dfrac{b^2}c+\dfrac{c^2}a\ge a+b+c$.
:::
::: lg
**1. Thêm bớt.** Theo AM-GM, $\dfrac{a^2}b+b\ge2a$, $\dfrac{b^2}c+c\ge2b$, $\dfrac{c^2}a+a\ge2c$.

**2. Cộng lại.** $\dfrac{a^2}b+\dfrac{b^2}c+\dfrac{c^2}a+(a+b+c)\ge2(a+b+c)$, suy ra điều phải chứng minh.

**3. Dấu bằng.** $a=b$, $b=c$, $c=a$, tức $a=b=c$.
:::

::: vd [IMO Shortlist 1998]
Cho $a,b,c>0$, $abc=1$. Chứng minh rằng
$$\frac{a^3}{(1+b)(1+c)}+\frac{b^3}{(1+c)(1+a)}+\frac{c^3}{(1+a)(1+b)}\ge\frac34.$$
:::
::: lg
**1. Chọn điểm rơi.** Dấu bằng tại $a=b=c=1$, khi đó $\dfrac{a^3}{(1+b)(1+c)}=\dfrac14$. Hai số đi kèm phải bằng $\dfrac14$: chọn $\dfrac{1+b}8$ và $\dfrac{1+c}8$.

**2. Đánh giá.** $\dfrac{a^3}{(1+b)(1+c)}+\dfrac{1+b}8+\dfrac{1+c}8\ge3\sqrt[3]{\dfrac{a^3}{64}}=\dfrac{3a}4$. Tương tự cho hai hạng tử còn lại.

**3. Cộng lại.** Gọi vế trái là $P$: $P+\dfrac{2(3+a+b+c)}8\ge\dfrac34(a+b+c)$, nên
$$P\ge\frac{a+b+c}2-\frac34\ge\frac{3\sqrt[3]{abc}}2-\frac34=\frac34.$$

**4. Dấu bằng.** $a=b=c=1$.
:::

::: vd
Cho $a,b,c>0$, $a+b+c=3$. Chứng minh rằng $\dfrac{a^2}{a+2b^2}+\dfrac{b^2}{b+2c^2}+\dfrac{c^2}{c+2a^2}\ge1$.
:::
::: lg
**1. AM-GM ngược dấu.** Có $a+2b^2=a+b^2+b^2\ge3\sqrt[3]{ab^4}$ nên
$$\frac{a^2}{a+2b^2}=a-\frac{2ab^2}{a+2b^2}\ge a-\frac{2ab^2}{3\sqrt[3]{ab^4}}=a-\frac23\sqrt[3]{(ab)^2}.$$

**2. Khử căn.** $\sqrt[3]{(ab)^2}=\sqrt[3]{ab\cdot ab\cdot1}\le\dfrac{2ab+1}3$.

**3. Cộng lại.** Gọi vế trái là $P$:
$$P\ge3-\frac23\cdot\frac{2(ab+bc+ca)+3}3\ge3-\frac29(2\cdot3+3)=1,$$
vì $ab+bc+ca\le\dfrac{(a+b+c)^2}3=3$.

**4. Dấu bằng.** $a=b=c=1$.
:::

@bai 1 | dt | | AM-GM cơ bản
Cho $a,b,c$ là các số thực. Chứng minh rằng $a^4+b^4+c^4\ge abc(a+b+c)$.
@goi Dùng $x^2+y^2+z^2\ge xy+yz+zx$ hai lần.
@giai
**1. Lần thứ nhất.** Với $x=a^2,y=b^2,z=c^2$: $a^4+b^4+c^4\ge a^2b^2+b^2c^2+c^2a^2$.

**2. Lần thứ hai.** Với $x=ab,y=bc,z=ca$: $a^2b^2+b^2c^2+c^2a^2\ge ab\cdot bc+bc\cdot ca+ca\cdot ab=abc(a+b+c)$.

**3. Dấu bằng.** $a^2=b^2=c^2$ và $ab=bc=ca$, tức $a=b=c$.
@het

@bai 2 | dt | | điểm rơi
Cho $x>0$. Tìm giá trị nhỏ nhất của $S=x^2+\dfrac{16}x$.
@goi Tách $\dfrac{16}x$ thành hai số bằng nhau để tích không còn $x$.
@giai
**1. Tách hạng tử.** $S=x^2+\dfrac8x+\dfrac8x\ge3\sqrt[3]{x^2\cdot\dfrac8x\cdot\dfrac8x}=3\sqrt[3]{64}=12$.

**2. Dấu bằng.** $x^2=\dfrac8x$, tức $x=2$.

**Thử lại.** $x=2$: $4+8=12$.
@dap Giá trị nhỏ nhất là $12$, đạt khi $x=2$.
@het

@bai 3 | dt | | thêm bớt
Cho $a,b,c>0$. Chứng minh rằng $\dfrac{bc}a+\dfrac{ca}b+\dfrac{ab}c\ge a+b+c$.
@goi Áp dụng AM-GM cho từng cặp hạng tử.
@giai
**1. Ghép cặp.** $\dfrac{bc}a+\dfrac{ca}b\ge2c$; $\dfrac{ca}b+\dfrac{ab}c\ge2a$; $\dfrac{ab}c+\dfrac{bc}a\ge2b$.

**2. Cộng lại** rồi chia cho $2$ được điều phải chứng minh.

**3. Dấu bằng.** $\dfrac{bc}a=\dfrac{ca}b=\dfrac{ab}c$, tức $a^2=b^2=c^2$, $a=b=c$.
@het

@bai 4 | dt+ | | AM-GM, thay hằng số
Cho $a,b,c>0$, $a+b+c=1$. Chứng minh rằng $\left(1+\dfrac1a\right)\left(1+\dfrac1b\right)\left(1+\dfrac1c\right)\ge64$.
@goi Viết $1+a=a+a+b+c$.
@giai
**1. Dùng giả thiết.** $1+a=a+a+b+c\ge4\sqrt[4]{a^2bc}$. Tương tự $1+b\ge4\sqrt[4]{ab^2c}$, $1+c\ge4\sqrt[4]{abc^2}$.

**2. Nhân lại.** $(1+a)(1+b)(1+c)\ge64\sqrt[4]{a^4b^4c^4}=64abc$. Chia cho $abc$ được điều phải chứng minh.

**3. Dấu bằng.** $a=b=c=\dfrac13$.
@het

@bai 5 | tinh | | AM-GM, hạ bậc
Cho $a,b,c>0$, $abc=1$. Chứng minh rằng $a^3+b^3+c^3\ge a^2+b^2+c^2$.
@goi $a^3+a^3+1\ge3a^2$.
@goi Còn thừa số $3$: dùng thêm $a^3+b^3+c^3\ge3$.
@giai
**1. Hạ bậc.** $a^3+a^3+1\ge3a^2$. Cộng ba bất đẳng thức: $2(a^3+b^3+c^3)+3\ge3(a^2+b^2+c^2)$.

**2. Dùng $abc=1$.** $a^3+b^3+c^3\ge3abc=3$. Vậy
$$3(a^3+b^3+c^3)\ge2(a^3+b^3+c^3)+3\ge3(a^2+b^2+c^2).$$

**3. Dấu bằng.** $a=b=c=1$.
@het

@bai 6 | tinh | USAMO 1997, Bài 5 | đánh giá mẫu
Cho $a,b,c>0$. Chứng minh rằng
$$\frac1{a^3+b^3+abc}+\frac1{b^3+c^3+abc}+\frac1{c^3+a^3+abc}\le\frac1{abc}.$$
@goi $a^3+b^3\ge ab(a+b)$.
@giai
**1. Đánh giá mẫu.** $a^3+b^3+abc\ge ab(a+b)+abc=ab(a+b+c)$. Vậy
$$\frac1{a^3+b^3+abc}\le\frac1{ab(a+b+c)}=\frac c{abc(a+b+c)}.$$

**2. Cộng lại.** Vế trái không vượt quá $\dfrac{a+b+c}{abc(a+b+c)}=\dfrac1{abc}$.

**3. Dấu bằng.** $a=b=c$.
@het

@bai 7 | tinh | | đưa mẫu về tích
Cho $a,b,c>0$, $ab+bc+ca=1$. Chứng minh rằng
$$\frac a{\sqrt{a^2+1}}+\frac b{\sqrt{b^2+1}}+\frac c{\sqrt{c^2+1}}\le\frac32.$$
@goi Thay $1=ab+bc+ca$ dưới dấu căn.
@goi $\dfrac{a}{\sqrt{(a+b)(a+c)}}=\sqrt{\dfrac a{a+b}\cdot\dfrac a{a+c}}$.
@giai
**1. Phân tích mẫu.** $a^2+1=a^2+ab+bc+ca=(a+b)(a+c)$.

**2. AM-GM.** $\dfrac a{\sqrt{a^2+1}}=\sqrt{\dfrac a{a+b}\cdot\dfrac a{a+c}}\le\dfrac12\left(\dfrac a{a+b}+\dfrac a{a+c}\right)$.

**3. Cộng lại.** Vế trái không vượt quá
$$\frac12\left(\frac a{a+b}+\frac b{a+b}+\frac b{b+c}+\frac c{b+c}+\frac c{c+a}+\frac a{c+a}\right)=\frac32.$$

**4. Dấu bằng.** $a=b=c=\dfrac1{\sqrt3}$.
@het

@bai 8 | tinh | | AM-GM ngược dấu
Cho $a,b,c>0$, $a+b+c=3$. Chứng minh rằng $\dfrac{a+1}{b^2+1}+\dfrac{b+1}{c^2+1}+\dfrac{c+1}{a^2+1}\ge3$.
@goi Đánh giá $b^2+1\ge2b$ trực tiếp có đúng chiều không?
@goi $\dfrac{a+1}{b^2+1}=(a+1)-\dfrac{b^2(a+1)}{b^2+1}$.
@giai
**1. AM-GM ngược dấu.** $\dfrac{a+1}{b^2+1}=a+1-\dfrac{b^2(a+1)}{b^2+1}\ge a+1-\dfrac{b(a+1)}2$.

**2. Cộng lại.** Vế trái không nhỏ hơn
$$(a+b+c)+3-\frac{(ab+bc+ca)+(a+b+c)}2\ge6-\frac{3+3}2=3,$$
vì $ab+bc+ca\le\dfrac{(a+b+c)^2}3=3$.

**3. Dấu bằng.** $a=b=c=1$.
@het

@bai 9 | tinh+ | | đưa mẫu về tích
Cho $x,y,z>0$, $x+y+z=1$. Chứng minh rằng
$$\frac{xy}{\sqrt{xy+z}}+\frac{yz}{\sqrt{yz+x}}+\frac{zx}{\sqrt{zx+y}}\le\frac12.$$
@goi $xy+z=xy+z(x+y+z)$.
@giai
**1. Phân tích mẫu.** $xy+z=xy+z(x+y+z)=(z+x)(z+y)$.

**2. AM-GM.** $\dfrac{xy}{\sqrt{(z+x)(z+y)}}\le\dfrac{xy}2\left(\dfrac1{z+x}+\dfrac1{z+y}\right)$.

**3. Cộng lại và nhóm theo mẫu.** Hạng tử có mẫu $z+x$ gồm $\dfrac{xy}{2(z+x)}$ và $\dfrac{yz}{2(z+x)}$, tổng bằng $\dfrac{y(x+z)}{2(z+x)}=\dfrac y2$. Tương tự cho hai mẫu kia. Vậy vế trái không vượt quá $\dfrac{x+y+z}2=\dfrac12$.

**4. Dấu bằng.** $x=y=z=\dfrac13$.
@het

@bai 10 | tinh+ | | điểm rơi, căn bậc ba
Cho $a,b,c\ge0$. Chứng minh rằng $a+\sqrt{ab}+\sqrt[3]{abc}\le\dfrac43(a+b+c)$.
@goi Dấu bằng không ở $a=b=c$. Thử $a=4b=16c$.
@goi $\sqrt{ab}=\sqrt{\dfrac a2\cdot2b}$, $\sqrt[3]{abc}=\sqrt[3]{\dfrac a4\cdot b\cdot4c}$.
@giai
**1. Đánh giá từng căn.**
$$\sqrt{ab}=\sqrt{\frac a2\cdot2b}\le\frac a4+b,\qquad\sqrt[3]{abc}=\sqrt[3]{\frac a4\cdot b\cdot4c}\le\frac a{12}+\frac b3+\frac{4c}3.$$

**2. Cộng lại.** Vế trái không vượt quá
$$a\left(1+\frac14+\frac1{12}\right)+b\left(1+\frac13\right)+\frac43c=\frac43(a+b+c).$$

**3. Dấu bằng.** $\dfrac a2=2b$ và $\dfrac a4=b=4c$, tức $a=4b=16c$.
@het

@bai 11 | tinh+ | | đổi biến, AM-GM
Cho $a,b,c>0$, $abc=1$. Chứng minh rằng $\dfrac1{a^2(b+c)}+\dfrac1{b^2(c+a)}+\dfrac1{c^2(a+b)}\ge\dfrac32$.
@goi Đặt $x=\dfrac1a$, $y=\dfrac1b$, $z=\dfrac1c$.
@goi Thu được bất đẳng thức Nesbitt.
@giai
**1. Đổi biến.** Đặt $x=\dfrac1a,y=\dfrac1b,z=\dfrac1c$ thì $xyz=1$ và
$$\frac1{a^2(b+c)}=\frac{x^2}{\frac1y+\frac1z}=\frac{x^2yz}{y+z}=\frac x{y+z}.$$

**2. Nesbitt.** Cần chứng minh $\dfrac x{y+z}+\dfrac y{z+x}+\dfrac z{x+y}\ge\dfrac32$. Cộng $3$ vào hai vế:
$$(x+y+z)\left(\frac1{y+z}+\frac1{z+x}+\frac1{x+y}\right)\ge\frac92,$$
đúng vì $\big((y+z)+(z+x)+(x+y)\big)\left(\dfrac1{y+z}+\dfrac1{z+x}+\dfrac1{x+y}\right)\ge9$.

**3. Dấu bằng.** $x=y=z=1$, tức $a=b=c=1$.
@het

@bai 12 | tb | IMO 2012, Bài 2 | điểm rơi
Cho số nguyên $n\ge3$ và các số thực dương $a_2,a_3,\dots,a_n$ có $a_2a_3\cdots a_n=1$. Chứng minh rằng
$$(1+a_2)^2(1+a_3)^3\cdots(1+a_n)^n>n^n.$$
@goi Muốn $(1+a_k)^k$ cho ra thừa số $a_k$ (bậc nhất) thì tách $1$ thành mấy phần?
@goi $1+a_k=a_k+(k-1)\cdot\dfrac1{k-1}$, dùng AM-GM cho $k$ số.
@giai
**1. AM-GM cho $k$ số.** Với $k\ge2$:
$$(1+a_k)^k=\left(a_k+\underbrace{\frac1{k-1}+\dots+\frac1{k-1}}_{k-1}\right)^k\ge k^k\cdot\frac{a_k}{(k-1)^{k-1}}.$$

**2. Nhân lại.** Với $k=2,\dots,n$:
$$\prod_{k=2}^n(1+a_k)^k\ge\frac{2^2}{1^1}\cdot\frac{3^3}{2^2}\cdot\frac{4^4}{3^3}\cdots\frac{n^n}{(n-1)^{n-1}}\cdot a_2a_3\cdots a_n=n^n.$$

**3. Không có dấu bằng.** Dấu bằng cần $a_k=\dfrac1{k-1}$ với mọi $k$, khi đó $a_2\cdots a_n=\dfrac1{(n-1)!}<1$ do $n\ge3$, trái giả thiết. Vậy bất đẳng thức là thực sự.
@het

@bai 13 | tb | IMO 2020, Bài 2 | AM-GM suy rộng
Cho các số thực $a\ge b\ge c\ge d>0$ và $a+b+c+d=1$. Chứng minh rằng $(a+2b+3c+4d)\,a^ab^bc^cd^d<1$.
@goi AM-GM suy rộng với trọng số $a,b,c,d$: $a^ab^bc^cd^d\le{?}$
@goi Còn phải chứng minh $(a+2b+3c+4d)(a^2+b^2+c^2+d^2)<(a+b+c+d)^3$.
@goi So sánh hệ số của $a^2$, $b^2$, $c^2$, $d^2$ ở hai vế.
@giai
**1. AM-GM suy rộng.** Trọng số $a,b,c,d$ có tổng bằng $1$:
$$a^ab^bc^cd^d\le a\cdot a+b\cdot b+c\cdot c+d\cdot d=a^2+b^2+c^2+d^2.$$

**2. Đưa về bậc ba.** Cần chứng minh $T=(a+2b+3c+4d)(a^2+b^2+c^2+d^2)<(a+b+c+d)^3$. Từ $a\ge b\ge c\ge d$ có
$$\begin{aligned}
a+2b+3c+4d&\le a+3b+3c+3d &&(\text{vì } d\le b),\\
a+2b+3c+4d&\le3a+b+3c+3d &&(\text{vì } b+d\le2a),\\
a+2b+3c+4d&\le3a+3b+c+3d &&(\text{vì } 2c+d\le2a+b),\\
a+2b+3c+4d&\le3a+3b+3c+d &&(\text{vì } 3d\le2a+b).
\end{aligned}$$

**3. Cộng lại.** Nhân lần lượt với $a^2,b^2,c^2,d^2$ rồi cộng:
$$T\le\sum a^3+3\sum_{x\ne y}x^2y<(a+b+c+d)^3=1,$$
vì khai triển $(a+b+c+d)^3$ còn có các hạng tử $6abc+6abd+6acd+6bcd>0$.
@het

@bai 14 | tinh+ | | AM-GM, thêm bớt
Cho $a,b,c>0$, $a+b+c=3$. Chứng minh rằng $\dfrac{a^2}b+\dfrac{b^2}c+\dfrac{c^2}a\ge a^2+b^2+c^2$.
@goi Thêm $a^2b$ vào $\dfrac{a^2}b$.
@goi Còn phải chứng minh $a^2+b^2+c^2\ge a^2b+b^2c+c^2a$. Nhân vế trái với $\dfrac{a+b+c}3=1$.
@giai
**1. Thêm bớt.** $\dfrac{a^2}b+a^2b\ge2a^2$. Cộng ba bất đẳng thức tương tự:
$$\frac{a^2}b+\frac{b^2}c+\frac{c^2}a\ge2(a^2+b^2+c^2)-(a^2b+b^2c+c^2a). \tag{1}$$

**2. Chứng minh $a^2b+b^2c+c^2a\le a^2+b^2+c^2$.** Vì $a+b+c=3$ nên
$$3(a^2+b^2+c^2)=(a+b+c)(a^2+b^2+c^2)=\sum(a^3+ab^2)+\sum a^2b\ge3\sum a^2b,$$
do $a^3+ab^2\ge2a^2b$ và hai bất đẳng thức tương tự.

**3. Kết luận.** Thay vào (1) được điều phải chứng minh.

**4. Dấu bằng.** $a=b=c=1$.
@het

@bai 15 | tb | | AM-GM, sắp thứ tự
Cho $a,b,c\ge0$, $a+b+c=3$. Chứng minh rằng $a^2b+b^2c+c^2a+abc\le4$.
@goi Bất đẳng thức chỉ hoán vị vòng quanh nên không được giả sử $a\ge b\ge c$. Nhưng được giả sử số nào đứng giữa?
@goi Giả sử $b$ nằm giữa $a$ và $c$: $c(b-a)(b-c)\le0$.
@goi Đưa về $b(a+c)^2\le4$ rồi dùng AM-GM cho $2b,\ a+c,\ a+c$.
@giai
**1. Chọn số đứng giữa.** Do tính hoán vị vòng quanh, giả sử $b$ nằm giữa $a$ và $c$. Khi đó $c(b-a)(b-c)\le0$, tức
$$b^2c+c^2a\le abc+bc^2.$$

**2. Đưa về hai biến.** Vậy
$$a^2b+b^2c+c^2a+abc\le a^2b+2abc+bc^2=b(a+c)^2.$$

**3. AM-GM.**
$$b(a+c)^2=\frac12\cdot2b\cdot(a+c)(a+c)\le\frac12\left(\frac{2b+2(a+c)}3\right)^3=\frac12\cdot2^3=4.$$

**4. Dấu bằng.** Cần $2b=a+c$, tức $b=1$, $a+c=2$, và $c(b-a)(b-c)=0$, tức $c=0$ hoặc $a=1$ hoặc $c=1$. Được $(1,1,1)$ và $(2,1,0)$ cùng các hoán vị vòng quanh.
@het
