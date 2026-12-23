# Tô màu và phủ hình

## Lý thuyết

Trong chương này, lát (phủ kín) một bảng nghĩa là xếp các quân lên bảng sao cho mỗi ô nằm dưới đúng một quân. Quân được xoay và lật. Tên các quân hay gặp, từ trái sang: domino, chữ L ba ô, chữ T, chữ L bốn ô, hình vuông.

@hinh quan4

::: dl [Nguyên tắc]
Tô các ô của bảng bằng vài màu sao cho mỗi quân, đặt ở đâu cũng vậy, phủ một số ô màu $c$ thuộc một tập nhỏ biết trước. Đếm số ô màu $c$ bằng hai cách: theo bảng và theo quân. Nếu hai kết quả mâu thuẫn thì không lát được.

Tổng quát hơn, gán cho mỗi ô một số sao cho tổng các số dưới một quân luôn bằng $0$, hoặc luôn có một tính chất nào đó.
:::

Vài cách tô nên thử:

- Tô như bàn cờ: ô $(i,j)$ theo tính chẵn lẻ của $i+j$. Hợp với domino, chữ T.
- Tô theo hàng hoặc theo cột: hợp với chữ L bốn ô, hình vuông $2\times2$ và $3\times3$.
- Tô chéo $k$ màu: ô $(i,j)$ theo $i+j$ mod $k$. Hợp với thanh $1\times k$.
- Tô chéo theo cả $i+j$ và $i-j$: tìm vị trí ô trống.
- Đánh dấu các ô thưa, mỗi quân phủ nhiều nhất một ô được đánh dấu: chặn dưới số quân.

::: dl [Lát bằng thanh $1\times k$]
Bảng $m\times n$ lát được bằng các thanh $1\times k$ khi và chỉ khi $k\mid m$ hoặc $k\mid n$.
:::

::: cm
*Đủ.* Hiển nhiên, xếp các thanh song song.

*Cần.* Đánh số hàng $0,\dots,m-1$, cột $0,\dots,n-1$ và tô ô $(i,j)$ màu $i+j$ mod $k$. Mỗi thanh phủ mỗi màu đúng một ô, nên $k$ màu có số ô bằng nhau.

Viết $m=qk+r$, $n=sk+t$ với $0\le r,t<k$. Giả sử $r,t>0$, có thể coi $r\le t$. Bỏ đi $qk$ hàng đầu, rồi bỏ $sk$ cột đầu của phần còn lại: mỗi phần bỏ đi có $k$ màu với số ô bằng nhau. Vậy bảng $r\times t$ còn lại cũng có $k$ màu với số ô bằng nhau, tức mỗi màu có $\dfrac{rt}k$ ô. Trong bảng này mỗi hàng có $t<k$ ô liên tiếp nên mỗi màu xuất hiện không quá một lần trong một hàng; hàng thứ $i$ ($0\le i<r$) có ô thứ $r-1-i$ (nhỏ hơn $t$) mang màu $r-1$. Vậy màu $r-1$ có đúng $r$ ô: $\dfrac{rt}k=r$, $t=k$, vô lí. Do đó $r=0$ hoặc $t=0$.
:::

## Ví dụ

::: vd
Bỏ hai ô ở hai góc đối diện của bàn cờ $8\times8$. Phần còn lại có lát được bằng $31$ quân domino hay không?
:::
::: lg
**1. Tô màu.** Tô như bàn cờ. Hai góc đối diện cùng màu, chẳng hạn trắng, nên còn $32$ ô đen và $30$ ô trắng.

**2. Kết luận.** Mỗi domino phủ một ô đen, một ô trắng. $31$ quân phủ $31$ ô đen, mâu thuẫn. Không lát được.
:::

::: vd
Cho $n\ge1$. Bỏ một ô bất kì của bảng $2^n\times2^n$. Chứng minh rằng phần còn lại lát được bằng các quân chữ L ba ô.
:::
::: lg
**1. Quy nạp theo $n$.** $n=1$: bảng $2\times2$ bỏ một ô chính là một quân chữ L.

