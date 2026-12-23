# Bất đẳng thức Cauchy-Schwarz và Hölder

## Lý thuyết

::: dl [Cauchy-Schwarz]
Với các số thực $a_1,\dots,a_n$ và $b_1,\dots,b_n$:
$$(a_1^2+\dots+a_n^2)(b_1^2+\dots+b_n^2)\ge(a_1b_1+\dots+a_nb_n)^2.$$
Dấu bằng xảy ra khi và chỉ khi hai bộ số tỉ lệ: $a_ib_j=a_jb_i$ với mọi $i,j$.
:::

::: cm
Hiệu hai vế bằng $\displaystyle\sum_{1\le i<j\le n}(a_ib_j-a_jb_i)^2\ge0$ (đẳng thức Lagrange).
:::

::: hq [Dạng cộng mẫu, còn gọi là dạng Engel]
Với $x_i$ là số thực và $y_i>0$:
$$\frac{x_1^2}{y_1}+\frac{x_2^2}{y_2}+\dots+\frac{x_n^2}{y_n}\ge\frac{(x_1+x_2+\dots+x_n)^2}{y_1+y_2+\dots+y_n}.$$
Dấu bằng xảy ra khi và chỉ khi $\dfrac{x_1}{y_1}=\dots=\dfrac{x_n}{y_n}$.
:::

::: cm
Áp dụng Cauchy-Schwarz với $a_i=\dfrac{x_i}{\sqrt{y_i}}$, $b_i=\sqrt{y_i}$.
:::

::: hq [Hai dạng hay dùng]
1. $(1+1+\dots+1)(a_1+\dots+a_n)\ge(\sqrt{a_1}+\dots+\sqrt{a_n})^2$ với $a_i\ge0$.
2. (Minkowski) $\sqrt{a^2+b^2}+\sqrt{c^2+d^2}\ge\sqrt{(a+c)^2+(b+d)^2}$.
:::

::: dl [Hölder]
Với các số dương, tích của $k$ tổng không nhỏ hơn luỹ thừa bậc $k$ của tổng các căn bậc $k$. Dạng $k=3$:
$$(a_1^3+a_2^3+a_3^3)(b_1^3+b_2^3+b_3^3)(c_1^3+c_2^3+c_3^3)\ge(a_1b_1c_1+a_2b_2c_2+a_3b_3c_3)^3.$$
:::

::: cm
Đặt $A,B,C$ là ba tổng ở vế trái. Theo AM-GM, với $i=1,2,3$:
$$\frac{a_i^3}A+\frac{b_i^3}B+\frac{c_i^3}C\ge\frac{3a_ib_ic_i}{\sqrt[3]{ABC}}.$$
Cộng theo $i$: $3\ge\dfrac{3\sum a_ib_ic_i}{\sqrt[3]{ABC}}$, lập phương hai vế được điều phải chứng minh. Trường hợp $k$ và số hạng tử bất kì làm giống hệt.
:::

::: cy
Hai việc cần làm mỗi khi dùng dạng cộng mẫu:

- Nếu tử chưa là bình phương thì nhân cả tử và mẫu để có bình phương: $\dfrac a{b+c}=\dfrac{a^2}{ab+ac}$. Chọn lượng nhân sao cho tổng các mẫu mới đối xứng, dễ so sánh với tử.
- Kiểm tra dấu bằng của đề có làm $\dfrac{x_i}{y_i}$ bằng nhau hay không. Nếu không thì cách nhân đó sẽ hỏng.
:::

## Ví dụ

::: vd [Nesbitt]
Cho $a,b,c>0$. Chứng minh rằng $\dfrac a{b+c}+\dfrac b{c+a}+\dfrac c{a+b}\ge\dfrac32$.
:::
::: lg
**1. Tạo bình phương.** $\dfrac a{b+c}+\dfrac b{c+a}+\dfrac c{a+b}=\dfrac{a^2}{ab+ac}+\dfrac{b^2}{bc+ba}+\dfrac{c^2}{ca+cb}\ge\dfrac{(a+b+c)^2}{2(ab+bc+ca)}$.

**2. Kết luận.** $(a+b+c)^2\ge3(ab+bc+ca)$ nên vế phải không nhỏ hơn $\dfrac32$.

**3. Dấu bằng.** $a=b=c$.
:::

