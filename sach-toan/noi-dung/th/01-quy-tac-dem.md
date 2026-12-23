# Quy tắc đếm và bài toán chia kẹo

## Lý thuyết

::: dl [Quy tắc cộng, quy tắc nhân]
1. Nếu các trường hợp rời nhau có lần lượt $n_1,n_2,\dots,n_k$ khả năng thì tổng cộng có $n_1+n_2+\dots+n_k$ khả năng.
2. Nếu một việc gồm $k$ bước, bước thứ $i$ luôn có $n_i$ cách làm dù các bước trước chọn thế nào, thì có $n_1n_2\cdots n_k$ cách làm.
:::

Với $n$ phần tử phân biệt:

- Số cách xếp thành hàng: $n!$. Số cách xếp quanh bàn tròn (hai cách trùng nhau khi xoay): $(n-1)!$.
- Số cách chọn có thứ tự $k$ phần tử: $A_n^k=n(n-1)\cdots(n-k+1)$.
- Số cách chọn $k$ phần tử: $\dbinom nk=\dfrac{n!}{k!(n-k)!}$.
- Số cách xếp thành hàng $n$ vật gồm $n_1$ vật loại 1, …, $n_k$ vật loại $k$ (các vật cùng loại giống nhau): $\dfrac{n!}{n_1!\,n_2!\cdots n_k!}$.

::: dl [Các đẳng thức hay dùng]
1. $\dbinom nk=\dbinom n{n-k}$, $\quad\dbinom nk=\dbinom{n-1}k+\dbinom{n-1}{k-1}$, $\quad k\dbinom nk=n\dbinom{n-1}{k-1}$.
2. $\displaystyle\sum_{k=0}^n\binom nk=2^n$, $\quad\displaystyle\sum_{k=0}^n(-1)^k\binom nk=0$ với $n\ge1$.
3. $\displaystyle\sum_{m=k}^n\binom mk=\binom{n+1}{k+1}$.
4. $\displaystyle\sum_{i}\binom ai\binom b{k-i}=\binom{a+b}k$ (Vandermonde).
:::

::: cm
Ý 1: khai triển công thức. Ý 2: thay $x=\pm1$ vào $(1+x)^n$.

Ý 3: đếm các tập con có $k+1$ phần tử của $\{1,\dots,n+1\}$ theo phần tử lớn nhất $m+1$: $k$ phần tử còn lại chọn từ $\{1,\dots,m\}$, có $\dbinom mk$ cách.

Ý 4: chọn $k$ người từ $a$ nam và $b$ nữ, phân theo số nam $i$.
:::

::: dl [Chia kẹo Euler]
1. Phương trình $x_1+x_2+\dots+x_k=n$ có $\dbinom{n-1}{k-1}$ nghiệm nguyên dương.
2. Phương trình đó có $\dbinom{n+k-1}{k-1}$ nghiệm nguyên không âm.
:::

::: cm
1\. Xếp $n$ viên kẹo thành hàng, giữa chúng có $n-1$ khe. Chọn $k-1$ khe để đặt vách ngăn, chia hàng kẹo thành $k$ phần khác rỗng, phần thứ $i$ có $x_i$ viên. Mỗi nghiệm ứng với đúng một cách chọn khe.

2\. Đặt $y_i=x_i+1\ge1$ thì $y_1+\dots+y_k=n+k$, dùng ý 1.
:::

::: bd [Chọn không kề nhau]
Số cách chọn $k$ số từ $1,2,\dots,n$ sao cho không có hai số liên tiếp là $\dbinom{n-k+1}k$.
:::

::: cm
Giả sử chọn $a_1<a_2<\dots<a_k$. Đặt $b_i=a_i-(i-1)$. Điều kiện $a_{i+1}\ge a_i+2$ tương đương $b_{i+1}\ge b_i+1$, nên $1\le b_1<b_2<\dots<b_k\le n-k+1$. Tương ứng này là song ánh với các cách chọn $k$ số từ $n-k+1$ số.
:::

::: cy
Trước khi đếm nên trả lời ba câu: các vật có phân biệt không; có kể thứ tự không; một cách có bị đếm nhiều lần không. Phần lớn lỗi đếm nằm ở câu thứ ba.
:::

## Ví dụ

::: vd
Có bao nhiêu số tự nhiên có $4$ chữ số đôi một khác nhau và chia hết cho $5$?
:::
::: lg
**1. Chữ số cuối là $0$.** Ba chữ số còn lại: $9\cdot8\cdot7=504$ số.

