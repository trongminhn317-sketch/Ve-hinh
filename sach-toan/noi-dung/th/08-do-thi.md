# Đồ thị

## Lý thuyết

::: dn
Đồ thị gồm một tập hữu hạn các đỉnh và một tập các cạnh, mỗi cạnh nối hai đỉnh khác nhau, hai đỉnh được nối bởi không quá một cạnh.

- Hai đỉnh được nối bởi một cạnh gọi là kề nhau. Số đỉnh kề với $v$ gọi là bậc của $v$, kí hiệu $\deg v$.
- Đường đi là dãy các đỉnh đôi một khác nhau, hai đỉnh liên tiếp kề nhau. Độ dài của đường đi là số cạnh của nó.
- Chu trình là dãy $k\ge3$ đỉnh đôi một khác nhau, hai đỉnh liên tiếp kề nhau, đỉnh cuối kề đỉnh đầu.
- Đồ thị liên thông nếu hai đỉnh bất kì được nối bởi một đường đi. Mọi đồ thị chia thành các thành phần liên thông.
- Cây là đồ thị liên thông không có chu trình.
- Đồ thị đầy đủ $K_n$ có $n$ đỉnh đôi một kề nhau.
- Đồ thị hai phía là đồ thị có thể chia các đỉnh thành hai nhóm sao cho mỗi cạnh nối hai đỉnh khác nhóm.
:::

::: dl [Các kết quả cơ bản]
1. Tổng bậc các đỉnh bằng hai lần số cạnh. Số đỉnh bậc lẻ là số chẵn.
2. Cây có $n\ge2$ đỉnh có ít nhất hai đỉnh bậc $1$ và có đúng $n-1$ cạnh.
3. Đồ thị liên thông $n$ đỉnh có ít nhất $n-1$ cạnh. Đồ thị $n$ đỉnh có ít nhất $n$ cạnh thì có chu trình.
4. Đồ thị là hai phía khi và chỉ khi không có chu trình độ dài lẻ.
:::

::: cm
1\. Bổ đề bắt tay, chương 3.

2\. Lấy đường đi dài nhất của cây. Đầu mút của nó không kề đỉnh nào ngoài đường đi (vì đường đi dài nhất) và không kề thêm đỉnh nào trên đường đi (vì không có chu trình), nên có bậc $1$. Bỏ một đỉnh bậc $1$ được cây $n-1$ đỉnh, quy nạp ra $n-1$ cạnh.

3\. Đồ thị liên thông còn chu trình thì bỏ một cạnh của chu trình vẫn liên thông. Bỏ đến khi hết chu trình được một cây, có $n-1$ cạnh. Đồ thị không có chu trình và có $c$ thành phần liên thông gồm $c$ cây, có $n-c\le n-1$ cạnh.

4\. Đi dọc chu trình của đồ thị hai phía thì luân phiên hai nhóm nên độ dài chẵn. Ngược lại, giả sử đồ thị liên thông (nếu không thì xét từng thành phần) và không có chu trình lẻ. Cố định đỉnh $r$, chia các đỉnh theo tính chẵn lẻ của khoảng cách (độ dài đường đi ngắn nhất) đến $r$. Giả sử có cạnh $uv$ mà $u,v$ cùng nhóm. Lấy đường đi ngắn nhất từ $r$ đến $u$ và đến $v$, gọi $x$ là đỉnh chung cuối cùng của hai đường. Hai đoạn từ $x$ đến $u$ và từ $x$ đến $v$ có độ dài cùng tính chẵn lẻ, cùng với cạnh $uv$ tạo thành chu trình lẻ, vô lí.
:::

::: dl [Euler]
Đồ thị liên thông có hành trình khép kín đi qua mỗi cạnh đúng một lần (được đi qua một đỉnh nhiều lần) khi và chỉ khi mọi đỉnh đều có bậc chẵn.
:::

::: cm
*Cần.* Mỗi lần đi qua một đỉnh dùng hai cạnh tại đỉnh đó.

