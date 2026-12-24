/* Đề luyện tập số 05 */
(() => {
const { tn, ds, tln, tl } = VL.B, G = VL.giai, K = VL.K, r = VL.R;
VL.themDe('d05', 'Đề luyện tập số 05', {
tn: [
tn('hop-luc', r`Một flycam chuyên dụng khối lượng 15 kg đang lơ lửng đứng yên trên không. Gió thổi theo phương ngang tác dụng lên flycam một lực không đổi 200 N. Lấy $g=10\dv{m/s²}$. Để flycam giữ nguyên vị trí đứng yên, tổng lực do hệ thống cánh quạt tác dụng lên flycam phải có độ lớn là`,
  ['50 N.', '350 N.', '250 N.', '200 N.'], 'C', G('drone', { m: 15, Fg: 200 }), null,
  ['hop-luc', { che: 'drone', m: 15, Fg: 200, g: 10, lai: true }, 'Gió ở đây mạnh hơn trọng lượng: xem flycam phải nghiêng bao nhiêu độ mới đứng yên được.']),
tn('newton3', r`Công nhân dùng búa máy đóng một chiếc cọc bê tông xuống đất. Trong thời gian va chạm giữa đầu búa và đầu cọc, gọi $F_1$ là lực búa tác dụng lên cọc và $F_2$ là lực cọc tác dụng lên búa. Nhận định nào sau đây đúng?`,
  ['$F_1>F_2$.', '$F_1=F_2$.', '$F_1<F_2$.', '$F_1$ và $F_2$ cùng chiều.'], 'B',
  r`Lực giữa búa và cọc là một cặp lực – phản lực: $$\vec F_1=-\vec F_2\Rightarrow F_1=F_2$$(1)
Cọc lún xuống được vì $F_1$ cùng trọng lực của cọc thắng **lực cản của đất**. Việc cọc lún hay không lún không làm thay đổi đẳng thức (1): ngay cả khi cọc gặp đá đứng im, hai lực vẫn bằng nhau.`,
  ['So $F_1$ với lực cản của đất mới biết cọc có lún không. $F_1$ và $F_2$ thì luôn bằng nhau.', '', 'Đầu búa nảy lên do $F_2$ nhưng $F_2$ không thể lớn hơn $F_1$.', 'Búa đẩy cọc xuống, cọc đẩy búa lên.'],
  ['newton3', { che: 'bua' }, 'Tăng lực đập lên rồi xem hai đường đồ thị đổi thế nào.']),
tn('newton1', r`Một thùng hàng đặt trên sàn tàu thuỷ đang chạy thẳng đều trên mặt biển phẳng lặng với tốc độ $36\dv{km/h}$. Phát biểu nào sau đây về hợp lực tác dụng lên thùng hàng là đúng?`,
  ['Hợp lực bằng không.', 'Hợp lực hướng về phía mũi tàu.', 'Hợp lực hướng về phía đuôi tàu.', 'Hợp lực có độ lớn bằng trọng lượng thùng hàng.'], 'A',
  r`Tàu chạy thẳng đều thì thùng hàng trên tàu cũng thẳng đều: $a=0$. $$F_{hl}=ma=0$$(1)
Trọng lực $\vec P$ và phản lực $\vec N$ của sàn tàu cân bằng nhau. Theo phương ngang không có lực nào tác dụng lên thùng.`,
  ['', 'Lực hướng về mũi tàu chỉ có khi tàu **tăng tốc** (ma sát nghỉ kéo thùng theo).', 'Lực hướng về đuôi tàu chỉ có khi tàu **giảm tốc**.', '$P$ đã được $N$ cân bằng nên hợp lực không còn phần nào của trọng lượng.'],
  ['san-xe', { che: 'xe', v: 10, a: 0, mu: .4, m: 50 }, 'Đổi gia tốc sang dương, bằng 0, rồi âm để xem ma sát đổi chiều.']),
tn('roi', r`Trong thí nghiệm thả rơi tự do một viên bi thép từ trạng thái đứng yên, cảm biến ghi lại quãng đường $s$ vật rơi được theo thời gian $t$ như bảng dưới. Từ bảng số liệu, kết luận nào sau đây là chính xác?`,
  ['Quãng đường rơi tỉ lệ thuận với bình phương thời gian rơi.', 'Quãng đường rơi tỉ lệ thuận với thời gian rơi.', 'Viên bi chuyển động thẳng đều.', 'Gia tốc của viên bi tăng dần theo thời gian.'], 'A',
  r`Muốn biết $s$ tỉ lệ với gì, tính tỉ số từng cột:
- $\dfrac{s}{t^2}$: $\dfrac{0,196}{0,2^2}=4,9$; $\dfrac{0,784}{0,4^2}=4,9$; $\dfrac{1,764}{0,6^2}=4,9$; $\dfrac{3,136}{0,8^2}=4,9$. **Không đổi.**
- $\dfrac{s}{t}$: $0,98$; $1,96$; $2,94$; $3,92$. Tăng dần.

Vậy $s$ tỉ lệ thuận với $t^2$, đúng với công thức $$s=\tfrac12gt^2\Rightarrow\dfrac{s}{t^2}=\dfrac g2=4,9\Rightarrow g=9,8\dv{m/s²}$$(1)`,
  ['', 'Thời gian gấp đôi (0,2 lên 0,4 s) mà quãng đường gấp 4 (0,196 lên 0,784 m).', r`Chuyển động đều thì mỗi $0,2\dv{s}$ đi được những đoạn bằng nhau. Ở đây các đoạn là $0,196$; $0,588$; $0,980$; $1,372\dv{m}$, dài dần ra.`, r`$\dfrac{2s}{t^2}=9,8\dv{m/s²}$ ở cả bốn cột nên gia tốc không đổi. Thứ tăng dần là **vận tốc**.`],
  K.roiSim('So các đoạn đường giữa hai lần chụp liên tiếp xem chúng dài ra thế nào.'), K.bang([.2, .4, .6, .8], [.196, .784, 1.764, 3.136])),
tn('ma-sat', 'Khi chạy trên đường có nhiều sỏi cát nhỏ hoặc lá khô, người đi xe đạp cần tránh bóp phanh gấp ở bánh trước. Về mặt vật lí, việc bóp phanh gấp trên mặt đường trơn có thể làm xe bị trượt ngã vì',
  ['lực ma sát nghỉ cực đại giữa lốp xe và mặt đường trơn nhỏ, dễ chuyển sang ma sát trượt.', 'trọng lượng của xe đạp tăng lên đột ngột khi phanh.', 'quán tính làm bánh xe quay nhanh hơn về phía trước.', 'phản lực của mặt đường tác dụng lên xe bằng không.'], 'A',
  r`Bánh còn lăn thì chỗ lốp chạm đường là **ma sát nghỉ**, tối đa $F_{max}=\mu_nN$. Đường có sỏi, lá khô thì $\mu_n$ nhỏ. Bóp phanh gấp đòi lực vượt $F_{max}$, bánh bị khoá và chuyển sang **trượt**. Lúc đó:
- lực hãm nhỏ hơn ($\mu_t<\mu_n$) nên xe dừng xa hơn,
- bánh trước trượt thì không còn lái được, xe đổ ngay.

Người và xe $70\dv{kg}$ trên đường khô ($\mu_n\approx0,8$) chịu được lực hãm $560\dv{N}$, trên lá khô ($\mu_n\approx0,3$) chỉ còn $210\dv{N}$.`,
  ['', 'Trọng lượng $P=mg$ không đổi. Khi phanh, bánh trước chịu lực ép lớn hơn nhưng tổng vẫn bằng $P$.', 'Phanh làm bánh quay chậm lại hoặc khoá cứng.', 'Xe vẫn đè lên đường nên phản lực khác 0.'],
  ['abs', { v: 35, duong: 'cat', lai: 18, D: 16 }, 'Cho hai xe phanh rồi xem xe nào còn lái tránh được vật cản.']),
tn('hop-luc', r`Hai tàu kéo dùng hai dây cáp nằm ngang hợp với nhau góc $120^\circ$ cùng lai dắt một sà lan. Mỗi tàu kéo tác dụng lên dây cáp một lực có độ lớn 35 000 N. Hợp lực của hai lực kéo này có độ lớn là`,
  ['70 000 N.', '17 500 N.', '35 000 N.', '60 622 N.'], 'C', G('hop-luc', { F1: 35000, F2: 35000, goc: 120 }), null,
  ['hop-luc', { che: 'hai', canh: 'tau', F1: 35000, F2: 35000, goc: 120 }, 'Cộng số đo hai lực được 70 000 N. Xem sà lan nhận được bao nhiêu, rồi khép góc lại thử.']),
tn('trong-luc', 'Một quả cầu đèn trang trí được treo đứng yên vào trần nhà bằng sợi dây thẳng đứng. Trọng lực tác dụng lên quả cầu có đặc điểm:',
  ['phương thẳng đứng, chiều hướng xuống, đặt tại trọng tâm quả cầu.', 'phương thẳng đứng, chiều hướng lên, đặt tại điểm treo dây.', 'phương nằm ngang, chiều hướng về tường.', 'là phản lực của lực căng dây tác dụng lên trần nhà.'], 'A',
  r`Trọng lực là lực hút của Trái Đất lên vật. Nó có:
- điểm đặt: **trọng tâm** của vật (với quả cầu đồng chất là tâm cầu),
- phương thẳng đứng, chiều **hướng xuống**,
- độ lớn $$P=mg$$(1)

Dù vật đứng yên, đang rơi hay đang bay, bốn đặc điểm này không đổi.`,
  ['', 'Đó là đặc điểm của **lực căng dây** kéo quả cầu lên.', 'Trọng lực luôn hướng về tâm Trái Đất, tức thẳng đứng xuống.', 'Phản lực của trọng lực là lực quả cầu hút Trái Đất, đặt tại tâm Trái Đất. Hai cặp lực này khác hẳn nhau.'],
  ['hop-luc', { che: 'den', m: 5, Fg: 0, g: 10 }, 'Đổi khối lượng xem mũi tên nào dài ra, điểm đặt có đổi không.']),
tn('newton1', 'Xe cứu thương đang chạy thẳng đều trên đường thì tài xế phanh gấp. Hành khách ngồi trên xe bị lao người về phía trước so với ghế ngồi. Nội dung vật lí giải thích hiện tượng này là',
  ['vật có xu hướng bảo toàn vận tốc cũ theo quán tính.', 'lực và phản lực luôn xuất hiện thành từng cặp.', 'lực ma sát luôn cản trở chuyển động của vật.', 'gia tốc của vật tỉ lệ thuận với lực tác dụng.'], 'A',
  r`Lực phanh làm **xe** chậm lại. Người chưa bị lực nào đủ lớn giữ lại nên theo **quán tính** (định luật I Newton) vẫn giữ vận tốc cũ, thành ra lao về phía trước so với ghế.

Cũng vì vậy băng ca trên xe cứu thương phải có chốt và đai giữ bệnh nhân.`,
  ['', 'Đó là định luật III, đúng nhưng không nói về việc người giữ nguyên vận tốc.', 'Ma sát của ghế kéo người về phía sau, trái chiều với hiện tượng.', 'Đó là định luật II, dùng để tính người cần lực bao nhiêu mới dừng lại cùng xe.'],
  ['quan-tinh', { che: 'phanh', day: true, v: 60 }, 'Thắt dây đai: dây kéo người giảm tốc cùng xe. Bỏ dây ra rồi chạy lại để so.']),
tn('trong-luc', 'Một tàu vũ trụ mang mẫu đất đá khối lượng 10 kg từ Mặt Trăng trở về Trái Đất. Khi đưa về tới Trái Đất, đại lượng nào của mẫu đất đá thay đổi so với khi ở trên Mặt Trăng?',
  ['Khối lượng tăng.', 'Trọng lượng tăng.', 'Khối lượng giảm.', 'Trọng lượng giảm.'], 'B',
  r`Khối lượng vẫn là $10\dv{kg}$. Trọng lượng tăng vì $g$ trên Trái Đất lớn hơn: $$P_1=10\cdot1,63=16,3\dv{N}\quad\to\quad P_2=10\cdot9,8=98\dv{N}$$(1)
Tăng khoảng 6 lần. Chú ý chiều đi: câu này từ Mặt Trăng **về** Trái Đất nên trọng lượng tăng, câu 9 của đề 04 thì ngược lại.`,
  ['Lượng chất trong mẫu không đổi nên khối lượng không tăng.', '', 'Khối lượng không phụ thuộc $g$.', 'Trái Đất hút mạnh hơn Mặt Trăng nên trọng lượng phải tăng.'],
  ['hanh-tinh', { noi: 'trang', m: 10 }, 'Đọc lực kế ở hai bên rồi chia cho nhau.']),
tn('newton3', 'Khi vận động viên nhảy cầu thực hiện động tác nhún mạnh hai chân xuống tấm ván bật, tấm ván bật nảy lên đẩy người vận động viên bay cao lên không trung. Lực đẩy vận động viên bay lên cao là',
  ['lực đàn hồi của tấm ván bật tác dụng lên chân vận động viên.', 'lực của chân vận động viên đạp xuống tấm ván bật.', 'trọng lực của Trái Đất hút vận động viên.', 'lực cản của không khí tác dụng lên cơ thể.'], 'A',
  r`Xét riêng **vận động viên**: lực hướng lên duy nhất là lực của ván lên chân. Chân đạp ván xuống lực $\vec F$, ván bị cong, sinh ra lực đàn hồi $\vec F'=-\vec F$ đẩy chân lên. Khi lực này lớn hơn trọng lượng, người được tăng tốc lên trên: $$a=\dfrac{F'-P}{m}$$(1)
Người $60\dv{kg}$ được ván đẩy $1500\dv{N}$ có $a=\dfrac{1500-600}{60}=15\dv{m/s²}$.`,
  ['', 'Lực này đặt vào **ván**, làm ván cong xuống, không đẩy người lên.', 'Trọng lực hướng xuống.', 'Lực cản không khí ngược chiều chuyển động nên khi bay lên nó hướng xuống.'],
  ['newton3', { che: 'truot' }, 'Bấm cho hai người đẩy nhau rồi xem lực lên từng người.']),
tn('ma-sat', 'Trong các ổ bi của bánh xe ô tô, người ta thường tra mỡ bôi trơn định kì. Tác dụng chính của lớp mỡ bôi trơn xét về mặt vật lí là',
  ['giảm ma sát và hạn chế mài mòn giữa các viên bi và rãnh bi.', 'tăng ma sát giữa các viên bi để bánh xe quay chậm lại.', 'giảm trọng lượng của bánh xe ô tô.', 'tăng áp lực của trục xe lên ổ bi.'], 'A',
  r`Ổ bi có hai cách giảm ma sát cùng lúc: biến ma sát **trượt** thành ma sát **lăn** (nhỏ hơn hàng chục lần), và dùng mỡ tạo màng ngăn kim loại cọ kim loại. $F_{ms}=\mu N$ với $\mu$ nhỏ thì lực cản nhỏ, ít sinh nhiệt, ít mòn.

Cùng tải $N=4000\dv{N}$: trượt khô $\mu\approx0,5$ cản $2000\dv{N}$, ổ bi có mỡ $\mu\approx0,002$ chỉ cản $8\dv{N}$.`,
  ['', 'Muốn xe chậm lại đã có phanh. Ổ bi phải quay càng trơn càng tốt.', 'Mỡ không làm bánh xe nhẹ đi.', 'Áp lực lên ổ bi do trọng lượng xe quyết định.'],
  ['ma-sat', { che: 'day', cap: 'thep', mn: .74, mt: .57, m: 30, F: 180, g: 10, dau: true }, 'Bật rồi tắt công tắc, so độ dài mũi tên ma sát.']),
tn('roi', r`Trong thí nghiệm thả rơi tự do một viên bi chì trong ống chân không, đồ thị vận tốc – thời gian $(v-t)$ của viên bi được ghi lại như hình dưới. Quãng đường viên bi rơi được trong $0,5\dv{s}$ đầu tiên bằng`,
  ['2,450 m.', '1,225 m.', '4,900 m.', '0,980 m.'], 'B', K.roiDoThi(.5, 4.9, 's'), null, K.roiSim('Diện tích dưới đồ thị $v-t$ và cột quãng đường trong bảng phải bằng nhau.'), K.roiHinh(.5, 4.9, [1.6, 3.2, 4.8, 4.9], [[.5, 4.9]]))
],
ds: [
ds('ma-sat', r`Một máy kéo dùng sợi cáp nằm ngang kéo một thùng hàng nặng 450 kg trượt trên nền đường đất phẳng nằm ngang. Hệ số ma sát trượt giữa thùng hàng và mặt đường là $\mu=0,2$. Lấy $g=10\dv{m/s²}$.`, [
  ['Trọng lượng của thùng hàng là 4 500 N.', true, r`$$P=mg=450\cdot10=4500\dv{N}$$(1)`],
  ['Lực ma sát trượt tác dụng lên thùng hàng khi trượt có độ lớn 900 N.', true, r`$$F_{ms}=\mu N=0,2\cdot4500=900\dv{N}$$(2)`],
  ['Khi thùng hàng chuyển động thẳng đều, lực kéo của máy kéo bằng 900 N.', true, r`Thẳng đều nên hợp lực bằng 0: $F_k=F_{ms}=900\dv{N}$.`],
  [r`Nếu máy kéo tác dụng lực kéo ngang 1 350 N thì gia tốc của thùng hàng là $1,5\dv{m/s²}$.`, false, r`$$a=\dfrac{F-F_{ms}}{m}=\dfrac{1350-900}{450}=1,0\dv{m/s²}$$(3)
Muốn $a=1,5\dv{m/s²}$ phải kéo $900+450\cdot1,5=1575\dv{N}$.`]
], ['ma-sat', { che: 'day', m: 450, mn: .23, mt: .2, F: 1350, g: 10 }, 'Đọc gia tốc khi kéo 1 350 N, rồi tìm lực để gia tốc là 1,5 m/s².']),
ds('do-thi-dt', r`Một xe tự hành vận chuyển linh kiện chạy trên hành lang thẳng của nhà máy. Chọn gốc toạ độ tại kho linh kiện, chiều dương hướng về dây chuyền lắp ráp. Đồ thị $(d-t)$ trong một ca vận chuyển được cho ở Hình 1 và đồ thị $(v-t)$ trong một lần kiểm tra phanh được cho ở Hình 2.`, [
  ['Theo Hình 1, tổng quãng đường xe tự hành đi được trong 50 s đầu bằng 72 m.', true, r`$$s=48+0+(48-24)=48+24=72\dv{m}$$(1)`],
  ['Độ dịch chuyển của xe tự hành sau 50 s đầu bằng 24 m.', true, r`$$d=24-0=24\dv{m}$$(2)
Xe đang ở cách kho $24\dv{m}$ về phía dây chuyền.`],
  [r`Trong khoảng thời gian từ giây thứ 30 đến giây thứ 50, xe quay ngược chiều dương với tốc độ $1,2\dv{m/s}$.`, true, r`$$v=\dfrac{24-48}{50-30}=\dfrac{-24}{20}=-1,2\dv{m/s}$$(3)`],
  [r`Theo Hình 2, gia tốc của xe trong giai đoạn từ $t=6\dv{s}$ đến $t=10\dv{s}$ là $-1,0\dv{m/s²}$.`, true, r`$$a=\dfrac{0-4}{10-6}=-1,0\dv{m/s²}$$(4)
Dấu trừ: xe chậm dần đều.`]
], ['do-thi', { che: 'dt', pts: [[0, 0], [20, 48], [30, 48], [50, 24]], truc: ['t (s)', 'd (m)'], kia: { pts: [[0, 4], [6, 4], [10, 0]], truc: ['t (s)', 'v (m/s)'] } }, 'Cho xe chạy và xem quãng đường với độ dịch chuyển bắt đầu tách nhau ra từ lúc nào.'],
{ hinh: [K.dt([[0, 0], [20, 48], [30, 48], [50, 24]], [0, 10, 20, 30, 40, 50], [12, 24, 36, 48], 'Hình 1. Đồ thị $(d-t)$'), K.vt([[0, 4], [6, 4], [10, 0]], [0, 2, 4, 6, 8, 10], [1, 2, 3, 4], 'Hình 2. Đồ thị $(v-t)$', { m: 'q-f' })] })
],
tln: [
tln('nem-ngang', r`Một vòi phun nước đặt ở độ cao 1,8 m so với mặt sân phun tia nước theo phương ngang với tốc độ $6,0\dv{m/s}$. Bỏ qua lực cản không khí, lấy $g=10\dv{m/s²}$. Tia nước chạm mặt sân tại điểm cách chân vòi phun theo phương ngang bao nhiêu mét?`, ...K.voi(1.8, 6)),
tln('thang-may', r`Một thang máy chở khách có tổng khối lượng 850 kg chuyển động thẳng đứng đi lên. Đồ thị vận tốc – thời gian của thang máy được cho như hình dưới. Lấy $g=10\dv{m/s²}$. Trong giai đoạn giảm tốc từ giây thứ 12 đến giây thứ 15, lực căng của dây cáp kéo thang máy bằng bao nhiêu newton (N)?`, ...K.thang(850, 3, 3, 12, 15, 3)),
tln('hop-luc', 'Tại đỉnh một trụ đèn chiếu sáng quảng trường, hai dây néo nằm ngang vuông góc với nhau kéo trụ với các lực căng 900 N và 1 200 N. Để giữ trụ đứng thẳng cân bằng, dây néo thứ ba nằm ngang phải chịu lực căng bằng bao nhiêu newton (N)?', ...K.neo(900, 1200, 'Đỉnh trụ đèn', 'dây néo')),
tln('newton2', 'Một ô tô điện khối lượng 1 600 kg đang chạy thẳng trên đường ngang thì hãm phanh. Lực hãm của hệ thống phanh là 3 600 N và tổng lực cản của không khí cùng ma sát lăn là 400 N. Chọn chiều dương là chiều chuyển động của xe. Gia tốc của xe có giá trị bằng bao nhiêu m/s²?', ...K.ham(1600, 3600, 400))
],
tl: [
tl('nem-ngang', r`Một máy bay cứu trợ bay theo phương ngang, thẳng đều ở độ cao 80 m so với mặt đất với tốc độ $30\dv{m/s}$ để thả hàng tiếp tế. Bỏ qua sức cản không khí, lấy $g=10\dv{m/s²}$.
a) Tính thời gian rơi của một kiện hàng từ lúc thả (không vận tốc đầu so với máy bay) đến khi chạm đất và tầm bay xa của nó theo phương ngang.
b) Nếu cứ sau mỗi 1,5 s, máy bay thả một kiện hàng thì khoảng cách giữa hai điểm chạm đất của hai kiện hàng được thả liên tiếp bằng bao nhiêu?`, ...K.tha(80, 30, 1.5)),
tl('ion', r`Một tàu thăm dò liên hành tinh khối lượng 800 kg hoạt động trong không gian sâu (bỏ qua mọi lực hấp dẫn và lực cản) sử dụng động cơ ion tạo ra lực đẩy không đổi 0,16 N. Ban đầu tàu đang đứng yên.
a) Tính độ lớn gia tốc của tàu thăm dò trong quá trình động cơ ion hoạt động.
b) Tính tốc độ của tàu đạt được và quãng đường tàu đi được sau 10 giờ động cơ hoạt động liên tục.`, ...K.ion(800, .16, 10)),
tl('do-thi-vt', r`Một xe thử nghiệm chạy trên đường đua thẳng có đồ thị vận tốc – thời gian $(v-t)$ được ghi nhận như hình vẽ.
a) Tính gia tốc của xe trong giai đoạn giảm tốc từ giây thứ 16 đến giây thứ 24.
b) Tính tổng quãng đường xe đi được trong suốt 24 s thử nghiệm.`, ...K.hinhThang(24, 4, 16, 24, [0, 4, 8, 12, 16, 20, 24]))
]
});
})();
