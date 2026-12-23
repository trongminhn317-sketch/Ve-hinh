# Phương trình Pell và bước nhảy Viète

## Lý thuyết

### Phương trình Pell

Cho $d$ nguyên dương không chính phương. Phương trình Pell là
$$x^2-dy^2=1.\tag{1}$$

::: dl [Lagrange]
Phương trình (1) luôn có nghiệm nguyên dương. (Dùng mà không chứng minh.)
:::

::: dl [Mọi nghiệm]
Gọi $(x_1,y_1)$ là nghiệm nguyên dương nhỏ nhất của (1). Mọi nghiệm nguyên dương là $(x_n,y_n)$, $n\ge1$, xác định bởi
$$x_n+y_n\sqrt d=(x_1+y_1\sqrt d)^n.$$
Do đó $x_{n+1}=x_1x_n+dy_1y_n$, $y_{n+1}=y_1x_n+x_1y_n$, và cả hai dãy thoả mãn $t_{n+2}=2x_1t_{n+1}-t_n$.
:::

::: cm
Đặt $\alpha=x_1+y_1\sqrt d>1$. Nhân $x_n+y_n\sqrt d=\alpha^n$ với $x_n-y_n\sqrt d=\alpha^{-n}$ được $x_n^2-dy_n^2=1$.

Giả sử có nghiệm nguyên dương $(x,y)$ khác các nghiệm trên. Có $n$ để $\alpha^n<x+y\sqrt d<\alpha^{n+1}$. Đặt $\beta=(x+y\sqrt d)(x_n-y_n\sqrt d)=u+v\sqrt d$ với $u,v$ nguyên. Khi đó $u^2-dv^2=1$ và $1<\beta<\alpha$. Từ $2u=\beta+\beta^{-1}>0$, $2v\sqrt d=\beta-\beta^{-1}>0$ có $(u,v)$ là nghiệm nguyên dương; vì $\beta-\beta^{-1}<\alpha-\alpha^{-1}$ nên $v<y_1$, trái với cách chọn $(x_1,y_1)$.
:::

::: bd [Sinh nghiệm]
Nếu $(a,b)$ là nghiệm của $x^2-dy^2=k$ thì $(ax_1+dby_1,\ ay_1+bx_1)$ cũng là nghiệm. Vậy nếu $x^2-dy^2=k$ $(k\ne0)$ có một nghiệm nguyên dương thì có vô số nghiệm.
:::

::: cy
Tìm nghiệm nhỏ nhất: thử $y=1,2,3,\dots$ đến khi $dy^2+1$ chính phương. Phương trình $x^2-dy^2=-1$ không phải lúc nào cũng có nghiệm: nếu $4\mid d$ hoặc $d$ có ước nguyên tố dạng $4k+3$ thì vô nghiệm.
:::

### Bước nhảy Viète

Dùng khi có phương trình đối xứng hoặc gần đối xứng, bậc hai với từng biến, kèm một tham số nguyên $k$. Cách làm:

1. Cố định $k$. Trong các nghiệm nguyên dương $(a,b)$ chọn nghiệm có $a+b$ nhỏ nhất, giả sử $a\ge b$.
2. Coi $a$ là một nghiệm của phương trình bậc hai, $b$ là hằng số. Gọi $a'$ là nghiệm kia. Từ hai công thức Viète: tổng cho $a'$ nguyên, tích cho $a'$ dương (hoặc bằng $0$) và nhỏ.
3. Nếu $0<a'<a$ thì $(a',b)$ là nghiệm nhỏ hơn, vô lí. Trường hợp còn lại cho kết luận.

## Ví dụ

::: vd
Tìm bốn số chính phương nhỏ nhất (lớn hơn $0$) có dạng $1+2+\dots+n$ và chứng minh rằng có vô số số như vậy.
:::
::: lg
**1. Đưa về Pell.** $\dfrac{n(n+1)}2=m^2$ tương đương $(2n+1)^2-8m^2=1$.

