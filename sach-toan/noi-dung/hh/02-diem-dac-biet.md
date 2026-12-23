# Các điểm đặc biệt của tam giác

## Lý thuyết

Trong cả chương, tam giác $ABC$ nội tiếp $(O)$ bán kính $R$, trực tâm $H$, trọng tâm $G$, tâm nội tiếp $I$, bán kính nội tiếp $r$, tâm bàng tiếp góc $A$ là $I_a$; $a,b,c$ là ba cạnh, $s=\dfrac{a+b+c}2$.

::: dl [Trực tâm và tâm ngoại tiếp]
Gọi $M$ là trung điểm $BC$, $A'$ là điểm đối xứng của $A$ qua $O$.

1. $BHCA'$ là hình bình hành; $H,M,A'$ thẳng hàng và $M$ là trung điểm $HA'$.
2. $\overrightarrow{AH}=2\overrightarrow{OM}$, và $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$.
3. $O,G,H$ thẳng hàng và $\overrightarrow{GH}=-2\overrightarrow{GO}$ (đường thẳng Euler).
4. $\angle BAH=\angle OAC$.
5. Các điểm đối xứng của $H$ qua ba cạnh và qua trung điểm ba cạnh đều thuộc $(O)$.
:::

::: cm
1\. $AA'$ là đường kính nên $A'C\perp AC$, mà $BH\perp AC$, vậy $A'C\parallel BH$. Tương tự $A'B\parallel CH$.

2\. $OM$ là đường trung bình của tam giác $AHA'$. Vậy $\overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{AH}=\overrightarrow{OA}+2\overrightarrow{OM}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}$.

3\. $\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=3\overrightarrow{OG}$ nên $\overrightarrow{OH}=3\overrightarrow{OG}$.

4\. $\angle BAH=90^\circ-\angle B$ và $\angle OAC=\dfrac{180^\circ-\angle AOC}2=90^\circ-\angle B$ (trường hợp góc $B$ nhọn).

5\. Qua cạnh: xem Ví dụ 1 chương trước. Qua trung điểm: ý 1.
:::

::: dl [Đường tròn Euler]
Trung điểm ba cạnh, chân ba đường cao và trung điểm $HA,HB,HC$ cùng thuộc một đường tròn, có tâm $N$ là trung điểm $OH$ và bán kính $\dfrac R2$.
:::

::: cm
Phép vị tự tâm $H$ tỉ số $\dfrac12$ biến $(O;R)$ thành đường tròn tâm $N$ bán kính $\dfrac R2$. Theo ý 5 định lý trên, các điểm đối xứng của $H$ qua ba cạnh, qua ba trung điểm và ba đỉnh $A,B,C$ đều thuộc $(O)$. Ảnh của chúng lần lượt là chân đường cao, trung điểm cạnh và trung điểm $HA,HB,HC$.
:::

::: dl [Bổ đề về trung điểm cung]
Gọi $D$ là giao điểm thứ hai của $AI$ với $(O)$. Khi đó $D$ là trung điểm cung $BC$ không chứa $A$ và
$$DB=DC=DI=DI_a.$$
Ngược lại, nếu $X$ thuộc đoạn $AD$ và $DX=DB$ thì $X=I$.
:::

::: cm
$\angle DBC=\angle DAC=\dfrac A2=\angle DCB$ nên $DB=DC$. $\angle DBI=\dfrac A2+\dfrac B2$ và $\angle DIB=\dfrac A2+\dfrac B2$ (góc ngoài tam giác $AIB$) nên $DB=DI$. Vì $BI\perp BI_a$, tam giác $IBI_a$ vuông tại $B$, $D$ nằm trên cạnh huyền $II_a$ và $DB=DI$ nên $D$ là trung điểm $II_a$.

Chiều ngược lại: trên tia $DA$ chỉ có một điểm cách $D$ một khoảng bằng $DB$.
:::

::: dl [Tiếp điểm]
Đường tròn $(I)$ tiếp xúc $BC,CA,AB$ tại $D,E,F$; đường tròn bàng tiếp góc $A$ tiếp xúc $BC$ tại $K$.

