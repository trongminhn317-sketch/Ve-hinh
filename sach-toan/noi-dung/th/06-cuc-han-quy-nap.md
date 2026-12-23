# Nguyên lý cực hạn và quy nạp

## Lý thuyết

::: dl [Nguyên lý cực hạn]
1. Mọi tập hợp hữu hạn khác rỗng các số thực có số lớn nhất và số nhỏ nhất.
2. Mọi tập hợp khác rỗng các số nguyên dương có số nhỏ nhất.
:::

Cách dùng: lấy đối tượng cực hạn (điểm xa nhất, đoạn ngắn nhất, đỉnh bậc lớn nhất, đường đi dài nhất, tam giác diện tích lớn nhất, …) rồi khai thác việc không có đối tượng nào "hơn" nó. Phải chắc chắn tập đang xét khác rỗng và hữu hạn, hoặc gồm các số nguyên dương.

::: dl [Quy nạp]
Cho mệnh đề $P(n)$ với $n\ge n_0$.

1. Nếu $P(n_0)$ đúng và $P(n)$ kéo theo $P(n+1)$ với mọi $n\ge n_0$ thì $P(n)$ đúng với mọi $n\ge n_0$.
2. (Quy nạp mạnh) Nếu $P(n_0)$ đúng và với mỗi $n>n_0$, từ $P(n_0),\dots,P(n-1)$ đều đúng suy ra $P(n)$ đúng, thì $P(n)$ đúng với mọi $n\ge n_0$.
3. (Quy nạp lùi) Nếu $P(n)$ đúng với vô hạn $n$ và $P(n)$ kéo theo $P(n-1)$ thì $P(n)$ đúng với mọi $n\ge n_0$.
:::

::: cy
- Trong tổ hợp, bước quy nạp đi từ cấu hình cỡ $n+1$ về cấu hình cỡ $n$: bỏ bớt một phần tử, chỉ ra phần còn lại vẫn thoả giả thiết, áp dụng giả thiết quy nạp rồi thêm phần tử trở lại. Đi theo chiều ngược lại (thêm phần tử vào cấu hình cỡ $n$) thường bỏ sót cấu hình.
- Phần tử được bỏ thường là phần tử cực hạn. Hai phương pháp của chương này hay đi cùng nhau.
- Đôi khi chứng minh kết luận mạnh hơn lại dễ hơn, vì giả thiết quy nạp cũng mạnh hơn.
:::

## Ví dụ

::: vd [Sylvester – Gallai]
Cho $n\ge3$ điểm trong mặt phẳng, không cùng nằm trên một đường thẳng. Chứng minh rằng có một đường thẳng đi qua đúng hai điểm trong $n$ điểm đó.
:::
::: lg
**1. Chọn đối tượng cực hạn.** Xét tất cả các cặp $(P,d)$ với $d$ là đường thẳng qua ít nhất hai điểm đã cho, $P$ là điểm đã cho không thuộc $d$. Có hữu hạn và ít nhất một cặp như thế. Lấy cặp có khoảng cách từ $P$ đến $d$ nhỏ nhất, gọi $H$ là hình chiếu của $P$ trên $d$.

**2. Giả sử $d$ chứa ít nhất ba điểm đã cho.** Khi đó có hai điểm $A,B$ trong ba điểm nằm cùng một phía đối với $H$ (có thể một điểm trùng $H$), giả sử $HA<HB$.

**3. Mâu thuẫn.** Khoảng cách từ $A$ đến đường thẳng $PB$ nhỏ hơn hoặc bằng khoảng cách từ $H$ đến $PB$, mà khoảng cách từ $H$ đến $PB$ nhỏ hơn $PH$ (cạnh góc vuông nhỏ hơn cạnh huyền của tam giác có đỉnh $P,H$ và chân đường vuông góc). Cặp $(A,PB)$ có khoảng cách nhỏ hơn cặp $(P,d)$, trái với cách chọn. Vậy $d$ đi qua đúng hai điểm đã cho.
:::

