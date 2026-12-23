# Bài tập tổng hợp

## Hướng dẫn

Các bài dưới đây không xếp theo phương pháp. Những việc nên thử theo thứ tự:

1. Thử số nhỏ, đoán đáp số, tìm nghiệm tầm thường.
2. Xét ước chung, đưa về trường hợp nguyên tố cùng nhau.
3. So sánh độ lớn: chia hết cho $A$ thì giá trị tuyệt đối ít nhất bằng $A$ hoặc bằng $0$.
4. Xét theo mod một số nhỏ, theo mod $p$ với $p$ là ước nguyên tố của biểu thức trong bài, hoặc so sánh $v_p$ hai vế.
5. Bài hỏi về tồn tại: định lý Trung Hoa, Dirichlet, quy nạp.

@bai 1 | tinh+ | IMO 1986, Bài 1 | xét chẵn lẻ và mod $4$
Cho $d$ là số nguyên dương khác $2,5,13$. Chứng minh rằng trong tập $\{2,5,13,d\}$ có hai số khác nhau $a,b$ sao cho $ab-1$ không là số chính phương.
@goi Giả sử $2d-1$, $5d-1$, $13d-1$ đều chính phương. $d$ chẵn hay lẻ?
@giai
**1. Giả sử trái lại.** $2d-1=x^2$, $5d-1=y^2$, $13d-1=z^2$. $x$ lẻ nên $2d=x^2+1\equiv2\pmod8$, $d\equiv1\pmod4$. Khi đó $y,z$ chẵn, $y=2u$, $z=2v$.

**2. Trừ vế.** $8d=z^2-y^2=4(v^2-u^2)$, $2d=(v-u)(v+u)$. Hai thừa số cùng tính chẵn lẻ, tích chẵn nên cả hai chẵn, $4\mid2d$, $d$ chẵn, vô lí.
@het

@bai 2 | de | IMO 1992, Bài 1 | chặn thương
Tìm tất cả các bộ số nguyên $(a,b,c)$ với $1<a<b<c$ sao cho $(a-1)(b-1)(c-1)$ là ước của $abc-1$.
@goi Đặt $x=a-1$, … rồi chặn thương $\dfrac{abc-1}{(a-1)(b-1)(c-1)}$.
@goi Thương nhỏ hơn $4$. Xét tính chẵn lẻ.
@giai
Đặt $k=\dfrac{abc-1}{(a-1)(b-1)(c-1)}$, $k$ nguyên.

**1. Chặn $k$.** $k<\dfrac a{a-1}\cdot\dfrac b{b-1}\cdot\dfrac c{c-1}\le2\cdot\dfrac32\cdot\dfrac43=4$. Hiển nhiên $k>1$. Vậy $k\in\{2,3\}$.

**2. Chặn $a$.** Nếu $a\ge4$ thì $k<\dfrac43\cdot\dfrac54\cdot\dfrac65=2$, vô lí. Vậy $a\in\{2,3\}$.

**3. $a=2$.** $2bc-1=k(b-1)(c-1)$. Vế trái lẻ nên $k=3$ và $b,c$ chẵn. $2bc-1=3bc-3b-3c+3$, $(b-3)(c-3)=5$, $b=4$, $c=8$.

**4. $a=3$.** $3bc-1=2k(b-1)(c-1)$. Nếu $k=3$ thì vế phải chia hết cho $3$, vế trái không, vô lí. $k=2$: $3bc-1=4bc-4b-4c+4$, $(b-4)(c-4)=11$, $b=5$, $c=15$.

**Thử lại.** $(2,4,8)$: $63=3\cdot21$. $(3,5,15)$: $224=2\cdot112$.
@dap $(2,4,8)$, $(3,5,15)$.
@het

@bai 3 | de | IMO 2021, Bài 1 | ba số có tổng đôi một chính phương
Cho số nguyên $n\ge100$. Viết các số $n,n+1,\dots,2n$ lên các thẻ khác nhau, trộn $n+1$ thẻ rồi chia thành hai chồng. Chứng minh rằng có ít nhất một chồng chứa hai thẻ có tổng hai số là số chính phương.
@goi Tìm ba số trong đoạn $[n;2n]$ mà tổng hai số bất kì là số chính phương.
@goi Lấy các tổng là $(2k-1)^2,(2k)^2,(2k+1)^2$.
@giai
**1. Đủ tìm ba số.** Nếu có $a<b<c$ trong $[n;2n]$ mà $a+b,a+c,b+c$ đều chính phương thì trong ba thẻ đó có hai thẻ cùng chồng.

