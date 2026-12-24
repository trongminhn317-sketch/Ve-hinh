/* Đề luyện tập số 08 */
(() => {
const { ds, tn, tln, tl } = VL.B, G = VL.giai, { nhu } = VL.K, r = VL.R, { so, tx } = VL;
VL.themDe('d08', 'Đề luyện tập số 08', {
tn: [
tn('an-toan', 'Trong quá trình làm thí nghiệm nhóm, khi phát hiện bạn cùng nhóm đấu nhầm cực âm – dương của nguồn điện một chiều vào thiết bị đo, em nên làm gì?',
  ['Im lặng để xem thiết bị có hỏng không.', 'Nhắc nhở bạn kiểm tra và ngắt nguồn để đấu lại đúng cực.', 'Tự ý rời khỏi nhóm để tránh liên đới.', 'Bật nguồn ngay rồi mới sửa sau.'], 'B',
  r`Ampe kế, vôn kế một chiều có cực $+$ và cực $-$. Đấu ngược thì dòng điện chạy ngược chiều: kim đập mạnh về phía dưới vạch 0, có thể cong kim hoặc cháy cuộn dây; linh kiện điện tử bên trong đồng hồ số cũng có thể hỏng.

Việc cần làm theo đúng thứ tự:
- báo ngay cho bạn,
- **ngắt nguồn trước**, không rút dây khi mạch còn điện,
- nối lại: dòng điện đi vào chốt $+$, đi ra chốt $-$,
- kiểm tra lại cả mạch rồi mới đóng nguồn.`,
  ['Biết sắp hỏng mà không nói thì thiết bị hỏng, có khi bạn mình bị thương.', '', 'An toàn trong phòng thí nghiệm là việc chung của cả nhóm. Bỏ đi thì lỗi vẫn còn đó.', 'Lúc bật nguồn chính là lúc thiết bị hỏng. Phải sửa xong mới bật.'],
  ['an-toan', { che: 'mach' }, 'Thử đổi dây khi mạch đang có điện rồi thử ngắt nguồn trước.']),
nhu('dc-tn-7', { pa: ['kết quả trông dài hơn.', 'phản ánh đúng độ chính xác của dụng cụ và phép đo.', 'loại bỏ hoàn toàn sai số dụng cụ.', 'thay đổi bản chất của đại lượng đo.'],
  vi: ['Viết dài hơn không làm phép đo tốt hơn. Ghi thừa chữ số là ghi những con số không tin được.', , 'Sai số dụng cụ luôn còn, nó nằm ngay trong $\\Delta A$. Làm tròn chỉ là cách viết.', 'Viết $0,8\\dv{s}$ hay $0,80\\dv{s}$ vẫn là thời gian đó, chỉ khác mức tin cậy.'] }),
nhu('dc-tn-16', { q: 'Tại sao khi trời có sương mù dày đặc làm tầm nhìn giảm xuống chỉ còn 20 m, cảnh sát giao thông khuyến cáo các xe phải giảm tốc độ xuống rất thấp?',
  pa: ['Để giảm lực đẩy Archimedes của không khí.', 'Để quãng đường phản ứng và quãng đường phanh nhỏ hơn tầm nhìn, kịp xử lí khi có vật cản.', 'Vì sương mù làm tăng khối lượng của xe.', 'Vì sương mù làm tăng lực kéo động cơ.'],
  vi: ['Lực đẩy của không khí lên ô tô chỉ vài chục đến một trăm niutơn, không phụ thuộc tốc độ và chẳng gây nguy hiểm gì.', , 'Sương mù là những giọt nước li ti. Chúng không làm xe nặng thêm đáng kể.', 'Lực kéo do chân ga quyết định, không phải do sương.'] }),
tn('newton1', 'Khi vẩy mạnh tay để làm khô nước bám trên tay sau khi rửa, các giọt nước bắn ra ngoài là ứng dụng trực tiếp của',
  ['lực đẩy Archimedes.', 'quán tính của các giọt nước.', 'lực ma sát trượt.', 'moment ngẫu lực.'], 'B',
  r`Tay vung xuống, nước bám trên tay cũng chuyển động theo. Khi tay **dừng đột ngột**, giọt nước theo quán tính vẫn giữ vận tốc cũ và tiếp tục đi.

Muốn giọt nước dừng lại cùng tay thì phải có lực giữ $$F=m|a|$$(1)
Vẩy càng mạnh, $|a|$ càng lớn thì lực cần càng lớn. Lực bám của nước với da nhỏ, không đủ, nên giọt nước rời tay bay đi. Tay từ $4\dv{m/s}$ dừng trong $0,02\dv{s}$ có $|a|=200\dv{m/s²}$, gấp 20 lần $g$: lực bám phải lớn gấp 20 lần trọng lượng giọt nước mới giữ được.`,
  ['Giọt nước ở trong không khí, lực đẩy Archimedes của không khí nhỏ hơn trọng lượng của nó cỡ 800 lần.', '', 'Ma sát và lực bám với da giữ giọt nước **lại**, chống lại việc bắn ra.', 'Moment ngẫu lực làm vật quay, như vặn vòi nước. Ở đây không có vật nào cần quay.'],
  ['quan-tinh', { che: 'ao' }, 'Tăng dần tốc độ giũ áo rồi đếm số giọt văng ra.']),
tn('cong-van-toc', 'Một người đi thang cuốn từ tầng trệt lên tầng 2 trong siêu thị. Nếu người đó đứng yên trên bậc thang thì người đó đang đứng yên so với vật làm mốc nào?',
  ['Sàn nhà tầng trệt.', 'Bậc thang cuốn mà người đó đang đứng.', 'Quầy thu ngân cố định.', 'Cửa ra vào siêu thị.'], 'B',
  r`Đứng yên hay chuyển động phải nói rõ **so với vật nào**: vị trí so với vật mốc không đổi thì đứng yên.
- So với bậc thang: chân đặt nguyên một chỗ, vị trí không đổi, nên **đứng yên**.
- So với sàn, quầy thu ngân, cửa ra vào (đều gắn với mặt đất): người lên cao dần, vị trí thay đổi, nên **chuyển động**.

Viết bằng công thức cộng vận tốc: $$\vec v_{\text{người/đất}}=\vec v_{\text{người/thang}}+\vec v_{\text{thang/đất}}$$(1)
$v_{\text{người/thang}}=0$ nên $v_{\text{người/đất}}=v_{\text{thang/đất}}$, thường khoảng $0,5\dv{m/s}$.`,
  ['Người đang lên cao dần so với sàn tầng trệt nên không đứng yên so với nó.', '', 'Quầy thu ngân gắn với mặt đất. So với quầy, người đang đi lên cùng thang.', 'Cửa ra vào cũng gắn với mặt đất. Người càng lúc càng xa cửa.'],
  ['tuong-doi', { che: 'cuon', a: 0, b: .5, nhin: 'dat' }, 'Đổi vật mốc từ mặt đất sang bậc thang: người đứng yên, còn cả siêu thị trôi xuống.']),
tn('do-thi-vt', 'Quan sát đồ thị $v-t$ của một thang máy đi từ tầng 1 lên tầng 10: giai đoạn giữa đồ thị là một đoạn thẳng nằm ngang song song trục $Ot$. Giai đoạn đó thang máy đang',
  ['đứng yên tại một tầng.', 'chuyển động thẳng đều đi lên.', 'chuyển động nhanh dần đều.', 'rơi tự do.'], 'B',
  r`Trục đứng của đồ thị là **vận tốc**. Đoạn nằm ngang nghĩa là $v$ không đổi: $$a=\dfrac{\Delta v}{\Delta t}=0$$(1)
Đoạn đó nằm **trên** trục $Ot$ nên $v>0$: thang đi lên với tốc độ không đổi, tức chuyển động thẳng đều.

Đừng nhầm với đồ thị $d-t$: ở đó đoạn nằm ngang mới là đứng yên. Ví dụ thang chạy $2,5\dv{m/s}$ trong $10\dv{s}$ thì đoạn giữa đi được $2,5\cdot10=25\dv{m}$, bằng diện tích phần dưới đoạn đó.`,
  ['Đứng yên thì $v=0$, đường đồ thị nằm trùng với trục $Ot$. Nằm ngang nghĩa là đứng yên chỉ đúng với đồ thị $d-t$.', '', 'Nhanh dần đều thì $v$ tăng, đồ thị phải là đoạn thẳng đi lên.', 'Rơi tự do có $a=g$, vận tốc đổi $9,8\\dv{m/s}$ mỗi giây, đồ thị rất dốc.'],
  ['thang-may', { che: 'nguoi', chieu: 'len', m: 60, V: 2.5, t1: 2, t2: 10, t3: 2, g: 10 }, 'Khi đồ thị nằm ngang, cân chỉ đúng trọng lượng thật vì thang chạy đều.']),
tn('newton1', 'Khi giũ mạnh một tấm thảm bụi, bụi bẩn tách ra khỏi thảm và bay ra ngoài. Giải thích nào đúng về mặt vật lí?',
  ['Bụi bị lực hút Trái Đất đẩy ra.', 'Khi thảm dừng lại hoặc đổi hướng đột ngột, hạt bụi tiếp tục giữ trạng thái chuyển động cũ do quán tính.', 'Lực ma sát giữa bụi và thảm tăng lên đột ngột.', 'Không khí hút bụi ra khỏi thảm.'], 'B',
  r`Có hai kiểu giũ, cả hai đều nhờ **quán tính** (định luật I Newton):
- Giật thảm đang đứng yên: thảm vọt đi, hạt bụi có xu hướng giữ trạng thái đứng yên nên bị bỏ lại.
- Thảm đang vung mà dừng hay đổi hướng: hạt bụi giữ vận tốc cũ, tiếp tục bay đi.

Lực bám của sợi thảm lên hạt bụi có hạn. Khi gia tốc của thảm lớn tới mức lực cần giữ $F=ma$ vượt lực bám thì bụi rời ra. Giũ nhẹ thì $a$ nhỏ, bụi vẫn bám.`,
  ['Trái Đất **hút** bụi xuống chứ không đẩy ra. Trọng lực vẫn có khi thảm nằm yên mà bụi đâu có rời.', '', 'Ma sát tăng thì bụi càng bám chắc vào thảm.', 'Không khí không hút. Nó cản hạt bụi, sau đó làm bụi bay lơ lửng.'],
  ['quan-tinh', { che: 'ao' }, 'Áo ướt cũng như tấm thảm bụi: giũ nhẹ thì hạt còn bám, giũ mạnh thì hạt văng ra.']),
nhu('dc-tn-31', { pa: ['giảm trọng lượng của ô tô.', 'tăng lực ma sát nghỉ giữa lốp xe và mặt đường giúp xe tiến lên.', 'giảm diện tích tiếp xúc.', 'triệt tiêu phản lực mặt đường.'],
  vi: ['Kê ván xuống dưới bánh không làm ô tô nhẹ đi.', , 'Lực ma sát không phụ thuộc diện tích tiếp xúc. Kê ván còn làm bánh tì lên chỗ cứng, đỡ lún hơn.', 'Phản lực của mặt đường đỡ cả chiếc xe, không thể triệt tiêu. Mất phản lực thì cũng mất luôn ma sát.'] }),
tn('luc-can', 'Một quả bóng đá và một hòn đá có cùng kích thước nhưng hòn đá nặng hơn nhiều. Khi thả từ cùng độ cao trong không khí, hòn đá chạm đất trước vì',
  ['gia tốc trọng trường tác dụng lên hòn đá lớn hơn.', 'tỉ số giữa lực cản không khí và trọng lượng của hòn đá nhỏ hơn nhiều so với quả bóng.', 'quả bóng không chịu tác dụng của trọng lực.', 'hòn đá không chịu lực cản không khí.'], 'B',
  { biet: ['hai vật cùng kích thước, thả từ cùng độ cao trong không khí', r`$m_{\text{đá}}\gg m_{\text{bóng}}$`], tim: 'vì sao hòn đá chạm đất trước', buoc: [
    ['Viết gia tốc khi rơi có lực cản', r`$$a=\dfrac{P-F_c}{m}=g\left(1-\dfrac{F_c}{P}\right)$$(1)
Gia tốc chỉ phụ thuộc **tỉ số** $\dfrac{F_c}{P}$.`],
    ['So sánh lực cản', r`Cùng hình dạng, cùng kích thước nên ở cùng tốc độ hai vật chịu lực cản **bằng nhau**. Với quả bóng bán kính $11\dv{cm}$ rơi $10\dv{m/s}$: $F_c\approx1,1\dv{N}$.`],
    ['So sánh tỉ số', r`Bóng $0,43\dv{kg}$ có $P\approx4,2\dv{N}$: $\dfrac{F_c}{P}\approx26\%$, $a\approx7,3\dv{m/s²}$.
Đá cùng cỡ khoảng $14\dv{kg}$ có $P\approx137\dv{N}$: $\dfrac{F_c}{P}\approx0,8\%$, $a\approx9,7\dv{m/s²}$.`],
    ['Kết luận', 'Tỉ số của hòn đá nhỏ hơn nhiều nên gia tốc của nó gần bằng $g$ và chạm đất trước. Trong chân không $F_c=0$, hai vật rơi như nhau.']],
    dap: 'Vì tỉ số lực cản trên trọng lượng của hòn đá nhỏ hơn nhiều', goi: ['Cùng kích thước, cùng tốc độ thì lực cản hai vật thế nào?', 'Lực cản như nhau nhưng tác dụng lên vật nặng và vật nhẹ có như nhau không?'] },
  ['$g$ như nhau với mọi vật ở cùng một nơi, khoảng $9,8\\dv{m/s²}$.', '', 'Quả bóng có khối lượng nên vẫn chịu trọng lực. Chính trọng lực làm nó rơi.', 'Hòn đá vẫn chịu lực cản, ở cùng tốc độ còn bằng đúng quả bóng. Chỉ là lực đó quá nhỏ so với trọng lượng của nó.'],
  ['roi', { a: 'hd', b: 'bd', kk: true, h: 30 }, 'Hai vật to bằng nhau. Thả từ 30 m để thấy rõ, rồi tắt “Có không khí” và thả lại.']),
tn('moment', 'Tại sao khi sử dụng kìm cắt dây thép, phần lưỡi cắt luôn được thiết kế rất ngắn và nằm gần trục xoay, trong khi phần tay cầm lại dài hơn nhiều?',
  ['Để kìm nhẹ hơn khi cầm.', 'Để tạo lợi thế về cánh tay đòn, giúp lực tác dụng lên dây thép lớn hơn nhiều lần lực bóp tay.', 'Để giảm ma sát tại trục xoay.', 'Để tăng tốc độ cắt.'], 'B',
  r`Mỗi nửa kìm là một đòn bẩy có trục quay ở đinh tán. Hai moment bằng nhau: $$F_{\text{tay}}\cdot d_{\text{tay}}=F_{\text{cắt}}\cdot d_{\text{cắt}}\Rightarrow F_{\text{cắt}}=F_{\text{tay}}\,\dfrac{d_{\text{tay}}}{d_{\text{cắt}}}$$(1)
Tay cầm dài ($d_{\text{tay}}$ lớn), lưỡi cắt ngắn ($d_{\text{cắt}}$ nhỏ) thì tỉ số rất lớn. Ví dụ tay cách trục $14\dv{cm}$, dây thép cách trục $1,5\dv{cm}$, bóp $80\dv{N}$: $$F_{\text{cắt}}=80\cdot\dfrac{14}{1,5}\approx747\dv{N}$$(2)
Lớn gấp hơn 9 lần lực bóp tay. Kéo cắt giấy thì ngược lại: lưỡi dài vì giấy mềm, cần cắt nhanh chứ không cần lực lớn.`,
  ['Tay cầm dài làm kìm nặng hơn chứ không nhẹ đi.', '', 'Ma sát ở trục muốn giảm thì tra dầu. Lực ở trục còn lớn hơn khi lợi lực nhiều.', 'Lợi lực thì thiệt đường đi: lưỡi cắt di chuyển ít và chậm hơn tay.'],
  ['don-bay', { che: 'keo', dc: 'kim', dv_: 1.5, F: 80 }, 'Kéo dây thép ra xa trục và xem lực cắt tụt xuống.']),
tn('acsimet', 'Khi bơi dưới nước, người mới tập bơi thường đeo phao bơi bằng xốp quanh người nhằm mục đích',
  ['tăng trọng lượng riêng trung bình của cơ thể.', 'tăng thể tích chiếm chỗ trong nước để tăng lực đẩy Archimedes giúp người nổi dễ dàng.', 'giảm lực cản của nước.', 'tăng lực ma sát với nước.'], 'B',
  r`Lực đẩy Archimedes tỉ lệ với thể tích chìm: $$F_A=\rho gV$$(1)
Phao xốp thêm nhiều thể tích mà gần như không thêm trọng lượng. Người $60\dv{kg}$ có thể tích khoảng $59\dv{dm³}$, đeo phao $8\dv{dm³}$ nặng $0,2\dv{kg}$. Khi cả người và phao chìm hết ($g=10\dv{m/s²}$):
- không phao: $F_A=1000\cdot10\cdot0,059=590\dv{N}$, nhỏ hơn $P=600\dv{N}$: chìm từ từ,
- có phao: $F_A=1000\cdot10\cdot0,067=670\dv{N}$, lớn hơn $P=602\dv{N}$: nổi.

Nói cách khác, phao làm khối lượng riêng **trung bình** giảm từ $\dfrac{60}{0,059}\approx1017$ xuống $\dfrac{60,2}{0,067}\approx899\dv{kg/m³}$, nhỏ hơn nước.`,
  ['Ngược lại: phao xốp rất nhẹ so với thể tích nên trọng lượng riêng trung bình **giảm**. Nếu tăng thì người càng dễ chìm.', '', 'Phao làm người cồng kềnh hơn, lực cản của nước còn tăng lên. Bơi nhanh thì không ai đeo phao.', 'Lực cản của nước không giữ người nổi: đứng yên trong nước nó bằng 0.'],
  ['acsimet', { che: 'tha', vat: 'nguoi' }, 'Thả “Người không phao” rồi đổi sang “Người đeo phao”.']),
tn('moment', 'Để giữ một chiếc thang dựa vào tường không bị trượt chân thang trên sàn, người ta thường lót miếng cao su ở chân thang hoặc giữ góc nghiêng hợp lí nhằm',
  ['tăng lực ma sát nghỉ ở chân thang và giữ cân bằng moment lực.', 'giảm trọng lượng của người leo thang.', 'làm cho tường đẩy thang mạnh hơn.', 'giảm cánh tay đòn của trọng lực.'], 'A',
  { biet: ['thang dài $l$, nghiêng góc $\\alpha$ với sàn, tường trơn', 'người và thang nặng $P$, trọng tâm chung cách chân thang một đoạn $x$ dọc thang'], tim: 'điều kiện để chân thang không trượt', buoc: [
    ['Các lực tác dụng lên thang', r`Trọng lực $P$ hướng xuống, sàn đỡ $N=P$ hướng lên, tường đẩy thang ra phía ngoài lực $T$, ma sát nghỉ $F_{ms}$ của sàn giữ chân thang hướng vào tường. Cân bằng theo phương ngang: $$F_{ms}=T$$(1)`],
    ['Cân bằng moment quanh chân thang', r`$$T\cdot l\sin\alpha=P\cdot x\cos\alpha\Rightarrow T=P\,\dfrac{x}{l}\cdot\dfrac{1}{\tan\alpha}$$(2)
Thang càng thoải ($\alpha$ nhỏ) thì tường đẩy càng mạnh.`],
    ['Điều kiện không trượt', r`$$F_{ms}\le\mu_nN\Rightarrow\dfrac{x}{l}\cdot\dfrac{1}{\tan\alpha}\le\mu_n$$(3)
Có hai cách giữ an toàn: tăng $\mu_n$ (lót cao su) hoặc tăng $\alpha$ (dựng thang dốc hơn).`],
    ['Thử số', r`Người leo tới đỉnh ($x\approx l$): với $\alpha=65^\circ$ cần $\mu_n\ge\dfrac{1}{\tan65^\circ}\approx0,47$; với $\alpha=45^\circ$ cần $\mu_n\ge1$. Vì vậy thợ thường dựng thang khoảng $75^\circ$.`]],
    dap: 'Tăng ma sát nghỉ ở chân thang và giữ cân bằng moment lực', goi: ['Chân thang trượt ra ngoài thì lực nào chống lại?', 'Góc nghiêng ảnh hưởng đến cánh tay đòn của những lực nào?'] },
  ['', 'Trọng lượng người không đổi dù thang dựng thế nào.', 'Tường đẩy càng mạnh thì chân thang càng dễ trượt ra. Dựng thang dốc là để tường đẩy **nhẹ** đi.', 'Dựng dốc hơn có làm cánh tay đòn của trọng lực ngắn lại, nhưng lót cao su thì không. Mục đích chung của cả hai cách là giữ chân thang không trượt và thang cân bằng.'],
  ['thang-dua', { goc: 65, mu: .4, m: 60, nguoi: .1 }, 'Cho người leo dần lên và xem lúc nào chân thang trượt. Rồi tăng hệ số ma sát.'])
],
ds: [
ds('moment', 'Một học sinh thực hành xác định độ cứng và cân bằng của thước mét đồng chất dài 100 cm đặt thăng bằng trên một điểm tựa tại vạch 50 cm. Học sinh treo quả nặng 2 N tại vạch 20 cm.', [
  ['Khi chưa treo vật, thước cân bằng tại vạch 50 cm chứng tỏ trọng tâm của thước nằm ở chính giữa thước.', true, r`Thước chỉ chịu trọng lực đặt ở trọng tâm và lực đỡ ở điểm tựa. Muốn đứng cân bằng thì moment của trọng lực đối với điểm tựa bằng 0, tức trọng tâm phải nằm ngay trên điểm tựa: vạch $50\dv{cm}$. Thước đồng chất nên trọng tâm đúng là ở giữa.`],
  ['Cánh tay đòn của quả nặng 2 N đối với điểm tựa là 20 cm.', false, r`Cánh tay đòn là khoảng cách tới **điểm tựa**, không phải số ghi trên thước: $$d_1=50-20=30\dv{cm}$$(1)`],
  ['Để thước cân bằng trở lại, nếu dùng quả nặng 3 N thì phải treo tại vạch 70 cm.', true, r`$$P_1d_1=P_2d_2\Rightarrow d_2=\dfrac{2\cdot30}{3}=20\dv{cm}$$(2)
Treo ở phía bên kia điểm tựa: vạch $50+20=70\dv{cm}$.`],
  ['Nếu dịch chuyển điểm tựa về gần đầu có vật nặng hơn thì cánh tay đòn của vật đó tăng lên.', false, r`Điểm tựa lại gần vật thì khoảng cách từ vật tới điểm tựa **giảm**, cánh tay đòn của vật đó giảm. Vì vậy khi gánh lệch, vai phải dịch về phía thúng nặng.`]
], ['don-bay', { che: 'thuoc', P1: 2, x1: 20, P2: 3, x2: 85, tua: 50 }, 'Kéo quả 3 N tới khi thước nằm ngang. Sau đó kéo điểm tựa và xem các cánh tay đòn đổi thế nào.']),
ds('do-thi-dt', 'Khi phân tích chuyển động của hai xe trên cùng một tuyến đường qua đồ thị $d-t$ như hình vẽ:', [
  ['Lúc $t=0$, xe B xuất phát ở phía trước xe A một khoảng 20 km.', true, r`Tại $t=0$ đọc trên trục $d$: $d_A=0$, $d_B=20\dv{km}$. Xe B ở phía trước xe A $20\dv{km}$.`],
  ['Tốc độ của xe A lớn hơn tốc độ của xe B.', true, r`Tốc độ là độ dốc: $$v_A=\dfrac{40-0}{1-0}=40\dv{km/h},\qquad v_B=\dfrac{40-20}{1-0}=20\dv{km/h}$$(1)`],
  ['Sau 1 giờ, hai xe gặp nhau tại vị trí cách gốc tọa độ 40 km.', true, r`Hai đường cắt nhau tại $t=1\dv{h}$, $d=40\dv{km}$. Kiểm tra bằng phương trình: $40t=20+20t\Rightarrow t=1\dv{h}$, $d=40\dv{km}$.`],
  ['Sau thời điểm gặp nhau ($t>1$ h), xe B vẫn tiếp tục vượt lên trước xe A.', false, r`Sau $1\dv{h}$ đường của A nằm **trên** đường của B, tức A ở phía trước. Ví dụ lúc $t=1,5\dv{h}$: $d_A=60\dv{km}$, $d_B=50\dv{km}$, A hơn B $10\dv{km}$.`]
], ['hai-xe', { v1: 40, v2: 20, d0: 20 }, 'Hai đường của đề đã vẽ sẵn. Kéo đầu đường để đổi tốc độ và xem chỗ gặp nhau.'],
  { hinh: [{ x: 't (h)', y: 'd (km)', xt: [1], yt: [20, 40], dg: [{ p: [[0, 0], [1.5, 60]], m: 'q-v', ten: 'Xe A' }, { p: [[0, 20], [1.5, 50]], m: 'q-f', dut: true, ten: 'Xe B' }], net: [[1, 40]], ten: '' }] })
],
tln: [
nhu('dc-tln-1', { q: 'Một nhóm đo đường kính ngoài của ống nghiệm bằng thước kẹp được giá trị trung bình 15,24 mm và sai số tuyệt đối 0,05 mm. Sai số tỉ đối của phép đo là bao nhiêu phần trăm (làm tròn đến 2 chữ số thập phân)?' }),
nhu('dc-tln-3', { q: 'Một người lái xe chạy đều với tốc độ 54 km/h. Khi thấy vật cản, người đó mất 0,4 s phản ứng trước khi đạp phanh. Trong thời gian phản ứng, xe đã đi thêm bao nhiêu mét?' }),
nhu('dc-tln-5', { q: r`Một kiện hàng nặng 50 kg đặt trên sàn kho phẳng có hệ số ma sát nghỉ cực đại $\mu_n=0,3$ ($g=10\dv{m/s²}$). Cần tác dụng lực đẩy ngang tối thiểu lớn hơn bao nhiêu Newton để làm kiện hàng bắt đầu trượt?` }),
tln('moment', 'Một người dùng xà beng dài 1,2 m để bẩy một tảng đá. Điểm tựa đặt cách đầu tiếp xúc với tảng đá 0,2 m. Nếu người đó ấn đầu kia một lực 200 N vuông góc với xà beng thì lực nâng tác dụng lên tảng đá bằng bao nhiêu Newton?', 1000, 'N',
  { biet: [r`$L=1,2\dv{m}$`, r`$d_2=0,2\dv{m}$ (điểm tựa tới tảng đá)`, r`$F_1=200\dv{N}$`], tim: r`lực nâng $F_2$ lên tảng đá`, buoc: [
    ['Tìm cánh tay đòn của lực tay', r`Điểm tựa nằm giữa hai lực nên $$d_1=L-d_2=1,2-0,2=1,0\dv{m}$$(1)`],
    ['Viết quy tắc moment với trục quay ở điểm tựa', r`$$F_1d_1=F_2d_2$$(2)`],
    ['Tính lực nâng', r`$$F_2=F_1\,\dfrac{d_1}{d_2}=200\cdot\dfrac{1,0}{0,2}=1000\dv{N}$$(3)`]],
    thu: r`Hai moment: $200\cdot1,0=200\dv{N·m}$ và $1000\cdot0,2=200\dv{N·m}$, bằng nhau. Cánh tay đòn dài gấp 5 lần thì lực lợi gấp 5 lần.`, dap: r`$F_2=1000\dv{N}$`, goi: ['Trục quay ở điểm tựa. Từ điểm tựa tới tay dài bao nhiêu mét?', 'Hai moment quanh điểm tựa bằng nhau.'], kq: { F: 1000 },
    sai: x => `Lực ${so(x, 1)} N đặt cách điểm tựa 0,2 m có moment ${so(x * .2, 1)} N·m, trong khi tay tạo moment 200·1,0 = 200 N·m.`,
    nham: [[1200, r`Lấy cánh tay đòn của tay là cả chiều dài $1,2\dv{m}$. Phải đo từ điểm tựa: $1,2-0,2=1,0\dv{m}$.`], [40, 'Lật ngược tỉ số hai cánh tay đòn. Vật ở gần điểm tựa hơn thì nhận lực lớn hơn.'], [200, 'Đó là lực của tay. Cánh tay đòn hai bên khác nhau nên hai lực khác nhau.']] },
  ['don-bay', { che: 'xabeng', F: 200, L: 1.2, d1: .2, P: 900 }, 'Tảng đá nặng 900 N. Xem xà beng có bẩy nổi không, rồi dời điểm tựa ra xa đá thử.'])
],
tl: [
nhu('dc-tl-1', { q: 'Trong bài thực hành đo tốc độ bằng đồng hồ bấm giây, một học sinh đo 4 lần được: 1,20 s; 1,24 s; 1,18 s; 1,55 s. Em hãy nhận xét về số liệu lần đo thứ 4, đề xuất cách xử lí hợp lí và tính giá trị trung bình tin cậy nhất.' }),
tl('newton1', 'Giải thích hiện tượng vật lí xảy ra đối với đầu của người ngồi trên ô tô khi xe bị một xe khác đâm mạnh từ phía sau, từ đó nêu vai trò thiết thực của tựa đầu ghế ô tô và thói quen thắt dây an toàn.',
  { tim: 'giải thích hiện tượng; vai trò của tựa đầu và dây an toàn', buoc: [
    ['Chuyện gì xảy ra với xe và thân người', r`Xe bị đâm từ phía sau nên nhận lực hướng về phía trước và tăng tốc đột ngột. Lưng ghế đẩy thân người đi theo xe.`],
    ['Chuyện gì xảy ra với đầu', r`Đầu nối với thân bằng cổ mềm. Khi thân bị đẩy tới, đầu theo **quán tính** (định luật I Newton) vẫn giữ trạng thái chuyển động cũ, tức là bị bỏ lại phía sau so với thân. Nhìn trong xe, đầu ngật mạnh **ra sau**, cổ bị kéo căng và gập quá mức, có thể gãy đốt sống cổ. Sau đó đầu lại bị kéo bật về phía trước.`],
    ['Ước lượng bằng số', r`Xe đang đỗ bị húc vọt lên $5\dv{m/s}$ trong $0,1\dv{s}$: $$a=\dfrac{\Delta v}{\Delta t}=\dfrac{5}{0,1}=50\dv{m/s²}$$(1)
Đầu nặng khoảng $5\dv{kg}$, muốn đi cùng thân cần lực $$F=ma=5\cdot50=250\dv{N}$$(2)
gấp 5 lần trọng lượng của đầu. Không có tựa đầu thì chính cổ phải chịu toàn bộ lực này.`],
    ['Vai trò của tựa đầu', r`Tựa đầu đỡ ngay sau gáy, đẩy đầu đi tới **cùng lúc** với thân, cổ không phải kéo. Tựa phải chỉnh cao ngang giữa đầu và sát gáy mới có tác dụng.`],
    ['Vai trò của dây an toàn', r`Sau cú đâm, xe thường lao tới đâm tiếp xe trước hoặc phanh gấp. Người theo quán tính lao về phía trước, dây đai giữ thân lại với ghế, không đập vào vô lăng, kính. Dây đai còn giữ người sát lưng ghế để tựa đầu đỡ đúng chỗ. Vì vậy cần thắt dây ở mọi ghế, mọi chuyến đi.`]],
    dap: 'Đầu ngật ra sau do quán tính. Tựa đầu đẩy đầu đi cùng thân, dây đai giữ người khi xe dừng đột ngột', goi: ['Khi bị húc từ phía sau, xe và ghế chuyển động về phía nào?', 'Đầu có được ghế đẩy trực tiếp không? Vậy nó giữ trạng thái gì?'] },
  [[.25, 'Nêu xe và ghế bị đẩy vọt tới, thân người đi theo'], [.25, 'Nêu đầu giữ vận tốc cũ do quán tính nên ngật ra sau so với thân, dễ chấn thương cổ'], [.25, 'Vai trò tựa đầu: đỡ đầu, đẩy đầu chuyển động cùng thân'], [.25, 'Vai trò dây an toàn: giữ người không lao về phía trước khi xe dừng đột ngột']],
  ['quan-tinh', { che: 'sau', tua: false, v: 50 }, 'Chạy khi không có tựa đầu, xem góc gập của cổ, rồi bật tựa đầu lên.']),
nhu('dc-tl-5', { q: r`Một vòi nước chữa cháy phun nước nằm ngang từ độ cao $h=5\dv{m}$ với tốc độ $v_0=16\dv{m/s}$ để dập đám cháy ở chân tường một tòa nhà ($g=10\dv{m/s²}$). Hỏi xe cứu hỏa cần đỗ cách chân tường tối đa bao nhiêu mét để tia nước tới được chân tường?`,
  giai: { ...G('nem-ngang', { h: 5, v0: 16, g: 10 }), tim: 'khoảng cách xa nhất từ xe đến chân tường', buoc: [
    ['Phân tích chuyển động', r`Mỗi giọt nước rời vòi theo phương ngang rồi chuyển động như vật ném ngang (bỏ qua lực cản): đi ngang đều với $v_0=16\dv{m/s}$, đồng thời rơi tự do.`],
    ['Tính thời gian rơi', r`$$h=\tfrac12gt^2\Rightarrow t=\sqrt{\dfrac{2h}{g}}=\sqrt{\dfrac{2\cdot5}{10}}=1\dv{s}$$(1)`],
    ['Tính tầm xa của tia nước', r`$$L=v_0t=16\cdot1=16\dv{m}$$(2)`],
    ['Kết luận', r`Đỗ cách tường $16\dv{m}$ thì tia nước chạm đất đúng chân tường. Đỗ xa hơn thì nước rơi trước tường; đỗ gần hơn thì nước đập vào tường ở trên cao. Vậy khoảng cách tối đa là $16\dv{m}$.`]],
    dap: r`$L_{max}=16\dv{m}$` },
  thang: [[.25, 'Nêu giọt nước chuyển động như vật ném ngang'], [.25, r`Tính đúng thời gian rơi $t=1\dv{s}$`], [.25, r`Viết đúng $L=v_0t$`], [.25, r`Tính đúng $L=16\dv{m}$ và kết luận khoảng cách tối đa`]],
  sim: ['tha-hang', { che: 'voi', v0: 16, h: 5, cach: 12, gio: 0, g: 10 }, 'Lùi xe ra dần tới khi tia nước chạm đúng chân đám cháy.'] })
]
});
})();
