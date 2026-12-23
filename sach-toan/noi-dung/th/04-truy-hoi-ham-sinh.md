# Truy hồi và hàm sinh

## Lý thuyết

Khi khó đếm trực tiếp cho $n$ tổng quát, gọi $a_n$ là số cách cần đếm rồi tìm hệ thức giữa $a_n$ và các số hạng trước. Ba bước:

1. Định nghĩa $a_n$ bằng lời, đủ rõ để tính được $a_1$, $a_2$ bằng tay.
2. Phân trường hợp theo phần tử cuối (hoặc đầu, hoặc phần tử lớn nhất). Nếu không ra hệ thức thì đặt thêm dãy phụ $b_n$ cho loại trạng thái còn thiếu.
3. Giải hệ thức, thử lại với $n$ nhỏ.

::: dl [Truy hồi tuyến tính cấp hai]
Cho $a_{n+1}=pa_n+qa_{n-1}$ với $q\ne0$ và phương trình đặc trưng $x^2=px+q$.

1. Nếu có hai nghiệm phân biệt $x_1,x_2$ thì $a_n=Ax_1^n+Bx_2^n$.
2. Nếu có nghiệm kép $x_0$ thì $a_n=(A+Bn)x_0^n$.

Các hằng số $A,B$ tìm từ hai số hạng đầu.
:::

::: cm
Hai dãy $x_1^n$, $x_2^n$ (hoặc $x_0^n$, $nx_0^n$) thoả hệ thức; với nghiệm kép dùng $p=2x_0$, $q=-x_0^2$. Tổ hợp tuyến tính của chúng cũng thoả. Chọn được $A,B$ khớp hai số hạng đầu vì $x_1\ne x_2$ (hoặc $x_0\ne0$), sau đó hai dãy trùng nhau theo quy nạp.
:::

::: dn [Hàm sinh]
Hàm sinh của dãy $(a_n)_{n\ge0}$ là chuỗi $A(x)=a_0+a_1x+a_2x^2+\dots$ Chuỗi được cộng, nhân như đa thức, không cần xét sự hội tụ. Kí hiệu $[x^n]A(x)$ là hệ số của $x^n$, tức $a_n$.
:::

::: dl [Các khai triển cơ bản]
1. $\dfrac1{1-x}=1+x+x^2+\dots$, $\quad\dfrac{1-x^{m+1}}{1-x}=1+x+\dots+x^m$.
2. $\dfrac1{(1-x)^k}=\displaystyle\sum_{n\ge0}\binom{n+k-1}{k-1}x^n$.
3. $(1+x)^m=\displaystyle\sum_{n=0}^m\binom mnx^n$.
4. $[x^n]A(x)B(x)=a_0b_n+a_1b_{n-1}+\dots+a_nb_0$.
:::

::: cm
Ý 1 nhân chéo. Ý 2: hệ số của $x^n$ trong tích $k$ thừa số $(1+x+x^2+\dots)$ là số nghiệm nguyên không âm của $y_1+\dots+y_k=n$, dùng bài toán chia kẹo. Ý 3, 4 là phép nhân thông thường.
:::

::: cy
Nếu chọn độc lập các số $y_1\in S_1,\dots,y_k\in S_k$ thì số cách chọn có tổng bằng $n$ là hệ số của $x^n$ trong tích $\displaystyle\prod_{i=1}^k\sum_{s\in S_i}x^s$. Đây là cách dùng hàm sinh thông dụng nhất trong bài toán đếm.
:::

## Ví dụ

::: vd
Có bao nhiêu dãy độ dài $n$ gồm các số $0$ và $1$ mà không có hai số $1$ đứng cạnh nhau?
:::
::: lg
**1. Lập hệ thức.** Gọi $a_n$ là số dãy cần đếm. Nếu số cuối là $0$ thì $n-1$ số đầu là một dãy hợp lệ bất kì: $a_{n-1}$ dãy. Nếu số cuối là $1$ thì số trước nó là $0$, còn $n-2$ số đầu tuỳ ý hợp lệ: $a_{n-2}$ dãy. Vậy $a_n=a_{n-1}+a_{n-2}$ với $n\ge3$.

**2. Số hạng đầu.** $a_1=2$, $a_2=3$. Với dãy Fibonacci $F_1=F_2=1$ ta được $a_n=F_{n+2}$.
:::

