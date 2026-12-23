# Phương pháp xác suất và đại số trong tổ hợp

## Lý thuyết

::: dn
Cho $\Omega$ là một tập hữu hạn các kết quả đồng khả năng. Xác suất của biến cố $A\subset\Omega$ là $P(A)=\dfrac{|A|}{|\Omega|}$. Cho $X$ là một đại lượng nhận giá trị thực theo mỗi kết quả, kì vọng $E[X]$ là trung bình cộng của $X$ trên tất cả các kết quả.
:::

::: dl [Ba công cụ]
1. $E[X_1+\dots+X_m]=E[X_1]+\dots+E[X_m]$, không cần điều kiện gì về các $X_i$.
2. Có một kết quả mà $X\ge E[X]$ và có một kết quả mà $X\le E[X]$.
3. $P(A_1\cup\dots\cup A_m)\le P(A_1)+\dots+P(A_m)$. Nếu tổng này nhỏ hơn $1$ thì có một kết quả không thuộc biến cố nào trong $A_1,\dots,A_m$.
:::

Cách dùng: muốn chứng minh tồn tại một cấu hình tốt, chọn ngẫu nhiên cấu hình rồi tính kì vọng (công cụ 1, 2) hoặc chặn xác suất xấu (công cụ 3). Thực chất đây là phép đếm hai cách viết gọn lại.

::: dl [Lọc bằng căn của đơn vị]
Cho $f(x)=\displaystyle\sum_ka_kx^k$ là một đa thức, $m\ge2$ và $\omega=\cos\dfrac{2\pi}m+i\sin\dfrac{2\pi}m$. Khi đó
$$\sum_{m\mid k}a_k=\frac1m\sum_{j=0}^{m-1}f(\omega^j).$$
:::

::: cm
$\displaystyle\sum_{j=0}^{m-1}\omega^{jk}$ bằng $m$ nếu $m\mid k$; nếu $m\nmid k$ thì bằng $\dfrac{\omega^{mk}-1}{\omega^k-1}=0$. Nhân với $a_k$ rồi cộng theo $k$.
:::

::: dl [Số chiều]
Với các bộ $n$ số (thực, hoặc các số $0,1$ cộng nhân theo mod $2$), mọi hệ có nhiều hơn $n$ vectơ đều phụ thuộc tuyến tính, tức có một tổ hợp tuyến tính với hệ số không cùng bằng $0$ cho vectơ $0$. Hệ phương trình tuyến tính thuần nhất có số phương trình ít hơn số ẩn luôn có nghiệm khác $0$.
:::

Với tập con $A\subset\{1,\dots,n\}$, vectơ đặc trưng $v_A$ có toạ độ thứ $i$ bằng $1$ nếu $i\in A$, bằng $0$ nếu không. Tích vô hướng $v_A\cdot v_B=|A\cap B|$. Nhờ vậy các giả thiết về số phần tử chung chuyển thành tích vô hướng. Muốn chứng minh có không quá $n$ tập thì chứng minh các vectơ đặc trưng độc lập tuyến tính.

## Ví dụ

::: vd [Erdős, 1947]
Cho $k\ge3$ và $n=\lfloor2^{k/2}\rfloor$. Chứng minh rằng có thể tô các cạnh của $K_n$ bằng hai màu sao cho không có $k$ đỉnh nào mà mọi cạnh nối chúng cùng màu.
:::
::: lg
**1. Tô ngẫu nhiên.** Mỗi cạnh tô đỏ hoặc xanh với xác suất $\dfrac12$, độc lập. Với $k$ đỉnh cho trước, xác suất để mọi cạnh nối chúng cùng màu là $2\cdot2^{-k(k-1)/2}$.

**2. Chặn xác suất xấu.** Xác suất có ít nhất một nhóm $k$ đỉnh như thế không vượt quá
$$\binom nk2^{1-\frac{k(k-1)}2}\le\frac{n^k}{k!}\cdot2^{1+\frac k2-\frac{k^2}2}\le\frac{2^{1+k/2}}{k!}<1\quad(k\ge3).$$

