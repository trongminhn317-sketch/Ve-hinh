# Đếm bằng hai cách

## Lý thuyết

::: dl [Nguyên tắc]
Cho $X,Y$ là hai tập hữu hạn và $S$ là một tập các cặp $(x,y)$ với $x\in X$, $y\in Y$. Gọi $d(x)$ là số cặp của $S$ chứa $x$, $e(y)$ là số cặp của $S$ chứa $y$. Khi đó
$$\sum_{x\in X}d(x)=|S|=\sum_{y\in Y}e(y).$$
:::

Nói cách khác: lập bảng, hàng ứng với $x$, cột ứng với $y$, ghi $1$ vào ô $(x,y)$ nếu cặp đó thuộc $S$ và ghi $0$ nếu không. Cộng theo hàng hay theo cột đều ra tổng các số trong bảng.

Lời giải đếm hai cách luôn mở đầu bằng câu "Gọi $S$ là số cặp $(x,y)$ sao cho …". Câu này viết chưa được nghĩa là chưa biết mình đếm gì.

::: hq [Bổ đề bắt tay]
Trong một nhóm người, tổng số người quen của mọi người bằng hai lần số cặp quen nhau. Do đó số người có một số lẻ người quen là số chẵn.
:::

::: cm
Đếm số cặp (người, cặp quen nhau chứa người đó). Theo người được tổng số người quen; theo cặp thì mỗi cặp được đếm $2$ lần. Tổng là số chẵn nên số số hạng lẻ là số chẵn.
:::

::: bd [Đếm bộ ba]
Cho các tập $A_1,A_2,\dots,A_m$ chứa trong tập $X$ có $n$ phần tử, phần tử $x$ thuộc đúng $d_x$ tập. Khi đó

1. $\displaystyle\sum_{x\in X}d_x=\sum_{j=1}^m|A_j|$;
2. $\displaystyle\sum_{x\in X}\binom{d_x}2=\sum_{i<j}|A_i\cap A_j|$;
3. nếu mỗi hai phần tử của $X$ cùng thuộc nhiều nhất $\lambda$ tập thì $\displaystyle\sum_{j=1}^m\binom{|A_j|}2\le\lambda\binom n2$.
:::

::: cm
1\. Đếm số cặp (phần tử, tập chứa nó).

2\. Đếm số bộ (phần tử, hai tập cùng chứa nó).

3\. Đếm số bộ (hai phần tử, tập chứa cả hai): theo tập được vế trái, theo cặp phần tử được nhiều nhất $\lambda\dbinom n2$.
:::

::: bd [Chặn dưới tổng các $\binom{d_i}2$]
Nếu $d_1,\dots,d_n$ là các số nguyên không âm có tổng $s$ thì
$$\sum_{i=1}^n\binom{d_i}2\ge\frac{s(s-n)}{2n}.$$
Tổng ở vế trái nhỏ nhất khi các $d_i$ chênh nhau không quá $1$.
:::

::: cm
$\displaystyle\sum\binom{d_i}2=\frac12\left(\sum d_i^2-s\right)\ge\frac12\left(\frac{s^2}n-s\right)$ theo Cauchy – Schwarz. Nếu có $d_i\ge d_j+2$, thay $(d_i,d_j)$ bởi $(d_i-1,d_j+1)$ thì tổng $\sum d_i^2$ giảm $2(d_i-d_j-1)>0$, nên tại chỗ nhỏ nhất các số chênh nhau không quá $1$.
:::

::: cy
Dùng cả hai ý: số trung bình cho chặn dưới nhanh; khi $n\nmid s$ thì ý "chênh nhau không quá $1$" cho chặn tốt hơn, đôi khi đúng một đơn vị đó quyết định bài toán.
:::

## Ví dụ

