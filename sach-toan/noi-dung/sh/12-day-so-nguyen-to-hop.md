# Dãy số nguyên và số học tổ hợp

## Lý thuyết

::: dl [Dãy Fibonacci]
$F_0=0$, $F_1=1$, $F_{n+2}=F_{n+1}+F_n$. Khi đó

1. $F_{m+n}=F_{m+1}F_n+F_mF_{n-1}$ với $m\ge0$, $n\ge1$;
2. $(F_n,F_{n+1})=1$;
3. $(F_m,F_n)=F_{(m,n)}$ với $m,n\ge1$.
:::

::: cm
1\. Quy nạp theo $m$ cho $m=0$: $F_n=F_1F_n+F_0F_{n-1}$; $m=1$: $F_{n+1}=F_2F_n+F_1F_{n-1}$; cộng hai trường hợp $m,m+1$ được $m+2$.

2\. $(F_{n+1},F_n)=(F_n+F_{n-1},F_n)=(F_{n-1},F_n)=\dots=(F_1,F_0)=1$.

3\. Từ ý 1, $F_{m+n}\equiv F_{m+1}F_n\pmod{F_m}$, mà $(F_{m+1},F_m)=1$ nên $(F_{m+n},F_m)=(F_n,F_m)$. Đây chính là bước của thuật toán Euclid trên các chỉ số.
:::

::: dl [Dãy truy hồi theo mod $m$]
Dãy số nguyên $x_{n+k}=f(x_{n+k-1},\dots,x_n)$ với $f$ là đa thức hệ số nguyên thì theo mod $m$ bất kì, từ một lúc nào đó dãy tuần hoàn. Nếu từ $k$ số hạng liên tiếp tính ngược lại được số hạng đứng trước (theo mod $m$) thì dãy tuần hoàn ngay từ đầu.
:::

Bốn cách dựng hay dùng trong các bài "chứng minh tồn tại":

1. Định lý Trung Hoa: gán cho mỗi yêu cầu một số nguyên tố riêng.
2. Quy nạp: từ một bộ $n$ số dựng bộ $n+1$ số bằng cách cộng hoặc nhân với bội chung.
3. Nguyên lý Dirichlet theo các lớp dư.
4. Chọn phần tử nhỏ nhất, lớn nhất, hoặc ước nguyên tố thích hợp.

## Ví dụ

::: vd
Chứng minh rằng với mọi $n$ có $n$ số nguyên dương liên tiếp mà mỗi số chia hết cho một số chính phương lớn hơn $1$.
:::
::: lg
**1. Gán số nguyên tố.** Lấy $n$ số nguyên tố khác nhau $p_1,\dots,p_n$. Theo định lý Trung Hoa có số nguyên dương $x$ thoả mãn $x\equiv-i\pmod{p_i^2}$ với $i=1,\dots,n$.

**2. Kết luận.** $x+i$ chia hết cho $p_i^2$ với $i=1,\dots,n$.
:::

::: vd [IMO 2005, Bài 2]
Cho dãy số nguyên $a_1,a_2,\dots$ có vô hạn số hạng dương và vô hạn số hạng âm. Biết với mỗi $n$, các số $a_1,\dots,a_n$ chia cho $n$ được $n$ số dư đôi một khác nhau. Chứng minh rằng mỗi số nguyên xuất hiện đúng một lần trong dãy.
:::
::: lg
**1. Mỗi số xuất hiện nhiều nhất một lần.** Nếu $a_i=a_j$ với $i<j$ thì $a_1,\dots,a_j$ có hai số cùng số dư theo mod $j$, vô lí.

**2. Các số $a_1,\dots,a_n$ là $n$ số nguyên liên tiếp.** Với $i<j\le n$, nếu $d=|a_i-a_j|\ge n$ thì trong $a_1,\dots,a_d$ có $a_i\equiv a_j\pmod d$, vô lí. Vậy hiệu hai số bất kì trong $a_1,\dots,a_n$ nhỏ hơn $n$. Có $n$ số nguyên khác nhau nằm trong một đoạn dài không quá $n-1$, nên chúng là $n$ số nguyên liên tiếp.

