# Đổi biến, hoán vị, Chebyshev, Schur

## Lý thuyết

::: dl [Bất đẳng thức hoán vị]
Cho $a_1\le a_2\le\dots\le a_n$ và $b_1\le b_2\le\dots\le b_n$. Với mọi hoán vị $\sigma$ của $\{1,\dots,n\}$:
$$\sum_{i=1}^na_ib_{n+1-i}\le\sum_{i=1}^na_ib_{\sigma(i)}\le\sum_{i=1}^na_ib_i.$$
:::

::: cm
Chỉ cần chứng minh vế phải; vế trái suy ra khi thay $b_i$ bởi $-b_{n+1-i}$. Trong các hoán vị cho tổng lớn nhất, chọn $\sigma$ có nhiều điểm bất động nhất. Nếu $\sigma$ không là đồng nhất, gọi $i$ là chỉ số nhỏ nhất có $\sigma(i)\ne i$, khi đó $\sigma(i)=k>i$ và $\sigma(j)=i$ với $j>i$. Đổi $\sigma(i)$ và $\sigma(j)$ cho nhau, tổng thay đổi một lượng
$$(a_ib_i+a_jb_k)-(a_ib_k+a_jb_i)=(a_j-a_i)(b_k-b_i)\ge0,$$
tổng không giảm mà số điểm bất động tăng, vô lí.
:::

::: dl [Chebyshev]
Nếu $a_1\le\dots\le a_n$ và $b_1\le\dots\le b_n$ thì
$$n\sum_{i=1}^na_ib_i\ge\left(\sum_{i=1}^na_i\right)\left(\sum_{i=1}^nb_i\right).$$
Nếu hai dãy ngược chiều thì bất đẳng thức đổi chiều.
:::

::: cm
$n\sum a_ib_i-\sum a_i\sum b_i=\dfrac12\displaystyle\sum_{i,j}(a_i-a_j)(b_i-b_j)\ge0$.
:::

::: dl [Schur]
Với $a,b,c\ge0$ và $t>0$:
$$a^t(a-b)(a-c)+b^t(b-c)(b-a)+c^t(c-a)(c-b)\ge0.$$
Dấu bằng khi $a=b=c$ hoặc hai số bằng nhau, số còn lại bằng $0$.
:::

::: cm
Do tính đối xứng giả sử $a\ge b\ge c$. Hạng tử thứ ba không âm. Tổng hai hạng tử đầu bằng
$$(a-b)\big(a^t(a-c)-b^t(b-c)\big)\ge0$$
vì $a^t\ge b^t$ và $a-c\ge b-c\ge0$.
:::

::: hq [Các dạng của Schur bậc 1]
Với $a,b,c\ge0$, đặt $p=a+b+c$, $q=ab+bc+ca$, $r=abc$:

1. $a^3+b^3+c^3+3abc\ge ab(a+b)+bc(b+c)+ca(c+a)$.
2. $abc\ge(a+b-c)(b+c-a)(c+a-b)$.
3. $p^3-4pq+9r\ge0$.
4. $a^2+b^2+c^2+\dfrac{9abc}{a+b+c}\ge2(ab+bc+ca)$ (khi $a+b+c>0$).
:::

::: cy
Các phép đổi biến phải biết:

- $abc=1$: đặt $a=\dfrac xy,\ b=\dfrac yz,\ c=\dfrac zx$; hoặc $a=\dfrac{yz}{x^2},\dots$; hoặc $a=x^3,\ b=y^3,\ c=z^3$ với $xyz=1$.
- $a,b,c$ là ba cạnh tam giác: đặt $a=y+z,\ b=z+x,\ c=x+y$ với $x,y,z>0$.
- Bất đẳng thức thuần nhất: được chuẩn hoá $a+b+c=1$, hoặc $abc=1$, hoặc $ab+bc+ca=3$ tuỳ ý.
:::

## Ví dụ

::: vd
Cho $a,b,c>0$. Chứng minh rằng $\dfrac{a^2+b^2}{2c}+\dfrac{b^2+c^2}{2a}+\dfrac{c^2+a^2}{2b}\ge a+b+c$.
:::
::: lg
**1. Sắp thứ tự.** Do tính đối xứng giả sử $a\ge b\ge c$. Khi đó $a^2\ge b^2\ge c^2$ còn $\dfrac1a\le\dfrac1b\le\dfrac1c$.

