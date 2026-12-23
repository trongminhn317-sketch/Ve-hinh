# Đa thức và số học

## Lý thuyết

::: dl [Hiệu hai giá trị]
Cho $P(x)$ là đa thức hệ số nguyên. Với $a,b$ nguyên, $a\ne b$: $a-b\mid P(a)-P(b)$. Do đó nếu $a\equiv b\pmod m$ thì $P(a)\equiv P(b)\pmod m$.
:::

::: cm
$P(a)-P(b)$ là tổng các số $c_i(a^i-b^i)$, mỗi số chia hết cho $a-b$.
:::

::: dl [Nghiệm hữu tỉ]
Nếu $\dfrac uv$ tối giản là nghiệm của $a_nx^n+\dots+a_0$ hệ số nguyên thì $u\mid a_0$, $v\mid a_n$. Nói riêng, nghiệm hữu tỉ của đa thức hệ số nguyên có hệ số cao nhất bằng $1$ là số nguyên.
:::

::: dl [Schur]
Cho $P$ là đa thức hệ số nguyên khác hằng số. Tập các số nguyên tố là ước của ít nhất một giá trị $P(n)\ne0$, $n$ nguyên dương, là tập vô hạn.
:::

::: cm
Nếu $P(0)=0$ thì $n\mid P(n)$, lấy $n$ là các số nguyên tố lớn. Xét $c=P(0)\ne0$. Giả sử chỉ có hữu hạn số nguyên tố $p_1,\dots,p_k$. Thay $x=c\,p_1\cdots p_kt$:
$$P(c\,p_1\cdots p_kt)=c\,(1+p_1\cdots p_kt\cdot Q(t)),$$
với $Q$ là đa thức hệ số nguyên khác đa thức $0$. Với $t$ lớn, số trong ngoặc có giá trị tuyệt đối lớn hơn $1$ và không chia hết cho $p_i$ nào, nên có ước nguyên tố khác. Mâu thuẫn.
:::

::: dl [Bổ đề Hensel]
Cho $P$ là đa thức hệ số nguyên, $p$ nguyên tố và số nguyên $a$ thoả mãn $p\mid P(a)$, $p\nmid P'(a)$. Khi đó với mọi $n\ge1$ có số nguyên $a_n\equiv a\pmod p$ sao cho $p^n\mid P(a_n)$.
:::

::: cm
Quy nạp theo $n$, lấy $a_1=a$. Cho $a_n$, tìm $a_{n+1}=a_n+p^nt$. Khai triển: $P(a_n+p^nt)\equiv P(a_n)+p^nt\,P'(a_n)\pmod{p^{n+1}}$. Viết $P(a_n)=p^nb$, cần $b+tP'(a_n)\equiv0\pmod p$. Vì $P'(a_n)\equiv P'(a)\not\equiv0\pmod p$ nên có $t$ thoả mãn.
:::

::: bd [Hai đa thức nguyên tố cùng nhau]
Cho $P,Q$ là hai đa thức hệ số nguyên không có ước chung bậc dương trong $\mathbb Q[x]$. Khi đó có số nguyên $M\ne0$ sao cho $\gcd(P(n),Q(n))\mid M$ với mọi $n$ nguyên.
:::

::: cm
Có $U,V\in\mathbb Q[x]$ để $PU+QV=1$ (thuật toán Euclid). Quy đồng mẫu số được $PU_1+QV_1=M$ với $U_1,V_1$ hệ số nguyên.
:::

::: hq
Cho $P,Q$ hệ số nguyên, $Q$ khác hằng. Nếu $Q(n)\mid P(n)$ với vô hạn số nguyên $n$ thì $P$ chia hết cho $Q$ trong $\mathbb Q[x]$.
:::

::: cm
Chia $P=QS+R$ với $\deg R<\deg Q$, nhân với số nguyên dương $m$ để $mS,mR$ có hệ số nguyên. $Q(n)\mid mR(n)$ với vô hạn $n$, mà $|mR(n)|<|Q(n)|$ khi $|n|$ lớn, nên $R(n)=0$ với vô hạn $n$, $R=0$.
:::

