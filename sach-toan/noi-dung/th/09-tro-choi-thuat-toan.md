# Trò chơi và thuật toán

## Lý thuyết

Xét trò chơi có hai người $A$ (đi trước) và $B$, luân phiên đi, mỗi người đều thấy hết tình trạng của trò chơi, trò chơi luôn kết thúc sau hữu hạn nước, không có hoà.

::: dn
Một vị trí gọi là vị trí thua nếu người đến lượt đi sẽ thua khi đối phương chơi đúng, gọi là vị trí thắng nếu người đến lượt đi có cách chơi để thắng.
:::

::: dl
Mỗi vị trí là thắng hoặc thua. Hơn nữa:

1. Vị trí là thắng khi và chỉ khi có một nước đi đến vị trí thua (hoặc thắng ngay).
2. Vị trí là thua khi và chỉ khi mọi nước đi đều đến vị trí thắng.

Do đó đúng một trong hai người có chiến lược thắng.
:::

::: cm
Quy nạp theo số nước đi nhiều nhất còn lại: vị trí kết thúc đã rõ thắng thua; các vị trí sau một nước đi đều đã được phân loại theo giả thiết quy nạp.
:::

Cách trình bày một bài trò chơi: nêu tập $T$ các vị trí được cho là thua, rồi kiểm tra (a) vị trí kết thúc bất lợi thuộc $T$; (b) từ vị trí thuộc $T$ mọi nước đi đều ra khỏi $T$; (c) từ vị trí ngoài $T$ có nước đi vào $T$. Muốn đoán $T$ thì tính tay các vị trí nhỏ.

Các chiến lược hay gặp:

- *Đối xứng:* đáp lại bằng nước đối xứng. Phải kiểm tra nước đó luôn đi được.
- *Ghép cặp:* chia các ô (số, nước đi) thành cặp; đối phương chọn một thì ta chọn cái còn lại.
- *Giữ một tính chất:* sau mỗi nước của ta trạng thái luôn có tính chất $P$, mà đối phương không thể thắng từ trạng thái có tính chất $P$.
- *Đánh cắp chiến lược:* giả sử người thứ hai có chiến lược thắng, chỉ ra người thứ nhất dùng được chính chiến lược đó. Cách này chỉ chứng minh tồn tại, không cho biết cách chơi.

::: dl [Trò chơi Nim, Bouton]
Có $k$ đống sỏi gồm $x_1,\dots,x_k$ viên. Mỗi lượt chọn một đống và lấy đi ít nhất một viên của đống đó. Ai lấy viên cuối cùng thì thắng. Viết các số trong hệ nhị phân, gọi $s=x_1\oplus x_2\oplus\dots\oplus x_k$ là tổng không nhớ (chữ số của $s$ ở mỗi hàng bằng $0$ nếu số chữ số $1$ ở hàng đó là chẵn, bằng $1$ nếu lẻ). Vị trí là thua khi và chỉ khi $s=0$.
:::

::: cm
Khi hết sỏi, $s=0$. Nếu $s=0$, thay $x_i$ bởi $x_i'<x_i$ thì tổng mới là $x_i\oplus x_i'\ne0$. Nếu $s\ne0$, xét chữ số $1$ ở hàng cao nhất của $s$, có $x_i$ có chữ số $1$ ở hàng đó. Đặt $x_i'=x_i\oplus s$ thì $x_i'<x_i$ và tổng mới bằng $s\oplus s=0$.
:::

## Ví dụ

::: vd
Có $n$ viên sỏi. Mỗi lượt lấy từ $1$ đến $k$ viên. Ai lấy viên cuối cùng thì thắng. Với những $n$ nào người đi trước thắng?
:::
::: lg
**1. Vị trí thua.** Đó là các số chia hết cho $k+1$. Từ $m(k+1)$ viên, lấy từ $1$ đến $k$ viên thì số còn lại không chia hết cho $k+1$. Nếu số viên chia cho $k+1$ dư $r\ne0$ thì lấy $r$ viên.

**2. Kết luận.** Người đi trước thắng khi và chỉ khi $n$ không chia hết cho $k+1$.
:::