::: vd [Putnam 1979, Bài A4]
Trong mặt phẳng cho $n$ điểm đỏ và $n$ điểm xanh, không có ba điểm nào thẳng hàng. Chứng minh rằng có thể nối mỗi điểm đỏ với một điểm xanh bằng đoạn thẳng, mỗi điểm thuộc đúng một đoạn, sao cho không có hai đoạn nào cắt nhau.
:::
::: lg
**1. Chọn đối tượng cực hạn.** Có $n!$ cách nối. Lấy cách nối có tổng độ dài các đoạn nhỏ nhất.

**2. Giả sử có hai đoạn cắt nhau.** Đoạn $AB$ và $CD$ ($A,C$ đỏ, $B,D$ xanh) cắt nhau ở $O$. Thay bằng $AD$ và $CB$: vì không có ba điểm thẳng hàng,
$$AD+CB<(AO+OD)+(CO+OB)=AB+CD.$$
Tổng độ dài giảm, trái với cách chọn.
:::

::: vd [IMO 2013, Bài 2]
Một cấu hình gồm $4027$ điểm trong mặt phẳng, trong đó có $2013$ điểm đỏ và $2014$ điểm xanh, không có ba điểm nào thẳng hàng, gọi là cấu hình Colombia. Kẻ một số đường thẳng để chia mặt phẳng thành các miền. Một cách kẻ là tốt đối với một cấu hình Colombia nếu không có đường thẳng nào đi qua điểm của cấu hình và không có miền nào chứa điểm của cả hai màu. Tìm số $k$ nhỏ nhất sao cho với mọi cấu hình Colombia đều có một cách kẻ tốt gồm $k$ đường thẳng.
:::
::: lg
**1. Chặn dưới.** Đặt $2013$ điểm đỏ và $2013$ điểm xanh xen kẽ trên một đường tròn, điểm xanh còn lại đặt ở ngoài. Có $4026$ cung giữa hai điểm liên tiếp khác màu, mỗi cung phải bị cắt bởi ít nhất một đường thẳng; mỗi đường thẳng cắt đường tròn ở không quá hai điểm. Cần ít nhất $2013$ đường.

**2. Nhận xét.** Với hai điểm $A,B$ của cấu hình, có thể kẻ hai đường thẳng song song, sát hai phía của $AB$, sao cho dải giữa chúng chỉ chứa hai điểm $A,B$ của cấu hình (vì không có ba điểm thẳng hàng).

**3. Cách kẻ $2013$ đường.** Xét bao lồi của cấu hình.

- Nếu có một điểm đỏ $A$ là đỉnh của bao lồi: kẻ một đường thẳng tách $A$ khỏi các điểm còn lại. Còn $2012$ điểm đỏ, chia thành $1006$ cặp, mỗi cặp dùng hai đường như nhận xét. Tổng cộng $1+2012=2013$ đường.
- Nếu mọi đỉnh của bao lồi đều xanh: lấy hai đỉnh liên tiếp $A,B$ của bao lồi, kẻ một đường thẳng tách $A,B$ khỏi các điểm còn lại. Còn $2012$ điểm xanh, chia thành $1006$ cặp. Tổng cộng $2013$ đường.

Trong mỗi trường hợp, mọi điểm thuộc màu được tách đều nằm trong miền không có điểm màu kia. Vậy $k=2013$.
:::

::: vd [IMO 2009, Bài 6]
Cho $a_1,a_2,\dots,a_n$ là các số nguyên dương phân biệt và $M$ là một tập gồm $n-1$ số nguyên dương không chứa số $s=a_1+a_2+\dots+a_n$. Một con châu chấu xuất phát từ điểm $0$ trên trục số, nhảy $n$ bước sang phải với các độ dài $a_1,\dots,a_n$ theo một thứ tự nào đó. Chứng minh rằng có thể chọn thứ tự để châu chấu không bao giờ nhảy vào điểm thuộc $M$.
:::
::: lg
Quy nạp mạnh theo $n$. Với $n=1$, $M=\varnothing$, hiển nhiên. Xét $n\ge2$, coi $a_n$ lớn nhất, $m$ là số nhỏ nhất của $M$. Nếu $M$ có ít hơn số phần tử quy định thì kết luận càng đúng.

**1. Trường hợp $m<a_n$, $a_n\notin M$.** Nhảy bước $a_n$ trước. Phía sau $a_n$ còn không quá $n-2$ điểm của $M$ và còn $n-1$ bước, dùng giả thiết quy nạp.