::: vd
Chứng minh rằng $\displaystyle\sum_{k=1}^nk\binom nk=n2^{n-1}$ với mọi $n\ge1$.
:::
::: lg
**1. Chọn đối tượng đếm.** Đếm số cách chọn từ $n$ người một nhóm khác rỗng và một nhóm trưởng thuộc nhóm.

**2. Chọn nhóm trước.** Nhóm $k$ người có $\dbinom nk$ cách chọn, rồi $k$ cách chọn nhóm trưởng. Tổng là vế trái.

**3. Chọn nhóm trưởng trước.** Có $n$ cách; $n-1$ người còn lại mỗi người vào nhóm hoặc không, có $2^{n-1}$ cách. Tổng là vế phải.
:::

::: vd [IMO 1987, Bài 1]
Gọi $p_n(k)$ là số hoán vị của tập $\{1,2,\dots,n\}$ có đúng $k$ điểm bất động. Chứng minh rằng
$$\sum_{k=0}^nk\cdot p_n(k)=n!.$$
:::
::: lg
**1. Chọn đối tượng đếm.** Gọi $S$ là số cặp $(\pi,i)$ trong đó $\pi$ là hoán vị và $i$ là điểm bất động của $\pi$.

**2. Đếm theo hoán vị.** Hoán vị có $k$ điểm bất động góp $k$ cặp, nên $S=\sum k\,p_n(k)$.

**3. Đếm theo điểm.** Với mỗi $i$, số hoán vị giữ nguyên $i$ là $(n-1)!$. Vậy $S=n\cdot(n-1)!=n!$.
:::

::: vd [Bổ đề Corrádi]
Cho $A_1,\dots,A_m$ là các tập con có $k$ phần tử của tập $X$ có $n$ phần tử, hai tập bất kì có không quá $\lambda$ phần tử chung. Chứng minh rằng
$$n\ge\frac{k^2m}{k+(m-1)\lambda}.$$
:::
::: lg
**1. Đếm số cặp (phần tử, tập).** Gọi $d_x$ là số tập chứa $x$: $\sum d_x=mk$.

**2. Đếm bộ (phần tử, hai tập).** $\displaystyle\sum\binom{d_x}2=\sum_{i<j}|A_i\cap A_j|\le\lambda\binom m2$, do đó
$$\sum d_x^2\le mk+\lambda m(m-1).\tag{1}$$

**3. Cauchy – Schwarz.** $(mk)^2=\left(\sum d_x\right)^2\le n\sum d_x^2\le nm\big(k+\lambda(m-1)\big)$. Chia cho $m\big(k+(m-1)\lambda\big)$ được điều phải chứng minh.
:::

::: vd [IMO 1998, Bài 2]
Trong một cuộc thi có $m$ thí sinh và $n$ giám khảo, $n\ge3$ lẻ. Mỗi giám khảo đánh giá mỗi thí sinh là đạt hoặc không đạt. Biết rằng hai giám khảo bất kì có đánh giá trùng nhau ở không quá $k$ thí sinh. Chứng minh rằng $\dfrac km\ge\dfrac{n-1}{2n}$.
:::
::: lg
**1. Chọn đối tượng đếm.** Gọi $S$ là số bộ (hai giám khảo, thí sinh) mà hai giám khảo đánh giá thí sinh đó giống nhau.

**2. Đếm theo cặp giám khảo.** Mỗi cặp góp không quá $k$: $S\le k\dbinom n2$.

**3. Đếm theo thí sinh.** Một thí sinh được $a$ giám khảo cho đạt và $b$ giám khảo cho không đạt, $a+b=n$, góp
$$\binom a2+\binom b2=\frac{a^2+b^2-n}2=\frac{n^2+(a-b)^2-2n}4\ge\frac{n^2+1-2n}4=\frac{(n-1)^2}4,$$
vì $n$ lẻ nên $a-b$ lẻ, $(a-b)^2\ge1$. Vậy $S\ge\dfrac{m(n-1)^2}4$.

