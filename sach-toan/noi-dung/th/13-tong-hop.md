# Bài tập tổng hợp

## Hướng dẫn

Các bài dưới đây không xếp theo phương pháp. Trước khi xem gợi ý nên làm đủ các bước sau.

1. Thử với $n$ nhỏ, ghi lại kết quả thành bảng.
2. Viết rõ cái gì không đổi, cái gì chỉ tăng hoặc chỉ giảm, cái gì là lớn nhất hoặc nhỏ nhất.
3. Với bài hỏi "tìm số lớn nhất, nhỏ nhất", tìm ví dụ trước rồi mới tìm chặn.
4. Với bài hỏi "có tồn tại hay không", thử dựng trước; nếu dựng mãi không được thì chỗ vướng thường chính là ý chứng minh không tồn tại.

@bai 1 | tinh | | tổng không phụ thuộc cách làm
Có một đống gồm $n\ge2$ viên sỏi. Mỗi bước chọn một đống có ít nhất hai viên, chia thành hai đống gồm $a$ và $b$ viên ($a,b\ge1$) rồi viết số $ab$ lên bảng. Làm đến khi mỗi đống chỉ còn một viên. Chứng minh rằng tổng các số trên bảng không phụ thuộc cách chia và tính tổng đó.
@goi Thử $n=2,3,4$. Coi mỗi hai viên cùng đống được nối bằng một sợi dây.
@giai
**1. Tìm bất biến.** Gọi $S$ là tổng các số trên bảng, $T$ là số cặp viên sỏi đang ở cùng một đống. Khi chia đống $a+b$ viên thành $a$ và $b$ viên, $T$ giảm đúng $ab$, còn $S$ tăng $ab$. Vậy $S+T$ không đổi.

**2. Kết luận.** Lúc đầu $S=0$, $T=\dbinom n2$. Lúc cuối $T=0$, nên $S=\dbinom n2$.
@dap $\dfrac{n(n-1)}2$.
@het

@bai 2 | tinh+ | IMO 2020, Bài 4 | dãy cáp treo
Cho số nguyên $n>1$. Có $n^2$ nhà ga trên một sườn núi, ở các độ cao đôi một khác nhau. Hai công ty cáp treo $A$ và $B$, mỗi công ty vận hành $k$ tuyến cáp; mỗi tuyến đi từ một nhà ga đến một nhà ga cao hơn, không dừng giữa đường. Mỗi công ty có $k$ điểm đầu đôi một khác nhau và $k$ điểm cuối đôi một khác nhau, và tuyến có điểm đầu cao hơn thì có điểm cuối cao hơn. Hai nhà ga gọi là được nối bởi một công ty nếu có thể đi từ ga thấp hơn đến ga cao hơn bằng một hoặc nhiều tuyến của công ty đó. Tìm số nguyên dương $k$ nhỏ nhất sao cho chắc chắn có hai nhà ga được nối bởi cả hai công ty.
@goi Các tuyến của một công ty tạo thành những dãy ga nối tiếp nhau. Có bao nhiêu dãy?
@giai
**1. $k=n^2-n$ chưa đủ.** Đánh số các ga theo độ cao từ $1$ đến $n^2$. Công ty $A$ nối $i$ với $i+1$ với mọi $i$ không chia hết cho $n$. Công ty $B$ nối $i$ với $i+n$ với $1\le i\le n^2-n$. Mỗi công ty có $n^2-n$ tuyến, thoả các điều kiện. Hai ga được nối bởi $A$ thì cùng thuộc một nhóm $n$ số liên tiếp $\{mn+1,\dots,mn+n\}$; hai ga được nối bởi $B$ thì hơn kém nhau một bội của $n$. Không có hai ga nào thoả cả hai.

**2. $k=n^2-n+1$ là đủ.** Mỗi ga là điểm đầu của không quá một tuyến và là điểm cuối của không quá một tuyến của công ty $A$. Vậy các ga chia thành những dãy, hai ga liên tiếp trong dãy nối bởi một tuyến của $A$ (dãy có thể gồm một ga). Mỗi tuyến làm số dãy giảm $1$ nên số dãy là $n^2-k=n-1$. Tương tự với $B$.

Có $n^2$ ga và $n-1$ dãy của $B$ nên có một dãy của $B$ chứa ít nhất $n$ ga. Trong $n$ ga này có hai ga thuộc cùng một dãy của $A$. Hai ga đó được nối bởi cả hai công ty.
@dap $k=n^2-n+1$.
@het