**2. Chữ số cuối là $5$.** Chữ số đầu khác $0$ và $5$ có $8$ cách; hai chữ số giữa có $8\cdot7$ cách. Có $448$ số.

**3. Kết luận.** Có $504+448=952$ số.
:::

::: vd
Có bao nhiêu nghiệm nguyên không âm của phương trình $x+y+z+t=20$ thoả mãn $x\ge3$ và $y\le4$?
:::
::: lg
**1. Xử lí điều kiện $x\ge3$.** Đặt $x=x'+3$: $x'+y+z+t=17$, có $\dbinom{20}3=1140$ nghiệm không âm.

**2. Loại các nghiệm có $y\ge5$.** Đặt $y=y'+5$: $x'+y'+z+t=12$, có $\dbinom{15}3=455$ nghiệm.

**3. Kết luận.** Có $1140-455=685$ nghiệm.
:::

::: vd
Có bao nhiêu cách xếp $7$ bạn nam và $5$ bạn nữ thành một hàng ngang sao cho không có hai bạn nữ nào đứng cạnh nhau?
:::
::: lg
**1. Xếp các bạn nam trước.** Có $7!$ cách. Bảy bạn nam tạo ra $8$ chỗ trống (kể cả hai đầu).

**2. Xếp các bạn nữ.** Mỗi chỗ trống nhận nhiều nhất một bạn nữ: chọn có thứ tự $5$ trong $8$ chỗ, $A_8^5=6720$ cách.

**3. Kết luận.** Có $5040\cdot6720=33\,868\,800$ cách.
:::

::: vd [IMO 1981, Bài 2]
Cho $1\le r\le n$. Xét tất cả các tập con có $r$ phần tử của tập $\{1,2,\dots,n\}$; trong mỗi tập con lấy phần tử nhỏ nhất. Gọi $F(n,r)$ là trung bình cộng của các số đó. Chứng minh rằng $F(n,r)=\dfrac{n+1}{r+1}$.
:::
::: lg
**1. Đổi tổng thành một phép đếm.** Với tập con $A$ có $r$ phần tử, số $\min A$ là số các số nguyên $x$ với $0\le x<\min A$. Vậy tổng các phần tử nhỏ nhất bằng số cặp $(A,x)$ như thế.

**2. Đếm số cặp.** Mỗi cặp $(A,x)$ ứng với tập $A\cup\{x\}$ có $r+1$ phần tử của $\{0,1,\dots,n\}$; ngược lại, từ một tập $r+1$ phần tử lấy $x$ là phần tử nhỏ nhất. Vậy số cặp là $\dbinom{n+1}{r+1}$.

**3. Kết luận.** $F(n,r)=\dbinom{n+1}{r+1}:\dbinom nr=\dfrac{n+1}{r+1}$.
:::

@bai 1 | dt | | xếp hàng
Từ các chữ số $1,2,3,4,5,6$ lập được bao nhiêu số có $6$ chữ số đôi một khác nhau sao cho hai chữ số $1$ và $2$ không đứng cạnh nhau?
@goi Đếm phần bù: coi $1$ và $2$ đứng cạnh nhau là một khối.
@giai
**1. Đếm tất cả.** Có $6!=720$ số.

**2. Đếm phần bù.** Nếu $1$ và $2$ cạnh nhau thì coi là một khối, có $5!$ cách xếp $5$ khối và $2$ thứ tự trong khối: $240$ số.

**3. Kết luận.** Có $720-240=480$ số.
@dap $480$.
@het

@bai 2 | dt | | chọn rồi sắp
Có bao nhiêu số tự nhiên có $5$ chữ số mà các chữ số giảm dần từ trái sang phải? Có bao nhiêu số có $5$ chữ số mà các chữ số tăng dần từ trái sang phải?
@goi Chọn $5$ chữ số rồi thì còn mấy cách xếp?
@giai
**1. Giảm dần.** Mỗi cách chọn $5$ chữ số từ $0,1,\dots,9$ cho đúng một cách xếp giảm dần, chữ số đầu là lớn nhất nên khác $0$. Có $\dbinom{10}5=252$ số.

**2. Tăng dần.** Chữ số đầu nhỏ nhất phải khác $0$, nên chọn từ $1,\dots,9$. Có $\dbinom95=126$ số.
@dap $252$ và $126$.
@het

@bai 3 | dt+ | | chia kẹo
Có bao nhiêu bộ ba số nguyên dương $(x,y,z)$ thoả mãn $x+y+z\le2027$?
@goi Thêm một ẩn để biến bất phương trình thành phương trình.
@giai
**1. Thêm ẩn.** Đặt $t=2028-(x+y+z)\ge1$. Mỗi bộ $(x,y,z)$ ứng với đúng một nghiệm nguyên dương của $x+y+z+t=2028$.

