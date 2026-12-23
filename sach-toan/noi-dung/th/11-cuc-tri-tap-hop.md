# Cực trị tổ hợp và họ tập hợp

## Lý thuyết

Bài toán "tìm số lớn nhất (nhỏ nhất) …" luôn gồm hai phần: *chặn*, tức chứng minh không thể tốt hơn, và *ví dụ*, tức chỉ ra cấu hình đạt được. Thiếu một phần là thiếu gần nửa bài.

Các cách tìm chặn:

- Chia các đối tượng thành nhóm sao cho mỗi nhóm góp không quá một số cố định.
- Đếm hai cách rồi dùng bất đẳng thức.
- Xét phần tử lớn nhất, nhỏ nhất.
- Quy nạp: bỏ bớt một phần của cấu hình.

Nên tìm ví dụ tốt nhất cho $n$ nhỏ trước. Khi đã đoán được đáp số, dấu bằng trong ví dụ gợi ý cách chia nhóm.

::: dl [Họ giao nhau]
Cho $X$ có $n$ phần tử. Một họ các tập con của $X$, hai tập bất kì có phần tử chung, có không quá $2^{n-1}$ tập.
:::

::: cm
Chia $2^n$ tập con thành $2^{n-1}$ cặp $\{A,X\setminus A\}$. Mỗi cặp góp không quá một tập. Dấu bằng: họ các tập chứa một phần tử cố định.
:::

::: dl [Sperner]
Cho $\mathcal F$ là một họ các tập con của tập $n$ phần tử, trong đó không có tập nào chứa tập khác. Khi đó
$$\sum_{A\in\mathcal F}\frac1{\binom n{|A|}}\le1,\qquad\text{suy ra}\quad|\mathcal F|\le\binom n{\lfloor n/2\rfloor}.$$
:::

::: cm
Xét $n!$ cách xếp $n$ phần tử thành hàng. Với $A\in\mathcal F$, có $|A|!\,(n-|A|)!$ cách xếp mà $|A|$ phần tử đầu tiên tạo thành $A$. Một cách xếp không thể ứng với hai tập $A\ne B$ của $\mathcal F$, vì khi đó một tập chứa tập kia. Vậy $\displaystyle\sum_{A\in\mathcal F}|A|!\,(n-|A|)!\le n!$. Chia hai vế cho $n!$. Vì $\dbinom n{|A|}\le\dbinom n{\lfloor n/2\rfloor}$ nên có ý sau.
:::

::: dl [Erdős – Ko – Rado]
Cho $1\le k\le\dfrac n2$. Một họ $\mathcal F$ các tập con $k$ phần tử của tập $n$ phần tử, hai tập bất kì có phần tử chung, có không quá $\dbinom{n-1}{k-1}$ tập.
:::

::: cm
Xét $(n-1)!$ cách xếp $n$ phần tử quanh một vòng tròn. Trong một cách xếp, gọi *cung* là $k$ phần tử liên tiếp.

*Mỗi cách xếp có không quá $k$ cung thuộc $\mathcal F$.* Giả sử cung $C=(c_1,\dots,c_k)$ thuộc $\mathcal F$. Mỗi cung khác có chung phần tử với $C$ thì kết thúc ở $c_i$ hoặc bắt đầu ở $c_{i+1}$ với một $i$, $1\le i\le k-1$. Hai cung ứng với cùng một $i$ rời nhau (vì $n\ge2k$), nên trong mỗi cặp có không quá một cung thuộc $\mathcal F$. Tổng cộng không quá $1+(k-1)=k$ cung.

*Đếm hai cách.* Mỗi tập của $\mathcal F$ là một cung trong $k!\,(n-k)!$ cách xếp. Vậy $|\mathcal F|\,k!\,(n-k)!\le k\,(n-1)!$, tức $|\mathcal F|\le\dbinom{n-1}{k-1}$.
:::

## Ví dụ

::: vd
Tìm số phần tử nhiều nhất của một tập con của $\{1,2,\dots,2024\}$ mà không có hai phần tử nào hơn kém nhau $4$ hoặc $7$.
:::
::: lg
**1. Chặn trên trong $11$ số liên tiếp.** Xét $11$ số liên tiếp $a+1,\dots,a+11$. Viết chúng quanh một vòng tròn theo thứ tự
$$1,5,9,2,6,10,3,7,11,4,8$$
(cộng thêm $a$). Hai số cạnh nhau trên vòng (kể cả $8$ và $1$) hơn kém nhau $4$ hoặc $7$. Chọn các số đôi một không cạnh nhau trên vòng $11$ số thì được không quá $5$ số.

