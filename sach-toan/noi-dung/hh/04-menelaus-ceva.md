# Định lý Menelaus và Ceva

## Lý thuyết

Kí hiệu $\overline{XY}$ là độ dài đại số. Các điểm $D,E,F$ lần lượt thuộc các đường thẳng $BC,CA,AB$ và khác các đỉnh.

::: dl [Menelaus]
$D,E,F$ thẳng hàng khi và chỉ khi $\dfrac{\overline{DB}}{\overline{DC}}\cdot\dfrac{\overline{EC}}{\overline{EA}}\cdot\dfrac{\overline{FA}}{\overline{FB}}=1$.
:::

::: cm
Thuận: chiếu ba đỉnh lên một đường thẳng theo phương $DEF$; ba đỉnh có hình chiếu $A',B',C'$, còn $D,E,F$ cùng có hình chiếu $T$. Tích trở thành $\dfrac{\overline{TB'}}{\overline{TC'}}\cdot\dfrac{\overline{TC'}}{\overline{TA'}}\cdot\dfrac{\overline{TA'}}{\overline{TB'}}=1$. Đảo: gọi $D'=EF\cap BC$, theo chiều thuận $\dfrac{\overline{D'B}}{\overline{D'C}}=\dfrac{\overline{DB}}{\overline{DC}}$ nên $D'\equiv D$.
:::

::: dl [Ceva]
$AD,BE,CF$ đồng quy hoặc đôi một song song khi và chỉ khi $\dfrac{\overline{DB}}{\overline{DC}}\cdot\dfrac{\overline{EC}}{\overline{EA}}\cdot\dfrac{\overline{FA}}{\overline{FB}}=-1$.
:::

::: cm
Thuận: giả sử đồng quy tại $P$. Menelaus cho tam giác $ABD$ với đường thẳng $CPF$ và tam giác $ACD$ với đường thẳng $BPE$:
$$\frac{\overline{CB}}{\overline{CD}}\cdot\frac{\overline{PD}}{\overline{PA}}\cdot\frac{\overline{FA}}{\overline{FB}}=1,\qquad\frac{\overline{BC}}{\overline{BD}}\cdot\frac{\overline{PD}}{\overline{PA}}\cdot\frac{\overline{EA}}{\overline{EC}}=1.$$
Chia hai đẳng thức được điều cần chứng minh. Chiều đảo làm như Menelaus.
:::

::: dl [Ceva dạng lượng giác]
Với $D,E,F$ nằm trên các cạnh, $AD,BE,CF$ đồng quy khi và chỉ khi
$$\frac{\sin\angle BAD}{\sin\angle DAC}\cdot\frac{\sin\angle CBE}{\sin\angle EBA}\cdot\frac{\sin\angle ACF}{\sin\angle FCB}=1.$$
:::

::: bd [Tỉ số]
Với $D$ thuộc đoạn $BC$: $\dfrac{DB}{DC}=\dfrac{AB\sin\angle BAD}{AC\sin\angle DAC}$.
:::

::: cm
Hai vế cùng bằng tỉ số diện tích $\dfrac{S_{ABD}}{S_{ACD}}$. Nhân ba đẳng thức loại này và dùng định lý Ceva được dạng lượng giác.
:::

::: dl [Desargues]
Cho hai tam giác $ABC$, $A'B'C'$. Các đường thẳng $AA',BB',CC'$ đồng quy khi và chỉ khi các giao điểm $BC\cap B'C'$, $CA\cap C'A'$, $AB\cap A'B'$ thẳng hàng (với quy ước các đường thẳng song song cắt nhau tại điểm vô cùng).
:::

::: cm
Giả sử $AA',BB',CC'$ đồng quy tại $S$, gọi $X,Y,Z$ là ba giao điểm. Menelaus cho tam giác $SBC$ với đường thẳng $XB'C'$, tam giác $SCA$ với $YC'A'$, tam giác $SAB$ với $ZA'B'$ rồi nhân lại, các tỉ số chứa $S$ triệt tiêu, còn $\dfrac{\overline{XB}}{\overline{XC}}\cdot\dfrac{\overline{YC}}{\overline{YA}}\cdot\dfrac{\overline{ZA}}{\overline{ZB}}=1$. Chiều đảo: áp dụng chiều thuận cho hai tam giác $XBB'$ và $YAA'$.
:::

## Ví dụ

::: vd [Điểm đẳng giác]
Cho điểm $P$ nằm trong tam giác $ABC$. Chứng minh rằng các đường thẳng đối xứng của $AP,BP,CP$ qua phân giác trong của các góc $A,B,C$ đồng quy tại một điểm $Q$.
:::
@hinh danggiac
::: lg
**1. Ceva lượng giác cho $P$.** $\dfrac{\sin\angle BAP}{\sin\angle PAC}\cdot\dfrac{\sin\angle CBP}{\sin\angle PBA}\cdot\dfrac{\sin\angle ACP}{\sin\angle PCB}=1$.

**2. Đối xứng qua phân giác.** Đường đối xứng của $AP$ tạo với $AB$ góc bằng $\angle PAC$ và với $AC$ góc bằng $\angle BAP$. Vậy tích tương ứng của ba đường đối xứng là nghịch đảo của tích trên, vẫn bằng $1$.

**3. Kết luận.** Theo Ceva lượng giác, ba đường đồng quy. $P,Q$ gọi là hai điểm đẳng giác. Ví dụ: trực tâm và tâm ngoại tiếp.
:::

::: vd [Điểm Gergonne, điểm Nagel]
Đường tròn nội tiếp tam giác $ABC$ tiếp xúc $BC,CA,AB$ tại $D,E,F$; các đường tròn bàng tiếp góc $A,B,C$ tiếp xúc $BC,CA,AB$ tại $D',E',F'$. Chứng minh rằng $AD,BE,CF$ đồng quy và $AD',BE',CF'$ đồng quy.
:::
::: lg
**1. $AD,BE,CF$.** $AE=AF,BD=BF,CD=CE$ nên $\dfrac{DB}{DC}\cdot\dfrac{EC}{EA}\cdot\dfrac{FA}{FB}=1$ và cả ba điểm nằm trong các cạnh. Theo Ceva, đồng quy.

**2. $AD',BE',CF'$.** $D'B=DC,D'C=DB$ (chương 2) và tương tự, nên tích tương ứng là nghịch đảo của tích trên, cũng bằng $1$.
:::

::: vd [IMO 1996, Bài 2]
Cho điểm $P$ nằm trong tam giác $ABC$ sao cho $\angle APB-\angle ACB=\angle APC-\angle ABC$. Gọi $D,E$ là tâm đường tròn nội tiếp các tam giác $APB,APC$. Chứng minh rằng $AP,BD,CE$ đồng quy.
:::
@hinh imo1996b2
::: lg
**1. Đưa về tỉ số.** $BD$ và $CE$ cắt $AP$ tại các điểm chia đoạn $AP$ theo tỉ số $\dfrac{BA}{BP}$ và $\dfrac{CA}{CP}$. Cần chứng minh $\dfrac{AB}{BP}=\dfrac{AC}{CP}$.

**2. Tam giác hình chiếu.** Gọi $X,Y,Z$ là hình chiếu của $P$ lên $BC,CA,AB$. $P,X,B,Z$ đồng viên và $P,X,C,Y$ đồng viên nên
$$\angle XZY=\angle XZP+\angle PZY=\angle PBC+\angle PAC=\angle APB-\angle ACB.$$
Tương tự $\angle XYZ=\angle APC-\angle ABC$. Giả thiết cho tam giác $XYZ$ cân tại $X$: $XY=XZ$.

**3. Tính cạnh.** $XZ=BP\sin B$, $XY=CP\sin C$. Vậy $\dfrac{BP}{CP}=\dfrac{\sin C}{\sin B}=\dfrac{AB}{AC}$, tức $\dfrac{AB}{BP}=\dfrac{AC}{CP}$.
:::

@bai 1 | dt | | Menelaus
Cho tam giác $ABC$, điểm $D$ trên cạnh $BC$ thoả mãn $BD=2DC$, $E$ là trung điểm $AD$. Đường thẳng $BE$ cắt $AC$ tại $F$. Tính $\dfrac{AF}{FC}$.

@@menelaus1
@goi Áp dụng Menelaus cho tam giác $ADC$ và đường thẳng $BEF$.
@giai
**1. Menelaus cho tam giác $ADC$, đường thẳng $B,E,F$.** $\dfrac{AF}{FC}\cdot\dfrac{CB}{BD}\cdot\dfrac{DE}{EA}=1$.

**2. Thay số.** $\dfrac{CB}{BD}=\dfrac32$, $\dfrac{DE}{EA}=1$. Vậy $\dfrac{AF}{FC}=\dfrac23$.
@dap $\dfrac23$.
@het

@bai 2 | dt | | Menelaus, phân giác
Cho tam giác $ABC$ không cân. Phân giác ngoài các góc $A,B,C$ cắt $BC,CA,AB$ tại $D,E,F$. Chứng minh rằng $D,E,F$ thẳng hàng.
@goi Tính chất phân giác ngoài: $\dfrac{DB}{DC}=\dfrac{AB}{AC}$.
@giai
**1. Tỉ số.** $\dfrac{DB}{DC}=\dfrac{AB}{AC}$, $\dfrac{EC}{EA}=\dfrac{BC}{BA}$, $\dfrac{FA}{FB}=\dfrac{CA}{CB}$. Nhân lại được $1$.

**2. Dấu.** Cả ba điểm nằm ngoài các cạnh nên ba tỉ số đại số đều dương. Theo Menelaus, $D,E,F$ thẳng hàng.
@het

@bai 3 | dt+ | Định lý Van Aubel | Menelaus
Cho tam giác $ABC$, các điểm $D,E,F$ trên các cạnh $BC,CA,AB$ sao cho $AD,BE,CF$ đồng quy tại $K$. Chứng minh rằng $\dfrac{AK}{KD}=\dfrac{AF}{FB}+\dfrac{AE}{EC}$.

@@vanaubel
@goi Áp dụng Menelaus cho tam giác $ABD$ và $ACD$.
@giai
**1. Hai lần Menelaus.** Tam giác $ABD$ với đường thẳng $CKF$: $\dfrac{AF}{FB}\cdot\dfrac{BC}{CD}\cdot\dfrac{DK}{KA}=1$, nên $\dfrac{AF}{FB}=\dfrac{AK}{KD}\cdot\dfrac{CD}{BC}$. Tam giác $ACD$ với đường thẳng $BKE$: $\dfrac{AE}{EC}=\dfrac{AK}{KD}\cdot\dfrac{BD}{BC}$.

**2. Cộng lại.** $\dfrac{AF}{FB}+\dfrac{AE}{EC}=\dfrac{AK}{KD}\cdot\dfrac{CD+BD}{BC}=\dfrac{AK}{KD}$.
@het

@bai 4 | tinh | | Ceva, đường phụ
Cho tam giác $ABC$ nhọn, đường cao $AD$, điểm $M$ bất kì trên đoạn $AD$. Đường thẳng $BM$ cắt $AC$ tại $E$, $CM$ cắt $AB$ tại $F$. Chứng minh rằng $DA$ là phân giác của góc $EDF$.

@@blanchet
@goi Kẻ qua $A$ đường thẳng song song $BC$, cắt $DE,DF$ tại $P,Q$. Cần chứng minh $AP=AQ$.
@giai
**1. Kẻ đường phụ.** Đường thẳng qua $A$ song song với $BC$ cắt $DE,DF$ tại $P,Q$. Vì $DA\perp PQ$ nên chỉ cần chứng minh $AP=AQ$.

**2. Tính $AP,AQ$.** $\triangle AEP\sim\triangle CED$: $AP=\dfrac{AE}{EC}\cdot DC$. $\triangle AFQ\sim\triangle BFD$: $AQ=\dfrac{AF}{FB}\cdot BD$.

**3. Dùng Ceva.** $\dfrac{DB}{DC}\cdot\dfrac{EC}{EA}\cdot\dfrac{FA}{FB}=1$ nên $\dfrac{AP}{AQ}=\dfrac{AE}{EC}\cdot\dfrac{FB}{AF}\cdot\dfrac{DC}{BD}=1$. Tam giác $DPQ$ cân tại $D$ và $DA$ là phân giác.
@het

@bai 5 | tinh | | Menelaus, phương tích
Cho tam giác $ABC$ không cân nội tiếp $(O)$. Tiếp tuyến của $(O)$ tại $A,B,C$ lần lượt cắt $BC,CA,AB$ tại $D,E,F$. Chứng minh rằng $D,E,F$ thẳng hàng.
@goi $\triangle DAB\sim\triangle DCA$. Tính $\dfrac{DB}{DC}$.
@giai
**1. Tính tỉ số.** $\triangle DAB\sim\triangle DCA$ nên $\dfrac{DB}{DA}=\dfrac{DA}{DC}=\dfrac{AB}{AC}$. Nhân hai tỉ số đầu: $\dfrac{DB}{DC}=\dfrac{AB^2}{AC^2}$.

**2. Nhân lại.** Tương tự $\dfrac{EC}{EA}=\dfrac{BC^2}{BA^2}$, $\dfrac{FA}{FB}=\dfrac{CA^2}{CB^2}$. Tích bằng $1$, cả ba điểm nằm ngoài các cạnh, theo Menelaus chúng thẳng hàng.
@het

@bai 6 | tinh | | Ceva, phương tích
Một đường tròn cắt các cạnh $BC,CA,AB$ của tam giác $ABC$ lần lượt tại $D,D'$; $E,E'$; $F,F'$. Chứng minh rằng nếu $AD,BE,CF$ đồng quy thì $AD',BE',CF'$ cũng đồng quy.

@@sauDiem
@goi Viết phương tích của $A,B,C$ đối với đường tròn.
@giai
**1. Phương tích của ba đỉnh.** $AF\cdot AF'=AE\cdot AE'$, $BD\cdot BD'=BF\cdot BF'$, $CE\cdot CE'=CD\cdot CD'$.

**2. Nhân hai tích Ceva.**
$$\left(\frac{DB}{DC}\cdot\frac{EC}{EA}\cdot\frac{FA}{FB}\right)\left(\frac{D'B}{D'C}\cdot\frac{E'C}{E'A}\cdot\frac{F'A}{F'B}\right)=\frac{BD\cdot BD'}{BF\cdot BF'}\cdot\frac{CE\cdot CE'}{CD\cdot CD'}\cdot\frac{AF\cdot AF'}{AE\cdot AE'}=1.$$

**3. Kết luận.** Tích thứ nhất bằng $1$ nên tích thứ hai bằng $1$. Theo Ceva, $AD',BE',CF'$ đồng quy.
@het

@bai 7 | tinh+ | Điểm Kiepert | Ceva lượng giác
Cho tam giác nhọn $ABC$. Dựng ra phía ngoài các tam giác cân đồng dạng $A'BC,B'CA,C'AB$ có đáy là ba cạnh và góc ở đáy bằng $\varphi<30^\circ$. Chứng minh rằng $AA',BB',CC'$ đồng quy.

@@kiepert
@goi Tính $\dfrac{\sin\angle BAA'}{\sin\angle A'AC}$ bằng định lý sin trong hai tam giác $ABA'$ và $ACA'$.
@giai
**1. Định lý sin.** Trong tam giác $ABA'$: $\dfrac{\sin\angle BAA'}{BA'}=\dfrac{\sin(B+\varphi)}{AA'}$. Trong tam giác $ACA'$: $\dfrac{\sin\angle A'AC}{CA'}=\dfrac{\sin(C+\varphi)}{AA'}$. Vì $BA'=CA'$ nên
$$\frac{\sin\angle BAA'}{\sin\angle A'AC}=\frac{\sin(B+\varphi)}{\sin(C+\varphi)}.$$