**4. Kết luận.** $k\cdot\dfrac{n(n-1)}2\ge\dfrac{m(n-1)^2}4$, tức $\dfrac km\ge\dfrac{n-1}{2n}$.
:::

## Bài tập

@bai 1 | dt | | cặp nam nữ
Trong một lớp học, mỗi bạn nam quen đúng $4$ bạn nữ và mỗi bạn nữ quen đúng $5$ bạn nam (quen là quan hệ hai chiều). Lớp có nhiều hơn $30$ và ít hơn $40$ học sinh. Hỏi lớp có bao nhiêu học sinh?
@goi Đếm số cặp (nam, nữ) quen nhau.
@giai
**1. Đếm hai cách.** Gọi $a$, $b$ là số nam, số nữ và $S$ là số cặp (nam, nữ) quen nhau. Theo nam $S=4a$, theo nữ $S=5b$.

**2. Kết luận.** $4a=5b$ nên $a=5t$, $b=4t$, lớp có $9t$ học sinh. Từ $30<9t<40$ được $t=4$, lớp có $36$ học sinh ($20$ nam, $16$ nữ).

**Thử lại.** Xếp $20$ nam thành $4$ nhóm $5$ người, $16$ nữ thành $4$ nhóm $4$ người, nam và nữ cùng nhóm số thì quen nhau: thoả mãn.
@dap $36$ học sinh.
@het

@bai 2 | dt+ | | đếm cạnh của đa diện
Một khối đa diện lồi có mọi mặt là ngũ giác hoặc lục giác, mỗi đỉnh là đầu mút của đúng ba cạnh. Chứng minh rằng khối đa diện có đúng $12$ mặt ngũ giác. (Cho biết công thức Euler: số đỉnh trừ số cạnh cộng số mặt bằng $2$.)
@goi Đếm số cặp (mặt, cạnh thuộc mặt) và số cặp (đỉnh, cạnh có đầu mút là đỉnh đó).
@giai
Gọi $V,E$ là số đỉnh, số cạnh; $a,b$ là số mặt ngũ giác, lục giác.

**1. Đếm cặp (mặt, cạnh).** Mỗi cạnh thuộc đúng hai mặt: $5a+6b=2E$.

**2. Đếm cặp (đỉnh, cạnh).** Mỗi cạnh có hai đầu mút: $3V=2E$.

**3. Dùng công thức Euler.** $V-E+(a+b)=2$, nhân $6$: $6V-6E+6a+6b=12$. Thay $6V=4E$ và $2E=5a+6b$:
$$12=-2E+6a+6b=-(5a+6b)+6a+6b=a.$$
@het

@bai 3 | dt+ | | đẳng thức tổ hợp
Chứng minh rằng với mọi $n\ge1$:

a) $\displaystyle\sum_{k=0}^n\binom nk^2=\binom{2n}n$;

b) $\displaystyle\sum_{k=1}^nk\binom nk^2=n\binom{2n-1}{n-1}$.
@goi $\dbinom nk^2=\dbinom nk\dbinom n{n-k}$: có $n$ nam và $n$ nữ.
@giai
Có $n$ nam và $n$ nữ.

**1. Câu a.** Đếm số cách chọn $n$ người. Trực tiếp có $\dbinom{2n}n$ cách. Nếu có $k$ nam và $n-k$ nữ thì có $\dbinom nk\dbinom n{n-k}=\dbinom nk^2$ cách. Cộng theo $k$.

**2. Câu b.** Đếm số cách chọn $n$ người rồi chỉ định một nhóm trưởng là nam. Nếu nhóm có $k$ nam thì có $k\dbinom nk^2$ cách. Mặt khác, chọn nhóm trưởng trước có $n$ cách, sau đó chọn $n-1$ người trong $2n-1$ người còn lại.
@het