::: vd
Có bao nhiêu cách lát bảng $3\times2n$ bằng các quân domino $1\times2$?
:::
::: lg
**1. Lập hệ thức.** Gọi $a_n$ là số cách, quy ước $a_0=1$. Xét đường dọc đầu tiên (tính từ trái, khác cạnh trái của bảng) không cắt quân domino nào; phần bên trái nó là bảng $3\times2k$ (số ô chẵn nên số cột chẵn).

- $k=1$: bảng $3\times2$ có $3$ cách lát.
- $k\ge2$: bảng $3\times2k$ không có đường dọc nào bên trong không cắt domino. Cột đầu phải có một domino dọc và một domino ngang; các domino ngang tiếp theo ở ba hàng bị ép buộc, nên chỉ có $2$ cách (domino dọc ở trên hoặc ở dưới).

Vậy $a_n=3a_{n-1}+2(a_{n-2}+a_{n-3}+\dots+a_0)$.

**2. Rút gọn.** Lấy hệ thức cho $n$ trừ hệ thức cho $n-1$: $a_n-a_{n-1}=3a_{n-1}-3a_{n-2}+2a_{n-2}$, tức $a_n=4a_{n-1}-a_{n-2}$ với $n\ge2$; $a_0=1$, $a_1=3$.

**3. Giải.** $x^2-4x+1=0$ có nghiệm $2\pm\sqrt3$. Từ $a_0=1$, $a_1=3$:
$$a_n=\frac{3+\sqrt3}6(2+\sqrt3)^n+\frac{3-\sqrt3}6(2-\sqrt3)^n.$$

**Thử lại.** $a_2=4\cdot3-1=11$; hệ thức ở bước 1 cũng cho $3\cdot3+2=11$.
:::

::: vd [IMO 1979, Bài 6]
Gọi $A$ và $E$ là hai đỉnh đối diện của một bát giác đều. Một con ếch bắt đầu nhảy từ đỉnh $A$. Từ mỗi đỉnh khác $E$ nó nhảy sang một trong hai đỉnh kề; khi đến $E$ thì dừng lại. Gọi $a_n$ là số đường nhảy khác nhau gồm đúng $n$ bước và kết thúc ở $E$. Chứng minh rằng
$$a_{2n-1}=0,\qquad a_{2n}=\frac1{\sqrt2}\left((2+\sqrt2)^{n-1}-(2-\sqrt2)^{n-1}\right),\quad n=1,2,3,\dots$$
:::
::: lg
Gọi các đỉnh theo vòng là $A,B,C,D,E,F,G,H$.

**1. Số bước lẻ.** Tô xen kẽ hai màu các đỉnh, mỗi bước đổi màu, $A$ và $E$ cùng màu. Vậy $a_{2n-1}=0$.

**2. Đặt dãy phụ.** Gọi $b_n$ là số đường nhảy gồm đúng $n$ bước, xuất phát từ $C$ (hoặc từ $G$, do đối xứng) và kết thúc ở $E$. Xét hai bước đầu tiên:

- Từ $A$, sau hai bước ở lại $A$ bằng $2$ cách ($ABA$, $AHA$) hoặc đến $C$, đến $G$, mỗi nơi $1$ cách: $a_{2n}=2a_{2n-2}+2b_{2n-2}$.
- Từ $C$, sau hai bước ở lại $C$ bằng $2$ cách ($CBC$, $CDC$), đến $A$ bằng $1$ cách, hoặc đến $E$ và dừng lại. Với $n\ge2$: $b_{2n}=2b_{2n-2}+a_{2n-2}$.

**3. Khử dãy phụ.** Từ hệ thức đầu $b_{2n-2}=\dfrac{a_{2n}}2-a_{2n-2}$. Thay vào hệ thức sau:
$$\frac{a_{2n+2}}2-a_{2n}=a_{2n}-2a_{2n-2}+a_{2n-2}\ \Rightarrow\ a_{2n+2}=4a_{2n}-2a_{2n-2}.$$

**4. Giải.** $a_2=0$, $b_2=1$, $a_4=2$. Phương trình $x^2-4x+2=0$ có nghiệm $2\pm\sqrt2$. Với $u_n=a_{2n}$, $u_1=0$, $u_2=2$: $u_n=\dfrac1{\sqrt2}\left((2+\sqrt2)^{n-1}-(2-\sqrt2)^{n-1}\right)$, đúng với $n=1$ ($0$) và $n=2$ ($\dfrac{2\sqrt2}{\sqrt2}=2$).
:::

