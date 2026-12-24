/* Đề luyện tập số 01 */
(() => {
const { tn, ds, tln, tl } = VL.B, G = VL.giai, K = VL.K, r = VL.R;
VL.themDe('d01', 'Đề luyện tập số 01', {
tn: [
tn('hop-luc', r`Một flycam khảo sát địa hình có khối lượng tổng cộng 9 kg đang lơ lửng đứng yên trên không. Gió thổi theo phương ngang tác dụng lên flycam một lực không đổi 120 N. Lấy $g=10\dv{m/s²}$. Để flycam giữ nguyên vị trí đứng yên, tổng lực do hệ thống cánh quạt tạo ra phải có độ lớn bằng`,
  ['30 N.', '210 N.', '150 N.', '120 N.'], 'C', G('drone', { m: 9, Fg: 120 }), null,
  ['hop-luc', { che: 'drone', m: 9, Fg: 120, g: 10, lai: true }, 'Tự lái: kéo mũi tên lực cánh quạt cho tới khi flycam đứng yên, rồi đọc độ lớn của lực.']),
tn('newton3', r`Trong một pha sút phạt bóng đá, cầu thủ sút mạnh làm quả bóng bay vọt đi. Gọi $F_1$ là độ lớn lực bàn chân tác dụng lên bóng và $F_2$ là độ lớn lực quả bóng tác dụng ngược lại bàn chân. Nhận định nào sau đây đúng?`,
  ['$F_1>F_2$.', '$F_1=F_2$.', '$F_1<F_2$.', '$F_1$ và $F_2$ cùng hướng.'], 'B',
  r`Theo **định luật III Newton**, khi hai vật tương tác thì lực và phản lực luôn cùng giá, ngược chiều, **cùng độ lớn** và đặt vào hai vật khác nhau: $$\vec F_1=-\vec F_2\Rightarrow F_1=F_2$$(1)
Bóng bay vọt đi còn chân thì không, vì khối lượng khác nhau nên gia tốc khác nhau: $a=\dfrac Fm$. Lấy lực $900\dv{N}$ làm ví dụ: bóng $0,45\dv{kg}$ có $a=\dfrac{900}{0,45}=2000\dv{m/s²}$, cẳng chân cỡ $5\dv{kg}$ chỉ có $a=\dfrac{900}{5}=180\dv{m/s²}$.`,
  ['Bóng văng xa là do khối lượng nhỏ nên gia tốc lớn. Độ lớn hai lực vẫn bằng nhau.', '', 'Chân thấy đau vì bóng đẩy lại chân, nhưng lực đó cũng chỉ bằng lực của chân.', 'Chân đẩy bóng về phía trước, bóng đẩy chân về phía sau: hai lực luôn ngược chiều.'],
  ['newton3', { che: 'bong' }, 'Hai lực kế ở góc hình luôn chỉ cùng một số, trong khi bóng và chân chuyển động rất khác nhau.']),
tn('newton1', r`Một kiện hàng nằm yên trên băng chuyền ở sân bay đang chuyển động thẳng đều theo phương ngang với tốc độ $1,5\dv{m/s}$. Phát biểu nào sau đây về các lực tác dụng lên kiện hàng là chính xác?`,
  ['Hợp lực tác dụng lên kiện hàng bằng không.', 'Lực ma sát nghỉ đẩy kiện hàng về phía trước.', 'Hợp lực hướng về phía sau ngược chiều băng chuyền.', 'Hợp lực có độ lớn bằng trọng lượng của kiện hàng.'], 'A',
  r`Kiện hàng chuyển động **thẳng đều** cùng băng chuyền nên gia tốc $a=0$. Theo định luật II Newton: $$F_{hl}=ma=m\cdot0=0$$(1)
Theo phương thẳng đứng, phản lực của băng cân bằng trọng lực: $N=P$. Theo phương ngang không có lực nào, kể cả ma sát. Nếu có thì kiện hàng đã nhanh dần hoặc chậm dần rồi.`,
  ['', 'Ma sát nghỉ chỉ đẩy hàng về trước lúc băng đang **tăng tốc** (vừa khởi động). Khi đã chạy đều mà vẫn còn lực đẩy thì hàng phải nhanh dần lên.', 'Hợp lực hướng về sau sẽ làm hàng chậm dần, trái với giả thiết thẳng đều.', 'Trọng lượng đã bị phản lực của băng cân bằng hết.'],
  ['san-xe', { che: 'bang', v: 1.5, a: 0, m: 20, mu: .3 }, 'Để gia tốc bằng 0 thì mũi tên ma sát biến mất. Cho băng tăng tốc, nó hiện ra ngay.']),
tn('roi', r`Trong thí nghiệm thả rơi tự do một viên bi thép từ trạng thái nghỉ, cảm biến cổng quang điện ghi lại quãng đường $s$ vật rơi được theo thời gian $t$ như bảng dưới. Dựa vào bảng số liệu, tốc độ của viên bi ở thời điểm $t=0,4\dv{s}$ bằng`,
  ['1,96 m/s.', '3,92 m/s.', '0,784 m/s.', '9,80 m/s.'], 'B',
  (g => ({ ...g, nham: [...g.nham, [.784, 'Đó là quãng đường 0,784 m ghi trong bảng, không phải tốc độ.'], [9.8, r`Đó là gia tốc $g$, cũng là tốc độ sau đúng $1\dv{s}$. Ở đây mới rơi $0,4\dv{s}$.`]] }))(G('roi-bang', { t: .4, s: .784, T: .4 }, { hoi: 'v' })), null,
  K.roiSim('Đọc cột $v$ ở $0,4\\dv{s}$ rồi so với $s/t$: tốc độ cuối gấp đôi tốc độ trung bình.'), K.bang([.1, .2, .3, .4], [.049, .196, .441, .784])),
tn('ma-sat', 'Khi vặn mở một nắp chai thuỷ tinh bị kẹt chặt, người ta thường dùng một miếng cao su nhám bọc quanh nắp chai trước khi xoay. Về mặt vật lí, việc làm này nhằm mục đích chính nào sau đây?',
  ['Giảm trọng lượng của nắp chai.', 'Tăng lực ma sát nghỉ cực đại giữa tay và nắp chai.', 'Giảm lực ép của bàn tay lên thành nắp chai.', 'Triệt tiêu lực ma sát trượt giữa nắp và cổ chai.'], 'B',
  r`Lực làm xoay nắp là **ma sát nghỉ** của tay lên thành nắp. Lực này có giới hạn: $$F_{max}=\mu_nN$$(1)
với $N$ là lực tay bóp. Nắp kẹt chặt đòi lực lớn hơn giới hạn đó nên tay bị trượt. Cao su nhám có hệ số $\mu_n$ lớn hơn da tay nhiều. Cùng bóp $N=80\dv{N}$: với $\mu_n=0,3$ chỉ được $0,3\cdot80=24\dv{N}$, với $\mu_n=0,9$ được $0,9\cdot80=72\dv{N}$, gấp ba lần.`,
  ['Trọng lượng $P=mg$ của nắp không đổi và cũng không cản việc vặn.', '', 'Lực bóp $N$ không giảm. Nếu giảm thì $\\mu_nN$ còn nhỏ đi, tay càng dễ trượt.', 'Miếng cao su nằm bên ngoài nắp, không đụng tới chỗ nắp tiếp xúc cổ chai nên ma sát ở đó vẫn còn.'],
  ['ma-sat', { che: 'day', cap: 'csk', mn: .9, mt: .7, m: 8, F: 60, g: 10 }, 'Đổi cặp bề mặt và xem giới hạn của ma sát nghỉ thay đổi bao nhiêu lần.']),
tn('hop-luc', r`Hai tàu kéo dùng hai dây cáp nằm ngang hợp với nhau một góc $120^\circ$ để lai dắt một tàu chở hàng. Mỗi tàu kéo tác dụng lên dây cáp một lực có độ lớn 25 000 N. Hợp lực của hai lực kéo này có độ lớn là`,
  ['50 000 N.', '12 500 N.', '25 000 N.', '43 301 N.'], 'C', G('hop-luc', { F1: 25000, F2: 25000, goc: 120 }), null,
  ['hop-luc', { che: 'hai', canh: 'tau', F1: 25000, F2: 25000, goc: 120 }, 'Kéo hai dây khép lại gần nhau: góc càng nhỏ, hợp lực càng lớn.']),
tn('newton1', 'Một quả cầu kim loại được treo đứng yên vào đầu dưới của một sợi dây mảnh không dãn buộc cố định trên trần nhà. Trọng lực tác dụng lên quả cầu và lực căng của sợi dây là hai lực',
  ['cùng phương, ngược chiều và đặt vào hai vật khác nhau.', 'cùng phương, ngược chiều, cùng độ lớn và đặt vào quả cầu.', 'vuông góc với nhau và có độ lớn bằng nhau.', 'cùng chiều thẳng đứng hướng xuống dưới.'], 'B',
  r`Quả cầu đứng yên nên hợp lực bằng 0: $$\vec P+\vec T=\vec0\Rightarrow T=P=mg$$(1)
Cả hai lực đều đặt vào **một vật** là quả cầu, cùng phương thẳng đứng, ngược chiều, cùng độ lớn. Đó là **hai lực cân bằng**.

Đừng lẫn với cặp lực và phản lực của định luật III: dây kéo cầu lên, cầu kéo dây xuống. Cặp đó đặt vào **hai vật khác nhau** nên không triệt tiêu nhau.`,
  ['Đặt vào hai vật khác nhau là dấu hiệu của lực và phản lực. Ở đây cả $\\vec P$ và $\\vec T$ đều tác dụng lên quả cầu.', '', 'Dây treo đứng yên thì nằm theo phương thẳng đứng, nên $\\vec T$ cùng phương với $\\vec P$.', 'Dây kéo quả cầu **lên**. Nếu cả hai lực cùng hướng xuống thì quả cầu đã rơi.'],
  ['hop-luc', { che: 'den', m: 2, Fg: 0, g: 10 }, 'Lúc lặng gió chỉ có hai lực cân bằng. Tăng gió lên để thấy ba lực cân bằng và dây lệch đi.']),
tn('newton1', 'Khi xe ô tô đang chạy thẳng đều trên đường thì bất ngờ gặp chướng ngại vật nên tài xế đạp phanh gấp. Người ngồi trên xe bị lao người về phía trước. Nguyên nhân vật lí giải thích hiện tượng này là do',
  ['lực phanh đẩy người về phía trước.', 'người có xu hướng giữ nguyên vận tốc ban đầu theo quán tính.', 'lực ma sát giữa ghế và người hướng về phía trước.', 'trọng lực tác dụng lên người tăng lên đột ngột.'], 'B',
  r`Trước khi phanh, người và xe cùng chạy với một vận tốc. Phanh chỉ tác dụng lên xe. Theo **định luật I Newton**, mọi vật đều có **quán tính**: xu hướng giữ nguyên vận tốc cả về hướng lẫn độ lớn. Xe chậm lại, còn người vẫn tiếp tục đi với vận tốc cũ nên lao về phía trước so với xe.

Muốn người chậm lại cùng xe thì phải có lực giữ. Xe đang chạy $54\dv{km/h}=15\dv{m/s}$ dừng trong $2\dv{s}$ có $|a|=7,5\dv{m/s²}$. Người $60\dv{kg}$ cần lực $$F=m|a|=60\cdot7,5=450\dv{N}$$(1)
Dây đai an toàn làm việc đó.`,
  ['Lực phanh đặt vào xe và hướng về **phía sau**.', '', 'Ma sát của ghế lên người hướng về **phía sau**, nó đang giữ người lại.', '$P=mg$ không đổi khi phanh, lại có phương thẳng đứng nên không làm người chúi tới.'],
  ['quan-tinh', { che: 'phanh', day: false, v: 54 }, 'Chạy một lần không thắt dây đai, một lần có thắt.']),
tn('trong-luc', 'Một tàu vũ trụ mang mẫu đất đá có khối lượng 4,0 kg từ Mặt Trăng trở về Trái Đất. Biết gia tốc rơi tự do trên Trái Đất lớn gấp khoảng 6 lần trên Mặt Trăng. Khi đưa mẫu đất đá về tới mặt đất, đại lượng nào thay đổi?',
  ['Khối lượng không đổi, trọng lượng tăng gấp 6 lần.', 'Khối lượng tăng gấp 6 lần, trọng lượng không đổi.', 'Cả khối lượng và trọng lượng đều tăng gấp 6 lần.', 'Cả khối lượng và trọng lượng đều không đổi.'], 'A',
  r`**Khối lượng** là lượng chất của vật, đem đi đâu cũng vậy: vẫn $4,0\dv{kg}$. **Trọng lượng** là độ lớn lực hút của thiên thể, tỉ lệ với $g$ tại nơi đó. Gọi $g_1$, $g_2$ là gia tốc rơi tự do trên Mặt Trăng và Trái Đất: $$\dfrac{P_2}{P_1}=\dfrac{mg_2}{mg_1}=\dfrac{g_2}{g_1}\approx6$$(1)
Cụ thể: $P_1=4,0\cdot1,63\approx6,5\dv{N}$, còn $P_2=4,0\cdot9,8=39,2\dv{N}$.`,
  ['', 'Ngược lại mới đúng. Lượng đất đá trong hộp không tự nhiều lên khi đổi chỗ.', 'Khối lượng không phụ thuộc $g$ nên không tăng.', 'Trọng lượng $P=mg$ phải đổi vì $g$ đổi.'],
  ['hanh-tinh', { noi: 'trang', m: 4 }, 'Cân đĩa so khối lượng thì không đổi, lực kế đo trọng lượng thì đổi.']),
tn('newton3', 'Khi bắn một viên đạn ra khỏi nòng súng trường, khẩu súng bị giật lùi mạnh về phía sau tì vào vai người bắn. Hiện tượng súng giật lùi này là hệ quả trực tiếp của',
  ['định luật I Newton.', 'định luật II Newton.', 'định luật III Newton.', 'lực ma sát trượt.'], 'C',
  r`Súng đẩy đạn về phía trước một lực $\vec F$ thì theo **định luật III Newton**, đạn đẩy lại súng một lực $\vec F'=-\vec F$ hướng về phía sau. Chính lực này làm súng giật lùi.

Hai lực bằng nhau nhưng $a=\dfrac Fm$ nên viên đạn $0,01\dv{kg}$ lao đi rất nhanh, còn súng $4\dv{kg}$ chỉ lùi chậm hơn 400 lần. Tì báng súng thật chắc vào vai thì cả người và súng cùng lùi, khối lượng tăng nên giật nhẹ hơn.`,
  ['Định luật I nói về vật có hợp lực bằng 0. Súng lúc này đang bị đẩy bởi một lực rất lớn.', 'Định luật II cho biết súng lùi nhanh chậm ra sao khi **đã có** lực. Lực lùi đó từ đâu ra thì phải nhờ định luật III.', '', 'Ma sát của tay và vai chỉ giữ súng lại, không tạo ra chuyển động lùi.'],
  ['newton3', { che: 'sung' }, 'Đổi khối lượng súng rồi so tốc độ giật lùi.']),
tn('ma-sat', 'Trong các động cơ đốt trong, người ta dùng bơm dầu bôi trơn liên tục bề mặt tiếp xúc giữa pit-tông và thành xi-lanh. Tác dụng vật lí chính của lớp dầu bôi trơn này là',
  ['giảm lực ma sát trượt và hạn chế mài mòn chi tiết máy.', 'tăng ma sát nghỉ để pit-tông không bị tuột.', 'làm tăng khối lượng của pit-tông.', 'tăng áp lực của khí cháy lên pit-tông.'], 'A',
  r`Màng dầu ngăn hai mặt kim loại cọ trực tiếp vào nhau nên hệ số ma sát trượt nhỏ đi nhiều lần. Từ $$F_{ms}=\mu_tN$$(1)
ta thấy cùng lực ép $N=200\dv{N}$, thép khô có $\mu_t\approx0,5$ thì $F_{ms}\approx100\dv{N}$, còn có dầu $\mu_t\approx0,08$ thì chỉ còn khoảng $16\dv{N}$. Ma sát nhỏ nên máy ít nóng, ít mòn và đỡ hao nhiên liệu.`,
  ['', 'Pit-tông phải trượt lên xuống hàng nghìn lần mỗi phút. Ma sát lớn sẽ làm kẹt máy.', 'Lớp dầu rất mỏng, khối lượng không đáng kể.', 'Áp lực đẩy pit-tông do khí cháy giãn nở sinh ra, dầu bôi trơn không tạo ra lực đó.'],
  ['ma-sat', { che: 'day', cap: 'thep', mn: .74, mt: .57, m: 20, F: 150, g: 10, dau: false }, 'Gạt "Bôi dầu mỡ" để thấy lực ma sát tụt xuống.']),
tn('roi', r`Trong thí nghiệm biểu diễn với ống Newton đã hút chân không, đồ thị vận tốc – thời gian $(v-t)$ của một vật rơi tự do từ trạng thái nghỉ được ghi lại như hình dưới. Gia tốc rơi tự do của vật trong thí nghiệm này bằng`,
  ['9,8 m/s².', '10,0 m/s².', '4,9 m/s².', '19,6 m/s².'], 'A', K.roiDoThi(.5, 4.9, 'g'), null,
  ['roi', { che: 'dua', a: 'long', b: 'bi', h: 1.2, kk: false }, 'Trong ống chân không, lông chim và viên bi có cùng một đường $v-t$.'], K.roiHinh(.5, 4.9, [1.6, 3.2, 4.8, 4.9], [[.5, 4.9]]))
],
ds: [
ds('ma-sat', r`Một xe tự hành AGV trong nhà máy thông minh kéo một xe hàng có khối lượng tổng cộng 250 kg trượt thẳng trên sàn kho phẳng nằm ngang bằng thanh kéo nằm ngang. Lực ma sát cản trở chuyển động của xe hàng có độ lớn bằng 6% trọng lượng của xe. Lấy $g=10\dv{m/s²}$.`, [
  ['Trọng lượng của xe hàng tác dụng lên sàn kho có độ lớn là 2 500 N.', true, r`$$P=mg=250\cdot10=2500\dv{N}$$(1)`],
  ['Lực ma sát tác dụng lên xe hàng khi chuyển động có độ lớn 150 N.', true, r`Bằng $6\%$ của trọng lượng ở (1): $$F_{ms}=0,06\cdot2500=150\dv{N}$$(2)`],
  ['Khi xe hàng chuyển động thẳng đều, lực kéo của xe tự hành AGV bằng 150 N.', true, r`Thẳng đều thì $a=0$, hợp lực bằng 0 nên lực kéo cân bằng với ma sát: $$F_k=F_{ms}=150\dv{N}$$(3)`],
  [r`Nếu hợp lực tác dụng lên xe hàng bằng 200 N theo phương ngang thì xe thu được gia tốc $1,25\dv{m/s²}$.`, false, r`$$a=\dfrac{F_{hl}}{m}=\dfrac{200}{250}=0,8\dv{m/s²}$$(4)
Số $1,25$ là do chia ngược $\dfrac{250}{200}$. Đề cho thẳng **hợp lực** nên cũng không trừ ma sát thêm lần nữa.`]
], ['ma-sat', { che: 'day', m: 250, mn: .06, mt: .06, F: 150, g: 10 }, 'Đặt lực kéo đúng 150 N để xe chạy đều, rồi tăng lên 350 N (hợp lực 200 N) xem gia tốc.']),
ds('do-thi-dt', r`Một tàu lặn khảo sát hải dương học di chuyển theo phương thẳng đứng từ mặt biển xuống đáy biển rồi quay trở lại. Chọn gốc toạ độ tại mặt nước biển, chiều dương hướng thẳng đứng xuống dưới. Đồ thị độ dịch chuyển – thời gian $(d-t)$ của tàu trong một ca khảo sát được cho ở Hình 1, và đồ thị vận tốc – thời gian $(v-t)$ trong một lần kiểm tra phanh thuỷ lực được cho ở Hình 2.`, [
  ['Theo Hình 1, tổng quãng đường tàu lặn đi được trong 50 phút là 420 m.', true, r`Lặn xuống $240\dv{m}$, đứng yên, rồi nổi lên từ $240\dv{m}$ tới $60\dv{m}$: $$s=240+0+(240-60)=240+180=420\dv{m}$$(1)`],
  ['Độ dịch chuyển của tàu lặn sau 50 phút bằng 60 m.', true, r`Độ dịch chuyển chỉ tính điểm đầu và điểm cuối: $$d=60-0=60\dv{m}$$(2)
Dấu dương: tàu đang ở phía dưới mặt nước $60\dv{m}$.`],
  ['Từ phút thứ 30 đến phút thứ 50, tàu nổi lên ngược chiều dương với tốc độ 9,0 m/phút.', true, r`$$v=\dfrac{\Delta d}{\Delta t}=\dfrac{60-240}{50-30}=\dfrac{-180}{20}=-9,0\dv{m/phút}$$(3)
Dấu trừ là ngược chiều dương, tức đi lên. Tốc độ là độ lớn: $9,0\dv{m/phút}$.`],
  ['Theo Hình 2, tổng độ dịch chuyển của tàu trong 10 s khảo sát bằng 28 m.', true, r`Độ dịch chuyển bằng diện tích dưới đồ thị $v-t$, gồm chữ nhật và tam giác: $$d=4\cdot4+\tfrac12\cdot(10-4)\cdot4=16+12=28\dv{m}$$(4)`]
], ['do-thi', { che: 'dt', pts: [[0, 0], [20, 240], [30, 240], [50, 60]], truc: ['t (phút)', 'd (m)'], kia: { pts: [[0, 4], [4, 4], [10, 0]], truc: ['t (s)', 'v (m/s)'] } }, 'Đồ thị $d-t$ đã nạp sẵn. Đổi sang $v-t$ để xem Hình 2 và diện tích tô dưới đường.'],
{ hinh: [K.dt([[0, 0], [20, 240], [30, 240], [50, 60]], [0, 10, 20, 30, 40, 50], [60, 120, 180, 240], 'Hình 1. Đồ thị $(d-t)$', 't (phút)'), K.vt([[0, 4], [4, 4], [10, 0]], [0, 2, 4, 6, 8, 10], [1, 2, 3, 4], 'Hình 2. Đồ thị $(v-t)$', { m: 'q-f' })] })
],
tln: [
tln('nem-ngang', r`Một vòi tưới nước tự động đặt cách mặt đất 3,2 m phun tia nước theo phương ngang với tốc độ $7,5\dv{m/s}$. Bỏ qua lực cản không khí, lấy $g=10\dv{m/s²}$. Tia nước rơi chạm mặt đất tại điểm cách chân vòi theo phương ngang bao nhiêu mét?`, ...K.voi(3.2, 7.5)),
tln('thang-may', r`Một thang máy chở hàng có tổng khối lượng 900 kg chuyển động thẳng đứng đi lên. Đồ thị vận tốc – thời gian của thang máy được cho như hình dưới. Lấy $g=10\dv{m/s²}$. Trong 2 s đầu tiên, lực căng của dây cáp kéo thang máy bằng bao nhiêu newton (N)?`, ...K.thang(900, 3, 2, 8, 10, 1)),
tln('hop-luc', 'Tại đỉnh một trụ phát sóng viễn thông, hai dây néo nằm ngang vuông góc với nhau kéo trụ với các lực căng có độ lớn 800 N và 1 500 N. Để giữ trụ đứng thẳng cân bằng, dây néo thứ ba nằm ngang phải chịu lực căng bằng bao nhiêu newton (N)?', ...K.neo(800, 1500, 'Đỉnh trụ', 'dây néo')),
tln('newton2', r`Một đoàn tàu điện đô thị có khối lượng 50 tấn đang chạy thẳng đều trên đường ray ngang thì hãm phanh vào ga. Lực hãm của hệ thống phanh là 35 000 N và tổng lực cản của môi trường là 5 000 N. Chọn chiều dương là chiều chuyển động của tàu. Gia tốc của tàu có giá trị bằng bao nhiêu m/s²?`, ...K.ham(50000, 35000, 5000, 'dau', 54))
],
tl: [
tl('nem-ngang', r`Một thiết bị bay không người lái (UAV) nông nghiệp bay theo phương ngang, thẳng đều ở độ cao 45 m so với mặt ruộng với tốc độ $12\dv{m/s}$ để rải hạt giống. Bỏ qua sức cản không khí, lấy $g=10\dv{m/s²}$.
a) Tính thời gian rơi của một hạt giống từ lúc rời khỏi UAV đến khi chạm mặt ruộng và tầm bay xa của nó theo phương ngang.
b) Nếu cứ sau mỗi 0,75 s, UAV thả một nhóm hạt giống không vận tốc đầu so với UAV thì khoảng cách giữa hai điểm chạm đất của hai nhóm hạt liên tiếp bằng bao nhiêu?`, ...K.tha(45, 12, .75, 'UAV', 'nhóm hạt')),
tl('ion', r`Một tàu thăm dò vũ trụ khối lượng 1 000 kg hoạt động trong không gian sâu thẳm (bỏ qua mọi lực hấp dẫn và lực cản) sử dụng động cơ ion tạo ra lực đẩy không đổi 0,20 N. Ban đầu tàu đang đứng yên.
a) Tính độ lớn gia tốc của tàu thăm dò trong quá trình động cơ hoạt động.
b) Tính tốc độ của tàu đạt được và quãng đường tàu đi được sau 10 giờ động cơ hoạt động liên tục.`, ...K.ion(1000, .2, 10)),
tl('do-thi-vt', r`Một xe thử nghiệm chạy trên đường đua thẳng có đồ thị vận tốc – thời gian $(v-t)$ được ghi nhận như hình vẽ.
a) Tính gia tốc của xe trong giai đoạn giảm tốc từ giây thứ 12 đến giây thứ 18.
b) Tính tổng quãng đường xe đi được trong suốt 18 s khảo sát.`, ...K.hinhThang(30, 3, 12, 18, [0, 3, 6, 9, 12, 15, 18]))
]
});
})();
