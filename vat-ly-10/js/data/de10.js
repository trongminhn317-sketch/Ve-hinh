/* Đề luyện tập số 10 */
(() => {
const { ds, tn, tln, tl } = VL.B, G = VL.giai, { nhu } = VL.K, r = VL.R, { so, tx } = VL;
VL.themDe('d10', 'Đề luyện tập số 10', {
tn: [
tn('an-toan', 'Khi tham gia thực hành Vật lí với tia laser công suất nhỏ, nguyên tắc an toàn quan trọng nhất cần tuân thủ là',
  ['chiếu thẳng tia laser vào mắt bạn để thử độ sáng.', 'không nhìn trực tiếp vào chùm tia và tránh phản xạ vào mắt.', 'dùng tay trần chạm vào nguồn điện cao áp.', 'tắt hết đèn phòng rồi chạy quanh bàn thí nghiệm.'], 'B',
  r`Ánh sáng đèn toả ra mọi phía, còn tia laser đi thành một chùm hẹp. Vào mắt, thuỷ tinh thể hội tụ cả chùm đó thành một chấm cỡ vài phần trăm milimét trên võng mạc. Chùm chỉ $1\dv{mW}$ đã làm chỗ đó sáng hơn khi nhìn thẳng Mặt Trời, đỡ hại là nhờ phản xạ chớp mắt. Đèn mạnh hơn $5\dv{mW}$ có thể làm hỏng võng mạc trước khi kịp chớp mắt, không chữa được.

Quy tắc khi làm việc với laser:
- không nhìn thẳng vào tia, không chiếu về phía có người,
- để tia **thấp hơn hoặc cao hơn tầm mắt**, chặn cuối đường tia bằng tấm chắn mờ,
- tháo đồng hồ, trang sức bóng, vì tia **phản xạ** cũng nguy hiểm như tia thẳng,
- đeo kính đúng loại, tắt đèn laser khi không đo.`,
  ['Mắt bạn có thể hỏng vĩnh viễn. Không bao giờ thử laser bằng mắt người.', '', 'Điện cao áp giật chết người. Đây là việc cấm trong mọi thí nghiệm.', 'Phòng tối làm con ngươi mở to, mắt nhận nhiều ánh sáng hơn. Chạy trong phòng tối còn dễ va vào thiết bị.'],
  ['an-toan', { che: 'laser' }, 'Thử từng cách làm việc với đèn laser và xem tia đi đâu.']),
nhu('dc-tn-8', { q: 'Trong báo cáo thực hành, khi vẽ đồ thị biểu diễn mối liên hệ giữa hai đại lượng đo được từ thí nghiệm, đường đồ thị nên được vẽ như thế nào?',
  pa: ['Nối gấp khúc tất cả các điểm đo lại với nhau.', 'Vẽ đường thẳng hoặc đường cong trơn đi gần nhất với tất cả các điểm đo.', 'Bỏ qua các điểm đo nằm ở hai đầu.', 'Chỉ vẽ qua điểm đầu tiên và điểm cuối cùng.'],
  giai: r`Mỗi điểm đo đều có sai số nên lệch chút ít so với quy luật thật. Quy luật vật lí thì trơn tru, không gãy khúc. Vì vậy ta vẽ **một đường trơn đi gần tất cả các điểm nhất**, các điểm nằm đều hai bên đường:
- hai đại lượng tỉ lệ thuận (ví dụ $a$ theo $F$): kẻ đường **thẳng**,
- quan hệ khác (ví dụ $s=\tfrac12gt^2$ theo $t$): vẽ đường **cong trơn**.

Độ dốc của đường vẽ được lấy trung bình của mọi sai lệch nên dùng để tính kết quả rất tốt. Điểm nào nằm xa hẳn đường thì đánh dấu, đo lại.`,
  vi: ['Đường gấp khúc coi mỗi sai số là một quy luật mới: chỗ này dốc, chỗ kia thoải, không rút ra được gì.', , 'Hai điểm đầu và cuối nằm xa nhau nhất nên quyết định độ dốc chính xác nhất. Bỏ đi là phí số liệu quý.', 'Chỉ dùng hai điểm thì một điểm đo lệch là cả đường lệch, các điểm giữa đo ra cũng vô ích.'] }),
nhu('dc-tn-28', { q: 'Khi chở hàng hóa cồng kềnh trên xe ba gác hoặc xe tải, tại sao tài xế luôn phải chằng buộc dây thật chắc chắn?',
  pa: ['Để giảm trọng lượng của hàng hóa.', 'Để tránh hàng hóa bị xô lệch, rơi văng ra đường do quán tính khi xe tăng tốc, phanh hoặc vào cua.', 'Để tăng lực cản của không khí.', 'Để làm giảm ma sát giữa bánh xe và mặt đường.'],
  vi: ['Buộc dây không làm hàng nhẹ đi, trọng lượng $P=mg$ vẫn thế.', , 'Dây buộc gần như không đổi lực cản không khí, và tăng lực cản chỉ tốn thêm xăng.', 'Dây buộc hàng với thùng xe, không liên quan chỗ bánh xe chạm đường. Mà ma sát với đường cần lớn chứ không cần nhỏ.'],
  sim: ['san-xe', { che: 'xe', v: 15, a: -5, mu: .3, m: 50, day: false }, 'Cho xe phanh khi chưa buộc dây, xem hàng đi đâu. Bật “Buộc dây chằng” rồi thử lại.'] }),
nhu('dc-tn-26', { pa: ['định luật I Newton.', 'định luật III Newton (tương tác giữa chân và thành bể).', 'lực đẩy Archimedes của không khí.', 'quy tắc moment lực.'],
  vi: [, , 'Lực đẩy của không khí lên người chỉ khoảng $0,7\\dv{N}$ và hướng thẳng đứng lên, không đẩy người lao tới được.'] }),
tn('do-dich-chuyen', 'Một người đi bộ từ cổng trường vào lớp học theo đường gấp khúc dài 120 m, nhưng khoảng cách thẳng từ cổng trường đến lớp học chỉ là 90 m. Đại lượng 90 m biểu thị cho',
  ['quãng đường đi được.', 'độ lớn độ dịch chuyển.', 'tốc độ trung bình.', 'tốc độ tức thời.'], 'B',
  r`**Độ dịch chuyển** là vectơ nối thẳng vị trí đầu với vị trí cuối, độ lớn của nó là khoảng cách thẳng: $d=90\dv{m}$. **Quãng đường** là độ dài con đường đã đi: $s=120\dv{m}$.

Vì đoạn thẳng là đường ngắn nhất nối hai điểm nên luôn có $$d\le s$$(1)
dấu bằng chỉ xảy ra khi đi thẳng một mạch, không đổi chiều.

Giả sử người đó đi mất $100\dv{s}$: tốc độ trung bình $\dfrac{120}{100}=1,2\dv{m/s}$, còn vận tốc trung bình có độ lớn $\dfrac{90}{100}=0,9\dv{m/s}$.`,
  ['Quãng đường là cả đường gấp khúc, dài $120\\dv{m}$.', '', 'Tốc độ có đơn vị m/s. $90\\dv{m}$ là một độ dài.', 'Tốc độ tức thời cũng tính bằng m/s, và phải nói rõ tại thời điểm nào.'],
  ['do-dich-chuyen', { che: 'cong', s0: 120, d0: 90, dv: 'm', tv: 's', tg: 100 }, 'Đường đi 120 m và đoạn nối thẳng 90 m đã vẽ sẵn. Kéo đường cho ngoằn ngoèo hơn rồi xem số nào tăng, số nào giữ nguyên.']),
nhu('dc-tn-13', { pa: ['Xe 1 chuyển động nhanh dần, xe 2 chuyển động chậm dần.', 'Cả hai xe đều đang chuyển động ngược chiều nhau.', 'Xe 1 đang đứng yên, xe 2 đang chạy lùi.', 'Cả hai xe đều có gia tốc bằng 0.'],
  vi: ['', 'Cả hai có $v>0$ nên cùng chạy theo chiều dương. Đường đi lên hay đi xuống cho biết nhanh dần hay chậm dần, không cho biết chiều chạy.', 'Đứng yên thì $v=0$, đường nằm trùng trục $Ot$. Chạy lùi thì $v<0$, đường nằm dưới trục.', 'Gia tốc bằng 0 thì đường nằm ngang. Ở đây một đường lên, một đường xuống.'] }),
nhu('dc-tn-32', { pa: ['Để làm đẹp cảnh quan núi non.', 'Để giúp xe mất phanh tiêu hao động năng nhờ lực ma sát lớn của sỏi đá và trọng lực, dừng lại an toàn.', 'Để xe tăng tốc nhanh hơn khi xuống dốc.', 'Để giảm lực cản không khí.'],
  vi: ['Đường lánh nạn là công trình an toàn, luôn phải để trống cho xe gặp sự cố.', , 'Mục đích là làm xe **dừng lại**, hoàn toàn ngược với tăng tốc.', 'Mặt đường không ảnh hưởng tới lực cản không khí. Mà giảm lực cản thì xe càng khó dừng.'],
  sim: ['lanh-nan', { v: 80, doc: 12, mu: .25 }, 'Hạ hệ số cản xuống như đường nhựa (0,02) để thấy vì sao phải trải sỏi dày.'] }),
tn('acsimet', 'Khi dùng búa đóng một chiếc đinh vào gỗ, nếu ta đặt đầu đinh nhọn tiếp xúc với gỗ thì đinh dễ lún sâu vào gỗ hơn đầu tù vì',
  ['trọng lượng của đinh tăng lên.', 'cùng một lực đóng nhưng diện tích tiếp xúc nhỏ tạo áp suất rất lớn.', 'lực ma sát ở đầu nhọn lớn hơn.', 'quán tính của đầu nhọn lớn hơn.'], 'B',
  { biet: [r`cùng lực đóng $F=200\dv{N}$ (ví dụ)`, r`đầu nhọn $S_1=0,2\dv{mm²}$, đầu tù $S_2=12\dv{mm²}$`], tim: 'so sánh tác dụng lên gỗ', buoc: [
    ['Viết công thức áp suất', r`Vật cứng có bị xuyên hay không phụ thuộc lực trên mỗi đơn vị diện tích: $$p=\dfrac FS$$(1)`],
    ['Tính cho hai đầu đinh', r`$$p_1=\dfrac{200}{0,2}=1000\dv{N/mm²},\qquad p_2=\dfrac{200}{12}\approx17\dv{N/mm²}$$(2)`],
    ['So với sức chịu của gỗ', r`Gỗ chịu được khoảng $50\dv{N/mm²}$. $p_1$ vượt xa mức đó nên đinh nhọn xuyên vào; $p_2$ chưa tới nên đinh tù chỉ làm lõm mặt gỗ.`]],
    thu: r`$\dfrac{p_1}{p_2}=\dfrac{S_2}{S_1}=\dfrac{12}{0,2}=60$: diện tích nhỏ đi 60 lần thì áp suất lớn lên 60 lần.`, dap: 'Diện tích nhỏ nên áp suất rất lớn', goi: ['Lực đóng như nhau. Cái gì khác nhau giữa đầu nhọn và đầu tù?'] },
  ['Đinh vẫn là chiếc đinh đó, trọng lượng không đổi dù quay đầu nào xuống.', '', 'Ma sát **cản** đinh đi vào. Nó giữ đinh chặt sau khi đóng xong chứ không giúp đinh lún.', 'Quán tính phụ thuộc khối lượng cả chiếc đinh, không phụ thuộc đầu nhọn hay tù.'],
  ['dinh', { che: 'dinh', F: 200, S1: .2, S2: 12 }, 'Tăng diện tích đầu nhọn dần lên và xem đinh lún thế nào.']),
tn('acsimet', 'Một quả bóng bàn bị bẹp nhẹ (chưa thủng) khi thả vào nước nóng thì phồng trở lại, còn khi thả vào nước lạnh vẫn nổi trên mặt nước. Việc quả bóng bàn nổi trên nước là do',
  ['lực đẩy Archimedes cân bằng với trọng lượng của bóng khi chỉ chìm một phần rất nhỏ.', 'nước lạnh có khối lượng riêng nhỏ hơn không khí.', 'quả bóng không chịu tác dụng của trọng lực.', 'lực cản của nước đẩy bóng lên.'], 'A',
  { biet: [r`bóng bàn $m=2,7\dv{g}$, đường kính $40\dv{mm}$`, r`$\rho=1000\dv{kg/m³}$`], tim: 'phần bóng chìm trong nước', buoc: [
    ['Điều kiện nổi', r`Bóng nằm yên trên mặt nước nên $$F_A=P\Rightarrow\rho gV_c=mg\Rightarrow V_c=\dfrac m\rho$$(1)`],
    ['Tính thể tích phần chìm', r`$$V_c=\dfrac{0,0027}{1000}=2,7\cdot10^{-6}\dv{m³}=2,7\dv{cm³}$$(2)`],
    ['So với cả quả bóng', r`Thể tích bóng $V=\tfrac43\pi\cdot2^3\approx33,5\dv{cm³}$. Phần chìm chiếm $\dfrac{2,7}{33,5}\approx8\%$: chỉ chìm một phần rất nhỏ là đủ.`]],
    thu: 'Chuyện bóng phồng lại trong nước nóng là do khí bên trong nở ra, không liên quan đến việc nổi.', dap: 'Lực đẩy Archimedes cân bằng trọng lượng khi bóng chỉ chìm khoảng 8% thể tích', goi: ['Bóng nằm yên trên mặt nước. Có những lực nào tác dụng lên nó, và chúng liên hệ thế nào?'] },
  ['', 'Nước nặng hơn không khí khoảng 800 lần nếu lấy cùng thể tích.', 'Bóng có khối lượng nên vẫn chịu trọng lực, chỉ là được lực đẩy cân bằng.', 'Lực cản chỉ có khi bóng chuyển động trong nước. Bóng nằm yên vẫn nổi.'],
  ['acsimet', { che: 'tha', vat: 'bong' }, 'Thả quả bóng bàn và đọc phần trăm thể tích chìm.']),
tn('newton3', 'Khi thiết kế cánh quạt gió hoặc chân vịt tàu thủy, các kĩ sư tạo độ nghiêng cho các cánh nhằm mục đích',
  ['giảm khối lượng của trục quay.', 'tạo ra lực đẩy/lực nâng nhờ tương tác với dòng chất lưu (không khí hoặc nước).', 'triệt tiêu hoàn toàn lực ma sát.', 'làm cho trục quay đứng yên.'], 'B',
  r`Cánh đặt nghiêng thì khi gặp dòng chất lưu sẽ **bẻ hướng** dòng đó. Muốn đổi hướng dòng khí hay dòng nước phải tác dụng lực lên nó; theo định luật III Newton, dòng chất lưu tác dụng lại lên cánh một lực bằng và ngược chiều: $$\vec F_{\text{cánh → nước}}=-\vec F_{\text{nước → cánh}}$$(1)
- **Quạt gió phát điện**: gió đẩy cánh nghiêng sang bên, cánh quay.
- **Chân vịt tàu**: cánh quay hất nước ra sau, nước đẩy tàu tới trước.

Cánh phẳng song song với dòng thì dòng trượt qua, vuông góc với dòng thì chỉ bị đẩy lùi. Cả hai góc đó đều không làm cánh quay.`,
  ['Nghiêng hay không thì cánh vẫn nặng như vậy, và không liên quan đến trục.', '', 'Ma sát với chất lưu không bao giờ hết hẳn. Cánh trơn chỉ làm nó nhỏ đi.', 'Cánh nghiêng là để trục **quay**.'],
  ['ham-gio', { che: 'canh', v: 12, al: 40 }, 'Xoay độ nghiêng của cánh từ 0° đến 90° và tìm góc quay nhanh nhất.']),
nhu('dc-tn-39', { q: 'Khi sử dụng xe rùa (xe cút kít) để chở cát, tại sao người thợ xây thường xúc cát tập trung ở phần thùng xe gần trục bánh xe thay vì dồn hết về phía tay cầm?',
  pa: ['Để tăng lực ma sát ở tay cầm.', 'Để giảm cánh tay đòn của trọng lực đống cát đối với trục bánh xe, giúp nâng tay cầm nhẹ hơn.', 'Để tăng tổng trọng lượng của xe.', 'Để bánh xe không quay được.'], dap: 1,
  vi: ['Ma sát giữa tay và cán không phụ thuộc cát nằm ở đâu trong thùng. Tay cầm nhẹ thì còn càng dễ giữ.', '', 'Cùng lượng cát thì tổng trọng lượng không đổi, chỉ chia lại giữa bánh xe và tay.', 'Bánh xe phải quay được thì mới đẩy xe đi.'] }),
tn('moment', 'Để giữ thăng bằng khi đi trên dây, nghệ sĩ xiếc thường cầm một cây sào dài và nặng theo phương ngang nhằm mục đích',
  ['giảm khối lượng cơ thể.', 'dễ dàng điều chỉnh vị trí trọng tâm chung và tăng mức ổn định chống quay quanh dây.', 'tăng lực cản của gió.', 'tăng tốc độ bước đi.'], 'B',
  r`Sợi dây là **trục quay**. Người đứng thẳng thì giá của trọng lực đi qua dây, cánh tay đòn bằng 0. Hơi nghiêng một góc $\varphi$ là trọng lực có cánh tay đòn $d=h\sin\varphi$ và moment $$M=P\cdot h\sin\varphi$$(1)
kéo người đổ thêm. Cây sào giúp theo hai cách:
- **Chỉnh trọng tâm**: người nghiêng sang trái thì đẩy sào sang phải, trọng tâm chung trở lại ngay trên dây. Sào nặng $12\dv{kg}$ đẩy lệch $0,2\dv{m}$ tạo moment $12\cdot10\cdot0,2=24\dv{N·m}$, bằng người $60\dv{kg}$ lệch $4\dv{cm}$.
- **Khó bị quay**: khối lượng sào nằm xa trục nên cả hệ rất “lười” quay. Bị lệch cũng đổ chậm, người có thời gian chỉnh lại.`,
  ['Cầm thêm sào thì tổng khối lượng tăng lên.', '', 'Gió là thứ làm mất thăng bằng, không ai muốn tăng nó.', 'Đi trên dây cần chậm và chắc. Cầm sào nặng còn đi chậm hơn.'],
  ['di-day', { che: 'so', goc: 3, sao: true, m: 12, L: 8 }, 'Cho hai người cùng lệch 3° rồi xem ai đổ chậm hơn. Chuyển sang “Tự giữ thăng bằng” để tự điều khiển.'])
],
ds: [
ds('sai-so', r`Một nhóm học sinh đo thời gian rơi tự do của một quả cầu thép từ độ cao $h=1,25\dv{m}$ bằng đồng hồ đo thời gian hiện số, thu được các giá trị sau 4 lần đo: 0,50 s; 0,51 s; 0,49 s; 0,50 s.`, [
  ['Giá trị trung bình thời gian rơi của quả cầu là 0,50 s.', true, r`$$\tb t=\dfrac{0,50+0,51+0,49+0,50}{4}=\dfrac{2,00}{4}=0,50\dv{s}$$(1)`],
  ['Thí nghiệm sử dụng đồng hồ hiện số giúp giảm sai số ngẫu nhiên so với bấm tay thủ công.', true, r`Đồng hồ hiện số tự chạy khi thả bi và tự dừng khi bi qua cổng quang, bỏ được phản xạ tay (cỡ $0,1$ đến $0,2\dv{s}$, tức $20$ đến $40\%$ của $0,5\dv{s}$). Bốn lần đo ở đây chỉ lệch nhau $0,02\dv{s}$.`],
  ['Từ giá trị trung bình trên, gia tốc rơi tự do đo được là 9,8 m/s².', false, r`$$\tb g=\dfrac{2h}{\tb t^2}=\dfrac{2\cdot1,25}{0,50^2}=\dfrac{2,5}{0,25}=10\dv{m/s²}$$(2)
Số liệu này cho $10\dv{m/s²}$. Phải ghi đúng kết quả mình đo được rồi so với $9,8$, không được ghi sẵn số trong sách.`],
  ['Nếu thay quả cầu thép bằng quả cầu đồng có cùng kích thước, thời gian rơi trong cùng điều kiện vẫn xấp xỉ 0,50 s.', true, r`$t=\sqrt{\dfrac{2h}{g}}$ không chứa khối lượng. Quả cầu đồng nặng hơn thép một chút, lực cản không khí với cả hai đều không đáng kể, nên thời gian rơi như nhau.`]
], ['sai-so', { dung: 'cong', A: [.5, .51, .49, .5], h: 1.25 }, 'Đo thêm vài lần, xem trung bình và sai số còn xê dịch bao nhiêu.']),
ds('dung-xe', 'Khi phân tích tình huống một chiếc ô tô đang chạy trên đường thẳng nằm ngang với tốc độ 54 km/h (15 m/s) gặp đèn đỏ cách 30 m:', [
  ['Nếu tài xế mất 0,6 s phản ứng trước khi đạp phanh thì xe đã chạy thêm 9 m.', true, r`$$s_1=v_0t=15\cdot0,6=9\dv{m}$$(1)`],
  ['Quãng đường còn lại tối đa để xe phanh dừng lại trước vạch đèn đỏ là 21 m.', true, r`$$30-9=21\dv{m}$$(2)`],
  ['Nếu lực hãm phanh tạo gia tốc có độ lớn 5 m/s² thì quãng đường phanh là 22,5 m.', true, r`Từ $v^2-v_0^2=2as$ với $v=0$, $a=-5\dv{m/s²}$: $$s_2=\dfrac{0-15^2}{2\cdot(-5)}=\dfrac{225}{10}=22,5\dv{m}$$(3)`],
  ['Với các thông số ở ý a) và c), xe sẽ dừng lại hoàn toàn trước vạch đèn đỏ.', false, r`$$s=s_1+s_2=9+22,5=31,5\dv{m}>30\dv{m}$$(4)
Xe vượt qua vạch $1,5\dv{m}$. Muốn kịp phải phản ứng nhanh hơn $\dfrac{30-22,5}{15}=0,5\dv{s}$, hoặc phanh mạnh hơn $\dfrac{15^2}{2\cdot21}\approx5,4\dv{m/s²}$.`]
], ['phanh', { v: 54, t: .6, a: 5, D: 30 }, 'Xem xe dừng trước hay sau vạch, rồi giảm thời gian phản ứng hoặc tốc độ tới khi vừa kịp.'])
],
tln: [
tln('sai-so', 'Một thước đo có độ chia nhỏ nhất là 0,5 cm. Nếu lấy sai số dụng cụ bằng một nửa độ chia nhỏ nhất thì sai số dụng cụ bằng bao nhiêu xăng-ti-mét?', .25, 'cm',
  { biet: [r`ĐCNN $=0,5\dv{cm}$`], tim: r`sai số dụng cụ $\Delta A_{dc}$`, buoc: [
    ['Lấy một nửa độ chia nhỏ nhất', r`$$\Delta A_{dc}=\dfrac{\text{ĐCNN}}{2}=\dfrac{0,5}{2}=0,25\dv{cm}$$(1)`],
    ['Ý nghĩa', r`Vật đọc được $12,5\dv{cm}$ thì chiều dài thật nằm từ $12,25$ đến $12,75\dv{cm}$. Thước chia tới $1\dv{mm}$ có sai số $0,05\dv{cm}$, chính xác hơn 5 lần.`]],
    thu: r`Hai lần $0,25\dv{cm}$ bằng đúng một khoảng chia $0,5\dv{cm}$.`, dap: r`$\Delta A_{dc}=0,25\dv{cm}$`, goi: ['Độ chia nhỏ nhất ở đây là 0,5 cm chứ không phải 1 mm. Lấy một nửa.'], kq: { D: .25 },
    sai: x => `Sai số ${so(x, 3)} cm thì hai lần sai số là ${so(2 * x, 3)} cm, không bằng khoảng cách hai vạch 0,5 cm.`,
    nham: [[.5, 'Đó là cả độ chia nhỏ nhất. Đề yêu cầu lấy một nửa.'], [2.5, 'Đó là số đo theo milimét. Đề hỏi theo xentimét.'], [.05, 'Đó là sai số của thước chia tới 1 mm. Thước này chia tới 0,5 cm.']] },
  ['thuoc', { che: 'mat', cn: 5, L: 6.4, x: 6.4 }, 'Đầu bút nằm đâu trong khoảng tô màu cũng đọc về vạch ở giữa. Đổi sang thước chia tới 1 mm để so.']),
nhu('dc-tln-2'),
tln('acsimet', 'Một vật có trọng lượng 12 N khi treo ngoài không khí. Khi nhúng chìm hoàn toàn vào nước thì lực kế chỉ 8 N. Lực đẩy Archimedes tác dụng lên vật có độ lớn bằng bao nhiêu Newton?', 4, 'N',
  { biet: [r`$P=12\dv{N}$`, r`số chỉ khi nhúng $F=8\dv{N}$`], tim: r`lực đẩy Archimedes $F_A$`, buoc: [
    ['Xác định các lực khi vật ở trong nước', r`Vật đứng yên, chịu ba lực thẳng đứng: trọng lực $\vec P$ hướng xuống, lực kéo $\vec F$ của lực kế và lực đẩy $\vec F_A$ của nước hướng lên. $$F+F_A=P$$(1)`],
    ['Tính lực đẩy', r`$$F_A=P-F=12-8=4\dv{N}$$(2)
Lực kế giảm bao nhiêu thì nước đẩy bấy nhiêu.`],
    ['Suy thêm thể tích của vật', r`Với $\rho=1000\dv{kg/m³}$, $g=10\dv{m/s²}$: $V=\dfrac{F_A}{\rho g}=4\cdot10^{-4}\dv{m³}=0,4\dv{dm³}$ (đề không hỏi, tính để thấy con số hợp lí).`]],
    thu: r`$F+F_A=8+4=12\dv{N}=P$.`, dap: r`$F_A=4\dv{N}$`, goi: ['Trong nước vật có nhẹ đi thật không, hay có lực nào đỡ bớt?', 'Trọng lượng không đổi. Ba lực thẳng đứng phải cân bằng.'], kq: { FA: 4 },
    sai: x => `Lực kế 8 N cộng lực đẩy ${so(x, 2)} N là ${so(8 + x, 2)} N, không cân bằng với trọng lượng 12 N.`,
    nham: [[20, 'Cộng hai số chỉ. Lực đẩy là phần lực kế **giảm đi**.'], [8, 'Đó là số chỉ lực kế, tức lực kế còn phải kéo, chưa phải lực của nước.'], [.4, 'Đó là thể tích vật theo $\\text{dm}^3$. Đề hỏi lực đẩy.']] },
  ['acsimet', { che: 'luc-ke', P: 12, V: .4, rho: 1000, g: 10 }, 'Nhúng từ từ: lực kế giảm dần từ 12 N, chìm hẳn thì dừng ở 8 N.']),
tln('thang-may', r`Một cần trục nâng đều một kiện hàng khối lượng 200 kg lên cao ($g=10\dv{m/s²}$). Lực căng của dây cáp khi nâng đều là bao nhiêu Newton?`, 2000, 'N',
  { biet: [r`$m=200\dv{kg}$`, r`$g=10\dv{m/s²}$`, 'nâng đều'], tim: r`lực căng $T$ của cáp`, buoc: [
    ['Nâng đều nghĩa là gì', r`Chuyển động thẳng đều nên $a=0$, hợp lực tác dụng lên kiện hàng bằng 0.`],
    ['Viết định luật II Newton', r`Chọn chiều dương hướng lên: $$T-P=ma=0$$(1)`],
    ['Tính lực căng', r`$$T=P=mg=200\cdot10=2000\dv{N}$$(2)`]],
    thu: r`Nếu kéo nhanh dần với $a=0,5\dv{m/s²}$ thì $T=200\cdot(10+0,5)=2100\dv{N}$, lớn hơn. Nâng đều thì đúng bằng trọng lượng.`, dap: r`$T=2000\dv{N}$`, goi: ['Nâng đều thì gia tốc bằng bao nhiêu?', 'Có hai lực: lực căng hướng lên, trọng lực hướng xuống.'], kq: { T: 2000 },
    sai: x => `Lực căng ${so(x, 1)} N thì hợp lực là ${so(x - 2000, 1)} N, kiện hàng có gia tốc ${so((x - 2000) / 200, 2)} m/s², không phải nâng đều.`,
    nham: [[200, 'Đó là khối lượng tính bằng kilôgam. Lực căng tính bằng niutơn, phải nhân với $g$.'], [20, 'Chia cho $g$. Trọng lượng là $m$ nhân $g$.']] },
  ['thang-may', { che: 'hang', chieu: 'len', m: 200, V: 1, t1: 1, t2: 8, t3: 1, g: 10 }, 'Xem đoạn chạy đều: lực căng đứng yên ở một số. Lúc khởi động và lúc hãm thì khác.'])
],
tl: [
nhu('dc-tl-3', { q: VL.CAU['dc-tl-3'].q.replace(/^\*\*[^*]*\*\*\s*/, '') }),
nhu('dc-tl-7', { q: r`Khi có hỏa hoạn ở tầng cao, lính cứu hỏa dùng đệm hơi cứu nạn đặt dưới mặt đất. Giải thích vì sao đệm hơi giúp người nhảy từ tầng 3 xuống (độ cao 10 m) an toàn hơn nhiều so với tiếp đất trên nền bê tông cứng, đồng thời tính tốc độ người đó ngay trước khi chạm đệm hơi ($g=10\dv{m/s²}$).` }),
tl('moment', 'Giải thích vì sao khi đóng nắp một hộp sơn hoặc mở một cánh cửa nặng, ta luôn đặt tay ở mép ngoài xa bản lề nhất? Nếu cánh cửa rộng 0,9 m và cần moment lực tối thiểu 18 N · m để mở, lực đẩy vuông góc tối thiểu đặt tại tay nắm mép cửa là bao nhiêu?',
  { biet: [r`$d=0,9\dv{m}$`, r`$M_{min}=18\dv{N·m}$`, 'lực vuông góc với cánh cửa'], tim: r`giải thích chỗ đặt tay; lực nhỏ nhất $F_{min}$`, buoc: [
    ['Vì sao đặt tay ở mép ngoài', r`Cánh cửa quay quanh bản lề. Tác dụng làm quay đo bằng moment lực: $$M=F\cdot d$$(1)
$d$ là khoảng cách từ bản lề tới giá của lực. Muốn cửa quay thì $M$ phải đạt một giá trị nhất định, nên $d$ **càng lớn** thì $F$ **càng nhỏ**. Đặt tay ở mép ngoài cùng là lấy $d$ lớn nhất, đỡ tốn sức nhất. Nắp hộp sơn cũng vậy: nhấn hoặc bẩy ở mép xa điểm tựa.`],
    ['Tính lực tối thiểu ở mép cửa', r`$$F_{min}=\dfrac{M_{min}}{d}=\dfrac{18}{0,9}=20\dv{N}$$(2)`],
    ['So với khi đẩy gần bản lề', r`Đẩy ở chỗ cách bản lề $0,3\dv{m}$ phải dùng $\dfrac{18}{0,3}=60\dv{N}$, nặng gấp 3 lần. Đẩy ngay tại bản lề ($d=0$) thì lực lớn mấy cửa cũng không quay.`]],
    thu: r`$20\cdot0,9=18\dv{N·m}$, đúng moment cần thiết.`, dap: r`Mép ngoài cho cánh tay đòn lớn nhất nên lực nhỏ nhất; $F_{min}=20\dv{N}$`, goi: ['Cửa quay quanh đâu? Tác dụng làm quay phụ thuộc hai yếu tố nào?', 'Từ $M=Fd$, tìm $F$ khi biết $M$ và $d$.'] },
  [[.25, r`Nêu cửa quay quanh bản lề, tác dụng làm quay là moment $M=Fd$`], [.25, 'Giải thích: đặt tay xa bản lề thì cánh tay đòn lớn, lực cần nhỏ'], [.25, r`Viết đúng $F_{min}=\dfrac{M_{min}}{d}$`], [.25, r`Tính đúng $F_{min}=20\dv{N}$`]],
  ['don-bay', { che: 'cua', F: 30, d: .9, Mc: 18 }, 'Kéo tay từ mép ngoài vào gần bản lề, xem tới đâu thì cửa thôi mở. Rồi về mép ngoài và giảm lực đẩy tới mức nhỏ nhất còn mở được.'])
]
});
})();