**2. Hoán vị.** Tổng nhỏ nhất là khi ghép ngược chiều: $a^2\cdot\dfrac1a+b^2\cdot\dfrac1b+c^2\cdot\dfrac1c=a+b+c$. Vậy
$$\frac{a^2}b+\frac{b^2}c+\frac{c^2}a\ge a+b+c,\qquad\frac{b^2}a+\frac{c^2}b+\frac{a^2}c\ge a+b+c.$$

**3. Cộng lại** rồi chia $2$ được điều phải chứng minh. Dấu bằng: $a=b=c$.
:::

::: vd
Cho $a,b,c>0$, $abc=1$. Chứng minh rằng $\dfrac1{1+2a}+\dfrac1{1+2b}+\dfrac1{1+2c}\ge1$.
:::
::: lg
**1. Đổi biến.** Đặt $a=\dfrac{yz}{x^2},b=\dfrac{zx}{y^2},c=\dfrac{xy}{z^2}$ với $x,y,z>0$ (chọn $x=\dfrac1{\sqrt[3]a}$, tương tự). Khi đó $\dfrac1{1+2a}=\dfrac{x^2}{x^2+2yz}$.

**2. Dạng cộng mẫu.** Vế trái không nhỏ hơn $\dfrac{(x+y+z)^2}{x^2+y^2+z^2+2(xy+yz+zx)}=1$.

**3. Dấu bằng.** $\dfrac x{x^2+2yz}=\dfrac y{y^2+2zx}=\dfrac z{z^2+2xy}$, tức $x=y=z$, $a=b=c=1$.
:::

::: vd
Cho $a,b,c\ge0$, $a+b+c=1$. Chứng minh rằng $4(ab+bc+ca)\le1+9abc$.
:::
::: lg
Đặt $q=ab+bc+ca$, $r=abc$. Schur dạng 3 với $p=1$: $1-4q+9r\ge0$, chính là điều phải chứng minh. Dấu bằng khi $a=b=c=\dfrac13$ hoặc hai số bằng $\dfrac12$, số còn lại bằng $0$.
:::

::: vd [IMO 2008, Bài 2]
Cho các số thực $x,y,z$ khác $1$ thoả mãn $xyz=1$. Chứng minh rằng
$$\frac{x^2}{(x-1)^2}+\frac{y^2}{(y-1)^2}+\frac{z^2}{(z-1)^2}\ge1.$$
:::
::: lg
**1. Đổi biến.** Đặt $a=\dfrac x{x-1},b=\dfrac y{y-1},c=\dfrac z{z-1}$. Khi đó $x=\dfrac a{a-1}$ và $xyz=1$ thành $abc=(a-1)(b-1)(c-1)$, tức
$$(a+b+c)-(ab+bc+ca)=1. \tag{1}$$

**2. Biến đổi.** Từ (1), $a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=(a+b+c)^2-2(a+b+c)+2$. Vậy
$$a^2+b^2+c^2-1=(a+b+c-1)^2\ge0.$$

**3. Dấu bằng.** $a+b+c=1$, $ab+bc+ca=0$, có vô số nghiệm, ví dụ $a=b=\dfrac23,c=-\dfrac13$, ứng với $x=y=-2,z=\dfrac14$.
:::

@bai 1 | dt | | đổi biến $abc=1$
Cho $a,b,c>0$, $abc=1$. Chứng minh rằng $\dfrac1{1+a+ab}+\dfrac1{1+b+bc}+\dfrac1{1+c+ca}=1$.
@goi Nhân tử và mẫu của phân số thứ hai với $a$, phân số thứ ba với $ab$.
@giai
**1. Phân số thứ hai.** $\dfrac1{1+b+bc}=\dfrac a{a+ab+abc}=\dfrac a{1+a+ab}$.

**2. Phân số thứ ba.** $\dfrac1{1+c+ca}=\dfrac{ab}{ab+abc+a\cdot abc}=\dfrac{ab}{1+a+ab}$.

**3. Cộng lại.** Tổng bằng $\dfrac{1+a+ab}{1+a+ab}=1$.
@het