@bai 3 | de | IMO 2022, Bài 1 | số khối không tăng
Ngân hàng Oslo phát hành hai loại đồng xu: nhôm (kí hiệu $A$) và đồng (kí hiệu $B$). Marianne có $n$ đồng xu nhôm và $n$ đồng xu đồng, xếp thành một hàng theo thứ tự tuỳ ý. Một khối là một dãy các đồng xu liên tiếp cùng loại. Cho số nguyên dương $k\le2n$. Marianne thực hiện liên tục thao tác sau: tìm khối dài nhất chứa đồng xu thứ $k$ tính từ trái sang, rồi chuyển cả khối đó về đầu bên trái của hàng. Tìm tất cả các cặp $(n,k)$ với $1\le k\le2n$ sao cho với mọi cách xếp ban đầu, sẽ có lúc $n$ đồng xu ngoài cùng bên trái cùng loại.
@goi Đếm số khối dài nhất trong hàng. Sau mỗi thao tác số này thay đổi thế nào?
@goi Khi số khối không giảm nữa thì khối nào được chuyển?
@giai
Trong lời giải, khối hiểu là khối dài nhất (không kéo dài thêm được).

**1. $k<n$ không được.** Xếp $\underbrace{A\dots A}_{n-1}\underbrace{B\dots B}_nA$. Đồng xu thứ $k$ luôn thuộc khối đầu, thao tác không thay đổi gì.

**2. $k>\left\lceil\dfrac{3n}2\right\rceil$ không được.** Đặt $p=\left\lceil\dfrac n2\right\rceil$, $q=\left\lfloor\dfrac n2\right\rfloor$ ($k\le2n$ nên $q\ge1$). Xếp bốn khối $A^pB^pA^qB^q$ (số mũ là số đồng xu). Vì $k\ge\left\lceil\dfrac{3n}2\right\rceil+1=2n-q+1$ nên đồng xu thứ $k$ luôn thuộc khối cuối cùng, mỗi thao tác chỉ chuyển khối cuối lên đầu. Hàng luôn có bốn khối, mỗi khối không quá $p<n$ đồng xu, nên không khi nào $n$ đồng xu đầu cùng loại.

**3. $n\le k\le\left\lceil\dfrac{3n}2\right\rceil$ được.** Gọi $m$ là số khối, $X$ là khối được chuyển.

- Nếu $X$ là khối đầu thì $X$ có ít nhất $k\ge n$ đồng xu, xong.
- Nếu $X$ ở giữa thì hai khối hai bên $X$ cùng loại, nhập lại với nhau, $m$ giảm.
- Nếu $X$ là khối cuối thì $m$ giảm (khi $m$ lẻ) hoặc giữ nguyên (khi $m$ chẵn).

$m$ không tăng nên đến một lúc $m$ không đổi nữa. Từ đó mỗi thao tác luôn chuyển khối cuối lên đầu và $m$ chẵn. Nếu $m\ge4$ thì lần lượt mỗi khối đều có lúc ở cuối và chứa đồng xu thứ $k$, nên mỗi khối có ít nhất $2n-k+1\ge2n-\left\lceil\dfrac{3n}2\right\rceil+1=\left\lfloor\dfrac n2\right\rfloor+1>\dfrac n2$ đồng xu. Tổng số đồng xu lớn hơn $4\cdot\dfrac n2=2n$, vô lí. Vậy $m=2$, $n$ đồng xu đầu cùng loại.
@dap $n\le k\le\left\lceil\dfrac{3n}2\right\rceil$.
@het

@bai 4 | de | IMO 1997, Bài 4 | bảng bạc
Một bảng $n\times n$ điền các số thuộc $S=\{1,2,\dots,2n-1\}$ gọi là bảng bạc nếu với mỗi $i=1,2,\dots,n$, hàng thứ $i$ và cột thứ $i$ hợp lại chứa tất cả các phần tử của $S$. Chứng minh rằng

a) không có bảng bạc với $n=1997$;

b) có bảng bạc với vô hạn giá trị của $n$.
@goi a) Lấy một số không nằm trên đường chéo chính. Nó xuất hiện bao nhiêu lần?
@goi b) Từ bảng cỡ $n$ dựng bảng cỡ $2n$.
@giai
Gọi hàng $i$ và cột $i$ hợp lại là chữ thập thứ $i$, gồm $2n-1$ ô. Bảng là bảng bạc khi mỗi chữ thập chứa mỗi số của $S$ đúng một lần.