**3. Kết luận.** Có một cách tô không có nhóm nào như thế.
:::

::: vd [Thành phố lẻ]
Một thành phố có $n$ người lập các câu lạc bộ sao cho mỗi câu lạc bộ có một số lẻ thành viên, hai câu lạc bộ khác nhau bất kì có một số chẵn thành viên chung. Chứng minh rằng có không quá $n$ câu lạc bộ.
:::
::: lg
**1. Lập vectơ.** Xét các vectơ đặc trưng $v_1,\dots,v_m$ của các câu lạc bộ, tính theo mod $2$. Giả thiết cho $v_i\cdot v_i=1$, $v_i\cdot v_j=0$ với $i\ne j$.

**2. Độc lập tuyến tính.** Giả sử $c_1v_1+\dots+c_mv_m=0$. Nhân vô hướng với $v_i$ được $c_i=0$ với mọi $i$. Vậy $v_1,\dots,v_m$ độc lập tuyến tính trong không gian các bộ $n$ số, suy ra $m\le n$.
:::

::: vd
Tập $\{1,2,\dots,2000\}$ có bao nhiêu tập con (kể cả tập rỗng) có tổng các phần tử chia hết cho $5$?
:::
::: lg
**1. Lập đa thức.** $f(x)=\displaystyle\prod_{k=1}^{2000}(1+x^k)=\sum_sa_sx^s$, với $a_s$ là số tập con có tổng $s$. Cần tính $\displaystyle\sum_{5\mid s}a_s=\frac15\sum_{j=0}^4f(\omega^j)$, $\omega=\cos\dfrac{2\pi}5+i\sin\dfrac{2\pi}5$.

**2. Tính các giá trị.** $f(1)=2^{2000}$. Với $j=1,2,3,4$, các số $\omega^{jk}$, $k=1,\dots,5$, là năm căn bậc năm của $1$. Thay $x=-1$ vào $x^5-1=\displaystyle\prod_{k=1}^5(x-\omega^k)$ được $-2=-\displaystyle\prod_{k=1}^5(1+\omega^k)$, nên tích năm thừa số liên tiếp bằng $2$. Vậy $f(\omega^j)=2^{400}$.

**3. Kết luận.** Có $\dfrac15\left(2^{2000}+4\cdot2^{400}\right)$ tập con.
:::

::: vd
Cho đồ thị có $e$ cạnh. Chứng minh rằng có thể chia các đỉnh thành hai nhóm sao cho có ít nhất $\dfrac e2$ cạnh nối hai đỉnh khác nhóm.
:::
::: lg
**1. Chia ngẫu nhiên.** Mỗi đỉnh vào nhóm thứ nhất hoặc thứ hai với xác suất $\dfrac12$, độc lập. Mỗi cạnh nối hai đỉnh khác nhóm với xác suất $\dfrac12$.

**2. Tính kì vọng.** Kì vọng của số cạnh nối hai nhóm bằng tổng các xác suất, là $\dfrac e2$. Vậy có một cách chia với ít nhất $\dfrac e2$ cạnh.
:::

@bai 1 | dt | | kì vọng của tổng
Trong tất cả $n!$ hoán vị của $1,2,\dots,n$, trung bình mỗi hoán vị có bao nhiêu điểm bất động? Có bao nhiêu nghịch thế?
@goi Viết số điểm bất động thành tổng của $n$ đại lượng chỉ nhận giá trị $0$ và $1$.
@giai
**1. Điểm bất động.** Gọi $X_i=1$ nếu $a_i=i$, $X_i=0$ nếu không. $E[X_i]=\dfrac{(n-1)!}{n!}=\dfrac1n$. Số điểm bất động trung bình là $n\cdot\dfrac1n=1$.

**2. Nghịch thế.** Với mỗi cặp $i<j$, một nửa số hoán vị có $a_i>a_j$. Số nghịch thế trung bình là $\dfrac12\dbinom n2=\dfrac{n(n-1)}4$.
@dap $1$; $\dfrac{n(n-1)}4$.
@het