@bai 2 | dt+ | | hoán vị
Cho $a,b,c>0$. Chứng minh rằng $a^3+b^3+c^3\ge a^2b+b^2c+c^2a$ bằng hai cách: dùng bất đẳng thức hoán vị và dùng AM-GM.
@goi Hai bộ số là $(a^2,b^2,c^2)$ và $(a,b,c)$.
@giai
**1. Hoán vị.** Hai bộ $(a^2,b^2,c^2)$ và $(a,b,c)$ cùng thứ tự nên tổng ghép cùng chiều $a^2\cdot a+b^2\cdot b+c^2\cdot c$ là lớn nhất, không nhỏ hơn $a^2b+b^2c+c^2a$.

**2. AM-GM.** $a^3+a^3+b^3\ge3a^2b$, $b^3+b^3+c^3\ge3b^2c$, $c^3+c^3+a^3\ge3c^2a$. Cộng lại rồi chia cho $3$.

**3. Dấu bằng.** $a=b=c$.
@het

@bai 3 | tinh | APMO 1996, Bài 5 | cạnh tam giác
Cho $a,b,c$ là độ dài ba cạnh của một tam giác. Chứng minh rằng
$$\sqrt{a+b-c}+\sqrt{b+c-a}+\sqrt{c+a-b}\le\sqrt a+\sqrt b+\sqrt c.$$
@goi Tổng của hai biểu thức dưới căn ở vế trái bằng bao nhiêu?
@goi $\sqrt u+\sqrt v\le\sqrt{2(u+v)}$.
@giai
**1. Ghép từng cặp.** $(a+b-c)+(c+a-b)=2a$. Với $u,v\ge0$ có $\sqrt u+\sqrt v\le\sqrt{2(u+v)}$ nên
$$\sqrt{a+b-c}+\sqrt{c+a-b}\le\sqrt{4a}=2\sqrt a.$$

**2. Cộng lại.** Cộng ba bất đẳng thức tương tự rồi chia cho $2$.

**3. Dấu bằng.** $a+b-c=b+c-a=c+a-b$, tức $a=b=c$.
@het

@bai 4 | tinh | | Chebyshev
Cho $a,b,c>0$, $a^2+b^2+c^2\ge1$. Chứng minh rằng $\dfrac{a^3}{b+c}+\dfrac{b^3}{c+a}+\dfrac{c^3}{a+b}\ge\dfrac12$.
@goi Giả sử $a\ge b\ge c$. Hai dãy $a^2,b^2,c^2$ và $\dfrac a{b+c},\dfrac b{c+a},\dfrac c{a+b}$ cùng chiều.
@giai
**1. Sắp thứ tự.** Do tính đối xứng giả sử $a\ge b\ge c$. Khi đó $a^2\ge b^2\ge c^2$ và $\dfrac a{b+c}\ge\dfrac b{c+a}\ge\dfrac c{a+b}$.

**2. Chebyshev.**
$$\sum a^2\cdot\frac a{b+c}\ge\frac13(a^2+b^2+c^2)\left(\frac a{b+c}+\frac b{c+a}+\frac c{a+b}\right).$$

**3. Nesbitt.** Tổng trong ngoặc sau không nhỏ hơn $\dfrac32$, và $a^2+b^2+c^2\ge1$, nên vế trái không nhỏ hơn $\dfrac12$.

**4. Dấu bằng.** $a=b=c=\dfrac1{\sqrt3}$.
@het

@bai 5 | tinh+ | | đổi biến $abc=1$
Cho $a,b,c>0$, $abc=1$. Chứng minh rằng $\dfrac1{a+b+1}+\dfrac1{b+c+1}+\dfrac1{c+a+1}\le1$.
@goi Đặt $a=x^3,b=y^3,c=z^3$ với $xyz=1$ rồi dùng $x^3+y^3\ge xy(x+y)$.
@giai
**1. Đổi biến.** Đặt $a=x^3,b=y^3,c=z^3$, $xyz=1$.

**2. Đánh giá mẫu.** $a+b+1=x^3+y^3+xyz\ge xy(x+y)+xyz=xy(x+y+z)$ nên
$$\frac1{a+b+1}\le\frac1{xy(x+y+z)}=\frac z{x+y+z}.$$

**3. Cộng lại.** Vế trái không vượt quá $\dfrac{x+y+z}{x+y+z}=1$.

**4. Dấu bằng.** $a=b=c=1$.
@het