::: vd
Hai người lần lượt đặt các đồng xu tròn bằng nhau lên một mặt bàn hình chữ nhật, các đồng xu không chồng lên nhau và không chờm ra ngoài. Ai không đặt được nữa thì thua. Biết bàn đủ chỗ cho ít nhất một đồng xu, ai có chiến lược thắng?
:::
::: lg
**1. Chiến lược của người đi trước.** Đặt đồng xu đầu tiên vào chính giữa bàn. Từ đó, mỗi khi đối phương đặt một đồng xu thì đặt một đồng xu đối xứng với nó qua tâm bàn.

**2. Nước đáp luôn đi được.** Sau mỗi nước của người đi trước, hình đối xứng qua tâm. Đối phương đặt được đồng xu $X$ thì chỗ đối xứng $X'$ không chồng lên các đồng xu cũ. $X'$ cũng không chồng lên $X$ vì $X$ không chồng lên đồng xu ở tâm. Vậy người đi trước không bao giờ hết nước trước, trò chơi hữu hạn nên người đi trước thắng.
:::

::: vd [Chomp]
Một thanh sô-cô-la gồm $m\times n$ ô, $mn>1$. Mỗi lượt chọn một ô còn lại, ăn ô đó và tất cả các ô nằm ở phía trên hoặc cùng hàng, đồng thời ở phía bên phải hoặc cùng cột với nó. Ô ở góc dưới bên trái có độc, ai phải ăn ô đó thì thua. Chứng minh rằng người đi trước có chiến lược thắng.
:::
::: lg
Giả sử người đi sau có chiến lược thắng. Người đi trước ăn chỉ một ô ở góc trên bên phải. Theo chiến lược thắng, người đi sau đáp bằng nước chọn ô $X$, đưa đối phương vào vị trí thua. Nhưng khi chọn ô $X$ thì ô góc trên bên phải cũng bị ăn, nên người đi trước có thể chọn $X$ ngay từ đầu và đưa đối phương vào đúng vị trí thua đó. Vô lí. Vậy người đi trước có chiến lược thắng.
:::

::: vd [IMO Shortlist 1994, C3]
Peter có ba tài khoản ngân hàng, mỗi tài khoản có một số nguyên dương đô la. Mỗi lần được chuyển tiền từ một tài khoản sang một tài khoản khác sao cho số tiền ở tài khoản nhận tăng gấp đôi.

a) Chứng minh rằng luôn có thể chuyển hết tiền về hai tài khoản.

b) Có phải luôn chuyển được hết tiền về một tài khoản hay không?
:::
::: lg
**1. Câu a, chọn đơn biến.** Gọi ba số là $a\le b\le c$, $a>0$. Ta làm cho số nhỏ nhất giảm thực sự. Viết $b=aq+r$, $0\le r<a$, và viết $q$ trong hệ nhị phân: $q=m_0+2m_1+\dots+2^tm_t$, $m_t=1$.

**2. Cách chuyển.** Thực hiện $t+1$ lần chuyển vào tài khoản thứ nhất. Ở lần thứ $i$ ($i=0,\dots,t$), tài khoản này đang có $2^ia$; chuyển vào $2^ia$ từ tài khoản thứ hai nếu $m_i=1$, từ tài khoản thứ ba nếu $m_i=0$. Tổng số tiền lấy từ tài khoản thứ hai là $qa$, còn lại $r$. Tổng số tiền lấy từ tài khoản thứ ba không quá $(2^t-1)a<qa\le b\le c$, đủ tiền để chuyển.

**3. Kết luận.** Sau đó số nhỏ nhất không vượt quá $r<a$. Lặp lại, số nhỏ nhất giảm dần, cuối cùng bằng $0$.

**4. Câu b.** Không. Nếu tổng số tiền là số lẻ: ngay trước khi tiền dồn về một tài khoản, có hai tài khoản có số tiền bằng nhau, tài khoản kia rỗng, nên tổng là số chẵn, vô lí.
:::

@bai 1 | dt | | vị trí thua
Có $2027$ viên sỏi. Hai người lần lượt lấy, mỗi lượt lấy từ $1$ đến $4$ viên. Ai có chiến lược thắng, nếu

