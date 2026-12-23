# Đồng dư và định lý Trung Hoa

## Lý thuyết

::: dn
Cho $m$ nguyên dương. Hai số nguyên $a,b$ **đồng dư** theo mod $m$, viết $a\equiv b\pmod m$, nếu $m\mid a-b$.
:::

::: dl [Tính chất]
Cho $a\equiv b$ và $c\equiv d\pmod m$.

1. $a+c\equiv b+d$, $a-c\equiv b-d$, $ac\equiv bd$, $a^n\equiv b^n\pmod m$.
2. Với $P$ là đa thức hệ số nguyên thì $P(a)\equiv P(b)\pmod m$.
3. (Rút gọn) $ka\equiv kb\pmod m$ khi và chỉ khi $a\equiv b\pmod{\frac{m}{(k,m)}}$. Riêng khi $(k,m)=1$ thì được chia hai vế cho $k$.
4. $a\equiv b$ theo mod $m_1$ và mod $m_2$ khi và chỉ khi $a\equiv b\pmod{[m_1,m_2]}$.
:::

::: cm
Tính chất 1: $ac-bd=c(a-b)+b(c-d)$. Tính chất 2 suy từ 1. Tính chất 3: đặt $g=(k,m)$, $k=gk'$, $m=gm'$ thì $gm'\mid gk'(a-b)$ tương đương $m'\mid k'(a-b)$, mà $(m',k')=1$ nên tương đương $m'\mid a-b$. Tính chất 4: $a-b$ là bội chung của $m_1,m_2$ khi và chỉ khi nó là bội của $[m_1,m_2]$.
:::

::: dl [Số nghịch đảo]
Tồn tại $x$ để $ax\equiv1\pmod m$ khi và chỉ khi $(a,m)=1$. Khi đó $x$ duy nhất theo mod $m$, gọi là **nghịch đảo** của $a$, kí hiệu $a^{-1}$.
:::

::: cm
$ax\equiv1\pmod m$ có nghiệm khi và chỉ khi $ax+my=1$ có nghiệm nguyên, theo Bézout là $(a,m)=1$. Nếu $ax\equiv ax'\equiv1$ thì chia cho $a$ được $x\equiv x'$.
:::

::: dl [Hệ thặng dư]
Cho $(a,m)=1$ và $b$ nguyên. Nếu $\{x_1,\dots,x_m\}$ là hệ thặng dư đầy đủ mod $m$ thì $\{ax_1+b,\dots,ax_m+b\}$ cũng là hệ thặng dư đầy đủ mod $m$. Nếu $\{y_1,\dots,y_k\}$ là hệ thặng dư thu gọn mod $m$ thì $\{ay_1,\dots,ay_k\}$ cũng là hệ thặng dư thu gọn mod $m$.
:::

::: cm
Các số $ax_i+b$ đôi một không đồng dư vì $ax_i\equiv ax_j$ suy ra $x_i\equiv x_j$; có đủ $m$ số nên là hệ đầy đủ. Các số $ay_i$ nguyên tố cùng nhau với $m$ và đôi một không đồng dư, có đủ $k$ số nên là hệ thu gọn.
:::

::: dl [Định lý Trung Hoa về phần dư]
Cho $m_1,\dots,m_k$ đôi một nguyên tố cùng nhau và $a_1,\dots,a_k$ là các số nguyên bất kì. Hệ
$$x\equiv a_1\pmod{m_1},\quad\dots,\quad x\equiv a_k\pmod{m_k}$$
có nghiệm, và nghiệm duy nhất theo mod $M=m_1m_2\cdots m_k$.
:::

::: cm
*Tồn tại.* Đặt $M_i=\dfrac M{m_i}$, có $(M_i,m_i)=1$. Gọi $N_i$ là nghịch đảo của $M_i$ theo mod $m_i$. Số $x=\sum a_iM_iN_i$ thoả mãn vì theo mod $m_j$ mọi hạng tử với $i\ne j$ đều bằng $0$, còn hạng tử thứ $j$ bằng $a_j$.