@bai 4 | dt+ | | tổng trên các tập con
Cho tập $X$ có $n$ phần tử. Tính $\displaystyle\sum|A\cap B|$ và $\displaystyle\sum|A\cup B|$, tổng lấy theo mọi cặp có thứ tự $(A,B)$ các tập con của $X$.
@goi Với mỗi $x\in X$, có bao nhiêu cặp $(A,B)$ mà $x\in A\cap B$?
@giai
**1. Đổi thứ tự đếm.** Đếm số bộ $(x,A,B)$ với $x\in A\cap B$. Với mỗi $x$, số cách chọn $A$ chứa $x$ là $2^{n-1}$, chọn $B$ chứa $x$ là $2^{n-1}$. Vậy tổng thứ nhất bằng $n\cdot4^{n-1}$.

**2. Tổng thứ hai.** Với mỗi $x$, trong $4^n$ cặp $(A,B)$ có $4^{n-1}$ cặp mà $x\notin A$ và $x\notin B$, nên $x\in A\cup B$ ở $3\cdot4^{n-1}$ cặp. Tổng thứ hai bằng $3n\cdot4^{n-1}$.

**Thử lại.** $n=1$: bốn cặp, tổng $|A\cap B|=1$, tổng $|A\cup B|=3$.
@dap $n\cdot4^{n-1}$ và $3n\cdot4^{n-1}$.
@het

@bai 5 | tinh | | đếm góc hai màu
Cho $10$ điểm, mỗi đoạn thẳng nối hai điểm được tô xanh hoặc đỏ, không có ba điểm thẳng hàng. Chứng minh rằng có ít nhất $20$ tam giác có ba cạnh cùng màu. Có thể có đúng $20$ tam giác như vậy không?
@goi Đếm số tam giác không cùng màu qua số góc có hai cạnh khác màu.
@goi Một tam giác không cùng màu có đúng hai góc có hai cạnh khác màu.
@giai
**1. Chọn đối tượng đếm.** Gọi góc hai màu là góc tạo bởi hai đoạn khác màu chung đầu mút. Đếm số góc hai màu $G$.

**2. Đếm theo tam giác.** Tam giác cùng màu không có góc hai màu; tam giác không cùng màu có đúng $2$ góc hai màu. Gọi $T$ là số tam giác không cùng màu thì $G=2T$.

**3. Đếm theo đỉnh.** Đỉnh có $r$ đoạn đỏ và $9-r$ đoạn xanh góp $r(9-r)\le4\cdot5=20$ góc. Vậy $G\le200$, $T\le100$.

**4. Kết luận.** Số tam giác cùng màu là $\dbinom{10}3-T\ge120-100=20$.

**5. Dấu bằng.** Chia $10$ điểm thành hai nhóm $5$ điểm, đoạn trong nhóm tô đỏ, đoạn nối hai nhóm tô xanh. Mỗi đỉnh có $4$ đoạn đỏ, $5$ đoạn xanh, nên có đúng $20$ tam giác cùng màu.
@dap Có.
@het

@bai 6 | tinh+ | | bảng không có hình chữ nhật
Trên bảng ô vuông $7\times7$ tô đen một số ô sao cho không có bốn ô đen nào là bốn ô ở góc của một hình chữ nhật có cạnh song song với cạnh bảng. Hỏi có thể tô nhiều nhất bao nhiêu ô?
@goi Đếm số bộ (hàng, hai ô đen thuộc hàng đó); mỗi cặp cột xuất hiện nhiều nhất mấy lần?
@goi Với $22$ ô thì tổng $\sum\dbinom{d_i}2$ nhỏ nhất bằng bao nhiêu? Ví dụ $21$ ô: xét các cột $i$, $i+1$, $i+3$ theo mod $7$.
@giai
**1. Đếm bộ (hàng, hai cột).** Gọi $d_i$ là số ô đen ở hàng $i$. Hàng $i$ có $\dbinom{d_i}2$ cặp ô đen, mỗi cặp ứng với một cặp cột. Không có hình chữ nhật nghĩa là mỗi cặp cột ứng với nhiều nhất một hàng:
$$\sum_{i=1}^7\binom{d_i}2\le\binom72=21.\tag{1}$$