*Đủ.* Nếu xuất phát từ một đỉnh và luôn đi theo cạnh chưa đi thì chỉ có thể kẹt lại ở đỉnh xuất phát, vì mọi đỉnh bậc chẵn. Lấy hành trình khép kín không lặp cạnh dài nhất. Nếu còn cạnh chưa đi thì do liên thông có cạnh chưa đi tại một đỉnh $v$ của hành trình. Các cạnh chưa đi cũng tạo thành đồ thị mọi đỉnh bậc chẵn, nên từ $v$ có hành trình khép kín gồm các cạnh chưa đi. Ghép vào được hành trình dài hơn, vô lí.
:::

::: dl [Mantel]
Đồ thị $n$ đỉnh không có tam giác có không quá $\dfrac{n^2}4$ cạnh.
:::

::: cm
Gọi $v$ là đỉnh có bậc lớn nhất $d$, $N$ là tập $d$ đỉnh kề $v$. Hai đỉnh của $N$ không kề nhau. Vậy mỗi cạnh có ít nhất một đầu mút trong $n-d$ đỉnh ngoài $N$, mỗi đỉnh này có bậc không quá $d$. Số cạnh không quá $d(n-d)\le\dfrac{n^2}4$.
:::

::: dl [Hall]
Cho đồ thị hai phía với hai nhóm đỉnh $X,Y$. Với $A\subset X$, gọi $N(A)$ là tập các đỉnh của $Y$ kề với ít nhất một đỉnh của $A$. Có thể ghép mỗi đỉnh của $X$ với một đỉnh kề nó trong $Y$, các đỉnh được ghép đôi một khác nhau, khi và chỉ khi $|N(A)|\ge|A|$ với mọi $A\subset X$.
:::

::: cm
Điều kiện cần hiển nhiên. Điều kiện đủ, quy nạp theo $|X|$.

*Nếu $|N(A)|\ge|A|+1$ với mọi $A$ khác rỗng, $A\ne X$:* ghép một đỉnh $x$ với một đỉnh kề $y$ rồi bỏ cả hai. Mỗi $N(A)$ mất nhiều nhất một phần tử nên điều kiện vẫn đúng.

*Nếu có $A$ khác rỗng, $A\ne X$ với $|N(A)|=|A|$:* ghép $A$ với $N(A)$ theo giả thiết quy nạp. Với $B\subset X\setminus A$, $|N(A\cup B)|\ge|A|+|B|$ nên $B$ có ít nhất $|B|$ đỉnh kề nằm ngoài $N(A)$. Ghép tiếp $X\setminus A$ với $Y\setminus N(A)$.
:::

## Ví dụ

::: vd
Cho $k\ge2$ và một đồ thị mà mọi đỉnh đều có bậc ít nhất $k$. Chứng minh rằng có một chu trình độ dài ít nhất $k+1$.
:::
::: lg
**1. Chọn đối tượng cực hạn.** Lấy đường đi dài nhất $v_0v_1\dots v_m$. Mọi đỉnh kề $v_0$ đều nằm trên đường đi, nếu không thì kéo dài được.

**2. Kết luận.** $v_0$ có ít nhất $k$ đỉnh kề trong $v_1,\dots,v_m$, gọi $v_j$ là đỉnh có chỉ số lớn nhất, $j\ge k$. Chu trình $v_0v_1\dots v_j$ có $j+1\ge k+1$ đỉnh.
:::

::: vd [Rédei]
Trong một giải đấu, hai đội bất kì gặp nhau đúng một trận, không có trận hoà. Chứng minh rằng có thể xếp tất cả các đội thành một hàng sao cho mỗi đội thắng đội đứng ngay sau nó.
:::
::: lg
**1. Quy nạp theo số đội $n$.** $n=2$ hiển nhiên.

**2. Bước quy nạp.** Bỏ một đội $A$, xếp được $A_1,A_2,\dots,A_{n-1}$. Nếu $A$ thắng tất cả thì đặt $A$ lên đầu. Nếu không, gọi $k$ là chỉ số lớn nhất mà $A_k$ thắng $A$. Nếu $k=n-1$ thì đặt $A$ xuống cuối. Nếu $k<n-1$ thì $A$ thắng $A_{k+1}$, đặt $A$ vào giữa $A_k$ và $A_{k+1}$.
:::