**2. Giải.** Phương trình $x^2-8m^2=1$ có nghiệm nhỏ nhất $(3,1)$. $x$ luôn lẻ nên mỗi nghiệm cho một $n=\dfrac{x-1}2$. Dãy $m$: $m_{i+2}=6m_{i+1}-m_i$ với $m_0=0$, $m_1=1$: $1,6,35,204,\dots$ Dãy $x$: $3,17,99,577$, tức $n=1,8,49,288$.

**3. Kết luận.** Có vô số nghiệm; bốn số nhỏ nhất là $1^2,6^2,35^2,204^2$, tức $1,36,1225,41616$.
:::

::: vd [IMO 1988, Bài 6]
Cho $a,b$ nguyên dương sao cho $ab+1\mid a^2+b^2$. Chứng minh rằng $\dfrac{a^2+b^2}{ab+1}$ là số chính phương.
:::
::: lg
**1. Chọn nghiệm nhỏ nhất.** Đặt $k=\dfrac{a^2+b^2}{ab+1}$ và giả sử $k$ không chính phương. Trong các cặp nguyên dương $(a,b)$ cho cùng giá trị $k$, chọn cặp có $a+b$ nhỏ nhất, $a\ge b$.

**2. Nghiệm còn lại.** $a$ là nghiệm của $x^2-kbx+b^2-k=0$. Nghiệm kia
$$a'=kb-a=\frac{b^2-k}a.$$
$a'$ nguyên. $a'\ne0$ vì $k$ không chính phương. Nếu $a'<0$ thì $a'^2-kba'+b^2-k\ge a'^2+k+b^2-k>0$, vô lí. Vậy $a'>0$.

**3. Mâu thuẫn.** $a'=\dfrac{b^2-k}a<\dfrac{b^2}a\le a$, nên $(a',b)$ là cặp có tổng nhỏ hơn, vô lí.
:::

::: vd
Tìm tất cả các số nguyên dương $k$ sao cho phương trình $x^2+y^2+1=kxy$ có nghiệm nguyên dương.
:::
::: lg
**1. Chọn nghiệm nhỏ nhất.** Cho $(x,y)$ là nghiệm nguyên dương có $x+y$ nhỏ nhất, $x\ge y$.

**2. $x>y$ thì vô lí.** Nghiệm kia theo $x$: $x'=ky-x=\dfrac{y^2+1}x$, nguyên dương. $x\ge y+1$ nên $x'\le\dfrac{y^2+1}{y+1}\le y<x$, trái cách chọn.

**3. $x=y$.** $2x^2+1=kx^2$ nên $x^2\mid1$, $x=1$, $k=3$.

**Đáp số:** $k=3$.
:::

@bai 1 | dt | | Pell cơ bản
Tìm bốn nghiệm nguyên dương nhỏ nhất của phương trình $x^2-2y^2=1$. Tìm ba nghiệm nguyên dương nhỏ nhất của phương trình $x^2-2y^2=-1$.
@goi Nghiệm nhỏ nhất của phương trình đầu là $(3,2)$. Phương trình thứ hai có nghiệm $(1,1)$.
@giai
**1. Phương trình thứ nhất.** $x_{n+1}=3x_n+4y_n$, $y_{n+1}=2x_n+3y_n$: $(3,2),(17,12),(99,70),(577,408)$.

**2. Phương trình thứ hai.** Từ nghiệm $(1,1)$, nhân với $3+2\sqrt2$: $(1,1),(7,5),(41,29)$. Thử trực tiếp $y=2,3,4$ rồi $6,\dots,28$ thấy $2y^2-1$ không chính phương nên đây là ba nghiệm nhỏ nhất.
@dap $(3,2),(17,12),(99,70),(577,408)$; $(1,1),(7,5),(41,29)$.
@het

@bai 2 | dt+ | | vô số nghiệm
Chứng minh rằng có vô số số nguyên dương $n$ sao cho $n+1$ và $3n+1$ đều là số chính phương.
@goi $n+1=a^2$, $3n+1=b^2$ thì $3a^2-b^2=2$.
@goi Từ nghiệm $(a,b)$ thử $(2a+b,\ 3a+2b)$.
@giai
**1. Lập phương trình.** Đặt $n+1=a^2$, $3n+1=b^2$ thì $b^2-3a^2=-2$. Có nghiệm $(a,b)=(1,1)$ (ứng với $n=0$).