**2. Chặn trên.** Nếu có ít nhất $22$ ô đen, bỏ bớt để còn đúng $22$ ô. Tổng $\sum\dbinom{d_i}2$ nhỏ nhất khi các $d_i$ chênh nhau không quá $1$, tức sáu số $3$ và một số $4$, bằng $6\cdot3+6=24>21$, trái với (1).

**3. Ví dụ $21$ ô.** Đánh số hàng và cột từ $0$ đến $6$. Ở hàng $i$ tô các cột $i$, $i+1$, $i+3$ theo mod $7$. Hai hàng $i\ne j$ chung hai cột khi có hai cách viết $j-i$ thành hiệu hai số khác nhau của $\{0,1,3\}$; nhưng sáu hiệu $\pm1$, $\pm2$, $\pm3$ theo mod $7$ đôi một khác nhau nên hai hàng chỉ chung đúng một cột.
@dap $21$ ô.
@het

@bai 7 | de | Trung Quốc 1993 | cặp mua chung
Có $10$ người đến hiệu sách, mỗi người mua đúng $3$ cuốn sách khác loại; hai người bất kì mua chung ít nhất một loại. Xét loại sách có nhiều người mua nhất. Hỏi loại đó có ít nhất bao nhiêu người mua?
@goi Đếm số bộ (hai người, loại sách cả hai cùng mua).
@goi Nếu mọi loại có không quá $4$ người mua thì $\dbinom d2\le\dfrac32d$.
@giai
Gọi $d_i$ là số người mua loại sách thứ $i$.

**1. Hai đẳng thức đếm.** Số cặp (người, sách): $\sum d_i=30$. Số bộ (hai người, sách chung): $\sum\dbinom{d_i}2\ge\dbinom{10}2=45$.

**2. Chứng minh có $d_i\ge5$.** Giả sử mọi $d_i\le4$. Khi đó $\dbinom{d_i}2=\dfrac{d_i(d_i-1)}2\le\dfrac32d_i$ nên $\sum\dbinom{d_i}2\le45$. Vậy mọi dấu bằng xảy ra, tức $d_i=4$ với mọi loại có người mua. Nhưng $30$ không chia hết cho $4$, vô lí.

**3. Ví dụ với $5$.** Có $6$ loại sách, mười người mua các bộ
$$123,\ 124,\ 135,\ 146,\ 156,\ 236,\ 245,\ 256,\ 345,\ 346.$$
Hai bộ ba phần tử của tập $6$ phần tử rời nhau chỉ khi chúng bù nhau, mà ở trên không có hai bộ nào bù nhau, nên hai người bất kì mua chung. Mỗi loại có đúng $5$ người mua.
@dap $5$ người.
@het

@bai 8 | de | IMO 1989, Bài 3 | đường trung trực
Cho $n,k$ là các số nguyên dương và $S$ là tập gồm $n$ điểm trên mặt phẳng sao cho không có ba điểm nào của $S$ thẳng hàng, và với mỗi điểm $P\in S$ có ít nhất $k$ điểm của $S$ cách đều $P$. Chứng minh rằng $k<\dfrac12+\sqrt{2n}$.
@goi Đếm số bộ (điểm $P$, hai điểm cách đều $P$).
@goi Hai điểm $A,B$ cách đều $P$ nghĩa là $P$ thuộc trung trực của $AB$.
@giai
**1. Chọn đối tượng đếm.** Gọi $T$ là số bộ $(P,\{A,B\})$ với $P,A,B\in S$, $A\ne B$ và $PA=PB$.

**2. Đếm theo $P$.** Có $k$ điểm cách đều $P$, mỗi hai điểm trong đó cho một bộ: $T\ge n\dbinom k2$.

**3. Đếm theo cặp $\{A,B\}$.** $P$ thuộc trung trực của $AB$, mà đường thẳng này chứa nhiều nhất hai điểm của $S$: $T\le2\dbinom n2$.