1. $AE=AF=s-a$, $BD=BF=s-b$, $CD=CE=s-c$.
2. $BK=s-c=CD$, nên trung điểm $BC$ cũng là trung điểm $DK$.
3. Gọi $D'$ là điểm đối xứng của $D$ qua $I$. Khi đó $A,D',K$ thẳng hàng.
4. $\angle BIC=90^\circ+\dfrac A2$, $\angle EDF=90^\circ-\dfrac A2$.
5. $S=sr=\dfrac{abc}{4R}$, $\sin\dfrac A2=\sqrt{\dfrac{(s-b)(s-c)}{bc}}$.
:::

::: cm
1 và 2: hai tiếp tuyến kẻ từ một điểm bằng nhau, rồi giải hệ.

3\. Phép vị tự tâm $A$ biến $(I)$ thành $(I_a)$ biến tiếp tuyến của $(I)$ tại $D'$ (song song $BC$, ở phía $A$) thành tiếp tuyến của $(I_a)$ song song với nó và ở cùng phía, đó là $BC$. Vậy $D'$ biến thành $K$.

4\. $\angle BIC=180^\circ-\dfrac B2-\dfrac C2$; $\angle EDF=\dfrac12\angle EIF=\dfrac12(180^\circ-A)$. Ý 5 là công thức quen thuộc.
:::

## Ví dụ

::: vd [IMO 2006, Bài 1]
Cho tam giác $ABC$ có tâm nội tiếp $I$. Điểm $P$ nằm trong tam giác thoả mãn $\angle PBA+\angle PCA=\angle PBC+\angle PCB$. Chứng minh rằng $AP\ge AI$, dấu bằng xảy ra khi và chỉ khi $P=I$.
:::
@hinh imo2006b1
::: lg
**1. Quỹ tích của $P$.** Tổng hai vế của giả thiết là $\angle B+\angle C$ nên $\angle PBC+\angle PCB=\dfrac{B+C}2$. Vậy $\angle BPC=180^\circ-\dfrac{B+C}2=90^\circ+\dfrac A2=\angle BIC$. $P$ và $I$ cùng phía đối với $BC$ nên $B,C,I,P$ đồng viên.

**2. Tâm của đường tròn đó.** Theo bổ đề trung điểm cung, tâm của $(BIC)$ là $D$, giao điểm thứ hai của $AI$ với $(ABC)$. Vậy $DP=DI$.

**3. Bất đẳng thức tam giác.** $AP+PD\ge AD=AI+ID$, suy ra $AP\ge AI$. Dấu bằng khi $P$ thuộc đoạn $AD$, kết hợp $DP=DI$ được $P=I$.
:::

::: vd
Cho tam giác $ABC$ nhọn, $AB<AC$, các đường cao $AD,BE,CF$ cắt nhau tại $H$, $M$ là trung điểm $BC$. Đường tròn đường kính $AH$ cắt $(O)$ tại $K\ne A$. Chứng minh rằng $K,H,M$ thẳng hàng.
:::
@hinh queue
::: lg
**1. Góc vuông tại $K$.** $K$ thuộc đường tròn đường kính $AH$ nên $KH\perp KA$.

**2. Dùng đường kính.** Gọi $AA'$ là đường kính của $(O)$ thì $KA'\perp KA$. Vậy $K,H,A'$ thẳng hàng.

**3. Kết luận.** $M$ là trung điểm $HA'$ (định lý 1) nên $M$ thuộc đường thẳng $KH$.
:::

::: vd
Đường tròn $(I)$ nội tiếp tam giác $ABC$ tiếp xúc $CA,AB$ tại $E,F$. Đường thẳng $BI$ cắt $EF$ tại $P$. Chứng minh rằng $\angle BPC=90^\circ$.
:::
@hinh iran
::: lg
Xét trường hợp $P$ nằm ngoài đoạn $EF$, về phía $E$; các trường hợp khác tương tự.

**1. Tính góc $PEC$.** $\angle PEC=\angle AEF=90^\circ-\dfrac A2$ (đối đỉnh).

**2. Tính góc $PIC$.** $\angle PIC=180^\circ-\angle BIC=90^\circ-\dfrac A2$.

