# Chia hết và ước chung lớn nhất

## Lý thuyết

::: dn
Cho hai số nguyên $a,b$ với $b\ne 0$. Ta nói $b$ **chia hết** $a$, viết $b\mid a$, nếu có số nguyên $k$ sao cho $a=bk$. Khi đó $b$ là *ước* của $a$, còn $a$ là *bội* của $b$.
:::

::: dl [Các tính chất dùng hằng ngày]
Cho $a,b,c,d$ là các số nguyên.

1. Nếu $d\mid a$ và $d\mid b$ thì $d\mid ax+by$ với mọi số nguyên $x,y$.
2. Nếu $a\mid b$ và $b\ne 0$ thì $|a|\le |b|$.
3. Nếu $a\mid b$ và $b\mid a$ thì $a=\pm b$.
4. Với $n$ nguyên dương thì $a-b\mid a^n-b^n$; với $n$ lẻ thì $a+b\mid a^n+b^n$.
5. Nếu $P$ là đa thức hệ số nguyên thì $a-b\mid P(a)-P(b)$.
:::

::: cm
Tính chất 1 đến 3 suy thẳng từ định nghĩa. Tính chất 4 do
$$a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\dots+b^{n-1}),$$
và thay $b$ bởi $-b$ khi $n$ lẻ. Tính chất 5: $P(a)-P(b)$ là tổng các số dạng $c_k(a^k-b^k)$, mỗi số đều chia hết cho $a-b$.
:::

::: cy
Tính chất 2 là công cụ mạnh nhất của chương này: từ một quan hệ chia hết ta có ngay một bất đẳng thức. Trước khi viết $|a|\le|b|$ luôn phải kiểm tra $b\ne0$, và trường hợp $b=0$ phải xét riêng.
:::

::: dl [Phép chia có dư]
Với hai số nguyên $a,b$, $b>0$, tồn tại duy nhất cặp số nguyên $(q,r)$ sao cho $a=bq+r$ và $0\le r<b$.
:::

::: cm
Lấy $q=\left\lfloor \dfrac ab\right\rfloor$ thì $q\le \dfrac ab<q+1$ nên $0\le a-bq<b$. Nếu $a=bq+r=bq'+r'$ thì $b\mid r-r'$ mà $|r-r'|<b$, vậy $r=r'$ và $q=q'$.
:::

::: dn
**Ước chung lớn nhất** của hai số nguyên $a,b$ không cùng bằng $0$ là số nguyên dương lớn nhất chia hết cả hai, kí hiệu $\gcd(a,b)$ hoặc $(a,b)$. Nếu $(a,b)=1$ thì $a,b$ gọi là *nguyên tố cùng nhau*. **Bội chung nhỏ nhất** kí hiệu $\lcm(a,b)$ hoặc $[a,b]$.
:::

::: dl [Thuật toán Euclid]
Nếu $a=bq+r$ thì $(a,b)=(b,r)$.
:::

::: cm
Số $d$ chia hết cả $a,b$ thì chia hết $r=a-bq$; số $d$ chia hết cả $b,r$ thì chia hết $a=bq+r$. Hai cặp $(a,b)$ và $(b,r)$ có cùng tập ước chung nên có cùng ước chung lớn nhất.
:::

::: dl [Bézout]
Cho $d=(a,b)$. Tồn tại các số nguyên $x,y$ sao cho $ax+by=d$. Hơn nữa, một số nguyên $c$ viết được dưới dạng $ax+by$ khi và chỉ khi $d\mid c$.
:::

::: cm
Xét tập $S$ gồm các số nguyên dương có dạng $ax+by$. Tập này khác rỗng nên có phần tử nhỏ nhất $m=ax_0+by_0$. Chia $a$ cho $m$: $a=mq+r$, $0\le r<m$. Khi đó $r=a-mq=a(1-qx_0)+b(-qy_0)$ cũng có dạng $ax+by$; nếu $r>0$ thì trái với cách chọn $m$, vậy $r=0$ và $m\mid a$. Tương tự $m\mid b$, nên $m\le d$. Mặt khác $d\mid ax_0+by_0=m$ nên $d\le m$. Vậy $m=d$.

