# Tiếp tuyến, dồn biến, SOS

## Lý thuyết

### Phương pháp tiếp tuyến

Cần chứng minh $f(a)+f(b)+f(c)\ge k$ với $a+b+c=3x_0$ và dấu bằng tại $a=b=c=x_0$. Ta tìm hệ số $m$ để
$$f(x)\ge f(x_0)+m(x-x_0)\quad\text{với mọi } x \text{ trong miền xét}, \tag{1}$$
rồi cộng ba bất đẳng thức. Vì hiệu hai vế của (1) phải nhận $x_0$ làm nghiệm kép nên $m=f'(x_0)$. Sau khi quy đồng, hiệu luôn có nhân tử $(x-x_0)^2$: đây cũng là cách tự kiểm tra tính toán.

::: dl [Jensen]
Nếu $f$ có $f''(x)\ge0$ trên khoảng $I$ thì với $x_1,\dots,x_n\in I$:
$$\frac{f(x_1)+\dots+f(x_n)}n\ge f\left(\frac{x_1+\dots+x_n}n\right).$$
Nếu $f''(x)\le0$ thì bất đẳng thức đổi chiều.
:::

::: cm
Đặt $m$ là trung bình cộng của các $x_i$. Hàm $g(x)=f(x)-f(m)-f'(m)(x-m)$ có $g'(x)=f'(x)-f'(m)$, mà $f'$ không giảm nên $g$ đạt giá trị nhỏ nhất tại $x=m$, $g(m)=0$. Vậy $f(x_i)\ge f(m)+f'(m)(x_i-m)$. Cộng theo $i$ thì các hạng tử bậc nhất triệt tiêu.
:::

### Phương pháp SOS

Viết hiệu hai vế dưới dạng $S=S_a(b-c)^2+S_b(c-a)^2+S_c(a-b)^2$.

::: dl [Tiêu chuẩn SOS]
Giả sử $a\ge b\ge c$. Khi đó $S\ge0$ nếu có một trong các điều kiện:

1. $S_a,S_b,S_c\ge0$.
2. $S_b\ge0$, $S_a+S_b\ge0$, $S_c+S_b\ge0$.
3. $S_b,S_c\ge0$ và $a^2S_b+b^2S_a\ge0$.
:::

::: cm
2\. Vì $(a-c)^2\ge(a-b)^2+(b-c)^2$ và $S_b\ge0$ nên $S\ge(S_a+S_b)(b-c)^2+(S_c+S_b)(a-b)^2\ge0$.

3\. Từ $a\ge b\ge c$ ta có $b(a-c)\ge a(b-c)$ nên $(a-c)^2\ge\dfrac{a^2}{b^2}(b-c)^2$. Vậy $S\ge S_a(b-c)^2+S_b\cdot\dfrac{a^2}{b^2}(b-c)^2=\dfrac{(b-c)^2}{b^2}(b^2S_a+a^2S_b)\ge0$.
:::

::: bd [Các đồng nhất thức để đưa về SOS]
1. $a^2+b^2+c^2-ab-bc-ca=\dfrac12\sum(a-b)^2$.
2. $\dfrac{a^2}b+\dfrac{b^2}c+\dfrac{c^2}a-(a+b+c)=\dfrac{(a-b)^2}b+\dfrac{(b-c)^2}c+\dfrac{(c-a)^2}a$.
3. $(a+b)(b+c)(c+a)-8abc=a(b-c)^2+b(c-a)^2+c(a-b)^2$.
4. $\dfrac a{b+c}+\dfrac b{c+a}+\dfrac c{a+b}-\dfrac32=\displaystyle\sum\frac{(a-b)^2}{2(a+c)(b+c)}$.
:::

### Phương pháp dồn biến

Cần chứng minh $f(a,b,c)\ge0$ với $a+b+c$ cố định. Bước 1: chứng minh $f(a,b,c)\ge f(t,t,c)$ với $t=\dfrac{a+b}2$, thường phải chọn $c$ là số nhỏ nhất hoặc lớn nhất. Bước 2: chứng minh bất đẳng thức một biến $f(t,t,c)\ge0$. Nếu giả thiết là tích cố định thì dùng $t=\sqrt{ab}$.

## Ví dụ