**2. Áp dụng.** $2024=11\cdot184$, chia thành $184$ nhóm $11$ số liên tiếp, chọn được không quá $184\cdot5=920$ số.

**3. Ví dụ.** Lấy các số chia $11$ dư $1,3,4,6,9$. Các hiệu của hai số dư, theo mod $11$, không bằng $4$ hay $7$. Có $184\cdot5=920$ số.
:::

::: vd [IMO 2014, Bài 2]
Cho $n\ge2$ và một bàn cờ $n\times n$. Một cấu hình gồm $n$ quân xe gọi là hoà bình nếu mỗi hàng và mỗi cột có đúng một quân xe. Tìm số nguyên dương $k$ lớn nhất sao cho với mỗi cấu hình hoà bình đều có một hình vuông $k\times k$ mà không ô nào của nó có quân xe.
:::
::: lg
**1. Nếu $k^2<n$ thì luôn có hình vuông trống.** Có một hàng $R$ có quân xe ở cột đầu tiên. Lấy $k$ hàng liên tiếp trong đó có $R$, chúng có đúng $k$ quân xe. Các cột từ $2$ đến $k^2+1$ (có đủ vì $k^2+1\le n$) cùng với $k$ hàng này chia thành $k$ hình vuông $k\times k$, chứa không quá $k-1$ quân xe. Vậy có hình vuông trống.

**2. Nếu $k^2\ge n$ thì có cấu hình không có hình vuông $k\times k$ trống.** Xét $n=k^2$, đánh số hàng và cột từ $0$ đến $k^2-1$, đặt quân xe ở các ô $(ik+j,\,jk+i)$ với $0\le i,j\le k-1$. Mỗi hàng, mỗi cột có đúng một quân.

Lấy $k$ hàng liên tiếp, bắt đầu từ hàng $ik+j$. Các quân xe ở các hàng này nằm ở các cột
$$jk+i,\ (j+1)k+i,\dots,(k-1)k+i\quad\text{và}\quad i+1,\ k+i+1,\dots,(j-1)k+i+1.$$
Xếp tăng dần: số đầu không quá $k-1$ (nếu $j\ge1$ thì là $i+1\le k-1$ vì hàng $ik+j+k-1$ còn trong bảng), số cuối ít nhất $(k-1)k$, hai số liên tiếp hơn kém không quá $k$. Vậy $k$ cột liên tiếp bất kì chứa ít nhất một cột trong số đó, hình vuông $k\times k$ nào cũng có quân xe.

Với $n<k^2$: từ cấu hình trên bỏ $k^2-n$ hàng cuối, $k^2-n$ cột cuối. Số hàng không có xe bằng số cột không có xe, đặt thêm xe cho đủ. Không có hình vuông $k\times k$ trống.

**3. Kết luận.** $k$ lớn nhất là số lớn nhất thoả $k^2<n$, tức $k=\lfloor\sqrt{n-1}\rfloor$.
:::

::: vd [de Bruijn – Erdős]
Trong mặt phẳng cho $n\ge3$ điểm không cùng nằm trên một đường thẳng. Chứng minh rằng có ít nhất $n$ đường thẳng, mỗi đường đi qua ít nhất hai điểm đã cho.
:::
::: lg
**1. Quy nạp theo $n$.** $n=3$: tam giác có $3$ đường thẳng.

**2. Bước quy nạp.** Theo định lý Sylvester – Gallai (chương 6) có đường thẳng $d$ qua đúng hai điểm $A,B$. Bỏ điểm $A$.

- Nếu $n-1$ điểm còn lại không thẳng hàng thì theo giả thiết quy nạp chúng xác định ít nhất $n-1$ đường thẳng. Đường thẳng $d$ chỉ chứa một điểm trong chúng nên không nằm trong số này. Có ít nhất $n$ đường thẳng.
- Nếu $n-1$ điểm còn lại thẳng hàng trên đường thẳng $\ell$ thì $A\notin\ell$, nối $A$ với từng điểm được $n-1$ đường thẳng phân biệt, cộng với $\ell$ là $n$ đường thẳng.
:::

