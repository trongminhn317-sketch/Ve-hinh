/* Lý thuyết ba chương theo phần A của đề cương.
   than: chữ | { ct: [[công thức, giải thích]] } | { bang: [[đầu cột], [hàng]...] } | { vd: [đề, lời giải] } | { bay: chữ } | { sim: [mô phỏng, thông số, nên xem gì] } */
(() => {
const r = VL.R;
VL.LY = [
{ so: 1, ten: 'Mở đầu', gon: 'Vật lí nghiên cứu gì, làm thí nghiệm an toàn, đo và tính sai số', bai: [
{ id: 'doi-tuong', ten: 'Vật lí nghiên cứu gì, bằng cách nào', dang: ['phep-do'], than: [
r`**Đối tượng** của Vật lí là các dạng vận động của vật chất và năng lượng. Mục tiêu là tìm ra quy luật chung, rồi dùng quy luật đó để giải thích và dự đoán.`,
r`Có hai phương pháp, bổ sung cho nhau:`,
{ bang: [['', 'Phương pháp thực nghiệm', 'Phương pháp lí thuyết'], ['Cách làm', 'Làm thí nghiệm, đo đạc để kiểm tra một dự đoán', 'Dùng toán học suy luận từ những điều đã biết ra kết luận mới'], ['Ví dụ', 'Galilei cho bi lăn trên máng nghiêng, đo quãng đường và thời gian', 'Tính ra vị trí Sao Hải Vương từ độ lệch quỹ đạo của Sao Thiên Vương, sau đó mới nhìn thấy nó'], ['Điều quyết định', 'Kết quả thí nghiệm', 'Vẫn phải được thí nghiệm hoặc quan sát xác nhận']] },
r`Các bước của phương pháp thực nghiệm:
- Xác định vấn đề cần tìm hiểu.
- Quan sát, thu thập thông tin.
- Đưa ra dự đoán.
- Làm thí nghiệm kiểm tra dự đoán.
- Kết luận. Nếu dự đoán sai thì quay lại sửa dự đoán.`,
{ vd: ['Bạn dự đoán lực ma sát trượt không phụ thuộc diện tích tiếp xúc. Kiểm tra bằng phương pháp nào, làm thế nào?', r`Dùng phương pháp **thực nghiệm**: kéo đều cùng một khối gỗ khi đặt mặt lớn rồi mặt nhỏ xuống bàn, đọc lực kế. Hai số bằng nhau (trong phạm vi sai số) thì dự đoán đúng.`] },
{ sim: ['ma-sat', { che: 'luc-ke', m: .5, mt: .3, mn: .36 }, 'Tự làm thí nghiệm vừa nêu: kéo đều, đọc lực kế, lật khối gỗ rồi kéo lại.'] }
] },
{ id: 'an-toan', ten: 'An toàn trong phòng thực hành', dang: ['an-toan'], than: [
r`Nhận loại biển bằng **hình dạng và màu**, chưa cần đọc chữ:`,
{ bang: [['Hình dạng, màu', 'Ý nghĩa', 'Ví dụ'], ['Tam giác vàng, viền đen', 'Cảnh báo nguy hiểm', 'Điện cao áp, chất độc, phóng xạ, laser'], ['Tròn trắng, viền đỏ gạch chéo', 'Cấm làm', 'Cấm lửa, cấm vào, cấm uống'], ['Tròn xanh dương, hình trắng', 'Bắt buộc làm', 'Đeo kính, đeo găng, mặc áo bảo hộ'], ['Vuông xanh lá, hình trắng', 'Chỉ dẫn an toàn', 'Lối thoát hiểm, tủ thuốc'], ['Vuông đỏ, hình trắng', 'Thiết bị chữa cháy', 'Bình chữa cháy, vòi nước']] },
r`**Điện.** Kiểm tra sơ đồ và điện áp nguồn trước khi đóng công tắc. Muốn sửa mạch thì ngắt nguồn trước. Tay ướt không chạm vào thiết bị điện.`,
r`**Cháy do chập điện.** Ngắt cầu dao tổng trước, sau đó dùng bình CO₂ hoặc bình bột. Không dùng nước khi chưa ngắt điện, vì nước dẫn điện.`,
r`**Nhiệt và chất dễ cháy.** Để xa ngọn lửa, đậy kín nắp. Cầm vật nóng bằng kẹp hoặc găng tay.`,
r`**Laser.** Không nhìn thẳng vào tia, không để tia phản xạ vào mắt ai. Tia laser hội tụ thành một điểm trên võng mạc nên rất dễ gây hỏng mắt.`,
r`**Phóng xạ.** Ba cách giảm liều: đứng xa nguồn, ở gần nguồn thời gian ngắn, dùng tấm chắn (chì).`,
r`**Làm xong.** Ngắt nguồn, cất dụng cụ đúng chỗ, lau bàn, giữ lại toàn bộ số liệu.`,
{ sim: ['an-toan', { che: 'bien' }, 'Ghép biển báo với ý nghĩa. Chuyển sang các cảnh khác để xử lí chạy điện, laser, hoá chất.'] }
] },
{ id: 'don-vi', ten: 'Đơn vị đo', dang: ['phep-do'], than: [
r`Hệ SI có **7 đơn vị cơ bản**:`,
{ bang: [['Đại lượng', 'Đơn vị', 'Kí hiệu'], ['Chiều dài', 'mét', 'm'], ['Khối lượng', 'kilôgam', 'kg'], ['Thời gian', 'giây', 's'], ['Cường độ dòng điện', 'ampe', 'A'], ['Nhiệt độ', 'kelvin', 'K'], ['Lượng chất', 'mol', 'mol'], ['Cường độ sáng', 'candela', 'cd']] },
r`Các đơn vị khác là **đơn vị dẫn xuất**, ghép từ 7 đơn vị trên theo công thức. Ví dụ từ $F=ma$: $$1\dv{N}=1\dv{kg}\cdot1\dv{m/s²}=1\dv{kg·m/s²}$$`,
{ ct: [[r`1\,\text{m/s}=3{,}6\,\text{km/h}`, r`Đổi m/s ra km/h thì **nhân** $3,6$; đổi km/h ra m/s thì **chia** $3,6$.`], [r`1\,\text{kN}=10^3\,\text{N},\quad 1\,\text{mm}=10^{-3}\,\text{m}`, r`Tiền tố: mega M $10^6$, kilô k $10^3$, đêxi d $10^{-1}$, xenti c $10^{-2}$, mili m $10^{-3}$, micrô µ $10^{-6}$.`], [r`1\,\text{dm}^3=1\,\text{lít}=10^{-3}\,\text{m}^3`, r`Đơn vị thể tích lập phương lên: $1\dv{m}=10\dv{dm}$ nên $1\dv{m³}=1000\dv{dm³}$.`]] },
{ vd: [r`Kiểm tra bằng đơn vị xem công thức $s=\tfrac12at^2$ có hợp lí không.`, r`Vế phải: $\dv{m/s²}\cdot\dv{s²}=\dv{m}$, đúng là đơn vị của quãng đường. Nếu nhớ nhầm thành $\tfrac12at$ thì ra m/s, biết ngay là sai.`] },
{ bay: r`Kilôgam mới là đơn vị cơ bản, không phải gam. Niutơn, jun, oát, mét trên giây đều là đơn vị dẫn xuất.` }
] },
{ id: 'sai-so', ten: 'Sai số của phép đo', dang: ['sai-so'], than: [
r`**Đo trực tiếp**: đọc kết quả ngay trên dụng cụ (chiều dài bằng thước, thời gian bằng đồng hồ). **Đo gián tiếp**: tính ra từ các đại lượng đo trực tiếp (tốc độ $v=\dfrac st$).`,
{ bang: [['Loại sai số', 'Dấu hiệu', 'Cách giảm'], ['Hệ thống', 'Lần nào cũng lệch cùng chiều, cùng lượng (cân chưa chỉnh về 0)', 'Chỉnh lại dụng cụ, hoặc trừ đi phần lệch'], ['Ngẫu nhiên', 'Lúc thừa lúc thiếu (phản xạ tay, mắt nhìn lệch, gió)', 'Đo nhiều lần rồi lấy trung bình'], ['Dụng cụ', 'Do độ chia của dụng cụ', 'Chọn dụng cụ có độ chia nhỏ hơn']] },
{ ct: [[r`\overline A=\dfrac{A_1+A_2+\dots+A_n}{n}`, 'Giá trị trung bình của $n$ lần đo.'], [r`\Delta A_i=|\overline A-A_i|,\quad\overline{\Delta A}=\dfrac{\Delta A_1+\dots+\Delta A_n}{n}`, 'Sai số ngẫu nhiên từng lần, rồi lấy trung bình.'], [r`\Delta A=\overline{\Delta A}+\Delta A_{dc}`, r`Sai số tuyệt đối. $\Delta A_{dc}$ thường lấy bằng một nửa độ chia nhỏ nhất, hoặc cả độ chia nhỏ nhất nếu đề nói vậy.`], [r`\delta A=\dfrac{\Delta A}{\overline A}\cdot100\%`, 'Sai số tỉ đối. Càng nhỏ thì phép đo càng chính xác.'], [r`A=\overline A\pm\Delta A`, r`Cách ghi kết quả. $\overline A$ và $\Delta A$ phải cùng số chữ số thập phân.`]] },
r`**Đo gián tiếp**: tổng hoặc hiệu thì cộng sai số tuyệt đối; tích hoặc thương thì cộng sai số tỉ đối. Luỹ thừa $A^n$ thì nhân sai số tỉ đối với $n$. $$v=\dfrac st\Rightarrow\delta v=\delta s+\delta t;\qquad g=\dfrac{2h}{t^2}\Rightarrow\delta g=\delta h+2\delta t$$`,
{ vd: [r`Đo thời gian ba lần: $0,80$; $0,82$; $0,78\dv{s}$. Sai số dụng cụ $0,01\dv{s}$. Viết kết quả.`, r`$\tb t=\dfrac{2,40}{3}=0,80\dv{s}$.
Sai số từng lần: $0$; $0,02$; $0,02\dv{s}$, trung bình $\tb{\Delta t}\approx0,013\dv{s}$.
$\Delta t=0,013+0,01\approx0,02\dv{s}$. Vậy $t=0,80\pm0,02\dv{s}$, $\delta t\approx2,9\%$ (tính bằng $\Delta t=0,023$).`] },
{ bay: r`Một số liệu lệch hẳn do bấm nhầm: không sửa số, không giấu. Ghi chú nguyên nhân, loại khỏi phép tính trung bình và đo bổ sung.` },
{ sim: ['sai-so', { dung: 'tay', T: .8, n: 5 }, 'Bấm giờ bằng tay rồi đổi sang cổng quang. Bảng tính sai số cập nhật sau mỗi lần đo.'] }
] },
{ id: 'do-kheo', ten: 'Đo khéo để sai số nhỏ, vẽ đồ thị số liệu', dang: ['phep-do', 'sai-so'], than: [
r`**Đo lượng lớn rồi chia.** Quấn 20 vòng dây sát nhau rồi đo cả 20 vòng; đo 10 dao động rồi chia 10. Sai số của phép đo được chia cho 20 hoặc 10.`,
{ vd: [r`Phản xạ tay sai $0,2\dv{s}$. So sai số tỉ đối của chu kì $T=2\dv{s}$ khi đo 1 dao động và khi đo 10 dao động.`, r`Đo 1 dao động: $\dfrac{0,2}{2}=10\%$. Đo 10 dao động: $\dfrac{0,2}{20}=1\%$, nhỏ hơn 10 lần.`] },
r`**Chọn dụng cụ.** Độ chia nhỏ nhất phải nhỏ hơn nhiều so với giá trị cần đo. Thời gian dưới $1\dv{s}$ thì dùng **cổng quang điện** với đồng hồ hiện số, vì phản xạ tay đã mất khoảng $0,2\dv{s}$.`,
r`**Vẽ đồ thị số liệu.** Chấm các điểm đo, rồi kẻ một đường **thẳng hoặc cong trơn đi gần tất cả các điểm nhất**, các điểm nằm đều hai bên. Không nối gấp khúc. Độ dốc của đường cho kết quả tốt hơn tính từ một điểm riêng lẻ.`,
{ sim: ['khop', { nhieu: 2 }, 'Kéo đường thẳng cho khớp các điểm đo nhất, rồi so với đường khớp nhất do máy tính.'] },
{ sim: ['con-lac', { l: 1, n: 10 }, 'Bấm giờ 1 dao động rồi 10 dao động, so hai kết quả.'] }
] }
] },

{ so: 2, ten: 'Động học', gon: 'Mô tả chuyển động: vận tốc, đồ thị, biến đổi đều, rơi và ném', bai: [
{ id: 'do-dich-chuyen', ten: 'Quãng đường, độ dịch chuyển, tốc độ, vận tốc', dang: ['do-dich-chuyen'], than: [
{ bang: [['', 'Quãng đường $s$', 'Độ dịch chuyển $\\vec d$'], ['Là gì', 'Độ dài con đường đã đi', 'Vectơ nối vị trí đầu với vị trí cuối'], ['Hướng', 'Không có', 'Có, từ đầu tới cuối'], ['Giá trị', 'Luôn dương, chỉ tăng', 'Có thể dương, âm hoặc bằng 0'], ['Đi một vòng về chỗ cũ', 'Bằng chu vi vòng', 'Bằng 0']] },
{ ct: [[r`v_{tb}=\dfrac st`, 'Tốc độ trung bình: đi nhanh hay chậm.'], [r`\vec v=\dfrac{\vec d}{t}`, 'Vận tốc trung bình: đi nhanh hay chậm **và theo hướng nào**.'], [r`d=\sqrt{AB^2+BC^2}`, 'Độ dịch chuyển khi đi hai chặng vuông góc.'], [r`d\le s`, 'Bằng nhau khi đi thẳng và không đổi chiều.']] },
r`**Tức thời** là tại một thời điểm. Kim công-tơ-mét chỉ tốc độ tức thời. Biển giới hạn tốc độ cũng áp cho tốc độ tức thời.`,
{ vd: [r`Đi 300 m về hướng Đông rồi 400 m về hướng Bắc trong $500\dv{s}$. Tính tốc độ trung bình và độ lớn vận tốc trung bình.`, r`$s=700\dv{m}$, $v_{tb}=\dfrac{700}{500}=1,4\dv{m/s}$.
$d=\sqrt{300^2+400^2}=500\dv{m}$, $v=\dfrac{500}{500}=1\dv{m/s}$, hướng lệch từ Đông về Bắc khoảng $53^\circ$.`] },
{ sim: ['do-dich-chuyen', { che: 've' }, 'Vẽ đường đi bằng tay. Đi vòng về điểm đầu xem độ dịch chuyển về 0.'] }
] },
{ id: 'cong-van-toc', ten: 'Tính tương đối và công thức cộng vận tốc', dang: ['cong-van-toc'], than: [
r`Nói một vật chuyển động hay đứng yên thì phải nói **so với vật nào**. Vật mốc luôn đứng yên so với chính nó.`,
{ ct: [[r`\vec v_{13}=\vec v_{12}+\vec v_{23}`, '1 là vật chuyển động, 2 là vật mang nó đi (nước, tàu, gió), 3 là mặt đất.'], [r`v_{13}=v_{12}+v_{23}`, 'Hai vận tốc cùng chiều. Ngược chiều thì lấy hiệu.'], [r`v_{13}=\sqrt{v_{12}^2+v_{23}^2}`, r`Hai vận tốc vuông góc. Góc lệch: $\tan\alpha=\dfrac{v_{23}}{v_{12}}$.`]] },
{ vd: [r`Phà chạy $5\dv{m/s}$ so với nước, nước chảy $3\dv{m/s}$. Muốn sang đúng điểm đối diện thì mũi phà phải hướng thế nào?`, r`Vận tốc phà phải có phần ngược dòng đúng bằng $3\dv{m/s}$: $\sin\alpha=\dfrac35\Rightarrow\alpha\approx37^\circ$, chếch về **thượng lưu**. Tốc độ sang sông còn $\sqrt{5^2-3^2}=4\dv{m/s}$.`] },
{ sim: ['song', { che: 'pha', vt: 5, vn: 3, goc: 0 }, 'Để mũi phà vuông góc với bờ, phà bị trôi. Kéo mũi phà lên thượng lưu tới khi sang đúng chỗ.'] },
{ sim: ['tuong-doi', { che: 'tau' }, 'Đổi vật mốc: cùng một cảnh mà mỗi người thấy một kiểu.'] }
] },
{ id: 'do-thi-dt', ten: 'Đồ thị độ dịch chuyển – thời gian', dang: ['do-thi-dt'], than: [
r`Trên đồ thị $d-t$, **độ dốc là vận tốc**: $$v=\dfrac{\Delta d}{\Delta t}=\dfrac{d_2-d_1}{t_2-t_1}$$`,
{ bang: [['Hình dạng', 'Vật đang'], ['Đoạn thẳng dốc lên', 'Chạy đều theo chiều dương'], ['Đoạn nằm ngang', 'Đứng yên'], ['Đoạn thẳng dốc xuống', 'Chạy đều ngược chiều dương'], ['Đường cong dốc dần', 'Nhanh dần'], ['Hai đường cắt nhau', 'Hai vật gặp nhau lúc đó']] },
{ vd: [r`Đồ thị đi từ $(0;\,0)$ lên $(20\dv{s};\,60\dv{m})$, ngang tới $30\dv{s}$, rồi xuống $(50\dv{s};\,15\dv{m})$. Mô tả chuyển động.`, r`- $0\to20\dv{s}$: $v=\dfrac{60}{20}=3\dv{m/s}$, chạy đều ra xa.
- $20\to30\dv{s}$: đứng yên ở $60\dv{m}$.
- $30\to50\dv{s}$: $v=\dfrac{15-60}{20}=-2,25\dv{m/s}$, quay lại.

Cả chuyến: quãng đường $60+45=105\dv{m}$, độ dịch chuyển $15\dv{m}$.`] },
{ bay: 'Đường nằm **cao hơn** chỉ cho biết vật ở xa gốc hơn. Đường **dốc hơn** mới là vật nhanh hơn.' },
{ sim: ['do-thi', { che: 'dt' }, 'Kéo các điểm của đồ thị rồi cho chạy. Thử tạo một đoạn đứng yên và một đoạn quay lại.'] },
{ sim: ['hai-xe', { v1: 60, v2: 40, d0: 20 }, 'Hai xe trên cùng một đồ thị: tìm chỗ gặp nhau.'] }
] },
{ id: 'do-thi-vt', ten: 'Gia tốc và đồ thị vận tốc – thời gian', dang: ['do-thi-vt'], than: [
{ ct: [[r`a=\dfrac{\Delta v}{\Delta t}=\dfrac{v-v_0}{t}`, r`Gia tốc cho biết mỗi giây vận tốc thay đổi bao nhiêu. Đơn vị $\dv{m/s²}$.`], [r`a\cdot v>0`, 'Cùng dấu, cùng chiều: chuyển động **nhanh dần**.'], [r`a\cdot v<0`, 'Trái dấu, ngược chiều: chuyển động **chậm dần**.']] },
r`Trên đồ thị $v-t$ có hai thứ để đọc:
- **Độ dốc** là gia tốc.
- **Diện tích** dưới đường là độ dịch chuyển (bằng quãng đường khi $v\ge0$).`,
{ vd: [r`Xe tăng tốc từ 0 lên $12\dv{m/s}$ trong $5\dv{s}$, chạy đều $20\dv{s}$, rồi phanh dừng trong $5\dv{s}$. Tính quãng đường.`, r`Đồ thị là hình thang có đáy lớn $30\dv{s}$, đáy nhỏ $20\dv{s}$, cao $12\dv{m/s}$: $$s=\dfrac{(30+20)\cdot12}{2}=300\dv{m}$$`] },
{ bay: r`Đừng lẫn hai loại đồ thị. Đoạn nằm ngang trên $d-t$ là đứng yên; đoạn nằm ngang trên $v-t$ là chạy đều.` },
{ sim: ['do-thi', { che: 'vt' }, 'Kéo các đỉnh của đồ thị, xem xe chạy và diện tích được tô dần.'] }
] },
{ id: 'bien-doi-deu', ten: 'Chuyển động thẳng biến đổi đều', dang: ['bien-doi-deu'], than: [
r`Gia tốc không đổi. Có 5 đại lượng $v_0,\ v,\ a,\ t,\ s$ (đi một chiều thì $d=s$). Biết 3 là tính được 2 cái còn lại.`,
{ ct: [[r`v=v_0+at`, 'Không có $s$.'], [r`s=v_0t+\dfrac12at^2`, 'Không có $v$.'], [r`v^2-v_0^2=2as`, 'Không có $t$.'], [r`s=\dfrac{v_0+v}{2}\,t`, 'Không có $a$. Đây là diện tích hình thang trên đồ thị $v-t$.']] },
r`**Công thức từ đâu ra.** Trên đồ thị $v-t$, đường đi từ $v_0$ lên $v=v_0+at$. Diện tích dưới đường gồm hình chữ nhật $v_0t$ và tam giác $\tfrac12\cdot t\cdot at$, cộng lại đúng bằng $v_0t+\tfrac12at^2$.`,
{ vd: [r`Xe đang chạy $12\dv{m/s}$ thì tăng tốc đều $1,5\dv{m/s²}$ trong $4\dv{s}$. Tính vận tốc cuối và quãng đường.`, r`$v=12+1,5\cdot4=18\dv{m/s}$.
$s=12\cdot4+\tfrac12\cdot1,5\cdot4^2=48+12=60\dv{m}$.
Thử lại: $\dfrac{12+18}{2}\cdot4=60\dv{m}$.`] },
{ sim: ['hai-xe', { che: 'bien', u1: 0, a1: 2, u2: 12, a2: 0 }, 'Xe 1 xuất phát từ nghỉ đuổi xe 2 chạy đều. Khi nào đuổi kịp?'] }
] },
{ id: 'dung-xe', ten: 'Khoảng cách dừng xe', dang: ['dung-xe'], than: [
r`Từ lúc thấy nguy hiểm tới lúc xe dừng có **hai đoạn**:`,
{ ct: [[r`s_1=v_0\,t_{\text{phản ứng}}`, 'Chân chưa kịp đạp phanh, xe vẫn chạy đều.'], [r`s_2=\dfrac{v_0^2}{2|a|}`, r`Xe chậm dần đều tới khi dừng. Lực hãm do ma sát nên $|a|\le\mu g$.`], [r`s=s_1+s_2`, 'Dừng kịp khi $s$ nhỏ hơn khoảng cách tới vật cản.']] },
r`Tốc độ gấp đôi thì $s_1$ gấp 2, nhưng $s_2$ gấp **4**. Đường ướt có $\mu$ nhỏ đi một nửa thì $s_2$ dài gấp đôi. Vì thế trời mưa, sương mù phải chạy chậm và giữ khoảng cách xa hơn.`,
{ vd: [r`Xe chạy $54\dv{km/h}$, phản ứng $0,6\dv{s}$, phanh với $|a|=5\dv{m/s²}$. Đèn đỏ cách $30\dv{m}$. Có dừng kịp không?`, r`$v_0=15\dv{m/s}$. $s_1=15\cdot0,6=9\dv{m}$; $s_2=\dfrac{15^2}{10}=22,5\dv{m}$.
$s=31,5\dv{m}>30\dv{m}$: **không kịp**, vượt vạch $1,5\dv{m}$.`] },
{ sim: ['phanh', { v: 54, t: .6, a: 5, D: 30 }, 'Đúng số của ví dụ. Giảm tốc độ hoặc thời gian phản ứng tới khi vừa kịp dừng.'] }
] },
{ id: 'roi', ten: 'Rơi tự do', dang: ['roi'], than: [
r`**Rơi tự do** là rơi chỉ do tác dụng của trọng lực. Phương thẳng đứng, chiều từ trên xuống, nhanh dần đều với gia tốc $g\approx9,8\dv{m/s²}$ (bài tập hay lấy $10$).`,
{ ct: [[r`v=gt`, 'Vận tốc sau thời gian $t$ (thả nhẹ, $v_0=0$).'], [r`h=\dfrac12gt^2`, 'Quãng đường rơi. Tỉ lệ với **bình phương** thời gian.'], [r`t=\sqrt{\dfrac{2h}{g}}`, 'Thời gian rơi hết độ cao $h$.'], [r`v^2=2gh`, 'Vận tốc lúc chạm đất.']] },
r`Trong các công thức này không có khối lượng: ở cùng một nơi, **mọi vật rơi tự do như nhau**. Tờ giấy rơi chậm hơn viên phấn vì lực cản không khí lớn đáng kể so với trọng lượng của nó. Trong ống chân không, hai vật chạm đáy cùng lúc.`,
{ vd: [r`Sỏi rơi từ tầng 10, độ cao $31,25\dv{m}$, $g=10\dv{m/s²}$. Tính tốc độ lúc chạm đất.`, r`$v=\sqrt{2gh}=\sqrt{2\cdot10\cdot31,25}=25\dv{m/s}=90\dv{km/h}$. Viên sỏi nhỏ rơi trúng đầu ở tốc độ này có thể gây thương tích nặng.`] },
{ sim: ['roi', { a: 'bi', b: 'giay', kk: true, h: 5 }, 'Thả viên bi và tờ giấy trong không khí, rồi tắt “Có không khí” và thả lại.'] },
{ sim: ['du', { m: 80, hm: 900, S: 30 }, 'Có lực cản thì tốc độ tăng tới một giới hạn rồi giữ nguyên.'] }
] },
{ id: 'nem-ngang', ten: 'Ném ngang', dang: ['nem-ngang'], than: [
r`Tách thành **hai chuyển động độc lập**, xảy ra cùng lúc:
- Phương ngang: không có lực, chạy đều với $v_0$.
- Phương thẳng đứng: rơi tự do.`,
{ ct: [[r`t=\sqrt{\dfrac{2h}{g}}`, 'Thời gian rơi chỉ phụ thuộc độ cao. Ném mạnh hay thả nhẹ đều chạm đất cùng lúc.'], [r`L=v_0\,t=v_0\sqrt{\dfrac{2h}{g}}`, 'Tầm xa. Tỉ lệ với $v_0$.'], [r`y=\dfrac{g}{2v_0^2}\,x^2`, 'Quỹ đạo là một nhánh parabol ($y$ hướng xuống).'], [r`v=\sqrt{v_0^2+(gt)^2}`, r`Vận tốc sau $t$. Góc với phương ngang: $\tan\beta=\dfrac{gt}{v_0}$.`]] },
{ vd: [r`Máy bay bay ngang $50\dv{m/s}$ ở độ cao $80\dv{m}$, thả hai thùng hàng cách nhau $2\dv{s}$. Hai thùng rơi cách nhau bao xa?`, r`Mỗi thùng rơi $t=\sqrt{\dfrac{160}{10}}=4\dv{s}$ và bay xa $200\dv{m}$ tính từ chỗ thả của nó.
Hai chỗ thả cách nhau $50\cdot2=100\dv{m}$, nên hai điểm rơi cũng cách nhau $100\dv{m}$.`] },
{ sim: ['tha-hang', { che: 'may', h: 80, v0: 50, xa: 200 }, 'Bấm thả sao cho hàng trúng đích. Phải thả trước đích bao xa?'] }
] },
{ id: 'nem-xien', ten: 'Ném xiên và góc ném xa nhất', dang: ['nem-xien'], than: [
r`Tách vận tốc ban đầu: $$v_{0x}=v_0\cos\alpha,\qquad v_{0y}=v_0\sin\alpha$$Phương ngang chạy đều với $v_{0x}$. Phương đứng chậm dần đều khi lên, nhanh dần đều khi xuống, gia tốc $g$.`,
{ ct: [[r`t_{\text{lên}}=\dfrac{v_0\sin\alpha}{g}`, 'Thời gian lên tới đỉnh. Cả chuyến bay (về cùng độ cao) dài gấp đôi.'], [r`H=\dfrac{v_0^2\sin^2\alpha}{2g}`, 'Độ cao lớn nhất so với chỗ ném.'], [r`L=\dfrac{v_0^2\sin2\alpha}{g}`, 'Tầm xa khi rơi về cùng độ cao.']] },
r`**Góc nào xa nhất?** $L$ lớn nhất khi $\sin2\alpha=1$, tức $2\alpha=90^\circ$: $$\alpha=45^\circ,\qquad L_{max}=\dfrac{v_0^2}{g}$$Góc nhỏ thì bay nhanh nhưng rơi sớm. Góc lớn thì ở lâu trên không nhưng gần như bay thẳng đứng. $45^\circ$ là chỗ cân bằng giữa hai điều đó.`,
r`Hai góc cộng lại bằng $90^\circ$ (ví dụ $30^\circ$ và $60^\circ$) cho **cùng tầm xa**, vì $\sin60^\circ=\sin120^\circ$.`,
{ bang: [['Điều kiện', 'Góc xa nhất'], ['Ném và rơi cùng độ cao, bỏ qua lực cản', '$45^\\circ$'], ['Ném từ độ cao $h$', 'Nhỏ hơn $45^\\circ$: $\\tan\\alpha=\\dfrac{v_0}{\\sqrt{v_0^2+2gh}}$'], ['Có lực cản không khí', 'Nhỏ hơn $45^\\circ$, vật càng nhẹ càng nhỏ'], ['Đẩy tạ thật (cao 2 m, 13 m/s)', 'Khoảng $42^\\circ$ theo công thức; vận động viên thường đẩy ở $35$ đến $40^\\circ$ vì góc thấp thì đẩy mạnh hơn']] },
{ vd: [r`Đá bóng $v_0=20\dv{m/s}$, góc $45^\circ$, $g=10\dv{m/s²}$. Tính tầm xa và độ cao lớn nhất.`, r`$L=\dfrac{20^2\cdot\sin90^\circ}{10}=40\dv{m}$; $H=\dfrac{20^2\cdot\sin^245^\circ}{20}=\dfrac{400\cdot0,5}{20}=10\dv{m}$.`] },
{ sim: ['nem', { goc: 35, v0: 20 }, 'Kéo đầu mũi tên để đổi góc, ném nhiều lần và so tầm xa. Bật sức cản, đổi độ cao để thấy góc xa nhất thay đổi.'] }
] }
] },

{ so: 3, ten: 'Động lực học', gon: 'Vì sao vật chuyển động như vậy: lực, ba định luật Newton, moment', bai: [
{ id: 'hop-luc', ten: 'Tổng hợp lực, vật cân bằng', dang: ['hop-luc'], than: [
r`Lực là vectơ: có điểm đặt, phương, chiều, độ lớn (niutơn, N). Thay nhiều lực bằng một lực có tác dụng như thế gọi là **tổng hợp lực**, làm theo **quy tắc hình bình hành**: $$\vec F=\vec F_1+\vec F_2$$`,
{ ct: [[r`F=F_1+F_2`, 'Cùng chiều (góc $0^\\circ$): hợp lực lớn nhất.'], [r`F=|F_1-F_2|`, 'Ngược chiều (góc $180^\\circ$): hợp lực nhỏ nhất.'], [r`F=\sqrt{F_1^2+F_2^2}`, 'Vuông góc.'], [r`F=\sqrt{F_1^2+F_2^2+2F_1F_2\cos\alpha}`, 'Góc $\\alpha$ bất kì giữa hai lực.']] },
r`**Vật cân bằng** (đứng yên hoặc thẳng đều) khi tổng các lực bằng 0: $$\vec F_1+\vec F_2+\dots+\vec F_n=\vec0$$Với ba lực: lực thứ ba bằng và ngược chiều với hợp lực của hai lực kia.`,
{ vd: [r`Máy bay không người lái nặng $3\dv{kg}$ đứng yên trong gió ngang $40\dv{N}$, $g=10\dv{m/s²}$. Lực đẩy của cánh quạt bằng bao nhiêu?`, r`Phải chống cả trọng lượng $P=30\dv{N}$ (thẳng đứng) và gió $40\dv{N}$ (ngang): $$F=\sqrt{30^2+40^2}=50\dv{N}$$nghiêng về phía ngược gió một góc $\tan\beta=\dfrac{40}{30}$, $\beta\approx53^\circ$ so với phương thẳng đứng.`] },
{ sim: ['hop-luc', { che: 'hai', F1: 30, F2: 40, goc: 90 }, 'Kéo hai vectơ lực. Xem khi nào hợp lực lớn nhất, nhỏ nhất.'] }
] },
{ id: 'newton1', ten: 'Định luật I Newton và quán tính', dang: ['newton1'], than: [
r`**Định luật I.** Nếu không có lực nào tác dụng, hoặc các lực triệt tiêu nhau, thì vật đứng yên sẽ tiếp tục đứng yên, vật đang chuyển động sẽ tiếp tục chuyển động **thẳng đều**.`,
r`**Quán tính** là tính chất muốn giữ nguyên vận tốc (cả độ lớn lẫn hướng) của mọi vật. Khối lượng càng lớn thì quán tính càng lớn, càng khó thay đổi vận tốc.`,
{ bang: [['Xe', 'Người bị', 'Vì'], ['Phanh gấp', 'Lao về phía trước', 'Người muốn giữ vận tốc cũ, ghế chậm lại trước'], ['Tăng tốc đột ngột', 'Ngả ra sau', 'Người chưa kịp nhanh theo xe'], ['Rẽ trái', 'Nghiêng sang phải', 'Người muốn đi thẳng, xe rẽ sang trái'], ['Bị tông từ phía sau', 'Đầu bật ra sau', 'Ghế đẩy lưng tới, đầu chưa kịp theo. Gối tựa đầu đỡ lại']] },
{ bay: r`Quán tính **không phải là lực**. Viết “do lực quán tính đẩy người về phía trước” sẽ bị trừ điểm. Viết đúng: “do quán tính, người có xu hướng giữ nguyên vận tốc ban đầu”.` },
{ sim: ['quan-tinh', { che: 'phanh', v: 50, day: false }, 'Phanh gấp khi không thắt dây rồi khi thắt dây. Thử thêm các cảnh búa, giũ áo, rẽ ngoặt.'] },
{ sim: ['san-xe', { che: 'xe', v: 15, a: -5, mu: .3, day: false }, 'Hàng trên thùng xe trượt khi phanh. Chằng dây lại rồi thử.'] }
] },
{ id: 'newton2', ten: 'Định luật II Newton', dang: ['newton2', 'ion'], than: [
{ ct: [[r`\vec a=\dfrac{\vec F_{\text{hợp}}}{m}`, 'Gia tốc cùng hướng với **hợp lực**, tỉ lệ thuận với lực, tỉ lệ nghịch với khối lượng.'], [r`F_{\text{hợp}}=ma`, r`$1\dv{N}$ là lực làm vật $1\dv{kg}$ có gia tốc $1\dv{m/s²}$.`]] },
r`Các bước giải một bài động lực học:
- Vẽ vật và **mọi** lực tác dụng lên nó.
- Chọn chiều dương (thường là chiều chuyển động).
- Viết $F_{\text{hợp}}=ma$ theo từng phương.
- Tính $a$, rồi dùng công thức biến đổi đều nếu cần $v,s,t$.`,
{ vd: [r`Xe $1500\dv{kg}$ đang chạy thì phanh, lực hãm $6000\dv{N}$, lực cản không khí $1500\dv{N}$. Tính gia tốc.`, r`Hai lực đều ngược chiều chuyển động: $$a=\dfrac{-(6000+1500)}{1500}=-5\dv{m/s²}$$Dấu trừ: xe chậm dần.`] },
r`**Lực nhỏ tác dụng lâu vẫn mạnh.** Động cơ ion chỉ đẩy $0,1\dv{N}$ lên tàu $500\dv{kg}$: $a=2\cdot10^{-4}\dv{m/s²}$. Chạy liên tục $24\dv{giờ}=86\,400\dv{s}$ thì tốc độ tăng thêm $17,3\dv{m/s}$; chạy một năm thì hơn $6\dv{km/s}$.`,
{ sim: ['newton2', { che: 'xe', F: 1, m: .5 }, 'Đổi lực kéo và khối lượng, xem các điểm đo nằm trên một đường thẳng.'] },
{ sim: ['ion', { m: 500, F: .1, T: 24 }, 'Kéo dài thời gian bật động cơ, xem tốc độ tăng đều còn quãng đường tăng nhanh dần.'] }
] },
{ id: 'newton3', ten: 'Định luật III Newton', dang: ['newton3'], than: [
r`Khi vật A tác dụng lên vật B một lực thì B cũng tác dụng lên A một lực: $$\vec F_{AB}=-\vec F_{BA}$$Hai lực cùng độ lớn, cùng giá, **ngược chiều**, xuất hiện và mất đi cùng lúc, cùng loại, và đặt vào **hai vật khác nhau**.`,
{ bang: [['', 'Lực và phản lực', 'Hai lực cân bằng'], ['Đặt vào', 'Hai vật khác nhau', 'Cùng một vật'], ['Triệt tiêu nhau không', 'Không', 'Có'], ['Cùng loại không', 'Luôn cùng loại', 'Không cần'], ['Ví dụ', 'Búa đẩy đinh, đinh đẩy búa', 'Trọng lực và phản lực của bàn lên quyển sách']] },
{ vd: [r`Xe tải $10\,000\dv{kg}$ tông xe máy $200\dv{kg}$, lực va chạm $40\,000\dv{N}$. Vì sao xe máy hư nặng hơn?`, r`Hai xe chịu lực **bằng nhau** $40\,000\dv{N}$. Gia tốc thì khác: xe tải $\dfrac{40\,000}{10\,000}=4\dv{m/s²}$, xe máy $\dfrac{40\,000}{200}=200\dv{m/s²}$, gấp 50 lần.`] },
{ sim: ['newton3', { che: 'truot', m1: 50, m2: 80 }, 'Hai người đẩy nhau trên băng. Đổi khối lượng: lực luôn bằng nhau, vận tốc thì không.'] }
] },
{ id: 'trong-luc', ten: 'Trọng lực, lực căng dây, thang máy', dang: ['trong-luc', 'thang-may'], than: [
{ ct: [[r`P=mg`, 'Trọng lượng (N). Trọng lực đặt tại trọng tâm, phương thẳng đứng, chiều xuống dưới.'], [r`T-P=ma`, 'Vật treo bằng dây, chiều dương hướng lên. $T$ là lực căng, dọc theo dây và kéo vật về phía dây.'], [r`T=m(g+a)`, r`$a>0$: gia tốc hướng lên. $a<0$: gia tốc hướng xuống. $a=0$: đứng yên hoặc chạy đều, $T=P$.`]] },
{ bang: [['Thang máy', 'Gia tốc hướng', 'Lực căng, số chỉ cân'], ['Lên nhanh dần', 'Lên', 'Lớn hơn $P$'], ['Lên chậm dần', 'Xuống', 'Nhỏ hơn $P$'], ['Xuống nhanh dần', 'Xuống', 'Nhỏ hơn $P$'], ['Xuống chậm dần', 'Lên', 'Lớn hơn $P$'], ['Chạy đều, đứng yên', 'Không có', 'Bằng $P$'], ['Đứt cáp, rơi tự do', 'Xuống, bằng $g$', 'Bằng 0']] },
r`**Khối lượng** không đổi khi đem vật đi nơi khác. **Trọng lượng** đổi theo $g$: lên Mặt Trăng ($g=1,6\dv{m/s²}$) thì nhỏ đi khoảng 6 lần.`,
{ vd: [r`Kiện hàng $500\dv{kg}$ được kéo lên nhanh dần, sau $2\dv{s}$ đạt $3\dv{m/s}$. Tính lực căng cáp ($g=10$).`, r`$a=\dfrac32=1,5\dv{m/s²}$; $T=500\cdot(10+1,5)=5750\dv{N}$, lớn hơn trọng lượng $5000\dv{N}$.`] },
{ sim: ['thang-may', { che: 'nguoi', chieu: 'len', m: 60, V: 3 }, 'Đứng trên cân trong thang máy. Đồ thị $v-t$ và số chỉ cân chạy cùng nhau.'] },
{ sim: ['hanh-tinh', { noi: 'trang', m: 4 }, 'Cân cùng một vật trên các hành tinh khác nhau.'] }
] },
{ id: 'ma-sat', ten: 'Lực ma sát', dang: ['ma-sat'], than: [
{ bang: [['Loại', 'Khi nào', 'Độ lớn'], ['Nghỉ', 'Có lực đẩy mà vật chưa trượt', r`Bằng lực đẩy, tối đa $\mu_nN$`], ['Trượt', 'Vật đang trượt', r`$\mu_tN$, nhỏ hơn ma sát nghỉ cực đại`], ['Lăn', 'Bánh xe, viên bi lăn', 'Nhỏ hơn ma sát trượt rất nhiều']] },
{ ct: [[r`F_{mst}=\mu N`, r`Tỉ lệ với áp lực $N$. Phụ thuộc vật liệu và độ nhẵn. **Không** phụ thuộc diện tích tiếp xúc và tốc độ.`], [r`N=P=mg`, 'Trên sàn ngang, lực kéo nằm ngang.'], [r`a=\dfrac{F-\mu mg}{m}`, 'Đẩy vật trượt trên sàn ngang.']] },
r`**Cần tăng ma sát**: rãnh lốp thoát nước, đế dép có gai, bột magie hút mồ hôi, nhựa thông trên dây vĩ, lót ván dưới bánh xe sa lầy.
**Cần giảm ma sát**: tra dầu mỡ, dùng ổ bi, làm nhẵn bề mặt, đệm không khí.`,
{ vd: [r`Đẩy thùng $40\dv{kg}$ bằng lực ngang $140\dv{N}$, $\mu=0,25$, $g=10$. Thùng có nhanh dần không?`, r`$F_{ms}=0,25\cdot400=100\dv{N}<140\dv{N}$ nên có. $a=\dfrac{140-100}{40}=1\dv{m/s²}$.`] },
{ sim: ['ma-sat', { che: 'day', F: 100, m: 50 }, 'Tăng dần lực đẩy, xem đồ thị lực ma sát: tăng theo lực đẩy, tới cực đại thì tụt xuống khi vật bắt đầu trượt.'] },
{ sim: ['abs', { v: 60, duong: 'uot' }, 'Phanh khoá cứng bánh (ma sát trượt) so với phanh ABS (giữ ma sát nghỉ).'] }
] },
{ id: 'luc-can', ten: 'Lực cản của không khí và nước', dang: ['luc-can'], than: [
r`Vật chuyển động trong không khí hoặc nước bị cản lại. Lực cản ngược chiều chuyển động, phụ thuộc:
- **tốc độ**: càng nhanh càng lớn (gần đúng tỉ lệ với $v^2$),
- **diện tích** chắn dòng,
- **hình dạng**: thuôn thì nhỏ, dẹt hoặc lõm thì lớn,
- **khối lượng riêng** của không khí hay nước.`,
{ ct: [[r`F_c=\dfrac12C\rho Sv^2`, r`Công thức đọc thêm. $C$ là hệ số hình dạng: giọt nước $0,04$; quả cầu $0,47$; hộp $1,05$; cái dù $1,4$.`]] },
r`**Tốc độ giới hạn.** Vật rơi nhanh dần thì lực cản lớn dần. Khi $F_c=P$ thì vật rơi đều. Người nhảy dù mở dù để tốc độ này hạ từ khoảng $50\dv{m/s}$ xuống $5\dv{m/s}$.`,
r`**Lực nâng.** Cánh nghiêng bẻ hướng dòng khí xuống dưới thì dòng khí đẩy cánh lên. Cánh máy bay, chân vịt, quạt gió đều dùng điều này.`,
{ sim: ['ham-gio', { che: 'hinh' }, 'Thổi gió qua năm hình dạng khác nhau và đọc lực cản.'] }
] },
{ id: 'acsimet', ten: 'Áp suất và lực đẩy Archimedes', dang: ['acsimet'], than: [
{ ct: [[r`p=\dfrac FS`, r`Áp suất (Pa $=\dv{N/m²}$). Cùng lực, diện tích càng nhỏ thì áp suất càng lớn: đinh nhọn, dao sắc. Muốn giảm thì tăng diện tích: ván trượt tuyết, bánh xích.`], [r`F_A=\rho gV`, r`Lực đẩy Archimedes: thẳng đứng, hướng lên. $\rho$ là khối lượng riêng **chất lỏng**, $V$ là thể tích phần **chìm**.`], [r`F_A=P-F`, r`Đo bằng lực kế: $P$ là số chỉ trong không khí, $F$ là số chỉ khi nhúng.`]] },
{ bang: [['So sánh', 'Vật'], [r`$\rho_{\text{vật}}<\rho_{\text{lỏng}}$`, 'Nổi, chìm một phần, $F_A=P$'], [r`$\rho_{\text{vật}}=\rho_{\text{lỏng}}$`, 'Lơ lửng'], [r`$\rho_{\text{vật}}>\rho_{\text{lỏng}}$`, 'Chìm xuống đáy']] },
r`Tàu thép nổi được vì bên trong **rỗng**: khối lượng riêng trung bình của cả con tàu nhỏ hơn nước. Tàu ngầm bơm nước vào khoang dằn để nặng thêm mà lặn, đẩy nước ra để nổi. Từ sông ra biển, nước nặng hơn nên phần chìm của tàu giảm.`,
{ vd: [r`Vật nặng $18\dv{N}$, nhúng ngập trong nước thì lực kế chỉ $12\dv{N}$. Tính lực đẩy và thể tích vật ($\rho=1000\dv{kg/m³}$, $g=10$).`, r`$F_A=18-12=6\dv{N}$. $V=\dfrac{6}{1000\cdot10}=6\cdot10^{-4}\dv{m³}=0,6\dv{dm³}$.`] },
{ bay: 'Đã chìm hẳn thì xuống sâu nữa lực đẩy vẫn không đổi. Cái tăng theo độ sâu là **áp suất**.' },
{ sim: ['acsimet', { che: 'luc-ke' }, 'Kéo vật xuống nước từ từ, đọc lực kế và lượng nước tràn ra.'] },
{ sim: ['tau-ngam', {}, 'Bơm nước vào, đẩy nước ra để lái tàu ngầm.'] }
] },
{ id: 'moment', ten: 'Moment lực và cân bằng của vật rắn', dang: ['moment'], than: [
r`Với vật quay quanh một trục, tác dụng làm quay của lực đo bằng **moment lực**.`,
{ ct: [[r`M=F\cdot d`, r`Đơn vị N·m. $d$ là **cánh tay đòn**: khoảng cách từ trục quay tới giá của lực.`], [r`F_1d_1=F_2d_2`, '**Quy tắc moment**: vật cân bằng khi tổng moment làm quay theo chiều kim đồng hồ bằng tổng moment làm quay ngược chiều.'], [r`\begin{cases}\sum\vec F=\vec0\\\sum M=0\end{cases}`, 'Điều kiện cân bằng đầy đủ của vật rắn: không tịnh tiến và không quay.']] },
{ bang: [['Dụng cụ', 'Trục quay', 'Mẹo dùng'], ['Cờ-lê', 'Tâm bu-lông', 'Lồng ống tuýp để tay ở xa trục hơn'], ['Kéo, kìm', 'Chốt giữa', 'Đặt vật sát chốt thì lực cắt lớn nhất'], ['Xe rùa', 'Trục bánh xe', 'Dồn cát về phía bánh xe'], ['Cánh cửa', 'Bản lề', 'Đẩy ở mép xa bản lề'], ['Xà beng', 'Điểm kê', 'Kê sát vật nặng, tay ở đầu xa'], ['Đòn gánh', 'Vai', 'Vai gần thúng nặng hơn']] },
{ vd: [r`Gánh hai thúng $300\dv{N}$ và $200\dv{N}$ ở hai đầu đòn dài $1\dv{m}$. Vai đặt ở đâu?`, r`$300\,d_1=200\,d_2$ và $d_1+d_2=1$. Suy ra $d_1=0,4\dv{m}$ (cách thúng nặng), $d_2=0,6\dv{m}$. Vai chịu $500\dv{N}$.`] },
{ sim: ['don-bay', { che: 'thuoc' }, 'Kéo quả nặng trên thước tới khi cân bằng. Đổi sang cờ-lê, kéo, xà beng, xe rùa để thử các dụng cụ khác.'] }
] },
{ id: 'nghieng', ten: 'Mặt phẳng nghiêng và đường dốc', dang: ['nghieng'], than: [
r`Tách trọng lực thành hai phần:`,
{ ct: [[r`P_x=P\sin\alpha`, 'Dọc theo dốc, kéo vật trượt xuống.'], [r`N=P_y=P\cos\alpha`, 'Vuông góc với dốc, ép vật vào mặt dốc.'], [r`\sin\alpha=\dfrac hl`, 'Dốc càng dài thì góc càng nhỏ, $P_x$ càng nhỏ.'], [r`F=P\sin\alpha+\mu P\cos\alpha`, 'Lực kéo đều lên dốc khi có ma sát. Bỏ qua ma sát thì $F=P\,\\dfrac hl$.']] },
r`Kéo lên cùng độ cao bằng ván dài hơn thì lực nhỏ hơn, nhưng phải kéo **quãng đường dài hơn**. Lợi về lực, thiệt về đường đi. Đường đèo uốn lượn cũng vì lẽ đó.`,
{ vd: [r`Đưa thùng $100\dv{kg}$ lên sàn xe cao $1\dv{m}$ bằng ván dài $4\dv{m}$, bỏ qua ma sát, $g=10$. Tính lực kéo.`, r`$F=1000\cdot\dfrac14=250\dv{N}$, bằng một phần tư trọng lượng. Đổi lại phải kéo $4\dv{m}$ thay vì $1\dv{m}$.`] },
{ sim: ['nghieng', { che: 'van', m: 100, h: 1, l: 4 }, 'Đổi chiều dài ván, xem lực kéo cần thiết.'] },
{ sim: ['lanh-nan', { v: 80, doc: 12, mu: .25 }, 'Xe mất phanh lao vào đường lánh nạn: dốc ngược và sỏi dày cùng hãm xe.'] }
] },
{ id: 'va-cham', ten: 'Kéo dài thời gian dừng để giảm lực', dang: ['va-cham'], than: [
r`Người rơi hoặc xe đâm phải giảm vận tốc từ $v$ về 0. Hợp lực trung bình hãm lại: $$F=ma=\dfrac{m\,\Delta v}{\Delta t}$$`,
r`Khối lượng $m$ và độ giảm vận tốc $\Delta v$ đã định sẵn. Chỉ còn $\Delta t$ là thay đổi được: thời gian dừng **dài gấp 10 thì lực nhỏ đi 10 lần**.`,
r`Khuỵu gối khi nhảy, đệm hơi cứu nạn, túi khí, mũ bảo hiểm, đệm mút, vùng co rụm ở đầu ô tô đều dựa vào điều này.`,
{ vd: [r`Người $60\dv{kg}$ nhảy từ $10\dv{m}$ ($g=10$). So lực khi dừng trong $0,5\dv{s}$ (đệm hơi) và $0,02\dv{s}$ (bê tông).`, r`$v=\sqrt{2\cdot10\cdot10}\approx14,1\dv{m/s}$.
Đệm hơi: $F\approx\dfrac{60\cdot14,1}{0,5}\approx1700\dv{N}$. Bê tông: $F\approx\dfrac{60\cdot14,1}{0,02}\approx42\,000\dv{N}$, gấp 25 lần.`] },
{ sim: ['tiep-dat', { che: 'dem', h: 10, m: 60, d1: 3, d2: 200 }, 'Kéo độ lún của đệm, xem đỉnh lực thấp xuống.'] }
] }
] }
];
VL.BAI = {};
for (const c of VL.LY) for (const b of c.bai) { b.chuong = c.so; VL.BAI[b.id] = b; }
})();