::: vd [IMO Shortlist 1993]
Cho $a,b,c,d>0$. Chứng minh rằng
$$\frac a{b+2c+3d}+\frac b{c+2d+3a}+\frac c{d+2a+3b}+\frac d{a+2b+3c}\ge\frac23.$$
:::
::: lg
**1. Tạo bình phương.** Nhân tử và mẫu của mỗi phân số với tử của nó. Tổng các mẫu mới là
$$a(b+2c+3d)+b(c+2d+3a)+c(d+2a+3b)+d(a+2b+3c)=4(ab+ac+ad+bc+bd+cd).$$
Vậy vế trái không nhỏ hơn $\dfrac{(a+b+c+d)^2}{4Q}$ với $Q=ab+ac+ad+bc+bd+cd$.

**2. So sánh.** $3(a+b+c+d)^2-8Q=3(a^2+b^2+c^2+d^2)-2Q=\sum_{i<j}(x_i-x_j)^2\ge0$, với $x_i$ là bốn số $a,b,c,d$. Suy ra $\dfrac{(a+b+c+d)^2}{4Q}\ge\dfrac23$.

**3. Dấu bằng.** $a=b=c=d$.
:::

::: vd [IMO 2001, Bài 2]
Cho $a,b,c>0$. Chứng minh rằng $\dfrac a{\sqrt{a^2+8bc}}+\dfrac b{\sqrt{b^2+8ca}}+\dfrac c{\sqrt{c^2+8ab}}\ge1$.
:::
::: lg
**1. Dùng Hölder để khử căn.** Gọi vế trái là $P$. Khi đó
$$P\cdot P\cdot\sum a(a^2+8bc)\ge(a+b+c)^3,$$
vì mỗi hạng tử $\sqrt[3]{\dfrac a{\sqrt{a^2+8bc}}\cdot\dfrac a{\sqrt{a^2+8bc}}\cdot a(a^2+8bc)}=a$.

**2. So sánh.** Cần $(a+b+c)^3\ge\sum a(a^2+8bc)=a^3+b^3+c^3+24abc$. Có
$$(a+b+c)^3-(a^3+b^3+c^3)=3(a+b)(b+c)(c+a)\ge24abc.$$
Vậy $P^2\ge1$, $P\ge1$.

**3. Dấu bằng.** $a=b=c$.
:::

::: vd [IMO 2005, Bài 3]
Cho $x,y,z>0$, $xyz\ge1$. Chứng minh rằng
$$\frac{x^5-x^2}{x^5+y^2+z^2}+\frac{y^5-y^2}{y^5+z^2+x^2}+\frac{z^5-z^2}{z^5+x^2+y^2}\ge0.$$
:::
::: lg
**1. Viết lại.** $\dfrac{x^5-x^2}{x^5+y^2+z^2}=1-\dfrac{x^2+y^2+z^2}{x^5+y^2+z^2}$. Cần chứng minh $\displaystyle\sum\frac{x^2+y^2+z^2}{x^5+y^2+z^2}\le3$.

**2. Cauchy-Schwarz ở mẫu.** Vì $yz\ge\dfrac1x$ nên
$$(x^5+y^2+z^2)(yz+y^2+z^2)\ge(x^5+y^2+z^2)\left(\frac1x+y^2+z^2\right)\ge(x^2+y^2+z^2)^2.$$
Vậy $\dfrac{x^2+y^2+z^2}{x^5+y^2+z^2}\le\dfrac{yz+y^2+z^2}{x^2+y^2+z^2}$.

**3. Cộng lại.** Tổng không vượt quá $\dfrac{(xy+yz+zx)+2(x^2+y^2+z^2)}{x^2+y^2+z^2}\le3$.

**4. Dấu bằng.** $x=y=z=1$.
:::

@bai 1 | dt | | Cauchy-Schwarz cơ bản
Cho các số thực $x,y,z$ thoả mãn $x+2y+3z=14$. Tìm giá trị nhỏ nhất của $x^2+y^2+z^2$.
@goi Hai bộ số là $(1,2,3)$ và $(x,y,z)$.
@giai
**1. Cauchy-Schwarz.** $(1^2+2^2+3^2)(x^2+y^2+z^2)\ge(x+2y+3z)^2=196$, nên $x^2+y^2+z^2\ge14$.

**2. Dấu bằng.** $\dfrac x1=\dfrac y2=\dfrac z3$ và $x+2y+3z=14$, tức $(x,y,z)=(1,2,3)$.

**Thử lại.** $1+4+9=14$.
@dap Giá trị nhỏ nhất là $14$, đạt khi $(x,y,z)=(1,2,3)$.
@het

@bai 2 | dt | | dạng cộng mẫu
Cho $a,b,c>0$, $a+b+c=1$. Tìm giá trị nhỏ nhất của $P=\dfrac1a+\dfrac4b+\dfrac9c$.
@goi $1=1^2,\ 4=2^2,\ 9=3^2$.
@giai
**1. Dạng cộng mẫu.** $P=\dfrac{1^2}a+\dfrac{2^2}b+\dfrac{3^2}c\ge\dfrac{(1+2+3)^2}{a+b+c}=36$.