**4. Kết luận.** $\dfrac{nk(k-1)}2\le n(n-1)$ nên $k(k-1)\le2(n-1)$, tức $\left(k-\dfrac12\right)^2\le2n-\dfrac74<2n$. Vậy $k<\dfrac12+\sqrt{2n}$.
@het

@bai 9 | de+ | Erdős | khoảng cách đơn vị
Trên mặt phẳng cho $n$ điểm phân biệt. Chứng minh rằng số cặp điểm có khoảng cách bằng $1$ không vượt quá $\dfrac n4+\dfrac{n\sqrt n}{\sqrt2}$.
@goi Hai điểm $A$, $B$ có nhiều nhất mấy điểm cách cả hai một khoảng bằng $1$?
@goi Dùng bổ đề chặn dưới $\sum\dbinom{d_i}2$ với $\sum d_i=2E$.
@giai
Gọi $E$ là số cặp điểm có khoảng cách $1$, $d_i$ là số điểm cách $P_i$ một khoảng $1$.

**1. Đếm bộ $(P_i,\{A,B\})$ với $P_iA=P_iB=1$.** Theo $P_i$ được $\sum\dbinom{d_i}2$. Theo cặp $\{A,B\}$: $P_i$ là giao điểm của hai đường tròn bán kính $1$ tâm $A,B$, có nhiều nhất $2$ điểm. Vậy $\displaystyle\sum\binom{d_i}2\le2\binom n2=n(n-1)$.

**2. Chặn dưới.** $\sum d_i=2E$ nên $\displaystyle\sum\binom{d_i}2\ge\frac{2E(2E-n)}{2n}=\frac{E(2E-n)}n$.

**3. Giải bất phương trình.** $2E^2-nE-n^2(n-1)\le0$, do đó
$$E\le\frac{n+\sqrt{n^2+8n^2(n-1)}}4=\frac n4\left(1+\sqrt{8n-7}\right)<\frac n4+\frac{n\sqrt{8n}}4=\frac n4+\frac{n\sqrt n}{\sqrt2}.$$
@het

@bai 10 | de+ | IMO Shortlist 1995 | người quen chung
Một cuộc họp có $12k$ người, mỗi người bắt tay với đúng $3k+6$ người khác. Biết rằng với hai người bất kì, số người đã bắt tay với cả hai đều bằng nhau. Hỏi cuộc họp có bao nhiêu người?
@goi Đếm số bộ (người $C$, hai người đã bắt tay $C$), được một phương trình chia hết.
@goi $12k-1$ nguyên tố cùng nhau với $3$; tính $12(k+2)$ và $4(3k+5)$ theo mod $12k-1$.
@giai
Gọi $n=12k$, $d=3k+6$, $\lambda$ là số người bắt tay với cả hai người cho trước.

**1. Đếm hai cách.** Số bộ ($C$, hai người đã bắt tay $C$) là $n\dbinom d2=\lambda\dbinom n2$, tức $d(d-1)=\lambda(n-1)$:
$$3(k+2)(3k+5)=\lambda(12k-1).\tag{1}$$

**2. Chia hết.** $(12k-1,3)=1$ nên $12k-1\mid(k+2)(3k+5)$. Theo mod $12k-1$: $12(k+2)\equiv25$, $4(3k+5)\equiv21$. Vậy $12k-1\mid25\cdot21=525$, và vì $12k-1$ không chia hết cho $3$ nên $12k-1\mid175$.

**3. Tìm $k$.** Các ước dương của $175$: $1,5,7,25,35,175$. Chỉ $35\equiv11\pmod{12}$, nên $12k-1=35$, $k=3$, $n=36$, $d=15$, $\lambda=\dfrac{15\cdot14}{35}=6$.