@bai 6 | de | | giả sử hai số cùng phía
Cho $a,b,c\ge0$. Chứng minh rằng $a^2+b^2+c^2+2abc+1\ge2(ab+bc+ca)$.
@goi Trong ba số $a-1,b-1,c-1$ có hai số cùng dấu, giả sử $(a-1)(b-1)\ge0$.
@goi Viết hiệu hai vế thành $(a-b)^2+(c-1)^2+\dots$
@giai
**1. Chọn hai số cùng phía.** Trong ba số $a-1,b-1,c-1$ có hai số có tích không âm, giả sử $(a-1)(b-1)\ge0$.

**2. Biến đổi hiệu.**
$$\begin{aligned}
&a^2+b^2+c^2+2abc+1-2(ab+bc+ca)\\
&=(a-b)^2+(c-1)^2+2c-2bc-2ca+2abc\\
&=(a-b)^2+(c-1)^2+2c(a-1)(b-1)\ge0.
\end{aligned}$$

**3. Dấu bằng.** $a=b$, $c=1$ và $(a-1)(b-1)=0$, tức $a=b=c=1$.
@het

@bai 7 | de+ | | điều kiện $a^2+b^2+c^2+abc=4$
Cho $a,b,c\ge0$, $a^2+b^2+c^2+abc=4$. Chứng minh rằng $a+b+c\le3$.
@goi Xem giả thiết là phương trình bậc hai theo $a$.
@goi $\Delta=(4-b^2)(4-c^2)$. Dùng AM-GM cho căn.
@giai
**1. Giải theo $a$.** $a^2+bc\cdot a+b^2+c^2-4=0$. Từ giả thiết $b,c\le2$ và $\Delta=b^2c^2-4b^2-4c^2+16=(4-b^2)(4-c^2)\ge0$. Vì $a\ge0$ nên
$$a=\frac{-bc+\sqrt{(4-b^2)(4-c^2)}}2\le\frac{-bc+\frac{8-b^2-c^2}2}2=\frac{8-(b+c)^2}4.$$

**2. Đánh giá tổng.** Đặt $t=b+c$:
$$a+b+c\le\frac{8-t^2}4+t=3-\frac{(t-2)^2}4\le3.$$

**3. Dấu bằng.** $t=2$ và $b=c$, tức $b=c=1$, $a=1$.
@het

@bai 8 | tinh+ | IMO 1978, Bài 5 | hoán vị
Cho $a_1,a_2,\dots,a_n$ là các số nguyên dương đôi một khác nhau. Chứng minh rằng
$$\sum_{k=1}^n\frac{a_k}{k^2}\ge\sum_{k=1}^n\frac1k.$$
@goi Sắp $a_1,\dots,a_n$ theo thứ tự tăng thành $b_1<b_2<\dots<b_n$. $b_k$ ít nhất bằng bao nhiêu?
@giai
**1. Sắp thứ tự.** Gọi $b_1<b_2<\dots<b_n$ là dãy $a_1,\dots,a_n$ xếp tăng dần. Vì $1>\dfrac1{2^2}>\dots>\dfrac1{n^2}$, theo bất đẳng thức hoán vị
$$\sum_{k=1}^n\frac{a_k}{k^2}\ge\sum_{k=1}^n\frac{b_k}{k^2}.$$

**2. Chặn $b_k$.** Các $b_k$ là số nguyên dương tăng dần nên $b_k\ge k$. Vậy vế phải không nhỏ hơn $\sum\dfrac k{k^2}=\sum\dfrac1k$.

**3. Dấu bằng.** $a_k=k$ với mọi $k$.
@het

@bai 9 | tb | IMO 1983, Bài 6 | cạnh tam giác
Cho $a,b,c$ là độ dài ba cạnh của một tam giác. Chứng minh rằng
$$a^2b(a-b)+b^2c(b-c)+c^2a(c-a)\ge0.$$
@goi Đặt $a=y+z,b=z+x,c=x+y$ rồi khai triển.
@goi Thu được $xy^3+yz^3+zx^3\ge xyz(x+y+z)$.
@giai
**1. Đổi biến.** Đặt $a=y+z,b=z+x,c=x+y$ với $x,y,z>0$. Khai triển và rút gọn, vế trái bằng
$$2\big(xy^3+yz^3+zx^3-xyz(x+y+z)\big).$$