**2. Dấu bằng.** $\dfrac1a=\dfrac2b=\dfrac3c$ và $a+b+c=1$, tức $a=\dfrac16,b=\dfrac13,c=\dfrac12$.

**Thử lại.** $6+12+18=36$.
@dap $36$, đạt khi $(a,b,c)=\left(\dfrac16,\dfrac13,\dfrac12\right)$.
@het

@bai 3 | dt+ | | tổng căn
Cho $a,b,c\ge0$, $a+b+c=1$. Chứng minh rằng $\sqrt{4a+1}+\sqrt{4b+1}+\sqrt{4c+1}\le\sqrt{21}$.
@goi Bình phương vế trái rồi dùng Cauchy-Schwarz với bộ $(1,1,1)$.
@giai
**1. Cauchy-Schwarz.** Gọi vế trái là $S$: $S^2\le(1+1+1)\big((4a+1)+(4b+1)+(4c+1)\big)=3\cdot7=21$.

**2. Dấu bằng.** $4a+1=4b+1=4c+1$, tức $a=b=c=\dfrac13$.
@het

@bai 4 | tinh | | dạng cộng mẫu
Cho $a,b,c>0$. Chứng minh rằng $\dfrac{a^3}{b+c}+\dfrac{b^3}{c+a}+\dfrac{c^3}{a+b}\ge\dfrac{a^2+b^2+c^2}2$.
@goi $\dfrac{a^3}{b+c}=\dfrac{a^4}{ab+ac}$.
@giai
**1. Tạo bình phương.** Vế trái bằng
$$\frac{(a^2)^2}{ab+ac}+\frac{(b^2)^2}{bc+ba}+\frac{(c^2)^2}{ca+cb}\ge\frac{(a^2+b^2+c^2)^2}{2(ab+bc+ca)}.$$

**2. Kết luận.** $ab+bc+ca\le a^2+b^2+c^2$ nên vế phải không nhỏ hơn $\dfrac{a^2+b^2+c^2}2$.

**3. Dấu bằng.** $a=b=c$.
@het

@bai 5 | tinh | | dạng cộng mẫu
Cho $a,b,c>0$. Chứng minh rằng $\dfrac a{b+2c}+\dfrac b{c+2a}+\dfrac c{a+2b}\ge1$.
@goi Nhân tử và mẫu của phân số đầu với $a$.
@giai
**1. Tạo bình phương.** Vế trái bằng
$$\frac{a^2}{ab+2ac}+\frac{b^2}{bc+2ab}+\frac{c^2}{ca+2bc}\ge\frac{(a+b+c)^2}{3(ab+bc+ca)}\ge1.$$

**2. Dấu bằng.** $a=b=c$.
@het

@bai 6 | tinh | | dạng cộng mẫu, bốn biến
Cho $a,b,c,d>0$. Chứng minh rằng $\dfrac a{b+c}+\dfrac b{c+d}+\dfrac c{d+a}+\dfrac d{a+b}\ge2$.
@goi Sau khi tạo bình phương, tổng các mẫu là $ab+2ac+bc+2bd+cd+da$.
@goi So sánh $(a+b+c+d)^2$ với hai lần tổng đó.
@giai
**1. Tạo bình phương.** Vế trái không nhỏ hơn $\dfrac{(a+b+c+d)^2}{M}$ với
$$M=a(b+c)+b(c+d)+c(d+a)+d(a+b)=ab+bc+cd+da+2ac+2bd.$$

**2. So sánh.** $(a+b+c+d)^2-2M=a^2+b^2+c^2+d^2-2ac-2bd=(a-c)^2+(b-d)^2\ge0$. Vậy vế trái không nhỏ hơn $2$.

**3. Dấu bằng.** $a=c$, $b=d$ và $\dfrac1{b+c}=\dfrac1{c+d}=\dfrac1{d+a}=\dfrac1{a+b}$. Với $a=c$, $b=d$ mọi mẫu đều bằng $a+b$ nên dấu bằng xảy ra khi và chỉ khi $a=c$, $b=d$.
@het

@bai 7 | tinh | | dạng cộng mẫu có điều kiện
Cho $a,b,c>0$, $a^2+b^2+c^2=3$. Chứng minh rằng $\dfrac{a^3}{b+2c}+\dfrac{b^3}{c+2a}+\dfrac{c^3}{a+2b}\ge1$.
@goi Nhân tử và mẫu với $a$ để có $a^4=(a^2)^2$.
@giai
**1. Tạo bình phương.** Vế trái bằng
$$\sum\frac{(a^2)^2}{ab+2ac}\ge\frac{(a^2+b^2+c^2)^2}{3(ab+bc+ca)}=\frac9{3(ab+bc+ca)}.$$

