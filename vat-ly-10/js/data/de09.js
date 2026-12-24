/* Đề luyện tập số 09 */
(() => {
const { ds, tn, tln, tl } = VL.B, G = VL.giai, { nhu } = VL.K, r = VL.R, { so, tx } = VL;
VL.themDe('d09', 'Đề luyện tập số 09', {
tn: [
nhu('dc-tn-3', { q: 'Khi đọc các biển báo an toàn trong phòng thực hành Vật lí, biển báo có hình tròn nền xanh dương với hình vẽ màu trắng (ví dụ: hình kính bảo hộ, găng tay) có ý nghĩa gì?',
  pa: ['Cảnh báo nguy hiểm chết người.', 'Cấm thực hiện hành động.', 'Bắt buộc phải tuân thủ trang bị bảo hộ.', 'Chỉ dẫn lối thoát hiểm.'] }),
tn('sai-so', 'Một cân điện tử chưa được chỉnh về số 0,00 g trước khi đặt vật lên cân (đang hiện 0,50 g). Nếu học sinh cứ thế cân vật thì kết quả sẽ mắc phải',
  ['sai số ngẫu nhiên.', 'sai số hệ thống.', 'sai số do gió thổi.', 'sai số không thể xác định.'], 'B',
  r`Lần nào cân cũng lớn hơn khối lượng thật đúng $0,50\dv{g}$: $$m_{\text{đọc}}=m_{\text{thật}}+0,50\dv{g}$$(1)
Sai lệch **cùng một chiều, cùng một lượng**, lặp lại ở mọi lần đo là **sai số hệ thống**. Cân 10 lần rồi lấy trung bình vẫn thừa $0,50\dv{g}$, vì 10 lần cùng thừa như nhau.

Cách khử: bấm nút trừ bì (TARE) cho cân về $0,00\dv{g}$, hoặc lấy số đọc trừ $0,50\dv{g}$. Ví dụ cân hiện $25,30\dv{g}$ thì khối lượng thật là $24,80\dv{g}$.`,
  ['Sai số ngẫu nhiên lúc thừa lúc thiếu, không theo quy luật. Ở đây lần nào cũng thừa đúng $0,50\\dv{g}$.', '', 'Gió làm số chỉ nhảy lên xuống. Con số $0,50\\dv{g}$ có sẵn từ trước khi cân.', 'Xác định được ngay: đúng bằng $0,50\\dv{g}$ cân đang hiện khi chưa đặt vật.'],
  ['thuoc', { che: 'can', m: 150, lech: 20 }, 'Cân 5 lần khi kim đang lệch 20 g: năm số đọc cùng thừa. Rồi chỉnh kim về 0.']),
tn('newton1', 'Khi thiết kế đường sắt cao tốc hoặc đường cao tốc, các khúc cua thường được làm với bán kính lớn và mặt đường hơi nghiêng vào phía tâm cua nhằm',
  ['giúp hành khách nhìn cảnh đẹp hơn.', 'giảm tác hại của quán tính làm xe bị văng ra ngoài khi vào cua ở tốc độ cao.', 'tăng lực cản không khí.', 'giảm chiều dài quãng đường.'], 'B',
  r`Theo **quán tính**, xe luôn có xu hướng đi thẳng. Muốn xe vòng theo khúc cua thì phải có lực kéo nó **về phía tâm cua**. Thiếu lực này xe sẽ trượt ra ngoài.
- **Bán kính lớn**: hướng chuyển động đổi từ từ, lực cần nhỏ hơn.
- **Mặt đường nghiêng vào tâm**: phản lực $\vec N$ của mặt đường không còn thẳng đứng mà nghiêng về phía tâm, góp thêm lực kéo xe vào trong. Không phải trông cậy hết vào ma sát, nên trời mưa vẫn an toàn.

(Đọc thêm: lực cần thiết là $F=\dfrac{mv^2}{R}$, học ở học kì 2. Tốc độ gấp đôi thì lực cần gấp 4.)`,
  ['Đường cao tốc thiết kế theo an toàn, không theo cảnh đẹp.', '', 'Cua rộng hay nghiêng không ảnh hưởng gì tới lực cản không khí, và cũng chẳng ai muốn tăng nó.', 'Bán kính lớn làm khúc cua dài hơn chứ không ngắn đi.'],
  ['cua', { v: 90, R: 60, be: 15 }, 'Hạ độ nghiêng mặt đường về 0, hoặc giảm bán kính, xem xe còn bám được đường không.']),
tn('newton1', 'Khi một vận động viên chạy nước rút 100 m chạm vạch đích, tại sao họ không thể dừng lại ngay lập tức tại vạch đích mà phải chạy chậm dần thêm một đoạn?',
  ['Do lực ma sát ở vạch đích bằng 0.', 'Do quán tính khiến cơ thể có xu hướng duy trì vận tốc lớn đang có.', 'Do trọng lực kéo người về phía trước.', 'Do không khí đẩy từ phía sau.'], 'B',
  r`Người có khối lượng nên có **quán tính**: muốn vận tốc giảm về 0 phải có lực hãm và phải có thời gian. Từ $v^2-v_0^2=2as$: $$s=\dfrac{v_0^2}{2|a|}$$(1)
Lực hãm là ma sát của giày với đường chạy. Người $70\dv{kg}$ chạy $10\dv{m/s}$, hãm vừa sức với $|a|=2,5\dv{m/s²}$ (lực hãm $F=m|a|=175\dv{N}$) cần $$s=\dfrac{10^2}{2\cdot2,5}=20\dv{m}$$(2)
Muốn dừng ngay trong $0,5\dv{m}$ thì $|a|=100\dv{m/s²}$, lực $7000\dv{N}$, gấp 10 lần trọng lượng: chân không chịu nổi và giày cũng trượt.`,
  ['Đường chạy sau vạch đích vẫn như trước đó, ma sát vẫn có. Chính nhờ ma sát người mới chậm lại được.', '', 'Trọng lực thẳng đứng hướng xuống, không kéo người về phía trước.', 'Người chạy nhanh hơn không khí nên không khí **cản** lại từ phía trước.'],
  ['quan-tinh', { che: 'chay', vc: 10 }, 'Tăng tốc độ chạy và đo đoạn đường cần để dừng: tốc độ gấp đôi thì dài gấp 4.']),
nhu('dc-tn-11', { q: 'Ngồi trên tàu hỏa đang đỗ ở sân ga, nhìn qua cửa sổ thấy đoàn tàu bên cạnh bắt đầu chuyển bánh, ta đôi khi có cảm giác tàu mình đang chạy ngược lại. Hiện tượng này liên quan đến tính chất nào?',
  pa: ['Tính tương đối của chuyển động và việc chọn vật làm mốc.', 'Sự thay đổi của gia tốc trọng trường.', 'Quán tính của tàu hỏa.', 'Lực ma sát giữa đường ray và bánh tàu.'], dap: 0,
  vi: ['', 'Gia tốc trọng trường ở sân ga không đổi, và không liên quan đến việc nhìn thấy vật nào chuyển động.', 'Tàu mình vẫn đỗ, vận tốc không đổi nên không có biểu hiện gì của quán tính. Nếu tàu mình chạy thật thì người phải bị ngả ra sau.', 'Ma sát giúp bánh tàu lăn, không tạo ra cảm giác nhầm của mắt.'] }),
tn('nghieng', 'Trên đường đi học từ nhà đến trường, xe đạp của em đi qua một đoạn đường xuống dốc dài 200 m không cần đạp bàn đạp mà xe vẫn chạy nhanh dần là do',
  ['không có lực ma sát.', 'thành phần trọng lực dọc theo dốc kéo xe chuyển động nhanh dần.', 'lực cản không khí đẩy xe xuống dốc.', 'quán tính làm xe tự tăng tốc.'], 'B',
  { biet: [r`dốc dài $l=200\dv{m}$`, r`giả sử dốc cao $h=20\dv{m}$, cản lăn $\mu=0,02$, $g=10\dv{m/s²}$`], tim: 'lực nào làm xe nhanh dần', buoc: [
    ['Phân tích trọng lực', r`Tách $\vec P$ theo hai phương: vuông góc với mặt dốc (bị mặt đường đỡ) và dọc theo dốc: $$P_x=P\sin\alpha,\qquad\sin\alpha=\dfrac hl=\dfrac{20}{200}=0,1$$(1)`],
    ['Áp dụng định luật II Newton', r`Dọc theo dốc có $P_x$ kéo xuống và lực cản $F_c=\mu P\cos\alpha$ cản lại: $$a=\dfrac{P_x-F_c}{m}=g(\sin\alpha-\mu\cos\alpha)\approx10(0,1-0,02)=0,8\dv{m/s²}$$(2)`],
    ['Kết luận', r`$a>0$ và cùng chiều chuyển động nên xe nhanh dần. Lực gây ra gia tốc đó là $P_x$, thành phần của trọng lực dọc theo dốc.`]],
    thu: r`Trên đường bằng $\sin\alpha=0$ nên $P_x=0$: thôi đạp là xe chậm dần. Đúng với thực tế.`, dap: 'Do thành phần trọng lực dọc theo dốc', goi: ['Trọng lực thẳng đứng. Tách nó theo phương dọc dốc thì được gì?', 'Trên đường bằng thôi đạp thì xe thế nào? Vậy con dốc thêm vào lực gì?'] },
  ['Vẫn có ma sát và lực cản, chỉ là chúng nhỏ hơn thành phần trọng lực kéo xuống. Không có ma sát thì phanh cũng không ăn.', '', 'Lực cản không khí ngược chiều chuyển động, nó hãm xe lại.', 'Quán tính chỉ giữ nguyên vận tốc. Muốn vận tốc **tăng** phải có lực.'],
  ['nghieng', { che: 'xe', m: 60, l: 200, h: 20, mu: .02, g: 10 }, 'Hạ thấp độ cao của dốc và xem gia tốc nhỏ dần tới lúc xe không tự chạy nhanh lên nữa.']),
tn('sai-so', 'Khi dùng thước đo và đồng hồ bấm giây để đo thời gian rơi của một tờ giấy vo tròn và một viên bi từ tầng 2, biện pháp nào giúp kết quả đo thời gian của nhóm ít bị lệch nhất?',
  ['Mỗi người thả một độ cao khác nhau.', 'Thống nhất hiệu lệnh thả, đo lặp lại nhiều lần và tính giá trị trung bình.', 'Chỉ đo 1 lần duy nhất cho nhanh.', 'Thả khi có gió thổi mạnh.'], 'B',
  r`Người thả và người bấm giờ là hai người nên dễ lệch nhau.
- **Thống nhất hiệu lệnh** (“ba, hai, một, thả”): người bấm biết trước thời điểm thả, đỡ phần phản xạ chậm.
- **Đo lặp lại nhiều lần rồi lấy trung bình**: $$\tb t=\dfrac{t_1+t_2+\dots+t_n}{n}$$(1)
lần bấm sớm bù cho lần bấm muộn, sai số ngẫu nhiên nhỏ đi.

Ví dụ đo được $0,78$; $0,86$; $0,80$; $0,84$; $0,82\dv{s}$: từng lần lệch tới $0,04\dv{s}$, nhưng trung bình $0,82\dv{s}$ gần giá trị thật hơn hẳn.`,
  ['Độ cao khác nhau thì thời gian rơi khác nhau thật, không so được với nhau.', '', 'Đo một lần thì không biết lệch bao nhiêu, bấm nhầm cũng không phát hiện được.', 'Gió thổi bạt tờ giấy vo tròn, mỗi lần rơi một kiểu, sai số lớn thêm.'],
  ['sai-so', { dung: 'tay', T: .82, n: 10, hong: false }, 'Đo 3 lần rồi 10 lần, xem trung bình tiến gần giá trị thật.']),
nhu('dc-tn-33', { pa: ['tăng lực ma sát nghỉ.', 'giảm ma sát trượt/lăn, hạn chế mài mòn và tỏa nhiệt.', 'tăng trọng lượng trục quay.', 'làm cho máy quay chậm lại.'],
  vi: ['Tra dầu làm cả ma sát nghỉ lẫn ma sát trượt nhỏ đi.', , 'Vài giọt dầu nặng vài gam, trục quay nặng nhiều kilôgam.', 'Ma sát nhỏ thì máy quay dễ và nhanh hơn. Muốn quay chậm thì người ta giảm công suất động cơ.'] }),
tn('moment', 'Một người thợ sơn đứng trên một tấm ván dài bắc ngang qua hai chiếc thang. Để tấm ván an toàn và ít bị bập bênh nhất, người thợ nên đứng ở đâu?',
  ['Đứng sát ở phần đầu ván nhô ra ngoài thang.', 'Đứng trong khoảng giữa hai chiếc thang.', 'Đứng trên một chân ở mép ván.', 'Đứng lệch hẳn về một phía ngoài điểm tựa.'], 'B',
  { biet: [r`ván dài $5\dv{m}$ nặng $150\dv{N}$, hai thang đỡ cách đầu ván $1\dv{m}$`, r`người nặng $600\dv{N}$ (số liệu ví dụ)`], tim: 'chỗ đứng để ván không bật', buoc: [
    ['Đứng giữa hai thang', r`Trọng lượng của người và của ván đều rơi vào **khoảng giữa hai điểm đỡ**. Cả hai thang đều phải đẩy lên, không moment nào làm ván quay lật được.`],
    ['Đứng ở đầu nhô ra ngoài', r`Lấy trục quay tại thang gần người. Người đứng ngoài thang $0,8\dv{m}$ tạo moment $$M_1=600\cdot0,8=480\dv{N·m}$$(1)
Ván có trọng tâm cách thang đó $1,5\dv{m}$ về phía bên kia, moment giữ lại $$M_2=150\cdot1,5=225\dv{N·m}$$(2)`],
    ['So sánh', r`$M_1>M_2$ nên ván quay quanh thang, đầu kia bật lên và người ngã. Đứng ngoài thang quá $\dfrac{225}{600}=0,375\dv{m}$ là ván bật.`]],
    dap: 'Đứng trong khoảng giữa hai thang', goi: ['Coi chiếc thang gần người nhất là trục quay. Người đứng phía nào thì ván dễ lật?'] },
  ['Người nặng hơn ván nhiều nên đầu nhô ra bị ấn xuống, ván quay quanh thang và hất người ngã.', '', 'Đứng một chân vừa khó giữ thăng bằng, vừa làm ván nghiêng sang một bên.', 'Ra ngoài điểm tựa là trọng lượng của người tạo moment làm lật ván.'],
  ['don-bay', { che: 'van', P: 600, x: 2.5 }, 'Kéo người ra dần phía đầu ván, đọc lực đỡ ở hai thang tới lúc ván bật.']),
tn('va-cham', 'Tại sao các vận động viên nhảy cầu hoặc nhảy cao lại tiếp đất trên đệm mút dày thay vì nền xi măng?',
  ['Đệm mút làm giảm vận tốc khi bắt đầu rơi.', 'Đệm mút lún xuống làm tăng thời gian va chạm, giảm lực tác dụng lên cơ thể.', 'Đệm mút làm giảm khối lượng của vận động viên.', 'Đệm mút triệt tiêu trọng lực.'], 'B',
  r`Người rơi tới nơi với tốc độ $v$ như nhau dù bên dưới là gì. Lực trung bình của mặt đỡ (chưa kể phần đỡ trọng lượng): $$F=ma=\dfrac{m\,\Delta v}{\Delta t}$$(1)
Đệm lún xuống nên thời gian dừng $\Delta t$ dài hơn, $F$ nhỏ đi bấy nhiêu lần.

Vận động viên $60\dv{kg}$ rơi từ xà cao $1,8\dv{m}$: $v=\sqrt{2gh}=\sqrt{2\cdot10\cdot1,8}=6\dv{m/s}$.
- Xi măng, $\Delta t\approx0,01\dv{s}$: $F=\dfrac{60\cdot6}{0,01}=36\,000\dv{N}$.
- Đệm mút, $\Delta t\approx0,2\dv{s}$: $F=\dfrac{60\cdot6}{0,2}=1800\dv{N}$, nhỏ hơn 20 lần.`,
  ['Lúc bắt đầu rơi người chưa chạm đệm, đệm không tác dụng gì được.', '', 'Khối lượng là lượng chất của cơ thể, nằm lên đệm không nhẹ đi.', 'Trọng lực luôn có. Đệm chỉ kéo dài lúc dừng lại.'],
  ['tiep-dat', { che: 'dem', h: 1.8, m: 60, d1: 3, d2: 50 }, 'Kéo độ lún của đệm và xem đỉnh lực thấp xuống.']),
tn('luc-can', 'Khi thiết kế dù nhảy cho phi công hoặc người nhảy dù, tại sao người ta làm tán dù rất rộng?',
  ['Để tăng khối lượng người nhảy.', 'Để tăng lực cản không khí, giúp tốc độ rơi chậm lại đến mức an toàn khi tiếp đất.', 'Để giảm lực đẩy Archimedes.', 'Để tăng gia tốc rơi tự do.'], 'B',
  { biet: [r`người và dù $m=80\dv{kg}$, $g=10\dv{m/s²}$`, r`dù rộng $S=30\dv{m²}$, $C=1,4$, không khí $\rho=1,2\dv{kg/m³}$ (số liệu ví dụ)`], tim: 'vai trò của diện tích dù', buoc: [
    ['Lực cản phụ thuộc diện tích', r`$$F_c=\tfrac12C\rho Sv^2$$(1)
$S$ càng lớn thì ở cùng tốc độ, lực cản càng lớn.`],
    ['Tốc độ giới hạn', r`Lực cản lớn dần theo tốc độ tới khi cân bằng trọng lực thì người rơi đều: $$\tfrac12C\rho Sv^2=mg\Rightarrow v=\sqrt{\dfrac{2mg}{C\rho S}}$$(2)`],
    ['Thay số', r`$$v=\sqrt{\dfrac{2\cdot800}{1,4\cdot1,2\cdot30}}\approx5,6\dv{m/s}$$(3)
Tương đương nhảy từ độ cao $\dfrac{v^2}{2g}\approx1,6\dv{m}$: tiếp đất an toàn. Không có dù ($CS\approx0,7\dv{m²}$) thì $v\approx44\dv{m/s}\approx157\dv{km/h}$.`]],
    dap: 'Dù rộng tăng lực cản, làm tốc độ rơi nhỏ đến mức an toàn', goi: ['Lực nào chống lại trọng lực khi rơi trong không khí? Nó phụ thuộc diện tích thế nào?'] },
  ['Khối lượng người không đổi. Dù chỉ nặng thêm vài kilôgam, mà nặng thêm thì rơi nhanh hơn.', '', 'Lực đẩy Archimedes của không khí lên cả người và dù chỉ cỡ $1\\dv{N}$, không đáng kể. Dù rộng cũng không làm nó giảm.', '$g$ không phụ thuộc cái dù. Dù làm gia tốc rơi **giảm** về 0.'],
  ['du', { m: 80, hm: 900, S: 30, g: 9.8 }, 'Thu nhỏ tán dù xuống 5 m² và xem tốc độ lúc tiếp đất.']),
tn('moment', 'Để mở một chai nước ngọt có nắp kim loại đóng chặt, người ta dùng dụng cụ khui nắp chai hoạt động theo nguyên tắc đòn bẩy. Điều này giúp',
  ['tăng lực tác dụng lên nắp chai lớn hơn lực tay nhờ tỉ lệ cánh tay đòn.', 'giảm cánh tay đòn của lực tay.', 'triệt tiêu ma sát giữa nắp và cổ chai.', 'làm nắp chai nhẹ đi.'], 'A',
  r`Đầu khui tì lên mặt nắp, đó là **điểm tựa**. Răng khui móc vào mép nắp, tay kéo ở cuối cán. Hai moment bằng nhau: $$F_{\text{tay}}\cdot d_{\text{tay}}=F_{\text{nắp}}\cdot d_{\text{nắp}}\Rightarrow F_{\text{nắp}}=F_{\text{tay}}\,\dfrac{d_{\text{tay}}}{d_{\text{nắp}}}$$(1)
Tay cách điểm tựa $10\dv{cm}$, mép nắp cách điểm tựa $1,4\dv{cm}$, kéo $20\dv{N}$: $$F_{\text{nắp}}=20\cdot\dfrac{10}{1,4}\approx143\dv{N}$$(2)
Lực lên mép nắp lớn gấp 7 lần lực tay, đủ bẻ cong nắp thép.`,
  ['', 'Ngược lại: cán khui dài để cánh tay đòn của lực tay **lớn**.', 'Ma sát vẫn có. Lực bật nắp đủ lớn thì thắng được nó.', 'Nắp nặng khoảng $2\\dv{g}$, nặng nhẹ không phải là chuyện khó khi mở.'],
  ['don-bay', { che: 'nap', F: 20, d: .1 }, 'Kéo tay ra cuối cán rồi vào sát nắp, so lực bật nắp.'])
],
ds: [
ds('ma-sat', r`Một nhóm học sinh làm thí nghiệm khảo sát lực ma sát trượt trên mặt bàn gỗ nằm ngang bằng lực kế kéo khối gỗ $m=0,5\dv{kg}$ chuyển động thẳng đều. Số chỉ lực kế là 1,5 N (lấy $g=10\dv{m/s²}$).`, [
  ['Kéo khối gỗ chuyển động thẳng đều giúp lực kéo cân bằng với lực ma sát trượt.', true, r`Thẳng đều thì $a=0$: $$F_{\text{kéo}}-F_{ms}=ma=0\Rightarrow F_{\text{kéo}}=F_{ms}$$(1)
Nhờ vậy đọc lực kế là biết ngay lực ma sát.`],
  ['Độ lớn lực ma sát trượt trong thí nghiệm này là 1,5 N.', true, r`Theo (1): $F_{ms}=F_{\text{kéo}}=1,5\dv{N}$.`],
  ['Hệ số ma sát trượt giữa khối gỗ và mặt bàn là 0,3.', true, r`Bàn nằm ngang nên $N=P=mg=0,5\cdot10=5\dv{N}$. $$\mu=\dfrac{F_{ms}}{N}=\dfrac{1,5}{5}=0,3$$(2)`],
  ['Nếu đặt thêm một quả cân 0,5 kg lên trên khối gỗ thì lực ma sát trượt vẫn giữ nguyên là 1,5 N.', false, r`Áp lực tăng thành $N=(0,5+0,5)\cdot10=10\dv{N}$, hệ số $\mu$ không đổi: $$F_{ms}=\mu N=0,3\cdot10=3\dv{N}$$(3)
Lực ma sát tăng gấp đôi.`]
], ['ma-sat', { che: 'luc-ke', m: .5, mt: .3, mn: .36, g: 10 }, 'Đặt thêm quả cân 0,5 kg và đọc lại lực kế.']),
ds('acsimet', 'Một tàu ngầm đang lặn dưới biển nhờ hệ thống khoang dằn có thể bơm nước biển vào hoặc đẩy nước biển ra.', [
  ['Khi bơm nước biển vào khoang dằn, trọng lượng của tàu tăng lên giúp tàu lặn xuống.', true, r`Vỏ tàu không đổi kích thước nên $F_A=\rho gV$ giữ nguyên. Nước vào làm $P$ tăng. Khi $P>F_A$, hợp lực hướng xuống, tàu lặn.`],
  ['Khi muốn nổi lên mặt biển, tàu dùng khí nén đẩy nước ra khỏi khoang dằn để giảm trọng lượng.', true, r`Nước ra ngoài thì $P$ giảm. Khi $P<F_A$, hợp lực hướng lên, tàu nổi.`],
  ['Khi tàu chìm hoàn toàn ở các độ sâu khác nhau (coi khối lượng riêng nước biển không đổi), lực đẩy Archimedes tác dụng lên tàu không đổi.', true, r`$$F_A=\rho gV$$(1)
Công thức không có độ sâu. Cái tăng theo độ sâu là **áp suất**; lực đẩy là phần chênh lệch áp lực giữa đáy và nóc tàu nên không đổi.`],
  ['Tàu ngầm lặn xuống được là do lực đẩy Archimedes biến mất hoàn toàn dưới nước sâu.', false, r`Lực đẩy vẫn còn nguyên theo (1). Tàu $2000\dv{m³}$ ở độ sâu nào cũng được đẩy lên $1025\cdot10\cdot2000=20\,500\,000\dv{N}$. Tàu lặn được vì bơm nước cho $P$ lớn hơn con số đó.`]
], ['tau-ngam', {}, 'Bơm nước cho tàu lặn sâu dần: mũi tên lực đẩy vẫn dài như cũ, chỉ trọng lượng thay đổi.'])
],
tln: [
tln('sai-so', r`Một nhiệt kế thủy ngân có độ chia nhỏ nhất là $1^\circ\text{C}$. Nếu lấy sai số dụng cụ bằng một nửa độ chia nhỏ nhất thì sai số dụng cụ của nhiệt kế là bao nhiêu °C?`, .5, '°C',
  { biet: [r`ĐCNN $=1^\circ\text{C}$`], tim: r`sai số dụng cụ $\Delta t_{dc}$`, buoc: [
    ['Lấy một nửa độ chia nhỏ nhất', r`$$\Delta t_{dc}=\dfrac{\text{ĐCNN}}{2}=\dfrac{1}{2}=0,5^\circ\text{C}$$(1)`],
    ['Dùng khi ghi kết quả', r`Cột thuỷ ngân gần vạch $37$ nhất thì ghi $t=37,0\pm0,5^\circ\text{C}$: nhiệt độ thật nằm đâu đó từ $36,5$ đến $37,5^\circ\text{C}$.`]],
    thu: r`Hai lần $0,5^\circ\text{C}$ bằng đúng một khoảng chia.`, dap: r`$\Delta t_{dc}=0,5^\circ\text{C}$`, goi: ['Khoảng cách giữa hai vạch liền nhau ứng với bao nhiêu độ? Lấy một nửa.'], kq: { D: .5 },
    sai: x => `Sai số ${so(x, 3)} °C thì hai lần sai số là ${so(2 * x, 3)} °C, không bằng khoảng cách hai vạch 1 °C.`,
    nham: [[1, 'Đó là cả độ chia nhỏ nhất. Đề yêu cầu lấy một nửa.'], [2, 'Nhân đôi thay vì chia đôi.']] },
  ['thuoc', { che: 'mat', L: 6.4, x: 6.4 }, 'Đọc nhiệt kế cũng như đọc thước: mắt ngang vạch, đọc vạch gần nhất, lệch nhiều nhất nửa khoảng chia.']),
tln('bien-doi-deu', 'Một xe tải đang chạy với tốc độ 12 m/s trên đường thẳng thì tăng tốc đều với gia tốc 1,5 m/s². Sau 4 s, tốc độ của xe là bao nhiêu m/s?', 18, 'm/s',
  { biet: [r`$v_0=12\dv{m/s}$`, r`$a=1,5\dv{m/s²}$`, r`$t=4\dv{s}$`], tim: r`$v$ sau $4\dv{s}$`, buoc: [
    ['Viết công thức vận tốc', r`Chuyển động nhanh dần đều: $$v=v_0+at$$(1)
$a=1,5\dv{m/s²}$ nghĩa là mỗi giây tốc độ tăng thêm $1,5\dv{m/s}$.`],
    ['Thay số', r`$$v=12+1,5\cdot4=12+6=18\dv{m/s}$$(2)`]],
    thu: r`Đếm từng giây: $12\to13,5\to15\to16,5\to18\dv{m/s}$. Đổi ra: từ $43,2$ lên $64,8\dv{km/h}$, hợp lí với xe tải.`, dap: r`$v=18\dv{m/s}$`, goi: ['Mỗi giây tốc độ tăng thêm bao nhiêu?', 'Xe không bắt đầu từ 0. Nhớ cộng tốc độ ban đầu.'], kq: { v: 18 },
    sai: x => `Từ 12 lên ${so(x, 2)} m/s trong 4 s thì gia tốc là ${so((x - 12) / 4, 2)} m/s², khác 1,5 m/s².`,
    nham: [[6, 'Đó mới là phần tốc độ tăng thêm. Còn phải cộng tốc độ ban đầu 12 m/s.'], [60, 'Đó là quãng đường đi được trong 4 s ($s=v_0t+\\tfrac12at^2=60\\dv{m}$).'], [54, 'Cộng 12 với 1,5 trước rồi mới nhân 4. Phải nhân trước: $1,5\\cdot4=6$.']] },
  ['do-thi', { che: 'vt', pts: [[0, 12], [4, 18]] }, 'Đường thẳng bắt đầu từ 12 m/s, dốc lên 1,5 m/s mỗi giây. Kéo điểm cuối để đổi gia tốc.']),
tln('roi', r`Một hòn đá rơi tự do từ miệng một giếng sâu mất 2 s thì nghe tiếng chạm đáy (bỏ qua thời gian truyền âm, $g=10\dv{m/s²}$). Độ sâu của giếng là bao nhiêu mét?`, 20, 'm',
  { biet: [r`$v_0=0$`, r`$t=2\dv{s}$`, r`$g=10\dv{m/s²}$`], tim: r`độ sâu $h$`, buoc: [
    ['Viết công thức quãng đường rơi tự do', r`$$h=\tfrac12gt^2$$(1)`],
    ['Thay số', r`$$h=\tfrac12\cdot10\cdot2^2=20\dv{m}$$(2)`],
    ['Bỏ qua thời gian truyền âm có đáng kể không', r`Âm đi $20\dv{m}$ với tốc độ $340\dv{m/s}$ mất $\dfrac{20}{340}\approx0,06\dv{s}$, chỉ khoảng $3\%$ của $2\dv{s}$. Nếu tính cả thì giếng sâu khoảng $18,9\dv{m}$, lệch chừng $1\dv{m}$.`]],
    thu: r`Tốc độ lúc chạm đáy $v=gt=20\dv{m/s}$, tốc độ trung bình $10\dv{m/s}$, đi trong $2\dv{s}$ được $20\dv{m}$.`, dap: r`$h=20\dv{m}$`, goi: ['Đá rơi tự do từ trạng thái nghỉ. Công thức nào nối quãng đường với thời gian?', 'Nhớ bình phương thời gian.'], kq: { h: 20 },
    sai: x => `Giếng sâu ${so(x, 1)} m thì đá rơi mất ${so(Math.sqrt(Math.abs(x) / 5), 2)} s, không phải 2 s.`,
    nham: [[40, 'Quên hệ số $\\tfrac12$: $gt^2=40$.'], [10, 'Quên bình phương thời gian: $\\tfrac12\\cdot10\\cdot2=10$.']] },
  ['roi', { a: 'bi', b: 'ta', kk: false, h: 20, g: 10 }, 'Đổi độ cao cho tới khi thời gian rơi đúng 2 s.']),
tln('moment', 'Một người dùng cờ-lê có cánh tay đòn 0,25 m để vặn bu-lông với lực vuông góc 40 N. Moment lực tác dụng lên bu-lông bằng bao nhiêu N · m?', 10, 'N·m', G('moment', { F: 40, d: .25 }), ['don-bay', { che: 'cole', F: 40, d: .25, Mc: 8 }, 'Đổi góc giữa lực và cán: chỉ khi vuông góc thì moment mới đạt 10 N·m.'])
],
tl: [
tl('phep-do', 'Em hãy nêu cách dùng một lực kế, một khối gỗ hình hộp chữ nhật và một tấm ván phẳng để kiểm chứng xem lực ma sát trượt có phụ thuộc vào diện tích mặt tiếp xúc hay không. Nêu dự đoán kết quả thí nghiệm.',
  { biet: ['lực kế, khối gỗ hình hộp chữ nhật, tấm ván phẳng'], tim: 'phương án thí nghiệm và dự đoán kết quả', buoc: [
    ['Cơ sở', r`Kéo khối gỗ **chuyển động thẳng đều** trên ván nằm ngang thì $a=0$, nên $$F_{\text{lực kế}}=F_{ms}$$(1)
Đọc lực kế là biết lực ma sát trượt.`],
    ['Nguyên tắc: chỉ đổi một thứ', r`Muốn biết ảnh hưởng của diện tích thì phải giữ nguyên áp lực $N$, vật liệu và độ nhẵn. Khối gỗ hình hộp có các mặt rộng hẹp khác nhau, **lật** nó thì diện tích đổi mà khối lượng không đổi. Chọn hai mặt nhẵn như nhau.`],
    ['Tiến hành', r`- **Bước 1.** Đặt ván nằm ngang, lau sạch. Chỉnh lực kế về 0. Móc lực kế vào khối gỗ, giữ lực kế song song với mặt ván.
- **Bước 2.** Đặt mặt lớn xuống, kéo từ từ cho khối gỗ chuyển động thẳng đều. Đọc lực kế **khi đang trượt đều** (không đọc lúc vừa giật). Lặp lại ít nhất 3 lần, lấy trung bình được $\tb F_1$.
- **Bước 3.** Lật khối gỗ cho mặt nhỏ xuống, kéo như trên, được $\tb F_2$.
- **Bước 4.** So sánh $\tb F_1$ với $\tb F_2$, có xét sai số của lực kế.`],
    ['Bảng số liệu ví dụ', r`Khối gỗ $0,5\dv{kg}$: mặt lớn $1,50$; $1,55$; $1,45\dv{N}$, trung bình $1,50\dv{N}$. Mặt nhỏ $1,50$; $1,45$; $1,50\dv{N}$, trung bình $1,48\dv{N}$. Chênh $0,02\dv{N}$, nhỏ hơn nửa độ chia của lực kế ($0,05\dv{N}$) nên coi là bằng nhau.`],
    ['Dự đoán và giải thích', r`$\tb F_1\approx\tb F_2$: lực ma sát trượt **không phụ thuộc** diện tích tiếp xúc. $$F_{ms}=\mu N$$(2)
Diện tích nhỏ thì mỗi xentimét vuông bị ép mạnh hơn, hai tác dụng bù nhau nên tổng lực không đổi.`]],
    dap: r`Kéo đều khối gỗ khi đặt mặt lớn rồi mặt nhỏ, so số chỉ lực kế; dự đoán hai số bằng nhau`, goi: ['Làm sao đọc được lực ma sát bằng lực kế? Khối gỗ phải chuyển động thế nào?', 'Muốn đổi diện tích mà giữ nguyên trọng lượng thì làm gì với khối gỗ?'] },
  [[.25, r`Nêu kéo thẳng đều để số chỉ lực kế bằng lực ma sát trượt`], [.25, 'Nêu cách đổi diện tích: lật khối gỗ, giữ nguyên áp lực và vật liệu'], [.25, 'Các bước đo rõ ràng, đo lặp lại và lấy trung bình'], [.25, 'Dự đoán đúng: lực ma sát trượt không phụ thuộc diện tích tiếp xúc']],
  ['ma-sat', { che: 'luc-ke', m: .5, mt: .3, mn: .36, g: 10, lat: 'lon' }, 'Làm luôn thí nghiệm này: kéo bằng mặt lớn, ghi số, lật sang mặt nhỏ rồi kéo lại.']),
tl('roi', r`Vì sao các tòa nhà cao tầng hoặc cây cầu lớn luôn phải đặt các biển cảnh báo không ném vật từ trên cao xuống? Hãy tính vận tốc của một viên sỏi nhỏ ($g=10\dv{m/s²}$, bỏ qua lực cản) khi rơi từ tầng 10 (độ cao $h=31,25\dv{m}$) xuống đất để thấy mức độ nguy hiểm.`,
  (g => ({ ...g, tim: 'vận tốc lúc chạm đất; lí do phải đặt biển cảnh báo', buoc: [
    ['Tính thời gian rơi', r`$$t=\sqrt{\dfrac{2h}{g}}=\sqrt{\dfrac{2\cdot31,25}{10}}=\sqrt{6,25}=2,5\dv{s}$$(1)`],
    ['Tính vận tốc lúc chạm đất', r`$$v=gt=10\cdot2,5=25\dv{m/s}$$(2)
hoặc trực tiếp $v=\sqrt{2gh}=\sqrt{625}=25\dv{m/s}$. Đổi ra: $25\cdot3,6=90\dv{km/h}$.`],
    ['Tính lực khi va chạm', r`Sỏi $50\dv{g}$ đập vào vật cứng, dừng trong khoảng $0,001\dv{s}$: $$F=\dfrac{m\,\Delta v}{\Delta t}=\dfrac{0,05\cdot25}{0,001}=1250\dv{N}$$(3)
Lực này bằng trọng lượng của vật $125\dv{kg}$, lại dồn vào một diện tích rất nhỏ, đủ làm vỡ sọ người.`],
    ['Vì sao phải đặt biển cảnh báo', r`- Vật nhỏ rơi từ cao xuống nhanh như ô tô trên đường quốc lộ, có thể làm chết người.
- Người bên dưới không nhìn thấy và chỉ có khoảng $2,5\dv{s}$, không kịp tránh.
- Vật rơi còn bị gió làm lệch nên không biết trước nó rơi trúng ai.

Vì vậy cấm ném vật từ trên cao là bảo vệ tính mạng người khác; công trường phải có lưới chắn và người đi dưới phải đội mũ bảo hộ.`]],
    dap: r`$v=25\dv{m/s}=90\dv{km/h}$, đủ gây tử vong nên phải cảnh báo` }))(G('roi', { h: 31.25, g: 10 }, { hoi: 'v' })),
  [[.25, r`Viết đúng công thức $v=\sqrt{2gh}$ (hoặc tính $t$ rồi $v=gt$)`], [.25, r`Tính đúng $v=25\dv{m/s}$`], [.25, r`Đổi ra $90\dv{km/h}$ hoặc nêu tốc độ rất lớn nên lực va chạm rất lớn`], [.25, 'Giải thích cần biển cảnh báo: người bên dưới không kịp tránh, có thể thương vong']],
  ['roi', { a: 'bi', b: 'bong', kk: false, h: 31.3, g: 10 }, 'Thả từ độ cao tầng 10, đọc tốc độ chạm đất. Bật không khí để so viên bi với quả bóng bàn.']),
nhu('dc-tl-6', { q: r`Một người công nhân đẩy một thùng hàng nặng 40 kg trên sàn nhà nằm ngang có hệ số ma sát trượt $\mu=0,25$ ($g=10\dv{m/s²}$). Nếu người đó chỉ đẩy được với lực ngang tối đa 140 N thì thùng hàng có chuyển động nhanh dần được không? Nếu có, tính gia tốc của thùng hàng.` })
]
});
})();