**2. Sinh nghiệm.** $(2+\sqrt3)$ ứng với nghiệm $(2,1)$ của $x^2-3y^2=1$. Nếu $(a,b)$ là nghiệm thì $(a',b')=(2a+b,3a+2b)$ cũng là nghiệm:
$$(3a+2b)^2-3(2a+b)^2=b^2-3a^2=-2.$$

**3. Kết luận.** Được dãy nghiệm tăng $(1,1),(3,5),(11,19),\dots$ Mỗi nghiệm cho $n=a^2-1$: $8,120,\dots$ và $3n+1=3a^2-2=b^2$.
@het

@bai 3 | tinh | | tam giác có ba cạnh liên tiếp
Tìm tất cả các tam giác có độ dài ba cạnh là ba số nguyên liên tiếp và diện tích là số nguyên. Viết ba tam giác nhỏ nhất.
@goi Ba cạnh $a-1,a,a+1$. Dùng công thức Heron.
@goi $a$ phải chẵn, đặt $a=2x$.
@giai
**1. Tính diện tích.** Ba cạnh $a-1,a,a+1$, nửa chu vi $\dfrac{3a}2$: $16S^2=3a\cdot(a+2)\cdot a\cdot(a-2)=3a^2(a^2-4)$.

**2. $a$ chẵn.** Nếu $a$ lẻ thì vế phải lẻ, vô lí. Đặt $a=2x$: $S^2=3x^2(x^2-1)$. Vậy $3(x^2-1)$ chính phương, $x^2-1=3y^2$.

**3. Giải Pell.** $x^2-3y^2=1$ có nghiệm nhỏ nhất $(2,1)$. $x_n+y_n\sqrt3=(2+\sqrt3)^n$, khi đó $S=3x_ny_n$ nguyên. Ba nghiệm đầu: $x=2,7,26$.
@dap Các tam giác có cạnh $2x_n-1,2x_n,2x_n+1$ với $x_n+y_n\sqrt3=(2+\sqrt3)^n$; ba tam giác đầu: $(3,4,5)$, $(13,14,15)$, $(51,52,53)$.
@het

@bai 4 | tinh | | Markov
Chứng minh rằng phương trình $x^2+y^2+z^2=3xyz$ có vô số nghiệm nguyên dương.
@goi Cố định $y,z$. Nếu $x$ là nghiệm thì nghiệm kia là bao nhiêu?
@giai
**1. Bước nhảy.** Cho nghiệm $(x,y,z)$ với $x\le y\le z$. Coi $x$ là nghiệm của $t^2-3yzt+y^2+z^2=0$, nghiệm kia là $t=3yz-x$, nguyên dương. Vậy $(3yz-x,y,z)$ cũng là nghiệm.

**2. Nghiệm lớn hơn.** $3yz-x\ge3z-z=2z>z$, nên số lớn nhất trong ba số tăng thực sự. Bắt đầu từ $(1,1,1)$ ta được dãy vô hạn các nghiệm: $(1,1,1),(1,1,2),(1,2,5),(2,5,29),\dots$
@het

@bai 5 | tinh | | bước nhảy Viète
Cho $a,b$ nguyên dương sao cho $ab\mid a^2+b^2+2$. Tính $\dfrac{a^2+b^2+2}{ab}$.
@goi Làm như ví dụ 3.
@giai
**1. Chọn nghiệm nhỏ nhất.** Đặt $k=\dfrac{a^2+b^2+2}{ab}$. Trong các cặp nguyên dương cho cùng $k$, chọn cặp có $a+b$ nhỏ nhất, $a\ge b$.

**2. $a>b$ thì vô lí.** Nghiệm kia $a'=kb-a=\dfrac{b^2+2}a$ nguyên dương nên $a'\ge a$ theo cách chọn. Suy ra $b^2+2\ge a^2\ge(b+1)^2$, $2b\le1$, vô lí.

**3. $a=b$.** $a^2\mid2$ nên $a=1$, $k=4$.
@dap $4$.
@het