a) người lấy viên cuối cùng thắng;

b) người lấy viên cuối cùng thua?
@goi b) Vị trí còn $1$ viên là vị trí thua.
@giai
**1. Câu a.** Vị trí thua là các số chia hết cho $5$. $2027=5\cdot405+2$, người đi trước lấy $2$ viên, sau đó mỗi khi đối phương lấy $x$ viên thì lấy $5-x$ viên.

**2. Câu b.** Vị trí thua là các số chia $5$ dư $1$: từ $1$ viên phải lấy viên cuối; từ $5m+1$ viên lấy $x$ viên thì đối phương lấy $5-x$ viên, còn $5(m-1)+1$. $2027$ chia $5$ dư $2$, người đi trước lấy $1$ viên rồi chơi như trên.
@dap Cả hai trường hợp người đi trước thắng.
@het

@bai 2 | dt | | đối xứng
Hai người lần lượt đặt các quân cờ lên bàn cờ $8\times8$ sao cho không có hai quân nào ăn được nhau (không phân biệt quân của ai). Ai không đặt được thì thua. Ai có chiến lược thắng, nếu các quân đều là

a) quân tượng;

b) quân mã?
@goi Tượng chỉ đi trong một màu, mã luôn đổi màu. Chọn phép đối xứng thích hợp cho mỗi câu.
@giai
**1. Câu a.** Người đi sau luôn đặt quân đối xứng qua đường thẳng chia đôi bàn cờ theo chiều dọc. Hai ô đối xứng cùng hàng, thuộc hai cột có số thứ tự $c$ và $9-c$, khác màu nhau nên hai tượng không ăn nhau. Nếu ô đối xứng $X'$ bị một quân $Y$ khống chế thì quân đối xứng $Y'$ (đã có trên bàn) khống chế $X$, vô lí. Vậy người đi sau luôn đi được.

**2. Câu b.** Người đi sau đặt quân đối xứng qua tâm bàn cờ. Hai ô đối xứng qua tâm cùng màu, mã chỉ ăn ô khác màu, nên hai quân không ăn nhau. Lập luận tiếp như câu a.
@dap Cả hai trường hợp người đi sau thắng.
@het

@bai 3 | dt+ | | đưa về hai đống bằng nhau
Một quân xe đứng trên bàn cờ $8\times8$. Hai người lần lượt đi, mỗi lượt đi quân xe sang phải hoặc lên trên một số ô tuỳ ý (ít nhất một ô). Ai đưa được quân xe đến ô $h8$ thì thắng. Ai có chiến lược thắng, nếu quân xe xuất phát từ ô $a1$? Từ ô $c1$?
@goi Gọi $(x,y)$ là số ô còn phải đi sang phải và lên trên. Vị trí nào là vị trí thua?
@giai
**1. Vị trí thua.** Gọi $x,y$ là khoảng cách còn phải đi sang phải, lên trên. Vị trí thua là $x=y$: từ $x=y$ mọi nước đi đều làm $x\ne y$; từ $x\ne y$ giảm số lớn hơn cho bằng số nhỏ hơn. Vị trí $(0,0)$ thuộc loại $x=y$.

**2. Kết luận.** Ô $a1$ ứng với $(7,7)$: người đi sau thắng. Ô $c1$ ứng với $(5,7)$: người đi trước thắng, nước đầu đi lên $c3$.
@dap Từ $a1$: người đi sau. Từ $c1$: người đi trước.
@het

@bai 4 | dt+ | | số nước đi cố định
Một thanh sô-cô-la có $m\times n$ ô. Hai người lần lượt đi, mỗi lượt chọn một mảnh đang có và bẻ nó theo một đường kẻ thành hai mảnh. Ai không bẻ được nữa thì thua. Với những $m,n$ nào người đi trước thắng?
@goi Sau mỗi lượt số mảnh thay đổi thế nào?
@giai
**1. Đếm số lượt.** Mỗi lượt số mảnh tăng $1$. Lúc đầu có $1$ mảnh, lúc kết thúc có $mn$ mảnh $1\times1$. Vậy trò chơi luôn có đúng $mn-1$ lượt.