@bai 1 | dt | | chia nhóm theo số dư
Tìm số phần tử nhiều nhất của một tập con của $\{1,2,\dots,100\}$ sao cho không có hai phần tử khác nhau nào có tổng chia hết cho $7$.
@goi Ghép các số dư $r$ và $7-r$.
@giai
**1. Đếm theo số dư.** $100=7\cdot14+2$: các số dư $1$, $2$ mỗi loại có $15$ số, các số dư $0,3,4,5,6$ mỗi loại có $14$ số.

**2. Chặn trên.** Không được có hai số thuộc hai loại dư $r$ và $7-r$. Với cặp $(1,6)$ được nhiều nhất $15$ số, $(2,5)$ nhiều nhất $15$, $(3,4)$ nhiều nhất $14$. Loại dư $0$ nhiều nhất $1$ số. Tổng không quá $45$.

**3. Ví dụ.** Lấy tất cả các số dư $1,2,3$ và số $7$: $15+15+14+1=45$ số.
@dap $45$.
@het

@bai 2 | dt+ | | xét phần tử lớn nhất
Cho $n\ge1$. Tập $S\subset\{1,2,\dots,2n+1\}$ có tính chất: không có $x,y,z\in S$ (có thể $x=y$) mà $x+y=z$. Tìm số phần tử nhiều nhất của $S$.
@goi Gọi $m$ là phần tử lớn nhất của $S$, xét các số $m-s$ với $s\in S$.
@giai
**1. Chặn trên.** Gọi $m$ là số lớn nhất của $S$, $|S|=k$. Với $k-1$ số $s\in S$, $s<m$, các số $m-s$ đôi một khác nhau, từ $1$ đến $m-1$ và không thuộc $S$ (vì $s+(m-s)=m$). Vậy $k+(k-1)\le m\le2n+1$, $k\le n+1$.

**2. Ví dụ.** Các số lẻ $1,3,\dots,2n+1$: có $n+1$ số, tổng hai số lẻ là số chẵn.
@dap $n+1$.
@het

@bai 3 | tinh | | chia theo đường chéo
Trên bàn cờ $n\times n$ $(n\ge2)$ đặt được nhiều nhất bao nhiêu quân tượng sao cho không có hai quân nào ăn nhau?
@goi Có bao nhiêu đường chéo theo một hướng? Hai đường chéo ngắn nhất có thể cùng có tượng không?
@giai
**1. Chặn trên.** Theo một hướng có $2n-1$ đường chéo, mỗi đường có không quá một quân tượng. Đường đầu và đường cuối chỉ có một ô, hai ô này ở hai góc đối diện, cùng nằm trên một đường chéo theo hướng kia, nên không thể cùng có tượng. Vậy có không quá $2n-2$ quân.

**2. Ví dụ.** Đặt $n$ quân ở tất cả các ô của hàng đầu và $n-2$ quân ở hàng cuối, trừ hai góc. Hai quân ở hàng đầu và hàng cuối nằm trên một đường chéo chỉ khi hai cột cách nhau $n-1$, tức quân ở hàng cuối nằm ở góc, không xảy ra.
@dap $2n-2$.
@het

@bai 4 | tinh | | chia thành dãy nhân đôi
Tìm số phần tử nhiều nhất của một tập con của $\{1,2,\dots,100\}$ mà không có phần tử nào gấp đôi phần tử khác.
@goi Chia các số thành các dãy $a,2a,4a,\dots$ với $a$ lẻ.
@giai
**1. Chia nhóm.** Với mỗi số lẻ $a$, xét dãy $a,2a,4a,\dots$ gồm các số không quá $100$. Mỗi số thuộc đúng một dãy. Từ dãy có $t$ số chọn được nhiều nhất $\left\lceil\dfrac t2\right\rceil$ số, đạt được khi chọn các số có dạng $4^ia$.

**2. Đếm.** Chọn tất cả các số có dạng $4^ia$ với $a$ lẻ. Số các số lẻ không quá $100,25,6,1$ lần lượt là $50,13,3,1$. Tổng cộng $67$ số.
@dap $67$.
@het

