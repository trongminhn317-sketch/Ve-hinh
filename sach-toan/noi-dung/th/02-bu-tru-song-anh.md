# Nguyên lý bù trừ và phương pháp song ánh

## Lý thuyết

::: dl [Nguyên lý bù trừ]
Với các tập hữu hạn $A_1,\dots,A_n$:
$$|A_1\cup\dots\cup A_n|=\sum_i|A_i|-\sum_{i<j}|A_i\cap A_j|+\sum_{i<j<k}|A_i\cap A_j\cap A_k|-\dots+(-1)^{n-1}|A_1\cap\dots\cap A_n|.$$
Nếu dừng lại sau một số tổng thì được một chặn trên (dừng ở tổng mang dấu $+$) hoặc chặn dưới (dừng ở tổng mang dấu $-$).
:::

::: cm
Xét phần tử $x$ thuộc đúng $m\ge1$ tập. Ở vế phải, dừng sau $r$ tổng, $x$ được đếm
$$\binom m1-\binom m2+\dots+(-1)^{r-1}\binom mr=1-\sum_{i=0}^r(-1)^i\binom mi=1-(-1)^r\binom{m-1}r$$
lần (đẳng thức cuối chứng minh bằng $\dbinom mi=\dbinom{m-1}i+\dbinom{m-1}{i-1}$). Khi $r\ge m$ số này bằng $1$. Khi $r<m$ nó $\ge1$ nếu $r$ lẻ, $\le1$ nếu $r$ chẵn.
:::

::: hq
1. Số toàn ánh từ tập $m$ phần tử lên tập $n$ phần tử là $\displaystyle\sum_{i=0}^n(-1)^i\binom ni(n-i)^m$.
2. Số hoán vị của $n$ phần tử không có điểm bất động là $\displaystyle D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$.
:::

::: cm
1\. Gọi $A_i$ là tập các ánh xạ không nhận giá trị $i$. Giao của $k$ tập như thế có $(n-k)^m$ ánh xạ. Lấy $n^m$ trừ đi số phần tử của hợp.

2\. Gọi $A_i$ là tập các hoán vị giữ nguyên $i$. Giao của $k$ tập có $(n-k)!$ hoán vị, và $\dbinom nk(n-k)!=\dfrac{n!}{k!}$.
:::

::: dl [Nguyên lý song ánh]
Cho $X,Y$ hữu hạn và ánh xạ $f:X\to Y$. Nếu $f$ đơn ánh thì $|X|\le|Y|$; toàn ánh thì $|X|\ge|Y|$; song ánh thì $|X|=|Y|$. Nếu mỗi phần tử của $Y$ là ảnh của đúng $k$ phần tử của $X$ thì $|X|=k|Y|$.
:::

::: dl [Số Catalan, phép phản xạ]
Số đường đi trên lưới từ $(0,0)$ đến $(n,n)$, mỗi bước sang phải hoặc lên trên một đơn vị, không vượt lên phía trên đường thẳng $y=x$ là
$$C_n=\frac1{n+1}\binom{2n}n.$$
:::

::: cm
Có tất cả $\dbinom{2n}n$ đường đi. Xét một đường đi xấu, tức có lúc lên phía trên $y=x$. Lấy điểm đầu tiên nó chạm đường thẳng $y=x+1$ và lấy đối xứng phần đường đi từ điểm đó trở đi qua đường thẳng $y=x+1$. Điểm cuối $(n,n)$ biến thành $(n-1,n+1)$, ta được một đường đi từ $(0,0)$ đến $(n-1,n+1)$. Ngược lại mọi đường đi đến $(n-1,n+1)$ đều phải cắt $y=x+1$, lấy đối xứng như trên được lại một đường đi xấu. Vậy số đường đi xấu là $\dbinom{2n}{n-1}$ và
$$C_n=\binom{2n}n-\binom{2n}{n-1}=\frac1{n+1}\binom{2n}n.$$
:::