**2. Kết luận.** $ab+bc+ca\le a^2+b^2+c^2=3$ nên vế phải không nhỏ hơn $1$.

**3. Dấu bằng.** $a=b=c=1$.
@het

@bai 8 | tinh+ | | dùng nhiều lần giả thiết
Cho $a,b,c>0$ thoả mãn $a+b+c\ge\dfrac1a+\dfrac1b+\dfrac1c$. Chứng minh rằng $a+b+c\ge\dfrac3{a+b+c}+\dfrac2{abc}$.
@goi Đặt $S=a+b+c$, $T=\dfrac1a+\dfrac1b+\dfrac1c$. Chứng minh $S\geq T\ge\dfrac9S$ và $T^2\ge\dfrac{3S}{abc}$.
@goi Viết $S=\dfrac S3+\dfrac{2S}3$.
@giai
Đặt $S=a+b+c$, $T=\dfrac1a+\dfrac1b+\dfrac1c$, giả thiết là $S\ge T$.

**1. Đánh giá thứ nhất.** $T\ge\dfrac9S$ nên $S\ge\dfrac9S$.

**2. Đánh giá thứ hai.** $T^2\ge3\left(\dfrac1{ab}+\dfrac1{bc}+\dfrac1{ca}\right)=\dfrac{3S}{abc}\ge\dfrac{3T}{abc}$, suy ra $T\ge\dfrac3{abc}$ và $S\ge\dfrac3{abc}$.

**3. Kết hợp.** $S=\dfrac S3+\dfrac{2S}3\ge\dfrac13\cdot\dfrac9S+\dfrac23\cdot\dfrac3{abc}=\dfrac3S+\dfrac2{abc}$.

**4. Dấu bằng.** $a=b=c$ và $S=T$, tức $a=b=c=1$.
@het

@bai 9 | de | | Cauchy-Schwarz ở mẫu
Cho $a,b,c>0$ thoả mãn $\dfrac1{a+b+1}+\dfrac1{b+c+1}+\dfrac1{c+a+1}\ge1$. Chứng minh rằng $a+b+c\ge ab+bc+ca$.
@goi Cần chặn trên $\dfrac1{a+b+1}$ bởi phân số có mẫu $(a+b+c)^2$.
@goi $(a+b+1)(a+b+c^2)\ge{?}$
@giai
**1. Cauchy-Schwarz ở mẫu.** $(a+b+1)(a+b+c^2)\ge(a+b+c)^2$, nên
$$\frac1{a+b+1}\le\frac{a+b+c^2}{(a+b+c)^2}.$$

**2. Cộng lại.** Kết hợp với giả thiết:
$$1\le\frac{2(a+b+c)+a^2+b^2+c^2}{(a+b+c)^2}.$$

**3. Kết luận.** $(a+b+c)^2\le2(a+b+c)+a^2+b^2+c^2$, rút gọn được $ab+bc+ca\le a+b+c$.

**4. Dấu bằng.** $a=b=c=1$.
@het

@bai 10 | tb | APMO 2004 | Cauchy-Schwarz, chọn hai số cùng phía
Cho $a,b,c>0$. Chứng minh rằng $(a^2+2)(b^2+2)(c^2+2)\ge9(ab+bc+ca)$.
@goi Chứng minh mạnh hơn: vế trái không nhỏ hơn $3(a+b+c)^2$.
@goi Trong ba số $a^2-1,b^2-1,c^2-1$ có hai số cùng dấu.
@goi $(a^2+2)(b^2+2)=(a^2-1)(b^2-1)+3(a^2+b^2+1)$.
@giai
**1. Chọn hai số cùng phía.** Trong ba số $a^2-1,b^2-1,c^2-1$ có hai số có tích không âm, giả sử $(a^2-1)(b^2-1)\ge0$. Khi đó
$$(a^2+2)(b^2+2)=(a^2-1)(b^2-1)+3(a^2+b^2+1)\ge3(a^2+b^2+1).$$

**2. Cauchy-Schwarz.** $(a^2+b^2+1)(1+1+c^2)\ge(a+b+c)^2$. Vậy vế trái không nhỏ hơn
$$3(a+b+c)^2\ge9(ab+bc+ca).$$

**3. Dấu bằng.** $a=b=c=1$.
@het