@bai 6 | de | | Pell và đồng dư
Cho $n$ nguyên dương sao cho $3n+1$ và $4n+1$ đều là số chính phương. Chứng minh rằng $56\mid n$.
@goi Mod $8$ cho $8\mid n$. Mod $7$ thì xét trực tiếp chưa đủ.
@goi $4a^2-3b^2=1$ là một phương trình Pell. Tìm công thức truy hồi của $b$.
@giai
Đặt $3n+1=a^2$, $4n+1=b^2$.

**1. $8\mid n$.** $b$ lẻ nên $4n=b^2-1$ chia hết cho $8$, $n$ chẵn. Khi đó $a$ lẻ, $3n=a^2-1$ chia hết cho $8$, nên $8\mid n$.

**2. Đưa về Pell.** $4a^2-3b^2=1$, tức $(2a)^2-3b^2=1$. Các nghiệm của $x^2-3y^2=1$ là $x_m+y_m\sqrt3=(2+\sqrt3)^m$. Từ $x_{m+1}=2x_m+3y_m$, $y_{m+1}=x_m+2y_m$ và $(x_1,y_1)=(2,1)$ thấy $x_m$ chẵn khi và chỉ khi $m$ lẻ. Vậy $b=y_m$ với $m$ lẻ.

**3. Mod $7$.** $(2+\sqrt3)^2=7+4\sqrt3$ nên $y_{m+4}=14y_{m+2}-y_m\equiv-y_m\pmod7$. Vì $y_1=1$, $y_3=15\equiv1$ nên $y_m\equiv\pm1\pmod7$ với mọi $m$ lẻ. Vậy $4n=b^2-1\equiv0\pmod7$, $7\mid n$.

**4. Kết luận.** $(7,8)=1$ nên $56\mid n$.
@het

@bai 7 | de | USAMO 1986, Bài 3 | trung bình các bình phương
Tìm số nguyên $n>1$ nhỏ nhất sao cho $\sqrt{\dfrac{1^2+2^2+\dots+n^2}n}$ là số nguyên.
@goi $\dfrac{(n+1)(2n+1)}6=k^2$. Nhân với $48$ để tạo bình phương.
@giai
**1. Đưa về Pell.** $\dfrac{(n+1)(2n+1)}6=k^2$ tương đương $16n^2+24n+8=48k^2$, tức
$$(4n+3)^2-48k^2=1.$$

**2. Giải.** Phương trình $x^2-48k^2=1$ có nghiệm nhỏ nhất $(7,1)$. Dãy $x$: $x_{m+2}=14x_{m+1}-x_m$ với $x_0=1$, $x_1=7$: $7,97,1351,\dots$

**3. Chọn nghiệm.** Cần $x\equiv3\pmod4$. $x=7$ cho $n=1$; $x=97\equiv1$ không được; $x=1351=4\cdot337+3$ cho $n=337$.

**Thử lại.** $\dfrac{338\cdot675}6=38025=195^2$.
@dap $n=337$.
@het

@bai 8 | de | | thương luôn bằng $5$
Cho $a,b$ nguyên dương, $ab>1$ và $ab-1\mid a^2+b^2$. Chứng minh rằng $\dfrac{a^2+b^2}{ab-1}=5$.
@goi Chọn cặp nhỏ nhất. Nghiệm kia cho $k\ge a^2-b^2$.
@goi Xét riêng $b=1$.
@giai
Đặt $k=\dfrac{a^2+b^2}{ab-1}$, chọn cặp $(a,b)$ cho cùng $k$ có $a+b$ nhỏ nhất, $a\ge b$.

**1. $a\ne b$.** Nếu $a=b$ thì $\dfrac{2a^2}{a^2-1}=2+\dfrac2{a^2-1}$ nguyên, $a^2-1\in\{1,2\}$, vô lí.

**2. $b=1$.** $k=\dfrac{a^2+1}{a-1}=a+1+\dfrac2{a-1}$ nên $a\in\{2,3\}$, cả hai cho $k=5$.

