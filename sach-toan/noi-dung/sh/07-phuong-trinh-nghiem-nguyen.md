# Phương trình nghiệm nguyên

## Lý thuyết

Không có thuật toán chung cho mọi phương trình nghiệm nguyên. Mỗi bài thường đi theo một trong các hướng sau.

### Phân tích thành nhân tử

::: bd [Hai số nguyên tố cùng nhau có tích là luỹ thừa]
Cho $a,b,n$ nguyên dương, $\gcd(a,b)=1$ và $ab=c^n$. Khi đó $a$ và $b$ đều là luỹ thừa bậc $n$ của một số nguyên.
:::

::: cm
Với mỗi số nguyên tố $p\mid a$ thì $p\nmid b$ nên $v_p(a)=v_p(c^n)=n\,v_p(c)$. Mọi số mũ trong phân tích của $a$ đều chia hết cho $n$. Tương tự với $b$.
:::

Khi có $AB=k$ với $k$ cho trước, liệt kê ước của $k$. Trước khi liệt kê nên dùng tính chẵn lẻ, dấu, thứ tự và $\gcd(A,B)\mid A-B$ để bớt trường hợp.

### Kẹp giữa hai luỹ thừa liên tiếp

Nếu $m^2<A<(m+1)^2$ thì $A$ không là số chính phương; nếu $m^2<A<(m+2)^2$ và $A$ chính phương thì $A=(m+1)^2$. Với lập phương cũng vậy.

### Xét số dư

::: bd [Số dư của các luỹ thừa]
1. $x^2\equiv0,1\pmod3$; $x^2\equiv0,1\pmod4$; $x^2\equiv0,1,4\pmod8$; $x^2\equiv0,\pm1\pmod5$; $x^2\equiv0,1,2,4\pmod7$.
2. $x^3\equiv0,\pm1\pmod7$ và $x^3\equiv0,\pm1\pmod9$.
3. $x^4\equiv0,1\pmod{16}$; $x^5\equiv0,\pm1\pmod{11}$.
4. Nếu $p$ nguyên tố, $p\equiv3\pmod4$ và $p\mid x^2+y^2$ thì $p\mid x$, $p\mid y$.
:::

Chọn môđun: với luỹ thừa bậc $k$ nên thử số nguyên tố $p$ có $p-1$ chia hết cho $k$, vì khi đó luỹ thừa bậc $k$ chỉ nhận ít số dư.

### Lùi vô hạn

Giả sử phương trình có nghiệm khác $0$. Chọn nghiệm có $|x|+|y|+|z|$ nhỏ nhất, rồi tạo ra một nghiệm khác $0$ nhỏ hơn. Mâu thuẫn chứng tỏ phương trình chỉ có nghiệm $0$.

### Bộ ba Pythagoras

::: dl [Bộ ba Pythagoras]
Mọi nghiệm nguyên dương của $x^2+y^2=z^2$ với $\gcd(x,y)=1$, $y$ chẵn có dạng
$$x=m^2-n^2,\quad y=2mn,\quad z=m^2+n^2,$$
trong đó $m>n>0$, $\gcd(m,n)=1$ và $m,n$ khác tính chẵn lẻ.
:::

::: cm
$x,y$ không cùng lẻ vì khi đó $z^2\equiv2\pmod4$. Vậy $y$ chẵn thì $x,z$ lẻ, và $\left(\dfrac y2\right)^2=\dfrac{z-x}2\cdot\dfrac{z+x}2$. Ước chung của hai thừa số chia hết tổng $z$ và hiệu $x$ của chúng nên bằng $1$. Theo bổ đề đầu chương, $\dfrac{z+x}2=m^2$, $\dfrac{z-x}2=n^2$. Suy ra công thức; $z=m^2+n^2$ lẻ nên $m,n$ khác tính chẵn lẻ.
:::

## Ví dụ

::: vd
Tìm tất cả các cặp số nguyên $(x;y)$ thoả mãn $x^2+xy+y^2=x^2y^2$.
:::
::: lg
**1. Đưa về tích hai số liên tiếp.** Cộng $xy$ vào hai vế: $(x+y)^2=xy(xy+1)$.