::: vd [Vé hạnh phúc]
Một chiếc vé có sáu chữ số từ $000000$ đến $999999$ gọi là hạnh phúc nếu tổng ba chữ số đầu bằng tổng ba chữ số cuối. Có bao nhiêu vé hạnh phúc?
:::
::: lg
**1. Đưa về một tổng.** Thay ba chữ số cuối $d,e,f$ bởi $9-d,9-e,9-f$. Vé hạnh phúc ứng với bộ sáu chữ số có tổng $27$, và đây là song ánh.

**2. Dùng hàm sinh.** Số bộ sáu chữ số có tổng $27$ là
$$[x^{27}]\left(\frac{1-x^{10}}{1-x}\right)^6=[x^{27}]\left(1-6x^{10}+15x^{20}-\dots\right)\sum_{n\ge0}\binom{n+5}5x^n.$$

**3. Tính.** $\dbinom{32}5-6\dbinom{22}5+15\dbinom{12}5=201376-158004+11880=55252$.
:::

@bai 1 | dt | | lát bảng
Có bao nhiêu cách lát bảng $2\times n$ bằng các quân $1\times2$ (được xoay) và $2\times2$?
@goi Xét cột cuối cùng được phủ bằng gì.
@giai
**1. Lập hệ thức.** Gọi $a_n$ là số cách. Cột cuối phủ bởi một quân dọc: $a_{n-1}$ cách. Hai cột cuối phủ bởi hai quân ngang hoặc một quân $2\times2$: $2a_{n-2}$ cách. Vậy $a_n=a_{n-1}+2a_{n-2}$, $a_1=1$, $a_2=3$.

**2. Giải.** $x^2-x-2=0$ có nghiệm $2$ và $-1$: $a_n=A\cdot2^n+B(-1)^n$, $2A-B=1$, $4A+B=3$ cho $A=\dfrac23$, $B=\dfrac13$.
@dap $\dfrac{2^{n+1}+(-1)^n}3$.
@het

@bai 2 | dt | | dãy không có hai số $0$ liền nhau
Có bao nhiêu dãy độ dài $n$ lập từ các số $0,1,2$ sao cho không có hai số $0$ đứng cạnh nhau?
@goi Phân trường hợp theo số cuối cùng.
@giai
**1. Lập hệ thức.** Gọi $a_n$ là số dãy. Số cuối khác $0$: $2a_{n-1}$ dãy. Số cuối bằng $0$ thì số trước nó là $1$ hoặc $2$: $2a_{n-2}$ dãy. Vậy $a_n=2a_{n-1}+2a_{n-2}$, $a_1=3$, $a_2=8$; quy ước $a_0=1$ thì hệ thức đúng từ $n=2$.

**2. Giải.** $x^2-2x-2=0$ có nghiệm $1\pm\sqrt3$. $a_n=A(1+\sqrt3)^n+B(1-\sqrt3)^n$ với $A+B=1$, $(A+B)+\sqrt3(A-B)=3$, suy ra $A-B=\dfrac2{\sqrt3}$.
@dap $a_n=\dfrac{(3+2\sqrt3)(1+\sqrt3)^n+(3-2\sqrt3)(1-\sqrt3)^n}6$.
@het

@bai 3 | dt+ | | tô màu vòng tròn
Một hình tròn được chia thành $n\ge2$ hình quạt. Có bao nhiêu cách tô mỗi hình quạt bằng một trong $k\ge2$ màu sao cho hai hình quạt kề nhau có màu khác nhau?
@goi Tô lần lượt không để ý hình cuối và hình đầu, rồi tách trường hợp hai hình này cùng màu.
@giai
**1. Lập hệ thức.** Gọi $a_n$ là số cách tô. Tô lần lượt $n$ hình sao cho mỗi hình khác màu hình ngay trước: $k(k-1)^{n-1}$ cách. Các cách này gồm hai loại: hình cuối khác màu hình đầu ($a_n$ cách), hình cuối cùng màu hình đầu (gộp hai hình lại, được $a_{n-1}$ cách). Vậy $a_n+a_{n-1}=k(k-1)^{n-1}$ với $n\ge3$, $a_2=k(k-1)$.

