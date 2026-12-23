# Nguyên lý Dirichlet

## Lý thuyết

::: dl [Nguyên lý Dirichlet]
1. Xếp $n+1$ đồ vật vào $n$ ngăn thì có một ngăn chứa ít nhất $2$ đồ vật.
2. Xếp $m$ đồ vật vào $n$ ngăn thì có một ngăn chứa ít nhất $\left\lceil\dfrac mn\right\rceil$ đồ vật và có một ngăn chứa nhiều nhất $\left\lfloor\dfrac mn\right\rfloor$ đồ vật.
3. Xếp vô hạn đồ vật vào hữu hạn ngăn thì có một ngăn chứa vô hạn đồ vật.
:::

::: cm
2\. Nếu mọi ngăn chứa không quá $\left\lceil\dfrac mn\right\rceil-1<\dfrac mn$ đồ vật thì tổng số đồ vật nhỏ hơn $m$, vô lí. Ý còn lại tương tự. Ý 1 là trường hợp $m=n+1$. Ý 3: nếu mọi ngăn hữu hạn thì tổng hữu hạn.
:::

Lời giải bằng nguyên lý Dirichlet phải nói đủ ba thứ:

1. Ngăn là gì và có bao nhiêu ngăn.
2. Đồ vật là gì, có bao nhiêu, mỗi đồ vật nằm trong đúng một ngăn.
3. Vì sao hai đồ vật cùng ngăn cho điều cần chứng minh.

Khó nhất là ý 1. Vài cách chọn ngăn hay gặp:

- Các lớp dư theo mod $m$, hoặc các cặp lớp dư $\{r,m-r\}$ khi quan tâm cả tổng lẫn hiệu.
- Mọi số nguyên dương viết được duy nhất thành $2^k\cdot m$ với $m$ lẻ: ngăn ứng với phần lẻ $m$.
- Chia hình thành các mảnh nhỏ có đường kính đủ bé.
- Các tổng $s_0=0$, $s_k=a_1+\dots+a_k$: hai tổng cùng ngăn cho một đoạn liên tiếp có tổng đẹp.
- Các tập con: số tập con nhiều hơn số giá trị có thể có của tổng.

::: dl [Erdős – Szekeres]
Trong mọi dãy gồm $mn+1$ số thực đôi một phân biệt có một dãy con tăng gồm $m+1$ số hoặc một dãy con giảm gồm $n+1$ số.
:::

::: cm
Với mỗi số $a_i$, gọi $x_i$ là độ dài lớn nhất của dãy con tăng kết thúc tại $a_i$, $y_i$ là độ dài lớn nhất của dãy con giảm kết thúc tại $a_i$. Với $i<j$: nếu $a_i<a_j$ thì $x_j\ge x_i+1$; nếu $a_i>a_j$ thì $y_j\ge y_i+1$. Vậy các cặp $(x_i,y_i)$ đôi một khác nhau.

Nếu định lý sai thì $1\le x_i\le m$, $1\le y_i\le n$, chỉ có $mn$ cặp cho $mn+1$ số, vô lí.
:::

::: dl [Dirichlet về xấp xỉ]
Với mọi số thực $\alpha$ và số nguyên dương $N$, tồn tại các số nguyên $p,q$ với $1\le q\le N$ sao cho $|q\alpha-p|<\dfrac1N$.
:::

::: cm
Xét $N+1$ số $\{0\cdot\alpha\},\{1\cdot\alpha\},\dots,\{N\alpha\}$ thuộc $[0,1)$ ($\{x\}$ là phần lẻ của $x$). Chia $[0,1)$ thành $N$ nửa khoảng $\left[\dfrac{i}N,\dfrac{i+1}N\right)$. Có $i<j$ sao cho $\{i\alpha\}$, $\{j\alpha\}$ cùng một nửa khoảng, khi đó $\big|\{j\alpha\}-\{i\alpha\}\big|<\dfrac1N$. Lấy $q=j-i$, $p=\lfloor j\alpha\rfloor-\lfloor i\alpha\rfloor$.
:::

::: hq
Nếu $\alpha$ vô tỉ thì có vô số phân số $\dfrac pq$ tối giản sao cho $\left|\alpha-\dfrac pq\right|<\dfrac1{q^2}$.
:::