::: vd
Cho $a,b,c>0$, $a^2+b^2+c^2=3$. Chứng minh rằng $\dfrac1{2-a}+\dfrac1{2-b}+\dfrac1{2-c}\ge3$.
:::
::: lg
**1. Chọn dạng tiếp tuyến theo $a^2$.** Giả thiết là tổng bình phương nên tìm $m$ để $\dfrac1{2-a}\ge1+m(a^2-1)$. Đạo hàm tại $a=1$: $1=2m$, $m=\dfrac12$. Vậy cần chứng minh $\dfrac1{2-a}\ge\dfrac{a^2+1}2$.

**2. Kiểm tra.** Vì $a\le\sqrt3<2$ nên bất đẳng thức tương đương $2\ge(2-a)(a^2+1)$, tức $a^3-2a^2+a\ge0$, $a(a-1)^2\ge0$, đúng.

**3. Cộng lại.** Vế trái không nhỏ hơn $\dfrac{a^2+b^2+c^2+3}2=3$.

**4. Dấu bằng.** $a=b=c=1$.
:::

::: vd [USAMO 2003, Bài 5]
Cho $a,b,c>0$. Chứng minh rằng
$$\frac{(2a+b+c)^2}{2a^2+(b+c)^2}+\frac{(2b+c+a)^2}{2b^2+(c+a)^2}+\frac{(2c+a+b)^2}{2c^2+(a+b)^2}\le8.$$
:::
::: lg
**1. Chuẩn hoá.** Bất đẳng thức thuần nhất bậc $0$ nên giả sử $a+b+c=3$. Hạng tử thứ nhất thành
$$f(a)=\frac{(a+3)^2}{2a^2+(3-a)^2}=\frac{a^2+6a+9}{3(a^2-2a+3)}=\frac13\left(1+\frac{8a+6}{(a-1)^2+2}\right).$$

**2. Đánh giá.** $(a-1)^2+2\ge2$ nên $f(a)\le\dfrac13(1+4a+3)=\dfrac{4a+4}3$.

**3. Cộng lại.** Vế trái không vượt quá $\dfrac{4\cdot3+12}3=8$.

**4. Dấu bằng.** $a=b=c$.
:::

::: vd
Cho $a,b,c>0$. Chứng minh rằng $\dfrac{a^2+b^2+c^2}{ab+bc+ca}+\dfrac{8abc}{(a+b)(b+c)(c+a)}\ge2$.
:::
::: lg
**1. Đưa về SOS.** Đặt $q=ab+bc+ca$, $\Pi=(a+b)(b+c)(c+a)$. Theo đồng nhất thức 1 và 3,
$$\frac{a^2+b^2+c^2}q-1-\left(1-\frac{8abc}\Pi\right)=\sum\left(\frac1{2q}-\frac c\Pi\right)(a-b)^2.$$
Nhân với $2q\Pi>0$: $S_c=\Pi-2qc=q(a+b+c)-abc-2qc=q(a+b-c)-abc$; tương tự $S_a=q(b+c-a)-abc$, $S_b=q(c+a-b)-abc$.

**2. Kiểm tra dấu.** Giả sử $a\ge b\ge c$. Khi đó $S_c\ge qa-abc\ge0$, $S_b\ge qc-abc=c(q-ab)\ge0$, và $S_a+S_b=2c(q-ab)\ge0$.

**3. Kết luận.** $(a-c)^2\ge(b-c)^2$ nên
$$S_a(b-c)^2+S_b(c-a)^2+S_c(a-b)^2\ge(S_a+S_b)(b-c)^2\ge0.$$

**4. Dấu bằng.** $a=b=c$.
:::

::: vd
Cho $a,b,c\ge0$, $a+b+c=3$. Chứng minh rằng $a^2+b^2+c^2+abc\ge4$.
:::
::: lg
**1. Dồn hai biến.** Đặt $f(a,b,c)=a^2+b^2+c^2+abc-4$, giả sử $c$ nhỏ nhất, $c\le1$. Với $t=\dfrac{a+b}2$:
$$f(a,b,c)-f(t,t,c)=\frac{(a-b)^2}2-\frac{c(a-b)^2}4=\frac{(2-c)(a-b)^2}4\ge0.$$

**2. Xét một biến.** $c=3-2t$, $1\le t\le\dfrac32$:
$$f(t,t,3-2t)=2t^2+(3-2t)^2+t^2(3-2t)-4=-2t^3+9t^2-12t+5=(t-1)^2(5-2t)\ge0.$$

**3. Dấu bằng.** $a=b=c=1$.
:::

