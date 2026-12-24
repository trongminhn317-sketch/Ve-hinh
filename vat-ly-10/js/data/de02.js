/* Đề luyện tập số 02 */
(() => {
const { tn, ds, tln, tl } = VL.B, G = VL.giai, K = VL.K, r = VL.R, { so, tx } = VL;
VL.themDe('d02', 'Đề luyện tập số 02', {
tn: [
tn('hop-luc', r`Một khí cầu khí tượng khối lượng 6 kg đang lơ lửng đứng yên trên không nhờ lực nâng của khí helium. Gió thổi theo phương ngang tác dụng lên khí cầu một lực không đổi 80 N. Lấy $g=10\dv{m/s²}$. Để giữ khí cầu đứng yên, dây neo khí cầu phải chịu lực căng có độ lớn là`,
  ['140 N.', '100 N.', '20 N.', '80 N.'], 'B',
  { biet: [r`$m=6\dv{kg}$`, r`$F_g=80\dv{N}$`, r`$g=10\dv{m/s²}$`, 'đứng yên'], tim: 'lực căng dây neo $T$', buoc: [
    ['Tính trọng lượng', r`$$P=mg=6\cdot10=60\dv{N}$$(1)`],
    ['Cách hiểu theo bộ số của đề', r`Câu này cùng khuôn với câu 1 của các đề khác (lực giữ vật phải chống cả trọng lực lẫn gió), và bộ số $60-80-100$ cho thấy người ra đề dùng Pythagore: $$T=\sqrt{P^2+F_g^2}=\sqrt{60^2+80^2}=\sqrt{10\,000}=100\dv{N}$$(2)
Đáp án dự kiến là **B**.`],
    ['Cách hiểu sát từng chữ', r`"Lơ lửng nhờ lực nâng của khí helium" nghĩa là lực nâng $F_A$ đã cân bằng trọng lực: $F_A=P=60\dv{N}$. Khi đó dây chỉ còn phải giữ gió: $$T=\sqrt{(F_A-P)^2+F_g^2}=\sqrt{0^2+80^2}=80\dv{N}$$(3)
Hiểu vậy thì ra **D**.`],
    ['Nên làm gì khi gặp câu này', r`Đề không cho $F_A$ nên có hai cách hiểu, trang này chấm đúng cả B và D. Trong phòng thi hãy hỏi giám thị hoặc chọn theo khuôn quen thuộc (B). Câu 3 phần III của đề 04 cho rõ $F_A$ nên chỉ có một đáp số.`]],
    thu: r`Đáp số $100\dv{N}$ ứng với trường hợp lực nâng gấp đôi trọng lượng: $F_A-P=120-60=60\dv{N}$, $T=\sqrt{60^2+80^2}=100\dv{N}$.`, dap: r`**B.** $T=100\dv{N}$ (theo bộ số của đề); hiểu sát chữ thì $T=80\dv{N}$ (**D**)`, kq: { T: 100 },
    goi: ['Kể đủ các lực tác dụng lên khí cầu: trọng lực, lực nâng, gió, lực căng dây.', 'Gió nằm ngang, trọng lực thẳng đứng: hai lực vuông góc.'],
    sai: x => `Lực ${so(x)} N không khớp với tam giác lực vuông có một cạnh là gió 80 N.`, nham: [[140, 'Cộng thẳng 60 và 80. Hai lực này vuông góc nên phải dùng Pythagore.'], [20, 'Lấy hiệu 80 và 60. Hai lực này vuông góc nên phải dùng Pythagore.']] }, null,
  ['hop-luc', { che: 'bong', m: 6, Fg: 80, FA: 120, g: 10 }, 'Đọc lực căng dây khi lực nâng là 120 N. Rồi kéo lực nâng về đúng bằng trọng lượng, xem dây nằm thế nào.'], { dap2: [3] }),
tn('newton3', r`Trong một buổi tập luyện, một vận động viên đấm mạnh tay vào bao cát treo đứng yên. So sánh độ lớn lực tay tác dụng lên bao cát $(F_1)$ và độ lớn lực bao cát tác dụng ngược lại bàn tay $(F_2)$:`,
  ['$F_1>F_2$.', '$F_1<F_2$.', '$F_1=F_2$.', '$F_2=0$.'], 'C',
  r`Tay đẩy bao cát thì bao cát đẩy lại tay. Theo **định luật III Newton**: $$\vec F_1=-\vec F_2\Rightarrow F_1=F_2$$(1)
Điều này đúng ở mọi thời điểm chạm nhau, dù bao cát đang đứng yên hay đã văng đi. Đấm càng mạnh thì tay càng đau vì $F_2$ cũng lớn lên theo $F_1$. Găng đấm kéo dài thời gian va chạm nên lực nhỏ lại, nhưng hai lực vẫn bằng nhau.`,
  ['Bao cát đứng yên lúc đầu không có nghĩa là nó đẩy lại yếu hơn.', 'Bao cát nặng hơn tay nên khó dịch chuyển, nhưng lực vẫn bằng nhau.', '', 'Nếu bao cát không đẩy lại thì tay đã không thấy đau.'],
  ['newton3', { che: 'truot' }, 'Đổi khối lượng hai bên: hai lực vẫn bằng nhau, chỉ gia tốc là khác.']),
tn('thang-may', r`Một thang máy chở khách đang chuyển động thẳng đều đi xuống với tốc độ $2,0\dv{m/s}$. Nhận xét nào sau đây về lực căng dây cáp $T$ và tổng trọng lượng $P$ của cabin cùng hành khách là đúng?`,
  ['$T>P$.', '$T<P$.', '$T=P$.', '$T=0$.'], 'C',
  r`Thẳng đều nghĩa là $a=0$, đi lên hay đi xuống đều như nhau. Chọn chiều dương hướng xuống, định luật II Newton cho: $$P-T=ma=0\Rightarrow T=P$$(1)
Tốc độ $2,0\dv{m/s}$ không xuất hiện trong phép tính. Lực căng chỉ khác trọng lượng khi thang **tăng tốc hoặc giảm tốc**.`,
  ['$T>P$ thì gia tốc hướng lên: thang đang đi xuống sẽ chậm dần.', '$T<P$ thì gia tốc hướng xuống: thang sẽ đi xuống nhanh dần.', '', '$T=0$ thì chỉ còn trọng lực, cabin rơi tự do.'],
  ['thang-may', { che: 'hang', chieu: 'xuong', m: 800, V: 2, t1: 1, t2: 6, t3: 1, g: 10 }, 'So lực căng lúc bắt đầu đi xuống, lúc chạy đều và lúc hãm lại.']),
tn('roi', r`Trong thí nghiệm khảo sát sự rơi tự do của một viên bi sắt, học sinh đo được quãng đường rơi $s$ theo thời gian $t$ kể từ lúc thả không vận tốc đầu như bảng dưới. Từ bảng số liệu, nếu thả rơi viên bi từ độ cao 5,00 m thì thời gian rơi của viên bi bằng`,
  ['1,0 s.', '1,2 s.', '0,9 s.', '2,5 s.'], 'A',
  { biet: [r`tại $t=0,4\dv{s}$ có $s=0,80\dv{m}$`, '$v_0=0$', r`$h=5,00\dv{m}$`], tim: 'thời gian rơi từ độ cao 5,00 m', buoc: [
    ['Tìm $g$ từ bảng', r`Rơi không vận tốc đầu nên $s=\tfrac12gt^2$: $$g=\dfrac{2s}{t^2}=\dfrac{2\cdot0,80}{0,4^2}=\dfrac{1,60}{0,16}=10\dv{m/s²}$$(1)
Cột khác cho cùng kết quả: $\dfrac{2\cdot3,20}{0,8^2}=10\dv{m/s²}$.`],
    ['Tính thời gian rơi', r`$$t=\sqrt{\dfrac{2h}{g}}=\sqrt{\dfrac{2\cdot5,00}{10}}=1,0\dv{s}$$(2)`]],
    thu: r`Từ $0,8\dv{s}$ đến $1,0\dv{s}$ thời gian tăng $1,25$ lần thì quãng đường tăng $1,25^2=1,5625$ lần: $3,20\cdot1,5625=5,00\dv{m}$.`, dap: r`$t=1,0\dv{s}$`, kq: { t: 1, g: 10 },
    goi: ['Dùng một cột bất kì của bảng để tìm $g$.', r`Có $g$ rồi thì rút $t$ từ $h=\tfrac12gt^2$.`], sai: x => `Trong ${so(x, 2)} s vật rơi được ${so(5 * x * x, 2)} m, không phải 5,00 m.`, nham: [[1.2, r`Suy theo tỉ lệ thuận từ cột cuối ($5:3,2\cdot0,8=1,25$). Quãng đường tỉ lệ với $t^2$, không tỉ lệ với $t$. Trong $1,2\dv{s}$ bi rơi tới $7,2\dv{m}$.`], [2.5, r`Suy theo tỉ lệ thuận từ cột thứ hai ($5:0,8\cdot0,4=2,5$). Quãng đường tỉ lệ với $t^2$. Trong $2,5\dv{s}$ bi rơi tới $31,25\dv{m}$.`]] }, null,
  ['roi', { che: 'dua', a: 'bi', b: 'ta', h: 5, kk: false, g: 10 }, 'Thả từ 5 m và đọc đồng hồ.'], K.bang([.2, .4, .6, .8], [.2, .8, 1.8, 3.2], undefined, 2)),
tn('ma-sat', 'Mặt trên của bàn đạp phanh (chân phanh) trong xe ô tô thường được bọc một tấm cao su có nhiều rãnh khía sâu. Mục đích vật lí chính của thiết kế này là',
  ['tăng ma sát giữa đế giày và bàn đạp để tránh trượt chân khi phanh.', 'làm giảm lực đạp chân của người lái xe.', 'giảm khối lượng của hệ thống phanh xe.', 'làm tăng quán tính của bàn đạp phanh.'], 'A',
  r`Khi phanh gấp, chân đạp chếch và rất mạnh. Đế giày không trượt nếu lực tiếp tuyến còn nhỏ hơn ma sát nghỉ cực đại $$F_{max}=\mu_nN$$(1)
Cao su có $\mu_n$ lớn hơn kim loại trần, rãnh khía lại dồn nước và bùn đất sang bên để đế giày vẫn chạm cao su khi trời mưa. Đạp $N=400\dv{N}$: cao su $\mu_n\approx0,8$ giữ được $320\dv{N}$, kim loại ướt $\mu_n\approx0,2$ chỉ giữ được $80\dv{N}$.`,
  ['', 'Lực đạp cần thiết do hệ thống trợ lực và đòn bẩy quyết định, tấm cao su không làm nó nhỏ đi.', 'Bọc thêm cao su chỉ làm nặng thêm một chút.', 'Quán tính phụ thuộc khối lượng, và bàn đạp nặng hơn cũng chẳng có lợi gì.'],
  ['ma-sat', { che: 'day', cap: 'csu', mn: .5, mt: .4, m: 20, F: 80, g: 10 }, 'So cao su khô, cao su ướt và thép về giới hạn ma sát nghỉ.']),
tn('hop-luc', 'Hai người công nhân cùng kéo một thùng hàng trên sàn bằng hai sợi dây thừng nằm ngang vuông góc với nhau. Lực kéo của hai người lần lượt là 150 N và 200 N. Hợp lực của hai lực kéo này có độ lớn bằng',
  ['350 N.', '50 N.', '250 N.', '175 N.'], 'C', (g => ({ ...g, nham: [...g.nham, [175, 'Lấy trung bình cộng hai lực. Hợp lực là đường chéo hình chữ nhật có hai cạnh 150 và 200.']] }))(G('hop-luc', { F1: 150, F2: 200, goc: 90 })), null,
  ['hop-luc', { che: 'hai', F1: 150, F2: 200, goc: 90 }, 'Kéo góc về 0° để ra 350 N, lên 180° để ra 50 N.']),
tn('newton1', 'Một chiếc xe ô tô đỗ đứng yên trên một mặt đường nằm ngang. Cặp lực nào sau đây là hai lực cân bằng?',
  ['Trọng lực của xe và phản lực của mặt đường tác dụng lên xe.', 'Trọng lực của xe và áp lực của bánh xe đè lên mặt đường.', 'Áp lực của xe lên đường và phản lực của đường lên xe.', 'Lực kéo của động cơ và lực cản của không khí.'], 'A',
  r`Hai lực cân bằng phải đủ bốn điều kiện: đặt vào **cùng một vật**, cùng giá, ngược chiều, cùng độ lớn. Xe đỗ yên trên đường ngang chịu trọng lực $\vec P$ hướng xuống và phản lực $\vec N$ hướng lên, cả hai đặt vào xe: $$\vec P+\vec N=\vec0\Rightarrow N=P$$(1)
Đây là câu hay bẫy giữa **hai lực cân bằng** (cùng một vật) và **lực – phản lực** (hai vật khác nhau).`,
  ['', 'Trọng lực đặt vào xe, áp lực đặt vào mặt đường. Khác vật nên không phải hai lực cân bằng.', 'Đây là cặp lực và phản lực của định luật III: một lực đặt vào đường, một lực đặt vào xe.', 'Xe đang đỗ, động cơ không kéo và không khí cũng không cản.'],
  ['thang-may', { che: 'nguoi', chieu: 'len', m: 60, V: 3, t1: 2, t2: 4, t3: 2, g: 10 }, 'Lúc đứng yên hoặc chạy đều, phản lực bằng trọng lực (cân bằng). Lúc tăng tốc hai lực này lệch nhau ngay, nên chúng không phải lực và phản lực.']),
tn('newton1', 'Khi giũ mạnh chiếc áo khoác bị ướt nước mưa, các giọt nước bắn văng ra khỏi vải áo. Hiện tượng này giải thích dựa trên',
  ['lực đẩy Archimedes.', 'quán tính của các giọt nước.', 'lực ma sát nghỉ.', 'định luật vạn vật hấp dẫn.'], 'B',
  r`Khi giũ, tay làm áo chuyển động nhanh rồi **dừng (đổi chiều) đột ngột**. Giọt nước chỉ bám vào vải bằng lực rất nhỏ. Muốn giọt nước dừng theo áo cần lực $F=ma$ với $a$ rất lớn; lực bám không đủ nên giọt nước giữ nguyên vận tốc cũ và văng ra theo **quán tính**.

Ví dụ áo đang $4\dv{m/s}$ dừng trong $0,02\dv{s}$ thì $a=\dfrac{4}{0,02}=200\dv{m/s²}$, gấp khoảng 20 lần $g$.`,
  ['Lực đẩy Archimedes của không khí lên giọt nước nhỏ không đáng kể và không đổi khi giũ.', '', 'Lực bám giữ giọt nước lại trên vải, còn hiện tượng ở đây là nước rời khỏi vải.', 'Trọng lực luôn có, dù giũ hay không. Nó không làm nước bắn ngang ra.'],
  ['quan-tinh', { che: 'ao' }, 'Giũ nhẹ rồi giũ mạnh: chỉ khi áo dừng đủ gấp thì nước mới văng ra.']),
tn('trong-luc', 'Gia tốc rơi tự do trên Sao Thuỷ bằng khoảng 0,37 lần gia tốc rơi tự do trên Trái Đất. Một thiết bị thăm dò có khối lượng 200 kg được đưa từ Trái Đất lên Sao Thuỷ thì khối lượng của thiết bị trên Sao Thuỷ là',
  ['74 kg.', '200 kg.', '540 kg.', '100 kg.'], 'B',
  r`Khối lượng đo lượng chất chứa trong vật, không phụ thuộc nơi đặt vật. Thiết bị không mất đi bộ phận nào nên khối lượng vẫn là $200\dv{kg}$.

Chỉ trọng lượng thay đổi: trên Trái Đất $P_1=200\cdot9,8=1960\dv{N}$, trên Sao Thuỷ $$P_2=mg_2=200\cdot(0,37\cdot9,8)\approx725\dv{N}$$(1)`,
  ['Lấy $200\\cdot0,37$. Hệ số 0,37 áp dụng cho **trọng lượng**, không áp dụng cho khối lượng.', '', 'Lấy $200:0,37$. Khối lượng không đổi theo $g$ nên không nhân cũng không chia.', 'Không có lí do nào để khối lượng còn một nửa.'],
  ['hanh-tinh', { noi: 'thuy', m: 200 }, 'Lực kế chỉ số khác, còn cân đĩa vẫn thăng bằng với đúng những quả cân cũ.']),
tn('newton3', 'Một người đứng trên một chiếc ván trượt đang đứng yên trên sàn nhẵn, sau đó người này ném mạnh một quả bóng tạ nặng về phía trước thì thấy chiếc ván trượt cùng người lùi về phía sau. Chuyển động lùi này tuân theo',
  ['định luật III Newton về lực và phản lực.', 'định luật I Newton về quán tính.', 'lực ma sát lăn của bánh xe ván trượt.', 'lực hấp dẫn giữa người và quả bóng.'], 'A',
  r`Tay đẩy bóng về phía trước lực $\vec F$ thì bóng đẩy lại tay lực $\vec F'=-\vec F$ về phía sau. Sàn nhẵn nên lực này là lực ngang duy nhất lên người và ván, làm cả hai lùi lại.

Gia tốc lùi $a=\dfrac Fm$: lực $200\dv{N}$ đẩy người và ván nặng $50\dv{kg}$ gây $a=4\dv{m/s²}$. Tên lửa cũng bay lên theo đúng cách này: phụt khí xuống, khí đẩy lại tên lửa lên.`,
  ['', 'Theo quán tính, người đang đứng yên thì phải tiếp tục đứng yên. Người lùi được là vì có lực.', 'Ma sát lăn của bánh xe cản trở chuyển động lùi, không tạo ra nó.', 'Lực hấp dẫn giữa người và bóng nhỏ cỡ phần triệu niutơn, lại là lực hút.'],
  ['newton3', { che: 'nem' }, 'Ném quả nặng hơn hoặc ném mạnh hơn rồi xem ván lùi nhanh tới đâu.']),
tn('ma-sat', 'Khi đẩy một chiếc tủ gỗ nặng trượt trên sàn nhà, sau khi tủ đã bắt đầu dịch chuyển thì ta cảm thấy lực đẩy cần thiết để duy trì chuyển động thẳng đều nhẹ hơn so với lực đẩy lúc bắt đầu làm tủ nhúc nhích. Điều này chứng tỏ',
  ['lực ma sát trượt nhỏ hơn lực ma sát nghỉ cực đại.', 'trọng lượng của chiếc tủ giảm đi khi tủ chuyển động.', 'lực ma sát trượt luôn hướng cùng chiều chuyển động.', 'khi tủ chuyển động thì phản lực của sàn nhà bằng không.'], 'A',
  r`Muốn tủ **bắt đầu** trượt, lực đẩy phải vượt ma sát nghỉ cực đại $F_{max}=\mu_nN$. Khi tủ đã trượt đều, lực đẩy chỉ cần bằng ma sát trượt $F_t=\mu_tN$. Cùng $N=mg$, thấy lực đẩy nhỏ hơn nghĩa là $$\mu_tN<\mu_nN\Rightarrow F_t<F_{max}$$(1)
Ví dụ tủ $60\dv{kg}$ có $N=600\dv{N}$, $\mu_n=0,5$ và $\mu_t=0,4$: cần $300\dv{N}$ để nhúc nhích nhưng chỉ $240\dv{N}$ để giữ trượt đều.`,
  ['', '$P=mg$ không phụ thuộc vật đứng yên hay chuyển động.', 'Ma sát trượt luôn **ngược** chiều chuyển động. Nếu cùng chiều thì buông tay ra tủ sẽ tự chạy nhanh dần.', 'Sàn vẫn đỡ tủ: $N=P$. Phản lực bằng 0 thì tủ đã rơi xuyên sàn.'],
  ['ma-sat', { che: 'day', m: 60, mn: .5, mt: .4, F: 200, g: 10 }, 'Tăng lực đẩy từ từ: đồ thị ma sát leo tới đỉnh rồi tụt xuống ngay khi tủ trượt.']),
tn('roi', r`Đồ thị vận tốc – thời gian của một viên bi rơi tự do trong ống chân không được ghi lại như hình dưới. Quãng đường viên bi rơi được trong 0,3 s đầu tiên bằng`,
  ['0,90 m.', '0,45 m.', '3,00 m.', '0,30 m.'], 'B', K.roiDoThi(.4, 4, 's', .3), null, K.roiSim('Bật đồ thị $v-t$: quãng đường rơi bằng diện tích tam giác dưới đường.', 10), K.roiHinh(.4, 4, [1, 2, 3], [[.3, 3]]))
],
ds: [
ds('ma-sat', r`Một máy kéo dùng dây cáp nằm ngang kéo một khối bê tông nặng 400 kg trượt trên nền đường đất phẳng nằm ngang. Hệ số ma sát trượt giữa khối bê tông và mặt đường là $\mu=0,3$. Lấy $g=10\dv{m/s²}$.`, [
  ['Trọng lượng của khối bê tông là 4 000 N.', true, r`$$P=mg=400\cdot10=4000\dv{N}$$(1)`],
  ['Lực ma sát trượt tác dụng lên khối bê tông khi chuyển động có độ lớn 1 200 N.', true, r`Đường ngang nên $N=P$: $$F_{ms}=\mu N=0,3\cdot4000=1200\dv{N}$$(2)`],
  [r`Nếu máy kéo tác dụng lực kéo ngang 1 600 N thì khối bê tông thu được gia tốc $1,0\dv{m/s²}$.`, true, r`$$a=\dfrac{F-F_{ms}}{m}=\dfrac{1600-1200}{400}=1,0\dv{m/s²}$$(3)`],
  [r`Nếu giữ nguyên lực kéo 1 600 N nhưng đặt thêm lên khối bê tông một bao cát nặng 100 kg thì gia tốc của hệ giảm còn $0,2\dv{m/s²}$.`, true, r`Khối lượng hệ $m'=400+100=500\dv{kg}$. Ma sát cũng tăng theo: $$F'_{ms}=0,3\cdot500\cdot10=1500\dv{N}$$(4)$$a'=\dfrac{1600-1500}{500}=0,2\dv{m/s²}$$(5)
Khối lượng chỉ tăng $25\%$ mà gia tốc giảm 5 lần, vì phần lực dư sau khi thắng ma sát còn rất ít.`]
], ['ma-sat', { che: 'day', m: 400, mn: .33, mt: .3, F: 1600, g: 10 }, 'Đổi khối lượng từ 400 lên 500 kg mà giữ nguyên lực kéo.']),
ds('do-thi-dt', r`Một xe điện tự hành di chuyển trên một tuyến đường thẳng từ kho $A$ đến trạm phân phối $B$ rồi quay lại. Chọn gốc toạ độ tại kho $A$, chiều dương từ $A$ đến $B$. Đồ thị $(d-t)$ của cả ca làm việc được cho ở Hình 1 và đồ thị $(v-t)$ trong một lần kiểm tra vận hành được cho ở Hình 2.`, [
  ['Theo Hình 1, tốc độ trung bình của xe điện trong cả 75 phút là 0,32 km/phút.', true, r`Quãng đường tính cả đi và về: $s=12+0+12=24\dv{km}$. $$v_{tb}=\dfrac{s}{t}=\dfrac{24}{75}=0,32\dv{km/phút}$$(1)`],
  ['Vận tốc trung bình của xe điện trong cả 75 phút bằng 0.', true, r`Cuối ca xe về lại kho $A$ nên độ dịch chuyển bằng 0: $$\vec v_{tb}=\dfrac{\vec d}{t}\Rightarrow v_{tb}=\dfrac{0-0}{75}=0$$(2)
Tốc độ trung bình dùng quãng đường, vận tốc trung bình dùng độ dịch chuyển.`],
  ['Trong khoảng thời gian từ phút thứ 30 đến phút thứ 45, xe đứng yên tại trạm B để bốc dỡ hàng.', true, r`Đoạn đồ thị nằm ngang ở $d=12\dv{km}$: vị trí không đổi, $v=\dfrac{12-12}{45-30}=0$. Trạm $B$ cách kho đúng $12\dv{km}$.`],
  [r`Theo Hình 2, gia tốc của xe trong 8 s đầu tiên là $2,0\dv{m/s²}$.`, false, r`Đọc trên Hình 2: $v$ tăng từ $0$ đến $8\dv{m/s}$ trong $8\dv{s}$. $$a=\dfrac{\Delta v}{\Delta t}=\dfrac{8-0}{8-0}=1,0\dv{m/s²}$$(3)
Với $a=2,0\dv{m/s²}$ thì xe đạt $8\dv{m/s}$ ngay ở giây thứ 4.`]
], ['do-thi', { che: 'dt', pts: [[0, 0], [30, 12], [45, 12], [75, 0]], truc: ['t (phút)', 'd (km)'], kia: { pts: [[0, 0], [8, 8], [20, 8]], truc: ['t (s)', 'v (m/s)'] } }, 'Cho xe chạy và nhìn quãng đường tăng mãi trong khi độ dịch chuyển quay về 0.'],
{ hinh: [K.dt([[0, 0], [30, 12], [45, 12], [75, 0]], [0, 15, 30, 45, 60, 75], [3, 6, 9, 12], 'Hình 1. Đồ thị $(d-t)$', 't (phút)', 'd (km)'), K.vt([[0, 0], [8, 8], [20, 8]], [0, 4, 8, 12, 16, 20], [2, 4, 6, 8], 'Hình 2. Đồ thị $(v-t)$', { m: 'q-f' })] })
],
tln: [
tln('nem-ngang', r`Một vòi phun nước chữa cháy đặt ở độ cao 5,0 m so với mặt đất phun tia nước theo phương ngang với tốc độ $14\dv{m/s}$. Bỏ qua sức cản không khí, lấy $g=10\dv{m/s²}$. Tia nước chạm mặt đất tại điểm cách chân vòi phun theo phương ngang bao nhiêu mét?`, ...K.voi(5, 14)),
tln('thang-may', r`Một thang máy chở khách có tổng khối lượng 800 kg chuyển động thẳng đứng đi lên. Đồ thị vận tốc – thời gian của thang máy được cho như hình dưới. Lấy $g=10\dv{m/s²}$. Trong giai đoạn giảm tốc từ giây thứ 8 đến giây thứ 10, lực căng của cáp kéo thang máy bằng bao nhiêu newton (N)?`, ...K.thang(800, 3, 2, 8, 10, 3)),
tln('hop-luc', 'Một đèn tín hiệu giao thông được neo giữ đứng yên bởi hai dây cáp nằm ngang vuông góc với nhau kéo về hai trụ cột với các lực căng 500 N và 1 200 N. Để giữ đèn cân bằng, dây cáp thứ ba nằm ngang phải chịu lực căng bằng bao nhiêu newton (N)?', ...K.neo(500, 1200, 'Đèn', 'dây cáp')),
tln('newton2', 'Một ô tô điện có khối lượng 1 500 kg đang chạy thẳng trên đường nằm ngang thì người lái nhả chân ga kích hoạt phanh tái sinh. Lực hãm của hệ thống phanh là 3 150 N và lực cản của không khí cùng ma sát lăn là 600 N. Chọn chiều dương là chiều chuyển động của xe. Gia tốc của xe có giá trị bằng bao nhiêu m/s²?', ...K.ham(1500, 3150, 600))
],
tl: [
tl('nem-ngang', r`Một máy bay cứu trợ bay theo phương ngang, thẳng đều ở độ cao 125 m so với mặt đất với tốc độ $40\dv{m/s}$. Bỏ qua sức cản không khí, lấy $g=10\dv{m/s²}$.
a) Tính thời gian rơi của một kiện hàng cứu trợ từ lúc thả (không vận tốc đầu so với máy bay) đến khi chạm đất và tầm bay xa của nó theo phương ngang.
b) Nếu máy bay thả liên tiếp hai kiện hàng cách nhau một khoảng thời gian 1,2 s thì khoảng cách giữa hai điểm chạm đất của chúng trên mặt đất bằng bao nhiêu?`, ...K.tha(125, 40, 1.2)),
tl('ion', r`Một vệ tinh địa tĩnh khối lượng 1 500 kg thực hiện điều chỉnh quỹ đạo trong không gian vũ trụ bằng động cơ đẩy ion có lực đẩy không đổi 0,30 N. Bỏ qua mọi lực hấp dẫn và lực cản. Ban đầu vệ tinh đang đứng yên trong hệ quy chiếu khảo sát.
a) Tính gia tốc của vệ tinh trong quá trình động cơ ion hoạt động.
b) Tính tốc độ của vệ tinh đạt được và quãng đường dịch chuyển sau 8 giờ động cơ hoạt động liên tục.`, ...K.ion(1500, .3, 8)),
tl('do-thi-vt', r`Khi khảo sát chuyển động của một báo đốm săn mồi trên đường thẳng, thiết bị gắn trên người con báo ghi lại đồ thị vận tốc – thời gian $(v-t)$ như hình vẽ.
a) Tính gia tốc của con báo trong giai đoạn tăng tốc $(0\to4\dv{s})$ và giai đoạn giảm tốc $(8\to14\dv{s})$.
b) Tính tổng quãng đường con báo đã chạy được trong suốt 14 s rượt đuổi.`, ...K.hinhThang(24, 4, 8, 14, [0, 2, 4, 6, 8, 10, 12, 14], 'con báo', true))
]
});
})();