@bai 11 | tb | USAMO 2004, Bài 5 | Hölder
Cho $a,b,c>0$. Chứng minh rằng $(a^5-a^2+3)(b^5-b^2+3)(c^5-c^2+3)\ge(a+b+c)^3$.
@goi So sánh $a^5-a^2+3$ với $a^3+2$.
@goi $(a^3+1+1)(1+b^3+1)(1+1+c^3)\ge{?}$
@giai
**1. Hạ về bậc ba.** $(a^5-a^2+3)-(a^3+2)=a^5-a^3-a^2+1=(a^2-1)(a^3-1)\ge0$, vì $a^2-1$ và $a^3-1$ cùng dấu.

**2. Hölder.** $(a^3+1+1)(1+b^3+1)(1+1+c^3)\ge(a+b+c)^3$.

**3. Kết luận.** Nhân ba bất đẳng thức ở bước 1 rồi dùng bước 2.

**4. Dấu bằng.** $a=b=c=1$.
@het

@bai 12 | tb | | Cauchy-Schwarz, tổng $n$ số
Cho $n\ge2$ và các số dương $a_1,\dots,a_n$ có tổng bằng $S$. Chứng minh rằng
$$\frac{a_1}{S-a_1}+\frac{a_2}{S-a_2}+\dots+\frac{a_n}{S-a_n}\ge\frac n{n-1}.$$
@goi Cộng $1$ vào mỗi phân số.
@giai
**1. Cộng 1.** $\dfrac{a_i}{S-a_i}+1=\dfrac S{S-a_i}$. Vậy vế trái bằng $S\displaystyle\sum_{i=1}^n\frac1{S-a_i}-n$.

**2. Dạng cộng mẫu.** $\displaystyle\sum_{i=1}^n\frac1{S-a_i}\ge\frac{n^2}{nS-S}=\frac{n^2}{(n-1)S}$.

**3. Kết luận.** Vế trái không nhỏ hơn $\dfrac{n^2}{n-1}-n=\dfrac n{n-1}$.

**4. Dấu bằng.** $a_1=a_2=\dots=a_n$. Với $n=3$ đây là bất đẳng thức Nesbitt.
@het

@bai 13 | kho | IMO 2003, Bài 5 | Cauchy-Schwarz, tổng kép
Cho $n\ge2$ và các số thực $x_1\le x_2\le\dots\le x_n$. Chứng minh rằng
$$\left(\sum_{i=1}^n\sum_{j=1}^n|x_i-x_j|\right)^2\le\frac{2(n^2-1)}3\sum_{i=1}^n\sum_{j=1}^n(x_i-x_j)^2.$$
@goi Tịnh tiến để $\sum x_i=0$. Khi đó tổng kép bên phải bằng bao nhiêu?
@goi $\sum_{i,j}|x_i-x_j|=2\sum_{i=1}^n(2i-n-1)x_i$.
@goi Dùng Cauchy-Schwarz và công thức $\sum(2i-n-1)^2=\dfrac{n(n^2-1)}3$.
@giai
**1. Chuẩn hoá.** Hai vế không đổi khi cộng cùng một số vào mọi $x_i$ nên giả sử $\sum x_i=0$. Khi đó
$$\sum_{i,j}(x_i-x_j)^2=2n\sum x_i^2-2\left(\sum x_i\right)^2=2n\sum_{i=1}^nx_i^2.$$

**2. Bỏ dấu giá trị tuyệt đối.** $\displaystyle\sum_{i,j}|x_i-x_j|=2\sum_{i<j}(x_j-x_i)$. Số $x_k$ xuất hiện với dấu cộng $k-1$ lần, dấu trừ $n-k$ lần nên
$$\sum_{i,j}|x_i-x_j|=2\sum_{k=1}^n(2k-n-1)x_k.$$

**3. Cauchy-Schwarz.**
$$\left(\sum_{i,j}|x_i-x_j|\right)^2\le4\sum_{k=1}^n(2k-n-1)^2\sum_{k=1}^nx_k^2.$$

**4. Tính tổng.** $\displaystyle\sum_{k=1}^n(2k-n-1)^2=4\cdot\frac{n(n+1)(2n+1)}6-4(n+1)\cdot\frac{n(n+1)}2+n(n+1)^2=\frac{n(n^2-1)}3$. Vậy vế phải ở bước 3 bằng
$$\frac{4n(n^2-1)}3\sum x_k^2=\frac{2(n^2-1)}3\cdot2n\sum x_k^2,$$
đúng bằng vế phải của đề.

**5. Dấu bằng.** Khi $x_k$ tỉ lệ với $2k-n-1$, tức $x_1,\dots,x_n$ là cấp số cộng.
@het
