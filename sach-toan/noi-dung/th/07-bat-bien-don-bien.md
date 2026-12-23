# Bất biến và đơn biến

## Lý thuyết

::: dn
Cho một trạng thái được biến đổi nhiều lần theo một quy tắc. Đại lượng $I$ tính theo trạng thái gọi là *bất biến* nếu không đổi sau mỗi lần biến đổi. Đại lượng $J$ gọi là *đơn biến* nếu qua mỗi lần biến đổi nó chỉ tăng, hoặc chỉ giảm.
:::

::: dl [Cách dùng]
1. Nếu $I$ là bất biến và hai trạng thái có giá trị $I$ khác nhau thì không thể biến trạng thái này thành trạng thái kia.
2. Nếu $J$ chỉ nhận giá trị nguyên không âm và giảm thực sự sau mỗi lần biến đổi thì quá trình phải dừng sau hữu hạn bước. Kết luận vẫn đúng nếu $J$ chỉ nhận hữu hạn giá trị và luôn tăng thực sự.
:::

Muốn chứng minh "không làm được" thì tìm bất biến. Muốn chứng minh "phải dừng" hoặc "tồn tại trạng thái tốt" thì tìm đơn biến, hoặc xét trạng thái có $J$ nhỏ nhất.

Những đại lượng nên thử trước:

- Tính chẵn lẻ của số phần tử, của tổng; tổng theo mod $3$, mod $9$.
- Tổng, tích, tổng bình phương, hiệu hai nhóm (tổng đan dấu).
- Số ô mỗi màu sau khi tô bảng.
- Tổng có trọng số: gán cho mỗi vị trí một số rồi cộng.
- Số nghịch thế của hoán vị; số cặp "xấu" đứng cạnh nhau.

::: dn [Nghịch thế]
Cho $(a_1,\dots,a_n)$ là một hoán vị của $1,\dots,n$. Cặp chỉ số $i<j$ mà $a_i>a_j$ gọi là một nghịch thế. Hoán vị gọi là chẵn hoặc lẻ theo số nghịch thế của nó.
:::

::: dl
Đổi chỗ hai số bất kì trong một hoán vị thì tính chẵn lẻ của số nghịch thế thay đổi.
:::

::: cm
Đổi chỗ hai số đứng cạnh nhau: thứ tự của mọi cặp khác không đổi, chỉ cặp đó đổi, số nghịch thế tăng hoặc giảm đúng $1$.

Đổi chỗ hai số $x,y$ có $k$ số nằm giữa: đưa $x$ qua $k$ số giữa và qua $y$ bằng $k+1$ lần đổi chỗ kề nhau, rồi đưa $y$ ngược lại qua $k$ số bằng $k$ lần. Tổng cộng $2k+1$ lần, mỗi lần đổi tính chẵn lẻ, nên kết quả đổi tính chẵn lẻ.
:::

## Ví dụ

::: vd
Trên bảng có các số $1,2,\dots,n$. Mỗi lần xoá hai số $a,b$ và viết $a+b+ab$. Sau $n-1$ lần còn lại số nào?
:::
::: lg
**1. Tìm bất biến.** $a+b+ab+1=(a+1)(b+1)$. Vậy tích $P$ của tất cả các số trên bảng sau khi cộng thêm $1$ không đổi.

**2. Kết luận.** Lúc đầu $P=2\cdot3\cdots(n+1)=(n+1)!$. Lúc cuối chỉ còn số $x$ nên $x+1=(n+1)!$, $x=(n+1)!-1$, không phụ thuộc thứ tự thực hiện.
:::

::: vd [Trò chơi $15$]
Trong hộp $4\times4$ có $15$ ô số đánh số $1$ đến $15$ và một ô trống ở góc dưới bên phải. Mỗi bước đẩy một ô số kề với ô trống vào ô trống. Chứng minh rằng từ thế sắp đúng thứ tự không thể đi đến thế chỉ khác ở chỗ hai số $14$ và $15$ đổi chỗ cho nhau.
:::
::: lg
**1. Coi ô trống là số $16$.** Mỗi bước là một lần đổi chỗ số $16$ với một số kề. Đọc bảng theo hàng được một hoán vị của $1,\dots,16$, mỗi bước làm hoán vị đổi tính chẵn lẻ.