**2. Bước quy nạp.** Chia bảng $2^{n+1}\times2^{n+1}$ thành bốn bảng $2^n\times2^n$. Ô bị bỏ nằm ở một trong bốn bảng. Đặt một quân chữ L ở giữa, phủ ba ô ở tâm thuộc ba bảng còn lại. Khi đó mỗi bảng nhỏ đều thiếu đúng một ô, theo giả thiết quy nạp lát được.

@@chuL8
:::

::: vd
Lát bàn cờ $8\times8$ bằng $21$ thanh $1\times3$ và một ô vuông $1\times1$. Tìm tất cả các vị trí có thể của ô vuông $1\times1$.
:::
::: lg
Đánh số hàng và cột từ $0$ đến $7$. Trong $0,\dots,7$ có $3$ số chia $3$ dư $0$, $3$ số dư $1$, $2$ số dư $2$.

**1. Tô theo $i+j$ mod $3$.** Mỗi thanh phủ mỗi màu một ô. Số ô màu $0$ là $3\cdot3+3\cdot2+2\cdot3=21$, màu $1$ là $3\cdot3+3\cdot3+2\cdot2=22$, màu $2$ là $3\cdot2+2\cdot3+3\cdot3=21$. Vậy ô vuông nằm ở ô có $i+j\equiv1\pmod3$.

**2. Lấy đối xứng.** Lật bảng, tức thay $i$ bởi $7-i$, lập luận trên cho $7-i+j\equiv1$, tức $i\equiv j\pmod3$. Kết hợp với bước 1: $2i\equiv1$ nên $i\equiv j\equiv2\pmod3$.

**3. Kết luận.** Ô vuông chỉ có thể ở $(2,2)$, $(2,5)$, $(5,2)$, $(5,5)$. Hình bên lát được với ô $(2,2)$, ba vị trí còn lại có được bằng cách xoay bảng.

@@thanh13
:::

::: vd
Mỗi điểm của mặt phẳng được tô bởi một trong ba màu. Chứng minh rằng có hai điểm cùng màu cách nhau đúng $1$.
:::
::: lg
Giả sử không có hai điểm như vậy.

**1. Hình thoi.** Lấy hai tam giác đều cạnh $1$ chung cạnh $BC$ là $ABC$ và $DBC$. $A,B,C$ đôi một khác màu, $D$ khác màu $B$ và $C$ nên $D$ cùng màu với $A$, $AD=\sqrt3$. Vậy hai điểm cách nhau $\sqrt3$ luôn cùng màu.

@@moser

**2. Mâu thuẫn.** Lấy $D,G$ cùng cách $A$ một khoảng $\sqrt3$ và $DG=1$ (tồn tại vì $1<2\sqrt3$). $D$ và $G$ cùng màu với $A$ nên cùng màu với nhau, mà $DG=1$, vô lí.
:::


@bai 1 | dt | | chữ T
Bảng $10\times10$ có lát được bằng $25$ quân chữ T hay không?
@goi Tô như bàn cờ. Mỗi chữ T phủ mấy ô đen?
@giai
**1. Tô màu.** Tô như bàn cờ, có $50$ ô đen. Mỗi quân chữ T phủ $1$ hoặc $3$ ô đen, luôn là số lẻ.

**2. Kết luận.** $25$ số lẻ có tổng là số lẻ, không bằng $50$. Không lát được.
@dap Không.
@het

@bai 2 | dt | | chữ T và hình vuông
Bàn cờ $8\times8$ có lát được bằng $15$ quân chữ T và một quân vuông $2\times2$ hay không?
@goi Quân vuông phủ mấy ô đen?
@giai
**1. Tô màu.** Tô như bàn cờ. Mỗi chữ T phủ một số lẻ ô đen, quân vuông phủ $2$ ô đen.

**2. Kết luận.** Tổng số ô đen là tổng của $15$ số lẻ và $2$, là số lẻ, trong khi bàn cờ có $32$ ô đen. Không lát được.
@dap Không.
@het