**3. Mỗi số nguyên đều xuất hiện.** Cho số nguyên $x$. Dãy có vô hạn số dương khác nhau và vô hạn số âm khác nhau, nên có $a_i>x$ và $a_j<x$. Với $n\ge i,j$, tập $\{a_1,\dots,a_n\}$ gồm các số liên tiếp chứa $a_i$, $a_j$ nên chứa $x$.
:::

::: vd [IMO 2016, Bài 4]
Một tập các số nguyên dương gọi là *thơm* nếu nó có ít nhất hai phần tử và mỗi phần tử có ước nguyên tố chung với ít nhất một phần tử khác. Đặt $P(n)=n^2+n+1$. Tìm số nguyên dương $b$ nhỏ nhất sao cho có số nguyên $a\ge0$ để tập $\{P(a+1),P(a+2),\dots,P(a+b)\}$ là tập thơm.
:::
::: lg
**1. Ước chung của các giá trị gần nhau.** $P(n)$ luôn lẻ. Giả sử số nguyên tố $p\mid P(n)$, $p\mid P(n+d)$ với $1\le d\le4$. Khi đó $p\mid P(n+d)-P(n)=d(2n+d+1)$.

- $d=1$: $p\mid2(n+1)$ nên $p\mid n+1$, $P(n)\equiv1$, vô lí. Hai số cạnh nhau nguyên tố cùng nhau.
- $d=2$: $p\mid2n+3$, $4P(n)=(2n+1)^2+3\equiv7$, $p=7$. Xảy ra khi và chỉ khi $n\equiv2\pmod7$.
- $d=3$: $p=3$ hoặc $p\mid n+2$, khi đó $P(n)\equiv3$, $p=3$. Xảy ra khi và chỉ khi $n\equiv1\pmod3$.
- $d=4$: $p\mid2n+5$, $4P(n)\equiv19$, $p=19$. Xảy ra khi và chỉ khi $n\equiv7\pmod{19}$.

**2. $b\le5$ không được.** $b=2$, $b=3$: số ở vị trí thứ hai chỉ kề các số cách nó $1$. $b=4$: số thứ hai phải có ước chung với số thứ tư, số thứ ba với số thứ nhất, nên $a+2\equiv2$ và $a+1\equiv2\pmod7$, vô lí. $b=5$: số thứ ba phải có ước chung với số thứ nhất hoặc thứ năm, ứng với $a+1\equiv2$ hoặc $a+3\equiv2\pmod7$. Khi đó số thứ hai và số thứ tư không có ước chung ($a+2\not\equiv2\pmod7$), nên số thứ hai phải có ước chung với số thứ năm, số thứ tư với số thứ nhất: $a+2\equiv1$ và $a+1\equiv1\pmod3$, vô lí.

**3. $b=6$ được.** Chọn $a$ theo định lý Trung Hoa: $a+1\equiv7\pmod{19}$ (số thứ nhất và thứ năm), $a+2\equiv2\pmod7$ (thứ hai và thứ tư), $a+3\equiv1\pmod3$ (thứ ba và thứ sáu).

**Đáp số:** $b=6$.
:::

@bai 1 | dt | | tổng các chữ số
Gọi $S(n)$ là tổng các chữ số của $n$. Tìm tất cả các số nguyên dương $n$ sao cho $n+S(n)=2027$.
@goi $S(n)\le28$ với $n\le2027$. Xét mod $9$.
@giai
**1. Chặn.** $n<2027$ nên $S(n)\le S(1999)=28$, $n\ge1999$.

**2. Mod $9$.** $S(n)\equiv n$ nên $2n\equiv2027\equiv2\pmod9$, $n\equiv1\pmod9$. Trong đoạn $[1999;2026]$ có $n=1999,2008,2017,2026$.

**3. Thử.** $1999+28=2027$; $2008+10=2018$; $2017+10=2027$; $2026+10=2036$.
@dap $n=1999$, $n=2017$.
@het

@bai 2 | dt+ | IMO 1975, Bài 4 | chặn và mod $9$
Gọi $A$ là tổng các chữ số của $4444^{4444}$, $B$ là tổng các chữ số của $A$. Tính tổng các chữ số của $B$.
@goi Chặn số chữ số của $4444^{4444}$.
@giai
**1. Chặn.** $4444^{4444}<10000^{5000}=10^{20000}$ nên có không quá $20000$ chữ số, $A\le180000$. Vậy $B\le1+9\cdot5=46$, tổng các chữ số $C$ của $B$ không quá $3+9=12$.