::: cm
Định lý cho $\left|\alpha-\dfrac pq\right|<\dfrac1{qN}\le\dfrac1{q^2}$; rút gọn phân số thì $q$ giảm, bất đẳng thức vẫn đúng. Nếu chỉ có hữu hạn phân số thì lấy $N$ sao cho $\dfrac1N$ nhỏ hơn mọi $|q\alpha-p|$ (các số này khác $0$ vì $\alpha$ vô tỉ), định lý cho một phân số mới, vô lí.
:::

## Ví dụ

::: vd
Chọn $n+1$ số khác nhau từ $1,2,\dots,2n$. Chứng minh rằng có hai số được chọn mà số này chia hết cho số kia.
:::
::: lg
**1. Chọn ngăn.** Viết mỗi số thành $2^k\cdot m$ với $m$ lẻ. Phần lẻ $m$ thuộc $\{1,3,5,\dots,2n-1\}$, có $n$ ngăn.

**2. Dùng nguyên lý.** $n+1$ số vào $n$ ngăn nên có hai số $2^k\cdot m$ và $2^l\cdot m$ cùng phần lẻ, $k<l$. Số sau chia hết cho số trước.

**3. Nhận xét.** Số $n+1$ là tốt nhất: trong $n$ số $n+1,n+2,\dots,2n$ không có số nào chia hết cho số khác.
:::

::: vd [IMO 1964, Bài 4]
Mười bảy người trao đổi thư từ với nhau, mỗi người viết thư cho tất cả những người còn lại. Trong thư họ chỉ bàn về ba chủ đề, mỗi cặp chỉ bàn một chủ đề. Chứng minh rằng có ít nhất ba người đôi một bàn với nhau về cùng một chủ đề.
:::
::: lg
**1. Lấy một người.** Người $A$ trao đổi với $16$ người về $3$ chủ đề, nên có ít nhất $\left\lceil\dfrac{16}3\right\rceil=6$ người bàn với $A$ cùng một chủ đề, gọi là chủ đề I.

**2. Xét $6$ người này.** Nếu có hai người trong họ bàn với nhau chủ đề I thì cùng với $A$ được ba người cần tìm. Nếu không, $6$ người này đôi một chỉ bàn hai chủ đề II, III.

**3. Lấy tiếp một người.** Lấy $B$ trong $6$ người, $B$ bàn với $5$ người còn lại hai chủ đề nên có ít nhất $3$ người cùng một chủ đề, chẳng hạn II. Nếu hai trong ba người này bàn với nhau chủ đề II thì cùng với $B$ thoả mãn. Nếu không, ba người đó đôi một bàn chủ đề III, cũng thoả mãn.
:::

::: vd
Cho $n$ số nguyên $a_1,a_2,\dots,a_n$. Chứng minh rằng có một số số liên tiếp trong dãy (có thể chỉ một số) có tổng chia hết cho $n$.
:::
::: lg
**1. Lập các tổng.** Đặt $s_0=0$, $s_k=a_1+\dots+a_k$. Có $n+1$ số $s_0,s_1,\dots,s_n$ và $n$ lớp dư theo mod $n$.

**2. Dùng nguyên lý.** Có $i<j$ sao cho $s_i\equiv s_j\pmod n$, khi đó $a_{i+1}+\dots+a_j=s_j-s_i$ chia hết cho $n$.
:::

::: vd [IMO 1978, Bài 6]
Một hội quốc tế có $1978$ hội viên thuộc $6$ nước, đánh số từ $1$ đến $1978$. Chứng minh rằng có một hội viên mà số của người đó bằng tổng các số của hai hội viên cùng nước, hoặc bằng hai lần số của một hội viên cùng nước.
:::
::: lg
Giả sử trái lại: trong mỗi nước không có $x+y=z$ (kể cả $x=y$). Nói cách khác hiệu hai số của cùng một nước không thuộc nước đó.

**1. Nước thứ nhất.** $\left\lceil\dfrac{1978}6\right\rceil=330$ nên có nước $A$ với ít nhất $330$ người $a_1<a_2<\dots<a_{330}$. Xét $329$ hiệu $a_{330}-a_i$: chúng không thuộc $A$.