## Ví dụ

::: vd
Có bao nhiêu số nguyên dương không vượt quá $1000$ và không chia hết cho số nào trong các số $2,3,5$?
:::
::: lg
**1. Đặt các tập.** Gọi $A_k$ là tập các số từ $1$ đến $1000$ chia hết cho $k$: $|A_2|=500$, $|A_3|=333$, $|A_5|=200$, $|A_6|=166$, $|A_{10}|=100$, $|A_{15}|=66$, $|A_{30}|=33$.

**2. Bù trừ.** $1000-(500+333+200)+(166+100+66)-33=266$.
:::

::: vd [IMO 1989, Bài 6]
Hoán vị $(x_1,x_2,\dots,x_{2n})$ của $1,2,\dots,2n$ gọi là có tính chất $P$ nếu $|x_i-x_{i+1}|=n$ với ít nhất một $i\in\{1,\dots,2n-1\}$. Chứng minh rằng với mỗi $n\ge1$, số hoán vị có tính chất $P$ nhiều hơn số hoán vị không có tính chất $P$.
:::
::: lg
**1. Đặt các tập.** Gọi $A_k$ ($1\le k\le n$) là tập các hoán vị trong đó $k$ và $k+n$ đứng cạnh nhau. Tập các hoán vị có tính chất $P$ là $A_1\cup\dots\cup A_n$.

**2. Tính số phần tử.** Coi $k,k+n$ là một khối: $|A_k|=2(2n-1)!$. Với $k\ne l$, coi là hai khối: $|A_k\cap A_l|=4(2n-2)!$.

**3. Chặn dưới.** Theo nguyên lý bù trừ, dừng ở tổng thứ hai:
$$|A_1\cup\dots\cup A_n|\ge2n(2n-1)!-4\binom n2(2n-2)!=2n(2n-2)!\big((2n-1)-(n-1)\big)=2n^2(2n-2)!.$$

**4. So với một nửa.** $\dfrac{(2n)!}2=n(2n-1)(2n-2)!<2n^2(2n-2)!$. Vậy hơn một nửa số hoán vị có tính chất $P$.
:::

::: vd [IMO 2002, Bài 1]
Cho $n$ nguyên dương và $T$ là tập các điểm $(x,y)$ với $x,y$ nguyên không âm, $x+y<n$. Mỗi điểm của $T$ được tô đỏ hoặc xanh sao cho nếu $(x,y)$ đỏ thì mọi điểm $(x',y')$ của $T$ với $x'\le x$, $y'\le y$ cũng đỏ. Gọi $A$ là số cách chọn $n$ điểm xanh có hoành độ đôi một khác nhau, $B$ là số cách chọn $n$ điểm xanh có tung độ đôi một khác nhau. Chứng minh rằng $A=B$.
:::
::: lg
**1. Viết $A$, $B$ thành tích.** Gọi $a_i$ là số điểm xanh có hoành độ $i$, $b_i$ là số điểm xanh có tung độ $i$, $0\le i\le n-1$. Khi đó $A=a_0a_1\cdots a_{n-1}$, $B=b_0b_1\cdots b_{n-1}$. Ta chứng minh $(b_i)$ là một hoán vị của $(a_i)$, quy nạp theo số điểm đỏ.

**2. Không có điểm đỏ.** $a_i=b_i=n-i$.

**3. Bước quy nạp.** Lấy điểm đỏ $(x,y)$ có $x+y$ lớn nhất. Các điểm $(x',y')\ne(x,y)$ với $x'\ge x$, $y'\ge y$ đều xanh vì có tổng lớn hơn. Do đó nếu đổi $(x,y)$ thành xanh thì điều kiện vẫn đúng. Ở cột $x$, các điểm phía trên $(x,y)$ xanh, các điểm phía dưới đỏ, nên $a_x=n-1-x-y$; tương tự $b_y=n-1-x-y$.