**2. Mod $9$.** $C\equiv B\equiv A\equiv4444^{4444}\equiv7^{4444}\pmod9$. $7^3\equiv1$ và $4444\equiv1\pmod3$ nên $C\equiv7\pmod9$. Vậy $C=7$.
@dap $7$.
@het

@bai 3 | dt+ | | chỉ số Fibonacci
Cho $m\ge3$. Chứng minh rằng $F_m\mid F_n$ khi và chỉ khi $m\mid n$ ($n\ge1$).
@goi Dùng $(F_m,F_n)=F_{(m,n)}$.
@giai
$F_m\mid F_n$ khi và chỉ khi $(F_m,F_n)=F_m$, tức $F_{(m,n)}=F_m$. Từ chỉ số $2$ trở đi dãy tăng thực sự và $F_1=F_2=1<F_m$ khi $m\ge3$, nên điều này tương đương $(m,n)=m$, tức $m\mid n$.
@het

@bai 4 | tinh | IMO 1975, Bài 2 | Dirichlet theo lớp dư
Cho dãy vô hạn các số nguyên dương $a_1<a_2<a_3<\dots$ Chứng minh rằng có vô số số hạng $a_m$ viết được dưới dạng $a_m=xa_p+ya_q$ với $x,y$ nguyên dương và $p\ne q$.
@goi Xét các số dư theo mod $a_1$.
@giai
**1. Chọn lớp dư.** Có vô hạn số hạng $a_2,a_3,\dots$ và chỉ có $a_1$ số dư theo mod $a_1$, nên có vô hạn số hạng cùng số dư. Gọi $a_q$ là số nhỏ nhất trong chúng, $q\ge2$.

**2. Kết luận.** Mỗi số hạng $a_m>a_q$ cùng số dư thoả mãn $a_m-a_q=xa_1$ với $x$ nguyên dương, tức $a_m=x\cdot a_1+1\cdot a_q$. Có vô số số hạng như vậy.
@het

@bai 5 | tinh+ | Zeckendorf | biểu diễn Fibonacci
Chứng minh rằng mỗi số nguyên dương viết được duy nhất thành tổng các số Fibonacci $F_{k_1}+F_{k_2}+\dots+F_{k_r}$ với $k_1>k_2>\dots>k_r\ge2$ và không có hai chỉ số nào liên tiếp.
@goi Tồn tại: lấy số Fibonacci lớn nhất không vượt quá $n$.
@goi Duy nhất: tổng như trên với $k_1=k$ thì nhỏ hơn $F_{k+1}$.
@giai
**1. Tồn tại.** Quy nạp theo $n$. Lấy $k$ lớn nhất có $F_k\le n$. Nếu $n=F_k$ thì xong. Nếu không, $n-F_k<F_{k+1}-F_k=F_{k-1}$. Biểu diễn của $n-F_k$ chỉ dùng các chỉ số không quá $k-2$, thêm $F_k$ được biểu diễn của $n$.

**2. Chặn tổng.** Tổng các số Fibonacci với chỉ số không liên tiếp, chỉ số lớn nhất $k$, nhỏ hơn $F_{k+1}$. Quy nạp theo $k$: $k=2$ đúng. Bỏ $F_k$ đi, phần còn lại có chỉ số lớn nhất không quá $k-2$ nên nhỏ hơn $F_{k-1}$, tổng nhỏ hơn $F_k+F_{k-1}=F_{k+1}$.

**3. Duy nhất.** Theo bước 2, trong mọi biểu diễn của $n$, chỉ số lớn nhất $k$ thoả mãn $F_k\le n<F_{k+1}$ nên xác định duy nhất. Trừ $F_k$ và tiếp tục quy nạp.
@het

@bai 6 | tinh+ | | định lý Trung Hoa hai chiều
Điểm $(x;y)$ có toạ độ nguyên dương gọi là *bị che* nếu $(x,y)>1$. Chứng minh rằng với mọi $n$ có một hình vuông $n\times n$ điểm nguyên $\{(x+i;y+j):1\le i,j\le n\}$ gồm toàn các điểm bị che.
@goi Gán cho mỗi cặp $(i,j)$ một số nguyên tố $p_{ij}$ riêng.
@giai
**1. Gán số nguyên tố.** Lấy $n^2$ số nguyên tố khác nhau $p_{ij}$. Cần $p_{ij}\mid x+i$ và $p_{ij}\mid y+j$ với mọi $i,j$.

