/* Đề luyện tập số 07 */
(() => {
const { ds, tn, tln, tl } = VL.B, G = VL.giai, { nhu, dt } = VL.K, r = VL.R, { so, tx } = VL;
VL.themDe('d07', 'Đề luyện tập số 07', {
tn: [
tn('an-toan', 'Trước khi đóng công tắc nguồn điện cho một mạch thí nghiệm Vật lí mới lắp xong, hành động nào thể hiện tác phong an toàn chuyên nghiệp?',
  ['Đóng nguồn ngay để xem đèn có sáng không.', 'Kiểm tra lại toàn bộ sơ đồ nối dây và giá trị điện áp nguồn.', 'Chạm tay vào hai cực nguồn để thử điện.', 'Tăng điện áp lên mức tối đa ngay từ đầu.'], 'B',
  r`Lắp sai một dây có thể làm **đoản mạch**: dòng điện rất lớn, dây nóng đỏ, cháy thiết bị. Vì vậy phải kiểm tra khi mạch **chưa có điện**, theo thứ tự:
- nối dây đúng sơ đồ, đúng cực $+$, $-$, không có hai đầu dây trần chạm nhau,
- điện áp nguồn đúng với giá trị ghi trên dụng cụ, thang đo của ampe kế, vôn kế đủ lớn,
- công tắc đang mở, tay khô, bàn không có nước.

Sau đó mới đóng mạch, bắt đầu từ điện áp **nhỏ nhất** rồi tăng dần.`,
  ['Nếu mạch lắp sai thì hỏng thiết bị hoặc cháy ngay lúc đóng, không kịp sửa.', '', 'Tuyệt đối không dùng tay thử điện. Muốn biết có điện hay không phải dùng bút thử điện hoặc vôn kế.', 'Dụng cụ có thể cháy vì quá điện áp. Luôn tăng từ mức nhỏ nhất.'],
  ['an-toan', { che: 'mach' }, 'Chọn thứ tự các thao tác trước khi đóng mạch.']),
nhu('dc-tn-6', { pa: ['Sai số do dụng cụ hỏng.', 'Sai số ngẫu nhiên do thao tác quan sát sai.', 'Sai số do nhiệt độ môi trường.', 'Sai số thứ nguyên.'], dap: 1,
  giai: r`Thước không hỏng, vật không đổi, chỉ có **thao tác đọc của người đo** là sai. Mắt lệch sang trái thì số đọc lệch một kiểu, lệch sang phải thì lệch kiểu khác, mỗi lần một khác, không theo quy luật. Đó là **sai số ngẫu nhiên**.

Độ lệch tính được: vật cách mặt thước khoảng $4\dv{mm}$, tia nhìn nghiêng $30^\circ$ thì số đọc lệch $4\cdot\tan30^\circ\approx2,3\dv{mm}$, lớn hơn hai khoảng chia. Cách sửa: đặt mắt **vuông góc** với mặt thước tại đầu vật, đo nhiều lần rồi lấy trung bình.`,
  vi: ['Thước vẫn tốt. Nhìn thẳng lại là đọc đúng ngay, nên lỗi không nằm ở dụng cụ.', '', 'Nhiệt độ làm thước dãn ra rất ít (thước thép $30\\dv{cm}$ nóng thêm $10^\\circ\\text{C}$ mới dài thêm khoảng $0,04\\dv{mm}$) và không liên quan đến chỗ đặt mắt.', 'Không có loại sai số nào tên như vậy. Thứ nguyên chỉ dùng để kiểm tra đơn vị của công thức.'] }),
tn('dung-xe', 'Tại sao các biển báo giới hạn tốc độ trên đường cao tốc thường có giá trị lớn hơn nhiều so với đường trong khu dân cư đông đúc?',
  ['Vì xe chạy trong khu dân cư có khối lượng lớn hơn.', 'Vì khu dân cư có nhiều tình huống bất ngờ, cần tốc độ thấp để quãng đường phanh ngắn lại.', 'Vì mặt đường khu dân cư không có lực ma sát.', 'Vì xe trên cao tốc không chịu tác dụng của quán tính.'], 'B',
  r`Quãng đường từ lúc thấy nguy hiểm đến lúc dừng: $$s=v_0t_{pu}+\dfrac{v_0^2}{2|a|}$$(1)
Lấy $t_{pu}=1\dv{s}$, $|a|=6\dv{m/s²}$:
- $50\dv{km/h}\approx13,9\dv{m/s}$: $s\approx13,9+16,1=30\dv{m}$.
- $100\dv{km/h}\approx27,8\dv{m/s}$: $s\approx27,8+64,3\approx92\dv{m}$.

Tốc độ gấp đôi mà quãng đường dừng gấp hơn 3 lần. Trong khu dân cư, trẻ em hay xe máy có thể lao ra ngay trước mũi xe vài chục mét nên phải chạy chậm. Cao tốc có dải phân cách, không có người đi bộ, tầm nhìn xa hàng trăm mét nên cho phép chạy nhanh hơn.`,
  ['Cùng một chiếc xe chạy ở hai nơi thì khối lượng vẫn thế. Gia tốc phanh trên đường ngang $|a|=\\mu g$ cũng không phụ thuộc khối lượng.', '', 'Không có ma sát thì xe không chạy, không phanh và không rẽ được.', 'Mọi vật có khối lượng đều có quán tính, ở đâu cũng vậy.'],
  ['phanh', { v: 50, t: 1, a: 6, D: 40 }, 'Đổi tốc độ 50 rồi 100 km/h, giữ nguyên các số khác, so hai quãng đường dừng.']),
nhu('dc-tn-24', { pa: ['lực li tâm đẩy người ra ngoài.', 'cơ thể có quán tính bảo toàn chuyển động thẳng ban đầu.', 'lực ma sát dưới sàn xe đẩy sang phải.', 'trọng lực thay đổi hướng.'],
  vi: ['Đứng ngoài đường nhìn vào thì không có vật nào đẩy người sang phải cả, người chỉ đi thẳng theo hướng cũ. “Lực li tâm” là lực người ta thêm vào khi lấy chiếc xe đang rẽ làm mốc, không có vật nào gây ra nó.', , 'Ma sát của sàn kéo chân sang **trái**, cùng hướng xe rẽ.', 'Trọng lực luôn thẳng đứng hướng xuống, xe rẽ hay không cũng vậy.'] }),
nhu('dc-tn-15', { pa: ['Vuông góc thẳng với bờ.', 'Chếch về phía thượng lưu (ngược chiều dòng nước).', 'Chếch về phía hạ lưu (xuôi chiều dòng nước).', 'Song song với dòng nước.'], sim: ['song', { che: 'pha', vt: 4, vn: 2, goc: 0 }, 'Phà 4 m/s, nước 2 m/s. Tìm góc chếch để vệt đi vuông góc với bờ.'] }),
tn('do-thi-vt', 'Quan sát hai đồ thị $v-t$ của hai xe máy khởi hành từ cùng vạch xuất phát: đồ thị của xe A nằm phía trên và có độ dốc lớn hơn xe B trong 5 s đầu. Nhận xét nào đúng?',
  ['Xe A có gia tốc lớn hơn và đi được quãng đường xa hơn xe B.', 'Xe B tăng tốc nhanh hơn xe A.', 'Hai xe có cùng gia tốc.', 'Xe A đang chuyển động chậm dần.'], 'A',
  r`Trên đồ thị $v-t$ đọc được hai thứ:
- **Độ dốc** là gia tốc $a=\dfrac{\Delta v}{\Delta t}$. Đường của A dốc hơn nên $a_A>a_B$.
- **Diện tích** dưới đường là quãng đường. Đường của A nằm trên nên diện tích lớn hơn, $s_A>s_B$.

Ví dụ $a_A=2,5\dv{m/s²}$, $a_B=1,5\dv{m/s²}$, sau $5\dv{s}$: $$s_A=\tfrac12\cdot2,5\cdot5^2=31,25\dv{m},\qquad s_B=\tfrac12\cdot1,5\cdot5^2=18,75\dv{m}$$(1)`,
  ['', 'Tăng tốc nhanh hay chậm xem ở độ dốc. Đường của B thoải hơn nên B tăng tốc chậm hơn.', 'Cùng gia tốc thì hai đường phải có độ dốc bằng nhau.', 'Chậm dần thì đường phải đi xuống. Đường của A đi lên.'],
  ['hai-xe', { che: 'bien', u1: 0, a1: 2.5, u2: 0, a2: 1.5, ten1: 'A', ten2: 'B' }, 'Kéo hai đường $v-t$ và nhìn hai xe chạy: đường dốc hơn thì vượt xa hơn.']),
nhu('dc-tn-17', { pa: ['trái đất hút viên phấn mạnh hơn nên gia tốc rơi tự do của phấn lớn hơn.', 'lực cản không khí tác dụng lên tờ giấy rất lớn so với trọng lượng của nó.', 'tờ giấy không chịu tác dụng của trọng lực.', 'viên phấn có thể tích lớn hơn.'],
  vi: ['Trái Đất hút viên phấn mạnh hơn thật ($P=mg$, khối lượng lớn hơn), nhưng phấn cũng khó tăng tốc hơn đúng bấy nhiêu lần: $a=\\dfrac Pm=g$, như nhau với mọi vật.', , 'Tờ giấy có khối lượng nên vẫn chịu trọng lực. Không có trọng lực thì nó lơ lửng chứ không rơi.', 'Thể tích không quyết định rơi nhanh hay chậm. Quả bóng bay to hơn viên phấn nhiều mà rơi rất chậm.'] }),
tn('ma-sat', 'Khi đi bộ trên sàn nhà vừa lau ướt, ta rất dễ bị trượt ngã. Biện pháp nào giúp tăng an toàn hiệu quả nhất?',
  ['Đi giày đế trơn bóng.', 'Đi dép có rãnh ma sát sâu hoặc lau khô sàn trước khi đi.', 'Chạy thật nhanh để giảm thời gian tiếp xúc.', 'Nhón gót chân khi bước đi.'], 'B',
  r`Khi bước, chân đạp sàn về phía sau, sàn đẩy lại chân về phía trước bằng **ma sát nghỉ**. Lực này không vượt quá $$F_{max}=\mu_nN$$(1)
Lớp nước ngăn đế dép chạm sàn nên $\mu_n$ tụt mạnh. Người $60\dv{kg}$ có $N=600\dv{N}$:
- sàn khô, đế cao su $\mu_n\approx0,7$: $F_{max}=420\dv{N}$,
- sàn ướt, đế phẳng $\mu_n\approx0,15$: $F_{max}=90\dv{N}$. Bước mạnh hơn thế là trượt.

Rãnh dưới đế cho nước thoát ra, cao su chạm lại được mặt sàn. Lau khô thì bỏ luôn lớp nước. Cả hai đều làm $\mu_n$ tăng lên.`,
  ['Đế trơn làm $\\mu_n$ nhỏ thêm nữa, càng dễ ngã.', '', 'Chạy thì mỗi bước đạp mạnh hơn, cần ma sát lớn hơn đúng lúc ma sát đang nhỏ.', 'Áp lực $N=mg$ không đổi nên ma sát tối đa không tăng. Đứng trên mũi chân lại khó giữ thăng bằng hơn.'],
  ['ma-sat', { che: 'day', cap: 'tu', mn: .15, mt: .1, m: 60, F: 80, g: 10 }, 'Kéo hệ số ma sát nghỉ từ 0,15 (sàn ướt) lên 0,7 (sàn khô) và xem lực lớn nhất trước khi trượt.']),
nhu('dc-tn-35', { pa: ['thép có khối lượng riêng nhỏ hơn nước biển.', 'khoang tàu rỗng chứa nhiều không khí làm khối lượng riêng trung bình của tàu nhỏ hơn nước biển.', 'động cơ tàu tạo ra lực đẩy hướng thẳng đứng lên trên.', 'nước biển không có lực hút lên tàu.'],
  giai: r`Vật nổi khi **khối lượng riêng trung bình** nhỏ hơn khối lượng riêng của chất lỏng. Vỏ tàu bằng thép nhưng bên trong phần lớn là không khí: $$\rho_{tb}=\dfrac{m_{\text{thép}}+m_{\text{khí}}+m_{\text{hàng}}}{V_{\text{cả tàu}}}$$(1)
Ví dụ tàu cả hàng nặng $5000\dv{tấn}$, thân tàu chiếm $12\,000\dv{m³}$: $$\rho_{tb}=\dfrac{5\,000\,000}{12\,000}\approx417\dv{kg/m³}<1025\dv{kg/m³}$$(2)
Tàu chỉ cần chìm $V_c=\dfrac{5\,000\,000}{1025}\approx4880\dv{m³}$ là lực đẩy đã bằng trọng lượng. Khi tàu thủng, nước tràn vào thế chỗ không khí, $\rho_{tb}$ tăng vượt nước biển và tàu chìm.`,
  vi: ['Thép có khối lượng riêng $7800\\dv{kg/m³}$, gấp hơn 7 lần nước biển. Thả một thỏi thép xuống là chìm ngay.', , 'Chân vịt đẩy tàu về phía trước theo phương ngang. Tắt máy tàu vẫn nổi.', 'Thứ hút tàu xuống là Trái Đất, không phải nước. Trọng lực vẫn tác dụng, chỉ là bị lực đẩy Archimedes cân bằng.'] }),
nhu('dc-tn-38', { pa: ['Đặt sát đầu mũi kéo.', 'Đặt ở chính giữa lưỡi kéo.', 'Đặt càng gần ốc trục xoay của kéo càng tốt.', 'Không phụ thuộc vào vị trí đặt.'] }),
nhu('dc-tn-19', { pa: ['giảm khối lượng cơ thể khi bay trên không.', 'tạo vận tốc ban đầu lớn theo phương ngang để tăng tầm bay xa.', 'tăng gia tốc trọng trường $g$.', 'giảm lực cản của không khí.'], dap: 1,
  vi: ['Khối lượng không đổi dù chạy, bay hay đứng yên.', '', '$g$ do Trái Đất và vị trí quyết định, khoảng $9,8\\dv{m/s²}$, chạy đà không làm nó đổi. Mà nếu $g$ tăng thì rơi nhanh hơn, nhảy được gần hơn.', 'Chạy càng nhanh lực cản càng lớn. Với cú nhảy ngắn chừng $1\\dv{s}$ thì lực cản ảnh hưởng ít, lợi ích chính là vận tốc ngang.'] }),
nhu('dc-tn-40', { pa: ['rút ngắn quãng đường đi.', 'giảm độ dốc để lực kéo cần thiết của động cơ nhỏ hơn và an toàn khi xuống dốc.', 'tăng lực cản của gió.', 'giảm thời gian di chuyển.'],
  vi: ['Ngược lại: đường quanh co dài hơn đường thẳng nhiều lần.', , 'Lực cản gió cản xe chạy, không ai thiết kế đường để tăng nó.', 'Đường dài hơn nên thường lâu hơn. Đổi lại lực kéo cần ít hơn, xe tải nặng mới leo nổi.'] })
],
ds: [
ds('do-thi-dt', 'Một học sinh ghi lại bảng số liệu chuyển động của một xe đồ chơi chạy pin trên đường thẳng như sau:', [
  ['Trong suốt 8 s quan sát, xe đồ chơi chuyển động thẳng đều.', true, r`Cứ mỗi $2\dv{s}$ độ dịch chuyển đều tăng thêm $1,2\dv{m}$. Trong những khoảng thời gian bằng nhau xe đi được những đoạn bằng nhau, đó là chuyển động thẳng đều.`],
  ['Tốc độ chuyển động của xe là 0,6 m/s.', true, r`$$v=\dfrac{\Delta d}{\Delta t}=\dfrac{4,8-0}{8-0}=0,6\dv{m/s}$$(1)
Lấy cột nào cũng ra vậy: $\dfrac{1,2}{2}=\dfrac{2,4}{4}=\dfrac{3,6}{6}=0,6$.`],
  [r`Đồ thị biểu diễn $d-t$ từ bảng số liệu trên là một đường cong parabol.`, false, r`$d=0,6t$ là hàm bậc nhất nên đồ thị là **đường thẳng** qua gốc toạ độ, độ dốc $0,6$. Đường parabol $d=\tfrac12at^2$ chỉ có khi xe nhanh dần đều; khi đó các đoạn đi được phải dài dần ra.`],
  ['Nếu giữ nguyên tốc độ này, sau 10 s xe sẽ đi được 6,0 m.', true, r`$$d=vt=0,6\cdot10=6,0\dv{m}$$(2)`]
], ['do-thi', { che: 'dt', pts: [[0, 0], [2, 1.2], [4, 2.4], [6, 3.6], [8, 4.8]] }, 'Năm điểm của bảng nằm trên một đường thẳng. Kéo một điểm lệch đi để thấy khi nào xe không còn chạy đều.'],
  { bang: [['Thời gian $t$ (s)', '0', '2', '4', '6', '8'], ['Độ dịch chuyển $d$ (m)', '0', '1,2', '2,4', '3,6', '4,8']] }),
ds('ma-sat', 'Khi phân tích tác dụng của hệ thống phanh ABS (chống bó cứng phanh) trên ô tô hiện đại:', [
  ['Khi bánh xe bị bó cứng và trượt lết trên đường, xe rất dễ bị mất lái khi đánh vô lăng.', true, r`Bánh trượt thì ma sát trượt luôn ngược chiều **vận tốc trượt**, tức ngược hướng xe đang lao tới, dù bánh có quay sang hướng nào. Không còn lực ngang nên xe cứ đi thẳng.`],
  ['Hệ thống ABS giúp bánh xe duy trì trạng thái lăn kết hợp ma sát nghỉ, giúp người lái vẫn điều khiển được hướng xe khi phanh gấp.', true, r`ABS đo tốc độ quay của từng bánh. Bánh sắp khoá thì nhả phanh một chút rồi bóp lại, hơn chục lần mỗi giây. Bánh còn lăn nên chỗ chạm đường là **ma sát nghỉ**, vừa lớn hơn ($\mu_n>\mu_t$) vừa có thể hướng sang bên để đổi hướng xe.`],
  ['Trên đường trơn ướt, lực ma sát giữa lốp xe và mặt đường giảm nên quãng đường phanh sẽ ngắn hơn đường khô.', false, r`Vế đầu đúng, vế sau sai. $$s=\dfrac{v_0^2}{2\mu g}$$(1)
$\mu$ giảm thì $s$ **dài ra**. Xe chạy $20\dv{m/s}$, $g=10\dv{m/s²}$: đường khô $\mu=0,8$ cần $25\dv{m}$, đường ướt $\mu=0,4$ cần $50\dv{m}$.`],
  ['Việc kiểm tra độ mòn gai lốp định kì giúp đảm bảo lực ma sát bám đường an toàn.', true, r`Gai lốp dẫn nước ra ngoài để cao su chạm được mặt đường. Lốp mòn thì trượt trên màng nước, ABS cũng không cứu được vì ABS chỉ tận dụng ma sát sẵn có. Độ sâu gai dưới $1,6\dv{mm}$ là phải thay.`]
], ['abs', { v: 60, duong: 'uot', lai: 20, D: 25 }, 'Hai xe cùng phanh và cùng đánh lái: xe khoá bánh trượt thẳng, xe có ABS vòng tránh được.'])
],
tln: [
tln('sai-so', 'Một nhóm học sinh đo thời gian 3 lần được: 2,50 s; 2,54 s; 2,46 s. Giá trị trung bình của phép đo là bao nhiêu giây?', 2.5, 's',
  { biet: [r`$t_1=2,50\dv{s}$; $t_2=2,54\dv{s}$; $t_3=2,46\dv{s}$`], tim: r`$\tb t$`, buoc: [
    ['Cộng các lần đo rồi chia cho số lần', r`$$\tb t=\dfrac{t_1+t_2+t_3}{3}=\dfrac{2,50+2,54+2,46}{3}=\dfrac{7,50}{3}=2,50\dv{s}$$(1)`],
    ['Tính thêm sai số để biết tin được tới đâu', r`$$|2,50-2,50|=0\qquad|2,50-2,54|=0,04\qquad|2,50-2,46|=0,04$$$$\tb{\Delta t}=\dfrac{0+0,04+0,04}{3}\approx0,03\dv{s}$$(2)
Viết kết quả (chưa kể sai số dụng cụ): $t=2,50\pm0,03\dv{s}$.`]],
    thu: r`Lần 2 lớn hơn trung bình $0,04$, lần 3 nhỏ hơn đúng $0,04$: hai độ lệch bù nhau.`, dap: r`$\tb t=2,50\dv{s}$`, goi: ['Cộng ba lần đo rồi chia cho 3.'], kq: { t: 2.5 },
    sai: x => `Nếu trung bình là ${so(x, 3)} s thì tổng ba lần đo phải là ${so(3 * x, 3)} s, trong khi 2,50 + 2,54 + 2,46 = 7,50 s.`,
    nham: [[7.5, 'Mới cộng, chưa chia cho 3.'], [3.75, 'Chia nhầm cho 2. Có ba lần đo.'], [2.54, 'Đó là lần đo lớn nhất, chưa phải trung bình.']] },
  ['sai-so', { dung: 'tay', A: [2.5, 2.54, 2.46] }, 'Ba số đã nạp sẵn. Đo thêm vài lần xem trung bình đổi ra sao.'], { sai: .004 }),
tln('do-dich-chuyen', 'Một người đi thang máy từ tầng 1 lên tầng 5 cao 16 m mất 8 s, sau đó đi bộ ngang hành lang 12 m mất 12 s. Độ lớn độ dịch chuyển tổng hợp của người đó là bao nhiêu mét?', 20, 'm',
  (g => ({ ...g, biet: [r`đi lên $16\dv{m}$ trong $8\dv{s}$`, r`đi ngang $12\dv{m}$ trong $12\dv{s}$`], buoc: [
    ['Vẽ hình', 'Đi thẳng đứng từ $A$ lên $B$ rồi đi ngang từ $B$ sang $C$. Hai chặng vuông góc với nhau, độ dịch chuyển là cạnh huyền $AC$.'],
    ['Dùng định lí Pythagore', r`$$d=\sqrt{AB^2+BC^2}=\sqrt{16^2+12^2}=\sqrt{400}=20\dv{m}$$(1)`],
    ['So với quãng đường', r`Quãng đường $s=16+12=28\dv{m}$. Cả chuyến mất $8+12=20\dv{s}$ nên tốc độ trung bình $\dfrac{28}{20}=1,4\dv{m/s}$, còn vận tốc trung bình có độ lớn $\dfrac{20}{20}=1\dv{m/s}$. Đề chỉ hỏi độ dịch chuyển nên không cần dùng thời gian.`]] }))(G('do-dich-chuyen', { a: 16, b: 12 })),
  ['do-dich-chuyen', { dung: true, a: 16, b: 12, h1: 90, goc: -90, t1: 8, t2: 12 }, 'Toà nhà cắt đôi: đi thang máy lên rồi đi dọc hành lang. Kéo tầng và cuối hành lang để đổi hai chặng.']),
tln('roi', r`Một vật nặng 2 kg được thả rơi tự do từ tầng thượng cao 20 m ($g=10\dv{m/s²}$). Thời gian để vật chạm đất là bao nhiêu giây?`, 2, 's',
  (g => ({ ...g, biet: [r`$h=20\dv{m}$`, r`$g=10\dv{m/s²}$`, r`$m=2\dv{kg}$ (không dùng tới)`], buoc: [...g.buoc, ['Vì sao không cần khối lượng', r`Gia tốc rơi tự do $a=\dfrac Pm=\dfrac{mg}{m}=g$: khối lượng tự triệt tiêu. Vật $2\dv{kg}$ hay $20\dv{kg}$ đều rơi mất chừng ấy thời gian khi bỏ qua lực cản.`]], goi: ['Rơi tự do từ trạng thái nghỉ: quãng đường và thời gian liên hệ thế nào?', 'Khối lượng 2 kg có ảnh hưởng đến thời gian rơi không?'], nham: [[4, 'Quên lấy căn bậc hai: $\\dfrac{2h}{g}=4$ là $t^2$.'], [1.41, 'Thiếu số 2: $h=\\tfrac12gt^2$ nên $t=\\sqrt{\\dfrac{2h}{g}}$.'], [20, 'Đó là tốc độ lúc chạm đất ($v=gt=20\\dv{m/s}$).']] }))(G('roi', { h: 20, g: 10 }, { hoi: 't' })),
  ['roi', { a: 'ta', b: 'bi', kk: false, h: 20, g: 10 }, 'Thả quả tạ 5 kg cùng viên bi, đọc thời gian chạm đất của từng vật.']),
tln('moment', 'Một tay nắm cửa cách bản lề 0,75 m. Nếu người đẩy vuông góc vào tay nắm cửa với lực 12 N thì moment lực tạo ra bằng bao nhiêu N · m?', 9, 'N·m', G('moment', { F: 12, d: .75 }), ['don-bay', { che: 'cua', F: 12, d: .75 }, 'Kéo chỗ đẩy lại gần bản lề: cùng 12 N mà moment nhỏ dần.'])
],
tl: [
tl('phep-do', 'Hai bạn An và Bình cùng đo đường kính một sợi dây đồng nhỏ bằng thước thẳng có độ chia nhỏ nhất 1 mm. An đo trực tiếp 1 sợi dây, còn Bình quấn 20 vòng sát nhau lên thân bút chì rồi đo bề rộng 20 vòng và chia cho 20. Cách làm của bạn nào cho kết quả chính xác hơn? Vì sao?',
  { biet: [r`ĐCNN $1\dv{mm}$, sai số dụng cụ $0,5\dv{mm}$`, r`Bình đo $20$ vòng rồi chia $20$`], tim: 'cách nào chính xác hơn, vì sao', buoc: [
    ['Cách của An', r`Gọi $d$ là đường kính dây. An đọc thẳng $d$ trên thước nên $$\Delta d_{An}=0,5\dv{mm}$$(1)
Dây nhỏ, chẳng hạn $d=0,8\dv{mm}$, thì sai số tỉ đối $\delta_{An}=\dfrac{0,5}{0,8}\approx63\%$. Đường kính còn nhỏ hơn một khoảng chia, đọc trên thước gần như đoán.`],
    ['Cách của Bình', r`Bình đo bề rộng $L=20d$ với cùng sai số $0,5\dv{mm}$, rồi chia: $$d=\dfrac{L}{20}\Rightarrow\Delta d_{\text{Bình}}=\dfrac{\Delta L}{20}=\dfrac{0,5}{20}=0,025\dv{mm}$$(2)
Với $d=0,8\dv{mm}$: $\delta_{\text{Bình}}=\dfrac{0,025}{0,8}\approx3,1\%$.`],
    ['So sánh', r`$$\dfrac{\Delta d_{An}}{\Delta d_{\text{Bình}}}=\dfrac{0,5}{0,025}=20$$(3)
Sai số của thước được chia đều cho 20 vòng nên cách của Bình chính xác hơn 20 lần.`],
    ['Điều kiện để cách của Bình đúng', 'Các vòng phải quấn sát nhau, không hở và không chồng lên nhau. Hở một chút là bề rộng lớn hơn $20d$.']],
    thu: r`Tính bằng số khác: dây $0,5\dv{mm}$, 20 vòng rộng $10\dv{mm}$, sai số tỉ đối $\dfrac{0,5}{10}=5\%$; đo một sợi thì $\dfrac{0,5}{0,5}=100\%$. Vẫn gấp 20 lần.`,
    dap: 'Cách của Bình chính xác hơn, sai số nhỏ đi 20 lần', goi: ['Sai số của thước trong hai lần đo có bằng nhau không?', 'Bình chia kết quả cho 20 thì sai số cũng được chia cho bao nhiêu?'] },
  [[.25, 'Kết luận đúng: cách của Bình chính xác hơn'], [.25, 'Chỉ ra An đo vật nhỏ hơn hoặc cỡ độ chia nhỏ nhất nên sai số tỉ đối rất lớn'], [.25, r`Chỉ ra sai số của Bình được chia cho 20: $\Delta d=\dfrac{\Delta L}{20}$`], [.25, 'So sánh sai số tỉ đối hai cách bằng số hoặc lập luận rõ ràng']],
  ['thuoc', { che: 'quan', n: 1, d: .8 }, 'Quấn dần từ 1 lên 20 vòng, đọc số đo và sai số tỉ đối ở mỗi mức.']),
nhu('dc-tl-4', { q: 'Một người đi xe máy với tốc độ 36 km/h phát hiện đèn đỏ phía trước cách 20 m. Thời gian phản ứng của người này là 0,5 s, lực hãm phanh tạo gia tốc tối đa có độ lớn 4 m/s². Người đó có dừng lại trước vạch dừng đèn đỏ an toàn không? Tính toán để chứng minh.',
  giai: { ...G('dung-xe', { v: 36, t: .5, a: 4, D: 20 }), tim: 'người đó có dừng trước vạch không', buoc: [
    ['Đổi đơn vị', r`$$v_0=\dfrac{36}{3,6}=10\dv{m/s}$$(1)`],
    ['Quãng đường trong lúc phản ứng', r`Chưa đạp phanh, xe vẫn chạy đều: $$s_1=v_0t=10\cdot0,5=5\dv{m}$$(2)`],
    ['Quãng đường phanh', r`Từ $v^2-v_0^2=2as$ với $v=0$, $a=-4\dv{m/s²}$: $$s_2=\dfrac{0-10^2}{2\cdot(-4)}=12,5\dv{m}$$(3)`],
    ['So với khoảng cách tới vạch', r`$$s=s_1+s_2=5+12,5=17,5\dv{m}<20\dv{m}$$(4)
Xe dừng trước vạch, còn cách $2,5\dv{m}$.`]],
    thu: r`Phản ứng tối đa cho phép: $10t+12,5\le20\Rightarrow t\le0,75\dv{s}$. Người này phản ứng $0,5\dv{s}$ nên kịp.`, dap: r`Dừng an toàn: $s=17,5\dv{m}<20\dv{m}$, còn cách vạch $2,5\dv{m}$` },
  thang: [[.25, r`Đổi đúng $36\dv{km/h}=10\dv{m/s}$`], [.25, r`Tính đúng quãng đường phản ứng $5\dv{m}$`], [.25, r`Tính đúng quãng đường phanh $12,5\dv{m}$`], [.25, r`Tổng $17,5\dv{m}<20\dv{m}$, kết luận dừng an toàn`]] }),
tl('acsimet', 'Giải thích vì sao khi đóng đinh vào gỗ, ta phải dùng búa nặng gõ mạnh thay vì ấn nhẹ bằng tay; và vì sao chiếc thuyền chở quá tải trọng quy định lại rất dễ bị chìm khi gặp sóng?',
  { tim: 'giải thích hai hiện tượng', buoc: [
    ['Vì sao phải dùng búa gõ mạnh', r`Gỗ chỉ bị xuyên khi áp suất ở mũi đinh vượt sức chịu của nó: $$p=\dfrac FS$$(1)
Mũi đinh đã có $S$ rất nhỏ, còn phải có $F$ đủ lớn. Búa nặng vung nhanh đang có vận tốc $v$, khi chạm đinh thì dừng lại trong thời gian $\Delta t$ rất ngắn. Theo định luật II và III Newton, lực búa tác dụng lên đinh là $$F=\dfrac{m\,\Delta v}{\Delta t}$$(2)`],
    ['Ước lượng bằng số', r`Búa $0,5\dv{kg}$, chạm đinh ở $5\dv{m/s}$, dừng trong $0,002\dv{s}$: $$F=\dfrac{0,5\cdot5}{0,002}=1250\dv{N}$$(3)
Lực này gấp cả chục lần lực ngón tay ấn được (khoảng $100\dv{N}$). $m$ lớn, $v$ lớn, $\Delta t$ nhỏ đều làm $F$ lớn, nên búa phải nặng và gõ phải mạnh.`],
    ['Vì sao thuyền quá tải dễ chìm', r`Thuyền nổi khi lực đẩy Archimedes bằng trọng lượng: $$\rho gV_c=mg\Rightarrow V_c=\dfrac{m}{\rho}$$(4)
Chở thêm hàng thì $m$ tăng, phần chìm $V_c$ phải tăng theo, mép thuyền tụt xuống sát mặt nước.`],
    ['Khi gặp sóng', r`Sóng cao hơn mép thuyền là nước tràn vào. Nước vào làm $m$ tăng thêm, thuyền chìm sâu hơn, nước càng vào nhanh. Khi thuyền chìm hết mà $\rho gV<P$ thì lực đẩy không thể tăng nữa, thuyền chìm hẳn. Hàng xếp cao còn nâng trọng tâm lên, thuyền dễ lật.

Ví dụ thuyền có mặt cắt ngang $8\dv{m²}$: mỗi $800\dv{kg}$ hàng làm thuyền chìm thêm $\dfrac{0,8}{8}=0,1\dv{m}$. Mép thuyền còn cao $30\dv{cm}$ mà chở thừa $1600\dv{kg}$ thì chỉ còn $10\dv{cm}$.`]],
    dap: 'Búa nặng gõ mạnh tạo lực va chạm lớn, áp suất ở mũi đinh vượt sức chịu của gỗ. Thuyền quá tải chìm sâu, mép thuyền sát mặt nước nên sóng tràn vào làm chìm',
    goi: ['Búa đang chuyển động nhanh mà dừng lại rất nhanh thì lực giữa búa và đinh lớn hay nhỏ? Dùng $F=ma$.', 'Thuyền nổi khi lực đẩy bằng trọng lượng. Trọng lượng tăng thì phần chìm thay đổi thế nào?'] },
  [[.25, r`Nêu búa nặng, vận tốc lớn, dừng nhanh nên lực va chạm $F=\dfrac{m\Delta v}{\Delta t}$ lớn`], [.25, 'Nêu mũi đinh nhọn, lực lớn nên áp suất lớn, xuyên được gỗ; tay ấn không đủ lực'], [.25, 'Nêu thuyền chở nặng thì phần chìm tăng để lực đẩy cân bằng trọng lượng, mép thuyền sát mặt nước'], [.25, 'Nêu sóng tràn nước vào làm thuyền nặng thêm, trọng lượng vượt lực đẩy tối đa nên chìm']],
  ['tau-noi', { che: 'tau', M: 8000 }, 'Chất thêm hàng và nhìn mép tàu tụt dần xuống mặt nước. Phần đóng đinh có mô phỏng riêng tên “Áp suất: đầu nhọn và đầu tù”.'], { sim2: ['dinh', { che: 'dinh', F: 200 }] })
]
});
})();