**2. Tích hai số nguyên liên tiếp là số chính phương.** Đặt $t=xy$. Nếu $t\ge1$ thì $t^2<t(t+1)<(t+1)^2$; nếu $t\le-2$ thì $(t+1)^2<t(t+1)<t^2$. Cả hai trường hợp đều vô lí. Vậy $t=0$ hoặc $t=-1$.

**3. Kết luận.** $t=0$: $x+y=0$, $xy=0$ nên $x=y=0$. $t=-1$: $x+y=0$, $xy=-1$ nên $(1;-1),(-1;1)$.

**Đáp số:** $(0;0),(1;-1),(-1;1)$.
:::

::: vd
Tìm tất cả các cặp số nguyên $(x;y)$ thoả mãn $x^4+x^3+x^2+x+1=y^2$.
:::
::: lg
**1. Nhân $4$ để so với bình phương.** $4y^2=4x^4+4x^3+4x^2+4x+4$. Ta có
$$4y^2-(2x^2+x)^2=3x^2+4x+4>0,\qquad(2x^2+x+2)^2-4y^2=5x^2\ge0.$$

**2. Trường hợp $x=0$.** $y=\pm1$.

**3. Trường hợp $x\ne0$.** $2x^2+x>0$ nên $2x^2+x<2|y|<2x^2+x+2$, suy ra $2|y|=2x^2+x+1$. Bình phương: $4x^2+4x+4=5x^2+2x+1$, tức $x^2-2x-3=0$, $x=3$ hoặc $x=-1$.

**4. Thử lại.** $x=3$: $y^2=121$. $x=-1$: $y^2=1$.

**Đáp số:** $(0;\pm1),(-1;\pm1),(3;\pm11)$.
:::

::: vd
Chứng minh phương trình $x^2+y^2+z^2=2xyz$ chỉ có nghiệm nguyên $x=y=z=0$.
:::
::: lg
**1. Cả ba số đều chẵn.** Vế phải chẵn nên trong $x,y,z$ có hai số lẻ và một số chẵn, hoặc cả ba chẵn. Nếu có đúng hai số lẻ thì vế trái $\equiv2\pmod4$ còn vế phải $\equiv0\pmod4$, vô lí.

**2. Tổng quát hoá để lùi được.** Xét phương trình $x^2+y^2+z^2=2^kxyz$ với $k\ge1$. Lập luận trên vẫn đúng nên $x=2x_1,y=2y_1,z=2z_1$ và $x_1^2+y_1^2+z_1^2=2^{k+1}x_1y_1z_1$, là phương trình cùng dạng.

**3. Kết luận.** Lặp lại, $x,y,z$ chia hết cho $2^m$ với mọi $m$, nên $x=y=z=0$.
:::

::: vd
Tìm tất cả các bộ số nguyên không âm $(x;y;z)$ thoả mãn $2^x+3^y=z^2$.
:::
::: lg
**1. Trường hợp $y=0$.** $2^x=(z-1)(z+1)$. Hai thừa số là hai luỹ thừa của $2$ hơn kém nhau $2$ nên $z-1=2$, $z=3$, $x=3$.

**2. Trường hợp $y\ge1$.** $z^2\equiv2^x\equiv(-1)^x\pmod3$ nên $x$ chẵn, $x=2k$. Khi đó $3^y=(z-2^k)(z+2^k)$. Hiệu hai thừa số là $2^{k+1}$, không chia hết cho $3$, nên $z-2^k=1$ và $3^y=2^{k+1}+1$.

**3. Giải $3^y=2^{k+1}+1$.** $k=0$: $y=1$, $z=2$. $k\ge1$: xét mod $4$ được $y$ chẵn, $y=2m$, $(3^m-1)(3^m+1)=2^{k+1}$, hai luỹ thừa của $2$ hơn kém $2$ nên $3^m-1=2$, $m=1$, $k=2$, $z=5$.

**4. Thử lại.** $2^3+3^0=9$, $2^0+3^1=4$, $2^4+3^2=25$.

