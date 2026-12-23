# Phương tích và trục đẳng phương

## Lý thuyết

::: dn [Phương tích]
Phương tích của điểm $M$ đối với đường tròn $(O;R)$ là $\mathcal P_{M/(O)}=MO^2-R^2$.
:::

::: dl [Các cách tính phương tích]
1. Nếu một đường thẳng qua $M$ cắt $(O)$ tại $A,B$ thì $\overline{MA}\cdot\overline{MB}=\mathcal P_{M/(O)}$.
2. Nếu $MT$ tiếp xúc $(O)$ tại $T$ thì $MT^2=\mathcal P_{M/(O)}$.
:::

::: cm
Gọi $B'$ là điểm đối xứng của $B$ qua $O$ thì $AB'\perp AB$. Vậy $\overline{MA}\cdot\overline{MB}=\overrightarrow{MB'}\cdot\overrightarrow{MB}=(\overrightarrow{MO}-\overrightarrow{OB})(\overrightarrow{MO}+\overrightarrow{OB})=MO^2-R^2$. Ý 2 suy từ tam giác vuông $MTO$.
:::

::: hq [Chứng minh bốn điểm đồng viên, tiếp tuyến]
1. Hai đường thẳng $AB,CD$ cắt nhau tại $M$ (khác bốn điểm). $A,B,C,D$ đồng viên khi và chỉ khi $\overline{MA}\cdot\overline{MB}=\overline{MC}\cdot\overline{MD}$.
2. $M$ thuộc đường thẳng $AB$, $T\notin AB$. $MT$ tiếp xúc $(ABT)$ khi và chỉ khi $\overline{MA}\cdot\overline{MB}=MT^2$.
:::

::: dl [Trục đẳng phương]
Cho hai đường tròn không đồng tâm $(O_1;R_1)$, $(O_2;R_2)$. Tập hợp các điểm có cùng phương tích đối với hai đường tròn là một đường thẳng vuông góc với $O_1O_2$, gọi là trục đẳng phương. Nếu hai đường tròn cắt nhau thì đó là đường thẳng qua hai giao điểm; nếu tiếp xúc nhau thì đó là tiếp tuyến chung tại tiếp điểm.
:::

::: cm
$MO_1^2-R_1^2=MO_2^2-R_2^2$ tương đương $MO_1^2-MO_2^2=R_1^2-R_2^2$. Gọi $H$ là hình chiếu của $M$ lên $O_1O_2$ thì $MO_1^2-MO_2^2=HO_1^2-HO_2^2$, là hằng số khi và chỉ khi $H$ là một điểm cố định trên $O_1O_2$.
:::

::: dl [Tâm đẳng phương]
Ba trục đẳng phương của ba đường tròn từng đôi một thì đồng quy, song song, hoặc trùng nhau.
:::

::: cm
Nếu trục đẳng phương của $\omega_1,\omega_2$ cắt trục đẳng phương của $\omega_2,\omega_3$ tại $P$ thì $P$ có cùng phương tích với cả ba đường tròn, nên $P$ thuộc trục còn lại.
:::

::: cy [Đường tròn điểm]
Một điểm $A$ được xem là đường tròn bán kính $0$; phương tích của $M$ đối với nó là $MA^2$. Trục đẳng phương của $A$ và $(O)$ là đường thẳng đi qua trung điểm các đoạn tiếp tuyến kẻ từ $A$ tới $(O)$.
:::

## Ví dụ

::: vd [IMO 1995, Bài 1]
Cho bốn điểm phân biệt $A,B,C,D$ nằm trên một đường thẳng theo thứ tự đó. Các đường tròn đường kính $AC$ và $BD$ cắt nhau tại $X,Y$. Đường thẳng $XY$ cắt $BC$ tại $Z$. Lấy $P$ trên đường thẳng $XY$, $P\ne Z$. Đường thẳng $CP$ cắt đường tròn đường kính $AC$ tại $C$ và $M$, đường thẳng $BP$ cắt đường tròn đường kính $BD$ tại $B$ và $N$. Chứng minh rằng $AM,DN,XY$ đồng quy.
:::
@hinh imo1995b1
::: lg
**1. $B,C,M,N$ đồng viên.** $P$ thuộc trục đẳng phương $XY$ nên $\overline{PM}\cdot\overline{PC}=\overline{PN}\cdot\overline{PB}$.

**2. $A,D,M,N$ đồng viên.** Dùng góc có hướng mod $180^\circ$, với $MC\perp MA$, $DN\perp BN$ và $B,C,M,N$ đồng viên:
$$\begin{aligned}(MN,MA)&=(MN,MC)+90^\circ=(BN,BC)+90^\circ\\&=(BN,BC)+(DN,BN)=(DN,BC)=(DN,DA).\end{aligned}$$

**3. Tâm đẳng phương.** Ba đường tròn $(AC)$, $(BD)$, $(AMND)$ có các trục đẳng phương là $XY$, $AM$, $DN$. $AM$ không song song $XY$ vì $P\ne Z$. Vậy ba đường đồng quy.
:::

::: vd
Cho tam giác $ABC$ nhọn, $AB<AC$, nội tiếp $(O)$, các đường cao $AD,BE,CF$ cắt nhau tại $H$, $M$ là trung điểm $BC$. Đường thẳng $EF$ cắt $BC$ tại $T$. Chứng minh rằng $TH\perp AM$.
:::
@hinh THAM
::: lg
**1. Gọi $K$ là giao điểm thứ hai của $AT$ với $(O)$.** $B,C,E,F$ thuộc đường tròn đường kính $BC$ nên $TE\cdot TF=TB\cdot TC=TK\cdot TA$. Vậy $A,K,F,E$ đồng viên, tức $K$ thuộc đường tròn đường kính $AH$, $HK\perp AT$.

**2. $M,H,K$ thẳng hàng.** Gọi $AA'$ là đường kính của $(O)$: $KA'\perp KA$ nên $K,H,A'$ thẳng hàng, và $M$ là trung điểm $HA'$.

**3. Trực tâm.** Trong tam giác $ATM$, $AD\perp TM$ và $MK\perp AT$ cắt nhau tại $H$, nên $H$ là trực tâm. Vậy $TH\perp AM$.
:::

::: vd [Đường thẳng Gauss và đường thẳng Steiner]
Cho tứ giác lồi $ABCD$ có $AB\cap CD=E$, $AD\cap BC=F$. Chứng minh rằng trung điểm của $AC,BD,EF$ thẳng hàng, và trực tâm của các tam giác $EBC,EAD,FAB,FCD$ thẳng hàng.
:::
@hinh gauss
::: lg
**1. Xét ba đường tròn đường kính $AC,BD,EF$.** Gọi $H$ là trực tâm tam giác $EBC$ với các đường cao $EE_1,BB_1,CC_1$ ($E_1\in BC$, $B_1\in EC$, $C_1\in EB$). Ta có
$$\overline{HE}\cdot\overline{HE_1}=\overline{HB}\cdot\overline{HB_1}=\overline{HC}\cdot\overline{HC_1}.$$

**2. Nhận ra phương tích.** $E_1$ thuộc đường tròn đường kính $EF$ vì $\angle EE_1F=90^\circ$; $B_1$ thuộc đường tròn đường kính $BD$; $C_1$ thuộc đường tròn đường kính $AC$. Vậy $H$ có cùng phương tích với cả ba đường tròn.

**3. Kết luận.** Tương tự với ba trực tâm kia. Bốn trực tâm không trùng nhau tất cả, nên có ít nhất hai điểm phân biệt cùng phương tích với cả ba đường tròn; ba đường tròn có chung một trục đẳng phương chứa cả bốn trực tâm. Ba tâm đường tròn (chính là ba trung điểm) cùng nằm trên đường thẳng vuông góc với trục đó.
:::

@bai 1 | dt | | trục đẳng phương
Hai đường tròn cắt nhau tại $A,B$ có tiếp tuyến chung $MN$ ($M,N$ là hai tiếp điểm). Chứng minh rằng đường thẳng $AB$ đi qua trung điểm của $MN$.

@@tiepchung
@goi Gọi $I=AB\cap MN$. Tính phương tích của $I$.
@giai
**1. Phương tích của $I$.** Gọi $I=AB\cap MN$. $I$ thuộc trục đẳng phương nên $IM^2=\overline{IA}\cdot\overline{IB}=IN^2$.

**2. Kết luận.** $IM=IN$ và $I\in MN$ nên $I$ là trung điểm $MN$.
@het

@bai 2 | dt+ | | phương tích, tiếp tuyến
Từ điểm $P$ nằm ngoài $(O)$ kẻ hai tiếp tuyến $PA,PB$ và một cát tuyến $PCD$ không qua $O$. Gọi $H=OP\cap AB$. Chứng minh rằng $C,D,O,H$ cùng thuộc một đường tròn và $AB$ là phân giác của góc $CHD$.

@@cattuyen
@goi $PH\cdot PO=PA^2$.
@giai
**1. Đồng viên.** Tam giác $PAO$ vuông tại $A$, đường cao $AH$: $PH\cdot PO=PA^2=PC\cdot PD$. Vậy $C,D,O,H$ đồng viên.

**2. Phân giác.** Giả sử $C$ nằm giữa $P,D$. $\angle PHC=\angle PDO$ (góc ngoài của tứ giác nội tiếp $HODC$) và $\angle OHD=\angle OCD$ (cùng chắn cung $OD$). Vì $OC=OD$ nên $\angle PDO=\angle OCD$. Vậy $\angle PHC=\angle OHD$. Mà $AB\perp PO$ nên $AB$ là phân giác góc $CHD$.
@het

@bai 3 | tinh | USAMO 1990, Bài 5 | tâm đẳng phương
Cho tam giác $ABC$ nhọn, các đường cao $BE$, $CF$. Đường tròn đường kính $AB$ cắt đường thẳng $CF$ tại $M,N$; đường tròn đường kính $AC$ cắt đường thẳng $BE$ tại $P,Q$. Chứng minh rằng $M,N,P,Q$ cùng thuộc một đường tròn.

@@usamo1990
@goi Hai đường thẳng $MN$ và $PQ$ cắt nhau ở đâu? Tính phương tích của điểm đó.
@giai
**1. Giao điểm.** $MN\cap PQ=CF\cap BE=H$, trực tâm tam giác $ABC$. Gọi $D$ là chân đường cao kẻ từ $A$.

**2. Phương tích của $H$.** $D$ thuộc cả hai đường tròn (vì $\angle ADB=\angle ADC=90^\circ$), nên hai đường tròn có trục đẳng phương $AD$, và $H\in AD$. Vậy
$$\overline{HM}\cdot\overline{HN}=\overline{HA}\cdot\overline{HD}=\overline{HP}\cdot\overline{HQ}.$$

**3. Kết luận.** $M,N,P,Q$ đồng viên.
@het

@bai 4 | tinh | | đường tròn điểm
Cho điểm $A$ nằm ngoài $(O)$, các tiếp tuyến $AB,AC$ ($B,C$ là tiếp điểm). Gọi $M,N$ là trung điểm $AB,AC$. Lấy điểm $P$ bất kì trên đường thẳng $MN$ và kẻ tiếp tuyến $PQ$ tới $(O)$. Chứng minh rằng $PA=PQ$.

@@duongtrondiem
@goi Xem $A$ là đường tròn bán kính $0$.
@giai
**1. $MN$ là trục đẳng phương.** Xem $A$ là đường tròn bán kính $0$. $M$ có phương tích đối với $A$ là $MA^2$ và đối với $(O)$ là $MB^2$, hai số này bằng nhau. Tương tự với $N$. Vậy $MN$ là trục đẳng phương của $A$ và $(O)$.

**2. Kết luận.** $P\in MN$ nên $PA^2=\mathcal P_{P/(O)}=PQ^2$.
@het

@bai 5 | tinh+ | IMO 2000, Bài 1 | trục đẳng phương, đối xứng
Hai đường tròn $\Gamma_1,\Gamma_2$ cắt nhau tại $M,N$. Gọi $AB$ là tiếp tuyến chung ($A\in\Gamma_1$, $B\in\Gamma_2$) sao cho $M$ gần $AB$ hơn $N$. Đường thẳng qua $M$ song song với $AB$ cắt lại $\Gamma_1$ tại $C$, cắt lại $\Gamma_2$ tại $D$. Các đường thẳng $CA,DB$ cắt nhau tại $E$; $AN,CD$ cắt nhau tại $P$; $BN,CD$ cắt nhau tại $Q$. Chứng minh rằng $EP=EQ$.

@@imo2000b1
@goi Chứng minh $AB$ là trung trực của $EM$.
@goi $MN$ đi qua trung điểm của $AB$. Suy ra gì về $M$ và $PQ$?
@giai
**1. $E$ đối xứng $M$ qua $AB$.** $AB\parallel CD$ nên $\angle EAB=\angle ACM$. Góc giữa tiếp tuyến và dây: $\angle BAM=\angle ACM$. Vậy $\angle EAB=\angle MAB$. Tương tự $\angle EBA=\angle MBA$. Hai tam giác $EAB$, $MAB$ bằng nhau và đối xứng qua $AB$, nên $EM\perp AB$, tức $EM\perp PQ$.

**2. $M$ là trung điểm $PQ$.** $MN$ là trục đẳng phương nên đi qua trung điểm $K$ của $AB$. Vì $PQ\parallel AB$ nên trong tam giác $NPQ$, đường thẳng $NK$ đi qua trung điểm $PQ$, tức $M$ là trung điểm $PQ$.

**3. Kết luận.** $EM$ là trung trực của $PQ$ nên $EP=EQ$.
@het

@bai 6 | de | IMO 2009, Bài 2 | phương tích, tiếp tuyến
Cho tam giác $ABC$ có tâm ngoại tiếp $O$. Các điểm $P,Q$ lần lượt nằm trong các cạnh $CA,AB$. Gọi $K,L,M$ là trung điểm của $BP,CQ,PQ$. Giả sử $PQ$ tiếp xúc với đường tròn đi qua $K,L,M$. Chứng minh rằng $OP=OQ$.

@@imo2009b2
@goi $OP=OQ$ tương đương $AP\cdot PC=AQ\cdot QB$.
@goi $MK$, $ML$ là đường trung bình. Chứng minh $\triangle MKL\sim\triangle APQ$.
@giai
**1. Đưa về phương tích.** $R^2-OP^2=PA\cdot PC$, $R^2-OQ^2=QA\cdot QB$. Cần chứng minh $AP\cdot PC=AQ\cdot QB$.

**2. Đồng dạng.** $MK\parallel QB$, $MK=\dfrac{QB}2$; $ML\parallel PC$, $ML=\dfrac{PC}2$. Do đó $\angle KML=\angle QAP$. Vì $PQ$ tiếp xúc $(KLM)$ tại $M$ nên $\angle MLK=\angle KMQ=\angle AQP$ (so le trong, $MK\parallel AB$). Vậy $\triangle MKL\sim\triangle APQ$.

**3. Kết luận.** $\dfrac{MK}{ML}=\dfrac{AP}{AQ}$, tức $\dfrac{QB}{PC}=\dfrac{AP}{AQ}$, suy ra $AP\cdot PC=AQ\cdot QB$.
@het

@bai 7 | de | IMO 2013, Bài 4 | trục đẳng phương
Cho tam giác nhọn $ABC$ có trực tâm $H$, $W$ là điểm nằm trong cạnh $BC$. Gọi $M,N$ là chân đường cao kẻ từ $B,C$. Gọi $\omega_1$ là đường tròn ngoại tiếp tam giác $BWN$, $X$ là điểm trên $\omega_1$ sao cho $WX$ là đường kính; $\omega_2$ là đường tròn ngoại tiếp tam giác $CWM$, $Y$ là điểm trên $\omega_2$ sao cho $WY$ là đường kính. Chứng minh rằng $X,Y,H$ thẳng hàng.

@@imo2013b4
@goi Gọi $Z\ne W$ là giao điểm thứ hai của $\omega_1,\omega_2$. Chứng minh $A,Z,W$ thẳng hàng.
@goi Còn phải chứng minh $HZ\perp AW$.
@giai
**1. $A$ thuộc trục đẳng phương.** $B,C,M,N$ đồng viên nên $AN\cdot AB=AM\cdot AC$. Vậy $A$ có cùng phương tích đối với $\omega_1,\omega_2$. Gọi $Z\ne W$ là giao điểm thứ hai của hai đường tròn thì $A,Z,W$ thẳng hàng.

**2. $X,Y,Z$ thẳng hàng.** $WX,WY$ là đường kính nên $XZ\perp WZ$, $YZ\perp WZ$.

**3. $HZ\perp AW$.** Gọi $L$ là chân đường cao kẻ từ $A$. $B,L,H,N$ đồng viên nên $AZ\cdot AW=AN\cdot AB=AH\cdot AL$. Vậy $H,L,W,Z$ đồng viên, $\angle HZW=180^\circ-\angle HLW=90^\circ$ (nếu $W=L$ thì từ $AZ\cdot AW=AH\cdot AL$ suy ra $Z=H$ và kết luận hiển nhiên).

**4. Kết luận.** $X,Y,H$ cùng thuộc đường thẳng qua $Z$ vuông góc với $AW$.
@het

@bai 8 | tb | IMO 1985, Bài 5 | tâm đẳng phương, Miquel
Cho tam giác $ABC$. Một đường tròn tâm $O$ đi qua $A$ và $C$, cắt lại các đoạn $AB,BC$ lần lượt tại $K,N$ ($K\ne N$). Đường tròn ngoại tiếp các tam giác $ABC$ và $KBN$ cắt nhau tại đúng hai điểm phân biệt $B$ và $M$. Chứng minh rằng $\angle OMB=90^\circ$.

@@imo1985b5
@goi Ba trục đẳng phương $AC,KN,BM$ đồng quy tại $P$.
@goi $P,M,N,C$ đồng viên. Tính $PM\cdot PB$ và $BM\cdot BP$ theo phương tích.
@giai
**1. Tâm đẳng phương.** $AC,KN,BM$ là các trục đẳng phương của ba đường tròn $(O)$, $(ABC)$, $(KBN)$. Hai đường tròn sau cắt nhau tại hai điểm và $M\neq B$ nên ba đường đồng quy tại $P$ (nếu $AC\parallel KN$ thì $AKNC$ là hình thang cân, hai đường tròn $(ABC),(KBN)$ tiếp xúc nhau tại $B$, trái giả thiết).

**2. $P,M,N,C$ đồng viên.** $\angle PMN$ và $\angle NKB$: $M,N,K,B$ đồng viên nên $\angle PMN=\angle BKN$, và $A,K,N,C$ đồng viên nên $\angle BKN=\angle NCA$. Do đó $\angle PMN=\angle NCA$, tứ giác $PMNC$ nội tiếp.

**3. Hai phương tích.** Gọi $r$ là bán kính $(O)$.
$$BM\cdot BP=BN\cdot BC=OB^2-r^2,\qquad PM\cdot PB=PN\cdot PK=OP^2-r^2.$$

**4. Kết luận.** Trừ hai đẳng thức: $OB^2-OP^2=BP(BM-PM)=(BM+PM)(BM-PM)=BM^2-PM^2$. Vậy $M$ là hình chiếu của $O$ lên $BP$, $\angle OMB=90^\circ$.
@het

@bai 9 | kho | IMO 2012, Bài 5 | phương tích, tiếp tuyến
Cho tam giác $ABC$ có $\angle BCA=90^\circ$, $D$ là chân đường cao kẻ từ $C$. Gọi $X$ là điểm nằm trong đoạn $CD$. Gọi $K$ là điểm trên đoạn $AX$ sao cho $BK=BC$, $L$ là điểm trên đoạn $BX$ sao cho $AL=AC$, $M=AL\cap BK$. Chứng minh rằng $MK=ML$.

@@imo2012b5
@goi Vẽ đường tròn $(A;AC)$ và $(B;BC)$. $CD$ là đường gì của hai đường tròn này?
@goi Gọi $K_1,L_1$ là giao điểm thứ hai của $AX$ với $(B;BC)$ và $BX$ với $(A;AC)$. Bốn điểm $K,K_1,L,L_1$ có gì đặc biệt?
@goi Chứng minh $AL$ tiếp xúc với đường tròn đi qua bốn điểm đó.
@giai
**1. Hai đường tròn.** Gọi $\omega_A=(A;AC)$, $\omega_B=(B;BC)$. Hai đường tròn cùng qua $C$ và điểm đối xứng của $C$ qua $AB$, nên $CD$ là trục đẳng phương. $L\in\omega_A$, $K\in\omega_B$.

**2. Bốn điểm đồng viên.** Gọi $K_1\ne K$ là giao điểm thứ hai của $AX$ với $\omega_B$, $L_1\ne L$ là giao điểm thứ hai của $BX$ với $\omega_A$. Vì $X\in CD$ nên $\overline{XK}\cdot\overline{XK_1}=\overline{XL}\cdot\overline{XL_1}$. Vậy $K,K_1,L,L_1$ thuộc một đường tròn $\omega$.

**3. Tiếp tuyến.** $AC\perp BC$ nên $AC$ tiếp xúc $\omega_B$: $AK\cdot AK_1=AC^2=AL^2$. Vậy $AL$ tiếp xúc $\omega$ tại $L$. Tương tự $BL\cdot BL_1=BC^2=BK^2$ nên $BK$ tiếp xúc $\omega$ tại $K$.

**4. Kết luận.** $MK,ML$ là hai tiếp tuyến kẻ từ $M$ tới $\omega$ nên $MK=ML$.
@het