**1. Câu a.** Giả sử có bảng bạc với $n>1$. Đường chéo chính có $n<2n-1$ ô nên có số $x\in S$ không nằm trên đường chéo chính. Mỗi ô $(i,j)$ với $i\ne j$ thuộc đúng hai chữ thập $i$ và $j$. Mỗi chữ thập chứa $x$ đúng một lần, nên các chữ thập được chia thành từng cặp, $n$ chẵn. Vậy $n=1997$ không được.

**2. Câu b.** Bảng $(1)$ là bảng bạc với $n=1$. Giả sử $A$ là bảng bạc cỡ $n$. Gọi $B$ là bảng có được khi cộng $2n$ vào mọi số của $A$, $C$ là bảng có được từ $B$ khi thay mọi số trên đường chéo chính bởi $2n$. Xét bảng cỡ $2n$:
$$D=\begin{pmatrix}A&B\\C&A\end{pmatrix}.$$
Với $i\le n$, chữ thập thứ $i$ của $D$ gồm chữ thập thứ $i$ của $A$ (các số $1,\dots,2n-1$), hàng $i$ của $B$ và cột $i$ của $C$. Hai phần sau gồm các số của chữ thập thứ $i$ của $B$ (các số $2n+1,\dots,4n-1$) và số $2n$ ở ô chéo của $C$. Vậy đủ các số $1,\dots,4n-1$. Với $i>n$ lập luận tương tự. $D$ là bảng bạc cỡ $2n$, nên có bảng bạc với mọi $n=2^k$.
@het

@bai 5 | de | IMO 2000, Bài 4 | tổng xác định hộp còn lại
Một ảo thuật gia có $100$ tấm thẻ đánh số từ $1$ đến $100$. Người đó xếp tất cả vào ba hộp đỏ, trắng, xanh, mỗi hộp có ít nhất một thẻ. Một khán giả chọn hai trong ba hộp, lấy từ mỗi hộp đó một thẻ và nói tổng hai số trên hai thẻ. Biết tổng này, ảo thuật gia nói được hộp nào không được chọn. Hỏi có bao nhiêu cách xếp thẻ vào các hộp để trò này luôn thành công?
@goi $i+(i+3)=(i+1)+(i+2)$. Xét trường hợp có ba số liên tiếp ở ba hộp khác nhau.
@goi Nếu không có ba số liên tiếp như thế, xét số nhỏ nhất không ở cùng hộp với số $1$.
@giai
Gọi hộp chứa thẻ là màu của thẻ. Điều kiện: nếu $a+b=c+d$, $a,b$ khác màu, $c,d$ khác màu thì hai cặp cùng thiếu một màu.

**1. Có ba số liên tiếp $i,i+1,i+2$ đôi một khác màu.** Giả sử màu của chúng là $x,y,z$. Nếu có số $i+3$: $i+(i+3)=(i+1)+(i+2)$, cặp bên phải thiếu màu $x$, nên $i+3$ không thể khác màu với $i$ (vì cặp bên trái chứa màu $x$). Vậy $i+3$ có màu $x$, ba số $i+1,i+2,i+3$ lại đôi một khác màu. Tương tự khi lùi về trước. Vậy màu của mỗi số chỉ phụ thuộc số dư theo mod $3$. Có $3!=6$ cách. Các cách này thoả mãn vì tổng theo mod $3$ xác định cặp màu: tổng hai số thuộc hai lớp dư khác nhau trong $0,1,2$ là $1$, $2$ hoặc $0$.

**2. Không có ba số liên tiếp đôi một khác màu.** Giả sử $1$ màu đỏ, $i$ là số nhỏ nhất không đỏ, coi $i$ màu trắng, $j$ là số xanh nhỏ nhất. Do giả thiết $j>i+1$.

*$j=100$.* Nếu $j<100$: $(i-1)+(j+1)=i+j$, cặp bên phải thiếu đỏ, $i-1$ đỏ, nên $j+1$ phải cùng màu với $i-1$, tức $j+1$ đỏ. Lại có $i+(j+1)=(i+1)+j$: cặp bên trái là trắng, đỏ, thiếu xanh; $j$ xanh, $i+1$ không xanh (vì $i+1<j$) nên cặp bên phải khác màu và chứa màu xanh, vô lí. Vậy chỉ có thẻ $100$ màu xanh.

*Chỉ có thẻ $1$ màu đỏ.* $(i-1)+100=i+99$: cặp bên trái là đỏ, xanh, thiếu trắng; $i$ trắng nên $99$ cùng màu với $i$, tức $99$ trắng. Giả sử có $t$ đỏ, $1<t<100$, thì $t<99$ và $t+99=(t-1)+100$: cặp bên trái thiếu xanh, cặp bên phải khác màu và chứa màu xanh, vô lí.