@bai 1 | dt+ | | tiếp tuyến
Cho $a,b,c>0$, $a+b+c=1$. Chứng minh rằng $\dfrac a{1+a^2}+\dfrac b{1+b^2}+\dfrac c{1+c^2}\le\dfrac9{10}$.
@goi Tìm $m,n$ để $\dfrac x{1+x^2}\le mx+n$ với dấu bằng tại $x=\dfrac13$.
@goi $m=\dfrac{18}{25}$, $n=\dfrac3{50}$.
@giai
**1. Bất đẳng thức một biến.** Với $x>0$ chứng minh $\dfrac x{1+x^2}\le\dfrac{36x+3}{50}$. Quy đồng:
$$(36x+3)(1+x^2)-50x=36x^3+3x^2-14x+3=(3x-1)^2(4x+3)\ge0.$$

**2. Cộng lại.** Vế trái không vượt quá $\dfrac{36(a+b+c)+9}{50}=\dfrac{45}{50}=\dfrac9{10}$.

**3. Dấu bằng.** $a=b=c=\dfrac13$.
@het

@bai 2 | tinh | | tiếp tuyến
Cho $a,b,c,d>0$, $a+b+c+d=1$. Chứng minh rằng $6(a^3+b^3+c^3+d^3)\ge a^2+b^2+c^2+d^2+\dfrac18$.
@goi Xét $6x^3-x^2$ và tiếp tuyến tại $x=\dfrac14$.
@giai
**1. Bất đẳng thức một biến.** Với $x>0$ chứng minh $6x^3-x^2\ge\dfrac{5x-1}8$. Thật vậy
$$48x^3-8x^2-5x+1=(4x-1)^2(3x+1)\ge0.$$

**2. Cộng lại.** $\sum(6x^3-x^2)\ge\dfrac{5\cdot1-4}8=\dfrac18$.

**3. Dấu bằng.** $a=b=c=d=\dfrac14$.
@het

@bai 3 | tinh | | tiếp tuyến
Cho $a,b,c>0$, $a+b+c=3$. Chứng minh rằng $\dfrac1{a^2+b+c}+\dfrac1{b^2+c+a}+\dfrac1{c^2+a+b}\le1$.
@goi Thay $b+c=3-a$.
@goi Chứng minh $\dfrac1{a^2-a+3}\le\dfrac{4-a}9$ với $0<a<3$.
@giai
**1. Đưa về một biến.** $a^2+b+c=a^2-a+3>0$.

**2. Tiếp tuyến.** Với $0<a<3$ chứng minh $\dfrac1{a^2-a+3}\le\dfrac{4-a}9$. Tương đương
$$(4-a)(a^2-a+3)-9=-a^3+5a^2-7a+3=(a-1)^2(3-a)\ge0.$$

**3. Cộng lại.** Vế trái không vượt quá $\dfrac{12-3}9=1$.

**4. Dấu bằng.** $a=b=c=1$.
@het

@bai 4 | tinh | | SOS đơn giản
Cho $a,b,c>0$. Chứng minh rằng $\dfrac{a^2}b+\dfrac{b^2}c+\dfrac{c^2}a\ge\dfrac{3(a^2+b^2+c^2)}{a+b+c}$.
@goi Trừ $a+b+c$ ở hai vế rồi viết mỗi vế thành tổng các $(a-b)^2$.
@giai
**1. Trừ $a+b+c$ ở hai vế.** Vế trái: $\dfrac{(a-b)^2}b+\dfrac{(b-c)^2}c+\dfrac{(c-a)^2}a$. Vế phải:
$$\frac{3(a^2+b^2+c^2)-(a+b+c)^2}{a+b+c}=\frac{(a-b)^2+(b-c)^2+(c-a)^2}{a+b+c}.$$

**2. So sánh từng hệ số.** $\dfrac1b>\dfrac1{a+b+c}$, $\dfrac1c>\dfrac1{a+b+c}$, $\dfrac1a>\dfrac1{a+b+c}$. Vậy vế trái không nhỏ hơn vế phải.

**3. Dấu bằng.** $a=b=c$.
@het

@bai 5 | tinh | | Jensen
Cho tam giác $ABC$. Chứng minh rằng $\sin A+\sin B+\sin C\le\dfrac{3\sqrt3}2$ và $\sin A\sin B\sin C\le\dfrac{3\sqrt3}8$.
@goi Hàm $\sin x$ có đạo hàm cấp hai âm trên $(0,\pi)$.
@giai
**1. Bất đẳng thức thứ nhất.** $f(x)=\sin x$ có $f''(x)=-\sin x\le0$ trên $(0,\pi)$. Theo Jensen
$$\sin A+\sin B+\sin C\le3\sin\frac{A+B+C}3=3\sin60^\circ=\frac{3\sqrt3}2.$$

