# Hằng đẳng thức, phương trình và hệ phương trình

## Lý thuyết

### Hằng đẳng thức hay dùng

::: bd [Các hằng đẳng thức]
1. $a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\dots+b^{n-1})$; với $n$ lẻ: $a^n+b^n=(a+b)(a^{n-1}-a^{n-2}b+\dots+b^{n-1})$.
2. $a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$. Do đó nếu $a+b+c=0$ thì $a^3+b^3+c^3=3abc$; ngược lại nếu $a^3+b^3+c^3=3abc$ thì $a+b+c=0$ hoặc $a=b=c$ (với số thực).
3. $(a+b+c)^3=a^3+b^3+c^3+3(a+b)(b+c)(c+a)$.
4. $(a+b)(b+c)(c+a)=(a+b+c)(ab+bc+ca)-abc$.
5. $a^4+4b^4=(a^2+2ab+2b^2)(a^2-2ab+2b^2)$ (Sophie Germain).
6. $(a^2+b^2)(x^2+y^2)=(ax+by)^2+(ay-bx)^2$ (Brahmagupta).
:::

### Định lý Viète

::: dl [Viète cho bậc ba]
Nếu $x_1,x_2,x_3$ là ba nghiệm (kể cả bội, kể cả nghiệm phức) của $x^3+px^2+qx+r=0$ thì
$$x_1+x_2+x_3=-p,\quad x_1x_2+x_2x_3+x_3x_1=q,\quad x_1x_2x_3=-r.$$
Ngược lại, ba số có tổng $S$, tổng tích đôi một $Q$, tích $T$ là ba nghiệm của $t^3-St^2+Qt-T=0$.
:::

### Các cách giải hệ phương trình

1. **Đối xứng loại I** (đổi vai trò các ẩn thì từng phương trình không đổi): đặt $S=x+y$, $P=xy$, điều kiện có nghiệm thực $S^2\ge4P$.
2. **Đối xứng loại II** (đổi vai trò $x,y$ thì hai phương trình đổi cho nhau): trừ hai phương trình để có nhân tử $x-y$.
3. **Hoán vị vòng quanh** $x=f(y),y=f(z),z=f(x)$: nếu $f$ đồng biến thì $x=y=z$. Thật vậy, giả sử $x\ge y$; khi đó $f(x)\ge f(y)$ tức $z\ge x$, rồi $f(z)\ge f(x)$ tức $y\ge z$; vậy $x\ge y\ge z\ge x$.
4. **Dùng bất đẳng thức**: chỉ ra dấu bằng phải xảy ra.
5. **Đổi biến lượng giác**: $x=\cos t$ khi gặp $2x^2-1$, $4x^3-3x$; $x=\tan t$ khi gặp $\dfrac{2x}{1-x^2}$, $\dfrac{x+y}{1-xy}$.

## Ví dụ

::: vd
Giải hệ phương trình $\begin{cases}x+y+z=0\\x^2+y^2+z^2=6\\x^3+y^3+z^3=6\end{cases}$
:::
::: lg
**1. Tính các tổng đối xứng.** $x+y+z=0$ nên $x^3+y^3+z^3=3xyz$, $xyz=2$. $xy+yz+zx=\dfrac{0-6}2=-3$.

**2. Dùng Viète đảo.** $x,y,z$ là ba nghiệm của $t^3-3t-2=0$, tức $(t+1)^2(t-2)=0$.

**3. Thử lại.** $(-1)+(-1)+2=0$; $1+1+4=6$; $-1-1+8=6$.

**Đáp số:** $(-1;-1;2)$ và các hoán vị.
:::

::: vd
Cho $a,b,c$ là các số thực khác $0$ thoả mãn $a+b+c\ne0$ và $\dfrac1a+\dfrac1b+\dfrac1c=\dfrac1{a+b+c}$. Chứng minh rằng với mọi số nguyên dương lẻ $n$: $\dfrac1{a^n}+\dfrac1{b^n}+\dfrac1{c^n}=\dfrac1{a^n+b^n+c^n}$.
:::
::: lg
**1. Biến đổi giả thiết.** $(ab+bc+ca)(a+b+c)=abc$, tức $(a+b)(b+c)(c+a)=0$.

**2. Kết luận.** Giả sử $a=-b$. Với $n$ lẻ $a^n=-b^n$ nên cả hai vế đều bằng $\dfrac1{c^n}$.
:::

