/* Đề luyện tập số 03 */
(() => {
const { tn, ds, tln, tl } = VL.B, G = VL.giai, K = VL.K, r = VL.R, { so } = VL;
VL.themDe('d03', 'Đề luyện tập số 03', {
tn: [
tn('hop-luc', r`Một chiếc đèn chùm khối lượng 16 kg được treo lơ lửng đứng yên trên không bằng dây cáp. Gió thổi ngang tác dụng lên đèn một lực không đổi 120 N. Lấy $g=10\dv{m/s²}$. Để đèn đứng yên, lực căng của dây cáp treo đèn có độ lớn là`,
  ['280 N.', '40 N.', '200 N.', '160 N.'], 'C', G('drone', { m: 16, Fg: 120, ten: 'lực căng dây cáp' }), null,
  ['hop-luc', { che: 'den', m: 16, Fg: 120, g: 10 }, 'Dây lệch theo chiều gió. Tăng gió lên và xem cả góc lệch lẫn lực căng tăng theo.']),
tn('newton3', r`Trong một vụ va chạm giữa một xe tải hạng nặng và một chiếc xe máy đang dừng bên đường, gọi $F_1$ là độ lớn lực của xe tải tác dụng lên xe máy và $F_2$ là độ lớn lực của xe máy tác dụng lên xe tải. Kết luận nào sau đây đúng?`,
  [r`$F_1\gg F_2$.`, '$F_1=F_2$.', '$F_1<F_2$.', '$F_2=0$.'], 'B',
  r`Hai lực này là một cặp lực và phản lực nên theo **định luật III Newton** luôn bằng nhau: $$\vec F_1=-\vec F_2\Rightarrow F_1=F_2$$(1)
Hậu quả khác nhau vì khối lượng khác nhau. Lực va chạm $30\,000\dv{N}$: xe máy và người nặng $200\dv{kg}$ nhận gia tốc $\dfrac{30\,000}{200}=150\dv{m/s²}$ (khoảng $15g$), còn xe tải $15\,000\dv{kg}$ chỉ nhận $\dfrac{30\,000}{15\,000}=2\dv{m/s²}$, tài xế gần như không thấy gì.`,
  ['Xe tải gây hậu quả lớn hơn vì xe máy có khối lượng nhỏ nên gia tốc rất lớn. Lực vẫn bằng nhau.', '', 'Xe máy bị hất văng là do gia tốc lớn, không phải do lực lên xe tải lớn hơn.', 'Xe tải vẫn bị móp đầu xe, chứng tỏ xe máy có tác dụng lực lên nó.'],
  ['newton3', { che: 'xe' }, 'Hai lực kế chỉ số bằng nhau, còn hai gia tốc chênh nhau hàng chục lần.']),
tn('newton1', r`Một cuốn sách đặt trên mặt bàn của toa tàu hoả đang chạy thẳng đều với tốc độ $60\dv{km/h}$ trên đường ray nằm ngang. Hợp lực tác dụng lên cuốn sách có độ lớn bằng`,
  ['trọng lượng của cuốn sách.', 'lực ma sát nghỉ giữa sách và mặt bàn.', 'không.', 'lực kéo của đầu máy tàu hoả.'], 'C',
  r`Sách chạy **thẳng đều** cùng tàu nên $a=0$, suy ra $$F_{hl}=ma=0$$(1)
Tốc độ $60\dv{km/h}$ lớn hay nhỏ không quan trọng, chỉ cần nó không đổi. Đây là ý chính của định luật I Newton: đứng yên và chuyển động thẳng đều đều có hợp lực bằng 0. Bạn ngồi trên tàu chạy êm có thể đặt cốc nước lên bàn y như ở nhà.`,
  ['Trọng lượng đã được phản lực $N$ của mặt bàn cân bằng: $N=P$.', 'Tàu chạy đều thì sách không có xu hướng trượt, ma sát nghỉ bằng 0.', '', 'Đầu máy kéo toa tàu, không trực tiếp kéo cuốn sách.'],
  ['san-xe', { che: 'xe', v: 16.5, a: 0, mu: .3, m: 1 }, 'Chạy đều thì không cần ma sát. Cho xe phanh lại, ma sát mới xuất hiện để giữ đồ vật.']),
tn('roi', r`Trong thí nghiệm thả rơi tự do một viên bi chì từ trạng thái đứng yên, cảm biến ghi lại vận tốc $v$ theo thời gian $t$ như bảng dưới. Quãng đường viên bi rơi được sau $0,4\dv{s}$ kể từ lúc thả bằng`,
  ['0,784 m.', '1,568 m.', '3,920 m.', '0,392 m.'], 'A',
  { biet: [r`tại $t=0,4\dv{s}$ có $v=3,92\dv{m/s}$`, '$v_0=0$'], tim: r`quãng đường rơi trong $0,4\dv{s}$`, buoc: [
    ['Tìm gia tốc từ bảng', r`Cứ $0,1\dv{s}$ vận tốc tăng đều $0,98\dv{m/s}$ nên: $$g=\dfrac{\Delta v}{\Delta t}=\dfrac{3,92-0}{0,4}=9,8\dv{m/s²}$$(1)`],
    ['Tính quãng đường', r`$$s=\tfrac12gt^2=\tfrac12\cdot9,8\cdot0,4^2=0,784\dv{m}$$(2)`]],
    thu: r`Tốc độ trung bình của vật nhanh dần đều từ $0$ đến $3,92$ là $1,96\dv{m/s}$, nên $s=1,96\cdot0,4=0,784\dv{m}$.`, dap: r`$s=0,784\dv{m}$`, kq: { s: .784, g: 9.8 },
    goi: ['Bảng cho vận tốc. Mỗi 0,1 s vận tốc tăng bao nhiêu? Đó là cách tìm gia tốc.', r`Rơi không vận tốc đầu: $s=\tfrac12gt^2$.`],
    sai: x => `Đi ${so(x, 3)} m trong 0,4 s là tốc độ trung bình ${so(x / .4, 2)} m/s. Vật nhanh dần đều từ 0 đến 3,92 m/s nên tốc độ trung bình phải là 1,96 m/s.`,
    nham: [[1.568, r`Lấy $v\cdot t=3,92\cdot0,4$, tức coi vật chạy đều với tốc độ cuối. Vật tăng tốc từ 0 nên quãng đường chỉ bằng một nửa.`], [3.92, r`Đó là vận tốc $3,92\dv{m/s}$ ghi trong bảng, không phải quãng đường.`], [.392, r`Lấy $0,98\cdot0,4$, tức dùng vận tốc lúc $0,1\dv{s}$ cho cả quãng đường.`]] }, null,
  K.roiSim('So quãng đường rơi với diện tích dưới đồ thị $v-t$.'), K.bang([.1, .2, .3, .4], [.98, 1.96, 2.94, 3.92], 'Vận tốc $v$ (m/s)', 2)),
tn('ma-sat', 'Vận động viên leo núi nhân tạo thường xoa bột magie trắng vào lòng bàn tay trước khi leo. Tác dụng vật lí chính của việc làm này là',
  ['giảm ma sát trượt để tay di chuyển mượt trên vách đá.', 'hút ẩm mồ hôi và tăng hệ số ma sát nghỉ giữa tay và mỏm đá.', 'giảm trọng lượng cơ thể vận động viên.', 'tăng áp lực của ngón tay lên vách đá.'], 'B',
  r`Mồ hôi tạo một lớp nước giữa da và đá, đóng vai trò như chất bôi trơn làm $\mu_n$ giảm. Bột magie hút khô mồ hôi, nhờ vậy hệ số ma sát nghỉ tăng và $$F_{max}=\mu_nN$$(1)
tăng theo mà không phải bám mạnh hơn. Ví dụ ngón tay ép $N=300\dv{N}$: tay ướt $\mu_n=0,4$ giữ được $120\dv{N}$, tay khô $\mu_n=0,8$ giữ được $240\dv{N}$. Đây là chỗ cần ma sát **có ích**.`,
  ['Người leo núi cần tay bám chặt. Trượt tay là ngã.', '', '$P=mg$ không đổi, một nhúm bột còn làm nặng thêm vài gam.', 'Áp lực do cơ tay tạo ra, bột không làm tăng lực bám của ngón.'],
  ['ma-sat', { che: 'day', cap: 'csu', mn: .5, mt: .4, m: 30, F: 140, g: 10 }, 'Đổi cặp bề mặt từ ướt sang khô với cùng lực đẩy.']),
tn('hop-luc', r`Hai xe đầu kéo cùng kéo một chiếc tàu bị mắc cạn bằng hai dây cáp nằm ngang hợp với nhau một góc $60^\circ$. Mỗi xe kéo với lực có độ lớn 40 000 N. Hợp lực của hai lực kéo này có độ lớn xấp xỉ`,
  ['40 000 N.', '80 000 N.', '69 282 N.', '56 569 N.'], 'C',
  (g => ({ ...g, thu: r`Hai lực bằng nhau thì có cách nhanh: $F=2F_1\cos\dfrac\alpha2=2\cdot40\,000\cdot\cos30^\circ\approx69\,282\dv{N}$.`, nham: [...g.nham, [40000, r`Hợp lực bằng mỗi lực chỉ đúng khi góc là $120^\circ$. Ở đây góc $60^\circ$ nên hợp lực lớn hơn nhiều.`]] }))(G('hop-luc', { F1: 40000, F2: 40000, goc: 60 })), null,
  ['hop-luc', { che: 'hai', canh: 'tau', F1: 40000, F2: 40000, goc: 60 }, 'Tìm góc mà hợp lực đúng bằng một lực.']),
tn('newton1', 'Một thùng hàng được đặt đứng yên trên mặt sàn nằm ngang của một nhà kho. Phản lực của mặt sàn tác dụng lên thùng hàng có đặc điểm:',
  ['hướng thẳng đứng lên trên và có độ lớn bằng trọng lượng thùng hàng.', 'hướng thẳng đứng xuống dưới và đặt vào mặt sàn.', 'hướng nằm ngang ngược chiều với lực kéo.', 'có độ lớn nhỏ hơn trọng lượng của thùng hàng.'], 'A',
  r`Phản lực $\vec N$ do **sàn đẩy thùng**, vuông góc với mặt sàn và hướng ra khỏi mặt sàn, tức là thẳng đứng lên trên. Thùng đứng yên nên theo phương thẳng đứng: $$N-P=0\Rightarrow N=P=mg$$(1)
Thùng $50\dv{kg}$ thì $N=50\cdot10=500\dv{N}$.`,
  ['', 'Lực hướng xuống đặt vào sàn là **áp lực** của thùng lên sàn, chính là phản lực của $\\vec N$ theo định luật III.', 'Lực nằm ngang ngược chiều kéo là ma sát. Ở đây không ai kéo nên cũng không có lực đó.', 'Nếu $N<P$ thì hợp lực hướng xuống, thùng phải lún (rơi) nhanh dần.'],
  ['ma-sat', { che: 'day', m: 50, mn: .3, mt: .25, F: 0, g: 10 }, 'Chưa đẩy thì chỉ có hai mũi tên $\\vec P$ và $\\vec N$ dài bằng nhau. Đổi khối lượng xem $N$ đổi theo.']),
tn('newton1', 'Khi xe buýt đang chạy thẳng đều mà bất ngờ rẽ ngoặt gấp sang bên trái, hành khách đứng trên xe bị nghiêng người hẳn sang bên phải. Hiện tượng này là do',
  ['quán tính của hành khách có xu hướng giữ nguyên hướng chuyển động thẳng ban đầu.', 'lực ma sát của sàn xe đẩy hành khách sang phải.', 'lực li tâm xuất hiện đẩy hành khách sang trái.', 'trọng lực của hành khách bị lệch sang bên phải.'], 'A',
  r`Trước khi rẽ, người đang chuyển động thẳng cùng xe. Xe rẽ trái, sàn xe kéo **bàn chân** sang trái nhờ ma sát, còn phần thân trên theo **quán tính** vẫn muốn đi thẳng. Nhìn từ trong xe, người ngả sang phải.

Quán tính giữ nguyên cả **độ lớn** lẫn **hướng** của vận tốc: phanh thì chúi tới, tăng tốc thì ngả sau, rẽ trái thì nghiêng phải.`,
  ['', 'Ma sát của sàn kéo chân sang **trái**, cùng phía xe rẽ.', 'Ngay trong câu này đã trái với hiện tượng: người nghiêng sang phải chứ không sang trái.', 'Trọng lực luôn thẳng đứng hướng xuống, không lệch khi xe rẽ.'],
  ['quan-tinh', { che: 're', v: 30 }, 'Nhìn từ trên xuống: xe rẽ, còn người vẫn đi thẳng một đoạn.']),
tn('trong-luc', 'Một tàu vũ trụ mang mẫu đá khối lượng 5,0 kg từ Trái Đất lên Sao Hoả (nơi gia tốc rơi tự do nhỏ hơn trên Trái Đất khoảng 2,6 lần). Khi ở trên bề mặt Sao Hoả, khối lượng của mẫu đá là',
  ['1,92 kg.', '5,0 kg.', '13,0 kg.', '0 kg.'], 'B',
  r`Khối lượng là lượng chất của mẫu đá, không đổi khi chuyển từ nơi này sang nơi khác: vẫn $5,0\dv{kg}$.

Trọng lượng thì giảm: trên Trái Đất $P_1=5,0\cdot9,8=49\dv{N}$, trên Sao Hoả $$P_2=\dfrac{P_1}{2,6}=\dfrac{49}{2,6}\approx18,8\dv{N}$$(1)`,
  ['Lấy $5,0:2,6$. Số 2,6 dùng cho **trọng lượng**, không dùng cho khối lượng.', '', 'Lấy $5,0\\cdot2,6$. Khối lượng không phụ thuộc $g$.', 'Kể cả trong trạng thái không trọng lượng, mẫu đá vẫn còn nguyên khối lượng.'],
  ['hanh-tinh', { noi: 'hoa', m: 5 }, 'So số chỉ lực kế ở hai nơi.']),
tn('newton3', 'Vòi tưới cây phun xoay tự động hoạt động nhờ nước phun mạnh ra từ các đầu vòi cong theo một hướng, làm thân vòi quay tròn theo hướng ngược lại. Chuyển động quay của vòi tưới được giải thích trực tiếp bằng',
  ['định luật I Newton.', 'định luật II Newton.', 'định luật III Newton.', 'lực ma sát lăn.'], 'C',
  r`Đầu vòi cong đẩy nước ra theo một hướng thì nước đẩy lại đầu vòi theo hướng ngược lại, cùng độ lớn: $$\vec F_{\text{nước→vòi}}=-\vec F_{\text{vòi→nước}}$$(1)
Các đầu vòi cong đều về cùng một phía nên các phản lực cùng làm thân vòi quay quanh trục. Tên lửa, mực phun nước để bơi và bóng bay xì hơi đều chuyển động nhờ phản lực như vậy.`,
  ['Định luật I nói về vật có hợp lực bằng 0, không cho biết vì sao vòi bị đẩy.', 'Định luật II cho biết vòi quay nhanh dần ra sao khi đã có lực. Lực đó do đâu mà có thì phải dùng định luật III.', '', 'Ma sát ở trục quay cản trở vòi quay.'],
  ['newton3', { che: 'voi' }, 'Tăng lực phun nước và xem vòi quay nhanh lên theo chiều ngược với tia nước.']),
tn('ma-sat', 'Tại sao khi chế tạo các ổ trục máy móc cơ khí, người ta thường làm nhẵn bóng bề mặt tiếp xúc giữa trục và bạc lót đồng thời bơm thêm dầu mỡ?',
  ['Để giảm tối đa lực ma sát trượt và tránh làm nóng, hỏng chi tiết máy.', 'Để tăng lực ma sát nghỉ giúp trục quay ổn định.', 'Để làm tăng khối lượng của trục quay.', 'Để tăng áp lực giữa trục và ổ đỡ.'], 'A',
  r`$F_{ms}=\mu_tN$ phụ thuộc hệ số $\mu_t$. Mặt nhẵn bóng bớt các gờ móc vào nhau, dầu mỡ tạo màng ngăn hai mặt kim loại, cả hai cùng làm $\mu_t$ nhỏ đi. Lực ma sát nhỏ thì nhiệt sinh ra ít, trục không bị giãn nở, kẹt hay mòn.

Ở đây ma sát **có hại** nên phải giảm. Lốp xe, đế giày, phanh thì ngược lại, cần tăng.`,
  ['', 'Trục phải quay trơn tru, không cần ma sát nghỉ giữ lại.', 'Khối lượng không phải mục đích, và đánh bóng còn làm trục nhẹ đi chút ít.', 'Áp lực lớn chỉ làm ma sát tăng: $F_{ms}=\\mu_tN$.'],
  ['ma-sat', { che: 'day', cap: 'dau', mn: .1, mt: .07, m: 20, F: 30, g: 10 }, 'So thép khô với thép có dầu ở cùng một lực ép.']),
tn('roi', r`Đồ thị vận tốc – thời gian $(v-t)$ của một vật rơi tự do trong ống chân không được ghi lại như hình dưới. Tốc độ của vật tại thời điểm $t=0,35\dv{s}$ bằng`,
  [r`3,0 m/s.`, '3,5 m/s.', '4,0 m/s.', '2,5 m/s.'], 'B', K.roiDoThi(.4, 4, 'v', .35), null, K.roiSim('Rê trên đồ thị $v-t$ tới 0,35 s để đọc tốc độ.', 10), K.roiHinh(.4, 4, [1, 2, 3], [[.3, 3]]))
],
ds: [
ds('ma-sat', r`Trong một xưởng gỗ, công nhân dùng dây cáp nằm ngang kéo một khúc gỗ nặng 300 kg trượt trên nền nhà xưởng phẳng nằm ngang. Hệ số ma sát trượt giữa khúc gỗ và mặt sàn là $\mu=0,25$. Lấy $g=10\dv{m/s²}$.`, [
  ['Trọng lượng của khúc gỗ là 3 000 N.', true, r`$$P=mg=300\cdot10=3000\dv{N}$$(1)`],
  ['Lực ma sát trượt tác dụng lên khúc gỗ khi trượt có độ lớn 750 N.', true, r`$$F_{ms}=\mu N=\mu P=0,25\cdot3000=750\dv{N}$$(2)`],
  ['Nếu lực kéo nằm ngang của công nhân bằng 750 N thì khúc gỗ chuyển động thẳng đều.', true, r`Khi đang trượt, hợp lực $F_k-F_{ms}=750-750=0$ nên $a=0$: khúc gỗ trượt thẳng đều.`],
  [r`Nếu lực kéo nằm ngang tăng lên thành 1 050 N thì khúc gỗ thu được gia tốc $1,0\dv{m/s²}$.`, true, r`$$a=\dfrac{F_k-F_{ms}}{m}=\dfrac{1050-750}{300}=1,0\dv{m/s²}$$(3)`]
], ['ma-sat', { che: 'day', m: 300, mn: .28, mt: .25, F: 1050, g: 10 }, 'Hạ lực kéo từ 1 050 N về 750 N khi gỗ đang trượt để thấy nó chuyển sang chạy đều.']),
ds('do-thi-dt', r`Một robot vận chuyển vật tư y tế di chuyển dọc theo hành lang thẳng của bệnh viện. Chọn gốc toạ độ tại kho dược, chiều dương hướng từ kho dược đến khu điều trị. Đồ thị $(d-t)$ của robot trong một lượt giao hàng được cho ở Hình 1 và đồ thị $(v-t)$ trong một lần chạy thử nghiệm được cho ở Hình 2.`, [
  ['Theo Hình 1, tổng quãng đường robot đi được trong 50 s đầu bằng 105 m.', true, r`Đi tới $60\dv{m}$, đứng yên, rồi lùi từ $60\dv{m}$ về $15\dv{m}$: $$s=60+0+(60-15)=60+45=105\dv{m}$$(1)`],
  [r`Vận tốc trung bình của robot trong 50 s đầu bằng $2,1\dv{m/s}$.`, false, r`Vận tốc trung bình dùng **độ dịch chuyển** $d=15-0=15\dv{m}$: $$v_{tb}=\dfrac{d}{t}=\dfrac{15}{50}=0,3\dv{m/s}$$(2)
Số $2,1=\dfrac{105}{50}$ là **tốc độ** trung bình, dùng quãng đường.`],
  [r`Trong khoảng thời gian từ giây thứ 30 đến giây thứ 50, robot quay ngược chiều dương với tốc độ $2,25\dv{m/s}$.`, true, r`$$v=\dfrac{\Delta d}{\Delta t}=\dfrac{15-60}{50-30}=\dfrac{-45}{20}=-2,25\dv{m/s}$$(3)
Dấu trừ là ngược chiều dương, độ lớn $2,25\dv{m/s}$ là tốc độ.`],
  ['Theo Hình 2, quãng đường robot đi được trong 10 s đầu bằng 16 m.', true, r`Diện tích dưới đồ thị $v-t$ gồm tam giác (0 đến 4 s) và chữ nhật (4 đến 10 s): $$s=\tfrac12\cdot4\cdot2+(10-4)\cdot2=4+12=16\dv{m}$$(4)`]
], ['do-thi', { che: 'dt', pts: [[0, 0], [20, 60], [30, 60], [50, 15]], truc: ['t (s)', 'd (m)'], kia: { pts: [[0, 0], [4, 2], [10, 2]], truc: ['t (s)', 'v (m/s)'] } }, 'So hai số chạy cạnh nhau: quãng đường và độ dịch chuyển.'],
{ hinh: [K.dt([[0, 0], [20, 60], [30, 60], [50, 15]], [0, 10, 20, 30, 40, 50], [15, 30, 45, 60], 'Hình 1. Đồ thị $(d-t)$'), K.vt([[0, 0], [4, 2], [10, 2]], [0, 2, 4, 6, 8, 10], [.5, 1, 1.5, 2], 'Hình 2. Đồ thị $(v-t)$', { m: 'q-f' })] })
],
tln: [
tln('nem-ngang', r`Một máy cho cá ăn tự động đặt ở độ cao 1,8 m so với mặt nước ao văng các viên thức ăn theo phương ngang với tốc độ $8,5\dv{m/s}$. Bỏ qua lực cản không khí, lấy $g=10\dv{m/s²}$. Viên thức ăn rơi chạm mặt nước tại vị trí cách đường thẳng đứng qua miệng máy bao nhiêu mét?`, ...K.voi(1.8, 8.5)),
tln('thang-may', r`Một thang máy chở vật liệu có tổng khối lượng 700 kg chuyển động thẳng đứng đi lên. Đồ thị vận tốc – thời gian của thang máy được cho như hình dưới. Lấy $g=10\dv{m/s²}$. Trong 3 s đầu tiên, lực căng của dây cáp kéo thang máy bằng bao nhiêu newton (N)?`, ...K.thang(700, 3, 3, 12, 15, 1)),
tln('hop-luc', 'Tại đỉnh một cột ăng-ten, hai dây néo nằm ngang vuông góc với nhau kéo cột với các lực căng 600 N và 800 N. Để giữ cột không bị nghiêng lệch, dây néo thứ ba nằm ngang phải chịu lực căng bằng bao nhiêu newton (N)?', ...K.neo(600, 800, 'Đỉnh cột', 'dây néo')),
tln('newton2', 'Một xe buýt điện khối lượng 10 tấn đang chạy thẳng trên đường ngang thì hãm phanh vào bến. Lực hãm phanh là 18 000 N và tổng lực cản của môi trường cùng ma sát lăn là 2 000 N. Chọn chiều dương là chiều chuyển động của xe. Gia tốc của xe có giá trị bằng bao nhiêu m/s²?', ...K.ham(10000, 18000, 2000, 'buyt', 50))
],
tl: [
tl('nem-ngang', r`Một trực thăng cứu hộ bay ngang, thẳng đều ở độ cao 20 m so với mặt đất với tốc độ $15\dv{m/s}$ để thả hàng tiếp tế. Bỏ qua sức cản không khí, lấy $g=10\dv{m/s²}$.
a) Tính thời gian rơi của một kiện hàng từ lúc thả (không vận tốc đầu so với trực thăng) đến khi chạm đất và tầm bay xa của nó theo phương ngang.
b) Nếu cứ sau mỗi 0,8 s, trực thăng thả một kiện hàng thì khoảng cách giữa hai điểm chạm đất của hai kiện hàng được thả liên tiếp bằng bao nhiêu?`, ...K.tha(20, 15, .8, 'trực thăng')),
tl('ion', r`Một tàu thăm dò không người lái khối lượng 500 kg hoạt động ở vùng không gian rất xa các thiên thể (bỏ qua mọi lực hấp dẫn và lực cản) sử dụng động cơ ion tạo ra lực đẩy không đổi 0,15 N. Ban đầu tàu đang đứng yên.
a) Tính độ lớn gia tốc của tàu thăm dò trong quá trình động cơ ion hoạt động.
b) Tính tốc độ của tàu đạt được và quãng đường tàu đi được sau 10 giờ động cơ hoạt động liên tục.`, ...K.ion(500, .15, 10)),
tl('do-thi-vt', r`Một ô tô thể thao chạy thử nghiệm trên đường đua thẳng có đồ thị vận tốc – thời gian $(v-t)$ được ghi nhận như hình vẽ.
a) Tính gia tốc của ô tô trong giai đoạn giảm tốc từ giây thứ 16 đến giây thứ 24.
b) Tính tổng quãng đường ô tô đi được trong suốt 24 s thử nghiệm.`, ...K.hinhThang(36, 4, 16, 24, [0, 4, 8, 12, 16, 20, 24], 'ô tô'))
]
});
})();