**2. Kết luận.** Người đi trước thắng khi $mn-1$ lẻ, tức $mn$ chẵn.
@dap Khi $mn$ chẵn.
@het

@bai 5 | tinh | | ghép cặp bằng domino
Một quân cờ đặt ở ô góc của bảng $n\times n$, $n\ge2$. Hai người lần lượt di chuyển quân cờ sang một ô kề (chung cạnh) chưa từng đi qua; ô góc coi như đã đi qua. Ai không đi được thì thua. Ai có chiến lược thắng?
@goi $n$ chẵn: chia bảng thành các domino. $n$ lẻ: chia phần còn lại sau khi bỏ ô góc.
@giai
**1. $n$ chẵn.** Chia bảng thành các domino. Người đi trước luôn đi sang ô còn lại của domino chứa quân cờ. Sau nước này, các domino hoặc đã đi qua cả hai ô, hoặc chưa đi qua ô nào; đối phương phải đi sang một domino mới, và ô còn lại của domino đó chưa đi qua. Vậy người đi trước luôn đi được.

**2. $n$ lẻ.** Bỏ ô góc, phần còn lại có $n^2-1$ ô, chia được thành domino (hàng đầu còn $n-1$ ô xếp ngang, $n-1$ hàng còn lại xếp dọc). Người đi sau dùng chiến lược như trên.
@dap $n$ chẵn: người đi trước; $n$ lẻ: người đi sau.
@het

@bai 6 | tinh | | tính chẵn lẻ
Trên bảng viết số nguyên dương $n$. Hai người lần lượt đi, mỗi lượt thay số $N$ trên bảng bởi $N-d$, với $d$ là một ước dương của $N$ và $d<N$. Ai không đi được thì thua. Với những $n$ nào người đi trước thắng?
@goi Tính các giá trị nhỏ $n=1,2,3,4,5,6$ rồi đoán.
@giai
**1. Vị trí thua là các số lẻ.** Số $1$ không đi được. Từ số lẻ $N>1$, mọi ước $d$ đều lẻ nên $N-d$ chẵn. Từ số chẵn $N$, chọn $d=1<N$ được số lẻ $N-1$.

**2. Kết luận.** Người đi trước thắng khi và chỉ khi $n$ chẵn.
@dap $n$ chẵn.
@het

@bai 7 | tinh | | ghép cặp theo mod $5$
Trên bảng viết các số $1,2,\dots,25$. Hai người lần lượt xoá, mỗi lượt một số, cho đến khi còn hai số. Nếu tổng hai số còn lại chia hết cho $5$ thì người đi trước thắng, nếu không thì người đi sau thắng. Ai có chiến lược thắng?
@goi Chia các số thành cặp có tổng chia hết cho $5$. Số nào phải bỏ đi trước?
@giai
**1. Ghép cặp.** Trong $1,\dots,25$ mỗi số dư theo mod $5$ có $5$ số. Người đi trước xoá một số chia hết cho $5$. Còn $4$ số dư $0$ chia thành $2$ cặp; $5$ số dư $1$ ghép với $5$ số dư $4$; $5$ số dư $2$ ghép với $5$ số dư $3$. Được $12$ cặp có tổng chia hết cho $5$.

**2. Chơi tiếp.** Mỗi khi đối phương xoá một số thì xoá số cùng cặp. Sau $11$ lần như thế còn một cặp, tổng chia hết cho $5$.
@dap Người đi trước.
@het

@bai 8 | tinh+ | IMO Shortlist 2009, C1 | chẵn lẻ và số nhị phân
Có $2009$ tấm thẻ xếp thành một hàng, mỗi thẻ có một mặt vàng và một mặt đen, ban đầu tất cả ngửa mặt vàng. Hai người đứng cùng một phía của bàn, lần lượt đi. Mỗi lượt chọn $50$ thẻ liên tiếp mà thẻ ngoài cùng bên trái đang ngửa mặt vàng và lật tất cả $50$ thẻ đó. Người cuối cùng đi được là người thắng.