**3. Kết luận.** $\angle PEC=\angle PIC$ nên $E,I,C,P$ đồng viên. Mà $\angle IEC=90^\circ$ nên $\angle IPC=90^\circ$.

Vậy $P$ thuộc đường tròn đường kính $BC$, do đó $P$ còn nằm trên đường trung bình qua trung điểm của $BC$ và $AC$.
:::

::: vd [Công thức Euler]
Chứng minh rằng $OI^2=R^2-2Rr$. Suy ra $R\ge2r$.
:::
::: lg
**1. Dùng phương tích.** Gọi $D$ là giao điểm thứ hai của $AI$ với $(O)$. $I$ nằm trong $(O)$ nên $R^2-OI^2=IA\cdot ID$.

**2. Tính $IA$ và $ID$.** $IA=\dfrac r{\sin\frac A2}$. $ID=DB=2R\sin\dfrac A2$.

**3. Kết luận.** $IA\cdot ID=2Rr$ nên $OI^2=R^2-2Rr$. Vì $OI^2\ge0$ nên $R\ge2r$, dấu bằng khi $O\equiv I$, tức tam giác đều.
:::

@bai 1 | dt | | trực tâm
Cho tam giác $ABC$ nhọn, các đường cao $AD,BE,CF$ cắt nhau tại $H$. Chứng minh rằng $HA\cdot HD=HB\cdot HE=HC\cdot HF$ và $AH\cdot AD+BH\cdot BE=AB^2$.

@@tructam2
@goi Tìm các cặp tam giác vuông đồng dạng có đỉnh $H$.
@goi $AH\cdot AD=AF\cdot AB$.
@giai
**1. Phần đầu.** $\triangle HAE\sim\triangle HBD$ (hai tam giác vuông có góc $H$ đối đỉnh) nên $\dfrac{HA}{HB}=\dfrac{HE}{HD}$, tức $HA\cdot HD=HB\cdot HE$. Tương tự $HB\cdot HE=HC\cdot HF$.

**2. Phần sau.** $\triangle AHF\sim\triangle ABD$ (chung góc $A$) nên $AH\cdot AD=AF\cdot AB$. Tương tự $BH\cdot BE=BF\cdot BA$. Cộng lại: $AB(AF+FB)=AB^2$.
@het

@bai 2 | dt+ | | trực tâm, cực trị góc
Cho tam giác $ABC$ nhọn nội tiếp $(O)$, trực tâm $H$. Chứng minh rằng $AH=2R\cos A$. Từ đó chứng minh $AH=AO$ khi và chỉ khi $\angle A=60^\circ$.
@goi Gọi $M$ là trung điểm $BC$. Tính $OM$ trong tam giác $OBM$.
@giai
**1. Tính $OM$.** Gọi $M$ là trung điểm $BC$. $\angle BOM=\dfrac12\angle BOC=\angle A$ nên $OM=R\cos A$.

**2. Tính $AH$.** $AH=2OM=2R\cos A$.

**3. Kết luận.** $AH=AO=R$ khi và chỉ khi $\cos A=\dfrac12$, tức $\angle A=60^\circ$.
@het

@bai 3 | tinh | | tiếp điểm, vị tự
Đường tròn $(I)$ nội tiếp tam giác $ABC$ tiếp xúc $BC$ tại $D$. Gọi $M,N$ là trung điểm của $BC$ và $AD$. Chứng minh rằng $M,I,N$ thẳng hàng.

@@MIN
@goi Gọi $D'$ là điểm đối xứng của $D$ qua $I$ và $K=AD'\cap BC$. $M$ là trung điểm của đoạn nào?
@giai
**1. Dùng ba điểm thẳng hàng $A,D',K$.** Gọi $D'$ là điểm đối xứng của $D$ qua $I$, $K$ là tiếp điểm của đường tròn bàng tiếp góc $A$ với $BC$. Theo định lý về tiếp điểm, $A,D',K$ thẳng hàng và $M$ là trung điểm $DK$.

**2. Vị tự tâm $D$ tỉ số $\dfrac12$.** Phép vị tự này biến $A,D',K$ lần lượt thành $N,I,M$. Vì $A,D',K$ thẳng hàng nên $N,I,M$ thẳng hàng.
@het