**2. Giải.** Đặt $b_n=a_n-(k-1)^n$: $b_n+b_{n-1}=k(k-1)^{n-1}-(k-1)^n-(k-1)^{n-1}=0$. Vậy $b_n=(-1)^nb_2=(-1)^n(k-1)$.
@dap $(k-1)^n+(-1)^n(k-1)$.
@het

@bai 4 | dt+ | | dãy phụ theo mod $3$
Có bao nhiêu số có $n$ chữ số, các chữ số đều thuộc $\{2,3,7,9\}$, và chia hết cho $3$?
@goi Gọi $a_n$ là số các số chia hết cho $3$. Còn lại bao nhiêu số?
@giai
**1. Lập hệ thức.** Có $4^n$ số lập từ bốn chữ số đã cho, gọi $a_n$ là số các số chia hết cho $3$. Trong bốn chữ số có $3,9$ chia hết cho $3$; $7$ chia $3$ dư $1$; $2$ dư $2$. Bỏ chữ số cuối của số có $n+1$ chữ số:

- phần còn lại chia hết cho $3$: chữ số cuối là $3$ hoặc $9$, có $2$ cách;
- phần còn lại không chia hết cho $3$: chữ số cuối có đúng $1$ cách.

Vậy $a_{n+1}=2a_n+(4^n-a_n)=a_n+4^n$.

**2. Giải.** $a_1=2$ nên $a_n=2+4+4^2+\dots+4^{n-1}=2+\dfrac{4^n-4}3=\dfrac{4^n+2}3$.
@dap $\dfrac{4^n+2}3$.
@het

@bai 5 | tinh | | hoán vị gần đồng nhất
Có bao nhiêu hoán vị $(a_1,a_2,\dots,a_n)$ của $1,2,\dots,n$ thoả mãn $|a_i-i|\le1$ với mọi $i$? Có bao nhiêu hoán vị thoả mãn $a_i\ge i-1$ với mọi $i$?
@goi Số $n$ (câu đầu) và số $1$ (câu sau) đứng ở đâu?
@giai
**1. Câu đầu.** Gọi $x_n$ là số hoán vị. $a_n\in\{n,n-1\}$. Nếu $a_n=n$ còn $x_{n-1}$ cách. Nếu $a_n=n-1$ thì số $n$ chỉ có thể ở vị trí $n-1$, còn $x_{n-2}$ cách. $x_n=x_{n-1}+x_{n-2}$, $x_1=1$, $x_2=2$, nên $x_n=F_{n+1}$ với dãy Fibonacci $F_1=F_2=1$.

**2. Câu sau.** Số $1$ chỉ đứng được ở vị trí $i\le2$. Chọn lần lượt chỗ cho $1,2,\dots,n$: số $k<n$ đứng ở vị trí không quá $k+1$, trong $k+1$ vị trí đầu đã có $k-1$ vị trí bị chiếm, còn $2$ cách; số $n$ còn $1$ cách. Có $2^{n-1}$ hoán vị.
@dap $F_{n+1}$; $2^{n-1}$.
@het

@bai 6 | tinh | | tổng thành các phần
Một cách phân tích số nguyên dương $n$ là một cách viết $n$ thành tổng của một hay nhiều số nguyên dương, có kể thứ tự. Tính

a) số cách phân tích $n$;

b) số cách phân tích $n$ thành các số lẻ;

c) số cách phân tích $n$ thành các số lớn hơn $1$ ($n\ge2$).
@goi a) Đặt vách ngăn. b), c) Xét số cuối cùng, so số cách của $n$ với số cách của các số nhỏ hơn.
@giai
**1. Câu a.** Xếp $n$ viên kẹo thành hàng, mỗi khe trong $n-1$ khe có đặt vách hay không: $2^{n-1}$ cách.

**2. Câu b.** Gọi $b_n$ là số cách. Nếu số cuối bằng $1$, bỏ đi còn một cách phân tích của $n-1$. Nếu số cuối $\ge3$, bớt nó đi $2$ được một cách phân tích của $n-2$ thành các số lẻ. Vậy $b_n=b_{n-1}+b_{n-2}$, $b_1=b_2=1$, $b_n=F_n$.