**2. Đếm.** Theo bài toán chia kẹo có $\dbinom{2027}3$ nghiệm.
@dap $\dbinom{2027}3$.
@het

@bai 4 | dt+ | | đếm giao điểm
Cho đa giác lồi $n$ cạnh, $n\ge4$, không có ba đường chéo nào cắt nhau tại cùng một điểm bên trong đa giác.

a) Tính số giao điểm nằm bên trong đa giác của các đường chéo.

b) Các đường chéo chia đa giác thành bao nhiêu miền?
@goi a) Mỗi giao điểm ứng với mấy đỉnh? b) Vẽ thêm từng đường chéo, mỗi lần số miền tăng bao nhiêu?
@giai
**1. Câu a.** Mỗi giao điểm bên trong là giao của hai đường chéo, bốn đầu mút là bốn đỉnh phân biệt. Ngược lại, bốn đỉnh bất kì cho đúng một cặp đường chéo cắt nhau bên trong. Vậy có $\dbinom n4$ giao điểm.

**2. Câu b.** Vẽ lần lượt từng đường chéo. Đường chéo mới cắt $k$ đường đã vẽ thì bị chia thành $k+1$ đoạn, mỗi đoạn chia một miền thành hai, số miền tăng $k+1$. Cộng tất cả: số miền bằng $1$ cộng số đường chéo cộng số giao điểm:
$$1+\frac{n(n-3)}2+\binom n4.$$

**Thử lại.** $n=4$: $1+2+1=4$ miền, đúng.
@dap a) $\dbinom n4$; b) $1+\dfrac{n(n-3)}2+\dbinom n4$.
@het

@bai 5 | tinh | | không chung cạnh
Cho đa giác lồi $n$ cạnh, $n\ge6$. Có bao nhiêu tam giác có ba đỉnh là đỉnh của đa giác mà không có cạnh nào là cạnh của đa giác?
@goi Chọn một đỉnh trước, hai đỉnh còn lại chọn không kề nhau.
@giai
**1. Cố định một đỉnh $A$.** Hai đỉnh còn lại khác $A$ và hai đỉnh kề $A$, nên thuộc $n-3$ đỉnh liên tiếp và không kề nhau. Theo bổ đề chọn không kề nhau có $\dbinom{n-4}2$ cách.

**2. Cho $A$ chạy.** Có $n$ đỉnh, mỗi tam giác được đếm $3$ lần. Số tam giác là $\dfrac n3\dbinom{n-4}2=\dfrac{n(n-4)(n-5)}6$.

**Thử lại.** $n=6$: $\dfrac{6\cdot2\cdot1}6=2$, đúng là hai tam giác đều của lục giác.
@dap $\dfrac{n(n-4)(n-5)}6$.
@het

@bai 6 | tinh | | tam giác nhọn
Cho đa giác đều $2n+1$ cạnh. Có bao nhiêu tam giác nhọn có ba đỉnh là đỉnh của đa giác?
@goi Không có tam giác vuông. Đếm tam giác tù theo đỉnh của góc tù.
@goi Tam giác tù nằm trọn trong một nửa đường tròn.
@giai
**1. Không có tam giác vuông.** Số đỉnh lẻ nên không có hai đỉnh là hai đầu một đường kính.

**2. Đếm tam giác tù.** Tam giác tù khi ba đỉnh nằm trong một nửa đường tròn. Đi theo chiều kim đồng hồ, gọi $A$ là đỉnh đầu tiên của tam giác trong nửa đường tròn đó; hai đỉnh còn lại thuộc $n$ đỉnh tiếp theo sau $A$. Mỗi tam giác tù có đúng một đỉnh $A$ như vậy. Có $(2n+1)\dbinom n2$ tam giác tù.

**3. Kết luận.** Số tam giác nhọn là
$$\binom{2n+1}3-(2n+1)\binom n2=\frac{n(2n+1)}6\big(2(2n-1)-3(n-1)\big)=\frac{n(n+1)(2n+1)}6.$$

**Thử lại.** $n=1$: tam giác đều, có $1$. $n=2$: ngũ giác đều có $5$ tam giác nhọn, đúng.
@dap $\dfrac{n(n+1)(2n+1)}6$.
@het

