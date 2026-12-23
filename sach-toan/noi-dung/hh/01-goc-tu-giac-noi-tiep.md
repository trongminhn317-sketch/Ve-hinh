# Góc và tứ giác nội tiếp

## Lý thuyết

::: dl [Góc nội tiếp, góc tạo bởi tiếp tuyến và dây]
Trong một đường tròn, góc nội tiếp bằng nửa số đo cung bị chắn. Góc tạo bởi tia tiếp tuyến và dây cung qua tiếp điểm bằng góc nội tiếp chắn cung nằm trong góc đó.
:::

::: dl [Góc có đỉnh trong, ngoài đường tròn]
Nếu hai dây $AC$, $BD$ cắt nhau tại $P$ bên trong đường tròn thì $\angle APB=\dfrac12(\overset{\frown}{AB}+\overset{\frown}{CD})$. Nếu hai đường thẳng cắt nhau tại điểm ngoài đường tròn thì góc bằng nửa hiệu hai cung bị chắn.
:::

::: dl [Dấu hiệu tứ giác nội tiếp]
Tứ giác lồi $ABCD$ nội tiếp khi và chỉ khi có một trong các điều kiện:

1. $\angle A+\angle C=180^\circ$.
2. $\angle ACB=\angle ADB$ (hai đỉnh kề nhau cùng nhìn cạnh đối diện dưới góc bằng nhau).
3. Góc ngoài tại một đỉnh bằng góc trong tại đỉnh đối diện.
:::

::: cm
Chiều thuận suy từ góc nội tiếp. Chiều đảo của 1: vẽ đường tròn $(ABD)$, cung $BD$ không chứa $A$ gồm đúng các điểm $X$ khác phía $A$ so với $BD$ có $\angle BXD=180^\circ-\angle A$. Nếu $C$ ở trong (ngoài) đường tròn thì $\angle BCD$ lớn hơn (nhỏ hơn) giá trị đó. Vậy $C$ nằm trên đường tròn. Các dấu hiệu 2, 3 tương tự.
:::

### Góc có hướng

Một bài hình có thể có nhiều vị trí tương đối. Để khỏi chia trường hợp, dùng góc có hướng giữa hai đường thẳng: $(a,b)$ là góc phải quay $a$ ngược chiều kim đồng hồ để song song hoặc trùng với $b$, tính theo mod $180^\circ$.

::: dl [Quy tắc với góc có hướng]
1. $(a,b)+(b,c)=(a,c)$ và $(a,b)=-(b,a)$, mọi đẳng thức hiểu theo mod $180^\circ$.
2. $A,B,C$ thẳng hàng khi và chỉ khi $(BA,BX)=(BC,BX)$ với một điểm $X\ne B$ nào đó.
3. Bốn điểm $A,B,C,D$ phân biệt, không thẳng hàng, cùng thuộc một đường tròn khi và chỉ khi $(CA,CB)=(DA,DB)$.
4. Đường thẳng $t$ qua $A$ là tiếp tuyến của $(ABC)$ khi và chỉ khi $(t,AB)=(CA,CB)$.
:::

::: cy
Khi viết lời giải bằng góc thường, phải nói rõ vị trí các điểm (ví dụ "xét trường hợp $AB<AC$, các trường hợp khác tương tự"). Khi viết bằng góc có hướng thì không cần, nhưng không được chia đôi góc có hướng.
:::

## Ví dụ