@bai 5 | tinh+ | USAMO 2000, Bài 4 | một mình một hàng hoặc một cột
Tìm số nguyên dương $n$ nhỏ nhất sao cho khi tô màu $n$ ô bất kì của bàn cờ $1000\times1000$ thì luôn có ba ô được tô mà tâm của chúng là ba đỉnh của một tam giác vuông có hai cạnh góc vuông song song với cạnh bàn cờ.
@goi Nếu không có tam giác như thế thì mỗi ô được tô có tính chất gì về hàng và cột của nó?
@giai
**1. Chặn trên khi không có tam giác.** Mỗi ô được tô phải là ô được tô duy nhất trong hàng của nó, hoặc duy nhất trong cột của nó; nếu không, nó cùng với một ô cùng hàng và một ô cùng cột tạo thành tam giác vuông.

Gọi $x$ là số ô được tô duy nhất trong hàng, $y$ là số ô được tô duy nhất trong cột. Nếu $x=1000$ thì mỗi hàng có đúng một ô được tô, tổng cộng $1000$ ô. Tương tự với $y=1000$. Nếu $x,y\le999$ thì số ô được tô không quá $x+y\le1998$.

**2. Ví dụ $1998$ ô.** Tô tất cả các ô của hàng đầu và cột đầu, trừ ô góc chung. Không có tam giác vuông như thế.
@dap $n=1999$.
@het

@bai 6 | tinh+ | | chia nhóm sáu số
Tìm số nguyên dương $n$ nhỏ nhất sao cho mọi tập con có $n$ phần tử của $\{1,2,\dots,100\}$ đều chứa ba số đôi một nguyên tố cùng nhau.
@goi Có bao nhiêu số chia hết cho $2$ hoặc $3$? Trong sáu số liên tiếp $6k+1,\dots,6k+6$, chọn năm số thì sao?
@giai
**1. $n\ge68$.** Số các số chia hết cho $2$ hoặc $3$ là $50+33-16=67$. Trong ba số bất kì của tập này có hai số cùng chia hết cho $2$ hoặc cùng chia hết cho $3$.

**2. Nhận xét.** Trong năm số bất kì lấy từ $6k+1,\dots,6k+6$ có ba số đôi một nguyên tố cùng nhau. Nếu có cả $6k+1,6k+3,6k+5$ thì chọn ba số này. Nếu thiếu một trong ba số đó thì có tất cả các số còn lại, chọn lần lượt: thiếu $6k+1$ thì chọn $6k+2,6k+3,6k+5$; thiếu $6k+3$ thì chọn $6k+1,6k+2,6k+5$; thiếu $6k+5$ thì chọn $6k+1,6k+2,6k+3$.

**3. $n=68$ là đủ.** Chia $1,\dots,96$ thành $16$ nhóm sáu số. Nếu có nhóm được chọn ít nhất năm số thì xong. Nếu không, từ $1$ đến $96$ chọn không quá $64$ số, nên cả bốn số $97,98,99,100$ được chọn, và $97,98,99$ đôi một nguyên tố cùng nhau.
@dap $68$.
@het

@bai 7 | de | USAMO 1979, Bài 5 | chia thành lớp
Một tổ chức có $n$ thành viên và có $n+1$ uỷ ban, mỗi uỷ ban gồm đúng ba thành viên, hai uỷ ban bất kì không trùng nhau. Chứng minh rằng có hai uỷ ban có đúng một thành viên chung.
@goi Giả sử trái lại: hai uỷ ban bất kì có $0$ hoặc $2$ thành viên chung. Quan hệ "có hai thành viên chung" có bắc cầu không?
@giai
**1. Giả sử trái lại.** Hai uỷ ban khác nhau có $0$ hoặc $2$ thành viên chung. Nếu $A,B$ có $2$ người chung và $B,C$ có $2$ người chung thì hai cặp này đều nằm trong ba người của $B$ nên có người chung, $A$ và $C$ có ít nhất một, do đó đúng hai người chung (nếu $A\ne C$). Vậy các uỷ ban chia thành các lớp: cùng lớp thì có $2$ người chung, khác lớp thì không có người chung.

**2. Một lớp có $m$ uỷ ban gồm ít nhất $m$ người.** $m=1$: có $3$ người. $m\ge2$: lấy $A=\{a,b,c\}$, $B=\{a,b,d\}$ trong lớp.

- Nếu mọi uỷ ban của lớp đều chứa $\{a,b\}$ thì có $m+2$ người.
- Nếu có uỷ ban $C$ không chứa cả $a$ và $b$, chẳng hạn không chứa $b$, thì $C$ có hai người chung với $A$ và với $B$ nên $C=\{a,c,d\}$. Một uỷ ban khác của lớp có hai người chung với cả ba uỷ ban $A,B,C$ thì phải nằm trong $\{a,b,c,d\}$ (nếu có người thứ năm $e$ thì hai người còn lại phải thuộc cả $A$, $B$, $C$, nhưng ba tập này chỉ có chung $a$). Vậy $m\le4$ và lớp có $4$ người.