**2. Nước thứ hai.** $329$ số này thuộc $5$ nước nên có nước $B$ chứa ít nhất $66$ số $b_1<\dots<b_{66}$. Xét $65$ hiệu $b_{66}-b_i$: không thuộc $B$; và $b_{66}-b_i=(a_{330}-a_s)-(a_{330}-a_t)=a_t-a_s$ nên cũng không thuộc $A$.

**3. Lặp lại.** $65$ số thuộc $4$ nước: có nước $C$ chứa ít nhất $17$ số, cho $16$ hiệu không thuộc $A,B,C$. $16$ số thuộc $3$ nước: có nước $D$ chứa ít nhất $6$ số, cho $5$ hiệu không thuộc $A,B,C,D$. $5$ số thuộc $2$ nước: có nước $E$ chứa ít nhất $3$ số, cho $2$ hiệu chỉ có thể thuộc nước $F$ còn lại.

**4. Mâu thuẫn.** Hiệu của hai số cuối cùng này không thuộc $F$, và như trên cũng là hiệu hai số của mỗi nước $A,B,C,D,E$, nên không thuộc nước nào, vô lí.
:::


@bai 1 | dt | | cặp lớp dư
Chứng minh rằng trong $52$ số nguyên bất kì luôn có hai số có tổng hoặc hiệu chia hết cho $100$. Với $51$ số thì kết luận còn đúng không?
@goi Ghép lớp dư $r$ với lớp dư $100-r$.
@giai
**1. Chọn ngăn.** Lập $51$ ngăn theo số dư khi chia cho $100$: $\{0\}$, $\{50\}$ và $49$ ngăn $\{r,100-r\}$ với $1\le r\le49$.

**2. Dùng nguyên lý.** $52$ số vào $51$ ngăn nên có hai số cùng ngăn. Nếu cùng số dư thì hiệu chia hết cho $100$; nếu có số dư $r$ và $100-r$ thì tổng chia hết cho $100$.

**3. Với $51$ số.** Lấy $0,1,2,\dots,50$: hiệu hai số nằm trong $[1,50]$, tổng hai số nằm trong $[1,99]$, không chia hết cho $100$. Kết luận không còn đúng.
@dap Với $51$ số thì không còn đúng.
@het

@bai 2 | dt | | chia hình
Trong tam giác đều cạnh $2$ (kể cả biên) lấy $5$ điểm. Chứng minh rằng có hai điểm cách nhau không quá $1$.
@goi Nối trung điểm ba cạnh.
@giai
**1. Chọn ngăn.** Nối trung điểm các cạnh, chia tam giác thành $4$ tam giác đều cạnh $1$.

**2. Dùng nguyên lý.** $5$ điểm, $4$ tam giác nhỏ nên có hai điểm thuộc cùng một tam giác đều cạnh $1$ (điểm nằm trên cạnh chung thì xếp vào một trong hai).

**3. Kết luận.** Khoảng cách hai điểm trong một tam giác không vượt quá cạnh lớn nhất, ở đây là $1$.
@het

@bai 3 | dt+ | | điểm nguyên
Trong không gian cho $9$ điểm có toạ độ nguyên. Chứng minh rằng có hai điểm mà trung điểm của đoạn nối chúng có toạ độ nguyên. Trong mặt phẳng cần ít nhất bao nhiêu điểm nguyên để có kết luận tương tự?
@goi Chỉ cần quan tâm tính chẵn lẻ của toạ độ.
@giai
**1. Chọn ngăn.** Tính chẵn lẻ của $(x,y,z)$ có $2^3=8$ khả năng. $9$ điểm nên có hai điểm cùng tính chẵn lẻ ở cả ba toạ độ, trung điểm của chúng có toạ độ nguyên.

**2. Trong mặt phẳng.** Có $4$ khả năng nên $5$ điểm là đủ. Bốn điểm $(0;0),(0;1),(1;0),(1;1)$ không có hai điểm như vậy.
@dap $5$ điểm.
@het

@bai 4 | dt+ | | luỹ thừa
Chứng minh rằng:

a) có một luỹ thừa với số mũ nguyên dương của $3$ tận cùng bằng $0001$;