::: vd
Cho tam giác $ABC$ nhọn nội tiếp $(O)$, đường cao $AD$, trực tâm $H$. Đường thẳng $AD$ cắt $(O)$ tại $H'\ne A$. Chứng minh rằng $H'$ đối xứng với $H$ qua $BC$.
:::
@hinh doixungH
::: lg
**1. So sánh góc.** $\angle H'BC=\angle H'AC$ (cùng chắn cung $H'C$) $=90^\circ-\angle C$. Mặt khác $BH\perp AC$ nên $\angle HBC=90^\circ-\angle C$. Vậy $\angle H'BC=\angle HBC$.

**2. Kết luận.** Tam giác $BHH'$ có $BD$ vừa là đường cao vừa là phân giác nên cân tại $B$, do đó $D$ là trung điểm $HH'$.
:::

::: vd
Cho tam giác $ABC$ nhọn nội tiếp $(O)$, các đường cao $BE$, $CF$. Chứng minh rằng $OA\perp EF$.
:::
@hinh OAvuongEF
::: lg
**1. Tứ giác nội tiếp.** $\angle BEC=\angle BFC=90^\circ$ nên $B,C,E,F$ thuộc đường tròn đường kính $BC$. Suy ra $\angle AFE=\angle ACB$.

**2. Kẻ tiếp tuyến tại $A$.** Gọi $Ax$ là tia tiếp tuyến của $(O)$ nằm khác phía $C$ đối với $AB$. Khi đó $\angle xAB=\angle ACB=\angle AFE$, hai góc ở vị trí so le trong nên $Ax\parallel EF$.

**3. Kết luận.** $OA\perp Ax$ nên $OA\perp EF$.
:::

::: vd [Đường thẳng Simson]
Cho tam giác $ABC$ nội tiếp $(O)$ và điểm $P$ thuộc $(O)$. Gọi $X,Y,Z$ là hình chiếu của $P$ lên $BC,CA,AB$. Chứng minh rằng $X,Y,Z$ thẳng hàng.
:::
@hinh simson
::: lg
Dùng góc có hướng giữa các đường thẳng, mod $180^\circ$.

**1. Các tứ giác nội tiếp.** $P,X,Y,C$ thuộc đường tròn đường kính $PC$; $P,X,Z,B$ thuộc đường tròn đường kính $PB$.

**2. Tính góc.** $(XP,XY)=(CP,CY)=(CP,CA)$ và $(XP,XZ)=(BP,BZ)=(BP,BA)$.

**3. Kết luận.** $P,A,B,C$ đồng viên nên $(CP,CA)=(BP,BA)$. Vậy $(XP,XY)=(XP,XZ)$, tức $X,Y,Z$ thẳng hàng.

Phép suy luận đảo ngược được: nếu $X,Y,Z$ thẳng hàng thì $P$ thuộc $(ABC)$.
:::

::: vd [Điểm Miquel]
Cho tam giác $ABC$ và các điểm $D,E,F$ lần lượt trên các đường thẳng $BC,CA,AB$, khác các đỉnh. Chứng minh rằng các đường tròn $(AEF),(BFD),(CDE)$ cùng đi qua một điểm.
:::
@hinh miquel
::: lg
**1. Gọi giao điểm.** Gọi $M\ne F$ là giao điểm thứ hai của $(AEF)$ và $(BFD)$. (Nếu hai đường tròn tiếp xúc nhau tại $F$ thì lấy $M=F$ và thay góc bằng góc với tiếp tuyến.)

**2. Tính góc.** Theo mod $180^\circ$:
$$\begin{aligned}(MD,ME)&=(MD,MF)+(MF,ME)=(BD,BF)+(AF,AE)\\&=(BC,AB)+(AB,CA)=(BC,CA)=(CD,CE).\end{aligned}$$

**3. Kết luận.** Vậy $C,D,E,M$ đồng viên.
:::

@bai 1 | dt | | tứ giác nội tiếp
Cho tam giác $ABC$ nhọn, các đường cao $AD,BE,CF$ cắt nhau tại $H$. Chứng minh rằng $H$ là tâm đường tròn nội tiếp tam giác $DEF$.

@@tructamDEF
@goi Các tứ giác $BFHD$, $CEHD$ nội tiếp.
@giai
**1. Hai tứ giác nội tiếp.** $\angle BFH=\angle BDH=90^\circ$ nên $BFHD$ nội tiếp, $\angle HDF=\angle HBF=90^\circ-\angle A$. Tương tự $CEHD$ nội tiếp, $\angle HDE=\angle HCE=90^\circ-\angle A$.

**2. Kết luận.** $\angle HDF=\angle HDE$ nên $DH$ là phân giác góc $EDF$. Tương tự $EH$ là phân giác góc $DEF$. Vậy $H$ là tâm đường tròn nội tiếp tam giác $DEF$.
@het

@bai 2 | dt | | góc trong đường tròn
Hai đường tròn cắt nhau tại $A$ và $B$. Một đường thẳng qua $A$ cắt hai đường tròn lần lượt tại $C,D$; một đường thẳng qua $B$ cắt hai đường tròn lần lượt tại $E,F$ ($C,E$ thuộc đường tròn thứ nhất). Chứng minh rằng $CE\parallel DF$.

@@reim
@goi Nối $AB$. Dùng góc có hướng để khỏi xét nhiều vị trí.
@giai
**1. Đường tròn thứ nhất.** $(CE,CA)=(BE,BA)\pmod{180^\circ}$.

**2. Đường tròn thứ hai.** $(DF,DA)=(BF,BA)$.

**3. Kết luận.** $BE,BF$ là cùng một đường thẳng; $CA,DA$ là cùng một đường thẳng. Vậy $(CE,CA)=(DF,DA)=(DF,CA)$, suy ra $CE\parallel DF$.
@het

@bai 3 | dt+ | | góc tiếp tuyến và dây
Cho tam giác $ABC$ ($AB<AC$) nội tiếp $(O)$. Tiếp tuyến tại $A$ cắt $BC$ tại $T$. Phân giác trong góc $BAC$ cắt $BC$ tại $D$. Chứng minh rằng $TA=TD$.

@@TATD
@goi Tính $\angle TAD$ và $\angle TDA$ theo các góc của tam giác $ABC$.
@giai
**1. Tính $\angle TAD$.** $\angle TAD=\angle TAB+\angle BAD=\angle C+\dfrac{\angle A}2$.

**2. Tính $\angle TDA$.** $\angle TDA$ là góc ngoài của tam giác $ADC$ nên $\angle TDA=\angle C+\angle DAC=\angle C+\dfrac{\angle A}2$.

**3. Kết luận.** Tam giác $TAD$ cân tại $T$, $TA=TD$.
@het

@bai 4 | dt+ | Định lý Ptolemy | tứ giác nội tiếp, đồng dạng
Cho tứ giác lồi $ABCD$ nội tiếp. Chứng minh rằng $AB\cdot CD+AD\cdot BC=AC\cdot BD$. Từ đó chứng minh: nếu tam giác $ABC$ đều và $P$ thuộc cung nhỏ $BC$ của đường tròn ngoại tiếp thì $PA=PB+PC$.

@@ptolemy
@goi Lấy $E$ trên $BD$ sao cho $\angle BAE=\angle CAD$.
@giai
**1. Dựng điểm phụ.** Lấy $E$ trên đoạn $BD$ sao cho $\angle BAE=\angle CAD$.

**2. Cặp đồng dạng thứ nhất.** $\angle ABE=\angle ACD$ nên $\triangle ABE\sim\triangle ACD$, suy ra $AB\cdot CD=AC\cdot BE$.

**3. Cặp đồng dạng thứ hai.** $\angle EAD=\angle BAC$ và $\angle ADE=\angle ACB$ nên $\triangle AED\sim\triangle ABC$, suy ra $AD\cdot BC=AC\cdot ED$.

**4. Cộng lại.** $AB\cdot CD+AD\cdot BC=AC(BE+ED)=AC\cdot BD$.

**5. Áp dụng.** Với tứ giác $ABPC$: $AB\cdot PC+AC\cdot PB=AP\cdot BC$. Vì $AB=AC=BC$ nên $PB+PC=PA$.
@het

@bai 5 | tinh | Định lý Brahmagupta | góc nội tiếp
Cho tứ giác $ABCD$ nội tiếp có hai đường chéo vuông góc tại $P$. Đường thẳng qua $P$ vuông góc với $BC$ cắt $AD$ tại $M$. Chứng minh rằng $M$ là trung điểm $AD$.

@@brahmagupta
@goi Chứng minh tam giác $MAP$ cân tại $M$.
@giai
**1. Chứng minh $MA=MP$.** Gọi $K$ là chân đường vuông góc kẻ từ $P$ tới $BC$. $\angle MPA=\angle KPC$ (đối đỉnh) $=90^\circ-\angle PCB=\angle PBC$. Mà $\angle PBC=\angle DBC=\angle DAC=\angle MAP$. Vậy tam giác $MAP$ cân, $MA=MP$.

**2. Chứng minh $MD=MP$.** Tương tự $\angle MPD=\angle KPB=\angle PCB=\angle ACB=\angle ADB=\angle MDP$.

**3. Kết luận.** $MA=MP=MD$ nên $M$ là trung điểm $AD$.
@het

@bai 6 | tinh | | tứ giác nội tiếp
Cho tam giác $ABC$ nhọn, đường cao $AD$. Gọi $E,F$ là hình chiếu của $D$ lên $AB,AC$. Chứng minh rằng $B,C,F,E$ cùng thuộc một đường tròn.

@@BCFE
@goi $AEDF$ nội tiếp. Tính $\angle AEF$.
@goi Cách khác: $AE\cdot AB=AD^2=AF\cdot AC$.
@giai
**1. Tứ giác $AEDF$ nội tiếp.** $\angle AED=\angle AFD=90^\circ$ nên $\angle AEF=\angle ADF$.

**2. Tính $\angle ADF$.** Trong tam giác vuông $ADC$ có đường cao $DF$, $\angle ADF=90^\circ-\angle DAC=\angle C$.

**3. Kết luận.** $\angle AEF=\angle C$, là góc ngoài tại $E$ của tứ giác $BCFE$ bằng góc trong tại đỉnh đối diện $C$, nên $B,C,F,E$ đồng viên.
@het

@bai 7 | tinh | | góc có đỉnh ngoài đường tròn
Cho tứ giác lồi $ABCD$ nội tiếp, $AB$ cắt $CD$ tại $E$, $AD$ cắt $BC$ tại $F$. Chứng minh rằng phân giác của góc $AED$ và phân giác của góc $AFB$ vuông góc với nhau.

@@haiphangiac
@goi Gọi $M,N$ là giao điểm của phân giác góc $AED$ với $AD$, $BC$. Chứng minh tam giác $FMN$ cân.
@giai
**1. Dùng góc có hướng.** Gọi $e$ là đường phân giác góc $AED$. Vì $e$ là phân giác của góc giữa $AB$ và $CD$ nên $(AB,e)=(e,CD)$. Do đó
$$(AD,e)=(AD,AB)+(AB,e),\qquad(e,BC)=(e,CD)+(CD,BC).$$
Tứ giác nội tiếp cho $(AD,AB)=(CD,CB)$. Vậy $(AD,e)=(e,BC)$.

**2. Tam giác cân.** Gọi $M,N$ là giao điểm của $e$ với $AD$ và $BC$; $M$ nằm trên cạnh $AD$, $N$ nằm trên cạnh $BC$ nên $M,N$ thuộc hai cạnh của góc $AFB$. Đẳng thức $(AD,e)=(e,BC)$ cho $\angle FMN=\angle FNM$, tam giác $FMN$ cân tại $F$.

**3. Kết luận.** Phân giác góc $AFB$ là đường cao của tam giác cân $FMN$, nên vuông góc với $MN$, tức vuông góc với phân giác góc $AED$.
@het

@bai 8 | de | IMO 2014, Bài 4 | đồng dạng, đồng viên
Cho tam giác $ABC$ nhọn. Các điểm $P,Q$ trên cạnh $BC$ thoả mãn $\angle PAB=\angle BCA$ và $\angle CAQ=\angle ABC$. Các điểm $M,N$ lần lượt trên các đường thẳng $AP,AQ$ sao cho $P$ là trung điểm $AM$, $Q$ là trung điểm $AN$. Chứng minh rằng giao điểm của $BM$ và $CN$ nằm trên đường tròn ngoại tiếp tam giác $ABC$.

@@imo2014b4
@goi Hai tam giác $ABP$ và $CAQ$ đồng dạng với tam giác $CBA$.
@goi Chứng minh $\triangle BPM\sim\triangle NQC$.
@goi Tính góc $BSC$ với $S=BM\cap CN$.
@giai
**1. Đồng dạng.** $\triangle PBA\sim\triangle ABC$ (chung góc $B$, $\angle PAB=\angle C$) và $\triangle QAC\sim\triangle ABC$ (chung góc $C$, $\angle QAC=\angle B$). Suy ra $\triangle PBA\sim\triangle QAC$, do đó
$$\frac{PB}{PA}=\frac{QA}{QC}\quad\text{và}\quad\angle BPA=\angle AQC=\angle BAC.$$

**2. $\triangle BPM\sim\triangle NQC$.** Vì $PA=PM$, $QA=QN$ nên $\dfrac{PB}{PM}=\dfrac{QN}{QC}$. Hai góc $\angle BPM=180^\circ-\angle BPA$ và $\angle NQC=180^\circ-\angle AQC$ bằng nhau. Vậy hai tam giác đồng dạng, $\angle BMP=\angle NCQ$.

**3. Kết luận.** Gọi $S=BM\cap CN$. Trong tam giác $BSC$:
$$\angle BSC=180^\circ-\angle SBC-\angle SCB=180^\circ-\angle MBP-\angle BMP=\angle BPM=180^\circ-\angle BAC.$$
$S$ và $A$ khác phía đối với $BC$ nên $ABSC$ nội tiếp.
@het

@bai 9 | de | IMO 2004, Bài 1 | đồng viên
Cho tam giác $ABC$ nhọn, $AB\ne AC$. Đường tròn đường kính $BC$ cắt các cạnh $AB,AC$ lần lượt tại $M,N$. Gọi $O$ là trung điểm $BC$. Phân giác các góc $BAC$ và $MON$ cắt nhau tại $R$. Chứng minh rằng các đường tròn ngoại tiếp tam giác $BMR$ và $CNR$ có một điểm chung nằm trên $BC$.

@@imo2004b1
@goi $R$ thuộc trung trực của $MN$ và thuộc phân giác góc $MAN$. Vậy $R$ thuộc đường tròn nào?
@goi Đoán điểm chung là giao của $AR$ với $BC$.
@giai
**1. $R$ thuộc $(AMN)$.** $OM=ON$ nên phân giác góc $MON$ là trung trực của $MN$. Tam giác $AMN$ có $\angle AMN=\angle C$, $\angle ANM=\angle B$ (do $BMNC$ nội tiếp), mà $AB\ne AC$ nên $AM\ne AN$. Khi đó phân giác góc $A$ và trung trực $MN$ cắt nhau tại đúng một điểm là trung điểm cung $MN$ không chứa $A$ của $(AMN)$. Vậy $A,M,R,N$ đồng viên.

**2. Điểm chung.** Gọi $D=AR\cap BC$. $\angle ARN=\angle AMN=\angle ACB=\angle NCD$. Góc $ARN$ là góc ngoài tại $R$ của tứ giác $RDCN$ nên tứ giác này nội tiếp, $D\in(CNR)$.

**3. Tương tự** $\angle ARM=\angle ANM=\angle ABC$ nên $D\in(BMR)$. Vậy $D$ là điểm chung cần tìm.
@het

@bai 10 | de | IMO 2012, Bài 1 | đồng viên, đối xứng
Cho tam giác $ABC$, $J$ là tâm đường tròn bàng tiếp góc $A$. Đường tròn này tiếp xúc với $BC$ tại $M$, với các đường thẳng $AB,AC$ lần lượt tại $K,L$. Các đường thẳng $LM$ và $BJ$ cắt nhau tại $F$, các đường thẳng $KM$ và $CJ$ cắt nhau tại $G$. Gọi $S=AF\cap BC$, $T=AG\cap BC$. Chứng minh rằng $M$ là trung điểm $ST$.

@@imo2012b1
@goi Tính $\angle JFL$ theo các góc của tam giác, chứng minh $A,F,J,L$ đồng viên.
@goi Suy ra $AF\perp BJ$. Khi đó $S$ và $A$ đối xứng nhau qua đường nào?
@giai
Kí hiệu các góc của tam giác là $A,B,C$.

**1. Tính $\angle JFL$.** $BJ$ là phân giác góc $KBM$ nên $\angle MBJ=\dfrac{180^\circ-B}2=90^\circ-\dfrac B2$. Tam giác $CML$ cân tại $C$ có góc ngoài $\angle ACB = C$ tại $C$, nên $\angle CML=\dfrac C2$, do đó $\angle FMB=\dfrac C2$ (đối đỉnh). Góc ngoài tại $B$ của tam giác $FBM$ là $\angle MBJ$, nên
$$\angle LFJ=\angle MFB=90^\circ-\frac B2-\frac C2=\frac A2=\angle LAJ.$$

**2. Đồng viên.** Vậy $A,F,J,L$ đồng viên. Vì $\angle ALJ=90^\circ$ nên đường tròn này có đường kính $AJ$, do đó $\angle AFJ=90^\circ$, tức $AF\perp BJ$.

**3. Đối xứng qua $BJ$.** $BJ$ là phân giác của góc tạo bởi hai đường thẳng $AB$ và $BC$, và vuông góc với $AS$. Vậy $S$ là điểm đối xứng của $A$ qua $BJ$. Phép đối xứng đó biến $K$ thành $M$ nên $SM=AK$.

**4. Kết luận.** Tương tự $TM=AL$. Mà $AK=AL$ nên $SM=TM$, $M$ là trung điểm $ST$.
@het

@bai 11 | tb | | góc có hướng, đường tròn Miquel
Bốn đường thẳng đôi một cắt nhau, không có ba đường nào đồng quy, tạo thành bốn tam giác. Chứng minh rằng bốn đường tròn ngoại tiếp bốn tam giác đó cùng đi qua một điểm $M$, và bốn hình chiếu của $M$ lên bốn đường thẳng thẳng hàng.

@@miqueltp
@goi Gọi $M$ là giao điểm thứ hai của hai trong bốn đường tròn rồi chứng minh $M$ thuộc hai đường tròn còn lại.
@goi Phần sau: dùng đường thẳng Simson cho hai tam giác.
@giai
Gọi các giao điểm: $AB\cap CD=E$, $AD\cap BC=F$ với bốn đường thẳng $AB,BC,CD,DA$. Bốn tam giác là $EAD$, $EBC$, $FAB$, $FCD$.

**1. Chọn $M$.** Gọi $M\ne B$ là giao điểm thứ hai của $(EBC)$ và $(FAB)$.

**2. $M\in(FCD)$.** Theo mod $180^\circ$:
$$\begin{aligned}(MF,MC)&=(MF,MB)+(MB,MC)=(AF,AB)+(EB,EC)\\&=(AD,AB)+(AB,CD)=(AD,CD)=(DF,DC).\end{aligned}$$

**3. $M\in(EAD)$.** $(ME,MA)=(ME,MB)+(MB,MA)=(CE,CB)+(FB,FA)=(CD,BC)+(BC,AD)=(CD,AD)=(DE,DA)$.

**4. Bốn hình chiếu thẳng hàng.** Vì $M\in(EBC)$, ba hình chiếu của $M$ lên $AB,BC,CD$ thẳng hàng (Simson). Vì $M\in(FAB)$, ba hình chiếu của $M$ lên $AB,BC,DA$ thẳng hàng. Hai đường thẳng Simson này cùng đi qua hai hình chiếu của $M$ lên $AB$ và $BC$; hai hình chiếu này khác nhau vì $M\ne B$ (nếu trùng nhau thì chúng là $B$ và $MB$ vuông góc với cả $AB$, $BC$, vô lí). Vậy hai đường thẳng trùng nhau, bốn hình chiếu thẳng hàng.
@het