@bai 2 | dt+ | | lọc theo mod $3$
Tính $S_n=\dbinom n0+\dbinom n3+\dbinom n6+\dots$
@goi Áp dụng công thức lọc với $f(x)=(1+x)^n$, $m=3$.
@giai
**1. Lọc.** $\omega=\cos\dfrac{2\pi}3+i\sin\dfrac{2\pi}3$: $S_n=\dfrac13\left(2^n+(1+\omega)^n+(1+\omega^2)^n\right)$.

**2. Tính.** $1+\omega=\cos\dfrac\pi3+i\sin\dfrac\pi3$, $1+\omega^2=\cos\dfrac\pi3-i\sin\dfrac\pi3$, nên $(1+\omega)^n+(1+\omega^2)^n=2\cos\dfrac{n\pi}3$.

**Thử lại.** $n=3$: $\dfrac13(8-2)=2=\dbinom30+\dbinom33$.
@dap $\dfrac13\left(2^n+2\cos\dfrac{n\pi}3\right)$.
@het

@bai 3 | tinh | Szele | giải đấu ngẫu nhiên
Cho $n\ge2$. Chứng minh rằng có một giải đấu $n$ đội (hai đội bất kì gặp nhau đúng một trận, không hoà) mà có ít nhất $\dfrac{n!}{2^{n-1}}$ cách xếp các đội thành hàng sao cho mỗi đội thắng đội đứng ngay sau nó.
@goi Cho kết quả mỗi trận ngẫu nhiên. Một cách xếp cho trước thoả mãn với xác suất bao nhiêu?
@giai
**1. Chọn ngẫu nhiên.** Mỗi trận hai đội thắng với xác suất $\dfrac12$, độc lập. Với một cách xếp hàng cho trước, $n-1$ trận giữa các đội đứng liền nhau có kết quả đúng như yêu cầu với xác suất $\dfrac1{2^{n-1}}$.

**2. Tính kì vọng.** Có $n!$ cách xếp, kì vọng của số cách xếp thoả mãn là $\dfrac{n!}{2^{n-1}}$. Vậy có một giải đấu mà số cách xếp thoả mãn không ít hơn số này.
@het

@bai 4 | tinh+ | | dấu ngẫu nhiên
Cho $n$ vectơ $\vec v_1,\dots,\vec v_n$ trong mặt phẳng, mỗi vectơ có độ dài $1$. Chứng minh rằng có thể chọn các dấu $\varepsilon_1,\dots,\varepsilon_n\in\{1,-1\}$ sao cho $|\varepsilon_1\vec v_1+\dots+\varepsilon_n\vec v_n|\le\sqrt n$, và cũng có thể chọn các dấu để độ dài này $\ge\sqrt n$.
@goi Tính trung bình của bình phương độ dài.
@giai
**1. Chọn ngẫu nhiên.** Mỗi $\varepsilon_i$ bằng $1$ hoặc $-1$ với xác suất $\dfrac12$, độc lập. Đặt $X=|\varepsilon_1\vec v_1+\dots+\varepsilon_n\vec v_n|^2=\displaystyle\sum_{i=1}^n|\vec v_i|^2+2\sum_{i<j}\varepsilon_i\varepsilon_j\,\vec v_i\cdot\vec v_j$.

**2. Tính kì vọng.** $E[\varepsilon_i\varepsilon_j]=0$ với $i\ne j$, nên $E[X]=n$. Vậy có cách chọn dấu để $X\le n$ và có cách chọn dấu để $X\ge n$.
@het

@bai 5 | de | Caro, Wei | tập độc lập
Cho đồ thị có các đỉnh $v_1,\dots,v_n$ với bậc $d_1,\dots,d_n$. Chứng minh rằng có ít nhất $\displaystyle\sum_{i=1}^n\frac1{d_i+1}$ đỉnh đôi một không kề nhau.
@goi Xếp các đỉnh thành hàng ngẫu nhiên. Chọn những đỉnh đứng trước tất cả các đỉnh kề nó.
@giai
**1. Chọn ngẫu nhiên.** Xếp các đỉnh thành hàng theo một thứ tự ngẫu nhiên. Gọi $S$ là tập các đỉnh đứng trước tất cả các đỉnh kề với nó. Hai đỉnh của $S$ không thể kề nhau, vì khi đó mỗi đỉnh phải đứng trước đỉnh kia.