**3. Kết luận.** Các lớp gồm những người khác nhau, nên tổng số uỷ ban không quá $n$, trái giả thiết.
@het

@bai 8 | de | IMO 1991, Bài 3 | lập các bộ năm số
Cho $S=\{1,2,3,\dots,280\}$. Tìm số tự nhiên $n$ nhỏ nhất sao cho mọi tập con có $n$ phần tử của $S$ đều chứa năm số đôi một nguyên tố cùng nhau.
@goi Có bao nhiêu số chia hết cho ít nhất một trong các số $2,3,5,7$?
@goi Tập gồm $1$ và các số nguyên tố có $60$ phần tử. Ngoài ra hãy lập tám bộ, mỗi bộ gồm năm hợp số đôi một nguyên tố cùng nhau.
@giai
**1. $n\ge217$.** Dùng nguyên lý bù trừ, số các số của $S$ chia hết cho ít nhất một trong $2,3,5,7$ là
$$(140+93+56+40)-(46+28+20+18+13+8)+(9+6+4+2)-1=216.$$
Trong năm số bất kì của tập này có hai số cùng chia hết cho một trong $2,3,5,7$. Vậy $216$ phần tử chưa đủ.

**2. $n=217$ là đủ.** Giả sử tập $T\subset S$ có $217$ phần tử mà không chứa năm số đôi một nguyên tố cùng nhau. $S\setminus T$ có $63$ phần tử.

Tập $M$ gồm số $1$ và $59$ số nguyên tố nhỏ hơn $280$ có $60$ phần tử đôi một nguyên tố cùng nhau, nên $T$ chứa không quá $4$ số của $M$, $S\setminus T$ chứa ít nhất $56$ số của $M$. Vậy ngoài $M$, $S\setminus T$ có không quá $7$ số.

Xét tám bộ đôi một không có số chung, mỗi bộ gồm năm hợp số đôi một nguyên tố cùng nhau:
$$\begin{aligned}&\{4,9,25,49,169\},&&\{46,57,85,91,121\},\\&\{58,69,95,119,143\},&&\{62,87,115,133,187\},\\&\{74,93,145,161,209\},&&\{82,111,155,203,253\},\\&\{86,123,185,217,221\},&&\{94,129,205,259,247\}.\end{aligned}$$
Trong tám bộ có ít nhất một bộ không chứa số nào của $S\setminus T$, tức nằm trọn trong $T$, vô lí.
@dap $n=217$.
@het

@bai 9 | de+ | IMO 2006, Bài 2 | gán cạnh cho tam giác
Cho $P$ là đa giác đều $2006$ cạnh. Một đường chéo của $P$ gọi là tốt nếu hai đầu mút của nó chia biên của $P$ thành hai phần, mỗi phần gồm một số lẻ cạnh của $P$. Các cạnh của $P$ cũng được gọi là tốt. Chia $P$ thành các tam giác bởi $2003$ đường chéo, không có hai đường chéo nào có điểm chung ở bên trong $P$. Tìm số lớn nhất các tam giác cân có hai cạnh tốt trong cách chia như thế.
@goi Trong tam giác cân có hai cạnh tốt, hai cạnh tốt là hai cạnh nào?
@goi Gán cho mỗi tam giác như thế hai cạnh của $P$, sao cho các cạnh được gán không trùng nhau.
@giai
Gọi độ dài của một cung là số cạnh của $P$ thuộc cung đó. Gọi tam giác cân có hai cạnh tốt là tam giác đẹp.

**1. Hai cạnh tốt là hai cạnh bằng nhau.** Ba cung ứng với ba cạnh của một tam giác có tổng độ dài $2006$, là số chẵn, nên số cung lẻ là $0$ hoặc $2$. Hai cạnh bằng nhau cùng tốt hoặc cùng không tốt. Vậy tam giác đẹp $ABC$ có $AB=AC$ tốt, hai cung $AB$, $AC$ (không chứa đỉnh thứ ba) bằng nhau, có độ dài lẻ và nhỏ hơn $1003$.