@bai 4 | tinh | | tâm nội tiếp
Cho tam giác $ABC$ có tâm nội tiếp $I$ và $AB+AC=2BC$. Chứng minh rằng $OI\perp AI$.

@@OIAI
@goi Gọi $D$ là giao điểm thứ hai của $AI$ với $(O)$. Cần chứng minh $I$ là trung điểm $AD$.
@goi Dùng định lý Ptolemy cho $ABDC$.
@giai
**1. Đưa về trung điểm.** Gọi $D$ là giao điểm thứ hai của $AI$ với $(O)$. $OI\perp AD$ khi và chỉ khi $I$ là trung điểm $AD$, tức $AD=2ID=2DB$.

**2. Dùng Ptolemy.** Tứ giác $ABDC$ nội tiếp, $DB=DC$: $AD\cdot BC=DB(AB+AC)=2DB\cdot BC$. Vậy $AD=2DB$.

**3. Kết luận.** $AD=2DB=2ID$ nên $I$ là trung điểm dây $AD$, suy ra $OI\perp AI$.
@het

@bai 5 | tinh+ | | trực tâm, đồng dạng
Cho tam giác $ABC$ nhọn, trực tâm $H$, $M$ là trung điểm $BC$. Đường thẳng qua $H$ vuông góc với $MH$ cắt $AB,AC$ tại $P,Q$. Chứng minh rằng $H$ là trung điểm $PQ$.

@@HPQ
@goi Gọi $D$ là điểm đối xứng của $C$ qua $H$. Chứng minh $H$ là trực tâm của một tam giác nào đó.
@giai
**1. Lấy điểm đối xứng.** Gọi $D$ là điểm đối xứng của $C$ qua $H$. $HM$ là đường trung bình của tam giác $CDB$ nên $HM\parallel DB$. Vì $PQ\perp HM$ nên $PH\perp DB$.

**2. $P$ là trực tâm của tam giác $DBH$.** $D$ thuộc đường thẳng $CH$, mà $CH\perp AB$ nên $BP\perp DH$. Kết hợp $HP\perp DB$, $P$ là trực tâm tam giác $DBH$. Vậy $DP\perp BH$.

**3. $DP\parallel CQ$.** $CQ\perp BH$ (vì $BH\perp AC$) nên $DP\parallel CQ$. Vì $H$ là trung điểm $CD$ nên hai tam giác $HDP$ và $HCQ$ bằng nhau (góc - cạnh - góc), suy ra $HP=HQ$.
@het

@bai 6 | tinh+ | | đường thẳng Simson
Cho tam giác $ABC$ nội tiếp $(O)$, trực tâm $H$, và điểm $P$ thuộc $(O)$. Chứng minh rằng đường thẳng Simson của $P$ đối với tam giác $ABC$ đi qua trung điểm của $PH$.

@@simsonPH
@goi Lấy đối xứng của $P$ qua ba cạnh. Ba điểm đó thẳng hàng trên đường nào?
@goi Chứng minh đường thẳng đó đi qua $H$ bằng cách dùng điểm đối xứng $H_a$ của $H$ qua $BC$.
@giai
Dùng góc có hướng mod $180^\circ$. Gọi $P_a,P_b,P_c$ là điểm đối xứng của $P$ qua $BC,CA,AB$.

**1. Ba điểm $P_a,P_b,P_c$ thẳng hàng.** Chúng là ảnh của các hình chiếu của $P$ qua phép vị tự tâm $P$ tỉ số $2$, mà ba hình chiếu thẳng hàng (Simson).

**2. Tính phương của $HP_a$.** Gọi $H_a$ là điểm đối xứng của $H$ qua $BC$, $H_a\in(O)$ và $H_a \in AH$. Phép đối xứng qua $BC$ biến $H_aP$ thành $HP_a$ nên
$$(HP_a,BC)=(BC,H_aP).$$
Vậy $(HP_a,BC)=(BC,AH)+(AH,H_aP)=90^\circ+(H_aA,H_aP)=90^\circ+(CA,CP)$.