**Đáp số:** $(3;0;3),(0;1;2),(4;2;5)$.
:::

@bai 1 | dt | | rút một ẩn, chia hết
Tìm tất cả các cặp số nguyên $(x;y)$ thoả mãn $x^2-xy=6x-5y-8$.
@goi Rút $y$ theo $x$.
@giai
**1. Rút $y$.** $y(x-5)=x^2-6x+8$. Nếu $x=5$ thì $0=3$, vô lí. Vậy $y=\dfrac{x^2-6x+8}{x-5}=x-1+\dfrac3{x-5}$.

**2. Điều kiện chia hết.** $x-5\in\{1,-1,3,-3\}$, tức $x\in\{6,4,8,2\}$, tương ứng $y\in\{8,0,8,0\}$.

**3. Thử lại.** Cả bốn cặp thoả mãn.
@dap $(6;8),(4;0),(8;8),(2;0)$.
@het

@bai 2 | dt+ | | phân tích nhân tử
Tìm tất cả các số nguyên dương $n$ sao cho $2^8+2^{11}+2^n$ là số chính phương.
@goi $2^8+2^{11}=48^2$.
@giai
**1. Phân tích.** $2^8+2^{11}=2304=48^2$. Đặt $2^n=z^2-48^2=(z-48)(z+48)$ với $z>48$.

**2. Hai luỹ thừa của $2$.** $z-48=2^a$, $z+48=2^b$, $a<b$, $a+b=n$. Trừ: $2^a(2^{b-a}-1)=96=2^5\cdot3$. Vậy $a=5$, $2^{b-a}=4$, $b=7$.

**3. Kết luận.** $n=12$. Thử lại: $2304+4096=6400=80^2$.
@dap $n=12$.
@het

@bai 3 | dt+ | | kẹp giữa hai bình phương
Tìm tất cả các cặp số nguyên $(x;y)$ thoả mãn $x(x+1)(x+2)(x+3)=y^2$.
@goi Ghép $x(x+3)$ và $(x+1)(x+2)$.
@giai
**1. Đặt $t=x^2+3x$.** Phương trình thành $t(t+2)=y^2$, tức $(t+1)^2-y^2=1$, $(t+1-y)(t+1+y)=1$.

**2. Giải.** Hai thừa số bằng nhau (cùng $1$ hoặc cùng $-1$) nên $y=0$ và $t\in\{0,-2\}$.

**3. Tìm $x$.** $x^2+3x=0$ cho $x\in\{0,-3\}$; $x^2+3x+2=0$ cho $x\in\{-1,-2\}$.
@dap $(0;0),(-1;0),(-2;0),(-3;0)$.
@het

@bai 4 | dt+ | | sắp thứ tự
Tìm tất cả các bộ số nguyên dương $(x;y;z)$ thoả mãn $x+y+z=xyz$.
@goi Giả sử $x\le y\le z$. Chặn $xy$.
@giai
**1. Chặn $xy$.** Giả sử $x\le y\le z$. $xyz=x+y+z\le3z$ nên $xy\le3$.

**2. Xét các trường hợp.** $x=y=1$: $2+z=z$, vô lí. $x=1,y=2$: $3+z=2z$, $z=3$. $x=1,y=3$: $4+z=3z$, $z=2<y$, loại.

**3. Thử lại.** $1+2+3=6=1\cdot2\cdot3$.
@dap $(1;2;3)$ và các hoán vị.
@het

@bai 5 | tinh | | đặt hiệu
Tìm tất cả các cặp số nguyên dương $(x;y)$ thoả mãn $x^3-y^3=xy+61$.
@goi Đặt $d=x-y$.
@goi $d$ không thể lớn.
@giai
**1. Đặt $d=x-y$.** Vế phải dương nên $d\ge1$. $x^3-y^3=d(d^2+3xy)$ nên
$$(3d-1)xy+d^3=61.\tag{1}$$

**2. Chặn $d$.** $d^3<61$ nên $d\le3$.

