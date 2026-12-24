/* Đề luyện tập số 06 */
(() => {
const { ds, tn, tln, tl } = VL.B, G = VL.giai, { nhu } = VL.K, r = VL.R, { so, tx } = VL;
VL.themDe('d06', 'Đề luyện tập số 06', {
tn: [
nhu('dc-tn-1', { q: 'Khi thực hiện thí nghiệm đo gia tốc rơi tự do, một bạn thu được một giá trị lệch hẳn so với các lần còn lại do bấm nhầm đồng hồ. Để đảm bảo tính trung thực và chính xác khoa học, bạn đó nên làm gì?',
  pa: ['Tự ý sửa số liệu cho giống các lần trước.', 'Bỏ qua không ghi lại và không báo cáo.', 'Ghi chú nguyên nhân sai sót và đo bổ sung lại.', 'Lấy luôn số liệu sai đó để tăng số lần đo.'] }),
tn('an-toan', 'Khi sử dụng bình thủy tinh đựng hóa chất dễ bay hơi gần nguồn nhiệt trong phòng thí nghiệm Vật lí, thao tác nào thể hiện ý thức an toàn đúng đắn?',
  ['Đặt sát đèn cồn để quan sát cho rõ.', 'Đậy kín nắp hoặc giữ khoảng cách an toàn với nguồn nhiệt.', 'Dùng tay không cầm trực tiếp bình đang đun.', 'Đổ thẳng hóa chất vào bồn rửa khi còn nóng.'], 'B',
  r`Muốn có cháy phải đủ ba thứ: **chất cháy**, **oxi** và **nguồn nhiệt**. Hoá chất dễ bay hơi (cồn, xăng, ete…) bốc hơi ngay ở nhiệt độ phòng, hơi trộn với không khí thành hỗn hợp bắt lửa. Hơi cồn chẳng hạn gặp lửa là cháy khi chất lỏng mới khoảng $17^\circ\text{C}$.

- Đậy kín nắp: hơi không thoát ra, mất chất cháy.
- Giữ xa nguồn nhiệt: hơi loãng đi trước khi gặp lửa, mất nguồn nhiệt.

Bỏ được một trong ba thứ là không cháy được, nên phương án B đúng.`,
  ['Đèn cồn vừa làm chất lỏng bay hơi nhanh hơn, vừa có sẵn ngọn lửa để châm cháy đám hơi đó.', '', 'Thuỷ tinh nóng nhìn y như thuỷ tinh nguội. Chạm tay trần là bỏng, giật mình đánh rơi thì vỡ bình và đổ hoá chất. Phải dùng kẹp hoặc găng cách nhiệt.', 'Chất nóng gặp nước lạnh dễ bắn toé, hơi độc bay lên và làm ô nhiễm nước thải. Phải để nguội rồi đổ vào bình thu gom.'],
  ['an-toan', { che: 'hoa' }, 'Thử từng thao tác với bình hoá chất và xem hậu quả.']),
nhu('dc-tn-4', { pa: ['Đồng hồ treo tường có kim giây.', 'Đồng hồ đeo tay thông thường.', 'Cổng quang điện kết hợp đồng hồ đo thời gian hiện số.', 'Thước dây kết hợp đếm nhẩm.'] }),
nhu('dc-tn-9', { q: 'Một người đi siêu thị từ nhà đến cửa hàng cách 500 m, mua đồ rồi đi bộ quay về đúng nhà mình. Đại lượng nào phản ánh đúng tổng quãng đường người đó đã đi bộ tiêu hao năng lượng?' }),
nhu('dc-tn-29'),
nhu('dc-tn-12'),
nhu('dc-tn-10'),
nhu('dc-tn-27'),
nhu('dc-tn-23', { sim: ['quan-tinh', { che: 'sau', tua: false }, 'Lần này xem cảnh bị đâm từ phía sau: bật tựa đầu và so góc gập của cổ.'] }),
nhu('dc-tn-37'),
nhu('dc-tn-34'),
tn('acsimet', 'Một chiếc thuyền phao chở người qua sông có khả năng nổi trên mặt nước là nhờ',
  ['khối lượng riêng trung bình của thuyền và người nhỏ hơn khối lượng riêng của nước.', 'trọng lượng của thuyền luôn bằng 0.', 'lực cản của nước đẩy thuyền lên.', 'tốc độ dòng chảy lớn.'], 'A',
  r`Nhấn chìm hẳn thuyền xuống nước thì hai lực đối nhau là $$P=\rho_{tb}gV,\qquad F_A=\rho_{n}gV$$(1)
Nếu $\rho_{tb}<\rho_n$ thì $F_A>P$: thuyền bị đẩy lên, nhô khỏi mặt nước cho tới khi phần chìm vừa đủ để $F_A=P$.

Ví dụ thuyền phao thể tích $0,8\dv{m³}$, cả thuyền và người nặng $250\dv{kg}$: $$\rho_{tb}=\dfrac{250}{0,8}\approx313\dv{kg/m³}<1000\dv{kg/m³}$$(2)
Phần chìm chỉ cần $V_c=\dfrac{250}{1000}=0,25\dv{m³}$, chưa tới một phần ba thuyền.`,
  ['', 'Thuyền có khối lượng nên luôn có trọng lượng $P=mg$. Trọng lượng đó được lực đẩy Archimedes cân bằng chứ không biến mất.', 'Lực cản của nước chỉ có khi thuyền chuyển động so với nước và ngược chiều chuyển động. Thuyền đứng yên trên hồ vẫn nổi.', 'Hồ nước lặng thuyền vẫn nổi. Dòng chảy chỉ đẩy thuyền trôi đi.'],
  ['acsimet', { che: 'tha', vat: 'phao' }, 'Thả người không phao rồi người đeo phao: chỉ khác khối lượng riêng trung bình.'])
],
ds: [
ds('sai-so', r`Một nhóm học sinh thực hành đo tốc độ chuyển động của xe lăn trên máng nghiêng bằng cổng quang điện. Nhóm đo 3 lần trên cùng đoạn đường $s=0,500\dv{m}$ thu được thời gian: 0,80 s; 0,82 s; 0,78 s.`, [
  ['Việc sử dụng cổng quang điện giúp giảm đáng kể sai số do phản xạ tay người bấm đồng hồ.', true, r`Xe chắn tia sáng là đồng hồ tự chạy, tự dừng. Phản xạ tay lệch cỡ $0,1$ đến $0,2\dv{s}$, bằng $12$ đến $25\%$ của $0,8\dv{s}$, còn cổng quang chỉ lệch cỡ $0,001\dv{s}$.`],
  ['Thời gian trung bình xe đi hết đoạn đường là 0,80 s.', true, r`$$\tb t=\dfrac{0,80+0,82+0,78}{3}=\dfrac{2,40}{3}=0,80\dv{s}$$(1)`],
  ['Để tính tốc độ trung bình chính xác, chỉ cần lấy kết quả của lần đo đầu tiên.', false, r`Lần đầu tình cờ đúng bằng trung bình, nhưng nếu chỉ đo một lần thì không cách nào biết nó lệch bao nhiêu. Phải đo nhiều lần mới tính được trung bình và sai số: $$|0,80-0,80|=0\qquad|0,80-0,82|=0,02\qquad|0,80-0,78|=0,02$$$$\tb{\Delta t}=\dfrac{0+0,02+0,02}{3}\approx0,013\dv{s}$$(2)`],
  ['Tốc độ trung bình của xe lăn trên đoạn đường đó là 0,625 m/s.', true, r`$$\tb v=\dfrac{s}{\tb t}=\dfrac{0,500}{0,80}=0,625\dv{m/s}$$(3)`]
], ['sai-so', { dung: 'cong', A: [.8, .82, .78], s: .5 }, 'Ba số liệu của đề đã nạp sẵn. Đổi sang bấm tay để thấy các chấm tản ra.']),
ds('dung-xe', r`Một người lái ô tô đang chạy với tốc độ 72 km/h (20 m/s) trên đường cao tốc thì thấy phía trước có tai nạn cách 65 m. Thời gian phản ứng của người lái là 0,5 s, sau đó xe phanh gấp với gia tốc có độ lớn tối đa 4 m/s².`, [
  ['Trong 0,5 s phản ứng, xe vẫn tiếp tục chạy đều thêm được 10 m.', true, r`Chân chưa đạp phanh nên vận tốc giữ nguyên: $$s_1=v_0t=20\cdot0,5=10\dv{m}$$(1)`],
  ['Nếu người lái sử dụng điện thoại khi lái xe, thời gian phản ứng tăng lên sẽ làm tăng nguy cơ tai nạn.', true, r`$s_1=v_0t$ tỉ lệ thuận với thời gian phản ứng. Mắt rời đường $2\dv{s}$ để đọc tin nhắn là xe đi $20\cdot2=40\dv{m}$ mà không ai nhìn.`],
  ['Quãng đường xe trượt thêm từ lúc đạp phanh đến khi dừng hẳn là 50 m.', true, r`Từ $v^2-v_0^2=2as$ với $v=0$, $a=-4\dv{m/s²}$: $$s_2=\dfrac{0-20^2}{2\cdot(-4)}=\dfrac{400}{8}=50\dv{m}$$(2)`],
  ['Xe sẽ không kịp dừng lại và đâm vào hiện trường tai nạn phía trước.', false, r`$$s=s_1+s_2=10+50=60\dv{m}<65\dv{m}$$(3)
Xe dừng cách hiện trường $5\dv{m}$. Ngưỡng nguy hiểm: $20t+50=65$ khi $t=0,75\dv{s}$. Phản ứng chậm hơn $0,75\dv{s}$ là đâm.`]
], ['phanh', { v: 72, t: .5, a: 4, D: 65 }, 'Kéo thời gian phản ứng lên dần để tìm lúc xe bắt đầu không dừng kịp.'])
],
tln: [
tln('sai-so', 'Quan sát một thước đo có giới hạn đo 30 cm và độ chia nhỏ nhất 1 mm. Nếu lấy sai số dụng cụ bằng một nửa độ chia nhỏ nhất thì sai số dụng cụ là bao nhiêu milimét?', .5, 'mm',
  { biet: [r`giới hạn đo $30\dv{cm}$`, r`độ chia nhỏ nhất $1\dv{mm}$`], tim: r`sai số dụng cụ $\Delta A_{dc}$`, buoc: [
    ['Chọn đúng số liệu', 'Giới hạn đo cho biết thước đo được vật dài tối đa bao nhiêu, không quyết định sai số. Sai số dụng cụ tính theo **độ chia nhỏ nhất** (ĐCNN).'],
    ['Lấy một nửa độ chia nhỏ nhất', r`$$\Delta A_{dc}=\dfrac{\text{ĐCNN}}{2}=\dfrac{1}{2}=0,5\dv{mm}$$(1)`],
    ['Ý nghĩa', r`Mép vật nằm giữa hai vạch thì ta đọc theo vạch gần hơn, nên lệch nhiều nhất là nửa khoảng chia. Vật đọc được $64\dv{mm}$ thì viết $L=64,0\pm0,5\dv{mm}$.`]],
    thu: r`Hai lần $0,5\dv{mm}$ bằng đúng một khoảng chia $1\dv{mm}$.`, dap: r`$\Delta A_{dc}=0,5\dv{mm}$`, goi: ['Trong hai con số 30 cm và 1 mm, con số nào liên quan đến việc đọc chính xác tới đâu?'], kq: { D: .5 },
    sai: x => `Nếu sai số là ${so(x, 3)} mm thì hai lần sai số là ${so(2 * x, 3)} mm, trong khi khoảng cách giữa hai vạch liền nhau là 1 mm.`,
    nham: [[1, 'Đó là cả độ chia nhỏ nhất. Đề yêu cầu lấy một nửa.'], [15, 'Đó là một nửa giới hạn đo. Sai số dụng cụ tính theo độ chia nhỏ nhất.'], [150, 'Đó là một nửa giới hạn đo. Sai số dụng cụ tính theo độ chia nhỏ nhất.'], [.05, 'Đó là số đo theo xentimét. Đề hỏi theo milimét.']] },
  ['thuoc', { che: 'mat', L: 6.43, x: 6.43, lup: true }, 'Đầu bút rơi vào giữa hai vạch. Nhìn kính lúp: đọc về vạch gần nhất thì lệch nhiều nhất nửa vạch.']),
tln('do-dich-chuyen', 'Một học sinh đi xe đạp từ nhà đến trường hết 15 phút theo con đường cong dài 3 km, biết khoảng cách chim bay từ nhà đến trường là 2,4 km. Tốc độ trung bình của học sinh theo đường đi thực tế là bao nhiêu km/h?', 12, 'km/h',
  { biet: [r`$s=3\dv{km}$ (đường cong)`, r`$d=2,4\dv{km}$ (đường chim bay)`, r`$t=15\dv{phút}$`], tim: r`tốc độ trung bình $\tb v$`, buoc: [
    ['Đổi thời gian ra giờ', r`$$t=15\dv{phút}=\dfrac{15}{60}=0,25\dv{h}$$(1)`],
    ['Chọn đúng độ dài', r`Tốc độ trung bình dùng **quãng đường** thật sự đã đi: $s=3\dv{km}$. Khoảng cách chim bay $2,4\dv{km}$ là độ lớn độ dịch chuyển, dùng cho vận tốc trung bình.`],
    ['Tính tốc độ trung bình', r`$$\tb v=\dfrac{s}{t}=\dfrac{3}{0,25}=12\dv{km/h}$$(2)`]],
    thu: r`Mỗi phần tư giờ đi $3\dv{km}$, một giờ có bốn phần tư nên đi $12\dv{km}$. Đạp xe $12\dv{km/h}$ là hợp lí.`, dap: r`$\tb v=12\dv{km/h}$`, goi: ['Đề hỏi tốc độ theo đường đi thực tế. Dùng 3 km hay 2,4 km?', 'Đổi 15 phút ra giờ.'], kq: { v: 12 },
    sai: x => `Đi ${so(x, 2)} km/h trong 0,25 h thì được ${so(x * .25, 2)} km, khác 3 km của đề.`,
    nham: [[9.6, 'Đó là độ lớn vận tốc trung bình, tính từ đường chim bay 2,4 km. Đề hỏi theo đường đi thực tế.'], [.2, 'Đó là kilômét mỗi phút. Phải đổi 15 phút ra giờ.'], [45, 'Nhân quãng đường với thời gian. Tốc độ là quãng đường chia thời gian.'], [3.33, 'Đó là số đo theo m/s. Đề hỏi km/h.']] },
  ['do-dich-chuyen', { che: 'cong', s0: 3, d0: 2.4, dv: 'km', tv: 'h', tg: .25 }, 'Đường đi 3 km và đường chim bay 2,4 km đã vẽ sẵn. Cho chạy và so tốc độ với vận tốc.']),
tln('nem-xien', 'Trong trò chơi ném bóng vào rổ từ mặt đất với cùng tốc độ ban đầu, góc ném nào (theo đơn vị độ) so với phương ngang giúp bóng đạt tầm bay xa nhất (bỏ qua lực cản)?', 45, '°',
  { biet: [r`cùng $v_0$, ném từ mặt đất, bỏ qua lực cản`], tim: r`góc $\alpha$ để tầm xa $L$ lớn nhất`, buoc: [
    ['Tách vận tốc ban đầu', r`$$v_{0x}=v_0\cos\alpha,\qquad v_{0y}=v_0\sin\alpha$$(1)
Theo phương ngang bóng chuyển động đều. Theo phương thẳng đứng bóng chuyển động biến đổi đều với gia tốc $-g$.`],
    ['Tính thời gian bay', r`Bóng về lại mặt đất khi $y=v_{0y}t-\tfrac12gt^2=0$: $$t=\dfrac{2v_0\sin\alpha}{g}$$(2)`],
    ['Tính tầm xa', r`$$L=v_{0x}t=v_0\cos\alpha\cdot\dfrac{2v_0\sin\alpha}{g}=\dfrac{v_0^2\sin2\alpha}{g}$$(3)
(dùng $2\sin\alpha\cos\alpha=\sin2\alpha$).`],
    ['Tìm góc cho tầm xa lớn nhất', r`$v_0$ và $g$ không đổi, $\sin2\alpha$ lớn nhất bằng 1: $$2\alpha=90^\circ\Rightarrow\alpha=45^\circ,\qquad L_{max}=\dfrac{v_0^2}{g}$$(4)`]],
    thu: r`Thử hai góc hai bên: $\sin(2\cdot40^\circ)=\sin(2\cdot50^\circ)\approx0,985<1$. Lệch về phía nào tầm xa cũng giảm.`, dap: r`$\alpha=45^\circ$`,
    goi: ['Ném thấp quá thì bóng rơi sớm, ném dựng quá thì bóng đi ngang chậm. Viết công thức tầm xa theo góc.', r`$L=\dfrac{v_0^2\sin2\alpha}{g}$. Hàm $\sin$ lớn nhất tại góc nào?`], kq: { a: 45 },
    sai: x => `Góc ${so(x, 1)}° cho sin(2·${so(x, 1)}°) = ${so(Math.sin(2 * VL.rad(x)), 3)}, tức tầm xa chỉ bằng ${so(Math.sin(2 * VL.rad(x)) * 100, 1)}% giá trị lớn nhất có thể.`,
    nham: [[90, r`$90^\circ$ là giá trị của $2\alpha$. Ném $90^\circ$ là ném thẳng đứng, bóng rơi lại đúng chỗ cũ.`], [30, r`$\sin60^\circ\approx0,87$, tầm xa mới bằng $87\%$ giá trị lớn nhất.`], [60, r`$\sin120^\circ\approx0,87$, bằng đúng tầm xa của góc $30^\circ$, vẫn chưa lớn nhất.`]] },
  ['nem', { che: 'quat', v0: 10, g: '10' }, 'Ném cùng lúc nhiều góc rồi xem quả nào rơi xa nhất, hai góc nào rơi cùng một chỗ.'], { sai: .5 }),
nhu('dc-tln-8')
],
tl: [
nhu('dc-tl-2', { q: 'Em hãy đề xuất một phương án thí nghiệm đơn giản dùng các dụng cụ sẵn có (thước đo chiều dài, đồng hồ bấm giây, viên bi thép) để xác định gia tốc rơi tự do $g$ tại lớp học. Nêu rõ các bước tiến hành, công thức tính và một biện pháp để giảm sai số phép đo.',
  giai: { biet: ['thước, đồng hồ bấm giây, viên bi thép'], tim: 'phương án đo $g$, công thức tính, một biện pháp giảm sai số', buoc: [
    ['Cơ sở lí thuyết và công thức tính', r`Bi thép nhỏ và nặng nên lực cản không khí không đáng kể, coi như rơi tự do không vận tốc đầu: $$h=\tfrac12gt^2\Rightarrow g=\dfrac{2h}{t^2}$$(1)
Chỉ cần đo $h$ bằng thước và $t$ bằng đồng hồ.`],
    ['Các bước tiến hành', r`- **Bước 1.** Chọn chỗ thả cao và lặng gió (ban công tầng 2 của lớp học, có người giữ khu vực bên dưới). Dùng thước đo $h$ từ đáy viên bi đến mặt đất.
- **Bước 2.** Giữ bi đứng yên rồi buông tay, không đẩy. Cùng lúc đó bấm đồng hồ, nghe tiếng bi chạm đất thì bấm dừng.
- **Bước 3.** Lặp lại ít nhất 5 lần ở cùng độ cao, ghi hết vào bảng, kể cả lần bấm nhầm (kèm ghi chú).
- **Bước 4.** Tính $\tb t$ rồi thay vào (1).`],
    ['Tính thử với số liệu ví dụ', r`Giả sử $h=3,20\dv{m}$ và đo được $0,79$; $0,82$; $0,80$; $0,83$; $0,81\dv{s}$: $$\tb t=\dfrac{0,79+0,82+0,80+0,83+0,81}{5}=\dfrac{4,05}{5}=0,81\dv{s}$$(2)$$\tb g=\dfrac{2\cdot3,20}{0,81^2}\approx9,75\dv{m/s²}$$(3)`],
    ['Một biện pháp giảm sai số', r`Sai số lớn nhất nằm ở phản xạ tay, khoảng $0,1$ đến $0,2\dv{s}$. **Tăng độ cao thả** (hợp lí) để $t$ dài ra thì phần sai số đó chiếm tỉ lệ nhỏ đi. Cũng có thể đo nhiều lần rồi lấy trung bình, để cùng một người vừa thả vừa bấm, hoặc quay video chậm và đếm khung hình.`]],
    thu: r`Vì $\delta g=\delta h+2\,\delta t$, đo thời gian lệch $5\%$ đã làm $g$ lệch $10\%$. Giảm sai số của $t$ có lợi hơn giảm sai số của $h$.`, dap: r`Đo $h$ và $t$, tính $g=\dfrac{2h}{t^2}$; giảm sai số bằng cách tăng $h$ và đo nhiều lần`,
    goi: ['Công thức nào nối $g$ với hai đại lượng mà thước và đồng hồ đo được?', 'Nguồn sai số lớn nhất là phản xạ tay. Làm sao để nó chiếm phần nhỏ?'] },
  thang: [[.25, r`Công thức: $h=\tfrac12gt^2$, suy ra $g=\dfrac{2h}{t^2}$`], [.25, 'Các bước: đo $h$, thả bi không vận tốc đầu, bấm giờ'], [.25, r`Lặp lại nhiều lần, tính $\overline t$ rồi tính $g$`], [.25, 'Nêu đúng một biện pháp giảm sai số, có giải thích']] }),
tl('nem-ngang', r`Một máy bay cứu trợ bay ngang ở độ cao 180 m với tốc độ 50 m/s cần thả gói hàng tiếp tế xuống một vùng bị cô lập do lũ lụt (bỏ qua sức cản, $g=10\dv{m/s²}$). Người lái phải nhấn nút thả hàng khi máy bay còn cách vị trí nhận hàng theo phương ngang bao nhiêu mét? Giải thích vì sao trong thực tế gió mạnh lại ảnh hưởng đến độ chính xác.`,
  (g => ({ ...g, tim: 'khoảng cách thả trước mục tiêu; ảnh hưởng của gió', buoc: [
    ['Phân tích chuyển động', r`Ngay khi rời máy bay, gói hàng vẫn mang vận tốc ngang $v_0=50\dv{m/s}$ do quán tính. Nó chuyển động như vật ném ngang: đều theo phương ngang, rơi tự do theo phương thẳng đứng.`],
    ['Tính thời gian rơi', r`$$h=\tfrac12gt^2\Rightarrow t=\sqrt{\dfrac{2h}{g}}=\sqrt{\dfrac{2\cdot180}{10}}=\sqrt{36}=6\dv{s}$$(1)`],
    ['Tính khoảng cách thả', r`$$L=v_0t=50\cdot6=300\dv{m}$$(2)
Người lái phải nhấn nút khi còn cách mục tiêu $300\dv{m}$ theo phương ngang.`],
    ['Vì sao gió mạnh làm lệch', r`Công thức (2) chỉ đúng khi không có lực ngang. Gió tác dụng lực ngang lên gói hàng nên vận tốc ngang không còn là $50\dv{m/s}$ không đổi:
- gió ngược làm gói hàng rơi **trước** mục tiêu, gió xuôi làm rơi **quá** mục tiêu, gió ngang làm lệch sang bên,
- hàng rơi tới $6\dv{s}$ nên lệch nhỏ cũng tích lại thành lớn. Gió chỉ gây gia tốc ngang $0,5\dv{m/s²}$ đã lệch $\tfrac12\cdot0,5\cdot6^2=9\dv{m}$; gói hàng có dù còn rơi lâu hơn và lệch xa hơn.

Vì vậy phi công phải bay thấp hơn hoặc tính trước độ lệch do gió.`]],
    dap: r`$L=300\dv{m}$; gió đổi vận tốc ngang của gói hàng nên điểm rơi bị lệch` }))(G('nem-ngang', { h: 180, v0: 50, g: 10 })),
  [[.25, r`Tính đúng $t=6\dv{s}$`], [.25, r`Viết đúng $L=v_0t$`], [.25, r`Tính đúng $L=300\dv{m}$`], [.25, 'Giải thích: gió gây lực ngang làm đổi vận tốc ngang, thời gian rơi dài nên lệch nhiều']],
  ['tha-hang', { che: 'may', v0: 50, h: 180, xa: 200, g: 10 }, 'Kéo chỗ thả tới khoảng cách bạn tính được rồi bay thử. Hạ độ cao xuống xem phải thả gần hơn bao nhiêu.']),
nhu('dc-tl-8', { q: r`Để đưa một thùng hàng nặng 80 kg lên sàn xe tải cao 1,2 m, người công nhân dùng một tấm ván dài 3 m làm mặt phẳng nghiêng thay vì nhấc thẳng đứng lên. Hãy giải thích tác dụng của tấm ván về mặt lực học và tính lực tối thiểu cần đẩy dọc theo tấm ván (bỏ qua ma sát, lấy $g=10\dv{m/s²}$).` })
]
});
})();