Vậy $1$ đỏ, $2,\dots,99$ trắng, $100$ xanh. Cách này thoả mãn: đỏ và trắng cho tổng từ $3$ đến $100$, đỏ và xanh cho tổng $101$, trắng và xanh cho tổng từ $102$ đến $199$. Đổi vai trò các màu có $6$ cách.

**3. Kết luận.** Có $6+6=12$ cách.
@dap $12$.
@het

@bai 6 | de | IMO 2015, Bài 1 | tập cân bằng
Một tập hữu hạn $\mathcal S$ các điểm trong mặt phẳng gọi là cân bằng nếu với hai điểm khác nhau $A,B$ bất kì của $\mathcal S$ có điểm $C$ của $\mathcal S$ sao cho $AC=BC$. Tập $\mathcal S$ gọi là không có tâm nếu với ba điểm khác nhau $A,B,C$ bất kì của $\mathcal S$ không có điểm $P$ nào của $\mathcal S$ mà $PA=PB=PC$.

a) Chứng minh rằng với mọi số nguyên $n\ge3$ có một tập cân bằng gồm $n$ điểm.

b) Tìm tất cả các số nguyên $n\ge3$ sao cho có một tập cân bằng, không có tâm gồm $n$ điểm.
@goi a) $n$ lẻ: đa giác đều. $n$ chẵn: lấy một điểm $O$ và các tam giác đều đỉnh $O$.
@goi b) Mỗi điểm $C$ có thể ứng với bao nhiêu cặp $\{A,B\}$?
@giai
**1. Câu a, $n$ lẻ.** Lấy các đỉnh của đa giác đều $n$ cạnh. Với hai đỉnh $A,B$ bất kì, trong hai cung $AB$ có đúng một cung chứa số lẻ đỉnh ở bên trong (tổng số đỉnh còn lại là $n-2$ lẻ), đỉnh chính giữa của cung đó cách đều $A$ và $B$.

**2. Câu a, $n$ chẵn.** Lấy điểm $O$ và các điểm trên đường tròn tâm $O$ bán kính $1$: ba điểm $A,B,C$ với $OAB$, $OBC$ là các tam giác đều, cùng với $\dfrac{n-4}2$ cặp điểm $D_i,E_i$ mà $OD_iE_i$ là tam giác đều, tất cả khác nhau. Có $n$ điểm. Hai điểm bất kì trên đường tròn cách đều $O$. Cặp $(O,A)$ có điểm $B$, $(O,B)$ có $A$, $(O,C)$ có $B$, $(O,D_i)$ có $E_i$, $(O,E_i)$ có $D_i$.

**3. Câu b, $n$ chẵn không được.** Giả sử có tập cân bằng, không có tâm gồm $n$ điểm, $n$ chẵn. Mỗi cặp $\{A,B\}$ cho ứng với một điểm $C$ mà $CA=CB$. Vì không có tâm nên các cặp ứng với cùng một điểm $C$ đôi một rời nhau, chúng nằm trong $n-1$ điểm khác $C$, có không quá $\dfrac{n-2}2$ cặp (vì $n-1$ lẻ). Vậy số cặp không quá $\dfrac{n(n-2)}2<\dfrac{n(n-1)}2$, vô lí.

**4. Câu b, $n$ lẻ được.** Các đỉnh của đa giác đều $n$ cạnh: đường tròn tâm là một đỉnh $P$ cắt đường tròn ngoại tiếp ở không quá hai điểm, nên không có ba đỉnh cách đều $P$.
@dap b) Tất cả các số lẻ $n\ge3$.
@het

@bai 7 | de+ | IMO 2019, Bài 5 | đối xứng hai loại cấu hình
Ngân hàng Bath phát hành các đồng xu có một mặt là $H$, một mặt là $T$. Harry có $n$ đồng xu xếp thành một hàng từ trái sang phải. Harry thực hiện liên tục thao tác sau: nếu có đúng $k>0$ đồng xu ngửa mặt $H$ thì lật đồng xu thứ $k$ tính từ trái sang; nếu tất cả đồng xu ngửa mặt $T$ thì dừng lại.

a) Chứng minh rằng với mỗi trạng thái ban đầu, Harry dừng lại sau hữu hạn thao tác.