*Duy nhất.* Hai nghiệm $x,x'$ thì $m_i\mid x-x'$ với mọi $i$, mà các $m_i$ đôi một nguyên tố cùng nhau nên $M\mid x-x'$.
:::

::: dl [Số dư của luỹ thừa]
Các số dư có thể có của số chính phương và số lập phương:

- $x^2$ chia cho $3$: $0,1$; chia cho $4$: $0,1$; chia cho $5$: $0,1,4$; chia cho $7$: $0,1,2,4$; chia cho $8$: $0,1,4$; chia cho $9$: $0,1,4,7$; chia cho $16$: $0,1,4,9$.
- $x^3$ chia cho $7$: $0,1,6$; chia cho $9$: $0,1,8$.
- $x^4$ chia cho $5$: $0,1$; chia cho $16$: $0,1$.
:::

::: cy
Chọn modulo nào? Gặp $x^k$ thì thử số nguyên tố $p$ sao cho $k\mid p-1$, vì khi đó $x^k$ nhận rất ít giá trị theo mod $p$: bình phương thử $3,4,5,8$; lập phương thử $7,9$; bậc bốn thử $5,16$; bậc năm thử $11$; bậc sáu thử $7,9,13$.
:::

## Ví dụ

::: vd
Tìm số tự nhiên nhỏ nhất chia cho $5$ dư $3$, chia cho $7$ dư $4$, chia cho $9$ dư $5$.
:::
::: lg
**1. Nhân đôi để đưa về một số dư.** Nếu $x\equiv3\pmod5$ thì $2x\equiv6\equiv1\pmod5$; $x\equiv4\pmod7$ thì $2x\equiv1\pmod7$; $x\equiv5\pmod9$ thì $2x\equiv1\pmod9$. Vì $2$ nguyên tố cùng nhau với $5,7,9$ nên các phép biến đổi là tương đương.

**2. Gộp lại.** $2x\equiv1\pmod{315}$, tức $2x\equiv316$, $x\equiv158\pmod{315}$.

**Thử lại.** $158=5\cdot31+3=7\cdot22+4=9\cdot17+5$, đúng.

**Đáp số:** $158$.
:::

::: vd
Chứng minh rằng với mọi số nguyên dương $n$, số $2^n+3^n$ không phải là số chính phương.
:::
::: lg
**1. $n$ lẻ.** $2^n+3^n\equiv(-1)^n=-1\equiv2\pmod3$, không là số chính phương.

**2. $n=2k$ chẵn.** $2^n+3^n=4^k+9^k\equiv2\cdot(-1)^k\equiv\pm2\pmod5$. Số chính phương chia cho $5$ chỉ dư $0,1,4$, nên không là số chính phương.
:::

::: vd [IMO 1989, Bài 5]
Chứng minh rằng với mọi số nguyên dương $n$, tồn tại $n$ số nguyên dương liên tiếp mà không số nào là luỹ thừa của một số nguyên tố.
:::
::: lg
**1. Ý tưởng.** Một số chia hết cho hai số nguyên tố khác nhau thì không là luỹ thừa của số nguyên tố.

**2. Dùng định lý Trung Hoa.** Lấy $2n$ số nguyên tố phân biệt $p_1,\dots,p_n,q_1,\dots,q_n$. Hệ
$$x\equiv-i\pmod{p_iq_i},\qquad i=1,2,\dots,n$$
có nghiệm $x$ nguyên dương vì các modulo đôi một nguyên tố cùng nhau.

**3. Kết luận.** Khi đó $x+i$ chia hết cho cả $p_i$ và $q_i$ với mọi $i$, nên $x+1,\dots,x+n$ là $n$ số cần tìm.
:::