@bai 7 | tinh | HSG Quốc gia 2012 | chia kẹo có chặn
Có $5$ cô gái $G_1,G_2,G_3,G_4,G_5$ và $12$ chàng trai ngồi vào $17$ chiếc ghế xếp thành một hàng ngang, mỗi ghế một người, sao cho: thứ tự các cô gái từ trái sang phải là $G_1,G_2,G_3,G_4,G_5$; giữa $G_1$ và $G_2$ có ít nhất $3$ chàng trai; giữa $G_4$ và $G_5$ có ít nhất $1$ và nhiều nhất $4$ chàng trai. Hỏi có bao nhiêu cách xếp?
@goi Gọi $x_1,\dots,x_6$ là số chàng trai ở sáu khoảng do năm cô gái tạo ra.
@giai
**1. Lập phương trình.** Gọi $x_1$ là số chàng trai bên trái $G_1$, $x_2,\dots,x_5$ là số chàng trai giữa hai cô gái liên tiếp, $x_6$ là số chàng trai bên phải $G_5$:
$$x_1+x_2+\dots+x_6=12,\quad x_i\ge0,\ x_2\ge3,\ 1\le x_5\le4.$$

**2. Đổi biến.** $y_2=x_2-3\ge0$, $y_5=x_5-1\in\{0,1,2,3\}$, các ẩn khác giữ nguyên: tổng bằng $8$. Không kể điều kiện $y_5\le3$ có $\dbinom{13}5=1287$ nghiệm. Số nghiệm có $y_5\ge4$ là $\dbinom95=126$. Còn $1161$ nghiệm.

**3. Xếp các chàng trai.** Với mỗi nghiệm, chỗ của các chàng trai đã xác định, có $12!$ cách xếp họ. Vậy có $1161\cdot12!$ cách.
@dap $1161\cdot12!$.
@het

@bai 8 | tinh+ | | đếm tam giác nguyên
Cho $n$ nguyên dương. Có bao nhiêu tam giác (không kể hai tam giác bằng nhau) có độ dài ba cạnh là số nguyên và cạnh lớn nhất bằng $n$?
@goi Gọi ba cạnh là $a\le b\le n$. Với mỗi $b$ có bao nhiêu $a$?
@giai
**1. Đặt điều kiện.** Ba cạnh $a\le b\le n$ với $a+b\ge n+1$. Với mỗi $b$, $a$ chạy từ $n+1-b$ đến $b$, có $2b-n$ giá trị nếu $2b\ge n+1$, không có giá trị nào nếu $2b\le n$.

**2. Cộng lại.** Các số $2b-n$ dương với $b=n,n-1,\dots$ là $n,n-2,n-4,\dots$

- $n=2m$: $2m+(2m-2)+\dots+2=m(m+1)$.
- $n=2m-1$: $(2m-1)+(2m-3)+\dots+1=m^2$.

**3. Viết gọn.** Cả hai trường hợp đều bằng $\left\lfloor\dfrac{(n+1)^2}4\right\rfloor$.

**Thử lại.** $n=3$: $(1,3,3),(2,2,3),(2,3,3),(3,3,3)$, có $4$ tam giác, đúng.
@dap $\left\lfloor\dfrac{(n+1)^2}4\right\rfloor$.
@het

@bai 9 | tinh+ | Putnam 1985, Bài A1 | đếm theo phần tử
Cho $X=\{1,2,\dots,n\}$. Tìm số bộ có thứ tự $(A,B,C)$ các tập con của $X$ thoả mãn $A\cup B\cup C=X$ và $A\cap B\cap C=\varnothing$. Trong số đó có bao nhiêu bộ mà $A\subset B$?
@goi Với mỗi phần tử $x$, xét $x$ thuộc những tập nào.
@giai
**1. Đếm theo từng phần tử.** Mỗi $x\in X$ có $2^3=8$ khả năng thuộc hay không thuộc $A$, $B$, $C$. Hai điều kiện loại đúng hai khả năng: không thuộc tập nào, thuộc cả ba tập. Còn $6$ khả năng, các phần tử chọn độc lập, nên có $6^n$ bộ.

**2. Thêm điều kiện $A\subset B$.** Loại thêm các khả năng $x\in A$, $x\notin B$: có hai khả năng ($x\in C$ hoặc $x\notin C$). Còn $4$ khả năng, có $4^n$ bộ.
@dap $6^n$ và $4^n$.
@het