**2. Gán cạnh.** Xét các tam giác đẹp theo thứ tự tổng độ dài hai cung bằng nhau tăng dần, gán cho mỗi tam giác một cạnh của $P$ trên mỗi cung trong hai cung đó, các cạnh được gán đôi một khác nhau. Ta chứng minh làm được.

Xét tam giác đẹp $ABC$ và cung $AB$. Các tam giác đã xét mà có cạnh được gán nằm trên cung $AB$: vì các tam giác không cắt nhau và có tổng hai cung không lớn hơn nên chúng nằm trong phần đa giác cắt bởi $AB$. Với tam giác đẹp $XYZ$ nằm trong phần này, cung của cạnh quay về phía $C$ lớn hơn nửa đường tròn, nên đó là cạnh đáy; hai cung bằng nhau của nó nằm trọn trong cung $AB$. Vậy mỗi tam giác như thế được gán đúng hai cạnh trên cung $AB$. Số cạnh đã gán trên cung $AB$ là chẵn, còn độ dài cung $AB$ là lẻ, nên còn ít nhất một cạnh chưa gán. Tương tự với cung $AC$.

**3. Chặn trên.** Mỗi tam giác đẹp được gán hai cạnh, nên có không quá $\dfrac{2006}2=1003$ tam giác đẹp.

**4. Ví dụ.** Nối các đỉnh cách nhau một đỉnh: $A_1A_3,A_3A_5,\dots,A_{2005}A_1$, được $1003$ tam giác $A_1A_2A_3,\dots$ mỗi tam giác có hai cạnh là hai cạnh của $P$. Phần còn lại chia tuỳ ý.
@dap $1003$.
@het

@bai 10 | tb | Motzkin – Straus | dồn trọng số
Cho đồ thị $G$ có các đỉnh $1,2,\dots,n$, trong đó có nhiều nhất $r$ đỉnh đôi một kề nhau. Cho các số thực không âm $x_1,\dots,x_n$ có tổng bằng $1$. Chứng minh rằng
$$\sum_{ij\text{ là cạnh}}x_ix_j\le\frac12\left(1-\frac1r\right).$$
Từ đó suy ra định lý Turán: đồ thị $n$ đỉnh có nhiều nhất $r$ đỉnh đôi một kề nhau thì có không quá $\dfrac12\left(1-\dfrac1r\right)n^2$ cạnh.
@goi Nếu hai đỉnh $i,j$ không kề nhau, giữ $x_i+x_j$ không đổi thì vế trái phụ thuộc $x_i$ như thế nào?
@giai
**1. Dồn trọng số.** Gọi $F$ là vế trái, $s_i$ là tổng các $x_k$ với $k$ kề $i$. Giả sử $i,j$ không kề nhau, $x_i,x_j>0$ và $s_i\ge s_j$. Thay $(x_i,x_j)$ bởi $(x_i+x_j,0)$. Các số hạng chứa $x_i$ hoặc $x_j$ có tổng $x_is_i+x_js_j$, đổi thành $(x_i+x_j)s_i$, không giảm. Số các $x_k$ dương giảm $1$.

**2. Khi không dồn được nữa.** Các đỉnh có $x_k>0$ đôi một kề nhau, gồm $t\le r$ đỉnh. Khi đó
$$F=\sum_{i<j}x_ix_j=\frac12\left(1-\sum x_i^2\right)\le\frac12\left(1-\frac1t\right)\le\frac12\left(1-\frac1r\right).$$

**3. Định lý Turán.** Lấy $x_1=\dots=x_n=\dfrac1n$: $F=\dfrac e{n^2}$ với $e$ là số cạnh. Vậy $e\le\dfrac12\left(1-\dfrac1r\right)n^2$.
@het

@bai 11 | tb+ | Bollobás | xếp hàng ngẫu nhiên
Cho $a,b\ge1$ và các tập $A_1,\dots,A_m$, $B_1,\dots,B_m$ với $|A_i|=a$, $|B_i|=b$, $A_i\cap B_i=\varnothing$ với mọi $i$, $A_i\cap B_j\ne\varnothing$ với mọi $i\ne j$. Chứng minh rằng $m\le\dbinom{a+b}a$.
@goi Xếp tất cả các phần tử thành hàng. Xét các cách xếp mà mọi phần tử của $A_i$ đứng trước mọi phần tử của $B_i$.
@giai
**1. Đếm cách xếp.** Gọi $X$ là hợp tất cả các tập, $|X|=N$. Với mỗi $i$, gọi $S_i$ là tập các cách xếp $X$ thành hàng mà mọi phần tử của $A_i$ đứng trước mọi phần tử của $B_i$. Trong $a+b$ phần tử của $A_i\cup B_i$, tỉ lệ thứ tự có $a$ phần tử của $A_i$ đứng trước là $\dfrac{a!\,b!}{(a+b)!}$. Vậy $|S_i|=\dfrac{N!}{\binom{a+b}a}$.