::: vd [IMO 2009, Bài 1]
Cho $n$ là số nguyên dương và $a_1,\dots,a_k$ ($k\ge2$) là các số nguyên phân biệt thuộc $\{1,2,\dots,n\}$ sao cho $n\mid a_i(a_{i+1}-1)$ với $i=1,\dots,k-1$. Chứng minh rằng $n$ không chia hết $a_k(a_1-1)$.
:::
::: lg
**1. Viết lại giả thiết.** $a_ia_{i+1}\equiv a_i\pmod n$ với $i=1,\dots,k-1$.

**2. Chứng minh $a_1a_j\equiv a_1$ với mọi $j\ge2$.** Đúng với $j=2$. Nếu $a_1a_j\equiv a_1$ thì
$$a_1a_{j+1}\equiv(a_1a_j)a_{j+1}=a_1(a_ja_{j+1})\equiv a_1a_j\equiv a_1.$$

**3. Phản chứng.** Nếu $n\mid a_k(a_1-1)$ thì $a_ka_1\equiv a_k$. Theo bước 2, $a_1a_k\equiv a_1$. Vậy $a_1\equiv a_k\pmod n$, mà cả hai thuộc $\{1,\dots,n\}$ nên $a_1=a_k$, trái giả thiết phân biệt.
:::

@bai 1 | dt | | tính số dư
Tìm số dư khi chia $3^{2026}+5^{2026}$ cho $13$.
@goi Tìm luỹ thừa nhỏ của $3$ đồng dư $1$ và luỹ thừa nhỏ của $5$ đồng dư $-1$ theo mod $13$.
@giai
**1. Luỹ thừa của 3.** $3^3=27\equiv1\pmod{13}$, $2026=3\cdot675+1$ nên $3^{2026}\equiv3$.

**2. Luỹ thừa của 5.** $5^2=25\equiv-1\pmod{13}$, $2026=2\cdot1013$ nên $5^{2026}\equiv(-1)^{1013}=-1$.

**3. Kết luận.** Tổng đồng dư $3-1=2$.
@dap Số dư là $2$.
@het

@bai 2 | dt | | chia hết
Chứng minh rằng $133\mid11^{n+2}+12^{2n+1}$ với mọi số tự nhiên $n$.
@goi $12^2=144$ đồng dư với số nào theo mod $133$?
@giai
**1. Thay $144\equiv11$.** Theo mod $133$: $12^{2n+1}=12\cdot144^n\equiv12\cdot11^n$.

**2. Kết luận.** $11^{n+2}+12^{2n+1}\equiv121\cdot11^n+12\cdot11^n=133\cdot11^n\equiv0$.
@het

@bai 3 | dt+ | | số chính phương mod 9
Có tồn tại hay không số chính phương có tổng các chữ số bằng $2027$?
@goi Một số và tổng các chữ số của nó đồng dư theo modulo nào?
@giai
**1. Mod 9.** Số $N$ đồng dư với tổng các chữ số của nó theo mod $9$, nên $N\equiv2027\equiv2\pmod9$.

**2. Kết luận.** Số chính phương chia cho $9$ chỉ dư $0,1,4,7$. Vậy không tồn tại.
@dap Không tồn tại.
@het

@bai 4 | dt+ | | phương trình nghiệm nguyên
Tìm các số nguyên $x,y$ thoả mãn $x^2-3y^2=17$.
@goi Xét theo mod $3$.
@giai
**1. Xét theo mod 3.** $x^2\equiv17\equiv2\pmod3$.

**2. Kết luận.** Số chính phương chia cho $3$ chỉ dư $0$ hoặc $1$, nên phương trình vô nghiệm.
@dap Không có nghiệm nguyên.
@het

@bai 5 | dt+ | | định lý Trung Hoa
Tìm tất cả các số có bốn chữ số $n$ sao cho bốn chữ số tận cùng của $n^2$ chính là $n$.
@goi Điều kiện là $10^4\mid n(n-1)$. Hai số $n$ và $n-1$ nguyên tố cùng nhau.
@goi Có bốn trường hợp theo việc $16$ và $625$ chia hết số nào.
@giai
**1. Viết lại điều kiện.** $10000\mid n(n-1)$. Vì $(n,n-1)=1$ nên $16$ chia hết $n$ hoặc $n-1$, và $625$ chia hết $n$ hoặc $n-1$.