## Ví dụ

::: vd [USAMO 1974, Bài 1]
Cho $a,b,c$ là ba số nguyên đôi một khác nhau. Chứng minh rằng không có đa thức $P$ hệ số nguyên thoả mãn $P(a)=b$, $P(b)=c$, $P(c)=a$.
:::
::: lg
**1. Các hiệu chia hết nhau.** $a-b\mid P(a)-P(b)=b-c$; $b-c\mid c-a$; $c-a\mid a-b$. Vậy $|a-b|=|b-c|=|c-a|$.

**2. Kết luận.** Ba số $a-b$, $b-c$, $c-a$ có cùng giá trị tuyệt đối $d>0$ và tổng bằng $0$. Tổng của ba số $\pm d$ khác $0$, vô lí.
:::

::: vd
Tìm tất cả các đa thức $P$ hệ số nguyên sao cho $P(n)\mid2^n-1$ với mọi số nguyên dương $n$.
:::
::: lg
**1. Có $n$ để $|P(n)|\ne1$ thì vô lí.** Giả sử có $n$ như vậy. $P(n)\mid2^n-1\ne0$ nên $P(n)\ne0$, $P(n)$ có ước nguyên tố $p$, $p$ lẻ. Vì $p\mid P(n+p)-P(n)$ nên $p\mid P(n+p)\mid2^{n+p}-1$. Từ $2^n\equiv1$ và $2^{n+p}\equiv1$ suy ra $2^p\equiv1\pmod p$. Theo Fermat $2^p\equiv2$, nên $p\mid1$, vô lí.

**2. Kết luận.** $|P(n)|=1$ với mọi $n$, một trong hai giá trị $1,-1$ được nhận vô hạn lần nên $P$ là hằng số.

**Đáp số:** $P=1$ hoặc $P=-1$.
:::

::: vd
Cho $P$ là đa thức hệ số nguyên khác hằng số sao cho $P(p)$ là số nguyên tố với mọi số nguyên tố $p$. Chứng minh rằng $P(x)=x$.
:::
::: lg
**1. $P(p)=p$ với mọi $p$.** Lấy số nguyên tố $p$, đặt $q=P(p)$. Giả sử $q\ne p$. Theo định lý Dirichlet có vô số số nguyên tố $r\equiv p\pmod q$. Khi đó $P(r)\equiv P(p)\equiv0\pmod q$, mà $P(r)$ nguyên tố nên $P(r)=q$. Đa thức $P(x)-q$ có vô số nghiệm nên $P$ là hằng số, vô lí.

**2. Kết luận.** $P(x)-x$ có vô số nghiệm nên $P(x)=x$.
:::

@bai 1 | dt | | hiệu hai giá trị
Có đa thức $P$ hệ số nguyên nào thoả mãn $P(7)=5$ và $P(15)=9$ hay không?
@goi So sánh $15-7$ và $9-5$.
@giai
$15-7=8$ phải là ước của $P(15)-P(7)=4$, vô lí.
@dap Không.
@het

@bai 2 | dt+ | | chẵn lẻ
Cho $P$ là đa thức hệ số nguyên sao cho $P(0)$ và $P(1)$ là các số lẻ. Chứng minh rằng $P$ không có nghiệm nguyên.
@goi Một số nguyên đồng dư $0$ hoặc $1$ theo mod $2$.
@giai
Với $n$ nguyên, $n\equiv0$ hoặc $n\equiv1\pmod2$, nên $P(n)\equiv P(0)$ hoặc $P(n)\equiv P(1)\pmod2$. Cả hai trường hợp $P(n)$ lẻ, khác $0$.
@het