**3. Câu c.** Gọi $c_n$ là số cách. Nếu số cuối bằng $2$, bỏ đi còn cách phân tích của $n-2$ (với $n\ge4$). Nếu số cuối $\ge3$, bớt $1$ được cách phân tích của $n-1$. Vậy $c_n=c_{n-1}+c_{n-2}$, $c_2=c_3=1$, $c_n=F_{n-1}$.
@dap a) $2^{n-1}$; b) $F_n$; c) $F_{n-1}$ (dãy Fibonacci $F_1=F_2=1$).
@het

@bai 7 | tinh+ | | tách hai dãy
Có bao nhiêu tập con của $\{1,2,\dots,2n\}$ không chứa hai phần tử nào hơn kém nhau đúng $2$ đơn vị?
@goi Các số chẵn và các số lẻ có ảnh hưởng đến nhau không?
@giai
**1. Tách.** Hai số hơn kém nhau $2$ đơn vị cùng tính chẵn lẻ. Vậy chọn độc lập một tập con của $\{1,3,\dots,2n-1\}$ và một tập con của $\{2,4,\dots,2n\}$, mỗi tập không chứa hai phần tử liên tiếp trong dãy của nó.

**2. Đếm mỗi phần.** Mỗi dãy có $n$ số; tập con không có hai phần tử liên tiếp ứng với dãy $0,1$ độ dài $n$ không có hai số $1$ cạnh nhau, có $F_{n+2}$ tập.

**3. Kết luận.** Có $F_{n+2}^2$ tập con.
@dap $F_{n+2}^2$ (dãy Fibonacci $F_1=F_2=1$).
@het

@bai 8 | tinh+ | | dãy Catalan
Trên một đường tròn cho $2n$ điểm. Có bao nhiêu cách nối chúng thành $n$ dây cung đôi một không có điểm chung? Lập hệ thức truy hồi rồi dùng kết quả $C_n=\dfrac1{n+1}\dbinom{2n}n$ của chương trước để kết luận.
@goi Dây nối từ điểm thứ nhất chia các điểm còn lại thành hai nhóm.
@giai
**1. Lập hệ thức.** Gọi $d_n$ là số cách, $d_0=1$. Đánh số các điểm theo vòng là $1,\dots,2n$. Điểm $1$ nối với điểm $j$; ở mỗi bên của dây này phải có số chẵn điểm, nên $j=2k+2$ với $0\le k\le n-1$, một bên có $2k$ điểm, bên kia có $2(n-1-k)$ điểm. Vậy
$$d_n=\sum_{k=0}^{n-1}d_kd_{n-1-k}.$$

**2. Số đường đi cũng thoả hệ thức này.** Xét các đường đi từ $(0,0)$ đến $(n,n)$ không vượt lên trên $y=x$. Gọi $(k+1,k+1)$ là điểm đầu tiên sau $(0,0)$ mà đường đi gặp lại $y=x$. Đoạn từ $(1,0)$ đến $(k+1,k)$ không vượt lên trên đường thẳng $y=x-1$: $C_k$ cách. Đoạn còn lại: $C_{n-1-k}$ cách. Vậy $C_n=\displaystyle\sum_{k=0}^{n-1}C_kC_{n-1-k}$, $C_0=1$.

**3. Kết luận.** Hai dãy có cùng số hạng đầu và cùng hệ thức nên $d_n=C_n=\dfrac1{n+1}\dbinom{2n}n$.
@dap $\dfrac1{n+1}\dbinom{2n}n$.
@het

@bai 9 | de | IMO 2011, Bài 4 | xét quả nhẹ nhất
Cho $n$ nguyên dương, một chiếc cân đĩa và $n$ quả cân có trọng lượng $2^0,2^1,\dots,2^{n-1}$. Đặt lần lượt từng quả cân lên cân, mỗi bước chọn một quả chưa đặt và đặt lên đĩa trái hoặc đĩa phải, cho đến khi đặt hết, sao cho không lúc nào đĩa phải nặng hơn đĩa trái. Có bao nhiêu cách thực hiện?
@goi Xét thời điểm đặt quả nhẹ nhất. Bỏ quả này đi thì các quả còn lại có thoả điều kiện không?
@giai
**1. Nhận xét.** Gọi $f(n)$ là số cách. Nhân đôi mọi trọng lượng không làm thay đổi điều kiện, nên với các quả $2^1,\dots,2^{n-1}$ có $f(n-1)$ cách.