**3. Xét từng trường hợp.** $d=1$: $xy=30$ và $x-y=1$ cho $(6;5)$. $d=2$: $5xy=53$, loại. $d=3$: $8xy=34$, loại.

**4. Thử lại.** $216-125=91=30+61$.
@dap $(6;5)$.
@het

@bai 6 | tinh | USAMO 1979, Bài 1 | số dư của luỹ thừa bốn
Chứng minh rằng phương trình $n_1^4+n_2^4+\dots+n_{14}^4=1599$ không có nghiệm nguyên.
@goi Xét mod $16$.
@giai
**1. Số dư mod $16$.** $n$ chẵn thì $n^4\equiv0$. $n$ lẻ thì $n^2\equiv1\pmod8$ nên $n^4\equiv1\pmod{16}$.

**2. So sánh.** Vế trái có $14$ hạng tử nên đồng dư với một số trong $0,1,\dots,14$. Vế phải $1599=16\cdot100-1\equiv15\pmod{16}$. Vô lí.
@het

@bai 7 | tinh | USAMO 1976, Bài 3 | lùi vô hạn
Tìm tất cả các bộ số nguyên $(x;y;z)$ thoả mãn $x^2+y^2+z^2=x^2y^2$.
@goi Xét mod $4$.
@giai
**1. Xét mod $4$.** Nếu $x,y$ cùng lẻ thì $z^2\equiv1-2\equiv3\pmod4$, vô lí. Vậy trong $x,y$ có số chẵn, $x^2y^2\equiv0\pmod4$. Tổng ba bình phương chia hết cho $4$ nên cả ba số đều chẵn.

**2. Lùi.** Đặt $x=2x_1,y=2y_1,z=2z_1$: $x_1^2+y_1^2+z_1^2=4x_1^2y_1^2$. Tổng quát, từ $x^2+y^2+z^2=4^kx^2y^2$ với $k\ge1$ vế phải chia hết cho $4$, suy ra cả ba số chẵn và được phương trình cùng dạng với $k+1$.

**3. Kết luận.** $x,y,z$ chia hết cho mọi luỹ thừa của $2$ nên bằng $0$.
@dap $(0;0;0)$.
@het

@bai 8 | tinh+ | | luỹ thừa, xét số dư
Tìm tất cả các bộ số nguyên không âm $(x;y;z)$ thoả mãn $3^x+4^y=5^z$.
@goi Xét riêng $x=0$ và $y=0$.
@goi Khi $x,y\ge1$: xét mod $4$ và mod $3$ để suy ra $x,z$ chẵn.
@goi $4^y=(5^m-3^k)(5^m+3^k)$.
@giai
**1. Trường hợp $x=0$.** $1+4^y=5^z$. $y=0$: $2=5^z$, loại. $y=1$: $z=1$. $y\ge2$: $5^z\equiv1\pmod8$ nên $z=2m$, $4^y=(5^m-1)(5^m+1)$; $5^m+1\equiv2\pmod4$ là luỹ thừa của $2$ nên $5^m+1=2$, $m=0$, vô lí.

**2. Trường hợp $x\ge1,y=0$.** Vế trái chẵn, vế phải lẻ, loại.

**3. Trường hợp $x,y\ge1$.** Mod $4$: $(-1)^x\equiv1$ nên $x=2k$. Mod $3$: $1\equiv(-1)^z$ nên $z=2m$. Vậy $4^y=(5^m-3^k)(5^m+3^k)$, cả hai thừa số là luỹ thừa của $2$ và có tổng $2\cdot5^m$ không chia hết cho $4$. Do đó
$$5^m-3^k=2,\quad5^m+3^k=2^{2y-1}.$$
Trừ hai đẳng thức: $3^k=2^{2y-2}-1=(2^{y-1}-1)(2^{y-1}+1)$. Hai luỹ thừa của $3$ hơn kém nhau $2$ nên $2^{y-1}-1=1$, $y=2$, $k=1$, $m=1$.

**4. Thử lại.** $3^0+4^1=5$; $3^2+4^2=25$.
@dap $(0;1;1),(2;2;2)$.
@het