::: vd
Giải hệ phương trình $\begin{cases}x^3=2y-1\\y^3=2z-1\\z^3=2x-1\end{cases}$ trong tập số thực.
:::
::: lg
**1. Dạng hoán vị vòng quanh.** $y=\dfrac{x^3+1}2=f(x)$, $z=f(y)$, $x=f(z)$ với $f$ đồng biến trên $\mathbb R$.

**2. Chứng minh $x=y=z$.** Giả sử $x\ge y$. Khi đó $f(x)\ge f(y)$, tức $y\ge z$; rồi $f(y)\ge f(z)$, tức $z\ge x$. Vậy $x\ge y\ge z\ge x$, $x=y=z$. Trường hợp $x\le y$ tương tự.

**3. Giải phương trình.** $x^3-2x+1=0$, $(x-1)(x^2+x-1)=0$.

**Đáp số:** $x=y=z\in\left\{1;\dfrac{-1+\sqrt5}2;\dfrac{-1-\sqrt5}2\right\}$.
:::

@bai 1 | dt | | hằng đẳng thức
Cho $a,b,c$ là các số thực thoả mãn $a+b+c=0$. Chứng minh rằng $a^4+b^4+c^4=\dfrac{(a^2+b^2+c^2)^2}2$ và $\dfrac{a^5+b^5+c^5}5=\dfrac{a^3+b^3+c^3}3\cdot\dfrac{a^2+b^2+c^2}2$.
@goi Đặt $q=ab+bc+ca$, $r=abc$. $a,b,c$ là nghiệm của $t^3+qt-r=0$.
@giai
**1. Đặt ẩn.** Gọi $q=ab+bc+ca$, $r=abc$, $S_k=a^k+b^k+c^k$. $a,b,c$ là nghiệm của $t^3=-qt+r$, nên $S_{k+3}=-qS_{k+1}+rS_k$.

**2. Tính lần lượt.** $S_1=0$, $S_2=-2q$, $S_3=3r$, $S_4=-qS_2+rS_1=2q^2$, $S_5=-qS_3+rS_2=-3qr-2qr=-5qr$.

**3. Kết luận.** $\dfrac{S_2^2}2=2q^2=S_4$. $\dfrac{S_3}3\cdot\dfrac{S_2}2=r\cdot(-q)=\dfrac{S_5}5$.
@het

@bai 2 | dt | | đối xứng loại I
Giải hệ phương trình $\begin{cases}x+y+xy=11\\x^2y+xy^2=30\end{cases}$
@goi Đặt $S=x+y$, $P=xy$.
@giai
**1. Đặt $S=x+y,P=xy$.** $S+P=11$, $SP=30$ nên $\{S,P\}=\{5,6\}$.

**2. Trường hợp $S=5,P=6$.** $\{x,y\}=\{2,3\}$.

**3. Trường hợp $S=6,P=5$.** $\{x,y\}=\{1,5\}$.
@dap $(2;3),(3;2),(1;5),(5;1)$.
@het

@bai 3 | dt+ | | đối xứng loại II
Giải hệ phương trình $\begin{cases}x^2+x=2y\\y^2+y=2x\end{cases}$
@goi Trừ hai phương trình.
@giai
**1. Trừ hai phương trình.** $(x-y)(x+y+1)=-2(x-y)$ nên $x=y$ hoặc $x+y=-3$.

**2. Trường hợp $x=y$.** $x^2-x=0$: $(0;0),(1;1)$.

**3. Trường hợp $x+y=-3$.** Cộng hai phương trình: $x^2+y^2=x+y=-3$, vô lí.
@dap $(0;0),(1;1)$.
@het

@bai 4 | dt+ | | nhân liên hợp
Cho $x,y$ là các số thực thoả mãn $\left(x+\sqrt{x^2+1}\right)\left(y+\sqrt{y^2+1}\right)=1$. Chứng minh rằng $x+y=0$.
@goi $\left(\sqrt{x^2+1}+x\right)\left(\sqrt{x^2+1}-x\right)=1$.
@giai
**1. Nhân liên hợp.** Nhân hai vế với $\sqrt{x^2+1}-x$: $y+\sqrt{y^2+1}=\sqrt{x^2+1}-x$. Tương tự $x+\sqrt{x^2+1}=\sqrt{y^2+1}-y$.

**2. Cộng lại.** $x+y=-(x+y)$ nên $x+y=0$.
@het