**2. Tính kì vọng.** $v_i\in S$ khi $v_i$ đứng đầu trong nhóm gồm nó và $d_i$ đỉnh kề, xác suất $\dfrac1{d_i+1}$. Vậy $E[|S|]=\displaystyle\sum_{i=1}^n\frac1{d_i+1}$, có một thứ tự mà $|S|$ không nhỏ hơn số này.
@het

@bai 6 | de | | ma trận lẻ
Cho $2n+1$ số thực có tính chất: bỏ đi bất kì số nào thì $2n$ số còn lại chia được thành hai nhóm, mỗi nhóm $n$ số, có tổng bằng nhau. Chứng minh rằng tất cả các số bằng nhau.
@goi Viết điều kiện thành hệ $2n+1$ phương trình bậc nhất. Các hệ số là $0,1,-1$.
@goi Trừ mọi số cho số cuối rồi chứng minh hệ $2n$ phương trình, $2n$ ẩn chỉ có nghiệm $0$: xét định thức theo mod $2$.
@giai
Gọi các số là $x_1,\dots,x_{2n+1}$.

**1. Lập hệ.** Khi bỏ $x_i$, ta có phương trình $\displaystyle\sum_{j\ne i}a_{ij}x_j=0$ với $a_{ij}\in\{1,-1\}$, có $n$ số $1$ và $n$ số $-1$. Vì tổng các hệ số của mỗi phương trình bằng $0$ nên các số $y_j=x_j-x_{2n+1}$ cũng thoả hệ, và $y_{2n+1}=0$.

**2. Định thức.** Lấy $2n$ phương trình đầu với $2n$ ẩn $y_1,\dots,y_{2n}$. Ma trận hệ số có đường chéo bằng $0$, các phần tử khác bằng $\pm1$. Định thức là một số nguyên, theo mod $2$ bằng định thức của ma trận $J$ có đường chéo $0$, các phần tử khác $1$. Khi khai triển định thức của $J$, mỗi hoán vị không có điểm bất động góp $\pm1$, nên định thức cùng tính chẵn lẻ với $D_{2n}$, số hoán vị không có điểm bất động của $2n$ phần tử.

**3. $D_{2n}$ lẻ.** Từ công thức $D_m=m!\displaystyle\sum_{k=0}^m\frac{(-1)^k}{k!}$ có $D_m=mD_{m-1}+(-1)^m$. Với $m=2n$ chẵn, $D_{2n}$ lẻ.

**4. Kết luận.** Định thức là số lẻ nên khác $0$, hệ chỉ có nghiệm $y_1=\dots=y_{2n}=0$. Vậy các số bằng nhau.
@het

@bai 7 | de+ | IMO Shortlist 2006, C3 | đồng nhất thức xác suất
Cho $S$ là tập hữu hạn điểm trong mặt phẳng, không có ba điểm nào thẳng hàng. Với mỗi đa giác lồi $P$ có các đỉnh thuộc $S$, gọi $a(P)$ là số đỉnh của $P$, $b(P)$ là số điểm của $S$ nằm ngoài $P$. Đoạn thẳng, điểm và tập rỗng cũng được coi là đa giác lồi có $2$, $1$ và $0$ đỉnh. Chứng minh rằng với mọi số thực $x$:
$$\sum_Px^{a(P)}(1-x)^{b(P)}=1,$$
tổng lấy theo tất cả các đa giác lồi như trên.
@goi Xét $0\le x\le1$. Tô đen mỗi điểm của $S$ với xác suất $x$, độc lập.
@goi Bao lồi của các điểm đen là đa giác nào?
@giai
**1. Tô ngẫu nhiên.** Xét $0\le x\le1$. Tô mỗi điểm của $S$ đen với xác suất $x$, trắng với xác suất $1-x$, độc lập. Bao lồi của các điểm đen là đúng một đa giác $P$ trong các đa giác đang xét.