@bai 9 | tinh+ | | ước nguyên tố dạng $4k+3$
Chứng minh rằng phương trình $x^2+5=y^3$ không có nghiệm nguyên.
@goi Chứng minh $x$ chẵn, $y\equiv1\pmod4$.
@goi Cộng thêm để vế trái thành $x^2+4$.
@giai
**1. Tính chẵn lẻ.** Nếu $x$ lẻ thì $y^3=x^2+5\equiv6\pmod8$, nên $y$ chẵn, $8\mid y^3$, vô lí. Vậy $x$ chẵn, $y$ lẻ và $y\equiv y^3\equiv5\equiv1\pmod4$.

**2. Phân tích.** $x^2+4=y^3-1=(y-1)(y^2+y+1)$. Vì $y\equiv1\pmod4$ nên $y^2+y+1\equiv3\pmod4$, và $y^2+y+1>0$, do đó nó có ước nguyên tố $p\equiv3\pmod4$.

**3. Mâu thuẫn.** $p\mid x^2+2^2$ và $p\equiv3\pmod4$ nên $p\mid2$, vô lí.
@het

@bai 10 | de | IMO 2006, Bài 4 | phân tích, chặn
Tìm tất cả các cặp số nguyên $(x;y)$ thoả mãn $1+2^x+2^{2x+1}=y^2$.
@goi $2^x(1+2^{x+1})=(y-1)(y+1)$. Trong hai số $y-1,y+1$ có đúng một số chia hết cho $4$.
@goi Viết $y=2^{x-1}m+\varepsilon$ với $m$ lẻ, $\varepsilon=\pm1$.
@giai
**1. Trường hợp nhỏ.** $x<0$: $x=-1$ cho $1+\dfrac12+\dfrac12=2$ không chính phương; $x\le-2$ thì vế trái không nguyên. $x=0$: $y^2=4$, $y=\pm2$.

**2. Trường hợp $x\ge1$, xét $y>0$.** $y$ lẻ và $2^x(1+2^{x+1})=(y-1)(y+1)$. Hai thừa số chẵn, đúng một số chia hết cho $4$, nên $x\ge3$ và một thừa số chia hết cho $2^{x-1}$. Vậy $y=2^{x-1}m+\varepsilon$ với $m$ lẻ dương, $\varepsilon=\pm1$.

**3. Thay vào.** $2^x(1+2^{x+1})=2^{2x-2}m^2+2^xm\varepsilon$, chia cho $2^x$:
$$1-\varepsilon m=2^{x-2}(m^2-8).\tag{1}$$

**4. Xét $\varepsilon$.** $\varepsilon=1$: vế trái $1-m\le0$ nên $m^2\le8$, $m=1$, khi đó $0=-7\cdot2^{x-2}$, vô lí. $\varepsilon=-1$: $1+m=2^{x-2}(m^2-8)\ge2(m^2-8)$ nên $2m^2-m-17\le0$, $m\le3$. $m=1$ không thoả (1). $m=3$: $4=2^{x-2}$, $x=4$, $y=2^3\cdot3-1=23$.

**5. Thử lại.** $1+16+512=529=23^2$.
@dap $(0;\pm2),(4;\pm23)$.
@het

@bai 11 | de+ | IMO 1997, Bài 5 | luỹ thừa, so sánh
Tìm tất cả các cặp số nguyên dương $(a;b)$ thoả mãn $a^{b^2}=b^a$.
@goi Với mỗi số nguyên tố $p$, so sánh $v_p$ hai vế. Tỉ số $v_p(a):v_p(b)$ có phụ thuộc $p$ không?
@goi Viết $a=b^k$ với $k=\dfrac a{b^2}$ và chứng minh $k$ nguyên khi $k\ge1$.
@giai
**1. Trường hợp $a=1$ hoặc $b=1$.** Được $(1;1)$.

**2. Trường hợp $a,b\ge2$.** Với mọi số nguyên tố $p$: $b^2v_p(a)=a\,v_p(b)$. Đặt $k=\dfrac a{b^2}$ thì $v_p(a)=k\,v_p(b)$ với mọi $p$, tức $a=b^k$, và $k=\dfrac{b^k}{b^2}=b^{k-2}$.