@bai 5 | dt+ | | đánh giá
Giải phương trình $\sqrt{x-2}+\sqrt{4-x}=x^2-6x+11$.
@goi So sánh hai vế với $2$.
@giai
**1. Vế trái.** Điều kiện $2\le x\le4$. Theo Cauchy-Schwarz, $\left(\sqrt{x-2}+\sqrt{4-x}\right)^2\le2(x-2+4-x)=4$ nên vế trái không vượt quá $2$.

**2. Vế phải.** $x^2-6x+11=(x-3)^2+2\ge2$.

**3. Kết luận.** Hai vế cùng bằng $2$, $x=3$. Thử lại: $1+1=9-18+11$.
@dap $x=3$.
@het

@bai 6 | tinh | | dùng AM-GM
Giải hệ phương trình $\begin{cases}x+y+z=3\\\dfrac1x+\dfrac1y+\dfrac1z=\dfrac1{xyz}+2\\x,y,z>0\end{cases}$ biết thêm $x^2+y^2+z^2\le xyz+2$.
@goi Quy đồng phương trình hai: $xy+yz+zx=1+2xyz$.
@goi $x^2+y^2+z^2=9-2(xy+yz+zx)$.
@giai
**1. Biến đổi.** Đặt $q=xy+yz+zx$, $r=xyz>0$. Phương trình hai cho $q=1+2r$. $x^2+y^2+z^2=9-2q=7-4r$.

**2. Dùng điều kiện thêm.** $7-4r\le r+2$ nên $r\ge1$.

**3. AM-GM.** $3=x+y+z\ge3\sqrt[3]r$ nên $r\le1$. Vậy $r=1$ và dấu bằng xảy ra: $x=y=z=1$.

**4. Thử lại.** $3=3$; $3=1+2$; $3\le3$.
@dap $(1;1;1)$.
@het

@bai 7 | tinh | | đổi biến lượng giác
Giải hệ phương trình $\begin{cases}2x+x^2y=y\\2y+y^2z=z\\2z+z^2x=x\end{cases}$ trong tập số thực.
@goi $y=\dfrac{2x}{1-x^2}$. Đặt $x=\tan t$.
@giai
**1. Đưa về công thức góc nhân đôi.** $y(1-x^2)=2x$. $x=\pm1$ không thoả mãn. Vậy $y=\dfrac{2x}{1-x^2}$, tương tự $z=\dfrac{2y}{1-y^2}$, $x=\dfrac{2z}{1-z^2}$.

**2. Đặt $x=\tan t$, $t\in\left(-\dfrac\pi2;\dfrac\pi2\right)$.** $y=\tan2t$, $z=\tan4t$, $x=\tan8t$. Vậy $\tan8t=\tan t$, $7t=k\pi$, $t=\dfrac{k\pi}7$ với $k\in\{-3,-2,-1,0,1,2,3\}$.

**3. Thử lại.** Với các $t$ trên, $\tan t,\tan2t,\tan4t$ đều xác định và khác $\pm1$.
@dap $\left(\tan\dfrac{k\pi}7;\tan\dfrac{2k\pi}7;\tan\dfrac{4k\pi}7\right)$, $k=0,\pm1,\pm2,\pm3$.
@het

@bai 8 | tinh | | phân tích, ba lập phương
Giải phương trình $(x-1)^3+(2x-3)^3+(4-3x)^3=0$.
@goi Tổng ba cơ số bằng bao nhiêu?
@giai
**1. Tổng ba cơ số.** $(x-1)+(2x-3)+(4-3x)=0$ nên vế trái bằng $3(x-1)(2x-3)(4-3x)$.

**2. Kết luận.** $x\in\left\{1;\dfrac32;\dfrac43\right\}$.
@dap $x=1$, $x=\dfrac32$, $x=\dfrac43$.
@het

@bai 9 | tinh+ | | Viète, chẵn lẻ
Cho $a,b,c$ là các số thực đôi một khác nhau thoả mãn $a^3-3a=b^3-3b=c^3-3c$. Tính $a+b+c$, $a^2+b^2+c^2$ và $a^4+b^4+c^4$.
@goi $a,b,c$ là ba nghiệm của một phương trình bậc ba.
@giai
**1. Phương trình chung.** Gọi giá trị chung là $k$. $a,b,c$ là ba nghiệm phân biệt của $t^3-3t-k=0$.

**2. Viète.** $a+b+c=0$, $ab+bc+ca=-3$, nên $a^2+b^2+c^2=6$.

**3. Tổng luỹ thừa bốn.** Theo Bài 1, $a^4+b^4+c^4=\dfrac{6^2}2=18$.
@dap $0$; $6$; $18$.
@het