b) với mọi số nguyên dương $n$ có một bội nguyên dương của $n$ chỉ gồm các chữ số $0$ và $1$.
@goi a) Xét $10001$ luỹ thừa đầu tiên theo mod $10000$. b) Xét các số $1,11,111,\dots$
@giai
**1. Câu a.** Trong các số $3^1,3^2,\dots,3^{10001}$ có hai số cùng số dư khi chia cho $10^4$: $3^j-3^i=3^i(3^{j-i}-1)$ chia hết cho $10^4$ với $i<j$. Vì $(3^i,10)=1$ nên $10^4\mid3^{j-i}-1$, tức $3^{j-i}$ tận cùng bằng $0001$.

**2. Câu b.** Trong $n+1$ số $1,11,\dots,\underbrace{11\dots1}_{n+1}$ có hai số cùng số dư khi chia cho $n$. Hiệu của chúng có dạng $11\dots100\dots0$ và chia hết cho $n$.
@het

@bai 5 | tinh | IMO 1972, Bài 1 | tập con
Cho một tập gồm $10$ số tự nhiên có hai chữ số đôi một khác nhau. Chứng minh rằng tập đó có hai tập con khác rỗng, không có phần tử chung và có tổng các phần tử bằng nhau.
@goi So sánh số tập con khác rỗng với số giá trị có thể có của tổng.
@giai
**1. Đếm tập con.** Có $2^{10}-1=1023$ tập con khác rỗng.

**2. Đếm giá trị của tổng.** Tổng các phần tử là số nguyên dương không quá $90+91+\dots+99=945$.

**3. Dùng nguyên lý.** $1023>945$ nên có hai tập con khác nhau $A,B$ có cùng tổng. Bỏ các phần tử chung khỏi cả hai, được $A'=A\setminus B$, $B'=B\setminus A$ có cùng tổng, không có phần tử chung. Nếu $A'=\varnothing$ thì tổng của $B'$ bằng $0$, $B'=\varnothing$, suy ra $A=B$, vô lí. Vậy cả hai khác rỗng.
@het

@bai 6 | tinh | | tổng liên tiếp
Một kì thủ tập luyện trong $11$ tuần, mỗi ngày chơi ít nhất một ván và mỗi tuần chơi không quá $12$ ván. Chứng minh rằng có một số ngày liên tiếp kì thủ đó chơi đúng $21$ ván.
@goi Gọi $a_k$ là tổng số ván trong $k$ ngày đầu. Cần $a_j=a_i+21$.
@goi Xét $77$ số $a_k$ và $77$ số $a_k+21$.
@giai
**1. Lập dãy tổng.** Gọi $a_k$ là tổng số ván trong $k$ ngày đầu, $1\le k\le77$. Mỗi ngày ít nhất một ván nên $1\le a_1<a_2<\dots<a_{77}\le11\cdot12=132$.

**2. Dùng nguyên lý.** Xét $154$ số $a_1,\dots,a_{77}$, $a_1+21,\dots,a_{77}+21$, đều thuộc $\{1,2,\dots,153\}$. Có hai số bằng nhau. Các số $a_k$ đôi một khác nhau, các số $a_k+21$ cũng vậy, nên phải có $a_j=a_i+21$.

**3. Kết luận.** Từ ngày $i+1$ đến ngày $j$ kì thủ chơi đúng $21$ ván.
@het

@bai 7 | tinh | | dãy Fibonacci
Dãy Fibonacci cho bởi $F_0=0$, $F_1=1$, $F_{n+2}=F_{n+1}+F_n$. Chứng minh rằng với mọi số nguyên dương $m$ có vô số số hạng của dãy chia hết cho $m$.
@goi Xét các cặp $(F_n,F_{n+1})$ theo mod $m$.
@goi Từ một cặp suy ngược lại được cặp đứng trước.
@giai
**1. Dùng nguyên lý.** Có $m^2$ cặp số dư theo mod $m$. Trong $m^2+1$ cặp $(F_n,F_{n+1})$, $0\le n\le m^2$, có hai cặp đồng dư: $F_i\equiv F_j$, $F_{i+1}\equiv F_{j+1}$ với $i<j$.