Sau khi đổi màu, $a_x$ và $b_y$ cùng tăng $1$, vẫn bằng nhau, các số khác giữ nguyên. Theo giả thiết quy nạp, sau khi đổi, $(b_i)$ là hoán vị của $(a_i)$; bỏ đi cặp $a_x=b_y$ rồi trả lại giá trị cũ thì kết luận vẫn đúng trước khi đổi.
:::

@bai 1 | dt | | bù trừ hai tập
Có bao nhiêu số nguyên dương không vượt quá $2027$, không chia hết cho $3$ và không chia hết cho $7$?
@goi Trừ số bội của $3$, số bội của $7$ rồi cộng lại số bội của $21$.
@giai
**1. Đếm bội.** $\left\lfloor\dfrac{2027}3\right\rfloor=675$, $\left\lfloor\dfrac{2027}7\right\rfloor=289$, $\left\lfloor\dfrac{2027}{21}\right\rfloor=96$.

**2. Bù trừ.** $2027-675-289+96=1159$.
@dap $1159$.
@het

@bai 2 | dt+ | | số toàn ánh
Có bao nhiêu cách tặng $5$ món quà khác nhau cho $3$ bạn sao cho bạn nào cũng có quà?
@goi Loại các cách có bạn không được quà.
@giai
**1. Không có điều kiện.** Mỗi món có $3$ cách tặng: $3^5=243$ cách.

**2. Bù trừ.** Có $3\cdot2^5=96$ (đếm cho từng bạn không được quà), hai bạn cùng không được quà: $3\cdot1^5=3$. Số cách cần tìm: $243-96+3=150$.
@dap $150$.
@het

@bai 3 | dt+ | | hoán vị không điểm bất động
Có $5$ lá thư và $5$ phong bì đã ghi địa chỉ tương ứng. Bỏ ngẫu nhiên mỗi lá vào một phong bì. Có bao nhiêu cách để không lá nào đúng địa chỉ? Có bao nhiêu cách để có đúng một lá đúng địa chỉ?
@goi Dùng công thức $D_n$. Với câu sau, chọn lá đúng địa chỉ trước.
@giai
**1. Không lá nào đúng.** $D_5=120\left(1-1+\dfrac12-\dfrac16+\dfrac1{24}-\dfrac1{120}\right)=60-20+5-1=44$.

**2. Đúng một lá.** Chọn lá đúng có $5$ cách, bốn lá còn lại không lá nào đúng: $D_4=24\left(\dfrac12-\dfrac16+\dfrac1{24}\right)=12-4+1=9$. Có $45$ cách.
@dap $44$ và $45$.
@het

@bai 4 | tinh | | bù trừ hoặc đổi biến
Có bao nhiêu số tự nhiên có không quá $4$ chữ số và tổng các chữ số bằng $30$?
@goi Viết số thành $4$ chữ số $x,y,z,t\in\{0,\dots,9\}$ (thêm số $0$ ở đầu nếu cần).
@goi Thay mỗi chữ số $x$ bởi $9-x$.
@giai
**1. Lập phương trình.** Cần số nghiệm của $x+y+z+t=30$ với $0\le x,y,z,t\le9$.

**2. Song ánh.** Thay $x'=9-x$, …: $x'+y'+z'+t'=36-30=6$ với các ẩn từ $0$ đến $9$. Tổng bằng $6$ nên điều kiện $\le9$ tự thoả mãn. Có $\dbinom{6+3}3=84$ nghiệm.

**Thử lại.** Bù trừ trực tiếp: $\dbinom{33}3-4\dbinom{23}3+6\dbinom{13}3-4\dbinom33=5456-7084+1716-4=84$.
@dap $84$.
@het