**3. Tính phương của $HP_b$.** Tương tự $(HP_b,CA)=90^\circ+(H_bB,H_bP)=90^\circ+(CB,CP)$. Suy ra
$$(HP_b,BC)=(HP_b,CA)+(CA,CB)=90^\circ+(CB,CP)+(CA,CB)=90^\circ+(CA,CP).$$

**4. Kết luận.** $(HP_a,BC)=(HP_b,BC)$ nên $H,P_a,P_b$ thẳng hàng. Vậy $H$ thuộc đường thẳng $P_aP_bP_c$. Phép vị tự tâm $P$ tỉ số $\dfrac12$ biến đường thẳng này thành đường thẳng Simson và biến $H$ thành trung điểm $PH$.
@het

@bai 7 | de | IMO 2002, Bài 2 | tâm nội tiếp
Cho đường tròn $(O)$ đường kính $BC$ và điểm $A$ trên đường tròn sao cho $0^\circ<\angle AOB<120^\circ$. Gọi $D$ là điểm chính giữa cung $AB$ không chứa $C$. Đường thẳng qua $O$ song song với $DA$ cắt $AC$ tại $J$. Đường trung trực của $OA$ cắt $(O)$ tại $E,F$. Chứng minh rằng $J$ là tâm đường tròn nội tiếp tam giác $CEF$.

@@imo2002b2
@goi $A$ là điểm gì của cung $EF$?
@goi Dùng chiều ngược của bổ đề trung điểm cung: chỉ cần $AJ=AE$.
@giai
**1. $CA$ là phân giác góc $ECF$.** $E,F$ thuộc trung trực của $OA$ nên $AE=OE=R$, $AF=OF=R$. Vậy $AE=AF$, $A$ là trung điểm cung $EF$ không chứa $C$ (cung $EF$ chứa $A$ có số đo $120^\circ$ với $A$ là điểm giữa, mà $\angle AOC=180^\circ-\angle AOB>60^\circ$ nên $C$ nằm ngoài cung này).

**2. $AJ=R$.** $D$ là điểm chính giữa cung $AB$ nên $OD\perp AB$. $BC$ là đường kính nên $AC\perp AB$. Vậy $OD\parallel AJ$. Mà $OJ\parallel DA$ nên $ODAJ$ là hình bình hành, $AJ=OD=R$.

**3. Kết luận.** $J$ thuộc đoạn $AC$, $AJ=AE=AF$. Theo bổ đề trung điểm cung (chiều ngược) áp dụng cho tam giác $CEF$, $J$ là tâm nội tiếp.
@het

@bai 8 | de | IMO 2008, Bài 1 | trực tâm, công thức trung tuyến
Cho tam giác $ABC$ nhọn, trực tâm $H$. Đường tròn tâm là trung điểm của $BC$ và đi qua $H$ cắt đường thẳng $BC$ tại $A_1,A_2$. Tương tự có $B_1,B_2$ trên $CA$ và $C_1,C_2$ trên $AB$. Chứng minh rằng sáu điểm $A_1,A_2,B_1,B_2,C_1,C_2$ cùng thuộc một đường tròn.

@@imo2008b1
@goi Đoán tâm của đường tròn. Trung trực của $A_1A_2$ đi qua điểm nào?
@goi Tính $OA_1^2=OM^2+MH^2$. Dùng trung điểm $N$ của $OH$.
@giai
**1. Tâm.** Gọi $M$ là trung điểm $BC$. $M$ cũng là trung điểm $A_1A_2$ và $OM\perp BC$, nên $OA_1=OA_2$. Ta chứng minh sáu điểm cách đều $O$.

**2. Tính $OA_1$.** $OA_1^2=OM^2+MA_1^2=OM^2+MH^2$. Gọi $N$ là trung điểm $OH$. Công thức trung tuyến trong tam giác $OMH$:
$$OM^2+MH^2=2MN^2+\frac{OH^2}2.$$

**3. Dùng đường tròn Euler.** $N$ là tâm đường tròn Euler, đi qua $M$, bán kính $\dfrac R2$. Vậy
$$OA_1^2=\frac{R^2}2+\frac{OH^2}2.$$

