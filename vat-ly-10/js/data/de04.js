/* Đề luyện tập số 04 */
(() => {
const { tn, ds, tln, tl } = VL.B, G = VL.giai, K = VL.K, r = VL.R, { so, tx } = VL;
VL.themDe('d04', 'Đề luyện tập số 04', {
tn: [
tn('hop-luc', r`Một drone giao hàng khối lượng tổng cộng 12 kg đang lơ lửng đứng yên trên không. Gió thổi theo phương ngang tác dụng lên drone một lực không đổi 90 N. Lấy $g=10\dv{m/s²}$. Để drone vẫn đứng yên tại chỗ, tổng lực do các cánh quạt tác dụng lên drone phải có độ lớn là`,
  ['210 N.', '150 N.', '30 N.', '120 N.'], 'B', G('drone', { m: 12, Fg: 90 }), null,
  ['hop-luc', { che: 'drone', m: 12, Fg: 90, g: 10, lai: true }, 'Tự lái: nghiêng lực cánh quạt về phía gió thổi tới cho đến khi drone đứng yên.']),
tn('newton3', r`Một người thợ dùng búa đóng một chiếc đinh sắt vào tấm gỗ. Trong thời gian búa chạm vào đinh, gọi $F_1$ là lực búa tác dụng lên đinh và $F_2$ là lực đinh tác dụng ngược lại lên búa. Nhận xét nào sau đây là đúng?`,
  ['$F_1>F_2$.', '$F_1=F_2$.', '$F_1<F_2$.', '$F_1$ và $F_2$ cùng chiều.'], 'B',
  r`Búa đẩy đinh thì đinh đẩy lại búa: $$\vec F_1=-\vec F_2\Rightarrow F_1=F_2$$(1)
Đinh ngập vào gỗ vì trên đinh, lực $F_1$ thắng lực cản của gỗ. Búa dừng lại vì trên búa có lực $F_2$ hướng ngược chiều búa đang đi. Hai lực đặt vào **hai vật khác nhau** nên không triệt tiêu nhau.`,
  ['Đinh ngập vào gỗ vì $F_1$ lớn hơn lực cản **của gỗ**, không phải vì lớn hơn $F_2$.', '', 'Búa nảy lên được là do $F_2$, nhưng $F_2$ vẫn chỉ bằng $F_1$.', 'Búa đẩy đinh xuống, đinh đẩy búa lên: ngược chiều.'],
  ['newton3', { che: 'bua' }, 'Đồ thị hai lực theo thời gian luôn đối xứng nhau qua trục.']),
tn('newton1', r`Hành lí đặt trên sàn xe buýt đang chạy thẳng đều với tốc độ không đổi $45\dv{km/h}$ trên đường nằm ngang và không bị trượt trên sàn. Phát biểu nào sau đây về hợp lực tác dụng lên hành lí là đúng?`,
  ['Hợp lực bằng không.', 'Hợp lực hướng về phía trước cùng chiều xe chạy.', 'Hợp lực hướng về phía sau cản trở hành lí.', 'Hợp lực có độ lớn bằng trọng lượng hành lí.'], 'A',
  r`Hành lí đi cùng xe với vận tốc không đổi cả hướng lẫn độ lớn nên $a=0$: $$F_{hl}=ma=0$$(1)
Phương thẳng đứng: $N=P$. Phương ngang: không cần lực nào để **duy trì** chuyển động đều. Nghĩ rằng "đang chạy thì phải có lực đẩy tới" là lỗi rất hay gặp.`,
  ['', 'Có lực hướng tới thì hành lí phải **nhanh dần**, sẽ chạy nhanh hơn xe.', 'Có lực hướng sau thì hành lí phải chậm dần và trượt về cuối xe.', 'Trọng lượng đã bị phản lực của sàn cân bằng.'],
  ['san-xe', { che: 'xe', v: 12.5, a: 0, mu: .4, m: 15 }, 'Thử cho xe tăng tốc và phanh để biết lúc nào mới có ma sát.']),
tn('roi', r`Trong thí nghiệm khảo sát sự rơi tự do của một quả cầu kim loại, học sinh thả rơi vật từ trạng thái nghỉ và ghi lại quãng đường $s$ theo thời gian $t$ như bảng dưới. Nếu tiếp tục cho vật rơi tự do thêm $0,1\dv{s}$ nữa (tức là ở thời điểm $t=0,5\dv{s}$) thì quãng đường tổng cộng vật đi được từ lúc thả là`,
  ['0,980 m.', '1,225 m.', '1,568 m.', '2,450 m.'], 'B',
  { biet: [r`tại $t=0,4\dv{s}$ có $s=0,784\dv{m}$`, '$v_0=0$'], tim: r`quãng đường rơi sau $0,5\dv{s}$`, buoc: [
    ['Tìm $g$ từ bảng', r`$$g=\dfrac{2s}{t^2}=\dfrac{2\cdot0,784}{0,4^2}=9,8\dv{m/s²}$$(1)`],
    ['Tính quãng đường sau 0,5 s', r`$$s=\tfrac12gt^2=\tfrac12\cdot9,8\cdot0,5^2=1,225\dv{m}$$(2)`]],
    thu: r`Quãng đường tỉ lệ với $t^2$: $0,049\cdot5^2=0,049\cdot25=1,225\dv{m}$.`, dap: r`$s=1,225\dv{m}$`, kq: { s: 1.225, g: 9.8 },
    goi: ['Vật rơi nhanh dần nên không cộng thêm một đoạn bằng đoạn trước.', r`Tìm $g$ từ một cột của bảng rồi dùng $s=\tfrac12gt^2$ với $t=0,5\dv{s}$.`],
    sai: x => `Nếu rơi ${so(x, 3)} m trong 0,5 s thì g = 2s/t² = ${so(2 * x / .25, 2)} m/s², khác 9,8 m/s² tính từ bảng.`,
    nham: [[.98, r`Suy theo tỉ lệ thuận: $0,784:0,4\cdot0,5$. Quãng đường tỉ lệ với $t^2$, không tỉ lệ với $t$.`], [1.568, 'Gấp đôi 0,784. Thời gian không tăng gấp đôi, và nếu có thì quãng đường phải tăng 4 lần.'], [2.45, r`Thiếu số $\tfrac12$: $gt^2=9,8\cdot0,5^2=2,45$.`]] }, null,
  K.roiSim('Bảng tự ghi vị trí sau mỗi 0,1 s. Đọc dòng 0,5 s.'), K.bang([.1, .2, .3, .4], [.049, .196, .441, .784])),
tn('ma-sat', 'Đế của các đôi dép đi trong nhà tắm thường được thiết kế nhiều rãnh sâu và gai cao su nhỏ. Về mặt vật lí, thiết kế này nhằm mục đích chính nào sau đây?',
  ['Tăng hệ số ma sát giữa đế dép và sàn ướt để chống trơn trượt.', 'Giảm trọng lượng của đôi dép khi ngấm nước.', 'Giảm lực ép của bàn chân xuống mặt sàn.', 'Tăng quán tính cho người sử dụng khi bước đi.'], 'A',
  r`Sàn ướt có màng nước (xà phòng) làm $\mu_n$ rất nhỏ. Rãnh và gai đẩy nước sang bên để cao su chạm thẳng vào gạch, hệ số ma sát tăng trở lại, giới hạn ma sát nghỉ $$F_{max}=\mu_nN$$(1)
lớn lên. Người $50\dv{kg}$ có $N=500\dv{N}$: $\mu_n=0,1$ chỉ giữ được $50\dv{N}$, $\mu_n=0,5$ giữ được $250\dv{N}$. Mỗi bước chân thường đẩy ngang trên $100\dv{N}$ nên đế trơn rất dễ ngã.`,
  ['', 'Rãnh chỉ là chỗ lõm nhỏ, trọng lượng dép không đáng kể.', 'Lực ép do trọng lượng người quyết định, dép không làm giảm được.', 'Quán tính phụ thuộc khối lượng của người, không phụ thuộc đế dép.'],
  ['ma-sat', { che: 'day', cap: 'csu', mn: .5, mt: .4, m: 50, F: 120, g: 10 }, 'Đặt hệ số ma sát xuống 0,1 rồi lên 0,5 với cùng lực đẩy.']),
tn('hop-luc', r`Hai tàu kéo dùng hai dây cáp nằm ngang hợp với nhau góc $90^\circ$ cùng kéo một chiếc phà. Lực kéo của mỗi tàu lần lượt là 12 000 N và 16 000 N. Hợp lực của hai lực kéo này có độ lớn bằng`,
  ['28 000 N.', '4 000 N.', '20 000 N.', '14 000 N.'], 'C', (g => ({ ...g, nham: [...g.nham, [14000, 'Lấy trung bình cộng hai lực. Hợp lực là đường chéo hình chữ nhật.']] }))(G('hop-luc', { F1: 12000, F2: 16000, goc: 90 })), null,
  ['hop-luc', { che: 'hai', canh: 'tau', F1: 12000, F2: 16000, goc: 90 }, 'Phà đi theo hướng của hợp lực, lệch về phía tàu kéo mạnh hơn.']),
tn('newton1', 'Một cabin thang máy đang đứng yên ở tầng trệt, được treo bởi dây cáp thẳng đứng. Hai lực tác dụng lên cabin là trọng lực và lực căng dây cáp. Đặc điểm của hai lực này là',
  ['cùng phương, ngược chiều, cùng độ lớn và cân bằng nhau.', 'cùng phương, cùng chiều thẳng đứng hướng xuống.', 'đặt vào hai vật khác nhau nên không cân bằng.', 'vuông góc với nhau tại trọng tâm cabin.'], 'A',
  r`Cabin đứng yên nên $$\vec T+\vec P=\vec0\Rightarrow T=P=mg$$(1)
Hai lực cùng đặt vào cabin, cùng phương thẳng đứng, ngược chiều và cùng độ lớn: hai lực cân bằng. Cabin $900\dv{kg}$ thì cáp căng $900\cdot10=9000\dv{N}$.`,
  ['', 'Dây cáp chỉ có thể **kéo** cabin lên, không đẩy xuống được.', 'Cả hai đều tác dụng lên cabin. Phản lực của $\\vec T$ mới đặt vào vật khác: cabin kéo dây cáp xuống.', 'Dây cáp thẳng đứng thì lực căng cũng thẳng đứng, cùng phương với trọng lực.'],
  ['thang-may', { che: 'hang', chieu: 'len', m: 900, V: 3, t1: 2, t2: 5, t3: 2, g: 10 }, 'Trước khi chạy, lực căng đúng bằng trọng lượng. Bấm chạy xem nó vọt lên.']),
tn('newton1', 'Một chiếc xe máy đang chạy nhanh trên đường thẳng thì tài xế bóp phanh gấp làm bánh xe ngừng quay đột ngột, người ngồi sau bị xô mạnh về phía trước tì vào lưng người lái. Hiện tượng này giải thích dựa vào',
  ['lực ma sát nghỉ.', 'quán tính của vật.', 'lực đẩy của động cơ.', 'định luật III Newton.'], 'B',
  r`Xe chậm lại do lực phanh, còn người ngồi sau theo **quán tính** vẫn giữ vận tốc cũ nên lao tới trước so với xe.

Đang $43,2\dv{km/h}=12\dv{m/s}$ mà phanh dừng trong $3\dv{s}$: $|a|=4\dv{m/s²}$. Người $50\dv{kg}$ cần lực giữ $50\cdot4=200\dv{N}$ hướng về sau. Ma sát của yên không đủ thì phải tì vào lưng người lái.`,
  ['Ma sát nghỉ của yên giữ người lại, không đẩy người về trước.', '', 'Khi phanh, động cơ không đẩy xe tới nữa.', 'Định luật III nói về cặp lực giữa hai vật (lưng và ngực tì nhau). Nguyên nhân khiến người lao tới là quán tính.'],
  ['quan-tinh', { che: 'phanh', day: false, v: 43 }, 'Quan sát vận tốc của xe và của người ngay lúc bóp phanh.']),
tn('trong-luc', 'Một nhà du hành vũ trụ mang một dụng cụ đo có khối lượng 3,0 kg từ Trái Đất lên Mặt Trăng. Khi ở trên Mặt Trăng, đại lượng nào của dụng cụ đo thay đổi so với ở Trái Đất?',
  ['Khối lượng giảm.', 'Trọng lượng giảm.', 'Khối lượng tăng.', 'Trọng lượng tăng.'], 'B',
  r`Khối lượng không đổi: $3,0\dv{kg}$. Trọng lượng $P=mg$ giảm vì $g$ trên Mặt Trăng chỉ bằng khoảng $\dfrac16$ trên Trái Đất: $$P_1=3,0\cdot9,8=29,4\dv{N}\quad\to\quad P_2=3,0\cdot1,63\approx4,9\dv{N}$$(1)`,
  ['Lượng chất trong dụng cụ không mất đi nên khối lượng giữ nguyên.', '', 'Khối lượng không phụ thuộc nơi đặt vật.', 'Mặt Trăng hút yếu hơn nên trọng lượng phải giảm.'],
  ['hanh-tinh', { noi: 'trang', m: 3 }, 'Bật nhảy ở hai nơi với cùng tốc độ để cảm nhận $g$ nhỏ là thế nào.']),
tn('newton3', 'Khi bơi ếch dưới nước, người bơi dùng hai bàn chân đạp mạnh khối nước về phía sau thì cơ thể tiến về phía trước. Lực đẩy người bơi tiến về phía trước là lực do',
  ['bàn chân người bơi tác dụng lên nước.', 'nước tác dụng ngược lại lên bàn chân người bơi.', 'trọng lực tác dụng lên cơ thể người bơi.', 'lực cản của không khí phía trên mặt nước.'], 'B',
  r`Muốn biết lực nào làm một vật chuyển động, chỉ xét những lực **tác dụng lên vật đó**. Chân đạp nước về sau lực $\vec F$ (đặt vào nước). Theo định luật III, nước đẩy lại chân lực $\vec F'=-\vec F$ hướng về **trước**, đặt vào người. Lực $\vec F'$ này đẩy người tiến lên.`,
  ['Lực này đặt vào **nước**, làm nước chuyển động về sau. Nó không đẩy người.', '', 'Trọng lực hướng thẳng đứng xuống dưới, không đẩy người đi ngang.', 'Lực cản luôn ngược chiều chuyển động nên hướng về sau.'],
  ['newton3', { che: 'boi' }, 'Đạp mạnh hơn thì hai mũi tên cùng dài ra như nhau.']),
tn('ma-sat', 'Việc bôi nhựa thông vào dây vĩ (cung kéo) của đàn violin trước khi biểu diễn nhằm mục đích vật lí chính nào sau đây?',
  ['Tăng ma sát giữa dây vĩ và dây đàn giúp dây đàn rung phát ra âm thanh.', 'Giảm ma sát để dây vĩ trượt nhẹ trên dây đàn không gây tiếng động.', 'Làm giảm trọng lượng của cây vĩ cầm.', 'Làm giảm độ căng của các dây đàn.'], 'A',
  r`Nhựa thông làm dây vĩ dính hơn, tức là tăng hệ số ma sát nghỉ $\mu_n$ mà ma sát trượt $\mu_t$ vẫn nhỏ. Khi kéo vĩ, dây đàn **bị giữ và kéo lệch theo** vĩ (ma sát nghỉ), tới khi lực đàn hồi vượt $\mu_nN$ thì dây bật trở lại (ma sát trượt), rồi lại bị giữ tiếp. Quá trình dính – trượt này lặp lại hàng trăm lần mỗi giây làm dây rung và phát ra âm. Nốt La trên đàn ứng với 440 lần mỗi giây.`,
  ['', 'Không có ma sát thì vĩ trượt qua mà dây đàn không rung, đàn không kêu.', 'Nhựa thông bôi lên vĩ, không ảnh hưởng tới trọng lượng cây đàn.', 'Độ căng dây do chốt vặn quyết định.'],
  ['ma-sat', { che: 'day', m: 20, mn: .6, mt: .3, F: 100, g: 10 }, 'Chênh lệch giữa ma sát nghỉ cực đại và ma sát trượt chính là thứ làm dây đàn dính rồi trượt.']),
tn('roi', r`Đồ thị vận tốc – thời gian $(v-t)$ của một chiếc lông chim rơi tự do trong ống chân không được ghi lại như hình dưới. Gia tốc của chiếc lông chim trong thí nghiệm này bằng`,
  ['9,8 m/s².', '10,0 m/s².', '5,0 m/s².', '2,5 m/s².'], 'B', K.roiDoThi(.5, 5, 'g'), null,
  ['roi', { che: 'dua', a: 'long', b: 'bi', h: 1.25, kk: false, g: 10 }, 'Lông chim và viên bi chạm đáy cùng lúc. Bật không khí lên rồi thả lại.'], K.roiHinh(.5, 5, [1.6, 3.2, 4.8, 5], [[.5, 5]]))
],
ds: [
ds('ma-sat', r`Một máy kéo dùng sợi cáp nằm ngang kéo một kiện thiết bị nặng 600 kg trượt trên nền bê tông phẳng nằm ngang. Hệ số ma sát trượt giữa kiện thiết bị và nền bê tông là $\mu=0,35$. Lấy $g=10\dv{m/s²}$.`, [
  ['Trọng lượng của kiện thiết bị là 6 000 N.', true, r`$$P=mg=600\cdot10=6000\dv{N}$$(1)`],
  ['Lực ma sát trượt tác dụng lên kiện thiết bị khi trượt có độ lớn 2 100 N.', true, r`$$F_{ms}=\mu N=0,35\cdot6000=2100\dv{N}$$(2)`],
  ['Khi kiện thiết bị đứng yên trên nền bê tông, phản lực của mặt nền cân bằng với trọng lực tác dụng lên kiện.', true, r`Theo phương thẳng đứng kiện không chuyển động nên $\vec N+\vec P=\vec0$, tức $N=P=6000\dv{N}$. Hai lực cùng đặt vào kiện hàng nên là hai lực cân bằng.`],
  [r`Nếu máy kéo kéo kiện với lực ngang 2 400 N thì gia tốc của kiện thiết bị là $1,0\dv{m/s²}$.`, false, r`$$a=\dfrac{F-F_{ms}}{m}=\dfrac{2400-2100}{600}=0,5\dv{m/s²}$$(3)
Muốn $a=1,0\dv{m/s²}$ phải kéo $2100+600\cdot1,0=2700\dv{N}$.`]
], ['ma-sat', { che: 'day', m: 600, mn: .38, mt: .35, F: 2400, g: 10 }, 'Tìm lực kéo để kiện hàng đạt đúng 1,0 m/s².']),
ds('do-thi-dt', r`Một tàu cá xuất phát từ cảng $P$ đi thẳng ra ngư trường $Q$ đánh bắt rồi quay trở về cảng $P$. Chọn gốc toạ độ tại cảng $P$, chiều dương hướng từ $P$ ra $Q$. Đồ thị $(d-t)$ của cả chuyến đi biển được cho ở Hình 1 và đồ thị $(v-t)$ trong một lần chạy thử động cơ được cho ở Hình 2.`, [
  ['Theo Hình 1, tốc độ của tàu cá trên chặng đi từ cảng ra ngư trường là 12 km/h.', true, r`$$v_1=\dfrac{36-0}{3-0}=12\dv{km/h}$$(1)`],
  [r`Trong khoảng thời gian từ $t=6\dv{h}$ đến $t=10\dv{h}$, tàu quay về cảng với tốc độ 9,0 km/h.`, true, r`$$v_3=\dfrac{0-36}{10-6}=-9,0\dv{km/h}$$(2)
Dấu trừ: đi ngược chiều dương, tức quay về cảng. Tốc độ là $9,0\dv{km/h}$.`],
  ['Vận tốc trung bình của tàu cá trong cả 10 giờ hoạt động bằng 0.', true, r`Tàu về đúng cảng xuất phát nên $d=0$, do đó $v_{tb}=\dfrac{0}{10}=0$. Tốc độ trung bình thì khác 0: $\dfrac{36+36}{10}=7,2\dv{km/h}$.`],
  ['Theo Hình 2, độ dịch chuyển của tàu cá trong 15 s thử nghiệm bằng 96 m.', true, r`Diện tích dưới đồ thị $v-t$: $$d=8\cdot9+\tfrac12\cdot(15-9)\cdot8=72+24=96\dv{m}$$(3)`]
], ['do-thi', { che: 'dt', pts: [[0, 0], [3, 36], [6, 36], [10, 0]], truc: ['t (h)', 'd (km)'], vat: 'tau', kia: { pts: [[0, 8], [9, 8], [15, 0]], truc: ['t (s)', 'v (m/s)'] } }, 'So độ dốc đoạn đi với đoạn về, rồi so tốc độ của tàu ở hai lúc.'],
{ hinh: [K.dt([[0, 0], [3, 36], [6, 36], [10, 0]], [0, 2, 4, 6, 8, 10], [9, 18, 27, 36], 'Hình 1. Đồ thị $(d-t)$', 't (h)', 'd (km)'), K.vt([[0, 8], [9, 8], [15, 0]], [0, 3, 6, 9, 12, 15], [2, 4, 6, 8], 'Hình 2. Đồ thị $(v-t)$', { m: 'q-f' })] })
],
tln: [
tln('nem-ngang', r`Cửa xả tràn của một hồ chứa nước đặt ở độ cao 11,25 m so với mặt nước ở kênh hạ lưu phun dòng nước theo phương ngang với tốc độ $10\dv{m/s}$. Bỏ qua sức cản không khí, lấy $g=10\dv{m/s²}$. Tia nước chạm mặt nước ở hạ lưu tại điểm cách chân cửa xả theo phương ngang bao nhiêu mét?`, ...K.voi(11.25, 10)),
tln('thang-may', r`Một thang máy chở hàng có tổng khối lượng 1 200 kg chuyển động thẳng đứng đi lên. Đồ thị vận tốc – thời gian của thang máy được cho như hình dưới. Lấy $g=10\dv{m/s²}$. Trong 4 s đầu tiên, lực căng của dây cáp kéo thang máy bằng bao nhiêu newton (N)?`, ...K.thang(1200, 3, 4, 16, 20, 1)),
tln('hop-luc', 'Một bóng quan trắc khí tượng được giữ đứng yên trên không bằng sợi dây neo. Lực đẩy Archimedes hướng thẳng đứng lên trên bằng 75 N, trọng lực hướng thẳng đứng xuống dưới bằng 45 N và lực gió thổi ngang bằng 40 N. Lực căng của dây neo có độ lớn bằng bao nhiêu newton (N)?', 50, 'N',
  { biet: [r`$F_A=75\dv{N}$ hướng lên`, r`$P=45\dv{N}$ hướng xuống`, r`$F_g=40\dv{N}$ nằm ngang`, 'đứng yên'], tim: 'lực căng dây neo $T$', buoc: [
    ['Viết điều kiện đứng yên', r`$$\vec F_A+\vec P+\vec F_g+\vec T=\vec0\Rightarrow T=|\vec F_A+\vec P+\vec F_g|$$(1)
Lực căng bằng độ lớn hợp lực của ba lực kia.`],
    ['Gộp hai lực thẳng đứng', r`$\vec F_A$ và $\vec P$ cùng phương, ngược chiều: $$F_y=F_A-P=75-45=30\dv{N}$$(2)
hướng lên.`],
    ['Gộp với lực gió', r`$F_y$ thẳng đứng, $F_g$ nằm ngang, vuông góc nhau: $$T=\sqrt{F_y^2+F_g^2}=\sqrt{30^2+40^2}=\sqrt{2500}=50\dv{N}$$(3)`]],
    thu: r`Dây nghiêng so với phương thẳng đứng góc $\beta$ có $\tan\beta=\dfrac{40}{30}$, tức $\beta\approx53^\circ$. Thành phần đứng $50\cos53^\circ\approx30\dv{N}$, thành phần ngang $50\sin53^\circ\approx40\dv{N}$: khớp.`, dap: r`$T=50\dv{N}$`, kq: { T: 50 },
    goi: ['Bóng đứng yên nên tổng bốn lực bằng 0. Kể đủ bốn lực.', 'Gộp hai lực cùng phương thẳng đứng trước.', 'Còn lại hai lực vuông góc: dùng Pythagore.'],
    sai: x => `Dây căng ${so(x, 1)} N có thành phần đứng 30 N thì thành phần ngang là ${x >= 30 ? so(Math.sqrt(x * x - 900), 1) + ' N, khác gió 40 N' : 'không tồn tại, vì chưa đủ giữ bóng khỏi bay lên'}.`,
    nham: [[Math.hypot(45, 40), 'Mới gộp trọng lực với gió, quên lực đẩy Archimedes.'], [Math.hypot(75, 40), 'Quên trừ trọng lực.'], [70, 'Cộng thẳng 30 với 40. Hai lực này vuông góc.'], [Math.hypot(120, 40), 'Cộng lực đẩy với trọng lực. Hai lực này ngược chiều nên phải trừ.']] },
  ['hop-luc', { che: 'bong', m: 4.5, FA: 75, Fg: 40, g: 10 }, 'Giảm lực đẩy xuống gần 45 N xem dây ngả gần nằm ngang.']),
tln('newton2', 'Một ô tô du lịch khối lượng 1 800 kg đang chạy thẳng trên đường ngang thì hãm phanh khẩn cấp. Lực hãm của hệ thống phanh là 4 800 N và tổng lực cản của không khí cùng ma sát lăn là 600 N. Chọn chiều dương là chiều chuyển động của xe. Gia tốc của xe có giá trị bằng bao nhiêu m/s²?', ...K.ham(1800, 4800, 600))
],
tl: [
tl('nem-ngang', r`Một máy bay không người lái (UAV) bay ngang, thẳng đều ở độ cao 31,25 m so với mặt đất với tốc độ $16\dv{m/s}$ để thả các thiết bị cảm biến môi trường. Bỏ qua sức cản không khí, lấy $g=10\dv{m/s²}$.
a) Tính thời gian rơi của một thiết bị cảm biến từ lúc thả (không vận tốc đầu so với UAV) đến khi chạm đất và tầm bay xa của nó theo phương ngang.
b) Nếu cứ sau mỗi 0,5 s, UAV thả một thiết bị cảm biến thì khoảng cách giữa hai điểm chạm đất của hai thiết bị được thả liên tiếp bằng bao nhiêu?`, ...K.tha(31.25, 16, .5, 'UAV', 'thiết bị')),
tl('ion', r`Một tàu vũ trụ chở thiết bị khối lượng 2 500 kg hoạt động trong không gian sâu (bỏ qua mọi lực hấp dẫn và lực cản) sử dụng động cơ ion tạo ra lực đẩy không đổi 0,50 N. Ban đầu tàu đang đứng yên.
a) Tính độ lớn gia tốc của tàu vũ trụ trong quá trình động cơ ion hoạt động.
b) Tính tốc độ của tàu đạt được và quãng đường tàu đi được sau 15 giờ động cơ hoạt động liên tục.`, ...K.ion(2500, .5, 15)),
tl('do-thi-vt', r`Một xe đua địa hình chạy thử nghiệm trên một đường thẳng có đồ thị vận tốc – thời gian $(v-t)$ được ghi nhận như hình vẽ.
a) Tính gia tốc của xe trong giai đoạn giảm tốc từ giây thứ 20 đến giây thứ 30.
b) Tính tổng quãng đường xe đã đi được trong suốt 30 s thử nghiệm.`, ...K.hinhThang(30, 5, 20, 30, [0, 5, 10, 15, 20, 25, 30]))
]
});
})();