**2. Chọn $x,y$.** Điều kiện với $x$: $x\equiv-i\pmod{p_{ij}}$ với mọi $i,j$, tức $x\equiv-i\pmod{p_{i1}p_{i2}\cdots p_{in}}$ với $i=1,\dots,n$. Các môđun đôi một nguyên tố cùng nhau nên có nghiệm. Tương tự $y\equiv-j\pmod{p_{1j}p_{2j}\cdots p_{nj}}$.
@het

@bai 7 | tinh+ | | chọn bội của một số nguyên tố
Chứng minh rằng với mọi $n\ge1$ có $n$ số nguyên dương khác nhau sao cho tổng của một hoặc nhiều số bất kì trong chúng không là luỹ thừa bậc $m\ge2$ của một số nguyên.
@goi Đưa về tìm một số $x$ sao cho $x,2x,\dots,Nx$ đều không là luỹ thừa bậc $m\ge2$.
@giai
**1. Đưa về một số.** Đặt $N=1+2+\dots+n$. Nếu $x,2x,\dots,Nx$ đều không là luỹ thừa bậc $m\ge2$ thì $n$ số $x,2x,\dots,nx$ thoả mãn, vì mọi tổng có dạng $jx$ với $1\le j\le N$.

**2. Chọn $x$.** Lấy $x=p$ là số nguyên tố lớn hơn $N$. Với $1\le j\le N$, $v_p(jp)=1$ nên $jp$ không là luỹ thừa bậc $m\ge2$.
@het

@bai 8 | de | USAMO 1998, Bài 5 | quy nạp cộng bội chung
Chứng minh rằng với mọi $n\ge2$ có tập $S$ gồm $n$ số nguyên sao cho $(a-b)^2\mid ab$ với mọi $a,b\in S$, $a\ne b$.
@goi Từ một tập $S$ tốt, cộng thêm cùng một số $L$ vào mọi phần tử rồi thêm số $0$.
@giai
**1. Bước đầu.** $n=2$: $S=\{0,1\}$.

**2. Bước quy nạp.** Giả sử có tập $S$ gồm $n$ số nguyên không âm thoả mãn. Gọi $L$ là một số nguyên dương chia hết cho mọi $(a-b)^2$ với $a,b\in S$, $a\ne b$. Xét $S'=\{L+a:a\in S\}\cup\{0\}$, gồm $n+1$ số khác nhau.

- Với $a\ne b$ thuộc $S$: $(L+a)(L+b)\equiv ab\equiv0\pmod{(a-b)^2}$.
- Với $L+a$ và $0$: tích bằng $0$, chia hết cho $(L+a)^2$.

Vậy $S'$ thoả mãn.
@het

@bai 9 | de | IMO 2017, Bài 1 | số dư theo mod $3$
Với mỗi số nguyên $a_0>1$, xét dãy $a_0,a_1,a_2,\dots$ xác định bởi: $a_{n+1}=\sqrt{a_n}$ nếu $\sqrt{a_n}$ nguyên, $a_{n+1}=a_n+3$ nếu không. Tìm tất cả $a_0$ sao cho có số $A$ mà $a_n=A$ với vô hạn $n$.
@goi Số chính phương chia cho $3$ dư mấy?
@goi Với $3\mid a_0$: chứng minh dãy có lúc bằng $3$.
@giai
**1. $a_n\equiv2\pmod3$ thì dãy tăng mãi.** Số chính phương không đồng dư $2$ theo mod $3$, nên từ đó $a_{n+1}=a_n+3$ luôn đúng, không có số nào lặp vô hạn lần.

**2. $3\mid a_0$.** Mọi số hạng chia hết cho $3$. Gọi $c$ là số hạng nhỏ nhất của dãy. Nếu $c>3$: dãy tăng từ $c$ theo bước $3$ cho tới bội $k^2$ đầu tiên của $3$ là số chính phương không nhỏ hơn $c$; số tiếp theo là $k$. Trong các bội của $3$ có $k$ với $3\mid k$ và $k^2\ge c$ nhỏ nhất, khi đó $(k-3)^2<c$, tức $k<3+\sqrt c$. Nếu $c\ge9$ thì $3+\sqrt c\le c$ (vì $c-\sqrt c\ge6$), nên $k<c$, vô lí. Nếu $c=6$ thì dãy là $6,9,3$, vô lí. Vậy $c=3$, dãy lặp $3,6,9,3,\dots$