**2. Chọn ba số.** Giải $a+b=(2k-1)^2$, $a+c=(2k)^2$, $b+c=(2k+1)^2$:
$$a=2k^2-4k,\quad b=2k^2+1,\quad c=2k^2+4k.$$
Cần $n\le2k^2-4k$ và $2k^2+4k\le2n$, tức $k^2+2k\le n\le2k^2-4k$.

**3. Các đoạn phủ hết $n\ge100$.** $k=9$: đoạn $[99;126]$. Với $k\ge9$, đoạn ứng với $k+1$ bắt đầu từ $(k+1)^2+2(k+1)=k^2+4k+3$, không vượt quá $2k^2-4k$ vì $k^2-8k-3\ge0$ khi $k\ge9$. Vậy các đoạn liên tiếp chờm lên nhau, phủ mọi $n\ge99$.
@het

@bai 4 | de | IMO 2023, Bài 1 | ước nhỏ nhất
Tìm tất cả các hợp số $n>1$ có tính chất: nếu $d_1<d_2<\dots<d_k$ là tất cả các ước dương của $n$, $1=d_1$, $d_k=n$, thì $d_i\mid d_{i+1}+d_{i+2}$ với mọi $1\le i\le k-2$.
@goi Xét ba ước lớn nhất: $n,\dfrac np,\dfrac nq$ hoặc $n,\dfrac np,\dfrac n{p^2}$ với $p<q$ là các ước nhỏ nhất.
@giai
**1. $n=p^m$ $(m\ge2)$ thoả mãn.** $p^{i}\mid p^{i+1}+p^{i+2}$.

**2. $n$ có ít nhất hai ước nguyên tố thì không được.** Gọi $p<q$ là hai ước nguyên tố nhỏ nhất. Các ước đầu tiên của $n$ là $1,p,p^2,\dots,p^j,q$ với $j\ge1$ nào đó ($p^j<q$ và ước kế tiếp là $q$). Theo tính chất $d_id_{k+1-i}=n$, các ước lớn nhất tính từ dưới lên là $n,\dfrac np,\dots,\dfrac n{p^j},\dfrac nq$. Vậy ba ước liên tiếp $\dfrac nq<\dfrac n{p^j}<\dfrac n{p^{j-1}}$ thoả mãn
$$\frac nq\,\Big|\,\frac n{p^j}+\frac n{p^{j-1}}.$$
Nhân với $\dfrac{p^jq}n$: $p^j\mid q(1+p)$, tức $p\mid q(1+p)$, suy ra $p\mid q$, vô lí.
@dap $n=p^m$ với $p$ nguyên tố, $m\ge2$.
@het

@bai 5 | de | IMO Shortlist 2007, N2 | chọn $k$ đặc biệt
Cho các số nguyên $b,n>1$. Biết với mỗi số nguyên $k>1$ có số nguyên $a_k$ sao cho $k\mid b-a_k^n$. Chứng minh rằng $b=A^n$ với một số nguyên $A$.
@goi Lấy $k=b^2$.
@giai
**1. Chọn $k=b^2$.** Có $a$ để $b^2\mid b-a^n$, tức $a^n=b(1-bx)$ với $x$ nguyên.

**2. So sánh số mũ.** $(b,1-bx)=1$. Với mỗi số nguyên tố $p\mid b$ có $v_p(b)=v_p(a^n)=n\,v_p(a)$ chia hết cho $n$. Vì $b>0$ nên $b$ là luỹ thừa bậc $n$.
@het

@bai 6 | de+ | IMO 1984, Bài 6 | luỹ thừa của $2$
Cho các số nguyên dương lẻ $a<b<c<d$ thoả mãn $ad=bc$, $a+d=2^k$, $b+c=2^m$ với $k,m$ nguyên. Chứng minh rằng $a=1$.
@goi $k>m$. Biến đổi $a(2^k-a)=b(2^m-b)$.
@goi $b^2-a^2=2^m(b-2^{k-m}a)$. Hai thừa số $b-a$, $b+a$ chia hết cho luỹ thừa nào của $2$?
@giai
**1. $k>m$.** $(a+d)^2-(d-a)^2=4ad=4bc=(b+c)^2-(c-b)^2$ và $d-a>c-b$ nên $a+d>b+c$, $k>m$.