::: vd [IMO 1991, Bài 4]
Cho $G$ là đồ thị liên thông có $k$ cạnh. Chứng minh rằng có thể đánh số các cạnh bằng $1,2,\dots,k$ sao cho tại mỗi đỉnh có bậc ít nhất $2$, ước chung lớn nhất của các số ghi trên các cạnh tại đỉnh đó bằng $1$.
:::
::: lg
**1. Cách đánh số.** Xuất phát từ đỉnh $v_0$, đi theo các cạnh chưa đi, đánh số chúng lần lượt $1,2,3,\dots$ cho đến khi không đi tiếp được. Nếu còn cạnh chưa đánh số thì do $G$ liên thông có cạnh chưa đánh số tại một đỉnh đã đi qua; bắt đầu lại từ đỉnh đó và đánh số tiếp. Làm cho đến khi hết cạnh.

**2. Kiểm tra.** Lấy đỉnh $v$ có bậc ít nhất $2$.

- Nếu $v=v_0$ thì có cạnh số $1$ tại $v$.
- Nếu $v\ne v_0$, gọi $r$ là số của cạnh dùng để đến $v$ lần đầu. Lúc đó các cạnh khác tại $v$ chưa được đánh số và có ít nhất một cạnh như thế, nên ta đi tiếp bằng cạnh số $r+1$. Hai số $r$ và $r+1$ nguyên tố cùng nhau.
:::

::: vd [IMO 1992, Bài 3]
Trong không gian cho $9$ điểm, không có $4$ điểm nào đồng phẳng. Hai điểm bất kì được nối bởi một đoạn thẳng, mỗi đoạn được tô xanh, tô đỏ hoặc không tô. Tìm số $n$ nhỏ nhất sao cho hễ có đúng $n$ đoạn được tô thì chắc chắn có một tam giác có ba cạnh cùng một màu.
:::
::: lg
**1. $n=33$ là đủ.** Có $36$ đoạn nên còn $3$ đoạn không tô. Bỏ một đầu mút của mỗi đoạn không tô, còn lại ít nhất $6$ điểm đôi một nối bởi các đoạn đã tô. Trong $6$ điểm này, một điểm $A$ có ít nhất $3$ đoạn cùng màu, chẳng hạn $AB,AC,AD$ đỏ. Nếu có một đoạn đỏ trong $BC,CD,DB$ thì có tam giác đỏ, nếu không thì $BCD$ là tam giác xanh.

**2. $n=32$ chưa đủ.** Chia $9$ điểm thành năm nhóm $2,2,2,2,1$ điểm, không tô $4$ đoạn nối hai điểm cùng nhóm. Coi năm nhóm là năm đỉnh của một ngũ giác đều. Đoạn nối hai điểm khác nhóm tô đỏ nếu hai nhóm là hai đỉnh kề nhau, tô xanh nếu không. Tam giác có ba cạnh được tô thì ba đỉnh thuộc ba nhóm khác nhau; trong ngũ giác đều không có ba đỉnh đôi một kề nhau và cũng không có ba đỉnh đôi một không kề nhau, nên không có tam giác cùng màu.

**3. Kết luận.** $n=33$.
:::

@bai 1 | dt | | Dirichlet
Trong một nhóm có $n\ge2$ người, quen biết là quan hệ hai chiều. Chứng minh rằng có hai người có cùng số người quen trong nhóm.
@goi Số người quen có thể nhận những giá trị nào? Hai giá trị nào không thể cùng xuất hiện?
@giai
**1. Đếm số giá trị.** Số người quen của mỗi người thuộc $\{0,1,\dots,n-1\}$. Không thể vừa có người quen $0$ người, vừa có người quen $n-1$ người. Vậy có không quá $n-1$ giá trị xuất hiện.

**2. Kết luận.** $n$ người nhận không quá $n-1$ giá trị nên có hai người cùng số người quen.
@het

@bai 2 | dt | | liên thông
Một nước có $15$ thành phố, mỗi thành phố có đường nối trực tiếp với ít nhất $7$ thành phố khác. Chứng minh rằng từ một thành phố bất kì có thể đi đến mọi thành phố khác.
@goi Hai thành phố không nối trực tiếp có chung thành phố kề không?
@giai
Lấy hai thành phố $A,B$ không nối trực tiếp với nhau. Mỗi thành phố nối với ít nhất $7$ trong $13$ thành phố còn lại. $7+7>13$ nên có thành phố $C$ nối với cả $A$ và $B$. Vậy đi được từ $A$ đến $B$ qua $C$.
@het