**2. Đếm số bước.** Tô bảng như bàn cờ. Mỗi bước ô trống đổi màu. Lúc cuối ô trống trở về góc dưới bên phải nên số bước là số chẵn. Vậy hoán vị lúc cuối cùng tính chẵn lẻ với lúc đầu, là hoán vị chẵn.

**3. Mâu thuẫn.** Hoán vị chỉ đổi chỗ $14$ và $15$ có đúng một nghịch thế, là hoán vị lẻ.
:::

::: vd
Trong một quốc hội, mỗi nghị sĩ có không quá $3$ kẻ thù (thù là quan hệ hai chiều). Chứng minh rằng có thể chia quốc hội thành hai viện sao cho mỗi nghị sĩ có không quá $1$ kẻ thù trong viện của mình.
:::
::: lg
**1. Chọn đơn biến.** Xét mọi cách chia thành hai viện. Gọi $J$ là số cặp kẻ thù ở cùng một viện.

**2. Bước giảm.** Nếu nghị sĩ $A$ có ít nhất $2$ kẻ thù trong viện của mình thì $A$ có nhiều nhất $1$ kẻ thù ở viện kia. Chuyển $A$ sang viện kia thì $J$ giảm ít nhất $2-1=1$.

**3. Kết luận.** $J$ là số nguyên không âm nên chỉ chuyển được hữu hạn lần. Khi không chuyển được nữa, mỗi nghị sĩ có không quá $1$ kẻ thù trong viện của mình.
:::

::: vd [IMO 1986, Bài 3]
Ở mỗi đỉnh của một ngũ giác đều ghi một số nguyên sao cho tổng năm số là số dương. Nếu ba đỉnh liên tiếp ghi $x,y,z$ với $y<0$ thì được phép thay chúng lần lượt bởi $x+y,-y,z+y$. Chừng nào còn số âm thì còn thực hiện phép biến đổi. Hỏi quá trình này có nhất thiết dừng sau hữu hạn bước hay không?
:::
::: lg
**1. Tổng không đổi.** $(x+y)+(-y)+(z+y)=x+y+z$ nên tổng năm số $s>0$ là bất biến.

**2. Chọn đơn biến.** Gọi năm số theo vòng là $x_1,\dots,x_5$ (chỉ số theo mod $5$), xét
$$J=\sum_{i=1}^5(x_i-x_{i+2})^2.$$

**3. Tính độ giảm.** Giả sử năm số là $x,y,z,u,v$ và $y<0$. Trước biến đổi:
$$J=(x-z)^2+(y-u)^2+(z-v)^2+(u-x)^2+(v-y)^2.$$
Sau biến đổi, các số là $x+y,-y,z+y,u,v$:
$$J'=(x-z)^2+(y+u)^2+(z+y-v)^2+(u-x-y)^2+(v+y)^2.$$
Trừ hai vế:
$$J'-J=4yu+2y(z-v)+y^2-2y(u-x)+y^2+4yv=2y(x+y+z+u+v)=2ys<0.$$

**4. Kết luận.** $J$ là số nguyên không âm, giảm thực sự sau mỗi bước nên quá trình phải dừng.
:::


@bai 1 | dt | | chẵn lẻ
Có $7$ cái cốc đặt ngửa. Mỗi lần được lật đúng $4$ cốc bất kì (ngửa thành úp, úp thành ngửa). Có thể làm cho cả $7$ cốc đều úp hay không?
@goi Số cốc úp thay đổi bao nhiêu sau một lần?
@giai
**1. Tìm bất biến.** Trong $4$ cốc được lật có $k$ cốc đang úp thì số cốc úp thay đổi $(4-k)-k=4-2k$, là số chẵn. Vậy tính chẵn lẻ của số cốc úp không đổi.

**2. Kết luận.** Lúc đầu có $0$ cốc úp, trạng thái cần có $7$ cốc úp là số lẻ. Không làm được.
@dap Không.
@het

@bai 2 | dt | | tô màu bàn cờ
Mỗi ô của bảng $5\times5$ có một con bọ. Theo hiệu lệnh, mỗi con bò sang một ô kề (chung cạnh) với ô của nó. Chứng minh rằng sau đó có ít nhất một ô trống.
@goi Tô bảng như bàn cờ.
@giai
**1. Tô màu.** Tô bảng xen kẽ đen trắng, góc tô đen: có $13$ ô đen, $12$ ô trắng. Mỗi con bọ chuyển sang ô khác màu.