**2. Biến đổi.** Thay $d=2^k-a$, $c=2^m-b$ vào $ad=bc$: $2^mb-2^ka=b^2-a^2$, tức
$$2^m(b-2^{k-m}a)=(b-a)(b+a).\tag{1}$$

**3. Phân bố luỹ thừa của $2$.** $b-a$ và $b+a$ chẵn, tổng bằng $2b\equiv2\pmod4$ nên có đúng một số không chia hết cho $4$. Theo (1) một trong hai số chia hết cho $2^{m-1}$. Vì $b<c$ và $b+c=2^m$ nên $b<2^{m-1}$, $0<b-a<2^{m-1}$, do đó $2^{m-1}\mid b+a$. Lại có $b+a<2b<2^m$, nên $a+b=2^{m-1}$ và $b-a=2(b-2^{k-m}a)$, suy ra $a+b=2^{k-m+1}a$.

**4. Kết luận.** $2^{m-1}=2^{k-m+1}a$ với $a$ lẻ nên $a=1$.
@het

@bai 7 | tb | IMO 2011, Bài 5 | hàm số và chia hết
Cho hàm $f:\mathbb Z\to\mathbb N^*$ sao cho $f(m-n)\mid f(m)-f(n)$ với mọi $m,n$ nguyên. Chứng minh rằng nếu $f(m)\le f(n)$ thì $f(m)\mid f(n)$.
@goi Thay $n=0$, rồi thay $m=0$.
@goi Có $f(m-n)\mid f(m)-f(n)$ và $f(m)\mid f(m-n)-f(-n)$. So sánh độ lớn khi $f(m)<f(n)$.
@giai
**1. Tính chẵn.** $n=0$: $f(m)\mid f(m)-f(0)$ nên $f(m)\mid f(0)$ với mọi $m$. $m=0$: $f(-n)\mid f(0)-f(n)$ nên $f(-n)\mid f(n)$; đổi $n$ thành $-n$: $f(n)\mid f(-n)$. Vậy $f(-n)=f(n)$.

**2. Hai quan hệ chia hết.** Cho $f(m)<f(n)$ (nếu bằng nhau thì hiển nhiên). Thay $(m,n)$ bởi $(m,n)$: $f(m-n)\mid f(m)-f(n)$, hiệu này khác $0$ nên $f(m-n)\le f(n)-f(m)<f(n)$.
Thay $(m,n)$ bởi $(m-n,-n)$: $f(m)\mid f(m-n)-f(-n)=f(m-n)-f(n)$.

**3. Thêm một quan hệ.** Thay $(m,n)$ bởi $(m,m-n)$: $f(n)\mid f(m)-f(m-n)$. Vì $0<f(m)<f(n)$ và $0<f(m-n)<f(n)$ nên $|f(m)-f(m-n)|<f(n)$, do đó $f(m-n)=f(m)$.

**4. Kết luận.** Thay vào quan hệ $f(m)\mid f(m-n)-f(n)$ được $f(m)\mid f(n)$.
@het

@bai 8 | tb | IMO 2014, Bài 5 | gộp đồng xu
Với mỗi số nguyên dương $n$, ngân hàng Cape Town phát hành các đồng xu mệnh giá $\dfrac1n$. Cho một bộ hữu hạn đồng xu như vậy (mệnh giá không nhất thiết khác nhau) có tổng không quá $99+\dfrac12$. Chứng minh rằng có thể chia bộ này thành không quá $100$ nhóm, mỗi nhóm có tổng không quá $1$.
@goi Gộp các đồng xu có tổng dạng $\dfrac1k$ thành một. Sau khi gộp hết, còn mỗi loại nhiều nhất bao nhiêu đồng?
@goi Xếp các đồng $\dfrac1{2k-1}$ và $\dfrac1{2k}$ vào nhóm thứ $k$.
@giai
Chứng minh với tổng không quá $N-\dfrac12$ thì chia được thành $N$ nhóm.