@bai 3 | dt+ | | giá trị nguyên tố
Chứng minh rằng không có đa thức $P$ hệ số nguyên khác hằng số nào mà $P(n)$ là số nguyên tố với mọi số nguyên dương $n$.
@goi Đặt $p=P(1)$. Xét $P(1+kp)$.
@giai
**1. Lấy một giá trị.** Giả sử có đa thức như vậy, $p=P(1)$. Với mọi $k\ge1$, $P(1+kp)\equiv P(1)\equiv0\pmod p$, mà $P(1+kp)$ nguyên tố nên $P(1+kp)=p$.

**2. Kết luận.** $P(x)-p$ có vô số nghiệm nên $P$ là hằng số, vô lí.
@het

@bai 4 | tinh | | tích các thừa số khác nhau
Đa thức $P$ hệ số nguyên nhận giá trị $5$ tại bốn số nguyên khác nhau. Chứng minh rằng không có số nguyên $k$ nào để $P(k)=8$.
@goi $P(x)-5$ có bốn nghiệm nguyên.
@giai
**1. Phân tích.** Gọi bốn số là $a,b,c,d$. $P(x)-5=(x-a)(x-b)(x-c)(x-d)Q(x)$ với $Q$ hệ số nguyên (chia cho đa thức có hệ số cao nhất bằng $1$).

**2. Mâu thuẫn.** Nếu $P(k)=8$ thì $3=(k-a)(k-b)(k-c)(k-d)Q(k)$. Bốn thừa số đầu là bốn ước khác nhau của $3$, tức là $1,-1,3,-3$, có tích bằng $9$, không là ước của $3$.
@het

@bai 5 | tinh | | kẹp giữa hai bình phương
Cho $b,c$ là các số nguyên sao cho $n^2+bn+c$ là số chính phương với vô hạn số nguyên dương $n$. Chứng minh rằng $b^2=4c$.
@goi Nhân với $4$: $(2n+b)^2+(4c-b^2)$.
@giai
**1. Biến đổi.** Nếu $n^2+bn+c=m^2$ thì $(2m)^2=(2n+b)^2+D$ với $D=4c-b^2$.

**2. Kẹp.** Giả sử $D\ne0$. Với $n$ đủ lớn, $2n+b>|D|$, khi đó
$$(2n+b-1)^2<(2n+b)^2+D<(2n+b+1)^2.$$
Vậy $(2m)^2=(2n+b)^2$, $D=0$, vô lí.
@het

@bai 6 | tinh | | Hensel
Chứng minh rằng với mọi $n\ge1$ có số nguyên $x$ sao cho $7^n\mid x^2-2$. Tìm một số $x$ như vậy với $n=3$.
@goi $3^2\equiv2\pmod7$.
@giai
**1. Dùng bổ đề Hensel.** $P(x)=x^2-2$, $P(3)=7$, $P'(3)=6$ không chia hết cho $7$. Vậy với mọi $n$ có $x\equiv3\pmod7$ để $7^n\mid x^2-2$.

**2. $n=3$.** $x=3+7t$: $x^2-2=7+42t+49t^2$, cần $1+6t\equiv0\pmod7$, $t=1$, $x=10$: $98=2\cdot49$. Tiếp theo $x=10+49t$: $x^2-2\equiv98+980t\pmod{343}$, chia cho $49$: $2+20t\equiv0\pmod7$, $6t\equiv-2$, $t=2$, $x=108$.

**Thử lại.** $108^2-2=11662=343\cdot34$.
@dap Chẳng hạn $x=108$.
@het

@bai 7 | tinh+ | | rút gọn theo mod đa thức
Tìm tất cả các số nguyên dương $n$ sao cho $n^2+n+1\mid n^{2027}+6n+5$.
@goi $n^3\equiv1$ theo mod $n^2+n+1$.
@giai
**1. Rút gọn.** Đặt $m=n^2+n+1$. $m\mid n^3-1$ nên $n^3\equiv1$, $n^{2027}=n^{3\cdot675+2}\equiv n^2\equiv-n-1\pmod m$. Vậy $n^{2027}+6n+5\equiv5n+4$, điều kiện là $m\mid5n+4$.

**2. Chặn.** $5n+4>0$ nên $n^2+n+1\le5n+4$, $n^2-4n-3\le0$, $n\le4$.