**2. Bất đẳng thức thứ hai.** Theo AM-GM, $\sin A\sin B\sin C\le\left(\dfrac{\sin A+\sin B+\sin C}3\right)^3\le\left(\dfrac{\sqrt3}2\right)^3=\dfrac{3\sqrt3}8$.

**3. Dấu bằng.** Tam giác $ABC$ đều.
@het

@bai 6 | tinh+ | Olympic Nhật Bản 1997 | tiếp tuyến, chuẩn hoá
Cho $a,b,c>0$. Chứng minh rằng
$$\frac{(b+c-a)^2}{(b+c)^2+a^2}+\frac{(c+a-b)^2}{(c+a)^2+b^2}+\frac{(a+b-c)^2}{(a+b)^2+c^2}\ge\frac35.$$
@goi Chuẩn hoá $a+b+c=3$.
@goi Chứng minh $\dfrac{(3-2a)^2}{(3-a)^2+a^2}\ge\dfrac{23-18a}{25}$.
@giai
**1. Chuẩn hoá $a+b+c=3$.** Hạng tử đầu bằng $\dfrac{(3-2a)^2}{(3-a)^2+a^2}=\dfrac{4a^2-12a+9}{2a^2-6a+9}$.

**2. Tiếp tuyến.** Chứng minh $\dfrac{4a^2-12a+9}{2a^2-6a+9}\ge\dfrac{23-18a}{25}$. Quy đồng, hiệu hai vế có tử là
$$25(4a^2-12a+9)-(23-18a)(2a^2-6a+9)=36a^3-54a^2+18=18(a-1)^2(2a+1)\ge0.$$

**3. Cộng lại.** Vế trái không nhỏ hơn $\dfrac{69-54}{25}=\dfrac35$.

**4. Dấu bằng.** $a=b=c$.
@het

@bai 7 | de | | pqr, Schur
Cho $a,b,c\ge0$, $a+b+c=2$. Chứng minh rằng $a^2b^2+b^2c^2+c^2a^2+abc\le1$.
@goi Đặt $q=ab+bc+ca$, $r=abc$. Vế trái bằng $q^2-3r$.
@goi Trường hợp $q\le1$ dễ. Khi $q>1$, dùng Schur để chặn dưới $r$.
@giai
**1. Đưa về $q,r$.** $a^2b^2+b^2c^2+c^2a^2=q^2-2pr=q^2-4r$ với $p=2$. Cần chứng minh $q^2-3r\le1$.

**2. Trường hợp $q\le1$.** $q^2-3r\le q^2\le1$.

**3. Trường hợp $q>1$.** Schur: $p^3-4pq+9r\ge0$ cho $r\ge\dfrac{8(q-1)}9$. Khi đó
$$q^2-3r-1\le q^2-1-\frac{8(q-1)}3=\frac{(q-1)(3q-5)}3<0,$$
vì $1<q\le\dfrac{p^2}3=\dfrac43<\dfrac53$.

**4. Dấu bằng.** $q=1$, $r=0$: một số bằng $0$, hai số kia có tổng $2$ và tích $1$. Vậy $(1,1,0)$ và các hoán vị.
@het

@bai 8 | tb | IMO 1999, Bài 2 | chuẩn hoá, AM-GM
Cho số nguyên $n\ge2$. Tìm hằng số $C$ nhỏ nhất sao cho với mọi $x_1,\dots,x_n\ge0$:
$$\sum_{1\le i<j\le n}x_ix_j(x_i^2+x_j^2)\le C\left(\sum_{i=1}^nx_i\right)^4.$$
@goi Thử $n=2$ để đoán $C$.
@goi Thay $x_i^2+x_j^2$ bởi $\sum x_k^2$.
@goi Đặt $M=\sum x_k^2$, $q=\sum_{i<j}x_ix_j$. $M+2q=\left(\sum x_i\right)^2$.
@giai
**1. Chặn dưới của $C$.** Lấy $x_1=x_2=1$, các số còn lại bằng $0$: $2\le16C$, nên $C\ge\dfrac18$.

**2. Chứng minh $C=\dfrac18$ thoả mãn.** Đặt $M=\sum x_k^2$, $q=\sum_{i<j}x_ix_j$. Vì $x_i^2+x_j^2\le M$ nên
$$\sum_{i<j}x_ix_j(x_i^2+x_j^2)\le Mq=\frac12\cdot M\cdot2q\le\frac12\left(\frac{M+2q}2\right)^2=\frac18\left(\sum x_i\right)^4.$$