**1. Gộp.** Nếu có vài đồng xu có tổng bằng $\dfrac1k$ với $k$ nguyên dương thì thay chúng bằng một đồng $\dfrac1k$. Chia được bộ mới thì chia được bộ cũ. Số đồng xu giảm nên quá trình dừng. Khi đó với mỗi $k$ chẵn có nhiều nhất một đồng $\dfrac1k$ (hai đồng gộp thành $\frac1{k/2}$), với mỗi $k>1$ lẻ có nhiều nhất $k-1$ đồng.

**2. Các đồng mệnh giá $1$.** Nếu có $d$ đồng mệnh giá $1$ thì cho mỗi đồng một nhóm, còn lại tổng không quá $(N-d)-\dfrac12$ và cần chia vào $N-d$ nhóm. Vậy có thể giả sử không có đồng mệnh giá $1$.

**3. Các đồng lớn.** Với $k=1,\dots,N$, xếp các đồng $\dfrac1{2k-1}$ và $\dfrac1{2k}$ vào nhóm thứ $k$. Tổng nhóm này không quá $(2k-2)\cdot\dfrac1{2k-1}+\dfrac1{2k}<1$ (vì $\frac1{2k}<\frac1{2k-1}$).

**4. Các đồng nhỏ.** Còn các đồng mệnh giá nhỏ hơn $\dfrac1{2N}$. Thêm từng đồng một. Tại mỗi lúc tổng tất cả nhỏ hơn hoặc bằng $N-\dfrac12$ nên có nhóm có tổng không quá $\dfrac{N-1/2}N=1-\dfrac1{2N}$, thêm đồng này vào nhóm đó tổng vẫn nhỏ hơn $1$.

Lấy $N=100$.
@het

@bai 9 | tb | IMO 2024, Bài 2 | ước chung ổn định
Tìm tất cả các cặp số nguyên dương $(a,b)$ sao cho có các số nguyên dương $g$ và $N$ để $\gcd(a^n+b,\ b^n+a)=g$ với mọi $n\ge N$.
@goi Xét $M=ab+1$. $a,b$ nguyên tố cùng nhau với $M$.
@goi Chọn $n\equiv-1\pmod{\varphi(M)}$.
@giai
**1. $M=ab+1$ là ước của $g$.** $(a,M)=(b,M)=1$. Với $n\ge N$, $n\equiv-1\pmod{\varphi(M)}$: $a^n\equiv a^{-1}\equiv-b\pmod M$ vì $ab\equiv-1$. Vậy $M\mid a^n+b$, tương tự $M\mid b^n+a$. Suy ra $M\mid g$.

**2. Dùng $n$ khác.** Lấy $n\ge N$ với $\varphi(M)\mid n$: $M\mid a^n+b\equiv1+b$ và $M\mid1+a$.

**3. Kết luận.** $ab+1\le a+1$ và $ab+1\le b+1$ nên $b\le1$ và $a\le1$. Vậy $a=b=1$.

**Thử lại.** $a=b=1$: ước chung luôn bằng $2$.
@dap $(1,1)$.
@het

@bai 10 | tb+ | IMO 2015, Bài 2 | luỹ thừa của $2$
Tìm tất cả các bộ ba số nguyên dương $(a,b,c)$ sao cho mỗi số $ab-c$, $bc-a$, $ca-b$ là một luỹ thừa của $2$ (kể cả $2^0=1$).
@goi Giả sử $a\le b\le c$. Chứng minh $a\ge2$. Xét riêng khi có hai số bằng nhau.
@goi Khi $a<b<c$: cộng, trừ $ca-b=2^\beta$ và $bc-a=2^\alpha$.
@giai
Giả sử $a\le b\le c$. $a=1$ thì $ab-c=b-c\le0$, vô lí, nên $a\ge2$. Đặt $ab-c=2^\gamma$, $ca-b=2^\beta$, $bc-a=2^\alpha$; $\alpha\ge\beta\ge\gamma$ vì $bc-a\ge ca-b\ge ab-c$.