**2. Bỏ quả nhẹ nhất.** Ở một thời điểm bất kì, nếu trên cân có quả khác quả $2^0$ thì tổng trọng lượng các quả khác quả $2^0$ trên hai đĩa chênh lệch một số chẵn khác $0$ (quả nặng nhất nặng hơn tổng tất cả các quả nhẹ hơn), tức ít nhất $2$. Vì vậy quả $2^0$ không ảnh hưởng đến việc bên nào nặng hơn. Do đó bỏ quả $2^0$ khỏi một cách đúng ta được một cách đúng với $n-1$ quả còn lại.

**3. Thêm lại quả nhẹ nhất.** Với mỗi cách đúng của $n-1$ quả, chèn bước đặt quả $2^0$:

- vào đầu tiên: phải đặt lên đĩa trái, $1$ cách;
- vào sau một trong $n-1$ bước kia: đặt đĩa nào cũng được, $2(n-1)$ cách.

Vậy $f(n)=(2n-1)f(n-1)$, $f(1)=1$.

**4. Kết luận.** $f(n)=1\cdot3\cdot5\cdots(2n-1)$.
@dap $1\cdot3\cdot5\cdots(2n-1)$.
@het

@bai 10 | de | Euler | hai hàm sinh bằng nhau
Chứng minh rằng với mọi $n\ge1$, số cách viết $n$ thành tổng các số nguyên dương lẻ (không kể thứ tự) bằng số cách viết $n$ thành tổng các số nguyên dương đôi một khác nhau (không kể thứ tự).
@goi Viết hàm sinh của mỗi dãy dưới dạng tích.
@goi $1+x^k=\dfrac{1-x^{2k}}{1-x^k}$.
@giai
**1. Hàm sinh.** Mỗi số $k$ chỉ được dùng $0$ hoặc $1$ lần: hàm sinh là $D(x)=\displaystyle\prod_{k\ge1}(1+x^k)$. Chỉ dùng số lẻ, mỗi số dùng bao nhiêu lần cũng được: $L(x)=\displaystyle\prod_{k\text{ lẻ}}(1+x^k+x^{2k}+\dots)=\prod_{k\text{ lẻ}}\frac1{1-x^k}$. (Khi tính hệ số của $x^n$ chỉ cần các thừa số có $k\le n$.)

**2. Biến đổi.**
$$D(x)=\prod_{k\ge1}\frac{1-x^{2k}}{1-x^k}=\frac{\prod_{k\ge1}(1-x^{2k})}{\prod_{k\text{ chẵn}}(1-x^k)\prod_{k\text{ lẻ}}(1-x^k)}=\prod_{k\text{ lẻ}}\frac1{1-x^k}=L(x).$$

**3. Kết luận.** Hệ số của $x^n$ ở hai vế bằng nhau.
@het

@bai 11 | tb | Putnam 2003, Bài A6 | hàm sinh của hai tập
Với tập $S$ gồm các số nguyên không âm, gọi $r_S(n)$ là số cặp có thứ tự $(s_1,s_2)$ với $s_1,s_2\in S$, $s_1\ne s_2$, $s_1+s_2=n$. Có thể chia tập các số nguyên không âm thành hai tập $A$, $B$ rời nhau sao cho $r_A(n)=r_B(n)$ với mọi $n$ hay không?
@goi Viết hàm sinh $A(x)=\displaystyle\sum_{a\in A}x^a$. Hàm sinh của $r_A$ là gì?
@goi Đặt $F(x)=A(x)-B(x)$, tìm hệ thức giữa $F(x)$ và $F(x^2)$.
@giai
**1. Chuyển sang hàm sinh.** $A(x)=\displaystyle\sum_{a\in A}x^a$, $B(x)=\displaystyle\sum_{b\in B}x^b$. Hàm sinh của $r_A$ là $A(x)^2-A(x^2)$. Điều kiện đề bài tương đương
$$A(x)^2-A(x^2)=B(x)^2-B(x^2),\qquad A(x)+B(x)=\frac1{1-x}.$$

**2. Đặt $F(x)=A(x)-B(x)$.** Điều kiện thành $F(x)(A(x)+B(x))=F(x^2)$, tức $F(x)=(1-x)F(x^2)$.