**2. Trường hợp $m<a_n$, $a_n\in M$.** Xét $n-1$ cặp $\{a_i,a_i+a_n\}$ với $1\le i\le n-1$, gồm $2(n-1)$ số đôi một khác nhau và khác $a_n$. $M\setminus\{a_n\}$ có $n-2$ phần tử nên có $i$ mà $a_i,a_i+a_n\notin M$. Nhảy bước $a_i$ rồi bước $a_n$. Hai điểm $m$ và $a_n$ của $M$ đã nằm phía trước, còn không quá $n-3$ điểm của $M$ phía sau và $n-2$ bước, dùng giả thiết quy nạp.

**3. Trường hợp $m\ge a_n$.** Bỏ $m$ khỏi $M$. Nhảy bước $a_n$ trước, sau đó theo giả thiết quy nạp với $n-1$ bước còn lại có thứ tự $a_n,b_1,b_2,\dots,b_{n-1}$ mà các điểm sau điểm $a_n$ không thuộc $M\setminus\{m\}$; điểm $a_n\le m$ cũng không thuộc $M\setminus\{m\}$.

Nếu thứ tự này không đi qua $m$ thì xong. Nếu có, giả sử $a_n+b_1+\dots+b_k=m$ với $0\le k\le n-2$ (vì $m\ne s$). Đổi thứ tự thành
$$b_1,\dots,b_{k+1},a_n,b_{k+2},\dots,b_{n-1}.$$
Các điểm đến trước bước $a_n$ không vượt quá $b_1+\dots+b_{k+1}<b_1+\dots+b_k+a_n=m$, nên không thuộc $M$. Từ bước $a_n$ trở đi, các điểm trùng với các điểm của thứ tự cũ và lớn hơn $m$, nên cũng không thuộc $M$.
:::

@bai 1 | dt | | đoạn thẳng trên một đường
Trên một đường thẳng cho hữu hạn đoạn thẳng, hai đoạn bất kì đều có điểm chung. Chứng minh rằng có một điểm thuộc tất cả các đoạn đó.
@goi Xét đầu mút trái nằm xa nhất về bên phải.
@giai
**1. Chọn đối tượng cực hạn.** Coi đường thẳng là trục số, các đoạn là $[a_i,b_i]$. Gọi $a_k$ là số lớn nhất trong các $a_i$.

**2. Kết luận.** Với mọi $i$: $a_i\le a_k$, và đoạn $[a_i,b_i]$ có điểm chung với $[a_k,b_k]$ nên $b_i\ge a_k$. Vậy $a_k$ thuộc mọi đoạn.
@het

@bai 2 | dt | | tô màu các miền
Trong mặt phẳng cho $n$ đường thẳng phân biệt. Chứng minh rằng có thể tô mỗi miền tạo thành bằng một trong hai màu đỏ, xanh sao cho hai miền có chung cạnh luôn khác màu.
@goi Thêm một đường thẳng thì phải sửa màu ở đâu?
@giai
**1. Quy nạp theo $n$.** $n=1$: tô hai nửa mặt phẳng hai màu.

**2. Bước quy nạp.** Với $n+1$ đường thẳng, bỏ một đường $d$ rồi tô theo giả thiết quy nạp. Kẻ lại $d$, đổi màu tất cả các miền ở một phía của $d$, giữ nguyên phía kia. Hai miền chung cạnh thuộc $d$ trước đó là một miền cùng màu, nay khác màu. Hai miền chung cạnh không thuộc $d$ nằm cùng một phía của $d$, trước khác màu nên sau vẫn khác màu.
@het

@bai 3 | dt+ | | đoạn nối ngắn nhất
Trong mặt phẳng cho $n\ge3$ điểm có khoảng cách đôi một khác nhau. Nối mỗi điểm với điểm gần nó nhất. Chứng minh rằng

a) không tạo thành đường gấp khúc khép kín;