**4. Ví dụ.** Xếp $36$ người vào bảng $6\times6$, người ở ô $(i,j)$ mang số $i+j$ theo mod $6$. Hai người bắt tay nhau nếu cùng hàng, cùng cột hoặc cùng số. Mỗi người bắt tay $5\cdot3=15$ người. Xét hai người $X,Y$ (hai người khác nhau có nhiều nhất một đặc điểm chung).

- Không chung đặc điểm: người bắt tay cả hai có một đặc điểm của $X$ và một đặc điểm khác loại của $Y$, có $3\cdot2=6$ người.
- Chung một đặc điểm, chẳng hạn cùng hàng: có $4$ người còn lại cùng hàng, thêm một người cùng cột với $X$ và cùng số với $Y$, một người cùng số với $X$ và cùng cột với $Y$. Tổng cũng là $6$.
@dap $36$ người.
@het

@bai 11 | tb | USAMO 2011, Bài 6 | Cauchy – Schwarz
Cho $X$ là một tập hợp và $A_1,A_2,\dots,A_{11}$ là các tập con của $X$, mỗi tập có $45$ phần tử, hai tập bất kì có đúng $9$ phần tử chung. Chứng minh rằng $|A_1\cup A_2\cup\dots\cup A_{11}|\ge165$ và chỉ ra ví dụ có đúng $165$ phần tử.
@goi Tính $\sum d_x$ và $\sum d_x^2$ với $d_x$ là số tập chứa $x$.
@goi Ví dụ: $165=\dbinom{11}3$.
@giai
Gọi $n=|A_1\cup\dots\cup A_{11}|$ và $d_x\ge1$ là số tập chứa phần tử $x$ của hợp.

**1. Hai đẳng thức đếm.** $\sum d_x=11\cdot45=495$ và $\displaystyle\sum\binom{d_x}2=\binom{11}2\cdot9=495$. Do đó $\sum d_x^2=2\cdot495+495=1485$.

**2. Cauchy – Schwarz.** $495^2\le n\cdot1485$ nên $n\ge\dfrac{495^2}{1485}=165$.

**3. Ví dụ.** Dấu bằng cần $d_x=\dfrac{1485}{495}=3$ với mọi $x$. Lấy $X$ là tập các tập con ba phần tử của $\{1,\dots,11\}$, $|X|=\dbinom{11}3=165$, và $A_i$ gồm các bộ ba chứa $i$. Khi đó $|A_i|=\dbinom{10}2=45$, $|A_i\cap A_j|=9$.
@het

@bai 12 | tb+ | IMO 2001, Bài 3 | bảng hai màu
Hai mươi mốt bạn nữ và hai mươi mốt bạn nam dự một kì thi toán. Mỗi thí sinh giải được không quá sáu bài. Với mỗi bạn nữ và mỗi bạn nam, có ít nhất một bài mà cả hai cùng giải được. Chứng minh rằng có một bài mà ít nhất ba bạn nữ và ít nhất ba bạn nam giải được.
@goi Lập bảng $21\times21$, ô (nữ, nam) ghi một bài mà cả hai cùng giải được.
@goi Giả sử trái lại: mỗi bài có nhiều nhất hai nữ hoặc nhiều nhất hai nam giải được. Tô màu ô theo loại bài rồi đếm số ô mỗi màu theo hàng, theo cột.
@giai
Giả sử không có bài nào như vậy.

**1. Lập bảng.** Hàng ứng với nữ, cột ứng với nam, mỗi ô ghi một bài mà hai người đó cùng giải được. Tô ô màu đỏ nếu bài ghi trong ô có nhiều nhất hai nam giải được, ngược lại tô xanh; khi đó bài ghi trong ô xanh có nhiều nhất hai nữ giải được.

**2. Đếm theo hàng.** Một hàng có $21$ ô, ghi không quá $6$ bài khác nhau. Một bài loại đỏ xuất hiện nhiều nhất $2$ lần trong hàng. Nếu cả $6$ bài đều loại đỏ thì hàng có nhiều nhất $12<21$ ô, vô lí. Vậy có nhiều nhất $5$ bài loại đỏ, số ô đỏ trong hàng không quá $10$, số ô xanh ít nhất $11$.