b) Với mỗi trạng thái ban đầu $C$, gọi $L(C)$ là số thao tác thực hiện cho đến khi dừng. Tìm giá trị trung bình của $L(C)$ trên tất cả $2^n$ trạng thái ban đầu.
@goi Xét đồng xu cuối cùng là $T$ hoặc là $H$, quy về $n-1$ đồng xu.
@goi Khi đồng xu cuối là $H$: đọc $n-1$ đồng xu đầu từ phải sang trái và đổi vai trò $H$, $T$.
@giai
Gọi $E(n)$ là giá trị trung bình cần tìm. Ta chứng minh cả hai câu bằng quy nạp theo $n$. $n=1$: $L(T)=0$, $L(H)=1$, $E(1)=\dfrac12$.

**1. Đồng xu cuối là $T$.** Số đồng xu $H$ không quá $n-1$, nên đồng xu cuối không bao giờ bị lật. Quá trình giống hệt với $n-1$ đồng xu đầu, dừng lại, trung bình $E(n-1)$ thao tác.

**2. Đồng xu cuối là $H$.** Chừng nào trong $n-1$ đồng xu đầu còn đồng xu $T$ thì số đồng xu $H$ là $k\le n-1$. Có $n-k$ đồng xu $T$, đều nằm trong $n-1$ đồng xu đầu, và đồng xu bị lật ở vị trí thứ $n-k$ tính từ phải sang trong $n-1$ đồng xu đó. Vậy nếu đọc $n-1$ đồng xu đầu từ phải sang trái và đổi vai trò $H$ với $T$ thì quá trình giống hệt với $n-1$ đồng xu. Theo giả thiết quy nạp, sau hữu hạn thao tác, trung bình $E(n-1)$, cả $n$ đồng xu đều là $H$. Từ đó Harry lật lần lượt đồng xu thứ $n,n-1,\dots,1$, thêm $n$ thao tác rồi dừng.

**3. Kết luận.** Quá trình luôn dừng và
$$E(n)=\frac12E(n-1)+\frac12\big(E(n-1)+n\big)=E(n-1)+\frac n2,$$
nên $E(n)=\dfrac12(1+2+\dots+n)=\dfrac{n(n+1)}4$.
@dap b) $\dfrac{n(n+1)}4$.
@het

@bai 8 | de+ | IMO 2021, Bài 5 | chẵn lẻ của số cặp kề nhau
Hai con sóc Bushy và Jumpy có $2021$ quả óc chó đánh số từ $1$ đến $2021$. Jumpy đào $2021$ cái hố nhỏ xếp thành một vòng tròn quanh gốc cây. Sáng hôm sau, mỗi hố có đúng một quả nhưng không theo thứ tự nào. Jumpy thực hiện $2021$ bước, ở bước thứ $k$ đổi chỗ hai quả nằm cạnh quả số $k$ (ở hai bên). Chứng minh rằng có một giá trị $k$ sao cho ở bước thứ $k$, Jumpy đổi chỗ hai quả $a$ và $b$ với $a<k<b$.
@goi Giả sử trái lại. Sau bước $k$, đánh dấu các quả $1,\dots,k$. Theo dõi số cặp quả đánh dấu nằm cạnh nhau.
@giai
**1. Giả sử trái lại.** Ở mỗi bước $k$, hai quả cạnh quả $k$ cùng nhỏ hơn $k$ hoặc cùng lớn hơn $k$. Đánh dấu quả số $k$ ngay sau bước $k$. Như vậy trước bước $k$, các quả đã đánh dấu là $1,\dots,k-1$, và hai quả được đổi chỗ hoặc cùng đã đánh dấu, hoặc cùng chưa.

**2. Tìm bất biến.** Gọi $N$ là số cặp hố cạnh nhau cùng chứa quả đã đánh dấu. Việc đổi chỗ hai quả cùng loại không làm thay đổi $N$. Khi đánh dấu quả $k$, $N$ tăng $2$ (nếu hai quả cạnh nó đã đánh dấu) hoặc không đổi. Vậy $N$ luôn là số chẵn, vì lúc đầu $N=0$.

**3. Mâu thuẫn.** Sau $2021$ bước mọi quả đều được đánh dấu, $N=2021$ là số lẻ.
@het