**3. Thử.** $n=1$: $3\mid9$. $n=2$: $7\mid14$. $n=3$: $13\nmid19$. $n=4$: $21\nmid24$.
@dap $n=1$, $n=2$.
@het

@bai 8 | de | Wolstenholme | hệ số chia hết cho $p$
Cho $p\ge5$ nguyên tố. Đặt $(x-1)(x-2)\cdots(x-(p-1))=x^{p-1}-s_1x^{p-2}+\dots-s_{p-2}x+(p-1)!$. Chứng minh rằng

a) $s_1,s_2,\dots,s_{p-2}$ chia hết cho $p$;

b) tử số của $1+\dfrac12+\dots+\dfrac1{p-1}$ chia hết cho $p^2$.
@goi a) So sánh với $x^{p-1}-1$ theo mod $p$, dùng định lý Lagrange.
@goi b) Tổng ở câu b bằng $\dfrac{s_{p-2}}{(p-1)!}$. Thay $x=p$.
@giai
**1. Câu a.** Theo Fermat, $f(x)=(x-1)\cdots(x-(p-1))-(x^{p-1}-1)$ có $p-1$ nghiệm $1,\dots,p-1$ theo mod $p$, trong khi bậc không quá $p-2$. Theo Lagrange (chương 5), mọi hệ số của $f$ chia hết cho $p$, nên $s_1,\dots,s_{p-2}$ chia hết cho $p$.

**2. Câu b.** Thay $x=p$: vế trái là $(p-1)!$, nên
$$p^{p-1}-s_1p^{p-2}+\dots+s_{p-3}p^2-s_{p-2}p=0.$$
Chia cho $p$: $s_{p-2}=p^{p-2}-s_1p^{p-3}+\dots+s_{p-3}p$. Vì $p\ge5$ và $p\mid s_{p-3}$ nên mọi hạng tử chia hết cho $p^2$, $p^2\mid s_{p-2}$. Mà $1+\dfrac12+\dots+\dfrac1{p-1}=\dfrac{s_{p-2}}{(p-1)!}$ và $p\nmid(p-1)!$, nên tử số chia hết cho $p^2$.
@het

@bai 9 | de+ | IMO Shortlist 1997 | tổng các giá trị theo mod $p$
Cho $p$ nguyên tố, $f$ là đa thức bậc $d$ hệ số nguyên thoả mãn $f(0)=0$, $f(1)=1$ và với mọi $n$ nguyên dương, $f(n)$ chia cho $p$ dư $0$ hoặc $1$. Chứng minh rằng $d\ge p-1$.
@goi Tính $f(0)+f(1)+\dots+f(p-1)$ theo mod $p$.
@goi $\displaystyle\sum_{x=0}^{p-1}x^i\equiv0\pmod p$ khi $0\le i\le p-2$ (quy ước $0^0=1$).
@giai
**1. Tổng luỹ thừa.** Với $1\le i\le p-2$, lấy căn nguyên thuỷ $g$ mod $p$: $g^i\not\equiv1$, và nhân mọi số hạng với $g^i$ chỉ đổi thứ tự nên $S_i=\displaystyle\sum_{x=1}^{p-1}x^i$ thoả mãn $g^iS_i\equiv S_i$, $S_i\equiv0$. Với $i=0$, $\displaystyle\sum_{x=0}^{p-1}1=p\equiv0$.

**2. Giả sử $d\le p-2$.** Khi đó $f(0)+f(1)+\dots+f(p-1)\equiv0\pmod p$.

**3. Mâu thuẫn.** Mỗi số hạng đồng dư $0$ hoặc $1$, nên tổng đồng dư với số các $x\in\{0,\dots,p-1\}$ mà $f(x)\equiv1$. Số này ít nhất là $1$ (vì $f(1)=1$) và nhiều nhất là $p-1$ (vì $f(0)=0$), không chia hết cho $p$. Vô lí.
@het