Nếu $d\mid c$, $c=dk$ thì $c=a(x_0k)+b(y_0k)$. Chiều ngược lại hiển nhiên.
:::

::: hq
Cho $a,b,c$ là các số nguyên khác $0$.

1. (Bổ đề Gauss) Nếu $a\mid bc$ và $(a,b)=1$ thì $a\mid c$.
2. Nếu $a\mid c$, $b\mid c$ và $(a,b)=1$ thì $ab\mid c$.
3. Nếu $(a,b)=1$ và $(a,c)=1$ thì $(a,bc)=1$.
4. Nếu $d=(a,b)$, $a=dx$, $b=dy$ thì $(x,y)=1$.
5. $(a,b)\cdot[a,b]=|ab|$.
:::

::: cm
1\. Lấy $x,y$ sao cho $ax+by=1$. Nhân với $c$: $acx+bcy=c$. Vế trái chia hết cho $a$ nên $a\mid c$.

2\. Viết $c=ak$. Từ $b\mid ak$ và $(a,b)=1$, theo 1 ta có $b\mid k$, vậy $ab\mid c$.

3\. Lấy $ax+by=1$, $az+ct=1$. Nhân hai đẳng thức: $a(\dots)+bc(yt)=1$, vậy $(a,bc)=1$.

4\. Từ $au+bv=d$ suy ra $xu+yv=1$ nên $(x,y)=1$.

5\. Với $a,b>0$: $a=dx,b=dy$, $(x,y)=1$. Bội chung $m$ của $a,b$ có dạng $m=dxk$ với $dy\mid dxk$, tức $y\mid k$. Bội chung dương nhỏ nhất là $dxy$, vậy $(a,b)[a,b]=d\cdot dxy=ab$.
:::

::: bd [Tích là luỹ thừa]
Cho $a,b,c,k$ là các số nguyên dương, $(a,b)=1$ và $ab=c^k$. Khi đó $a$ và $b$ đều là luỹ thừa bậc $k$ của số nguyên dương.
:::

::: cm
Đặt $d=(a,c)$, ta chứng minh $a=d^k$. Viết $a=dx$, $c=dy$, $(x,y)=1$. Thay vào $ab=c^k$: $xb=d^{k-1}y^k$. Vì $(x,y)=1$ nên $x\mid d^{k-1}$. Mặt khác $(d,b)=1$ do $d\mid a$, nên $d^{k-1}\mid x$. Vậy $x=d^{k-1}$ và $a=d^k$. Khi đó $b=\left(\dfrac cd\right)^k$.
:::

::: bd [ƯCLN của hai số dạng $a^m-1$]
Với $a\ge 2$ và $m,n$ nguyên dương thì $(a^m-1,\,a^n-1)=a^{(m,n)}-1$.
:::

::: cm
Đặt $d=(m,n)$ và $D=(a^m-1,a^n-1)$. Vì $d\mid m$, $d\mid n$ nên $a^d-1$ là ước chung, suy ra $a^d-1\mid D$.

Ngược lại, theo Bézout có các số nguyên dương $x,y$ sao cho $mx-ny=d$ (cộng thêm vào $x$ một bội của $n$, vào $y$ một bội của $m$ để cả hai dương). Từ $a^m\equiv1$ và $a^n\equiv 1\pmod D$ ta có
$$1\equiv a^{mx}=a^{ny+d}\equiv a^d \pmod D,$$
vậy $D\mid a^d-1$. Do đó $D=a^d-1$.
:::

## Ví dụ

::: vd [IMO 1959, Bài 1]
Chứng minh rằng phân số $\dfrac{21n+4}{14n+3}$ tối giản với mọi số nguyên dương $n$.
:::
::: lg
Gọi $d=(21n+4,14n+3)$. Khử $n$: $d$ chia hết
$$3(14n+3)-2(21n+4)=1.$$
Vậy $d=1$.
:::

::: vd
Tìm tất cả các số nguyên dương $n$ sao cho $2n+1\mid n^3-3n+2$.
:::
::: lg
**1. Khử $n$.** Vì $2n+1$ lẻ nên $2n+1\mid n^3-3n+2$ tương đương $2n+1\mid 8(n^3-3n+2)$. Có $2n\equiv-1\pmod{2n+1}$ nên
$$8n^3-24n+16=(2n)^3-12(2n)+16\equiv -1+12+16=27 \pmod{2n+1}.$$