**2. Lùi về đầu dãy.** $F_{n-1}=F_{n+1}-F_n$ nên từ hai cặp trên suy ra $F_{i-1}\equiv F_{j-1}$, cứ thế lùi $i$ bước được $F_0\equiv F_T$, $F_1\equiv F_{T+1}$ với $T=j-i$.

**3. Kết luận.** Hai số hạng liên tiếp xác định cả dãy nên dãy tuần hoàn theo mod $m$ với chu kì $T$: $F_{kT}\equiv F_0=0\pmod m$ với mọi $k$.
@het

@bai 8 | tinh+ | | chia hình
Trong hình vuông cạnh $1$ cho $51$ điểm. Chứng minh rằng có ba điểm cùng nằm trong một hình tròn bán kính $\dfrac17$.
@goi Cần ít nhất ba điểm trong một ngăn, vậy cần nhiều nhất bao nhiêu ngăn?
@giai
**1. Chọn ngăn.** Chia hình vuông thành $25$ hình vuông cạnh $\dfrac15$. $51=2\cdot25+1$ nên có một hình vuông nhỏ chứa ít nhất $3$ điểm.

**2. Phủ bằng hình tròn.** Đường tròn ngoại tiếp hình vuông cạnh $\dfrac15$ có bán kính $\dfrac{\sqrt2}{10}$. Ta có $\left(\dfrac{\sqrt2}{10}\right)^2=\dfrac1{50}<\dfrac1{49}$ nên bán kính nhỏ hơn $\dfrac17$. Hình tròn cùng tâm bán kính $\dfrac17$ chứa cả ba điểm.
@het

@bai 9 | tinh+ | | đếm bội
Cho $n$ số nguyên dương $a_1,\dots,a_n$ đôi một khác nhau, không vượt quá $2n$, sao cho bội chung nhỏ nhất của hai số bất kì đều lớn hơn $2n$. Chứng minh rằng
$$\frac1{a_1}+\frac1{a_2}+\dots+\frac1{a_n}<\frac32.$$
@goi Trong các số $1,2,\dots,2n$, xét các bội của $a_1$, của $a_2$, … Chúng có trùng nhau không?
@goi $\left\lfloor x\right\rfloor>x-1$.
@giai
**1. Các bội không trùng nhau.** Trong $1,\dots,2n$ có $\left\lfloor\dfrac{2n}{a_i}\right\rfloor$ bội của $a_i$. Một số là bội chung của $a_i$ và $a_j$ thì ít nhất bằng $[a_i,a_j]>2n$, nên không có số nào trong $1,\dots,2n$ được tính hai lần:
$$\sum_{i=1}^n\left\lfloor\frac{2n}{a_i}\right\rfloor\le2n.$$

**2. Bỏ phần nguyên.** $\left\lfloor\dfrac{2n}{a_i}\right\rfloor>\dfrac{2n}{a_i}-1$ nên $2n\displaystyle\sum\frac1{a_i}-n<2n$, tức $\displaystyle\sum\frac1{a_i}<\frac32$.
@het

@bai 10 | de | IMO 2003, Bài 1 | chọn dần
Cho $A$ là một tập con có $101$ phần tử của tập $S=\{1,2,\dots,1000000\}$. Chứng minh rằng tồn tại các số $t_1,t_2,\dots,t_{100}$ thuộc $S$ sao cho các tập $A_j=\{x+t_j\mid x\in A\}$, $j=1,2,\dots,100$, đôi một không có phần tử chung.
@goi Khi nào $A_i\cap A_j\ne\varnothing$? Viết điều kiện theo $t_i-t_j$.
@goi Chọn lần lượt $t_1,t_2,\dots$; mỗi số đã chọn cấm nhiều nhất bao nhiêu số?
@giai
**1. Điều kiện giao nhau.** $A_i\cap A_j\ne\varnothing$ khi và chỉ khi có $x,y\in A$ với $x+t_i=y+t_j$, tức $t_i-t_j=y-x\in D$ với $D=\{y-x\mid x,y\in A\}$. Tập $D$ có không quá $101\cdot100+1=10101$ phần tử (số $0$ và hiệu của các cặp có thứ tự).