@bai 9 | tb | IMO 2011, Bài 2 | cối xay gió
Cho $\mathcal S$ là tập hữu hạn gồm ít nhất hai điểm trong mặt phẳng, không có ba điểm nào thẳng hàng. Một cối xay gió là quá trình bắt đầu với một đường thẳng $\ell$ đi qua một điểm $P$ của $\mathcal S$. Đường thẳng quay theo chiều kim đồng hồ quanh tâm quay $P$ cho đến lần đầu tiên gặp một điểm $Q$ khác của $\mathcal S$. Khi đó $Q$ trở thành tâm quay mới, đường thẳng quay tiếp theo chiều kim đồng hồ quanh $Q$ đến lần đầu tiên gặp một điểm của $\mathcal S$. Quá trình tiếp tục mãi. Chứng minh rằng có thể chọn điểm $P\in\mathcal S$ và đường thẳng $\ell$ qua $P$ sao cho cối xay gió dùng mỗi điểm của $\mathcal S$ làm tâm quay vô hạn lần.
@goi Khi đổi tâm quay, số điểm ở mỗi bên của đường thẳng thay đổi thế nào?
@goi Bắt đầu với đường thẳng chia đôi các điểm. Xét sau khi quay được $180^\circ$.
@giai
Đặt $|\mathcal S|=n$. Coi đường thẳng có hướng, phân biệt bên trái và bên phải của nó, hướng quay theo cùng đường thẳng.

**1. Bất biến.** Khi đường thẳng không đi qua hai điểm của $\mathcal S$, số điểm ở bên trái không đổi. Thật vậy, khi đổi tâm quay từ $P$ sang $Q$: ngay sau khi đổi, $P$ nằm về phía mà $Q$ vừa rời đi (nếu $Q$ ở bên trái trước khi gặp thì sau đó $P$ ở bên trái, và ngược lại), các điểm khác không đổi bên.

**2. Chọn vị trí ban đầu.** Lấy $P\in\mathcal S$ và đường thẳng $\ell$ có hướng qua $P$, không qua điểm nào khác của $\mathcal S$, sao cho bên trái có đúng $m=\left\lfloor\dfrac{n-1}2\right\rfloor$ điểm. Tồn tại: lấy một hướng không song song với đường thẳng nào nối hai điểm của $\mathcal S$, kẻ các đường thẳng theo hướng này qua từng điểm, chọn đường thứ $m+1$ tính từ trái sang. Theo bước 1, ở mọi thời điểm (không kể lúc đi qua hai điểm) bên trái có $m$ điểm, bên phải có $n-1-m$ điểm.

**3. Sau khi quay $180^\circ$.** Lấy điểm $T\in\mathcal S$ bất kì. Với mỗi hướng không song song với đường thẳng nối hai điểm của $\mathcal S$, có đúng một đường thẳng theo hướng đó, qua một điểm của $\mathcal S$ và có đúng $m$ điểm bên trái. Do đó vị trí của cối xay gió hoàn toàn xác định bởi hướng của nó.

*$n$ lẻ:* $m=n-1-m$. Khi quay được $180^\circ$ đường thẳng trở về vị trí cũ với hướng ngược lại. Điểm $T$ không thuộc đường thẳng lúc đầu thì nằm bên trái ở một thời điểm và bên phải ở thời điểm kia, nên có lúc đường thẳng đi qua $T$, và khi đó $T$ trở thành tâm quay.

*$n$ chẵn:* bên phải nhiều hơn bên trái đúng một điểm. Sau khi quay $180^\circ$, đường thẳng song song với đường ban đầu, có $m$ điểm ở phía trước đây là bên phải. Vậy đó là đường thẳng kế tiếp về bên phải trong các đường song song qua các điểm của $\mathcal S$; giữa hai đường này không có điểm nào. Mọi điểm khác hai tâm quay ở hai thời điểm này đều đổi bên, nên đường thẳng đã đi qua chúng.

**4. Kết luận.** Trong mỗi nửa vòng quay, mỗi điểm của $\mathcal S$ làm tâm quay ít nhất một lần. Quá trình quay mãi nên mỗi điểm làm tâm quay vô hạn lần.
@het

@bai 10 | tb | IMO 2016, Bài 2 | ô giữa của các khối
Tìm tất cả các số nguyên dương $n$ sao cho có thể điền vào mỗi ô của bảng $n\times n$ một trong các chữ $I,M,O$ thoả mãn đồng thời hai điều kiện:

- trong mỗi hàng và mỗi cột, một phần ba số ô ghi $I$, một phần ba ghi $M$, một phần ba ghi $O$;
- trong mỗi đường chéo có số ô là bội của $3$, một phần ba số ô ghi $I$, một phần ba ghi $M$, một phần ba ghi $O$.
@goi $n=3k$. Chia bảng thành $k^2$ khối $3\times3$. Những hàng, cột, đường chéo nào đi qua ô giữa của các khối?
@giai
**1. Điều kiện cần.** Mỗi hàng có số ô chia hết cho $3$ nên $n=3k$. Chia bảng thành $k^2$ khối $3\times3$. Xét các đường sau: các hàng và các cột đi qua ô giữa của các khối, tất cả các đường chéo (hai hướng) có số ô là bội của $3$. Mỗi ô giữa thuộc bốn đường, mỗi ô khác thuộc đúng một đường.