**3. Chọn $F$.** Lấy $F(x)=\displaystyle\prod_{k\ge0}\left(1-x^{2^k}\right)$, thoả $F(x)=(1-x)F(x^2)$. Khai triển: mỗi $n$ viết duy nhất thành tổng các luỹ thừa phân biệt của $2$, nên hệ số của $x^n$ là $(-1)^{s(n)}$, với $s(n)$ là số chữ số $1$ trong hệ nhị phân của $n$.

**4. Kết luận.** Lấy $A$ gồm các số có $s(n)$ chẵn, $B$ gồm các số có $s(n)$ lẻ. Khi đó $A(x)+B(x)=\dfrac1{1-x}$, $A(x)-B(x)=F(x)$, các phép biến đổi trên đảo ngược được nên $r_A(n)=r_B(n)$ với mọi $n$.
@dap Có.
@het

@bai 12 | tb+ | Erdős, Selfridge | tổng từng cặp
Cho $a_1,\dots,a_n$ và $b_1,\dots,b_n$ là hai bộ số nguyên dương khác nhau (không phải là hoán vị của nhau), $n\ge2$. Giả sử các tổng $a_i+a_j$ $(i<j)$ và các tổng $b_i+b_j$ $(i<j)$, kể cả số lần lặp lại, trùng nhau. Chứng minh rằng $n$ là một luỹ thừa của $2$.
@goi Đặt $f(x)=\sum x^{a_i}$, $g(x)=\sum x^{b_i}$. Viết giả thiết theo $f(x)^2$ và $f(x^2)$.
@goi $f(1)=g(1)=n$ nên $f(x)-g(x)$ chia hết cho $(x-1)^k$ với $k$ lớn nhất nào đó.
@giai
**1. Chuyển sang đa thức.** Đặt $f(x)=\sum x^{a_i}$, $g(x)=\sum x^{b_i}$. Giả thiết cho $f(x)^2-f(x^2)=g(x)^2-g(x^2)$, tức
$$\big(f(x)-g(x)\big)\big(f(x)+g(x)\big)=f(x^2)-g(x^2).\tag{1}$$

**2. Tách nhân tử $x-1$.** $f\ne g$ và $f(1)-g(1)=n-n=0$, nên $f(x)-g(x)=(x-1)^kp(x)$ với $k\ge1$, $p(1)\ne0$. Thay vào (1):
$$(x-1)^kp(x)\big(f(x)+g(x)\big)=(x^2-1)^kp(x^2).$$
Chia cho $(x-1)^k$: $p(x)\big(f(x)+g(x)\big)=(x+1)^kp(x^2)$.

**3. Cho $x=1$.** $p(1)\cdot2n=2^kp(1)$, nên $n=2^{k-1}$.
@het

@bai 13 | tb+ | | căn của đơn vị
Cho $k\ge2$. Chứng minh rằng không thể chia tập các số nguyên dương thành $k$ cấp số cộng vô hạn có công sai $d_1<d_2<\dots<d_k$ đôi một khác nhau, đôi một rời nhau.
@goi Viết đẳng thức hàm sinh của các cấp số cộng.
@goi Cho $x$ dần đến một căn bậc $d_k$ nguyên thuỷ của $1$.
@giai
**1. Viết đẳng thức.** Giả sử chia được thành các cấp số cộng có số hạng đầu $a_i$, công sai $d_i$. Với $|x|<1$:
$$\frac x{1-x}=\sum_{i=1}^k\frac{x^{a_i}}{1-x^{d_i}}.\tag{1}$$

**2. Chọn điểm giới hạn.** Vì $d_k>d_1\ge1$ nên $d_k\ge2$. Lấy $\omega=\cos\dfrac{2\pi}{d_k}+i\sin\dfrac{2\pi}{d_k}$, cho $x=r\omega$ với $r\to1^-$. Vì $d_i<d_k$ nên $\omega^{d_i}\ne1$ với $i<k$, và $\omega\ne1$. Do đó vế trái và các số hạng $i<k$ có giới hạn hữu hạn.

**3. Mâu thuẫn.** Số hạng thứ $k$ có mẫu $1-r^{d_k}\to0$, tử có môđun dần tới $1$, nên môđun dần tới vô cực. Đẳng thức (1) không thể đúng.
@het