**1. $a=b$.** $ac-a=a(c-1)=2^\beta$ nên $a$ và $c-1$ là luỹ thừa của $2$; $a^2-c=2^\gamma$. Nếu $c-1=1$: $c=2$, $a=2$: $(2,2,2)$ được. Nếu $c-1=2^s$, $s\ge1$ thì $c$ lẻ, $a^2-c$ lẻ nên $a^2-c=1$, $c=a^2-1$, $a^2-2=2^s$, $a=2$, $c=3$: $(2,2,3)$ được.

**2. $b=c>a$.** $ab-b=b(a-1)=2^\gamma$ nên $b$, $a-1$ là luỹ thừa của $2$; $b^2-a=2^\alpha$. $b>a\ge2$ nên $4\mid b$. Nếu $a-1\ge2$ thì $a$ lẻ, $b^2-a$ lẻ và lớn hơn $1$, vô lí. Nếu $a=2$ thì $b^2-2\equiv2\pmod4$, $b^2-2=2$, vô lí.

**3. $2=a<b<c$.** $2b-c=2^\gamma$, $2c-b=2^\beta$, $bc-2=2^\alpha$. Vì $bc-2\ge10$ nên $4\mid bc-2$, trong $b,c$ có đúng một số chẵn và số đó đồng dư $2$ theo mod $4$. Nếu $b$ lẻ thì $2c-b$ lẻ và lớn hơn $1$, vô lí. Vậy $c$ lẻ, $b\equiv2\pmod4$, $b\ge6$, $2b-c$ lẻ nên $c=2b-1$. Khi đó
$$2^\beta=3b-2,\qquad2^\alpha=2b^2-b-2.$$
Thay $3b=2^\beta+2$: $9\cdot2^\alpha=2(3b)^2-3(3b)-18=2^{2\beta+1}+5\cdot2^\beta-16$. $b\ge6$ nên $\beta\ge4$. Nếu $\beta\ge5$ thì vế phải chia cho $32$ dư $16$, suy ra $2^\alpha=16$, trái với $bc-2\ge6\cdot11-2=64$. Vậy $\beta=4$, $b=6$, $c=11$, $bc-2=64$: $(2,6,11)$ được.

**4. $3\le a<b<c$.** Cộng và trừ hai đẳng thức $bc-a=2^\alpha$, $ca-b=2^\beta$:
$$(c-1)(a+b)=2^\alpha+2^\beta,\qquad(c+1)(b-a)=2^\alpha-2^\beta.$$
Hai vế phải đều chia hết cho $2^\beta$. Trong $c-1$, $c+1$ có ít nhất một số không chia hết cho $4$.

*$c+1$ không chia hết cho $4$.* Khi đó $2^{\beta-1}\mid b-a$, nên $b-a\ge\dfrac{ca-b}2$, $3b\ge(c+2)a\ge3(c+2)$, vô lí.

*$c-1$ không chia hết cho $4$.* Khi đó $2^{\beta-1}\mid a+b$, nên $a+b\ge\dfrac{ca-b}2$, tức
$$2a+3b\ge ca.\tag{1}$$
Vì $c\ge b+1$ nên $a+3b\ge ab$, $(a-3)(b-1)\le3$. Nếu $a\ge4$ thì $b\ge5$, vế trái ít nhất $4$, vô lí. Vậy $a=3$, và (1) cho $c\le b+2$.

- $c=b+1$: $3b-c=2b-1=2^\gamma$ lẻ nên $b=1$, vô lí.
- $c=b+2$: $2b-2=2^\gamma$, $2b+6=2^\beta$. Hai luỹ thừa của $2$ hơn kém nhau $8$ là $8$ và $16$, nên $b=5$, $c=7$, $bc-a=32$: $(3,5,7)$ được.

**Thử lại.** $(2,2,2)$: $2,2,2$. $(2,2,3)$: $1,4,4$. $(2,6,11)$: $1,16,64$. $(3,5,7)$: $8,16,32$.
@dap Các hoán vị của $(2,2,2)$, $(2,2,3)$, $(2,6,11)$, $(3,5,7)$.
@het