**2. Nhân lại.** Tương tự với $BB',CC'$; tích ba tỉ số bằng $\dfrac{\sin(B+\varphi)}{\sin(C+\varphi)}\cdot\dfrac{\sin(C+\varphi)}{\sin(A+\varphi)}\cdot\dfrac{\sin(A+\varphi)}{\sin(B+\varphi)}=1$. Theo Ceva lượng giác, ba đường đồng quy.
@het

@bai 8 | tinh+ | IMO 1982, Bài 5 | Menelaus
Cho lục giác đều $ABCDEF$. Hai điểm $M,N$ chia trong các đường chéo $AC,CE$ theo tỉ số $\dfrac{AM}{AC}=\dfrac{CN}{CE}=r$. Tìm $r$, biết $B,M,N$ thẳng hàng.

@@imo1982b5
@goi Gọi $K=BE\cap AC$. Áp dụng Menelaus cho tam giác $KCE$ và đường thẳng $BMN$.
@giai
**1. Chọn tam giác.** Cho cạnh lục giác bằng $1$. $BE$ là trục đối xứng của $A$ và $C$, nên $K=BE\cap AC$ là trung điểm $AC$. $BE=2$, $BK=\dfrac12$, $KE=\dfrac32$, nên $\dfrac{BK}{BE}=\dfrac14$.