**3. $b\ge2$ thì vô lí.** $a$ là nghiệm của $x^2-kbx+b^2+k=0$, nghiệm kia $a'=kb-a=\dfrac{b^2+k}a$ nguyên dương, nên $a'\ge a$, $k\ge a^2-b^2$. Do $a\ge b+1$:
$$a^2+b^2=k(ab-1)\ge(a-b)(a+b)(ab-1)\ge(a+b)(ab-1)\ge(a+b)(2a-1).$$
Nhưng $(a+b)(2a-1)-(a^2+b^2)=a^2-b^2+2ab-a-b>0$, vô lí. ($a'b>1$ vì $b\ge2$ nên cặp $(a',b)$ hợp lệ.)
@het

@bai 9 | de+ | Hurwitz | phương trình kiểu Markov
Tìm tất cả các số nguyên dương $k$ sao cho phương trình $x^2+y^2+z^2=kxyz$ có nghiệm nguyên dương.
@goi Chọn nghiệm có $x+y+z$ nhỏ nhất, $x\ge y\ge z$. Khi đó $x\le\dfrac{kyz}2$.
@goi Hàm $t^2-kyzt$ giảm trên đoạn $\left[y;\dfrac{kyz}2\right]$.
@giai
**1. Chọn nghiệm nhỏ nhất.** Cho $k$ có nghiệm, chọn nghiệm có tổng nhỏ nhất, $x\ge y\ge z$. Nghiệm kia theo $x$ là $x'=kyz-x=\dfrac{y^2+z^2}x>0$, nguyên. Vậy $x'\ge x$, $x\le\dfrac{kyz}2$.

**2. Chặn $kz$.** Hàm $f(t)=t^2-kyzt+y^2+z^2$ giảm khi $t\le\dfrac{kyz}2$. Vì $y\le x$ nên $f(y)\ge f(x)=0$: $2y^2+z^2\ge ky^2z$, do đó $3y^2\ge ky^2z$, $kz\le3$.

**3. Xét các trường hợp.** $kz=1$: $k=z=1$, $x^2+y^2+1=xy$, vô lí vì $x^2+y^2\ge2xy$. $kz=2$: $x^2+y^2+z^2=2xy$, $(x-y)^2=-z^2$, vô lí. $kz=3$: $k=3$ hoặc $k=1$.

**Thử lại.** $k=3$: $(1,1,1)$. $k=1$: $(3,3,3)$.
@dap $k\in\{1,3\}$.
@het

@bai 10 | de+ | IMO 2007, Bài 5 | biến đổi rồi nhảy
Cho $a,b$ nguyên dương sao cho $4ab-1\mid(4a^2-1)^2$. Chứng minh rằng $a=b$.
@goi Nhân với $b^2$, thay $4ab\equiv1$ để được $4ab-1\mid(a-b)^2$.
@giai
**1. Rút gọn điều kiện.** Theo mod $4ab-1$: $b^2(4a^2-1)^2=(4ab\cdot a-b)^2\equiv(a-b)^2$. Vậy $4ab-1\mid(a-b)^2$.

**2. Chọn cặp nhỏ nhất.** Giả sử có cặp $a\ne b$. Đặt $k=\dfrac{(a-b)^2}{4ab-1}>0$. Trong các cặp nguyên dương $a\ne b$ cho cùng $k$, chọn cặp có $a+b$ nhỏ nhất, $a>b$.

**3. Nhảy.** $a$ là nghiệm của $x^2-(2b+4kb)x+b^2+k=0$. Nghiệm kia $a'=2b+4kb-a=\dfrac{b^2+k}a$ nguyên dương, và $a'\ne b$ vì $k>0$. Vậy $a'\ge a$, $k\ge a^2-b^2$.

**4. Mâu thuẫn.** $(a-b)^2=k(4ab-1)\ge(a-b)(a+b)(4ab-1)$ nên $a-b\ge(a+b)(4ab-1)\ge3(a+b)$, vô lí.
@het