**2. Xét bốn trường hợp** với $1000\le n\le9999$.

- $16\mid n$, $625\mid n$: $n$ chia hết cho $10000$, loại.
- $16\mid n-1$, $625\mid n-1$: $n-1$ chia hết cho $10000$, loại.
- $625\mid n$, $16\mid n-1$: $n=625t$, $625\equiv1\pmod{16}$ nên $t\equiv1\pmod{16}$, $n\equiv625\pmod{10000}$, tức $n=0625$, không phải số có bốn chữ số.
- $16\mid n$, $625\mid n-1$: $n=625t+1$, $t+1\equiv0\pmod{16}$, $t=15$, $n=9376$.

**Thử lại.** $9376^2=87909376$, đúng.
@dap $n=9376$.
@het

@bai 6 | tinh | | nguyên lý Dirichlet
Chứng minh rằng trong $n$ số nguyên bất kì luôn chọn được một hoặc nhiều số có tổng chia hết cho $n$.
@goi Xét các tổng $S_k=a_1+a_2+\dots+a_k$.
@giai
**1. Xét các tổng đầu.** Gọi các số là $a_1,\dots,a_n$ và $S_k=a_1+\dots+a_k$, $k=1,\dots,n$.

**2. Trường hợp có $S_k\equiv0\pmod n$.** Khi đó chọn $a_1,\dots,a_k$.

**3. Trường hợp không có.** $n$ tổng chỉ nhận $n-1$ số dư $1,\dots,n-1$ nên có $i<j$ để $S_i\equiv S_j$. Khi đó $a_{i+1}+\dots+a_j=S_j-S_i$ chia hết cho $n$.
@het

@bai 7 | tinh | | ghép cặp đồng dư
Cho $k$ là số nguyên dương lẻ. Chứng minh rằng $1+2+\dots+n$ chia hết $1^k+2^k+\dots+n^k$ với mọi số nguyên dương $n$.
@goi Đặt $S=1^k+\dots+n^k$. Cần chứng minh $n(n+1)\mid2S$.
@goi Viết $2S$ theo hai cách ghép cặp: $i$ với $n-i$ và $i$ với $n+1-i$.
@giai
**1. Đưa về $n(n+1)\mid2S$.** $1+2+\dots+n=\dfrac{n(n+1)}2$, nên cần $n(n+1)\mid2S$ với $S=\sum_{i=1}^ni^k$. Vì $(n,n+1)=1$, chỉ cần chứng minh $2S$ chia hết cho $n$ và cho $n+1$.

**2. Chia hết cho $n+1$.** $2S=\sum_{i=1}^n\big(i^k+(n+1-i)^k\big)$. Vì $k$ lẻ, mỗi hạng tử chia hết cho $i+(n+1-i)=n+1$.

**3. Chia hết cho $n$.** $2S=2n^k+\sum_{i=1}^{n-1}\big(i^k+(n-i)^k\big)$, mỗi hạng tử chia hết cho $n$.
@het

@bai 8 | tinh+ | | định lý Trung Hoa
Chứng minh rằng với mọi số nguyên dương $n$, tồn tại $n$ số tự nhiên liên tiếp mà mỗi số đều chia hết cho bình phương của một số nguyên lớn hơn $1$.
@goi Gán cho mỗi số $x+i$ một số nguyên tố riêng.
@giai
**1. Lập hệ đồng dư.** Lấy $n$ số nguyên tố phân biệt $p_1,\dots,p_n$. Các số $p_i^2$ đôi một nguyên tố cùng nhau, nên theo định lý Trung Hoa hệ $x\equiv-i\pmod{p_i^2}$, $i=1,\dots,n$, có nghiệm nguyên dương $x$.

**2. Kết luận.** $p_i^2\mid x+i$ với mọi $i$, nên $x+1,\dots,x+n$ là $n$ số cần tìm.
@het