**2. Chia cho $xyz$.** Cần chứng minh $\dfrac{y^2}z+\dfrac{z^2}x+\dfrac{x^2}y\ge x+y+z$.

**3. Dạng cộng mẫu.** $\dfrac{y^2}z+\dfrac{z^2}x+\dfrac{x^2}y\ge\dfrac{(x+y+z)^2}{x+y+z}=x+y+z$.

**4. Dấu bằng.** $x=y=z$, tức $a=b=c$.
@het

@bai 10 | tb | USAMO 2001, Bài 3 | điều kiện $a^2+b^2+c^2+abc=4$
Cho $a,b,c\ge0$, $a^2+b^2+c^2+abc=4$. Chứng minh rằng $0\le ab+bc+ca-abc\le2$.
@goi Vế trái: trong ba số có một số không vượt quá $1$.
@goi Vế phải: giả sử $(b-1)(c-1)\ge0$. Từ $b^2+c^2\ge2bc$ suy ra $bc\le2-a$.
@giai
**1. Vế trái.** Nếu cả ba số lớn hơn $1$ thì $a^2+b^2+c^2+abc>4$, vô lí. Giả sử $a\le1$, khi đó
$$ab+bc+ca-abc\ge bc(1-a)\ge0.$$

**2. Vế phải, chặn $bc$.** Trong ba số $a-1,b-1,c-1$ có hai số có tích không âm, giả sử $(b-1)(c-1)\ge0$. Từ giả thiết $4=a^2+b^2+c^2+abc\ge a^2+2bc+abc$ nên $bc(2+a)\le4-a^2$, tức $bc\le2-a$.

**3. Vế phải, kết luận.**
$$ab+bc+ca-abc\le ab+(2-a)+ac-abc=2-a(1-b-c+bc)=2-a(1-b)(1-c)\le2.$$

**4. Dấu bằng.** Vế trái: ví dụ $(2,0,0)$. Vế phải: $a=b=c=1$, hoặc $(0,\sqrt2,\sqrt2)$ và các hoán vị.
@het

@bai 11 | tb | | Schur, pqr
Cho $a,b,c\ge0$, $a+b+c=3$. Chứng minh rằng $a^3+b^3+c^3+ab+bc+ca\ge6$.
@goi Đặt $q=ab+bc+ca$, $r=abc$. Viết $a^3+b^3+c^3$ theo $q,r$.
@goi Dùng Schur để chặn dưới $r$ khi $q\ge\dfrac94$.
@giai
**1. Đưa về $q,r$.** $a^3+b^3+c^3=p^3-3pq+3r=27-9q+3r$ với $p=3$. Cần chứng minh $27-9q+3r+q\ge6$, tức
$$21-8q+3r\ge0. \tag{1}$$

**2. Dùng Schur.** $p^3-4pq+9r\ge0$ cho $r\ge\dfrac{12q-27}9=\dfrac{4q-9}3$. Vậy vế trái (1) không nhỏ hơn
$$21-8q+4q-9=12-4q\ge0,$$
vì $q\le\dfrac{p^2}3=3$.

**3. Dấu bằng.** $q=3$, tức $a=b=c=1$.
@het

@bai 12 | tb+ | | đổi biến, Schur
Cho $a,b,c>0$, $abc=1$. Chứng minh rằng $a^2+b^2+c^2+3\ge a+b+c+ab+bc+ca$.
@goi Dùng kết quả Bài 6 của chương này với $abc=1$.
@goi Kết hợp với $a^2+b^2+c^2+3\ge2(a+b+c)$.
@giai
**1. Bất đẳng thức thứ nhất.** Theo Bài 6, $a^2+b^2+c^2+2abc+1\ge2(ab+bc+ca)$. Với $abc=1$:
$$a^2+b^2+c^2+3\ge2(ab+bc+ca). \tag{1}$$

**2. Bất đẳng thức thứ hai.** $a^2+1\ge2a$, $b^2+1\ge2b$, $c^2+1\ge2c$ nên
$$a^2+b^2+c^2+3\ge2(a+b+c). \tag{2}$$

**3. Kết luận.** Cộng (1) và (2) rồi chia cho $2$.

**4. Dấu bằng.** $a=b=c=1$.
@het