**2. Menelaus cho tam giác $KCE$ với đường thẳng $B,M,N$.** $\dfrac{MK}{MC}\cdot\dfrac{NC}{NE}\cdot\dfrac{BE}{BK}=1$. Đặt $AC=1$ (đổi đơn vị): $MC=1-r$, $MK=r-\dfrac12$, $\dfrac{NC}{NE}=\dfrac r{1-r}$. Vậy
$$\frac{r-\frac12}{1-r}\cdot\frac r{1-r}\cdot4=1\iff4r^2-2r=(1-r)^2\iff3r^2=1.$$

**3. Kết luận.** $r=\dfrac1{\sqrt3}$.
@dap $r=\dfrac{\sqrt3}3$.
@het

@bai 9 | de | IMO 1961, Bài 4 | tỉ số diện tích
Cho điểm $P$ nằm trong tam giác $P_1P_2P_3$. Các đường thẳng $P_1P,P_2P,P_3P$ cắt các cạnh đối diện lần lượt tại $Q_1,Q_2,Q_3$. Chứng minh rằng trong ba tỉ số $\dfrac{P_1P}{PQ_1},\dfrac{P_2P}{PQ_2},\dfrac{P_3P}{PQ_3}$ có ít nhất một số không lớn hơn $2$ và ít nhất một số không nhỏ hơn $2$.
@goi Tính $\dfrac{PQ_1}{P_1Q_1}+\dfrac{PQ_2}{P_2Q_2}+\dfrac{PQ_3}{P_3Q_3}$ bằng diện tích.
@giai
**1. Tổng ba tỉ số.** $\dfrac{PQ_1}{P_1Q_1}=\dfrac{S_{PP_2P_3}}{S_{P_1P_2P_3}}$ và tương tự. Cộng lại: $\dfrac{PQ_1}{P_1Q_1}+\dfrac{PQ_2}{P_2Q_2}+\dfrac{PQ_3}{P_3Q_3}=1$.