@bai 11 | tb | | Pell với vế phải $-1$
Cho $p$ là số nguyên tố dạng $4k+1$. Chứng minh rằng phương trình $x^2-py^2=-1$ có nghiệm nguyên.
@goi Lấy nghiệm nguyên dương nhỏ nhất $(x_0,y_0)$ của $x^2-py^2=1$. Xét tính chẵn lẻ.
@goi $\dfrac{x_0-1}2$ và $\dfrac{x_0+1}2$ nguyên tố cùng nhau, tích bằng $p\left(\dfrac{y_0}2\right)^2$.
@giai
**1. Chẵn lẻ.** Gọi $(x_0,y_0)$ là nghiệm nguyên dương nhỏ nhất của $x^2-py^2=1$. Nếu $x_0$ chẵn thì $y_0$ lẻ, $x_0^2-py_0^2\equiv0-1\pmod4$, vô lí. Vậy $x_0$ lẻ, $y_0$ chẵn.

**2. Phân tích.** $\dfrac{x_0-1}2\cdot\dfrac{x_0+1}2=p\left(\dfrac{y_0}2\right)^2$. Hai thừa số là hai số nguyên liên tiếp nên nguyên tố cùng nhau. Có hai khả năng với $u,v$ nguyên dương:

a) $\dfrac{x_0-1}2=pu^2$, $\dfrac{x_0+1}2=v^2$. Trừ: $v^2-pu^2=1$ và $u<y_0$ (vì $2uv=y_0$), trái với cách chọn $(x_0,y_0)$.

b) $\dfrac{x_0-1}2=u^2$, $\dfrac{x_0+1}2=pv^2$. Trừ: $u^2-pv^2=-1$.

**3. Kết luận.** Khả năng b) xảy ra và cho nghiệm cần tìm.
@het

@bai 12 | tb | IMO Shortlist 2002, N4 | bước nhảy tạo dãy vô hạn
Có hay không số nguyên dương $m$ sao cho phương trình
$$\frac1a+\frac1b+\frac1c+\frac1{abc}=\frac m{a+b+c}$$
có vô số nghiệm nguyên dương $(a,b,c)$?
@goi Thay $a=b=c=1$ để đoán $m$.
@goi Cố định $b,c$, tích hai nghiệm theo $a$ bằng $bc+1$.
@giai
**1. Đoán $m$.** $a=b=c=1$ cho $m=12$. Với $m=12$, phương trình tương đương
$$(a+b+c)(ab+bc+ca+1)=12abc.\tag{1}$$

**2. Bước nhảy.** Coi (1) là phương trình bậc hai của $a$: hệ số của $a^2$ là $b+c$, hệ số tự do là $(b+c)(bc+1)$. Vậy tích hai nghiệm bằng $bc+1$: nếu $(a,b,c)$ là nghiệm thì $\left(\dfrac{bc+1}a,b,c\right)$ cũng thoả mãn (1).

**3. Dãy số.** Đặt $x_1=x_2=x_3=1$ và $x_{n+1}=\dfrac{x_nx_{n-1}+1}{x_{n-2}}$ với $n\ge3$. Theo bước 2, mọi bộ $(x_{n-1},x_n,x_{n+1})$ thoả mãn (1). Dãy bắt đầu $1,1,1,2,3,7,11,26,41,\dots$

**4. Các số hạng nguyên.** Từ $x_{n+1}x_{n-2}=x_nx_{n-1}+1$ và $x_nx_{n-3}=x_{n-1}x_{n-2}+1$, trừ vế theo vế rồi chuyển vế: $x_{n-2}(x_{n+1}+x_{n-1})=x_n(x_{n-1}+x_{n-3})$, tức
$$\frac{x_{n+1}+x_{n-1}}{x_n}=\frac{x_{n-1}+x_{n-3}}{x_{n-2}}.$$
Vậy tỉ số $r_n=\dfrac{x_{n+1}+x_{n-1}}{x_n}$ thoả mãn $r_n=r_{n-2}$. $r_2=2$, $r_3=\dfrac{2+1}1=3$. Do đó $x_{n+1}=2x_n-x_{n-1}$ hoặc $x_{n+1}=3x_n-x_{n-1}$ tuỳ $n$ chẵn, lẻ, nên mọi số hạng nguyên.

**5. Kết luận.** Dãy tăng từ $x_3$, cho vô số nghiệm nguyên dương với $m=12$.
@dap Có, chẳng hạn $m=12$.
@het