**2. Kết luận.** $13$ ô đen sau đó chỉ chứa các con bọ từ $12$ ô trắng, nên có ít nhất một ô đen trống.
@het

@bai 3 | dt+ | | đồng dư mod $3$
Trên một hòn đảo có $13$ con tắc kè xám, $15$ con nâu và $17$ con đỏ. Khi hai con khác màu gặp nhau, cả hai đổi sang màu thứ ba. Có khi nào tất cả các con đều cùng màu hay không?
@goi Xét hiệu số lượng hai màu theo mod $3$.
@giai
**1. Tìm bất biến.** Gọi $(a,b,c)$ là số con mỗi màu. Mỗi lần gặp nhau, hai số giảm $1$, số còn lại tăng $2$. Hiệu hai số bất kì thay đổi $0$ hoặc $\pm3$, nên $a-b$, $b-c$, $c-a$ không đổi theo mod $3$.

**2. Kết luận.** Lúc đầu $13,15,17$ chia cho $3$ dư $1,0,2$, đôi một khác nhau, nên luôn đôi một khác nhau theo mod $3$. Nếu tất cả cùng màu thì hai số bằng $0$, cùng số dư, vô lí.
@dap Không bao giờ.
@het

@bai 4 | dt+ | | chẵn lẻ và cách dựng
Tìm tất cả các số nguyên dương $n$ sao cho có thể đặt dấu $+$ hoặc $-$ trước mỗi số trong dãy $1,2,\dots,n$ để tổng thu được bằng $0$.
@goi Đổi dấu một số thì tổng thay đổi một số chẵn.
@giai
**1. Điều kiện cần.** Đổi dấu trước số $k$ làm tổng thay đổi $2k$, nên tổng luôn cùng tính chẵn lẻ với $1+2+\dots+n=\dfrac{n(n+1)}2$. Tổng bằng $0$ thì $4\mid n(n+1)$, tức $n\equiv0$ hoặc $n\equiv3\pmod4$.

**2. Cách đặt dấu.** Bốn số liên tiếp: $k-(k+1)-(k+2)+(k+3)=0$. Nếu $n=4m$ thì chia thành các nhóm bốn số liên tiếp. Nếu $n=4m+3$ thì $1+2-3=0$, các số từ $4$ trở đi chia thành các nhóm bốn.
@dap $n\equiv0$ hoặc $3\pmod4$.
@het

@bai 5 | tinh | | chẵn lẻ
Cho bàn cờ $8\times8$ tô màu như thường. Mỗi bước được đổi màu tất cả các ô của một hàng, hoặc của một cột, hoặc của một hình vuông $2\times2$. Có thể đi đến trạng thái chỉ có đúng một ô đen hay không?
@goi Một nhóm $8$ ô hoặc $4$ ô có $k$ ô đen, sau khi đổi có bao nhiêu ô đen?
@giai
**1. Tìm bất biến.** Đổi màu một hàng hoặc một cột có $k$ ô đen thì số ô đen thay đổi $8-2k$; đổi màu hình vuông $2\times2$ có $k$ ô đen thì thay đổi $4-2k$. Vậy tính chẵn lẻ của số ô đen không đổi.

**2. Kết luận.** Lúc đầu có $32$ ô đen, trạng thái cần có $1$ ô đen. Không làm được.
@dap Không.
@het

@bai 6 | tinh | | tổng bình phương
Trên bảng có ba số $3,4,12$. Mỗi lần chọn hai số $a,b$ trong ba số và thay chúng bởi $0{,}6a-0{,}8b$ và $0{,}8a+0{,}6b$. Có thể đi đến ba số $4,6,12$ hay không?
@goi Tính tổng bình phương của hai số mới.
@giai
**1. Tìm bất biến.** $(0{,}6a-0{,}8b)^2+(0{,}8a+0{,}6b)^2=(0{,}36+0{,}64)(a^2+b^2)=a^2+b^2$. Vậy tổng bình phương ba số không đổi.

**2. Kết luận.** Lúc đầu $3^2+4^2+12^2=169$, trạng thái cần có $4^2+6^2+12^2=196$. Không làm được.
@dap Không.
@het