@bai 9 | tinh+ | | định lý Trung Hoa
Chứng minh rằng với mọi số nguyên dương $m$, tồn tại số nguyên $x$ sao cho $m\mid(2x-1)(3x-1)$.
@goi Viết $m=2^a\cdot k$ với $k$ lẻ. Phần nào làm được với $2x-1$?
@giai
**1. Tách $m$.** Viết $m=2^ak$ với $k$ lẻ, $(2^a,k)=1$.

**2. Chọn $x$ theo từng phần.** Vì $(2,k)=1$ nên có $x_1$ để $2x_1\equiv1\pmod k$. Vì $(3,2^a)=1$ nên có $x_2$ để $3x_2\equiv1\pmod{2^a}$.

**3. Ghép lại.** Theo định lý Trung Hoa có $x\equiv x_1\pmod k$, $x\equiv x_2\pmod{2^a}$. Khi đó $k\mid2x-1$, $2^a\mid3x-1$ nên $m\mid(2x-1)(3x-1)$.
@het

@bai 10 | de+ | | định lý Trung Hoa
Điểm nguyên $(u,v)$ gọi là *bị che* nếu $(u,v)>1$ (ước chung lớn nhất lớn hơn $1$). Chứng minh rằng với mọi số nguyên dương $n$, tồn tại hình vuông gồm $n\times n$ điểm nguyên $(x+i,y+j)$, $1\le i,j\le n$, mà mọi điểm đều bị che.
@goi Mỗi điểm $(i,j)$ gán một số nguyên tố $p_{ij}$, muốn $p_{ij}\mid x+i$ và $p_{ij}\mid y+j$.
@goi Với $x$: modulo của dòng $i$ là tích các $p_{ij}$ theo $j$.
@giai
**1. Gán số nguyên tố.** Lấy $n^2$ số nguyên tố phân biệt $p_{ij}$, $1\le i,j\le n$. Đặt $R_i=\prod_jp_{ij}$ và $C_j=\prod_ip_{ij}$. Các $R_i$ đôi một nguyên tố cùng nhau, các $C_j$ cũng vậy.

**2. Dùng định lý Trung Hoa hai lần.** Có $x$ nguyên dương thoả mãn $x\equiv-i\pmod{R_i}$ với mọi $i$, và $y$ nguyên dương thoả mãn $y\equiv-j\pmod{C_j}$ với mọi $j$.

**3. Kết luận.** $p_{ij}\mid R_i\mid x+i$ và $p_{ij}\mid C_j\mid y+j$ nên $(x+i,y+j)\ge p_{ij}>1$ với mọi $i,j$.
@het

@bai 11 | tinh+ | | mod 7, phương trình
Tìm tất cả các cặp số nguyên $(x,y)$ sao cho $x^3+7x=y^3+4$.
@goi Lập phương chia cho $7$ dư mấy?
@giai
**1. Xét theo mod 7.** $x^3-y^3\equiv4\pmod7$.

**2. Kết luận.** $x^3,y^3$ chia cho $7$ chỉ dư $0,1,6$ nên $x^3-y^3$ đồng dư với một trong $0,\pm1,\pm2$, không có $4\equiv-3$. Vậy phương trình vô nghiệm.
@dap Không có nghiệm nguyên.
@het

@bai 12 | de | | đồng dư, dãy số
Dãy $(a_n)$ xác định bởi $a_1=2$, $a_{n+1}=a_n^2-a_n+1$. Chứng minh rằng các số hạng của dãy đôi một nguyên tố cùng nhau.
@goi Nếu $p\mid a_n$ thì $a_{n+1}$ đồng dư mấy theo mod $p$? Còn $a_{n+2}$?
@giai
**1. Số dư của các số hạng sau.** Giả sử $p$ là ước nguyên tố của $a_n$. Khi đó $a_{n+1}=a_n(a_n-1)+1\equiv1\pmod p$. Nếu $a_m\equiv1$ thì $a_{m+1}\equiv1-1+1=1$. Vậy $a_m\equiv1\pmod p$ với mọi $m>n$.