a) Trò chơi có chắc chắn kết thúc hay không?

b) Người đi trước có chiến lược thắng hay không?
@goi a) Coi vàng là $1$, đen là $0$, đọc hàng thẻ thành một số nhị phân.
@goi b) Theo dõi các thẻ ở vị trí $50,100,150,\dots$ tính từ phải sang.
@giai
**1. Câu a.** Coi thẻ vàng là chữ số $1$, thẻ đen là $0$, đọc từ trái sang phải được một số nhị phân. Mỗi lượt, chữ số khác nhau đầu tiên đổi từ $1$ thành $0$ nên số này giảm thực sự. Vậy trò chơi kết thúc.

**2. Câu b.** Đánh số các thẻ từ phải sang trái là $1,2,\dots,2009$. Xét $40$ thẻ có số thứ tự $50,100,\dots,2000$. Trong $50$ thẻ liên tiếp có đúng một thẻ như vậy, nên mỗi lượt số thẻ vàng trong $40$ thẻ này đổi tính chẵn lẻ. Lúc đầu có $40$ thẻ vàng, nên trước mỗi lượt của người đi sau số thẻ vàng này là lẻ, có ít nhất một thẻ vàng ở vị trí $50i$. Người đi sau chọn $50$ thẻ bắt đầu từ thẻ đó sang phải, luôn đi được. Vậy người đi sau thắng.
@dap a) Có; b) Không, người đi sau thắng.
@het

@bai 9 | de | IMO 2018, Bài 4 | chia thành các vòng bốn ô
Một vị trí là một điểm $(x,y)$ với $x,y$ là các số nguyên dương không vượt quá $20$. Ban đầu cả $400$ vị trí đều trống. Amy và Ben lần lượt đặt các viên đá, Amy đi trước. Ở lượt của mình, Amy đặt một viên đá đỏ vào một vị trí trống sao cho khoảng cách giữa hai vị trí có đá đỏ bất kì khác $\sqrt5$. Ben đặt một viên đá xanh vào một vị trí trống bất kì. Trò chơi dừng khi có người không đặt được. Tìm số $K$ lớn nhất sao cho Amy chắc chắn đặt được ít nhất $K$ viên đá đỏ, dù Ben chơi thế nào.
@goi Hai vị trí cách nhau $\sqrt5$ là một nước đi của quân mã.
@goi Chia bảng $4\times4$ thành bốn vòng, mỗi vòng bốn ô đi được bằng nước mã.
@giai
**1. Amy đặt được ít nhất $100$ viên.** Tô các vị trí như bàn cờ. Hai vị trí cách nhau $\sqrt5$ hơn kém nhau $1$ ở một toạ độ, $2$ ở toạ độ kia nên khác màu. Amy chỉ đặt vào $200$ vị trí đen. Sau mỗi lượt của hai người, số vị trí đen trống giảm không quá $2$, nên Amy đi được ít nhất $100$ lượt.

**2. Ben không cho Amy đặt quá $100$ viên.** Chia bảng $20\times20$ thành $25$ bảng $4\times4$, mỗi bảng chia thành bốn vòng ghi cùng chữ cái:
$$\begin{array}{cccc}a&b&c&d\\c&d&a&b\\b&a&d&c\\d&c&b&a\end{array}$$
Bốn ô cùng chữ tạo thành một vòng, hai ô liên tiếp cách nhau $\sqrt5$. Khi Amy đặt đá đỏ vào một ô, Ben đặt đá xanh vào ô đối diện trong vòng (ô không cách ô đó $\sqrt5$). Hai ô còn lại của vòng cách viên đỏ $\sqrt5$ nên Amy không đặt được. Vậy mỗi vòng có không quá một viên đỏ, tổng cộng không quá $\dfrac{400}4=100$ viên.
@dap $K=100$.
@het