b) mỗi điểm được nối với không quá $5$ điểm khác.
@goi a) Xét đoạn dài nhất của đường gấp khúc khép kín. b) Nếu $A$ nối với $B$ và $C$ thì cạnh lớn nhất của tam giác $ABC$ là cạnh nào?
@giai
**1. Câu a.** Giả sử có đường gấp khúc khép kín, lấy đoạn dài nhất $AB$ của nó. $A$ còn nối với một điểm $C$ của đường gấp khúc, $AC<AB$; $B$ còn nối với $D$, $BD<AB$. Vậy $B$ không phải điểm gần $A$ nhất và $A$ không phải điểm gần $B$ nhất, đoạn $AB$ không được nối, vô lí.

**2. Câu b.** Giả sử $A$ nối với $B$ và $C$, $AB<AC$. Vì $AC$ được nối và $C$ không phải điểm gần $A$ nhất, nên $A$ là điểm gần $C$ nhất, $AC<BC$. Vậy $BC$ là cạnh lớn nhất của tam giác $ABC$, $\angle BAC>60^\circ$ (nếu $A,B,C$ thẳng hàng thì $A$ nằm giữa, góc bằng $180^\circ$). Nếu $A$ nối với $6$ điểm thì tổng sáu góc quanh $A$ lớn hơn $360^\circ$, vô lí.
@het

@bai 4 | dt+ | | người thắng nhiều nhất
Trong một giải đấu, hai đội bất kì gặp nhau đúng một trận, không có trận hoà. Chứng minh rằng có một đội $A$ sao cho với mỗi đội $B$ khác, hoặc $A$ thắng $B$, hoặc $A$ thắng một đội $C$ mà $C$ thắng $B$.
@goi Lấy đội thắng nhiều trận nhất.
@giai
**1. Chọn đối tượng cực hạn.** Gọi $A$ là đội có số trận thắng nhiều nhất, thắng $k$ đội $C_1,\dots,C_k$.

**2. Kết luận.** Giả sử có đội $B$ thắng $A$ và không đội $C_i$ nào thắng $B$. Khi đó $B$ thắng $A$ và thắng cả $C_1,\dots,C_k$, ít nhất $k+1$ trận, trái với cách chọn $A$.
@het

@bai 5 | tinh | | tam giác diện tích lớn nhất
Cho $n\ge3$ điểm trong mặt phẳng sao cho mọi tam giác có ba đỉnh trong các điểm này đều có diện tích không quá $1$. Chứng minh rằng có một tam giác diện tích không quá $4$ chứa tất cả các điểm đó.
@goi Lấy tam giác có diện tích lớn nhất rồi kẻ qua mỗi đỉnh đường thẳng song song với cạnh đối diện.
@giai
**1. Chọn đối tượng cực hạn.** Nếu các điểm cùng nằm trên một đường thẳng thì chúng thuộc một đoạn thẳng, hiển nhiên có tam giác diện tích nhỏ hơn $4$ chứa đoạn đó. Nếu không, lấy tam giác $ABC$ có diện tích lớn nhất, $S\le1$.

**2. Dựng tam giác lớn.** Qua $A,B,C$ kẻ các đường thẳng song song với cạnh đối diện, chúng tạo thành tam giác $A'B'C'$ có diện tích $4S\le4$.

**3. Mọi điểm nằm trong $A'B'C'$.** Nếu điểm $D$ đã cho nằm ngoài thì $D$ và $BC$ ở hai phía của một trong ba đường thẳng, chẳng hạn đường thẳng qua $A$ song song với $BC$. Khi đó khoảng cách từ $D$ đến $BC$ lớn hơn khoảng cách từ $A$ đến $BC$, diện tích $DBC$ lớn hơn diện tích $ABC$, vô lí.
@het

@bai 6 | tinh | | quy nạp trong số học
Chứng minh rằng với mọi $n\ge1$ có một số gồm đúng $n$ chữ số, mỗi chữ số là $1$ hoặc $2$, chia hết cho $2^n$.
@goi Từ số có $n$ chữ số, thêm một chữ số vào bên trái.
@giai
**1. Quy nạp theo $n$.** $n=1$: số $2$.

**2. Bước quy nạp.** Giả sử số $A$ có $n$ chữ số $1$ hoặc $2$ và $A=2^nq$. Thêm chữ số $c\in\{1,2\}$ vào bên trái: $B=c\cdot10^n+A=2^n(c\cdot5^n+q)$. $5^n$ lẻ nên chọn $c=1$ nếu $q$ lẻ, $c=2$ nếu $q$ chẵn thì $c\cdot5^n+q$ chẵn, $B$ chia hết cho $2^{n+1}$.
@het