**2. Thử các ước.** Vậy $2n+1\mid 27$ với $2n+1\ge3$, suy ra $2n+1\in\{3,9,27\}$, tức $n\in\{1,4,13\}$. Các phép biến đổi trên là tương đương nên cả ba giá trị đều thoả mãn.

**Đáp số:** $n\in\{1;4;13\}$.
:::

::: cy
Muốn khử $n$ khi số chia là $kn+m$ thì nhân đề với luỹ thừa của $k$ trước. Bước nhân này chỉ là *tương đương* khi $k$ nguyên tố cùng nhau với số chia; nếu không, phải thử lại các giá trị tìm được.
:::

::: vd
Tìm tất cả các cặp số nguyên dương $(a,b)$ sao cho $ab\mid a^2+b^2$.
:::
::: lg
**1. Đưa về nguyên tố cùng nhau.** Đặt $d=(a,b)$, $a=dx$, $b=dy$, $(x,y)=1$. Điều kiện trở thành $xy\mid x^2+y^2$.

**2. Dùng bổ đề Gauss.** Có $x\mid x^2+y^2$ nên $x\mid y^2$. Mà $(x,y^2)=1$ nên $x=1$. Tương tự $y=1$.

**3. Kết luận.** Vậy $a=b$. Thử lại: $a=b$ thì $a^2\mid 2a^2$, đúng.

**Đáp số:** $(a,b)=(t,t)$ với $t$ nguyên dương tuỳ ý.
:::

::: vd [IMO 1998, Bài 4]
Tìm tất cả các cặp số nguyên dương $(a,b)$ sao cho $ab^2+b+7\mid a^2b+a+b$.
:::
::: lg
**1. Khử bậc cao nhất.** Số $ab^2+b+7$ chia hết
$$b(a^2b+a+b)-a(ab^2+b+7)=b^2-7a. \tag{1}$$

**2. Trường hợp $b^2-7a>0$.** Khi đó $ab^2+b+7\le b^2-7a<b^2$, vô lí vì $ab^2\ge b^2$.

**3. Trường hợp $b^2-7a=0$.** Khi đó $7\mid b$, $b=7k$, $a=7k^2$. Thử lại:
$$a^2b+a+b=343k^5+7k^2+7k=k(343k^4+7k+7)=k(ab^2+b+7),$$
thoả mãn.

**4. Trường hợp $b^2-7a<0$.** Khi đó $ab^2+b+7\le 7a-b^2<7a$ nên $b^2<7$, tức $b\in\{1,2\}$.

- $b=1$: $a+8\mid 7a-1=7(a+8)-57$ nên $a+8\mid57$, $a+8\in\{19,57\}$, $a\in\{11,49\}$. Thử lại: $a=11$ có $121+11+1=133=7\cdot19$; $a=49$ có $2401+49+1=2451=43\cdot57$. Đều đúng.
- $b=2$: $4a+9\mid 7a-4$. Vì $7a-4<2(4a+9)$ nên $7a-4=4a+9$, $3a=13$, loại.

**Đáp số:** $(11,1)$, $(49,1)$ và $(7k^2,7k)$ với $k$ nguyên dương.
:::

::: vd
Cho $a,b,c,d$ là các số nguyên dương thoả mãn $ab=cd$. Chứng minh rằng tồn tại các số nguyên dương $x,y,z,t$ sao cho $a=xy$, $b=zt$, $c=xz$, $d=yt$.
:::
::: lg
Đặt $x=(a,c)$, $a=xy$, $c=xz$ với $(y,z)=1$. Thay vào $ab=cd$: $yb=zd$. Vì $(y,z)=1$ nên $z\mid b$, đặt $b=zt$, khi đó $d=yt$.

Kết quả này gọi là **bổ đề bốn số**, dùng nhiều trong các bài có giả thiết $ab=cd$.
:::