@bai 7 | tinh | | tổng đan dấu
Trên một đường tròn viết sáu số $1,0,1,0,0,0$ theo thứ tự. Mỗi lần được cộng $1$ vào hai số đứng cạnh nhau. Có thể làm cho sáu số bằng nhau hay không?
@goi Tô xen kẽ sáu vị trí hai màu.
@giai
**1. Tìm bất biến.** Gọi sáu số là $a_1,\dots,a_6$. Hai vị trí cạnh nhau có chỉ số khác tính chẵn lẻ (kể cả $a_6$ và $a_1$), nên $I=a_1-a_2+a_3-a_4+a_5-a_6$ không đổi.

**2. Kết luận.** Lúc đầu $I=1+1=2$. Sáu số bằng nhau thì $I=0$. Không làm được.
@dap Không.
@het

@bai 8 | tinh+ | | đồng dư mod $9$
Bắt đầu từ số $7^{2027}$, mỗi bước xoá chữ số đầu tiên rồi cộng nó vào số còn lại. Giả sử sau một số bước thu được một số có đúng $10$ chữ số. Chứng minh rằng số này có hai chữ số bằng nhau.
@goi Nếu $10$ chữ số đôi một khác nhau thì tổng các chữ số bằng bao nhiêu?
@giai
**1. Tìm bất biến.** Xoá chữ số đầu $d$ của số $d\cdot10^k+r$ rồi cộng $d$: được $r+d$. Vì $10^k\equiv1\pmod9$ nên số mới đồng dư với số cũ theo mod $9$.

**2. Kết luận.** Nếu $10$ chữ số đôi một khác nhau thì chúng là $0,1,\dots,9$, tổng bằng $45$, số đó chia hết cho $9$. Nhưng $7^{2027}$ không chia hết cho $3$, vô lí.
@het

@bai 9 | de | IMO Shortlist 2012, C1 | đơn biến hai tầng
Viết $n$ số nguyên dương thành một hàng. Mỗi bước chọn hai số đứng cạnh nhau $x,y$ với $x>y$ và $x$ ở bên trái $y$, rồi thay cặp $(x,y)$ bởi $(y+1,x)$ hoặc $(x-1,x)$. Chứng minh rằng chỉ thực hiện được hữu hạn bước.
@goi Số lớn nhất của hàng có thay đổi không? Tổng của hàng thay đổi thế nào?
@goi Khi tổng không đổi thì bước đó là gì?
@giai
**1. Số lớn nhất không đổi.** Trong mỗi bước, số $x$ vẫn còn, số mới là $y+1\le x$ hoặc $x-1<x$. Vậy số lớn nhất $M$ của hàng không đổi, mọi số luôn không vượt quá $M$, tổng $S$ của hàng luôn không vượt quá $nM$.

**2. Tổng không giảm.** Thay $(x,y)$ bởi $(y+1,x)$: $S$ tăng $1$. Thay bởi $(x-1,x)$: $S$ tăng $x-1-y\ge0$, bằng $0$ khi và chỉ khi $y=x-1$; khi đó $(x,x-1)$ biến thành $(x-1,x)$, tức là đổi chỗ hai số cạnh nhau.

**3. Kết luận.** $S$ là số nguyên, không giảm và không vượt quá $nM$ nên chỉ tăng hữu hạn lần. Sau lần tăng cuối cùng, mỗi bước đổi chỗ hai số cạnh nhau có số lớn đứng trước, làm số nghịch thế giảm đúng $1$, nên cũng chỉ có hữu hạn bước.
@het

@bai 10 | de+ | USAMO 1994, Bài 2 | tổng bước nhảy của màu
Các cạnh của một đa giác $99$ cạnh ban đầu được tô màu sao cho các cạnh liên tiếp có màu đỏ, xanh, đỏ, xanh, …, đỏ, xanh, vàng. Mỗi lần được đổi màu một cạnh sang một trong ba màu đỏ, xanh, vàng với điều kiện hai cạnh kề nhau luôn khác màu. Có thể đi đến cách tô mà các cạnh liên tiếp là đỏ, xanh, đỏ, xanh, …, đỏ, vàng, xanh hay không?
@goi Khi một cạnh đổi được màu thì hai cạnh kề nó có màu thế nào?
@goi Gán đỏ, xanh, vàng là $0,1,2$ theo mod $3$; hai cạnh kề khác nhau $+1$ hoặc $-1$.
@giai
**1. Nhận xét.** Cạnh $e$ đổi từ màu $p$ sang màu $q$ thì hai cạnh kề nó khác cả $p$ và $q$, nên cùng là màu thứ ba.