**3. Nếu $k\ge1$.** Viết $k=\dfrac uv$ tối giản. Từ $a^v=b^u$ và $\gcd(u,v)=1$ suy ra $a=c^u,b=c^v$ với $c\ge2$ nguyên. Khi đó $k=\dfrac a{b^2}=c^{u-2v}$, mà $k\ge1$ nên $u\ge2v$ và $k$ là số nguyên. Giải $k=b^{k-2}$:

- $k=1$: $b=1$, loại. $k=2$: $2=1$, loại.
- $k=3$: $b=3$, $a=27$. $k=4$: $b^2=4$, $b=2$, $a=16$.
- $k\ge5$: $b^{k-2}\ge2^{k-2}>k$, loại.

**4. Nếu $k<1$.** Đặt $h=\dfrac1k=\dfrac{b^2}a>1$, $b=a^h$ và $h=\dfrac{a^{2h}}a=a^{2h-1}\ge2^{2h-1}>2^h>h$, vô lí.

**5. Thử lại.** $27^9=3^{27}$; $16^4=2^{16}$.
@dap $(1;1),(16;2),(27;3)$.
@het

@bai 12 | de+ | IMO 2019, Bài 4 | định giá $p$-adic, chặn
Tìm tất cả các cặp số nguyên dương $(k;n)$ thoả mãn
$$k!=(2^n-1)(2^n-2)(2^n-4)\cdots(2^n-2^{n-1}).$$
@goi Tính $v_2$ của hai vế để chặn dưới $k$.
@goi Tính $v_3$ của hai vế, hoặc so sánh độ lớn: vế phải nhỏ hơn $2^{n^2}$.
@giai
**1. So sánh $v_2$.** $v_2$ của vế phải là $0+1+\dots+(n-1)=\dfrac{n(n-1)}2$. Mặt khác $v_2(k!)<k$. Vậy $k>\dfrac{n(n-1)}2$, tức $k\ge\dfrac{n(n-1)}2+1$.

**2. So sánh $v_3$.** $2^n-2^i=2^i(2^{n-i}-1)$, và $3\mid2^j-1$ khi và chỉ khi $j$ chẵn, lúc đó $v_3(2^j-1)=v_3(4^{j/2}-1)=1+v_3(j/2)$ (LTE). Do đó, với $t=\left\lfloor\dfrac n2\right\rfloor$:
$$v_3(k!)=\sum_{i=1}^{t}(1+v_3(i))=t+v_3(t!)<t+\frac t2=\frac{3t}2\le\frac{3n}4.$$
Mà $v_3(k!)\ge\left\lfloor\dfrac k3\right\rfloor>\dfrac k3-1$. Vậy $k<\dfrac{9n}4+3$.

**3. Kết hợp.** $\dfrac{n(n-1)}2+1<\dfrac{9n}4+3$, tức $2n^2-11n-8<0$, nên $n\le6$.

**4. Thử trực tiếp.** Gọi $V_n$ là vế phải. $V_1=1=1!$; $V_2=6=3!$; $5!<V_3=168<6!$; $7!<V_4=20160<8!$; $10!<V_5=9999360<11!$; $13!<V_6=20158709760<14!$.
@dap $(1;1),(3;2)$.
@het

@bai 13 | tb | | kẹp, biệt thức
Tìm tất cả các cặp số nguyên $(x;y)$ thoả mãn $x^3+(x+1)^3+(x+2)^3+\dots+(x+7)^3=y^3$.
@goi Đặt $P(x)$ là vế trái. So sánh $P(x)$ với $(2x+a)^3$.
@goi $P(x)$ đổi dấu khi thay $x$ bởi $-x-7$. Chỉ cần xét $x\ge-3$.
@giai
**1. Khai triển.** $P(x)=8x^3+3x^2\cdot28+3x\cdot140+784=8x^3+84x^2+420x+784$.