@bai 1 | dt | | chia hết
Tìm tất cả các số nguyên $n\ne-1$ sao cho $\dfrac{n^2+3n+5}{n+1}$ là số nguyên.
@goi Chia đa thức $n^2+3n+5$ cho $n+1$, tìm phần dư.
@giai
**1. Chia đa thức.** Có $n^2+3n+5=(n+1)(n+2)+3$.

**2. Tìm $n$.** Vậy $n+1\mid 3$, tức $n+1\in\{\pm1,\pm3\}$, suy ra $n\in\{0,-2,2,-4\}$.

**Thử lại.** Phép chia trên là đẳng thức nên cả bốn giá trị đều thoả mãn.
@dap $n\in\{-4;-2;0;2\}$.
@het

@bai 2 | dt | | chia hết
Cho $n$ là số nguyên lẻ và không chia hết cho $3$. Chứng minh rằng $24\mid n^2-1$.
@goi Tách $24=3\cdot 8$, chứng minh chia hết cho từng số.
@goi Khi $n$ lẻ thì $n-1$ và $n+1$ là hai số chẵn liên tiếp.
@giai
**1. Chia hết cho 8.** Vì $n$ lẻ nên $n-1$, $n+1$ là hai số chẵn liên tiếp, một trong hai số chia hết cho $4$. Vậy $8\mid(n-1)(n+1)$.

**2. Chia hết cho 3.** Trong ba số liên tiếp $n-1,n,n+1$ có một số chia hết cho $3$, số đó không phải $n$. Vậy $3\mid(n-1)(n+1)$.

**3. Kết luận.** Vì $(3,8)=1$ nên $24\mid n^2-1$.
@het

@bai 3 | dt+ | | ƯCLN
Tìm $\gcd(n!+1,\,(n+1)!+1)$ với $n$ nguyên dương.
@goi Nhân $n!+1$ với $n+1$ rồi trừ để khử giai thừa.
@goi Ước chung vừa tìm chia hết $n$. Nó có chia hết $n!$ không?
@giai
**1. Khử giai thừa.** Gọi $d$ là ước chung của hai số. Khi đó $d$ chia hết
$$(n+1)(n!+1)-\big((n+1)!+1\big)=n.$$

**2. Kết luận.** Vì $d\mid n$ nên $d\mid n!$, kết hợp $d\mid n!+1$ ta có $d\mid1$.
@dap $1$.
@het

@bai 4 | dt+ | | ƯCLN
Cho hai số nguyên dương $a,b$ thoả mãn $(a,b)+[a,b]=a+b$. Chứng minh rằng một trong hai số chia hết số còn lại.
@goi Đặt $a=dx$, $b=dy$ với $(x,y)=1$ và viết lại điều kiện theo $d,x,y$.
@giai
**1. Đặt $a=dx$, $b=dy$, $(x,y)=1$.** Khi đó $[a,b]=dxy$ và điều kiện thành $d+dxy=dx+dy$, tức
$$(x-1)(y-1)=0.$$

**2. Kết luận.** Nếu $x=1$ thì $a=d\mid b$; nếu $y=1$ thì $b=d\mid a$.
@het

@bai 5 | tinh | | ƯCLN
Cho $a,b$ là hai số nguyên dương nguyên tố cùng nhau. Chứng minh rằng $\gcd(a+b,\,a^2-ab+b^2)$ bằng $1$ hoặc $3$.
@goi Viết $a^2-ab+b^2$ theo $a+b$ và $ab$.
@goi Nếu $d\mid a+b$ thì $(d,a)$ bằng bao nhiêu?
@giai
**1. Biến đổi.** Gọi $d=\gcd(a+b,a^2-ab+b^2)$. Có $a^2-ab+b^2=(a+b)^2-3ab$ nên $d\mid3ab$.

**2. Chứng minh $(d,ab)=1$.** Ước chung của $a+b$ và $a$ chia hết $b$, nên chia hết $(a,b)=1$. Vậy $(a+b,a)=1$, tương tự $(a+b,b)=1$, suy ra $(a+b,ab)=1$. Vì $d\mid a+b$ nên $(d,ab)=1$.

**3. Kết luận.** Từ $d\mid3ab$ và $(d,ab)=1$ suy ra $d\mid3$, tức $d=1$ hoặc $d=3$.
@het