@bai 7 | tinh+ | | gom xăng
Trên một đường tròn có $n$ trạm xăng, tổng lượng xăng ở các trạm vừa đủ cho một ô tô chạy một vòng. Chứng minh rằng có một trạm sao cho ô tô xuất phát từ đó với bình rỗng, chạy theo chiều kim đồng hồ và lấy hết xăng ở mỗi trạm gặp trên đường, thì chạy được trọn một vòng.
@goi Có trạm nào đủ xăng để chạy đến trạm kế tiếp không? Gộp hai trạm đó lại.
@giai
**1. Quy nạp theo $n$.** $n=1$ hiển nhiên.

**2. Có trạm đủ đi đến trạm kế tiếp.** Nếu ở mọi trạm lượng xăng đều ít hơn lượng cần để đi đến trạm kế tiếp thì cộng lại, tổng lượng xăng ít hơn lượng cần cho một vòng, vô lí. Vậy có trạm $A$ đủ xăng để đi đến trạm kế tiếp $B$.

**3. Gộp trạm.** Chuyển toàn bộ xăng ở $B$ về $A$, bỏ trạm $B$. Còn $n-1$ trạm, theo giả thiết quy nạp có trạm xuất phát $X$ đi được trọn vòng. Trong bài toán ban đầu cũng xuất phát từ $X$: khi đến $A$ xe có ít nhất lượng xăng của $A$, đủ đến $B$, ở đó lấy phần xăng của $B$; từ $B$ trở đi lượng xăng như trong bài toán đã gộp. Vậy xe đi được trọn vòng.
@het

@bai 8 | tinh+ | | nhóm quen nhau lớn nhất
Trong một nhóm có $2n+1$ người, với mỗi $n$ người bất kì đều có một người khác trong nhóm quen cả $n$ người đó. Chứng minh rằng có một người quen tất cả mọi người.
@goi Tìm $n+1$ người đôi một quen nhau trước.
@giai
**1. Có $n+1$ người đôi một quen nhau.** Lấy nhóm đôi một quen nhau có nhiều người nhất, gồm $k$ người. Nếu $k\le n$, thêm vào đủ $n$ người rồi dùng giả thiết: có người khác quen cả $n$ người, do đó quen cả $k$ người và khác họ, được nhóm $k+1$ người đôi một quen nhau, vô lí. Vậy $k\ge n+1$.

**2. Kết luận.** Lấy $n+1$ người đôi một quen nhau $A_1,\dots,A_{n+1}$. Còn lại $n$ người, theo giả thiết có một người khác quen cả $n$ người này, đó là một $A_i$. $A_i$ quen $n$ người còn lại và quen mọi $A_j$, nên quen tất cả.
@het

@bai 9 | de | IMO 1970, Bài 6 | trung bình hoá
Trong mặt phẳng cho $100$ điểm, không có ba điểm nào thẳng hàng. Xét tất cả các tam giác có ba đỉnh trong các điểm này. Chứng minh rằng không quá $70\%$ số tam giác đó là tam giác nhọn.
@goi Với $4$ điểm có ít nhất mấy tam giác không nhọn? Với $5$ điểm thì sao?
@goi Từ $5$ điểm lên $100$ điểm bằng cách đếm hai lần.
@giai
**1. Bốn điểm.** Trong $4$ tam giác có ít nhất một tam giác không nhọn. Nếu bốn điểm là đỉnh một tứ giác lồi thì có một góc của tứ giác $\ge90^\circ$. Nếu điểm $D$ nằm trong tam giác $ABC$ thì trong ba góc $ADB,BDC,CDA$ có tổng $360^\circ$ có góc $\ge120^\circ$.

**2. Năm điểm.** Có $5$ bộ bốn điểm, mỗi bộ có ít nhất một tam giác không nhọn; mỗi tam giác thuộc $2$ bộ. Vậy số tam giác không nhọn ít nhất là $\dfrac52$, tức ít nhất $3$ trong $10$ tam giác. Số tam giác nhọn không quá $7$ trong $10$, tức không quá $70\%$.