@bai 3 | dt+ | | quân mã
Quân mã xuất phát từ một góc của bàn cờ $8\times8$. Có thể đi qua mỗi ô đúng một lần và dừng ở góc đối diện hay không?
@goi Mỗi nước đi ô của mã đổi màu.
@giai
**1. Đếm số nước đi.** Đi qua $64$ ô, mỗi ô một lần, cần $63$ nước. Mỗi nước mã chuyển sang ô khác màu, nên sau $63$ nước ô cuối khác màu ô đầu.

**2. Kết luận.** Hai góc đối diện cùng màu, mâu thuẫn. Không đi được.
@dap Không.
@het

@bai 4 | tinh | | đường cắt
Bảng $6\times6$ được lát bằng $18$ quân domino. Chứng minh rằng luôn có một đường thẳng chia bảng thành hai phần theo cạnh ô mà không cắt qua quân domino nào.
@goi Có bao nhiêu đường như vậy? Nếu một đường cắt domino thì nó cắt số chẵn hay lẻ quân?
@giai
**1. Mỗi đường cắt một số chẵn quân.** Có $5$ đường ngang và $5$ đường dọc nằm bên trong bảng. Xét một đường, phần bảng ở một phía có $6k$ ô, là số chẵn. Các domino nằm trọn trong phần này phủ một số chẵn ô, mỗi domino bị cắt phủ đúng một ô của phần này, nên số domino bị cắt là số chẵn.

**2. Đếm domino bị cắt.** Giả sử mọi đường đều cắt domino thì mỗi đường cắt ít nhất $2$ quân. Mỗi domino bị cắt bởi nhiều nhất một đường, nên có ít nhất $10\cdot2=20>18$ domino, vô lí.
@het

@bai 5 | tinh | | tô theo cột
Lát bảng $23\times23$ bằng các hình vuông $1\times1$, $2\times2$, $3\times3$. Hỏi phải dùng ít nhất bao nhiêu hình vuông $1\times1$?
@goi Tô các cột xen kẽ đen trắng rồi xét hiệu số ô đen và số ô trắng.
@giai
**1. Phải dùng ít nhất một.** Tô các cột xen kẽ đen, trắng, đen, …, đen: có $12$ cột đen, $11$ cột trắng, số ô đen nhiều hơn số ô trắng $23$ ô. Hình vuông $2\times2$ phủ số ô đen bằng số ô trắng; hình vuông $3\times3$ phủ số ô đen hơn kém số ô trắng $3$ ô. Nếu không dùng hình $1\times1$ thì $23$ chia hết cho $3$, vô lí.

**2. Dùng một là đủ.** Đặt hình $1\times1$ ở tâm, phần còn lại chia thành bốn hình chữ nhật $11\times12$ xếp kiểu chong chóng. Mỗi hình $11\times12$ chia thành $9\times12$ (lát bằng $3\times3$) và $2\times12$ (lát bằng $2\times2$).
@dap Một hình.
@het

@bai 6 | tinh | | chữ L bốn ô
Bảng $m\times n$ lát được bằng các quân chữ L bốn ô. Chứng minh rằng $mn$ chia hết cho $8$.
@goi $mn$ chia hết cho $4$ nên có một cạnh chẵn. Tô theo hàng.
@giai
**1. Tô màu.** Số ô $mn=4q$ với $q$ là số quân. Một trong hai cạnh là số chẵn, chẳng hạn $m$ là số hàng. Tô các hàng xen kẽ đen trắng, có $\dfrac{mn}2=2q$ ô đen.

**2. Mỗi quân phủ số lẻ ô đen.** Quân chữ L gồm ba ô thẳng hàng và một ô kề ở đầu. Nếu ba ô thẳng nằm ngang thì ô còn lại ở hàng bên cạnh: phủ $3$ và $1$. Nếu ba ô thẳng nằm dọc thì chúng gồm hai ô một màu, một ô màu kia ở giữa; ô còn lại cùng hàng với một ô ở đầu nên cùng màu với hai ô đầu: phủ $3$ và $1$.