@bai 6 | tinh | | chia hết
Cho $a,b$ là các số nguyên dương thoả mãn $ab\mid a^2+b^2+a$. Chứng minh rằng $a$ là số chính phương.
@goi Đặt $a=dx$, $b=dy$ với $(x,y)=1$ rồi rút gọn điều kiện.
@goi Từ điều kiện rút gọn, chứng minh $d\mid x$ và $x\mid d$.
@giai
**1. Đặt $a=dx$, $b=dy$, $(x,y)=1$.** Điều kiện thành $d^2xy\mid d^2x^2+d^2y^2+dx$, tức
$$dxy\mid dx^2+dy^2+x. \tag{1}$$

**2. Chứng minh $d\mid x$.** Từ (1), $d$ chia hết $dx^2+dy^2+x$ nên $d\mid x$.

**3. Chứng minh $x\mid d$.** Từ (1), $x$ chia hết $dx^2+dy^2+x$ nên $x\mid dy^2$. Vì $(x,y)=1$ nên $x\mid d$.

**4. Kết luận.** Vậy $x=d$ và $a=dx=d^2$ là số chính phương.
@het

@bai 7 | dt+ | | chia hết, chặn
Tìm tất cả các cặp số nguyên dương $(x,y)$ sao cho $x\mid y+1$ và $y\mid x+1$.
@goi Không mất tính tổng quát, giả sử $x\le y$. Khi đó $x+1$ so với $y$ thế nào?
@giai
**1. Chặn.** Giả sử $x\le y$. Vì $y\mid x+1$ nên $y\le x+1$, vậy $y=x$ hoặc $y=x+1$.

**2. Trường hợp $y=x$.** Khi đó $x\mid x+1$ nên $x=1$, được $(1,1)$.

**3. Trường hợp $y=x+1$.** Khi đó $x\mid x+2$ nên $x\mid2$, $x\in\{1,2\}$, được $(1,2)$, $(2,3)$.

**Thử lại.** Cả ba cặp đều đúng. Đổi vai trò $x,y$ được thêm $(2,1)$, $(3,2)$.
@dap $(1,1),(1,2),(2,1),(2,3),(3,2)$.
@het

@bai 8 | tinh | | ƯCLN, luỹ thừa
Cho $m$ là số nguyên dương lẻ, $n$ là số nguyên dương. Chứng minh rằng $\gcd(2^m-1,\,2^n+1)=1$.
@goi Gọi $d$ là ước chung. Tính $2^{mn}$ theo mod $d$ bằng hai cách.
@giai
**1. Tính $2^{mn}$ bằng hai cách.** Gọi $d$ là ước chung dương của hai số. Từ $2^m\equiv1$ và $2^n\equiv-1\pmod d$ ta có
$$2^{mn}=(2^m)^n\equiv1,\qquad 2^{mn}=(2^n)^m\equiv(-1)^m=-1\pmod d.$$

**2. Kết luận.** Vậy $d\mid2$. Vì $2^m-1$ lẻ nên $d$ lẻ, do đó $d=1$.
@het

@bai 9 | tinh | | bổ đề bốn số
Cho $a,b,c,d$ là các số nguyên dương thoả mãn $ab=cd$. Chứng minh rằng $a+b+c+d$ là hợp số.
@goi Dùng bổ đề bốn số: $a=xy$, $b=zt$, $c=xz$, $d=yt$.
@giai
**1. Dùng bổ đề bốn số.** Tồn tại $x,y,z,t$ nguyên dương sao cho $a=xy$, $b=zt$, $c=xz$, $d=yt$.

**2. Phân tích thành nhân tử.** Khi đó
$$a+b+c+d=xy+zt+xz+yt=(x+t)(y+z).$$
Hai thừa số đều không nhỏ hơn $2$ nên tổng là hợp số.
@het

@bai 10 | tinh+ | | dãy Fibonacci
Dãy Fibonacci xác định bởi $F_1=F_2=1$, $F_{n+2}=F_{n+1}+F_n$. Chứng minh rằng $(F_m,F_n)=F_{(m,n)}$ với mọi $m,n$ nguyên dương.
@goi Chứng minh $(F_n,F_{n+1})=1$ và công thức $F_{m+n}=F_{m+1}F_n+F_mF_{n-1}$.
@goi Từ công thức đó suy ra $(F_{m+n},F_n)=(F_m,F_n)$, rồi bắt chước thuật toán Euclid.
@giai
Quy ước $F_0=0$.