**2. Tìm bất biến.** Gán đỏ, xanh, vàng ứng với $0,1,2$ theo mod $3$. Đi một vòng, ở mỗi chỗ chuyển từ một cạnh sang cạnh kế tiếp ghi $+1$ nếu màu tăng $1$ (theo mod $3$), ghi $-1$ nếu giảm $1$. Gọi $T$ là tổng $99$ số ghi được. Khi đổi màu cạnh $e$, hai cạnh kề $e$ cùng màu nên hai số ghi ở hai đầu $e$ luôn trái dấu, tổng bằng $0$ cả trước lẫn sau. Vậy $T$ không đổi.

**3. Tính $T$.** Lúc đầu: $98$ cạnh đỏ, xanh xen kẽ có $49$ chỗ đỏ sang xanh $(+1)$ và $48$ chỗ xanh sang đỏ $(-1)$; xanh sang vàng $+1$, vàng về đỏ $+1$. $T=49-48+1+1=3$.

Cách tô cần đến: $97$ cạnh đầu đỏ, xanh, …, đỏ có $48$ chỗ $+1$ và $48$ chỗ $-1$; đỏ sang vàng $-1$, vàng sang xanh $-1$, xanh về đỏ $-1$. $T=-3$.

**4. Kết luận.** Hai giá trị khác nhau nên không làm được.
@dap Không.
@het

@bai 11 | de+ | | xếp bàn tròn
Có $2n$ người dự tiệc, mỗi người có không quá $n-1$ kẻ thù trong số những người dự tiệc (thù là quan hệ hai chiều), $n\ge2$. Chứng minh rằng có thể xếp họ ngồi quanh một bàn tròn sao cho không ai ngồi cạnh kẻ thù của mình.
@goi Gọi $J$ là số cặp kẻ thù ngồi cạnh nhau. Từ một cách xếp có $J>0$ hãy tạo cách xếp có $J$ nhỏ hơn.
@goi Nếu $B$ ngồi ngay bên phải $A$ và là kẻ thù của $A$: tìm bạn $A'$ của $A$ có người ngồi bên phải $B'$ là bạn của $B$, rồi đảo ngược đoạn từ $B$ đến $A'$.
@giai
Gọi hai người không thù nhau là bạn. Mỗi người có ít nhất $2n-1-(n-1)=n$ bạn.

**1. Chọn đơn biến.** Lấy cách xếp có số cặp kẻ thù ngồi cạnh nhau $J$ nhỏ nhất. Giả sử $J>0$: có $A,B$ thù nhau, $B$ ngồi ngay bên phải $A$.

**2. Tìm $A'$, $B'$.** $A$ có ít nhất $n$ bạn $A'$; xét ít nhất $n$ người $B'$ ngồi ngay bên phải các $A'$. Không có $B'$ nào là $B$, vì người bên trái $B$ là $A$. $B$ có không quá $n-1$ kẻ thù nên trong các $B'$ có một người là bạn của $B$; người này khác $A$ vì $A$ là kẻ thù của $B$.