**3. $a_0\equiv1\pmod3$.** Mọi số hạng không chia hết cho $3$. Gọi $c>1$ là số hạng nhỏ nhất, giả sử không có số hạng nào đồng dư $2$, tức mọi số hạng đồng dư $1$, $c\ge4$. Dãy từ $c$ tăng theo bước $3$ đến số chính phương $k^2$ đầu tiên không nhỏ hơn $c$, rồi tới $k\ge c$. Nhưng nếu $c=4$ thì số tiếp theo là $2$, đồng dư $2$, vô lí. Nếu $c\ge7$: trong ba số liên tiếp có hai số không chia hết cho $3$ nên $k<\sqrt c+2$, mà $\sqrt c+2<c$, vô lí. Vậy dãy có số hạng đồng dư $2$, theo bước 1 không thoả mãn.
@dap Tất cả các bội nguyên dương của $3$.
@het

@bai 10 | de | IMO 2013, Bài 1 | quy nạp hai trường hợp
Chứng minh rằng với mọi cặp số nguyên dương $k,n$ có $k$ số nguyên dương $m_1,\dots,m_k$ (không nhất thiết khác nhau) sao cho
$$1+\frac{2^k-1}n=\left(1+\frac1{m_1}\right)\left(1+\frac1{m_2}\right)\cdots\left(1+\frac1{m_k}\right).$$
@goi Quy nạp theo $k$. Xét $n$ chẵn, $n$ lẻ.
@giai
**1. $k=1$.** Lấy $m_1=n$. Giả sử đúng với $k-1$ (và mọi $n$).

**2. $n=2t-1$ lẻ.**
$$1+\frac{2^k-1}{2t-1}=\frac{2(t+2^{k-1}-1)}{2t-1}=\frac{2t}{2t-1}\cdot\frac{t+2^{k-1}-1}t=\left(1+\frac1{2t-1}\right)\left(1+\frac{2^{k-1}-1}t\right).$$

**3. $n=2t$ chẵn.**
$$1+\frac{2^k-1}{2t}=\frac{2t+2^k-1}{2t}=\frac{2t+2^k-1}{2t+2^k-2}\cdot\frac{t+2^{k-1}-1}t=\left(1+\frac1{2t+2^k-2}\right)\left(1+\frac{2^{k-1}-1}t\right).$$

**4. Kết luận.** Thừa số cuối ở cả hai trường hợp là tích của $k-1$ thừa số theo giả thiết quy nạp.
@het

@bai 11 | de+ | IMO 2020, Bài 5 | chọn ước nguyên tố
Có $n>1$ tấm thẻ, trên mỗi thẻ viết một số nguyên dương. Biết trung bình cộng của hai số trên hai thẻ bất kì luôn bằng trung bình nhân của các số trên một nhóm gồm một hoặc nhiều thẻ. Với những $n$ nào thì chắc chắn các số trên tất cả các thẻ bằng nhau?
@goi Chia mọi số cho ước chung lớn nhất.
@goi Lấy $p$ là ước nguyên tố của số lớn nhất, xét số lớn nhất không chia hết cho $p$.
@giai
**1. Rút gọn.** Chia mọi số cho ước chung lớn nhất, điều kiện vẫn đúng. Giả sử ước chung lớn nhất bằng $1$ và số lớn nhất $M>1$. Lấy số nguyên tố $p\mid M$. Có số không chia hết cho $p$, gọi $a$ là số lớn nhất trong các số đó, $a<M$.

**2. Xét cặp $M,a$.** Có một nhóm $r$ thẻ với các số $c_1,\dots,c_r$ mà $\dfrac{M+a}2=\sqrt[r]{c_1\cdots c_r}$, tức
$$2^rc_1c_2\cdots c_r=(M+a)^r.$$
Vì $p\mid M$, $p\nmid a$ nên $p\nmid M+a$, do đó $p\nmid c_i$ với mọi $i$.

**3. Mâu thuẫn.** Mọi $c_i\le a$ nên $\sqrt[r]{c_1\cdots c_r}\le a<\dfrac{M+a}2$, vô lí. Vậy $M=1$, các số bằng nhau.
@dap Với mọi $n>1$.
@het