**3. Một trăm điểm.** Đếm số cặp (bộ năm điểm, tam giác nhọn có đỉnh thuộc bộ đó). Mỗi bộ có không quá $7$ tam giác nhọn; mỗi tam giác nhọn thuộc $\dbinom{97}2$ bộ. Nếu có $x$ tam giác nhọn thì
$$x\binom{97}2\le7\binom{100}5,\qquad x\le7\cdot\frac{\binom{100}5}{\binom{97}2}=7\cdot\frac{\binom{100}3}{\binom53}=\frac7{10}\binom{100}3.$$
@het

@bai 10 | tinh+ | | quy nạp mạnh hoá kết luận
Cho $n\ge1$. Ở mỗi đỉnh của một đa giác $2n$ cạnh viết một số nguyên. Mỗi bước, thay đồng thời số ở mỗi đỉnh bởi tổng của nó và số ở đỉnh kế tiếp theo chiều kim đồng hồ. Chứng minh rằng nếu $2n$ là một luỹ thừa của $2$ thì sau một số bước tất cả các số đều chẵn.
@goi Sau $2$ bước mỗi số được thay bằng gì theo mod $2$? Sau $4$ bước?
@giai
Đặt $N=2n=2^k$, các số là $x_0,x_1,\dots,x_{N-1}$, chỉ số theo mod $N$.

**1. Chứng minh mạnh hơn.** Sau $2^j$ bước, số ở vị trí $i$ đồng dư với $x_i+x_{i+2^j}$ theo mod $2$. Với $j=0$ đúng theo quy tắc. Giả sử đúng với $j$. Thực hiện thêm $2^j$ bước nữa, số ở vị trí $i$ thành
$$(x_i+x_{i+2^j})+(x_{i+2^j}+x_{i+2^{j+1}})\equiv x_i+x_{i+2^{j+1}}\pmod2.$$

**2. Kết luận.** Lấy $j=k$: sau $N=2^k$ bước số ở vị trí $i$ đồng dư với $x_i+x_{i+N}=2x_i\equiv0$. Mọi số đều chẵn.
@het

@bai 11 | tb | | cặp điểm xa nhất
Cho $n\ge3$ điểm trong mặt phẳng, gọi $d$ là khoảng cách lớn nhất giữa hai điểm trong chúng. Chứng minh rằng có không quá $n$ cặp điểm có khoảng cách bằng $d$.
@goi Hai đoạn thẳng độ dài $d$ có thể rời nhau hay không?
@goi Quy nạp theo $n$. Nếu có điểm là đầu mút của không quá một đoạn độ dài $d$ thì bỏ điểm đó.
@giai
Gọi mỗi đoạn nối hai điểm có khoảng cách $d$ là một đường kính.

**1. Hai đường kính luôn có điểm chung.** Giả sử hai đường kính $AB$, $CD$ không có điểm chung. Nếu bốn điểm là đỉnh một tứ giác lồi thì $AB$, $CD$ là hai cạnh đối; hai đường chéo có tổng lớn hơn tổng hai cạnh đối bằng $2d$, nên có đường chéo dài hơn $d$, vô lí. Nếu bao lồi của bốn điểm là một tam giác (hoặc đoạn thẳng) thì có điểm, chẳng hạn $D$, thuộc tam giác tạo bởi ba điểm kia mà không trùng đỉnh; khi đó $CD<\max(CA,CB)\le d$, vô lí.

**2. Quy nạp theo $n$.** $n=3$ hiển nhiên. Giả sử đúng với $n-1$. Nếu có điểm là đầu mút của không quá một đường kính thì bỏ điểm đó: còn không quá $n-1$ đường kính, cộng lại không quá $n$.

**3. Trường hợp mỗi điểm là đầu mút của ít nhất hai đường kính.** Nếu có điểm $A$ là đầu mút của ba đường kính $AB,AC,AD$: ba điểm $B,C,D$ nằm trên đường tròn tâm $A$ bán kính $d$, đôi một cách nhau không quá $d$ nên các góc ở $A$ không quá $60^\circ$; giả sử tia $AC$ nằm giữa hai tia $AB$ và $AD$. $C$ còn là đầu mút của một đường kính $CE$ khác. Đoạn $CE$ phải có điểm chung với cả $AB$ và $AD$ mà không đi qua $A$; hai đoạn này nằm ở hai phía của đường thẳng $AC$, còn $CE$ xuất phát từ $C$ chỉ nằm ở một phía, vô lí.