**1. Hai số liên tiếp nguyên tố cùng nhau.** $(F_{n+1},F_n)=(F_{n+1}-F_n,F_n)=(F_{n-1},F_n)=\dots=(F_1,F_2)=1$.

**2. Công thức cộng.** Với $m\ge0$, $n\ge1$ ta có
$$F_{m+n}=F_{m+1}F_n+F_mF_{n-1}. \tag{1}$$
Quy nạp theo $m$: $m=0$ là $F_n=F_n$; $m=1$ là $F_{n+1}=F_n+F_{n-1}$. Nếu đúng với $m$ và $m+1$ thì cộng hai đẳng thức được đẳng thức cho $m+2$.

**3. Bước Euclid.** Từ (1), $(F_{m+n},F_n)=(F_mF_{n-1},F_n)=(F_m,F_n)$ vì $(F_{n-1},F_n)=1$. Tức là
$$(F_a,F_b)=(F_{a-b},F_b)\quad\text{với } a\ge b.$$

**4. Kết luận.** Phép biến đổi $(a,b)\to(a-b,b)$ giữ nguyên $(a,b)$ và cả $(F_a,F_b)$. Lặp lại như thuật toán Euclid ta dừng ở cặp $(d,0)$ với $d=(m,n)$, khi đó $(F_m,F_n)=(F_d,F_0)=F_d$.
@het

@bai 11 | tinh+ | | chia hết
Cho $a,b,c$ là các số nguyên dương thoả mãn $a\mid b^3$, $b\mid c^3$, $c\mid a^3$. Chứng minh rằng $abc\mid(a+b+c)^{13}$.
@goi Khai triển, mỗi hạng tử có dạng $k\,a^ib^jc^l$ với $i+j+l=13$. Hạng tử nào cần xét?
@goi Với hạng tử chỉ chứa $a,b$: cần chứng minh $c\mid a^{i-1}b^{j-1}$. Dùng $c\mid a^3$ và $c\mid a^3\mid b^9$.
@giai
Khai triển $(a+b+c)^{13}$, mỗi hạng tử là bội của $a^ib^jc^l$ với $i+j+l=13$.

**1. Cả ba số mũ đều dương.** Khi đó $abc\mid a^ib^jc^l$.

**2. Đúng một số mũ bằng $0$.** Do tính hoán vị vòng quanh, chỉ cần xét $l=0$, $i,j\ge1$, $i+j=13$. Cần chứng minh $c\mid a^{i-1}b^{j-1}$. Nếu $i\ge4$ thì $c\mid a^3\mid a^{i-1}$. Nếu $i\le3$ thì $j-1\ge9$, mà $c\mid a^3$ và $a^3\mid b^9$ nên $c\mid b^{j-1}$.

**3. Hai số mũ bằng $0$.** Chỉ cần xét $a^{13}$. Có $c\mid a^3$ và $b\mid c^3\mid a^9$ nên $abc\mid a\cdot a^9\cdot a^3=a^{13}$.

**4. Kết luận.** Mọi hạng tử đều chia hết cho $abc$ nên $abc\mid(a+b+c)^{13}$.
@het

@bai 12 | de | IMO 1994, Bài 4 | chia hết, chặn
Tìm tất cả các cặp số nguyên dương $(m,n)$ sao cho $\dfrac{n^3+1}{mn-1}$ là số nguyên.
@goi Nhân tử số với $m^3$ để khử $n$: được điều kiện đối xứng $mn-1\mid m^3+1$. Vì sao có thể giả sử $m\ge n$?
@goi Đặt $n^3+1=(mn-1)k$. Xét theo mod $n$ thì $k$ có dạng gì?
@goi $k=nq-1$ với $q$ nguyên dương. Dùng $m\ge n$ để chặn $q$.
@giai
**1. Tính đối xứng.** Vì $(mn-1,m)=1$ nên $mn-1\mid n^3+1$ tương đương $mn-1\mid m^3n^3+m^3$. Mà $m^3n^3\equiv1\pmod{mn-1}$ nên điều kiện tương đương $mn-1\mid m^3+1$. Vậy $(m,n)$ là nghiệm thì $(n,m)$ cũng là nghiệm. Giả sử $m\ge n$.