@bai 5 | tinh | | công thức hàm Euler
Cho $n=p_1^{\alpha_1}p_2^{\alpha_2}\cdots p_k^{\alpha_k}$ là phân tích ra thừa số nguyên tố. Dùng nguyên lý bù trừ, chứng minh rằng số các số nguyên dương không vượt quá $n$ và nguyên tố cùng nhau với $n$ là
$$\varphi(n)=n\left(1-\frac1{p_1}\right)\left(1-\frac1{p_2}\right)\cdots\left(1-\frac1{p_k}\right).$$
@goi Gọi $A_i$ là tập các số từ $1$ đến $n$ chia hết cho $p_i$.
@giai
**1. Đặt các tập.** Số $m\le n$ nguyên tố cùng nhau với $n$ khi và chỉ khi $m$ không thuộc tập nào trong $A_1,\dots,A_k$, với $A_i$ là tập các số từ $1$ đến $n$ chia hết cho $p_i$. Với các chỉ số phân biệt $i_1,\dots,i_r$: $|A_{i_1}\cap\dots\cap A_{i_r}|=\dfrac n{p_{i_1}\cdots p_{i_r}}$.

**2. Bù trừ.**
$$\varphi(n)=n-\sum_i\frac n{p_i}+\sum_{i<j}\frac n{p_ip_j}-\dots=n\prod_{i=1}^k\left(1-\frac1{p_i}\right),$$
vì khai triển tích ở vế phải ra đúng các hạng tử đó.
@het

@bai 6 | tinh+ | | cặp ngồi cạnh nhau
Có bao nhiêu cách xếp $4$ cặp vợ chồng ngồi quanh một bàn tròn $8$ ghế sao cho không có cặp vợ chồng nào ngồi cạnh nhau? (Hai cách xếp trùng nhau khi xoay bàn được coi là một.)
@goi Gọi $A_i$ là tập các cách xếp mà cặp thứ $i$ ngồi cạnh nhau. Coi mỗi cặp như một khối.
@giai
**1. Tính các giao.** Nếu $k$ cặp đã cho ngồi cạnh nhau thì có $8-k$ khối xếp quanh bàn, $(7-k)!$ cách, mỗi cặp có $2$ thứ tự: $2^k(7-k)!$ cách.

**2. Bù trừ.**
$$7!-\binom41\cdot2\cdot6!+\binom42\cdot4\cdot5!-\binom43\cdot8\cdot4!+\binom44\cdot16\cdot3!=5040-5760+2880-768+96=1488.$$
@dap $1488$.
@het

@bai 7 | tinh+ | | phép phản xạ
Có $2n$ người xếp hàng mua vé, mỗi vé giá $50$ nghìn đồng. Trong đó $n$ người chỉ có một tờ $50$ nghìn, $n$ người chỉ có một tờ $100$ nghìn. Lúc đầu quầy vé không có tiền. Có bao nhiêu cách xếp thứ tự hai loại người này (không phân biệt những người cùng loại) để quầy luôn trả lại được tiền thừa?
@goi Coi người có tờ $50$ là bước sang phải, người có tờ $100$ là bước lên trên.
@giai
**1. Chuyển thành đường đi.** Đi từ $(0,0)$: gặp người có tờ $50$ thì sang phải, gặp người có tờ $100$ thì lên trên. Quầy trả lại được khi và chỉ khi tại mọi thời điểm số người có tờ $50$ không ít hơn số người có tờ $100$, tức đường đi không vượt lên trên $y=x$.

**2. Đếm.** Đường đi kết thúc ở $(n,n)$. Theo định lý về số Catalan có $\dfrac1{n+1}\dbinom{2n}n$ cách.
@dap $\dfrac1{n+1}\dbinom{2n}n$.
@het