**3. Đếm theo cột.** Lập luận tương tự với bài loại xanh, mỗi bài xuất hiện nhiều nhất $2$ lần trong một cột: số ô xanh trong cột không quá $10$, số ô đỏ ít nhất $11$.

**4. Kết luận.** Cả bảng có ít nhất $21\cdot11$ ô xanh và ít nhất $21\cdot11$ ô đỏ, tổng ít nhất $462>441$, vô lí.
@het

@bai 13 | kho | IMO 2005, Bài 6 | đếm cặp bài
Trong một kì thi toán có $6$ bài, mỗi cặp bài được hơn $\dfrac25$ số thí sinh giải đúng cả hai. Không có ai giải được cả $6$ bài. Chứng minh rằng có ít nhất hai thí sinh giải được đúng $5$ bài.
@goi Gọi $n$ là số thí sinh, $T$ là số bộ (thí sinh, hai bài người đó giải được). Chặn $T$ hai phía khi có nhiều nhất một người giải được $5$ bài.
@goi Được $6n+3\le T\le6n+4$. Suy ra $5\mid2n+1$ và biết khá rõ mỗi người giải được mấy bài.
@goi Với mỗi bài $i$, cộng số người giải được cặp $(i,j)$ theo $j$ rồi xét mod $3$.
@giai
Gọi $n$ là số thí sinh, $p_{ij}$ là số người giải được cả hai bài $i,j$, $T=\sum_{i<j}p_{ij}$. Giả sử có nhiều nhất một người giải được $5$ bài.

**1. Chặn $T$ từ trên.** Người giải được $m$ bài góp $\dbinom m2$ vào $T$. Có nhiều nhất một người góp $10$, những người khác góp không quá $\dbinom42=6$. Vậy $T\le6(n-1)+10=6n+4$.

**2. Chặn $T$ từ dưới.** $5p_{ij}>2n$ nên $5p_{ij}\ge2n+1$, $T\ge15\cdot\dfrac{2n+1}5=6n+3$.

**3. Tình huống còn lại.** Nếu $5\nmid2n+1$ thì $5p_{ij}\ge2n+2$ với mọi cặp, $T\ge3(2n+2)=6n+6$, vô lí. Vậy $2n+1=5k$ và $p_{ij}\ge k$. Vì $T\ge6n+3$ nên có đúng một người $W$ giải được $5$ bài; nếu có người khác giải không quá $3$ bài thì $T\le6n+4-3$, vô lí. Vậy mọi người trừ $W$ giải được đúng $4$ bài và $T=6n+4$. Mà $\sum k=15k=6n+3$ nên có đúng một cặp $\{x,y\}$ với $p_{xy}=k+1$, mọi cặp khác có $p_{ij}=k$.

**4. Xét từng bài.** Giả sử $W$ không giải được bài $6$. Gọi $a_i$ là số người giải được bài $i$, $s_i=\sum_{j\ne i}p_{ij}$. Người giải được bài $i$ và giải đúng $4$ bài góp $3$ vào $s_i$, còn $W$ góp $4$ nếu $i\le5$. Do đó
$$s_6=3a_6\equiv0,\qquad s_i=3a_i+1\equiv1\pmod3\quad(i\le5).\tag{1}$$
Mặt khác $s_i=5k+1$ nếu $i\in\{x,y\}$, $s_i=5k$ nếu không.

**5. Mâu thuẫn.** Có ít nhất ba bài trong $\{1,\dots,5\}$ không thuộc $\{x,y\}$, nên từ (1) $5k\equiv1\pmod3$. Khi đó $s_6$ bằng $5k$ hoặc $5k+1$, đồng dư $1$ hoặc $2$ theo mod $3$, trái với $s_6\equiv0$.
@het