**2. Chọn dần.** Lấy $t_1$ tuỳ ý. Giả sử đã chọn $t_1,\dots,t_k$ với $k\le99$. Số $t$ bị cấm nếu $t-t_i\in D$ với một $i$ nào đó, có không quá $10101k\le10101\cdot99=999999$ số bị cấm. Vì $999999<1000000$ nên còn ít nhất một số để chọn làm $t_{k+1}$.

**3. Kết luận.** Chọn được đủ $100$ số, các tập $A_j$ đôi một rời nhau.
@het

@bai 11 | de+ | IMO 1985, Bài 4 | vectơ chẵn lẻ
Cho tập $M$ gồm $1985$ số nguyên dương phân biệt, không số nào có ước nguyên tố lớn hơn $26$. Chứng minh rằng $M$ chứa bốn phần tử phân biệt có tích là luỹ thừa bậc bốn của một số nguyên.
@goi Có $9$ số nguyên tố nhỏ hơn $26$. Khi nào tích hai số là số chính phương?
@goi Lấy dần các cặp có tích chính phương, được rất nhiều cặp, rồi làm lại với căn bậc hai của các tích.
@giai
**1. Cặp có tích chính phương.** Có $9$ số nguyên tố không vượt quá $26$: $2,3,5,7,11,13,17,19,23$. Mỗi số của $M$ có dạng $2^{\alpha_1}3^{\alpha_2}\cdots23^{\alpha_9}$. Tính chẵn lẻ của $(\alpha_1,\dots,\alpha_9)$ có $2^9=512$ khả năng, nên trong $513$ số bất kì có hai số cùng tính chẵn lẻ, tích của chúng là số chính phương.

**2. Lấy nhiều cặp.** Chừng nào còn ít nhất $513$ số thì lấy ra được một cặp như thế. Sau khi lấy $k$ cặp còn $1985-2k$ số, nên lấy được ít nhất $\dfrac{1985-513}2+1=737$ cặp $\{a_i,b_i\}$ rời nhau với $a_ib_i=c_i^2$.

**3. Làm lại.** Các $c_i$ cũng chỉ có ước nguyên tố không quá $26$. Có $737>512$ số $c_i$ nên có $i\ne j$ với $c_ic_j=d^2$. Khi đó $a_ib_ia_jb_j=c_i^2c_j^2=d^4$, bốn số $a_i,b_i,a_j,b_j$ phân biệt.
@het

@bai 12 | tb | IMO 1987, Bài 3 | tổ hợp tuyến tính nhỏ
Cho $x_1,x_2,\dots,x_n$ là các số thực thoả mãn $x_1^2+x_2^2+\dots+x_n^2=1$. Chứng minh rằng với mọi số nguyên $k\ge2$ tồn tại các số nguyên $a_1,\dots,a_n$ không đồng thời bằng $0$, $|a_i|\le k-1$ với mọi $i$, sao cho
$$|a_1x_1+a_2x_2+\dots+a_nx_n|\le\frac{(k-1)\sqrt n}{k^n-1}.$$
@goi $a_i$ là hiệu của hai số thuộc $\{0,1,\dots,k-1\}$: có $k^n$ tổng $b_1x_1+\dots+b_nx_n$.
@goi Các tổng đó nằm trong đoạn dài bao nhiêu? Dùng Cauchy – Schwarz.
@giai
**1. Đưa về $x_i\ge0$.** Đổi dấu $x_i$ và $a_i$ đồng thời không ảnh hưởng gì, nên coi mọi $x_i\ge0$. Theo Cauchy – Schwarz, $x_1+\dots+x_n\le\sqrt n$.

**2. Lập các tổng.** Xét $k^n$ tổng $b_1x_1+\dots+b_nx_n$ với $b_i\in\{0,1,\dots,k-1\}$. Chúng đều thuộc đoạn $\left[0;(k-1)\sqrt n\right]$.

**3. Dùng nguyên lý.** Chia đoạn này thành $k^n-1$ đoạn bằng nhau, mỗi đoạn dài $\dfrac{(k-1)\sqrt n}{k^n-1}$. Có $k^n$ tổng nên hai bộ khác nhau $(b_i)$, $(c_i)$ cho tổng thuộc cùng một đoạn nhỏ.