@bai 11 | kho | IMO 2003, Bài 6 | cấp và luỹ thừa bậc $p$
Cho $p$ là số nguyên tố. Chứng minh rằng có số nguyên tố $q$ sao cho với mọi số nguyên $n$, số $n^p-p$ không chia hết cho $q$.
@goi Cần $q\equiv1\pmod p$ để có số không là luỹ thừa bậc $p$. Muốn $p^{\frac{q-1}p}\not\equiv1\pmod q$.
@goi Xét ước nguyên tố của $N=\dfrac{p^p-1}{p-1}=1+p+\dots+p^{p-1}$, $N\not\equiv1\pmod{p^2}$.
@giai
**1. Chọn $q$.** $N=1+p+p^2+\dots+p^{p-1}\equiv1+p\pmod{p^2}$, nên $N$ có ước nguyên tố $q$ với $q\not\equiv1\pmod{p^2}$ (nếu mọi ước nguyên tố đồng dư $1$ thì $N\equiv1$). Hiển nhiên $q\ne p$.

**2. Cấp của $p$ theo mod $q$.** $p^p\equiv1\pmod q$. Nếu $p\equiv1\pmod q$ thì $N\equiv p\equiv 1\pmod q$, trái với $q\mid N$. Vậy cấp của $p$ bằng $p$, $p\mid q-1$.

**3. Kết luận.** Giả sử có $n$ với $n^p\equiv p\pmod q$. Khi đó $n^{p^2}\equiv p^p\equiv1$, và $n^p\equiv p\not\equiv1$, nên cấp của $n$ bằng $p^2$. Suy ra $p^2\mid q-1$, trái với cách chọn $q$.
@het

@bai 12 | tst | IMO 2022, Bài 3 | xếp số nguyên tố quanh vòng tròn
Cho $k$ nguyên dương và $S$ là một tập hữu hạn gồm ít nhất ba số nguyên tố lẻ. Chứng minh rằng có nhiều nhất một cách xếp các phần tử của $S$ quanh một vòng tròn (không phân biệt các cách nhận được từ nhau qua phép quay hay phép lật) sao cho tích hai số cạnh nhau bất kì có dạng $x^2+x+k$ với $x$ nguyên dương.
@goi Lấy $p$ là số lớn nhất của $S$. Có nhiều nhất mấy số $q<p$ để $pq=x^2+x+k$?
@goi Nếu $pq=x^2+x+k$, $pr=y^2+y+k$ với $x+y=p-1$ thì $qr$ có dạng gì?
@giai
Nói hai số nguyên tố $q,r$ là *hợp nhau* nếu $qr=x^2+x+k$ với $x$ nguyên. Vì $x^2+x$ không đổi khi thay $x$ bởi $-1-x$ nên có thể coi $x\ge0$. Ta chứng minh kết quả mạnh hơn, cho phép $x\ge0$.

**1. Số lớn nhất hợp với nhiều nhất hai số nhỏ hơn.** Cho $p$ nguyên tố, $q<p$ hợp với $p$: $pq=x^2+x+k<p^2$ nên $0\le x\le p-1$. Phương trình $x^2+x+k\equiv0\pmod p$ có nhiều nhất hai nghiệm trong $\{0,\dots,p-1\}$, nếu có hai nghiệm $x,y$ thì $x+y=p-1$. Vậy có nhiều nhất hai số $q$.

**2. Hai số đó hợp nhau.** Cho $pq=x^2+x+k$, $pr=y^2+y+k$, $q\ne r$, $x+y=p-1$. Trừ: $p(q-r)=(x-y)(x+y+1)=(x-y)p$, nên $q-r=x-y$. Đặt $t=x-q$:
$$t^2+t+k=(x^2+x+k)-2xq+q^2-q=q(p-2x+q-1)=q(y-x+q)=qr.$$
Vậy $q$ và $r$ hợp nhau.

**3. Quy nạp theo $|S|$.** $|S|=3$: chỉ có một cách xếp ba số quanh vòng tròn. Cho $|S|\ge4$, $p=\max S$. Trong mọi cách xếp thoả mãn, hai số cạnh $p$ là hai số khác nhau, nhỏ hơn $p$, hợp với $p$; theo bước 1 đó là hai số $q,r$ xác định. Bỏ $p$ đi, $q$ và $r$ đứng cạnh nhau và hợp nhau theo bước 2, nên được một cách xếp thoả mãn của $S\setminus\{p\}$. Theo giả thiết quy nạp cách này là duy nhất, và $p$ phải được chèn vào giữa $q$ và $r$. Vậy cách xếp của $S$ là duy nhất.
@het