**2. Trường hợp $n=1$.** $m-1\mid2$ nên $m\in\{2,3\}$.

**3. Trường hợp $m=n\ge2$.** $\dfrac{n^3+1}{n^2-1}=n+\dfrac1{n-1}$ nguyên nên $n=2$.

**4. Trường hợp $m>n\ge2$.** Đặt $n^3+1=(mn-1)k$. Theo mod $n$: $1\equiv-k$, vậy $k=nq-1$ với $q\ge1$. Vì $m\ge n+1$ nên
$$nq-1=\frac{n^3+1}{mn-1}\le\frac{n^3+1}{n^2+n-1}<n,$$
bất đẳng thức cuối do $n^3+1<n^3+n^2-n$, đúng khi $n\ge2$. Vậy $nq-1<n$, tức $(q-1)n<1$, nên $q=1$ và $k=n-1$. Khi đó
$$mn-1=\frac{n^3+1}{n-1}=n^2+n+1+\frac2{n-1},$$
nên $n-1\mid2$, $n\in\{2,3\}$. Với $n=2$: $2m-1=9$, $m=5$. Với $n=3$: $3m-1=14$, $m=5$.

**Thử lại.** $(2,1),(3,1),(2,2),(5,2),(5,3)$ cho thương lần lượt $2,1,3,1,2$, đều đúng.
@dap $(1,2),(2,1),(1,3),(3,1),(2,2),(2,5),(5,2),(3,5),(5,3)$.
@het

@bai 13 | tb | | chia hết, chặn
Tìm tất cả các cặp số nguyên dương $(a,b)$ sao cho $\dfrac{a^2+b}{b^2-a}$ và $\dfrac{b^2+a}{a^2-b}$ đều là số nguyên.
@goi Giả sử $a\le b$. Điều kiện nào cho một bất đẳng thức chặt?
@goi Từ $b^2-a\mid a^2+b$ và $a\le b$ suy ra $b^2-a\le a^2+b$, tức $(a+b)(b-a-1)\le0$.
@goi Còn hai trường hợp $b=a$ và $b=a+1$.
@giai
**1. Chặn.** Điều kiện đối xứng theo $a,b$ nên giả sử $a\le b$. Vì $b^2\ne a$ và $b^2\ge b\ge a$ nên $b^2-a>0$. Từ $b^2-a\mid a^2+b$ suy ra $b^2-a\le a^2+b$, tức
$$(a+b)(b-a-1)\le0.$$
Vậy $b=a$ hoặc $b=a+1$.

**2. Trường hợp $b=a$.** $\dfrac{a^2+a}{a^2-a}=\dfrac{a+1}{a-1}=1+\dfrac2{a-1}$ nguyên nên $a\in\{2,3\}$.

**3. Trường hợp $b=a+1$.** Phân số thứ nhất bằng $\dfrac{a^2+a+1}{a^2+a+1}=1$. Phân số thứ hai bằng
$$\frac{a^2+3a+1}{a^2-a-1}=1+\frac{4a+2}{a^2-a-1}.$$
Với $a=1$: mẫu bằng $-1$, thoả mãn. Với $a=2$: mẫu bằng $1$, thoả mãn. Với $a\ge3$ mẫu dương nên cần $a^2-a-1\le4a+2$, tức $a^2-5a-3\le0$, $a\le5$. Thử $a=3$: $\dfrac{14}5$, loại; $a=4$: $\dfrac{18}{11}$, loại; $a=5$: $\dfrac{22}{19}$, loại.

**4. Kết luận.** Với $a\le b$ có $(2,2),(3,3),(1,2),(2,3)$; đổi vai trò được $(2,1),(3,2)$.
@dap $(1,2),(2,1),(2,2),(2,3),(3,2),(3,3)$.
@het