@bai 8 | de | USAMO 1996, Bài 4 | song ánh hai – một
Một dãy nhị phân độ dài $n$ là dãy $(x_1,\dots,x_n)$ với $x_i\in\{0,1\}$. Gọi $a_n$ là số dãy nhị phân độ dài $n$ không chứa ba số hạng liên tiếp $0,1,0$; $b_n$ là số dãy nhị phân độ dài $n$ không chứa bốn số hạng liên tiếp $0,0,1,1$ hoặc $1,1,0,0$. Chứng minh rằng $b_{n+1}=2a_n$ với mọi $n\ge1$.
@goi Từ dãy độ dài $n+1$ lập dãy độ dài $n$: ghi $1$ nếu hai số hạng liên tiếp khác nhau, ghi $0$ nếu bằng nhau.
@giai
**1. Lập ánh xạ.** Với dãy $y=(y_1,\dots,y_{n+1})$, đặt $x_i=0$ nếu $y_i=y_{i+1}$ và $x_i=1$ nếu $y_i\ne y_{i+1}$, được dãy $x$ độ dài $n$.

**2. Mỗi $x$ có đúng hai $y$.** Biết $y_1$ và $x$ thì tính được lần lượt $y_2,\dots,y_{n+1}$. $y_1$ có hai giá trị.

**3. Đối chiếu điều kiện.** Bốn số hạng $y_i,\dots,y_{i+3}$ là $0,0,1,1$ hoặc $1,1,0,0$ khi và chỉ khi $x_i,x_{i+1},x_{i+2}$ là $0,1,0$. Vậy $y$ thoả điều kiện của $b_{n+1}$ khi và chỉ khi $x$ thoả điều kiện của $a_n$, suy ra $b_{n+1}=2a_n$.
@het

@bai 9 | de | | không có hai số liên tiếp tăng
Có bao nhiêu hoán vị $(a_1,a_2,\dots,a_n)$ của $1,2,\dots,n$ sao cho không có $i$ nào mà $a_{i+1}=a_i+1$? Biểu diễn kết quả theo $D_n$ và $D_{n-1}$.
@goi Gọi $A_k$ là tập các hoán vị mà $k+1$ đứng ngay sau $k$.
@goi $\dbinom{n-1}k(n-k)!=\dfrac{(n-1)!}{k!}(n-k)$.
@giai
**1. Đặt các tập.** Với $1\le k\le n-1$, gọi $A_k$ là tập các hoán vị trong đó $k+1$ đứng ngay sau $k$. Nếu bắt buộc $r$ điều kiện như thế thì các số dính lại thành $n-r$ khối theo thứ tự xác định, có $(n-r)!$ hoán vị.

**2. Bù trừ.**
$$Q_n=\sum_{r=0}^{n-1}(-1)^r\binom{n-1}r(n-r)!=(n-1)!\sum_{r=0}^{n-1}\frac{(-1)^r(n-r)}{r!}.$$

**3. Biến đổi.** Tách $n-r$:
$$Q_n=n!\sum_{r=0}^{n-1}\frac{(-1)^r}{r!}+(n-1)!\sum_{r=1}^{n-1}\frac{(-1)^{r-1}}{(r-1)!}.$$
Tổng đầu bằng $D_n-(-1)^n$. Tổng sau bằng $(n-1)!\displaystyle\sum_{s=0}^{n-2}\frac{(-1)^s}{s!}=D_{n-1}-(-1)^{n-1}$. Cộng lại $Q_n=D_n+D_{n-1}$.

**Thử lại.** $n=3$: các hoán vị $132$, $213$, $321$, có $3=D_3+D_2=2+1$.
@dap $D_n+D_{n-1}$ (với $n\ge2$).
@het