Đếm số cặp (đường, ô ghi $M$ thuộc đường đó). Theo đường: $k$ hàng có $k\cdot k$ ô ghi $M$, $k$ cột cũng vậy; các đường chéo theo một hướng có tổng số ô $3+6+\dots+3k+\dots+6+3=3k^2$, có $k^2$ ô ghi $M$, hai hướng là $2k^2$. Tổng cộng $4k^2$.

Theo ô: tổng số ô ghi $M$ của bảng là $3k^2$, gọi $c$ là số ô giữa ghi $M$, tổng là $3k^2+3c$. Vậy $4k^2=3k^2+3c$, $k^2=3c$, $3\mid k$, $9\mid n$.

**2. Điều kiện đủ.** Bảng $9\times9$ sau thoả mãn:
$$\begin{array}{ccccccccc}I&I&I&M&M&M&O&O&O\\M&M&M&O&O&O&I&I&I\\O&O&O&I&I&I&M&M&M\\I&I&I&M&M&M&O&O&O\\M&M&M&O&O&O&I&I&I\\O&O&O&I&I&I&M&M&M\\I&I&I&M&M&M&O&O&O\\M&M&M&O&O&O&I&I&I\\O&O&O&I&I&I&M&M&M\end{array}$$
Mỗi khối $3\times3$ của bảng có ba hàng ghi ba chữ khác nhau. Với $n=9t$, ghép $t^2$ bảng như trên. Mỗi hàng, mỗi cột thoả mãn. Mỗi đường chéo có số ô là bội của $3$ được ghép từ các đường chéo ba ô của các khối $3\times3$, mỗi đường chéo ba ô nằm trên ba hàng nên ghi đủ ba chữ.
@dap $n$ chia hết cho $9$.
@het

@bai 11 | tb+ | IMO 2023, Bài 5 | đường đi trong tam giác
Cho $n$ nguyên dương. Một tam giác Nhật Bản gồm $1+2+\dots+n$ hình tròn xếp thành tam giác đều sao cho hàng thứ $i$ có đúng $i$ hình tròn, trong đó có đúng một hình tròn tô đỏ, $i=1,2,\dots,n$. Một đường đi ninja là dãy $n$ hình tròn bắt đầu từ hàng trên cùng, mỗi bước đi từ một hình tròn xuống một trong hai hình tròn ngay dưới nó, kết thúc ở hàng cuối cùng. Tìm theo $n$ số $k$ lớn nhất sao cho trong mỗi tam giác Nhật Bản đều có một đường đi ninja chứa ít nhất $k$ hình tròn đỏ.
@goi Ví dụ: ở các hàng $2^a,2^a+1,\dots,2^{a+1}-1$, đặt các hình tròn đỏ sao cho một đường đi chỉ qua được nhiều nhất một hình.
@goi Với mỗi hình tròn, xét số hình tròn đỏ nhiều nhất trên một đường đi từ đỉnh đến nó. So sánh tổng các số này ở hai hàng liên tiếp.
@giai
Đáp số $k=\lfloor\log_2n\rfloor+1$. Gọi $t$ là số nguyên thoả mãn $2^t\le n<2^{t+1}$, cần chứng minh $k=t+1$.

**1. Ví dụ.** Ở hàng $2^a+b$ với $0\le b<2^a$, tô đỏ hình tròn thứ $2b+1$ từ trái sang (có đủ vì $2b+1\le2^a+b$). Trong các hàng từ $2^a$ đến $2^{a+1}-1$, mỗi khi xuống một hàng, vị trí của hình đỏ tăng $2$, còn vị trí của đường đi tăng $0$ hoặc $1$. Vậy đường đi qua không quá một hình đỏ trong nhóm hàng này. Các hàng $1,\dots,n$ nằm trong $t+1$ nhóm hàng ứng với $a=0,1,\dots,t$, nên mỗi đường đi qua không quá $t+1$ hình đỏ.