**4. Kết luận.** Lấy $a_i=b_i-c_i$: các số nguyên không đồng thời bằng $0$, $|a_i|\le k-1$ và $|\sum a_ix_i|$ không vượt quá độ dài đoạn nhỏ.
@het

@bai 13 | tb+ | Putnam 1993, Bài A4 | hai dãy tổng
Cho $x_1,x_2,\dots,x_{19}$ là các số nguyên dương không vượt quá $93$ và $y_1,y_2,\dots,y_{93}$ là các số nguyên dương không vượt quá $19$. Chứng minh rằng có một số (ít nhất một) số $x_i$ liên tiếp có tổng bằng tổng của một số số $y_j$ liên tiếp.
@goi Đặt $X_i=x_1+\dots+x_i$, $Y_j=y_1+\dots+y_j$, cần $X_i-X_{i'}=Y_j-Y_{j'}$.
@goi Giả sử $X_{19}\le Y_{93}$. Với mỗi $i$ lấy $j$ nhỏ nhất sao cho $Y_j\ge X_i$ rồi xét hiệu $Y_j-X_i$.
@giai
Đặt $X_0=Y_0=0$, $X_i=x_1+\dots+x_i$, $Y_j=y_1+\dots+y_j$.

**1. Trường hợp $X_{19}\le Y_{93}$.** Với mỗi $i=0,1,\dots,19$ gọi $f(i)$ là chỉ số $j$ nhỏ nhất có $Y_j\ge X_i$; tồn tại vì $Y_{93}\ge X_{19}$. Đặt $d_i=Y_{f(i)}-X_i\ge0$. Nếu $f(i)\ge1$ thì $Y_{f(i)-1}<X_i$ nên $d_i<y_{f(i)}\le19$; nếu $f(i)=0$ thì $d_i=0$. Vậy $d_i\in\{0,1,\dots,18\}$.

**2. Dùng nguyên lý.** Có $20$ số $d_0,\dots,d_{19}$ và $19$ giá trị nên có $i'<i$ với $d_i=d_{i'}$:
$$X_i-X_{i'}=Y_{f(i)}-Y_{f(i')}.$$
Vế trái dương nên $f(i)>f(i')$, hai vế là hai tổng liên tiếp cần tìm.

**3. Trường hợp $X_{19}>Y_{93}$.** Đổi vai trò hai dãy: với mỗi $j=0,\dots,93$ lấy $i$ nhỏ nhất có $X_i\ge Y_j$, hiệu thuộc $\{0,\dots,92\}$, có $94$ hiệu và $93$ giá trị.
@het

@bai 14 | kho | IMO 1983, Bài 5 | không có cấp số cộng
Có thể chọn $1983$ số nguyên dương phân biệt, không vượt quá $10^5$, sao cho không có ba số nào là ba số hạng liên tiếp của một cấp số cộng hay không?
@goi Xét các số viết trong hệ cơ số $3$ chỉ dùng chữ số $0$ và $1$.
@goi Nếu $x+z=2y$ mà $x,y,z$ đều như vậy thì cộng $x+z$ có nhớ không? So sánh từng chữ số.
@giai
**1. Chọn tập.** Lấy các số nguyên dương có không quá $11$ chữ số trong hệ cơ số $3$ và chỉ dùng chữ số $0$, $1$. Có $2^{11}-1=2047>1983$ số, số lớn nhất là
$$1+3+\dots+3^{10}=\frac{3^{11}-1}2=88573<10^5.$$

**2. Không có cấp số cộng.** Giả sử $x+z=2y$ với $x,y,z$ thuộc tập này. Các chữ số của $2y$ trong hệ cơ số $3$ chỉ là $0$ và $2$. Cộng $x$ với $z$ không có nhớ vì tổng hai chữ số không quá $2$, nên ở mỗi vị trí tổng hai chữ số của $x$ và $z$ bằng $0$ hoặc $2$, tức hai chữ số bằng nhau. Vậy $x=z$, không phải ba số phân biệt.

**3. Kết luận.** Chọn được, lấy $1983$ số tuỳ ý trong $2047$ số trên.
@dap Chọn được.
@het