**3. Dấu bằng.** $M=2q$, và $x_ix_j(M-x_i^2-x_j^2)=0$ với mọi $i<j$, tức có nhiều nhất hai số khác $0$; khi đó $M=2q$ cho hai số đó bằng nhau.
@dap $C=\dfrac18$.
@het

@bai 9 | tb | | sắp thứ tự, AM-GM
Cho $a,b,c\ge0$, $a+b+c=3$. Chứng minh rằng $(a^2-ab+b^2)(b^2-bc+c^2)(c^2-ca+a^2)\le12$.
@goi Giả sử $a\ge b\ge c$. So sánh $b^2-bc+c^2$ với $b^2$.
@goi Còn $a^2b^2(a^2-ab+b^2)$ với $a+b\le3$. Đặt $x=ab$.
@giai
**1. Bỏ $c$.** Do tính đối xứng giả sử $a\ge b\ge c$. Khi đó $b^2-bc+c^2=b^2-c(b-c)\le b^2$ và $c^2-ca+a^2\le a^2$. Vế trái không vượt quá
$$a^2b^2(a^2-ab+b^2)=a^2b^2\big((a+b)^2-3ab\big)\le x^2(9-3x),\quad x=ab.$$

**2. AM-GM.** $x\le\dfrac{(a+b)^2}4\le\dfrac94<3$ nên
$$x^2(9-3x)=12\cdot\frac x2\cdot\frac x2\cdot(3-x)\le12\left(\frac{\frac x2+\frac x2+3-x}3\right)^3=12.$$

**3. Dấu bằng.** $c=0$, $a+b=3$, $x=2$: $(a,b,c)=(2,1,0)$ và các hoán vị.
@het

@bai 10 | kho | Iran 1996 | SOS
Cho $a,b,c>0$. Chứng minh rằng
$$(ab+bc+ca)\left(\frac1{(a+b)^2}+\frac1{(b+c)^2}+\frac1{(c+a)^2}\right)\ge\frac94.$$
@goi Đặt $x=b+c$, $y=c+a$, $z=a+b$ (ba cạnh một tam giác). Viết $4(ab+bc+ca)$ theo $x,y,z$.
@goi Đưa về $\sum\left(\dfrac2{yz}-\dfrac1{x^2}\right)(y-z)^2\ge0$.
@goi Giả sử $x\ge y\ge z$. Chỉ có hệ số của $(x-y)^2$ có thể âm. Dùng $y+z>x$.
@giai
**1. Đổi biến.** Đặt $x=b+c,y=c+a,z=a+b$. Khi đó $4(ab+bc+ca)=2xy+2yz+2zx-x^2-y^2-z^2$, và $x,y,z$ là ba cạnh của một tam giác. Cần chứng minh
$$(2xy+2yz+2zx-x^2-y^2-z^2)\left(\frac1{x^2}+\frac1{y^2}+\frac1{z^2}\right)\ge9.$$

**2. Đưa về SOS.** Hiệu hai vế bằng
$$S_x(y-z)^2+S_y(z-x)^2+S_z(x-y)^2,\qquad S_x=\frac2{yz}-\frac1{x^2},\ S_y=\frac2{zx}-\frac1{y^2},\ S_z=\frac2{xy}-\frac1{z^2}.$$

**3. Dấu của các hệ số.** Giả sử $x\ge y\ge z$. $S_x>0$ vì $2x^2>yz$. $S_y\ge0$ vì $2y\ge y+z>x$ và $y\ge z$ nên $2y^2\ge xz$.

**4. Xử lí $S_z$.** Có $z(x-z)\ge y(x-y)$ vì tương đương $(y-z)(y+z-x)\ge0$. Vậy $(x-z)^2\ge\dfrac{y^2}{z^2}(x-y)^2$ và
$$S_y(x-z)^2+S_z(x-y)^2\ge\frac{(x-y)^2}{z^2}\big(y^2S_y+z^2S_z\big).$$
Mà $y^2S_y+z^2S_z=\dfrac{2y^2}{xz}+\dfrac{2z^2}{xy}-2=\dfrac{2(y^3+z^3-xyz)}{xyz}\ge0$, vì $y^3+z^3=(y+z)(y^2-yz+z^2)\ge x\cdot yz$.

**5. Dấu bằng.** $x=y=z$, tức $a=b=c$. (Đẳng thức còn đạt ở biên khi $a=b$, $c=0$ nếu cho phép số $0$.)
@het