@bai 10 | tinh+ | | đánh giá từng phương trình
Giải hệ phương trình $\begin{cases}\dfrac{2x^2}{1+x^2}=y\\[6pt]\dfrac{2y^2}{1+y^2}=z\\[6pt]\dfrac{2z^2}{1+z^2}=x\end{cases}$
@goi So sánh $\dfrac{2x^2}{1+x^2}$ với $x$.
@giai
**1. Trường hợp có ẩn bằng $0$.** Khi đó cả ba bằng $0$.

**2. Trường hợp cả ba khác $0$.** $y,z,x>0$. $1+x^2\ge2x$ nên $y\le x$. Tương tự $z\le y$, $x\le z$. Vậy $x=y=z$ và dấu bằng xảy ra: $x=1$.
@dap $(0;0;0),(1;1;1)$.
@het

@bai 11 | de | IMO 1973, Bài 3 | đối xứng, đặt ẩn phụ
Cho $a,b$ là các số thực sao cho phương trình $x^4+ax^3+bx^2+ax+1=0$ có ít nhất một nghiệm thực. Tìm giá trị nhỏ nhất của $a^2+b^2$.
@goi Chia cho $x^2$, đặt $t=x+\dfrac1x$, $|t|\ge2$.
@goi Áp dụng Cauchy-Schwarz cho $at+b=2-t^2$.
@giai
**1. Đặt $t=x+\dfrac1x$.** $x=0$ không là nghiệm. Chia cho $x^2$: $t^2-2+at+b=0$ với $|t|\ge2$.

**2. Cauchy-Schwarz.** $(t^2-2)^2=(at+b)^2\le(a^2+b^2)(t^2+1)$, nên $a^2+b^2\ge\dfrac{(t^2-2)^2}{t^2+1}$.

**3. Tìm giá trị nhỏ nhất.** Đặt $u=t^2+1\ge5$: $\dfrac{(u-3)^2}u=u+\dfrac9u-6$, đồng biến khi $u\ge3$, nên không nhỏ hơn $5+\dfrac95-6=\dfrac45$.

**4. Dấu bằng.** $t=\pm2$ và $a:b=t:1$. Với $t=2$: $a=2b$, $4b+b=-2$, $b=-\dfrac25$, $a=-\dfrac45$. Khi đó $x=1$ là nghiệm.
@dap $\dfrac45$.
@het

@bai 12 | de | | hệ hoán vị, đánh giá
Tìm tất cả các bộ số thực $(x;y;z)$ thoả mãn $x^2+y=2z$, $y^2+z=2x$, $z^2+x=2y$.
@goi Cộng ba phương trình.
@goi Nhân mỗi phương trình với một hệ số thích hợp, hoặc xét số lớn nhất.
@giai
**1. Cộng ba phương trình.** $x^2+y^2+z^2=x+y+z.$

**2. Trừ từng cặp.** Phương trình đầu trừ phương trình hai: $(x-y)(x+y)+(y-z)=2(z-x)$, tức $(x-y)(x+y)=2(z-x)+(z-y)$. Đặt $u=x-y$, $v=y-z$, $w=z-x$, $u+v+w=0$. Ta được $u(x+y)=2w-v$, $v(y+z)=2u-w$, $w(z+x)=2v-u$.

**3. Nhân và cộng.** Nhân ba đẳng thức lần lượt với $u,v,w$ rồi cộng: vế trái $u^2(x+y)+v^2(y+z)+w^2(z+x)$, vế phải $2(uw+uv+vw)-(uv+vw+wu)=uv+vw+wu=-\dfrac{u^2+v^2+w^2}2$. Vậy
$$u^2\left(x+y+\tfrac12\right)+v^2\left(y+z+\tfrac12\right)+w^2\left(z+x+\tfrac12\right)=0.\tag{1}$$

**4. Ba ẩn không âm.** $2z-y=x^2\ge0$; tương tự $2x\ge z$, $2y\ge x$. Nếu $z<0$ thì $y\le2z<0$, $x\le2y<0$, $z\le2x<0$, suy ra $z\le2x\le4y\le8z$, tức $z\ge0$, vô lí. Vậy $x,y,z\ge0$.

**5. Kết luận.** Trong (1) cả ba hệ số đều dương nên $u=v=w=0$, $x=y=z$, $x^2=x$.
@dap $(0;0;0),(1;1;1)$.
@het