**2. Tính xác suất.** Bao lồi là $P$ khi và chỉ khi các đỉnh của $P$ đều đen và các điểm của $S$ nằm ngoài $P$ đều trắng (các điểm nằm trong $P$ tuỳ ý). Xác suất là $x^{a(P)}(1-x)^{b(P)}$. Tổng các xác suất bằng $1$, nên đẳng thức đúng với $0\le x\le1$.

**3. Kết luận.** Hai vế là đa thức của $x$, bằng nhau tại vô hạn giá trị nên bằng nhau với mọi $x$.
@het

@bai 8 | de+ | Fisher | vectơ độc lập
Cho $\lambda\ge1$ và $A_1,\dots,A_m$ là các tập con đôi một khác nhau của $\{1,2,\dots,n\}$ sao cho $|A_i\cap A_j|=\lambda$ với mọi $i\ne j$. Chứng minh rằng $m\le n$.
@goi Xét riêng trường hợp có tập có đúng $\lambda$ phần tử.
@goi Tính bình phương độ dài của $c_1v_1+\dots+c_mv_m$.
@giai
**1. Có tập có $\lambda$ phần tử.** Giả sử $|A_1|=\lambda$. Khi đó $A_1\subset A_i$ với mọi $i$, các tập $A_i\setminus A_1$ $(i\ge2)$ khác rỗng và đôi một rời nhau. Vậy $m-1\le n-\lambda\le n-1$.

**2. Mọi tập có nhiều hơn $\lambda$ phần tử.** Gọi $v_i$ là vectơ đặc trưng của $A_i$. Giả sử $c_1v_1+\dots+c_mv_m=0$ với $c_i$ thực. Bình phương:
$$0=\sum_ic_i^2|A_i|+2\sum_{i<j}c_ic_j\lambda=\lambda\Big(\sum_ic_i\Big)^2+\sum_ic_i^2(|A_i|-\lambda).$$
Vế phải là tổng các số không âm, $|A_i|-\lambda>0$, nên mọi $c_i=0$. Các vectơ độc lập tuyến tính, $m\le n$.
@het

@bai 9 | tb | Erdős | chọn số nhân ngẫu nhiên
Một tập các số nguyên gọi là không tổng nếu không có $x,y,z$ thuộc tập đó (có thể $x=y$) mà $x+y=z$. Chứng minh rằng mọi tập $A$ gồm $n$ số nguyên khác $0$ đều chứa một tập con không tổng có nhiều hơn $\dfrac n3$ phần tử.
@goi Theo mod $p=3k+2$, tập $\{k+1,k+2,\dots,2k+1\}$ có tính chất gì?
@goi Nhân mọi phần tử của $A$ với một số $t$ chọn ngẫu nhiên.
@giai
**1. Một tập không tổng theo mod $p$.** Lấy số nguyên tố $p=3k+2$ lớn hơn giá trị tuyệt đối của mọi phần tử của $A$ (có vô hạn số nguyên tố dạng này). Đặt $C=\{k+1,\dots,2k+1\}$. Tổng hai phần tử của $C$ thuộc $[2k+2,4k+2]$, theo mod $p$ là $2k+2,\dots,3k+1$ hoặc $0,\dots,k$, đều không thuộc $C$.

**2. Chọn ngẫu nhiên.** Chọn $t\in\{1,\dots,p-1\}$ ngẫu nhiên đều. Với mỗi $a\in A$, $p\nmid a$ nên $ta$ mod $p$ nhận mỗi giá trị $1,\dots,p-1$ với xác suất bằng nhau. Xác suất để $ta$ mod $p$ thuộc $C$ là $\dfrac{k+1}{3k+1}>\dfrac13$.

**3. Kết luận.** Kì vọng của số phần tử $a\in A$ có $ta$ mod $p$ thuộc $C$ lớn hơn $\dfrac n3$. Có $t$ mà tập $B$ gồm các $a$ như thế có nhiều hơn $\dfrac n3$ phần tử. Nếu $x,y,z\in B$ và $x+y=z$ thì $tx+ty\equiv tz$, trái bước 1. Vậy $B$ không tổng.
@het