**2. Đổi biến.** Gọi ba tỉ số trong đề là $x_1,x_2,x_3$ thì $\dfrac{PQ_i}{P_iQ_i}=\dfrac1{1+x_i}$. Vậy $\dfrac1{1+x_1}+\dfrac1{1+x_2}+\dfrac1{1+x_3}=1$.

**3. Kết luận.** Nếu cả ba $x_i>2$ thì tổng nhỏ hơn $1$; nếu cả ba $x_i<2$ thì tổng lớn hơn $1$. Cả hai đều vô lí.
@het

@bai 10 | de | IMO Shortlist 2006, G3 | đồng dạng, Ceva
Cho ngũ giác lồi $ABCDE$ có $\angle BAC=\angle CAD=\angle DAE$ và $\angle ABC=\angle ACD=\angle ADE$. Hai đường chéo $BD$ và $CE$ cắt nhau tại $P$. Chứng minh rằng đường thẳng $AP$ đi qua trung điểm của $CD$.

@@isl2006g3
@goi Ba tam giác $ABC,ACD,ADE$ đồng dạng. Gọi $Q=AC\cap BD$, $R=AD\cap CE$.
@goi Chứng minh $\dfrac{AQ}{QC}=\dfrac{AR}{RD}$.
@giai
**1. Hai tứ giác đồng dạng.** Ba tam giác $ABC,ACD,ADE$ đồng dạng (góc - góc) nên hai tứ giác $ABCD$ và $ACDE$ đồng dạng. Gọi $Q=AC\cap BD$ và $R=AD\cap CE$ là giao điểm hai đường chéo của hai tứ giác đó, ta có $\dfrac{AQ}{QC}=\dfrac{AR}{RD}$.

**2. Dùng Ceva cho tam giác $ACD$.** $AP\cap CD=S$; $CR,DQ,AS$ đồng quy tại $P$:
$$\frac{AQ}{QC}\cdot\frac{CS}{SD}\cdot\frac{DR}{RA}=1\ \Rightarrow\ \frac{CS}{SD}=1.$$

**3. Kết luận.** $S$ là trung điểm $CD$.
@het