@bai 12 | tb | IMO 1993, Bài 5 | dịch chỉ số Fibonacci
Có hay không hàm $f:\mathbb N^*\to\mathbb N^*$ thoả mãn đồng thời: $f(1)=2$; $f(f(n))=f(n)+n$ với mọi $n$; $f(n)<f(n+1)$ với mọi $n$?
@goi Tính vài giá trị: $f(1)=2$, $f(2)=3$, $f(3)=5$, $f(5)=8$.
@goi Dùng biểu diễn Zeckendorf (bài 5).
@giai
**1. Dựng hàm.** Viết $n=F_{k_1}+\dots+F_{k_r}$ theo biểu diễn Zeckendorf ($k_1>\dots>k_r\ge2$, không có hai chỉ số liên tiếp). Đặt $f(n)=F_{k_1+1}+\dots+F_{k_r+1}$.

**2. Hai điều kiện đầu.** $1=F_2$ nên $f(1)=F_3=2$. Tổng $F_{k_1+1}+\dots+F_{k_r+1}$ cũng là biểu diễn Zeckendorf, nên
$$f(f(n))=\sum F_{k_i+2}=\sum F_{k_i+1}+\sum F_{k_i}=f(n)+n.$$

**3. $f$ tăng thực sự.** Cho $m<n$. Bỏ các chỉ số lớn nhất chung của hai biểu diễn. Gọi $k$ là chỉ số lớn nhất còn lại của $n$, $l$ là của $m$ (nếu $m$ còn). Theo bước 2 của bài 5, $l<k$. Sau khi tăng chỉ số lên $1$, phần còn lại của $m$ có tổng nhỏ hơn $F_{l+2}\le F_{k+1}$, phần còn lại của $n$ ít nhất là $F_{k+1}$. Vậy $f(m)<f(n)$.
@dap Có.
@het

@bai 13 | tb+ | IMO 2010, Bài 3 | số mũ lẻ
Tìm tất cả các hàm $g:\mathbb N^*\to\mathbb N^*$ sao cho $(g(m)+n)(m+g(n))$ là số chính phương với mọi $m,n\in\mathbb N^*$.
@goi Chứng minh bổ đề: nếu số nguyên tố $p\mid g(k)-g(l)$ thì $p\mid k-l$.
@goi Chọn $n$ sao cho $v_p(g(k)+n)$ và $v_p(g(l)+n)$ đều lẻ.
@giai
**1. Bổ đề.** Cho số nguyên tố $p\mid g(k)-g(l)$. Ta tìm $n$ để $v_p(g(k)+n)$ và $v_p(g(l)+n)$ đều lẻ.

- Nếu $p^2\mid g(k)-g(l)$: chọn $D$ lớn, $p\nmid D$, $n=pD-g(k)$. Khi đó $g(k)+n=pD$, $g(l)+n=pD+(g(l)-g(k))$, đều có $v_p=1$.
- Nếu $v_p(g(k)-g(l))=1$: chọn $D$ lớn, $p\nmid D$, $n=p^3D-g(k)$. Khi đó $v_p(g(k)+n)=3$, $v_p(g(l)+n)=1$.

Vì $(g(k)+n)(k+g(n))$ chính phương nên $v_p(k+g(n))$ lẻ, $p\mid k+g(n)$. Tương tự $p\mid l+g(n)$. Vậy $p\mid k-l$.

**2. $g$ đơn ánh.** Nếu $g(k)=g(l)$ thì mọi số nguyên tố $p$ là ước của $k-l$, nên $k=l$.

**3. Hai giá trị liên tiếp.** $g(k+1)-g(k)\ne0$ không có ước nguyên tố nào (theo bổ đề ước đó phải chia hết $1$), nên $|g(k+1)-g(k)|=1$. Do $g$ đơn ánh, dấu không đổi theo $k$ (nếu đổi thì $g(k+2)=g(k)$). Vì $g$ nhận giá trị dương nên luôn tăng: $g(n)=n+c$ với $c=g(1)-1\ge0$.

**Thử lại.** $(m+c+n)(m+n+c)=(m+n+c)^2$.
@dap $g(n)=n+c$ với $c$ nguyên không âm.
@het