@bai 10 | tb | IMO Shortlist 1997 | đa thức bị chặn tại các số nguyên liên tiếp
Tìm tất cả các số nguyên dương $k$ sao cho khẳng định sau đúng: nếu $F$ là đa thức hệ số nguyên thoả mãn $0\le F(c)\le k$ với mọi $c\in\{0,1,\dots,k+1\}$ thì $F(0)=F(1)=\dots=F(k+1)$.
@goi $k+1\mid F(k+1)-F(0)$.
@goi Viết $F(x)-F(0)=x(x-k-1)G(x)$ rồi chặn $|G(c)|$.
@giai
**1. $F(k+1)=F(0)$.** $k+1\mid F(k+1)-F(0)$ mà $|F(k+1)-F(0)|\le k$. Vậy $F(x)-F(0)=x(x-k-1)G(x)$ với $G$ hệ số nguyên, và
$$k\ge|F(c)-F(0)|=c(k+1-c)|G(c)|\quad(1\le c\le k).\tag{1}$$

**2. Các giá trị ở giữa.** Với $k\ge3$ và $2\le c\le k-1$: $c(k+1-c)\ge2(k-1)>k$ nên $G(c)=0$. Vậy
$$F(x)-F(0)=x(x-2)(x-3)\cdots(x-k+1)(x-k-1)H(x).$$

**3. $c=1$ và $c=k$, với $k\ge4$.** $|F(1)-F(0)|=(k-2)!\cdot k\cdot|H(1)|$, $|F(k)-F(0)|=(k-2)!\cdot k\cdot|H(k)|$. Vì $(k-2)!\,k\ge2k>k$ nên $H(1)=H(k)=0$. Vậy khẳng định đúng với $k\ge4$.

**4. Phản ví dụ với $k\le3$.** $k=1$: $F=x(2-x)$, các giá trị $0,1,0$. $k=2$: $F=x(3-x)$, các giá trị $0,2,2,0$. $k=3$: $F=x(4-x)(x-2)^2$, các giá trị $0,3,0,3,0$.
@dap $k\ge4$.
@het

@bai 11 | tb | IMO 2006, Bài 5 | lặp đa thức
Cho $P(x)$ là đa thức bậc $n>1$ hệ số nguyên và $k$ nguyên dương. Đặt $Q(x)=P(P(\dots P(P(x))\dots))$ với $P$ xuất hiện $k$ lần. Chứng minh rằng có không quá $n$ số nguyên $t$ thoả mãn $Q(t)=t$.
@goi Với $t$ như vậy xét $x_0=t$, $x_{i+1}=P(x_i)$. Các hiệu $x_{i+1}-x_i$ quan hệ thế nào?
@goi Chứng minh $P(P(t))=t$. Sau đó xét hai số $t$ bất kì.
@giai
**1. Mọi $t$ thoả mãn $P(P(t))=t$.** Đặt $x_0=t$, $x_{i+1}=P(x_i)$, $x_k=x_0$. Có $x_{i+1}-x_i\mid x_{i+2}-x_{i+1}$, dãy hiệu tuần hoàn nên mọi hiệu có cùng giá trị tuyệt đối $d$. Tổng $k$ hiệu $x_1-x_0,\dots,x_k-x_{k-1}$ bằng $0$. Nếu $d>0$ thì có hai hiệu liên tiếp (theo vòng) trái dấu: $x_{i+2}=x_i$ với một $i$ nào đó. Áp dụng $P$ nhiều lần để quay về $x_0$ được $x_2=x_0$. Nếu $d=0$ thì hiển nhiên.

**2. Trường hợp $P(t)=t$ với mọi $t$ đang xét.** Khi đó chúng là nghiệm của $P(x)-x$, bậc $n$, nên có không quá $n$ số.