@bai 10 | tb | | bật đèn trên đồ thị
Cho một đồ thị $n$ đỉnh, mỗi đỉnh có một bóng đèn và một công tắc. Ấn công tắc ở một đỉnh thì đèn ở đỉnh đó và ở tất cả các đỉnh kề nó đổi trạng thái. Ban đầu mọi đèn đều tắt. Chứng minh rằng có thể làm cho tất cả các đèn cùng sáng.
@goi Quy nạp theo $n$. Bỏ một đỉnh $v$, dùng giả thiết quy nạp cho phần còn lại; trong đồ thị đầy đủ thì đèn ở $v$ ra sao?
@goi $n$ lẻ: có đỉnh bậc chẵn.
@giai
**1. Quy nạp theo $n$.** $n=1$ hiển nhiên. Giả sử đúng với $n-1$ đỉnh. Với mỗi đỉnh $v$, áp dụng giả thiết quy nạp cho đồ thị bỏ $v$, có tập công tắc $T_v$ mà khi ấn (trong đồ thị ban đầu) thì mọi đèn khác $v$ đổi trạng thái, còn đèn $v$ đổi hoặc không. Nếu có $v$ mà đèn $v$ cũng đổi thì xong. Xét trường hợp với mọi $v$, $T_v$ đổi trạng thái tất cả các đèn trừ đèn $v$.

**2. $n$ chẵn.** Ấn lần lượt $T_v$ với mọi $v$. Mỗi đèn đổi trạng thái $n-1$ lần, là số lẻ, nên tất cả cùng sáng.

**3. $n$ lẻ.** Số đỉnh bậc lẻ là chẵn nên có đỉnh $w$ bậc chẵn. Ấn công tắc ở $w$: $\deg w+1$ đèn đổi trạng thái, là số lẻ. Còn $n-1-\deg w$ đèn chưa đổi, là số chẵn, chia chúng thành các cặp. Với mỗi cặp $u,v$, ấn $T_u$ rồi $T_v$: chỉ hai đèn $u,v$ đổi trạng thái. Sau cùng tất cả đèn sáng.
@het

@bai 11 | tb+ | Graham – Pollak | dạng toàn phương
Chứng minh rằng không thể chia tất cả các cạnh của đồ thị đầy đủ $K_n$ thành ít hơn $n-1$ nhóm, sao cho các cạnh của mỗi nhóm là tất cả các cạnh nối một tập đỉnh $X$ với một tập đỉnh $Y$ nào đó, $X\cap Y=\varnothing$.
@goi Gán cho đỉnh $i$ một số thực $x_i$ và viết $\displaystyle\sum_{i<j}x_ix_j$ theo cách chia.
@goi Chọn các $x_i$ không cùng bằng $0$ thoả một hệ phương trình bậc nhất.
@giai
**1. Viết đẳng thức.** Giả sử chia được thành $m$ nhóm ứng với các cặp tập $(X_k,Y_k)$. Với mọi số thực $x_1,\dots,x_n$:
$$\sum_{i<j}x_ix_j=\sum_{k=1}^m\Big(\sum_{i\in X_k}x_i\Big)\Big(\sum_{j\in Y_k}x_j\Big).$$

**2. Lập hệ phương trình.** Giả sử $m\le n-2$. Hệ gồm $m+1$ phương trình
$$\sum_{i\in X_k}x_i=0\ (k=1,\dots,m),\qquad x_1+x_2+\dots+x_n=0$$
có $n>m+1$ ẩn nên có nghiệm khác $0$.

**3. Mâu thuẫn.** Với nghiệm này
$$0=\Big(\sum_ix_i\Big)^2=\sum_ix_i^2+2\sum_{i<j}x_ix_j=\sum_ix_i^2+0>0,$$
vô lí. Vậy $m\ge n-1$.

Có thể chia thành đúng $n-1$ nhóm: nhóm $k$ gồm các cạnh nối đỉnh $k$ với các đỉnh $k+1,\dots,n$.
@het