@bai 3 | dt+ | | bậc chẵn
Trong một nước, mỗi thành phố có một số chẵn đường bay (hai chiều) đến các thành phố khác, và từ một thành phố bất kì có thể bay đến mọi thành phố khác (có thể phải bay nhiều chặng). Chứng minh rằng khi huỷ bỏ một đường bay bất kì, điều đó vẫn đúng.
@goi Giả sử huỷ đường bay $AB$ mà không đi được từ $A$ đến $B$ nữa. Xét thành phần liên thông chứa $A$.
@giai
**1. Chỉ cần đi được từ $A$ đến $B$.** Giả sử huỷ đường bay $AB$. Nếu vẫn đi được từ $A$ đến $B$ thì mọi hành trình cũ dùng chặng $AB$ đều thay được.

**2. Mâu thuẫn.** Giả sử không đi được. Xét thành phần liên thông chứa $A$ sau khi huỷ, nó không chứa $B$. Trong thành phần này $A$ có bậc lẻ, mọi đỉnh khác bậc chẵn. Số đỉnh bậc lẻ bằng $1$, trái với bổ đề bắt tay.
@het

@bai 4 | dt+ | | đồ thị và phần bù
Giữa hai thành phố bất kì của một nước có đúng một tuyến giao thông trực tiếp: đường sắt hoặc đường thuỷ. Chứng minh rằng có thể chọn một trong hai loại phương tiện để đi từ thành phố bất kì đến mọi thành phố khác chỉ bằng loại phương tiện đó.
@goi Nếu không đi được bằng đường sắt thì đồ thị đường sắt có ít nhất hai thành phần liên thông.
@giai
**1. Giả sử đồ thị đường sắt không liên thông.** Lấy một thành phần liên thông $X$, các thành phố còn lại là $Y\ne\varnothing$. Mọi cặp gồm một thành phố của $X$ và một thành phố của $Y$ nối bằng đường thuỷ.

**2. Đi bằng đường thuỷ.** Hai thành phố khác phía thì đi trực tiếp. Hai thành phố cùng thuộc $X$ thì đi qua một thành phố của $Y$, và ngược lại. Vậy đi được bằng đường thuỷ.
@het

@bai 5 | tinh | USAMO 1982, Bài 1 | đồ thị không quen
Trong một nhóm $1982$ người, trong bốn người bất kì luôn có ít nhất một người quen cả ba người kia. Hỏi số người quen tất cả mọi người trong nhóm ít nhất là bao nhiêu?
@goi Vẽ đồ thị "không quen". Hai cạnh của nó có thể rời nhau không? Một đỉnh có thể có bậc $3$ không?
@giai
**1. Hai cặp không quen luôn có người chung.** Nếu $A,B$ không quen nhau, $C,D$ không quen nhau và bốn người khác nhau thì trong bốn người này không ai quen cả ba người kia, vô lí.

**2. Không ai không quen ba người.** Nếu $A$ không quen $B,C,D$ thì trong bốn người này không ai quen cả ba người kia, vô lí.

**3. Đếm.** Các cặp không quen đôi một có người chung và không có người thuộc ba cặp, nên chúng gồm nhiều nhất ba người (một cặp, hai cặp $AB,AC$ hoặc ba cặp $AB,BC,CA$). Vậy ít nhất $1979$ người quen tất cả.

**4. Ví dụ.** Ba người đôi một không quen nhau, $1979$ người còn lại quen tất cả. Bốn người bất kì có ít nhất một người trong $1979$ người này.
@dap $1979$.
@het