**2. So sánh hai hàng liên tiếp.** Với hình tròn thứ $j$ ở hàng $i$, gọi $v_{i,j}$ là số hình tròn đỏ nhiều nhất trên một đường đi từ đỉnh đến nó. Gọi $S_i$ là tổng và $M_i$ là số lớn nhất của các $v_{i,j}$ ở hàng $i$, đạt tại $j=m$. Ở hàng $i+1$: $v_{i+1,j}\ge v_{i,j}$ với $j\le m$ và $v_{i+1,j}\ge v_{i,j-1}$ với $j\ge m+1$; tại hình tròn đỏ thì lớn hơn ít nhất $1$. Vậy
$$S_{i+1}\ge S_i+M_i+1.$$

**3. Chứng minh $S_{2^a}\ge a\cdot2^a+1$ và $M_{2^a}\ge a+1$.** $a=0$: $S_1=M_1=1$. Giả sử đúng với $a$. Dãy $M_i$ không giảm nên với $2^a\le i<2^{a+1}$ có $M_i\ge a+1$, do đó
$$S_{2^{a+1}}\ge S_{2^a}+2^a(a+2)\ge a\cdot2^a+1+2^a(a+2)=(a+1)2^{a+1}+1.$$
Hàng $2^{a+1}$ có $2^{a+1}$ số, tổng lớn hơn $(a+1)2^{a+1}$ nên có số lớn hơn $a+1$, tức $M_{2^{a+1}}\ge a+2$.

**4. Kết luận.** $M_n\ge M_{2^t}\ge t+1$.
@dap $k=\lfloor\log_2n\rfloor+1$.
@het

@bai 12 | kho | IMO 2018, Bài 3 | tam giác phản Pascal
Một tam giác phản Pascal là một bảng số hình tam giác đều sao cho, trừ các số ở hàng cuối cùng, mỗi số bằng giá trị tuyệt đối của hiệu hai số ngay dưới nó. Có hay không một tam giác phản Pascal có $2018$ hàng chứa tất cả các số nguyên từ $1$ đến $1+2+\dots+2018$?
@goi Từ đỉnh đi xuống, mỗi lần đi đến số lớn hơn trong hai số ngay dưới. Số cuối cùng bằng tổng của những số nào?
@goi Số cuối cùng không vượt quá $1+2+\dots+n$. Vậy các số trong tổng đó là những số nào?
@goi Áp dụng cùng lập luận cho một tam giác nhỏ hơn nằm ở một bên của đường đi.
@giai
Đặt $n=2018$, $N=1+2+\dots+n$. Giả sử có tam giác như thế, mỗi số từ $1$ đến $N$ xuất hiện đúng một lần.

**1. Đường đi xuống.** Gọi $a_1$ là số ở đỉnh. Ngay dưới $a_i$ có hai số, gọi $a_{i+1}$ là số lớn, $b_{i+1}$ là số nhỏ: $a_{i+1}=a_i+b_{i+1}$. Vậy
$$a_n=a_1+b_2+b_3+\dots+b_n.$$
Vế phải là tổng của $n$ số nguyên dương phân biệt nên $a_n\ge1+2+\dots+n=N$. Mặt khác $a_n\le N$. Vậy $a_n=N$ và $\{a_1,b_2,\dots,b_n\}=\{1,2,\dots,n\}$.

**2. Tam giác nhỏ ở một bên.** Ở hàng cuối, $a_n$ và $b_n$ là hai số cạnh nhau. Còn $n-2$ số ở hàng cuối nằm về hai phía của cặp này, nên có một phía có ít nhất $\dfrac{n-2}2=1008$ số liên tiếp. Lấy tam giác $T'$ gồm $1008$ hàng có hàng cuối là $1008$ số ở phía đó. $T'$ không chứa số nào của đường đi: các số $a_i$, $b_i$ ở hàng $i$ đều nằm phía trên hàng cuối trong vùng của cặp $(a_n,b_n)$, không thuộc tam giác dựng trên các số nằm hẳn về một phía của cặp này.

**3. Mâu thuẫn.** $T'$ cũng là tam giác phản Pascal. Lập luận như bước 1, số lớn nhất ở cuối đường đi của $T'$ là tổng của $1008$ số phân biệt thuộc $T'$, đều lớn hơn $n$ (vì các số $1,\dots,n$ là $a_1,b_2,\dots,b_n$, không thuộc $T'$). Tổng này ít nhất là
$$(n+1)+(n+2)+\dots+(n+1008)=1008\cdot2018+\frac{1008\cdot1009}2=2\,542\,680,$$
lớn hơn $N=\dfrac{2018\cdot2019}2=2\,037\,171$, vô lí.
@dap Không.
@het