**3. Kết luận.** $q$ số lẻ có tổng $2q$ là số chẵn, nên $q$ chẵn, $mn=4q$ chia hết cho $8$.
@het

@bai 7 | tinh+ | | vị trí ô vuông
Bảng $7\times7$ được lát bằng $16$ thanh $1\times3$ và một ô vuông $1\times1$. Tìm tất cả các vị trí có thể của ô vuông $1\times1$.
@goi Tô theo $i+j$ và $i-j$ mod $3$ như trong ví dụ.
@giai
Đánh số hàng và cột từ $0$ đến $6$: có $3$ số chia $3$ dư $0$, $2$ số dư $1$, $2$ số dư $2$.

**1. Tô theo $i+j$ mod $3$.** Màu $0$ có $3\cdot3+2\cdot2+2\cdot2=17$ ô, hai màu kia mỗi màu $16$ ô. Mỗi thanh phủ mỗi màu một ô, nên ô vuông ở ô có $i+j\equiv0$.

**2. Tô theo $i-j$ mod $3$.** Màu $0$ cũng có $17$ ô, nên $i-j\equiv0$. Vậy $2i\equiv0$, $i\equiv j\equiv0\pmod3$, tức $i,j\in\{0,3,6\}$: bốn góc, bốn trung điểm cạnh và tâm.

**3. Cách lát.** Xoay bảng thì chỉ cần xét ba vị trí.

- Góc $(0,0)$ hoặc trung điểm cạnh $(0,3)$: hàng $0$ còn lại một đoạn $6$ ô hoặc hai đoạn $3$ ô, lát bằng thanh ngang; sáu hàng còn lại lát bằng thanh dọc.
- Tâm $(3,3)$: phần còn lại chia thành bốn hình chữ nhật $3\times4$ xếp kiểu chong chóng, mỗi hình lát được.
@dap Bốn góc, bốn ô giữa cạnh và ô tâm.
@het

@bai 8 | tinh+ | | đánh dấu ô
Tô đen một số ô của bảng $8\times8$ sao cho mỗi quân chữ L ba ô, đặt ở đâu trên bảng cũng vậy, đều phủ ít nhất một ô đen. Hỏi phải tô ít nhất bao nhiêu ô?
@goi Trong mỗi hình vuông $2\times2$ phải có ít nhất mấy ô đen?
@giai
**1. Chặn dưới.** Nếu một hình vuông $2\times2$ có không quá một ô đen thì ba ô còn lại tạo thành chữ L không có ô đen. Vậy mỗi hình vuông $2\times2$ có ít nhất $2$ ô đen. Chia bảng thành $16$ hình vuông $2\times2$ rời nhau, cần ít nhất $32$ ô.

**2. Ví dụ.** Tô đen các hàng chẵn, được $32$ ô. Mỗi chữ L nằm trên hai hàng liên tiếp nên có ô thuộc hàng chẵn.
@dap $32$ ô.
@het

@bai 9 | de | Gomory | đường đi khép kín
Bỏ một ô đen và một ô trắng bất kì của bàn cờ $8\times8$. Chứng minh rằng phần còn lại lát được bằng $31$ quân domino.
@goi Vẽ một đường gấp khúc khép kín đi qua mọi ô, mỗi ô đúng một lần, hai ô liên tiếp kề nhau.
@giai
**1. Vẽ đường khép kín.** Có một vòng khép kín qua cả $64$ ô, hai ô liên tiếp trên vòng có chung cạnh, như hình vẽ.

@@vong88

**2. Cắt vòng.** Các ô trên vòng xen kẽ đen trắng. Bỏ một ô đen và một ô trắng thì vòng tách thành hai đoạn (một đoạn có thể rỗng). Mỗi đoạn nằm giữa hai ô khác màu nên có số ô chẵn.

**3. Kết luận.** Mỗi đoạn có số ô chẵn được chia dần thành các cặp ô liên tiếp, mỗi cặp là một quân domino.
@het