@bai 10 | de | | đếm số lần đổi
Có bao nhiêu dãy nhị phân độ dài $n$ (mỗi số hạng bằng $0$ hoặc $1$) trong đó cặp số hạng liên tiếp $01$ xuất hiện đúng $m$ lần?
@goi Thêm một số hạng vào đầu và một số hạng vào cuối để số lần đổi giá trị xác định được theo $m$.
@giai
**1. Thêm hai đầu.** Thêm số $1$ vào trước và số $0$ vào sau dãy, được dãy độ dài $n+2$, có $n+1$ chỗ giữa hai số hạng liên tiếp. Việc thêm này không tạo cặp $01$ mới: trước số hạng đầu là $1$, sau số hạng cuối là $0$.

**2. Đếm chỗ đổi.** Dãy mới bắt đầu bằng $1$, kết thúc bằng $0$, nên các chỗ đổi giá trị lần lượt là $10,01,10,01,\dots,10$. Có $m$ chỗ $01$ thì có $m+1$ chỗ $10$, tổng cộng $2m+1$ chỗ đổi.

**3. Song ánh.** Ngược lại, chọn $2m+1$ trong $n+1$ chỗ làm chỗ đổi thì dãy xác định duy nhất, bắt đầu từ $1$ và kết thúc bằng $0$. Vậy có $\dbinom{n+1}{2m+1}$ dãy.

**Thử lại.** $n=2$, $m=1$: chỉ có dãy $01$, $\dbinom33=1$, đúng.
@dap $\dbinom{n+1}{2m+1}$.
@het

@bai 11 | de | | chia kẹo hai lần
Có bao nhiêu cách chọn các số nguyên $1\le a_1\le a_2\le\dots\le a_k\le n$? Từ đó tính số các dãy $1\le a_1\le a_2\le\dots\le a_k\le n$ mà $a_i\equiv i\pmod2$ với mọi $i$.
@goi Đặt $b_i=a_i+i-1$ để có dãy tăng thực sự.
@goi Ở câu sau, $a_{i+1}-a_i$ lẻ. Xét $c_i=\dfrac{a_i+i}2$.
@giai
**1. Dãy không giảm.** Đặt $b_i=a_i+i-1$: $1\le b_1<b_2<\dots<b_k\le n+k-1$. Tương ứng này là song ánh, nên có $\dbinom{n+k-1}k$ dãy.

**2. Dãy có $a_i\equiv i$.** Khi đó $a_i+i$ chẵn, đặt $c_i=\dfrac{a_i+i}2$ là số nguyên. $a_{i+1}\ge a_i$ và $a_{i+1}-a_i$ lẻ nên $a_{i+1}\ge a_i+1$, $c_{i+1}\ge c_i+1$. Ngược lại $c_{i+1}\ge c_i+1$ cho $a_{i+1}\ge a_i+1$. Điều kiện $a_1\ge1$ thành $c_1\ge1$; $a_k\le n$ thành $c_k\le\left\lfloor\dfrac{n+k}2\right\rfloor$. Vậy có $\displaystyle\binom{\lfloor(n+k)/2\rfloor}k$ dãy.

**Thử lại.** $n=4$, $k=2$: các dãy $(1,2),(1,4),(3,4)$, có $\dbinom32=3$, đúng.
@dap $\dbinom{n+k-1}k$; $\displaystyle\binom{\lfloor(n+k)/2\rfloor}k$.
@het

@bai 12 | de+ | | xếp quanh bàn tròn
Có $n$ người ngồi quanh một bàn tròn. Có bao nhiêu cách chọn ra $k$ người sao cho không có hai người nào được chọn ngồi cạnh nhau ($1\le k\le\dfrac n2$, $n\ge3$)?
@goi Chọn một người cụ thể $A$: xét $A$ được chọn hoặc không.
@giai
**1. Người $A$ được chọn.** Hai người cạnh $A$ không được chọn, còn chọn $k-1$ người không kề nhau trong $n-3$ người ngồi thành một hàng: $\dbinom{(n-3)-(k-1)+1}{k-1}=\dbinom{n-k-1}{k-1}$ cách.

**2. Người $A$ không được chọn.** Chọn $k$ người không kề nhau trong $n-1$ người ngồi thành một hàng: $\dbinom{n-k}k$ cách.

**3. Cộng lại.** $\dbinom{n-k-1}{k-1}=\dfrac k{n-k}\dbinom{n-k}k$ nên tổng bằng $\left(1+\dfrac k{n-k}\right)\dbinom{n-k}k=\dfrac n{n-k}\dbinom{n-k}k$.

**Thử lại.** $n=4$, $k=2$: $\dfrac42\dbinom22=2$, đúng.
@dap $\dfrac n{n-k}\dbinom{n-k}k$.
@het