@bai 10 | de | USAMO 2004, Bài 4 | ghép cặp trong từng hàng
Alice và Bob chơi trên bảng $6\times6$. Mỗi lượt, người chơi chọn một số hữu tỉ chưa có trên bảng và viết vào một ô trống. Alice đi trước. Khi bảng đầy, ở mỗi hàng tô đen ô chứa số lớn nhất của hàng đó. Alice thắng nếu có thể vẽ một đường từ mép trên xuống mép dưới của bảng mà chỉ đi qua các ô đen (được đi giữa hai ô chung cạnh hoặc chung đỉnh). Ngược lại Bob thắng. Ai có chiến lược thắng?
@goi Bob có thể ép số lớn nhất của một hàng nằm trong ba ô cho trước không?
@goi Chọn cho mỗi hàng ba ô sao cho các ô đen không thể nối thành đường.
@giai
Bob có chiến lược thắng.

**1. Ép ô đen vào ba ô cho trước.** Trong mỗi hàng, Bob chọn tập $S$ gồm ba ô và ghép mỗi ô của $S$ với một ô ngoài $S$. Khi Alice viết vào một ô của $S$, Bob viết vào ô cùng cặp một số nhỏ hơn. Khi Alice viết vào một ô ngoài $S$, Bob viết vào ô cùng cặp một số lớn hơn. Bob luôn đi được vì mỗi hàng có số ô chẵn và Bob đi sau. Khi bảng đầy, trong mỗi cặp ô thuộc $S$ có số lớn hơn, nên số lớn nhất của hàng nằm trong $S$.

**2. Chọn các tập $S$.** Hàng $1$: các cột $1,2,3$. Hàng $2$: các cột $4,5,6$. Hàng $3$: các cột $1,2,6$. Ba hàng còn lại chọn tuỳ ý.

**3. Kiểm tra.** Đường nối phải đi từ ô đen hàng $1$ sang ô đen hàng $2$, chỉ có thể từ cột $3$ sang cột $4$. Ô đen của hàng $3$ thuộc cột $1$, $2$ hoặc $6$, không chung cạnh hay chung đỉnh với ô cột $4$ của hàng $2$. Vậy Alice không vẽ được.
@dap Bob.
@het

@bai 11 | tb | Wythoff | định lý Beatty
Có hai đống sỏi. Hai người lần lượt đi, mỗi lượt lấy một số viên tuỳ ý (ít nhất một) từ một đống, hoặc lấy số viên bằng nhau (ít nhất một) từ cả hai đống. Ai lấy viên cuối cùng thì thắng. Đặt $\varphi=\dfrac{1+\sqrt5}2$. Chứng minh rằng các vị trí thua là $(\lfloor n\varphi\rfloor,\lfloor n\varphi^2\rfloor)$ với $n=0,1,2,\dots$ (không kể thứ tự hai đống).
@goi $\dfrac1\varphi+\dfrac1{\varphi^2}=1$: áp dụng định lý Beatty. Hiệu $\lfloor n\varphi^2\rfloor-\lfloor n\varphi\rfloor$ bằng bao nhiêu?
@goi Từ vị trí $(x,y)$, $x\le y$: xét $x$ thuộc dãy nào.
@giai
**1. Tính chất của hai dãy.** Đặt $a_n=\lfloor n\varphi\rfloor$, $b_n=\lfloor n\varphi^2\rfloor$. Vì $\varphi^2=\varphi+1$ nên $b_n=a_n+n$. Vì $\varphi$ vô tỉ và $\dfrac1\varphi+\dfrac1{\varphi^2}=1$, theo định lý Beatty mỗi số nguyên dương thuộc đúng một trong hai dãy $(a_n)_{n\ge1}$, $(b_n)_{n\ge1}$, và thuộc đúng một lần. Gọi $T$ là tập các vị trí $(a_n,b_n)$, $n\ge0$.

**2. Từ $T$ không đi được vào $T$.** Xuất phát từ $(a_n,b_n)$, $n\ge1$. Nếu lấy từ một đống thì đống kia giữ nguyên, mà mỗi số chỉ thuộc một cặp của $T$ nên vị trí mới không thuộc $T$. Nếu lấy số viên bằng nhau từ hai đống thì hiệu hai đống vẫn bằng $n$, chỉ cặp $(a_n,b_n)$ có hiệu $n$, nên vị trí mới không thuộc $T$.