**4. Kết luận.** Kết quả không phụ thuộc cạnh đang xét nên $OA_1=OA_2=OB_1=OB_2=OC_1=OC_2$.
@het

@bai 9 | de | | trung điểm cung, đồng dạng
Cho tam giác $ABC$ ($AB\ne AC$) nội tiếp $(O)$, tâm nội tiếp $I$. Gọi $M$ là điểm chính giữa cung $BC$ chứa $A$, $D$ là điểm chính giữa cung $BC$ không chứa $A$. Đường thẳng $MI$ cắt $(O)$ tại $T\ne M$, đường thẳng $TD$ cắt $BC$ tại $N$. Chứng minh rằng $IN\perp AD$.

@@TNphangiac
@goi $\angle MTD$ bằng bao nhiêu? Vậy cần chứng minh $\angle DIN=\angle DTI$.
@goi Chứng minh $DN\cdot DT=DB^2$.
@giai
**1. Góc vuông tại $T$.** $MD$ là đường kính của $(O)$ nên $\angle MTD=90^\circ$, tức $\angle DTI=90^\circ$.

**2. Hệ thức.** $\angle DBN=\angle DBC=\angle DCB=\angle DTB$ nên $\triangle DBN\sim\triangle DTB$, suy ra $DN\cdot DT=DB^2$. Theo bổ đề trung điểm cung, $DB=DI$. Vậy $DN\cdot DT=DI^2$.

**3. Đồng dạng.** Từ $\dfrac{DN}{DI}=\dfrac{DI}{DT}$ và góc $D$ chung, $\triangle DNI\sim\triangle DIT$. Vậy $\angle DIN=\angle DTI=90^\circ$, tức $IN\perp AD$.
@het

@bai 10 | tb | IMO 2010, Bài 2 | tâm nội tiếp, đồng dạng
Cho tam giác $ABC$ có tâm nội tiếp $I$, nội tiếp đường tròn $\Gamma$. Đường thẳng $AI$ cắt $\Gamma$ tại $D\ne A$. Điểm $E$ trên cung $BDC$, điểm $F$ trên cạnh $BC$ thoả mãn $\angle BAF=\angle CAE<\dfrac12\angle BAC$. Gọi $G$ là trung điểm $IF$. Chứng minh rằng giao điểm của $DG$ và $EI$ thuộc $\Gamma$.

@@imo2010b2
@goi $D$ là trung điểm $II_a$ với $I_a$ là tâm bàng tiếp góc $A$. Vậy $DG$ song song với đường nào?
@goi Chứng minh $AI\cdot AI_a=AB\cdot AC=AF\cdot AE$.
@goi Suy ra $\triangle AIE\sim\triangle AFI_a$.
@giai
**1. $DG\parallel I_aF$.** Gọi $I_a$ là tâm bàng tiếp góc $A$. $D$ là trung điểm $II_a$, $G$ là trung điểm $IF$ nên $DG\parallel I_aF$.

**2. Hai hệ thức.** $\angle AIB=90^\circ+\dfrac C2=\angle ACI_a$ và $\angle BAI=\angle I_aAC$ nên $\triangle ABI\sim\triangle AI_aC$, $AI\cdot AI_a=AB\cdot AC$. Tương tự $\angle ABF=\angle AEC$ và $\angle BAF=\angle EAC$ nên $\triangle ABF\sim\triangle AEC$, $AE\cdot AF=AB\cdot AC$.

**3. Đồng dạng.** Vậy $\dfrac{AI}{AF}=\dfrac{AE}{AI_a}$. Mặt khác $\angle IAE=\angle FAI_a$ (cùng bằng $\dfrac A2-\angle CAE$). Do đó $\triangle AIE\sim\triangle AFI_a$, $\angle AEI=\angle AI_aF$.

**4. Kết luận.** Gọi $T\ne E$ là giao điểm thứ hai của $EI$ với $\Gamma$. $\angle ADT=\angle AET=\angle AEI=\angle AI_aF=\angle ADG$, và $T$, $G$ cùng phía đối với $AD$ (phía của $F$). Vậy $T$ thuộc $DG$.
@het