**3. Đảo đoạn.** Đi sang phải từ $A$ ta gặp $A,B,\dots,A',B',\dots$ Đảo ngược thứ tự đoạn từ $B$ đến $A'$ được $A,A',\dots,B,B',\dots$ Chỉ hai chỗ kề nhau thay đổi: $(A,B)$ và $(A',B')$ thành $(A,A')$ và $(B,B')$. Hai cặp mới đều là bạn, cặp $(A,B)$ là kẻ thù, nên $J$ giảm ít nhất $1$.

**4. Kết luận.** Trái với cách chọn $J$ nhỏ nhất. Vậy $J=0$.
@het

@bai 12 | tb | Kontsevich | trọng số
Các ô $(x,y)$ với $x,y$ nguyên không âm tạo thành một phần tư mặt phẳng lưới. Ban đầu ba ô $(0,0)$, $(1,0)$, $(0,1)$ mỗi ô có một quân cờ. Mỗi bước, nếu ô $(x,y)$ có quân và hai ô $(x+1,y)$, $(x,y+1)$ đều trống thì được bỏ quân ở ô $(x,y)$ và đặt vào hai ô kia mỗi ô một quân. Chứng minh rằng không bao giờ cả ba ô ban đầu cùng trống.
@goi Gán cho ô $(x,y)$ số nào để tổng các số ở ô có quân không đổi?
@goi Tổng tất cả các số của phần tư mặt phẳng bằng bao nhiêu?
@giai
**1. Gán trọng số.** Gán cho ô $(x,y)$ số $\dfrac1{2^{x+y}}$. Vì $\dfrac1{2^{x+y}}=\dfrac1{2^{x+1+y}}+\dfrac1{2^{x+y+1}}$ nên tổng $I$ của các số ở những ô có quân là bất biến. Lúc đầu $I=1+\dfrac12+\dfrac12=2$.

**2. Tổng của cả phần tư mặt phẳng.** $\displaystyle\sum_{x\ge0}\sum_{y\ge0}\frac1{2^x}\cdot\frac1{2^y}=2\cdot2=4$. Bỏ ba ô ban đầu, các ô còn lại có tổng $4-2=2$.

**3. Mâu thuẫn.** Nếu sau hữu hạn bước ba ô ban đầu đều trống thì các quân chỉ nằm ở hữu hạn ô khác, mỗi ô không quá một quân, nên $I<2$, vô lí.
@het

@bai 13 | kho | Conway | trọng số tỉ số vàng
Trên lưới ô vuông vô hạn, mỗi ô có tâm là điểm nguyên $(x,y)$. Ban đầu đặt hữu hạn quân cờ vào một số ô có $y\le0$, mỗi ô nhiều nhất một quân. Mỗi bước, một quân nhảy theo hàng ngang hoặc hàng dọc qua một ô kề có quân sang ô trống ngay sau đó, và quân bị nhảy qua được bỏ ra. Chứng minh rằng không có cách đặt và cách nhảy nào đưa được một quân đến ô có $y=5$.
@goi Gán cho ô cách ô đích $d$ bước (theo hàng ngang và hàng dọc) số $\varphi^d$, chọn $\varphi$ sao cho nhảy về phía đích thì tổng không đổi.
@goi $\varphi^2+\varphi=1$. Tính tổng trọng số của tất cả các ô có $y\le0$.
@giai
**1. Gán trọng số.** Gọi $\varphi=\dfrac{\sqrt5-1}2$, thoả $\varphi^2+\varphi=1$, $0<\varphi<1$. Giả sử ô đích là $(0,5)$. Gán cho ô $(x,y)$ số $\varphi^{d}$ với $d=|x|+|y-5|$. Gọi $J$ là tổng các số ở những ô có quân.

**2. $J$ không tăng.** Khi nhảy, ba ô liên tiếp (xuất phát, bị nhảy qua, nơi đến) có $d$ lần lượt thuộc một trong ba dạng:

- $(d+2,d+1,d)$: $J$ thay đổi $\varphi^d-\varphi^{d+1}-\varphi^{d+2}=\varphi^d(1-\varphi-\varphi^2)=0$.
- $(d,d+1,d+2)$: $J$ thay đổi $\varphi^{d+2}-\varphi^d-\varphi^{d+1}<0$.
- $(d+1,d,d+1)$: $J$ thay đổi $-\varphi^d<0$.

**3. Tổng của nửa mặt phẳng dưới.** Có $1-\varphi=\varphi^2$ và $1+\varphi=\dfrac1\varphi$. Tổng trọng số các ô có $y\le0$ bằng
$$\varphi^5\sum_{j\ge0}\varphi^j\cdot\left(1+2\sum_{x\ge1}\varphi^x\right)=\varphi^5\cdot\frac1{1-\varphi}\cdot\frac{1+\varphi}{1-\varphi}=\varphi^5\cdot\frac1{\varphi^2}\cdot\frac1{\varphi^3}=1.$$

**4. Kết luận.** Ban đầu chỉ có hữu hạn quân nên $J<1$. Nếu có quân đến ô đích thì $J\ge\varphi^0=1$, trái với việc $J$ không tăng.
@het