@bai 10 | tb | IMO 2008, Bài 5 | ánh xạ nhiều – một
Cho $n$ và $k$ là các số nguyên dương, $k\ge n$ và $k-n$ chẵn. Có $2n$ đèn đánh số $1,2,\dots,2n$, lúc đầu đều tắt. Mỗi bước đổi trạng thái của đúng một đèn. Gọi $N$ là số dãy gồm $k$ bước mà kết quả là các đèn $1,\dots,n$ sáng, các đèn $n+1,\dots,2n$ tắt. Gọi $M$ là số dãy gồm $k$ bước có kết quả như vậy và không bước nào động đến các đèn $n+1,\dots,2n$. Tính tỉ số $\dfrac NM$.
@goi Từ một dãy loại $N$ tạo một dãy loại $M$ bằng cách thay mỗi bước ở đèn $n+i$ bởi bước ở đèn $i$.
@goi Một dãy loại $M$ là ảnh của bao nhiêu dãy loại $N$? Xét riêng từng đèn $i$ được bấm $k_i$ lần.
@giai
**1. Lập ánh xạ.** Với dãy loại $N$, thay mỗi bước ở đèn $n+i$ bởi bước ở đèn $i$ ($1\le i\le n$). Trong dãy loại $N$, đèn $i$ được đổi một số lẻ lần, đèn $n+i$ một số chẵn lần, nên sau khi thay đèn $i$ được đổi một số lẻ lần: ta được một dãy loại $M$.

**2. Đếm số tạo ảnh.** Xét một dãy loại $M$, trong đó đèn $i$ được đổi $k_i$ lần, $k_i$ lẻ và $k_1+\dots+k_n=k$. Muốn có tạo ảnh, trong $k_i$ bước ở đèn $i$ phải chọn một số chẵn bước để chuyển sang đèn $n+i$. Số tập con có số phần tử chẵn của tập $k_i$ phần tử là $2^{k_i-1}$.

**3. Kết luận.** Mỗi dãy loại $M$ có đúng $\displaystyle\prod_{i=1}^n2^{k_i-1}=2^{k-n}$ tạo ảnh. $M>0$ (đổi mỗi đèn $1,\dots,n$ một lần, rồi đổi đèn $1$ thêm $k-n$ lần), nên $\dfrac NM=2^{k-n}$.
@dap $2^{k-n}$.
@het

@bai 11 | tb+ | IMO 1995, Bài 6 | chia thành nhóm $p$ tập
Cho $p$ là số nguyên tố lẻ. Tìm số tập con $A$ của tập $\{1,2,\dots,2p\}$ sao cho $A$ có đúng $p$ phần tử và tổng các phần tử của $A$ chia hết cho $p$.
@goi Chia $\{1,\dots,2p\}$ thành $\{1,\dots,p\}$ và $\{p+1,\dots,2p\}$. Thay đổi phần của $A$ nằm trong nửa đầu bằng phép quay vòng.
@giai
Đặt $U=\{1,\dots,p\}$, $V=\{p+1,\dots,2p\}$.

**1. Chia nhóm.** Xét các tập $A$ có $p$ phần tử khác $U$ và $V$. Khi đó $B=A\cap U$ có $m$ phần tử với $1\le m\le p-1$. Với $k=0,1,\dots,p-1$, gọi $B_k$ là tập có được từ $B$ khi cộng $k$ vào mỗi phần tử rồi lấy theo mod $p$ trong $U$, và $A_k=B_k\cup(A\cap V)$. Quan hệ "có được từ nhau bằng cách này" chia các tập $A$ thành các nhóm.

**2. Mỗi nhóm có $p$ tập và đúng một tập tốt.** Tổng các phần tử của $A_k$ đồng dư với tổng của $A$ cộng $km$ theo mod $p$. Vì $p\nmid m$ nên $p$ tổng này đôi một không đồng dư. Do đó $p$ tập $A_0,\dots,A_{p-1}$ đôi một khác nhau và có đúng một tập có tổng chia hết cho $p$.

**3. Kết luận.** Hai tập $U$, $V$ có tổng $\dfrac{p(p+1)}2$ và $p^2+\dfrac{p(p+1)}2$, đều chia hết cho $p$ vì $p$ lẻ. Số tập cần tìm là
$$\frac1p\left(\binom{2p}p-2\right)+2.$$

**Thử lại.** $p=3$: $\dfrac{20-2}3+2=8$.
@dap $\dfrac1p\left(\dbinom{2p}p-2\right)+2$.
@het