@bai 14 | tb+ | | chia hết, luỹ thừa
Tìm tất cả các cặp số nguyên dương $(m,n)$ với $m,n\ge2$ sao cho $2^m-1\mid 2^n+1$.
@goi Chia $n$ cho $m$: $n=mq+r$. Thay $2^m\equiv1$.
@goi Khi đó $2^m-1\mid2^r+1$ với $0\le r<m$. So sánh độ lớn.
@giai
**1. Hạ số mũ.** Viết $n=mq+r$, $0\le r<m$. Vì $2^m\equiv1\pmod{2^m-1}$ nên $2^n+1\equiv2^r+1$. Vậy $2^m-1\mid2^r+1$.

**2. So sánh độ lớn.** Suy ra $2^m-1\le2^r+1\le2^{m-1}+1$, tức $2^{m-1}\le2$, $m\le2$. Vậy $m=2$.

**3. Xét $m=2$.** $3\mid2^n+1$ khi và chỉ khi $n$ lẻ.

**Thử lại.** Với $m=2$, $n$ lẻ thì $2^n+1\equiv(-1)^n+1=0\pmod3$, đúng.
@dap $m=2$ và $n$ là số lẻ lớn hơn $1$.
@het

@bai 15 | kho | IMO 2003, Bài 2 | chia hết, chặn
Tìm tất cả các cặp số nguyên dương $(a,b)$ sao cho $\dfrac{a^2}{2ab^2-b^3+1}$ là số nguyên dương.
@goi Đặt $\dfrac{a^2}{2ab^2-b^3+1}=k$ rồi xem đây là phương trình bậc hai theo $a$.
@goi Hai nghiệm $a_1\ge a_2$ có $a_1+a_2=2kb^2$, $a_1a_2=k(b^3-1)$. Từ mẫu dương suy ra $a\ge\dfrac b2$ hoặc trường hợp đặc biệt nào?
@goi Chứng minh nghiệm nhỏ $a_2$ bằng $0$ hoặc $2a_2=b$.
@giai
**1. Phương trình bậc hai.** Đặt $\dfrac{a^2}{2ab^2-b^3+1}=k\in\Z^+$, tức
$$a^2-2kb^2a+k(b^3-1)=0. \tag{1}$$
Gọi $a_1\ge a_2$ là hai nghiệm của (1) với $k,b$ đó; có một nghiệm nguyên nên cả hai nghiệm nguyên (tổng là $2kb^2$), và $a_1\ge kb^2>0$.

**2. Chặn nghiệm nhỏ.** Có
$$0\le a_2=\frac{k(b^3-1)}{a_1}\le\frac{k(b^3-1)}{kb^2}<b. \tag{2}$$

**3. Dùng mẫu dương.** Nếu $a_2=0$ thì $b^3-1=0$, $b=1$. Nếu $a_2>0$ thì $a_2$ cũng là nghiệm của (1) nên $\dfrac{a_2^2}{2a_2b^2-b^3+1}=k>0$. Vậy $b^2(2a_2-b)+1>0$, suy ra $2a_2\ge b$. Nếu $2a_2>b$ thì $2a_2-b\ge1$, mẫu ít nhất $b^2+1>a_2^2$ (do (2)), phân số nhỏ hơn $1$, vô lí. Vậy $2a_2=b$.

**4. Tính nghiệm.**

- $a_2=0$, $b=1$: từ (1), $a_1=2k$. Được $(a,b)=(2k,1)$.
- $2a_2=b$: đặt $a_2=t$, $b=2t$, mẫu bằng $1$ nên $k=t^2$. Nghiệm kia $a_1=2kb^2-a_2=8t^4-t$. Được $(t,2t)$ và $(8t^4-t,2t)$.

**Thử lại.** $(2k,1)$: $\dfrac{4k^2}{4k}=k$. $(t,2t)$: $\dfrac{t^2}{8t^3-8t^3+1}=t^2$. $(8t^4-t,2t)$: mẫu bằng $8t^2(8t^4-t)-8t^3+1=(8t^3-1)^2$, tử bằng $t^2(8t^3-1)^2$, thương $t^2$. Đều đúng.
@dap $(2t,1)$, $(t,2t)$, $(8t^4-t,2t)$ với $t$ nguyên dương.
@het
