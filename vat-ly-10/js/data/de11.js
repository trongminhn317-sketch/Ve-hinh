/* Đề luyện tập số 11 */
(() => {
const { ds, tn, tln, tl } = VL.B, G = VL.giai, K = VL.K, { nhu } = K, r = VL.R, { so, tx } = VL;
VL.themDe('d11', 'Đề luyện tập số 11', {
tn: [
tn('an-toan', 'Sau khi hoàn thành buổi thí nghiệm Vật lí trong phòng thực hành, hành động nào thể hiện ý thức trách nhiệm và kỉ luật tốt nhất?',
  ['Để nguyên mạch điện đang cắm nguồn cho nhóm sau dùng tiếp.', 'Ngắt nguồn điện, thu gọn dụng cụ đúng nơi quy định và vệ sinh bàn thí nghiệm.', 'Mang các dụng cụ nhỏ về nhà làm kỉ niệm.', 'Đổ bỏ số liệu đo được nếu kết quả không như ý.'], 'B',
  r`Thứ tự nên làm khi kết thúc buổi thí nghiệm:
- **Ngắt nguồn điện trước**, vì mạch còn điện mà tháo dây dễ gây tia lửa hoặc bị giật. Mạch để cắm lâu còn nóng lên, có thể cháy.
- Tháo và cất dụng cụ đúng chỗ, kiểm đủ số lượng, báo ngay cái nào hỏng.
- Lau bàn, bỏ rác và hoá chất thải đúng nơi, rửa tay.
- Giữ lại **toàn bộ số liệu**, kể cả số liệu lạ, để viết báo cáo trung thực.`,
  ['Mạch cắm điện mà không có người trông có thể cháy. Nhóm sau cũng không biết mạch đang có điện.', '', 'Dụng cụ là tài sản chung, thiếu một món là nhóm khác không làm được thí nghiệm.', 'Bỏ số liệu không vừa ý là thiếu trung thực. Kết quả lạ phải ghi lại rồi tìm nguyên nhân.'],
  ['an-toan', { che: 'mach' }, 'Thử đổi dây khi mạch còn điện để thấy vì sao phải ngắt nguồn trước.']),
tn('sai-so', 'Khi thực hiện phép đo gián tiếp một đại lượng (ví dụ đo tốc độ qua $s$ và $t$), vì sao cần hạn chế sai số ở từng phép đo trực tiếp thành phần?',
  ['Vì sai số phép đo gián tiếp là tổng hợp sai số từ các phép đo trực tiếp.', 'Vì phép đo gián tiếp không cần dụng cụ đo.', 'Vì sai số trực tiếp không ảnh hưởng đến kết quả cuối.', 'Để làm tăng sai số tỉ đối.'], 'A',
  { biet: [r`$v=\dfrac st$`, r`ví dụ $s=0,500\pm0,001\dv{m}$; $t=0,80\pm0,02\dv{s}$`], tim: 'sai số của tốc độ', buoc: [
    ['Quy tắc cộng sai số', r`Với phép nhân và phép chia thì **cộng các sai số tỉ đối**: $$\delta v=\delta s+\delta t$$(1)
Sai số của từng phép đo trực tiếp đều truyền sang kết quả cuối.`],
    ['Tính thử', r`$$\delta s=\dfrac{0,001}{0,500}=0,2\%,\qquad\delta t=\dfrac{0,02}{0,80}=2,5\%$$(2)$$\delta v=0,2\%+2,5\%=2,7\%$$(3)`],
    ['Viết kết quả', r`$\tb v=\dfrac{0,500}{0,80}=0,625\dv{m/s}$, $\Delta v=0,625\cdot2,7\%\approx0,017\dv{m/s}$, vậy $v=0,625\pm0,017\dv{m/s}$. Phần lớn sai số đến từ phép đo thời gian, nên muốn tốt hơn thì phải cải thiện đồng hồ trước.`]],
    dap: 'Sai số gián tiếp là tổng hợp sai số của các phép đo trực tiếp', goi: ['$v=\\dfrac st$. Nếu $t$ đo sai thì $v$ có sai theo không?'] },
  ['', 'Phép đo gián tiếp vẫn cần thước và đồng hồ để đo $s$ và $t$.', 'Ngược lại: đo $t$ sai $2,5\\%$ thì $v$ cũng sai ít nhất $2,5\\%$.', 'Ta muốn sai số tỉ đối nhỏ, vì nó càng nhỏ phép đo càng chính xác.'],
  ['sai-so', { dung: 'tay', A: [.8, .82, .78], s: .5 }, 'Đổi từ bấm tay sang cổng quang: sai số của $t$ giảm kéo sai số của $v$ giảm theo.']),
tn('luc-can', 'Tại sao các vận động viên đua xe đạp đường trường thường cúi thấp người sát khung xe và đội mũ bảo hiểm có phần đuôi thuôn dài?',
  ['Để tăng trọng lượng đè lên bánh xe.', 'Để giảm diện tích cản gió, giảm lực cản không khí giúp đạt tốc độ cao hơn.', 'Để dễ quan sát mặt đường phía sau.', 'Để tăng lực ma sát với không khí.'], 'B',
  r`Khi đạp trên $40\dv{km/h}$, khoảng $90\%$ sức của vận động viên dùng để thắng lực cản không khí: $$F_c=\tfrac12C\rho Sv^2$$(1)
- **Cúi thấp** làm diện tích chắn gió $S$ nhỏ đi,
- **mũ đuôi thuôn** cho dòng khí ôm sát rồi khép lại êm phía sau, hệ số hình dạng $C$ nhỏ đi.

Ở $12\dv{m/s}$ ($43\dv{km/h}$) với $\rho=1,2\dv{kg/m³}$: ngồi thẳng $CS\approx0,45\dv{m²}$ thì $F_c\approx39\dv{N}$; cúi thấp đội mũ thuôn $CS\approx0,26\dv{m²}$ chỉ còn $F_c\approx22\dv{N}$. Cùng sức đạp đó sẽ đi nhanh hơn.`,
  ['Tư thế không làm người nặng thêm. Mà đè nặng lên bánh chỉ làm khó đạp hơn.', '', 'Cúi thấp càng khó nhìn phía sau. Đuôi mũ dài để khí trượt êm.', 'Tăng ma sát với không khí thì chậm lại. Mục đích ngược hẳn.'],
  ['ham-gio', { che: 'dap', tu: 'mu', cs: 300 }, 'Đổi tư thế, giữ nguyên công suất đạp, so tốc độ đạt được.']),
nhu('dc-tn-25', { pa: ['lực đẩy Archimedes.', 'quán tính của đầu búa tiếp tục chuyển động xuống khi cán búa dừng đột ngột.', 'lực ma sát nghỉ bằng không.', 'moment ngẫu lực.'],
  vi: ['Lực đẩy Archimedes của không khí hướng lên và rất nhỏ, không đẩy đầu búa đi xuống.', , 'Ma sát giữa cán và đầu búa khác 0. Chính nó giữ chặt đầu búa sau khi đã lún.', 'Ngẫu lực làm vật quay, còn đầu búa đi thẳng xuống dọc theo cán.'] }),
tn('cong-van-toc', 'Một người chèo thuyền qua sông khi nước đang chảy. Nếu người đó thấy bờ sông chuyển động lùi lại phía sau thì người đó đã chọn vật nào làm mốc?',
  ['Cây cối trên bờ sông.', 'Chiếc thuyền mà người đó đang ngồi.', 'Cầu bắc qua sông.', 'Mặt đất.'], 'B',
  r`Vật được chọn làm mốc thì **đứng yên** đối với người quan sát, các vật khác chuyển động so với nó. Người đó thấy bờ lùi lại, tức bờ chuyển động so với vật mốc, vậy vật mốc phải là vật đang chuyển động so với bờ: **chiếc thuyền**.

Viết bằng công thức: $$\vec v_{\text{bờ/thuyền}}=-\vec v_{\text{thuyền/bờ}}$$(1)
Thuyền đi tới $2\dv{m/s}$ so với bờ thì ngồi trên thuyền thấy bờ lùi lại $2\dv{m/s}$. Bờ, cây cối, cây cầu, mặt đất đều gắn với nhau nên lấy cái nào trong số đó làm mốc cũng thấy bờ đứng yên.`,
  ['Cây trên bờ gắn với bờ. Lấy cây làm mốc thì bờ đứng yên.', '', 'Cầu gắn với hai bờ, lấy cầu làm mốc thì bờ cũng đứng yên.', 'Bờ sông là một phần của mặt đất, so với mặt đất nó không chuyển động.'],
  ['tuong-doi', { che: 'thuyen', a: 2, b: 1, nhin: 'dat' }, 'Đổi vật mốc từ bờ sang thuyền và nhìn bờ sông bắt đầu lùi lại.']),
nhu('dc-tn-14', { pa: ['để xe phía sau có đủ thời gian phản ứng và quãng đường phanh khi xe trước phanh gấp.', 'để giảm lực cản của gió lên xe.', 'để tăng tốc độ tối đa của xe.', 'để giảm khối lượng của xe.'], dap: 0,
  vi: ['', 'Chạy sát sau xe trước còn được chắn gió, lực cản nhỏ hơn. Giữ khoảng cách không nhằm giảm gió.', 'Tốc độ tối đa do động cơ và lực cản quyết định, không phụ thuộc xe phía trước cách bao xa.', 'Khối lượng xe không đổi dù cách xe trước bao nhiêu mét.'] }),
nhu('dc-tn-22', { pa: ['làm tăng chu kì thật của con lắc.', 'giảm ảnh hưởng của sai số do phản xạ tay bấm đồng hồ lên kết quả một chu kì.', 'thay đổi gia tốc trọng trường.', 'loại bỏ hoàn toàn lực cản không khí.'],
  vi: ['Chu kì thật do chiều dài dây và $g$ quyết định. Đếm một hay mười dao động thì con lắc vẫn thế.', , 'Gia tốc trọng trường ở phòng thí nghiệm không phụ thuộc cách ta đếm.', 'Không khí vẫn cản con lắc như cũ. Lực cản làm biên độ giảm dần, hầu như không đổi chu kì.'] }),
tn('ma-sat', 'Khi phanh xe đạp gấp trên đường cát mịn, bánh xe sau bị khóa cứng trượt lết trên cát để lại vệt dài. Lực cản trở chuyển động lúc này chủ yếu là',
  ['lực ma sát nghỉ.', 'lực ma sát trượt.', 'lực đẩy Archimedes.', 'lực căng dây.'], 'B',
  r`Nhìn chỗ lốp chạm đường để phân biệt:
- Bánh còn **lăn**: điểm chạm đứng yên so với mặt đường trong khoảnh khắc đó, là ma sát **nghỉ**, không để lại vệt.
- Bánh bị **khoá**: lốp trượt trên mặt đường, là ma sát **trượt**, cào cát thành vệt dài. $$F_{mst}=\mu_tN$$(1)

Trên cát $\mu_t\approx0,3$, nhỏ hơn $\mu_n\approx0,4$. Vì vậy khoá bánh lại dừng **xa hơn** so với phanh vừa đủ. Xe chạy $5\dv{m/s}$, $g=10\dv{m/s²}$: trượt cần $\dfrac{5^2}{2\cdot3}\approx4,2\dv{m}$, còn lăn với ma sát nghỉ tối đa cần $\dfrac{5^2}{2\cdot4}\approx3,1\dv{m}$.`,
  ['Ma sát nghỉ chỉ có khi bề mặt không trượt lên nhau. Vệt dài chứng tỏ lốp đã trượt.', '', 'Lực đẩy Archimedes của không khí rất nhỏ và hướng thẳng đứng lên.', 'Dây phanh có căng thật, nhưng lực đó ở trong xe. Lực làm cả xe chậm lại phải do mặt đường gây ra.'],
  ['abs', { v: 20, duong: 'cat', lai: 0, D: 10 }, 'Xe khoá bánh để lại vệt trên cát và dừng xa hơn xe còn lăn bánh.']),
tn('luc-can', 'Một quả bóng rổ và một quả bóng bàn được thả rơi từ cùng độ cao 1,5 m trong phòng kín. Kết quả thực tế cho thấy quả bóng rổ chạm đất trước một chút, nguyên nhân là do',
  ['bóng bàn nhẹ nên ảnh hưởng của lực cản không khí đáng kể hơn so với bóng rổ.', 'gia tốc trọng trường của bóng rổ lớn hơn.', 'bóng bàn không chịu trọng lực.', 'bóng rổ có thể tích nhỏ hơn.'], 'A',
  { biet: [r`bóng rổ $m_1=0,6\dv{kg}$, bán kính $12\dv{cm}$`, r`bóng bàn $m_2=2,7\dv{g}$, bán kính $2\dv{cm}$`, r`$h=1,5\dv{m}$`], tim: 'vì sao bóng rổ chạm đất trước', buoc: [
    ['Gia tốc khi có lực cản', r`$$a=g-\dfrac{F_c}{m}$$(1)
Bóng nào có $\dfrac{F_c}{m}$ lớn hơn thì gia tốc nhỏ hơn, chạm đất sau.`],
    ['So sánh ở cùng tốc độ $5\\dv{m/s}$', r`$F_c=\tfrac12C\rho Sv^2$ với $C\approx0,47$, $\rho=1,2\dv{kg/m³}$:
- bóng rổ: $F_c\approx0,32\dv{N}$, $\dfrac{F_c}{m}\approx0,5\dv{m/s²}$, chỉ mất $5\%$ của $g$,
- bóng bàn: $F_c\approx0,009\dv{N}$, $\dfrac{F_c}{m}\approx3,3\dv{m/s²}$, mất tới $33\%$ của $g$.`],
    ['Kết luận', r`Lực cản lên bóng bàn nhỏ hơn, nhưng bóng bàn quá nhẹ nên bị ảnh hưởng nhiều hơn. Tính ra bóng rổ rơi khoảng $0,556\dv{s}$, bóng bàn khoảng $0,570\dv{s}$: đúng là chỉ hơn nhau “một chút”.`]],
    dap: 'Bóng bàn nhẹ nên lực cản không khí ảnh hưởng đáng kể hơn', goi: ['Trong ống chân không hai quả bóng rơi thế nào? Vậy trong phòng khác ở chỗ nào?', 'So lực cản với trọng lượng của mỗi quả bóng.'] },
  ['', 'Gia tốc trọng trường như nhau với mọi vật ở cùng một nơi.', 'Bóng bàn có khối lượng $2,7\\dv{g}$ nên vẫn chịu trọng lực khoảng $0,026\\dv{N}$.', 'Bóng rổ có thể tích lớn gấp hơn 200 lần bóng bàn.'],
  ['roi', { a: 'ro', b: 'bong', kk: true, h: 1.5 }, 'Thả ở 1,5 m rồi thả lại ở 10 m: khoảng cách giữa hai quả bóng rõ hơn hẳn.']),
nhu('dc-tn-30', { q: 'Tại sao trên mặt lốp xe ô tô, xe máy luôn có các đường rãnh sâu và hoa văn nổi?',
  pa: ['Để làm đẹp và giảm giá thành sản xuất.', 'Để thoát nước mưa và tăng lực ma sát bám đường, chống trơn trượt.', 'Để làm giảm diện tích tiếp xúc với mặt đường.', 'Để giảm khối lượng lốp xe.'],
  vi: ['Lốp có hoa văn phải đúc bằng khuôn phức tạp hơn nên đắt hơn lốp trơn.', , 'Diện tích chạm có giảm chút ít, nhưng đó không phải mục đích. Trên đường khô, lốp trơn của xe đua còn bám tốt hơn; rãnh cần cho đường ướt.', 'Phần cao su bớt đi rất ít so với cả chiếc lốp.'] }),
tn('moment', 'Khi sử dụng kẹp gắp thức ăn hoặc nhíp gắp linh kiện điện tử nhỏ, ta tác dụng lực vào khoảng giữa thân kẹp để kẹp chặt vật ở đầu mũi. Đây là ứng dụng của',
  ['cân bằng moment lực của vật rắn có trục quay.', 'chuyển động ném ngang.', 'định luật bảo toàn khối lượng.', 'lực đẩy Archimedes.'], 'A',
  { biet: ['mỗi nửa nhíp là một thanh quay quanh khớp ở cuối thân', r`ngón tay cách khớp $d_1$, mũi nhíp cách khớp $d_2$, $d_2>d_1$`], tim: 'lực kẹp ở mũi', buoc: [
    ['Cân bằng moment quanh khớp', r`$$F_{\text{tay}}\cdot d_1=F_{\text{mũi}}\cdot d_2\Rightarrow F_{\text{mũi}}=F_{\text{tay}}\,\dfrac{d_1}{d_2}$$(1)`],
    ['Thử số', r`Ngón tay bóp $4\dv{N}$ cách khớp $5,5\dv{cm}$, mũi nhíp cách khớp $11\dv{cm}$: $$F_{\text{mũi}}=4\cdot\dfrac{5,5}{11}=2\dv{N}$$(2)`],
    ['Vì sao lại chịu thiệt về lực', r`Mũi nhíp ở xa trục hơn tay nên lực nhỏ đi nhưng **đường đi dài ra**. Kẹp nhẹ thì không làm hỏng linh kiện, tay nhích một chút mũi đã khép lại, rất dễ điều khiển.`]],
    dap: 'Cân bằng moment lực quanh khớp của nhíp', goi: ['Nhíp quay quanh chỗ nào? Có những lực nào tạo moment quanh chỗ đó?'] },
  ['', 'Không có vật nào bị ném đi ở đây.', 'Khối lượng vật gắp có bảo toàn nhưng không liên quan đến việc kẹp chặt.', 'Lực đẩy Archimedes do chất lỏng hoặc chất khí tác dụng lên vật chìm trong nó.'],
  ['don-bay', { che: 'nhip', F: 4, d: .055 }, 'Dời ngón tay về phía mũi rồi về phía khớp và xem lực kẹp.']),
nhu('dc-tn-36', { q: 'Một chiếc tàu chở hàng đi từ vùng nước ngọt (khối lượng riêng nhỏ hơn) ra vùng nước biển mặn (khối lượng riêng lớn hơn). Mớn nước (phần thân tàu chìm trong nước) của tàu sẽ thay đổi thế nào?',
  pa: ['Chìm sâu hơn.', 'Nổi lên cao hơn một chút (phần chìm giảm đi).', 'Chìm hoàn toàn xuống đáy.', 'Không thể di chuyển được.'],
  vi: ['Mỗi mét khối nước biển đẩy mạnh hơn mỗi mét khối nước ngọt, nên cần ít nước hơn, phần chìm giảm chứ không tăng.', , 'Lực đẩy tối đa trong nước biển còn lớn hơn trong nước ngọt. Tàu đang nổi thì càng dễ nổi.', 'Nước biển chỉ nặng hơn khoảng $2,5\\%$, chân vịt vẫn đẩy tàu đi bình thường.'],
  sim: ['tau-noi', { che: 'tau', rho: 1025 }, 'Tàu đang ở biển. Kéo khối lượng riêng về 1000 (nước ngọt) và xem mớn nước sâu thêm.'] })
],
ds: [
ds('do-thi-vt', 'Một nhóm học sinh khảo sát chuyển động của một xe buýt giữa hai trạm dừng qua đồ thị $v-t$ như hình dưới.', [
  ['Trong 5 s đầu tiên, xe buýt tăng tốc đều với gia tốc 2,4 m/s².', true, r`Đường đồ thị là đoạn thẳng đi lên từ $(0;\,0)$ đến $(5;\,12)$: $$a_1=\dfrac{12-0}{5-0}=2,4\dv{m/s²}$$(1)`],
  ['Từ $t=5$ s đến $t=25$ s, xe buýt chạy đều với tốc độ 12 m/s.', true, r`Đoạn này nằm ngang ở mức $12\dv{m/s}$ nên vận tốc không đổi, $a=0$.`],
  ['Trong 5 s cuối, xe buýt hãm phanh chậm dần đều để dừng ở trạm tiếp theo.', true, r`Đoạn thẳng đi xuống từ $(25;\,12)$ đến $(30;\,0)$: $$a_3=\dfrac{0-12}{30-25}=-2,4\dv{m/s²}$$(2)
Gia tốc không đổi và ngược chiều vận tốc nên xe chậm dần đều tới khi dừng.`],
  ['Khoảng cách giữa hai trạm dừng là 360 m.', false, r`Quãng đường là diện tích hình thang dưới đồ thị: $$s=\tfrac12\cdot5\cdot12+20\cdot12+\tfrac12\cdot5\cdot12=30+240+30=300\dv{m}$$(3)
Con số $360=12\cdot30$ chỉ đúng nếu xe chạy đều $12\dv{m/s}$ suốt $30\dv{s}$.`]
], ['do-thi', { che: 'vt', pts: [[0, 0], [5, 12], [25, 12], [30, 0]] }, 'Đồ thị của đề đã vẽ sẵn. Cho xe chạy và xem diện tích tô dần thành quãng đường.'],
  { hinh: [K.vt([[0, 0], [5, 12], [25, 12], [30, 0]], [5, 25, 30], [12])] }),
ds('thang-may', 'Khi tìm hiểu về an toàn lao động khi nâng hạ vật nặng bằng cần cẩu và ròng rọc:', [
  ['Khi nâng vật nặng lên cao theo phương thẳng đứng nhanh dần đều, lực căng dây cáp phải lớn hơn trọng lượng của vật.', true, r`Nhanh dần đi lên thì $a>0$ (hướng lên): $$T-P=ma\Rightarrow T=m(g+a)>P$$(1)
Kiện hàng $500\dv{kg}$, $a=1\dv{m/s²}$, $g=10\dv{m/s²}$: $T=5500\dv{N}$, còn $P=5000\dv{N}$.`],
  ['Không bao giờ được đứng phía dưới khu vực cần cẩu đang di chuyển vật nặng để phòng ngừa rủi ro đứt cáp rơi tự do.', true, r`Cáp đứt thì vật rơi tự do. Từ độ cao $20\dv{m}$ chỉ mất $\sqrt{\dfrac{2\cdot20}{10}}=2\dv{s}$ và chạm đất ở $20\dv{m/s}$: không kịp chạy.`],
  ['Nếu nâng vật nặng từ từ đều đặn, lực căng dây cáp bằng trọng lượng của vật.', true, r`Nâng đều thì $a=0$ nên $T=P=mg$. Đây là cách nâng an toàn nhất cho dây cáp.`],
  ['Tốc độ nâng vật càng lớn thì dây cáp càng khó bị đứt hơn.', false, r`Muốn đạt tốc độ lớn thì lúc khởi động phải có gia tốc lớn, mà theo (1) $T=m(g+a)$ lớn theo. Với $500\dv{kg}$: $a=1$ thì $T=5500\dv{N}$, giật mạnh $a=6$ thì $T=8000\dv{N}$. Đang hạ nhanh mà hãm gấp cũng vậy. Nâng nhanh, giật cục làm cáp **dễ đứt hơn**.`]
], ['thang-may', { che: 'hang', chieu: 'len', m: 500, V: 3, t1: 3, t2: 5, t3: 3, g: 10 }, 'Rút ngắn thời gian tăng tốc xuống 0,5 s và xem lực căng vọt lên.'])
],
tln: [
tln('sai-so', 'Một nhóm học sinh đo khối lượng một quả cân 3 lần bằng cân điện tử được: 100,2 g; 100,0 g; 99,8 g. Giá trị trung bình của quả cân là bao nhiêu gam?', 100, 'g',
  { biet: [r`$m_1=100,2\dv{g}$; $m_2=100,0\dv{g}$; $m_3=99,8\dv{g}$`], tim: r`$\tb m$`, buoc: [
    ['Tính trung bình', r`$$\tb m=\dfrac{m_1+m_2+m_3}{3}=\dfrac{100,2+100,0+99,8}{3}=\dfrac{300,0}{3}=100,0\dv{g}$$(1)`],
    ['Tính thêm sai số ngẫu nhiên', r`$$|100,0-100,2|=0,2\qquad|100,0-100,0|=0\qquad|100,0-99,8|=0,2$$$$\tb{\Delta m}=\dfrac{0,2+0+0,2}{3}\approx0,1\dv{g}$$(2)
Kết quả (chưa kể sai số dụng cụ): $m=100,0\pm0,1\dv{g}$, sai số tỉ đối chỉ $0,1\%$.`]],
    thu: r`Lần 1 thừa $0,2$, lần 3 thiếu $0,2$: hai độ lệch bù nhau, trung bình đúng bằng lần 2.`, dap: r`$\tb m=100,0\dv{g}$`, goi: ['Cộng ba lần cân rồi chia cho 3.'], kq: { m: 100 },
    sai: x => `Nếu trung bình là ${so(x, 2)} g thì tổng ba lần cân phải là ${so(3 * x, 2)} g, trong khi 100,2 + 100,0 + 99,8 = 300,0 g.`,
    nham: [[300, 'Mới cộng, chưa chia cho 3.'], [150, 'Chia nhầm cho 2. Có ba lần cân.']] },
  ['sai-so', { dl: 'can', A: [100.2, 100, 99.8] }, 'Ba lần cân của đề đã nạp sẵn. Cân thêm vài lần xem trung bình còn xê dịch bao nhiêu.'], { sai: .05 }),
tln('dung-xe', 'Một người lái xe chạy đều với tốc độ 72 km/h (20 m/s). Nếu thời gian phản ứng là 0,4 s thì trong lúc phản ứng xe đã đi được bao nhiêu mét?', 8, 'm',
  { biet: [r`$v=72\dv{km/h}=20\dv{m/s}$`, r`$t=0,4\dv{s}$`], tim: 'quãng đường trong lúc phản ứng', buoc: [
    ['Xác định loại chuyển động', 'Chân chưa đạp phanh nên xe vẫn chạy thẳng đều với tốc độ cũ.'],
    ['Tính quãng đường', r`$$s=vt=20\cdot0,4=8\dv{m}$$(1)`]],
    thu: r`$8\dv{m}$ trong $0,4\dv{s}$ là $20\dv{m/s}=72\dv{km/h}$.`, dap: r`$s=8\dv{m}$`, goi: ['Chưa đạp phanh thì xe chuyển động thế nào?'], kq: { s: 8 },
    sai: x => `Đi ${so(x, 2)} m trong 0,4 s là chạy ${so(x / .4, 2)} m/s, khác 20 m/s.`,
    nham: [[28.8, 'Nhân thẳng 72 với 0,4. Phải dùng tốc độ theo m/s.'], [50, 'Lấy 20 chia 0,4. Quãng đường là tốc độ **nhân** thời gian.']] },
  ['phanh', { v: 72, t: .4, a: 5, D: 60 }, 'Thanh màu cam dưới mặt đường là quãng xe chạy trong lúc phản ứng.']),
tln('ma-sat', r`Một vật khối lượng 10 kg được kéo trượt đều trên sàn nằm ngang bằng lực kéo ngang 30 N ($g=10\dv{m/s²}$). Hệ số ma sát trượt giữa vật và sàn là bao nhiêu?`, .3, '',
  { biet: [r`$m=10\dv{kg}$`, r`$F=30\dv{N}$, kéo ngang`, 'trượt đều', r`$g=10\dv{m/s²}$`], tim: r`$\mu$`, buoc: [
    ['Tính lực ma sát trượt', r`Trượt đều nên $a=0$, hai lực ngang cân bằng: $$F_{ms}=F=30\dv{N}$$(1)`],
    ['Tính phản lực của sàn', r`Sàn ngang, lực kéo ngang nên $$N=P=mg=10\cdot10=100\dv{N}$$(2)`],
    ['Tính hệ số ma sát', r`$$\mu=\dfrac{F_{ms}}{N}=\dfrac{30}{100}=0,3$$(3)
Hệ số ma sát là tỉ số hai lực nên không có đơn vị.`]],
    thu: r`$\mu N=0,3\cdot100=30\dv{N}$, đúng bằng lực kéo nên vật trượt đều.`, dap: r`$\mu=0,3$`, goi: ['Trượt đều thì lực kéo và lực ma sát liên hệ thế nào?', r`$\mu=\dfrac{F_{ms}}{N}$. Trên sàn ngang $N$ bằng bao nhiêu?`], kq: { mu: .3 },
    sai: x => `Với μ = ${so(x, 3)} thì lực ma sát là ${so(100 * x, 1)} N, khác lực kéo 30 N nên vật không thể trượt đều.`,
    nham: [[3, 'Chia 30 cho khối lượng 10. Phải chia cho phản lực $N=mg=100\\dv{N}$.'], [3.33, 'Lật ngược tỉ số: phải là lực ma sát chia cho phản lực.']] },
  ['ma-sat', { che: 'day', m: 10, mn: .35, mt: .3, F: 30, g: 10 }, 'Đẩy trên 35 N cho vật trượt, rồi hạ xuống đúng 30 N: vật trượt đều.']),
tln('moment', 'Một người dùng xà beng đặt điểm tựa cách tảng đá 0,3 m. Để nâng tảng đá bằng lực 600 N khi tay ấn ở đầu kia với lực 150 N, khoảng cách từ điểm tựa đến tay người phải bằng bao nhiêu mét?', 1.2, 'm',
  { biet: [r`$F_2=600\dv{N}$, $d_2=0,3\dv{m}$ (phía tảng đá)`, r`$F_1=150\dv{N}$ (phía tay)`], tim: r`cánh tay đòn $d_1$ của lực tay`, buoc: [
    ['Viết quy tắc moment với trục quay ở điểm tựa', r`$$F_1d_1=F_2d_2$$(1)`],
    ['Tính cánh tay đòn của lực tay', r`$$d_1=\dfrac{F_2d_2}{F_1}=\dfrac{600\cdot0,3}{150}=\dfrac{180}{150}=1,2\dv{m}$$(2)`],
    ['Nhận xét', r`Lực tay nhỏ hơn 4 lần thì cánh tay đòn phải dài hơn 4 lần. Cả xà beng dài $1,2+0,3=1,5\dv{m}$.`]],
    thu: r`$150\cdot1,2=180\dv{N·m}$ và $600\cdot0,3=180\dv{N·m}$: bằng nhau.`, dap: r`$d_1=1,2\dv{m}$`, goi: ['Điểm tựa là trục quay. Hai moment phải bằng nhau.', 'Lực tay nhỏ hơn lực nâng 4 lần. Vậy khoảng cách phải thế nào?'], kq: { d: 1.2 },
    sai: x => `Tay cách điểm tựa ${so(x, 3)} m tạo moment ${so(150 * x, 1)} N·m, trong khi cần 600·0,3 = 180 N·m.`,
    nham: [[.075, 'Lật ngược tỉ số. Lực nhỏ hơn thì cánh tay đòn phải dài hơn.'], [1.5, 'Đó là chiều dài cả xà beng. Đề hỏi từ điểm tựa đến tay.'], [180, 'Đó là moment (N·m), còn phải chia cho lực tay.']] },
  ['don-bay', { che: 'xabeng', F: 150, L: 1.5, d1: .3, P: 590 }, 'Thu ngắn xà beng lại và xem lúc nào tảng đá không nhấc lên được nữa.'])
],
tl: [
tl('newton2', r`Khi làm thí nghiệm kiểm chứng định luật II Newton ($a=F/m$), một học sinh kéo xe lăn trên mặt bàn nhưng quên không bù ma sát (mặt bàn có ma sát đáng kể), dẫn đến đồ thị $a$ theo $F$ không đi qua gốc tọa độ $O$. Hãy giải thích nguyên nhân và đề xuất cách khắc phục đơn giản trong phòng thí nghiệm.`,
  { biet: [r`$F$ là lực kéo của dây`, 'mặt bàn có ma sát', r`đồ thị $a(F)$ không qua $O$`], tim: 'nguyên nhân và cách khắc phục', buoc: [
    ['Nguyên nhân', r`Định luật II Newton dùng **hợp lực**, không phải riêng lực kéo. Xe chịu lực kéo $F$ và lực ma sát $F_{ms}$ ngược chiều: $$F-F_{ms}=ma\Rightarrow a=\dfrac1mF-\dfrac{F_{ms}}{m}$$(1)
Đây vẫn là đường thẳng với độ dốc $\dfrac1m$, nhưng cắt trục $F$ tại $F_0=F_{ms}$ chứ không đi qua $O$. Khi $F<F_{ms}$ thì xe đứng yên, $a=0$.`],
    ['Thử số', r`Xe $m=0,5\dv{kg}$, $F_{ms}=0,3\dv{N}$:
- $F=0,5\dv{N}$: $a=\dfrac{0,5-0,3}{0,5}=0,4\dv{m/s²}$ (đáng lẽ $1,0$),
- $F=1,0\dv{N}$: $a=1,4\dv{m/s²}$ (đáng lẽ $2,0$),
- $F=1,5\dv{N}$: $a=2,4\dv{m/s²}$ (đáng lẽ $3,0$).

Mọi điểm đều thấp hơn $0,6\dv{m/s²}$: cả đường bị dời xuống.`],
    ['Cách khắc phục 1: kê nghiêng máng để bù ma sát', r`Kê cao một đầu bàn (hoặc máng) cho thành phần trọng lực dọc dốc vừa bằng ma sát: $$P\sin\alpha=F_{ms}$$(2)
Cách chỉnh: chưa treo quả nặng, đẩy nhẹ xe rồi thả tay. Kê cao dần tới khi xe **chạy đều** (không nhanh lên, không chậm lại) là vừa đủ. Khi đó hợp lực đúng bằng $F$ và đồ thị qua gốc $O$. Với số trên: $\sin\alpha=\dfrac{0,3}{0,5\cdot9,8}\approx0,061$, $\alpha\approx3,5^\circ$.`],
    ['Cách khắc phục 2: làm ma sát nhỏ đi', r`Dùng máng **đệm không khí**, hoặc xe có ổ bi, tra dầu trục bánh, lau sạch mặt bàn. Khi $F_{ms}\approx0$ thì $a\approx\dfrac Fm$.`]],
    thu: r`Kê nghiêng xong đo lại: $F=1,0\dv{N}$ cho $a=2,0\dv{m/s²}$, $F=0$ cho $a=0$. Đường thẳng qua $O$.`,
    dap: 'Do ma sát nên hợp lực là $F-F_{ms}$; khắc phục bằng cách kê nghiêng máng để bù ma sát hoặc dùng đệm không khí', goi: ['Định luật II Newton dùng lực nào: riêng lực kéo hay hợp lực?', 'Có lực nào có thể đem ra triệt tiêu lực ma sát không?'] },
  [[.25, r`Nêu xe còn chịu lực ma sát, hợp lực là $F-F_{ms}$`], [.25, r`Viết $a=\dfrac{F-F_{ms}}{m}$, chỉ ra đồ thị cắt trục $F$ tại $F_{ms}$ nên không qua $O$`], [.25, r`Đề xuất kê nghiêng mặt bàn sao cho $P\sin\alpha$ cân bằng ma sát, hoặc dùng đệm không khí, giảm ma sát`], [.25, 'Nêu cách kiểm tra: không kéo mà xe chạy đều sau khi đẩy nhẹ thì đã bù đủ']],
  ['newton2', { che: 'bu', F: 1, m: .5, mu: .06, be: 0 }, 'Đo vài điểm khi máng nằm ngang, rồi kê nghiêng 3,5° và đo lại: đường đồ thị dời về gốc.']),
tl('cong-van-toc', r`Khi trời mưa bão, gió thổi ngang rất mạnh với tốc độ 10 m/s làm các hạt mưa rơi xiên góc thay vì rơi thẳng đứng. Nếu hạt mưa rơi thẳng đứng với tốc độ 10 m/s (khi không có gió), hãy tính độ lớn vận tốc của hạt mưa khi có gió và góc hợp bởi hướng rơi của hạt mưa với phương thẳng đứng. Từ đó giải thích vì sao khi đi xe máy trong mưa gió người ta phải che chắn kĩ hơn.`,
  { biet: [r`$v_{12}=10\dv{m/s}$: mưa so với không khí, thẳng đứng xuống`, r`$v_{23}=10\dv{m/s}$: gió so với đất, nằm ngang`], tim: 'vận tốc hạt mưa so với đất, góc với phương thẳng đứng, giải thích', buoc: [
    ['Viết công thức cộng vận tốc', r`$$\vec v_{13}=\vec v_{12}+\vec v_{23}$$(1)
Hạt mưa bị gió cuốn theo, đồng thời vẫn rơi. Hai vận tốc vuông góc với nhau.`],
    ['Tính độ lớn', r`$$v_{13}=\sqrt{v_{12}^2+v_{23}^2}=\sqrt{10^2+10^2}=10\sqrt2\approx14,1\dv{m/s}$$(2)`],
    ['Tính góc với phương thẳng đứng', r`$$\tan\alpha=\dfrac{v_{23}}{v_{12}}=\dfrac{10}{10}=1\Rightarrow\alpha=45^\circ$$(3)`],
    ['Vì sao đi xe máy phải che chắn kĩ hơn', r`- Mưa nhanh hơn (từ $10$ lên $14,1\dv{m/s}$) nên đập vào người đau và rát hơn, thấm mạnh hơn.
- Mưa bay xiên $45^\circ$ nên tạt vào mặt, ngực, chân, chỉ che trên đầu không đủ.
- Xe chạy ngược gió $10\dv{m/s}$ thì so với người, mưa có thành phần ngang tới $10+10=20\dv{m/s}$: tốc độ $\sqrt{10^2+20^2}\approx22,4\dv{m/s}$, lệch $63^\circ$ so với phương thẳng đứng, gần như bay thẳng vào người.

Vì vậy cần áo mưa kín phía trước, mũ có kính chắn, và giảm tốc độ.`]],
    thu: r`$10^2+10^2=200$ và $14,1^2\approx199$. Hai cạnh góc vuông bằng nhau thì góc đúng $45^\circ$.`, dap: r`$v\approx14,1\dv{m/s}$; $\alpha=45^\circ$; mưa đập nhanh hơn và tạt ngang nên phải che cả phía trước`,
    goi: ['Hạt mưa tham gia hai chuyển động cùng lúc. Vẽ hai vectơ vận tốc đó.', 'Hai vectơ vuông góc: độ lớn tổng tính bằng định lí nào?'] },
  [[.25, r`Viết công thức cộng vận tốc, nêu hai thành phần vuông góc`], [.25, r`Tính đúng $v=10\sqrt2\approx14,1\dv{m/s}$`], [.25, r`Tính đúng $\alpha=45^\circ$`], [.25, 'Giải thích: mưa nhanh hơn và bay xiên vào phía trước, xe chạy càng làm mưa tạt mạnh']],
  ['song', { che: 'mua', vm: 10, vg: 10, vx: 0, o: 0 }, 'Nghiêng cán ô theo hướng mưa, rồi cho xe chạy ngược gió xem mưa xiên thêm bao nhiêu.']),
tl('moment', r`Một người thợ muốn nâng một thùng phi nặng 120 kg lên bậc thềm cao 0,4 m. Nếu người đó dùng đòn bẩy có cánh tay đòn phía tay ấn dài gấp 4 lần cánh tay đòn phía thùng phi, tính lực tối thiểu người đó cần ấn (bỏ qua khối lượng đòn bẩy, $g=10\dv{m/s²}$) và nêu ý nghĩa của việc sử dụng máy cơ đơn giản trong lao động.`,
  { biet: [r`$m=120\dv{kg}$`, r`$d_1=4d_2$ ($d_1$ phía tay, $d_2$ phía thùng)`, r`$h=0,4\dv{m}$`, r`$g=10\dv{m/s²}$`], tim: r`lực ấn nhỏ nhất $F_1$; ý nghĩa của máy cơ đơn giản`, buoc: [
    ['Tính trọng lượng thùng phi', r`$$P=mg=120\cdot10=1200\dv{N}$$(1)`],
    ['Áp dụng quy tắc moment', r`Lực ấn nhỏ nhất ứng với lúc đòn bẩy vừa cân bằng: $$F_1d_1=Pd_2\Rightarrow F_1=P\,\dfrac{d_2}{d_1}=1200\cdot\dfrac14=300\dv{N}$$(2)`],
    ['So với nâng trực tiếp', r`Nâng tay không phải dùng ít nhất $1200\dv{N}$, một người không làm nổi. Dùng đòn bẩy chỉ cần $300\dv{N}$, lại ấn **xuống** nên dùng được cả sức nặng cơ thể.`],
    ['Ý nghĩa của máy cơ đơn giản', r`- Lợi về lực: dùng lực nhỏ thắng lực lớn, hoặc đổi hướng lực cho thuận tay.
- Đỡ tốn sức, giảm chấn thương lưng, một người làm được việc của nhiều người.
- **Không lợi về công**: lực nhỏ đi 4 lần thì tay phải đi dài hơn 4 lần. Nâng thùng $0,4\dv{m}$ thì tay ấn xuống $1,6\dv{m}$ (thường làm nhiều lần, có kê chèn).`]],
    thu: r`Công của tay $300\cdot1,6=480\dv{J}$, công nâng thùng $1200\cdot0,4=480\dv{J}$: bằng nhau.`, dap: r`$F_{min}=300\dv{N}$; máy cơ đơn giản giúp lợi về lực, đỡ sức và an toàn hơn, không lợi về công`,
    goi: ['Trọng lượng thùng phi bằng bao nhiêu niutơn?', 'Cánh tay đòn phía tay dài gấp 4 thì lực tay bằng mấy phần trọng lượng?'] },
  [[.25, r`Tính đúng $P=1200\dv{N}$`], [.25, r`Viết đúng quy tắc moment $F_1d_1=Pd_2$`], [.25, r`Tính đúng $F_1=300\dv{N}$`], [.25, 'Nêu ý nghĩa: lợi về lực, đỡ sức, an toàn (không lợi về công)']],
  ['don-bay', { che: 'xabeng', vat_: 'phi', F: 300, L: 1.5, d1: .3, P: 1200 }, 'Lực 300 N vừa đủ. Bớt 10 N là thùng không nhấc lên nữa.'])
]
});
})();