**2. Các $S_i$ đôi một rời nhau.** Giả sử một cách xếp thuộc cả $S_i$ và $S_j$, $i\ne j$. Lấy $x\in A_i\cap B_j$, $y\in A_j\cap B_i$. Vì thuộc $S_i$ nên $x$ đứng trước $y$; vì thuộc $S_j$ nên $y$ đứng trước $x$, vô lí.

**3. Kết luận.** $m\cdot\dfrac{N!}{\binom{a+b}a}\le N!$, suy ra $m\le\dbinom{a+b}a$.
@het

@bai 12 | tst | IMO 2014, Bài 6 | cấu hình tối đại
Một tập các đường thẳng trong mặt phẳng gọi là ở vị trí tổng quát nếu không có hai đường nào song song và không có ba đường nào đồng quy. Một tập các đường thẳng ở vị trí tổng quát chia mặt phẳng thành các miền, trong đó có những miền có diện tích hữu hạn. Chứng minh rằng trong mọi tập $n$ đường thẳng ở vị trí tổng quát đều có thể tô xanh ít nhất $\sqrt n$ đường sao cho không có miền hữu hạn nào có biên hoàn toàn xanh.
@goi Lấy một cách tô không thể tô thêm. Với mỗi đường không xanh, có miền nào đặc biệt?
@goi Gán mỗi đường không xanh với một giao điểm của hai đường xanh. Mỗi giao điểm được gán bao nhiêu lần?
@giai
**1. Cách tô tối đại.** Tô xanh từng đường sao cho không có miền hữu hạn nào có biên hoàn toàn xanh, đến khi không tô thêm được. Giả sử có $k$ đường xanh, các đường còn lại gọi là đỏ. Với mỗi đường đỏ $\ell$, nếu tô xanh $\ell$ thì có miền hữu hạn có biên hoàn toàn xanh; vậy có một miền hữu hạn $A$ mà cạnh nằm trên $\ell$ là cạnh đỏ duy nhất.

**2. Gán.** Đi trên biên của $A$ theo chiều kim đồng hồ, gọi $r',r$ là hai đỉnh liên tiếp nằm trên $\ell$, $b$ là đỉnh tiếp theo sau $r$. $A$ có đúng một cạnh đỏ là $r'r$ nên hai cạnh của $A$ tại $b$ đều xanh, $b$ là giao điểm của hai đường xanh. Gán đường $\ell$ với điểm $b$, ta nói $\ell$ đi vào $b$ theo tia từ $b$ qua $r$.

**3. Mỗi giao điểm xanh được gán với không quá hai đường đỏ.** Tại $b$ có hai đường xanh, tạo thành bốn tia. Miền $A$ ứng với tia qua $r$ nằm trong góc giữa tia này và tia kế tiếp theo một chiều cố định (do luôn đi theo chiều kim đồng hồ). Giả sử hai tia kề nhau $t_1$, $t_2$ đều được dùng, bởi hai đường $\ell_1$, $\ell_2$, với miền $A$ của $t_1$ nằm giữa $t_1$ và $t_2$. Đỉnh của $A$ trên $t_2$ kề với $b$ chính là giao điểm gần $b$ nhất trên $t_2$, nằm trên đường đỏ $\ell_2$. Miền $A$ chỉ có một cạnh đỏ, nên cạnh đỏ của $A$ tại đỉnh này nằm trên $\ell_1$, tức $\ell_2=\ell_1$.

Nếu có ít nhất ba đường đỏ khác nhau được gán với $b$ thì có ít nhất ba trong bốn tia được dùng, trong đó có hai cặp tia kề nhau, ba tia này ứng với cùng một đường, nên có không quá hai đường khác nhau, vô lí.

**4. Kết luận.** Có $\dbinom k2$ giao điểm xanh, nên $n-k\le2\dbinom k2=k^2-k$, tức $k\ge\sqrt n$.
@het