@bai 6 | tinh+ | | lập đơn ánh
Trong một nhóm người (quen biết là quan hệ hai chiều), hai người không quen nhau có đúng hai người quen chung, hai người quen nhau thì không có người quen chung. Chứng minh rằng mọi người trong nhóm có cùng số người quen.
@goi Lấy $A,B$ quen nhau. Từ mỗi người quen $C\ne B$ của $A$, tìm một người quen của $B$.
@giai
**1. Hai người quen nhau có cùng số người quen.** Lấy $A,B$ quen nhau. Với mỗi người $C\ne B$ quen $A$: $C$ không quen $B$, vì $A,B$ không có người quen chung. Vậy $B$ và $C$ có đúng hai người quen chung, một là $A$, gọi người kia là $D=f(C)$. $D$ quen $B$ và $D\ne A$; $D$ không quen $A$.

$f$ đơn ánh: nếu $f(C)=f(C')=D$ với $C\ne C'$ thì $A$ và $D$ không quen nhau mà có ít nhất ba người quen chung $B,C,C'$, vô lí. Vậy số người quen của $A$ không lớn hơn số người quen của $B$. Đổi vai trò, hai số bằng nhau.

**2. Hai người không quen nhau.** $A,B$ không quen nhau thì có người quen chung $C$. $A$ và $C$, $C$ và $B$ có cùng số người quen theo bước 1.
@het

@bai 7 | tinh+ | | định lý Hall
Có $n$ bạn nam và $n$ bạn nữ, mỗi bạn nam quen đúng $k$ bạn nữ, mỗi bạn nữ quen đúng $k$ bạn nam $(k\ge1)$. Chứng minh rằng có thể tổ chức $k$ buổi khiêu vũ, mỗi buổi chia tất cả thành $n$ cặp nam nữ quen nhau, sao cho mỗi cặp nam nữ quen nhau nhảy với nhau đúng một buổi.
@goi Kiểm tra điều kiện Hall bằng cách đếm số cặp quen nhau.
@giai
**1. Một buổi.** Lấy tập $A$ gồm các bạn nam, $N(A)$ là tập các bạn nữ quen ít nhất một bạn của $A$. Đếm số cặp (bạn nam thuộc $A$, bạn nữ quen bạn đó): bằng $k|A|$; mỗi bạn nữ trong $N(A)$ thuộc không quá $k$ cặp, nên $k|A|\le k|N(A)|$. Theo định lý Hall có thể chia thành $n$ cặp quen nhau.

**2. Quy nạp theo $k$.** Sau buổi đầu, bỏ các cặp đã nhảy khỏi đồ thị quen biết: mỗi bạn còn đúng $k-1$ người quen khác giới. Tiếp tục $k-1$ buổi nữa.
@het

@bai 8 | de | IMO Shortlist 1989 | dồn về ít vị trí
Có $155$ con chim đậu trên một đường tròn, nhiều con có thể đậu cùng một chỗ. Hai con chim nhìn thấy nhau nếu góc ở tâm chắn cung giữa chúng không quá $10^\circ$. Tìm số nhỏ nhất các cặp chim nhìn thấy nhau.
@goi Nếu hai chỗ khác nhau có chim nhìn thấy nhau, hãy dồn chim ở một chỗ sang chỗ kia.
@goi Khi không còn hai chỗ nào nhìn thấy nhau thì có nhiều nhất bao nhiêu chỗ?
@giai
**1. Dồn chim.** Giả sử có hai chỗ khác nhau $X,Y$ có chim và nhìn thấy nhau. Gọi $x$ là số chim nhìn thấy từ $X$ mà không nhìn thấy từ $Y$, $y$ là số chim nhìn thấy từ $Y$ mà không nhìn thấy từ $X$; coi $x\ge y$. Chuyển mọi con chim ở $X$ sang $Y$. Mỗi con được chuyển mất $x$ cặp và thêm $y$ cặp, các cặp khác giữ nguyên. Số cặp nhìn thấy nhau không tăng, số chỗ có chim giảm $1$.

**2. Khi không dồn được nữa.** Hai chỗ có chim bất kì cách nhau hơn $10^\circ$, nên có không quá $35$ chỗ. Nếu các chỗ có $x_1,\dots,x_{35}$ con (có thể bằng $0$), tổng $155$, thì số cặp là $\sum\dbinom{x_i}2$, nhỏ nhất khi các $x_i$ chênh nhau không quá $1$. $155=20\cdot4+15\cdot5$ nên số cặp ít nhất là $20\cdot6+15\cdot10=270$.

**3. Ví dụ.** Lấy $35$ chỗ cách đều trên đường tròn ($\dfrac{360^\circ}{35}>10^\circ$), $20$ chỗ có $4$ con, $15$ chỗ có $5$ con.
@dap $270$.
@het

@bai 9 | de | | đổi chiều dọc đường đi
Cho đồ thị liên thông có số cạnh chẵn. Chứng minh rằng có thể đặt chiều cho mỗi cạnh sao cho mỗi đỉnh có một số chẵn cạnh đi ra khỏi nó.
@goi Đặt chiều tuỳ ý. Số đỉnh có số cạnh đi ra lẻ là chẵn hay lẻ?
@goi Đổi chiều tất cả các cạnh của một đường đi nối hai đỉnh như thế.
@giai
**1. Đặt chiều tuỳ ý.** Gọi đỉnh có số cạnh đi ra lẻ là đỉnh xấu. Tổng số cạnh đi ra của mọi đỉnh bằng số cạnh, là số chẵn, nên số đỉnh xấu là chẵn.

**2. Giảm số đỉnh xấu.** Nếu còn đỉnh xấu, lấy hai đỉnh xấu $u,v$ và một đường đi nối chúng. Đổi chiều mọi cạnh trên đường đi. Đỉnh ở giữa đường đi có hai cạnh đổi chiều, số cạnh đi ra thay đổi $0$ hoặc $\pm2$; $u$ và $v$ mỗi đỉnh có một cạnh đổi chiều nên hết xấu. Số đỉnh xấu giảm $2$.

**3. Kết luận.** Lặp lại hữu hạn lần thì hết đỉnh xấu.
@het

@bai 10 | de | | định lý Hall
Cho $r<n$. Một bảng $r$ hàng, $n$ cột được điền các số $1,2,\dots,n$ sao cho mỗi hàng có đủ $n$ số và mỗi cột không có hai số bằng nhau. Chứng minh rằng có thể thêm $n-r$ hàng để được bảng $n\times n$ mà mỗi hàng và mỗi cột đều có đủ các số $1,\dots,n$.
@goi Lập đồ thị hai phía: các cột và các số. Bậc của mỗi đỉnh bằng bao nhiêu?
@giai
**1. Lập đồ thị.** Một phía là $n$ cột, một phía là $n$ số. Nối cột $j$ với số $s$ nếu $s$ chưa có trong cột $j$. Mỗi cột đã có $r$ số nên kề với $n-r$ số. Mỗi số xuất hiện đúng một lần trong mỗi hàng, ở $r$ cột khác nhau, nên kề với $n-r$ cột.

**2. Thêm một hàng.** Mọi đỉnh có bậc $n-r\ge1$ nên theo bài toán khiêu vũ (bài 7) ghép được mỗi cột với một số chưa có trong cột, các số khác nhau. Đó là hàng thứ $r+1$.

**3. Kết luận.** Lặp lại $n-r$ lần.
@het

@bai 11 | de | Bondy | chu trình có nhãn
Cho $A_1,A_2,\dots,A_n$ là các tập con đôi một khác nhau của tập $\{1,2,\dots,n\}$. Chứng minh rằng có một phần tử $x$ sao cho các tập $A_1\setminus\{x\},\dots,A_n\setminus\{x\}$ vẫn đôi một khác nhau.
@goi Giả sử với mỗi $x$ đều có hai tập trở nên bằng nhau khi bỏ $x$. Lập đồ thị có đỉnh là các tập.
@goi Đồ thị $n$ đỉnh có $n$ cạnh thì có chu trình.
@giai
**1. Lập đồ thị.** Giả sử trái lại: với mỗi $x$ có hai tập $A_i\ne A_j$ mà $A_i\setminus\{x\}=A_j\setminus\{x\}$, tức chúng chỉ khác nhau ở $x$. Với mỗi $x$ chọn một cặp như thế và nối bằng một cạnh ghi nhãn $x$. Hai cạnh khác nhãn không nối cùng một cặp tập. Đồ thị có $n$ đỉnh và $n$ cạnh.

**2. Chu trình.** Đồ thị có chu trình. Đi một vòng theo chu trình, mỗi khi qua cạnh nhãn $x$ thì phần tử $x$ được thêm vào hoặc bớt đi. Các nhãn trên chu trình đôi một khác nhau, nên phần tử $x$ ứng với cạnh đầu tiên chỉ bị thay đổi đúng một lần. Đi hết vòng trở về tập ban đầu thì $x$ phải trở lại trạng thái cũ, vô lí.
@het

@bai 12 | de+ | IMO 1990, Bài 2 | hợp các chu trình
Cho $n\ge3$ và tập $E$ gồm $2n-1$ điểm phân biệt trên một đường tròn. Tô đen $k$ điểm của $E$. Cách tô gọi là tốt nếu có ít nhất một cặp điểm đen sao cho phần trong của một trong hai cung có hai đầu mút là cặp điểm đó chứa đúng $n$ điểm của $E$. Tìm giá trị nhỏ nhất của $k$ để mọi cách tô $k$ điểm đều tốt.
@goi Đánh số các điểm theo mod $2n-1$ và nối hai điểm tạo thành cặp như đề bài. Mỗi điểm có bậc bao nhiêu?
@goi Trên một chu trình có $m$ đỉnh, chọn được nhiều nhất bao nhiêu đỉnh đôi một không kề nhau?
@giai
**1. Lập đồ thị.** Đánh số các điểm theo vòng $0,1,\dots,2n-2$ (mod $2n-1$). Phần trong của cung từ $i$ đến $j$ có $n$ điểm khi $j=i+n+1$. Nối $i$ với $i+(n+1)$ và $i-(n+1)$. Hai đỉnh này khác nhau vì $2(n+1)\equiv3\not\equiv0$. Mọi đỉnh có bậc $2$, đồ thị là hợp của các chu trình.

**2. Số chu trình.** Đi theo bước $n+1$ trong mod $2n-1$: có $d=(n+1,2n-1)=(n+1,3)$ chu trình, mỗi chu trình có $\dfrac{2n-1}d$ đỉnh. $d=3$ khi $3\mid n+1$, tức $3\mid2n-1$; còn lại $d=1$.

**3. Cách tô không tốt nhiều điểm nhất.** Cách tô không tốt khi các điểm đen đôi một không kề nhau. Trên chu trình có $m$ đỉnh ($m$ lẻ) chọn được nhiều nhất $\dfrac{m-1}2$ đỉnh đôi một không kề.

- $3\nmid2n-1$: một chu trình $2n-1$ đỉnh, nhiều nhất $n-1$ điểm. Vậy $k=n$.
- $3\mid2n-1$: ba chu trình, nhiều nhất $3\cdot\dfrac12\left(\dfrac{2n-1}3-1\right)=n-2$ điểm. Vậy $k=n-1$.
@dap $k=n$ nếu $3\nmid2n-1$; $k=n-1$ nếu $3\mid2n-1$.
@het

@bai 13 | de+ | USAMO 1995, Bài 5 | trung bình và Cauchy – Schwarz
Trong một nhóm $n$ người, hai người bất kì hoặc là bạn hoặc là thù của nhau. Có đúng $q$ cặp bạn, và trong ba người bất kì có ít nhất một cặp thù. Chứng minh rằng có một người mà trong số những người thù của người đó có không quá $q\left(1-\dfrac{4q}{n^2}\right)$ cặp bạn.
@goi Với người $v$, số cặp bạn không nằm hoàn toàn trong những người thù của $v$ bằng bao nhiêu?
@goi Tính tổng theo tất cả $v$.
@giai
**1. Đếm theo một người.** Xét đồ thị tình bạn, không có tam giác. Với người $v$, một cặp bạn $\{x,y\}$ không nằm hoàn toàn trong những người thù của $v$ khi có ít nhất một người là $v$ hoặc là bạn của $v$. Vì không có tam giác nên không có cặp bạn nào gồm hai người bạn của $v$; mọi cặp bạn chứa $v$ có người kia là bạn của $v$. Vậy mỗi cặp như thế chứa đúng một người bạn $u$ của $v$, số cặp là $\displaystyle\sum_{u\text{ bạn }v}\deg u$. Số cặp bạn trong những người thù của $v$ là
$$S(v)=q-\sum_{u\text{ bạn }v}\deg u.$$

**2. Cộng theo $v$.** Mỗi $\deg u$ được cộng $\deg u$ lần, nên theo bất đẳng thức Cauchy – Schwarz
$$\sum_vS(v)=nq-\sum_u(\deg u)^2\le nq-\frac{(2q)^2}n.$$

**3. Kết luận.** Có $v$ với $S(v)\le\dfrac1n\left(nq-\dfrac{4q^2}n\right)=q\left(1-\dfrac{4q}{n^2}\right)$.
@het

@bai 14 | tst | IMO 2007, Bài 3 | chuyển dần từng người
Trong một kì thi toán, một số thí sinh là bạn của nhau, tình bạn có tính hai chiều. Một nhóm thí sinh gọi là một hội nếu hai người bất kì trong nhóm là bạn của nhau (nhóm ít hơn hai người cũng là hội). Số người của một hội gọi là cỡ của hội. Biết rằng cỡ lớn nhất của các hội là số chẵn. Chứng minh rằng có thể xếp tất cả thí sinh vào hai phòng sao cho cỡ lớn nhất của các hội trong phòng này bằng cỡ lớn nhất của các hội trong phòng kia.
@goi Lấy một hội $M$ có cỡ lớn nhất $2m$. Đặt $M$ vào phòng $A$, những người khác vào phòng $B$, rồi chuyển từng người của $M$ sang $B$.
@goi Khi cỡ lớn nhất ở $B$ nhiều hơn ở $A$ đúng một đơn vị: hoặc chuyển một người của $M$ trở lại, hoặc chuyển những người ngoài $M$.
@giai
Kí hiệu $c(A)$, $c(B)$ là cỡ lớn nhất của các hội trong phòng $A$, $B$. Lấy hội $M$ có cỡ lớn nhất $2m$.

**1. Chuyển người của $M$.** Đặt $M$ vào phòng $A$, những người khác vào phòng $B$: $c(A)=2m\ge c(B)$. Chừng nào $c(A)>c(B)$ thì chuyển một người từ $A$ sang $B$: $c(A)$ giảm đúng $1$, $c(B)$ tăng không quá $1$. Dừng lại khi $c(A)\le c(B)$, lúc đó $c(B)\le c(A)+1$. Đặt $k=c(A)$, phòng $A$ gồm đúng $k$ người của $M$.

Có $k\ge m$: nếu $k\le m-1$ thì phòng $B$ có ít nhất $m+1$ người của $M$, $c(B)-c(A)\ge2$, vô lí.

Nếu $c(B)=k$ thì xong. Xét $c(B)=k+1$.

**2. Trường hợp dễ.** Nếu có người $x\in M$ ở phòng $B$ và một hội $C$ cỡ $k+1$ trong phòng $B$ không chứa $x$, thì chuyển $x$ sang $A$: $c(A)=k+1$ và $c(B)=k+1$ vì $C$ vẫn ở $B$.

**3. Trường hợp còn lại.** Mọi hội cỡ $k+1$ trong phòng $B$ đều chứa tất cả những người của $M$ ở $B$, gọi tập này là $M_B$, $|M_B|=2m-k\le m\le k$. Chừng nào trong $B$ còn hội $C$ cỡ $k+1$ thì chuyển một người thuộc $C$ và không thuộc $M$ sang $A$ (có người như thế vì $k+1>|M_B|$). Mỗi lần $c(B)$ giảm không quá $1$, dừng lại khi $c(B)=k$.

**4. Khi đó $c(A)=k$.** Phòng $A$ có $k$ người của $M$ nên $c(A)\ge k$. Lấy một hội $Q$ bất kì trong $A$. Người của $Q$ thuộc $M$ là bạn của mọi người trong $M_B$. Người của $Q$ không thuộc $M$ được chuyển sang từ một hội chứa $M_B$, nên cũng là bạn của mọi người trong $M_B$. Vậy $Q\cup M_B$ là một hội, $|Q|+|M_B|\le2m$, $|Q|\le2m-(2m-k)=k$. Do đó $c(A)=k=c(B)$.
@het