**2. Kết luận.** Không số hạng nào sau $a_n$ chia hết cho $p$. Vậy $(a_n,a_m)=1$ với mọi $m>n$.
@het

@bai 13 | tb | | đồng dư, hoán vị
Tìm tất cả các số nguyên dương $n$ sao cho tồn tại hoán vị $(a_1,a_2,\dots,a_n)$ của $(0,1,\dots,n-1)$ để các số $a_1,\ a_1+a_2,\ \dots,\ a_1+a_2+\dots+a_n$ cho $n$ số dư đôi một khác nhau khi chia cho $n$.
@goi Số $0$ phải đứng ở đâu?
@goi Tổng tất cả bằng $\dfrac{n(n-1)}2$. Với $n$ lẻ lớn hơn $1$ thì sao?
@goi Với $n$ chẵn, thử dãy các tổng $0,1,-1,2,-2,\dots$ (đi ra hai phía).
@giai
**1. Điều kiện cần.** Gọi $S_i=a_1+\dots+a_i$. Nếu $a_i=0$ với $i\ge2$ thì $S_i=S_{i-1}$, vô lí, nên $a_1=0$ và $S_1=0$. Với $n>1$ thì $S_n=\dfrac{n(n-1)}2\not\equiv0=S_1\pmod n$, tức $n$ không lẻ. Vậy $n=1$ hoặc $n$ chẵn.

**2. Xây dựng với $n=2k$.** Lấy dãy
$$a:\quad 0,\ 1,\ -2,\ 3,\ -4,\ \dots,\ (-1)^{n}(n-1)\pmod n,$$
tức $a_{i+1}\equiv(-1)^{i+1}i$ với $i=0,1,\dots,n-1$. Khi $i$ lẻ, $a_{i+1}\equiv i$ chạy qua các số lẻ; khi $i$ chẵn, $a_{i+1}\equiv-i\equiv n-i$ chạy qua các số chẵn (vì $n$ chẵn). Vậy $(a_i)$ là hoán vị của $0,\dots,n-1$ theo mod $n$.

Các tổng lần lượt là $0,1,-1,2,-2,\dots$: $S_{2j}=j$ với $j=1,\dots,k$ và $S_{2j+1}=-j$ với $j=0,\dots,k-1$. Đây là $2k$ số $-(k-1),\dots,-1,0,1,\dots,k$, đôi một không đồng dư theo mod $2k$.

**3. $n=1$** thoả mãn.
@dap $n=1$ hoặc $n$ chẵn.
@het

@bai 14 | tb+ | | đồng dư, chọn số
Chứng minh rằng với mọi số nguyên dương $n$, tồn tại số nguyên dương có đúng $n$ chữ số, mỗi chữ số đều lẻ, và chia hết cho $5^n$.
@goi Quy nạp: giả sử $A=5^nk$ có $n$ chữ số lẻ. Thêm một chữ số lẻ $a$ vào trước.
@goi $a\cdot10^n+5^nk=5^n(a\cdot2^n+k)$. Cần chọn $a\in\{1,3,5,7,9\}$ để $5\mid a\cdot2^n+k$.
@giai
**1. $n=1$.** Số $5$.

**2. Bước quy nạp.** Giả sử $A=5^nk$ có đúng $n$ chữ số, đều lẻ. Xét số có $n+1$ chữ số
$$B_a=a\cdot10^n+A=5^n(a\cdot2^n+k),\qquad a\in\{1,3,5,7,9\}.$$
Năm số $1,3,5,7,9$ là hệ thặng dư đầy đủ mod $5$ và $(2^n,5)=1$ nên các số $a\cdot2^n+k$ cũng là hệ thặng dư đầy đủ mod $5$. Vậy có $a$ để $5\mid a\cdot2^n+k$, khi đó $5^{n+1}\mid B_a$.

**3. Kết luận.** $B_a$ có đúng $n+1$ chữ số, đều lẻ. Theo quy nạp ta có điều phải chứng minh.
@het