**3. Từ ngoài $T$ đi được vào $T$.** Xét $(x,y)\notin T$, $x\le y$.

- $x=0$ hoặc $x=y$: lấy hết, về $(0,0)$.
- $x=b_n$, $n\ge1$: $y\ge b_n>a_n$, lấy bớt ở đống $y$ để còn $a_n$.
- $x=a_n$, $n\ge1$, $y>b_n$: lấy bớt ở đống $y$ để còn $b_n$.
- $x=a_n$, $n\ge1$, $x<y<b_n$: đặt $m=y-x$, $0<m<n$. Vì $\varphi>1$ nên $a_m<a_n$. Lấy $a_n-a_m$ viên từ mỗi đống, còn $(a_m,a_m+m)=(a_m,b_m)$.

**4. Kết luận.** $(0,0)\in T$ là vị trí thua, nên $T$ là tập các vị trí thua.
@het

@bai 12 | tb | USAMO 1999, Bài 5 | tạo cặp ô không ai muốn đi
Cho dải $1\times2000$ ô. Hai người lần lượt viết chữ S hoặc chữ O vào một ô trống. Người đầu tiên tạo được ba ô liên tiếp đọc là SOS thì thắng. Nếu đầy các ô mà không có SOS thì hoà. Chứng minh rằng người đi sau có chiến lược thắng.
@goi Ô nào mà viết chữ gì vào cũng cho đối phương thắng ngay?
@goi Khi đến lượt người đi sau, số ô trống là chẵn hay lẻ?
@giai
Gọi ô trống là *xấu* nếu viết S hay O vào đó đều cho đối phương tạo được SOS ngay ở nước sau.

**1. Ô xấu.** Xét lúc không ai có thể tạo SOS ngay bằng một nước. Ô trống $X$ là xấu khi và chỉ khi nó là một trong hai ô trống của nhóm bốn ô liên tiếp dạng S _ _ S.

Thật vậy, viết O vào $X$ mà đối phương thắng ngay thì một ô cạnh $X$ là S, ô cạnh kia trống; chẳng hạn ô bên trái là S, ô bên phải trống. Viết S vào $X$ mà đối phương thắng ngay thì $X$ là đầu của một bộ ba SOS: bộ ba sang trái có ô giữa là S nên không được, bộ ba sang phải có ô giữa đang trống nên ô thứ ba phải là S. Vậy có S $X$ _ S. Chiều ngược lại hiển nhiên.

Mỗi ô xấu thuộc đúng một nhóm như thế, nên số ô xấu là số chẵn.

**2. Người đi sau không bao giờ thua.** Đến lượt người đi sau, số ô đã viết là lẻ nên số ô trống là lẻ. Nếu có thể tạo SOS ngay thì tạo và thắng. Nếu không, vì số ô xấu chẵn nên có ô trống không xấu; viết vào đó một chữ thích hợp thì đối phương không thắng ngay được.

**3. Tạo một nhóm S _ _ S.** Ở lượt đầu, người đi sau viết S vào một ô $p$ sao cho ô này cách hai đầu dải và cách chữ của người đi trước ít nhất $6$ ô. Sau nước thứ hai của người đi trước, ít nhất một phía của $p$ còn trống $5$ ô liền, chẳng hạn bên phải. Nếu tạo được SOS ngay thì người đi sau thắng. Nếu không, viết S vào ô $p+3$. Các ô $p+1,p+2,p+4,p+5$ đang trống nên chữ S mới không giúp đối phương tạo SOS ngay; các cách tạo SOS khác thì người đi sau cũng đã có, mà điều đó không xảy ra. Vậy có nhóm S _ _ S và đối phương chưa thắng ngay được.

**4. Kết thúc.** Từ đó người đi sau chơi như bước 2. Người đi sau không bao giờ viết vào ô xấu. Nhóm S _ _ S tồn tại nên trò chơi không thể hoà khi chưa có ai viết vào ô xấu. Khi chỉ còn ô xấu, số ô trống chẵn nên đến lượt người đi trước, người này phải viết vào ô xấu và người đi sau tạo được SOS.
@het