**3. Trường hợp có $a$ với $b=P(a)\ne a$.** Khi đó $P(b)=a$. Lấy $t$ bất kì đang xét, $s=P(t)$, $P(s)=t$. Các quan hệ chia hết cho $|t-a|=|s-b|$ và $|t-b|=|s-a|$. Nếu $t-a=s-b$ và $t-b=s-a$ thì trừ vế: $b-a=a-b$, $a=b$, vô lí. Vậy có một đẳng thức với dấu trừ: $t-a=-(s-b)$ hoặc $t-b=-(s-a)$, cả hai đều cho $t+s=a+b$. Tức là $P(t)+t-a-b=0$ với mọi $t$ đang xét. Đa thức $P(x)+x-a-b$ có bậc $n$ nên có không quá $n$ số $t$.
@het

@bai 12 | tb+ | | giá trị là luỹ thừa
Cho $P$ là đa thức hệ số nguyên khác hằng số. Chứng minh rằng có vô số số nguyên dương $n$ sao cho $P(n)$ có ít nhất $2027$ ước nguyên tố khác nhau.
@goi Dùng định lý Schur và định lý Trung Hoa.
@giai
**1. Chọn các số nguyên tố.** Theo định lý Schur có $2027$ số nguyên tố khác nhau $p_1,\dots,p_{2027}$ và các số nguyên dương $n_1,\dots,n_{2027}$ với $p_i\mid P(n_i)$.

**2. Ghép lại.** Theo định lý Trung Hoa có vô số số nguyên dương $n$ với $n\equiv n_i\pmod{p_i}$ với mọi $i$. Khi đó $P(n)\equiv P(n_i)\equiv0\pmod{p_i}$. Chỉ có hữu hạn $n$ mà $P(n)=0$, bỏ chúng đi, còn lại vô số $n$ thoả mãn.
@het

@bai 13 | kho | | đa thức nhận giá trị luỹ thừa
Cho $P$ là đa thức hệ số nguyên sao cho với mọi số nguyên dương $n$, $P(n)$ là số chính phương. Chứng minh rằng $P(x)=Q(x)^2$ với $Q$ là đa thức hệ số nguyên.
@goi Phân tích $P$ thành các thừa số bất khả quy hệ số nguyên. Giả sử có thừa số $R$ xuất hiện với số mũ lẻ.
@goi Tìm số nguyên tố $p$ và $n$ sao cho $v_p(P(n))$ lẻ. Dùng $n$ và $n+p$ để có $v_p(R(n))=1$.
@giai
Loại trường hợp $P=0$.

**1. Phân tích.** Viết $P=c\,R_1^{a_1}\cdots R_k^{a_k}$ với $c$ nguyên, $R_i$ là các đa thức hệ số nguyên bậc dương, bất khả quy, đôi một không tỉ lệ. Giả sử $a_1$ lẻ. Trong $\mathbb Q[x]$, $R_1$ nguyên tố cùng nhau với $R_2,\dots,R_k$ và với $R_1'$ (vì $R_1$ bất khả quy, $\deg R_1'<\deg R_1$). Theo bổ đề ở phần lý thuyết có số nguyên $M\ne0$ sao cho $\gcd(R_1(n),R_i(n))\mid M$ $(i\ge2)$ và $\gcd(R_1(n),R_1'(n))\mid M$ với mọi $n$.

**2. Chọn $p$ và $n$.** Theo định lý Schur có số nguyên tố $p>|cM|$ và $n$ nguyên dương với $p\mid R_1(n)$. Khi đó $p\nmid R_1'(n)$. Nếu $p^2\mid R_1(n)$ thì thay $n$ bởi $n+p$: $R_1(n+p)\equiv R_1(n)+pR_1'(n)\not\equiv0\pmod{p^2}$. Vậy có thể chọn $n$ để $v_p(R_1(n))=1$.

**3. Mâu thuẫn.** $p\nmid c$, $p\nmid R_i(n)$ với $i\ge2$, nên $v_p(P(n))=a_1$ lẻ, $P(n)$ không chính phương. Vậy mọi $a_i$ chẵn.

**4. Kết luận.** $P=cS^2$ với $S$ hệ số nguyên. Chọn $n$ để $S(n)\ne0$: $c\,S(n)^2$ chính phương nên $c$ là số chính phương $e^2$. Vậy $P=(eS)^2$.
@het