@bai 10 | de | IMO 1983, Bài 4 | tô các cạnh
Cho tam giác đều $ABC$. Gọi $\mathcal E$ là tập tất cả các điểm thuộc ba đoạn $AB$, $BC$, $CA$ (kể cả $A,B,C$). Với mọi cách chia $\mathcal E$ thành hai tập con rời nhau, có phải luôn có ít nhất một tập chứa ba đỉnh của một tam giác vuông hay không?
@goi Lấy $P\in BC$, $Q\in CA$, $R\in AB$ chia các cạnh theo tỉ số $1:2$ sao cho $PQ\perp CA$, $RP\perp BC$, $QR\perp AB$.
@goi Trong $P,Q,R$ có hai điểm cùng màu, chẳng hạn $P,Q$. Khi đó các điểm khác trên $CA$ có màu gì?
@giai
Tô hai tập con bằng hai màu. Giả sử không có tam giác vuông nào có ba đỉnh cùng màu. Coi cạnh tam giác bằng $3$.

**1. Ba điểm đặc biệt.** Lấy $P\in BC$, $Q\in CA$, $R\in AB$ với $BP=CQ=AR=1$. Tam giác $CPQ$ có $CP=2$, $CQ=1$, $\angle C=60^\circ$ nên $PQ\perp CA$. Tương tự $QR\perp AB$, $RP\perp BC$.

**2. Hai điểm cùng màu.** Trong $P,Q,R$ có hai điểm cùng màu. Do tính đối xứng, coi $P,Q$ cùng màu đỏ. Nếu có điểm $X\ne Q$ trên $CA$ màu đỏ thì tam giác $PQX$ vuông tại $Q$ và có ba đỉnh đỏ, vô lí. Vậy mọi điểm của $CA$ khác $Q$ đều màu xanh.

**3. Màu của $B$ và $R$.** Hình chiếu của $B$ trên $CA$ là trung điểm $M$ của $CA$, khác $Q$, nên $M$ xanh. $C$ xanh, tam giác $BMC$ vuông tại $M$ nên $B$ đỏ. Hình chiếu $N$ của $R$ trên $CA$ có $AN=\dfrac12$, $CN=\dfrac52\ne CQ$, nên $N$ xanh; tam giác $RNC$ vuông tại $N$ nên $R$ đỏ.

**4. Mâu thuẫn.** $R,P,B$ đều đỏ và tam giác $RPB$ vuông tại $P$, vô lí.
@dap Luôn có.
@het

@bai 11 | de+ | IMO Shortlist 2002, C2 | phủ các ô đen
Cho $n$ là số nguyên dương lẻ. Tô bảng $n\times n$ xen kẽ đen trắng sao cho bốn góc màu đen. Với những $n$ nào có thể phủ tất cả các ô đen bằng các quân chữ L ba ô không chồng lên nhau? Khi phủ được, số quân ít nhất là bao nhiêu?
@goi Đánh dấu các ô đen ở hàng lẻ, cột lẻ. Mỗi quân phủ nhiều nhất mấy ô được đánh dấu?
@goi Với $n=7$ phải dùng ít nhất $16$ quân trên $49$ ô. Từ $n$ lên $n+2$ chỉ cần thêm $n+2$ quân.
@giai
Đánh số hàng và cột từ $1$ đến $n$. Ô đen là ô có $i+j$ chẵn.

**1. Chặn dưới.** Có $\left(\dfrac{n+1}2\right)^2$ ô có $i,j$ đều lẻ, chúng đều đen. Hai ô bất kì của một quân chữ L nằm trong một hình vuông $2\times2$, mà mỗi hình vuông $2\times2$ chỉ có một ô như thế. Vậy cần ít nhất $\left(\dfrac{n+1}2\right)^2$ quân, chiếm $\dfrac34(n+1)^2$ ô.

**2. Loại $n$ nhỏ.** $\dfrac34(n+1)^2\le n^2$ cho $n^2-6n-3\ge0$, $n\ge7$. Vậy $n=1,3,5$ không được.