@bai 13 | tb+ | IMO 2010, Bài 5 | thuật toán tăng rất nhanh
Có sáu hộp $B_1,B_2,\dots,B_6$, mỗi hộp ban đầu có đúng một đồng xu. Được thực hiện hai loại thao tác:

- *Loại 1:* chọn hộp $B_j$ khác rỗng, $1\le j\le5$, lấy một đồng xu ra khỏi $B_j$ và thêm hai đồng xu vào $B_{j+1}$.
- *Loại 2:* chọn hộp $B_k$ khác rỗng, $1\le k\le4$, lấy một đồng xu ra khỏi $B_k$ và đổi chỗ hai hộp $B_{k+1}$, $B_{k+2}$ (có thể rỗng).

Hỏi có dãy hữu hạn thao tác để năm hộp $B_1,\dots,B_5$ rỗng và hộp $B_6$ có đúng $2010^{2010^{2010}}$ đồng xu hay không?
@goi Từ ba hộp $(a,0,0)$ làm được $(0,2^a,0)$.
@goi Từ bốn hộp $(a,0,0,0)$ làm được $(0,P_a,0,0)$ với $P_1=2$, $P_{n+1}=2^{P_n}$.
@goi Khi có dư quá nhiều, dùng loại 2 với hai hộp rỗng để bớt đi.
@giai
Kí hiệu $(a_1,\dots,a_n)\to(a_1',\dots,a_n')$ nếu làm được từ trạng thái đầu đến trạng thái sau trên các hộp liên tiếp đang xét. Đặt $A=2010^{2010^{2010}}$.

**1. $(a,0,0)\to(0,2^a,0)$ với $a\ge1$.** Chứng minh $(a,0,0)\to(a-k,2^k,0)$ với $1\le k\le a$. $k=1$: thao tác loại 1 ở hộp đầu. Từ $(a-k,2^k,0)$, làm loại 1 ở hộp giữa $2^k$ lần được $(a-k,0,2^{k+1})$, rồi loại 2 ở hộp đầu được $(a-k-1,2^{k+1},0)$.

**2. $(a,0,0,0)\to(0,P_a,0,0)$ với $P_1=2$, $P_{n+1}=2^{P_n}$.** Chứng minh $(a,0,0,0)\to(a-k,P_k,0,0)$. $k=1$: loại 1. Từ $(a-k,P_k,0,0)$, dùng bước 1 cho ba hộp cuối được $(a-k,0,P_{k+1},0)$, rồi loại 2 ở hộp đầu được $(a-k-1,P_{k+1},0,0)$.

**3. Áp dụng.**
$$(1,1,1,1,1,1)\to(1,1,1,1,0,3)\to(1,1,1,0,3,0)\to(1,1,0,3,0,0)\to(1,0,3,0,0,0)\to(0,3,0,0,0,0),$$
bước đầu dùng loại 1 ở $B_5$, các bước sau dùng loại 2 ở $B_4,B_3,B_2,B_1$. Tiếp theo dùng bước 2:
$$(0,3,0,0,0,0)\to(0,0,P_3,0,0,0)=(0,0,16,0,0,0)\to(0,0,0,P_{16},0,0).$$

**4. So sánh.** $P_4=2^{16}$, $P_6=2^{2^{P_4}}$. Vì $2010<2^{11}$ nên
$$A<2^{11\cdot2010^{2010}}<2^{2010^{2011}}<2^{2^{11\cdot2011}}<2^{2^{2^{15}}}<P_6<P_{16}.$$

**5. Điều chỉnh.** $A$ chia hết cho $4$. Ở trạng thái $(0,0,0,P_{16},0,0)$, mỗi thao tác loại 2 ở $B_4$ bớt một đồng xu và đổi chỗ hai hộp rỗng. Làm đến khi còn $(0,0,0,\frac A4,0,0)$. Sau đó dùng loại 1 ở $B_4$ đến khi hết, được $(0,0,0,0,\frac A2,0)$, rồi loại 1 ở $B_5$ đến khi hết, được $(0,0,0,0,0,A)$.
@dap Có.
@het