Vậy mỗi điểm là đầu mút của đúng hai đường kính, số đường kính là $\dfrac{2n}2=n$.
@het

@bai 12 | tb | | quy nạp với cạnh huyền
Trong một hình vuông cạnh $1$ (kể cả biên) cho $n\ge2$ điểm. Chứng minh rằng có thể đánh số chúng là $P_1,P_2,\dots,P_n$ sao cho
$$P_1P_2^2+P_2P_3^2+\dots+P_{n-1}P_n^2+P_nP_1^2\le4.$$
@goi Tìm một mệnh đề cho tam giác vuông: các điểm nằm trong tam giác vuông cạnh huyền $AB$ thì có đường gấp khúc từ $A$ đến $B$ qua mọi điểm với tổng bình phương không quá $AB^2$.
@goi Chia tam giác vuông bằng đường cao ứng với cạnh huyền.
@giai
**1. Bổ đề.** Cho tam giác $ABC$ vuông ở $C$ và $m\ge0$ điểm nằm trong hoặc trên biên tam giác. Khi đó có thể đánh số chúng là $Q_1,\dots,Q_m$ sao cho $AQ_1^2+Q_1Q_2^2+\dots+Q_mB^2\le AB^2$.

*Chứng minh.* Quy nạp theo $m$. $m=0$ hiển nhiên; $m=1$: $\angle AQ_1B\ge90^\circ$ (hoặc $Q_1$ trùng $A$, $B$) nên $AQ_1^2+Q_1B^2\le AB^2$. Với $m\ge2$, kẻ đường cao $CH$, chia các điểm vào hai tam giác $ACH$ và $CBH$ (điểm trên $CH$ xếp vào một trong hai).

Nếu cả hai tam giác đều có điểm thì mỗi tam giác có ít hơn $m$ điểm. Theo giả thiết quy nạp có đường gấp khúc từ $A$ đến $C$ qua các điểm của $ACH$ với tổng bình phương không quá $AC^2$, và từ $C$ đến $B$ với tổng không quá $CB^2$. Gọi $X$ là điểm ngay trước $C$, $Y$ là điểm ngay sau $C$. $\angle XCY\le90^\circ$ nên $XY^2\le XC^2+CY^2$; bỏ $C$ đi, nối $X$ với $Y$ thì tổng không quá $AC^2+CB^2=AB^2$.

Nếu mọi điểm cùng nằm trong một tam giác, chẳng hạn $ACH$, thì tiếp tục chia tam giác này bằng đường cao, và cứ thế. Sau mỗi lần chia cạnh huyền nhỏ đi theo một tỉ số không vượt quá một số cố định nhỏ hơn $1$, nên sau hữu hạn lần các điểm (nếu có ít nhất hai điểm khác nhau) phải bị tách, và ta áp dụng trường hợp trên cho tam giác lúc đó, rồi quay ngược trở lại: từ đường gấp khúc trong $ACH$ nối $A$ với $C$ có tổng không quá $AC^2$, bỏ $C$ và nối điểm cuối $X$ với $B$: $\angle XCB\le90^\circ$ nên $XB^2\le XC^2+CB^2$, tổng không quá $AB^2$. Nếu tất cả các điểm trùng nhau thì như $m=1$.

**2. Áp dụng.** Chia hình vuông $ABCD$ bằng đường chéo $AC$ thành hai tam giác vuông cạnh huyền $AC$, $AC^2=2$. Dùng bổ đề cho từng tam giác được đường gấp khúc khép kín $A\to\dots\to C\to\dots\to A$ có tổng bình phương không quá $4$.

**3. Bỏ hai điểm $A$ và $C$.** Tại $A$, hai điểm kề nó thuộc hình vuông nên nhìn từ $A$ dưới góc không quá $90^\circ$; bỏ $A$ và nối thẳng hai điểm đó thì tổng không tăng. Tương tự với $C$. (Nếu một trong hai tam giác không chứa điểm nào thì bỏ $C$ rồi bỏ $A$ vẫn làm như vậy.) Ta được cách đánh số cần tìm.
@het