**3. Trường hợp $n=7$.** Dùng $16$ quân như hình bên.

@@phuL7

**4. Từ $n$ lên $n+2$.** Thêm hai hàng và hai cột. Phần thêm vào được phủ như hình dưới (vẽ cho $n=7$): các hình vuông $2\times2$ có hai ô đen chéo nhau, một quân phủ được cả hai; hai hình chữ nhật $2\times3$ mỗi hình dùng hai quân. Số quân thêm là $\dfrac{n-3}2+\dfrac{n-1}2+4=n+2$, và $\dfrac{(n+1)^2}4+n+2=\dfrac{(n+3)^2}4$.

@@phuL-them

**5. Kết luận.** Phủ được khi và chỉ khi $n\ge7$, số quân ít nhất là $\dfrac{(n+1)^2}4$.
@dap $n\ge7$ lẻ; ít nhất $\dfrac{(n+1)^2}4$ quân.
@het

@bai 12 | tb | | trọng số phức
Cho $a,b,m,n$ là các số nguyên dương. Bảng $m$ hàng, $n$ cột được lát bằng các thanh nằm ngang $1\times a$ và các thanh thẳng đứng $b\times1$ (không được xoay). Chứng minh rằng $a\mid n$ hoặc $b\mid m$.
@goi Gán cho ô $(i,j)$ số $\zeta^i\omega^j$ với $\omega,\zeta$ là các căn của đơn vị thích hợp.
@giai
Trường hợp $a=1$ hoặc $b=1$ hiển nhiên. Xét $a,b\ge2$, đánh số hàng $0,\dots,m-1$, cột $0,\dots,n-1$.

**1. Gán trọng số.** Lấy $\omega=\cos\dfrac{2\pi}a+i\sin\dfrac{2\pi}a$, $\zeta=\cos\dfrac{2\pi}b+i\sin\dfrac{2\pi}b$. Gán cho ô ở hàng $p$, cột $q$ số $\zeta^p\omega^q$.

**2. Tổng dưới mỗi thanh bằng $0$.** Thanh ngang: $\zeta^p\omega^q(1+\omega+\dots+\omega^{a-1})=0$. Thanh đứng: $\zeta^p\omega^q(1+\zeta+\dots+\zeta^{b-1})=0$.

**3. Tổng cả bảng.** Vậy tổng tất cả các số bằng $0$:
$$\left(\sum_{p=0}^{m-1}\zeta^p\right)\left(\sum_{q=0}^{n-1}\omega^q\right)=\frac{\zeta^m-1}{\zeta-1}\cdot\frac{\omega^n-1}{\omega-1}=0.$$
Do đó $\zeta^m=1$ hoặc $\omega^n=1$, tức $b\mid m$ hoặc $a\mid n$.
@het

@bai 13 | kho | IMO 2004, Bài 3 | ghép cặp quân
Gọi hình sáu ô ở bên trái hình vẽ là một cái móc (được xoay và lật). Tìm tất cả các bảng $m\times n$ lát được bằng các móc.

@@moc
@goi Ô trống bên trong một cái móc phải do móc nào phủ? Ghép các móc thành cặp.
@goi Chỉ có hai cách ghép, mỗi cách được một hình $12$ ô. Suy ra $12\mid mn$.
@goi Chứng minh một cạnh chia hết cho $4$: ghi $1$ vào ô có đúng một toạ độ chia hết cho $4$, ghi $2$ vào ô có cả hai toạ độ chia hết cho $4$.
@giai
**1. Ghép cặp.** Đặt móc $A$ gồm các ô $(0,0),(0,1),(0,2),(1,0),(1,2),(2,0)$ (hàng, cột). Ô trống bên trong $(1,1)$ chỉ còn thông ra ngoài qua ô $(2,1)$, nên nó là ô đầu mút của một móc $B$ chứa cả $(2,1)$. Có ba cách đặt $B$ không chồng lên $A$:

- $B$ gồm $(1,1),(2,1),(2,2),(2,3),(1,3),(0,3)$: $A\cup B$ là hình chữ nhật $3\times4$, gọi là loại I.
- $B$ gồm $(1,1),(2,1),(3,1),(3,0),(3,-1),(2,-1)$: $A\cup B$ là hình bậc thang ở bên phải hình vẽ, gọi là loại II.
- $B$ gồm $(1,1),(2,1),(3,1),(3,2),(3,3),(2,3)$: khi đó ô $(2,2)$ bị vây kín bốn phía, không phủ được.

Trong hai cách đầu, ô trong của $B$ do $A$ phủ, nên các móc chia thành từng cặp. Vậy lát bằng móc cũng là lát bằng các hình loại I, loại II, và $12\mid mn$.

**2. Một cạnh chia hết cho $4$.** Giả sử $4\nmid m$, $4\nmid n$. Vì $4\mid mn$ nên $m,n$ đều chẵn, $8\nmid mn$, số hình $12$ ô là $\dfrac{mn}{12}$ lẻ. Đánh số hàng $1,\dots,m$, cột $1,\dots,n$; ghi vào ô $(i,j)$ số $1$ nếu đúng một trong $i,j$ chia hết cho $4$, số $2$ nếu cả hai chia hết cho $4$, số $0$ trong trường hợp còn lại. Tổng các số bằng $n\left\lfloor\dfrac m4\right\rfloor+m\left\lfloor\dfrac n4\right\rfloor$, là số chẵn.

Hình loại I luôn phủ các số có tổng $3$ hoặc $7$: bốn cột (hoặc hàng) liên tiếp có đúng một chỉ số chia hết cho $4$, góp $3$; ba hàng liên tiếp góp $0$ hoặc $4$. Hình loại II nằm trên bốn hàng liên tiếp, mỗi hàng $3$ ô, và trên bốn cột liên tiếp có $2,4,4,2$ ô (hoặc ngược lại); đúng một hàng và một cột có chỉ số chia hết cho $4$ nên tổng bằng $3+2$ hoặc $3+4$. Vậy mỗi hình phủ các số có tổng lẻ, tổng của một số lẻ hình là số lẻ, mâu thuẫn.

**3. Cạnh $1,2,5$ không được.** Cạnh $1$ và $2$ không đặt nổi hình nào vì mọi hình đều rộng và cao ít nhất $3$ ô. Xét cạnh có $5$ ô, đặt nó là cột đầu tiên. Một hình chạm cột này theo đoạn dài $3$ hoặc $4$ (loại I), $2$ hoặc $3$ (loại II). Tổng bằng $5$ nên có đúng hai hình, chạm theo các đoạn dài $2$ và $3$. Hình chạm theo đoạn $2$ là loại II: nó chiếm hai ô ở đầu cột thứ nhất, và ở cột thứ hai chiếm bốn ô liên tiếp. Hình kia chiếm ba ô còn lại của cột thứ nhất và cả ba ô kề ở cột thứ hai (mọi hình chạm theo đoạn $3$ đều như vậy), nên hai hình chồng lên nhau, vô lí.

**4. Cách lát.** Nếu $3\mid m$ và $4\mid n$ (hoặc ngược lại) thì lát bằng hình $3\times4$. Còn lại, giả sử $12\mid m$ và $n\notin\{1,2,5\}$: khi đó $n=3x+4y$ với $x,y\ge0$ (vì $n=3$, $4$, và mọi $n\ge6$ đều viết được), chia bảng thành các dải $m\times3$ và $m\times4$, mỗi dải lát được bằng hình $3\times4$.

**5. Kết luận.** Từ $12\mid mn$ và bước 2, một cạnh chia hết cho $4$, một cạnh chia hết cho $3$. Kết hợp bước 3 được đáp số.
@dap $m,n$ thoả một trong hai điều kiện: một cạnh chia hết cho $3$ và cạnh kia chia hết cho $4$; hoặc một cạnh chia hết cho $12$ và cạnh kia khác $1,2,5$.
@het