**2. Trường hợp $x\ge0$.** $(2x+7)^3=8x^3+84x^2+294x+343<P(x)$ và $(2x+10)^3=8x^3+120x^2+600x+1000>P(x)$. Vậy $y=2x+8$ hoặc $y=2x+9$. Nhưng $P(x)$ chẵn nên $y$ chẵn, $y=2x+8$:
$$(2x+8)^3=8x^3+96x^2+384x+512\ \Rightarrow\ 12x^2-36x-272=0\ \Rightarrow\ 3x^2-9x-68=0,$$
vô nghiệm nguyên vì $3\nmid68$.

**3. Trường hợp $x\le-7$.** $P(-x-7)=-P(x)$ nên $(x;y)$ là nghiệm khi và chỉ khi $(-x-7;-y)$ là nghiệm. Do $-x-7\ge0$ nên không có nghiệm.

**4. Trường hợp $-6\le x\le-1$.** Tính trực tiếp $P(-1)=-8+84-420+784=440$, $P(-2)=-64+336-840+784=216=6^3$, $P(-3)=-216+756-1260+784=64=4^3$. Theo tính đối xứng, $P(-4)=-64$, $P(-5)=-216$, $P(-6)=-440$.
@dap $(-2;6),(-3;4),(-4;-4),(-5;-6)$.
@het

@bai 14 | tb | IMO 2022, Bài 5 | chặn, cấp, luỹ thừa
Tìm tất cả các bộ số nguyên dương $(a;b;p)$ với $p$ nguyên tố thoả mãn $a^p=b!+p$.
@goi So sánh $b$ với $p$. Nếu $b\ge p$ thì $p\mid a$.
@goi Khi $b\ge2p$ thì $v_p$ hai vế bằng bao nhiêu?
@goi Khi $b<2p$: chứng minh $a=p$ rồi xét $p^{p-1}-1$.
@giai
**1. Trường hợp $b<p$.** Rõ ràng $a\ge2$. Nếu $a\le b$ thì $a\mid b!$, suy ra $a\mid p$, $a=p>b$, vô lí. Vậy $a\ge b+1$ và
$$a^p\ge(b+1)^p\ge b^p+pb+1>b!+p,$$
vì $b^p\ge b^b\ge b!$. Vô lí.

**2. Trường hợp $b\ge2p$.** $p^2\mid b!$ nên $v_p(b!+p)=1$, trong khi $p\mid a$ cho $v_p(a^p)\ge p\ge2$, vô lí.

**3. Trường hợp $p\le b<2p$, chứng minh $a=p$.** $p\mid b!$ nên $p\mid a$. Nếu $a$ có ước nguyên tố $q<p$ thì $q\mid b!$, suy ra $q\mid p$, vô lí. Vậy nếu $a\ne p$ thì $a\ge p^2$, $a^p\ge p^{2p}$. Nhưng
$$b!\le(2p-1)!=p\prod_{i=1}^{p-1}(p-i)(p+i)<p\cdot p^{2(p-1)}=p^{2p-1},$$
nên $b!+p<p^{2p}$, vô lí. Do đó $a=p$ và $b!=p^p-p=p(p^{p-1}-1)$.

**4. $p$ nhỏ.** $p=2$: $b!=2$, $b=2$. $p=3$: $b!=24$, $b=4$. $p=5$: $b!=3120$, loại.

**5. $p\ge7$, so sánh $v_2$.** $(p-1)!\le(p-1)^{p-1}<p^{p-1}-1$ nên $b\ne p$, $b\ge p+1$. Bốn số khác nhau $2,\dfrac{p-1}2,p-1,p+1$ đều không vượt quá $b$. Đặt $v=v_2(p-1)$:
$$v_2(b!)\ge1+(v-1)+v+v_2(p+1)=2v+v_2(p+1).$$
Theo LTE, $v_2(p^{p-1}-1)=v_2(p-1)+v_2(p+1)+v_2(p-1)-1=2v+v_2(p+1)-1$. Vô lí.

**6. Thử lại.** $2^2=2!+2$; $3^3=4!+3$.
@dap $(2;2;2),(3;4;3)$.
@het
